/**
 * Kit 3 « promo parcours iPhone » — effets tirés du catalogue des 100 motions iPhone (une famille par catégorie) :
 * entrées (chute avec rebond, Face ID), gestes (interrupteurs, curseur de risque, clavier), notifications (toast, alerte critique,
 * badge), parcours (éventail d'écrans), transitions (balayage diagonal aux couleurs de la marque, masque circulaire),
 * profondeur (icônes qui jaillissent de l'écran, reflet), données (anneaux d'activité, jauge de score),
 * appel à l'action (bouton pressé, slogan au feutre). Même grammaire que kit.tsx : ressorts courts, sorties nettes, 2D.
 * Les composants « écran » se posent dans <Phone> (zone utile 468 × 1008).
 */
import React from 'react';
import {Img, staticFile, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {C, FONT, cl, easeIn, easeInOut, easeOut, lerp, pop, ramp, useT} from './kit';

loadFont({family: 'PPMarker', url: staticFile('fonts/PatrickHand.woff2')}).catch(() => undefined);
export const MARKER = 'PPMarker, "Patrick Hand", cursive';
const SW = 468, SH = 1008;
const Check: React.FC<{s?: number; c?: string; k?: number; w?: number}> = ({s = 30, c = '#fff', k = 1, w = 3.4}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} /></svg>;

/* ───────── ENTRÉES — 1. chute avec rebond : le téléphone tombe du haut et rebondit deux fois ───────── */
export const dropPose = (t: number, at: number, h = 1500) => {
  if (t < at) return {dy: -h, rot: -6};
  const u = t - at;
  // chute 0,42 s puis rebonds amortis (hauteurs 140 px et 45 px)
  const segs: [number, number][] = [[0.42, h], [0.3, 140], [0.2, 45]];
  let acc = 0;
  for (let i = 0; i < segs.length; i++) {
    const [d, hh] = segs[i];
    if (u < acc + d) {
      const k = (u - acc) / d;
      if (i === 0) return {dy: -h * (1 - k * k), rot: -6 * (1 - k)};
      return {dy: -hh * 4 * k * (1 - k), rot: (i === 1 ? 2.5 : -1) * Math.sin(k * Math.PI)};
    }
    acc += d;
  }
  return {dy: 0, rot: 0};
};

/* ───────── ENTRÉES — 7. Face ID : cadre qui se dessine, se coche, cadenas qui s'ouvre, l'accueil monte ───────── */
export const FaceIdUnlock: React.FC<{at: number; ok: number; open: number; title: string; sub: string; children?: React.ReactNode}> = ({at, ok, open, title, sub, children}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const draw = ramp(t, at, at + 0.7, easeInOut), okK = ramp(t, ok, ok + 0.35), up = ramp(t, open, open + 0.55, easeInOut);
  const scan = t >= at + 0.7 && t < ok ? (Math.sin((t - at) * 7) + 1) / 2 : 0;
  const c = t >= ok ? '#22C55E' : '#fff';
  const corner = (r: number) => <path d={`M0 ${40} L0 ${12} Q0 0 ${12} 0 L${40} 0`} transform={`rotate(${r} 80 80)`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />;
  return <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#0B1E3F,#1F5BD8 70%,#14A35A)', fontFamily: FONT, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${-up * SH}px)`}}>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', color: '#fff'}}>
        <svg width={34} height={40} viewBox="0 0 34 40" style={{transform: `translateY(${-okK * 6}px)`}}><path d={okK > 0.5 ? 'M8 18 V11 a9 9 0 0 1 17 -3' : 'M8 18 V11 a9 9 0 0 1 18 0 V18'} fill="none" stroke="#fff" strokeWidth={4} /><rect x={3} y={18} width={28} height={20} rx={5} fill="#fff" /></svg>
        <div style={{fontSize: 30, fontWeight: 700, marginTop: 10, opacity: 0.85}}>{sub}</div>
        <div style={{fontSize: 76, fontWeight: 900, letterSpacing: -2, lineHeight: 1}}>{title}</div>
      </div>
      <svg width={160} height={160} style={{position: 'absolute', left: SW / 2 - 80, top: 470}}>
        {[0, 90, 180, 270].map((r) => <g key={r}>{corner(r)}</g>)}
        {t < ok ? <g opacity={cl(draw * 2 - 1)} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none"><path d="M60 64 v10" /><path d="M100 64 v10" /><path d="M80 66 v24 h-6" /><path d={`M62 ${108} Q80 ${120 + scan * 6} 98 108`} /></g>
          : <g transform={`translate(40 40) scale(${pop(t, ok, fps, 9, 220)})`} style={{transformOrigin: '40px 40px'}}><circle cx={40} cy={40} r={40} fill="#22C55E" /><g transform="translate(12 12)"><Check s={56} k={okK} /></g></g>}
      </svg>
      <div style={{position: 'absolute', top: 660, width: '100%', textAlign: 'center', color: '#fff', fontSize: 26, fontWeight: 700, opacity: 0.8}}>{t < ok ? 'Face ID' : 'Déverrouillé'}</div>
      <div style={{position: 'absolute', bottom: 26, left: SW / 2 - 70, width: 140, height: 8, borderRadius: 4, background: '#fff', opacity: 0.85}} />
    </div>
    {children && t >= open && <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - up) * SH}px)`}}>{children}</div>}
  </div>;
};

/* écran d'accueil simple : grille d'icônes (emoji) + dock ; `hl` met une icône en avant */
export const HomeScreen: React.FC<{apps: [string, string, string][]; hl?: number; hlAt?: number}> = ({apps, hl = -1, hlAt = 0}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg,#E8F0FF,#FFF7E8)', fontFamily: FONT}}>
    <div style={{position: 'absolute', top: 110, left: 30, right: 30, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', rowGap: 34}}>
      {apps.map(([e, l, c], i) => {
        const s = i === hl && t >= hlAt ? 1 + 0.12 * pop(t, hlAt, fps, 8, 200) : 1;
        return <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, transform: `scale(${s})`}}>
          <div style={{width: 86, height: 86, borderRadius: 22, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, boxShadow: '0 6px 14px rgba(0,0,0,0.12)'}}>{e}</div>
          <div style={{fontSize: 17, fontWeight: 700, color: '#1E293B', whiteSpace: 'nowrap'}}>{l}</div>
        </div>;
      })}
    </div>
  </div>;
};

/* ───────── GESTES — 13/14. doigt fantôme : se pose, s'enfonce, remonte, avec ondes ───────── */
export const GhostTap: React.FC<{at: number; x: number; y: number; r?: number; c?: string}> = ({at, x, y, r = 34, c = 'rgba(30,41,59,0.35)'}) => {
  const t = useT();
  if (t < at - 0.25 || t > at + 0.7) return null;
  const inK = ramp(t, at - 0.25, at), press = t >= at && t < at + 0.18 ? 0.82 : 1, outK = ramp(t, at + 0.35, at + 0.7);
  const rip = ramp(t, at, at + 0.55);
  return <>
    {t >= at && [0, 1].map((i) => { const k = cl(rip - i * 0.25); return k > 0 && k < 1 ? <div key={i} style={{position: 'absolute', left: x - r * (1 + 2 * k), top: y - r * (1 + 2 * k), width: r * 2 * (1 + 2 * k), height: r * 2 * (1 + 2 * k), borderRadius: '50%', border: `3px solid ${c}`, opacity: 1 - k, zIndex: 30}} /> : null; })}
    <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: c, opacity: inK * (1 - outK), transform: `scale(${press})`, zIndex: 30, boxShadow: '0 0 0 4px rgba(255,255,255,0.6)'}} />
  </>;
};

/* ───────── GESTES — 21. interrupteurs : chaque ligne bascule du gris au vert avec un petit retour haptique ───────── */
export const ToggleList: React.FC<{over: string; title: string; items: {at: number; label: string; sub: string; icon: React.ReactNode; c: string}[]}> = ({over, title, items}) => {
  const t = useT();
  return <div style={{position: 'absolute', inset: 0, background: '#F2F4F8', fontFamily: FONT, padding: '110px 26px 0'}}>
    <div style={{fontSize: 20, fontWeight: 800, letterSpacing: 3, color: '#64748B'}}>{over}</div>
    <div style={{fontSize: 46, fontWeight: 900, color: '#0F172A', marginBottom: 26, lineHeight: 1.05}}>{title}</div>
    <div style={{background: '#fff', borderRadius: 28, overflow: 'hidden', boxShadow: '0 8px 24px rgba(15,23,42,0.08)'}}>
      {items.map((it, i) => {
        const k = ramp(t, it.at, it.at + 0.28, easeInOut), hap = t >= it.at && t < it.at + 0.2 ? Math.sin((t - it.at) * 120) * 3 : 0;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 20px', borderTop: i ? '1px solid #E2E8F0' : undefined}}>
          <div style={{width: 64, height: 64, borderRadius: 16, background: it.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, color: '#fff', fontWeight: 900, flexShrink: 0}}>{it.icon}</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 26, fontWeight: 800, color: '#0F172A', lineHeight: 1.1}}>{it.label}</div><div style={{fontSize: 18, fontWeight: 600, color: '#64748B', lineHeight: 1.2}}>{it.sub}</div></div>
          <div style={{width: 92, height: 54, borderRadius: 27, background: `rgb(${lerp(203, 34, k)},${lerp(213, 197, k)},${lerp(225, 94, k)})`, position: 'relative', flexShrink: 0, transform: `translateX(${hap}px)`}}>
            <div style={{position: 'absolute', top: 4, left: 4 + 38 * k, width: 46, height: 46, borderRadius: 23, background: '#fff', boxShadow: '0 3px 8px rgba(0,0,0,0.25)'}} />
          </div>
        </div>;
      })}
    </div>
  </div>;
};

/* ───────── GESTES — 23. curseur glissé : un niveau de risque passe du rouge au vert sous le doigt ───────── */
export const RiskSlider: React.FC<{at: number; a: number; b: number; title: string; from: string; to: string; caption?: string}> = ({at, a, b, title, from, to, caption}) => {
  const t = useT();
  const k = ramp(t, a, b, easeInOut), x0 = 40, x1 = SW - 40, x = lerp(x1, x0, k);
  const col = `rgb(${lerp(231, 34, k)},${lerp(67, 197, k)},${lerp(43, 94, k)})`;
  return <div style={{position: 'absolute', inset: 0, background: '#fff', fontFamily: FONT, opacity: ramp(t, at, at + 0.3)}}>
    <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 40, fontWeight: 900, color: '#0F172A', padding: '0 20px', lineHeight: 1.1}}>{title}</div>
    <div style={{position: 'absolute', top: 300, left: SW / 2 - 130, width: 260, height: 260, borderRadius: 130, background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 120, fontWeight: 900, boxShadow: `0 20px 40px ${col}66`}}>{k > 0.5 ? '✓' : '!'}</div>
    <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontSize: 46, fontWeight: 900, color: col}}>{k > 0.5 ? to : from}</div>
    <div style={{position: 'absolute', top: 720, left: x0, width: x1 - x0, height: 18, borderRadius: 9, background: 'linear-gradient(90deg,#22C55E,#F59E0B,#E7432B)'}} />
    <div style={{position: 'absolute', top: 700, left: x - 29, width: 58, height: 58, borderRadius: 29, background: '#fff', border: `6px solid ${col}`, boxShadow: '0 6px 14px rgba(0,0,0,0.25)'}} />
    {t >= a - 0.2 && t <= b + 0.4 && <div style={{position: 'absolute', top: 694, left: x - 35, width: 70, height: 70, borderRadius: 35, background: 'rgba(30,41,59,0.28)', opacity: 1 - ramp(t, b, b + 0.4)}} />}
    {caption && <div style={{position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontSize: 22, fontWeight: 700, color: '#64748B', padding: '0 30px'}}>{caption}</div>}
  </div>;
};

/* ───────── GESTES — 24. saisie au clavier : le clavier iOS monte, le texte se tape avec un curseur ───────── */
export const KeyboardType: React.FC<{at: number; text: string; end: number; over: string; send?: number}> = ({at, text, end, over, send}) => {
  const t = useT();
  const up = ramp(t, at, at + 0.4, easeOut), n = Math.round(text.length * ramp(t, at + 0.4, end, (x) => x));
  const cur = Math.floor(t * 2.4) % 2 === 0;
  const rows = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'];
  const last = text[n - 1]?.toUpperCase() ?? '';
  const sent = send !== undefined && t >= send;
  return <div style={{position: 'absolute', inset: 0, background: '#F8FAFC', fontFamily: FONT}}>
    <div style={{position: 'absolute', top: 110, left: 24, right: 24, fontSize: 20, fontWeight: 800, letterSpacing: 3, color: '#64748B'}}>{over}</div>
    <div style={{position: 'absolute', top: 160, left: 24, right: 24, minHeight: 200, borderRadius: 26, background: sent ? '#1F5BD8' : '#fff', color: sent ? '#fff' : '#0F172A', padding: 24, fontSize: 36, fontWeight: 800, lineHeight: 1.2, boxShadow: '0 8px 20px rgba(15,23,42,0.08)', transform: `translateY(${sent ? -ramp(t, send!, send! + 0.35) * 20 : 0}px)`}}>
      {text.slice(0, n)}{!sent && <span style={{opacity: cur ? 1 : 0, color: '#1F5BD8'}}>|</span>}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: '#D1D5DB', transform: `translateY(${(1 - up) * 400 + (sent ? ramp(t, send!, send! + 0.4) * 400 : 0)}px)`, padding: '20px 6px'}}>
      {rows.map((r, ri) => <div key={ri} style={{display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 12}}>
        {r.split('').map((ch) => <div key={ch} style={{width: 39, height: 60, borderRadius: 8, background: ch === last && t < end + 0.1 ? '#94A3B8' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 600, color: '#111', boxShadow: '0 1px 0 #888'}}>{ch}</div>)}
      </div>)}
      <div style={{display: 'flex', justifyContent: 'center', gap: 6}}><div style={{width: 300, height: 60, borderRadius: 8, background: '#fff'}} /><div style={{width: 110, height: 60, borderRadius: 8, background: '#1F5BD8', color: '#fff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>Envoyer</div></div>
    </div>
  </div>;
};

/* ───────── NOTIFICATIONS — 31/32. toast de succès (vert, glisse du haut) ou alerte critique (rouge, vibre) ───────── */
export const Toast: React.FC<{at: number; out: number; text: string; sub?: string; kind?: 'ok' | 'alert'; x?: number; y?: number; w?: number}> = ({at, out, text, sub, kind = 'ok', x = 540, y = 520, w = 760}) => {
  const t = useT(); const {fps} = useVideoConfig();
  if (t < at || t > out + 0.4) return null;
  const inK = pop(t, at, fps, 13, 200), o = 1 - ramp(t, out, out + 0.35, easeIn);
  const vib = kind === 'alert' && t < at + 0.9 ? Math.sin((t - at) * 70) * 7 * (1 - (t - at) / 0.9) : 0;
  const bg = kind === 'ok' ? '#16A34A' : '#DC2626';
  return <div style={{position: 'absolute', left: x - w / 2 + vib, top: y - 140 * (1 - inK) - 40 * (1 - o), width: w, opacity: cl(inK * 2) * o, zIndex: 35, borderRadius: 34, background: bg, color: '#fff', fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 22, padding: '22px 30px', boxShadow: `0 18px 40px ${bg}66`}}>
    <div style={{width: 74, height: 74, borderRadius: 37, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      {kind === 'ok' ? <Check s={52} k={ramp(t, at + 0.15, at + 0.5)} /> : <svg width={50} height={50} viewBox="0 0 24 24"><path d="M12 3 L22 20 H2 Z" fill="#fff" /><path d="M12 9 v5" stroke={bg} strokeWidth={2.4} strokeLinecap="round" /><circle cx={12} cy={17} r={1.3} fill={bg} /></svg>}
    </div>
    <div style={{minWidth: 0}}><div style={{fontSize: 40, fontWeight: 900, lineHeight: 1.05}}>{text}</div>{sub && <div style={{fontSize: 24, fontWeight: 600, opacity: 0.9, marginTop: 4}}>{sub}</div>}</div>
  </div>;
};

/* ───────── NOTIFICATIONS — 28. badge compteur : la pastille rouge monte d'une valeur à l'autre ───────── */
export const CountBadge: React.FC<{at: number; from: number; to: number; dur?: number; size?: number; plus?: boolean}> = ({at, from, to, dur = 1.2, size = 60, plus = true}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const v = Math.round(lerp(from, to, ramp(t, at, at + dur, easeInOut))), done = t >= at + dur;
  const s = 1 + (done ? 0.25 * Math.sin(cl((t - at - dur) / 0.3) * Math.PI) : 0);
  return <div style={{minWidth: size, height: size, padding: `0 ${size * 0.25}px`, borderRadius: size / 2, background: '#EF4444', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: size * 0.55, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s * pop(t, at - 0.2, fps)})`, border: `${size * 0.07}px solid #fff`, boxShadow: '0 4px 10px rgba(0,0,0,0.2)'}}>{done && plus ? `${to}+` : v}</div>;
};

