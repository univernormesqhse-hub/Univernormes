import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, random, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, Head, INK, Insigne, lerp, MUTE, NV, o, Obj, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS,
} from './kit';

/**
 * « AMDEC en neuf étapes » (voix de 3 min 39) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » et la mise en scène pédagogique en six séquences :
 * accroche (une pompe en marche tombe en panne), explication (le sigle qui se déplie, les modes de défaillance),
 * schéma (vue éclatée de la pompe avec le clip du moteur éclaté fourni, chaîne cause → mode → effets),
 * exigences (moyens de maîtrise, trois critères de criticité, précautions sur l'indice de priorité),
 * terrain (la pompe dans l'usine, la garniture qui fuit), audit (grille des huit preuves) et méthode (les neuf étapes).
 * Une couleur et un insigne par critère : gravité en rouge, occurrence en orange, détectabilité en bleu.
 * Les images réelles demandées (`livraisons/amdec-neuf-etapes-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 32.2, I2 = 55.0, I3 = 94.0, I4 = 126.5, I5 = 153.1, I6 = 186.6, END = 218.6;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 219.5, X1 = 226.0, X2 = 233.0, X3 = 241.7;
const OUTRO_AT = o(X3);
export const AMDEC_NEUF_ETAPES_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const GC = DOM.g.c, OC = DOM.o.c, DC = DOM.d.c, VIO = '#7A3EB1';
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', "Préparer l'étude", '', 0], [o(I2), '02', 'Modes, effets, causes', '', 1], [o(I3), '03', 'Évaluer la criticité', '', 2],
  [o(I4), '04', 'Agir et réévaluer', '', 3], [o(I5), '05', "Les preuves d'audit", '', 0], [o(I6), '06', 'Cas pratique', '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · LA PANNE'], [o(8.0), '', 'ACCROCHE · LES CONSÉQUENCES'], [o(16.6), '', 'EXPLICATION · LE SIGLE AMDEC'], [o(I1), '01', 'ÉTAPES 1 ET 2'],
  [o(I1 + 1.15), '01', 'TERRAIN · LE PÉRIMÈTRE'], [o(44.0), '01', 'SCHÉMA · LA VUE ÉCLATÉE'], [o(I2), '02', 'ÉTAPES 3 À 5'], [o(I2 + 1.15), '02', 'EXPLICATION · LES MODES DE DÉFAILLANCE'],
  [o(69.0), '02', 'MÉTHODE · LES EFFETS'], [o(82.6), '02', 'SCHÉMA · CAUSE, MODE, EFFET'], [o(I3), '03', 'ÉTAPES 6 ET 7'], [o(I3 + 1.15), '03', 'EXIGENCES · LES MOYENS DE MAÎTRISE'],
  [o(103.5), '03', 'EXIGENCES · LES CRITÈRES'], [o(116.2), '03', 'EXIGENCES · LES PRÉCAUTIONS'], [o(I4), '04', 'ÉTAPES 8 ET 9'], [o(I4 + 1.15), '04', 'MÉTHODE · LES ACTIONS'],
  [o(143.3), '04', 'MÉTHODE · RÉÉVALUER'], [o(I5), '05', 'AUDIT · LES PREUVES'], [o(171.9), '05', 'LES ERREURS FRÉQUENTES'], [o(I6), '06', 'CAS PRATIQUE'],
  [o(I6 + 1.15), '06', 'TERRAIN · LA GARNITURE QUI FUIT'], [o(205.3), '06', 'À RETENIR'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, NV], [I2, RED], [I3, GOLD], [I4, GR], [I5, NV], [I6, GOLD], [X0, NV]];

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
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; bad?: boolean; x?: number; w?: number}> = ({at, y, n, l, c, num, h = 100, fs = 32, bad, x = 70, w = 940}) => <Slide at={at} x={x} y={y} dx={120}>
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, borderRadius: h * 0.25, background: c, color: '#fff', fontWeight: 700, fontSize: h * 0.26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={h * 0.8} />
    <div style={{flex: 1, fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.1}}>{l}</div>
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
/** indicateur des neuf étapes de la méthode */
const STEP_L = ['Périmètre', 'Décomposer', 'Modes', 'Effets', 'Causes', 'Maîtrise', 'Criticité', 'Actions', 'Réévaluer'];
const Stepper9: React.FC<{cur: number; at: number}> = ({cur, at}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4);
  const X = (i: number) => 100 + i * 110;
  const fill = (cur - 2 + prog(ts, at, at + 0.8)) / 8;
  return <div style={{position: 'absolute', left: 0, top: 262, width: 1080, height: 112, opacity: k}}>
    <div style={{position: 'absolute', left: X(0), width: X(8) - X(0), top: 28, height: 8, borderRadius: 4, background: '#D6DDE8'}} />
    <div style={{position: 'absolute', left: X(0), width: (X(8) - X(0)) * cl(fill), top: 28, height: 8, borderRadius: 4, background: GR}} />
    {STEP_L.map((l, i) => { const done = i + 1 < cur, now = i + 1 === cur; const p = now ? 1 + 0.08 * Math.sin(ts * 5) : 1; return <div key={l} style={{position: 'absolute', left: X(i) - 55, top: 0, width: 110, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: done || now ? GR : '#fff', border: `5px solid ${done || now ? GR : '#9FB3CC'}`, boxSizing: 'border-box', color: done || now ? '#fff' : MUTE, fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: now ? `0 0 20px ${GR}` : 'none'}}>{done ? '✓' : i + 1}</div>
      <div style={{marginTop: 4, fontWeight: 700, fontSize: 16, color: now ? GR : MUTE, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </div>;
};
const StepTitle: React.FC<{at: number; n: number; l: string; fs?: number}> = ({at, n, l, fs = 44}) => <Slide at={at} x={0} y={398} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>ÉTAPE {n}</div><div style={{fontWeight: 700, fontSize: fs, color: NV, whiteSpace: 'nowrap'}}>{l}</div></div></Slide>;
/** puce : objet + libellé (+ badge) */
const Chip: React.FC<{at: number; x: number; y: number; n: string; l: string; c: string; w?: number; h?: number; badge?: React.ReactNode; fs?: number}> = ({at, x, y, n, l, c, w = 300, h = 104, badge, fs = 25}) => <Pop at={at} x={x} y={y}><div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box'}}>
  <Obj n={n} size={h * 0.76} /><div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.08}}>{l}</div>
  {badge && <div style={{position: 'absolute', right: -14, top: -18}}>{badge}</div>}
</div></Pop>;
/** étincelles électriques autour d'un point */
const Sparks: React.FC<{at: number; x: number; y: number; r?: number; until?: number}> = ({at, x, y, r = 70, until = 1e9}) => {
  const t = useT(), ts = useS();
  if (ts < at || ts > until) return null;
  const f = Math.floor(t * 15);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    {Array.from({length: 7}, (_, i) => { if (random(`sp${f}${i}`) < 0.45) return null; const a = random(`sa${f}${i}`) * Math.PI * 2, r0 = r * 0.6, r1 = r * (0.9 + random(`sl${f}${i}`) * 0.6); const mx = x + Math.cos(a + 0.3) * (r0 + r1) / 2, my = y + Math.sin(a + 0.3) * (r0 + r1) / 2;
      return <polyline key={i} points={`${x + Math.cos(a) * r0},${y + Math.sin(a) * r0} ${mx},${my} ${x + Math.cos(a) * r1},${y + Math.sin(a) * r1}`} fill="none" stroke="#FFD43B" strokeWidth={5} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 6px #FFB000)'}} />; })}
  </svg>;
};
/** gouttes qui tombent d'un point */
const Drips: React.FC<{at: number; x: number; y: number; fall?: number; c?: string; n?: number}> = ({at, x, y, fall = 120, c = '#3B2F25', n = 3}) => {
  const ts = useS();
  if (ts < at) return null;
  return <>{Array.from({length: n}, (_, k) => { const ph = ((ts - at) * 1.2 + k / n) % 1; return <div key={k} style={{position: 'absolute', left: x - 7, top: y + fall * ph * ph, width: 14, height: 20, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: c, opacity: 1 - ph * 0.6}} />; })}</>;
};
/** jauge en demi-cercle (sans chiffres) */
const Gauge: React.FC<{v: number; c: string; s?: number}> = ({v, c, s = 200}) => {
  const a = Math.PI * (1 - cl(v));
  const R = 80;
  return <svg width={s} height={s * 0.62} viewBox="-100 -95 200 120">
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke="#E3E8F0" strokeWidth={18} strokeLinecap="round" />
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${Math.PI * R * cl(v)} 999`} />
    <line x1={0} y1={0} x2={Math.cos(a) * 66} y2={-Math.sin(a) * 66} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle r={10} fill={INK} />
  </svg>;
};

/* ═════════════ accroche ═════════════ */
const SHook: React.FC = () => {
  const ts = useS();
  const fail = prog(ts, 5.8, 6.1);
  const shake = ts >= 5.8 && ts < 6.9 ? Math.sin(ts * 70) * 14 * (1 - (ts - 5.8) / 1.1) : Math.sin(ts * 40) * 1.6 * (1 - fail);
  const PY = 1080;
  return <Sc a={0} b={8.0}>
    <Title at={0.15} y={262} kicker="ANTICIPER LES DÉFAILLANCES" text="AMDEC" hl={{AMDEC: GR}} fs={110} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 0.3, 0.7)}}>
      <rect x={40} y={PY - 18} width={1000} height={36} rx={18} fill="#C9D4E3" />
      {Array.from({length: 14}, (_, k) => { const ph = ((ts * 0.5 + k / 14) % 1); const x = 50 + ph * 980; const stop = fail > 0; return <circle key={k} cx={stop ? 50 + ((k / 14 + 0.5 * 5.8) % 1) * 980 : x} cy={PY} r={9} fill={stop ? '#9FB3CC' : '#3D8BD0'} opacity={stop ? 0.5 : 1} />; })}
    </svg>
    <Pop at={0.4} x={540 - 370} y={PY - 690} from={0.8}><div style={{transform: `translate(${shake}px, ${Math.abs(shake) * 0.3}px) rotate(${shake * 0.15}deg)`}}><Obj n="pompe-industrielle" size={740} /></div></Pop>
    <Sparks at={5.9} x={560} y={PY - 330} r={110} until={7.4} />
    <Drips at={6.0} x={600} y={PY - 70} fall={60} />
    {ts >= 6.2 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><ellipse cx={600} cy={PY + 40} rx={40 + 120 * prog(ts, 6.2, 7.8)} ry={10 + 22 * prog(ts, 6.2, 7.8)} fill="#2A241E" opacity={0.75} /></svg>}
    <Pop at={6.1} x={720} y={PY - 600}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 38, letterSpacing: 4, padding: '8px 24px', borderRadius: 14, boxShadow: `0 10px 26px ${RED}66`}}>PANNE</div></Pop>
    <QMark at={7.0} x={170} y={PY - 560} s={110} />
  </Sc>;
};
const CONSEQ: [string, string, number][] = [['Pertes de production', 'chaine-production', 12.2], ['Défauts de qualité', 'pieces-defectueuses', 13.2], ['Accidents', 'danger', 14.5], ['Dommages environnementaux', 'fuite-huile', 15.2]];
const SConsequences: React.FC = () => <Sc a={8.0} b={16.6}>
  <Title at={8.6} y={262} kicker="DANS L'INDUSTRIE" text="Une défaillance peut provoquer" hl={{défaillance: RED}} fs={52} />
  {CONSEQ.map(([l, n, at], i) => <Pop key={l} at={at} x={70 + (i % 2) * 485} y={460 + Math.floor(i / 2) * 340}><Tile n={n} l={l} w={455} h={310} fs={32} c={RED} /></Pop>)}
</Sc>;
const ACR: [string, string, string, number][] = [['A', '', 'Analyse', 21.4], ['M', 'des', 'Modes', 22.0], ['D', 'de', 'Défaillance', 22.5], ['E', 'de leurs', 'Effets', 23.6], ['C', 'et de leur', 'Criticité', 24.5]];
const SAcronym: React.FC = () => {
  const ts = useS();
  return <Sc a={16.6} b={25.4}>
    <Title at={16.8} y={262} kicker="POUR ANTICIPER CES ÉVÉNEMENTS" text="La méthode AMDEC" hl={{AMDEC: GR}} fs={60} />
    {ACR.map(([L, pre, w, at], i) => { const k = prog(ts, at, at + 0.45, easeOut); return <div key={L} style={{position: 'absolute', left: 90, top: 440 + i * 150, display: 'flex', alignItems: 'center', gap: 26}}>
      <PopI at={19.9 + i * 0.08}><div style={{width: 120, height: 120, borderRadius: 26, background: ts >= at ? GR : NV, color: '#fff', fontWeight: 900, fontSize: 84, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>{L}</div></PopI>
      <div style={{opacity: k, transform: `translateX(${(1 - k) * 60}px)`, display: 'flex', alignItems: 'baseline', gap: 14}}>
        {pre && <span style={{fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: MUTE}}>{pre}</span>}
        <span style={{fontWeight: 700, fontSize: 56, color: INK}}><span style={{color: GR}}>{w[0]}</span>{w.slice(1)}</span>
      </div>
    </div>; })}
  </Sc>;
};
const SObjective: React.FC = () => <Sc a={25.4} b={I1 - 0.75}>
  <Title at={25.6} y={262} kicker="L'AMDEC" text="Son objectif" hl={{objectif: GR}} fs={60} />
  <PhotoCard n="photo-equipe-amdec" at={25.8} x={70} y={410} w={940} h={330} c={GR}><Tag at={26.1} c={GR}>L'ÉQUIPE AMDEC</Tag></PhotoCard>
  {([['Identifier les défaillances potentielles', 'loupe', 26.5], ['Analyser leurs conséquences', 'dominos', 28.6], ['Définir des actions préventives', 'bouclier', 30.0]] as [string, string, number][]).map(([l, n, at], i) => <CheckRow key={l} at={at} y={780 + i * 130} n={n} l={l} c={GR} num={`${i + 1}`} h={112} fs={32} />)}
</Sc>;

/* ═════════════ 01 — préparer l'étude (étapes 1 et 2) ═════════════ */
const SScope: React.FC = () => {
  const ts = useS();
  const sel = ts >= 40.3;
  const fl = prog(ts, 41.8, 42.6, easeInOut);
  return <Sc a={I1 + 1.15} b={44.0}>
    <Stepper9 cur={1} at={I1 + 1.25} />
    <StepTitle at={33.5} n={1} l="Définir le périmètre" />
    {([['Un équipement', 'pompe-industrielle', 36.9], ['Un procédé', 'chaine-production', 37.8], ['Un produit', 'produits-conso', 38.6]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={480}><div style={{position: 'relative', transform: `scale(${i === 0 && sel ? 1.04 : 1})`, opacity: sel && i > 0 ? 0.55 : 1}}>
      <Tile n={n} l={l} w={300} h={250} fs={30} c={i === 0 && sel ? GR : NV} />
      {i === 0 && sel && <div style={{position: 'absolute', left: 80, top: -20, background: GR, color: '#fff', fontWeight: 700, fontSize: 22, letterSpacing: 3, padding: '4px 12px', borderRadius: 10}}>EXEMPLE</div>}
    </div></Pop>)}
    <PhotoCard n="photo-pompe-usine" at={39.6} x={70} y={770} w={940} h={420} c={GR}>
      <Tag at={39.9} c={GR}>POMPE INDUSTRIELLE</Tag>
      {fl > 0 && <svg width={940} height={420} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={80} y1={360} x2={lerp(80, 860, fl)} y2={360} stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray="30 18" strokeDashoffset={-ts * 120} opacity={0.95} />
        {fl > 0.95 && <polygon points="860,340 900,360 860,380" fill="#fff" />}
      </svg>}
      {fl > 0.6 && <div style={{position: 'absolute', left: 300, top: 290, opacity: prog(ts, 42.3, 42.6), background: '#3D8BD0', color: '#fff', fontWeight: 700, fontSize: 26, padding: '4px 16px', borderRadius: 12}}>transférer un liquide</div>}
    </PhotoCard>
  </Sc>;
};
const COMPS: [string, string, number][] = [['Moteur', 'moteur-electrique', 49.8], ['Roulement', 'roulement', 50.6], ['Garniture mécanique', 'garniture-mecanique', 51.3], ["Circuit d'aspiration", 'tuyauterie-vanne', 52.5], ['Circuit de refoulement', 'tuyauterie-vanne', 53.6]];
/** le clip fourni (moteur éclaté), cadré pour couper le filigrane du bas, entre une image de début et une image de fin */
const CLIP_AT = 48.4, CLIP_DUR = 5.06;
const ClipCard: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => {
  const ts = useS();
  if (ts < CLIP_AT - 0.4) return null;
  const k = prog(ts, CLIP_AT - 0.4, CLIP_AT + 0.1, easeOut);
  const vw = w * 1.08, vh = vw * 16 / 9;
  const vs: React.CSSProperties = {position: 'absolute', left: (w - vw) / 2, top: 0, width: vw, height: vh, objectFit: 'cover'};
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, overflow: 'hidden', background: '#1B2230', boxShadow: SHADOW, border: '8px solid #fff', boxSizing: 'border-box', opacity: k, transform: `scale(${0.94 + 0.06 * k})`}}>
    <Img src={staticFile(`amdec-neuf-etapes-epure/videos/moteur-eclate-${ts < CLIP_AT ? 'debut' : 'fin'}.jpg`)} style={vs} />
    <Sequence from={Math.round(o(CLIP_AT) * 30)} durationInFrames={Math.round(CLIP_DUR * 30)} layout="none"><OffthreadVideo src={staticFile('amdec-neuf-etapes-epure/videos/moteur-eclate.mp4')} muted style={vs} /></Sequence>
    <div style={{position: 'absolute', left: 16, top: 16, background: NV, color: '#fff', fontWeight: 700, fontSize: 22, letterSpacing: 2, padding: '4px 12px', borderRadius: 10}}>VUE ÉCLATÉE</div>
  </div>;
};
const SDecompose: React.FC = () => {
  const ts = useS();
  const pre = 1 - prog(ts, CLIP_AT - 0.5, CLIP_AT);
  return <Sc a={44.0} b={I2 - 0.75}>
    <Stepper9 cur={2} at={44.1} />
    <StepTitle at={45.1} n={2} l="Décomposer le système" />
    {pre > 0 && <div style={{opacity: pre}}>
      <Pop at={45.6} x={540 - 230} y={500}><Obj n="pompe-industrielle" size={460} float={3} /></Pop>
      <Row y={1000} gap={16}>
        <PopI at={47.7}><Pill bg="#fff" fg={NV} line={NV} fs={30}>les fonctions</Pill></PopI>
        <PopI at={48.3}><Pill bg="#fff" fg={NV} line={NV} fs={30}>les composants importants</Pill></PopI>
      </Row>
    </div>}
    <ClipCard x={60} y={470} w={470} h={820} />
    {COMPS.map(([l, n, at], i) => <Chip key={l + i} at={at} x={560} y={480 + i * 160} n={n} l={l} c={NV} w={460} h={140} fs={28} badge={<div style={{width: 40, height: 40, borderRadius: 20, background: GR, color: '#fff', fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>} />)}
  </Sc>;
};

/* ═════════════ 02 — modes, effets, causes (étapes 3 à 5) ═════════════ */
type Fx = 'drip' | 'needle' | 'heat' | 'spark';
const MODES: [string, string, number, Fx][] = [['Fuite', 'fuite-huile', 64.7, 'drip'], ['Perte de débit', 'manometre', 65.5, 'needle'], ['Surchauffe', 'thermometre', 66.7, 'heat'], ['Défaillance du moteur', 'moteur-electrique', 67.4, 'spark']];
const SModes: React.FC = () => {
  const ts = useS();
  return <Sc a={I2 + 1.15} b={69.0}>
    <Stepper9 cur={3} at={I2 + 1.25} />
    <StepTitle at={56.4} n={3} l="Les modes de défaillance" />
    <Slide at={58.4} x={70} y={480}><div style={{width: 940, minHeight: 150, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${RED}`, padding: '18px 26px', boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 26, letterSpacing: 4, color: RED}}>MODE DE DÉFAILLANCE</div>
      <div style={{fontWeight: 700, fontSize: 34, color: INK, marginTop: 6, lineHeight: 1.15}}>comment un élément peut ne plus remplir correctement sa fonction</div>
    </div></Slide>
    {MODES.map(([l, n, at, fx], i) => { const x = 70 + (i % 2) * 485, y = 680 + Math.floor(i / 2) * 310; return <React.Fragment key={l}>
      <Pop at={at} x={x} y={y}><div style={{position: 'relative'}}>
        <Tile n={n} l={l} w={455} h={290} fs={32} c={RED} />
        {fx === 'heat' && ts >= at && <div style={{position: 'absolute', inset: 0, borderRadius: 30, boxShadow: `inset 0 0 ${30 + 20 * Math.sin(ts * 6)}px ${RED}88`, pointerEvents: 'none'}} />}
        {fx === 'needle' && ts >= at && <div style={{position: 'absolute', right: 14, top: 14}}><Gauge v={lerp(0.85, 0.18, prog(ts, at + 0.3, at + 1.4, easeInOut))} c={GOLD} s={130} /></div>}
      </div></Pop>
      {fx === 'drip' && <Drips at={at + 0.3} x={x + 228} y={y + 190} fall={70} />}
      {fx === 'spark' && <Sparks at={at + 0.2} x={x + 228} y={y + 110} r={80} />}
    </React.Fragment>; })}
  </Sc>;
};
const SEffects: React.FC = () => {
  const ts = useS();
  const arrow = (x1: number, y1: number, x2: number, y2: number, at: number, c: string) => { const k = prog(ts, at, at + 0.4, easeInOut); return k > 0 && <g key={`${y2}`}><line x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke={c} strokeWidth={7} strokeLinecap="round" />{k > 0.95 && <circle cx={x2} cy={y2} r={9} fill={c} />}</g>; };
  return <Sc a={69.0} b={82.6}>
    <Stepper9 cur={4} at={69.1} />
    <StepTitle at={69.4} n={4} l="Analyser les effets" />
    <Pop at={74.5} x={60} y={560}><div style={{width: 280, height: 220, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Obj n="fuite-huile" size={120} /><div style={{fontWeight: 700, fontSize: 32, color: RED}}>Fuite</div></div></Pop>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {arrow(340, 670, 430, 530, 76.0, VIO)}{arrow(340, 670, 430, 670, 76.7, VIO)}{arrow(340, 670, 430, 810, 77.8, VIO)}
      {arrow(340, 1060, 430, 1060, 80.2, VIO)}
    </svg>
    <Chip at={76.2} x={440} y={478} n="goutte" l="Perte de produit" c={VIO} w={580} h={104} fs={30} />
    <Chip at={76.9} x={440} y={618} n="sol" l="Pollution du sol" c={VIO} w={580} h={104} fs={30} />
    <Chip at={78.0} x={440} y={758} n="panneau-sol-glissant" l="Risque de glissade" c={VIO} w={580} h={104} fs={30} />
    <Pop at={79.5} x={60} y={950}><div style={{width: 280, height: 220, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Obj n="manometre" size={120} /><div style={{fontWeight: 700, fontSize: 30, color: RED}}>Perte de débit</div></div></Pop>
    <Chip at={80.4} x={440} y={1006} n="chaine-production" l="Procédé de fabrication interrompu" c={VIO} w={580} h={110} fs={29} badge={<Obj n="stop" size={56} />} />
  </Sc>;
};
const CAUSES: [string, string, number][] = [['Usure', 'roulement', 86.4], ['Mauvaise lubrification', 'pistolet-graisse', 87.7], ['Erreur de montage', 'cle', 88.9], ['Maintenance insuffisante', 'calendrier', 90.3], ["Conditions d'exploitation inadaptées", 'thermometre', 91.8]];
const SCauses: React.FC = () => {
  const ts = useS();
  const MX = 540, MY = 820;
  return <Sc a={82.6} b={I3 - 0.75}>
    <Stepper9 cur={5} at={82.7} />
    <StepTitle at={83.1} n={5} l="Rechercher les causes" />
    {([['CAUSES', GOLD, 180, 84.0], ['MODE', RED, 540, 84.2], ['EFFETS', VIO, 905, 84.4]] as [string, string, number, number][]).map(([l, c, x, at]) => <Pop key={l} at={at} x={x - 100} y={470}><div style={{width: 200, textAlign: 'center', background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 4, padding: '6px 0', borderRadius: 12}}>{l}</div></Pop>)}
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {CAUSES.map(([l, , at], i) => { const k = prog(ts, at + 0.2, at + 0.6, easeInOut); const y = 590 + i * 135; return k > 0 && <line key={l} x1={340} y1={y} x2={lerp(340, MX - 78, k)} y2={lerp(y, MY, k)} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />; })}
      {[0, 1, 2].map((j) => { const k = prog(ts, 84.6 + j * 0.15, 85.0 + j * 0.15); return k > 0 && <line key={j} x1={MX + 78} y1={MY} x2={lerp(MX + 78, 780, k)} y2={lerp(MY, 690 + j * 130, k)} stroke={VIO} strokeWidth={6} strokeLinecap="round" />; })}
    </svg>
    {CAUSES.map(([l, n, at], i) => <Chip key={l} at={at} x={30} y={535 + i * 135} n={n} l={l} c={GOLD} w={310} h={112} fs={24} />)}
    <Pop at={84.2} x={MX - 80} y={MY - 80}><div style={{width: 160, height: 160, borderRadius: 80, background: '#fff', border: `7px solid ${RED}`, boxSizing: 'border-box', boxShadow: `0 0 26px ${RED}55`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Obj n="fuite-huile" size={90} /><div style={{fontWeight: 700, fontSize: 24, color: RED}}>Fuite</div></div></Pop>
    {([['Perte de produit', 'goutte'], ['Pollution du sol', 'sol'], ['Risque de glissade', 'panneau-sol-glissant']] as [string, string][]).map(([l, n], j) => <Chip key={l} at={84.8 + j * 0.15} x={785} y={636 + j * 130} n={n} l={l} c={VIO} w={265} h={104} fs={22} />)}
  </Sc>;
};

/* ═════════════ 03 — évaluer la criticité (étapes 6 et 7) ═════════════ */
const SControls: React.FC = () => {
  const ts = useS();
  const rings: [string, number][] = [[GR, 99.9], [DC, 100.9], [OC, 101.7]];
  return <Sc a={I3 + 1.15} b={103.5}>
    <Stepper9 cur={6} at={I3 + 1.25} />
    <StepTitle at={95.5} n={6} l="Les moyens de maîtrise existants" fs={38} />
    {([['Prévention', 'pistolet-graisse', 99.9, GR], ['Détection', 'capteur-vibration', 100.9, DC], ['Protection', 'bac-retention', 101.7, OC]] as [string, string, number, string][]).map(([l, n, at, c], i) => <Pop key={l} at={at} x={60 + i * 330} y={490}><Tile n={n} l={l} w={300} h={320} fs={32} c={c} ok={102.4 + i * 0.15} /></Pop>)}
    <Pop at={98.0} x={540 - 150} y={880}><Obj n="pompe-industrielle" size={300} float={2} /></Pop>
    {rings.map(([c, at], i) => ts >= at && <div key={i} style={{position: 'absolute', left: 540 - (180 + i * 38), top: 1030 - (180 + i * 38) * 0.55, width: 2 * (180 + i * 38), height: 2 * (180 + i * 38) * 0.55, borderRadius: '50%', border: `6px solid ${c}`, opacity: 0.85 * prog(ts, at, at + 0.4), transform: `scale(${0.8 + 0.2 * prog(ts, at, at + 0.4)})`}} />)}
    <Slide at={102.3} x={0} y={1240} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: NV}}>déjà en place</div></Slide>
  </Sc>;
};
const CRIT_AT: Record<Dm, number> = {g: 109.6, o: 110.3, d: 111.3};
const SCriticity: React.FC = () => {
  const ts = useS();
  return <Sc a={103.5} b={116.2}>
    <Stepper9 cur={7} at={103.6} />
    <StepTitle at={104.0} n={7} l="Évaluer la criticité" />
    <Slide at={106.3} x={0} y={474} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>dans certaines méthodes : trois critères</div></Slide>
    {DMS.map((d, i) => { const at = CRIT_AT[d]; return <Pop key={d} at={at} x={60 + i * 330} y={540}><div style={{width: 300, height: 380, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      <Insigne d={d} s={140} />
      <div style={{fontWeight: 700, fontSize: 34, color: DOM[d].d}}>{DOM[d].t}</div>
      <Gauge v={0.2 + 0.55 * prog(ts, at + 0.3, at + 1.3, easeInOut) * (0.7 + 0.3 * Math.sin(i * 2))} c={DOM[d].c} s={170} />
    </div></Pop>; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 990, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
      {DMS.map((d, i) => <React.Fragment key={d}>
        <PopI at={113.0 + i * 0.12}><div style={{width: 90, height: 90, borderRadius: 45, background: DOM[d].c, color: '#fff', fontWeight: 900, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>{d.toUpperCase()}</div></PopI>
        {i < 2 && <PopI at={114.7 + i * 0.25}><div style={{fontWeight: 900, fontSize: 56, color: NV}}>×</div></PopI>}
      </React.Fragment>)}
      <PopI at={115.4}><div style={{fontWeight: 900, fontSize: 56, color: NV}}>=</div></PopI>
      <PopI at={115.5}><div style={{background: NV, color: '#fff', fontWeight: 700, fontSize: 28, padding: '14px 22px', borderRadius: 18, lineHeight: 1.1, textAlign: 'center'}}>indice de<br />priorité</div></PopI>
    </div>
  </Sc>;
};
const SCaution: React.FC = () => {
  const ts = useS();
  const COLS = ['#7FD08F', '#F6CB45', '#F28C28', '#C62828'];
  return <Sc a={116.2} b={I4 - 0.75}>
    <Title at={116.4} y={262} kicker="IL FAUT TOUTEFOIS PRÉCISER" kc={GOLD} text="D'autres approches existent" hl={{approches: GOLD}} fs={54} />
    <Pop at={117.0} x={70} y={430} from={0.8}><div style={{width: 430, height: 330, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${NV}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <div style={{display: 'flex', gap: 10}}>{DMS.map((d) => <div key={d} style={{width: 66, height: 66, borderRadius: 33, background: DOM[d].c, color: '#fff', fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{d.toUpperCase()}</div>)}</div>
      <div style={{fontWeight: 700, fontSize: 30, color: INK, textAlign: 'center'}}>Indice de priorité</div>
    </div></Pop>
    <Pop at={120.3} x={580} y={430} from={0.8}><div style={{width: 430, height: 330, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${GOLD}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 40px)', gap: 6}}>{Array.from({length: 16}, (_, k) => { const r = 3 - Math.floor(k / 4), c = k % 4; const lvl = Math.min(3, Math.floor((r + c) / 1.8)); return <div key={k} style={{width: 40, height: 40, borderRadius: 8, background: COLS[lvl], opacity: prog(ts, 120.5 + k * 0.03, 120.8 + k * 0.03)}} />; })}</div>
      <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center', lineHeight: 1.1}}>d'autres approches<br />de hiérarchisation</div>
    </div></Pop>
    <Pop at={118.1} x={480} y={560}><div style={{fontWeight: 900, fontSize: 60, color: GOLD}}>⇄</div></Pop>
    {ts >= 122.6 && <div style={{position: 'absolute', left: 120, top: 860, transform: `rotate(-6deg) scale(${lerp(2.2, 1, prog(ts, 122.6, 122.82))})`, opacity: prog(ts, 122.6, 122.75), border: `9px double ${RED}`, borderRadius: 16, padding: '10px 24px', background: 'rgba(255,255,255,0.92)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.15)'}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: RED}}>LE PRODUIT DES NOTES</div>
      <div style={{fontWeight: 900, fontSize: 46, color: RED, lineHeight: 1.05}}>n'est pas une mesure statistique</div>
    </div>}
  </Sc>;
};

/* ═════════════ 04 — agir et réévaluer (étapes 8 et 9) ═════════════ */
const ACTIONS: [string, string, number][] = [['Modification technique', 'cle', 130.6], ['Maintenance préventive', 'pistolet-graisse', 132.3], ['Surveillance renforcée', 'capteur-vibration', 133.8], ["Conditions d'exploitation", 'manometre', 136.0]];
const SActions: React.FC = () => {
  const ts = useS();
  const bar = prog(ts, 141.0, 142.0, easeInOut);
  return <Sc a={I4 + 1.15} b={143.3}>
    <Stepper9 cur={8} at={I4 + 1.25} />
    <StepTitle at={128.0} n={8} l="Définir les actions" />
    <PhotoCard n="photo-maintenance-pompe" at={128.6} x={70} y={470} w={940} h={290} c={GR} pos="50% 25%"><Tag at={128.9} c={GR}>MAINTENANCE DE LA POMPE</Tag></PhotoCard>
    {ACTIONS.map(([l, n, at], i) => <Pop key={l} at={at} x={70 + (i % 2) * 485} y={790 + Math.floor(i / 2) * 150}><div style={{position: 'relative', width: 455, height: 132, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
      <Obj n={n} size={96} /><div style={{flex: 1, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.1}}>{l}</div>
      <div style={{position: 'relative', width: 56, height: 56, flexShrink: 0}}><Check at={at + 0.5} x={28} y={28} r={26} /></div>
    </div></Pop>)}
    <Slide at={139.4} x={70} y={1100}><div style={{width: 940, height: 120, borderRadius: 24, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', boxSizing: 'border-box'}}>
      {ts >= 140.1 && <Head n="responsable" d={86} ring={NV} bw={4} />}
      <div style={{fontWeight: 700, fontSize: 26, color: NV, width: 170, lineHeight: 1.05}}>un responsable</div>
      <div style={{flex: 1, height: 26, borderRadius: 13, background: '#E3E8F0', overflow: 'hidden'}}><div style={{width: `${bar * 100}%`, height: '100%', background: GR}} /></div>
      <div style={{position: 'relative', width: 56, height: 56}}><Check at={142.0} x={28} y={28} r={26} /></div>
    </div></Slide>
  </Sc>;
};
const SReassess: React.FC = () => {
  const ts = useS();
  return <Sc a={143.3} b={I5 - 0.75}>
    <Stepper9 cur={9} at={143.4} />
    <StepTitle at={143.8} n={9} l="Réévaluer la situation" />
    <Pop at={146.4} x={70} y={490}><div style={{width: 430, height: 380, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      <div style={{fontWeight: 700, fontSize: 28, letterSpacing: 3, color: RED}}>AVANT</div>
      <Gauge v={0.86} c={RED} s={260} />
      <div style={{fontWeight: 700, fontSize: 26, color: INK}}>niveau de risque</div>
    </div></Pop>
    <Pop at={148.6} x={580} y={490}><div style={{width: 430, height: 380, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      <div style={{fontWeight: 700, fontSize: 28, letterSpacing: 3, color: GR}}>APRÈS</div>
      <Gauge v={lerp(0.86, 0.32, prog(ts, 148.8, 149.8, easeInOut))} c={GR} s={260} />
      <div style={{fontWeight: 700, fontSize: 26, color: INK}}>nouveau niveau</div>
    </div></Pop>
    <Pop at={147.0} x={510} y={640}><div style={{fontWeight: 900, fontSize: 56, color: GOLD}}>→</div></Pop>
    <Pop at={149.9} x={540 - 70} y={920}><Obj n="loupe" size={140} float={3} /></Pop>
    <Slide at={151.3} x={0} y={1100} center dx={0} dy={20}><CheckPill l="les actions produisent les résultats attendus" c={GR} fs={30} /></Slide>
  </Sc>;
};

/* ═════════════ 05 — l'audit : la grille des preuves, puis les erreurs fréquentes ═════════════ */
const PROOFS: [string, string, number][] = [["Périmètre de l'étude", 'cible', 155.8], ["Composition de l'équipe", 'equipe', 157.6], ['Décomposition fonctionnelle', 'organigramme', 159.4], ['Tableau AMDEC', 'tableau-amdec', 161.4],
  ['Modes de défaillance, effets et causes', 'fuite-huile', 163.0], ['Évaluations de criticité', 'insigne-gravite', 166.4], ['Actions retenues', 'clipboard', 168.5], ['Preuves de leur efficacité', 'courbe-hausse', 169.9]];
const SProofs: React.FC = () => {
  const ts = useS();
  const Y0 = 410, RH = 104;
  const cur = PROOFS.reduce((a, [, , at], i) => (ts >= at ? i : a), -1);
  const mv = cur > 0 ? prog(ts, PROOFS[cur][2], PROOFS[cur][2] + 0.35, easeInOut) : 1;
  const ly = cur < 0 ? Y0 + 56 : lerp(Y0 + 56 + Math.max(0, cur - 1) * RH, Y0 + 56 + cur * RH, mv);
  return <Sc a={I5 + 1.15} b={171.9}>
    <Title at={I5 + 1.25} y={262} kicker="LORS D'UN AUDIT" text="Les preuves à rechercher" hl={{preuves: GR}} fs={54} />
    <div style={{position: 'absolute', left: 50, top: Y0, width: 980, height: 56, borderRadius: '18px 18px 0 0', background: NV, display: 'flex', alignItems: 'center', opacity: prog(ts, 154.4, 154.8)}}>
      <div style={{flex: 1, paddingLeft: 110, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>PREUVE À RECHERCHER</div>
      <div style={{width: 190, textAlign: 'center', color: '#9BE3C4', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>EXAMINÉE</div>
    </div>
    {PROOFS.map(([l, n, at], r) => { const k = prog(ts, at - 0.1, at + 0.3, easeOut); return <div key={l} style={{position: 'absolute', left: 50, top: Y0 + 56 + r * RH, width: 980, height: RH, background: r % 2 ? '#F6F8FC' : '#fff', borderBottom: '2px solid #E3E8F0', opacity: k, transform: `translateX(${(1 - k) * 60}px)`, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 18, boxSizing: 'border-box', boxShadow: r === 7 ? SHADOW : undefined}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: GR, color: '#fff', fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r + 1}</div>
      <Obj n={n} size={84} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 29, color: INK, lineHeight: 1.05}}>{l}</div>
      <div style={{position: 'relative', width: 190, height: RH, flexShrink: 0}}>{ts >= at + 0.45 && <div style={{position: 'absolute', left: 30, top: 28, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 0.45, at + 0.65))})`, opacity: prog(ts, at + 0.45, at + 0.6), border: `5px double ${GR}`, borderRadius: 10, padding: '2px 12px', color: GR, fontWeight: 700, fontSize: 26, letterSpacing: 2, background: 'rgba(255,255,255,0.9)'}}>VU ✓</div>}</div>
    </div>; })}
    {cur >= 0 && <div style={{position: 'absolute', left: 860, top: ly - 20, transform: `rotate(${Math.sin(ts * 3) * 8}deg)`, zIndex: 6, opacity: 1 - prog(ts, 171.1, 171.5)}}><Obj n="loupe" size={120} /></div>}
  </Sc>;
};
const ERRORS: [string, string, number][] = [['Confondre un mode de défaillance et sa cause', 'fuite-huile', 173.5], ["Oublier d'analyser les conséquences", 'dominos', 176.1], ['Attribuer des notes sans critères définis', 'insigne-gravite', 178.2],
  ['Se limiter aux pannes déjà survenues', 'archives', 180.7], ["Ne pas actualiser l'étude après une modification", 'tableau-amdec', 182.9]];
const SErrors: React.FC = () => <Sc a={171.9} b={I6 - 0.75}>
  <Title at={172.0} y={262} kicker="À ÉVITER" kc={RED} text="Les erreurs fréquentes" hl={{erreurs: RED}} fs={58} />
  {ERRORS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={420 + i * 152} n={n} l={l} c={RED} num={`${i + 1}`} bad h={128} fs={31} />)}
</Sc>;

/* ═════════════ 06 — cas pratique, puis ce qu'il faut retenir ═════════════ */
const SCase1: React.FC = () => <Sc a={I6 + 1.15} b={199.2}>
  <Ribbon at={I6 + 1.25} y={262} c={NV}>CAS PRATIQUE</Ribbon>
  <PhotoCard n="photo-fuite-garniture" at={188.0} x={70} y={380} w={940} h={440} c={RED}>
    <Tag at={188.3} c={RED}>FUITES RÉPÉTÉES</Tag>
    <Hotspot at={190.3} x={418} y={239} l="garniture mécanique" side="right" />
  </PhotoCard>
  <Slide at={192.0} x={0} y={858} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: NV}}>l'AMDEC permet d'identifier</div></Slide>
  {([['Les effets possibles', 'dominos', 193.5, VIO], ['Les causes potentielles', 'loupe', 194.9, GOLD], ['Les mesures', 'bouclier', 196.1, GR]] as [string, string, number, string][]).map(([l, n, at, c], i) => <Chip key={l} at={at} x={50 + i * 335} y={920} n={n} l={l} c={c} w={315} h={120} fs={26} />)}
  <PillAt at={197.0} y={1080} bg={GR} fs={32}>réduire la probabilité de répétition</PillAt>
</Sc>;
const SCase2: React.FC = () => <Sc a={199.2} b={205.3}>
  <Title at={199.4} y={262} kicker="L'ENTREPRISE PEUT NOTAMMENT EXAMINER" text="Trois pistes" hl={{pistes: GOLD}} fs={60} />
  {([['Conditions de fonctionnement', 'manometre', 201.1], ['Maintenance', 'pistolet-graisse', 202.7], ['Compatibilité des composants', 'garniture-mecanique', 203.4]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={440}><Tile n={n} l={l} w={300} h={330} fs={29} c={GOLD} /></Pop>)}
  <Pop at={200.0} x={540 - 190} y={830}><Obj n="pompe-industrielle" size={380} float={2} /></Pop>
</Sc>;
const SRetenir: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 207.2, 207.9, easeInOut);
  return <Sc a={205.3} b={211.8}>
    <Ribbon at={205.4} y={262} c={NV}>À RETENIR</Ribbon>
    <Pop at={207.6} x={70} y={420} from={0.8}><div style={{width: 430, height: 460, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${MUTE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, boxSizing: 'border-box', opacity: 1 - 0.35 * prog(ts, 209.6, 210.2)}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: MUTE}}>MAINTENANCE</div>
      <Obj n="cle" size={170} />
      <div style={{fontWeight: 700, fontSize: 36, color: INK}}>réactive</div>
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: MUTE, textAlign: 'center'}}>on répare après la panne</div>
    </div></Pop>
    {k > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={505} y1={650} x2={lerp(505, 575, k)} y2={650} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />{k > 0.95 && <polygon points="568,630 600,650 568,670" fill={GOLD} />}</svg>}
    <Pop at={209.7} x={600} y={420} from={0.8}><div style={{width: 410, height: 460, borderRadius: 30, background: '#fff', boxShadow: `0 0 30px ${GR}44, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: GR}}>DÉMARCHE STRUCTURÉE</div>
      <Obj n="jumelles" size={170} />
      <div style={{fontWeight: 700, fontSize: 36, color: INK}}>d'anticipation</div>
    </div></Pop>
  </Sc>;
};
const SFinal: React.FC = () => <Sc a={211.8} b={END - 0.05}>
  <Title at={211.9} y={262} kicker="SON OBJECTIF" text="Pas simplement recenser" hl={{recenser: RED}} fs={58} />
  <CheckRow at={213.4} y={430} n="archives" l="recenser les pannes" c={RED} bad h={120} fs={32} />
  <CheckRow at={214.7} y={590} n="loupe" l="comprendre comment elles peuvent survenir" c={GR} h={120} fs={32} />
  <CheckRow at={217.0} y={750} n="bouclier" l="réduire leurs conséquences" c={GR} h={120} fs={32} />
</Sc>;

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="AMDEC NON ACTUALISÉE" clause="ISO 9001:2015 · § 8.5.6" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment l'AMDEC de cette pompe a été mise à jour après la dernière modification." clause="ISO 9001:2015 · § 6.1 et § 8.5.6" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Dans l'AMDEC d'une pompe, l'usure de la garniture mécanique est…" opts={[['A', 'Un mode de défaillance', RED], ['B', 'Une cause', GOLD], ['C', 'Un effet', VIO]]} ok="B" refl="l'usure est une cause ; la fuite est le mode de défaillance" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Préparer', at: o(I1)}, {n: '2', s: 'Analyser', at: o(I2)}, {n: '3', s: 'Évaluer', at: o(I3)},
  {n: '4', s: 'Agir', at: o(I4)}, {n: '5', s: 'Audit', at: o(I5)}, {n: '★', s: 'Retenir', at: o(I6)},
];
const IEC = 'Analyse des modes de défaillance et de leurs effets (AMDE et AMDEC)';
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['IEC 60812', 'IEC 60812:2018', IEC], ['ISO 9001', 'ISO 9001:2015, § 6.1', 'Actions à mettre en œuvre face aux risques et opportunités']], 'Étude AMDEC à jour'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 7.1.3', 'Infrastructure'], ['ISO 9001', 'ISO 9001:2015, § 7.5', 'Informations documentées']], 'Périmètre et décomposition fonctionnelle'],
  [o(I2) + 1.2, o(I3) - 0.8, [['IEC 60812', 'IEC 60812:2018', IEC], ['ISO 9001', 'ISO 9001:2015, § 8.5.1', 'Maîtrise de la production et de la prestation de service']], 'Tableau AMDEC : modes, effets, causes'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 6.1', 'Actions à mettre en œuvre face aux risques et opportunités'], ['ISO 45001', 'ISO 45001:2018, § 6.1.2', 'Identification des dangers et évaluation des risques et des opportunités']], 'Grille de cotation et critères définis'],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 9.1.3', 'Analyse et évaluation'], ['ISO 9001', 'ISO 9001:2015, § 10.3', 'Amélioration continue']], "Plan d'actions suivi et réévaluation"],
  [o(I5) + 1.2, o(I6) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 9.2', 'Audit interne'], ['ISO 9001', 'ISO 9001:2015, § 7.5.3', 'Maîtrise des informations documentées']], "Tableau AMDEC et preuves d'efficacité"],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['ISO 9001', 'ISO 9001:2015, § 8.5.6', 'Maîtrise des modifications'], ['ISO 9001', 'ISO 9001:2015, § 10.3', 'Amélioration continue']], 'Étude actualisée après modification'],
];
const SCENE_A = [0, 8.0, 16.6, 25.4, I1 + 1.15, 44.0, I2 + 1.15, 69.0, 82.6, I3 + 1.15, 103.5, 116.2, I4 + 1.15, 143.3, I5 + 1.15, 171.9, I6 + 1.15, 199.2, 205.3, 211.8, X0, X1, X2];
const IMPACT = [5.9, X0 + 0.4];
const LEAK = [8.0, 16.6, 25.4, I1 + 1.15, 44.0, I2 + 1.15, 69.0, 82.6, I3 + 1.15, 103.5, 116.2, I4 + 1.15, 143.3, I5 + 1.15, 171.9, I6 + 1.15, 199.2, 205.3, 211.8, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, NV], [44.0, GR], [I2 + 1.15, RED], [82.6, GOLD], [I3 + 1.15, GOLD], [I4 + 1.15, GR], [I5 + 1.15, GR], [I6 + 1.15, NV]];
const SLAM: [number, string, string][] = [[8.3, 'CERTAINEMENT PAS', RED], [105.3, 'CRITICITÉ', GOLD], [189.4, 'FUITES', RED], [210.8, 'ANTICIPATION', GR]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  {at: o(6.1), s: 'alarme', v: 0.18, dur: 2}, {at: o(122.6), s: 'tampon', v: 0.45}, ...PROOFS.map(([, , a]) => ({at: o(a + 0.45), s: 'tampon', v: 0.3})),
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
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MAINTENANCE · MAÎTRISE DES RISQUES</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 410, textAlign: 'center', fontWeight: 900, fontSize: 150, lineHeight: 1, color: NV, letterSpacing: 6}}>AMDEC</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}55`}}>Anticiper les défaillances en 9 étapes</div></div>
  <div style={{position: 'absolute', left: 540 - 330, top: 700, width: 660, height: 660}}><Img src={staticFile(src('pompe-industrielle')[0])} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 26px rgba(20,25,40,0.25))'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', gap: 50}}>
    {DMS.map((d) => <div key={d} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={120} /><div style={{fontWeight: 700, fontSize: 28, color: DOM[d].d}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>modes · effets · causes · <span style={{color: GOLD}}>criticité</span> · actions · audit</div>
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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 0], [o(I3), 0], [o(I4), 1], [o(143.3), 2], [o(I5), 2], [o(I6), 3]];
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

export const AmdecNeufEtapesEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SConsequences /><SAcronym /><SObjective />
    <SScope /><SDecompose />
    <SModes /><SEffects /><SCauses />
    <SControls /><SCriticity /><SCaution />
    <SActions /><SReassess />
    <SProofs /><SErrors />
    <SCase1 /><SCase2 /><SRetenir /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(5.8), o(8.0)]]} /><Glitch at={[o(5.9)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-amdec-neuf-etapes-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
