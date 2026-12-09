"""Đọc hồ sơ công bố hoặc tài liệu PDF: chữ ra file .txt, mỗi trang một ảnh để xem bằng mắt (hồ sơ thường là bản quét, không có chữ).
python tools/doc-pdf.py <file.pdf> <thư mục ra> [--dpi 130] [--trang 1-12]"""
import sys, os
import pymupdf
sys.stdout.reconfigure(encoding='utf-8'); a = sys.argv[1:]
if len(a) < 2: sys.exit(__doc__)
op = lambda k, d: a[a.index(k) + 1] if k in a else d; d = pymupdf.open(a[0]); O = a[1]; os.makedirs(O, exist_ok=True); tu, _, den = op('--trang', f'1-{len(d)}').partition('-'); den = min(int(den or tu), len(d)); chu = 0
with open(os.path.join(O, 'chu.txt'), 'w', encoding='utf-8') as f:
    for i in range(int(tu) - 1, den): t = d[i].get_text(); chu += len(t.strip()); f.write(f'===== trang {i + 1} =====\n{t}\n'); d[i].get_pixmap(dpi=int(op('--dpi', 130))).save(os.path.join(O, f'trang-{i + 1:02}.png'))
print(f'{den - int(tu) + 1} trên {len(d)} trang, {chu} ký tự chữ. ' + ('Bản quét: đọc bằng ảnh trang-XX.png.' if chu < 200 else f'Chữ ở {O}/chu.txt.'))
