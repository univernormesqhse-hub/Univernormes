/**
 * Séquence « schéma » en volume de la capsule « Les 5 pourquoi » (règle 8 de CLAUDE.md), construite exactement sur le
 * modèle validé `src/testPompe3D/` : la même pompe industrielle, au même décor d'atelier (ombres douces, reflets métal),
 * ici passée dans la palette crème de la vidéo de référence (fond #F3EEE6, encre #1C1A17) et mise en scène « lente » :
 * jamais deux mouvements en même temps (caméra immobile pendant que les pièces bougent, et inversement).
 *   1. la pompe se monte pièce par pièce, étiquettes reliées aux pièces (l'équipement) ;
 *   2. la modification de l'équipement : la garniture mécanique d'origine sort, une garniture modifiée (dorée) prend sa
 *      place (situation d'exemple) ;
 *   3. « Vous voyez maintenant ? » : orbite lente ; la pompe tourne, le liquide circule, puis se teinte (contamination
 *      du produit, le symptôme) ;
 *   4. l'analyse remonte à la défaillance : la pompe se redresse et s'éclate à la verticale (format 9:16), la garniture
 *      modifiée reste entourée d'or ;
 *   5. remontée.
 * Tous les temps sont en temps de la voix (`ts`). Aucune valeur chiffrée.
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

type V3 = [number, number, number];
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
export const NAVY = '#0E2A5C', YEL = '#F2B705', CREAM = '#F3EEE6', RED = '#C8322B', GREY = '#6B7685';
const FOV = 32;
export const FONT = "'Jost', 'Montserrat', 'Segoe UI', sans-serif";

/* ═════════════ temps (voix) ═════════════ */
export const Q = {
  start: 17.75, end: 35.9, base: 19.15,
  moteur: 19.5, palier: 19.82, arbre: 20.14, accouplement: 20.46, garniture: 20.78, roue: 21.1, corps: 21.42, aspiration: 21.74,
  push: 22.0, swapOut: 22.72, swapIn: 23.2, orbit: 24.5, run: 26.1, contam: 27.6, stop: 29.15,
  up: 29.6, exp: 30.45, back: 34.6, endBack: 35.45,
};
const FLY = 0.3;
/** pivot de la pompe (centre de l'axe) dans le repère de la pompe */
const C: V3 = [0.2, 0.72, 0];
const W0: V3 = [0, 0.72, 0], W1: V3 = [0, 3.4, 0];
const rotK = (t: number) => eio(pg(t, Q.up, Q.up + 0.85)) * (1 - eio(pg(t, Q.back, Q.endBack)));
const expK = (t: number) => eio(pg(t, Q.exp, Q.exp + 0.95)) * (1 - eio(pg(t, Q.back, Q.back + 0.6)));
/** rotation de l'arbre : montée en vitesse à la mise en marche, ralentissement à l'arrêt */
const spin = (t: number) => {
  const W = 20, a = 0.5, d = 0.45;
  const f = (r: number) => W * (r - a * (1 - Math.exp(-r / a)));
  if (t < Q.run) return 0;
  if (t < Q.stop) return f(t - Q.run);
  const w0 = W * (1 - Math.exp(-(Q.stop - Q.run) / a));
  return f(Q.stop - Q.run) + w0 * d * (1 - Math.exp(-(t - Q.stop) / d));
};

/* ═════════════ caméra : immobile pendant que les pièces bougent ═════════════ */
export const camAt = (t: number): {pos: V3; tgt: V3} => {
  let r = 13.6, az = 38, el = 21;
  let tg: V3 = [0.1, 0.55, 0];
  /* approche de la garniture, seule, avant la modification */
  const z = eio(pg(t, Q.push, Q.swapOut - 0.05)) * (1 - eio(pg(t, Q.orbit, Q.orbit + 1.5)));
  r = lp(r, 10.4, z); az = lp(az, 30, z); el = lp(el, 17, z); tg = [lp(tg[0], 0.6, z), lp(tg[1], 0.85, z), lp(tg[2], 0, z)];
  /* « Vous voyez maintenant ? » : orbite lente, seule */
  const o = eio(pg(t, Q.orbit, Q.orbit + 1.5));
  az += 30 * o; el = lp(el, 18, o);
  /* vue éclatée verticale (la caméra accompagne le redressement) */
  const b = eio(pg(t, Q.up, Q.up + 0.85));
  r = lp(r, 29, b); az = lp(az, 96, b); el = lp(el, 6, b); tg = [lp(tg[0], 0, b), lp(tg[1], 3.85, b), lp(tg[2], 0, b)];
  /* remontée */
  const c = eio(pg(t, Q.back, Q.endBack));
  r = lp(r, 13.6, c); az = lp(az, 62, c); el = lp(el, 19, c); tg = [lp(tg[0], 0.1, c), lp(tg[1], 0.55, c), lp(tg[2], 0, c)];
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
    scene.environmentIntensity = 0.7;
  }, [gl, scene]);
  return null;
};

