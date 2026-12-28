/**
 * « SncTikTok » — publicité TikTok 1080 × 1920, 30 fps, calée sur la voix off fournie (41 s, 28 décembre) : la durée suit la
 * voix (0,2 s d'amorce, 3,6 s de fin pour la signature sonore). Les quatre séquences du prompt sont gardées et synchronisées :
 * 1) accroche (« SNC QHSE », « Ne subissez plus vos non-conformités. Maîtrisez-les. », les non-conformités perdues dans Excel,
 *    e-mail et WhatsApp : icônes qui tombent avec spring() et rebond, tremblement de caméra) ;
 * 2) le problème (trois cartes qui glissent depuis la droite à 8 images d'écart, badge rouge « EN RETARD » qui pulse) ;
 * 3) la solution (glitch, téléphone SNC : tout converge dans l'appli, identifiant tapé à la machine, responsable et échéance
 *    affectés, rappel automatique, causes, vérification, badge orange → vert « EFFICACE », clôture, tableau de bord) ;
 * 4) la fin (logo, « Centralisé. Automatisé. Traçable. » sur la voix, « Lien en bio » avec flèche, slogan).
 * Grands titres : composant `TitrePrincipal` fourni (mot par mot, Excel et WhatsApp en rouge). Sous-titres mot à mot sur la voix.
 * Zones de sécurité : contenu entre y = 150 et y = 1570. Police Inter Bold. Icônes génériques (aucun logo de marque).
 */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {CAPS} from './captions';
import {TitrePrincipal} from './TitrePrincipal';

loadFont({family: 'Inter', url: staticFile('fonts/inter/Inter-Bold.woff2'), weight: '700'});
loadFont({family: 'Inter', url: staticFile('fonts/inter/Inter-ExtraBold.woff2'), weight: '800'});
loadFont({family: 'Inter', url: staticFile('fonts/inter/Inter-Black.woff2'), weight: '900'});

