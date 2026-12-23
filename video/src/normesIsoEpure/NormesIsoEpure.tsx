import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {CameraMotionBlur} from '@remotion/motion-blur';
import type {LucideIcon} from 'lucide-react';
import {Building, CircleDot, Cloud, FileCheck, Globe, HardHat, Landmark, Leaf, Recycle, ShieldCheck, ShoppingCart, Star, TrendingDown, TrendingUp, TriangleAlert, UserCheck, Users} from 'lucide-react';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {captions} from './captions';

/**
 * « Le vrai rôle des grandes normes ISO » (1 min 03) — montage d'origine reconstruit à l'identique (mêmes scènes,
 * mêmes animations, même voix) dans le modèle UNIVERSNORMES récent : fond blanc uni, police Cambria / Caladea,
 * bordure barrière jaune et noire, logo + panneau PDCA, roues de Deming qui tournent dans les coins,
 * transitions « Iris de Deming » aux changements de partie.
 * Les scènes sont écrites en temps de la vidéo d'origine (horloge `useS`) ; la sortie est décalée de SH.
 */
const SH = 0.85;
const o = (x: number) => x + SH;
const LOGO = 'promo/logo.png';
const NV = '#0D2B5E', NV2 = '#143D84', GR = '#2E9E46', DK = '#1D2632', MUTE = '#9AA3B0', LINE = '#E3E8EF', INK = '#14213D', NBK = '#111';
const TO_GOLD = '#D4A017';
const SHADOW = '0 18px 44px rgba(14,42,92,0.13), 0 3px 10px rgba(14,42,92,0.06)';
/* ancres des iris (temps d'origine) : sur la fin de phrase, avant le titre de la partie suivante */
const A1 = 10.65, A2 = 22.85, A3 = 35.25, A4 = 48.75;
const IRIS: [number, string, string, string, number][] = [
  [o(A1), '02', 'ISO 9001', '', 1], [o(A2), '03', 'ISO 14001', '', 2], [o(A3), '04', 'ISO 45001', '', 3],
  [o(A4), '05', 'Synthèse', '', 0], [o(56.95), '', '', '', -1],
];
const OUTRO_AT = o(56.95);
export const NORMES_ISO_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const CHAP: [number, string, string][] = [[0, '01', 'LES NORMES'], [o(A1), '02', 'ISO 9001'], [o(A2), '03', 'ISO 14001'], [o(A3), '04', 'ISO 45001'], [o(A4), '05', 'SYNTHÈSE']];

/* ═════════════ police du modèle : Cambria (repli Caladea embarqué) ═════════════ */
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Regular.ttf'), weight: '400'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Bold.ttf'), weight: '700'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Italic.ttf'), weight: '400', style: 'italic'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-BoldItalic.ttf'), weight: '700', style: 'italic'});
const SERIF = "Cambria, 'Caladea', Georgia, serif";
const CAMBRIA_CSS = ".cambria, .cambria * { font-family: Cambria, 'Caladea', Georgia, serif !important; }";

const cl = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const sp = (t: number, at: number, k = 7, w = 13) => { const x = t - at; return x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x); };
const useS = () => useT() - SH;

