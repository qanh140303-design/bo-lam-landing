"""Nén lại ảnh webp của một trang cho nhẹ. Chỉ ghi đè khi ảnh mới nhẹ hơn ít nhất 8%.
python tools/nen-anh.py <thư mục img> "<mẫu tên>=<cạnh dài nhất>,<chất lượng>" ...   ví dụ "nen-*=1500,70" "that-*=720,74" """
import sys, glob, os, io
from PIL import Image
D = sys.argv[1]; t0 = t1 = 0
for q in sys.argv[2:]:
    mau, v = q.split('='); canh, cl = (int(x) for x in v.split(','))
    for f in sorted(glob.glob(f'{D}/{mau}')):
        a = os.path.getsize(f); i = Image.open(f); i.load(); i = i.convert('RGBA' if 'A' in i.getbands() and i.getchannel('A').getextrema()[0] < 255 else 'RGB'); z = min(1, canh / max(i.size)); i = i.resize((round(i.width * z), round(i.height * z)), Image.LANCZOS) if z < 1 else i; b = io.BytesIO(); i.save(b, 'WEBP', quality=cl, alpha_quality=min(90, cl + 8), method=6); n = len(b.getvalue())
        if n < a * .92: open(f, 'wb').write(b.getvalue())
        else: n = a
        t0 += a; t1 += n; print(f'{os.path.basename(f):26} {a / 1024:6.1f} KB còn {n / 1024:5.1f} KB {i.size if n < a else "giữ nguyên"}')
print(f'tổng {t0 / 1024:.0f} KB còn {t1 / 1024:.0f} KB')
