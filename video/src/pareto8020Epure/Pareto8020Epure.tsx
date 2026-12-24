import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, PhotoNum, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {Check, cl, Cross, GOLD, GR, INK, lerp, MUTE, NV, o, Obj, Persona, PhotoCard, Pill, PillAt, Pop, RED, Ring, Sc, SHADOW, Slide, sp, Title, useS, WideCard} from './kit';

/**
 * « La loi de Pareto (80/20) » — nouvelle voix (24 décembre, 1 min 16), montée avec les techniques de
 * « méthodes risques épuré » : fond blanc, police Cambria / Caladea, bordure barrière, logo + panneau PDCA,
 * roues de Deming dans les coins, iris de Deming à chaque partie, ligne de métro, bandeaux ISO + preuve à garder,
 * sous-titres à mot-clé, caméra, fuites de lumière, néon, mots-chocs, sur le terrain, fiche réflexe, mini-quiz.
 * Illustrations : causes semi-réalistes (SVG) de `illustrations/pareto-epure`, objets réels et personnages détourés en stock.
 * Tous les chiffres viennent de la voix ; les pourcentages cumulés en sont calculés (60 + 50 = 110 / 150 ≈ 73 %).
 */
const I1 = 5.45, I2 = 26.85, I3 = 48.3, END = 75.5;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 75.8, X1 = 82.3, X2 = 89.3, X3 = 98.0;
const OUTRO_AT = o(X3);
export const PARETO_8020_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const OR = '#F08A1C', ORD = '#B4600A', BL = '#1E9BE0';
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'La loi des 80 / 20', '', 0], [o(I2), '02', 'Un exemple concret', '', 2], [o(I3), '03', 'Prioriser avec des données', '', 3]];
const CHAP: [number, string, string][] = [[0, '', 'LOI DE PARETO'], [o(I1), '01', 'LA LOI DES 80 / 20'], [o(I2), '02', 'UN EXEMPLE CONCRET'], [o(I3), '03', 'PRIORISER'],
  [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, GOLD], [I2, OR], [I3, GR], [X0, NV]];

/* ═════════════ les cinq causes de l'exemple (chiffres de la voix) ═════════════ */
type Cause = {n: string; l: string; s: string; v: number; la: number; na: number};
const CAUSES: Cause[] = [
  {n: 'cause-etiquette', l: 'Étiquetage', s: 'Étiquetage', v: 60, la: 28.3, na: 30.06},
  {n: 'cause-fuite', l: "Fuite d'emballage", s: "Fuite d'emballage", v: 50, la: 30.62, na: 31.88},
  {n: 'cause-retard', l: 'Retard de livraison', s: 'Retard de livraison', v: 25, la: 32.31, na: 33.14},
  {n: 'cause-condition', l: 'Mauvais conditionnement', s: 'Mauvais condition\u00adnement', v: 10, la: 33.91, na: 35.82},
  {n: 'cause-autres', l: 'Autre', s: 'Autre', v: 5, la: 36.33, na: 37.16},
];
const TOTAL = CAUSES.reduce((a, c) => a + c.v, 0);
const CUM = CAUSES.map((_, i) => Math.round((CAUSES.slice(0, i + 1).reduce((a, c) => a + c.v, 0) / TOTAL) * 100));

