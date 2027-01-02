/**
 * Séquence « schéma » en volume de la capsule « Le permis de feu » (règle 8 de CLAUDE.md), construite sur le modèle
 * validé `src/testPompe3D/` (décor d'atelier, ombres douces, reflets métal, étiquettes reliées aux pièces), dans la
 * palette crème / bleu nuit / jaune de la capsule premium :
 *   1. le poste d'oxycoupage se monte pièce par pièce (chariot, bouteilles, chaîne, détendeurs, clapets anti-retour,
 *      flexibles, chalumeau) ;
 *   2. « Exemple » : plan large de la zone, la zone à risque se trace au sol autour du point de coupe ;
 *   3. les mesures du permis, au mot : les cartons sortent de la zone, une bâche ignifugée recouvre le bois,
 *      un extincteur se pose à portée, une personne de surveillance arrive ;
 *   4. « pendant » : le chalumeau s'allume, gerbe d'étincelles ; « après » : flamme coupée, la coupe reste chaude ;
 *   5. « délivré par une personne responsable » : le poste s'éclate à la verticale (format 9:16), puis se remonte ;
 *   6. « qui a vu les lieux » : la personne responsable fait le tour de la zone, caméra en orbite.
 * Les trois personnes (opérateur, surveillance, personne responsable) sont des prises de vue réelles détourées
 * (séquences WebP transparentes dans public/permis-feu-visite/persos/), plaquées dans la scène sur des plans verticaux
 * orientés vers la caméra, avec ombre au sol ; la flamme et les étincelles suivent la buse du vrai chalumeau.
 * Tous les temps sont en temps de la voix (`ts`). Situation d'exemple, aucune valeur chiffrée.
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

type V3 = [number, number, number];
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const bk = (x: number) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a: V3, b: V3, k: number): V3 => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const fr = (x: number) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
export const NAVY = '#0E2A5C', YEL = '#F2B705', RED = '#C8322B', GREY = '#6B7685';
export const FONT = "'Jost', 'Montserrat', 'Segoe UI', sans-serif";
const FOV = 32;

/* ═════════════ temps (voix) ═════════════ */
export const Q = {
  start: 17.55, end: 32.8,
  chariot: 17.6, o2: 17.82, ac: 18.04, chaine: 18.26, detendeurs: 18.48, clapets: 18.7, flexibles: 18.92, chalumeau: 19.14,
  wide: 19.2, ring: 19.82, retirer: 20.34, proteger: 21.1, ext: 23.42, watch: 25.42, fire: 26.32, off: 27.36,
  resp: 28.3, up: 28.35, exp: 28.85, back: 30.8, endBack: 31.5, walk: 31.0, orbitEnd: 33.2,
};
const FLY = 0.3;

/* ═════════════ implantation (mètres) ═════════════ */
const K: V3 = [-1.6, 0, -0.5];            // chariot porte-bouteilles
const OP: V3 = [0.42, 0, -0.32];          // opérateur, derrière la poutre, face à la caméra
const G: V3 = [0.75, 0, 0.1];             // centre de la zone à risque (aplomb du point de coupe)
const RING = 2.2;
const PAL: V3 = [-0.45, 0, -1.4];         // palette de bois (protégée par la bâche)
const CAR0: V3 = [2.1, 0, -0.35], CAR1: V3 = [5.2, 0, -2.4]; // cartons, sortis de la zone
const EXT: V3 = [1.54, 0, -0.66];         // extincteur à portée, entre le point de coupe et la personne de surveillance
const WAT: V3 = [1.85, 0, -1.3];          // personne de surveillance, en retrait à droite du point de coupe
const EL = {c: [0.35, 0, 0.05] as V3, rx: 2.9, rz: 2.2, a0: 2.75, a1: 2.0}; // tour des lieux (ellipse), de a0 vers a1
const elP = (a: number): V3 => [EL.c[0] + EL.rx * Math.cos(a), 0, EL.c[2] + EL.rz * Math.sin(a)];
const DIR = new THREE.Vector3(0.05, -1, 0.08).normalize(); // buse tournée vers le bas, sur l'aile de la poutre

/* ═════════════ personnes réelles détourées ═════════════ */
const YAW = (25 * Math.PI) / 180;         // plans tournés vers la caméra (azimut moyen de la séquence)
const UX: V3 = [Math.cos(YAW), 0, -Math.sin(YAW)];
const NZ: V3 = [Math.sin(YAW), 0, Math.cos(YAW)];
type Spr = {dir: string; W: number; H: number; ax: number; ay: number; k: number};
const SP = {
  op: {dir: 'operateur', W: 340, H: 560, ax: 170, ay: 540, k: 1.75 / 480},
  wa: {dir: 'surveillant', W: 260, H: 520, ax: 130, ay: 500, k: 1.78 / 460},
  ra: {dir: 'resp-a', W: 380, H: 840, ax: 190, ay: 810, k: 1.68 / 760},
  rb: {dir: 'resp-b', W: 380, H: 840, ax: 190, ay: 810, k: 1.68 / 760},
};
/** point du plan (pixels de l'image détourée) → monde */
const onPlane = (foot: V3, sp: Spr, px: number, py: number, fwd = 0): V3 => {
  const u = (px - sp.ax) * sp.k, v = (sp.ay - py) * sp.k;
  return [foot[0] + UX[0] * u + NZ[0] * fwd, foot[1] + v, foot[2] + UX[2] * u + NZ[2] * fwd];
};
/* opérateur : premier passage complet, puis aller-retour sur les images 80 → 120 (mains stables sur le chalumeau) */
const opIdx = (t: number) => {
  const e = Math.max(0, (t - Q.chalumeau) * 24);
  if (e < 120) return Math.floor(e);
  const c = Math.floor(e - 120) % 80;
  return c < 40 ? 120 - c : 80 + (c - 40);
};
const TIPK: [number, number, number][] = [[0, 305, 335], [15, 326, 313], [30, 317, 314], [60, 289, 375], [80, 289, 385], [100, 301, 390], [120, 286, 378]];
const tipPx = (i: number): [number, number] => {
  for (let j = 1; j < TIPK.length; j++) if (i <= TIPK[j][0]) { const [a, ax, ay] = TIPK[j - 1], [b, bx, by] = TIPK[j]; const k = (i - a) / (b - a); return [lp(ax, bx, k), lp(ay, by, k)]; }
  return [TIPK[TIPK.length - 1][1], TIPK[TIPK.length - 1][2]];
};
/** buse du vrai chalumeau : point de l'image détourée, ramené le long du rayon de la caméra jusqu'à l'aplomb de la poutre
 *  (la flamme reste collée à la buse à l'écran et lèche l'aile de la poutre) */
