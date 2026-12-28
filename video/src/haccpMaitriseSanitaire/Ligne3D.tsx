/**
 * Séquence 3D de la capsule TikTok « Maîtrise sanitaire et méthode HACCP » (règle 8 de CLAUDE.md), construite sur le modèle
 * validé `src/testPompe3D/` (adaptée de `dangerRisqueMaterialise/Lame3D.tsx`) : une ligne de conditionnement se monte pièce
 * par pièce (bâti, rouleaux, bande, moteur, tunnel détecteur de métaux, éjecteur, bac de rejet, pupitre), les barquettes
 * avancent sur la bande ; l'une porte un fragment métallique : le tunnel (point critique) passe au rouge, l'éjecteur l'écarte
 * dans le bac, la ligne reste sûre. Vue éclatée verticale avec contrôle de chaque pièce, puis remontée et reprise de la ligne.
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
export const L4 = {
  start: 21.0, run0: 24.3, dang: 25.7, ccp: 26.07, safe: 27.34,
  up0: 28.65, exp0: 28.95, exp1: 29.8, chk0: 29.95, back0: 31.6, back1: 32.4, end: 36.3,
};
/* ═════════════ ligne : géométrie ═════════════ */
const BL = 3.1, BY = 0.92, TX = 0.15, EX = 0.92, V = 0.7, SP = BL / 5;
/** distance parcourue par la bande (rampes de 0,4 s) */
const seg = (t: number, a: number, b: number, R = 0.4) => {
  if (t <= a) return 0;
  const tau = Math.min(t, b) - a;
  let d = tau < R ? V * tau * tau / (2 * R) : V * (tau - R / 2);
  const dd = Math.min(t, b) - (b - R);
  if (dd > 0) d -= V * dd * dd / (2 * R);
  return d;
};
const beltS = (t: number) => seg(t, L4.run0, L4.up0) + seg(t, L4.back1 + 0.3, L4.end + 5);
export const EJECT = L4.dang + (EX - TX) / V;
const PHI = (() => { const v = (TX + BL / 2 - beltS(L4.dang)) % BL; return v < 0 ? v + BL : v; })();
const C0 = Math.floor((beltS(L4.dang) + PHI) / BL);
const raise = (t: number) => 0.2 * eio(pg(t, L4.up0, L4.exp0 + 0.2)) * (1 - eio(pg(t, L4.back0 + 0.4, L4.back1)));
const expK = (t: number) => eio(pg(t, L4.exp0, L4.exp1)) * (1 - eio(pg(t, L4.back0, L4.back0 + 0.8)));
const alarm = (t: number) => t > L4.dang - 0.25 && t < EJECT + 0.35;
/** sortie de l'éjecteur (0 → 1 → 0) */
const ejK = (t: number) => eo(pg(t, EJECT - 0.08, EJECT + 0.12)) * (1 - eio(pg(t, EJECT + 0.45, EJECT + 0.8)));

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k = (x: number, y: number) => eio(pg(t, x, y));
  let r = lp(11.8, 9.4, k(L4.start, 24.2)), az = lp(28, 40, k(L4.start, 24.4)), el = lp(24, 20, k(L4.start, 24.0));
  let tg: V3 = [0.05, lp(0.42, 0.5, k(L4.start, 24.2)), 0];
  const mix = (q: number[], kk: number) => { r = lp(r, q[0], kk); az = lp(az, q[1], kk); el = lp(el, q[2], kk); tg = [lp(tg[0], q[3], kk), lp(tg[1], q[4], kk), lp(tg[2], q[5], kk)]; };
  mix([7.0, 32, 18, 0.3, 0.6, 0.05], k(L4.dang - 1.0, L4.dang + 0.1));
  mix([7.2, 18, 26, 0.6, 0.55, 0.25], k(EJECT - 0.55, EJECT + 0.25));
  mix([9.0, 30, 20, 0.2, 0.55, 0.05], k(L4.safe - 0.2, L4.safe + 0.7));
  mix([13.6, 24, 9, 0, 1.7, 0.05], k(L4.up0, L4.exp0 + 0.6));
  az += 14 * pg(t, L4.exp0 + 0.6, L4.back0);
  mix([9.4, 36, 20, 0.05, 0.5, 0], k(L4.back0, L4.back1 + 0.6));
  az += 22 * pg(t, L4.back1 + 0.6, L4.end);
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
  warn: new THREE.MeshBasicMaterial({color: '#F28C28', transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide}),
  plastic: new THREE.MeshPhysicalMaterial({color: '#F7F7F4', roughness: 0.35, clearcoat: 0.6}),
  lidB: new THREE.MeshPhysicalMaterial({color: '#2D7DD2', roughness: 0.3, clearcoat: 0.7}),
  lidG: new THREE.MeshPhysicalMaterial({color: '#3FA34D', roughness: 0.3, clearcoat: 0.7}),
  lidO: new THREE.MeshPhysicalMaterial({color: '#F28C28', roughness: 0.3, clearcoat: 0.7}),
  inox: new THREE.MeshStandardMaterial({color: '#C9D0D8', roughness: 0.22, metalness: 0.9}),
  blue: new THREE.MeshPhysicalMaterial({color: '#1F5BD8', roughness: 0.3, metalness: 0.1, clearcoat: 0.8}),
  shard: new THREE.MeshBasicMaterial({color: '#FF2E2E'}),
  okGlow: new THREE.MeshBasicMaterial({color: '#2E9E46', transparent: true, opacity: 0.75, depthWrite: false}),
  ledG: new THREE.MeshBasicMaterial({color: '#3DDC63'}),
  ledR: new THREE.MeshBasicMaterial({color: '#FF2E2E'}),
  screen: new THREE.MeshBasicMaterial({color: '#7FE3A0'}),
  belt: new THREE.MeshStandardMaterial({map: beltTex(), roughness: 0.55}),
  guard: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.3, metalness: 0.2, clearcoat: 0.8, transparent: true, opacity: 0.9, side: THREE.DoubleSide}),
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


