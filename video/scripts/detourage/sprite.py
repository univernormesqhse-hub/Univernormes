"""sprite.py <seq_dir> <out_dir> <f0> <f1> <x0> <y0> <x1> <y1> <scale> [keep=largest|all] [erase=x0,y0,x1,y1;...]
Isole la personne (plus grande composante), affine l'alpha, recadre et enregistre en WebP avec transparence."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage
d, out = sys.argv[1], sys.argv[2]
f0, f1, x0, y0, x1, y1 = map(int, sys.argv[3:9]); sc = float(sys.argv[9])
keep = sys.argv[10] if len(sys.argv) > 10 else 'largest'
erase = [tuple(map(int, r.split(','))) for r in sys.argv[11].split(';')] if len(sys.argv) > 11 and sys.argv[11] else []
os.makedirs(out, exist_ok=True)
edge = 0
for n, f in enumerate(range(f0, f1 + 1)):
    im = np.array(Image.open(f'{d}/f{f:03d}.png').convert('RGBA')).astype(np.float32)
    im = im[y0:y1, x0:x1]
    a = im[..., 3]
    for (ex0, ey0, ex1, ey1) in erase: a[ey0 - y0:ey1 - y0, ex0 - x0:ex1 - x0] = 0
    if keep == 'largest':
        core = ndimage.binary_erosion(a > 128, iterations=3)
        lab, k = ndimage.label(core)
        if k:
            sizes = ndimage.sum(np.ones_like(lab), lab, range(1, k + 1))
            m = lab == (int(np.argmax(sizes)) + 1)
            m = ndimage.binary_dilation(m, iterations=9)
            a = a * m
    a = np.clip((a - 50) / (220 - 50), 0, 1)
    a = ndimage.gaussian_filter(a, 0.6)
    edge = max(edge, float(a[:, 0].max()), float(a[:, -1].max()))
    rgba = np.dstack([im[..., :3], a * 255]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(rgba, 'RGBA')
    if sc != 1: img = img.resize((round(img.width * sc), round(img.height * sc)), Image.LANCZOS)
    img.save(f'{out}/f{n:03d}.webp', 'WEBP', quality=88, method=5)
print('frames', f1 - f0 + 1, 'size', img.size, 'max alpha on side edges', round(edge, 2))
