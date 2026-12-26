/**
 * Séquence 3D de la capsule « Accident du travail, incident et presque accident » (règle 8 de CLAUDE.md),
 * construite sur le modèle validé `src/testPompe3D/` : le chariot élévateur se monte pièce par pièce,
 * lève sa charge, une partie de la charge tombe à côté d'un opérateur sans le toucher (le presque accident),
 * puis le chariot se soulève et s'éclate à la verticale avant de se remonter.
 * Tous les temps sont en temps de la voix (`ts`) ; étiquettes 2D reliées aux pièces par projection de la caméra.
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Figure} from '../dangerRecordMetro/DangerGL';

type V3 = [number, number, number];
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const FOV = 32;

/* ═════════════ temps (voix) ═════════════ */
export const C3 = {start: 81.55, lift0: 87.3, lift1: 88.6, fall0: 88.75, fall1: 89.45, walk0: 86.6, walk1: 88.5, constat: 92.8, up0: 101.2, exp0: 102.3, exp1: 103.6, back0: 110.0, back1: 111.6, end: 112.55};
const lift = (t: number) => 1.9 * eio(pg(t, C3.lift0, C3.lift1)) * (1 - eio(pg(t, C3.up0, C3.up0 + 1.0)));
const raise = (t: number) => 0.9 * eio(pg(t, C3.up0 + 0.3, C3.exp0)) * (1 - eio(pg(t, C3.back0 + 0.6, C3.back1)));
const expK = (t: number) => eio(pg(t, C3.exp0, C3.exp1)) * (1 - eio(pg(t, C3.back0, C3.back0 + 0.8)));
const gone = (t: number) => 1 - eo(pg(t, C3.up0, C3.up0 + 0.5));

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k1 = eio(pg(t, C3.start, 87.0)), k2 = eio(pg(t, 87.0, 88.8)), k3 = eio(pg(t, C3.constat, C3.constat + 1.4)), k4 = eio(pg(t, C3.up0, C3.exp0 + 0.5)), k5 = eio(pg(t, C3.back0, C3.end));
  let r = lp(14.6, 15.0, k1), az = lp(26, 42, k1), el = lp(20, 16, k1);
  let tg: V3 = [0.3, 1.05, 0];
  r = lp(r, 15.6, k2); az = lp(az, 40, k2); el = lp(el, 15, k2); tg = [lp(tg[0], 0.3, k2), lp(tg[1], 1.15, k2), lp(tg[2], -0.55, k2)];
  az += 8 * pg(t, 88.8, C3.constat);
  r = lp(r, 16.0, k3); tg = [tg[0], lp(tg[1], 2.4, k3), tg[2]];
  az += 6 * pg(t, C3.constat, C3.up0);
  r = lp(r, 16.6, k4); az = lp(az, 20, k4); el = lp(el, 8, k4); tg = [lp(tg[0], 0.45, k4), lp(tg[1], 3.05, k4), lp(tg[2], 0, k4)];
  az += 16 * pg(t, C3.exp0 + 0.5, C3.back0);
  r = lp(r, 13.6, k5); az = lp(az, 118, k5); el = lp(el, 18, k5); tg = [lp(tg[0], 0.5, k5), lp(tg[1], 1.1, k5), tg[2]];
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
  yellow: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.3, metalness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.12}),
  dark: new THREE.MeshPhysicalMaterial({color: '#2F3642', roughness: 0.45, metalness: 0.35, clearcoat: 0.4}),
  steel: new THREE.MeshStandardMaterial({color: '#D7DCE4', roughness: 0.2, metalness: 0.95}),
  rubber: new THREE.MeshStandardMaterial({color: '#1A1D23', roughness: 0.85}),
  seat: new THREE.MeshStandardMaterial({color: '#20252E', roughness: 0.7}),
  wood: new THREE.MeshStandardMaterial({color: '#C8955A', roughness: 0.75}),
  carton: new THREE.MeshStandardMaterial({color: '#C49A6C', roughness: 0.8}),
  tape: new THREE.MeshStandardMaterial({color: '#E9D3A5', roughness: 0.6}),
  orange: new THREE.MeshPhysicalMaterial({color: '#FF7A1A', roughness: 0.4, clearcoat: 0.5}),
  white: new THREE.MeshStandardMaterial({color: '#F5F5F5', roughness: 0.5}),
  beacon: new THREE.MeshStandardMaterial({color: '#FF9A1F', emissive: '#FF6A00', emissiveIntensity: 1, roughness: 0.3, transparent: true, opacity: 0.92}),
  rack: new THREE.MeshStandardMaterial({color: '#2563C8', roughness: 0.4, metalness: 0.4}),
  beam: new THREE.MeshStandardMaterial({color: '#FF7A1A', roughness: 0.4, metalness: 0.3}),
  red: new THREE.MeshStandardMaterial({color: '#D7263D', roughness: 0.5, transparent: true, opacity: 0.85}),
  green: new THREE.MeshStandardMaterial({color: '#2E9E46', roughness: 0.5, transparent: true, opacity: 0.85}),
  dust: new THREE.MeshStandardMaterial({color: '#BFB6A8', roughness: 1, transparent: true, opacity: 0.5}),
}), []);
type Mats = ReturnType<typeof useMats>;
const Box: React.FC<{s: V3; p: V3; m: THREE.Material; r?: V3}> = ({s, p, m, r}) => <mesh position={p} rotation={r} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
const CylZ: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 40}) => <mesh position={p} rotation={[Math.PI / 2, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const CylY: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 32}) => <mesh position={p} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const Wheel: React.FC<{p: V3; r: number; w: number; m: Mats}> = ({p, r, w, m}) => <group position={p}>
  <CylZ r={r} l={w} p={[0, 0, 0]} m={m.rubber} />
  <CylZ r={r * 0.55} l={w + 0.02} p={[0, 0, 0]} m={m.dark} />
  <CylZ r={r * 0.22} l={w + 0.04} p={[0, 0, 0]} m={m.steel} seg={16} />
