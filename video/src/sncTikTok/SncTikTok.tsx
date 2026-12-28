/**
 * « SncTikTok » — publicité TikTok 1080 × 1920, 30 fps, 450 images (15 s), réalisée à la lettre depuis le prompt fourni :
 * 1) 0-90   fond #0B1F3A, icônes tableur / messagerie / e-mail / papier qui tombent avec spring() et rebond, phrase
 *           « Tes non-conformités sont perdues dans Excel et WhatsApp ? » mot par mot, léger tremblement de caméra ;
 * 2) 90-210 trois cartes qui glissent depuis la droite à 8 images d'écart, badge rouge « EN RETARD » qui pulse ;
 * 3) 210-390 transition glitch, téléphone avec l'interface SNC : identifiant « NC-2026-0001 » tapé à la machine, étapes
 *           Déclaration > Affectation > Actions > Causes > Vérification > Clôture, badge orange → vert « EFFICACE » avec coche
 *           tracée, puis tableau de bord (compteurs, jauge du taux de clôture, camembert des statuts, histogramme de gravité) ;
 * 4) 390-450 logo (public/logo.png), « Centralisé. Automatisé. Traçable. » mot par mot, « Lien en bio » avec flèche.
 * Sous-titres mot à mot, zones de sécurité (150 px en haut, 350 px en bas), police Inter Bold, palette #0B1F3A / #22C55E /
 * #EF4444 / #F59E0B / blanc. Emplacements audio dans public/audio/snc (musique coupée par défaut, whoosh, ding).
 * Icônes dessinées génériques (aucun logo de marque reproduit) ; chiffres du tableau de bord marqués « données d'exemple ».
 */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';

loadFont({family: 'Inter', url: staticFile('fonts/inter/Inter-Bold.woff2'), weight: '700'});
loadFont({family: 'Inter', url: staticFile('fonts/inter/Inter-ExtraBold.woff2'), weight: '800'});
loadFont({family: 'Inter', url: staticFile('fonts/inter/Inter-Black.woff2'), weight: '900'});

export const SNC_TIKTOK_FRAMES = 450;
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

/* ═════════════ 1) l'accroche : tout tombe en vrac ═════════════ */
const ICONS: {x: number; y: number; at: number; rot: number; l: string; C: React.FC<{s: number; red?: number}>}[] = [
  {x: 120, y: 800, at: 4, rot: -8, l: 'Excel', C: IcoTableur},
  {x: 610, y: 770, at: 12, rot: 7, l: 'WhatsApp', C: IcoMessage},
  {x: 190, y: 1075, at: 20, rot: 5, l: 'E-mail', C: IcoMail},
  {x: 640, y: 1060, at: 28, rot: -10, l: 'Papier', C: IcoPapier},
];
const Seq1: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  /* tremblement : une impulsion à chaque atterrissage */
  const sh = ICONS.reduce((m, ic) => { const land = ic.at + 9; return m + (f >= land ? Math.exp(-(f - land) / 4.5) : 0); }, 0);
  const shake = `translate(${Math.sin(f * 2.7) * 9 * sh}px, ${Math.cos(f * 3.3) * 7 * sh}px) rotate(${Math.sin(f * 1.9) * 0.5 * sh}deg)`;
  const out = ramp(f, 82, 92, Easing.in(Easing.cubic));
  return <AbsoluteFill style={{transform: `${shake} translateX(${-out * 260}px)`, opacity: 1 - out}}>
    <div style={{position: 'absolute', left: 60, width: 960, top: SAFE_TOP + 170, textAlign: 'center'}}>
      <Words fs={76} w={[['Tes', 6], ['non-conformités', 12], ['sont', 22], ['perdues', 28, RED], ['dans', 36], ['Excel', 42, GREEN], ['et', 50], ['WhatsApp\u00a0?', 56, GREEN]]} />
    </div>
    {/* notification sans réponse */}
    {(() => { const s = f < 62 ? 0 : spring({frame: f - 62, fps, config: {damping: 12, stiffness: 160}}); return s > 0 && <div style={{position: 'absolute', left: 190, width: 700, top: 650 - (1 - s) * 80, opacity: cl(s * 1.5), display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.18)', borderRadius: 26, padding: '14px 22px', fontFamily: FONT}}>
      <IcoMessage s={54} /><div style={{flex: 1}}><div style={{fontWeight: 800, fontSize: 26, color: WHITE}}>« Tu as traité la non-conformité ? »</div><div style={{fontWeight: 700, fontSize: 20, color: '#94A3B8'}}>Message · sans réponse</div></div><div style={{width: 18, height: 18, borderRadius: 9, background: RED}} />
    </div>; })()}
    {ICONS.map((ic) => { const s = f < ic.at ? 0 : spring({frame: f - ic.at, fps, config: {damping: 8, stiffness: 130, mass: 0.8}}); if (s <= 0) return null; const sq = Math.max(0, s - 1) * 1.8; const C = ic.C; return <div key={ic.l} style={{position: 'absolute', left: ic.x, top: interpolate(s, [0, 1], [ic.y - 1100, ic.y]), transformOrigin: '50% 100%', transform: `rotate(${ic.rot * (2 - Math.min(1, s))}deg) scale(${1 + sq * 0.5}, ${1 - sq})`, textAlign: 'center', width: 260}}>
      <div style={{filter: 'drop-shadow(0 22px 28px rgba(0,0,0,0.45))'}}><C s={230} red={ramp(f, 66, 74)} /></div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: WHITE, opacity: 0.9}}>{ic.l}</div>
    </div>; })}
  </AbsoluteFill>;
};

