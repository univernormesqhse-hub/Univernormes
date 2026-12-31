/**
 * Séquence 3D de la capsule « La hiérarchie des mesures de prévention » (règle 8 de CLAUDE.md), construite sur le modèle
 * validé `src/testPompe3D/` (décor, éclairage et étiquettes repris de `dangerRisqueMaterialise/Lame3D.tsx`) :
 * la hiérarchie est une pyramide inversée de cinq blocs posée sur un socle dans un atelier. Les cinq emplacements
 * apparaissent en pointillés, puis chaque bloc descend et se pose au moment où la voix nomme son niveau (élimination,
 * substitution, protection collective, mesures administratives, EPI), avec son étiquette reliée au bloc.
 * Fonctionnement : un flux de particules rouges (le danger) descend depuis la source au-dessus de la pyramide ; chaque bloc
 * posé arrête une part du flux, d'autant plus forte que le bloc est haut. Puis vue éclatée verticale (« plus une mesure se
 * situe en haut… »), flèche d'efficacité, et remontée avec le bloc du haut qui s'illumine (« réduire le risque à la source »).
 * Le travailleur exposé est un homme réel filmé sur fond vert (121 images détourées, `public/hierarchie-mesures-prevention/travailleur-reel/`),
 * posé en 2D à la position projetée de son emplacement au sol, à l'échelle de la scène ; un volume invisible lui donne son ombre.
 * Tous les temps sont en temps de la voix (`ts`).
 */
import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {Img, staticFile} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

type V3 = [number, number, number];
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const FOV = 32;

/* ═════════════ temps (voix) ═════════════ */
export const P3 = {
  start: 22.0, ghost: 22.46, nums: 23.02,
  /** pose de chaque bloc (nom du niveau dans la voix) */
  lv: [24.94, 29.2, 35.98, 46.14, 54.04],
  /** définition de chaque niveau */
  def: [26.33, 30.81, 39.18, 48.38, 56.82],
  exp0: 62.0, exp1: 63.0, up: 64.64, back0: 66.3, back1: 67.2, src: 67.68, end: 69.4,
};
export const LV = [
  {n: '1', name: 'ÉLIMINATION', face: ['ÉLIMINATION'], c: '#1E8E3E', fg: '#FFFFFF', d: 'Supprimer le danger'},
  {n: '2', name: 'SUBSTITUTION', face: ['SUBSTITUTION'], c: '#7CB342', fg: '#FFFFFF', d: 'Remplacer par moins dangereux'},
  {n: '3', name: 'PROTECTION COLLECTIVE', face: ['PROTECTION', 'COLLECTIVE'], c: '#F2B705', fg: '#14213D', d: 'Protéger plusieurs travailleurs'},
  {n: '4', name: 'MESURES ADMINISTRATIVES', face: ['MESURES', 'ADMINISTRATIVES'], c: '#F28C28', fg: '#FFFFFF', d: 'Procédures, formations, exposition'},
  {n: '5', name: 'EPI', face: ['EPI'], c: '#D7263D', fg: '#FFFFFF', d: 'Casques, gants, lunettes…'},
];
/** part du flux de danger arrêtée par chaque niveau (illustration qualitative, sans valeur chiffrée affichée) */
const STOP = [0.92, 0.7, 0.55, 0.35, 0.22];

/* ═════════════ géométrie : pyramide inversée sur un socle ═════════════ */
const H = 0.56, G = 0.06, TOPY = 3.62, HW_TOP = 1.5, HW_BOT = 0.62;
const BOTY = TOPY - 5 * H - 4 * G;
const hwAt = (y: number) => lp(HW_BOT, HW_TOP, (y - BOTY) / (TOPY - BOTY));
const slabTop = (i: number) => TOPY - i * (H + G);
const slabMid = (i: number) => slabTop(i) - H / 2;
/** décalage vertical de chaque bloc en vue éclatée (le haut monte le plus) */
const EXY = [3.0, 2.25, 1.5, 0.75, 0.0];
const expK = (t: number) => eio(pg(t, P3.exp0, P3.exp1)) * (1 - eio(pg(t, P3.back0, P3.back1)));
const RAISE = 0.35;
const lift = (t: number) => RAISE * expK(t);
/** position du centre du bloc i (monde), avec la pose et la vue éclatée */
const slabY = (t: number, i: number) => {
  const q = pg(t, P3.lv[i], P3.lv[i] + 0.7);
  return slabMid(i) + (1 - back(q)) * 2.4 + expK(t) * EXY[i] + lift(t);
};

