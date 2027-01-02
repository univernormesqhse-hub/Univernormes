/**
 * « Le permis de feu » — capsule verticale (1080 × 1920, 30 images/s) construite sur la voix ElevenLabs fournie (40,4 s),
 * dans le modèle premium de la capsule « Les 5 pourquoi » : identité bleu nuit #0E2A5C, jaune #F2B705, blanc, gris
 * technique, sur fond crème #F3EEE6 (cadres en retrait, lumière douce), typographie Jost, titres qui entrent en
 * resserrant leur espacement de lettres. Modèle UNIVERSNORMES conservé : logo, chapitre de séquence, panneau PDCA,
 * bordure barrière, roues de Deming, ligne de métro, bandeaux de références, sous-titres à mot-clé, barre de progression,
 * carte de fin WhatsApp · UNIVERSNORMES. Storyboard horodaté : livraisons/permis-feu-visite-storyboard.md.
 *   0 accroche      souder, meuler, découper : trois photos ; étincelles ou chaleur ; « RISQUE D'INCENDIE » ; « PERMIS DE FEU »
 *   1 explication   un document qui oblige à réfléchir avant d'agir
 *   2 exigences     le permis précise où, quand, par qui, avec quels moyens de prévention
 *   3-4 schéma/terrain  le poste d'oxycoupage en volume, la zone préparée au mot, la découpe surveillée, la visite
 *   5 audit         signé sans voir le terrain : « qu'un papier »
 *   6 méthode       « UN BON PERMIS commence par une visite. »
 * Un seul mouvement principal à la fois ; transitions différentes à chaque changement d'idée. Voix d'origine, sans musique.
 */
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, EpDeming, HazardFrame, LOGO} from '../epModel/EpModel';
import {captions} from './captions';
import {FONT, PosteFeu3D, Q} from './PosteFeu3D';

/* ═════════════ temps ═════════════ */
const P = 0.5; // la voix démarre à 0,5 s (première image affichée)
const o = (v: number) => v + P;
const useS = () => useT() - P;
const OUTRO_AT = o(40.7);
export const PERMIS_FEU_VISITE_FRAMES = Math.round((OUTRO_AT + 4.0) * 30);
const TRACK = 60 / 30; // resserrement des lettres en 60 images

