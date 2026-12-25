import React from 'react';
import {AbsoluteFill, Audio, Img, random, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, INK, Insigne, lerp, MUTE, NV, o, Obj, Persona, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, Tile, Title, useS, WideCard,
} from './kit';

/**
 * « Coût de la non-qualité » (voix de 4 min 18) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » et la mise en scène pédagogique en six séquences :
 * accroche (ligne d'embouteillage qui rejette des bouteilles, argent qui fuit, iceberg des pertes cachées),
 * explication (les quatre familles de coûts), schéma (parcours du produit avant / après la livraison, diagramme de Pareto),
 * exigences (services à associer, données fiables, règles de calcul), terrain (usine de jus, cas pratique de la machine mal réglée),
 * audit (grille des huit preuves) et méthode (les sept étapes, avec le calcul 450 000 + 200 000 + 150 000 = 800 000 FCFA).
 * Une couleur et un insigne par famille de coûts : prévention en vert, évaluation en bleu, défaillance interne en orange, défaillance externe en rouge.
 * Les images réelles demandées (`livraisons/cout-non-qualite-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 26.6, I2 = 73.5, I3 = 142.5, I4 = 186.5, I5 = 219.3, END = 257.6;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 258.5, X1 = 265.0, X2 = 272.0, X3 = 280.7;
const OUTRO_AT = o(X3);
export const COUT_NON_QUALITE_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const PC = DOM.p.c, EC = DOM.e.c, IC = DOM.i.c, XC = DOM.x.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Comprendre les coûts', '', 0], [o(I2), '02', 'Identifier, collecter, calculer', '', 1], [o(I3), '03', 'Analyser, agir, mesurer', '', 2],
  [o(I4), '04', "Les preuves d'audit", '', 3], [o(I5), '05', 'Cas pratique', '', 0]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · LES PERTES CACHÉES'], [o(19.8), '', "ACCROCHE · L'APPROCHE"], [o(I1), '01', 'ÉTAPE 1 · COMPRENDRE LES COÛTS'], [o(I1 + 1.15), '01', 'EXPLICATION · LES QUATRE FAMILLES'],
  [o(52.6), '01', 'SCHÉMA · AVANT OU APRÈS LA LIVRAISON'], [o(I2), '02', 'ÉTAPES 2 À 4'], [o(I2 + 1.15), '02', "TERRAIN · L'USINE DE JUS"], [o(91.6), '02', 'EXIGENCES · DES DONNÉES FIABLES'],
  [o(106.0), '02', 'MÉTHODE · LE CALCUL'], [o(132.3), '02', 'EXIGENCES · LES RÈGLES DE CALCUL'], [o(I3), '03', 'ÉTAPES 5 À 7'], [o(I3 + 1.15), '03', 'SCHÉMA · LE DIAGRAMME DE PARETO'],
  [o(160.2), '03', "MÉTHODE · LE PLAN D'AMÉLIORATION"], [o(175.1), '03', 'MÉTHODE · MESURER LES RÉSULTATS'], [o(I4), '04', "AUDIT · LES PREUVES"], [o(202.3), '04', 'LES ERREURS FRÉQUENTES'],
  [o(I5), '05', 'CAS PRATIQUE'], [o(I5 + 1.15), '05', 'TERRAIN · CAS PRATIQUE'], [o(238.4), '05', 'À RETENIR'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, EC], [I2, IC], [I3, GR], [I4, NV], [I5, GOLD], [X0, NV]];
const NB = '\u00a0';
/** 450000 → « 450 000 » (espace insécable) */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);

/* ═════════════ petites briques propres à la capsule ═════════════ */
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
const PopI: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  if (ts < at) return <div style={{visibility: 'hidden'}}>{children}</div>;
  const k = Math.min(1.06, sp(ts, at));
  return <div style={{transform: `scale(${0.35 + 0.65 * k})`, opacity: cl(prog(ts, at, at + 0.2))}}>{children}</div>;
};
const Row: React.FC<{y: number; gap?: number; children: React.ReactNode}> = ({y, gap = 18, children}) => <div style={{position: 'absolute', left: 40, right: 40, top: y, display: 'flex', justifyContent: 'center', alignItems: 'center', gap, flexWrap: 'wrap'}}>{children}</div>;
const KeyCard: React.FC<{l: string; n?: string; c: string; w?: number; fs?: number; dim?: boolean; h?: number}> = ({l, n, c, w = 530, fs = 34, dim, h = 116}) => <div style={{width: w, minHeight: h, background: '#fff', borderRadius: 24, boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 22px', boxSizing: 'border-box', opacity: dim ? 0.75 : 1}}>
  {n && <Obj n={n} size={h * 0.8} gray={dim ? 0.6 : 0} />}
  <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>
</div>;
const CheckPill: React.FC<{l: string; c?: string; fs?: number; bad?: boolean; dim?: boolean}> = ({l, c = GR, fs = 30, bad, dim}) => <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', border: `3px solid ${dim ? '#C3CAD6' : bad ? RED : c}`, borderRadius: 30, padding: '8px 20px 8px 10px', boxShadow: SHADOW}}>
  <div style={{width: 40, height: 40, borderRadius: 20, background: dim ? '#C3CAD6' : bad ? RED : c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 26}}>{dim ? '–' : bad ? '✕' : '✓'}</div>
  <div style={{fontWeight: 700, fontSize: fs, color: dim ? MUTE : INK}}>{l}</div>
</div>;
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>{children}</div></Pop>;
const DmHead: React.FC<{d: Dm; s?: number; fs?: number; l?: string}> = ({d, s = 64, fs = 36, l}) => <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
  <Insigne d={d} s={s} />
  <div style={{fontWeight: 700, fontSize: fs, color: DOM[d].d}}>{l ?? SHORT[d]}</div>
</div>;
/** ligne de liste : objet, libellé, coche (ou croix) */
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; sub?: string; h?: number; fs?: number; bad?: boolean; x?: number; w?: number}> = ({at, y, n, l, c, num, sub, h = 100, fs = 32, bad, x = 70, w = 940}) => <Slide at={at} x={x} y={y} dx={120}>
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, borderRadius: h * 0.25, background: c, color: '#fff', fontWeight: 700, fontSize: h * 0.26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={h * 0.8} />
    <div style={{flex: 1}}>
      <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.1}}>{l}</div>
      {sub && <div style={{fontWeight: 700, fontSize: fs * 0.66, letterSpacing: 2, color: c, marginTop: 4}}>{sub}</div>}
    </div>
    <div style={{position: 'relative', width: 64, height: 64, flexShrink: 0}}>{bad ? <Cross at={at + 0.6} x={32} y={32} r={30} /> : <Check at={at + 0.6} x={32} y={32} r={30} c={c} />}</div>
  </div>