/* ═════════════ briques de scène ═════════════ */
const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const ts = useS();
  if (ts < a - 0.05 || ts > b + 0.45) return null;
  const q = prog(ts, b, b + 0.4, easeIn);
  return <AbsoluteFill style={{opacity: 1 - q, transform: `translateY(${-26 * q}px)`}}>{children}</AbsoluteFill>;
};
type Wd = [string, number];
const KTitle: React.FC<{at: number; out?: number; k: string; lines: Wd[][]; y?: number; fs?: number; x?: number}> = ({at, out, k, lines, y = 300, fs = 78, x = 84}) => {
  const ts = useS();
  if (ts < at - 0.05) return null;
  const q = out ? 1 - prog(ts, out, out + 0.35, easeIn) : 1;
  if (q <= 0) return null;
  let i = 0;
  const ko = prog(ts, at, at + 0.45);
  return <div style={{position: 'absolute', left: x, top: y, width: 1080 - 2 * x, opacity: q, filter: q < 1 ? `blur(${(1 - q) * 6}px)` : undefined}}>
    <div style={{fontWeight: 700, fontSize: 28, letterSpacing: 6, color: GR, opacity: ko, transform: `translateX(${(1 - ko) * -30}px)`, marginBottom: 6}}>{k}</div>
    {lines.map((ln, li) => <div key={li} style={{fontWeight: 700, fontSize: fs, lineHeight: 1.04, color: NV, whiteSpace: 'nowrap', letterSpacing: -0.5}}>
      {ln.map(([w, c], j) => {
        const d = at + 0.12 + (i++) * 0.065;
        const p = prog(ts, d, d + 0.55);
        return <span key={j} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.22em', padding: '0 0.04em 0.14em', marginBottom: '-0.14em'}}>
          <span style={{display: 'inline-block', color: [NV, GR, MUTE][c], transform: `translateY(${(1 - p) * 110}%)`, filter: p < 1 ? `blur(${(1 - p) * 7}px)` : undefined}}>{w}</span>
        </span>;
      })}
    </div>)}
    <div style={{width: 96 * prog(ts, at + 0.35, at + 0.85), height: 7, borderRadius: 4, background: GR, marginTop: 18}} />
  </div>;
};
const Pop: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; origin?: string; from?: number}> = ({at, x, y, children, out, origin = '50% 50%', from = 0.4}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at));
  const q = out ? 1 - prog(ts, out, out + 0.3, easeIn) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: cl(prog(ts, at, at + 0.22)) * q, transform: `scale(${from + (1 - from) * k})`, transformOrigin: origin}}>{children}</div>;
};
const Disc: React.FC<{r: number; bg: string; Icon: LucideIcon; ic: string; ring?: string; size?: number}> = ({r, bg, Icon, ic, ring, size}) => <div style={{width: 2 * r, height: 2 * r, borderRadius: r, background: bg, boxShadow: SHADOW, border: ring ? `7px solid ${ring}` : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon size={size ?? r * 0.95} color={ic} strokeWidth={2} /></div>;
const Chip: React.FC<{Icon: LucideIcon; l: string; w?: number; fs?: number}> = ({Icon, l, w, fs = 34}) => <div style={{width: w, display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 18, borderLeft: `7px solid ${GR}`, boxShadow: SHADOW, padding: '20px 30px', fontWeight: 700, fontSize: fs, color: NV, whiteSpace: 'nowrap'}}><Icon size={fs + 4} color={NV} strokeWidth={2.2} />{l}</div>;

/* tuile ISO (Qualité / Environnement / Santé & sécurité) */
const IsoTile: React.FC<{n: string; sub: string; bg: string; s: number; border?: string; grey?: number; sheen?: number}> = ({n, sub, bg, s, border, grey = 0, sheen}) => {
  const ts = useS();
  const sw = sheen !== undefined ? ((ts - sheen) % 3.2) / 0.9 : -1;
  return <div style={{position: 'relative', width: s, height: s, borderRadius: s * 0.17, background: grey > 0 ? `color-mix(in srgb, #B7BEC8 ${grey * 100}%, ${bg})` : bg, border: border ? `${Math.max(4, s * 0.025)}px solid ${grey > 0 ? `color-mix(in srgb, #C8CED6 ${grey * 100}%, ${border})` : border}` : undefined, boxSizing: 'border-box', boxShadow: `0 ${s * 0.07}px ${s * 0.16}px rgba(14,42,92,${0.28 * (1 - grey * 0.6)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', overflow: 'hidden'}}>
    <div style={{fontWeight: 700, fontSize: s * 0.13, letterSpacing: s * 0.025, opacity: 0.9}}>ISO</div>
    <div style={{fontWeight: 700, fontSize: s * 0.3, lineHeight: 1, letterSpacing: -1}}>{n}</div>
    <div style={{width: s * 0.22, height: Math.max(3, s * 0.018), background: grey > 0.5 ? 'rgba(255,255,255,0.6)' : '#6FD38A', borderRadius: 3, margin: `${s * 0.05}px 0 ${s * 0.04}px`}} />
    <div style={{fontWeight: 700, fontSize: s * 0.085, opacity: 0.92}}>{sub}</div>
    {sw >= 0 && sw <= 1 && <div style={{position: 'absolute', top: -s * 0.2, bottom: -s * 0.2, width: s * 0.35, left: lerp(-s * 0.5, s * 1.2, sw), background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)', transform: 'rotate(18deg)'}} />}
  </div>;
};
/* carte à barres (satisfaction ↗, défauts ↘, CO2, déchets, accidents, absentéisme) */
const BarCard: React.FC<{at: number; x: number; y: number; l: string; Icon: LucideIcon; up?: boolean; acc: string; vals: number[]; w?: number}> = ({at, x, y, l, Icon, up, acc, vals, w = 420}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.04, sp(ts, at, 8, 12));
  const H = 410, bh = 250, bw = 64, gap = (w - 60 - 4 * bw) / 3;
  const Tr = up ? TrendingUp : TrendingDown;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: H, background: '#fff', borderRadius: 26, boxShadow: SHADOW, opacity: cl(prog(ts, at, at + 0.2)), transform: `translateY(${(1 - k) * 60}px) scale(${0.85 + 0.15 * k})`}}>
    <div style={{position: 'absolute', left: 26, right: 26, top: 22, display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 30, color: NV}}>
      <Icon size={30} color={NV} strokeWidth={2.2} /><span style={{flex: 1}}>{l}</span><Tr size={32} color={up ? GR : NV} strokeWidth={2.6} />
    </div>
    {vals.map((v, i) => {
      const g = prog(ts, at + 0.25 + i * 0.1, at + 0.8 + i * 0.1);
      const last = i === vals.length - 1;
      return <div key={i} style={{position: 'absolute', left: 30 + i * (bw + gap), bottom: 34, width: bw, height: bh * v * g, borderRadius: '8px 8px 4px 4px', background: last ? acc : '#DDE3EA'}} />;
    })}
  </div>;
};
const PhotoCard: React.FC<{at: number; src: string; x: number; y: number; w: number; h: number; label: string; grey?: boolean; pos?: string}> = ({at, src, x, y, w, h, label, grey, pos = '50% 40%'}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.7);
  const kb = 1.08 - 0.06 * prog(ts, at, at + 6, (v: number) => v);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, overflow: 'hidden', boxShadow: SHADOW, opacity: k, transform: `translateY(${(1 - k) * 50}px)`, filter: k < 1 ? `blur(${(1 - k) * 12}px)` : undefined}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${kb})`, filter: grey ? 'grayscale(1) contrast(1.05)' : undefined}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 170, background: 'linear-gradient(180deg, transparent, rgba(8,20,45,0.75))'}} />
    <div style={{position: 'absolute', left: 30, bottom: 24, fontWeight: 700, fontSize: 32, color: '#fff', opacity: prog(ts, at + 0.4, at + 0.8)}}>{label}</div>
  </div>;
};

/* ═════════════ scènes (temps de la vidéo d'origine) ═════════════ */
/* intro : le grand logo se pose dans l'en-tête, puis le titre s'écrit sous un trait vert */
const SIntro: React.FC = () => {
  const ts = useS();
  const fly = prog(ts, 1.25, 1.8, easeInOut);
  const w = lerp(720, 142, fly);
  const cy = lerp(900, 104, fly);
  const k = Math.min(1.04, sp(ts, 0.3, 6, 10));
  const lg = 1 - prog(ts, 1.78, 1.9);
  const ln = prog(ts, 1.45, 1.85);
  return <Sc a={0} b={2.35}>
    {lg > 0 && <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - w / 2, top: cy - (w * 616 / 1150) / 2, width: w, opacity: lg, transform: `scale(${0.7 + 0.3 * k})`}} />}
    <div style={{position: 'absolute', left: 537, top: 880, width: 6, height: 150 * ln, borderRadius: 3, background: GR}} />
    <KTitle at={1.55} k="NORMES ISO" y={1060} fs={74} lines={[[['Le', 0], ['vrai', 0], ['rôle', 0], ['des', 0]], [['grandes', 1], ['normes', 0]]]} />
  </Sc>;
};
/* la montagne de papiers puis les trois destinataires des comptes */
const Sheet: React.FC<{i: number}> = ({i}) => {
  const ts = useS();
  const at = 2.55 + i * 0.1;
  const f = prog(ts, at, at + 0.42, easeOut);
  const pile = i % 3, rank = Math.floor(i / 3);
  const u = prog(ts, 5.85, 6.35, easeInOut);
  const sx = 540 + Math.sin(i * 2.3) * 12, sy = 1250 - i * 25;
  const px = [290, 540, 790][pile], py = 1300 - rank * 19;
  const x = lerp(sx, px, u), y = lerp(sy, py, u) - (1 - f) * 900;
  const sc = lerp(1, 0.62, u);
  const rot = (1 - f) * (i % 2 ? 24 : -20) + Math.sin(i * 1.7) * 3 * (1 - u);
  if (ts < at) return null;
  return <div style={{position: 'absolute', left: x - 160, top: y - 17, width: 320, height: 34, borderRadius: 7, background: '#fff', boxShadow: '0 6px 14px rgba(14,42,92,0.14)', transform: `rotate(${rot}deg) scale(${sc})`, overflow: 'hidden', opacity: cl(f * 3)}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 9, background: i % 3 === 1 ? GR : NV2}} />
    <div style={{position: 'absolute', left: 28, right: 40, top: 11, height: 4, borderRadius: 2, background: '#E5E9EF'}} />
    <div style={{position: 'absolute', left: 28, right: 110, top: 20, height: 4, borderRadius: 2, background: '#EDF0F4'}} />
  </div>;
};
const SPaper: React.FC = () => <Sc a={2.45} b={8.45}>
  <KTitle at={2.45} out={4.4} k="IDÉE REÇUE" lines={[[['Une', 0], ['montagne', 0], ['de', 0]], [['paperasse', 2], ['?', 0]]]} />
  <KTitle at={4.75} k="EN RÉALITÉ" lines={[[['À', 0], ['qui', 0], ["l'entreprise", 0], ['rend', 0]], [['des', 0], ['comptes', 1]]]} />
  {Array.from({length: 9}, (_, i) => <Sheet key={i} i={i} />)}
  {([[ShoppingCart, 'Clients', 290, 6.45], [Landmark, 'Régulateurs', 540, 6.65], [Users, 'Salariés', 790, 6.95]] as [LucideIcon, string, number, number][]).map(([I, l, x, at]) => <Pop key={l} at={at} x={x - 110} y={930}>
    <div style={{width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}><div style={{width: 128, height: 128, borderRadius: 64, background: '#fff', border: `5px solid ${NV}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><I size={60} color={NV} strokeWidth={2.2} /></div><div style={{fontWeight: 700, fontSize: 30, color: NV}}>{l}</div></div>
  </Pop>)}
