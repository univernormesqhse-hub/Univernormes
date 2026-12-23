import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {getLength, getPointAtLength} from '@remotion/paths';
import {easeInOut, prog, useT} from '../anim';
import {sansFont} from '../theme';
import {MAIN} from '../dicotb/DicoTableauBlanc';
import {Chemin, Main} from '../tableaublanc/TableauBlanc';

/**
 * Moteur « whiteboard premium » UNIVERSNORMES QHSE (modèle de « Identifier ou évaluer les risques ? ») :
 * une seule main par séquence (FileMain + MainUnique), écriture au feutre manuscrite (Permanent Marker / Kalam),
 * tracés SVG, illustrations tracées puis colorisées, gomme entre les séquences, palette institutionnelle.
 */
export const C = {navy: '#142B45', vert: '#168653', orange: '#F39A32', rouge: '#D94141', graphite: '#252525', blanc: '#FFFFFF'};

/* ---------- main unique ---------- */

export type P = [number, number];
export type Seg = {a: number; f: number; pos: ((t: number) => P) | null};
export const REPOS: P = [1190, 1780]; // hors cadre, en bas à droite
export const ALLER = 0.32; // temps pour rejoindre / quitter le tableau

/**
 * Écriture au feutre : polices manuscrites (Permanent Marker pour les titres et les mots-clés en couleur,
 * Kalam pour le texte courant), lettres posées une à une avec de petites irrégularités (hauteur, inclinaison).
 */
export const MARKER = 'Permanent Marker';
export const MAIN_LEVEE = 'Kalam';
export type Police = 'marker' | 'main';
// fonte(pol, taille, motCle) : un mot-clé au feutre dans du texte courant est un peu plus grand pour rester lisible
export const fonte = (pol: Police, taille: number, motCle = false) => (pol === 'marker' ? {famille: MARKER, poids: 400, px: taille * (motCle ? 1.14 : 0.98)} : {famille: MAIN_LEVEE, poids: 700, px: taille * 1.16});
export const canvasMesure = new Map<string, (txt: string) => number>();
export const mesure = (pol: Police, taille: number, motCle = false) => {
  const cle = pol + taille + (motCle ? 'k' : '');
  let m = canvasMesure.get(cle);
  if (!m) {
    const f = fonte(pol, taille, motCle);
    const ctx = document.createElement('canvas').getContext('2d')!;
    ctx.font = `${f.poids} ${f.px}px "${f.famille}"`;
    m = (txt: string) => ctx.measureText(txt).width;
    canvasMesure.set(cle, m);
  }
  return m;
};
export const hasard = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Plan d'écriture : instant de début/fin de chaque lettre, position de la pointe à chaque instant. */
export type Lettre = {ligne: number; k: number; c: string; pol: Police; acc: boolean; mc: boolean; x: number; w: number; t0: number; t1: number; amp: number; traits: number; dy: number; rot: number};
export type Plan = {lettres: Lettre[]; nbLignes: number; y: number; taille: number; lh: number; duree: number};
export const planifier = (lignesBrutes: string[], taille0: number, y: number, pos: {cx?: number; x?: number}, vitesse: number, police: Police): Plan => {
  // découpe : caractère + accent (*mot*) ; les mots-clés du texte courant passent au feutre épais
  const lignes = lignesBrutes.map((b) => {
    const out: {c: string; acc: boolean}[] = [];
    let dedans = false;
    for (const c of b) {
      if (c === '*') dedans = !dedans;
      else out.push({c, acc: dedans});
    }
    return out;
  });
  const polDe = (acc: boolean): Police => (police === 'marker' || acc ? 'marker' : 'main');
  const motCle = (acc: boolean) => acc && police === 'main';
  const largeur = (li: {c: string; acc: boolean}[], taille: number) => li.reduce((s, ch) => s + mesure(polDe(ch.acc), taille, motCle(ch.acc))(ch.c), 0);
  let taille = taille0;
  const xMax = pos.x !== undefined ? 1040 - pos.x : 980;
  const wMax0 = Math.max(...lignes.map((li) => largeur(li, taille0)));
  if (wMax0 > xMax) taille = (taille0 * xMax) / wMax0; // jamais de texte coupé
  const wMax = Math.max(...lignes.map((li) => largeur(li, taille)));
  const x0 = pos.x ?? (pos.cx ?? 540) - wMax / 2;
  const lh = taille * 1.22;
  const pxs = taille * vitesse;
  const lettres: Lettre[] = [];
  let t = 0;
  let n = 0;
  lignes.forEach((li, i) => {
    if (i > 0) t += 0.16;
    let x = x0 + (lignes.length > 1 ? (hasard(i + y) - 0.5) * taille * 0.25 : 0);
    li.forEach((ch, k) => {
      const pol = polDe(ch.acc);
      const w = mesure(pol, taille, motCle(ch.acc))(ch.c);
      const espace = ch.c === ' ';
      const d = espace ? (w / pxs) * 0.7 + 0.05 : (w / pxs) * (0.85 + 0.3 * hasard(n));
      lettres.push({
        ligne: i, k, c: ch.c, pol, acc: ch.acc, mc: motCle(ch.acc), x, w, t0: t, t1: t + d,
        amp: espace ? 0 : 0.45 + 0.2 * hasard(n + 7),
        traits: Math.max(1, Math.round(w / (taille * 0.3))),
        dy: (hasard(n + 3) - 0.5) * taille * 0.06 - (x - x0) * 0.012, // ligne qui remonte légèrement, lettres inégales
        rot: (hasard(n + 5) - 0.5) * 5,
      });
      x += w;
      t += d;
      n++;
    });
  });
  return {lettres, nbLignes: lignes.length, y, taille, lh, duree: t};
};
export const pointeEcriture = (p: Plan, u: number): P => {
  const L = p.lettres;
  if (u <= 0) return [L[0].x, p.y + L[0].dy + p.lh * 0.6];
  for (let j = 0; j < L.length; j++) {
    const le = L[j];
    if (u < le.t0) {
      // entre deux lignes : glissement de la fin de la précédente au début de la suivante
      const pr = L[j - 1];
      const q = (u - pr.t1) / (le.t0 - pr.t1);
      const a: P = [pr.x + pr.w, p.y + pr.ligne * p.lh + pr.dy + p.lh * 0.6];
      const b: P = [le.x, p.y + le.ligne * p.lh + le.dy + p.lh * 0.6];
      const e = easeInOut(q);
      return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(q * Math.PI) * 30];
    }
    if (u < le.t1) {
      const f = (u - le.t0) / (le.t1 - le.t0);
      const zig = Math.abs(Math.sin(f * Math.PI * (le.traits + 0.5)));
      const base = p.y + le.ligne * p.lh + le.dy;
      return [le.x + le.w * f, base + p.lh * (0.3 + le.amp * zig)];
    }
  }
  const der = L[L.length - 1];
  return [der.x + der.w, p.y + der.ligne * p.lh + der.dy + p.lh * 0.6];
};

