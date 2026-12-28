import React from 'react';
import {AbsoluteFill, Audio, Img, random, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, INK, Insigne, lerp, MUTE, NV, o, Obj, PhotoCard, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS,
} from './kit';
import {L3, Lame3D, LAME_PARTS} from './Lame3D';

/**
 * « Danger, risque et dommage, matérialisés » — même voix (3 min 41) que `dangerRisqueDommageEpure`, remontée pour que
 * chaque phrase soit jouée à l'écran par des éléments concrets qui agissent : trois insignes séparés par « ≠ », dominos qui
 * tombent, cartes mélangées puis séparées, dangers dessinés en mouvement (engrenages, flacon qui fume, armoire qui crépite,
 * flaque où l'on glisse, travail en hauteur), probabilité × gravité en jauges et matrice, curseurs qui font varier le risque,
 * onde d'impact sur les cibles du dommage, exemple de la lame en 3D (règle 8 : danger, zone de risque qui rétrécit quand le
 * protecteur se pose, dommage, vue éclatée), dossier qui parcourt les quatre étapes de l'évaluation, couches de mesures qui
 * arrêtent la flèche du danger, loupe qui coche la grille d'audit, mois qui passent sur une situation dangereuse.
 * Une couleur et un insigne par notion : danger en rouge, risque en orange, dommage en violet. Images : stock uniquement.
 */
const I1 = 31.75, I2 = 54.75, I3 = 74.85, I4 = 93.2, I5 = 134.3, I6 = 170.7, END = 220.7;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 221.6, X1 = 228.2, X2 = 235.2, X3 = 243.9;
const OUTRO_AT = o(X3);
export const DANGER_RISQUE_MATERIALISE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const DC = DOM.d.c, RC = DOM.r.c, MC = DOM.m.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Le danger', '', 0], [o(I2), '02', 'Le risque', '', 1], [o(I3), '03', 'Le dommage', '', 2],
  [o(I4), '04', 'Un exemple concret', '', 3], [o(I5), '05', 'En pratique', '', 0], [o(I6), '06', "L'audit et l'essentiel", '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · TROIS NOTIONS'], [o(9.8), '', "ACCROCHE · L'EFFET DOMINO"], [o(19.9), '', 'ACCROCHE · LA CONFUSION'],
  [o(I1), '01', 'LE DANGER'], [o(I1 + 1.15), '01', 'EXPLICATION · LE DANGER'], [o(40.3), '01', 'SCHÉMA · DES DANGERS EN ACTION'], [o(50.5), '01', 'LE DANGER EXISTE TOUJOURS'],
  [o(I2), '02', 'LE RISQUE'], [o(I2 + 1.15), '02', 'SCHÉMA · PROBABILITÉ × GRAVITÉ'], [o(64.3), '02', 'SCHÉMA · CE QUI FAIT VARIER LE RISQUE'],
  [o(I3), '03', 'LE DOMMAGE'], [o(I3 + 1.15), '03', "EXPLICATION · L'IMPACT"], [o(85.3), '03', 'EXPLICATION · LES DOMMAGES'],
  [o(I4), '04', 'UN EXEMPLE CONCRET'], [o(I4 + 1.15), '04', 'SCHÉMA 3D · LA MACHINE À LAME'], [o(101.9), '04', 'TERRAIN · LA LAME EN ROTATION'], [o(L3.up0), '04', 'SCHÉMA 3D · VUE ÉCLATÉE'], [o(L3.back1), '04', 'SCHÉMA · LA CHAÎNE DES TROIS NOTIONS'],
  [o(I5), '05', 'EN PRATIQUE'], [o(I5 + 1.15), '05', "MÉTHODE · L'ÉVALUATION PAS À PAS"], [o(156.2), '05', 'EXIGENCES · LES BARRIÈRES DE PRÉVENTION'],
  [o(I6), '06', "L'AUDIT ET L'ESSENTIEL"], [o(I6 + 1.15), '06', 'AUDIT · LA GRILLE'], [o(183.0), '06', "AUDIT · L'ERREUR FRÉQUENTE"], [o(199.15), '06', 'À RETENIR'],
  [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, DC], [I2, RC], [I3, MC], [I4, NV], [I5, GR], [I6, GR], [X0, NV]];

/* ═════════════ petites briques propres à la capsule ═════════════ */
/** repère qui pulse sur une photo (coordonnées dans la carte photo) + étiquette */
const Hotspot: React.FC<{at: number; x: number; y: number; l: string; side?: 'left' | 'right' | 'below'; c?: string}> = ({at, x, y, l, side = 'right', c = RED}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at, 8, 14));
  const q = ((ts - at) * 1.3) % 1;
  return <>
    <div style={{position: 'absolute', left: x - 44, top: y - 44, width: 88, height: 88, transform: `scale(${k})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: `6px solid ${c}`, boxShadow: `0 0 18px ${c}`}} />
      <div style={{position: 'absolute', left: 44 - 44 * (1 + q), top: 44 - 44 * (1 + q), width: 88 * (1 + q), height: 88 * (1 + q), borderRadius: '50%', border: `4px solid ${c}`, opacity: 1 - q}} />
      <div style={{position: 'absolute', left: 34, top: 34, width: 20, height: 20, borderRadius: 10, background: c}} />
    </div>
    <div style={{position: 'absolute', top: side === 'below' ? y + 52 : y - 26, ...(side === 'below' ? {left: x, transform: 'translateX(-50%)'} : side === 'right' ? {left: x + 54} : {right: `calc(100% - ${x - 54}px)`}), opacity: cl(prog(ts, at + 0.15, at + 0.4)), background: c, color: '#fff', fontWeight: 700, fontSize: 28, letterSpacing: 2, padding: '6px 14px', borderRadius: 12, whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,0.25)'}}>{l}</div>
  </>;
};
/** étincelles autour d'un point */
const Sparks: React.FC<{at: number; x: number; y: number; r?: number; until?: number}> = ({at, x, y, r = 70, until = 1e9}) => {
  const t = useT(), ts = useS();
  if (ts < at || ts > until) return null;
  const f = Math.floor(t * 15);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    {Array.from({length: 9}, (_, i) => { if (random(`sp${f}${i}`) < 0.35) return null; const a = random(`sa${f}${i}`) * Math.PI * 2, r0 = r * 0.6, r1 = r * (0.9 + random(`sl${f}${i}`) * 0.7); return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke="#FFC233" strokeWidth={5} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 6px #FF9800)'}} />; })}
  </svg>;
};
/** lame de scie circulaire qui tourne (dessinée) */
const Blade: React.FC<{x: number; y: number; r: number; speed?: number; op?: number}> = ({x, y, r, speed = 720, op = 1}) => {
  const ts = useS();
  const n = 28;
  const pts = Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2; const rr = i % 2 ? r : r * 0.86; return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; }).join(' ');
  return <svg width={2 * r + 40} height={2 * r + 40} viewBox={`${-r - 20} ${-r - 20} ${2 * r + 40} ${2 * r + 40}`} style={{position: 'absolute', left: x - r - 20, top: y - r - 20, overflow: 'visible', opacity: op, filter: 'drop-shadow(0 18px 24px rgba(20,25,40,0.25))'}}>
    <defs><radialGradient id="bl" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#C3CAD6" /><stop offset="1" stopColor="#6F7A8C" /></radialGradient></defs>
    <g transform={`rotate(${ts * speed})`}>
      <polygon points={pts} fill="url(#bl)" stroke="#59657A" strokeWidth={2} />
      {Array.from({length: 6}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 3) * r * 0.7} y2={Math.sin(i * Math.PI / 3) * r * 0.7} stroke="#8B95A7" strokeWidth={5} opacity={0.5} />)}
      <circle r={r * 0.16} fill="#3E4A5C" /><circle r={r * 0.07} fill="#C3CAD6" />
    </g>
    <circle r={r * 0.95} fill="none" stroke="#fff" strokeWidth={r * 0.05} opacity={0.18} strokeDasharray={`${r * 0.6} ${r * 1.4}`} transform={`rotate(${ts * speed * 0.5})`} />
  </svg>;
};
/** bandeau de notion : insigne + nom + numéro */
const NotionBanner: React.FC<{at: number; d: Dm; n: number}> = ({at, d, n}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.5, easeOut);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 70, padding: '10px 40px 10px 12px', boxShadow: SHADOW, border: `4px solid ${DOM[d].c}`}}>
      <div style={{transform: `scale(${Math.min(1.06, sp(ts, at, 7, 12))})`}}><Insigne d={d} s={120} /></div>
      <div><div style={{fontWeight: 700, fontSize: 22, letterSpacing: 5, color: MUTE}}>NOTION {n}</div><div style={{fontWeight: 900, fontSize: 64, color: DOM[d].d, lineHeight: 1}}>{DOM[d].t}</div></div>
    </div>
  </div>;
};
/** carte de définition */
const DefCard: React.FC<{at: number; y: number; c: string; k: string; children: React.ReactNode}> = ({at, y, c, k, children}) => <Slide at={at} x={70} y={y}><div style={{width: 940, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${c}`, padding: '18px 26px', boxSizing: 'border-box'}}>
  <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: c}}>{k}</div>
  <div style={{fontWeight: 700, fontSize: 36, color: INK, marginTop: 6, lineHeight: 1.18}}>{children}</div>