/* ═════════════ identité ═════════════ */
const BG = '#F3EEE6', NAVY = '#0E2A5C', NAVY2 = '#1C3A72', YEL = '#F2B705', WHITE = '#FFFFFF', GREY = '#6B7685', RED = '#C8322B';
const M = 110;
const CW = 1080 - 2 * M;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lin = (v: number) => v;
const back = (x: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const SHADOW = '0 18px 40px rgba(14,42,92,0.16), 0 3px 8px rgba(14,42,92,0.08)';

let fontPromise: Promise<void> | null = null;
const fontsReady = () => {
  if (!fontPromise) {
    const f = new FontFace('Jost', `url(${staticFile('permis-feu-visite/fonts/jost-latin.woff2')}) format('woff2')`, {weight: '100 900'});
    fontPromise = f.load().then((x) => { document.fonts.add(x); }).then(() => document.fonts.ready).then(() => undefined);
  }
  return fontPromise;
};
const useFonts = () => {
  const [h] = useState(() => delayRender('police Jost'));
  useEffect(() => { fontsReady().then(() => continueRender(h)); }, [h]);
};

/* ═════════════ briques d'animation ═════════════ */
const Rise: React.FC<{at: number; out?: number; d?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, out, d = 0.5, children, style}) => {
  const ts = useS();
  const k = prog(ts, at, at + d, easeOut);
  const q = out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1;
  if (k <= 0 || q <= 0) return null;
  return <div style={{position: 'absolute', overflow: 'hidden', opacity: q, ...style}}><div style={{transform: `translateY(${(1 - k) * 105}%)`}}>{children}</div></div>;
};
const Pop: React.FC<{at: number; out?: number; d?: number; children: React.ReactNode; style?: React.CSSProperties; origin?: string}> = ({at, out, d = 0.45, children, style, origin = '50% 50%'}) => {
  const ts = useS();
  const k = cl((ts - at) / d);
  const q = out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1;
  if (k <= 0 || q <= 0) return null;
  return <div style={{position: 'absolute', opacity: Math.min(1, k * 2.5) * q, transform: `scale(${lerp(0.6, 1, back(k))})`, transformOrigin: origin, ...style}}>{children}</div>;
};
const Fade: React.FC<{at: number; out?: number; d?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, out, d = 0.45, children, style}) => {
  const ts = useS();
  const k = prog(ts, at, at + d, easeInOut) * (out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: k, ...style}}>{children}</div>;
};
const Track: React.FC<{at: number; y: number; children: string; fs: number; wt?: number; c?: string; to?: number; out?: number; x?: number; w?: number; shadow?: string}> = ({at, y, children, fs, wt = 800, c = NAVY, to = 0.03, out, x = M, w = CW, shadow}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = easeInOut(cl((ts - at) / TRACK));
  const ls = lerp(0.3, to, k);
  const a = prog(ts, at, at + 0.5, easeOut) * (out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1);
  if (a <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: wt, fontSize: fs, lineHeight: 1, color: c, letterSpacing: `${ls}em`, paddingLeft: `${ls}em`, boxSizing: 'border-box', whiteSpace: 'nowrap', opacity: a, filter: `blur(${(1 - prog(ts, at, at + 0.5, easeOut)) * 8}px)`, textShadow: shadow}}>{children}</div>;
};
const Kicker: React.FC<{y: number; children: React.ReactNode; c?: string; fs?: number; x?: number; w?: number; align?: 'center' | 'left' | 'right'}> = ({y, children, c = GREY, fs = 24, x = M, w = CW, align = 'center'}) =>
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: FONT, fontWeight: 600, fontSize: fs, letterSpacing: '0.24em', color: c, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{children}</div>;
const Big: React.FC<{children: React.ReactNode; fs: number; c?: string; wt?: number; ls?: string; align?: 'center' | 'left' | 'right'}> = ({children, fs, c = NAVY, wt = 800, ls = '0.01em', align = 'center'}) =>
  <div style={{fontFamily: FONT, fontWeight: wt, fontSize: fs, lineHeight: 1.02, color: c, letterSpacing: ls, textAlign: align, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{children}</div>;
const Mark: React.FC<{at: number; bg?: string; c?: string; fs: number; children: string; pad?: string}> = ({at, bg = YEL, c = NAVY, fs, children, pad = '6px 22px 10px'}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.35, easeOut);
  return <span style={{position: 'relative', display: 'inline-block', padding: pad}}>
    <span style={{position: 'absolute', inset: 0, background: bg, borderRadius: 10, transform: `scaleX(${k})`, transformOrigin: '0 50%'}} />
    <span style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: fs, lineHeight: 1, color: c, textTransform: 'uppercase', letterSpacing: '0.01em', whiteSpace: 'nowrap'}}>{children}</span>
  </span>;
};
const Draw: React.FC<{d: string; a: number; b: number; c?: string; w?: number; len?: number}> = ({d, a, b, c = NAVY, w = 4, len = 1400}) => {
  const ts = useS();
  const k = easeInOut(prog(ts, a, b, lin));
  if (k <= 0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len * k} ${len}`} />
  </svg>;
};
const Grid: React.FC<{dy?: number}> = ({dy = 0}) => <svg width={1080} height={2200} style={{position: 'absolute', left: 0, top: -140 + dy}}>
  <defs><pattern id="pg60" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(14,42,92,0.07)" strokeWidth={1} /></pattern>
    <pattern id="pg300" width={300} height={300} patternUnits="userSpaceOnUse"><path d="M 300 0 L 0 0 0 300" fill="none" stroke="rgba(14,42,92,0.11)" strokeWidth={1.4} /></pattern></defs>
  <rect width={1080} height={2200} fill="url(#pg60)" /><rect width={1080} height={2200} fill="url(#pg300)" />
</svg>;

/* ═════════════ pictogrammes dessinés ═════════════ */
const IcoFlame: React.FC<{s?: number; c?: string; c2?: string}> = ({s = 60, c = '#F28C28', c2 = YEL}) => <svg width={s} height={s} viewBox="0 0 60 60"><path d="M30 4 C34 16 46 22 46 38 C46 50 38 57 30 57 C22 57 14 50 14 38 C14 29 20 24 22 16 C26 22 26 27 28 29 C30 22 29 12 30 4 Z" fill={c} /><path d="M30 30 C33 36 38 39 38 46 C38 52 34 55 30 55 C26 55 22 52 22 46 C22 41 26 38 27 33 C28 36 29 37 30 38 Z" fill={c2} /></svg>;
const IcoSpark: React.FC<{s?: number}> = ({s = 56}) => <svg width={s} height={s} viewBox="0 0 56 56">{Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; const r0 = i % 2 ? 10 : 8, r1 = i % 2 ? 20 : 26; return <line key={i} x1={28 + r0 * Math.cos(a)} y1={28 + r0 * Math.sin(a)} x2={28 + r1 * Math.cos(a)} y2={28 + r1 * Math.sin(a)} stroke={i % 2 ? '#F28C28' : YEL} strokeWidth={5} strokeLinecap="round" />; })}<circle cx={28} cy={28} r={5} fill="#F28C28" /></svg>;
const IcoHeat: React.FC<{s?: number}> = ({s = 56}) => <svg width={s} height={s} viewBox="0 0 56 56"><rect x={22} y={6} width={12} height={32} rx={6} fill="none" stroke={NAVY} strokeWidth={4} /><circle cx={28} cy={42} r={9} fill={RED} stroke={NAVY} strokeWidth={4} /><rect x={25.5} y={18} width={5} height={22} rx={2} fill={RED} />{[14, 22, 30].map((y) => <line key={y} x1={38} y1={y} x2={44} y2={y} stroke={NAVY} strokeWidth={3} strokeLinecap="round" />)}</svg>;
const IcoBulb: React.FC<{s?: number; c?: string}> = ({s = 52, c = WHITE}) => <svg width={s} height={s} viewBox="0 0 52 52"><path d="M26 6 C16 6 10 13 10 21 C10 28 15 31 17 36 L35 36 C37 31 42 28 42 21 C42 13 36 6 26 6 Z" fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" /><path d="M19 41 H33 M21 46 H31" stroke={c} strokeWidth={4} strokeLinecap="round" /><path d="M26 14 V26 M21 22 L26 27 L31 22" stroke={YEL} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const IcoPin: React.FC<{s?: number}> = ({s = 50}) => <svg width={s} height={s} viewBox="0 0 50 50"><path d="M25 4 C16 4 10 11 10 19 C10 30 25 46 25 46 C25 46 40 30 40 19 C40 11 34 4 25 4 Z" fill={WHITE} /><circle cx={25} cy={19} r={6} fill={NAVY} /></svg>;
const IcoClock: React.FC<{s?: number}> = ({s = 50}) => <svg width={s} height={s} viewBox="0 0 50 50"><circle cx={25} cy={25} r={19} fill="none" stroke={WHITE} strokeWidth={4.5} /><path d="M25 13 V25 L33 30" stroke={YEL} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const IcoUser: React.FC<{s?: number}> = ({s = 50}) => <svg width={s} height={s} viewBox="0 0 50 50"><circle cx={25} cy={17} r={9} fill={WHITE} /><path d="M8 45 C8 33 16 28 25 28 C34 28 42 33 42 45 Z" fill={WHITE} /><path d="M15 12 C15 6 35 6 35 12 Z" fill={YEL} /></svg>;
const IcoShield: React.FC<{s?: number}> = ({s = 50}) => <svg width={s} height={s} viewBox="0 0 50 50"><path d="M25 4 L42 10 V24 C42 35 34 42 25 46 C16 42 8 35 8 24 V10 Z" fill={WHITE} /><path d="M17 25 L23 31 L34 19" stroke={NAVY} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/* ═════════════ scènes : enveloppe et transitions ═════════════ */
type Tr = 'fade' | 'zoom' | 'cut' | 'iris' | 'slide' | 'rise';
const Scene: React.FC<{a: number; b: number; tin?: Tr; tout?: Tr; d?: number; z?: number; children: React.ReactNode}> = ({a, b, tin = 'fade', tout = 'fade', d = 0.8, z = 10, children}) => {
  const ts = useS();
  if (ts < a || ts > b + d) return null;
  const ki = tin === 'cut' ? 1 : prog(ts, a, a + d, easeInOut);
  const ko = tout === 'cut' ? (ts < b ? 0 : 1) : prog(ts, b, b + d, easeInOut);
  let opacity = 1, transform = '', filter = '', clipPath = '';
  if (ki < 1) {
    if (tin === 'fade') opacity *= ki;
    if (tin === 'zoom') { opacity *= ki; transform += ` scale(${lerp(0.94, 1, ki)})`; }
    if (tin === 'iris') clipPath = `circle(${lerp(0, 1500, easeInOut(ki))}px at 540px 760px)`;
    if (tin === 'slide') { transform += ` translateX(${(1 - ki) * 1080}px)`; filter = `blur(${(1 - ki) * 10}px)`; }
    if (tin === 'rise') clipPath = `inset(${(1 - ki) * 100}% 0 0 0)`;
  }
  if (ko > 0) {
    if (tout === 'fade') opacity *= 1 - ko;
    if (tout === 'zoom') { opacity *= 1 - ko; transform += ` scale(${lerp(1, 1.14, ko)})`; }
    if (tout === 'slide') { transform += ` translateX(${-ko * 1080}px)`; filter = `blur(${ko * 10}px)`; }
    if (tout === 'cut' && ko >= 1) return null;
    if (tout === 'iris' || tout === 'rise') opacity *= 1 - prog(ts, b + d * 0.5, b + d, lin);
  }
  return <AbsoluteFill style={{opacity, transform: transform || undefined, filter: filter || undefined, clipPath: clipPath || undefined, zIndex: z, transformOrigin: '540px 800px'}}>{children}</AbsoluteFill>;
};

/* ═════════════ 0. ACCROCHE : souder, meuler, découper ═════════════ */
const CARDS: [string, string, number, string][] = [['permisfeu/soudeur-etincelles.jpg', '72% 50%', 0.0, 'SOUDER'], ['permisfeu/meuleuse.jpg', '38% 50%', 0.62, 'MEULER'], ['permisfeu/chalumeau.jpg', '48% 50%', 1.46, 'DÉCOUPER']];
const Chip: React.FC<{ico: React.ReactNode; children: string; w: number}> = ({ico, children, w}) => <div style={{width: w, height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, background: WHITE, borderRadius: 18, boxShadow: SHADOW}}>{ico}<span style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, color: NAVY, letterSpacing: '0.04em'}}>{children}</span></div>;
const SAccroche: React.FC = () => {
  const ts = useS();
  const dof = prog(ts, 7.7, 8.3, easeInOut); // les photos passent au second plan
  return <Scene a={-0.5} b={9.9} tin="cut" tout="zoom">
    {CARDS.map(([src, pos, at, word], i) => {
      const k = prog(ts, at - 0.05, at + 0.4, easeOut);
      const push = prog(ts, at, 9.9, lin);
      return <React.Fragment key={src}>
        <div style={{position: 'absolute', left: 60 + i * 330, top: 282, width: 300, height: 520, borderRadius: 20, overflow: 'hidden', boxShadow: SHADOW, clipPath: `inset(${(1 - k) * 100}% 0 0 0 round 20px)`}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${1.06 + 0.08 * push})`, filter: `blur(${dof * 8}px) saturate(${1 - dof * 0.4})`}} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,42,92,0) 55%, rgba(14,42,92,0.35) 100%)'}} />
        </div>
        <Pop at={at + 0.05} d={0.4} style={{left: 60 + i * 330, top: 826, width: 300, textAlign: 'center'}}><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: NAVY, letterSpacing: '0.06em', opacity: 1 - dof * 0.5}}>{word}</div></Pop>
      </React.Fragment>;
    })}
    <Fade at={2.3} d={0.4}><div style={{position: 'absolute', left: 700, top: 876, width: 300, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 24, letterSpacing: '0.16em', color: GREY}}>AU CHALUMEAU</div></Fade>
    {/* les trois photos deviennent un seul panneau bleu nuit : le titre */}
    {dof > 0 && <div style={{position: 'absolute', left: 60, top: 282, width: 960, height: 520, borderRadius: 22, background: `linear-gradient(180deg, rgba(14,42,92,${0.78 * dof}) 0%, rgba(14,42,92,${0.9 * dof}) 100%)`}}>
      <Fade at={7.96} d={0.4}><Kicker y={44} c="rgba(255,255,255,0.85)" x={0} w={960}>Demande un</Kicker></Fade>
      <Track at={8.9} y={118} fs={128} wt={800} c={WHITE} to={0.04} x={0} w={960}>PERMIS</Track>
      <Track at={9.24} y={262} fs={128} wt={800} c={YEL} to={0.04} x={0} w={960}>DE FEU</Track>
      <Pop at={9.35} d={0.45} style={{left: 480 - 46, top: 412}}><IcoFlame s={92} /></Pop>
    </div>}
    {/* tout travail qui produit des étincelles ou de la chaleur */}
    <Rise at={2.96} style={{left: M, top: 936, width: CW}}><Kicker y={0} x={0}>Tout travail qui produit</Kicker><div style={{height: 32}} /></Rise>
    <Pop at={4.68} d={0.4} style={{left: 100, top: 986}}><Chip ico={<IcoSpark />} w={390}>ÉTINCELLES</Chip></Pop>
    <Fade at={5.3} d={0.3}><div style={{position: 'absolute', left: 490, top: 1016, width: 100, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: GREY}}>OU</div></Fade>
    <Pop at={5.68} d={0.4} style={{left: 590, top: 986}}><Chip ico={<IcoHeat />} w={390}>CHALEUR</Chip></Pop>
    <Rise at={6.16} style={{left: M, top: 1118, width: CW}}><Big fs={50} wt={700}>Dans une zone à</Big></Rise>
    <div style={{position: 'absolute', left: 0, top: 1184, width: 1080, textAlign: 'center'}}>{ts >= 7.04 && <Pop at={7.04} d={0.4} style={{position: 'relative', display: 'inline-block'}}><Mark at={7.06} fs={76} bg={RED} c={WHITE}>Risque d'incendie</Mark></Pop>}</div>
  </Scene>;
};

