/**
 * Kit 2 « promo parcours iPhone » — effets de la version longue (2 min). Même grammaire que kit.tsx :
 * fond pêche, un seul accent rouge, ressorts courts, sorties en flou, tout calé sur 120 BPM.
 */
import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import {C, FONT, SERIF, cl, easeIn, easeInOut, lerp, pop, ramp, useT} from './kit';

const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const Check: React.FC<{s?: number; c?: string; k?: number}> = ({s = 30, c = '#fff', k = 1}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} /></svg>;

/* 1 — îlot dynamique : l'îlot du téléphone s'ouvre en « activité en direct » puis se referme */
export const DynamicIsland: React.FC<{at: number; out: number; icon: string; label: string; value: string; scale?: number}> = ({at, out, icon, label, value, scale = 1}) => {
  const t = useT();
  if (t < at || t > out + 0.4) return null;
  const o = ramp(t, at, at + 0.45, easeInOut) * (1 - ramp(t, out, out + 0.35, easeInOut));
  const w = lerp(156, 700, o) * scale, h = lerp(44, 118, o) * scale;
  return <div style={{position: 'absolute', left: 540 - w / 2, top: 30 * scale, width: w, height: h, borderRadius: lerp(22, 70, o) * scale, background: '#000', zIndex: 40, display: 'flex', alignItems: 'center', gap: 22 * scale, padding: `0 ${34 * scale}px`, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.25)'}}>
    <div style={{opacity: cl(o * 2 - 1), display: 'flex', alignItems: 'center', gap: 22 * scale, width: '100%'}}>
      <div style={{width: 74 * scale, height: 74 * scale, borderRadius: 20 * scale, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Img src={staticFile(icon)} style={{width: '80%', height: '80%', objectFit: 'contain'}} /></div>
      <div style={{flex: 1, fontFamily: FONT, color: '#fff'}}><div style={{fontSize: 24 * scale, opacity: 0.7, fontWeight: 600}}>{label}</div><div style={{fontSize: 44 * scale, fontWeight: 800}}>{value}</div></div>
      <div style={{width: 70 * scale, height: 70 * scale, borderRadius: '50%', border: `${7 * scale}px solid #333`, borderTopColor: C.red, transform: `rotate(${t * 220}deg)`}} />
    </div>
  </div>;
};

/* 2 — chiffre à rouleau (machine à sous) : le compteur défile puis se bloque, avec léger rebond */
export const SlotDigit: React.FC<{at: number; to: number; size: number; color?: string; spins?: number}> = ({at, to, size, color = C.red, spins = 2}) => {
  const t = useT();
  const k = ramp(t, at, at + 0.9, (x) => 1 - Math.pow(1 - x, 3)), pos = (spins * 10 + to) * k;
  return <span style={{display: 'inline-block', height: size * 1.05, overflow: 'hidden', verticalAlign: 'bottom'}}>
    <span style={{display: 'block', transform: `translateY(${-(pos - Math.floor(pos)) * size * 1.05 + (t >= at + 0.9 ? Math.sin(Math.min(1, (t - at - 0.9) / 0.25) * Math.PI) * -8 : 0)}px)`, fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color}}>
      {[0, 1].map((i) => <span key={i} style={{display: 'block'}}>{(Math.floor(pos) + i) % 10}</span>)}
    </span>
  </span>;
};

/* 3 — pile de cartes à « swiper » : chaque carte part à droite (✓ PRIORITAIRE) ou à gauche (PLUS TARD) */
export const SwipeDeck: React.FC<{at: number; cards: {src: string; title: string; sub: string; swipe: number; dir: 1 | -1}[]; y?: number; yes?: string; no?: string}> = ({at, cards, y = 1100, yes = 'PRIORITAIRE ✓', no = 'PLUS TARD'}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <>{cards.map((c, i) => {
    const depth = cards.filter((d, j) => j < i && t < d.swipe + 0.45).length;
    const enter = pop(t, at + i * 0.08, fps, 12, 170), sw = ramp(t, c.swipe, c.swipe + 0.45, easeIn), drag = ramp(t, c.swipe - 0.35, c.swipe, easeInOut);
    if (sw >= 1) return null;
    const x = 540 + c.dir * (drag * 60 + sw * 1100), rot = c.dir * (drag * 6 + sw * 24), s = (1 - depth * 0.05) * enter;
    const tag = drag > 0.2;
    return <div key={i} style={{position: 'absolute', left: x - 380, top: y - 520 + depth * 34, width: 760, height: 1000, borderRadius: 44, overflow: 'hidden', background: '#222', boxShadow: '0 30px 60px rgba(90,40,30,0.3)', transform: `rotate(${rot}deg) scale(${s})`, zIndex: 50 - i}}>
      <Img src={staticFile(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.7) 100%)'}} />
      <div style={{position: 'absolute', left: 40, bottom: 50, color: '#fff', fontFamily: FONT}}><div style={{fontWeight: 900, fontSize: 76}}>{c.title}</div><div style={{fontWeight: 600, fontSize: 32, opacity: 0.9}}>{c.sub}</div></div>
      {tag && <div style={{position: 'absolute', top: 70, [c.dir > 0 ? 'left' : 'right']: 50, border: `8px solid ${c.dir > 0 ? '#2BB673' : C.red}`, color: c.dir > 0 ? '#2BB673' : C.red, borderRadius: 18, padding: '6px 22px', fontFamily: FONT, fontWeight: 900, fontSize: 56, transform: `rotate(${c.dir > 0 ? -14 : 14}deg)`, opacity: cl(drag * 1.5), background: 'rgba(255,255,255,0.85)'}}>{c.dir > 0 ? yes : no}</div>}
    </div>;
  })}</>;
};

/* 4 — carte stylisée : épingles qui tombent, tournée en pointillés qui les relie */
export const MapRoute: React.FC<{at: number; pins: [number, number, string][]; route: number; label: string}> = ({at, pins, route, label}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const k = ramp(t, at, at + 0.5);
  const seg = pins.length - 1, rk = ramp(t, route, route + 1.4, easeInOut);
  return <div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 1000, borderRadius: 50, overflow: 'hidden', background: '#FFF7F3', boxShadow: '0 30px 60px rgba(90,40,30,0.18)', transform: `scale(${0.9 + 0.1 * k}) rotate(${(1 - k) * -4}deg)`, opacity: k}}>
    <svg width={900} height={1000} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 9}).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 120 + 40} x2={900} y2={i * 120 + 40 + (i % 2 ? 30 : -20)} stroke="#F1DDD5" strokeWidth={i % 3 ? 6 : 16} />)}
      {Array.from({length: 7}).map((_, i) => <line key={`v${i}`} x1={i * 150 + 30} y1={0} x2={i * 150 + 60} y2={1000} stroke="#F1DDD5" strokeWidth={i % 3 ? 6 : 14} />)}
      <path d="M 0 700 C 200 640 300 820 520 760 S 820 640 900 690" fill="none" stroke="#BFE3F2" strokeWidth={46} />
      {pins.slice(0, -1).map(([x, y], i) => { const [x2, y2] = pins[i + 1]; const p = cl(rk * seg - i); return <line key={i} x1={x} y1={y} x2={lerp(x, x2, p)} y2={lerp(y, y2, p)} stroke={C.red} strokeWidth={8} strokeDasharray="2 18" strokeLinecap="round" />; })}
    </svg>
    {pins.map(([x, y, l], i) => { const a = at + 0.4 + i * 0.25, q = pop(t, a, fps, 9, 200), drop = (1 - Math.min(1, q)) * -160;
      return <div key={i} style={{position: 'absolute', left: x - 34, top: y - 84 + drop, opacity: cl(q * 2)}}>
        <svg width={68} height={88} viewBox="0 0 40 52"><path d="M20 51 C20 51 2 30 2 19 A18 18 0 0 1 38 19 C38 30 20 51 20 51 Z" fill={C.red} stroke="#fff" strokeWidth={3} /><circle cx={20} cy={19} r={7} fill="#fff" /></svg>
        <div style={{position: 'absolute', left: 78, top: 14, whiteSpace: 'nowrap', background: '#fff', borderRadius: 999, padding: '6px 18px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink, boxShadow: '0 6px 14px rgba(0,0,0,0.12)'}}>{l}</div>
      </div>; })}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center'}}><span style={{background: C.red, color: '#fff', borderRadius: 999, padding: '14px 34px', fontFamily: FONT, fontWeight: 800, fontSize: 36, transform: `scale(${pop(t, route + 1.3, fps)})`}}>{label}</span></div>
  </div>;
};

/* 5 — comparateur avant / après : le curseur balaie, la photo passe du gris « sans » à la couleur « avec » */
export const SplitCompare: React.FC<{at: number; src: string; sweep: number; left: string; right: string; pins: [number, number, string][]}> = ({at, src, sweep, left, right, pins}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const k = ramp(t, at, at + 0.4), s = ramp(t, sweep, sweep + 1.4, easeInOut), X = lerp(860, 60, s);
  const W = 900, H = 1050;
  return <div style={{position: 'absolute', left: 90, top: 540, width: W, height: H, borderRadius: 44, overflow: 'hidden', boxShadow: '0 30px 60px rgba(90,40,30,0.25)', opacity: k, transform: `scale(${0.92 + 0.08 * k})`}}>
    <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.25)'}} />
    {pins.map(([px, py, l], i) => { const on = px * W > X; const q = on ? pop(t, sweep + 0.2 + (1 - px) * 1.2, fps) : 0; return <div key={i} style={{position: 'absolute', left: px * W - 26, top: py * H - 26, display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${q})`, transformOrigin: '26px 26px'}}><div style={{width: 52, height: 52, borderRadius: 26, background: C.red, border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Check s={30} /></div><span style={{background: '#fff', borderRadius: 999, padding: '6px 16px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink, whiteSpace: 'nowrap'}}>{l}</span></div>; })}
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: X, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover', filter: 'grayscale(1) brightness(0.7) blur(2px)'}} />
      <div style={{position: 'absolute', left: 40, top: 40, background: 'rgba(0,0,0,0.6)', color: '#fff', borderRadius: 999, padding: '10px 26px', fontFamily: FONT, fontWeight: 800, fontSize: 32, whiteSpace: 'nowrap'}}>{left}</div>
    </div>
    <div style={{position: 'absolute', right: 40, top: 40, background: C.red, color: '#fff', borderRadius: 999, padding: '10px 26px', fontFamily: FONT, fontWeight: 800, fontSize: 32, opacity: s}}>{right}</div>
    <div style={{position: 'absolute', left: X - 4, top: 0, bottom: 0, width: 8, background: '#fff'}} />
    <div style={{position: 'absolute', left: X - 44, top: H / 2 - 44, width: 88, height: 88, borderRadius: 44, background: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.red}}>‹ ›</div>
  </div>;
};

/* 6 — fil de discussion : bulles qui pop, indicateur « en train d'écrire », pièce jointe qui se télécharge */
export type Msg = {at: number; me: boolean; text?: string; file?: string};
export const ChatThread: React.FC<{title: string; avatar: string; msgs: Msg[]}> = ({title, avatar, msgs}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <AbsoluteFill style={{background: '#FFF8F5', fontFamily: FONT}}>
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 150, background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'flex-end', gap: 14, padding: '0 26px 18px'}}>
      <div style={{width: 64, height: 64, borderRadius: 32, border: `3px solid ${C.red}`, overflow: 'hidden', background: '#fff'}}><Img src={staticFile(avatar)} style={{width: '100%', height: '100%', objectFit: 'contain'}} /></div>
      <div><div style={{fontWeight: 800, fontSize: 24, color: C.ink}}>{title}</div><div style={{fontSize: 16, color: '#2BB673', fontWeight: 700}}>● en ligne</div></div>
    </div>
    {msgs.map((m, i) => {
      const typing = !m.me && t >= m.at - 0.7 && t < m.at;
      if (t < m.at && !typing) return null;
      const q = typing ? pop(t, m.at - 0.7, fps) : pop(t, m.at, fps, 11, 220);
      const top = 180 + msgs.slice(0, i).reduce((s, mm) => s + (mm.file ? 150 : 96), 0);
      const dl = m.file ? ramp(t, m.at + 0.3, m.at + 1.5, easeInOut) : 0;
      return <div key={i} style={{position: 'absolute', top, [m.me ? 'right' : 'left']: 22, maxWidth: 360, transform: `scale(${q})`, transformOrigin: m.me ? '100% 100%' : '0 100%'}}>
        {typing ? <div style={{background: '#fff', borderRadius: 26, padding: '18px 24px', display: 'flex', gap: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.06)'}}>{[0, 1, 2].map((d) => <div key={d} style={{width: 12, height: 12, borderRadius: 6, background: '#B8ADA9', transform: `translateY(${Math.sin(t * 12 - d) * 4}px)`}} />)}</div>
          : m.file ? <div style={{background: '#fff', borderRadius: 22, padding: 16, display: 'flex', alignItems: 'center', gap: 14, width: 330, boxShadow: '0 4px 12px rgba(0,0,0,0.08)'}}>
            <div style={{width: 64, height: 76, borderRadius: 10, background: C.red, color: '#fff', fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8}}>PDF</div>
            <div style={{flex: 1}}><div style={{fontWeight: 800, fontSize: 20, color: C.ink}}>{m.file}</div><div style={{height: 8, borderRadius: 4, background: '#F1E6E2', marginTop: 10}}><div style={{height: '100%', borderRadius: 4, background: C.red, width: `${dl * 100}%`}} /></div><div style={{fontSize: 15, color: C.grey, marginTop: 6}}>{dl < 1 ? 'Téléchargement…' : 'Téléchargé ✓'}</div></div>
          </div>
          : <div style={{background: m.me ? C.red : '#fff', color: m.me ? '#fff' : C.ink, borderRadius: 26, borderBottomRightRadius: m.me ? 6 : 26, borderBottomLeftRadius: m.me ? 26 : 6, padding: '14px 22px', fontSize: 24, fontWeight: 600, lineHeight: 1.25, boxShadow: '0 4px 12px rgba(0,0,0,0.06)'}}>{m.text}</div>}
      </div>;
    })}
  </AbsoluteFill>;
};

/* 7 — agenda : l'événement tombe dans son créneau, rebondit, la cloche sonne */
export const CalendarDrop: React.FC<{at: number; drop: number; day: number; title: string; hour: string; days: string[]}> = ({at, drop, day, title, hour, days}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const q = pop(t, drop, fps, 9, 170), y = lerp(-500, 0, Math.min(1, q)), bell = t >= drop + 0.3 && t < drop + 1.3 ? Math.sin((t - drop) * 40) * 18 * (1 - (t - drop - 0.3)) : 0;
  return <AbsoluteFill style={{background: '#fff', fontFamily: FONT, opacity: ramp(t, at, at + 0.2)}}>
    <div style={{position: 'absolute', top: 90, left: 30, fontWeight: 900, fontSize: 40, color: C.ink}}>Agenda<span style={{color: C.red}}>.</span></div>
    <div style={{position: 'absolute', top: 92, right: 34, fontSize: 44, transform: `rotate(${bell}deg)`, transformOrigin: '50% 10%'}}>🔔</div>
    <div style={{position: 'absolute', top: 170, left: 20, right: 20, display: 'flex'}}>{days.map((d, i) => <div key={i} style={{flex: 1, textAlign: 'center', fontWeight: 800, fontSize: 20, color: i === day ? '#fff' : C.ink, background: i === day ? C.red : 'transparent', borderRadius: 14, padding: '8px 0'}}>{d}</div>)}</div>
    {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', top: 240 + i * 80, left: 20, right: 20, borderTop: '2px solid #F1E6E2', fontSize: 15, color: C.grey, paddingTop: 4}}>{String(7 + i).padStart(2, '0')}:00</div>)}
    <div style={{position: 'absolute', top: 330 + y, left: 20 + (day * 428) / days.length + 4, width: 428 / days.length * 2.2, height: 230, borderRadius: 18, background: C.red, color: '#fff', padding: 14, boxShadow: '0 14px 30px rgba(231,67,43,0.35)', transform: `scaleY(${t >= drop + 0.2 && t < drop + 0.45 ? 0.92 : 1})`, transformOrigin: '50% 100%', opacity: cl(q * 3)}}>
      <div style={{fontWeight: 800, fontSize: 22, lineHeight: 1.15}}>{title}</div><div style={{fontSize: 18, opacity: 0.9, marginTop: 6}}>{hour}</div>
    </div>
  </AbsoluteFill>;
};

/* 8 — documents qui volent dans un dossier, barre qui se remplit, coche */
export const DocsToFolder: React.FC<{at: number; docs: string[]; label: string}> = ({at, docs, label}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const n = docs.length, done = ramp(t, at + 0.4, at + 0.4 + n * 0.5, easeInOut), fin = pop(t, at + 0.5 + n * 0.5, fps);
  return <>
    {docs.map((d, i) => { const a = at + 0.4 + i * 0.5, p = ramp(t, a, a + 0.5, easeInOut); if (p >= 1) return null; const sx = 170 + (i % 2) * 740, sy = 560 + Math.floor(i / 2) * 260;
      const x = lerp(sx, 540, p), y = lerp(sy, 1230, p) - Math.sin(p * Math.PI) * 220;
      return <div key={i} style={{position: 'absolute', left: x - 110, top: y - 140, width: 220, height: 280, borderRadius: 16, background: '#fff', boxShadow: '0 16px 30px rgba(90,40,30,0.18)', transform: `rotate(${(1 - p) * (i % 2 ? 10 : -10) + p * 30}deg) scale(${1 - 0.6 * p})`, opacity: t < a - 0.6 ? ramp(t, at, at + 0.3) : 1, padding: 18, fontFamily: FONT}}>
        <div style={{height: 14, width: '60%', borderRadius: 7, background: C.red, marginBottom: 14}} />{[0, 1, 2, 3, 4].map((l) => <div key={l} style={{height: 8, width: `${90 - l * 9}%`, borderRadius: 4, background: '#EEE3DF', marginBottom: 10}} />)}
        <div style={{position: 'absolute', bottom: 16, left: 18, right: 18, fontWeight: 800, fontSize: 22, color: C.ink}}>{d}</div>
      </div>; })}
    <div style={{position: 'absolute', left: 540 - 220, top: 1130, width: 440, height: 300}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 190, height: 60, borderRadius: '18px 18px 0 0', background: C.redDeep}} />
      <div style={{position: 'absolute', left: 0, top: 40, width: 440, height: 260, borderRadius: 22, background: C.red, boxShadow: '0 24px 40px rgba(231,67,43,0.3)', transform: `scaleY(${1 + Math.sin(t * 20) * 0.01 * (done > 0 && done < 1 ? 1 : 0)})`}} />
      <div style={{position: 'absolute', left: 30, right: 30, top: 200, height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.35)'}}><div style={{height: '100%', borderRadius: 9, background: '#fff', width: `${done * 100}%`}} /></div>
      <div style={{position: 'absolute', left: 30, top: 100, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff'}}>{label}</div>
      {fin > 0 && <div style={{position: 'absolute', right: -24, top: 10, width: 90, height: 90, borderRadius: 45, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${fin})`, boxShadow: '0 8px 20px rgba(0,0,0,0.15)'}}><Check s={52} c={C.red} /></div>}
    </div>
  </>;
};

/* 9 — horloge à volets : les jours tombent un à un (J-3 → J-0), puis le message final */
export const FlipCountdown: React.FC<{at: number; labels: string[]; step?: number; final: string}> = ({at, labels, step = 0.75, final}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const i = Math.min(labels.length - 1, Math.max(0, Math.floor((t - at) / step))), ph = cl(((t - at) - i * step) / 0.25);
  const cur = labels[i], prev = labels[Math.max(0, i - 1)], endAt = at + labels.length * step;
  const card = (txt: string, half: 'top' | 'bot', rot = 0) => <div style={{position: 'absolute', left: 0, top: half === 'top' ? 0 : 210, width: 640, height: 210, overflow: 'hidden', background: '#2A1A15', borderRadius: half === 'top' ? '36px 36px 4px 4px' : '4px 4px 36px 36px', transform: `perspective(1200px) rotateX(${rot}deg)`, transformOrigin: half === 'top' ? '50% 100%' : '50% 0%', backfaceVisibility: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: half === 'top' ? 0 : -210, width: 640, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 230, color: '#fff'}}>{txt}</div>
  </div>;
  return <div style={{position: 'absolute', left: 220, top: 660, width: 640, height: 420}}>
    {card(cur, 'top')}{card(i > 0 && ph < 1 ? prev : cur, 'bot')}
    {i > 0 && ph < 0.5 && card(prev, 'top', -ph * 180)}
    {i > 0 && ph >= 0.5 && ph < 1 && card(cur, 'bot', (1 - ph) * 180)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 207, height: 6, background: C.bg}} />
    {t >= endAt && <div style={{position: 'absolute', left: -120, right: -120, top: 480, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 84, color: C.ink, transform: `scale(${pop(t, endAt, fps)})`}}>{final}<span style={{color: C.red}}>.</span></div>}
  </div>;
};

