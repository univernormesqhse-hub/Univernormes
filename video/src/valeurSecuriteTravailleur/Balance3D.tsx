/**
 * Séquence « schéma » en volume de la capsule « Combien vaut réellement la sécurité d'un travailleur ? » (règle 8 de CLAUDE.md),
 * construite sur le modèle validé `src/testPompe3D/` (atelier, ombres douces, reflets métal, caméra en orbite calée sur la voix),
 * reprise de `hierarchieMesuresPrevention/Pyramide3D.tsx` (décor d'atelier) et de `eauJavelMelanges/Javel3D.tsx` (caméra).
 * L'objet est une balance à plateaux, au milieu de l'atelier :
 *   1. montage pièce par pièce : socle, colonne, fléau avec son aiguille, puis les deux plateaux ;
 *   2. fonctionnement : les pièces de monnaie (« de simples dépenses ») tombent sur le plateau de gauche ; puis l'accident grave
 *      et ses conséquences (famille, entreprise, conséquences humaines, économiques) chargent le plateau de droite, qui plonge ;
 *      la balance oscille et s'amortit à chaque charge ;
 *   3. méthode : la prévention remplace les pièces, puis les équipements de protection (casque), le balisage des situations
 *      dangereuses (cône) et l'alerte des travailleurs (gyrophare) s'ajoutent à gauche : la balance revient à l'équilibre,
 *      puis l'accident disparaît (« la sécurité n'est pas une option ») ;
 *   4. exigences : vue éclatée verticale (plateaux, fléau, colonne et socle séparés), puis remontée.
 * Tous les temps sont en temps de la voix (`ts`). Aucune valeur chiffrée : l'inclinaison est une illustration qualitative.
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
const FOV = 32;

/* ═════════════ temps (voix) ═════════════ */
export const B3 = {
  start: 24.1, end: 57.35,
  socle: 24.95, col: 25.45, beam: 25.95, panL: 26.45, panR: 26.72,
  coins: 29.36, acc: 30.85, fam: 32.5, ent: 33.95, hum: 35.85, eco: 36.45,
  coinsOut: 41.3, prev: 41.7, helm: 43.6, cone: 46.1, beac: 48.65, dis: 50.55,
  ex0: 52.4, ex1: 53.2, r0: 55.95, r1: 56.55,
};
/** durée de chute d'une charge (elle se pose à at + DROP_D) */
const DROP_D = 0.45;

/* ═════════════ géométrie ═════════════ */
const SOCLE_H = 0.36, COL_B = 0.41, COL_T = 6.3, PIVOT = 6.45, L = 2.8, HANG = 3.3, PAN_R = 1.3;
/** inclinaison du fléau (degrés, positif : plateau de droite en bas) : somme de réponses amorties aux charges */
const EV: [number, number][] = [
  [B3.coins + 0.55, -4], [B3.acc + DROP_D, 11], [B3.fam + DROP_D, 3.5], [B3.ent + DROP_D, 3.5], [B3.hum + DROP_D, 3], [B3.eco + DROP_D, 3],
  [B3.prev + DROP_D, -5], [B3.helm + DROP_D, -5], [B3.cone + DROP_D, -5], [B3.beac + DROP_D, -5],
  [B3.dis + 0.35, -9], [B3.ex0, 9],
];
const step = (u: number) => (u <= 0 ? 0 : 1 - Math.exp(-u / 0.32) * (Math.cos(6.5 * u) + Math.sin(6.5 * u) / (6.5 * 0.32)));
export const tiltDeg = (t: number) => EV.reduce((a, [at, d]) => a + d * step(t - at), 0);
/** vue éclatée : 0 monté, 1 éclaté */
const exK = (t: number) => eio(pg(t, B3.ex0, B3.ex1)) * (1 - eio(pg(t, B3.r0, B3.r1)));
const LIFT = {col: 0.8, beam: 2.7, pan: 1.25};
/** montage : décalage vertical de chaque pièce avant sa pose */
const fall = (t: number, at: number, h = 4) => (1 - eo(pg(t, at, at + 0.5))) * h;
const socleY = (t: number) => fall(t, B3.socle, 5);
const colScale = (t: number) => eo(pg(t, B3.col, B3.col + 0.55));
const beamY = (t: number) => PIVOT + fall(t, B3.beam, 3.5) + LIFT.beam * exK(t);
const panFall = (t: number, side: -1 | 1) => fall(t, side < 0 ? B3.panL : B3.panR, 3.2);
/** extrémité du fléau (crochet) */
const endPt = (t: number, side: -1 | 1): V3 => {
  const a = (tiltDeg(t) * Math.PI) / 180;
  return [side * L * Math.cos(a), beamY(t) - side * L * Math.sin(a), 0];
};
/** centre du fond du plateau */
const panPos = (t: number, side: -1 | 1): V3 => {
  const e = endPt(t, side);
  return [e[0], e[1] - HANG - (LIFT.beam - LIFT.pan) * exK(t) + panFall(t, side), 0];
};

