// Safe local preview for a client site: serves files from --root on 127.0.0.1 and, while serving,
// rewrites every URL that points at a live server (--block) to https://blocked.invalid, so orders,
// OTP, chat, tracking and admin saves can never reach production. Files on disk are not changed.
//
// Usage (from the kit root):
//   node tools/local-preview.mjs --root du-an/<slug>/site --port 5180 --block api.example.com --block crm.example.com
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fallback; };
const root = path.resolve(opt('--root', '.'));
const port = Number(opt('--port', 5180));
// --host 0.0.0.0 để điện thoại cùng Wi-Fi mở được (chỉ trong mạng nội bộ); mặc định chỉ máy này
const host = opt('--host', '127.0.0.1');
const blocks = args.flatMap((a, i) => (a === '--block' ? [args[i + 1]] : [])).filter(Boolean);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.webm': 'video/webm',
};
const TEXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.txt', '.svg']);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patterns = blocks.map((b) => new RegExp('https?://' + esc(b), 'g'));
const logged = new Set();

const server = http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  let file = path.resolve(root, '.' + rel);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 ' + rel); return; }
  const ext = path.extname(file).toLowerCase();
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' };
  if (!TEXT.has(ext) || !patterns.length) {
    // File nhị phân: hỗ trợ HTTP Range (video tua theo cuộn cần 206 + Accept-Ranges, không thì Chrome không cho seek)
    const size = fs.statSync(file).size;
    headers['Accept-Ranges'] = 'bytes';
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {
      let a = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
      let b = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
      if (a >= size || a > b) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }).end(); return; }
      headers['Content-Range'] = `bytes ${a}-${b}/${size}`; headers['Content-Length'] = b - a + 1;
      res.writeHead(206, headers); fs.createReadStream(file, { start: a, end: b }).pipe(res); return;
    }
    headers['Content-Length'] = size;
    res.writeHead(200, headers); fs.createReadStream(file).pipe(res); return;
  }
  let body = fs.readFileSync(file, 'utf8');
  let hits = 0;
  for (const re of patterns) body = body.replace(re, () => { hits++; return 'https://blocked.invalid'; });
  if (hits && !logged.has(rel)) { logged.add(rel); console.log(`[blocked] ${rel}: ${hits} live URL(s) rewritten`); }
  res.writeHead(200, headers).end(body);
});

server.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? `Port ${port} is in use; pass --port <other>` : e.message); process.exit(1); });
server.listen(port, host, () => {
  console.log(`Preview: http://${host === '0.0.0.0' ? '<IP-may-tinh>' : host}:${port}/  (root: ${root})`);
  console.log(`Blocked: ${blocks.length ? blocks.join(', ') : '(nothing; pass --block <host>)'}`);
});
