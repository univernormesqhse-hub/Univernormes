/**
 * « Métiers HSE : quelle est la différence ? » — capsule d'environ 2 min 25 sur la voix off fournie (1er janvier 2027,
 * 2 min 20), dans le modèle UNIVERSNORMES, inspirée du format « duel de deux métiers » de la vidéo de référence :
 * deux cartes de métier en haut (celle dont on parle nette et en couleur, l'autre grisée), un narrateur qui désigne la carte
 * active, la question « Quelle est la différence ? », puis l'explication de chaque métier. Trois duels, six séquences :
 *   0. accroche : inspecteur HSE ou auditeur HSE ? les cartes, le médaillon « VS », le narrateur ;
 *   1. explication (inspecteur) : ce qu'il examine (terrain, équipements, installations, activités) à la loupe, puis ce qu'il
 *      identifie (conditions dangereuses, comportements dangereux, non-conformités) ;
 *   2. audit (auditeur) : le système de management (structure de l'ISO 45001) évalué de façon systématique, face aux quatre
 *      critères d'audit cités (ISO 45001, réglementations, procédures internes, normes de l'organisation) ;
 *   3. terrain (officier) : duel 2, puis une tournée sur un site industriel en cinq étapes, cochées au fil de la voix ;
 *   4. schéma en volume (ingénieur) : la pompe de `testPompe3D` montée pièce par pièce, évaluation du risque, carter et arrêt
 *      d'urgence, vue éclatée « dès la conception », remontée, recommandations ;
 *   5. exigences (santé au travail) : duel 3, programmes de santé des salariés, quatre missions ;
 *   6. méthode (hygiéniste) : identifier, évaluer, maîtriser ; mesure de l'exposition (cinq jauges sans valeur chiffrée).
 * Décor du modèle : couverture, fond blanc, halo de couleur par partie, police Cambria / Caladea, bordure barrière, logo et
 * panneau PDCA, roues de Deming dans les coins, iris de Deming, ligne de métro, bandeaux de références avec la preuve à garder,
 * sous-titres à mot-clé, fuites de lumière, néon, mots-chocs. Voix d'origine, sans musique.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {cl, GOLD, GR, INK, lerp, MUTE, NV, o, Obj, Persona, Pop, RED, Sc, SHADOW, Slide, sp, src, Title, useS} from './kit';
import {Bands, Cam, CrtOff, KeyCaptions, Leak, Metro, Neon, Progress, Ref, Shock, Slam, Station, Vignette} from './old';
import {P3, Pompe3D} from './Pompe3D';

/* ═════════════ temps (voix ; la vidéo = voix + 1,0 s de couverture) ═════════════ */
const OUTRO_AT = o(139.45);
export const METIERS_HSE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const NBK = '#111';

/* ═════════════ les six métiers ═════════════ */
type Role = {t: string; en?: string; photo: string; c: string; pos: string; num: string};
const INSP: Role = {t: 'Inspecteur HSE', photo: 'photo-inspecteur', c: '#E8731A', pos: '52% 30%', num: '01'};
const AUD: Role = {t: 'Auditeur HSE', photo: 'photo-auditeur', c: '#1F5BD8', pos: '45% 30%', num: '02'};
const OFF: Role = {t: 'Officier HSE', photo: 'photo-officier', c: '#2E9E46', pos: '68% 25%', num: '03'};
const ING: Role = {t: 'Ingénieur HSE', photo: 'photo-ingenieur', c: '#0D8A9E', pos: '72% 25%', num: '04'};
const SAN: Role = {t: 'Responsable santé au travail', en: 'Occupational Health Officer', photo: 'photo-sante', c: '#D7263D', pos: '55% 35%', num: '05'};
const HYG: Role = {t: 'Hygiéniste industriel', en: 'Industrial Hygienist', photo: 'photo-hygieniste', c: '#7A3EB1', pos: '38% 30%', num: '06'};

type Side = 'L' | 'R' | 'B';
type Duel = {n: number; L: Role; R: Role; v0: number; v1: number; big1: number; act: [number, Side][]; tags: [number, string][]; en: [number, number]; q: number[]; title: string; hl: Record<string, string>; fs: number};
const DUELS: Duel[] = [
  {n: 1, L: INSP, R: AUD, v0: -0.3, v1: 39.62, big1: 6.6, act: [[-1, 'L'], [2.42, 'R'], [4.86, 'B'], [6.6, 'L'], [22.6, 'R']], tags: [[21.75, 'Le terrain'], [38.95, 'Le système']], en: [1e9, 1e9], q: [4.88], title: 'Inspecteur ou auditeur ?', hl: {Inspecteur: INSP.c, auditeur: AUD.c}, fs: 60},
  {n: 2, L: OFF, R: ING, v0: 39.72, v1: 86.0, big1: 51.62, act: [[39.7, 'L'], [42.45, 'R'], [44.7, 'B'], [46.0, 'L'], [48.18, 'R'], [50.38, 'B'], [51.62, 'L'], [67.3, 'R']], tags: [[66.55, 'La mise en œuvre'], [85.66, 'La technique']], en: [1e9, 1e9], q: [44.72, 50.4], title: 'Officier ou ingénieur ?', hl: {Officier: OFF.c, ingénieur: ING.c}, fs: 60},
  {n: 3, L: SAN, R: HYG, v0: 86.02, v1: 139.5, big1: 105.48, act: [[86, 'L'], [91.0, 'R'], [94.68, 'B'], [96.0, 'L'], [100.48, 'R'], [104.15, 'B'], [105.48, 'L'], [120.6, 'R']], tags: [[119.36, 'La santé des salariés'], [138.6, "L'environnement de travail"]], en: [88.58, 92.74], q: [94.71, 104.18], title: 'Santé au travail ou hygiène industrielle ?', hl: {Santé: SAN.c, hygiène: HYG.c, industrielle: HYG.c}, fs: 48},
];
const isOn = (s: Side, side: 'L' | 'R') => (s === 'B' || s === side ? 1 : 0);
/** degré d'activité d'une carte (0 grisée, 1 active), avec fondu de 0,3 s à chaque changement */
const actK = (d: Duel, ts: number, side: 'L' | 'R') => {
  const i = d.act.reduce((a, [at], k) => (ts >= at ? k : a), 0);
  const cur = isOn(d.act[i][1], side), prev = i > 0 ? isOn(d.act[i - 1][1], side) : cur;
  return lerp(prev, cur, prog(ts, d.act[i][0], d.act[i][0] + 0.3, easeInOut));
};
const curSide = (d: Duel, ts: number): Side => d.act.reduce<Side>((a, [at, s]) => (ts >= at ? s : a), 'L');

