/**
 * Kit 6 « infographies cinématiques » — direction artistique corporate éditoriale + motion technique, 100 % 2D.
 *  1. MachineBlueprint  plan technique d'une machine-outil : tracé trait par trait, aplats acier, broche qui tourne,
 *                       table qui va-et-vient, zone dangereuse hachurée qui pulse, renvois, main qui s'approche, protecteur
 *  2. BarrierLayers     flux de danger (impulsions) arrêté par des barrières de sécurité qui s'interposent une à une
 *  3. RiskHeatmap       matrice de criticité : cellules révélées en vague diagonale, réticules sur les deux axes, formule
 *  4. PhasePipeline     chaîne de phases en chevrons sur panneau marine, jauge de progression lumineuse
 *  5. AnticipationLine  frise : faisceau d'anticipation qui part de « maintenant » et neutralise l'accident à venir
 *  6. LiveMonitor       écran de supervision en temps réel : courbe qui défile, alertes détectées puis traitées
 *  7. KineticWord       mot-titre lettre à lettre (montée, dépassement, soulignement qui se trace)
 */
import React from 'react';
import {FONT, cl, easeIn, easeInOut, easeOut, lerp, pop, ramp, useT} from '../promoParcoursIphone/kit';
import {INK4, MONO4, kitFade, kitRnd, kitVis} from './kit4';

const NAVY6 = '#0E2A5C', STEEL = '#94A3B8';

