/**
 * Kit 7 « dynamique » — outils qualité et images fortes du PDCA, 100 % 2D, rythme serré.
 *  1. LetterTiles    sigle en tuiles qui se retournent une à une, mot révélé sous chaque lettre (QQOQCP, 5M…)
 *  2. Fishbone       diagramme d'Ishikawa : arête centrale tracée, arêtes 5M qui jaillissent, tête « effet »
 *  3. Pareto         barres décroissantes qui poussent + courbe cumulée qui se trace (aucune valeur affichée)
 *  4. Gantt          planning : barres qui s'étirent, avancement qui se remplit, ligne « aujourd'hui » qui avance
 *  5. ControlChart   carte de contrôle : points qui s'impriment en direct, limites, point hors limite → alerte
 *  6. DecisionFork   losange « conforme ? », jeton qui descend, branche OUI / NON qui s'allume
 *  7. NestedRings    trois niveaux imbriqués (système, processus, actions) avec une mini-roue PDCA qui tourne dans chacun
 *  8. DnaHelix       double hélice qui tourne : deux brins (Lean, Six Sigma) issus du même code PDCA
 *  9. DemingRamp     la roue PDCA gravit une pente ; une cale vient bloquer chaque gain
 */
import React from 'react';
import {FONT, cl, easeInOut, easeOut, lerp, pop, ramp, useT} from '../promoParcoursIphone/kit';
import {INK4, MONO4, kitFade, kitRnd, kitVis} from './kit4';

/* ───────── 1. tuiles de sigle ───────── */
export const LetterTiles: React.FC<{y: number; items: [number, string, string, string][]; out?: number; ff?: string; tw?: number}> = ({y, items, out, ff = FONT, tw = 150}) => {
  const t = useT();
  if (!items.length || !kitVis(t, items[0][0] - 0.6, out)) return null;
  const gap = 14, W = items.length * tw + (items.length - 1) * gap, x0 = (1080 - W) / 2;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 420, opacity: kitFade(t, out)}}>
    {items.map(([a, l, w, c], i) => {
      const app = Math.min(1.05, pop(t, items[0][0] - 0.6 + i * 0.05, 30, 11, 180));
      const k = ramp(t, a, a + 0.45, easeInOut), back = k > 0.5;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x0 + i * (tw + gap), top: 0, width: tw, height: tw * 1.15, borderRadius: 20, border: `5px solid ${INK4}`, background: back ? c : '#fff', boxShadow: `6px 6px 0 ${INK4}`, transform: `scale(${app}) scaleX(${Math.max(0.03, Math.abs(Math.cos(k * Math.PI)))})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: ff, fontWeight: 900, fontSize: tw * 0.6, color: back ? '#fff' : INK4}}>{l}</div>
        <div style={{position: 'absolute', left: x0 + i * (tw + gap) - 20, top: tw * 1.15 + 20, width: tw + 40, textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 26, color: c, opacity: ramp(t, a + 0.3, a + 0.6), transform: `translateY(${(1 - ramp(t, a + 0.3, a + 0.6)) * 20}px)`}}>{w}</div>
      </React.Fragment>;
    })}
  </div>;
};

/* ───────── 2. diagramme d'Ishikawa ───────── */
export const Fishbone: React.FC<{y: number; at: number; bones: [number, string][]; effect: string; out?: number; ff?: string; c?: string}> = ({y, at, bones, effect, out, ff = FONT, c = '#D7263D'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const sp = ramp(t, at, at + 0.6, easeInOut);
  const X0 = 70, X1 = 790, CY = 330;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 680, opacity: kitFade(t, out)}}>
    <svg width={1080} height={680} style={{position: 'absolute'}}>
      <line x1={X0} y1={CY} x2={lerp(X0, X1, sp)} y2={CY} stroke={INK4} strokeWidth={10} strokeLinecap="round" />
      <path d={`M ${X1} ${CY} l -30 -20 v 40 Z`} fill={INK4} opacity={sp} />
      {bones.map(([a, l], i) => {
        const top = i % 2 === 0, col = Math.floor(i / 2);
        const bx = 230 + col * 200, by = top ? CY - 200 : CY + 200;
        const k = ramp(t, a, a + 0.35, easeOut);
        return <g key={l}>
          <line x1={bx + 120} y1={CY} x2={lerp(bx + 120, bx, k)} y2={lerp(CY, by, k)} stroke={c} strokeWidth={7} strokeLinecap="round" />
          {[0.35, 0.65].map((f) => <line key={f} x1={lerp(bx + 120, bx, f)} y1={lerp(CY, by, f)} x2={lerp(bx + 120, bx, f) - 50} y2={lerp(CY, by, f)} stroke={c} strokeWidth={4} opacity={ramp(t, a + 0.3, a + 0.6)} />)}
        </g>;
      })}
    </svg>
    {bones.map(([a, l], i) => {
      const top = i % 2 === 0, col = Math.floor(i / 2);
      const bx = 230 + col * 200, by = top ? CY - 200 : CY + 200;
      const q = Math.min(1.08, pop(t, a + 0.2, 30, 10, 180));
      return <div key={l} style={{position: 'absolute', left: bx - 110, top: by + (top ? -64 : 14), width: 220, textAlign: 'center', transform: `scale(${q})`}}><span style={{display: 'inline-block', background: '#fff', border: `4px solid ${INK4}`, borderRadius: 12, padding: '5px 12px', fontFamily: ff, fontWeight: 900, fontSize: 24, color: INK4, boxShadow: `4px 4px 0 ${c}`, whiteSpace: 'nowrap'}}>{l}</span></div>;
    })}
    <div style={{position: 'absolute', left: X1 + 6, top: CY - 70, width: 190, height: 140, borderRadius: 20, background: c, border: `5px solid ${INK4}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 28, color: '#fff', lineHeight: 1.1, padding: 10, transform: `scale(${Math.min(1.06, pop(t, at + 0.4, 30, 10, 170))})`}}>{effect}</div>
  </div>;
};

