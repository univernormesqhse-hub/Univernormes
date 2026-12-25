import React from 'react';
import {AbsoluteFill, Audio, Img, random, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, PhotoNum, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {
  Check, cl, Cross, DmLabel, DOM, Dm, GOLD, GR, INK, Insigne, lerp, MUTE, Node, NV, o, Obj, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS, WideCard,
} from './kit';

/**
 * « Conformité de jure et conformité de facto » (voix de 6 min 25) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » et une mise en scène pédagogique en six séquences :
 * accroche (situation dangereuse en mouvement), explication (schémas animés), exigences (références structurées),
 * terrain (reconstitutions avec repères), audit (grille de contrôle et preuves), méthode (démonstration étape par étape).
 * Une couleur et un insigne par notion : de jure en bleu (le papier), de facto en orange (le terrain).
 * Les images réelles demandées (`livraisons/conformite-jure-facto-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 41.8, I2 = 101.4, I3 = 168.3, I4 = 249.1, I5 = 322.9, END = 384.6;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 385.5, X1 = 392.0, X2 = 399.0, X3 = 407.7;
const OUTRO_AT = o(X3);
export const CONFORMITE_JURE_FACTO_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const JC = DOM.j.c, FC = DOM.f.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'La conformité de jure', '', 0], [o(I2), '02', 'La conformité de facto', '', 1], [o(I3), '03', 'Pourquoi cette distinction ?', '', 2],
  [o(I4), '04', 'Comment évaluer ?', '', 3], [o(I5), '05', 'La leçon à retenir', '', 0]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · PAPIER OU TERRAIN ?'], [o(I1), '01', 'LA CONFORMITÉ DE JURE'], [o(49.6), '01', 'EXIGENCES · LES RÉFÉRENCES'], [o(60.1), '01', 'EXPLICATION · LES DISPOSITIONS'],
  [o(68.4), '01', 'EXEMPLE · LE DOSSIER'], [o(I2), '02', 'LA CONFORMITÉ DE FACTO'], [o(109.2), '02', 'EXPLICATION · DU PAPIER AU TERRAIN'], [o(125.3), '02', 'SCHÉMA · LA CONSIGNATION'],
  [o(146.2), '02', 'TERRAIN · LE VRAI PROBLÈME'], [o(I3), '03', "POURQUOI C'EST ESSENTIEL"], [o(191.4), '03', 'TERRAIN · AGROALIMENTAIRE'], [o(209.5), '03', 'TERRAIN · BTP'],
  [o(222.5), '03', 'TERRAIN · ÉVACUATION'], [o(I4), '04', 'COMMENT ÉVALUER'], [o(263.8), '04', 'MÉTHODE · ÉTAPE 1'], [o(277.4), '04', 'MÉTHODE · ÉTAPE 2'], [o(298.2), '04', 'MÉTHODE · ÉTAPE 3'],
  [o(313.2), '04', 'AUDIT · LA GRILLE DE CONTRÔLE'], [o(I5), '05', 'LA LEÇON À RETENIR'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, NV], [I1, JC], [I2, FC], [I3, GOLD], [I4, GR], [I5, NV], [X0, NV]];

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
const RevealLine: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.45, easeOut);
  return <div style={{opacity: k, transform: `translateX(${(1 - k) * 50}px)`, filter: k < 1 ? `blur(${(1 - k) * 6}px)` : undefined}}>{children}</div>;
};
const Row: React.FC<{y: number; gap?: number; children: React.ReactNode}> = ({y, gap = 18, children}) => <div style={{position: 'absolute', left: 40, right: 40, top: y, display: 'flex', justifyContent: 'center', alignItems: 'center', gap, flexWrap: 'wrap'}}>{children}</div>;
const Arrow: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; bend?: number; w?: number}> = ({at, x1, y1, x2, y2, c = NV, bend = 0, w = 8}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.5, easeInOut);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const L = Math.hypot(x2 - x1, y2 - y1) * (1 + Math.abs(bend));
  const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L * k} 9999`} />
    {k > 0.9 && <polygon points="0,-14 26,0 0,14" fill={c} transform={`translate(${x2} ${y2}) rotate(${ang}) translate(-18 0)`} opacity={(k - 0.9) * 10} />}
  </svg>;
};
const Steps: React.FC<{items: [string, number, string?][]; y: number; h?: number; gap?: number; c: string; fs?: number; x?: number; w?: number; first?: number}> = ({items, y, h = 150, gap = 22, c, fs = 38, x = 70, w = 940, first = 1}) => <>
  {items.map(([l, at, n], i) => <Slide key={i} at={at} x={x} y={y + i * (h + gap)} dx={140}><WideCard n={n} l={l} c={c} w={w} h={h} fs={fs} num={`${i + first}`} ok={at + 0.55} /></Slide>)}
</>;
const KeyCard: React.FC<{l: string; n?: string; c: string; w?: number; fs?: number; dim?: boolean}> = ({l, n, c, w = 530, fs = 34, dim}) => <div style={{width: w, minHeight: 116, background: '#fff', borderRadius: 24, boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '12px 22px', boxSizing: 'border-box', opacity: dim ? 0.75 : 1}}>
  {n && <Obj n={n} size={92} gray={dim ? 0.6 : 0} />}
  <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>
</div>;
const CheckPill: React.FC<{l: string; c?: string; fs?: number; bad?: boolean}> = ({l, c = GR, fs = 30, bad}) => <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', border: `3px solid ${bad ? RED : c}`, borderRadius: 30, padding: '8px 20px 8px 10px', boxShadow: SHADOW}}>
  <div style={{width: 40, height: 40, borderRadius: 20, background: bad ? RED : c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 26}}>{bad ? '✕' : '✓'}</div>
  <div style={{fontWeight: 700, fontSize: fs, color: INK}}>{l}</div>
</div>;
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>{children}</div></Pop>;
const PartHero: React.FC<{num: string; a: number; b: number; title: string; hl: Record<string, string>; c: string; photo: string; keys: [string, number, string, boolean?][]; children?: React.ReactNode}> = ({num, a, b, title, hl, c, photo, keys, children}) => <Sc a={a} b={b}>
  <Slide at={a + 0.1} x={0} y={262} center dx={0} dy={-40}><PhotoNum ch={num} photo={photo} size={250} c={c} seed={+num} /></Slide>
  <Slide at={a + 0.3} x={0} y={530} center dx={0} dy={30}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 6, padding: '6px 18px', borderRadius: 10}}>PARTIE {num}</div></Slide>
  <Title at={a + 0.45} y={600} text={title} hl={hl} fs={60} c={NV} />
  {keys.map(([l, at, n, dim], i) => <Slide key={i} at={at} x={90} y={860 + i * 160} dx={120}><KeyCard l={l} n={n} c={c} w={900} dim={dim} /></Slide>)}
  {children}
</Sc>;
const DmHead: React.FC<{d: Dm; s?: number; fs?: number; l?: string}> = ({d, s = 64, fs = 36, l}) => <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
  <Insigne d={d} s={s} />
  <div style={{fontWeight: 700, fontSize: fs, color: DOM[d].d}}>{l ?? SHORT[d]}</div>
</div>;
/** ligne de liste : objet, libellé, coche (ou croix) */
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; sub?: string; h?: number; fs?: number; bad?: boolean}> = ({at, y, n, l, c, num, sub, h = 100, fs = 32, bad}) => <Slide at={at} x={70} y={y} dx={120}>
  <div style={{position: 'relative', width: 940, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, borderRadius: h * 0.25, background: c, color: '#fff', fontWeight: 700, fontSize: h * 0.26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={h * 0.8} />
    <div style={{flex: 1}}>
      <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.1}}>{l}</div>
      {sub && <div style={{fontWeight: 700, fontSize: fs * 0.72, letterSpacing: 2, color: c, marginTop: 4}}>{sub}</div>}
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
/** gyrophare rouge qui balaie la photo (situation d'alarme) */
const Beacon: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const ts = useS();
  if (ts < at) return null;
  const p = Math.max(0, Math.sin((ts - at) * 7));
  return <>
    <div style={{position: 'absolute', inset: 10, borderRadius: 22, background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,40,40,${0.45 * p}), rgba(255,40,40,0) 70%)`, pointerEvents: 'none'}} />
    <div style={{position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 26, background: `radial-gradient(circle, #fff, ${RED})`, boxShadow: `0 0 ${20 + 40 * p}px ${RED}`, opacity: 0.6 + 0.4 * p}} />
  </>;
};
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
/** engrenage qui tourne (machine en marche) */
const Gear: React.FC<{x: number; y: number; s: number; rot: number; c?: string}> = ({x, y, s, rot, c = '#5B6B7F'}) => <svg width={s} height={s} viewBox="-50 -50 100 100" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'}}>
  {Array.from({length: 10}, (_, i) => <rect key={i} x={-8} y={-48} width={16} height={18} rx={3} fill={c} transform={`rotate(${i * 36})`} />)}
  <circle r={34} fill={c} /><circle r={13} fill="#fff" />