/* ═════════════ matériaux : ardoise, acier brossé, bronze ; la pièce modifiée en or ═════════════ */
const useMats = () => useMemo(() => ({
  blue: new THREE.MeshPhysicalMaterial({color: '#1C3A72', roughness: 0.3, metalness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.12}),
  gray: new THREE.MeshPhysicalMaterial({color: '#A9A49B', roughness: 0.36, metalness: 0.4, clearcoat: 0.5}),
  dark: new THREE.MeshStandardMaterial({color: '#3B3934', roughness: 0.55, metalness: 0.3}),
  steel: new THREE.MeshStandardMaterial({color: '#DCDAD4', roughness: 0.18, metalness: 0.95}),
  bronze: new THREE.MeshStandardMaterial({color: '#B98A4A', roughness: 0.25, metalness: 0.9}),
  gold: new THREE.MeshStandardMaterial({color: '#F2B705', roughness: 0.22, metalness: 0.75, emissive: '#5A4200', emissiveIntensity: 0.35}),
  yellow: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.35, metalness: 0.1, clearcoat: 0.6}),
  rubber: new THREE.MeshStandardMaterial({color: '#1E1D1A', roughness: 0.8}),
  orange: new THREE.MeshPhysicalMaterial({color: '#FF7A1A', roughness: 0.4, clearcoat: 0.5}),
  white: new THREE.MeshStandardMaterial({color: '#F5F2EC', roughness: 0.5}),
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
  {id: 'moteur', l: 'Moteur électrique', at: Q.moteur, from: [-3, 0, 0], ex: -0.7, anchor: [-1.1, 1.2, 0], side: -1, render: (m) => <>
    <CylX r={0.48} l={1.5} p={[-1.1, 0.72, 0]} m={m.gray} />
    {Array.from({length: 11}, (_, i) => <CylX key={i} r={0.515} l={0.045} p={[-1.72 + i * 0.125, 0.72, 0]} m={m.gray} seg={36} />)}
    <CylX r={0.45} l={0.22} p={[-1.96, 0.72, 0]} m={m.dark} />
    {Array.from({length: 5}, (_, i) => <CylX key={`g${i}`} r={0.4 - i * 0.075} r2={0.41 - i * 0.075} l={0.025} p={[-2.08, 0.72, 0]} m={m.steel} seg={36} />)}
    <Box s={[0.4, 0.26, 0.36]} p={[-0.95, 1.3, 0]} m={m.gray} />
    <Box s={[0.3, 0.06, 0.3]} p={[-0.95, 1.46, 0]} m={m.dark} />
    <Box s={[0.32, 0.26, 0.95]} p={[-1.5, 0.31, 0]} m={m.gray} />
    <Box s={[0.32, 0.26, 0.95]} p={[-0.7, 0.31, 0]} m={m.gray} />
  </>},
  {id: 'palier', l: 'Palier', at: Q.palier, from: [0, 2.6, 0], ex: 0.3, anchor: [0.45, 1.0, 0], side: 1, render: (m) => <>
    <CylX r={0.27} l={0.72} p={[0.45, 0.72, 0]} m={m.blue} />
    <CylX r={0.31} l={0.08} p={[0.1, 0.72, 0]} m={m.blue} /><CylX r={0.31} l={0.08} p={[0.8, 0.72, 0]} m={m.blue} />
    <Box s={[0.34, 0.5, 0.62]} p={[0.45, 0.35, 0]} m={m.blue} />
  </>},
  {id: 'arbre', l: "Arbre d'entraînement", at: Q.arbre, from: [2.4, 0, 0], ex: 0.3, anchor: [0.95, 0.72, 0], side: 1, render: (m, t) => <group position={[0.55, 0.72, 0]} rotation={[spin(t), 0, 0]}>
    <CylX r={0.06} l={2.0} p={[0, 0, 0]} m={m.steel} seg={24} />
    <Box s={[0.5, 0.025, 0.03]} p={[-0.6, 0.06, 0]} m={m.dark} />
  </group>},
  {id: 'accouplement', l: 'Accouplement', at: Q.accouplement, from: [0, 2.4, 0], ex: -0.25, exz: 0.0, anchor: [-0.2, 0.95, 0], side: -1, render: (m, t) => <>
    <group position={[-0.2, 0.72, 0]} rotation={[spin(t), 0, 0]}>
      <CylX r={0.18} l={0.13} p={[-0.08, 0, 0]} m={m.steel} /><CylX r={0.18} l={0.13} p={[0.08, 0, 0]} m={m.steel} />
      <CylX r={0.15} l={0.04} p={[0, 0, 0]} m={m.rubber} />
      {Array.from({length: 4}, (_, i) => <Box key={i} s={[0.2, 0.03, 0.06]} p={[0, 0.17 * Math.cos(i * Math.PI / 2), 0.17 * Math.sin(i * Math.PI / 2)]} m={m.dark} />)}
    </group>
  </>},
  {id: 'garniture', l: 'Garniture mécanique', at: Q.garniture, from: [0, 2.2, 0], ex: 0.65, anchor: [0.92, 0.95, 0], side: 1, render: (m) => <>
    <mesh position={[0.9, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} material={m.steel} castShadow><torusGeometry args={[0.13, 0.045, 16, 40]} /></mesh>
    <mesh position={[0.97, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} material={m.dark} castShadow><torusGeometry args={[0.12, 0.035, 16, 40]} /></mesh>
  </>},
  {id: 'roue', l: 'Roue (turbine)', at: Q.roue, from: [2.6, 0, 0], ex: 1.0, anchor: [1.1, 1.15, 0], side: 1, render: (m, t) => <group position={[1.1, 0.72, 0]} rotation={[spin(t), 0, 0]}>
    <CylX r={0.43} l={0.05} p={[-0.06, 0, 0]} m={m.bronze} />
    <CylX r={0.11} l={0.2} p={[0.02, 0, 0]} m={m.bronze} />
    {Array.from({length: 7}, (_, i) => { const a = (i / 7) * Math.PI * 2; return <mesh key={i} position={[0.03, 0.25 * Math.cos(a), 0.25 * Math.sin(a)]} rotation={[a + 0.5, 0, 0]} material={m.bronze} castShadow><boxGeometry args={[0.12, 0.3, 0.035]} /></mesh>; })}
  </group>},
  {id: 'corps', l: 'Corps de pompe', at: Q.corps, from: [3.2, 0.4, 0], ex: 1.35, anchor: [1.3, 1.4, 0.3], side: 1, render: (m) => <>
    <CylX r={0.63} l={0.5} p={[1.28, 0.72, 0]} m={m.blue} />
    <mesh position={[1.3, 0.76, 0.02]} rotation={[0, Math.PI / 2, 0]} material={m.blue} castShadow receiveShadow><torusGeometry args={[0.56, 0.17, 24, 64]} /></mesh>
    <CylX r={0.66} l={0.06} p={[1.02, 0.72, 0]} m={m.blue} />
    <BoltsX x={1.0} y={0.72} z={0} R={0.6} n={10} m={m.steel} />
    <CylY r={0.17} l={0.85} p={[1.3, 1.55, 0.3]} m={m.blue} />
    <CylY r={0.29} l={0.07} p={[1.3, 1.99, 0.3]} m={m.blue} />
    <Box s={[0.5, 0.42, 0.72]} p={[1.28, 0.22, 0]} m={m.blue} />
  </>},
  {id: 'aspiration', l: "Tuyau d'aspiration", at: Q.aspiration, from: [2.6, 0, 0], ex: 1.6, anchor: [2.1, 0.98, 0], side: 1, render: (m) => <>
    <CylX r={0.21} l={1.5} p={[2.3, 0.72, 0]} m={m.gray} />
    <CylX r={0.33} l={0.07} p={[1.56, 0.72, 0]} m={m.gray} /><CylX r={0.33} l={0.07} p={[3.04, 0.72, 0]} m={m.gray} />
    <BoltsX x={1.56} y={0.72} z={0} R={0.27} m={m.steel} /><BoltsX x={3.04} y={0.72} z={0} R={0.27} m={m.steel} />
    <mesh position={[2.55, 0.72, 0]} rotation={[0, 0, Math.PI / 2]} material={m.dark}><torusGeometry args={[0.22, 0.02, 8, 30]} /></mesh>
  </>},
  /* la modification de l'équipement : garniture modifiée (dorée), posée à la place de celle d'origine */
  {id: 'garniture2', l: 'Garniture modifiée', at: Q.swapIn, from: [0, 2.2, 0], ex: 0.65, anchor: [0.92, 0.95, 0], side: 1, render: (m) => <>
    <mesh position={[0.9, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} material={m.gold} castShadow><torusGeometry args={[0.13, 0.05, 20, 48]} /></mesh>
    <mesh position={[0.975, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} material={m.gold} castShadow><torusGeometry args={[0.115, 0.035, 20, 48]} /></mesh>
  </>},
];
const PART_BY = Object.fromEntries(PARTS.map((p) => [p.id, p]));
export const ASSEMBLY = PARTS.filter((p) => p.id !== 'garniture2');

/** position d'un point local de la pompe dans le monde */
const toWorld = (t: number, p: V3, ex: number, exz = 0): V3 => {
  const k = rotK(t), e = expK(t), a = k * Math.PI / 2;
  const x = p[0] + e * ex - C[0], y = p[1] - C[1], z = p[2] + e * exz;
  const W: V3 = [lp(W0[0], W1[0], k), lp(W0[1], W1[1], k), 0];
  return [x * Math.cos(a) - y * Math.sin(a) + W[0], x * Math.sin(a) + y * Math.cos(a) + W[1], z + W[2]];
};

/** liseré d'or autour de la pièce modifiée (immobile : il apparaît en fondu, sans pulsation) */
const GoldRing: React.FC<{t: number}> = ({t}) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({color: YEL, transparent: true, opacity: 0, depthWrite: false}), []);
  const o = pg(t, Q.exp + 1.0, Q.exp + 1.4) * (1 - pg(t, Q.back - 0.3, Q.back));
  if (o <= 0) return null;
  mat.opacity = 0.9 * o;
  return <group position={[0.93, 0.72, 0]}><mesh material={mat} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.3, 0.018, 12, 80]} /></mesh></group>;
};