/* ───────── 3. Pareto ───────── */
export const Pareto: React.FC<{x: number; y: number; w: number; h: number; at: number; n?: number; out?: number; ff?: string; title?: string}> = ({x, y, w, h, at, n = 7, out, ff = FONT, title = 'DIAGRAMME DE PARETO'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const vals = Array.from({length: n}, (_, i) => Math.pow(0.62, i));
  const tot = vals.reduce((a, b) => a + b, 0);
  const pw = w - 80, ph = h - 110, bw = pw / n;
  let cum = 0;
  const pts = vals.map((v, i) => { cum += v; return [50 + (i + 0.5) * bw, 60 + ph * (1 - cum / tot)]; });
  const lk = ramp(t, at + 0.9, at + 1.8, easeInOut);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#fff', border: `5px solid ${INK4}`, borderRadius: 22, boxShadow: `8px 8px 0 ${INK4}`, opacity: ramp(t, at, at + 0.3) * kitFade(t, out)}}>
    <div style={{position: 'absolute', left: 24, top: 16, fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#64748B'}}>{title}</div>
    <svg width={w} height={h} style={{position: 'absolute'}}>
      {vals.map((v, i) => { const k = ramp(t, at + i * 0.08, at + 0.5 + i * 0.08, easeOut); const bh = ph * 0.95 * (v / vals[0]) * k; return <rect key={i} x={50 + i * bw + bw * 0.12} y={60 + ph - bh} width={bw * 0.76} height={bh} rx={6} fill={i < 2 ? '#D7263D' : '#94A3B8'} stroke={INK4} strokeWidth={3} />; })}
      <path d={pts.map(([px, py], i) => `${i ? 'L' : 'M'} ${px} ${py}`).join(' ')} fill="none" stroke="#1F5BD8" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lk} />
      {pts.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={8} fill="#1F5BD8" opacity={lk > (i + 1) / n ? 1 : 0} />)}
      <line x1={40} y1={60 + ph} x2={w - 30} y2={60 + ph} stroke={INK4} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: 50, bottom: 14, fontFamily: ff, fontWeight: 800, fontSize: 22, color: '#D7263D', opacity: ramp(t, at + 1.6, at + 2.0)}}>Les causes majeures d'abord</div>
  </div>;
};