/** voix décalée de 0,2 s : image de la vidéo pour un temps de la voix */
const P = 0.2;
const F = (v: number) => Math.round((v + P) * 30);
export const SNC_TIKTOK_FRAMES = 1350;
const NAVY = '#0B1F3A', GREEN = '#22C55E', RED = '#EF4444', AMBER = '#F59E0B', WHITE = '#FFFFFF';
const FONT = 'Inter, sans-serif';
const SAFE_TOP = 150, SAFE_BOTTOM = 1920 - 350;
const cl = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (f: number, a: number, b: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const useSpring = (from: number, config = {damping: 10, stiffness: 140, mass: 0.7}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  return f < from ? 0 : spring({frame: f - from, fps, config});
};

/* ═════════════ texte mot par mot ═════════════ */
type W = [string, number, string?];
const Words: React.FC<{w: W[]; fs: number; weight?: number; lh?: number; gap?: number}> = ({w, fs, weight = 800, lh = 1.12, gap = 0.26}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  return <div style={{fontFamily: FONT, fontWeight: weight, fontSize: fs, lineHeight: lh, color: WHITE}}>{w.map(([t, at, c], i) => {
    const s = f < at ? 0 : spring({frame: f - at, fps, config: {damping: 11, stiffness: 180, mass: 0.6}});
    return <span key={i} style={{display: 'inline-block', marginRight: fs * gap, opacity: cl(s * 1.4), transform: `translateY(${(1 - s) * 30}px) scale(${0.7 + 0.3 * s})`, color: c ?? WHITE}}>{t}</span>;
  })}</div>;
};

/* ═════════════ icônes génériques (aucun logo de marque) ═════════════ */
const IcoTableur: React.FC<{s: number; red?: number}> = ({s, red = 0}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <rect x={6} y={6} width={88} height={88} rx={18} fill={GREEN} />
  <rect x={18} y={20} width={64} height={60} rx={6} fill={WHITE} />
  {[0, 1, 2, 3].map((r) => <line key={`h${r}`} x1={18} y1={35 + r * 15} x2={82} y2={35 + r * 15} stroke="#9FDCB5" strokeWidth={2} />)}
  {[1, 2].map((c) => <line key={`v${c}`} x1={18 + c * 21.3} y1={20} x2={18 + c * 21.3} y2={80} stroke="#9FDCB5" strokeWidth={2} />)}
  <rect x={18} y={20} width={64} height={15} rx={4} fill="#BFEBD0" />
  <rect x={39.5} y={50} width={21} height={15} fill={RED} opacity={red} />
</svg>;
const IcoMessage: React.FC<{s: number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <path d="M 50 10 C 26 10 10 26 10 46 C 10 58 15 67 23 74 L 18 90 L 36 82 C 40 83 45 84 50 84 C 74 84 90 68 90 47 C 90 26 74 10 50 10 Z" fill={GREEN} />
  {[34, 50, 66].map((x) => <circle key={x} cx={x} cy={47} r={6} fill={WHITE} />)}
</svg>;
const IcoMail: React.FC<{s: number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <rect x={8} y={22} width={84} height={58} rx={10} fill={WHITE} />
  <path d="M 12 28 L 50 56 L 88 28" fill="none" stroke={AMBER} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
  <circle cx={84} cy={24} r={12} fill={RED} /><text x={84} y={29} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill={WHITE}>!</text>
</svg>;
const IcoPapier: React.FC<{s: number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <path d="M 22 6 L 66 6 L 82 22 L 82 94 L 22 94 Z" fill="#F4F1E8" />
  <path d="M 66 6 L 66 22 L 82 22 Z" fill="#D9D2BF" />
  {[34, 46, 58, 70, 82].map((y, i) => <line key={y} x1={30} y1={y} x2={i % 2 ? 62 : 74} y2={y} stroke="#B8B09A" strokeWidth={4} strokeLinecap="round" />)}
  <path d="M 30 22 L 54 22" stroke={RED} strokeWidth={4} strokeLinecap="round" />
</svg>;

/* ═════════════ fond ═════════════ */
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% ${40 + 6 * Math.sin(f / 40)}%, #16355F 0%, ${NAVY} 62%, #071427 100%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.16}}>
      {Array.from({length: 18}, (_, r) => Array.from({length: 11}, (_, c) => <circle key={`${r}-${c}`} cx={50 + c * 98} cy={60 + r * 108 + ((f * 0.4) % 108)} r={2.2} fill={WHITE} />))}
    </svg>
  </AbsoluteFill>;
};


/** titre fourni par l'utilisateur, posé dans la zone sûre, entrée au temps de la voix, sortie en fondu */
const Titre: React.FC<{text: string; from: number; to: number; y: number}> = ({text, from, to, y}) => {
  const f = useCurrentFrame();
  if (f < from || f > to + 8) return null;
  const q = 1 - ramp(f, to, to + 8);
  return <Sequence from={from} layout="none"><div style={{position: 'absolute', left: 40, width: 1000, top: y, opacity: q, transform: `translateY(${(1 - q) * -30}px)`}}><TitrePrincipal text={text} /></div></Sequence>;
};

/* ═════════════ 1) l'accroche ═════════════ */
/** fiches « NC » qui tombent en vrac puis se rangent et passent au vert à « Maîtrisez-les » */
const NC_TICKETS = Array.from({length: 6}, (_, i) => ({x: 120 + (i % 3) * 300 + (random(`tx${i}`) - 0.5) * 60, y: 900 + Math.floor(i / 3) * 230 + (random(`ty${i}`) - 0.5) * 60, r: (random(`tr${i}`) - 0.5) * 50}));
const Seq1: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f > 300) return null;
  /* tremblement : une impulsion à chaque chute */
  const lands = [F(3.79) + 9, ...ICONS.map((ic) => ic.at + 9)];
  const sh = lands.reduce((m, l) => m + (f >= l ? Math.exp(-(f - l) / 4.5) : 0), 0);
  const shake = `translate(${Math.sin(f * 2.7) * 9 * sh}px, ${Math.cos(f * 3.3) * 7 * sh}px) rotate(${Math.sin(f * 1.9) * 0.5 * sh}deg)`;
  const order = ramp(f, F(4.94), F(4.94) + 12, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{transform: shake}}>
    {/* a) la marque */}
    <Titre text="SNC QHSE" from={F(0.05)} to={F(2.2)} y={620} />
    {f < F(2.4) && <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: GREEN, opacity: ramp(f, F(0.96), F(0.96) + 10) * (1 - ramp(f, F(2.2), F(2.2) + 8))}}>SUIVI DES NON-CONFORMITÉS</div>}
    {/* b) ne subissez plus : les fiches tombent en vrac, puis se rangent */}
    <Titre text="Ne subissez plus vos non-conformités." from={F(2.56)} to={F(6.0)} y={SAFE_TOP + 20} />
    {f >= F(4.94) && f < F(6.0) + 8 && <div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center', opacity: 1 - ramp(f, F(6.0), F(6.0) + 8)}}><Words fs={104} weight={900} w={[['Maîtrisez-les.', F(4.94), GREEN]]} /></div>}
    {f >= F(3.79) && f < F(6.0) + 8 && NC_TICKETS.map((t, i) => {
      const at = F(3.79) + i * 3;
      const s = f < at ? 0 : spring({frame: f - at, fps, config: {damping: 8, stiffness: 130, mass: 0.8}});
      const tx = 150 + i * 135, ty = 1010;
      const x = interpolate(order, [0, 1], [t.x, tx]), y = interpolate(order, [0, 1], [t.y, ty]) - (1 - Math.min(1, s)) * 1100;
      const c = order > 0.5 ? GREEN : RED;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 190, height: 130, borderRadius: 18, background: WHITE, boxShadow: '0 18px 30px rgba(0,0,0,0.4)', transform: `rotate(${t.r * (1 - order)}deg)`, borderTop: `16px solid ${c}`, opacity: 1 - ramp(f, F(6.0), F(6.0) + 8), padding: '10px 14px', boxSizing: 'border-box', fontFamily: FONT}}>
        <div style={{fontWeight: 900, fontSize: 30, color: c}}>NC</div>
        <div style={{height: 10, borderRadius: 5, background: '#E2E8F0', marginTop: 8, width: 120}} /><div style={{height: 10, borderRadius: 5, background: '#E2E8F0', marginTop: 8, width: 80}} />
        {order > 0.5 && <div style={{position: 'absolute', right: 10, bottom: 8, width: 40, height: 40, borderRadius: 20, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><DrawCheck at={F(4.94) + 8 + i * 2} s={30} /></div>}
      </div>;
    })}
    {/* c) perdues dans Excel, e-mail et WhatsApp : les icônes tombent avec spring() et rebond */}
    <Titre text="Non-conformités perdues dans Excel, e-mail et WhatsApp." from={F(6.28)} to={F(9.4)} y={SAFE_TOP + 10} />
    {f >= F(6.28) && f < F(9.4) + 8 && <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(f, F(9.4), F(9.4) + 8)}}>
      {(() => { const s = f < F(9.0) ? 0 : spring({frame: f - F(9.0), fps, config: {damping: 12, stiffness: 160}}); return s > 0 && <div style={{position: 'absolute', left: 190, width: 700, top: 1296 - (1 - s) * 60, opacity: cl(s * 1.5), display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.18)', borderRadius: 26, padding: '12px 22px', fontFamily: FONT}}>
        <IcoMessage s={50} /><div style={{flex: 1}}><div style={{fontWeight: 800, fontSize: 25, color: WHITE}}>« Tu as traité la non-conformité ? »</div><div style={{fontWeight: 700, fontSize: 19, color: '#94A3B8'}}>Message · sans réponse</div></div><div style={{width: 18, height: 18, borderRadius: 9, background: RED}} />
      </div>; })()}
      {ICONS.map((ic) => { const s = f < ic.at ? 0 : spring({frame: f - ic.at, fps, config: {damping: 8, stiffness: 130, mass: 0.8}}); if (s <= 0) return null; const sq = Math.max(0, s - 1) * 1.8; const C = ic.C; return <div key={ic.l} style={{position: 'absolute', left: ic.x, top: s <= 1 ? ic.y - (1 - s) * 1100 : ic.y + (s - 1) * 140, transformOrigin: '50% 100%', transform: `rotate(${ic.rot * (2 - Math.min(1, s))}deg) scale(${1 + sq * 0.5}, ${1 - sq})`, textAlign: 'center', width: 230}}>
        <div style={{filter: 'drop-shadow(0 22px 28px rgba(0,0,0,0.45))'}}><C s={190} red={ramp(f, F(9.0), F(9.0) + 8)} /></div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: WHITE, opacity: 0.9}}>{ic.l}</div>
      </div>; })}
    </div>}
  </AbsoluteFill>;
};
const ICONS: {x: number; y: number; at: number; rot: number; l: string; C: React.FC<{s: number; red?: number}>}[] = [
  {x: 90, y: 860, at: F(7.81), rot: -8, l: 'Excel', C: IcoTableur},
  {x: 300, y: 1040, at: F(8.21), rot: 6, l: 'E-mail', C: IcoMail},
  {x: 760, y: 850, at: F(8.81), rot: 7, l: 'WhatsApp', C: IcoMessage},
  {x: 560, y: 1045, at: F(8.95), rot: -10, l: 'Papier', C: IcoPapier},
];