/* ───────── PARCOURS — 48. écrans en éventail : les téléphones s'ouvrent comme un jeu de cartes ───────── */
export const PhoneFan: React.FC<{at: number; x: number; y: number; w: number; spread?: number; screens: React.ReactNode[]; focus?: [number, number][]}> = ({at, x, y, w, spread = 16, screens, focus = []}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const n = screens.length, k = pop(t, at, fps, 14, 120), h = w * 2.08;
  // focus : [index, à partir de t] — la carte sélectionnée monte légèrement
  let fi = -1; for (const [i, a] of focus) if (t >= a) fi = i;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 9}}>
    {screens.map((s, i) => {
      const m = i - (n - 1) / 2, rot = m * spread * k, up = i === fi ? 60 : 0;
      return <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - h / 2 - up, width: w, height: h, transform: `rotate(${rot}deg)`, transformOrigin: `50% ${h * 1.45}px`, zIndex: i === fi ? 20 : i, filter: fi >= 0 && i !== fi ? 'brightness(0.92)' : undefined}}>
        <div style={{width: 500, height: 1040, transform: `scale(${w / 500})`, transformOrigin: '0 0', position: 'relative'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 78, background: '#151515', boxShadow: '0 30px 60px rgba(15,23,42,0.3), inset 0 0 0 3px #3a3a3a'}} />
          <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 16, borderRadius: 64, overflow: 'hidden', background: '#fff'}}>{s}</div>
          <div style={{position: 'absolute', left: 172, top: 34, width: 156, height: 44, borderRadius: 22, background: '#000'}} />
        </div>
      </div>;
    })}
  </div>;
};
/* écran « carte de domaine » pour l'éventail : grosse lettre + titre */
export const LetterScreen: React.FC<{letter: string; title: string; sub: string; c: string; icon?: string}> = ({letter, title, sub, c, icon}) => <div style={{position: 'absolute', inset: 0, background: `linear-gradient(170deg, ${c}, ${c}DD)`, fontFamily: FONT, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 30}}>
  {icon && <div style={{fontSize: 110, marginBottom: 10}}>{icon}</div>}
  <div style={{fontSize: 260, fontWeight: 900, lineHeight: 0.9}}>{letter}</div>
  <div style={{fontSize: 58, fontWeight: 900, marginTop: 16}}>{title}</div>
  <div style={{fontSize: 28, fontWeight: 600, opacity: 0.9, marginTop: 12, lineHeight: 1.2}}>{sub}</div>