/**
 * File d'attente de la main pour une séquence. t() : tracé SVG ; e() : texte ; cache() : la main laisse la place
 * (dessin d'illustration qui a sa propre main). Instant effectif = max(voulu, fin du précédent + pause).
 */
export class FileMain {
  segs: Seg[] = [];
  fin = -1;
  constructor(private d: number, private nom: string, private r = 1) {}
  private placer(at: number, duree: number) {
    const a = Math.max(at * this.r, this.fin + 0.06); // at : instant voulu en temps de la voix d'origine (× r si la voix est ralentie)
    this.fin = a + duree;
    if (this.fin > this.d - 0.36) throw new Error(`${this.nom} : la main déborde (${this.fin.toFixed(2)} s > ${(this.d - 0.36).toFixed(2)} s)`);
    return a;
  }
  t(at: number, duree: number, d: string) {
    const a = this.placer(at, duree);
    const L = getLength(d);
    this.segs.push({a, f: a + duree, pos: (t) => {
      const p = getPointAtLength(d, prog(t, a, a + duree, easeInOut) * L);
      return p ? [p.x, p.y] : REPOS;
    }});
    return a;
  }
  e(at: number, l: string[], taille: number, y: number, pos: {cx?: number; x?: number}, vitesse = 14, police: Police = taille >= 60 ? 'marker' : 'main') {
    const plan = planifier(l, taille, y, pos, vitesse, police);
    const a = this.placer(at, plan.duree);
    this.segs.push({a, f: a + plan.duree, pos: (t) => pointeEcriture(plan, t - a)});
    return {a, plan};
  }
  /** Illustration tracée (composant Dessin avec sansMain) : la main unique suit la pointe, puis le front de colorisation. */
  dessin(at: number, duree: number, ch: Chemin, x: number, y: number, largeur: number) {
    const a = this.placer(at, duree + 0.75);
    const k = largeur / ch.w;
    const N = ch.points.length;
    const tc = a + duree + 0.25;
    this.segs.push({a, f: a + duree + 0.7, pos: (t) => {
      if (t < a + duree) {
        const n = Math.floor(prog(t, a, a + duree, (u) => u) * N);
        const h = ch.points[Math.max(0, Math.min(N - 1, n - 1))];
        return [x + h[0] * k, y + h[1] * k];
      }
      const der = ch.points[N - 1];
      const fin: P = [x + der[0] * k, y + der[1] * k];
      if (t < tc) {
        const e = easeInOut((t - a - duree) / 0.25);
        return [fin[0] + (x - fin[0]) * e, fin[1] + (y - fin[1]) * e];
      }
      const cc = prog(t, tc, tc + 0.45, easeInOut);
      return [x + cc * largeur * 1.2, y + cc * ch.h * k * 1.2];
    }});
    return {a, couleurA: tc};
  }
  cache(at: number, duree: number) {
    const a = this.placer(at, duree);
    this.segs.push({a, f: a + duree, pos: null});
    return a;
  }
}

