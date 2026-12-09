// Đọc một trang sản phẩm như khách mở bằng điện thoại. Chỉ xem, không gửi gì: mọi yêu cầu khác GET bị chặn.
// node tools/doc-trang.mjs "<URL>" <thư mục ra> [--anh] [--rong 390]
//   ra: trang.json (chữ, tiêu đề, JSON-LD, danh sách ảnh, link PDF), trang.txt (chữ để đọc), man-01.png, man-02.png… (tối đa 12 màn)
//   --anh: tải luôn ảnh và PDF của trang vào <thư mục ra>/goc/
import fs from 'node:fs'; import path from 'node:path'; import { chromium, devices } from 'playwright';
const A = process.argv.slice(2), [U, O] = A, anh = A.includes('--anh'), rong = A.includes('--rong') ? +A[A.indexOf('--rong') + 1] : 390;
if (!/^https?:\/\//.test(U || '') || !O) { console.error('Cách dùng: node tools/doc-trang.mjs "<URL>" <thư mục ra> [--anh] [--rong 390]'); process.exit(2); }
fs.mkdirSync(O, { recursive: true });
const b = await chromium.launch(), c = await b.newContext(rong < 900 ? { ...devices['iPhone 15'], viewport: { width: rong, height: 844 }, locale: 'vi-VN' } : { viewport: { width: rong, height: 900 }, locale: 'vi-VN' }), p = await c.newPage();
await p.route('**/*', (r) => (['GET', 'HEAD'].includes(r.request().method()) ? r.continue() : r.abort()));
const q = await p.goto(U, { waitUntil: 'domcontentloaded', timeout: 60000 }); if (!q || !q.ok()) { console.error(`Trang trả về mã ${q?.status()}. Dừng lại, không đoán nội dung.`); await b.close(); process.exit(1); }
await p.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {}); await p.waitForTimeout(1200);
const cao = await p.evaluate(() => document.documentElement.scrollHeight), h = p.viewportSize().height, N = Math.min(12, Math.ceil(cao / h));
for (let i = 0; i < N; i++) { await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), i * h); await p.waitForTimeout(600); await p.screenshot({ path: path.join(O, `man-${String(i + 1).padStart(2, '0')}.png`) }); }
const d = await p.evaluate(() => ({ url: location.href, tieuDe: document.title, moTa: document.querySelector('meta[name=description]')?.content || '', chu: (document.querySelector('main') || document.body).innerText, ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent), anh: [...new Set([...document.querySelectorAll('img')].map((i) => i.currentSrc || i.src).filter((s) => /^http/.test(s)))], pdf: [...new Set([...document.querySelectorAll('a[href], iframe[src], embed[src]')].map((a) => a.href || a.src).filter((s) => /\.pdf($|\?)/i.test(s)))] }));
d.doc = new Date().toISOString().slice(0, 10); fs.writeFileSync(path.join(O, 'trang.json'), JSON.stringify(d, null, 1)); fs.writeFileSync(path.join(O, 'trang.txt'), `${d.url}\nĐọc ngày ${d.doc}\n\n${d.tieuDe}\n${d.moTa}\n\n${d.chu}\n`);
let t = 0; if (anh) { const G = path.join(O, 'goc'); fs.mkdirSync(G, { recursive: true }); for (const [i, u] of [...d.anh, ...d.pdf].entries()) { const r = await c.request.get(u, { timeout: 60000 }).catch(() => null); if (!r?.ok()) { console.log('   không tải được', u); continue; } const ten = decodeURIComponent(new URL(u).pathname.split('/').pop() || 'anh').replace(/[^\w.-]+/g, '-').slice(-70); fs.writeFileSync(path.join(G, `${String(i + 1).padStart(2, '0')}-${ten}`), await r.body()); t++; } }
console.log(`${d.tieuDe}\n${d.chu.length} ký tự, ${N} ảnh chụp màn hình${cao > N * h ? ` (trang dài hơn, còn ${Math.ceil(cao / h) - N} màn chưa chụp)` : ''}, ${d.anh.length} ảnh, ${d.pdf.length} PDF${anh ? `, đã tải ${t} file` : ''}. Ghi vào ${O}`); await b.close();
