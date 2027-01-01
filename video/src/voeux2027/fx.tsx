// Vœux 2027 — moteurs visuels déterministes (étoiles, feux d'artifice, particules du millésime, confettis).
// Tout est calculé à partir du temps : chaque image se rend seule, dans n'importe quel ordre.
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const GOLD = '#F7C652';
export const ORANGE = '#FF9E3D';
export const JADE = '#3DDC97';
export const IVORY = '#FFF6E0';
export const MIST = '#A9B4CE';
export const SERIF = "'Bodoni Moda', serif"; // Didone des maisons de luxe (titres, millésime, chiffres)
export const SANS = "'Jost', sans-serif"; // géométrique de la famille Futura (texte, capitales espacées)

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const eo = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const eio = (p: number) => {
  const x = clamp(p);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const ss = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const hash = (a: number, b = 0) => {
  let h = Math.imul((a | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((b | 0) + 0x632be5ab, 0xc2b2ae35);
  h ^= h >>> 13;
  h = Math.imul(h, 0x27d4eb2f);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};

// ---------- Polices Google Fonts enregistrées dans public/voeux-2027/fonts (Bodoni Moda, Jost) ----------
let fontPromise: Promise<void> | null = null;
export const fontsReady = () => {
  if (!fontPromise) {
    const faces = [
      new FontFace('Bodoni Moda', `url(${staticFile('voeux-2027/fonts/bodoni-moda-latin.woff2')}) format('woff2')`, {weight: '400 900'}),
      new FontFace('Bodoni Moda', `url(${staticFile('voeux-2027/fonts/bodoni-moda-italic-latin.woff2')}) format('woff2')`, {weight: '400 900', style: 'italic'}),
      new FontFace('Jost', `url(${staticFile('voeux-2027/fonts/jost-latin.woff2')}) format('woff2')`, {weight: '100 900'}),
    ];
    fontPromise = Promise.all(faces.map((f) => f.load()))
      .then((l) => l.forEach((f) => document.fonts.add(f)))
      .then(() => document.fonts.ready)
      .then(() => undefined);
  }
  return fontPromise;
};
export const useFonts = () => {
  const [h] = useState(() => delayRender('polices vœux 2027'));
  useEffect(() => {
    fontsReady().then(() => continueRender(h));
  }, [h]);
};

// ---------- Sprites lumineux ----------
const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const sprites = new Map<string, HTMLCanvasElement>();
export const sprite = (color: string) => {
  let c = sprites.get(color);
  if (!c) {
    c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.14, rgba(color, 1));
    g.addColorStop(0.36, rgba(color, 0.42));
    g.addColorStop(1, rgba(color, 0));
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    sprites.set(color, c);
  }
  return c;
};

// ---------- Calque canvas piloté par le temps absolu ----------
export const CanvasLayer: React.FC<{draw: (ctx: CanvasRenderingContext2D, t: number) => void; opacity?: number}> = ({draw, opacity = 1}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, W, H);
    draw(ctx, frame / FPS);
  }, [frame, draw]);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity}} />;
};

// ---------- Ciel étoilé ----------
const STARS = Array.from({length: 170}, (_, i) => ({
  x: hash(i, 1) * W,
  y: hash(i, 2) * H,
  r: 0.7 + Math.pow(hash(i, 3), 3) * 2.4,
  f: 0.25 + hash(i, 4) * 0.9,
  ph: hash(i, 5) * Math.PI * 2,
  glint: hash(i, 6) > 0.93,
}));
export const Sky: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 85% 60% at 50% 46%, #10204A 0%, #0A1533 45%, #03060F 100%)'}} />
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      {STARS.map((s, i) => {
        const o = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.f * Math.PI * 2 + s.ph));
        return s.glint ? (
          <g key={i} opacity={o} transform={`translate(${s.x} ${s.y})`}>
            <path d={`M0 ${-s.r * 4.5} L${s.r * 0.6} 0 L0 ${s.r * 4.5} L${-s.r * 0.6} 0 Z M${-s.r * 4.5} 0 L0 ${s.r * 0.6} L${s.r * 4.5} 0 L0 ${-s.r * 0.6} Z`} fill={IVORY} />
            <circle r={s.r * 1.1} fill="#fff" />
          </g>
        ) : (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={i % 7 === 0 ? GOLD : IVORY} opacity={o * 0.85} />
        );
      })}
    </svg>
  </>
);