/* ═════════════ petites briques propres à la capsule ═════════════ */
const Count: React.FC<{a: number; b: number; to: number; suf?: string}> = ({a, b, to, suf = ''}) => {
  const ts = useS();
  return <>{Math.round(to * prog(ts, a, b, easeOut))}{suf}</>;
};
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number; c?: string}> = ({at, x, y, s = 64, ph = 0, c = '#F2B705'}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: c, WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
/** silhouette de personne (propriétaires) */
const Man: React.FC<{c: string; s?: number}> = ({c, s = 64}) => <svg width={s} height={s * 1.5} viewBox="0 0 40 60"><circle cx={20} cy={11} r={9} fill={c} /><path d="M 4 58 L 4 36 Q 4 23 20 23 Q 36 23 36 36 L 36 58 Z" fill={c} /></svg>;
/** batterie d'énergie qui se vide jusqu'à `lvl` */
const Battery: React.FC<{lvl: number; w?: number; h?: number}> = ({lvl, w = 300, h = 150}) => {
  const c = lvl > 0.55 ? GR : lvl > 0.28 ? GOLD : RED;
  return <div style={{position: 'relative', width: w + 26, height: h}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 26, border: `9px solid ${INK}`, boxSizing: 'border-box', background: '#fff', boxShadow: SHADOW}}>
      <div style={{position: 'absolute', left: 9, top: 9, bottom: 9, width: Math.max(0, (w - 36) * lvl), borderRadius: 12, background: `linear-gradient(180deg, ${c}, ${c}CC)`}} />
    </div>
    <div style={{position: 'absolute', left: w - 2, top: h * 0.3, width: 26, height: h * 0.4, borderRadius: '0 10px 10px 0', background: INK}} />
  </div>;
};
/** deux barres empilées reliées : 20 % → 80 % */
const Split: React.FC<{a: number; b: number; y: number; c: string; left: [string, string]; right: [string, string]}> = ({a, b, y, c, left, right}) => {
  const ts = useS();
  const H = 560, W = 210, XL = 150, XR = 720;
  const kl = prog(ts, a, a + 0.6, easeOut), kr = prog(ts, b, b + 0.6, easeOut), kb = prog(ts, b + 0.3, b + 0.9, easeInOut);
  if (ts < a - 0.1) return null;
  const bar = (x: number, top: number, k: number, lab: string) => <>
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, borderRadius: 22, background: '#EEF1F6', boxShadow: SHADOW, overflow: 'hidden', border: `4px solid ${INK}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: (H - 8) * top * k, background: `linear-gradient(180deg, ${c}, ${c}DD)`}} />
    </div>
    <div style={{position: 'absolute', left: x, top: y + (H * top) / 2 - 42, width: W, textAlign: 'center', fontWeight: 700, fontSize: top > 0.5 ? 76 : 62, color: '#fff', opacity: k, textShadow: '0 3px 8px rgba(0,0,0,0.25)'}}>{lab}</div>
  </>;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: kb}}>
      <polygon points={`${XL + W},${y + 4} ${XR},${y + 4} ${XR},${y + 4 + (H - 8) * 0.8} ${XL + W},${y + 4 + (H - 8) * 0.2}`} fill={`${c}33`} stroke={c} strokeWidth={3} strokeDasharray="10 10" />
    </svg>
    {bar(XL, 0.2, kl, '20 %')}
    {ts >= b - 0.1 && bar(XR, 0.8, kr, '80 %')}
    <Slide at={a + 0.25} x={XL - 60} y={y + H + 24} dy={30} dx={0}><div style={{width: W + 120, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Obj n={left[1]} size={130} /><div style={{fontWeight: 700, fontSize: 36, color: INK, textAlign: 'center', lineHeight: 1.1}}>{left[0]}</div></div></Slide>
    <Slide at={b + 0.25} x={XR - 60} y={y + H + 24} dy={30} dx={0}><div style={{width: W + 120, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Obj n={right[1]} size={130} /><div style={{fontWeight: 700, fontSize: 36, color: INK, textAlign: 'center', lineHeight: 1.1}}>{right[0]}</div></div></Slide>
  </>;
};
/** bulle de parole */
const Bubble: React.FC<{at: number; x: number; y: number; w: number; text: string; tail?: number}> = ({at, x, y, w, text, tail = 60}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.05, sp(ts, at, 9, 14));
  return <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${k})`, transformOrigin: `${tail}px 100%`, opacity: cl(k * 1.5)}}>
    <div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 34, padding: '22px 26px', boxShadow: `8px 8px 0 ${RED}`, fontWeight: 700, fontStyle: 'italic', fontSize: 46, color: RED, textAlign: 'center', lineHeight: 1.1}}>{text}</div>
    <svg width={60} height={50} style={{position: 'absolute', left: tail, top: '100%', marginTop: -6}}><polygon points="0,0 46,0 6,46" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={3} y={0} width={42} height={8} fill="#fff" /></svg>
  </div>;
};
/** marque-page « enregistrer » */
const Bookmark: React.FC<{s?: number}> = ({s = 150}) => <svg width={s} height={s * 1.25} viewBox="0 0 40 50" style={{filter: 'drop-shadow(0 10px 14px rgba(13,43,94,0.3))'}}><path d="M 4 2 Q 4 0 6 0 L 34 0 Q 36 0 36 2 L 36 48 L 20 36 L 4 48 Z" fill={NV} /><path d="M 10 4 L 30 4" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" /></svg>;

