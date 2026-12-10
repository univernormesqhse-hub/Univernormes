/**
 * Kit 8 « indicateurs » — mesurer, surveiller, piloter. 100 % 2D, aucune valeur chiffrée inventée.
 *  1. DialGauge       jauge à aiguille (zones vert / orange / rouge), aiguille qui vit, peut « mourir » (indicateur stérile)
 *  2. Corridor        trajectoire de processus dans un couloir de tolérance ; un point suit la courbe sans sortir
 *  3. DataStream      colonnes de données brutes (0 / 1) qui défilent, puis se figent
 *  4. FactBridge      pont entre un fait observable (terrain) et un résultat attendu ; un signe = se verrouille
 *  5. BlindRadar      radar qui balaie, un secteur « angle mort » reste noir et s'élargit
 *  6. DimTriangle     triangle des trois dimensions, le sommet actif vient en haut, une bille cherche l'équilibre
 *  7. KpiRing         anneau de KPI : un segment par indicateur, sans pourcentage, le segment actif s'extrude
 *  8. StepGrid        grille de six étapes numérotées qui s'allument ; une étape peut être mise en avant
 */
import React from 'react';
import {FONT, easeInOut, easeOut, lerp, pop, ramp, useT} from '../promoParcoursIphone/kit';
import {INK4, MONO4, kitFade, kitRnd, kitVis} from './kit4';

