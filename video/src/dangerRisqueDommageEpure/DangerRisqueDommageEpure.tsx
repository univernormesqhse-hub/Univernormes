import React from 'react';
import {AbsoluteFill, Audio, Img, random, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, INK, Insigne, lerp, MUTE, NV, o, Obj, PhotoCard, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS,
} from './kit';

/**
 * « Danger, risque et dommage » (voix de 3 min 41) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » et la mise en scène pédagogique en six séquences :
 * accroche (une lame de scie qui tourne, les trois mots, l'effet domino d'une mauvaise compréhension),
 * explication (le danger, le risque, le dommage définis un par un avec leurs exemples), schéma (probabilité × gravité,
 * facteurs qui font varier le risque, chaîne danger → risque → dommage), exigences (mesures de prévention),
 * terrain (l'opérateur et la lame en rotation, la situation dangereuse qui dure), audit (trois vérifications, l'erreur fréquente)
 * et méthode (identifier, analyser l'exposition, évaluer, définir les mesures).
 * Une couleur et un insigne par notion : danger en rouge, risque en orange, dommage en violet.
 * Les images réelles demandées (`livraisons/danger-risque-dommage-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 31.75, I2 = 54.75, I3 = 74.85, I4 = 93.2, I5 = 134.3, I6 = 170.7, END = 220.7;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 221.6, X1 = 228.2, X2 = 235.2, X3 = 243.9;
const OUTRO_AT = o(X3);
export const DANGER_RISQUE_DOMMAGE_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const DC = DOM.d.c, RC = DOM.r.c, MC = DOM.m.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Le danger', '', 0], [o(I2), '02', 'Le risque', '', 1], [o(I3), '03', 'Le dommage', '', 2],
  [o(I4), '04', 'Un exemple concret', '', 3], [o(I5), '05', 'En pratique', '', 0], [o(I6), '06', "L'audit et l'essentiel", '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · TROIS NOTIONS'], [o(9.6), '', "ACCROCHE · L'EFFET DOMINO"], [o(19.8), '', 'ACCROCHE · LA CONFUSION'],
  [o(I1), '01', 'LE DANGER'], [o(I1 + 1.15), '01', 'EXPLICATION · LE DANGER'], [o(40.2), '01', 'EXPLICATION · EXEMPLES DE DANGERS'], [o(50.5), '01', 'LE DANGER EXISTE TOUJOURS'],
  [o(I2), '02', 'LE RISQUE'], [o(I2 + 1.15), '02', 'SCHÉMA · PROBABILITÉ ET GRAVITÉ'], [o(64.3), '02', 'SCHÉMA · CE QUI FAIT VARIER LE RISQUE'],
  [o(I3), '03', 'LE DOMMAGE'], [o(I3 + 1.15), '03', 'EXPLICATION · LE DOMMAGE'], [o(85.2), '03', 'EXPLICATION · EXEMPLES DE DOMMAGES'],
  [o(I4), '04', 'UN EXEMPLE CONCRET'], [o(I4 + 1.15), '04', "TERRAIN · L'OPÉRATEUR ET LA LAME"], [o(120.0), '04', 'SCHÉMA · LA CHAÎNE DES TROIS NOTIONS'],
  [o(I5), '05', 'EN PRATIQUE'], [o(I5 + 1.15), '05', 'MÉTHODE · ÉTAPE PAR ÉTAPE'], [o(156.2), '05', 'EXIGENCES · LES MESURES DE PRÉVENTION'],
  [o(I6), '06', "L'AUDIT ET L'ESSENTIEL"], [o(I6 + 1.15), '06', 'AUDIT · LES VÉRIFICATIONS'], [o(183.0), '06', "AUDIT · L'ERREUR FRÉQUENTE"], [o(199.15), '06', 'À RETENIR'],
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

/* ═════════════ accroche ═════════════ */
const WORDS: [Dm, number][] = [['d', 0.14], ['r', 0.85], ['m', 1.49]];
const SHook: React.FC = () => {
  const ts = useS();
  return <Sc a={0} b={9.6}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 270, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6}}>
      {WORDS.map(([d, at], i) => <React.Fragment key={d}>
        <PopI at={at}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 270}}><Insigne d={d} s={150} /><div style={{fontWeight: 900, fontSize: 50, color: DOM[d].d}}>{SHORT[d]}</div></div></PopI>
        {i < 2 && <PopI at={2.9 + i * 0.25}><div style={{fontWeight: 900, fontSize: 70, color: GOLD, marginTop: -50}}>≠</div></PopI>}
      </React.Fragment>)}
    </div>
    <div style={{position: 'absolute', left: 60, top: 1150, width: 960, height: 40, borderRadius: 12, background: 'linear-gradient(180deg, #6B7A90, #4A566A)', opacity: prog(ts, 0.3, 0.7)}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, clipPath: 'inset(0 0 770px 0)', opacity: prog(ts, 0.3, 0.8)}}><Blade x={540} y={900} r={300} speed={900} /></div>
    <Sparks at={0.6} x={760} y={1120} r={90} />
    <Sparks at={0.9} x={320} y={1120} r={60} />
    <Pop at={1.2} x={800} y={640}><div style={{transform: `scale(${1 + 0.08 * Math.sin(ts * 8)})`}}><Obj n="danger" size={150} /></div></Pop>
    <PillAt at={4.73} y={1230} bg={RED} fs={40}>trois notions à ne jamais confondre</PillAt>
  </Sc>;
};
const DOMINO: [string, string, number][] = [['Mauvaise compréhension du danger et du risque', 'puzzle', 10.47], ['Mauvaise évaluation des situations de travail', 'jauge', 13.13], ['Mesures de prévention inadaptées', 'casque-epi', 17.37]];
const SChain: React.FC = () => {
  const ts = useS();
  return <Sc a={9.6} b={19.8}>
    <Title at={9.75} y={262} kicker="EN QHSE" text="Un mauvais départ" hl={{départ: RED}} fs={60} />
    {DOMINO.map(([l, n, at], i) => { const tilt = i < 2 ? 6 * prog(ts, DOMINO[i + 1][2] - 0.4, DOMINO[i + 1][2], easeInOut) : 0; return <React.Fragment key={l}>
      <Pop at={at} x={110 + i * 40} y={440 + i * 300} from={0.6}><div style={{position: 'relative', width: 820, height: 230, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${i === 2 ? RED : GOLD}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box', transform: `rotate(${tilt}deg)`, transformOrigin: '0 100%'}}>
        <Obj n={n} size={160} gray={i === 2 ? 0 : 0.2} />
        <div style={{flex: 1, fontWeight: 700, fontSize: 36, color: INK, lineHeight: 1.12}}>{l}</div>
        {i === 2 && <div style={{position: 'relative', width: 70, height: 70}}><Cross at={18.2} x={35} y={35} r={34} /></div>}
      </div></Pop>
      {i < 2 && <DownArrow at={DOMINO[i + 1][2] - 0.6} x={540 + i * 40} y0={680 + i * 300} y1={738 + i * 300} c={RED} />}
    </React.Fragment>; })}
  </Sc>;
};
const SConfuse: React.FC = () => {
  const ts = useS();
  const mix = prog(ts, 21.3, 22.0) * (1 - prog(ts, 22.6, 23.1));
  const order = [0, 1, 2].map((i) => Math.sin(ts * 6 + i * 2.1) * 220 * mix);
  return <Sc a={19.8} b={I1 - 0.75}>
    <Title at={20.0} y={262} kicker="POURTANT" kc={RED} text="Trois notions souvent confondues" hl={{confondues: RED}} fs={52} />
    {DMS.map((d, i) => { const on = ts >= [23.24, 24.01, 24.65][i]; return <Pop key={d} at={20.96 + i * 0.12} x={60 + i * 330 + order[i]} y={440}><div style={{width: 300, height: 300, borderRadius: 30, background: '#fff', boxShadow: on ? `0 0 26px ${DOM[d].c}55, ${SHADOW}` : SHADOW, borderBottom: `10px solid ${on ? DOM[d].c : '#C3CAD6'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `rotate(${Math.sin(ts * 7 + i) * 8 * mix}deg)`}}>
      <Insigne d={d} s={150} /><div style={{fontWeight: 900, fontSize: 40, color: on ? DOM[d].d : MUTE}}>{SHORT[d]}</div>
    </div></Pop>; })}
    <PillAt at={25.89} y={780} bg="#fff" fg={NV} line={GOLD} fs={34}>quelle est réellement la différence ?</PillAt>
    <PhotoCard n="photo-evaluation-terrain" at={28.31} x={70} y={880} w={940} h={420} c={GOLD}><Tag at={28.6} c={GOLD}>SUR LE TERRAIN</Tag></PhotoCard>
    <QMark at={29.3} x={900} y={840} s={110} />
  </Sc>;
};

/* ═════════════ 01 — le danger ═════════════ */
const SDangerDef: React.FC = () => <Sc a={I1 + 1.15} b={40.2}>
  <NotionBanner at={I1 + 1.25} d="d" n={1} />
  <DefCard at={34.38} y={480} c={DC} k="UN DANGER, C'EST"><Hl at={35.37} c={DC}>une source</Hl>, <Hl at={36.17} c={DC}>une situation</Hl> ou <Hl at={36.96} c={DC}>une propriété</Hl> susceptible de provoquer un dommage</DefCard>
  {([['Une source', 'eclair', 35.37], ['Une situation', 'carrefour', 36.37], ['Une propriété', 'eprouvette', 37.05]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={760}><Tile n={n} l={l} w={300} h={300} fs={32} c={DC} /></Pop>)}
  <Slide at={38.1} x={0} y={1110} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', borderRadius: 40, padding: '10px 26px 10px 14px', boxShadow: SHADOW}}>
    <div style={{fontWeight: 700, fontSize: 32, color: INK}}>susceptible de provoquer</div><div style={{fontWeight: 900, fontSize: 40, color: GOLD}}>→</div><Insigne d="m" s={80} /><div style={{fontWeight: 900, fontSize: 34, color: MC}}>un dommage</div>
  </div></Slide>
</Sc>;
const DEX: [string, string, number, 'shake' | 'spark' | undefined][] = [['Une machine en mouvement', 'machine-industrielle', 41.24, 'shake'], ['Un produit chimique toxique', 'bidon-toxique', 42.86, undefined], ['Une installation électrique', 'armoire-electrique', 44.71, 'spark'], ['Un sol glissant', 'panneau-sol-glissant', 46.4, undefined], ['Un travail en hauteur', 'echafaudage', 48.13, undefined]];
const SDangerEx: React.FC = () => <Sc a={40.2} b={50.5}>
  <Title at={40.3} y={262} kicker="IL PEUT S'AGIR" kc={DC} text="Des dangers partout" hl={{dangers: DC}} fs={58} />
  {DEX.map(([l, n, at, fx], i) => <ExTile key={l} at={at} x={i === 4 ? 312 : 70 + (i % 2) * 485} y={440 + Math.floor(i / 2) * 300} n={n} l={l} d="d" fx={fx} />)}
</Sc>;
const SDangerExists: React.FC = () => {
  const ts = useS();
  return <Sc a={50.5} b={I2 - 0.75}>
    <Title at={50.6} y={262} kicker="LE DANGER EXISTE" kc={DC} text="Accident ou non" hl={{non: DC}} fs={60} />
    {([['Un accident se produit', 'trousse-secours', 52.6], ['Aucun accident', 'pouce', 53.2]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={70 + i * 485} y={460}><div style={{position: 'relative', width: 455, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${i ? GR : MC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
      <div style={{transform: `scale(${1 + 0.06 * Math.sin(ts * 6 + i)})`, filter: `drop-shadow(0 0 ${12 + 8 * Math.sin(ts * 6)}px ${DC}88)`}}><Insigne d="d" s={170} /></div>
      <Obj n={n} size={150} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center'}}>{l}</div>
    </div></Pop>)}
    <PillAt at={51.55} y={1040} bg={DC} fs={34}>le danger est toujours là</PillAt>
  </Sc>;
};

/* ═════════════ 02 — le risque ═════════════ */
const SRiskDef: React.FC = () => {
  const ts = useS();
  return <Sc a={I2 + 1.15} b={64.3}>
    <NotionBanner at={I2 + 1.25} d="r" n={2} />
    <Italic at={57.11} y={455}>la combinaison de</Italic>
    <Pop at={58.7} x={70} y={520}><div style={{width: 430, height: 400, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 900, fontSize: 38, color: RC}}>Probabilité</div>
      <div style={{transform: `rotate(${ts < 60 ? ts * 300 : 0}deg)`}}><Obj n="des" size={130} /></div>
      <Gauge v={lerp(0.1, 0.55, prog(ts, 59.0, 60.2, easeInOut))} c={RC} s={170} />
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 22, color: MUTE, textAlign: 'center'}}>qu'un événement dangereux survienne</div>
    </div></Pop>
    <Pop at={61.3} x={490} y={670}><div style={{fontWeight: 900, fontSize: 90, color: NV}}>×</div></Pop>
    <Pop at={61.69} x={580} y={520}><div style={{width: 430, height: 400, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${MC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 900, fontSize: 38, color: MC}}>Gravité</div>
      <Insigne d="m" s={130} />
      <Gauge v={lerp(0.1, 0.7, prog(ts, 62.0, 63.2, easeInOut))} c={MC} s={170} />
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 22, color: MUTE, textAlign: 'center'}}>du dommage qu'il pourrait entraîner</div>
    </div></Pop>
    <DownArrow at={63.0} x={540} y0={940} y1={1020} c={RC} />
    <Pop at={63.4} x={290} y={1030}><div style={{width: 500, height: 200, borderRadius: 100, background: `linear-gradient(135deg, ${RC}, ${DOM.r.d})`, boxShadow: `0 16px 36px ${RC}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
      <Insigne d="r" s={130} /><div style={{fontWeight: 900, fontSize: 64, color: '#fff'}}>le risque</div>
    </div></Pop>
  </Sc>;
};
const FACT: [string, string, number, number][] = [["L'exposition des personnes", 'operateur-maintenance', 67.55, 0.72], ['Les circonstances de travail', 'chrono', 69.88, 0.82], ["L'efficacité des mesures de prévention existantes", 'bouclier', 71.61, 0.38]];
const SRiskFactors: React.FC = () => {
  const ts = useS();
  const v = FACT.reduce((acc, [, , at, val]) => lerp(acc, val, prog(ts, at + 0.3, at + 1.1, easeInOut)), 0.5);
  return <Sc a={64.3} b={I3 - 0.75}>
    <Title at={64.4} y={262} kicker="AUTREMENT DIT" kc={RC} text="Le risque dépend de" hl={{dépend: RC}} fs={60} />
    <Pop at={65.8} x={290} y={430}><div style={{width: 500, height: 330, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <Gauge v={v} c={RC} s={380} /><div style={{fontWeight: 900, fontSize: 34, color: DOM.r.d}}>niveau de risque</div>
    </div></Pop>
    {FACT.map(([l, n, at, val], i) => <React.Fragment key={l}>
      <Chip at={at} x={70} y={800 + i * 185} n={n} l={l} c={RC} w={800} h={165} fs={32} />
      <Pop at={at + 0.4} x={895} y={835 + i * 185}><div style={{width: 96, height: 96, borderRadius: 48, background: val > 0.5 ? RED : GR, color: '#fff', fontWeight: 900, fontSize: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>{i === 1 ? '↕' : val > 0.5 ? '↑' : '↓'}</div></Pop>
    </React.Fragment>)}
  </Sc>;
};

/* ═════════════ 03 — le dommage ═════════════ */
const TARGETS: [string, string, number][] = [['Une personne', 'operateur-maintenance', 80.44], ['Un équipement', 'machine-industrielle', 81.74], ['Une installation', 'usine', 82.99], ["L'environnement", 'globe', 83.97]];
const SDamageDef: React.FC = () => {
  const ts = useS();
  return <Sc a={I3 + 1.15} b={85.2}>
    <NotionBanner at={I3 + 1.25} d="m" n={3} />
    <DefCard at={76.78} y={480} c={MC} k="LE DOMMAGE, C'EST">la conséquence <Hl at={78.18} c={MC}>réelle</Hl> ou <Hl at={78.86} c={MC}>potentielle</Hl> d'un événement</DefCard>
    {TARGETS.map(([l, n, at], i) => { const x = 70 + (i % 2) * 485, y = 720 + Math.floor(i / 2) * 300; const q = cl((ts - at) / 0.5); return <React.Fragment key={l}>
      <Pop at={at} x={x} y={y}><div style={{width: 455, height: 270, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderBottom: `9px solid ${MC}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box'}}><Obj n={n} size={200} /><div style={{fontWeight: 700, fontSize: 34, color: INK, lineHeight: 1.1}}>{l}</div></div></Pop>
      {q > 0 && q < 1 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><circle cx={x + 120} cy={y + 135} r={60 + 140 * q} fill="none" stroke={MC} strokeWidth={14 * (1 - q)} opacity={0.6 * (1 - q)} /></svg>}
    </React.Fragment>; })}
  </Sc>;
};
const MEX: [string, string, number][] = [['Une blessure', 'main-pansee', 86.28], ['Une intoxication', 'bidon-toxique', 87.65], ['Une brûlure', 'gant-brule', 89.29], ['Une détérioration matérielle', 'pieces-defectueuses', 90.57], ['Une pollution', 'fuite-huile', 92.0]];
const SDamageEx: React.FC = () => <Sc a={85.2} b={I4 - 0.75}>
  <Title at={85.3} y={262} kicker="IL PEUT S'AGIR" kc={MC} text="Des dommages concrets" hl={{dommages: MC}} fs={58} />
  {MEX.map(([l, n, at], i) => <ExTile key={l} at={at} x={i === 4 ? 312 : 70 + (i % 2) * 485} y={440 + Math.floor(i / 2) * 300} n={n} l={l} d="m" />)}
</Sc>;

/* ═════════════ 04 — un exemple concret ═════════════ */
/** repères sur la photo de l'opérateur (coordonnées dans la carte photo de 940 × 470) */
const HS_BLADE: [number, number] = [520, 250], HS_HAND: [number, number] = [330, 200];
const ROWS: [Dm, number, string, string, [string, number][]][] = [
  ['d', 101.94, 'La lame', 'peut provoquer une blessure grave', []],
  ['r', 106.23, 'Le contact avec la lame', 'possible selon', [['les conditions de travail', 111.45], ['les protections disponibles', 112.97]]],
  ['m', 114.92, "La coupure ou l'amputation", 'susceptible de se produire', []],
];
const SExample: React.FC = () => <Sc a={I4 + 1.15} b={120.0}>
  <Ribbon at={I4 + 1.25} y={262} c={NV}>EXEMPLE CONCRET</Ribbon>
  <PhotoCard n="photo-operateur-lame" at={96.5} x={70} y={370} w={940} h={470} c={NV}>
    <Tag at={100.05} c={NV}>LAME EN ROTATION</Tag>
    <Hotspot at={102.45} x={HS_BLADE[0]} y={HS_BLADE[1]} l="DANGER" c={DC} side="right" />
    <Hotspot at={109.47} x={HS_HAND[0]} y={HS_HAND[1]} l="RISQUE" c={RC} side="left" />
  </PhotoCard>
  {ROWS.map(([d, at, l, sub, chips], i) => <Slide key={d} at={at} x={70} y={870 + i * 170} dx={120}><div style={{width: 940, height: 155, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', boxSizing: 'border-box'}}>
    <Insigne d={d} s={110} />
    <div style={{flex: 1}}>
      <div style={{fontWeight: 700, fontSize: 20, letterSpacing: 4, color: DOM[d].c}}>{SHORT[d].toUpperCase()}</div>
      <div style={{fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.05}}>{l} <span style={{fontStyle: 'italic', fontSize: 24, color: MUTE}}>{sub}</span></div>
      {chips.length > 0 && <div style={{display: 'flex', gap: 8, marginTop: 6}}>{chips.map(([c, ct]) => <PopI key={c} at={ct}><div style={{background: `${RC}18`, border: `2px solid ${RC}`, borderRadius: 14, padding: '2px 12px', fontWeight: 700, fontSize: 22, color: INK, whiteSpace: 'nowrap'}}>{c}</div></PopI>)}</div>}
    </div>
  </div></Slide>)}
</Sc>;
const CHAIN: [Dm, number, string][] = [['d', 122.62, 'la source potentielle de dommage'], ['r', 125.63, 'la possibilité et la gravité de sa survenue'], ['m', 131.66, 'la conséquence']];
const SChainSum: React.FC = () => <Sc a={120.0} b={I5 - 0.75}>
  <Title at={120.1} y={262} kicker="VOUS VOYEZ DONC" text="La différence" hl={{différence: GR}} fs={62} />
  {CHAIN.map(([d, at, l], i) => <React.Fragment key={d}>
    <Slide at={at} x={70} y={420 + i * 320} dx={140}><div style={{width: 940, height: 240, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${DOM[d].c}33, ${SHADOW}`, borderLeft: `14px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box'}}>
      <Insigne d={d} s={170} />
      <div><div style={{fontWeight: 900, fontSize: 52, color: DOM[d].d, lineHeight: 1}}>{DOM[d].t}</div><div style={{fontWeight: 700, fontSize: 34, color: INK, marginTop: 8, lineHeight: 1.12}}>{l}</div></div>
    </div></Slide>
    {i < 2 && <DownArrow at={CHAIN[i + 1][1] - 0.5} x={540} y0={665 + i * 320} y1={735 + i * 320} c={DOM[CHAIN[i + 1][0]].c} />}
  </React.Fragment>)}
</Sc>;

/* ═════════════ 05 — en pratique : la démarche, puis les mesures ═════════════ */
const STEPS: [string, string, number][] = [['Identifier les dangers', 'loupe', 145.28], ["Analyser les situations d'exposition", 'operateur-maintenance', 147.73], ['Évaluer les risques', 'insigne-risque', 150.91], ['Définir les mesures de prévention adaptées', 'bouclier', 152.73]];
const SMethod: React.FC = () => <Sc a={I5 + 1.15} b={156.2}>
  <Title at={I5 + 1.25} y={262} kicker="UNE DISTINCTION FONDAMENTALE" text="L'évaluation des risques" hl={{évaluation: GR}} fs={56} />
  <Pop at={137.14} x={70} y={420} from={0.85}><div style={{width: 940, height: 210, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${NV}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxSizing: 'border-box'}}>
    <Obj n="tableau-amdec" size={170} /><div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: NV}}>RÉALISER UNE</div><div style={{fontWeight: 700, fontSize: 40, color: INK, lineHeight: 1.1}}>évaluation des risques professionnels</div></div>
    <div style={{display: 'flex', gap: 8}}>{DMS.map((d) => <Insigne key={d} d={d} s={60} />)}</div>
  </div></Pop>
  <Italic at={141.15} y={660}>en pratique, le professionnel QHSE doit</Italic>
  {STEPS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={720 + i * 160} n={n} l={l} c={GR} num={`${i + 1}`} h={145} fs={33} />)}
</Sc>;
const MEASURES: [string, string, number, string?][] = [['Suppression du danger', 'scie-circulaire', 158.88], ['Protections collectives', 'garde-corps', 161.49], ['Sécurisation des équipements', 'cadenas-consignation', 163.17], ['Organisation du travail', 'calendrier', 165.02], ['Port des EPI', 'casque-epi', 168.41, 'EN COMPLÉMENT']];
const SMeasures: React.FC = () => {
  const ts = useS();
  return <Sc a={156.2} b={I6 - 0.75}>
    <Title at={156.3} y={262} kicker="CES MESURES PEUVENT COMPRENDRE" text="Les mesures de prévention" hl={{prévention: GR}} fs={54} />
    <PhotoCard n="photo-poste-securise" at={156.6} x={70} y={420} w={940} h={300} c={GR}><Tag at={156.9} c={GR}>POSTE SÉCURISÉ</Tag></PhotoCard>
    {MEASURES.map(([l, n, at, tag], i) => <React.Fragment key={l}>
      <CheckRow at={at} y={752 + i * 126} n={n} l={l} c={i === 4 ? GOLD : GR} num={`${i + 1}`} h={116} fs={31} tag={tag} />
      {i === 0 && ts >= 159.4 && <div style={{position: 'absolute', left: 150, top: 760}}><Cross at={159.4} x={60} y={50} r={26} /></div>}
    </React.Fragment>)}
  </Sc>;
};

/* ═════════════ 06 — l'audit, l'erreur fréquente, l'essentiel ═════════════ */
const CHECKS: [string, string, number][] = [['Les dangers sont correctement identifiés', 'insigne-danger', 173.67], ['Les risques sont évalués selon une méthode cohérente', 'insigne-risque', 176.7], ['Les mesures de maîtrise sont réellement appliquées', 'bouclier', 180.32]];
const SAudit: React.FC = () => {
  const ts = useS();
  return <Sc a={I6 + 1.15} b={183.0}>
    <Title at={I6 + 1.25} y={262} kicker="LORS D'UN AUDIT" text="Ce qu'il faut vérifier" hl={{vérifier: GR}} fs={58} />
    <PhotoCard n="photo-audit-terrain" at={172.2} x={70} y={420} w={940} h={330} c={NV}><Tag at={172.5} c={NV}>AUDIT</Tag></PhotoCard>
    {CHECKS.map(([l, n, at], i) => <Slide key={l} at={at} x={70} y={790 + i * 175} dx={120}><div style={{width: 940, height: 160, borderRadius: 24, background: i % 2 ? '#F6F8FC' : '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', boxSizing: 'border-box'}}>
      <div style={{width: 50, height: 50, borderRadius: 25, background: GR, color: '#fff', fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
      <Obj n={n} size={110} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 31, color: INK, lineHeight: 1.1}}>{l}</div>
      <div style={{position: 'relative', width: 150, height: 80, flexShrink: 0}}>{ts >= at + 0.6 && <div style={{position: 'absolute', left: 10, top: 14, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 0.6, at + 0.8))})`, opacity: prog(ts, at + 0.6, at + 0.75), border: `5px double ${GR}`, borderRadius: 10, padding: '2px 12px', color: GR, fontWeight: 700, fontSize: 26, letterSpacing: 2, background: 'rgba(255,255,255,0.9)'}}>VU ✓</div>}</div>
    </div></Slide>)}
  </Sc>;
};
const SError: React.FC = () => {
  const ts = useS();
  const neq = ts >= 189.42;
  const pages = ts >= 193.57 ? Math.floor((ts - 193.57) * 3) : -1;
  return <Sc a={183.0} b={199.15}>
    <Title at={183.1} y={262} kicker="À ÉVITER" kc={RED} text="Une erreur fréquente" hl={{erreur: RED}} fs={60} />
    <Pop at={186.28} x={70} y={420} from={0.85}><div style={{width: 940, height: 260, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 20px', boxSizing: 'border-box'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 330}}><Obj n="pouce" size={120} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center'}}>Absence d'accident</div></div>
      <div style={{fontWeight: 900, fontSize: 110, color: neq ? RED : MUTE, transform: `scale(${neq ? 1 + 0.25 * (1 - prog(ts, 189.42, 189.8)) : 1})`}}>{neq ? '≠' : '='}</div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 330, opacity: prog(ts, 189.42, 189.8)}}><Insigne d="r" s={120} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center'}}>Absence de risque</div></div>
    </div></Pop>
    <PhotoCard n="photo-situation-dangereuse" at={191.22} x={70} y={720} w={940} h={400} c={RED}>
      <Tag at={191.5} c={RED}>SITUATION DANGEREUSE</Tag>
      {pages >= 0 && <div style={{position: 'absolute', right: 24, top: 24, width: 140, height: 150, borderRadius: 14, background: '#fff', boxShadow: SHADOW, overflow: 'hidden'}}>
        <div style={{height: 40, background: RED}} />
        {Array.from({length: 3}, (_, k) => <div key={k} style={{position: 'absolute', left: 16, right: 16, top: 56 + k * 28, height: 12, borderRadius: 6, background: '#D6DDE8'}} />)}
        <div style={{position: 'absolute', left: 0, right: 0, top: 40, height: 110, background: '#fff', transformOrigin: '50% 0', transform: `rotateX(${((ts - 193.57) * 3 % 1) * 90}deg)`, opacity: 0.85, borderTop: '2px solid #E3E8F0'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 6, textAlign: 'center', fontWeight: 700, fontSize: 18, color: RED}}>des mois</div>
      </div>}
    </PhotoCard>
    <PillAt at={196.28} y={1160} bg={RED} fs={34}>cela ne signifie pas qu'elle est maîtrisée</PillAt>
  </Sc>;
};
const RET: [Dm, number, string][] = [['d', 202.44, 'peut provoquer un dommage'], ['r', 204.92, 'représente la possibilité de sa survenue'], ['m', 208.03, 'en est la conséquence']];
const SRetain: React.FC = () => <Sc a={199.15} b={210.7}>
  <Ribbon at={199.3} y={262} c={NV}>À RETENIR</Ribbon>
  {RET.map(([d, at, l], i) => <React.Fragment key={d}>
    <Slide at={at} x={70} y={400 + i * 300} dx={140}><div style={{width: 940, height: 230, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderLeft: `14px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box'}}>
      <Insigne d={d} s={160} />
      <div><div style={{fontWeight: 900, fontSize: 50, color: DOM[d].d, lineHeight: 1}}>{DOM[d].t}</div><div style={{fontWeight: 700, fontSize: 34, color: INK, marginTop: 8, lineHeight: 1.12}}>{l}</div></div>
    </div></Slide>
    {i < 2 && <DownArrow at={RET[i + 1][1] - 0.5} x={540} y0={636 + i * 300} y1={696 + i * 300} c={DOM[RET[i + 1][0]].c} />}
  </React.Fragment>)}
</Sc>;
const SFinal: React.FC = () => <Sc a={210.7} b={END - 0.05}>
  <Title at={210.8} y={262} kicker="EN MATIÈRE DE QHSE" text="Le point de départ" hl={{départ: GR}} fs={60} />
  <Pop at={213.29} x={70} y={420} from={0.85}><div style={{width: 940, height: 330, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${NV}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
    <div style={{fontWeight: 700, fontSize: 30, letterSpacing: 3, color: NV}}>SAVOIR DISTINGUER</div>
    <div style={{display: 'flex', gap: 50}}>{DMS.map((d, i) => <PopI key={d} at={214.45 + i * 0.18}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}><Insigne d={d} s={130} /><div style={{fontWeight: 900, fontSize: 30, color: DOM[d].d}}>{SHORT[d]}</div></div></PopI>)}</div>
  </div></Pop>
  <DownArrow at={216.4} x={300} y0={770} y1={860} c={GR} /><DownArrow at={218.2} x={780} y0={770} y1={860} c={GR} />
  <Pop at={217.11} x={70} y={870} from={0.8}><div style={{width: 455, height: 380, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${GR}44, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}><Obj n="bouclier" size={180} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1}}>une prévention efficace</div></div></Pop>
  <Pop at={218.88} x={555} y={870} from={0.8}><div style={{width: 455, height: 380, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${GR}44, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}><Obj n="gouvernail" size={180} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1}}>une véritable maîtrise des risques</div></div></Pop>
</Sc>;

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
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

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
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
const SCENE_A = [0, 9.6, 19.8, I1 + 1.15, 40.2, 50.5, I2 + 1.15, 64.3, I3 + 1.15, 85.2, I4 + 1.15, 120.0, I5 + 1.15, 156.2, I6 + 1.15, 183.0, 199.15, 210.7, X0, X1, X2];
const IMPACT = [5.47, 189.42, X0 + 0.4];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 1.15, DC], [I2 + 1.15, RC], [64.3, RC], [I3 + 1.15, MC], [I4 + 1.15, NV], [120.0, GR], [I5 + 1.15, GR], [156.2, GR], [I6 + 1.15, GR]];
const SLAM: [number, string, string][] = [[5.47, 'CONFONDRE', RED], [102.86, 'DANGER', DC], [117.64, 'DOMMAGE', MC], [196.91, 'ABSOLUMENT PAS', RED], [216.15, 'POINT DE DÉPART', GR]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  {at: o(0.3), s: 'alarme', v: 0.14, dur: 2}, ...CHECKS.map(([, , a]) => ({at: o(a + 0.6), s: 'tampon', v: 0.3})),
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
  <div style={{position: 'absolute', left: 540 - 300, top: 740, width: 600, height: 560}}><Img src={staticFile(src('scie-circulaire')[0])} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 26px rgba(20,25,40,0.25))'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 50}}>
    {DMS.map((d) => <div key={d} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={130} /><div style={{fontWeight: 700, fontSize: 32, color: DOM[d].d}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>définitions · exemples · <span style={{color: GOLD}}>évaluation</span> · prévention · audit</div>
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

export const DangerRisqueDommageEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SChain /><SConfuse />
    <SDangerDef /><SDangerEx /><SDangerExists />
    <SRiskDef /><SRiskFactors />
    <SDamageDef /><SDamageEx />
    <SExample /><SChainSum />
    <SMethod /><SMeasures />
    <SAudit /><SError /><SRetain /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(0.3), o(9.4)], [o(191.2), o(199.0)]]} /><Glitch at={[o(5.47), o(189.42)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-danger-risque-dommage-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
