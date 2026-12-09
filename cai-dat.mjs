// Cài phần còn lại sau khi máy đã có Node, Git, Python. Chạy từ thư mục gốc: node cai-dat.mjs
// Chạy lại bao nhiêu lần cũng được: thứ nào có rồi thì bỏ qua.
import { spawnSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const G = path.dirname(fileURLToPath(import.meta.url)), T = path.join(G, 'tools'), win = process.platform === 'win32';
const chay = (ten, lenh, a, cwd = G) => { console.log(`\n== ${ten}`); const npm = win && /^(npm|npx)$/.test(lenh), r = npm ? spawnSync('cmd', ['/c', lenh, ...a], { cwd, stdio: 'inherit' }) : spawnSync(lenh, a, { cwd, stdio: 'inherit' }); if (r.status !== 0) console.log(`   CHƯA XONG: ${ten}`); return r.status === 0; };
export const timPython = () => ['python', 'python3', 'py'].find((x) => { const r = spawnSync(x, ['-c', 'import sys; print(sys.version_info >= (3, 10))'], { encoding: 'utf8' }); return r.status === 0 && r.stdout.includes('True'); });
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (+process.versions.node.split('.')[0] < 22) { console.error('Cần Node 22 trở lên: https://nodejs.org. Windows: winget upgrade OpenJS.NodeJS.LTS'); process.exit(1); }
  chay('Thư viện Node (Playwright, esbuild)', 'npm', ['install', '--no-fund', '--no-audit'], T); chay('Trình duyệt Chromium để thử trang', 'npx', ['playwright', 'install', 'chromium'], T);
  const py = timPython(); if (!py) console.log('\n== Python\n   CHƯA XONG: chưa có Python 3.10 trở lên'); else { const a = ['-m', 'pip', 'install', '--quiet', '--disable-pip-version-check', '-r', path.join(T, 'requirements.txt')]; if (!chay('Thư viện Python (ảnh, font, PDF)', py, a) && !win) chay('Thư viện Python, cách hai', py, [...a, '--user', '--break-system-packages']); }
  const M = path.join(G, 'du-an', '_mau-d3k2', 'site'); if (!fs.existsSync(path.join(M, 'index.html'))) { fs.rmSync(M, { recursive: true, force: true }); chay('Tải trang mẫu D3K2', 'git', ['-c', 'core.longpaths=true', 'clone', '-c', 'core.longpaths=true', '--depth', '1', '--quiet', 'https://github.com/qanh140303-design/d3k2-landing.git', M]); } if (fs.existsSync(path.join(M, '.git'))) spawnSync('git', ['-C', M, 'remote', 'set-url', '--push', 'origin', 'no_push']);   // trang mẫu chỉ để xem, không push nhầm
  process.exit(spawnSync(process.execPath, [path.join(G, 'kiem-tra.mjs'), ...process.argv.slice(2)], { cwd: G, stdio: 'inherit' }).status ?? 1);
}
