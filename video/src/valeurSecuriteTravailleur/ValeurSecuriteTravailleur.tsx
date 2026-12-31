/**
 * « Combien vaut réellement la sécurité d'un travailleur ? » — capsule d'environ 1 min 14 sur la voix off fournie
 * (31 décembre, 1 min 08), dans le modèle UNIVERSNORMES. Chaque phrase de la voix est matérialisée :
 *   1. accroche : le travailleur et son étiquette « ? » ; l'entreprise remplace la machine, répare le bâtiment, achète
 *      les équipements (trois lignes qui se cochent) ; mais la clé ne répare pas une vie : le tracé cardiaque s'arrête ;
 *   2. explication : derrière le travailleur, une personne ; père, mère, frère, sœur, fils, fille reliés à lui ; le trajet
 *      du domicile au travail, et la famille qui l'attend le soir ;
 *   3. schéma en volume (33 s) : une balance montée pièce par pièce ; « de simples dépenses » (pièces) face à l'accident
 *      grave et ses conséquences, qui font plonger le plateau ; la prévention, les équipements de protection, le balisage
 *      et l'alerte rétablissent l'équilibre ; la sécurité n'est pas une option ; vue éclatée verticale (exigence humaine,
 *      organisationnelle, professionnelle), puis remontée ;
 *   4. terrain : une équipe protégée, performante, qui réussit ;
 *   5. audit : grille des priorités (situation d'exemple) : l'opérationnel peut attendre, la sécurité humaine jamais.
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
import {Check, cl, Cross, GOLD, GR, INK, lerp, MUTE, NV, o, Obj, PhotoCard, Pop, RED, Ring, Sc, SHADOW, Slide, sp, Tile, Title, useS} from './kit';
import {Bands, Cam, CrtOff, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Ref, Shock, Slam, Station, Vignette} from './old';
import {B3, Balance3D, itemPt, panPt, partPt} from './Balance3D';

/* ═════════════ temps (voix ; la vidéo = voix + 1,0 s de couverture) ═════════════ */
const OUTRO_AT = o(68.1);
export const VALEUR_SECURITE_TRAVAILLEUR_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
type P2 = [number, number];
/** couleurs des charges (identiques aux faces des blocs en volume) */
const C_ACC = '#C8102E', C_FAM = '#E07A1F', C_ENT = '#3D5A80', C_HUM = '#B0306A', C_ECO = '#8A6D1E', C_PREV = '#2E9E46';