/* ═════════════ caméra ═════════════ */
const camAt = (t: number): {pos: V3; tgt: V3} => {
  const k = (a: number, b: number) => eio(pg(t, a, b));
  let r = 27, az = 18, el = 20;
  let tg: V3 = [0, 2.3, 0];
  const mix = (q: number[], kk: number) => { r = lp(r, q[0], kk); az = lp(az, q[1], kk); el = lp(el, q[2], kk); tg = [lp(tg[0], q[3], kk), lp(tg[1], q[4], kk), lp(tg[2], q[5], kk)]; };
  /* plan d'ensemble : les cinq emplacements vides, la source du danger, le travailleur */
  mix([24, 26, 15, 0, 1.75, 0], k(P3.start, P3.lv[0] - 0.6));
  /* chaque niveau : la caméra descend sur le bloc nommé par la voix */
  P3.lv.forEach((a, i) => mix([19.5, 30 + 3 * i, 13, 0, slabMid(i) - 1.25, 0], k(a - 0.6, a + 0.5)));
  /* vue éclatée verticale, puis remontée et plan final */
  mix([22, 44, 5, 0, 3.75, 0], k(P3.exp0 - 0.5, P3.exp1 + 0.2));
  mix([24, 48, 15, 0, 1.75, 0], k(P3.back0, P3.back1 + 0.4));
  az += 0.6 * (t - P3.start);
  const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180;
  /* vue éclatée : la pyramide glisse un peu vers la droite pour laisser la place à la flèche d'efficacité */
  const sh = 0.95 * k(P3.exp0 - 0.5, P3.exp1 + 0.2) * (1 - k(P3.back0, P3.back1 + 0.4));
  tg = [tg[0] - Math.cos(A) * sh, tg[1], tg[2] + Math.sin(A) * sh];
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

/* ═════════════ textures : nom du niveau sur les quatre faces ═════════════ */
const texCache: Record<number, THREE.CanvasTexture> = {};
const slabTex = (i: number) => {
  if (texCache[i]) return texCache[i];
  const lv = LV[i];
  const faceW = 2 * hwAt(slabMid(i));
  const HP = 200, QW = Math.round(HP * faceW / H);
  const c = document.createElement('canvas'); c.width = QW * 4; c.height = HP; const g = c.getContext('2d')!;
  const FONT = (f: number) => `bold ${f}px "DejaVu Serif", serif`;
  const R = 54, gap = 22, pad = 26;
  /* police la plus grande qui tient sur la face (une ou deux lignes) */
  g.font = FONT(100);
  const wMax = Math.max(...lv.face.map((l) => g.measureText(l).width)) / 100;
  const nl = lv.face.length;
  const f = Math.floor(Math.min(nl > 1 ? 74 : 104, (QW - 2 * pad - 2 * R - gap) / wMax, (HP - 34) / (nl * 1.04)));
  for (let q = 0; q < 4; q++) {
    const x0 = q * QW;
    g.fillStyle = lv.c; g.fillRect(x0, 0, QW, HP);
    g.fillStyle = 'rgba(255,255,255,0.20)'; g.fillRect(x0, 0, QW, 12);
    g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(x0, HP - 14, QW, 14);
    g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(x0, 0, 6, HP); g.fillRect(x0 + QW - 6, 0, 6, HP);
    const tw = wMax * f, total = 2 * R + gap + tw;
    const sx = x0 + (QW - total) / 2;
    g.fillStyle = lv.fg; g.beginPath(); g.arc(sx + R, HP / 2, R, 0, Math.PI * 2); g.fill();
    g.fillStyle = lv.c; g.font = FONT(70); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lv.n, sx + R, HP / 2 + 4);
    g.fillStyle = lv.fg; g.textAlign = 'left'; g.font = FONT(f);
    lv.face.forEach((l, k) => g.fillText(l, sx + 2 * R + gap, HP / 2 + (k - (nl - 1) / 2) * f * 1.04 + f * 0.04));
  }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  texCache[i] = tx; return tx;
};