/* ═════════════ 2) le problème : trois cartes, badge « EN RETARD » ═════════════ */
const GlyphCheck: React.FC = () => <svg width={60} height={60} viewBox="0 0 60 60">{[12, 30, 48].map((y) => <g key={y}><rect x={6} y={y - 7} width={14} height={14} rx={3} fill="none" stroke={WHITE} strokeWidth={3} /><line x1={28} y1={y} x2={54} y2={y} stroke={WHITE} strokeWidth={4} strokeLinecap="round" /></g>)}</svg>;
const GlyphClock: React.FC<{f: number}> = ({f}) => <svg width={60} height={60} viewBox="0 0 60 60"><circle cx={30} cy={30} r={24} fill="none" stroke={WHITE} strokeWidth={4} /><line x1={30} y1={30} x2={30} y2={13} stroke={WHITE} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f * 9} 30 30)`} /><line x1={30} y1={30} x2={42} y2={30} stroke={WHITE} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f * 0.75} 30 30)`} /></svg>;
const GlyphProof: React.FC = () => <svg width={60} height={60} viewBox="0 0 60 60"><circle cx={25} cy={25} r={16} fill="none" stroke={WHITE} strokeWidth={4} /><line x1={37} y1={37} x2={52} y2={52} stroke={WHITE} strokeWidth={6} strokeLinecap="round" /><text x={25} y={32} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={WHITE}>?</text></svg>;