/* ═════════════ petites briques ═════════════ */
const Tag: React.FC<{c: string; fg?: string; fs?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c, fg = '#fff', fs = 24, children, style}) => <div style={{background: c, color: fg, fontWeight: 700, fontSize: fs, letterSpacing: 2, padding: '5px 14px', borderRadius: 10, whiteSpace: 'nowrap', boxShadow: `0 8px 18px ${c}44`, display: 'inline-flex', alignItems: 'center', gap: 10, ...style}}>{children}</div>;
/** étiquette sur deux lignes : petit surtitre + mot principal */
const Two: React.FC<{k: string; children: React.ReactNode}> = ({k, children}) => <span style={{display: 'inline-flex', flexDirection: 'column', lineHeight: 1.05}}><span style={{fontSize: '0.6em', letterSpacing: 3, opacity: 0.85}}>{k}</span><span>{children}</span></span>;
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
/** trait rouge qui barre un libellé */
const Strike: React.FC<{at: number}> = ({at}) => {
  const ts = useS();
  if (ts < at) return null;
  return <span style={{position: 'absolute', left: -6, top: '50%', width: `calc(${prog(ts, at, at + 0.25, easeOut) * 100}% + 12px)`, height: 5, borderRadius: 3, background: RED, transform: 'rotate(-4deg)', boxShadow: '0 0 0 2px #fff'}} />;
};
/** opérateur (+, →) */
const Op: React.FC<{at: number; x: number; y: number; s: string; c?: string; fs?: number}> = ({at, x, y, s, c = NV, fs = 76}) => <Pop at={at} x={x} y={y} from={0.3}><div style={{width: 60, textAlign: 'center', fontWeight: 900, fontSize: fs, color: c, lineHeight: 1, transform: 'translate(-50%, -50%)'}}>{s}</div></Pop>;
/** carte d'équation (icône + libellé) */
const EqTile: React.FC<{at: number; x: number; y: number; w: number; h: number; l: string; c: string; children: React.ReactNode}> = ({at, x, y, w, h, l, c, children}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.05, sp(ts, at));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderBottom: `7px solid ${c}`, boxSizing: 'border-box', padding: '10px 8px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', opacity: cl(prog(ts, at, at + 0.2)), transform: `scale(${0.6 + 0.4 * k})`}}>
    <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
    <div style={{fontWeight: 800, fontSize: 27, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div>
  </div>;
};

/* ═════════════ personnages : travailleur réel détouré, famille dessinée ═════════════ */
const WK = 'epi-reels/travailleur.png', WR = 369 / 1240;
const Worker: React.FC<{h: number}> = ({h}) => <div style={{position: 'relative', width: h * WR, height: h}}>
  <div style={{position: 'absolute', left: -h * 0.1, right: -h * 0.1, bottom: -h * 0.025, height: h * 0.06, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(20,30,50,0.32), rgba(20,30,50,0))'}} />
  <Img src={staticFile(WK)} style={{position: 'absolute', left: 0, top: 0, width: h * WR, height: h, filter: 'drop-shadow(0 14px 18px rgba(20,25,40,0.22))'}} />
</div>;
/** médaillon : le haut du travailleur dans un disque */
const WorkerMedal: React.FC<{r: number; c?: string}> = ({r, c = NV}) => <div style={{width: 2 * r, height: 2 * r, borderRadius: r, overflow: 'hidden', background: 'radial-gradient(circle at 50% 35%, #FFFFFF, #E4EAF2)', border: `7px solid ${c}`, boxSizing: 'border-box', boxShadow: SHADOW, position: 'relative'}}>
  <Img src={staticFile(WK)} style={{position: 'absolute', left: r - r * 3.4 * WR, top: r * 0.12, width: r * 6.8 * WR, height: r * 6.8}} />
</div>;
type FK = 'pere' | 'mere' | 'frere' | 'soeur' | 'fils' | 'fille';
const FAM: Record<FK, {l: string; skin: string; top: string; hair: 'short' | 'bun' | 'long' | 'puffs' | 'fade'; kid?: boolean; beard?: boolean}> = {
  pere: {l: 'Un père', skin: '#6B4226', top: '#2F6DB5', hair: 'short', beard: true},
  mere: {l: 'Une mère', skin: '#7A4B2A', top: '#C8102E', hair: 'bun'},
  frere: {l: 'Un frère', skin: '#5A3820', top: '#2E9E46', hair: 'fade'},
  soeur: {l: 'Une sœur', skin: '#8A5A36', top: '#E07A1F', hair: 'long'},
  fils: {l: 'Un fils', skin: '#6E4529', top: '#E2B100', hair: 'short', kid: true},
  fille: {l: 'Une fille', skin: '#7F4E2D', top: '#B0306A', hair: 'puffs', kid: true},
};
const HAIR = '#1B1512';
const Fam: React.FC<{k: FK; h: number}> = ({k, h}) => {
  const f = FAM[k];
  return <svg width={h * 0.84} height={h} viewBox="0 0 100 120" style={{display: 'block', overflow: 'visible'}}>
    <ellipse cx={50} cy={119} rx={34} ry={3.5} fill="rgba(20,30,50,0.16)" />
    <g transform={f.kid ? 'translate(50 120) scale(0.76) translate(-50 -120)' : undefined}>
      {f.hair === 'long' && <path d="M 27 48 Q 25 18 50 20 Q 75 18 73 48 L 76 82 Q 64 80 62 62 L 38 62 Q 36 80 24 82 Z" fill={HAIR} />}
      {f.hair === 'puffs' && <><circle cx={29} cy={32} r={10} fill={HAIR} /><circle cx={71} cy={32} r={10} fill={HAIR} /></>}
      <path d="M 16 120 Q 16 80 50 75 Q 84 80 84 120 Z" fill={f.top} />
      <path d="M 40 77 L 50 90 L 60 77 Z" fill="rgba(255,255,255,0.35)" />
      <rect x={44} y={60} width={12} height={18} rx={4} fill={f.skin} />
      <circle cx={50} cy={46} r={21} fill={f.skin} />
      {f.hair === 'short' && <path d="M 29 44 Q 28 22 50 22 Q 72 22 71 44 Q 66 31 50 31 Q 34 31 29 44 Z" fill={HAIR} />}
      {f.hair === 'fade' && <path d="M 31 40 Q 31 24 50 24 Q 69 24 69 40 Q 63 32 50 32 Q 37 32 31 40 Z" fill={HAIR} />}
      {f.hair === 'bun' && <><path d="M 29 46 Q 27 22 50 22 Q 73 22 71 46 Q 66 30 50 30 Q 34 30 29 46 Z" fill={HAIR} /><circle cx={50} cy={17} r={9} fill={HAIR} /></>}
      {f.hair === 'long' && <path d="M 30 42 Q 32 26 50 26 Q 68 26 70 42 Q 60 33 50 36 Q 40 33 30 42 Z" fill={HAIR} />}
      {f.hair === 'puffs' && <path d="M 31 42 Q 31 26 50 26 Q 69 26 69 42 Q 62 33 50 33 Q 38 33 31 42 Z" fill={HAIR} />}
      {f.beard && <path d="M 33 50 Q 36 68 50 68 Q 64 68 67 50 Q 62 60 50 60 Q 38 60 33 50 Z" fill={HAIR} />}
      <circle cx={42.5} cy={46} r={2.4} fill="#1B1512" /><circle cx={57.5} cy={46} r={2.4} fill="#1B1512" />
      <path d={f.beard ? 'M 44 56 Q 50 59 56 56' : 'M 43 54 Q 50 59 57 54'} stroke={f.beard ? '#F2E6DA' : '#3A2416'} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  </svg>;
};
/** silhouette « une personne » (avatar) */
const Avatar: React.FC<{r: number}> = ({r}) => <div style={{width: 2 * r, height: 2 * r, borderRadius: r, overflow: 'hidden', background: `radial-gradient(circle at 40% 30%, #FFE7A3, ${GOLD})`, border: '7px solid #fff', boxSizing: 'border-box', boxShadow: `0 0 0 6px ${GOLD}, ${SHADOW}`, position: 'relative'}}>
  <svg width={2 * r} height={2 * r} viewBox="0 0 100 100" style={{position: 'absolute', left: -7, top: -7}}>
    <circle cx={50} cy={38} r={17} fill="#fff" opacity={0.95} />
    <path d="M 16 104 Q 16 62 50 60 Q 84 62 84 104 Z" fill="#fff" opacity={0.95} />
  </svg>
</div>;
/** personnage marchant (pictogramme) */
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
    <circle cx={25} cy={14} r={9.5} fill="#6B4226" />
    <path d="M 14 12 Q 14 2 25 2 Q 36 2 36 12 Z" fill="#F2C200" />
  </svg>;
};

/* ═════════════ dessins 2D : étiquette de prix, bâtiment, tracé cardiaque, pièces, balance ═════════════ */
const PriceTag: React.FC<{w: number; rot: number; children: React.ReactNode}> = ({w, rot, children}) => <div style={{position: 'relative', width: w + 20, height: w * 0.62, transform: `rotate(${rot}deg)`, transformOrigin: `${w * 0.13}px 50%`}}>
  <svg width={w + 20} height={w * 0.62} viewBox={`0 0 ${w + 20} ${w * 0.62}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 10px 14px rgba(20,25,40,0.25))'}}>
    <path d={`M 4 ${w * 0.31} L ${w * 0.22} 4 L ${w + 6} 4 Q ${w + 16} 4 ${w + 16} 14 L ${w + 16} ${w * 0.62 - 14} Q ${w + 16} ${w * 0.62 - 4} ${w + 6} ${w * 0.62 - 4} L ${w * 0.22} ${w * 0.62 - 4} Z`} fill={GOLD} stroke="#8A6400" strokeWidth={4} strokeLinejoin="round" />
    <circle cx={w * 0.13} cy={w * 0.31} r={w * 0.045} fill="#fff" stroke="#8A6400" strokeWidth={3} />
  </svg>
  <div style={{position: 'absolute', left: w * 0.24, right: 10, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: w * 0.42, color: '#fff', textShadow: '0 4px 0 #8A6400'}}>{children}</div>
</div>;
const Building2D: React.FC<{w: number; fix: number}> = ({w, fix}) => <svg width={w} height={w} viewBox="0 0 100 100" style={{display: 'block', overflow: 'visible'}}>
  <ellipse cx={50} cy={97} rx={42} ry={3} fill="rgba(20,30,50,0.16)" />
  <path d="M 14 30 L 50 8 L 86 30 Z" fill="#B8462E" />
  <rect x={18} y={30} width={64} height={66} fill="#E9DCC6" stroke="#B9A88C" strokeWidth={2} />
  {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={25 + c * 19} y={37 + r * 17} width={12} height={11} rx={1.5} fill="#7DB4E0" />))}
  <rect x={43} y={78} width={14} height={18} fill="#6B4A2B" />
  <path d="M 62 32 L 56 46 L 64 52 L 55 66 L 61 74" fill="none" stroke={RED} strokeWidth={3.2} strokeLinejoin="round" opacity={1 - fix} />
  <path d="M 62 32 L 56 46 L 64 52 L 55 66 L 61 74" fill="none" stroke={GR} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${fix * 60} 100`} opacity={0.85} />
</svg>;
const beat = (u: number) => { const P: [number, number][] = [[0, 0], [0.34, 0], [0.38, -0.12], [0.42, 1], [0.46, -0.38], [0.5, 0], [0.62, 0], [0.69, 0.24], [0.77, 0], [1, 0]]; for (let i = 1; i < P.length; i++) if (u <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return y0 + ((y1 - y0) * (u - x0)) / (x1 - x0); } return 0; };
const Ecg: React.FC<{w: number; h: number; flat: number}> = ({w, h, flat}) => {
  const ts = useS();
  const amp = 1 - prog(ts, flat, flat + 0.22);
  const c = ts > flat ? RED : '#2EE08A';
  const pts = Array.from({length: 161}, (_, i) => { const x = (i / 160) * w; const u = (((x / (w / 2.2)) - ts * 1.25) % 1 + 1) % 1; return `${x.toFixed(1)},${(h / 2 - beat(u) * h * 0.38 * amp).toFixed(1)}`; }).join(' ');
  return <svg width={w} height={h} style={{display: 'block'}}>
    {[0.25, 0.5, 0.75].map((y) => <line key={y} x1={0} x2={w} y1={h * y} y2={h * y} stroke="rgba(46,224,138,0.12)" strokeWidth={2} />)}
    <polyline points={pts} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 6px ${c})`}} />
  </svg>;
};
const Coins2D: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => <svg width={s} height={s} viewBox="0 0 100 100" style={{display: 'block'}}>
  {[70, 56, 42, 28].map((y, i) => <g key={y}><ellipse cx={50 + (i % 2 ? 4 : -4)} cy={y + 6} rx={30} ry={10} fill="rgba(0,0,0,0.18)" /><ellipse cx={50 + (i % 2 ? 4 : -4)} cy={y} rx={30} ry={10} fill={c} /></g>)}
</svg>;
/** balance dessinée (couverture) */
const Balance2D: React.FC<{w: number; tilt: number}> = ({w, tilt}) => {
  const a = (tilt * Math.PI) / 180, L = 200, cx = 300, py = 120;
  const end = (s: number) => [cx + s * L * Math.cos(a), py - s * L * Math.sin(a)];
  const pan = (s: number, c: string, ico: React.ReactNode) => { const [x, y] = end(s); return <g key={s}>
    <line x1={x} y1={y} x2={x - 70} y2={y + 170} stroke="#9AA3AE" strokeWidth={4} /><line x1={x} y1={y} x2={x + 70} y2={y + 170} stroke="#9AA3AE" strokeWidth={4} />
    <g transform={`translate(${x} ${y + 128})`}>{ico}</g>
    <path d={`M ${x - 92} ${y + 170} Q ${x} ${y + 218} ${x + 92} ${y + 170} Z`} fill="#D9B866" stroke="#A8862E" strokeWidth={4} />
    <circle cx={x} cy={y} r={9} fill="#C9A24A" />
  </g>; };
  return <svg width={w} height={w * 0.95} viewBox="0 0 600 570" style={{display: 'block', overflow: 'visible'}}>
    <ellipse cx={300} cy={548} rx={150} ry={14} fill="rgba(20,30,50,0.15)" />
    <path d="M 210 548 L 390 548 L 365 515 L 235 515 Z" fill="#24303D" />
    <rect x={290} y={120} width={20} height={400} rx={8} fill="#C9A24A" />
    <line x1={end(-1)[0]} y1={end(-1)[1]} x2={end(1)[0]} y2={end(1)[1]} stroke="#AEB6C2" strokeWidth={16} strokeLinecap="round" />
    <circle cx={300} cy={120} r={22} fill="#C9A24A" /><path d="M 300 70 L 312 102 L 288 102 Z" fill="#C9A24A" />
    {pan(-1, C_PREV, <g><rect x={-46} y={-56} width={92} height={92} rx={10} fill={C_PREV} /><path d="M 0 -42 L 30 -30 Q 30 4 0 22 Q -30 4 -30 -30 Z" fill="#fff" /><path d="M -12 -12 L -2 -2 L 14 -20" stroke={C_PREV} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
    {pan(1, C_ACC, <g><rect x={-40} y={-46} width={80} height={80} rx={10} fill={C_ACC} /><path d="M 0 -34 L 28 16 L -28 16 Z" fill="#fff" /><rect x={-3.5} y={-16} width={7} height={18} fill={C_ACC} /><circle cx={0} cy={9} r={4} fill={C_ACC} /></g>)}
  </svg>;
};

/* ═════════════ 1 — accroche : combien vaut la sécurité ? ═════════════ */
const ROW_X = 70, ROW_W = 940, ROW_H = 220;
const RowCard: React.FC<{c?: string; t1: string; t2: string; ok: number; children: React.ReactNode}> = ({c = NV, t1, t2, ok, children}) => <div style={{position: 'relative', width: ROW_W, height: ROW_H, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${c}`, display: 'flex', alignItems: 'center', boxSizing: 'border-box'}}>
  <div style={{position: 'relative', width: 340, height: ROW_H, overflow: 'hidden', flexShrink: 0}}>{children}</div>
  <div style={{flex: 1}}><div style={{fontWeight: 900, fontSize: 52, color: NV, lineHeight: 1}}>{t1}</div><div style={{fontWeight: 700, fontSize: 36, color: INK, marginTop: 6}}>{t2}</div></div>
  <div style={{position: 'relative', width: 90, height: 90, marginRight: 22}}><Check at={ok} x={45} y={45} r={40} /></div>
