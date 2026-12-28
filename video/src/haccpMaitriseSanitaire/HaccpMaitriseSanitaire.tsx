import React from 'react';
import {AbsoluteFill, Audio, Img, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {Bands, Cam, CrtOff, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Ref, Shock, Slam, Station, Vignette} from './old';
import {Check, cl, Cross, DOM, Dm, GOLD, GR, INK, lerp, MUTE, NV, o, Obj, PhotoCard, Pop, RED, Sc, SHADOW, Slide, sp, useS} from './kit';
import {EJECT, L4, Ligne3D, LIGNE_PARTS} from './Ligne3D';

/**
 * Capsule TikTok « Maîtrise sanitaire et méthode HACCP » (voix ElevenLabs de 40 s, 28 décembre), montée dans le modèle épuré
 * UNIVERSNORMES et enrichie des techniques du prompt « SncTikTok » : produits qui tombent avec spring() et rebond, phrases qui
 * s'écrivent mot par mot sur la voix, tremblement de caméra, cartes qui glissent depuis la droite à 8 images d'écart, badge rouge
 * qui pulse, transition glitch, téléphone avec texte tapé à la machine, étapes animées, badge orange → vert avec coche tracée,
 * mini tableau de bord (sans chiffre inventé), fin avec flèche vers les commentaires ; zones de sécurité TikTok respectées
 * (150 px en haut, 350 px en bas : en-tête descendu, métro, bandeaux et sous-titres remontés).
 * Six séquences nommées : accroche (une erreur contamine toute la ligne), explication (la sécurité sanitaire ne tient pas sur
 * le seul laboratoire), exigences (PRP en fondation, dangers biologiques / chimiques / physiques, analyse, mesures), schéma 3D
 * (la ligne de conditionnement et son détecteur de métaux), terrain (le fragment détecté et écarté), audit (chaque pièce
 * contrôlée en vue éclatée), méthode (les 7 principes HACCP dans le téléphone), puis l'appel « Écrivez HACCP en commentaire ».
 */
const I1 = 5.75, I2 = 20.85, I3 = 33.6, END = 40.75;
const OUTRO_AT = o(END);
export const HACCP_MAITRISE_SANITAIRE_FRAMES = Math.round((OUTRO_AT + 4.8) * 30);
const BLU = '#1F5BD8', ORA = '#F28C28';
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'La sécurité sanitaire', '', 0], [o(I2), '02', 'La méthode HACCP', '', 1], [o(I3), '03', 'Vous accompagner', '', 2]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · UNE ERREUR, TOUTE UNE PRODUCTION'],
  [o(I1), '01', 'LA SÉCURITÉ SANITAIRE'], [o(5.95), '01', 'EXPLICATION · PAS SEULEMENT LE LABORATOIRE'], [o(10.72), '01', 'EXIGENCES · LES FONDATIONS DE LA MAÎTRISE'],
  [o(I2), '02', 'LA MÉTHODE HACCP'], [o(21.05), '02', 'SCHÉMA 3D · LA LIGNE ET SON POINT CRITIQUE'], [o(25.14), '02', 'TERRAIN · LE DANGER ÉCARTÉ DE LA LIGNE'], [o(L4.up0), '02', 'AUDIT · CHAQUE PIÈCE CONTRÔLÉE'], [o(L4.back1), '02', 'SCHÉMA 3D · LA LIGNE MAÎTRISÉE'],
  [o(I3), '03', 'VOUS ACCOMPAGNER'], [o(33.8), '03', 'MÉTHODE · LES 7 PRINCIPES HACCP'], [o(37.98), '03', 'À VOUS · ÉCRIVEZ HACCP']];
const PART_C: [number, string][] = [[0, RED], [I1, NV], [10.72, GR], [I2, BLU], [I3, GR]];

