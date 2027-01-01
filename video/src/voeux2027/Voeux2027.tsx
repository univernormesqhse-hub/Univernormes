// Vœux 2027 — motion design vertical 1080 × 1920, 30 i/s, calé sur la voix off (décalée de V secondes
// pour laisser passer le compte à rebours). Une <Sequence> par scène, fondus enchaînés de 0,9 s.
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {
  CanvasLayer, Confetti, Dust, FPS, GOLD, H, IVORY, JADE, MIST, ORANGE, SANS, SERIF, Shell, Sky, W,
  buildMillesime, clamp, drawFireworks, drawMillesime, eo, fontsReady, Millesime, ss, useFonts,
} from './fx';

export const V = 6.9; // début de la voix dans la vidéo
const DUR = 65.5;
export const VOEUX_2027_FRAMES = Math.round(DUR * FPS);
const XF = 0.9; // fondu enchaîné entre scènes
const LEAD = 0.15; // avance des mots sur la voix
const SFX_GAIN = 0.25;
const CY = 860; // centre vertical du millésime
const MT = {rise: 4.5, exp: 6.5, g0: 6.85, g1: 7.45, cx: 540, cy: CY};

const SHADOW = 'drop-shadow(0 4px 14px rgba(0,0,0,0.6))';
const GRAD_GOLD = 'linear-gradient(180deg, #FFE9A8 0%, #F7C652 50%, #FF9E3D 100%)';
const gradText = (g: string): React.CSSProperties => ({backgroundImage: g, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'});

// ---------- Temps absolu dans une scène ----------
const TCtx = React.createContext(0);
const useT = () => {
  const f = useCurrentFrame();
  return f / FPS + useContext(TCtx);
};

const Fade: React.FC<{s: number; e: number; first?: boolean; last?: boolean; children: React.ReactNode}> = ({s, e, first, last, children}) => {
  const t = useT();
  const o = Math.min(first ? 1 : clamp((t - s) / XF), last ? 1 : clamp((e - t) / XF));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
const Scene: React.FC<{a: number; b: number; name: string; first?: boolean; last?: boolean; children: React.ReactNode}> = ({a, b, name, first, last, children}) => {
  const s = first ? a : a - XF / 2;
  const e = last ? b : b + XF / 2;
  const from = Math.round(s * FPS);
  return (
    <Sequence from={from} durationInFrames={Math.round(e * FPS) - from} name={name} layout="none">
      <TCtx.Provider value={from / FPS}>
        <Fade s={s} e={e} first={first} last={last}>{children}</Fade>
      </TCtx.Provider>
    </Sequence>
  );
};

// ---------- Mots calés sur la voix (temps voix) ----------
type Wv = [string, number];
const Wd: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const t = useT();
  const p = eo((t - (V + at - LEAD)) / 0.2);
  return <span style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, ...style}}>{children}</span>;
};
const Line: React.FC<{w: Wv[]; style?: (s: string, i: number) => React.CSSProperties | undefined}> = ({w, style}) => (
  <>
    {w.map(([s, at], i) => (
      <React.Fragment key={i}>
        {i > 0 ? ' ' : null}
        <Wd at={at} style={style?.(s, i)}>{s}</Wd>
      </React.Fragment>
    ))}
  </>
);
const Block: React.FC<{y: number; children: React.ReactNode; style?: React.CSSProperties; opacity?: number}> = ({y, children, style, opacity = 1}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: y, fontFamily: SANS, color: IVORY, textAlign: 'center', filter: SHADOW, opacity, ...style}}>{children}</div>
);
const gold = () => gradText(GRAD_GOLD);