/* ═════════════ matériaux ═════════════ */
const useMats = () => useMemo(() => ({
  steel: new THREE.MeshStandardMaterial({color: '#D7DCE4', roughness: 0.2, metalness: 0.92}),
  dark: new THREE.MeshPhysicalMaterial({color: '#2F3642', roughness: 0.45, metalness: 0.35, clearcoat: 0.4}),
  plinth: new THREE.MeshPhysicalMaterial({color: '#24303D', roughness: 0.35, metalness: 0.5, clearcoat: 0.6}),
  rack: new THREE.MeshStandardMaterial({color: '#2563C8', roughness: 0.4, metalness: 0.4}),
  beam: new THREE.MeshStandardMaterial({color: '#FF7A1A', roughness: 0.4, metalness: 0.3}),
  carton: new THREE.MeshStandardMaterial({color: '#C49A6C', roughness: 0.8}),
  tape: new THREE.MeshStandardMaterial({color: '#E9D3A5', roughness: 0.6}),
  ghost: new THREE.MeshBasicMaterial({color: '#5B7BA6', transparent: true, opacity: 0.16, depthWrite: false}),
  ghostLine: new THREE.LineBasicMaterial({color: '#0D2B5E', transparent: true, opacity: 0.55}),
  danger: new THREE.MeshPhysicalMaterial({color: '#D7263D', emissive: '#7A0E1A', emissiveIntensity: 0.6, roughness: 0.3, clearcoat: 0.8}),
  particle: new THREE.MeshBasicMaterial({color: '#FF3B3B'}),
  flash: new THREE.MeshBasicMaterial({color: '#FFFFFF', transparent: true, opacity: 0.85, depthWrite: false}),
  hit: new THREE.MeshBasicMaterial({color: '#FF2D2D', transparent: true, opacity: 0.45, depthWrite: false}),
  ring: new THREE.MeshBasicMaterial({color: '#FFFFFF', transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide}),
  glow: new THREE.MeshBasicMaterial({color: '#7CFF9A', transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide}),
  worker: new THREE.MeshPhysicalMaterial({color: '#1F4E8C', roughness: 0.5, clearcoat: 0.3}),
  vest: new THREE.MeshStandardMaterial({color: '#FF8A1F', roughness: 0.5}),
  skin: new THREE.MeshStandardMaterial({color: '#7A4B2A', roughness: 0.6}),
  helmet: new THREE.MeshPhysicalMaterial({color: '#F2B705', roughness: 0.3, clearcoat: 0.9}),
}), []);
type Mats = ReturnType<typeof useMats>;
const Box: React.FC<{s: V3; p: V3; m: THREE.Material; r?: V3}> = ({s, p, m, r}) => <mesh position={p} rotation={r} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;