</Slide>;
/** repère qui pulse sur une photo (coordonnées dans la carte photo) + étiquette */
const Hotspot: React.FC<{at: number; x: number; y: number; l: string; side?: 'left' | 'right' | 'below'; c?: string}> = ({at, x, y, l, side = 'right', c = RED}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at, 8, 14));
  const q = ((ts - at) * 1.3) % 1;
  return <>
    <div style={{position: 'absolute', left: x - 44, top: y - 44, width: 88, height: 88, transform: `scale(${k})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: `6px solid ${c}`, boxShadow: `0 0 18px ${c}`}} />
      <div style={{position: 'absolute', left: 44 - 44 * (1 + q), top: 44 - 44 * (1 + q), width: 88 * (1 + q), height: 88 * (1 + q), borderRadius: '50%', border: `4px solid ${c}`, opacity: 1 - q}} />
      <div style={{position: 'absolute', left: 34, top: 34, width: 20, height: 20, borderRadius: 10, background: c}} />
    </div>
    <div style={{position: 'absolute', top: side === 'below' ? y + 52 : y - 26, ...(side === 'below' ? {left: x, transform: 'translateX(-50%)'} : side === 'right' ? {left: x + 54} : {right: `calc(100% - ${x - 54}px)`}), opacity: cl(prog(ts, at + 0.15, at + 0.4)), background: c, color: '#fff', fontWeight: 700, fontSize: 26, padding: '6px 14px', borderRadius: 12, whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,0.25)'}}>{l}</div>
  </>;
};
/** pièce de monnaie dorée (« − » : une perte) */
const Coin: React.FC<{s: number; minus?: boolean}> = ({s, minus}) => <svg width={s} height={s} viewBox="-50 -50 100 100" style={{overflow: 'visible', filter: 'drop-shadow(0 4px 5px rgba(120,80,0,0.35))'}}>
  <circle r={47} fill="#D9A300" /><circle r={39} fill="#F6CB45" stroke="#C99400" strokeWidth={4} />
  <path d="M -22 -26 A 34 34 0 0 1 20 -30" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={6} strokeLinecap="round" />
  {minus ? <rect x={-18} y={-5} width={36} height={10} rx={4} fill="#9A6B00" /> : <circle r={12} fill="none" stroke="#9A6B00" strokeWidth={6} />}
</svg>;
/** pièces qui tombent en continu d'un point (l'argent qui fuit) */
const CoinRain: React.FC<{at: number; x: number; y: number; until?: number; n?: number; spread?: number; s?: number; fall?: number; per?: number}> = ({at, x, y, until = 1e9, n = 5, spread = 60, s = 46, fall = 320, per = 1.1}) => {
  const ts = useS();
  if (ts < at || ts > until + per) return null;
  return <>{Array.from({length: n}, (_, k) => {
    const tt = (ts - at) - (k / n) * per;
    if (tt < 0) return null;
    const ph = (tt % per) / per;
    const born = ts - ph * per;
    if (born > until) return null;
    const dx = (random(`cr${k}${Math.floor(tt / per)}`) - 0.5) * spread;
    const yy = y + fall * ph * ph;
    return <div key={k} style={{position: 'absolute', left: x + dx - s / 2 + ph * dx * 0.6, top: yy - s / 2, opacity: (1 - ph) * cl(ph * 8), transform: `rotate(${ph * 300 + k * 40}deg) scaleX(${0.55 + 0.45 * Math.abs(Math.cos(ph * 9 + k))})`}}><Coin s={s} minus /></div>;
  })}</>;
};
/** montant qui s'incrémente jusqu'à sa valeur */
const Count: React.FC<{at: number; to: number; dur?: number; suf?: string}> = ({at, to, dur = 0.8, suf = ' FCFA'}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + dur, easeOut);
  return <span>{fmt(Math.round(to * k / 1000) * 1000)}{suf.replace(' ', NB)}</span>;
};
/** convoyeur : bande, rouleaux, bouteilles qui avancent (une sur `every` est défectueuse et éjectée dans le bac) */
const Belt: React.FC<{at: number; y: number; x0?: number; x1?: number; v?: number; gap?: number; every?: number; eject?: number; scan?: number; bs?: number}> = ({at, y, x0 = 40, x1 = 1040, v = 170, gap = 170, every = 0, eject = 1e9, scan, bs = 120}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.5, easeOut);
  const head = Math.max(0, ts - at) * v;
  const first = Math.floor(head / gap);
  const bottles: React.ReactNode[] = [];
  for (let j = -1; j < Math.ceil((x1 - x0) / gap) + 2; j++) {
    const id = j - first;
    const x = x0 - 80 + (head % gap) + j * gap;
    const bad = every > 0 && ((id % every) + every) % every === 0;
    if (bad && x > eject) {
      const td = (x - eject) / v;
      if (td > 0.55) continue;
      bottles.push(<div key={id} style={{position: 'absolute', left: eject + 110 * td - bs / 2, top: y - bs * 0.96 + 0.5 * 2600 * td * td, transform: `rotate(${td * 160}deg)`, zIndex: 1}}><Obj n="bouteille-defectueuse" size={bs} /></div>);
      continue;
    }
    if (x < x0 - 60 || x > x1 + 10) continue;
    const scanned = scan !== undefined && x > scan;
    bottles.push(<div key={id} style={{position: 'absolute', left: x - bs / 2, top: y - bs * 0.96, zIndex: 2}}>
      <Obj n={bad ? 'bouteille-defectueuse' : 'bouteille-jus'} size={bs} style={bad ? {transform: 'rotate(-7deg)'} : undefined} />
      {bad && x > eject - 260 && <div style={{position: 'absolute', left: bs / 2 - 19, top: -30, width: 38, height: 38, borderRadius: 19, background: RED, color: '#fff', fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>✕</div>}
      {scanned && <div style={{position: 'absolute', left: bs / 2 - 20, top: -34, width: 40, height: 40, borderRadius: 20, background: DOM.e.c, color: '#fff', fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>✓</div>}
    </div>);
  }
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: k}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {[x0 + 60, (x0 + x1) / 2, x1 - 60].map((lx) => <rect key={lx} x={lx - 6} y={y + 26} width={12} height={46} fill="#8C96A6" />)}
      <rect x={x0} y={y} width={x1 - x0} height={28} rx={14} fill="#3A4252" />
      <line x1={x0 + 14} y1={y + 14} x2={x1 - 14} y2={y + 14} stroke="#6B7587" strokeWidth={4} strokeDasharray="18 22" strokeDashoffset={-head} />
      {[x0 + 14, x1 - 14].map((rx) => <g key={rx} transform={`translate(${rx} ${y + 14}) rotate(${head * 2})`}><circle r={13} fill="#B9C2CF" /><line x1={-10} y1={0} x2={10} y2={0} stroke="#3A4252" strokeWidth={3} /></g>)}
    </svg>
    {bottles}
  </div>;
};
/** portique de contrôle au-dessus du convoyeur (voyant rouge au passage d'une bouteille défectueuse) */
const Gate: React.FC<{at: number; x: number; y: number; c: string; flash?: boolean; beam?: boolean}> = ({at, x, y, c, flash, beam}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.4, easeOut);
  const lamp = flash ? (Math.sin(ts * 14) > 0 ? RED : '#7A1E28') : c;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: k, zIndex: 3, pointerEvents: 'none'}}>
    {beam && <rect x={x - 6} y={y - 170} width={12} height={170} fill={c} opacity={0.25 + 0.2 * Math.sin(ts * 10)} />}
    <rect x={x - 70} y={y - 190} width={14} height={192} rx={4} fill="#5B6473" /><rect x={x + 56} y={y - 190} width={14} height={192} rx={4} fill="#5B6473" />
    <rect x={x - 78} y={y - 204} width={156} height={26} rx={8} fill="#2B3445" />
    <circle cx={x} cy={y - 191} r={10} fill={lamp} style={{filter: `drop-shadow(0 0 8px ${lamp})`}} />
  </svg>;
};
/** iceberg : partie visible au-dessus de l'eau, pertes cachées dessous (`reveal` : 0 → 1 dévoile les libellés ; `drop` : l'eau baisse) */
const ICE_TOP = '-110,0 -60,-110 -20,-90 10,-160 60,-80 120,0';
const ICE_BODY = '-110,0 -230,90 -280,260 -200,420 -60,500 90,470 250,330 270,150 120,0';
const HIDDEN: [string, number, number][] = [['retouches', -120, 140], ['réclamations', 100, 175], ['retours', -130, 305], ['arrêts', 80, 335]];
const Iceberg: React.FC<{cx: number; wl: number; sc?: number; reveal?: number[]; drop?: number; tip?: string; ts?: number; op?: number}> = ({cx, wl, sc = 1, reveal = [1, 1, 1, 1], drop = 0, tip = 'rebuts', ts = 0, op = 1}) => {
  const wave = (ph: number) => Array.from({length: 23}, (_, i) => { const x = -470 + i * 42; return `${x},${Math.sin(i * 0.8 + ts * 2.2 + ph) * 7}`; }).join(' ');
  const dw = drop * 330;
  return <div style={{position: 'absolute', left: cx - 470 * sc, top: wl - 200 * sc, width: 940 * sc, height: 760 * sc, opacity: op}}>
    <svg width={940 * sc} height={760 * sc} viewBox="-470 -200 940 760" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs>
        <linearGradient id="iceT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#CFE6F7" /></linearGradient>
        <linearGradient id="iceB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE0F7" /><stop offset="1" stopColor="#6FA9DA" /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3D8BD0" stopOpacity={0.62} /><stop offset="1" stopColor="#123E78" stopOpacity={0.88} /></linearGradient>
        <clipPath id="seaClip"><rect x={-470} y={dw} width={940} height={560 - dw} rx={26} /></clipPath>
      </defs>
      <polygon points={ICE_BODY} fill="url(#iceB)" stroke="#5C93C7" strokeWidth={3} />
      <polygon points={ICE_TOP} fill="url(#iceT)" stroke="#8DB8DD" strokeWidth={3} />
      <polygon points="10,-160 60,-80 30,-60 0,-120" fill="#fff" opacity={0.8} />
      <g clipPath="url(#seaClip)"><rect x={-470} y={dw - 10} width={940} height={580} fill="url(#sea)" /></g>
      <polyline points={wave(0)} transform={`translate(0 ${dw})`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.85} />
      <polyline points={wave(2)} transform={`translate(0 ${dw + 16})`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.4} />
    </svg>
    <div style={{position: 'absolute', left: (470 - 70) * sc, top: (200 - 64) * sc, width: 140 * sc, textAlign: 'center'}}><span style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 26 * sc, padding: `${4 * sc}px ${12 * sc}px`, borderRadius: 10 * sc, whiteSpace: 'nowrap'}}>{tip}</span></div>
    {HIDDEN.map(([l, x, y], i) => <div key={l} style={{position: 'absolute', left: (470 + x - 110) * sc, top: (200 + y - 20) * sc, width: 220 * sc, textAlign: 'center', opacity: cl(reveal[i]), transform: `scale(${0.7 + 0.3 * cl(reveal[i])})`}}><span style={{background: '#fff', color: XC, border: `${3 * sc}px solid ${XC}`, fontWeight: 700, fontSize: 26 * sc, padding: `${4 * sc}px ${12 * sc}px`, borderRadius: 12 * sc, whiteSpace: 'nowrap', boxShadow: SHADOW}}>{l}</span></div>)}
  </div>;
};
/** indicateur des sept étapes de la méthode */
const STEP_L = ['Comprendre', 'Identifier', 'Collecter', 'Calculer', 'Analyser', 'Agir', 'Mesurer'];
const Stepper7: React.FC<{cur: number; at: number}> = ({cur, at}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4);
  const X = (i: number) => 120 + i * 140;
  const fill = (cur - 1 - 1 + prog(ts, at, at + 0.8)) / 6;
  return <div style={{position: 'absolute', left: 0, top: 262, width: 1080, height: 112, opacity: k}}>
    <div style={{position: 'absolute', left: X(0), width: X(6) - X(0), top: 30, height: 8, borderRadius: 4, background: '#D6DDE8'}} />
    <div style={{position: 'absolute', left: X(0), width: (X(6) - X(0)) * cl(fill), top: 30, height: 8, borderRadius: 4, background: GR}} />
    {STEP_L.map((l, i) => { const done = i + 1 < cur, now = i + 1 === cur; const p = now ? 1 + 0.08 * Math.sin(ts * 5) : 1; return <div key={l} style={{position: 'absolute', left: X(i) - 50, top: 0, width: 100, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 68, height: 68, borderRadius: 34, background: done || now ? GR : '#fff', border: `5px solid ${done || now ? GR : '#9FB3CC'}`, boxSizing: 'border-box', color: done || now ? '#fff' : MUTE, fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: now ? `0 0 20px ${GR}` : 'none'}}>{done ? '✓' : i + 1}</div>
      <div style={{marginTop: 4, fontWeight: 700, fontSize: 19, color: now ? GR : MUTE, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </div>;
};
const StepTitle: React.FC<{at: number; n: number; l: string; fs?: number}> = ({at, n, l, fs = 44}) => <Slide at={at} x={0} y={398} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>ÉTAPE {n}</div><div style={{fontWeight: 700, fontSize: fs, color: NV, whiteSpace: 'nowrap'}}>{l}</div></div></Slide>;
/** petite ligne de liste (colonne du schéma) */
const MiniRow: React.FC<{at: number; x: number; y: number; w: number; n: string; l: string; c: string}> = ({at, x, y, w, n, l, c}) => <Slide at={at} x={x} y={y} dx={60}>
  <div style={{width: w, height: 96, borderRadius: 20, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box'}}>
    <Obj n={n} size={76} />
    <div style={{fontWeight: 700, fontSize: 27, color: INK, lineHeight: 1.08}}>{l}</div>
  </div>
</Slide>;

/* ═════════════ accroche ═════════════ */
const SHook: React.FC = () => {
  const ts = useS();
  const lvl = lerp(0.86, 0.36, prog(ts, 6.0, 9.8, easeInOut));
  const TX = 110, TY = 790, TW = 190, TH = 380;
  return <Sc a={0} b={10.2}>
    <Title at={0.2} y={262} kicker="MANAGEMENT DE LA QUALITÉ" text="Coût de la non-qualité" hl={{'non-qualité': RED}} fs={64} />
    <Belt at={0.3} y={640} every={3} eject={740} />
    <Gate at={0.5} x={660} y={640} c={GR} flash />
    <Pop at={0.9} x={700} y={676}><Obj n="bac-rebuts" size={240} /></Pop>
    <Pop at={1.2} x={742} y={932}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 3, padding: '4px 14px', borderRadius: 10}}>REBUTS</div></Pop>
    <Pop at={1.8} x={470} y={1010} from={0.6}><div style={{width: 540, height: 190, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${GOLD}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
      <Obj n="liasse-billets" size={130} float={2} />
      <div><div style={{fontWeight: 700, fontSize: 28, color: MUTE}}>ce que coûtent les défaillances</div><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 50, color: GOLD, lineHeight: 1}}>Combien ?</div></div>
    </div></Pop>
    {ts >= 5.1 && <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, opacity: prog(ts, 5.1, 5.5)}}>
      <div style={{position: 'absolute', left: -30, right: -30, top: -62, textAlign: 'center', fontWeight: 700, fontSize: 30, color: NV}}>Rentabilité</div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: `6px solid ${NV}`, background: '#F4F7FB', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${lvl * 100}%`, background: 'linear-gradient(#F6CB45, #D9A300)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: `${lvl * 100}%`, height: 8, background: '#FFE38A', opacity: 0.9}} />
      </div>
      <svg width={60} height={80} style={{position: 'absolute', left: TW - 30, top: TH - 120, overflow: 'visible'}}><polyline points="10,0 26,20 14,38 30,60" fill="none" stroke={NV} strokeWidth={5} strokeLinecap="round" /></svg>
    </div>}
    <CoinRain at={6.2} x={TX + TW + 30} y={TY + TH - 80} n={6} fall={300} />
    <QMark at={8.6} x={330} y={760} s={90} /><QMark at={9.3} x={40} y={1180} s={70} ph={2} />
  </Sc>;
};
const LOSSES: [string, string, number][] = [['Rebuts de production', 'bac-rebuts', 11.7], ['Retouches', 'cle', 12.6], ['Réclamations clients', 'bulle-colere', 13.3], ['Retours de produits', 'carton-retour', 14.5], ['Arrêts de production', 'stop', 15.8]];
const SLosses: React.FC = () => <Sc a={10.2} b={19.8}>
  <Title at={10.9} y={262} kicker="OUI" kc={RED} text="Cinq sources de pertes" hl={{pertes: RED}} fs={60} />
  {LOSSES.map(([l, n, at], i) => { const x = i < 3 ? 60 + i * 330 : 225 + (i - 3) * 330, y = i < 3 ? 440 : 760; return <Pop key={l} at={at} x={x} y={y}><div style={{position: 'relative'}}>
    <Tile n={n} l={l} w={300} h={290} fs={30} c={RED} />
    <div style={{position: 'absolute', right: -14, top: -16}}><PopI at={at + 0.35}><Coin s={70} minus /></PopI></div>
  </div></Pop>; })}
  <PillAt at={17.4} y={1100} bg={RED} fs={36}>des pertes économiques souvent sous-estimées</PillAt>