</div></Slide>;
/** mot qui se surligne au moment où il est dit */
const Hl: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.35);
  return <span style={{color: k > 0.5 ? c : INK, backgroundImage: `linear-gradient(${c}33, ${c}33)`, backgroundRepeat: 'no-repeat', backgroundSize: `${k * 100}% 40%`, backgroundPosition: '0 90%'}}>{children}</span>;
};
/** tuile d'exemple avec badge de notion */
const ExTile: React.FC<{at: number; x: number; y: number; n: string; l: string; d: Dm; w?: number; h?: number; fx?: 'shake' | 'spark' | 'drip'}> = ({at, x, y, n, l, d, w = 455, h = 260, fx}) => {
  const ts = useS();
  const sh = fx === 'shake' && ts >= at ? Math.sin(ts * 40) * 3 : 0;
  return <><Pop at={at} x={x} y={y}><div style={{position: 'relative', width: w, height: h, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderBottom: `9px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box'}}>
    <div style={{transform: `translate(${sh}px, ${Math.abs(sh) * 0.4}px)`}}><Obj n={n} size={h * 0.7} /></div>
    <div style={{flex: 1, fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.1}}>{l}</div>
    <div style={{position: 'absolute', right: -12, top: -14}}><Insigne d={d} s={58} /></div>
  </div></Pop>{fx === 'spark' && <Sparks at={at + 0.3} x={x + 22 + h * 0.35} y={y + h * 0.4} r={60} />}</>;
};
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
const PopI: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  if (ts < at) return <div style={{visibility: 'hidden'}}>{children}</div>;
  const k = Math.min(1.06, sp(ts, at));
  return <div style={{transform: `scale(${0.35 + 0.65 * k})`, opacity: cl(prog(ts, at, at + 0.2))}}>{children}</div>;
};
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{children}</div></Pop>;
/** ligne de liste : objet, libellé, coche (ou croix) */
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; bad?: boolean; x?: number; w?: number; tag?: string}> = ({at, y, n, l, c, num, h = 100, fs = 32, bad, x = 70, w = 940, tag}) => <Slide at={at} x={x} y={y} dx={120}>
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, maxWidth: 66, maxHeight: 66, borderRadius: 40, background: c, color: '#fff', fontWeight: 700, fontSize: Math.min(34, h * 0.26), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={Math.min(h * 0.8, 130)} />
    <div style={{flex: 1, fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}{tag && <span style={{marginLeft: 12, verticalAlign: 'middle', background: GOLD, color: '#fff', fontSize: fs * 0.6, letterSpacing: 2, padding: '2px 10px', borderRadius: 8}}>{tag}</span>}</div>
    <div style={{position: 'relative', width: 64, height: 64, flexShrink: 0}}>{bad ? <Cross at={at + 0.6} x={32} y={32} r={30} /> : <Check at={at + 0.6} x={32} y={32} r={30} c={c} />}</div>
  </div>
</Slide>;
/** puce : objet + libellé */
const Chip: React.FC<{at: number; x: number; y: number; n: string; l: string; c: string; w?: number; h?: number; badge?: React.ReactNode; fs?: number}> = ({at, x, y, n, l, c, w = 300, h = 104, badge, fs = 25}) => <Pop at={at} x={x} y={y}><div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box'}}>
  <Obj n={n} size={h * 0.76} /><div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.08}}>{l}</div>
  {badge && <div style={{position: 'absolute', right: -14, top: -18}}>{badge}</div>}
</div></Pop>;
/** jauge en demi-cercle (sans chiffres) */
const Gauge: React.FC<{v: number; c: string; s?: number}> = ({v, c, s = 200}) => {
  const a = Math.PI * (1 - cl(v));
  return <svg width={s} height={s * 0.62} viewBox="-100 -95 200 120">
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke="#E3E8F0" strokeWidth={18} strokeLinecap="round" />
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${Math.PI * 80 * cl(v)} 999`} />
    <line x1={0} y1={0} x2={Math.cos(a) * 66} y2={-Math.sin(a) * 66} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle r={10} fill={INK} />
  </svg>;
};
const Italic: React.FC<{at: number; y: number; children: React.ReactNode; fs?: number; c?: string}> = ({at, y, children, fs = 30, c = NV}) => <Slide at={at} x={0} y={y} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: fs, color: c}}>{children}</div></Slide>;
/** flèche verticale qui se trace */
const DownArrow: React.FC<{at: number; x: number; y0: number; y1: number; c?: string}> = ({at, x, y0, y1, c = GOLD}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4, easeInOut);
  if (k <= 0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={x} y1={y0} x2={x} y2={lerp(y0, y1 - 18, k)} stroke={c} strokeWidth={10} strokeLinecap="round" />{k > 0.95 && <polygon points={`${x - 20},${y1 - 26} ${x + 20},${y1 - 26} ${x},${y1}`} fill={c} />}</svg>;
};

/* ═════════════ dessins animés : la matérialisation ═════════════ */
/** engrenage (contour à dents) */
const gearD = (r: number, n: number, h: number) => { let d = ''; for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2; const rr = (i % 4 < 2) ? r + h : r; d += `${i ? 'L' : 'M'} ${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)} `; } return d + 'Z'; };
const GearsArt: React.FC<{s?: number}> = ({s = 200}) => { const ts = useS(); const a = ts * 70; return <svg width={s} height={s} viewBox="-100 -100 200 200">
  <g transform={`translate(-28 -12) rotate(${a})`}><path d={gearD(46, 10, 12)} fill="#5B6B7F" stroke="#2F3642" strokeWidth={3} /><circle r={16} fill="#D7DCE4" stroke="#2F3642" strokeWidth={3} /></g>
  <g transform={`translate(52 40) rotate(${-a * 1.4 + 9})`}><path d={gearD(32, 7, 11)} fill={DC} stroke="#7A1616" strokeWidth={3} /><circle r={11} fill="#F4C7C7" stroke="#7A1616" strokeWidth={3} /></g>
  {[0, 1, 2].map((i) => <path key={i} d={`M ${70 + i * 8} ${-70 + i * 6} q 6 -10 14 -4`} fill="none" stroke={DC} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(ts * 8 + i)} />)}
