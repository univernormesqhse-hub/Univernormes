/**
 * « Eau de Javel : les erreurs à ne jamais faire » — capsule de 1 min 17 sur la voix off fournie (31 décembre, 1 min 10),
 * dans le modèle UNIVERSNORMES. Demande : « des éléments de translation, d'écart, de schématique, démonstration, dynamique ».
 * Les produits glissent les uns vers les autres puis sont écartés (cote « ne jamais mélanger »), les schémas se construisent
 * au fil de la voix, la démonstration se fait en volume, et l'audit relève des écarts :
 *   1. accroche : Javel et détartrant glissent vers le seau, croix, écartement ; usages de l'eau de Javel ;
 *   2. explication : jauge de danger qui bascule, équation « Javel + autres produits → réaction dangereuse » ;
 *   3. schéma en volume (35 s) : flacon monté pièce par pièce, erreur 1 (acide → chlore gazeux), erreur 2 (ammoniaque →
 *      chloramines), erreur 3 (transvasement dans une bouteille alimentaire), avec l'équation de chaque erreur en bas ;
 *   4. exigences : instructions du fabricant (étiquette), produits écartés derrière des séparations, vue éclatée verticale
 *      du flacon d'origine puis remontée (bouchon fermé, étiquette replacée) ;
 *   5. méthode : ventilation (air qui circule), précautions, puis les réflexes en cas d'exposition (s'éloigner, ne pas
 *      s'exposer davantage, demander de l'aide) ;
 *   6. terrain : de l'industrie à la maison ;
 *   7. audit : placard ménager contrôlé, écarts numérotés, tampon « écart ».
 * Décor du modèle : couverture, fond blanc, halo de couleur par partie, police Cambria / Caladea, bordure barrière, logo et
 * panneau PDCA, roues de Deming dans les coins, iris de Deming (à plat), ligne de métro, bandeaux de références avec la
 * preuve à garder, sous-titres à mot-clé, fuites de lumière, néon, mots-chocs. Voix d'origine, sans musique.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {Check, cl, Cross, GOLD, GR, INK, lerp, MUTE, NV, o, Obj, Pill, Pop, RED, Ring, Sc, SHADOW, Slide, sp, Title, useS} from './kit';
import {AuditStamp, Bands, Cam, CrtOff, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Ref, Shock, Slam, Station, Vignette} from './old';
import {gasPt, J3, Javel3D, javLabelY, javLocal, javPt, secPt, wallPt} from './Javel3D';

/* ═════════════ temps (voix ; la vidéo = voix + 1,0 s de couverture) ═════════════ */
const OUTRO_AT = o(70.7);
export const EAU_JAVEL_MELANGES_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
/** couleurs des produits */
const JB = '#1F5BD8', AC = '#D9481C', AM = '#0D8A9E', GASF = '#C9DA3E', GAST = '#6F7E10', CHLF = '#C3CEC8';
type P2 = [number, number];

