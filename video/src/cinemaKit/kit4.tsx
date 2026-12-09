/**
 * Kit 4 « cinéma 2D » — techniques de motion design avancées, 100 % 2D, sans particules ni musique.
 * Chaque composant est piloté par le temps absolu `t` (secondes) et se pose en absolu dans le cadre 1080 × 1920.
 *  1. CamWorld      caméra virtuelle sur un monde plus grand que le cadre (trajectoire lissée + flou de bougé calculé sur la vitesse)
 *  2. InkPath       tracé SVG qui se dessine puis se remplit (encre → aplat)
 *  3. HiliteText    typographie cinétique mot à mot (montée sous masque) + surligneur qui se pose derrière les mots-clés
 *  4. GearTrain     engrenages qui s'entraînent avec les vrais rapports de dents (sens alterné, calage de phase)
 *  5. OrbitSystem   orbite elliptique en pseudo-profondeur (échelle + ordre d'affichage), satellites qui se déplient
 *  6. Lens          loupe optique : le contenu est rendu deux fois, la copie agrandie est découpée dans un disque mobile
 *  7. WaveWipe      volet liquide à bord sinusoïdal, trois couches décalées (entrée puis sortie)
 *  8. RankSort      tableau qui se calcule puis se trie (animation FLIP des lignes)
 *  9. IsoSite       plan de site isométrique : bâtiments extrudés en 2D, périmètre en fourmis marchantes
 * 10. FlowRail      carte de processus : liaisons à flux pointillé et jeton qui suit le chemin
 * 11. SplitSlider   avant / après avec poignée qui balaie
 * 12. ShockRing     onde de choc en anneaux
 * 13. MorphBadge    forme qui se transforme (cercle → hexagone → étoile → engrenage) par interpolation de points
 * 14. CycleWheel    roue PDCA : arcs qui se tracent, jeton qui tourne, lettre active
 * 15. Funnel        entonnoir : les feuilles tombent avec gravité et rotation, seules les utiles ressortent
 * 16. Signature     signature manuscrite tracée à la plume sur un document
 * 17. TargetShot    fléchette qui suit une parabole jusqu'au centre de la cible, vibration à l'impact
 * 18. SproutGrow    jeune pousse qui grandit (tige tracée, feuilles qui se déplient)
 * 19. DashBuild     tableau de bord qui se construit (barres, courbe tracée, anneau)
 */
import React from 'react';
import {Easing} from 'remotion';
import {FONT, cl, easeIn, easeInOut, easeOut, lerp, pop, ramp, useT} from '../promoParcoursIphone/kit';

export const MONO4 = '"JetBrains Mono", "IBM Plex Mono", "DejaVu Sans Mono", monospace';
export const INK4 = '#0F172A';
const easeSoft = Easing.bezier(0.45, 0, 0.2, 1);
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const vis = (t: number, at: number, out?: number) => t >= at && (out === undefined || t <= out + 0.45);
const fadeOut = (t: number, out?: number) => (out === undefined ? 1 : 1 - ramp(t, out, out + 0.4, easeIn));