const Pump: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const k = rotK(t), e = expK(t);
  const W: V3 = [lp(W0[0], W1[0], k), lp(W0[1], W1[1], k), 0];
  return <group position={W} rotation={[0, 0, k * Math.PI / 2]}>
    <group position={[-C[0], -C[1], 0]}>
      {PARTS.map((p) => {
        if (t < p.at) return null;
        /* la garniture d'origine remonte et s'efface au moment de la modification */
        const out = p.id === 'garniture' ? eio(pg(t, Q.swapOut, Q.swapOut + 0.45)) : 0;
        if (out >= 1) return null;
        const q = eo(pg(t, p.at, p.at + FLY));
        const off: V3 = [p.from[0] * (1 - q) + e * p.ex, p.from[1] * (1 - q) + out * 2.2, p.from[2] * (1 - q) + e * (p.exz ?? 0)];
        const s = lp(0.85, 1, q) * (1 - 0.3 * out);
        return <group key={p.id} position={off} scale={s}>{p.render(m, t)}</group>;
      })}
      <group position={[e * 0.65, 0, 0]}><GoldRing t={t} /></group>
    </group>
  </group>;
};
/** socle (reste au sol) */
const Base: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const q = eo(pg(t, Q.base, Q.base + FLY));
  if (t < Q.base) return null;
  return <group position={[0, (1 - q) * 1.2, 0]}>
    <Box s={[4.4, 0.18, 1.25]} p={[0, 0.09, 0]} m={m.dark} />
    <Box s={[4.5, 0.05, 1.32]} p={[0, 0.2, 0]} m={m.gray} />
    {[-1.9, -0.7, 0.5, 1.7].map((x) => [-0.52, 0.52].map((z) => <CylY key={`${x}${z}`} r={0.05} l={0.1} p={[x, 0.26, z]} m={m.steel} seg={12} />))}
  </group>;
};
/** flux : entrée par l'aspiration, sortie par le refoulement ; le liquide se teinte à la contamination */
export const contamK = (t: number) => pg(t, Q.contam, Q.contam + 0.9);
const flowO = (t: number) => pg(t, Q.run + 0.2, Q.run + 0.6) * (1 - pg(t, Q.stop, Q.stop + 0.35));
const Flow: React.FC<{t: number}> = ({t}) => {
  const clean = useMemo(() => new THREE.MeshStandardMaterial({color: '#8CC4F0', emissive: '#3C86C8', emissiveIntensity: 0.45, roughness: 0.3}), []);
  const dirty = useMemo(() => new THREE.MeshStandardMaterial({color: '#7A4B24', emissive: '#2A1405', emissiveIntensity: 0.3, roughness: 0.5}), []);
  const o = flowO(t);
  if (o <= 0) return null;
  const c = contamK(t);
  const mix = clean.clone(); mix.color.lerp(dirty.color, c); mix.emissive.lerp(dirty.emissive, c); mix.emissiveIntensity = lp(0.45, 0.3, c);
  const arrows: React.ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    const ph = ((t - Q.run) * 0.8 + i / 5) % 1;
    const pIn = toWorld(t, [lp(4.4, 3.15, ph), 0.72, 0], PART_BY.aspiration.ex);
    arrows.push(<mesh key={`a${i}`} position={pIn} rotation={[0, 0, Math.PI / 2]} scale={o * Math.sin(ph * Math.PI)} material={clean}><coneGeometry args={[0.16, 0.36, 24]} /></mesh>);
    const pOut = toWorld(t, [1.3, lp(2.15, 3.3, ph), 0.3], PART_BY.corps.ex);
    arrows.push(<mesh key={`b${i}`} position={pOut} scale={o * Math.sin(ph * Math.PI)} material={mix}><coneGeometry args={[0.16, 0.36, 24]} /></mesh>);
    /* particules sombres dans le produit refoulé */
    if (c > 0.05) arrows.push(<mesh key={`p${i}`} position={toWorld(t, [1.3 + 0.12 * Math.sin(i * 2.1), lp(2.1, 3.4, (ph + 0.5) % 1), 0.3 + 0.12 * Math.cos(i * 1.7)], PART_BY.corps.ex)} scale={o * c} material={dirty}><sphereGeometry args={[0.05, 12, 8]} /></mesh>);
  }
  return <>{arrows}</>;
};

