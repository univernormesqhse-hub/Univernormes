/**
 * « Diagramme d'Ishikawa de A à Z » — capsule de 4 min 46 qui se résume au remplissage du diagramme, sur la voix off fournie
 * (30 décembre, 4 min 41). Le diagramme est tracé en grand, au fil de la voix : le problème s'écrit dans la tête du poisson
 * (à droite), la flèche principale se trace, les six branches des 6M apparaissent une à une (main d'œuvre, méthodes, matériel,
 * milieu, matières, mesure) et chaque cause s'écrit mot par mot quand la voix la prononce. Une caméra suit le stylo : zoom sur
 * la tête, puis sur chaque branche pendant son remplissage, recul sur le diagramme complet. Ensuite : vérification sur le
 * terrain (loupe), trois causes confirmées (cercle vert), actions correctives reliées à ces causes, puis « à vous de compléter ».
 * Modèle conservé au minimum : fond blanc quadrillé, police Cambria / Caladea, bordure barrière, logo, étape en cours, sous-titres.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {CAMBRIA_CSS, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {DIAG} from './diagram';
import {CrtOff, KeyCaptions, Progress} from './old';

/* ═════════════ temps : la voix démarre à 0,5 s ═════════════ */
const P = 0.5;
const useS = () => useT() - P;
const OUTRO_AT = 281.0;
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
const FY = 930;
const FULL: Cam = [1100, 780, 0.45];
const HEAD: Cam = [1900, 780, 1.3];
const BR = (k: number): Cam => [AX[k % 3] - 380, k < 3 ? 420 : H - 420, 1.3];
const CZ = (k: number, i: number): Cam => { const [x, y] = causeCenter(k, i); return [x, y + 30, 1.55]; };
/** déplacements : [début (voix), durée, cible, creux de zoom pendant le trajet] */
const MOVES: [number, number, Cam, number][] = [
  [27.0, 1.4, HEAD, 0], [45.0, 1.2, FULL, 0],
  [54.0, 1.4, BR(0), 0], [81.1, 1.4, BR(1), 0.35], [105.8, 1.4, BR(2), 0.35], [129.8, 1.6, BR(3), 0.45], [149.9, 1.4, BR(4), 0.35], [174.7, 1.4, BR(5), 0.35],
  [200.3, 1.4, FULL, 0],
  [227.2, 1.0, CZ(5, 0), 0], [232.6, 1.0, CZ(2, 3), 0.3], [237.6, 1.0, CZ(0, 0), 0.3], [243.2, 1.0, FULL, 0],
  [245.7, 0.6, CZ(5, 0), 0.2], [248.0, 0.6, CZ(2, 3), 0.2], [250.4, 0.6, CZ(0, 0), 0.2], [252.4, 1.0, FULL, 0],
  [257.4, 12.0, [1100, 780, 0.5], 0],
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

/* ═════════════ en-tête : logo, étape en cours, avancement des 6M ═════════════ */
const STEPS: [number, string][] = [[0, 'EXEMPLE PRATIQUE · CHUTES DE HAUTEUR'], [27.32, 'ÉTAPE 1 · IDENTIFIER LE PROBLÈME'], [45.37, 'LA FLÈCHE PRINCIPALE ET LES 6M'],
  [54.34, "ÉTAPE 2 · LA MAIN D'ŒUVRE"], [81.38, 'ÉTAPE 3 · LES MÉTHODES'], [106.05, 'ÉTAPE 4 · LE MATÉRIEL'], [130.11, 'ÉTAPE 5 · LE MILIEU'], [150.16, 'ÉTAPE 6 · LES MATIÈRES'], [175.0, 'ÉTAPE 7 · LA MESURE'],
  [200.58, 'LE DIAGRAMME EST REMPLI'], [214.97, 'ÉTAPE 8 · VÉRIFIER SUR LE TERRAIN'], [243.31, 'LES ACTIONS CORRECTIVES'], [257.52, 'À RETENIR'], [271.23, 'ET VOUS ?']];
const Header: React.FC = () => {
  const ts = useS(), t = useT();
  if (t > OUTRO_AT - 0.45) return null;
  const st = STEPS.reduce((a, s) => (ts >= s[0] ? s : a), STEPS[0]);
  const since = ts - st[0];
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: prog(t, 0.2, 0.6)}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: prog(t, 0.4, 0.9)}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: NV, background: '#fff', borderRadius: 14, padding: '8px 20px', boxShadow: '0 4px 14px rgba(20,33,61,0.1)', transform: `scale(${1 + 0.06 * Math.max(0, 1 - since / 0.4)})`}}>{st[1]}</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 246, display: 'flex', justifyContent: 'center', gap: 14, opacity: prog(ts, 45.4, 46.0)}}>
      {BRS.map((b, k) => { const done = ts >= b.check, on = ts >= b.label; return <div key={k} style={{width: 26, height: 26, borderRadius: 13, background: done ? COL[k] : '#fff', border: `4px solid ${on || done ? COL[k] : '#D6DDE8'}`, transform: `scale(${done ? Math.min(1.15, sp(ts, b.check, 9, 15)) : 1})`}} />; })}
    </div>
  </AbsoluteFill>;
};

