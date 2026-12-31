/**
 * Séquence « schéma » en volume de la capsule « Eau de Javel : les erreurs à ne jamais faire » (règle 8 de CLAUDE.md),
 * construite sur le modèle validé `src/testPompe3D/` (éclairage, ombres douces, reflets, caméra en orbite calée sur la voix),
 * repris de `hierarchieMesuresPrevention/Pyramide3D.tsx`. Décor : un plan de travail de buanderie carrelé, un seau.
 *   1. montage pièce par pièce du flacon d'eau de Javel : le flacon se pose, l'étiquette glisse, le bouchon se visse ;
 *   2. fonctionnement : erreur 1, le détartrant (acide) glisse à côté, les deux flacons se lèvent et versent dans le seau,
 *      le chlore gazeux (jaune-vert) monte ; erreur 2, même chose avec l'ammoniaque (gaz chloraminés) ; erreur 3, la Javel
 *      est transvasée dans une bouteille alimentaire sans étiquette ;
 *   3. bonnes pratiques : le flacon pivote pour montrer son mode d'emploi, les trois produits s'écartent derrière des
 *      séparations, puis vue éclatée verticale du flacon d'origine et remontée (bouchon revissé, étiquette replacée).
 * Les étiquettes du volume sont génériques (aucune marque). Tous les temps sont en temps de la voix (`ts`).
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

type V3 = [number, number, number];
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const rnd = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const FOV = 32;
/** décalage vertical de la vue : le point visé apparaît à 760 px (entre le titre et le panneau du bas) */
const VO = 200;

/* ═════════════ temps (voix) ═════════════ */
export const J3 = {
  start: 13.25, end: 47.75,
  body: 13.9, label: 14.6, cap: 15.2, jav: 16.0,
  acidIn: 16.45, acidTag: 17.04, detart: 18.36, capOff: 18.55,
  pour1: 19.1, hold1: 20.9, gas1: 20.1, tox: 21.62, vent1: 22.9,
  acidOut: 23.2, ammIn: 24.55, ammTag: 25.3,
  pour2: 26.0, hold2: 27.6, gas2: 27.3, chl: 27.82, dang: 28.62, vent2: 30.0,
  ammOut: 30.15, foodIn: 30.86, pour3: 31.3, hold3: 32.9, foodTag: 32.46, noId: 33.8,
  bp: 35.17, foodOut: 35.5, center: 35.6, capBack: 36.5,
  spin: 37.6, spinBack: 40.3,
  rowIn: 40.85, apart: 41.66, walls: 41.9, rowOut: 43.3,
  exp0: 44.2, exp1: 44.9, close: 45.5, closeE: 46.25, ident: 46.85, identE: 47.3,
};
/** levées de la vue éclatée (bouchon, étiquette) */
const EXP_CAP = 1.75, EXP_LAB = 2.05;

/* ═════════════ flacons : profils (rayon, hauteur) ═════════════ */
const V = (pts: [number, number][]) => pts.map(([r, y]) => new THREE.Vector2(r, y));
const JAV_P = V([[0, 0], [0.6, 0], [0.68, 0.06], [0.7, 0.18], [0.7, 1.7], [0.67, 1.9], [0.52, 2.12], [0.31, 2.26], [0.25, 2.3], [0.25, 2.46], [0, 2.46]]);
const ACI_P = V([[0, 0], [0.5, 0], [0.55, 0.06], [0.56, 0.2], [0.56, 1.95], [0.5, 2.15], [0.3, 2.35], [0.2, 2.45], [0.2, 2.6], [0, 2.6]]);
const AMM_P = V([[0, 0], [0.62, 0], [0.66, 0.08], [0.66, 1.65], [0.58, 1.9], [0.32, 2.1], [0.22, 2.18], [0.22, 2.34], [0, 2.34]]);
const FOOD_P = V([[0, 0], [0.55, 0], [0.6, 0.08], [0.6, 0.5], [0.55, 0.62], [0.6, 0.75], [0.6, 1.55], [0.45, 1.85], [0.24, 2.05], [0.2, 2.12], [0.2, 2.26], [0, 2.26]]);
const BUCKET_P = V([[0, 0], [0.76, 0], [0.94, 1.44], [0.89, 1.44], [0.71, 0.07], [0, 0.07]]);
type Kind = 'jav' | 'acid' | 'amm' | 'food';
const MOUTH: Record<Kind, number> = {jav: 2.46, acid: 2.6, amm: 2.34, food: 2.26};
const CAP: Record<Kind, {r: number; h: number; c: string}> = {jav: {r: 0.31, h: 0.34, c: '#1F5BD8'}, acid: {r: 0.26, h: 0.3, c: '#FFFFFF'}, amm: {r: 0.28, h: 0.3, c: '#0D8A9E'}, food: {r: 0.23, h: 0.2, c: '#2E9E46'}};
const LABEL: Record<Exclude<Kind, 'food'>, {r: number; h: number; y: number}> = {jav: {r: 0.712, h: 1.15, y: 1.0}, acid: {r: 0.572, h: 1.0, y: 1.05}, amm: {r: 0.672, h: 0.95, y: 0.95}};

