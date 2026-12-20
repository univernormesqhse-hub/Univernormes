/**
 * « Extincteur mobile — vue éclatée » : clip vertical court (≈ 12 s) inspiré d'une vue éclatée de produit.
 * L'extincteur sur roues, dessiné en SVG semi-réaliste (pièce par pièce), se démonte : les pièces flottent
 * sur fond de studio sombre, chacune nommée, puis tout se remonte. Aucune musique ; bruitages discrets.
 */
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, Easing, interpolate} from 'remotion';
import {sansFont} from '../theme';
import {SoundDesign, Sfx} from '../prevention2/Cine';

export const EXTINCTEUR_ECLATE_FRAMES = 375;
const LOGO = 'promo/logo.png';
const SFX_GAIN = 0.25;

const cl = (v: number) => Math.max(0, Math.min(1, v));
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const prog = (t: number, a: number, b: number, f: (x: number) => number = ease) => f(cl((t - a) / (b - a)));

/* ─── pièces : décalage en vue éclatée [dx, dy, rotation] et ordre de démontage ─── */
type Part = {id: string; dx: number; dy: number; r: number; k: number};
const PARTS: Record<string, Part> = {
  goupille: {id: 'goupille', dx: 130, dy: -380, r: 50, k: 0},
  poignee: {id: 'poignee', dx: 0, dy: -300, r: 0, k: 1},
  bouchon: {id: 'bouchon', dx: 0, dy: -240, r: -6, k: 2},
  flexible: {id: 'flexible', dx: -250, dy: -60, r: -6, k: 3},
  tube: {id: 'tube', dx: 0, dy: -210, r: 0, k: 4},
  cartouche: {id: 'cartouche', dx: 300, dy: -180, r: 8, k: 5},
  roueG: {id: 'roueG', dx: -170, dy: 20, r: -4, k: 6},
  roueD: {id: 'roueD', dx: 170, dy: 20, r: 4, k: 6},
  essieu: {id: 'essieu', dx: 0, dy: 120, r: 0, k: 7},
  pied: {id: 'pied', dx: 0, dy: 150, r: 0, k: 8},
  cuve: {id: 'cuve', dx: 0, dy: 20, r: 0, k: 8},
};
const N = 9;
const EX0 = 0.9, EX1 = 2.3, RE0 = 6.9, RE1 = 8.2, ST = 0.09;
const explodeK = (t: number, k: number) => prog(t, EX0 + k * ST, EX1 + k * ST) * (1 - prog(t, RE0 + (N - k) * ST, RE1 + (N - k) * ST));
const lockAt = (k: number) => RE1 + (N - k) * ST;

const Moving: React.FC<{p: Part; t: number; cx: number; cy: number; children: React.ReactNode; i?: number}> = ({p, t, cx, cy, children, i = 0}) => {
  const e = explodeK(t, p.k);
  const fl = e * Math.sin(t * 1.3 + i * 1.7) * 7;
  return <g transform={`translate(${p.dx * e} ${p.dy * e + fl}) rotate(${p.r * e} ${cx} ${cy})`}>{children}</g>;
};

