/**
 * Séquence 3D de la capsule « Comment identifier les dangers dans un environnement de travail » (règle 8 de CLAUDE.md),
 * construite sur le modèle validé `src/testPompe3D/` : dans un atelier de production, une scie circulaire à métaux
 * se monte pièce par pièce, découpe une barre (lame en rotation, étincelles), puis l'observation fait apparaître
 * trois points : parties mobiles accessibles, sol encombré, niveau sonore élevé. La machine se soulève ensuite,
 * s'éclate à la verticale et se remonte.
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
export const M3 = {
  start: 47.55, run0: 52.6, cut0: 53.25, obs: 54.36, mob: 55.97, sol: 58.69, son: 60.34, dang: 63.39, d1: 66.07, d2: 70.44, d3: 72.79,
  up0: 76.3, exp0: 76.8, exp1: 77.9, back0: 80.15, back1: 81.15, end: 82.0,
};
/** angle de la lame (rad) : démarrage en 1 s, plein régime (3 tr/s), ralenti pendant la vue éclatée */
const W1 = 18.8, W2 = 4.0;
const spin = (t: number) => {
  const a = t - M3.run0;
  if (a <= 0) return 0;
  if (a < 1) return W1 / 2 * a * a;
  const full = W1 / 2 + W1 * (Math.min(t, M3.up0) - M3.run0 - 1);
  const s = t - M3.up0;
  if (s <= 0) return full;
  return full + (s < 1 ? W1 * s - (W1 - W2) / 2 * s * s : W1 - (W1 - W2) / 2 + W2 * (s - 1));
};
/** bras abaissé pendant la découpe */
const lower = (t: number) => 0.32 * eio(pg(t, M3.cut0, M3.cut0 + 0.7)) * (1 - eio(pg(t, M3.up0 - 0.4, M3.up0 + 0.2)));
const cutting = (t: number) => t > M3.cut0 + 0.55 && t < M3.up0 - 0.4;
const raise = (t: number) => 0.25 * eio(pg(t, M3.up0, M3.exp0 + 0.2)) * (1 - eio(pg(t, M3.back0 + 0.4, M3.back1)));
const expK = (t: number) => eio(pg(t, M3.exp0, M3.exp1)) * (1 - eio(pg(t, M3.back0, M3.back0 + 0.8)));

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k1 = eio(pg(t, M3.start, 52.0)), k2 = eio(pg(t, M3.mob - 0.6, M3.mob + 0.6)), k3 = eio(pg(t, M3.sol - 0.5, M3.sol + 0.7)), k4 = eio(pg(t, M3.son - 0.5, M3.son + 0.7)), k5 = eio(pg(t, M3.dang - 0.4, M3.dang + 0.9));
  const k6 = eio(pg(t, M3.up0, M3.exp0 + 0.6)), k7 = eio(pg(t, M3.back0, M3.end));
  let r = lp(8.8, 7.6, k1), az = lp(22, 32, k1), el = lp(24, 18, k1);
  let tg: V3 = [-0.15, 1.0, 0.3];
  const mix = (q: number[], k: number) => { r = lp(r, q[0], k); az = lp(az, q[1], k); el = lp(el, q[2], k); tg = [lp(tg[0], q[3], k), lp(tg[1], q[4], k), lp(tg[2], q[5], k)]; };
  az += 8 * pg(t, 52.0, M3.mob);
  mix([6.4, 44, 14, -0.2, 1.25, 0.1], k2);
  mix([8.6, 20, 30, -0.1, 0.7, 0.5], k3);
  mix([7.4, 34, 16, -0.2, 1.15, 0.15], k4);
  mix([8.8, 26, 24, -0.1, 0.85, 0.45], k5);
  az += 14 * pg(t, M3.dang + 0.9, M3.up0);
  mix([12.6, 20, 7, 0, 2.15, 0.1], k6);
  az += 16 * pg(t, M3.exp0 + 0.6, M3.back0);
  mix([8.0, 58, 18, -0.2, 1.0, 0.2], k7);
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