/* ═════════════ ouverture : 150 non-conformités ═════════════ */
const SHook: React.FC = () => {
  const ts = useS();
  const done = Math.floor(22 * prog(ts, 3.55, 4.5));
  const bad = prog(ts, 4.59, 4.75);
  return <Sc a={0} b={I1 - 0.75}>
    <PhotoCard n="entrepot-nc" at={0.15} x={90} y={272} w={900} h={470} c={RED}>
      <Pop at={2.05} x={30} y={28}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 30, letterSpacing: 4, padding: '6px 18px', borderRadius: 10, boxShadow: SHADOW}}>CE MOIS-CI</div></Pop>
    </PhotoCard>
    <Pop at={1.11} x={90} y={770}><div style={{width: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
      <Obj n="tampon-nc" size={150} />
      <div><div style={{fontWeight: 700, fontSize: 170, lineHeight: 0.95, color: RED}}><Count a={1.11} b={2.1} to={TOTAL} /></div><div style={{fontWeight: 700, fontSize: 46, color: INK}}>non-conformités</div></div>
    </div></Pop>
    {ts >= 2.98 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: TOTAL}).map((_, i) => { const cx = 150 + (i % 15) * 56, cy = 1085 + Math.floor(i / 15) * 33; const k = Math.min(1.1, sp(ts, 2.98 + i * 0.005, 9, 16)); const ok = i < done; return <circle key={i} cx={cx} cy={cy} r={12 * k} fill={bad > 0.5 ? '#C4C9D2' : ok ? GR : RED} opacity={1 - 0.4 * bad} />; })}
    </svg>}
    <Cross at={4.59} x={540} y={1235} r={120} />
  </Sc>;
};

/* ═════════════ 01 — la loi des 80/20 ═════════════ */
const SPareto: React.FC = () => {
  const ts = useS();
  return <Sc a={I1 + 1.15} b={10.85}>
    <Pop at={I1 + 1.2} x={250} y={285} from={0.7}><div style={{position: 'relative', width: 580, height: 650, borderRadius: 18, background: 'linear-gradient(160deg, #F7EBD3, #E9D3A8)', border: '14px solid #8A6A3B', boxSizing: 'border-box', boxShadow: '0 24px 50px rgba(60,40,10,0.35), inset 0 0 60px rgba(120,80,20,0.35)', overflow: 'hidden'}}>
      <svg width={552} height={470} viewBox="0 0 552 470" style={{position: 'absolute', left: 0, top: 40}}>
        <defs><radialGradient id="pvSep" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#7A5A2E" /><stop offset="1" stopColor="#3E2A10" /></radialGradient></defs>
        <ellipse cx={276} cy={420} rx={250} ry={40} fill="#3E2A10" opacity={0.15} />
        <circle cx={276} cy={170} r={98} fill="url(#pvSep)" />
        <path d="M 66 470 L 66 400 Q 66 290 276 290 Q 486 290 486 400 L 486 470 Z" fill="url(#pvSep)" />
        <path d="M 236 290 L 276 360 L 316 290 Z" fill="#F7EBD3" opacity={0.85} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontWeight: 700, fontSize: 25, letterSpacing: 6, color: '#6B4E22'}}>FIN DU XIX<sup>e</sup> SIÈCLE</div>
    </div></Pop>
    <Pop at={7.59} x={700} y={262}><div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 30, padding: '8px 18px 8px 10px', boxShadow: SHADOW}}>
      <span style={{display: 'inline-flex', width: 54, height: 36, border: '2px solid #111', borderRadius: 4, overflow: 'hidden'}}><span style={{flex: 1, background: '#009246'}} /><span style={{flex: 1, background: '#fff'}} /><span style={{flex: 1, background: '#CE2B37'}} /></span>
      <span style={{fontWeight: 700, fontSize: 30, color: INK}}>Italie</span>
    </div></Pop>
    <Title at={7.02} y={975} kicker="ÉCONOMISTE ITALIEN" kc={GOLD} text="Vilfredo Pareto" hl={{Pareto: '#8A6508'}} fs={74} />
    <Pop at={9.43} x={700} y={700}><div style={{transform: `rotate(${-14 + 6 * Math.sin(ts * 3)}deg)`}}><Obj n="loupe" size={260} /></div></Pop>
    <QMark at={9.76} x={180} y={760} s={90} /><QMark at={9.9} x={880} y={640} s={70} ph={2} />
  </Sc>;
};
const SRich: React.FC = () => {
  const ts = useS();
  return <Sc a={10.85} b={16.75}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 268, display: 'flex', justifyContent: 'center', gap: 10, opacity: prog(ts, 11.0, 11.3)}}>
      {Array.from({length: 10}).map((_, i) => { const k = Math.min(1.08, sp(ts, 11.05 + i * 0.05)); const g = i < 2 && ts > 11.6; return <div key={i} style={{transform: `scale(${k})`, transformOrigin: '50% 100%'}}><Man c={g ? GOLD : '#C9D2DE'} s={58} /></div>; })}
    </div>
    <Split a={11.21} b={13.14} y={430} c={GOLD} left={['des propriétaires', 'population']} right={['des richesses', 'argent']} />
    <Pop at={15.09} x={540 - 95} y={560}><div style={{position: 'relative', width: 190, height: 190}}>
      {[0, 1, 2].map((i) => { const q = ((ts - 15.09) / 1.2 + i / 3) % 1; return <div key={i} style={{position: 'absolute', left: 95 - 95 * (0.8 + q), top: 95 - 95 * (0.8 + q), width: 190 * (0.8 + q), height: 190 * (0.8 + q), borderRadius: '50%', border: `4px solid ${GOLD}`, opacity: 0.6 * (1 - q)}} />; })}
      <Obj n="globe" size={190} float={4} />
    </div></Pop>
    <PillAt at={16.14} y={790} bg={GOLD} fs={34}>partout</PillAt>
  </Sc>;
};
const SQual: React.FC = () => <Sc a={16.75} b={22.3}>
  <Title at={17.0} y={268} kicker="EN QUALITÉ" kc={OR} text="C'est pareil" hl={{pareil: ORD}} fs={64} />
  <Split a={18.66} b={20.14} y={480} c={OR} left={['des défauts', 'cause-etiquette']} right={['des réclamations clients', 'reclamations']} />