// ---------- Scène 1 : compte à rebours ----------
const Countdown: React.FC = () => {
  const t = useT();
  const i = clamp(Math.floor(t / 0.9), 0, 4);
  const lt = t - i * 0.9;
  const pin = eo(lt / 0.35);
  const pout = clamp((lt - 0.74) / 0.16);
  const R = 300;
  const C = 2 * Math.PI * R;
  const rem = clamp(1 - lt / 0.9);
  const wv = clamp(lt / 0.8);
  const cap = eo((t - 0.25) / 0.5);
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="v27ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE9A8" />
            <stop offset="0.5" stopColor={GOLD} />
            <stop offset="1" stopColor={ORANGE} />
          </linearGradient>
          <radialGradient id="v27halo">
            <stop offset="0.55" stopColor={GOLD} stopOpacity={0.16} />
            <stop offset="1" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={540} cy={900} r={R + 120} fill="url(#v27halo)" />
        <circle cx={540} cy={900} r={R} fill="none" stroke="rgba(247,198,82,0.16)" strokeWidth={16} />
        <circle cx={540} cy={900} r={R} fill="none" stroke="url(#v27ring)" strokeWidth={16} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - rem)} transform="rotate(-90 540 900)" style={{filter: 'drop-shadow(0 0 12px rgba(247,198,82,0.7))'}} />
        <circle cx={540} cy={900} r={R + wv * 430} fill="none" stroke={GOLD} strokeWidth={2 + 10 * (1 - wv)} opacity={0.6 * (1 - wv)} />
        <circle cx={540} cy={900} r={R * 0.92 + wv * 250} fill="none" stroke={IVORY} strokeWidth={3} opacity={0.35 * (1 - wv)} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 900 - 260, height: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 500, fontSize: 470, lineHeight: 1, color: IVORY, textShadow: '0 0 46px rgba(247,198,82,0.55), 0 8px 22px rgba(0,0,0,0.5)', opacity: pin * (1 - pout), transform: `scale(${1.22 - 0.22 * pin - 0.1 * pout})`}}>
        {5 - i}
      </div>
      <Block y={1330} opacity={cap} style={{fontSize: 44, fontWeight: 400, letterSpacing: '0.06em', transform: `translateY(${(1 - cap) * 20}px)`}}>
        Dans quelques secondes : <span style={{fontFamily: SERIF, fontWeight: 600, fontStyle: 'italic', fontSize: 56, letterSpacing: 0, ...gold()}}>2027</span>
      </Block>
    </AbsoluteFill>
  );
};

// ---------- Scène 3 : BONNE ANNÉE ----------
const SUB1: Wv[][] = [
  [['Une', 1.62], ['année', 1.92], ['qui', 2.16], ['se', 2.28], ['termine,', 2.4]],
  [['une', 3.0], ['autre', 3.3], ['qui', 3.52], ['commence.', 3.74]],
];
const SUB2: Wv[][] = [
  [['Et', 4.44], ['en', 4.72], ['QHSE,', 4.84], ['on', 5.56], ['sait', 5.82], ['que', 6.02]],
  [['rien', 6.18], ['ne', 6.42], ['se', 6.6], ['fait', 6.72], ['par', 6.88], ['hasard.', 7.04]],
];
const Spaced: React.FC<{text: string; t0: number; step: number; style: React.CSSProperties; gap: string}> = ({text, t0, step, style, gap}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', whiteSpace: 'nowrap', filter: SHADOW, ...style}}>
      {text.split('').map((l, i) => {
        const p = eo((t - t0 - i * step) / 0.45);
        return (
          <span key={i} style={{display: 'inline-block', marginLeft: i === 0 ? 0 : gap, opacity: p, transform: `translateY(${(1 - p) * 26}px)`, ...gold()}}>
            {l === ' ' ? '\u00a0' : l}
          </span>
        );
      })}
    </div>
  );
};
const BonneAnnee: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Spaced text="BONNE ANNÉE" t0={7.55} step={0.055} gap="0.55em" style={{top: 524, fontFamily: SANS, fontWeight: 500, fontSize: 54}} />
      <Block y={1120} opacity={1 - clamp((t - 10.98) / 0.25)} style={{fontSize: 48, fontWeight: 400, lineHeight: 1.3}}>
        <Line w={SUB1[0]} />
        <br />
        <Line w={SUB1[1]} />
      </Block>
      <Block y={1120} style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 58, fontWeight: 600, lineHeight: 1.18}}>
        <Line w={SUB2[0]} style={gold} />
        <br />
        <Line w={SUB2[1]} style={gold} />
      </Block>
    </AbsoluteFill>
  );
};