const ZB = -0.03;
const tipW = (t: number): V3 => {
  const [x, y] = tipPx(opIdx(t)); const T = onPlane(OP, SP.op, x, y); const C = camAt(t).pos;
  const k = (C[2] - ZB) / (C[2] - T[2]);
  return [C[0] + k * (T[0] - C[0]), C[1] + k * (T[1] - C[1]), ZB];
};
/* personne responsable : elle arrive en marchant pendant la vue éclatée (images 0 → 39 ; dans ce clip le bas de l'image
   coupe ses chaussures, ses pieds restent donc sous le bandeau du bas), puis s'arrête près du tracé de visite et écrit
   sur son porte-bloc (aller-retour 0 → 13), chaussures entières, pendant que le tracé se dessine */
const WALK = 40 / 24;
const W1 = Q.resp;
const R_FROM: V3 = [-1.9, 0, 0.6], R_AT: V3 = [-0.8, 0, 1.7];
const raIdx = (t: number) => Math.min(39, Math.max(0, Math.floor((t - W1) * 24)));
const rbIdx = (t: number) => { const c = Math.max(0, Math.floor((t - W1 - WALK) * 24)) % 26; return c < 13 ? c : 26 - c; };
const respFoot = (t: number): V3 => mix(R_FROM, R_AT, pg(t, W1, W1 + WALK));

/* ═════════════ caméra (un seul mouvement principal à la fois) ═════════════ */
export const camAt = (t: number): {pos: V3; tgt: V3} => {
  /* montage : le poste et l'opérateur */
  let r = 9.0, az = 16, el = 13;
  let tg: V3 = [-1.1, 0.85, -0.35];
  /* « Exemple » : plan large de la zone */
  const a = eio(pg(t, Q.wide, Q.wide + 0.9));
  r = lp(r, 16, a); az = lp(az, 18, a); el = lp(el, 27, a); tg = mix(tg, [0.3, 0.45, -0.05], a);
  az += 7 * eio(pg(t, Q.wide + 0.9, Q.fire - 0.2)); // dérive lente pendant les mesures
  /* « pendant » : approche de la découpe */
  const b = eio(pg(t, Q.fire - 0.25, Q.fire + 0.55));
  r = lp(r, 10.8, b); az = lp(az, 26, b); el = lp(el, 18, b); tg = mix(tg, [1.45, 0.85, -0.15], b);
  /* vue éclatée verticale du poste */
  const c = eio(pg(t, Q.up, Q.up + 0.8));
  r = lp(r, 13.6, c); az = lp(az, 36, c); el = lp(el, 13, c); tg = mix(tg, [-1.6, 1.8, -0.5], c);
  /* remontée, puis orbite pendant le tour des lieux */
  const d = eio(pg(t, Q.back, Q.endBack));
  r = lp(r, 16, d); az = lp(az, 10, d); el = lp(el, 26, d); tg = mix(tg, [0.3, 0.45, 0.15], d);
  az -= 30 * eio(pg(t, Q.endBack, Q.orbitEnd)); // l'orbite accompagne la personne responsable sur le tracé de visite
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

const useMats = () => useMemo(() => ({
  navy: new THREE.MeshPhysicalMaterial({color: '#1C3A72', roughness: 0.32, metalness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15}),
  suit: new THREE.MeshStandardMaterial({color: '#22386A', roughness: 0.75}),
  grey: new THREE.MeshStandardMaterial({color: '#5E6B7D', roughness: 0.7}),
  dark: new THREE.MeshStandardMaterial({color: '#2E2D2A', roughness: 0.55, metalness: 0.3}),
  steel: new THREE.MeshStandardMaterial({color: '#DCDAD4', roughness: 0.2, metalness: 0.95}),
  iron: new THREE.MeshStandardMaterial({color: '#8C8F94', roughness: 0.42, metalness: 0.85}),
  bac: new THREE.MeshStandardMaterial({color: '#6F757C', roughness: 0.62, metalness: 0.55}),
  bronze: new THREE.MeshStandardMaterial({color: '#C2954F', roughness: 0.25, metalness: 0.9}),
  rubber: new THREE.MeshStandardMaterial({color: '#1E1D1A', roughness: 0.85}),
  o2body: new THREE.MeshPhysicalMaterial({color: '#3A3F46', roughness: 0.35, metalness: 0.2, clearcoat: 0.7}),
  o2top: new THREE.MeshPhysicalMaterial({color: '#F4F3EF', roughness: 0.3, clearcoat: 0.7}),
  acbody: new THREE.MeshPhysicalMaterial({color: '#6B2A24', roughness: 0.35, metalness: 0.15, clearcoat: 0.7}),
  actop: new THREE.MeshPhysicalMaterial({color: '#7E3028', roughness: 0.3, clearcoat: 0.7}),
  red: new THREE.MeshPhysicalMaterial({color: '#C8322B', roughness: 0.3, clearcoat: 0.8}),
  white: new THREE.MeshStandardMaterial({color: '#F5F2EC', roughness: 0.5}),
  yellow: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.35, clearcoat: 0.6}),
  orange: new THREE.MeshPhysicalMaterial({color: '#FF7A1A', roughness: 0.45, clearcoat: 0.4}),
  skin: new THREE.MeshStandardMaterial({color: '#7A4E33', roughness: 0.6}),
  glass: new THREE.MeshStandardMaterial({color: '#15191F', roughness: 0.1, metalness: 0.6}),
  wood: new THREE.MeshStandardMaterial({color: '#C99B62', roughness: 0.8}),
  wood2: new THREE.MeshStandardMaterial({color: '#B5844B', roughness: 0.8}),
  carton: new THREE.MeshStandardMaterial({color: '#C49A6C', roughness: 0.9}),
  tape: new THREE.MeshStandardMaterial({color: '#D9B98E', roughness: 0.6}),
  blanket: new THREE.MeshStandardMaterial({color: '#BFC3C6', roughness: 0.45, metalness: 0.55}),
}), []);
type Mats = ReturnType<typeof useMats>;