/* 10 — balayage laser sur une photo : quadrillage, points de contrôle ✓ / ! qui apparaissent au passage */
export const ScanSweep: React.FC<{at: number; src: string; dur?: number; marks: [number, number, boolean, string][]}> = ({at, src, dur = 2.6, marks}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const k = ramp(t, at, at + 0.35), s = ramp(t, at + 0.4, at + 0.4 + dur, easeInOut), Y = s * 1050;
  return <div style={{position: 'absolute', left: 90, top: 540, width: 900, height: 1050, borderRadius: 44, overflow: 'hidden', boxShadow: '0 30px 60px rgba(90,40,30,0.25)', opacity: k, transform: `scale(${0.92 + 0.08 * k})`}}>
    <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: Y, background: 'rgba(231,67,43,0.10)', backgroundImage: 'linear-gradient(rgba(255,255,255,0.25) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.25) 2px, transparent 2px)', backgroundSize: '90px 90px'}} />
    {s > 0 && s < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: Y - 4, height: 8, background: C.red, boxShadow: `0 0 30px 8px ${C.red}`}} />}
    {marks.map(([px, py, ok, l], i) => { const on = py * 1050 < Y; const q = on ? pop(t, at + 0.4 + py * dur, fps, 9, 220) : 0; return <div key={i} style={{position: 'absolute', left: px * 900 - 28, top: py * 1050 - 28, display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${q})`, transformOrigin: '28px 28px'}}>
      <div style={{width: 56, height: 56, borderRadius: 28, background: ok ? '#2BB673' : '#F29A1F', border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 34}}>{ok ? <Check s={32} /> : '!'}</div>
      <span style={{background: '#fff', borderRadius: 999, padding: '6px 16px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink, whiteSpace: 'nowrap'}}>{l}</span></div>; })}
  </div>;
};

/* 11 — grille de cartes qui se retournent une à une (recto : intitulé, verso : résultat) */
export const CardFlipGrid: React.FC<{at: number; items: [string, string, boolean][]; step?: number}> = ({at, items, step = 0.5}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', left: 90, top: 560, width: 900, display: 'flex', flexWrap: 'wrap', gap: 30}}>
    {items.map(([front, back, ok], i) => { const e = pop(t, at + i * 0.08, fps), f = ramp(t, at + 0.8 + i * step, at + 1.25 + i * step, easeInOut);
      return <div key={i} style={{width: 435, height: 300, perspective: 1200, transform: `scale(${e})`}}>
        <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateY(${f * 180}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: '#fff', boxShadow: '0 16px 30px rgba(90,40,30,0.14)', backfaceVisibility: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 30, fontFamily: FONT}}><div style={{fontSize: 22, letterSpacing: 6, color: C.red, fontWeight: 700}}>EXIGENCE</div><div style={{fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.05, marginTop: 10}}>{front}</div></div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: ok ? '#2BB673' : '#F29A1F', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: FONT, color: '#fff'}}><div style={{width: 76, height: 76, borderRadius: 38, background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 48}}>{ok ? <Check s={48} /> : '!'}</div><div style={{fontSize: 44, fontWeight: 900}}>{back}</div></div>
        </div>
      </div>; })}
  </div>;
};

/* 12 — tableau d'actions : des cartes glissent de « À faire » à « En cours » puis « Fait », main-curseur qui tire */
export const KanbanMove: React.FC<{at: number; cols: string[]; cards: {label: string; moves: number[]}[]}> = ({at, cols, cards}) => {
  const t = useT();
  const k = ramp(t, at, at + 0.35), CW = 290, X0 = 60;
  return <div style={{position: 'absolute', left: 0, top: 560, width: 1080, height: 1000, opacity: k}}>
    {cols.map((c, i) => <div key={i} style={{position: 'absolute', left: X0 + i * (CW + 20), top: 0, width: CW, height: 960, borderRadius: 30, background: i === 2 ? '#E6F6EE' : '#FFF3EE', padding: 18}}><div style={{fontFamily: FONT, fontWeight: 900, fontSize: 32, color: i === 2 ? '#1E8F57' : C.ink}}>{c}</div></div>)}
    {cards.map((cd, j) => { let x = 0, drag = 0;
      cd.moves.forEach((m) => { const p = ramp(t, m, m + 0.5, easeInOut); x += p; if (p > 0 && p < 1) drag = 1; });
      const cx = X0 + 18 + x * (CW + 20), cy = 90 + j * 190;
      const done = x >= 2;
      return <div key={j} style={{position: 'absolute', left: cx, top: cy - (drag ? 18 : 0), width: CW - 36, height: 160, borderRadius: 22, background: '#fff', boxShadow: drag ? '0 26px 40px rgba(90,40,30,0.28)' : '0 8px 16px rgba(90,40,30,0.1)', transform: `rotate(${drag ? 4 : 0}deg)`, padding: 18, fontFamily: FONT, zIndex: drag ? 5 : 1}}>
        <div style={{height: 10, width: 60, borderRadius: 5, background: done ? '#2BB673' : C.red, marginBottom: 12}} />
        <div style={{fontWeight: 800, fontSize: 26, color: C.ink, lineHeight: 1.1}}>{cd.label}</div>
        {done && <div style={{position: 'absolute', right: 14, bottom: 14, width: 44, height: 44, borderRadius: 22, background: '#2BB673', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Check s={28} /></div>}
        {drag > 0 && <div style={{position: 'absolute', right: -20, top: 60, fontSize: 64}}>👆</div>}
      </div>; })}
  </div>;
};

/* 13 — anneau de progression géant avec libellé qui bascule en « ✓ » */
export const ProgressRing: React.FC<{at: number; dur?: number; label: string; done: string}> = ({at, dur = 1.6, label, done}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const k = ramp(t, at, at + dur, easeInOut), f = pop(t, at + dur, fps, 9, 200), R = 300;
  return <div style={{position: 'absolute', left: 540 - R - 30, top: 620, width: (R + 30) * 2, height: (R + 30) * 2}}>
    <svg width={(R + 30) * 2} height={(R + 30) * 2}><circle cx={R + 30} cy={R + 30} r={R} fill="none" stroke="#F3E0D9" strokeWidth={46} /><circle cx={R + 30} cy={R + 30} r={R} fill="none" stroke={C.red} strokeWidth={46} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} transform={`rotate(-90 ${R + 30} ${R + 30})`} /></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      {f > 0 ? <div style={{width: 230, height: 230, borderRadius: 115, background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${f})`}}><Check s={150} /></div> : <div style={{fontWeight: 900, fontSize: 60, color: C.ink, textAlign: 'center', lineHeight: 1.05, maxWidth: 420}}>{label}</div>}
      {f > 0 && <div style={{fontWeight: 900, fontSize: 56, color: C.ink, marginTop: 30, opacity: cl(f)}}>{done}<span style={{color: C.red}}>.</span></div>}
    </div>
  </div>;
};

