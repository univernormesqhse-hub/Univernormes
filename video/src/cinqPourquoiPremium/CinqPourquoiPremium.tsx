/**
 * « Les 5 pourquoi » — capsule verticale (1080 × 1920, 30 images/s) construite sur la voix ElevenLabs fournie (53,9 s),
 * selon le « prompt maître » : motion design cinématographique et pédagogique, identité bleu nuit #0E2A5C, jaune #F2B705,
 * blanc, gris technique, posée sur l'arrière-plan crème #F3EEE6 de la vidéo de référence (cadres en retrait, lumière douce).
 * Modèle UNIVERSNORMES conservé : logo, chapitre de séquence, panneau PDCA, bordure barrière, roues de Deming, ligne de
 * métro, bandeaux de références, sous-titres à mot-clé, barre de progression, carte de fin WhatsApp · UNIVERSNORMES.
 * Storyboard horodaté : livraisons/cinq-pourquoi-premium-storyboard.md.
 *   0 accroche      la machine à l'arrêt, « quelle est sa véritable origine ? », carte titre « LES 5 POURQUOI »
 *   1 explication   l'escalier des cinq « pourquoi ? », du problème à l'origine
 *   2-3 terrain/schéma  la pompe en volume : la modification de l'équipement, le symptôme, l'éclaté jusqu'à la cause
 *   4 exigences     un « 5 » monumental, « règle absolue » barrée
 *   5 audit         la chaîne qui dépasse la 5e question, grille de contrôle cochée
 *   6 méthode       l'iceberg : la pointe (symptôme), la masse immergée (cause profonde), « RECHERCHEZ SON ORIGINE. »
 * Un seul mouvement principal à la fois ; transitions différentes à chaque changement d'idée. Voix d'origine, sans musique.
 */
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, EpDeming, HazardFrame, LOGO} from '../epModel/EpModel';
import {captions} from './captions';
import {FONT, PompeModif3D, Q} from './PompeModif3D';

/* ═════════════ temps ═════════════ */
const P = 0.5; // la voix démarre à 0,5 s (première image affichée)
const o = (v: number) => v + P;
const useS = () => useT() - P;
const OUTRO_AT = o(54.0);
export const CINQ_POURQUOI_PREMIUM_FRAMES = Math.round((OUTRO_AT + 4.0) * 30);
const TRACK = 60 / 30; // resserrement des lettres en 60 images (vidéo de référence)