</Sc>;
/* les trois grandes normes */
const SThree: React.FC = () => <Sc a={8.5} b={A1 + 0.05}>
  <KTitle at={8.55} k="LES RÈGLES DU JEU" lines={[[['3', 1], ['grandes', 0], ['normes', 0]]]} />
  {([['9001', 'Qualité', NV2, undefined, 8.95, 200], ['14001', 'Environnement', GR, undefined, 9.2, 540], ['45001', 'Santé & sécurité', DK, GR, 9.5, 880]] as [string, string, string, string | undefined, number, number][]).map(([n, sub, bg, bd, at, x]) => <Pop key={n} at={at} x={x - 140} y={930}><IsoTile n={n} sub={sub} bg={bg} border={bd} s={280} /></Pop>)}
</Sc>;
/* règle n° 1, 2, 3 : la grande tuile */
const SRule: React.FC<{a: number; b: number; k: string; n: string; sub: string; bg: string; border?: string; green?: boolean}> = ({a, b, k, n, sub, bg, border, green}) => {
  const ts = useS();
  const q = 1 - prog(ts, b - 0.25, b, easeIn);
  return <Sc a={a} b={b}>
    <KTitle at={a + 0.45} k={k} lines={[[['ISO', 0], [n, green ? 1 : 0]]]} />
    <Pop at={a + 0.55} x={540 - 230} y={830} from={0.2}><div style={{opacity: q, filter: q < 1 ? `blur(${(1 - q) * 8}px) saturate(${q})` : undefined}}><IsoTile n={n} sub={sub} bg={bg} border={border} s={460} sheen={a + 1.2} /></div></Pop>
  </Sc>;
};
/* ISO 9001 : le produit parfait pour le client */
const SClient: React.FC = () => {
  const ts = useS();
  const rk = prog(ts, 12.9, 13.5);
  const fade = 1 - prog(ts, 16.75, 17.05);
  return <Sc a={12.6} b={17.05}>
    <KTitle at={12.65} k="ISO 9001" lines={[[['Le', 0], ['produit', 0], ['parfait,', 0], ['pour', 0]], [['le', 1], ['client', 1]]]} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: fade}}>
      {[0, 1].map((k) => { const ph = ((ts - 13.2 + k * 0.8) % 1.6) / 1.6; return ts > 13.2 ? <circle key={k} cx={540} cy={1000} r={lerp(110, 300, ph)} fill="none" stroke={GR} strokeWidth={3} opacity={0.35 * (1 - ph)} /> : null; })}
      <circle cx={540} cy={1000} r={235 * rk} fill="none" stroke="#B9C3D6" strokeWidth={5} />
      <circle cx={540} cy={1000} r={170 * rk} fill="none" stroke={NV2} strokeWidth={8} opacity={0.75} />
    </svg>
    <Pop at={13.05} x={540 - 100} y={900}><div style={{opacity: fade}}><Disc r={100} bg={NV} Icon={UserCheck} ic="#fff" ring={GR} size={84} /></div></Pop>
    <Pop at={13.6} x={540 - 230} y={1330} out={16.75}><Chip Icon={CircleDot} l="Le produit parfait" w={460} /></Pop>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontWeight: 700, fontSize: 28, letterSpacing: 5, color: MUTE, opacity: prog(ts, 16.35, 16.7) * fade}}>UNE SEULE PERSONNE : LE CLIENT</div>
  </Sc>;
};
/* ISO 9001 : la mesure — étoiles, satisfaction, défauts */
const SMeasure: React.FC = () => {
  const ts = useS();
  return <Sc a={17.2} b={A2 + 0.05}>
    <KTitle at={17.25} out={20.05} k="ISO 9001 · MESURE" lines={[[['La', 0], ['satisfaction', 1], ['globale', 0]]]} />
    <KTitle at={20.35} k="ISO 9001 · MESURE" lines={[[['La', 0], ['réduction', 0], ['des', 0]], [['défauts', 1]]]} />
    {[0, 1, 2, 3, 4].map((i) => {
      const at = 18.0 + i * 0.22;
      const f = prog(ts, at, at + 0.25);
      const k = ts > at ? 1 + 0.35 * Math.exp(-(ts - at) * 7) * Math.sin((ts - at) * 18) : 1;
      return <div key={i} style={{position: 'absolute', left: 540 - 240 + i * 96 - 36, top: 650, opacity: prog(ts, 17.55 + i * 0.05, 17.85 + i * 0.05), transform: `scale(${k})`}}><Star size={72} color={GR} fill={f > 0.5 ? GR : 'transparent'} strokeWidth={2.2} /></div>;
    })}
    <BarCard at={19.45} x={90} y={820} l="Satisfaction" Icon={UserCheck} up acc={GR} vals={[0.32, 0.46, 0.62, 1]} />
    <BarCard at={20.95} x={570} y={820} l="Défauts" Icon={TriangleAlert} acc={NV2} vals={[1, 0.72, 0.5, 0.2]} />
  </Sc>;
};
/* ISO 14001 : le regard tourné vers l'extérieur */
const SOutward: React.FC = () => {
  const ts = useS();
  const rot = (ts - 26) * 7;
  return <Sc a={25.05} b={28.05}>
    <KTitle at={25.1} k="ISO 14001" lines={[[['Le', 0], ['regard', 0], ['tourné', 0], ['vers', 0]], [["l'extérieur", 1]]]} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {[150, 235, 320].map((r, k) => <circle key={r} cx={540} cy={1060} r={r * prog(ts, 25.35 + k * 0.18, 25.9 + k * 0.18)} fill="none" stroke={GR} strokeWidth={2.5} opacity={0.45 - k * 0.08} />)}
    </svg>
    <Pop at={25.2} x={540 - 85} y={1060 - 85}><Disc r={85} bg="#fff" Icon={Building} ic={NV} size={74} /></Pop>
    {([[Globe, -135, 26.0], [Leaf, -45, 26.15], [Cloud, 135, 26.3], [Recycle, 45, 26.45]] as [LucideIcon, number, number][]).map(([I, a, at]) => {
      const ang = (a + rot) * Math.PI / 180;
      return <Pop key={a} at={at} x={540 + 320 * Math.cos(ang) - 44} y={1060 + 320 * Math.sin(ang) - 44}><Disc r={44} bg="#fff" Icon={I} ic={GR} size={42} /></Pop>;
    })}
  </Sc>;
};
/* ISO 14001 : prouver au régulateur */
const SRegulator: React.FC = () => {
  const ts = useS();
  const u = prog(ts, 29.4, 30.5, easeInOut);
  const dx = lerp(330, 750, u), dy = 1000 - Math.sin(u * Math.PI) * 170;
  const land = prog(ts, 30.45, 30.75);
  const pulse = ts > 30.5 && ts < 31.3 ? prog(ts, 30.5, 31.3) : 0;
  return <Sc a={28.1} b={31.45}>
    <KTitle at={28.15} k="ISO 14001" lines={[[['Prouver', 0], ['au', 0], ['régulateur', 1]]]} />
    <Pop at={28.4} x={280 - 85} y={1060 - 85}><Disc r={85} bg="#fff" Icon={Building} ic={NV} size={74} /></Pop>
    <Pop at={28.85} x={800 - 85} y={1060 - 85}><div style={{position: 'relative'}}>
      {pulse > 0 && <div style={{position: 'absolute', left: 85 - 85 * (1 + pulse), top: 85 - 85 * (1 + pulse), width: 170 * (1 + pulse), height: 170 * (1 + pulse), borderRadius: '50%', border: `5px solid ${GR}`, opacity: 1 - pulse}} />}
      <Disc r={85} bg={NV} Icon={Landmark} ic="#fff" size={74} />
      <div style={{position: 'absolute', left: -60, width: 290, top: 190, textAlign: 'center', fontWeight: 700, fontSize: 30, color: NV}}>Régulateur</div>
    </div></Pop>
    {ts > 29.3 && <div style={{position: 'absolute', left: dx - 38, top: dy - 46, width: 76, height: 92, borderRadius: 12, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: cl(prog(ts, 29.3, 29.5)) * (1 - land), transform: `rotate(${Math.sin(u * Math.PI) * -12}deg) scale(${1 - 0.4 * land})`}}><FileCheck size={46} color={GR} strokeWidth={2.2} /></div>}
    <Pop at={30.0} x={540 - 280} y={1330}><Chip Icon={Leaf} l="Impact écologique maîtrisé" w={560} fs={32} /></Pop>
  </Sc>;
};
/* ISO 14001 : CO2 et déchets sous contrôle */
const SIndic: React.FC = () => {
  const ts = useS();
  return <Sc a={31.5} b={A3 + 0.05}>
    <KTitle at={31.55} k="ISO 14001 · INDICATEURS" lines={[[['CO2', 0], ['et', 0], ['déchets', 1], ['sous', 0]], [['contrôle', 0]]]} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontWeight: 700, fontSize: 28, letterSpacing: 6, color: MUTE, opacity: prog(ts, 32.0, 32.5)}}>INDICATEURS STRICTS</div>
    <BarCard at={33.35} x={90} y={790} l="CO2" Icon={Cloud} acc={GR} vals={[1, 0.74, 0.5, 0.24]} />
    <BarCard at={33.85} x={570} y={790} l="Déchets" Icon={Recycle} acc={GR} vals={[1, 0.7, 0.48, 0.22]} />
  </Sc>;
};
/* ISO 45001 : le bouclier des travailleurs */
const SShield: React.FC = () => <Sc a={37.5} b={42.45}>
  <KTitle at={37.55} k="ISO 45001" lines={[[['Le', 0], ['bouclier', 1], ['des', 0]], [['travailleurs', 0]]]} />
  <PhotoCard at={37.6} src="tirant/harnais-dos.jpg" x={90} y={640} w={900} h={590} label="Santé et sécurité au travail" pos="50% 30%" />
  <Pop at={37.95} x={880} y={600}><Disc r={62} bg={GR} Icon={ShieldCheck} ic="#fff" size={62} /></Pop>
  <Pop at={40.4} x={140} y={1290}><Chip Icon={HardHat} l="Santé" w={360} /></Pop>
  <Pop at={41.0} x={580} y={1290}><Chip Icon={ShieldCheck} l="Sécurité" w={360} /></Pop>
