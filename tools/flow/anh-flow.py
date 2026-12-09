"""Giao việc tạo ảnh Google Flow cho một Claude khác có điều khiển Chrome (claude -p --chrome). Dùng khi phiên đang chạy không điều khiển được Chrome, ví dụ trong VS Code.

  python -X utf8 tools/flow/anh-flow.py chay <job.txt>     chạy việc, ghi log ra <job>.log, dòng cuối là "exit N". Nên chạy nền, 10 đến 30 phút.
  python -X utf8 tools/flow/anh-flow.py dang-chay          đang có việc nào chạy không. Phải là "khong" mới bắt đầu việc mới: hai việc cùng lúc tranh nhau một Chrome.

File việc viết theo mau-job.txt. Cần: tiện ích Claude in Chrome đã cài và đăng nhập, chủ máy đã tự đăng nhập flow.google.com trong Chrome đó."""
import os, re, shutil, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8', line_buffering=True)
GOC = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUYEN = ['mcp__claude-in-chrome', 'Read', 'Bash(mkdir:*)', 'Bash(mv:*)', 'Bash(cp:*)', 'Bash(ls:*)']

def dang_chay():
    if os.name == 'nt':
        ps = "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match '-p --chrome' -and $_.Name -match '^(claude|node)' } | ForEach-Object { $_.ProcessId }"
        return subprocess.run(['powershell', '-NoProfile', '-Command', ps], capture_output=True, text=True).stdout.split()
    return subprocess.run(['pgrep', '-f', 'claude.*-p --chrome'], capture_output=True, text=True).stdout.split()

def chay(job):
    chu = open(job, encoding='utf-8').read(); con = sorted(set(re.findall(r'\{[A-Z_]+\}', chu)))
    if con: sys.exit('File việc còn chỗ chưa điền: ' + ', '.join(con))
    if dang_chay(): sys.exit('Đang có một việc Chrome khác chạy. Đợi xong rồi chạy lại.')
    exe = shutil.which('claude.cmd') or shutil.which('claude')
    if not exe: sys.exit('Không thấy lệnh claude. Cài: npm install -g @anthropic-ai/claude-code')
    r = subprocess.run([exe, '-p', '--chrome', '--allowedTools', *QUYEN], cwd=GOC, input=chu, capture_output=True, text=True, encoding='utf-8', errors='replace')
    with open(os.path.splitext(job)[0] + '.log', 'w', encoding='utf-8') as f: f.write(f'{r.stdout}\n{r.stderr}\nexit {r.returncode}\n')
    print(r.stdout[-3000:]); print(f'exit {r.returncode}'); sys.exit(r.returncode)

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['chay'] and len(a) == 2: chay(a[1])
    elif a == ['dang-chay']: print(' '.join(dang_chay()) or 'khong')
    else: sys.exit(__doc__)