/* ═════════════ un bloc de la pyramide ═════════════ */
const Slab: React.FC<{i: number; t: number; m: Mats}> = ({i, t, m}) => {
  const mats = useMemo(() => {
    const side = new THREE.MeshPhysicalMaterial({map: slabTex(i), roughness: 0.34, metalness: 0.08, clearcoat: 0.7, clearcoatRoughness: 0.18});
    const cap = new THREE.MeshPhysicalMaterial({color: LV[i].c, roughness: 0.3, metalness: 0.08, clearcoat: 0.8});
    return [side, cap, cap];
  }, [i]);
  if (t < P3.lv[i]) return null;
  const q = pg(t, P3.lv[i], P3.lv[i] + 0.7);
  const y = slabY(t, i);
  const rTop = hwAt(slabTop(i)) * Math.SQRT2, rBot = hwAt(slabTop(i) - H) * Math.SQRT2;
  /* le bloc du haut s'illumine quand la voix dit « à la source » */
  const glow = i === 0 ? eo(pg(t, P3.src - 0.2, P3.src + 0.4)) * (0.75 + 0.25 * Math.sin((t - P3.src) * 6)) : 0;
  (mats[1] as THREE.MeshPhysicalMaterial).emissive = new THREE.Color(LV[i].c);
  (mats[0] as THREE.MeshPhysicalMaterial).emissive = new THREE.Color(LV[i].c); (mats[0] as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.55 * glow;
  (mats[1] as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.8 * glow + 0.25 * Math.max(0, 1 - (t - P3.lv[i]) / 0.8) * (q >= 1 ? 1 : 0);
  return <group position={[0, y, 0]} rotation={[0, (1 - eo(q)) * Math.PI * 0.75, 0]} scale={lp(0.82, 1, eo(q))}>
    <mesh rotation={[0, Math.PI / 4, 0]} material={mats} castShadow receiveShadow><cylinderGeometry args={[rTop, rBot, H, 4, 1]} /></mesh>
  </group>;
};
/** emplacement en pointillés (avant la pose) */
const Ghost: React.FC<{i: number; t: number; m: Mats}> = ({i, t, m}) => {
  const geo = useMemo(() => { const rTop = hwAt(slabTop(i)) * Math.SQRT2, rBot = hwAt(slabTop(i) - H) * Math.SQRT2; return new THREE.CylinderGeometry(rTop, rBot, H, 4, 1); }, [i]);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);
  if (t < P3.ghost || t > P3.lv[i] + 0.5) return null;
  const k = eo(pg(t, P3.ghost + i * 0.12, P3.ghost + i * 0.12 + 0.5)) * (1 - pg(t, P3.lv[i] + 0.2, P3.lv[i] + 0.5));
  if (k <= 0) return null;
  m.ghost.opacity = 0.16 * k; m.ghostLine.opacity = 0.55 * k;
  return <group position={[0, slabMid(i) + lift(t), 0]} rotation={[0, Math.PI / 4, 0]}>
    <mesh geometry={geo} material={m.ghost} />
    <lineSegments geometry={edges} material={m.ghostLine} />
  </group>;
};
/** onde blanche au moment où un bloc se pose */
const Landing: React.FC<{t: number; m: Mats}> = ({t, m}) => <>{P3.lv.map((a, i) => {
  const u = pg(t, a + 0.45, a + 1.15);
  if (u <= 0 || u >= 1) return null;
  const r = hwAt(slabTop(i)) * (1.2 + 0.9 * u);
  return <mesh key={i} position={[0, slabTop(i) + 0.01 + lift(t), 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]} material={m.ring} scale={[r, r, 1]}><ringGeometry args={[0.92, 1, 4, 1]} /></mesh>;
})}</>;

/** halo vert autour du bloc du haut : « réduire le risque à la source » */
const SrcHalo: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const g = eo(pg(t, P3.src - 0.1, P3.src + 0.5));
  if (g <= 0) return null;
  const u = ((t - P3.src) * 0.9) % 1;
  m.glow.opacity = 0.7 * g * (1 - u);
  const r = hwAt(TOPY) * (1.05 + 0.5 * u);
  return <mesh position={[0, slabY(t, 0) + H / 2 + 0.02, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]} material={m.glow} scale={[r * Math.SQRT2, r * Math.SQRT2, 1]}><ringGeometry args={[0.9, 1, 4, 1]} /></mesh>;
};