</group>;
/** carton scotché */
const Carton: React.FC<{p: V3; r?: V3; m: Mats; s?: number}> = ({p, r, m, s = 1}) => <group position={p} rotation={r} scale={s}>
  <Box s={[0.46, 0.36, 0.38]} p={[0, 0, 0]} m={m.carton} />
  <Box s={[0.47, 0.02, 0.08]} p={[0, 0.181, 0]} m={m.tape} />
</group>;

/* ═════════════ les pièces du chariot (axe X vers l'avant, sol à y = 0) ═════════════ */
type Part = {id: string; l: string; at: number; from: V3; ex: V3; anchor: V3; side: 1 | -1; render: (m: Mats, t: number) => React.ReactNode};
const PARTS: Part[] = [
  {id: 'chassis', l: 'Châssis', at: 81.7, from: [0, 2.4, 0], ex: [0, 0, 0], anchor: [0.1, 0.75, 0.5], side: 1, render: (m) => <>
    <Box s={[1.55, 0.48, 1.0]} p={[0, 0.58, 0]} m={m.yellow} />
    <Box s={[1.65, 0.18, 0.92]} p={[0, 0.3, 0]} m={m.dark} />
    <Box s={[0.5, 0.05, 0.6]} p={[0.35, 0.83, 0]} m={m.dark} />
  </>},
  {id: 'roues', l: 'Roues', at: 82.35, from: [0, 0, 2.6], ex: [0, -0.55, 0], anchor: [0.5, 0.3, 0.62], side: 1, render: (m) => <>
    <Wheel p={[0.5, 0.3, 0.5]} r={0.3} w={0.24} m={m} /><Wheel p={[0.5, 0.3, -0.5]} r={0.3} w={0.24} m={m} />
    <Wheel p={[-0.55, 0.26, 0.48]} r={0.26} w={0.22} m={m} /><Wheel p={[-0.55, 0.26, -0.48]} r={0.26} w={0.22} m={m} />
  </>},
  {id: 'contrepoids', l: 'Contrepoids', at: 83.0, from: [-2.6, 0, 0], ex: [-0.45, 0.5, 0], anchor: [-0.95, 0.9, 0.4], side: -1, render: (m) => <>
    <Box s={[0.42, 0.72, 1.0]} p={[-0.86, 0.72, 0]} m={m.dark} />
    <CylZ r={0.36} l={1.0} p={[-1.02, 0.72, 0]} m={m.dark} />
  </>},
  {id: 'poste', l: 'Poste de conduite', at: 83.65, from: [0, 2.6, 0], ex: [0, 1.05, 0], anchor: [-0.3, 1.1, 0.2], side: -1, render: (m) => <>
    <Box s={[0.48, 0.12, 0.46]} p={[-0.32, 0.92, 0]} m={m.seat} />
    <Box s={[0.12, 0.46, 0.46]} p={[-0.56, 1.17, 0]} m={m.seat} />
    <mesh position={[0.18, 1.1, 0]} rotation={[0, 0, 0.45]} material={m.dark} castShadow><cylinderGeometry args={[0.035, 0.035, 0.5, 12]} /></mesh>
    <mesh position={[0.1, 1.32, 0]} rotation={[0, Math.PI / 2, 0.45 - Math.PI / 2]} material={m.dark} castShadow><torusGeometry args={[0.15, 0.025, 10, 30]} /></mesh>
  </>},
  {id: 'protege', l: 'Protège-conducteur', at: 84.3, from: [0, 2.8, 0], ex: [0, 2.05, 0], anchor: [-0.1, 2.06, 0.45], side: 1, render: (m) => <>
    {[0.34, -0.62].map((x) => [0.44, -0.44].map((z) => <Box key={`${x}${z}`} s={[0.07, 1.26, 0.07]} p={[x, 1.44, z]} m={m.dark} />))}
    {[-0.44, -0.22, 0, 0.22, 0.44].map((z) => <Box key={z} s={[1.04, 0.05, 0.06]} p={[-0.14, 2.06, z]} m={m.dark} />)}
    {[0.34, -0.62].map((x) => <Box key={`r${x}`} s={[0.07, 0.06, 0.95]} p={[x, 2.06, 0]} m={m.dark} />)}
  </>},
  {id: 'mat', l: 'Mât de levage', at: 84.95, from: [2.6, 0, 0], ex: [0.45, 0.5, 0], anchor: [0.88, 1.9, 0.36], side: 1, render: (m, t) => { const L = lift(t); return <>
    {[0.33, -0.33].map((z) => <Box key={z} s={[0.09, 2.3, 0.12]} p={[0.86, 1.25, z]} m={m.dark} />)}
    {[0.4, 2.35].map((y) => <Box key={y} s={[0.08, 0.08, 0.74]} p={[0.86, y, 0]} m={m.dark} />)}
    {[0.26, -0.26].map((z) => <Box key={`i${z}`} s={[0.07, 2.2, 0.08]} p={[0.93, 1.2 + L * 0.5, z]} m={m.steel} />)}
    {[0.12, -0.12].map((z) => <Box key={`c${z}`} s={[0.02, 2.0, 0.03]} p={[0.96, 1.25 + L * 0.25, z]} m={m.rubber} />)}
  </>; }},
  {id: 'fourches', l: 'Fourches et tablier', at: 85.6, from: [2.4, 0.6, 0], ex: [0.85, 0.5, 0], anchor: [1.55, 0.2, 0.3], side: 1, render: (m, t) => { const L = lift(t); return <>
    <Box s={[0.07, 0.56, 0.86]} p={[1.01, 0.45 + L, 0]} m={m.dark} />
    {[-0.3, -0.1, 0.1, 0.3].map((z) => <Box key={z} s={[0.04, 0.5, 0.04]} p={[1.0, 0.98 + L, z]} m={m.dark} />)}
    <Box s={[0.04, 0.04, 0.86]} p={[1.0, 1.24 + L, 0]} m={m.dark} />
    {[0.24, -0.24].map((z) => <React.Fragment key={z}><Box s={[0.06, 0.5, 0.1]} p={[1.06, 0.42 + L, z]} m={m.steel} /><Box s={[1.05, 0.05, 0.1]} p={[1.58, 0.19 + L, z]} m={m.steel} /></React.Fragment>)}
  </>; }},
  {id: 'charge', l: 'Charge sur palette', at: 86.25, from: [0, 2.6, 0], ex: [0.85, 0.5, 0], anchor: [1.6, 0.9, 0.45], side: 1, render: (m, t) => { const L = lift(t); const g = gone(t); if (g <= 0) return null; return <group scale={g} position={[1.6 * (1 - g), (0.5 + L) * (1 - g), 0]}>
    <group position={[1.6, 0.28 + L, 0]}>
      <Box s={[1.0, 0.04, 0.9]} p={[0, 0.06, 0]} m={m.wood} />
      {[-0.38, 0, 0.38].map((z) => <Box key={z} s={[1.0, 0.08, 0.1]} p={[0, 0, z]} m={m.wood} />)}
      {[[-0.24, -0.21], [0.24, -0.21], [-0.24, 0.21], [0.24, 0.21]].map(([x, z]) => <Carton key={`${x}${z}`} p={[x, 0.27, z]} m={m} />)}
    </group>
  </group>; }},
  {id: 'gyrophare', l: 'Gyrophare', at: 86.9, from: [0, 1.6, 0], ex: [0, 2.8, 0], anchor: [-0.1, 2.2, 0], side: -1, render: (m, t) => { m.beacon.emissiveIntensity = 0.6 + 0.8 * Math.max(0, Math.sin(t * 9)); return <>
    <CylY r={0.07} l={0.06} p={[-0.1, 2.11, 0]} m={m.dark} />
    <CylY r={0.06} l={0.12} p={[-0.1, 2.2, 0]} m={m.beacon} />
  </>; }},
];
const PART_BY = Object.fromEntries(PARTS.map((p) => [p.id, p]));
/** point local d'une pièce → monde (chariot soulevé et éclaté) */
const toWorld = (t: number, p: V3, ex: V3): V3 => { const e = expK(t), R = raise(t); return [p[0] + e * ex[0], p[1] + e * ex[1] + R, p[2] + e * ex[2]]; };

