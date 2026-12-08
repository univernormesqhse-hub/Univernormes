/**
 * Kit « promo parcours iPhone » — composants Remotion autonomes (2D) qui reproduisent les motions de la référence.
 * Copier ce fichier dans video/src/<sujet>/kit.tsx. Aucune dépendance hors remotion + @remotion/fonts.
 * Toutes les durées sont en secondes ; `t` = temps courant de la composition.
 */
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';

/* ───────── polices et palette ───────── */
loadFont({family: 'PPMont', url: staticFile('fonts/Montserrat.woff2'), weight: '100 900'}).catch(() => undefined);
loadFont({family: 'PPSerif', url: staticFile('fonts/Caladea-Italic.ttf'), style: 'italic'}).catch(() => undefined);
export const FONT = 'PPMont, Montserrat, "Helvetica Neue", Arial, sans-serif';
export const SERIF = 'PPSerif, Caladea, Georgia, serif';
export const C = {
  bg: '#F9EBE6', blob: '#F2B4A0', blob2: '#F7CDBE', red: '#E7432B', redDeep: '#D23A26', ink: '#1E120E',
  pillPale: '#FBE0D4', grey: '#8E8480', line: '#EADAD3', white: '#FFFFFF',
};

/* ───────── temps, rythme, interpolations ───────── */
export const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };
/** grille musicale : 120 BPM, la référence coupe sur les temps (0,5 s) et les croches (0,25 s) */
export const BEAT = 0.5;
export const beat = (n: number, offset = 0) => offset + n * BEAT;
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
export const easeIn = Easing.bezier(0.55, 0, 0.9, 0.4);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const ramp = (t: number, a: number, b: number, e: (x: number) => number = easeOut) => (b <= a ? (t >= a ? 1 : 0) : e(cl((t - a) / (b - a))));
/** ressort « pop » : léger dépassement (≈ 1,08) puis stabilisation, comme toutes les apparitions de la référence */
export const pop = (t: number, at: number, fps = 30, damping = 11, stiffness = 190) => (t < at ? 0 : spring({frame: (t - at) * fps, fps, config: {damping, stiffness, mass: 0.8}}));
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