/* ═════════════ positions sur le plan de travail ═════════════ */
const JX0 = -2.0, X2 = 2.0, Z0 = 0.5, FX = 0.1;
const TH = 1.95;
/** pose de versement : base du flacon telle que le goulot arrive au point visé */
const pourBase = (k: Kind, sign: number, mx: number, my: number): [number, number] => {
  const th = -sign * TH, h = MOUTH[k];
  return [mx - (-h * Math.sin(th)), my - h * Math.cos(th)];
};
const BUCKET_TOP = 1.44;
const P_JAV_B = pourBase('jav', 1, -0.3, BUCKET_TOP + 0.9);
const P_SEC_B = (k: Kind) => pourBase(k, -1, 0.3, BUCKET_TOP + 0.9);
const P_JAV_F = pourBase('jav', 1, FX - 0.05, MOUTH.food + 0.35);
type BS = {x: number; y: number; z: number; rz: number; ry: number; vis: boolean};
/** fenêtre de versement : levée, maintien, retour */
const pourK = (t: number, a: number, b: number) => eio(pg(t, a, a + 0.6)) * (1 - eio(pg(t, b, b + 0.6)));
const javState = (t: number): BS => {
  let x = JX0, y = 0;
  let rz = 0;
  y += (1 - back(pg(t, J3.body, J3.body + 0.55))) * 5.0;
  for (const [a, b, P] of [[J3.pour1, J3.hold1, P_JAV_B], [J3.pour2, J3.hold2, P_JAV_B], [J3.pour3, J3.hold3, P_JAV_F]] as [number, number, [number, number]][]) {
    const k = pourK(t, a, b);
    if (k > 0) { x = lp(x, P[0], k); y = lp(y, P[1], k); rz = lp(0, -TH, k); }
  }
  x = lp(x, 0, eio(pg(t, J3.center, J3.center + 0.8)));
  const ry = eio(pg(t, J3.spin, J3.spin + 0.8)) * Math.PI + eio(pg(t, J3.spinBack, J3.spinBack + 0.5)) * Math.PI;
  return {x, y, z: Z0, rz, ry, vis: t >= J3.body};
};
const secState = (t: number, k: 'acid' | 'amm'): BS => {
  const A = k === 'acid'
    ? {in: J3.acidIn, out: J3.acidOut, pour: J3.pour1, hold: J3.hold1, side: -1}
    : {in: J3.ammIn, out: J3.ammOut, pour: J3.pour2, hold: J3.hold2, side: 1};
  let x = lp(7.5, X2, eo(pg(t, A.in, A.in + 0.7)));
  x = lp(x, 8.5, eio(pg(t, A.out, A.out + 0.6)));
  let y = 0, rz = 0;
  const kp = pourK(t, A.pour, A.hold);
  if (kp > 0) { const P = P_SEC_B(k); x = lp(x, P[0], kp); y = lp(0, P[1], kp); rz = lp(0, TH, kp); }
  /* retour en rangée pour « ne mélangez jamais », puis écartement */
  const rowK = eo(pg(t, J3.rowIn, J3.rowIn + 0.55));
  if (t >= J3.rowIn) {
    const from = 8.5 * A.side;
    x = lp(from, 2.4 * A.side, rowK);
    x = lp(x, 3.0 * A.side, eio(pg(t, J3.apart, J3.apart + 0.45)));
    x = lp(x, 8.5 * A.side, eio(pg(t, J3.rowOut, J3.rowOut + 0.5)));
  }
  const vis = (t >= A.in && t < A.out + 0.65) || (t >= J3.rowIn && t < J3.rowOut + 0.55);
  return {x, y, z: Z0, rz, ry: 0, vis};
};
const foodState = (t: number): BS => {
  let x = lp(7.5, FX, eo(pg(t, J3.foodIn, J3.foodIn + 0.6)));
  x = lp(x, 8.5, eio(pg(t, J3.foodOut, J3.foodOut + 0.55)));
  return {x, y: 0, z: Z0, rz: 0, ry: 0, vis: t >= J3.foodIn && t < J3.foodOut + 0.6};
};
/** le seau tombe sur le plan de travail juste avant le premier versement */
const BUCKET_IN = 18.45;
const bucketPos = (t: number): V3 => {
  const zb = Z0;
  const yb = (1 - back(pg(t, BUCKET_IN, BUCKET_IN + 0.55))) * 6;
  const xb = lp(0, 9, eio(pg(t, 30.2, 30.8)));
  return [xb, yb, zb];
};
/** niveau du liquide dans le seau */
const bucketLevel = (t: number) => {
  let l = 0.1 + 0.65 * pg(t, J3.pour1 + 0.6, J3.hold1);
  l = lp(l, 0.1, pg(t, J3.vent1, J3.vent1 + 0.7));
  if (t >= J3.pour2) l = 0.1 + 0.65 * pg(t, J3.pour2 + 0.6, J3.hold2);
  return l;
};
/** point local d'un flacon (axe), en coordonnées du monde */
const worldOf = (s: BS, ly: number): V3 => [s.x - ly * Math.sin(s.rz), s.y + ly * Math.cos(s.rz), s.z];
/** bouchon de la Javel : vissé, posé de côté pendant les erreurs, revissé ; montée en vue éclatée */
const JCAP_Y = 2.47;
const CAP_ASIDE: V3 = [-4.05, CAP.jav.h / 2, 1.55];
const javCapOff = (t: number) => eio(pg(t, J3.capOff, J3.capOff + 0.45)) * (1 - eio(pg(t, J3.capBack, J3.capBack + 0.5)));
const javCapLift = (t: number) => (1 - eo(pg(t, J3.cap, J3.cap + 0.45))) * 3.0 + eio(pg(t, J3.exp0, J3.exp1)) * (1 - eio(pg(t, J3.close, J3.closeE))) * EXP_CAP;
const javCapSpin = (t: number) => (1 - eo(pg(t, J3.cap, J3.cap + 0.45))) * 5 + eio(pg(t, J3.exp0, J3.exp1)) * (1 - eio(pg(t, J3.close, J3.closeE))) * 7;
const javLabelLift = (t: number) => eio(pg(t, J3.exp0 + 0.1, J3.exp1 + 0.1)) * (1 - eio(pg(t, J3.ident, J3.identE))) * EXP_LAB;
/** l'étiquette arrive en glissant depuis la droite */
const javLabelSlide = (t: number) => (1 - eo(pg(t, J3.label, J3.label + 0.55))) * 5.5;

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k = (a: number, b: number) => eio(pg(t, a, b));
  let r = 16, az = 12, el = 12;
  let tg: V3 = [-1.5, 1.2, Z0];
  const mix = (q: number[], kk: number) => { r = lp(r, q[0], kk); az = lp(az, q[1], kk); el = lp(el, q[2], kk); tg = [lp(tg[0], q[3], kk), lp(tg[1], q[4], kk), lp(tg[2], q[5], kk)]; };
  mix([20, 6, 11, 0, 1.5, Z0], k(J3.acidIn - 0.3, J3.acidIn + 0.9));
  mix([22, 12, 10, 0, 1.64, Z0], k(J3.pour1 - 0.3, J3.gas1 + 0.4));
  mix([20, -8, 11, 0, 1.5, Z0], k(J3.vent1, J3.ammIn + 0.6));
  mix([22, -12, 10, 0, 1.64, Z0], k(J3.pour2 - 0.3, J3.chl));
  mix([20, 0, 11, -0.9, 1.5, Z0], k(J3.ammOut, J3.foodIn + 0.6));
  mix([18, 14, 12, 0, 1.35, Z0], k(J3.bp, J3.center + 0.6));
  mix([9.5, 0, 5, 0, 1.05, Z0], k(J3.spin - 0.6, J3.spin + 0.3));
  mix([26, 0, 10, 0, 1.94, Z0], k(J3.rowIn - 0.4, J3.apart + 0.5));
  mix([17.1, 18, 7, 0, 2.9, Z0], k(J3.rowOut - 0.1, J3.exp0 + 0.3));
  az += 0.35 * (t - J3.start);
  const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180;
  return {pos: [tg[0] + r * Math.cos(E) * Math.sin(A), tg[1] + r * Math.sin(E), tg[2] + r * Math.cos(E) * Math.cos(A)], tgt: tg};
};
const setupCam = (cam: THREE.PerspectiveCamera, t: number) => {
  const {pos, tgt} = camAt(t);
  cam.fov = FOV; cam.position.set(...pos); cam.lookAt(...tgt);
  cam.setViewOffset(1080, 1920, 0, VO, 1080, 1920);
  cam.updateMatrixWorld(); cam.updateProjectionMatrix();
};
const CameraRig: React.FC<{t: number}> = ({t}) => {
  const {camera} = useThree();
  setupCam(camera as THREE.PerspectiveCamera, t);
  return null;
};
const Setup: React.FC = () => {
  const {gl, scene} = useThree();
  useLayoutEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.8;
  }, [gl, scene]);
  return null;
};