const CylX: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 32}) => <mesh position={p} rotation={[0, 0, Math.PI / 2]} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const CylY: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 32}) => <mesh position={p} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const CylZ: React.FC<{r: number; l: number; p: V3; m: THREE.Material; seg?: number}> = ({r, l, p, m, seg = 32}) => <mesh position={p} rotation={[Math.PI / 2, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r, l, seg]} /></mesh>;
const Box: React.FC<{s: V3; p: V3; m: THREE.Material; r?: V3}> = ({s, p, m, r}) => <mesh position={p} rotation={r} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;

/* ═════════════ le poste d'oxycoupage (repère du chariot, pièces montées puis éclatées) ═════════════ */
const Bottle: React.FC<{x: number; body: THREE.Material; top: THREE.Material; m: Mats}> = ({x, body, top, m}) => <>
  <CylY r={0.13} l={1.18} p={[x, 0.66, 0]} m={body} seg={44} />
  <mesh position={[x, 1.25, 0]} scale={[1, 0.75, 1]} material={top} castShadow><sphereGeometry args={[0.13, 44, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  <CylY r={0.04} l={0.12} p={[x, 1.37, 0]} m={m.steel} />
  <CylY r={0.033} l={0.08} p={[x, 1.46, 0]} m={m.bronze} />
  <CylY r={0.055} l={0.02} p={[x, 1.51, 0]} m={m.dark} />
</>;
const Gauge: React.FC<{p: V3; m: Mats; k: number}> = ({p, m, k}) => <group position={p}>
  <CylZ r={0.058} l={0.03} p={[0, 0, 0]} m={m.steel} />
  <CylZ r={0.049} l={0.006} p={[0, 0, 0.016]} m={m.white} />
  <mesh position={[0, 0, 0.021]} rotation={[0, 0, 1.9 - k * 2.6]} material={m.red}><boxGeometry args={[0.005, 0.038, 0.003]} /></mesh>
</group>;
type Part = {id: string; l: string; at: number; from: V3; ex: number; exx?: number; anchor: V3; side: 1 | -1; render: (m: Mats, t: number) => React.ReactNode};
const gk = (t: number) => eio(pg(t, Q.fire - 0.3, Q.fire + 0.2)) * (1 - eio(pg(t, Q.off, Q.off + 0.5)));
const KIT: Part[] = [
  {id: 'chariot', l: 'Chariot porte-bouteilles', at: Q.chariot, from: [-2.4, 0, 0], ex: 0, anchor: [0.33, 0.42, -0.2], side: -1, render: (m) => <>
    <Box s={[0.74, 0.04, 0.44]} p={[0, 0.05, -0.02]} m={m.dark} />
    {[-0.4, 0.4].map((x) => <React.Fragment key={x}><CylX r={0.125} l={0.06} p={[x, 0.125, -0.22]} m={m.rubber} /><CylX r={0.05} l={0.07} p={[x, 0.125, -0.22]} m={m.steel} /></React.Fragment>)}
    <CylX r={0.016} l={0.86} p={[0, 0.125, -0.22]} m={m.steel} />
    {[-0.34, 0.34].map((x) => <CylY key={x} r={0.02} l={1.36} p={[x, 0.73, -0.2]} m={m.navy} />)}
    <CylX r={0.022} l={0.72} p={[0, 1.41, -0.2]} m={m.navy} />
    <CylX r={0.015} l={0.68} p={[0, 0.58, -0.2]} m={m.navy} /><CylX r={0.015} l={0.68} p={[0, 1.08, -0.2]} m={m.navy} />
  </>},
  {id: 'o2', l: "Bouteille d'oxygène", at: Q.o2, from: [0, 2.6, 0], ex: 0.35, exx: -0.1, anchor: [-0.16, 0.95, 0.13], side: -1, render: (m) => <Bottle x={-0.16} body={m.o2body} top={m.o2top} m={m} />},
  {id: 'ac', l: "Bouteille d'acétylène", at: Q.ac, from: [0, 2.6, 0], ex: 0.35, exx: 0.1, anchor: [0.16, 0.55, 0.13], side: 1, render: (m) => <Bottle x={0.16} body={m.acbody} top={m.actop} m={m} />},
  {id: 'chaine', l: 'Chaîne de maintien', at: Q.chaine, from: [0, 1.2, 0], ex: 1.15, anchor: [0.36, 1.05, 0.02], side: 1, render: (m) => <>
    {Array.from({length: 34}, (_, i) => { const a = (i / 34) * Math.PI * 2; const x = 0.37 * Math.cos(a), z = -0.02 + 0.2 * Math.sin(a); const tan = Math.atan2(0.2 * Math.cos(a), -0.37 * Math.sin(a)); return <mesh key={i} position={[x, 1.05, z]} rotation={[i % 2 ? Math.PI / 2 : 0, tan, 0]} material={m.steel} castShadow><torusGeometry args={[0.024, 0.006, 6, 14]} /></mesh>; })}
  </>},
  {id: 'detendeurs', l: 'Détendeurs', at: Q.detendeurs, from: [0, 1.5, 0], ex: 1.95, anchor: [-0.23, 1.63, 0.1], side: -1, render: (m, t) => <>
    {[-0.16, 0.16].map((x) => <React.Fragment key={x}>
      <CylZ r={0.042} l={0.15} p={[x, 1.57, 0.06]} m={m.bronze} />
      <CylZ r={0.022} l={0.06} p={[x, 1.57, 0.16]} m={m.dark} />
      <Gauge p={[x - 0.07, 1.64, 0.08]} m={m} k={gk(t)} /><Gauge p={[x + 0.07, 1.64, 0.08]} m={m} k={gk(t) * 0.8} />
    </React.Fragment>)}
  </>},
  {id: 'clapets', l: 'Clapets anti-retour', at: Q.clapets, from: [0, 1.5, 0], ex: 1.55, anchor: [0.17, 1.46, 0.15], side: 1, render: (m) => <>
    {[-0.16, 0.16].map((x) => <React.Fragment key={x}>
      <CylY r={0.027} l={0.1} p={[x, 1.47, 0.13]} m={m.bronze} />
      <CylY r={0.031} l={0.02} p={[x, 1.5, 0.13]} m={m.dark} />
    </React.Fragment>)}
  </>},
];
const KIT_BY = Object.fromEntries(KIT.map((p) => [p.id, p]));
const expK = (t: number) => eio(pg(t, Q.exp, Q.exp + 0.8)) * (1 - eio(pg(t, Q.back, Q.back + 0.6)));
/** point local du chariot → monde, avec le décalage de la vue éclatée */
/** petites pièces agrandies dans la vue éclatée, autour de leur centre */
const ZOOM: Record<string, V3> = {detendeurs: [0, 1.6, 0.08], clapets: [0, 1.47, 0.13], chaine: [0, 1.05, -0.02]};
const zk = (t: number, id: string) => (ZOOM[id] ? lp(1, 1.6, expK(t)) : 1);
const kitW = (t: number, id: string, d: V3 = [0, 0, 0]): V3 => {
  const p = KIT_BY[id]; const e = expK(t); const s = zk(t, id); const c = ZOOM[id] ?? [0, 0, 0];
  const a: V3 = ZOOM[id] ? [c[0] + (p.anchor[0] - c[0]) * s, c[1] + (p.anchor[1] - c[1]) * s, c[2] + (p.anchor[2] - c[2]) * s] : p.anchor;
  return [K[0] + a[0] + d[0] + e * (p.exx ?? 0), K[1] + a[1] + d[1] + e * p.ex, K[2] + a[2] + d[2]];
};
const Kit: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const e = expK(t);
  return <group position={K}>
    {KIT.map((p) => {
      if (t < p.at) return null;
      const q = eo(pg(t, p.at, p.at + FLY));
      const off: V3 = [p.from[0] * (1 - q) + e * (p.exx ?? 0), p.from[1] * (1 - q) + e * p.ex, p.from[2] * (1 - q)];
      const c = ZOOM[p.id], z = zk(t, p.id);
      return <group key={p.id} position={off} scale={lp(0.85, 1, q)}>{c ? <group position={c} scale={z}><group position={[-c[0], -c[1], -c[2]]}>{p.render(m, t)}</group></group> : p.render(m, t)}</group>;
    })}
  </group>;
};

/* ═════════════ flexibles (oxygène bleu, acétylène rouge) et chalumeau ═════════════ */
/** les flexibles rejoignent ceux que tient l'opérateur (ils pendent à gauche de ses jambes) */
const HOSE_END = onPlane(OP, SP.op, 118, 455, 0.03);
const hoseCurve = (dx: number, dj: number) => new THREE.CatmullRomCurve3([
  [K[0] + dx, 1.42, K[2] + 0.13], [K[0] + dx, 0.9, K[2] + 0.32], [-1.15 + dj, 0.03, 0.1], [-0.55, 0.03, -0.1 + dj],
  [HOSE_END[0] - 0.4, 0.03, HOSE_END[2] + 0.06 + dj * 0.5], [HOSE_END[0] - 0.08 + dj, 0.1, HOSE_END[2] + 0.02], [HOSE_END[0] + dj * 0.6, HOSE_END[1], HOSE_END[2]],
].map((p) => new THREE.Vector3(...(p as V3))), false, 'catmullrom', 0.4);
const Hoses: React.FC<{t: number}> = ({t}) => {
  const geo = useMemo(() => [new THREE.TubeGeometry(hoseCurve(-0.16, -0.035), 160, 0.018, 10), new THREE.TubeGeometry(hoseCurve(0.16, 0.035), 160, 0.018, 10)], []);
  const mat = useMemo(() => [new THREE.MeshStandardMaterial({color: '#2F63C4', roughness: 0.55, transparent: true}), new THREE.MeshStandardMaterial({color: '#C8322B', roughness: 0.55, transparent: true})], []);
  if (t < Q.flexibles) return null;
  const q = eo(pg(t, Q.flexibles, Q.flexibles + FLY));
  const o = 1 - 0.85 * expK(t);
  mat.forEach((mm) => { mm.opacity = o; mm.depthWrite = o > 0.99; });
  return <group position={[0, (1 - q) * 1.0, 0]}>{geo.map((g, i) => <mesh key={i} geometry={g} material={mat[i]} castShadow />)}</group>;
};

/* ═════════════ mise en marche : flamme, étincelles, coupe chaude, fumée ═════════════ */
const fireO = (t: number) => pg(t, Q.fire, Q.fire + 0.12) * (1 - pg(t, Q.off, Q.off + 0.12));
const Flame: React.FC<{t: number}> = ({t}) => {
  const mats = useMemo(() => ({
    core: new THREE.MeshBasicMaterial({color: '#E8F6FF', toneMapped: false}),
    blue: new THREE.MeshBasicMaterial({color: '#5FA8FF', transparent: true, opacity: 0.7, toneMapped: false, depthWrite: false}),
    hot: new THREE.MeshBasicMaterial({color: '#FFC46B', toneMapped: false}),
  }), []);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), DIR), []);
  const o = fireO(t);
  if (o <= 0) return null;
  const f = 1 + 0.09 * Math.sin(t * 61) + 0.05 * Math.sin(t * 37);
  const TIP = tipW(t);
  const at = (d: number): V3 => [TIP[0] + DIR.x * d, TIP[1] + DIR.y * d, TIP[2] + DIR.z * d];
  return <>
    <mesh position={at(0.03)} quaternion={quat} scale={[o, o * f, o]} material={mats.core}><coneGeometry args={[0.013, 0.08, 16]} /></mesh>
    <mesh position={at(0.1)} quaternion={quat} scale={[o, o * f, o]} material={mats.blue}><coneGeometry args={[0.036, 0.22, 16]} /></mesh>
    <mesh position={at(0.06)} scale={o * f} material={mats.hot}><sphereGeometry args={[0.026, 14, 10]} /></mesh>
    <pointLight position={at(0.06)} color="#FF9A3C" intensity={3.2 * o * f} distance={4} decay={2} />
  </>;
};
const SPARKS = Array.from({length: 80}, (_, i) => {
  const v = new THREE.Vector3((fr(i * 78.233) - 0.5) * 1.8, -0.15 + (fr(i * 37.719) - 0.5) * 1.0, 1).normalize().multiplyScalar(1.5 + 1.3 * fr(i * 12.9898));
  return {v, ph: fr(i * 4.581)};
});
const Sparks: React.FC<{t: number}> = ({t}) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({color: '#FFB648', toneMapped: false}), []);
  if (t < Q.fire || t > Q.off + 0.8) return null;
  const L = 0.55, g = 7;
  const up = new THREE.Vector3(0, 1, 0);
  return <>{SPARKS.map(({v, ph}, i) => {
    const age = (((t - Q.fire) + ph * L) % L + L) % L;
    const born = t - age;
    if (born < Q.fire || born > Q.off) return null;
    const TIP = tipW(born);
    const y = Math.max(0.012, TIP[1] + v.y * age - 0.5 * g * age * age);
    const p: V3 = [TIP[0] + v.x * age, y, TIP[2] + v.z * age];
    const vel = new THREE.Vector3(v.x, y <= 0.013 ? 0 : v.y - g * age, v.z);
    const sp = vel.length();
    const qt = new THREE.Quaternion().setFromUnitVectors(up, vel.clone().normalize());
    return <mesh key={i} position={p} quaternion={qt} scale={[1, 1 + sp * 0.9, 1].map((s) => s * (1 - age / L)) as V3} material={mat}><boxGeometry args={[0.012, 0.03, 0.012]} /></mesh>;
  })}</>;
};
const Kerf: React.FC<{t: number}> = ({t}) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({color: '#FF8A2A', transparent: true, toneMapped: false}), []);
  const smoke = useMemo(() => new THREE.MeshStandardMaterial({color: '#C9C4BA', transparent: true, roughness: 1, depthWrite: false}), []);
  const o = pg(t, Q.fire + 0.2, Q.fire + 0.5) * (1 - pg(t, Q.off + 0.2, Q.off + 1.6));
  const s = pg(t, Q.off, Q.off + 0.3) * (1 - pg(t, Q.off + 1.0, Q.off + 1.8));
  if (o <= 0 && s <= 0) return null;
  mat.opacity = o; smoke.opacity = 0.28 * s;
  const TIP = tipW(Math.min(t, Q.off));
  return <>
    {o > 0 && <mesh position={[TIP[0] + 0.01, 0.772, ZB]} material={mat}><boxGeometry args={[0.03, 0.008, 0.1]} /></mesh>}
    {s > 0 && Array.from({length: 6}, (_, i) => { const k = ((t - Q.off) * 0.6 + i / 6) % 1; return <mesh key={i} position={[TIP[0] + 0.05 * Math.sin(i * 2.3 + t), 0.79 + k * 0.45, ZB + 0.04 * Math.cos(i * 1.7)]} scale={0.03 + k * 0.06} material={smoke}><sphereGeometry args={[1, 12, 8]} /></mesh>; })}
  </>;
};