/** La main unique : suit le segment en cours, glisse entre deux segments, se retire hors cadre dans les longues pauses. */
export const MainUnique: React.FC<{q: FileMain}> = ({q}) => {
  const t = useT();
  const S = q.segs;
  if (!S.length) return null;
  const lerp = (a: P, b: P, x: number): P => {
    const e = easeInOut(Math.max(0, Math.min(1, x)));
    return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(Math.PI * Math.max(0, Math.min(1, x))) * 40];
  };
  const debut = (g: Seg): P => (g.pos ? g.pos(g.a) : REPOS);
  const finS = (g: Seg): P => (g.pos ? g.pos(g.f) : REPOS);
  let p: P | null = null;
  const i = S.findIndex((g) => t < g.f);
  if (i === -1) {
    const der = S[S.length - 1];
    p = lerp(finS(der), REPOS, (t - der.f) / ALLER);
  } else {
    const g = S[i];
    if (t >= g.a) p = g.pos ? g.pos(t) : REPOS;
    else {
      const prev: P = i === 0 ? REPOS : finS(S[i - 1]);
      const tPrev = i === 0 ? -10 : S[i - 1].f;
      const gap = g.a - tPrev;
      if (gap <= 0.9) p = lerp(prev, debut(g), (t - tPrev) / gap);
      else if (t < tPrev + ALLER) p = lerp(prev, REPOS, (t - tPrev) / ALLER);
      else if (t > g.a - ALLER) p = lerp(REPOS, debut(g), (t - (g.a - ALLER)) / ALLER);
      else p = REPOS;
    }
  }
  if (p[0] > 1150) return null;
  return <Main x={p[0]} y={p[1]} main={MAIN} />;
};

/* ---------- primitives ---------- */

