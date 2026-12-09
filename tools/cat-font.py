"""Cắt gọn font của một trang: chỉ giữ chữ Việt, chữ Pháp và Tây Ban Nha hay gặp, số, dấu câu. Giữ nguyên tên file.
python tools/cat-font.py <thư mục fonts> [--tu 500 --den 800]   (--tu, --den: khoảng độ đậm giữ lại của font biến thiên)"""
import sys, glob, io, os, unicodedata
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
D = sys.argv[1]; op = lambda k: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else None; tu, den = op('--tu'), op('--den')
goc = 'aăâeêioôơuưyAĂÂEÊIOÔƠUƯY'; V = set('đĐ')
for c in goc:
    for d in ('', '̀', '́', '̃', '̉', '̣'): V |= set(unicodedata.normalize('NFC', c + d))
C = {ord(c) for c in V} | set(range(0x20, 0x7f)) | {ord(c) for c in ' ₫–—…“”‘’«»·×−°%±½¼çÇñÑïîëûüöäôœ¿¡★✓→←'} | {0x300, 0x301, 0x303, 0x309, 0x323}
t0 = t1 = 0
for f in sorted(glob.glob(D + '/*.woff2')):
    a = os.path.getsize(f); F = TTFont(f)
    if 'fvar' in F and tu: F = instancer.instantiateVariableFont(F, {x.axisTag: (max(tu, x.minValue), min(den, x.maxValue)) if x.axisTag == 'wght' else x.defaultValue for x in F['fvar'].axes}); m = io.BytesIO(); F.flavor = None; F.save(m); m.seek(0); F = TTFont(m)
    o = subset.Options(); o.flavor = 'woff2'; o.hinting = False; o.desubroutinize = True; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'calt']; o.name_IDs = [0, 1, 2, 13, 14]; o.notdef_outline = True; s = subset.Subsetter(o); s.populate(unicodes=C & set(F.getBestCmap())); s.subset(F); F.flavor = 'woff2'; F.save(f + '.moi')
    b = os.path.getsize(f + '.moi')
    if b < a: os.replace(f + '.moi', f)
    else: os.remove(f + '.moi'); b = a
    t0 += a; t1 += b; print(f'{os.path.basename(f):40} {a / 1024:6.1f} KB còn {b / 1024:5.1f} KB')
print(f'tổng {t0 / 1024:.0f} KB còn {t1 / 1024:.0f} KB')