</Sc>;
const SEpuise: React.FC = () => {
  const ts = useS();
  const lvl = 1 - 0.85 * prog(ts, 22.8, 24.2, easeInOut);
  const H = [300, 250, 120, 50, 26];
  return <Sc a={22.3} b={I2 - 0.75}>
    <Title at={22.43} y={268} text="Pourquoi s'épuiser sur tout ?" hl={{"s'épuiser": RED}} fs={60} />
    <Persona n="charge" at={22.5} x={270} y={1330} h={820} c={OR} />
    <Pop at={22.9} x={570} y={470}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}><Battery lvl={lvl} w={330} h={160} /><div style={{fontWeight: 700, fontSize: 32, color: MUTE, fontStyle: 'italic'}}>énergie</div></div></Pop>
    {ts >= 24.41 && <div style={{position: 'absolute', left: 540, top: 760, width: 460, height: 330}}>
      {H.map((h, i) => { const k = prog(ts, 24.45 + i * 0.08, 24.85 + i * 0.08, easeOut); return <div key={i} style={{position: 'absolute', left: 10 + i * 90, bottom: 0, width: 70, height: h * k, borderRadius: '12px 12px 0 0', background: i < 2 ? `linear-gradient(180deg, ${OR}, ${ORD})` : '#C9D2DE', boxShadow: i < 2 ? `0 0 24px ${OR}66` : undefined}} />; })}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -6, height: 6, background: INK, borderRadius: 3}} />
    </div>}
    <Slide at={24.69} x={520} y={1110} dx={60}><Pill bg={OR} fs={32} max={500}>quelques causes</Pill></Slide>
    <Slide at={25.43} x={520} y={1200} dx={60}><Pill bg={NV} fs={32} max={500}>presque tout le dégât</Pill></Slide>
  </Sc>;
};