</Sc>;
/* ISO 45001 : éliminer les accidents */
const SAccidents: React.FC = () => <Sc a={42.5} b={45.45}>
  <KTitle at={42.55} k="ISO 45001 · OBJECTIF" lines={[[['Éliminer', 0], ['les', 0], ['accidents', 1]]]} />
  <BarCard at={43.4} x={90} y={760} l="Accidents" Icon={TriangleAlert} acc={NV2} vals={[1, 0.72, 0.48, 0.2]} />
  <BarCard at={44.4} x={570} y={760} l="Absentéisme" Icon={Users} acc={NV2} vals={[1, 0.76, 0.52, 0.24]} />
</Sc>;
/* ISO 45001 : les secteurs à risque */
const SRisk: React.FC = () => <Sc a={45.5} b={A4 + 0.05}>
  <KTitle at={45.55} k="UNE EXIGENCE VITALE" lines={[[['Les', 0], ['secteurs', 0], ['à', 1], ['risque', 0]]]} />
  <PhotoCard at={45.65} src="smi/raffinerie.jpg" x={130} y={620} w={820} h={600} label="Industrie à risque" grey pos="50% 45%" />
  <Pop at={46.9} x={840} y={580}><Disc r={58} bg="#fff" Icon={TriangleAlert} ic="#D7263D" size={56} /></Pop>