/* ═════════════ identité ═════════════ */
const BG = '#F3EEE6', NAVY = '#0E2A5C', NAVY2 = '#1C3A72', YEL = '#F2B705', WHITE = '#FFFFFF', GREY = '#6B7685', LG = '#C9CDD4', RED = '#C8322B';
const M = 110; // marge latérale du contenu
const CW = 1080 - 2 * M;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lin = (v: number) => v;
const back = (x: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const SHADOW = '0 18px 40px rgba(14,42,92,0.16), 0 3px 8px rgba(14,42,92,0.08)';

let fontPromise: Promise<void> | null = null;
const fontsReady = () => {
  if (!fontPromise) {
    const f = new FontFace('Jost', `url(${staticFile('cinq-pourquoi-premium/fonts/jost-latin.woff2')}) format('woff2')`, {weight: '100 900'});
    fontPromise = f.load().then((x) => { document.fonts.add(x); }).then(() => document.fonts.ready).then(() => undefined);
  }
  return fontPromise;
};
const useFonts = () => {
  const [h] = useState(() => delayRender('police Jost'));
  useEffect(() => { fontsReady().then(() => continueRender(h)); }, [h]);
};

/* ═════════════ briques d'animation ═════════════ */
/** révélation par masque : le contenu monte dans une fenêtre (mask reveal) */
const Rise: React.FC<{at: number; out?: number; d?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, out, d = 0.5, children, style}) => {
  const ts = useS();
  const k = prog(ts, at, at + d, easeOut);
  const q = out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1;
  if (k <= 0 || q <= 0) return null;
  return <div style={{position: 'absolute', overflow: 'hidden', opacity: q, ...style}}><div style={{transform: `translateY(${(1 - k) * 105}%)`}}>{children}</div></div>;
};
/** apparition par échelle (scale animation), avec léger dépassement */
const Pop: React.FC<{at: number; out?: number; d?: number; children: React.ReactNode; style?: React.CSSProperties; origin?: string}> = ({at, out, d = 0.45, children, style, origin = '50% 50%'}) => {
  const ts = useS();
  const k = cl((ts - at) / d);
  const q = out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1;
  if (k <= 0 || q <= 0) return null;
  return <div style={{position: 'absolute', opacity: Math.min(1, k * 2.5) * q, transform: `scale(${lerp(0.6, 1, back(k))})`, transformOrigin: origin, ...style}}>{children}</div>;
};
/** fondu simple */
const Fade: React.FC<{at: number; out?: number; d?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, out, d = 0.45, children, style}) => {
  const ts = useS();
  const k = prog(ts, at, at + d, easeInOut) * (out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: k, ...style}}>{children}</div>;
};
/** titre qui entre en resserrant son espacement de lettres (0,3 em → valeur finale en 60 images), net au bout de 0,5 s */
const Track: React.FC<{at: number; y: number; children: string; fs: number; wt?: number; c?: string; to?: number; out?: number; x?: number; w?: number; shadow?: string}> = ({at, y, children, fs, wt = 800, c = NAVY, to = 0.03, out, x = M, w = CW, shadow}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = easeInOut(cl((ts - at) / TRACK));
  const ls = lerp(0.3, to, k);
  const a = prog(ts, at, at + 0.5, easeOut) * (out !== undefined ? 1 - prog(ts, out, out + 0.35, easeInOut) : 1);
  if (a <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: wt, fontSize: fs, lineHeight: 1, color: c, letterSpacing: `${ls}em`, paddingLeft: `${ls}em`, boxSizing: 'border-box', whiteSpace: 'nowrap', opacity: a, filter: `blur(${(1 - prog(ts, at, at + 0.5, easeOut)) * 8}px)`, textShadow: shadow}}>{children}</div>;
};
/** petites capitales espacées (surtitre) */
const Kicker: React.FC<{y: number; children: React.ReactNode; c?: string; fs?: number; x?: number; w?: number; align?: 'center' | 'left' | 'right'}> = ({y, children, c = GREY, fs = 24, x = M, w = CW, align = 'center'}) =>
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: FONT, fontWeight: 600, fontSize: fs, letterSpacing: '0.24em', color: c, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{children}</div>;
/** titre Jost épais */
const Big: React.FC<{children: React.ReactNode; fs: number; c?: string; wt?: number; ls?: string; align?: 'center' | 'left' | 'right'}> = ({children, fs, c = NAVY, wt = 800, ls = '0.01em', align = 'center'}) =>
  <div style={{fontFamily: FONT, fontWeight: wt, fontSize: fs, lineHeight: 1.02, color: c, letterSpacing: ls, textAlign: align, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{children}</div>;
/** surlignage : un bloc de couleur s'étire de gauche à droite derrière le mot */
const Mark: React.FC<{at: number; bg?: string; c?: string; fs: number; children: string; pad?: string}> = ({at, bg = YEL, c = NAVY, fs, children, pad = '6px 22px 10px'}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.35, easeOut);
  return <span style={{position: 'relative', display: 'inline-block', padding: pad}}>
    <span style={{position: 'absolute', inset: 0, background: bg, borderRadius: 10, transform: `scaleX(${k})`, transformOrigin: '0 50%'}} />
    <span style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: fs, lineHeight: 1, color: c, textTransform: 'uppercase', letterSpacing: '0.01em', whiteSpace: 'nowrap'}}>{children}</span>
  </span>;
};
/** tracé progressif (ligne, flèche, coche) */
const Draw: React.FC<{d: string; a: number; b: number; c?: string; w?: number; len?: number; dash?: string; cap?: 'round' | 'butt'}> = ({d, a, b, c = NAVY, w = 4, len = 1400, dash, cap = 'round'}) => {
  const ts = useS();
  const k = easeInOut(prog(ts, a, b, lin));
  if (k <= 0) return null;
  const id = `m${Math.round(a * 100)}${Math.round(b * 100)}`;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    {dash ? <><defs><mask id={id}><path d={d} fill="none" stroke="#fff" strokeWidth={w + 8} strokeDasharray={`${len * k} ${len}`} /></mask></defs><path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap={cap} mask={`url(#${id})`} /></>
      : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" strokeDasharray={`${len * k} ${len}`} />}
  </svg>;
};
/** trame technique de fond (plan d'ingénieur), en parallaxe lente */
const Grid: React.FC<{dy?: number; o?: number}> = ({dy = 0, o: op = 1}) => <svg width={1080} height={2200} style={{position: 'absolute', left: 0, top: -140 + dy, opacity: op}}>
  <defs><pattern id="g60" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(14,42,92,0.07)" strokeWidth={1} /></pattern>
    <pattern id="g300" width={300} height={300} patternUnits="userSpaceOnUse"><path d="M 300 0 L 0 0 0 300" fill="none" stroke="rgba(14,42,92,0.11)" strokeWidth={1.4} /></pattern></defs>
  <rect width={1080} height={2200} fill="url(#g60)" /><rect width={1080} height={2200} fill="url(#g300)" />
</svg>;
/** poussée de caméra lente sur toute la scène */
const Push: React.FC<{a: number; b: number; amt?: number; origin?: string; children: React.ReactNode}> = ({a, b, amt = 0.035, origin = '540px 800px', children}) => {
  const ts = useS();
  return <AbsoluteFill style={{transform: `scale(${1 + amt * prog(ts, a, b, lin)})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/* ═════════════ pictogrammes dessinés ═════════════ */
const IcoWarn: React.FC<{s?: number; c?: string}> = ({s = 34, c = NAVY}) => <svg width={s} height={s} viewBox="0 0 40 40"><path d="M20 4 L37 34 L3 34 Z" fill="none" stroke={c} strokeWidth={3.6} strokeLinejoin="round" /><path d="M20 15 L20 24" stroke={c} strokeWidth={3.6} strokeLinecap="round" /><circle cx={20} cy={29} r={2.2} fill={c} /></svg>;
const IcoDoc: React.FC<{s?: number}> = ({s = 64}) => <svg width={s} height={s} viewBox="0 0 64 64"><path d="M14 6 H40 L52 18 V58 H14 Z" fill={WHITE} stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" /><path d="M40 6 V18 H52" fill="none" stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" />{[28, 36, 44].map((y) => <path key={y} d={`M22 ${y} H44`} stroke={GREY} strokeWidth={3} strokeLinecap="round" />)}<circle cx={46} cy={48} r={11} fill={YEL} stroke={NAVY} strokeWidth={3} /><path d="M41 48 L45 52 L51 44" fill="none" stroke={NAVY} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const IcoGear: React.FC<{s?: number}> = ({s = 64}) => <svg width={s} height={s} viewBox="0 0 64 64"><g transform="translate(28 30)">{Array.from({length: 8}, (_, i) => <rect key={i} x={-4} y={-22} width={8} height={10} rx={2} fill={NAVY} transform={`rotate(${i * 45})`} />)}<circle r={15} fill={NAVY} /><circle r={6} fill={WHITE} /></g><path d="M44 50 A 14 14 0 0 0 58 36" fill="none" stroke={YEL} strokeWidth={4} strokeLinecap="round" /><path d="M54 33 L58 36 L61 31" fill="none" stroke={YEL} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const IcoTarget: React.FC<{s?: number}> = ({s = 70}) => <svg width={s} height={s} viewBox="0 0 70 70"><circle cx={35} cy={35} r={30} fill="none" stroke={NAVY} strokeWidth={4} /><circle cx={35} cy={35} r={19} fill="none" stroke={NAVY} strokeWidth={4} /><circle cx={35} cy={35} r={8} fill={NAVY} /></svg>;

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
    if (tin === 'iris') clipPath = `circle(${lerp(0, 1500, easeInOut(ki))}px at 540px 700px)`;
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

/* ═════════════ 0. ACCROCHE ═════════════ */
const SAccroche: React.FC = () => {
  const ts = useS();
  const push = prog(ts, -0.5, 5.2, lin);
  const dof = prog(ts, 4.6, 5.4, easeInOut); // la photo passe au second plan : flou + teinte bleu nuit
  return <Scene a={-0.5} b={7.55} tin="cut" tout="zoom">
    {/* la photo d'atelier, en cadre, poussée lente */}
    <div style={{position: 'absolute', left: 90, top: 262, width: 900, height: 640, borderRadius: 22, overflow: 'hidden', boxShadow: SHADOW}}>
      <Img src={staticFile('smi-complet-epure/photos/photo-panne-production.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 45%', transform: `scale(${1.04 + 0.07 * push}) translateX(${-1.2 * push}%)`, filter: `blur(${dof * 9}px) saturate(${1 - dof * 0.4})`}} />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(14,42,92,${0.15 + dof * 0.5}) 0%, rgba(14,42,92,${0.35 + dof * 0.42}) 100%)`}} />
      {/* étiquette accrochée à la machine (plan avant : parallaxe plus rapide) */}
      <Pop at={0.44} out={4.55} style={{left: 150 - 46 * push, top: 250}} origin="0% 100%">
        <div style={{display: 'flex', alignItems: 'center', gap: 12, background: YEL, padding: '12px 22px 13px 16px', borderRadius: 12, boxShadow: '0 12px 26px rgba(0,0,0,0.3)'}}><IcoWarn /><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: NAVY, letterSpacing: '0.12em'}}>PROBLÈME</span></div>
        <svg width={40} height={70} style={{position: 'absolute', left: 30, top: 62}}><line x1={6} y1={0} x2={6} y2={60} stroke={YEL} strokeWidth={4} /><circle cx={6} cy={62} r={8} fill={WHITE} stroke={YEL} strokeWidth={4} /></svg>
      </Pop>
      <div style={{position: 'absolute', right: 18, bottom: 14, fontFamily: FONT, fontWeight: 600, fontSize: 16, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.85)', opacity: 1 - dof}}>SITUATION D'EXEMPLE</div>
      {/* carte titre, sur la photo passée au second plan */}
      <Fade at={5.0} d={0.5}><Kicker y={56} c="rgba(255,255,255,0.82)" x={0} w={900}>Voici une méthode simple</Kicker></Fade>
      <Track at={6.3} y={132} fs={64} wt={700} c={WHITE} to={0.2} x={0} w={900}>LES</Track>
      <Pop at={6.68} d={0.5} style={{left: 450 - 125, top: 218, width: 250, height: 250}}>
        <div style={{width: 250, height: 250, borderRadius: '50%', background: YEL, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.35)'}}><span style={{fontFamily: FONT, fontWeight: 900, fontSize: 200, color: NAVY, lineHeight: 1, marginTop: -8}}>5</span></div>
      </Pop>
      <Track at={7.05} y={500} fs={108} wt={800} c={WHITE} to={0.04} x={0} w={900}>POURQUOI</Track>
    </div>
    {/* la question, mot à mot */}
    <Rise at={0.35} style={{left: M, top: 940, width: CW}}><Kicker y={0} x={0}>Un problème dans votre entreprise ?</Kicker><div style={{height: 34}} /></Rise>
    <Rise at={2.45} style={{left: M, top: 992, width: CW}}><Big fs={62} wt={700}>Quelle est sa</Big></Rise>
    <Rise at={3.3} style={{left: M, top: 1064, width: CW}}><Big fs={104}>Véritable</Big></Rise>
    <div style={{position: 'absolute', left: M, top: 1180, width: CW, textAlign: 'center'}}>{ts >= 3.68 && <Pop at={3.68} d={0.4} style={{position: 'relative', display: 'inline-block'}}><Mark at={3.7} fs={104}>Origine ?</Mark></Pop>}</div>
  </Scene>;
};

/* ═════════════ 1. EXPLICATION : l'escalier des cinq « pourquoi ? » ═════════════ */
const STEP = Array.from({length: 5}, (_, i) => ({x: 160 + i * 92, y: 1130 - i * 126}));
const ST = [12.3, 12.72, 13.14, 13.56, 13.98];
const SExplication: React.FC = () => {
  const ts = useS();
  const climb = easeInOut(prog(ts, 15.1, 16.9, lin));
  const cam = climb * 50; // la caméra accompagne la flèche vers le haut
  const arrow = `M ${STEP[0].x - 20} 1246 L ${STEP[0].x - 20} ${STEP[0].y - 14} ${STEP.slice(1).map((p, i) => `L ${p.x - 20} ${STEP[i].y - 14} L ${p.x - 20} ${p.y - 14}`).join(' ')} L 860 ${STEP[4].y - 14} L 860 ${STEP[4].y - 52}`;
  return <Scene a={7.55} b={17.75} tin="zoom" tout="cut">
    <Grid dy={cam * 0.4} />
    <Kicker y={268}>La méthode des 5 pourquoi</Kicker>
    <Rise at={10.0} style={{left: M, top: 312, width: CW}}><Big fs={78}>Outil d'analyse</Big></Rise>
    <Rise at={10.72} style={{left: M, top: 396, width: CW}}><Big fs={78}>des causes</Big></Rise>
    <Draw d="M 330 490 L 750 490" a={10.9} b={11.4} c={YEL} w={10} len={430} />
    <AbsoluteFill style={{transform: `translateY(${cam}px)`}}>
      {/* le problème, au pied de l'escalier */}
      <Rise at={11.55} style={{left: STEP[0].x - 40, top: 1238, width: 420}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: WHITE, border: `3px solid ${NAVY}`, borderRadius: 14, padding: '12px 24px 13px 16px'}}><IcoWarn s={32} c={RED} /><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: NAVY, letterSpacing: '0.1em'}}>LE PROBLÈME</span></div>
      </Rise>
      {/* cinq marches, l'une après l'autre */}
      {STEP.map((p, i) => { const k = prog(ts, ST[i], ST[i] + 0.4, easeOut); if (k <= 0) return null; return <div key={i} style={{position: 'absolute', left: p.x, top: p.y + (1 - k) * 40, width: 372, height: 96, opacity: k, display: 'flex', background: WHITE, borderRadius: 14, boxShadow: SHADOW, overflow: 'hidden'}}>
        <div style={{width: 96, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 48, color: climb * 5 > i + 0.5 ? YEL : WHITE}}>{i + 1}</div>
        <div style={{flex: 1, display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: FONT, fontWeight: 700, fontSize: 38, color: NAVY, whiteSpace: 'nowrap'}}>POURQUOI&nbsp;?</div>
      </div>; })}
      {/* remonter progressivement : la flèche gravit les marches */}
      <Draw d={arrow} a={15.1} b={16.85} c={YEL} w={9} len={2100} />
      <Pop at={16.8} d={0.3} style={{left: 860 - 20, top: STEP[4].y - 84}}><svg width={40} height={40}><path d="M 4 34 L 20 6 L 36 34 Z" fill={YEL} /></svg></Pop>
      {/* l'origine */}
      <Pop at={16.9} d={0.5} style={{left: 790, top: STEP[4].y - 236, width: 140, height: 140}}><div style={{width: 140, height: 140, borderRadius: '50%', background: YEL, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 14px rgba(242,183,5,0.22), 0 0 0 30px rgba(242,183,5,0.1)'}}><IcoTarget s={82} /></div></Pop>
      <Rise at={17.05} style={{left: 360, top: STEP[4].y - 110, width: 400}}><div style={{textAlign: 'right', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: NAVY, lineHeight: 1}}>L'ORIGINE</div></Rise>
    </AbsoluteFill>
  </Scene>;
};
/** volet bleu nuit qui monte (explication → terrain) */
const Wipe: React.FC<{at: number}> = ({at}) => {
  const ts = useS();
  const k = prog(ts, at - 0.45, at + 0.45, easeInOut);
  if (k <= 0 || k >= 1) return null;
  return <div style={{position: 'absolute', left: 0, top: lerp(1920, -2100, k), width: 1080, height: 2100, background: `linear-gradient(180deg, ${YEL} 0px, ${YEL} 18px, ${NAVY} 18px, ${NAVY2} 100%)`, zIndex: 40}} />;
};

/* ═════════════ 2-3. TERRAIN + SCHÉMA : la pompe en volume ═════════════ */
const Head: React.FC<{a: number; b: number; kicker: string}> = ({a, b, kicker}) => <Fade at={a} out={b}><Kicker y={272}>{kicker}</Kicker></Fade>;
const Card: React.FC<{at: number; out: number; x: number; y: number; ico: React.ReactNode; l1: string; l2: string}> = ({at, out, x, y, ico, l1, l2}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.45, easeOut) * (1 - prog(ts, out, out + 0.35, easeInOut));
  if (k <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y + (1 - k) * 24, width: 420, height: 112, opacity: k, display: 'flex', alignItems: 'center', gap: 16, background: WHITE, borderRadius: 16, boxShadow: SHADOW, padding: '0 18px', boxSizing: 'border-box', borderLeft: `8px solid ${YEL}`}}>
    {ico}<div style={{fontFamily: FONT, fontWeight: 800, fontSize: 29, lineHeight: 1.05, color: NAVY}}>{l1}<br />{l2}</div>
  </div>;
};
const S3D: React.FC = () => {
  const ts = useS();
  if (ts < Q.start || ts > Q.end + 0.8) return null;
  const k = prog(ts, Q.start, Q.start + 0.25, lin) * (1 - prog(ts, Q.end, Q.end + 0.8, easeInOut));
  return <AbsoluteFill style={{opacity: k, zIndex: 12}}>
    <PompeModif3D ts={ts} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, background: `linear-gradient(180deg, ${BG} 0%, rgba(243,238,230,0.95) 55%, rgba(243,238,230,0) 100%)`}} />
    <div style={{position: 'absolute', left: 0, top: 1330, width: 1080, height: 590, background: `linear-gradient(180deg, rgba(243,238,230,0) 0%, rgba(243,238,230,0.95) 22%, ${BG} 50%)`}} />
    {/* terrain : la cause donnée par la voix */}
    <Head a={18.06} b={24.2} kicker="Parce que…" />
    <Rise at={19.45} out={24.2} style={{left: M - 40, top: 316, width: CW + 80}}><Big fs={60}>Maîtrise documentaire</Big></Rise>
    <div style={{position: 'absolute', left: 0, top: 404, width: 1080, textAlign: 'center'}}>{ts >= 21.5 && ts < 24.6 && <Fade at={21.5} out={24.2} style={{position: 'relative', inset: 'auto'}}><Mark at={21.55} fs={46}>Aucune revue adaptée</Mark></Fade>}</div>
    {/* schéma : du symptôme à la cause */}
    <Head a={24.46} b={29.3} kicker="Vous voyez maintenant ?" />
    <Rise at={26.0} out={29.3} style={{left: M, top: 316, width: CW}}><Big fs={70}>Problème apparent</Big></Rise>
    <div style={{position: 'absolute', left: 0, top: 404, width: 1080, textAlign: 'center'}}>{ts >= 27.5 && ts < 29.7 && <Fade at={27.5} out={29.3} style={{position: 'relative', inset: 'auto'}}><Mark at={27.55} fs={46} bg={RED} c={WHITE}>Contamination du produit</Mark></Fade>}</div>
    <Head a={29.46} b={Q.end} kicker="L'analyse remonte à" />
    <Rise at={31.5} out={Q.end} style={{left: M, top: 314, width: CW}}><Big fs={64}>Une défaillance</Big></Rise>
    <Card at={32.45} out={Q.back - 0.2} x={90} y={402} ico={<IcoDoc />} l1="MAÎTRISE" l2="DOCUMENTAIRE" />
    <Card at={33.95} out={Q.back - 0.2} x={570} y={402} ico={<IcoGear />} l1="GESTION DES" l2="MODIFICATIONS" />
    <Fade at={Q.swapOut} out={Q.back - 0.2}><div style={{position: 'absolute', right: 70, top: 1326, fontFamily: FONT, fontWeight: 600, fontSize: 16, letterSpacing: '0.22em', color: GREY}}>SITUATION D'EXEMPLE</div></Fade>
  </AbsoluteFill>;
};