/* ═════════════ géométrie de la tête (bras, transmission, moteur, lame) ═════════════ */
const XB = -0.18;
/** pivot du bras (axe parallèle à X, à l'arrière de la table) */
const PIV: V3 = [XB, 1.08, -0.42];
/** centre de la lame par rapport au pivot, bras relevé */
const HUB = {y: 0.34, z: 0.42};
const rotX = (y: number, z: number, a: number): [number, number] => [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
/** point de la tête (repère du pivot, x absolu) → monde, avec l'abaissement du bras */
const headW = (t: number, p: V3): V3 => { const [y, z] = rotX(p[1], p[2], lower(t)); return [p[0], PIV[1] + y, PIV[2] + z]; };
const ARM_A = -Math.atan2(HUB.y, HUB.z);

/* ═════════════ les pièces (x le long de la barre, sol à y = 0) ═════════════ */
type Part = {id: string; l: string; at: number; from: V3; ex: V3; anchor: V3; head?: boolean; side: 1 | -1; render: (m: Mats, t: number) => React.ReactNode};
const PARTS: Part[] = [
  {id: 'bati', l: 'Bâti', at: 47.7, from: [0, 2.4, 0], ex: [0, 0, 0], anchor: [-0.5, 0.55, 0.4], side: -1, render: (m) => <>
    <Box s={[1.4, 0.8, 0.8]} p={[0, 0.46, 0]} m={m.body} />
    {[-0.66, 0.66].map((x) => [-0.36, 0.36].map((z) => <Box key={`${x}${z}`} s={[0.1, 0.06, 0.1]} p={[x, 0.03, z]} m={m.dark} />))}
    <Box s={[0.012, 0.6, 0.012]} p={[0, 0.46, 0.402]} m={m.bodyDark} />
    {[-0.12, 0.12].map((x) => <Box key={x} s={[0.03, 0.12, 0.03]} p={[x, 0.5, 0.41]} m={m.steel} />)}
    <Box s={[1.6, 0.07, 0.9]} p={[0, 0.895, 0]} m={m.steel} />
    <Box s={[0.14, 0.17, 0.14]} p={[XB, 1.0, -0.42]} m={m.bodyDark} />
  </>},
  {id: 'pupitre', l: "Pupitre et arrêt d'urgence", at: 48.35, from: [2.4, 0, 0], ex: [0.4, 0.15, 0.3], anchor: [0.82, 0.78, 0.27], side: 1, render: (m) => <>
    <Box s={[0.08, 0.36, 0.34]} p={[0.74, 0.64, 0.2]} m={m.yellow} />
    <CylX r={0.045} l={0.04} p={[0.8, 0.74, 0.12]} m={m.green} />
    <CylX r={0.06} l={0.03} p={[0.79, 0.62, 0.27]} m={m.yellow} />
    <mesh position={[0.82, 0.62, 0.27]} rotation={[0, 0, -Math.PI / 2]} material={m.red} castShadow><sphereGeometry args={[0.055, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  </>},
  {id: 'etau', l: 'Étau de serrage', at: 49.0, from: [0, 2.6, 0], ex: [0, 0.6, 0.15], anchor: [0.12, 1.12, 0.32], side: 1, render: (m) => <>
    <Box s={[0.38, 0.08, 0.5]} p={[0.12, 0.97, 0]} m={m.bodyDark} />
    <Box s={[0.32, 0.17, 0.07]} p={[0.12, 1.08, -0.11]} m={m.dark} />
    <Box s={[0.32, 0.17, 0.07]} p={[0.12, 1.08, 0.11]} m={m.dark} />
    <CylZ r={0.022} l={0.36} p={[0.12, 1.03, 0.32]} m={m.steel} seg={16} />
    <mesh position={[0.12, 1.03, 0.5]} material={m.dark} castShadow><torusGeometry args={[0.07, 0.014, 10, 28]} /></mesh>
  </>},
  {id: 'bras', l: 'Bras pivotant', at: 49.65, head: true, from: [0, 2.2, -1.2], ex: [0, 1.3, -0.15], anchor: [XB, 0.2, 0.22], side: -1, render: (m) => <>
    <CylX r={0.075} l={0.3} p={[XB, 0, 0]} m={m.bodyDark} />
    <Box s={[0.12, 0.1, 0.56]} p={[XB + 0.1, HUB.y / 2, HUB.z / 2]} r={[ARM_A, 0, 0]} m={m.body} />
    <Box s={[0.05, 0.05, 0.26]} p={[XB + 0.02, HUB.y + 0.12, HUB.z + 0.16]} r={[-0.25, 0, 0]} m={m.dark} />
    <CylX r={0.025} l={0.18} p={[XB + 0.02, HUB.y + 0.16, HUB.z + 0.3]} m={m.rubber} seg={16} />
  </>},
  {id: 'transmission', l: 'Transmission', at: 50.3, head: true, from: [0, 2.6, 0], ex: [0.3, 1.7, 0], anchor: [XB + 0.16, HUB.y + 0.04, HUB.z - 0.05], side: 1, render: (m) => <>
    <Box s={[0.13, 0.26, 0.4]} p={[XB + 0.1, HUB.y * 0.72, HUB.z * 0.7]} r={[ARM_A * 0.6, 0, 0]} m={m.bodyDark} />
    <CylX r={0.09} l={0.14} p={[XB + 0.08, HUB.y, HUB.z]} m={m.bodyDark} />
  </>},
  {id: 'moteur', l: 'Moteur', at: 50.95, head: true, from: [2.6, 0.6, 0], ex: [0.55, 2.15, 0], anchor: [XB + 0.62, 0.3, 0.2], side: 1, render: (m) => <>
    <CylX r={0.14} l={0.42} p={[XB + 0.4, 0.3, 0.2]} m={m.motor} />
    {[0.25, 0.32, 0.39, 0.46, 0.53].map((x) => <mesh key={x} position={[XB + x, 0.3, 0.2]} rotation={[0, Math.PI / 2, 0]} material={m.dark}><torusGeometry args={[0.142, 0.012, 8, 32]} /></mesh>)}
    <CylX r={0.1} l={0.05} p={[XB + 0.64, 0.3, 0.2]} m={m.steel} />
  </>},
  {id: 'lame', l: 'Lame circulaire', at: 51.6, head: true, from: [-2.4, 0.6, 0], ex: [-0.4, 2.05, 0.35], anchor: [XB - 0.02, HUB.y + 0.33, HUB.z], side: -1, render: (m, t) => <group position={[XB, HUB.y, HUB.z]} rotation={[-spin(t), 0, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.blade} castShadow><cylinderGeometry args={[0.32, 0.32, 0.012, 72]} /></mesh>
    {Array.from({length: 40}, (_, i) => { const a = (i / 40) * Math.PI * 2; return <mesh key={i} position={[0, Math.cos(a) * 0.325, Math.sin(a) * 0.325]} rotation={[a, 0, 0]} material={m.blade}><boxGeometry args={[0.016, 0.03, 0.026]} /></mesh>; })}
    <mesh rotation={[0, 0, Math.PI / 2]} material={m.dark}><cylinderGeometry args={[0.07, 0.07, 0.03, 32]} /></mesh>
    {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, Math.cos(i * Math.PI / 2) * 0.17, Math.sin(i * Math.PI / 2) * 0.17]} rotation={[0, 0, Math.PI / 2]} material={m.dark}><cylinderGeometry args={[0.03, 0.03, 0.014, 16]} /></mesh>)}
  </group>},
  {id: 'barre', l: 'Pièce métallique', at: 52.2, from: [-2.6, 0, 0], ex: [-0.25, 1.0, 0.25], anchor: [-1.15, 1.06, 0.04], side: -1, render: (m) => <>
    <CylX r={0.048} l={2.1} p={[-0.45, 1.045, 0]} m={m.bar} />
  </>},
];
const HEAD_IDS = PARTS.filter((p) => p.head).map((p) => p.id);
/** point local d'une pièce → monde (machine soulevée et éclatée) */
const toWorld = (t: number, part: Part, p: V3): V3 => {
  const e = expK(t), R = raise(t);
  const w = part.head ? headW(t, p) : p;
  return [w[0] + e * part.ex[0], w[1] + e * part.ex[1] + R, w[2] + e * part.ex[2]];
};
const bladeW = (t: number) => headW(t, [XB, HUB.y, HUB.z]);

const Machine: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const e = expK(t), R = raise(t), a = lower(t);
  return <group position={[0, R, 0]}>
    {PARTS.map((p) => {
      if (t < p.at) return null;
      const q = pg(t, p.at, p.at + 0.6), b = back(q);
      const off: V3 = [p.from[0] * (1 - b) + e * p.ex[0], p.from[1] * (1 - b) + e * p.ex[1], p.from[2] * (1 - b) + e * p.ex[2]];
      const body = p.head ? <group position={[0, PIV[1], PIV[2]]} rotation={[a, 0, 0]}>{p.render(m, t)}</group> : p.render(m, t);
      return <group key={p.id} position={off} scale={lp(0.7, 1, eo(q))}>{body}</group>;
    })}
  </group>;
};