</svg>;

/* ═════════════ schéma technique animé : la chaîne de consignation ═════════════ */
const LOTO: [string, string][] = [['armoire-electrique', "Source d'énergie"], ['sectionneur', 'Isoler'], ['cadenas-consignation', 'Verrouiller'], ['verificateur-absence-tension', 'Vérifier'], ['machine-industrielle', 'Machine']];
const LotoChain: React.FC<{at: number; y: number; flowAt: number; marks: [number, number, number]; ok?: boolean}> = ({at, y, flowAt, marks, ok}) => {
  const ts = useS();
  if (ts < at) return null;
  const X = (i: number) => 108 + i * 216, R = 80;
  const cut = ok && ts >= marks[0];
  const on = ts >= flowAt;
  const xEnd = cut ? X(1) - R : X(4);
  const kLine = prog(ts, at, at + 1.0, easeInOut);
  const rot = on && !cut ? (ts - flowAt) * 260 : cut ? (marks[0] - flowAt) * 260 + 0 : 0;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <line x1={X(0)} y1={y} x2={lerp(X(0), X(4), kLine)} y2={y} stroke="#2B3445" strokeWidth={14} strokeLinecap="round" />
      {cut && <line x1={X(1) - 30} y1={y - 10} x2={X(1) + 26} y2={y - 46} stroke="#2B3445" strokeWidth={14} strokeLinecap="round" />}
      {on && Array.from({length: 16}, (_, k) => { const ph = ((ts - flowAt) * 0.55 + k / 16) % 1; const x = X(0) + ph * (xEnd - X(0)); return <circle key={k} cx={x} cy={y} r={12} fill="#FFD43B" stroke="#fff" strokeWidth={3} style={{filter: 'drop-shadow(0 0 10px #FFB000)'}} />; })}
    </svg>
    {LOTO.map(([n, l], i) => { const a = at + 0.15 * i; const k = Math.min(1.06, sp(ts, a)); const step = i >= 1 && i <= 3 ? marks[i - 1] : -1; const done = step >= 0 && ts >= step;
      const ring = step < 0 ? (i === 4 ? FC : '#9FB3CC') : done ? (ok ? GR : RED) : '#9FB3CC';
      return <div key={n} style={{position: 'absolute', left: X(i) - R, top: y - R, width: 2 * R, opacity: cl(prog(ts, a, a + 0.2)), transform: `scale(${0.4 + 0.6 * k})`}}>
        <div style={{width: 2 * R, height: 2 * R, borderRadius: R, background: '#fff', border: `7px solid ${ring}`, boxSizing: 'border-box', boxShadow: done ? `0 0 22px ${ring}` : SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={R * 1.35} /></div>
        <div style={{marginTop: 10, textAlign: 'center', fontWeight: 700, fontSize: 25, color: i >= 1 && i <= 3 ? FC : INK, whiteSpace: 'nowrap', marginLeft: -30, marginRight: -30}}>{l}</div>
      </div>; })}
    {[0, 1, 2].map((j) => ts >= marks[j] && (ok ? <Check key={j} at={marks[j]} x={X(j + 1) + 58} y={y - 58} r={30} /> : <Cross key={j} at={marks[j]} x={X(j + 1) + 58} y={y - 58} r={30} />))}
    {on && <Gear x={X(4) + 56} y={y - 62} s={70} rot={rot} c={cut ? '#8C96A6' : '#C25B12'} />}
    {!ok && <Sparks at={flowAt + 0.5} x={X(4)} y={y} r={96} />}
  </>;
};

/* ═════════════ accroche ═════════════ */
const SHook: React.FC = () => {
  const ts = useS();
  return <Sc a={0} b={8.2}>
    <Title at={0.2} y={262} kicker="MANAGEMENT QHSE" text={"Conformité de\u00a0jure et conformité de\u00a0facto"} hl={{"de\u00a0jure": JC, "de\u00a0facto": FC}} fs={52} />
    <Pop at={3.9} x={60} y={470} from={0.7}><div style={{width: 460, height: 640, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 22, boxSizing: 'border-box', gap: 12}}>
      <div style={{fontWeight: 700, fontSize: 34, color: DOM.j.d}}>Sur le papier ?</div>
      <Obj n="dossier-conforme" size={300} float={2} />
      <CheckPill l="tout est conforme" c={JC} fs={28} />
    </div></Pop>
    <Pop at={5.8} x={560} y={470} from={0.7}><div style={{position: 'relative', width: 460, height: 640, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${FC}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontWeight: 700, fontSize: 34, color: DOM.f.d}}>Sur le terrain ?</div>
      <Img src={staticFile(src('photo-maintenance-sans-consignation')[0])} style={{position: 'absolute', left: 16, top: 84, width: 428, height: 400, objectFit: 'cover', borderRadius: 20, transform: `scale(${1 + 0.04 * Math.sin(ts * 2)})`}} />
      <Hotspot at={6.6} x={310} y={276} l="danger" side="left" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 510, display: 'flex', justifyContent: 'center'}}><CheckPill l="énergie présente" bad fs={28} /></div>
    </div></Pop>
    <Sparks at={6.4} x={790} y={760} r={90} />
    <Pop at={3.6} x={540 - 50} y={720} z={5}><div style={{width: 100, height: 100, borderRadius: 50, background: '#fff', border: `5px solid ${GOLD}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 40, color: GOLD}}>ou</div></Pop>
  </Sc>;
};
const SPaper: React.FC = () => <Sc a={8.2} b={17.8}>
  <Title at={8.4} y={268} kicker="SUR LE PAPIER" text="Une documentation parfaite" hl={{parfaite: JC}} fs={58} />
  <Pop at={9.9} x={540 - 170} y={400} from={0.7}><Obj n="dossier-conforme" size={340} float={2} /></Pop>
  {([['Documentation structurée', 'classeurs', 10.7], ['Procédures validées', 'procedures', 12.2], ['Registres à jour', 'archives', 13.6], ['Preuves administratives conformes', 'certificat', 14.6]] as [string, string, number][]).map(([l, n, at], i) => <CheckRow key={l} at={at} y={770 + i * 112} n={n} l={l} c={JC} />)}
</Sc>;
const SReality: React.FC = () => <Sc a={17.8} b={22.9}>
  <Title at={17.9} y={268} kicker="ET POURTANT" text="Sur le terrain…" hl={{terrain: FC}} fs={64} />
  <PhotoCard n="photo-maintenance-sans-consignation" at={18.0} x={70} y={410} w={940} h={600} c={RED}>
    <Tag at={18.3} c={RED}>PRATIQUES RÉELLES</Tag>
    <Hotspot at={18.8} x={602} y={287} l="intervention sans consignation" side="left" />
    <Hotspot at={19.8} x={837} y={323} l="machine sous énergie" side="below" />
  </PhotoCard>
  <Sparks at={18.6} x={500} y={720} r={80} />
  <PillAt at={20.9} y={1060} bg={RED} fs={38}>des insuffisances importantes</PillAt>
</Sc>;
const SNotions: React.FC = () => <Sc a={22.9} b={31.2}>
  <Title at={23.2} y={268} kicker="EN MANAGEMENT QHSE" text="Deux notions fondamentales" hl={{fondamentales: GR}} fs={56} />
  <Pop at={28.1} x={80} y={440} from={0.6}><div style={{width: 440, height: 520, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
    <Insigne d="j" s={220} />
    <div style={{fontWeight: 700, fontSize: 30, color: MUTE}}>la conformité</div>
    <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 64, color: DOM.j.d, lineHeight: 1}}>de jure</div>
  </div></Pop>
  <Pop at={29.4} x={560} y={440} from={0.6}><div style={{width: 440, height: 520, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${FC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
    <Insigne d="f" s={220} />
    <div style={{fontWeight: 700, fontSize: 30, color: MUTE}}>la conformité</div>
    <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 64, color: DOM.f.d, lineHeight: 1}}>de facto</div>
  </div></Pop>
</Sc>;
const SQuestions: React.FC = () => <Sc a={31.2} b={I1 - 0.75}>
  <Title at={31.4} y={268} kicker="AU PROGRAMME" text="Deux questions" hl={{questions: GR}} fs={64} />
  <Slide at={31.5} x={70} y={470}><WideCard n="balance" l="Quelle différence entre ces deux formes de conformité ?" c={NV} h={180} num="1" fs={36} /></Slide>
  <Slide at={35.2} x={70} y={675}><WideCard n="jauge" l="Pourquoi est-ce essentiel pour évaluer la performance ?" c={NV} h={180} num="2" fs={36} /></Slide>
  <QMark at={37.0} x={880} y={900} s={100} /><QMark at={38.8} x={130} y={920} s={80} ph={3} />
</Sc>;

/* ═════════════ 01 — la conformité de jure ═════════════ */
const SP1Hero: React.FC = () => <PartHero num="01" a={I1 + 1.15} b={49.6} title="La conformité de jure" hl={{jure: JC}} c={JC} photo="photo-consignation" keys={[['Latin « de jure » : « en droit »', 46.7, 'balance'], ['« conformément aux règles établies »', 47.6, 'livre-reglementation']]} />;
const REQ: [string, string, string, number][] = [['Réglementaires', 'livre-reglementation', 'lois et textes applicables', 54.4], ['Normatives', 'normes-iso', 'ISO 45001, ISO 9001, ISO 14001', 55.4], ['Contractuelles', 'signature', 'contrats, exigences des clients', 56.3], ['Dispositions internes', 'procedures', 'procédures et consignes', 57.3]];
const SRequirements: React.FC = () => <Sc a={49.6} b={60.1}>
  <Title at={49.8} y={268} kicker="AU REGARD DES EXIGENCES" text="Quatre sources d'exigences" hl={{sources: JC}} fs={56} />
  {REQ.map(([l, n, sub, at], i) => <Pop key={l} at={at} x={80 + (i % 2) * 480} y={420 + Math.floor(i / 2) * 340}><div style={{position: 'relative', width: 440, height: 310, borderRadius: 28, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: '100%', background: JC, color: '#fff', fontWeight: 700, fontSize: 30, padding: '10px 0', textAlign: 'center'}}><span style={{display: 'inline-block', width: 40, height: 40, lineHeight: '40px', borderRadius: 20, background: '#fff', color: JC, marginRight: 10}}>{i + 1}</span>{l}</div>
    <Obj n={n} size={150} />
    <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 25, color: DOM.j.d, textAlign: 'center', padding: '0 16px'}}>{sub}</div>
  </div></Pop>)}
  <PillAt at={58.4} y={1110} bg={NV} fs={34}>applicables à l'entreprise</PillAt>
</Sc>;
const SFormal: React.FC = () => <Sc a={60.1} b={68.4}>
  <Title at={60.3} y={268} kicker="AUTREMENT DIT" text="Des dispositions formelles" hl={{formelles: JC}} fs={58} />
  {REQ.map(([l, n], i) => <React.Fragment key={l}>
    <Pop at={60.6 + i * 0.15} x={95 + i * 230 - 70} y={410}><div style={{width: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={{width: 120, height: 120, borderRadius: 60, background: '#fff', border: `5px solid ${JC}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={84} /></div><div style={{marginTop: 6, fontWeight: 700, fontSize: 20, color: DOM.j.d, textAlign: 'center'}}>{l}</div></div></Pop>
    <Arrow at={62.6 + i * 0.12} x1={95 + i * 230} y1={590} x2={540} y2={720} c={JC} w={6} />
  </React.Fragment>)}
  <Pop at={63.5} x={540 - 230} y={730} from={0.6}><div style={{width: 460, borderRadius: 30, background: '#fff', boxShadow: SHADOW, border: `5px solid ${JC}`, padding: '16px 20px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16}}><Obj n="dossier-conforme" size={130} /><div style={{fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.1}}>Les dispositions formelles nécessaires</div></div></Pop>
  <Arrow at={65.3} x1={540} y1={920} x2={540} y2={1010} c={GR} />
  <Slide at={65.5} x={0} y={1030} center dx={0} dy={30}><CheckPill l="répondre aux exigences applicables" c={GR} fs={32} /></Slide>
</Sc>;
/** tampon « conforme » bleu */
const PaperStamp: React.FC<{at: number; x: number; y: number; l: string; c?: string}> = ({at, x, y, l, c = JC}) => {
  const ts = useS();
  if (ts < at) return null;
  const q = prog(ts, at, at + 0.22), s = lerp(2.2, 1, q);
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, q * 1.4), transform: `rotate(-7deg) scale(${s})`}}>
    <div style={{border: `9px double ${c}`, borderRadius: 16, padding: '10px 22px', background: 'rgba(255,255,255,0.92)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.15)'}}>
      <div style={{fontWeight: 700, fontSize: 22, letterSpacing: 5, color: c}}>SUR LE PLAN DOCUMENTAIRE</div>
      <div style={{fontWeight: 700, fontSize: 52, color: c, lineHeight: 1.05}}>{l}</div>
    </div>
  </div>;
};
const SDossier: React.FC = () => <Sc a={68.4} b={92.3}>
  <Ribbon at={68.6} y={262}>EXEMPLE</Ribbon>
  {([['Procédure de consignation', 'procedures', 71.4], ['Programme de formation', 'certificat', 73.7], ['Fiches de vérification des EPI', 'fiche-verification-epi', 75.7], ['Contrôles périodiques attestés', 'rapports', 78.8]] as [string, string, number][]).map(([l, n, at], i) => <CheckRow key={l} at={at} y={380 + i * 112} n={n} l={l} c={JC} />)}
  <Row y={845} gap={12}>
    <PopI at={82.3}><CheckPill l="responsabilités définies" c={JC} fs={27} /></PopI>
    <PopI at={84.2}><CheckPill l="procédures formalisées" c={JC} fs={27} /></PopI>
    <PopI at={85.8}><CheckPill l="enregistrements disponibles" c={JC} fs={27} /></PopI>
  </Row>
  <Pop at={87.8} x={70} y={1040} from={0.6}><Obj n="dossier-conforme" size={270} float={2} /></Pop>
  <PaperStamp at={89.2} x={360} y={1090} l="CONFORME" />