/* ═════════════ 02 — un exemple concret ═════════════ */
const ROW_Y = 330, ROW_H = 150, ROW_G = 16;
const SCauses: React.FC = () => {
  const ts = useS();
  return <Sc a={I2 + 1.15} b={38.6}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontWeight: 700, fontSize: 28, letterSpacing: 6, color: OR, opacity: prog(ts, I2 + 1.2, I2 + 1.6)}}>NON-CONFORMITÉS DU MOIS</div>
    {CAUSES.map((c, i) => { const y = ROW_Y + i * (ROW_H + ROW_G); const kb = prog(ts, c.na, c.na + 0.6, easeOut); return <Slide key={c.n} at={c.la} x={70} y={y} dx={140}>
      <div style={{position: 'relative', width: 940, height: ROW_H, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${i < 2 ? OR : '#9FB3CC'}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px 0 14px', boxSizing: 'border-box'}}>
        <Obj n={c.n} size={136} />
        <div style={{width: 300, fontWeight: 700, fontSize: 36, color: INK, lineHeight: 1.05}}>{c.l}</div>
        <div style={{flex: 1, height: 34, borderRadius: 17, background: '#EEF1F6', overflow: 'hidden'}}><div style={{width: `${(c.v / 60) * 100 * kb}%`, height: '100%', borderRadius: 17, background: i < 2 ? `linear-gradient(90deg, ${OR}, ${ORD})` : '#9FB3CC'}} /></div>
        <div style={{width: 96, textAlign: 'right', fontWeight: 700, fontSize: 62, color: i < 2 ? ORD : INK, opacity: prog(ts, c.na - 0.05, c.na + 0.1)}}><Count a={c.na} b={c.na + 0.5} to={c.v} /></div>
      </div>
    </Slide>; })}
    <Slide at={37.48} x={70} y={ROW_Y + 5 * (ROW_H + ROW_G) + 6} dx={0} dy={40}><div style={{width: 940, height: 124, borderRadius: 26, background: NV, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', boxSizing: 'border-box', boxShadow: `0 14px 30px ${NV}55`}}>
      <div style={{fontWeight: 700, fontSize: 44, letterSpacing: 4, color: '#fff'}}>TOTAL</div>
      <div style={{fontWeight: 700, fontSize: 76, color: '#F5C400', opacity: prog(ts, 37.85, 38.0)}}><Count a={37.91} b={38.4} to={TOTAL} /></div>
    </div></Slide>
    <Ring at={37.95} cx={900} cy={ROW_Y + 5 * (ROW_H + ROW_G) + 68} r={90} c="#F5C400" />
  </Sc>;
};
/* diagramme de Pareto : classement, cumul, 73 %, 2 causes sur 5 */
const CX0 = 150, CW = 780, CB = 1130, CH = 700, SLOT = CW / 5, BW = 108;
const SHUF = [2, 0, 4, 1, 3]; // ordre d'arrivée (cause en case k) avant le classement
const SChart: React.FC = () => {
  const ts = useS();
  const ax = prog(ts, 38.65, 39.1, easeOut);
  const sort = prog(ts, 39.3, 40.5, easeInOut);
  const line = prog(ts, 40.99, 41.95, easeInOut);
  const hi = prog(ts, 42.94, 43.5);
  const slotOf = (i: number) => lerp(SHUF.indexOf(i), i, sort);
  const bx = (i: number) => CX0 + slotOf(i) * SLOT + SLOT / 2;
  const by = (v: number) => CB - (v / TOTAL) * CH;
  const cy = (p: number) => CB - (p / 100) * CH;
  const pts = CAUSES.map((_, i) => [CX0 + i * SLOT + SLOT / 2, cy(CUM[i])]);
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  return <Sc a={38.6} b={I3 - 0.75}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {[0, 25, 50, 75, 100].map((p) => <g key={p} opacity={ax}><line x1={CX0} x2={CX0 + CW} y1={cy(p)} y2={cy(p)} stroke="#E3E8F0" strokeWidth={2} /><text x={CX0 + CW + 14} y={cy(p) + 9} fontSize={24} fontWeight={700} fill={MUTE} fontFamily="inherit">{p} %</text></g>)}
      {[0, 50, 100, 150].map((v) => <text key={v} x={CX0 - 14} y={by(v) + 9} fontSize={24} fontWeight={700} fill={MUTE} textAnchor="end" opacity={ax}>{v}</text>)}
      <line x1={CX0} y1={CB} x2={CX0} y2={CB - CH * ax} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={CX0} y1={CB} x2={CX0 + CW * ax} y2={CB} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {CAUSES.map((c, i) => { const k = prog(ts, 38.7 + SHUF.indexOf(i) * 0.07, 39.1 + SHUF.indexOf(i) * 0.07, easeOut); const top = i < 2; return <g key={c.n} opacity={1 - (top ? 0 : 0.55 * hi)}>
        <rect x={bx(i) - BW / 2} y={CB - (c.v / TOTAL) * CH * k} width={BW} height={(c.v / TOTAL) * CH * k} rx={10} fill={top ? OR : i === 2 ? BL : '#9FB3CC'} />
        {top && hi > 0 && <rect x={bx(i) - BW / 2 - 6} y={CB - (c.v / TOTAL) * CH - 6} width={BW + 12} height={(c.v / TOTAL) * CH + 6} rx={14} fill="none" stroke={GOLD} strokeWidth={6} opacity={hi} />}
        {(c.v / TOTAL) * CH > 90 ? <text x={bx(i)} y={CB - (c.v / TOTAL) * CH * k + 50} textAnchor="middle" fontSize={40} fontWeight={700} fill="#fff" opacity={k}>{c.v}</text> : <text x={bx(i)} y={CB - (c.v / TOTAL) * CH * k - 14} textAnchor="middle" fontSize={36} fontWeight={700} fill={INK} opacity={k}>{c.v}</text>}
      </g>; })}
      {line > 0 && <path d={path} fill="none" stroke={NV} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${line} 1`} />}
      {pts.map(([x, y], i) => { const k = prog(ts, 41.0 + i * 0.19, 41.25 + i * 0.19); const two = i === 1; return <g key={i} opacity={k}>
        <circle cx={x} cy={y} r={two ? 16 : 12} fill="#fff" stroke={two ? RED : NV} strokeWidth={6} />
        <text x={x} y={y - 26} textAnchor="middle" fontSize={two ? 36 : 28} fontWeight={700} fill={two ? RED : NV}>{CUM[i]} %</text>
      </g>; })}
      {hi > 0 && <line x1={pts[1][0] + 18} y1={pts[1][1]} x2={lerp(pts[1][0] + 18, CX0 + CW, hi)} y2={pts[1][1]} stroke={RED} strokeWidth={4} strokeDasharray="12 10" />}
    </svg>
    {CAUSES.map((c, i) => <div key={c.n} style={{position: 'absolute', left: bx(i) - SLOT / 2, top: CB + 12, width: SLOT, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: prog(ts, 38.8, 39.2) * (1 - (i < 2 ? 0 : 0.5 * hi))}}>
      <Obj n={c.n} size={74} />
      <div style={{fontWeight: 700, fontSize: 19, color: INK, textAlign: 'center', lineHeight: 1.05, width: SLOT - 6, hyphens: 'manual'}}>{c.s}</div>
    </div>)}
    <Pop at={44.42} x={140} y={262}><div style={{background: '#fff', borderRadius: 26, padding: '8px 24px 12px', boxShadow: `0 16px 34px ${RED}40`, border: `5px solid ${RED}`, textAlign: 'center'}}><PhotoNum ch="73 %" photo="entrepot-nc" size={116} c={RED} seed={3} /><div style={{fontWeight: 700, fontSize: 28, color: RED}}>du problème</div></div></Pop>
    {ts >= 46.58 && (() => { const k = prog(ts, 46.58, 47.0, easeOut); const x0 = CX0 + 12, x1 = CX0 + 2 * SLOT - 12, y = CB + 150; return <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><path d={`M ${x0} ${y} L ${x0} ${y + 18} L ${x1} ${y + 18} L ${x1} ${y}`} fill="none" stroke={OR} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /></svg>
      <div style={{position: 'absolute', left: x0 - 40, top: y + 30, width: x1 - x0 + 80, textAlign: 'center', fontWeight: 700, fontSize: 40, color: ORD, opacity: k}}>2 causes sur 5</div>
    </>; })()}
  </Sc>;
};

/* ═════════════ 03 — prioriser ═════════════ */
const Donut: React.FC<{at: number; p: number; d?: number}> = ({at, p, d = 360}) => {
  const ts = useS();
  const k = prog(ts, at, at + 1.0, easeInOut);
  const r = d / 2 - 26, C = 2 * Math.PI * r;
  return <div style={{position: 'relative', width: d, height: d}}>
    <svg width={d} height={d} style={{transform: 'rotate(-90deg)'}}><circle cx={d / 2} cy={d / 2} r={r} fill="#fff" stroke="#E3E8F0" strokeWidth={46} /><circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke={OR} strokeWidth={46} strokeDasharray={`${C * (p / 100) * k} ${C}`} strokeLinecap="butt" /></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><div style={{fontWeight: 700, fontSize: 84, color: ORD, lineHeight: 1}}>{Math.round(p * k)} %</div><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: MUTE}}>près des 3/4</div></div>
  </div>;
};
const SFocus: React.FC = () => {
  const ts = useS();
  return <Sc a={I3 + 1.15} b={55.35}>
    <Pop at={49.6} x={70} y={262}><Obj n="cible" size={170} float={3} /></Pop>
    {[0, 1].map((i) => { const c = CAUSES[i]; const at = i ? 51.19 : 50.42; return <Pop key={i} at={at} x={260 + i * 390} y={270}><div style={{position: 'relative', width: 360, height: 330, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${OR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', left: -12, top: -14, width: 64, height: 64, borderRadius: 32, background: OR, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 18px ${OR}66`}}>{i + 1}</div>
      <Obj n={c.n} size={190} />
      <div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.05}}>{c.l}</div>
      <div style={{fontWeight: 700, fontSize: 30, color: ORD}}>{c.v} NC</div>
    </div></Pop>; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 650, display: 'flex', justifyContent: 'center', gap: 22, opacity: prog(ts, 51.6, 52.0) * 0.55, filter: 'grayscale(1)'}}>
      {CAUSES.slice(2).map((c) => <div key={c.n} style={{display: 'flex', alignItems: 'center', gap: 6, background: '#fff', borderRadius: 20, padding: '4px 14px 4px 4px', boxShadow: SHADOW}}><Obj n={c.n} size={60} /><span style={{fontWeight: 700, fontSize: 22, color: INK}}>{c.v}</span></div>)}
    </div>
    <Pop at={52.14} x={70} y={790}><Donut at={52.2} p={CUM[1]} d={380} /></Pop>
    <Pop at={53.47} x={530} y={850}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
      <Battery lvl={1 - 0.18 * prog(ts, 53.6, 54.4, easeInOut)} w={380} h={170} />
      <div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.1}}>une <span style={{color: GR}}>fraction</span><br />de l'énergie</div>
    </div></Pop>
  </Sc>;
};
const SPrio: React.FC = () => <Sc a={55.35} b={58.85}>
  <Title at={55.64} y={268} kicker="PRIORISER" text="Avec des données" hl={{données: GR}} fs={66} />
  <Pop at={56.69} x={80} y={520}><div style={{position: 'relative', width: 440, height: 600, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box'}}>
    <Obj n="classeur-pareto" size={380} />
    <div style={{fontWeight: 700, fontSize: 40, color: INK, marginTop: 6}}>Des données</div>
  </div></Pop>
  <Check at={56.95} x={480} y={540} r={46} />
  <Pop at={57.78} x={560} y={520}><div style={{position: 'relative', width: 440, height: 600, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 60, boxSizing: 'border-box'}}>
    <div style={{position: 'relative', width: 300, height: 300}}><Obj n="bulle" size={300} /><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 120, color: '#9AA3B2', paddingBottom: 30}}>?</div></div>
    <div style={{fontWeight: 700, fontSize: 40, color: INK, marginTop: 20}}>Des impressions</div>
  </div></Pop>
  <Cross at={58.0} x={960} y={540} r={46} />