/* ═════════════ 4. EXIGENCES : pas une règle absolue ═════════════ */
const SExigences: React.FC = () => <Scene a={Q.end + 0.1} b={39.3} tin="iris" tout="slide" d={0.7}>
  <Grid />
  <Push a={Q.end} b={39.6} amt={0.04} origin="540px 640px">
    <Pop at={36.1} d={0.4} style={{left: 540 - 190, top: 262, width: 380}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '10px 0 11px', borderRadius: 10, background: `repeating-linear-gradient(-45deg, ${YEL} 0 18px, #1B1B1B 18px 36px)`}}><div style={{background: YEL, padding: '6px 22px 7px', borderRadius: 6, fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '0.18em', color: NAVY}}>ATTENTION</div></div>
    </Pop>
    <Pop at={36.6} d={0.55} style={{left: 0, top: 300, width: 1080, textAlign: 'center'}} origin="50% 60%">
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 600, lineHeight: 1, color: NAVY, textShadow: Array.from({length: 14}, (_, i) => `${i + 1}px ${i + 1}px 0 #0A1F45`).join(', ') + ', 30px 40px 60px rgba(14,42,92,0.25)'}}>5</div>
    </Pop>
    <Track at={37.08} y={930} fs={92} to={0.12}>QUESTIONS</Track>
    <Rise at={37.55} style={{left: M, top: 1052, width: CW}}><Big fs={40} c={GREY} wt={600} ls="0.12em">ne constituent pas</Big></Rise>
    <Rise at={38.48} style={{left: M, top: 1112, width: CW}}><Big fs={70}>une règle absolue</Big></Rise>
    <Draw d="M 150 1156 L 930 1150" a={38.92} b={39.22} c={RED} w={10} len={800} />
  </Push>