/* ───────── 4. Gantt ───────── */
export const Gantt: React.FC<{x: number; y: number; w: number; at: number; rows: [string, number, number, string][]; out?: number; ff?: string}> = ({x, y, w, at, rows, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const LW = 260, gw = w - LW - 30, RH = 74;
  const today = lerp(0.08, 0.62, ramp(t, at + 0.8, at + 6, easeInOut));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: 90 + rows.length * RH, background: '#fff', border: `5px solid ${INK4}`, borderRadius: 22, boxShadow: `8px 8px 0 ${INK4}`, overflow: 'hidden', opacity: ramp(t, at, at + 0.3) * kitFade(t, out)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 56, background: INK4, display: 'flex', alignItems: 'center', paddingLeft: 22, fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#fff'}}>PLANNING GANTT ACTUALISÉ</div>
    {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: LW + (i * gw) / 12, top: 56, width: 1.5, bottom: 0, background: '#E2E8F0'}} />)}
    {rows.map(([l, s, e, c], i) => {
      const k = ramp(t, at + 0.2 + i * 0.15, at + 0.8 + i * 0.15, easeOut);
      const done = cl((today - s) / (e - s));
      return <React.Fragment key={l}>
        <div style={{position: 'absolute', left: 18, top: 70 + i * RH, width: LW - 30, height: RH - 16, display: 'flex', alignItems: 'center', fontFamily: ff, fontWeight: 800, fontSize: 23, color: INK4, whiteSpace: 'nowrap'}}>{l}</div>
        <div style={{position: 'absolute', left: LW + s * gw, top: 78 + i * RH, width: (e - s) * gw * k, height: RH - 30, borderRadius: 10, background: `${c}40`, border: `3px solid ${c}`, overflow: 'hidden'}}><div style={{width: `${done * 100}%`, height: '100%', background: c}} /></div>
      </React.Fragment>;
    })}
    <div style={{position: 'absolute', left: LW + today * gw - 2, top: 56, width: 4, bottom: 0, background: '#D7263D'}} />
    <div style={{position: 'absolute', left: LW + today * gw - 60, top: 60, width: 120, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 15, color: '#D7263D', letterSpacing: 2}}>AUJOURD'HUI</div>
  </div>;
};