// ---------- Feux d'artifice ----------
export type Shell = {t: number; x: number; y: number; c: string; c2?: string; n?: number; r?: number; rise?: number; a?: number; x0?: number};
const GRAV = 170;
const DRAG = 1.8;
const LIFE = 1.9;
const sparkAt = (x: number, y: number, vx: number, vy: number, tau: number): [number, number] => {
  const f = (1 - Math.exp(-DRAG * tau)) / DRAG;
  return [x + vx * f, y + vy * f + 0.5 * GRAV * tau * tau];
};
export const drawFireworks = (ctx: CanvasRenderingContext2D, shells: Shell[], t: number) => {
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  shells.forEach((s, si) => {
    const rise = s.rise ?? 0.95;
    const a = s.a ?? 1;
    const seed = si * 131 + Math.round(s.t * 97);
    if (t < s.t - rise || t > s.t + LIFE) return;
    if (t < s.t) {
      const p = (t - (s.t - rise)) / rise;
      const x0 = s.x0 ?? s.x + (hash(seed, 1) - 0.5) * 160;
      const pos = (q: number): [number, number] => {
        const e = 1 - Math.pow(1 - q, 2.1);
        return [x0 + (s.x - x0) * e + Math.sin(q * 9 + seed) * 3, H + 40 + (s.y - H - 40) * e];
      };
      for (let k = 12; k >= 0; k--) {
        const q = p - k * 0.016;
        if (q < 0) continue;
        const [x, y] = pos(q);
        ctx.globalAlpha = a * (1 - k / 13) * 0.85;
        const r = 14 - k * 0.8;
        ctx.drawImage(sprite(k < 2 ? IVORY : GOLD), x - r, y - r, r * 2, r * 2);
      }
      return;
    }
    const tau = t - s.t;
    const n = s.n ?? 72;
    const R = s.r ?? 360;
    if (tau < 0.3) {
      ctx.globalAlpha = a * (1 - tau / 0.3) * 0.9;
      const rr = 60 + tau * 700;
      ctx.drawImage(sprite(IVORY), s.x - rr, s.y - rr, rr * 2, rr * 2);
    }
    const fade = Math.pow(Math.max(0, 1 - tau / LIFE), 1.3);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + hash(seed, i) * 0.35;
      const sp = R * (0.5 + 0.5 * hash(seed, i + 500)) * DRAG;
      const vx = Math.cos(ang) * sp;
      const vy = Math.sin(ang) * sp;
      const col = s.c2 && i % 3 === 0 ? s.c2 : s.c;
      const tw = tau > LIFE * 0.5 ? (hash(seed + i, Math.floor(t * FPS)) > 0.32 ? 1 : 0.2) : 1;
      const [x1, y1] = sparkAt(s.x, s.y, vx, vy, tau);
      const [x0, y0] = sparkAt(s.x, s.y, vx, vy, Math.max(0, tau - 0.16));
      ctx.globalAlpha = a * fade * tw * 0.5;
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      ctx.globalAlpha = a * fade * tw;
      const r = 9;
      ctx.drawImage(sprite(col), x1 - r, y1 - r, r * 2, r * 2);
    }
  });
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
};