/* ═════════════ charges des plateaux ═════════════ */
type Item = {side: -1 | 1; at: number; x: number; y: number; z: number; s: number; out?: number};
const ITEMS: Record<string, Item> = {
  prev: {side: -1, at: B3.prev, x: 0, y: 0.06, z: 0, s: 0.85},
  helm: {side: -1, at: B3.helm, x: -0.76, y: 0.1, z: 0.22, s: 0.3},
  cone: {side: -1, at: B3.cone, x: 0.78, y: 0.1, z: 0.16, s: 0.68},
  beac: {side: -1, at: B3.beac, x: 0, y: 0.91, z: 0, s: 0.45},
  acc: {side: 1, at: B3.acc, x: 0, y: 0.06, z: 0, s: 0.85, out: B3.dis},
  fam: {side: 1, at: B3.fam, x: -0.76, y: 0.09, z: 0.12, s: 0.6, out: B3.dis + 0.08},
  ent: {side: 1, at: B3.ent, x: 0.76, y: 0.09, z: 0.12, s: 0.6, out: B3.dis + 0.16},
  hum: {side: 1, at: B3.hum, x: -0.27, y: 0.91, z: 0.05, s: 0.52, out: B3.dis + 0.24},
  eco: {side: 1, at: B3.eco, x: 0.29, y: 0.91, z: 0.05, s: 0.52, out: B3.dis + 0.32},
};
const dropY = (t: number, at: number) => {
  const u = pg(t, at, at + DROP_D);
  const land = t - at - DROP_D;
  return 4.6 * (1 - u * u) + (land > 0 ? 0.16 * Math.exp(-land * 9) * Math.abs(Math.sin(land * 15)) : 0);
};
const itemScale = (t: number, it: Item) => (t < it.at ? 0 : 1) * (it.out ? 1 - eio(pg(t, it.out, it.out + 0.5)) : 1);
/** pièces de monnaie : tombent une à une, puis s'envolent quand la prévention arrive */
const COINS = 8;
const coinY = (t: number, i: number) => dropY(t, B3.coins + i * 0.1);
const coinOut = (t: number) => eio(pg(t, B3.coinsOut, B3.coinsOut + 0.45));

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k = (a: number, b: number) => eio(pg(t, a, b));
  let r = 36, az = 30, el = 16;
  let tg: V3 = [0, 3.0, 0];
  const mix = (q: number[], kk: number) => { r = lp(r, q[0], kk); az = lp(az, q[1], kk); el = lp(el, q[2], kk); tg = [lp(tg[0], q[3], kk), lp(tg[1], q[4], kk), lp(tg[2], q[5], kk)]; };
  mix([29, 12, 12, 0, 3.1, 0], k(24.4, 27.4));
  mix([19, 8, 17, -2.5, 3.5, 0], k(28.9, 29.9));
  mix([34, -6, 11, 0.3, 2.6, 0], k(30.6, 31.5));
  mix([34, 8, 10, 0, 2.6, 0], k(38.3, 39.6));
  mix([29, 0, 10, 0, 3.1, 0], k(49.9, 50.9));
  mix([37, 16, 8, 0, 4.7, 0], k(52.3, 53.4));
  mix([29, 4, 10, 0, 3.1, 0], k(55.9, 56.9));
  az += 0.3 * (t - B3.start);
  const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180;
  return {pos: [tg[0] + r * Math.cos(E) * Math.sin(A), tg[1] + r * Math.sin(E), tg[2] + r * Math.cos(E) * Math.cos(A)], tgt: tg};
};
const setupCam = (cam: THREE.PerspectiveCamera, t: number) => {
  const {pos, tgt} = camAt(t);
  cam.fov = FOV; cam.aspect = 1080 / 1920; cam.position.set(...pos); cam.lookAt(...tgt);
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
    scene.environmentIntensity = 0.85;
  }, [gl, scene]);
  return null;
};