/* ═════════════ fonctionnement : étincelles à la découpe ═════════════ */
const rnd = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const Sparks: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 3.2), []);
  const on = cutting(t);
  const fade = on ? pg(t, M3.cut0 + 0.55, M3.cut0 + 0.9) * (1 - pg(t, M3.up0 - 0.8, M3.up0 - 0.4)) : 0;
  const [bx] = bladeW(t);
  const o: V3 = [bx, 1.1, 0.04];
  /* la lumière reste montée (intensité nulle hors découpe) : pas de recompilation des shaders */
  const light = <pointLight position={[o[0], o[1] + 0.05, o[2] + 0.15]} color="#FF9A3C" intensity={fade * (1.6 + 0.8 * Math.sin(t * 37))} distance={2.2} decay={2} />;
  if (!on) return light;
  const N = 46, L = 0.42;
  return <>{Array.from({length: N}, (_, i) => {
    const u = ((t / L + rnd(i, 1)) % 1);
    const age = u * L;
    const v: V3 = [(rnd(i, 2) - 0.5) * 0.9, -0.2 + rnd(i, 3) * 1.4, 1.2 + rnd(i, 4) * 1.8];
    const p: V3 = [o[0] + v[0] * age, o[1] + v[1] * age - 4.9 * age * age, o[2] + v[2] * age];
    if (p[1] < 0.02) return null;
    const s = (0.012 + 0.014 * rnd(i, 5)) * (1 - u * 0.6) * fade;
    return <mesh key={i} position={p} rotation={[rnd(i, 6) * 3, rnd(i, 7) * 3, 0]} scale={s} geometry={geo} material={m.spark} />;
  })}{light}</>;
};