/* ═════════════ fonctionnement : le flux du danger, arrêté niveau par niveau ═════════════ */
const rnd = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const SRC_Y = TOPY + 1.15;
const DangerSource: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const k = eo(pg(t, P3.start + 0.6, P3.start + 1.4));
  if (k <= 0) return null;
  const sp = 1 + 0.06 * Math.sin(t * 5);
  return <group position={[0, SRC_Y + lift(t) + expK(t) * (EXY[0] + 0.1), 0]} scale={k * sp * 0.9} rotation={[0, t * 0.8, 0]}>
    <mesh material={m.danger} castShadow><icosahedronGeometry args={[0.22, 0]} /></mesh>
    {Array.from({length: 8}, (_, j) => { const a = (j / 8) * Math.PI * 2; return <mesh key={j} position={[Math.cos(a) * 0.26, Math.sin(a * 2) * 0.08, Math.sin(a) * 0.26]} rotation={[0, -a, Math.PI / 2]} material={m.danger}><coneGeometry args={[0.06, 0.16, 8]} /></mesh>; })}
    <pointLight color="#FF4D4D" intensity={1.4} distance={2.6} decay={2} />
  </group>;
};
/** chemin d'une particule : de la source, le long de la face avant de la pyramide, jusqu'au travailleur */
/** à droite de la pyramide, hors de l'axe de la caméra : il la regarde sans jamais la masquer */
const WK0: V3 = [2.15, 0, -1.0];
/** taille de l'homme dans la scène (unités) et proportions de ses images détourées (271 × 760) */
const MAN_H = 1.8, MAN_AR = 271 / 760;
const WK: V3 = [WK0[0], 1.2, WK0[2]];
const FACE = 0.17;
const path = (u: number): V3 => {
  if (u < 0.15) { const k = eio(u / 0.15); return [0, lp(SRC_Y - 0.2, TOPY + 0.05, k), lp(0, HW_TOP + FACE, k)]; }
  if (u < 0.85) { const y = lp(TOPY + 0.05, BOTY, (u - 0.15) / 0.7); return [0, y, hwAt(Math.min(TOPY, y)) + FACE]; }
  /* dernier tronçon : contourne la base par l'avant droit jusqu'au travailleur */
  const k = (u - 0.85) / 0.15, a = (1 - k) * (1 - k), b = 2 * (1 - k) * k, c = k * k;
  const C: V3 = [1.6, BOTY + 0.1, 0.9];
  return [b * C[0] + c * WK[0], a * BOTY + b * C[1] + c * WK[1] + Math.sin(k * Math.PI) * 0.25, a * (HW_BOT + FACE) + b * C[2] + c * WK[2]];
};
/** u où la particule atteint la hauteur y le long de la face */
const uAtY = (y: number) => 0.15 + 0.7 * (TOPY + 0.05 - y) / (TOPY + 0.05 - BOTY);
/** niveau actif : le dernier bloc posé (seul lui filtre le flux, pour comparer l'efficacité des niveaux) */
const activeLv = (t: number) => { let j = -1; P3.lv.forEach((a, i) => { if (t >= a + 0.6) j = i; }); return t >= P3.back1 ? 0 : j; };
const Flow: React.FC<{t: number; m: Mats}> = ({t, m}) => {
  const geo = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);
  const on = pg(t, P3.start + 1.2, P3.start + 2.0) * (1 - pg(t, P3.exp0 - 0.6, P3.exp0 - 0.2)) + pg(t, P3.back1, P3.back1 + 0.4);
  if (on <= 0) return null;
  const N = 64, L = 2.2;
  const j = activeLv(t);
  const uStop = j >= 0 ? uAtY(slabTop(j) - H / 2) : 2;
  return <>{Array.from({length: N}, (_, i) => {
    const u = (t / L + rnd(i, 1)) % 1;
    const stops = j >= 0 && rnd(i, 10 + Math.floor(t / L + rnd(i, 1))) < STOP[j];
    const sx = (rnd(i, 2) - 0.5) * 0.5, sz = (rnd(i, 3) - 0.5) * 0.1;
    if (stops && u >= uStop) {
      const age = (u - uStop) * L;
      if (age > 0.22) return null;
      const [x, y, z] = path(uStop);
      return <mesh key={i} geometry={geo} material={m.flash} position={[x + sx * 1.2, y, z + 0.05]} scale={0.06 * (1 - age / 0.22) * on} />;
    }
    if (u > 0.985) return <mesh key={i} geometry={geo} material={m.hit} position={WK} scale={0.12 * on} />;
    const [x, y, z] = path(u);
    const k = u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15 * 0.7;
    return <mesh key={i} geometry={geo} material={m.particle} position={[x + sx * k, y, z + sz]} scale={0.036 * on} />;
  })}</>;
};
/** apparition de l'homme réel au pied de la pyramide */
const manIn = (t: number) => eo(pg(t, P3.start + 0.4, P3.start + 1.2));
/** il s'efface pendant la vue éclatée (cadrée haut, il n'y laisserait dépasser que sa tête) et revient avec la remontée */
const manVis = (t: number) => manIn(t) * (1 - pg(t, P3.exp0 - 0.5, P3.exp0 - 0.1) * (1 - pg(t, P3.back0 + 0.2, P3.back1 + 0.1)));
/** ombre de l'homme réel : un volume invisible qui ne projette que son ombre, et une ombre de contact sous les pieds */
const contactTex = (() => { let tx: THREE.CanvasTexture | null = null; return () => {
  if (tx) return tx;
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(20,22,28,0.55)'); gr.addColorStop(0.55, 'rgba(20,22,28,0.25)'); gr.addColorStop(1, 'rgba(20,22,28,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  tx = new THREE.CanvasTexture(c); return tx;
}; })();
const WorkerShadow: React.FC<{t: number}> = ({t}) => {
  const ghost = useMemo(() => new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: false}), []);
  const contact = useMemo(() => new THREE.MeshBasicMaterial({map: contactTex(), transparent: true, depthWrite: false}), []);
  const k = manVis(t);
  if (k <= 0) return null;
  return <group position={WK0}>
    <mesh position={[0, MAN_H / 2, 0]} material={ghost} castShadow scale={[1, k, 1]}><capsuleGeometry args={[0.2, MAN_H - 0.4, 6, 12]} /></mesh>
    <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, -0.6]} material={contact} scale={[0.95 * k, 0.6 * k, 1]}><planeGeometry args={[1, 1]} /></mesh>
  </group>;
};

