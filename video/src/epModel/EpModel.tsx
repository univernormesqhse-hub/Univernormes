import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';

/**
 * Habillage du modèle UNIVERSNORMES récent (« version épurée »), partagé entre capsules :
 * police Cambria / Caladea, bordure barrière jaune et noire, logo + panneau PDCA, roues de Deming dans les coins,
 * transition « Iris de Deming » (numéro vide = logo), essuyage en biais de la couverture.
 */
export const LOGO = 'promo/logo.png';
const NBK = '#111', INK = '#14213D', TO_GOLD = '#D4A017';
const cl = (v: number) => Math.max(0, Math.min(1, v));
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Regular.ttf'), weight: '400'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Bold.ttf'), weight: '700'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Italic.ttf'), weight: '400', style: 'italic'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-BoldItalic.ttf'), weight: '700', style: 'italic'});
export const SERIF = "Cambria, 'Caladea', Georgia, serif";
/** À poser une fois sous un conteneur `className="cambria"` : impose la police du modèle à tout le texte. */
export const CAMBRIA_CSS = ".cambria, .cambria * { font-family: Cambria, 'Caladea', Georgia, serif !important; }";

/* ═════════════ en-tête : logo + panneau PDCA ═════════════ */
export const AT_PDCA_L = [['P', 'PLANIFIER', '#1F5BD8'], ['D', 'FAIRE', '#14A35A'], ['C', 'VÉRIFIER', '#F28C28'], ['A', 'AGIR', '#D7263D']] as const;
export const ModelHeader: React.FC<{pdca: [number, number][]; logoAt: number; pdcaAt: number; outroAt: number}> = ({pdca, logoAt, pdcaAt, outroAt}) => {
  const t = useT();
  if (t > outroAt) return null;
  const lo = prog(t, logoAt, logoAt + 0.2);
  const po = prog(t, pdcaAt, pdcaAt + 0.5);
  let cur = 0, since = 0;
  pdca.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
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

const EP_DM: [string, string, string, string][] = [
  ['P', 'PLANIFIER', '#1F5BD8', '#123c99'], ['D', 'RÉALISER', '#14A35A', '#0b6b3a'],
  ['C', 'VÉRIFIER', '#F2B705', '#a87a00'], ['A', 'AGIR', '#D7263D', '#8a0f1f'],
];
const epArc = (r0: number, r1: number, a0: number, a1: number) => {
  const p = (r: number, a: number) => `${(r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return `M ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
};
export const EpDeming: React.FC<{cx: number; cy: number; r: number; rot: number; id: string}> = ({cx, cy, r, rot, id}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
  <defs>
    <filter id={`${id}sh`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#0E2A5C" floodOpacity="0.35" /></filter>
    <radialGradient id={`${id}vol`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.25" /></radialGradient>
  </defs>
  <g transform={`translate(${cx} ${cy})`} filter={`url(#${id}sh)`}>
    <g transform={`rotate(${rot})`}>
      {EP_DM.map(([l, w, c, d], i) => { const a0 = -90 + i * 90 + 2, a1 = a0 + 86; const am = (a0 + a1) / 2; const tx = Math.cos((am * Math.PI) / 180), ty = Math.sin((am * Math.PI) / 180); return <g key={l}>
        <path d={epArc(r * 0.3, r * 0.92, a0, a1)} fill={c} stroke={d} strokeWidth={4} />
        <g transform={`translate(${tx * r * 0.62} ${ty * r * 0.62}) rotate(${am + 90})`}>
          <text x={0} y={r * 0.06} textAnchor="middle" fontWeight={900} fontSize={r * 0.3} fill="#fff" stroke={d} strokeWidth={3} paintOrder="stroke">{l}</text>
          <text x={0} y={r * 0.15} textAnchor="middle" fontWeight={800} fontSize={r * 0.06} letterSpacing={3} fill="#fff">{w}</text>
        </g>
        <path d={`M ${(r * 0.97 * Math.cos(((a0 + 10) * Math.PI) / 180)).toFixed(1)} ${(r * 0.97 * Math.sin(((a0 + 10) * Math.PI) / 180)).toFixed(1)} A ${r * 0.97} ${r * 0.97} 0 0 1 ${(r * 0.97 * Math.cos(((a1 - 8) * Math.PI) / 180)).toFixed(1)} ${(r * 0.97 * Math.sin(((a1 - 8) * Math.PI) / 180)).toFixed(1)}`} fill="none" stroke={d} strokeWidth={r * 0.035} strokeLinecap="round" />
        <g transform={`rotate(${a1 - 6}) translate(${r * 0.97} 0) rotate(90)`}><path d={`M ${-r * 0.05} ${r * 0.02} L 0 ${-r * 0.06} L ${r * 0.05} ${r * 0.02} Z`} fill={d} /></g>
      </g>; })}
      <circle r={r * 0.92} fill={`url(#${id}vol)`} />
      <circle r={r * 0.28} fill="#fff" stroke="#0E2A5C" strokeWidth={6} />
      <text x={0} y={r * 0.05} textAnchor="middle" fontWeight={900} fontSize={r * 0.12} fill="#0E2A5C" transform={`rotate(${-rot})`}>PDCA</text>
    </g>
  </g>
</svg>;
export const EpCorners: React.FC<{outroAt: number}> = ({outroAt}) => {
  const t = useT();
  const q = prog(t, 2.6, 3.2) * (1 - prog(t, outroAt - 0.3, outroAt));
  if (q <= 0) return null;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: q, pointerEvents: 'none'}}>
    <EpDeming id="ecA" cx={1050} cy={30} r={275} rot={t * 22} />
    <EpDeming id="ecB" cx={30} cy={1890} r={275} rot={t * 22 + 45} />
  </div>;
};
export const HazardFrame: React.FC = () => {
  const B = 26;
  const stripes = 'repeating-linear-gradient(45deg, #F6C744 0px, #F6C744 26px, #141414 26px, #141414 52px)';
  const side = (x: number, y: number, w: number, h: number) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 40%, rgba(0,0,0,0.12)), ${stripes}`, backgroundSize: '1080px 1920px', backgroundPosition: `${-x}px ${-y}px`}} />;
  return <AbsoluteFill style={{pointerEvents: 'none', zIndex: 120}}>
    {side(0, 0, 1080, B)}{side(0, 1920 - B, 1080, B)}{side(0, B, B, 1920 - 2 * B)}{side(1080 - B, B, B, 1920 - 2 * B)}
    <div style={{position: 'absolute', left: B, top: B, width: 1080 - 2 * B, height: 1920 - 2 * B, boxSizing: 'border-box', border: '3px solid #141414', boxShadow: 'inset 0 0 18px rgba(0,0,0,0.25)'}} />
  </AbsoluteFill>;
};


/* ═════════════ transition « Iris de Deming » ═════════════ */
const DT_Q: [string, string, string, string][] = [
  ['P', 'PLANIFIER', '#3C7BFF', '#163FA8'], ['D', 'RÉALISER', '#22C274', '#0A6E3C'],
  ['C', 'VÉRIFIER', '#FFC928', '#B07D00'], ['A', 'AGIR', '#F0405A', '#8E1023'],
];
const dtExpoOut = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const dtExpoInOut = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2);
const dtPt = (r: number, a: number) => `${(540 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(960 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const dtSeg = (r0: number, r1: number, a0: number, a1: number) => `M ${dtPt(r1, a0)} A ${r1} ${r1} 0 0 1 ${dtPt(r1, a1)} L ${dtPt(r0, a1)} A ${r0} ${r0} 0 0 0 ${dtPt(r0, a0)} Z`;
const dtHole = (r: number) => `M -10 -10 H 1090 V 1930 H -10 Z M ${540 + r} 960 A ${r} ${r} 0 1 0 ${540 - r} 960 A ${r} ${r} 0 1 0 ${540 + r} 960 Z`;
const dtRnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
/** Iris de Deming : items = [ancre, numéro, titre, '', quart mis en avant] ; numéro vide → logo. Bruitages inclus. */
/** `samples` : images du flou de mouvement (14 par défaut) ; `lite` : sans halos ni ombres SVG (rendu beaucoup plus léger pour le navigateur) */
export const DemingTransition: React.FC<{items: [number, string, string, string, number][]; label?: string; sfx?: boolean; samples?: number; lite?: boolean}> = ({items, label = 'PARTIE', sfx = true, samples = 14, lite = false}) => {
  const t = useT();
  const cues = sfx ? items.flatMap(([a]) => [
    {at: a - 0.7, s: 'soft-whoosh', v: 0.2, dur: 1},
    ...[0, 1, 2, 3].map((i) => ({at: a - 0.42 + i * 0.07, s: 'sfx/click', v: 0.07})),
    {at: a - 0.12, s: 'sfx/thud', v: 0.13},
    {at: a + 0.52, s: 'sfx/whoosh', v: 0.12},
  ]) : [];
  const cur = items.find(([a]) => t >= a - 0.7 && t <= a + 1.1);
  const moving = cur ? (t < cur[0] - 0.08 || t > cur[0] + 0.46) : false;
  return <>{sfx && <SoundDesign cues={cues} />}{cur && (moving ? <CameraMotionBlur samples={samples} shutterAngle={180}><DtVisual cur={cur} label={label} lite={lite} /></CameraMotionBlur> : <AbsoluteFill><DtVisual cur={cur} label={label} lite={lite} /></AbsoluteFill>)}</>;
};
const DtVisual: React.FC<{cur: [number, string, string, string, number]; label: string; lite?: boolean}> = ({cur, label, lite}) => {
  const t = useT();
  const [a, n, title, , q] = cur;
  const close = dtExpoOut(cl((t - (a - 0.7)) / 0.62));
  const open = dtExpoInOut(cl((t - (a + 0.5)) / 0.6));
  const R = open > 0 ? 330 + 1050 * open : 1180 - 850 * close;
  const W = R * 0.24;
  const hold = cl((t - (a - 0.2)) / 0.2) * (1 - cl((t - (a + 0.5)) / 0.18));
  const disc = cl((t - (a - 0.3)) / 0.22) * (1 - cl((t - (a + 0.52)) / 0.22));
  const spin = -70 * (1 - close) + 14 * (t - a) + 40 * open;
  const sweep = ((t - a) * 300) % 360;
  const txt = (d: number, len = 0.35) => dtExpoOut(cl((t - (a + d)) / len)) * (1 - cl((t - (a + 0.48)) / 0.14));
  const tk = dtExpoOut(cl((t - (a - 0.35)) / 0.5));
  const tilt = lite ? 0 : 30 * (1 - close) - 24 * open;
  const flare = Math.exp(-Math.pow((t - (a - 0.1)) / 0.13, 2));
  const breathe = 1 + 0.015 * hold * Math.sin((t - a) * 3);
  const yTop = 960 - (R + W / 2) * Math.cos(tilt * Math.PI / 180);
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><radialGradient id="dtBg0" cx="540" cy="960" r="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#1B3A73" /><stop offset="0.45" stopColor="#0E2350" /><stop offset="1" stopColor="#050C1E" /></radialGradient></defs>
      <path d={dtHole(R)} fill="url(#dtBg0)" fillRule="evenodd" />
      {Array.from({length: 46}).map((_, i) => { const ang = (dtRnd(i, 1) * 360 + (t - a) * (10 + dtRnd(i, 2) * 16)) * Math.PI / 180; const rr = R + W + 40 + dtRnd(i, 3) * 190;
        return <circle key={i} cx={540 + rr * Math.cos(ang)} cy={960 + rr * Math.sin(ang)} r={1.2 + dtRnd(i, 4) * 2.8} fill={TO_GOLD} opacity={hold * (0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 5 + dtRnd(i, 5) * 20)))} />; })}
    </svg>
    <div style={{position: 'absolute', inset: 0, perspective: lite ? undefined : 1700, perspectiveOrigin: '50% 50%'}}>
    <div style={{position: 'absolute', inset: 0, transform: lite ? `scale(${breathe})` : `rotateX(${tilt}deg) scale(${breathe})`, transformOrigin: '540px 960px'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs>
        {DT_Q.map(([l, , c, d]) => <linearGradient key={l} id={`dtG${l}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={d} /></linearGradient>)}
        <filter id="dtGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <filter id="dtSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="dtRingSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#000" floodOpacity="0.55" /></filter>
        <radialGradient id="dtDisc" cx="540" cy="930" r={R} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.85" stopColor="#F6F8FC" /><stop offset="1" stopColor="#E3E8F2" /></radialGradient>
      </defs>
      {!lite && <g opacity={0.3 * hold} filter="url(#dtGlow)">
        {DT_Q.map(([l, , c], i) => { const am = -45 + i * 90 + spin; return <circle key={l} cx={540 + (R + W) * 1.15 * Math.cos(am * Math.PI / 180)} cy={960 + (R + W) * 1.15 * Math.sin(am * Math.PI / 180)} r={170} fill={c} />; })}
      </g>}
      <g opacity={tk * (1 - open)}>
        {Array.from({length: 120}).map((_, i) => { const ang = i * 3 - t * 9; const big = i % 10 === 0, mid = i % 5 === 0;
          const r0 = R + W + 22, r1 = r0 + (big ? 30 : mid ? 18 : 10);
          return i / 120 < tk ? <line key={i} x1={540 + r0 * Math.cos(ang * Math.PI / 180)} y1={960 + r0 * Math.sin(ang * Math.PI / 180)} x2={540 + r1 * Math.cos(ang * Math.PI / 180)} y2={960 + r1 * Math.sin(ang * Math.PI / 180)} stroke={TO_GOLD} strokeWidth={big ? 3 : 1.5} opacity={big ? 0.95 : 0.55} /> : null; })}
        <circle cx={540} cy={960} r={R + W + 82} fill="none" stroke={TO_GOLD} strokeWidth={1.2} opacity={0.35} strokeDasharray={`${2 * Math.PI * (R + W + 82) * tk} 9999`} />
      </g>
      <circle cx={540} cy={960} r={R + 1} fill="url(#dtDisc)" opacity={disc} />
      <g filter={lite ? undefined : 'url(#dtRingSh)'}>
        {DT_Q.map(([l, w, c], i) => {
          const land = dtExpoOut(cl((t - (a - 0.62 + i * 0.07)) / 0.45));
          const off = (1 - land) * (110 + i * 25);
          const a0 = -90 + i * 90 + 1.2 + spin - off, a1 = a0 + 87.6;
          const on = i === q;
          const r0 = R, r1 = R + W * (on ? 1 + 0.08 * hold : 1);
          const ghosts = land < 0.98 ? [0.5, 0.25] : [];
          const am = (a0 + a1) / 2;
          const gd = 27 * (1 - land);
          return <g key={l} opacity={cl(land * 3)}>
            {ghosts.map((g, k) => <path key={k} d={dtSeg(r0, r1, a0 - (k + 1) * gd, a1 - (k + 1) * gd)} fill={c} opacity={g * (1 - land)} />)}
            <path d={dtSeg(r0, r1, a0, a1)} fill={`url(#dtG${l})`} />
            <path d={dtSeg(r1 - 3, r1, a0, a1)} fill="#fff" opacity={0.35} />
            <path d={dtSeg(r0, r0 + 3, a0, a1)} fill="#000" opacity={0.25} />
            <g transform={`translate(${540 + (r0 + (r1 - r0) / 2) * Math.cos(am * Math.PI / 180)} ${960 + (r0 + (r1 - r0) / 2) * Math.sin(am * Math.PI / 180)}) rotate(${am + 90})`} opacity={hold}>
              <text x={-W * 0.2} y={W * 0.17} textAnchor="end" fontWeight={900} fontSize={W * 0.46} fill="#fff">{l}</text>
              <text x={-W * 0.1} y={W * 0.08} textAnchor="start" fontWeight={800} fontSize={W * 0.21} letterSpacing={W * 0.03} fill="#fff" opacity={0.92}>{w}</text>
            </g>
          </g>;
        })}
      </g>
      <g opacity={0.55 * hold} filter={lite ? undefined : 'url(#dtSoft)'}>
        <path d={dtSeg(R + 4, R + W - 4, sweep - 18, sweep + 18)} fill="#fff" opacity={0.6} />
      </g>
      <circle cx={540} cy={960} r={Math.max(1, R - 12)} fill="none" stroke={TO_GOLD} strokeWidth={3} opacity={disc} strokeDasharray={`${2 * Math.PI * (R - 12) * txt(-0.05, 0.5)} 9999`} transform="rotate(-90 540 960)" />
    </svg>
    <div style={{position: 'absolute', left: 540 - 260, top: 960 - 260, width: 520, height: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      {n === '' ? <Img src={staticFile(LOGO)} style={{width: 330, opacity: txt(0, 0.4), transform: `scale(${0.8 + 0.2 * txt(0, 0.4)})`}} /> : <>
        <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4 + 10 * txt(0, 0.5), color: '#A87C12', opacity: txt(0)}}>{label}</div>
        <div style={{overflow: 'hidden', height: 168, marginTop: 4}}>
          <div style={{fontWeight: 900, fontSize: 170, lineHeight: '168px', color: '#0E2A5C', letterSpacing: -4, transform: `translateY(${(1 - txt(0.04, 0.4)) * 170}px)`}}>{n}</div>
        </div>
        <div style={{width: 200 * txt(0.12, 0.4), height: 3, background: TO_GOLD, margin: '8px 0 12px'}} />
        <div style={{fontStyle: 'italic', fontWeight: 700, fontSize: title.length > 18 ? 48 : 58, lineHeight: 1.08, color: '#0E2A5C', maxWidth: 470}}>
          {title.split(' ').map((wd, i) => { const k = txt(0.14 + i * 0.05, 0.35); return <span key={i} style={{display: 'inline-block', marginRight: 12, opacity: k, filter: lite ? undefined : `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 18}px)`}}>{wd}</span>; })}
        </div>
      </>}
    </div>
    </div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen'}} opacity={flare}>
      <defs>
        <linearGradient id="dtFl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#9EC5FF" stopOpacity="0" /><stop offset="0.5" stopColor="#FFFFFF" /><stop offset="1" stopColor="#9EC5FF" stopOpacity="0" /></linearGradient>
        <filter id="dtFlB" x="-10%" y="-400%" width="120%" height="900%"><feGaussianBlur stdDeviation="10" /></filter>
        <radialGradient id="dtStar"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#FFF4D6" stopOpacity="0.8" /><stop offset="1" stopColor="#FFD873" stopOpacity="0" /></radialGradient>
      </defs>
      {!lite && <rect x={-60} y={yTop - 22} width={1200} height={44} fill="url(#dtFl)" opacity={0.35} filter="url(#dtFlB)" />}
      <rect x={40} y={yTop - 2} width={1000} height={4} fill="url(#dtFl)" />
      <circle cx={540} cy={yTop} r={70} fill="url(#dtStar)" />
    </svg>
  </AbsoluteFill>;
};


/* ═════════════ couverture : essuyage en biais (0,55 → 1,15 s) ═════════════ */
export const CoverWipe: React.FC<{children: React.ReactNode}> = ({children}) => {
  const t = useT();
  const p = prog(t, 0.55, 1.15, (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2));
  if (p >= 1) return null;
  const X = p * 118 - 9;
  const mask = p > 0 ? `linear-gradient(54.5deg, transparent ${X}%, #000 ${X + 3}%)` : undefined;
  return <AbsoluteFill style={{zIndex: 110, WebkitMaskImage: mask, maskImage: mask, overflow: 'hidden', background: '#FFFFFF'}}>
    <EpDeming id="cvA" cx={1050} cy={30} r={275} rot={t * 22} />
    <EpDeming id="cvB" cx={30} cy={1890} r={275} rot={t * 22 + 45} />
    {children}
  </AbsoluteFill>;
};
