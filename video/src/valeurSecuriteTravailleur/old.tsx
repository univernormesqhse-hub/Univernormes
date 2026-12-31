import React from 'react';
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import {CircleCheck, ClipboardCheck, FolderCheck} from 'lucide-react';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {cl, GOLD, GR, INK, lerp, NV, Obj, RED, sp, src} from './kit';

/**
 * Éléments repris des anciennes capsules (« méthodes risques épuré », « fonctions QHSE ») pour la capsule « Combien vaut réellement la sécurité d'un travailleur ? » :
 * ligne de métro, bandeaux de références + preuve à garder, sous-titres à mot-clé, barre de progression,
 * caméra (travelling, bascule, secousse), fuite de lumière, contour néon, onde de choc, vignette, glitch,
 * mots-chocs, écart d'audit, question de l'auditeur, fiche réflexe, mini-quiz, extinction cathodique.
 * Tous les temps sont en temps vidéo (`useT`).
 */
const NBK = '#111';
const MONO = '"JetBrains Mono", "IBM Plex Mono", "DejaVu Sans Mono", monospace';
const YEL = '#F5C400', VIO = '#7A3EB1';
const eo3 = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const atOut = (t: number, out?: number) => (out === undefined ? 1 : 1 - prog(t, out, out + 0.3, easeIn));
const nb = (bg = '#fff', sh = 8): React.CSSProperties => ({background: bg, border: `4px solid ${NBK}`, borderRadius: 18, boxShadow: `${sh}px ${sh}px 0 ${NBK}`, boxSizing: 'border-box'});
const STRIPES = (w: number) => `repeating-linear-gradient(45deg, ${RED} 0 ${w}px, #FFFFFF ${w}px ${w * 2}px)`;
export const LINE_C = [NV, '#1F5BD8', '#F28C28', GOLD, '#14A35A', VIO, RED, GR, '#0D8A9E', '#2E9E46'];

/* ═════════════ ligne de métro (bas de l'écran) ═════════════ */
export type Station = {n: string; s: string; at: number};
export const Metro: React.FC<{st: Station[]; from: number; to: number}> = ({st, from, to}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const cur = st.reduce((a, x, k) => (t >= x.at ? k : a), -1);
  const sx = (k: number) => 80 + k * (800 / (st.length - 1));
  const mv = cur <= 0 ? 1 : prog(t, st[cur].at - 0.8, st[cur].at, easeInOut);
  const tx = cur < 0 ? sx(0) - 50 : cur === 0 ? sx(0) : lerp(sx(cur - 1), sx(cur), mv);
  const o = prog(t, from, from + 0.5) * (1 - prog(t, to - 0.3, to));
  return <div style={{position: 'absolute', left: 60, top: 1400, width: 960, height: 104, zIndex: 30, opacity: o, background: 'rgba(255,255,255,0.95)', border: `4px solid ${INK}`, borderRadius: 20, boxShadow: `5px 5px 0 ${NV}`, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 80, right: 80, top: 30, height: 12, borderRadius: 6, background: `linear-gradient(90deg, ${LINE_C.join(', ')})`}} />
    {st.map((x, k) => { const on = k <= cur; return <div key={k} style={{position: 'absolute', left: sx(k) - 18, top: 18, width: 36, height: 36, borderRadius: 18, background: on ? `radial-gradient(circle at 35% 30%, #fff, ${LINE_C[k]})` : '#fff', border: `4px solid ${on ? INK : '#9FB3CC'}`, boxSizing: 'border-box', color: on ? '#fff' : INK, fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: k === cur ? `0 0 18px ${LINE_C[k]}` : 'none'}}>{x.n}</div>; })}
    {st.map((x, k) => <div key={`l${k}`} style={{position: 'absolute', left: sx(k) - 62, width: 124, top: 60, textAlign: 'center', fontWeight: 900, fontSize: 15, color: k === cur ? LINE_C[k] : '#8C96A6'}}>{x.s}</div>)}
    {cur >= 0 && <Img src={staticFile('metroiso-gen/metro/rame-dessus.png')} style={{position: 'absolute', left: tx - 50, top: 18, width: 100, height: 34, filter: 'drop-shadow(0 0 8px rgba(120,180,255,0.9))'}} />}
  </div>;
};