/* ═════════════ 1-2. EXPLICATION + EXIGENCES : le document ═════════════ */
const Check: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const ts = useS();
  const k = easeInOut(prog(ts, at, at + 0.3, lin));
  return <svg width={64} height={64} style={{position: 'absolute', left: x, top: y}}>
    <rect x={4} y={4} width={56} height={56} rx={12} fill={k > 0.05 ? YEL : WHITE} stroke={NAVY} strokeWidth={3.5} />
    <path d="M 17 33 L 28 44 L 48 20" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${50 * k} 50`} />
  </svg>;
};
const FIELDS: [React.ReactNode, string, number, number][] = [[<IcoPin key="p" />, 'OÙ', 14.76, 46], [<IcoClock key="c" />, 'QUAND', 15.38, 46], [<IcoUser key="u" />, 'PAR QUI', 16.14, 46], [<IcoShield key="s" />, 'MOYENS DE PRÉVENTION', 17.04, 38]];
const scrib = (x: number, y: number, w: number) => { let d = `M ${x} ${y}`; for (let i = 1; i <= 14; i++) d += ` Q ${x + (i - 0.5) * w / 14} ${y + (i % 2 ? -12 : 10)} ${x + i * w / 14} ${y + (i % 3 ? -2 : 3)}`; return d; };
const SDoc: React.FC = () => {
  const ts = useS();
  const hl = prog(ts, 17.15, 17.45, easeOut);
  return <Scene a={9.9} b={Q.start} tin="zoom" tout="cut">
    <Grid dy={-prog(ts, 9.9, 17.6, lin) * 40} />
    <Fade at={9.98} d={0.4}><Kicker y={268}>Le permis de feu</Kicker></Fade>
    <Rise at={10.9} style={{left: M, top: 306, width: CW}}><Big fs={76}>Un document</Big></Rise>
    <Fade at={11.2} d={0.35}><Kicker y={400}>qui oblige à</Kicker></Fade>
    {/* réfléchir → avant → agir */}
    <Pop at={12.18} d={0.4} style={{left: 100, top: 446}}><div style={{width: 360, height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, background: NAVY, borderRadius: 18, boxShadow: SHADOW}}><IcoBulb /><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: WHITE, letterSpacing: '0.04em'}}>RÉFLÉCHIR</span></div></Pop>
    <Draw d="M 470 494 L 606 494" a={12.9} b={13.2} c={YEL} w={8} len={140} />
    <Pop at={13.2} d={0.25} style={{left: 596, top: 480}}><svg width={28} height={28}><path d="M 2 2 L 26 14 L 2 26 Z" fill={YEL} /></svg></Pop>
    <Pop at={12.88} d={0.35} style={{left: 484, top: 436}}><div style={{background: YEL, color: NAVY, fontFamily: FONT, fontWeight: 800, fontSize: 20, letterSpacing: '0.16em', padding: '5px 12px 6px', borderRadius: 6}}>AVANT</div></Pop>
    <Pop at={13.24} d={0.4} style={{left: 630, top: 446}}><div style={{width: 350, height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, background: WHITE, border: `4px solid ${NAVY}`, boxSizing: 'border-box', borderRadius: 18, boxShadow: SHADOW}}><IcoFlame s={50} /><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: NAVY, letterSpacing: '0.04em'}}>AGIR</span></div></Pop>
    {/* il précise : le permis se remplit */}
    <Fade at={13.72} d={0.35}><Kicker y={582}>Il précise</Kicker></Fade>
    <Rise at={13.8} d={0.55} style={{left: 110, top: 624, width: 860, height: 740}}>
      <div style={{width: 860, height: 740, background: WHITE, borderRadius: 20, boxShadow: SHADOW, position: 'relative', overflow: 'hidden'}}>
        <div style={{height: 88, background: NAVY, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 30}}><IcoFlame s={46} /><span style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, letterSpacing: '0.22em', color: WHITE}}>PERMIS DE FEU</span></div>
        {FIELDS.map(([ico, l, at, fs], i) => {
          const k = prog(ts, at - 0.1, at + 0.3, easeOut);
          const y = 106 + i * 156;
          return <div key={l} style={{position: 'absolute', left: 0, top: y, width: 860, height: 140, opacity: 0.25 + 0.75 * k}}>
            {i === 3 && <div style={{position: 'absolute', left: 14, top: 4, width: 832, height: 132, borderRadius: 14, background: 'rgba(242,183,5,0.28)', transform: `scaleX(${hl})`, transformOrigin: '0 50%'}} />}
            <div style={{position: 'absolute', left: 30, top: 26, width: 88, height: 88, borderRadius: '50%', background: k > 0.5 ? NAVY : '#C9CED6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ico}</div>
            <div style={{position: 'absolute', left: 146, top: 24, fontFamily: FONT, fontWeight: 800, fontSize: fs, color: NAVY, whiteSpace: 'nowrap'}}>{l}</div>
            <div style={{position: 'absolute', left: 146, top: 104, width: 560, height: 3, background: '#E1E4EA'}} />
            {i < 3 && <div style={{position: 'absolute', left: 0, top: 0, width: 860, height: 140}}><Check at={at + 0.45} x={752} y={38} /></div>}
            {i < 3 && <div style={{position: 'absolute', left: 0, top: 0}}><svg width={860} height={140} style={{position: 'absolute', left: 0, top: 0}}><path d={scrib(150, 88, 360 + i * 60)} fill="none" stroke={NAVY2} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={`${1200 * easeInOut(prog(ts, at + 0.1, at + 0.55, lin))} 1200`} /></svg></div>}
          </div>;
        })}
        <div style={{position: 'absolute', right: 20, bottom: 12, fontFamily: FONT, fontWeight: 600, fontSize: 15, letterSpacing: '0.2em', color: GREY}}>MODÈLE SIMPLIFIÉ</div>
      </div>
    </Rise>
  </Scene>;
};
/** volet bleu nuit qui monte (document → volume) */
const Wipe: React.FC<{at: number}> = ({at}) => {
  const ts = useS();
  const k = prog(ts, at - 0.45, at + 0.45, easeInOut);
  if (k <= 0 || k >= 1) return null;
  return <div style={{position: 'absolute', left: 0, top: lerp(1920, -2100, k), width: 1080, height: 2100, background: `linear-gradient(180deg, ${YEL} 0px, ${YEL} 18px, ${NAVY} 18px, ${NAVY2} 100%)`, zIndex: 40}} />;
};

/* ═════════════ 3-4. SCHÉMA + TERRAIN : le poste d'oxycoupage en volume ═════════════ */
const Head: React.FC<{a: number; b: number; kicker: string}> = ({a, b, kicker}) => <Fade at={a} out={b}><Kicker y={272}>{kicker}</Kicker></Fade>;
const S3D: React.FC = () => {
  const ts = useS();
  if (ts < Q.start || ts > Q.end + 0.6) return null;
  const k = prog(ts, Q.start, Q.start + 0.25, lin) * (1 - prog(ts, Q.end, Q.end + 0.6, easeInOut));
  return <AbsoluteFill style={{opacity: k, zIndex: 12}}>
    <PosteFeu3D ts={ts} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, background: `linear-gradient(180deg, ${BG} 0%, rgba(243,238,230,0.95) 55%, rgba(243,238,230,0) 100%)`}} />
    <div style={{position: 'absolute', left: 0, top: 1330, width: 1080, height: 590, background: `linear-gradient(180deg, rgba(243,238,230,0) 0%, rgba(243,238,230,0.95) 22%, ${BG} 50%)`}} />
    <Head a={Q.start + 0.05} b={19.55} kicker="Avec quels moyens de prévention ?" />
    <Head a={19.74} b={28.0} kicker="Exemple" />
    <Rise at={20.34} out={22.75} style={{left: M, top: 314, width: CW}}><Big fs={64}>Retirer ou protéger</Big></Rise>
    <Rise at={21.78} out={22.75} style={{left: M, top: 398, width: CW}}><Big fs={38} c={NAVY2} wt={700} ls="0.06em">les matériaux inflammables</Big></Rise>
    <Rise at={22.9} out={24.55} style={{left: M, top: 314, width: CW}}><Big fs={62}>Un extincteur à portée</Big></Rise>
    <Rise at={24.66} out={28.05} style={{left: M - 50, top: 318, width: CW + 100}}><Big fs={50}>Une personne de surveillance</Big></Rise>
    <div style={{position: 'absolute', left: 0, top: 396, width: 1080, display: 'flex', justifyContent: 'center', gap: 18}}>
      {ts >= 26.34 && ts < 28.45 && <Fade at={26.34} out={28.05} style={{position: 'relative', inset: 'auto'}}><Mark at={26.36} fs={40}>Pendant</Mark></Fade>}
      {ts >= 27.34 && ts < 28.45 && <Fade at={27.34} out={28.05} style={{position: 'relative', inset: 'auto'}}><Mark at={27.36} fs={40} bg={NAVY} c={WHITE}>et après</Mark></Fade>}
    </div>
    <Head a={28.22} b={Q.end} kicker="Il est délivré par" />
    <Rise at={29.8} out={Q.end} style={{left: M, top: 316, width: CW}}><Big fs={54}>Une personne responsable</Big></Rise>
    <div style={{position: 'absolute', left: 0, top: 398, width: 1080, textAlign: 'center'}}>{ts >= 30.98 && <Fade at={30.98} out={Q.end} style={{position: 'relative', inset: 'auto'}}><Mark at={31.0} fs={42}>Qui a vu les lieux</Mark></Fade>}</div>
    <Fade at={19.8} out={Q.end - 0.3}><div style={{position: 'absolute', right: 70, top: 1326, fontFamily: FONT, fontWeight: 600, fontSize: 16, letterSpacing: '0.22em', color: GREY}}>SITUATION D'EXEMPLE</div></Fade>
  </AbsoluteFill>;
};

/* ═════════════ 5. AUDIT : signé sans voir le terrain ═════════════ */
const SAudit: React.FC = () => {
  const ts = useS();
  const paper = prog(ts, 36.4, 36.9, easeInOut); // « n'est qu'un papier »
  return <Scene a={Q.end} b={37.4} tin="iris" tout="slide" d={0.7} z={14}>
    <AbsoluteFill style={{background: BG}} />
    <Grid />
    <Pop at={32.82} d={0.4} style={{left: 540 - 180, top: 262, width: 360}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '9px 0 10px', borderRadius: 10, background: `repeating-linear-gradient(-45deg, ${YEL} 0 18px, #1B1B1B 18px 36px)`}}><div style={{background: YEL, padding: '6px 22px 7px', borderRadius: 6, fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: '0.18em', color: NAVY}}>À RETENIR</div></div>
    </Pop>
    <Rise at={33.44} style={{left: M - 30, top: 346, width: CW + 60}}><Big fs={58}>Un permis qui se signe</Big></Rise>
    <Rise at={35.16} style={{left: M, top: 424, width: CW}}><Big fs={36} c={GREY} wt={700} ls="0.08em">sans aller voir le terrain</Big></Rise>
    {/* le permis, signé au bureau */}
    <Pop at={33.6} d={0.5} style={{left: 100, top: 530, width: 480, height: 660}} origin="50% 100%">
      <div style={{width: 480, height: 660, transform: `rotate(${lerp(-3, -9, paper)}deg) translateY(${paper * 24}px)`, filter: `grayscale(${paper}) opacity(${1 - paper * 0.25})`, background: WHITE, borderRadius: 14, boxShadow: '0 24px 50px rgba(14,42,92,0.22)', overflow: 'hidden', position: 'relative'}}>
        <div style={{height: 76, background: NAVY, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 24}}><IcoFlame s={40} /><span style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, letterSpacing: '0.2em', color: WHITE}}>PERMIS DE FEU</span></div>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{position: 'absolute', left: 30, top: 112 + i * 54, width: i % 3 === 2 ? 260 : 400, height: 14, borderRadius: 7, background: '#E3E6EC'}} />)}
        <div style={{position: 'absolute', left: 30, top: 520, fontFamily: FONT, fontWeight: 600, fontSize: 18, letterSpacing: '0.18em', color: GREY}}>SIGNATURE</div>
        <div style={{position: 'absolute', left: 30, top: 610, width: 420, height: 3, background: '#C9CED6'}} />
        <svg width={480} height={660} style={{position: 'absolute', left: 0, top: 0}}><path d="M 60 596 C 80 540 96 548 92 590 C 90 612 112 560 130 566 C 146 572 128 604 150 598 C 172 592 180 556 196 562 C 212 568 200 602 224 596 C 250 590 262 570 300 580 C 330 588 360 572 400 566" fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${700 * easeInOut(prog(ts, 34.72, 35.2, lin))} 700`} /></svg>
      </div>
    </Pop>
    <Pop at={36.72} d={0.35} style={{left: 110, top: 760, width: 460}}><div style={{transform: 'rotate(-14deg)', border: `7px solid ${RED}`, borderRadius: 14, padding: '10px 0 12px', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, letterSpacing: '0.08em', color: RED, background: 'rgba(255,255,255,0.75)'}}>QU'UN PAPIER</div></Pop>
    {/* le contrôle : signé, mais lieux non visités */}
    <Fade at={33.8} d={0.45}><div style={{position: 'absolute', left: 620, top: 560, width: 360, height: 330, background: WHITE, borderRadius: 18, boxShadow: SHADOW, overflow: 'hidden'}}>
      <div style={{height: 74, background: NAVY, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 24}}><div style={{width: 12, height: 38, background: YEL, borderRadius: 3}} /><span style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, letterSpacing: '0.2em', color: WHITE}}>CONTRÔLE</span></div>
      <div style={{position: 'absolute', left: 24, top: 110, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: NAVY}}>Signature</div>
      <Check at={34.95} x={270} y={100} />
      <div style={{position: 'absolute', left: 24, top: 192, width: 312, height: 2, background: '#E6E8EC'}} />
      <div style={{position: 'absolute', left: 24, top: 222, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: NAVY, lineHeight: 1.05}}>Visite<br />des lieux</div>
      {ts >= 35.7 && <svg width={64} height={64} style={{position: 'absolute', left: 270, top: 224}}><rect x={4} y={4} width={56} height={56} rx={12} fill={RED} stroke={NAVY} strokeWidth={3.5} /><path d={`M 18 18 L ${18 + 28 * prog(ts, 35.7, 35.9, easeOut)} ${18 + 28 * prog(ts, 35.7, 35.9, easeOut)} M 46 18 L ${46 - 28 * prog(ts, 35.85, 36.05, easeOut)} ${18 + 28 * prog(ts, 35.85, 36.05, easeOut)}`} stroke={WHITE} strokeWidth={6} strokeLinecap="round" /></svg>}
    </div></Fade>
    <Fade at={35.3} d={0.4}><div style={{position: 'absolute', left: 620, top: 930, width: 360, height: 250, borderRadius: 18, overflow: 'hidden', boxShadow: SHADOW}}>
      <Img src={staticFile('permisfeu/chalumeau.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: `saturate(${1 - prog(ts, 35.7, 36.1, easeOut) * 0.8})`}} />
      <div style={{position: 'absolute', left: 14, top: 12, background: 'rgba(14,42,92,0.85)', color: WHITE, fontFamily: FONT, fontWeight: 700, fontSize: 18, letterSpacing: '0.18em', padding: '5px 10px 6px', borderRadius: 6}}>LE TERRAIN</div>
      {ts >= 35.72 && <svg width={360} height={250} style={{position: 'absolute', left: 0, top: 0}}><path d={`M 110 55 L ${110 + 140 * prog(ts, 35.72, 35.92, easeOut)} ${55 + 140 * prog(ts, 35.72, 35.92, easeOut)} M 250 55 L ${250 - 140 * prog(ts, 35.86, 36.06, easeOut)} ${55 + 140 * prog(ts, 35.86, 36.06, easeOut)}`} stroke={RED} strokeWidth={14} strokeLinecap="round" /></svg>}
    </div></Fade>
    <div style={{position: 'absolute', left: 0, top: 1222, width: 1080, textAlign: 'center'}}>{ts >= 36.2 && <Pop at={36.2} d={0.4} style={{position: 'relative', display: 'inline-block'}}><Mark at={36.22} fs={66} bg={RED} c={WHITE}>N'est qu'un papier</Mark></Pop>}</div>
  </Scene>;
};

/* ═════════════ 6. MÉTHODE : un bon permis commence par une visite ═════════════ */
const STEPS: [string, number, number][] = [['VISITE', 38.2, 250], ['MESURES', 38.36, 270], ['SIGNATURE', 38.52, 310]];
const SMethode: React.FC = () => {
  const ts = useS();
  const lit = prog(ts, 39.62, 39.9, easeOut);
  let x = (1080 - (250 + 270 + 310 + 2 * 44)) / 2;
  return <Scene a={37.4} b={40.7} tin="slide" tout="fade" d={0.7}>
    <AbsoluteFill style={{background: BG}} />
    <div style={{position: 'absolute', left: 90, top: 262, width: 900, height: 540, borderRadius: 22, overflow: 'hidden', boxShadow: SHADOW}}>
      <Img src={staticFile('conformite-jure-facto-epure/photos/photo-audit-terrain.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${1.04 + 0.06 * prog(ts, 37.4, 40.8, lin)})`}} />
      <div style={{position: 'absolute', right: 18, bottom: 14, fontFamily: FONT, fontWeight: 600, fontSize: 16, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.9)'}}>SITUATION D'EXEMPLE</div>
    </div>
    <Track at={37.9} y={846} fs={80} to={0.05} x={0} w={1080}>UN BON PERMIS</Track>
    <Fade at={38.62} d={0.35}><Kicker y={956}>commence par</Kicker></Fade>
    <div style={{position: 'absolute', left: 0, top: 1000, width: 1080, textAlign: 'center'}}>{ts >= 39.46 && <Pop at={39.46} d={0.4} style={{position: 'relative', display: 'inline-block'}}><Mark at={39.5} fs={96}>une visite.</Mark></Pop>}</div>
    {STEPS.map(([l, at, w], i) => {
      const x0 = x; x += w + 44;
      const on = i === 0 ? lit : 0;
      return <React.Fragment key={l}>
        <Pop at={at} d={0.35} style={{left: x0, top: 1176}}><div style={{width: w, height: 86, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 12, boxSizing: 'border-box', borderRadius: 43, background: on > 0.5 ? YEL : WHITE, boxShadow: SHADOW, transform: `scale(${1 + 0.08 * on})`}}>
          <div style={{width: 62, height: 62, borderRadius: '50%', background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: on > 0.5 ? YEL : WHITE}}>{i + 1}</div>
          <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: NAVY, letterSpacing: '0.04em'}}>{l}</span>
        </div></Pop>
        {i < 2 && <Pop at={at + 0.1} d={0.3} style={{left: x0 + w + 10, top: 1204}}><svg width={24} height={30}><path d="M 4 3 L 20 15 L 4 27" fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>}
      </React.Fragment>;
    })}
  </Scene>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ═════════════ */
