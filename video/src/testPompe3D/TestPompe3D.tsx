/**
 * Test 3D (15 s) : la pompe industrielle de la capsule AMDEC construite en volume avec three.js.
 * La pompe se monte pièce par pièce, se met en marche (flux d'aspiration et de refoulement),
 * se redresse et s'éclate à la verticale (format 9:16), puis se remonte.
 * Étiquettes 2D reliées aux pièces par projection de la caméra 3D ; décor d'atelier, ombres douces, reflets métal.
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {SoundDesign} from '../prevention2/Cine';
import {CAMBRIA_CSS, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';

export const TEST_POMPE_3D_FRAMES = 450;
type V3 = [number, number, number];
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const NV = '#0D2B5E', GR = '#2E9E46', GOLD = '#D4A017', BLUE = '#2F6FD6', INK = '#14213D';
const FOV = 32;

/* ═════════════ temps (secondes) ═════════════ */
const T_RUN = 7.3, T_UP = 9.5, T_EXP = 10.3, T_BACK = 13.3, T_END = 14.7;
/** pivot de la pompe (centre de l'axe) dans le repère de la pompe */
const C: V3 = [0.2, 0.72, 0];
const W0: V3 = [0, 0.72, 0], W1: V3 = [0, 3.4, 0];
const rotK = (t: number) => eio(pg(t, T_UP, T_UP + 1.0)) * (1 - eio(pg(t, T_BACK + 0.4, T_END)));
const expK = (t: number) => eio(pg(t, T_EXP, T_EXP + 1.3)) * (1 - eio(pg(t, T_BACK, T_BACK + 0.8)));
const spin = (t: number) => { const r = Math.max(0, t - T_RUN); return 22 * r - 22 * 0.5 * (1 - Math.exp(-r / 0.5)); };

/* ═════════════ caméra : orbite pilotée par le temps ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const a = eio(pg(t, 0, 7.0)), b = eio(pg(t, T_UP, T_EXP + 0.8)), c = eio(pg(t, T_BACK, T_END));
  let r = lp(12.8, 13.6, a), az = lp(30, 56, a), el = lp(24, 17, a);
  let tg: V3 = [0.1, 0.75, 0];
  az += 14 * eio(pg(t, T_RUN, T_UP));
  r = lp(r, 20.5, b); az = lp(az, 102, b); el = lp(el, 6, b); tg = [lp(tg[0], 0, b), lp(tg[1], 4.1, b), 0];
  az += 18 * pg(t, T_EXP + 0.8, T_BACK);
  r = lp(r, 13.4, c); az = lp(az, 138, c); el = lp(el, 18, c); tg = [lp(tg[0], 0.1, c), lp(tg[1], 0.8, c), 0];
  const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180;
  return {pos: [tg[0] + r * Math.cos(E) * Math.sin(A), tg[1] + r * Math.sin(E), tg[2] + r * Math.cos(E) * Math.cos(A)], tgt: tg};
};
const CameraRig: React.FC<{t: number}> = ({t}) => {
  const {camera} = useThree();
  const {pos, tgt} = camAt(t);
  camera.position.set(...pos); camera.lookAt(...tgt); (camera as THREE.PerspectiveCamera).fov = FOV; camera.updateProjectionMatrix();
  return null;
};

/* ═════════════ rendu : ombres, tonalité, reflets ═════════════ */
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