</Sc>;
const SNext: React.FC = () => {
  const ts = useS();
  return <Sc a={58.85} b={65.05}>
    <Persona n="responsable" at={59.0} x={290} y={1330} h={820} c={NV} />
    <Bubble at={60.25} x={110} y={280} w={560} text="« Il faut tout corriger ! »" tail={150} />
    <Cross at={64.48} x={640} y={300} r={50} />
    <Persona n="charge" at={59.3} x={800} y={1330} h={800} c={OR} flip />
    <Pop at={61.9} x={480} y={650} z={5}><div style={{transform: `rotate(${-6 + 8 * Math.sin((ts - 61.9) * 5) * Math.exp(-(ts - 61.9) * 2)}deg)`}}><Obj n="classeur-pareto" size={300} glow={`${OR}99`} /></div></Pop>
    <PillAt at={62.35} y={1180} bg={OR} fs={38}>sors ton Pareto</PillAt>
  </Sc>;
};
const SCta: React.FC = () => {
  const ts = useS();
  return <Sc a={65.05} b={71.15}>
    <Title at={65.46} y={268} text="Enregistre cette vidéo" hl={{Enregistre: GR}} fs={64} />
    <Pop at={65.6} x={90} y={420}><Bookmark s={130} /></Pop>
    <Slide at={66.55} x={260} y={440} dx={120}><WideCard n="clipboard" l="pour ton prochain audit" c={GR} w={730} h={150} fs={40} /></Slide>
    <Pop at={67.68} x={90} y={700}><Obj n="bulle-commentaire" size={300} float={5} /></Pop>
    <Slide at={68.16} x={420} y={760} dx={100}><Pill bg="#fff" fg={NV} line={NV} fs={36} max={560}>dis-moi en commentaire</Pill></Slide>
    <Pop at={69.45} x={430} y={890}><div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{position: 'relative', width: 200, height: 200, borderRadius: 100, background: 'radial-gradient(circle at 35% 30%, #FFF3B0, #D4A017 60%, #8A6508)', boxShadow: '0 16px 34px rgba(138,101,8,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${6 * Math.sin(ts * 2)}deg)`}}><div style={{fontWeight: 700, fontSize: 70, color: '#fff', textShadow: '0 3px 6px rgba(0,0,0,0.3)'}}>N°1</div></div>
      <div style={{fontWeight: 700, fontSize: 46, color: INK, lineHeight: 1.1, width: 320}}>ta cause <span style={{color: OR}}>n° 1</span> chez toi ?</div>
    </div></Pop>
    <QMark at={70.22} x={860} y={1110} s={84} />
  </Sc>;
};
const SBrand: React.FC = () => <Sc a={71.15} b={END - 0.05}>
  <Pop at={71.28} x={540 - 210} y={330}><Img src={staticFile(LOGO)} style={{width: 420}} /></Pop>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontWeight: 700, fontSize: 130, letterSpacing: 8}}>
    {([['Q', '#1F5BD8', 71.65], ['H', RED, 71.8], ['S', '#F28C28', 71.95], ['E', '#14A35A', 72.1]] as [string, string, number][]).map(([l, c, at]) => <PopIn key={l} at={at} c={c} l={l} />)}
  </div>
  <Title at={73.08} y={900} text="Des normes aujourd'hui," hl={{normes: NV}} fs={58} />
  <Title at={74.24} y={990} text="un avenir durable demain" hl={{durable: GR}} fs={58} />