/** Tracé SVG qui se dessine progressivement (la main est gérée par FileMain). */
export const Trace: React.FC<{d: string; at: number; duree: number; c?: string; ep?: number; remplir?: string; remplirA?: number}> = ({d, at, duree, c = C.graphite, ep = 7, remplir, remplirA}) => {
  const t = useT();
  const L = React.useMemo(() => getLength(d), [d]);
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const fA = remplirA ?? at + duree;
  const fo = remplir ? interpolate(t, [fA, fA + 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {remplir && <path d={d} fill={remplir} opacity={fo} stroke="none" />}
      <path d={d} fill="none" stroke={c} strokeWidth={ep} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
    </svg>
  );
};

/** Texte écrit selon son plan : chaque lettre se dévoile de gauche à droite sous la pointe. */
export const Ecrit: React.FC<{w: {a: number; plan: Plan}; c?: string; accent?: string}> = ({w, c = C.graphite, accent = C.orange}) => {
  const t = useT();
  const {a, plan} = w;
  if (t < a) return null;
  const u = t - a;
  return (
    <>
      {plan.lettres.map((le, j) => {
        if (u <= le.t0 || le.c === ' ') return null;
        const f = Math.min(1, (u - le.t0) / (le.t1 - le.t0));
        const fo = fonte(le.pol, plan.taille, le.mc);
        return (
          <div
            key={j}
            style={{
              position: 'absolute', left: le.x, top: plan.y + le.ligne * plan.lh + le.dy, height: plan.lh, lineHeight: `${plan.lh}px`,
              fontFamily: fo.famille, fontWeight: fo.poids, fontSize: fo.px, color: le.acc ? accent : c, whiteSpace: 'pre',
              transform: `rotate(${le.rot}deg)`, transformOrigin: '50% 70%',
              clipPath: f < 1 ? `inset(-30% ${(1 - f) * 100}% -30% -10%)` : undefined,
            }}
          >
            {le.c}
          </div>
        );
      })}
    </>
  );
};

/** Effaceur : gomme qui balaie l'écran ; tout ce qui est à gauche de la gomme disparaît. */
export const Gomme: React.FC<{x: number}> = ({x}) => (
  <div style={{position: 'absolute', left: x, top: 520, width: 240, height: 900, transform: 'rotate(6deg)', zIndex: 26}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: 'linear-gradient(90deg, #2E2E2E, #4A4A4A)', boxShadow: '0 20px 40px rgba(0,0,0,0.25)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, borderRadius: '0 0 26px 26px', background: '#9A9A96'}} />
  </div>
);
export const Effaceur: React.FC<{at: number; duree?: number}> = ({at, duree = 0.32}) => {
  const t = useT();
  if (t < at) return null;
  const x = -260 + prog(t, at, at + duree, easeInOut) * 1600;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(0, x + 120), background: C.blanc, zIndex: 25}} />
      <Gomme x={x} />
    </>
  );
};

export const ellipse = (cx: number, cy: number, rx: number, ry: number) => {
  const N = 60;
  const pts = Array.from({length: N + 1}, (_, i) => {
    const k = i / N;
    const a = -Math.PI * 0.75 + k * Math.PI * 2 * 1.12;
    const w = 1 + 0.04 * Math.sin(k * 9) + 0.05 * k;
    return `${(cx + Math.cos(a) * rx * w).toFixed(1)},${(cy + Math.sin(a) * ry * w).toFixed(1)}`;
  });
  return `M${pts.join(' L')}`;
};

