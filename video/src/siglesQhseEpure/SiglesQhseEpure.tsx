import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';

/**
 * « SST, HSE, SHE, EHS : quelle différence ? » (3 min 28) — montage de la vidéo indonésienne d'origine repris
 * scène par scène en français, sur la voix française fournie (corrigée pour dire « SHE » aux trois endroits),
 * dans le modèle UNIVERSNORMES épuré : fond blanc, police Cambria / Caladea, bordure barrière, logo + panneau PDCA,
 * roues de Deming dans les coins, transitions « Iris de Deming » aux chapitres.
 * Les scènes sont écrites en temps de la voix (horloge `useS`) ; la voix démarre à P = 1,0 s, après la couverture.
 */
const P = 1.0;
const o = (x: number) => x + P;
const useS = () => useT() - P;
const NV = '#0D2B5E', NV2 = '#143D84', GR = '#2E9E46', MUTE = '#8A93A3', INK = '#14213D', RED = '#D7263D', OR = '#E07A12';
const SHADOW = '0 18px 44px rgba(14,42,92,0.13), 0 3px 10px rgba(14,42,92,0.06)';
const cl = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const sp = (t: number, at: number, k = 7, w = 13) => { const x = t - at; return x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x); };

/* ancres des iris (temps de la voix), dans les silences qui précèdent chaque partie */
const I1 = 13.85, I2 = 41.75, I3 = 85.7, I4 = 113.2, I5 = 140.3, CONC = 181.1, END = 201.9;
const OUTRO_AT = o(END);
export const SIGLES_QHSE_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const IRIS: [number, string, string, string, number][] = [
  [o(I1), '01', 'SST', '', 1], [o(I2), '02', 'HSE', '', 2], [o(I3), '03', 'SHS ou SHE', '', 3],
  [o(I4), '04', 'EHS', '', 0], [o(I5), '05', 'Tableau comparatif', '', 1], [OUTRO_AT, '', '', '', -1],
];
const CHAP: [number, string, string][] = [[0, '', 'SST · HSE · SHE · EHS'], [o(I1), '01', 'SST'], [o(I2), '02', 'HSE'], [o(I3), '03', 'SHE'], [o(I4), '04', 'EHS'], [o(I5), '05', 'TABLEAU COMPARATIF'], [o(CONC), '06', 'CONCLUSION']];

/* ═════════════ objets réels (fournis) ou pictogrammes provisoires ═════════════ */
const OBJ = new Set<string>(['casque', 'danger', 'globe', 'grue', 'usine', 'ouvrier', 'agent-hse', 'clipboard', 'balance', 'medaille', 'vapeur', 'gants', 'lunettes', 'chaussure', 'equipe',
  'stethoscope', 'code-travail', 'immeuble-chantier', 'viaduc', 'gilet', 'harnais', 'coeur', 'hygiene', 'feuille', 'arbre', 'goutte', 'raffinerie', 'surete', 'canalisation-fuite',
  'mer', 'sol', 'population', 'camion-minier', 'chaine-production', 'produits-conso', 'station-epuration', 'qualite-air', 'recyclage', 'ecusson', 'bulle-commentaire']);
const FB: Record<string, string> = {
  stethoscope: 'stethoscope', 'code-travail': 'livres', 'immeuble-chantier': 'chantier', viaduc: 'route', gilet: 'gilet', harnais: 'echelle',
  coeur: 'coeur', hygiene: 'savon', feuille: 'feuille', arbre: 'arbre', goutte: 'goutte', raffinerie: 'usine', surete: 'cadenas',
  mer: 'poisson', sol: 'pousse', population: 'enfants', 'camion-minier': 'camion', 'chaine-production': 'usine2', 'produits-conso': 'chariot',
  'station-epuration': 'goutte', 'qualite-air': 'vent', recyclage: 'recyclage', ecusson: 'bouclier', 'bulle-commentaire': 'bulle',
};
const Obj: React.FC<{n: string; size: number; float?: number; style?: React.CSSProperties; glow?: string}> = ({n, size, float = 0, style, glow}) => {
  const ts = useS();
  const fb = FB[n];
  const name = OBJ.has(n) ? n : fb && OBJ.has(fb) ? fb : null;
  const src = name ? `sigles-qhse-epure/objets/${name}.png` : `fluent/${fb ?? n}.png`;
  const k = name ? 1.16 : 0.9;
  return <div style={{width: size, height: size, position: 'relative', ...style}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left: size * (1 - k) / 2, top: size * (1 - k) / 2, width: size * k, height: size * k, objectFit: 'contain', transform: `translateY(${Math.sin(ts * 2.2 + size) * float}px)`, filter: `drop-shadow(0 12px 14px rgba(20,25,40,0.18))${glow ? ` drop-shadow(0 0 26px ${glow})` : ''}`}} />
  </div>;
};

/* ═════════════ briques de scène ═════════════ */
/** Scène : entre par la droite (balayage flou), sort vers la gauche. */
const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const ts = useS();
  if (ts < a - 0.05 || ts > b + 0.4) return null;
  const i = prog(ts, a, a + 0.38, easeOut);
  const q = prog(ts, b, b + 0.36, easeIn);
  const x = (1 - i) * 150 - q * 170;
  const bl = (1 - i) * 12 + q * 14;
  return <AbsoluteFill style={{opacity: cl(i * 1.6) * (1 - q), transform: `translateX(${x}px)`, filter: bl > 0.3 ? `blur(${bl}px)` : undefined}}>{children}</AbsoluteFill>;
};
const Pop: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; origin?: string; from?: number; z?: number}> = ({at, x, y, children, out, origin = '50% 50%', from = 0.35, z}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at));
  const q = out ? 1 - prog(ts, out, out + 0.3, easeIn) : 1;
  if (q <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, zIndex: z, opacity: cl(prog(ts, at, at + 0.2)) * q, transform: `scale(${from + (1 - from) * k})`, transformOrigin: origin}}>{children}</div>;
};
/** Glisse depuis un côté (pastilles, cartes). */
const Slide: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; dx?: number; w?: number; center?: boolean}> = ({at, x, y, children, out, dx = 160, w, center}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.45, easeOut);
  const q = out ? 1 - prog(ts, out, out + 0.3, easeIn) : 1;
  if (q <= 0) return null;
  return <div style={{position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, top: y, width: w, display: center ? 'flex' : undefined, justifyContent: center ? 'center' : undefined, opacity: k * q, transform: `translateX(${(1 - k) * dx}px)`, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined}}>{children}</div>;
};
type PillK = 'nv' | 'gr' | 'or' | 'red' | 'yel' | 'wh';
const PILL: Record<PillK, [string, string]> = {nv: [NV, '#fff'], gr: [GR, '#fff'], or: [OR, '#fff'], red: [RED, '#fff'], yel: ['#F2B705', NV], wh: ['#fff', NV]};
const Pill: React.FC<{k?: PillK; fs?: number; children: React.ReactNode; max?: number}> = ({k = 'nv', fs = 40, children, max = 900}) => {
  const [bg, fg] = PILL[k];
  return <div style={{maxWidth: max, background: bg, color: fg, fontWeight: 700, fontSize: fs, lineHeight: 1.15, padding: `${fs * 0.36}px ${fs * 0.8}px`, borderRadius: fs * 0.9, boxShadow: k === 'wh' ? SHADOW : `0 12px 28px ${bg}55`, textAlign: 'center', border: k === 'wh' ? `3px solid ${NV}` : undefined}}>{children}</div>;
};
/** Pastille qui apparaît au mot, centrée horizontalement. */
const PillAt: React.FC<{at: number; y: number; k?: PillK; fs?: number; out?: number; children: React.ReactNode; max?: number}> = ({at, y, k, fs, out, children, max}) => <Slide at={at} x={0} y={y} out={out} center><Pill k={k} fs={fs} max={max}>{children}</Pill></Slide>;