/* ═════════════ textures : étiquettes génériques, carrelage, plan de travail ═════════════ */
const once = <T,>(f: () => T) => { let v: T | null = null; return () => (v ??= f()); };
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  draw(g);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
};
/** pictogramme de danger générique (losange rouge, symbole simplifié) */
const picto = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, kind: 'corr' | 'env' | 'excl') => {
  g.save(); g.translate(cx, cy); g.rotate(Math.PI / 4);
  g.fillStyle = '#fff'; g.fillRect(-s / 2, -s / 2, s, s); g.lineWidth = s * 0.09; g.strokeStyle = '#E2001A'; g.strokeRect(-s / 2 + g.lineWidth / 2, -s / 2 + g.lineWidth / 2, s - g.lineWidth, s - g.lineWidth);
  g.restore(); g.fillStyle = '#111';
  if (kind === 'excl') { g.fillRect(cx - s * 0.05, cy - s * 0.32, s * 0.1, s * 0.36); g.beginPath(); g.arc(cx, cy + s * 0.18, s * 0.06, 0, Math.PI * 2); g.fill(); }
  if (kind === 'corr') { g.fillRect(cx - s * 0.36, cy + s * 0.12, s * 0.3, s * 0.07); g.fillRect(cx + s * 0.04, cy + s * 0.12, s * 0.32, s * 0.07); g.save(); g.translate(cx - s * 0.2, cy - s * 0.16); g.rotate(-0.5); g.fillRect(-s * 0.05, -s * 0.16, s * 0.1, s * 0.3); g.restore(); g.save(); g.translate(cx + s * 0.2, cy - s * 0.16); g.rotate(0.5); g.fillRect(-s * 0.05, -s * 0.16, s * 0.1, s * 0.3); g.restore(); [[-0.12, 0.0], [0.13, 0.02]].forEach(([dx, dy]) => { g.beginPath(); g.arc(cx + dx * s, cy + dy * s, s * 0.035, 0, Math.PI * 2); g.fill(); }); }
  if (kind === 'env') { g.fillRect(cx - s * 0.3, cy + s * 0.2, s * 0.6, s * 0.05); g.beginPath(); g.ellipse(cx + s * 0.08, cy + s * 0.08, s * 0.16, s * 0.06, 0, 0, Math.PI * 2); g.fill(); g.fillRect(cx - s * 0.18, cy - s * 0.3, s * 0.05, s * 0.5); g.fillRect(cx - s * 0.28, cy - s * 0.2, s * 0.2, s * 0.04); }
};
const lines = (g: CanvasRenderingContext2D, x: number, y: number, w: number, n: number, gap: number, c = '#B8BEC8') => { g.fillStyle = c; for (let i = 0; i < n; i++) g.fillRect(x, y + i * gap, w * (i % 3 === 2 ? 0.6 : 1), gap * 0.32); };
const fit = (g: CanvasRenderingContext2D, txt: string, max: number, size: number, weight = 'bold') => { let s = size; do { g.font = `${weight} ${s}px "DejaVu Sans", sans-serif`; s -= 2; } while (g.measureText(txt).width > max && s > 10); };
const javFront = once(() => canvasTex(1024, 512, (g) => {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#1F5BD8'; g.fillRect(0, 22, 1024, 150);
  g.fillStyle = '#fff'; g.textAlign = 'center'; fit(g, 'EAU DE JAVEL', 760, 104); g.fillText('EAU DE JAVEL', 512, 134);
  picto(g, 420, 300, 140, 'corr'); picto(g, 604, 300, 140, 'env');
  g.fillStyle = '#E2001A'; fit(g, 'DANGER', 400, 62); g.fillText('DANGER', 512, 470);
}));
const javBack = once(() => canvasTex(1024, 512, (g) => {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#1F5BD8'; g.fillRect(0, 18, 1024, 96);
  g.fillStyle = '#fff'; g.textAlign = 'center'; fit(g, "MODE D'EMPLOI", 700, 70); g.fillText("MODE D'EMPLOI", 512, 92);
  lines(g, 190, 140, 644, 2, 26);
  g.fillStyle = '#E2001A'; fit(g, 'Ne pas utiliser en combinaison', 700, 44); g.fillText('Ne pas utiliser en combinaison', 512, 236);
  fit(g, "avec d'autres produits.", 700, 44); g.fillText("avec d'autres produits.", 512, 286);
  fit(g, "Au contact d'un acide, dégage un gaz toxique.", 720, 34); g.fillText("Au contact d'un acide, dégage un gaz toxique.", 512, 340);
  g.fillStyle = '#14213D'; fit(g, "Conserver dans l'emballage d'origine.", 700, 34); g.fillText("Conserver dans l'emballage d'origine.", 512, 392);
  lines(g, 190, 420, 644, 3, 26);
}));
const secLabel = (title: string, sub: string, band: string) => canvasTex(1024, 512, (g) => {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = band; g.fillRect(0, 26, 1024, 140);
  g.fillStyle = '#fff'; g.textAlign = 'center'; fit(g, title, 740, 96); g.fillText(title, 512, 130);
  g.fillStyle = band; fit(g, sub, 520, 64); g.fillText(sub, 512, 240);
  picto(g, 512, 380, 150, 'corr');
});
const acidLabel = once(() => secLabel('DÉTARTRANT', 'ACIDE', '#D9481C'));
const ammLabel = once(() => secLabel('AMMONIAQUE', 'NETTOYANT', '#0D8A9E'));
const tileTex = once(() => { const tx = canvasTex(512, 512, (g) => {
  g.fillStyle = '#F4F6F8'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 240 + Math.floor(rnd(i * 4 + j, 3) * 12); g.fillStyle = `rgb(${v},${v + 2},${v + 5})`; g.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
  g.fillStyle = '#C9D1DB'; for (let k = 0; k <= 512; k += 128) { g.fillRect(k - 3, 0, 6, 512); g.fillRect(0, k - 3, 512, 6); }
}); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(10, 5); return tx; });
const topTex = once(() => { const tx = canvasTex(1024, 1024, (g) => {
  g.fillStyle = '#E8E3D9'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 5000; i++) { const v = 205 + Math.floor(rnd(i, 7) * 40); g.fillStyle = `rgba(${v},${v - 4},${v - 10},0.35)`; g.fillRect(rnd(i, 1) * 1024, rnd(i, 2) * 1024, 3, 3); }
}); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(4, 2); return tx; });
const doorTex = once(() => canvasTex(512, 512, (g) => {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#D5DBE3'; g.lineWidth = 8; g.strokeRect(14, 14, 484, 484);
  g.fillStyle = '#9AA5B4'; g.fillRect(226, 40, 60, 14);
}));

