/**
 * Séquence 3D de la capsule « Qu'est-ce que la prévention des risques professionnels ? » (règle 8 de CLAUDE.md),
 * construite sur le modèle validé `src/testPompe3D/` : dans une usine, une machine à transmission par courroie
 * (moteur, poulies, courroie, arbre sur paliers, meule) se monte pièce par pièce et se met en marche ; le point
 * d'entraînement de la courroie est repéré, puis la prévention se construit sous les yeux : un protecteur fixe vient
 * couvrir la transmission et un capot verrouillé (dispositif de sécurité) se referme sur la meule. La machine se soulève
 * ensuite, s'éclate à la verticale et se remonte.
 * Tous les temps sont en temps de la voix (`ts`) ; étiquettes 2D reliées aux pièces par projection de la caméra.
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
const FOV = 32;

/* ═════════════ temps (voix) ═════════════ */
export const P3 = {
  start: 49.3, run0: 55.6, hot: 57.47, sub: 59.55, ident: 62.95, eval: 65.42, sol: 69.57, guard: 74.6, dev: 76.14, acc: 78.39,
  proc: 82.05, form: 83.5, epi: 85.22, up0: 88.15, exp0: 88.55, exp1: 89.45, back0: 90.75, back1: 91.6, end: 92.1,
};
/** angle du moteur (rad) : démarrage en 1 s, plein régime, ralenti pendant la vue éclatée */
const W1 = 14, W2 = 3;
const ang = (t: number) => {
  const a = t - P3.run0;
  if (a <= 0) return 0;
  if (a < 1) return W1 / 2 * a * a;
  const full = W1 / 2 + W1 * (Math.min(t, P3.up0) - P3.run0 - 1);
  const s = t - P3.up0;
  if (s <= 0) return full;
  return full + (s < 1 ? W1 * s - (W1 - W2) / 2 * s * s : W1 - (W1 - W2) / 2 + W2 * (s - 1));
};
const raise = (t: number) => 0.25 * eio(pg(t, P3.up0, P3.exp0 + 0.2)) * (1 - eio(pg(t, P3.back0 + 0.4, P3.back1)));
const expK = (t: number) => eio(pg(t, P3.exp0, P3.exp1)) * (1 - eio(pg(t, P3.back0, P3.back0 + 0.8)));
/** capot de la meule : ouvert, puis refermé par le dispositif de sécurité */
const hood = (t: number) => eio(pg(t, P3.dev + 0.15, P3.dev + 0.75));

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k = (a: number, b: number) => eio(pg(t, a, b));
  let r = lp(8.8, 7.6, k(P3.start, 55.0)), az = lp(22, 30, k(P3.start, 55.0)), el = lp(24, 18, k(P3.start, 55.0));
  let tg: V3 = [0, 1.05, 0.15];
  const mix = (q: number[], kk: number) => { r = lp(r, q[0], kk); az = lp(az, q[1], kk); el = lp(el, q[2], kk); tg = [lp(tg[0], q[3], kk), lp(tg[1], q[4], kk), lp(tg[2], q[5], kk)]; };
  az += 6 * pg(t, 55.0, 57.0);
  mix([5.6, -62, 12, -0.8, 1.35, 0.0], k(P3.hot - 0.6, P3.hot + 0.6));
  mix([8.4, -30, 20, -0.1, 1.1, 0.15], k(61.0, 62.2));
  az += 28 * pg(t, 62.2, 73.4);
  mix([6.4, -55, 16, -0.5, 1.3, -0.05], k(73.5, P3.guard + 0.2));
  mix([6.4, 40, 16, 0.4, 1.35, -0.05], k(P3.dev - 0.4, P3.dev + 0.5));
  mix([8.6, 10, 20, -0.05, 1.15, 0.15], k(P3.acc - 0.5, P3.acc + 0.5));
  az += 18 * pg(t, P3.acc + 0.5, P3.up0);
  mix([11.4, 20, 8, 0, 2.0, 0.1], k(P3.up0, P3.exp0 + 0.6));
  az += 14 * pg(t, P3.exp0 + 0.6, P3.back0);
  mix([8.2, 40, 18, 0, 1.1, 0.15], k(P3.back0, P3.end));
  const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180;
  return {pos: [tg[0] + r * Math.cos(E) * Math.sin(A), tg[1] + r * Math.sin(E), tg[2] + r * Math.cos(E) * Math.cos(A)], tgt: tg};
};
const CameraRig: React.FC<{t: number}> = ({t}) => {
  const {camera} = useThree();
  const {pos, tgt} = camAt(t);
  camera.position.set(...pos); camera.lookAt(...tgt); (camera as THREE.PerspectiveCamera).fov = FOV; camera.updateProjectionMatrix();
  return null;
};
const Setup: React.FC = () => {
  const {gl, scene} = useThree();
  useLayoutEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.75;
  }, [gl, scene]);
  return null;
};

