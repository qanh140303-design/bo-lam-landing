// Phòng thử điện thoại trên máy tính: Playwright giả lập điện thoại (khung hình, DPR, cảm ứng, user-agent),
// kìm CPU và mạng như điện thoại thật, cuộn trang theo kịch bản rồi đo: thời gian tải, số byte, nhịp khung hình
// (frame) lúc cuộn, tác vụ dài (long task), RAM JS, lỗi console, request hỏng. Chụp ảnh lúc nghỉ.
//
// Dùng (từ thư mục gốc của bộ này):
//   node tools/mobile-lab.mjs URL [--device "iPhone 15"] [--engine chromium|webkit] [--cpu 4] [--net 4g|slow4g|wifi|none]
//                               [--scroll 6000] [--step 120] [--pause 40] [--out <thư mục>] [--headed] [--settle 2500]
//                               [--trace] [--gpu] [--wait 1500] [--js-before "<js>"]
// --trace: ghi trace Chrome lúc cuộn, in 15 loại việc tốn thời gian nhất trên luồng chính (giải mã ảnh, vẽ, JS, GC…).
// --gpu: bật GPU thật cho trình duyệt (mặc định headless vẽ bằng CPU, chậm hơn điện thoại thật nhiều với canvas).
// Ví dụ: node tools/mobile-lab.mjs "http://127.0.0.1:5184/index.html#debug" --device "iPhone 15" --cpu 4 --net 4g --out /tmp/lab
//
// - Kìm CPU và mạng chỉ có trên Chromium (qua CDP). WebKit (nhân Safari) chỉ giả lập khung hình và cảm ứng,
//   trên Windows có thể không chạy được: Smart App Control chặn DLL chưa ký của bản WebKit (thử 2026-12-02).
// - Nhịp khung đo bằng requestAnimationFrame trong trang: khung > 50 ms là giật thấy được, > 100 ms là đứng hình.
// - Danh sách thiết bị: xem `devices` của Playwright
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium, webkit, devices } from 'playwright';
import { GPU } from './chung.mjs';

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith('--'));
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const has = (n) => args.includes('--' + n);
if (!url) { console.error('Thiếu URL'); process.exit(1); }
const devName = opt('device', 'iPhone 15');
const dev = devices[devName]; if (!dev) { console.error(`Không có thiết bị "${devName}"`); process.exit(1); }
const engine = opt('engine', 'chromium');   // mặc định Chromium: WebKit của Playwright có thể bị Smart App Control của Windows chặn
const cpu = Number(opt('cpu', engine === 'chromium' ? 4 : 1));
const net = opt('net', '4g');
const scrollPx = Number(opt('scroll', 6000)), step = Number(opt('step', 120)), pause = Number(opt('pause', 40));
const settle = Number(opt('settle', 2500));
const out = opt('out', path.join(os.tmpdir(), 'mobile-lab'));
fs.mkdirSync(out, { recursive: true });
const NETS = { slow4g: [1.6e6, 0.75e6, 150], '4g': [9e6, 1.5e6, 40], wifi: [30e6, 15e6, 10] };