/* ═════════════ matériaux ═════════════ */
const useMats = () => useMemo(() => ({
  jav: new THREE.MeshPhysicalMaterial({color: '#F5F7FA', roughness: 0.36, clearcoat: 0.35}),
  acid: new THREE.MeshPhysicalMaterial({color: '#E8613C', roughness: 0.35, clearcoat: 0.4}),
  amm: new THREE.MeshPhysicalMaterial({color: '#BFE3E8', roughness: 0.3, clearcoat: 0.5}),
  pet: new THREE.MeshPhysicalMaterial({color: '#DDEFF7', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide}),
  juice: new THREE.MeshStandardMaterial({color: '#E6EC8E', roughness: 0.2, transparent: true, opacity: 0.85}),
  bucket: new THREE.MeshPhysicalMaterial({color: '#5B7FA6', roughness: 0.45, clearcoat: 0.3, side: THREE.DoubleSide}),
  mixA: new THREE.MeshStandardMaterial({color: '#D6DE7C', roughness: 0.15}),
  mixB: new THREE.MeshStandardMaterial({color: '#D9E6E2', roughness: 0.15}),
  dropJ: new THREE.MeshStandardMaterial({color: '#EEF3C4', roughness: 0.1, emissive: '#5A5F2A', emissiveIntensity: 0.2}),
  dropA: new THREE.MeshStandardMaterial({color: '#F6A27E', roughness: 0.1}),
  dropM: new THREE.MeshStandardMaterial({color: '#BDE6F5', roughness: 0.1}),
  bubble: new THREE.MeshStandardMaterial({color: '#FFFFFF', roughness: 0.1, transparent: true, opacity: 0.8}),
  gasA: new THREE.MeshStandardMaterial({color: '#C9DA3E', emissive: '#6E7A14', emissiveIntensity: 0.35, roughness: 1, transparent: true, opacity: 0.5, depthWrite: false}),
  gasB: new THREE.MeshStandardMaterial({color: '#CDD7CB', emissive: '#6B7772', emissiveIntensity: 0.25, roughness: 1, transparent: true, opacity: 0.5, depthWrite: false}),
  wall: new THREE.MeshPhysicalMaterial({color: '#D7263D', transparent: true, opacity: 0.2, roughness: 0.2, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide}),
  hazard: new THREE.MeshStandardMaterial({color: '#F2C200', roughness: 0.5}),
}), []);
type Mats = ReturnType<typeof useMats>;
const capMat = (() => { const m: Record<string, THREE.MeshPhysicalMaterial> = {}; return (c: string) => (m[c] ??= new THREE.MeshPhysicalMaterial({color: c, roughness: 0.35, clearcoat: 0.6})); })();
const labelMat = (() => { const m = new Map<THREE.Texture, THREE.MeshStandardMaterial>(); return (tx: THREE.Texture) => { let v = m.get(tx); if (!v) { v = new THREE.MeshStandardMaterial({map: tx, roughness: 0.5, side: THREE.FrontSide}); m.set(tx, v); } return v; }; })();