/** texture de la bande alimentaire (bleue, tasseaux clairs), décalée au rythme de la bande */
const beltTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d')!;
  g.fillStyle = '#3C8FD6'; g.fillRect(0, 0, 512, 64);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = 'rgba(255,255,255,0.32)'; g.fillRect(x, 0, 10, 64); g.fillStyle = 'rgba(10,40,90,0.18)'; g.fillRect(x + 10, 0, 4, 64); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(8, 1); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
}; })();

/* ═════════════ les pièces (x le long de la bande, sol à y = 0) ═════════════ */
type Part = {id: string; l: string; at: number; from: V3; ex: V3; anchor: V3; side: 1 | -1; render: (m: Mats, t: number) => React.ReactNode};
const PARTS: Part[] = [
  {id: 'bati', l: 'Bâti inox', at: 21.15, from: [0, 2.4, 0], ex: [0, 0, 0], anchor: [-1.35, 0.45, 0.3], side: -1, render: (m) => <>
    {[-1.35, 0, 1.35].map((x) => [-0.27, 0.27].map((z) => <Box key={`${x}${z}`} s={[0.07, 0.84, 0.07]} p={[x, 0.42, z]} m={m.inox} />))}
    {[-1.35, 0, 1.35].map((x) => <Box key={`c${x}`} s={[0.06, 0.06, 0.6]} p={[x, 0.24, 0]} m={m.inox} />)}
    {[-0.29, 0.29].map((z) => <Box key={`r${z}`} s={[3.3, 0.1, 0.05]} p={[0, 0.865, z]} m={m.inox} />)}
    {[-1.35, 0, 1.35].map((x) => [-0.27, 0.27].map((z) => <CylY key={`f${x}${z}`} r={0.05} l={0.03} p={[x, 0.015, z]} m={m.rubber} />))}
  </>},
  {id: 'rouleaux', l: 'Rouleaux', at: 21.5, from: [0, 2.2, 0], ex: [0, 0.5, 0], anchor: [-1.55, 0.885, 0.3], side: -1, render: (m) => <>
    {[-BL / 2, BL / 2].map((x) => <CylZ key={x} r={0.065} l={0.56} p={[x, 0.885, 0]} m={m.steel} />)}
    {[-BL / 2, BL / 2].map((x) => [-0.29, 0.29].map((z) => <CylZ key={`${x}${z}`} r={0.03} l={0.06} p={[x, 0.885, z * 1.12]} m={m.dark} seg={16} />))}
  </>},
  {id: 'bande', l: 'Bande alimentaire', at: 21.85, from: [-3.0, 0.4, 0], ex: [0, 1.1, 0], anchor: [-0.75, BY, 0.25], side: 1, render: (m) => <>
    <mesh position={[0, BY - 0.0125, 0]} material={m.belt} receiveShadow castShadow><boxGeometry args={[BL, 0.025, 0.5]} /></mesh>
    <Box s={[BL, 0.012, 0.48]} p={[0, 0.82, 0]} m={m.bodyDark} />
  </>},
  {id: 'moteur', l: 'Motoréducteur', at: 22.2, from: [2.6, 0.4, -0.6], ex: [0.35, 0.85, -0.3], anchor: [BL / 2, 0.885, -0.62], side: 1, render: (m) => <>
    <Box s={[0.22, 0.22, 0.13]} p={[BL / 2, 0.885, -0.36]} m={m.blue} />
    <CylZ r={0.105} l={0.26} p={[BL / 2, 0.885, -0.55]} m={m.motor} />
    {[-0.47, -0.52, -0.57, -0.62].map((z) => <mesh key={z} position={[BL / 2, 0.885, z]} material={m.dark}><torusGeometry args={[0.107, 0.01, 8, 28]} /></mesh>)}
  </>},
  {id: 'tunnel', l: 'Détecteur de métaux', at: 22.6, from: [0, 2.6, 0], ex: [0, 1.95, 0], anchor: [TX, 1.36, 0.43], side: 1, render: (m, t) => <>
    <Box s={[0.42, 0.14, 0.86]} p={[TX, 1.29, 0]} m={m.white} />
    {[-0.365, 0.365].map((z) => <Box key={z} s={[0.42, 0.6, 0.13]} p={[TX, 1.0, z]} m={m.white} />)}
    <Box s={[0.42, 0.06, 0.86]} p={[TX, 0.77, 0]} m={m.white} />
    {[-0.215, 0.215].map((x) => <Box key={x} s={[0.02, 0.32, 0.62]} p={[TX + x, 1.06, 0]} m={m.blue} />)}
    <Box s={[0.44, 0.05, 0.88]} p={[TX, 1.375, 0]} m={m.blue} />
    <CylY r={0.045} l={0.08} p={[TX, 1.44, -0.3]} m={alarm(t) ? m.ledR : m.ledG} />
  </>},
  {id: 'ejecteur', l: 'Éjecteur', at: 23.0, from: [0, 0.4, -2.4], ex: [0, 2.6, -0.15], anchor: [EX, 1.02, -0.68], side: -1, render: (m, t) => { const e = ejK(t); return <>
    <Box s={[0.12, 0.3, 0.06]} p={[EX, 0.94, -0.36]} m={m.inox} />
    <CylZ r={0.05} l={0.3} p={[EX, 1.02, -0.55]} m={m.inox} />
    <CylZ r={0.016} l={0.22 + 0.5 * e} p={[EX, 1.02, -0.4 + 0.25 * e]} m={m.steel} seg={12} />
    <Box s={[0.2, 0.11, 0.025]} p={[EX, 1.0, -0.29 + 0.5 * e]} m={m.yellow} />
  </>; }},
  {id: 'bac', l: 'Bac de rejet', at: 23.4, from: [0, 0.2, 2.6], ex: [0, 0.2, 0.6], anchor: [EX + 0.18, 0.62, 0.78], side: 1, render: (m) => <>
    <Box s={[0.36, 0.03, 0.3]} p={[EX, 0.36, 0.64]} m={m.red} />
    {[-0.165, 0.165].map((x) => <Box key={x} s={[0.03, 0.3, 0.3]} p={[EX + x, 0.5, 0.64]} m={m.red} />)}
    {[0.505, 0.775].map((z) => <Box key={z} s={[0.36, 0.3, 0.03]} p={[EX, 0.5, z]} m={m.red} />)}
    {[-0.14, 0.14].map((x) => [0.53, 0.75].map((z) => <Box key={`${x}${z}`} s={[0.03, 0.36, 0.03]} p={[EX + x, 0.18, z]} m={m.inox} />))}
    <Box s={[0.34, 0.02, 0.26]} p={[EX, 0.8, 0.4]} r={[-0.62, 0, 0]} m={m.inox} />
  </>},
  {id: 'pupitre', l: 'Pupitre de contrôle', at: 23.8, from: [-2.4, 0, -0.6], ex: [-0.45, 1.45, -0.2], anchor: [-0.85, 1.38, -0.58], side: -1, render: (m, t) => <>
    <CylY r={0.03} l={1.1} p={[-0.85, 0.55, -0.62]} m={m.inox} />
    <group position={[-0.85, 1.2, -0.6]} rotation={[-0.35, 0, 0]}>
      <Box s={[0.4, 0.3, 0.08]} p={[0, 0, 0]} m={m.white} />
      <Box s={[0.3, 0.17, 0.01]} p={[0, 0.03, 0.045]} m={alarm(t) ? m.ledR : m.screen} />
      <CylZ r={0.025} l={0.02} p={[0.13, -0.1, 0.045]} m={m.red} seg={16} />
    </group>
  </>},
];
const toWorld = (t: number, part: Part, p: V3): V3 => { const e = expK(t), R = raise(t); return [p[0] + e * part.ex[0], p[1] + e * part.ex[1] + R, p[2] + e * part.ex[2]]; };
const BELT = PARTS.find((p) => p.id === 'bande')!;

