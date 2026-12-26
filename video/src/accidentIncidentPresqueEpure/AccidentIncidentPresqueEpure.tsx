import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, random, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, Dm, DMS, GOLD, GR, INK, Insigne, lerp, MUTE, NV, o, Obj, PhotoCard, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS,
} from './kit';
import {C3, Chariot3D, CHARIOT_PARTS} from './Chariot3D';

/**
 * « Accident du travail, incident et presque accident » (voix de 2 min 43) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré », la mise en scène pédagogique en six séquences et une séquence 3D (règle 8) :
 * accroche (trois événements sur la ligne du temps d'une journée de travail), explication (chaque événement défini),
 * schéma (conséquences de l'incident, iceberg, chariot élévateur en 3D monté pièce par pièce puis éclaté),
 * exigences (définition réglementaire, rôle du service QHSE), terrain (glissade sur sol mouillé, fuite d'huile, charge qui tombe
 * d'un chariot élévateur à côté d'un opérateur), audit (le constat du presque accident) et méthode (signaler, enregistrer, analyser).
 * Une couleur et un insigne par événement : accident en rouge, incident en orange, presque accident en bleu.
 * Aucune image générée : toutes les illustrations viennent du stock (`kit.tsx`).
 */
const I1 = 22.95, I2 = 50.75, I3 = 80.35, I4 = 112.45, I5 = 133.45, I6 = 144.3, END = 163.25;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 164.2, X1 = 170.8, X2 = 177.8, X3 = 186.5;
const OUTRO_AT = o(X3);
export const ACCIDENT_INCIDENT_PRESQUE_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const AC = DOM.a.c, IC = DOM.i.c, PC = DOM.p.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', "L'accident du travail", '', 0], [o(I2), '02', "L'incident", '', 1], [o(I3), '03', 'Le presque accident', '', 2],
  [o(I4), '04', 'Signaler et analyser', '', 3], [o(I5), '05', 'Le rôle du QHSE', '', 0], [o(I6), '06', 'À retenir', '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · TROIS ÉVÉNEMENTS'], [o(10.9), '', 'ACCROCHE · LA CONFUSION'],
  [o(I1), '01', "L'ACCIDENT DU TRAVAIL"], [o(I1 + 1.15), '01', "EXPLICATION · L'ACCIDENT DU TRAVAIL"], [o(42.6), '01', 'TERRAIN · LA GLISSADE'],
  [o(I2), '02', "L'INCIDENT"], [o(I2 + 1.15), '02', "EXPLICATION · L'INCIDENT"], [o(62.6), '02', 'SCHÉMA · LES CONSÉQUENCES'], [o(72.9), '02', "TERRAIN · LA FUITE D'HUILE"],
  [o(I3), '03', 'LE PRESQUE ACCIDENT'], [o(I3 + 1.15), '03', 'SCHÉMA 3D · LE CHARIOT ÉLÉVATEUR'], [o(87.4), '03', 'TERRAIN · LA CHARGE QUI TOMBE'], [o(92.8), '03', 'AUDIT · LE CONSTAT'], [o(101.2), '03', 'SCHÉMA 3D · VUE ÉCLATÉE'],
  [o(I4), '04', 'SIGNALER ET ANALYSER'], [o(I4 + 1.15), '04', "SCHÉMA · L'ICEBERG"], [o(123.2), '04', 'MÉTHODE · ÉTAPE PAR ÉTAPE'],
  [o(I5), '05', 'LE RÔLE DU QHSE'], [o(I5 + 1.15), '05', 'EXIGENCES · LE SERVICE QHSE'],
  [o(I6), '06', 'À RETENIR'], [o(156.9), '06', 'AGIR AVANT LA BLESSURE'],
  [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, AC], [I2, IC], [I3, PC], [I4, NV], [I5, GR], [I6, GR], [X0, NV]];

/* ═════════════ briques reprises de « analyse d'un accident » : flaque, opérateur qui glisse, éclat ═════════════ */
const Puddle: React.FC<{x: number; y: number; rx: number; ts: number; op?: number}> = ({x, y, rx, ts, op = 1}) => <svg width={2 * rx + 40} height={rx * 0.5} viewBox={`${-rx - 20} ${-rx * 0.25} ${2 * rx + 40} ${rx * 0.5}`} style={{position: 'absolute', left: x - rx - 20, top: y - rx * 0.25, opacity: op, overflow: 'visible'}}>
  <defs><radialGradient id="waterG" cx="0.4" cy="0.4" r="0.7"><stop offset="0" stopColor="#BFD9F2" /><stop offset="0.6" stopColor="#8DB4DA" /><stop offset="1" stopColor="#6F96BE" /></radialGradient></defs>
  <path d={`M ${-rx} 0 C ${-rx} ${-rx * 0.2} ${-rx * 0.3} ${-rx * 0.22} 0 ${-rx * 0.17} C ${rx * 0.4} ${-rx * 0.24} ${rx} ${-rx * 0.18} ${rx} 0 C ${rx} ${rx * 0.16} ${rx * 0.2} ${rx * 0.2} ${-rx * 0.2} ${rx * 0.15} C ${-rx * 0.7} ${rx * 0.2} ${-rx} ${rx * 0.12} ${-rx} 0 Z`} fill="url(#waterG)" opacity={0.8} />
  <ellipse cx={-rx * 0.25 + 10 * Math.sin(ts * 1.5)} cy={-rx * 0.06} rx={rx * 0.35} ry={rx * 0.04} fill="#fff" opacity={0.6} />