/* ═════════════ personnes réelles détourées (opérateur, surveillance, personne responsable) ═════════════ */
/** image détourée courante : chargée à chaque image du rendu (delayRender), puis la scène est redessinée */
const useCutout = (dir: string, idx: number) => {
  const {advance} = useThree();
  const mat = useMemo(() => new THREE.MeshBasicMaterial({transparent: true, alphaTest: 0.04, toneMapped: false, side: THREE.DoubleSide}), []);
  const depth = useMemo(() => new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, alphaTest: 0.5, side: THREE.DoubleSide}), []);
  const src = staticFile(`permis-feu-visite/persos/${dir}/f${String(idx).padStart(3, '0')}.webp`);
  useLayoutEffect(() => {
    const h = delayRender(`personne détourée ${dir} ${idx}`);
    let open = true;
    const done = () => { if (open) { open = false; continueRender(h); } };
    const img = new Image();
    img.onload = () => {
      if (!open) return;
      const tx = new THREE.Texture(img); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; tx.needsUpdate = true;
      const old = mat.map; mat.map = tx; depth.map = tx; mat.needsUpdate = true; depth.needsUpdate = true; old?.dispose();
      advance(performance.now());
      done();
    };
    img.onerror = done;
    img.src = src;
    return done;
  }, [src, dir, idx, mat, depth, advance]);
  return {mat, depth};
};
const blobTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(60,45,30,0.55)'); gr.addColorStop(0.55, 'rgba(60,45,30,0.25)'); gr.addColorStop(1, 'rgba(60,45,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); tx = new THREE.CanvasTexture(c); return tx;
}; })();
const Cutout: React.FC<{sp: Spr; idx: number; foot: V3; o: number; sy?: number}> = ({sp, idx, foot, o, sy = 1}) => {
  const {mat, depth} = useCutout(sp.dir, idx);
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(sp.W * sp.k, sp.H * sp.k); g.translate((sp.W / 2 - sp.ax) * sp.k, (sp.ay - sp.H / 2) * sp.k, 0); return g; }, [sp]);
  const blob = useMemo(() => new THREE.MeshBasicMaterial({map: blobTex(), transparent: true, depthWrite: false, toneMapped: false}), []);
  mat.opacity = o; blob.opacity = o;
  return <group position={foot} rotation={[0, YAW, 0]}>
    <mesh geometry={geo} material={mat} customDepthMaterial={depth} castShadow scale={[1, sy, 1]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0.02]} material={blob} scale={[0.95, 0.45, 1]}><planeGeometry args={[1, 1]} /></mesh>
  </group>;
};
const People: React.FC<{t: number}> = ({t}) => {
  const op = pg(t, Q.chalumeau, Q.chalumeau + 0.3);
  const w = pg(t, Q.watch, Q.watch + 0.35);
  const r = pg(t, Q.resp, Q.resp + 0.35);
  /* fondu court entre la marche et l'arrêt (porte-bloc) */
  const X = 0.1;
  const st = pg(t, W1 + WALK - X, W1 + WALK + X);
  const foot = respFoot(t);
  return <>
    {op > 0 && <Cutout sp={SP.op} idx={opIdx(t)} foot={OP} o={op} />}
    {w > 0 && <Cutout sp={SP.wa} idx={0} foot={WAT} o={w} sy={1 + 0.004 * Math.sin(t * 2.2)} />}
    {r > 0 && st < 1 && <Cutout sp={SP.ra} idx={raIdx(t)} foot={foot} o={r * (1 - st)} />}
    {r > 0 && st > 0 && <Cutout sp={SP.rb} idx={rbIdx(t)} foot={foot} o={r * st} />}
  </>;
};