const CHAP: [number, string, string][] = [[-9, '', 'ACCROCHE · TRAVAUX PAR POINTS CHAUDS'], [9.9, '01', "EXPLICATION · RÉFLÉCHIR AVANT D'AGIR"], [13.72, '02', 'EXIGENCES · OÙ, QUAND, PAR QUI, COMMENT'],
  [Q.start, '03', 'SCHÉMA · PRÉPARER LA ZONE DE TRAVAIL'], [28.22, '04', 'TERRAIN · LA VISITE DES LIEUX'], [Q.end, '05', 'AUDIT · SIGNÉ SANS VISITE ?'], [37.4, '06', 'MÉTHODE · COMMENCER PAR LA VISITE']];
/** PDCA : faire (les travaux), planifier (le permis), faire (la zone préparée), vérifier (la visite, le contrôle), planifier */
const AT_PDCA: [number, number][] = [[-9, 1], [9.9, 0], [Q.start, 1], [28.22, 2], [37.4, 0]];
const Header: React.FC = () => {
  const t = useT(), ts = useS();
  if (t > OUTRO_AT + 0.6) return null;
  const q = 1 - prog(t, OUTRO_AT, OUTRO_AT + 0.5, easeInOut);
  const i = CHAP.reduce((a, c, k) => (ts >= c[0] ? k : a), 0);
  const ci = AT_PDCA.reduce((a, [at, v]) => (ts >= at ? v : a), 0);
  const chk = prog(ts, CHAP[i][0], CHAP[i][0] + 0.45, easeOut);
  const [, lab, col] = AT_PDCA_L[ci];
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none', opacity: q}}>
    <div style={{position: 'absolute', left: '50%', top: 52, transform: 'translateX(-50%)', background: WHITE, padding: '10px 26px', borderRadius: 18, boxShadow: SHADOW}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 184, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontWeight: 700, fontSize: 22, letterSpacing: '0.12em', color: WHITE, background: NAVY, padding: '8px 20px 9px', borderRadius: 30, boxShadow: SHADOW, whiteSpace: 'nowrap', opacity: i > 0 ? chk : 1, transform: `translateY(${(1 - (i > 0 ? chk : 1)) * 10}px)`}}>
        {CHAP[i][1] && <span style={{color: NAVY, background: YEL, borderRadius: 14, padding: '1px 9px 2px', fontWeight: 800}}>{CHAP[i][1]}</span>}{CHAP[i][2]}
      </div>
    </div>
    <div style={{position: 'absolute', left: 48, top: 56, display: 'flex', alignItems: 'center', gap: 10, background: WHITE, padding: '8px 16px 8px 8px', borderRadius: 16, boxShadow: SHADOW, transform: 'scale(1.15)', transformOrigin: '0 0'}}>
      <svg width={60} height={60} viewBox="-42 -42 84 84">
        {AT_PDCA_L.map(([l, , c], k) => { const a0 = -90 + k * 90, a1 = a0 + 90, r = 38; const pp = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = pp(a0), [x1, y1] = pp(a1); const m = pp(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={k === ci ? c : '#E7E9EE'} stroke={WHITE} strokeWidth={2} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 7} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill={k === ci ? WHITE : '#A3A9B3'}>{l}</text></g>; })}
        <circle r={9} fill={WHITE} />
      </svg>
      <div style={{fontFamily: FONT}}>
        <div style={{fontWeight: 600, fontSize: 12, letterSpacing: '0.16em', color: GREY}}>PDCA · ÉTAPE</div>
        <div style={{fontWeight: 800, fontSize: 22, color: col, lineHeight: 1}}>{lab}</div>
        <div style={{marginTop: 4, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12, letterSpacing: '0.06em', color: NAVY}}>
          <span style={{display: 'inline-flex', width: 22, height: 14, border: `1px solid ${NAVY}`}}><span style={{flex: 1, background: '#0055A4'}} /><span style={{flex: 1, background: '#fff'}} /><span style={{flex: 1, background: '#EF4135'}} /></span>DROIT FRANÇAIS
        </div>
      </div>
    </div>
  </AbsoluteFill>;
};