</Sc>;
const PopIn: React.FC<{at: number; c: string; l: string}> = ({at, c, l}) => {
  const ts = useS();
  const k = ts < at ? 0 : Math.min(1.1, sp(ts, at, 8, 14));
  return <span style={{display: 'inline-block', color: c, transform: `scale(${k})`, opacity: cl(k * 1.5)}}>{l}</span>;
};

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="PRIORITÉS NON JUSTIFIÉES" clause="ISO 9001:2015 · § 9.1.3" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Comment avez-vous choisi les non-conformités à traiter en priorité ?" clause="ISO 9001:2015 · § 9.1.3 et § 10.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Sur 150 non-conformités, l'étiquetage en compte 60 et les fuites 50. Quelle part du problème font ces deux causes ?" opts={[['A', '40 %', BL], ['B', '73 %', OR], ['C', '80 %', GOLD]]} ok="B" refl="(60 + 50) ÷ 150 ≈ 73 %" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Intro', at: 2.8}, {n: '1', s: '80 / 20', at: o(I1)}, {n: '2', s: 'Exemple', at: o(I2)}, {n: '3', s: 'Classer', at: o(38.87)},
  {n: '4', s: 'Cumuler', at: o(40.99)}, {n: '5', s: 'Prioriser', at: o(I3)}, {n: '6', s: 'À toi', at: o(58.85)},
];
const R102: Ref = ['ISO 9001', 'ISO 9001:2015, § 10.2', 'Non-conformité et action corrective'];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I2) - 0.8, [R102, ['ISO 9001', 'ISO 9001:2015, § 9.1.2', 'Satisfaction du client']], 'Registre des non-conformités et réclamations'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 9.1.3', 'Analyse et évaluation'], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], 'Diagramme de Pareto daté et données sources'],
  [o(I3) + 1.2, OUTRO_AT - 0.2, [['ISO 9001', 'ISO 9001:2015, § 6.1', 'Actions à mettre en œuvre face aux risques et opportunités'], ['ISO 9001', 'ISO 9001:2015, § 10.3', 'Amélioration continue']], "Plan d'actions priorisé et suivi"],
];
/* débuts de scène (temps de la voix) : travelling de caméra et bascule */
const SCENE_A = [0, I1 + 1.15, 10.85, 16.75, 22.3, I2 + 1.15, 38.6, I3 + 1.15, 55.35, 58.85, 65.05, 71.15, X0, X1, X2];
const IMPACT = [4.59, 44.42, X0 + 0.4];
const LEAK = [I1 + 1.15, 10.85, 16.75, I2 + 1.15, 38.6, I3 + 1.15, 58.85, 71.15, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, GOLD], [I2 + 1.15, OR], [I3 + 1.15, GR], [71.15, NV]];
const SLAM: [number, string, string][] = [[4.59, 'ERREUR !', RED], [44.42, '73 %', OR], [56.07, 'PRIORISER', GR], [63.14, 'LES CHIFFRES DÉCIDENT', NV]];
/* bruitages des éléments repris (temps vidéo) */
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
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
  <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: OR}}>OUTIL QUALITÉ</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 430, textAlign: 'center', fontWeight: 700, fontSize: 78, lineHeight: 1.08, color: NV}}>La loi de Pareto</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 530, textAlign: 'center', fontWeight: 700, fontSize: 190, lineHeight: 1, letterSpacing: 2}}><span style={{color: OR}}>80</span><span style={{color: '#C4C9D2'}}>/</span><span style={{color: NV}}>20</span></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 66, color: GR}}>Les chiffres décident</div>
  <div style={{position: 'absolute', left: 540 - 65, top: 830, width: 130, height: 9, borderRadius: 5, background: GR}} />
  <Img src={staticFile('illustrations/pareto-epure/classeur-pareto.svg')} style={{position: 'absolute', left: 540 - 250, top: 900, width: 500, filter: 'drop-shadow(0 20px 30px rgba(20,25,40,0.25))', transform: 'rotate(-4deg)'}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', fontWeight: 700, fontSize: 38, color: '#7E8796'}}>150 NC · <span style={{color: OR}}>2 causes</span> · 73 %</div>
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
const AT_PDCA: [number, number][] = [[0, 2], [o(I1), 0], [o(I2), 2], [o(I3), 3]];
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

export const Pareto8020Epure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook />
    <SPareto /><SRich /><SQual /><SEpuise />
    <SCauses /><SChart />
    <SFocus /><SPrio /><SNext /><SCta /><SBrand />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(4.5), o(5.3)]]} /><Glitch at={[o(4.59)]} />
    <Speed w={[[o(61.9), o(62.6), 630, 800]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-pareto-8020-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