/* ═════════════ petites briques ═════════════ */
const Photo: React.FC<{n: string; pos?: string; z?: number; gray?: number; style?: React.CSSProperties}> = ({n, pos = '50% 50%', z = 1, gray = 0, style}) => {
  const [s] = src(n);
  return <Img src={staticFile(s)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, filter: gray ? `grayscale(${gray}) brightness(${1 + 0.08 * gray})` : undefined, ...style}} />;
};
/** en-tête de bloc : petites capitales + filet */
const Heading: React.FC<{at: number; y: number; k: string; c?: string; x?: number; w?: number; out?: number}> = ({at, y, k, c = NV, x = 60, w = 960, out}) => {
  const ts = useS();
  if (ts < at) return null;
  const q = out ? 1 - prog(ts, out, out + 0.3) : 1;
  const kk = prog(ts, at, at + 0.45, easeOut);
  return <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', alignItems: 'center', gap: 16, opacity: kk * q}}>
    <div style={{height: 4, flex: 1, borderRadius: 2, background: `linear-gradient(90deg, ${c}00, ${c})`, transform: `scaleX(${kk})`, transformOrigin: '100% 50%'}} />
    <div style={{fontWeight: 700, fontSize: 28, letterSpacing: 5, color: c, whiteSpace: 'nowrap', transform: `translateY(${(1 - kk) * 14}px)`}}>{k}</div>
    <div style={{height: 4, flex: 1, borderRadius: 2, background: `linear-gradient(90deg, ${c}, ${c}00)`, transform: `scaleX(${kk})`, transformOrigin: '0 50%'}} />
  </div>;
};
/** étiquette « SITUATION D'EXEMPLE » / « EXEMPLES » */
const ExTag: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = GOLD}) => <div style={{display: 'inline-block', background: '#FFF6D6', border: `2px solid ${c}`, color: '#7A5A00', fontWeight: 700, fontSize: 17, letterSpacing: 2, padding: '3px 10px', borderRadius: 8}}>{children}</div>;
/** reflet qui balaie une carte */
const Sheen: React.FC<{at: number; w: number; h: number; dur?: number}> = ({at, w, h, dur = 0.8}) => {
  const ts = useS();
  const q = prog(ts, at, at + dur, easeInOut);
  if (q <= 0 || q >= 1) return null;
  return <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, overflow: 'hidden', borderRadius: 'inherit', pointerEvents: 'none'}}><div style={{position: 'absolute', top: -h * 0.2, height: h * 1.4, width: 90, left: -120 + q * (w + 240), background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.65), rgba(255,255,255,0))', transform: 'skewX(-18deg)'}} /></div>;
};
/** disque numéroté */
const Num: React.FC<{n: string; c: string; d?: number}> = ({n, c, d = 46}) => <div style={{width: d, height: d, borderRadius: d / 2, background: `radial-gradient(circle at 35% 30%, ${c}CC, ${c})`, color: '#fff', fontWeight: 700, fontSize: d * 0.45, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 6px 14px ${c}55`, border: '3px solid #fff'}}>{n}</div>;
/** flèche qui se trace */
const Arrow: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dur?: number; out?: number}> = ({at, x1, y1, x2, y2, c = NV, w = 7, dur = 0.4, out}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + dur, easeOut), q = out ? 1 - prog(ts, out, out + 0.3) : 1;
  const x = lerp(x1, x2, k), y = lerp(y1, y2, k), a = Math.atan2(y2 - y1, x2 - x1);
  const hd = 22;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: q, pointerEvents: 'none', overflow: 'visible'}}>
    <line x1={x1} y1={y1} x2={x - Math.cos(a) * hd * 0.6} y2={y - Math.sin(a) * hd * 0.6} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <polygon points={`${x},${y} ${x - Math.cos(a - 0.45) * hd},${y - Math.sin(a - 0.45) * hd} ${x - Math.cos(a + 0.45) * hd},${y - Math.sin(a + 0.45) * hd}`} fill={c} />
  </svg>;
};

/* ═════════════ cartes du duel : grandes (présentation) puis compactes (barre du haut) ═════════════ */
type Box = {x: number; y: number; w: number; h: number};
const BIG = (s: 'L' | 'R'): Box => ({x: s === 'L' ? 70 : 555, y: 410, w: 455, h: 560});
const SMALL = (s: 'L' | 'R'): Box => ({x: s === 'L' ? 56 : 570, y: 306, w: 454, h: 134});
const BigCard: React.FC<{r: Role; a: number; en: number; b: Box; at: number; spin?: number}> = ({r, a, en, b, at, spin = 0}) => {
  const ts = useS();
  const PH = b.h - 170;
  return <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 34, background: '#fff', boxShadow: a > 0.5 ? `0 0 0 ${5 * a}px ${r.c}, 0 24px 60px ${r.c}55, ${SHADOW}` : SHADOW, transform: `scale(${0.93 + 0.07 * a}) rotateY(${spin}deg)`, opacity: 0.6 + 0.4 * a}}>
    <div style={{position: 'absolute', left: 10, top: 10, width: b.w - 20, height: PH, borderRadius: 26, overflow: 'hidden', background: '#E9EDF3'}}>
      <Photo n={r.photo} pos={r.pos} z={1.04 + 0.04 * cl((ts - at) / 12)} gray={0.92 * (1 - a)} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: `linear-gradient(180deg, ${r.c}00, ${r.c}${a > 0.5 ? 'CC' : '66'})`}} />
      <div style={{position: 'absolute', left: 16, top: 16}}><Num n={r.num} c={a > 0.5 ? r.c : '#8A93A3'} d={58} /></div>
      {a > 0.5 && <div style={{position: 'absolute', right: 16, top: 18, background: '#fff', color: r.c, fontWeight: 700, fontSize: 20, letterSpacing: 3, padding: '5px 12px', borderRadius: 10, opacity: prog(a, 0.5, 1)}}>VOICI</div>}
      <Sheen at={at + 0.2} w={b.w - 20} h={PH} />
    </div>
    <div style={{position: 'absolute', left: 18, right: 18, top: PH + 22, height: 130, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <div style={{fontWeight: 700, fontSize: r.t.length > 18 ? 34 : 42, lineHeight: 1.05, color: a > 0.5 ? NV : '#7E8796'}}>{r.t}</div>
      {r.en && en > 0 && <div style={{fontStyle: 'italic', fontSize: 25, color: a > 0.5 ? r.c : '#9AA2AF', marginTop: 6, opacity: en, transform: `translateY(${(1 - en) * 10}px)`}}>« {r.en} »</div>}
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 0, height: 8, borderRadius: '8px 8px 0 0', background: a > 0.5 ? r.c : '#C9CFD8'}} />
  </div>;
};
const SmallCard: React.FC<{r: Role; a: number; b: Box; tag?: [number, string]}> = ({r, a, b, tag}) => {
  const ts = useS();
  const tk = tag && ts >= tag[0] ? Math.min(1.06, sp(ts, tag[0], 7, 12)) : 0;
  const d = 104;
  return <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 26, background: a > 0.5 ? '#fff' : '#F1F3F7', boxShadow: a > 0.5 ? `0 0 0 ${4 * a}px ${r.c}, 0 16px 40px ${r.c}44` : '0 6px 16px rgba(20,33,61,0.08)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', boxSizing: 'border-box', opacity: 0.62 + 0.38 * a, transform: `scale(${0.96 + 0.04 * a})`}}>
    <div style={{width: d, height: d, borderRadius: d / 2, overflow: 'hidden', flexShrink: 0, border: `5px solid ${a > 0.5 ? r.c : '#C9CFD8'}`, boxSizing: 'border-box', background: '#E9EDF3'}}><Photo n={r.photo} pos={r.pos} z={1.6} gray={0.92 * (1 - a)} style={{objectPosition: r.pos}} /></div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{fontWeight: 700, fontSize: r.t.length > 18 ? 26 : 32, lineHeight: 1.05, color: a > 0.5 ? NV : '#7E8796'}}><span style={{color: a > 0.5 ? r.c : '#A3AAB6', marginRight: 8}}>{r.num}</span>{r.t}</div>
      {tk > 0 && tag && <div style={{marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 8, background: r.c, color: '#fff', fontWeight: 700, fontSize: 20, letterSpacing: 2, padding: '5px 12px', borderRadius: 10, transform: `scale(${tk})`, transformOrigin: '0 50%', boxShadow: `0 6px 14px ${r.c}55`, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
        <svg width={18} height={18} viewBox="0 0 20 20"><path d="M 3 10 L 8 15 L 17 5" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>{tag[1]}
      </div>}
    </div>
  </div>;
};
/** médaillon « VS » doré (devient « ? » à la question) */
const VS: React.FC<{cx: number; cy: number; d: number; q: number; ts: number}> = ({cx, cy, d, q, ts}) => <div style={{position: 'absolute', left: cx - d / 2, top: cy - d / 2, width: d, height: d, zIndex: 5}}>
  <svg width={d} height={d} viewBox="-50 -50 100 100" style={{position: 'absolute', inset: 0, overflow: 'visible', filter: 'drop-shadow(0 10px 16px rgba(14,42,92,0.35))', transform: `scale(${1 + 0.12 * q})`}}>
    <defs>
      <linearGradient id="vsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.45" stopColor="#E8B931" /><stop offset="1" stopColor="#9C6A08" /></linearGradient>
      <radialGradient id="vsn" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#1C4A96" /><stop offset="1" stopColor={NV} /></radialGradient>
    </defs>
    <circle r={49} fill="url(#vsg)" />
    <circle r={41} fill={q > 0.5 ? RED : 'url(#vsn)'} />
    <circle r={46} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="4 5" transform={`rotate(${ts * 40})`} />
    <path d="M -28 -14 A 32 32 0 0 1 16 -29" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" />
  </svg>
  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontStyle: 'italic', fontWeight: 700, fontSize: d * (q > 0.5 ? 0.56 : 0.4), color: '#FFE69A', letterSpacing: 1, transform: `scale(${1 + 0.12 * q})`}}>{q > 0.5 ? '?' : 'VS'}</div>
</div>;

/** narrateur : désigne la carte active (image retournée vers la gauche), réfléchit à la question */
const Narrator: React.FC<{d: Duel}> = ({d}) => {
  const ts = useS();
  const s = curSide(d, ts);
  const flipT = d.act.reduce((a, [at, x]) => (ts >= at ? at : a), d.v0);
  const want = s === 'L' ? -1 : 1;
  const prev = (() => { const i = d.act.findIndex(([at]) => at === flipT); return i > 0 ? (d.act[i - 1][1] === 'L' ? -1 : 1) : want; })();
  const fk = prog(ts, flipT, flipT + 0.35, easeInOut);
  const sx = lerp(prev, want, fk);
  const k = Math.min(1.04, sp(ts, d.v0 + 0.3, 6, 10));
  const q = 1 - prog(ts, d.big1 - 0.1, d.big1 + 0.3, easeIn);
  if (q <= 0 || ts < d.v0) return null;
  const [img] = src('narrateur');
  const h = 430, bob = Math.sin(ts * 2.1) * 4;
  return <div style={{position: 'absolute', left: 540, top: 1394, opacity: cl(prog(ts, d.v0 + 0.3, d.v0 + 0.6)) * q}}>
    <div style={{position: 'absolute', left: -200, top: -60, width: 400, height: 70, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(20,33,61,0.18), rgba(20,33,61,0))'}} />
    <Img src={staticFile(img)} style={{position: 'absolute', left: 0, bottom: 0, height: h, transform: `translateX(-50%) translateY(${(1 - k) * 90 + bob}px) scaleX(${Math.abs(sx) < 0.05 ? 0.05 * Math.sign(sx || 1) : sx})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 14px 18px rgba(20,25,40,0.22))', WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)'}} />
  </div>;
};
/** bulle de la question « Quelle est la différence ? » */
const QBubble: React.FC<{d: Duel}> = ({d}) => {
  const ts = useS();
  const qa = d.q.find((a) => ts >= a - 0.05 && ts < a + 1.5);
  if (qa === undefined) return null;
  const second = d.q.indexOf(qa) > 0;
  const k = Math.min(1.05, sp(ts, qa - 0.05, 7, 11));
  const out = 1 - prog(ts, qa + 1.15, qa + 1.45, easeIn);
  const c = second ? RED : NV;
  return <div style={{position: 'absolute', left: 60, top: 1010, width: 330, opacity: out, transform: `scale(${k})`, transformOrigin: '100% 80%'}}>
    <div style={{position: 'relative', background: '#fff', borderRadius: 30, padding: '20px 22px', boxShadow: `0 0 0 4px ${c}, ${SHADOW}`, textAlign: 'center'}}>
      <div style={{fontWeight: 700, fontSize: 38, lineHeight: 1.08, color: INK}}>Quelle est la <span style={{color: c, fontStyle: 'italic'}}>différence&nbsp;?</span></div>
      <svg width={60} height={50} style={{position: 'absolute', right: -44, top: 60, overflow: 'visible'}}><path d="M 0 0 L 52 18 L 0 38 Z" fill="#fff" /><path d="M 0 0 L 52 18 L 0 38" fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" /></svg>
    </div>
    {[0, 1, 2].map((i) => { const u = ts - qa - i * 0.18; if (u < 0) return null; const kk = prog(u, 0, 0.4); return <div key={i} style={{position: 'absolute', left: 30 + i * 110, top: -70 - 40 * Math.sin(u * 2 + i), fontWeight: 700, fontStyle: 'italic', fontSize: 64 - i * 10, color: [GOLD, c, GR][i], opacity: kk * 0.9, transform: `rotate(${(i - 1) * 14}deg) scale(${kk})`}}>?</div>; })}
  </div>;
};
/** progression des trois duels (à droite du narrateur) */
const DuelProgress: React.FC<{d: Duel}> = ({d}) => {
  const ts = useS();
  const q = 1 - prog(ts, d.big1 - 0.1, d.big1 + 0.3, easeIn);
  if (q <= 0 || ts < d.v0) return null;
  return <div style={{position: 'absolute', left: 730, top: 1040, width: 290, opacity: q * prog(ts, d.v0 + 0.6, d.v0 + 1.0)}}>
    <div style={{fontWeight: 700, fontSize: 20, letterSpacing: 4, color: MUTE, marginBottom: 10, textAlign: 'center'}}>3 DUELS</div>
    {DUELS.map((x) => { const on = x.n === d.n, done = x.n < d.n; return <div key={x.n} style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, padding: '6px 10px', borderRadius: 16, background: on ? '#fff' : 'transparent', boxShadow: on ? `0 0 0 3px ${GOLD}, ${SHADOW}` : 'none', opacity: on ? 1 : done ? 0.75 : 0.45}}>
      <div style={{width: 30, height: 30, borderRadius: 15, background: on ? GOLD : done ? GR : '#C9CFD8', color: '#fff', fontWeight: 700, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{done ? '✓' : x.n}</div>
      {[x.L, x.R].map((r, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 23, overflow: 'hidden', border: `3px solid ${on ? r.c : '#C9CFD8'}`, boxSizing: 'border-box', marginLeft: i ? -8 : 0}}><Photo n={r.photo} pos={r.pos} z={1.5} gray={on ? 0 : 0.9} /></div>)}
      <div style={{fontWeight: 700, fontSize: 19, color: on ? NV : MUTE, lineHeight: 1.05}}>{x.L.t.split(' ')[0]}<br />{x.R.t.split(' ')[0]}</div>
    </div>; })}
  </div>;
};