/* ═════════════ bandeaux de références + preuve à garder ═════════════ */
export type Ref = [string, string, string];
const TAGC: Record<string, string> = {'ISO 45001': '#FFB37A', 'ISO 9001': '#9EC5FF', 'ISO 14001': '#9BE3C4', 'ISO 19011': '#D9C2F0', 'ISO 22000': '#F5D58A', 'NF C 18-510': '#FFE07A', 'IEC 60812': '#BFEFD0', 'Code du travail': '#FFC9D6', 'ISO 12100': '#C9E7FF', CLP: '#FFD6A5', REACH: '#B5EAD7', OIT: '#C8D7FF', 'Sécurité sociale': '#E2D4B7'};
export const Bands: React.FC<{bands: [number, number, Ref[], string][]}> = ({bands}) => {
  const t = useT();
  const b = bands.find(([a, e]) => t >= a && t < e);
  if (!b) return null;
  const [a, e, refs, pf] = b;
  const LH = 46, GAP = 6, BOT = 1612, n = refs.length;
  const o = 1 - prog(t, e - 0.25, e);
  const pk = eo3((t - a - 0.6) / 0.4);
  return <>
    <div style={{position: 'absolute', right: 30, top: BOT - n * (LH + GAP) - 44, zIndex: 72, opacity: o * pk, transform: `translateY(${(1 - pk) * 20}px)`, display: 'flex', alignItems: 'center', gap: 8, background: '#FFF6D6', border: `3px solid ${NBK}`, borderRadius: 10, padding: '4px 12px', boxShadow: `4px 4px 0 ${GR}`, fontWeight: 800, fontSize: 18, color: INK}}><FolderCheck size={24} color={GR} strokeWidth={2} /><span style={{fontFamily: MONO, fontSize: 13, color: GR, letterSpacing: 1}}>PREUVE À GARDER</span>{pf}</div>
    {refs.map(([tag, ref, sub], i) => {
      const k = eo3((t - a - i * 0.18) / 0.5);
      const sweep = prog(t, a + 0.4 + i * 0.18, a + 1.3 + i * 0.18, easeInOut);
      return <div key={i} style={{position: 'absolute', left: 30 - (1 - k) * 1100, top: BOT - (n - i) * (LH + GAP), width: 1020, height: LH, zIndex: 72, opacity: o, display: 'flex', alignItems: 'stretch', filter: 'drop-shadow(4px 4px 0 rgba(0,0,0,0.35))'}}>
        <div style={{width: 22, flexShrink: 0, background: STRIPES(8), borderRadius: '9px 0 0 9px', border: `3px solid ${NBK}`, borderRight: 'none'}} />
        <div style={{flex: 1, minWidth: 0, background: NV, border: `3px solid ${NBK}`, borderLeft: 'none', borderRadius: '0 10px 10px 0', padding: '0 14px 0 12px', display: 'flex', alignItems: 'center', gap: 12, position: 'relative', overflow: 'hidden'}}>
          <div style={{flexShrink: 0, background: TAGC[tag] ?? '#ddd', border: `2px solid ${NBK}`, borderRadius: 4, padding: '2px 8px', fontFamily: MONO, fontWeight: 800, fontSize: 15, letterSpacing: 2, color: NBK}}>{tag}</div>
          <div style={{flexShrink: 0, fontWeight: 700, fontSize: 17, color: '#E6ECF7', whiteSpace: 'nowrap'}}>{ref}</div>
          <div style={{minWidth: 0, fontWeight: 900, fontSize: 18, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{sub}</div>
          <div style={{position: 'absolute', top: 0, bottom: 0, width: 80, left: -100 + sweep * 1200, background: 'linear-gradient(90deg, rgba(255,217,102,0), rgba(255,217,102,0.45), rgba(255,217,102,0))', transform: 'skewX(-20deg)'}} />
        </div>
      </div>;
    })}
  </>;
};

/* ═════════════ sous-titres : phrase en gras + dernier mot en grand italique ═════════════ */
export const KeyCaptions: React.FC<{caps: {text: string; start: number; end: number; w: number[]}[]; from: number; to: number}> = ({caps, from, to}) => {
  const t = useT() + 0.15;
  if (t < from || t > to) return null;
  const cap = caps.find((c, i) => t >= c.start && t < Math.min(c.end + 0.2, caps[i + 1]?.start ?? 1e9));
  if (!cap) return null;
  const words = cap.text.split(' ');
  const core = (w: string) => w.replace(/[.,?:;!…»«\u00a0]+/g, '');
  const hasKey = words.length >= 2 && core(words[words.length - 1]).length >= 4;
  const body = hasKey ? words.slice(0, -1) : words;
  const at = words.map((_, i) => cap.w[i] ?? cap.start);
  const k0 = prog(t, cap.start, cap.start + 0.2, easeOut);
  const kk = hasKey ? prog(t, at[words.length - 1] - 0.05, at[words.length - 1] + 0.3, easeOut) : 0;
  const halo = '0 0 14px #fff, 0 0 28px #fff, 0 0 4px #fff';
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1628, textAlign: 'center', opacity: k0}}>
    {body.length > 0 && <div style={{fontWeight: 700, fontSize: 46, letterSpacing: -0.5, lineHeight: 1.2, textShadow: halo}}>{body.map((w, i) => <span key={i} style={{color: t >= at[i] ? '#111' : '#C4C9D2', marginRight: 12}}>{w}</span>)}</div>}
    {hasKey && <div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 84, lineHeight: 1.05, color: NV, opacity: kk, transform: `translateY(${(1 - kk) * 14}px)`, filter: `blur(${(1 - kk) * 6}px)`, textShadow: halo}}>{words[words.length - 1]}</div>}
  </div>;
};

