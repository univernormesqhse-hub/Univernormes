"""Illustrations semi-réalistes (SVG) pour la capsule Pareto — lumière en haut à gauche."""
import math, os, random
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../public/illustrations/pareto-epure/')
os.makedirs(OUT, exist_ok=True)
C30, S30 = math.cos(math.radians(30)), 0.5

DEFS = '''
<linearGradient id="kTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c48f"/><stop offset="1" stop-color="#cfa265"/></linearGradient>
<linearGradient id="kLeft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c99555"/><stop offset="1" stop-color="#a87439"/></linearGradient>
<linearGradient id="kRight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6a33"/><stop offset="1" stop-color="#704a1f"/></linearGradient>
<linearGradient id="tapeG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9b77c" stop-opacity="0.9"/><stop offset="0.5" stop-color="#f2dcae" stop-opacity="0.95"/><stop offset="1" stop-color="#c9a160" stop-opacity="0.9"/></linearGradient>
<linearGradient id="beton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcd8cf"/><stop offset="1" stop-color="#b8b2a6"/></linearGradient>
<linearGradient id="boisT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9a868"/><stop offset="1" stop-color="#b47e42"/></linearGradient>
<linearGradient id="boisS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b6a34"/><stop offset="1" stop-color="#6e4720"/></linearGradient>
<linearGradient id="orSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5310"/><stop offset="0.18" stop-color="#e8b93a"/><stop offset="0.32" stop-color="#fff0b0"/><stop offset="0.5" stop-color="#d9a21f"/><stop offset="0.8" stop-color="#a87412"/><stop offset="1" stop-color="#5c3d08"/></linearGradient>
<radialGradient id="orTop" cx="0.38" cy="0.35" r="0.75"><stop offset="0" stop-color="#fff3bf"/><stop offset="0.45" stop-color="#f1c64a"/><stop offset="1" stop-color="#b8821a"/></radialGradient>
<linearGradient id="papier" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfaf6"/><stop offset="1" stop-color="#dcd8ce"/></linearGradient>
<linearGradient id="papierB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f1ea"/><stop offset="1" stop-color="#c9c4b8"/></linearGradient>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.3" stop-color="#9aa3aa"/><stop offset="0.5" stop-color="#2f363b"/><stop offset="0.55" stop-color="#d9dfe3"/><stop offset="1" stop-color="#6c757c"/></linearGradient>
<radialGradient id="caoutchouc" cx="0.4" cy="0.35" r="0.7"><stop offset="0.55" stop-color="#3a3d40"/><stop offset="0.85" stop-color="#1b1d1f"/><stop offset="1" stop-color="#0a0b0c"/></radialGradient>
<linearGradient id="verre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6f5"/><stop offset="0.45" stop-color="#6f9bbb"/><stop offset="1" stop-color="#20384d"/></linearGradient>
<linearGradient id="blanc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.2" stop-color="#f1f3f5"/><stop offset="0.7" stop-color="#d9dee3"/><stop offset="1" stop-color="#9ea6ad"/></linearGradient>
<linearGradient id="bleu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d8fe0"/><stop offset="0.2" stop-color="#2f66c8"/><stop offset="0.6" stop-color="#1f4fa6"/><stop offset="1" stop-color="#0e2a5c"/></linearGradient>
<linearGradient id="acierNoir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5f64"/><stop offset="0.35" stop-color="#2c3034"/><stop offset="1" stop-color="#111315"/></linearGradient>
<linearGradient id="liquide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="0.3" stop-color="#7fb8d6"/><stop offset="1" stop-color="#3f7ea3"/></linearGradient>
<radialGradient id="flaque" cx="0.45" cy="0.4" r="0.6"><stop offset="0" stop-color="#9fd0e8" stop-opacity="0.95"/><stop offset="0.7" stop-color="#5d9cc0" stop-opacity="0.9"/><stop offset="1" stop-color="#3a7096" stop-opacity="0.85"/></radialGradient>
<linearGradient id="bordeau" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4a1c"/><stop offset="0.5" stop-color="#9c6a35"/><stop offset="1" stop-color="#5e3812"/></linearGradient>
<linearGradient id="masonite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a5713d"/><stop offset="0.5" stop-color="#8a5a2c"/><stop offset="1" stop-color="#5e3a18"/></linearGradient>
<linearGradient id="orange" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a4c"/><stop offset="0.5" stop-color="#f26a1b"/><stop offset="1" stop-color="#c24e0c"/></linearGradient>
<linearGradient id="rouge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a6a"/><stop offset="0.5" stop-color="#d7263d"/><stop offset="1" stop-color="#8f1022"/></linearGradient>
<linearGradient id="reflet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="ombreSol" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="flou6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="flou2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="flou1"><feGaussianBlur stdDeviation="0.8"/></filter>
<filter id="ombreDouce" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="4" dy="8" stdDeviation="7" flood-color="#000" flood-opacity="0.3"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.15  0 0 0 0.10 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
'''

def svg(name, w, h, body, extra=''):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n<defs>{DEFS}{extra}</defs>\n{body}\n</svg>\n'
    open(OUT + name + '.svg', 'w').write(s)

def P(ox, oy, X, Y, Z, k=1.0):
    return (ox + (X - Y) * C30 * k, oy + (X + Y) * S30 * k - Z * k)

def pts(l):
    return ' '.join(f'{x:.1f},{y:.1f}' for x, y in l)