</svg>;
const Walker: React.FC<{x0: number; x1: number; y: number; h: number; t0: number; slip: number; flip?: boolean}> = ({x0, x1, y, h, t0, slip, flip}) => {
  const ts = useS();
  if (ts < t0) return null;
  const k = Math.min(1, (ts - t0) / (slip - t0));
  const f = prog(ts, slip, slip + 0.45, easeIn);
  const x = lerp(x0, x1, k) + 90 * f;
  const bob = ts < slip ? -Math.abs(Math.sin((ts - t0) * 9)) * 9 : 0;
  const [s] = src('operateur-marche');
  return <div style={{position: 'absolute', left: x, top: y + bob + 18 * f, width: 0, height: 0, opacity: prog(ts, t0, t0 + 0.2)}}>
    <Img src={staticFile(s)} style={{position: 'absolute', left: 0, bottom: 0, height: h, transform: `translateX(-50%) rotate(${-84 * f}deg) scaleX(${flip ? -1 : 1})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 14px 18px rgba(20,25,40,0.25))'}} />
  </div>;
};
const Burst: React.FC<{at: number; x: number; y: number; r?: number; c?: string}> = ({at, x, y, r = 90, c = RED}) => {
  const ts = useS();
  if (ts < at || ts > at + 0.9) return null;
  const k = prog(ts, at, at + 0.25, easeOut), q = 1 - prog(ts, at + 0.4, at + 0.9);
  const pts = Array.from({length: 16}, (_, i) => { const a = i * Math.PI / 8, rr = i % 2 ? r * 0.45 : r; return `${Math.cos(a) * rr * k},${Math.sin(a) * rr * k}`; }).join(' ');
  return <svg width={2 * r} height={2 * r} viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`} style={{position: 'absolute', left: x - r, top: y - r, opacity: q, overflow: 'visible'}}><polygon points={pts} fill="#FFD43B" stroke={c} strokeWidth={6} strokeLinejoin="round" /></svg>;
};
/* ═════════════ petites briques ═════════════ */
const NotionBanner: React.FC<{at: number; d: Dm; n: number}> = ({at, d, n}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.5, easeOut);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 70, padding: '10px 40px 10px 12px', boxShadow: SHADOW, border: `4px solid ${DOM[d].c}`}}>
      <div style={{transform: `scale(${Math.min(1.06, sp(ts, at, 7, 12))})`}}><Insigne d={d} s={120} /></div>
      <div><div style={{fontWeight: 700, fontSize: 22, letterSpacing: 5, color: MUTE}}>ÉVÉNEMENT {n}</div><div style={{fontWeight: 900, fontSize: 60, color: DOM[d].d, lineHeight: 1}}>{DOM[d].t}</div></div>
    </div>
  </div>;
};
const DefCard: React.FC<{at: number; y: number; c: string; k: string; children: React.ReactNode; out?: number}> = ({at, y, c, k, children, out}) => <Slide at={at} x={70} y={y} out={out}><div style={{width: 940, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${c}`, padding: '18px 26px', boxSizing: 'border-box'}}>
  <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: c}}>{k}</div>
  <div style={{fontWeight: 700, fontSize: 36, color: INK, marginTop: 6, lineHeight: 1.18}}>{children}</div>
</div></Slide>;
const Hl: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.35);
  return <span style={{color: k > 0.5 ? c : INK, backgroundImage: `linear-gradient(${c}33, ${c}33)`, backgroundRepeat: 'no-repeat', backgroundSize: `${k * 100}% 40%`, backgroundPosition: '0 90%'}}>{children}</span>;
};
const ExTile: React.FC<{at: number; x: number; y: number; n: string; l: string; d: Dm; w?: number; h?: number}> = ({at, x, y, n, l, d, w = 455, h = 210}) => <Pop at={at} x={x} y={y}><div style={{position: 'relative', width: w, height: h, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderBottom: `9px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box'}}>
  <Obj n={n} size={h * 0.72} /><div style={{flex: 1, fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.1}}>{l}</div>
  <div style={{position: 'absolute', right: -12, top: -14}}><Insigne d={d} s={58} /></div>
</div></Pop>;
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
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{children}</div></Pop>;
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; bad?: boolean; x?: number; w?: number}> = ({at, y, n, l, c, num, h = 100, fs = 32, bad, x = 70, w = 940}) => <Slide at={at} x={x} y={y} dx={120}>
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, maxWidth: 66, maxHeight: 66, borderRadius: 40, background: c, color: '#fff', fontWeight: 700, fontSize: Math.min(34, h * 0.26), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={Math.min(h * 0.8, 130)} />
    <div style={{flex: 1, fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>
    <div style={{position: 'relative', width: 64, height: 64, flexShrink: 0}}>{bad ? <Cross at={at + 0.6} x={32} y={32} r={30} /> : <Check at={at + 0.6} x={32} y={32} r={30} c={c} />}</div>
  </div>
</Slide>;
const Gauge: React.FC<{v: number; c: string; s?: number}> = ({v, c, s = 200}) => {
  const a = Math.PI * (1 - cl(v));
  return <svg width={s} height={s * 0.62} viewBox="-100 -95 200 120">
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke="#E3E8F0" strokeWidth={18} strokeLinecap="round" />
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${Math.PI * 80 * cl(v)} 999`} />
    <line x1={0} y1={0} x2={Math.cos(a) * 66} y2={-Math.sin(a) * 66} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle r={10} fill={INK} />
  </svg>;
};
const Italic: React.FC<{at: number; y: number; children: React.ReactNode; fs?: number; c?: string; out?: number}> = ({at, y, children, fs = 30, c = NV, out}) => <Slide at={at} x={0} y={y} center dx={0} dy={20} out={out}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: fs, color: c, background: 'rgba(255,255,255,0.85)', borderRadius: 18, padding: '4px 16px'}}>{children}</div></Slide>;
const DownArrow: React.FC<{at: number; x: number; y0: number; y1: number; c?: string}> = ({at, x, y0, y1, c = GOLD}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4, easeInOut);
  if (k <= 0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={x} y1={y0} x2={x} y2={lerp(y0, y1 - 18, k)} stroke={c} strokeWidth={10} strokeLinecap="round" />{k > 0.95 && <polygon points={`${x - 20},${y1 - 26} ${x + 20},${y1 - 26} ${x},${y1}`} fill={c} />}</svg>;
};
/** carte photo + texte sur une ligne */
const PhotoRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; sub?: string}> = ({at, y, n, l, c, num, h = 260, fs = 36, sub}) => <Slide at={at} x={70} y={y} dx={130}><div style={{position: 'relative', width: 940, height: h, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', boxSizing: 'border-box'}}>
  {num && <div style={{width: 60, height: 60, borderRadius: 30, background: c, color: '#fff', fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
  <Obj n={n} size={h - 40} />
  <div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>{sub && <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: MUTE, marginTop: 6}}>{sub}</div>}</div>
</div></Slide>;

/* ═════════════ accroche ═════════════ */
const EV: [Dm, number, number, string][] = [['a', 1.86, 7.24, 'photo-glissade-huile'], ['i', 3.56, 7.49, 'photo-panne-production'], ['p', 4.26, 7.74, 'photo-entrepot-chariot']];
const SHook: React.FC = () => {
  const ts = useS();
  const cur = prog(ts, 6.3, 10.6);
  return <Sc a={0} b={10.9}>
    <Title at={0.15} y={262} kicker="SANTÉ ET SÉCURITÉ AU TRAVAIL" text="Quelle différence ?" hl={{différence: RED}} fs={72} />
    {EV.map(([d, at], i) => <React.Fragment key={d}>
      <Pop at={at} x={60 + i * 330} y={450}><div style={{width: 300, height: 320, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}><Insigne d={d} s={150} /><div style={{fontWeight: 900, fontSize: d === 'p' ? 34 : 40, color: DOM[d].d, textAlign: 'center', lineHeight: 1.05}}>{SHORT[d]}</div></div></Pop>
      <QMark at={at + 0.3} x={60 + i * 330 + 240} y={410} s={80} ph={i} />
    </React.Fragment>)}
    <Slide at={6.28} x={70} y={850}><div style={{width: 940, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: NV, textAlign: 'center'}}>AU COURS DES ACTIVITÉS PROFESSIONNELLES</div></Slide>
    <div style={{position: 'absolute', left: 90, top: 935, width: 900, height: 14, borderRadius: 7, background: '#D6DDE8', opacity: prog(ts, 6.3, 6.7)}}><div style={{width: `${cur * 100}%`, height: '100%', borderRadius: 7, background: `linear-gradient(90deg, ${AC}, ${IC}, ${PC})`}} /></div>
    {ts >= 6.3 && <div style={{position: 'absolute', left: 90 + cur * 900 - 40, top: 900, transform: `rotate(${ts * 90}deg)`}}><Obj n="chrono" size={80} /></div>}
    {EV.map(([d, , at, n], i) => <Pop key={`t${d}`} at={at} x={60 + i * 330} y={1000}><div style={{position: 'relative', width: 300, height: 300, borderRadius: 26, overflow: 'hidden', boxShadow: SHADOW, border: `6px solid ${DOM[d].c}`}}>
      <Img src={staticFile(src(n)[0])} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 + 0.04 * Math.sin(ts + i)})`}} />
      <div style={{position: 'absolute', left: 10, top: 10}}><Insigne d={d} s={64} /></div>
    </div></Pop>)}
  </Sc>;
};
const SStakes: React.FC = () => {
  const ts = useS();
  const mix = prog(ts, 15.0, 15.6) * (1 - prog(ts, 16.3, 16.8));
  return <Sc a={10.9} b={I1 - 0.75}>
    <Title at={11.0} y={262} kicker="TROIS ÉVÉNEMENTS" kc={RED} text="Souvent confondus" hl={{confondus: RED}} fs={64} />
    {DMS.map((d, i) => { const on = ts >= [11.44, 12.86, 13.55][i]; return <Pop key={d} at={11.3 + i * 0.12} x={60 + i * 330 + Math.sin(ts * 6 + i * 2.1) * 220 * mix} y={440}><div style={{width: 300, height: 300, borderRadius: 30, background: '#fff', boxShadow: on ? `0 0 26px ${DOM[d].c}55, ${SHADOW}` : SHADOW, borderBottom: `10px solid ${on ? DOM[d].c : '#C3CAD6'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `rotate(${Math.sin(ts * 7 + i) * 8 * mix}deg)`}}>
      <Insigne d={d} s={140} /><div style={{fontWeight: 900, fontSize: d === 'p' ? 32 : 38, color: on ? DOM[d].d : MUTE, textAlign: 'center'}}>{SHORT[d]}</div>
    </div></Pop>; })}
    <Italic at={17.48} y={790}>pourtant, les comprendre permet de</Italic>
    <PhotoRow at={19.34} y={860} n="photo-reunion-analyse" l="mieux analyser les événements" c={NV} h={230} />
    <PhotoRow at={20.92} y={1110} n="bouclier" l="améliorer la prévention des risques" c={GR} h={230} />
  </Sc>;
};

/* ═════════════ 01 — l'accident du travail ═════════════ */
const ACCX: [string, string, number][] = [['Une blessure', 'blessure', 38.37], ['Une fracture', 'fracture', 39.35], ['Une brûlure', 'brulure', 40.36], ['Toute autre lésion', 'trousse-secours', 41.33]];
const SAccDef: React.FC = () => <Sc a={I1 + 1.15} b={42.6}>
  <NotionBanner at={I1 + 1.25} d="a" n={1} />
  <DefCard at={25.7} y={470} c={AC} k="UN ACCIDENT DU TRAVAIL, C'EST">un événement survenu <Hl at={28.1} c={AC}>dans le cadre du travail</Hl> et ayant entraîné <Hl at={30.76} c={AC}>une atteinte à la santé</Hl> d'un travailleur</DefCard>
  <Slide at={32.87} x={70} y={735}><div style={{width: 940, display: 'flex', alignItems: 'center', gap: 16, background: '#FFF6D6', borderRadius: 22, padding: '10px 20px', boxSizing: 'border-box', border: `3px solid ${GOLD}`}}><Obj n="code-travail" size={80} /><div style={{fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.1}}>selon les critères définis par la réglementation applicable</div></div></Slide>
  {ACCX.map(([l, n, at], i) => <ExTile key={l} at={at} x={70 + (i % 2) * 485} y={880 + Math.floor(i / 2) * 235} n={n} l={l} d="a" />)}
</Sc>;
const SAccEx: React.FC = () => {
  const ts = useS();
  const FL = 1270;
  return <Sc a={42.6} b={I2 - 0.75}>
    <Title at={42.7} y={262} kicker="PRENONS UN EXEMPLE" kc={AC} text="La glissade" hl={{glissade: AC}} fs={64} />
    <PhotoCard n="photo-glissade-huile" at={43.1} x={70} y={410} w={940} h={400} c={AC}><Tag at={43.4} c={AC}>SOL MOUILLÉ</Tag></PhotoCard>
    <div style={{position: 'absolute', left: 40, right: 40, top: FL, height: 60, borderRadius: 18, background: 'linear-gradient(#D9DEE6, #EEF1F5)', opacity: prog(ts, 43.5, 43.9)}} />
    <Puddle x={560} y={FL + 18} rx={150} ts={ts} op={prog(ts, 43.6, 44.0)} />
    <Walker x0={160} x1={480} y={FL + 16} h={380} t0={44.0} slip={45.0} flip />
    <Burst at={45.45} x={380} y={FL - 10} />
    <Pop at={47.7} x={640} y={850}><div style={{width: 360, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderTop: `9px solid ${AC}`, padding: 12, boxSizing: 'border-box', textAlign: 'center'}}>
      <div style={{width: 336, height: 200, borderRadius: 16, overflow: 'hidden'}}><Img src={staticFile(src('fracture')[0])} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
      <div style={{fontWeight: 700, fontSize: 30, color: INK, marginTop: 6}}>fracture du bras</div>
    </div></Pop>
    {ts >= 49.2 && <div style={{position: 'absolute', left: 130, top: 600, transform: `rotate(-7deg) scale(${lerp(2.2, 1, prog(ts, 49.2, 49.42))})`, opacity: prog(ts, 49.2, 49.35), border: `9px double ${AC}`, borderRadius: 16, padding: '8px 24px', background: 'rgba(255,255,255,0.92)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}><div style={{fontWeight: 900, fontSize: 52, color: AC}}>ACCIDENT DU TRAVAIL</div></div>}
  </Sc>;
};

/* ═════════════ 02 — l'incident ═════════════ */
const SIncDef: React.FC = () => <Sc a={I2 + 1.15} b={62.6}>
  <NotionBanner at={I2 + 1.25} d="i" n={2} />
  <DefCard at={55.4} y={470} c={IC} k="DANS LE DOMAINE DU QHSE, UN INCIDENT, C'EST">un événement lié au travail qui <Hl at={58.12} c={IC}>a provoqué</Hl> ou <Hl at={59.02} c={IC}>aurait pu provoquer</Hl> des <Hl at={60.55} c={IC}>conséquences indésirables</Hl></DefCard>
  <Pop at={58.27} x={70} y={790} from={0.8}><div style={{width: 455, height: 470, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${IC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 16, boxSizing: 'border-box'}}><Obj n="photo-panne-production" size={260} /><div style={{fontWeight: 700, fontSize: 34, color: INK}}>a provoqué…</div></div></Pop>
  <Pop at={59.02} x={555} y={790} from={0.8}><div style={{width: 455, height: 470, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${IC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 16, boxSizing: 'border-box'}}><Obj n="danger" size={220} /><div style={{fontWeight: 700, fontSize: 34, color: INK}}>…ou aurait pu</div></div></Pop>
</Sc>;
const INCC: [string, string, number][] = [['Des dommages matériels', 'pieces-defectueuses', 65.24], ['Des perturbations de production', 'photo-panne-production', 66.85], ["Des atteintes à l'environnement", 'fuite-huile', 69.1]];
const SIncCons: React.FC = () => <Sc a={62.6} b={72.9}>
  <Title at={62.7} y={262} kicker="SELON LES CIRCONSTANCES" kc={IC} text="Des conséquences indésirables" hl={{indésirables: IC}} fs={52} />
  {INCC.map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={440}><Tile n={n} l={l} w={300} h={380} fs={30} c={IC} /></Pop>)}
  <Slide at={70.48} x={70} y={880}><div style={{width: 940, height: 230, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', boxSizing: 'border-box'}}>
    <Obj n="trousse-secours" size={170} gray={0.6} />
    <div style={{flex: 1, fontWeight: 700, fontSize: 38, color: INK, lineHeight: 1.12}}>sans nécessairement causer de <span style={{color: GR}}>blessures</span></div>
  </div></Slide>
</Sc>;
const INCE: [string, string, number, string][] = [["Une fuite d'huile provenant d'une machine", 'fuite-huile', 74.12, ''], ["L'arrêt de la production", 'photo-panne-production', 76.58, ''], ['Une intervention de maintenance', 'photo-reparation-fuite', 78.65, '']];
const SIncEx: React.FC = () => <Sc a={72.9} b={I3 - 0.75}>
  <Title at={73.0} y={262} kicker="PAR EXEMPLE" kc={IC} text="Une fuite d'huile" hl={{fuite: IC}} fs={64} />
  {INCE.map(([l, n, at], i) => <React.Fragment key={l}>
    <PhotoRow at={at} y={420 + i * 310} n={n} l={l} c={IC} num={`${i + 1}`} h={250} fs={34} />
    {i < 2 && <DownArrow at={INCE[i + 1][2] - 0.5} x={540} y0={672 + i * 310} y1={728 + i * 310} c={IC} />}
  </React.Fragment>)}
</Sc>;

/* ═════════════ 03 — le presque accident, en 3D (hors du cadre caméra pour remplir l'écran) ═════════════ */
/** le clip fourni (la charge tombe à côté de l'opérateur), sans son, sur toute la largeur et remonté
 *  au-dessus des bandeaux : le bas du clip (filigrane) est coupé, l'écran reste blanc dessous ;
 *  image de début et de fin pour les fondus */
const CLIP_AT = 87.45, CLIP_DUR = 5.04, CLIP_H = 1560, CLIP_TOP = -240;
const clipK = (ts: number) => prog(ts, CLIP_AT - 0.3, CLIP_AT, easeOut) * (1 - prog(ts, CLIP_AT + CLIP_DUR, CLIP_AT + CLIP_DUR + 0.36, easeIn));
const ClipFull: React.FC = () => {
  const ts = useS();
  const k = clipK(ts);
  if (k <= 0) return null;
  const vs: React.CSSProperties = {position: 'absolute', left: 0, top: CLIP_TOP, width: 1080, height: 1920};
  const img = ts < CLIP_AT ? 'debut' : ts >= CLIP_AT + CLIP_DUR - 0.04 ? 'fin' : '';
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: '#FFFFFF', opacity: k}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: CLIP_H, overflow: 'hidden', background: '#1B2230'}}>
      {img && <Img src={staticFile(`accident-incident-presque-epure/videos/charge-chute-${img}.jpg`)} style={vs} />}
      <Sequence from={Math.round(o(CLIP_AT) * 30)} durationInFrames={Math.round(CLIP_DUR * 30)} layout="none"><OffthreadVideo src={staticFile('accident-incident-presque-epure/videos/charge-chute.mp4')} muted style={vs} /></Sequence>
      <div style={{position: 'absolute', left: 0, top: CLIP_H - 70, width: 1080, height: 70, background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #FFFFFF 100%)'}} />
    </div>
  </div>;
};
const SPresque3D: React.FC = () => {
  const ts = useS();
  const g = prog(ts, 97.84, 99.3, easeInOut);
  return <Sc a={I3 + 1.15} b={I4 - 0.75}>
    <Chariot3D ts={ts} />
    <ClipFull />
    {ts < 101.4 && <div style={{opacity: (1 - prog(ts, 101.0, 101.4)) * (1 - clipK(ts))}}><NotionBanner at={I3 + 1.25} d="p" n={3} /></div>}
    {ts < 87.3 && <div style={{opacity: 1 - prog(ts, 86.95, 87.25)}}><DefCard at={81.66} y={440} c={PC} k="LE PRESQUE ACCIDENT, C'EST">un événement qui <Hl at={83.6} c={PC}>aurait pu provoquer un dommage</Hl>, mais qui n'en a finalement <Hl at={86.31} c={PC}>pas entraîné</Hl></DefCard></div>}
    {ts >= 87.4 && ts < 92.9 && <div style={{opacity: 1 - prog(ts, 92.5, 92.9)}}><Italic at={87.58} y={262} fs={34}>imaginons : une charge tombe d'un chariot élévateur</Italic></div>}
    {ts >= 92.8 && ts < 101.3 && <div style={{opacity: 1 - prog(ts, 100.9, 101.3)}}>
      <CheckRow at={93.14} y={430} n="operateur-marche" l="Aucun travailleur blessé" c={GR} h={120} fs={34} />
      <CheckRow at={95.01} y={570} n="chariot-elevateur" l="Aucun dommage matériel" c={GR} h={120} fs={34} />
      <Pop at={97.67} x={70} y={710} from={0.8}><div style={{width: 940, height: 190, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', boxSizing: 'border-box'}}>
        <Gauge v={lerp(0.15, 0.88, g)} c={RED} s={230} />
        <div><div style={{fontWeight: 700, fontSize: 26, letterSpacing: 3, color: RED}}>MAIS</div><div style={{fontWeight: 700, fontSize: 38, color: INK, lineHeight: 1.1}}>le potentiel de gravité était important</div></div>
      </div></Pop>
      {ts >= 100.51 && <div style={{position: 'absolute', left: 200, top: 940, transform: `rotate(-6deg) scale(${lerp(2.2, 1, prog(ts, 100.51, 100.73))})`, opacity: prog(ts, 100.51, 100.65), border: `9px double ${PC}`, borderRadius: 16, padding: '8px 26px', background: 'rgba(255,255,255,0.94)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}><div style={{fontWeight: 900, fontSize: 60, color: PC}}>PRESQUE ACCIDENT</div></div>}
    </div>}
    {ts >= 101.6 && ts < 110.2 && <div style={{opacity: 1 - prog(ts, 109.8, 110.2)}}>
      <Italic at={102.56} y={300} fs={32}>pourquoi distinguer ces trois événements ?</Italic>
      <PillAt at={107.07} y={380} bg="#fff" fg={NV} line={GOLD} fs={30}>chacun fournit des informations précieuses</PillAt>
      <PillAt at={109.04} y={470} bg={GOLD} fs={28}>sur les défaillances possibles</PillAt>
    </div>}
  </Sc>;
};

/* ═════════════ 04 — signaler et analyser ═════════════ */
const SIceberg: React.FC = () => {
  const ts = useS();
  const WL = 760;
  const under = prog(ts, 118.4, 119.0);
  const wave = (y: number, a: number, ph: number) => `M 40 ${y} ` + Array.from({length: 21}, (_, i) => `L ${40 + i * 50} ${y + Math.sin(i * 0.9 + ts * 2 + ph) * a}`).join(' ') + ` L 1040 ${y + 700} L 40 ${y + 700} Z`;
  return <Sc a={I4 + 1.15} b={123.2}>
    <Title at={I4 + 1.25} y={262} kicker="ANALYSER UNIQUEMENT LES BLESSURES" kc={RED} text="La partie visible" hl={{visible: RED}} fs={58} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(ts, 113.7, 114.2)}}>
      <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB8E8" stopOpacity="0.55" /><stop offset="1" stopColor="#1F5BD8" stopOpacity="0.55" /></linearGradient></defs>
      <polygon points={`540,470 640,610 700,${WL} 380,${WL} 450,600`} fill="#F4F8FC" stroke="#9FB3CC" strokeWidth={4} />
      <polygon points={`380,${WL} 700,${WL} 900,960 960,1180 760,1350 330,1340 140,1150 210,930`} fill="#E3EEF8" stroke="#9FB3CC" strokeWidth={4} opacity={0.35 + 0.65 * under} />
      <path d={wave(WL, 8, 0)} fill="url(#sea)" />
    </svg>
    <Pop at={116.0} x={590} y={560}><div style={{background: AC, color: '#fff', fontWeight: 700, fontSize: 30, padding: '8px 18px', borderRadius: 14, boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 10}}><Insigne d="a" s={56} />accidents avec blessures</div></Pop>
    {ts >= 114.35 && ts < 118.4 && <div style={{position: 'absolute', left: 300, top: 470, transform: `rotate(${Math.sin(ts * 3) * 6}deg)`}}><Obj n="loupe" size={160} /></div>}
    <Pop at={118.62} x={160} y={950}><div style={{background: '#fff', border: `4px solid ${IC}`, color: INK, fontWeight: 700, fontSize: 32, padding: '8px 18px', borderRadius: 14, boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 10}}><Insigne d="i" s={60} />incidents</div></Pop>
    <Pop at={118.85} x={470} y={1120}><div style={{background: '#fff', border: `4px solid ${PC}`, color: INK, fontWeight: 700, fontSize: 32, padding: '8px 18px', borderRadius: 14, boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 10}}><Insigne d="p" s={60} />presque accidents</div></Pop>
    <PillAt at={119.9} y={1290} bg={GR} fs={30}>de nombreuses occasions d'améliorer la prévention</PillAt>
  </Sc>;
};
const STEPS: [string, string, number][] = [['Signalé', 'megaphone', 126.42], ['Enregistré', 'registre-incidents', 127.92], ['Analysé', 'loupe', 128.98], ['Identifier ses causes', 'insigne-cause', 130.81], ['Définir des mesures adaptées', 'bouclier', 132.05]];
const SSteps: React.FC = () => <Sc a={123.2} b={I5 - 0.75}>
  <Title at={123.3} y={262} kicker="C'EST POURQUOI" text="Tout événement significatif" hl={{significatif: GR}} fs={54} />
  {STEPS.map(([l, n, at], i) => <CheckRow key={l} at={at} y={420 + i * 172} n={n} l={l} c={i < 3 ? NV : GR} num={`${i + 1}`} h={150} fs={36} />)}
</Sc>;

/* ═════════════ 05 — le rôle du service QHSE ═════════════ */
const ROLE: [string, string, number][] = [['La sensibilisation du personnel', 'photo-causerie-qhse', 139.67], ['Le suivi des déclarations', 'registre-incidents', 141.83], ["L'analyse des événements", 'photo-reunion-analyse', 142.92]];
const SRole: React.FC = () => <Sc a={I5 + 1.15} b={I6 - 0.75}>
  <Title at={I5 + 1.25} y={262} kicker="LE SERVICE QHSE" text="Un rôle important" hl={{rôle: GR}} fs={62} />
  <Italic at={138.76} y={400}>notamment à travers</Italic>
  {ROLE.map(([l, n, at], i) => <PhotoRow key={l} at={at} y={470 + i * 300} n={n} l={l} c={GR} num={`${i + 1}`} h={270} fs={36} />)}
</Sc>;

/* ═════════════ 06 — à retenir ═════════════ */
const RET: [Dm, number, string][] = [['a', 146.25, 'provoque un dommage'], ['i', 148.41, 'peut perturber les activités ou générer des conséquences indésirables'], ['p', 153.04, 'révèle un danger qui aurait pu provoquer un dommage']];
const SRetain: React.FC = () => <Sc a={I6 + 1.15} b={156.9}>
  <Ribbon at={I6 + 1.25} y={262} c={NV}>À RETENIR</Ribbon>
  {RET.map(([d, at, l], i) => <Slide key={d} at={at} x={70} y={400 + i * 300} dx={140}><div style={{width: 940, height: 260, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderLeft: `14px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box'}}>
    <Insigne d={d} s={160} />
    <div><div style={{fontWeight: 900, fontSize: 46, color: DOM[d].d, lineHeight: 1}}>{DOM[d].t}</div><div style={{fontWeight: 700, fontSize: 32, color: INK, marginTop: 8, lineHeight: 1.12}}>{l}</div></div>
  </div></Slide>)}
</Sc>;
const SFinal: React.FC = () => {
  const ts = useS();
  return <Sc a={156.9} b={END - 0.05}>
    <Title at={157.0} y={262} kicker="EN PRÉVENTION QHSE" kc={RED} text="Ne jamais attendre" hl={{attendre: RED}} fs={66} />
    <Pop at={160.36} x={70} y={450} from={0.8}><div style={{width: 430, height: 560, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 18, boxSizing: 'border-box', opacity: 1 - 0.35 * prog(ts, 162.0, 162.5)}}>
      <Obj n="trousse-secours" size={200} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.12}}>qu'une personne soit blessée</div>
    </div></Pop>
    {ts >= 161.45 && <div style={{position: 'absolute', left: 430, top: 470}}><Cross at={161.45} x={36} y={36} r={36} /></div>}
    <Pop at={161.88} x={580} y={450} from={0.8}><div style={{width: 430, height: 560, borderRadius: 30, background: '#fff', boxShadow: `0 0 30px ${GR}44, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 18, boxSizing: 'border-box'}}>
      <Obj n="bouclier" size={200} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.12}}>pour commencer à <span style={{color: GR}}>agir</span></div>
    </div></Pop>
  </Sc>;
};

/* ═════════════ après la voix ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="PRESQUE ACCIDENTS NON SIGNALÉS" clause="ISO 45001:2018 · § 10.2" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment les presque accidents sont signalés, enregistrés et analysés." clause="ISO 45001:2018 · § 10.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Une charge tombe d'un chariot élévateur près d'un opérateur, sans blessé ni dégât. C'est…" opts={[['A', 'Un accident', AC], ['B', 'Un incident', IC], ['C', 'Un presque accident', PC]]} ok="C" refl="il aurait pu y avoir un dommage, mais il n'y en a pas eu" />
</Sc>;

/* ═════════════ métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Accident', at: o(I1)}, {n: '2', s: 'Incident', at: o(I2)}, {n: '3', s: 'Presque', at: o(I3)},
  {n: '4', s: 'Signaler', at: o(I4)}, {n: '5', s: 'QHSE', at: o(I5)}, {n: '★', s: 'Retenir', at: o(I6)},
];
const EVI = 'Événements indésirables, non-conformités et actions correctives';
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', EVI], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], 'Registre des événements'],
  [o(I1) + 1.2, o(I2) - 0.8, [['Sécurité sociale', 'Art. L411-1', "Définition de l'accident du travail"], ['Code du travail', 'Art. L4121-1', "Obligation de sécurité de l'employeur"]], "Déclarations d'accidents du travail"],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', EVI], ['ISO 14001', 'ISO 14001:2015, § 8.2', "Préparation et réponse aux situations d'urgence"]], "Fiches d'incident et suivi"],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', EVI], ['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST']], 'Signalements de presque accidents'],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', EVI], ['ISO 45001', 'ISO 45001:2018, § 5.4', 'Consultation et participation des travailleurs']], 'Analyses des causes et actions'],
  [o(I5) + 1.2, o(I6) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 7.3', 'Sensibilisation'], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], 'Suivi des déclarations'],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 10.3', 'Amélioration continue'], ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention']], "Plan d'actions de prévention"],
];
const SCENE_A = [0, 10.9, I1 + 1.15, 42.6, I2 + 1.15, 62.6, 72.9, I3 + 1.15, I4 + 1.15, 123.2, I5 + 1.15, I6 + 1.15, 156.9, X0, X1, X2];
const IMPACT = [45.45, C3.fall1, X0 + 0.4];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 1.15, AC], [I2 + 1.15, IC], [62.6, IC], [I4 + 1.15, NV], [123.2, GR], [I5 + 1.15, GR]];
const SLAM: [number, string, string][] = [[16.11, 'CONFONDUS', RED], [45.2, 'GLISSADE', AC], [C3.fall1, 'CHUTE DE CHARGE', IC], [160.11, 'JAMAIS', RED]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...CHARIOT_PARTS.map((a) => ({at: o(a), s: 'sfx/whoosh', v: 0.22})), ...CHARIOT_PARTS.map((a) => ({at: o(a + 0.45), s: 'sfx/click', v: 0.26})),
  {at: o(C3.lift0), s: 'soft-whoosh', v: 0.25, dur: 1.2}, {at: o(C3.up0), s: 'sfx/whoosh', v: 0.25}, {at: o(C3.exp0), s: 'sfx/swish', v: 0.25}, {at: o(C3.back0), s: 'sfx/swish', v: 0.25},
  {at: o(49.2), s: 'tampon', v: 0.4}, {at: o(100.51), s: 'tampon', v: 0.4},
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
  <div style={{position: 'absolute', left: 30, right: 30, top: 415, textAlign: 'center', fontWeight: 900, fontSize: 88, lineHeight: 1.04, color: NV}}>Accident, incident,<br />presque accident</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 630, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Trois événements à ne pas confondre</div></div>
  <div style={{position: 'absolute', left: 540 - 300, top: 730, width: 600, height: 580}}><Img src={staticFile(src('chariot-elevateur')[0])} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 26px rgba(20,25,40,0.25))'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 40}}>
    {DMS.map((d) => <div key={d} style={{width: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={130} /><div style={{fontWeight: 700, fontSize: 30, color: DOM[d].d, textAlign: 'center'}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>définitions · exemples · <span style={{color: GOLD}}>3D</span> · signalement · analyse</div>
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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 0], [o(I3), 1], [o(92.8), 2], [o(I4), 2], [o(123.2), 3], [o(I5), 1], [o(I6), 3]];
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

export const AccidentIncidentPresqueEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SStakes />
    <SAccDef /><SAccEx />
    <SIncDef /><SIncCons /><SIncEx />
    <SIceberg /><SSteps />
    <SRole />
    <SRetain /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <SPresque3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(44.8), o(49.9)], [o(88.7), o(92.6)]]} /><Glitch at={[o(45.45), o(C3.fall1)]} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-accident-incident-presque-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