</Scene>;

/* ═════════════ 5. AUDIT : des causes établies et vérifiées ═════════════ */
const NX = [150, 280, 410, 540, 670];
const Check: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const ts = useS();
  const k = easeInOut(prog(ts, at, at + 0.3, lin));
  return <svg width={64} height={64} style={{position: 'absolute', left: x, top: y}}>
    <rect x={4} y={4} width={56} height={56} rx={12} fill={k > 0.05 ? YEL : WHITE} stroke={NAVY} strokeWidth={3.5} />
    <path d="M 17 33 L 28 44 L 48 20" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${50 * k} 50`} />
  </svg>;
};
const Row: React.FC<{at: number; y: number; children: React.ReactNode; check?: number}> = ({at, y, children, check}) => <Rise at={at} style={{left: 0, top: y, width: 800, height: 96}}>
  <div style={{height: 96, display: 'flex', alignItems: 'center', gap: 24, paddingLeft: 30}}>
    {check !== undefined ? <div style={{width: 64, height: 64, position: 'relative'}}><Check at={check} x={0} y={0} /></div> : <div style={{width: 64, display: 'flex', justifyContent: 'center'}}><div style={{width: 18, height: 18, borderRadius: '50%', background: NAVY}} /></div>}
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 46, color: NAVY}}>{children}</div>
  </div>
</Rise>;
const SAudit: React.FC = () => {
  const ts = useS();
  return <Scene a={39.3} b={44.75} tin="slide" tout="rise" d={0.7}>
    <Grid />
    <Rise at={39.9} style={{left: M, top: 262, width: CW}}><Big fs={80}>Poursuivre</Big></Rise>
    <Rise at={40.48} style={{left: M, top: 346, width: CW}}><Big fs={80} c={NAVY2}>l'analyse</Big></Rise>
    {/* la chaîne des questions, au-delà de la cinquième */}
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><line x1={NX[0]} y1={520} x2={NX[0] + (NX[4] - NX[0]) * prog(ts, 39.5, 39.9, easeOut)} y2={520} stroke={NAVY} strokeWidth={5} /></svg>
    <Draw d={`M ${NX[4] + 30} 520 L 950 520`} a={40.55} b={41.25} c={YEL} w={6} len={260} dash="14 12" cap="butt" />
    {NX.map((x, i) => <Pop key={i} at={39.5 + i * 0.08} d={0.3} style={{left: x - 30, top: 490, width: 60, height: 60}}><div style={{width: 60, height: 60, borderRadius: '50%', background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: WHITE}}>{i + 1}</div></Pop>)}
    {[800, 920].map((x, i) => <Pop key={x} at={40.85 + i * 0.22} d={0.3} style={{left: x - 30, top: 490, width: 60, height: 60}}><div style={{width: 60, height: 60, borderRadius: '50%', background: BG, border: `4px dashed ${YEL}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#B88A00'}}>{i + 6}</div></Pop>)}
    {/* la séance d'analyse, au second plan (flou de profondeur), puis la grille de contrôle */}
    <Fade at={41.1} d={0.6}><div style={{position: 'absolute', left: 90, top: 610, width: 900, height: 740, borderRadius: 22, overflow: 'hidden'}}><Img src={staticFile('smi-complet-epure/photos/photo-analyse-contexte.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 + 0.04 * prog(ts, 41.1, 44.8, lin)})`, filter: 'blur(7px) saturate(0.75)'}} /><div style={{position: 'absolute', inset: 0, background: 'rgba(14,42,92,0.45)'}} /></div></Fade>
    <Fade at={41.6} d={0.45}><div style={{position: 'absolute', left: 140, top: 700, width: 800, height: 560, background: WHITE, borderRadius: 20, boxShadow: '0 30px 60px rgba(0,0,0,0.3)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 92, background: NAVY, borderRadius: '20px 20px 0 0', display: 'flex', alignItems: 'center', paddingLeft: 34, gap: 16}}><div style={{width: 14, height: 46, background: YEL, borderRadius: 4}} /><span style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, letterSpacing: '0.2em', color: WHITE}}>GRILLE DE CONTRÔLE</span></div>
      <Row at={41.8} y={130}>Causes pertinentes</Row>
      <div style={{position: 'absolute', left: 30, top: 236, width: 740, height: 2, background: '#E6E8EC'}} />
      <Row at={43.0} y={262} check={43.5}>Suffisamment établies</Row>
      <div style={{position: 'absolute', left: 30, top: 368, width: 740, height: 2, background: '#E6E8EC'}} />
      <Row at={44.1} y={394} check={44.38}>Vérifiées</Row>
    </div></Fade>
  </Scene>;
};

/* ═════════════ 6. MÉTHODE : l'iceberg ═════════════ */
const WL = 640; // ligne de flottaison dans le cadre (avant la plongée)
const FR = {x: 60, y: 250, w: 960, h: 1130};
const SMethode: React.FC = () => {
  const ts = useS();
  const dive = easeInOut(prog(ts, 48.05, 49.15, lin)) * 560; // la caméra passe sous la surface
  const rays = 0.07 + 0.03 * Math.sin(ts * 1.3);
  return <Scene a={44.75} b={54.0} tin="rise" tout="fade" d={0.7}>
    <div style={{position: 'absolute', left: FR.x, top: FR.y, width: FR.w, height: FR.h, borderRadius: 26, overflow: 'hidden', boxShadow: SHADOW}}>
      <div style={{position: 'absolute', left: 0, top: -dive, width: FR.w, height: 2400}}>
        {/* ciel et mer */}
        <div style={{position: 'absolute', left: 0, top: 0, width: FR.w, height: WL, background: 'linear-gradient(180deg, #E9EEF5 0%, #F6F3EC 100%)'}} />
        <div style={{position: 'absolute', left: 0, top: WL, width: FR.w, height: 1760, background: `linear-gradient(180deg, #2A5597 0%, ${NAVY2} 22%, ${NAVY} 55%, #07162F 100%)`}} />
        {/* rayons de lumière sous l'eau */}
        <svg width={FR.w} height={1400} style={{position: 'absolute', left: 0, top: WL, opacity: rays * 4}}>
          {[120, 330, 560, 780].map((x, i) => <path key={i} d={`M ${x} 0 L ${x + 60} 0 L ${x + 260} 1400 L ${x + 110} 1400 Z`} fill="rgba(255,255,255,0.16)" />)}
        </svg>
        {/* l'iceberg : pointe émergée, masse immergée */}
        <svg width={FR.w} height={2000} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="ibT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#CFDCEC" /></linearGradient>
            <linearGradient id="ibB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E90C4" /><stop offset="0.5" stopColor="#3E63A0" /><stop offset="1" stopColor="#24457F" /></linearGradient>
          </defs>
          <path d={`M 370 ${WL} L 420 ${WL - 140} L 455 ${WL - 120} L 500 ${WL - 250} L 560 ${WL - 150} L 590 ${WL - 175} L 640 ${WL} Z`} fill="url(#ibT)" stroke="#9FB4D0" strokeWidth={2} />
          <path d={`M 500 ${WL - 250} L 520 ${WL} L 455 ${WL - 120}`} fill="rgba(160,180,208,0.35)" />
          <path d={`M 370 ${WL} L 640 ${WL} L 760 ${WL + 160} L 850 ${WL + 430} L 800 ${WL + 760} L 640 ${WL + 980} L 430 ${WL + 1000} L 250 ${WL + 820} L 150 ${WL + 520} L 210 ${WL + 230} Z`} fill="url(#ibB)" opacity={0.92} />
          <path d={`M 640 ${WL} L 760 ${WL + 160} L 850 ${WL + 430} L 620 ${WL + 380} Z`} fill="rgba(255,255,255,0.08)" />
          <path d={`M 250 ${WL + 820} L 430 ${WL + 1000} L 500 ${WL + 640} Z`} fill="rgba(0,0,0,0.12)" />
          <rect x={0} y={WL - 3} width={FR.w} height={6} fill="rgba(255,255,255,0.7)" />
        </svg>
        {/* le symptôme : la partie visible */}
        <Rise at={46.75} out={48.3} style={{left: 36, top: WL - 250, width: 380}}><div style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, letterSpacing: '0.2em', color: GREY}}>TRAITER</div><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, lineHeight: 1.05, color: NAVY, whiteSpace: 'nowrap'}}>UN SYMPTÔME</div></Rise>
        <Pop at={47.3} out={48.3} d={0.35} style={{left: 36, top: WL - 120}} origin="0 50%"><div style={{background: RED, color: WHITE, fontFamily: FONT, fontWeight: 800, fontSize: 22, letterSpacing: '0.18em', padding: '7px 14px 8px', borderRadius: 6}}>SYMPTÔME</div></Pop>
        <Fade at={47.4} out={48.3} d={0.3}><svg width={FR.w} height={900} style={{position: 'absolute', left: 0, top: 0}}><path d={`M 250 ${WL - 100} L 430 ${WL - 100} L 470 ${WL - 130}`} fill="none" stroke={RED} strokeWidth={3} /><circle cx={470} cy={WL - 130} r={7} fill={WHITE} stroke={RED} strokeWidth={3} /></svg></Fade>
        {/* la cause profonde : ce que l'on ne voit pas */}
        <Rise at={48.95} out={51.85} style={{left: 0, top: WL + 250, width: FR.w}}><div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 26, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.8)'}}>AGIR SUR</div><div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 66, lineHeight: 1.02, color: YEL}}>UNE CAUSE PROFONDE</div></Rise>
      </div>
      {/* ne pas se contenter de corriger */}
      <Fade at={49.9} out={52.0} d={0.4}><div style={{position: 'absolute', left: 0, top: 600, width: FR.w, textAlign: 'center'}}>
        <svg width={150} height={90} viewBox="0 0 150 90"><g transform="rotate(-18 75 45)"><rect x={15} y={27} width={120} height={36} rx={18} fill="#F1D6B8" stroke={WHITE} strokeWidth={3} /><rect x={55} y={27} width={40} height={36} fill="#E3BE98" />{[63, 75, 87].map((x) => [38, 52].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={2.4} fill="#B98F66" />))}</g>{ts > 51.3 && <path d={`M 20 80 L ${20 + 110 * prog(ts, 51.3, 51.6, easeOut)} ${80 - 70 * prog(ts, 51.3, 51.6, easeOut)}`} stroke={RED} strokeWidth={9} strokeLinecap="round" />}</svg>
        <div style={{marginTop: 10, fontFamily: FONT, fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: WHITE}}>NE VOUS CONTENTEZ PAS</div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: WHITE}}>DE CORRIGER</div>
      </div></Fade>
      {/* recherchez son origine : la loupe sur le cœur de l'iceberg */}
      <Pop at={52.2} d={0.5} style={{left: FR.w / 2 - 130, top: 330, width: 260, height: 260}}>
        <svg width={360} height={360} style={{overflow: 'visible'}}><circle cx={130} cy={130} r={110} fill="rgba(242,183,5,0.12)" stroke={YEL} strokeWidth={14} /><circle cx={130} cy={130} r={26} fill={YEL} /><circle cx={130} cy={130} r={50} fill="none" stroke={YEL} strokeWidth={3} opacity={0.6} /><path d="M 210 210 L 290 290" stroke={YEL} strokeWidth={28} strokeLinecap="round" /></svg>
      </Pop>
      <Track at={52.22} y={700} fs={92} c={WHITE} to={0.04} x={0} w={FR.w} shadow="0 6px 24px rgba(0,0,0,0.35)">RECHERCHEZ</Track>
      <Track at={53.05} y={810} fs={84} c={YEL} to={0.03} x={0} w={FR.w} shadow="0 6px 24px rgba(0,0,0,0.35)">SON ORIGINE.</Track>
    </div>
    <Fade at={45.1} out={48.0} d={0.4}><Kicker y={FR.y + 40}>Toute la différence</Kicker></Fade>
  </Scene>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ═════════════ */