</Sc>;
const SQuestion: React.FC = () => <Sc a={92.3} b={I2 - 0.75}>
  <Title at={92.5} y={268} kicker="UNE QUESTION FONDAMENTALE" text="Les documents suffisent-ils ?" hl={{"suffisent-ils": RED}} fs={54} />
  <Pop at={94.7} x={540 - 200} y={430} from={0.6}><Obj n="dossier-conforme" size={400} float={3} /></Pop>
  <QMark at={95.9} x={260} y={460} s={120} /><QMark at={96.5} x={760} y={520} s={100} ph={2} />
  <Slide at={97.2} x={0} y={880} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 36, color: INK}}>les exigences sont-elles effectivement respectées ?</div></Slide>
  <PillAt at={100.2} y={980} bg={RED} fs={40}>Non, pas nécessairement</PillAt>
</Sc>;

/* ═════════════ 02 — la conformité de facto ═════════════ */
const SP2Hero: React.FC = () => <PartHero num="02" a={I2 + 1.15} b={109.2} title="La conformité de facto" hl={{facto: FC}} c={FC} photo="photo-maintenance-sans-consignation" keys={[['Latin « de facto » : « dans les faits »', 106.8, 'loupe'], ['« dans la réalité »', 107.7, 'casque-epi']]} />;
const SPaperToField: React.FC = () => {
  const ts = useS();
  const flow = ts >= 115.4;
  return <Sc a={109.2} b={125.3}>
    <Title at={109.3} y={268} text="Du papier au terrain" hl={{terrain: FC}} fs={60} />
    <Pop at={110.1} x={60} y={410} from={0.7}><div style={{width: 400, height: 500, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 20, boxSizing: 'border-box', gap: 10}}>
      <DmHead d="j" s={56} fs={32} />
      <Obj n="dossier-conforme" size={240} />
      <div style={{fontWeight: 700, fontSize: 30, color: INK, textAlign: 'center', padding: '0 14px', lineHeight: 1.1}}>Les dispositions formalisées</div>
    </div></Pop>
    <Pop at={114.0} x={620} y={410} from={0.7}><div style={{width: 400, height: 500, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${FC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 20, boxSizing: 'border-box', gap: 10}}>
      <DmHead d="f" s={56} fs={32} />
      <Obj n="operateur-maintenance" size={240} />
      <div style={{fontWeight: 700, fontSize: 30, color: INK, textAlign: 'center', padding: '0 14px', lineHeight: 1.1}}>Leur mise en œuvre effective au quotidien</div>
    </div></Pop>
    {flow && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <line x1={470} y1={660} x2={610} y2={660} stroke={FC} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${140 * prog(ts, 115.4, 115.9)} 999`} />
      {Array.from({length: 4}, (_, k) => { const ph = ((ts - 115.4) * 0.8 + k / 4) % 1; return <circle key={k} cx={470 + ph * 140} cy={660} r={9} fill={GOLD} />; })}
    </svg>}
    <Slide at={120.5} x={70} y={960}><WideCard n="loupe" l="Les exigences sont-elles réellement appliquées ?" c={FC} h={170} fs={36} /></Slide>
  </Sc>;
};
const SLoto: React.FC = () => <Sc a={125.3} b={146.2}>
  <Title at={125.5} y={262} kicker="REPRENONS L'EXEMPLE" text="La consignation des équipements" hl={{consignation: FC}} fs={50} />
  <Row y={400} gap={12}>
    <PopI at={128.3}><CheckPill l="procédure existante" c={JC} fs={26} /></PopI>
    <PopI at={129.7}><CheckPill l="validée" c={JC} fs={26} /></PopI>
    <PopI at={131.0}><CheckPill l="personnel formé" c={JC} fs={26} /></PopI>
  </Row>
  <LotoChain at={132.5} y={590} flowAt={133.6} marks={[137.9, 141.2, 142.8]} />
  {([["Isoler toutes les sources d'énergie", 137.4, 'sectionneur'], ['Procéder au verrouillage', 140.1, 'cadenas-consignation'], ["Vérifier l'absence effective d'énergie", 142.2, 'verificateur-absence-tension']] as [string, number, string][]).map(([l, at, n], i) => <CheckRow key={l} at={at} y={760 + i * 124} n={n} l={l} c={RED} num={`${i + 1}`} bad h={110} />)}
  <PillAt at={144.3} y={1150} bg={RED} fs={36}>étapes sautées : l'énergie reste présente</PillAt>
</Sc>;
const SProblem: React.FC = () => <Sc a={146.2} b={155.4}>
  <PhotoCard n="photo-maintenance-sans-consignation" at={146.4} x={70} y={290} w={940} h={540} c={RED}>
    <Tag at={146.6} c={RED}>LE VÉRITABLE PROBLÈME</Tag>
    <Hotspot at={147.6} x={602} y={257} l="sans consignation" side="left" />
    <Hotspot at={148.3} x={873} y={293} l="sans cadenas" side="below" />
  </PhotoCard>
  <Slide at={148.7} x={70} y={880} dx={-100}><div style={{width: 455, height: 300, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, boxSizing: 'border-box'}}>
    <DmHead d="j" s={52} fs={30} l="Les documents" />
    <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center'}}>existent et sont validés</div>
    <div style={{position: 'relative', width: 70, height: 70}}><Check at={149.6} x={35} y={35} r={32} c={JC} /></div>
  </div></Slide>
  <Slide at={151.3} x={555} y={880} dx={100}><div style={{width: 455, height: 300, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${FC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, boxSizing: 'border-box'}}>
    <DmHead d="f" s={52} fs={30} l="Les pratiques" />
    <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center'}}>ne respectent pas les dispositions</div>
    <div style={{position: 'relative', width: 70, height: 70}}><Cross at={153.1} x={35} y={35} r={32} /></div>
  </div></Slide>
</Sc>;
const SGap: React.FC = () => {
  const ts = useS();
  const BASE = 1130;
  const h1 = 560 * prog(ts, 157.4, 158.3, easeOut), h2 = 300 * prog(ts, 158.9, 159.8, easeOut);
  const kb = prog(ts, 159.6, 160.2, easeOut);
  return <Sc a={155.4} b={I3 - 0.75}>
    <Title at={155.6} y={262} kicker="IL EXISTE DONC" text="Un écart" hl={{écart: GOLD}} fs={66} />
    <div style={{position: 'absolute', left: 120, right: 120, top: BASE, height: 6, borderRadius: 3, background: '#C9D3E2'}} />
    {ts >= 157.4 && <div style={{position: 'absolute', left: 200, top: BASE - h1, width: 220, height: h1, borderRadius: '24px 24px 0 0', background: `linear-gradient(${JC}, #6C93F0)`, boxShadow: `0 12px 30px ${JC}55`}}><div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}><Obj n="dossier-conforme" size={130} /></div></div>}
    {ts >= 158.9 && <div style={{position: 'absolute', left: 560, top: BASE - h2, width: 220, height: h2, borderRadius: '24px 24px 0 0', background: `linear-gradient(${FC}, #F7B26B)`, boxShadow: `0 12px 30px ${FC}55`}}><div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}><Obj n="casque-epi" size={110} /></div></div>}
    {kb > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: kb}}>
      <line x1={430} y1={BASE - 560} x2={880} y2={BASE - 560} stroke={JC} strokeWidth={4} strokeDasharray="10 10" />
      <line x1={790} y1={BASE - 300} x2={880} y2={BASE - 300} stroke={FC} strokeWidth={4} strokeDasharray="10 10" />
      <line x1={880} y1={BASE - 560} x2={880} y2={BASE - 560 + 260 * kb} stroke={RED} strokeWidth={8} />
      <polygon points={`870,${BASE - 548} 890,${BASE - 548} 880,${BASE - 568}`} fill={RED} /><polygon points={`870,${BASE - 312} 890,${BASE - 312} 880,${BASE - 292}`} fill={RED} />
    </svg>}
    <Pop at={160.0} x={845} y={BASE - 470} z={5}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 32, letterSpacing: 3, padding: '8px 16px', borderRadius: 12, transform: 'rotate(-90deg) translateX(-40px)', transformOrigin: '0 0'}}>ÉCART</div></Pop>
    <Slide at={158.1} x={160} y={BASE + 24} dx={0} dy={20}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontSize: 30, color: DOM.j.d, lineHeight: 1.1}}>Conformité formelle</div></Slide>
    <Slide at={159.6} x={520} y={BASE + 24} dx={0} dy={20}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontSize: 30, color: DOM.f.d, lineHeight: 1.1}}>Conformité réelle</div></Slide>
    <Row y={BASE + 110} gap={30}>
      <PopI at={165.2}><DmLabel d="j" fs={28} s={50} /></PopI>
      <PopI at={166.5}><DmLabel d="f" fs={28} s={50} /></PopI>
    </Row>
  </Sc>;
};