</svg>; };
const FlaskArt: React.FC<{s?: number}> = ({s = 200}) => { const ts = useS(); return <svg width={s} height={s} viewBox="-100 -100 200 200">
  {[0, 1, 2].map((i) => { const u = (ts * 0.6 + i / 3) % 1; return <path key={`f${i}`} d={`M ${-18 + i * 18} ${-60 - 50 * u} c 12 -10 -12 -20 0 -30`} fill="none" stroke="#5BBF4A" strokeWidth={7} strokeLinecap="round" opacity={0.75 * (1 - u)} />; })}
  <path d="M -16 -62 L -16 -22 L -56 52 Q -62 66 -46 70 L 46 70 Q 62 66 56 52 L 16 -22 L 16 -62 Z" fill="#EAF6FF" stroke="#2F3642" strokeWidth={5} strokeLinejoin="round" />
  <path d={`M -38 22 Q ${-10 + 6 * Math.sin(ts * 3)} ${14 + 4 * Math.sin(ts * 4)} 38 22 L 50 52 Q 54 62 42 64 L -42 64 Q -54 62 -50 52 Z`} fill="#7ED957" opacity={0.95} />
  {[0, 1, 2, 3].map((i) => { const u = (ts * 0.9 + i / 4) % 1; return <circle key={`b${i}`} cx={-24 + i * 16} cy={58 - 40 * u} r={4 + 2 * (i % 2)} fill="#fff" opacity={0.8 * (1 - u)} />; })}
  <rect x={-22} y={-70} width={44} height={12} rx={4} fill="#2F3642" />
  <g transform="translate(0 40) rotate(45)"><rect x={-17} y={-17} width={34} height={34} fill="#fff" stroke="#D7263D" strokeWidth={5} /></g>
  <circle cx={0} cy={36} r={8} fill="#14213D" /><rect x={-7} y={42} width={14} height={6} fill="#14213D" />
</svg>; };
const PanelArt: React.FC<{s?: number}> = ({s = 200}) => { const ts = useS(); const fl = Math.max(0, Math.sin(ts * 21)) * Math.max(0, Math.sin(ts * 6.3)); return <svg width={s} height={s} viewBox="-100 -100 200 200">
  <rect x={-60} y={-80} width={120} height={160} rx={10} fill="#C9CED6" stroke="#2F3642" strokeWidth={5} />
  <rect x={-48} y={-68} width={96} height={136} rx={6} fill="#E6E9EE" />
  <polygon points="0,-52 22,-14 -22,-14" fill="#F2B705" stroke="#14213D" strokeWidth={4} strokeLinejoin="round" />
  <path d="M 2 -46 L -6 -28 L 2 -28 L -4 -18" fill="none" stroke="#14213D" strokeWidth={4} strokeLinecap="round" />
  <path d="M 70 -10 L 52 10 L 66 12 L 48 36" fill="none" stroke="#FFD43B" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={fl} />
  {[[62, -28], [80, 24], [44, 46]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#FFB347" opacity={fl * (0.6 + 0.4 * Math.sin(ts * 13 + i))} />)}
  <path d="M 20 70 C 40 90 60 70 86 82" fill="none" stroke="#1E2228" strokeWidth={8} strokeLinecap="round" />
  <rect x={-30} y={10} width={60} height={36} rx={4} fill="#14213D" opacity={0.85} />
</svg>; };
const PuddleArt: React.FC<{s?: number}> = ({s = 200}) => { const ts = useS(); const u = (ts * 0.55) % 1; const slip = Math.sin(Math.min(1, u * 2) * Math.PI); return <svg width={s} height={s} viewBox="-100 -100 200 200">
  <ellipse cx={0} cy={58} rx={80} ry={20} fill="#8DB4DA" opacity={0.85} /><ellipse cx={-20} cy={54} rx={30} ry={5} fill="#fff" opacity={0.6} />
  <g transform={`translate(${-40 + 70 * u} ${30 - 14 * slip}) rotate(${-30 * slip})`}>
    <path d="M -34 0 Q -34 -26 -10 -30 L 6 -30 L 10 -12 Q 34 -8 36 6 L 36 14 L -34 14 Z" fill="#2F3642" stroke="#14213D" strokeWidth={4} strokeLinejoin="round" />
    <rect x={-34} y={12} width={70} height={7} rx={3} fill="#14213D" />
  </g>
  {[0, 1, 2].map((i) => <path key={i} d={`M ${-70 - i * 6} ${10 - i * 14} l 26 0`} stroke="#5D7A99" strokeWidth={5} strokeLinecap="round" opacity={slip} />)}
  <text x={58} y={-40} fontSize={54} fontWeight={900} fill={DC} opacity={slip}>!</text>
</svg>; };
const HeightArt: React.FC<{s?: number}> = ({s = 200}) => { const ts = useS(); const sw = Math.sin(ts * 2.2) * 5; return <svg width={s} height={s} viewBox="-100 -100 200 200">
  <g transform={`rotate(${sw} 0 80)`}>
    {[-34, 34].map((x) => <line key={x} x1={x} y1={-80} x2={x * 1.25} y2={80} stroke="#8A6A3F" strokeWidth={8} strokeLinecap="round" />)}
    {[-60, -28, 4, 36, 66].map((y) => <line key={y} x1={-34 - (y + 80) * 0.053} y1={y} x2={34 + (y + 80) * 0.053} y2={y} stroke="#B48A55" strokeWidth={7} strokeLinecap="round" />)}
    <circle cx={0} cy={-80} r={16} fill="#F2B705" stroke="#14213D" strokeWidth={4} /><rect x={-14} y={-86} width={28} height={7} rx={3} fill="#14213D" opacity={0.5} />
  </g>
  <line x1={-100} y1={88} x2={100} y2={88} stroke="#9AA3AE" strokeWidth={5} />
  <path d={`M 68 -60 L 68 ${40 + 6 * Math.sin(ts * 4)}`} stroke={DC} strokeWidth={5} strokeDasharray="10 8" /><polygon points={`58,${38 + 6 * Math.sin(ts * 4)} 78,${38 + 6 * Math.sin(ts * 4)} 68,${56 + 6 * Math.sin(ts * 4)}`} fill={DC} />
</svg>; };
/** carte « danger dessiné » */
const ArtCard: React.FC<{at: number; x: number; y: number; w?: number; h?: number; l: string; c?: string; children: React.ReactNode}> = ({at, x, y, w = 300, h = 330, l, c = DC, children}) => <Pop at={at} x={x} y={y} from={0.6}><div style={{width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 12, boxSizing: 'border-box'}}>
  {children}<div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center', lineHeight: 1.08}}>{l}</div>
</div></Pop>;
/** curseur (0 → 1) avec poignée qui glisse */
const SliderRow: React.FC<{at: number; y: number; l: string; v: number; c: string; n: string; inv?: boolean}> = ({at, y, l, v, c, n, inv}) => <Slide at={at} x={70} y={y} dx={110}><div style={{width: 940, height: 150, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
  <Obj n={n} size={96} />
  <div style={{flex: 1}}>
    <div style={{fontWeight: 700, fontSize: 30, color: INK}}>{l}{inv && <span style={{color: GR, fontSize: 24, marginLeft: 10}}>↓ le risque baisse</span>}</div>
    <div style={{position: 'relative', height: 30, marginTop: 10}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 11, height: 8, borderRadius: 4, background: '#E3E8F0'}} />
      <div style={{position: 'absolute', left: 0, width: `${v * 100}%`, top: 11, height: 8, borderRadius: 4, background: c}} />
      <div style={{position: 'absolute', left: `calc(${v * 100}% - 15px)`, top: 0, width: 30, height: 30, borderRadius: 15, background: '#fff', border: `5px solid ${c}`, boxSizing: 'border-box', boxShadow: '0 4px 10px rgba(0,0,0,0.2)'}} />
    </div>
  </div>
</div></Slide>;
/** domino qui se lève puis tombe (pivot au coin bas droit) */
const Domino: React.FC<{at: number; fall: number; x: number; base: number; l: string; c: string}> = ({at, fall, x, base, l, c}) => {
  const ts = useS();
  if (ts < at) return null;
  const up = Math.min(1.04, sp(ts, at, 7, 11));
  const f = prog(ts, fall, fall + 0.5, easeIn);
  const W = 130, H = 380;
  return <>
    <div style={{position: 'absolute', left: x - W / 2, top: base - H, width: W, height: H, transformOrigin: '100% 100%', transform: `translateY(${(1 - up) * 60}px) rotate(${72 * f}deg)`, opacity: cl(up * 2)}}>
      <div style={{width: '100%', height: '100%', borderRadius: 18, background: `linear-gradient(160deg, #fff, ${c}22)`, border: `6px solid ${c}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', padding: '20px 0'}}>
        {[0, 1].map((k) => <div key={k} style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>{[0, 1, 2, 3].map((q) => <div key={q} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}</div>)}
      </div>
    </div>
    <div style={{position: 'absolute', left: x - 150, top: base + 24, width: 300, textAlign: 'center', fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.08, opacity: prog(ts, at + 0.2, at + 0.5)}}>{l}</div>
  </>;
};

/* ═════════════ accroche ═════════════ */
const WORDS: [Dm, number][] = [['d', 0.14], ['r', 0.85], ['m', 1.49]];
const SHook: React.FC = () => {
  const ts = useS();
  const sh = prog(ts, 4.73, 5.2) * (1 - prog(ts, 5.6, 6.2));
  return <Sc a={0} b={9.8}>
    <Title at={2.59} y={262} kicker="TROIS NOTIONS" kc={RED} text="Danger, risque, dommage" hl={{Danger: DC, risque: RC, dommage: MC}} fs={60} />
    {WORDS.map(([d, at], i) => <Pop key={d} at={at} x={60 + i * 330 + Math.sin(ts * 20 + i) * 10 * sh} y={430}><div style={{width: 300, height: 400, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${DOM[d].c}44, ${SHADOW}`, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}>
      <Insigne d={d} s={180} /><div style={{fontWeight: 900, fontSize: 42, color: DOM[d].d}}>{SHORT[d]}</div>
    </div></Pop>)}
    {[0, 1].map((i) => <Pop key={i} at={5.47 + i * 0.18} x={330 + i * 330} y={590}><div style={{width: 80, height: 80, borderRadius: 40, background: RED, color: '#fff', fontWeight: 900, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW, border: '5px solid #fff'}}>≠</div></Pop>)}
    <Slide at={4.95} x={0} y={870} center dx={0} dy={16}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 40, color: RED}}>à ne jamais confondre</div></Slide>
    <PillAt at={6.5} y={945} bg={NV} fs={34}>en QHSE</PillAt>
    <div style={{opacity: prog(ts, 0.3, 0.9)}}><Blade x={540} y={1215} r={125} speed={540} /></div>
  </Sc>;
};
const SDomino: React.FC = () => {
  const ts = useS();
  const BASE = 1080;
  return <Sc a={9.8} b={19.9}>
    <Title at={9.9} y={262} kicker="UNE MAUVAISE COMPRÉHENSION" kc={RED} text="L'effet domino" hl={{domino: RED}} fs={64} />
    <div style={{position: 'absolute', left: 60, top: BASE, width: 960, height: 14, borderRadius: 7, background: '#D6DDE8', opacity: prog(ts, 10.0, 10.4)}} />
    <Domino at={10.47} fall={18.25} x={230} base={BASE} l="Danger et risque mal compris" c={DC} />
    <Domino at={13.13} fall={18.5} x={540} base={BASE} l="Mauvaise évaluation des situations" c={RC} />
    <Domino at={17.37} fall={18.75} x={850} base={BASE} l="Mesures de prévention inadaptées" c={MC} />
    {ts >= 15.81 && <Slide at={15.81} x={0} y={500} center dx={0} dy={12}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: NV, background: 'rgba(255,255,255,0.9)', borderRadius: 14, padding: '4px 14px'}}>par conséquent…</div></Slide>}
  </Sc>;
};
const SConfuse: React.FC = () => {
  const ts = useS();
  const mix = prog(ts, 21.3, 21.7) * (1 - prog(ts, 24.6, 25.2));
  const sep = prog(ts, 29.9, 30.6, easeInOut);
  const order = [0, 1, 2];
  return <Sc a={19.9} b={I1 - 0.75}>
    <Title at={20.0} y={262} kicker="CES TROIS NOTIONS SONT" kc={RED} text="Souvent confondues" hl={{confondues: RED}} fs={62} />
    {DMS.map((d, i) => { const ph = ts * 4.2 + i * 2.09; const x = lerp(60 + order[i] * 330, 390 + Math.cos(ph) * 330, mix); const y = lerp(470, 470 + Math.sin(ph) * 90, mix) + sep * (i === 1 ? 0 : 0); const sx = lerp(x, 60 + i * 330, sep); return <Pop key={d} at={22.16 + i * 0.12} x={sx} y={y}><div style={{width: 300, height: 330, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      <Insigne d={d} s={150} /><div style={{fontWeight: 900, fontSize: 38, color: DOM[d].d}}>{SHORT[d]}</div>
    </div></Pop>; })}
    <QMark at={25.89} x={470} y={850} s={150} />
    <PhotoCard n="photo-situation-dangereuse" at={28.88} x={70} y={1010} w={940} h={330} c={NV}><Tag at={29.2} c={NV}>SUR LE TERRAIN</Tag></PhotoCard>
    {ts >= 29.3 && ts < 31.2 && <div style={{position: 'absolute', left: 100 + 760 * prog(ts, 29.3, 31.0), top: 1050}}><Obj n="loupe" size={180} /></div>}
  </Sc>;
};

/* ═════════════ 01 — le danger ═════════════ */
const SDangerDef: React.FC = () => <Sc a={I1 + 1.15} b={40.3}>
  <NotionBanner at={I1 + 1.25} d="d" n={1} />
  <DefCard at={34.38} y={440} c={DC} k="UN DANGER, C'EST">une <Hl at={35.37} c={DC}>source</Hl>, une <Hl at={36.37} c={DC}>situation</Hl> ou une <Hl at={37.05} c={DC}>propriété</Hl> susceptible de provoquer un dommage</DefCard>
  <ArtCard at={35.37} x={60} y={720} l="une source"><GearsArt s={190} /></ArtCard>
  <ArtCard at={36.37} x={390} y={720} l="une situation"><HeightArt s={190} /></ArtCard>
  <ArtCard at={37.05} x={720} y={720} l="une propriété"><FlaskArt s={190} /></ArtCard>
  <DownArrow at={38.1} x={540} y0={1070} y1={1150} c={MC} />
  <Pop at={38.53} x={540 - 170} y={1160}><div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 40, padding: '8px 22px', boxShadow: SHADOW, border: `4px solid ${MC}`}}><Insigne d="m" s={70} /><div style={{fontWeight: 900, fontSize: 34, color: DOM.m.d}}>un dommage</div></div></Pop>