/* bloc 3D coloré (SST / HSE / SHE / EHS, et lettres S, H, E) */
type Pal = {f: string; t: string; s: string; tx: string};
const C_SST: Pal = {f: '#F28C28', t: '#F7B266', s: '#B85C0C', tx: '#fff'};
const C_HSE: Pal = {f: '#1F5BD8', t: '#5A86EC', s: '#123A99', tx: '#fff'};
const C_SHE: Pal = {f: '#14A35A', t: '#4CC487', s: '#0A663A', tx: '#fff'};
const C_EHS: Pal = {f: '#F2B705', t: '#F8D24D', s: '#A97E00', tx: NV};
const C_H: Pal = {f: '#D7263D', t: '#E8606F', s: '#931425', tx: '#fff'};
const SIG: [string, Pal][] = [['SST', C_SST], ['HSE', C_HSE], ['SHE', C_SHE], ['EHS', C_EHS]];
const Block: React.FC<{l: string; c: Pal; w: number; h?: number; fs?: number; glow?: number}> = ({l, c, w, h = w * 0.62, fs, glow = 0}) => {
  const d = w * 0.13;
  const f = fs ?? h * 0.52;
  return <svg width={w + d} height={h + d} style={{overflow: 'visible', display: 'block', filter: `drop-shadow(0 ${w * 0.05}px ${w * 0.07}px rgba(14,42,92,0.28))${glow > 0 ? ` drop-shadow(0 0 ${36 * glow}px ${c.f})` : ''}`}}>
    <polygon points={`0,${d} ${d},0 ${w + d},0 ${w},${d}`} fill={c.t} stroke={c.s} strokeWidth={3} strokeLinejoin="round" />
    <polygon points={`${w},${d} ${w + d},0 ${w + d},${h} ${w},${h + d}`} fill={c.s} stroke={c.s} strokeWidth={3} strokeLinejoin="round" />
    <rect x={0} y={d} width={w} height={h} fill={c.f} stroke={c.s} strokeWidth={3} />
    <rect x={7} y={d + 7} width={w - 14} height={h * 0.16} rx={4} fill="#fff" opacity={0.16} />
    <text x={w / 2} y={d + h / 2 + f * 0.34} textAnchor="middle" fontWeight={700} fontStyle="italic" fontSize={f} fill={c.tx} stroke={c.tx === '#fff' ? 'rgba(10,20,45,0.5)' : 'none'} strokeWidth={4} paintOrder="stroke">{l}</text>
  </svg>;
};
/* lettre en cube avec son pictogramme au-dessus */
const LET: Record<string, [Pal, string]> = {S: [C_EHS, 'casque'], H: [C_H, 'coeur'], E: [C_SHE, 'feuille']};
const LetterCube: React.FC<{l: 'S' | 'H' | 'E'; w?: number; glow?: number}> = ({l, w = 170, glow = 0}) => <div style={{position: 'relative', width: w * 1.13, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
  <Obj n={LET[l][1]} size={w * 0.56} style={{marginBottom: -w * 0.06}} />
  <Block l={l} c={LET[l][0]} w={w} h={w * 0.9} fs={w * 0.62} glow={glow} />
</div>;

/* disque blanc avec un objet et son libellé */
const Disc: React.FC<{n: string; r: number; ring?: string; l?: string; lc?: string; sub?: string; letter?: string; lfs?: number}> = ({n, r, ring = NV, l, lc = NV, sub, letter, lfs = 32}) => <div style={{width: 2 * r, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
  <div style={{position: 'relative', width: 2 * r, height: 2 * r, borderRadius: r, background: '#fff', border: `6px solid ${ring}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Obj n={n} size={r * 1.3} />
    {letter && <div style={{position: 'absolute', left: -12, top: -12, width: 58, height: 58, borderRadius: 29, background: ring, color: '#fff', fontWeight: 700, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 14px rgba(0,0,0,0.2)'}}>{letter}</div>}
  </div>
  {l && <div style={{marginTop: 12, fontWeight: 700, fontSize: lfs, color: lc, whiteSpace: 'nowrap'}}>{l}</div>}
  {sub && <div style={{fontStyle: 'italic', fontSize: lfs * 0.8, color: MUTE, whiteSpace: 'nowrap'}}>{sub}</div>}
</div>;
/* carte large : pictogramme à gauche, libellé à droite */
const WideCard: React.FC<{n: string; l: string; c?: string; w?: number; h?: number; fs?: number}> = ({n, l, c = NV, w = 820, h = 180, fs = 48}) => <div style={{width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box', borderLeft: `10px solid ${c}`}}>
  <Obj n={n} size={h * 0.82} />
  <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: fs, color: c, lineHeight: 1.08}}>{l}</div>
</div>;
/* tuile carrée : pictogramme au-dessus, libellé dessous */
const Tile: React.FC<{n: string; l: string; w?: number; h?: number; fs?: number; c?: string}> = ({n, l, w = 400, h = 360, fs = 34, c = NV}) => <div style={{width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 18, boxSizing: 'border-box', borderBottom: `9px solid ${c}`}}>
  <Obj n={n} size={h * 0.55} />
  <div style={{fontWeight: 700, fontSize: fs, color: c, textAlign: 'center', lineHeight: 1.1}}>{l}</div>
</div>;
/* anneau qui se trace autour d'un élément */
const Ring: React.FC<{at: number; cx: number; cy: number; r: number; c?: string; dur?: number}> = ({at, cx, cy, r, c = GR, dur = 0.9}) => {
  const ts = useS();
  if (ts < at || ts > at + dur + 0.4) return null;
  const k = prog(ts, at, at + 0.4);
  const q = 1 - prog(ts, at + dur, at + dur + 0.35);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
    <circle cx={cx} cy={cy} r={r * (0.9 + 0.1 * k)} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" opacity={q} strokeDasharray={`${2 * Math.PI * r * k} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
    <circle cx={cx} cy={cy} r={r * (1 + 0.25 * k)} fill="none" stroke={c} strokeWidth={2} opacity={0.4 * q * (1 - k)} />
  </svg>;
};
/* coche verte dans un disque */
const Check: React.FC<{at: number; x: number; y: number; r?: number}> = ({at, x, y, r = 80}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at));
  const d = prog(ts, at + 0.12, at + 0.5);
  return <svg width={2 * r} height={2 * r} style={{position: 'absolute', left: x - r, top: y - r, overflow: 'visible', transform: `scale(${0.3 + 0.7 * k})`, filter: 'drop-shadow(0 10px 18px rgba(46,158,70,0.35))'}}>
    <circle cx={r} cy={r} r={r - 4} fill={GR} />
    <path d={`M ${r * 0.52} ${r * 1.02} L ${r * 0.86} ${r * 1.36} L ${r * 1.5} ${r * 0.66}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${r * 1.6 * d} 999`} />
  </svg>;
};
/* pastille ronde « SST » qui saute */
const Badge: React.FC<{l: string; c: Pal; r: number}> = ({l, c, r}) => <div style={{width: 2 * r, height: 2 * r, borderRadius: r, background: c.f, border: `5px solid #fff`, boxShadow: `0 10px 24px ${c.s}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.tx, fontWeight: 700, fontStyle: 'italic', fontSize: r * 0.62}}>{l}</div>;
/* silhouette industrielle très pâle (rappel du décor d'origine) */
const Skyline: React.FC<{at: number; y?: number; op?: number}> = ({at, y = 1330, op = 1}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.8);
  const c = '#E3E9F2', c2 = '#D3DCE8';
  return <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: y, opacity: k * op, transform: `translateY(${(1 - k) * 40}px)`}}>
    <rect x={0} y={238} width={1080} height={62} fill="#EEF2F7" />
    <rect x={110} y={80} width={42} height={160} fill={c2} /><rect x={104} y={70} width={54} height={16} fill={c2} />
    <rect x={180} y={130} width={110} height={110} rx={52} fill={c} />
    <rect x={320} y={40} width={26} height={200} fill={c2} /><rect x={314} y={60} width={38} height={10} fill="#C6D0DE" /><rect x={314} y={110} width={38} height={10} fill="#C6D0DE" />
    <rect x={380} y={150} width={150} height={90} fill={c} /><rect x={560} y={120} width={70} height={120} fill={c2} />
    <path d="M 690 240 L 690 60 L 700 60 L 700 240 Z M 640 70 L 900 70 L 900 80 L 640 80 Z M 880 80 L 880 130 L 884 130 L 884 80 Z" fill="#C6D0DE" />
    <rect x={720} y={160} width={120} height={80} rx={10} fill={c} /><rect x={870} y={100} width={34} height={140} fill={c2} /><rect x={930} y={150} width={110} height={90} rx={48} fill={c} />
    <rect x={60} y={196} width={960} height={6} fill="#D9E0EA" />
  </svg>;
};

/* ═════════════ scènes (temps de la voix) ═════════════ */
/* accroche : les quatre blocs tombent, casque, « quelle est la différence ? », tour d'horizon */
const HOOK_POS: [number, number][] = [[96, 600], [568, 600], [96, 960], [568, 960]];
const HookBlocks: React.FC<{base: number; at: number[]; dim?: number; focus?: number; w?: number}> = ({at, dim = 0, focus = -1, w = 380}) => {
  const ts = useS();
  return <>{SIG.map(([l, c], i) => {
    const a = at[i];
    if (ts < a) return null;
    const k = sp(ts, a, 6, 12);
    const fall = (1 - Math.min(1, prog(ts, a, a + 0.32, easeIn))) * -760;
    const land = ts > a + 0.32 ? Math.exp(-(ts - a - 0.32) * 9) * Math.sin((ts - a - 0.32) * 26) : 0;
    const isF = i === focus;
    const sc = 1 + (isF ? 0.1 * dim : 0);
    const wob = Math.sin(ts * 1.7 + i * 1.3) * 1.2;
    return <div key={l} style={{position: 'absolute', left: HOOK_POS[i][0], top: HOOK_POS[i][1], opacity: cl(k * 3) * (isF || focus < 0 ? 1 : 1 - 0.65 * dim), transform: `translateY(${fall}px) scale(${sc}, ${sc * (1 - 0.08 * land)}) rotate(${wob}deg)`, transformOrigin: '50% 100%'}}>
      <Block l={l} c={c} w={w} h={w * 0.6} glow={isF ? dim : 0} />
    </div>;
  })}</>;
};
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
const SHook: React.FC = () => {
  const ts = useS();
  const dim = prog(ts, 12.52, 12.9);
  const hk = ts > 5.4 ? sp(ts, 5.4, 6, 12) : 0;
  return <Sc a={0} b={I1 - 0.75}>
    <Skyline at={0.2} />
    <HookBlocks base={0} at={[0.06, 1.12, 2.22, 3.33]} dim={dim} focus={dim > 0 ? 0 : -1} />
    {[[70, 560, 0], [960, 560, 1], [70, 920, 2], [960, 920, 3]].map(([x, y, i]) => <QMark key={i} at={4.86 + i * 0.12} x={x} y={y} ph={i} />)}
    {ts > 5.4 && <div style={{position: 'absolute', left: 540 - 95, top: 820 + (1 - Math.min(1, prog(ts, 5.4, 5.7, easeIn))) * -900, width: 190, height: 190, zIndex: 5, opacity: 1 - 0.6 * dim, transform: `rotate(${(1 - hk) * -20}deg)`}}><Obj n="casque" size={190} /></div>}
    <PillAt at={8.63} y={1355} k="nv" fs={50}>Quelle est la <span style={{color: '#F6C744'}}>différence</span> ?</PillAt>
    {[9.88, 10.66, 11.12, 11.4].map((at, i) => <Ring key={i} at={at} cx={HOOK_POS[i][0] + 214} cy={HOOK_POS[i][1] + 140} r={215} c={GR} dur={0.55} />)}
  </Sc>;
};
/* SST = santé et sécurité au travail */
const SSst: React.FC = () => {
  const ts = useS();
  const ws: [string, number][] = [['Santé', 15.87], ['et', 16.48], ['sécurité', 16.63], ['au', 17.5], ['travail', 17.81]];
  return <Sc a={I1 + 0.4} b={18.3}>
    <Pop at={14.05} x={110} y={400}><Badge l="SST" c={C_SST} r={110} /></Pop>
    <div style={{position: 'absolute', left: 360, top: 418, width: 640, fontWeight: 700, fontStyle: 'italic', fontSize: 62, lineHeight: 1.08, color: NV}}>
      {ws.map(([w, at], i) => { const k = prog(ts, at, at + 0.35); return <span key={i} style={{display: 'inline-block', marginRight: 16, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, color: i === 0 ? RED : i === 2 ? OR : NV}}>{w}</span>; })}
    </div>
    <Slide at={15.87} x={130} y={780}><WideCard n="stethoscope" l="Santé" c={RED} /></Slide>
    <Slide at={16.63} x={130} y={1000}><WideCard n="casque" l="Sécurité" c={OR} /></Slide>
  </Sc>;
};
/* cadre légal : balance, livre de loi, réglementation, prévention */
const Ribbon: React.FC<{at: number; y: number; children: React.ReactNode}> = ({at, y, children}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.5, easeOut);
  return <div style={{position: 'absolute', left: 120, top: y, width: 840, height: 92, clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>
    <svg width={840} height={92} style={{position: 'absolute', left: 0, top: 0}}><polygon points="0,0 800,0 840,46 800,92 0,92 28,46" fill={RED} /><polygon points="0,0 800,0 812,14 0,14" fill="#fff" opacity={0.18} /></svg>
    <div style={{position: 'absolute', left: 60, right: 70, top: 0, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 40, letterSpacing: 4, color: '#fff'}}>{children}</div>
  </div>;
};
const SLegal: React.FC = () => {
  const ts = useS();
  const mv = prog(ts, 20.96, 21.5, easeInOut);
  const bk = 19.06;
  return <Sc a={18.3} b={24.15}>
    <Ribbon at={18.77} y={330}>CADRE LÉGAL DE RÉFÉRENCE</Ribbon>
    {ts > bk && <div style={{position: 'absolute', left: lerp(540 - 220, 90, mv), top: lerp(540, 470, mv), transform: `scale(${Math.min(1.05, sp(ts, bk)) * lerp(1, 0.42, mv)})`, transformOrigin: '0 0', opacity: cl(prog(ts, bk, bk + 0.2))}}><Obj n="balance" size={440} /></div>}
    <Pop at={20.96} x={540 - 210} y={560}><Obj n="code-travail" size={420} /></Pop>
    <PillAt at={21.0} y={1060} k="yel" fs={48}>Réglementation</PillAt>
    <PillAt at={22.38} y={1190} k="gr" fs={38}>Prévention des risques professionnels</PillAt>
  </Sc>;
};
/* objectif : protéger les travailleurs */
const SWorkers: React.FC = () => <Sc a={24.15} b={29.85}>
  <Pop at={24.38} x={540 - 320} y={430} from={0.6}><Obj n="immeuble-chantier" size={640} /></Pop>
  <Check at={25.9} x={540} y={420} r={82} />
  <PillAt at={26.4} y={1110} k="gr" fs={46}>Focus : les travailleurs</PillAt>
  <Slide at={27.28} x={110} y={1240}><Pill k="wh" fs={32}>Accidents du travail</Pill></Slide>
  <Slide at={28.46} x={560} y={1240}><Pill k="wh" fs={32}>Maladies professionnelles</Pill></Slide>
</Sc>;
/* chantiers de construction et grands projets : la SST s'applique partout */
const Tower: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.7, easeOut);
  const W = 330, H = 560;
  return <svg width={W + 60} height={H + 40} style={{position: 'absolute', left: x - (W + 60) / 2, top: y, overflow: 'visible', filter: 'drop-shadow(0 22px 30px rgba(14,42,92,0.2))', clipPath: `inset(${(1 - k) * 100}% 0 0 0)`}}>
    <rect x={30} y={H - 4} width={W} height={26} rx={6} fill="#5B6B82" />
    <rect x={50} y={20} width={W - 40} height={H - 20} rx={10} fill="#8FA9D6" stroke="#3D5A8A" strokeWidth={6} />
    <rect x={70} y={6} width={W - 80} height={22} rx={6} fill="#3D5A8A" />
    {Array.from({length: 6}).map((_, r) => Array.from({length: 3}).map((__, c) => {
      const on = (r * 3 + c) % 3 !== 1;
      const lit = prog(ts, at + 0.4 + (r * 3 + c) * 0.04, at + 0.6 + (r * 3 + c) * 0.04);
      return <rect key={`${r}${c}`} x={92 + c * 86} y={56 + r * 80} width={58} height={52} rx={6} fill={on ? `rgba(247,192,40,${0.35 + 0.65 * lit})` : '#E9EEF6'} stroke="#3D5A8A" strokeWidth={4} />;
    }))}
  </svg>;
};
const SSites: React.FC = () => {
  const ts = useS();
  void ts;
  return <Sc a={29.85} b={35.4}>
    <Tower at={30.0} x={540} y={400} />
    <PillAt at={30.97} y={1060} k="nv" fs={42}>Chantiers de construction</PillAt>
    <PillAt at={32.28} y={1170} k="or" fs={38}>Grands projets d'infrastructures</PillAt>
    <Pop at={32.74} x={720} y={770}><Obj n="viaduc" size={270} float={4} /></Pop>
    <Pop at={31.54} x={80} y={710}><Obj n="grue" size={270} float={3} /></Pop>
    {[[33.92, 200, 490], [34.25, 860, 450], [34.86, 840, 690]].map(([at, x, y]) => <Pop key={at} at={at} x={x - 62} y={y}><Badge l="SST" c={C_SST} r={62} /></Pop>)}
  </Sc>;
};
/* les équipements : casques, gilets, harnais, autorisation de travail en hauteur */
const SEpi: React.FC = () => <Sc a={35.4} b={I2 - 0.75}>
  <Pop at={35.58} x={120} y={480}><Tile n="casque" l="Casques" c={OR} /></Pop>
  <Pop at={36.17} x={560} y={480}><Tile n="gilet" l="Gilets haute visibilité" c={OR} /></Pop>
  <Pop at={37.65} x={120} y={880}><Tile n="harnais" l="Harnais antichute" c={OR} /></Pop>
  <Pop at={39.07} x={560} y={880}><Tile n="clipboard" l="Autorisation de travail en hauteur" c={OR} fs={31} /></Pop>
</Sc>;
/* HSE : deux usages, hygiène ou santé */
const SHse: React.FC = () => {
  const ts = useS();
  const rowA = 600, rowB = 1000;
  const glow = 0.5 + 0.5 * Math.sin(ts * 3);
  const frame = (y: number, n: string, at: number) => { const k = prog(ts, at, at + 0.5); return <div style={{position: 'absolute', left: 70, top: y - 150, width: 940, height: 350, borderRadius: 34, border: `3px dashed #C9D3E2`, opacity: k}}>
    <div style={{position: 'absolute', left: -2, top: -2, width: 60, height: 60, borderRadius: '30px 0 30px 0', background: NV, color: '#fff', fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
  </div>; };
  return <Sc a={I2 + 0.4} b={58.75}>
    <Pop at={42.2} x={540 - 170} y={262}><div style={{transform: 'scale(0.78)', transformOrigin: '50% 0'}}><Block l="HSE" c={C_HSE} w={300} h={170} glow={0.4 + 0.4 * glow} /></div></Pop>
    {frame(rowA, '1', 43.21)}{frame(rowB, '2', 43.5)}
    {([['hygiene', 'Hygiène', RED, 'H', 45.77], ['casque', 'Sécurité', OR, 'S', 46.47], ['feuille', 'Environnement', GR, 'E', 47.34]] as [string, string, string, string, number][]).map(([n, l, c, lt, at], i) => <Pop key={l} at={at} x={180 + i * 270 - 80} y={rowA - 120}><Disc n={n} r={80} ring={c} l={l} lc={c} letter={lt} lfs={30} /></Pop>)}
    <Slide at={48.36} x={0} y={rowA + 132} center><div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: NV2}}>Appellation historique francophone</div></Slide>
    {([['coeur', 'Santé', RED, 'H', 52.45, 'Health', 56.77], ['casque', 'Sécurité', OR, 'S', 53.08, 'Safety', 57.27], ['feuille', 'Environnement', GR, 'E', 53.94, 'Environment', 57.75]] as [string, string, string, string, number, string, number][]).map(([n, l, c, lt, at, en, ae], i) => <React.Fragment key={l}>
      <Pop at={at} x={180 + i * 270 - 80} y={rowB - 120}><Disc n={n} r={80} ring={c} l={l} lc={c} letter={lt} lfs={30} /></Pop>
      <Slide at={ae} x={180 + i * 270 - 110} y={rowB + 100} w={220} dx={60}><div style={{textAlign: 'center', fontStyle: 'italic', fontSize: 28, color: MUTE}}>{en}</div></Slide>
    </React.Fragment>)}
    <Slide at={55.1} x={0} y={rowB + 150} center><div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: NV2}}>Traduction directe de l'anglais</div></Slide>
  </Sc>;
};
/* SST + environnement = HSE */
const SPlus: React.FC = () => {
  const ts = useS();
  const sign = (at: number, x: number, s: string) => { const k = Math.min(1.08, sp(ts, at)); return ts > at ? <div style={{position: 'absolute', left: x - 40, top: 790, width: 80, textAlign: 'center', fontWeight: 700, fontSize: 110, color: NV, transform: `scale(${k})`}}>{s}</div> : null; };
  return <Sc a={58.75} b={64.62}>
    <Slide at={58.89} x={0} y={330} center><div style={{fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GR}}>DANS LES DEUX CAS</div></Slide>
    <Slide at={61.37} x={0} y={390} center><div style={{fontWeight: 700, fontSize: 64, color: NV, textAlign: 'center', lineHeight: 1.05}}>Une composante <span style={{color: GR}}>essentielle</span></div></Slide>
    <Pop at={60.31} x={50} y={760}><Block l="SST" c={C_SST} w={230} h={150} /></Pop>
    {sign(62.31, 370, '+')}
    <Pop at={63.81} x={540 - 100} y={735}><Disc n="feuille" r={100} ring={GR} l="Environnement" lc={GR} lfs={30} /></Pop>
    {sign(64.05, 712, '=')}
    <Pop at={64.15} x={770} y={760}><Block l="HSE" c={C_HSE} w={230} h={150} glow={0.6} /></Pop>
    <Slide at={59.67} x={0} y={1180} center><div style={{fontStyle: 'italic', fontSize: 34, color: MUTE}}>par rapport à la SST classique</div></Slide>
  </Sc>;
};
/* veiller sur le personnel et préserver l'écosystème autour du site */
const SEco: React.FC = () => <Sc a={64.62} b={70.55}>
  <PillAt at={64.9} y={320} k="gr" fs={40}>Focus : travailleurs + environnement</PillAt>
  <div style={{position: 'absolute', left: 90, right: 90, top: 1180, height: 14, borderRadius: 7, background: '#E3EBDD'}} />
  <Pop at={69.41} x={560} y={760} from={0.7}><Obj n="usine" size={420} /></Pop>
  <Pop at={64.77} x={110} y={560}><Obj n="ouvrier" size={620} /></Pop>
  <Ring at={66.0} cx={420} cy={870} r={250} c={OR} dur={1.0} />
  <Pop at={68.21} x={690} y={500}><Obj n="arbre" size={250} float={3} /></Pop>
  <Pop at={68.5} x={900} y={480}><Obj n="goutte" size={130} float={6} /></Pop>
  <Pop at={68.8} x={560} y={560}><Obj n="feuille" size={150} float={5} /></Pop>
</Sc>;
/* secteur pétrolier et gazier, sûreté : HSSE */
const SOil: React.FC = () => {
  const ts = useS();
  const fl = 0.9 + 0.1 * Math.sin(ts * 23) * Math.sin(ts * 7);
  return <Sc a={70.55} b={77.3}>
    <PillAt at={72.31} y={310} k="or" fs={42}>Secteur pétrolier et gazier</PillAt>
    <Pop at={70.72} x={540 - 330} y={470} from={0.6}><div style={{transform: `scale(${0.985 + 0.015 * fl})`}}><Obj n="raffinerie" size={660} /></div></Pop>
    <Pop at={75.06} x={790} y={430}><Disc n="surete" r={95} ring={NV} l="Sûreté" lfs={32} /></Pop>
    <PillAt at={76.38} y={1180} k="nv" fs={46}>HSE + sûreté = <span style={{color: '#F6C744'}}>HSSE</span></PillAt>
  </Sc>;
};
/* fuite de canalisation : opérateurs, mer, sols, populations */
const PX = 150, PY = 400, PS = 780, CRX = 0.55, CRY = 0.43, PUY = 0.63;
const Drips: React.FC<{leak: number}> = ({leak}) => {
  const ts = useS();
  if (ts < leak) return null;
  const lk = cl((ts - leak) / 0.8);
  const x = PX + PS * CRX, y0 = PY + PS * CRY, y1 = PY + PS * PUY;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {Array.from({length: 4}, (_, i) => { const ph = ((ts - leak) * 1.25 + i / 4) % 1; return <ellipse key={i} cx={x} cy={lerp(y0, y1, ph * ph)} rx={7} ry={11} fill="#15120E" opacity={lk * (ph < 0.92 ? 1 : (1 - ph) * 12)} />; })}
  </svg>;
};
const SLeak: React.FC = () => <Sc a={77.3} b={I3 - 0.75}>
  <Pop at={77.85} x={540 - 110} y={290}><Obj n="danger" size={220} /></Pop>
  <Pop at={77.48} x={PX} y={PY} from={0.7}><Obj n="canalisation-fuite" size={PS} /></Pop>
  <Drips leak={78.25} />
  <Pop at={80.65} x={760} y={560}><Obj n="ouvrier" size={380} /></Pop>
  {([['mer', 'La mer', 82.51], ['sol', 'Les sols', 83.16], ['population', 'Les populations', 83.62]] as [string, string, number][]).map(([n, l, at], i) => <Pop key={n} at={at} x={75 + i * 315} y={1060}><Tile n={n} l={l} w={290} h={300} fs={32} c={RED} /></Pop>)}
</Sc>;
/* SHE : même champ, la sécurité passe devant */
const SShe: React.FC = () => {
  const ts = useS();
  const sw = prog(ts, 91.25, 91.95, easeInOut);
  const top = 450, bot = 960;
  const xs = [160, 455, 750];
  const eq = prog(ts, 89.76, 90.1);
  const glowS = ts > 92.75 ? 0.5 + 0.5 * Math.sin((ts - 92.75) * 4) : 0;
  const cube = (l: 'S' | 'H' | 'E', x: number, y: number, at: number, g = 0, lift = 0) => ts > at ? <div key={l + y} style={{position: 'absolute', left: x - 96, top: y - lift, opacity: cl(prog(ts, at, at + 0.2)), transform: `scale(${0.5 + 0.5 * Math.min(1.05, sp(ts, at))})`}}><LetterCube l={l} w={170} glow={g} /></div> : null;
  const hx = lerp(xs[0], xs[1], sw), sx = lerp(xs[1], xs[0], sw);
  const arc = Math.sin(sw * Math.PI) * 120;
  return <Sc a={I3 + 0.4} b={95.3}>
    {cube('H', hx, top, 86.4, 0, -arc * 0.5)}
    {cube('S', sx, top, 86.5, glowS, arc)}
    {cube('E', xs[2], top, 86.6)}
    {ts > 87.79 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontWeight: 700, fontSize: 120, color: eq > 0.5 ? GR : NV, transform: `scale(${Math.min(1.06, sp(ts, 87.79))})`}}>={eq < 1 && <span style={{opacity: 1 - eq, color: OR}}>?</span>}</div>}
    {cube('S', xs[0], bot, 86.8, glowS)}
    {cube('H', xs[1], bot, 86.9)}
    {cube('E', xs[2], bot, 87.0)}
    {([['Sécurité', 'yel', 93.0, 175], ['Hygiène ou santé', 'red', 93.55, 470], ['Environnement', 'gr', 94.1, 770]] as [string, PillK, number, number][]).map(([l, k, at, x]) => <Pop key={l} at={at} x={x - 150} y={1325}><div style={{width: 300, display: 'flex', justifyContent: 'center'}}><Pill k={k} fs={28}>{l}</Pill></div></Pop>)}
    <PillAt at={86.5} y={300} k="gr" fs={34} out={92.4}>SHS ou SHE</PillAt>
    <Pop at={94.69} x={60} y={330}><Pill k="yel" fs={30}>Au premier plan</Pill></Pop>
  </Sc>;
};
/* la sécurité d'abord : protéger la vie humaine, urgence absolue */
const Arrow: React.FC<{at: number}> = ({at}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.6);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <path d="M 860 1060 C 900 900, 860 780, 720 760" fill="none" stroke={OR} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${420 * k} 999`} />
    {k > 0.95 && <path d="M 748 728 L 706 762 L 752 790" fill="none" stroke={OR} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
  </svg>;
};
const SFirst: React.FC = () => {
  const ts = useS();
  const g = 0.5 + 0.5 * Math.sin(ts * 3.2);
  return <Sc a={95.3} b={100.6}>
    <div style={{position: 'absolute', left: 540 - 300, top: 470, width: 600, height: 600, borderRadius: 300, background: 'radial-gradient(circle, rgba(246,199,68,0.35), rgba(246,199,68,0) 70%)', opacity: prog(ts, 95.5, 96.2) * (0.7 + 0.3 * g)}} />
    <Pop at={95.44} x={540 - 240} y={520}><Obj n="casque" size={480} /></Pop>
    <Arrow at={95.8} />
    <Slide at={95.79} x={0} y={1110} center><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 70, color: OR}}>La sécurité d'abord</div></Slide>
    <Pop at={98.5} x={150} y={560}><Obj n="coeur" size={170} float={5} /></Pop>
    <Pop at={99.45} x={760} y={430}><div style={{width: 150, height: 150, borderRadius: 75, background: OR, color: '#fff', fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 26px rgba(224,122,18,0.4)', border: '6px solid #fff'}}>n°1</div></Pop>
    <PillAt at={99.95} y={1240} k="red" fs={42}>Urgence absolue</PillAt>
  </Sc>;
};
/* mines et engins lourds : une fausse manœuvre met des dizaines de vies en péril */
const Dunes: React.FC<{at: number}> = ({at}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.7);
  return <svg width={1080} height={420} style={{position: 'absolute', left: 0, top: 860, opacity: k}}>
    <path d="M 0 180 C 160 80, 300 120, 420 170 C 560 230, 700 90, 860 120 C 960 140, 1030 170, 1080 160 L 1080 420 L 0 420 Z" fill="#F1E6D3" />
    <path d="M 0 260 C 220 210, 420 250, 600 240 C 800 230, 950 200, 1080 220 L 1080 420 L 0 420 Z" fill="#E7D6BA" />
  </svg>;
};
const SMine: React.FC = () => {
  const ts = useS();
  const drive = prog(ts, 100.73, 102.0, easeOut);
  const bump = Math.sin(ts * 9) * 3 * (1 - drive * 0.7);
  const puffs = Array.from({length: 6}, (_, i) => { const ph = ((ts - 100.73) * 0.9 + i / 6) % 1; return <circle key={i} cx={760 + ph * 220} cy={1080 - ph * 60} r={20 + ph * 50} fill="#D9C8A8" opacity={(1 - ph) * 0.55 * (1 - drive * 0.6)} />; });
  return <Sc a={100.6} b={I4 - 0.75}>
    <Dunes at={100.73} />
    {ts > 100.73 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{puffs}</svg>}
    {ts > 100.73 && <div style={{position: 'absolute', left: lerp(1100, 230, drive), top: 600 + bump}}><Obj n="camion-minier" size={600} /></div>}
    <PillAt at={102.42} y={300} k="or" fs={40} out={104.95}>Extraction minière</PillAt>
    <PillAt at={103.97} y={390} k="nv" fs={36} out={104.95}>Conduite d'engins lourds</PillAt>
    <Pop at={106.74} x={540 - 120} y={310} out={110.4}><Obj n="danger" size={240} /></Pop>
    <PillAt at={108.39} y={1250} k="red" fs={36} out={110.4} max={860}>1 fausse manœuvre = des dizaines de vies en péril</PillAt>
    <Pop at={110.55} x={540 - 120} y={320}><Obj n="casque" size={240} glow="rgba(246,199,68,0.8)" /></Pop>
    <Slide at={110.77} x={0} y={1250} center><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 58, color: OR}}>La sécurité doit toujours primer</div></Slide>
  </Sc>;
};
/* EHS : l'environnement passe en tête */
const SEhs: React.FC = () => {
  const ts = useS();
  const sw = prog(ts, 114.3, 115.1, easeInOut);
  const xs = [160, 455, 750];
  const y = 640;
  const ex = lerp(xs[2], xs[0], sw), sx = lerp(xs[0], xs[2], sw);
  const arc = Math.sin(sw * Math.PI) * 150;
  const gE = ts > 117.72 ? 0.5 + 0.5 * Math.sin((ts - 117.72) * 4) : 0;
  const cube = (l: 'S' | 'H' | 'E', x: number, at: number, g = 0, lift = 0) => ts > at ? <div key={l} style={{position: 'absolute', left: x - 96, top: y - lift, opacity: cl(prog(ts, at, at + 0.2)), transform: `scale(${0.5 + 0.5 * Math.min(1.05, sp(ts, at))})`}}><LetterCube l={l} w={170} glow={g} /></div> : null;
  const lab = (l: string, k: PillK, at: number, x: number) => <Pop key={l} at={at} x={x - 150} y={y + 330}><div style={{width: 300, display: 'flex', justifyContent: 'center'}}><Pill k={k} fs={28}>{l}</Pill></div></Pop>;
  return <Sc a={I4 + 0.4} b={120.05}>
    {cube('S', sx, 113.8, 0, -arc * 0.4)}
    {cube('H', xs[1], 113.9)}
    {cube('E', ex, 114.0, gE, arc)}
    {lab('Environnement', 'gr', 114.49, xs[0])}{lab('Hygiène ou santé', 'red', 115.41, xs[1])}{lab('Sécurité', 'yel', 116.65, xs[2])}
    <Ring at={117.75} cx={xs[0]} cy={y + 190} r={170} c={GR} dur={1.6} />
    <Slide at={118.27} x={0} y={1260} center><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 66, color: GR}}>L'environnement en tête</div></Slide>
  </Sc>;
};
/* multinationales : usines de fabrication, biens de grande consommation */
const SMulti: React.FC = () => <Sc a={120.05} b={126.4}>
  <PillAt at={122.02} y={300} k="nv" fs={42}>Multinationales</PillAt>
  <PillAt at={123.56} y={395} k="nv" fs={36}>Usines de fabrication</PillAt>
  <Pop at={120.18} x={540 - 330} y={470} from={0.6}><Obj n="chaine-production" size={660} /></Pop>
  <Pop at={124.97} x={700} y={900}><Obj n="produits-conso" size={280} float={4} /></Pop>
  <PillAt at={124.97} y={1240} k="or" fs={40}>Biens de grande consommation</PillAt>
</Sc>;
/* standards internationaux, eaux, air, carbone, conformité environnementale globale */
const SGlobal: React.FC = () => {
  const ts = useS();
  const up = prog(ts, 130.2, 130.8, easeInOut);
  const big = prog(ts, 135.6, 136.3, easeInOut);
  const gs = lerp(lerp(420, 210, up), 560, big);
  const gy = lerp(lerp(480, 290, up), 560, big);
  const orb = (ts - 136) * 0.9;
  const cardsOut = 135.6;
  return <Sc a={126.4} b={I5 - 0.75}>
    {ts > 126.46 && <div style={{position: 'absolute', left: 540 - gs / 2, top: gy, opacity: cl(prog(ts, 126.46, 126.7)), transform: `scale(${Math.min(1.05, sp(ts, 126.46))})`}}><Obj n="globe" size={gs} float={3} /></div>}
    <PillAt at={128.22} y={960} k="nv" fs={42} out={130.1}>Standards internationaux stricts</PillAt>
    <Slide at={130.37} x={130} y={560} out={cardsOut}><WideCard n="station-epuration" l="Station d'épuration des eaux" c="#1F7FC4" fs={42} /></Slide>
    <Slide at={131.96} x={130} y={770} out={cardsOut}><WideCard n="qualite-air" l="Contrôle de la qualité de l'air" c="#2A9BB8" fs={42} /></Slide>
    <Slide at={133.67} x={130} y={980} out={cardsOut}><WideCard n="vapeur" l="Réduction des émissions de carbone" c={GR} fs={40} /></Slide>
    {ts > 136 && <>
      <div style={{position: 'absolute', left: 540 + Math.cos(orb + 2.4) * 360 - 80, top: 840 + Math.sin(orb + 2.4) * 330 - 80, opacity: prog(ts, 136, 136.4)}}><Obj n="recyclage" size={160} /></div>
      <div style={{position: 'absolute', left: 540 + Math.cos(orb - 0.6) * 360 - 70, top: 840 + Math.sin(orb - 0.6) * 330 - 70, opacity: prog(ts, 136.2, 136.6)}}><Obj n="feuille" size={140} /></div>
    </>}
    <PillAt at={135.94} y={1180} k="gr" fs={40}>Conformité environnementale globale</PillAt>
    <PillAt at={138.35} y={1290} k="or" fs={36}>Le moteur central</PillAt>
  </Sc>;
};
/* tableau comparatif puis conclusion (le tableau monte, les colonnes convergent vers l'écusson) */
type Cell = {t: string; at: number; ic?: string[]};
const COLS: {l: string; c: Pal; at: number; rows: Cell[]}[] = [
  {l: 'SST', c: C_SST, at: 147.26, rows: [{t: "Protection de l'opérateur", at: 148.44, ic: ['casque']}, {t: 'Santé et sécurité au travail', at: 149.96}, {t: 'BTP, construction, industrie générale', at: 151.95, ic: ['grue']}]},
  {l: 'HSE', c: C_HSE, at: 154.91, rows: [{t: 'Travailleurs et milieux naturels', at: 156.02, ic: ['casque', 'feuille']}, {t: 'Hygiène ou santé, sécurité, environnement', at: 157.91}, {t: 'Pétrole, gaz, chimie', at: 161.02, ic: ['raffinerie']}]},
  {l: 'SHE', c: C_SHE, at: 162.95, rows: [{t: "Sécurité absolue d'abord", at: 164.23, ic: ['casque']}, {t: 'Sécurité, hygiène ou santé, environnement', at: 166.07}, {t: 'Mine, carrière, engins lourds', at: 169.2, ic: ['camion-minier']}]},
  {l: 'EHS', c: C_EHS, at: 171.6, rows: [{t: 'Normes écologiques globales', at: 172.67, ic: ['globe']}, {t: 'Environnement, hygiène ou santé, sécurité', at: 174.4}, {t: 'Multinationale, agroalimentaire, industrie de pointe', at: 177.44, ic: ['chaine-production']}]},
];
const ROWS: [string, number, number, number][] = [['PRIORITÉ MAJEURE', 142.75, 190, 205], ['SIGNIFICATION FRANCOPHONE', 143.95, 440, 215], ['SECTEUR DE PRÉDILECTION', 145.58, 700, 315]];
const TX = 70, CW = 235;
const STable: React.FC = () => {
  const ts = useS();
  const shrink = prog(ts, CONC + 0.1, CONC + 0.9, easeInOut);
  const sc = lerp(1, 0.6, shrink);
  const T0 = 300;
  const hdr = prog(ts, 141.69, 142.1);
  const lines = prog(ts, 182.0, 182.8, easeInOut);
  return <Sc a={I5 + 0.4} b={188.05}>
    <div style={{position: 'absolute', left: 0, top: T0, width: 1080, height: 1060, transform: `scale(${sc})`, transformOrigin: '540px 0'}}>
      <div style={{position: 'absolute', left: 50, top: 0, width: 980, height: 1050, borderRadius: 30, background: '#fff', boxShadow: SHADOW, opacity: prog(ts, 140.9, 141.3)}} />
      {COLS.map((col, i) => {
        const on = prog(ts, col.at, col.at + 0.35);
        const cur = ts >= col.at && ts < (COLS[i + 1]?.at ?? CONC);
        const x = TX + i * CW;
        return <React.Fragment key={col.l}>
          <div style={{position: 'absolute', left: x + 4, top: 150, width: CW - 8, height: 880, borderRadius: 22, background: col.c.f, opacity: 0.09 * on}} />
          <div style={{position: 'absolute', left: x + 4, top: 10, width: CW - 8, height: 1020, borderRadius: 22, border: `5px solid ${col.c.f}`, boxSizing: 'border-box', opacity: cur ? on : 0}} />
          <Pop at={141.0 + i * 0.12} x={x + 22} y={28}><div style={{transform: `scale(${1 + 0.08 * (cur ? on : 0)})`}}><Block l={col.l} c={col.c} w={170} h={96} fs={52} /></div></Pop>
          {col.rows.map((cell, r) => {
            const [, , ry, rh] = ROWS[r];
            const k = prog(ts, cell.at, cell.at + 0.4);
            return <div key={r} style={{position: 'absolute', left: x + 12, top: ry + 40, width: CW - 24, height: rh - 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: k, transform: `translateY(${(1 - k) * 22}px) scale(${0.9 + 0.1 * k})`}}>
              {cell.ic && <div style={{display: 'flex', gap: 2}}>{cell.ic.map((n) => <Obj key={n} n={n} size={r === 2 ? 118 : 72} />)}</div>}
              <div style={{fontWeight: 700, fontSize: 25, lineHeight: 1.14, color: INK, textAlign: 'center'}}>{cell.t}</div>
            </div>;
          })}
        </React.Fragment>;
      })}
      {ROWS.map(([l, at, y]) => { const k = prog(ts, at, at + 0.4); return <div key={l} style={{position: 'absolute', left: 70, width: 940, top: y, height: 36, display: 'flex', alignItems: 'center', gap: 14, opacity: k}}>
        <div style={{height: 2, flex: 1, background: '#DDE3EC'}} /><div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: MUTE, background: '#fff', padding: '2px 10px', borderRadius: 8, transform: `scale(${1 + 0.12 * (1 - k)})`}}>{l}</div><div style={{height: 2, flex: 1, background: '#DDE3EC'}} />
      </div>; })}
      <div style={{position: 'absolute', left: 64, top: 18, width: 952, height: 120, borderRadius: 22, border: `4px solid ${GR}`, boxSizing: 'border-box', opacity: hdr * (1 - prog(ts, 142.6, 143.0))}} />
    </div>
    {ts > 182 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {COLS.map((col, i) => { const x0 = 540 + (TX + i * CW + CW / 2 - 540) * 0.6, y0 = T0 + 1030 * 0.6; const x1 = 540, y1 = 1090; return <line key={col.l} x1={x0} y1={y0} x2={lerp(x0, x1, lines)} y2={lerp(y0, y1, lines)} stroke={col.c.f} strokeWidth={6} strokeLinecap="round" />; })}
    </svg>}
    <Pop at={182.6} x={540 - 120} y={1010}><Obj n="ecusson" size={240} glow="rgba(31,91,216,0.35)" /></Pop>
    <PillAt at={183.2} y={1280} k="nv" fs={36}>La nuance : l'ordre des priorités</PillAt>
    <PillAt at={186.93} y={1380} k="gr" fs={36}>pas la finalité</PillAt>
  </Sc>;
};
/* peu importe le sigle : même engagement */
const SSame: React.FC = () => {
  const ts = useS();
  const ar = [188.3, 188.42, 188.54, 188.66];
  const sh = ts > 188.91 && ts < 189.6 ? Math.sin((ts - 188.91) * 30) * 4 : 0;
  return <Sc a={188.05} b={191.45}>
    <Skyline at={188.2} />
    <div style={{transform: `translateX(${sh}px)`}}><HookBlocks base={0} at={ar} /></div>
    <Check at={189.75} x={540} y={905} r={92} />
    <PillAt at={190.6} y={1355} k="gr" fs={46}>L'engagement reste identique</PillAt>
  </Sc>;
};
/* les appellations varient, le but demeure : rentrer indemne */
const SGoal: React.FC = () => {
  const ts = useS();
  const g = 0.5 + 0.5 * Math.sin(ts * 2.6);
  const line = (at: number, y: number, children: React.ReactNode, fs = 56, c = NV) => <Slide at={at} x={0} y={y} center><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: fs, color: c, textAlign: 'center', lineHeight: 1.1, maxWidth: 940}}>{children}</div></Slide>;
  return <Sc a={191.45} b={197.7}>
    <div style={{position: 'absolute', left: 540 - 280, top: 300, width: 560, height: 560, borderRadius: 280, background: 'radial-gradient(circle, rgba(31,91,216,0.16), rgba(31,91,216,0) 70%)', opacity: prog(ts, 191.7, 192.3) * (0.7 + 0.3 * g)}} />
    <Pop at={191.6} x={540 - 220} y={340}><Obj n="ecusson" size={440} /></Pop>
    {line(191.8, 880, <>Les appellations varient,</>)}
    {line(192.69, 960, <>mais le but demeure :</>)}
    {line(194.04, 1060, <span style={{color: GR}}>rentrer du travail indemne</span>, 66)}
    {line(195.44, 1150, <>chaque jour</>, 52, OR)}
    <Pop at={196.4} x={540 - 60} y={1340}><Obj n="globe" size={120} /></Pop>
    {line(196.27, 1270, <>tout en préservant la planète</>, 44, NV2)}
  </Sc>;
};
/* et chez vous ? partagez-le en commentaire */
const SAsk: React.FC = () => {
  const ts = useS();
  return <Sc a={197.7} b={END - 0.7}>
    <Pop at={197.85} x={540 - 130} y={300}><Obj n="ecusson" size={260} /></Pop>
    <Slide at={197.85} x={90} y={620} dx={0}><div style={{width: 900, borderRadius: 34, background: NV, boxShadow: '0 20px 44px rgba(13,43,94,0.35)', padding: '44px 50px', boxSizing: 'border-box', textAlign: 'center', opacity: 1}}>
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 54, lineHeight: 1.12, color: '#fff'}}>Et chez vous, quelle formule emploie-t-on dans votre entreprise ?</div>
      <div style={{marginTop: 24, fontWeight: 700, fontStyle: 'italic', fontSize: 50, color: '#F6C744', opacity: prog(ts, 200.62, 200.95)}}>Partagez-le en commentaire !</div>
    </div></Slide>
    {SIG.map(([l, c], i) => <Pop key={l} at={198.75 + i * 0.14} x={95 + i * 230} y={1080}><Block l={l} c={c} w={180} h={100} fs={54} /></Pop>)}
    <Pop at={200.98} x={790} y={330}><Obj n="bulle-commentaire" size={190} float={5} /></Pop>
  </Sc>;
};

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontWeight: 700, fontSize: 32, letterSpacing: 7, color: GR}}>SANTÉ · SÉCURITÉ · ENVIRONNEMENT</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 452, textAlign: 'center', fontWeight: 700, fontSize: 112, lineHeight: 1.0, color: NV}}>SST, HSE,<br />SHE, EHS</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 74, color: GR}}>Quelle différence ?</div>
  <div style={{position: 'absolute', left: 540 - 65, top: 800, width: 130, height: 9, borderRadius: 5, background: GR}} />
  {SIG.map(([l, c], i) => <div key={l} style={{position: 'absolute', left: [110, 570, 110, 570][i], top: [890, 890, 1190, 1190][i], transform: `rotate(${[-3, 2, 2, -2][i]}deg)`}}><Block l={l} c={c} w={360} h={220} /></div>)}
  <div style={{position: 'absolute', left: 540 - 95, top: 1085, zIndex: 3}}><Obj n="casque" size={190} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontWeight: 700, fontSize: 44, color: '#7E8796'}}>+ le <span style={{color: GR}}>tableau comparatif</span></div>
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

/* ═════════════ sous-titres : pastille marine, mot prononcé en vert ═════════════ */
const PillCaptions: React.FC = () => {
  const t = useT() + 0.15;
  const c = captions.find((x, i) => t >= x.start && t < (captions[i + 1]?.start ?? x.end + 0.3) && t < x.end + 0.45);
  if (!c || t < 1.15 || t > OUTRO_AT) return null;
  const k = prog(t, c.start, c.start + 0.2);
  const ws = c.text.split(' ');
  const cur = c.w.reduce((a, s, i) => (t >= s ? i : a), -1);
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: 1920 - 1700, display: 'flex', justifyContent: 'center', opacity: k}}>
    <div style={{maxWidth: 620, background: 'rgba(13,43,94,0.96)', borderRadius: 20, padding: '14px 30px 16px', boxShadow: '0 12px 30px rgba(13,43,94,0.28)', textAlign: 'center', transform: `translateY(${(1 - k) * 16}px) scale(${0.96 + 0.04 * k})`, fontWeight: 700, fontSize: 40, lineHeight: 1.22}}>
      {ws.map((w, i) => <span key={i} style={{color: i === cur ? '#7BE08F' : i < cur ? '#fff' : 'rgba(255,255,255,0.55)'}}>{w}{i < ws.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>;
};

/* ═════════════ en-tête : logo, chapitre, PDCA, barre d'avancement ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 1], [o(I2), 2], [o(I3), 3], [o(I4), 0], [o(I5), 1], [o(CONC), 2]];
const NBK = '#111';
const Header: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT) return null;
  const lo = prog(t, 1.2, 1.4);
  const po = prog(t, 1.4, 1.9);
  let cur = 0, since = 0;
  AT_PDCA.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  const ch = CHAP.reduce((a, c) => (t >= c[0] ? c : a), CHAP[0]);
  const to = prog(t, 1.9, 2.3);
  const pr = cl((t - 1.9) / (OUTRO_AT - 1.9));
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    {to > 0 && <div style={{position: 'absolute', left: 29, top: 29, width: 1022 * pr, height: 7, background: GR, opacity: to}} />}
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

/* ═════════════ son : voix française (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;
const CUES: Sfx[] = [
  {at: 0.55, s: 'soft-whoosh', v: 0.5, dur: 1.5},
  ...[0.06, 1.12, 2.22, 3.33, 5.4].map((at) => ({at: o(at + 0.3), s: 'sfx/thud', v: 0.5})),
  ...[4.86, 4.98, 5.1, 5.22].map((at) => ({at: o(at), s: 'sfx/pop', v: 0.3})),
  ...[9.88, 10.66, 11.12, 11.4].map((at) => ({at: o(at), s: 'sfx/click', v: 0.35})),
  ...[18.3, 24.15, 29.85, 35.4, 58.75, 64.62, 70.55, 77.3, 95.3, 100.6, 120.05, 126.4, 188.05, 191.45, 197.7].map((at) => ({at: o(at), s: 'sfx/swish', v: 0.35})),
  ...[8.63, 21.0, 22.38, 26.4, 30.97, 32.28, 64.9, 72.31, 76.38, 99.95, 102.42, 103.97, 108.39, 122.02, 123.56, 124.97, 128.22, 135.94, 138.35, 183.2, 186.93, 190.6].map((at) => ({at: o(at), s: 'sfx/swish', v: 0.28})),
  ...[14.05, 15.87, 16.63, 19.06, 20.96, 24.38, 33.92, 34.25, 34.86, 35.58, 36.17, 37.65, 39.07, 45.77, 46.47, 47.34, 52.45, 53.08, 53.94, 60.31, 63.81, 64.15, 68.21, 68.5, 68.8, 69.41, 75.06, 80.65, 82.51, 83.16, 83.62, 86.4, 86.5, 86.6, 86.8, 86.9, 87.0, 93.0, 93.55, 94.1, 98.5, 99.45, 113.8, 113.9, 114.0, 114.49, 115.41, 116.65, 124.97, 130.37, 131.96, 133.67, 141.0, 141.12, 141.24, 141.36, 198.75, 198.89, 199.03, 199.17, 200.98].map((at) => ({at: o(at), s: 'sfx/pop', v: 0.3})),
  ...COLS.flatMap((c) => c.rows.map((r) => ({at: o(r.at), s: 'tick', v: 0.35}))),
  ...COLS.map((c) => ({at: o(c.at), s: 'sfx/click', v: 0.35})),
  ...[25.9, 189.75].map((at) => ({at: o(at), s: 'validation', v: 0.4})),
  ...[77.85, 106.74].map((at) => ({at: o(at), s: 'notification', v: 0.35})),
  {at: o(78.25), s: 'sfx/ding', v: 0.2},
  {at: o(91.25), s: 'sfx/whoosh', v: 0.3}, {at: o(114.3), s: 'sfx/whoosh', v: 0.3},
  {at: o(100.73), s: 'soft-whoosh', v: 0.4, dur: 1.5}, {at: o(101.9), s: 'deep-hit', v: 0.3},
  {at: o(95.44), s: 'deep-hit', v: 0.3}, {at: o(182.6), s: 'deep-hit', v: 0.35}, {at: o(191.6), s: 'deep-hit', v: 0.35},
  {at: o(CONC + 0.1), s: 'sfx/whoosh', v: 0.3},
  {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2},
];

export const SiglesQhseEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <SHook />
    <SSst />
    <SLegal />
    <SWorkers />
    <SSites />
    <SEpi />
    <SHse />
    <SPlus />
    <SEco />
    <SOil />
    <SLeak />
    <SShe />
    <SFirst />
    <SMine />
    <SEhs />
    <SMulti />
    <SGlobal />
    <STable />
    <SSame />
    <SGoal />
    <SAsk />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><PillCaptions /></AbsoluteFill>
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-sigles-qhse-epure.m4a')} /></Sequence>
    <SoundDesign cues={CUES.map((c) => (c.s === 'signature-marque' ? c : {...c, v: (c.v ?? 0.3) * SFX_GAIN}))} />
  </AbsoluteFill>
);