/* ═════════════ la zone : poutre, palette protégée, cartons retirés, extincteur, zone à risque ═════════════ */
const Zone: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial({color: RED, transparent: true, depthWrite: false}), []);
  const pathMat = useMemo(() => new THREE.MeshBasicMaterial({color: NAVY, transparent: true, depthWrite: false}), []);
  const car = eio(pg(t, Q.retirer, Q.retirer + 0.8));
  const bl = pg(t, Q.proteger, Q.proteger + 0.45);
  const ex = pg(t, Q.ext, Q.ext + 0.5);
  const rk = eio(pg(t, Q.ring, Q.ring + 0.5));
  ringMat.opacity = 0.9 * (1 - pg(t, Q.resp - 0.1, Q.resp + 0.4));
  const pk = eio(pg(t, Q.walk, Q.walk + 1.2));
  pathMat.opacity = 0.75 * (1 - pg(t, Q.end, Q.end + 0.4));
  const N = 44;
  return <>
    {/* poutre à découper sur tréteaux */}
    <group position={[0.8, 0, -0.02]}>
      <Box s={[1.7, 0.03, 0.14]} p={[0, 0.765, 0]} m={m.iron} /><Box s={[1.7, 0.03, 0.14]} p={[0, 0.555, 0]} m={m.iron} /><Box s={[1.7, 0.18, 0.025]} p={[0, 0.66, 0]} m={m.iron} />
      {[-0.68, 0.68].map((x) => <group key={x} position={[x, 0, 0]}>
        <Box s={[0.08, 0.05, 0.52]} p={[0, 0.515, 0]} m={m.navy} />
        {[-0.2, 0.2].map((z) => <Box key={z} s={[0.04, 0.5, 0.04]} p={[0, 0.25, z]} r={[z > 0 ? -0.18 : 0.18, 0, 0]} m={m.navy} />)}
      </group>)}
    </group>
    {/* bac à chutes en tôle sous le point de coupe (il masque le bas des jambes de l'opérateur, comme le tréteau du clip) */}
    <group position={[0.69, 0, -0.075]}>
      <Box s={[0.94, 0.02, 0.23]} p={[0, 0.01, 0]} m={m.iron} />
      <Box s={[0.94, 0.46, 0.015]} p={[0, 0.23, 0.108]} m={m.bac} /><Box s={[0.94, 0.46, 0.015]} p={[0, 0.23, -0.108]} m={m.bac} />
      {[-0.462, 0.462].map((x) => <Box key={x} s={[0.015, 0.46, 0.23]} p={[x, 0.23, 0]} m={m.bac} />)}
      <Box s={[0.97, 0.018, 0.026]} p={[0, 0.465, 0.11]} m={m.iron} /><Box s={[0.97, 0.018, 0.026]} p={[0, 0.465, -0.11]} m={m.iron} />
      <Box s={[0.34, 0.012, 0.11]} p={[-0.18, 0.41, 0.02]} r={[0.5, 0.3, 0.2]} m={m.iron} /><Box s={[0.22, 0.012, 0.09]} p={[0.22, 0.42, -0.02]} r={[-0.4, -0.5, 0]} m={m.iron} />
    </group>
    {/* profilés en acier posés au sol devant la personne de surveillance (ils masquent le bas de ses jambes, comme la poutre du clip) */}
    <group position={add(WAT, [NZ[0] * 0.2, 0, NZ[2] * 0.2])} rotation={[0, YAW, 0]}>
      {[-0.5, 0.48].map((x) => <Box key={x} s={[0.09, 0.06, 0.34]} p={[x, 0.03, 0]} m={m.wood2} />)}
      {([[-0.075, 0.06, 1.42, 0], [0.075, 0.06, 1.36, 0.03], [0.0, 0.21, 1.3, -0.04]] as [number, number, number, number][]).map(([z, y, L, x], i) => <group key={i} position={[x, y, z]}>
        <Box s={[L, 0.018, 0.13]} p={[0, 0.009, 0]} m={m.iron} /><Box s={[L, 0.018, 0.13]} p={[0, 0.141, 0]} m={m.iron} /><Box s={[L, 0.114, 0.014]} p={[0, 0.075, 0]} m={m.iron} />
      </group>)}
    </group>
    {/* palette de bois, puis bâche ignifugée */}
    <group position={PAL}>
      {[-0.32, 0, 0.32].map((z) => <Box key={z} s={[1.0, 0.1, 0.1]} p={[0, 0.05, z]} m={m.wood2} />)}
      <Box s={[1.0, 0.03, 0.8]} p={[0, 0.115, 0]} m={m.wood} />
      {[0, 1, 2].map((ly) => [-0.27, -0.09, 0.09, 0.27].map((z) => <Box key={`${ly}${z}`} s={[0.92, 0.06, 0.16]} p={[0, 0.165 + ly * 0.065, z]} m={ly % 2 ? m.wood2 : m.wood} />))}
      {bl > 0 && <group position={[0, (1 - eo(bl)) * 1.6, 0]}>
        <Box s={[1.1, 0.02, 0.9]} p={[0, 0.37, 0]} m={m.blanket} />
        {[-0.45, 0.45].map((z) => <Box key={z} s={[1.1, 0.34 * eo(bl), 0.015]} p={[0, 0.37 - 0.17 * eo(bl), z]} m={m.blanket} />)}
        {[-0.55, 0.55].map((x) => <Box key={x} s={[0.015, 0.34 * eo(bl), 0.9]} p={[x, 0.37 - 0.17 * eo(bl), 0]} m={m.blanket} />)}
      </group>}
    </group>
    {/* cartons : sortis de la zone */}
    <group position={mix(CAR0, CAR1, car)}>
      <Box s={[0.55, 0.42, 0.45]} p={[0, 0.21, 0]} m={m.carton} /><Box s={[0.08, 0.005, 0.46]} p={[0, 0.423, 0]} m={m.tape} />
      <Box s={[0.5, 0.38, 0.42]} p={[0.04, 0.61, 0.02]} r={[0, 0.14, 0]} m={m.carton} /><Box s={[0.08, 0.005, 0.43]} p={[0.04, 0.803, 0.02]} r={[0, 0.14, 0]} m={m.tape} />
      <Box s={[0.44, 0.34, 0.4]} p={[0.56, 0.17, 0.28]} r={[0, -0.3, 0]} m={m.carton} />
    </group>
    {/* extincteur à portée */}
    {ex > 0 && <group position={[EXT[0], (1 - bk(ex)) * 1.4, EXT[2]]}>
      <CylY r={0.085} l={0.5} p={[0, 0.27, 0]} m={m.red} seg={36} />
      <CylY r={0.087} l={0.13} p={[0, 0.3, 0]} m={m.white} seg={36} />
      <mesh position={[0, 0.52, 0]} material={m.red} castShadow><sphereGeometry args={[0.085, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <CylY r={0.028} l={0.07} p={[0, 0.63, 0]} m={m.steel} />
      <Box s={[0.09, 0.05, 0.05]} p={[0, 0.685, 0]} m={m.dark} />
      <Box s={[0.15, 0.014, 0.03]} p={[0.03, 0.72, 0]} r={[0, 0, -0.18]} m={m.dark} />
      <CylZ r={0.018} l={0.012} p={[-0.03, 0.66, 0.03]} m={m.white} />
      <mesh material={m.rubber} castShadow><tubeGeometry args={[new THREE.CatmullRomCurve3([new THREE.Vector3(0.04, 0.67, 0), new THREE.Vector3(0.12, 0.62, 0), new THREE.Vector3(0.11, 0.35, 0.02), new THREE.Vector3(0.1, 0.22, 0.04)]), 24, 0.011, 8]} /></mesh>
    </group>}
    {/* zone à risque : pointillés rouges au sol autour du point de coupe */}
    {rk > 0 && ringMat.opacity > 0 && Array.from({length: N}, (_, i) => { if (i / N > rk) return null; const a = (i / N) * Math.PI * 2; return <mesh key={i} position={[G[0] + RING * Math.cos(a), 0.008, G[2] + RING * Math.sin(a)]} rotation={[-Math.PI / 2, 0, -a]} material={ringMat}><planeGeometry args={[0.07, 0.19]} /></mesh>; })}
    {/* tour des lieux : tracé en pointillés bleu nuit */}
    {pk > 0 && pathMat.opacity > 0 && Array.from({length: 64}, (_, i) => { const k = i / 64; if (k > pk) return null; const a = EL.a0 - k * Math.PI * 2; const p = elP(a); const tan = Math.atan2(-EL.rx * Math.sin(a), EL.rz * Math.cos(a)); return <mesh key={`p${i}`} position={[p[0], 0.009, p[2]]} rotation={[-Math.PI / 2, 0, tan + Math.PI / 2]} material={pathMat}><planeGeometry args={[0.16, 0.06]} /></mesh>; })}
  </>;
};

/* ═════════════ décor : sol de l'atelier (crème), cônes, mur ═════════════ */
const floorTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d')!;
  g.fillStyle = '#E6DECF'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2500; i++) { const v = 200 + Math.floor((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 40); g.fillStyle = `rgba(${v + 18},${v + 10},${v - 6},0.3)`; g.fillRect((i * 97) % 1024, (i * 61) % 1024, 3, 3); }
  g.strokeStyle = 'rgba(160,140,112,0.38)'; g.lineWidth = 4; for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
  tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(12, 12); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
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
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {([[-3.9, 2.6], [4.1, -2.9], [4.3, 2.4]] as [number, number][]).map(([x, z]) => <group key={`${x}`} position={[x, 0, z]}>
      <mesh position={[0, 0.03, 0]} material={m.orange} castShadow receiveShadow><boxGeometry args={[0.5, 0.06, 0.5]} /></mesh>
      <mesh position={[0, 0.36, 0]} material={m.orange} castShadow><coneGeometry args={[0.19, 0.66, 32]} /></mesh>
      <mesh position={[0, 0.36, 0]} material={m.white}><cylinderGeometry args={[0.125, 0.15, 0.12, 32]} /></mesh>
    </group>)}
    <mesh material={wall} position={[0, 9, 0]}><cylinderGeometry args={[40, 40, 22, 64, 1, true]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF0DC', 2.5); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -7; c.right = 7; c.top = 8; c.bottom = -6; c.near = 0.5; c.far = 40; return l; }, []);
  key.position.set(5, 11, 7); key.target.position.set(0, 1, 0); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#FFF6EA', '#C9BBA3', 1.0]} /><directionalLight position={[-6, 5, -4]} intensity={0.55} color="#F4E9DA" /></>;
};

/* ═════════════ étiquettes 2D reliées aux pièces ═════════════ */
export const useProj = (t: number) => useMemo(() => {
  const {pos, tgt} = camAt(t);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
}, [t]);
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
export const Tag: React.FC<{x: number; y: number; o: number; c: string; tc?: string; children: React.ReactNode}> = ({x, y, o, c, tc = '#fff', children}) => o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translateY(${(1 - o) * 10}px)`, background: c, color: tc, fontFamily: FONT, fontWeight: 800, fontSize: 22, letterSpacing: '0.18em', padding: '7px 14px 8px', borderRadius: 6, whiteSpace: 'nowrap'}}>{children}</div>;
/** coche jaune posée sur ce que la personne responsable a vu */
const Seen: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => o <= 0 ? null : <svg width={64} height={64} style={{position: 'absolute', left: x - 32, top: y - 32, opacity: Math.min(1, o * 2), transform: `scale(${lp(0.5, 1, bk(o))})`}}>
  <circle cx={32} cy={32} r={27} fill={YEL} stroke="#fff" strokeWidth={4} /><path d="M 19 33 L 28 42 L 45 23" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${40 * cl(o * 1.4)} 40`} />