/* ─── dégradés et filtres (lumière en haut à gauche) ─── */
const Defs: React.FC = () => <defs>
  <linearGradient id="exRouge" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#5e0707" /><stop offset="0.12" stopColor="#a5130f" /><stop offset="0.3" stopColor="#ff5a4a" />
    <stop offset="0.38" stopColor="#ff8a7c" /><stop offset="0.5" stopColor="#e2261f" /><stop offset="0.8" stopColor="#a8140f" /><stop offset="1" stopColor="#4a0505" />
  </linearGradient>
  <linearGradient id="exRougeV" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#ff7466" /><stop offset="0.4" stopColor="#d8231c" /><stop offset="1" stopColor="#6a0808" />
  </linearGradient>
  <linearGradient id="exChrome" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#5d666d" /><stop offset="0.3" stopColor="#f4f7f9" /><stop offset="0.5" stopColor="#8b959d" /><stop offset="0.7" stopColor="#d6dde2" /><stop offset="1" stopColor="#4a5258" />
  </linearGradient>
  <linearGradient id="exNoir" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#5a5f64" /><stop offset="0.35" stopColor="#2c3034" /><stop offset="1" stopColor="#111315" />
  </linearGradient>
  <linearGradient id="exNoirH" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#101214" /><stop offset="0.3" stopColor="#4a4f55" /><stop offset="0.55" stopColor="#24282c" /><stop offset="1" stopColor="#0b0c0d" />
  </linearGradient>
  <linearGradient id="exGris" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#3b4249" /><stop offset="0.3" stopColor="#c9d0d6" /><stop offset="0.55" stopColor="#7d8890" /><stop offset="1" stopColor="#2e3439" />
  </linearGradient>
  <linearGradient id="exLaiton" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#6b4a12" /><stop offset="0.35" stopColor="#f3d27a" /><stop offset="0.6" stopColor="#b4842a" /><stop offset="1" stopColor="#5a3c0c" />
  </linearGradient>
  <linearGradient id="exPneu" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#0a0b0c" /><stop offset="0.35" stopColor="#3a3d40" /><stop offset="0.6" stopColor="#1b1d1f" /><stop offset="1" stopColor="#060707" />
  </linearGradient>
  <linearGradient id="exPoigneeG" gradientUnits="userSpaceOnUse" x1="396" y1="0" x2="424" y2="0">
    <stop offset="0" stopColor="#6a0808" /><stop offset="0.4" stopColor="#ff7466" /><stop offset="1" stopColor="#8c0e0b" />
  </linearGradient>
  <linearGradient id="exPoigneeD" gradientUnits="userSpaceOnUse" x1="656" y1="0" x2="684" y2="0">
    <stop offset="0" stopColor="#8c0e0b" /><stop offset="0.4" stopColor="#ff7466" /><stop offset="1" stopColor="#6a0808" />
  </linearGradient>
  <linearGradient id="exBords" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.8" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" />
  </linearGradient>
  <radialGradient id="exSpot" cx="0.5" cy="0.18" r="0.75">
    <stop offset="0" stopColor="#6b7480" /><stop offset="0.35" stopColor="#2c3138" /><stop offset="1" stopColor="#0a0c0f" />
  </radialGradient>
  <linearGradient id="exSol" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#2a2e34" /><stop offset="1" stopColor="#08090b" />
  </linearGradient>
  <radialGradient id="exFlaque" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stopColor="#8a939e" stopOpacity="0.5" /><stop offset="1" stopColor="#8a939e" stopOpacity="0" />
  </radialGradient>
  <filter id="exOmbre" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="16" /></filter>
  <filter id="exOmbreDouce" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="4" dy="10" stdDeviation="9" floodColor="#000" floodOpacity="0.5" /></filter>
</defs>;

/* ─── dessins des pièces (coordonnées de l'extincteur monté) ─── */
const Poignee: React.FC = () => <g>
  <path d="M 410 905 V 650 Q 410 610 450 610 H 630 Q 670 610 670 650 V 905" fill="none" stroke="#7a0b09" strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
  <path d="M 410 905 V 650 Q 410 610 450 610 H 630 Q 670 610 670 650 V 905" fill="none" stroke="url(#exRougeV)" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
  <path d="M 404 900 V 652 Q 404 606 450 604 H 600" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" />
  {[0, 1].map((k) => <rect key={k} x={k ? 650 : 390} y={880} width={40} height={18} rx={4} fill="url(#exNoir)" />)}
</g>;

const Tube: React.FC = () => <g>
  <rect x={528} y={860} width={24} height={520} rx={6} fill="url(#exChrome)" />
  <rect x={522} y={1360} width={36} height={22} rx={6} fill="url(#exGris)" />
  <rect x={524} y={858} width={32} height={14} rx={4} fill="url(#exGris)" />
</g>;

const Cartouche: React.FC = () => <g filter="url(#exOmbreDouce)">
  <rect x={598} y={900} width={56} height={250} rx={26} fill="url(#exGris)" />
  <rect x={612} y={878} width={28} height={30} rx={6} fill="url(#exLaiton)" />
  <rect x={598} y={980} width={56} height={60} fill="#1F5BD8" opacity={0.85} />
  <text x={626} y={1018} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={20} fill="#fff">CO2</text>
  <rect x={606} y={910} width={6} height={220} rx={3} fill="#fff" opacity={0.35} />
</g>;

