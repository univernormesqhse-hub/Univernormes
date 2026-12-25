import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, Head, INK, Insigne, lerp, MUTE, NV, o, Obj, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS,
} from './kit';

/**
 * « Analyse d'un accident du travail » (voix de 4 min 02) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » et la mise en scène pédagogique en six séquences :
 * accroche (un opérateur glisse sur une flaque d'huile, « qui ? » barré par « comment ? »),
 * explication (chronologie avant / pendant / après, fait / cause / conséquence),
 * schéma (5 Pourquoi, diagramme d'Ishikawa, arbre des causes), exigences (sécuriser, recueillir les faits, hiérarchie des mesures),
 * terrain (reconstitution de la glissade, cas pratique du sol humide), audit (grille des huit preuves) et méthode (les sept étapes, suivi des actions).
 * Une couleur et un insigne par notion : le fait en bleu, la cause en orange, la conséquence en rouge.
 * Les images réelles demandées (`livraisons/analyse-accident-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 24.3, I2 = 58.5, I3 = 97.5, I4 = 127.3, I5 = 163.6, I6 = 200.2, END = 242.3;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 243.2, X1 = 249.7, X2 = 256.7, X3 = 265.4;
const OUTRO_AT = o(X3);
export const ANALYSE_ACCIDENT_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const FC = DOM.f.c, CC = DOM.c.c, QC = DOM.q.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Sécuriser et recueillir', '', 0], [o(I2), '02', 'Comprendre ce qui s’est passé', '', 1], [o(I3), '03', 'Les causes profondes', '', 2],
  [o(I4), '04', 'Prévenir et suivre', '', 3], [o(I5), '05', "Les preuves d'audit", '', 0], [o(I6), '06', 'Cas pratique', '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · UNE GLISSADE'], [o(10.6), '', 'ACCROCHE · QUI OU COMMENT ?'], [o(I1), '01', 'ÉTAPES 1 ET 2'], [o(I1 + 1.15), '01', 'EXIGENCES · SÉCURISER LA SITUATION'],
  [o(39.3), '01', 'EXIGENCES · RECUEILLIR LES FAITS'], [o(I2), '02', 'ÉTAPES 3 ET 4'], [o(I2 + 1.15), '02', 'MÉTHODE · LA CHRONOLOGIE'], [o(66.4), '02', 'TERRAIN · LA GLISSADE'],
  [o(82.0), '02', 'EXPLICATION · FAIT, CAUSE, CONSÉQUENCE'], [o(I3), '03', 'ÉTAPE 5'], [o(I3 + 1.15), '03', 'SCHÉMA · LES 5 POURQUOI'], [o(106.3), '03', "SCHÉMA · LE DIAGRAMME D'ISHIKAWA"],
  [o(116.9), '03', "SCHÉMA · L'ARBRE DES CAUSES"], [o(122.0), '03', 'EXPLICATION · LES FACTEURS'], [o(I4), '04', 'ÉTAPES 6 ET 7'], [o(I4 + 1.15), '04', 'EXIGENCES · AGIR À LA SOURCE'],
  [o(135.6), '04', 'TERRAIN · LES MESURES'], [o(151.7), '04', 'MÉTHODE · SUIVRE LES ACTIONS'], [o(I5), '05', 'AUDIT · LES PREUVES'], [o(181.2), '05', 'LES ERREURS FRÉQUENTES'],
  [o(I6), '06', 'CAS PRATIQUE'], [o(I6 + 1.15), '06', 'TERRAIN · LE SOL HUMIDE'], [o(225.5), '06', 'À RETENIR'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, RED], [I2, FC], [I3, CC], [I4, GR], [I5, NV], [I6, GOLD], [X0, NV]];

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
const CheckPill: React.FC<{l: string; c?: string; fs?: number; bad?: boolean; dim?: boolean}> = ({l, c = GR, fs = 30, bad, dim}) => <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', border: `3px solid ${dim ? '#C3CAD6' : bad ? RED : c}`, borderRadius: 30, padding: '8px 20px 8px 10px', boxShadow: SHADOW}}>
  <div style={{width: 40, height: 40, borderRadius: 20, background: dim ? '#C3CAD6' : bad ? RED : c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 26}}>{dim ? '–' : bad ? '✕' : '✓'}</div>
  <div style={{fontWeight: 700, fontSize: fs, color: dim ? MUTE : INK, textDecoration: bad ? 'line-through' : undefined, textDecorationColor: RED}}>{l}</div>
</div>;
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>{children}</div></Pop>;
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
/** indicateur des sept étapes de la méthode */
const STEP_L = ['Sécuriser', 'Recueillir', 'Chronologie', 'Distinguer', 'Causes', 'Mesures', 'Suivre'];
const Stepper7: React.FC<{cur: number; at: number}> = ({cur, at}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4);
  const X = (i: number) => 120 + i * 140;
  const fill = (cur - 2 + prog(ts, at, at + 0.8)) / 6;
  return <div style={{position: 'absolute', left: 0, top: 262, width: 1080, height: 112, opacity: k}}>
    <div style={{position: 'absolute', left: X(0), width: X(6) - X(0), top: 30, height: 8, borderRadius: 4, background: '#D6DDE8'}} />
    <div style={{position: 'absolute', left: X(0), width: (X(6) - X(0)) * cl(fill), top: 30, height: 8, borderRadius: 4, background: GR}} />
    {STEP_L.map((l, i) => { const done = i + 1 < cur, now = i + 1 === cur; const p = now ? 1 + 0.08 * Math.sin(ts * 5) : 1; return <div key={l} style={{position: 'absolute', left: X(i) - 55, top: 0, width: 110, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 68, height: 68, borderRadius: 34, background: done || now ? GR : '#fff', border: `5px solid ${done || now ? GR : '#9FB3CC'}`, boxSizing: 'border-box', color: done || now ? '#fff' : MUTE, fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: now ? `0 0 20px ${GR}` : 'none'}}>{done ? '✓' : i + 1}</div>
      <div style={{marginTop: 4, fontWeight: 700, fontSize: 18, color: now ? GR : MUTE, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </div>;
};
const StepTitle: React.FC<{at: number; n: number; l: string; fs?: number}> = ({at, n, l, fs = 44}) => <Slide at={at} x={0} y={398} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>ÉTAPE {n}</div><div style={{fontWeight: 700, fontSize: fs, color: NV, whiteSpace: 'nowrap'}}>{l}</div></div></Slide>;
const SubHead: React.FC<{at: number; l: string; c?: string}> = ({at, l, c = NV}) => <Slide at={at} x={0} y={404} center dx={0} dy={20}><div style={{fontWeight: 700, fontSize: 40, color: c, whiteSpace: 'nowrap'}}>{l}</div></Slide>;
/** nœud rond : objet + libellé */
const NodeC: React.FC<{at: number; x: number; y: number; n: string; l: string; c: string; r?: number; w?: number}> = ({at, x, y, n, l, c, r = 64, w = 190}) => <Pop at={at} x={x} y={y}><div style={{width: w, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
  <div style={{width: 2 * r, height: 2 * r, borderRadius: r, background: '#fff', border: `6px solid ${c}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={r * 1.35} /></div>
  <div style={{marginTop: 8, fontWeight: 700, fontSize: 24, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div>
</div></Pop>;
/** puce carrée : objet + libellé (+ badge) */
const Chip: React.FC<{at: number; x: number; y: number; n: string; l: string; c: string; w?: number; h?: number; badge?: React.ReactNode; fs?: number}> = ({at, x, y, n, l, c, w = 300, h = 104, badge, fs = 25}) => <Pop at={at} x={x} y={y}><div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box'}}>
  <Obj n={n} size={h * 0.76} /><div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.08}}>{l}</div>
  {badge && <div style={{position: 'absolute', right: -14, top: -18}}>{badge}</div>}
</div></Pop>;
/** flaque d'huile brillante au sol */
const Puddle: React.FC<{x: number; y: number; rx: number; ts: number; op?: number}> = ({x, y, rx, ts, op = 1}) => <svg width={2 * rx + 40} height={rx * 0.5} viewBox={`${-rx - 20} ${-rx * 0.25} ${2 * rx + 40} ${rx * 0.5}`} style={{position: 'absolute', left: x - rx - 20, top: y - rx * 0.25, opacity: op, overflow: 'visible'}}>
  <defs><radialGradient id="oilG" cx="0.4" cy="0.4" r="0.7"><stop offset="0" stopColor="#5B5146" /><stop offset="0.6" stopColor="#2A241E" /><stop offset="1" stopColor="#14110E" /></radialGradient></defs>
  <path d={`M ${-rx} 0 C ${-rx} ${-rx * 0.2} ${-rx * 0.3} ${-rx * 0.22} 0 ${-rx * 0.17} C ${rx * 0.4} ${-rx * 0.24} ${rx} ${-rx * 0.18} ${rx} 0 C ${rx} ${rx * 0.16} ${rx * 0.2} ${rx * 0.2} ${-rx * 0.2} ${rx * 0.15} C ${-rx * 0.7} ${rx * 0.2} ${-rx} ${rx * 0.12} ${-rx} 0 Z`} fill="url(#oilG)" opacity={0.92} />
  <ellipse cx={-rx * 0.25 + 10 * Math.sin(ts * 1.5)} cy={-rx * 0.06} rx={rx * 0.35} ry={rx * 0.04} fill="#fff" opacity={0.35} />
  <ellipse cx={rx * 0.3} cy={rx * 0.04} rx={rx * 0.18} ry={rx * 0.025} fill="#B8A6FF" opacity={0.25} />
</svg>;
/** opérateur qui marche puis glisse (rotation autour des pieds) */
const Walker: React.FC<{x0: number; x1: number; y: number; h: number; t0: number; slip: number; flip?: boolean}> = ({x0, x1, y, h, t0, slip, flip}) => {
  const ts = useS();
  if (ts < t0) return null;
  const k = Math.min(1, (ts - t0) / (slip - t0));
  const f = prog(ts, slip, slip + 0.45, easeIn);
  const x = lerp(x0, x1, k) + 90 * f;
  const bob = ts < slip ? -Math.abs(Math.sin((ts - t0) * 9)) * 9 : 0;
  const rot = -84 * f;
  const [s] = src('operateur-marche');
  return <div style={{position: 'absolute', left: x, top: y + bob + 18 * f, width: 0, height: 0, opacity: prog(ts, t0, t0 + 0.2)}}>
    <Img src={staticFile(s)} style={{position: 'absolute', left: 0, bottom: 0, height: h, transform: `translateX(-50%) rotate(${rot}deg) scaleX(${flip ? -1 : 1})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 14px 18px rgba(20,25,40,0.25))'}} />
  </div>;
};
/** éclat d'impact */
const Burst: React.FC<{at: number; x: number; y: number; r?: number; c?: string}> = ({at, x, y, r = 90, c = RED}) => {
  const ts = useS();
  if (ts < at || ts > at + 0.9) return null;
  const k = prog(ts, at, at + 0.25, easeOut), q = 1 - prog(ts, at + 0.4, at + 0.9);
  const pts = Array.from({length: 16}, (_, i) => { const a = i * Math.PI / 8, rr = i % 2 ? r * 0.45 : r; return `${Math.cos(a) * rr * k},${Math.sin(a) * rr * k}`; }).join(' ');
  return <svg width={2 * r} height={2 * r} viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`} style={{position: 'absolute', left: x - r, top: y - r, opacity: q, overflow: 'visible'}}>
    <polygon points={pts} fill="#FFD43B" stroke={c} strokeWidth={6} strokeLinejoin="round" />
  </svg>;
};

/* ═════════════ accroche ═════════════ */
const FLOOR = 1000;
const SHook: React.FC = () => {
  const ts = useS();
  const alarm = ts >= 2.4 ? Math.max(0, Math.sin((ts - 2.4) * 7)) : 0;
  return <Sc a={0} b={10.6}>
    <Title at={0.2} y={262} kicker="SANTÉ ET SÉCURITÉ AU TRAVAIL" text="Analyse d'un accident du travail" hl={{accident: RED}} fs={58} />
    <div style={{position: 'absolute', left: 40, right: 40, top: FLOOR, height: 70, borderRadius: 20, background: 'linear-gradient(#D9DEE6, #EEF1F5)', opacity: prog(ts, 0.2, 0.6)}} />
    <Puddle x={600} y={FLOOR + 22} rx={170} ts={ts} op={prog(ts, 0.3, 0.7)} />
    <Pop at={0.6} x={860} y={FLOOR - 190}><Obj n="fuite-huile" size={170} /></Pop>
    <Walker x0={170} x1={520} y={FLOOR + 20} h={460} t0={0.4} slip={2.0} flip />
    <Burst at={2.42} x={400} y={FLOOR - 10} />
    {ts >= 2.4 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 540px ${FLOOR}px, rgba(215,38,61,${0.18 * alarm}), rgba(215,38,61,0) 60%)`, pointerEvents: 'none'}} />}
    <Pop at={2.6} x={640} y={760}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 34, letterSpacing: 4, padding: '8px 22px', borderRadius: 14, boxShadow: `0 10px 26px ${RED}66`}}>ACCIDENT</div></Pop>
    <Pop at={3.8} x={820} y={560}><div style={{transform: `rotate(${(ts - 3.8) * 120}deg)`}}><Obj n="repeter" size={120} /></div></Pop>
    <Pop at={8.6} x={140} y={1110} from={0.7}><div style={{width: 800, height: 120, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${GOLD}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', boxSizing: 'border-box'}}>
      <div style={{fontWeight: 900, fontSize: 70, color: GOLD, lineHeight: 1}}>?</div>
      <div style={{fontWeight: 700, fontSize: 36, color: NV}}>La première question à se poser</div>
    </div></Pop>
  </Sc>;
};
const SBlame: React.FC = () => {
  const ts = useS();
  const no = prog(ts, 13.5, 13.8);
  return <Sc a={10.6} b={20.9}>
    <Title at={10.8} y={262} kicker="LA PREMIÈRE QUESTION" text="Qui ou comment ?" hl={{comment: GR}} fs={64} />
    <Pop at={11.0} x={70} y={430} from={0.7}><div style={{position: 'relative', width: 455, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: 1 - 0.45 * no, filter: no > 0 ? `grayscale(${no})` : undefined}}>
      <div style={{fontWeight: 700, fontSize: 30, color: MUTE}}>Qui a commis l'erreur ?</div>
      <Head n="operateur-maintenance" d={220} ring={RED} />
      <Obj n="juge" size={110} />
    </div></Pop>
    {ts >= 12.3 && <div style={{position: 'absolute', left: 110, top: 560, transform: `rotate(-12deg) scale(${lerp(2, 1, prog(ts, 12.3, 12.5))})`, opacity: prog(ts, 12.3, 12.45), border: `8px double ${RED}`, borderRadius: 14, padding: '6px 18px', color: RED, fontWeight: 900, fontSize: 44, letterSpacing: 3, background: 'rgba(255,255,255,0.9)'}}>COUPABLE ?</div>}
    {ts >= 13.5 && <Cross at={13.5} x={297} y={690} r={110} />}
    <Pop at={15.3} x={555} y={430} from={0.7}><div style={{width: 455, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'center', gap: 22, padding: '20px 24px', boxSizing: 'border-box'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Obj n="loupe" size={120} /><div style={{fontWeight: 700, fontSize: 31, color: INK, lineHeight: 1.12}}>Comment l'accident a pu se produire ?</div></div>
      <div style={{height: 3, background: '#E3E8F0'}} />
      {ts >= 18.1 && <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: prog(ts, 18.1, 18.5), transform: `translateX(${(1 - prog(ts, 18.1, 18.5)) * 40}px)`}}><Obj n="bouclier" size={120} /><div style={{fontWeight: 700, fontSize: 31, color: INK, lineHeight: 1.12}}>Quelles mesures pour éviter qu'il se reproduise ?</div></div>}
    </div></Pop>
    <PillAt at={19.3} y={1000} bg={GR} fs={36}>comprendre, puis prévenir</PillAt>
  </Sc>;
};
const SObjective: React.FC = () => <Sc a={20.9} b={I1 - 0.75}>
  <Title at={21.0} y={262} kicker="C'EST TOUT L'OBJECTIF DE" text="L'analyse des accidents" hl={{accidents: RED}} fs={58} />
  <Pop at={21.5} x={540 - 230} y={450}><Obj n="dominos" size={460} float={3} /></Pop>
  <PillAt at={22.4} y={980} bg={NV} fs={36}>une méthode en 7 étapes</PillAt>
</Sc>;

/* ═════════════ 01 — sécuriser et recueillir (étapes 1 et 2) ═════════════ */
const SSecure: React.FC = () => {
  const ts = useS();
  const tape = prog(ts, 33.1, 34.1, easeInOut);
  const P = 2 * (880 + 260);
  return <Sc a={I1 + 1.15} b={39.3}>
    <Stepper7 cur={1} at={I1 + 1.25} />
    <StepTitle at={25.8} n={1} l="Sécuriser la situation" />
    <PhotoCard n="photo-glissade-huile" at={26.4} x={70} y={470} w={940} h={300} c={RED}>
      <Tag at={26.7} c={RED}>AVANT TOUTE INVESTIGATION</Tag>
      {tape > 0 && <svg width={940} height={300} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={30} y={20} width={880} height={260} rx={18} fill="none" stroke={RED} strokeWidth={14} strokeDasharray={`${P * tape} 9999`} />
        <rect x={30} y={20} width={880} height={260} rx={18} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray="26 26" opacity={tape >= 1 ? 1 : 0} />
      </svg>}
    </PhotoCard>
    {([['Porter assistance à la victime', 'trousse-secours', 29.7], ['Déclencher les secours', 'appel-secours', 31.1], ['Sécuriser la zone', 'cones-balisage', 33.1]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={800}><div style={{position: 'relative'}}>
      <Tile n={n} l={l} w={300} h={270} fs={28} c={RED} ok={at + 0.5} />
      <div style={{position: 'absolute', left: -12, top: -14, width: 48, height: 48, borderRadius: 24, background: RED, color: '#fff', fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>{i + 1}</div>
    </div></Pop>)}
    <PillAt at={34.3} y={1100} bg={RED} fs={34}>éviter un sur-accident</PillAt>
    <Slide at={36.6} x={0} y={1192} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 40, padding: '6px 24px 6px 10px', boxShadow: SHADOW, border: `4px solid ${GR}`}}><Obj n="coeur" size={56} /><span style={{fontWeight: 700, fontSize: 30, color: NV}}>la prise en charge des personnes d'abord</span></div></Slide>
  </Sc>;
};
const INFOS: [string, string, number][] = [['Témoignages', 'bulle-commentaire', 46.8], ['Photographies', 'appareil-photo', 47.8], ['Conditions de travail', 'ampoule', 48.8], ['Équipements utilisés', 'caisse-outils', 50.3], ['Documents', 'procedures', 51.4]];
const SCollect: React.FC = () => <Sc a={39.3} b={I2 - 0.75}>
  <Stepper7 cur={2} at={39.4} />
  <StepTitle at={39.8} n={2} l="Recueillir les informations" />
  <PhotoCard n="photo-enquete-accident" at={42.6} x={70} y={470} w={940} h={300} c={FC} pos="50% 30%"><Tag at={42.9} c={FC}>L'ÉQUIPE D'INVESTIGATION</Tag></PhotoCard>
  {INFOS.map(([l, n, at], i) => <NodeC key={l} at={at} x={45 + i * 200} y={800} n={n} l={l} c={FC} />)}
  <Slide at={53.0} x={0} y={1020} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>les faits doivent être recueillis…</div></Slide>
  <Row y={1074} gap={18}>
    <PopI at={54.3}><CheckPill l="rapidement" c={GR} fs={30} /></PopI>
    <PopI at={55.2}><CheckPill l="sans orienter les témoins" c={GR} fs={30} /></PopI>
  </Row>
  <Slide at={56.5} x={0} y={1166} center dx={0} dy={20}><CheckPill l="conclusion prédéterminée" bad fs={28} /></Slide>
</Sc>;

/* ═════════════ 02 — comprendre ce qui s'est passé (étapes 3 et 4) ═════════════ */
const SChrono: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 61.9, 62.8, easeInOut);
  const AY = 640;
  const PH: [string, string, number, string, string][] = [['AVANT', 'operateur-marche', 63.8, NV, 'il circule dans l’atelier'], ['PENDANT', 'panneau-sol-glissant', 64.6, RED, 'la glissade'], ['APRÈS', 'trousse-secours', 65.2, GR, 'les secours, la blessure']];
  return <Sc a={I2 + 1.15} b={66.4}>
    <Stepper7 cur={3} at={I2 + 1.25} />
    <StepTitle at={59.9} n={3} l="Reconstituer la chronologie" />
    {k > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <line x1={90} y1={AY} x2={lerp(90, 990, k)} y2={AY} stroke={NV} strokeWidth={10} strokeLinecap="round" />
      {k > 0.95 && <polygon points={`990,${AY - 18} 1020,${AY} 990,${AY + 18}`} fill={NV} />}
      {[360, 720].map((x) => k * 900 > x - 90 && <line key={x} x1={x} y1={AY - 26} x2={x} y2={AY + 26} stroke={NV} strokeWidth={6} />)}
    </svg>}
    <Pop at={62.3} x={470} y={480}><div style={{transform: `rotate(${(ts - 62.3) * 90}deg)`}}><Obj n="chrono" size={110} /></div></Pop>
    {PH.map(([l, n, at, c, sub], i) => <Pop key={l} at={at} x={70 + i * 325} y={AY + 50}><div style={{width: 290, height: 330, borderRadius: 28, background: '#fff', boxShadow: i === 1 ? `0 0 30px ${RED}66, ${SHADOW}` : SHADOW, borderTop: `10px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 30, letterSpacing: 4, color: c}}>{l}</div>
      <Obj n={n} size={150} />
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: INK, textAlign: 'center', lineHeight: 1.1}}>{sub}</div>
    </div></Pop>)}
  </Sc>;
};
const CIRC: [string, string, number][] = [['Origine de la fuite', 'fuite-huile', 74.6], ["Présence d'un balisage", 'cones-balisage', 75.8], ['Organisation du nettoyage', 'kit-antipollution', 77.2], ['Circulation dans la zone', 'pas', 78.9], ["Conditions d'intervention", 'cle', 80.2]];
const QB = <div style={{width: 40, height: 40, borderRadius: 20, background: GOLD, color: '#fff', fontWeight: 900, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>?</div>;
const SExample: React.FC = () => <Sc a={66.4} b={82.0}>
  <Ribbon at={66.6} y={262}>EXEMPLE</Ribbon>
  <PhotoCard n="photo-glissade-huile" at={67.6} x={70} y={380} w={940} h={460} c={RED}>
    <Tag at={67.9} c={RED}>ATELIER DE MAINTENANCE</Tag>
    <Hotspot at={69.1} x={153} y={410} l="flaque d'huile" />
    <Hotspot at={71.2} x={394} y={281} l="blessure au bras" side="left" />
  </PhotoCard>
  <Slide at={72.5} x={0} y={866} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>reconstituer les circonstances</div></Slide>
  {CIRC.map(([l, n, at], i) => <Chip key={l} at={at} x={i < 3 ? 60 + i * 330 : 225 + (i - 3) * 330} y={i < 3 ? 924 : 1046} n={n} l={l} c={GOLD} badge={QB} />)}
</Sc>;
const FCC: [Dm, string, string, number][] = [['f', "l'événement objectivement établi", "la glissade de l'opérateur", 86.9], ['c', 'un élément qui a contribué à sa survenue', "la flaque d'huile issue de la fuite", 89.7], ['q', 'le dommage subi', 'la blessure au bras', 92.9]];
const SFCC: React.FC = () => {
  const ts = useS();
  const shake = ts >= 95.8 && ts < 96.6 ? Math.sin((ts - 95.8) * 40) * 6 * (1 - (ts - 95.8) / 0.8) : 0;
  return <Sc a={82.0} b={I3 - 0.75}>
    <Stepper7 cur={4} at={82.1} />
    <StepTitle at={82.6} n={4} l="Fait, cause ou conséquence ?" fs={42} />
    {FCC.map(([d, def, ex, at], i) => <Slide key={d} at={at} x={70} y={480 + i * 226} dx={120}><div style={{width: 940, height: 200, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', boxSizing: 'border-box', transform: `translateX(${shake * (i % 2 ? -1 : 1)}px)`}}>
      <Insigne d={d} s={140} />
      <div style={{flex: 1}}>
        <div style={{fontWeight: 700, fontSize: 44, color: DOM[d].d, lineHeight: 1}}>{DOM[d].t}</div>
        <div style={{fontWeight: 700, fontSize: 28, color: INK, marginTop: 6, lineHeight: 1.1}}>{def}</div>
        <div style={{marginTop: 10, display: 'inline-block', background: DOM[d].l, color: DOM[d].d, fontWeight: 700, fontStyle: 'italic', fontSize: 24, padding: '4px 14px', borderRadius: 12}}>ex. : {ex}</div>
      </div>
    </div></Slide>)}
    {[0, 1].map((i) => <Pop key={i} at={95.9 + i * 0.2} x={880} y={658 + i * 226}><div style={{width: 76, height: 76, borderRadius: 38, background: RED, color: '#fff', fontWeight: 900, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 20px ${RED}88`, lineHeight: 1}}>≠</div></Pop>)}
  </Sc>;
};

/* ═════════════ 03 — les causes profondes (étape 5) ═════════════ */
const S5Why: React.FC = () => <Sc a={I3 + 1.15} b={106.3}>
  <Stepper7 cur={5} at={I3 + 1.25} />
  <StepTitle at={98.9} n={5} l="Rechercher les causes profondes" fs={40} />
  <Row y={480} gap={14}>
    {['5 Pourquoi', 'Ishikawa', 'Arbre des causes'].map((l, i) => <PopI key={l} at={101.1 + i * 0.3}><Pill bg="#fff" fg={CC} line={CC} fs={28}>{l}</Pill></PopI>)}
  </Row>
  <Slide at={103.0} x={80} y={580} dx={-60}><div style={{width: 380, height: 84, borderRadius: 20, background: FC, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', boxSizing: 'border-box', boxShadow: SHADOW}}><Insigne d="f" s={60} />le fait</div></Slide>
  {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={103.5 + i * 0.42} x={110 + i * 100} y={680 + i * 96}><div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <div style={{width: 340, height: 80, borderRadius: 20, background: '#fff', border: `4px solid ${CC}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
      <div style={{width: 48, height: 48, borderRadius: 24, background: CC, color: '#fff', fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
      <div style={{fontWeight: 700, fontSize: 32, color: DOM.c.d}}>Pourquoi&nbsp;?</div>
    </div>
  </div></Pop>)}
  <Pop at={105.6} x={870} y={1040}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Obj n="cible" size={120} /><div style={{fontWeight: 700, fontSize: 26, color: RED}}>cause profonde</div></div></Pop>
</Sc>;
const BONES: [string, string, number, number, number, number, number][] = [['Méthodes', 'procedures', 111.0, 250, 180, -1, 0], ['Matériel', 'caisse-outils', 111.8, 480, 410, -1, 0], ['Milieu', 'usine', 112.6, 710, 640, -1, 0], ["Main-d'œuvre", 'ouvrier', 113.4, 360, 290, 1, 0], ['Matière', 'fuite-huile', 114.1, 590, 520, 1, 0]];
const SIshikawa: React.FC = () => {
  const ts = useS();
  const SY = 830;
  return <Sc a={106.3} b={116.9}>
    <Stepper7 cur={5} at={106.4} />
    <SubHead at={106.6} l="Le diagramme d'Ishikawa" c={CC} />
    {ts >= 107.6 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <line x1={80} y1={SY} x2={lerp(80, 800, prog(ts, 107.6, 108.4))} y2={SY} stroke={NV} strokeWidth={10} strokeLinecap="round" />
      {BONES.map(([l, , at, x0, x1, dir]) => { const k = prog(ts, at - 0.3, at); return k > 0 && <line key={l} x1={x0} y1={SY} x2={lerp(x0, x1, k)} y2={lerp(SY, SY + dir * 220, k)} stroke="#5B6B7F" strokeWidth={7} strokeLinecap="round" />; })}
      {ts >= 114.9 && <line x1={790} y1={SY} x2={lerp(790, 730, prog(ts, 114.9, 115.3))} y2={lerp(SY, SY + 220, prog(ts, 114.9, 115.3))} stroke={GOLD} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />}
    </svg>}
    <Pop at={108.1} x={810} y={SY - 62}><div style={{width: 200, height: 124, borderRadius: 20, background: RED, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>Accident</div></Pop>
    {BONES.map(([l, n, at, , x1, dir]) => <Pop key={l} at={at} x={x1 - 95} y={dir < 0 ? SY - 220 - 128 : SY + 220 + 6}><div style={{width: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#fff', borderRadius: 20, boxShadow: SHADOW, padding: '6px 4px', border: `3px solid ${CC}`}}><Obj n={n} size={76} /><div style={{fontWeight: 700, fontSize: 25, color: DOM.c.d}}>{l}</div></div></Pop>)}
    <Pop at={115.1} x={620} y={SY + 236}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: GOLD, width: 220, textAlign: 'center'}}>+ selon le contexte</div></Pop>
  </Sc>;
};
const TREE: [number, number, number, number][] = [[880, 790, 118.1, -1], [640, 660, 118.6, 0], [640, 920, 118.9, 0], [400, 580, 119.6, 1], [400, 790, 119.9, 1], [400, 1000, 120.2, 2], [160, 660, 120.8, 3], [160, 900, 121.1, 4]];
const SArbre: React.FC = () => {
  const ts = useS();
  return <Sc a={116.9} b={122.0}>
    <Stepper7 cur={5} at={117.0} />
    <SubHead at={117.2} l="L'arbre des causes" c={CC} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {TREE.map(([x, y, at, p], i) => { if (p < 0 || ts < at) return null; const [px, py] = TREE[p]; const k = prog(ts, at - 0.2, at + 0.2); return <line key={i} x1={px - 70} y1={py} x2={lerp(px - 70, x + 70, k)} y2={lerp(py, y, k)} stroke="#5B6B7F" strokeWidth={6} strokeLinecap="round" />; })}
    </svg>
    {TREE.map(([x, y, at], i) => <Pop key={i} at={at} x={x - 70} y={y - 40}><div style={{width: 140, height: 80, borderRadius: 18, background: i === 0 ? RED : '#fff', border: `4px solid ${i === 0 ? RED : FC}`, boxShadow: SHADOW, color: i === 0 ? '#fff' : DOM.f.d, fontWeight: 700, fontSize: i === 0 ? 26 : 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 0 ? 'Accident' : 'fait'}</div></Pop>)}
    <Slide at={120.4} x={0} y={1110} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>les relations entre les faits</div></Slide>
  </Sc>;
};
const SFactors: React.FC = () => <Sc a={122.0} b={I4 - 0.75}>
  <Stepper7 cur={5} at={122.1} />
  <SubHead at={122.3} l="Les facteurs pertinents" c={CC} />
  {([['Techniques', 'engrenages-imbriques', 124.0], ['Humains', 'ouvrier', 124.9], ['Organisationnels', 'organigramme', 125.4]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={520}><Tile n={n} l={l} w={300} h={320} fs={32} c={CC} ok={at + 0.4} /></Pop>)}
  <PhotoCard n="photo-reunion-analyse" at={122.6} x={70} y={880} w={940} h={330} c={CC} pos="50% 35%"><Tag at={122.9} c={CC}>ANALYSE EN ÉQUIPE</Tag></PhotoCard>
</Sc>;

/* ═════════════ 04 — prévenir et suivre (étapes 6 et 7) ═════════════ */
const HIER: [string, string][] = [['Supprimer le danger', GR], ['Remplacer par moins dangereux', '#38A852'], ['Protéger à la source (technique)', '#5DB86F'], ['Organiser, former, informer', '#9FB3CC'], ["Protéger l'individu (EPI)", '#C3CDDB']];
const SHierarchy: React.FC = () => {
  const ts = useS();
  return <Sc a={I4 + 1.15} b={135.6}>
    <Stepper7 cur={6} at={I4 + 1.25} />
    <StepTitle at={128.7} n={6} l="Définir les mesures de prévention" fs={40} />
    {HIER.map(([l, c], i) => { const at = 130.9 + i * 0.25; const w = 940 - i * 110; const hi = i < 3 && ts >= 133.0 + (i === 0 ? 0 : 0.9) ? 0.5 + 0.5 * Math.sin((ts - 133) * 5) : 0; return <Pop key={l} at={at} x={540 - w / 2} y={490 + i * 120}><div style={{width: w, height: 104, borderRadius: 20, background: c, color: i < 3 ? '#fff' : INK, fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: hi ? `0 0 ${16 + 20 * hi}px ${GR}` : SHADOW}}>{l}</div></Pop>; })}
    {ts >= 131.4 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 131.4, 131.8)}}>
      <line x1={120} y1={1060} x2={120} y2={760} stroke={GR} strokeWidth={8} strokeLinecap="round" />
      <polygon points="100,770 120,730 140,770" fill={GR} />
      <text x={0} y={0} transform="translate(90 905) rotate(-90)" textAnchor="middle" fontWeight={700} fontSize={22} letterSpacing={3} fill={GR}>PLUS EFFICACE</text>
    </svg>}
    <Slide at={133.0} x={0} y={1110} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 12}}><CheckPill l="supprimer ou réduire les dangers à la source" c={GR} fs={28} /></div></Slide>
    <Pop at={133.4} x={820} y={1190}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 18, color: MUTE}}>ISO 45001 · § 8.1.2</div></Pop>
  </Sc>;
};
const ACTIONS: [string, string, number][] = [['Réparer la fuite', 'cle', 138.0], ['Améliorer la rétention', 'bac-retention', 139.4], ["Réorganiser la zone", 'cones-balisage', 142.3], ['Contrôle périodique', 'calendrier', 144.5]];
const SActions: React.FC = () => <Sc a={135.6} b={146.8}>
  <Title at={135.8} y={262} kicker="DANS NOTRE EXEMPLE" text="Des mesures à la source" hl={{source: GR}} fs={58} />
  <PhotoCard n="photo-reparation-fuite" at={136.4} x={70} y={410} w={940} h={330} c={GR} pos="50% 28%"><Tag at={136.7} c={GR}>ATELIER DE MAINTENANCE</Tag></PhotoCard>
  {ACTIONS.map(([l, n, at], i) => <Pop key={l} at={at} x={70 + (i % 2) * 485} y={780 + Math.floor(i / 2) * 170}><div style={{position: 'relative', width: 455, height: 150, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
    <Obj n={n} size={104} /><div style={{flex: 1, fontWeight: 700, fontSize: 29, color: INK, lineHeight: 1.1}}>{l}</div>
    <div style={{position: 'relative', width: 56, height: 56, flexShrink: 0}}><Check at={at + 0.5} x={28} y={28} r={26} /></div>
  </div></Pop>)}
</Sc>;
const SConsignes: React.FC = () => {
  const ts = useS();
  return <Sc a={146.8} b={151.7}>
    <Title at={147.0} y={262} kicker="ATTENTION" kc={RED} text="Le simple rappel des consignes" hl={{consignes: GOLD}} fs={52} />
    <Pop at={147.4} x={540 - 170} y={430}><Obj n="megaphone" size={340} /></Pop>
    {ts >= 147.6 && [0, 1, 2].map((k) => { const ph = ((ts - 147.6) * 1.4 + k / 3) % 1; return <div key={k} style={{position: 'absolute', left: 740 + ph * 120, top: 560 - ph * 60, width: 40 + ph * 120, height: 80 + ph * 200, borderRadius: '50%', borderRight: `8px solid ${GOLD}`, opacity: 1 - ph}} />; })}
    {ts >= 150.3 && <div style={{position: 'absolute', left: 140, top: 830, transform: `rotate(-8deg) scale(${lerp(2.2, 1, prog(ts, 150.3, 150.52))})`, opacity: prog(ts, 150.3, 150.45), border: `9px double ${RED}`, borderRadius: 16, padding: '10px 24px', background: 'rgba(255,255,255,0.92)', color: RED, fontWeight: 900, fontSize: 54, letterSpacing: 2, boxShadow: '0 10px 30px rgba(0,0,0,0.15)'}}>PAS LA SEULE RÉPONSE</div>}
  </Sc>;
};
const FOLLOW: [string, string][] = [['Réparer la fuite', 'cle'], ['Contrôle périodique', 'calendrier']];
const SFollow: React.FC = () => {
  const ts = useS();
  const COLS = [300, 165, 160, 160, 175], X0f = 40, Y0 = 490, RH = 150;
  const cx = (c: number) => X0f + COLS.slice(0, c).reduce((a, b) => a + b, 0);
  const HD = ['Action', 'Responsable', 'Échéance', 'Preuve', 'Efficacité'];
  const HAT = [154.6, 156.2, 157.8, 159.3, 161.0];
  return <Sc a={151.7} b={I5 - 0.75}>
    <Stepper7 cur={7} at={151.8} />
    <StepTitle at={152.4} n={7} l="Suivre les actions" />
    <div style={{position: 'absolute', left: X0f, top: Y0, width: 960, height: 64, borderRadius: '18px 18px 0 0', background: NV, display: 'flex', opacity: prog(ts, 154.4, 154.8)}}>
      {HD.map((h, i) => <div key={h} style={{width: COLS[i], display: 'flex', alignItems: 'center', justifyContent: 'center', color: ts >= HAT[i] ? '#fff' : '#6F84A8', fontWeight: 700, fontSize: 22}}>{h}</div>)}
    </div>
    {FOLLOW.map(([l, n], r) => { const y = Y0 + 64 + r * RH; const k = prog(ts, 154.8 + r * 0.2, 155.2 + r * 0.2, easeOut); return <div key={l} style={{position: 'absolute', left: X0f, top: y, width: 960, height: RH, background: r % 2 ? '#F6F8FC' : '#fff', borderBottom: '2px solid #E3E8F0', boxShadow: SHADOW, opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
      <div style={{position: 'absolute', left: 14, top: 0, width: COLS[0] - 20, height: RH, display: 'flex', alignItems: 'center', gap: 10}}><Obj n={n} size={80} /><div style={{fontWeight: 700, fontSize: 27, color: INK, lineHeight: 1.05}}>{l}</div></div>
      {ts >= 156.2 + r * 0.2 && <div style={{position: 'absolute', left: cx(1) + 38, top: 30, transform: `scale(${Math.min(1.06, sp(ts, 156.2 + r * 0.2))})`}}><Head n="responsable" d={90} ring={NV} bw={4} /></div>}
      {ts >= 157.8 + r * 0.2 && <div style={{position: 'absolute', left: cx(2) + 30, top: 22, transform: `scale(${Math.min(1.06, sp(ts, 157.8 + r * 0.2))})`}}><Obj n="calendrier" size={100} /></div>}
      {ts >= 159.3 + r * 0.2 && <div style={{position: 'absolute', left: cx(3) + 30, top: 22, transform: `scale(${Math.min(1.06, sp(ts, 159.3 + r * 0.2))})`}}><Obj n={r === 0 ? 'appareil-photo' : 'rapport-accident'} size={100} /></div>}
      {ts >= 161.0 + r * 0.3 && <div style={{position: 'absolute', left: cx(4) + 18, top: 52, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, 161.0 + r * 0.3, 161.2 + r * 0.3))})`, opacity: prog(ts, 161.0 + r * 0.3, 161.15 + r * 0.3), border: `5px double ${GR}`, borderRadius: 10, padding: '2px 10px', color: GR, fontWeight: 700, fontSize: 24, background: 'rgba(255,255,255,0.9)'}}>VÉRIFIÉE</div>}
    </div>; })}
    <Row y={900} gap={14}>
      {([['un responsable', 156.2], ['une échéance', 157.8], ['une preuve de réalisation', 159.3]] as [string, number][]).map(([l, at]) => <PopI key={l} at={at + 0.2}><CheckPill l={l} c={NV} fs={26} /></PopI>)}
    </Row>
    <PillAt at={161.0} y={1020} bg={GR} fs={34}>puis vérifier l'efficacité</PillAt>
  </Sc>;
};

/* ═════════════ 05 — l'audit : la grille des preuves, puis les erreurs fréquentes ═════════════ */
const PROOFS: [string, string, number][] = [["Rapport d'accident", 'rapport-accident', 166.5], ['Témoignages recueillis', 'bulle-commentaire', 167.9], ['Photographies et éléments matériels', 'appareil-photo', 169.5], ["Chronologie de l'événement", 'chrono', 172.3],
  ['Analyse des causes', 'insigne-cause', 173.9], ["Plan d'action", 'clipboard', 175.6], ['Preuves de réalisation', 'certificat', 176.9], ["Résultats de la vérification d'efficacité", 'courbe-hausse', 178.8]];
const SProofs: React.FC = () => {
  const ts = useS();
  const Y0 = 410, RH = 104;
  const cur = PROOFS.reduce((a, [, , at], i) => (ts >= at ? i : a), -1);
  const mv = cur > 0 ? prog(ts, PROOFS[cur][2], PROOFS[cur][2] + 0.35, easeInOut) : 1;
  const ly = cur < 0 ? Y0 + 56 : lerp(Y0 + 56 + Math.max(0, cur - 1) * RH, Y0 + 56 + cur * RH, mv);
  return <Sc a={I5 + 1.15} b={181.2}>
    <Title at={I5 + 1.25} y={262} kicker="LORS D'UN AUDIT" text="Les preuves à rechercher" hl={{preuves: GR}} fs={54} />
    <div style={{position: 'absolute', left: 50, top: Y0, width: 980, height: 56, borderRadius: '18px 18px 0 0', background: NV, display: 'flex', alignItems: 'center', opacity: prog(ts, 164.9, 165.3)}}>
      <div style={{flex: 1, paddingLeft: 110, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>PREUVE À RECHERCHER</div>
      <div style={{width: 190, textAlign: 'center', color: '#9BE3C4', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>EXAMINÉE</div>
    </div>
    {PROOFS.map(([l, n, at], r) => { const k = prog(ts, at - 0.1, at + 0.3, easeOut); return <div key={l} style={{position: 'absolute', left: 50, top: Y0 + 56 + r * RH, width: 980, height: RH, background: r % 2 ? '#F6F8FC' : '#fff', borderBottom: '2px solid #E3E8F0', opacity: k, transform: `translateX(${(1 - k) * 60}px)`, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 18, boxSizing: 'border-box', boxShadow: r === 7 ? SHADOW : undefined}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: GR, color: '#fff', fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r + 1}</div>
      <Obj n={n} size={84} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 29, color: INK, lineHeight: 1.05}}>{l}</div>
      <div style={{position: 'relative', width: 190, height: RH, flexShrink: 0}}>{ts >= at + 0.45 && <div style={{position: 'absolute', left: 30, top: 28, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 0.45, at + 0.65))})`, opacity: prog(ts, at + 0.45, at + 0.6), border: `5px double ${GR}`, borderRadius: 10, padding: '2px 12px', color: GR, fontWeight: 700, fontSize: 26, letterSpacing: 2, background: 'rgba(255,255,255,0.9)'}}>VU ✓</div>}</div>
    </div>; })}
    {cur >= 0 && <div style={{position: 'absolute', left: 860, top: ly - 20, transform: `rotate(${Math.sin(ts * 3) * 8}deg)`, zIndex: 6, opacity: 1 - prog(ts, 180.4, 180.8)}}><Obj n="loupe" size={120} /></div>}
  </Sc>;
};
const ERRORS: [string, string, number][] = [['Chercher immédiatement un coupable', 'juge', 183.1], ['Confondre cause immédiate et cause profonde', 'insigne-cause', 185.4], ['Se baser uniquement sur les témoignages', 'bulle-commentaire', 188.3],
  ['Conclure trop vite à une erreur humaine', 'ouvrier', 190.9], ['Définir des actions sans traiter les causes', 'clipboard', 193.6], ["Clôturer sans vérifier l'efficacité", 'archives', 196.8]];
const SErrors: React.FC = () => <Sc a={181.2} b={I6 - 0.75}>
  <Title at={181.3} y={262} kicker="À ÉVITER" kc={RED} text="Les erreurs fréquentes" hl={{erreurs: RED}} fs={58} />
  {ERRORS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={410 + i * 136} n={n} l={l} c={RED} num={`${i + 1}`} bad h={120} fs={30} />)}
</Sc>;

/* ═════════════ 06 — cas pratique, puis ce qu'il faut retenir ═════════════ */
const FlowCard: React.FC<{at: number; x: number; n: string; l: string; c: string; bad?: boolean}> = ({at, x, n, l, c, bad}) => <Pop at={at} x={x} y={860}><div style={{position: 'relative', width: 280, height: 270, borderRadius: 26, background: '#fff', boxShadow: bad ? `0 0 26px ${RED}66, ${SHADOW}` : SHADOW, borderTop: `9px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 12, boxSizing: 'border-box'}}>
  <Obj n={n} size={130} /><div style={{fontWeight: 700, fontSize: 26, color: INK, textAlign: 'center', lineHeight: 1.08}}>{l}</div>
</div></Pop>;
const SCase1: React.FC = () => {
  const ts = useS();
  return <Sc a={I6 + 1.15} b={213.9}>
    <Ribbon at={I6 + 1.25} y={262} c={NV}>CAS PRATIQUE</Ribbon>
    <PhotoCard n="photo-sol-humide" at={201.8} x={70} y={380} w={940} h={440} c={RED}>
      <Tag at={202.1} c={RED}>SOL RÉGULIÈREMENT HUMIDE</Tag>
      <Hotspot at={203.9} x={579} y={288} l="sol humide" side="left" />
      {ts >= 210.9 && <Hotspot at={210.9} x={579} y={288} l="même endroit" c={GOLD} />}
    </PhotoCard>
    <FlowCard at={202.2} x={50} n="panneau-sol-glissant" l="Une chute" c={RED} />
    <FlowCard at={206.6} x={400} n="megaphone" l="Sensibilisation du personnel" c={NV} />
    <FlowCard at={210.6} x={750} n="panneau-sol-glissant" l="Une autre chute" c={RED} bad />
    {ts >= 206.4 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <line x1={335} y1={995} x2={lerp(335, 395, prog(ts, 206.4, 206.7))} y2={995} stroke={NV} strokeWidth={8} strokeLinecap="round" />
      {ts >= 209.2 && <line x1={685} y1={995} x2={lerp(685, 745, prog(ts, 209.2, 209.5))} y2={995} stroke={NV} strokeWidth={8} strokeLinecap="round" />}
    </svg>}
    <Pop at={209.3} x={560} y={1150}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: MUTE}}>quelques semaines plus tard</div></Pop>
    <QMark at={212.9} x={480} y={1170} s={90} />
  </Sc>;
};
const EXAM: [string, string, number][] = [["Origine de l'humidité", 'goutte', 220.2], ['Drainage', 'caniveau-eaux-usees', 221.8], ['État du sol', 'panneau-sol-glissant', 222.5], ['Prévention collective', 'cones-balisage', 223.6]];
const SCase2: React.FC = () => <Sc a={213.9} b={225.5}>
  <Title at={214.0} y={262} kicker="LE PROBLÈME" text="La cause environnementale" hl={{environnementale: RED}} fs={56} />
  <Slide at={215.4} x={70} y={410} dx={-100}><div style={{width: 455, height: 320, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${MUTE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14, boxSizing: 'border-box'}}>
    <Obj n="megaphone" size={130} /><div style={{fontWeight: 700, fontSize: 30, color: INK}}>Le comportement</div><CheckPill l="traité" dim fs={26} />
  </div></Slide>
  <Slide at={216.9} x={555} y={410} dx={100}><div style={{width: 455, height: 320, borderRadius: 28, background: '#fff', boxShadow: `0 0 26px ${RED}44, ${SHADOW}`, borderTop: `9px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14, boxSizing: 'border-box'}}>
    <Obj n="goutte" size={130} /><div style={{fontWeight: 700, fontSize: 30, color: INK, textAlign: 'center'}}>La cause environnementale</div><CheckPill l="non supprimée" bad fs={26} />
  </div></Slide>
  <Slide at={219.3} x={0} y={770} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 10}}><Obj n="loupe" size={60} /><span style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>il faut notamment examiner</span></div></Slide>
  {EXAM.map(([l, n, at], i) => <Chip key={l} at={at} x={70 + (i % 2) * 485} y={850 + Math.floor(i / 2) * 140} n={n} l={l} c={GR} w={455} h={118} fs={29} />)}
</Sc>;
const SRetenir: React.FC = () => {
  const ts = useS();
  const bar = (i: number) => prog(ts, 235.6 + i * 0.25, 236.0 + i * 0.25, easeOut);
  return <Sc a={225.5} b={236.9}>
    <Ribbon at={225.6} y={262} c={NV}>À RETENIR</Ribbon>
    <Slide at={228.0} x={70} y={380}><div style={{position: 'relative', width: 940, height: 130, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box', opacity: ts >= 228.7 ? 0.7 : 1}}>
      <Obj n="juge" size={100} /><div style={{flex: 1, fontWeight: 700, fontSize: 31, color: INK, textDecoration: ts >= 228.7 ? 'line-through' : undefined, textDecorationColor: RED}}>rechercher un responsable à sanctionner</div>
      <div style={{position: 'relative', width: 64, height: 64}}><Cross at={228.7} x={32} y={32} r={30} /></div>
    </div></Slide>
    {([['Comprendre les mécanismes de l’événement', 'engrenages-imbriques', 231.9], ['Identifier les causes', 'insigne-cause', 233.9], ['Renforcer les barrières de prévention', 'bouclier', 235.4]] as [string, string, number][]).map(([l, n, at], i) => <CheckRow key={l} at={at} y={560 + i * 140} n={n} l={l} c={GR} num={`${i + 1}`} h={120} fs={31} />)}
    {ts >= 235.5 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[0, 1, 2].map((i) => <rect key={i} x={480 + i * 110} y={1000 + (1 - bar(i)) * 40} width={46} height={200} rx={12} fill={GR} opacity={0.85 * bar(i)} />)}
      <line x1={120} y1={1100} x2={lerp(120, 460, prog(ts, 236.0, 236.4))} y2={1100} stroke={RED} strokeWidth={12} strokeLinecap="round" />
      {ts >= 236.4 && <polygon points="460,1080 494,1100 460,1120" fill={RED} />}
    </svg>}
    <Pop at={235.7} x={80} y={1040}><div style={{fontWeight: 700, fontSize: 24, color: RED, letterSpacing: 2}}>DANGER</div></Pop>
  </Sc>;
};
const SLoop: React.FC = () => {
  const ts = useS();
  const cx = 540, cy = 800, R = 270;
  const nodes: [string, string, number, string][] = [['Accident', 'panneau-sol-glissant', 237.7, RED], ['Analyse sans amélioration', 'loupe', 238.4, MUTE], ['Il se reproduit', 'repeter', 240.3, RED]];
  const ang = [-90, 30, 150];
  return <Sc a={236.9} b={END - 0.05}>
    <Title at={237.0} y={262} kicker="SANS AMÉLIORATION RÉELLE" text="Le risque de se reproduire" hl={{reproduire: RED}} fs={54} />
    {ts >= 237.6 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#F3C1C7" strokeWidth={10} strokeDasharray="18 14" transform={`rotate(${(ts - 237.6) * 40} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={RED} strokeWidth={10} strokeDasharray={`${2 * Math.PI * R * Math.min(1, prog(ts, 237.6, 241.0))} 9999`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
    </svg>}
    {nodes.map(([l, n, at, c], i) => { const a = ang[i] * Math.PI / 180; return <NodeC key={l} at={at} x={cx + R * Math.cos(a) - 110} y={cy + R * Math.sin(a) - 75} n={n} l={l} c={c} r={70} w={220} />; })}
  </Sc>;
};

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="CAUSES NON ANALYSÉES" clause="ISO 45001:2018 · § 10.2" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi l'analyse des causes de votre dernier accident et la preuve que les actions ont été efficaces." clause="ISO 45001:2018 · § 10.2 et § 9.1" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Un opérateur glisse sur une flaque d'huile et se blesse au bras. Quelle est la conséquence ?" opts={[['A', "La flaque d'huile", CC], ['B', "La glissade de l'opérateur", FC], ['C', 'La blessure au bras', QC]]} ok="C" refl="la conséquence est le dommage subi" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Sécuriser', at: o(I1)}, {n: '2', s: 'Comprendre', at: o(I2)}, {n: '3', s: 'Causes', at: o(I3)},
  {n: '4', s: 'Prévenir', at: o(I4)}, {n: '5', s: 'Audit', at: o(I5)}, {n: '★', s: 'Retenir', at: o(I6)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives'], ['ISO 45001', 'ISO 45001:2018, § 5.4', 'Consultation et participation des travailleurs']], 'Registre des accidents du travail'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.2', "Préparation et réponse aux situations d'urgence"], ['ISO 45001', 'ISO 45001:2018, § 7.5', 'Informations documentées']], 'Fiches de recueil des témoignages'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives'], ['ISO 45001', 'ISO 45001:2018, § 6.1.2', 'Identification des dangers et évaluation des risques et des opportunités']], "Chronologie datée de l'événement"],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives'], ['ISO 45001', 'ISO 45001:2018, § 7.2', 'Compétences']], 'Analyse des causes (arbre, Ishikawa)'],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST'], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], "Plan d'action suivi et preuves"],
  [o(I5) + 1.2, o(I6) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 9.2', 'Audit interne'], ['ISO 45001', 'ISO 45001:2018, § 7.5.3', 'Maîtrise des informations documentées']], "Rapport d'accident complet"],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST'], ['ISO 45001', 'ISO 45001:2018, § 10.3', 'Amélioration continue']], "Vérification d'efficacité des mesures"],
];
const SCENE_A = [0, 10.6, 20.9, I1 + 1.15, 39.3, I2 + 1.15, 66.4, 82.0, I3 + 1.15, 106.3, 116.9, 122.0, I4 + 1.15, 135.6, 146.8, 151.7, I5 + 1.15, 181.2, I6 + 1.15, 213.9, 225.5, 236.9, X0, X1, X2];
const IMPACT = [2.4, 64.6, 210.9, X0 + 0.4];
const LEAK = [10.6, 20.9, I1 + 1.15, 39.3, I2 + 1.15, 66.4, 82.0, I3 + 1.15, 106.3, 116.9, 122.0, I4 + 1.15, 135.6, 146.8, 151.7, I5 + 1.15, 181.2, I6 + 1.15, 213.9, 225.5, 236.9, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, RED], [I2 + 1.15, FC], [82.0, FC], [I3 + 1.15, CC], [I4 + 1.15, GR], [I5 + 1.15, GR], [I6 + 1.15, NV]];
const SLAM: [number, string, string][] = [[13.5, 'NON', RED], [99.5, 'PROFONDES', CC], [135.0, 'SOURCE', GR], [210.9, 'CHUTE', RED], [241.2, 'REPRODUIRE', RED]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  {at: o(2.5), s: 'alarme', v: 0.18, dur: 2}, {at: o(12.3), s: 'tampon', v: 0.4}, {at: o(150.3), s: 'tampon', v: 0.45}, ...PROOFS.map(([, , a]) => ({at: o(a + 0.45), s: 'tampon', v: 0.3})),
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
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>SANTÉ ET SÉCURITÉ AU TRAVAIL</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 420, textAlign: 'center', fontWeight: 700, fontSize: 80, lineHeight: 1.05, color: NV}}>Analyser un <i style={{color: RED}}>accident</i> du travail</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}55`}}>Trouver les causes, éviter la répétition</div></div>
  <div style={{position: 'absolute', left: 90, top: 770, width: 900, height: 520, borderRadius: 32, background: '#fff', padding: 12, boxSizing: 'border-box', boxShadow: SHADOW}}>
    <Img src={staticFile(src('photo-glissade-huile')[0])} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 24, borderBottom: `8px solid ${RED}`}} />
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 50}}>
    {DMS.map((d) => <div key={d} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={120} /><div style={{fontWeight: 700, fontSize: 28, color: DOM[d].d}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1560, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>7 étapes · 5 Pourquoi · <span style={{color: DOM.c.c}}>Ishikawa</span> · arbre des causes · audit</div>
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
const AT_PDCA: [number, number][] = [[0, 2], [o(I1), 1], [o(I2), 2], [o(I3), 2], [o(I4), 3], [o(151.7), 2], [o(I5), 2], [o(I6), 3]];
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

export const AnalyseAccidentEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SBlame /><SObjective />
    <SSecure /><SCollect />
    <SChrono /><SExample /><SFCC />
    <S5Why /><SIshikawa /><SArbre /><SFactors />
    <SHierarchy /><SActions /><SConsignes /><SFollow />
    <SProofs /><SErrors />
    <SCase1 /><SCase2 /><SRetenir /><SLoop />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(2.0), o(4.6)], [o(210.6), o(212.6)]]} /><Glitch at={[o(2.4)]} />
    <Speed w={[[o(1.9), o(2.4), 450, 950]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-analyse-accident-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