/* ───────── 1. fond pêche à taches floues qui dérivent ───────── */
export const PeachBg: React.FC = () => {
  const t = useT();
  const blobs: [number, number, number, string][] = [[90, 300, 380, C.blob], [1010, 120, 300, C.blob2], [980, 1500, 420, C.blob], [120, 1750, 330, C.blob2]];
  return <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    {blobs.map(([x, y, r, c], i) => <div key={i} style={{position: 'absolute', left: x - r + Math.sin(t * 0.4 + i) * 40, top: y - r + Math.cos(t * 0.35 + i * 2) * 50, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${c}AA 0%, ${c}00 70%)`, filter: 'blur(30px)'}} />)}
  </AbsoluteFill>;
};

/* ───────── 2. iPhone ───────── */
export const PHONE_W = 500, PHONE_H = 1040;
export const Phone: React.FC<{children: React.ReactNode; w?: number; style?: React.CSSProperties; screenBg?: string}> = ({children, w = PHONE_W, style, screenBg = '#fff'}) => {
  const k = w / PHONE_W;
  return <div style={{width: PHONE_W, height: PHONE_H, transform: `scale(${k})`, transformOrigin: '0 0', ...style}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 78, background: '#151515', boxShadow: '0 40px 80px rgba(80,30,20,0.28), 0 8px 18px rgba(0,0,0,0.25), inset 0 0 0 3px #3a3a3a'}} />
    <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 16, borderRadius: 64, overflow: 'hidden', background: screenBg}}>{children}</div>
    <div style={{position: 'absolute', left: PHONE_W / 2 - 78, top: 34, width: 156, height: 44, borderRadius: 22, background: '#000', zIndex: 5}} />
    <div style={{position: 'absolute', right: -6, top: 260, width: 6, height: 110, borderRadius: 3, background: '#2a2a2a'}} />
  </div>;
};
/** position et pose d'un téléphone posé dans la scène (x, y = centre) */
export const PhonePose: React.FC<{x: number; y: number; w?: number; rot?: number; blur?: number; opacity?: number; children: React.ReactNode; screenBg?: string}> = ({x, y, w = PHONE_W, rot = 0, blur = 0, opacity = 1, children, screenBg}) => {
  const k = w / PHONE_W;
  return <div style={{position: 'absolute', left: x - (PHONE_W * k) / 2, top: y - (PHONE_H * k) / 2, width: PHONE_W * k, height: PHONE_H * k, transform: `rotate(${rot}deg)`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined, opacity}}>
    <Phone w={w} screenBg={screenBg}>{children}</Phone>
  </div>;
};

/* ───────── 3. écran de verrouillage + notifications givrées ───────── */
export type Notif = {at: number; app: string; title: string; when?: string; icon: string};
export const LockScreen: React.FC<{src: string; date: string; time: string; notifs: Notif[]; scale?: number}> = ({src, date, time, notifs, scale = 1}) => {
  const t = useT();
  return <AbsoluteFill style={{overflow: 'hidden'}}>
    <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + t * 0.004})`}} />
    <div style={{position: 'absolute', top: 70 * scale, width: '100%', textAlign: 'center', color: '#fff', fontFamily: FONT, textShadow: '0 2px 18px rgba(0,0,0,0.18)'}}>
      <div style={{fontWeight: 600, fontSize: 52 * scale}}>{date}</div>
      <div style={{fontWeight: 700, fontSize: 250 * scale, lineHeight: 1, letterSpacing: -6 * scale}}>{time}</div>
    </div>
    {notifs.map((n, i) => {
      const k = ramp(t, n.at, n.at + 0.35), blur = (1 - k) * 14;
      return <div key={i} style={{position: 'absolute', left: 24 * scale, right: 24 * scale, top: (470 + i * 210) * scale, height: 190 * scale, borderRadius: 44 * scale, background: 'rgba(255,255,255,0.32)', backdropFilter: 'blur(22px) saturate(1.4)', border: '1px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: 26 * scale, padding: `0 ${30 * scale}px`, opacity: k, transform: `translateY(${(1 - k) * -40}px) scale(${0.96 + 0.04 * k})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
        <div style={{width: 96 * scale, height: 96 * scale, borderRadius: 24 * scale, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Img src={staticFile(n.icon)} style={{width: '80%', height: '80%', objectFit: 'contain'}} /></div>
        <div style={{flex: 1, color: '#fff', fontFamily: FONT}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 26 * scale, fontWeight: 600, opacity: 0.85, textTransform: 'uppercase'}}><span>{n.app}</span><span>{n.when ?? 'maintenant'}</span></div>
          <div style={{fontSize: 40 * scale, fontWeight: 600, lineHeight: 1.15, marginTop: 6 * scale}}>{n.title}</div>
        </div>
      </div>;
    })}
  </AbsoluteFill>;
};
/** plein écran → maquette de téléphone : l'écran recule, la coque apparaît, légère rotation (0,5 s) */
export const ZoomToPhone: React.FC<{at: number; dur?: number; children: React.ReactNode; x?: number; y?: number; w?: number; rot?: [number, number]}> = ({at, dur = 0.5, children, x = 540, y = 960, w = 560, rot = [-3, 4]}) => {
  const t = useT();
  const k = ramp(t, at, at + dur), full = 1080 / (PHONE_W - 32) * 1.06;
  const s = lerp(full, w / PHONE_W, k);
  return <div style={{position: 'absolute', left: x - PHONE_W / 2, top: y - PHONE_H / 2, width: PHONE_W, height: PHONE_H, transform: `scale(${s}) rotate(${lerp(rot[0], rot[1], k)}deg)`}}><Phone>{children}</Phone></div>;
};

/* ───────── 4. typographie ───────── */
/** surtitre « — ÉTAPE 1 » rouge, capitales très espacées */
export const Overline: React.FC<{text: string; at: number; color?: string; size?: number; y: number; x?: number; align?: 'center' | 'left'}> = ({text, at, color = C.red, size = 30, y, x = 540, align = 'center'}) => {
  const t = useT(); const k = ramp(t, at, at + 0.35);
  return <div style={{position: 'absolute', left: align === 'center' ? 0 : x, width: align === 'center' ? 1080 : undefined, top: y, textAlign: align, fontFamily: FONT, fontWeight: 700, fontSize: size, letterSpacing: size * 0.32, color, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>— {text}</div>;
};
/** titre lettre par lettre : chaque lettre monte depuis la ligne de base en pivotant, point final rouge qui « pop » */
export const LetterRise: React.FC<{text: string; at: number; size: number; color?: string; dot?: boolean; dotColor?: string; stagger?: number; weight?: number; shadow?: string; spacing?: number}> = ({text, at, size, color = C.ink, dot = false, dotColor = C.red, stagger = 0.055, weight = 800, shadow, spacing = -0.02}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const chars = Array.from(text);
  const dotAt = at + chars.length * stagger + 0.05, dk = pop(t, dotAt, fps, 9, 260);
  return <span style={{display: 'inline-flex', alignItems: 'baseline', fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: `${spacing}em`, lineHeight: 1, textShadow: shadow, whiteSpace: 'pre'}}>
    {chars.map((ch, i) => {
      const a = at + i * stagger, q = pop(t, a, fps, 12, 210);
      return <span key={i} style={{display: 'inline-block', opacity: cl(q * 1.6), transform: `translateY(${(1 - Math.min(1, q)) * 0.55}em) rotate(${(1 - Math.min(1, q)) * 22}deg) scale(${0.55 + 0.45 * q})`, transformOrigin: '50% 100%'}}>{ch}</span>;
    })}
    {dot && <span style={{display: 'inline-block', width: size * 0.2, height: size * 0.2, borderRadius: '50%', background: dotColor, marginLeft: size * 0.04, transform: `scale(${dk})`}} />}
  </span>;
};
/** sortie « mise au point » : flou qui monte, fondu, léger recul vers le haut (0,45 s) — utilisée pour TOUS les titres */
export const BlurExit: React.FC<{at: number; dur?: number; children: React.ReactNode; dy?: number}> = ({at, dur = 0.45, children, dy = -30}) => {
  const t = useT(); const k = ramp(t, at, at + dur, easeIn);
  if (k >= 1) return null;
  return <div style={{position: 'absolute', inset: 0, filter: k > 0.01 ? `blur(${k * 16}px)` : undefined, opacity: 1 - k, transform: `translateY(${k * dy}px) scale(${1 - 0.05 * k})`}}>{children}</div>;
};
/** mot dans une pilule rouge : la pilule s'étire d'abord (scaleX), puis les lettres montent dedans */
export const RedPillWord: React.FC<{text: string; at: number; size: number; padX?: number}> = ({text, at, size, padX = 0.45}) => {
  const t = useT(); const k = ramp(t, at, at + 0.25);
  return <span style={{display: 'inline-block', position: 'relative', fontSize: size, lineHeight: 1, padding: `0.06em ${padX}em 0.12em`}}>
    <span style={{position: 'absolute', inset: 0, borderRadius: 999, background: C.red, transform: `scaleX(${k}) rotate(-2deg)`, transformOrigin: '0 50%', boxShadow: '0 10px 24px rgba(231,67,43,0.25)'}} />
    <span style={{position: 'relative'}}><LetterRise text={text} at={at + 0.12} size={size} color="#fff" /></span>
  </span>;
};

/* ───────── 5. cartes photo éparpillées → aspirées dans un téléphone ───────── */
export type PCard = {src: string; x: number; y: number; w: number; rot: number};
export const PhotoScatter: React.FC<{at: number; cards: PCard[]; converge?: {at: number; x: number; y: number}; stagger?: number}> = ({at, cards, converge, stagger = 0.08}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <>{cards.map((c, i) => {
    const q = pop(t, at + i * stagger, fps, 10, 170);
    const fl = Math.sin(t * 1.6 + i) * 8, fr = Math.sin(t * 1.2 + i * 2) * 1.5;
    const cv = converge ? ramp(t, converge.at + i * 0.03, converge.at + 0.45 + i * 0.03, easeInOut) : 0;
    const x = lerp(c.x, converge?.x ?? c.x, cv), y = lerp(c.y + fl, converge?.y ?? c.y, cv);
    return <div key={i} style={{position: 'absolute', left: x - c.w / 2, top: y - c.w * 0.62, width: c.w, height: c.w * 1.24, borderRadius: 26, border: '9px solid #fff', boxShadow: '0 22px 40px rgba(90,40,30,0.22)', overflow: 'hidden', opacity: cl(q * 2) * (1 - cv * 0.9), transform: `scale(${q * (1 - 0.5 * cv)}) rotate(${c.rot * q + (1 - q) * (i % 2 ? 30 : -30) + fr}deg)`, filter: cv > 0.05 ? `blur(${cv * 6}px)` : undefined, background: '#ddd'}}>
      <Img src={staticFile(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>;
  })}</>;
};
/** entrée de téléphone par le bas avec flou de bougé et rotation */
export const enterPose = (t: number, at: number, dur = 0.5, from: 'bottom' | 'right' = 'bottom', rot: [number, number] = [-12, 5]) => {
  const k = ramp(t, at, at + dur);
  return {dx: from === 'right' ? (1 - k) * 900 : 0, dy: from === 'bottom' ? (1 - k) * 1100 : 0, rot: lerp(rot[0], rot[1], k), blur: (1 - k) * 14};
};
/** sortie de téléphone : il bascule et file (vers le haut-droite ou vers le bas) avec flou */
export const exitPose = (t: number, at: number, dur = 0.4, to: 'up' | 'down' = 'up') => {
  const k = ramp(t, at, at + dur, easeIn);
  return {dx: to === 'up' ? k * 260 : 0, dy: to === 'up' ? k * -1300 : k * 1300, rot: (to === 'up' ? 18 : -10) * k, blur: k * 16, k};
};

/* ───────── 6. écran « reels » : cœur géant, petits cœurs, bulles de commentaires ───────── */
export const ReelsScreen: React.FC<{src: string; heartAt: number; comments: [number, string, string][]; account: string}> = ({src, heartAt, comments, account}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const hk = pop(t, heartAt, fps, 8, 220), hOut = ramp(t, heartAt + 0.9, heartAt + 1.3);
  return <AbsoluteFill>
    <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 + t * 0.01})`}} />
    <div style={{position: 'absolute', top: 70, left: 30, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 30}}>Reels</div>
    {['♥', '💬', '➤'].map((s, i) => <div key={i} style={{position: 'absolute', right: 26, top: 560 + i * 92, color: '#fff', fontSize: 44, textAlign: 'center', fontFamily: FONT}}>{s}</div>)}
    {t >= heartAt && <div style={{position: 'absolute', left: 234 - 110, top: 420 - 100, width: 220, height: 200, transform: `scale(${hk * (1 - 0.3 * hOut)}) translateY(${hOut * -40}px)`, opacity: 1 - hOut}}>
      <svg viewBox="0 0 24 22" width={220} height={200}><path d="M12 21 C 5 15 0 11 0 6 C 0 2.5 2.7 0 6 0 C 8.3 0 10.6 1.3 12 3.3 C 13.4 1.3 15.7 0 18 0 C 21.3 0 24 2.5 24 6 C 24 11 19 15 12 21 Z" fill={C.red} /></svg>
    </div>}
    {t >= heartAt && Array.from({length: 7}).map((_, i) => { const p = cl((t - heartAt - i * 0.08) / 1.4); return p > 0 && p < 1 ? <div key={i} style={{position: 'absolute', right: 40 + rnd(i) * 60, top: 640 - p * 420, color: C.red, fontSize: 30 + rnd(i, 2) * 20, opacity: 1 - p, transform: `translateX(${Math.sin(p * 6 + i) * 18}px)`}}>♥</div> : null; })}
    {comments.map(([ca, who, txt], i) => { const k = pop(t, ca, fps); return <div key={i} style={{position: 'absolute', left: 26, top: 700 + i * 74, display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 30, padding: '8px 18px 8px 8px', transform: `scale(${k})`, transformOrigin: '0 50%', fontFamily: FONT}}><div style={{width: 40, height: 40, borderRadius: 20, background: C.red}} /><div><div style={{fontSize: 16, color: C.grey, fontWeight: 600}}>{who}</div><div style={{fontSize: 22, fontWeight: 700, color: C.ink}}>{txt}</div></div></div>; })}
    <div style={{position: 'absolute', left: 26, bottom: 60, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 22}}>{account} · <span style={{border: '2px solid #fff', borderRadius: 8, padding: '2px 8px'}}>Suivre</span></div>
  </AbsoluteFill>;
};

/* ───────── 7. diapositive « destination » plein cadre ───────── */
export const StoryBars: React.FC<{n: number; idx: number; a: number; b: number}> = ({n, idx, a, b}) => {
  const t = useT();
  return <div style={{position: 'absolute', top: 40, left: 220, right: 220, display: 'flex', gap: 14}}>{Array.from({length: n}).map((_, i) => <div key={i} style={{flex: 1, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.45)', overflow: 'hidden'}}><div style={{height: '100%', background: '#fff', width: `${i < idx ? 100 : i > idx ? 0 : cl((t - a) / (b - a)) * 100}%`}} /></div>)}</div>;
};
export const CoordLine: React.FC<{text: string; at: number}> = ({text, at}) => {
  const t = useT(); const k = ramp(t, at, at + 0.4);
  return <div style={{position: 'absolute', top: 92, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, color: '#fff', fontFamily: FONT, fontWeight: 600, fontSize: 24, letterSpacing: 6, opacity: k}}>
    <span style={{width: 70 * k, height: 2, background: '#fff'}} /><span style={{width: 12, height: 12, borderRadius: 6, background: C.red}} />{text}<span style={{width: 70 * k, height: 2, background: '#fff'}} />
  </div>;
};
export const DestinationSlide: React.FC<{src: string; a: number; b: number; idx: number; n: number; over: string; name: string; sub: string; coords: string}> = ({src, a, b, idx, n, over, name, sub, coords}) => {
  const t = useT(); const {fps} = useVideoConfig();
  if (t < a - 0.01 || t > b + 0.3) return null;
  const inK = ramp(t, a, a + 0.28), outK = ramp(t, b, b + 0.22, easeIn), pk = pop(t, a + 0.75, fps);
  return <AbsoluteFill style={{overflow: 'hidden', opacity: 1 - outK}}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1.12, 1.0, inK) + (t - a) * 0.03 + outK * 0.25})`, filter: `blur(${(1 - inK) * 14 + outK * 18}px) saturate(${lerp(0.4, 1, inK)})`}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
    </div>
    <StoryBars n={n} idx={idx} a={a} b={b} />
    <CoordLine text={coords} at={a + 0.15} />
    <div style={{position: 'absolute', top: 1270, width: '100%', textAlign: 'center', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 26, letterSpacing: 9, opacity: ramp(t, a + 0.25, a + 0.5)}}>{over}</div>
    <div style={{position: 'absolute', top: 1320, width: '100%', textAlign: 'center'}}><LetterRise text={name} at={a + 0.3} size={150} color="#fff" weight={800} stagger={0.06} shadow="0 6px 24px rgba(0,0,0,0.35)" /></div>
    <div style={{position: 'absolute', top: 1520, width: '100%', display: 'flex', justifyContent: 'center'}}><span style={{background: '#fff', borderRadius: 999, padding: '14px 34px', fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.ink, transform: `scale(${pk})`}}>{sub}</span></div>
  </AbsoluteFill>;
};

/* ───────── 8. rideau rouge : monte, couvre l'écran, puis se rétracte en téléphone + pilule de titre ───────── */
export const RedCurtain: React.FC<{at: number; phone: {x: number; y: number; w: number; h: number}; pill: {x: number; y: number; w: number; h: number}; children?: React.ReactNode}> = ({at, phone, pill, children}) => {
  const t = useT();
  if (t < at) return null;
  const up = ramp(t, at, at + 0.25, easeInOut), shrink = ramp(t, at + 0.3, at + 0.75, easeInOut), split = ramp(t, at + 0.55, at + 0.85), reveal = ramp(t, at + 0.75, at + 1.05);
  const full = {x: 0, y: 0, w: 1080, h: 1920};
  const R = {x: lerp(full.x, phone.x, shrink), y: lerp(full.y + (1 - up) * 1920, phone.y, shrink), w: lerp(full.w, phone.w, shrink), h: lerp(full.h, phone.h, shrink)};
  return <>
    {children}
    {reveal < 1 && <div style={{position: 'absolute', left: R.x, top: R.y, width: R.w, height: R.h, borderRadius: lerp(0, 70, shrink), background: C.red, opacity: 1 - reveal, zIndex: 20}} />}
    {split > 0 && <div style={{position: 'absolute', left: lerp(phone.x + phone.w * 0.2, pill.x, split), top: lerp(phone.y - 10, pill.y, split), width: lerp(phone.w * 0.6, pill.w, split), height: lerp(60, pill.h, split), borderRadius: 999, background: C.red, transform: `rotate(${-2 * split}deg)`, zIndex: 19, boxShadow: '0 16px 36px rgba(231,67,43,0.3)'}} />}
  </>;
};

/* ───────── 9. écran de réservation : carrousel, calendrier à plage, prix, bouton ───────── */
export const TapRipple: React.FC<{at: number; x: number; y: number; color?: string}> = ({at, x, y, color = 'rgba(255,255,255,0.75)'}) => {
  const t = useT(); const k = ramp(t, at, at + 0.45);
  if (t < at || k >= 1) return null;
  return <div style={{position: 'absolute', left: x - 70 * k, top: y - 70 * k, width: 140 * k, height: 140 * k, borderRadius: '50%', background: color, opacity: 1 - k, zIndex: 8}} />;
};
export const BookingScreen: React.FC<{brand: string; photos: string[]; photoTimes: number[]; title: string; month: string; start: number; end: number; rangeAt: number; price: string; unit: string; cta: string; tapAt: number; footer: string}> = ({brand, photos, photoTimes, title, month, start, end, rangeAt, price, unit, cta, tapAt, footer}) => {
  const t = useT();
  let pi = 0; photoTimes.forEach((pt, i) => { if (t >= pt) pi = i; });
  const days = Array.from({length: 21}, (_, i) => 9 + i);
  const press = t >= tapAt && t < tapAt + 0.2 ? 0.95 : 1;
  return <AbsoluteFill style={{background: '#fff', fontFamily: FONT}}>
    <div style={{position: 'absolute', top: 72, left: 40, right: 40, height: 40, borderRadius: 20, background: '#F3EEEC', fontSize: 18, color: C.grey, textAlign: 'center', lineHeight: '40px'}}>🔒 {brand.toLowerCase().replace(/\s/g, '')}.com</div>
    <div style={{position: 'absolute', top: 130, left: 40, fontWeight: 800, fontSize: 22, color: C.ink}}>{brand}</div>
    <div style={{position: 'absolute', top: 175, left: 30, right: 30, height: 230, borderRadius: 26, overflow: 'hidden'}}>
      {photos.map((p, i) => <Img key={i} src={staticFile(p)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: i === pi ? 1 : i === pi - 1 ? 1 - ramp(t, photoTimes[pi], photoTimes[pi] + 0.3) : 0}} />)}
      <div style={{position: 'absolute', left: 14, top: 14, background: '#fff', borderRadius: 10, padding: '2px 10px', fontSize: 16, fontWeight: 700}}>★ 4,9</div>
    </div>
    <div style={{position: 'absolute', top: 420, left: 36, right: 36, fontWeight: 800, fontSize: 34, color: C.ink, lineHeight: 1.1}}>{title}<span style={{color: C.red}}>.</span></div>
    <div style={{position: 'absolute', top: 520, left: 30, right: 30, borderRadius: 20, border: `2px solid ${C.line}`, padding: '12px 14px'}}>
      <div style={{textAlign: 'center', fontWeight: 700, fontSize: 20, color: C.ink, marginBottom: 8}}>{month}</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 8, textAlign: 'center', fontSize: 19, fontWeight: 600, color: C.ink}}>
        {days.map((d) => { const n = d - start, on = d >= start && d <= end && t >= rangeAt + Math.max(0, n) * 0.07; const edge = d === start || d === end;
          return <div key={d} style={{height: 40, lineHeight: '40px', borderRadius: edge ? 20 : 0, background: on ? (edge ? C.red : C.pillPale) : 'transparent', color: on && edge ? '#fff' : C.ink}}>{d}</div>; })}
      </div>
    </div>
    <div style={{position: 'absolute', top: 840, left: 36, fontWeight: 800, fontSize: 46, color: C.ink}}>{price} <span style={{fontSize: 20, color: C.grey, fontWeight: 600}}>{unit}</span></div>
    <div style={{position: 'absolute', top: 905, left: 36, right: 36, height: 66, borderRadius: 33, background: C.red, color: '#fff', fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${press})`}}>{cta} →</div>
    <TapRipple at={tapAt} x={234} y={938} />
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 50, background: '#151515', color: '#fff', fontSize: 16, letterSpacing: 2, textAlign: 'center', lineHeight: '50px'}}>{footer}</div>
  </AbsoluteFill>;
};

/* ───────── 10. confirmation : le rond rouge jaillit du bouton, devient pastille cochée ───────── */
export const ConfirmScreen: React.FC<{at: number; title: string; rows: [string, string][]; accentRow?: number}> = ({at, title, rows, accentRow}) => {
  const t = useT(); const {fps} = useVideoConfig();
  if (t < at) return null;
  const grow = ramp(t, at, at + 0.2), fly = ramp(t, at + 0.15, at + 0.45, easeInOut), check = ramp(t, at + 0.45, at + 0.7);
  const cx = lerp(234, 110, fly), cy = lerp(938, 210, fly), r = lerp(lerp(0, 60, grow), 48, fly);
  return <AbsoluteFill style={{background: '#fff', fontFamily: FONT, opacity: ramp(t, at, at + 0.15)}}>
    <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width={60} height={60} viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - check} /></svg>
    </div>
    <div style={{position: 'absolute', top: 290, left: 0, right: 0, textAlign: 'center', fontWeight: 800, fontSize: 38, color: C.ink, lineHeight: 1.1, transform: `scale(${pop(t, at + 0.35, fps)})`}}>{title}</div>
    <div style={{position: 'absolute', top: 410, left: 40, right: 40, borderRadius: 18, border: `2px solid ${C.line}`, padding: '10px 18px'}}>
      {rows.map(([k, v], i) => { const kk = ramp(t, at + 0.5 + i * 0.07, at + 0.75 + i * 0.07); return <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, padding: '6px 0', opacity: kk, transform: `translateY(${(1 - kk) * 12}px)`}}><span style={{color: C.grey}}>{k}</span><span style={{fontWeight: 700, color: i === accentRow ? C.red : C.ink}}>{v}</span></div>; })}
    </div>
  </AbsoluteFill>;
};

/* ───────── 11. tampon géant qui claque, secousse, éclaboussures, puis se pose en filigrane ───────── */
export const StampSlam: React.FC<{at: number; text: string; x: number; y: number; settle?: {x: number; y: number; s: number}; size?: number}> = ({at, text, x, y, settle, size = 170}) => {
  const t = useT();
  if (t < at) return null;
  const hit = ramp(t, at, at + 0.12, easeIn), st = ramp(t, at + 0.35, at + 0.9, easeInOut), fade = ramp(t, at + 1.0, at + 1.6);
  const s = lerp(3.2, 1, hit), X = settle ? lerp(x, settle.x, st) : x, Y = settle ? lerp(y, settle.y, st) : y, S = settle ? lerp(1, settle.s, st) : 1;
  return <>
    <div style={{position: 'absolute', left: X, top: Y, transform: `translate(-50%, -50%) rotate(-12deg) scale(${s * S})`, opacity: hit * (1 - fade * 0.7), border: `${size * 0.07}px solid ${C.red}`, borderRadius: size * 0.12, padding: `${size * 0.02}px ${size * 0.14}px`, color: C.red, fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: size * 0.02, whiteSpace: 'nowrap', background: 'rgba(255,255,255,0.15)', zIndex: 30, mixBlendMode: 'multiply'}}>{text}</div>
    {hit >= 1 && Array.from({length: 26}).map((_, i) => { const p = cl((t - at - 0.12) / 0.6), a = rnd(i) * Math.PI * 2, d = 120 + rnd(i, 2) * 260; return p < 1 ? <div key={i} style={{position: 'absolute', left: x + Math.cos(a) * d * p, top: y + Math.sin(a) * d * p, width: 8 + rnd(i, 3) * 12, height: 8 + rnd(i, 3) * 12, borderRadius: '50%', background: C.red, opacity: 1 - p, zIndex: 29}} /> : null; })}
  </>;
};
/** secousse d'écran à appliquer à un conteneur au moment de l'impact */
export const shake = (t: number, at: number, amp = 10, dur = 0.18) => (t >= at && t < at + dur ? Math.sin((t - at) * 90) * amp * (1 - (t - at) / dur) : 0);

/* ───────── 12. confettis (rectangles rouges, noirs, pêche) ───────── */
export const Confetti: React.FC<{at: number; n?: number; until?: number; area?: {x: number; y: number; w: number; h: number}}> = ({at, n = 60, until = 99, area = {x: 0, y: 0, w: 1080, h: 1920}}) => {
  const t = useT();
  if (t < at || t > until) return null;
  const cols = [C.red, C.ink, C.blob, C.redDeep];
  return <>{Array.from({length: n}).map((_, i) => { const life = 2.4 + rnd(i) * 1.5, p = ((t - at) / life + rnd(i, 5)) % 1; const x = area.x + rnd(i, 2) * area.w + Math.sin(p * 8 + i) * 30, y = area.y + p * area.h;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: 7 + rnd(i, 3) * 8, height: 4 + rnd(i, 4) * 5, background: cols[i % 4], transform: `rotate(${p * 720 * (i % 2 ? 1 : -1)}deg)`, opacity: Math.sin(p * Math.PI)}} />; })}</>;
};

/* ───────── 13. liste de contrôle « ton voyage » : coches qui tombent, barre, bouton final ───────── */
export const Checklist: React.FC<{at: number; over: string; title: string; items: {at: number; label: string; sub: string; icon: string}[]; cta: {at: number; text: string}}> = ({at, over, title, items, cta}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const done = items.filter((it) => t >= it.at).length;
  return <AbsoluteFill style={{background: '#fff', fontFamily: FONT, opacity: ramp(t, at, at + 0.2)}}>
    <div style={{position: 'absolute', top: 110, left: 30, fontSize: 16, letterSpacing: 4, fontWeight: 700, color: C.grey}}>{over}</div>
    <div style={{position: 'absolute', top: 134, left: 30, fontSize: 40, fontWeight: 800, color: C.ink}}>{title}<span style={{color: C.red}}>.</span></div>
    {items.map((it, i) => { const k = t >= it.at ? pop(t, it.at, fps, 9, 240) : 0;
      return <div key={i} style={{position: 'absolute', top: 210 + i * 104, left: 24, right: 24, height: 90, borderRadius: 18, background: '#fff', boxShadow: '0 6px 18px rgba(80,40,30,0.08)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px'}}>
        <span style={{fontSize: 34}}>{it.icon}</span>
        <div style={{flex: 1}}><div style={{fontWeight: 800, fontSize: 24, color: C.ink}}>{it.label}</div><div style={{fontSize: 16, color: C.grey}}>{it.sub}</div></div>
        <div style={{width: 42, height: 42, borderRadius: 21, border: `3px solid ${k > 0 ? C.red : '#D9CFCB'}`, background: k > 0 ? C.red : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k > 0 ? k : 1})`}}>{k > 0 && <svg width={26} height={26} viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" /></svg>}</div>
      </div>; })}
    <div style={{position: 'absolute', top: 210 + items.length * 104 + 10, left: 30, right: 30, height: 10, borderRadius: 5, background: '#F1E6E2'}}><div style={{height: '100%', borderRadius: 5, background: C.red, width: `${(done / items.length) * 100}%`, transition: 'none'}} /></div>
    {t >= cta.at && <div style={{position: 'absolute', top: 210 + items.length * 104 + 50, left: 60, right: 60, height: 62, borderRadius: 31, background: C.red, color: '#fff', fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(t, cta.at, fps)})`}}>{cta.text}</div>}
  </AbsoluteFill>;
};

/* ───────── 14. carte d'embarquement (ou tout « billet ») avec QR scanné ───────── */
export const BoardingPass: React.FC<{x: number; y: number; w?: number; brand: string; kind: string; code: string; from: string; to: string; fromCity: string; toCity: string; fields: [string, string][]; scanAt: number; scanLabel: string}> = ({x, y, w = 900, brand, kind, code, from, to, fromCity, toCity, fields, scanAt, scanLabel}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const sc = ramp(t, scanAt, scanAt + 0.5, easeInOut), ck = pop(t, scanAt + 0.5, fps, 9, 240);
  const k = w / 900;
  return <div style={{position: 'absolute', left: x - w / 2, top: y - 250 * k, width: 900, height: 500, transform: `scale(${k})`, transformOrigin: '0 0', fontFamily: FONT}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: '#fff', boxShadow: '0 30px 60px rgba(90,40,30,0.18)', overflow: 'hidden'}}>
      <div style={{height: 82, background: C.red, color: '#fff', display: 'flex', alignItems: 'center', gap: 24, padding: '0 34px', whiteSpace: 'nowrap'}}><span style={{fontWeight: 900, fontSize: 34, letterSpacing: 3}}>{brand}</span><span style={{flex: 1, fontWeight: 700, fontSize: 16, letterSpacing: 4, opacity: 0.9}}>{kind}</span><span style={{fontWeight: 900, fontSize: 30}}>{code}</span></div>
      <div style={{position: 'absolute', top: 120, left: 34, display: 'flex', alignItems: 'center', gap: 14, fontWeight: 900, fontSize: 92, color: C.ink, letterSpacing: -2}}>{from}<span style={{color: C.red, fontSize: 70}}>✈</span>{to}</div>
      <div style={{position: 'absolute', top: 232, left: 38, right: 300, display: 'flex', justifyContent: 'space-between', fontSize: 20, color: C.grey}}><span>{fromCity}</span><span>{toCity}</span></div>
      <div style={{position: 'absolute', top: 300, left: 38, display: 'flex', gap: 46}}>{fields.map(([l, v], i) => <div key={i}><div style={{fontSize: 16, letterSpacing: 3, color: C.grey, fontWeight: 700}}>{l}</div><div style={{fontSize: 38, fontWeight: 900, color: i === fields.length - 1 ? C.red : C.ink}}>{v}</div></div>)}</div>
      <div style={{position: 'absolute', top: 82, bottom: 0, left: 640, borderLeft: '4px dashed #EADAD3'}} />
      <div style={{position: 'absolute', top: 120, left: 680, width: 180, height: 180}}>
        <svg width={180} height={180} viewBox="0 0 21 21">{Array.from({length: 21 * 21}).map((_, i) => { const cx = i % 21, cy = Math.floor(i / 21); const finder = (cx < 7 && cy < 7) || (cx > 13 && cy < 7) || (cx < 7 && cy > 13); const on = finder ? (cx % 6 === 0 || cy % 6 === 0 || (cx % 7 > 1 && cx % 7 < 5 && cy % 7 > 1 && cy % 7 < 5) || cx === 20 || cx === 14 || cy === 14 || cy === 20) : rnd(i, 9) > 0.5; return on ? <rect key={i} x={cx} y={cy} width={1} height={1} fill={C.ink} /> : null; })}</svg>
        {sc > 0 && sc < 1 && <div style={{position: 'absolute', left: -8, right: -8, top: sc * 180 - 3, height: 6, background: C.red, boxShadow: `0 0 14px ${C.red}`}} />}
        {ck > 0 && <div style={{position: 'absolute', right: -14, bottom: -14, width: 70, height: 70, borderRadius: 35, background: C.red, border: '5px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ck})`}}><svg width={40} height={40} viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
      </div>
      <div style={{position: 'absolute', top: 330, left: 680, width: 180, textAlign: 'center', fontSize: 16, letterSpacing: 3, fontWeight: 700, color: C.grey, opacity: ck}}>{scanLabel}</div>
    </div>
  </div>;
};