/* ═════════════ cartons qui tombent ═════════════ */
const FALL: {from: V3; to: V3; spin: V3}[] = [{from: [1.75, 0, -0.21], to: [1.95, 0.18, -1.3], spin: [2.2, 0.7, -1.6]}, {from: [1.45, 0, 0.21], to: [1.45, 0.18, -1.7], spin: [-1.4, 1.1, 2.1]}];
const topY = (t: number) => 0.28 + lift(t) + 0.27 + 0.36;
const Falling: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const g = gone(t);
  if (t < C3.lift0 - 0.1 || g <= 0) return null;
  return <>{FALL.map((f, i) => {
    const q = pg(t, C3.fall0 + i * 0.08, C3.fall1 + i * 0.08);
    const y0 = topY(Math.min(t, C3.fall0));
    const x = lp(f.from[0], f.to[0], q), z = lp(f.from[2], f.to[2], q);
    const y = q < 1 ? lp(y0, f.to[1], q * q) : f.to[1] + 0.06 * Math.abs(Math.sin(Math.min(1, (t - C3.fall1) * 3) * Math.PI)) * (1 - pg(t, C3.fall1, C3.fall1 + 0.4));
    const sp = eo(q);
    return <Carton key={i} p={[x, y, z]} r={[f.spin[0] * sp, f.spin[1] * sp, f.spin[2] * sp]} m={m} s={g} />;
  })}</>;
};
const Dust: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const u = t - C3.fall1;
  if (u < 0 || u > 1.4) return null;
  const k = eo(cl(u / 1.4));
  m.dust.opacity = 0.55 * (1 - k);
  return <>{FALL.map((f, i) => <mesh key={i} position={[f.to[0], 0.05, f.to[2]]} rotation={[-Math.PI / 2, 0, 0]} material={m.dust}><ringGeometry args={[0.2 + 0.8 * k, 0.45 + 1.1 * k, 40]} /></mesh>)}</>;
};
/** opérateur (casque blanc, gilet orange) qui arrive par l'allée piétonne puis recule d'un pas */
const OP_A: V3 = [2.8, 0, -3.4], OP_B: V3 = [0.95, 0, -2.65];
const opPos = (t: number): V3 => { const k = pg(t, C3.walk0, C3.walk1); const st = eo(pg(t, C3.fall1, C3.fall1 + 0.4)) * 0.25; return [lp(OP_A[0], OP_B[0], k) - st * 0.2, 0, lp(OP_A[2], OP_B[2], k) - st]; };
const Operator: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const g = gone(t);
  if (t < C3.walk0 - 0.2 || g <= 0) return null;
  const p = opPos(t);
  const walking = t < C3.walk1 ? (t - C3.walk0) * 1.6 : 0;
  const yaw = lp(-1.16, -0.26, eio(pg(t, C3.walk1 - 0.2, C3.walk1 + 0.5)));
  const lean = 0.12 * eo(pg(t, C3.fall1, C3.fall1 + 0.3)) * (1 - pg(t, C3.fall1 + 1.2, C3.fall1 + 2));
  return <group scale={g} position={[p[0] * (1 - g), 0, p[2] * (1 - g)]}>
    <Figure pos={p} rot={[-lean, yaw, 0]} walk={walking} u={t} c="#FF7A1A" s={1.05} />
    <group position={p} rotation={[-lean, yaw, 0]} scale={1.05}><mesh position={[0, 1.45, 0]} material={m.white} castShadow><sphereGeometry args={[0.19, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh></group>
  </group>;
};
/** cercles au sol : zone de chute (rouge) et opérateur indemne (vert) */
const Rings: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const k = eo(pg(t, 91.5, 92.0)) * (1 - pg(t, C3.up0, C3.up0 + 0.4));
  if (k <= 0) return null;
  const p = opPos(t);
  return <>
    <mesh position={[1.7, 0.012, -1.5]} rotation={[-Math.PI / 2, 0, 0]} material={m.red} scale={k}><ringGeometry args={[0.62, 0.7, 48]} /></mesh>
    <mesh position={[p[0], 0.012, p[2]]} rotation={[-Math.PI / 2, 0, 0]} material={m.green} scale={k}><ringGeometry args={[0.42, 0.5, 48]} /></mesh>
  </>;
};