/* ═════════════ panneau bas : ligne de métro et bandeaux de références ═════════════ */
const STATIONS: [string, number][] = [['Accroche', -9], ['Document', 9.9], ['Exigences', 13.72], ['Schéma', Q.start], ['Terrain', 28.22], ['Audit', Q.end], ['Visite', 37.4]];
type Ref = [string, string];
const BANDS: [number, number, Ref[], string][] = [
  [-0.5, 13.72, [['ISO 45001:2018 § 6.1.2.1', 'Identification des dangers'], ['ISO 45001:2018 § 8.1.2', 'Éliminer les dangers et réduire les risques']], 'Travaux par points chauds recensés'],
  [13.72, 28.22, [['Code du travail, art. R. 4227-28', "Combattre rapidement tout début d'incendie"], ['ISO 45001:2018 § 8.2', "Préparation et réponse aux situations d'urgence"]], 'Permis rempli : lieu, date, intervenants, mesures'],
  [28.22, Q.end, [['Code du travail, art. R. 4512-2', 'Inspection commune préalable des lieux'], ['ISO 45001:2018 § 8.1.4.2', 'Intervenants extérieurs']], 'Visite des lieux tracée sur le permis'],
  [Q.end, 40.7, [['Code du travail, art. R. 4512-6', "Analyse commune des risques après l'inspection"], ['ISO 45001:2018 § 7.5.3', 'Maîtrise des informations documentées']], 'Permis signé après la visite, conservé'],
];
const Panel: React.FC = () => {
  const t = useT(), ts = useS();
  const q = prog(t, 1.2, 1.8, easeInOut) * (1 - prog(t, OUTRO_AT, OUTRO_AT + 0.5, easeInOut));
  if (q <= 0) return null;
  const cur = STATIONS.reduce((a, [, at], k) => (ts >= at ? k : a), 0);
  const kk = prog(ts, STATIONS[cur][1], STATIONS[cur][1] + 0.5, easeOut);
  const X0 = 120, X1 = 960, st = (X1 - X0) / (STATIONS.length - 1);
  return <div style={{position: 'absolute', left: 60, top: 1400, width: 960, height: 206, opacity: q, zIndex: 60, background: 'rgba(255,255,255,0.94)', borderRadius: 18, boxShadow: SHADOW}}>
    <svg width={960} height={80} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={X0 - 60} y1={24} x2={X1 - 60} y2={24} stroke="#DDE0E6" strokeWidth={4} strokeLinecap="round" />
      <line x1={X0 - 60} y1={24} x2={X0 - 60 + st * cur} y2={24} stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
      {STATIONS.map((_, k) => { const x = X0 - 60 + st * k; const now = k === cur; return <g key={k}>
        <circle cx={x} cy={24} r={now ? 10 : 7} fill={k <= cur ? NAVY : WHITE} stroke={NAVY} strokeWidth={3} />
        {now && <circle cx={x} cy={24} r={17} fill="none" stroke={YEL} strokeWidth={4} opacity={kk} />}
      </g>; })}
    </svg>
    {STATIONS.map(([l], k) => <div key={l} style={{position: 'absolute', left: X0 - 60 + st * k - 70, width: 140, top: 44, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 15, letterSpacing: '0.12em', color: k === cur ? NAVY : '#9AA1AC', textTransform: 'uppercase'}}>{l}</div>)}
    {BANDS.map(([a, b, refs, proof], i) => {
      const k = prog(ts, Math.max(a, 0.9) + 0.4, Math.max(a, 0.9) + 0.9, easeInOut) * (1 - prog(ts, b, b + 0.4, easeInOut));
      if (k <= 0) return null;
      return <div key={i} style={{position: 'absolute', left: 26, width: 908, top: 76, opacity: k, fontFamily: FONT}}>
        {refs.map(([r, l]) => <div key={r} style={{display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 21, lineHeight: 1.4, color: NAVY, whiteSpace: 'nowrap', overflow: 'hidden'}}><span style={{fontWeight: 800, flexShrink: 0}}>{r}</span><span style={{fontWeight: 500, color: '#3B4A63'}}>{l}</span></div>)}
        <div style={{marginTop: 6, display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, color: GREY}}><span style={{background: YEL, color: NAVY, fontWeight: 800, letterSpacing: '0.14em', fontSize: 14, padding: '3px 9px 4px', borderRadius: 5}}>PREUVE À GARDER</span><span style={{fontWeight: 500}}>{proof}</span></div>
      </div>;
    })}
  </div>;
};