/* ═════════════ matériaux et primitives ═════════════ */
/* ═════════════ matériaux et primitives ═════════════ */
const useMats = () => useMemo(() => ({
  body: new THREE.MeshPhysicalMaterial({color: '#3E6B8A', roughness: 0.32, metalness: 0.25, clearcoat: 0.85, clearcoatRoughness: 0.14}),
  bodyDark: new THREE.MeshPhysicalMaterial({color: '#2A4A63', roughness: 0.4, metalness: 0.3, clearcoat: 0.5}),
  motor: new THREE.MeshPhysicalMaterial({color: '#24303D', roughness: 0.38, metalness: 0.45, clearcoat: 0.6}),
  dark: new THREE.MeshPhysicalMaterial({color: '#2F3642', roughness: 0.45, metalness: 0.35, clearcoat: 0.4}),
  steel: new THREE.MeshStandardMaterial({color: '#D7DCE4', roughness: 0.18, metalness: 0.95}),
  blade: new THREE.MeshStandardMaterial({color: '#E6EAF0', roughness: 0.12, metalness: 1.0}),
  bar: new THREE.MeshStandardMaterial({color: '#B9C0CA', roughness: 0.28, metalness: 0.9}),
  rubber: new THREE.MeshStandardMaterial({color: '#1A1D23', roughness: 0.85}),
  yellow: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.3, metalness: 0.2, clearcoat: 0.9}),
  red: new THREE.MeshStandardMaterial({color: '#D7263D', roughness: 0.35, metalness: 0.1}),
  green: new THREE.MeshStandardMaterial({color: '#2E9E46', roughness: 0.4}),
  carton: new THREE.MeshStandardMaterial({color: '#C49A6C', roughness: 0.8}),
  tape: new THREE.MeshStandardMaterial({color: '#E9D3A5', roughness: 0.6}),
  cable: new THREE.MeshStandardMaterial({color: '#1E2228', roughness: 0.6}),
  orange: new THREE.MeshPhysicalMaterial({color: '#FF7A1A', roughness: 0.4, clearcoat: 0.5}),
  white: new THREE.MeshStandardMaterial({color: '#F5F5F5', roughness: 0.5}),
  rack: new THREE.MeshStandardMaterial({color: '#2563C8', roughness: 0.4, metalness: 0.4}),
  beam: new THREE.MeshStandardMaterial({color: '#FF7A1A', roughness: 0.4, metalness: 0.3}),
  spark: new THREE.MeshBasicMaterial({color: '#FFB347'}),
  hot: new THREE.MeshBasicMaterial({color: '#FF3B3B', transparent: true, opacity: 0.8, depthWrite: false}),
  warn: new THREE.MeshBasicMaterial({color: '#F28C28', transparent: true, opacity: 0.8, depthWrite: false}),
}), []);
type Mats = ReturnType<typeof useMats>;
const Box: React.FC<{s: V3; p: V3; m: THREE.Material; r?: V3}> = ({s, p, m, r}) => <mesh position={p} rotation={r} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
/** cylindre couché le long de X */
const CylX: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 40}) => <mesh position={p} rotation={[0, 0, Math.PI / 2]} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const CylZ: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 32}) => <mesh position={p} rotation={[Math.PI / 2, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const CylY: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 32}) => <mesh position={p} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const Carton: React.FC<{p: V3; r?: V3; m: Mats; s?: number}> = ({p, r, m, s = 1}) => <group position={p} rotation={r} scale={s}>
  <Box s={[0.46, 0.36, 0.38]} p={[0, 0, 0]} m={m.carton} />
  <Box s={[0.47, 0.02, 0.08]} p={[0, 0.181, 0]} m={m.tape} />
