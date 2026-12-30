/**
 * « Diagramme d'Ishikawa de A à Z » — capsule de 4 min 46 qui se résume au remplissage du diagramme, sur la voix off fournie
 * (30 décembre, 4 min 41). Le diagramme est tracé en grand, au fil de la voix : le problème s'écrit dans la tête du poisson
 * (à droite), la flèche principale se trace, les six branches des 6M apparaissent une à une (main d'œuvre, méthodes, matériel,
 * milieu, matières, mesure) et chaque cause s'écrit mot par mot quand la voix la prononce. Une caméra suit le stylo : zoom sur
 * la tête, puis sur chaque branche pendant son remplissage, recul sur le diagramme complet. Ensuite : vérification sur le
 * terrain (loupe), trois causes confirmées (cercle vert), actions correctives reliées à ces causes, puis « à vous de compléter ».
 * Décor du modèle UNIVERSNORMES : couverture, fond blanc quadrillé avec halo de couleur par partie, police Cambria / Caladea,
 * bordure barrière, logo et panneau PDCA, roues de Deming dans les coins, transitions « Iris de Deming » (à plat), ligne de
 * métro des étapes, bandeaux de références avec la preuve à garder, sous-titres à mot-clé, fuites de lumière, néon, mots-chocs.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {DIAG} from './diagram';
import {Bands, CrtOff, KeyCaptions, Leak, Metro, Neon, Progress, Ref, Slam, Station} from './old';

/* ═════════════ temps : la voix démarre à 1,0 s, après la couverture ═════════════ */
const P = 1.0;
const useS = () => useT() - P;
const OUTRO_AT = 281.5;
export const ISHIKAWA_CHANTIER_FRAMES = Math.round((OUTRO_AT + 4.8) * 30);
const NV = '#0D2B5E', INK = '#14213D', GR = '#2E9E46', RED = '#D7263D', MUTE = '#8A93A3';
const cl = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const sp = (t: number, at: number, k = 7, w = 13) => { const x = t - at; return x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x); };

/* ═════════════ géométrie du diagramme (unités du canevas) ═════════════ */
const W = 2200, H = 1560, SPY = 780, TAIL = 60, TIP = 1712;
const AX = [740, 1210, 1680];
const COL = ['#D7263D', '#1F5BD8', '#F28C28', '#2E9E46', '#7A3EB1', '#0D8A9E'];
const FR = [0.16, 0.36, 0.56, 0.76];
const TXT_W = 420;
type Pt = [number, number];
/** branche k : 0-2 en haut (gauche → droite), 3-5 en bas */
const brAttach = (k: number): Pt => [AX[k % 3], SPY];
const brEnd = (k: number): Pt => [AX[k % 3] - 340, k < 3 ? 150 : H - 150];
const causePt = (k: number, i: number): Pt => { const [ax, ay] = brAttach(k), [ex, ey] = brEnd(k); return [lerp(ex, ax, FR[i]), lerp(ey, ay, FR[i])]; };
/** centre du texte d'une cause (pour la caméra) */
const causeCenter = (k: number, i: number): Pt => { const [x, y] = causePt(k, i); return [x - 220, k < 3 ? y + 56 : y - 56]; };

/* ═════════════ caméra : centre (cx, cy) et échelle s ; le canevas est cadré entre l'en-tête et les sous-titres ═════════════ */
type Cam = [number, number, number];
const FY = 850;
const FULL: Cam = [1100, 780, 0.45];
const HEAD: Cam = [1900, 780, 1.2];
const BR = (k: number): Cam => [AX[k % 3] - 380, k < 3 ? 420 : H - 420, 1.2];
const CZ = (k: number, i: number): Cam => { const [x, y] = causeCenter(k, i); return [x, y + 30, 1.55]; };
/** déplacements : [début (voix), durée, cible, creux de zoom pendant le trajet] */
const MOVES: [number, number, Cam, number][] = [
  [27.0, 1.4, HEAD, 0], [45.0, 1.2, FULL, 0],
  [54.0, 1.4, BR(0), 0], [81.1, 1.4, BR(1), 0.35], [105.8, 1.4, BR(2), 0.35], [129.8, 1.6, BR(3), 0.45], [149.9, 1.4, BR(4), 0.35], [174.7, 1.4, BR(5), 0.35],
  [200.3, 1.4, FULL, 0],
  [227.2, 1.0, CZ(5, 0), 0], [232.6, 1.0, CZ(2, 3), 0.3], [237.6, 1.0, CZ(0, 0), 0.3], [243.2, 1.0, FULL, 0],
  [245.7, 0.6, CZ(5, 0), 0.2], [248.0, 0.6, CZ(2, 3), 0.2], [250.4, 0.6, CZ(0, 0), 0.2], [252.4, 1.0, FULL, 0],
  [257.4, 12.0, [1110, 780, 0.455], 0],
];
const camAt = (t: number): Cam => {
  let c: Cam = FULL;
  for (const [at, dur, to, dip] of MOVES) {
    if (t <= at) break;
    const k = eio(cl((t - at) / dur));
    c = [lerp(c[0], to[0], k), lerp(c[1], to[1], k), lerp(c[2], to[2], k) * (1 - dip * Math.sin(Math.PI * k))];
  }
  return c;
};
const toScreen = (c: Cam, p: Pt): Pt => [(p[0] - c[0]) * c[2] + 540, (p[1] - c[1]) * c[2] + FY];