</svg>;

/* ═════════════ composition de la séquence ═════════════ */
const MONTAGE: {id: string; l: string; at: number; w: (t: number) => V3; side: 1 | -1}[] = [
  ...KIT.map((p) => ({id: p.id, l: p.l, at: p.at, w: (t: number) => kitW(t, p.id), side: p.side})),
  {id: 'flexibles', l: 'Flexibles', at: Q.flexibles, w: () => [-0.62, 0.04, -0.08] as V3, side: 1},
  {id: 'chalumeau', l: 'Chalumeau', at: Q.chalumeau, w: (t: number) => tipW(t), side: 1},
];
export const PosteFeu3D: React.FC<{ts: number}> = ({ts: t}) => {
  const proj = useProj(t);
  const lab = (a: number, b: number, d = 0.3) => pg(t, a, a + d) * (1 - pg(t, b, b + 0.3));
  const exo = pg(t, Q.exp + 0.7, Q.exp + 1.0) * (1 - pg(t, Q.back - 0.3, Q.back));
  const P = (w: V3) => proj(w);
  const [cx, cy] = P(add(CAR0, [0.1, 0.85, 0]));
  const [bx, by] = P(add(PAL, [0.3, 0.4, 0.3]));
  const [ex, ey] = P(add(EXT, [0, 0.72, 0]));
  const [wx, wy] = P(add(WAT, [0, 1.85, 0]));
  const [rx, ry] = P(add(G, [RING * Math.cos(0.5), 0, RING * Math.sin(0.5)]));
  const [tx, ty] = P(tipW(t));
  const [px, py] = P(add(respFoot(t), [0, 1.85, 0]));
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #EFE8DC 0%, #F3EEE6 55%, #E3DACB 100%)'}}>
    <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <Setup /><CameraRig t={t} /><Lights /><Decor /><Zone t={t} /><Kit t={t} /><Hoses t={t} /><People t={t} /><Flame t={t} /><Sparks t={t} /><Kerf t={t} />
    </ThreeCanvas>
    {/* montage pièce par pièce */}
    {MONTAGE.map((p, i) => { const nx = MONTAGE[i + 1]?.at ?? Q.wide; const [x, y] = P(p.w(t)); return <Label key={p.id} x={x} y={y} side={p.side} o={lab(p.at + FLY * 0.5, Math.max(nx + 0.45, p.at + 0.8), 0.2)} fs={28} len={100}>{p.l}</Label>; })}
    {/* la zone à risque et les mesures du permis */}
    <Tag x={Math.min(1080 - 290, rx + 10)} y={ry - 20} o={lab(Q.ring + 0.35, Q.resp - 0.2)} c={RED}>ZONE À RISQUE</Tag>
    <Label x={cx} y={cy} side={1} o={lab(Q.ring + 0.1, Q.retirer + 0.2)} c={RED} len={90} fs={28}>Matériaux inflammables</Label>
    <Label x={bx} y={by} side={-1} o={lab(Q.proteger + 0.45, Q.ext - 0.1)} len={110}>Bâche ignifugée</Label>
    <Label x={ex} y={ey} side={1} o={lab(Q.ext + 0.35, Q.watch - 0.1)} len={90}>Extincteur à portée</Label>
    <Label x={wx} y={wy} side={1} o={lab(Q.watch + 0.4, Q.resp - 0.3)} c={YEL} tc={NAVY} len={70} fs={28}>Surveillance</Label>
    <Label x={tx} y={ty} side={-1} o={lab(Q.fire + 0.15, Q.off + 0.9)} c={NAVY} len={40} fs={28}>{t < Q.off ? 'Pendant le travail' : 'Après le travail'}</Label>
    {/* vue éclatée : le poste pièce par pièce (étiquettes à droite, la personne responsable à gauche) */}
    {KIT.map((p, i) => { const [x, y] = P(kitW(t, p.id)); return <Label key={`e${p.id}`} x={x} y={y} side={1} fs={26} len={90} o={pg(t, Q.exp + 0.75 + i * 0.1, Q.exp + 1.05 + i * 0.1) * (exo > 0 ? 1 : 0)}>{p.l}</Label>; })}
    <Label x={px} y={py} side={-1} o={lab(30.1, 31.9)} c={YEL} tc={NAVY} len={80} fs={28}>Personne responsable</Label>
    {/* ce que la personne responsable a vu sur place */}
    {([[P(add(PAL, [0, 0.42, 0])), 31.45], [P(add(EXT, [0, 0.8, 0])), 31.65], [P(add(WAT, [0, 2.05, 0])), 31.85], [P(add(K, [0, 1.75, 0])), 32.05]] as [[number, number], number][]).map(([[x, y], at], i) => <Seen key={i} x={x} y={y} o={pg(t, at, at + 0.35) * (1 - pg(t, Q.end, Q.end + 0.3))} />)}
  </AbsoluteFill>;
};