const DuelScene: React.FC<{d: Duel}> = ({d}) => {
  const ts = useS();
  if (ts < d.v0 - 0.1 || ts > d.v1 + 0.5) return null;
  const inK = prog(ts, d.v0, d.v0 + 0.5, easeOut), outK = prog(ts, d.v1 - 0.2, d.v1 + 0.3, easeIn);
  const tm = prog(ts, d.big1, d.big1 + 0.6, easeInOut);
  const aL = actK(d, ts, 'L'), aR = actK(d, ts, 'R');
  const qk = d.q.reduce((m, a) => Math.max(m, prog(ts, a - 0.05, a + 0.15) * (1 - prog(ts, a + 1.2, a + 1.45))), 0);
  /* deuxième passage : les cartes pivotent sur elles-mêmes */
  const spinOf = (side: 'L' | 'R') => { const p = d.act.filter(([, s]) => s === side); const sec = p.length > 2 ? p[1][0] : 1e9; return 360 * prog(ts, sec, sec + 0.7, easeInOut) * (ts < d.big1 ? 1 : 0); };
  const cards = (['L', 'R'] as const).map((side) => {
    const r = side === 'L' ? d.L : d.R, a = side === 'L' ? aL : aR;
    const B = BIG(side), S = SMALL(side);
    const enAt = side === 'L' ? d.en[0] : d.en[1];
    const en = prog(ts, enAt, enAt + 0.4);
    const ent = prog(ts, d.v0 + (side === 'L' ? 0 : 0.15), d.v0 + 0.6 + (side === 'L' ? 0 : 0.15), easeOut);
    /* FLIP : la grande carte glisse vers la place de la petite, fondu enchaîné */
    const sc = lerp(1, S.w / B.w, tm);
    const dx = lerp(0, (S.x + S.w / 2) - (B.x + B.w / 2), tm), dy = lerp(0, (S.y + S.h / 2) - (B.y + B.h / 2), tm);
    const bo = 1 - prog(tm, 0.25, 0.75);
    const so = prog(tm, 0.35, 0.9);
    const isc = lerp(B.w / S.w, 1, tm);
    const idx = lerp((B.x + B.w / 2) - (S.x + S.w / 2), 0, tm), idy = lerp((B.y + B.h / 2) - (S.y + S.h / 2), 0, tm);
    const tag = d.tags[side === 'L' ? 0 : 1];
    return <React.Fragment key={side}>
      {bo > 0 && <div style={{position: 'absolute', inset: 0, opacity: bo * ent, transform: `translate(${dx + (1 - ent) * (side === 'L' ? -160 : 160)}px, ${dy}px) scale(${sc})`, transformOrigin: `${B.x + B.w / 2}px ${B.y + B.h / 2}px`}}>
        {a > 0.5 && <div style={{position: 'absolute', left: B.x - 80, top: B.y - 60, width: B.w + 160, height: B.h + 120, borderRadius: '50%', background: `radial-gradient(closest-side, ${r.c}33, ${r.c}00)`}} />}
        <BigCard r={r} a={a} en={en} b={B} at={d.v0 + (side === 'L' ? 0 : 0.15)} spin={spinOf(side)} />
      </div>}
      {so > 0 && <div style={{position: 'absolute', inset: 0, opacity: so, transform: `translate(${idx}px, ${idy}px) scale(${isc})`, transformOrigin: `${S.x + S.w / 2}px ${S.y + S.h / 2}px`}}>
        <SmallCard r={r} a={a} b={S} tag={tag} />
      </div>}
    </React.Fragment>;
  });
  const vcx = 540, vcy = lerp(BIG('L').y + 230, SMALL('L').y + SMALL('L').h / 2, tm), vd = lerp(124, 62, tm);
  return <AbsoluteFill style={{opacity: cl(inK * 1.5) * (1 - outK), zIndex: 40}}>
    {ts < d.big1 + 0.5 && <div style={{opacity: 1 - prog(ts, d.big1 - 0.1, d.big1 + 0.35)}}><Title at={d.v0 + 0.05} y={262} kicker={`DUEL ${d.n} / 3`} kc={GOLD} text={d.title} hl={d.hl} fs={d.fs} /></div>}
    
    {cards}
    <div style={{opacity: prog(ts, d.v0 + 0.35, d.v0 + 0.7)}}><VS cx={vcx} cy={vcy} d={vd} q={qk} ts={ts} /></div>
    <Narrator d={d} />
    <QBubble d={d} />
    <DuelProgress d={d} />
  </AbsoluteFill>;
};