/* ═════════════ 03 — pourquoi la distinction est essentielle ═════════════ */
const SP3Hero: React.FC = () => <PartHero num="03" a={I3 + 1.15} b={181.3} title="Pourquoi cette distinction est-elle essentielle ?" hl={{essentielle: GOLD}} c={GOLD} photo="photo-btp-sans-harnais" keys={[["La performance ne s'apprécie pas qu'à travers la documentation", 177.5, 'classeurs', true]]} />;
const SResults: React.FC = () => {
  const ts = useS();
  const tilt = -9 * prog(ts, 183.9, 185.0, easeInOut) + 1.5 * Math.sin(ts * 2) * prog(ts, 181.6, 182.2);
  const cx = 540, cy = 520, L = 330;
  const pan = (side: number) => { const a = tilt * Math.PI / 180; return [cx + side * L * Math.cos(a), cy + side * L * Math.sin(a)]; };
  const [lx, ly] = pan(-1), [rx, ry] = pan(1);
  return <Sc a={181.3} b={191.4}>
    <Title at={181.5} y={262} text="Un système QHSE efficace" hl={{efficace: GR}} fs={58} />
    {ts >= 181.6 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 181.6, 182.0)}}>
      <polygon points={`${cx - 60},900 ${cx + 60},900 ${cx},${cy}`} fill="#D4A017" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#8A6508" strokeWidth={14} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={18} fill="#8A6508" />
      {[[lx, ly], [rx, ry]].map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={x - 90} y2={y + 150} stroke="#8A6508" strokeWidth={4} /><line x1={x} y1={y} x2={x + 90} y2={y + 150} stroke="#8A6508" strokeWidth={4} /><path d={`M ${x - 120} ${y + 150} Q ${x} ${y + 220} ${x + 120} ${y + 150} Z`} fill="#E9C25A" stroke="#8A6508" strokeWidth={4} /></g>)}
    </svg>}
    {ts >= 182.0 && <div style={{position: 'absolute', left: lx - 80, top: ly + 30, transform: `scale(${Math.min(1.06, sp(ts, 182.0))})`}}><Obj n="dossier-conforme" size={160} /></div>}
    {ts >= 183.9 && <div style={{position: 'absolute', left: rx - 80, top: ry + 30, transform: `scale(${Math.min(1.06, sp(ts, 183.9))})`}}><Obj n="courbe-hausse" size={160} /></div>}
    <Slide at={182.0} x={lx - 150} y={960} dx={0} dy={20}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontSize: 30, color: DOM.j.d}}>la documentation</div></Slide>
    <Slide at={183.9} x={rx - 150} y={960} dx={0} dy={20}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontSize: 30, color: GR}}>des résultats concrets</div></Slide>
    <Row y={1070} gap={12}>
      <PopI at={188.1}><Pill bg="#fff" fg={NV} line={NV} fs={26}>agroalimentaire</Pill></PopI>
      <PopI at={188.4}><Pill bg="#fff" fg={NV} line={NV} fs={26}>BTP</Pill></PopI>
      <PopI at={188.7}><Pill bg="#fff" fg={NV} line={NV} fs={26}>industrie</Pill></PopI>
    </Row>
    <Slide at={187.4} x={0} y={1170} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: GOLD}}>trois situations révélatrices</div></Slide>
  </Sc>;
};
type Planned = [string, string, number];
type Real = [string, number][];
/** reconstitution terrain : photo avec repères, puis « prévu » face à « réalité » */
const Situation: React.FC<{a: number; b: number; num: number; title: string; photo: string; tag: string; spots: [number, number, number, string, ('left' | 'right' | 'below')?][]; plan: Planned; real: Real; extra?: React.ReactNode; beacon?: [number, number, number]}> = ({a, b, num, title, photo, tag, spots, plan, real, extra, beacon}) => <Sc a={a} b={b}>
  <Title at={a + 0.2} y={262} kicker={`SITUATION ${num}`} kc={GOLD} text={title} hl={{[title.split(' ').pop() as string]: GOLD}} fs={54} />
  <PhotoCard n={photo} at={a + 1.0} x={70} y={400} w={940} h={480} c={FC}>
    <Tag at={a + 1.3} c={FC}>{tag}</Tag>
    {beacon && <Beacon at={beacon[0]} x={beacon[1]} y={beacon[2]} />}
    {spots.map(([at, x, y, l, side]) => <Hotspot key={l} at={at} x={x} y={y} l={l} side={side} />)}
  </PhotoCard>
  <Slide at={plan[2]} x={70} y={920} dx={-100}><div style={{position: 'relative', width: 455, height: 430, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 18px', boxSizing: 'border-box', gap: 10}}>
    <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: JC}}>PRÉVU · DE JURE</div>
    <Obj n={plan[1]} size={170} />
    <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center', lineHeight: 1.12}}>{plan[0]}</div>
    <div style={{position: 'absolute', right: 14, top: 14, width: 60, height: 60}}><Check at={plan[2] + 0.6} x={30} y={30} r={28} c={JC} /></div>
  </div></Slide>
  <Slide at={real[0][1]} x={555} y={920} dx={100}><div style={{position: 'relative', width: 455, height: 430, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 18px', boxSizing: 'border-box', gap: 12}}>
    <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: RED}}>RÉALITÉ · DE FACTO</div>
    {extra}
    {real.map(([l, at]) => <RevealLine key={l} at={at}><div style={{display: 'flex', alignItems: 'center', gap: 10}}><div style={{width: 40, height: 40, borderRadius: 20, background: RED, color: '#fff', fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✕</div><div style={{fontWeight: 700, fontSize: 27, color: INK, lineHeight: 1.1}}>{l}</div></div></RevealLine>)}
  </div></Slide>
</Sc>;
/** chronomètre : durée prévue (pointillés bleus) et durée réelle écourtée (orange) */
const ShortTimer: React.FC<{at: number; cut: number}> = ({at, cut}) => {
  const ts = useS();
  const R = 62, C = 2 * Math.PI * R;
  const fill = ts < cut ? Math.min(0.48, prog(ts, at, cut) * 0.48) : 0.48;
  const flash = ts >= cut ? Math.max(0, 1 - (ts - cut) / 0.6) : 0;
  return <svg width={150} height={150} viewBox="-75 -75 150 150" style={{opacity: cl(prog(ts, at, at + 0.3))}}>
    <circle r={R} fill="none" stroke={JC} strokeWidth={6} strokeDasharray="6 8" opacity={0.6} />
    <circle r={R} fill="none" stroke={ts >= cut ? RED : FC} strokeWidth={12} strokeDasharray={`${C * fill} ${C}`} transform="rotate(-90)" strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(fill * 2 * Math.PI) * (R - 14)} y2={-Math.cos(fill * 2 * Math.PI) * (R - 14)} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <circle r={7} fill={INK} />
    {flash > 0 && <circle r={R + 6} fill="none" stroke={RED} strokeWidth={4} opacity={flash} />}
  </svg>;
};
const SAgro: React.FC = () => <Situation a={191.4} b={209.5} num={1} title="Une entreprise agroalimentaire" photo="photo-nettoyage-agro" tag="NETTOYAGE ET DÉSINFECTION" spots={[[202.3, 459, 219, 'opérations écourtées'], [204.1, 236, 267, 'efficacité non contrôlée', 'below']]} plan={['Nettoyage et désinfection réguliers', 'chariot-nettoyage', 194.8]} real={[['Opérations écourtées', 202.1], ["Contrôles d'efficacité non réalisés", 203.7]]} extra={<ShortTimer at={200.2} cut={202.9} />} />;
const SBtp: React.FC = () => <Situation a={209.5} b={222.5} num={2} title="Une entreprise de BTP" photo="photo-btp-sans-harnais" tag="TRAVAIL EN HAUTEUR" spots={[[219.0, 443, 259, 'sans protection anti-chute']]} plan={['Protection contre les chutes de hauteur', 'harnais', 213.0]} real={[['Travail sans protection anti-chute adaptée', 219.3]]} extra={<div style={{position: 'relative', width: 150, height: 150}}><Obj n="harnais" size={150} gray={1} /><Cross at={220.2} x={110} y={40} r={34} /></div>} />;
const SEvac: React.FC = () => <Situation a={222.5} b={237.3} num={3} title="Une entreprise industrielle" photo="photo-evacuation" tag="ALERTE ET ÉVACUATION" beacon={[230.0, 384, 40]} spots={[[232.7, 630, 119, 'issues de secours inconnues', 'left'], [235.2, 474, 300, "alerte mal déclenchée"]]} plan={["Exercices périodiques d'évacuation", 'calendrier', 226.2]} real={[['Issues de secours inconnues', 232.7], ["Déclenchement de l'alerte non maîtrisé", 235.2]]} extra={<div style={{display: 'flex', gap: 14}}><Obj n="issue-secours" size={110} /><Obj n="alarme-incendie" size={110} /></div>} />;
const SThree: React.FC = () => <Sc a={237.3} b={I4 - 0.75}>
  <Title at={237.5} y={262} text="Dans les trois situations" hl={{trois: GOLD}} fs={58} />
  {([['photo-nettoyage-agro', 'Agroalimentaire'], ['photo-btp-sans-harnais', 'BTP'], ['photo-evacuation', 'Industrie']] as [string, string][]).map(([ph, l], i) => <Pop key={l} at={237.8 + i * 0.2} x={60 + i * 330} y={400}><div style={{width: 300, borderRadius: 26, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', paddingBottom: 14}}>
    <Img src={staticFile(src(ph)[0])} style={{width: 300, height: 190, objectFit: 'cover'}} />
    <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center', margin: '10px 0'}}>{l}</div>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <PopI at={239.1 + i * 0.25}><CheckPill l="documents" c={JC} fs={24} /></PopI>
      <PopI at={241.5 + i * 0.25}><CheckPill l="application" bad fs={24} /></PopI>
    </div>
  </div></Pop>)}
  <Slide at={244.4} x={0} y={920} center dx={0} dy={30}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 40, padding: '10px 30px 10px 12px', boxShadow: SHADOW, border: `4px solid ${FC}`}}><Insigne d="f" s={90} /><span style={{fontWeight: 700, fontSize: 36, color: DOM.f.d}}>l'enjeu de la conformité de facto</span></div></Slide>
</Sc>;

/* ═════════════ 04 — comment évaluer : méthode et audit ═════════════ */
const SP4Hero: React.FC = () => <PartHero num="04" a={I4 + 1.15} b={255.1} title="Comment évaluer ces deux dimensions ?" hl={{évaluer: GR}} c={GR} photo="photo-audit-terrain" keys={[]}>
  <Row y={880} gap={30}>
    <PopI at={253.4}><DmHead d="j" s={110} fs={40} /></PopI>
    <PopI at={253.6}><div style={{fontWeight: 700, fontSize: 80, color: GR, lineHeight: 1}}>+</div></PopI>
    <PopI at={253.8}><DmHead d="f" s={110} fs={40} /></PopI>
  </Row>
</PartHero>;
const SCross: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 260.9, 261.8, easeInOut);
  const R = 250;
  return <Sc a={255.1} b={263.8}>
    <Title at={255.3} y={262} kicker="UNE DÉMARCHE DE" text="Vérification croisée" hl={{croisée: GR}} fs={62} />
    {ts >= 259.2 && <div style={{position: 'absolute', left: lerp(80, 220, m), top: 470, width: 2 * R, height: 2 * R, borderRadius: R, background: `${JC}26`, border: `6px solid ${JC}`, boxSizing: 'border-box', opacity: prog(ts, 259.2, 259.6), display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 50}}>
      <Obj n="classeurs" size={140} /><div style={{width: 230, fontWeight: 700, fontSize: 30, color: DOM.j.d, lineHeight: 1.1}}>Analyse documentaire</div>
    </div>}
    {ts >= 260.6 && <div style={{position: 'absolute', left: lerp(500, 360, m), top: 470, width: 2 * R, height: 2 * R, borderRadius: R, background: `${FC}26`, border: `6px solid ${FC}`, boxSizing: 'border-box', opacity: prog(ts, 260.6, 261.0), display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', paddingRight: 50}}>
      <Obj n="loupe" size={140} /><div style={{width: 230, textAlign: 'right', fontWeight: 700, fontSize: 30, color: DOM.f.d, lineHeight: 1.1}}>Observation des pratiques</div>
    </div>}
    {m > 0.8 && <Pop at={261.8} x={540 - 50} y={670}><div style={{width: 100, height: 100, borderRadius: 50, background: GR, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 56, boxShadow: `0 0 30px ${GR}`}}>✓</div></Pop>}
    <PillAt at={262.0} y={1030} bg={GR} fs={34}>les deux à la fois</PillAt>
  </Sc>;
};
/** indicateur d'étape de la méthode (3 étapes) */
const Stepper: React.FC<{cur: number; at: number}> = ({cur, at}) => {
  const ts = useS();
  const L = ['Documents', 'Terrain', 'Écarts'];
  const k = prog(ts, at, at + 0.4);
  return <div style={{position: 'absolute', left: 110, right: 110, top: 262, height: 110, opacity: k}}>
    <div style={{position: 'absolute', left: 50, right: 50, top: 34, height: 8, borderRadius: 4, background: '#D6DDE8'}} />
    <div style={{position: 'absolute', left: 50, top: 34, height: 8, borderRadius: 4, background: GR, width: `${(cur - 1 + prog(ts, at, at + 0.8)) * 50 - (cur === 3 ? 0 : 0)}%`, maxWidth: 'calc(100% - 100px)'}} />
    {L.map((l, i) => { const done = i + 1 < cur, now = i + 1 === cur; const p = now ? 1 + 0.08 * Math.sin(ts * 5) : 1; return <div key={l} style={{position: 'absolute', left: `calc(${i * 50}% + ${50 - i * 50}px - 38px)`, top: 0, width: 76, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 76, height: 76, borderRadius: 38, background: done || now ? GR : '#fff', border: `5px solid ${done || now ? GR : '#9FB3CC'}`, boxSizing: 'border-box', color: done || now ? '#fff' : MUTE, fontWeight: 700, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: now ? `0 0 20px ${GR}` : 'none'}}>{done ? '✓' : i + 1}</div>
      <div style={{marginTop: 4, fontWeight: 700, fontSize: 22, color: now ? GR : MUTE, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </div>;
};
const StepTitle: React.FC<{at: number; n: number; l: string}> = ({at, n, l}) => <Slide at={at} x={0} y={400} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '6px 14px', borderRadius: 10}}>ÉTAPE {n}</div><div style={{fontWeight: 700, fontSize: 46, color: NV}}>{l}</div></div></Slide>;
const DOCS: [string, string, number][] = [['Procédures', 'procedures', 267.5], ['Registres', 'archives', 268.7], ["Rapports d'audit", 'rapport-audit', 269.6], ["Plans d'action", 'clipboard', 270.8], ['Attestations de formation', 'certificat', 271.8], ['Enregistrements du système', 'classeurs', 273.8]];
const SStep1: React.FC = () => {
  const ts = useS();
  const cur = DOCS.reduce((a, [, , at], i) => (ts >= at ? i : a), -1);
  const pos = (i: number) => [60 + (i % 3) * 330 + 150, 500 + Math.floor(i / 3) * 330 + 120];
  const [px, py] = cur >= 0 ? pos(cur) : pos(0);
  const prevI = Math.max(0, cur - 1);
  const mv = cur > 0 ? prog(ts, DOCS[cur][2], DOCS[cur][2] + 0.35, easeInOut) : 1;
  const [qx, qy] = pos(prevI);
  const lx = cur > 0 ? lerp(qx, px, mv) : px, ly = cur > 0 ? lerp(qy, py, mv) : py;
  return <Sc a={263.8} b={277.4}>
    <Stepper cur={1} at={264.0} />
    <StepTitle at={265.1} n={1} l="Examiner les documents" />
    {DOCS.map(([l, n, at], i) => <Pop key={l} at={at} x={60 + (i % 3) * 330} y={500 + Math.floor(i / 3) * 330}><Tile n={n} l={l} w={300} h={300} fs={27} c={JC} ok={at + 0.5} /></Pop>)}
    {cur >= 0 && <div style={{position: 'absolute', left: lx + 40, top: ly - 10, transform: `rotate(${Math.sin(ts * 3) * 8}deg)`, zIndex: 6}}><Obj n="loupe" size={150} /></div>}
  </Sc>;
};
const SStep2: React.FC = () => <Sc a={277.4} b={298.2}>
  <Stepper cur={2} at={277.6} />
  <StepTitle at={278.7} n={2} l="Vérifier la réalité du terrain" />
  <PhotoCard n="photo-audit-terrain" at={279.3} x={90} y={490} w={900} h={380} c={GR}><Tag at={279.6} c={GR}>SUR LE TERRAIN</Tag></PhotoCard>
  {([['Observer les pratiques', 'loupe', 282.7], ['Interroger les opérateurs', 'bulle-commentaire', 284.6], ["Examiner l'état des équipements", 'machine-industrielle', 286.2], ["Vérifier l'application", 'clipboard', 288.1]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={70 + (i % 2) * 480} y={900 + Math.floor(i / 2) * 150}><div style={{position: 'relative', width: 460, height: 132, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}><Obj n={n} size={96} /><div style={{flex: 1, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.1}}>{l}</div><div style={{position: 'relative', width: 56, height: 56}}><Check at={at + 0.5} x={28} y={28} r={26} /></div></div></Pop>)}
  <Slide at={292.5} x={0} y={1205} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 40, padding: '8px 24px', boxShadow: SHADOW, border: `3px solid ${GOLD}`}}><Obj n="dossier-conforme" size={60} /><span style={{fontWeight: 700, fontSize: 30, color: GOLD}}>⇄</span><Obj n="operateur-maintenance" size={60} /><span style={{fontWeight: 700, fontSize: 28, color: INK}}>confronter l'écrit et le réel</span></div></Slide>
</Sc>;
const CYCLE: [string, string, number][] = [['Identifier la non-conformité', 'tampon-nc', 304.0], ['Rechercher les causes', 'loupe', 305.8], ['Définir des actions correctives', 'cle', 307.0], ["Vérifier leur efficacité dans la durée", 'courbe-hausse', 310.4]];
const SStep3: React.FC = () => {
  const ts = useS();
  const cx = 540, cy = 880, R = 300;
  const P = [[cx, cy - R], [cx + R, cy], [cx, cy + R], [cx - R, cy]];
  return <Sc a={298.2} b={313.2}>
    <Stepper cur={3} at={298.4} />
    <StepTitle at={299.4} n={3} l="Analyser les écarts et agir" />
    {ts >= 304.0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#D6DDE8" strokeWidth={8} strokeDasharray="16 14" transform={`rotate(${(ts - 304) * 18} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={GR} strokeWidth={8} strokeDasharray={`${2 * Math.PI * R * Math.min(1, prog(ts, 304.0, 311.0))} 9999`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
    </svg>}
    {CYCLE.map(([l, n, at], i) => <Pop key={l} at={at} x={P[i][0] - 130} y={P[i][1] - 95}><Node n={n} r={82} c={i === 3 ? GR : FC} l={l} fs={26} w={260} /></Pop>)}
    <Pop at={302.7} x={cx - 150} y={cy - 70}><div style={{width: 300, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: RED, lineHeight: 1.15}}>identifier ne suffit pas</div></Pop>
  </Sc>;
};
const GRID: [string, string, string, number][] = [['Consignation des équipements', 'procedures', 'photo-maintenance-sans-consignation', 314.3], ['Nettoyage et désinfection', 'chariot-nettoyage', 'photo-nettoyage-agro', 315.8], ['Protection contre les chutes', 'harnais', 'photo-btp-sans-harnais', 317.5], ["Exercices d'évacuation", 'calendrier', 'photo-evacuation', 319.3]];
const SAuditGrid: React.FC = () => {
  const ts = useS();
  const COLS = [330, 200, 250, 200], X0 = 50, Y0 = 470, RH = 160;
  const cx = (c: number) => X0 + COLS.slice(0, c).reduce((a, b) => a + b, 0);
  return <Sc a={313.2} b={I5 - 0.75}>
    <Title at={313.3} y={262} kicker="AUDITS · INSPECTIONS · ENTRETIENS · SUIVI" text="La grille de contrôle" hl={{grille: GR}} fs={56} />
    <div style={{position: 'absolute', left: X0, top: Y0, width: 980, height: 64, borderRadius: '18px 18px 0 0', background: NV, display: 'flex', opacity: prog(ts, 313.5, 313.9)}}>
      {['Exigence', 'Preuve documentaire', 'Constat terrain', 'Écart'].map((h, i) => <div key={h} style={{width: COLS[i], display: 'flex', alignItems: 'center', justifyContent: 'center', color: i === 1 ? '#9EC5FF' : i === 2 ? '#FFB37A' : '#fff', fontWeight: 700, fontSize: 23, textAlign: 'center', lineHeight: 1}}>{h}</div>)}
    </div>
    {GRID.map(([l, doc, ph, at], r) => { const y = Y0 + 64 + r * RH; const k = prog(ts, at - 0.1, at + 0.3, easeOut); return <div key={l} style={{position: 'absolute', left: X0, top: y, width: 980, height: RH, background: r % 2 ? '#F6F8FC' : '#fff', borderBottom: '2px solid #E3E8F0', boxShadow: r === 3 ? SHADOW : undefined, opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
      <div style={{position: 'absolute', left: 20, top: 0, width: COLS[0] - 30, height: RH, display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.1}}>{l}</div>
      {ts >= at + 0.2 && <div style={{position: 'absolute', left: cx(1) + 30, top: 18, transform: `scale(${Math.min(1.06, sp(ts, at + 0.2))})`}}><Obj n={doc} size={110} /><Check at={at + 0.4} x={120} y={22} r={24} c={JC} /></div>}
      {ts >= at + 0.6 && <div style={{position: 'absolute', left: cx(2) + 20, top: 20, transform: `scale(${Math.min(1.06, sp(ts, at + 0.6))})`}}><Img src={staticFile(src(ph)[0])} style={{width: 190, height: 120, objectFit: 'cover', borderRadius: 14, border: `4px solid ${FC}`}} /><Cross at={at + 0.8} x={196} y={10} r={24} /></div>}
      {ts >= at + 1.0 && <div style={{position: 'absolute', left: cx(3) + 24, top: 50, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 1.0, at + 1.2))})`, opacity: prog(ts, at + 1.0, at + 1.15), border: `5px double ${RED}`, borderRadius: 10, padding: '4px 12px', color: RED, fontWeight: 700, fontSize: 30, letterSpacing: 2, background: 'rgba(255,255,255,0.9)'}}>ÉCART</div>}
    </div>; })}
  </Sc>;
};

/* ═════════════ conclusion ═════════════ */
const SLesson: React.FC = () => <Sc a={I5 + 1.15} b={338.5}>
  <Ribbon at={324.2} y={262} c={NV}>LA LEÇON À RETENIR</Ribbon>
  <Pop at={326.8} x={70} y={390} from={0.7}><div style={{width: 455, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20, boxSizing: 'border-box'}}>
    <DmHead d="j" s={56} fs={30} l="La conformité documentaire" />
    <Obj n="dossier-conforme" size={230} />
    <PopI at={329.6}><CheckPill l="indispensable" c={JC} fs={30} /></PopI>
  </div></Pop>
  <Pop at={332.3} x={555} y={390} from={0.7}><div style={{width: 455, height: 520, borderRadius: 30, background: '#fff', boxSizing: 'border-box', border: `6px dashed ${FC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 20}}>
    <div style={{fontWeight: 700, fontSize: 120, color: FC, lineHeight: 1}}>?</div>
    <div style={{fontWeight: 700, fontSize: 30, color: DOM.f.d, textAlign: 'center', lineHeight: 1.15}}>l'efficacité réelle du système</div>
  </div></Pop>
  <PillAt at={334.2} y={960} bg={RED} fs={34}>mais pas, à elle seule, une preuve suffisante</PillAt>
</Sc>;
const SDemonstrate: React.FC = () => <Sc a={338.5} b={352.7}>
  <Title at={338.7} y={262} kicker="UNE ENTREPRISE DOIT" text="Démontrer aussi" hl={{aussi: FC}} fs={60} />
  <Slide at={339.8} x={70} y={410}><WideCard n="classeurs" l="Posséder des procédures, instructions et enregistrements" c="#9FB3CC" h={150} fs={32} sub="pas simplement" /></Slide>
  <Steps y={600} h={150} gap={20} c={FC} fs={34} items={[['Des dispositions comprises par les travailleurs', 347.0, 'bulle-commentaire'], ['Correctement appliquées', 348.6, 'operateur-maintenance'], ['Efficaces dans les conditions réelles de travail', 350.0, 'courbe-hausse']]} />
</Sc>;
const SFormula: React.FC = () => <Sc a={352.7} b={363.4}>
  <Title at={352.9} y={262} kicker="RETENEZ BIEN CETTE FORMULE" text="La conformité se mesure" hl={{mesure: GR}} fs={56} />
  <Pop at={355.0} x={70} y={420} from={0.85}><div style={{width: 940, borderRadius: 34, background: '#fff', boxShadow: SHADOW, overflow: 'hidden'}}>
    <RevealLine at={357.1}><div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 30px', borderLeft: `14px solid ${JC}`}}><Obj n="dossier-conforme" size={170} /><div><div style={{fontWeight: 700, fontSize: 28, color: MUTE}}>pas uniquement à</div><div style={{fontWeight: 700, fontSize: 44, color: DOM.j.d, lineHeight: 1.1}}>ce que l'entreprise écrit</div></div></div></RevealLine>
    <div style={{height: 3, background: '#E3E8F0'}} />
    <RevealLine at={359.7}><div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 30px', borderLeft: `14px solid ${FC}`}}><Obj n="operateur-maintenance" size={170} /><div><div style={{fontWeight: 700, fontSize: 28, color: MUTE}}>mais aussi à</div><div style={{fontWeight: 700, fontSize: 44, color: DOM.f.d, lineHeight: 1.1}}>ce qu'elle fait réellement sur le terrain</div></div></div></RevealLine>
  </div></Pop>
</Sc>;
const SPoll: React.FC = () => {
  const ts = useS();
  const sel = ts > 368.0 && ts < 371.6 ? Math.floor((ts - 368.0) / 0.6) % 2 : -1;
  const OPT: [string, React.ReactNode][] = [['Oui, nos audits vont sur le terrain', <Insigne key="f" d="f" s={66} />], ['Surtout l’examen des documents', <Insigne key="j" d="j" s={66} />]];
  return <Sc a={363.4} b={380.7}>
    <Pop at={363.6} x={90} y={290} from={0.8}><div style={{width: 900, borderRadius: 34, background: '#fff', boxShadow: SHADOW, padding: '30px 40px', boxSizing: 'border-box', borderTop: `10px solid ${GR}`}}>
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 60, color: GR}}>Et vous ?</div>
      <div style={{fontWeight: 700, fontSize: 36, color: INK, marginTop: 6}}>Vos audits vérifient-ils réellement les pratiques sur le terrain ?</div>
      {OPT.map(([l, ic], i) => { const k = prog(ts, 365.4 + i * 0.5, 365.7 + i * 0.5); const on = sel === i; return <div key={l} style={{marginTop: i ? 14 : 26, height: 100, borderRadius: 24, border: `3px solid ${on ? GR : '#E3E9F2'}`, background: on ? '#E8F5EB' : '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
        <div style={{width: 34, height: 34, borderRadius: 17, border: `4px solid ${GR}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on && <div style={{width: 16, height: 16, borderRadius: 8, background: GR}} />}</div>
        {ic}
        <div style={{fontWeight: 700, fontSize: 32, color: NV}}>{l}</div>
      </div>; })}
    </div></Pop>
    <PillAt at={372.3} y={930} bg={GR} fs={36}>partagez votre expérience en commentaire</PillAt>
    <Slide at={374.6} x={0} y={1030} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: MUTE}}>vos retours enrichissent les échanges</div></Slide>
    <Pop at={375.2} x={760} y={1100}><Obj n="bulle-commentaire" size={200} float={5} /></Pop>
  </Sc>;
};
const SThanks: React.FC = () => <Sc a={380.7} b={END - 0.05}>
  <Pop at={380.8} x={540 - 180} y={300}><Img src={staticFile(LOGO)} style={{width: 360}} /></Pop>
  <Title at={381.0} y={640} text="Merci pour votre attention" hl={{Merci: GR}} fs={58} />
  <Title at={381.4} y={760} text="À très bientôt !" hl={{bientôt: GR}} fs={58} />
  <PillAt at={382.1} y={900} bg={NV} fs={32}>pour une nouvelle capsule de formation</PillAt>
  <Row y={1020} gap={20}>{(['j', 'f'] as Dm[]).map((d, i) => <PopI key={d} at={382.7 + i * 0.12}><Insigne d={d} s={100} /></PopI>)}</Row>
</Sc>;

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="CONSIGNATION NON APPLIQUÉE" clause="ISO 45001:2018 · § 8.1" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment la consignation est réellement faite sur cette machine." clause="ISO 45001:2018 · § 8.1 et § 9.1.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Une procédure validée existe, mais elle n'est pas appliquée sur le terrain. Quelle conformité fait défaut ?" opts={[['A', 'La conformité de jure', JC], ['B', 'La conformité de facto', FC], ['C', 'Aucune des deux', RED]]} ok="B" refl="les dispositions existent mais ne sont pas mises en œuvre" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'De jure', at: o(I1)}, {n: '2', s: 'De facto', at: o(I2)}, {n: '3', s: 'Pourquoi', at: o(I3)},
  {n: '4', s: 'Évaluer', at: o(I4)}, {n: '★', s: 'Leçon', at: o(I5)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 7.5', 'Informations documentées'], ['ISO 45001', 'ISO 45001:2018, § 8.1', 'Planification et maîtrise opérationnelles']], 'Procédures et enregistrements à jour'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.3', 'Détermination des exigences légales et autres exigences'], ['ISO 45001', 'ISO 45001:2018, § 9.1.2', 'Évaluation de la conformité']], 'Registre des exigences applicables'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST'], ['NF C 18-510', 'NF C 18-510', 'Opérations sur les ouvrages et installations électriques']], 'Fiches de consignation signées'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 22000', 'ISO 22000:2018, § 8.2', 'Programmes prérequis (PRP)'], ['ISO 45001', 'ISO 45001:2018, § 8.2', 'Préparation et réponse aux situations d’urgence']], "Comptes rendus d'exercices d'évacuation"],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 9.2', 'Audit interne'], ['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives']], "Grille d'audit terrain et plan d'actions"],
  [o(I5) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances'], ['ISO 45001', 'ISO 45001:2018, § 10.3', 'Amélioration continue']], 'Indicateurs issus du terrain'],
];
const SCENE_A = [0, 8.2, 17.8, 22.9, 31.2, I1 + 1.15, 49.6, 60.1, 68.4, 92.3, I2 + 1.15, 109.2, 125.3, 146.2, 155.4, I3 + 1.15, 181.3, 191.4, 209.5, 222.5, 237.3,
  I4 + 1.15, 255.1, 263.8, 277.4, 298.2, 313.2, I5 + 1.15, 338.5, 352.7, 363.4, 380.7, X0, X1, X2];
const IMPACT = [17.9, 137.4, X0 + 0.4];
const LEAK = [8.2, 22.9, I1 + 1.15, 68.4, I2 + 1.15, 125.3, 155.4, I3 + 1.15, 191.4, 209.5, 222.5, I4 + 1.15, 263.8, 277.4, 298.2, 313.2, I5 + 1.15, 352.7, 363.4, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, JC], [I2 + 1.15, FC], [I3 + 1.15, GOLD], [I4 + 1.15, GR], [I5 + 1.15, NV], [313.2, GR]];
const SLAM: [number, string, string][] = [[100.2, 'NON', RED], [147.4, 'PROBLÈME', RED], [156.6, 'ÉCART', GOLD], [257.5, 'CROISÉE', GR], [361.0, 'RÉELLEMENT', FC]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  {at: o(89.2), s: 'tampon', v: 0.45}, ...GRID.map(([, , , a]) => ({at: o(a + 1.0), s: 'tampon', v: 0.3})),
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
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MANAGEMENT QHSE</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 420, textAlign: 'center', fontWeight: 700, fontSize: 70, lineHeight: 1.08, color: NV}}>Conformité <i style={{color: JC}}>de&nbsp;jure</i> ou <i style={{color: FC}}>de&nbsp;facto</i>&nbsp;?</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 42, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}55`}}>Le papier ou le terrain&nbsp;?</div></div>
  <div style={{position: 'absolute', left: 60, top: 780, width: 460, height: 600, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${JC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
    <Img src={staticFile(src('dossier-conforme')[0])} style={{width: 340, height: 340, objectFit: 'contain'}} />
    <DmLabel d="j" fs={30} s={56} />
  </div>
  <div style={{position: 'absolute', left: 560, top: 780, width: 460, height: 600, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${FC}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 30, boxSizing: 'border-box'}}>
    <Img src={staticFile(src('photo-maintenance-sans-consignation')[0])} style={{position: 'absolute', left: 16, top: 16, width: 428, height: 440, objectFit: 'cover', borderRadius: 20}} />
    <DmLabel d="f" fs={30} s={56} />
  </div>
  <div style={{position: 'absolute', left: 540 - 60, top: 1020, width: 120, height: 120, borderRadius: 60, background: '#fff', border: `6px solid ${GOLD}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 76, color: GOLD, lineHeight: 1}}>≠</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>exigences · consignation · <span style={{color: GR}}>terrain</span> · audit · méthode</div>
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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 1], [o(I3), 2], [o(I4), 2], [o(307.0), 3], [o(I5), 3]];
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

export const ConformiteJureFactoEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SPaper /><SReality /><SNotions /><SQuestions />
    <SP1Hero /><SRequirements /><SFormal /><SDossier /><SQuestion />
    <SP2Hero /><SPaperToField /><SLoto /><SProblem /><SGap />
    <SP3Hero /><SResults /><SAgro /><SBtp /><SEvac /><SThree />
    <SP4Hero /><SCross /><SStep1 /><SStep2 /><SStep3 /><SAuditGrid />
    <SLesson /><SDemonstrate /><SFormula /><SPoll /><SThanks />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(17.8), o(22.6)], [o(137.3), o(145.0)], [o(217.9), o(221.6)]]} /><Glitch at={[o(137.4)]} />
    <Speed w={[[o(115.4), o(116.4), 540, 660]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-conformite-jure-facto-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