</Sc>;
const ICE_PATH: [number, number][] = [[420, 780], [640, 815], [410, 945], [620, 975]];
const SIceberg: React.FC = () => {
  const ts = useS();
  const T0 = 21.0, DT = 0.6;
  const seg = Math.max(0, Math.min(3, Math.floor((ts - T0) / DT)));
  const tl = cl((ts - T0 - seg * DT) / DT);
  const [ax, ay] = ICE_PATH[Math.max(0, seg - 1)], [bx, by] = ICE_PATH[seg];
  const lx = seg === 0 ? bx : lerp(ax, bx, easeInOut(Math.min(1, tl * 1.6))), ly = seg === 0 ? by : lerp(ay, by, easeInOut(Math.min(1, tl * 1.6)));
  const rev = [0, 1, 2, 3].map((k) => prog(ts, T0 + 0.2 + k * DT, T0 + 0.5 + k * DT));
  return <Sc a={19.8} b={I1 - 0.75}>
    <Title at={20.0} y={262} kicker="POUR MESURER CES PERTES" text="Le coût de la non-qualité" hl={{'non-qualité': GOLD}} fs={58} />
    {ts >= 20.2 && <Iceberg cx={540} wl={640} reveal={rev} ts={ts} op={prog(ts, 20.2, 20.7)} />}
    {ts >= 20.8 && <div style={{position: 'absolute', left: lx - 60, top: ly - 70, opacity: prog(ts, 20.8, 21.1) * (1 - prog(ts, 23.8, 24.2)), transform: `rotate(${Math.sin(ts * 3) * 8}deg)`, zIndex: 6}}><Obj n="loupe" size={170} /></div>}
    <Pop at={20.4} x={690} y={520}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: MUTE}}>ce que l'on voit</div></Pop>
    <Pop at={22.2} x={100} y={1110}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: '#fff'}}>ce que l'on ne voit pas</div></Pop>
    <Slide at={25.1} x={0} y={1215} center dx={0} dy={30}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: NV, borderRadius: 40, padding: '8px 28px 8px 10px', boxShadow: SHADOW}}><Obj n="calculatrice" size={80} /><span style={{fontWeight: 700, fontSize: 36, color: '#fff'}}>Mais comment le calculer&nbsp;?</span></div></Slide>
  </Sc>;
};

/* ═════════════ 01 — comprendre les coûts (étape 1) ═════════════ */
const FAM_AT: Record<Dm, number> = {p: 32.1, e: 33.1, i: 34.6, x: 36.2};
const SFamilies: React.FC = () => <Sc a={I1 + 1.15} b={37.7}>
  <Stepper7 cur={1} at={I1 + 1.25} />
  <StepTitle at={28.0} n={1} l="Comprendre les coûts" />
  {DMS.map((d, i) => <Pop key={d} at={FAM_AT[d]} x={70 + (i % 2) * 485} y={490 + Math.floor(i / 2) * 370}><div style={{width: 455, height: 340, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 16, boxSizing: 'border-box'}}>
    <Insigne d={d} s={170} />
    <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: MUTE}}>{['COÛTS DE', 'COÛTS', 'COÛTS DE DÉFAILLANCE', 'COÛTS DE DÉFAILLANCE'][i]}</div>
    <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 44, color: DOM[d].d, lineHeight: 1}}>{['prévention', "d'évaluation", 'interne', 'externe'][i]}</div>
  </div></Pop>)}