/* ═════════════ repères de l'observation : lame (anneau rouge), sol (anneau orange) ═════════════ */
const Hotspots: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const out = 1 - pg(t, M3.up0 - 0.3, M3.up0);
  const k1 = eo(pg(t, M3.mob, M3.mob + 0.5)) * out, k2 = eo(pg(t, M3.sol, M3.sol + 0.5)) * out;
  const [bx, by, bz] = bladeW(t);
  const pulse = 1 + 0.05 * Math.sin(t * 6);
  m.hot.opacity = 0.55 + 0.3 * Math.max(0, Math.sin(t * 6));
  return <>
    {k1 > 0 && <mesh position={[bx - 0.03, by, bz]} rotation={[0, Math.PI / 2, 0]} scale={k1 * pulse} material={m.hot}><torusGeometry args={[0.42, 0.018, 12, 64]} /></mesh>}
    {k2 > 0 && <mesh position={[-0.55, 0.014, 0.7]} rotation={[-Math.PI / 2, 0, 0]} scale={[k2 * 1.1 * pulse, k2 * 0.42 * pulse, 1]} material={m.warn}><ringGeometry args={[0.92, 1.0, 64]} /></mesh>}
  </>;
};

/* ═════════════ décor : atelier (sol, marquage, encombrement, rayonnages, autre machine) ═════════════ */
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
/** câble qui traîne au sol devant la machine */
const CABLE = new THREE.CatmullRomCurve3([[1.3, 0.025, -0.1], [1.05, 0.025, 0.35], [0.5, 0.025, 0.62], [-0.2, 0.025, 0.78], [-0.9, 0.025, 0.72], [-1.6, 0.025, 0.98]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
const Decor: React.FC<{m: Mats}> = ({m}) => {
  const floor = useMemo(() => new THREE.MeshStandardMaterial({map: floorTex(), roughness: 0.85}), []);
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  const hz = useMemo(() => new THREE.MeshStandardMaterial({map: hazardTex(), roughness: 0.6}), []);
  const cableGeo = useMemo(() => new THREE.TubeGeometry(CABLE, 80, 0.022, 10, false), []);
  const strip = (p: V3, w: number, l: number, rz: number, k: string) => <mesh key={k} position={p} rotation={[-Math.PI / 2, 0, rz]} material={hz} receiveShadow><planeGeometry args={[l, w]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {/* marquage jaune et noir autour du poste */}
    {strip([0, 0.006, -0.75], 0.1, 3.2, 0, 'h1')}{strip([0, 0.006, 0.75], 0.1, 3.2, 0, 'h2')}{strip([-1.6, 0.006, 0], 0.1, 1.6, Math.PI / 2, 'h3')}{strip([1.6, 0.006, 0], 0.1, 1.6, Math.PI / 2, 'h4')}
    {/* sol encombré : chutes de barres, carton, câble */}
    {([[-1.15, 0.6, 0.5], [-0.55, 0.85, -0.7], [0.1, 0.95, 1.2], [-1.45, 0.25, 1.4]] as V3[]).map(([x, z, ry], i) => <mesh key={`o${i}`} position={[x, 0.045, z]} rotation={[0, ry, Math.PI / 2]} material={m.bar} castShadow receiveShadow><cylinderGeometry args={[0.045, 0.045, 0.5 - i * 0.06, 20]} /></mesh>)}
    <Carton p={[-1.15, 0.18, 0.95]} r={[0, 0.5, 0]} m={m} />
    <Carton p={[0.75, 0.15, 0.48]} r={[0, -0.3, 0]} m={m} s={0.8} />
    <mesh geometry={cableGeo} material={m.cable} castShadow receiveShadow />
    {/* autre machine et rayonnages au fond */}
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
  return <><Setup /><CameraRig t={t} /><Lights /><Decor m={m} /><Machine t={t} m={m} /><Sparks t={t} m={m} /><Hotspots t={t} m={m} /></>;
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
/** ondes sonores autour de la lame */
const Waves: React.FC<{x: number; y: number; o: number; t: number; c: string}> = ({x, y, o, t, c}) => {
  if (o <= 0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {[0, 1, 2, 3].map((i) => { const u = ((t * 0.9 + i / 4) % 1); const r = 90 + 190 * u; return <g key={i} opacity={o * (1 - u) * 0.9}>
      <path d={`M ${x + r * Math.cos(-0.7)} ${y + r * Math.sin(-0.7)} A ${r} ${r} 0 0 1 ${x + r * Math.cos(0.7)} ${y + r * Math.sin(0.7)}`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
      <path d={`M ${x - r * Math.cos(-0.7)} ${y + r * Math.sin(-0.7)} A ${r} ${r} 0 0 0 ${x - r * Math.cos(0.7)} ${y + r * Math.sin(0.7)}`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
    </g>; })}
  </svg>;
};

export const HOT = {mob: '#D7263D', sol: '#F28C28', son: '#7B3FC4'};
/** la séquence 3D complète (canevas + étiquettes) */
export const Machine3D: React.FC<{ts: number}> = ({ts: t}) => {
  const proj = useProj(t);
  const exo = pg(t, M3.exp0 + 0.7, M3.exp0 + 1.1) * (1 - pg(t, M3.back0 - 0.3, M3.back0));
  const out = 1 - pg(t, M3.up0 - 0.3, M3.up0);
  const bw = bladeW(t);
  const [bx, by] = proj([bw[0], bw[1] + raise(t), bw[2]]);
  const won = pg(t, M3.son, M3.son + 0.4) * out;
  return <>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #CFE3F7 0%, #EEF3F8 55%, #C9CFD7 100%)'}} />
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Scene t={t} />
    </ThreeCanvas>
    <Waves x={bx} y={by} o={won} t={t} c={HOT.son} />
    {PARTS.map((p) => { const o = pg(t, p.at + 0.45, p.at + 0.7) * (1 - pg(t, p.at + 1.3, p.at + 1.55)); const [x, y] = proj(toWorld(t, p, p.anchor)); return <Label3 key={p.id} x={x} y={y} side={p.side} o={o}>{p.l}</Label3>; })}
    {(() => { const o = pg(t, M3.mob + 0.3, M3.mob + 0.6) * out; const [x, y] = proj([bw[0], bw[1] + 0.36, bw[2]]); return <Label3 x={x} y={y} side={-1} o={o} c={HOT.mob} num="1" len={110} sub="entraînement ou coincement" so={pg(t, M3.d1, M3.d1 + 0.35)}>PARTIES MOBILES ACCESSIBLES</Label3>; })()}
    {(() => { const o = pg(t, M3.sol + 0.3, M3.sol + 0.6) * out; const [x, y] = proj([-0.75, 0.05, 0.95]); return <Label3 x={x} y={y} side={1} o={o} c={HOT.sol} num="2" len={110} sub="chute" so={pg(t, M3.d2, M3.d2 + 0.35)}>SOL ENCOMBRÉ</Label3>; })()}
    {(() => { const o = pg(t, M3.son + 0.3, M3.son + 0.6) * out; const [x, y] = proj([bw[0], bw[1] - 0.05, bw[2] + 0.34]); return <Label3 x={x} y={y} side={1} o={o} c={HOT.son} num="3" len={150} sub="atteinte auditive" so={pg(t, M3.d3, M3.d3 + 0.35)}>NIVEAU SONORE ÉLEVÉ</Label3>; })()}
    {PARTS.map((p, i) => { const [x, y] = proj(toWorld(t, p, p.anchor)); return <Label3 key={`e${p.id}`} x={x} y={y} side={p.side} o={pg(t, M3.exp0 + 0.7 + i * 0.1, M3.exp0 + 1.0 + i * 0.1) * (exo > 0 ? 1 : 0) * (1 - pg(t, M3.back0 - 0.3, M3.back0))} len={120}>{p.l}</Label3>; })}
  </>;
};
export const MACHINE_PARTS = PARTS.map((p) => p.at);
void HEAD_IDS;
