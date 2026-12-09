/**
 * Kit 5 « premium » — compléments du kit 4, 100 % 2D, pilotés par le temps absolu `t` (secondes).
 *  1. RadarChart   graphique radar : axes qui se tracent, sommets qui jaillissent un à un (ressort), polygone qui se remplit,
 *                  axe actif mis en valeur, légende de l'axe courant
 *  2. TickList     liste de vérification : case qui se coche (tracé), ligne surlignée, compteur « n / total » à rouleau
 *  3. ProgressRail curseur de progression : poignée qui glisse d'un libellé à l'autre, piste qui se remplit en dégradé
 *  4. DealCards    cartes distribuées depuis un paquet vers une grille (trajectoire courbe, rotation, ombre qui se pose)
 */
import React from 'react';
import {FONT, cl, easeInOut, easeOut, lerp, pop, ramp, useT} from '../promoParcoursIphone/kit';
import {INK4, MONO4, kitFade, kitVis} from './kit4';

/* ───────── 1. graphique radar ───────── */
export type RAxis = {at: number; label: string; sub: string; c: string; icon?: React.ReactNode};
export const RadarChart: React.FC<{cx: number; cy: number; r: number; at: number; axes: RAxis[]; out?: number; ff?: string}> = ({cx, cy, r, at, axes, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const n = axes.length;
  const ang = (i: number) => ((-90 + (i * 360) / n) * Math.PI) / 180;
  const P = (i: number, f: number) => [cx + Math.cos(ang(i)) * r * f, cy + Math.sin(ang(i)) * r * f];
  let cur = -1; axes.forEach((a, i) => { if (t >= a.at) cur = i; });
  const val = axes.map((a) => Math.min(1.08, pop(t, a.at, 30, 9, 140)) * 0.92);
  const poly = axes.map((_, i) => P(i, Math.max(0.04, val[i]))).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const grid = ramp(t, at, at + 0.9, easeInOut);
  return <div style={{position: 'absolute', inset: 0, opacity: kitFade(t, out), pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs><radialGradient id="radfill" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#1F5BD8" stopOpacity="0.45" /><stop offset="1" stopColor="#0FA3A3" stopOpacity="0.25" /></radialGradient></defs>
      {[0.25, 0.5, 0.75, 1].map((f) => <polygon key={f} points={axes.map((_, i) => P(i, f * grid).join(',')).join(' ')} fill="none" stroke="#CBD5E1" strokeWidth={f === 1 ? 4 : 2} strokeDasharray={f === 1 ? undefined : '8 8'} />)}
      {axes.map((a, i) => { const k = ramp(t, at + i * 0.08, at + i * 0.08 + 0.6, easeOut); const [x, y] = P(i, k); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={i === cur ? a.c : '#CBD5E1'} strokeWidth={i === cur ? 6 : 3} />; })}
      {cur >= 0 && <polygon points={poly} fill="url(#radfill)" stroke={INK4} strokeWidth={5} strokeLinejoin="round" />}
      {axes.map((a, i) => { if (t < a.at) return null; const [x, y] = P(i, val[i]); const on = i === cur; return <g key={`v${i}`}><circle cx={x} cy={y} r={on ? 20 : 13} fill={a.c} stroke={INK4} strokeWidth={4} />{on && <circle cx={x} cy={y} r={20 + ((t - a.at) % 1.2) * 30} fill="none" stroke={a.c} strokeWidth={4} opacity={1 - ((t - a.at) % 1.2) / 1.2} />}</g>; })}
    </svg>
    {axes.map((a, i) => {
      const [x, y] = P(i, 1.24);
      const q = t >= a.at ? Math.min(1.06, pop(t, a.at, 30, 10, 170)) : 0.0001;
      const on = i === cur;
      return <div key={a.label} style={{position: 'absolute', left: x - 120, top: y - 26, width: 240, textAlign: 'center', transform: `scale(${t >= a.at ? q : 1})`, opacity: t >= a.at ? 1 : grid * 0.35}}>
        <span style={{display: 'inline-block', background: on ? a.c : '#fff', color: on ? '#fff' : INK4, border: `4px solid ${INK4}`, borderRadius: 14, padding: '5px 12px', fontFamily: ff, fontWeight: 900, fontSize: 24, whiteSpace: 'nowrap', boxShadow: on ? `5px 5px 0 ${INK4}` : 'none'}}>{a.label}</span>
      </div>;
    })}
    {cur >= 0 && <div key={cur} style={{position: 'absolute', left: 90, top: cy + r * 1.45, width: 900, textAlign: 'center', transform: `translateY(${(1 - ramp(t, axes[cur].at, axes[cur].at + 0.4)) * 30}px)`, opacity: ramp(t, axes[cur].at, axes[cur].at + 0.4)}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: '#fff', border: `5px solid ${INK4}`, borderRadius: 18, padding: '12px 24px', boxShadow: `7px 7px 0 ${axes[cur].c}`}}>
        {axes[cur].icon}
        <span style={{fontFamily: MONO4, fontWeight: 800, fontSize: 22, color: axes[cur].c, letterSpacing: 2}}>{String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <span style={{fontFamily: ff, fontWeight: 900, fontSize: 32, color: INK4}}>{axes[cur].sub}</span>
      </div>
    </div>}
  </div>;
};

/* ───────── 2. liste de vérification ───────── */
export type Tick = [number, string];
export const TickList: React.FC<{x: number; y: number; w: number; at: number; title: string; rows: Tick[]; c?: string; out?: number; ff?: string; rh?: number}> = ({x, y, w, at, title, rows, c = '#14A35A', out, ff = FONT, rh = 74}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const done = rows.filter(([a]) => t >= a + 0.3).length;
  const q = Math.min(1.03, pop(t, at, 30, 11, 170));
  return <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${q})`, transformOrigin: '50% 0', opacity: kitFade(t, out)}}>
    <div style={{background: INK4, borderRadius: '20px 20px 0 0', padding: '14px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <span style={{fontFamily: ff, fontWeight: 900, fontSize: 30, color: '#fff'}}>{title}</span>
      <span style={{fontFamily: MONO4, fontWeight: 800, fontSize: 28, color: '#FFD43B'}}>{done} / {rows.length}</span>
    </div>
    <div style={{background: '#fff', border: `5px solid ${INK4}`, borderTop: 'none', borderRadius: '0 0 20px 20px', padding: '6px 0', boxShadow: `10px 10px 0 ${c}`}}>
      {rows.map(([a, l], i) => {
        const k = ramp(t, a, a + 0.35, easeOut), ck = ramp(t, a + 0.15, a + 0.5, easeInOut);
        const last = rows.filter(([b]) => t >= b).length - 1 === i;
        return <div key={l} style={{position: 'relative', height: rh, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', borderTop: i ? '2px dashed #E2E8F0' : 'none', opacity: lerp(0.35, 1, k)}}>
          <div style={{position: 'absolute', left: 8, right: 8, top: 6, bottom: 6, borderRadius: 12, background: `${c}1A`, transformOrigin: '0 50%', transform: `scaleX(${last ? k : 0})`}} />
          <svg width={46} height={46} viewBox="0 0 46 46" style={{position: 'relative', flexShrink: 0}}><rect x={3} y={3} width={40} height={40} rx={10} fill={ck > 0.5 ? c : '#fff'} stroke={INK4} strokeWidth={4} /><path d="M 12 24 L 20 32 L 34 14" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ck} /></svg>
          <span style={{position: 'relative', fontFamily: ff, fontWeight: 900, fontSize: 28, color: INK4}}>{l}</span>
        </div>;
      })}
    </div>
  </div>;
};

/* ───────── 3. curseur de progression ───────── */
export const ProgressRail: React.FC<{y: number; at: number; go: [number, number]; from: string; to: string; title: string; out?: number; ff?: string}> = ({y, at, go, from, to, title, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const k = ramp(t, go[0], go[1], easeInOut);
  const X0 = 140, X1 = 940, X = lerp(X0, X1, k);
  const q = ramp(t, at, at + 0.4);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 360, opacity: q * kitFade(t, out)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: '#64748B'}}>{title}</div>
    <div style={{position: 'absolute', left: X0, top: 150, width: X1 - X0, height: 34, borderRadius: 17, background: '#E2E8F0', border: `5px solid ${INK4}`, overflow: 'hidden'}}><div style={{width: `${k * 100}%`, height: '100%', background: 'linear-gradient(90deg,#94A3B8,#1F5BD8 40%,#14A35A)'}} /></div>
    <div style={{position: 'absolute', left: X - 50, top: 117, width: 100, height: 100, borderRadius: 50, background: '#fff', border: `6px solid ${INK4}`, boxShadow: `0 10px 24px rgba(15,23,42,0.25), 0 0 0 ${10 * (1 - cl(Math.abs(k - 0.5) * 2))}px rgba(31,91,216,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO4, fontWeight: 900, fontSize: 26, color: INK4}}>{Math.round(k * 100)}</div>
    <div style={{position: 'absolute', left: X0 - 120, top: 240, width: 300, textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 32, color: k < 0.5 ? INK4 : '#94A3B8'}}>{from}</div>
    <div style={{position: 'absolute', left: X1 - 180, top: 240, width: 300, textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 32, color: k > 0.5 ? '#14A35A' : '#94A3B8'}}>{to}</div>
  </div>;
};

/* ───────── 4. cartes distribuées ───────── */
export type Deal = {at: number; x: number; y: number; w: number; h: number; node: React.ReactNode};
export const DealCards: React.FC<{from: [number, number]; cards: Deal[]; out?: number}> = ({from, cards, out}) => {
  const t = useT();
  if (!cards.length || !kitVis(t, cards[0].at - 0.5, out)) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: kitFade(t, out)}}>
    {cards.map((c, i) => {
      if (t < c.at) return <div key={i} style={{position: 'absolute', left: from[0] - c.w / 2 + i * 3, top: from[1] - c.h / 2 - i * 3, width: c.w, height: c.h, borderRadius: 18, background: '#fff', border: `5px solid ${INK4}`, boxShadow: '4px 4px 0 rgba(15,23,42,0.2)', opacity: ramp(t, cards[0].at - 0.5, cards[0].at - 0.2)}} />;
      const k = ramp(t, c.at, c.at + 0.6, easeInOut);
      const mx = (from[0] + c.x) / 2, my = Math.min(from[1], c.y) - 220;
      const x = (1 - k) * (1 - k) * from[0] + 2 * (1 - k) * k * mx + k * k * c.x;
      const y = (1 - k) * (1 - k) * from[1] + 2 * (1 - k) * k * my + k * k * c.y;
      const rot = (1 - k) * (i % 2 ? 26 : -26) + Math.sin(k * Math.PI) * (i % 2 ? -8 : 8);
      const land = ramp(t, c.at + 0.55, c.at + 0.8);
      return <div key={i} style={{position: 'absolute', left: x - c.w / 2, top: y - c.h / 2, width: c.w, height: c.h, transform: `rotate(${rot}deg) scale(${lerp(0.7, 1, k) + Math.sin(land * Math.PI) * 0.05})`, borderRadius: 18, background: '#fff', border: `5px solid ${INK4}`, boxShadow: `${lerp(20, 7, land)}px ${lerp(26, 7, land)}px 0 rgba(15,23,42,${lerp(0.15, 0.9, land)})`, overflow: 'hidden', zIndex: 10 + i}}>{c.node}</div>;
    })}
  </div>;
};