</Sc>;
const SPrevention: React.FC = () => {
  const ts = useS();
  const hit = 330;
  const bounce = (t0: number) => { const t = ts - t0; if (t < 0) return null; const tHit = (hit + 60) / 420; const x = t < tHit ? -60 + 420 * t : hit - 260 * (t - tHit); const y = t < tHit ? 0 : -300 * (t - tHit) + 700 * (t - tHit) * (t - tHit); const op = t < tHit ? cl(t * 5) : 1 - cl((t - tHit) / 0.6); return op <= 0 ? null : <div key={t0} style={{position: 'absolute', left: x, top: 470 + y, opacity: op, transform: `rotate(${t < tHit ? 0 : -(t - tHit) * 260}deg)`}}><Obj n="bouteille-defectueuse" size={120} /></div>; };
  return <Sc a={37.7} b={47.0}>
    <Title at={37.9} y={262} kicker="FAMILLE 1" kc={PC} text="Les coûts de prévention" hl={{prévention: PC}} fs={56} />
    <Pop at={38.3} x={540 - 120} y={400}><Insigne d="p" s={240} /></Pop>
    {bounce(39.4)}{bounce(40.0)}{bounce(40.6)}
    {[40.32, 40.92, 41.52].map((t) => ts >= t && ts < t + 0.5 && <div key={t} style={{position: 'absolute', left: 420 - 20, top: 520 - 20 - 60 * (ts - t), width: 40 + 200 * (ts - t), height: 40 + 200 * (ts - t), borderRadius: '50%', border: `5px solid ${PC}`, opacity: 1 - (ts - t) * 2}} />)}
    <PillAt at={40.6} y={680} bg={PC} fs={36}>éviter l'apparition des défauts</PillAt>
    <Slide at={42.4} x={0} y={790} center dx={0} dy={20}><div style={{fontWeight: 700, fontSize: 26, letterSpacing: 6, color: PC}}>PAR EXEMPLE</div></Slide>
    {([['Formations', 'diplome', 43.5], ['Amélioration des procédés', 'engrenage', 44.0], ['Maintenance préventive', 'cle', 45.7]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={850}><Tile n={n} l={l} w={300} h={290} fs={29} c={PC} ok={at + 0.5} /></Pop>)}
  </Sc>;
};
const SEvaluation: React.FC = () => <Sc a={47.0} b={52.6}>
  <Title at={47.1} y={262} kicker="FAMILLE 2" kc={EC} text="Les coûts d'évaluation" hl={{"d'évaluation": EC}} fs={56} />
  <Belt at={47.3} y={660} v={210} gap={190} scan={560} />
  <Gate at={47.5} x={560} y={660} c={EC} beam />
  <Row y={780} gap={20}>
    <PopI at={49.0}><CheckPill l="contrôles" c={EC} fs={32} /></PopI>
    <PopI at={49.7}><CheckPill l="vérifications" c={EC} fs={32} /></PopI>
  </Row>
  <PillAt at={51.0} y={900} bg={EC} fs={38}>vérifier la conformité</PillAt>
  <Pop at={48.4} x={90} y={1020}><DmHead d="e" s={110} fs={38} l="Coûts d'évaluation" /></Pop>
</Sc>;
/* schéma technique animé : le parcours du produit, avant ou après la livraison */
const SSchema: React.FC = () => {
  const ts = useS();
  const FY = 540, XP = 120, XC_ = 350, XB = 590, XK = 920;
  const b1 = ts < 54.3 ? null : (() => { const k = prog(ts, 54.3, 55.5, easeInOut); const drop = prog(ts, 56.0, 56.6, easeOut); return {x: lerp(XP, XC_ - 40, k), y: FY - 62 + drop * 150, op: 1 - prog(ts, 56.4, 56.7)}; })();
  const truckX = lerp(XB - 70, XK - 210, prog(ts, 65.6, 66.3, easeInOut));
  const b2 = ts < 64.0 ? null : (() => { const k = prog(ts, 64.0, 65.2, easeInOut); return {x: lerp(XP, XB - 60, k), y: FY - 62, op: 1 - prog(ts, 65.2, 65.4)}; })();
  const det = ts >= 55.5 && ts < 57.0;
  const alert = ts >= 66.4;
  const node = (x: number, n: React.ReactNode, l: string, at: number, ring: string, glow?: boolean) => ts >= at && <div style={{position: 'absolute', left: x - 70, top: FY - 70, width: 140, opacity: prog(ts, at, at + 0.3), transform: `scale(${Math.min(1.06, sp(ts, at))})`}}>
    <div style={{width: 140, height: 140, borderRadius: 70, background: '#fff', border: `7px solid ${ring}`, boxSizing: 'border-box', boxShadow: glow ? `0 0 28px ${ring}` : SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{marginTop: 6, textAlign: 'center', fontWeight: 700, fontSize: 24, color: INK, whiteSpace: 'nowrap', marginLeft: -30, marginRight: -30}}>{l}</div>
  </div>;
  return <Sc a={52.6} b={I2 - 0.75}>
    <Title at={52.8} y={262} kicker="LE PARCOURS DU PRODUIT" text="Avant ou après la livraison ?" hl={{livraison: RED}} fs={50} />
    {ts >= 53.2 && <div style={{position: 'absolute', left: 40, top: 430, width: XB - 46, height: 830, borderRadius: 26, background: `${IC}14`, opacity: prog(ts, 53.2, 53.7)}} />}
    {ts >= 62.8 && <div style={{position: 'absolute', left: XB + 6, top: 430, width: 1040 - XB - 6, height: 830, borderRadius: 26, background: `${XC}14`, opacity: prog(ts, 62.8, 63.3)}} />}
    {ts >= 53.0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 53.0, 53.4)}}>
      <line x1={XP} y1={FY} x2={XK} y2={FY} stroke="#C3CDDB" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${(XK - XP) * prog(ts, 53.0, 53.8)} 9999`} />
      <line x1={XB} y1={440} x2={XB} y2={1250} stroke={NV} strokeWidth={5} strokeDasharray="16 12" />
    </svg>}
    {ts >= 53.4 && <div style={{position: 'absolute', left: XB - 90, top: 1215, width: 180, textAlign: 'center', opacity: prog(ts, 53.4, 53.8)}}><span style={{background: NV, color: '#fff', fontWeight: 700, fontSize: 22, letterSpacing: 3, padding: '4px 12px', borderRadius: 8}}>LIVRAISON</span></div>}
    {node(XP, <Obj n="machine-remplissage" size={96} />, 'Production', 53.0, '#9FB3CC')}
    {node(XC_, <Insigne d="e" s={100} />, 'Contrôle', 53.3, det ? RED : EC, det)}
    {node(XK, <Obj n="maison" size={92} />, 'Client', 53.6, alert ? XC : '#9FB3CC', alert && ts < 68.0)}
    {ts >= 53.5 && <div style={{position: 'absolute', left: truckX, top: FY - 150, opacity: prog(ts, 53.5, 53.9), zIndex: 4}}><Obj n="camion-livraison" size={140} /></div>}
    {b1 && b1.op > 0 && <div style={{position: 'absolute', left: b1.x - 40, top: b1.y, opacity: b1.op, zIndex: 5}}><Obj n="bouteille-defectueuse" size={84} /></div>}
    {b2 && b2.op > 0 && <div style={{position: 'absolute', left: b2.x - 40, top: b2.y, opacity: b2.op, zIndex: 5}}><Obj n="bouteille-defectueuse" size={84} /></div>}
    {ts >= 64.6 && ts < 65.6 && <div style={{position: 'absolute', left: XC_ + 40, top: FY - 140, opacity: prog(ts, 64.6, 64.8) * (1 - prog(ts, 65.3, 65.6)), background: '#fff', border: `3px solid ${MUTE}`, borderRadius: 12, padding: '2px 10px', fontWeight: 700, fontSize: 22, color: MUTE}}>non détecté</div>}
    {det && <Cross at={55.6} x={XC_ + 60} y={FY - 60} r={30} />}
    {alert && <Pop at={66.4} x={XK + 30} y={FY - 110}><div style={{width: 56, height: 56, borderRadius: 28, background: XC, color: '#fff', fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 20px ${XC}`}}>!</div></Pop>}
    <Pop at={53.2} x={60} y={660}><DmHead d="i" s={58} fs={30} l="Défaillance interne" /></Pop>
    <Slide at={56.2} x={70} y={722} dx={40}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: DOM.i.d}}>défaut détecté avant la livraison</div></Slide>
    <MiniRow at={58.7} x={60} y={780} w={510} n="bac-rebuts" l="Rebuts" c={IC} />
    <MiniRow at={59.3} x={60} y={890} w={510} n="cle" l="Retouches" c={IC} />
    <MiniRow at={60.0} x={60} y={1000} w={510} n="goutte" l="Pertes de matières premières" c={IC} />
    <Pop at={62.8} x={612} y={660}><DmHead d="x" s={58} fs={30} l="Défaillance externe" /></Pop>
    <Slide at={65.9} x={620} y={722} dx={40}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: DOM.x.d}}>découvert après la livraison</div></Slide>
    <MiniRow at={68.4} x={608} y={780} w={420} n="carton-retour" l="Retours" c={XC} />
    <MiniRow at={69.0} x={608} y={890} w={420} n="liasse-billets" l="Remboursements" c={XC} />
    <MiniRow at={70.1} x={608} y={1000} w={420} n="outils" l="Interventions chez le client" c={XC} />
    <MiniRow at={71.8} x={608} y={1110} w={420} n="bulle-colere" l="Traitement des réclamations" c={XC} />
  </Sc>;
};