// ---------- Scène « Cette année encore » (phrase de la voix absente du brief) ----------
const Ico: React.FC<{k: string; c: string}> = ({k, c}) => {
  const d: Record<string, string> = {
    shield: 'M20 4 L33 9 V19 C33 27 27 33 20 36 C13 33 7 27 7 19 V9 Z M14 20 L19 25 L27 15',
    warn: 'M20 5 L36 33 H4 Z M20 15 V23 M20 28 V28.6',
    lead: 'M20 7 A5 5 0 1 1 19.9 7 M9 34 C9 24 31 24 31 34 M20 17 V22',
    proc: 'M4 14 H14 V26 H4 Z M26 14 H36 V26 H26 Z M14 20 H25 M21 16 L25 20 L21 24',
    change: 'M31 15 A12 12 0 0 0 9 17 M9 17 L8 10 M9 17 L16 15 M9 25 A12 12 0 0 0 31 23 M31 23 L32 30 M31 23 L24 25',
  };
  return (
    <svg width={40} height={40} viewBox="0 0 40 40" style={{flex: 'none'}}>
      <path d={d[k]} fill="none" stroke={c} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
const NODES = [
  {k: 'Culture sécurité', at: 9.62, x: 300, y: 540, ic: 'shield', c: JADE},
  {k: 'Risque', at: 10.94, x: 790, y: 650, ic: 'warn', c: ORANGE},
  {k: 'Leadership', at: 11.64, x: 320, y: 830, ic: 'lead', c: GOLD},
  {k: 'Processus', at: 12.52, x: 770, y: 1010, ic: 'proc', c: IVORY},
  {k: 'Changement', at: 13.5, x: 330, y: 1190, ic: 'change', c: JADE},
];
const Badge: React.FC<{x: number; at: number; at2: number; iso: string; c: string}> = ({x, at, at2, iso, c}) => {
  const t = useT();
  const p = eo((t - (V + at - LEAD)) / 0.45);
  const p2 = eo((t - (V + at2 - LEAD)) / 0.35);
  return (
    <div style={{position: 'absolute', left: x, top: 1440, width: 430, height: 200, borderRadius: 30, border: `3px solid ${c}`, background: 'rgba(12,24,58,0.78)', boxShadow: `0 0 30px ${c}40, 0 14px 30px rgba(0,0,0,0.45)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: c, lineHeight: 1}}>{iso}</div>
      <div style={{fontFamily: SANS, fontWeight: 400, fontSize: 34, letterSpacing: '0.06em', color: IVORY, opacity: p2, transform: `translateY(${(1 - p2) * 12}px)`}}>version 2026</div>
    </div>
  );
};
const Themes: React.FC = () => {
  const t = useT();
  const tag = eo((t - (V + 14.36 - LEAD)) / 0.4);
  return (
    <AbsoluteFill>
      <Block y={196} style={{fontFamily: SERIF, fontWeight: 600, fontSize: 64}}>
        <Line w={[['Cette', 7.64], ['année', 7.94], ['encore,', 8.2]]} />
      </Block>
      <Block y={294} style={{fontSize: 38, fontWeight: 400, color: MIST, letterSpacing: '0.08em'}}>
        <Line w={[['nous', 8.74], ['avons', 8.9], ['parlé', 9.1], ['de', 9.42]]} />
      </Block>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="v27node">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.25" stopColor={GOLD} />
            <stop offset="1" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
        </defs>
        {NODES.slice(1).map((n, i) => {
          const a = NODES[i];
          const p = eo((t - (V + n.at - 0.45)) / 0.5);
          return p > 0 ? <line key={i} x1={a.x} y1={a.y} x2={a.x + (n.x - a.x) * p} y2={a.y + (n.y - a.y) * p} stroke={MIST} strokeOpacity={0.55} strokeWidth={2.5} strokeDasharray="2 10" strokeLinecap="round" /> : null;
        })}
        {NODES.map((n, i) => {
          const p = eo((t - (V + n.at - LEAD)) / 0.45);
          const tw = 0.85 + 0.15 * Math.sin(t * 3 + i);
          return (
            <g key={i} transform={`translate(${n.x} ${n.y}) scale(${p * tw})`} opacity={p}>
              <circle r={34} fill="url(#v27node)" />
              <path d="M0 -30 L4 -4 L30 0 L4 4 L0 30 L-4 4 L-30 0 L-4 -4 Z" fill={IVORY} />
            </g>
          );
        })}
      </svg>
      {NODES.map((n, i) => {
        const p = eo((t - (V + n.at - LEAD)) / 0.45);
        return (
          <div key={i} style={{position: 'absolute', left: n.x - 250, width: 500, top: n.y + 48, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 26px 12px 18px', borderRadius: 40, background: 'rgba(12,24,58,0.85)', border: `2px solid ${n.c}88`, boxShadow: '0 10px 24px rgba(0,0,0,0.4)', fontFamily: SANS, fontWeight: 500, fontSize: 35, color: IVORY, whiteSpace: 'nowrap'}}>
              <Ico k={n.ic} c={n.c} />
              {n.k}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1378, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 28, letterSpacing: '0.42em', paddingLeft: '0.42em', color: JADE, opacity: tag}}>NOUVELLES VERSIONS</div>
      <Badge x={85} at={14.72} at2={15.7} iso="ISO 9001" c={GOLD} />
      <Badge x={565} at={17.1} at2={18.22} iso="ISO 14001" c={JADE} />
    </AbsoluteFill>
  );
};

// ---------- Plans d'ambiance (photos de la banque du projet, étalonnées) ----------
const Ambiance: React.FC<{src: string; pos: string; a: number; b: number; zoom: [number, number]; pan: [number, number]; origin: string; filter: string; tint: string; warm: string}> = ({src, pos, a, b, zoom, pan, origin, filter, tint, warm}) => {
  const t = useT();
  const p = clamp((t - a) / (b - a));
  const z = zoom[0] + (zoom[1] - zoom[0]) * p;
  const x = pan[0] + (pan[1] - pan[0]) * p;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover', objectPosition: pos, transform: `translateX(${x}px) scale(${z})`, transformOrigin: origin, filter}} />
      <div style={{position: 'absolute', inset: 0, background: tint}} />
      <div style={{position: 'absolute', inset: 0, background: warm, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

// ---------- Scène 4 : des comportements ----------
const Strike: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const t = useT();
  const p = eo((t - at) / 0.32);
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span style={{opacity: 1 - 0.42 * p}}>{children}</span>
      <span style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 9, marginTop: -2, borderRadius: 5, background: ORANGE, boxShadow: '0 0 16px rgba(255,158,61,0.7)', transform: `scaleX(${p}) rotate(-2deg)`, transformOrigin: 'left center'}} />
    </span>
  );
};
const CHIPS = [
  {k: 'Qualité', at: 22.06, c: GOLD},
  {k: 'Santé', at: 22.98, c: IVORY},
  {k: 'Sécurité', at: 23.8, c: ORANGE},
  {k: 'Environnement', at: 24.7, c: JADE},
];
const Comportements: React.FC = () => {
  const t = useT();
  const subj = 1 - ss(V + 26.35, V + 26.7, t);
  const up = ss(V + 26.4, V + 27.0, t) * 110;
  const g = ss(V + 27.5, V + 27.9, t) * (0.6 + 0.4 * Math.sin((t - V - 27.9) * 4));
  return (
    <AbsoluteFill>
      <Ambiance src="audit-inspection-env-epure/photos/photo-usine-agro.jpg" pos="60% 50%" a={26.05} b={35.5} zoom={[1.06, 1.15]} pan={[34, -34]} origin="50% 50%" filter="brightness(0.6) saturate(0.85) blur(1.2px)" tint="linear-gradient(180deg, rgba(3,6,15,0.9) 0%, rgba(10,21,51,0.6) 34%, rgba(10,21,51,0.5) 62%, rgba(3,6,15,0.92) 100%)" warm="radial-gradient(ellipse 75% 38% at 88% 14%, rgba(255,158,61,0.34), rgba(255,158,61,0) 70%)" />
      <Block y={304} style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, color: JADE, textTransform: 'uppercase', letterSpacing: '0.24em'}}>
        <Line w={[['Une', 19.76], ['idée', 20.1], ['est', 20.38], ['revenue', 20.62], ['sans', 20.78], ['cesse', 21.14]]} />
      </Block>
      <Block y={500} opacity={subj} style={{fontFamily: SERIF, fontSize: 60, fontWeight: 500, lineHeight: 1.25}}>
        <Line w={[['La', 21.82], ['qualité,', 22.06], ['la', 22.68], ['santé,', 22.98]]} />
        <br />
        <Line w={[['la', 23.56], ['sécurité', 23.8], ['et', 24.22], ["l’environnement", 24.7]]} />
      </Block>
      <Block y={720 - up} style={{fontFamily: SERIF, fontSize: 60, fontWeight: 500, lineHeight: 1.25}}>
        <Line w={[['ne', 25.34], ['sont', 25.62], ['pas', 25.82], ['des', 26.1]]} />{' '}
        <Wd at={26.24}>
          <Strike at={V + 26.5}>documents</Strike>,
        </Wd>
        <br />
        <Line w={[['ce', 26.74], ['sont', 27.04], ['des', 27.28]]} />{' '}
        <Wd at={27.52}>
          <span style={{...gold(), fontStyle: 'italic', fontWeight: 700, filter: `drop-shadow(0 0 ${6 + 16 * g}px rgba(247,198,82,${0.35 + 0.45 * g}))`}}>comportements</span>.
        </Wd>
      </Block>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1010 - up * 0.4, display: 'flex', justifyContent: 'center', gap: 14}}>
        {CHIPS.map((c, i) => {
          const p = eo((t - (V + c.at - LEAD)) / 0.4);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '12px 20px', borderRadius: 40, background: 'rgba(12,24,58,0.85)', border: `2px solid ${c.c}`, fontFamily: SANS, fontWeight: 500, fontSize: 31, color: IVORY, opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.85 + 0.15 * p})`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>
              <span style={{width: 14, height: 14, borderRadius: 7, background: c.c, boxShadow: `0 0 10px ${c.c}`}} />
              {c.k}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scène 5 : voici nos vœux ----------
const VoiciVoeux: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Ambiance src="rhse-gen/casque-extincteur.jpg" pos="21% 50%" a={34.6} b={38.3} zoom={[1.0, 1.14]} pan={[0, 0]} origin="50% 56%" filter="brightness(0.72) saturate(1.08) sepia(0.18)" tint="linear-gradient(180deg, rgba(3,6,15,0.9) 0%, rgba(10,21,51,0.55) 40%, rgba(10,21,51,0.2) 62%, rgba(3,6,15,0.78) 100%)" warm="radial-gradient(ellipse 80% 45% at 50% 58%, rgba(247,198,82,0.38), rgba(247,198,82,0) 70%)" />
      <Dust t={t} opacity={0.9} />
      <Confetti t={t} t0={34.0} />
      <Block y={400} style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 98, lineHeight: 1.08}}>
        <Line w={[['Pour', 28.2], ['2027,', 28.7]]} style={gold} />
        <br />
        <Line w={[['voici', 29.6], ['nos', 30.08], ['vœux', 30.3]]} style={gold} />
      </Block>
    </AbsoluteFill>
  );
};

// ---------- Scène 6 : les quatre vœux ----------
type Voeu = {n: number; a: number; b: number; title: string; icon: {d: string; fill?: boolean}[]; l1: Wv[]; l2: Wv[]};
const VOEUX: Voeu[] = [
  {
    n: 1, a: 37.85, b: 41.3, title: "L’engagement par les actes",
    icon: [
      {d: 'M14 172 L78 82 L102 114 L130 66 L186 172 Z'},
      {d: 'M117 88 L130 66 L143 88'},
      {d: 'M130 66 L130 20'},
      {d: 'M130 22 L170 34 L130 47 Z', fill: true},
    ],
    l1: [['Que', 30.64], ['la', 31.0], ['direction', 31.1], ["s’engage", 31.38], ['par', 31.88], ['des', 32.18], ['actes,', 32.34]],
    l2: [['pas', 32.84], ['seulement', 33.1], ['par', 33.38], ['des', 33.64], ['signatures.', 33.78]],
  },
  {
    n: 2, a: 41.3, b: 45.95, title: 'Voir avant, saisir à temps',
    icon: [
      {d: 'M14 100 Q100 24 186 100 Q100 176 14 100 Z'},
      {d: 'M134 100 A34 34 0 1 1 66 100 A34 34 0 1 1 134 100'},
      {d: 'M114 100 A14 14 0 1 1 86 100 A14 14 0 1 1 114 100', fill: true},
      {d: 'M100 36 V16 M56 48 L44 30 M144 48 L156 30'},
    ],
    l1: [['Que', 34.48], ['chaque', 34.92], ['risque', 35.14], ['soit', 35.46], ['vu', 35.76], ['avant', 36.02], ["d’arriver,", 36.4]],
    l2: [['et', 36.84], ['chaque', 37.14], ['opportunité', 37.42], ['saisie', 38.26], ['à', 38.78], ['temps.', 38.86]],
  },
  {
    n: 3, a: 45.95, b: 48.85, title: 'Changer en planifiant',
    icon: [
      {d: 'M149 63 A64 64 0 1 1 100 36'},
      {d: 'M84 20 L104 36 L84 52'},
      {d: 'M70 102 L92 124 L132 82'},
    ],
    l1: [['Que', 39.18], ['chaque', 39.58], ['changement', 39.82], ['soit', 40.32], ['planifié,', 40.5]],
    l2: [['pas', 41.24], ['subi.', 41.54]],
  },
  {
    n: 4, a: 48.85, b: 52.05, title: 'La sécurité avant tout',
    icon: [
      {d: 'M100 16 L168 42 V98 C168 140 138 166 100 184 C62 166 32 140 32 98 V42 Z'},
      {d: 'M68 102 L92 126 L136 80'},
    ],
    l1: [['Que', 42.04], ['la', 42.44], ['sécurité', 42.54], ['de', 42.94], ['chacun', 43.22]],
    l2: [['passe', 43.5], ['avant', 44.02], ['tout', 44.34], ['le', 44.58], ['reste.', 44.72]],
  },
];
const VoeuScene: React.FC<{v: Voeu}> = ({v}) => {
  const t = useT();
  const p0 = eo((t - (v.a - 0.4)) / 0.7);
  const pt = eo((t - (v.a - 0.15)) / 0.45);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: SERIF, fontWeight: 400, fontSize: 1100, lineHeight: 1, color: 'transparent', WebkitTextStroke: '4px rgba(255,246,224,0.6)', opacity: 0.18 * p0, transform: `scale(${1.1 - 0.1 * p0})`}}>{v.n}</div>
      <svg width={320} height={320} viewBox="0 0 200 200" style={{position: 'absolute', left: 380, top: 430, overflow: 'visible', filter: 'drop-shadow(0 0 14px rgba(247,198,82,0.45))'}}>
        <defs>
          <radialGradient id={`v27ic${v.n}`}>
            <stop offset="0" stopColor={GOLD} stopOpacity={0.22} />
            <stop offset="1" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={100} cy={100} r={118} fill={`url(#v27ic${v.n})`} opacity={p0} />
        {v.icon.map((ic, k) => {
          const p = eo((t - (v.a - 0.25 + k * 0.28)) / 0.6);
          return (
            <path key={k} d={ic.d} pathLength={1} fill={ic.fill ? GOLD : 'none'} fillOpacity={ic.fill ? clamp((p - 0.7) / 0.3) : 0} stroke={k === v.icon.length - 1 && !ic.fill ? JADE : GOLD} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
          );
        })}
      </svg>
      <Block y={838} opacity={pt} style={{fontFamily: SERIF, fontWeight: 600, fontSize: 60, whiteSpace: 'nowrap', transform: `translateY(${(1 - pt) * 20}px)`}}>
        <span style={gold()}>{v.title}</span>
      </Block>
      <Block y={948} style={{fontSize: 42, fontWeight: 400, lineHeight: 1.34}}>
        <Line w={v.l1} />
        <br />
        <Line w={v.l2} />
      </Block>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1530, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
        {[1, 2, 3, 4].map((k) => (
          <div key={k} style={{width: k === v.n ? 64 : 18, height: 18, borderRadius: 9, background: k <= v.n ? GOLD : MIST, opacity: k === v.n ? 1 : k < v.n ? 0.7 : 0.35, boxShadow: k === v.n ? '0 0 14px rgba(247,198,82,0.7)' : 'none'}} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scène 7 : merci et progrès durable ----------
const GRAD_PD1 = 'linear-gradient(90deg, #F7C652 0%, #FF9E3D 100%)';
const GRAD_PD2 = 'linear-gradient(90deg, #FF9E3D 0%, #F7C652 45%, #3DDC97 100%)';
const Final: React.FC = () => {
  const t = useT();
  const merci = 1 - clamp((t - 55.82) / 0.22);
  const glow = ss(58.7, 59.1, t) * (0.6 + 0.4 * Math.sin(t * 4));
  return (
    <AbsoluteFill>
      <Block y={820} opacity={merci} style={{fontSize: 46, fontWeight: 400, lineHeight: 1.34}}>
        <Line w={[['Merci', 45.26], ['à', 45.8], ['celles', 45.98], ['et', 46.34], ['ceux', 46.44], ['qui', 46.56], ['apprennent,', 46.76]]} />
        <br />
        <Line w={[['partagent', 47.36], ['et', 48.1], ['se', 48.2], ['questionnent', 48.3], ['avec', 48.88], ['nous.', 49.02]]} />
      </Block>
      <Block y={680} style={{fontFamily: SERIF, fontWeight: 600, fontSize: 90, lineHeight: 1.1}}>
        <Line w={[['Que', 49.32], ['2027', 49.66], ['soit', 50.28]]} />
        <br />
        <Line w={[['une', 50.68], ['année', 50.9], ['de', 51.12]]} />
        <br />
        <span style={{filter: `drop-shadow(0 0 ${4 + 18 * glow}px rgba(247,198,82,${0.3 + 0.4 * glow}))`}}>
          <Wd at={51.26} style={{...gradText(GRAD_PD1), fontStyle: 'italic'}}>progrès</Wd> <Wd at={51.7} style={{...gradText(GRAD_PD2), fontStyle: 'italic'}}>durable&nbsp;!</Wd>
        </span>
      </Block>
    </AbsoluteFill>
  );
};

// ---------- Scène 8 : signature ----------
const Signature: React.FC = () => {
  const t = useT();
  const wipe = eo((t - (V + 52.96 - LEAD)) / 0.75);
  const q = eo((t - (V + 53.52 - LEAD)) / 0.45);
  const bar = eo((t - (V + 53.2)) / 0.6);
  return (
    <AbsoluteFill>
      <Spaced text="BONNE ANNÉE 2027" t0={58.9} step={0.04} gap="0.42em" style={{top: 604, fontFamily: SANS, fontWeight: 500, fontSize: 40}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 74, color: IVORY, filter: SHADOW, clipPath: `inset(-20px ${100 - wipe * 100}% -20px 0)`, letterSpacing: '0.16em', paddingLeft: '0.16em'}}>UNIVERSNORMES</div>
      <div style={{position: 'absolute', left: 540 - 230 * bar, width: 460 * bar, top: 900, height: 4, borderRadius: 2, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD}, ${GOLD}00)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 928, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 44, color: JADE, letterSpacing: '0.7em', paddingLeft: '0.7em', opacity: q, transform: `translateY(${(1 - q) * 16}px)`, filter: 'drop-shadow(0 0 14px rgba(61,220,151,0.45))'}}>QHSE</div>
      <Block y={1090} style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 52, fontWeight: 500, lineHeight: 1.22, color: IVORY}}>
        <Line w={[['Des', 54.24], ['normes', 54.54], ["aujourd’hui,", 54.92]]} />
        <br />
        <Line w={[['un', 55.38], ['avenir', 55.74], ['durable', 56.18], ['demain.', 56.48]]} style={(s) => (s === 'durable' || s === 'demain.' ? {color: GOLD} : undefined)} />
      </Block>
    </AbsoluteFill>
  );
};