/* ───────── 1. caméra virtuelle ───────── */
export type CamKey = [number, number, number, number]; // [t, x, y, zoom] : point du monde placé au centre de la fenêtre
const camAt = (keys: CamKey[], t: number) => {
  if (t <= keys[0][0]) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const [ta, xa, ya, za] = keys[i], [tb, xb, yb, zb] = keys[i + 1];
    if (t <= tb) {
      const k = easeSoft(cl((t - ta) / Math.max(0.001, tb - ta)));
      // zoom interpolé en logarithme : vitesse perçue constante
      return [t, lerp(xa, xb, k), lerp(ya, yb, k), Math.exp(lerp(Math.log(za), Math.log(zb), k))] as CamKey;
    }
  }
  return keys[keys.length - 1];
};
export const CamWorld: React.FC<{x?: number; y: number; w?: number; h: number; keys: CamKey[]; at: number; out?: number; blur?: boolean; bg?: string; children: React.ReactNode}> = ({x = 0, y, w = 1080, h, keys, at, out, blur = true, bg, children}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const [, cx, cy, z] = camAt(keys, t), [, px, py, pz] = camAt(keys, t - 1 / 30);
  const v = Math.hypot((cx - px) * z, (cy - py) * z) + Math.abs(Math.log(z / pz)) * 900;
  const b = blur ? Math.min(6, v / 22) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: 24, background: bg, opacity: ramp(t, at, at + 0.35) * fadeOut(t, out)}}>
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${w / 2 - cx * z}px, ${h / 2 - cy * z}px) scale(${z})`, filter: b > 0.3 ? `blur(${b.toFixed(2)}px)` : undefined}}>{children}</div>
  </div>;
};

/* ───────── 2. tracé qui se dessine ───────── */
export const InkPath: React.FC<{d: string; at: number; dur?: number; c?: string; w?: number; fill?: string; fillAt?: number; dash?: string; cap?: 'round' | 'butt'}> = ({d, at, dur = 0.8, c = INK4, w = 6, fill, fillAt, dash, cap = 'round'}) => {
  const t = useT();
  const k = ramp(t, at, at + dur, easeInOut);
  const f = fill && fillAt !== undefined ? ramp(t, fillAt, fillAt + 0.4) : 0;
  if (dash) return <path d={d} fill={fill ?? 'none'} fillOpacity={f} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap={cap} strokeLinejoin="round" style={{clipPath: undefined}} opacity={k > 0 ? 1 : 0} />;
  return <path d={d} fill={fill ?? 'none'} fillOpacity={f} stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} />;
};

/* ───────── 3. typographie cinétique + surligneur ───────── */
export type HW = [number, string]; // [instant, mot]
export const HiliteText: React.FC<{x: number; y: number; w: number; words: HW[]; hl?: string[]; fs?: number; c?: string; hc?: string; lh?: number; align?: 'left' | 'center'; out?: number; weight?: number}> = ({x, y, w, words, hl = [], fs = 64, c = INK4, hc = '#FFD43B', lh = 1.22, align = 'left', out, weight = 800}) => {
  const t = useT();
  if (!words.length || !vis(t, words[0][0] - 0.1, out)) return null;
  const norm = (s: string) => s.toLowerCase().replace(/[.,:;!?«»"“”]/g, '');
  const hset = new Set(hl.map(norm));
  return <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: FONT, fontWeight: weight, fontSize: fs, lineHeight: lh, color: c, textAlign: align, opacity: fadeOut(t, out), letterSpacing: -0.5}}>
    {words.map(([at, wd], i) => {
      const k = ramp(t, at, at + 0.38, easeOut);
      const isH = hset.has(norm(wd));
      const hk = isH ? ramp(t, at + 0.12, at + 0.5, easeInOut) : 0;
      return <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: fs * 0.12, marginBottom: -fs * 0.12, marginRight: fs * 0.26, position: 'relative'}}>
        {isH && <span style={{position: 'absolute', left: -fs * 0.08, right: -fs * 0.08, top: fs * 0.16, bottom: fs * 0.04, background: hc, borderRadius: fs * 0.12, transformOrigin: '0 50%', transform: `scaleX(${hk}) skewX(-6deg)`}} />}
        <span style={{display: 'inline-block', position: 'relative', transform: `translateY(${(1 - k) * fs * 1.1}px) rotate(${(1 - k) * 6}deg)`, opacity: k > 0 ? 1 : 0}}>{wd}</span>
      </span>;
    })}
  </div>;
};

/* ───────── 4. engrenages ───────── */
const gearPath = (n: number, r: number, depth: number, hole: number) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, s = (Math.PI * 2) / n;
    const P = (a: number, rr: number) => `${(Math.cos(a) * rr).toFixed(2)} ${(Math.sin(a) * rr).toFixed(2)}`;
    pts.push(`${i ? 'L' : 'M'} ${P(a0, r - depth)}`, `L ${P(a0 + s * 0.12, r - depth)}`, `L ${P(a0 + s * 0.25, r + depth)}`, `L ${P(a0 + s * 0.5, r + depth)}`, `L ${P(a0 + s * 0.63, r - depth)}`, `L ${P(a0 + s, r - depth)}`);
  }
  pts.push('Z', `M ${hole} 0 A ${hole} ${hole} 0 1 0 ${-hole} 0 A ${hole} ${hole} 0 1 0 ${hole} 0 Z`);
  return pts.join(' ');
};
export type Gear = {x: number; y: number; n: number; c: string; at: number; label?: string; icon?: React.ReactNode};
/** m = module (rayon primitif = n·m/2). Les engrenages doivent être tangents : on calcule le sens et la phase de chacun à partir du premier. */
export const GearTrain: React.FC<{y: number; gears: Gear[]; m?: number; speed?: number; start: number; out?: number; h?: number}> = ({y, gears, m = 9, speed = 40, start, out, h = 800}) => {
  const t = useT();
  if (!vis(t, Math.min(...gears.map((g) => g.at)), out)) return null;
  const run = t < start ? 0 : (t - start) * speed * Math.min(1, (t - start) / 0.6);
  // propagation : chaque roue est entraînée par la précédente (rapport de dents, sens inverse)
  const ang: number[] = [];
  gears.forEach((g, i) => {
    if (i === 0) { ang.push(run); return; }
    const p = gears[i - 1];
    const dir = Math.atan2(g.y - p.y, g.x - p.x) * 180 / Math.PI;
    // calage : au point de contact, une dent de la menante tombe dans un creux de la menée
    ang.push(-(ang[i - 1] - dir) * p.n / g.n + dir + 180 + 180 / g.n);
  });
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: h, opacity: fadeOut(t, out)}}>
    <svg width={1080} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      {gears.map((g, i) => {
        const q = Math.min(1.08, pop(t, g.at, 30, 10, 150));
        const r = (g.n * m) / 2;
        return <g key={i} transform={`translate(${g.x} ${g.y}) scale(${q})`} opacity={q > 0 ? 1 : 0}>
          <g transform={`rotate(${ang[i]})`}>
            <path d={gearPath(g.n, r, m * 0.9, r * 0.28)} fill={g.c} fillRule="evenodd" stroke={INK4} strokeWidth={5} strokeLinejoin="round" />
            <circle r={r * 0.62} fill="none" stroke="#ffffff55" strokeWidth={4} strokeDasharray="10 12" />
          </g>
        </g>;
      })}
    </svg>
    {gears.map((g, i) => (g.label || g.icon) && t >= g.at + 0.2 ? <div key={i} style={{position: 'absolute', left: g.x - 150, top: g.y - 40, width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transform: `scale(${Math.min(1, pop(t, g.at + 0.2))})`}}>
      {g.icon}
      {g.label && <div style={{background: '#fff', border: `4px solid ${INK4}`, borderRadius: 12, padding: '4px 14px', fontFamily: FONT, fontWeight: 900, fontSize: 26, color: INK4, whiteSpace: 'nowrap', boxShadow: `4px 4px 0 ${INK4}`}}>{g.label}</div>}
    </div> : null)}
  </div>;
};

/* ───────── 5. orbite en pseudo-profondeur ───────── */
export type Planet = {at: number; label: string; c: string; icon: React.ReactNode; subs: string[]; open: number; close?: number};
export const OrbitSystem: React.FC<{y: number; h?: number; at: number; center: React.ReactNode; planets: Planet[]; rx?: number; ry?: number; spin?: number; focus?: [number, number][]; out?: number}> = ({y, h = 880, at, center, planets, rx = 380, ry = 150, spin = 9, focus = [], out}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const cx = 540, cy = h / 2 - 30;
  // angle du système : rotation lente, puis la planète mise en avant vient se placer devant (90°) et y reste
  const n = planets.length;
  let A = (t - at) * spin, hold: number | null = null;
  for (const [fi, ft] of focus) {
    if (t < ft) break;
    const from: number = hold ?? (ft - at) * spin;
    const want = 90 - (fi * 360) / n;
    const tgt: number = from + ((((want - from) % 360) + 540) % 360 - 180);
    A = lerp(from, tgt, ramp(t, ft, ft + 0.8, easeInOut)); hold = tgt;
  }
  const ring = ramp(t, at, at + 0.9, easeInOut);
  const items = planets.map((p, i) => {
    const rad = ((A + (i * 360) / n) * Math.PI) / 180;
    const depth = (Math.sin(rad) + 1) / 2; // 0 = fond, 1 = devant
    return {p, i, x: cx + Math.cos(rad) * rx, y: cy + Math.sin(rad) * ry, depth};
  });
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: h, opacity: fadeOut(t, out)}}>
    <svg width={1080} height={h} style={{position: 'absolute'}}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK4} strokeOpacity={0.35} strokeWidth={4} strokeDasharray="14 12" pathLength={1000} strokeDashoffset={(1 - ring) * 1000 - t * 40} style={{strokeDasharray: `${ring * 1000} 1000`}} />
      <ellipse cx={cx} cy={cy} rx={rx * 0.62} ry={ry * 0.62} fill="none" stroke={INK4} strokeOpacity={0.15} strokeWidth={3} />
    </svg>
    {[...items].sort((a, b) => a.depth - b.depth).map(({p, i, x, y: py, depth}) => {
      const q = Math.min(1.06, pop(t, p.at, 30, 10, 170));
      const s = lerp(0.62, 1.08, depth) * q;
      const front = depth > 0.5;
      const op = ramp(t, p.open, p.open + 0.5) * (p.close === undefined ? 1 : 1 - ramp(t, p.close, p.close + 0.3));
      return <React.Fragment key={p.label}>
        {front && <div style={{position: 'absolute', left: cx, top: cy, width: 0, height: 0, zIndex: 2}} />}
        <div style={{position: 'absolute', left: x - 120, top: py - 120, width: 240, height: 240, zIndex: Math.round(depth * 100) + 5, transform: `scale(${s})`, opacity: q > 0 ? lerp(0.55, 1, depth) : 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 150, height: 150, borderRadius: 75, background: p.c, border: `6px solid ${INK4}`, boxShadow: `0 ${10 + depth * 18}px ${18 + depth * 20}px rgba(15,23,42,${0.15 + depth * 0.2})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{p.icon}</div>
          <div style={{marginTop: 10, background: '#fff', border: `4px solid ${INK4}`, borderRadius: 12, padding: '4px 14px', fontFamily: FONT, fontWeight: 900, fontSize: 30, color: INK4, whiteSpace: 'nowrap'}}>{p.label}</div>
        </div>
        {op > 0 && <div style={{position: 'absolute', left: Math.max(20, Math.min(1080 - 360, x - 180)), top: py > cy ? py + 150 * s : py - 150 * s - p.subs.length * 50, width: 340, zIndex: 300, display: 'flex', flexDirection: 'column', gap: 8}}>
          {p.subs.map((sb, j) => { const k = ramp(t, p.open + j * 0.12, p.open + j * 0.12 + 0.35); return <div key={sb} style={{alignSelf: 'center', background: p.c, color: '#fff', border: `4px solid ${INK4}`, borderRadius: 999, padding: '4px 18px', fontFamily: FONT, fontWeight: 800, fontSize: 26, opacity: k, transform: `translateY(${(1 - k) * 20}px) scale(${lerp(0.7, 1, k)})`, whiteSpace: 'nowrap'}}>{sb}</div>; })}
        </div>}
      </React.Fragment>;
    })}
    <div style={{position: 'absolute', left: cx - 130, top: cy - 130, width: 260, height: 260, zIndex: 50, transform: `scale(${Math.min(1.05, pop(t, at + 0.1, 30, 10, 160))})`}}>{center}</div>
  </div>;
};