const Ligne: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const R = raise(t), e = expK(t);
  return <group position={[0, R, 0]}>
    {PARTS.map((p) => {
      if (t < p.at) return null;
      const q = pg(t, p.at, p.at + 0.6), b = back(q);
      const off: V3 = [p.from[0] * (1 - b) + e * p.ex[0], p.from[1] * (1 - b) + e * p.ex[1], p.from[2] * (1 - b) + e * p.ex[2]];
      return <group key={p.id} position={off} scale={lp(0.7, 1, eo(q))}>{p.render(m, t)}</group>;
    })}
  </group>;
};

/* ═════════════ barquettes sur la bande ═════════════ */
const LIDS = ['lidB', 'lidG', 'lidO', 'lidB', 'lidG'] as const;
/** état d'une barquette : position monde, échelle, contaminée ? */
const tub = (t: number, k: number) => {
  const s = beltS(t), u = s + PHI + k * SP;
  const cyc = Math.floor(u / BL);
  let x = -BL / 2 + (u % BL);
  const bad = k === 0 && cyc === C0;
  let y = BY + 0.055, z = 0, sc = Math.min(1, (x + BL / 2) / 0.14, (BL / 2 - x) / 0.14);
  if (bad && t >= EJECT) { const q = pg(t, EJECT, EJECT + 0.35), dq = pg(t, EJECT + 0.2, EJECT + 0.6); x = EX; z = 0.62 * eo(q); y = BY + 0.055 - 0.52 * dq * dq; sc = 1; }
  const drop = (a: number) => { const q = pg(t, a + k * 0.27, a + k * 0.27 + 0.5); y += (1 - back(q)) * 0.9; sc *= eo(q); };
  if (t < L4.up0) drop(L4.run0 - 0.6); else { sc *= 1 - eo(pg(t, L4.up0, L4.up0 + 0.3)); if (t > L4.back1) { sc = Math.min(1, (x + BL / 2) / 0.14, (BL / 2 - x) / 0.14); drop(L4.back1); } else sc = 0; }
  if (t < L4.run0 - 0.6) sc = 0;
  return {p: [x, y, z] as V3, sc: Math.max(0, sc), bad};
};
const Tubs: React.FC<{t: number; m: Mats}> = ({t, m}) => <>{[0, 1, 2, 3, 4].map((k) => {
  const {p, sc, bad} = tub(t, k);
  if (sc <= 0.01) return null;
  const mark = bad && t > L4.dang - 0.2;
  return <group key={k} position={[p[0], p[1] + raise(t), p[2]]} scale={sc}>
    <CylY r={0.085} l={0.09} p={[0, 0, 0]} m={m.plastic} />
    <CylY r={0.09} l={0.02} p={[0, 0.054, 0]} m={m[LIDS[k]]} />
    {mark && <mesh position={[0.02, 0.07, 0.02]} rotation={[0.6, 0.4, 0.2]} material={m.shard}><boxGeometry args={[0.05, 0.012, 0.02]} /></mesh>}
  </group>;
})}</>;