// ---------- Feux d'artifice programmés ----------
const FINAL_POS: [number, number][] = [[210, 320], [870, 360], [540, 210], [160, 1500], [930, 1560], [330, 520], [760, 470], [540, 1660], [240, 1320], [840, 1330], [120, 760], [960, 820]];
const FINAL_COL: [string, string][] = [[GOLD, IVORY], [JADE, GOLD], [ORANGE, GOLD], [GOLD, JADE], [IVORY, GOLD], [JADE, IVORY]];
const FINAL_T = [52.5, 53.3, 54.1, 54.8, 55.5, ...Array.from({length: 15}, (_, i) => 56.1 + i * 0.2)];
const SHELLS: Shell[] = [
  // explosion de 2026
  {t: 6.5, x: 540, y: CY, c: GOLD, c2: IVORY, n: 110, r: 520, rise: 0},
  {t: 6.58, x: 220, y: 500, c: ORANGE, c2: GOLD, n: 70, r: 300, rise: 0},
  {t: 6.64, x: 860, y: 540, c: JADE, c2: IVORY, n: 70, r: 300, rise: 0},
  {t: 6.7, x: 240, y: 1250, c: JADE, c2: GOLD, n: 60, r: 280, rise: 0},
  {t: 6.76, x: 850, y: 1210, c: GOLD, c2: ORANGE, n: 60, r: 280, rise: 0},
  // scène 3, discrets
  {t: 9.3, x: 180, y: 320, c: JADE, c2: GOLD, n: 56, r: 210, a: 0.6},
  {t: 10.5, x: 900, y: 290, c: GOLD, c2: IVORY, n: 56, r: 220, a: 0.6},
  {t: 11.9, x: 870, y: 1570, c: ORANGE, c2: GOLD, n: 50, r: 190, a: 0.55},
  {t: 13.1, x: 200, y: 1540, c: GOLD, c2: JADE, n: 50, r: 200, a: 0.55},
  // grand final
  ...FINAL_T.map((tt, i): Shell => {
    const [x, y] = FINAL_POS[i % FINAL_POS.length];
    const [c, c2] = FINAL_COL[i % FINAL_COL.length];
    const dense = tt > 56;
    return {t: tt, x, y, c, c2, n: dense ? 80 : 64, r: dense ? 300 + (i % 3) * 50 : 250, a: dense ? 0.95 : 0.7};
  }),
  // signature
  {t: 59.3, x: 190, y: 330, c: GOLD, c2: IVORY, n: 56, r: 220, a: 0.55},
  {t: 60.1, x: 890, y: 300, c: JADE, c2: GOLD, n: 56, r: 220, a: 0.55},
  {t: 62.6, x: 540, y: 1600, c: GOLD, c2: ORANGE, n: 50, r: 200, a: 0.45},
  {t: 63.9, x: 200, y: 1560, c: ORANGE, c2: JADE, n: 50, r: 200, a: 0.45},
];