/* ───────── 6. loupe optique ───────── */
export const Lens: React.FC<{x: number; y: number; w: number; h: number; at: number; path: [number, number, number][]; r?: number; zoom?: number; out?: number; children: React.ReactNode}> = ({x, y, w, h, at, path, r = 130, zoom = 1.9, out, children}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  let lx = path[0][1], ly = path[0][2];
  for (let i = 0; i < path.length - 1; i++) {
    const [ta, xa, ya] = path[i], [tb, xb, yb] = path[i + 1];
    if (t >= ta && t <= tb) { const k = easeInOut(cl((t - ta) / (tb - ta))); lx = lerp(xa, xb, k); ly = lerp(ya, yb, k); }
    if (t > tb) { lx = xb; ly = yb; }
  }
  const q = Math.min(1.05, pop(t, path[0][0], 30, 10, 160));
  const rr = r * q;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: ramp(t, at, at + 0.3) * fadeOut(t, out)}}>
    {children}
    {rr > 1 && <>
      <div style={{position: 'absolute', inset: 0, clipPath: `circle(${rr}px at ${lx}px ${ly}px)`, background: '#fff'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${lx}px ${ly}px`, transform: `scale(${zoom})`}}>{children}</div>
      </div>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
        <defs><radialGradient id="lensglare" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1F5BD8" stopOpacity="0.18" /></radialGradient></defs>
        <circle cx={lx} cy={ly} r={rr} fill="url(#lensglare)" />
        <circle cx={lx} cy={ly} r={rr} fill="none" stroke={INK4} strokeWidth={14} />
        <circle cx={lx} cy={ly} r={rr - 9} fill="none" stroke="#94A3B8" strokeWidth={4} />
        <line x1={lx + rr * 0.72} y1={ly + rr * 0.72} x2={lx + rr * 1.45} y2={ly + rr * 1.45} stroke={INK4} strokeWidth={30} strokeLinecap="round" />
        <line x1={lx + rr * 0.78} y1={ly + rr * 0.78} x2={lx + rr * 0.95} y2={ly + rr * 0.95} stroke="#64748B" strokeWidth={34} strokeLinecap="butt" />
      </svg>
    </>}
  </div>;
};

/* ───────── 7. volet liquide ───────── */
export const WaveWipe: React.FC<{at: number; y?: number; h?: number; dur?: number; hold?: number; colors?: string[]; children?: React.ReactNode}> = ({at, y = 0, h = 1920, dur = 0.55, hold = 0.12, colors = ['#FFD43B', '#1F5BD8', '#0E2A5C']}) => {
  const t = useT();
  const total = dur * 2 + hold + 0.2;
  if (t < at || t > at + total) return null;
  const layer = (c: string, li: number) => {
    const a = at + li * 0.07;
    const kin = ramp(t, a, a + dur, easeInOut), kout = ramp(t, a + dur + hold, a + dur * 2 + hold, easeInOut);
    const amp = 60, W = 1080 + amp * 2;
    const pts: string[] = [];
    const N = 24;
    const lead = -amp + kin * W, trail = -amp + kout * W;
    for (let j = 0; j <= N; j++) { const yy = (j / N) * h; pts.push(`${(lead + Math.sin(yy / 140 + t * 9 + li) * amp * (1 - Math.abs(kin - 0.5) * 0.8)).toFixed(1)}px ${yy.toFixed(1)}px`); }
    for (let j = N; j >= 0; j--) { const yy = (j / N) * h; pts.push(`${(trail + Math.sin(yy / 160 + t * 8 + li * 2) * amp * 0.8).toFixed(1)}px ${yy.toFixed(1)}px`); }
    return <div key={li} style={{position: 'absolute', left: 0, top: y, width: 1080, height: h, background: c, clipPath: `polygon(${pts.join(',')})`}} />;
  };
  return <div style={{position: 'absolute', inset: 0, zIndex: 60, pointerEvents: 'none'}}>{colors.map(layer)}</div>;
};

/* ───────── 8. tableau qui se trie (FLIP) ───────── */
export type RankRow = {at: number; label: string; sub: string; p: number; s: number; icon: React.ReactNode};
export const RankSort: React.FC<{y: number; at: number; rows: RankRow[]; calc: number; sort: number; title: string; c?: string; out?: number}> = ({y, at, rows, calc, sort, title, c = '#D7263D', out}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const score = rows.map((r) => r.p * r.s);
  const order = rows.map((_, i) => i).sort((a, b) => score[b] - score[a]);
  const rank = rows.map((_, i) => order.indexOf(i));
  const k = ramp(t, sort, sort + 0.9, easeInOut);
  const RH = 150, max = Math.max(...score);
  const dots = (n: number, col: string, kk: number) => <div style={{display: 'flex', gap: 6}}>{[0, 1, 2, 3].map((j) => <div key={j} style={{width: 20, height: 20, borderRadius: 10, border: `3px solid ${INK4}`, background: j < n && kk > j / 4 ? col : '#fff'}} />)}</div>;
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, opacity: fadeOut(t, out)}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: INK4, color: '#fff', borderRadius: '18px 18px 0 0', padding: '14px 24px', fontFamily: MONO4, fontWeight: 800, fontSize: 24, letterSpacing: 3, opacity: ramp(t, at, at + 0.3)}}><span>{title}</span><span style={{color: '#FFD43B'}}>PROBABILITÉ × SÉVÉRITÉ</span></div>
    <div style={{position: 'relative', height: RH * rows.length + 10, background: '#fff', border: `5px solid ${INK4}`, borderTop: 'none', borderRadius: '0 0 18px 18px'}}>
      {rows.map((r, i) => {
        const q = ramp(t, r.at, r.at + 0.45);
        const yy = lerp(i, rank[i], k) * RH + 5;
        const cq = ramp(t, calc + i * 0.15, calc + i * 0.15 + 0.6);
        const top = rank[i] === 0 && k > 0.95;
        return <div key={r.label} style={{position: 'absolute', left: 10, right: 10, top: yy, height: RH - 10, display: 'flex', alignItems: 'center', gap: 18, padding: '0 16px', borderRadius: 14, background: top ? `${c}14` : '#F8FAFC', border: `3px solid ${top ? c : '#E2E8F0'}`, opacity: q, transform: `translateX(${(1 - q) * 60}px)`, zIndex: Math.round(10 + Math.sin(k * Math.PI) * (rank[i] < i ? 10 : 0))}}>
          <div style={{width: 46, fontFamily: MONO4, fontWeight: 900, fontSize: 34, color: k > 0.5 ? c : '#94A3B8'}}>{k > 0.5 ? rank[i] + 1 : '·'}</div>
          <div style={{width: 84, height: 84, borderRadius: 18, background: `${c}18`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.icon}</div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 32, color: INK4}}>{r.label}</div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 22, color: '#64748B'}}>{r.sub}</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end'}}>{dots(r.p, '#F28C28', cq)}{dots(r.s, c, cq)}</div>
          <div style={{width: 170, height: 26, borderRadius: 13, background: '#E2E8F0', overflow: 'hidden', border: `3px solid ${INK4}`}}><div style={{width: `${(score[i] / max) * 100 * ramp(t, calc + 0.5 + i * 0.15, calc + 1.2 + i * 0.15)}%`, height: '100%', background: c}} /></div>
        </div>;
      })}
    </div>
  </div>;
};

/* ───────── 9. plan de site isométrique ───────── */
const ISO = (gx: number, gy: number, gz = 0, u = 46) => [(gx - gy) * u * 0.866, (gx + gy) * u * 0.5 - gz * u];
export type IsoBox = {gx: number; gy: number; w: number; d: number; h: number; c: string; at: number; label?: string};
export const IsoSite: React.FC<{ox: number; oy: number; u?: number; boxes: IsoBox[]; fence?: {at: number; pts: [number, number][]; c?: string}; zones?: {at: number; pts: [number, number][]; c: string; label: string}[]; ground?: [number, number]}> = ({ox, oy, u = 46, boxes, fence, zones = [], ground = [16, 12]}) => {
  const t = useT();
  const P = (gx: number, gy: number, gz = 0) => { const [x, y] = ISO(gx, gy, gz, u); return `${(ox + x).toFixed(1)},${(oy + y).toFixed(1)}`; };
  const shade = (hex: string, f: number) => { const n = parseInt(hex.slice(1), 16); const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f); return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`; };
  const [GW, GD] = ground;
  const sorted = [...boxes].sort((a, b) => a.gx + a.gy - (b.gx + b.gy));
  return <svg width={2400} height={1800} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <polygon points={[P(0, 0), P(GW, 0), P(GW, GD), P(0, GD)].join(' ')} fill="#E8EEF6" stroke="#B6C3D6" strokeWidth={3} />
    {Array.from({length: GW + 1}, (_, i) => <line key={`a${i}`} x1={ox + ISO(i, 0, 0, u)[0]} y1={oy + ISO(i, 0, 0, u)[1]} x2={ox + ISO(i, GD, 0, u)[0]} y2={oy + ISO(i, GD, 0, u)[1]} stroke="#D3DDEA" strokeWidth={1.5} />)}
    {Array.from({length: GD + 1}, (_, i) => <line key={`b${i}`} x1={ox + ISO(0, i, 0, u)[0]} y1={oy + ISO(0, i, 0, u)[1]} x2={ox + ISO(GW, i, 0, u)[0]} y2={oy + ISO(GW, i, 0, u)[1]} stroke="#D3DDEA" strokeWidth={1.5} />)}
    {zones.map((z, i) => { const k = ramp(t, z.at, z.at + 0.6); return <polygon key={i} points={z.pts.map(([a, b]) => P(a, b)).join(' ')} fill={z.c} fillOpacity={0.22 * k} stroke={z.c} strokeWidth={4} strokeOpacity={k} />; })}
    {sorted.map((b, i) => {
      const k = Math.min(1.04, pop(t, b.at, 30, 12, 150));
      if (k <= 0) return null;
      const h = b.h * k;
      const {gx, gy, w, d} = b;
      return <g key={i}>
        <polygon points={[P(gx + w, gy, 0), P(gx + w, gy + d, 0), P(gx + w, gy + d, h), P(gx + w, gy, h)].join(' ')} fill={shade(b.c, 0.78)} stroke={INK4} strokeWidth={2.5} />
        <polygon points={[P(gx, gy + d, 0), P(gx + w, gy + d, 0), P(gx + w, gy + d, h), P(gx, gy + d, h)].join(' ')} fill={shade(b.c, 0.62)} stroke={INK4} strokeWidth={2.5} />
        <polygon points={[P(gx, gy, h), P(gx + w, gy, h), P(gx + w, gy + d, h), P(gx, gy + d, h)].join(' ')} fill={shade(b.c, 1.08)} stroke={INK4} strokeWidth={2.5} />
        {/* fenêtres sur la façade avant */}
        {h > 1.2 && Array.from({length: Math.max(1, Math.floor(w))}, (_, j) => <polygon key={j} points={[P(gx + j + 0.25, gy + d, h * 0.35), P(gx + j + 0.75, gy + d, h * 0.35), P(gx + j + 0.75, gy + d, h * 0.65), P(gx + j + 0.25, gy + d, h * 0.65)].join(' ')} fill="#DCEBFF" opacity={0.85} />)}
      </g>;
    })}
    {fence && (() => {
      const k = ramp(t, fence.at, fence.at + 1.4, easeInOut);
      const d = fence.pts.map(([a, b], i) => `${i ? 'L' : 'M'} ${P(a, b).replace(',', ' ')}`).join(' ') + ' Z';
      return <g>
        <path d={d} fill="none" stroke={fence.c ?? '#D7263D'} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
        {k >= 1 && <path d={d} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="14 14" strokeDashoffset={-t * 60} />}
      </g>;
    })()}
    {sorted.map((b, i) => b.label && t >= b.at + 0.4 ? (() => { const [x, y] = ISO(b.gx + b.w / 2, b.gy + b.d / 2, b.h, u); const q = Math.min(1, pop(t, b.at + 0.4)); return <g key={`l${i}`} transform={`translate(${ox + x} ${oy + y - 40}) scale(${q})`}>
      <rect x={-b.label.length * 8.6 - 14} y={-24} width={b.label.length * 17.2 + 28} height={44} rx={10} fill="#fff" stroke={INK4} strokeWidth={4} />
      <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={INK4}>{b.label}</text>
    </g>; })() : null)}
  </svg>;
};

/* ───────── 10. carte de processus à flux ───────── */
export type FNode = {id: string; x: number; y: number; at: number; title: string; sub: string; c: string; icon?: React.ReactNode; w?: number};
export const FlowRail: React.FC<{y: number; h?: number; nodes: FNode[]; links: [string, string, number][]; token?: {at: number; dur: number; route: string[]}; out?: number}> = ({y, h = 880, nodes, links, token, out}) => {
  const t = useT();
  if (!nodes.length || !vis(t, Math.min(...nodes.map((n) => n.at)), out)) return null;
  const N = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const W = (n: FNode) => n.w ?? 300;
  const anchor = (a: FNode, b: FNode) => {
    const dx = b.x - a.x, dy = b.y - a.y;
    if (Math.abs(dx) / (W(a) / 2) > Math.abs(dy) / 60) return [a.x + Math.sign(dx) * W(a) / 2, a.y, b.x - Math.sign(dx) * W(b) / 2, b.y];
    return [a.x, a.y + Math.sign(dy) * 62, b.x, b.y - Math.sign(dy) * 62];
  };
  const seg = (a: FNode, b: FNode) => { const [x1, y1, x2, y2] = anchor(a, b); const mx = (x1 + x2) / 2; return Math.abs(y1 - y2) < 4 || Math.abs(x1 - x2) < 4 ? `M ${x1} ${y1} L ${x2} ${y2}` : `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`; };
  // jeton : position le long de la route (segments droits entre centres d'ancrage, approximés par Bézier échantillonnée)
  let tok: [number, number] | null = null;
  if (token && t >= token.at) {
    const u = ((t - token.at) / token.dur) % 1;
    const r = token.route; const nSeg = r.length - 1; const si = Math.min(nSeg - 1, Math.floor(u * nSeg)); const k = easeInOut(u * nSeg - si);
    const [x1, y1, x2, y2] = anchor(N[r[si]], N[r[si + 1]]); const mx = (x1 + x2) / 2;
    const bz = (p0: number, p1: number, p2: number, p3: number, s: number) => (1 - s) ** 3 * p0 + 3 * (1 - s) ** 2 * s * p1 + 3 * (1 - s) * s * s * p2 + s ** 3 * p3;
    tok = Math.abs(y1 - y2) < 4 || Math.abs(x1 - x2) < 4 ? [lerp(x1, x2, k), lerp(y1, y2, k)] : [bz(x1, mx, mx, x2, k), bz(y1, y1, y2, y2, k)];
  }
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: h, opacity: fadeOut(t, out)}}>
    <svg width={1080} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      <defs><marker id="flowarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={INK4} /></marker></defs>
      {links.map(([a, b, at], i) => { const k = ramp(t, at, at + 0.6, easeInOut); return <g key={i}>
        <path d={seg(N[a], N[b])} fill="none" stroke="#CBD5E1" strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} strokeLinecap="round" />
        {k >= 1 && <path d={seg(N[a], N[b])} fill="none" stroke={INK4} strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={-(t - at) * 70} markerEnd="url(#flowarr)" />}
      </g>; })}
    </svg>
    {nodes.map((n) => { const q = Math.min(1.06, pop(t, n.at, 30, 11, 170)); return <div key={n.id} style={{position: 'absolute', left: n.x - W(n) / 2, top: n.y - 62, width: W(n), height: 124, transform: `scale(${q})`, opacity: q > 0 ? 1 : 0, background: '#fff', border: `5px solid ${INK4}`, borderRadius: 18, boxShadow: `6px 6px 0 ${n.c}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
      {n.icon && <div style={{width: 70, height: 70, borderRadius: 16, background: `${n.c}1F`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n.icon}</div>}
      <div style={{minWidth: 0}}><div style={{fontFamily: FONT, fontWeight: 900, fontSize: 30, color: INK4, whiteSpace: 'nowrap'}}>{n.title}</div><div style={{fontFamily: FONT, fontWeight: 600, fontSize: 21, color: '#64748B', whiteSpace: 'nowrap'}}>{n.sub}</div></div>
    </div>; })}
    {tok && <div style={{position: 'absolute', left: tok[0] - 22, top: tok[1] - 22, width: 44, height: 44, borderRadius: 22, background: '#FFD43B', border: `5px solid ${INK4}`, boxShadow: '0 0 0 8px rgba(255,212,59,0.35)', zIndex: 20}} />}
  </div>;
};

/* ───────── 11. avant / après à poignée ───────── */
export const SplitSlider: React.FC<{y: number; h: number; at: number; sweep: [number, number][]; left: React.ReactNode; right: React.ReactNode; out?: number; lt?: string; rt?: string}> = ({y, h, at, sweep, left, right, out, lt = 'AVANT', rt = 'APRÈS'}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  let p = sweep[0][1];
  for (let i = 0; i < sweep.length - 1; i++) { const [ta, pa] = sweep[i], [tb, pb] = sweep[i + 1]; if (t >= ta && t <= tb) p = lerp(pa, pb, easeInOut(cl((t - ta) / (tb - ta)))); if (t > tb) p = pb; }
  const X = 40 + p * 1000;
  const q = ramp(t, at, at + 0.45);
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: h, borderRadius: 26, overflow: 'hidden', border: `6px solid ${INK4}`, opacity: q * fadeOut(t, out), transform: `scale(${lerp(0.92, 1, q)})`}}>
    <div style={{position: 'absolute', inset: 0}}>{right}</div>
    <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${1000 - (X - 40)}px 0 0)`}}>{left}</div>
    <div style={{position: 'absolute', left: X - 40 - 4, top: 0, width: 8, height: h, background: '#fff', boxShadow: '0 0 0 3px #0F172A'}} />
    <div style={{position: 'absolute', left: X - 40 - 40, top: h / 2 - 40, width: 80, height: 80, borderRadius: 40, background: '#fff', border: `5px solid ${INK4}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 34, color: INK4}}>⇆</div>
    <div style={{position: 'absolute', left: 20, top: 20, background: '#D7263D', color: '#fff', fontFamily: MONO4, fontWeight: 800, fontSize: 24, letterSpacing: 3, padding: '6px 14px', borderRadius: 10, opacity: cl((X - 40 - 200) / 120)}}>{lt}</div>
    <div style={{position: 'absolute', right: 20, top: 20, background: '#14A35A', color: '#fff', fontFamily: MONO4, fontWeight: 800, fontSize: 24, letterSpacing: 3, padding: '6px 14px', borderRadius: 10, opacity: cl((1040 - X - 200) / 120)}}>{rt}</div>
  </div>;
};

/* ───────── 12. onde de choc ───────── */
export const ShockRing: React.FC<{at: number; x: number; y: number; c?: string; r?: number; n?: number}> = ({at, x, y, c = '#FFD43B', r = 220, n = 3}) => {
  const t = useT();
  if (t < at || t > at + 1.2) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', zIndex: 40}}>
    {Array.from({length: n}, (_, i) => { const k = ramp(t, at + i * 0.1, at + i * 0.1 + 0.7, easeOut); return k > 0 && k < 1 ? <circle key={i} cx={x} cy={y} r={r * k} fill="none" stroke={c} strokeWidth={14 * (1 - k)} opacity={1 - k} /> : null; })}
  </svg>;
};

/* ───────── 13. forme qui se transforme ───────── */
const shapePts = (kind: number, n = 72, r = 100) => Array.from({length: n}, (_, i) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  let rr = r;
  if (kind === 1) { const s = Math.PI / 3; const aa = ((a + Math.PI / 2) % s + s) % s - s / 2; rr = (r * Math.cos(Math.PI / 6)) / Math.cos(aa); }
  if (kind === 2) { const f = (Math.cos(5 * (a + Math.PI / 2)) + 1) / 2; rr = r * (0.55 + 0.45 * f ** 2.2); }
  if (kind === 3) { const f = Math.cos(10 * (a + Math.PI / 2)); rr = r * (f > 0.2 ? 1 : 0.84); }
  return [Math.cos(a) * rr, Math.sin(a) * rr];
});
export const MorphBadge: React.FC<{x: number; y: number; r: number; keys: [number, number, string][]; children?: React.ReactNode; spin?: number}> = ({x, y, r, keys, children, spin = 0}) => {
  const t = useT();
  if (t < keys[0][0]) return null;
  let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
  const nx = keys[Math.min(keys.length - 1, i + 1)];
  const k = i < keys.length - 1 ? easeInOut(cl((t - (nx[0] - 0.5)) / 0.5)) : 0;
  const A = shapePts(keys[i][1], 72, r), B = shapePts(nx[1], 72, r);
  const d = A.map(([ax, ay], j) => `${j ? 'L' : 'M'} ${lerp(ax, B[j][0], k).toFixed(1)} ${lerp(ay, B[j][1], k).toFixed(1)}`).join(' ') + ' Z';
  const q = Math.min(1.06, pop(t, keys[0][0], 30, 10, 160));
  const col = k > 0.5 ? nx[2] : keys[i][2];
  return <div style={{position: 'absolute', left: x - r * 1.2, top: y - r * 1.2, width: r * 2.4, height: r * 2.4, transform: `scale(${q})`}}>
    <svg width={r * 2.4} height={r * 2.4} style={{position: 'absolute'}}><g transform={`translate(${r * 1.2} ${r * 1.2}) rotate(${spin * t})`}><path d={d} fill={col} stroke={INK4} strokeWidth={6} strokeLinejoin="round" /></g></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>;
};

/* ───────── 14. roue PDCA ───────── */
export const CycleWheel: React.FC<{cx: number; cy: number; r: number; at: number; segs: [string, string, string, number][]; out?: number; spinFrom?: number}> = ({cx, cy, r, at, segs, out, spinFrom}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const n = segs.length, gap = 6;
  const arc = (i: number, rr: number) => { const a0 = ((-90 + (i * 360) / n + gap) * Math.PI) / 180, a1 = ((-90 + ((i + 1) * 360) / n - gap) * Math.PI) / 180; return `M ${cx + Math.cos(a0) * rr} ${cy + Math.sin(a0) * rr} A ${rr} ${rr} 0 0 1 ${cx + Math.cos(a1) * rr} ${cy + Math.sin(a1) * rr}`; };
  let cur = -1; segs.forEach(([, , , a], i) => { if (t >= a) cur = i; });
  const spin = spinFrom !== undefined && t > spinFrom ? (t - spinFrom) * 120 * Math.min(1, (t - spinFrom) / 0.8) : 0;
  const tokA = spinFrom !== undefined && t > spinFrom ? -90 + spin : -90 + (cur < 0 ? 0 : (cur + 0.5) * (360 / n)) * 1;
  const ta = (tokA * Math.PI) / 180;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: fadeOut(t, out), pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs><marker id="cyarr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={INK4} /></marker></defs>
      {segs.map(([, , c, a], i) => { const k = ramp(t, a, a + 0.7, easeInOut); return <g key={i}>
        <path d={arc(i, r)} fill="none" stroke={c} strokeWidth={r * 0.32} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={i === cur ? 1 : 0.85} />
        {k >= 1 && <path d={arc(i, r + r * 0.24)} fill="none" stroke={INK4} strokeWidth={5} markerEnd="url(#cyarr)" opacity={0.6} />}
      </g>; })}
      <circle cx={cx + Math.cos(ta) * r} cy={cy + Math.sin(ta) * r} r={r * 0.12} fill="#fff" stroke={INK4} strokeWidth={5} opacity={cur >= 0 ? 1 : 0} />
    </svg>
    {segs.map(([l, lab, c, a], i) => { const am = ((-90 + ((i + 0.5) * 360) / n) * Math.PI) / 180; const q = Math.min(1.1, pop(t, a + 0.3)); return <React.Fragment key={i}>
      <div style={{position: 'absolute', left: cx + Math.cos(am) * r - 36, top: cy + Math.sin(am) * r - 36, width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 52, color: '#fff', transform: `scale(${q * (i === cur ? 1.15 : 1)})`, textShadow: '0 3px 0 rgba(0,0,0,0.25)'}}>{l}</div>
      <div style={{position: 'absolute', left: cx + Math.cos(am) * r * 1.62 - 120, top: cy + Math.sin(am) * r * 1.5 - 22, width: 240, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: i === cur ? c : '#64748B', opacity: ramp(t, a + 0.4, a + 0.8)}}>{lab}</div>
    </React.Fragment>; })}
  </div>;
};

/* ───────── 15. entonnoir à feuilles ───────── */
export const Funnel: React.FC<{y: number; at: number; n?: number; keep: number[]; dur?: number; out?: number; outLabel?: string; inLabel?: string}> = ({y, at, n = 12, keep, dur = 4, out, outLabel = 'UTILE', inLabel = 'TOUT'}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const FX = 540, FT = 300, FB = 520;
  const q = ramp(t, at, at + 0.4);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 860, opacity: q * fadeOut(t, out)}}>
    <svg width={1080} height={860} style={{position: 'absolute'}}>
      <path d={`M ${FX - 300} ${FT} L ${FX + 300} ${FT} L ${FX + 60} ${FB} L ${FX + 60} ${FB + 90} L ${FX - 60} ${FB + 90} L ${FX - 60} ${FB} Z`} fill="#E0E7FF" stroke={INK4} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={FX} cy={FT} rx={300} ry={34} fill="#C7D2FE" stroke={INK4} strokeWidth={7} />
    </svg>
    {Array.from({length: n}, (_, i) => {
      const s = at + 0.3 + (i / n) * dur * 0.75;
      const u = t - s; if (u < 0) return null;
      const kept = keep.includes(i);
      const sx = FX + (rnd(i, 3) - 0.5) * 760, sy = -120 - rnd(i, 5) * 80;
      const fall = Math.min(1, u / 0.7);
      let x = lerp(sx, FX + (rnd(i, 7) - 0.5) * 300, fall), yy = sy + (FT + 10 - sy) * fall * fall, rot = (rnd(i, 9) - 0.5) * 120 * (1 - fall) + u * 200 * (rnd(i, 4) - 0.5), sc = 1, op = 1;
      if (u > 0.7) {
        const v = Math.min(1, (u - 0.7) / 0.6);
        x = lerp(x, FX, v); yy = lerp(FT + 10, FB + 40, v); sc = lerp(1, 0.4, v); rot = rot * (1 - v);
        if (kept && u > 1.3) { const w = Math.min(1, (u - 1.3) / 0.6); yy = lerp(FB + 40, FB + 250, easeOut(w)); sc = lerp(0.4, 1.1, easeOut(w)); x = FX + (keep.indexOf(i) - (keep.length - 1) / 2) * 200 * easeOut(w); }
        if (!kept && u > 1.3) op = 0;
      }
      return <div key={i} style={{position: 'absolute', left: x - 55, top: yy - 70, width: 110, height: 140, background: '#fff', border: `4px solid ${INK4}`, borderRadius: 10, transform: `rotate(${rot}deg) scale(${sc})`, opacity: op, zIndex: u > 0.7 && u < 1.3 ? 0 : 3, boxShadow: kept && u > 1.6 ? '0 0 0 6px #14A35A' : '3px 3px 0 rgba(15,23,42,0.25)'}}>
        {[0, 1, 2, 3].map((j) => <div key={j} style={{margin: '14px 12px 0', height: 8, borderRadius: 4, background: kept && u > 1.6 ? '#14A35A' : '#CBD5E1', width: j === 3 ? 50 : undefined}} />)}
      </div>;
    })}
    <div style={{position: 'absolute', left: FX - 420, top: FT - 80, fontFamily: MONO4, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#64748B'}}>{inLabel}</div>
    <div style={{position: 'absolute', left: FX - 160, top: FB + 330, width: 320, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: '#14A35A', opacity: ramp(t, at + dur * 0.75 + 1.4, at + dur * 0.75 + 1.8)}}>{outLabel}</div>
  </div>;
};

/* ───────── 16. signature manuscrite ───────── */
export const SIGN_D = 'M 20 90 C 40 20, 70 20, 60 80 C 55 120, 30 110, 50 70 C 70 30, 110 40, 100 90 C 95 115, 120 70, 140 60 C 160 50, 150 100, 170 95 C 190 90, 200 40, 220 50 C 240 60, 215 110, 240 100 C 265 90, 280 55, 300 70 C 320 85, 300 105, 330 95 L 380 80';
export const Signature: React.FC<{x: number; y: number; at: number; dur?: number; w?: number; c?: string}> = ({x, y, at, dur = 1.2, w = 420, c = '#1F3A93'}) => {
  const t = useT();
  if (t < at) return null;
  const k = ramp(t, at, at + dur, Easing.bezier(0.3, 0.1, 0.4, 1));
  // pointe du stylo : approximée sur la boîte de la signature (x progresse avec k)
  return <svg width={w} height={w * 0.32} viewBox="0 0 400 130" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    <path d={SIGN_D} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
    {k < 1 && <g transform={`translate(${20 + k * 360} ${70 + Math.sin(k * 40) * 25}) rotate(-35)`}><rect x={-6} y={-120} width={14} height={120} rx={6} fill={INK4} /><path d="M -6 0 L 8 0 L 1 16 Z" fill="#E2B13C" /></g>}
  </svg>;
};

/* ───────── 17. fléchette dans la cible ───────── */
export const TargetShot: React.FC<{cx: number; cy: number; r: number; at: number; hit: number; from: [number, number]; out?: number}> = ({cx, cy, r, at, hit, from, out}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const q = Math.min(1.06, pop(t, at, 30, 10, 160));
  const fly = cl((t - (hit - 0.55)) / 0.55);
  const [fx, fy] = from;
  const x = lerp(fx, cx, fly), y = lerp(fy, cy, fly) - Math.sin(fly * Math.PI) * 160;
  const vx = cx - fx, vy = (cy - fy) - Math.cos(fly * Math.PI) * 160 * Math.PI;
  const ang = t < hit ? Math.atan2(vy, vx) * 180 / Math.PI : Math.atan2(cy - fy, cx - fx) * 180 / Math.PI;
  const wob = t >= hit ? Math.sin((t - hit) * 50) * 9 * Math.exp(-(t - hit) * 5) : 0;
  return <div style={{position: 'absolute', inset: 0, opacity: fadeOut(t, out), pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(${cx} ${cy}) scale(${q})`}>{[1, 0.78, 0.56, 0.34, 0.14].map((f, i) => <circle key={i} r={r * f} fill={i % 2 ? '#fff' : '#D7263D'} stroke={INK4} strokeWidth={5} />)}</g>
      {t >= hit - 0.55 && <g transform={`translate(${t >= hit ? cx : x} ${t >= hit ? cy : y}) rotate(${ang + wob})`}>
        <line x1={-150} y1={0} x2={0} y2={0} stroke={INK4} strokeWidth={10} strokeLinecap="round" />
        <path d="M 0 -12 L 26 0 L 0 12 Z" fill="#64748B" stroke={INK4} strokeWidth={3} transform="translate(-6 0)" />
        <path d="M -150 0 L -175 -26 L -130 0 L -175 26 Z" fill="#1F5BD8" stroke={INK4} strokeWidth={3} />
      </g>}
    </svg>
  </div>;
};

/* ───────── 18. jeune pousse ───────── */
export const SproutGrow: React.FC<{x: number; y: number; at: number; s?: number; out?: number}> = ({x, y, at, s = 1, out}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const k = ramp(t, at, at + 1.4, easeInOut);
  const l1 = ramp(t, at + 0.7, at + 1.4, easeOut), l2 = ramp(t, at + 1.0, at + 1.7, easeOut);
  const sway = Math.sin(t * 2.2) * 3 * k;
  return <svg width={300 * s} height={360 * s} viewBox="-150 -340 300 360" style={{position: 'absolute', left: x - 150 * s, top: y - 340 * s, overflow: 'visible', opacity: fadeOut(t, out)}}>
    <ellipse cx={0} cy={10} rx={110} ry={22} fill="#8B5E3C" stroke={INK4} strokeWidth={5} />
    <g transform={`rotate(${sway})`}>
      <path d="M 0 0 C 0 -80, 10 -150, 0 -240" fill="none" stroke="#14A35A" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      <g transform={`translate(2 -150) rotate(${-30 - 40 * (1 - l1)}) scale(${l1})`}><path d="M 0 0 C 30 -60, 110 -60, 130 -10 C 80 10, 30 10, 0 0 Z" fill="#22C55E" stroke={INK4} strokeWidth={5} /></g>
      <g transform={`translate(0 -230) rotate(${210 + 40 * (1 - l2)}) scale(${l2})`}><path d="M 0 0 C 30 -60, 110 -60, 130 -10 C 80 10, 30 10, 0 0 Z" fill="#16A34A" stroke={INK4} strokeWidth={5} /></g>
    </g>
  </svg>;
};

/* ───────── 19. tableau de bord qui se construit ───────── */
export const DashBuild: React.FC<{x: number; y: number; w: number; h: number; at: number; bars: number[]; line: number[]; ring: number; out?: number; title?: string}> = ({x, y, w, h, at, bars, line, ring, out, title = 'TABLEAU DE BORD'}) => {
  const t = useT();
  if (!vis(t, at, out)) return null;
  const q = ramp(t, at, at + 0.45);
  const pw = w - 40, ph = h - 90;
  const bw = (pw * 0.55) / bars.length;
  const lk = ramp(t, at + 0.9, at + 2.0, easeInOut);
  const rk = ramp(t, at + 1.4, at + 2.4, easeInOut);
  const lx = (i: number) => pw * 0.6 + 20 + (i / (line.length - 1)) * (pw * 0.38);
  const ly = (v: number) => 70 + ph * 0.45 * (1 - v);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#fff', border: `6px solid ${INK4}`, borderRadius: 22, boxShadow: `10px 10px 0 ${INK4}`, opacity: q * fadeOut(t, out), transform: `translateY(${(1 - q) * 40}px)`, overflow: 'hidden'}}>
    <div style={{height: 50, background: INK4, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}<div style={{marginLeft: 14, fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#fff'}}>{title}</div></div>
    <svg width={w} height={h - 50} style={{position: 'absolute', top: 50}}>
      {bars.map((v, i) => { const k = ramp(t, at + 0.4 + i * 0.12, at + 0.9 + i * 0.12, easeOut); const bh = (ph - 40) * v * k; return <rect key={i} x={20 + i * bw + bw * 0.15} y={ph - bh} width={bw * 0.7} height={bh} rx={6} fill={i === bars.length - 1 ? '#14A35A' : '#1F5BD8'} stroke={INK4} strokeWidth={3} />; })}
      <line x1={14} y1={ph} x2={pw * 0.58} y2={ph} stroke={INK4} strokeWidth={4} />
      <path d={line.map((v, i) => `${i ? 'L' : 'M'} ${lx(i)} ${ly(v)}`).join(' ')} fill="none" stroke="#F28C28" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lk} />
      <circle cx={pw * 0.79 + 20} cy={ph * 0.8} r={ph * 0.15} fill="none" stroke="#E2E8F0" strokeWidth={22} />
      <circle cx={pw * 0.79 + 20} cy={ph * 0.8} r={ph * 0.15} fill="none" stroke="#14A35A" strokeWidth={22} pathLength={1} strokeDasharray={`${ring * rk} 1`} transform={`rotate(-90 ${pw * 0.79 + 20} ${ph * 0.8})`} strokeLinecap="round" />
    </svg>
  </div>;
};

/* utilitaires réutilisables */
export const kitVis = vis;
export const kitFade = fadeOut;
export {rnd as kitRnd};
