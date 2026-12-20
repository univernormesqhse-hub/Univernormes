/**
 * Aperçu (7 s) : style « coins animés ». Une grande roue de Deming (PDCA), à moitié hors cadre, tourne lentement
 * en haut à droite et en bas à gauche, avec une ombre douce ; au centre, les premières secondes de la capsule EPI
 * (texte qui s'écrit en haut, mot-clé en italique serif, objet détouré au centre).
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, Easing} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {sansFont} from '../theme';

loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-BoldItalic.ttf'), weight: '700', style: 'italic'});
const SERIF = "'Caladea', serif";
export const EPI_APERCU_FRAMES = 210;

const cl = (v: number) => Math.max(0, Math.min(1, v));
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const prog = (t: number, a: number, b: number) => ease(cl((t - a) / (b - a)));

/* roue de Deming : 4 secteurs P / D / C / A, flèches de rotation sur l'anneau, moyeu « PDCA » */
const SECT: [string, string, string, string][] = [
  ['P', 'PLANIFIER', '#1F5BD8', '#123c99'], ['D', 'RÉALISER', '#14A35A', '#0b6b3a'],
  ['C', 'VÉRIFIER', '#F2B705', '#a87a00'], ['A', 'AGIR', '#D7263D', '#8a0f1f'],
];
const arc = (r0: number, r1: number, a0: number, a1: number) => {
  const p = (r: number, a: number) => `${(r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return `M ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
};
const Deming: React.FC<{cx: number; cy: number; r: number; rot: number; id: string}> = ({cx, cy, r, rot, id}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
  <defs>
    <filter id={`${id}sh`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#0E2A5C" floodOpacity="0.35" /></filter>
    <radialGradient id={`${id}vol`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.25" /></radialGradient>
  </defs>
  <g transform={`translate(${cx} ${cy})`} filter={`url(#${id}sh)`}>
    <g transform={`rotate(${rot})`}>
      {SECT.map(([l, w, c, d], i) => { const a0 = -90 + i * 90 + 2, a1 = a0 + 86; const am = (a0 + a1) / 2; const tx = Math.cos((am * Math.PI) / 180), ty = Math.sin((am * Math.PI) / 180); return <g key={l}>
        <path d={arc(r * 0.3, r * 0.92, a0, a1)} fill={c} stroke={d} strokeWidth={4} />
        <g transform={`translate(${tx * r * 0.62} ${ty * r * 0.62}) rotate(${am + 90})`}>
          <text x={0} y={r * 0.06} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={r * 0.3} fill="#fff" stroke={d} strokeWidth={3} paintOrder="stroke">{l}</text>
          <text x={0} y={r * 0.15} textAnchor="middle" fontFamily={sansFont} fontWeight={800} fontSize={r * 0.06} letterSpacing={3} fill="#fff">{w}</text>
        </g>
        {/* flèche de sens de rotation sur l'anneau extérieur */}
        <path d={`M ${(r * 0.97 * Math.cos(((a0 + 10) * Math.PI) / 180)).toFixed(1)} ${(r * 0.97 * Math.sin(((a0 + 10) * Math.PI) / 180)).toFixed(1)} A ${r * 0.97} ${r * 0.97} 0 0 1 ${(r * 0.97 * Math.cos(((a1 - 8) * Math.PI) / 180)).toFixed(1)} ${(r * 0.97 * Math.sin(((a1 - 8) * Math.PI) / 180)).toFixed(1)}`} fill="none" stroke={d} strokeWidth={r * 0.035} strokeLinecap="round" />
        <g transform={`rotate(${a1 - 6}) translate(${r * 0.97} 0) rotate(90)`}><path d={`M ${-r * 0.05} ${r * 0.02} L 0 ${-r * 0.06} L ${r * 0.05} ${r * 0.02} Z`} fill={d} /></g>
      </g>; })}
      <circle r={r * 0.92} fill={`url(#${id}vol)`} />
      <circle r={r * 0.28} fill="#fff" stroke="#0E2A5C" strokeWidth={6} />
      <text x={0} y={r * 0.05} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={r * 0.12} fill="#0E2A5C" transform={`rotate(${-rot})`}>PDCA</text>
    </g>
  </g>
</svg>;

/* texte du haut : les mots apparaissent au rythme de la voix, le dernier en italique serif */
type Line = {a: number; b: number; words: [number, string][]; key: [number, string]};
const LINES: Line[] = [
  {a: 0.5, b: 2.6, words: [[0.56, "L'EPI,"], [1.2, 'la'], [1.32, 'protection']], key: [1.76, 'individuelle.']},
  {a: 2.7, b: 4.7, words: [[2.72, 'Alors,'], [2.92, "c'est"], [3.16, 'quoi'], [3.4, 'exactement']], key: [4.08, 'un EPI ?']},
  {a: 4.76, b: 6.9, words: [[4.76, 'Et'], [4.88, 'surtout,'], [5.4, 'ça'], [5.45, 'sert']], key: [5.68, 'quand ?']},
];
const TopText: React.FC<{t: number}> = ({t}) => <>{LINES.map((L, i) => { if (t < L.a - 0.1 || t > L.b + 0.25) return null; const o = 1 - prog(t, L.b, L.b + 0.25); const kk = prog(t, L.key[0], L.key[0] + 0.35); return <div key={i} style={{position: 'absolute', left: 90, right: 90, top: 470, textAlign: 'center', opacity: o}}>
  <div style={{fontFamily: sansFont, fontWeight: 600, fontSize: 46, color: '#111', letterSpacing: -0.5}}>{L.words.map(([a, w], k) => <span key={k} style={{opacity: t >= a ? 1 : 0.18, marginRight: 12}}>{w}</span>)}</div>
  <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 92, color: '#0E2A5C', lineHeight: 1.05, opacity: kk, transform: `translateY(${(1 - kk) * 16}px)`, filter: `blur(${(1 - kk) * 6}px)`}}>{L.key[1]}</div>
</div>; })}</>;

/* objet central détouré, qui change avec chaque phrase */
const OBJ: [number, number, string][] = [[0.5, 2.65, 'epiepc/casque-d.png'], [2.7, 4.75, 'epiepc/kit-epi2-d.png'], [4.8, 7.0, 'epiepc/gants-d.png']];
const Center: React.FC<{t: number}> = ({t}) => <>{OBJ.map(([a, b, src], i) => { if (t < a || t > b + 0.3) return null; const k = prog(t, a, a + 0.5), o = 1 - prog(t, b, b + 0.3); return <div key={i} style={{position: 'absolute', left: 240, top: 760, width: 600, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k * o, transform: `scale(${0.85 + 0.15 * k}) rotate(${Math.sin(t * 1.2) * 4}deg) translateY(${Math.sin(t * 1.6) * 10}px)`}}>
  <Img src={staticFile(src)} style={{width: 600, height: 600, objectFit: 'contain', filter: 'drop-shadow(0 30px 30px rgba(14,42,92,0.28))'}} />
</div>; })}</>;

export const EpiApercu: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const rot = t * 22;
  return <AbsoluteFill style={{background: '#FFFFFF', overflow: 'hidden'}}>
    <Deming id="dmA" cx={1050} cy={-10} r={430} rot={rot} />
    <Deming id="dmB" cx={30} cy={1930} r={430} rot={rot + 45} />
    <TopText t={t} />
    <Center t={t} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'flex-end', paddingRight: 70}}><Img src={staticFile('promo/logo.png')} style={{height: 54, opacity: 0.9}} /></div>
    <Audio src={staticFile('voix-epi-apercu.m4a')} />
  </AbsoluteFill>;
};