def box(ox, oy, X, Y, Z, w, d, h, k=1.0, tag=False, label=True, wet=0.0, seed=0):
    """Carton isométrique : X vers la droite-bas, Y vers la gauche-bas, Z vers le haut."""
    p = lambda a, b, c: P(ox, oy, a, b, c, k)
    A = p(X, Y, Z + h); B = p(X + w, Y, Z + h); C = p(X + w, Y + d, Z + h); D = p(X, Y + d, Z + h)
    Cb = p(X + w, Y + d, Z); Db = p(X, Y + d, Z); Bb = p(X + w, Y, Z)
    o = []
    o.append(f'<polygon points="{pts([A, B, C, D])}" fill="url(#kTop)" stroke="#8a6331" stroke-width="{1.2*k:.1f}" stroke-linejoin="round"/>')
    o.append(f'<polygon points="{pts([D, C, Cb, Db])}" fill="url(#kLeft)" stroke="#7c5428" stroke-width="{1.2*k:.1f}" stroke-linejoin="round"/>')
    o.append(f'<polygon points="{pts([C, B, Bb, Cb])}" fill="url(#kRight)" stroke="#5e3d18" stroke-width="{1.2*k:.1f}" stroke-linejoin="round"/>')
    # rabats : ligne centrale du dessus
    m1 = p(X, Y + d / 2, Z + h); m2 = p(X + w, Y + d / 2, Z + h)
    o.append(f'<line x1="{m1[0]:.1f}" y1="{m1[1]:.1f}" x2="{m2[0]:.1f}" y2="{m2[1]:.1f}" stroke="#9c7440" stroke-width="{1.1*k:.1f}" opacity="0.7"/>')
    # ruban adhésif sur le dessus et la face gauche
    tw = d * 0.16
    t1 = [p(X, Y + d / 2 - tw / 2, Z + h), p(X + w, Y + d / 2 - tw / 2, Z + h), p(X + w, Y + d / 2 + tw / 2, Z + h), p(X, Y + d / 2 + tw / 2, Z + h)]
    o.append(f'<polygon points="{pts(t1)}" fill="url(#tapeG)" opacity="0.85"/>')
    t2 = [p(X + w, Y + d / 2 - tw / 2, Z + h), p(X + w, Y + d / 2 + tw / 2, Z + h), p(X + w, Y + d / 2 + tw / 2, Z + h * 0.72), p(X + w, Y + d / 2 - tw / 2, Z + h * 0.72)]
    o.append(f'<polygon points="{pts(t2)}" fill="#c9a160" opacity="0.75"/>')
    # étiquette d'expédition sur la face gauche
    if label:
        lx0, lx1 = X + w * 0.18, X + w * 0.55; lz0, lz1 = Z + h * 0.32, Z + h * 0.68
        L = [p(lx0, Y + d, lz1), p(lx1, Y + d, lz1), p(lx1, Y + d, lz0), p(lx0, Y + d, lz0)]
        o.append(f'<polygon points="{pts(L)}" fill="#f6f4ee" stroke="#b9b2a4" stroke-width="{0.8*k:.1f}"/>')
        for i in range(5):
            xx = lx0 + (lx1 - lx0) * (0.12 + i * 0.16)
            a = p(xx, Y + d, lz1 - (lz1 - lz0) * 0.2); b = p(xx, Y + d, lz0 + (lz1 - lz0) * 0.15)
            o.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2a2a2a" stroke-width="{1.4*k:.1f}" opacity="0.75"/>')
    if wet > 0:
        W = [p(X + w * 0.1, Y + d, Z), p(X + w * 0.95, Y + d, Z), p(X + w * 0.85, Y + d, Z + h * wet * 0.7), p(X + w * 0.5, Y + d, Z + h * wet), p(X + w * 0.2, Y + d, Z + h * wet * 0.6)]
        o.append(f'<polygon points="{pts(W)}" fill="#4a2f12" opacity="0.45" filter="url(#flou2)"/>')
    # arête lumineuse (lumière haut gauche)
    o.append(f'<polyline points="{pts([D, A, B])}" fill="none" stroke="#fbe7c2" stroke-width="{1.3*k:.1f}" opacity="0.7"/>')
    if tag:
        # étiquette rouge « NC » agrafée sur la face droite
        cx, cz = X + w, Z + h * 0.55
        q = [p(cx, Y + d * 0.12, cz + h * 0.28), p(cx, Y + d * 0.88, cz + h * 0.28), p(cx, Y + d * 0.88, cz - h * 0.2), p(cx, Y + d * 0.12, cz - h * 0.2)]
        o.append(f'<polygon points="{pts(q)}" fill="url(#rouge)" stroke="#6d0b18" stroke-width="{0.9*k:.1f}"/>')
        c = p(cx, Y + d * 0.5, cz + h * 0.04)
        o.append(f'<text x="{c[0]:.1f}" y="{c[1]+6*k:.1f}" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="{24*k:.1f}" fill="#fff" text-anchor="middle" transform="skewY(-30) translate(0 {c[0]*math.tan(math.radians(30)):.1f})">NC</text>')
    return '\n'.join(o)