</div>;

/* ───────── TRANSITIONS — 61. balayage diagonal aux couleurs de la marque (bandes qui traversent le cadre) ───────── */
export const BrandWipe: React.FC<{at: number; dur?: number; colors?: string[]; box?: {x: number; y: number; w: number; h: number}}> = ({at, dur = 0.9, colors = ['#0B1E3F', '#14A35A', '#F28C28'], box = {x: 0, y: 0, w: 1080, h: 1920}}) => {
  const t = useT();
  if (t < at || t > at + dur) return null;
  const D = box.w + box.h;
  return <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden', zIndex: 60, pointerEvents: 'none'}}>
    {colors.map((c, i) => {
      const k = ramp(t, at + i * 0.08, at + dur - (colors.length - 1 - i) * 0.08, easeInOut), pos = lerp(-D * 0.75, D * 0.75, k);
      return <div key={i} style={{position: 'absolute', left: box.w / 2 - D / 2, top: box.h / 2 - D * 0.18, width: D, height: D * 0.36, background: c, transform: `translateX(${pos}px) rotate(-30deg)`}} />;
    })}
  </div>;
};

/* ───────── TRANSITIONS — 60. masque circulaire : le contenu s'ouvre en cercle depuis le point de toucher ───────── */
export const CircleReveal: React.FC<{at: number; x: number; y: number; dur?: number; children: React.ReactNode}> = ({at, x, y, dur = 0.6, children}) => {
  const t = useT();
  if (t < at) return null;
  const r = ramp(t, at, at + dur, easeInOut) * 2300;
  return <div style={{position: 'absolute', inset: 0, clipPath: `circle(${r}px at ${x}px ${y}px)`}}>{children}</div>;
};