/* ═════════════ sous-titres : corps gras, mot-clé en grand souligné jaune (0,15 s d'avance, entrée de 6 images) ═════════════ */
const Captions: React.FC = () => {
  const t = useT() + 0.15;
  if (t < 0.5 || t > OUTRO_AT) return null;
  const cap = captions.find((c, i) => t >= c.start && t < Math.min(c.end + 0.25, captions[i + 1]?.start ?? 1e9));
  if (!cap) return null;
  const words = cap.text.split(' ');
  const core = (w: string) => w.replace(/[.,?:;!…»«\u00a0]+/g, '');
  const hasKey = words.length >= 2 && core(words[words.length - 1]).length >= 4;
  const body = hasKey ? words.slice(0, -1) : words;
  const at = words.map((_, i) => cap.w[i] ?? cap.start);
  const k0 = prog(t, cap.start, cap.start + 0.2, lin);
  const kk = hasKey ? prog(t, at[words.length - 1] - 0.05, at[words.length - 1] + 0.2, lin) : 0;
  const halo = '0 0 12px #F3EEE6, 0 0 24px #F3EEE6, 0 0 4px #F3EEE6';
  return <div style={{position: 'absolute', left: 50, right: 50, top: 1630, textAlign: 'center', opacity: k0, zIndex: 100, fontFamily: FONT}}>
    {body.length > 0 && <div style={{fontWeight: 600, fontSize: 44, lineHeight: 1.2, textShadow: halo}}>{body.map((w, i) => <span key={i} style={{color: t >= at[i] ? NAVY : '#B9BEC7', marginRight: 11}}>{w}</span>)}</div>}
    {hasKey && <div style={{display: 'inline-block', position: 'relative', opacity: kk, marginTop: 2}}>
      <div style={{position: 'absolute', left: -6, right: -6, bottom: 6, height: 22, background: YEL, borderRadius: 4, transform: `scaleX(${kk})`, transformOrigin: '0 50%'}} />
      <span style={{position: 'relative', fontWeight: 800, fontSize: 78, lineHeight: 1.05, color: NAVY}}>{words[words.length - 1]}</span>
    </div>}
  </div>;
};
const Progress: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT) return null;
  return <div style={{position: 'absolute', left: 60, top: 1862, width: 960, height: 8, borderRadius: 4, background: 'rgba(14,42,92,0.12)', zIndex: 119, overflow: 'hidden'}}><div style={{width: `${Math.min(1, t / OUTRO_AT) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${NAVY}, ${NAVY2} 70%, ${YEL})`}} /></div>;
};
const Corners: React.FC = () => {
  const t = useT();
  const q = prog(t, 1.0, 1.6, easeInOut) * (1 - prog(t, OUTRO_AT - 0.3, OUTRO_AT + 0.4, easeInOut));
  if (q <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: q, zIndex: 35, pointerEvents: 'none'}}><EpDeming id="pfA" cx={1050} cy={30} r={250} rot={t * 6} /><EpDeming id="pfB" cx={30} cy={1890} r={250} rot={45 - t * 6} /></div>;
};
const Light: React.FC = () => <AbsoluteFill style={{background: `radial-gradient(110% 70% at 18% 0%, #FBF8F2 0%, rgba(243,238,230,0) 60%), radial-gradient(120% 90% at 50% 50%, rgba(0,0,0,0) 60%, rgba(120,100,70,0.12) 100%)`, pointerEvents: 'none', zIndex: 1}} />;