/* ═════════════ 1. EXPLICATION : l'inspecteur HSE ═════════════ */
const TILE: [number, number][] = [[70, 520], [550, 520], [70, 765], [550, 765]];
const EXAM: [string, string, number, string][] = [['Le terrain', 'photo-inspection-terrain', 10.52, '50% 40%'], ['Les équipements', 'photo-equipements', 11.22, '30% 40%'], ['Les installations', 'photo-installations', 12.12, '50% 18%'], ['Les activités professionnelles', 'photo-activites', 13.2, '45% 35%']];
const FIND: [string, string, number, string?][] = [['Conditions dangereuses', 'danger', 15.78], ['Comportements dangereux', 'scene-sans-lunettes', 17.16], ['Non-conformités', 'tampon-nc', 19.08, 'aux procédures et exigences de sécurité']];
const Loupe: React.FC<{x: number; y: number; s?: number; o: number}> = ({x, y, s = 1, o: op}) => <svg width={200} height={200} viewBox="-100 -100 200 200" style={{position: 'absolute', left: x - 100, top: y - 100, opacity: op, transform: `scale(${s}) rotate(-12deg)`, overflow: 'visible', filter: 'drop-shadow(0 14px 18px rgba(14,42,92,0.35))', zIndex: 20}}>
  <line x1={38} y1={38} x2={88} y2={88} stroke={NBK} strokeWidth={22} strokeLinecap="round" />
  <line x1={40} y1={40} x2={86} y2={86} stroke="#5B4636" strokeWidth={15} strokeLinecap="round" />
  <circle r={56} fill="rgba(200,230,255,0.22)" stroke="#2B3445" strokeWidth={13} />
  <circle r={56} fill="none" stroke="#C9D2DE" strokeWidth={5} />
  <path d="M -34 -20 A 40 40 0 0 1 -8 -40" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