/* ═════════════ textures : faces des charges, cadran, sol d'atelier ═════════════ */
const once = <T,>(f: () => T) => { let v: T | null = null; return () => (v ??= f()); };
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  draw(g);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
};
const FONT = (s: number, w = 'bold') => `${w} ${s}px "DejaVu Sans", sans-serif`;
const fitText = (g: CanvasRenderingContext2D, txt: string, cx: number, cy: number, max: number, size: number) => {
  let s = size; do { g.font = FONT(s); s -= 2; } while (g.measureText(txt).width > max && s > 20);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, cx, cy);
};
type Ico = 'warn' | 'house' | 'factory' | 'heart' | 'coins' | 'shield';
const drawIco = (g: CanvasRenderingContext2D, k: Ico, cx: number, cy: number, s: number, fg: string, bg: string) => {
  g.save(); g.translate(cx, cy); g.fillStyle = fg; g.strokeStyle = fg; g.lineJoin = 'round';
  if (k === 'warn') { g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 1.1, s * 0.85); g.lineTo(-s * 1.1, s * 0.85); g.closePath(); g.fill(); g.fillStyle = bg; g.fillRect(-s * 0.09, -s * 0.45, s * 0.18, s * 0.78); g.beginPath(); g.arc(0, s * 0.56, s * 0.11, 0, Math.PI * 2); g.fill(); }
  if (k === 'house') { g.beginPath(); g.moveTo(0, -s); g.lineTo(s, -s * 0.05); g.lineTo(s * 0.78, -s * 0.05); g.lineTo(s * 0.78, s * 0.9); g.lineTo(-s * 0.78, s * 0.9); g.lineTo(-s * 0.78, -s * 0.05); g.lineTo(-s, -s * 0.05); g.closePath(); g.fill(); g.fillStyle = bg; g.fillRect(-s * 0.2, s * 0.3, s * 0.4, s * 0.6); g.fillRect(s * 0.3, s * 0.1, s * 0.28, s * 0.26); }
  if (k === 'factory') { g.beginPath(); g.moveTo(-s, s * 0.9); g.lineTo(-s, -s * 0.1); g.lineTo(-s * 0.45, -s * 0.5); g.lineTo(-s * 0.45, -s * 0.1); g.lineTo(s * 0.1, -s * 0.5); g.lineTo(s * 0.1, -s * 0.1); g.lineTo(s * 0.5, -s * 0.1); g.lineTo(s * 0.5, -s); g.lineTo(s * 0.8, -s); g.lineTo(s * 0.8, -s * 0.1); g.lineTo(s, -s * 0.1); g.lineTo(s, s * 0.9); g.closePath(); g.fill(); g.fillStyle = bg; [-0.7, -0.25, 0.2, 0.62].forEach((x) => g.fillRect(x * s, s * 0.25, s * 0.24, s * 0.24)); }
  if (k === 'heart') { g.beginPath(); g.moveTo(0, s * 0.9); g.bezierCurveTo(-s * 1.3, 0, -s * 0.9, -s * 1.1, 0, -s * 0.45); g.bezierCurveTo(s * 0.9, -s * 1.1, s * 1.3, 0, 0, s * 0.9); g.fill(); }
  if (k === 'coins') { [[0.55, 0], [0.2, -0.3], [-0.15, -0.6]].forEach(([y], i) => { g.beginPath(); g.ellipse(-s * 0.15 + i * s * 0.18, y * s + s * 0.35, s * 0.7, s * 0.28, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = bg; g.lineWidth = s * 0.07; g.stroke(); }); }
  if (k === 'shield') { g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.85, -s * 0.65); g.quadraticCurveTo(s * 0.85, s * 0.5, 0, s); g.quadraticCurveTo(-s * 0.85, s * 0.5, -s * 0.85, -s * 0.65); g.closePath(); g.fill(); g.strokeStyle = bg; g.lineWidth = s * 0.17; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 0.38, 0); g.lineTo(-s * 0.06, s * 0.3); g.lineTo(s * 0.42, -s * 0.3); g.stroke(); }
  g.restore();
};
const faceTex = (bg: string, fg: string, ico: Ico, word: string) => canvasTex(512, 512, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 12; g.strokeRect(22, 22, 468, 468);
  drawIco(g, ico, 256, 210, 118, fg, bg);
  g.fillStyle = fg; fitText(g, word, 256, 410, 440, 76);
});
const TEX = {
  acc: once(() => faceTex('#C8102E', '#FFFFFF', 'warn', 'ACCIDENT')),
  fam: once(() => faceTex('#E07A1F', '#FFFFFF', 'house', 'FAMILLE')),
  ent: once(() => faceTex('#3D5A80', '#FFFFFF', 'factory', 'ENTREPRISE')),
  hum: once(() => faceTex('#B0306A', '#FFFFFF', 'heart', 'HUMAINES')),
  eco: once(() => faceTex('#8A6D1E', '#FFFFFF', 'coins', 'ÉCONOMIQUES')),
  prev: once(() => faceTex('#2E9E46', '#FFFFFF', 'shield', 'PRÉVENTION')),
};
/** cadran de l'aiguille : arc gradué, zone d'équilibre verte au centre */
const dialTex = once(() => canvasTex(512, 256, (g) => {
  g.clearRect(0, 0, 512, 256);
  g.fillStyle = 'rgba(255,255,255,0.96)'; g.beginPath(); g.moveTo(16, 24); g.lineTo(496, 24); g.arc(256, 24, 240, 0, Math.PI, false); g.closePath(); g.fill();
  g.strokeStyle = '#2E9E46'; g.lineWidth = 26; g.beginPath(); g.arc(256, 24, 196, Math.PI / 2 - 0.12, Math.PI / 2 + 0.12); g.stroke();
  g.strokeStyle = '#C8102E'; g.lineWidth = 26; [[0.4, 1.25], [Math.PI - 1.25, Math.PI - 0.4]].forEach(([a, b]) => { g.beginPath(); g.arc(256, 24, 196, a, b); g.stroke(); });
  g.strokeStyle = '#14213D'; for (let i = 0; i <= 12; i++) { const a = 0.35 + (Math.PI - 0.7) * (i / 12); g.lineWidth = i % 3 === 0 ? 6 : 3; const r0 = 160, r1 = i % 3 === 0 ? 120 : 136; g.beginPath(); g.moveTo(256 + Math.cos(a) * r0, 24 + Math.sin(a) * r0); g.lineTo(256 + Math.cos(a) * r1, 24 + Math.sin(a) * r1); g.stroke(); }
  g.strokeStyle = '#14213D'; g.lineWidth = 6; g.beginPath(); g.arc(256, 24, 238, 0, Math.PI); g.stroke();
}));
const floorTex = once(() => { const tx = canvasTex(1024, 1024, (g) => {
  g.fillStyle = '#D3D6D2'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) { const v = 190 + Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 42); g.fillStyle = `rgba(${v},${v},${v - 4},0.35)`; g.fillRect((i * 97) % 1024, (i * 61) % 1024, 3, 3); }
  g.strokeStyle = 'rgba(118,122,128,0.5)'; g.lineWidth = 4; for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
}); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(12, 12); return tx; });
const hazardTex = once(() => { const tx = canvasTex(256, 32, (g) => {
  g.fillStyle = '#F2C200'; g.fillRect(0, 0, 256, 32); g.fillStyle = '#1B1B1B';
  for (let x = -32; x < 256; x += 32) { g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 16, 32); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.closePath(); g.fill(); }
}); tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(8, 1); return tx; });
const wallTex = once(() => canvasTex(64, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#CFE3F7'); gr.addColorStop(0.55, '#EEF3F8'); gr.addColorStop(0.56, '#C9D1DB'); gr.addColorStop(0.62, '#D3D9E0'); gr.addColorStop(0.63, '#DCE1E7'); gr.addColorStop(1, '#D0D6DD');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
}));