/* ═════════════ petites briques ═════════════ */
const Tag: React.FC<{c: string; fg?: string; fs?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c, fg = '#fff', fs = 24, children, style}) => <div style={{background: c, color: fg, fontWeight: 700, fontSize: fs, letterSpacing: 2, padding: '5px 14px', borderRadius: 10, whiteSpace: 'nowrap', boxShadow: `0 8px 18px ${c}44`, display: 'inline-flex', alignItems: 'center', gap: 10, ...style}}>{children}</div>;
/** flèche qui se trace (SVG plein cadre) */
const Arrow: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dur?: number; out?: number; dash?: boolean}> = ({at, x1, y1, x2, y2, c = GOLD, w = 8, dur = 0.4, out, dash}) => {
  const ts = useS();
  if (ts < at) return null;
  const q = out ? 1 - prog(ts, out, out + 0.3) : 1;
  if (q <= 0) return null;
  const k = prog(ts, at, at + dur, easeOut);
  const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k);
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.6;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible', opacity: q}}>
    <line x1={x1} y1={y1} x2={ex - Math.cos(a) * h * 0.6} y2={ey - Math.sin(a) * h * 0.6} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 2} ${w * 1.6}` : undefined} />
    <polygon points={`${ex},${ey} ${ex - Math.cos(a - 0.5) * h},${ey - Math.sin(a - 0.5) * h} ${ex - Math.cos(a + 0.5) * h},${ey - Math.sin(a + 0.5) * h}`} fill={c} />
  </svg>;
};
/** cote technique (l'écart) : deux traits de rappel, une ligne fléchée aux deux bouts qui s'ouvre depuis le centre, un libellé */
const Cote: React.FC<{at: number; x1: number; x2: number; y: number; c?: string; label?: string; out?: number; fs?: number}> = ({at, x1, x2, y, c = RED, label, out, fs = 26}) => {
  const ts = useS();
  if (ts < at) return null;
  const q = out ? 1 - prog(ts, out, out + 0.3) : 1;
  if (q <= 0) return null;
  const k = prog(ts, at, at + 0.45, easeOut);
  const m = (x1 + x2) / 2, a = lerp(m, x1, k), b = lerp(m, x2, k);
  return <div style={{opacity: q}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      <line x1={x1} y1={y - 34} x2={x1} y2={y + 34} stroke={c} strokeWidth={4} opacity={k} /><line x1={x2} y1={y - 34} x2={x2} y2={y + 34} stroke={c} strokeWidth={4} opacity={k} />
      <line x1={a + 14} y1={y} x2={b - 14} y2={y} stroke={c} strokeWidth={5} strokeDasharray="14 8" />
      <polygon points={`${a},${y} ${a + 22},${y - 11} ${a + 22},${y + 11}`} fill={c} /><polygon points={`${b},${y} ${b - 22},${y - 11} ${b - 22},${y + 11}`} fill={c} />
    </svg>
    {label && <div style={{position: 'absolute', left: m, top: y - 24, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * k})`, opacity: prog(ts, at + 0.2, at + 0.45)}}><Tag c={c} fs={fs}>{label}</Tag></div>}
  </div>;
};
/** étiquette reliée par un trait pointillé à un point du volume (suit la caméra) */
const Callout: React.FC<{at: number; out: number; p: P2; dx: number; dy?: number; c: string; fs?: number; children: React.ReactNode; extra?: React.ReactNode}> = ({at, out, p, dx, dy = 0, c, fs = 24, children, extra}) => {
  const ts = useS();
  if (ts < at || ts > out + 0.3) return null;
  const k = prog(ts, at, at + 0.35, easeOut) * (1 - prog(ts, out, out + 0.3));
  const lk = prog(ts, at, at + 0.4, easeOut);
  const [px, py] = p, tx = px + dx, ty = py + dy;
  return <div style={{opacity: k}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      <line x1={tx} y1={ty} x2={lerp(tx, px, lk)} y2={lerp(ty, py, lk)} stroke={c} strokeWidth={4} strokeDasharray="10 7" />
      <circle cx={px} cy={py} r={9 * lk} fill="#fff" stroke={c} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: tx, top: ty, transform: `translate(${dx < 0 ? '-100%' : '0'}, -50%) scale(${0.8 + 0.2 * k})`, transformOrigin: dx < 0 ? '100% 50%' : '0 50%'}}><Tag c={c} fs={fs}>{children}</Tag></div>
    {extra && <div style={{position: 'absolute', left: tx, top: ty + 30, transform: `translateX(${dx < 0 ? '-100%' : '0'})`, display: 'flex', flexDirection: 'column', alignItems: dx < 0 ? 'flex-end' : 'flex-start'}}>{extra}</div>}
  </div>;
};
/** étiquette verte « critère respecté » qui apparaît sous une étiquette de pièce */
const OkTag: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  if (ts < at) return null;
  return <div style={{marginTop: 8, transform: `scale(${Math.min(1.1, sp(ts, at))})`, transformOrigin: '50% 0'}}><Tag c={GR} fs={24}>{children} ✓</Tag></div>;
};
/** petite coche dans une étiquette */
const Tick: React.FC<{at: number}> = ({at}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.1, sp(ts, at));
  return <span style={{display: 'inline-flex', width: 30, height: 30, borderRadius: 15, background: '#fff', color: GR, fontWeight: 900, fontSize: 24, alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`}}>✓</span>;
};

/* ═════════════ dessins 2D : flacons, seau, nuage de gaz, jauge, personnage ═════════════ */
type BK = 'jav' | 'acid' | 'amm' | 'food' | 'unk';
const BOT: Record<BK, {body: string; edge: string; cap: string; band: string; t1: string; t2: string}> = {
  jav: {body: '#F7F9FC', edge: '#AEBBCB', cap: JB, band: JB, t1: 'EAU DE', t2: 'JAVEL'},
  acid: {body: '#EE7A52', edge: '#A63A1A', cap: '#FFFFFF', band: AC, t1: 'DÉTARTRANT', t2: 'ACIDE'},
  amm: {body: '#CFEAEE', edge: '#5FA9B3', cap: AM, band: AM, t1: 'AMMONIAQUE', t2: 'NETTOYANT'},
  food: {body: 'rgba(214,236,247,0.55)', edge: '#8FB2C6', cap: '#2E9E46', band: '', t1: '', t2: ''},
  unk: {body: '#E9EDF3', edge: '#A9B2C0', cap: '#8A93A3', band: '', t1: '', t2: ''},
};
const BODY = 'M 24 232 Q 14 232 14 220 L 14 94 Q 14 74 32 66 L 46 58 L 46 36 L 74 36 L 74 58 L 88 66 Q 106 74 106 94 L 106 220 Q 106 232 96 232 Z';
const FONT = 'DejaVu Sans, sans-serif';
const Bottle2D: React.FC<{k: BK; h: number; open?: boolean; style?: React.CSSProperties}> = ({k, h, open, style}) => {
  const b = BOT[k];
  return <svg width={h / 2} height={h} viewBox="0 0 120 240" style={{overflow: 'visible', display: 'block', ...style}}>
    <defs><linearGradient id="b2sh" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.10" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.25" /><stop offset="1" stopColor="#000" stopOpacity="0.16" /></linearGradient></defs>
    <ellipse cx={60} cy={235} rx={48} ry={6} fill="rgba(20,30,50,0.16)" />
    <path d={BODY} fill={b.body} stroke={b.edge} strokeWidth={3} />
    {k === 'food' && <path d="M 16.5 128 L 103.5 128 L 103.5 220 Q 103.5 230 96 230 L 24 230 Q 16.5 230 16.5 220 Z" fill="#E3EA86" opacity={0.9} />}
    {b.band && <g>
      <rect x={14} y={104} width={92} height={100} fill="#fff" />
      <rect x={14} y={104} width={92} height={40} fill={b.band} />
      <text x={60} y={k === 'jav' ? 121 : 129} textAnchor="middle" fontWeight={900} fontSize={k === 'jav' ? 15 : 12.5} fill="#fff" fontFamily={FONT}>{b.t1}</text>
      {k === 'jav' && <text x={60} y={140} textAnchor="middle" fontWeight={900} fontSize={19} fill="#fff" fontFamily={FONT}>{b.t2}</text>}
      {k !== 'jav' && <text x={60} y={162} textAnchor="middle" fontWeight={900} fontSize={12} fill={b.band} fontFamily={FONT}>{b.t2}</text>}
      <g transform={`translate(60 ${k === 'jav' ? 174 : 186})`}><rect x={-12} y={-12} width={24} height={24} transform="rotate(45)" fill="#fff" stroke="#E2001A" strokeWidth={3} /><text y={6} textAnchor="middle" fontWeight={900} fontSize={15} fill="#111" fontFamily={FONT}>!</text></g>
    </g>}
    {k === 'unk' && <text x={60} y={192} textAnchor="middle" fontWeight={900} fontSize={72} fill="#A9B2C0" fontFamily={FONT}>?</text>}
    <path d={BODY} fill="url(#b2sh)" />
    <rect x={22} y={82} width={9} height={128} rx={4.5} fill="#fff" opacity={0.4} />
    {!open && <g><rect x={41} y={12} width={38} height={26} rx={5} fill={b.cap} stroke="rgba(0,0,0,0.28)" strokeWidth={2} />{[48, 56, 64, 72].map((x) => <line key={x} x1={x} y1={15} x2={x} y2={35} stroke="rgba(0,0,0,0.2)" strokeWidth={2} />)}</g>}
  </svg>;
};
const Bucket2D: React.FC<{w: number; fill?: number}> = ({w, fill = 0}) => <svg width={w} height={w * 0.9} viewBox="0 0 100 90" style={{display: 'block', overflow: 'visible'}}>
  <path d="M 14 22 Q 50 -14 86 22" fill="none" stroke="#7A8A9A" strokeWidth={3} />
  <path d="M 8 22 L 92 22 L 82 86 L 18 86 Z" fill="#5B7FA6" stroke="#3E5F84" strokeWidth={3} strokeLinejoin="round" />
  {fill > 0 && <ellipse cx={50} cy={24 + (1 - fill) * 30} rx={41 - (1 - fill) * 4} ry={5} fill="#E3EA86" />}
  <ellipse cx={50} cy={22} rx={42} ry={6} fill="none" stroke="#3E5F84" strokeWidth={3} />
  <rect x={20} y={32} width={6} height={46} rx={3} fill="#fff" opacity={0.25} />
</svg>;
/** nuage de gaz qui gonfle et ondule, avec une tête de mort */
const Cloud2D: React.FC<{w: number; c?: string; at: number; skull?: boolean; t?: number}> = ({w, c = GASF, at, skull = true, t}) => {
  const s = useS();
  const ts = t ?? s;
  const k = t !== undefined ? 1 : Math.min(1.05, sp(ts, at, 5, 8));
  const puffs: [number, number, number][] = [[30, 52, 18], [50, 46, 24], [70, 52, 18], [40, 32, 16], [62, 30, 17], [50, 20, 13]];
  return <svg width={w} height={w * 0.8} viewBox="0 0 100 80" style={{overflow: 'visible', display: 'block'}}>
    {puffs.map(([x, y, r], i) => <circle key={i} cx={x + Math.sin(ts * 1.6 + i) * 2.2} cy={y + Math.cos(ts * 1.3 + i) * 1.6} r={r * k} fill={c} opacity={0.8} />)}
    {skull && <g transform={`translate(50 42) scale(${0.95 * k})`}><circle r={11} fill="#fff" /><rect x={-7} y={6} width={14} height={8} rx={2} fill="#fff" /><circle cx={-4.2} cy={-1} r={3.2} fill="#333" /><circle cx={4.2} cy={-1} r={3.2} fill="#333" /><path d="M 0 3 L -1.6 6.2 L 1.6 6.2 Z" fill="#333" /><line x1={-3} y1={9} x2={-3} y2={14} stroke="#333" strokeWidth={1} /><line x1={0} y1={9} x2={0} y2={14} stroke="#333" strokeWidth={1} /><line x1={3} y1={9} x2={3} y2={14} stroke="#333" strokeWidth={1} /></g>}
  </svg>;
};
/** jauge de danger : l'aiguille passe de « faible » à « extrême » */
const Gauge: React.FC<{cx: number; cy: number; r: number; at: number; a: number; b: number}> = ({cx, cy, r, at, a, b}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.6, easeOut);
  const sw = prog(ts, a, b, easeInOut);
  const ang = lerp(158, 20, sw) + (ts > b ? Math.sin(ts * 38) * 2.5 : Math.sin(ts * 4) * 3 * (1 - sw));
  const pt = (d: number, rr: number): P2 => [cx + Math.cos(d * Math.PI / 180) * rr, cy - Math.sin(d * Math.PI / 180) * rr];
  const arc = (a0: number, a1: number) => { const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r); return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const L = Math.PI * r / 3;
  const red = prog(ts, b - 0.1, b + 0.3);
  const [nx, ny] = pt(ang, r - 40);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <defs><radialGradient id="gzr" cx={cx} cy={cy} r={r * 1.4} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={RED} stopOpacity={0.22} /><stop offset="1" stopColor={RED} stopOpacity={0} /></radialGradient></defs>
    {red > 0 && <circle cx={cx} cy={cy} r={r * 1.4} fill="url(#gzr)" opacity={red * (0.75 + 0.25 * Math.sin(ts * 9))} />}
    {[[180, 120, GR], [120, 60, GOLD], [60, 0, RED]].map(([a0, a1, c], i) => <path key={i} d={arc(a0 as number, a1 as number)} fill="none" stroke={c as string} strokeWidth={48} strokeDasharray={`${L * cl(k * 3 - i)} 9999`} />)}
    {Array.from({length: 13}, (_, i) => { const d = 180 - i * 15; const [x0, y0] = pt(d, r - 38), [x1, y1] = pt(d, r - (i % 3 === 0 ? 62 : 50)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={INK} strokeWidth={i % 3 === 0 ? 5 : 3} opacity={k} />; })}
    <text x={pt(180, r)[0]} y={cy + 56} textAnchor="middle" fontWeight={700} fontSize={28} fill={GR} opacity={k} fontFamily={SERIF}>FAIBLE</text>
    <text x={pt(0, r)[0]} y={cy + 56} textAnchor="middle" fontWeight={900} fontSize={30} fill={RED} opacity={k} fontFamily={SERIF}>EXTRÊME</text>
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={INK} strokeWidth={12} strokeLinecap="round" opacity={k} />
    <circle cx={cx} cy={cy} r={28} fill={INK} opacity={k} /><circle cx={cx} cy={cy} r={10} fill="#fff" opacity={k} />
    <text x={cx} y={cy + 76} textAnchor="middle" fontWeight={700} fontSize={26} letterSpacing={5} fill={MUTE} opacity={k} fontFamily={SERIF}>NIVEAU DE DANGER</text>
  </svg>;
};
/** personnage schématique ; walk = phase de marche (jambes qui alternent) */
const Person2D: React.FC<{h: number; c?: string; walk?: number}> = ({h, c = NV, walk = 0}) => {
  const a = Math.sin(walk * Math.PI * 2) * 22;
  return <svg width={h * 0.5} height={h} viewBox="0 0 50 100" style={{display: 'block', overflow: 'visible'}}>
    <ellipse cx={25} cy={98} rx={16} ry={3} fill="rgba(20,30,50,0.18)" />
    <g transform={`rotate(${a} 18 60)`}><rect x={13} y={58} width={10} height={38} rx={4} fill="#2B3A55" /></g>
    <g transform={`rotate(${-a} 32 60)`}><rect x={27} y={58} width={10} height={38} rx={4} fill="#2B3A55" /></g>
    <g transform={`rotate(${-a * 0.8} 8 32)`}><rect x={4} y={30} width={8} height={30} rx={4} fill={c} /></g>
    <g transform={`rotate(${a * 0.8} 42 32)`}><rect x={38} y={30} width={8} height={30} rx={4} fill={c} /></g>
    <path d="M 11 30 Q 25 22 39 30 L 40 62 L 10 62 Z" fill={c} />
    <rect x={14} y={40} width={22} height={5} fill="#F2C200" />
    <circle cx={25} cy={14} r={9.5} fill="#7A4B2A" />
  </svg>;
};
/** carte d'équation (icône dessinée + libellé) */
const EqTile: React.FC<{at: number; x: number; y: number; w: number; h: number; l: string; sub?: string; c: string; subAt?: number; children: React.ReactNode; dx?: number}> = ({at, x, y, w, h, l, sub, c, subAt, children, dx = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.05, sp(ts, at));
  const sk = sub ? prog(ts, subAt ?? at, (subAt ?? at) + 0.3) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderBottom: `7px solid ${c}`, boxSizing: 'border-box', padding: '10px 8px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', opacity: cl(prog(ts, at, at + 0.2)), transform: `translateX(${(1 - cl(k)) * dx}px) scale(${0.6 + 0.4 * k})`}}>
    <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>{children}</div>
    <div style={{fontWeight: 800, fontSize: 25, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div>
    {sub && <div style={{fontStyle: 'italic', fontSize: 21, color: c, opacity: sk, marginTop: 2}}>{sub}</div>}
  </div>;
};
/** opérateur d'équation (+, =, ≠) */
const Op: React.FC<{at: number; x: number; y: number; s: string; c?: string; fs?: number}> = ({at, x, y, s, c = NV, fs = 76}) => <Pop at={at} x={x} y={y} from={0.3}><div style={{width: 60, textAlign: 'center', fontWeight: 900, fontSize: fs, color: c, lineHeight: 1, transform: 'translate(-50%, -50%)'}}>{s}</div></Pop>;

/* ═════════════ 1 — accroche : deux produits qui se rapprochent… et qu'on écarte ═════════════ */
const SHook: React.FC = () => {
  const ts = useS();
  const inK = prog(ts, 0.2, 1.0, easeOut);
  const tiltK = prog(ts, 0.8, 1.22, easeInOut) * (1 - prog(ts, 1.28, 1.5, easeOut));
  const apart = prog(ts, 1.32, 1.78, easeOut);
  const outA = prog(ts, 3.0, 3.5, easeIn);
  const grow = prog(ts, 3.25, 3.95, easeInOut);
  const t1 = 1 - prog(ts, 3.15, 3.4);
  const fade = 1 - prog(ts, 3.0, 3.3);
  const H0 = 470, FLOOR = 1230;
  const jh = lerp(H0, 560, grow);
  const jx = lerp(lerp(-260, 330, inK) - 150 * apart, 250, grow), ax = lerp(1340, 750, inK) + 150 * apart + 700 * outA;
  const lift = 130 * tiltK;
  const shakeJ = ts > 1.28 && ts < 1.6 ? Math.sin(ts * 90) * 6 : 0;
  return <Sc a={-1} b={8.2}>
    <div style={{opacity: t1}}><Title at={0.12} y={262} kicker="ATTENTION" kc={RED} text="Ne faites jamais cette erreur" hl={{erreur: RED}} fs={60} /></div>
    {ts > 3.3 && <Title at={3.55} y={262} kicker="L'EAU DE JAVEL" kc={JB} text="Un produit pour désinfecter et nettoyer" hl={{désinfecter: JB, nettoyer: JB}} fs={52} />}
    {/* le seau */}
    {ts > 0.1 && fade > 0 && <div style={{position: 'absolute', left: 540 - 160, top: FLOOR - 288, opacity: fade * prog(ts, 0.1, 0.4), transform: `scale(${0.85 + 0.15 * prog(ts, 0.1, 0.5)})`, transformOrigin: '50% 100%'}}><Bucket2D w={320} /></div>}
    {/* les deux flacons glissent vers le seau, s'inclinent, puis sont écartés */}
    <div style={{position: 'absolute', left: jx - jh / 4 + shakeJ, top: FLOOR - jh - lift, transform: `rotate(${38 * tiltK}deg)`, transformOrigin: '50% 70%'}}><Bottle2D k="jav" h={jh} /></div>
    {outA < 1 && <div style={{position: 'absolute', left: ax - H0 / 4 - shakeJ, top: FLOOR - H0 - lift, transform: `rotate(${-38 * tiltK}deg)`, transformOrigin: '50% 70%'}}><Bottle2D k="acid" h={H0} /></div>}
    {/* la croix et la cote « ne jamais mélanger » */}
    {fade > 0 && <div style={{opacity: fade}}>
      {ts > 1.22 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><circle cx={540} cy={FLOOR - 160} r={190 * Math.min(1.08, sp(ts, 1.22))} fill="none" stroke={RED} strokeWidth={14} opacity={0.9} /><line x1={540 - 134} y1={FLOOR - 294} x2={540 + 134} y2={FLOOR - 26} stroke={RED} strokeWidth={14} strokeLinecap="round" opacity={prog(ts, 1.3, 1.45)} /></svg>}
      <Cross at={1.28} x={540} y={FLOOR - 540} r={70} />
      <Cote at={1.75} x1={jx + 130} x2={ax - 130} y={FLOOR + 64} label="NE JAMAIS MÉLANGER" fs={28} />
    </div>}
    {ts > 1.95 && fade > 0 && <div style={{position: 'absolute', left: jx, top: FLOOR - H0 - 70, transform: 'translateX(-50%)', opacity: prog(ts, 1.95, 2.2) * fade}}><Tag c={JB} fs={26}>EAU DE JAVEL</Tag></div>}
    <Ring at={2.0} cx={180} cy={FLOOR - 230} r={200} c={JB} dur={0.9} />
    {/* usages : la désinfection et le nettoyage */}
    <Pop at={4.2} x={250 - 190} y={FLOOR + 30} from={0.6}><Pill bg="#fff" fg={JB} fs={30} line={JB}>Hypochlorite de sodium</Pill></Pop>
    <Arrow at={5.3} x1={405} y1={820} x2={510} y2={740} c={JB} w={7} />
    <Arrow at={6.7} x1={405} y1={1000} x2={510} y2={1010} c={JB} w={7} />
    <Slide at={5.3} x={520} y={620} dx={220}><div style={{width: 500, height: 230, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${JB}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box', position: 'relative'}}>
      <div style={{position: 'relative', width: 150, height: 150}}><Obj n="microbe" size={150} />{ts > 5.7 && <div style={{position: 'absolute', left: 4, top: 70, width: 142 * prog(ts, 5.7, 5.95), height: 12, borderRadius: 6, background: RED, transform: 'rotate(-35deg)', transformOrigin: '0 50%'}} />}</div>
      <div style={{flex: 1, fontWeight: 900, fontSize: 40, color: INK}}>Désinfection</div>
      <div style={{position: 'absolute', right: 18, top: 18, width: 56, height: 56}}><Check at={5.9} x={28} y={28} r={26} c={GR} /></div>
    </div></Slide>
    <Slide at={6.7} x={520} y={880} dx={220}><div style={{width: 500, height: 230, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${JB}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box', position: 'relative'}}>
      <Obj n="chariot-nettoyage" size={170} />
      <div style={{flex: 1, fontWeight: 900, fontSize: 40, color: INK}}>Nettoyage</div>
      <div style={{position: 'absolute', right: 18, top: 18, width: 56, height: 56}}><Check at={7.3} x={28} y={28} r={26} c={GR} /></div>
    </div></Slide>
  </Sc>;
};

/* ═════════════ 2 — explication : extrêmement dangereuse, une fois mélangée ═════════════ */
const SExplication: React.FC = () => {
  const ts = useS();
  const drop = (at: number) => { const k = prog(ts, at, at + 0.35, easeOut); return {opacity: cl(k * 2), transform: `translateY(${(1 - k) * -220}px)`}; };
  return <Sc a={8.3} b={13.25}>
    <Title at={8.6} y={262} kicker="MAIS SAVEZ-VOUS…" kc={RED} text="…qu'elle peut devenir extrêmement dangereuse ?" hl={{extrêmement: RED, dangereuse: RED}} fs={50} />
    <Gauge cx={540} cy={850} r={290} at={8.9} a={9.78} b={10.52} />
    {ts > 10.5 && <div style={{position: 'absolute', left: 540 + 150, top: 470, opacity: prog(ts, 10.5, 10.75), transform: `scale(${Math.min(1.1, sp(ts, 10.5))})`}}><Tag c={RED} fs={30}>⚠ DANGER</Tag></div>}
    {/* l'équation du mélange */}
    {ts > 11.1 && <div style={{position: 'absolute', left: 40, top: 990, width: 1000, height: 380, borderRadius: 30, background: 'rgba(255,255,255,0.97)', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, opacity: prog(ts, 11.1, 11.4), transform: `translateY(${(1 - prog(ts, 11.1, 11.5)) * 60}px)`}}>
      <div style={{position: 'absolute', left: 30, top: 14, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: MUTE}}>LORSQU'ELLE EST MÉLANGÉE…</div>
    </div>}
    <EqTile at={11.28} x={70} y={1050} w={210} h={300} l="Eau de Javel" c={JB} dx={-200}><Bottle2D k="jav" h={190} /></EqTile>
    <Op at={11.74} x={320} y={1190} s="+" />
    {ts > 12.2 && <div style={{position: 'absolute', left: 360, top: 1050, width: 290, height: 300, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderBottom: `7px solid ${MUTE}`, opacity: prog(ts, 12.2, 12.35)}}>
      <div style={{position: 'absolute', left: 14, top: 40, display: 'flex', gap: 8}}>{[12.24, 12.36, 12.48].map((a, i) => <div key={i} style={drop(a)}><Bottle2D k="unk" h={170} /></div>)}</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center', fontWeight: 800, fontSize: 25, color: INK}}>Autres produits</div>
    </div>}
    <Arrow at={12.6} x1={665} y1={1195} x2={740} y2={1195} c={RED} w={8} dur={0.25} />
    <EqTile at={12.7} x={755} y={1050} w={255} h={300} l="Réaction dangereuse" c={RED}><Cloud2D w={210} at={12.7} /></EqTile>
  </Sc>;
};

/* ═════════════ 3 — schéma en volume : les trois erreurs ═════════════ */
const PY = 1046, PH = 336;
const Panel: React.FC<{a: number; b: number; c: string; kicker: string; children: React.ReactNode}> = ({a, b, c, kicker, children}) => {
  const ts = useS();
  if (ts < a || ts > b + 0.35) return null;
  const k = prog(ts, a, a + 0.4, easeOut), q = 1 - prog(ts, b, b + 0.35);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: k * q, transform: `translateY(${(1 - k) * 60}px)`}}>
    <div style={{position: 'absolute', left: 40, top: PY, width: 1000, height: PH, borderRadius: 30, background: 'rgba(255,255,255,0.97)', boxShadow: SHADOW, borderTop: `10px solid ${c}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 30, top: 12, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: MUTE}}>{kicker}</div>
    </div>
    {children}
  </div>;
};
const TY = PY + 52, TH = PH - 66;
/** équation d'une erreur : Javel + produit → gaz */
const ErrEq: React.FC<{a: number; b: number; k: 'acid' | 'amm'; prodAt: number; arrowAt: number; gasAt: number; badAt: number; prod: string; sub?: string; subAt?: number; gas: string; gsub: string; bad: string; gc: string}> = ({a, b, k, prodAt, arrowAt, gasAt, badAt, prod, sub, subAt, gas, gsub, bad, gc}) => {
  const ts = useS();
  return <Panel a={a} b={b} c={k === 'acid' ? AC : AM} kicker="L'ÉQUATION DE L'ERREUR">
    <EqTile at={a + 0.1} x={70} y={TY} w={190} h={TH} l="Eau de Javel" c={JB}><Bottle2D k="jav" h={160} /></EqTile>
    <Op at={a + 0.3} x={300} y={TY + TH / 2 - 14} s="+" />
    <EqTile at={prodAt} x={340} y={TY} w={200} h={TH} l={prod} sub={sub} subAt={subAt} c={k === 'acid' ? AC : AM} dx={200}><Bottle2D k={k} h={150} /></EqTile>
    <Arrow at={arrowAt} x1={555} y1={TY + TH / 2 - 14} x2={640} y2={TY + TH / 2 - 14} c={RED} w={8} dur={0.3} />
    <EqTile at={gasAt} x={655} y={TY} w={355} h={TH} l={gas} sub={gsub} subAt={gasAt + 0.2} c={gc}><Cloud2D w={170} at={gasAt} c={k === 'acid' ? GASF : CHLF} /></EqTile>
    {ts > badAt && <div style={{position: 'absolute', left: 1000, top: TY - 18, transform: `translateX(-100%) rotate(6deg) scale(${Math.min(1.1, sp(ts, badAt))})`, transformOrigin: '100% 0'}}><Tag c={RED} fs={26}>☠ {bad}</Tag></div>}
  </Panel>;
};
const S3D: React.FC = () => {
  const ts = useS();
  if (ts < J3.start - 0.1 || ts > J3.end + 0.5) return null;
  const vis = (a: number, b: number) => ts >= a - 0.25 && ts < b + 0.35;
  const fo = (a: number, b: number) => prog(ts, a - 0.25, a + 0.1) * (1 - prog(ts, b, b + 0.35));
  const T = (a: number, b: number, node: React.ReactNode) => vis(a, b) ? <div style={{opacity: fo(a, b)}}>{node}</div> : null;
  const exK = prog(ts, J3.exp1 - 0.1, J3.exp1 + 0.3);
  return <Sc a={J3.start - 0.05} b={J3.end}>
    <Javel3D ts={ts} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 450, background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.86) 55%, rgba(255,255,255,0) 100%)'}} />
    {/* titres */}
    {T(13.52, 22.6, <Title at={13.52} y={262} kicker="1re ERREUR" kc={RED} text="Javel + produit acide" hl={{acide: AC}} fs={58} />)}
    {T(22.86, 29.75, <Title at={22.86} y={262} kicker="2e ERREUR" kc={RED} text="Javel + ammoniaque" hl={{ammoniaque: AM}} fs={58} />)}
    {T(29.98, 34.5, <Title at={29.98} y={262} kicker="3e ERREUR" kc={RED} text="Transvaser sans identifier" hl={{identifier: RED}} fs={56} />)}
    {T(35.25, 37.2, <Title at={35.25} y={262} kicker="ALORS…" kc={GR} text="Quelles sont les bonnes pratiques ?" hl={{bonnes: GR}} fs={52} />)}
    {T(37.4, 40.65, <Title at={37.4} y={262} kicker="BONNE PRATIQUE 1" kc={GR} text="Suivre les instructions du fabricant" hl={{fabricant: GR}} fs={50} />)}
    {T(40.8, 43.3, <Title at={40.8} y={262} kicker="BONNE PRATIQUE 2" kc={GR} text="Ne jamais mélanger les produits" hl={{jamais: RED}} fs={52} />)}
    {T(43.38, J3.end, <Title at={43.38} y={262} kicker="BONNE PRATIQUE 3" kc={GR} text="D'origine, fermé, identifié" hl={{origine: GR, fermé: GR, identifié: GR}} fs={56} />)}
    {/* montage du flacon */}
    <Callout at={14.1} out={16.6} p={javLocal(ts, 0.45)} dx={200} c={NV}>FLACON</Callout>
    <Callout at={14.85} out={16.6} p={javPt(ts, 'label')} dx={200} c={JB}>ÉTIQUETTE D'ORIGINE</Callout>
    <Callout at={15.45} out={16.6} p={javPt(ts, 'cap')} dx={200} dy={10} c={NV}>BOUCHON</Callout>
    {/* erreur 1 : l'acide, le chlore gazeux */}
    <Callout at={16.65} out={19.0} p={javLocal(ts, 2.95)} dx={70} dy={-40} c={JB} fs={22}>EAU DE JAVEL</Callout>
    <Callout at={17.04} out={19.0} p={secPt(ts, 'acid', 3.0)} dx={-70} dy={-40} c={AC} fs={22}>PRODUIT ACIDE</Callout>
    <Callout at={20.28} out={22.6} p={gasPt(ts, 1.9)} dx={170} dy={-10} c={GAST}>CHLORE GAZEUX</Callout>
    {ts > 21.62 && ts < 22.9 && (() => { const [x, y] = gasPt(ts, 1.9); return <div style={{position: 'absolute', left: x + 170, top: y + 40, opacity: prog(ts, 21.62, 21.8) * (1 - prog(ts, 22.6, 22.9)), transform: `scale(${Math.min(1.1, sp(ts, 21.62))})`, transformOrigin: '0 0'}}><Tag c={RED} fs={26}>☠ GAZ TOXIQUE</Tag></div>; })()}
    <ErrEq a={16.0} b={22.6} k="acid" prodAt={17.04} arrowAt={19.68} gasAt={20.28} badAt={21.62} prod="Produit acide" sub="ex. : détartrant" subAt={18.36} gas="Chlore gazeux" gsub="Cl₂" bad="TOXIQUE" gc={GAST} />
    {/* erreur 2 : l'ammoniaque, les chloramines */}
    <Callout at={25.3} out={26.0} p={secPt(ts, 'amm', 2.75)} dx={-70} dy={-40} c={AM} fs={22}>AMMONIAQUE</Callout>
    <Callout at={27.82} out={29.75} p={gasPt(ts, 1.9)} dx={-170} dy={-10} c="#55615B">GAZ CHLORAMINÉS</Callout>
    {ts > 28.62 && ts < 30.0 && (() => { const [x, y] = gasPt(ts, 1.9); return <div style={{position: 'absolute', left: x - 170, top: y + 40, opacity: prog(ts, 28.62, 28.8) * (1 - prog(ts, 29.75, 30.0)), transform: `translateX(-100%) scale(${Math.min(1.1, sp(ts, 28.62))})`, transformOrigin: '100% 0'}}><Tag c={RED} fs={26}>☠ DANGEREUX</Tag></div>; })()}
    <ErrEq a={24.2} b={29.75} k="amm" prodAt={25.3} arrowAt={27.1} gasAt={27.82} badAt={28.62} prod="Ammoniaque" gas="Gaz chloraminés" gsub="chloramines" bad="DANGEREUX" gc="#55615B" />
    {/* erreur 3 : la bouteille alimentaire, sans identification */}
    <Callout at={32.46} out={34.6} p={secPt(ts, 'food', 0.8)} dx={-150} dy={90} c={GR} fs={22}>BOUTEILLE ALIMENTAIRE</Callout>
    {ts > 33.8 && ts < 34.9 && (() => { const [x, y] = secPt(ts, 'food', 1.2); const q = 1 - prog(ts, 34.6, 34.9); return <div style={{opacity: q}}>
      <div style={{position: 'absolute', left: x - 150, top: y + 190, transform: `translate(-100%, -50%) scale(${Math.min(1.1, sp(ts, 33.8))})`, transformOrigin: '100% 50%'}}><Tag c={RED} fs={24}>SANS IDENTIFICATION</Tag></div>
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: x - 40 + i * 40, top: y - 260 - ((ts - 33.8 + i * 0.3) % 1.2) * 80, fontWeight: 900, fontSize: 64, color: RED, opacity: prog(ts, 33.8 + i * 0.12, 34.0 + i * 0.12)}}>?</div>)}
      <Cross at={33.8} x={x} y={y + 20} r={52} />
    </div>; })()}
    <Panel a={30.3} b={34.6} c={RED} kicker="L'ÉQUATION DE L'ERREUR">
      <EqTile at={30.4} x={70} y={TY} w={190} h={TH} l="Eau de Javel" c={JB}><Bottle2D k="jav" h={160} /></EqTile>
      <Arrow at={30.86} x1={272} y1={TY + TH / 2 - 14} x2={350} y2={TY + TH / 2 - 14} c={RED} w={8} dur={0.3} />
      {ts > 30.9 && <div style={{position: 'absolute', left: 262, top: TY + TH / 2 + 14, width: 100, textAlign: 'center', fontStyle: 'italic', fontSize: 21, color: RED, opacity: prog(ts, 30.9, 31.2)}}>transvasée</div>}
      <EqTile at={32.46} x={365} y={TY} w={210} h={TH} l="Bouteille alimentaire" c={GR} dx={200}><Bottle2D k="food" h={150} /></EqTile>
      <Op at={33.48} x={612} y={TY + TH / 2 - 14} s="=" c={RED} />
      <EqTile at={33.8} x={655} y={TY} w={355} h={TH} l="Sans identification" sub="risque de confusion" subAt={34.1} c={RED}><div style={{fontWeight: 900, fontSize: 130, color: RED, lineHeight: 1}}>?</div></EqTile>
    </Panel>
    {/* bonne pratique 1 : l'étiquette, les instructions du fabricant */}
    {ts > 39.6 && ts < 40.9 && (() => { const [cx, cy] = javLocal(ts, 0.93); const k = prog(ts, 39.6, 39.95, easeOut) * (1 - prog(ts, 40.55, 40.85)); return <div style={{opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><rect x={cx - 240} y={cy - 72} width={480} height={144} rx={20} fill={`${RED}14`} stroke={RED} strokeWidth={6} strokeDasharray={`${1250 * k} 9999`} /></svg>
      <div style={{position: 'absolute', left: cx, top: cy - 112, transform: `translate(-50%, -50%) scale(${Math.min(1.1, sp(ts, 39.6))})`}}><Tag c={RED} fs={24}>MENTIONS DE DANGER</Tag></div>
    </div>; })()}
    <Panel a={38.0} b={40.6} c={GR} kicker="LES INSTRUCTIONS DU FABRICANT">
      <Pop at={38.1} x={70} y={TY} from={0.7}><div style={{width: 380, height: TH, borderRadius: 20, overflow: 'hidden', boxShadow: SHADOW, border: '5px solid #fff'}}><Img src={staticFile('sgh-gen/lecture-etiquette.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '60% 50%'}} /></div></Pop>
      {([["Lire l'étiquette avant usage", 38.64], ['Respecter le mode d\'emploi', 39.6], ['Consulter la FDS du produit', 40.2]] as [string, number][]).map(([l, at], i) => <Slide key={l} at={at} x={480} y={TY + 6 + i * 88} dx={160}><div style={{width: 500, height: 76, borderRadius: 18, background: '#F4F8F5', display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box', borderLeft: `8px solid ${GR}`}}>
        <div style={{flex: 1, fontWeight: 800, fontSize: 27, color: INK}}>{l}</div><div style={{position: 'relative', width: 48, height: 48}}><Check at={at + 0.25} x={24} y={24} r={22} /></div>
      </div></Slide>)}
    </Panel>
    {/* bonne pratique 2 : les produits écartés */}
    {[-1, 1].map((s) => { if (ts < 42.0 || ts > 43.5) return null; const [x, y] = wallPt(ts, s as -1 | 1); return <div key={s} style={{position: 'absolute', left: x, top: y - 50, transform: `translate(-50%, -50%) scale(${Math.min(1.1, sp(ts, 42.0 + (s + 1) * 0.06))})`, opacity: 1 - prog(ts, 43.2, 43.5), width: 74, height: 74, borderRadius: 37, background: RED, color: '#fff', fontWeight: 900, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 18px ${RED}66`, border: '4px solid #fff'}}>≠</div>; })}
    <Panel a={41.0} b={43.3} c={RED} kicker="MENTION DE DANGER SUR L'ÉTIQUETTE">
      <div style={{position: 'absolute', left: 70, top: TY + 20, display: 'flex', alignItems: 'flex-end', gap: 0}}>
        {(['jav', 'acid', 'amm'] as BK[]).map((k, i) => <React.Fragment key={k}>{i > 0 && <div style={{width: 20 + 34 * prog(ts, 41.66, 42.1), textAlign: 'center', fontWeight: 900, fontSize: 44, color: RED, alignSelf: 'center', opacity: prog(ts, 41.66, 41.9)}}>≠</div>}<Bottle2D k={k} h={190} /></React.Fragment>)}
      </div>
      <Slide at={41.3} x={430} y={TY + 4} dx={160}><div style={{width: 560, height: TH - 10, borderRadius: 20, background: '#FFF4F2', border: `4px solid ${RED}`, boxSizing: 'border-box', padding: '12px 18px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><span style={{background: RED, color: '#fff', fontWeight: 900, fontSize: 24, padding: '2px 12px', borderRadius: 8, letterSpacing: 2}}>EUH206</span><span style={{fontWeight: 700, fontSize: 20, color: MUTE}}>Règlement CLP, annexe II</span></div>
        <div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 26, color: INK, marginTop: 10, lineHeight: 1.2}}>« Attention ! Ne pas utiliser en combinaison avec d'autres produits. Peut libérer des gaz dangereux (chlore). »</div>
      </div></Slide>
    </Panel>
    {/* bonne pratique 3 : vue éclatée, puis remontée */}
    {exK > 0 && <div style={{opacity: exK}}>
      <Callout at={J3.exp1} out={J3.end - 0.2} p={javPt(ts, 'cap')} dx={170} dy={-10} c={NV} fs={22} extra={<OkTag at={46.28}>FERMÉ</OkTag>}>BOUCHON</Callout>
      <Callout at={J3.exp1 + 0.12} out={J3.end - 0.2} p={javLocal(ts, javLabelY(ts), -0.78)} dx={-60} dy={-10} c={JB} fs={20} extra={<OkTag at={46.98}>IDENTIFIÉ</OkTag>}>ÉTIQUETTE D'ORIGINE</Callout>
      <Callout at={J3.exp1 + 0.24} out={J3.end - 0.2} p={javLocal(ts, 0.9, 0.7)} dx={90} dy={20} c={GR} fs={20}>FLACON D'ORIGINE <Tick at={J3.exp1 + 0.5} /></Callout>
    </div>}
  </Sc>;
};

/* ═════════════ 4 — méthode : ventiler, se protéger ═════════════ */
const AIR = '#3D9BE0';
const SVentilation: React.FC = () => {
  const ts = useS();
  const op = prog(ts, 48.9, 49.5, easeInOut);
  const flow = prog(ts, 49.1, 49.6);
  const RX = 60, RY = 440, RW = 960, RH = 560;
  const vap = 1 - prog(ts, 49.4, 50.6);
  return <Sc a={47.9} b={52.2}>
    <Title at={48.0} y={262} kicker="BONNE PRATIQUE 4" kc={GR} text="Ventilation et précautions" hl={{Ventilation: GR, précautions: GR}} fs={56} />
    <Pop at={48.05} x={RX} y={RY} from={0.85} origin="50% 0%"><svg width={RW} height={RH} viewBox={`0 0 ${RW} ${RH}`} style={{display: 'block', overflow: 'visible'}}>
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CC8F2" /><stop offset="1" stopColor="#DDF0FC" /></linearGradient></defs>
      <rect x={0} y={0} width={RW} height={RH} rx={28} fill="#F4F7FB" stroke="#C9D3E0" strokeWidth={4} />
      <rect x={0} y={RH - 70} width={RW} height={70} rx={0} fill="#E4E9F0" /><line x1={0} y1={RH - 70} x2={RW} y2={RH - 70} stroke="#C9D3E0" strokeWidth={3} />
      {/* fenêtre qui s'ouvre */}
      <rect x={40} y={90} width={190} height={250} fill="url(#sky)" stroke="#8A99AD" strokeWidth={6} />
      <circle cx={180} cy={140} r={22} fill="#FFD84D" opacity={0.9} />
      <g transform={`translate(43 93) scale(${1 - 0.78 * op} 1)`}><rect x={0} y={0} width={92} height={244} fill="rgba(200,228,248,0.55)" stroke="#8A99AD" strokeWidth={5} /><rect x={78} y={110} width={8} height={30} rx={3} fill="#8A99AD" /></g>
      <g transform={`translate(227 93) scale(${-(1 - 0.78 * op)} 1)`}><rect x={0} y={0} width={92} height={244} fill="rgba(200,228,248,0.55)" stroke="#8A99AD" strokeWidth={5} /></g>
      {/* bouche d'extraction */}
      <rect x={760} y={40} width={150} height={74} rx={10} fill="#DCE3EC" stroke="#8A99AD" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={772} y1={54 + i * 15} x2={898} y2={54 + i * 15} stroke="#8A99AD" strokeWidth={4} />)}
      {/* table et flacon */}
      <rect x={430} y={360} width={330} height={18} rx={6} fill="#B98B5E" /><rect x={450} y={378} width={14} height={112} fill="#A27650" /><rect x={726} y={378} width={14} height={112} fill="#A27650" />
      {/* l'air qui circule : de la fenêtre vers l'extraction */}
      {flow > 0 && [0, 1, 2].map((i) => { const y0 = 150 + i * 60; const d = `M 240 ${y0} C 420 ${y0 + 40 - i * 10}, 600 ${200 - i * 30}, 820 ${120}`; return <g key={i} opacity={flow}>
        <path d={d} fill="none" stroke={AIR} strokeWidth={7} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-ts * 140 + i * 20} />
      </g>; })}
      {flow > 0 && <polygon points="836,112 806,104 816,132" fill={AIR} opacity={flow} />}
      {/* vapeurs au-dessus du flacon, emportées par l'air */}
      {vap > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={595 + i * 14 + (1 - vap) * 160} cy={230 - i * 18 - (1 - vap) * 80} r={(22 + i * 6) * (0.6 + 0.4 * vap)} fill={GASF} opacity={0.45 * vap} />)}
    </svg></Pop>
    <div style={{position: 'absolute', left: RX + 595 - 80, top: RY + 360 - 200}}><Bottle2D k="jav" h={200} /></div>
    {ts > 49.3 && <div style={{position: 'absolute', left: RX + 40, top: RY + 352, opacity: prog(ts, 49.3, 49.55)}}><Tag c={AIR} fs={24}>AIR NEUF</Tag></div>}
    {ts > 49.6 && <div style={{position: 'absolute', left: RX + 740, top: RY + 128, opacity: prog(ts, 49.6, 49.85)}}><Tag c="#7A8899" fs={24}>EXTRACTION</Tag></div>}
    <Pop at={49.6} x={RX + 300} y={RY + 470} from={0.6}><Tag c={GR} fs={28}>VENTILATION ADAPTÉE <span style={{fontWeight: 900}}>✓</span></Tag></Pop>
    {/* précautions d'utilisation */}
    {ts > 50.32 && <div style={{position: 'absolute', left: 70, top: 1032, fontWeight: 700, fontSize: 24, letterSpacing: 5, color: MUTE, opacity: prog(ts, 50.32, 50.6)}}>PRÉCAUTIONS D'UTILISATION</div>}
    {([['epi-gants', 'Gants', 51.08], ['epi-lunettes', 'Lunettes', 51.3], ['photo-etiquette', "Lire l'étiquette", 51.52]] as [string, string, number][]).map(([n, l, at], i) => <Slide key={n} at={at} x={70 + i * 320} y={1078} dx={240}><div style={{width: 300, height: 290, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderBottom: `8px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, position: 'relative'}}>
      <Obj n={n} size={180} /><div style={{fontWeight: 800, fontSize: 30, color: INK}}>{l}</div>
      <div style={{position: 'absolute', right: 10, top: 10, width: 48, height: 48}}><Check at={at + 0.3} x={24} y={24} r={22} /></div>
    </div></Slide>)}
  </Sc>;
};

/* ═════════════ 5 — méthode : en cas d'exposition accidentelle ═════════════ */
const SReflexes: React.FC = () => {
  const ts = useS();
  const SY = 440;
  const mv = prog(ts, 54.8, 55.8, easeInOut);
  const px = lerp(330, 840, mv);
  const walk = ts > 54.8 && ts < 55.8 ? (ts - 54.8) * 2.2 : 0;
  const cough = ts > 53.04 && ts < 54.9 ? Math.sin(ts * 30) * 4 : 0;
  const ex = prog(ts, 53.04, 53.3);
  const steps: [number, string, string, string, number][] = [[54.8, '1', 'pas', "S'éloigner de la zone", 55.86], [56.14, '2', 'stop', "Sans s'exposer davantage", 57.06], [58.04, '3', 'appel-secours', 'Demander une assistance appropriée', 59.86]];
  return <Sc a={52.25} b={60.9}>
    <Title at={52.35} y={262} kicker="EXPOSITION ACCIDENTELLE" kc={RED} text="Les bons réflexes" hl={{réflexes: GR}} fs={60} />
    {/* la zone exposée */}
    {ts > 52.4 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={300} cy={SY + 250} r={200 * Math.min(1.05, sp(ts, 52.4, 5, 8))} fill={RED} fillOpacity={0.09 + 0.03 * Math.sin(ts * 6)} stroke={RED} strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={ts * 30} />
      {ts > 55.3 && <circle cx={840} cy={SY + 270} r={160 * Math.min(1.05, sp(ts, 55.3, 5, 8))} fill={GR} fillOpacity={0.1} stroke={GR} strokeWidth={5} strokeDasharray="16 12" />}
    </svg>}
    {ts > 52.5 && <div style={{position: 'absolute', left: 300 - 125, top: SY + 60, opacity: prog(ts, 52.5, 52.8)}}><Cloud2D w={250} at={52.5} /></div>}
    {ts > 52.6 && <div style={{position: 'absolute', left: 300, top: SY + 28, transform: 'translateX(-50%)', opacity: prog(ts, 52.6, 52.9)}}><Tag c={RED} fs={22}>ZONE EXPOSÉE</Tag></div>}
    {ts > 55.4 && <div style={{position: 'absolute', left: 840, top: SY + 82, transform: 'translateX(-50%)', opacity: prog(ts, 55.4, 55.7)}}><Tag c={GR} fs={22}>À L'ÉCART</Tag></div>}
    {/* la personne exposée, qui s'éloigne */}
    {ex > 0 && <div style={{position: 'absolute', left: px - 55 + cough, top: SY + 250, opacity: ex}}>
      {ts < 55.0 && <div style={{position: 'absolute', left: -40, top: -20, width: 190, height: 260, borderRadius: '50%', background: `radial-gradient(closest-side, ${RED}55, ${RED}00)`}} />}
      <Person2D h={220} c={ts < 55.2 ? RED : NV} walk={walk} />
      {ts > 53.2 && ts < 54.9 && [0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 90 + i * 14, top: 6 - i * 10, fontWeight: 900, fontSize: 30, color: RED, opacity: 0.5 + 0.5 * Math.sin(ts * 12 + i)}}>)</div>)}
    </div>}
    <Cote at={55.86} x1={500} x2={760} y={SY + 500} c={GR} label="S'ÉLOIGNER" fs={22} />
    {/* sans s'exposer davantage : pas de retour dans la zone */}
    <Arrow at={56.2} x1={760} y1={SY + 320} x2={520} y2={SY + 320} c={RED} w={7} dash />
    <Cross at={56.64} x={640} y={SY + 320} r={40} />
    {/* demander de l'aide */}
    <Pop at={58.04} x={930} y={SY + 150} from={0.4}><div style={{transform: `rotate(${Math.sin(ts * 25) * (ts < 59.0 ? 6 : 0)}deg)`}}><Obj n="appel-secours" size={130} /></div></Pop>
    {ts > 58.1 && [0, 1, 2].map((i) => { const u = ((ts - 58.1) * 1.4 + i / 3) % 1; return <div key={i} style={{position: 'absolute', left: 995 - 70 * (0.4 + u), top: SY + 215 - 70 * (0.4 + u), width: 140 * (0.4 + u), height: 140 * (0.4 + u), borderRadius: '50%', border: `4px solid ${GR}`, opacity: 0.8 * (1 - u)}} />; })}
    {/* les trois réflexes */}
    {steps.map(([at, n, ic, l, ok], i) => <Slide key={n} at={at} x={70} y={952 + i * 142} dx={160}><div style={{width: 940, height: 128, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${i === 2 ? GR : NV}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box'}}>
      <div style={{width: 66, height: 66, borderRadius: 33, background: i === 2 ? GR : NV, color: '#fff', fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
      <Obj n={ic} size={92} />
      <div style={{flex: 1, fontWeight: 800, fontSize: 36, color: INK, lineHeight: 1.05}}>{l}</div>
      <div style={{position: 'relative', width: 64, height: 64}}><Check at={ok} x={32} y={32} r={30} /></div>
    </div></Slide>)}
  </Sc>;
};

/* ═════════════ 6 — terrain : de l'industrie à la maison ═════════════ */
const STerrain: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 62.84, 63.6, easeInOut);
  const ik = prog(ts, 61.3, 61.9, easeOut);
  const r = {x: lerp(60, 40, m), y: lerp(460, 520, m), w: lerp(960, 480, m), h: lerp(560, 440, m)};
  const hk = prog(ts, 63.96, 64.6, easeOut);
  return <Sc a={61.0} b={65.8}>
    <Title at={61.3} y={262} kicker="SUR LE TERRAIN" kc={GR} text="La sécurité chimique" hl={{chimique: GR}} fs={60} />
    {ts > 61.3 && <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 30, background: '#fff', padding: 10, boxSizing: 'border-box', boxShadow: SHADOW, opacity: ik, transform: `translateY(${(1 - ik) * 40}px)`}}>
      <div style={{position: 'absolute', inset: 10, borderRadius: 22, overflow: 'hidden', borderBottom: `6px solid ${NV}`}}><Img src={staticFile('conformite-jure-facto-epure/photos/photo-nettoyage-agro.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.06 + 0.04 * cl((ts - 61.3) / 4)})`, filter: `grayscale(${0.5 * prog(ts, 63.96, 64.6)})`}} /></div>
      {ts > 62.2 && <div style={{position: 'absolute', left: 26, top: 26, opacity: prog(ts, 62.2, 62.5)}}><Tag c={NV} fs={26}>DANS L'INDUSTRIE</Tag></div>}
    </div>}
    {ts > 63.96 && <div style={{position: 'absolute', left: lerp(1100, 560, hk), top: 520, width: 480, height: 440, borderRadius: 30, background: 'linear-gradient(180deg, #FFFFFF, #EEF3F9)', boxShadow: SHADOW, borderBottom: `8px solid ${GR}`, opacity: cl(hk * 1.5), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Obj n="maison-coupe" size={400} />
      {ts > 65.4 && <div style={{position: 'absolute', left: 26, top: 26, opacity: prog(ts, 65.4, 65.65), transform: `scale(${Math.min(1.1, sp(ts, 65.4))})`, transformOrigin: '0 0'}}><Tag c={GR} fs={26}>À LA MAISON</Tag></div>}
    </div>}
    <Pop at={64.64} x={540} y={740} from={0.3}><div style={{transform: 'translate(-50%, -50%)'}}><Tag c={GOLD} fs={30}>AUSSI</Tag></div></Pop>
    <Slide at={62.84} x={0} y={1040} center dy={24} dx={0}><Pill bg={NV} fs={38}>Pas uniquement dans l'industrie</Pill></Slide>
    {ts > 64.36 && <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', gap: 26, opacity: prog(ts, 64.36, 64.7)}}>
      {(['jav', 'acid', 'amm'] as BK[]).map((k, i) => { const q = prog(ts, 64.4 + i * 0.12, 64.8 + i * 0.12, easeOut); return <div key={k} style={{transform: `translateY(${(1 - q) * 80}px)`, opacity: q}}><Bottle2D k={k} h={180} /></div>; })}
    </div>}
  </Sc>;
};

/* ═════════════ 7 — audit : le placard ménager ═════════════ */
const Cupboard: React.FC = () => {
  const ts = useS();
  return <div style={{position: 'absolute', left: 50, top: 450, width: 510, height: 640}}>
    <svg width={510} height={640} viewBox="0 0 510 640" style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={40} y={20} width={430} height={600} rx={16} fill="#F2EBDD" stroke="#B49A72" strokeWidth={6} />
      <rect x={58} y={38} width={394} height={564} rx={8} fill="#FBF7EF" />
      <rect x={58} y={300} width={394} height={16} fill="#D9C7A6" /><rect x={58} y={586} width={394} height={16} fill="#D9C7A6" />
      {/* portes ouvertes */}
      <path d="M 40 20 L 0 50 L 0 600 L 40 620 Z" fill="#E7DCC6" stroke="#B49A72" strokeWidth={5} /><path d="M 470 20 L 510 50 L 510 600 L 470 620 Z" fill="#E7DCC6" stroke="#B49A72" strokeWidth={5} />
    </svg>
    {/* étagère du haut : Javel contre le détartrant */}
    <div style={{position: 'absolute', left: 110, top: 300 - 190}}><Bottle2D k="jav" h={190} /></div>
    <div style={{position: 'absolute', left: 196, top: 300 - 200, transform: 'rotate(-4deg)'}}><Bottle2D k="acid" h={200} /></div>
    <div style={{position: 'absolute', left: 330, top: 300 - 120}}><Obj n="savon" size={110} /></div>
    {/* étagère du bas : flacon ouvert, bouteille alimentaire sans étiquette */}
    <div style={{position: 'absolute', left: 100, top: 586 - 200}}><Bottle2D k="amm" h={200} open /></div>
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 140 + i * 12, top: 586 - 230 - i * 22 - ((ts * 30 + i * 12) % 30), width: 26 + i * 6, height: 26 + i * 6, borderRadius: '50%', background: CHLF, opacity: 0.6}} />)}
    <div style={{position: 'absolute', left: 290, top: 586 - 210}}><Bottle2D k="food" h={210} /></div>
  </div>;
};
const SAudit: React.FC = () => {
  const ts = useS();
  const marks: [number, number, number][] = [[66.26, 265, 540], [66.6, 205, 840], [66.95, 395, 830]];
  const rows: [string, number][] = [['Produits incompatibles séparés', 68.74], ['Flacons bien fermés', 69.0], ["Emballage d'origine identifié", 69.32]];
  return <Sc a={65.85} b={70.6}>
    <Title at={66.0} y={262} kicker="AUDIT · À LA MAISON" kc={RED} text="Un produit ménager mal utilisé…" hl={{mal: RED}} fs={52} />
    <Pop at={66.0} x={0} y={0} from={0.92} origin="300px 760px"><Cupboard /></Pop>
    {marks.map(([at, x, y], i) => ts > at && <div key={i} style={{position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: RED, color: '#fff', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid #fff', boxShadow: `0 0 0 ${8 * (0.5 + 0.5 * Math.sin(ts * 7))}px ${RED}33, 0 8px 16px ${RED}66`, transform: `scale(${Math.min(1.12, sp(ts, at))})`}}>{i + 1}</div>)}
    <Pop at={66.3} x={590} y={450} from={0.8} origin="50% 0%"><div style={{width: 440, height: 640, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${NV}`, boxSizing: 'border-box', padding: '16px 22px'}}>
      <div style={{fontWeight: 700, fontSize: 21, letterSpacing: 4, color: MUTE}}>GRILLE D'AUDIT</div>
      <div style={{fontWeight: 900, fontSize: 30, color: NV}}>Placard ménager</div>
      <div style={{display: 'inline-block', marginTop: 6, fontWeight: 700, fontSize: 17, letterSpacing: 2, color: GOLD, border: `2px solid ${GOLD}`, borderRadius: 8, padding: '1px 8px'}}>SITUATION D'EXEMPLE</div>
    </div></Pop>
    {rows.map(([l, at], i) => <Slide key={l} at={66.5 + i * 0.2} x={610} y={600 + i * 150} dx={80}><div style={{width: 400, height: 132, borderRadius: 18, background: '#F6F8FB', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box'}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: RED, color: '#fff', fontWeight: 900, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
      <div style={{flex: 1, fontWeight: 700, fontSize: 27, color: INK, lineHeight: 1.1}}>{l}</div>
      <div style={{position: 'relative', width: 58, height: 58, flexShrink: 0}}><Cross at={at} x={29} y={29} r={27} /></div>
    </div></Slide>)}
    <AuditStamp x={560} y={1200} at={o(69.54)} cls="ÉCART" clause="Produit ménager mal utilisé : danger majeur" />
  </Sc>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ═════════════ */
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · NE FAITES JAMAIS CETTE ERREUR'], [o(8.25), '01', 'EXPLICATION · UN MÉLANGE DANGEREUX'],
  [o(13.25), '02', 'SCHÉMA · 1re ERREUR · JAVEL + ACIDE'], [o(22.7), '02', 'SCHÉMA · 2e ERREUR · JAVEL + AMMONIAQUE'], [o(29.85), '02', 'SCHÉMA · 3e ERREUR · LE TRANSVASEMENT'],
  [o(34.85), '03', 'EXIGENCES · LES BONNES PRATIQUES'], [o(48.1), '04', 'MÉTHODE · VENTILER ET SE PROTÉGER'], [o(52.25), '04', "MÉTHODE · EN CAS D'EXPOSITION"],
  [o(60.95), '05', "TERRAIN · DE L'USINE À LA MAISON"], [o(65.85), '06', 'AUDIT · LE PLACARD MÉNAGER']];
/** PDCA : planifier (comprendre les erreurs), faire (les bonnes pratiques), vérifier (l'audit), agir (l'écart à corriger) */
const AT_PDCA: [number, number][] = [[0, 0], [o(34.85), 1], [o(65.85), 2], [o(69.54), 3]];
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
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none', fontFamily: SERIF}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)', whiteSpace: 'nowrap'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    {po > 0 && <div style={{position: 'absolute', left: 54, top: 56, opacity: po, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.263)', transformOrigin: '0 0', background: '#fff', borderRadius: 20, padding: '7px 16px 7px 8px', boxShadow: '0 6px 19px rgba(20,33,61,0.12)'}}>
      <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
        {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const pp = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = pp(a0), [x1, y1] = pp(a1); const m = pp(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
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

/* ═════════════ décor du modèle : halos, métro, bandeaux, iris, effets ═════════════ */
const PART_C: [number, string][] = [[0, RED], [8.3, NV], [13.25, AC], [22.7, AM], [29.85, RED], [34.85, GR], [47.9, GR], [52.25, RED], [61.0, GR], [65.85, RED]];
const PartGlow: React.FC = () => {
  const ts = useS(), t = useT();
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
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Le danger', at: o(8.3)}, {n: '2', s: 'Acide', at: o(13.25)}, {n: '3', s: 'Ammoniaque', at: o(22.7)},
  {n: '4', s: 'Bouteille', at: o(29.85)}, {n: '5', s: 'Pratiques', at: o(34.85)}, {n: '6', s: 'Réagir', at: o(52.25)}, {n: '7', s: 'Maison', at: o(61.0)}, {n: '★', s: 'Audit', at: o(65.85)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(13.25) - 0.8, [['CLP', 'Règlement (CE) n° 1272/2008', 'Classification et étiquetage des produits dangereux'], ['CLP', 'Annexe II · EUH206', "Ne pas utiliser en combinaison avec d'autres produits"]], "Étiquette d'origine du produit"],
  [o(13.25) + 1.2, o(29.85) - 0.8, [['CLP', 'Annexe II · EUH031', "Au contact d'un acide, dégage un gaz toxique"], ['REACH', 'FDS · section 10', 'Stabilité et réactivité : matières incompatibles']], 'Fiche de données de sécurité (FDS)'],
  [o(29.85) + 1.2, o(34.85) - 0.8, [['CLP', 'Art. 35 § 2', "Pas de présentation pouvant être confondue avec un aliment"], ['CLP', 'Art. 17', "Étiquette obligatoire sur l'emballage"]], 'Contenants identifiés'],
  [o(34.85) + 1.2, o(48.1) - 0.8, [['REACH', 'FDS · section 7', 'Précautions de manipulation et de stockage'], ['CLP', 'Annexe II · EUH206', 'Peut libérer des gaz dangereux (chlore)']], 'FDS à jour et accessible'],
  [o(48.1) + 1.2, o(60.95) - 0.8, [['REACH', 'FDS · section 8', "Contrôles de l'exposition et protection individuelle"], ['REACH', 'FDS · section 4', 'Premiers secours']], "Consignes d'urgence affichées"],
  [o(60.95) + 1.2, OUTRO_AT - 0.2, [['Code du travail', 'Art. R4412-1 et suivants', 'Prévention des risques chimiques au travail'], ['CLP', 'Règlement (CE) n° 1272/2008', 'Pictogrammes et mentions de danger']], 'Inventaire des produits et de leurs FDS'],
];
const IRIS: [number, string, string, string, number][] = [[o(8.25), '01', 'Un mélange dangereux', '', 0], [o(34.85), '02', 'Les bonnes pratiques', '', 1], [o(48.1), '03', 'Ventiler et réagir', '', 2],
  [o(60.95), '04', "De l'usine à la maison", '', 3]];
const LEAK = [13.25, 22.7, 29.85, 52.25, 65.85];
const NEON: [number, string][] = [[8.9, NV], [13.6, RED], [22.9, AM], [30.0, RED], [35.3, GR], [48.1, GR], [52.4, RED], [61.4, GR], [66.3, RED]];
const SLAM: [number, string, string][] = [[1.28, 'ERREUR', RED], [21.62, 'TOXIQUE', RED], [41.66, 'JAMAIS', RED], [67.9, 'DANGER MAJEUR', RED]];
const SCENE_A = [-1, 8.3, 47.9, 52.25, 61.0, 65.85];
const IMPACT = [1.28, 21.62, 69.54];

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: RED}}>RISQUE CHIMIQUE</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 415, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 86, lineHeight: 1.02, color: NV}}>Eau de Javel :<br />les erreurs à<br />ne jamais faire</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Ne jamais mélanger</div></div>
  <div style={{position: 'absolute', left: 150, top: 900}}><Bottle2D k="jav" h={440} /></div>
  <div style={{position: 'absolute', left: 710, top: 920}}><Bottle2D k="acid" h={420} /></div>
  <div style={{position: 'absolute', left: 540 - 130, top: 880}}><Cloud2D w={260} at={0} t={0} /></div>
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <circle cx={540} cy={1200} r={78} fill="#fff" stroke={RED} strokeWidth={12} /><line x1={485} y1={1145} x2={595} y2={1255} stroke={RED} strokeWidth={12} strokeLinecap="round" />
    <line x1={380} y1={1395} x2={700} y2={1395} stroke={RED} strokeWidth={5} strokeDasharray="14 8" /><line x1={380} y1={1365} x2={380} y2={1425} stroke={RED} strokeWidth={4} /><line x1={700} y1={1365} x2={700} y2={1425} stroke={RED} strokeWidth={4} />
  </svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1470, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: '#7E8796'}}>3 erreurs · <span style={{color: GOLD}}>les bons réflexes</span></div>
</CoverWipe>;

/* ═════════════ fin : « Formez vos équipes avec UNIVERSNORMES » ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 0.45, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80, fontFamily: SERIF}}>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, opacity: cl(prog(t, a + 0.45, a + 0.7)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', fontWeight: 700, fontSize: 50, color: NV, opacity: prog(t, a + 1.0, a + 1.4)}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center', gap: 34}}>{sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 32, color: '#4A5568', opacity: prog(t, a + 1.4 + i * 0.15, a + 1.7 + i * 0.15)}}>{l}</div>)}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center'}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '16px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.1))})`, opacity: cl(prog(t, a + 2.1, a + 2.3))}}>WhatsApp · UNIVERSNORMES</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1445, textAlign: 'center', fontStyle: 'italic', fontSize: 36, color: '#8A93A3', opacity: prog(t, a + 2.6, a + 3.0)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;
const CUES: {at: number; s: string; v: number; dur?: number}[] = [
  {at: 0.2, s: 'sfx/swish', v: 0.25}, {at: 0.3, s: 'sfx/swish', v: 0.2}, {at: 1.28, s: 'sfx/thud', v: 0.4}, {at: 1.32, s: 'soft-whoosh', v: 0.25, dur: 1}, {at: 1.75, s: 'sfx/click', v: 0.2}, {at: 1.95, s: 'sfx/pop', v: 0.22},
  {at: 3.0, s: 'sfx/swish', v: 0.22}, {at: 4.2, s: 'sfx/pop', v: 0.22}, {at: 5.3, s: 'sfx/swish', v: 0.22}, {at: 5.9, s: 'validation', v: 0.2}, {at: 6.7, s: 'sfx/swish', v: 0.22}, {at: 7.3, s: 'validation', v: 0.2},
  {at: 8.9, s: 'gyro-tinte', v: 0.22}, {at: 9.78, s: 'riser', v: 0.22, dur: 0.9}, {at: 10.52, s: 'bass-hit', v: 0.3}, {at: 10.5, s: 'sfx/pop', v: 0.2}, {at: 11.28, s: 'sfx/swish', v: 0.22}, {at: 11.74, s: 'sfx/pop', v: 0.22},
  {at: 12.24, s: 'sfx/click', v: 0.2}, {at: 12.36, s: 'sfx/click', v: 0.2}, {at: 12.48, s: 'sfx/click', v: 0.2}, {at: 12.7, s: 'deep-hit', v: 0.25},
  {at: J3.body + 0.35, s: 'sfx/thud', v: 0.4}, {at: J3.label, s: 'sfx/swish', v: 0.22}, ...[0, 0.12, 0.24].map((d) => ({at: J3.cap + 0.2 + d, s: 'sfx/click', v: 0.18})),
  {at: J3.acidIn, s: 'soft-whoosh', v: 0.22, dur: 1}, {at: 17.04, s: 'sfx/pop', v: 0.2}, {at: J3.pour1, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: J3.gas1, s: 'tension', v: 0.18, dur: 2.2}, {at: 20.28, s: 'sfx/pop', v: 0.2},
  {at: 21.62, s: 'alarme', v: 0.12, dur: 1.0}, {at: J3.acidOut, s: 'soft-whoosh', v: 0.18, dur: 1}, {at: J3.ammIn, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 25.3, s: 'sfx/pop', v: 0.2},
  {at: J3.pour2, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: J3.gas2, s: 'tension', v: 0.18, dur: 2.2}, {at: 27.82, s: 'sfx/pop', v: 0.2}, {at: 28.62, s: 'bass-hit', v: 0.25},
  {at: J3.foodIn, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 32.46, s: 'sfx/pop', v: 0.2}, {at: 33.8, s: 'sfx/thud', v: 0.3},
  {at: J3.center, s: 'soft-whoosh', v: 0.18, dur: 1}, ...[0, 0.12, 0.24].map((d) => ({at: J3.capBack + 0.15 + d, s: 'sfx/click', v: 0.18})), {at: J3.spin, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 38.1, s: 'page', v: 0.22},
  {at: 38.89, s: 'validation', v: 0.18}, {at: 39.85, s: 'validation', v: 0.18}, {at: 40.45, s: 'validation', v: 0.18},
  {at: J3.rowIn, s: 'sfx/swish', v: 0.22}, {at: J3.apart, s: 'sfx/swish', v: 0.22}, {at: J3.walls, s: 'sfx/thud', v: 0.3}, {at: 42.0, s: 'sfx/pop', v: 0.2}, {at: J3.rowOut, s: 'soft-whoosh', v: 0.18, dur: 1},
  {at: J3.exp0, s: 'riser', v: 0.2, dur: 0.8}, {at: J3.exp1 + 0.5, s: 'validation', v: 0.2}, ...[0, 0.12, 0.24].map((d) => ({at: J3.close + 0.2 + d, s: 'sfx/click', v: 0.18})), {at: 46.28, s: 'validation', v: 0.22}, {at: 46.98, s: 'validation', v: 0.22},
  {at: 48.9, s: 'soft-whoosh', v: 0.25, dur: 1.2}, {at: 49.6, s: 'validation', v: 0.2}, {at: 51.08, s: 'sfx/pop', v: 0.2}, {at: 51.3, s: 'sfx/pop', v: 0.2}, {at: 51.52, s: 'sfx/pop', v: 0.2},
  {at: 52.4, s: 'alarme', v: 0.1, dur: 1.0}, {at: 54.8, s: 'soft-whoosh', v: 0.22, dur: 1}, {at: 55.86, s: 'validation', v: 0.2}, {at: 56.64, s: 'sfx/thud', v: 0.25}, {at: 57.06, s: 'validation', v: 0.2},
  {at: 58.04, s: 'notification', v: 0.25}, {at: 59.86, s: 'validation', v: 0.22},
  {at: 61.3, s: 'sfx/swish', v: 0.22}, {at: 62.84, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 63.96, s: 'sfx/swish', v: 0.22}, {at: 64.64, s: 'sfx/pop', v: 0.2}, {at: 65.4, s: 'gyro-carillon', v: 0.22},
  {at: 66.0, s: 'page', v: 0.22}, {at: 66.26, s: 'sfx/click', v: 0.2}, {at: 66.6, s: 'sfx/click', v: 0.2}, {at: 66.95, s: 'sfx/click', v: 0.2},
  {at: 68.74, s: 'sfx/thud', v: 0.22}, {at: 69.0, s: 'sfx/thud', v: 0.22}, {at: 69.32, s: 'sfx/thud', v: 0.22}, {at: 69.54, s: 'tampon', v: 0.45},
  ...LEAK.map((a) => ({at: a, s: 'soft-whoosh', v: 0.15, dur: 1})), ...SLAM.map(([a]) => ({at: a, s: 'deep-hit', v: 0.3})),
];
const OLD_CUES = [...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})), {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3}];

export const EauJavelMelanges: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.94}>
      <SHook /><SExplication />
      <SVentilation /><SReflexes /><STerrain /><SAudit />
    </Cam>
    <S3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(1.2), o(3.0)], [o(20.0), o(22.6)], [o(27.3), o(29.6)], [o(52.3), o(54.9)], [o(67.8), o(70.5)]]} /><Glitch at={[o(1.28)]} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-eau-de-javel-melanges.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: c.v * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