const C0 = F(9.68);
const CARDS: {l: string; at: number; c: string; hi: [number, number]; g: (f: number) => React.ReactNode}[] = [
  {l: 'Actions jamais suivies', at: C0, c: RED, hi: [C0, F(11.9)], g: () => <GlyphCheck />},
  {l: 'Retards jamais détectés', at: C0 + 8, c: AMBER, hi: [F(10.91), F(11.9)], g: (f) => <GlyphClock f={f} />},
  {l: 'Aucune preuve que ça marche', at: C0 + 16, c: RED, hi: [F(12.21), F(15.2)], g: () => <GlyphProof />},
];
const Seq2: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f < C0 - 6 || f > F(15.4)) return null;
  const pulse = 1 + 0.08 * Math.sin((f - F(10.91)) / 3);
  const bs = f < F(10.91) ? 0 : spring({frame: f - F(10.91), fps, config: {damping: 9, stiffness: 170}});
  const out = ramp(f, F(15.16), F(15.16) + 6);
  return <AbsoluteFill style={{opacity: 1 - out}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: SAFE_TOP + 90, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 7, color: AMBER, opacity: ramp(f, C0 - 4, C0 + 6)}}>LE PROBLÈME</div>
    {CARDS.map((cd, i) => { const s = f < cd.at ? 0 : spring({frame: f - cd.at, fps, config: {damping: 13, stiffness: 120, mass: 0.8}}); const h = ramp(f, cd.hi[0], cd.hi[0] + 6) * (1 - ramp(f, cd.hi[1], cd.hi[1] + 6)); return <div key={cd.l} style={{position: 'absolute', left: 70 + (1 - s) * 1100, top: 440 + i * 290, width: 940, height: 240, borderRadius: 32, background: `rgba(255,255,255,${0.07 + 0.06 * h})`, border: `${2 + 3 * h}px solid ${h > 0.05 ? cd.c : 'rgba(255,255,255,0.14)'}`, boxShadow: `0 24px 50px rgba(0,0,0,0.35), 0 0 ${40 * h}px ${cd.c}66`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px', boxSizing: 'border-box', overflow: 'hidden', transform: `scale(${1 + 0.03 * h})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, background: cd.c}} />
      <div style={{width: 124, height: 124, borderRadius: 62, background: cd.c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 0 30px ${cd.c}66`, transform: i === 2 && h > 0 ? `rotate(${Math.sin(f / 3) * 10}deg)` : undefined}}>{cd.g(f)}</div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: WHITE, lineHeight: 1.08}}>{cd.l}</div>
    </div>; })}
    {bs > 0 && <div style={{position: 'absolute', left: 690, top: 690, transform: `scale(${bs * pulse}) rotate(-6deg)`, background: RED, color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 36, letterSpacing: 3, padding: '12px 24px', borderRadius: 16, boxShadow: `0 0 ${24 + 14 * Math.sin((f - F(10.91)) / 3)}px ${RED}`}}>EN RETARD</div>}
  </AbsoluteFill>;
};

/* ═════════════ 3) la solution : glitch, puis le téléphone SNC calé sur la voix ═════════════ */
const STEPS: [string, number][] = [['Déclaration', F(19.96)], ['Affectation', F(21.77)], ['Actions', F(24.08)], ['Causes', F(25.66)], ['Vérification', F(26.85)], ['Clôture', F(28.81)]];
const OK = F(27.76), DASH = F(29.67), GL = F(15.25);
const PH = {x: 230, y: SAFE_TOP + 60, w: 620, h: 1150};
const Glitch: React.FC<{at: number; dur?: number}> = ({at, dur = 12}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + dur) return null;
  const k = 1 - (f - at) / dur;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: 10}, (_, i) => { const y = random(`gy${f}-${i}`) * 1920, h = 10 + random(`gh${f}-${i}`) * 70, x = (random(`gx${f}-${i}`) - 0.5) * 160; const c = [RED, GREEN, WHITE, AMBER][i % 4]; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 1080, height: h, background: c, opacity: 0.32 * k}} />; })}
    <AbsoluteFill style={{background: NAVY, opacity: 0.35 * k}} />
  </AbsoluteFill>;
};
const Typed: React.FC<{text: string; at: number; every?: number; fs: number}> = ({text, at, every = 2, fs}) => {
  const f = useCurrentFrame();
  const n = f < at ? 0 : Math.min(text.length, Math.floor((f - at) / every) + 1);
  const caret = n < text.length || Math.floor(f / 8) % 2 === 0;
  return <span style={{fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontWeight: 800, fontSize: fs, color: NAVY, letterSpacing: 1}}>{text.slice(0, n)}<span style={{color: GREEN, opacity: f >= at && caret ? 1 : 0}}>▌</span></span>;
};
const DrawCheck: React.FC<{at: number; s: number; c?: string}> = ({at, s, c = WHITE}) => {
  const f = useCurrentFrame();
  const k = ramp(f, at, at + 10);
  return <svg width={s} height={s} viewBox="0 0 40 40"><path d="M 8 21 L 17 30 L 33 11" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 2`} /></svg>;
};
const count = (f: number, at: number, n: number) => Math.round(n * ramp(f, at, at + 22));
const Dashboard: React.FC = () => {
  const f = useCurrentFrame();
  const a = DASH + 4;
  /* données d'exemple, cohérentes entre elles : 12 ouvertes (dont 3 en retard), 41 clôturées, 53 au total */
  const rate = 41 / 53;
  const pie: [string, number, string][] = [['Clôturées', 41, GREEN], ['En cours', 9, AMBER], ['En retard', 3, RED]];
  const hist: [string, number, string][] = [['Mineure', 30, GREEN], ['Majeure', 18, AMBER], ['Critique', 5, RED]];
  const pk = ramp(f, a + 6, a + 30);
  let acc = 0;
  return <div style={{position: 'absolute', inset: 0, padding: '150px 26px 26px', boxSizing: 'border-box', fontFamily: FONT}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontWeight: 900, fontSize: 34, color: NAVY}}>Tableau de bord</div>
      <div style={{fontWeight: 800, fontSize: 15, letterSpacing: 1, color: '#92400E', background: '#FEF3C7', border: `2px solid ${AMBER}`, borderRadius: 10, padding: '4px 10px'}}>DONNÉES D'EXEMPLE</div>
    </div>
    <div style={{display: 'flex', gap: 12, marginTop: 18}}>
      {([['Ouvertes', 12, NAVY], ['En retard', 3, RED], ['Clôturées', 41, GREEN]] as [string, number, string][]).map(([l, n, c], i) => <div key={l} style={{flex: 1, background: '#F1F5F9', borderRadius: 18, padding: '22px 0', textAlign: 'center', borderBottom: `6px solid ${c}`, opacity: ramp(f, a + i * 4, a + i * 4 + 8)}}>
        <div style={{fontWeight: 900, fontSize: 66, color: c, lineHeight: 1}}>{count(f, a + i * 4, n)}</div><div style={{fontWeight: 700, fontSize: 21, color: '#475569', marginTop: 8}}>{l}</div>
      </div>)}
    </div>
    <div style={{display: 'flex', gap: 12, marginTop: 16}}>
      <div style={{flex: 1, background: '#F1F5F9', borderRadius: 18, padding: '12px 0 8px', textAlign: 'center'}}>
        <svg width={250} height={170} viewBox="-120 -110 240 130">
          <path d="M -90 0 A 90 90 0 0 1 90 0" fill="none" stroke="#E2E8F0" strokeWidth={22} strokeLinecap="round" />
          <path d="M -90 0 A 90 90 0 0 1 90 0" fill="none" stroke={GREEN} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${rate * ramp(f, a + 6, a + 30)} 2`} />
          <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={NAVY}>{Math.round(rate * 100 * ramp(f, a + 6, a + 30))} %</text>
        </svg>
        <div style={{fontWeight: 700, fontSize: 19, color: '#475569'}}>Taux de clôture</div>
      </div>
      <div style={{flex: 1, background: '#F1F5F9', borderRadius: 18, padding: '12px 0 8px', textAlign: 'center'}}>
        <svg width={170} height={170} viewBox="-70 -70 140 140">
          {pie.map(([l, n, c]) => { const a0 = acc / 53, a1 = (acc + n) / 53; acc += n; const s0 = Math.min(a0, pk), s1 = Math.min(a1, pk); if (s1 <= s0) return null; const P = (u: number) => [Math.sin(u * Math.PI * 2) * 60, -Math.cos(u * Math.PI * 2) * 60]; const [x0, y0] = P(s0), [x1, y1] = P(s1); return <path key={l} d={`M 0 0 L ${x0} ${y0} A 60 60 0 ${s1 - s0 > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z`} fill={c} />; })}
          <circle r={28} fill="#F1F5F9" />
        </svg>
        <div style={{fontWeight: 700, fontSize: 19, color: '#475569'}}>Statuts</div>
      </div>
    </div>
    <div style={{background: '#F1F5F9', borderRadius: 18, padding: '14px 18px', marginTop: 16}}>
      <div style={{fontWeight: 700, fontSize: 21, color: '#475569', marginBottom: 8}}>Gravité</div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 30, height: 250, justifyContent: 'center'}}>
        {hist.map(([l, n, c], i) => <div key={l} style={{textAlign: 'center', width: 120}}>
          <div style={{fontWeight: 900, fontSize: 30, color: c}}>{count(f, a + 10 + i * 4, n)}</div>
          <div style={{height: 180 * (n / 30) * ramp(f, a + 10 + i * 4, a + 32 + i * 4), background: c, borderRadius: '12px 12px 4px 4px', margin: '4px auto 0', width: 84}} />
          <div style={{fontWeight: 700, fontSize: 21, color: '#475569', marginTop: 6}}>{l}</div>
        </div>)}
      </div>
    </div>
  </div>;
};

/** tap du doigt (cercles qui s'élargissent) */
const Tap: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 18) return null;
  const k = (f - at) / 18;
  return <div style={{position: 'absolute', left: x - 40 - 40 * k, top: y - 40 - 40 * k, width: 80 + 80 * k, height: 80 + 80 * k, borderRadius: '50%', border: `5px solid ${GREEN}`, opacity: 1 - k}} />;
};
const Seq3: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f < GL - 2 || f > F(31.9) + 10) return null;
  const s = f < GL + 4 ? 0 : spring({frame: f - GL - 4, fps, config: {damping: 12, stiffness: 110, mass: 0.9}});
  const jit = f < GL + 14 ? (random(`j${f}`) - 0.5) * 30 : 0;
  const out = ramp(f, F(31.7), F(31.7) + 9, Easing.in(Easing.cubic));
  const dash = ramp(f, DASH - 6, DASH + 8, Easing.inOut(Easing.cubic));
  const ok = f >= OK;
  const okS = f < OK ? 0 : spring({frame: f - OK, fps, config: {damping: 9, stiffness: 180}});
  const stepOf = STEPS.reduce((m, [, at], i) => (f >= at ? i : m), -1);
  const done = (i: number) => (i < 5 ? f >= (STEPS[i + 1]?.[1] ?? 1e9) : f >= STEPS[5][1] + 6);
  const fill1 = ramp(f, F(21.77), F(21.77) + 8), fill2 = ramp(f, F(22.65), F(22.65) + 8);
  const notif = f < F(24.08) ? 0 : spring({frame: f - F(24.08), fps, config: {damping: 12, stiffness: 150}}) * (1 - ramp(f, F(25.5), F(25.5) + 8));
  /* « tout est centralisé » : les quatre icônes de l'accroche convergent dans l'appli */
  const conv = ramp(f, F(18.4), F(19.45), Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{opacity: 1 - out, transform: `translateX(${jit}px) scale(${1 + out * 0.15})`}}>
    <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, borderRadius: 84, background: '#050D1A', padding: 16, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.55), 0 0 0 3px rgba(255,255,255,0.12)', transform: `translateY(${(1 - s) * 900}px) rotate(${(1 - s) * 8}deg)`}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 70, background: '#F8FAFC', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 128, background: NAVY, display: 'flex', alignItems: 'flex-end', padding: '0 28px 16px', boxSizing: 'border-box', gap: 14, zIndex: 2}}>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: GREEN, letterSpacing: 1}}>SNC</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 19, color: '#CBD5E1', paddingBottom: 5, opacity: ramp(f, F(16.7), F(16.7) + 8)}}>UNIVERSNORMES QHSE</div>
        </div>
        {/* rappel automatique */}
        {notif > 0.01 && <div style={{position: 'absolute', left: 18, right: 18, top: 136 - (1 - notif) * 140, zIndex: 3, background: NAVY, borderRadius: 22, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 14px 30px rgba(0,0,0,0.35)', fontFamily: FONT}}>
          <svg width={46} height={46} viewBox="0 0 46 46" style={{transform: `rotate(${Math.sin(f / 2) * 14}deg)`}}><path d="M 23 6 C 15 6 11 12 11 20 L 11 28 L 7 33 L 39 33 L 35 28 L 35 20 C 35 12 31 6 23 6 Z" fill={AMBER} /><circle cx={23} cy={38} r={4} fill={AMBER} /></svg>
          <div><div style={{fontWeight: 900, fontSize: 24, color: WHITE}}>Rappel automatique</div><div style={{fontWeight: 700, fontSize: 18, color: '#CBD5E1'}}>Action à réaliser · NC-2026-0001</div></div>
        </div>}
        {/* écran 1 : la fiche */}
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${-dash * 1250}px)`}}>
          {/* avant la déclaration : l'appli vide, prête */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#94A3B8', opacity: 1 - ramp(f, F(19.96) - 6, F(19.96))}}><svg width={150} height={120} viewBox="0 0 150 120"><path d="M 10 60 L 35 12 L 115 12 L 140 60 L 140 108 L 10 108 Z" fill="none" stroke={conv >= 1 ? GREEN : '#CBD5E1'} strokeWidth={8} strokeLinejoin="round" /><path d="M 10 60 L 50 60 L 58 76 L 92 76 L 100 60 L 140 60" fill="none" stroke={conv >= 1 ? GREEN : '#CBD5E1'} strokeWidth={8} strokeLinejoin="round" /></svg>{conv >= 1 ? 'Tout est centralisé' : 'Une seule appli'}</div>
          <div style={{position: 'absolute', left: 24, right: 24, top: 150, background: WHITE, borderRadius: 24, boxShadow: '0 8px 24px rgba(15,23,42,0.1)', padding: '18px 22px', opacity: ramp(f, F(19.96), F(19.96) + 6)}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 18, color: '#64748B', letterSpacing: 2}}>IDENTIFIANT</div>
              {f >= F(19.96) && <div style={{display: 'flex', alignItems: 'center', gap: 6, background: ok ? GREEN : AMBER, color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 20, letterSpacing: 1, padding: '6px 14px', borderRadius: 12, transform: `scale(${ok ? 0.9 + 0.1 * okS : 1 + 0.05 * Math.sin(f / 3)})`}}>{ok ? <><DrawCheck at={OK + 2} s={26} />EFFICACE</> : 'EN COURS'}</div>}
            </div>
            <div style={{marginTop: 6}}><Typed text="NC-2026-0001" at={F(19.96) + 2} fs={50} /></div>
          </div>
          {/* responsable et échéance */}
          <div style={{position: 'absolute', left: 24, right: 24, top: 318, display: 'flex', gap: 12, fontFamily: FONT, opacity: ramp(f, F(19.96), F(19.96) + 6)}}>
            {([['Responsable', 'affecté', fill1], ['Échéance', 'fixée', fill2]] as [string, string, number][]).map(([l, v, k], i) => <div key={l} style={{flex: 1, background: WHITE, borderRadius: 20, padding: '12px 14px', boxShadow: '0 6px 18px rgba(15,23,42,0.08)', border: `3px solid ${k > 0.5 ? GREEN : '#E2E8F0'}`, display: 'flex', alignItems: 'center', gap: 10, opacity: 0.4 + 0.6 * k}}>
              {i === 0 ? <svg width={44} height={44} viewBox="0 0 44 44"><circle cx={22} cy={22} r={21} fill={k > 0.5 ? GREEN : '#CBD5E1'} /><circle cx={22} cy={17} r={7} fill={WHITE} /><path d="M 9 36 C 11 28 33 28 35 36" fill={WHITE} /></svg> : <svg width={44} height={44} viewBox="0 0 44 44"><rect x={4} y={8} width={36} height={32} rx={6} fill={k > 0.5 ? GREEN : '#CBD5E1'} /><rect x={4} y={8} width={36} height={10} rx={4} fill={k > 0.5 ? '#15803D' : '#94A3B8'} /><rect x={11} y={4} width={4} height={9} rx={2} fill="#475569" /><rect x={29} y={4} width={4} height={9} rx={2} fill="#475569" /></svg>}
              <div><div style={{fontWeight: 700, fontSize: 17, color: '#64748B'}}>{l}</div><div style={{fontWeight: 900, fontSize: 24, color: k > 0.5 ? GREEN : '#94A3B8'}}>{k > 0.5 ? v : '…'}</div></div>
            </div>)}
          </div>
          {/* étapes */}
          <div style={{position: 'absolute', left: 30, right: 30, top: 450, opacity: ramp(f, F(19.96), F(19.96) + 8)}}>
            {STEPS.map(([st, at], i) => { const act = i <= stepOf, dn = done(i); const k = f < at ? 0 : spring({frame: f - at, fps, config: {damping: 10, stiffness: 200}}); return <div key={st} style={{position: 'relative', height: 102, display: 'flex', alignItems: 'center', gap: 20}}>
              {i < STEPS.length - 1 && <div style={{position: 'absolute', left: 31, top: 72, width: 6, height: 64, background: '#E2E8F0', borderRadius: 3, overflow: 'hidden'}}><div style={{width: '100%', height: `${ramp(f, (STEPS[i + 1][1]) - 8, STEPS[i + 1][1]) * 100}%`, background: GREEN}} /></div>}
              <div style={{width: 68, height: 68, borderRadius: 34, background: dn ? GREEN : act ? AMBER : '#E2E8F0', color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${act ? 0.85 + 0.15 * k : 1})`, boxShadow: act && !dn ? `0 0 0 8px ${AMBER}33` : 'none', flexShrink: 0}}>{dn ? <DrawCheck at={i < 5 ? STEPS[i + 1][1] : STEPS[5][1] + 6} s={36} /> : i + 1}</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: act ? NAVY : '#94A3B8'}}>{st}</div>
            </div>; })}
          </div>
          <Tap at={F(20.69)} x={470} y={250} /><Tap at={F(21.12)} x={470} y={250} />
        </div>
        {/* écran 2 : le tableau de bord */}
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - dash) * 1250}px)`}}><Dashboard /></div>
        <div style={{position: 'absolute', left: '50%', top: 14, width: 150, height: 34, borderRadius: 17, background: '#050D1A', transform: 'translateX(-50%)', zIndex: 4}} />
      </div>
    </div>
    {/* les icônes de l'accroche convergent dans le téléphone */}
    {conv > 0 && conv < 1 && ICONS.map((ic, i) => { const C = ic.C; const tx = PH.x + PH.w / 2 - 50, ty = PH.y + 260; const x = interpolate(conv, [0, 1], [[30, 930, 30, 930][i], tx]), y = interpolate(conv, [0, 1], [[380, 470, 1120, 1060][i], ty]); return <div key={ic.l} style={{position: 'absolute', left: x, top: y, transform: `scale(${1 - 0.6 * conv}) rotate(${(1 - conv) * 40}deg)`, opacity: 1 - ramp(conv, 0.85, 1)}}><C s={100} /></div>; })}
    {conv >= 1 && f < F(19.96) && <div style={{position: 'absolute', left: PH.x + 40, top: PH.y + 200, width: PH.w - 80, height: 200, borderRadius: 40, background: `radial-gradient(closest-side, ${GREEN}99, ${GREEN}00)`, opacity: 1 - ramp(f, F(19.4), F(19.4) + 12)}} />}
    {/* halo vert quand l'action est efficace */}
    {ok && f < OK + 20 && <div style={{position: 'absolute', left: PH.x - 40, top: PH.y - 40, width: PH.w + 80, height: PH.h + 80, borderRadius: 120, border: `6px solid ${GREEN}`, opacity: 0.8 * (1 - ramp(f, OK, OK + 18)), transform: `scale(${1 + 0.06 * ramp(f, OK, OK + 18)})`}} />}
  </AbsoluteFill>;
};

/* ═════════════ 4) la fin : logo, « Centralisé. Automatisé. Traçable. », lien en bio ═════════════ */
const Seq4: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f < F(32.0)) return null;
  const ls = f < F(32.16) ? 0 : spring({frame: f - F(32.16), fps, config: {damping: 11, stiffness: 130}});
  const arrow = f < F(36.9) ? 0 : spring({frame: f - F(36.9), fps, config: {damping: 10, stiffness: 150}});
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 540 - 300, top: SAFE_TOP + 40, width: 600, borderRadius: 40, background: WHITE, padding: '26px 46px', boxSizing: 'border-box', transform: `scale(${0.6 + 0.4 * ls})`, opacity: cl(ls * 1.5), boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
      <Img src={staticFile('logo.png')} style={{width: '100%', display: 'block'}} />
    </div>
    <Titre text="SNC QHSE" from={F(32.16)} to={SNC_TIKTOK_FRAMES} y={470} />
    <div style={{position: 'absolute', left: 40, width: 1000, top: 730, textAlign: 'center'}}>
      <Words fs={74} weight={900} lh={1.18} w={[['Centralisé.', F(33.85)], ['Automatisé.', F(34.78), GREEN], ['Traçable.', F(35.71), AMBER]]} />
    </div>
    {arrow > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 945, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: cl(arrow * 1.5)}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, color: WHITE, background: GREEN, padding: '12px 42px', borderRadius: 50, transform: `scale(${0.7 + 0.3 * arrow})`, boxShadow: `0 16px 40px ${GREEN}66`}}>Lien en bio</div>
      <svg width={100} height={110} viewBox="0 0 120 130" style={{marginTop: 6, transform: `translateY(${12 * Math.sin((f - F(36.9)) / 3.2)}px)`}}><path d="M 60 10 L 60 100 M 24 66 L 60 104 L 96 66" fill="none" stroke={WHITE} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ramp(f, F(36.9) + 2, F(36.9) + 14)} 2`} /></svg>
    </div>}
    <div style={{position: 'absolute', left: 60, width: 960, top: 1185, textAlign: 'center'}}><Words fs={38} weight={700} gap={0.24} w={[['Des', F(38.74)], ['normes', F(38.92)], ["aujourd'hui,", F(39.19)], ['un', F(39.91)], ['avenir', F(40.09)], ['durable', F(40.43), GREEN], ['demain.', F(40.81), GREEN]]} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1310, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: '#CBD5E1', opacity: ramp(f, F(41.0), F(41.0) + 10)}}>WhatsApp · UNIVERSNORMES</div>
  </AbsoluteFill>;
};

/* ═════════════ sous-titres mot à mot sur la voix (au-dessus des 350 px du bas) ═════════════ */
const Captions: React.FC = () => {
  const f = useCurrentFrame() + 4;
  const cap = CAPS.find((c) => f >= c.a && f < c.b);
  if (!cap) return null;
  const cur = cap.w.reduce((m, [, at], i) => (f >= at ? i : m), -1);
  return <div style={{position: 'absolute', left: 60, right: 60, top: SAFE_BOTTOM - 190, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', alignContent: 'center', gap: '6px 14px', fontFamily: FONT, fontWeight: 800, fontSize: 50, textAlign: 'center'}}>
    {cap.w.map(([t, at], i) => { const k = ramp(f, at, at + 4); return <span key={i} style={{display: 'inline-block', padding: '2px 12px', borderRadius: 12, color: i === cur ? NAVY : WHITE, background: i === cur ? GREEN : 'transparent', opacity: k, transform: `translateY(${(1 - k) * 12}px) scale(${i === cur ? 1.06 : 1})`, textShadow: i === cur ? 'none' : '0 3px 10px rgba(0,0,0,0.6)'}}>{t}</span>; })}
  </div>;
};

/* ═════════════ son : voix off, emplacements prévus (public/audio/snc), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;
/** musique : emplacement prévu, coupé par défaut (règle UNIVERSNORMES : pas de musique) ; remplacer musique.m4a et monter le volume pour en ajouter une */
const MUSIQUE_VOLUME = 0;
const A = (f: string) => staticFile(`audio/snc/${f}`);
const SFX: [number, string, number][] = [
  [F(9.5), A('whoosh.wav'), 0.9], [GL - 2, A('whoosh.wav'), 0.9], [F(31.75), A('whoosh.wav'), 0.9], [OK, A('ding.wav'), 1.0], [F(36.9), A('ding.wav'), 1.0],
  ...NC_TICKETS.map((_, i) => [F(3.79) + i * 3 + 8, staticFile('sfx/pop.wav'), 0.6] as [number, string, number]), [F(4.94), staticFile('sfx2/validation.wav'), 0.7],
  ...ICONS.map((ic) => [ic.at + 8, staticFile('sfx/pop.wav'), 0.8] as [number, string, number]),
  ...CARDS.map((c) => [c.at, staticFile('sfx/swish.wav'), 0.7] as [number, string, number]), [F(10.91), staticFile('sfx2/alarme.wav'), 0.35],
  [F(18.66), staticFile('sfx2/soft-whoosh.wav'), 0.8], ...Array.from({length: 12}, (_, i) => [F(19.96) + 2 + i * 2, staticFile('sfx/click.wav'), 0.25] as [number, string, number]),
  [F(20.69), staticFile('sfx/click.wav'), 0.8], [F(21.12), staticFile('sfx/click.wav'), 0.8], [F(24.08), staticFile('sfx/bell.wav'), 0.6],
  ...STEPS.map(([, at]) => [at, staticFile('sfx2/tick.wav'), 0.7] as [number, string, number]), [F(29.67), staticFile('sfx/swish.wav'), 0.7],
];
const Sound: React.FC = () => <>
  <Sequence from={0} layout="none"><Audio src={staticFile('voix-snc-tiktok.m4a')} /></Sequence>
  {MUSIQUE_VOLUME > 0 && <Audio src={A('musique.m4a')} volume={MUSIQUE_VOLUME} />}
  {SFX.map(([at, src, v], i) => <Sequence key={i} from={at} layout="none"><Audio src={src} volume={v * SFX_GAIN} /></Sequence>)}
  <Sequence from={F(41.25)} layout="none"><Audio src={staticFile('sfx2/signature-marque.wav')} volume={0.6} /></Sequence>
</>;

export const SncTikTok: React.FC = () => <AbsoluteFill style={{background: NAVY, fontFamily: FONT}}>
  <Background />
  <Seq1 />
  <Seq2 />
  <Seq3 />
  <Glitch at={GL - 2} dur={14} />
  <Seq4 />
  <Captions />
  <Sound />
</AbsoluteFill>;