</Sc>;
/* synthèse : le triangle de l'entreprise responsable */
const SBalance: React.FC = () => {
  const ts = useS();
  const V: [string, string, string, string | undefined, number, number, number, LucideIcon, string][] = [
    ['9001', 'Qualité', NV2, undefined, 540, 700, 52.8, ShoppingCart, "Satisfaire l'acheteur"],
    ['14001', 'Environnement', GR, undefined, 250, 1290, 53.85, Globe, 'Protéger la planète'],
    ['45001', 'Santé & sécurité', DK, GR, 830, 1290, 55.0, HardHat, 'Sécuriser le salarié'],
  ];
  const dr = prog(ts, 49.65, 50.35, easeInOut);
  const lines = [[0, 1], [1, 2], [2, 0]];
  return <Sc a={A4 + 0.05} b={57.0}>
    <KTitle at={49.25} k="AU FINAL" lines={[[["L'équilibre", 0], ["d'une", 0]], [['entreprise', 0], ['responsable', 1]]]} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {lines.map(([a, b], k) => <line key={k} x1={V[a][4]} y1={V[a][5]} x2={lerp(V[a][4], V[b][4], cl(dr * 3 - k))} y2={lerp(V[a][5], V[b][5], cl(dr * 3 - k))} stroke="#D3D9E2" strokeWidth={3} />)}
    </svg>
    {V.map(([n, sub, bg, bd, x, y, at, I, l], k) => {
      const col = prog(ts, at, at + 0.35);
      const bump = ts > at ? 1 + 0.12 * Math.exp(-(ts - at) * 6) * Math.sin((ts - at) * 16) : 1;
      return <React.Fragment key={n}>
        <Pop at={49.4 + k * 0.12} x={x - 80} y={y - 80}><div style={{transform: `scale(${bump})`}}><IsoTile n={n} sub={sub} bg={bg} border={bd} s={160} grey={1 - col} /></div></Pop>
        <div style={{position: 'absolute', left: x - 200, width: 400, top: y + 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 27, color: k === 1 ? GR : NV, opacity: prog(ts, at + 0.05, at + 0.4), transform: `translateY(${(1 - prog(ts, at + 0.05, at + 0.4)) * 14}px)`}}><I size={28} color={k === 1 ? GR : NV} strokeWidth={2.2} />{l}</div>
      </React.Fragment>;
    })}
    <Pop at={50.15} x={540 - 80} y={1010}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 160}}><Disc r={80} bg={NV} Icon={Building} ic="#fff" size={70} /><div style={{marginTop: 12, width: 420, textAlign: 'center', fontWeight: 700, fontSize: 28, color: NV}}>Entreprise responsable</div></div></Pop>
  </Sc>;
};