/* ═════════════ barre de progression multicolore (bas du cadre) ═════════════ */
export const Progress: React.FC<{end: number}> = ({end}) => {
  const t = useT();
  if (t > end) return null;
  return <div style={{position: 'absolute', left: 44, top: 1872, width: 992, height: 10, borderRadius: 5, background: 'rgba(20,20,20,0.12)', zIndex: 119, overflow: 'hidden'}}><div style={{width: `${Math.min(1, t / end) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${LINE_C.join(', ')})`, backgroundSize: '992px 10px'}} /></div>;
};

/* ═════════════ caméra : travelling lent par scène, bascule à l'entrée, secousse aux impacts ═════════════ */
const decay = (t: number, a: number, d: number) => (t < a || t > a + d ? 0 : 1 - (t - a) / d);
export const Cam: React.FC<{scenes: number[]; impacts: number[]; end: number; base?: number; children: React.ReactNode}> = ({scenes, impacts, end, base = 1, children}) => {
  const t = useT();
  let sx = 0, sy = 0;
  impacts.forEach((a, i) => { const d = decay(t, a, 0.38); if (d > 0) { const u = t - a; sx += Math.sin(u * 70 + i) * 11 * d; sy += Math.cos(u * 55 + i * 2) * 8 * d; } });
  const si = scenes.reduce((acc, a, k) => (t >= a ? k : acc), -1);
  const s0 = si >= 0 ? scenes[si] : 0, s1 = si >= 0 && si + 1 < scenes.length ? scenes[si + 1] : end;
  const dolly = si >= 0 ? 1 + 0.028 * prog(t, s0, s1, (v: number) => v) : 1;
  const tilt = si >= 0 ? (1 - prog(t, s0, s0 + 0.5, easeOut)) * 8 : 0;
  return <AbsoluteFill style={{transformOrigin: '540px 500px', transform: `perspective(1800px) rotateX(${tilt}deg) translate(${sx}px, ${sy}px) scale(${base * dolly})`}}>{children}</AbsoluteFill>;
};
/* fuite de lumière chaude en diagonale à l'entrée d'une scène */
export const Leak: React.FC<{at: number[]}> = ({at}) => {
  const t = useT();
  const a = at.find((x) => t >= x && t < x + 0.9);
  if (a === undefined) return null;
  const q = (t - a) / 0.9;
  return <AbsoluteFill style={{zIndex: 33, pointerEvents: 'none', mixBlendMode: 'screen', opacity: Math.sin(q * Math.PI) * 0.85, background: `linear-gradient(115deg, transparent ${q * 140 - 40}%, rgba(255,196,110,0.55) ${q * 140 - 20}%, rgba(255,240,200,0.7) ${q * 140 - 12}%, rgba(255,150,90,0.35) ${q * 140 - 4}%, transparent ${q * 140 + 10}%)`}} />;
};
/* contour néon qui se trace autour de la zone de contenu */
export const Neon: React.FC<{at: [number, string][]}> = ({at}) => {
  const t = useT();
  const w = at.find(([a]) => t >= a && t < a + 1.1);
  if (!w) return null;
  const [a, c] = w;
  const q = prog(t, a, a + 0.55, easeInOut), out = prog(t, a + 0.75, a + 1.1, easeIn);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none', opacity: 1 - out, filter: `drop-shadow(0 0 10px ${c}) drop-shadow(0 0 22px ${c})`}}><rect x={52} y={248} width={976} height={1136} rx={36} fill="none" stroke={c} strokeWidth={6} pathLength={1} strokeDasharray={`${q} 1`} /></svg>;
};
/* onde de choc plein écran aux impacts */
export const Shock: React.FC<{at: number[]}> = ({at}) => {
  const t = useT();
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none'}}>{at.map((a, i) => { const u = t - a; if (u < 0 || u > 0.6) return null; const q = u / 0.6; return <circle key={i} cx={540} cy={860} r={80 + q * 900} fill="none" stroke={LINE_C[i % LINE_C.length]} strokeWidth={26 * (1 - q)} opacity={0.35 * (1 - q)} />; })}</svg>;
};
/* vignette : les bords rougissent sur les moments de danger */
export const Vignette: React.FC<{danger: [number, number][]}> = ({danger}) => {
  const t = useT();
  const d = danger.reduce((m, [a, b]) => Math.max(m, prog(t, a, a + 0.2) * (1 - prog(t, b - 0.3, b))), 0);
  return <AbsoluteFill style={{zIndex: 32, pointerEvents: 'none', background: `radial-gradient(ellipse 75% 60% at 50% 50%, transparent 55%, rgba(${Math.round(lerp(20, 215, d))},${Math.round(lerp(30, 38, d))},${Math.round(lerp(60, 61, d))},${0.08 + 0.25 * d}) 100%)`}} />;
};
/* glitch numérique en tranches */
export const Glitch: React.FC<{at: number[]}> = ({at}) => {
  const t = useT();
  const g = at.reduce((m, a) => Math.max(m, decay(t, a, 0.3)), 0);
  if (g <= 0) return null;
  const f = Math.floor(t * 30);
  return <AbsoluteFill style={{zIndex: 37, pointerEvents: 'none'}}>{Array.from({length: 9}, (_, i) => { const y = 400 + random(`gy${f}${i}`) * 900, h = 8 + random(`gh${f}${i}`) * 50; const dx = (random(`gx${f}${i}`) - 0.5) * 120 * g; return <div key={i} style={{position: 'absolute', left: dx, top: y, width: 1080, height: h, background: i % 2 ? 'rgba(0,220,255,0.28)' : 'rgba(255,40,80,0.28)', mixBlendMode: 'multiply'}} />; })}</AbsoluteFill>;
};
/* mot-choc cinétique plein écran */
export const Slam: React.FC<{w: [number, string, string][]}> = ({w}) => {
  const t = useT();
  const ghost = w.find(([a]) => t >= a + 0.3 && t < a + 0.95);
  const cur = w.find(([a]) => t >= a && t < a + 0.42);
  const g = ghost ? (() => { const [a, l, c] = ghost; const q = prog(t, a + 0.3, a + 0.95, easeOut); return <AbsoluteFill key="g" style={{zIndex: 37, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{fontWeight: 900, fontSize: Math.min(170, 1500 / l.length), letterSpacing: 4, color: 'transparent', WebkitTextStroke: `3px ${c}`, transform: `scale(${1 + 0.35 * q})`, opacity: 0.55 * (1 - q), marginTop: -120}}>{l}</div></AbsoluteFill>; })() : null;
  if (!cur) return g;
  const [a, l, c] = cur;
  const inn = prog(t, a, a + 0.1, easeOut), out = prog(t, a + 0.27, a + 0.42, easeIn);
  return <>{g}<AbsoluteFill style={{zIndex: 38, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{fontWeight: 900, fontSize: Math.min(170, 1500 / l.length), letterSpacing: 4, color: '#fff', WebkitTextStroke: `6px ${NBK}`, textShadow: `10px 10px 0 ${c}, 20px 20px 0 ${NBK}`, transform: `translateY(${-out * 420}px) scale(${lerp(2.3, 1, inn) * (1 - 0.5 * out)}) skewX(${-8 + 8 * inn}deg)`, filter: `blur(${(1 - inn) * 10}px)`, opacity: inn * (1 - out), marginTop: -120}}>{l}</div></AbsoluteFill></>;
};
/* lignes de vitesse radiales */
export const Speed: React.FC<{w: [number, number, number, number][]}> = ({w}) => {
  const t = useT();
  const s = w.find(([a, b]) => t >= a && t < b);
  if (!s) return null;
  const [a, b, cx, cy] = s;
  const q = Math.sin(((t - a) / (b - a)) * Math.PI);
  const f = Math.floor(t * 30);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none', opacity: 0.45 * q}}>{Array.from({length: 46}, (_, i) => { const ang = random(`sa${f}${i}`) * Math.PI * 2; const r0 = 260 + random(`sr${f}${i}`) * 200, r1 = r0 + 200 + random(`sl${f}${i}`) * 300; return <line key={i} x1={cx + Math.cos(ang) * r0} y1={cy + Math.sin(ang) * r0} x2={cx + Math.cos(ang) * r1} y2={cy + Math.sin(ang) * r1} stroke={NV} strokeWidth={3 + (i % 3) * 2} strokeLinecap="round" />; })}</svg>;
};
/* extinction façon écran cathodique */
export const CrtOff: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = (t - at) / 0.55;
  if (k < 0 || k > 1.25) return null;
  const sy = k < 0.55 ? 1 - (k / 0.55) * 0.995 : 0.005;
  const sx = k < 0.55 ? 1 : Math.max(0, 1 - (k - 0.55) / 0.45);
  return <AbsoluteFill style={{zIndex: 79, pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: '#000', opacity: Math.min(1, k * 1.6) * 0.92}} />
    <div style={{position: 'absolute', left: 540 - 540 * sx, top: 960 - 960 * sy, width: 1080 * sx, height: Math.max(4, 1920 * sy), background: '#fff', boxShadow: '0 0 40px #fff, 0 0 90px #9DE7FF', opacity: k < 1 ? 1 : 1 - (k - 1) * 4, borderRadius: k > 0.55 ? 4 : 0}} />
  </AbsoluteFill>;
};

/* ═════════════ numéro de partie rempli d'une photo (dérive lente + reflet) ═════════════ */
export const PhotoNum: React.FC<{ch: string; photo: string; size: number; c: string; seed?: number}> = ({ch, photo, size, c, seed = 0}) => {
  const t = useT();
  const px = 50 + Math.sin(t * 1.1 + seed) * 22, py = 45 + Math.cos(t * 0.8 + seed) * 14;
  const sweep = ((t * 0.55 + seed * 0.3) % 1.6) - 0.3;
  const [s] = src(photo);
  return <div style={{position: 'relative', fontWeight: 900, fontSize: size, lineHeight: 0.92, letterSpacing: -4}}>
    <span style={{position: 'absolute', left: 0, top: 0, color: 'transparent', WebkitTextStroke: `${size * 0.03}px ${c}`}}>{ch}</span>
    <span style={{position: 'relative', color: 'transparent', backgroundImage: `url(${staticFile(s)})`, backgroundSize: '220% auto', backgroundPosition: `${px}% ${py}%`, WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>{ch}</span>
    <span style={{position: 'absolute', left: 0, top: 0, color: 'transparent', backgroundImage: `linear-gradient(105deg, transparent ${sweep * 100 - 12}%, rgba(255,255,255,0.75) ${sweep * 100}%, transparent ${sweep * 100 + 12}%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>{ch}</span>
  </div>;
};

/* ═════════════ sur le terrain : écart d'audit (tampon) + question de l'auditeur ═════════════ */
export const AuditStamp: React.FC<{x: number; y: number; at: number; cls: string; clause: string; out?: number}> = ({x, y, at, cls, clause, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const q = prog(t, at, at + 0.22, easeIn), s = lerp(2.2, 1, q);
  return <div style={{position: 'absolute', left: x - 340, top: y - 90, width: 680, zIndex: 30, opacity: Math.min(q * 1.4, 1) * atOut(t, out), transform: `rotate(-8deg) scale(${s})`}}>
    <div style={{border: `9px double ${RED}`, borderRadius: 16, padding: '12px 20px', background: 'rgba(255,255,255,0.9)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 4, color: RED}}>ÉCART D'AUDIT</div>
      <div style={{fontWeight: 900, fontSize: 50, color: RED, lineHeight: 1.05}}>{cls}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: RED}}>{clause}</div>
    </div>
  </div>;
};
export const AuditorAsk: React.FC<{y: number; at: number; out: number; q: string; clause: string}> = ({y, at, out, q, clause}) => {
  const t = useT();
  if (t < at || t > out + 0.3) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const n = Math.floor(q.length * prog(t, at + 0.3, at + 1.8));
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 12, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '10% 100%'}}>
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>
      <div style={{width: 92, height: 92, borderRadius: 46, background: NV, border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><ClipboardCheck size={48} color={YEL} strokeWidth={2} /></div>
      <div style={{...nb('#FFF6D6', 6), boxShadow: `7px 7px 0 ${NV}`, padding: '12px 20px', borderBottomLeftRadius: 0, flex: 1}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 16, letterSpacing: 2, color: '#1F5BD8'}}>CE QUE L'AUDITEUR VA VOUS DEMANDER</div>
        <div style={{fontWeight: 900, fontSize: 32, color: INK, lineHeight: 1.2, minHeight: 78}}>« {q.slice(0, n)}{n < q.length ? '' : ' »'}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 14, color: '#5d6675', marginTop: 4}}>{clause}</div>
      </div>
    </div>
  </div>;
};

/* ═════════════ fiche réflexe : danger, risque, dommage ═════════════ */
export const Fiche: React.FC<{at: number; y?: number}> = ({at, y = 330}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const rows: [string, string, string, string, string][] = [
    ['LE DANGER', 'La source du dommage', 'Machine, produit toxique, électricité, sol glissant, hauteur', 'insigne-danger', '#C62828'],
    ['LE RISQUE', 'Probabilité et gravité', 'Exposition, circonstances, efficacité des mesures', 'insigne-risque', '#F28C28'],
    ['LE DOMMAGE', 'La conséquence', 'Blessure, intoxication, brûlure, dégâts matériels, pollution', 'insigne-dommage', '#7A3EB1'],
    ['LA DÉMARCHE', 'Identifier, analyser, évaluer, agir', "Supprimer le danger d'abord, les EPI en complément", 'tableau-amdec', NV],
    ['À ÉVITER', "Pas d'accident ≠ pas de risque", 'Une situation dangereuse peut durer des mois', 'tampon-nc', GOLD],
    ['LA CLÉ', 'Distinguer pour bien prévenir', 'Le point de départ de la maîtrise des risques', 'bouclier', GR],
  ];
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, zIndex: 20, transform: `scale(${k})`}}>
    <div style={{...nb('#fff', 7), boxShadow: `10px 10px 0 ${NV}`, overflow: 'hidden'}}>
      <div style={{background: NV, padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: YEL}}>FICHE RÉFLEXE</div><div style={{fontWeight: 900, fontSize: 38, color: '#fff'}}>Danger, risque et dommage</div></div>
        <Img src={staticFile('promo/logo.png')} style={{height: 56, background: '#fff', borderRadius: 12, padding: 6}} />
      </div>
      {rows.map(([tag, l, ref, n, c], i) => { const kk = prog(t, at + 0.3 + i * 0.12, at + 0.6 + i * 0.12, easeOut); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 20px', borderTop: i ? '2px dashed #C9C3B3' : 'none', background: i === 5 ? '#E8F5EB' : 'transparent', opacity: kk, transform: `translateX(${(1 - kk) * 50}px)`}}>
        <div style={{width: 120, fontFamily: MONO, fontWeight: 800, fontSize: 15, color: c, letterSpacing: 0.5}}>{tag}</div>
        <Obj n={n} size={66} />
        <div><div style={{fontWeight: 900, fontSize: 29, color: INK, lineHeight: 1.1}}>{l}</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 15, color: '#5d6675'}}>{ref}</div></div>
      </div>; })}
    </div>
  </div>;
};

/* ═════════════ mini-quiz avec compte à rebours ═════════════ */
export const Quiz: React.FC<{at: number; go: number; ans: number; out: number; q: string; opts: [string, string, string][]; ok: string; refl: string; y?: number}> = ({at, go, ans, out, q, opts, ok: good, refl, y = 360}) => {
  const t = useT();
  if (t < at || t > out + 0.3) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12)), rev = t >= ans;
  const left = Math.max(0, Math.ceil(3 - (t - go)));
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 10, opacity: atOut(t, out), transform: `scale(${k})`}}>
    <div style={{...nb('#fff', 6), boxShadow: `8px 8px 0 ${VIO}`, overflow: 'hidden'}}>
      <div style={{background: VIO, color: '#fff', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3}}><span>MINI-QUIZ</span><span style={{fontSize: 16}}>RÉPONDEZ EN COMMENTAIRE</span></div>
      <div style={{padding: '18px 24px 8px', fontWeight: 900, fontSize: 36, color: INK, lineHeight: 1.18}}>{q}</div>
      {opts.map(([l, v, c], i) => { const ok = rev && l === good, bad = rev && l !== good; const kk = prog(t, at + 0.4 + i * 0.2, at + 0.7 + i * 0.2, easeOut); return <div key={l} style={{margin: '12px 24px', ...nb(ok ? GR : '#F5F3EC', 5), display: 'flex', alignItems: 'center', gap: 16, padding: '10px 16px', opacity: kk * (bad ? 0.45 : 1), transform: `translateX(${(1 - kk) * -60}px) scale(${ok ? 1 + 0.04 * Math.sin(Math.min(1, (t - ans) / 0.3) * Math.PI) : 1})`}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: ok ? '#fff' : NV, color: ok ? GR : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 28}}>{l}</div>
        <div style={{width: 18, height: 52, borderRadius: 6, background: ok ? '#fff' : c}} />
        <div style={{fontWeight: 900, fontSize: 40, color: ok ? '#fff' : INK}}>{v}</div>
        {ok && <div style={{marginLeft: 'auto'}}><CircleCheck size={42} color="#fff" strokeWidth={2.2} /></div>}
      </div>; })}
      <div style={{height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '0 24px'}}>
        {!rev && t >= go && <><div style={{width: 64, height: 64, borderRadius: 32, border: `6px solid ${VIO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 36, color: VIO, transform: `scale(${1 + 0.15 * (1 - ((t - go) % 1))})`}}>{left}</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: VIO}}>À VOUS…</div></>}
        {rev && <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: GR, textAlign: 'center'}}>Réponse {good} · {refl}</div>}
      </div>
    </div>
  </div>;
};