const Forklift: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const e = expK(t), R = raise(t);
  return <group position={[0, R, 0]}>
    {PARTS.map((p) => {
      if (t < p.at) return null;
      const q = pg(t, p.at, p.at + 0.6), b = back(q);
      return <group key={p.id} position={[p.from[0] * (1 - b) + e * p.ex[0], p.from[1] * (1 - b) + e * p.ex[1], p.from[2] * (1 - b) + e * p.ex[2]]} scale={lp(0.7, 1, eo(q))}>{p.render(m, t)}</group>;
    })}
  </group>;
};

/* ═════════════ décor : entrepôt (sol, allées, racks, cônes) ═════════════ */
const floorTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d')!;
  g.fillStyle = '#D8DAD6'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2500; i++) { const v = 196 + Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 40); g.fillStyle = `rgba(${v},${v},${v - 4},0.35)`; g.fillRect((i * 97) % 1024, (i * 61) % 1024, 3, 3); }
  g.strokeStyle = 'rgba(120,124,130,0.5)'; g.lineWidth = 4; for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(12, 12); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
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
  const lineY = useMemo(() => new THREE.MeshStandardMaterial({color: '#F2C200', roughness: 0.6}), []);
  const lineG = useMemo(() => new THREE.MeshStandardMaterial({color: '#2E9E46', roughness: 0.6}), []);
  const strip = (z: number, w: number, mat: THREE.Material, k: string) => <mesh key={k} position={[0.5, 0.006, z]} rotation={[-Math.PI / 2, 0, 0]} material={mat} receiveShadow><planeGeometry args={[14, w]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {strip(1.0, 0.1, lineY, 'y1')}{strip(-0.95, 0.1, lineY, 'y2')}{strip(-2.15, 0.08, lineG, 'g1')}{strip(-3.15, 0.08, lineG, 'g2')}
    {[-1.5, 0.5, 2.5].map((x) => <mesh key={`p${x}`} position={[x + 2, 0.007, -2.65]} rotation={[-Math.PI / 2, 0, 0]} material={lineG} receiveShadow><planeGeometry args={[0.5, 0.9]} /></mesh>)}
    {/* racks du fond */}
    {[-4.2, -1.8, 0.6, 3.0, 5.4].map((x) => <group key={`r${x}`} position={[x, 0, -7.0]}>
      {[-1.15, 1.15].map((dx) => [-0.45, 0.45].map((dz) => <Box key={`${dx}${dz}`} s={[0.08, 2.6, 0.08]} p={[dx, 1.3, dz]} m={m.rack} />))}
      {[0.8, 1.6, 2.4].map((y) => [-0.45, 0.45].map((dz) => <Box key={`${y}${dz}`} s={[2.38, 0.1, 0.07]} p={[0, y, dz]} m={m.beam} />))}
      {[0.8, 1.6].map((y) => [-0.6, 0, 0.6].map((dx) => <Carton key={`${y}${dx}`} p={[dx, y + 0.24, 0]} m={m} />))}
    </group>)}
    {([[-2.6, 1.5], [3.9, -1.6]] as [number, number][]).map(([x, z]) => <group key={`c${x}`} position={[x, 0, z]}>
      <mesh position={[0, 0.03, 0]} material={m.orange} castShadow receiveShadow><boxGeometry args={[0.5, 0.06, 0.5]} /></mesh>
      <mesh position={[0, 0.36, 0]} material={m.orange} castShadow><coneGeometry args={[0.19, 0.66, 32]} /></mesh>
      <mesh position={[0, 0.36, 0]} material={m.white}><cylinderGeometry args={[0.125, 0.15, 0.12, 32]} /></mesh>
    </group>)}
    <mesh material={wall} position={[0, 9, 0]}><cylinderGeometry args={[40, 40, 22, 64, 1, true]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF3E0', 2.6); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -7; c.right = 7; c.top = 9; c.bottom = -6; c.near = 0.5; c.far = 40; return l; }, []);
  key.position.set(5, 11, 7); key.target.position.set(0.8, 1, 0.5); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#EAF2FF', '#B9B2A4', 1.0]} /><directionalLight position={[-6, 5, -4]} intensity={0.6} color="#DCE8FF" /></>;
};

const Scene: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  return <><Setup /><CameraRig t={t} /><Lights /><Decor m={m} /><Forklift t={t} m={m} /><Falling t={t} m={m} /><Dust t={t} m={m} /><Operator t={t} m={m} /><Rings t={t} m={m} /></>;
};