const CHAP: [number, string, string][] = [[-9, '', 'ACCROCHE · UN PROBLÈME, UNE ORIGINE'], [7.55, '01', 'EXPLICATION · LES 5 POURQUOI'], [17.75, '02', "TERRAIN · LA MODIFICATION DE L'ÉQUIPEMENT"],
  [24.46, '03', 'SCHÉMA · DU SYMPTÔME À LA CAUSE'], [Q.end, '04', 'EXIGENCES · PAS UNE RÈGLE ABSOLUE'], [39.3, '05', 'AUDIT · CAUSES ÉTABLIES ET VÉRIFIÉES'], [44.75, '06', 'MÉTHODE · AGIR SUR LA CAUSE PROFONDE']];
/** PDCA : vérifier (un problème constaté), agir (analyse des causes), faire (la modification), vérifier (le symptôme), planifier, vérifier, agir */
const AT_PDCA: [number, number][] = [[-9, 2], [7.55, 3], [17.75, 1], [24.46, 2], [Q.end, 0], [39.3, 2], [44.75, 3]];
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
const STATIONS: [string, number][] = [['Accroche', -9], ['Méthode', 7.55], ['Terrain', 17.75], ['Schéma', 24.46], ['Exigences', Q.end], ['Audit', 39.3], ['Cause', 44.75]];
type Ref = [string, string];
const BANDS: [number, number, Ref[], string][] = [
  [-0.5, 17.75, [['ISO 9001:2015 § 10.2.1', 'Non-conformité et action corrective : déterminer les causes'], ['ISO 45001:2018 § 10.2', 'Événements indésirables, non-conformités, actions correctives']], 'Analyse des causes documentée'],
  [17.75, Q.end, [['ISO 9001:2015 § 8.5.6', 'Maîtrise des modifications'], ['ISO 9001:2015 § 7.5.3', 'Maîtrise des informations documentées']], 'Revue des modifications enregistrée'],
  [Q.end, 44.75, [['ISO 9001:2015 § 10.2.1 d)', "Examiner l'efficacité de toute action corrective"], ['ISO 22000:2018 § 10.1', 'Non-conformité et action corrective']], 'Vérification des causes et des actions'],
  [44.75, 54.0, [['ISO 9001:2015 § 10.3', 'Amélioration continue'], ['ISO 45001:2018 § 10.3', 'Amélioration continue']], "Plan d'actions correctives suivi"],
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
/** roues de Deming du modèle, rotation très lente */
const Corners: React.FC = () => {
  const t = useT();
  const q = prog(t, 1.0, 1.6, easeInOut) * (1 - prog(t, OUTRO_AT - 0.3, OUTRO_AT + 0.4, easeInOut));
  if (q <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: q, zIndex: 35, pointerEvents: 'none'}}><EpDeming id="cpA" cx={1050} cy={30} r={250} rot={t * 6} /><EpDeming id="cpB" cx={30} cy={1890} r={250} rot={45 - t * 6} /></div>;
};
/** lumière douce venue du haut à gauche, vignettage léger */
const Light: React.FC = () => <AbsoluteFill style={{background: `radial-gradient(110% 70% at 18% 0%, #FBF8F2 0%, rgba(243,238,230,0) 60%), radial-gradient(120% 90% at 50% 50%, rgba(0,0,0,0) 60%, rgba(120,100,70,0.12) 100%)`, pointerEvents: 'none', zIndex: 1}} />;

