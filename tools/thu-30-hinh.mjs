// Giả lập iPhone bật tiết kiệm pin: trang chỉ chạy 30 hình/giây dù máy khoẻ. Cảnh 3D không được đổi cỡ khung vẽ giữa chừng (khách sẽ thấy sản phẩm nhảy).
// node tools/thu-30-hinh.mjs <site> [--giay 14] [--anh <thư mục lưu 4 ảnh chụp>]
import fs from 'node:fs'; import path from 'node:path'; import { chromium, devices } from 'playwright'; import { GPU, mayChu, canSite } from './chung.mjs';
const A = process.argv.slice(2), op = (k, d) => (A.includes(k) ? A[A.indexOf(k) + 1] : d), R = canSite(A[0], 'node tools/thu-30-hinh.mjs <site> [--giay 14] [--anh <thư mục>]'), T = +op('--giay', 14), O = op('--anh'), s = await mayChu(R), b = await chromium.launch({ args: GPU });
if (O) fs.mkdirSync(O, { recursive: true });
for (const hz of [30, 60]) {
  const c = await b.newContext({ ...devices['iPhone 15'], viewport: { width: 393, height: 740 } }), p = await c.newPage(), er = []; p.on('pageerror', (e) => er.push(e.message));
  await p.addInitScript((hz) => { const g = requestAnimationFrame.bind(window); if (hz === 30) window.requestAnimationFrame = (f) => g(() => g(f)); window.__h = { n: 0, co: {} }; const t0 = performance.now(), f = () => { window.__h.n++; document.querySelectorAll('canvas').forEach((e, i) => { if (!e.offsetWidth) return; const L = (window.__h.co[e.id || 'canvas ' + (i + 1)] ||= []), v = e.width + 'x' + e.height; if (L.at(-1)?.[1] !== v) L.push([+((performance.now() - t0) / 1000).toFixed(1), v]); }); window.requestAnimationFrame(f); }; window.requestAnimationFrame(f); }, hz);
  await p.goto(s.url); await p.waitForFunction(() => document.documentElement.classList.contains('co-3d'), null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(800); await p.evaluate(() => { for (const k in window.__h.co) window.__h.co[k] = window.__h.co[k].slice(-1); window.__h.n = 0; });
  for (let i = 0; i < 4; i++) { await p.waitForTimeout(T * 250); if (O) await p.screenshot({ path: path.join(O, `${hz}-hinh-${i + 1}.png`) }); }
  const h = await p.evaluate(() => window.__h), doi = Object.entries(h.co).filter(([, L]) => L.length > 1); if (doi.length || er.length) process.exitCode = 1;
  console.log(`${doi.length || er.length ? 'HỎNG' : 'ĐẠT '} ${hz} hình/giây: ${Object.keys(h.co).length} khung vẽ, ${doi.length ? 'đổi cỡ giữa chừng ' + JSON.stringify(doi) : 'không đổi cỡ'}, lỗi ${er.length ? er.join(' | ') : 'không'}`); await c.close();
}
await b.close(); s.dong();