/* ═════════════ repères : tunnel en alarme (anneau rouge), sortie sûre (anneau vert) ═════════════ */
const Hotspots: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const out = 1 - pg(t, L4.up0 - 0.3, L4.up0);
  const kd = eo(pg(t, L4.dang - 0.2, L4.dang + 0.3)) * (1 - pg(t, EJECT + 0.4, EJECT + 0.8));
  const ks = eo(pg(t, L4.safe, L4.safe + 0.5)) * out;
  const pulse = 1 + 0.06 * Math.sin(t * 8);
  m.hot.opacity = 0.55 + 0.3 * Math.max(0, Math.sin(t * 8));
  const R = raise(t);
  return <>
    {kd > 0 && <mesh position={[TX - 0.24, 1.06 + R, 0]} rotation={[0, Math.PI / 2, 0]} scale={kd * pulse} material={m.hot}><torusGeometry args={[0.52, 0.022, 12, 64]} /></mesh>}
    {ks > 0 && <mesh position={[1.2, BY + 0.006 + R, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[ks, ks, 1]} material={m.okGlow}><ringGeometry args={[0.24, 0.3, 48]} /></mesh>}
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
const Decor: React.FC<{m: Mats}> = ({m}) => {
  const floor = useMemo(() => new THREE.MeshStandardMaterial({map: floorTex(), roughness: 0.85}), []);
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  const hz = useMemo(() => new THREE.MeshStandardMaterial({map: hazardTex(), roughness: 0.6}), []);
  const strip = (p: V3, w: number, l: number, rz: number, k: string) => <mesh key={k} position={p} rotation={[-Math.PI / 2, 0, rz]} material={hz} receiveShadow><planeGeometry args={[l, w]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {/* marquage jaune et noir autour de la ligne */}
    {strip([0, 0.006, -1.05], 0.1, 4.3, 0, 'h1')}{strip([0, 0.006, 1.12], 0.1, 4.3, 0, 'h2')}{strip([-2.15, 0.006, 0.03], 0.1, 2.2, Math.PI / 2, 'h3')}{strip([2.15, 0.006, 0.03], 0.1, 2.2, Math.PI / 2, 'h4')}
    {/* rayonnages au fond */}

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
  const tx = beltTex(); const off = (beltS(t) / BL) * tx.repeat.x; tx.offset.x = -(off - Math.floor(off));
  return <><Setup /><CameraRig t={t} /><Lights /><Decor m={m} /><Ligne t={t} m={m} /><Tubs t={t} m={m} /><Hotspots t={t} m={m} /></>;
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
  const wd = Math.max(children.length * 17 + 46 + (num ? 44 : 0), sub ? sub.length * 16 + 96 : 0);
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
const RD = '#C62828', GN = '#2E9E46';
/** la séquence 3D complète (canevas + étiquettes) */
export const Ligne3D: React.FC<{ts: number}> = ({ts: t}) => {
  const proj = useProj(t);
  const exo = pg(t, L4.exp0 + 0.7, L4.exp0 + 1.1) * (1 - pg(t, L4.back0 - 0.3, L4.back0));
  const out = 1 - pg(t, L4.up0 - 0.3, L4.up0);
  const W = (p: V3): [number, number] => proj([p[0], p[1] + raise(t), p[2]]);
  const bad = tub(t, 0);
  return <>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #CFE3F7 0%, #EEF3F8 55%, #C9CFD7 100%)'}} />
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Scene t={t} />
    </ThreeCanvas>
    {PARTS.map((p) => { const o = pg(t, p.at + 0.45, p.at + 0.7) * (1 - pg(t, p.at + 1.2, p.at + 1.45)); const [x, y] = proj(toWorld(t, p, p.anchor)); return <Label3 key={p.id} x={x} y={y} side={p.side} o={o}>{p.l}</Label3>; })}
    {(() => { const o = pg(t, L4.dang, L4.dang + 0.3) * (1 - pg(t, EJECT + 0.1, EJECT + 0.4)); const [x, y] = W([bad.p[0], bad.p[1] + 0.08, bad.p[2]]); return <Label3 x={x} y={y} side={-1} o={o} c={RD} len={120} sub="fragment métallique" so={pg(t, L4.dang + 0.35, L4.dang + 0.65)}>DANGER PHYSIQUE</Label3>; })()}
    {(() => { const o = pg(t, L4.ccp, L4.ccp + 0.3) * out; const [x, y] = W([TX, 1.38, 0.2]); return <Label3 x={x} y={y} side={1} o={o} c={GN} len={110} sub="détecteur de métaux" so={pg(t, L4.ccp + 0.3, L4.ccp + 0.6)}>POINT CRITIQUE (CCP)</Label3>; })()}
    {(() => { const o = pg(t, EJECT + 0.3, EJECT + 0.6) * out; const [x, y] = W([EX, 0.62, 0.82]); return <Label3 x={x} y={y} side={1} o={o} c={RD} len={100}>PRODUIT ÉCARTÉ</Label3>; })()}
    {(() => { const o = pg(t, L4.safe + 0.2, L4.safe + 0.5) * out; const [x, y] = W([1.2, BY + 0.02, 0.28]); return <Label3 x={x} y={y} side={-1} o={o} c={GN} len={120}>SÉCURITÉ DES ALIMENTS</Label3>; })()}
    {PARTS.map((p, i) => { const [x, y] = proj(toWorld(t, p, p.anchor)); const k = pg(t, L4.chk0 + i * 0.27, L4.chk0 + i * 0.27 + 0.25); return <Label3 key={`e${p.id}`} x={x} y={y} side={p.side} o={pg(t, L4.exp0 + 0.6 + i * 0.08, L4.exp0 + 0.9 + i * 0.08) * (exo > 0 ? 1 : 0) * (1 - pg(t, L4.back0 - 0.3, L4.back0))} len={110} c={k > 0.5 ? GN : undefined} num={k > 0.5 ? '✓' : undefined}>{p.l}</Label3>; })}
  </>;
};
export const LIGNE_PARTS = PARTS.map((p) => p.at);
void BELT;