/* ───────── 1. jauge ───────── */
export const DialGauge: React.FC<{cx: number; cy: number; r: number; at: number; keys: [number, number][]; die?: number; out?: number; label?: string; ff?: string}> = ({cx, cy, r, at, keys, die, out, label, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const q = Math.min(1.05, pop(t, at, 30, 10, 170));
  let v = keys.length ? keys[0][1] : 0.5;
  for (let i = 0; i < keys.length - 1; i++) { const [ta, va] = keys[i], [tb, vb] = keys[i + 1]; if (t >= ta) v = lerp(va, vb, easeInOut(Math.min(1, Math.max(0, (t - ta) / Math.max(0.01, tb - ta))))); }
  v += Math.sin(t * 7) * 0.012 + Math.sin(t * 13) * 0.006;
  if (die !== undefined && t >= die) v = lerp(v, 0, easeOut(Math.min(1, (t - die) / 0.9)));
  const dead = die !== undefined && t >= die + 0.9;
  const A = (f: number) => (Math.PI * (1 + f));
  const arc = (f0: number, f1: number, rr: number) => `M ${cx + Math.cos(A(f0)) * rr} ${cy + Math.sin(A(f0)) * rr} A ${rr} ${rr} 0 0 1 ${cx + Math.cos(A(f1)) * rr} ${cy + Math.sin(A(f1)) * rr}`;
  const na = A(v);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${q})`, transformOrigin: `${cx}px ${cy}px`, opacity: kitFade(t, out), pointerEvents: 'none', filter: dead ? 'grayscale(1)' : 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d={arc(0, 1, r)} fill="none" stroke="#E2E8F0" strokeWidth={r * 0.28} />
      {[[0, 0.55, '#14A35A'], [0.57, 0.78, '#F6C700'], [0.8, 1, '#D7263D']].map(([a, b, c]) => <path key={c as string} d={arc(a as number, b as number, r)} fill="none" stroke={c as string} strokeWidth={r * 0.22} />)}
      {Array.from({length: 11}, (_, i) => { const a = A(i / 10); return <line key={i} x1={cx + Math.cos(a) * r * 0.72} y1={cy + Math.sin(a) * r * 0.72} x2={cx + Math.cos(a) * r * 0.82} y2={cy + Math.sin(a) * r * 0.82} stroke={INK4} strokeWidth={i % 5 === 0 ? 6 : 3} />; })}
      <line x1={cx} y1={cy} x2={cx + Math.cos(na) * r * 0.86} y2={cy + Math.sin(na) * r * 0.86} stroke={INK4} strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={r * 0.11} fill={dead ? '#94A3B8' : '#D7263D'} stroke={INK4} strokeWidth={6} />
    </svg>
    {label && <div style={{position: 'absolute', left: cx - 260, top: cy + r * 0.2, width: 520, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: dead ? '#94A3B8' : '#475569'}}>{label}</div>}
    {dead && <div style={{position: 'absolute', left: cx - 220, top: cy - r * 0.62, width: 440, textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 30, color: '#64748B'}}>Aucune décision</div>}
  </div>;
};

/* ───────── 2. couloir de trajectoire ───────── */
export const Corridor: React.FC<{x: number; y: number; w: number; h: number; at: number; dur?: number; out?: number; lock?: number; ff?: string}> = ({x, y, w, h, at, dur = 4, out, lock, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const N = 60, mid = (u: number) => h / 2 + Math.sin(u * Math.PI * 2.2) * h * 0.18;
  const draw = ramp(t, at + 0.2, at + 1.2, easeInOut);
  const top = Array.from({length: N + 1}, (_, i) => { const u = i / N; return `${u * w},${mid(u) - h * 0.17}`; }).join(' ');
  const bot = Array.from({length: N + 1}, (_, i) => { const u = 1 - i / N; return `${u * w},${mid(u) + h * 0.17}`; }).join(' ');
  const p = ramp(t, at + 0.6, at + dur, easeInOut);
  const jit = Math.sin(t * 9) * h * 0.03 * (1 - p);
  const px = p * w, py = mid(p) + jit;
  const trail = Array.from({length: 40}, (_, i) => { const u = Math.max(0, p - i * 0.008); return `${u * w},${mid(u) + Math.sin((t - i * 0.02) * 9) * h * 0.03 * (1 - u)}`; }).join(' ');
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: kitFade(t, out)}}>
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      <polygon points={`${top} ${bot}`} fill="#14A35A22" stroke="none" style={{clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`}} />
      <polyline points={top} fill="none" stroke="#D7263D" strokeWidth={4} strokeDasharray="14 10" style={{clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`}} />
      <polyline points={Array.from({length: N + 1}, (_, i) => { const u = 1 - i / N; return `${u * w},${mid(u) + h * 0.17}`; }).join(' ')} fill="none" stroke="#D7263D" strokeWidth={4} strokeDasharray="14 10" style={{clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`}} />
      <polyline points={trail} fill="none" stroke="#1F5BD8" strokeWidth={7} strokeLinecap="round" opacity={0.5} />
      {t >= at + 0.6 && <circle cx={px} cy={py} r={22} fill="#1F5BD8" stroke={INK4} strokeWidth={5} />}
    </svg>
    <div style={{position: 'absolute', left: 0, top: -8, fontFamily: MONO4, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: '#D7263D', opacity: draw}}>LIMITE HAUTE</div>
    <div style={{position: 'absolute', left: 0, bottom: -12, fontFamily: MONO4, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: '#D7263D', opacity: draw}}>LIMITE BASSE</div>
    {lock !== undefined && t >= lock && <div style={{position: 'absolute', right: 0, top: h / 2 - 40, transform: `scale(${Math.min(1.06, pop(t, lock, 30, 10, 170))})`}}><span style={{display: 'inline-block', background: '#14A35A', color: '#fff', border: `4px solid ${INK4}`, borderRadius: 14, padding: '8px 16px', fontFamily: ff, fontWeight: 900, fontSize: 28}}>Aucune dérive</span></div>}
  </div>;
};