/* ═════════════ objets ═════════════ */
const Cap: React.FC<{k: Kind}> = ({k}) => {
  const c = CAP[k];
  return <group>
    <mesh material={capMat(c.c)} castShadow><cylinderGeometry args={[c.r, c.r, c.h, 32]} /></mesh>
    <mesh material={capMat(c.c)} position={[0, c.h / 2, 0]} castShadow><cylinderGeometry args={[c.r * 0.86, c.r, 0.05, 32]} /></mesh>
    {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2; return <mesh key={i} material={capMat(c.c)} position={[Math.sin(a) * c.r, 0, Math.cos(a) * c.r]} rotation={[0, a, 0]}><boxGeometry args={[0.025, c.h * 0.8, 0.03]} /></mesh>; })}
  </group>;
};
/** demi-étiquettes (face avant et arrière), sans effet miroir */
const Label: React.FC<{r: number; h: number; y: number; front: THREE.Texture; back?: THREE.Texture}> = ({r, h, y, front, back: bk}) => <group position={[0, y, 0]}>
  <mesh material={labelMat(front)}><cylinderGeometry args={[r, r, h, 48, 1, true, -Math.PI / 2, Math.PI]} /></mesh>
  {bk && <mesh material={labelMat(bk)}><cylinderGeometry args={[r, r, h, 48, 1, true, Math.PI / 2, Math.PI]} /></mesh>}
  {!bk && <mesh material={labelMat(front)}><cylinderGeometry args={[r, r, h, 48, 1, true, Math.PI / 2, Math.PI]} /></mesh>}