// ---------- Calques globaux ----------
const SkyLayer: React.FC = () => <Sky t={useCurrentFrame() / FPS} />;
const FireworksLayer: React.FC = () => {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number) => drawFireworks(ctx, SHELLS, t), []);
  return <CanvasLayer draw={draw} />;
};
const MillesimeLayer: React.FC = () => {
  const [m, setM] = useState<Millesime | null>(null);
  const [h] = useState(() => delayRender('particules 2026-2027'));
  useEffect(() => {
    fontsReady().then(() => setM(buildMillesime(CY)));
  }, []);
  useEffect(() => {
    if (m) continueRender(h);
  }, [m, h]);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, t: number) => {
      if (!m || t < MT.rise - 0.1 || t > 15) return;
      drawMillesime(ctx, m, t, MT, 1 - clamp((t - 13.95) / 0.9));
    },
    [m],
  );
  const t = useCurrentFrame() / FPS;
  const halo = ss(6.9, 7.6, t) * (1 - clamp((t - 13.95) / 0.9));
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: CY - 420, width: W, height: 840, background: 'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(247,198,82,0.22), rgba(247,198,82,0) 70%)', opacity: halo}} />
      <CanvasLayer draw={draw} />
    </>
  );
};
const Flash: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const f = (at: number, peak: number, dur: number) => (t >= at - 0.05 ? peak * clamp(1 - (t - at) / dur) * clamp((t - at + 0.05) / 0.05) : 0);
  const o = Math.max(f(MT.exp, 0.88, 0.55), f(MT.g1, 0.6, 0.45));
  return o > 0 ? <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, rgba(255,250,235,1) 0%, rgba(255,233,168,0.85) 35%, rgba(247,198,82,0.35) 70%, rgba(247,198,82,0.1) 100%)', opacity: o}} /> : null;
};