export const rect = (x: number, y: number, w: number, h: number, r = 26) => `M${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;
export const cercle = (cx: number, cy: number, r: number) => `M${cx},${cy - r} A${r},${r} 0 1,1 ${cx - 0.01},${cy - r} Z`;
export const fleche = (x1: number, y1: number, x2: number, y2: number, k = 30) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p1 = [x2 - k * Math.cos(a - 0.5), y2 - k * Math.sin(a - 0.5)];
  const p2 = [x2 - k * Math.cos(a + 0.5), y2 - k * Math.sin(a + 0.5)];
  return `M${x1},${y1} L${x2},${y2} M${p1[0]},${p1[1]} L${x2},${y2} L${p2[0]},${p2[1]}`;
};
export const loupe = (cx: number, cy: number, r: number) => `${cercle(cx, cy, r)} M${cx + r * 0.72},${cy + r * 0.72} L${cx + r * 1.55},${cy + r * 1.55}`;
export const triangle = (cx: number, cy: number, r: number) => `M${cx},${cy - r} L${cx + r * 0.95},${cy + r * 0.65} L${cx - r * 0.95},${cy + r * 0.65} Z M${cx},${cy - r * 0.42} V${cy + r * 0.12} M${cx},${cy + r * 0.36} V${cy + r * 0.4}`;
export const balance = (cx: number, cy: number, k: number) =>
  `M${cx},${cy - 90 * k} V${cy + 90 * k} M${cx - 60 * k},${cy + 90 * k} H${cx + 60 * k} M${cx - 110 * k},${cy - 60 * k} H${cx + 110 * k}` +
  ` M${cx - 110 * k},${cy - 60 * k} L${cx - 150 * k},${cy + 10 * k} M${cx - 110 * k},${cy - 60 * k} L${cx - 70 * k},${cy + 10 * k} M${cx - 155 * k},${cy + 10 * k} Q${cx - 110 * k},${cy + 55 * k} ${cx - 65 * k},${cy + 10 * k} Z` +
  ` M${cx + 110 * k},${cy - 60 * k} L${cx + 70 * k},${cy + 10 * k} M${cx + 110 * k},${cy - 60 * k} L${cx + 150 * k},${cy + 10 * k} M${cx + 65 * k},${cy + 10 * k} Q${cx + 110 * k},${cy + 55 * k} ${cx + 155 * k},${cy + 10 * k} Z`;

/** Apparition douce (pastille, chiffre). */
export const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const t = useT();
  const p = prog(t, at, at + 0.3, easeInOut);
  if (t < at) return null;
  return <div style={{position: 'absolute', opacity: p, transform: `scale(${0.7 + 0.3 * p})`, ...style}}>{children}</div>;
};

/** Léger zoom continu sur la scène (respiration de caméra). */
export const Zoom: React.FC<{duree: number; children: React.ReactNode; cy?: number}> = ({duree, children, cy = 960}) => {
  const t = useT();
  const z = 1 + 0.025 * Math.min(1, t / duree);
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `540px ${cy}px`}}>{children}</AbsoluteFill>;
};

/* ---------- habillage ---------- */

export const Texture: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none', mixBlendMode: 'multiply', opacity: 0.05}}>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

export const Signature: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 48, top: 44, display: 'flex', alignItems: 'center', gap: 16, zIndex: 28}}>
      <Img src={staticFile('promo/logo.png')} style={{height: 92}} />
    </div>
    <div style={{position: 'absolute', right: 52, top: 74, zIndex: 28, fontFamily: sansFont, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: C.navy}}>
      UNIVERSNORMES <span style={{color: C.vert}}>QHSE</span>
    </div>
    <div style={{position: 'absolute', left: 48, right: 48, top: 170, height: 3, background: `linear-gradient(90deg, ${C.vert}, ${C.vert}00)`, zIndex: 28}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', zIndex: 28, fontFamily: sansFont, fontWeight: 600, fontStyle: 'italic', fontSize: 28, color: C.navy, opacity: 0.75}}>
      Des normes aujourd’hui, <span style={{color: C.vert}}>un avenir durable demain</span>
    </div>
  </>
);

/** Couverture très courte, balayée par la gomme (fin à « duree »). */
export const CouverturePremium: React.FC<{duree: number; lignes: React.ReactNode; sous?: string; image?: string}> = ({duree, lignes, sous, image}) => {
  const t = useT();
  const x = -260 + prog(t, duree - 0.34, duree - 0.02, easeInOut) * 1600;
  return (
    <AbsoluteFill style={{zIndex: 40}}>
      <AbsoluteFill style={{background: C.blanc, clipPath: `inset(0 0 0 ${Math.max(0, x + 120)}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: image ? 120 : 330, display: 'flex', justifyContent: 'center'}}>
          <Img src={staticFile('promo/logo.png')} style={{width: image ? 380 : 520}} />
        </div>
        {image && (
          <div style={{position: 'absolute', left: 190, top: 430, width: 700, height: 700, display: 'flex', justifyContent: 'center'}}>
            <Img src={staticFile(image)} style={{width: 700, height: 700, objectFit: 'contain'}} />
          </div>
        )}
        <div style={{position: 'absolute', left: 60, right: 60, top: image ? 1160 : 880, textAlign: 'center', fontFamily: MARKER}}>
          <div style={{fontSize: 100, lineHeight: 1.05, color: C.navy}}>{lignes}</div>
          {sous && <div style={{marginTop: 26, fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 50, color: C.graphite}}>{sous}</div>}
          <div style={{marginTop: 46, display: 'inline-block', padding: '14px 34px', borderRadius: 50, background: C.navy, color: '#fff', fontFamily: sansFont, fontWeight: 800, fontSize: 30, letterSpacing: 2}}>
            UNIVERSNORMES <span style={{color: C.orange}}>QHSE</span>
          </div>
        </div>
      </AbsoluteFill>
      {t > duree - 0.34 && <Gomme x={x} />}
    </AbsoluteFill>
  );
};