</Sc>;
const SDangerEx: React.FC = () => <Sc a={40.3} b={50.5}>
  <Title at={40.4} y={262} kicker="IL PEUT S'AGIR" kc={DC} text="Des dangers en action" hl={{action: DC}} fs={58} />
  <ArtCard at={41.24} x={60} y={420} h={380} l="Machine en mouvement"><GearsArt s={230} /></ArtCard>
  <ArtCard at={42.86} x={390} y={420} h={380} l="Produit chimique toxique"><FlaskArt s={230} /></ArtCard>
  <ArtCard at={44.71} x={720} y={420} h={380} l="Installation électrique"><PanelArt s={230} /></ArtCard>
  <ArtCard at={46.4} x={225} y={850} h={380} l="Sol glissant"><PuddleArt s={230} /></ArtCard>
  <ArtCard at={48.13} x={555} y={850} h={380} l="Travail en hauteur"><HeightArt s={230} /></ArtCard>
</Sc>;
const SDangerExists: React.FC = () => {
  const ts = useS();
  const burst = prog(ts, 53.05, 53.35) * (1 - prog(ts, 53.6, 54.0));
  return <Sc a={50.5} b={I2 - 0.75}>
    <Title at={50.6} y={262} kicker="LE DANGER EXISTE" kc={DC} text="Accident ou non" hl={{non: DC}} fs={62} />
    {([['avec un accident', 53.05, true], ['sans accident', 54.02, false]] as [string, number, boolean][]).map(([l, at, acc], i) => <Pop key={l} at={51.55 + i * 0.25} x={70 + i * 485} y={430}><div style={{position: 'relative', width: 455, height: 560, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${DC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      <GearsArt s={240} />
      <div style={{background: DC, color: '#fff', fontWeight: 900, fontSize: 30, padding: '6px 20px', borderRadius: 16, transform: `scale(${1 + 0.05 * Math.sin(ts * 6)})`}}>LE DANGER EST LÀ</div>
      <div style={{fontWeight: 700, fontSize: 30, color: INK, opacity: prog(ts, at - 0.4, at)}}>{l}</div>
      {acc && burst > 0 && <svg width={200} height={200} viewBox="-100 -100 200 200" style={{position: 'absolute', left: 230, top: 40, opacity: burst}}><polygon points={Array.from({length: 16}, (_, k) => { const a = k * Math.PI / 8, rr = k % 2 ? 40 : 90; return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; }).join(' ')} fill="#FFD43B" stroke={DC} strokeWidth={6} /></svg>}
    </div></Pop>)}
  </Sc>;
};

/* ═════════════ 02 — le risque ═════════════ */
const SRiskDef: React.FC = () => {
  const ts = useS();
  const p = 0.62 * prog(ts, 58.7, 59.9, easeOut), g = 0.84 * prog(ts, 61.69, 62.8, easeOut), r = prog(ts, 62.6, 63.6, easeOut) * 0.74;
  const dot = prog(ts, 62.9, 63.6, easeInOut);
  return <Sc a={I2 + 1.15} b={64.3}>
    <NotionBanner at={I2 + 1.25} d="r" n={2} />
    <Pop at={58.55} x={40} y={440}><div style={{width: 300, height: 290, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderBottom: `8px solid ${RC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Gauge v={p} c={RC} s={230} /><div style={{fontWeight: 900, fontSize: 30, color: INK}}>Probabilité</div><div style={{fontWeight: 700, fontSize: 22, color: MUTE}}>que l'événement survienne</div></div></Pop>
    <Pop at={61.3} x={360} y={540}><div style={{fontWeight: 900, fontSize: 80, color: NV}}>×</div></Pop>
    <Pop at={61.39} x={420} y={440}><div style={{width: 300, height: 290, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderBottom: `8px solid ${DC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Gauge v={g} c={DC} s={230} /><div style={{fontWeight: 900, fontSize: 30, color: INK}}>Gravité</div><div style={{fontWeight: 700, fontSize: 22, color: MUTE}}>du dommage possible</div></div></Pop>
    <Pop at={62.4} x={738} y={540}><div style={{fontWeight: 900, fontSize: 80, color: NV}}>=</div></Pop>
    <Pop at={62.6} x={800} y={440}><div style={{width: 240, height: 290, borderRadius: 26, background: '#fff', boxShadow: `0 0 26px ${RC}55, ${SHADOW}`, border: `5px solid ${RC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><Gauge v={r} c={RC} s={200} /><div style={{fontWeight: 900, fontSize: 32, color: RC}}>Risque</div></div></Pop>
    {ts >= 57.91 && <div style={{position: 'absolute', left: 230, top: 790, width: 620, height: 520, opacity: prog(ts, 57.91, 58.4)}}>
      <svg width={620} height={520} viewBox="0 0 620 520">
        {[0, 1, 2].map((gi) => [0, 1, 2].map((pi) => { const v = (gi + pi) / 4; const col = v < 0.3 ? '#9BD18B' : v < 0.6 ? '#F6C667' : '#E8796B'; return <rect key={`${gi}${pi}`} x={80 + pi * 170} y={20 + (2 - gi) * 150} width={160} height={140} rx={14} fill={col} opacity={0.85} />; }))}
        <text x={330} y={505} textAnchor="middle" fontWeight={700} fontSize={26} fill={INK}>probabilité →</text>
        <text x={30} y={250} textAnchor="middle" fontWeight={700} fontSize={26} fill={INK} transform="rotate(-90 30 250)">gravité →</text>
        <circle cx={lerp(160, 335, dot)} cy={lerp(395, 95, dot)} r={26} fill="#fff" stroke={INK} strokeWidth={8} opacity={prog(ts, 58.7, 59.0)} />
      </svg>
    </div>}
  </Sc>;
};
const SRiskFactors: React.FC = () => {
  const ts = useS();
  const ex = lerp(0.2, 0.9, prog(ts, 67.55, 68.8, easeInOut)), ci = lerp(0.3, 0.75, prog(ts, 69.88, 70.9, easeInOut)) + 0.05 * Math.sin(ts * 3) * prog(ts, 70.9, 71.2), me = lerp(0.15, 0.9, prog(ts, 71.61, 73.2, easeInOut));
  const risk = cl(0.12 + 0.5 * ex + 0.3 * ci - 0.55 * (me - 0.15));
  return <Sc a={64.3} b={I3 - 0.75}>
    <Title at={64.4} y={262} kicker="AUTREMENT DIT" kc={RC} text="Le risque varie" hl={{varie: RC}} fs={64} />
    <Pop at={65.77} x={540 - 190} y={390}><div style={{width: 380, height: 300, borderRadius: 28, background: '#fff', boxShadow: `0 0 30px ${RC}44, ${SHADOW}`, border: `5px solid ${RC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><Gauge v={risk} c={risk > 0.6 ? DC : risk > 0.35 ? RC : GR} s={280} /><div style={{fontWeight: 900, fontSize: 34, color: INK}}>le risque</div></div></Pop>
    <SliderRow at={67.38} y={770} l="Exposition des personnes" v={ex} c={RC} n="equipe" />
    <SliderRow at={69.74} y={950} l="Circonstances de travail" v={ci} c={RC} n="chrono" />
    <SliderRow at={71.51} y={1130} l="Efficacité des mesures de prévention" v={me} c={GR} n="bouclier" inv />
  </Sc>;
};

/* ═════════════ 03 — le dommage ═════════════ */
const TARG: [string, string, number][] = [['une personne', 'operateur-marche', 80.44], ['un équipement', 'machine-industrielle', 81.74], ['une installation', 'usine', 82.99], ["l'environnement", 'feuille', 83.97]];
const SDamageDef: React.FC = () => {
  const ts = useS();
  const CX = 540, CY = 600;
  return <Sc a={I3 + 1.15} b={85.3}>
    <NotionBanner at={I3 + 1.25} d="m" n={3} />
    <Pop at={77.0} x={CX - 80} y={CY - 80}><div style={{width: 160, height: 160, borderRadius: 80, background: '#FFD43B', border: `6px solid ${MC}`, boxShadow: `0 0 40px ${MC}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(ts * 7)})`}}><div style={{fontWeight: 900, fontSize: 26, color: DOM.m.d, textAlign: 'center', lineHeight: 1.05}}>ÉVÉNE-<br />MENT</div></div></Pop>
    <Slide at={78.18} x={70} y={445} dx={0} dy={12}><div style={{width: 300, textAlign: 'center'}}><span style={{fontWeight: 700, fontSize: 28, color: MC, borderBottom: `5px solid ${MC}`}}>réelle</span></div></Slide>
    <Slide at={78.86} x={710} y={445} dx={0} dy={12}><div style={{width: 300, textAlign: 'center'}}><span style={{fontWeight: 700, fontSize: 28, color: MC, borderBottom: `5px dashed ${MC}`}}>ou potentielle</span></div></Slide>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {TARG.map(([l, , at], i) => { const tx = 175 + (i % 2) * 730, ty = 900 + Math.floor(i / 2) * 330; const k = prog(ts, at - 0.45, at, easeIn); return k > 0 && <g key={l}><line x1={CX} y1={CY} x2={lerp(CX, tx, k)} y2={lerp(CY, ty, k)} stroke={MC} strokeWidth={8} strokeDasharray={i % 2 ? '18 12' : undefined} strokeLinecap="round" opacity={0.8} />{k >= 1 && [0, 1, 2].map((q) => { const u = cl((ts - at - q * 0.12) / 0.6); return u > 0 && u < 1 && <circle key={q} cx={tx} cy={ty} r={40 + 90 * u} fill="none" stroke={MC} strokeWidth={6} opacity={1 - u} />; })}</g>; })}
    </svg>
    {TARG.map(([l, n, at], i) => { const sh = Math.exp(-6 * Math.max(0, ts - at)) * (ts > at ? 1 : 0); return <Pop key={l} at={at} x={30 + (i % 2) * 730} y={760 + Math.floor(i / 2) * 330}><div style={{width: 290, height: 290, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderBottom: `8px solid ${MC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, transform: `translateX(${Math.sin(ts * 70) * 10 * sh}px)`}}><Obj n={n} size={170} /><div style={{fontWeight: 700, fontSize: 28, color: INK}}>{l}</div></div></Pop>; })}
  </Sc>;
};
const DMG: [string, string, number][] = [['Blessure', 'main-pansee', 86.28], ['Intoxication', 'intoxication', 87.65], ['Brûlure', 'brulure', 89.29], ['Détérioration matérielle', 'pieces-defectueuses', 90.57], ['Pollution', 'fuite-huile', 92.04]];
const SDamageEx: React.FC = () => {
  const ts = useS();
  return <Sc a={85.3} b={I4 - 0.75}>
    <Title at={85.4} y={262} kicker="IL PEUT S'AGIR" kc={MC} text="Des dommages concrets" hl={{concrets: MC}} fs={58} />
    {DMG.map(([l, n, at], i) => { const row = i < 3 ? 0 : 1; const x = row ? 225 + (i - 3) * 330 : 60 + i * 330; return <ArtCard key={l} at={at} x={x} y={420 + row * 430} h={390} l={l} c={MC}>
      <div style={{position: 'relative', width: 200, height: 220, paddingTop: 10, boxSizing: 'border-box'}}>
        <Obj n={n} size={200} />
        {i === 1 && [0, 1, 2].map((k) => { const u = (ts * 0.7 + k / 3) % 1; return <div key={k} style={{position: 'absolute', left: 40 + k * 50, top: 120 - 120 * u, width: 30, height: 30, borderRadius: 15, background: '#7ED957', opacity: 0.6 * (1 - u)}} />; })}
        {i === 2 && <div style={{position: 'absolute', inset: 0, borderRadius: 30, boxShadow: `0 0 ${30 + 20 * Math.sin(ts * 9)}px #FF7A1A`, opacity: 0.7}} />}
        {i === 3 && ts > at + 0.3 && <svg width={200} height={200} style={{position: 'absolute', left: 0, top: 0}}><path d="M 100 10 L 92 70 L 112 100 L 88 150 L 104 196" fill="none" stroke={MC} strokeWidth={6} strokeLinejoin="round" strokeDasharray={`${300 * prog(ts, at + 0.3, at + 0.8)} 400`} /></svg>}
        {i === 4 && <div style={{position: 'absolute', left: 100 - 70 * prog(ts, at, at + 1.5), top: 168, width: 140 * prog(ts, at, at + 1.5), height: 26, borderRadius: '50%', background: '#2B2F36', opacity: 0.55}} />}
        {i === 0 && <div style={{position: 'absolute', right: -6, top: -6, transform: `scale(${Math.min(1.1, sp(ts, at + 0.3))})`}}><Obj n="trousse-secours" size={70} /></div>}
      </div>
    </ArtCard>; })}
  </Sc>;
};

/* ═════════════ 04 — l'exemple concret, en 3D (hors du cadre caméra pour remplir l'écran) ═════════════ */
const S3D: React.FC = () => {
  const ts = useS();
  const vis = (a: number, b: number) => ts >= a - 0.05 && ts < b + 0.4;
  const fo = (b: number) => 1 - prog(ts, b, b + 0.35);
  const chip = (at: number, x: number, d: Dm, l: string) => <Pop at={at} x={x} y={400} from={0.7}><div style={{width: 320, height: 150, borderRadius: 22, background: 'rgba(255,255,255,0.96)', boxShadow: SHADOW, borderTop: `8px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box'}}><Insigne d={d} s={70} /><div><div style={{fontWeight: 900, fontSize: 28, color: DOM[d].d}}>{SHORT[d]}</div><div style={{fontWeight: 700, fontSize: 22, color: INK, lineHeight: 1.05}}>{l}</div></div></div></Pop>;
  return <Sc a={I4 + 1.15} b={I5 - 0.75}>
    <Lame3D ts={ts} />
    {ts < L3.up0 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 520, background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 62%, rgba(255,255,255,0) 100%)', opacity: 1 - prog(ts, L3.up0 - 0.5, L3.up0)}} />}
    {ts > L3.back1 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.8) 66%, rgba(255,255,255,0) 100%)', opacity: prog(ts, L3.back1, L3.back1 + 0.4)}} />}
    {vis(94.4, 101.6) && <div style={{opacity: fo(101.6)}}><Title at={94.45} y={262} kicker="POUR MIEUX COMPRENDRE" kc={NV} text="Un exemple concret" hl={{concret: NV}} fs={58} /></div>}
    {vis(96.5, 101.6) && <div style={{opacity: fo(101.6)}}><PhotoCard n="photo-operateur-lame" at={96.5} x={710} y={398} w={310} h={200} c={NV}><Tag at={96.8} c={NV}>L'OPÉRATEUR</Tag></PhotoCard></div>}
    {vis(101.94, 105.9) && <div style={{opacity: fo(105.9)}}><Title at={101.94} y={262} kicker="LA LAME EN ROTATION" kc={DC} text="C'est le danger" hl={{danger: DC}} fs={58} /></div>}
    {vis(106.23, 114.6) && <div style={{opacity: fo(114.6)}}><Title at={106.23} y={262} kicker="LE CONTACT POSSIBLE AVEC LA LAME" kc={RC} text="C'est le risque" hl={{risque: RC}} fs={58} /></div>}
    {vis(114.92, L3.up0 - 0.2) && <div style={{opacity: fo(L3.up0 - 0.2)}}><Title at={114.92} y={262} kicker="LA COUPURE OU L'AMPUTATION" kc={MC} text="C'est le dommage" hl={{dommage: MC}} fs={58} /></div>}
    {vis(L3.back1, I5 - 0.75) && <div>
      <Title at={L3.back1} y={262} kicker="VOUS VOYEZ DONC LA DIFFÉRENCE" kc={NV} text="La chaîne des trois notions" fs={50} />
      {chip(L3.back1 + 0.25, 40, 'd', 'la source potentielle')}
      {chip(127.93, 380, 'r', 'la possibilité et la gravité')}
      {chip(132.96, 720, 'm', 'la conséquence')}
      {[0, 1].map((i) => <Pop key={i} at={[127.6, 132.6][i]} x={345 + i * 340} y={448}><div style={{fontWeight: 900, fontSize: 48, color: GOLD}}>→</div></Pop>)}
    </div>}
  </Sc>;
};

/* ═════════════ 05 — en pratique : le dossier qui avance, les barrières ═════════════ */
const STATIONS5: [string, string, number, string][] = [['Identifier les dangers', 'loupe', 145.28, DC], ["Analyser les situations d'exposition", 'equipe', 147.73, RC], ['Évaluer les risques', 'tableau-amdec', 150.91, '#C9581D'], ['Définir les mesures adaptées', 'bouclier', 152.73, GR]];
const SMethod: React.FC = () => {
  const ts = useS();
  const y0 = 515, dy = 188;
  const pos = (() => { let p = -1; STATIONS5.forEach(([, , at], i) => { if (ts >= at - 0.4) p = i - 1 + prog(ts, at - 0.4, at + 0.2, easeInOut); }); return p; })();
  /* le professionnel QHSE tend le dossier, qui descend ensuite d'étape en étape */
  const AX = 120, AY = 455, DX = 146 - 55, DY = y0 + 85 - 55;
  const [dx, dy2] = pos <= -1 ? [AX, AY] : pos < 0 ? [lerp(AX, DX, pos + 1), lerp(AY, DY, pos + 1)] : [DX, DY + pos * dy];
  return <Sc a={I5 + 1.15} b={156.2}>
    <Title at={I5 + 1.25} y={262} kicker="UNE DISTINCTION FONDAMENTALE POUR" kc={GR} text="L'évaluation des risques" hl={{évaluation: GR}} fs={54} />
    <Pop at={142.41} x={14} y={300} from={0.7}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 170}}><Obj n="agent-hse" size={150} /><div style={{marginTop: -6, background: NV, color: '#fff', fontWeight: 700, fontSize: 20, padding: '3px 10px', borderRadius: 10, whiteSpace: 'nowrap'}}>professionnel QHSE</div></div></Pop>
    <div style={{position: 'absolute', left: 140, top: y0 + 40, width: 12, height: dy * 3, borderRadius: 6, background: '#D6DDE8', opacity: prog(ts, 138.6, 139.0)}}><div style={{width: '100%', height: `${cl(pos / 3) * 100}%`, borderRadius: 6, background: GR}} /></div>
    {STATIONS5.map(([l, n, at, c], i) => { const on = ts >= at; const lit = prog(ts, at - 0.5, at); return <Slide key={l} at={138.6 + i * 0.16} x={200} y={y0 + i * dy} dx={100}><div style={{width: 820, height: 162, borderRadius: 24, background: '#fff', boxShadow: on ? `0 0 22px ${c}44, ${SHADOW}` : SHADOW, borderLeft: `10px solid ${on ? c : '#C3CAD6'}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', boxSizing: 'border-box', opacity: 0.45 + 0.55 * lit}}>
      <div style={{width: 52, height: 52, borderRadius: 26, background: on ? c : '#C3CAD6', color: '#fff', fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
      <Obj n={n} size={116} gray={on ? 0 : 0.8} /><div style={{flex: 1, fontWeight: 700, fontSize: 32, color: on ? INK : MUTE, lineHeight: 1.1}}>{l}</div>
      <div style={{position: 'relative', width: 60, height: 60}}>{on && <Check at={at + 0.3} x={30} y={30} r={28} c={c} />}</div>
    </div></Slide>; })}
    {ts >= 143.3 && <div style={{position: 'absolute', left: dx, top: dy2, transform: `rotate(${Math.sin(ts * 5) * 6}deg) scale(${Math.min(1.06, sp(ts, 143.3, 8, 13))})`}}><Obj n="dossier-conforme" size={110} /></div>}
    {/* le socle : la distinction danger / risque / dommage, fondement de l'évaluation */}
    <Slide at={135.84} x={70} y={1270} dx={0} dy={40}><div style={{width: 940, height: 112, borderRadius: 22, background: 'linear-gradient(180deg, #F4F6FA, #DDE3EC)', boxShadow: SHADOW, border: '4px solid #C3CAD6', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, boxSizing: 'border-box'}}>
      {DMS.map((d, i) => <React.Fragment key={d}>{i > 0 && <div style={{fontWeight: 900, fontSize: 40, color: RED, opacity: prog(ts, 136.3 + i * 0.15, 136.5 + i * 0.15)}}>≠</div>}<PopI at={135.95 + i * 0.15}><div style={{display: 'flex', alignItems: 'center', gap: 8}}><Insigne d={d} s={70} /><div style={{fontWeight: 900, fontSize: 28, color: DOM[d].d}}>{SHORT[d]}</div></div></PopI></React.Fragment>)}
    </div></Slide>
    <Pop at={136.02} x={330} y={1252}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 22, letterSpacing: 2, padding: '4px 14px', borderRadius: 10}}>LA DISTINCTION FONDAMENTALE</div></Pop>
  </Sc>;
};
const LAYERS: [string, string, number, string, boolean][] = [['Supprimer le danger', 'insigne-danger', 158.88, GR, false], ['Protections collectives', 'garde-corps', 161.49, '#4E9F3D', false], ['Sécuriser les équipements', 'cadenas-consignation', 163.17, '#2D7DB3', false], ["Organiser le travail", 'organigramme', 165.02, NV, false], ['EPI, en complément', 'casque-epi', 167.42, RC, true]];
const SMeasures: React.FC = () => {
  const ts = useS();
  const top = 450, bot = 1290, ly = (i: number) => 590 + i * 135, AX = 905;
  const sup = prog(ts, 159.2, 159.9);
  const on = LAYERS.map(([, , at]) => prog(ts, at, at + 0.35));
  /* la flèche du danger traverse les couches ; chaque barrière posée affaiblit ce qui passe en dessous */
  const ys = [top + 120, ...LAYERS.map((_, i) => ly(i)), bot - 80];
  const draw = prog(ts, 157.0, 158.2, easeInOut);
  return <Sc a={156.2} b={I6 - 0.75}>
    <Title at={156.3} y={262} kicker="CES MESURES PEUVENT COMPRENDRE" kc={GR} text="Des barrières de prévention" hl={{barrières: GR}} fs={50} />
    <Pop at={156.5} x={AX - 70} y={top - 40}><div style={{opacity: 1 - 0.6 * sup, filter: `grayscale(${sup})`}}><Obj n="insigne-danger" size={140} /></div></Pop>
    {ts >= 158.88 && <div style={{position: 'absolute', left: AX - 60, top: top - 20}}><Cross at={158.88} x={60} y={60} r={50} /></div>}
    <Pop at={156.66} x={AX - 80} y={bot - 70}><Obj n="operateur-marche" size={160} /></Pop>
    {LAYERS.map(([l, img, at, c, epi], i) => <Slide key={l} at={at} x={60} y={ly(i) - 52} dx={-140}><div style={{width: 960, height: 104, borderRadius: 20, background: epi ? 'rgba(255,255,255,0.92)' : '#fff', boxShadow: SHADOW, border: epi ? `4px dashed ${c}` : 'none', borderLeft: `14px solid ${c}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', boxSizing: 'border-box'}}>
      <Obj n={img} size={78} /><div style={{flex: 1, fontWeight: 700, fontSize: 30, color: INK}}>{l}</div>
    </div></Slide>)}
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {ys.slice(0, -1).map((y0, k) => { const y1 = ys[k + 1]; const vis = cl((draw * (ys.length - 1)) - k); if (vis <= 0) return null; let op = 1; for (let j = 0; j < k; j++) op *= 1 - 0.55 * on[j]; return <line key={k} x1={AX} y1={y0} x2={AX} y2={lerp(y0, y1, vis)} stroke={DC} strokeWidth={10 * (0.4 + 0.6 * op)} strokeDasharray="20 12" strokeDashoffset={-ts * 60} opacity={0.2 + 0.8 * op} />; })}
      {LAYERS.map(([, , at, c], i) => on[i] > 0 && <g key={i} transform={`translate(${AX} ${ly(i)}) scale(${Math.min(1.08, sp(ts, at, 8, 14))})`}><polygon points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17" fill={c} stroke="#fff" strokeWidth={5} /><path d="M -12 0 L -3 10 L 14 -10" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>)}
    </svg>
  </Sc>;
};

/* ═════════════ 06 — audit, erreur fréquente, à retenir ═════════════ */
const CHECKS: [string, string, number][] = [['Les dangers sont correctement identifiés', 'fiche-inspection', 175.18], ['Les risques sont évalués selon une méthode cohérente', 'tableau-amdec', 178.85], ['Les mesures de maîtrise sont réellement appliquées', 'photo-poste-securise', 182.05]];
const SAudit: React.FC = () => {
  const ts = useS();
  const cur = CHECKS.reduce((a, [, , at], i) => (ts >= at - 1.4 ? i : a), 0);
  return <Sc a={I6 + 1.15} b={183.0}>
    <Title at={I6 + 1.25} y={262} kicker="LORS D'UN AUDIT" kc={GR} text="Il faut vérifier" hl={{vérifier: GR}} fs={62} />
    <Pop at={172.0} x={70} y={410} from={0.85}><div style={{width: 940, height: 820, borderRadius: 30, background: '#FFFDF6', boxShadow: SHADOW, border: '6px solid #C9B98F', boxSizing: 'border-box', position: 'relative'}}>
      <div style={{position: 'absolute', left: 380, top: -34, width: 180, height: 60, borderRadius: 14, background: '#8A7A55'}} />
      {CHECKS.map(([l, n, at], i) => <div key={l} style={{position: 'absolute', left: 40, top: 70 + i * 240, width: 860, height: 200, display: 'flex', alignItems: 'center', gap: 18, borderBottom: i < 2 ? '3px dashed #D8CCAA' : 'none', opacity: prog(ts, at - 1.6, at - 1.2)}}>
        <div style={{width: 70, height: 70, borderRadius: 12, border: `5px solid ${ts >= at ? GR : '#A89A75'}`, position: 'relative', flexShrink: 0, background: '#fff'}}>{ts >= at && <Check at={at} x={30} y={30} r={30} c={GR} />}</div>
        <div style={{flex: 1, fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.12}}>{l}</div>
        <div style={{opacity: prog(ts, at + 0.2, at + 0.6), transform: `scale(${Math.min(1.08, sp(ts, at + 0.2))})`}}><Obj n={n} size={130} /></div>
      </div>)}
    </div></Pop>
    {ts >= 173.0 && <div style={{position: 'absolute', left: 740 + 40 * Math.sin(ts * 2.4), top: 490 + cur * 240 + 14 * Math.sin(ts * 3.1), opacity: prog(ts, 173.0, 173.4)}}><Obj n="loupe" size={170} /></div>}
  </Sc>;
};
const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet'];
const SError: React.FC = () => {
  const ts = useS();
  const neq = prog(ts, 190.16, 190.5);
  const mk = prog(ts, 192.99, 195.4);
  const mi = Math.min(MONTHS.length - 1, Math.floor(mk * MONTHS.length));
  const flip = (mk * MONTHS.length) % 1;
  return <Sc a={183.0} b={199.15}>
    <Title at={183.1} y={262} kicker="À ÉVITER" kc={RED} text="Une erreur fréquente" hl={{erreur: RED}} fs={62} />
    <Pop at={186.95} x={60} y={410}><div style={{width: 400, height: 220, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderBottom: `8px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Obj n="trophee" size={100} /><div style={{fontWeight: 900, fontSize: 30, color: INK}}>pas d'accident</div></div></Pop>
    <Pop at={188.24} x={480} y={460}><div style={{position: 'relative', width: 120, height: 120, borderRadius: 60, background: neq > 0.5 ? RED : NV, color: '#fff', fontWeight: 900, fontSize: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>{neq > 0.5 ? '≠' : '='}</div></Pop>
    <Pop at={189.42} x={620} y={410}><div style={{width: 400, height: 220, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderBottom: `8px solid ${RC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Insigne d="r" s={100} /><div style={{fontWeight: 900, fontSize: 30, color: INK}}>pas de risque</div></div></Pop>
    <Pop at={191.22} x={70} y={700} from={0.85}><div style={{width: 940, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${DC}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: 20, boxSizing: 'border-box'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}><PuddleArt s={260} /><div style={{background: DC, color: '#fff', fontWeight: 900, fontSize: 26, padding: '4px 16px', borderRadius: 12}}>situation dangereuse</div></div>
      <div style={{position: 'relative', width: 340, height: 380}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 340, height: 380, borderRadius: 22, background: '#F7F8FB', border: `5px solid ${NV}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 340, height: 80, borderRadius: '22px 22px 0 0', background: NV}} />
        <div style={{position: 'absolute', left: 0, top: 90, width: 340, textAlign: 'center', transform: `scaleY(${ts >= 192.99 ? 1 - 0.7 * Math.sin(flip * Math.PI) * (mk < 1 ? 1 : 0) : 1})`, transformOrigin: '50% 0'}}><div style={{fontWeight: 900, fontSize: 54, color: NV}}>{MONTHS[mi]}</div><div style={{fontWeight: 700, fontSize: 26, color: MUTE, marginTop: 30}}>aucun accident</div></div>
        <div style={{position: 'absolute', left: 0, bottom: 20, width: 340, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: NV}}>des mois passent…</div>
      </div>
    </div></Pop>
    {ts >= 197.81 && <div style={{position: 'absolute', left: 160, top: 1240, transform: `rotate(-6deg) scale(${lerp(2.2, 1, prog(ts, 197.81, 198.05))})`, opacity: prog(ts, 197.81, 197.95), border: `9px double ${RED}`, borderRadius: 16, padding: '6px 26px', background: 'rgba(255,255,255,0.94)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}><div style={{fontWeight: 900, fontSize: 56, color: RED}}>PAS MAÎTRISÉE POUR AUTANT</div></div>}
  </Sc>;
};
const SRetain: React.FC = () => {
  const ts = useS();
  const a1 = prog(ts, 203.21, 203.9, easeInOut);
  return <Sc a={199.15} b={210.7}>
    <Ribbon at={199.3} y={262} c={NV}>À RETENIR</Ribbon>
    <Pop at={202.64} x={70} y={420}><div style={{width: 430, height: 300, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${DC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Insigne d="d" s={120} /><div style={{fontWeight: 900, fontSize: 36, color: DOM.d.d}}>Le danger</div></div></Pop>
    <Pop at={203.64} x={580} y={420}><div style={{width: 430, height: 300, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${MC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Insigne d="m" s={120} /><div style={{fontWeight: 900, fontSize: 36, color: DOM.m.d}}>le dommage</div></div></Pop>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {a1 > 0 && <><line x1={500} y1={570} x2={lerp(500, 572, a1)} y2={570} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />{a1 > 0.95 && <polygon points="560,552 584,570 560,588" fill={GOLD} />}</>}
    </svg>
    <Slide at={203.21} x={0} y={740} center dx={0} dy={12}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: NV}}>peut provoquer</div></Slide>
    <Pop at={205.17} x={240} y={850}><div style={{width: 600, height: 300, borderRadius: 28, background: '#fff', boxShadow: `0 0 26px ${RC}44, ${SHADOW}`, borderBottom: `10px solid ${RC}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}><Gauge v={0.3 + 0.35 * (0.5 + 0.5 * Math.sin(ts * 1.6))} c={RC} s={230} /><div><div style={{fontWeight: 900, fontSize: 36, color: DOM.r.d}}>Le risque</div><div style={{fontWeight: 700, fontSize: 26, color: INK}}>la possibilité qu'il survienne</div></div></div></Pop>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 208.93, 209.3)}}><path d="M 795 760 C 900 900 900 1100 760 1215" fill="none" stroke={MC} strokeWidth={8} strokeDasharray="16 12" /><polygon points="772,1196 744,1226 784,1232" fill={MC} /></svg>
    <Pop at={209.37} x={240} y={1200}><div style={{width: 600, height: 120, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${MC}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}><Insigne d="m" s={80} /><div style={{fontWeight: 900, fontSize: 34, color: DOM.m.d}}>le dommage : la conséquence</div></div></Pop>
  </Sc>;
};
const Flag: React.FC<{x: number; y: number; c: string; at: number}> = ({x, y, c, at}) => { const ts = useS(); if (ts < at) return null; const k = Math.min(1.06, sp(ts, at, 8, 12)); return <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: x - 10, top: y - 140, transform: `scaleY(${k})`, transformOrigin: '10px 140px'}}><line x1={10} y1={140} x2={10} y2={8} stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d={`M 12 10 Q 50 ${2 + 6 * Math.sin(ts * 5)} 92 14 L 92 60 Q 50 ${54 + 6 * Math.sin(ts * 5 + 1)} 12 58 Z`} fill={c} /></svg>; };
const SFinal: React.FC = () => {
  const ts = useS();
  const walk = prog(ts, 215.8, 219.9, easeInOut);
  const path = (u: number): [number, number] => [lerp(200, 840, u), 1240 - 600 * u + 90 * Math.sin(u * Math.PI)];
  const [wx, wy] = path(walk);
  const d = Array.from({length: 41}, (_, i) => { const [x, y] = path(i / 40); return `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' ');
  const [mx, my] = path(0.5), [ex, ey] = path(1);
  return <Sc a={210.7} b={END - 0.05}>
    <Title at={210.8} y={262} kicker="EN MATIÈRE DE QHSE" kc={GR} text="Le point de départ" hl={{départ: GR}} fs={62} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 213.3, 213.8)}}>
      <path d={d} fill="none" stroke="#D6DDE8" strokeWidth={26} strokeLinecap="round" />
      <path d={d} fill="none" stroke={GR} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${walk} 2`} />
    </svg>
    {DMS.map((d2, i) => <Pop key={d2} at={213.6 + i * 0.25} x={70 + i * 120} y={1280}><Insigne d={d2} s={110} /></Pop>)}
    <Pop at={213.6} x={70} y={1400}><div style={{fontWeight: 700, fontSize: 28, color: NV}}>savoir distinguer</div></Pop>
    <Flag x={mx} y={my} c={GR} at={217.11} />
    <Pop at={217.11} x={mx + 100} y={my - 120}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 32, padding: '10px 22px', borderRadius: 18, boxShadow: SHADOW}}>une prévention efficace</div></Pop>
    <Flag x={ex} y={ey} c={NV} at={219.38} />
    <Pop at={219.38} x={250} y={ey - 100}><div style={{background: NV, color: '#fff', fontWeight: 700, fontSize: 32, padding: '10px 22px', borderRadius: 18, boxShadow: SHADOW}}>une véritable maîtrise des risques</div></Pop>
    {ts >= 215.8 && <div style={{position: 'absolute', left: wx - 55, top: wy - 150}}><Obj n="operateur-marche" size={130} /></div>}
  </Sc>;
};

/* ═════════════ après la voix ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="DANGERS NON IDENTIFIÉS" clause="ISO 45001:2018 · § 6.1.2.1" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment les dangers de ce poste ont été identifiés avant d'évaluer les risques." clause="ISO 45001:2018 · § 6.1.2.1 et § 6.1.2.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Sur une scie circulaire, la lame en rotation est…" opts={[['A', 'Un danger', DC], ['B', 'Un risque', RC], ['C', 'Un dommage', MC]]} ok="A" refl="la lame est la source ; le risque, c'est le contact possible" />
</Sc>;

/* ═════════════ métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Danger', at: o(I1)}, {n: '2', s: 'Risque', at: o(I2)}, {n: '3', s: 'Dommage', at: o(I3)},
  {n: '4', s: 'Exemple', at: o(I4)}, {n: '5', s: 'Pratique', at: o(I5)}, {n: '★', s: 'Audit', at: o(I6)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 3', 'Termes et définitions : danger, risque pour la SST'], ['Code du travail', 'Art. L4121-3', "Évaluation des risques par l'employeur"]], 'Évaluation des risques à jour'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', 'Identification des dangers'], ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention']], 'Inventaire des dangers par poste'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.2', 'Évaluation des risques pour la SST'], ['Code du travail', 'Art. R4121-1', "Document unique d'évaluation des risques"]], 'Document unique à jour'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives'], ['ISO 14001', 'ISO 14001:2015, § 6.1.2', 'Aspects environnementaux']], 'Registre des accidents et incidents'],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 12100', 'ISO 12100:2010', 'Sécurité des machines : appréciation et réduction du risque'], ['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST']], 'Analyse de risques du poste machine'],
  [o(I5) + 1.2, o(I6) - 0.8, [['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention'], ['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST']], "Plan d'actions de prévention"],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 9.2', 'Audit interne'], ['ISO 45001', 'ISO 45001:2018, § 6.1.2', 'Identification des dangers et évaluation des risques et des opportunités']], "Preuves d'application des mesures"],
];
const SCENE_A = [0, 9.8, 19.9, I1 + 1.15, 40.3, 50.5, I2 + 1.15, 64.3, I3 + 1.15, 85.3, I5 + 1.15, 156.2, I6 + 1.15, 183.0, 199.15, 210.7, X0, X1, X2];
const IMPACT = [5.47, 18.25, 190.16, X0 + 0.4];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 1.15, DC], [I2 + 1.15, RC], [64.3, RC], [I3 + 1.15, MC], [I5 + 1.15, GR], [156.2, GR], [I6 + 1.15, GR]];
const SLAM: [number, string, string][] = [[5.47, 'CONFONDRE', RED], [L3.dang, 'DANGER', DC], [117.64, 'DOMMAGE', MC], [196.91, 'ABSOLUMENT PAS', RED], [216.15, 'POINT DE DÉPART', GR]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...[18.25, 18.5, 18.75].map((a) => ({at: o(a + 0.45), s: 'sfx/thud', v: 0.32})), ...TARG.map(([, , a]) => ({at: o(a), s: 'bass-hit', v: 0.18})), ...CHECKS.map(([, , a]) => ({at: o(a), s: 'tampon', v: 0.3})),
  ...LAME_PARTS.map((a) => ({at: o(a), s: 'sfx/whoosh', v: 0.22})), ...LAME_PARTS.map((a) => ({at: o(a + 0.45), s: 'sfx/click', v: 0.26})),
  {at: o(L3.run0), s: 'riser', v: 0.18, dur: 1.5}, {at: o(L3.run0 + 0.4), s: 'ambiance-usine', v: 0.22, dur: L3.up0 - L3.run0}, {at: o(L3.guard + 0.6), s: 'cadenas', v: 0.35},
  {at: o(L3.up0), s: 'sfx/whoosh', v: 0.25}, {at: o(L3.exp0), s: 'sfx/swish', v: 0.25}, {at: o(L3.back0), s: 'sfx/swish', v: 0.25}, {at: o(197.81), s: 'tampon', v: 0.4},
  ...[0, 1, 2, 3, 4, 5].map((k) => ({at: o(192.99 + k * 0.4), s: 'page', v: 0.22})),
  {at: o(X0 + 0.4), s: 'tampon', v: 0.45}, {at: o(X0 + 2.3), s: 'notification', v: 0.3}, {at: o(X1 + 0.3), s: 'page', v: 0.4},
  {at: o(X2 + 0.2), s: 'notification', v: 0.3}, ...[0, 1, 2].map((k) => ({at: o(X2 + 2.2 + k), s: 'tick', v: 0.35})), {at: o(X2 + 5.2), s: 'validation', v: 0.45},
  {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3},
];

/* ═════════════ halo de fond : couleur de la partie ═════════════ */
const PartGlow: React.FC = () => {
  const ts = useS();
  const t = useT();
  if (t > OUTRO_AT) return null;
  const i = PART_C.reduce((a, [at], k) => (ts >= at ? k : a), 0);
  const prev = PART_C[Math.max(0, i - 1)][1], cur = PART_C[i][1];
  const k = prog(ts, PART_C[i][0], PART_C[i][0] + 1.2);
  const blob = (c: string, op: number, x: number, y: number, r: number) => <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: `radial-gradient(closest-side, ${c}, ${c}00)`, opacity: op}} />;
  return <AbsoluteFill style={{opacity: prog(t, 1.2, 2.2)}}>
    {blob(prev, 0.09 * (1 - k), 980 + 40 * Math.sin(ts * 0.3), 1500, 620)}{blob(cur, 0.09 * k, 980 + 40 * Math.sin(ts * 0.3), 1500, 620)}
    {blob(prev, 0.06 * (1 - k), 120, 560 + 40 * Math.cos(ts * 0.25), 520)}{blob(cur, 0.06 * k, 120, 560 + 40 * Math.cos(ts * 0.25), 520)}
  </AbsoluteFill>;
};

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>SANTÉ ET SÉCURITÉ AU TRAVAIL</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 415, textAlign: 'center', fontWeight: 900, fontSize: 100, lineHeight: 1.02, color: NV}}>Danger, risque<br />et dommage</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Trois notions à ne jamais confondre</div></div>
  <Blade x={540} y={1010} r={250} speed={0} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 50}}>
    {DMS.map((d) => <div key={d} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={130} /><div style={{fontWeight: 700, fontSize: 32, color: DOM[d].d}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>chaque notion <span style={{color: GOLD}}>montrée en action</span> · en 3D</div>
</CoverWipe>;

/* ═════════════ fin : « Formez vos équipes avec UNIVERSNORMES » ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 0.45, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80}}>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, opacity: cl(prog(t, a + 0.45, a + 0.7)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', fontWeight: 700, fontSize: 50, color: NV, opacity: prog(t, a + 1.0, a + 1.4), transform: `translateY(${(1 - prog(t, a + 1.0, a + 1.4)) * 20}px)`}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center', gap: 34}}>
      {sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 32, color: '#4A5568', opacity: prog(t, a + 1.4 + i * 0.15, a + 1.7 + i * 0.15)}}>{l}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '16px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.1))})`, opacity: cl(prog(t, a + 2.1, a + 2.3))}}>WhatsApp · UNIVERSNORMES</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1445, textAlign: 'center', fontStyle: 'italic', fontSize: 36, color: '#8A93A3', opacity: prog(t, a + 2.6, a + 3.0)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ en-tête : logo, chapitre, PDCA ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 0], [o(I3), 0], [o(I4), 1], [o(I5), 0], [o(156.2), 1], [o(I6), 2], [o(199.15), 3]];
const NBK = '#111';
const Header: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT - 0.45) return null;
  const lo = prog(t, 1.2, 1.4);
  const po = prog(t, 1.4, 1.9);
  let cur = 0, since = 0;
  AT_PDCA.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  const ch = CHAP.reduce((a, c) => (t >= c[0] ? c : a), CHAP[0]);
  const to = prog(t, 1.9, 2.3);
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    {po > 0 && <div style={{position: 'absolute', left: 54, top: 56, opacity: po, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.263)', transformOrigin: '0 0', background: '#fff', borderRadius: 20, padding: '7px 16px 7px 8px', boxShadow: '0 6px 19px rgba(20,33,61,0.12)'}}>
      <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
        {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const p = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); const m = p(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
        <circle r={9} fill="#fff" stroke={NBK} strokeWidth={2.5} />
      </svg>
      <div>
        <div style={{fontWeight: 800, fontSize: 13, letterSpacing: 2, color: '#5d6675'}}>PDCA · ÉTAPE</div>
        <div style={{fontWeight: 900, fontSize: 22, color: col, lineHeight: 1}}>{lab}</div>
        <div style={{marginTop: 5, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12, color: INK}}>
          <span style={{display: 'inline-flex', width: 24, height: 15, border: `1.5px solid ${NBK}`}}><span style={{flex: 1, background: '#0055A4'}} /><span style={{flex: 1, background: '#fff'}} /><span style={{flex: 1, background: '#EF4135'}} /></span>DROIT FRANÇAIS
        </div>
      </div>
    </div>}
  </AbsoluteFill>;
};


/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;

export const DangerRisqueMaterialise: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SDomino /><SConfuse />
    <SDangerDef /><SDangerEx /><SDangerExists />
    <SRiskDef /><SRiskFactors />
    <SDamageDef /><SDamageEx />
    <SMethod /><SMeasures />
    <SAudit /><SError /><SRetain /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <S3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(41.0), o(50.2)], [o(L3.dang), o(L3.guard)]]} /><Glitch at={[o(5.47), o(190.16)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} lite /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-danger-risque-dommage-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