/* ═════════════ briques reprises des capsules précédentes ═════════════ */
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
const Gauge: React.FC<{v: number; c: string; s?: number}> = ({v, c, s = 200}) => {
  const a = Math.PI * (1 - cl(v));
  return <svg width={s} height={s * 0.62} viewBox="-100 -95 200 120">
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke="#E3E8F0" strokeWidth={18} strokeLinecap="round" />
    <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${Math.PI * 80 * cl(v)} 999`} />
    <line x1={0} y1={0} x2={Math.cos(a) * 66} y2={-Math.sin(a) * 66} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle r={10} fill={INK} />
  </svg>;
};
/** apparition glissée qui garde sa place dans une rangée (flex) */
const SlideIn: React.FC<{at: number; dx?: number; children: React.ReactNode}> = ({at, dx = 160, children}) => { const ts = useS(); const k = prog(ts, at, at + 0.4, easeOut); return <div style={{opacity: k, transform: `translateX(${(1 - k) * dx}px)`}}>{children}</div>; };

/* ═════════════ nouvelles briques (techniques du prompt) ═════════════ */
/** phrase qui s'écrit mot par mot, chaque mot à son temps dans la voix */
const WWords: React.FC<{w: [string, number][]; hl?: Record<string, string>; fs?: number; c?: string}> = ({w, hl = {}, fs = 56, c = NV}) => {
  const ts = useS();
  return <div style={{fontWeight: 700, fontSize: fs, lineHeight: 1.14, color: c}}>{w.map(([wd, at], i) => {
    const k = prog(ts, at - 0.06, at + 0.18);
    const s1 = Math.min(1.08, sp(ts, at - 0.06, 9, 16));
    const col = hl[wd.replace(/[,.;:!?«»\u00a0]/g, '')];
    return <span key={i} style={{display: 'inline-block', marginRight: fs * 0.26, opacity: k, transform: `translateY(${(1 - k) * 18}px) scale(${0.82 + 0.18 * s1})`, color: col ?? c, backgroundImage: col ? `linear-gradient(${col}2E, ${col}2E)` : undefined, backgroundRepeat: 'no-repeat', backgroundSize: `${prog(ts, at + 0.1, at + 0.45) * 100}% 36%`, backgroundPosition: '0 92%'}}>{wd}</span>;
  })}</div>;
};
/** titre de scène : sur-titre + phrase mot à mot (zone sûre, sous l'en-tête descendu) */
const WTitle: React.FC<{at: number; out?: number; y?: number; kicker?: string; kAt?: number; kc?: string; w: [string, number][]; hl?: Record<string, string>; fs?: number}> = ({at, out = 1e9, y = 340, kicker, kAt, kc = GR, w, hl, fs = 54}) => {
  const ts = useS();
  if (ts < at - 0.2 || ts > out + 0.35) return null;
  const q = 1 - prog(ts, out, out + 0.3);
  const kk = prog(ts, (kAt ?? at) - 0.1, (kAt ?? at) + 0.3);
  return <div style={{position: 'absolute', left: 50, width: 980, top: y, textAlign: 'center', opacity: q}}>
    {kicker && <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: kc, opacity: kk, marginBottom: 8, transform: `translateY(${(1 - kk) * 10}px)`}}>{kicker}</div>}
    <WWords w={w} hl={hl} fs={fs} />
  </div>;
};
/** chute avec spring() et rebond (technique du prompt) */
const Fall: React.FC<{at: number; x: number; y: number; h?: number; rot?: number; children: React.ReactNode}> = ({at, x, y, h = 700, rot = 30, children}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  const fr = f - Math.round(o(at) * fps);
  if (fr < 0) return null;
  const s = spring({frame: fr, fps, config: {damping: 7, stiffness: 150, mass: 0.7}});
  const squash = Math.max(0, s - 1) * 2.2;
  return <div style={{position: 'absolute', left: x, top: lerp(y - h, y, s), transformOrigin: '50% 100%', transform: `rotate(${(1 - Math.min(1, s)) * rot}deg) scale(${1 + squash * 0.6}, ${1 - squash})`}}>{children}</div>;
};
/** convoyeur dessiné : bande qui défile, rouleaux qui tournent */
const Belt2D: React.FC<{y: number; speed?: number}> = ({y, speed = 70}) => {
  const ts = useS();
  const off = (ts * speed) % 60;
  return <svg width={1080} height={220} style={{position: 'absolute', left: 0, top: y}}>
    <defs><clipPath id="hbelt"><rect x={50} y={10} width={980} height={36} rx={18} /></clipPath></defs>
    {[150, 540, 930].map((x) => <rect key={x} x={x - 7} y={46} width={14} height={150} fill="#B9C0CA" />)}
    <rect x={110} y={150} width={860} height={10} rx={5} fill="#C9D0D8" />
    <rect x={50} y={10} width={980} height={36} rx={18} fill="#3C8FD6" />
    <g clipPath="url(#hbelt)">{Array.from({length: 19}, (_, i) => <rect key={i} x={50 + i * 60 + off - 60} y={10} width={12} height={36} fill="rgba(255,255,255,0.33)" />)}</g>
    {[68, 1012].map((cx) => <g key={cx} transform={`translate(${cx} 28) rotate(${ts * speed * 4})`}><circle r={16} fill="#D7DCE4" stroke="#6B7684" strokeWidth={3} /><line x1={-12} y1={0} x2={12} y2={0} stroke="#6B7684" strokeWidth={3} /></g>)}
  </svg>;
};
/** badge rouge qui pulse (technique du prompt) */
const PulseBadge: React.FC<{at: number; out?: number; c?: string; children: React.ReactNode; fs?: number}> = ({at, out = 1e9, c = RED, children, fs = 24}) => {
  const ts = useS();
  if (ts < at || ts > out) return null;
  const k = Math.min(1.08, sp(ts, at, 9, 15));
  const pulse = 1 + 0.07 * Math.sin((ts - at) * 10);
  return <div style={{background: c, color: '#fff', fontWeight: 900, fontSize: fs, letterSpacing: 2, padding: '5px 14px', borderRadius: 12, whiteSpace: 'nowrap', transform: `scale(${k * pulse})`, boxShadow: `0 0 ${16 + 10 * Math.sin((ts - at) * 10)}px ${c}`}}>{children}</div>;
};
/** boîte de Petri : colonies qui poussent */
const Petri: React.FC<{at: number; s?: number}> = ({at, s = 120}) => {
  const ts = useS();
  const g = prog(ts, at, at + 1.4, easeOut);
  return <svg width={s} height={s} viewBox="-60 -60 120 120">
    <circle r={54} fill="#F4FBFF" stroke="#9FB4C8" strokeWidth={5} /><circle r={46} fill="#FFF4D6" opacity={0.8} />
    {Array.from({length: 9}, (_, i) => { const a = random(`pa${i}`) * Math.PI * 2, d = random(`pd${i}`) * 34; const r = (3 + random(`pr${i}`) * 7) * cl(g * 1.6 - i * 0.07); return r > 0.2 && <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={r} fill={i % 3 ? '#E9A23B' : '#C96B3C'} opacity={0.85} />; })}
  </svg>;
};
/** tracé d'une coche */
const DrawCheck: React.FC<{at: number; s?: number; c?: string}> = ({at, s = 40, c = '#fff'}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.35, easeOut);
  return <svg width={s} height={s} viewBox="0 0 40 40"><path d="M 8 21 L 17 30 L 33 11" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 2`} /></svg>;
};
/** texte tapé à la machine (technique du prompt) */
const Typed: React.FC<{at: number; text: string; cps?: number; fs?: number; c?: string; caret?: boolean}> = ({at, text, cps = 15, fs = 40, c = INK, caret = true}) => {
  const ts = useS();
  const n = Math.max(0, Math.min(text.length, Math.floor((ts - at) * cps)));
  const blink = caret && (Math.floor(ts * 2.4) % 2 === 0 || n < text.length);
  return <span style={{fontWeight: 900, fontSize: fs, color: c, fontFamily: 'ui-monospace, Menlo, Consolas, monospace', letterSpacing: 1}}>{ts >= at ? text.slice(0, n) : ''}<span style={{opacity: blink && ts >= at ? 1 : 0, color: GR}}>|</span></span>;
};