/* ═════════════ 02 — identifier, collecter, calculer (étapes 2 à 4) ═════════════ */
const SOURCES: [string, string, number][] = [['Rejets microbiologiques', 'boite-petri', 80.4], ['Emballages défectueux', 'emballage-defectueux', 83.4], ['Erreurs de dosage', 'machine-remplissage', 84.7], ['Reprises de production', 'repeter', 85.5], ['Réclamations clients', 'bulle-colere', 86.9]];
const SSources: React.FC = () => <Sc a={I2 + 1.15} b={91.6}>
  <Stepper7 cur={2} at={I2 + 1.25} />
  <StepTitle at={74.9} n={2} l="Identifier les sources de pertes" fs={42} />
  <PhotoCard n="photo-usine-jus" at={76.9} x={70} y={470} w={940} h={460} c={IC}>
    <Tag at={77.2} c={IC}>USINE DE JUS</Tag>
    <Hotspot at={81.0} x={548} y={334} l="produit retiré" side="left" />
    <Hotspot at={83.5} x={876} y={217} l="emballages" side="below" />
    <Hotspot at={84.8} x={177} y={137} l="dosage" />
  </PhotoCard>
  {SOURCES.map(([l, n, at], i) => { const x = i < 3 ? 60 + i * 330 : 225 + (i - 3) * 330, y = i < 3 ? 960 : 1086; return <Pop key={l} at={at} x={x} y={y}><div style={{position: 'relative', width: 300, height: 108, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${IC}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box'}}>
    <Obj n={n} size={80} /><div style={{fontWeight: 700, fontSize: 25, color: INK, lineHeight: 1.08}}>{l}</div>
    <div style={{position: 'absolute', right: -16, top: -22}}><PopI at={89.8 + i * 0.15}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 20, padding: '4px 10px', borderRadius: 14, boxShadow: SHADOW, whiteSpace: 'nowrap'}}>FCFA&nbsp;?</div></PopI></div>
  </div></Pop>; })}
  <PillAt at={89.8} y={1220} bg={GOLD} fs={30}>déterminer les coûts associés</PillAt>