/* 14 — chaîne de trois pilules reliées par des flèches qui se dessinent */
export const TrioFlow: React.FC<{at: number; items: [string, string][]; step?: number; top?: number}> = ({at, items, step = 0.5, top = 640}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    {items.map(([ic, l], i) => { const a = at + i * step, q = pop(t, a, fps), ar = ramp(t, a + 0.25, a + 0.5);
      return <React.Fragment key={i}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, background: i === items.length - 1 ? C.red : '#fff', color: i === items.length - 1 ? '#fff' : C.ink, borderRadius: 999, padding: '26px 56px', boxShadow: '0 18px 36px rgba(90,40,30,0.16)', fontFamily: FONT, fontWeight: 900, fontSize: 64, transform: `scale(${q}) rotate(${i % 2 ? 2 : -2}deg)`}}><span style={{fontSize: 64}}>{ic}</span>{l}</div>
        {i < items.length - 1 && <svg width={60} height={120}><line x1={30} y1={10} x2={30} y2={10 + 80 * ar} stroke={C.red} strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" />{ar >= 1 && <polygon points="12,92 48,92 30,116" fill={C.red} />}</svg>}
      </React.Fragment>; })}
  </div>;
};

/* 15 — diplôme qui se déroule, signature tracée, sceau de cire qui s'écrase */
export const CertificateSeal: React.FC<{at: number; title: string; lines: string[]; sealAt: number; sealText: string}> = ({at, title, lines, sealAt, sealText}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const un = ramp(t, at, at + 0.6, easeInOut), sig = ramp(t, at + 0.9, at + 1.9, easeInOut);
  const sq = t >= sealAt ? lerp(2.6, 1, ramp(t, sealAt, sealAt + 0.14, easeIn)) : 0, ring = ramp(t, sealAt + 0.14, sealAt + 0.8);
  return <div style={{position: 'absolute', left: 110, top: 580, width: 860, height: 1000}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 860, height: 1000 * un, overflow: 'hidden', borderRadius: 18, background: '#FFFDF8', boxShadow: '0 30px 60px rgba(90,40,30,0.2)', border: `14px double ${C.red}`}}>
      <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, letterSpacing: 10, color: C.red}}>ATTESTATION</div>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 74, color: C.ink}}>{title}</div>
      {lines.map((l, i) => <div key={i} style={{position: 'absolute', top: 290 + i * 60, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: i ? 500 : 800, fontSize: i ? 30 : 40, color: C.ink}}>{l}</div>)}
      <svg width={420} height={160} style={{position: 'absolute', left: 70, top: 720}}><path d="M10 110 C 40 20 70 20 80 90 C 90 150 120 40 150 70 C 175 95 190 120 215 60 C 235 15 260 120 290 90 C 320 60 340 80 400 70" fill="none" stroke="#1B3A8C" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sig} /><line x1={10} y1={140} x2={400} y2={140} stroke={C.grey} strokeWidth={2} /></svg>
    </div>
    {un >= 1 && <div style={{position: 'absolute', left: 0, right: 0, top: -30, height: 60, borderRadius: 30, background: '#E9D6CD', boxShadow: '0 6px 12px rgba(0,0,0,0.12)'}} />}
    {sq > 0 && <>
      <div style={{position: 'absolute', left: 600 - 150 * (1 + ring), top: 800 - 150 * (1 + ring), width: 300 * (1 + ring), height: 300 * (1 + ring), borderRadius: '50%', border: `6px solid ${C.red}`, opacity: 1 - ring}} />
      <div style={{position: 'absolute', left: 600 - 120, top: 800 - 120, width: 240, height: 240, borderRadius: '50%', background: `radial-gradient(circle at 40% 35%, #F0624B, ${C.redDeep} 70%)`, boxShadow: '0 10px 0 #A82A1A, 0 20px 30px rgba(0,0,0,0.25)', transform: `scale(${sq}) rotate(-10deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 34, color: '#fff', lineHeight: 1.05}}>{sealText}</div>
    </>}
  </div>;
};

/* 16 — médaille qui pivote et brille (reflet qui traverse) */
export const MedalFlip: React.FC<{at: number; front: string; back: string}> = ({at, front, back}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const q = pop(t, at, fps, 10, 160), rot = ramp(t, at + 0.5, at + 1.4, easeInOut) * 360 + ramp(t, at, at + 0.5) * 180 - 180, sh = ramp(t, at + 1.5, at + 2.2);
  const showBack = Math.cos(rot * Math.PI / 180) < 0;
  return <div style={{position: 'absolute', left: 540 - 250, top: 640, width: 500, height: 760}}>
    <svg width={500} height={260} style={{position: 'absolute', top: 0}}><polygon points="150,0 230,0 300,240 220,240" fill={C.red} /><polygon points="350,0 270,0 200,240 280,240" fill={C.redDeep} /></svg>
    <div style={{position: 'absolute', left: 50, top: 200, width: 400, height: 400, transform: `scale(${q}) rotateY(${rot}deg)`, perspective: 1000}}>
      <div style={{width: '100%', height: '100%', borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFE7A3, #E8B23A 55%, #B9861E 100%)', border: '14px solid #F5CF6A', boxShadow: '0 30px 50px rgba(120,80,10,0.35), inset 0 0 0 10px rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 70, color: '#6B4A06', textAlign: 'center', lineHeight: 1, transform: showBack ? 'scaleX(-1)' : undefined}}>{showBack ? back : front}</div>
        <div style={{position: 'absolute', top: -60, bottom: -60, width: 110, left: `${-30 + sh * 160}%`, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
    </div>
  </div>;
};

/* 17 — mur de téléphones : recul pour révéler une grille d'écrans de la vidéo, puis plongée vers le centre */
export const PhoneWall: React.FC<{at: number; dur: number; screens: React.ReactNode[]; center: number}> = ({at, dur, screens, center}) => {
  const t = useT();
  const out = ramp(t, at, at + dur * 0.45, easeInOut), inn = ramp(t, at + dur * 0.6, at + dur, easeInOut);
  const s = lerp(lerp(1.9, 0.62, out), 2.4, inn), cols = 3, PW = 500, PH = 1040, gap = 90;
  const cx = center % cols, cy = Math.floor(center / cols);
  return <AbsoluteFill style={{overflow: 'hidden', opacity: 1 - ramp(t, at + dur - 0.15, at + dur)}}>
    <div style={{position: 'absolute', left: 540, top: 960, transform: `scale(${s}) rotate(${lerp(-8, 0, inn)}deg)`}}>
      {screens.map((sc, i) => { const x = (i % cols - cx) * (PW + gap), y = (Math.floor(i / cols) - cy) * (PH + gap);
        return <div key={i} style={{position: 'absolute', left: x - PW / 2, top: y - PH / 2 + (i % 2 ? Math.sin(t * 2 + i) * 20 : 0), width: PW, height: PH, borderRadius: 78, background: '#151515', boxShadow: '0 30px 60px rgba(90,40,30,0.25)'}}>
          <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 16, borderRadius: 64, overflow: 'hidden', background: '#fff'}}>{sc}</div>
          <div style={{position: 'absolute', left: PW / 2 - 78, top: 34, width: 156, height: 44, borderRadius: 22, background: '#000'}} />
        </div>; })}
    </div>
  </AbsoluteFill>;
};
export {rnd};