/* ═════════════ étiquettes 2D reliées aux pièces ═════════════ */
const useProj = (t: number) => useMemo(() => {
  const {pos, tgt} = camAt(t);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
}, [t]);
const NV = '#0D2B5E';
export const Label3: React.FC<{x: number; y: number; side: 1 | -1; o: number; c?: string; children: string; len?: number}> = ({x, y, side, o, c = NV, children, len = 130}) => {
  if (o <= 0) return null;
  const wd = children.length * 17 + 46;
  const lx = side > 0 ? Math.max(70, Math.min(1010 - wd, x + len)) : Math.min(1010, Math.max(70 + wd, x - len));
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o, pointerEvents: 'none'}}>
      <line x1={x} y1={y} x2={x + (lx - x) * o} y2={y - 40 * o} stroke={c} strokeWidth={4} />
      <circle cx={x} cy={y} r={9} fill="#fff" stroke={c} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', top: y - 40 - 26, ...(side > 0 ? {left: lx} : {right: 1080 - lx}), opacity: o, transform: `scale(${0.8 + 0.2 * o})`, transformOrigin: side > 0 ? '0 50%' : '100% 50%', background: c, color: '#fff', fontWeight: 700, fontSize: 32, padding: '6px 18px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(13,43,94,0.35)', border: '3px solid #fff'}}>{children}</div>
  </>;
};