</group>;
const Lathe: React.FC<{pts: THREE.Vector2[]; m: THREE.Material}> = ({pts, m}) => {
  const geo = useMemo(() => new THREE.LatheGeometry(pts, 56), [pts]);
  return <mesh geometry={geo} material={m} castShadow receiveShadow />;
};
const JavelBottle: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const s = javState(t);
  if (!s.vis) return null;
  const off = javCapOff(t), lift = javCapLift(t), spin = javCapSpin(t), ll = javLabelLift(t);
  const L = LABEL.jav;
  const capAttached = off <= 0.001;
  /* bouchon détaché : vol en arc entre le goulot et sa place sur le plan de travail */
  let fly: React.ReactNode = null;
  if (!capAttached) {
    const a = worldOf(s, JCAP_Y);
    const k = off;
    const p: V3 = [lp(a[0], CAP_ASIDE[0], k), lp(a[1], CAP_ASIDE[1], k) + Math.sin(k * Math.PI) * 1.1, lp(a[2], CAP_ASIDE[2], k)];
    fly = <group position={p} rotation={[0, (1 - k) * 4 + s.ry, lp(s.rz, 0, k)]}><Cap k="jav" /></group>;
  }
  return <>
    <group position={[s.x, s.y, s.z]} rotation={[0, 0, s.rz]}>
      <group rotation={[0, s.ry, 0]}>
        <Lathe pts={JAV_P} m={m.jav} />
        {t >= J3.label && <group position={[javLabelSlide(t), ll, 0]}><Label r={L.r + ll * 0.03} h={L.h} y={L.y} front={javFront()} back={javBack()} /></group>}
        {capAttached && t >= J3.cap && <group position={[0, JCAP_Y + lift, 0]} rotation={[0, spin, 0]}><Cap k="jav" /></group>}
      </group>
    </group>
    {fly}
  </>;
};
const SecBottle: React.FC<{t: number; m: Mats; k: 'acid' | 'amm'}> = ({t, m, k}) => {
  const s = secState(t, k);
  if (!s.vis) return null;
  const A = k === 'acid' ? {pour: J3.pour1, hold: J3.hold1} : {pour: J3.pour2, hold: J3.hold2};
  const capS = 1 - pg(t, A.pour - 0.35, A.pour - 0.05) * (1 - pg(t, A.hold + 0.6, A.hold + 0.9));
  const L = LABEL[k];
  return <group position={[s.x, s.y, s.z]} rotation={[0, 0, s.rz]}>
    <Lathe pts={k === 'acid' ? ACI_P : AMM_P} m={k === 'acid' ? m.acid : m.amm} />
    <Label r={L.r} h={L.h} y={L.y} front={k === 'acid' ? acidLabel() : ammLabel()} />
    {capS > 0.01 && <group position={[0, MOUTH[k] + CAP[k].h / 2, 0]} scale={capS}><Cap k={k} /></group>}
  </group>;
};
const FoodBottle: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const s = foodState(t);
  if (!s.vis) return null;
  const fill = 0.85 * pg(t, J3.pour3 + 0.6, J3.hold3);
  const capS = pg(t, J3.hold3 + 0.6, J3.hold3 + 0.9);
  return <group position={[s.x, s.y, s.z]}>
    {fill > 0.01 && <mesh material={m.juice} position={[0, 0.06 + fill * 0.75, 0]}><cylinderGeometry args={[0.55, 0.55, fill * 1.5, 40]} /></mesh>}
    <Lathe pts={FOOD_P} m={m.pet} />
    {capS > 0.01 && <group position={[0, MOUTH.food + CAP.food.h / 2, 0]} scale={capS}><Cap k="food" /></group>}
  </group>;
};
const Bucket: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  if (t < BUCKET_IN) return null;
  const p = bucketPos(t);
  const lv = bucketLevel(t);
  const rAt = (y: number) => 0.71 + (0.89 - 0.71) * (y / BUCKET_TOP);
  const mix = t >= J3.pour2 ? m.mixB : m.mixA;
  const bub = t >= J3.gas1 && t < J3.vent1 + 0.4 ? 1 : t >= J3.gas2 && t < J3.vent2 + 0.4 ? 1 : 0;
  return <group position={p}>
    <Lathe pts={BUCKET_P} m={m.bucket} />
    <mesh material={m.bucket} position={[0, BUCKET_TOP, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.92, 0.045, 10, 64]} /></mesh>
    <mesh material={lv > 0.2 ? mix : m.bucket} position={[0, lv, 0]}><cylinderGeometry args={[rAt(lv), rAt(lv), 0.02, 48]} /></mesh>
    {bub > 0 && Array.from({length: 12}, (_, i) => { const ph = (t * 1.7 + rnd(i, 4)) % 1; const a = rnd(i, 5) * Math.PI * 2, rr = rnd(i, 6) * rAt(lv) * 0.8; return <mesh key={i} material={m.bubble} position={[Math.cos(a) * rr, lv + 0.02, Math.sin(a) * rr]} scale={0.04 + 0.09 * Math.sin(ph * Math.PI)}><sphereGeometry args={[1, 10, 8]} /></mesh>; })}
  </group>;
};
/** filet de liquide du goulot jusqu'à la surface visée */
const Stream: React.FC<{from: V3; to: V3; on: number; m: THREE.Material; t: number}> = ({from, to, on, m, t}) => {
  const geo = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);
  if (on <= 0) return null;
  return <>{Array.from({length: 26}, (_, i) => { const u = (t * 2.2 + i / 26) % 1; const x = lp(from[0], to[0], u), z = lp(from[2], to[2], u), y = from[1] - (from[1] - to[1]) * u * u; return <mesh key={i} geometry={geo} material={m} position={[x + (rnd(i, 2) - 0.5) * 0.04, y, z]} scale={0.065 * on * (0.8 + 0.4 * rnd(i, 3))} />; })}</>;
};
const Streams: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const on = (a: number, b: number) => pg(t, a + 0.5, a + 0.7) * (1 - pg(t, b - 0.05, b + 0.1));
  const bp = bucketPos(t), lv = bucketLevel(t);
  const js = javState(t), surf: V3 = [bp[0], lv + bp[1], bp[2]];
  const out: React.ReactNode[] = [];
  const j1 = on(J3.pour1, J3.hold1), j2 = on(J3.pour2, J3.hold2), j3 = on(J3.pour3, J3.hold3);
  if (j1 > 0 || j2 > 0) out.push(<Stream key="j" from={worldOf(js, MOUTH.jav)} to={[surf[0] - 0.25, surf[1], surf[2]]} on={Math.max(j1, j2)} m={m.dropJ} t={t} />);
  if (j3 > 0) { const fs = foodState(t); out.push(<Stream key="f" from={worldOf(js, MOUTH.jav)} to={[fs.x, 0.1 + 0.85 * pg(t, J3.pour3 + 0.6, J3.hold3) * 1.5, fs.z]} on={j3} m={m.dropJ} t={t} />); }
  if (j1 > 0) { const s = secState(t, 'acid'); out.push(<Stream key="a" from={worldOf(s, MOUTH.acid)} to={[surf[0] + 0.25, surf[1], surf[2]]} on={j1} m={m.dropA} t={t + 0.3} />); }
  if (j2 > 0) { const s = secState(t, 'amm'); out.push(<Stream key="m" from={worldOf(s, MOUTH.amm)} to={[surf[0] + 0.25, surf[1], surf[2]]} on={j2} m={m.dropM} t={t + 0.3} />); }
  return <>{out}</>;
};
/** panache de gaz qui monte du seau : bouffées en boucle, puis aération (montée et dissipation) */
const plumeK = (t: number, g0: number, g1: number) => pg(t, g0, g0 + 0.6) * (1 - pg(t, g1, g1 + 0.9));
const Plume: React.FC<{t: number; g0: number; g1: number; m: THREE.Material}> = ({t, g0, g1, m}) => {
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const K = plumeK(t, g0, g1);
  if (K <= 0) return null;
  const bp = bucketPos(t);
  const P = 2.4, N = 22, vent = pg(t, g1, g1 + 0.9);
  return <group position={[bp[0], BUCKET_TOP - 0.2, bp[2]]}>{Array.from({length: N}, (_, i) => {
    const born = g0 + (i / N) * P;
    if (t < born) return null;
    const age = ((t - born) % P) / P;
    const a = rnd(i, 8) * Math.PI * 2, sp = 0.25 + 0.75 * age;
    const x = Math.cos(a) * sp * 0.9 + Math.sin(t * 1.3 + i) * 0.12, z = Math.sin(a) * sp * 0.6;
    const y = age * 3.1 + vent * 2.5;
    const r = (0.32 + 0.75 * age) * K * (1 + vent * 0.6);
    return <mesh key={i} geometry={geo} material={m} position={[x, y, z]} scale={r * (0.8 + 0.4 * rnd(i, 9)) * Math.sin(Math.PI * Math.min(1, age * 1.15 + 0.08))} />;
  })}</group>;
};
/** séparations translucides entre les produits (« ne mélangez jamais ») */
const Walls: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const k = eo(pg(t, J3.walls, J3.walls + 0.5)) * (1 - eio(pg(t, J3.rowOut, J3.rowOut + 0.4)));
  if (k <= 0) return null;
  return <>{[-1.72, 1.72].map((x) => <group key={x} position={[x, 0, Z0]} scale={[1, k, 1]}>
    <mesh material={m.wall} position={[0, 1.6, 0]}><boxGeometry args={[0.06, 3.2, 2.0]} /></mesh>
    <mesh material={m.hazard} position={[0, 3.22, 0]}><boxGeometry args={[0.09, 0.08, 2.02]} /></mesh>
  </group>)}</>;
};
const Decor: React.FC = () => {
  const top = useMemo(() => new THREE.MeshStandardMaterial({map: topTex(), roughness: 0.45, metalness: 0.02}), []);
  const tiles = useMemo(() => new THREE.MeshStandardMaterial({map: tileTex(), roughness: 0.35}), []);
  const door = useMemo(() => { const tx = doorTex(); tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(8, 1); return new THREE.MeshStandardMaterial({map: tx, roughness: 0.5}); }, []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({color: '#CFC7B8', roughness: 0.4}), []);
  return <>
    <mesh material={top} position={[0, -0.14, 0.05]} receiveShadow><boxGeometry args={[26, 0.28, 6.6]} /></mesh>
    <mesh material={edge} position={[0, -0.14, 3.36]}><boxGeometry args={[26, 0.3, 0.05]} /></mesh>
    <mesh material={door} position={[0, -4.8, 3.2]}><boxGeometry args={[26, 9.0, 0.1]} /></mesh>
    <mesh material={tiles} position={[0, 7, -3.25]} receiveShadow><planeGeometry args={[40, 14.4]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF3E0', 2.3); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -9; c.right = 9; c.top = 9; c.bottom = -4; c.near = 0.5; c.far = 50; return l; }, []);
  key.position.set(6, 12, 9); key.target.position.set(0, 1, 0); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#EAF2FF', '#C9C0B0', 1.0]} /><directionalLight position={[-7, 6, 5]} intensity={0.55} color="#DCE8FF" /></>;
};
const Scene: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  return <><Setup /><CameraRig t={t} /><Lights /><Decor />
    <Bucket t={t} m={m} /><JavelBottle t={t} m={m} /><SecBottle t={t} m={m} k="acid" /><SecBottle t={t} m={m} k="amm" /><FoodBottle t={t} m={m} />
    <Streams t={t} m={m} /><Plume t={t} g0={J3.gas1} g1={J3.vent1} m={m.gasA} /><Plume t={t} g0={J3.gas2} g1={J3.vent2} m={m.gasB} /><Walls t={t} m={m} />
  </>;
};