/* ═════════════ décor : atelier (sol, marquage, rayonnages) ═════════════ */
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
const Carton: React.FC<{p: V3; m: Mats}> = ({p, m}) => <group position={p}><Box s={[0.46, 0.36, 0.38]} p={[0, 0, 0]} m={m.carton} /><Box s={[0.47, 0.02, 0.08]} p={[0, 0.181, 0]} m={m.tape} /></group>;
const Decor: React.FC<{m: Mats}> = ({m}) => {
  const floor = useMemo(() => new THREE.MeshStandardMaterial({map: floorTex(), roughness: 0.85}), []);
  const wall = useMemo(() => new THREE.MeshBasicMaterial({map: wallTex(), side: THREE.BackSide}), []);
  const hz = useMemo(() => new THREE.MeshStandardMaterial({map: hazardTex(), roughness: 0.6}), []);
  const strip = (p: V3, w: number, l: number, rz: number, k: string) => <mesh key={k} position={p} rotation={[-Math.PI / 2, 0, rz]} material={hz} receiveShadow><planeGeometry args={[l, w]} /></mesh>;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[80, 80]} /></mesh>
    {strip([0, 0.006, -2.4], 0.14, 4.92, 0, 'h1')}{strip([0, 0.006, 2.4], 0.14, 4.92, 0, 'h2')}{strip([-2.4, 0.006, 0], 0.14, 4.92, Math.PI / 2, 'h3')}{strip([2.4, 0.006, 0], 0.14, 4.92, Math.PI / 2, 'h4')}
    {/* socle de la pyramide */}
    <mesh position={[0, (BOTY - 0.02) / 2, 0]} material={m.plinth} castShadow receiveShadow><cylinderGeometry args={[0.62, 0.86, BOTY - 0.02, 48]} /></mesh>
    <mesh position={[0, BOTY - 0.03, 0]} material={m.steel} castShadow><cylinderGeometry args={[0.92, 0.92, 0.04, 48]} /></mesh>
    {[-4.2, -1.8, 0.6, 3.0, 5.4].map((x) => <group key={`r${x}`} position={[x, 0, -6.2]}>
      {[-1.15, 1.15].map((dx) => [-0.45, 0.45].map((dz) => <Box key={`${dx}${dz}`} s={[0.08, 2.6, 0.08]} p={[dx, 1.3, dz]} m={m.rack} />))}
      {[0.8, 1.6, 2.4].map((y) => [-0.45, 0.45].map((dz) => <Box key={`${y}${dz}`} s={[2.38, 0.1, 0.07]} p={[0, y, dz]} m={m.beam} />))}
      {[0.8, 1.6].map((y) => [-0.6, 0, 0.6].map((dx) => <Carton key={`${y}${dx}`} p={[dx, y + 0.24, 0]} m={m} />))}
    </group>)}
    <group position={[-3.6, 0, -2.4]} rotation={[0, 0.35, 0]}><Box s={[1.2, 1.3, 0.9]} p={[0, 0.65, 0]} m={m.dark} /><Box s={[0.9, 0.5, 0.7]} p={[0, 1.55, 0]} m={m.plinth} /></group>
    <mesh material={wall} position={[0, 9, 0]}><cylinderGeometry args={[40, 40, 22, 64, 1, true]} /></mesh>
  </>;
};
const Lights: React.FC = () => {
  const key = useMemo(() => { const l = new THREE.DirectionalLight('#FFF3E0', 2.4); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004; const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -6; c.right = 6; c.top = 8; c.bottom = -5; c.near = 0.5; c.far = 40; return l; }, []);
  key.position.set(5, 11, 7); key.target.position.set(0, 1.5, 0); key.target.updateMatrixWorld();
  return <><primitive object={key} /><primitive object={key.target} /><hemisphereLight args={['#EAF2FF', '#B9B2A4', 1.0]} /><directionalLight position={[-6, 5, -4]} intensity={0.6} color="#DCE8FF" /></>;
};
const Scene: React.FC<{t: number}> = ({t}) => {
  const m = useMats();
  return <><Setup /><CameraRig t={t} /><Lights /><Decor m={m} />
    {LV.map((_, i) => <Ghost key={`g${i}`} i={i} t={t} m={m} />)}
    {LV.map((_, i) => <Slab key={i} i={i} t={t} m={m} />)}
    <Landing t={t} m={m} /><SrcHalo t={t} m={m} /><DangerSource t={t} m={m} /><Flow t={t} m={m} /><WorkerShadow t={t} />
  </>;
};