// ---------- Son : voix d'origine + bruitages discrets (sans musique) ----------
const Sfx: React.FC<{at: number; f: string; g?: number}> = ({at, f, g = 1}) => (
  <Sequence from={Math.round(at * FPS)} durationInFrames={40} layout="none">
    <Audio src={staticFile(`sfx/${f}.wav`)} volume={SFX_GAIN * g} />
  </Sequence>
);
const CUES: [number, string, number?][] = [
  [0, 'click'], [0.9, 'click'], [1.8, 'click'], [2.7, 'click'], [3.6, 'click'],
  [4.5, 'rise', 0.8], [6.5, 'thud'], [6.52, 'pop'], [6.64, 'pop', 0.7], [6.76, 'pop', 0.7], [7.45, 'bell', 0.7],
  [9.3, 'pop', 0.5], [10.5, 'pop', 0.5], [11.9, 'pop', 0.45], [13.1, 'pop', 0.45],
  [14.4, 'swish', 0.7], [26.5, 'swish', 0.7], [V + 26.5, 'swish', 0.5], [V + 27.6, 'ding', 0.5], [35.05, 'swish', 0.7],
  [37.85, 'swish', 0.6], [41.3, 'swish', 0.6], [45.95, 'swish', 0.6], [48.85, 'swish', 0.6],
  ...FINAL_T.filter((_, i) => i % 2 === 0).map((tt): [number, string, number] => [tt, 'pop', tt > 56 ? 0.6 : 0.45]),
  [V + 52.96, 'bell', 0.6], [59.3, 'pop', 0.4], [60.1, 'pop', 0.4],
];