/* ═════════════ accroche : une erreur contamine toute la production ═════════════ */
const FOOD = ['baguette', 'poisson', 'banane', 'pasteque', 'poisson'];
const PX = [95, 285, 475, 665, 855];
const INF = [3.74, 3.47, 1.95, 3.47, 3.74];
const BELT_Y = 1010;
const SHook: React.FC = () => {
  const ts = useS();
  const sh = Math.exp(-5 * Math.max(0, ts - 3.47)) * (ts >= 3.47 ? 1 : 0) + 0.6 * Math.exp(-6 * Math.max(0, ts - 1.95)) * (ts >= 1.95 ? 1 : 0);
  const shake = `translate(${Math.sin(ts * 71) * 12 * sh}px, ${Math.cos(ts * 57) * 9 * sh}px)`;
  const red = prog(ts, 4.32, 4.9);
  return <Sc a={0} b={I1 - 0.2}>
    <WTitle at={1.81} y={330} kicker="DANS L'INDUSTRIE AGROALIMENTAIRE" kAt={0.32} kc={RED} w={[['Une', 1.81], ['erreur', 1.95], ['peut', 3.29], ['compromettre', 3.47], ['toute', 4.07], ['une', 4.32], ['production.', 4.5]]} hl={{erreur: RED, production: RED}} fs={52} />
    <div style={{position: 'absolute', inset: 0, transform: shake}}>
      <PhotoCard n="photo-usine-agro" at={0.85} x={70} y={510} w={940} h={290} c={NV}>
        <div style={{position: 'absolute', inset: 0, background: `rgba(215,38,61,${0.35 * red})`}} />
        <Pop at={1.0} x={20} y={20}><div style={{background: NV, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 2, padding: '5px 14px', borderRadius: 10}}>AGROALIMENTAIRE</div></Pop>
      </PhotoCard>
      <Belt2D y={BELT_Y} speed={ts < 4.5 ? 70 : 70 * (1 - prog(ts, 4.5, 5.0))} />
      {FOOD.map((n, i) => { const inf = ts >= INF[i]; const k = prog(ts, INF[i], INF[i] + 0.3); return <Fall key={i} at={0.35 + i * 0.267} x={PX[i]} y={BELT_Y - 132} rot={i % 2 ? -30 : 30}>
        <div style={{position: 'relative', width: 130, height: 130}}>
          {inf && <div style={{position: 'absolute', left: -20, top: -20, width: 170, height: 170, borderRadius: 85, background: `radial-gradient(closest-side, rgba(215,38,61,${0.55 * k}), rgba(215,38,61,0))`}} />}
          <Obj n={n} size={130} />
          {inf && <div style={{position: 'absolute', right: -14, top: -14, transform: `scale(${Math.min(1.1, sp(ts, INF[i], 9, 15))}) rotate(${Math.sin(ts * 6 + i) * 12}deg)`}}><Obj n="microbe" size={62} /></div>}
        </div>
      </Fall>; })}
      <div style={{position: 'absolute', left: PX[2] - 15, top: BELT_Y - 205}}><PulseBadge at={1.95} out={4.4}>ERREUR</PulseBadge></div>
      {ts >= 4.5 && <div style={{position: 'absolute', left: 120, top: 880, transform: `rotate(-6deg) scale(${lerp(2.2, 1, prog(ts, 4.5, 4.75))})`, opacity: prog(ts, 4.5, 4.62), border: `9px double ${RED}`, borderRadius: 16, padding: '6px 26px', background: 'rgba(255,255,255,0.94)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}><div style={{fontWeight: 900, fontSize: 58, color: RED}}>PRODUCTION COMPROMISE</div></div>}
    </div>
  </Sc>;
};

/* ═════════════ 01 — le temple de la sécurité sanitaire (explication puis exigences) ═════════════ */
const PIL: {x: number; at: number; l: string; c: string}[] = [
  {x: 110, at: 6.6, l: 'Analyses microbiologiques', c: '#8A6A3F'},
  {x: 323, at: 13.53, l: 'Identifier les dangers', c: RED},
  {x: 537, at: 16.77, l: 'Analyser les dangers', c: ORA},
  {x: 750, at: 18.14, l: 'Mesures de maîtrise', c: GR},
];
const ROOF_Y = 520, PIL_TOP = 625, PIL_BOT = 985;
const DANG: [string, string, number][] = [['Biologiques', 'microbe', 14.87], ['Chimiques', 'eprouvette', 15.67], ['Physiques', 'boulon', 16.24]];
const PRP: [string, string][] = [['Hygiène', 'savon'], ['Nuisibles', 'bug'], ['Maintenance', 'outils'], ['Eau', 'goutte']];
const Pillar: React.FC<{i: number; children?: React.ReactNode}> = ({i, children}) => {
  const ts = useS();
  const p = PIL[i];
  if (ts < p.at) return null;
  const k = Math.min(1, prog(ts, p.at, p.at + 0.45, easeOut));
  const lk = i === 0 ? prog(ts, 8.8, 9.1) : prog(ts, p.at + 0.25, p.at + 0.55);
  const H = PIL_BOT - PIL_TOP;
  return <div style={{position: 'absolute', left: p.x, top: PIL_TOP, width: 220, height: H, transformOrigin: '50% 100%', transform: `scaleY(${k})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(90deg, #E7EBF1, #FFFFFF 40%, #E1E6EE)', boxShadow: SHADOW, borderTop: `10px solid ${p.c}`}} />
    {[0.25, 0.5, 0.75].map((f) => <div key={f} style={{position: 'absolute', left: 220 * f - 2, top: 18, width: 4, height: H - 36, background: 'rgba(120,135,155,0.12)', borderRadius: 2}} />)}
    <div style={{position: 'absolute', left: 8, right: 8, top: 18, textAlign: 'center', fontWeight: 900, fontSize: 25, color: p.c === '#8A6A3F' ? INK : p.c, lineHeight: 1.08, opacity: lk}}>{p.l}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 96, bottom: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>{children}</div>
  </div>;
};
const STemple: React.FC = () => {
  const ts = useS();
  const n = PIL.filter((p) => ts >= p.at + 0.3).length;
  const base = prog(ts, 7.47, 8.5, easeInOut) * [0, 6, 4, 2.2, 1][n] * (1 - prog(ts, 19.93, 20.4, easeOut));
  const tilt = base + 0.3 * base * Math.sin(ts * 5);
  const stable = prog(ts, 19.93, 20.3);
  const roofK = Math.min(1.05, sp(ts, 6.5, 7, 11));
  return <Sc a={I1 + 0.35} b={I2 - 0.2}>
    <WTitle at={5.89} out={10.6} kicker="LA SÉCURITÉ SANITAIRE DES ALIMENTS" kAt={6.07} kc={NV} w={[['ne', 7.47], ['repose', 7.62], ['pas', 7.98], ['uniquement', 8.16], ['sur', 8.55], ['les', 8.73], ['analyses.', 8.8]]} hl={{uniquement: RED}} fs={50} />
    <WTitle at={10.72} kicker="ELLE COMMENCE PAR" kAt={10.97} kc={GR} w={[['une', 11.41], ['bonne', 11.55], ['maîtrise', 11.73]]} hl={{maîtrise: GR}} fs={56} />
    {/* sol, puis fondation (programmes prérequis) qui glisse depuis la droite */}
    <div style={{position: 'absolute', left: 70, top: PIL_BOT, width: 940, height: 6, borderRadius: 3, background: '#C3CAD6', opacity: prog(ts, 6.4, 6.8)}} />
    <Slide at={12.21} x={70} y={PIL_BOT + 6} dx={420} dy={0}><div style={{width: 940, height: 128, borderRadius: 18, background: 'linear-gradient(180deg, #F4F6FA, #DCE2EB)', border: '4px solid #B9C2CF', boxShadow: SHADOW, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 18px', gap: 14}}>
      <div style={{fontWeight: 900, fontSize: 28, color: NV, lineHeight: 1.05, width: 250}}>Programmes prérequis<span style={{color: GR}}> (PRP)</span></div>
      {PRP.map(([l, n], i) => <SlideIn key={l} at={12.6 + i * 0.267}><div style={{width: 146, height: 96, borderRadius: 14, background: '#fff', boxShadow: '0 4px 12px rgba(14,42,92,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={54} /><div style={{fontWeight: 700, fontSize: 20, color: INK}}>{l}</div></div></SlideIn>)}
    </div></Slide>
    {/* les piliers */}
    <Pillar i={0}><Petri at={8.8} s={128} /><div style={{opacity: prog(ts, 9.0, 9.3)}}><Obj n="microscope" size={92} /></div></Pillar>
    <Pillar i={1}>{DANG.map(([l, n, at]) => <SlideIn key={l} at={at} dx={140}><div style={{position: 'relative', width: 196, height: 70, borderRadius: 14, background: '#fff', border: `3px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px', boxSizing: 'border-box'}}><Obj n={n} size={50} /><div style={{fontWeight: 700, fontSize: 21, color: INK}}>{l}</div></div></SlideIn>)}</Pillar>
    <Pillar i={2}><div style={{marginTop: 30 + 50 * Math.sin((ts - 16.77) * 3)}}><Obj n="loupe" size={120} /></div></Pillar>
    <Pillar i={3}><div style={{position: 'relative', marginTop: 20}}><Obj n="bouclier" size={130} />{ts >= 19.93 && <div style={{position: 'absolute', right: -16, bottom: -6, width: 60, height: 60, borderRadius: 30, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.08, sp(ts, 19.93, 9, 15))})`}}><DrawCheck at={19.95} s={44} /></div>}</div></Pillar>
    {/* les places vides marquées d'un « ? » tant que le toit ne repose que sur un pilier */}
    {[1, 2, 3].map((i) => ts >= 8.16 && ts < PIL[i].at && <div key={i} style={{position: 'absolute', left: PIL[i].x + 70, top: 720}}><QMark at={8.16 + (i - 1) * 0.12} x={0} y={0} s={110} ph={i} /></div>)}
    {/* le toit : la sécurité sanitaire des aliments */}
    {ts >= 6.5 && <div style={{position: 'absolute', inset: 0, transformOrigin: `${PIL[0].x + 110}px ${PIL_TOP}px`, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: cl(roofK * 1.4), transform: `translateY(${(1 - Math.min(1, roofK)) * -60}px)`}}>
        <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 0}}>
          <polygon points={`90,${ROOF_Y + 40} 540,${ROOF_Y - 50} 990,${ROOF_Y + 40}`} fill={stable > 0 ? `rgb(${Math.round(lerp(13, 46, stable))},${Math.round(lerp(43, 158, stable))},${Math.round(lerp(94, 70, stable))})` : NV} />
          <rect x={80} y={ROOF_Y + 40} width={920} height={62} rx={10} fill="#fff" stroke={stable > 0.5 ? GR : NV} strokeWidth={6} />
        </svg>
        <div style={{position: 'absolute', left: 80, width: 920, top: ROOF_Y + 50, textAlign: 'center', fontWeight: 900, fontSize: 32, letterSpacing: 2, color: stable > 0.5 ? GR : NV}}>SÉCURITÉ SANITAIRE DES ALIMENTS</div>
        {stable > 0 && <div style={{position: 'absolute', left: 540 - 34, top: ROOF_Y - 30, width: 68, height: 68, borderRadius: 34, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.08, sp(ts, 19.93, 9, 15))})`, boxShadow: `0 0 26px ${GR}`}}><DrawCheck at={20.0} s={48} /></div>}
      </div>
    </div>}
  </Sc>;
};

/* ═════════════ 02 — la méthode HACCP en 3D (hors du cadre caméra pour remplir l'écran) ═════════════ */
const S3D: React.FC = () => {
  const ts = useS();
  const veil = (a: number, b: number) => prog(ts, a, a + 0.3) * (1 - prog(ts, b, b + 0.3));
  const v = Math.max(veil(21.0, 28.6), veil(32.4, 34.0));
  return <Sc a={I2 + 0.2} b={36.2}>
    <Ligne3D ts={ts} />
    {v > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, background: 'linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.8) 66%, rgba(255,255,255,0) 100%)', opacity: v}} />}
    <WTitle at={21.07} out={24.9} kicker="PERMET DE STRUCTURER LA DÉMARCHE PRÉVENTIVE" kAt={23.12} kc={BLU} w={[['La', 21.07], ['méthode', 21.3], ['HACCP', 21.82]]} hl={{HACCP: GR}} fs={64} />
    <WTitle at={25.14} out={28.5} kicker="SUSCEPTIBLES D'AFFECTER LA SÉCURITÉ DES ALIMENTS" kAt={26.07} kc={RED} w={[['Maîtriser', 25.14], ['les', 25.58], ['dangers', 25.7]]} hl={{dangers: RED}} fs={60} />
    <WTitle at={32.4} out={33.5} kicker="CONCRÈTEMENT" kc={GR} w={[['La', 32.4], ['démarche', 32.45], ['HACCP', 32.5]]} hl={{HACCP: GR}} fs={60} />
  </Sc>;
};