</Sc>;
const SERVICES: [string, string, number][] = [['Production', 'machine-remplissage', 98.0], ['Comptabilité', 'calculatrice', 98.8], ['Achats', 'chariot', 100.0], ['Maintenance', 'cle', 100.8], ['Qualité', 'medaille', 101.4]];
const SCollect: React.FC = () => <Sc a={91.6} b={106.0}>
  <Stepper7 cur={3} at={91.7} />
  <StepTitle at={92.2} n={3} l="Collecter les données financières" fs={42} />
  <PhotoCard n="photo-analyse-couts" at={94.9} x={70} y={470} w={940} h={340} c={EC} pos="50% 22%"><Tag at={95.2} c={EC}>LES SERVICES CONCERNÉS</Tag></PhotoCard>
  {SERVICES.map(([l, n, at], i) => <Pop key={l} at={at} x={45 + i * 200} y={850}><div style={{width: 190, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: 128, height: 128, borderRadius: 64, background: '#fff', border: `6px solid ${EC}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={84} /></div>
    <div style={{marginTop: 8, fontWeight: 700, fontSize: 25, color: INK}}>{l}</div>
  </div></Pop>)}
  <Slide at={102.3} x={0} y={1060} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>les données doivent être</div></Slide>
  <Row y={1120} gap={20}>
    <PopI at={103.7}><CheckPill l="suffisamment fiables" c={GR} fs={32} /></PopI>
    <PopI at={104.7}><CheckPill l="sans double comptage" c={GR} fs={32} /></PopI>
  </Row>
</Sc>;
const LEDGER: [string, string, number, number, number, Dm][] = [['Rebuts de production', 'bac-rebuts', 111.8, 113.3, 450000, 'i'], ['Retouches', 'cle', 115.5, 116.5, 200000, 'i'], ['Réclamations et retours clients', 'carton-retour', 118.3, 121.3, 150000, 'x']];
const SUM_AT = [125.7, 127.3, 128.3];
const SCalc: React.FC = () => {
  const ts = useS();
  return <Sc a={106.0} b={132.3}>
    <Stepper7 cur={4} at={106.1} />
    <StepTitle at={106.6} n={4} l="Calculer les coûts" />
    <Row y={474} gap={16}>
      <PopI at={109.2}><Pill bg="#fff" fg={NV} line={NV} fs={26}>exemple simplifié</Pill></PopI>
      <PopI at={110.4}><div style={{display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: `3px solid ${NV}`, borderRadius: 30, padding: '2px 18px 2px 6px', boxShadow: SHADOW}}><Obj n="calendrier" size={50} /><span style={{fontWeight: 700, fontSize: 26, color: NV}}>période mensuelle</span></div></PopI>
    </Row>
    {LEDGER.map(([l, n, at, am, v, d], r) => { const hl = ts >= SUM_AT[r] && ts < SUM_AT[r] + 1.2 ? 1 - prog(ts, SUM_AT[r] + 0.6, SUM_AT[r] + 1.2) : 0; return <Slide key={l} at={at} x={70} y={560 + r * 122} dx={120}>
      <div style={{width: 940, height: 108, borderRadius: 22, background: '#fff', boxShadow: hl > 0 ? `0 0 0 ${4 * hl}px ${GOLD}, ${SHADOW}` : SHADOW, borderLeft: `9px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box'}}>
        <Obj n={n} size={86} />
        <div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.05}}>{l}</div><div style={{fontWeight: 700, fontSize: 18, letterSpacing: 2, color: DOM[d].c, marginTop: 4}}>{SHORT[d].toUpperCase()}</div></div>
        <div style={{fontWeight: 700, fontSize: 40, color: NV, whiteSpace: 'nowrap', transform: `scale(${1 + 0.12 * hl})`}}><Count at={am} to={v} /></div>
      </div>
    </Slide>; })}
    {ts >= 125.7 && <div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center', fontWeight: 700, fontSize: 42, color: NV, whiteSpace: 'nowrap'}}>
      {[`450${NB}000`, `+${NB}200${NB}000`, `+${NB}150${NB}000`].map((p, i) => <span key={i} style={{opacity: prog(ts, SUM_AT[i], SUM_AT[i] + 0.25), display: 'inline-block', marginLeft: i ? 18 : 0, transform: `translateY(${(1 - prog(ts, SUM_AT[i], SUM_AT[i] + 0.25)) * 20}px)`}}>{p}</span>)}
    </div>}
    <Pop at={129.6} x={70} y={1020} from={0.8}><div style={{width: 940, height: 150, borderRadius: 28, background: NV, boxShadow: `0 14px 34px ${NV}55`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', boxSizing: 'border-box'}}>
      <Obj n="liasse-billets" size={120} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 30, color: '#fff', lineHeight: 1.1}}>Coûts de non-qualité identifiés</div>
      <div style={{fontWeight: 900, fontSize: 52, color: '#F6CB45', whiteSpace: 'nowrap', textShadow: '0 0 18px rgba(246,203,69,0.5)'}}><Count at={130.1} to={800000} dur={0.8} /></div>
    </div></Pop>
    <CoinRain at={130.9} x={900} y={1160} until={131.9} n={6} fall={160} s={40} />
  </Sc>;
};
const SAttention: React.FC = () => {
  const ts = useS();
  const W = 860, seg = [450, 200, 150].map((v) => (v / 800) * W);
  const grow = prog(ts, 137.3, 137.9, easeInOut);
  return <Sc a={132.3} b={I3 - 0.75}>
    <Ribbon at={132.45} y={262} c={GOLD}>ATTENTION</Ribbon>
    <Slide at={133.3} x={0} y={380} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 44, color: NV}}>ce calcul est <span style={{color: GOLD}}>illustratif</span></div></Slide>
    {ts >= 136.8 && <div style={{position: 'absolute', left: lerp(80, 50, grow), top: lerp(470, 452, grow), width: lerp(920, 980, grow), height: lerp(300, 600, grow), borderRadius: 30, border: `5px dashed ${GOLD}`, boxSizing: 'border-box', opacity: prog(ts, 136.8, 137.2)}}>
      <div style={{position: 'absolute', right: 20, bottom: -22, background: GOLD, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 2, padding: '4px 14px', borderRadius: 10}}>ANALYSE COMPLÈTE</div>
    </div>}
    <Pop at={134.6} x={100} y={490} from={0.85}><div style={{width: 880, height: 260, borderRadius: 26, background: '#fff', boxShadow: SHADOW, border: `4px solid ${NV}`, boxSizing: 'border-box', padding: '18px 10px'}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: NV, textAlign: 'center'}}>LES POSTES RETENUS</div>
      <div style={{display: 'flex', marginTop: 18, height: 86, borderRadius: 14, overflow: 'hidden'}}>
        {seg.map((w, i) => <div key={i} style={{width: w * prog(ts, 135.0 + i * 0.25, 135.5 + i * 0.25, easeOut), background: i < 2 ? (i === 0 ? IC : '#F7B26B') : XC, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 24, whiteSpace: 'nowrap', overflow: 'hidden'}}>{['Rebuts', 'Retouches', 'Retours'][i]}</div>)}
      </div>
      <div style={{textAlign: 'center', marginTop: 14, fontWeight: 700, fontSize: 32, color: NV}}>800&nbsp;000&nbsp;FCFA</div>
    </div></Pop>
    {([['autres coûts directs', 139.1], ['coûts indirects', 139.6]] as [string, number][]).map(([l, at], i) => <Pop key={l} at={at} x={110 + i * 440} y={800}><div style={{width: 420, height: 190, borderRadius: 24, border: `4px dashed ${MUTE}`, background: 'rgba(255,255,255,0.8)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
      <div style={{fontWeight: 900, fontSize: 60, color: GOLD, lineHeight: 1}}>+</div>
      <div style={{fontWeight: 700, fontSize: 30, color: INK}}>{l}</div>
    </div></Pop>)}
    <Slide at={140.5} x={70} y={1100}><WideCard n="procedures" l="selon les règles de comptabilisation définies" c={GOLD} h={130} fs={32} /></Slide>
  </Sc>;
};

/* ═════════════ 03 — analyser, agir, mesurer (étapes 5 à 7) ═════════════ */
const PARETO: [string, string, number][] = [['Emballages défectueux', 'emballage-defectueux', 1], ['Erreurs de dosage', 'machine-remplissage', 0.6], ['Rejets microbiologiques', 'boite-petri', 0.4], ['Reprises de production', 'repeter', 0.27], ['Réclamations clients', 'bulle-colere', 0.17]];
const SPareto: React.FC = () => {
  const ts = useS();
  const BASE = 1090, H = 470, BW = 130, G = 40, X0p = 150;
  const tot = PARETO.reduce((a, [, , v]) => a + v, 0);
  let cum = 0;
  const pts = PARETO.map(([, , v], i) => { cum += v; return [X0p + i * (BW + G) + BW / 2, BASE - (cum / tot) * (H + 40)] as [number, number]; });
  const kc = prog(ts, 151.9, 153.3, easeInOut);
  const L = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  const glow = ts >= 155.0 ? 0.5 + 0.5 * Math.sin((ts - 155.0) * 6) : 0;
  return <Sc a={I3 + 1.15} b={160.2}>
    <Stepper7 cur={5} at={I3 + 1.25} />
    <StepTitle at={144.1} n={5} l="Analyser les sources de pertes" fs={42} />
    <div style={{position: 'absolute', left: 120, top: BASE, width: 860, height: 6, borderRadius: 3, background: '#9FB3CC', opacity: prog(ts, 146.4, 146.8)}} />
    {PARETO.map(([l, n, v], i) => { const k = prog(ts, 147.9 + i * 0.3, 148.6 + i * 0.3, easeOut); const h = H * v * k; return <React.Fragment key={l}>
      {k > 0 && <div style={{position: 'absolute', left: X0p + i * (BW + G), top: BASE - h, width: BW, height: h, borderRadius: '16px 16px 0 0', background: i === 0 ? `linear-gradient(${IC}, #F7B26B)` : 'linear-gradient(#9FB3CC, #C9D4E3)', boxShadow: i === 0 && glow ? `0 0 ${20 + 30 * glow}px ${IC}` : SHADOW}} />}
      <Pop at={147.9 + i * 0.3} x={X0p + i * (BW + G) - 15} y={BASE + 14}><div style={{width: BW + 30, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Obj n={n} size={64} /><div style={{fontWeight: 700, fontSize: 19, color: i === 0 ? DOM.i.d : INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div></div></Pop>
    </React.Fragment>; })}
    {kc > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L * kc} 9999`} />
      {pts.map((p, i) => kc >= i / 4 && <circle key={i} cx={p[0]} cy={p[1]} r={11} fill="#fff" stroke={GOLD} strokeWidth={5} />)}
    </svg>}
    <Pop at={151.4} x={700} y={466}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: GOLD}}>diagramme de Pareto</div></Pop>
    <Pop at={158.8} x={X0p + BW / 2 - 55} y={BASE - H - 130}><Obj n="cible" size={110} /></Pop>
    <Pop at={158.9} x={X0p + BW + 20} y={BASE - H - 100}><Pill bg={IC} fs={28}>priorité d'amélioration</Pill></Pop>
    <Pop at={146.6} x={760} y={1250}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 22, color: MUTE}}>exemple illustratif</div></Pop>
  </Sc>;
};
const ACTIONS: [string, string, number][] = [['Formation des opérateurs', 'diplome', 168.3], ['Réglage des machines', 'machine-remplissage', 170.5], ['Qualification des fournisseurs', 'medaille', 172.0], ['Renforcement des contrôles', 'loupe', 173.9]];
const SPlan: React.FC = () => {
  const ts = useS();
  const SY = 600;
  const bones: [number, number, number, number][] = [[330, SY, 250, 490], [560, SY, 480, 490], [330, SY, 250, 710], [560, SY, 480, 710]];
  const lp = prog(ts, 164.0, 165.6, easeInOut);
  const bi = Math.min(3, Math.floor(lp * 4)), bt = (lp * 4) - bi;
  const [, , ex, ey] = bones[bi];
  const lx = lerp(bones[bi][0], ex, bt), ly = lerp(SY, ey, bt);
  return <Sc a={160.2} b={175.1}>
    <Stepper7 cur={6} at={160.3} />
    <StepTitle at={160.9} n={6} l="Construire un plan d'amélioration" fs={40} />
    {ts >= 163.3 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <line x1={120} y1={SY} x2={lerp(120, 770, prog(ts, 163.3, 163.9))} y2={SY} stroke={NV} strokeWidth={9} strokeLinecap="round" />
      {bones.map(([x1, y1, x2, y2], i) => { const k = prog(ts, 163.6 + i * 0.12, 164.0 + i * 0.12); return k > 0 && <g key={i}><line x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke="#5B6B7F" strokeWidth={6} strokeLinecap="round" />{k >= 1 && <text x={x2 - 12} y={y2 < SY ? y2 - 8 : y2 + 34} fontSize={34} fontWeight={700} fill={GOLD}>?</text>}</g>; })}
    </svg>}
    <Pop at={163.5} x={780} y={SY - 60}><div style={{width: 210, height: 120, borderRadius: 20, background: XC, color: '#fff', fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>Pertes</div></Pop>
    {ts >= 164.0 && ts < 166.2 && <div style={{position: 'absolute', left: lx - 50, top: ly - 60, opacity: prog(ts, 164.0, 164.2) * (1 - prog(ts, 165.8, 166.2)), zIndex: 5}}><Obj n="loupe" size={130} /></div>}
    <Pop at={164.6} x={150} y={736}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: NV}}>rechercher les causes</div></Pop>
    <PillAt at={166.1} y={790} bg={GR} fs={32}>des actions adaptées</PillAt>
    {ACTIONS.map(([l, n, at], i) => <Pop key={l} at={at} x={70 + (i % 2) * 485} y={880 + Math.floor(i / 2) * 170}><div style={{position: 'relative', width: 455, height: 150, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
      <Obj n={n} size={104} /><div style={{flex: 1, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.1}}>{l}</div>
      <div style={{position: 'relative', width: 56, height: 56, flexShrink: 0}}><Check at={at + 0.5} x={28} y={28} r={26} /></div>
    </div></Pop>)}
  </Sc>;
};
const SMeasure: React.FC = () => {
  const ts = useS();
  const BASE = 1170;
  const ha = 420 * prog(ts, 182.2, 182.9, easeOut), hb = 230 * prog(ts, 182.8, 183.5, easeOut);
  const ka = prog(ts, 183.4, 184.0, easeInOut);
  const spin = ts >= 181.0 ? (ts - 181.0) * 360 : 0;
  return <Sc a={175.1} b={I4 - 0.75}>
    <Stepper7 cur={7} at={175.2} />
    <StepTitle at={175.6} n={7} l="Mesurer les résultats" />
    <Slide at={177.8} x={70} y={480}><div style={{width: 940, height: 140, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box'}}>
      <Obj n="calculatrice" size={110} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.1}}>Après les actions, le coût de la non-qualité est <span style={{color: GR}}>recalculé</span></div>
      {ts >= 181.0 && <div style={{fontWeight: 900, fontSize: 64, color: GR, transform: `rotate(${spin}deg)`, lineHeight: 1}}>↻</div>}
    </div></Slide>
    <div style={{position: 'absolute', left: 140, top: BASE, width: 800, height: 6, borderRadius: 3, background: '#9FB3CC', opacity: prog(ts, 182.0, 182.3)}} />
    {ha > 0 && <div style={{position: 'absolute', left: 230, top: BASE - ha, width: 220, height: ha, borderRadius: '22px 22px 0 0', background: `linear-gradient(${XC}, #E57373)`, boxShadow: `0 12px 30px ${XC}44`}} />}
    {hb > 0 && <div style={{position: 'absolute', left: 630, top: BASE - hb, width: 220, height: hb, borderRadius: '22px 22px 0 0', background: `linear-gradient(${GR}, #7FD08F)`, boxShadow: `0 12px 30px ${GR}44`}} />}
    <Slide at={182.3} x={190} y={BASE + 16} dx={0} dy={20}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontSize: 28, color: DOM.x.d}}>avant les actions</div></Slide>
    <Slide at={182.9} x={590} y={BASE + 16} dx={0} dy={20}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontSize: 28, color: GR}}>après les actions</div></Slide>
    {ka > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={`M 450 ${BASE - 420} Q 610 ${BASE - 520} 700 ${BASE - 250}`} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${520 * ka} 9999`} />
      {ka > 0.95 && <polygon points="0,-16 30,0 0,16" fill={GOLD} transform={`translate(700 ${BASE - 250}) rotate(72) translate(-20 0)`} />}
    </svg>}
    <Pop at={183.6} x={600} y={BASE - 540}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: GOLD}}>évolution des pertes</div></Pop>
    <Slide at={185.2} x={0} y={BASE + 66} center dx={0} dy={20}><CheckPill l="progrès réalisés" c={GR} fs={30} /></Slide>
  </Sc>;
};

/* ═════════════ 04 — l'audit : la grille des preuves, puis les erreurs fréquentes ═════════════ */
const PROOFS: [string, string, number][] = [['Registres de rebuts', 'archives', 189.2], ['Fiches de non-conformité', 'tampon-nc', 190.6], ['Rapports de production', 'rapports', 192.3], ['Données de retouches', 'tableau-couts', 193.6],
  ['Réclamations clients', 'bulle-colere', 194.9], ['Factures et justificatifs comptables', 'factures-justificatifs', 196.2], ['Analyses de Pareto', 'graphique', 198.5], ["Rapports de suivi des actions d'amélioration", 'courbe-hausse', 200.0]];
const SProofs: React.FC = () => {
  const ts = useS();
  const Y0 = 410, RH = 104;
  const cur = PROOFS.reduce((a, [, , at], i) => (ts >= at ? i : a), -1);
  const mv = cur > 0 ? prog(ts, PROOFS[cur][2], PROOFS[cur][2] + 0.35, easeInOut) : 1;
  const ly = cur < 0 ? Y0 + 56 : lerp(Y0 + 56 + Math.max(0, cur - 1) * RH, Y0 + 56 + cur * RH, mv);
  return <Sc a={I4 + 1.15} b={202.3}>
    <Title at={I4 + 1.25} y={262} kicker="LORS D'UN AUDIT" text="Les preuves à rechercher" hl={{preuves: GR}} fs={54} />
    <div style={{position: 'absolute', left: 50, top: Y0, width: 980, height: 56, borderRadius: '18px 18px 0 0', background: NV, display: 'flex', alignItems: 'center', opacity: prog(ts, 188.0, 188.4)}}>
      <div style={{flex: 1, paddingLeft: 110, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>PREUVE À RECHERCHER</div>
      <div style={{width: 190, textAlign: 'center', color: '#9BE3C4', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>EXAMINÉE</div>
    </div>
    {PROOFS.map(([l, n, at], r) => { const k = prog(ts, at - 0.1, at + 0.3, easeOut); return <div key={l} style={{position: 'absolute', left: 50, top: Y0 + 56 + r * RH, width: 980, height: RH, background: r % 2 ? '#F6F8FC' : '#fff', borderBottom: '2px solid #E3E8F0', opacity: k, transform: `translateX(${(1 - k) * 60}px)`, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 18, boxSizing: 'border-box', boxShadow: r === 7 ? SHADOW : undefined}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: GR, color: '#fff', fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r + 1}</div>
      <Obj n={n} size={84} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 29, color: INK, lineHeight: 1.05}}>{l}</div>
      <div style={{position: 'relative', width: 190, height: RH, flexShrink: 0}}>{ts >= at + 0.45 && <div style={{position: 'absolute', left: 30, top: 28, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 0.45, at + 0.65))})`, opacity: prog(ts, at + 0.45, at + 0.6), border: `5px double ${GR}`, borderRadius: 10, padding: '2px 12px', color: GR, fontWeight: 700, fontSize: 26, letterSpacing: 2, background: 'rgba(255,255,255,0.9)'}}>VU ✓</div>}</div>
    </div>; })}
    {cur >= 0 && <div style={{position: 'absolute', left: 860, top: ly - 20, transform: `rotate(${Math.sin(ts * 3) * 8}deg)`, zIndex: 6, opacity: 1 - prog(ts, 201.4, 201.8)}}><Obj n="loupe" size={120} /></div>}
  </Sc>;
};
const ERRORS: [string, string, number][] = [['Ne comptabiliser que les produits rejetés', 'bac-rebuts', 203.9], ['Oublier les coûts des retours clients', 'carton-retour', 206.2], ['Ne pas associer les services financiers', 'calculatrice', 208.0],
  ['Compter deux fois une même perte', 'liasse-billets', 210.6], ['Confondre coût de non-qualité et coût total de la qualité', 'balance', 212.7], ["Calculer les pertes sans engager d'actions", 'tableau-couts', 215.9]];