/* ═════════════ petites briques ═════════════ */
/** trait tracé au stylo entre deux temps */
const Pen: React.FC<{d: string; a: number; b: number; c: string; w: number; dash?: string; op?: number}> = ({d, a, b, c, w, dash, op = 1}) => {
  const ts = useS();
  const k = prog(ts, a, b, easeInOut);
  if (k <= 0) return null;
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={dash ? undefined : `${k} 2`} style={dash ? {strokeDasharray: dash} : undefined} opacity={op * (dash ? k : 1)} />;
};
/** mots qui s'écrivent chacun à son temps dans la voix */
const Wr: React.FC<{w: readonly (readonly [string, number])[]; dim?: number}> = ({w, dim = 0}) => {
  const ts = useS();
  return <>{w.map(([t, at], i) => { const k = prog(ts, at - 0.05, at + 0.22, easeOut); return <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: k * (1 - 0.6 * dim), transform: `translateY(${(1 - k) * 10}px)`}}>{t}</span>; })}</>;
};
/** stylo qui suit l'écriture (pointe) */
const PenTip: React.FC<{x: number; y: number; o: number; c: string}> = ({x, y, o, c}) => o <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(-35)`} opacity={o}>
  <rect x={-7} y={-74} width={14} height={60} rx={4} fill={c} /><polygon points="-7,-14 7,-14 0,4" fill="#2B2F36" /><rect x={-7} y={-82} width={14} height={10} rx={3} fill="#1E2228" />
</g>;
const Check: React.FC<{at: number; s?: number}> = ({at, s = 46}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 9, 15)), d = prog(ts, at + 0.05, at + 0.35);
  return <div style={{width: s, height: s, borderRadius: s / 2, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, boxShadow: '0 4px 12px rgba(46,158,70,0.4)'}}><svg width={s * 0.7} height={s * 0.7} viewBox="0 0 40 40"><path d="M 8 21 L 17 30 L 33 11" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 2`} /></svg></div>;
};

/* ═════════════ les données (temps alignés sur la voix) ═════════════ */
const BRS = DIAG.branches;
/** causes confirmées sur le terrain : [branche, cause, temps du mot-clé, action corrective, temps de l'action] */
const CONF: [number, number, number, string, number][] = [
  [5, 0, 228.45, 'Renforcer les inspections des échafaudages', 246.07],
  [2, 3, 233.83, 'Installer les protections collectives adaptées', 248.32],
  [0, 0, 240.3, 'Former les travailleurs concernés', 250.72],
];
const isConf = (k: number, i: number) => CONF.some(([a, b]) => a === k && b === i);

