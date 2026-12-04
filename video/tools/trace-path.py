"""Calcule l'ordre de tracé d'un dessin au trait pour l'effet « main qui dessine » (tableau blanc).

Usage : python3 -I trace-path.py <trait.png> <sortie.json> [taille_case=10]
Le dessin est découpé en cases ; les cases qui contiennent de l'encre sont parcourues dans un ordre naturel
(on part du haut à gauche, on suit toujours la case encrée la plus proche, donc la main suit les traits au lieu
de balayer l'image). Le JSON contient la taille de l'image et la liste ordonnée des points [x, y] en pixels.
"""
import json
import sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
case = int(sys.argv[3]) if len(sys.argv) > 3 else 10

im = Image.open(src).convert('RGBA')
w, h = im.size
alpha = im.getchannel('A')
cols, rows = w // case, h // case
petit = alpha.resize((cols, rows), Image.BOX)
px = petit.load()
encre = {(c, r) for r in range(rows) for c in range(cols) if px[c, r] > 40}

points = []
if encre:
    # départ : la case encrée la plus en haut à gauche
    cur = min(encre, key=lambda p: p[0] + p[1] * 1.5)
    reste = set(encre)
    while reste:
        reste.discard(cur)
        points.append([cur[0] * case + case / 2, cur[1] * case + case / 2])
        if not reste:
            break
        # voisins immédiats d'abord (le trait continue), sinon la case encrée la plus proche (la main se lève)
        voisins = [(cur[0] + dx, cur[1] + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (dx or dy)]
        proches = [v for v in voisins if v in reste]
        if proches:
            cur = min(proches, key=lambda v: (v[1] - cur[1], v[0] - cur[0]))
        else:
            cur = min(reste, key=lambda p: (p[0] - cur[0]) ** 2 + (p[1] - cur[1]) ** 2)

json.dump({'w': w, 'h': h, 'case': case, 'points': points}, open(dst, 'w'))
print(f'{len(points)} points de tracé enregistrés dans {dst}')