/* ═════════════ cartes des actions correctives (reliées à la cause confirmée) ═════════════ */
const Actions: React.FC = () => {
  const ts = useS();
  const cam = camAt(ts);
  return <AbsoluteFill style={{zIndex: 60, pointerEvents: 'none'}}>
    {CONF.map(([k, i, , l, at], n) => { const nxt = n < 2 ? CONF[n + 1][4] - 0.3 : 252.4; if (ts < at || ts > nxt + 0.3) return null; const q = prog(ts, at, at + 0.3) * (1 - prog(ts, nxt, nxt + 0.3)); const [sx, sy] = toScreen(cam, causeCenter(k, i)); return <React.Fragment key={l}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} opacity={q}><line x1={540} y1={1330} x2={sx} y2={sy + 70} stroke={GR} strokeWidth={6} strokeDasharray="14 10" /><circle cx={sx} cy={sy + 70} r={10} fill={GR} /></svg>
      <div style={{position: 'absolute', left: 90, width: 900, top: 1330, opacity: q, transform: `translateY(${(1 - q) * 30}px)`, background: '#fff', border: `5px solid ${GR}`, borderRadius: 26, padding: '18px 26px', boxSizing: 'border-box', boxShadow: '0 16px 36px rgba(46,158,70,0.25)', fontFamily: SERIF}}>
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
const o = (v: number) => v + P;
const CUES = [
  {at: o(1.6), s: 'soft-whoosh', v: 0.3, dur: 1}, {at: o(5.3), s: 'page', v: 0.4}, ...[14.55, 15.42, 16.26, 17.21].map((a) => ({at: o(a), s: 'sfx/pop', v: 0.25})), ...[0, 1, 2, 3, 4, 5].map((i) => ({at: o(25.48 + i * 0.13), s: 'sfx/pop', v: 0.22})),
  ...MOVES.map(([a]) => ({at: o(a), s: 'soft-whoosh', v: 0.18, dur: 1})),
  {at: o(36.4), s: 'stylo', v: 0.35, dur: 3}, {at: o(40.6), s: 'stylo', v: 0.35, dur: 1.6}, {at: o(43.6), s: 'sfx/pop', v: 0.3}, {at: o(45.73), s: 'stylo', v: 0.4, dur: 2.4}, {at: o(48.1), s: 'sfx/thud', v: 0.3},
  ...[0, 1, 2, 3, 4, 5].map((k) => ({at: o(51.1 + k * 0.27), s: 'sfx/click', v: 0.2})),
  ...BRS.flatMap((b) => [{at: o(b.draw), s: 'stylo', v: 0.4, dur: 0.9}, {at: o(b.label), s: 'sfx/pop', v: 0.3}, {at: o(b.check), s: 'validation', v: 0.3},
    ...b.causes.map((w) => ({at: o(w[0][1] - 0.35), s: 'stylo', v: 0.28, dur: Math.min(2.2, w[w.length - 1][1] - w[0][1] + 0.6)}))]),
  {at: o(216.07), s: 'sfx/swish', v: 0.25}, ...CONF.flatMap(([, , a, , b]) => [{at: o(a + 0.1), s: 'tampon', v: 0.35}, {at: o(b), s: 'notification', v: 0.25}]),
  {at: o(265.61), s: 'sfx/thud', v: 0.25}, {at: o(267.52), s: 'validation', v: 0.3}, {at: o(271.94), s: 'sfx/pop', v: 0.22}, {at: o(274.54), s: 'notification', v: 0.3},
  {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3},
];

export const IshikawaChantier: React.FC = () => {
  const ts = useT() - P;
  const cam = camAt(ts);
  return <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    {/* tableau blanc quadrillé */}
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(13,43,94,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(13,43,94,0.05) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `${(-cam[0] * cam[2]) % 60}px ${(-cam[1] * cam[2]) % 60}px`}} />
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${540 - cam[0] * cam[2]}px, ${FY - cam[1] * cam[2]}px) scale(${cam[2]})`}}><Diagram /></div>
    </AbsoluteFill>
    <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(255,255,255,0.96) 0px, rgba(255,255,255,0.92) 250px, rgba(255,255,255,0) 330px, rgba(255,255,255,0) 1540px, rgba(255,255,255,0.92) 1620px, rgba(255,255,255,0.96) 1920px)'}} />
    <Actions />
    <Retenir />
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={0.4} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-ishikawa-chantier.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>;
};