</svg>;
const SInspecteur: React.FC = () => {
  const ts = useS();
  /* trajet de la loupe : d'une tuile à l'autre, puis sur les constats */
  const stops: [number, number, number][] = [[9.2, 540, 760], ...EXAM.map(([, , at], i) => [at, TILE[i][0] + 330, TILE[i][1] + 150] as [number, number, number]), [15.6, 220, 1150], [17.0, 540, 1150], [18.95, 860, 1150]];
  let lx = stops[0][1], ly = stops[0][2];
  for (let i = 1; i < stops.length; i++) { const k = prog(ts, stops[i][0] - 0.35, stops[i][0] + 0.1, easeInOut); lx = lerp(lx, stops[i][1], k); ly = lerp(ly, stops[i][2], k); }
  const lo = prog(ts, 9.0, 9.4) * (1 - prog(ts, 19.6, 20.0));
  return <Sc a={6.62} b={22.55}>
    <Heading at={8.3} y={462} k="CE QU'IL EXAMINE" c={INSP.c} />
    {EXAM.map(([l, ph, at, pos], i) => { const [x, y] = TILE[i]; const on = ts >= at && ts < (EXAM[i + 1]?.[2] ?? 14.9); return <Pop key={l} at={at - 0.1} x={x} y={y} from={0.6}>
      <div style={{position: 'relative', width: 460, height: 225, borderRadius: 26, background: '#fff', padding: 8, boxSizing: 'border-box', boxShadow: on ? `0 0 0 5px ${INSP.c}, 0 18px 40px ${INSP.c}55` : SHADOW}}>
        <div style={{position: 'absolute', left: 8, top: 8, right: 8, bottom: 8, borderRadius: 20, overflow: 'hidden'}}>
          <Photo n={ph} pos={pos} z={1.05 + 0.04 * cl((ts - at) / 6)} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, background: 'linear-gradient(180deg, rgba(13,43,94,0), rgba(13,43,94,0.85))'}} />
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 12, color: '#fff', fontWeight: 700, fontSize: l.length > 20 ? 28 : 34, lineHeight: 1.05}}>{l}</div>
          <div style={{position: 'absolute', left: 14, top: 14}}><Num n={String(i + 1)} c={INSP.c} d={44} /></div>
        </div>
        <Sheen at={at + 0.15} w={460} h={225} />
      </div>
    </Pop>; })}
    {/* afin d'identifier */}
    <Arrow at={14.96} x1={540} y1={995} x2={540} y2={1062} c={RED} w={8} />
    <Pop at={14.96} x={290} y={1000} from={0.5}><div style={{width: 500, textAlign: 'center'}}><span style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 4, padding: '6px 18px', borderRadius: 12, boxShadow: `0 8px 18px ${RED}55`}}>POUR IDENTIFIER</span></div></Pop>
    {FIND.map(([l, n, at, sub], i) => <Pop key={l} at={at - 0.1} x={70 + i * 320} y={1072} from={0.5}>
      <div style={{position: 'relative', width: 300, height: 312, borderRadius: 26, background: '#fff', boxShadow: `0 0 0 4px ${RED}, ${SHADOW}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{width: '100%', height: 14, background: `repeating-linear-gradient(45deg, ${RED} 0 14px, #fff 14px 28px)`}} />
        <div style={{marginTop: 14}}><Obj n={n} size={n.startsWith('scene') ? 132 : 128} float={2} /></div>
        <div style={{fontWeight: 700, fontSize: 29, color: INK, textAlign: 'center', lineHeight: 1.05, padding: '10px 14px 0'}}>{l}</div>
        {sub && <div style={{fontStyle: 'italic', fontSize: 20, color: RED, textAlign: 'center', lineHeight: 1.1, padding: '6px 16px 0', opacity: prog(ts, 20.0, 20.4)}}>{sub}</div>}
        <div style={{position: 'absolute', right: 12, top: 24, width: 40, height: 40, borderRadius: 20, background: RED, color: '#fff', fontWeight: 700, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>!</div>
      </div>
    </Pop>)}
    <Loupe x={lx} y={ly} s={ts > 15.2 ? 0.85 : 1} o={lo} />
  </Sc>;
};

/* ═════════════ 2. AUDIT : l'auditeur HSE ═════════════ */
const CLAUSES: [string, string][] = [['4', 'Contexte'], ['5', 'Leadership'], ['6', 'Planification'], ['7', 'Support'], ['8', 'Réalisation'], ['9', 'Évaluation'], ['10', 'Amélioration']];
const CRIT: [string, string, number][] = [["Exigences de l'ISO 45001", 'normes-iso', 33.14], ['Réglementations', 'livre-reglementation', 35.4], ['Procédures internes', 'procedures', 36.62], ["Normes de l'organisation", 'organigramme', 38.04]];
const SysWheel: React.FC<{cx: number; cy: number; r: number; ts: number}> = ({cx, cy, r, ts}) => {
  const n = CLAUSES.length;
  const seg = (i: number) => { const a0 = -90 + i * (360 / n) + 1.5, a1 = a0 + 360 / n - 3; const P = (a: number, rr: number) => [cx + rr * Math.cos(a * Math.PI / 180), cy + rr * Math.sin(a * Math.PI / 180)]; const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r), [x2, y2] = P(a1, r * 0.55), [x3, y3] = P(a0, r * 0.55); return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} L ${x2} ${y2} A ${r * 0.55} ${r * 0.55} 0 0 0 ${x3} ${y3} Z`; };
  const sweep = (ts - 25.86) * 120;
  const ck = prog(ts, 27.5, 27.9);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <defs><radialGradient id="swg" cx="0.5" cy="0.5" r="0.5"><stop offset="0.5" stopColor={AUD.c} stopOpacity={0} /><stop offset="1" stopColor={AUD.c} stopOpacity={0.35} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={r + 14} fill="#fff" stroke="#E2E7EF" strokeWidth={3} style={{filter: 'drop-shadow(0 18px 30px rgba(14,42,92,0.14))'}} />
    {CLAUSES.map(([num, l], i) => { const at = 25.86 + i * 0.3; const k = prog(ts, at, at + 0.25); const a = (-90 + (i + 0.5) * (360 / n)) * Math.PI / 180; const lr = r * 0.78; return <g key={num} opacity={0.35 + 0.65 * prog(ts, 24.9 + i * 0.08, 25.3 + i * 0.08)}>
      <path d={seg(i)} fill={k > 0 ? AUD.c : '#EEF2F8'} fillOpacity={0.25 + 0.75 * k} stroke="#fff" strokeWidth={3} />
      <text x={cx + lr * Math.cos(a)} y={cy + lr * Math.sin(a) - r * 0.03} textAnchor="middle" fontWeight={700} fontSize={r * 0.15} fill={k > 0.5 ? '#fff' : NV}>{num}</text>
      <text x={cx + lr * Math.cos(a)} y={cy + lr * Math.sin(a) + r * 0.1} textAnchor="middle" fontWeight={700} fontSize={r * 0.066} fill={k > 0.5 ? '#fff' : MUTE}>{l}</text>
    </g>; })}
    {ts > 25.86 && ts < 30.2 && <g transform={`rotate(${sweep} ${cx} ${cy})`} opacity={1 - prog(ts, 29.8, 30.2)}><path d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r * Math.sin(0.6)} ${cy - r * Math.cos(0.6)} Z`} fill="url(#swg)" /><line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke={AUD.c} strokeWidth={4} /></g>}
    <circle cx={cx} cy={cy} r={r * 0.5} fill={NV} />
    <g opacity={ck}>
      <text x={cx} y={cy - r * 0.1} textAnchor="middle" fontWeight={700} fontSize={r * 0.085} letterSpacing={2} fill="#9EC5FF">SYSTÈME DE</text>
      <text x={cx} y={cy + r * 0.03} textAnchor="middle" fontWeight={700} fontSize={r * 0.085} letterSpacing={2} fill="#fff">MANAGEMENT</text>
      <text x={cx} y={cy + r * 0.2} textAnchor="middle" fontWeight={700} fontSize={r * 0.15} fill={GOLD}>HSE</text>
    </g>
  </svg>;
};
const SAuditeur: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 29.9, 30.7, easeInOut);
  const cx = lerp(540, 290, m), cy = lerp(840, 800, m), r = lerp(300, 205, m);
  return <Sc a={22.62} b={39.6}>
    <Heading at={24.4} y={462} k="UNE ÉVALUATION SYSTÉMATIQUE" c={AUD.c} out={29.8} />
    <Heading at={30.0} y={462} k="VÉRIFIER SI LE SYSTÈME RÉPOND" c={AUD.c} />
    {ts > 24.6 && <div style={{position: 'absolute', inset: 0, opacity: prog(ts, 24.6, 25.1), transform: `scale(${0.9 + 0.1 * prog(ts, 24.6, 25.2, easeOut)})`, transformOrigin: `${cx}px ${cy}px`}}><SysWheel cx={cx} cy={cy} r={r} ts={ts} /></div>}
    {ts > 27.7 && <div style={{position: 'absolute', left: cx - 170, width: 340, top: cy + r + 26, textAlign: 'center', opacity: prog(ts, 27.7, 28.1)}}><ExTag c={AUD.c}>STRUCTURE DE L'ISO 45001</ExTag></div>}
    {/* critères d'audit */}
    <Pop at={31.6} x={530} y={525} from={0.6}><div style={{width: 490, height: 84, borderRadius: 20, background: NV, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontWeight: 700, fontSize: 30, letterSpacing: 4, boxShadow: `0 12px 26px ${NV}55`}}><Obj n="balance" size={56} />CRITÈRES D'AUDIT</div></Pop>
    {CRIT.map(([l, n, at], i) => { const y = 630 + i * 112; return <React.Fragment key={l}>
      {ts > at - 0.1 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: prog(ts, at - 0.1, at + 0.2)}}><path d={`M ${cx + r + 14} ${cy} C ${cx + r + 60} ${cy}, 470 ${y + 46}, 528 ${y + 46}`} fill="none" stroke={AUD.c} strokeWidth={4} strokeDasharray="10 9" strokeDashoffset={-ts * 40} /></svg>}
      <Slide at={at - 0.1} x={530} y={y} dx={120}><div style={{width: 490, height: 92, borderRadius: 20, background: '#fff', boxShadow: `0 0 0 3px ${AUD.c}55, ${SHADOW}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box'}}>
        <Obj n={n} size={70} /><div style={{flex: 1, fontWeight: 700, fontSize: l.length > 22 ? 26 : 30, color: INK, lineHeight: 1.05}}>{l}</div>
        <div style={{width: 40, height: 40, borderRadius: 10, border: `3px solid ${AUD.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: AUD.c, fontWeight: 700, fontSize: 26}}>?</div>
      </div></Slide>
    </React.Fragment>; })}
    <Persona n="auditrice" at={30.5} x={cx} y={1392} h={ts > 30.5 ? 330 : 330} c={AUD.c} />
    <Pop at={30.5} x={530} y={1095} from={0.6}><div style={{width: 490, borderRadius: 24, background: '#EEF4FF', border: `3px dashed ${AUD.c}`, padding: '14px 18px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14}}>
      <Obj n="loupe" size={64} /><div style={{fontWeight: 700, fontSize: 28, color: NV, lineHeight: 1.1}}>Le système répond-il <span style={{color: AUD.c, fontStyle: 'italic'}}>aux critères&nbsp;?</span></div>
    </div></Pop>
  </Sc>;
};

/* ═════════════ 3. TERRAIN : l'officier HSE ═════════════ */
const PINS: [number, number][] = [[150, 900], [330, 720], [540, 880], [740, 700], [915, 870]];
const MISS: [string, string, number][] = [["Réalisation d'inspections", 'loupe', 57.72], ['Suivi des travaux', 'chantier', 59.18], ['Application des procédures de sécurité', 'procedures', 60.14], ['Identification des dangers potentiels', 'danger', 62.4], ['Surveillance des mesures de maîtrise des risques', 'bouclier', 64.84]];
const SOfficier: React.FC = () => {
  const ts = useS();
  const path = PINS.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const seg = MISS.reduce((a, [, , at], i) => (ts >= at ? i : a), -1);
  let hx = PINS[0][0] - 60, hy = PINS[0][1] + 60;
  MISS.forEach(([, , at], i) => { const k = prog(ts, at - 0.45, at + 0.05, easeInOut); hx = lerp(hx, PINS[i][0], k); hy = lerp(hy, PINS[i][1], k); });
  const drawn = seg < 0 ? 0 : seg + prog(ts, MISS[Math.min(4, seg + 1)][2] - 0.45, MISS[Math.min(4, seg + 1)][2] + 0.05, easeInOut) * (seg < 4 ? 1 : 0);
  return <Sc a={51.66} b={67.2}>
    <Heading at={54.6} y={462} k="LA MISE EN ŒUVRE DES PROGRAMMES HSE" c={OFF.c} />
    <Slide at={52.25} x={60} y={520} dy={40} dx={0}><div style={{position: 'relative', width: 960, height: 540, borderRadius: 30, overflow: 'hidden', boxShadow: SHADOW, border: '8px solid #fff', boxSizing: 'border-box'}}>
      <Photo n="photo-site" pos="50% 45%" z={1.05 + 0.05 * cl((ts - 52.25) / 14)} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(13,43,94,0.15), rgba(13,43,94,0.45))'}} />
    </div></Slide>
    <Pop at={56.9} x={80} y={540} from={0.5} origin="0 50%"><div style={{background: OFF.c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 4, padding: '8px 18px', borderRadius: 12, boxShadow: `0 8px 18px ${OFF.c}66`}}>SUR LE TERRAIN</div></Pop>
    {ts > 57.2 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={path} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
      <path d={path} fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${drawn * 240} 9999`} style={{filter: `drop-shadow(0 0 8px ${GOLD})`}} />
    </svg>}
    {MISS.map(([, n, at], i) => <Pop key={i} at={at - 0.05} x={PINS[i][0] - 40} y={PINS[i][1] - 96} from={0.3} origin="50% 100%">
      <div style={{width: 80, height: 96, position: 'relative', filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.35))'}}>
        <svg width={80} height={96} style={{position: 'absolute', inset: 0}}><path d="M 40 94 C 30 74, 4 56, 4 36 A 36 36 0 1 1 76 36 C 76 56, 50 74, 40 94 Z" fill={i <= seg ? OFF.c : '#fff'} stroke="#fff" strokeWidth={4} /></svg>
        <div style={{position: 'absolute', left: 12, top: 8, width: 56, height: 56, borderRadius: 28, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={44} /></div>
      </div>
    </Pop>)}
    {ts > 57.2 && <div style={{position: 'absolute', left: hx - 48, top: hy - 150, width: 96, height: 96, borderRadius: 48, overflow: 'hidden', border: `5px solid ${OFF.c}`, boxShadow: `0 0 0 4px #fff, 0 10px 20px rgba(0,0,0,0.35)`, opacity: prog(ts, 57.2, 57.5), zIndex: 3}}><Photo n={OFF.photo} pos="70% 18%" z={1.9} /></div>}
    {MISS.map(([l, n, at], i) => <Slide key={l} at={at} x={60} y={1078 + i * 62} dx={-100}><div style={{width: 960, height: 56, borderRadius: 16, background: i === seg ? '#F0FAF2' : '#fff', boxShadow: i === seg ? `0 0 0 3px ${OFF.c}, ${SHADOW}` : SHADOW, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', boxSizing: 'border-box'}}>
      <Num n={String(i + 1)} c={OFF.c} d={40} /><Obj n={n} size={40} /><div style={{flex: 1, fontWeight: 700, fontSize: 27, color: INK, whiteSpace: 'nowrap'}}>{l}</div>
      <svg width={36} height={36} viewBox="0 0 40 40" style={{opacity: prog(ts, at + 0.35, at + 0.55)}}><circle cx={20} cy={20} r={18} fill={GR} /><path d="M 11 20 L 17 26 L 29 13" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${40 * prog(ts, at + 0.4, at + 0.7)} 99`} /></svg>
    </div></Slide>)}
  </Sc>;
};

/* ═════════════ 4. SCHÉMA (volume) : l'ingénieur HSE ═════════════ */
const RECO: [string, number][] = [["Carter fixe sur l'accouplement", 83.78], ["Arrêt d'urgence accessible", 84.38], ['Consignation avant intervention', 84.9]];
const RiskGauge: React.FC<{ts: number}> = ({ts}) => {
  const lvl = 1 - 0.3 * prog(ts, P3.green, P3.green + 0.6, easeInOut) - 0.2 * prog(ts, P3.stop + 0.4, P3.stop + 1.0, easeInOut) - 0.42 * prog(ts, P3.low, P3.low + 0.6, easeInOut);
  const a = -180 + 180 * lvl + Math.sin(ts * 7) * 1.5;
  const lab = lvl > 0.75 ? ['ÉLEVÉ', RED] : lvl > 0.35 ? ['EN BAISSE', GOLD] : ['RÉDUIT', GR];
  const o2 = prog(ts, P3.risk + 0.2, P3.risk + 0.6) * (1 - prog(ts, P3.up - 0.4, P3.up)) + prog(ts, P3.reco, P3.reco + 0.4);
  if (o2 <= 0) return null;
  return <div style={{position: 'absolute', left: 60, top: 1150, width: 300, height: 232, borderRadius: 26, background: 'rgba(255,255,255,0.94)', boxShadow: SHADOW, opacity: Math.min(1, o2), display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 12, boxSizing: 'border-box'}}>
    <div style={{fontWeight: 700, fontSize: 20, letterSpacing: 4, color: MUTE}}>NIVEAU DE RISQUE</div>
    <svg width={240} height={130} viewBox="-120 -112 240 130">
      {([[GR, -180, -120], [GOLD, -120, -60], [RED, -60, 0]] as [string, number, number][]).map(([c, a0, a1]) => { const P = (d: number) => [96 * Math.cos(d * Math.PI / 180), 96 * Math.sin(d * Math.PI / 180)]; const [x0, y0] = P(a0 + 1), [x1, y1] = P(a1 - 1); return <path key={c} d={`M ${x0} ${y0} A 96 96 0 0 1 ${x1} ${y1}`} fill="none" stroke={c} strokeWidth={20} />; })}
      <g transform={`rotate(${a})`}><line x1={0} y1={0} x2={84} y2={0} stroke={NBK} strokeWidth={7} strokeLinecap="round" /></g>
      <circle r={12} fill={NBK} />
    </svg>
    <div style={{fontWeight: 700, fontSize: 30, color: lab[1], marginTop: -6}}>{lab[0]}</div>
    <div style={{position: 'absolute', top: -16, right: -10}}><ExTag>SITUATION D'EXEMPLE</ExTag></div>
  </div>;
};
const S3D: React.FC = () => {
  const ts = useS();
  if (ts < P3.start - 0.1 || ts > P3.end + 0.5) return null;
  const vis = (a: number, b: number) => ts >= a - 0.05 && ts < b;
  const fo = (a: number, b: number) => prog(ts, a - 0.05, a + 0.25) * (1 - prog(ts, b - 0.3, b - 0.05));
  const T = (a: number, b: number, node: React.ReactNode) => vis(a, b) ? <div style={{opacity: fo(a, b)}}>{node}</div> : null;
  const ko = prog(ts, P3.start - 0.05, P3.start + 0.5) * (1 - prog(ts, P3.end - 0.1, P3.end + 0.4));
  return <AbsoluteFill style={{opacity: ko, zIndex: 20}}>
    <Pompe3D ts={ts} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, background: 'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 60%, rgba(255,255,255,0) 100%)'}} />
    {T(67.6, 72.7, <Title at={67.7} y={450} kicker="L'INGÉNIEUR HSE" kc={ING.c} text="Les aspects techniques" hl={{techniques: ING.c}} fs={54} />)}
    {T(72.8, 74.55, <Title at={72.85} y={450} kicker="RÉALISATION" kc={RED} text="Évaluation des risques" hl={{risques: RED}} fs={54} />)}
    {T(74.6, 76.9, <Title at={74.65} y={450} kicker="DÉVELOPPEMENT" kc={GR} text="Mesures de prévention technique" hl={{prévention: GR}} fs={50} />)}
    {T(76.95, 78.45, <Title at={76.98} y={450} kicker="« ENGINEERING CONTROLS »" kc={ING.c} text="Mesures techniques d'ingénierie" hl={{techniques: ING.c}} fs={50} />)}
    {T(78.5, 80.85, <Title at={78.52} y={450} kicker="LA SÉCURITÉ ÉVALUÉE" kc={ING.c} text="Dès la conception" hl={{conception: ING.c}} fs={58} />)}
    {T(80.9, 82.8, <Title at={80.94} y={450} kicker="… OU" kc={ING.c} text="Dans les processus de travail" hl={{processus: ING.c}} fs={52} />)}
    {T(82.84, 86.2, <Title at={82.86} y={450} kicker="FORMULATION" kc={GR} text="Recommandations techniques" hl={{Recommandations: GR}} fs={52} />)}
    {/* plan de conception : quadrillage bleu pendant la vue éclatée */}
    {vis(79.3, 80.9) && <div style={{position: 'absolute', inset: 0, opacity: 0.5 * fo(79.3, 80.9), backgroundImage: 'linear-gradient(rgba(31,91,216,0.22) 2px, transparent 2px), linear-gradient(90deg, rgba(31,91,216,0.22) 2px, transparent 2px)', backgroundSize: '60px 60px', mixBlendMode: 'multiply', pointerEvents: 'none'}} />}
    <RiskGauge ts={ts} />
    {RECO.map(([l, at], i) => <Slide key={l} at={at - 0.1} x={390} y={1152 + i * 78} dx={140}><div style={{width: 630, height: 70, borderRadius: 18, background: 'rgba(255,255,255,0.95)', boxShadow: `0 0 0 3px ${GR}, ${SHADOW}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', boxSizing: 'border-box'}}>
      <Num n={String(i + 1)} c={GR} d={44} /><div style={{flex: 1, fontWeight: 700, fontSize: 28, color: INK, whiteSpace: 'nowrap'}}>{l}</div>
    </div></Slide>)}
    {ts > 83.6 && <div style={{position: 'absolute', left: 390, top: 1112, opacity: prog(ts, 83.6, 83.9)}}><ExTag>EXEMPLES</ExTag></div>}
  </AbsoluteFill>;
};

/* ═════════════ 5. EXIGENCES : le responsable de la santé au travail ═════════════ */
const MODS: [string, string, number, string?][] = [["Suivi de l'état de santé", 'stethoscope', 110.9], ['Appui aux visites médicales', 'medecin', 112.22], ['Analyse des tendances sanitaires', 'graphique', 113.78, 'du personnel'], ['Prévention des maladies professionnelles', 'bouclier', 116.2]];
const MPOS: [number, number][] = [[70, 735], [550, 735], [70, 975], [550, 975]];
const Ecg: React.FC<{ts: number; at: number}> = ({ts, at}) => {
  const W = 760, H = 80;
  const pts: string[] = [];
  const head = ((ts - at) * 260) % (W + 200);
  for (let x = 0; x <= W; x += 4) { const u = (x % 190) / 190; let y = 0; if (u > 0.42 && u < 0.47) y = -10; else if (u >= 0.47 && u < 0.5) y = 34; else if (u >= 0.5 && u < 0.54) y = -46; else if (u >= 0.54 && u < 0.58) y = 16; else if (u > 0.7 && u < 0.8) y = -8 * Math.sin((u - 0.7) / 0.1 * Math.PI); pts.push(`${x},${H / 2 + y}`); }
  return <svg width={W} height={H} style={{overflow: 'visible'}}>
    <defs><linearGradient id="ecgf" x1="0" x2="1"><stop offset={Math.max(0, head / W - 0.5)} stopColor={SAN.c} stopOpacity={0} /><stop offset={Math.min(1, head / W)} stopColor={SAN.c} stopOpacity={1} /><stop offset={Math.min(1, head / W + 0.001)} stopColor={SAN.c} stopOpacity={0.12} /></linearGradient></defs>
    <polyline points={pts.join(' ')} fill="none" stroke="url(#ecgf)" strokeWidth={5} strokeLinejoin="round" />
  </svg>;
};
const SSante: React.FC = () => {
  const ts = useS();
  return <Sc a={105.5} b={120.55}>
    <Title at={108.9} y={452} kicker="IL SE CONCENTRE PRINCIPALEMENT SUR" kc={SAN.c} text="Les programmes de santé des salariés" hl={{santé: SAN.c}} fs={46} />
    <Slide at={109.4} x={60} y={600} dx={0} dy={30}><div style={{width: 960, height: 110, borderRadius: 24, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box'}}>
      <div style={{transform: `scale(${1 + 0.1 * Math.max(0, Math.sin(ts * 7.2))})`}}><Obj n="coeur" size={70} /></div><Ecg ts={ts} at={109.4} />
    </div></Slide>
    {MODS.map(([l, n, at, sub], i) => { const [x, y] = MPOS[i]; return <Pop key={l} at={at - 0.1} x={x} y={y} from={0.55}>
      <div style={{position: 'relative', width: 460, height: 220, borderRadius: 26, background: '#fff', boxShadow: ts >= at && ts < (MODS[i + 1]?.[2] ?? 118.1) ? `0 0 0 4px ${SAN.c}, 0 16px 36px ${SAN.c}44` : SHADOW, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', boxSizing: 'border-box'}}>
        <div style={{width: 118, height: 118, borderRadius: 30, background: `${SAN.c}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Obj n={n} size={96} /></div>
        <div style={{flex: 1}}>
          <div style={{fontWeight: 700, fontSize: 31, color: INK, lineHeight: 1.08}}>{l}</div>
          {sub && <div style={{fontStyle: 'italic', fontSize: 24, color: SAN.c, marginTop: 4}}>{sub}</div>}
          {n === 'graphique' && <svg width={200} height={40} style={{marginTop: 6}}><polyline points="0,32 30,26 60,30 90,18 120,22 150,10 180,14" fill="none" stroke={SAN.c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${260 * prog(ts, at + 0.2, at + 1.0)} 999`} /></svg>}
        </div>
        <div style={{position: 'absolute', left: 14, top: 14}}><Num n={String(i + 1)} c={SAN.c} d={36} /></div>
      </div>
    </Pop>; })}
    {/* selon ses compétences et prérogatives */}
    {ts > 118.1 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: prog(ts, 118.1, 118.4)}}><rect x={52} y={718} width={976} height={494} rx={34} fill="none" stroke={SAN.c} strokeWidth={5} strokeDasharray={`${3000 * prog(ts, 118.1, 118.9, easeInOut)} 9999`} /></svg>}
    <Pop at={118.3} x={190} y={1232} from={0.5}><div style={{width: 700, borderRadius: 22, background: SAN.c, color: '#fff', padding: '14px 20px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: `0 12px 26px ${SAN.c}55`}}>
      <Obj n="carte-id" size={60} /><div style={{fontWeight: 700, fontSize: 32}}>Selon ses compétences et prérogatives</div>
    </div></Pop>
  </Sc>;
};

/* ═════════════ 6. MÉTHODE : l'hygiéniste industriel ═════════════ */
const STEPS: [string, string, number][] = [['Identifier', 'loupe', 123.1], ['Évaluer', 'jauge', 124.18], ['Maîtriser', 'cadenas', 125.38]];
const EXPO: [string, string, number, number][] = [['Bruit', 'haut-parleur', 133.1, 0.72], ['Agents chimiques', 'eprouvette', 133.78, 0.55], ["Contaminants dans l'air", 'vent', 134.84, 0.62], ['Stress thermique', 'thermometre', 136.9, 0.48], ['Contraintes ergonomiques', 'courbe-dos', 138.04, 0.66]];
const EPOS: [number, number, number][] = [[60, 905, 306], [387, 905, 306], [714, 905, 306], [60, 1150, 470], [550, 1150, 470]];
const MiniGauge: React.FC<{k: number; ts: number; seed: number}> = ({k, ts, seed}) => {
  const a = -180 + 180 * k + Math.sin(ts * 6 + seed) * 2.5 * (k > 0 ? 1 : 0);
  return <svg width={150} height={84} viewBox="-75 -70 150 84">
    <path d="M -60 0 A 60 60 0 0 1 60 0" fill="none" stroke="#E4E8EF" strokeWidth={12} strokeLinecap="round" />
    <path d="M -60 0 A 60 60 0 0 1 60 0" fill="none" stroke={`url(#mg${seed})`} strokeWidth={12} strokeLinecap="round" />
    <defs><linearGradient id={`mg${seed}`} x1="0" x2="1"><stop offset="0" stopColor={GR} /><stop offset="0.55" stopColor={GOLD} /><stop offset="1" stopColor={RED} /></linearGradient></defs>
    <g transform={`rotate(${a})`}><line x1={0} y1={0} x2={50} y2={0} stroke={NBK} strokeWidth={5} strokeLinecap="round" /></g>
    <circle r={8} fill={NBK} />
  </svg>;
};
const SHygieniste: React.FC = () => {
  const ts = useS();
  return <Sc a={120.62} b={139.45}>
    {STEPS.map(([l, n, at], i) => <Pop key={l} at={at - 0.1} x={60 + i * 327} y={462} from={0.5}>
      <div style={{position: 'relative', width: 318, height: 128}}>
        <svg width={318} height={128} style={{position: 'absolute', inset: 0, filter: `drop-shadow(0 10px 18px ${HYG.c}44)`}}><polygon points={i === 0 ? '0,0 280,0 318,64 280,128 0,128' : '0,0 280,0 318,64 280,128 0,128 36,64'} fill={ts >= at && ts < (STEPS[i + 1]?.[2] ?? 125.9) ? HYG.c : '#fff'} stroke={HYG.c} strokeWidth={4} /></svg>
        <div style={{position: 'absolute', left: i === 0 ? 18 : 48, right: 40, top: 0, height: 128, display: 'flex', alignItems: 'center', gap: 10}}>
          <Obj n={n} size={62} />
          <div><div style={{fontWeight: 700, fontSize: 20, letterSpacing: 3, color: ts >= at && ts < (STEPS[i + 1]?.[2] ?? 125.9) ? '#E9DAF7' : HYG.c}}>ÉTAPE {i + 1}</div><div style={{fontWeight: 700, fontSize: 32, color: ts >= at && ts < (STEPS[i + 1]?.[2] ?? 125.9) ? '#fff' : NV}}>{l}</div></div>
        </div>
      </div>
    </Pop>)}
    <Slide at={125.9} x={60} y={612} dx={0} dy={20}><div style={{width: 960, height: 76, borderRadius: 20, background: '#F5EFFB', border: `3px solid ${HYG.c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <Obj n="usine" size={52} /><div style={{fontWeight: 700, fontSize: 32, color: NV}}>Des facteurs <span style={{color: HYG.c, fontStyle: 'italic'}}>environnementaux</span> au travail</div>
    </div></Slide>
    <Arrow at={127.6} x1={540} y1={690} x2={540} y2={722} c={RED} w={6} dur={0.25} />
    <Slide at={127.7} x={0} y={724} dx={0} dy={16} center><div style={{background: '#FFF1F2', border: `3px solid ${RED}`, borderRadius: 18, padding: '8px 22px', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 28, color: RED}}><Obj n="danger" size={40} />susceptibles d'engendrer des maladies ou troubles de santé</div></Slide>
    <Heading at={131.1} y={830} k="PAR EXEMPLE · MESURE DE L'EXPOSITION" c={HYG.c} />
    {EXPO.map(([l, n, at, v], i) => { const [x, y, w] = EPOS[i]; const k = v * prog(ts, at + 0.1, at + 0.9, easeOut); return <Pop key={l} at={at - 0.1} x={x} y={y} from={0.55}>
      <div style={{position: 'relative', width: w, height: 228, borderRadius: 24, background: '#fff', boxShadow: ts >= at && ts < (EXPO[i + 1]?.[2] ?? 139.3) ? `0 0 0 4px ${HYG.c}, 0 14px 30px ${HYG.c}44` : SHADOW, display: 'flex', flexDirection: w > 400 ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: w > 400 ? 18 : 2, padding: 12, boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8}}><Obj n={n} size={w > 400 ? 96 : 74} /></div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontWeight: 700, fontSize: l.length > 18 ? 24 : 29, color: INK, textAlign: 'center', lineHeight: 1.05, maxWidth: w > 400 ? 240 : 280}}>{l}</div>
          <MiniGauge k={k} ts={ts} seed={i} />
        </div>
      </div>
    </Pop>; })}
  </Sc>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ═════════════ */
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · TROIS DUELS DE MÉTIERS HSE'], [o(6.6), '01', "EXPLICATION · L'INSPECTEUR HSE"], [o(22.6), '02', "AUDIT · L'AUDITEUR HSE"],
  [o(39.72), '03', "TERRAIN · L'OFFICIER HSE"], [o(67.3), '04', "SCHÉMA · L'INGÉNIEUR HSE"], [o(86.02), '05', 'EXIGENCES · LA SANTÉ AU TRAVAIL'], [o(120.6), '06', "MÉTHODE · L'HYGIÉNISTE INDUSTRIEL"]];
/** PDCA : vérifier (inspection, audit), faire (officier), planifier puis agir (ingénieur), vérifier (suivi de santé), planifier puis faire (hygiéniste) */
const AT_PDCA: [number, number][] = [[0, 0], [o(6.6), 2], [o(51.62), 1], [o(67.3), 0], [o(82.84), 3], [o(105.48), 2], [o(120.6), 0], [o(125.38), 1]];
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
const PART_C: [number, string][] = [[0, INSP.c], [2.42, AUD.c], [6.6, INSP.c], [22.6, AUD.c], [39.72, OFF.c], [67.3, ING.c], [86.02, SAN.c], [120.6, HYG.c]];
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
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Inspecteur', at: o(6.6)}, {n: '2', s: 'Auditeur', at: o(22.6)}, {n: '3', s: 'Officier', at: o(39.72)},
  {n: '4', s: 'Ingénieur', at: o(67.3)}, {n: '5', s: 'Santé travail', at: o(86.02)}, {n: '6', s: 'Hygiéniste', at: o(120.6)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(22.6) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances'], ['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', 'Identification des dangers']], "Rapports d'inspection et plan d'actions"],
  [o(22.6) + 1.2, o(39.72) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 9.2', 'Audit interne'], ['ISO 19011', 'ISO 19011:2018', "Lignes directrices pour l'audit des systèmes de management"]], "Programme et rapports d'audit"],
  [o(39.72) + 1.2, o(67.3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.1', 'Planification et maîtrise opérationnelles'], ['Code du travail', 'Art. L4644-1', 'Salarié compétent pour les activités de protection et de prévention']], 'Comptes rendus de visites terrain'],
  [o(67.3) + 1.2, o(86.02) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques'], ['ISO 12100', 'ISO 12100:2010', 'Sécurité des machines : appréciation et réduction du risque']], 'Évaluation des risques à jour'],
  [o(86.02) + 1.2, o(120.6) - 0.8, [['Code du travail', 'Art. L4624-1', "Suivi individuel de l'état de santé des travailleurs"], ['Code du travail', 'Art. L4622-2', 'Missions des services de prévention et de santé au travail']], "Fiche d'entreprise du service de santé au travail"],
  [o(120.6) + 1.2, OUTRO_AT - 0.2, [['Code du travail', 'Art. R4431-2', "Valeurs limites d'exposition au bruit"], ['Code du travail', 'Art. R4412-1 et suivants', 'Prévention des risques chimiques au travail']], "Rapports de mesurage de l'exposition"],
];
const IRIS: [number, string, string, string, number][] = [[o(39.72), '2', 'Officier ou ingénieur ?', '', 1], [o(86.02), '3', 'Santé au travail ou hygiène industrielle ?', '', 2]];
const LEAK = [6.7, 22.7, 51.7, 67.4, 105.6, 120.7];
const NEON: [number, string][] = [[8.4, INSP.c], [15.0, RED], [24.5, AUD.c], [31.7, AUD.c], [52.8, OFF.c], [57.8, GOLD], [72.9, RED], [78.6, ING.c], [108.9, SAN.c], [123.1, HYG.c], [131.7, HYG.c]];
const SLAM: [number, string, string][] = [[5.66, 'LA DIFFÉRENCE ?', GOLD], [25.86, 'SYSTÉMATIQUE', AUD.c], [76.96, 'ENGINEERING CONTROLS', ING.c], [104.42, 'LA DIFFÉRENCE ?', RED]];
const SCENE_A = [-1, 6.6, 22.6, 39.72, 51.62, 86.02, 105.48, 120.6];
const IMPACT = [5.66, 50.66, 104.42];

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GR}}>SANTÉ ET SÉCURITÉ AU TRAVAIL</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 418, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 88, lineHeight: 1.02, color: NV}}>Métiers HSE :<br />quelle est la<br /><span style={{color: RED, fontStyle: 'italic'}}>différence ?</span></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 728, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}66`}}>3 duels · 6 métiers</div></div>
  {DUELS.map((d, i) => <div key={d.n} style={{position: 'absolute', left: 90, width: 900, top: 860 + i * 205, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: SERIF}}>
    {[d.L, d.R].map((r, j) => <div key={j} style={{width: 370, display: 'flex', flexDirection: j ? 'row-reverse' : 'row', alignItems: 'center', gap: 16}}>
      <div style={{width: 150, height: 150, borderRadius: 75, overflow: 'hidden', border: `6px solid ${r.c}`, boxSizing: 'border-box', boxShadow: SHADOW, flexShrink: 0}}><Photo n={r.photo} pos={r.pos} z={1.5} /></div>
      <div style={{fontWeight: 700, fontSize: r.t.length > 18 ? 26 : 32, lineHeight: 1.05, color: NV, textAlign: j ? 'right' : 'left'}}>{r.t}</div>
    </div>)}
    <div style={{position: 'absolute', left: 450 - 40, top: 55, width: 80, height: 80, borderRadius: 40, background: `radial-gradient(circle at 40% 35%, #FFF1B8, #E8B931 55%, #9C6A08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: NV, boxShadow: '0 8px 16px rgba(14,42,92,0.3)'}}>VS</div>
  </div>)}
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
const pops = (a: number[], v = 0.2, s = 'sfx/pop') => a.map((at) => ({at, s, v}));
const CUES: {at: number; s: string; v: number; dur?: number}[] = [
  /* duels : entrée des cartes, désignation, question, réduction en barre */
  ...DUELS.flatMap((d) => [{at: d.v0 + 0.05, s: 'sfx/swish', v: 0.24}, {at: d.v0 + 0.2, s: 'sfx/swish', v: 0.2}, {at: d.v0 + 0.4, s: 'sfx/pop', v: 0.22},
    ...d.act.slice(1).filter(([at]) => at < d.big1).map(([at]) => ({at, s: 'sfx/click', v: 0.2})), ...d.q.map((at) => ({at, s: 'bass-hit', v: 0.22})),
    {at: d.big1, s: 'soft-whoosh', v: 0.22, dur: 1}, ...d.tags.map(([at]) => ({at, s: 'validation', v: 0.22}))]),
  ...[46.0, 48.18].map((at) => ({at, s: 'sfx/swish', v: 0.2})),
  /* inspecteur */
  {at: 8.3, s: 'sfx/swish', v: 0.18}, ...pops(EXAM.map(([, , at]) => at - 0.1)), ...EXAM.map(([, , at]) => ({at: at - 0.3, s: 'sfx/swish', v: 0.12})), {at: 14.96, s: 'sfx/thud', v: 0.25}, ...FIND.map(([, , at]) => ({at: at - 0.1, s: 'sfx/thud', v: 0.24})), {at: 15.7, s: 'alarme', v: 0.06, dur: 0.8},
  /* auditeur */
  {at: 24.6, s: 'sfx/swish', v: 0.2}, ...CLAUSES.map((_, i) => ({at: 25.86 + i * 0.3, s: 'sfx/click', v: 0.15})), {at: 27.6, s: 'sfx/pop', v: 0.2}, {at: 29.9, s: 'soft-whoosh', v: 0.2, dur: 0.9}, {at: 30.5, s: 'sfx/pop', v: 0.2}, {at: 31.6, s: 'sfx/thud', v: 0.24}, ...CRIT.map(([, , at]) => ({at: at - 0.1, s: 'sfx/swish', v: 0.2})),
  /* officier */
  {at: 52.7, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 56.9, s: 'sfx/pop', v: 0.2}, ...MISS.flatMap(([, , at]) => [{at: at - 0.05, s: 'sfx/pop', v: 0.2}, {at: at + 0.4, s: 'sfx/click', v: 0.18}]),
  /* ingénieur, séquence en volume */
  {at: P3.base, s: 'sfx/thud', v: 0.3}, ...[P3.moteur, P3.palier, P3.arbre, P3.accouplement, P3.garniture, P3.roue, P3.corps, P3.aspiration].flatMap((at) => [{at, s: 'sfx/whoosh', v: 0.18}, {at: at + 0.45, s: 'sfx/click', v: 0.2}]),
  {at: P3.run, s: 'soft-whoosh', v: 0.24, dur: 1.2}, {at: P3.risk, s: 'alarme', v: 0.08, dur: 0.9}, {at: P3.carter, s: 'sfx/whoosh', v: 0.22}, {at: P3.carter + 0.5, s: 'sfx/thud', v: 0.3}, {at: P3.green, s: 'validation', v: 0.2},
  {at: P3.stop, s: 'sfx/whoosh', v: 0.2}, {at: P3.stop + 0.5, s: 'sfx/thud', v: 0.28}, {at: P3.up, s: 'sfx/whoosh', v: 0.24}, {at: P3.exp, s: 'sfx/swish', v: 0.24}, {at: P3.back, s: 'sfx/swish', v: 0.24}, {at: P3.endBack - 0.2, s: 'sfx/thud', v: 0.28},
  ...RECO.map(([, at]) => ({at: at - 0.1, s: 'sfx/swish', v: 0.2})), {at: P3.low, s: 'validation', v: 0.2},
  /* santé au travail */
  {at: 108.9, s: 'sfx/swish', v: 0.2}, {at: 109.4, s: 'soft-whoosh', v: 0.18, dur: 1}, ...pops(MODS.map(([, , at]) => at - 0.1)), {at: 118.1, s: 'sfx/swish', v: 0.2}, {at: 118.3, s: 'sfx/pop', v: 0.22},
  /* hygiéniste */
  ...STEPS.map(([, , at]) => ({at: at - 0.1, s: 'sfx/thud', v: 0.24})), {at: 125.9, s: 'sfx/swish', v: 0.2}, {at: 127.7, s: 'sfx/pop', v: 0.2}, {at: 131.1, s: 'sfx/swish', v: 0.2}, ...pops(EXPO.map(([, , at]) => at - 0.1)), ...EXPO.map(([, , at]) => ({at: at + 0.2, s: 'riser', v: 0.1, dur: 0.6})),
  ...LEAK.map((a) => ({at: a, s: 'soft-whoosh', v: 0.15, dur: 1})), ...SLAM.map(([a]) => ({at: a, s: 'deep-hit', v: 0.26})),
];
const OLD_CUES = [...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})), {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3}];

export const MetiersHse: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.94}>
      <SInspecteur /><SAuditeur /><SOfficier /><SSante /><SHygieniste />
    </Cam>
    <S3D />
    <AbsoluteFill style={{zIndex: 25}}><Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.94}>
      {DUELS.map((d) => <DuelScene key={d.n} d={d} />)}
    </Cam></AbsoluteFill>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(15.7), o(19.9)], [o(72.8), o(74.7)]]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} label="DUEL" lite /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-metiers-hse.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: c.v * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