/* ───────── 1. plan technique de machine-outil ───────── */
export const MachineBlueprint: React.FC<{x: number; y: number; s?: number; at: number; fill: number; run: number; danger?: number; risk?: number; hand?: number; guard?: number; out?: number; ff?: string; labels?: boolean}> = ({x, y, s = 1, at, fill, run, danger, risk, hand, guard, out, ff = FONT, labels = true}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const D = (d: string, a: number, dur = 0.5, w = 4, c = NAVY6) => { const k = ramp(t, a, a + dur, easeInOut); return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} />; };
  const f = ramp(t, fill, fill + 0.6);
  const spin = t > run ? (t - run) * 900 : 0;
  const tableX = t > run ? Math.sin((t - run) * 1.3) * 60 : 0;
  const dk = danger !== undefined ? ramp(t, danger, danger + 0.4) : 0;
  const pulse = 0.5 + 0.5 * Math.sin(t * 6);
  const hk = hand !== undefined ? ramp(t, hand, hand + 1.1, easeInOut) : 0;
  const gk = guard !== undefined ? ramp(t, guard, guard + 0.8, easeOut) : 0;
  const rk = risk !== undefined ? ramp(t, risk, risk + 0.3) : 0;
  const hit = risk !== undefined && t > risk && t < risk + 0.25;
  return <div style={{position: 'absolute', left: x, top: y, width: 1000 * s, height: 820 * s, opacity: kitFade(t, out)}}>
    <svg width={1000 * s} height={820 * s} viewBox="0 0 1000 820" style={{position: 'absolute', overflow: 'visible'}}>
      <defs>
        <linearGradient id="mbSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F1F5F9" /><stop offset="0.5" stopColor="#CBD5E1" /><stop offset="1" stopColor="#94A3B8" /></linearGradient>
        <linearGradient id="mbBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2E8F0" /><stop offset="1" stopColor="#B6C2D2" /></linearGradient>
        <pattern id="mbHatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#D7263D" fillOpacity="0.12" /><rect width="7" height="18" fill="#D7263D" fillOpacity="0.55" /></pattern>
      </defs>
      {/* grille de cotation légère */}
      {Array.from({length: 11}, (_, i) => <line key={`g${i}`} x1={i * 100} y1={0} x2={i * 100} y2={820} stroke="#E2E8F0" strokeWidth={1.5} opacity={ramp(t, at, at + 0.6)} />)}
      {/* aplats */}
      <g opacity={f}>
        <rect x={150} y={640} width={700} height={80} rx={10} fill="url(#mbBody)" />
        <rect x={600} y={180} width={160} height={460} rx={8} fill="url(#mbBody)" />
        <rect x={330} y={170} width={430} height={130} rx={12} fill="url(#mbSteel)" />
        <rect x={360} y={300} width={100} height={100} rx={8} fill="url(#mbSteel)" />
        <rect x={790} y={300} width={90} height={120} rx={8} fill="#1E293B" />
        {[0, 1, 2].map((i) => <circle key={i} cx={812 + i * 24} cy={330} r={7} fill={['#22C55E', '#F59E0B', '#EF4444'][i]} />)}
        <rect x={805} y={352} width={60} height={50} rx={4} fill="#38BDF8" opacity={0.7} />
      </g>
      {/* table mobile + pièce */}
      <g transform={`translate(${tableX} 0)`} opacity={f}>
        <rect x={220} y={540} width={480} height={40} rx={6} fill="url(#mbSteel)" stroke={NAVY6} strokeWidth={3} />
        <rect x={360} y={500} width={110} height={40} rx={4} fill="#F59E0B" stroke={NAVY6} strokeWidth={3} />
      </g>
      {/* outil qui tourne */}
      <g opacity={f}>
        <rect x={395} y={400} width={30} height={78} fill="#64748B" stroke={NAVY6} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => { const yy = 405 + ((i * 18 + spin * 0.06) % 72); return <line key={i} x1={397} y1={yy} x2={423} y2={yy + 8} stroke="#E2E8F0" strokeWidth={3} />; })}
      </g>
      {/* tracés */}
      {D('M 150 640 H 850 V 720 H 150 Z', at, 0.6)}
      {D('M 600 640 V 180 H 760 V 640', at + 0.3, 0.6)}
      {D('M 330 170 H 760 V 300 H 330 Z', at + 0.6, 0.6)}
      {D('M 360 300 V 400 H 460 V 300', at + 0.9, 0.4)}
      {D('M 790 300 H 880 V 420 H 790 Z', at + 1.1, 0.4)}
      {D(`M ${220 + tableX} 540 H ${700 + tableX} V 580 H ${220 + tableX} Z`, at + 1.2, 0.5)}
      {/* cotes techniques */}
      <g opacity={ramp(t, at + 1.5, at + 2.0)}>
        <line x1={150} y1={760} x2={850} y2={760} stroke={STEEL} strokeWidth={2} markerStart="" />
        <path d="M 150 750 V 770 M 850 750 V 770" stroke={STEEL} strokeWidth={2} />
        <text x={500} y={790} textAnchor="middle" fontFamily={MONO4} fontSize={18} fontWeight={700} fill={STEEL} letterSpacing={3}>BÂTI</text>
        <line x1={920} y1={180} x2={920} y2={720} stroke={STEEL} strokeWidth={2} />
        <path d="M 910 180 H 930 M 910 720 H 930" stroke={STEEL} strokeWidth={2} />
        <text x={950} y={455} fontFamily={MONO4} fontSize={18} fontWeight={700} fill={STEEL} letterSpacing={3} transform="rotate(90 950 455)">COLONNE</text>
      </g>
      {/* zone dangereuse */}
      {dk > 0 && <g opacity={dk}>
        <ellipse cx={415} cy={490} rx={150 + pulse * 8} ry={95 + pulse * 5} fill="url(#mbHatch)" stroke="#D7263D" strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 40} />
      </g>}
      {/* protecteur */}
      {gk > 0 && <g>
        <rect x={lerp(120, 250, gk)} y={330} width={330} height={250} rx={14} fill="#38BDF8" fillOpacity={0.18} stroke="#0EA5E9" strokeWidth={6} opacity={gk} />
        <line x1={lerp(120, 250, gk) + 20} y1={345} x2={lerp(120, 250, gk) + 90} y2={345} stroke="#fff" strokeWidth={6} opacity={0.8 * gk} />
      </g>}
      {/* main */}
      {hand !== undefined && t >= hand && <g transform={`translate(${lerp(1000, 520, hk) + (hit ? Math.sin(t * 90) * 6 : 0)} ${lerp(420, 470, hk)})`}>
        <path d="M 0 0 C 30 -30, 90 -30, 150 -10 L 230 -14 C 250 -14, 250 6, 230 8 L 160 12 L 220 18 C 240 20, 238 40, 218 40 L 150 36 C 110 60, 40 60, 0 40 Z" fill="#F2C7A5" stroke={NAVY6} strokeWidth={4} transform="scale(-1 1)" />
        <rect x={0} y={-6} width={260} height={56} rx={10} fill="#1F5BD8" stroke={NAVY6} strokeWidth={4} />
      </g>}
      {hit && <circle cx={500} cy={490} r={120} fill="#D7263D" opacity={0.25} />}
    </svg>
    {labels && danger !== undefined && t >= danger && <Callout x={150 * s} y={300 * s} tx={330 * s} ty={460 * s} t={t} at={danger + 0.3} c="#D7263D" over="DANGER" l="Pièces en mouvement" ff={ff} />}
    {labels && risk !== undefined && t >= risk && <Callout x={560 * s} y={720 * s} tx={470 * s} ty={540 * s} t={t} at={risk + 0.2} c={NAVY6} over="RISQUE" l="Happement · écrasement" ff={ff} />}
    {rk > 0 && null}
  </div>;
};
const Callout: React.FC<{x: number; y: number; tx: number; ty: number; t: number; at: number; c: string; over: string; l: string; ff: string}> = ({x, y, tx, ty, t, at, c, over, l, ff}) => {
  const k = ramp(t, at, at + 0.45, easeInOut), q = Math.min(1.06, pop(t, at + 0.3, 30, 10, 170));
  return <>
    <svg width={1200} height={1000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <circle cx={tx} cy={ty} r={12} fill={c} opacity={k} />
      <line x1={tx} y1={ty} x2={lerp(tx, x + 150, k)} y2={lerp(ty, y + 30, k)} stroke={c} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${q})`, transformOrigin: '50% 50%', background: '#fff', border: `5px solid ${c}`, borderRadius: 16, padding: '8px 18px', boxShadow: `6px 6px 0 ${c}`}}>
      <div style={{fontFamily: MONO4, fontWeight: 800, fontSize: 18, letterSpacing: 4, color: c}}>{over}</div>
      <div style={{fontFamily: ff, fontWeight: 900, fontSize: 30, color: INK4, whiteSpace: 'nowrap'}}>{l}</div>
    </div>
  </>;
};

/* ───────── 2. barrières de sécurité ───────── */
export const BarrierLayers: React.FC<{y: number; at: number; barriers: [number, string, string][]; out?: number; ff?: string; src: React.ReactNode; dst: React.ReactNode}> = ({y, at, barriers, out, ff = FONT, src, dst}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const X0 = 170, X1 = 910, CY = 330;
  const bx = barriers.map((_, i) => 380 + i * 165);
  const active = barriers.map(([a]) => t >= a + 0.4);
  const stopX = (() => { for (let i = 0; i < barriers.length; i++) if (active[i]) return bx[i] - 30; return X1 - 90; })();
  const q = ramp(t, at, at + 0.4);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 760, opacity: q * kitFade(t, out)}}>
    <svg width={1080} height={760} style={{position: 'absolute'}}>
      <line x1={X0} y1={CY} x2={X1} y2={CY} stroke="#E2E8F0" strokeWidth={10} strokeLinecap="round" />
      {Array.from({length: 6}, (_, i) => {
        const u = ((t - at) * 0.9 + i / 6) % 1;
        const xx = lerp(X0 + 60, X1 - 60, u);
        if (xx > stopX + 10) return null;
        const near = Math.max(0, 1 - (stopX - xx) / 60);
        return <g key={i}><circle cx={xx} cy={CY} r={16 + near * 10} fill="#D7263D" opacity={1 - near * 0.6} /><circle cx={xx} cy={CY} r={30 + near * 30} fill="none" stroke="#D7263D" strokeWidth={3} opacity={0.35 * (1 - near)} /></g>;
      })}
    </svg>
    <div style={{position: 'absolute', left: X0 - 90, top: CY - 90, width: 180, height: 180, borderRadius: 90, background: '#FEE2E2', border: `6px solid #D7263D`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{src}</div>
    <div style={{position: 'absolute', left: X0 - 110, top: CY + 104, width: 220, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#D7263D'}}>DANGER</div>
    <div style={{position: 'absolute', left: X1 - 90, top: CY - 90, width: 180, height: 180, borderRadius: 90, background: '#DCFCE7', border: `6px solid #14A35A`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: active.some(Boolean) ? '0 0 0 14px rgba(20,163,90,0.15)' : 'none'}}>{dst}</div>
    <div style={{position: 'absolute', left: X1 - 110, top: CY + 104, width: 220, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#14A35A'}}>OPÉRATEUR</div>
    {barriers.map(([a, l, c], i) => {
      const k = Math.min(1.04, pop(t, a, 30, 11, 160));
      if (k <= 0) return null;
      return <React.Fragment key={l}>
        <div style={{position: 'absolute', left: bx[i] - 22, top: CY - 200, width: 44, height: 400, borderRadius: 14, background: `linear-gradient(180deg, ${c}, ${c}AA)`, border: `5px solid ${INK4}`, transform: `scaleY(${k})`, boxShadow: `0 0 30px ${c}66`}} />
        <div style={{position: 'absolute', left: bx[i] - 130, top: CY + 220 + (i % 2) * 70, width: 260, textAlign: 'center', transform: `scale(${Math.min(1, k)})`}}><span style={{display: 'inline-block', background: c, color: '#fff', border: `4px solid ${INK4}`, borderRadius: 12, padding: '6px 12px', fontFamily: ff, fontWeight: 900, fontSize: 24, lineHeight: 1.1}}>{l}</span></div>
      </React.Fragment>;
    })}
  </div>;
};

/* ───────── 3. matrice de criticité ───────── */
export const RiskHeatmap: React.FC<{x: number; y: number; n?: number; cs?: number; at: number; pAt: number; gAt: number; formula: number; out?: number; ff?: string; pLab?: string; gLab?: string}> = ({x, y, n = 5, cs = 140, at, pAt, gAt, formula, out, ff = FONT, pLab = 'PROBABILITÉ', gLab = 'GRAVITÉ'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const col = (v: number) => { const stops = ['#22C55E', '#84CC16', '#FACC15', '#F97316', '#DC2626']; return stops[Math.min(4, Math.round(v * 4))]; };
  const W = n * cs;
  const pk = ramp(t, pAt, pAt + 1.4, easeInOut), gk = ramp(t, gAt, gAt + 1.4, easeInOut);
  // réticules en balayage continu : on montre le croisement des deux axes sans attribuer de cotation à un cas
  const sw = (t0: number, ph: number) => (Math.sin((t - t0) * 1.1 + ph) + 1) / 2;
  const pi = Math.min(n - 1, Math.floor((t >= pAt + 1.4 ? sw(pAt, 0) : pk) * n * 0.999)), gi = Math.min(n - 1, Math.floor((t >= gAt + 1.4 ? sw(gAt, 1.7) : gk) * n * 0.999));
  return <div style={{position: 'absolute', left: x, top: y, width: W + 120, height: W + 140, opacity: kitFade(t, out)}}>
    {Array.from({length: n * n}, (_, k) => {
      const i = k % n, j = Math.floor(k / n); // i = gravité (x), j = probabilité (y, du bas vers le haut)
      const d = (i + (n - 1 - j)) / (2 * n - 2);
      const q = ramp(t, at + d * 0.9, at + d * 0.9 + 0.35, easeOut);
      const v = (i + (n - 1 - j)) / (2 * n - 2);
      const v2 = (i + j * 0 + (n - 1 - j)) / (2 * n - 2);
      const hiP = t >= pAt && (n - 1 - j) === pi, hiG = t >= gAt && i === gi;
      return <div key={k} style={{position: 'absolute', left: 100 + i * cs + 4, top: j * cs + 4, width: cs - 8, height: cs - 8, borderRadius: 12, background: col(v + 0 * v2), opacity: q * (hiP || hiG ? 1 : t >= pAt ? 0.55 : 0.95), transform: `scale(${lerp(0.4, 1, q) * (hiP && hiG ? 1.08 : 1)})`, border: hiP && hiG ? `6px solid ${INK4}` : 'none', boxShadow: hiP && hiG ? '0 10px 30px rgba(0,0,0,0.3)' : 'none'}} />;
    })}
    {/* réticules */}
    {t >= pAt && <div style={{position: 'absolute', left: 100, top: (n - 1 - pi) * cs + cs / 2 - 3, width: W, height: 6, background: INK4, opacity: 0.85}} />}
    {t >= gAt && <div style={{position: 'absolute', left: 100 + gi * cs + cs / 2 - 3, top: 0, width: 6, height: W, background: INK4, opacity: 0.85}} />}
    <div style={{position: 'absolute', left: 0, top: W / 2 - 20, width: 90, transform: 'rotate(-90deg)', transformOrigin: '45px 20px', textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: t >= pAt ? '#1F5BD8' : '#64748B', whiteSpace: 'nowrap'}}>{pLab} ↑</div>
    <div style={{position: 'absolute', left: 100, top: W + 14, width: W, textAlign: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: t >= gAt ? '#D7263D' : '#64748B'}}>{gLab} →</div>
    {t >= formula && <div style={{position: 'absolute', left: 100, top: W + 60, width: W, textAlign: 'center', transform: `scale(${Math.min(1.06, pop(t, formula, 30, 10, 170))})`}}>
      <span style={{display: 'inline-block', background: INK4, color: '#fff', borderRadius: 14, padding: '10px 22px', fontFamily: ff, fontWeight: 900, fontSize: 34}}>Criticité = <span style={{color: '#93C5FD'}}>Probabilité</span> × <span style={{color: '#FCA5A5'}}>Gravité</span></span>
    </div>}
  </div>;
};

/* ───────── 4. chaîne de phases ───────── */
export type Phase = [number, string, string, React.ReactNode];
export const PhasePipeline: React.FC<{y: number; at: number; phases: Phase[]; out?: number; ff?: string; title?: string}> = ({y, at, phases, out, ff = FONT, title = 'SÉQUENCE STRICTE ET NON NÉGOCIABLE'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const q = ramp(t, at, at + 0.5, easeOut);
  let cur = -1; phases.forEach(([a], i) => { if (t >= a) cur = i; });
  const prog = cur < 0 ? 0 : (cur + ramp(t, phases[cur][0], phases[cur][0] + 0.8)) / phases.length;
  return <div style={{position: 'absolute', left: 30, top: y, width: 1020, height: 820, borderRadius: 28, overflow: 'hidden', background: 'linear-gradient(160deg,#0E2A5C,#0B1B3A)', boxShadow: '0 30px 60px rgba(14,42,92,0.35)', opacity: q * kitFade(t, out), transform: `translateY(${(1 - q) * 40}px)`}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(147,197,253,0.08) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(147,197,253,0.08) 1.5px, transparent 1.5px)', backgroundSize: '40px 40px'}} />
    <div style={{position: 'absolute', left: 40, top: 34, fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: '#93C5FD'}}>{title}</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 86, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.12)'}}><div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 5, background: 'linear-gradient(90deg,#38BDF8,#22C55E)', boxShadow: '0 0 18px #38BDF8'}} /></div>
    {phases.map(([a, l, sub, ic], i) => {
      const on = t >= a, k = Math.min(1.04, pop(t, a, 30, 11, 170));
      const top = 140 + i * 220;
      return <div key={l} style={{position: 'absolute', left: 40, right: 40, top, height: 190, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', borderRadius: 22, background: on ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.07)', border: `3px solid ${on ? '#38BDF8' : 'rgba(255,255,255,0.15)'}`, transform: `scale(${on ? k : 0.97})`, boxShadow: on && i === cur ? '0 0 40px rgba(56,189,248,0.55)' : 'none', clipPath: 'polygon(0 0, 94% 0, 100% 50%, 94% 100%, 0 100%)'}}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: on ? '#1F5BD8' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{ic}</div>
        <div>
          <div style={{fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: on ? '#1F5BD8' : '#64748B'}}>PHASE {i + 1}</div>
          <div style={{fontFamily: ff, fontWeight: 900, fontSize: 46, color: on ? INK4 : '#94A3B8', lineHeight: 1.05}}>{l}</div>
          <div style={{fontFamily: ff, fontWeight: 700, fontSize: 25, color: on ? '#475569' : '#64748B'}}>{sub}</div>
        </div>
      </div>;
    })}
  </div>;
};

/* ───────── 5. frise d'anticipation ───────── */
export const AnticipationLine: React.FC<{y: number; at: number; beam: number; kill: number; out?: number; ff?: string}> = ({y, at, beam, kill, out, ff = FONT}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const q = ramp(t, at, at + 0.4);
  const bk = ramp(t, beam, kill, easeInOut);
  const kk = ramp(t, kill, kill + 0.5);
  const NX = 220, AX = 820, CY = 380;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 760, opacity: q * kitFade(t, out)}}>
    <svg width={1080} height={760} style={{position: 'absolute'}}>
      <defs><linearGradient id="beamG" x1="0" x2="1"><stop offset="0" stopColor="#38BDF8" stopOpacity="0.05" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0.55" /></linearGradient></defs>
      <line x1={80} y1={CY} x2={1000} y2={CY} stroke={INK4} strokeWidth={6} strokeLinecap="round" />
      <path d={`M 1000 ${CY} l -26 -16 v 32 Z`} fill={INK4} />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={120 + i * 90} y1={CY - 12} x2={120 + i * 90} y2={CY + 12} stroke={INK4} strokeWidth={3} />)}
      {bk > 0 && <polygon points={`${NX},${CY} ${lerp(NX, AX, bk)},${CY - 150 * bk} ${lerp(NX, AX, bk)},${CY + 150 * bk}`} fill="url(#beamG)" />}
      {bk > 0 && <line x1={lerp(NX, AX, bk)} y1={CY - 150 * bk} x2={lerp(NX, AX, bk)} y2={CY + 150 * bk} stroke="#0EA5E9" strokeWidth={5} />}
    </svg>
    <div style={{position: 'absolute', left: NX - 70, top: CY + 40, width: 140, textAlign: 'center'}}><span style={{background: '#1F5BD8', color: '#fff', borderRadius: 10, padding: '6px 12px', fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 2}}>MAINTENANT</span></div>
    <div style={{position: 'absolute', left: NX - 14, top: CY - 14, width: 28, height: 28, borderRadius: 14, background: '#1F5BD8', border: `5px solid ${INK4}`}} />
    <div style={{position: 'absolute', left: AX - 130, top: CY - 260, width: 260, height: 180, borderRadius: 20, background: kk > 0.5 ? '#F1F5F9' : '#FEE2E2', border: `6px solid ${kk > 0.5 ? '#94A3B8' : '#D7263D'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, filter: kk > 0 ? `grayscale(${kk}) blur(${kk * 1.5}px)` : undefined, transform: `scale(${1 - kk * 0.12})`, opacity: 1 - kk * 0.4}}>
      <div style={{fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#D7263D'}}>À VENIR</div>
      <div style={{fontFamily: ff, fontWeight: 900, fontSize: 40, color: INK4}}>Accident</div>
    </div>
    <div style={{position: 'absolute', left: AX - 2, top: CY - 80, width: 4, height: 80, background: '#D7263D', opacity: 1 - kk}} />
    {kk > 0 && <div style={{position: 'absolute', left: AX - 170, top: CY - 210, width: 340, textAlign: 'center', transform: `rotate(-8deg) scale(${lerp(2, 1, kk)})`, opacity: kk}}><span style={{display: 'inline-block', border: '7px solid #14A35A', color: '#14A35A', borderRadius: 14, padding: '6px 16px', fontFamily: ff, fontWeight: 900, fontSize: 40, background: '#fff'}}>NEUTRALISÉ</span></div>}
  </div>;
};

/* ───────── 6. supervision en temps réel ───────── */
export const LiveMonitor: React.FC<{x: number; y: number; w: number; h: number; at: number; alerts: number[]; ok: number; out?: number; ff?: string; title?: string}> = ({x, y, w, h, at, alerts, ok, out, ff = FONT, title = 'SUPERVISION DES RISQUES'}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const q = ramp(t, at, at + 0.45);
  const N = 90, pw = w - 60, ph = h - 220;
  const val = (u: number) => 0.45 + 0.18 * Math.sin(u * 0.9) + 0.1 * Math.sin(u * 2.7 + 1) + 0.05 * (kitRnd(Math.floor(u * 3), 7) - 0.5) + alerts.reduce((m, a) => m + Math.max(0, 0.35 - Math.abs(u - a * 3) * 0.25), 0);
  const pts = Array.from({length: N}, (_, i) => { const u = (t * 3) - (N - 1 - i) * 0.12; return `${30 + (i / (N - 1)) * pw},${110 + ph * (1 - cl(val(u)))}`; }).join(' ');
  const live = 0.5 + 0.5 * Math.sin(t * 8);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, background: '#0B1B3A', border: `6px solid ${INK4}`, boxShadow: '0 30px 60px rgba(11,27,58,0.35)', overflow: 'hidden', opacity: q * kitFade(t, out), transform: `translateY(${(1 - q) * 40}px)`}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(147,197,253,0.07) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(147,197,253,0.07) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px'}} />
    <div style={{position: 'absolute', left: 30, top: 26, right: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <span style={{fontFamily: MONO4, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: '#93C5FD'}}>{title}</span>
      <span style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#F87171'}}><span style={{width: 16, height: 16, borderRadius: 8, background: '#EF4444', opacity: live}} />TEMPS RÉEL</span>
    </div>
    <svg width={w} height={h} style={{position: 'absolute'}}>
      <polyline points={pts} fill="none" stroke="#38BDF8" strokeWidth={5} strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 6px #38BDF8)'}} />
      <line x1={30} y1={110 + ph * 0.25} x2={30 + pw} y2={110 + ph * 0.25} stroke="#F87171" strokeWidth={2} strokeDasharray="10 8" />
    </svg>
    <div style={{position: 'absolute', left: 30, right: 30, bottom: 26, display: 'flex', gap: 16}}>
      {alerts.map((a, i) => { const seen = t >= a, done = t >= a + 1.2; return <div key={i} style={{flex: 1, height: 84, borderRadius: 16, background: done ? 'rgba(34,197,94,0.15)' : seen ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.05)', border: `3px solid ${done ? '#22C55E' : seen ? '#EF4444' : 'rgba(255,255,255,0.12)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO4, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: done ? '#86EFAC' : seen ? '#FCA5A5' : '#64748B'}}>{done ? 'MAÎTRISÉ' : seen ? 'DÉTECTÉ' : 'VEILLE'}</div>; })}
    </div>
    {t >= ok && <div style={{position: 'absolute', right: 30, top: 70, transform: `scale(${Math.min(1.06, pop(t, ok, 30, 10, 170))})`, transformOrigin: '100% 0'}}><span style={{display: 'inline-block', background: '#22C55E', color: '#052E16', borderRadius: 12, padding: '8px 16px', fontFamily: ff, fontWeight: 900, fontSize: 30}}>Système robuste</span></div>}
  </div>;
};

/* ───────── 7. mot-titre lettre à lettre ───────── */
export const KineticWord: React.FC<{x: number; y: number; w: number; at: number; text: string; fs?: number; c?: string; under?: string; out?: number; ff?: string; stagger?: number}> = ({x, y, w, at, text, fs = 120, c = INK4, under = '#FFD43B', out, ff = FONT, stagger = 0.045}) => {
  const t = useT();
  if (!kitVis(t, at, out)) return null;
  const chars = Array.from(text);
  const uk = ramp(t, at + chars.length * stagger, at + chars.length * stagger + 0.6, easeInOut);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: kitFade(t, out)}}>
    <div style={{display: 'inline-block', position: 'relative'}}>
      <div style={{position: 'absolute', left: -10, right: -10, bottom: fs * 0.08, height: fs * 0.28, background: under, borderRadius: 8, transformOrigin: '0 50%', transform: `scaleX(${uk})`}} />
      {chars.map((ch, i) => { const k = Math.min(1.12, pop(t, at + i * stagger, 30, 9, 180)); return <span key={i} style={{position: 'relative', display: 'inline-block', fontFamily: ff, fontWeight: 900, fontSize: fs, color: c, letterSpacing: -1, transform: `translateY(${(1 - Math.min(1, k)) * fs * 0.6}px) scale(${k})`, opacity: k > 0 ? 1 : 0, whiteSpace: 'pre'}}>{ch}</span>; })}
    </div>
  </div>;
};
export const _k6 = [easeIn];