/* ───────── 15. trajet en pointillés tracé, avion dans une pastille qui suit la courbe ───────── */
export const FlightPath: React.FC<{at: number; dur?: number; p0: [number, number]; p1: [number, number]; c0: [number, number]; c1: [number, number]; l0: string; l1: string}> = ({at, dur = 1.0, p0, p1, c0, c1, l0, l1}) => {
  const t = useT();
  if (t < at) return null;
  const k = ramp(t, at, at + dur, easeInOut);
  const B = (u: number): [number, number] => { const m = 1 - u; return [m * m * m * p0[0] + 3 * m * m * u * c0[0] + 3 * m * u * u * c1[0] + u * u * u * p1[0], m * m * m * p0[1] + 3 * m * m * u * c0[1] + 3 * m * u * u * c1[1] + u * u * u * p1[1]]; };
  const N = 46, pts = Array.from({length: N}, (_, i) => B(i / (N - 1)));
  const [px, py] = B(k), [qx, qy] = B(Math.min(1, k + 0.01)), ang = Math.atan2(qy - py, qx - px) * 180 / Math.PI;
  const lab = (s: string, x: number, y: number) => <div style={{position: 'absolute', left: x - 60, top: y, width: 120, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: C.red}}>{s}</div>;
  return <>
    {pts.map(([x, y], i) => i / (N - 1) <= k ? <div key={i} style={{position: 'absolute', left: x - 4, top: y - 4, width: 8, height: 8, borderRadius: 4, background: C.red, opacity: 0.85}} /> : null)}
    <div style={{position: 'absolute', left: p0[0] - 13, top: p0[1] - 13, width: 26, height: 26, borderRadius: 13, background: C.red}} />{lab(l0, p0[0], p0[1] + 26)}
    <div style={{position: 'absolute', left: p1[0] - 13, top: p1[1] - 13, width: 26, height: 26, borderRadius: 13, background: C.red}} />{lab(l1, p1[0] - 120, p1[1] - 60)}
    <div style={{position: 'absolute', left: px - 38, top: py - 38, width: 76, height: 76, borderRadius: 38, background: '#fff', boxShadow: '0 8px 20px rgba(90,40,30,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.red, fontSize: 40, transform: `rotate(${ang + 45}deg)`}}>✈</div>
  </>;
};

/* ───────── 16. profil réseau social : bouton « Suivre » tapé, cœurs qui montent ───────── */
export const ProfileScreen: React.FC<{handle: string; logo: string; name: string; bio: string[]; stats: [string, string][]; highlights: [string, string][]; grid: string[]; followAt: number}> = ({handle, logo, name, bio, stats, highlights, grid, followAt}) => {
  const t = useT();
  const followed = t >= followAt + 0.15;
  return <AbsoluteFill style={{background: '#fff', fontFamily: FONT}}>
    <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 22, color: C.ink}}>{handle} ⌄</div>
    <div style={{position: 'absolute', top: 130, left: 30, width: 120, height: 120, borderRadius: 60, border: `4px solid ${C.red}`, background: '#fff', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile(logo)} style={{width: '86%', height: '86%', objectFit: 'contain'}} /></div>
    <div style={{position: 'absolute', top: 160, left: 180, display: 'flex', gap: 40}}>{stats.map(([v, l], i) => <div key={i} style={{textAlign: 'center'}}><div style={{fontWeight: 800, fontSize: 28, color: C.ink}}>{v}</div><div style={{fontSize: 16, color: C.grey}}>{l}</div></div>)}</div>
    <div style={{position: 'absolute', top: 270, left: 30, right: 30, fontSize: 18, color: C.ink, lineHeight: 1.35}}><div style={{fontWeight: 800}}>{name}</div>{bio.map((b, i) => <div key={i} style={{color: i === bio.length - 1 ? '#3B6FD6' : C.ink}}>{b}</div>)}</div>
    <div style={{position: 'absolute', top: 400, left: 30, display: 'flex', gap: 12}}>
      <div style={{width: 190, height: 50, borderRadius: 12, background: followed ? '#F1ECEA' : C.red, color: followed ? C.ink : '#fff', fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= followAt && t < followAt + 0.15 ? 0.94 : 1})`}}>{followed ? 'Suivi(e) ✓' : 'Suivre'}</div>
      <div style={{width: 160, height: 50, borderRadius: 12, background: '#F1ECEA', fontWeight: 700, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.ink}}>Message</div>
    </div>
    <TapRipple at={followAt} x={125} y={425} color="rgba(0,0,0,0.25)" />
    <div style={{position: 'absolute', top: 475, left: 30, display: 'flex', gap: 26}}>{highlights.map(([src, l], i) => <div key={i} style={{textAlign: 'center'}}><div style={{width: 76, height: 76, borderRadius: 38, border: '3px solid #E5DDD9', overflow: 'hidden'}}><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div><div style={{fontSize: 14, color: C.ink, marginTop: 4}}>{l}</div></div>)}</div>
    <div style={{position: 'absolute', top: 600, left: 0, right: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3}}>{grid.map((g, i) => <div key={i} style={{height: 150, overflow: 'hidden'}}><Img src={staticFile(g)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>)}</div>
    {followed && Array.from({length: 8}).map((_, i) => { const p = cl((t - followAt - 0.2 - i * 0.07) / 1.2); return p > 0 && p < 1 ? <div key={i} style={{position: 'absolute', left: 60 + rnd(i) * 340, top: 900 - p * 380, fontSize: 30 + rnd(i, 2) * 26, color: C.red, opacity: 1 - p}}>♥</div> : null; })}
  </AbsoluteFill>;
};

/* ───────── 17. fin de marque : cercle tracé avec point de tête, logo, nom, devise, pilules, contacts ───────── */
export const LogoEnd: React.FC<{at: number; logo: string; name: string[]; over: string; tagline: string; pills: string[]; contacts: string[]}> = ({at, logo, name, over, tagline, pills, contacts}) => {
  const t = useT(); const {fps} = useVideoConfig();
  if (t < at) return null;
  const R = 230, cx = 540, cy = 640, draw = ramp(t, at, at + 0.75, easeInOut);
  const head = -Math.PI / 2 + (draw < 1 ? draw : 1 + (t - at - 0.75) / 4) * Math.PI * 2;
  const lk = pop(t, at + 0.8, fps, 10, 180);
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={cx} cy={cy} r={R} fill={lk > 0 ? '#fff' : 'none'} fillOpacity={cl(lk)} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.red} strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
      <circle cx={cx + Math.cos(head) * R} cy={cy + Math.sin(head) * R} r={14} fill={C.red} />
    </svg>
    <div style={{position: 'absolute', left: cx - R * 0.8, top: cy - R * 0.8, width: R * 1.6, height: R * 1.6, transform: `scale(${lk})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile(logo)} style={{width: '100%', height: '100%', objectFit: 'contain'}} /></div>
    <div style={{position: 'absolute', top: 920, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 52, letterSpacing: 4, lineHeight: 1.2, color: C.ink}}>{name.map((l, i) => { const k = ramp(t, at + 1.05 + i * 0.1, at + 1.4 + i * 0.1); return <div key={i} style={{opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>{l}</div>; })}</div>
    <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, letterSpacing: 10, color: C.red, opacity: ramp(t, at + 1.35, at + 1.7)}}>{over}</div>
    <div style={{position: 'absolute', top: 1170, width: '100%', textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, color: C.ink, opacity: ramp(t, at + 1.55, at + 1.9)}}>{tagline}</div>
    <div style={{position: 'absolute', top: 1260, width: '100%', display: 'flex', justifyContent: 'center', gap: 18}}>{pills.map((p, i) => <span key={i} style={{background: C.red, color: '#fff', borderRadius: 999, padding: '10px 26px', fontFamily: FONT, fontWeight: 700, fontSize: 32, transform: `scale(${pop(t, at + 1.75 + i * 0.1, fps)}) rotate(${i % 2 ? 2 : -2}deg)`}}>{p}</span>)}</div>
    {contacts.map((c, i) => <div key={i} style={{position: 'absolute', top: 1380 + i * 54, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: i ? 500 : 700, fontSize: i ? 26 : 34, color: C.ink, opacity: ramp(t, at + 2.05 + i * 0.1, at + 2.35 + i * 0.1)}}>{c}</div>)}
  </>;
};

/* ───────── 18. boucle : fondu enchaîné de la fin vers la première image ───────── */
export const LoopFade: React.FC<{at: number; dur?: number; children: React.ReactNode}> = ({at, dur = 0.75, children}) => {
  const t = useT(); const k = ramp(t, at, at + dur, easeInOut);
  if (k <= 0) return null;
  return <AbsoluteFill style={{opacity: k}}>{children}</AbsoluteFill>;
};