/* ═════════════ 03 — le téléphone : les 7 principes, puis l'appel à commenter ═════════════ */
const PRINC = ['Analyser les dangers', 'Déterminer les CCP', 'Fixer les limites critiques', 'Surveiller les CCP', 'Prévoir les actions correctives', 'Vérifier', 'Documenter'];
const ST0 = 35.11, STP = 8 / 30, OK_AT = 36.94;
const PHONE = {x: 255, y: 470, w: 570, h: 680};
const PhoneFrame: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', left: PHONE.x, top: PHONE.y, width: PHONE.w, height: PHONE.h, borderRadius: 64, background: '#111722', padding: 14, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(13,43,94,0.35)'}}>
  <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 52, background: '#F7F9FC', overflow: 'hidden'}}>
    {children}
    <div style={{position: 'absolute', left: '50%', top: 10, width: 120, height: 26, borderRadius: 13, background: '#111722', transform: 'translateX(-50%)'}} />
  </div>
</div>;
const SPhone: React.FC = () => {
  const ts = useS();
  const lit = (i: number) => prog(ts, ST0 + i * STP, ST0 + i * STP + 0.2);
  const done = Math.max(0, Math.min(7, Math.floor((ts - ST0) / STP) + 1));
  const ok = prog(ts, OK_AT, OK_AT + 0.3);
  const scr2 = prog(ts, 37.9, 38.25);
  const posted = ts >= 39.54;
  const k0 = Math.min(1, sp(ts, 33.76, 8, 12));
  return <Sc a={I3 + 0.1} b={END - 0.05}>
    <AbsoluteFill style={{background: 'rgba(255,255,255,0.82)'}} />
    <WTitle at={33.76} out={37.8} kicker="UNIVERSNORMES QHSE" kc={GR} w={[['vous', 35.11], ['accompagne', 35.33]]} hl={{accompagne: GR}} fs={60} />
    <WTitle at={37.98} kicker="À VOUS" kc={GR} w={[['Écrivez', 37.98], ['HACCP', 38.56], ['en', 39.32], ['commentaire', 39.54]]} hl={{HACCP: GR}} fs={54} />
    <div style={{position: 'absolute', inset: 0, opacity: cl(k0 * 1.5), transform: `translateY(${(1 - k0) * 220}px) rotate(${(1 - k0) * -6}deg)`}}>
      <PhoneFrame>
        {/* écran 1 : la formation, les 7 principes */}
        <div style={{position: 'absolute', inset: 0, opacity: 1 - scr2}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 96, background: NV, display: 'flex', alignItems: 'flex-end', padding: '0 22px 12px', boxSizing: 'border-box', gap: 10}}>
            <div style={{background: '#fff', borderRadius: 10, padding: '2px 6px'}}><Img src={staticFile(LOGO)} style={{height: 30, display: 'block'}} /></div>
            <div style={{color: '#fff', fontWeight: 900, fontSize: 20, letterSpacing: 2}}>UNIVERSNORMES QHSE</div>
          </div>
          <div style={{position: 'absolute', left: 24, right: 24, top: 108, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Typed at={34.2} text="Formation HACCP" fs={34} />
            {ts >= ST0 && <div style={{transform: `scale(${Math.min(1.08, sp(ts, ST0, 9, 15)) * (ok > 0 ? 1 : 1 + 0.06 * Math.sin(ts * 10))})`, background: ok > 0.5 ? GR : ORA, color: '#fff', fontWeight: 900, fontSize: 17, letterSpacing: 1, padding: '4px 10px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 4}}>{ok > 0.5 ? <><DrawCheck at={OK_AT + 0.1} s={22} />MAÎTRISÉ</> : 'EN COURS'}</div>}
          </div>
          <div style={{position: 'absolute', left: 24, top: 158, fontWeight: 700, fontSize: 19, color: MUTE, opacity: prog(ts, 36.06, 36.4)}}>Renforcement des compétences</div>
          {PRINC.map((l, i) => { const q = lit(i); return <div key={l} style={{position: 'absolute', left: 22, right: 22, top: 194 + i * 50, height: 44, display: 'flex', alignItems: 'center', gap: 10, opacity: 0.35 + 0.65 * q}}>
            <div style={{width: 34, height: 34, borderRadius: 17, background: q > 0.5 ? GR : '#D6DDE8', color: '#fff', fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q > 0 ? Math.min(1.1, sp(ts, ST0 + i * STP, 10, 16)) : 1})`}}>{q > 0.5 ? <DrawCheck at={ST0 + i * STP + 0.08} s={24} /> : i + 1}</div>
            <div style={{fontWeight: 700, fontSize: 21, color: INK}}>{l}</div>
            {i < 6 && <div style={{position: 'absolute', left: 16, top: 36, width: 3, height: 14, background: lit(i + 1) > 0.5 ? GR : '#D6DDE8'}} />}
          </div>; })}
          <div style={{position: 'absolute', left: 20, right: 20, bottom: 18, height: 104, borderRadius: 18, background: '#fff', boxShadow: '0 4px 14px rgba(14,42,92,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
            <div style={{textAlign: 'center'}}><div style={{fontWeight: 900, fontSize: 34, color: done >= 7 ? GR : NV}}>{ts >= ST0 ? done : 0}/7</div><div style={{fontWeight: 700, fontSize: 16, color: MUTE}}>principes</div></div>
            <div style={{textAlign: 'center'}}><Gauge v={cl((ts - ST0) / (OK_AT - ST0))} c={ok > 0.5 ? GR : ORA} s={120} /><div style={{fontWeight: 700, fontSize: 16, color: MUTE, marginTop: -6}}>compétences</div></div>
          </div>
        </div>
        {/* écran 2 : les commentaires */}
        {scr2 > 0 && <div style={{position: 'absolute', inset: 0, opacity: scr2, transform: `translateX(${(1 - scr2) * 80}px)`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 96, background: '#fff', borderBottom: '2px solid #E3E8F0', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 14, boxSizing: 'border-box', fontWeight: 900, fontSize: 24, color: INK}}>Commentaires</div>
          {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 24, top: 124 + i * 92, display: 'flex', gap: 12, alignItems: 'center'}}><div style={{width: 48, height: 48, borderRadius: 24, background: ['#CBD5E1', '#D9CFC1', '#C9DCCB'][i]}} /><div><div style={{width: 180 + 60 * (i % 2), height: 14, borderRadius: 7, background: '#E3E8F0'}} /><div style={{width: 120 + 40 * i, height: 14, borderRadius: 7, background: '#EEF1F6', marginTop: 8}} /></div></div>)}
          {posted && <div style={{position: 'absolute', left: 24, top: 124 + 3 * 92, display: 'flex', gap: 12, alignItems: 'center', transform: `scale(${Math.min(1.06, sp(ts, 39.54, 9, 15))})`, transformOrigin: '0 50%'}}><div style={{width: 48, height: 48, borderRadius: 24, background: GR}} /><div style={{background: '#E9F7EC', border: `3px solid ${GR}`, borderRadius: 16, padding: '6px 16px', fontWeight: 900, fontSize: 30, color: GR}}>HACCP</div></div>}
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 22, height: 72, borderRadius: 36, background: '#fff', border: '3px solid #D6DDE8', display: 'flex', alignItems: 'center', padding: '0 10px 0 22px', boxSizing: 'border-box', justifyContent: 'space-between'}}>
            {posted ? <span style={{fontWeight: 700, fontSize: 22, color: MUTE}}>Ajouter un commentaire…</span> : <Typed at={38.56} text="HACCP" cps={10} fs={32} />}
            <div style={{width: 54, height: 54, borderRadius: 27, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ts > 39.1 && !posted ? 1 + 0.12 * Math.sin((ts - 39.1) * 14) : 1})`}}><svg width={28} height={28} viewBox="0 0 28 28"><path d="M 4 14 L 24 4 L 18 24 L 14 15 Z" fill="#fff" /></svg></div>
          </div>
        </div>}
      </PhoneFrame>
    </div>
    {/* flèche vers les commentaires (adaptation du « Lien en bio » avec flèche) */}
    {ts >= 38.56 && (() => { const k = prog(ts, 38.56, 39.1, easeOut); return <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><path d="M 830 640 C 930 600 980 700 955 800" fill="none" stroke={GR} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 2`} />{k > 0.95 && <polygon points="935,790 975,790 955,830" fill={GR} />}</svg>
      <div style={{position: 'absolute', left: 900, top: 840, transform: `scale(${Math.min(1.08, sp(ts, 39.0, 9, 15)) * (1 + 0.06 * Math.sin(ts * 8))})`}}><Obj n="bulle" size={110} /></div>
    </>; })()}
  </Sc>;
};

/* ═════════════ métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Sécurité sanitaire', at: o(I1)}, {n: '2', s: 'HACCP', at: o(I2)}, {n: '3', s: 'Accompagner', at: o(I3)}, {n: '★', s: 'À vous', at: o(37.98)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['Règlement (CE)', 'n° 852/2004, art. 5', 'Procédures fondées sur les principes HACCP'], ['ISO 22000', 'ISO 22000:2018, § 8.5', 'Maîtrise des dangers']], 'Plan de maîtrise sanitaire (PMS)'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 22000', 'ISO 22000:2018, § 8.2', 'Programmes prérequis (PRP)'], ['ISO/TS 22002-1', 'ISO/TS 22002-1:2009', 'PRP en fabrication alimentaire']], 'Programme PRP documenté'],
  [o(I2) + 1.2, o(I3) - 0.8, [['Codex Alimentarius', 'CXC 1-1969', "Principes généraux d'hygiène alimentaire : système HACCP"], ['ISO 22000', 'ISO 22000:2018, § 8.5.4', 'Plan de maîtrise des dangers']], 'Enregistrements de surveillance des CCP'],
  [o(I3) + 1.2, OUTRO_AT - 0.2, [['ISO 22000', 'ISO 22000:2018, § 7.2', 'Compétences'], ['Règlement (CE)', 'n° 852/2004, annexe II, ch. XII', 'Formation du personnel']], 'Attestations de formation HACCP'],
];
const SCENE_A = [0, I1 + 0.35, 10.72, I2 + 0.2, 25.14, L4.up0, L4.back1, I3 + 0.1, 37.98];
const IMPACT = [1.95, 3.47, 25.7];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 0.35, NV], [10.72, GR], [I2 + 0.2, BLU], [I3 + 0.1, GR]];
const SLAM: [number, string, string][] = [[1.95, 'ERREUR', RED], [21.82, 'HACCP', GR], [25.7, 'DANGER', RED], [EJECT, 'ÉCARTÉ', GR], [38.56, 'HACCP', GR]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...FOOD.map((_, i) => ({at: o(0.35 + i * 0.267 + 0.25), s: 'sfx/thud', v: 0.26})), {at: o(1.95), s: 'alarme', v: 0.12, dur: 1.6}, {at: o(4.5), s: 'tampon', v: 0.42},
  ...PIL.map((p) => ({at: o(p.at), s: 'sfx/thud', v: 0.3})), {at: o(12.21), s: 'sfx/whoosh', v: 0.25}, ...DANG.map(([, , a]) => ({at: o(a), s: 'sfx/swish', v: 0.22})), {at: o(19.93), s: 'validation', v: 0.4},
  ...LIGNE_PARTS.map((a) => ({at: o(a), s: 'sfx/whoosh', v: 0.2})), ...LIGNE_PARTS.map((a) => ({at: o(a + 0.45), s: 'sfx/click', v: 0.24})),
  {at: o(L4.run0), s: 'ambiance-usine', v: 0.2, dur: L4.up0 - L4.run0}, {at: o(L4.dang), s: 'alarme', v: 0.16, dur: 1.2}, {at: o(EJECT), s: 'cadenas', v: 0.3},
  {at: o(L4.up0), s: 'sfx/whoosh', v: 0.25}, {at: o(L4.exp0), s: 'sfx/swish', v: 0.25}, ...LIGNE_PARTS.map((_, i) => ({at: o(L4.chk0 + i * 0.27), s: 'tick', v: 0.25})), {at: o(L4.back0), s: 'sfx/swish', v: 0.25},
  ...PRINC.map((_, i) => ({at: o(ST0 + i * STP), s: 'tick', v: 0.28})), ...Array.from({length: 15}, (_, i) => ({at: o(34.2 + i / 15), s: 'sfx/click', v: 0.08})), ...Array.from({length: 5}, (_, i) => ({at: o(38.56 + i / 10), s: 'sfx/click', v: 0.1})),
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
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 190, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>SÉCURITÉ DES ALIMENTS</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 465, textAlign: 'center', fontWeight: 900, fontSize: 112, lineHeight: 1.0, color: NV}}>La méthode<br /><span style={{color: GR}}>HACCP</span></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 715, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Maîtriser les dangers des aliments</div></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', gap: 40}}>
    {DANG.map(([l, n]) => <div key={l} style={{width: 260, height: 300, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}><Obj n={n} size={150} /><div style={{fontWeight: 900, fontSize: 32, color: INK}}>{l}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1215, display: 'flex', justifyContent: 'center'}}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 30, padding: '10px 26px', boxShadow: SHADOW, border: `4px solid ${GR}`}}><Obj n="bouclier" size={80} /><div style={{fontWeight: 900, fontSize: 36, color: GR}}>PRP · dangers · CCP · compétences</div></div></div>
</CoverWipe>;

/* ═════════════ fin : « Identifier. Analyser. Maîtriser. » puis UNIVERSNORMES ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 1.1, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  const TAG: [string, number, string][] = [['Identifier.', 0.3, RED], ['Analyser.', 0.6, ORA], ['Maîtriser.', 0.9, GR]];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center', gap: 26}}>{TAG.map(([w, d, c]) => { const q = prog(t, a + d, a + d + 0.25); return <div key={w} style={{fontWeight: 900, fontSize: 64, color: c, opacity: q, transform: `translateY(${(1 - q) * 24}px) scale(${0.8 + 0.2 * Math.min(1.08, sp(t, a + d, 9, 15))})`}}>{w}</div>; })}</div>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 270, top: 500, width: 540, opacity: cl(prog(t, a + 1.1, a + 1.35)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 860, textAlign: 'center', fontWeight: 700, fontSize: 48, color: NV, opacity: prog(t, a + 1.5, a + 1.9)}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 940, display: 'flex', justifyContent: 'center', gap: 34}}>{sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 30, color: '#4A5568', opacity: prog(t, a + 1.8 + i * 0.12, a + 2.1 + i * 0.12)}}>{l}</div>)}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1020, display: 'flex', justifyContent: 'center', opacity: prog(t, a + 2.2, a + 2.5)}}><div style={{display: 'flex', alignItems: 'center', gap: 14, fontWeight: 900, fontSize: 38, color: INK}}><Obj n="bulle" size={64} />Écrivez <span style={{color: GR}}>HACCP</span> en commentaire<svg width={70} height={50} viewBox="0 0 70 50" style={{transform: `translateX(${8 * Math.sin(t * 6)}px)`}}><path d="M 4 25 L 54 25 M 38 9 L 56 25 L 38 41" fill="none" stroke={GR} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg></div></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center'}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '14px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.7))})`, opacity: cl(prog(t, a + 2.7, a + 2.9))}}>WhatsApp · UNIVERSNORMES</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1225, textAlign: 'center', fontStyle: 'italic', fontSize: 34, color: '#8A93A3', opacity: prog(t, a + 3.1, a + 3.5)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ en-tête : logo, chapitre, PDCA ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(10.72), 0], [o(I2), 1], [o(25.14), 1], [o(L4.up0), 2], [o(I3), 3]];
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


/* ═════════════ son : voix d'origine, bruitages discrets, emplacements audio (musique coupée par défaut) ═════════════ */
const SFX_GAIN = 0.25;
/** emplacements prévus par le prompt (`public/audio/haccp-maitrise-sanitaire/`) : remplacer les fichiers pour changer les sons */
const AUD = (f: string) => staticFile(`audio/haccp-maitrise-sanitaire/${f}`);
const MUSIQUE_VOLUME = 0; // règle UNIVERSNORMES : pas de musique ; mettre par exemple 0.08 et remplacer musique.m4a pour en ajouter une
const WHOOSH_AT = [o(I3), OUTRO_AT], DING_AT = [o(OK_AT), o(39.54)];
const Placeholders: React.FC = () => <>
  {MUSIQUE_VOLUME > 0 && <Sequence from={0} layout="none"><Audio src={AUD('musique.m4a')} volume={MUSIQUE_VOLUME} /></Sequence>}
  {WHOOSH_AT.map((a) => <Sequence key={`w${a}`} from={Math.round((a - 0.25) * 30)} layout="none"><Audio src={AUD('whoosh.wav')} volume={0.35 * SFX_GAIN} /></Sequence>)}
  {DING_AT.map((a) => <Sequence key={`d${a}`} from={Math.round(a * 30)} layout="none"><Audio src={AUD('ding.wav')} volume={0.5 * SFX_GAIN} /></Sequence>)}
</>;

export const HaccpMaitriseSanitaire: React.FC = () => {
  const t = useT();
  const exp = prog(t, o(L4.up0), o(L4.up0) + 0.3) * (1 - prog(t, o(L4.back0), o(L4.back0) + 0.3));
  return <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
      <SHook /><STemple />
    </Cam>
    <S3D />
    <SPhone />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(1.95), o(5.3)], [o(L4.dang - 0.2), o(EJECT + 0.6)]]} /><Glitch at={[o(3.47), o(I3), o(37.9)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    {/* zones de sécurité TikTok : métro, bandeaux et sous-titres remontés de 250 px (bas libre sur 350 px) */}
    <AbsoluteFill style={{zIndex: 99, transform: 'translateY(-250px)', opacity: 1 - exp}}><Metro st={STATIONS} from={2.8} to={OUTRO_AT} /><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    {/* en-tête descendu de 100 px (haut libre sur 150 px) */}
    <AbsoluteFill style={{zIndex: 90, transform: 'translateY(100px)'}}><Header /></AbsoluteFill>
    <AbsoluteFill style={{zIndex: 100, transform: 'translateY(-250px)'}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} lite /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-haccp-maitrise-sanitaire.m4a')} /></Sequence>
    <Placeholders />
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>;
};