const bt = engine === 'webkit' ? webkit : chromium;
const launchArgs = has('gpu') ? [...GPU, '--enable-gpu-rasterization', '--enable-zero-copy'] : [];
const browser = await bt.launch({ headless: !has('headed'), args: launchArgs });
const ctx = await browser.newContext({ ...dev, locale: 'vi-VN' });
const page = await ctx.newPage();
const log = { url, device: devName, engine, cpu, net, errors: [], failed: [], bytes: 0, requests: 0, byType: {} };
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') log.errors.push(`${m.type()}: ${m.text().slice(0, 200)}`); });
page.on('pageerror', (e) => log.errors.push('pageerror: ' + String(e).slice(0, 200)));
page.on('requestfailed', (r) => log.failed.push(`${r.failure()?.errorText} ${r.url().slice(-60)}`));
page.on('response', async (r) => {
  if (r.status() >= 400) { log.failed.push(`${r.status()} ${r.url().slice(-60)}`); return; }
  try { const b = (await r.body()).length; log.bytes += b; log.requests++; const t = (r.headers()['content-type'] || '?').split(';')[0]; log.byType[t] = (log.byType[t] || 0) + b; } catch {}
});
let cdp = null;
if (engine === 'chromium') {
  cdp = await ctx.newCDPSession(page);
  if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  if (NETS[net]) { const [down, up, lat] = NETS[net]; await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, downloadThroughput: down / 8, uploadThroughput: up / 8, latency: lat }); }
}
// Đo khung hình và long task ngay từ lúc tải
await page.addInitScript(() => {
  window.__lab = { frames: [], long: [], t0: performance.now() };
  let last = 0; const loop = (ts) => { if (last) window.__lab.frames.push(ts - last); last = ts; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lab.long.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true }); } catch {}
});
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
log.loadMs = Date.now() - t0;
await page.waitForTimeout(settle);
log.afterSettle = { bytes: log.bytes, requests: log.requests, ms: Date.now() - t0 };
const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return n ? { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), ttfb: Math.round(n.responseStart) } : null; });
log.nav = nav;
await page.screenshot({ path: path.join(out, 'top.png') });
// Cuộn theo kịch bản: bánh xe chuột từng nấc (giống vuốt), đo khung trong lúc cuộn
log.gl = await page.evaluate(() => { try { const g = document.createElement('canvas').getContext('webgl'); const e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch (e) { return 'không có WebGL'; } });
const traceEv = [];
if (has('trace') && cdp) {
  cdp.on('Tracing.dataCollected', (d) => traceEv.push(...d.value));
  await cdp.send('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8', 'blink', 'cc', 'gpu'] } });
}
await page.evaluate(() => { window.__lab.frames = []; window.__lab.long = []; window.__lab.scrollStart = performance.now(); });
if (opt('js-before')) await page.evaluate(opt('js-before'));   // --js-before "<biểu thức>": chạy trong trang ngay trước khi cuộn (vd reset bộ đếm)
const stops = []; let y = 0;
while (y < scrollPx) {
  await page.mouse.wheel(0, step); y += step;
  await page.waitForTimeout(pause);
  if (y % Math.max(step, Math.round(scrollPx / 3 / step) * step) === 0) stops.push(y);
}
const during = await page.evaluate(() => ({ frames: window.__lab.frames.slice(), long: window.__lab.long.slice() }));
if (has('trace') && cdp) {
  const doneP = new Promise((r) => cdp.once('Tracing.tracingComplete', r));
  await cdp.send('Tracing.end'); await doneP;
  // luồng chính của trang: CrRendererMain; cộng thời lượng tự thân (self) theo tên sự kiện
  const names = new Map(); for (const e of traceEv) if (e.name === 'thread_name') names.set(`${e.pid}:${e.tid}`, e.args && e.args.name);
  const agg = new Map(), byThread = new Map();
  for (const e of traceEv) {
    if (e.ph !== 'X' || !e.dur) continue;
    const th = names.get(`${e.pid}:${e.tid}`) || '?';
    byThread.set(th, (byThread.get(th) || 0) + e.dur);
    if (th !== 'CrRendererMain') continue;
    agg.set(e.name, (agg.get(e.name) || 0) + e.dur);
  }
  log.trace = { main: [...agg].sort((a, b) => b[1] - a[1]).slice(0, 15).map(([n, d]) => `${n} ${Math.round(d / 1000)}ms`), threads: [...byThread].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([n, d]) => `${n} ${Math.round(d / 1000)}ms`) };
  fs.writeFileSync(path.join(out, 'trace.json'), JSON.stringify({ traceEvents: traceEv }));
}
await page.waitForTimeout(Number(opt('wait', 1500)));   // --wait: chờ sau khi cuộn xong rồi mới chụp ảnh nghỉ
await page.screenshot({ path: path.join(out, 'rest.png') });
const rest = await page.evaluate(() => {
  const s = document.querySelector('.mg-sharp'); const d = [...document.querySelectorAll('body > div')].pop();
  return { scrollY, sharpOn: s ? s.classList.contains('on') : null, sharpSrc: s ? (s.getAttribute('src') || '').split('/').pop() : null, dbg: d && d.textContent && d.textContent.length < 300 ? d.textContent : null, heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mg: window.__mg ? window.__mg() : null };
});
const q = (a, p) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return Math.round(s[Math.min(s.length - 1, Math.floor(p * s.length))]); };
const f = during.frames;
log.scroll = { px: y, frames: f.length, avgMs: f.length ? Math.round(f.reduce((a, b) => a + b, 0) / f.length) : 0, p95Ms: q(f, 0.95), maxMs: Math.round(Math.max(0, ...f)), janky: f.filter((x) => x > 50).length, frozen: f.filter((x) => x > 100).length, longTasks: during.long.length, longTotalMs: during.long.reduce((a, b) => a + b, 0) };
log.rest = rest; log.totalBytes = log.bytes; log.totalRequests = log.requests;
log.byTypeKB = Object.fromEntries(Object.entries(log.byType).map(([k, v]) => [k, Math.round(v / 1024)]));
delete log.byType; delete log.bytes; delete log.requests;
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(log, null, 1));
const kb = (b) => (b / 1024).toFixed(0) + ' KB';
console.log(`== ${devName} / ${engine} / CPU ×${cpu} / mạng ${net}`);
console.log(`Tải: load ${log.loadMs} ms (TTFB ${nav?.ttfb} ms, DCL ${nav?.dcl} ms); sau ${settle} ms nghỉ: ${kb(log.afterSettle.bytes)} / ${log.afterSettle.requests} request`);
console.log(`Cuộn ${y}px: ${log.scroll.frames} khung, TB ${log.scroll.avgMs} ms, p95 ${log.scroll.p95Ms} ms, tối đa ${log.scroll.maxMs} ms, giật(>50ms) ${log.scroll.janky}, đứng(>100ms) ${log.scroll.frozen}, long task ${log.scroll.longTasks} (${log.scroll.longTotalMs} ms)`);
console.log(`Tổng tải: ${kb(log.totalBytes)} / ${log.totalRequests} request; theo loại: ${JSON.stringify(log.byTypeKB)}`);
console.log(`Nghỉ: ${JSON.stringify(rest)}`);
console.log(`Đồ hoạ: ${log.gl}`);
if (log.trace) { console.log('Luồng chính (tổng, có lồng nhau): ' + log.trace.main.join(' · ')); console.log('Theo luồng: ' + log.trace.threads.join(' · ')); }
if (log.errors.length) console.log(`Lỗi console (${log.errors.length}):\n  ` + log.errors.slice(0, 10).join('\n  '));
if (log.failed.length) console.log(`Request hỏng (${log.failed.length}):\n  ` + log.failed.slice(0, 10).join('\n  '));
console.log(`Ảnh: ${path.join(out, 'top.png')}, ${path.join(out, 'rest.png')}; báo cáo: ${path.join(out, 'report.json')}`);
await browser.close();