/* ═════════════ matériaux ═════════════ */
const useMats = () => useMemo(() => ({
  blue: new THREE.MeshPhysicalMaterial({color: '#2563C8', roughness: 0.32, metalness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15}),
  gray: new THREE.MeshPhysicalMaterial({color: '#8E98A8', roughness: 0.38, metalness: 0.35, clearcoat: 0.5}),
  dark: new THREE.MeshStandardMaterial({color: '#3A4556', roughness: 0.55, metalness: 0.3}),
  steel: new THREE.MeshStandardMaterial({color: '#D7DCE4', roughness: 0.18, metalness: 0.95}),
  bronze: new THREE.MeshStandardMaterial({color: '#C88B3A', roughness: 0.25, metalness: 0.9}),
  yellow: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.35, metalness: 0.1, clearcoat: 0.6}),
  rubber: new THREE.MeshStandardMaterial({color: '#1E2430', roughness: 0.8}),
  flow: new THREE.MeshStandardMaterial({color: '#3D9BFF', emissive: '#1C6FE0', emissiveIntensity: 0.7, roughness: 0.3}),
  orange: new THREE.MeshPhysicalMaterial({color: '#FF7A1A', roughness: 0.4, clearcoat: 0.5}),
  white: new THREE.MeshStandardMaterial({color: '#F5F5F5', roughness: 0.5}),
}), []);
type Mats = ReturnType<typeof useMats>;

/** cylindre couché le long de l'axe X */
const CylX: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number; r2?: number}> = ({r, l, p, m, seg = 48, r2}) => <mesh position={p} rotation={[0, 0, Math.PI / 2]} material={m} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, l, seg]} /></mesh>;
const CylY: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 40}) => <mesh position={p} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const Box: React.FC<{s: V3; p: V3; m: THREE.Material}> = ({s, p, m}) => <mesh position={p} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
/** couronne de boulons autour de l'axe X */
const BoltsX: React.FC<{x: number; y: number; z: number; R: number; n?: number; m: THREE.Material}> = ({x, y, z, R, n = 8, m}) => <>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2; return <CylX key={i} r={0.03} l={0.09} p={[x, y + R * Math.cos(a), z + R * Math.sin(a)]} m={m} seg={10} />; })}</>;