/* ═════════════ décor : sol de l'atelier (crème), marquage, cônes, mur ═════════════ */
const floorTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d')!;
  g.fillStyle = '#E6DECF'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2500; i++) { const v = 200 + Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 40); g.fillStyle = `rgba(${v + 18},${v + 10},${v - 6},0.3)`; g.fillRect((i * 97) % 1024, (i * 61) % 1024, 3, 3); }
  g.strokeStyle = 'rgba(160,140,112,0.38)'; g.lineWidth = 4; for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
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
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#EDE6DA'); gr.addColorStop(0.55, '#F3EEE6'); gr.addColorStop(0.56, '#DDD3C3'); gr.addColorStop(0.62, '#E4DBCD'); gr.addColorStop(0.63, '#E9E1D4'); gr.addColorStop(1, '#DFD6C7');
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
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF0DC', 2.5); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -7; c.right = 7; c.top = 9; c.bottom = -5; c.near = 0.5; c.far = 40; return l; }, []);
  key.position.set(5, 11, 7); key.target.position.set(0, 1, 0); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#FFF6EA', '#C9BBA3', 1.0]} /><directionalLight position={[-6, 5, -4]} intensity={0.55} color="#F4E9DA" /></>;
};

/* ═════════════ étiquettes 2D reliées aux pièces (pastilles du modèle, Jost) ═════════════ */
export const useProj = (t: number) => useMemo(() => {
  const {pos, tgt} = camAt(t);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
}, [t]);
export const partW = (t: number, id: string, d: V3 = [0, 0, 0]): V3 => { const p = PART_BY[id]; return toWorld(t, [p.anchor[0] + d[0], p.anchor[1] + d[1], p.anchor[2] + d[2]], p.ex, p.exz); };
export const Label: React.FC<{x: number; y: number; side: 1 | -1; o: number; c?: string; tc?: string; children: React.ReactNode; len?: number; fs?: number}> = ({x, y, side, o, c = NAVY, tc = '#fff', children, len = 120, fs = 30}) => {
  if (o <= 0) return null;
  const wd = String(children).length * fs * 0.58 + 44;
  const lx = side > 0 ? Math.max(80, Math.min(1000 - wd, x + len)) : Math.min(1000, Math.max(80 + wd, x - len));
  return <div style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={x} y1={y} x2={x + (lx - x) * o} y2={y - 40 * o} stroke={c} strokeWidth={3.5} />
      <circle cx={x} cy={y} r={8} fill="#fff" stroke={c} strokeWidth={3.5} />
    </svg>
    <div style={{position: 'absolute', top: y - 40 - 25, ...(side > 0 ? {left: lx} : {right: 1080 - lx}), transform: `scale(${0.85 + 0.15 * o})`, transformOrigin: side > 0 ? '0 50%' : '100% 50%', background: c, color: tc, fontFamily: FONT, fontWeight: 600, fontSize: fs, lineHeight: 1, padding: '9px 18px 10px', borderRadius: 12, whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(14,42,92,0.22)'}}>{children}</div>
  </div>;
};
/** repère de statut (SYMPTÔME / CAUSE PROFONDE) : capitales espacées sur fond plein */
export const Tag: React.FC<{x: number; y: number; o: number; c: string; tc?: string; children: React.ReactNode}> = ({x, y, o, c, tc = '#fff', children}) => o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translateY(${(1 - o) * 10}px)`, background: c, color: tc, fontFamily: FONT, fontWeight: 800, fontSize: 22, letterSpacing: '0.18em', padding: '7px 14px 8px', borderRadius: 6, whiteSpace: 'nowrap'}}>{children}</div>;

/* ═════════════ composition de la séquence ═════════════ */
export const PompeModif3D: React.FC<{ts: number}> = ({ts: t}) => {
  const proj = useProj(t);
  /* chaque étiquette apparaît avec sa pièce, puis s'efface quand la suivante arrive */
  const asm = ASSEMBLY.map((p, i) => { const nx = ASSEMBLY[i + 1]?.at ?? Q.push; return {p, o: pg(t, p.at + FLY * 0.6, p.at + FLY) * (1 - pg(t, Math.max(nx + 0.6, p.at + 0.9), Math.max(nx + 0.9, p.at + 1.2)))}; });
  const exo = pg(t, Q.exp + 1.0, Q.exp + 1.3) * (1 - pg(t, Q.back - 0.3, Q.back));
  const [gx, gy] = proj(partW(t, 'garniture2'));
  const [ox, oy] = proj(toWorld(t, [1.3, 2.9, 0.3], PART_BY.corps.ex));
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #EFE8DC 0%, #F3EEE6 55%, #E3DACB 100%)'}}>
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Setup /><CameraRig t={t} /><Lights /><Decor /><Base t={t} /><Pump t={t} /><Flow t={t} />
    </ThreeCanvas>
    {/* montage pièce par pièce */}
    {asm.map(({p, o}) => { const [x, y] = proj(partW(t, p.id)); return <Label key={p.id} x={x} y={y} side={p.side} o={o}>{p.l}</Label>; })}
    {/* la modification de l'équipement */}
    <Label x={gx} y={gy} side={1} o={pg(t, Q.swapIn + FLY + 0.15, Q.swapIn + FLY + 0.45) * (1 - pg(t, Q.orbit + 0.2, Q.orbit + 0.5))} c={YEL} tc={NAVY} len={110}>Garniture modifiée</Label>
    {/* le symptôme : contamination du produit */}
    <Label x={ox} y={oy} side={-1} o={pg(t, Q.contam + 0.5, Q.contam + 0.8) * (1 - pg(t, Q.stop + 0.1, Q.stop + 0.4))} c={RED} len={150}>Contamination du produit</Label>
    {(() => { const o = pg(t, Q.contam + 0.5, Q.contam + 0.8) * (1 - pg(t, Q.stop + 0.1, Q.stop + 0.4)); const lx = Math.max(90, ox - 150 - 420); return <Tag x={lx} y={oy - 40 - 25 - 52} o={o} c={RED}>SYMPTÔME</Tag>; })()}
    {/* vue éclatée : toutes les pièces */}
    {PARTS.filter((p) => p.id !== 'arbre' && p.id !== 'garniture').map((p, i) => { const [x, y] = proj(partW(t, p.id)); const side: 1 | -1 = i % 2 ? 1 : -1; return <Label key={`e${p.id}`} x={x} y={y} side={side} fs={26} len={100} o={pg(t, Q.exp + 1.0 + i * 0.12, Q.exp + 1.3 + i * 0.12) * (exo > 0 ? 1 : 0)} c={p.id === 'garniture2' ? YEL : NAVY} tc={p.id === 'garniture2' ? NAVY : '#fff'}>{p.l}</Label>; })}
    {/* la cause profonde : la pièce modifiée sans revue */}
    <Tag x={Math.min(1000 - 300, gx + 34)} y={gy - 20} o={pg(t, 31.5, 31.85) * (exo > 0 ? 1 : 0)} c={YEL} tc={NAVY}>CAUSE PROFONDE</Tag>
  </AbsoluteFill>;
};