/* ═════════════ matériaux ═════════════ */
const useMats = () => useMemo(() => ({
  brass: new THREE.MeshStandardMaterial({color: '#C9A24A', roughness: 0.26, metalness: 0.88}),
  steel: new THREE.MeshStandardMaterial({color: '#D7DCE4', roughness: 0.2, metalness: 0.92}),
  pan: new THREE.MeshStandardMaterial({color: '#D9B866', roughness: 0.22, metalness: 0.9, side: THREE.DoubleSide}),
  plinth: new THREE.MeshPhysicalMaterial({color: '#24303D', roughness: 0.35, metalness: 0.5, clearcoat: 0.6}),
  dark: new THREE.MeshPhysicalMaterial({color: '#2F3642', roughness: 0.45, metalness: 0.35, clearcoat: 0.4}),
  rack: new THREE.MeshStandardMaterial({color: '#2563C8', roughness: 0.4, metalness: 0.4}),
  beamO: new THREE.MeshStandardMaterial({color: '#FF7A1A', roughness: 0.4, metalness: 0.3}),
  carton: new THREE.MeshStandardMaterial({color: '#C49A6C', roughness: 0.8}),
  tape: new THREE.MeshStandardMaterial({color: '#E9D3A5', roughness: 0.6}),
  coin: new THREE.MeshStandardMaterial({color: '#D9A93A', roughness: 0.28, metalness: 0.9}),
  helmet: new THREE.MeshPhysicalMaterial({color: '#F2C200', roughness: 0.32, clearcoat: 0.7}),
  cone: new THREE.MeshPhysicalMaterial({color: '#FF6A13', roughness: 0.4, clearcoat: 0.3}),
  white: new THREE.MeshStandardMaterial({color: '#F7F7F5', roughness: 0.4}),
  black: new THREE.MeshStandardMaterial({color: '#1E2228', roughness: 0.6}),
  beacon: new THREE.MeshPhysicalMaterial({color: '#FF7A00', emissive: '#FF4400', emissiveIntensity: 0.6, roughness: 0.15, transparent: true, opacity: 0.9, clearcoat: 1}),
  needle: new THREE.MeshStandardMaterial({color: '#C8102E', roughness: 0.35, metalness: 0.3}),
  dial: new THREE.MeshBasicMaterial({map: dialTex(), transparent: true, side: THREE.DoubleSide}),
  spark: new THREE.MeshBasicMaterial({color: '#FF3B3B', transparent: true, opacity: 0.8, depthWrite: false}),
  ...Object.fromEntries((Object.keys(TEX) as (keyof typeof TEX)[]).map((k) => [`f_${k}`, new THREE.MeshPhysicalMaterial({map: TEX[k](), roughness: 0.42, clearcoat: 0.35})])),
}), []) as Record<string, THREE.Material> & {beacon: THREE.MeshPhysicalMaterial};
type Mats = ReturnType<typeof useMats>;