/* ═════════════ projection : positions à l'écran, pour les étiquettes 2D ═════════════ */
const projAt = (t: number) => {
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  setupCam(cam, t);
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
};
export const scr = (t: number, p: V3) => projAt(t)(p);
/** repères du flacon de Javel : bouchon, étiquette, corps, haut */
export const javPt = (t: number, part: 'cap' | 'label' | 'body' | 'top' | 'base'): [number, number] => {
  const s = javState(t);
  const ly = part === 'cap' ? JCAP_Y + javCapLift(t) + 0.2 : part === 'label' ? LABEL.jav.y + javLabelLift(t) : part === 'body' ? 0.35 : part === 'base' ? 0 : MOUTH.jav + 0.5;
  if (part === 'label') { const p = worldOf(s, ly); return projAt(t)([p[0] + javLabelSlide(t), p[1], p[2]]); }
  return projAt(t)(worldOf(s, ly));
};
/** point de l'axe du flacon de Javel à la hauteur locale ly, décalé de ox (unités du décor) */
/** hauteur locale du centre de l'étiquette (levée comprise) */
export const javLabelY = (t: number) => LABEL.jav.y + javLabelLift(t);
export const javLocal = (t: number, ly: number, ox = 0): [number, number] => { const p = worldOf(javState(t), ly); return projAt(t)([p[0] + ox, p[1], p[2]]); };
export const secPt = (t: number, k: 'acid' | 'amm' | 'food', ly: number): [number, number] => projAt(t)(worldOf(k === 'food' ? foodState(t) : secState(t, k), ly));
/** haut du panache de gaz n (1 : chlore, 2 : chloramines) */
export const gasPt = (t: number, h = 2.6): [number, number] => { const bp = bucketPos(t); return projAt(t)([bp[0], BUCKET_TOP + h, bp[2]]); };
/** haut des séparations (côté -1 : acide, +1 : ammoniaque) */
export const wallPt = (t: number, side: -1 | 1): [number, number] => projAt(t)([side * 1.72, 3.35, Z0]);
export const bucketPt = (t: number): [number, number] => { const bp = bucketPos(t); return projAt(t)([bp[0], BUCKET_TOP, bp[2]]); };
/** le canevas plein cadre (fond + scène) */
export const Javel3D: React.FC<{ts: number}> = ({ts: t}) => <>
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #EEF3F8 0%, #E3E8EE 100%)'}} />
  <ThreeCanvas width={1080} height={1920} shadows camera={{position: [0, 3, 15], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
    <Scene t={t} />
  </ThreeCanvas>
</>;