</div>;
const SHook: React.FC = () => {
  const ts = useS();
  const wIn = prog(ts, 0.1, 0.7, easeOut), wOut = prog(ts, 2.85, 3.3, easeIn);
  const swing = Math.sin(ts * 3.1) * 9 * (1 - 0.6 * prog(ts, 0.5, 2.5));
  const rowsOut = prog(ts, 7.95, 8.3);
  const back = prog(ts, 8.3, 8.85, easeOut);
  const wrK = prog(ts, 8.98, 9.5, easeInOut), wrFall = prog(ts, 9.85, 10.4, easeIn);
  const t1 = 1 - prog(ts, 2.9, 3.15), t2 = 1 - prog(ts, 8.0, 8.25);
  const FLOOR = 1340;
  return <Sc a={-1} b={11.55}>
    {t1 > 0 && <div style={{opacity: t1}}><Title at={0.12} y={262} kicker="LA QUESTION" kc={GOLD} text="Combien vaut la sécurité d'un travailleur ?" hl={{sécurité: GOLD}} fs={56} /></div>}
    {/* le travailleur et son étiquette « ? » */}
    {wOut < 1 && <div style={{position: 'absolute', left: 540 - 122 - 900 * wOut + (1 - wIn) * 260, top: FLOOR - 820, opacity: cl(wIn * 1.5) * (1 - wOut)}}>
      <Worker h={820} />
      {ts > 0.6 && <svg width={300} height={200} style={{position: 'absolute', left: 170, top: 210, overflow: 'visible'}}><path d={`M 0 0 Q 60 ${40 + swing} ${118 + swing * 0.6} ${96}`} stroke="#8A6400" strokeWidth={4} fill="none" opacity={prog(ts, 0.6, 0.8)} /></svg>}
      {ts > 0.6 && <div style={{position: 'absolute', left: 278, top: 260, transform: `scale(${Math.min(1.08, sp(ts, 0.62))})`, transformOrigin: '20px 50%'}}><PriceTag w={240} rot={18 + swing}>?</PriceTag></div>}
    </div>}
    <Ring at={1.92} cx={540} cy={FLOOR - 410} r={330} c={GOLD} dur={0.9} />
    {/* l'entreprise remplace, répare, achète */}
    {ts > 3.0 && t2 > 0 && <div style={{opacity: t2}}><Title at={3.25} y={262} kicker="UNE ENTREPRISE PEUT…" kc={NV} text="Remplacer, réparer, acheter" hl={{Remplacer: GR, réparer: GR, acheter: GR}} fs={56} /></div>}
    {rowsOut < 1 && <div style={{opacity: 1 - rowsOut}}>
      <Slide at={3.6} x={ROW_X} y={480} dx={220}><RowCard t1="Remplacer" t2="une machine" ok={4.85}>
        <div style={{position: 'absolute', left: 60 - 330 * prog(ts, 4.0, 4.5, easeIn), top: 22, opacity: 1 - prog(ts, 4.2, 4.5)}}><Obj n="machine-industrielle" size={180} gray={1} /></div>
        <div style={{position: 'absolute', left: 60 + 300 * (1 - prog(ts, 4.2, 4.75, easeOut)), top: 22}}><Obj n="machine-industrielle" size={180} /></div>
        {ts > 4.0 && ts < 4.6 && <div style={{position: 'absolute', left: 120, top: 70, fontSize: 64, fontWeight: 900, color: MUTE, opacity: 0.6}}>⇄</div>}
      </RowCard></Slide>
      <Slide at={4.95} x={ROW_X} y={730} dx={220}><RowCard t1="Réparer" t2="un bâtiment" ok={6.2}>
        <div style={{position: 'absolute', left: 50, top: 14}}><Building2D w={192} fix={prog(ts, 5.6, 6.05)} /></div>
        {ts > 5.2 && ts < 6.3 && <div style={{position: 'absolute', left: lerp(250, 150, prog(ts, 5.25, 5.75, easeOut)), top: lerp(20, 60, prog(ts, 5.25, 5.75)), opacity: prog(ts, 5.2, 5.35) * (1 - prog(ts, 6.05, 6.3)), transform: `rotate(${Math.sin(ts * 18) * 14}deg)`}}><Obj n="outils" size={110} /></div>}
      </RowCard></Slide>
      <Slide at={6.35} x={ROW_X} y={980} dx={220}><RowCard t1="Acheter" t2="de nouveaux équipements" ok={7.6}>
        <div style={{position: 'absolute', left: 60, top: 26}}><Obj n="chariot" size={190} /></div>
        {[['epi-casque', 6.95, 104], ['epi-gants', 7.15, 168]].map(([n, at, x]) => ts > (at as number) && <div key={n as string} style={{position: 'absolute', left: x as number, top: lerp(-110, 52, prog(ts, at as number, (at as number) + 0.3, easeIn)), opacity: prog(ts, at as number, (at as number) + 0.1)}}><Obj n={n as string} size={78} /></div>)}
      </RowCard></Slide>
    </div>}
    {/* mais une vie humaine ? */}
    {ts > 8.0 && <Title at={8.3} y={262} kicker="MAIS…" kc={RED} text="Peut-on réparer une vie humaine ?" hl={{vie: RED}} fs={54} />}
    {([['Machine', 8.3], ['Bâtiment', 8.42], ['Équipements', 8.54]] as [string, number][]).map(([l, at], i) => <Pop key={l} at={at} x={[95, 395, 695][i]} y={470} from={0.5}><div style={{width: 290, height: 74, borderRadius: 37, background: '#F2F7F3', border: `3px solid ${GR}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 800, fontSize: 30, color: INK, boxSizing: 'border-box'}}>{l} <span style={{color: GR, fontWeight: 900}}>✓</span></div></Pop>)}
    {ts > 8.3 && <div style={{position: 'absolute', left: 300 - 104 - (1 - back) * 500, top: FLOOR - 700, opacity: back}}><Worker h={700} /></div>}
    {ts > 8.98 && wrFall < 1 && <div style={{position: 'absolute', left: lerp(880, 420, wrK), top: lerp(620, 740, wrK) + wrFall * 420, opacity: prog(ts, 8.98, 9.15) * (1 - wrFall), transform: `rotate(${-30 + 40 * wrK + wrFall * 120 + (ts > 9.5 && ts < 9.85 ? Math.sin(ts * 40) * 8 : 0)}deg)`}}><Obj n="outils" size={150} /></div>}
    {wrFall < 1 && <div style={{opacity: 1 - wrFall}}><Cross at={9.74} x={495} y={815} r={62} /></div>}
    <Pop at={10.05} x={560} y={880} from={0.7} origin="50% 0%"><div style={{width: 460, height: 330, borderRadius: 26, background: '#0F1A2B', boxShadow: SHADOW, border: `6px solid ${ts > 10.72 ? RED : '#2B3B55'}`, boxSizing: 'border-box', padding: '14px 18px', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontWeight: 700, fontSize: 22, letterSpacing: 4, color: ts > 10.72 ? '#FF8A8A' : '#7FD9A8'}}>{ts > 10.72 ? 'ACCIDENT MORTEL' : 'APRÈS UN ACCIDENT…'}</div>
        <Obj n="coeur" size={56} gray={ts > 10.72 ? 1 : 0} />
      </div>
      <div style={{marginTop: 10}}><Ecg w={412} h={200} flat={10.72} /></div>
    </div></Pop>
    {ts > 11.0 && <div style={{position: 'absolute', left: 300, top: FLOOR - 40, transform: `translateX(-50%) scale(${Math.min(1.1, sp(ts, 11.0))})`}}><Tag c={RED} fs={30}>IRREMPLAÇABLE</Tag></div>}
  </Sc>;
};

/* ═════════════ 2 — explication : derrière chaque travailleur, une personne ═════════════ */
const FAM_POS: [FK, number, number, number][] = [['pere', 70, 470, 15.0], ['mere', 395, 470, 15.75], ['frere', 720, 470, 16.55], ['soeur', 70, 1040, 17.28], ['fils', 395, 1040, 18.25], ['fille', 720, 1040, 18.9]];
const FC_W = 290, FC_H = 240, MED: P2 = [540, 870];
const SExplication: React.FC = () => {
  const ts = useS();
  const aOut = prog(ts, 14.45, 14.8), bOut = prog(ts, 19.3, 19.6);
  const slide = prog(ts, 12.64, 13.3, easeInOut);
  const dusk = prog(ts, 22.9, 23.9, easeInOut);
  const walk = prog(ts, 20.55, 21.75, easeInOut);
  const t1 = 1 - prog(ts, 19.4, 19.65);
  return <Sc a={11.6} b={24.2}>
    {t1 > 0 && <div style={{opacity: t1}}><Title at={12.0} y={262} kicker="DERRIÈRE CHAQUE TRAVAILLEUR" kc={GOLD} text="…se trouve une personne" hl={{personne: GOLD}} fs={58} /></div>}
    {/* le travailleur s'écarte : une personne */}
    {aOut < 1 && <div style={{opacity: 1 - aOut}}>
      <div style={{position: 'absolute', left: lerp(540, 250, slide) - 113, top: 1330 - 760, opacity: prog(ts, 11.75, 12.1)}}><Worker h={760} /></div>
      <Pop at={12.95} x={740 - 210} y={880 - 210} from={0.4}><Avatar r={210} /></Pop>
      <Arrow at={13.44} x1={400} y1={880} x2={505} y2={880} c={GOLD} w={8} dash />
      {ts > 13.86 && <div style={{position: 'absolute', left: 740, top: 1150, transform: `translateX(-50%) scale(${Math.min(1.1, sp(ts, 13.86))})`}}><Tag c={GOLD} fs={34}>UNE PERSONNE</Tag></div>}
    </div>}
    {/* sa famille : père, mère, frère, sœur, fils, fille */}
    {ts > 14.5 && bOut < 1 && <div style={{opacity: 1 - bOut}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {FAM_POS.map(([k, x, y, at]) => { const k2 = prog(ts, at - 0.1, at + 0.3, easeOut); if (k2 <= 0) return null; const cx = x + FC_W / 2, cy = y + FC_H / 2; return <line key={k} x1={MED[0]} y1={MED[1]} x2={lerp(MED[0], cx, k2)} y2={lerp(MED[1], cy, k2)} stroke={FAM[k].top} strokeWidth={6} strokeDasharray="14 9" />; })}
      </svg>
      {FAM_POS.map(([k, x, y, at]) => <Pop key={k} at={at} x={x} y={y} from={0.5}><div style={{width: FC_W, height: FC_H, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderBottom: `9px solid ${FAM[k].top}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 12, boxSizing: 'border-box'}}>
        <Fam k={k} h={150} /><div style={{fontWeight: 900, fontSize: 34, color: INK, marginTop: 6}}>{FAM[k].l}</div>
      </div></Pop>)}
      <Pop at={14.6} x={MED[0] - 115} y={MED[1] - 115} from={0.4}><WorkerMedal r={115} c={GOLD} /></Pop>
    </div>}
    {/* le trajet : partir le matin, être attendu le soir */}
    {ts > 19.6 && <Title at={19.9} y={262} kicker="QUAND IL PART TRAVAILLER" kc={NV} text="Sa famille l'attend le soir" hl={{soir: GOLD}} fs={58} />}
    {ts > 19.65 && (() => { const k = prog(ts, 19.65, 20.05, easeOut); const px = lerp(330, 730, walk); return <div style={{position: 'absolute', left: 60, top: 470, width: 960, height: 830, borderRadius: 32, overflow: 'hidden', boxShadow: SHADOW, opacity: k, transform: `scale(${0.94 + 0.06 * k})`}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #BFE3FF 0%, #F2FAFF 70%)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1E2A55 0%, #5B4A7A 45%, #F0A35E 75%)', opacity: dusk}} />
      <div style={{position: 'absolute', left: 70, top: 40 + dusk * 60, opacity: 1 - dusk}}><Obj n="soleil" size={130} /></div>
      <svg width={140} height={140} viewBox="0 0 100 100" style={{position: 'absolute', left: 760, top: 40 + (1 - dusk) * 60, opacity: dusk}}><circle cx={50} cy={50} r={36} fill="#FFF3C4" style={{filter: 'drop-shadow(0 0 14px #FFE38A)'}} /><circle cx={66} cy={40} r={32} fill="#3A3A6E" /></svg>
      {ts > 20.3 && <div style={{position: 'absolute', left: 215, top: 82, opacity: prog(ts, 20.3, 20.55) * (1 - dusk), transform: `scale(${Math.min(1.1, sp(ts, 20.3))})`, transformOrigin: '0 50%'}}><Tag c={GOLD} fs={30}>LE MATIN</Tag></div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 590, bottom: 0, background: '#CFD8C2'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 590, bottom: 0, background: '#2A2F45', opacity: dusk * 0.45}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, height: 60, background: '#8F99A6'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 666, height: 0, borderTop: '8px dashed rgba(255,255,255,0.85)'}} />
      <div style={{position: 'absolute', left: 40, top: 360}}><Obj n="maison" size={250} /></div>
      <div style={{position: 'absolute', left: 670, top: 350}}><Obj n="usine" size={260} /></div>
      <div style={{position: 'absolute', left: 165, top: 728, transform: 'translateX(-50%)'}}><Tag c={NV} fs={26}>DOMICILE</Tag></div>
      <div style={{position: 'absolute', left: 800, top: 728, transform: 'translateX(-50%)'}}><Tag c={NV} fs={26}>TRAVAIL</Tag></div>
      {ts > 20.4 && <div style={{position: 'absolute', left: px - 60 - 37, top: 690 - 150, opacity: prog(ts, 20.4, 20.6) * (1 - prog(ts, 21.75, 22.0))}}><Person2D h={150} walk={walk > 0 && walk < 1 ? (ts * 1.9) % 1 : 0} /></div>}
      {([['mere', 70, 22.63], ['fils', 140, 22.75], ['fille', 205, 22.87]] as [FK, number, number][]).map(([k, x, at]) => <Pop key={k} at={at} x={x} y={690 - 130} from={0.4} origin="50% 100%"><Fam k={k} h={130} /></Pop>)}
      {ts > 23.5 && (() => { const dk = prog(ts, 23.5, 24.1, easeInOut); return <svg width={960} height={830} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs><mask id="vstArc"><path d="M 760 380 Q 470 120 260 360" fill="none" stroke="#fff" strokeWidth={20} pathLength={1} strokeDasharray={`${dk} 1`} /></mask></defs>
        <path d="M 760 380 Q 470 120 260 360" fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray="20 14" mask="url(#vstArc)" />
        {dk > 0.95 && <polygon points="260,360 262,326 290,346" fill={GOLD} />}
      </svg>; })()}
      {ts > 24.08 && <div style={{position: 'absolute', left: 480, top: 175, transform: `translateX(-50%) scale(${Math.min(1.1, sp(ts, 24.08))})`}}><Tag c={GOLD} fs={34}>LE SOIR</Tag></div>}
      <Pop at={24.12} x={250} y={470} from={0.3}><Obj n="coeur" size={80} /></Pop>
    </div>; })()}
  </Sc>;
};

