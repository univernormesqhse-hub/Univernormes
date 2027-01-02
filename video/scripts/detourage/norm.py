"""norm.py <in_dir> <out_dir> <Href> <W> <H> <margin_bottom> [fixedh_px]  — normalise une séquence détourée :
la personne garde une taille constante (Href px de la tête aux pieds) et ses pieds restent au même point (bas-centre).
Écrit aussi meta.json (échelle et décalage par image, pour suivre un point comme la buse du chalumeau)."""
import sys, os, json, glob, numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
Href, W, H, mb = map(int, sys.argv[3:7]); fixedh = float(sys.argv[7]) if len(sys.argv) > 7 else 0
os.makedirs(out, exist_ok=True)
fs = sorted(glob.glob(f'{src}/f*.webp'))
tops, bots, fx = [], [], []
for f in fs:
    a = np.array(Image.open(f))[..., 3] > 128
    rows = np.where(a.sum(1) > 3)[0]
    top, bot = rows.min(), rows.max()
    band = a[max(top, bot - int((bot - top) * 0.12)):bot + 1]
    xs = np.where(band.any(0))[0]
    tops.append(top); bots.append(bot); fx.append((xs.min() + xs.max()) / 2)
def smooth(v, k=9):
    v = np.array(v, float); p = k // 2; e = np.pad(v, p, mode='edge')
    return np.convolve(e, np.ones(k) / k, mode='valid')
T, B, X = smooth(tops), smooth(bots), smooth(fx)
meta = []
for i, f in enumerate(fs):
    h = fixedh if fixedh else (B[i] - T[i])
    s = Href / h
    im = Image.open(f).convert('RGBA')
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    bot = (T[i] + fixedh) if fixedh else B[i]
    ox = W / 2 - X[i] * s; oy = (H - mb) - bot * s
    cv = Image.new('RGBA', (W, H), (0, 0, 0, 0)); cv.alpha_composite(im, (round(ox), round(oy))) if ox >= 0 and oy >= 0 else cv.paste(im, (round(ox), round(oy)), im)
    cv.save(f'{out}/f{i:03d}.webp', 'WEBP', quality=88, method=5)
    meta.append({'s': s, 'ox': ox, 'oy': oy})
json.dump(meta, open(f'{out}/meta.json', 'w'))
print(len(fs), 'frames; raw h range', round(min(np.array(bots) - np.array(tops))), round(max(np.array(bots) - np.array(tops))))