/* ═════════════ les pièces (repère de la pompe : axe X, socle à y = 0) ═════════════ */
type Part = {id: string; l: string; at: number; from: V3; ex: number; exz?: number; anchor: V3; side: 1 | -1; render: (m: Mats, t: number) => React.ReactNode};
const PARTS: Part[] = [
  {id: 'moteur', l: 'Moteur électrique', at: 1.1, from: [-3, 0, 0], ex: -0.7, anchor: [-1.1, 1.2, 0], side: -1, render: (m) => <>
    <CylX r={0.48} l={1.5} p={[-1.1, 0.72, 0]} m={m.gray} />
    {Array.from({length: 11}, (_, i) => <CylX key={i} r={0.515} l={0.045} p={[-1.72 + i * 0.125, 0.72, 0]} m={m.gray} seg={36} />)}
    <CylX r={0.45} l={0.22} p={[-1.96, 0.72, 0]} m={m.dark} />
    {Array.from({length: 5}, (_, i) => <CylX key={`g${i}`} r={0.4 - i * 0.075} r2={0.41 - i * 0.075} l={0.025} p={[-2.08, 0.72, 0]} m={m.steel} seg={36} />)}
    <Box s={[0.4, 0.26, 0.36]} p={[-0.95, 1.3, 0]} m={m.gray} />
    <Box s={[0.3, 0.06, 0.3]} p={[-0.95, 1.46, 0]} m={m.dark} />
    <Box s={[0.32, 0.26, 0.95]} p={[-1.5, 0.31, 0]} m={m.gray} />
    <Box s={[0.32, 0.26, 0.95]} p={[-0.7, 0.31, 0]} m={m.gray} />
  </>},
  {id: 'palier', l: 'Palier', at: 2.0, from: [0, 2.6, 0], ex: 0.3, anchor: [0.45, 1.0, 0], side: 1, render: (m) => <>
    <CylX r={0.27} l={0.72} p={[0.45, 0.72, 0]} m={m.blue} />
    <CylX r={0.31} l={0.08} p={[0.1, 0.72, 0]} m={m.blue} /><CylX r={0.31} l={0.08} p={[0.8, 0.72, 0]} m={m.blue} />
    <Box s={[0.34, 0.5, 0.62]} p={[0.45, 0.35, 0]} m={m.blue} />
  </>},
  {id: 'arbre', l: "Arbre d'entraînement", at: 2.7, from: [2.4, 0, 0], ex: 0.3, anchor: [0.95, 0.72, 0], side: 1, render: (m, t) => <group position={[0.55, 0.72, 0]} rotation={[spin(t), 0, 0]}>
    <CylX r={0.06} l={2.0} p={[0, 0, 0]} m={m.steel} seg={24} />
    <Box s={[0.5, 0.025, 0.03]} p={[-0.6, 0.06, 0]} m={m.dark} />
  </group>},
  {id: 'accouplement', l: 'Accouplement', at: 3.3, from: [0, 2.4, 0], ex: -0.25, exz: 0.0, anchor: [-0.2, 0.95, 0], side: -1, render: (m, t) => <>
    <group position={[-0.2, 0.72, 0]} rotation={[spin(t), 0, 0]}>
      <CylX r={0.18} l={0.13} p={[-0.08, 0, 0]} m={m.steel} /><CylX r={0.18} l={0.13} p={[0.08, 0, 0]} m={m.steel} />
      <CylX r={0.15} l={0.04} p={[0, 0, 0]} m={m.rubber} />
      {Array.from({length: 4}, (_, i) => <Box key={i} s={[0.2, 0.03, 0.06]} p={[0, 0.17 * Math.cos(i * Math.PI / 2), 0.17 * Math.sin(i * Math.PI / 2)]} m={m.dark} />)}
    </group>
  </>},
  {id: 'carter', l: "Carter de protection", at: 3.9, from: [0, 2.6, 0], ex: -0.25, exz: 0.9, anchor: [-0.2, 1.1, 0.2], side: -1, render: (m) => <mesh position={[-0.2, 0.72, 0]} rotation={[0, 0, Math.PI / 2]} material={m.yellow} castShadow receiveShadow><cylinderGeometry args={[0.34, 0.34, 0.56, 40, 1, true, -Math.PI / 2, Math.PI]} /></mesh>},
  {id: 'garniture', l: 'Garniture mécanique', at: 4.5, from: [0, 2.2, 0], ex: 0.65, anchor: [0.92, 0.95, 0], side: 1, render: (m) => <>
    <mesh position={[0.9, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} material={m.steel} castShadow><torusGeometry args={[0.13, 0.045, 16, 40]} /></mesh>
    <mesh position={[0.97, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} material={m.dark} castShadow><torusGeometry args={[0.12, 0.035, 16, 40]} /></mesh>
  </>},
  {id: 'roue', l: 'Roue (turbine)', at: 5.0, from: [2.6, 0, 0], ex: 1.0, anchor: [1.1, 1.15, 0], side: 1, render: (m, t) => <group position={[1.1, 0.72, 0]} rotation={[spin(t) * 1.0 + t * 0.6 * (expK(t) > 0.01 ? 1 : 0), 0, 0]}>
    <CylX r={0.43} l={0.05} p={[-0.06, 0, 0]} m={m.bronze} />
    <CylX r={0.11} l={0.2} p={[0.02, 0, 0]} m={m.bronze} />
    {Array.from({length: 7}, (_, i) => { const a = (i / 7) * Math.PI * 2; return <mesh key={i} position={[0.03, 0.25 * Math.cos(a), 0.25 * Math.sin(a)]} rotation={[a + 0.5, 0, 0]} material={m.bronze} castShadow><boxGeometry args={[0.12, 0.3, 0.035]} /></mesh>; })}
  </group>},
  {id: 'corps', l: 'Corps de pompe', at: 5.7, from: [3.2, 0.4, 0], ex: 1.35, anchor: [1.3, 1.4, 0.3], side: 1, render: (m) => <>
    <CylX r={0.63} l={0.5} p={[1.28, 0.72, 0]} m={m.blue} />
    <mesh position={[1.3, 0.76, 0.02]} rotation={[0, Math.PI / 2, 0]} material={m.blue} castShadow receiveShadow><torusGeometry args={[0.56, 0.17, 24, 64]} /></mesh>
    <CylX r={0.66} l={0.06} p={[1.02, 0.72, 0]} m={m.blue} />
    <BoltsX x={1.0} y={0.72} z={0} R={0.6} n={10} m={m.steel} />
    <CylY r={0.17} l={0.85} p={[1.3, 1.55, 0.3]} m={m.blue} />
    <CylY r={0.29} l={0.07} p={[1.3, 1.99, 0.3]} m={m.blue} />
    <Box s={[0.5, 0.42, 0.72]} p={[1.28, 0.22, 0]} m={m.blue} />
  </>},
  {id: 'aspiration', l: "Tuyau d'aspiration", at: 6.3, from: [2.6, 0, 0], ex: 1.6, anchor: [2.1, 0.98, 0], side: 1, render: (m) => <>
    <CylX r={0.21} l={1.5} p={[2.3, 0.72, 0]} m={m.gray} />
    <CylX r={0.33} l={0.07} p={[1.56, 0.72, 0]} m={m.gray} /><CylX r={0.33} l={0.07} p={[3.04, 0.72, 0]} m={m.gray} />
    <BoltsX x={1.56} y={0.72} z={0} R={0.27} m={m.steel} /><BoltsX x={3.04} y={0.72} z={0} R={0.27} m={m.steel} />
    <mesh position={[2.55, 0.72, 0]} rotation={[0, 0, Math.PI / 2]} material={m.dark}><torusGeometry args={[0.22, 0.02, 8, 30]} /></mesh>
  </>},
];
const PART_BY = Object.fromEntries(PARTS.map((p) => [p.id, p]));

/** position d'un point local de la pompe dans le monde (assemblage terminé) */
const toWorld = (t: number, p: V3, ex: number, exz = 0): V3 => {
  const k = rotK(t), e = expK(t), a = k * Math.PI / 2;
  const x = p[0] + e * ex - C[0], y = p[1] - C[1], z = p[2] + e * exz;
  const W: V3 = [lp(W0[0], W1[0], k), lp(W0[1], W1[1], k), 0];
  return [x * Math.cos(a) - y * Math.sin(a) + W[0], x * Math.sin(a) + y * Math.cos(a) + W[1], z + W[2]];
};

const Pump: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const k = rotK(t), e = expK(t);
  const W: V3 = [lp(W0[0], W1[0], k), lp(W0[1], W1[1], k), 0];
  return <group position={W} rotation={[0, 0, k * Math.PI / 2]}>
    <group position={[-C[0], -C[1], 0]}>
      {PARTS.map((p) => {
        if (t < p.at) return null;
        const q = pg(t, p.at, p.at + 0.6), b = back(q);
        const off: V3 = [p.from[0] * (1 - b) + e * p.ex, p.from[1] * (1 - b), p.from[2] * (1 - b) + e * (p.exz ?? 0)];
        const s = lp(0.7, 1, eo(q));
        return <group key={p.id} position={off} scale={s}>{p.render(m, t)}</group>;
      })}
    </group>
  </group>;
};
/** socle (reste au sol) */
const Base: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const q = pg(t, 0.35, 0.95);
  if (t < 0.35) return null;
  return <group position={[0, (1 - back(q)) * 1.5, 0]}>
    <Box s={[4.4, 0.18, 1.25]} p={[0, 0.09, 0]} m={m.dark} />
    <Box s={[4.5, 0.05, 1.32]} p={[0, 0.2, 0]} m={m.gray} />
    {[-1.9, -0.7, 0.5, 1.7].map((x) => [-0.52, 0.52].map((z) => <CylY key={`${x}${z}`} r={0.05} l={0.1} p={[x, 0.26, z]} m={m.steel} seg={12} />))}
  </group>;
};
/** flèches de flux : entrée par l'aspiration, sortie par le refoulement */
const Flow: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const o = pg(t, T_RUN + 0.2, T_RUN + 0.6) * (1 - pg(t, T_UP - 0.3, T_UP));
  if (o <= 0) return null;
  const arrows: React.ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    const ph = ((t - T_RUN) * 0.9 + i / 5) % 1;
    const pIn = toWorld(t, [lp(4.4, 3.15, ph), 0.72, 0], PART_BY.aspiration.ex);
    arrows.push(<mesh key={`a${i}`} position={pIn} rotation={[0, 0, Math.PI / 2]} scale={o * Math.sin(ph * Math.PI)} material={m.flow}><coneGeometry args={[0.16, 0.36, 24]} /></mesh>);
    const pOut = toWorld(t, [1.3, lp(2.15, 3.3, ph), 0.3], PART_BY.corps.ex);
    arrows.push(<mesh key={`b${i}`} position={pOut} scale={o * Math.sin(ph * Math.PI)} material={m.flow}><coneGeometry args={[0.16, 0.36, 24]} /></mesh>);
  }
  return <>{arrows}</>;
};