/* ───────── PROFONDEUR — 75. éléments qui jaillissent de l'écran (arcs + ombre qui s'élargit) ───────── */
export const PopOut: React.FC<{x: number; y: number; items: {at: number; icon: React.ReactNode; label: string; dx: number; dy: number; c: string}[]}> = ({x, y, items}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <>{items.map((it, i) => {
    if (t < it.at) return null;
    const k = ramp(t, it.at, it.at + 0.55, easeOut), s = 0.3 + 0.7 * pop(t, it.at, fps, 10, 170), arc = Math.sin(k * Math.PI) * 120;
    const px = x + it.dx * k, py = y + it.dy * k - arc * (1 - k);
    return <div key={i} style={{position: 'absolute', left: px, top: py, transform: `translate(-50%,-50%) scale(${s})`, zIndex: 25, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 150, height: 150, borderRadius: 40, background: it.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 78, boxShadow: `0 ${10 + 30 * k}px ${20 + 30 * k}px rgba(15,23,42,${0.2 + 0.15 * k})`, border: '5px solid #fff'}}>{it.icon}</div>
      <div style={{marginTop: 12, padding: '8px 20px', borderRadius: 999, background: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 30, color: '#0F172A', whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(0,0,0,0.12)'}}>{it.label}</div>
    </div>;
  })}</>;
};

/* ───────── PROFONDEUR — 76. reflet qui glisse en diagonale sur un écran ───────── */
export const Glint: React.FC<{at: number; dur?: number}> = ({at, dur = 0.8}) => {
  const t = useT();
  if (t < at || t > at + dur) return null;
  const k = ramp(t, at, at + dur, easeInOut);
  return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 50, pointerEvents: 'none'}}><div style={{position: 'absolute', top: -400, left: lerp(-500, SW + 200, k), width: 160, height: SH + 800, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))', transform: 'rotate(22deg)'}} /></div>;
};