/* ───────── 3. données brutes qui défilent ───────── */
export const DataStream: React.FC<{x: number; y: number; w: number; h: number; at: number; freeze?: number; out?: number; title?: string}> = ({x, y, w, h, at, freeze, out, title = 'DONNÉES BRUTES'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const tt = freeze !== undefined ? Math.min(t, freeze) : t;
  const cols = Math.floor(w / 34), rows = Math.floor((h - 60) / 34);
  const fz = freeze !== undefined && t >= freeze;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 22, background: '#0B1B3A', border: `6px solid ${INK4}`, overflow: 'hidden', opacity: ramp(t, at, at + 0.3) * kitFade(t, out)}}>
    <div style={{position: 'absolute', left: 20, top: 14, fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#93C5FD'}}>{title}</div>
    {Array.from({length: cols}, (_, c) => { const sp = 2 + kitRnd(c, 3) * 4; const off = (tt * sp * 34) % 34; return <div key={c} style={{position: 'absolute', left: 14 + c * 34, top: 56 - off, fontFamily: MONO4, fontWeight: 700, fontSize: 24, lineHeight: '34px', color: fz ? '#475569' : '#38BDF8'}}>{Array.from({length: rows + 2}, (_, r) => <div key={r} style={{opacity: 0.35 + kitRnd(c * 31 + r + Math.floor(tt * sp), 5) * 0.65}}>{kitRnd(c * 17 + r + Math.floor(tt * sp), 2) > 0.5 ? '1' : '0'}</div>)}</div>; })}
  </div>;
};

/* ───────── 4. pont fait / résultat ───────── */
export const FactBridge: React.FC<{y: number; left: [number, string, string, string]; right: [number, string, string, string]; lock: number; out?: number; ff?: string; ic?: (n: string) => React.ReactNode}> = ({y, left, right, lock, out, ff = FONT, ic}) => {
  const t = useT();
  if (!kitVis(t, left[0], out)) return null;
  const card = ([a, l, sub, n]: [number, string, string, string], x: number, c: string) => { const q = Math.min(1.05, pop(t, a, 30, 10, 170)); return q > 0 ? <div style={{position: 'absolute', left: x, top: y, width: 380, height: 420, background: '#fff', border: `6px solid ${INK4}`, borderRadius: 24, boxShadow: `10px 10px 0 ${c}`, transform: `scale(${q})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 20, textAlign: 'center'}}>
    <div style={{width: 140, height: 140, borderRadius: 70, background: c, border: `5px solid ${INK4}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ic ? ic(n) : null}</div>
    <div style={{fontFamily: ff, fontWeight: 900, fontSize: 38, color: INK4, lineHeight: 1.05}}>{l}</div>
    <div style={{fontFamily: MONO4, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: '#64748B'}}>{sub}</div>
  </div> : null; };
  const k = ramp(t, right[0] + 0.2, lock, easeInOut);
  const locked = t >= lock;
  return <div style={{position: 'absolute', inset: 0, opacity: kitFade(t, out)}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d={`M 440 ${y + 210} C 500 ${y + 120}, 580 ${y + 120}, 640 ${y + 210}`} fill="none" stroke={INK4} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      <path d={`M 440 ${y + 230} C 500 ${y + 320}, 580 ${y + 320}, 640 ${y + 230}`} fill="none" stroke={INK4} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
    </svg>
    {card(left, 50, '#F28C28')}
    {card(right, 650, '#1F5BD8')}
    {locked && <div style={{position: 'absolute', left: 490, top: y + 170, width: 100, height: 100, borderRadius: 50, background: '#FFD43B', border: `6px solid ${INK4}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: ff, fontWeight: 900, fontSize: 64, color: INK4, transform: `scale(${Math.min(1.1, pop(t, lock, 30, 9, 170))})`}}>=</div>}
  </div>;
};

/* ───────── 5. radar à angle mort ───────── */
export const BlindRadar: React.FC<{cx: number; cy: number; r: number; at: number; blind: number; grow?: number; out?: number; ff?: string}> = ({cx, cy, r, at, blind, grow, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const q = Math.min(1.05, pop(t, at, 30, 10, 170));
  const sw = ((t - at) * 140) % 360;
  const bw = t < blind ? 0 : lerp(20, grow !== undefined && t >= grow ? 120 : 50, ramp(t, blind, (grow ?? blind) + 1.0, easeOut));
  const B0 = 20, rad = (d: number) => (d - 90) * Math.PI / 180;
  const P = (d: number, rr: number) => `${cx + Math.cos(rad(d)) * rr} ${cy + Math.sin(rad(d)) * rr}`;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${q})`, transformOrigin: `${cx}px ${cy}px`, opacity: kitFade(t, out), pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs><radialGradient id="radg8"><stop offset="0" stopColor="#0E3A2A" /><stop offset="1" stopColor="#071A14" /></radialGradient></defs>
      <circle cx={cx} cy={cy} r={r} fill="url(#radg8)" stroke={INK4} strokeWidth={8} />
      {[0.33, 0.66].map((f) => <circle key={f} cx={cx} cy={cy} r={r * f} fill="none" stroke="#22C55E55" strokeWidth={3} />)}
      <path d={`M ${cx} ${cy} L ${P(sw - 40, r)} A ${r} ${r} 0 0 1 ${P(sw, r)} Z`} fill="#22C55E44" />
      <line x1={cx} y1={cy} x2={cx + Math.cos(rad(sw)) * r} y2={cy + Math.sin(rad(sw)) * r} stroke="#4ADE80" strokeWidth={5} />
      {bw > 0 && <path d={`M ${cx} ${cy} L ${P(B0, r)} A ${r} ${r} 0 ${bw > 180 ? 1 : 0} 1 ${P(B0 + bw, r)} Z`} fill="#000" stroke="#D7263D" strokeWidth={5} strokeDasharray="12 8" />}
      {[[200, 0.5], [300, 0.7], [120, 0.4]].map(([d, f], i) => { const vis2 = Math.max(0, 1 - (((sw - d) % 360) + 360) % 360 / 200); return <circle key={i} cx={cx + Math.cos(rad(d)) * r * f} cy={cy + Math.sin(rad(d)) * r * f} r={12} fill="#4ADE80" opacity={vis2} />; })}
      {bw > 30 && <circle cx={cx + Math.cos(rad(B0 + bw / 2)) * r * 0.6} cy={cy + Math.sin(rad(B0 + bw / 2)) * r * 0.6} r={14} fill="#D7263D" opacity={0.25 + 0.25 * Math.sin(t * 8)} />}
    </svg>
    {bw > 0 && <div style={{position: 'absolute', left: cx + Math.cos(rad(B0 + bw / 2)) * r * 0.9 - 30, top: cy + Math.sin(rad(B0 + bw / 2)) * r * 0.9 - 30, transform: `scale(${Math.min(1.08, pop(t, blind, 30, 10, 170))})`}}><span style={{display: 'inline-block', background: '#D7263D', color: '#fff', border: `4px solid ${INK4}`, borderRadius: 12, padding: '6px 14px', fontFamily: ff, fontWeight: 900, fontSize: 28, whiteSpace: 'nowrap'}}>Angle mort</span></div>}
  </div>;
};

/* ───────── 6. triangle des trois dimensions ───────── */
export const DimTriangle: React.FC<{cx: number; cy: number; r: number; at: number; dims: [number, string, string, React.ReactNode][]; shake?: number; out?: number; ff?: string}> = ({cx, cy, r, at, dims, shake, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  let cur = -1; dims.forEach(([a], i) => { if (t >= a) cur = i; });
  let rot = 0; dims.forEach(([a], i) => { if (i > 0) rot -= 120 * ramp(t, a, a + 0.8, easeInOut); });
  const sh = shake !== undefined && t >= shake && t < shake + 1.6 ? Math.sin((t - shake) * 40) * 14 * (1 - (t - shake) / 1.6) : 0;
  const V = (i: number) => { const a = (-90 + i * 120 + rot) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const q = ramp(t, at, at + 0.6, easeOut);
  const pts = [0, 1, 2].map(V);
  const bx = cx + Math.sin(t * 2.3) * 14 + sh, by = cy + Math.cos(t * 1.7) * 10;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: q * kitFade(t, out), transform: `translateX(${sh}px)`, pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <polygon points={pts.map(([x, y]) => `${x},${y}`).join(' ')} fill="#F1F5F9" stroke={INK4} strokeWidth={8} strokeLinejoin="round" />
      {pts.map(([x, y], i) => <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#CBD5E1" strokeWidth={4} strokeDasharray="10 8" />)}
      <circle cx={bx} cy={by} r={30} fill="#FFD43B" stroke={INK4} strokeWidth={6} />
    </svg>
    {dims.map(([a, l, c, icon], i) => { const [x, y] = pts[i]; const on = i === cur; const k = Math.min(1.08, pop(t, Math.min(a, at + 0.4 + i * 0.2), 30, 10, 170)); return <div key={l} style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, borderRadius: 90, background: on || cur < 0 ? c : '#fff', border: `7px solid ${INK4}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${k * (on ? 1.15 : 0.9)})`, boxShadow: on ? `0 0 0 12px ${c}44` : 'none'}}>
      <div style={{opacity: on || cur < 0 ? 1 : 0.5}}>{icon}</div>
      <div style={{position: 'absolute', top: 186, width: 320, textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 30, color: on ? c : '#64748B'}}>{l}</div>
    </div>; })}
  </div>;
};

/* ───────── 7. anneau de KPI ───────── */
export const KpiRing: React.FC<{cx: number; cy: number; r: number; at: number; kpis: [number, string, string][]; center?: string; out?: number; ff?: string}> = ({cx, cy, r, at, kpis, center = 'KPI', out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const n = kpis.length;
  let cur = -1; kpis.forEach(([a], i) => { if (t >= a) cur = i; });
  const spin = (t - at) * 6;
  const q = Math.min(1.05, pop(t, at, 30, 10, 170));
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${q})`, transformOrigin: `${cx}px ${cy}px`, opacity: kitFade(t, out), pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {kpis.map(([a, , c], i) => {
        const k = ramp(t, at + 0.2 + i * 0.15, at + 0.8 + i * 0.15, easeOut);
        const a0 = (-90 + spin + (i * 360) / n + 3) * Math.PI / 180, a1 = (-90 + spin + ((i + k) * 360) / n - 3) * Math.PI / 180;
        const on = i === cur, rr = on ? r + 26 : r, sw = on ? r * 0.42 : r * 0.3;
        const am = (a0 + a1) / 2, ox = on ? Math.cos(am) * 18 : 0, oy = on ? Math.sin(am) * 18 : 0;
        return <path key={i} d={`M ${cx + ox + Math.cos(a0) * rr} ${cy + oy + Math.sin(a0) * rr} A ${rr} ${rr} 0 0 1 ${cx + ox + Math.cos(a1) * rr} ${cy + oy + Math.sin(a1) * rr}`} fill="none" stroke={c} strokeWidth={sw} opacity={cur < 0 || on ? 1 : 0.4} />;
      })}
      <circle cx={cx} cy={cy} r={r * 0.62} fill="#fff" stroke={INK4} strokeWidth={6} />
    </svg>
    <div style={{position: 'absolute', left: cx - r * 0.6, top: cy - 50, width: r * 1.2, textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 80, color: INK4, lineHeight: 1.2}}>{center}</div>
  </div>;
};

/* ───────── 8. grille des étapes ───────── */
export const StepGrid: React.FC<{y: number; at: number; steps: [number, string, string, string, React.ReactNode][]; focus?: [number, number]; out?: number; ff?: string}> = ({y, at, steps, focus, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const fk = focus && t >= focus[0] ? ramp(t, focus[0], focus[0] + 0.6, easeInOut) : 0;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 900, opacity: kitFade(t, out)}}>
    <svg width={1080} height={900} style={{position: 'absolute'}}>
      <path d="M 220 140 H 860 V 440 H 220 V 740 H 860" fill="none" stroke="#CBD5E1" strokeWidth={8} strokeDasharray="16 12" strokeDashoffset={-t * 40} />
    </svg>
    {steps.map(([a, l, sub, c, icon], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 60 + col * 500, yy = 40 + row * 300;
      const on = t >= a, k = Math.min(1.05, pop(t, a, 30, 10, 170));
      const isF = focus && focus[1] === i;
      const dim = fk > 0 && !isF ? lerp(1, 0.3, fk) : 1;
      const sc = isF ? lerp(1, 1.12, fk) : 1;
      return <div key={l} style={{position: 'absolute', left: x, top: yy, width: 460, height: 240, background: on ? '#fff' : '#F8FAFC', border: `6px solid ${on ? INK4 : '#CBD5E1'}`, borderRadius: 24, boxShadow: on ? `9px 9px 0 ${c}` : 'none', transform: `scale(${(on ? k : 0.96) * sc})`, opacity: dim, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', zIndex: isF ? 3 : 1}}>
        <div style={{width: 110, height: 110, borderRadius: 55, background: on ? c : '#E2E8F0', border: `5px solid ${INK4}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{icon}</div>
        <div>
          <div style={{fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: on ? c : '#94A3B8'}}>ÉTAPE {i + 1}</div>
          <div style={{fontFamily: ff, fontWeight: 900, fontSize: 38, color: on ? INK4 : '#94A3B8', lineHeight: 1.05}}>{l}</div>
          <div style={{fontFamily: ff, fontWeight: 700, fontSize: 22, color: '#64748B', lineHeight: 1.15}}>{sub}</div>
        </div>
      </div>;
    })}
  </div>;
};