/* ═════════════ décor : sol de l'atelier, marquage, cônes, mur ═════════════ */
const floorTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d')!;
  g.fillStyle = '#DCDDDA'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2500; i++) { const v = 200 + Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 40); g.fillStyle = `rgba(${v},${v},${v - 4},0.35)`; g.fillRect((i * 97) % 1024, (i * 61) % 1024, 3, 3); }
  g.strokeStyle = 'rgba(120,124,130,0.55)'; g.lineWidth = 4; for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(12, 12); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
}; })();
const hatchTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 256; c.height = 32; const g = c.getContext('2d')!;
  g.fillStyle = '#F2C200'; g.fillRect(0, 0, 256, 32); g.fillStyle = '#1B1B1B'; for (let x = -32; x < 288; x += 32) { g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 16, 32); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.closePath(); g.fill(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(10, 1); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}; })();
const wallTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 64; c.height = 512; const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#CFE3F7'); gr.addColorStop(0.55, '#EEF3F8'); gr.addColorStop(0.56, '#C9D1DB'); gr.addColorStop(0.62, '#D3D9E0'); gr.addColorStop(0.63, '#DCE1E7'); gr.addColorStop(1, '#D0D6DD');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
  tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}; })();
const Decor: React.FC = () => {
  const m = useMats();
  const floor = useMemo(() => new THREE.MeshStandardMaterial({map: floorTex(), roughness: 0.85}), []);
  const hatch = useMemo(() => new THREE.MeshStandardMaterial({map: hatchTex(), roughness: 0.7}), []);
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  const Z = (x: number, z: number, w: number, d: number, k: string) => <mesh key={k} position={[x, 0.006, z]} rotation={[-Math.PI / 2, 0, 0]} material={hatch} receiveShadow><planeGeometry args={[w, d]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {Z(0, -1.45, 5.6, 0.16, 'n')}{Z(0, 1.45, 5.6, 0.16, 's')}
    <mesh position={[-2.72, 0.006, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} material={hatch} receiveShadow><planeGeometry args={[3.06, 0.16]} /></mesh>
    <mesh position={[2.72, 0.006, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} material={hatch} receiveShadow><planeGeometry args={[3.06, 0.16]} /></mesh>
    {([[-3.4, 1.9], [3.5, -1.9], [3.6, 2.2]] as [number, number][]).map(([x, z]) => <group key={`${x}`} position={[x, 0, z]}>
      <mesh position={[0, 0.03, 0]} material={m.orange} castShadow receiveShadow><boxGeometry args={[0.5, 0.06, 0.5]} /></mesh>
      <mesh position={[0, 0.36, 0]} material={m.orange} castShadow><coneGeometry args={[0.19, 0.66, 32]} /></mesh>
      <mesh position={[0, 0.36, 0]} material={m.white}><cylinderGeometry args={[0.125, 0.15, 0.12, 32]} /></mesh>
    </group>)}
    <mesh material={wall} position={[0, 9, 0]}><cylinderGeometry args={[40, 40, 22, 64, 1, true]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF3E0', 2.6); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -7; c.right = 7; c.top = 9; c.bottom = -5; c.near = 0.5; c.far = 40; return l; }, []);
  key.position.set(5, 11, 7); key.target.position.set(0, 1, 0); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#EAF2FF', '#B9B2A4', 1.0]} /><directionalLight position={[-6, 5, -4]} intensity={0.6} color="#DCE8FF" /></>;
};

/* ═════════════ étiquettes 2D reliées aux pièces ═════════════ */
const useProj = (t: number) => useMemo(() => {
  const {pos, tgt} = camAt(t);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
}, [t]);
const Label: React.FC<{x: number; y: number; side: 1 | -1; o: number; c?: string; children: React.ReactNode; len?: number}> = ({x, y, side, o, c = NV, children, len = 130}) => {
  if (o <= 0) return null;
  const wd = String(children).length * 17 + 46;
  const lx = side > 0 ? Math.max(70, Math.min(1010 - wd, x + len)) : Math.min(1010, Math.max(70 + wd, x - len));
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o, pointerEvents: 'none'}}>
      <line x1={x} y1={y} x2={lerpL(x, lx, o)} y2={y - 40 * o} stroke={c} strokeWidth={4} />
      <circle cx={x} cy={y} r={9} fill="#fff" stroke={c} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', top: y - 40 - 26, ...(side > 0 ? {left: lx} : {right: 1080 - lx}), opacity: o, transform: `scale(${0.8 + 0.2 * o})`, transformOrigin: side > 0 ? '0 50%' : '100% 50%', background: c, color: '#fff', fontWeight: 700, fontSize: 32, padding: '6px 18px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(13,43,94,0.35)', border: '3px solid #fff'}}>{children}</div>
  </>;
};
const lerpL = (a: number, b: number, k: number) => a + (b - a) * k;

/* ═════════════ composition ═════════════ */
const CAPS: [number, number, string, string][] = [[0.3, T_RUN - 0.1, 'Elle se monte', 'pièce par pièce'], [T_RUN, T_UP - 0.05, 'Mise en marche :', 'le liquide circule'], [T_UP, T_BACK - 0.05, 'Vue', 'éclatée'], [T_BACK, 15, 'Remontée,', 'prête à pomper.']];
export const TestPompe3D: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const proj = useProj(t);
  const asm = PARTS.map((p) => ({p, o: pg(t, p.at + 0.45, p.at + 0.7) * (1 - pg(t, p.at + 1.55, p.at + 1.8))}));
  const exo = pg(t, T_EXP + 1.0, T_EXP + 1.4) * (1 - pg(t, T_BACK - 0.3, T_BACK));
  const cap = CAPS.find(([a, b]) => t >= a && t < b);
  const ck = cap ? pg(t, cap[0], cap[0] + 0.3) : 0;
  const flowO = pg(t, T_RUN + 0.6, T_RUN + 0.9) * (1 - pg(t, T_UP - 0.3, T_UP));
  const step = PARTS.reduce((a, p, i) => (t >= p.at ? i + 1 : a), 0);
  return <AbsoluteFill className="cambria" style={{fontFamily: SERIF, background: 'linear-gradient(180deg, #CFE3F7 0%, #EEF3F8 55%, #C9CFD7 100%)'}}>
    <style>{CAMBRIA_CSS}</style>
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Setup /><CameraRig t={t} /><Lights /><Decor /><Base t={t} /><Pump t={t} /><Flow t={t} />
    </ThreeCanvas>
    {/* étiquettes : montage */}
    {asm.map(({p, o}) => { const [x, y] = proj(toWorld(t, p.anchor, p.ex, p.exz)); return <Label key={p.id} x={x} y={y} side={p.side} o={o}>{p.l}</Label>; })}
    {/* étiquettes : flux */}
    {(() => { const [x1, y1] = proj(toWorld(t, [3.3, 0.95, 0], PART_BY.aspiration.ex)); const [x2, y2] = proj(toWorld(t, [1.3, 2.6, 0.3], PART_BY.corps.ex)); return <><Label x={x1} y={y1} side={1} o={flowO} c={BLUE} len={60}>ASPIRATION</Label><Label x={x2} y={y2} side={-1} o={flowO} c={BLUE} len={80}>REFOULEMENT</Label></>; })()}
    {/* étiquettes : vue éclatée */}
    {PARTS.filter((p) => p.id !== 'arbre').map((p, i) => { const [x, y] = proj(toWorld(t, p.anchor, p.ex, p.exz)); const side: 1 | -1 = i % 2 ? 1 : -1; return <Label key={`e${p.id}`} x={x} y={y} side={side} o={pg(t, T_EXP + 1.0 + i * 0.12, T_EXP + 1.3 + i * 0.12) * (exo > 0 ? 1 : 0) * (1 - pg(t, T_BACK - 0.3, T_BACK))} c={p.id === 'roue' || p.id === 'garniture' ? GOLD : NV} len={150}>{p.l}</Label>; })}
    {/* en-tête */}
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)'}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', opacity: pg(t, 0.1, 0.5)}}>
      <div style={{fontWeight: 700, fontSize: 26, letterSpacing: 6, color: GR}}>TEST 3D · AMDEC</div>
      <div style={{fontWeight: 700, fontSize: 64, color: NV, textShadow: '0 2px 12px rgba(255,255,255,0.9)'}}>La pompe <span style={{color: GR, fontStyle: 'italic'}}>industrielle</span></div>
    </div>
    {t < T_RUN && step > 0 && <div style={{position: 'absolute', right: 70, top: 360, background: '#fff', borderRadius: 18, padding: '8px 18px', boxShadow: '0 8px 20px rgba(20,33,61,0.15)', fontWeight: 700, fontSize: 28, color: NV, opacity: 1 - pg(t, T_RUN - 0.4, T_RUN)}}>pièce <span style={{color: GR}}>{step}</span> / {PARTS.length}</div>}
    {/* sous-titre : phrase + mot-clé */}
    {cap && <div style={{position: 'absolute', left: 60, right: 60, top: 1590, textAlign: 'center', opacity: ck, transform: `translateY(${(1 - ck) * 16}px)`}}>
      <div style={{fontWeight: 700, fontSize: 48, color: INK, textShadow: '0 0 14px #fff, 0 0 26px #fff'}}>{cap[2]}</div>
      <div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 86, color: NV, lineHeight: 1.05, textShadow: '0 0 14px #fff, 0 0 26px #fff'}}>{cap[3]}</div>
    </div>}
    <HazardFrame />
    <SoundDesign cues={[
      ...PARTS.map((p) => ({at: p.at, s: 'sfx/whoosh', v: 0.25 * 0.25})), ...PARTS.map((p) => ({at: p.at + 0.45, s: 'sfx/click', v: 0.3 * 0.25})),
      {at: 0.35, s: 'sfx/thud', v: 0.3 * 0.25}, {at: T_RUN, s: 'soft-whoosh', v: 0.3 * 0.25, dur: 1.2}, {at: T_UP, s: 'sfx/whoosh', v: 0.3 * 0.25}, {at: T_EXP, s: 'sfx/swish', v: 0.3 * 0.25}, {at: T_BACK, s: 'sfx/swish', v: 0.3 * 0.25}, {at: T_END - 0.2, s: 'sfx/thud', v: 0.3 * 0.25},
    ]} />
  </AbsoluteFill>;
};