/* ───────── DONNÉES — 82. anneaux d'activité : chaque anneau se ferme sur sa valeur ───────── */
export const ActivityRings: React.FC<{rings: {at: number; to: number; c: string; label: string}[]; size?: number; center?: string}> = ({rings, size = 560, center}) => {
  const t = useT();
  const sw = size * 0.075, gap = sw * 1.25;
  return <div style={{position: 'relative', width: size, height: size}}>
    <svg width={size} height={size}>
      {rings.map((r, i) => {
        const R = size / 2 - sw / 2 - i * gap, k = ramp(t, r.at, r.at + 1.1, easeInOut) * r.to;
        return <g key={i}><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={r.c} strokeOpacity={0.18} strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={r.c} strokeWidth={sw} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} transform={`rotate(-90 ${size / 2} ${size / 2})`} /></g>;
      })}
    </svg>
    {center && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size * 0.11, color: '#0F172A'}}>{center}</div>}
  </div>;
};

/* ───────── DONNÉES — 84. jauge de score : l'aiguille balaie jusqu'au score, le chiffre défile ───────── */
export const ScoreGauge: React.FC<{at: number; to: number; max?: number; label: string; size?: number; dur?: number; hideValue?: boolean}> = ({at, to, max = 100, label, size = 520, dur = 1.6, hideValue = false}) => {
  const t = useT();
  const k = ramp(t, at, at + dur, easeInOut) * (to / max), R = size / 2 - 30, cx = size / 2, cy = size / 2 + 10;
  const ang = Math.PI * (1 - k), nx = cx + Math.cos(ang) * (R - 40), ny = cy - Math.sin(ang) * (R - 40);
  const arc = (a0: number, a1: number) => `M ${cx + Math.cos(Math.PI * (1 - a0)) * R} ${cy - Math.sin(Math.PI * (1 - a0)) * R} A ${R} ${R} 0 0 1 ${cx + Math.cos(Math.PI * (1 - a1)) * R} ${cy - Math.sin(Math.PI * (1 - a1)) * R}`;
  return <div style={{position: 'relative', width: size, height: size * 0.72, fontFamily: FONT}}>
    <svg width={size} height={size * 0.72}>
      <path d={arc(0, 0.34)} stroke="#EF4444" strokeWidth={34} fill="none" /><path d={arc(0.34, 0.67)} stroke="#F59E0B" strokeWidth={34} fill="none" /><path d={arc(0.67, 1)} stroke="#22C55E" strokeWidth={34} fill="none" />
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#0F172A" strokeWidth={12} strokeLinecap="round" /><circle cx={cx} cy={cy} r={20} fill="#0F172A" />
    </svg>
    {!hideValue && <div style={{position: 'absolute', left: 0, right: 0, top: size * 0.24, textAlign: 'center', fontWeight: 900, fontSize: size * 0.17, color: '#0F172A'}}>{Math.round(k * max)}<span style={{fontSize: size * 0.07, color: '#64748B'}}>/{max}</span></div>}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: -6, textAlign: 'center', fontWeight: 800, fontSize: size * 0.06, color: '#475569'}}>{label}</div>
  </div>;
};

