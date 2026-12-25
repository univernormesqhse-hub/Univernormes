import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, Head, INK, Insigne, lerp, MUTE, NV, o, Obj, Persona, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS,
} from './kit';

/**
 * « Le service QHSE : rôle, missions et responsabilités » (voix de 4 min 40) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » et la mise en scène pédagogique en six séquences :
 * accroche (une chaîne de production qui tourne, les résultats portés par des fondations cachées : le service QHSE),
 * explication (le rôle fondamental, les quatre domaines autour de l'entreprise), schéma (le cycle d'intervention,
 * le tableau de pilotage, l'organigramme « qui fait quoi »), exigences (veille réglementaire, pyramide documentaire),
 * terrain (sensibilisation, inspections, puis l'usine aux trois anomalies), audit (grille des six preuves)
 * et méthode (l'intervention du service QHSE, étape par étape).
 * Une couleur et un insigne par domaine : qualité en bleu, hygiène en turquoise, santé-sécurité en orange, environnement en vert.
 * Les images réelles demandées (`livraisons/missions-service-qhse-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 42.4, I2 = 64.75, I3 = 101.0, I4 = 134.3, I5 = 176.15, I6 = 218.4, END = 279.5;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 280.4, X1 = 287.0, X2 = 294.0, X3 = 302.7;
const OUTRO_AT = o(X3);
export const MISSIONS_SERVICE_QHSE_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const BL = DOM.q.c, OR = DOM.s.c, EV = DOM.e.c, VIO = '#7A3EB1';
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Le rôle fondamental', '', 0], [o(I2), '02', 'Risques, veille, documents', '', 1], [o(I3), '03', 'Terrain, analyse, pilotage', '', 2],
  [o(I4), '04', 'Qui fait quoi ?', '', 3], [o(I5), '05', 'Cas pratique', '', 0], [o(I6), '06', "L'audit et l'essentiel", '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · LA PERFORMANCE'], [o(8.4), '', 'ACCROCHE · CE QUI SE CACHE DERRIÈRE'], [o(19.6), '', 'ACCROCHE · BIEN PLUS QUE DES EPI'], [o(32.7), '', 'ACCROCHE · LES QUESTIONS CLÉS'],
  [o(I1), '01', 'LE RÔLE FONDAMENTAL'], [o(I1 + 1.15), '01', 'EXPLICATION · LE RÔLE FONDAMENTAL'], [o(55.0), '01', "SCHÉMA · SES CHAMPS D'INTERVENTION"],
  [o(I2), '02', 'LES MISSIONS 1 À 3'], [o(I2 + 1.15), '02', 'EXPLICATION · LES RISQUES'], [o(82.5), '02', 'EXIGENCES · LA VEILLE RÉGLEMENTAIRE'], [o(91.3), '02', 'EXIGENCES · LES DOCUMENTS'],
  [o(I3), '03', 'LES MISSIONS 4 À 6'], [o(I3 + 1.15), '03', 'TERRAIN · AU-DELÀ DES DOCUMENTS'], [o(116.5), '03', 'MÉTHODE · ANALYSER ET CORRIGER'], [o(124.9), '03', 'SCHÉMA · LE PILOTAGE'],
  [o(I4), '04', 'QUI FAIT QUOI'], [o(I4 + 1.15), '04', 'EXPLICATION · TOUT REPOSE SUR LUI ?'], [o(146.5), '04', 'SCHÉMA · LES RESPONSABILITÉS'],
  [o(I5), '05', 'CAS PRATIQUE'], [o(I5 + 1.15), '05', "TERRAIN · L'USINE"], [o(193.5), '05', 'MÉTHODE · ÉTAPE PAR ÉTAPE'], [o(206.9), '05', 'LE POINT ESSENTIEL'],
  [o(I6), '06', "L'AUDIT ET L'ESSENTIEL"], [o(I6 + 1.15), '06', 'AUDIT · LES PREUVES'], [o(232.85), '06', 'LES ERREURS À ÉVITER'], [o(246.3), '06', 'À RETENIR'],
  [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, NV], [I2, GOLD], [I3, GR], [I4, NV], [I5, RED], [I6, GR], [X0, NV]];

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
const CheckPill: React.FC<{l: string; c?: string; fs?: number; bad?: boolean}> = ({l, c = GR, fs = 30, bad}) => <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', border: `3px solid ${bad ? RED : c}`, borderRadius: 30, padding: '8px 20px 8px 10px', boxShadow: SHADOW}}>
  <div style={{width: 40, height: 40, borderRadius: 20, background: bad ? RED : c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 26}}>{bad ? '✕' : '✓'}</div>
  <div style={{fontWeight: 700, fontSize: fs, color: INK, textDecoration: bad ? 'line-through' : undefined, textDecorationColor: RED}}>{l}</div>
</div>;
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{children}</div></Pop>;
/** ligne de liste : objet, libellé, coche (ou croix) */
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; bad?: boolean; x?: number; w?: number}> = ({at, y, n, l, c, num, h = 100, fs = 32, bad, x = 70, w = 940}) => <Slide at={at} x={x} y={y} dx={120}>
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, maxWidth: 66, maxHeight: 66, borderRadius: 40, background: c, color: '#fff', fontWeight: 700, fontSize: Math.min(34, h * 0.26), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={Math.min(h * 0.8, 130)} />
    <div style={{flex: 1, fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>
    <div style={{position: 'relative', width: 64, height: 64, flexShrink: 0}}>{bad ? <Cross at={at + 0.6} x={32} y={32} r={30} /> : <Check at={at + 0.6} x={32} y={32} r={30} c={c} />}</div>
  </div>
</Slide>;
/** puce : objet + libellé (+ badge) */
const Chip: React.FC<{at: number; x: number; y: number; n: string; l: string; c: string; w?: number; h?: number; badge?: React.ReactNode; fs?: number}> = ({at, x, y, n, l, c, w = 300, h = 104, badge, fs = 25}) => <Pop at={at} x={x} y={y}><div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box'}}>
  <Obj n={n} size={h * 0.76} /><div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.08}}>{l}</div>
  {badge && <div style={{position: 'absolute', right: -14, top: -18}}>{badge}</div>}
