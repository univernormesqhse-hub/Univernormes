"""Tire la version « trait noir » (line art) d'une illustration en couleurs, pour l'effet tableau blanc.

Usage : python3 -I lineart.py <illustration.png> <sortie-trait.png> [seuil_noir=55] [seuil_bord=60]
- Les contours déjà noirs de l'illustration (luminance < seuil_noir) sont gardés.
- Les frontières entre zones de couleurs (peau / pull / fond…) sont détectées et ajoutées en trait fin.
- Tout le reste devient transparent : on obtient un dessin au trait sur fond transparent, à poser sur du blanc.
Le dessin en couleurs d'origine sert ensuite de calque « colorisé » révélé par-dessus.
"""
import sys
from PIL import Image, ImageChops, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
seuil_noir = int(sys.argv[3]) if len(sys.argv) > 3 else 55
seuil_bord = int(sys.argv[4]) if len(sys.argv) > 4 else 90

im = Image.open(src).convert('RGBA')
rgb = im.convert('RGB')
lum = rgb.convert('L')

# 1. contours noirs existants
noir = lum.point(lambda v: 255 if v < seuil_noir else 0)

# 2. frontières de couleur : écart max entre canaux après un léger flou
flou = rgb.filter(ImageFilter.GaussianBlur(1))
bords = None
for canal in flou.split():
    e = canal.filter(ImageFilter.FIND_EDGES)
    bords = e if bords is None else ImageChops.lighter(bords, e)
bords = bords.point(lambda v: 255 if v > seuil_bord else 0)

alpha = ImageChops.lighter(noir, bords).filter(ImageFilter.GaussianBlur(0.5))
# FIND_EDGES crée un faux cadre sur les bords de l'image : on l'efface
cadre = Image.new('L', im.size, 0)
cadre.paste(255, (3, 3, im.size[0] - 3, im.size[1] - 3))
alpha = ImageChops.multiply(alpha, cadre)
if im.getextrema()[3][0] < 255:  # garder transparent ce qui l'était (illustration détourée)
    alpha = ImageChops.multiply(alpha, im.getchannel('A'))

out = Image.new('RGBA', im.size, (17, 17, 17, 0))
out.putalpha(alpha)
out.save(dst)
print('trait enregistré :', dst)