const Cuve: React.FC = () => <g>
  <path d="M 395 940 Q 395 860 540 860 Q 685 860 685 940 V 1395 Q 685 1430 650 1430 H 430 Q 395 1430 395 1395 Z" fill="url(#exRouge)" stroke="#4a0505" strokeWidth={2} />
  <path d="M 395 940 Q 395 860 540 860 Q 685 860 685 940 V 1395 Q 685 1430 650 1430 H 430 Q 395 1430 395 1395 Z" fill="url(#exBords)" />
  <path d="M 397 950 Q 540 925 683 950" fill="none" stroke="#3a0404" strokeWidth={3} opacity={0.6} />
  <path d="M 397 1370 Q 540 1345 683 1370" fill="none" stroke="#3a0404" strokeWidth={3} opacity={0.6} />
  <path d="M 430 905 Q 540 872 650 905" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />
  <rect x={470} y={960} width={18} height={440} rx={9} fill="#fff" opacity={0.18} />
  {/* étiquette de mode d'emploi */}
  <g>
    <rect x={428} y={1010} width={224} height={300} rx={8} fill="#F4F1EA" stroke="#8a0f0b" strokeWidth={2} />
    <rect x={428} y={1010} width={224} height={46} rx={8} fill="#D7263D" />
    <text x={540} y={1042} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={24} fill="#fff" letterSpacing={1}>EXTINCTEUR</text>
    <path d="M 540 1078 A 86 86 0 1 1 539 1078" fill="none" stroke="#2E9B3E" strokeWidth={12} opacity={0.9} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${470 + k * 50} 1130)`}>
      <rect x={0} y={0} width={40} height={40} rx={5} fill="#fff" stroke="#1F2A3A" strokeWidth={2} />
      <text x={20} y={28} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={20} fill="#1F2A3A">{k + 1}</text>
    </g>)}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={448} y={1196 + k * 18} width={184 - k * 24} height={7} rx={3} fill="#9aa3ad" />)}
    <rect x={440} y={1270} width={70} height={26} rx={4} fill="#1F2A3A" />
    <text x={475} y={1289} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={16} fill="#fff">CE</text>
  </g>
  <rect x={404} y={1000} width={10} height={360} rx={5} fill="#000" opacity={0.18} />
</g>;

const Bouchon: React.FC = () => <g filter="url(#exOmbreDouce)">
  <rect x={462} y={826} width={156} height={44} rx={10} fill="url(#exNoir)" />
  <rect x={470} y={830} width={140} height={8} rx={4} fill="#fff" opacity={0.18} />
  {[492, 588].map((x) => <g key={x}><rect x={x - 14} y={806} width={28} height={26} rx={8} fill="url(#exNoirH)" /><ellipse cx={x} cy={806} rx={14} ry={6} fill="#4a4f55" /></g>)}
  <rect x={512} y={862} width={56} height={14} rx={3} fill="url(#exGris)" />
</g>;

const Goupille: React.FC = () => <g>
  <circle cx={628} cy={842} r={12} fill="none" stroke="url(#exChrome)" strokeWidth={5} />
  <rect x={612} y={839} width={24} height={6} rx={3} fill="url(#exChrome)" />
  <path d="M 638 850 L 652 878" stroke="#2E9B3E" strokeWidth={4} strokeLinecap="round" />
  <rect x={646} y={876} width={16} height={12} rx={2} fill="#2E9B3E" />
</g>;

const Flexible: React.FC = () => <g>
  <path d="M 470 846 C 418 846 392 820 388 770 L 384 620" fill="none" stroke="#0b0c0d" strokeWidth={22} strokeLinecap="round" />
  <path d="M 470 846 C 418 846 392 820 388 770 L 384 620" fill="none" stroke="#2c3034" strokeWidth={16} strokeLinecap="round" />
  <path d="M 466 840 C 420 840 396 816 392 770 L 388 624" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={3} strokeLinecap="round" />
  <rect x={372} y={640} width={26} height={120} rx={8} fill="url(#exGris)" />
  {Array.from({length: 11}).map((_, k) => <rect key={k} x={370} y={644 + k * 10.5} width={30} height={4} rx={2} fill="#2e3439" opacity={0.7} />)}
  <rect x={370} y={540} width={30} height={92} rx={8} fill="url(#exLaiton)" />
  <rect x={375} y={500} width={20} height={44} rx={5} fill="url(#exNoirH)" />
  <rect x={368} y={596} width={34} height={12} rx={4} fill="#1b1d1f" />
</g>;

const Roue: React.FC<{x: number}> = ({x}) => <g>
  <rect x={x - 40} y={1228} width={80} height={244} rx={38} fill="url(#exPneu)" />
  {Array.from({length: 9}).map((_, k) => <rect key={k} x={x - 40} y={1250 + k * 24} width={80} height={5} fill="#000" opacity={0.35} />)}
  <rect x={x - 34} y={1236} width={14} height={228} rx={7} fill="#fff" opacity={0.08} />
  <ellipse cx={x} cy={1350} rx={22} ry={34} fill="url(#exGris)" />
  <ellipse cx={x} cy={1350} rx={9} ry={14} fill="#1b1d1f" />
</g>;

const Essieu: React.FC = () => <g>
  <rect x={330} y={1340} width={420} height={20} rx={8} fill="url(#exNoir)" />
  <rect x={340} y={1342} width={400} height={4} rx={2} fill="#fff" opacity={0.2} />
</g>;

const Pied: React.FC = () => <g>
  <path d="M 512 1428 H 568 L 562 1500 H 518 Z" fill="url(#exRougeV)" stroke="#4a0505" strokeWidth={2} />
  <rect x={512} y={1496} width={56} height={12} rx={4} fill="#1b1d1f" />
</g>;

/* petites pièces qui s'échappent (vis, rondelles, écrous) */
const BOLTS: [number, number, number, number, number][] = [
  [492, 830, -120, -250, 0], [588, 830, 110, -290, 1], [325, 1350, -250, -90, 2], [755, 1350, 250, -80, 3], [540, 1350, -90, 170, 4],
  [400, 900, -150, -150, 5], [680, 900, 150, -170, 6], [540, 1460, 110, 140, 7], [626, 890, 240, -60, 8], [540, 870, -40, -330, 9], [360, 1300, -210, 60, 10], [720, 1300, 210, 50, 11],
];

const Scene: React.FC<{t: number}> = ({t}) => {
  const P = PARTS;
  const eAll = explodeK(t, 4);
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
    <Defs />
    <ellipse cx={540} cy={1520 + 40 * eAll} rx={330 + 180 * eAll} ry={44} fill="#000" opacity={0.55 - 0.2 * eAll} filter="url(#exOmbre)" />
    <Moving p={P.poignee} t={t} cx={540} cy={750} i={1}><Poignee /></Moving>
    <Moving p={P.tube} t={t} cx={540} cy={1100} i={2}><Tube /></Moving>
    <Moving p={P.cartouche} t={t} cx={626} cy={1020} i={3}><Cartouche /></Moving>
    <Moving p={P.essieu} t={t} cx={540} cy={1350} i={4}><Essieu /></Moving>
    <Moving p={P.pied} t={t} cx={540} cy={1460} i={5}><Pied /></Moving>
    <Moving p={P.cuve} t={t} cx={540} cy={1140} i={6}><Cuve /></Moving>
    <Moving p={P.roueG} t={t} cx={325} cy={1350} i={7}><Roue x={325} /></Moving>
    <Moving p={P.roueD} t={t} cx={755} cy={1350} i={8}><Roue x={755} /></Moving>
    <Moving p={P.bouchon} t={t} cx={540} cy={845} i={9}><Bouchon /></Moving>
    <Moving p={P.flexible} t={t} cx={420} cy={700} i={10}><Flexible /></Moving>
    <Moving p={P.goupille} t={t} cx={628} cy={842} i={11}><Goupille /></Moving>
    {BOLTS.map(([x, y, dx, dy, i]) => { const e = explodeK(t, i % 8); if (e < 0.02) return null; return <g key={i} transform={`translate(${x + dx * e} ${y + dy * e + Math.sin(t * 1.6 + i) * 6 * e}) rotate(${e * 200 + i * 30})`} opacity={cl(e * 3)}>
      {i % 3 === 0 ? <><rect x={-5} y={-16} width={10} height={26} rx={2} fill="url(#exChrome)" /><rect x={-10} y={-20} width={20} height={8} rx={2} fill="url(#exGris)" /></> : i % 3 === 1 ? <><circle r={10} fill="url(#exChrome)" /><circle r={4} fill="#111" /></> : <polygon points="-10,-6 0,-12 10,-6 10,6 0,12 -10,6" fill="url(#exGris)" stroke="#2e3439" strokeWidth={1} />}
    </g>; })}
  </svg>;
};

/* ─── étiquettes des pièces (pendant la vue éclatée) ─── */
type Tag = {l: string; ax: number; ay: number; tx: number; ty: number; side: 'L' | 'R'; at: number};
const TAGS: Tag[] = [
  {l: 'Chariot et poignée', ax: 412, ay: 420, tx: 330, ty: 330, side: 'L', at: 2.7},
  {l: 'Goupille et scellé', ax: 758, ay: 460, tx: 740, ty: 380, side: 'R', at: 2.95},
  {l: 'Bouchon de tête', ax: 618, ay: 605, tx: 740, ty: 600, side: 'R', at: 3.2},
  {l: 'Flexible et lance', ax: 150, ay: 760, tx: 95, ty: 830, side: 'R', at: 3.45},
  {l: 'Tube plongeur', ax: 528, ay: 760, tx: 380, ty: 960, side: 'L', at: 3.7},
  {l: 'Cartouche de gaz', ax: 926, ay: 975, tx: 700, ty: 1050, side: 'R', at: 3.95},
  {l: 'Roues', ax: 155, ay: 1250, tx: 95, ty: 1160, side: 'R', at: 4.2},
  {l: 'Essieu', ax: 470, ay: 1470, tx: 380, ty: 1560, side: 'L', at: 4.45},
  {l: 'Cuve', ax: 660, ay: 1400, tx: 760, ty: 1660, side: 'R', at: 4.7},
];
const Tags: React.FC<{t: number}> = ({t}) => {
  const out = 1 - prog(t, 6.6, 6.95);
  if (out <= 0) return null;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {TAGS.map((g, i) => { const k = prog(t, g.at, g.at + 0.35); const ex = g.side === 'L' ? g.tx : g.tx; return <g key={i} opacity={k * out}>
        <line x1={g.ax} y1={g.ay} x2={g.ax + (ex - g.ax) * k} y2={g.ay + (g.ty - g.ay) * k} stroke="#F6C700" strokeWidth={3} />
        <circle cx={g.ax} cy={g.ay} r={8} fill="#F6C700" stroke="#111" strokeWidth={2} />
      </g>; })}
    </svg>
    {TAGS.map((g, i) => { const k = prog(t, g.at + 0.2, g.at + 0.55); return <div key={i} style={{position: 'absolute', top: g.ty - 27, ...(g.side === 'L' ? {right: 1080 - g.tx} : {left: g.tx}), height: 54, display: 'flex', alignItems: 'center', padding: '0 18px', borderRadius: 12, background: 'rgba(14,18,24,0.88)', border: '2px solid #F6C700', color: '#fff', fontFamily: sansFont, fontWeight: 800, fontSize: 26, whiteSpace: 'nowrap', opacity: k * out, transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: g.side === 'L' ? '100% 50%' : '0 50%'}}>{g.l}</div>; })}
  </>;
};

const CUES: Sfx[] = [
  {at: 0.85, s: 'soft-whoosh', v: 1, dur: 1.5}, {at: 1.15, s: 'sfx/whoosh', v: 0.9},
  ...TAGS.map((g) => ({at: g.at + 0.15, s: 'tick', v: 0.7})),
  {at: 6.85, s: 'soft-whoosh', v: 1, dur: 1.5},
  ...Array.from({length: N}).map((_, k) => ({at: lockAt(k) - 0.02, s: 'sfx/click', v: 0.8})),
  {at: RE1 + N * ST + 0.1, s: 'cadenas', v: 0.9}, {at: 8.9, s: 'validation', v: 0.8},
  {at: 9.2, s: 'signature-marque', v: 0.6, dur: 3.2},
];

export const ExtincteurEclate: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const zoom = 1 + 0.04 * prog(t, 0, 2.6) - 0.04 * prog(t, 6.8, 8.6) + 0.015 * Math.sin(t * 0.8);
  const tk = prog(t, 0.2, 0.9);
  const ok = prog(t, 8.8, 9.4);
  return <AbsoluteFill style={{background: '#0a0c0f', overflow: 'hidden'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <Defs />
      <rect width={1080} height={1920} fill="url(#exSpot)" />
      <rect y={1380} width={1080} height={540} fill="url(#exSol)" />
      <ellipse cx={540} cy={1530} rx={520} ry={120} fill="url(#exFlaque)" />
    </svg>
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 1100px', opacity: prog(t, 0, 0.5)}}>
      <Scene t={t} />
      <Tags t={t} />
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: tk * (1 - 0.0 * ok), transform: `translateY(${(1 - tk) * -20}px)`}}>
      <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 28, letterSpacing: 9, color: '#F6C700'}}>VUE ÉCLATÉE</div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 62, color: '#fff', lineHeight: 1.1, marginTop: 6}}>L'extincteur mobile</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1700, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, opacity: ok, transform: `translateY(${(1 - ok) * 24}px)`}}>
      <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 34, color: '#fff', textAlign: 'center'}}>Connaître son extincteur, <span style={{color: '#F6C700'}}>c'est mieux l'utiliser.</span></div>
      <div style={{background: '#fff', borderRadius: 18, padding: '6px 20px'}}><Img src={staticFile(LOGO)} style={{height: 58, display: 'block'}} /></div>
    </div>
    <SoundDesign cues={CUES.map((c) => (c.s === 'signature-marque' ? c : {...c, v: (c.v ?? 0.3) * SFX_GAIN}))} />
  </AbsoluteFill>;
};