/* ───────── APPEL À L'ACTION — 91/92. bouton qui respire puis s'enfonce sous le doigt, une coche apparaît ───────── */
export const PressButton: React.FC<{at: number; press: number; text: string; done: string; c?: string; w?: number}> = ({at, press, text, done, c = '#1F5BD8', w = 640}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const breathe = t < press ? 1 + 0.035 * Math.sin((t - at) * 5) : 1, sink = t >= press && t < press + 0.18 ? 0.93 : 1, ok = t >= press + 0.18;
  return <div style={{position: 'relative', width: w, height: 130, transform: `scale(${breathe * sink * pop(t, at, fps)})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 65, background: ok ? '#16A34A' : c, boxShadow: `0 ${sink < 1 ? 4 : 16}px 30px ${ok ? '#16A34A' : c}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: FONT, fontWeight: 900, fontSize: 48, color: '#fff'}}>
      {ok && <Check s={60} k={ramp(t, press + 0.18, press + 0.5)} />}{ok ? done : text}
    </div>
    <GhostTap at={press} x={w * 0.72} y={65} r={40} c="rgba(255,255,255,0.55)" />
  </div>;
};

/* ───────── APPEL À L'ACTION — 99. slogan écrit au feutre (dévoilement gauche → droite, trait qui souligne) ───────── */
export const MarkerSlogan: React.FC<{at: number; dur: number; lines: string[]; c?: string; size?: number; under?: string}> = ({at, dur, lines, c = '#0B1E3F', size = 72, under = '#F28C28'}) => {
  const t = useT();
  const per = dur / lines.length;
  return <div style={{fontFamily: MARKER, fontSize: size, color: c, lineHeight: 1.15, textAlign: 'center'}}>
    {lines.map((l, i) => { const k = ramp(t, at + i * per, at + (i + 1) * per, (x) => x); return <div key={i} style={{position: 'relative', display: 'inline-block', margin: '0 auto'}}>
      <span style={{clipPath: `inset(-20% ${100 - k * 100}% -20% 0)`, display: 'inline-block', whiteSpace: 'nowrap'}}>{l}</span>
      {i === lines.length - 1 && <svg style={{position: 'absolute', left: 0, bottom: -size * 0.12, width: '100%', height: size * 0.3}} viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M2 6 Q30 2 55 6 T98 4" fill="none" stroke={under} strokeWidth={2.4} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ramp(t, at + dur, at + dur + 0.5)} /></svg>}
      <br /></div>; })}
  </div>;
};

export {Img};