export const Voeux2027: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: '#03060F', overflow: 'hidden'}}>
      <SkyLayer />
      <FireworksLayer />
      <MillesimeLayer />
      <Scene a={0} b={4.5} name="1 · Compte à rebours" first><Countdown /></Scene>
      <Scene a={4.5} b={7.8} name="2 · 2026 devient 2027"><AbsoluteFill /></Scene>
      <Scene a={7.8} b={14.4} name="3 · Bonne année"><BonneAnnee /></Scene>
      <Scene a={14.4} b={26.5} name="3 bis · Cette année encore"><Themes /></Scene>
      <Scene a={26.5} b={35.05} name="4 · Des comportements"><Comportements /></Scene>
      <Scene a={35.05} b={37.85} name="5 · Voici nos vœux"><VoiciVoeux /></Scene>
      {VOEUX.map((v) => (
        <Scene key={v.n} a={v.a} b={v.b} name={`6 · Vœu ${v.n}`}><VoeuScene v={v} /></Scene>
      ))}
      <Scene a={52.05} b={58.95} name="7 · Merci et progrès durable"><Final /></Scene>
      <Scene a={58.95} b={DUR} name="8 · Signature" last><Signature /></Scene>
      <Flash />
      <Sequence from={Math.round(V * FPS)} layout="none"><Audio src={staticFile('voix-voeux-2027.mp3')} /></Sequence>
      {CUES.map(([at, f, g], i) => <Sfx key={i} at={at} f={f} g={g} />)}
    </AbsoluteFill>
  );
};
