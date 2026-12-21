# Découpe une planche 3 × 2 en tuiles, fond blanc → transparent (ombre douce conservée en alpha léger).
import sys, numpy as np
from PIL import Image
from scipy import ndimage
src, out, names = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
im = np.asarray(Image.open(src).convert('RGB')).astype(np.int16)
H, W, _ = im.shape
mx, mn = im.max(2), im.min(2)
# fond = clair et neutre (blanc ou ombre grise) ; la tuile pâle de l'ampoule est teintée, donc conservée
neutral = (mx - mn) < 10
bg = neutral & (mn > 150)
lab, _ = ndimage.label(bg)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
outside = np.isin(lab, list(border))
tile = ~outside
tile = ndimage.binary_opening(tile, iterations=2)
lab2, n = ndimage.label(tile)
objs = ndimage.find_objects(lab2)
boxes = sorted([(s[0].start, s[0].stop, s[1].start, s[1].stop, k + 1) for k, s in enumerate(objs)
                if (s[0].stop - s[0].start) > 150 and (s[1].stop - s[1].start) > 150])
assert len(boxes) == 6, len(boxes)
boxes = sorted(boxes, key=lambda b: (b[0] > H / 2, b[2]))
rgb = Image.open(src).convert('RGB')
for (y0, y1, x0, x1, k), name in zip(boxes, names):
    m = ndimage.binary_fill_holes(lab2 == k)
    a = ndimage.gaussian_filter(m.astype(float), 0.8)          # bord adouci (anticrénelage)
    alpha = Image.fromarray((a * 255).clip(0, 255).astype(np.uint8))
    t = rgb.copy(); t.putalpha(alpha)
    t = t.crop((x0 - 2, y0 - 2, x1 + 2, y1 + 2))
    s = max(t.size); c = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c.paste(t, ((s - t.width) // 2, (s - t.height) // 2))
    c.resize((256, 256), Image.LANCZOS).save(f'{out}/{name}.png')
    print(name, (x1 - x0, y1 - y0))