</group>;
/** grille perforée jaune du protecteur fixe */
const meshTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#F2B705'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#3B3420';
  for (let y = 8; y < 256; y += 16) for (let x = (y / 16) % 2 ? 16 : 8; x < 256; x += 16) { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 3); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}; })();
const useMats2 = () => useMemo(() => ({
  guard: new THREE.MeshPhysicalMaterial({map: meshTex(), roughness: 0.35, metalness: 0.2, clearcoat: 0.6}),
  guardSolid: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.3, metalness: 0.2, clearcoat: 0.8}),
  wheel: new THREE.MeshStandardMaterial({color: '#8D8478', roughness: 0.95}),
  poly: new THREE.MeshPhysicalMaterial({color: '#BFE3FF', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false}),
  ledOff: new THREE.MeshStandardMaterial({color: '#5B1B1B', roughness: 0.4}),
  ledOn: new THREE.MeshStandardMaterial({color: '#2EE86A', emissive: '#2EE86A', emissiveIntensity: 1.2, roughness: 0.3}),
  belt: new THREE.MeshStandardMaterial({color: '#20242B', roughness: 0.7}),
  tooth: new THREE.MeshStandardMaterial({color: '#A9B1BC', roughness: 0.5, metalness: 0.4}),
  safe: new THREE.MeshBasicMaterial({color: '#2E9E46', transparent: true, opacity: 0.8, depthWrite: false}),
}), []);
type Mats2 = ReturnType<typeof useMats2>;

/* ═════════════ géométrie : plan des poulies (x = XP), moteur, arbre, meule ═════════════ */
const XP = -0.86, XM = 0.78;
const MOT = {y: 1.1, z: 0.14}, ARB = {y: 1.55, z: -0.16};
const R1 = 0.075, R2 = 0.21;
/** trajet de la courroie : arc sur la grande poulie, brin droit, arc sur la petite poulie, brin droit */
const BELT = (() => {
  const c1 = [MOT.z, MOT.y], c2 = [ARB.z, ARB.y];
  const dz = c2[0] - c1[0], dy = c2[1] - c1[1], Ld = Math.hypot(dz, dy), al = Math.atan2(dy, dz), ga = Math.acos((R1 - R2) / Ld);
  const pts: THREE.Vector3[] = [];
  const P = (c: number[], r: number, a: number) => new THREE.Vector3(XP, c[1] + r * Math.sin(a), c[0] + r * Math.cos(a));
  const line = (a: THREE.Vector3, b: THREE.Vector3) => { for (let i = 1; i < 6; i++) pts.push(a.clone().lerp(b, i / 6)); };
  for (let i = 0; i <= 24; i++) pts.push(P(c2, R2, al - ga + (2 * ga) * i / 24));
  line(P(c2, R2, al + ga), P(c1, R1, al + ga));
  for (let i = 0; i <= 12; i++) pts.push(P(c1, R1, al + ga + (2 * Math.PI - 2 * ga) * i / 12));
  line(P(c1, R1, al + 2 * Math.PI - ga), P(c2, R2, al - ga));
  return new THREE.CatmullRomCurve3(pts, true);
})();
const BELT_LEN = BELT.getLength();
const Spokes: React.FC<{r: number; n: number; m: THREE.Material; w?: number}> = ({r, n, m, w = 0.025}) => <>{Array.from({length: n}, (_, i) => <mesh key={i} rotation={[i * Math.PI / n, 0, 0]} material={m}><boxGeometry args={[0.03, r * 1.8, w]} /></mesh>)}</>;

