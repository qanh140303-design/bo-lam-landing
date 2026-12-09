"""Tách nền ảnh sản phẩm bằng BiRefNet lite (giấy phép MIT), chạy trên máy này, không gửi ảnh đi đâu.
python tools/tach-nen.py <ảnh vào> <ảnh ra .png hoặc .webp> [--cat trái,trên,phải,dưới] [--to 2]
Lần đầu tự tải model 214 MB về tools/model/ và kiểm tra mã băm. --to 2: phóng ảnh gấp đôi trước khi tách, dùng khi ảnh gốc nhỏ."""
import sys, os, hashlib, subprocess
import numpy as np
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'model'); F = os.path.join(D, 'birefnet-lite.onnx')
URL = 'https://huggingface.co/onnx-community/BiRefNet_lite-ONNX/resolve/de15b22ba131738a16dff04aab8bdf8dc32e3ac1/onnx/model.onnx'; SHA = '5600024376f572a557870a5eb0afb1e5961636bef4e1e22132025467d0f03333'
def model():
    if not os.path.exists(F):
        os.makedirs(D, exist_ok=True); print('Đang tải model 214 MB, chỉ một lần...', flush=True); t = F + '.tam'
        subprocess.run(['curl', '-fsSL', '--retry', '3', '-o', t, URL] + (['--ssl-no-revoke'] if os.name == 'nt' else []), check=True)
        h = hashlib.sha256()
        with open(t, 'rb') as f:
            for k in iter(lambda: f.read(1 << 20), b''): h.update(k)
        if h.hexdigest() != SHA: os.remove(t); sys.exit('Model tải về sai mã băm, đã xoá. Chạy lại lệnh.')
        os.replace(t, F)
    import onnxruntime as ort; return ort.InferenceSession(F, providers=['CPUExecutionProvider'])
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = sys.argv[1:]
    if len(a) < 2: sys.exit(__doc__)
    op = lambda k: a[a.index(k) + 1] if k in a else None; im = Image.open(a[0]).convert('RGB')
    if op('--cat'): im = im.crop(tuple(int(v) for v in op('--cat').split(',')))
    if op('--to'): z = float(op('--to')); im = im.resize((round(im.width * z), round(im.height * z)), Image.LANCZOS)
    s = model(); x = np.asarray(im.resize((1024, 1024), Image.BICUBIC), np.float32) / 255; x = ((x - [.485, .456, .406]) / [.229, .224, .225]).transpose(2, 0, 1)[None].astype(np.float32)
    m = s.run(None, {s.get_inputs()[0].name: x})[-1].squeeze(); m = 1 / (1 + np.exp(-m)) if m.min() < -.01 or m.max() > 1.01 else m
    im.putalpha(Image.fromarray((m * 255).clip(0, 255).astype(np.uint8)).resize(im.size, Image.BICUBIC)); o = im.getchannel('A').point(lambda v: 255 if v > 12 else 0).getbbox()
    if not o: sys.exit('Không thấy vật nào trong ảnh. Thử cắt sát sản phẩm bằng --cat.')
    im = im.crop(o); im.save(a[1]); print(f'{a[1]}: {im.width}x{im.height}. Mở ảnh xem lại viền trước khi dùng.')