/* ═════════════ pièces de la balance ═════════════ */
const Box: React.FC<{s: V3; p: V3; m: THREE.Material; cast?: boolean}> = ({s, p, m, cast = true}) => <mesh position={p} material={m} castShadow={cast} receiveShadow><boxGeometry args={s} /></mesh>;
/** tige entre deux points (pour les suspentes) */
const Rod: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5), len = va.distanceTo(vb);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  return <mesh position={mid} quaternion={q} material={m} castShadow><cylinderGeometry args={[r, r, len, 10]} /></mesh>;
};
const PAN_P_ = [[0, 0], [PAN_R * 0.55, 0], [PAN_R * 0.92, 0.1], [PAN_R, 0.24], [PAN_R + 0.05, 0.26], [PAN_R * 0.97, 0.16], [PAN_R * 0.55, 0.05], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y));
const panGeo = once(() => new THREE.LatheGeometry(PAN_P_, 64));
const Socle: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  if (t < B3.socle) return null;
  return <group position={[0, socleY(t), 0]}>
    <mesh material={m.plinth} position={[0, SOCLE_H / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[1.05, 1.35, SOCLE_H, 48]} /></mesh>
    <mesh material={m.brass} position={[0, SOCLE_H + 0.025, 0]} castShadow><cylinderGeometry args={[1.12, 1.12, 0.05, 48]} /></mesh>
  </group>;
};
const Column: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const s = colScale(t);
  if (s <= 0) return null;
  const y0 = COL_B + LIFT.col * exK(t), h = COL_T - COL_B;
  return <group position={[0, y0, 0]} scale={[1, s, 1]}>
    <mesh material={m.brass} position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[0.14, 0.18, h, 24]} /></mesh>
    {[0.14, h - 0.2].map((y) => <mesh key={y} material={m.brass} position={[0, y, 0]} castShadow><cylinderGeometry args={[0.27, 0.27, 0.12, 24]} /></mesh>)}
    {/* cadran fixé en haut de la colonne */}
    <mesh material={m.dial} position={[0, PIVOT - COL_B - 0.305, 0.34]}><planeGeometry args={[1.5, 0.75]} /></mesh>
  </group>;
};
const Beam: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  if (t < B3.beam) return null;
  const a = (tiltDeg(t) * Math.PI) / 180;
  return <group position={[0, beamY(t), 0]} rotation={[0, 0, -a]}>
    <mesh material={m.steel} castShadow><boxGeometry args={[2 * L, 0.15, 0.17]} /></mesh>
    <mesh material={m.brass} castShadow><sphereGeometry args={[0.3, 32, 16]} /></mesh>
    <mesh material={m.brass} position={[0, 0.42, 0]} castShadow><coneGeometry args={[0.13, 0.42, 20]} /></mesh>
    {[-1, 1].map((s) => <group key={s} position={[s * L, 0, 0]}>
      <mesh material={m.brass} castShadow><sphereGeometry args={[0.15, 20, 12]} /></mesh>
      <mesh material={m.steel} position={[0, -0.2, 0]} castShadow><torusGeometry args={[0.1, 0.03, 8, 20]} /></mesh>
    </group>)}
    {/* aiguille : pointe vers le bas, devant le cadran */}
    <mesh material={m.needle} position={[0, -0.43, 0.38]} castShadow><boxGeometry args={[0.06, 0.62, 0.04]} /></mesh>
  </group>;
};
const Pan: React.FC<{t: number; m: Mats; side: -1 | 1}> = ({t, m, side}) => {
  if (t < (side < 0 ? B3.panL : B3.panR)) return null;
  const p = panPos(t, side);
  const hook: V3 = [0, HANG - 0.32, 0];
  return <group position={p}>
    <mesh geometry={panGeo()} material={m.pan} castShadow receiveShadow />
    {[90, 210, 330].map((d) => { const r = (d * Math.PI) / 180; return <Rod key={d} a={[Math.cos(r) * PAN_R * 0.98, 0.24, Math.sin(r) * PAN_R * 0.98]} b={hook} r={0.022} m={m.steel} />; })}
    <mesh material={m.brass} position={hook} castShadow><sphereGeometry args={[0.08, 12, 8]} /></mesh>
    <Rod a={hook} b={[0, HANG - 0.12, 0]} r={0.03} m={m.steel} />
    <Loads t={t} m={m} side={side} />
  </group>;
};
/** charges posées dans un plateau (coordonnées locales du plateau) */
const Loads: React.FC<{t: number; m: Mats; side: -1 | 1}> = ({t, m, side}) => <>
  {side < 0 && t >= B3.coins && coinOut(t) < 1 && Array.from({length: COINS}, (_, i) => {
    const y = 0.07 + 0.05 + i * 0.1 + coinY(t, i) + coinOut(t) * (1.2 + i * 0.25);
    const s = 1 - coinOut(t);
    return t >= B3.coins + i * 0.1 && <mesh key={i} material={m.coin} position={[Math.sin(i * 2.1) * 0.07, y, Math.cos(i * 1.7) * 0.07]} rotation={[0, coinOut(t) * 6 + i, coinOut(t) * 1.2]} scale={[s, s, s]} castShadow><cylinderGeometry args={[0.5, 0.5, 0.095, 40]} /></mesh>;
  })}
  {(Object.keys(ITEMS) as (keyof typeof ITEMS)[]).filter((k) => ITEMS[k].side === side).map((k) => {
    const it = ITEMS[k];
    const sc = itemScale(t, it);
    if (sc <= 0) return null;
    const rise = it.out ? pg(t, it.out, it.out + 0.5) * 0.6 : 0;
    const pos: V3 = [it.x, it.y + dropY(t, it.at) + rise, it.z];
    if (k === 'helm') return <group key={k} position={pos} scale={[sc * 0.62, sc * 0.62, sc * 0.62]}>
      <mesh material={m.helmet} castShadow><sphereGeometry args={[0.42, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh material={m.helmet} position={[0, 0.02, 0.06]} scale={[1, 1, 1.15]} castShadow><cylinderGeometry args={[0.5, 0.52, 0.04, 32]} /></mesh>
    </group>;
    if (k === 'cone') return <group key={k} position={pos} scale={[sc * 0.86, sc * 0.86, sc * 0.86]}>
      <mesh material={m.black} position={[0, 0.025, 0]} castShadow><boxGeometry args={[0.66, 0.05, 0.66]} /></mesh>
      <mesh material={m.cone} position={[0, 0.05 + 0.37, 0]} castShadow><cylinderGeometry args={[0.07, 0.3, 0.74, 32]} /></mesh>
      {[0.26, 0.48].map((y) => { const r = (h: number) => 0.3 - 0.23 * (h / 0.74) + 0.006; return <mesh key={y} material={m.white} position={[0, 0.05 + y, 0]} castShadow><cylinderGeometry args={[r(y + 0.055), r(y - 0.055), 0.11, 32]} /></mesh>; })}
    </group>;
    if (k === 'beac') { m.beacon.emissiveIntensity = 0.5 + 0.9 * (0.5 + 0.5 * Math.sin(t * 9)); return <group key={k} position={pos} scale={[sc, sc, sc]}>
      <mesh material={m.dark} position={[0, 0.07, 0]} castShadow><cylinderGeometry args={[0.24, 0.26, 0.14, 24]} /></mesh>
      <mesh material={m.beacon} position={[0, 0.14, 0]} castShadow><sphereGeometry args={[0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh material={m.beacon} position={[0, 0.14, 0]}><cylinderGeometry args={[0.2, 0.2, 0.06, 24]} /></mesh>
    </group>; }
    return <mesh key={k} material={m[`f_${k}`]} position={[pos[0], pos[1] + (it.s * sc) / 2, pos[2]]} rotation={[0, side * 0.12, 0]} scale={[sc, sc, sc]} castShadow receiveShadow><boxGeometry args={[it.s, it.s, it.s]} /></mesh>;
  })}
</>;
/** éclats rouges quand l'accident disparaît */
const Sparks: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const k = pg(t, B3.dis + 0.1, B3.dis + 1.1);
  if (k <= 0 || k >= 1) return null;
  const p = panPos(t, 1);
  return <>{Array.from({length: 18}, (_, i) => { const a = i * 2.4, r = 0.4 + k * (1.2 + (i % 3) * 0.4); return <mesh key={i} material={m.spark} position={[p[0] + Math.cos(a) * r, p[1] + 0.7 + k * (1 + (i % 4) * 0.4), Math.sin(a) * r * 0.6]} scale={(1 - k) * 0.9}><sphereGeometry args={[0.08, 8, 6]} /></mesh>; })}</>;
};

/* ═════════════ décor : atelier (sol, marquage, rayonnages) ═════════════ */
const Carton: React.FC<{p: V3; m: Mats}> = ({p, m}) => <group position={p}><Box s={[0.46, 0.36, 0.38]} p={[0, 0, 0]} m={m.carton} /><Box s={[0.47, 0.02, 0.08]} p={[0, 0.181, 0]} m={m.tape} /></group>;
const Decor: React.FC<{m: Mats}> = ({m}) => {
  const floor = useMemo(() => new THREE.MeshStandardMaterial({map: floorTex(), roughness: 0.85}), []);
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  const hz = useMemo(() => new THREE.MeshStandardMaterial({map: hazardTex(), roughness: 0.6}), []);
  const strip = (p: V3, w: number, l: number, rz: number, k: string) => <mesh key={k} position={p} rotation={[-Math.PI / 2, 0, rz]} material={hz} receiveShadow><planeGeometry args={[l, w]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[90, 90]} /></mesh>
    {strip([0, 0.006, -2.6], 0.14, 10.4, 0, 'h1')}{strip([0, 0.006, 2.6], 0.14, 10.4, 0, 'h2')}{strip([-5.2, 0.006, 0], 0.14, 5.2, Math.PI / 2, 'h3')}{strip([5.2, 0.006, 0], 0.14, 5.2, Math.PI / 2, 'h4')}
    {[-6.6, -4.2, -1.8, 0.6, 3.0, 5.4, 7.8].map((x) => <group key={`r${x}`} position={[x, 0, -7.2]}>
      {[-1.15, 1.15].map((dx) => [-0.45, 0.45].map((dz) => <Box key={`${dx}${dz}`} s={[0.08, 3.4, 0.08]} p={[dx, 1.7, dz]} m={m.rack} />))}
      {[0.8, 1.7, 2.6, 3.3].map((y) => [-0.45, 0.45].map((dz) => <Box key={`${y}${dz}`} s={[2.38, 0.1, 0.07]} p={[0, y, dz]} m={m.beamO} />))}
      {[0.8, 1.7, 2.6].map((y) => [-0.6, 0, 0.6].map((dx) => <Carton key={`${y}${dx}`} p={[dx, y + 0.24, 0]} m={m} />))}
    </group>)}
    <group position={[-7.4, 0, -2.6]} rotation={[0, 0.4, 0]}><Box s={[1.4, 1.5, 1.0]} p={[0, 0.75, 0]} m={m.dark} /><Box s={[1.0, 0.6, 0.8]} p={[0, 1.8, 0]} m={m.plinth} /></group>
    <group position={[7.2, 0, -2.2]} rotation={[0, -0.5, 0]}><Box s={[1.6, 0.9, 0.8]} p={[0, 0.45, 0]} m={m.plinth} />{[0, 0.5].map((dx) => <Carton key={dx} p={[-0.3 + dx, 1.08, 0]} m={m} />)}</group>
    <mesh material={wall} position={[0, 11, 0]}><cylinderGeometry args={[46, 46, 26, 64, 1, true]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF3E0', 2.4); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -8; c.right = 8; c.top = 12; c.bottom = -3; c.near = 0.5; c.far = 50; return l; }, []);
  key.position.set(6, 14, 9); key.target.position.set(0, 3, 0); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#EAF2FF', '#B9B2A4', 1.0]} /><directionalLight position={[-7, 7, 5]} intensity={0.6} color="#DCE8FF" /></>;
};
const Scene: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  return <><Setup /><CameraRig t={t} /><Lights /><Decor m={m} />
    <Socle t={t} m={m} /><Column t={t} m={m} /><Beam t={t} m={m} /><Pan t={t} m={m} side={-1} /><Pan t={t} m={m} side={1} /><Sparks t={t} m={m} />
  </>;
};

/* ═════════════ projection : positions à l'écran, pour les étiquettes 2D ═════════════ */
const projAt = (t: number) => {
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  setupCam(cam, t);
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
};
export const bScr = (t: number, p: V3) => projAt(t)(p);
/** repères des pièces : socle, colonne, fléau, aiguille, plateaux */
export const partPt = (t: number, part: 'socle' | 'colonne' | 'fleau' | 'pivot' | 'panL' | 'panR' | 'cadran'): [number, number] => {
  const pr = projAt(t);
  const a = (tiltDeg(t) * Math.PI) / 180, by = beamY(t);
  if (part === 'socle') return pr([1.2, socleY(t) + 0.2, 0.3]);
  if (part === 'colonne') return pr([0.17, COL_B + LIFT.col * exK(t) + 2.4, 0.1]);
  if (part === 'fleau') return pr([1.5 * Math.cos(a), by - 1.5 * Math.sin(a) + 0.08, 0]);
  if (part === 'pivot') return pr([0, by + 0.3, 0]);
  if (part === 'cadran') return pr([0, COL_B + LIFT.col * exK(t) + (COL_T - COL_B) - 0.9, 0.3]);
  const p = panPos(t, part === 'panL' ? -1 : 1);
  return pr([p[0], p[1] + 0.2, 0]);
};
/** centre d'un plateau, à la hauteur dy au-dessus du fond */
export const panPt = (t: number, side: -1 | 1, dy = 0): [number, number] => { const p = panPos(t, side); return projAt(t)([p[0], p[1] + dy, p[2]]); };
/** sommet d'une charge (ou de la pile de pièces) */
export const itemPt = (t: number, k: keyof typeof ITEMS | 'coins', dy = 0): [number, number] => {
  if (k === 'coins') { const p = panPos(t, -1); return projAt(t)([p[0] + 0.3, p[1] + 0.8 + dy, 0.2]); }
  const it = ITEMS[k], p = panPos(t, it.side);
  return projAt(t)([p[0] + it.x, p[1] + it.y + it.s + dy, p[2] + it.z]);
};
/** le canevas plein cadre (fond + scène) */
export const Balance3D: React.FC<{ts: number}> = ({ts: t}) => <>
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #EEF3F8 0%, #E3E8EE 100%)'}} />
  <ThreeCanvas width={1080} height={1920} shadows camera={{position: [0, 3, 30], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
    <Scene t={t} />
  </ThreeCanvas>
</>;