/* ═════════════ 3 — schéma en volume : la balance ═════════════ */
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
/** case d'une conséquence ou d'une action : pastille couleur + icône + libellé */
const Cell: React.FC<{at: number; x: number; y: number; w: number; c: string; ico: React.ReactNode; ok?: number; children: React.ReactNode}> = ({at, x, y, w, c, ico, ok, children}) => <Slide at={at} x={x} y={y} dx={120}><div style={{position: 'relative', width: w, height: 128, borderRadius: 20, background: '#F7F9FC', borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', boxSizing: 'border-box'}}>
  <div style={{width: 84, height: 84, borderRadius: 18, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{ico}</div>
  <div style={{flex: 1, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.12}}>{children}</div>
  {ok !== undefined && <div style={{position: 'relative', width: 54, height: 54, flexShrink: 0}}><Check at={ok} x={27} y={27} r={25} /></div>}
</div></Slide>;
const WIco: React.FC<{n: string}> = ({n}) => <div style={{width: 70, height: 70, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={66} /></div>;
/** cote verticale : l'écart de hauteur entre les deux plateaux */
const VCote: React.FC<{at: number; out: number; x: number; y1: number; y2: number; x1: number; x2: number; c?: string; label: string}> = ({at, out, x, y1, y2, x1, x2, c = RED, label}) => {
  const ts = useS();
  if (ts < at || ts > out + 0.3) return null;
  const k = prog(ts, at, at + 0.45, easeOut), q = 1 - prog(ts, out, out + 0.3);
  const m = (y1 + y2) / 2, a = lerp(m, y1, k), b = lerp(m, y2, k);
  return <div style={{opacity: q}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      <line x1={x1} y1={y1} x2={x + 30} y2={y1} stroke={c} strokeWidth={3} strokeDasharray="8 7" opacity={k} /><line x1={x2} y1={y2} x2={x + 30} y2={y2} stroke={c} strokeWidth={3} strokeDasharray="8 7" opacity={k} />
      <line x1={x} y1={a + 14} x2={x} y2={b - 14} stroke={c} strokeWidth={5} />
      <polygon points={`${x},${a} ${x - 11},${a + 22} ${x + 11},${a + 22}`} fill={c} /><polygon points={`${x},${b} ${x - 11},${b - 22} ${x + 11},${b - 22}`} fill={c} />
    </svg>
    <div style={{position: 'absolute', left: x - 18, top: m, transform: `translate(-100%, -50%) scale(${0.7 + 0.3 * k})`, transformOrigin: '100% 50%', opacity: prog(ts, at + 0.2, at + 0.45)}}><Tag c={c} fs={24}>{label}</Tag></div>
  </div>;
};
const S3D: React.FC = () => {
  const ts = useS();
  if (ts < B3.start - 0.1 || ts > B3.end + 0.5) return null;
  const vis = (a: number, b: number) => ts >= a - 0.25 && ts < b + 0.35;
  const fo = (a: number, b: number) => prog(ts, a - 0.25, a + 0.1) * (1 - prog(ts, b, b + 0.35));
  const T = (a: number, b: number, node: React.ReactNode) => vis(a, b) ? <div style={{opacity: fo(a, b)}}>{node}</div> : null;
  const pl = panPt(ts, -1, 0.26), pr = panPt(ts, 1, 0.26);
  return <Sc a={B3.start - 0.05} b={B3.end}>
    <Balance3D ts={ts} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 450, background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.86) 55%, rgba(255,255,255,0) 100%)'}} />
    {/* titres */}
    {T(24.7, 30.7, <Title at={24.95} y={262} kicker="SANTÉ ET SÉCURITÉ AU TRAVAIL" kc={NV} text="Jamais de simples dépenses" hl={{Jamais: RED}} fs={56} />)}
    {T(31.0, 38.2, <Title at={31.08} y={262} kicker="UN ACCIDENT GRAVE" kc={RED} text="Des conséquences considérables" hl={{considérables: RED}} fs={54} />)}
    {T(38.55, 42.75, <Title at={38.61} y={262} kicker="POURQUOI ATTENDRE ?" kc={GOLD} text="Investir dans la prévention" hl={{prévention: GR}} fs={56} />)}
    {T(42.85, 45.2, <Title at={42.92} y={262} kicker="POURQUOI NÉGLIGER…" kc={GOLD} text="…les équipements de protection ?" hl={{protection: GR}} fs={52} />)}
    {T(45.25, 47.75, <Title at={45.32} y={262} kicker="POURQUOI TOLÉRER…" kc={GOLD} text="…des situations dangereuses ?" hl={{dangereuses: RED}} fs={52} />)}
    {T(47.82, 50.25, <Title at={47.89} y={262} kicker="POURQUOI IGNORER…" kc={GOLD} text="…les alertes des travailleurs ?" hl={{alertes: RED}} fs={52} />)}
    {T(50.45, 52.45, <Title at={50.53} y={262} kicker="LA SÉCURITÉ" kc={NV} text="N'est pas une option" hl={{option: RED}} fs={60} />)}
    {T(52.5, B3.end, <Title at={52.55} y={262} kicker="C'EST UNE EXIGENCE" kc={GR} text="Humaine, organisationnelle et professionnelle" hl={{Humaine: GR, organisationnelle: GR, professionnelle: GR}} fs={38} />)}
    {/* montage de la balance */}
    <Callout at={B3.socle + 0.35} out={28.7} p={partPt(ts, 'socle')} dx={140} dy={20} c={NV}>SOCLE</Callout>
    <Callout at={B3.col + 0.4} out={28.7} p={partPt(ts, 'colonne')} dx={170} dy={30} c={NV}>COLONNE</Callout>
    <Callout at={B3.beam + 0.35} out={28.7} p={partPt(ts, 'fleau')} dx={90} dy={-110} c={NV}>FLÉAU</Callout>
    <Callout at={B3.beam + 0.6} out={28.7} p={partPt(ts, 'cadran')} dx={-150} dy={-90} c={RED} fs={22}>AIGUILLE</Callout>
    <Callout at={B3.panR + 0.35} out={28.7} p={partPt(ts, 'panL')} dx={40} dy={150} c={GOLD}>PLATEAUX</Callout>
    {/* « de simples dépenses » ? */}
    <Callout at={29.75} out={30.75} p={itemPt(ts, 'coins')} dx={60} dy={-170} c={GOLD} fs={26}><span style={{position: 'relative'}}>DE SIMPLES DÉPENSES ?<Strike at={30.3} /></span></Callout>
    {/* l'accident grave et ses conséquences */}
    <Callout at={31.45} out={38.2} p={itemPt(ts, 'acc', -0.3)} dx={-60} dy={-190} c={RED} fs={22}>ACCIDENT GRAVE</Callout>
    <VCote at={37.3} out={38.25} x={1010} x1={pl[0] + 120} x2={pr[0] + 120} y1={pl[1]} y2={pr[1]} label="DÉSÉQUILIBRE" />
    <Panel a={31.15} b={38.3} c={RED} kicker="CE QUE PEUT ENTRAÎNER UN ACCIDENT GRAVE">
      <EqTile at={31.25} x={70} y={TY} w={240} h={TH} l="Accident grave" c={C_ACC}><div style={{width: 130, height: 130, borderRadius: 22, background: C_ACC, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n="danger" size={104} /></div></EqTile>
      <Arrow at={31.6} x1={318} y1={TY + TH / 2} x2={372} y2={TY + TH / 2} c={RED} w={8} dur={0.3} />
      <Cell at={32.1} x={380} y={TY} w={310} c={C_FAM} ico={<WIco n="maison" />}>Une famille bouleversée</Cell>
      <Cell at={33.54} x={700} y={TY} w={310} c={C_ENT} ico={<WIco n="usine" />}>Une entreprise désorganisée</Cell>
      <Cell at={35.9} x={380} y={TY + 142} w={310} c={C_HUM} ico={<WIco n="coeur" />}>Conséquences humaines</Cell>
      <Cell at={36.6} x={700} y={TY + 142} w={310} c={C_ECO} ico={<Coins2D s={70} />}>Conséquences économiques</Cell>
    </Panel>
    {/* méthode : agir avant l'accident */}
    <Callout at={39.9} out={41.1} p={itemPt(ts, 'acc', -0.3)} dx={-60} dy={-190} c={RED} fs={22}>ATTENDRE L'ACCIDENT ?</Callout>
    <Callout at={B3.prev + 0.5} out={B3.helm} p={itemPt(ts, 'prev')} dx={-20} dy={-170} c={C_PREV} fs={20}>PRÉVENTION</Callout>
    <Callout at={B3.helm + 0.5} out={B3.cone} p={itemPt(ts, 'helm')} dx={-20} dy={-170} c={GOLD} fs={20}>PROTECTION</Callout>
    <Callout at={B3.cone + 0.5} out={B3.beac} p={itemPt(ts, 'cone')} dx={-20} dy={-170} c="#E05A0C" fs={20}>BALISAGE</Callout>
    <Callout at={B3.beac + 0.5} out={50.4} p={itemPt(ts, 'beac')} dx={-20} dy={-150} c={RED} fs={20}>ALERTE</Callout>
    <Panel a={38.75} b={50.2} c={GR} kicker="AGIR AVANT L'ACCIDENT">
      {([[70, TY, 41.24], [550, TY, 43.88], [70, TY + 142, 46.34], [550, TY + 142, 48.96]] as [number, number, number][]).map(([x, y, at], i) => ts < at + 0.3 && <div key={i} style={{position: 'absolute', left: x, top: y, width: 460, height: 128, borderRadius: 20, border: '4px dashed #C5CEDA', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', opacity: prog(ts, 38.9 + i * 0.12, 39.2 + i * 0.12) * (1 - prog(ts, at, at + 0.3))}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: '#EEF2F7', color: '#9AA6B8', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        <div style={{flex: 1, height: 14, borderRadius: 7, background: '#EEF2F7'}} />
      </div>)}
      <Cell at={41.24} x={70} y={TY} w={460} c={C_PREV} ico={<WIco n="bouclier" />} ok={42.2}>Investir dans la prévention</Cell>
      <Cell at={43.88} x={550} y={TY} w={460} c={GOLD} ico={<WIco n="epi-casque" />} ok={44.6}>Fournir les équipements de protection</Cell>
      <Cell at={46.34} x={70} y={TY + 142} w={460} c="#E05A0C" ico={<WIco n="danger" />} ok={47.0}>Corriger les situations dangereuses</Cell>
      <Cell at={48.96} x={550} y={TY + 142} w={460} c={RED} ico={<WIco n="main-levee" />} ok={49.7}>Écouter les alertes des travailleurs</Cell>
    </Panel>
    {/* exigences : vue éclatée verticale */}
    <Callout at={B3.ex1 + 0.04} out={55.9} p={partPt(ts, 'fleau')} dx={30} dy={-85} c={GR} fs={22}><Two k="EXIGENCE">ORGANISATIONNELLE</Two></Callout>
    <Callout at={53.24} out={55.9} p={partPt(ts, 'panL')} dx={-20} dy={150} c={GR} fs={22}><Two k="EXIGENCE">HUMAINE</Two></Callout>
    <Callout at={55.2} out={55.9} p={partPt(ts, 'socle')} dx={60} dy={-80} c={GR} fs={22}><Two k="EXIGENCE">PROFESSIONNELLE</Two></Callout>
  </Sc>;
};

/* ═════════════ 4 — terrain : une entreprise performante protège ═════════════ */
const STerrain: React.FC = () => {
  const ts = useS();
  const arc = prog(ts, 58.98, 59.55, easeInOut);
  return <Sc a={57.2} b={61.95}>
    <Title at={57.35} y={262} kicker="UNE ENTREPRISE PERFORMANTE" kc={GR} text="Protège les femmes et les hommes" hl={{Protège: GR}} fs={54} />
    <PhotoCard n="photo-equipe-chantier" at={57.45} x={60} y={480} w={960} h={560} c={GR} pos="50% 40%" />
    {ts > 58.98 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d="M 100 1030 A 440 440 0 0 1 980 1030" fill={`${GR}22`} stroke={GR} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${arc} 1`} style={{filter: `drop-shadow(0 0 12px ${GR})`}} />
    </svg>}
    <Pop at={59.2} x={540 - 60} y={530} from={0.3}><div style={{width: 120, height: 120, borderRadius: 60, background: '#fff', boxShadow: SHADOW, border: `6px solid ${GR}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><Obj n="bouclier" size={90} /></div></Pop>
    {ts > 59.64 && <div style={{position: 'absolute', left: 100, top: 960, transform: `scale(${Math.min(1.1, sp(ts, 59.64))})`, transformOrigin: '0 50%'}}><Tag c={GR} fs={30}>LES FEMMES</Tag></div>}
    {ts > 60.14 && <div style={{position: 'absolute', left: 980, top: 960, transform: `translateX(-100%) scale(${Math.min(1.1, sp(ts, 60.14))})`, transformOrigin: '100% 50%'}}><Tag c={GR} fs={30}>LES HOMMES</Tag></div>}
    <Pop at={57.6} x={75} y={1080} from={0.5}><Tile n="hausse" l="Performante" w={270} h={250} fs={30} c={NV} /></Pop>
    <Op at={58.7} x={375} y={1205} s="+" />
    <Pop at={58.98} x={405} y={1080} from={0.5}><Tile n="bouclier" l="Qui protège" w={270} h={250} fs={30} c={GR} /></Pop>
    <Op at={60.6} x={705} y={1205} s="→" c={GOLD} fs={64} />
    <Pop at={61.38} x={735} y={1080} from={0.5}><Tile n="trophee" l="Sa réussite" w={270} h={250} fs={30} c={GOLD} ok={61.6} /></Pop>
  </Sc>;
};

/* ═════════════ 5 — audit : la grille des priorités ═════════════ */
const RY = [600, 765, 930, 1095];
const OPS: [string, string, number][] = [['Production', 'usine', 62.55], ['Livraisons', 'camion', 62.75], ['Rendement', 'hausse', 63.0]];
const Stamp: React.FC<{x: number; y: number; at: number; k: string; text: string; c?: string}> = ({x, y, at, k, text, c = GR}) => {
  const ts = useS();
  if (ts < at) return null;
  const q = prog(ts, at, at + 0.22, easeIn), s = lerp(2.2, 1, q);
  return <div style={{position: 'absolute', left: x - 330, top: y - 80, width: 660, zIndex: 30, opacity: Math.min(q * 1.4, 1), transform: `rotate(-7deg) scale(${s})`}}>
    <div style={{border: `9px double ${c}`, borderRadius: 16, padding: '12px 20px', background: 'rgba(255,255,255,0.92)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}>
      <div style={{fontWeight: 800, fontSize: 22, letterSpacing: 5, color: c}}>{k}</div>
      <div style={{fontWeight: 900, fontSize: 56, color: c, lineHeight: 1.05}}>{text}</div>
    </div>
  </div>;
};
const SAudit: React.FC = () => {
  const ts = useS();
  const shift = prog(ts, 64.87, 65.35, easeInOut);
  const t1 = 1 - prog(ts, 64.7, 64.95);
  const secK = prog(ts, 64.95, 65.45, easeOut);
  return <Sc a={61.95} b={70}>
    {t1 > 0 && <div style={{opacity: t1}}><Title at={62.3} y={262} kicker="LES PRIORITÉS" kc={NV} text="L'opérationnel peut attendre" hl={{attendre: GOLD}} fs={56} /></div>}
    {ts > 64.8 && <Title at={64.95} y={262} kicker="LA SÉCURITÉ HUMAINE" kc={GR} text="Ne doit jamais être sacrifiée" hl={{jamais: RED}} fs={56} />}
    <Pop at={62.1} x={70} y={460} from={0.85} origin="50% 0%"><div style={{width: 940, height: 860, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${NV}`, boxSizing: 'border-box', padding: '16px 26px'}}>
      <div style={{fontWeight: 700, fontSize: 21, letterSpacing: 4, color: MUTE}}>GRILLE DES PRIORITÉS</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{fontWeight: 900, fontSize: 34, color: NV}}>Atelier de production</div>
        <div style={{fontWeight: 700, fontSize: 17, letterSpacing: 2, color: GOLD, border: `2px solid ${GOLD}`, borderRadius: 8, padding: '1px 8px'}}>SITUATION D'EXEMPLE</div></div>
    </div></Pop>
    {OPS.map(([l, n, at], i) => { const y = lerp(RY[i], RY[i + 1], shift); return <Slide key={l} at={at} x={100} y={y} dx={100}><div style={{width: 880, height: 150, borderRadius: 20, background: '#F6F8FB', display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', boxSizing: 'border-box', opacity: 1 - 0.25 * shift}}>
      <Obj n={n} size={96} /><div style={{flex: 1, fontWeight: 800, fontSize: 36, color: INK}}>{l}</div>
      {ts > 63.92 + i * 0.12 && <div style={{display: 'flex', alignItems: 'center', gap: 8, background: '#FFF6DC', border: `3px solid ${GOLD}`, borderRadius: 14, padding: '6px 14px', fontWeight: 800, fontSize: 24, color: '#8A6400', transform: `scale(${Math.min(1.1, sp(ts, 63.92 + i * 0.12))})`}}><Obj n="sablier" size={40} />PEUT ATTENDRE</div>}
    </div></Slide>; })}
    {ts > 64.95 && <div style={{position: 'absolute', left: 100 - (1 - secK) * 300, top: RY[0], opacity: secK}}><div style={{width: 880, height: 150, borderRadius: 20, background: '#F1FAF3', border: `4px solid ${GR}`, boxShadow: `0 0 0 ${6 + 4 * Math.sin(ts * 6)}px ${GR}22`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', boxSizing: 'border-box'}}>
      <Obj n="cadenas" size={96} /><div style={{flex: 1, fontWeight: 900, fontSize: 38, color: NV}}>Sécurité humaine</div>
      {ts > 66.26 && <div style={{background: RED, color: '#fff', borderRadius: 14, padding: '8px 18px', fontWeight: 900, fontSize: 28, letterSpacing: 2, transform: `scale(${Math.min(1.1, sp(ts, 66.26))})`}}>JAMAIS</div>}
    </div></div>}
    <Stamp x={560} y={1225} at={66.94} k="LA SÉCURITÉ HUMAINE" text="JAMAIS SACRIFIÉE" />
  </Sc>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ═════════════ */
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · COMBIEN VAUT LA SÉCURITÉ ?'], [o(11.6), '01', 'EXPLICATION · DERRIÈRE CHAQUE TRAVAILLEUR'],
  [o(24.25), '02', 'SCHÉMA · DÉPENSE OU PRÉVENTION ?'], [o(38.3), '03', "MÉTHODE · AGIR AVANT L'ACCIDENT"], [o(50.1), '04', 'EXIGENCES · PAS UNE OPTION'],
  [o(56.9), '05', 'TERRAIN · UNE ENTREPRISE PERFORMANTE'], [o(62.0), '06', 'AUDIT · LES PRIORITÉS']];
/** PDCA : planifier (comprendre l'enjeu), faire (agir avant l'accident), vérifier (l'audit), agir (la priorité fixée) */
const AT_PDCA: [number, number][] = [[0, 0], [o(38.3), 1], [o(62.0), 2], [o(66.0), 3]];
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
const PART_C: [number, string][] = [[0, NV], [11.6, GOLD], [24.25, NV], [30.9, RED], [38.3, GR], [50.1, RED], [52.5, GR], [56.9, GR], [62.0, NV], [64.87, RED]];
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
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Irremplaçable', at: o(8.2)}, {n: '2', s: 'La personne', at: o(11.7)}, {n: '3', s: 'Le soir', at: o(19.4)},
  {n: '4', s: 'Dépenses', at: o(24.3)}, {n: '5', s: 'Accident', at: o(30.9)}, {n: '6', s: 'Prévention', at: o(38.3)}, {n: '7', s: 'Exigences', at: o(50.1)},
  {n: '8', s: 'Performance', at: o(56.9)}, {n: '★', s: 'Priorités', at: o(62.0)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(11.6) - 0.8, [['Code du travail', 'Art. L4121-1', 'Assurer la sécurité et protéger la santé des travailleurs'], ['OIT', '2022 · Principe fondamental', 'Un milieu de travail sûr et salubre']], 'Politique SST signée par la direction'],
  [o(11.6) + 1.2, o(24.25) - 0.8, [['Sécurité sociale', 'Art. L452-1', "Faute inexcusable : indemnisation de la victime et de ses ayants droit"], ['ISO 45001', '§ 5.1', 'Leadership et engagement de la direction']], 'Analyse de chaque accident du travail'],
  [o(24.25) + 1.2, o(38.3) - 0.8, [['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention'], ['ISO 45001', '§ 6.1.2', 'Identification des dangers et évaluation des risques']], "Plan d'actions de prévention"],
  [o(38.3) + 1.2, o(50.1) - 0.8, [['Code du travail', 'Art. R4321-4', 'EPI appropriés mis à disposition des travailleurs'], ['Code du travail', 'Art. L4131-1', "Droit d'alerte en cas de danger grave et imminent"]], 'Registre des dangers graves et imminents'],
  [o(50.1) + 1.2, o(62.0) - 0.8, [['ISO 45001', '§ 5.4', 'Consultation et participation des travailleurs'], ['ISO 45001', '§ 9.1', 'Surveillance et évaluation de la performance SST']], 'Indicateurs SST suivis'],
  [o(62.0) + 1.2, OUTRO_AT - 0.2, [['Code du travail', 'Art. L4121-3', 'Évaluation des risques professionnels'], ['ISO 45001', '§ 5.2', 'Politique SST : conditions de travail sûres et saines']], 'DUERP à jour'],
];
const IRIS: [number, string, string, string, number][] = [[o(11.6), '01', 'Derrière chaque travailleur', '', 0], [o(24.25), '02', 'Dépense ou prévention ?', '', 1], [o(56.9), '03', 'Une entreprise performante', '', 2]];
const LEAK = [11.7, 24.3, 38.3, 57.4, 62.0];
const NEON: [number, string][] = [[8.9, NV], [12.2, GOLD], [20.0, GOLD], [25.0, NV], [31.3, RED], [39.0, GR], [50.7, RED], [52.8, GR], [57.6, GR], [62.6, NV], [65.0, RED]];
const SLAM: [number, string, string][] = [[13.86, 'UNE PERSONNE', GOLD], [37.3, 'CONSIDÉRABLES', RED], [51.82, 'PAS UNE OPTION', RED], [66.26, 'JAMAIS', RED]];
const SCENE_A = [-1, 11.6, 57.2, 61.95];
const IMPACT = [10.72, 31.3, 66.94];

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GR}}>SANTÉ ET SÉCURITÉ AU TRAVAIL</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 415, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 84, lineHeight: 1.02, color: NV}}>Combien vaut<br />la sécurité d'un<br />travailleur ?</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Pas une simple dépense</div></div>
  <div style={{position: 'absolute', left: 540 - 330, top: 870}}><Balance2D w={660} tilt={9} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: '#7E8796'}}>Prévenir <span style={{color: GR}}>avant l'accident</span></div>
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
  {at: 0.15, s: 'sfx/swish', v: 0.25}, {at: 0.62, s: 'sfx/pop', v: 0.22}, {at: 1.92, s: 'sfx/click', v: 0.2}, {at: 2.9, s: 'soft-whoosh', v: 0.22, dur: 1},
  {at: 3.6, s: 'sfx/swish', v: 0.22}, {at: 4.15, s: 'soft-whoosh', v: 0.2, dur: 0.8}, {at: 4.85, s: 'validation', v: 0.2}, {at: 4.95, s: 'sfx/swish', v: 0.22}, {at: 5.3, s: 'sfx/click', v: 0.18}, {at: 5.5, s: 'sfx/click', v: 0.18},
  {at: 6.2, s: 'validation', v: 0.2}, {at: 6.35, s: 'sfx/swish', v: 0.22}, {at: 7.2, s: 'sfx/pop', v: 0.2}, {at: 7.4, s: 'sfx/pop', v: 0.2}, {at: 7.6, s: 'validation', v: 0.2},
  {at: 8.3, s: 'sfx/pop', v: 0.2}, {at: 8.42, s: 'sfx/pop', v: 0.2}, {at: 8.54, s: 'sfx/pop', v: 0.2}, {at: 8.98, s: 'soft-whoosh', v: 0.22, dur: 0.8}, {at: 9.74, s: 'sfx/thud', v: 0.35},
  {at: 10.05, s: 'sfx/pop', v: 0.2}, {at: 10.0, s: 'riser', v: 0.2, dur: 0.75}, {at: 10.72, s: 'bass-hit', v: 0.3}, {at: 11.0, s: 'sfx/pop', v: 0.22},
  {at: 12.7, s: 'sfx/swish', v: 0.22}, {at: 12.95, s: 'sfx/pop', v: 0.22}, {at: 13.44, s: 'sfx/click', v: 0.2}, {at: 14.6, s: 'sfx/pop', v: 0.2},
  ...[15.0, 15.75, 16.55, 17.28, 18.25, 18.9].map((a) => ({at: a, s: 'sfx/pop', v: 0.2})),
  {at: 19.7, s: 'sfx/swish', v: 0.22}, {at: 20.3, s: 'sfx/pop', v: 0.2}, {at: 20.55, s: 'soft-whoosh', v: 0.18, dur: 1.2}, {at: 22.63, s: 'sfx/pop', v: 0.2}, {at: 22.9, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 24.08, s: 'validation', v: 0.2},
  {at: B3.socle + 0.4, s: 'sfx/thud', v: 0.35}, {at: B3.col, s: 'soft-whoosh', v: 0.2, dur: 0.8}, {at: B3.beam + 0.4, s: 'sfx/thud', v: 0.3}, {at: B3.panL + 0.4, s: 'sfx/thud', v: 0.25}, {at: B3.panR + 0.4, s: 'sfx/thud', v: 0.25},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({at: B3.coins + 0.45 + i * 0.1, s: 'sfx/click', v: 0.16})), {at: 30.3, s: 'sfx/swish', v: 0.2},
  {at: B3.acc + 0.45, s: 'bass-hit', v: 0.28}, {at: B3.fam + 0.45, s: 'sfx/thud', v: 0.3}, {at: B3.ent + 0.45, s: 'sfx/thud', v: 0.3}, {at: B3.hum + 0.45, s: 'sfx/thud', v: 0.28}, {at: B3.eco + 0.45, s: 'sfx/thud', v: 0.28},
  {at: 32.1, s: 'sfx/swish', v: 0.18}, {at: 33.54, s: 'sfx/swish', v: 0.18}, {at: 38.3, s: 'soft-whoosh', v: 0.2, dur: 1.2},
  {at: B3.coinsOut, s: 'soft-whoosh', v: 0.2, dur: 0.8}, {at: B3.prev + 0.45, s: 'sfx/thud', v: 0.3}, {at: 42.2, s: 'validation', v: 0.2}, {at: B3.helm + 0.45, s: 'sfx/thud', v: 0.28}, {at: 44.6, s: 'validation', v: 0.2},
  {at: B3.cone + 0.45, s: 'sfx/thud', v: 0.28}, {at: 47.0, s: 'validation', v: 0.2}, {at: B3.beac + 0.45, s: 'sfx/thud', v: 0.28}, {at: 49.15, s: 'alarme', v: 0.08, dur: 0.9}, {at: 49.7, s: 'validation', v: 0.2},
  {at: B3.dis, s: 'soft-whoosh', v: 0.22, dur: 1}, {at: B3.ex0, s: 'riser', v: 0.2, dur: 0.8}, {at: 53.24, s: 'validation', v: 0.2}, {at: 53.92, s: 'validation', v: 0.2}, {at: 55.2, s: 'validation', v: 0.2},
  {at: B3.r0, s: 'soft-whoosh', v: 0.2, dur: 0.8}, ...[0, 0.12, 0.24].map((d) => ({at: B3.r1 + d, s: 'sfx/click', v: 0.18})),
  {at: 57.6, s: 'sfx/pop', v: 0.2}, {at: 58.7, s: 'sfx/pop', v: 0.2}, {at: 58.98, s: 'soft-whoosh', v: 0.2, dur: 0.8}, {at: 59.64, s: 'sfx/pop', v: 0.2}, {at: 60.14, s: 'sfx/pop', v: 0.2}, {at: 61.38, s: 'validation', v: 0.22},
  {at: 62.1, s: 'page', v: 0.22}, {at: 62.55, s: 'sfx/swish', v: 0.2}, {at: 62.75, s: 'sfx/swish', v: 0.2}, {at: 63.0, s: 'sfx/swish', v: 0.2}, ...[0, 0.12, 0.24].map((d) => ({at: 63.92 + d, s: 'sfx/click', v: 0.2})),
  {at: 64.95, s: 'soft-whoosh', v: 0.22, dur: 1}, {at: 66.94, s: 'tampon', v: 0.45},
  ...LEAK.map((a) => ({at: a, s: 'soft-whoosh', v: 0.15, dur: 1})), ...SLAM.map(([a]) => ({at: a, s: 'deep-hit', v: 0.3})),
];
const OLD_CUES = [...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})), {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3}];

export const ValeurSecuriteTravailleur: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.94}>
      <SHook /><SExplication />
      <STerrain /><SAudit />
    </Cam>
    <S3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(10.3), o(11.6)], [o(31.0), o(33.0)], [o(36.8), o(38.3)]]} /><Glitch at={[o(10.72)]} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-valeur-securite-travailleur.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: c.v * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