def pallet(ox, oy, X, Y, w, d, k=1.0):
    p = lambda a, b, c: P(ox, oy, a, b, c, k)
    h = 14
    o = []
    # dessus en planches
    for i in range(5):
        y0 = Y + i * d / 5 + 1; y1 = y0 + d / 5 - 3
        q = [p(X, y0, h), p(X + w, y0, h), p(X + w, y1, h), p(X, y1, h)]
        o.append(f'<polygon points="{pts(q)}" fill="url(#boisT)" stroke="#7a5228" stroke-width="{0.8*k:.1f}"/>')
    # faces avant
    q = [p(X, Y + d, h), p(X + w, Y + d, h), p(X + w, Y + d, 0), p(X, Y + d, 0)]
    o.append(f'<polygon points="{pts(q)}" fill="url(#boisS)" stroke="#5a3a18" stroke-width="{0.8*k:.1f}"/>')
    q = [p(X + w, Y, h), p(X + w, Y + d, h), p(X + w, Y + d, 0), p(X + w, Y, 0)]
    o.append(f'<polygon points="{pts(q)}" fill="#5e3d1a" stroke="#4a2f12" stroke-width="{0.8*k:.1f}"/>')
    for f in (0.1, 0.45, 0.8):
        q = [p(X + w * f, Y + d, h * 0.75), p(X + w * (f + 0.1), Y + d, h * 0.75), p(X + w * (f + 0.1), Y + d, 0.5), p(X + w * f, Y + d, 0.5)]
        o.append(f'<polygon points="{pts(q)}" fill="#2a1a0a" opacity="0.75"/>')
        q = [p(X + w, Y + d * f, h * 0.75), p(X + w, Y + d * (f + 0.1), h * 0.75), p(X + w, Y + d * (f + 0.1), 0.5), p(X + w, Y + d * f, 0.5)]
        o.append(f'<polygon points="{pts(q)}" fill="#1f1308" opacity="0.8"/>')
    return '\n'.join(o)

def shadow_iso(ox, oy, X, Y, w, d, k=1.0, op=0.35):
    p = lambda a, b, c: P(ox, oy, a, b, c, k)
    q = [p(X - 6, Y - 6, 0), p(X + w + 18, Y - 6, 0), p(X + w + 18, Y + d + 18, 0), p(X - 6, Y + d + 18, 0)]
    return f'<polygon points="{pts(q)}" fill="#000" opacity="{op}" filter="url(#flou6)"/>'