/* ═════════════ couverture (première image) ═════════════ */
const Cover: React.FC = () => {
  const t = useT();
  const k = 1 - prog(t, 0.45, 1.05, easeInOut);
  if (k <= 0) return null;
  return <AbsoluteFill style={{background: BG, opacity: k, zIndex: 110}}>
    <Light />
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
    <div style={{position: 'absolute', left: 0, width: 1080, top: 360, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 26, letterSpacing: '0.3em', color: GREY}}>TRAVAUX PAR POINTS CHAUDS</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 404, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 160, lineHeight: 1, color: NAVY, letterSpacing: '0.02em'}}>PERMIS</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 574, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
      <div style={{width: 150, height: 150, borderRadius: '50%', background: YEL, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}><IcoFlame s={104} c={RED} c2="#F28C28" /></div>
      <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 160, lineHeight: 1, color: NAVY}}>DE FEU</span>
    </div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 790, textAlign: 'center', fontFamily: FONT, fontWeight: 500, fontSize: 44, color: NAVY}}>Un bon permis commence par <span style={{background: YEL, padding: '0 12px 4px', borderRadius: 8, fontWeight: 700}}>une visite</span></div>
    <div style={{position: 'absolute', left: 90, top: 910, width: 900, height: 660, borderRadius: 22, overflow: 'hidden', boxShadow: SHADOW}}><Img src={staticFile('permisfeu/soudeur-etincelles.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '60% 50%', transform: 'scale(1.04)'}} /></div>
  </AbsoluteFill>;
};

/* ═════════════ fin : « UNIVERSNORMES » (espacement 0,3 em → 0,15 em en 60 images, puis maintien) ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = prog(t, a, a + 0.6, easeInOut);
  const t0 = a + 0.35;
  const tk = easeInOut(cl((t - t0) / TRACK));
  const ls = lerp(0.3, 0.15, tk);
  const f = (x: number) => prog(t, x, x + 0.45, easeOut);
  return <AbsoluteFill style={{background: BG, zIndex: 80, opacity: k, fontFamily: FONT}}>
    <Light />
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 160, top: 520, width: 320, opacity: f(a + 0.1)}} />
    {t > t0 && <div style={{position: 'absolute', left: 60, width: 960, top: 880, textAlign: 'center', fontWeight: 800, fontSize: 70, color: NAVY, letterSpacing: `${ls}em`, paddingLeft: `${ls}em`, boxSizing: 'border-box', whiteSpace: 'nowrap', opacity: prog(t, t0, t0 + 0.5, easeOut), filter: `blur(${(1 - prog(t, t0, t0 + 0.5, easeOut)) * 8}px)`}}>UNIVERSNORMES</div>}
    <div style={{position: 'absolute', left: 440, width: 200, top: 1000, height: 8, background: YEL, borderRadius: 4, transform: `scaleX(${f(a + 1.2)})`}} />
    <div style={{position: 'absolute', left: 60, width: 960, top: 1040, textAlign: 'center', fontWeight: 600, fontSize: 46, color: NAVY, opacity: f(a + 1.4)}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 60, width: 960, top: 1118, textAlign: 'center', fontWeight: 600, fontSize: 22, letterSpacing: '0.24em', color: GREY, opacity: f(a + 1.7)}}>FORMATIONS · AUDITS · ACCOMPAGNEMENT · CONSEIL</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1196, display: 'flex', justifyContent: 'center', opacity: f(a + 2.0), transform: `scale(${lerp(0.9, 1, f(a + 2.0))})`}}><div style={{background: NAVY, color: WHITE, fontWeight: 700, fontSize: 32, letterSpacing: '0.16em', padding: '16px 36px 18px', borderRadius: 40, boxShadow: SHADOW}}>WHATSAPP · <span style={{color: YEL}}>UNIVERSNORMES</span></div></div>
    <div style={{position: 'absolute', left: 60, width: 960, top: 1320, textAlign: 'center', fontWeight: 500, fontSize: 34, color: GREY, opacity: f(a + 2.4)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;
const CUES: {at: number; s: string; v: number; dur?: number}[] = [
  {at: 0.62, s: 'sfx/pop', v: 0.5}, {at: 1.46, s: 'sfx/pop', v: 0.5}, {at: 4.68, s: 'sfx/pop', v: 0.55}, {at: 5.68, s: 'sfx/pop', v: 0.55}, {at: 7.04, s: 'tension', v: 0.3, dur: 1.5},
  {at: 7.7, s: 'soft-whoosh', v: 0.5, dur: 1.5}, {at: 8.9, s: 'bass-hit', v: 0.5, dur: 2}, {at: 9.9, s: 'sfx/whoosh', v: 0.5},
  {at: 10.9, s: 'sfx/swish', v: 0.4}, {at: 12.18, s: 'sfx/click', v: 0.5}, {at: 12.9, s: 'sfx/swish', v: 0.4}, {at: 13.24, s: 'sfx/click', v: 0.5}, {at: 13.8, s: 'page', v: 0.45},
  ...[14.76, 15.38, 16.14].map((at) => ({at: at + 0.1, s: 'stylo', v: 0.35, dur: 0.5})), ...[14.76, 15.38, 16.14].map((at) => ({at: at + 0.45, s: 'sfx/click', v: 0.45})), {at: 17.15, s: 'sfx/ding', v: 0.35},
  {at: Q.start - 0.2, s: 'sfx/whoosh', v: 0.6},
  ...[Q.chariot, Q.o2, Q.ac, Q.chaine, Q.detendeurs, Q.clapets, Q.flexibles, Q.chalumeau].map((at) => ({at: at + 0.26, s: 'sfx/click', v: 0.5})),
  {at: Q.wide, s: 'soft-whoosh', v: 0.45, dur: 1.5}, {at: Q.ring, s: 'tension', v: 0.25, dur: 1.5}, {at: Q.retirer, s: 'sfx/swish', v: 0.45}, {at: Q.proteger + 0.4, s: 'sfx/thud', v: 0.5},
  {at: Q.ext + 0.35, s: 'sfx/thud', v: 0.55}, {at: Q.watch, s: 'sfx/pop', v: 0.45}, {at: Q.fire, s: 'soft-whoosh', v: 0.55, dur: 1.2}, {at: Q.off, s: 'sfx/click', v: 0.5},
  {at: Q.up, s: 'sfx/whoosh', v: 0.5}, {at: Q.exp, s: 'sfx/swish', v: 0.5}, {at: Q.back, s: 'sfx/swish', v: 0.45}, {at: 31.45, s: 'sfx/click', v: 0.4}, {at: 31.65, s: 'sfx/click', v: 0.4}, {at: 31.85, s: 'sfx/click', v: 0.4}, {at: 32.05, s: 'validation', v: 0.45},
  {at: Q.end, s: 'soft-whoosh', v: 0.5, dur: 1.5}, {at: 32.82, s: 'alarme', v: 0.12, dur: 0.6}, {at: 33.6, s: 'page', v: 0.45}, {at: 34.72, s: 'stylo', v: 0.5, dur: 0.6}, {at: 34.95, s: 'validation', v: 0.45},
  {at: 35.72, s: 'sfx/thud', v: 0.45}, {at: 36.72, s: 'tampon', v: 0.55},
  {at: 37.4, s: 'sfx/whoosh', v: 0.5}, ...STEPS.map(([, at]) => ({at, s: 'sfx/click', v: 0.45})), {at: 39.62, s: 'sfx/ding', v: 0.45},
];

export const PermisFeuVisite: React.FC = () => {
  useFonts();
  return <AbsoluteFill style={{background: BG, fontFamily: FONT}}>
    <Light />
    <SAccroche /><SDoc /><Wipe at={Q.start} /><S3D /><SAudit /><SMethode />
    <Corners />
    <Panel />
    <EndCard />
    <Header />
    <Captions />
    <Progress />
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-permis-feu-visite.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.3, s: 'signature-marque', v: 0.6, dur: 3.5}]} />
  </AbsoluteFill>;
};