/** la séquence 3D complète (canevas + étiquettes) */
export const Chariot3D: React.FC<{ts: number}> = ({ts: t}) => {
  const proj = useProj(t);
  const exo = pg(t, C3.exp0 + 0.9, C3.exp0 + 1.3) * (1 - pg(t, C3.back0 - 0.3, C3.back0));
  const opP = opPos(t);
  return <>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #CFE3F7 0%, #EEF3F8 55%, #C9CFD7 100%)'}} />
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Scene t={t} />
    </ThreeCanvas>
    {PARTS.map((p) => { const o = pg(t, p.at + 0.45, p.at + 0.7) * (1 - pg(t, p.at + 1.35, p.at + 1.6)); const [x, y] = proj(toWorld(t, p.anchor, p.ex)); return <Label3 key={p.id} x={x} y={y} side={p.side} o={o}>{p.l}</Label3>; })}
    {(() => { const o = pg(t, 88.35, 88.6) * (1 - pg(t, 89.2, 89.5)); const [x, y] = proj([1.6, topY(t), 0]); return <Label3 x={x} y={y} side={1} o={o} c="#B05E0E">CHARGE</Label3>; })()}
    {(() => { const o = pg(t, 91.07, 91.3) * (1 - pg(t, C3.up0 - 0.3, C3.up0)); const [x, y] = proj([opP[0], 1.85, opP[2]]); return <Label3 x={x} y={y} side={1} o={o} c="#2E9E46" len={90}>OPÉRATEUR INDEMNE</Label3>; })()}
    {(() => { const o = pg(t, 91.5, 91.8) * (1 - pg(t, C3.up0 - 0.3, C3.up0)); const [x, y] = proj([1.7, 0.05, -1.5]); return <Label3 x={x} y={y} side={-1} o={o} c="#D7263D" len={110}>ZONE DE CHUTE</Label3>; })()}
    {PARTS.filter((p) => p.id !== 'charge').map((p, i) => { const [x, y] = proj(toWorld(t, p.anchor, p.ex)); const side: 1 | -1 = i % 2 ? 1 : -1; return <Label3 key={`e${p.id}`} x={x} y={y} side={side} o={pg(t, C3.exp0 + 0.9 + i * 0.12, C3.exp0 + 1.2 + i * 0.12) * (exo > 0 ? 1 : 0) * (1 - pg(t, C3.back0 - 0.3, C3.back0))} len={150}>{p.l}</Label3>; })}
  </>;
};
export const CHARIOT_PARTS = PARTS.map((p) => p.at);
void PART_BY;