/* ═════════════ 2) le problème : trois cartes, badge « EN RETARD » ═════════════ */
const GlyphCheck: React.FC = () => <svg width={60} height={60} viewBox="0 0 60 60">{[12, 30, 48].map((y) => <g key={y}><rect x={6} y={y - 7} width={14} height={14} rx={3} fill="none" stroke={WHITE} strokeWidth={3} /><line x1={28} y1={y} x2={54} y2={y} stroke={WHITE} strokeWidth={4} strokeLinecap="round" /></g>)}</svg>;
const GlyphClock: React.FC<{f: number}> = ({f}) => <svg width={60} height={60} viewBox="0 0 60 60"><circle cx={30} cy={30} r={24} fill="none" stroke={WHITE} strokeWidth={4} /><line x1={30} y1={30} x2={30} y2={13} stroke={WHITE} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f * 9} 30 30)`} /><line x1={30} y1={30} x2={42} y2={30} stroke={WHITE} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f * 0.75} 30 30)`} /></svg>;
const GlyphProof: React.FC = () => <svg width={60} height={60} viewBox="0 0 60 60"><circle cx={25} cy={25} r={16} fill="none" stroke={WHITE} strokeWidth={4} /><line x1={37} y1={37} x2={52} y2={52} stroke={WHITE} strokeWidth={6} strokeLinecap="round" /><text x={25} y={32} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={WHITE}>?</text></svg>;
const CARDS: {l: string; at: number; c: string; g: (f: number) => React.ReactNode}[] = [
  {l: 'Actions jamais suivies', at: 100, c: RED, g: () => <GlyphCheck />},
  {l: 'Retards jamais détectés', at: 108, c: AMBER, g: (f) => <GlyphClock f={f} />},
  {l: 'Aucune preuve que ça marche', at: 116, c: RED, g: () => <GlyphProof />},
];
const Seq2: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f < 86 || f > 214) return null;
  const inK = ramp(f, 88, 98);
  const pulse = 1 + 0.08 * Math.sin((f - 126) / 3);
  const bs = f < 126 ? 0 : spring({frame: f - 126, fps, config: {damping: 9, stiffness: 170}});
  return <AbsoluteFill style={{opacity: inK}}>
    <div style={{position: 'absolute', left: 60, width: 960, top: SAFE_TOP + 170, textAlign: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: AMBER, opacity: ramp(f, 90, 98), marginBottom: 14}}>LE PROBLÈME</div>
      <Words fs={64} w={[['Sans', 94], ['suivi,', 98], ['voici', 104], ['ce', 108], ['qui', 111], ['arrive\u00a0:', 114, AMBER]]} />
    </div>
    {CARDS.map((cd, i) => { const s = f < cd.at ? 0 : spring({frame: f - cd.at, fps, config: {damping: 13, stiffness: 120, mass: 0.8}}); return <div key={cd.l} style={{position: 'absolute', left: 90 + (1 - s) * 1100, top: 600 + i * 250, width: 900, height: 210, borderRadius: 30, background: 'rgba(255,255,255,0.07)', border: '2px solid rgba(255,255,255,0.14)', boxShadow: '0 24px 50px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', boxSizing: 'border-box', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: cd.c}} />
      <div style={{width: 110, height: 110, borderRadius: 55, background: cd.c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 0 30px ${cd.c}66`}}>{cd.g(f)}</div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: WHITE, lineHeight: 1.1}}>{cd.l}</div>
    </div>; })}
    {/* badge rouge qui pulse */}
    {bs > 0 && <div style={{position: 'absolute', left: 700, top: 820, transform: `scale(${bs * pulse}) rotate(-6deg)`, background: RED, color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 3, padding: '12px 24px', borderRadius: 16, boxShadow: `0 0 ${24 + 14 * Math.sin((f - 126) / 3)}px ${RED}`}}>EN RETARD</div>}
  </AbsoluteFill>;
};

/* ═════════════ 3) la solution : glitch, puis le téléphone SNC ═════════════ */
const Glitch: React.FC<{at: number; dur?: number}> = ({at, dur = 12}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + dur) return null;
  const k = 1 - (f - at) / dur;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: 10}, (_, i) => { const y = random(`gy${f}-${i}`) * 1920, h = 10 + random(`gh${f}-${i}`) * 70, x = (random(`gx${f}-${i}`) - 0.5) * 160; const c = [RED, GREEN, WHITE, AMBER][i % 4]; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 1080, height: h, background: c, opacity: 0.32 * k}} />; })}
    <AbsoluteFill style={{background: NAVY, opacity: 0.35 * k}} />
  </AbsoluteFill>;
};
const STEPS = ['Déclaration', 'Affectation', 'Actions', 'Causes', 'Vérification', 'Clôture'];
const ST0 = 252, STP = 12, OK = ST0 + STEPS.length * STP - 2, DASH = 330;
const PH = {x: 230, y: SAFE_TOP + 100, w: 620, h: 1095};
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
const Seq3: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f < 208 || f > 394) return null;
  const s = f < 212 ? 0 : spring({frame: f - 212, fps, config: {damping: 12, stiffness: 110, mass: 0.9}});
  const jit = f < 222 ? (random(`j${f}`) - 0.5) * 30 : 0;
  const out = ramp(f, 384, 392, Easing.in(Easing.cubic));
  const dash = ramp(f, DASH - 6, DASH + 6, Easing.inOut(Easing.cubic));
  const ok = f >= OK;
  const okS = f < OK ? 0 : spring({frame: f - OK, fps, config: {damping: 9, stiffness: 180}});
  return <AbsoluteFill style={{opacity: 1 - out, transform: `translateX(${jit}px) scale(${1 + out * 0.15})`}}>
    <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, borderRadius: 84, background: '#050D1A', padding: 16, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.55), 0 0 0 3px rgba(255,255,255,0.12)', transform: `translateY(${(1 - s) * 700}px) rotate(${(1 - s) * 8}deg)`}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 70, background: '#F8FAFC', overflow: 'hidden'}}>
        {/* barre de l'application */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 128, background: NAVY, display: 'flex', alignItems: 'flex-end', padding: '0 28px 16px', boxSizing: 'border-box', gap: 14, zIndex: 2}}>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: GREEN, letterSpacing: 1}}>SNC</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 20, color: '#CBD5E1', paddingBottom: 5}}>Suivi des non-conformités</div>
        </div>
        {/* écran 1 : la fiche et ses étapes */}
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${-dash * 1200}px)`}}>
          <div style={{position: 'absolute', left: 24, right: 24, top: 150, background: WHITE, borderRadius: 24, boxShadow: '0 8px 24px rgba(15,23,42,0.1)', padding: '20px 22px'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 18, color: '#64748B', letterSpacing: 2}}>IDENTIFIANT</div>
              {f >= ST0 && <div style={{display: 'flex', alignItems: 'center', gap: 6, background: ok ? GREEN : AMBER, color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 20, letterSpacing: 1, padding: '6px 14px', borderRadius: 12, transform: `scale(${ok ? 0.9 + 0.1 * okS : 1 + 0.05 * Math.sin(f / 3)})`}}>{ok ? <><DrawCheck at={OK + 2} s={26} />EFFICACE</> : 'EN COURS'}</div>}
            </div>
            <div style={{marginTop: 8}}><Typed text="NC-2026-0001" at={222} fs={52} /></div>
          </div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 340}}>
            {STEPS.map((st, i) => { const at = ST0 + i * STP; const act = f >= at, done = f >= at + STP; const k = f < at ? 0 : spring({frame: f - at, fps, config: {damping: 10, stiffness: 200}}); return <div key={st} style={{position: 'relative', height: 108, display: 'flex', alignItems: 'center', gap: 20}}>
              {i < STEPS.length - 1 && <div style={{position: 'absolute', left: 31, top: 74, width: 6, height: 68, background: '#E2E8F0', borderRadius: 3, overflow: 'hidden'}}><div style={{width: '100%', height: `${ramp(f, at + 4, at + STP) * 100}%`, background: GREEN}} /></div>}
              <div style={{width: 68, height: 68, borderRadius: 34, background: done ? GREEN : act ? AMBER : '#E2E8F0', color: WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${act ? 0.85 + 0.15 * k : 1})`, boxShadow: act && !done ? `0 0 0 8px ${AMBER}33` : 'none', flexShrink: 0}}>{done ? <DrawCheck at={at + STP} s={36} /> : i + 1}</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: act ? NAVY : '#94A3B8'}}>{st}</div>
            </div>; })}
          </div>
        </div>
        {/* écran 2 : le tableau de bord */}
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - dash) * 1200}px)`}}><Dashboard /></div>
        <div style={{position: 'absolute', left: '50%', top: 14, width: 150, height: 34, borderRadius: 17, background: '#050D1A', transform: 'translateX(-50%)', zIndex: 3}} />
      </div>
    </div>
    {/* halo vert quand l'action est efficace */}
    {ok && f < DASH && <div style={{position: 'absolute', left: PH.x - 40, top: PH.y - 40, width: PH.w + 80, height: PH.h + 80, borderRadius: 120, border: `6px solid ${GREEN}`, opacity: 0.8 * (1 - ramp(f, OK, OK + 16)), transform: `scale(${1 + 0.06 * ramp(f, OK, OK + 16)})`}} />}
  </AbsoluteFill>;
};

/* ═════════════ 4) la fin : logo, slogan, lien en bio ═════════════ */
const Seq4: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  if (f < 388) return null;
  const ls = f < 392 ? 0 : spring({frame: f - 392, fps, config: {damping: 11, stiffness: 130}});
  const arrow = f < 430 ? 0 : spring({frame: f - 430, fps, config: {damping: 10, stiffness: 150}});
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 540 - 320, top: SAFE_TOP + 140, width: 640, borderRadius: 40, background: WHITE, padding: '30px 50px', boxSizing: 'border-box', transform: `scale(${0.6 + 0.4 * ls})`, opacity: cl(ls * 1.5), boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
      <Img src={staticFile('logo.png')} style={{width: '100%', display: 'block'}} />
    </div>
    <div style={{position: 'absolute', left: 60, width: 960, top: 720, textAlign: 'center'}}>
      <Words fs={78} weight={900} lh={1.18} w={[['Centralisé.', 400], ['Automatisé.', 410, GREEN], ['Traçable.', 420, AMBER]]} />
    </div>
    {arrow > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1010, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: cl(arrow * 1.5)}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, color: WHITE, background: GREEN, padding: '14px 44px', borderRadius: 50, transform: `scale(${0.7 + 0.3 * arrow})`, boxShadow: `0 16px 40px ${GREEN}66`}}>Lien en bio</div>
      <svg width={120} height={130} viewBox="0 0 120 130" style={{marginTop: 10, transform: `translateY(${14 * Math.sin((f - 430) / 3.2)}px)`}}><path d="M 60 10 L 60 100 M 24 66 L 60 104 L 96 66" fill="none" stroke={WHITE} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ramp(f, 432, 444)} 2`} /></svg>
    </div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: '#CBD5E1', opacity: ramp(f, 436, 444)}}>WhatsApp · UNIVERSNORMES</div>
  </AbsoluteFill>;
};

/* ═════════════ sous-titres mot à mot (au-dessus des 350 px du bas) ═════════════ */
const CAPS: [number, number, [string, number][]][] = [
  [4, 46, [['Excel,', 6], ['WhatsApp,', 14], ['e-mails,', 24], ['papier…', 34]]],
  [46, 88, [['tes', 48], ['non-conformités', 54], ['se', 66], ['perdent.', 72]]],
  [94, 134, [['Résultat\u00a0:', 96], ['actions', 104], ['jamais', 112], ['suivies,', 120]]],
  [134, 168, [['retards', 136], ['jamais', 144], ['détectés,', 152]]],
  [168, 208, [['aucune', 170], ['preuve', 178], ["d'efficacité.", 186]]],
  [214, 262, [['Avec', 218], ['SNC,', 224], ['chaque', 234], ['non-conformité', 242]]],
  [262, 302, [['suit', 264], ['son', 272], ['circuit', 278], ['complet', 288]]],
  [302, 338, [["jusqu'à", 304], ['une', 312], ['efficacité', 318], ['vérifiée,', 326]]],
  [338, 388, [['et', 340], ['tout', 346], ['se', 354], ['pilote', 360], ['en', 368], ['un', 372], ["coup d'œil.", 378]]],
  [392, 430, [['Centralisé.', 400], ['Automatisé.', 410], ['Traçable.', 420]]],
  [430, 450, [['Lien', 432], ['en', 438], ['bio.', 442]]],
];
const Captions: React.FC = () => {
  const f = useCurrentFrame() + 4;
  const cap = CAPS.find(([a, b]) => f >= a && f < b);
  if (!cap) return null;
  const [, , w] = cap;
  const cur = w.reduce((m, [, at], i) => (f >= at ? i : m), -1);
  return <div style={{position: 'absolute', left: 60, right: 60, top: SAFE_BOTTOM - 190, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', alignContent: 'center', gap: '6px 14px', fontFamily: FONT, fontWeight: 800, fontSize: 50, textAlign: 'center'}}>
    {w.map(([t, at], i) => { const k = ramp(f, at, at + 4); return <span key={i} style={{display: 'inline-block', padding: '2px 12px', borderRadius: 12, color: i === cur ? NAVY : WHITE, background: i === cur ? GREEN : 'transparent', opacity: k, transform: `translateY(${(1 - k) * 12}px) scale(${i === cur ? 1.06 : 1})`, textShadow: i === cur ? 'none' : '0 3px 10px rgba(0,0,0,0.6)'}}>{t}</span>; })}
  </div>;
};

/* ═════════════ son : emplacements prévus (public/audio/snc) ═════════════ */
const SFX_GAIN = 0.25;
/** musique : emplacement prévu, coupé par défaut (règle UNIVERSNORMES : pas de musique) ; remplacer musique.m4a et monter le volume pour en ajouter une */
const MUSIQUE_VOLUME = 0;
const A = (f: string) => staticFile(`audio/snc/${f}`);
const SFX: [number, string, number][] = [
  [86, A('whoosh.wav'), 0.9], [206, A('whoosh.wav'), 0.9], [384, A('whoosh.wav'), 0.9], [OK, A('ding.wav'), 1.0], [430, A('ding.wav'), 1.0],
  ...ICONS.map((ic) => [ic.at + 8, staticFile('sfx/pop.wav'), 0.8] as [number, string, number]),
  ...CARDS.map((c) => [c.at, staticFile('sfx/swish.wav'), 0.7] as [number, string, number]),
  [126, staticFile('sfx2/alarme.wav'), 0.4],
  ...STEPS.map((_, i) => [ST0 + i * STP, staticFile('sfx2/tick.wav'), 0.7] as [number, string, number]),
  ...Array.from({length: 12}, (_, i) => [222 + i * 2, staticFile('sfx/click.wav'), 0.25] as [number, string, number]),
];
const Sound: React.FC = () => <>
  {MUSIQUE_VOLUME > 0 && <Audio src={A('musique.m4a')} volume={MUSIQUE_VOLUME} />}
  {SFX.map(([at, src, v], i) => <Sequence key={i} from={at} layout="none"><Audio src={src} volume={v * SFX_GAIN} /></Sequence>)}
  <Sequence from={394} layout="none"><Audio src={staticFile('sfx2/signature-marque.wav')} volume={0.6} /></Sequence>
</>;

export const SncTikTok: React.FC = () => <AbsoluteFill style={{background: NAVY, fontFamily: FONT}}>
  <Background />
  <Seq1 />
  <Seq2 />
  <Seq3 />
  <Glitch at={206} dur={14} />
  <Seq4 />
  <Captions />
  <Sound />
</AbsoluteFill>;