// ---------- Particules du millésime (2026 → explosion → 2027) ----------
export type Millesime = {a: Float32Array; b: Float32Array; n: number};
const sampleText = (txt: string, cy: number, fs: number) => {
  const h = 520;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.font = `700 ${fs}px 'Bodoni Moda'`;
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, W / 2, h / 2);
  const d = ctx.getImageData(0, 0, W, h).data;
  const pts: number[] = [];
  const step = 6;
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 120) pts.push(x + (hash(x, y) - 0.5) * 3, y - h / 2 + cy + (hash(y, x) - 0.5) * 3);
  return pts;
};
const shuffle = (pts: number[], seed: number) => {
  const n = pts.length / 2;
  const idx = Array.from({length: n}, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(hash(seed, i) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx.flatMap((i) => [pts[i * 2], pts[i * 2 + 1]]);
};
export const buildMillesime = (cy: number): Millesime => {
  const probe = document.createElement('canvas').getContext('2d')!;
  let fs = 380;
  probe.font = `700 ${fs}px 'Bodoni Moda'`;
  const w = Math.max(probe.measureText('2026').width, probe.measureText('2027').width);
  if (w > 900) fs = (fs * 900) / w;
  const A = shuffle(sampleText('2026', cy, fs), 7);
  const B = shuffle(sampleText('2027', cy, fs), 11);
  const n = Math.max(A.length, B.length) / 2;
  const a = new Float32Array(n * 2);
  const b = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const ia = i % (A.length / 2);
    const ib = i % (B.length / 2);
    a[i * 2] = A[ia * 2];
    a[i * 2 + 1] = A[ia * 2 + 1];
    b[i * 2] = B[ib * 2];
    b[i * 2 + 1] = B[ib * 2 + 1];
  }
  return {a, b, n};
};
export const useMillesime = (cy: number) => {
  const [m, setM] = useState<Millesime | null>(null);
  const [h] = useState(() => delayRender('particules 2026-2027'));
  useEffect(() => {
    fontsReady().then(() => {
      setM(buildMillesime(cy));
      continueRender(h);
    });
  }, [cy, h]);
  return m;
};

export type MTimes = {rise: number; exp: number; g0: number; g1: number; cx: number; cy: number};
export const drawMillesime = (ctx: CanvasRenderingContext2D, m: Millesime, t: number, T: MTimes, alpha: number) => {
  if (alpha <= 0.001) return;
  ctx.globalCompositeOperation = 'lighter';
  const cols = [GOLD, GOLD, GOLD, ORANGE, IVORY];
  for (let i = 0; i < m.n; i++) {
    const ax = m.a[i * 2];
    const ay = m.a[i * 2 + 1];
    const bx = m.b[i * 2];
    const by = m.b[i * 2 + 1];
    const h1 = hash(i, 21);
    const h2 = hash(i, 22);
    const h3 = hash(i, 23);
    let x: number;
    let y: number;
    let o = 0.9;
    if (t < T.exp) {
      const s0 = T.rise + h1 * 0.75;
      const p = clamp((t - s0) / 1.0);
      if (p <= 0) continue;
      const e = eo(p);
      const sx = 90 + h2 * (W - 180);
      const sy = H + 40 + h3 * 260;
      x = sx + (ax - sx) * e + Math.sin(p * Math.PI) * (h3 - 0.5) * 260;
      y = sy + (ay - sy) * e;
      o = 0.35 + 0.6 * e;
      if (p >= 1) {
        x += Math.sin(t * 7 + i) * 1.2;
        y += Math.cos(t * 6 + i * 1.7) * 1.2;
      }
    } else {
      const tau = t - T.exp;
      const dx = ax - T.cx;
      const dy = ay - T.cy;
      const dl = Math.hypot(dx, dy) || 1;
      const sp = 900 + h2 * 1300;
      const ang = Math.atan2(dy, dx) + (h3 - 0.5) * 0.9;
      const f = (1 - Math.exp(-3 * tau)) / 3;
      const ex = ax + Math.cos(ang) * sp * f + (dx / dl) * 20;
      const ey = ay + Math.sin(ang) * sp * f + 0.5 * 160 * tau * tau;
      const w = ss(T.g0, T.g1 + h1 * 0.15, t);
      x = ex + (bx - ex) * w;
      y = ey + (by - ey) * w;
      o = 1;
      if (w >= 1) {
        x += Math.sin(t * 6 + i) * 1.1;
        y += Math.cos(t * 5 + i * 1.3) * 1.1;
        o = 0.78 + 0.22 * Math.sin(t * 4 + i * 0.7);
      }
    }
    const r = 5 + h1 * 4;
    ctx.globalAlpha = o * alpha;
    ctx.drawImage(sprite(cols[i % cols.length]), x - r, y - r, r * 2, r * 2);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
};

// ---------- Confettis et poussière de lumière ----------
const CONF = Array.from({length: 90}, (_, i) => ({
  x: hash(i, 31) * W,
  sp: 170 + hash(i, 32) * 230,
  sway: 20 + hash(i, 33) * 50,
  f: 0.6 + hash(i, 34) * 1.2,
  rot: hash(i, 35) * 360,
  vr: (hash(i, 36) - 0.5) * 400,
  w: 10 + hash(i, 37) * 10,
  c: [GOLD, GOLD, ORANGE, IVORY, JADE][i % 5],
  y0: -hash(i, 38) * H,
}));
export const Confetti: React.FC<{t: number; t0: number; opacity?: number}> = ({t, t0, opacity = 1}) => {
  const dt = t - t0;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity}}>
      {CONF.map((c, i) => {
        const y = ((c.y0 + dt * c.sp) % (H + 200)) - 60;
        const x = c.x + Math.sin(dt * c.f * 2 + i) * c.sway;
        const flip = Math.cos(dt * c.f * 5 + i);
        return <rect key={i} x={-c.w / 2} y={-c.w * 0.3} width={c.w} height={c.w * 0.6} rx={2} fill={c.c} opacity={0.85} transform={`translate(${x} ${y}) rotate(${c.rot + dt * c.vr}) scale(1 ${flip})`} />;
      })}
    </svg>
  );
};
const DUST = Array.from({length: 46}, (_, i) => ({x: hash(i, 41) * W, y: hash(i, 42) * H, r: 2 + hash(i, 43) * 7, f: 0.15 + hash(i, 44) * 0.3, ph: hash(i, 45) * 6.28}));
export const Dust: React.FC<{t: number; color?: string; opacity?: number}> = ({t, color = GOLD, opacity = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity}}>
    <defs>
      <radialGradient id="v27dust">
        <stop offset="0" stopColor={color} stopOpacity={0.9} />
        <stop offset="1" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    {DUST.map((d, i) => (
      <circle key={i} cx={d.x + Math.sin(t * d.f + d.ph) * 40} cy={((d.y - t * 18 * (1 + d.f)) % H + H) % H} r={d.r * 2.2} fill="url(#v27dust)" opacity={0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.3 + d.ph))} />
    ))}
  </svg>
);