</div></Pop>;
/** jauge en demi-cercle (sans chiffres) */
const Gauge: React.FC<{v: number; c: string; s?: number}> = ({v, c, s = 200}) => {
  const a = Math.PI * (1 - cl(v));
  return <svg width={s} height={s * 0.62} viewBox="-100 -95 200 120">
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke="#E3E8F0" strokeWidth={18} strokeLinecap="round" />
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${Math.PI * 80 * cl(v)} 999`} />
    <line x1={0} y1={0} x2={Math.cos(a) * 66} y2={-Math.sin(a) * 66} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle r={10} fill={INK} />
  </svg>;
};
/** flèche montante qui se trace (résultats en hausse) */
const UpArrow: React.FC<{at: number; w?: number; h?: number; c?: string}> = ({at, w = 120, h = 80, c = GR}) => {
  const ts = useS();
  const k = prog(ts, at + 0.2, at + 0.9, easeInOut);
  const pts: [number, number][] = [[6, h - 8], [w * 0.38, h * 0.55], [w * 0.58, h * 0.7], [w - 14, 14]];
  const len = pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  return <svg width={w} height={h} style={{overflow: 'visible'}}>
    <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len * k} 999`} />
    {k > 0.95 && <polygon points={`${w - 2},2 ${w - 30},8 ${w - 8},30`} fill={c} />}
  </svg>;
};
/** indicateur des six missions */
const MIS_L = ['Risques', 'Veille', 'Documents', 'Terrain', 'Analyse', 'Pilotage'];
const Stepper6: React.FC<{cur: number; at: number}> = ({cur, at}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4);
  const X = (i: number) => 140 + i * 160;
  const fill = (cur - 2 + prog(ts, at, at + 0.8)) / 5;
  return <div style={{position: 'absolute', left: 0, top: 262, width: 1080, height: 112, opacity: k}}>
    <div style={{position: 'absolute', left: X(0), width: X(5) - X(0), top: 28, height: 8, borderRadius: 4, background: '#D6DDE8'}} />
    <div style={{position: 'absolute', left: X(0), width: (X(5) - X(0)) * cl(fill), top: 28, height: 8, borderRadius: 4, background: GR}} />
    {MIS_L.map((l, i) => { const done = i + 1 < cur, now = i + 1 === cur; const p = now ? 1 + 0.08 * Math.sin(ts * 5) : 1; return <div key={l} style={{position: 'absolute', left: X(i) - 70, top: 0, width: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: done || now ? GR : '#fff', border: `5px solid ${done || now ? GR : '#9FB3CC'}`, boxSizing: 'border-box', color: done || now ? '#fff' : MUTE, fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: now ? `0 0 20px ${GR}` : 'none'}}>{done ? '✓' : i + 1}</div>
      <div style={{marginTop: 4, fontWeight: 700, fontSize: 19, color: now ? GR : MUTE, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </div>;
};
const MissionTitle: React.FC<{at: number; n: number; l: string; fs?: number}> = ({at, n, l, fs = 44}) => <Slide at={at} x={0} y={398} center dx={0} dy={20}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>MISSION {n}</div><div style={{fontWeight: 700, fontSize: fs, color: NV, whiteSpace: 'nowrap'}}>{l}</div></div></Slide>;
const Italic: React.FC<{at: number; y: number; children: React.ReactNode; fs?: number; c?: string}> = ({at, y, children, fs = 30, c = NV}) => <Slide at={at} x={0} y={y} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: fs, color: c}}>{children}</div></Slide>;
/** carte large : grand objet à gauche, texte à droite */
const BigCard: React.FC<{at: number; x?: number; y: number; w?: number; h: number; c: string; n: string; s?: number; children: React.ReactNode; glow?: boolean; from?: number}> = ({at, x = 70, y, w = 940, h, c, n, s = 200, children, glow, from = 0.8}) => <Pop at={at} x={x} y={y} from={from}><div style={{width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: glow ? `0 0 30px ${c}44, ${SHADOW}` : SHADOW, borderTop: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px', boxSizing: 'border-box'}}>
  <Obj n={n} size={s} float={2} /><div style={{flex: 1}}>{children}</div>
</div></Pop>;
/** colonne : objet au-dessus, titre, mention */
const Col: React.FC<{at: number; x: number; y: number; w?: number; h?: number; c: string; n: string; k?: string; l: string; sub?: string; dim?: number; glow?: boolean; s?: number}> = ({at, x, y, w = 430, h = 470, c, n, k, l, sub, dim = 0, glow, s = 190}) => <Pop at={at} x={x} y={y} from={0.8}><div style={{width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: glow ? `0 0 30px ${c}44, ${SHADOW}` : SHADOW, borderTop: `10px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 18, boxSizing: 'border-box', opacity: 1 - 0.4 * dim}}>
  {k && <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: c, textAlign: 'center'}}>{k}</div>}
  <Obj n={n} size={s} gray={dim} />
  <div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.12}}>{l}</div>
  {sub && <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: MUTE, textAlign: 'center'}}>{sub}</div>}
</div></Pop>;

/* ═════════════ accroche ═════════════ */
const KPIS: [string, string, number][] = [['Production', 'chaine-production', 3.98], ['Rentabilité', 'argent', 5.23], ['Satisfaction des clients', 'pouce', 6.41]];
const SHook: React.FC = () => {
  const ts = useS();
  const BY = 1250;
  return <Sc a={0} b={8.4}>
    <Title at={0.15} y={262} kicker="EN ENTREPRISE" text="La performance" hl={{performance: GR}} fs={96} />
    {KPIS.map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={470}><div style={{position: 'relative'}}>
      <Tile n={n} l={l} w={300} h={330} fs={30} c={GR} />
      <div style={{position: 'absolute', right: 14, top: 12}}><UpArrow at={at} w={90} h={64} /></div>
    </div></Pop>)}
    <Pop at={0.4} x={50} y={BY - 360} from={0.8}><Obj n="machine-industrielle" size={340} /></Pop>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 0.3, 0.7)}}>
      <rect x={300} y={BY - 10} width={740} height={34} rx={17} fill="#5B6B82" />
      {Array.from({length: 12}, (_, k) => <circle key={k} cx={320 + k * 64} cy={BY + 7} r={11} fill="#C9D4E3" stroke="#3E4A5C" strokeWidth={3} transform={`rotate(${ts * 240} ${320 + k * 64} ${BY + 7})`} />)}
      <rect x={300} y={BY + 26} width={740} height={10} rx={5} fill="#3E4A5C" opacity={0.35} />
    </svg>
    {Array.from({length: 5}, (_, k) => { const ph = (ts * 0.22 + k / 5) % 1; const x = 330 + ph * 700; return <div key={k} style={{position: 'absolute', left: x, top: BY - 92, width: 110, height: 84, borderRadius: 8, background: 'linear-gradient(160deg, #D9A86C, #B9813F)', boxShadow: '0 8px 12px rgba(0,0,0,0.18)', opacity: prog(ts, 0.5, 0.9) * (1 - prog(ph, 0.86, 1)) * prog(ph, 0, 0.06)}}>
      <div style={{position: 'absolute', left: 46, top: 0, width: 18, height: 84, background: '#E9CF9E'}} />
    </div>; })}
  </Sc>;
};
const SFoundation: React.FC = () => {
  const ts = useS();
  const held = prog(ts, 13.1, 13.6);
  const wob = (1 - held) * Math.sin(ts * 5) * 3;
  const ghost = prog(ts, 11.2, 11.8) * (1 - prog(ts, 14.6, 15.2));
  const pil = (at: number) => prog(ts, at, at + 0.6, easeOut);
  const lift = prog(ts, 17.6, 18.0, easeOut);
  return <Sc a={8.4} b={19.6}>
    <Title at={8.6} y={262} kicker="POURTANT, DERRIÈRE CES RÉSULTATS" text="Une fonction essentielle" hl={{essentielle: GR}} fs={56} />
    <div style={{position: 'absolute', left: 0, top: -6 * lift, width: 1080, height: 1920, transform: `rotate(${wob * 0.4}deg) translateY(${(1 - held) * 10}px)`, transformOrigin: '540px 560px', opacity: prog(ts, 8.6, 9.0)}}>
      {KPIS.map(([l, n], i) => <div key={l} style={{position: 'absolute', left: 175 + i * 290 - 65, top: 410}}><Obj n={n} size={130} /></div>)}
      <div style={{position: 'absolute', left: 90, top: 538, width: 900, height: 34, borderRadius: 12, background: `linear-gradient(180deg, #2B4A80, ${NV})`, boxShadow: SHADOW}} />
    </div>
    {held < 1 && <QMark at={9.4} x={500} y={700} s={120} />}
    {ghost > 0 && [150, 630].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 590, width: 300, height: 540, borderRadius: 24, border: `5px dashed ${NV}55`, opacity: ghost}} />)}
    {([['Maîtriser les risques', 'bouclier', 13.13, 150, OR], ['Garantir la conformité', 'dossier-conforme', 14.55, 630, BL]] as [string, string, number, number, string][]).map(([l, n, at, x, c]) => { const k = pil(at); return k > 0 && <div key={l} style={{position: 'absolute', left: x, top: 590, width: 300, height: 540, transform: `scaleY(${k})`, transformOrigin: '50% 100%'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 24, background: 'linear-gradient(90deg, #E9EEF6, #FFFFFF 40%, #DCE3EE)', boxShadow: SHADOW, borderTop: `12px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 18, boxSizing: 'border-box'}}>
        <Obj n={n} size={170} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1, opacity: prog(ts, at + 0.4, at + 0.7)}}>{l}</div>
      </div>
    </div>; })}
    <Pop at={17.56} x={70} y={1150} from={0.6}><div style={{width: 940, height: 210, borderRadius: 26, background: `linear-gradient(180deg, #1A3D78, ${NV})`, boxShadow: `0 16px 40px ${NV}55`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      <div style={{fontWeight: 900, fontSize: 54, letterSpacing: 6, color: '#fff'}}>LE SERVICE QHSE</div>
      <div style={{display: 'flex', gap: 30}}>{DMS.map((d) => <Insigne key={d} d={d} s={78} />)}</div>
    </div></Pop>
  </Sc>;
};
const LIMITS: [string, string, number][] = [['Distribuer des EPI', 'carton-epi', 23.79], ['Rédiger des procédures', 'procedures', 26.34], ['Effectuer des inspections', 'fiche-inspection', 27.89]];
const SLimits: React.FC = () => {
  const ts = useS();
  const sh = prog(ts, 30.0, 30.5, easeInOut);
  return <Sc a={19.6} b={32.7}>
    <Title at={21.0} y={262} kicker="MAIS ATTENTION !" kc={RED} text="Il ne se limite pas à" hl={{limite: RED}} fs={58} />
    {LIMITS.map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={460}><div style={{transform: `scale(${1 - 0.1 * sh})`, transformOrigin: '50% 0', opacity: 1 - 0.3 * sh}}><Tile n={n} l={l} w={300} h={320} fs={29} c={MUTE} /></div></Pop>)}
    {sh > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[210, 540, 870].map((x, i) => <line key={x} x1={x} y1={760} x2={lerp(x, 540, sh)} y2={lerp(760, 850, sh)} stroke={GOLD} strokeWidth={8} strokeLinecap="round" opacity={0.9} strokeDasharray={i === 1 ? undefined : '16 12'} />)}
    </svg>}
    <BigCard at={30.4} y={880} h={400} c={GR} n="gouvernail" s={300} glow>
      <div style={{fontWeight: 700, fontSize: 30, letterSpacing: 4, color: GR}}>SON RÔLE</div>
      <div style={{fontWeight: 700, fontSize: 50, color: INK, lineHeight: 1.1, marginTop: 8}}>beaucoup plus <span style={{color: GR, fontStyle: 'italic'}}>stratégique</span></div>
    </BigCard>
  </Sc>;
};
const SQuestions: React.FC = () => <Sc a={32.7} b={I1 - 0.75}>
  <Title at={32.9} y={262} kicker="ALORS, CONCRÈTEMENT" text="Ce qu'il fait réellement" hl={{réellement: GR}} fs={58} />
  <PhotoCard n="photo-service-qhse" at={33.2} x={70} y={420} w={940} h={420} c={NV}><Tag at={33.5} c={NV}>LE SERVICE QHSE</Tag></PhotoCard>
  {([['Quelles missions\u00a0?', 'cible', 34.59], ['Quelles responsabilités\u00a0?', 'organigramme', 35.64]] as [string, string, number][]).map(([l, n, at], i) => <React.Fragment key={l}>
    <Pop at={at} x={70 + i * 485} y={880}><div style={{width: 455, height: 230, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderBottom: `9px solid ${GOLD}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box'}}>
      <Obj n={n} size={130} /><div style={{fontWeight: 700, fontSize: 34, color: INK, lineHeight: 1.1}}>{l}</div>
    </div></Pop>
    <QMark at={at + 0.3} x={70 + i * 485 + 380} y={840} s={90} ph={i * 2} />
  </React.Fragment>)}
  <PillAt at={40.5} y={1170} bg={GR} fs={34}>commençons par son rôle fondamental</PillAt>
</Sc>;

/* ═════════════ 01 — le rôle fondamental ═════════════ */
const ROLE: [Dm, number, number, number][] = [['q', 48.28, 250, 640], ['h', 49.34, 830, 640], ['s', 50.18, 250, 1160], ['e', 53.3, 830, 1160]];
const SRole: React.FC = () => {
  const ts = useS();
  const HX = 540, HY = 900;
  return <Sc a={I1 + 1.15} b={55.0}>
    <Title at={I1 + 1.3} y={262} kicker="LE SERVICE QHSE" text="Une fonction qui accompagne l'entreprise" hl={{accompagne: GR}} fs={50} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {ROLE.map(([d, at, x, y]) => { const k = prog(ts, at - 0.3, at + 0.2, easeInOut); const q = ((ts - at) * 0.6) % 1; return k > 0 && <g key={d}>
        <line x1={HX} y1={HY} x2={lerp(HX, x, k)} y2={lerp(HY, y, k)} stroke={DOM[d].c} strokeWidth={8} strokeLinecap="round" strokeDasharray="2 16" />
        {k >= 1 && <circle cx={lerp(HX, x, q)} cy={lerp(HY, y, q)} r={10} fill={DOM[d].c} />}
      </g>; })}
      {ts >= 46.3 && <circle cx={HX} cy={HY} r={195} fill="none" stroke={GR} strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={-ts * 40} opacity={prog(ts, 46.3, 46.8)} />}
    </svg>
    <Pop at={45.5} x={HX - 150} y={HY - 150}><div style={{width: 300, height: 300, borderRadius: 150, background: '#fff', border: `8px solid ${NV}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <Obj n="usine" size={170} /><div style={{fontWeight: 700, fontSize: 28, color: NV}}>l'entreprise</div>
    </div></Pop>
    <Pop at={46.3} x={HX - 130} y={HY - 232}><div style={{width: 260, textAlign: 'center', background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 3, padding: '6px 0', borderRadius: 14}}>SERVICE QHSE</div></Pop>
    {ROLE.map(([d, at, x, y]) => <Pop key={d} at={at} x={x - 150} y={y - 105}><div style={{width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
      <Insigne d={d} s={170} />
      <div style={{background: '#fff', border: `3px solid ${DOM[d].c}`, borderRadius: 18, padding: '6px 14px', fontWeight: 700, fontSize: 28, color: DOM[d].d, textAlign: 'center', lineHeight: 1.1, boxShadow: SHADOW}}>{DOM[d].t}</div>
    </div></Pop>)}
  </Sc>;
};
const FIELDS: [string, string, number, number, number][] = [['Identification des risques', 'loupe', 55.96, 540, 585], ['Mesures de prévention', 'bouclier', 57.94, 830, 880], ['Exigences réglementaires', 'livre-reglementation', 60.56, 540, 1175], ['Amélioration continue', 'courbe-hausse', 62.57, 250, 880]];
const SCycle: React.FC = () => {
  const ts = useS();
  const CX = 540, CY = 880, R = 295;
  const arc = (a0: number, a1: number, k: number, key: string) => { if (k <= 0) return null; const a = a0 + (a1 - a0) * k; const P = (t: number) => [CX + R * Math.cos(t), CY + R * Math.sin(t)]; const [x0, y0] = P(a0), [x1, y1] = P(a); const tip = P(a); const dir = a + Math.PI / 2; return <g key={key}><path d={`M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`} fill="none" stroke={GR} strokeWidth={10} strokeLinecap="round" />{k > 0.95 && <polygon points={`${tip[0] + Math.cos(dir) * 26},${tip[1] + Math.sin(dir) * 26} ${tip[0] + Math.cos(dir + 2.5) * 22},${tip[1] + Math.sin(dir + 2.5) * 22} ${tip[0] + Math.cos(dir - 2.5) * 22},${tip[1] + Math.sin(dir - 2.5) * 22}`} fill={GR} />}</g>; };
  const D = Math.PI / 180;
  const loop = ts >= 63.6 ? ((ts - 63.6) * 0.5) % 1 : -1;
  return <Sc a={55.0} b={I2 - 0.75}>
    <Title at={55.1} y={262} kicker="IL INTERVIENT DANS" text="Quatre champs d'action" hl={{champs: GR}} fs={56} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#E3E8F0" strokeWidth={10} opacity={prog(ts, 55.2, 55.6)} />
      {arc(-62 * D, -28 * D, prog(ts, 57.4, 57.94, easeInOut), 'a1')}
      {arc(28 * D, 62 * D, prog(ts, 60.0, 60.56, easeInOut), 'a2')}
      {arc(118 * D, 152 * D, prog(ts, 62.0, 62.57, easeInOut), 'a3')}
      {arc(208 * D, 242 * D, prog(ts, 63.0, 63.6, easeInOut), 'a4')}
      {loop >= 0 && <circle cx={CX + R * Math.cos(-Math.PI / 2 + loop * 2 * Math.PI)} cy={CY + R * Math.sin(-Math.PI / 2 + loop * 2 * Math.PI)} r={16} fill={GOLD} stroke="#fff" strokeWidth={4} />}
    </svg>
    <Pop at={55.4} x={CX - 120} y={CY - 120}><div style={{width: 240, height: 240, borderRadius: 120, background: '#fff', border: `7px solid ${GR}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Obj n="insigne-smi" size={130} /><div style={{fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GR}}>SERVICE QHSE</div></div></Pop>
    {FIELDS.map(([l, n, at, x, y], i) => <Pop key={l} at={at} x={x - 150} y={y - 78}><div style={{position: 'relative', width: 300, height: 156, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', boxSizing: 'border-box'}}>
      <Obj n={n} size={100} /><div style={{fontWeight: 700, fontSize: 26, color: INK, lineHeight: 1.08}}>{l}</div>
      <div style={{position: 'absolute', left: -16, top: -16, width: 40, height: 40, borderRadius: 20, background: GR, color: '#fff', fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
    </div></Pop>)}
  </Sc>;
};

/* ═════════════ 02 — les missions 1 à 3 : risques, veille, documents ═════════════ */
const RISKS: [string, string, number][] = [['Évaluation des risques professionnels', 'danger', 72.18], ['Analyse des accidents', 'trousse-secours', 74.82], ['Aspects environnementaux', 'dechets-industriels', 77.74], ['Risques liés aux processus', 'engrenages-imbriques', 80.25]];
const SRisks: React.FC = () => {
  const ts = useS();
  const ar = prog(ts, 67.6, 68.1, easeInOut);
  return <Sc a={I2 + 1.15} b={82.5}>
    <Stepper6 cur={1} at={I2 + 1.25} />
    <MissionTitle at={66.0} n={1} l="Les risques" />
    <Pop at={67.0} x={70} y={480}><div style={{width: 400, height: 170, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${NV}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px', boxSizing: 'border-box'}}><Obj n="loupe" size={120} /><div style={{fontWeight: 700, fontSize: 36, color: INK}}>Identifier</div></div></Pop>
    {ar > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={490} y1={565} x2={lerp(490, 580, ar)} y2={565} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />{ar > 0.95 && <polygon points="574,545 606,565 574,585" fill={GOLD} />}</svg>}
    <Pop at={68.13} x={610} y={480}><div style={{width: 400, height: 170, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 6, padding: '0 16px', boxSizing: 'border-box'}}><Gauge v={lerp(0.15, 0.78, prog(ts, 68.4, 69.4, easeInOut))} c={RED} s={150} /><div style={{fontWeight: 700, fontSize: 36, color: INK}}>Évaluer</div></div></Pop>
    <Italic at={70.5} y={690}>concrètement, il participe à</Italic>
    {RISKS.map(([l, n, at], i) => <Chip key={l} at={at} x={70 + (i % 2) * 485} y={760 + Math.floor(i / 2) * 235} n={n} l={l} c={NV} w={455} h={205} fs={30} badge={<div style={{width: 42, height: 42, borderRadius: 21, background: GR, color: '#fff', fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>} />)}
  </Sc>;
};
const BLIPS: [string, number, number][] = [['code-travail', 85.0, -40], ['livre-reglementation', 85.5, 75], ['normes-iso', 86.0, 190]];
const SWatch: React.FC = () => {
  const ts = useS();
  const CX = 540, CY = 720, R = 230;
  const sw = (ts - 83.0) * 140;
  return <Sc a={82.5} b={91.3}>
    <Stepper6 cur={2} at={82.6} />
    <MissionTitle at={82.9} n={2} l="La veille réglementaire" />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 83.0, 83.4)}}>
      <defs><radialGradient id="rdr"><stop offset="0" stopColor={GR} stopOpacity="0.10" /><stop offset="1" stopColor={GR} stopOpacity="0.02" /></radialGradient></defs>
      <circle cx={CX} cy={CY} r={R} fill="url(#rdr)" stroke={GR} strokeWidth={4} />
      {[0.33, 0.66].map((f) => <circle key={f} cx={CX} cy={CY} r={R * f} fill="none" stroke={GR} strokeWidth={2} opacity={0.4} />)}
      <path d={`M ${CX} ${CY} L ${CX + R * Math.cos(sw * Math.PI / 180)} ${CY + R * Math.sin(sw * Math.PI / 180)} A ${R} ${R} 0 0 0 ${CX + R * Math.cos((sw - 40) * Math.PI / 180)} ${CY + R * Math.sin((sw - 40) * Math.PI / 180)} Z`} fill={GR} opacity={0.22} />
      <line x1={CX} y1={CY} x2={CX + R * Math.cos(sw * Math.PI / 180)} y2={CY + R * Math.sin(sw * Math.PI / 180)} stroke={GR} strokeWidth={5} />
    </svg>
    <Pop at={83.4} x={CX - 115} y={CY - 115}><Obj n="veille-reglementaire" size={230} /></Pop>
    {BLIPS.map(([n, at, a]) => { const x = CX + (R + 10) * Math.cos(a * Math.PI / 180), y = CY + (R + 10) * Math.sin(a * Math.PI / 180); return <Pop key={n} at={at} x={x - 62} y={y - 62}><div style={{position: 'relative', width: 124, height: 124, borderRadius: 62, background: '#fff', border: `5px solid ${GOLD}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={92} /><div style={{position: 'absolute', right: -8, top: -8, width: 36, height: 36, borderRadius: 18, background: GOLD, color: '#fff', fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>!</div></div></Pop>; })}
    <PillAt at={85.66} y={985} bg="#fff" fg={NV} line={NV} fs={32}>les exigences réglementaires</PillAt>
    <Slide at={88.8} x={70} y={1090}><div style={{width: 940, height: 210, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', boxSizing: 'border-box'}}>
      <Obj n="dossier-conforme" size={160} />
      <div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: GR}}>IL ACCOMPAGNE L'ENTREPRISE</div><div style={{fontWeight: 700, fontSize: 38, color: INK, lineHeight: 1.1}}>Évaluation de sa conformité</div></div>
      <div style={{position: 'relative', width: 80, height: 80}}><Check at={90.1} x={40} y={40} r={36} /></div>
    </div></Slide>
  </Sc>;
};
const DOCS: [string, string, number, number, number, string][] = [['Politiques', 'politique-qhse', 94.03, 480, 690, GR], ['Procédures', 'procedures', 95.2, 700, 900, NV], ['Instructions de travail', 'instruction-travail', 96.19, 910, 1110, BL]];
const SDocs: React.FC = () => {
  const ts = useS();
  const AX = 540, AY = 470, HB = 1110, WB = 460;
  const hw = (y: number) => WB * (y - AY) / (HB - AY);
  return <Sc a={91.3} b={I3 - 0.75}>
    <Stepper6 cur={3} at={91.4} />
    <MissionTitle at={91.7} n={3} l="Les documents du système" fs={40} />
    {DOCS.map(([l, n, at, y0, y1, c], i) => { const k = prog(ts, at - 0.1, at + 0.35, easeOut); if (k <= 0) return null; const pts = i === 0 ? `${AX},${y0} ${AX + hw(y1)},${y1} ${AX - hw(y1)},${y1}` : `${AX - hw(y0)},${y0} ${AX + hw(y0)},${y0} ${AX + hw(y1)},${y1} ${AX - hw(y1)},${y1}`; return <div key={l} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: k, transform: `translateY(${(1 - k) * -40}px)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><polygon points={pts} fill={c} stroke="#fff" strokeWidth={6} style={{filter: 'drop-shadow(0 10px 16px rgba(14,42,92,0.18))'}} /></svg>
      <div style={{position: 'absolute', left: AX - hw(y1) + 20, width: 2 * hw(y1) - 40, top: i === 0 ? y0 + 100 : y0, height: i === 0 ? y1 - y0 - 100 : y1 - y0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
        {i > 0 && <Obj n={n} size={120} />}<div style={{fontWeight: 700, fontSize: i === 0 ? 30 : 38, color: '#fff', textAlign: 'center', lineHeight: 1.05}}>{l}</div>
      </div>
    </div>; })}
    <Pop at={94.3} x={720} y={430}><Obj n="politique-qhse" size={200} float={2} /></Pop>
    <Pop at={98.69} x={70} y={1160}><div style={{width: 940, height: 150, borderRadius: 26, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', boxSizing: 'border-box'}}>
      <div style={{transform: `rotate(${ts * 40}deg)`}}><Obj n="engrenage" size={110} /></div>
      <div style={{fontWeight: 700, fontSize: 34, color: INK, lineHeight: 1.1}}>nécessaires au bon fonctionnement du <span style={{color: GR}}>système QHSE</span></div>
    </div></Pop>
  </Sc>;
};

/* ═════════════ 03 — les missions 4 à 6 : terrain, analyse, pilotage ═════════════ */
const FIELD: [string, string, number][] = [['SENSIBILISATION', 'photo-causerie-qhse', 110.45], ['FORMATION', 'photo-formation', 112.24], ['INSPECTIONS DE TERRAIN', 'photo-inspection-qhse', 113.57], ['AUDITS INTERNES', 'scene-audit', 115.04]];
const SBeyond: React.FC = () => {
  const ts = useS();
  return <Sc a={I3 + 1.15} b={116.5}>
    <Stepper6 cur={4} at={I3 + 1.25} />
    <MissionTitle at={102.4} n={4} l="Agir sur le terrain" />
    <Pop at={102.6} x={70} y={470}><div style={{width: 400, height: 190, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${MUTE}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxSizing: 'border-box', opacity: 1 - 0.35 * prog(ts, 105.2, 105.7)}}><Obj n="classeurs" size={130} /><div><div style={{fontWeight: 700, fontSize: 34, color: INK}}>Les documents</div><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: RED, opacity: prog(ts, 104.3, 104.7)}}>pas uniquement</div></div></div></Pop>
    <Pop at={105.4} x={495} y={525}><div style={{width: 90, height: 90, borderRadius: 45, background: GOLD, color: '#fff', fontWeight: 900, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>+</div></Pop>
    <Pop at={107.2} x={610} y={470}><div style={{width: 400, height: 190, borderRadius: 26, background: '#fff', boxShadow: `0 0 26px ${GR}44, ${SHADOW}`, borderTop: `9px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxSizing: 'border-box'}}><Obj n="casque-epi" size={130} /><div style={{fontWeight: 700, fontSize: 34, color: INK}}>Le terrain</div></div></Pop>
    {FIELD.map(([l, n, at], i) => <PhotoCard key={l} n={n} at={at} x={70 + (i % 2) * 485} y={710 + Math.floor(i / 2) * 340} w={455} h={320} c={GR}><Tag at={at + 0.3} c={GR}>{l}</Tag></PhotoCard>)}
  </Sc>;
};
const INPUTS: [string, string, number][] = [['Accidents', 'trousse-secours', 118.68], ['Incidents', 'registre-incidents', 119.99], ['Non-conformités', 'tampon-nc', 120.59]];
const SAnalyse: React.FC = () => {
  const ts = useS();
  const NX = 540, NY = 1040;
  return <Sc a={116.5} b={124.9}>
    <Stepper6 cur={5} at={116.6} />
    <MissionTitle at={116.9} n={5} l="Analyser et corriger" />
    <PhotoCard n="scene-analyse" at={117.2} x={70} y={470} w={940} h={300} c={VIO}><Tag at={117.5} c={VIO}>ANALYSER</Tag></PhotoCard>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {INPUTS.map(([l, , at], i) => { const k = prog(ts, at + 0.2, at + 0.6, easeInOut); const y = 880 + i * 150; return k > 0 && <line key={l} x1={350} y1={y} x2={lerp(350, NX - 80, k)} y2={lerp(y, NY, k)} stroke={VIO} strokeWidth={7} strokeLinecap="round" />; })}
      {(() => { const k = prog(ts, 121.8, 122.3, easeInOut); return k > 0 && <line x1={NX + 80} y1={NY} x2={lerp(NX + 80, 690, k)} y2={NY} stroke={GR} strokeWidth={9} strokeLinecap="round" />; })()}
    </svg>
    {INPUTS.map(([l, n, at], i) => <Chip key={l} at={at} x={40} y={820 + i * 150} n={n} l={l} c={VIO} w={310} h={120} fs={28} />)}
    <Pop at={121.0} x={NX - 80} y={NY - 80}><div style={{width: 160, height: 160, borderRadius: 80, background: '#fff', border: `7px solid ${VIO}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n="loupe" size={110} /></div></Pop>
    <Pop at={122.28} x={690} y={NY - 150}><div style={{position: 'relative', width: 340, height: 300, borderRadius: 28, background: '#fff', boxShadow: `0 0 26px ${GR}44, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 14, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 22, letterSpacing: 3, color: GR}}>SUIVI DES</div>
      <Obj n="cle" size={120} />
      <div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.05}}>actions correctives</div>
      <Check at={123.9} x={310} y={30} r={30} />
    </div></Pop>
  </Sc>;
};
const SPilot: React.FC = () => {
  const ts = useS();
  const kb = (i: number) => prog(ts, 128.0 + i * 0.12, 128.8 + i * 0.12, easeOut);
  const line = prog(ts, 128.4, 129.6, easeInOut);
  const donut = prog(ts, 128.6, 129.8, easeInOut);
  return <Sc a={124.9} b={I4 - 0.75}>
    <Stepper6 cur={6} at={125.0} />
    <MissionTitle at={125.3} n={6} l="Piloter la performance" />
    <Pop at={127.6} x={70} y={470} from={0.85}><div style={{position: 'relative', width: 940, height: 400, borderRadius: 30, background: 'linear-gradient(160deg, #13284F, #0B1A36)', boxShadow: SHADOW, border: '8px solid #fff', boxSizing: 'border-box', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 24, top: 18, background: GR, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 3, padding: '4px 14px', borderRadius: 10}}>INDICATEURS QHSE</div>
      <svg width={924} height={384} style={{position: 'absolute', left: 0, top: 0}}>
        {[0.55, 0.72, 0.48, 0.86, 0.66].map((v, i) => <rect key={i} x={40 + i * 52} y={330 - 220 * v * kb(i)} width={36} height={220 * v * kb(i)} rx={6} fill={[BL, '#0FA3B1', OR, EV, GOLD][i]} />)}
        {(() => { const pts: [number, number][] = [[340, 300], [400, 260], [460, 280], [520, 210], [580, 190], [640, 130]]; const n = Math.max(2, Math.ceil(line * pts.length)); return <polyline points={pts.slice(0, n).map((p) => p.join(',')).join(' ')} fill="none" stroke="#9BE3C4" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={line > 0 ? 1 : 0} />; })()}
        <circle cx={790} cy={220} r={80} fill="none" stroke="#2A3E63" strokeWidth={28} />
        <circle cx={790} cy={220} r={80} fill="none" stroke={EV} strokeWidth={28} strokeDasharray={`${2 * Math.PI * 80 * 0.7 * donut} 999`} transform="rotate(-90 790 220)" />
      </svg>
    </div></Pop>
    <Chip at={130.81} x={70} y={910} n="rapports" l="Rapports périodiques" c={NV} w={455} h={150} fs={30} />
    <Chip at={132.07} x={555} y={910} n="tableau-bord" l="Bilans présentés à la direction" c={NV} w={455} h={150} fs={28} />
    <PhotoCard n="photo-revue-direction" at={132.4} x={70} y={1090} w={940} h={270} c={NV}><Tag at={132.7} c={NV}>LA DIRECTION</Tag></PhotoCard>
  </Sc>;
};

/* ═════════════ 04 — qui fait quoi ═════════════ */
const LOAD = ['Risques', 'Veille', 'Documents', 'Terrain', 'Analyse', 'Pilotage'];
const SBurden: React.FC = () => {
  const ts = useS();
  const sc = prog(ts, 145.71, 146.3, easeOut);
  const wob = Math.sin(ts * 3.2) * (2 + 4 * prog(ts, 140.0, 142.5));
  return <Sc a={I4 + 1.15} b={146.5}>
    <Title at={135.6} y={262} kicker="UNE QUESTION IMPORTANTE" text="Tout repose sur le responsable QHSE ?" hl={{responsable: GOLD}} fs={52} />
    <Persona n="responsable-deborde" at={137.0} x={320} y={1380} h={930} c={GOLD} />
    <div style={{position: 'absolute', left: 620, top: 0, width: 360, height: 1920, transform: `rotate(${wob * (1 - sc)}deg)`, transformOrigin: '180px 1330px'}}>
      {LOAD.map((l, k) => { const at = 139.2 + k * 0.28; if (ts < at) return null; const f = prog(ts, at, at + 0.3, easeOut); const y = 1250 - k * 92; const dx = (k % 2 ? 1 : -1) * 500 * sc, dy = -300 * sc + k * 40 * sc; return <div key={l} style={{position: 'absolute', left: 20 + (k % 3) * 8 + dx, top: lerp(y - 500, y, f) + dy, width: 320, height: 80, borderRadius: 18, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${[NV, BL, GR, OR, VIO, GOLD][k]}`, display: 'flex', alignItems: 'center', padding: '0 18px', boxSizing: 'border-box', fontWeight: 700, fontSize: 32, color: INK, opacity: f * (1 - sc), transform: `rotate(${(k % 2 ? 1 : -1) * 2 + sc * 30 * (k % 2 ? 1 : -1)}deg)`}}>{l}</div>; })}
    </div>
    <QMark at={141.0} x={860} y={580} s={110} />
    {ts >= 145.71 && <div style={{position: 'absolute', left: 600, top: 760}}><Cross at={145.8} x={190} y={190} r={150} /></div>}
  </Sc>;
};
const ACTORS: [string, string, string, number, [string, number][]][] = [
  ['La direction', 'directeur', NV, 146.96, [['définit les orientations', 148.17], ['démontre son engagement', 150.28], ['met à disposition les ressources', 151.44]]],
  ['Les responsables opérationnels', 'chef-equipe', BL, 154.16, [["veillent à l'application des exigences", 155.37]]],
  ['Les travailleurs', 'travailleuse', OR, 159.84, [['respectent les consignes', 160.48], ['utilisent correctement les équipements', 162.44], ['signalent les situations dangereuses', 164.49]]],
  ['Le service QHSE', 'responsable', GR, 167.45, [['coordonne', 170.06], ['conseille', 171.14], ['accompagne', 171.92], ["évalue l'efficacité", 172.85]]],
];
const SShared: React.FC = () => {
  const ts = useS();
  return <Sc a={146.5} b={I5 - 0.75}>
    <Title at={146.6} y={262} kicker="UNE RESPONSABILITÉ PARTAGÉE" text="Qui fait quoi ?" hl={{quoi: GR}} fs={60} />
    {ACTORS.map(([l, n, c, at, verbs], i) => { const on = i === 3 && ts >= 167.45; return <Slide key={l} at={at} x={50} y={420 + i * 242} dx={140}><div style={{width: 980, height: 226, borderRadius: 28, background: '#fff', boxShadow: on ? `0 0 30px ${c}55, ${SHADOW}` : SHADOW, borderLeft: `12px solid ${c}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px', boxSizing: 'border-box'}}>
      <Head n={n} d={160} ring={c} />
      <div style={{flex: 1}}>
        <div style={{fontWeight: 700, fontSize: 34, color: c, lineHeight: 1.05, marginBottom: 10}}>{l}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>{verbs.map(([v, vt]) => <PopI key={v} at={vt}><div style={{display: 'inline-flex', alignItems: 'center', gap: 8, background: `${c}14`, border: `2px solid ${c}`, borderRadius: 16, padding: '4px 12px', fontWeight: 700, fontSize: 24, color: INK, whiteSpace: 'nowrap'}}><span style={{color: c}}>✓</span>{v}</div></PopI>)}</div>
      </div>
    </div></Slide>; })}
  </Sc>;
};

/* ═════════════ 05 — cas pratique : l'usine ═════════════ */
const ANOM: [string, string, number][] = [['Produits chimiques mal stockés', 'photo-produits-mal-stockes', 182.64], ['Équipements de protection non portés', 'photo-travailleur-sans-epi', 186.21], ['Déchets abandonnés en zone non autorisée', 'photo-dechets-abandonnes', 189.74]];
const SCase: React.FC = () => <Sc a={I5 + 1.15} b={193.5}>
  <Ribbon at={I5 + 1.25} y={262} c={NV}>CAS PRATIQUE</Ribbon>
  <Italic at={179.1} y={360} fs={28}>dans une usine, le service QHSE constate</Italic>
  {ANOM.map(([l, n, at], i) => <PhotoCard key={l} n={n} at={at} x={70} y={420 + i * 320} w={940} h={300} c={RED}>
    <Tag at={at + 0.3} c={RED}>{l}</Tag>
    <Cross at={at + 0.9} x={880} y={240} r={36} />
  </PhotoCard>)}
</Sc>;
const STEPS: [string, string, number][] = [['Évaluer les risques', 'jauge', 195.08], ['Alerter les responsables concernés', 'megaphone', 196.81], ['Proposer des mesures correctives', 'clipboard', 199.18], ['Suivre leur application', 'calendrier', 200.73]];
const SSteps: React.FC = () => {
  const ts = useS();
  const [ps] = src('photo-stockage-corrige');
  const k5 = prog(ts, 203.5, 204.1, easeOut);
  return <Sc a={193.5} b={206.9}>
    <Title at={193.6} y={262} kicker="SON INTERVENTION" text="Étape par étape" hl={{étape: GR}} fs={60} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={113} y1={480} x2={113} y2={lerp(480, 1100, prog(ts, 195.0, 203.6))} stroke={GR} strokeWidth={6} strokeDasharray="10 10" opacity={0.6} /></svg>
    {STEPS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={420 + i * 150} n={n} l={l} c={GR} num={`${i + 1}`} h={130} fs={32} />)}
    <Slide at={203.5} x={70} y={1020}><div style={{position: 'relative', width: 940, height: 340, borderRadius: 26, background: '#fff', boxShadow: `0 0 26px ${GR}44, ${SHADOW}`, borderLeft: `9px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box'}}>
      <div style={{width: 65, height: 65, borderRadius: 33, background: GR, color: '#fff', fontWeight: 700, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>5</div>
      <div style={{width: 420, height: 280, borderRadius: 18, overflow: 'hidden', flexShrink: 0, borderBottom: `6px solid ${GR}`}}><Img src={staticFile(ps)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.05 * k5})`, filter: k5 < 1 ? `blur(${(1 - k5) * 10}px)` : undefined}} /></div>
      <div style={{flex: 1, fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.12}}>Vérifier que les anomalies ont été corrigées</div>
      <Check at={205.7} x={900} y={40} r={32} />
    </div></Slide>
  </Sc>;
};
const SEssential: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 215.4, 216.1, easeInOut);
  return <Sc a={206.9} b={I6 - 0.75}>
    <Title at={207.0} y={262} kicker="UN POINT ESSENTIEL" kc={GOLD} text="Ne pas seulement constater" hl={{constater: RED}} fs={56} />
    <Pop at={209.65} x={540 - 130} y={440}><div style={{transform: `rotate(${Math.sin(ts * 2) * 6}deg)`}}><Obj n="cle" size={260} glow={`${GOLD}88`} /></div></Pop>
    <Col at={213.6} x={70} y={740} h={540} c={MUTE} n="loupe" k="PAS SEULEMENT" l="Constater les problèmes" dim={prog(ts, 216.2, 216.8)} />
    {ts >= 214.6 && <Cross at={214.6} x={445} y={780} r={36} />}
    {k > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={505} y1={1010} x2={lerp(505, 575, k)} y2={1010} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />{k > 0.95 && <polygon points="568,990 600,1010 568,1030" fill={GOLD} />}</svg>}
    <Col at={216.2} x={600} y={740} w={410} h={540} c={GR} n="bouclier" k="CONTRIBUER À" l="Prévenir leur répétition" glow />
    {ts >= 217.6 && <Check at={217.6} x={975} y={780} r={36} />}
  </Sc>;
};

/* ═════════════ 06 — l'audit, les erreurs, l'essentiel ═════════════ */
const PROOFS: [string, string, number][] = [['Évaluations des risques', 'jauge', 222.81], ["Rapports d'inspection", 'fiche-inspection', 224.6], ['Supports de formation', 'diplome', 226.06], ["Registres d'incidents", 'registre-incidents', 227.74],
  ['Indicateurs', 'tableau-bord', 229.52], ['Preuves de suivi des actions correctives', 'clipboard', 230.34]];
const SProofs: React.FC = () => {
  const ts = useS();
  const Y0 = 410, RH = 122;
  const cur = PROOFS.reduce((a, [, , at], i) => (ts >= at ? i : a), -1);
  const mv = cur > 0 ? prog(ts, PROOFS[cur][2], PROOFS[cur][2] + 0.35, easeInOut) : 1;
  const ly = cur < 0 ? Y0 + 56 : lerp(Y0 + 56 + Math.max(0, cur - 1) * RH, Y0 + 56 + cur * RH, mv);
  return <Sc a={I6 + 1.15} b={232.85}>
    <Title at={I6 + 1.25} y={262} kicker="LORS D'UN AUDIT" text="Les preuves à rechercher" hl={{preuves: GR}} fs={54} />
    <div style={{position: 'absolute', left: 50, top: Y0, width: 980, height: 56, borderRadius: '18px 18px 0 0', background: NV, display: 'flex', alignItems: 'center', opacity: prog(ts, 220.4, 220.8)}}>
      <div style={{flex: 1, paddingLeft: 110, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>PREUVE À RECHERCHER</div>
      <div style={{width: 190, textAlign: 'center', color: '#9BE3C4', fontWeight: 700, fontSize: 24, letterSpacing: 2}}>EXAMINÉE</div>
    </div>
    {PROOFS.map(([l, n, at], r) => { const k = prog(ts, at - 0.1, at + 0.3, easeOut); return <div key={l} style={{position: 'absolute', left: 50, top: Y0 + 56 + r * RH, width: 980, height: RH, background: r % 2 ? '#F6F8FC' : '#fff', borderBottom: '2px solid #E3E8F0', opacity: k, transform: `translateX(${(1 - k) * 60}px)`, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 18, boxSizing: 'border-box', boxShadow: r === PROOFS.length - 1 ? SHADOW : undefined}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: GR, color: '#fff', fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r + 1}</div>
      <Obj n={n} size={92} />
      <div style={{flex: 1, fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.05}}>{l}</div>
      <div style={{position: 'relative', width: 190, height: RH, flexShrink: 0}}>{ts >= at + 0.45 && <div style={{position: 'absolute', left: 30, top: 34, transform: `rotate(-6deg) scale(${lerp(1.8, 1, prog(ts, at + 0.45, at + 0.65))})`, opacity: prog(ts, at + 0.45, at + 0.6), border: `5px double ${GR}`, borderRadius: 10, padding: '2px 12px', color: GR, fontWeight: 700, fontSize: 26, letterSpacing: 2, background: 'rgba(255,255,255,0.9)'}}>VU ✓</div>}</div>
    </div>; })}
    {cur >= 0 && <div style={{position: 'absolute', left: 860, top: ly - 16, transform: `rotate(${Math.sin(ts * 3) * 8}deg)`, zIndex: 6, opacity: 1 - prog(ts, 232.1, 232.5)}}><Obj n="loupe" size={120} /></div>}
  </Sc>;
};
const ERRORS: [string, string, number][] = [['Considérer le QHSE comme une responsabilité individuelle', 'responsable-deborde', 235.51], ['Privilégier les documents au détriment du terrain', 'classeurs', 240.31], ['Clôturer les actions sans vérifier leur efficacité', 'tampon-nc', 242.87]];
const SErrors: React.FC = () => <Sc a={232.85} b={246.3}>
  <Title at={233.0} y={262} kicker="À ÉVITER" kc={RED} text="Trois erreurs majeures" hl={{erreurs: RED}} fs={58} />
  {ERRORS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={440 + i * 265} n={n} l={l} c={RED} num={`${i + 1}`} bad h={235} fs={36} />)}
</Sc>;
const PILLARS: [string, string, number, string][] = [['La compétence de ses acteurs', 'diplome', 255.67, BL], ["L'engagement de la direction", 'directeur', 258.17, NV], ["L'implication de tous les services", 'equipe', 259.89, GR]];
const SRetain: React.FC = () => <Sc a={246.3} b={262.1}>
  <Ribbon at={246.4} y={262} c={NV}>À RETENIR</Ribbon>
  <BigCard at={249.5} y={390} h={300} c={GR} n="gouvernail" s={230}>
    <div style={{fontWeight: 700, fontSize: 32, color: MUTE}}>un véritable outil de</div>
    <div style={{fontWeight: 700, fontSize: 50, color: INK, lineHeight: 1.1}}><span style={{color: GR}}>maîtrise</span> et de <span style={{color: GR}}>pilotage</span></div>
  </BigCard>
  <Italic at={254.4} y={730}>son efficacité dépend de</Italic>
  {PILLARS.map(([l, n, at, c], i) => <Pop key={l} at={at} x={60 + i * 330} y={800}><Tile n={n} l={l} w={300} h={470} fs={31} c={c} /></Pop>)}
</Sc>;
const FINAL: [string, string, number][] = [['Prévention des risques', 'bouclier', 274.92], ['Conformité', 'dossier-conforme', 277.0], ['Amélioration continue', 'courbe-hausse', 277.86]];
const SFinal: React.FC = () => {
  const ts = useS();
  return <Sc a={262.1} b={END - 0.05}>
    <Title at={262.2} y={262} kicker="UN SYSTÈME QHSE PERFORMANT" text="L'affaire de chaque acteur" hl={{chaque: GR}} fs={54} />
    <Col at={263.8} x={70} y={420} h={600} c={RED} n="responsable-deborde" k="CE N'EST PAS" l="Le responsable QHSE fait tout" s={370} dim={prog(ts, 269.9, 270.5)} />
    {ts >= 268.4 && <Cross at={268.4} x={455} y={470} r={36} />}
    <Col at={269.9} x={580} y={420} h={600} c={GR} n="equipe" k="C'EST" l="Chaque acteur connaît ses responsabilités" s={280} glow />
    {ts >= 272.1 && <Check at={272.1} x={975} y={470} r={36} />}
    {FINAL.map(([l, n, at], i) => <Chip key={l} at={at} x={50 + i * 335} y={1040} n={n} l={l} c={GR} w={315} h={160} fs={28} />)}
  </Sc>;
};

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="RESPONSABILITÉS NON DÉFINIES" clause="ISO 45001:2018 · § 5.3" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment les rôles et responsabilités QHSE sont définis et communiqués à chaque niveau." clause="ISO 9001, ISO 14001 et ISO 45001 · § 5.3" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Qui met à disposition les ressources nécessaires au système QHSE ?" opts={[['A', 'Le service QHSE', GR], ['B', 'La direction', NV], ['C', 'Les travailleurs', OR]]} ok="B" refl="la direction fixe les orientations et donne les ressources" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Rôle', at: o(I1)}, {n: '2', s: 'Missions', at: o(I2)}, {n: '3', s: 'Terrain', at: o(I3)},
  {n: '4', s: 'Acteurs', at: o(I4)}, {n: '5', s: 'Cas pratique', at: o(I5)}, {n: '★', s: 'Audit', at: o(I6)},
];
const RRA = "Rôles, responsabilités et autorités au sein de l'organisme";
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 5.3', RRA], ['ISO 45001', 'ISO 45001:2018, § 5.3', RRA]], 'Fiche de fonction du service QHSE'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 6.1', 'Actions à mettre en œuvre face aux risques et opportunités'], ['ISO 14001', 'ISO 14001:2015, § 6.1.2', 'Aspects environnementaux']], 'Cartographie des risques et des aspects'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2', 'Identification des dangers et évaluation des risques et des opportunités'], ['ISO 14001', 'ISO 14001:2015, § 9.1.2', 'Évaluation de la conformité']], 'Évaluations des risques et veille à jour'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 7.3', 'Sensibilisation'], ['ISO 45001', 'ISO 45001:2018, § 10.2', 'Événements indésirables, non-conformités et actions correctives']], 'Supports de formation et suivi des actions'],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 5.1', 'Leadership et engagement'], ['ISO 45001', 'ISO 45001:2018, § 5.4', 'Consultation et participation des travailleurs']], 'Responsabilités définies et communiquées'],
  [o(I5) + 1.2, o(I6) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST'], ['ISO 14001', 'ISO 14001:2015, § 8.1', 'Planification et maîtrise opérationnelles']], "Rapport d'inspection et actions vérifiées"],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['ISO 9001', 'ISO 9001:2015, § 9.2', 'Audit interne'], ['ISO 9001', 'ISO 9001:2015, § 10.2', 'Non-conformité et action corrective']], "Preuves d'efficacité des actions"],
];
const SCENE_A = [0, 8.4, 19.6, 32.7, I1 + 1.15, 55.0, I2 + 1.15, 82.5, 91.3, I3 + 1.15, 116.5, 124.9, I4 + 1.15, 146.5, I5 + 1.15, 193.5, 206.9, I6 + 1.15, 232.85, 246.3, 262.1, X0, X1, X2];
const IMPACT = [17.56, 145.71, X0 + 0.4];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 1.15, NV], [55.0, GR], [I2 + 1.15, GOLD], [91.3, NV], [I3 + 1.15, GR], [124.9, NV], [146.5, GR], [I5 + 1.15, RED], [193.5, GR], [I6 + 1.15, GR]];
const SLAM: [number, string, string][] = [[20.1, 'ATTENTION', RED], [31.47, 'STRATÉGIQUE', GR], [145.71, 'NON', RED], [209.65, 'ESSENTIEL', GOLD], [252.06, 'PILOTAGE', NV]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...LOAD.map((_, k) => ({at: o(139.2 + k * 0.28), s: 'sfx/thud', v: 0.22})), ...ANOM.map(([, , a]) => ({at: o(a + 0.9), s: 'tampon', v: 0.3})),
  ...PROOFS.map(([, , a]) => ({at: o(a + 0.45), s: 'tampon', v: 0.3})),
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
  <div style={{position: 'absolute', left: 40, right: 40, top: 415, textAlign: 'center', fontWeight: 900, fontSize: 116, lineHeight: 1, color: NV}}>Le service QHSE</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 570, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}55`}}>Rôle, missions et responsabilités</div></div>
  <div style={{position: 'absolute', left: 540 - 300, top: 690, width: 600, height: 650, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)'}}><Img src={staticFile(src('responsable')[0])} style={{height: 650, filter: 'drop-shadow(0 20px 26px rgba(20,25,40,0.25))'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1350, display: 'flex', justifyContent: 'center', gap: 34}}>
    {DMS.map((d) => <div key={d} style={{width: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={116} /><div style={{fontWeight: 700, fontSize: 26, color: DOM[d].d, textAlign: 'center'}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>risques · veille · terrain · <span style={{color: GOLD}}>pilotage</span> · qui fait quoi</div>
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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 0], [o(I3), 1], [o(116.5), 2], [o(I4), 0], [o(I5), 1], [o(193.5), 3], [o(I6), 2], [o(246.3), 3]];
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

export const MissionsServiceQhseEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SFoundation /><SLimits /><SQuestions />
    <SRole /><SCycle />
    <SRisks /><SWatch /><SDocs />
    <SBeyond /><SAnalyse /><SPilot />
    <SBurden /><SShared />
    <SCase /><SSteps /><SEssential />
    <SProofs /><SErrors /><SRetain /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(182.5), o(193.4)]]} /><Glitch at={[o(20.1), o(145.71)]} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-missions-service-qhse-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