/* ═════════════ les pièces (sol à y = 0) ═════════════ */
type Part = {id: string; l: string; at: number; from: V3; ex: V3; anchor: V3; side: 1 | -1; safety?: boolean; render: (m: Mats, n: Mats2, t: number) => React.ReactNode};
const PARTS: Part[] = [
  {id: 'bati', l: 'Bâti', at: 49.45, from: [0, 2.4, 0], ex: [0, 0, 0], anchor: [0.5, 0.55, 0.35], side: 1, render: (m) => <>
    <Box s={[1.95, 0.07, 0.8]} p={[0, 0.86, 0]} m={m.steel} />
    {[-0.9, 0.9].map((x) => [-0.33, 0.33].map((z) => <Box key={`${x}${z}`} s={[0.07, 0.83, 0.07]} p={[x, 0.415, z]} m={m.body} />))}
    <Box s={[1.85, 0.05, 0.7]} p={[0, 0.22, 0]} m={m.bodyDark} />
    {[-0.33, 0.33].map((z) => <Box key={`b${z}`} s={[1.85, 0.07, 0.05]} p={[0, 0.78, z]} m={m.body} />)}
  </>},
  {id: 'moteur', l: 'Moteur électrique', at: 50.1, from: [-2.4, 0.4, 0], ex: [0.1, 0.5, 0.25], anchor: [XP + 0.4, MOT.y + 0.15, MOT.z + 0.05], side: 1, render: (m, n, t) => <>
    <CylX r={0.15} l={0.46} p={[XP + 0.33, MOT.y, MOT.z]} m={m.motor} />
    {[0.18, 0.25, 0.32, 0.39, 0.46].map((x) => <mesh key={x} position={[XP + x, MOT.y, MOT.z]} rotation={[0, Math.PI / 2, 0]} material={m.dark}><torusGeometry args={[0.152, 0.012, 8, 32]} /></mesh>)}
    <CylX r={0.11} l={0.04} p={[XP + 0.58, MOT.y, MOT.z]} m={m.steel} />
    <group position={[XP + 0.6, MOT.y, MOT.z]} rotation={[-ang(t), 0, 0]}><Spokes r={0.09} n={3} m={m.dark} /></group>
    <Box s={[0.36, 0.08, 0.26]} p={[XP + 0.33, 0.935, MOT.z]} m={m.bodyDark} />
    <CylX r={0.02} l={0.12} p={[XP + 0.06, MOT.y, MOT.z]} m={m.steel} seg={16} />
  </>},
  {id: 'poulie1', l: 'Poulie motrice', at: 50.75, from: [-2.2, 0.6, 0], ex: [-0.3, 0.8, 0.25], anchor: [XP - 0.03, MOT.y - R1, MOT.z + 0.05], side: -1, render: (m, n, t) => <group position={[XP, MOT.y, MOT.z]} rotation={[-ang(t), 0, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.steel} castShadow><cylinderGeometry args={[R1, R1, 0.06, 32]} /></mesh>
    <mesh rotation={[0, Math.PI / 2, 0]} material={m.dark}><torusGeometry args={[R1 - 0.01, 0.012, 8, 32]} /></mesh>
    <Box s={[0.065, 0.12, 0.018]} p={[0, 0, 0]} m={m.dark} />
  </group>},
  {id: 'arbre', l: 'Arbre et paliers', at: 51.4, from: [0, 2.4, -1.0], ex: [0, 1.05, -0.1], anchor: [-0.05, ARB.y + 0.05, ARB.z + 0.1], side: 1, render: (m) => <>
    <CylX r={0.03} l={XM - XP + 0.08} p={[(XM + XP) / 2, ARB.y, ARB.z]} m={m.steel} seg={20} />
    {[-0.5, 0.4].map((x) => <React.Fragment key={x}>
      <Box s={[0.13, 0.12, 0.2]} p={[x, ARB.y, ARB.z]} m={m.bodyDark} />
      <Box s={[0.11, 0.6, 0.13]} p={[x, 1.19, ARB.z]} m={m.body} />
      <Box s={[0.22, 0.04, 0.24]} p={[x, 0.915, ARB.z]} m={m.bodyDark} />
    </React.Fragment>)}
  </>},
  {id: 'poulie2', l: 'Poulie entraînée', at: 52.05, from: [-2.2, 1.0, 0], ex: [-0.3, 1.4, 0], anchor: [XP - 0.03, ARB.y + R2, ARB.z], side: -1, render: (m, n, t) => <group position={[XP, ARB.y, ARB.z]} rotation={[-ang(t) * R1 / R2, 0, 0]}>
    <mesh rotation={[0, Math.PI / 2, 0]} material={m.steel} castShadow><torusGeometry args={[R2 - 0.02, 0.028, 12, 48]} /></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.dark}><cylinderGeometry args={[0.045, 0.045, 0.07, 24]} /></mesh>
    <Spokes r={R2 - 0.03} n={3} m={m.steel} w={0.03} />
  </group>},
  {id: 'courroie', l: 'Courroie', at: 52.7, from: [0, 2.0, 0.3], ex: [-0.55, 1.05, 0.15], anchor: [XP - 0.02, (MOT.y + ARB.y) / 2, (MOT.z + ARB.z) / 2 + 0.17], side: -1, render: (m, n, t) => <Belt t={t} n={n} />},
  {id: 'meule', l: 'Meule', at: 53.35, from: [2.4, 0.6, 0], ex: [0.3, 1.25, 0], anchor: [XM + 0.04, ARB.y + 0.24, ARB.z + 0.05], side: 1, render: (m, n, t) => <group position={[XM, ARB.y, ARB.z]} rotation={[-ang(t) * R1 / R2, 0, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={n.wheel} castShadow><cylinderGeometry args={[0.24, 0.24, 0.07, 48]} /></mesh>
    {[-0.042, 0.042].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.steel}><cylinderGeometry args={[0.08, 0.08, 0.014, 32]} /></mesh>)}
    <Box s={[0.075, 0.05, 0.012]} p={[0.04, 0.17, 0]} m={m.dark} />
  </group>},
  {id: 'pupitre', l: "Arrêt d'urgence", at: 54.0, from: [2.4, 0, 0], ex: [0.35, 0.1, 0.3], anchor: [0.6, 1.08, 0.33], side: 1, render: (m) => <>
    <Box s={[0.2, 0.14, 0.16]} p={[0.6, 0.965, 0.28]} m={m.yellow} />
    <CylY r={0.05} l={0.03} p={[0.6, 1.05, 0.28]} m={m.yellow} />
    <mesh position={[0.6, 1.065, 0.28]} material={m.red} castShadow><sphereGeometry args={[0.055, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  </>},
  {id: 'protecteur', l: 'Protecteur fixe', at: P3.guard, safety: true, from: [-2.6, 0.4, 0], ex: [-0.6, 1.95, 0], anchor: [XP - 0.11, 1.5, -0.05], side: -1, render: (m, n, t) => <>
    <Box s={[0.012, 0.84, 0.7]} p={[XP - 0.105, 1.39, -0.075]} m={n.guard} />
    <Box s={[0.012, 0.84, 0.7]} p={[XP + 0.105, 1.39, -0.075]} m={n.guard} />
    {[0.97, 1.81].map((y) => <Box key={y} s={[0.22, 0.012, 0.7]} p={[XP, y, -0.075]} m={n.guardSolid} />)}
    {[-0.425, 0.275].map((z) => <Box key={z} s={[0.22, 0.84, 0.012]} p={[XP, 1.39, z]} m={n.guardSolid} />)}
    {[[1.0, -0.4], [1.0, 0.25], [1.78, -0.4], [1.78, 0.25]].map(([y, z]) => <mesh key={`${y}${z}`} position={[XP - 0.115, y, z]} rotation={[0, 0, Math.PI / 2]} material={m.steel} scale={eo(pg(t, P3.guard + 0.5, P3.guard + 0.8))}><cylinderGeometry args={[0.022, 0.022, 0.02, 6]} /></mesh>)}
  </>},
  {id: 'capot', l: 'Dispositif de sécurité', at: P3.dev, safety: true, from: [0, 1.2, 0], ex: [0.3, 1.7, 0], anchor: [XM + 0.02, ARB.y + 0.34, ARB.z - 0.05], side: 1, render: (m, n, t) => { const h = hood(t); return <>
    <group position={[XM, ARB.y, ARB.z]} rotation={[-1.7 * (1 - h), 0, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={n.poly}><cylinderGeometry args={[0.31, 0.31, 0.15, 40, 1, true, -Math.PI / 2, Math.PI * 1.15]} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} material={m.dark}><torusGeometry args={[0.31, 0.008, 6, 40, Math.PI * 1.15]} /></mesh>
    </group>
    <Box s={[0.08, 0.1, 0.08]} p={[XM - 0.14, ARB.y + 0.16, ARB.z - 0.28]} m={m.yellow} />
    <mesh position={[XM - 0.14, ARB.y + 0.22, ARB.z - 0.28]} material={h > 0.98 ? n.ledOn : n.ledOff}><sphereGeometry args={[0.018, 12, 8]} /></mesh>
    <Box s={[0.05, 0.3, 0.05]} p={[XM - 0.14, ARB.y - 0.03, ARB.z - 0.28]} m={m.bodyDark} />
  </>; }},
];
/** courroie en mouvement : tube fermé + crans qui défilent */
const Belt: React.FC<{t: number; n: Mats2}> = ({t, n}) => {
  const geo = useMemo(() => new THREE.TubeGeometry(BELT, 160, 0.016, 8, true), []);
  const tg = useMemo(() => new THREE.BoxGeometry(0.036, 0.03, 0.03), []);
  const off = (ang(t) * R1) / BELT_LEN;
  return <>
    <mesh geometry={geo} material={n.belt} castShadow />
    {Array.from({length: 22}, (_, i) => { const u = ((i / 22 + off) % 1 + 1) % 1; const p = BELT.getPointAt(u); return <mesh key={i} position={p} geometry={tg} material={n.tooth} />; })}
  </>;
};
/** point local d'une pièce → monde (machine soulevée et éclatée) */
const toWorld = (t: number, part: Part, p: V3): V3 => { const e = expK(t), R = raise(t); return [p[0] + e * part.ex[0], p[1] + e * part.ex[1] + R, p[2] + e * part.ex[2]]; };

const Machine: React.FC<{t: number; m: Mats; n: Mats2}> = ({t, m, n}) => {
  const e = expK(t), R = raise(t);
  return <group position={[0, R, 0]}>
    {PARTS.map((p) => {
      if (t < p.at) return null;
      const q = pg(t, p.at, p.at + (p.safety ? 0.75 : 0.6)), b = back(q);
      return <group key={p.id} position={[p.from[0] * (1 - b) + e * p.ex[0], p.from[1] * (1 - b) + e * p.ex[1], p.from[2] * (1 - b) + e * p.ex[2]]} scale={lp(0.7, 1, eo(q))}>{p.render(m, n, t)}</group>;
    })}
  </group>;
};

/* ═════════════ repères : point d'entraînement (rouge), accès empêché (vert) ═════════════ */
const Rings: React.FC<{t: number; m: Mats; n: Mats2}> = ({t, m, n}) => {
  const kr = eo(pg(t, P3.hot, P3.hot + 0.5)) * (1 - pg(t, P3.guard + 0.3, P3.guard + 0.7));
  const kg = eo(pg(t, P3.acc, P3.acc + 0.5)) * (1 - pg(t, P3.up0 - 0.4, P3.up0));
  const pulse = 1 + 0.05 * Math.sin(t * 6);
  m.hot.opacity = 0.55 + 0.3 * Math.max(0, Math.sin(t * 6));
  return <>
    {kr > 0 && <mesh position={[XP - 0.04, ARB.y, ARB.z]} rotation={[0, Math.PI / 2, 0]} scale={kr * pulse} material={m.hot}><torusGeometry args={[0.3, 0.016, 12, 64]} /></mesh>}
    {kg > 0 && <mesh position={[XP - 0.13, 1.39, -0.075]} rotation={[0, Math.PI / 2, 0]} scale={[kg * 1.0, kg * 1.25, kg]} material={n.safe}><torusGeometry args={[0.45, 0.016, 12, 64]} /></mesh>}
    {kg > 0 && <mesh position={[XM + 0.1, ARB.y, ARB.z]} rotation={[0, Math.PI / 2, 0]} scale={kg} material={n.safe}><torusGeometry args={[0.38, 0.016, 12, 64]} /></mesh>}
  </>;
};

/* ═════════════ décor : usine (sol, marquage, rayonnages, autre machine) ═════════════ */
const floorTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d')!;
  g.fillStyle = '#D3D6D2'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) { const v = 190 + Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 42); g.fillStyle = `rgba(${v},${v},${v - 4},0.35)`; g.fillRect((i * 97) % 1024, (i * 61) % 1024, 3, 3); }
  g.strokeStyle = 'rgba(118,122,128,0.5)'; g.lineWidth = 4; for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(12, 12); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
}; })();
const hazardTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 256; c.height = 32; const g = c.getContext('2d')!;
  g.fillStyle = '#F2C200'; g.fillRect(0, 0, 256, 32); g.fillStyle = '#1B1B1B';
  for (let x = -32; x < 256; x += 32) { g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 16, 32); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.closePath(); g.fill(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(8, 1); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}; })();
const wallTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 64; c.height = 512; const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#CFE3F7'); gr.addColorStop(0.55, '#EEF3F8'); gr.addColorStop(0.56, '#C9D1DB'); gr.addColorStop(0.62, '#D3D9E0'); gr.addColorStop(0.63, '#DCE1E7'); gr.addColorStop(1, '#D0D6DD');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
  tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}; })();
const Decor: React.FC<{m: Mats}> = ({m}) => {
  const floor = useMemo(() => new THREE.MeshStandardMaterial({map: floorTex(), roughness: 0.85}), []);
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  const hz = useMemo(() => new THREE.MeshStandardMaterial({map: hazardTex(), roughness: 0.6}), []);
  const strip = (p: V3, w: number, l: number, rz: number, k: string) => <mesh key={k} position={p} rotation={[-Math.PI / 2, 0, rz]} material={hz} receiveShadow><planeGeometry args={[l, w]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {strip([0, 0.006, -0.75], 0.1, 3.0, 0, 'h1')}{strip([0, 0.006, 0.75], 0.1, 3.0, 0, 'h2')}{strip([-1.5, 0.006, 0], 0.1, 1.6, Math.PI / 2, 'h3')}{strip([1.5, 0.006, 0], 0.1, 1.6, Math.PI / 2, 'h4')}
    <group position={[-3.4, 0, -2.6]} rotation={[0, 0.3, 0]}><Box s={[1.2, 1.3, 0.9]} p={[0, 0.65, 0]} m={m.bodyDark} /><Box s={[0.9, 0.5, 0.7]} p={[0, 1.55, 0]} m={m.body} /></group>
    {[-4.2, -1.8, 0.6, 3.0, 5.4].map((x) => <group key={`r${x}`} position={[x, 0, -6.2]}>
      {[-1.15, 1.15].map((dx) => [-0.45, 0.45].map((dz) => <Box key={`${dx}${dz}`} s={[0.08, 2.6, 0.08]} p={[dx, 1.3, dz]} m={m.rack} />))}
      {[0.8, 1.6, 2.4].map((y) => [-0.45, 0.45].map((dz) => <Box key={`${y}${dz}`} s={[2.38, 0.1, 0.07]} p={[0, y, dz]} m={m.beam} />))}
      {[0.8, 1.6].map((y) => [-0.6, 0, 0.6].map((dx) => <Carton key={`${y}${dx}`} p={[dx, y + 0.24, 0]} m={m} />))}
    </group>)}
    <mesh material={wall} position={[0, 9, 0]}><cylinderGeometry args={[40, 40, 22, 64, 1, true]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF3E0', 2.6); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -6; c.right = 6; c.top = 7; c.bottom = -5; c.near = 0.5; c.far = 40; return l; }, []);
  key.position.set(4.5, 10, 6.5); key.target.position.set(0, 1, 0.4); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#EAF2FF', '#B9B2A4', 1.0]} /><directionalLight position={[-6, 5, -4]} intensity={0.6} color="#DCE8FF" /></>;
};

const Scene: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const n = useMats2();
  return <><Setup /><CameraRig t={t} /><Lights /><Decor m={m} /><Machine t={t} m={m} n={n} /><Rings t={t} m={m} n={n} /></>;
};

/* ═════════════ étiquettes 2D reliées aux pièces ═════════════ */
const useProj = (t: number) => useMemo(() => {
  const {pos, tgt} = camAt(t);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
}, [t]);
const NV = '#0D2B5E';
export const Label3: React.FC<{x: number; y: number; side: 1 | -1; o: number; c?: string; children: string; len?: number; num?: string; sub?: string; so?: number}> = ({x, y, side, o, c = NV, children, len = 130, num, sub, so = 0}) => {
  if (o <= 0) return null;
  const wd = children.length * 17 + 46 + (num ? 44 : 0);
  const lx = side > 0 ? Math.max(70, Math.min(1010 - wd, x + len)) : Math.min(1010, Math.max(70 + wd, x - len));
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o, pointerEvents: 'none'}}>
      <line x1={x} y1={y} x2={x + (lx - x) * o} y2={y - 40 * o} stroke={c} strokeWidth={4} />
      <circle cx={x} cy={y} r={9} fill="#fff" stroke={c} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', top: y - 40 - 26, ...(side > 0 ? {left: lx} : {right: 1080 - lx}), opacity: o, transform: `scale(${0.8 + 0.2 * o})`, transformOrigin: side > 0 ? '0 50%' : '100% 50%', background: c, color: '#fff', fontWeight: 700, fontSize: 32, padding: '6px 18px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(13,43,94,0.35)', border: '3px solid #fff', display: 'flex', alignItems: 'center', gap: 10}}>
      {num && <span style={{width: 34, height: 34, borderRadius: 17, background: '#fff', color: c, fontSize: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>{num}</span>}{children}
    </div>
    {sub && so > 0 && <div style={{position: 'absolute', top: y - 40 + 30, ...(side > 0 ? {left: lx + 20} : {right: 1080 - lx + 20}), opacity: o * so, transform: `translateY(${(1 - so) * -14}px)`, background: '#fff', color: c, fontWeight: 900, fontSize: 30, padding: '4px 16px', borderRadius: 12, whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(13,43,94,0.25)', border: `3px solid ${c}`}}>→ {sub}</div>}
  </>;
};
const RED = '#D7263D', SAFE = '#2E9E46';
/** la séquence 3D complète (canevas + étiquettes) */
export const Prevention3D: React.FC<{ts: number}> = ({ts: t}) => {
  const proj = useProj(t);
  const exo = pg(t, P3.exp0 + 0.6, P3.exp0 + 1.0) * (1 - pg(t, P3.back0 - 0.3, P3.back0));
  const out = 1 - pg(t, P3.up0 - 0.3, P3.up0);
  const W = (p: V3): [number, number] => proj([p[0], p[1] + raise(t), p[2]]);
  return <>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #CFE3F7 0%, #EEF3F8 55%, #C9CFD7 100%)'}} />
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Scene t={t} />
    </ThreeCanvas>
    {PARTS.filter((p) => !p.safety).map((p) => { const o = pg(t, p.at + 0.45, p.at + 0.7) * (1 - pg(t, p.at + 1.3, p.at + 1.55)); const [x, y] = W(p.anchor); return <Label3 key={p.id} x={x} y={y} side={p.side} o={o}>{p.l}</Label3>; })}
    {(() => { const o = pg(t, P3.hot + 0.3, P3.hot + 0.6) * (1 - pg(t, P3.guard - 0.2, P3.guard + 0.2)); const [x, y] = W([XP - 0.04, ARB.y + 0.3, ARB.z]); return <Label3 x={x} y={y} side={-1} o={o} c={RED} len={120} sub="ou de coincement" so={pg(t, P3.sub, P3.sub + 0.35)}>RISQUE D'ENTRAÎNEMENT</Label3>; })()}
    {PARTS.filter((p) => p.safety).map((p) => { const o = pg(t, p.at + 0.6, p.at + 0.9) * out; const [x, y] = W(p.anchor); return <Label3 key={p.id} x={x} y={y} side={p.side} o={o} c={SAFE} len={110} sub="accès empêché" so={pg(t, P3.acc, P3.acc + 0.35)}>{p.l.toUpperCase()}</Label3>; })}
    {PARTS.map((p, i) => { const [x, y] = proj(toWorld(t, p, p.anchor)); return <Label3 key={`e${p.id}`} x={x} y={y} side={p.side} o={pg(t, P3.exp0 + 0.6 + i * 0.08, P3.exp0 + 0.9 + i * 0.08) * (exo > 0 ? 1 : 0) * (1 - pg(t, P3.back0 - 0.3, P3.back0))} len={110} c={p.safety ? SAFE : undefined}>{p.l}</Label3>; })}
  </>;
};
export const PREVENTION_PARTS = PARTS.map((p) => p.at);