/* ═════════════ couverture (même mise en page que la vidéo d'origine, essuyage en biais) ═════════════ */
const Cover: React.FC = () => {
  const t = useT();
  const p = prog(t, 0.55, 1.15, easeInOut);
  if (p >= 1) return null;
  const X = p * 118 - 9;
  const mask = p > 0 ? `linear-gradient(54.5deg, transparent ${X}%, #000 ${X + 3}%)` : undefined;
  const rows: [string, string, string, string][] = [['9001', 'QUALITÉ', 'Le produit parfait, pour le client', NV2], ['14001', 'ENVIRONNEMENT', 'Prouver au régulateur', GR], ['45001', 'SANTÉ-SÉCURITÉ', 'Le bouclier des travailleurs', NV2]];
  return <AbsoluteFill style={{zIndex: 110, WebkitMaskImage: mask, maskImage: mask, overflow: 'hidden', background: '#FFFFFF'}}>
    <EpDeming id="cvA" cx={1050} cy={30} r={275} rot={t * 22} />
    <EpDeming id="cvB" cx={30} cy={1890} r={275} rot={t * 22 + 45} />
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
    <div style={{position: 'absolute', left: 84, top: 400, fontWeight: 700, fontSize: 34, letterSpacing: 8, color: GR}}>NORMES ISO</div>
    <div style={{position: 'absolute', left: 84, top: 450, fontWeight: 700, fontSize: 116, lineHeight: 0.98, color: NV, letterSpacing: -1}}>Le vrai rôle des<br /><span style={{color: GR}}>grandes normes</span><br />ISO</div>
    <div style={{position: 'absolute', left: 84, top: 806, width: 130, height: 9, borderRadius: 5, background: GR}} />
    {rows.map(([n, k, l, c], i) => <div key={n} style={{position: 'absolute', left: 80, right: 80, top: 884 + i * 222, height: 196, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 34, padding: '0 26px'}}>
      <div style={{width: 220, height: 156, borderRadius: 26, background: c, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><div style={{fontWeight: 700, fontSize: 30, letterSpacing: 5}}>ISO</div><div style={{fontWeight: 700, fontSize: 64, lineHeight: 1}}>{n}</div></div>
      <div><div style={{fontWeight: 700, fontSize: 28, letterSpacing: 5, color: GR}}>{k}</div><div style={{fontWeight: 700, fontSize: 42, color: NV, lineHeight: 1.1, maxWidth: 520}}>{l}</div></div>
    </div>)}
    <div style={{position: 'absolute', left: 84, top: 1566, fontWeight: 700, fontSize: 46, color: '#7E8796'}}>L'équilibre d'une entreprise <span style={{color: GR}}>responsable</span></div>
  </AbsoluteFill>;
};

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

/* ═════════════ sous-titres : pastille marine, mot prononcé en vert ═════════════ */
const PillCaptions: React.FC = () => {
  const t = useT() + 0.15;
  const c = captions.find((x, i) => t >= x.start && t < (captions[i + 1]?.start ?? x.end + 0.3) && t < x.end + 0.45);
  if (!c || t < 1.15 || t > OUTRO_AT) return null;
  const k = prog(t, c.start, c.start + 0.2);
  const ws = c.text.split(' ');
  const cur = c.w.reduce((a, s, i) => (t >= s ? i : a), -1);
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: 1920 - 1700, display: 'flex', justifyContent: 'center', opacity: k}}>
    <div style={{maxWidth: 620, background: 'rgba(13,43,94,0.96)', borderRadius: 20, padding: '14px 30px 16px', boxShadow: '0 12px 30px rgba(13,43,94,0.28)', textAlign: 'center', transform: `translateY(${(1 - k) * 16}px) scale(${0.96 + 0.04 * k})`, fontWeight: 700, fontSize: 40, lineHeight: 1.22}}>
      {ws.map((w, i) => <span key={i} style={{color: i === cur ? '#7BE08F' : i < cur ? '#fff' : 'rgba(255,255,255,0.55)'}}>{w}{i < ws.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>;
};

/* ═════════════ habillage du modèle : en-tête, PDCA, roues, bordure, barre d'avancement ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(A1), 1], [o(A2), 2], [o(A3), 3], [o(A4), 0]];
const AT_PDCA_L = [['P', 'PLANIFIER', '#1F5BD8'], ['D', 'FAIRE', '#14A35A'], ['C', 'VÉRIFIER', '#F28C28'], ['A', 'AGIR', '#D7263D']] as const;
const Header: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT) return null;
  const lo = prog(t, o(1.75), o(1.95));
  const po = prog(t, o(1.95), o(2.45));
  let cur = 0, since = 0;
  AT_PDCA.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  const ch = CHAP.reduce((a, c) => (t >= c[0] ? c : a), CHAP[0]);
  const to = prog(t, o(2.45), o(2.85));
  const pr = cl((t - o(2.45)) / (OUTRO_AT - o(2.45)));
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    {to > 0 && <div style={{position: 'absolute', left: 29, top: 29, width: 1022 * pr, height: 7, background: GR, opacity: to}} />}
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)'}}><span style={{color: GR, marginRight: 12}}>{ch[1]}</span>{ch[2]}</div>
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
const EP_DM: [string, string, string, string][] = [
  ['P', 'PLANIFIER', '#1F5BD8', '#123c99'], ['D', 'RÉALISER', '#14A35A', '#0b6b3a'],
  ['C', 'VÉRIFIER', '#F2B705', '#a87a00'], ['A', 'AGIR', '#D7263D', '#8a0f1f'],
];
const epArc = (r0: number, r1: number, a0: number, a1: number) => {
  const p = (r: number, a: number) => `${(r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return `M ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
};
const EpDeming: React.FC<{cx: number; cy: number; r: number; rot: number; id: string}> = ({cx, cy, r, rot, id}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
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
const EpCorners: React.FC = () => {
  const t = useT();
  const q = prog(t, 2.6, 3.2) * (1 - prog(t, OUTRO_AT - 0.3, OUTRO_AT));
  if (q <= 0) return null;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: q, pointerEvents: 'none'}}>
    <EpDeming id="ecA" cx={1050} cy={30} r={275} rot={t * 22} />
    <EpDeming id="ecB" cx={30} cy={1890} r={275} rot={t * 22 + 45} />
  </div>;
};
const HazardFrame: React.FC = () => {
  const B = 26;
  const stripes = 'repeating-linear-gradient(45deg, #F6C744 0px, #F6C744 26px, #141414 26px, #141414 52px)';
  const side = (x: number, y: number, w: number, h: number) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 40%, rgba(0,0,0,0.12)), ${stripes}`, backgroundSize: '1080px 1920px', backgroundPosition: `${-x}px ${-y}px`}} />;
  return <AbsoluteFill style={{pointerEvents: 'none', zIndex: 120}}>
    {side(0, 0, 1080, B)}{side(0, 1920 - B, 1080, B)}{side(0, B, B, 1920 - 2 * B)}{side(1080 - B, B, B, 1920 - 2 * B)}
    <div style={{position: 'absolute', left: B, top: B, width: 1080 - 2 * B, height: 1920 - 2 * B, boxSizing: 'border-box', border: '3px solid #141414', boxShadow: 'inset 0 0 18px rgba(0,0,0,0.25)'}} />
  </AbsoluteFill>;
};

/* ═════════════ transition « Iris de Deming » (modèle récent) ═════════════ */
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
const DemingTransition: React.FC<{items: [number, string, string, string, number][]; label?: string}> = ({items, label = 'PARTIE'}) => {
  const t = useT();
  const cur = items.find(([a]) => t >= a - 0.7 && t <= a + 1.1);
  const moving = cur ? (t < cur[0] - 0.08 || t > cur[0] + 0.46) : false;
  return <>{cur && (moving ? <CameraMotionBlur samples={14} shutterAngle={180}><DtVisual cur={cur} label={label} /></CameraMotionBlur> : <AbsoluteFill><DtVisual cur={cur} label={label} /></AbsoluteFill>)}</>;
};
const DtVisual: React.FC<{cur: [number, string, string, string, number]; label: string}> = ({cur, label}) => {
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
  const tilt = 30 * (1 - close) - 24 * open;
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
    <div style={{position: 'absolute', inset: 0, perspective: 1700, perspectiveOrigin: '50% 50%'}}>
    <div style={{position: 'absolute', inset: 0, transform: `rotateX(${tilt}deg) scale(${breathe})`, transformOrigin: '540px 960px'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs>
        {DT_Q.map(([l, , c, d]) => <linearGradient key={l} id={`dtG${l}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={d} /></linearGradient>)}
        <filter id="dtGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
        <filter id="dtSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="dtRingSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#000" floodOpacity="0.55" /></filter>
        <radialGradient id="dtDisc" cx="540" cy="930" r={R} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.85" stopColor="#F6F8FC" /><stop offset="1" stopColor="#E3E8F2" /></radialGradient>
      </defs>
      <g opacity={0.3 * hold} filter="url(#dtGlow)">
        {DT_Q.map(([l, , c], i) => { const am = -45 + i * 90 + spin; return <circle key={l} cx={540 + (R + W) * 1.15 * Math.cos(am * Math.PI / 180)} cy={960 + (R + W) * 1.15 * Math.sin(am * Math.PI / 180)} r={170} fill={c} />; })}
      </g>
      <g opacity={tk * (1 - open)}>
        {Array.from({length: 120}).map((_, i) => { const ang = i * 3 - t * 9; const big = i % 10 === 0, mid = i % 5 === 0;
          const r0 = R + W + 22, r1 = r0 + (big ? 30 : mid ? 18 : 10);
          return i / 120 < tk ? <line key={i} x1={540 + r0 * Math.cos(ang * Math.PI / 180)} y1={960 + r0 * Math.sin(ang * Math.PI / 180)} x2={540 + r1 * Math.cos(ang * Math.PI / 180)} y2={960 + r1 * Math.sin(ang * Math.PI / 180)} stroke={TO_GOLD} strokeWidth={big ? 3 : 1.5} opacity={big ? 0.95 : 0.55} /> : null; })}
        <circle cx={540} cy={960} r={R + W + 82} fill="none" stroke={TO_GOLD} strokeWidth={1.2} opacity={0.35} strokeDasharray={`${2 * Math.PI * (R + W + 82) * tk} 9999`} />
      </g>
      <circle cx={540} cy={960} r={R + 1} fill="url(#dtDisc)" opacity={disc} />
      <g filter="url(#dtRingSh)">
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
      <g opacity={0.55 * hold} filter="url(#dtSoft)">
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
          {title.split(' ').map((wd, i) => { const k = txt(0.14 + i * 0.05, 0.35); return <span key={i} style={{display: 'inline-block', marginRight: 12, opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 18}px)`}}>{wd}</span>; })}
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
      <rect x={-60} y={yTop - 22} width={1200} height={44} fill="url(#dtFl)" opacity={0.35} filter="url(#dtFlB)" />
      <rect x={40} y={yTop - 2} width={1000} height={4} fill="url(#dtFl)" />
      <circle cx={540} cy={yTop} r={70} fill="url(#dtStar)" />
    </svg>
  </AbsoluteFill>;
};

/* ═════════════ son : voix d'origine seule (musique retirée), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;
const CUES: Sfx[] = [
  {at: 0.55, s: 'soft-whoosh', v: 0.5, dur: 1.5},
  {at: o(1.25), s: 'soft-whoosh', v: 0.35, dur: 1.5},
  ...[0, 3, 6].map((i) => ({at: o(2.55 + i * 0.1), s: 'page', v: 0.45})),
  {at: o(5.85), s: 'sfx/swish', v: 0.35},
  ...[6.45, 6.65, 6.95, 8.95, 9.2, 9.5].map((at) => ({at: o(at), s: 'sfx/pop', v: 0.4})),
  ...[A1, A2, A3].map((a) => ({at: o(a + 0.6), s: 'sfx/thud', v: 0.35})),
  ...[13.6, 30.0, 40.4, 41.0].map((at) => ({at: o(at), s: 'sfx/click', v: 0.35})),
  ...[0, 1, 2, 3, 4].map((i) => ({at: o(18.0 + i * 0.22), s: 'tick', v: 0.4})),
  ...[19.45, 20.95, 33.35, 33.85, 43.4, 44.4].map((at) => ({at: o(at), s: 'sfx/swish', v: 0.35})),
  ...[26.0, 26.15, 26.3, 26.45, 49.4, 49.52, 49.64].map((at) => ({at: o(at), s: 'sfx/pop', v: 0.3})),
  {at: o(29.4), s: 'sfx/whoosh', v: 0.3},
  ...[30.5, 52.8, 53.85, 55.0].map((at) => ({at: o(at), s: 'validation', v: 0.35})),
  {at: o(37.95), s: 'sfx/ding', v: 0.35},
  {at: o(46.9), s: 'notification', v: 0.35},
  {at: o(50.15), s: 'deep-hit', v: 0.35},
  ...IRIS.flatMap(([a]) => [
    {at: a - 0.7, s: 'soft-whoosh', v: 0.8, dur: 1},
    ...[0, 1, 2, 3].map((i) => ({at: a - 0.42 + i * 0.07, s: 'sfx/click', v: 0.28})),
    {at: a - 0.12, s: 'sfx/thud', v: 0.52},
    {at: a + 0.52, s: 'sfx/whoosh', v: 0.48},
  ]),
  {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2},
];

export const NormesIsoEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <SIntro />
    <SPaper />
    <SThree />
    <SRule a={A1 + 0.05} b={12.55} k="RÈGLE N°1" n="9001" sub="Qualité" bg={NV2} />
    <SClient />
    <SMeasure />
    <SRule a={A2 + 0.05} b={25.0} k="RÈGLE N°2" n="14001" sub="Environnement" bg={GR} green />
    <SOutward />
    <SRegulator />
    <SIndic />
    <SRule a={A3 + 0.05} b={37.45} k="RÈGLE N°3" n="45001" sub="Santé & sécurité" bg={DK} border={GR} green />
    <SShield />
    <SAccidents />
    <SRisk />
    <SBalance />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><PillCaptions /></AbsoluteFill>
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Audio src={staticFile('voix-normes-iso-epure-origine.m4a')} />
    <SoundDesign cues={CUES.map((c) => (c.s === 'signature-marque' ? c : {...c, v: (c.v ?? 0.3) * SFX_GAIN}))} />
  </AbsoluteFill>
);