# ───────────── 1. Entrepôt : palettes de cartons, non-conformités étiquetées en rouge
def entrepot():
    random.seed(4)
    W, H = 1000, 720; ox, oy = 500, 120
    b = [f'<rect x="-400" y="-200" width="1800" height="1400" fill="#cfcabf"/>']
    fl = [P(ox, oy, -400, -400, 0), P(ox, oy, 1100, -400, 0), P(ox, oy, 1100, 1100, 0), P(ox, oy, -400, 1100, 0)]
    b.append(f'<polygon points="{pts(fl)}" fill="url(#beton)"/>')
    b.append(f'<polygon points="{pts(fl)}" fill="#fff" filter="url(#grain)" opacity="0.6"/>')
    for yl in (225, 475):
        a = P(ox, oy, -60, yl, 0); c = P(ox, oy, 760, yl, 0)
        a2 = P(ox, oy, -60, yl + 10, 0); c2 = P(ox, oy, 760, yl + 10, 0)
        b.append(f'<polygon points="{pts([a, c, c2, a2])}" fill="#f2c300" opacity="0.85"/>')
    for xl in (225, 475):
        a = P(ox, oy, xl, -60, 0); c = P(ox, oy, xl, 760, 0)
        a2 = P(ox, oy, xl + 10, -60, 0); c2 = P(ox, oy, xl + 10, 760, 0)
        b.append(f'<polygon points="{pts([a, c, c2, a2])}" fill="#f2c300" opacity="0.85"/>')
    items = []
    tagged = {(0, 0, 1, 0, 1), (0, 2, 0, 1, 0), (1, 1, 1, 1, 1), (2, 0, 0, 1, 1), (2, 2, 1, 1, 0), (1, 2, 1, 0, 1), (2, 1, 0, 0, 1), (0, 1, 1, 1, 1)}
    for gi in range(3):
        for gj in range(3):
            X0, Y0 = gi * 250, gj * 250
            items.append((X0 + Y0, 0, ('pal', X0, Y0)))
            for bx in range(2):
                for by in range(2):
                    for bz in range(2):
                        X = X0 + 6 + bx * 95; Y = Y0 + 6 + by * 95; Z = 14 + bz * 78
                        items.append((X + Y + 0.01 * Z, 1 + bz, ('box', X, Y, Z, (gi, gj, bx, by, bz) in tagged)))
    items.sort(key=lambda x: (x[2][1] + x[2][2] if x[2][0] == 'pal' else 0, 0))
    # ordre peintre : par cellule de palette (X0+Y0), puis dans la palette par (bx+by), bz croissant
    groups = {}
    for _, _, it in items:
        if it[0] == 'pal':
            groups.setdefault((it[1], it[2]), [None, []])[0] = it
    for _, _, it in items:
        if it[0] == 'box':
            key = ((it[1] - 6) // 250 * 250, (it[2] - 6) // 250 * 250)
            groups[key][1].append(it)
    for key in sorted(groups, key=lambda k: (k[0] + k[1], k[0])):
        pal, bxs = groups[key]
        b.append(shadow_iso(ox, oy, pal[1], pal[2], 196, 196))
        b.append(pallet(ox, oy, pal[1], pal[2], 196, 196))
        for it in sorted(bxs, key=lambda i: (i[1] + i[2], i[3])):
            b.append(box(ox, oy, it[1], it[2], it[3], 90, 90, 76, tag=it[4], label=True))
    # vignettage léger
    b.append(f'<rect width="{W}" height="{H}" fill="url(#vig)"/>')
    svg('entrepot-nc', W, H, '<g transform="translate(500 92) scale(0.64) translate(-500 0)">' + '\n'.join(b[:-1]) + '</g>' + b[-1], extra='<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></radialGradient>')

# ───────────── 2. Piles de pièces d'or (20 % / 80 %)
def coin_stack(cx, by, n, r=62, th=9, jit=2.5, seed=0):
    random.seed(seed)
    o = [f'<ellipse cx="{cx+18}" cy="{by+10}" rx="{r*1.35:.0f}" ry="{r*0.42:.0f}" fill="#000" opacity="0.32" filter="url(#ombreSol)"/>',
         f'<ellipse cx="{cx+4}" cy="{by+3}" rx="{r*1.02:.0f}" ry="{r*0.33:.0f}" fill="#000" opacity="0.45" filter="url(#flou2)"/>']
    ry = r * 0.34
    for i in range(n):
        x = cx + random.uniform(-jit, jit); y = by - i * th
        o.append(f'<path d="M {x-r:.1f} {y-th:.1f} L {x-r:.1f} {y:.1f} A {r} {ry:.1f} 0 0 0 {x+r:.1f} {y:.1f} L {x+r:.1f} {y-th:.1f} Z" fill="url(#orSide)" stroke="#6b4709" stroke-width="0.8"/>')
        o.append(f'<path d="M {x-r:.1f} {y-th*0.5:.1f} A {r} {ry:.1f} 0 0 0 {x+r:.1f} {y-th*0.5:.1f}" fill="none" stroke="#6b4709" stroke-width="0.9" stroke-dasharray="1.2 2.6" opacity="0.7"/>')
    x = cx; y = by - n * th
    o.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{r}" ry="{ry:.1f}" fill="url(#orTop)" stroke="#8a5f10" stroke-width="1"/>')
    o.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{r*0.78:.1f}" ry="{ry*0.78:.1f}" fill="none" stroke="#a87412" stroke-width="1.6" opacity="0.8"/>')
    o.append(f'<text x="{x:.1f}" y="{y+ry*0.28:.1f}" font-family="Georgia, serif" font-weight="700" font-size="{r*0.5:.0f}" fill="#9a6a0e" text-anchor="middle" transform="translate(0 {y*(1-0.34):.1f}) scale(1 0.34)" opacity="0.85">€</text>')
    o.append(f'<path d="M {x-r*0.6:.1f} {y-ry*0.55:.1f} A {r*0.7:.1f} {ry*0.6:.1f} 0 0 1 {x+r*0.2:.1f} {y-ry*0.85:.1f}" fill="none" stroke="#fffbe0" stroke-width="3" opacity="0.7" stroke-linecap="round"/>')
    return '\n'.join(o)

def pieces():
    W, H = 1000, 720
    b = [f'<rect width="{W}" height="{H}" fill="url(#bureau)"/>', f'<rect width="{W}" height="{H}" fill="#fff" filter="url(#grain)" opacity="0.5"/>']
    # veinage du bureau
    random.seed(9)
    for i in range(26):
        y = 40 + i * 27 + random.uniform(-6, 6)
        b.append(f'<path d="M 0 {y:.0f} C 250 {y+random.uniform(-14,14):.0f}, 600 {y+random.uniform(-14,14):.0f}, 1000 {y+random.uniform(-10,10):.0f}" stroke="#4a2c12" stroke-width="{random.uniform(0.8,2.2):.1f}" fill="none" opacity="0.22"/>')
    # 4 petites piles (80 % des propriétaires) et une énorme (20 %)
    for i, (cx, n) in enumerate([(130, 3), (290, 2), (450, 4), (610, 2)]):
        b.append(coin_stack(cx, 620, n, r=58, th=10, seed=i))
    b.append(coin_stack(820, 640, 48, r=78, th=11, seed=7))
    # pièces éparpillées
    for (x, y, r) in [(560, 668, 34), (700, 690, 30)]:
        b.append(f'<ellipse cx="{x+6}" cy="{y+5}" rx="{r}" ry="{r*0.34:.0f}" fill="#000" opacity="0.35" filter="url(#flou2)"/>')
        b.append(f'<ellipse cx="{x}" cy="{y+4}" rx="{r}" ry="{r*0.34:.0f}" fill="#7a5310"/>')
        b.append(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*0.34:.0f}" fill="url(#orTop)" stroke="#8a5f10"/>')
    b.append(f'<rect width="{W}" height="{H}" fill="url(#vig)"/>')
    svg('pieces-or', W, H, '\n'.join(b), extra='<linearGradient id="bureau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4424"/><stop offset="1" stop-color="#3e2512"/></linearGradient><radialGradient id="vig" cx="0.55" cy="0.5" r="0.8"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></radialGradient>')

# ───────────── 3. Courrier de réclamations clients
def enveloppe(x, y, w, h, rot, stamp=True, seed=0):
    o = [f'<g transform="translate({x} {y}) rotate({rot})" filter="url(#ombreDouce)">',
         f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="4" fill="url(#papier)" stroke="#b7b0a2" stroke-width="1.2"/>',
         f'<path d="M {-w/2} {-h/2} L 0 {h*0.08} L {w/2} {-h/2}" fill="none" stroke="#c3bcae" stroke-width="2"/>',
         f'<path d="M {-w/2} {h/2} L {-w*0.08} {-h*0.02} M {w/2} {h/2} L {w*0.08} {-h*0.02}" stroke="#d1cbbd" stroke-width="1.5"/>',
         f'<rect x="{w/2-70}" y="{-h/2+14}" width="52" height="60" fill="#e9eef5" stroke="#9aa9bd" stroke-dasharray="3 2"/>',
         f'<rect x="{w/2-64}" y="{-h/2+20}" width="40" height="48" fill="#3b6fc0" opacity="0.65"/>']
    for i in range(3):
        o.append(f'<rect x="{-w*0.2}" y="{h*0.12+i*16}" width="{w*0.42 - i*20}" height="5" rx="2" fill="#6d6a64" opacity="0.55"/>')
    if stamp:
        o.append(f'<g transform="translate({-w*0.12} {-h*0.16}) rotate(-12)" opacity="0.88"><rect x="-120" y="-24" width="240" height="48" rx="6" fill="none" stroke="#c21c30" stroke-width="5"/><text x="0" y="11" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="30" fill="#c21c30" text-anchor="middle" letter-spacing="2">RÉCLAMATION</text></g>')
    o.append('</g>')
    return '\n'.join(o)

def reclamations():
    W, H = 1000, 720
    b = [f'<ellipse cx="520" cy="640" rx="430" ry="60" fill="#000" opacity="0.25" filter="url(#ombreSol)"/>']
    for i, (x, y, r) in enumerate([(330, 470, -14), (640, 500, 10), (480, 410, -4), (300, 300, 8), (680, 330, -9), (500, 250, 3)]):
        b.append(enveloppe(x, y, 380, 240, r, stamp=True, seed=i))
    svg('reclamations', W, H, '\n'.join(b))

# ───────────── 4. Causes (gros plans)
def gros_carton(ox, oy, k, **kw):
    return shadow_iso(ox, oy, 0, 0, 200, 170, k, 0.45) + box(ox, oy, 0, 0, 0, 200, 170, 150, k=k, **kw)

def cause_etiquette():
    W, H = 640, 480; ox, oy, k = 330, 215, 1.15
    b = [f'<ellipse cx="330" cy="440" rx="230" ry="30" fill="#000" opacity="0.32" filter="url(#ombreSol)"/>', gros_carton(ox, oy, k, label=False)]
    p = lambda a, bb, c: P(ox, oy, a, bb, c, k)
    # étiquette mal posée : de travers, coin décollé, code-barres maculé
    L = [p(30, 170, 118), p(150, 170, 132), p(160, 170, 52), p(38, 170, 34)]
    b.append(f'<polygon points="{pts(L)}" fill="#f8f7f2" stroke="#a9a293" stroke-width="1.2"/>')
    for i in range(14):
        f = 0.1 + i * 0.058; wdt = 2.6 if i % 3 else 1.4
        a = (L[0][0] + (L[1][0] - L[0][0]) * f, L[0][1] + (L[1][1] - L[0][1]) * f + 16)
        c = (L[3][0] + (L[2][0] - L[3][0]) * f, L[3][1] + (L[2][1] - L[3][1]) * f - 22)
        b.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{c[0]:.1f}" y2="{c[1]:.1f}" stroke="#1c1c1c" stroke-width="{wdt}"/>')
    b.append(f'<path d="M {L[0][0]+55:.0f} {L[0][1]+30:.0f} q 30 18 60 6 q 20 30 -10 52 q -40 6 -55 -20 z" fill="#2b2b2b" opacity="0.55" filter="url(#flou2)"/>')
    # coin décollé (ombre + recto)
    cx, cy = L[2]
    b.append(f'<path d="M {cx-38:.0f} {cy-2:.0f} L {cx:.0f} {cy:.0f} L {cx-6:.0f} {cy-36:.0f} Z" fill="#000" opacity="0.25" filter="url(#flou2)"/>')
    b.append(f'<path d="M {cx-34:.0f} {cy-6:.0f} L {cx+4:.0f} {cy+14:.0f} L {cx-8:.0f} {cy-34:.0f} Z" fill="#e4e0d5" stroke="#a9a293"/>')
    b.append(f'<text x="{(L[0][0]+L[1][0])/2:.0f}" y="{L[0][1]+8:.0f}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" fill="#333" text-anchor="middle" transform="rotate(-20 {(L[0][0]+L[1][0])/2:.0f} {L[0][1]+8:.0f})">LOT 2412-B</text>')
    svg('cause-etiquette', W, H, '\n'.join(b))

def cause_fuite():
    W, H = 640, 480; ox, oy, k = 330, 205, 1.15
    b = [f'<ellipse cx="340" cy="425" rx="230" ry="30" fill="#000" opacity="0.3" filter="url(#ombreSol)"/>']
    # flaque au sol (devant le carton)
    b.append('<path d="M 120 420 C 100 398, 180 384, 290 392 C 400 380, 540 388, 560 412 C 580 446, 480 466, 360 462 C 240 472, 140 452, 120 420 Z" fill="url(#flaque)"/>')
    b.append('<path d="M 190 410 C 250 398, 330 396, 390 402" stroke="#fff" stroke-width="5" opacity="0.6" fill="none" stroke-linecap="round"/>')
    b.append('<ellipse cx="480" cy="432" rx="26" ry="7" fill="#fff" opacity="0.35"/>')
    b.append(gros_carton(ox, oy, k, label=True, wet=0.75))
    p = lambda a, bb, c: P(ox, oy, a, bb, c, k)
    # traînées d'humidité et gouttes
    a = p(120, 170, 40)
    b.append(f'<path d="M {a[0]:.0f} {a[1]:.0f} q 4 30 -2 58" stroke="#5d9cc0" stroke-width="7" fill="none" opacity="0.8" stroke-linecap="round"/>')
    for (dx, dy, r) in [(-2, 76, 7), (4, 100, 5)]:
        b.append(f'<path d="M {a[0]+dx:.0f} {a[1]+dy-r*1.6:.0f} q {r} {r*1.6} 0 {r*2.4} q {-r} {-r*0.8} 0 {-r*2.4} z" fill="url(#liquide)" stroke="#3f7ea3" stroke-width="0.8"/>')
    # coin du carton ramolli (plus sombre)
    q = [p(170, 170, 0), p(200, 170, 0), p(200, 120, 0), p(200, 120, 40)]
    b.append(f'<polygon points="{pts(q)}" fill="#3a230d" opacity="0.35" filter="url(#flou2)"/>')
    svg('cause-fuite', W, H, '\n'.join(b))

def roue(cx, cy, r):
    o = [f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#caoutchouc)"/>',
         f'<circle cx="{cx}" cy="{cy}" r="{r*0.93:.1f}" fill="none" stroke="#000" stroke-width="{r*0.1:.1f}" stroke-dasharray="3 5" opacity="0.5"/>',
         f'<circle cx="{cx}" cy="{cy}" r="{r*0.6:.1f}" fill="url(#chrome)" stroke="#4a5258" stroke-width="1.5"/>',
         f'<circle cx="{cx}" cy="{cy}" r="{r*0.42:.1f}" fill="#8f989f" stroke="#59626a"/>']
    for i in range(6):
        a = math.radians(i * 60 + 15)
        o.append(f'<circle cx="{cx+math.cos(a)*r*0.3:.1f}" cy="{cy+math.sin(a)*r*0.3:.1f}" r="{r*0.05:.1f}" fill="#30363b"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r*0.12:.1f}" fill="#2b3035"/>')
    o.append(f'<path d="M {cx-r*0.55:.1f} {cy-r*0.25:.1f} A {r*0.6:.1f} {r*0.6:.1f} 0 0 1 {cx-r*0.05:.1f} {cy-r*0.58:.1f}" stroke="#fff" stroke-width="3" opacity="0.6" fill="none"/>')
    return '\n'.join(o)

def cause_retard():
    W, H = 640, 480
    b = [f'<ellipse cx="300" cy="420" rx="270" ry="26" fill="#000" opacity="0.35" filter="url(#ombreSol)"/>']
    # caisse fourgon
    b.append('<rect x="40" y="150" width="380" height="230" rx="10" fill="url(#blanc)" stroke="#8a939a" stroke-width="2"/>')
    b.append('<rect x="40" y="150" width="380" height="230" rx="10" fill="url(#bordsH)"/>')
    for x in range(70, 420, 60):
        b.append(f'<line x1="{x}" y1="156" x2="{x}" y2="374" stroke="#b9c0c6" stroke-width="1.5"/>')
    b.append('<rect x="70" y="230" width="320" height="56" rx="6" fill="#0e2a5c"/>')
    b.append('<text x="230" y="268" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="30" fill="#fff" text-anchor="middle" letter-spacing="3">LIVRAISON</text>')
    b.append('<rect x="50" y="160" width="360" height="8" rx="4" fill="#fff" opacity="0.8"/>')
    # cabine
    b.append('<path d="M 420 210 L 520 210 Q 548 212 562 246 L 596 312 Q 604 330 604 350 L 604 380 L 420 380 Z" fill="url(#bleu)" stroke="#0b2147" stroke-width="2"/>')
    b.append('<path d="M 438 226 L 512 226 Q 530 228 540 252 L 566 306 L 438 306 Z" fill="url(#verre)" stroke="#0b2147" stroke-width="2"/>')
    b.append('<path d="M 452 300 L 500 230 L 520 230 L 472 300 Z" fill="#fff" opacity="0.28"/>')
    b.append('<rect x="452" y="318" width="26" height="7" rx="3" fill="url(#chrome)"/>')
    b.append('<rect x="586" y="330" width="18" height="16" rx="4" fill="#fff3b0" stroke="#a08d3a"/>')
    b.append('<rect x="560" y="360" width="50" height="22" rx="5" fill="url(#acierNoir)"/>')
    b.append('<path d="M 422 214 L 520 214" stroke="#9fc0ff" stroke-width="3" opacity="0.6"/>')
    # châssis et roues
    b.append('<rect x="40" y="372" width="570" height="18" rx="6" fill="url(#acierNoir)"/>')
    for cx in (130, 340, 520):
        b.append(f'<ellipse cx="{cx+4}" cy="428" rx="58" ry="10" fill="#000" opacity="0.55" filter="url(#flou2)"/>')
        b.append(f'<path d="M {cx-64} 392 A 64 64 0 0 1 {cx+64} 392 Z" fill="#1b1d1f"/>')
        b.append(roue(cx, 392, 48))
    svg('cause-retard', W, H, '\n'.join(b), extra='<linearGradient id="bordsH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.08" stop-color="#000" stop-opacity="0"/><stop offset="0.92" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.2"/></linearGradient>')

def horloge(name='horloge'):
    W, H = 300, 300
    b = ['<circle cx="150" cy="158" r="128" fill="#000" opacity="0.3" filter="url(#flou6)"/>',
         '<circle cx="150" cy="150" r="128" fill="url(#chrome)" stroke="#4a5258" stroke-width="2"/>',
         '<circle cx="150" cy="150" r="108" fill="url(#cadran)" stroke="#9aa3aa" stroke-width="2"/>']
    for i in range(60):
        a = math.radians(i * 6)
        r1 = 96 if i % 5 else 86
        b.append(f'<line x1="{150+math.sin(a)*r1:.1f}" y1="{150-math.cos(a)*r1:.1f}" x2="{150+math.sin(a)*102:.1f}" y2="{150-math.cos(a)*102:.1f}" stroke="#222" stroke-width="{4 if i % 5 == 0 else 1.5}"/>')
    b.append('<path d="M 150 150 L 150 42 A 108 108 0 0 1 243 96 Z" fill="#d7263d" opacity="0.18"/>')
    b.append('<path d="M 64 92 A 108 108 0 0 1 236 92" fill="none" stroke="#fff" stroke-width="10" opacity="0.35" stroke-linecap="round"/>')
    svg(name, W, H, '\n'.join(b), extra='<radialGradient id="cadran" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dde2"/></radialGradient>')

def cause_condition():
    W, H = 640, 480; ox, oy, k = 330, 215, 1.15
    b = [f'<ellipse cx="340" cy="430" rx="230" ry="34" fill="#000" opacity="0.3" filter="url(#ombreSol)"/>']
    p = lambda a, bb, c: P(ox, oy, a, bb, c, k)
    w, d, h = 200, 170, 150
    # carton écrasé : dessus enfoncé, arête cassée
    A = p(0, 0, h); B = p(w, 0, h - 10); C = p(w, d, h - 46); D = p(0, d, h - 4)
    Cm = p(w * 0.55, d, h - 70); Bm = p(w, d * 0.5, h - 64)
    Cb = p(w, d, 0); Db = p(0, d, 0); Bb = p(w, 0, 0)
    b.append(shadow_iso(ox, oy, 0, 0, w, d, k, 0.45))
    b.append(f'<polygon points="{pts([A, B, Bm, C, Cm, D])}" fill="url(#kTop)" stroke="#8a6331" stroke-width="1.5" stroke-linejoin="round"/>')
    b.append(f'<polygon points="{pts([D, Cm, C, Cb, Db])}" fill="url(#kLeft)" stroke="#7c5428" stroke-width="1.5" stroke-linejoin="round"/>')
    b.append(f'<polygon points="{pts([C, Bm, B, Bb, Cb])}" fill="url(#kRight)" stroke="#5e3d18" stroke-width="1.5" stroke-linejoin="round"/>')
    # creux sombre de l'enfoncement + plis
    b.append(f'<polygon points="{pts([p(w*0.4, d*0.5, h-20), Bm, C, Cm])}" fill="#5a3a16" opacity="0.45" filter="url(#flou2)"/>')
    for (a1, a2) in [((w * 0.55, d, h - 70), (w * 0.5, d, h * 0.35)), ((w, d * 0.5, h - 64), (w, d * 0.62, h * 0.3)), ((w * 0.3, d, h - 30), (w * 0.22, d, h * 0.55))]:
        u = p(*a1); v = p(*a2)
        b.append(f'<line x1="{u[0]:.1f}" y1="{u[1]:.1f}" x2="{v[0]:.1f}" y2="{v[1]:.1f}" stroke="#3e2710" stroke-width="2.2" opacity="0.6"/>')
        b.append(f'<line x1="{u[0]+2:.1f}" y1="{u[1]+1:.1f}" x2="{v[0]+2:.1f}" y2="{v[1]+1:.1f}" stroke="#f3d6a5" stroke-width="1.2" opacity="0.6"/>')
    # coin déchiré : carton ondulé visible
    t0 = p(w, d, h - 46); t1 = p(w * 0.82, d, h - 46); t2 = p(w, d * 0.85, h - 60)
    b.append(f'<polygon points="{pts([t0, t1, (t0[0]-6, t0[1]+30), t2])}" fill="#e0b883" stroke="#6e4a20"/>')
    for i in range(5):
        b.append(f'<line x1="{t1[0]+i*5:.1f}" y1="{t1[1]+2+i*5:.1f}" x2="{t1[0]+10+i*5:.1f}" y2="{t1[1]+12+i*5:.1f}" stroke="#8a6331" stroke-width="1.5"/>')
    # ruban arraché
    u = p(0, d * 0.45, h - 2); v = p(w * 0.6, d * 0.45, h - 40)
    b.append(f'<line x1="{u[0]:.1f}" y1="{u[1]:.1f}" x2="{v[0]:.1f}" y2="{v[1]:.1f}" stroke="#e6cf9d" stroke-width="12" opacity="0.85" stroke-linecap="round"/>')
    # pictogrammes « fragile » (verre) et « haut »
    g = p(w * 0.75, d, h * 0.5)
    b.append(f'<g transform="translate({g[0]-20:.0f} {g[1]-30:.0f}) skewY(-30)"><path d="M 0 0 h 26 q 0 26 -13 30 v 16 h 8 v 4 h -20 v -4 h 8 v -16 q -13 -4 -13 -30 z" fill="#222" opacity="0.75"/></g>')
    svg('cause-condition', W, H, '\n'.join(b))

def cause_autres():
    W, H = 640, 480
    b = [f'<ellipse cx="320" cy="400" rx="260" ry="30" fill="#000" opacity="0.28" filter="url(#ombreSol)"/>']
    # vis
    b.append('<g transform="translate(150 300) rotate(-28)"><rect x="-8" y="-10" width="150" height="20" rx="3" fill="url(#chrome)" stroke="#4a5258"/>')
    for i in range(14):
        b.append(f'<line x1="{6+i*10}" y1="-10" x2="{12+i*10}" y2="10" stroke="#3a4146" stroke-width="2"/>')
    b.append('<rect x="-36" y="-26" width="30" height="52" rx="6" fill="url(#chrome)" stroke="#4a5258"/><rect x="-30" y="-4" width="20" height="8" fill="#2b3035"/></g>')
    # écrou hexagonal
    hx = ' '.join(f'{360+math.cos(math.radians(a))*58:.1f},{330+math.sin(math.radians(a))*40:.1f}' for a in range(0, 360, 60))
    b.append(f'<polygon points="{hx}" transform="translate(0 14)" fill="#4a5258"/>')
    b.append(f'<polygon points="{hx}" fill="url(#chrome)" stroke="#4a5258" stroke-width="1.5"/>')
    b.append('<ellipse cx="360" cy="330" rx="26" ry="18" fill="#2b3035"/><ellipse cx="360" cy="326" rx="26" ry="18" fill="none" stroke="#9aa3aa" stroke-width="2" stroke-dasharray="4 3"/>')
    # bouchon plastique fendu
    b.append('<g transform="translate(500 290)"><rect x="-56" y="-10" width="112" height="70" rx="12" fill="url(#bouchon)" stroke="#8f1022"/>')
    for i in range(10):
        b.append(f'<line x1="{-48+i*10.5}" y1="0" x2="{-48+i*10.5}" y2="52" stroke="#7a0f1d" stroke-width="2" opacity="0.5"/>')
    b.append('<ellipse cx="0" cy="-10" rx="56" ry="18" fill="#ff6b78" stroke="#8f1022"/><path d="M 10 -26 l -8 30 l 12 18 l -6 30" stroke="#3a0a10" stroke-width="3" fill="none"/></g>')
    svg('cause-autres', W, H, '\n'.join(b), extra='<linearGradient id="bouchon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f1022"/><stop offset="0.3" stop-color="#ff5a6a"/><stop offset="0.6" stop-color="#d7263d"/><stop offset="1" stop-color="#6d0b18"/></linearGradient>')

# ───────────── 5. Presse-papiers avec le diagramme de Pareto imprimé
def classeur():
    W, H = 640, 860
    b = ['<rect x="78" y="70" width="500" height="760" rx="26" fill="#000" opacity="0.35" filter="url(#flou6)"/>',
         '<rect x="60" y="50" width="500" height="760" rx="26" fill="url(#masonite)" stroke="#4a2c10" stroke-width="2"/>',
         '<rect x="60" y="50" width="500" height="760" rx="26" fill="#fff" filter="url(#grain)" opacity="0.6"/>',
         '<rect x="96" y="120" width="428" height="650" rx="4" fill="#000" opacity="0.25" filter="url(#flou2)"/>',
         '<rect x="92" y="112" width="428" height="650" rx="4" fill="url(#papierB)"/>',
         '<text x="306" y="200" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="26" fill="#1c2a44" text-anchor="middle">PARETO — NC DU MOIS</text>',
         '<line x1="130" y1="218" x2="484" y2="218" stroke="#1c2a44" stroke-width="2"/>']
    vals = [60, 50, 25, 10, 5]; x0, y0, hmax = 150, 650, 330
    b.append(f'<line x1="{x0-10}" y1="{y0}" x2="480" y2="{y0}" stroke="#333" stroke-width="2"/><line x1="{x0-10}" y1="{y0}" x2="{x0-10}" y2="{y0-hmax-20}" stroke="#333" stroke-width="2"/>')
    cum = 0; pp = []
    for i, v in enumerate(vals):
        x = x0 + i * 64; hh = v / 60 * hmax * 0.8
        b.append(f'<rect x="{x}" y="{y0-hh:.0f}" width="48" height="{hh:.0f}" fill="url(#orange)" opacity="0.92"/>')
        b.append(f'<text x="{x+24}" y="{y0-hh-8:.0f}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="17" fill="#333" text-anchor="middle">{v}</text>')
        cum += v; pp.append((x + 24, y0 - cum / 150 * hmax))
    b.append(f'<polyline points="{pts(pp)}" fill="none" stroke="#1c2a44" stroke-width="3"/>')
    for (x, y) in pp:
        b.append(f'<circle cx="{x}" cy="{y:.0f}" r="5" fill="#1c2a44"/>')
    b.append(f'<line x1="{x0-10}" y1="{y0-0.733*hmax:.0f}" x2="480" y2="{y0-0.733*hmax:.0f}" stroke="#d7263d" stroke-width="2" stroke-dasharray="7 5"/><text x="482" y="{y0-0.733*hmax-6:.0f}" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="18" fill="#d7263d" text-anchor="end">73 %</text>')
    # annotation au stylo : cercle sur les deux premières barres
    b.append(f'<ellipse cx="{x0+56}" cy="{y0-150}" rx="96" ry="200" fill="none" stroke="#1f5bd8" stroke-width="3.5" opacity="0.8" transform="rotate(-4 {x0+56} {y0-150})"/>')
    for i, l in enumerate(['Étiq.', 'Fuites', 'Retard', 'Cond.', 'Autres']):
        b.append(f'<text x="{x0+i*64+24}" y="{y0+24}" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#444" text-anchor="middle">{l}</text>')
    for i in range(3):
        b.append(f'<rect x="130" y="{700+i*18}" width="{300-i*70}" height="6" rx="3" fill="#8b8a85" opacity="0.5"/>')
    # pince métallique
    b.append('<rect x="210" y="22" width="200" height="110" rx="20" fill="#000" opacity="0.3" filter="url(#flou2)"/>')
    b.append('<path d="M 200 70 Q 200 20 250 20 L 370 20 Q 420 20 420 70 L 420 118 L 200 118 Z" fill="url(#chromeH)" stroke="#4a5258" stroke-width="2"/>')
    b.append('<rect x="262" y="38" width="96" height="24" rx="12" fill="#3a4146"/><rect x="214" y="96" width="192" height="8" rx="4" fill="#fff" opacity="0.6"/>')
    # stylo
    b.append('<g transform="translate(470 520) rotate(28)"><rect x="-12" y="-150" width="24" height="270" rx="10" fill="url(#bleuH)"/><path d="M -12 120 L 0 158 L 12 120 Z" fill="#d8dde1"/><path d="M -3 150 L 0 160 L 3 150 Z" fill="#222"/><rect x="8" y="-140" width="6" height="90" rx="3" fill="url(#chromeH)"/><rect x="-8" y="-146" width="5" height="250" rx="2" fill="#fff" opacity="0.35"/></g>')
    svg('classeur-pareto', W, H, '\n'.join(b), extra='<linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6c757c"/><stop offset="0.25" stop-color="#ffffff"/><stop offset="0.5" stop-color="#9aa3aa"/><stop offset="0.75" stop-color="#e3e7ea"/><stop offset="1" stop-color="#4a5258"/></linearGradient><linearGradient id="bleuH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0e2a5c"/><stop offset="0.35" stop-color="#3d74d4"/><stop offset="1" stop-color="#0b1f45"/></linearGradient>')

for f in (entrepot, pieces, reclamations, cause_etiquette, cause_fuite, cause_retard, cause_condition, cause_autres, classeur):
    f()
print('ok', sorted(os.listdir(OUT)))