/* ═════════════ le canevas du diagramme ═════════════ */
const Diagram: React.FC = () => {
  const ts = useS();
  const dimAll = prog(ts, 211.61, 212.4) * (1 - prog(ts, 269.13, 269.8));
  const introOut = 1 - prog(ts, 26.6, 27.4);
  const headK = prog(ts, 40.6, 42.2, easeInOut);
  const spineK = prog(ts, 45.73, 48.18, easeInOut);
  const ghost = (k: number) => prog(ts, 51.1 + k * 0.27, 51.4 + k * 0.27) * (1 - prog(ts, BRS[k].draw, BRS[k].draw + 0.5));
  const glowHead = prog(ts, 204.46, 204.8) * (1 - prog(ts, 205.6, 206.1));
  /* loupe de la vérification sur le terrain */
  const lens = prog(ts, 216.07, 216.4) * (1 - prog(ts, 226.0, 226.4));
  const LP: Pt[] = [[420, 330], [900, 360], [1360, 520], [1380, 1050], [930, 1180], [430, 1120], [420, 330]];
  const lu = cl((ts - 216.07) / 9.9) * (LP.length - 1), li = Math.min(LP.length - 2, Math.floor(lu)), lf = lu - li;
  const lx = lerp(LP[li][0], LP[li + 1][0], eio(lf)), ly = lerp(LP[li][1], LP[li + 1][1], eio(lf));
  return <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, fontFamily: SERIF}}>
    {/* ── introduction : le titre, le constat, les questions, les 6M ── */}
    {introOut > 0 && <div style={{position: 'absolute', inset: 0, opacity: introOut}}>
      <div style={{position: 'absolute', left: 200, width: 1800, top: 220, textAlign: 'center'}}>
        <div style={{fontWeight: 700, fontSize: 56, letterSpacing: 14, color: GR, opacity: prog(ts, 0.0, 0.5)}}>EXEMPLE PRATIQUE</div>
        <div style={{fontWeight: 900, fontSize: 110, color: NV, lineHeight: 1.1, marginTop: 10}}><Wr w={[['Comment', 1.6], ['remplir', 1.87], ['un', 2.21], ['diagramme', 2.32], ["d'Ishikawa", 2.7], ['de', 3.45], ['A', 3.6], ['à', 3.65], ['Z\u00a0?', 3.69]]} /></div>
      </div>
      {ts >= 5.3 && <div style={{position: 'absolute', left: 520, width: 1160, top: 660, padding: '40px 56px', boxSizing: 'border-box', background: '#FFF6C9', borderRadius: 18, boxShadow: '0 30px 60px rgba(14,42,92,0.18)', transform: `rotate(-1.5deg) scale(${Math.min(1.04, sp(ts, 5.3, 7, 11))})`, borderTop: '16px solid #F2C94C'}}>
        <div style={{fontWeight: 700, fontSize: 46, color: MUTE}}><Wr w={DIAG.intro.slice(0, 5)} /></div>
        <div style={{fontWeight: 900, fontSize: 70, color: RED, lineHeight: 1.12, marginTop: 10}}><Wr w={DIAG.intro.slice(5)} /></div>
      </div>}
      {([['travailleurs\u00a0?', DIAG.q_travailleurs, 300, 520], ['méthodes\u00a0?', DIAG['q_méthodes'], 1560, 520], ['équipements\u00a0?', DIAG['q_équipements'], 300, 1180], ['conditions de travail\u00a0?', DIAG.q_conditions, 1480, 1180]] as [string, number, number, number][]).map(([l, at, x, y]) => ts >= at && <div key={l} style={{position: 'absolute', left: x, top: y, fontWeight: 900, fontSize: 64, color: '#5D6B82', background: '#EEF2F8', borderRadius: 50, padding: '14px 40px', transform: `scale(${Math.min(1.06, sp(ts, at, 8, 14))}) rotate(${Math.sin(ts * 1.5 + x) * 2}deg)`, opacity: 1 - prog(ts, 19.0, 19.6)}}>{l}</div>)}
      {ts >= 25.3 && <div style={{position: 'absolute', left: 0, width: W, top: 1240, display: 'flex', justifyContent: 'center', gap: 34}}>{COL.map((c, i) => <div key={c} style={{width: 120, height: 120, borderRadius: 60, background: c, color: '#fff', fontWeight: 900, fontSize: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.08, sp(ts, 25.48 + i * 0.13, 9, 15))})`, boxShadow: '0 12px 24px rgba(14,42,92,0.2)'}}>M</div>)}</div>}
    </div>}

    {/* ── tracés : tête, flèche principale, branches, flèches des causes ── */}
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {/* tête du poisson : d'abord l'emplacement en pointillés, puis la tête tracée autour du problème */}
      {ts >= 28.2 && ts < 41.5 && <rect x={1745} y={600} width={420} height={360} rx={30} fill="none" stroke="#B7C2D3" strokeWidth={6} strokeDasharray="22 16" opacity={prog(ts, 28.2, 28.8) * (1 - prog(ts, 40.8, 41.5))} />}
      {headK > 0 && <path d="M 1728 535 Q 2190 545 2190 780 Q 2190 1015 1728 1025 Q 1700 780 1728 535 Z" fill="#FDEDEE" fillOpacity={cl(headK * 1.3 - 0.3)} stroke={NV} strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray={`${headK} 2`} />}
      {glowHead > 0 && <path d="M 1728 535 Q 2190 545 2190 780 Q 2190 1015 1728 1025 Q 1700 780 1728 535 Z" fill="none" stroke={RED} strokeWidth={26} opacity={0.45 * glowHead} />}
      {/* arête principale (flèche vers le problème) */}
      {spineK > 0 && <><path d={`M ${TAIL} ${SPY} L ${lerp(TAIL, TIP, spineK)} ${SPY}`} stroke={NV} strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${TAIL - 30} ${SPY - 70} L ${TAIL + 40} ${SPY} L ${TAIL - 30} ${SPY + 70}`} fill="none" stroke={NV} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={prog(ts, 45.73, 46.1)} />
        {spineK > 0.97 && <polygon points={`${TIP - 10},${SPY - 34} ${TIP + 40},${SPY} ${TIP - 10},${SPY + 34}`} fill={NV} />}</>}
      {/* emplacements des six branches (pointillés) */}
      {BRS.map((_, k) => { const g = ghost(k); const [ax, ay] = brAttach(k), [ex, ey] = brEnd(k); return g > 0 && <g key={`g${k}`} opacity={g}><line x1={ex} y1={ey} x2={ax} y2={ay} stroke={COL[k]} strokeWidth={6} strokeDasharray="18 14" opacity={0.5} /><circle cx={ex} cy={ey + (k < 3 ? -50 : 50)} r={36} fill={COL[k]} opacity={0.35} /><text x={ex} y={ey + (k < 3 ? -50 : 50) + 14} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={40} fill="#fff">M</text></g>; })}
      {/* branches */}
      {BRS.map((b, k) => { const [ax, ay] = brAttach(k), [ex, ey] = brEnd(k); const ck = prog(ts, b.check, b.check + 0.3) * (1 - prog(ts, b.check + 0.6, b.check + 1.2)); const ang = Math.atan2(ay - ey, ax - ex); const hx = ax - Math.cos(ang) * 6, hy = ay - Math.sin(ang) * 6; return <g key={`b${k}`}>
        <Pen d={`M ${ex} ${ey} L ${ax} ${ay}`} a={b.draw} b={b.draw + 0.8} c={COL[k]} w={12 + 8 * ck} />
        {ts >= b.draw + 0.8 && <polygon points={`${hx - Math.cos(ang - 0.45) * 40},${hy - Math.sin(ang - 0.45) * 40} ${hx},${hy} ${hx - Math.cos(ang + 0.45) * 40},${hy - Math.sin(ang + 0.45) * 40}`} fill={COL[k]} />}
        {b.causes.map((w, i) => { const [px, py] = causePt(k, i); const a = w[0][1] - 0.35; return <g key={i}>
          <Pen d={`M ${px - TXT_W - 10} ${py} L ${px - 6} ${py}`} a={a} b={a + 0.3} c={COL[k]} w={5} />
          {ts >= a + 0.3 && <polygon points={`${px - 26},${py - 12} ${px - 4},${py} ${px - 26},${py + 12}`} fill={COL[k]} />}
        </g>; })}
      </g>; })}
    </svg>

    {/* ── textes : problème, familles, causes ── */}
    <div style={{position: 'absolute', left: 1760, width: 400, top: 600, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontWeight: 900, fontSize: 44, lineHeight: 1.12, color: RED}}><div><Wr w={DIAG.problem} /></div></div>
    {ts >= 43.6 && <div style={{position: 'absolute', left: 1830, top: 440, background: NV, color: '#fff', fontWeight: 700, fontSize: 34, letterSpacing: 5, padding: '8px 24px', borderRadius: 12, transform: `scale(${Math.min(1.06, sp(ts, 43.6, 8, 14))})`}}>LE PROBLÈME</div>}
    {BRS.map((b, k) => { const [ex, ey] = brEnd(k); const top = k < 3; const pulse = prog(ts, 206.08 + k * 0.2, 206.3 + k * 0.2) * (1 - prog(ts, 206.6 + k * 0.2, 207.0 + k * 0.2)); const q = ts >= 271.94 + k * 0.15; return ts >= b.label && <div key={`l${k}`} style={{position: 'absolute', left: ex - 175, width: 350, top: top ? ey - 92 : ey + 18, height: 76, borderRadius: 18, background: COL[k], color: '#fff', fontWeight: 900, fontSize: 40, letterSpacing: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 10px 24px ${COL[k]}55`, transform: `scale(${Math.min(1.06, sp(ts, b.label, 8, 13)) * (1 + 0.08 * pulse)})`}}>
      {b.name}
      <div style={{position: 'absolute', right: -22, top: -22}}><Check at={b.check} s={50} /></div>
      {q && <div style={{position: 'absolute', left: -30, top: top ? 64 : -34, width: 66, height: 66, borderRadius: 33, background: '#fff', border: `5px dashed ${COL[k]}`, color: COL[k], fontWeight: 900, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.08, sp(ts, 271.94 + k * 0.15, 9, 15)) * (1 + 0.06 * Math.sin(ts * 6 + k))})`}}>?</div>}
    </div>; })}
    {BRS.map((b, k) => b.causes.map((w, i) => { const [px, py] = causePt(k, i); const conf = isConf(k, i); const cf = CONF.find(([a, c]) => a === k && c === i); const ck = cf ? prog(ts, cf[2], cf[2] + 0.3) : 0; const flash = prog(ts, 208.45, 208.7) * (1 - prog(ts, 209.2, 209.7)); return <div key={`c${k}${i}`} style={{position: 'absolute', left: px - TXT_W - 14, width: TXT_W, ...(k < 3 ? {top: py + 8} : {bottom: H - py + 8}), textAlign: 'right', fontWeight: 700, fontSize: 30, lineHeight: 1.15, color: ck > 0.5 ? GR : INK, transform: `scale(${1 + 0.05 * flash})`, transformOrigin: k < 3 ? '100% 0%' : '100% 100%'}}>
      <Wr w={w} dim={conf && ck > 0 ? 0 : dimAll} />
    </div>; }))}
    {/* causes confirmées : cercle vert, tampon, puis drapeau de l'action */}
    {CONF.map(([k, i, at, , aAt]) => { if (ts < at) return null; const [cx, cy] = causeCenter(k, i); const r = prog(ts, at, at + 0.5, easeOut); const flag = prog(ts, 252.64, 253.0); return <React.Fragment key={`k${k}${i}`}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}><ellipse cx={cx} cy={cy} rx={250} ry={78} fill="none" stroke={GR} strokeWidth={8} pathLength={1} strokeDasharray={`${r} 2`} /></svg>
      <div style={{position: 'absolute', left: cx - 120, top: cy - 140, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 0.1, at + 0.35))})`, opacity: prog(ts, at + 0.1, at + 0.25), border: `6px double ${GR}`, borderRadius: 10, padding: '2px 16px', background: 'rgba(255,255,255,0.95)', fontWeight: 900, fontSize: 32, color: GR, letterSpacing: 3}}>CONFIRMÉE</div>
      {flag > 0 && <div style={{position: 'absolute', left: cx + 160, top: cy + 30, transform: `scale(${Math.min(1.08, sp(ts, 252.64, 9, 15))})`, background: GR, color: '#fff', fontWeight: 900, fontSize: 28, padding: '6px 16px', borderRadius: 12, whiteSpace: 'nowrap', opacity: cl(flag * 1.5)}}>ACTION</div>}
      {void aAt}
    </React.Fragment>; })}
    {/* loupe : vérification sur le terrain */}
    {lens > 0 && <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}} opacity={lens}><g transform={`translate(${lx} ${ly})`}><circle r={110} fill="rgba(210,230,255,0.25)" stroke={NV} strokeWidth={16} /><line x1={78} y1={78} x2={170} y2={170} stroke={NV} strokeWidth={30} strokeLinecap="round" /></g></svg>}
    {/* stylo qui suit l'écriture de la cause en cours */}
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      {(() => {
        for (let k = 0; k < BRS.length; k++) for (let i = 0; i < 4; i++) {
          const w = BRS[k].causes[i]; const a = w[0][1] - 0.4, b = w[w.length - 1][1] + 0.5;
          if (ts >= a && ts <= b) { const [px, py] = causePt(k, i); const u = cl((ts - a) / (b - a)); return <PenTip x={px - TXT_W + u * (TXT_W - 20)} y={k < 3 ? py + 46 : py - 18} o={prog(ts, a, a + 0.15) * (1 - prog(ts, b - 0.15, b))} c={COL[k]} />; }
        }
        if (ts >= 36.3 && ts <= 39.6) { const u = cl((ts - 36.3) / 3.3); return <PenTip x={1790 + u * 340} y={700 + Math.floor(u * 4) * 50} o={1 - prog(ts, 39.4, 39.6)} c={RED} />; }
        return null;
      })()}
    </svg>
  </div>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ; avancement des 6M ═════════════ */
const o = (v: number) => v + P;
const CHAP: [number, string, string][] = [[0, '', 'EXEMPLE PRATIQUE · CHUTES DE HAUTEUR'], [o(27.32), '01', 'IDENTIFIER LE PROBLÈME'], [o(45.37), '01', 'LA FLÈCHE PRINCIPALE ET LES 6M'],
  [o(54.34), '02', "LA MAIN D'ŒUVRE"], [o(81.38), '03', 'LES MÉTHODES'], [o(106.05), '04', 'LE MATÉRIEL'], [o(130.11), '05', 'LE MILIEU'], [o(150.16), '06', 'LES MATIÈRES'], [o(175.0), '07', 'LA MESURE'],
  [o(200.58), '', 'LE DIAGRAMME EST REMPLI'], [o(214.97), '08', 'VÉRIFIER SUR LE TERRAIN'], [o(243.31), '', 'LES ACTIONS CORRECTIVES'], [o(257.52), '', 'À RETENIR'], [o(271.23), '', 'ET VOUS ?']];
/** PDCA : planifier (problème et analyse des causes), vérifier (terrain), faire (actions), agir (retenir) */
const AT_PDCA: [number, number][] = [[0, 0], [o(214.97), 2], [o(243.31), 1], [o(257.52), 3]];
const NBK = '#111';
const Header: React.FC = () => {
  const t = useT(), ts = useS();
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
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 240, display: 'flex', justifyContent: 'center', gap: 14, opacity: prog(ts, 45.4, 46.0)}}>
      {BRS.map((b, k) => { const done = ts >= b.check, on = ts >= b.label; return <div key={k} style={{width: 24, height: 24, borderRadius: 12, background: done ? COL[k] : '#fff', border: `4px solid ${on || done ? COL[k] : '#D6DDE8'}`, transform: `scale(${done ? Math.min(1.15, sp(ts, b.check, 9, 15)) : 1})`}} />; })}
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
const PART_C: [number, string][] = [[0, RED], [27.32, NV], [54.34, COL[0]], [81.38, COL[1]], [106.05, COL[2]], [130.11, COL[3]], [150.16, COL[4]], [175.0, COL[5]], [200.58, NV], [214.97, GR], [243.31, GR]];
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
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Problème', at: o(27.32)}, {n: '2', s: "Main d'œuvre", at: o(54.34)}, {n: '3', s: 'Méthodes', at: o(81.38)}, {n: '4', s: 'Matériel', at: o(106.05)},
  {n: '5', s: 'Milieu', at: o(130.11)}, {n: '6', s: 'Matières', at: o(150.16)}, {n: '7', s: 'Mesure', at: o(175.0)}, {n: '8', s: 'Terrain', at: o(214.97)}, {n: '★', s: 'Actions', at: o(243.31)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(54.34) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives'], ['ISO 9001', 'ISO 9001:2015, § 10.2.1 b)', 'Rechercher les causes de la non-conformité']], 'Formulation écrite du problème'],
  [o(54.34) + 1.2, o(106.05) - 0.8, [['Code du travail', 'Art. R4141-13', 'Formation à la sécurité, pratique et appropriée'], ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention']], 'Analyse des risques des travaux en hauteur'],
  [o(106.05) + 1.2, o(175.0) - 0.8, [['Code du travail', 'Art. R4323-58 à R4323-90', 'Travaux temporaires en hauteur'], ['Code du travail', 'Art. R4323-59', 'Protection collective contre les chutes : garde-corps']], 'Registre des vérifications des équipements'],
  [o(175.0) + 1.2, o(243.31) - 0.8, [['Arrêté', 'Arrêté du 21 décembre 2004', 'Vérifications des échafaudages'], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], 'Rapports de vérification des échafaudages'],
  [o(243.31) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Actions correctives'], ['ISO 9001', 'ISO 9001:2015, § 10.2.1 c)', 'Mettre en œuvre toutes les actions requises']], "Plan d'actions correctives suivi"],
];
const IRIS: [number, string, string, string, number][] = [[o(27.0), '01', 'Identifier le problème', '', 0], [o(53.95), '02', 'Les 6M, branche par branche', '', 1], [o(200.25), '03', 'Le diagramme rempli', '', 2],
  [o(214.7), '04', 'Vérifier sur le terrain', '', 3], [o(243.0), '05', 'Les actions correctives', '', 0], [o(257.3), '06', 'À retenir', '', 1]];
const LEAK = [27.0, 45.0, 53.95, 81.1, 105.8, 129.8, 149.9, 174.7, 200.25, 214.7, 243.0, 257.3];
const NEON: [number, string][] = [[28.2, NV], [54.9, COL[0]], [81.5, COL[1]], [106.2, COL[2]], [130.3, COL[3]], [150.3, COL[4]], [175.2, COL[5]], [215.6, GR], [243.9, GR]];
const SLAM: [number, string, string][] = [[29.1, 'LE PROBLÈME', RED], [52.74, '6M', NV], [202.41, 'REMPLI', GR], [210.63, 'ATTENTION', RED], [226.26, 'CONFIRMÉES', GR]];

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MÉTHODE DES 6M · EXEMPLE PRATIQUE</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 415, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 96, lineHeight: 1.02, color: NV}}>Le diagramme<br />d'Ishikawa de A à Z</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Les chutes de hauteur sur chantier</div></div>
  <svg width={1080} height={620} viewBox="0 0 1080 620" style={{position: 'absolute', left: 0, top: 760}}>
    <line x1={90} y1={310} x2={800} y2={310} stroke={NV} strokeWidth={14} strokeLinecap="round" />
    <path d="M 812 170 Q 1010 175 1010 310 Q 1010 445 812 450 Q 800 310 812 170 Z" fill="#FDEDEE" stroke={NV} strokeWidth={10} />
    <text x={905} y={300} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={34} fill={RED}>Chutes</text>
    <text x={905} y={340} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={34} fill={RED}>de hauteur</text>
    {COL.map((c, k) => { const ax = [330, 530, 730][k % 3], ex = ax - 150, ey = k < 3 ? 70 : 550; return <g key={c}><line x1={ex} y1={ey} x2={ax} y2={310} stroke={c} strokeWidth={10} strokeLinecap="round" /><circle cx={ex} cy={ey} r={34} fill={c} /><text x={ex} y={ey + 13} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={36} fill="#fff">M</text>{[0.35, 0.65].map((f) => <line key={f} x1={ex + f * 150 - 120} y1={ey + f * (310 - ey)} x2={ex + f * 150 - 8} y2={ey + f * (310 - ey)} stroke={c} strokeWidth={5} strokeLinecap="round" />)}</g>; })}
  </svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: '#7E8796'}}>problème · 6 familles · <span style={{color: GOLD}}>24 causes</span> · vérification · actions</div>
</CoverWipe>;
const GOLD = '#D4A017';

/* ═════════════ cartes des actions correctives (reliées à la cause confirmée) ═════════════ */
const Actions: React.FC = () => {
  const ts = useS();
  const cam = camAt(ts);
  return <AbsoluteFill style={{zIndex: 60, pointerEvents: 'none'}}>
    {CONF.map(([k, i, , l, at], n) => { const nxt = n < 2 ? CONF[n + 1][4] - 0.3 : 252.4; if (ts < at || ts > nxt + 0.3) return null; const q = prog(ts, at, at + 0.3) * (1 - prog(ts, nxt, nxt + 0.3)); const [sx, sy] = toScreen(cam, causeCenter(k, i)); return <React.Fragment key={l}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} opacity={q}><line x1={540} y1={1215} x2={sx} y2={sy + 70} stroke={GR} strokeWidth={6} strokeDasharray="14 10" /><circle cx={sx} cy={sy + 70} r={10} fill={GR} /></svg>
      <div style={{position: 'absolute', left: 90, width: 900, top: 1215, opacity: q, transform: `translateY(${(1 - q) * 30}px)`, background: '#fff', border: `5px solid ${GR}`, borderRadius: 26, padding: '18px 26px', boxSizing: 'border-box', boxShadow: '0 16px 36px rgba(46,158,70,0.25)', fontFamily: SERIF}}>
        <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: GR}}>ACTION CORRECTIVE {n + 1}</div>
        <div style={{fontWeight: 900, fontSize: 40, color: INK, lineHeight: 1.12, marginTop: 4}}>{l}</div>
      </div>
    </React.Fragment>; })}
  </AbsoluteFill>;
};

/* ═════════════ à retenir et « à vous » (au-dessus du diagramme complet) ═════════════ */
const Retenir: React.FC = () => {
  const ts = useS();
  const pill = (at: number, out: number, y: number, c: string, children: React.ReactNode, strike?: boolean) => { if (ts < at || ts > out + 0.3) return null; const k = Math.min(1.06, sp(ts, at, 8, 13)); return <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: cl(k * 1.4) * (1 - prog(ts, out, out + 0.3))}}><div style={{position: 'relative', fontFamily: SERIF, fontWeight: 900, fontSize: 42, color: '#fff', background: c, borderRadius: 40, padding: '12px 34px', transform: `scale(${0.8 + 0.2 * k})`, boxShadow: `0 12px 28px ${c}55`}}>{children}{strike && <div style={{position: 'absolute', left: 20, right: 20, top: '52%', height: 7, background: '#fff', transformOrigin: '0 50%', transform: `scaleX(${prog(ts, at + 0.3, at + 0.6)})`}} />}</div></div>; };
  return <AbsoluteFill style={{zIndex: 60, pointerEvents: 'none'}}>
    {pill(265.61, 270.6, 320, RED, 'Désigner un coupable', true)}
    {pill(267.52, 270.6, 420, GR, 'Rechercher méthodiquement les causes')}
    {pill(274.54, 280.4, 360, NV, <span style={{display: 'flex', alignItems: 'center', gap: 14}}><svg width={46} height={42} viewBox="0 0 46 42"><path d="M 6 4 L 40 4 Q 44 4 44 8 L 44 26 Q 44 30 40 30 L 18 30 L 8 39 L 10 30 L 6 30 Q 2 30 2 26 L 2 8 Q 2 4 6 4 Z" fill="#fff" /></svg>Vos causes en commentaire</span>)}
  </AbsoluteFill>;
};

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
const CUES = [
  {at: o(1.6), s: 'soft-whoosh', v: 0.3, dur: 1}, {at: o(5.3), s: 'page', v: 0.4}, ...[14.55, 15.42, 16.26, 17.21].map((a) => ({at: o(a), s: 'sfx/pop', v: 0.25})), ...[0, 1, 2, 3, 4, 5].map((i) => ({at: o(25.48 + i * 0.13), s: 'sfx/pop', v: 0.22})),
  ...MOVES.map(([a]) => ({at: o(a), s: 'soft-whoosh', v: 0.18, dur: 1})),
  {at: o(36.4), s: 'stylo', v: 0.35, dur: 3}, {at: o(40.6), s: 'stylo', v: 0.35, dur: 1.6}, {at: o(43.6), s: 'sfx/pop', v: 0.3}, {at: o(45.73), s: 'stylo', v: 0.4, dur: 2.4}, {at: o(48.1), s: 'sfx/thud', v: 0.3},
  ...[0, 1, 2, 3, 4, 5].map((k) => ({at: o(51.1 + k * 0.27), s: 'sfx/click', v: 0.2})),
  ...BRS.flatMap((b) => [{at: o(b.draw), s: 'stylo', v: 0.4, dur: 0.9}, {at: o(b.label), s: 'sfx/pop', v: 0.3}, {at: o(b.check), s: 'validation', v: 0.3},
    ...b.causes.map((w) => ({at: o(w[0][1] - 0.35), s: 'stylo', v: 0.28, dur: Math.min(2.2, w[w.length - 1][1] - w[0][1] + 0.6)}))]),
  {at: o(216.07), s: 'sfx/swish', v: 0.25}, ...CONF.flatMap(([, , a, , b]) => [{at: o(a + 0.1), s: 'tampon', v: 0.35}, {at: o(b), s: 'notification', v: 0.25}]),
  {at: o(265.61), s: 'sfx/thud', v: 0.25}, {at: o(267.52), s: 'validation', v: 0.3}, {at: o(271.94), s: 'sfx/pop', v: 0.22}, {at: o(274.54), s: 'notification', v: 0.3},
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})),
  {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3},
];

export const IshikawaChantier: React.FC = () => {
  const ts = useT() - P;
  const cam = camAt(ts);
  return <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    {/* tableau blanc quadrillé */}
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(13,43,94,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(13,43,94,0.05) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `${(-cam[0] * cam[2]) % 60}px ${(-cam[1] * cam[2]) % 60}px`}} />
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${540 - cam[0] * cam[2]}px, ${FY - cam[1] * cam[2]}px) scale(${cam[2]})`}}><Diagram /></div>
    </AbsoluteFill>
    <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(255,255,255,0.96) 0px, rgba(255,255,255,0.92) 262px, rgba(255,255,255,0) 330px, rgba(255,255,255,0) 1330px, rgba(255,255,255,0.9) 1395px, rgba(255,255,255,0.96) 1920px)'}} />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <Actions />
    <Retenir />
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} lite /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-ishikawa-chantier.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>;
};