/* ═════════════ couverture (première image) ═════════════ */
const Cover: React.FC = () => {
  const t = useT();
  const k = 1 - prog(t, 0.45, 1.05, easeInOut);
  if (k <= 0) return null;
  return <AbsoluteFill style={{background: BG, opacity: k, zIndex: 110}}>
    <Light />
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
    <div style={{position: 'absolute', left: 0, width: 1080, top: 360, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 26, letterSpacing: '0.3em', color: GREY}}>MÉTHODE D'ANALYSE DES CAUSES</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30}}>
      <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 120, color: NAVY}}>LES</span>
      <div style={{width: 210, height: 210, borderRadius: '50%', background: YEL, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}><span style={{fontFamily: FONT, fontWeight: 900, fontSize: 170, color: NAVY, lineHeight: 1, marginTop: -6}}>5</span></div>
    </div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 650, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 150, color: NAVY, letterSpacing: '0.02em'}}>POURQUOI</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 830, textAlign: 'center', fontFamily: FONT, fontWeight: 500, fontSize: 44, color: NAVY}}>Remonter à la <span style={{background: YEL, padding: '0 12px 4px', borderRadius: 8, fontWeight: 700}}>véritable origine</span> d'un problème</div>
    <div style={{position: 'absolute', left: 90, top: 960, width: 900, height: 620, borderRadius: 22, overflow: 'hidden', boxShadow: SHADOW}}><Img src={staticFile('smi-complet-epure/photos/photo-panne-production.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 45%', transform: 'scale(1.04)'}} /></div>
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
  {at: 0.44, s: 'sfx/pop', v: 0.6}, {at: 3.68, s: 'sfx/pop', v: 0.5}, {at: 4.6, s: 'soft-whoosh', v: 0.5, dur: 1.5}, {at: 6.68, s: 'bass-hit', v: 0.5, dur: 2}, {at: 7.55, s: 'sfx/whoosh', v: 0.5},
  {at: 10.9, s: 'sfx/swish', v: 0.4}, {at: 11.55, s: 'sfx/click', v: 0.5}, ...ST.map((at) => ({at, s: 'sfx/click', v: 0.5})), {at: 15.1, s: 'riser', v: 0.35, dur: 2}, {at: 16.9, s: 'sfx/ding', v: 0.45},
  {at: 17.5, s: 'sfx/whoosh', v: 0.6},
  ...[Q.base, Q.moteur, Q.palier, Q.arbre, Q.accouplement, Q.garniture, Q.roue, Q.corps, Q.aspiration].map((at) => ({at: at + 0.28, s: 'sfx/click', v: 0.55})),
  {at: Q.swapOut, s: 'sfx/swish', v: 0.5}, {at: Q.swapIn + 0.28, s: 'sfx/thud', v: 0.55}, {at: Q.orbit, s: 'soft-whoosh', v: 0.45, dur: 1.5}, {at: Q.run, s: 'soft-whoosh', v: 0.45, dur: 1.4},
  {at: Q.contam, s: 'tension', v: 0.3, dur: 1.6}, {at: Q.up, s: 'sfx/whoosh', v: 0.5}, {at: Q.exp, s: 'sfx/swish', v: 0.5}, {at: 31.5, s: 'sfx/ding', v: 0.4}, {at: 32.45, s: 'page', v: 0.45}, {at: 33.95, s: 'page', v: 0.45}, {at: Q.back, s: 'sfx/swish', v: 0.45},
  {at: Q.end + 0.1, s: 'soft-whoosh', v: 0.5, dur: 1.5}, {at: 36.1, s: 'alarme', v: 0.12, dur: 0.6}, {at: 36.6, s: 'bass-hit', v: 0.5, dur: 2}, {at: 38.92, s: 'stylo', v: 0.5, dur: 0.6},
  {at: 39.3, s: 'sfx/whoosh', v: 0.5}, {at: 40.55, s: 'stylo', v: 0.4, dur: 0.8}, {at: 43.5, s: 'validation', v: 0.5}, {at: 44.38, s: 'validation', v: 0.5},
  {at: 44.75, s: 'soft-whoosh', v: 0.55, dur: 1.5}, {at: 47.3, s: 'sfx/pop', v: 0.45}, {at: 48.05, s: 'deep-hit', v: 0.4, dur: 2}, {at: 51.3, s: 'stylo', v: 0.4, dur: 0.5}, {at: 52.2, s: 'riser', v: 0.35, dur: 2},
];

export const CinqPourquoiPremium: React.FC = () => {
  useFonts();
  return <AbsoluteFill style={{background: BG, fontFamily: FONT}}>
    <Light />
    <SAccroche /><SExplication /><Wipe at={17.75} /><S3D /><SExigences /><SAudit /><SMethode />
    <Corners />
    <Panel />
    <EndCard />
    <Header />
    <Captions />
    <Progress />
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-cinq-pourquoi-premium.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.3, s: 'signature-marque', v: 0.6, dur: 3.5}]} />
  </AbsoluteFill>;
};