/* ───────── 5. carte de contrôle ───────── */
export const ControlChart: React.FC<{x: number; y: number; w: number; h: number; at: number; signal: number; cause: number; out?: number; ff?: string}> = ({x, y, w, h, at, signal, cause, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const N = 22, pw = w - 140, ph = h - 120, cy = 70 + ph / 2;
  const shown = Math.min(N, Math.floor((t - at) / ((signal - at) / (N - 4))) + 1);
  const val = (i: number) => (i === N - 4 ? 1.25 : (kitRnd(i, 9) - 0.5) * 1.1);
  const px = (i: number) => 90 + (i / (N - 1)) * pw, py = (v: number) => cy - v * (ph / 2.8);
  const hit = t >= signal;
  const sk = hit ? Math.min(1.1, pop(t, signal, 30, 8, 170)) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#0B1B3A', border: `6px solid ${INK4}`, borderRadius: 24, overflow: 'hidden', opacity: ramp(t, at, at + 0.3) * kitFade(t, out)}}>
    <div style={{position: 'absolute', left: 24, top: 18, fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#93C5FD'}}>CARTE DE CONTRÔLE</div>
    <svg width={w} height={h} style={{position: 'absolute'}}>
      {[[1, 'LSC', '#F87171'], [0, 'MOYENNE', '#93C5FD'], [-1, 'LIC', '#F87171']].map(([v, l, c]) => <g key={l as string}><line x1={80} y1={py((v as number) * 1.0)} x2={w - 40} y2={py((v as number) * 1.0)} stroke={c as string} strokeWidth={3} strokeDasharray={v === 0 ? undefined : '12 10'} /><text x={20} y={py((v as number) * 1.0) + 6} fontFamily={MONO4} fontWeight={800} fontSize={15} fill={c as string}>{l as string}</text></g>)}
      <polyline points={Array.from({length: Math.min(shown, N - 3)}, (_, i) => `${px(i)},${py(val(i))}`).join(' ')} fill="none" stroke="#38BDF8" strokeWidth={4} />
      {Array.from({length: Math.min(shown, N - 3)}, (_, i) => { const out1 = i === N - 4; return <circle key={i} cx={px(i)} cy={py(val(i))} r={out1 ? 12 * Math.max(1, sk) : 8} fill={out1 && hit ? '#EF4444' : '#38BDF8'} stroke="#fff" strokeWidth={2} />; })}
      {hit && <circle cx={px(N - 4)} cy={py(val(N - 4))} r={30 + ((t - signal) % 1) * 40} fill="none" stroke="#EF4444" strokeWidth={4} opacity={1 - ((t - signal) % 1)} />}
    </svg>
    {hit && <div style={{position: 'absolute', left: px(N - 4) - 330, top: py(val(N - 4)) + 26, transform: `scale(${sk})`}}><span style={{display: 'inline-block', background: '#EF4444', color: '#fff', borderRadius: 12, padding: '6px 14px', fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 2}}>SIGNAL STATISTIQUE</span></div>}
    {t >= cause && <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', transform: `scale(${Math.min(1.06, pop(t, cause, 30, 10, 170))})`}}><span style={{display: 'inline-block', background: '#22C55E', color: '#052E16', borderRadius: 12, padding: '8px 18px', fontFamily: ff, fontWeight: 900, fontSize: 30}}>Trouver la cause, vite</span></div>}
  </div>;
};

/* ───────── 6. aiguillage de décision ───────── */
export const DecisionFork: React.FC<{y: number; at: number; q: string; yes: [number, string, string]; no: [number, string, string]; back?: number; out?: number; ff?: string}> = ({y, at, q, yes, no, back, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const DX = 540, DY = 190;
  const qk = Math.min(1.05, pop(t, at, 30, 10, 170));
  const yk = ramp(t, yes[0] - 0.6, yes[0], easeInOut), nk = ramp(t, no[0] - 0.6, no[0], easeInOut);
  const tok = (k: number, side: number): [number, number] => k < 0.5 ? [DX, lerp(DY + 110, DY + 200, k * 2)] : [lerp(DX, DX + side * 265, (k - 0.5) * 2), lerp(DY + 200, DY + 330, (k - 0.5) * 2)];
  const card = (k: number, side: number, [a, l, sub]: [number, string, string], c: string) => <div style={{position: 'absolute', left: DX + side * 265 - 185, top: DY + 360, width: 370, height: 260, borderRadius: 22, background: t >= a ? c : '#F8FAFC', border: `5px solid ${INK4}`, boxShadow: t >= a ? `8px 8px 0 ${INK4}` : 'none', transform: `scale(${t >= a ? Math.min(1.05, pop(t, a, 30, 10, 170)) : 0.94})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 20, textAlign: 'center', opacity: lerp(0.5, 1, k)}}>
    <div style={{fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: t >= a ? '#fff' : '#64748B'}}>{side < 0 ? 'OUI' : 'NON'}</div>
    <div style={{fontFamily: ff, fontWeight: 900, fontSize: 34, color: t >= a ? '#fff' : INK4, lineHeight: 1.1}}>{l}</div>
    <div style={{fontFamily: ff, fontWeight: 700, fontSize: 22, color: t >= a ? 'rgba(255,255,255,0.9)' : '#64748B'}}>{sub}</div>
  </div>;
  const [tx, ty] = t < no[0] - 0.6 ? tok(yk, -1) : tok(nk, 1);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 700, opacity: kitFade(t, out)}}>
    <svg width={1080} height={700} style={{position: 'absolute'}}>
      <path d={`M ${DX} ${DY + 110} V ${DY + 200} H ${DX - 265} V ${DY + 350}`} fill="none" stroke={yk > 0 ? '#14A35A' : '#CBD5E1'} strokeWidth={8} />
      <path d={`M ${DX} ${DY + 200} H ${DX + 265} V ${DY + 350}`} fill="none" stroke={nk > 0 ? '#D7263D' : '#CBD5E1'} strokeWidth={8} />
      {back !== undefined && t >= back && <path d={`M ${DX + 500} ${DY + 490} C ${DX + 520} ${DY + 120}, ${DX + 400} ${DY}, ${DX + 140} ${DY}`} fill="none" stroke="#D7263D" strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-t * 60} />}
    </svg>
    <div style={{position: 'absolute', left: DX - 150, top: DY - 110, width: 300, height: 220, transform: `scale(${qk})`}}>
      <div style={{position: 'absolute', left: 40, top: 0, width: 220, height: 220, transform: 'rotate(45deg) scale(0.72)', background: '#FFD43B', border: `6px solid ${INK4}`, borderRadius: 18}} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: ff, fontWeight: 900, fontSize: 30, color: INK4, lineHeight: 1.05, padding: '0 50px'}}>{q}</div>
    </div>
    {(yk > 0 || nk > 0) && <div style={{position: 'absolute', left: tx - 22, top: ty - 22, width: 44, height: 44, borderRadius: 22, background: '#1F5BD8', border: `5px solid ${INK4}`, boxShadow: '0 0 0 8px rgba(31,91,216,0.25)'}} />}
    {card(yk, -1, yes, '#14A35A')}
    {card(nk, 1, no, '#D7263D')}
  </div>;
};

/* ───────── 7. niveaux imbriqués ───────── */
const MiniWheel: React.FC<{r: number; spin: number; t: number}> = ({r, spin, t}) => <svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${r * 2 + 20} ${r * 2 + 20}`} style={{display: 'block'}}>
  <g transform={`rotate(${spin * t})`}>{['#1F5BD8', '#14A35A', '#F28C28', '#D7263D'].map((c, i) => { const a0 = (i * 90 + 6) * Math.PI / 180, a1 = ((i + 1) * 90 - 6) * Math.PI / 180; return <path key={c} d={`M ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r}`} fill="none" stroke={c} strokeWidth={r * 0.34} />; })}</g>
</svg>;
export const NestedRings: React.FC<{y: number; at: number; levels: [number, string, string][]; out?: number; ff?: string}> = ({y, at, levels, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const R = [380, 260, 140], CX = 540, CY = 420;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 860, opacity: ramp(t, at, at + 0.4) * kitFade(t, out)}}>
    {levels.map(([a, l, c], i) => {
      const k = Math.min(1.04, pop(t, a, 30, 11, 150));
      if (k <= 0) return null;
      const on = levels.filter(([b]) => t >= b).length - 1 === i;
      return <React.Fragment key={l}>
        <div style={{position: 'absolute', left: CX - R[i], top: CY - R[i], width: R[i] * 2, height: R[i] * 2, borderRadius: R[i], border: `${on ? 8 : 5}px solid ${c}`, background: `${c}${on ? '1F' : '0D'}`, transform: `scale(${k})`, boxShadow: on ? `0 0 40px ${c}55` : 'none'}} />
        <div style={{position: 'absolute', left: CX - 230, top: CY - R[i] + 18, width: 460, textAlign: 'center', transform: `scale(${Math.min(1, k)})`}}><span style={{display: 'inline-block', background: c, color: '#fff', borderRadius: 12, padding: '5px 14px', fontFamily: ff, fontWeight: 900, fontSize: 26, border: `4px solid ${INK4}`}}>{l}</span></div>
        <div style={{position: 'absolute', left: CX + R[i] * 0.62 - 40, top: CY + R[i] * 0.55 - 40, transform: `scale(${Math.min(1, k)})`}}><MiniWheel r={30} spin={(i + 1) * 90} t={t} /></div>
      </React.Fragment>;
    })}
  </div>;
};

/* ───────── 8. double hélice ───────── */
export const DnaHelix: React.FC<{y: number; at: number; left: [number, string, string, string]; right: [number, string, string, string]; merge?: [number, string]; out?: number; ff?: string}> = ({y, at, left, right, merge, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const CX = 540, H = 760, N = 26;
  const draw = ramp(t, at, at + 1.2, easeInOut);
  const ph = (t - at) * 2.2;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: H, opacity: kitFade(t, out)}}>
    <svg width={1080} height={H} style={{position: 'absolute'}}>
      {Array.from({length: N}, (_, i) => {
        if (i / N > draw) return null;
        const yy = 30 + (i / (N - 1)) * (H - 60), a = ph + i * 0.45;
        const x1 = CX + Math.sin(a) * 120, x2 = CX - Math.sin(a) * 120, front = Math.cos(a) > 0;
        return <g key={i}>
          <line x1={x1} y1={yy} x2={x2} y2={yy} stroke="#CBD5E1" strokeWidth={4} />
          <circle cx={x1} cy={yy} r={front ? 13 : 9} fill="#1F5BD8" opacity={front ? 1 : 0.55} />
          <circle cx={x2} cy={yy} r={!front ? 13 : 9} fill="#F28C28" opacity={!front ? 1 : 0.55} />
        </g>;
      })}
    </svg>
    <div style={{position: 'absolute', left: CX - 80, top: H / 2 - 80, width: 160, height: 160, borderRadius: 80, background: '#fff', border: `6px solid ${INK4}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: ff, fontWeight: 900, fontSize: 40, color: INK4, boxShadow: '0 10px 30px rgba(0,0,0,0.15)', transform: `scale(${Math.min(1.05, pop(t, at + 0.3, 30, 10, 170))})`}}>PDCA</div>
    {[left, right].map(([a, l, sub, c], i) => { const q = Math.min(1.06, pop(t, a, 30, 10, 170)); return q > 0 ? <div key={l} style={{position: 'absolute', left: i ? 775 : 45, top: 110, width: 260, transform: `scale(${q})`, background: '#fff', border: `5px solid ${INK4}`, borderRadius: 20, boxShadow: `7px 7px 0 ${c}`, padding: '18px 16px'}}>
      <div style={{fontFamily: ff, fontWeight: 900, fontSize: 34, color: c}}>{l}</div>
      <div style={{fontFamily: ff, fontWeight: 700, fontSize: 23, color: '#475569', lineHeight: 1.2, marginTop: 6}}>{sub}</div>
    </div> : null; })}
    {merge && t >= merge[0] && <div style={{position: 'absolute', left: 240, top: H - 170, width: 600, textAlign: 'center', transform: `scale(${Math.min(1.06, pop(t, merge[0], 30, 10, 170))})`}}><span style={{display: 'inline-block', background: `linear-gradient(90deg,#1F5BD8,#F28C28)`, color: '#fff', border: `5px solid ${INK4}`, borderRadius: 16, padding: '10px 22px', fontFamily: ff, fontWeight: 900, fontSize: 36}}>{merge[1]}</span></div>}
  </div>;
};

/* ───────── 9. roue sur la pente ───────── */
export const DemingRamp: React.FC<{y: number; at: number; steps: number[]; out?: number; ff?: string; slope?: string; wedge?: string}> = ({y, at, steps, out, ff = FONT, slope = 'AMÉLIORATION CONTINUE', wedge = 'STANDARD'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const X0 = 80, Y0 = 700, X1 = 1000, Y1 = 160, R = 110;
  let k = 0; steps.forEach((st, i) => { if (t >= st) k = Math.max(k, (i + ramp(t, st, st + 1.0, easeInOut)) / steps.length); });
  const ang = Math.atan2(Y1 - Y0, X1 - X0);
  const dx = Math.cos(ang), dy = Math.sin(ang), nx = dy, ny = -dx;
  const surf = (f: number): [number, number] => { const x = lerp(X0 + 150, X1 - 180, f); return [x, Y0 + (x - X0) * Math.tan(ang)]; };
  const pos = (f: number): [number, number] => { const [sx, sy] = surf(f); return [sx + nx * R, sy + ny * R]; };
  const [cx, cy] = pos(k);
  const roll = (k * (X1 - X0) / R) * 180 / Math.PI * 0.85;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 760, opacity: ramp(t, at, at + 0.4) * kitFade(t, out)}}>
    <svg width={1080} height={760} style={{position: 'absolute', overflow: 'visible'}}>
      <polygon points={`${X0},${Y0} ${X1},${Y1} ${X1},${Y0}`} fill="#E2E8F0" stroke={INK4} strokeWidth={6} />
      <text x={(X0 + X1) / 2 + 60} y={(Y0 + Y1) / 2 + 120} transform={`rotate(${ang * 180 / Math.PI} ${(X0 + X1) / 2 + 60} ${(Y0 + Y1) / 2 + 120})`} textAnchor="middle" fontFamily={MONO4} fontWeight={800} fontSize={24} letterSpacing={4} fill="#64748B">{slope}</text>
      {steps.map((st, i) => { if (t < st + 1.0) return null; const [sx, sy] = surf((i + 1) / steps.length); const bx = sx - dx * (R * 0.75), by = sy - dy * (R * 0.75); const q = Math.min(1, pop(t, st + 1.0, 30, 10, 180)); return <g key={i} transform={`translate(${bx} ${by}) rotate(${ang * 180 / Math.PI}) scale(${q})`}><polygon points="-46,0 30,0 30,-50" fill="#FFD43B" stroke={INK4} strokeWidth={5} /></g>; })}
      <g transform={`translate(${cx} ${cy}) rotate(${roll})`}>
        <circle r={R} fill="#fff" stroke={INK4} strokeWidth={7} />
        {[['P', '#1F5BD8'], ['D', '#14A35A'], ['C', '#F28C28'], ['A', '#D7263D']].map(([l, c], i) => { const a0 = (i * 90 + 4) * Math.PI / 180, a1 = ((i + 1) * 90 - 4) * Math.PI / 180, am = ((i + 0.5) * 90) * Math.PI / 180; return <g key={l}><path d={`M 0 0 L ${Math.cos(a0) * (R - 6)} ${Math.sin(a0) * (R - 6)} A ${R - 6} ${R - 6} 0 0 1 ${Math.cos(a1) * (R - 6)} ${Math.sin(a1) * (R - 6)} Z`} fill={c} /><text x={Math.cos(am) * R * 0.55} y={Math.sin(am) * R * 0.55 + 14} textAnchor="middle" fontFamily={ff} fontWeight={900} fontSize={42} fill="#fff" transform={`rotate(${-roll} ${Math.cos(am) * R * 0.55} ${Math.sin(am) * R * 0.55})`}>{l}</text></g>; })}
      </g>
    </svg>
  </div>;
};