/* ═════════════ projection : position à l'écran des blocs, pour les étiquettes et panneaux 2D ═════════════ */
const projAt = (t: number) => {
  const {pos, tgt} = camAt(t);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.1, 200);
  cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return (p: V3): [number, number] => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
};
/** coin avant (le plus à gauche ou le plus à droite à l'écran) du bloc i, à mi-hauteur */
export const slabEdge = (t: number, i: number, side: 1 | -1): [number, number] => {
  const pr = projAt(t);
  const hw = hwAt(slabMid(i)), y = slabY(t, i);
  const sc = ([[hw, y, hw], [-hw, y, hw], [hw, y, -hw], [-hw, y, -hw]] as V3[]).map((p) => pr(p));
  return sc.reduce((a, b) => (side > 0 ? (b[0] > a[0] ? b : a) : (b[0] < a[0] ? b : a)));
};
/** dessous (pointe basse, au centre) du bloc i */
export const slabBottom = (t: number, i: number): [number, number] => projAt(t)([0, slabY(t, i) - H / 2, hwAt(slabMid(i))]);
export const srcScreen = (t: number): [number, number] => projAt(t)([0, SRC_Y + lift(t) + expK(t) * (EXY[0] + 0.1) + 0.32, 0]);
export const workerScreen = (t: number): [number, number] => projAt(t)([WK0[0], MAN_H + 0.05, WK0[2]]);
/** part du flux du danger qui atteint le travailleur (1 sans protection ; diminue d'autant plus que le niveau posé est haut) */
const hitAt = (t: number) => {
  const on = pg(t, P3.start + 1.2, P3.start + 2.0) * (1 - pg(t, P3.exp0 - 0.6, P3.exp0 - 0.2)) + pg(t, P3.back1, P3.back1 + 0.4);
  const j = activeLv(t);
  return Math.min(1, on) * (j >= 0 ? 1 - STOP[j] : 1);
};
/** l'homme réel (vidéo détourée, lue en aller-retour pour éviter tout saut), posé à son emplacement au sol et à l'échelle de la scène */
const RealWorker: React.FC<{t: number}> = ({t}) => {
  const k = manIn(t), v = manVis(t);
  if (v <= 0) return null;
  const pr = projAt(t);
  const [fx, fy] = pr([WK0[0], 0, WK0[2]]);
  const [, hy] = pr([WK0[0], MAN_H, WK0[2]]);
  const h = fy - hy, w = h * MAN_AR;
  const n = Math.floor(t * 24) % 240, idx = n <= 120 ? n : 240 - n;
  const hit = hitAt(t) * (0.78 + 0.22 * Math.sin(t * 9));
  return <Img src={staticFile(`hierarchie-mesures-prevention/travailleur-reel/h${String(idx).padStart(3, '0')}.webp`)}
    style={{position: 'absolute', left: fx - w / 2, top: fy - h + (1 - k) * 24, width: w, height: h, opacity: v,
      filter: `drop-shadow(0 0 ${(6 + 10 * hit).toFixed(1)}px rgba(255,40,40,${(0.85 * hit).toFixed(3)})) drop-shadow(0 0 3px rgba(255,60,60,${(0.6 * hit).toFixed(3)}))`}} />;
};
/** le canevas 3D plein cadre (fond dégradé de l'atelier + scène) */
export const Pyramide3D: React.FC<{ts: number}> = ({ts: t}) => <>
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: 'linear-gradient(180deg, #CFE3F7 0%, #EEF3F8 55%, #C9CFD7 100%)'}} />
  <ThreeCanvas width={1080} height={1920} shadows camera={{position: [6, 4, 10], fov: FOV, near: 0.1, far: 200}} gl={{antialias: true, preserveDrawingBuffer: true}}>
    <Scene t={t} />
  </ThreeCanvas>
  <RealWorker t={t} />
</>;