const SErrors: React.FC = () => <Sc a={202.3} b={I5 - 0.75}>
  <Title at={202.4} y={262} kicker="À ÉVITER" kc={RED} text="Les erreurs fréquentes" hl={{erreurs: RED}} fs={58} />
  {ERRORS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={410 + i * 136} n={n} l={l} c={RED} num={`${i + 1}`} bad h={120} fs={30} />)}
</Sc>;

/* ═════════════ 05 — cas pratique, puis ce qu'il faut retenir ═════════════ */
const SCase: React.FC = () => {
  const ts = useS();
  const bars = [[221.8, 80], [222.4, 140], [223.0, 210]] as [number, number][];
  return <Sc a={I5 + 1.15} b={238.4}>
    <Ribbon at={I5 + 1.25} y={262} c={NV}>CAS PRATIQUE</Ribbon>
    <Pop at={220.9} x={70} y={380} from={0.8}><div style={{position: 'relative', width: 455, height: 340, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${XC}`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', fontWeight: 700, fontSize: 28, color: INK}}>Pertes de production</div>
      <div style={{position: 'absolute', left: 50, right: 50, top: 286, height: 4, background: '#C3CDDB'}} />
      {bars.map(([at, h], i) => { const k = prog(ts, at, at + 0.5, easeOut); return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: 80 + i * 110, top: 286 - h * k, width: 76, height: h * k, borderRadius: '12px 12px 0 0', background: `linear-gradient(${XC}, #E57373)`}} />
        <div style={{position: 'absolute', left: 60 + i * 110, top: 294, width: 116, textAlign: 'center', fontWeight: 700, fontSize: 20, color: MUTE, opacity: k}}>mois {i + 1}</div>
      </React.Fragment>; })}
      {ts >= 222.7 && <div style={{position: 'absolute', left: 360, top: 70, fontWeight: 900, fontSize: 64, color: XC, transform: `translateY(${-10 * Math.sin(ts * 6)}px)`, opacity: prog(ts, 222.7, 223.0)}}>↗</div>}
    </div></Pop>
    <Pop at={224.4} x={555} y={380} from={0.8}><div style={{position: 'relative', width: 455, height: 340, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${GOLD}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16, boxSizing: 'border-box', gap: 6}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: GOLD}}>DÉCISION ENVISAGÉE</div>
      <Obj n="diplome" size={140} />
      <div style={{fontWeight: 700, fontSize: 30, color: INK}}>Formation supplémentaire</div>
      {ts >= 227.3 && <div style={{position: 'absolute', right: 14, top: 60, transform: `scale(${Math.min(1.08, sp(ts, 227.3))}) rotate(-8deg)`}}><Obj n="stop" size={120} /></div>}
      {ts >= 228.1 && <div style={{position: 'absolute', left: 16, top: 70, opacity: prog(ts, 228.1, 228.4)}}><Obj n="liasse-billets" size={90} /></div>}
    </div></Pop>
    <Slide at={227.4} x={555} y={735} dx={0} dy={20}><div style={{width: 455, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: RED}}>avant d'engager cette dépense</div></Slide>
    <Slide at={229.2} x={0} y={790} center dx={0} dy={20} out={231.2}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 40, padding: '8px 26px 8px 10px', boxShadow: SHADOW, border: `4px solid ${NV}`}}><Obj n="loupe" size={80} /><span style={{fontWeight: 700, fontSize: 34, color: NV}}>identifier les causes réelles</span></div></Slide>
    <PhotoCard n="photo-reglage-machine" at={231.4} x={70} y={780} w={940} h={330} c={RED} pos="50% 30%">
      <Tag at={231.8} c={RED}>CAUSE RÉELLE</Tag>
      <Hotspot at={233.7} x={611} y={262} l="mauvais réglage" side="left" />
    </PhotoCard>
    <Row y={1135} gap={16}>
      <PopI at={234.9}><CheckPill l="action technique" c={GR} fs={30} /></PopI>
      <PopI at={236.3}><div style={{fontWeight: 700, fontSize: 28, color: GR}}>plus pertinente que</div></PopI>
      <PopI at={237.2}><CheckPill l="formation générale" dim fs={30} /></PopI>
    </Row>
  </Sc>;
};
const SRetenir: React.FC = () => {
  const ts = useS();
  const drop = prog(ts, 241.2, 242.6, easeInOut);
  return <Sc a={238.4} b={244.8}>
    <Ribbon at={238.5} y={262} c={NV}>À RETENIR</Ribbon>
    {ts >= 239.6 && <Iceberg cx={540} wl={620} drop={drop} ts={ts} reveal={[0, 1, 2, 3].map((k) => prog(ts, 241.5 + k * 0.2, 241.9 + k * 0.2))} op={prog(ts, 239.6, 240.1)} tip="rebuts" />}
    <Pop at={241.3} x={90} y={400}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: GOLD}}>rendre visibles</div></Pop>
    <PillAt at={242.6} y={1210} bg={GOLD} fs={32}>les pertes économiques des défaillances</PillAt>
  </Sc>;
};
const SLevers: React.FC = () => {
  const ts = useS();
  const tilt = 14 * (1 - prog(ts, 254.8, 255.6, easeInOut)) - 12 * prog(ts, 254.8, 255.6, easeInOut);
  const FX = 700, FYl = 1130, L = 250;
  const a = tilt * Math.PI / 180;
  const rx = FX + L * Math.cos(a), ry = FYl - 20 + L * Math.sin(a);
  return <Sc a={244.8} b={END - 0.05}>
    <Title at={244.9} y={262} kicker="LE RESPONSABLE QUALITÉ" text="Un outil pour démontrer" hl={{démontrer: GOLD}} fs={54} />
    <Persona n="responsable" at={245.4} x={240} y={1190} h={720} c={GOLD} floor={false} />
    {([['La prévention', 'insigne-prevention', 247.7, PC], ['La maîtrise des procédés', 'machine-remplissage', 248.7, IC], ["L'amélioration continue", 'courbe-hausse', 249.8, GR]] as [string, string, number, string][]).map(([l, n, at, c], i) => <Slide key={l} at={at} x={470} y={420 + i * 132} dx={100}><KeyCard l={l} n={n} c={c} w={550} fs={30} h={116} /></Slide>)}
    <Slide at={251.7} x={470} y={830} dx={100}><div style={{width: 550, height: 110, borderRadius: 22, border: `4px dashed ${MUTE}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, background: 'rgba(255,255,255,0.85)'}}><span style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: MUTE}}>pas uniquement</span><span style={{fontWeight: 700, fontSize: 32, color: INK, whiteSpace: 'nowrap'}}>des obligations techniques</span></div></Slide>
    {ts >= 254.1 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 254.1, 254.4)}}>
      <polygon points={`${FX - 40},${FYl + 50} ${FX + 40},${FYl + 50} ${FX},${FYl - 14}`} fill={GOLD} stroke="#8A6508" strokeWidth={4} />
      <line x1={FX - L * Math.cos(a)} y1={FYl - 20 - L * Math.sin(a)} x2={rx} y2={ry} stroke="#5B6473" strokeWidth={16} strokeLinecap="round" />
    </svg>}
    {ts >= 254.1 && <div style={{position: 'absolute', left: rx - 70, top: ry - 132, opacity: prog(ts, 254.1, 254.4)}}><Obj n="liasse-billets" size={130} /></div>}
    {ts >= 254.1 && <div style={{position: 'absolute', left: FX - L * Math.cos(a) - 40, top: FYl - 20 - L * Math.sin(a) - 92, opacity: prog(ts, 254.1, 254.4)}}><Insigne d="p" s={80} /></div>}
    <PillAt at={255.2} y={1220} bg={GOLD} fs={32}>des leviers de performance économique</PillAt>
  </Sc>;
};

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="PERTES NON ANALYSÉES" clause="ISO 9001:2015 · § 9.1.3" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment vous avez chiffré les rebuts et les retouches du mois dernier." clause="ISO 9001:2015 · § 9.1.3 et § 10.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Un client découvre un défaut après la livraison et renvoie le produit. De quel coût s'agit-il ?" opts={[['A', 'Un coût de prévention', PC], ['B', 'Un coût de défaillance interne', IC], ['C', 'Un coût de défaillance externe', XC]]} ok="C" refl="le défaut a été découvert après la livraison" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Coûts', at: o(I1)}, {n: '2', s: 'Calcul', at: o(I2)}, {n: '3', s: 'Améliorer', at: o(I3)},
  {n: '4', s: 'Audit', at: o(I4)}, {n: '★', s: 'Retenir', at: o(I5)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 8.7', 'Maîtrise des éléments de sortie non conformes'], ['ISO 9001', 'ISO 9001:2015, § 9.1.3', 'Analyse et évaluation']], 'Registre des rebuts et des retouches'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 6.1', 'Actions à mettre en œuvre face aux risques et opportunités'], ['ISO 9001', 'ISO 9001:2015, § 9.1.2', 'Satisfaction du client']], 'Tableau des coûts par famille'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 22000', 'ISO 22000:2018, § 8.9', 'Maîtrise des non-conformités du produit et du procédé'], ['ISO 9001', 'ISO 9001:2015, § 7.5', 'Informations documentées']], 'Données de production et de comptabilité'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 10.2', 'Non-conformité et action corrective'], ['ISO 9001', 'ISO 9001:2015, § 10.3', 'Amélioration continue']], "Pareto et plan d'actions suivi"],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 9.2', 'Audit interne'], ['ISO 9001', 'ISO 9001:2015, § 7.5.3', 'Maîtrise des informations documentées']], 'Factures et justificatifs comptables'],
  [o(I5) + 1.2, OUTRO_AT - 0.2, [['ISO 9001', 'ISO 9001:2015, § 8.5.1', 'Maîtrise de la production et de la prestation de service'], ['ISO 9001', 'ISO 9001:2015, § 7.2', 'Compétences']], 'Analyse des causes avant toute décision'],
];
const SCENE_A = [0, 10.2, 19.8, I1 + 1.15, 37.7, 47.0, 52.6, I2 + 1.15, 91.6, 106.0, 132.3, I3 + 1.15, 160.2, 175.1, I4 + 1.15, 202.3, I5 + 1.15, 238.4, 244.8, X0, X1, X2];
const IMPACT = [10.4, 55.6, 66.4, 130.7, 233.7, X0 + 0.4];
const LEAK = [10.2, 19.8, I1 + 1.15, 52.6, I2 + 1.15, 106.0, 132.3, I3 + 1.15, 160.2, 175.1, I4 + 1.15, 202.3, I5 + 1.15, 238.4, 244.8, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, EC], [52.6, IC], [I2 + 1.15, IC], [106.0, GOLD], [I3 + 1.15, GR], [I4 + 1.15, GR], [I5 + 1.15, NV]];
const SLAM: [number, string, string][] = [[10.4, 'OUI', RED], [132.4, 'ATTENTION', GOLD], [151.9, 'PARETO', GOLD], [181.0, 'RECALCULÉ', GR], [229.7, 'CAUSES', RED], [254.8, 'LEVIERS', GOLD]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...LEDGER.map(([, , , am]) => ({at: o(am), s: 'sfx/ding', v: 0.3})), {at: o(130.1), s: 'validation', v: 0.45}, ...PROOFS.map(([, , a]) => ({at: o(a + 0.45), s: 'tampon', v: 0.3})),
  {at: o(X0 + 0.4), s: 'tampon', v: 0.45}, {at: o(X0 + 2.3), s: 'notification', v: 0.3}, {at: o(X1 + 0.3), s: 'page', v: 0.4},
  {at: o(X2 + 0.2), s: 'notification', v: 0.3}, ...[0, 1, 2].map((k) => ({at: o(X2 + 2.2 + k), s: 'tick', v: 0.35})), {at: o(X2 + 5.2), s: 'validation', v: 0.45},
  {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3},
];

/* ═════════════ halo de fond : couleur de la partie ═════════════ */
const PartGlow: React.FC = () => {
  const ts = useS();
  const t = useT();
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

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MANAGEMENT DE LA QUALITÉ</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 420, textAlign: 'center', fontWeight: 700, fontSize: 84, lineHeight: 1.05, color: NV}}>Le coût de la <i style={{color: RED}}>non&#8209;qualité</i></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 42, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}55`}}>Combien coûtent vos défaillances&nbsp;?</div></div>
  <Iceberg cx={540} wl={870} sc={0.85} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 1375, display: 'flex', justifyContent: 'center', gap: 26}}>
    {DMS.map((d) => <div key={d} style={{width: 210, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={110} /><div style={{fontWeight: 700, fontSize: 24, color: DOM[d].d, textAlign: 'center', lineHeight: 1.05}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>7 étapes · calcul · <span style={{color: GOLD}}>Pareto</span> · audit · cas pratique</div>
</CoverWipe>;

/* ═════════════ fin : « Formez vos équipes avec UNIVERSNORMES » ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 0.45, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80}}>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, opacity: cl(prog(t, a + 0.45, a + 0.7)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', fontWeight: 700, fontSize: 50, color: NV, opacity: prog(t, a + 1.0, a + 1.4), transform: `translateY(${(1 - prog(t, a + 1.0, a + 1.4)) * 20}px)`}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center', gap: 34}}>
      {sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 32, color: '#4A5568', opacity: prog(t, a + 1.4 + i * 0.15, a + 1.7 + i * 0.15)}}>{l}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '16px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.1))})`, opacity: cl(prog(t, a + 2.1, a + 2.3))}}>WhatsApp · UNIVERSNORMES</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1445, textAlign: 'center', fontStyle: 'italic', fontSize: 36, color: '#8A93A3', opacity: prog(t, a + 2.6, a + 3.0)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ en-tête : logo, chapitre, PDCA ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 1], [o(I3), 2], [o(160.2), 3], [o(175.1), 2], [o(I4), 2], [o(I5), 3]];
const NBK = '#111';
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
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    {po > 0 && <div style={{position: 'absolute', left: 54, top: 56, opacity: po, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.263)', transformOrigin: '0 0', background: '#fff', borderRadius: 20, padding: '7px 16px 7px 8px', boxShadow: '0 6px 19px rgba(20,33,61,0.12)'}}>
      <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
        {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const p = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); const m = p(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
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

/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;

export const CoutNonQualiteEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SLosses /><SIceberg />
    <SFamilies /><SPrevention /><SEvaluation /><SSchema />
    <SSources /><SCollect /><SCalc /><SAttention />
    <SPareto /><SPlan /><SMeasure />
    <SProofs /><SErrors />
    <SCase /><SRetenir /><SLevers />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(55.5), o(57.0)], [o(66.3), o(68.2)], [o(233.6), o(235.4)]]} /><Glitch at={[o(66.4)]} />
    <Speed w={[[o(65.6), o(66.4), 700, 540]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-cout-non-qualite-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
