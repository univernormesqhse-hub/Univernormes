import React from 'react';
import {Img, staticFile} from 'remotion';
import {Schema} from '../wbpremium/CapsulePremium';
import {C, Ecrit, MARKER, MAIN_LEVEE, Pop, Trace, cercle, fleche, rect} from '../wbpremium/Premium';

/** Schémas du diagramme d'Ishikawa (exemple chantier · chutes de hauteur), synchronisés sur la voix (temps d'origine). */
export const M6: {nom: string; c: string; ic: string}[] = [
  {nom: 'Main d’œuvre', c: C.rouge, ic: 'ouvrier'},
  {nom: 'Méthodes', c: '#2D6FD8', ic: 'clipboard'},
  {nom: 'Matériel', c: C.orange, ic: 'echelle'},
  {nom: 'Milieu', c: C.vert, ic: 'soleil'},
  {nom: 'Matières', c: '#7A4FBF', ic: 'brique'},
  {nom: 'Mesure', c: '#138A8A', ic: 'equerre'},
];
const lab = (at: number, x: number, y: number, w: number, txt: React.ReactNode, c: string, taille = 40, police = MAIN_LEVEE, extra: React.CSSProperties = {}) => (
  <Pop at={at} style={{left: x, top: y, width: w, textAlign: 'center', fontFamily: police, fontWeight: police === MAIN_LEVEE ? 700 : 400, fontSize: taille, lineHeight: 1.1, color: c, ...extra}}>
    {txt}
  </Pop>
);
const emoji = (at: number, nom: string, cx: number, cy: number, t = 96) => (
  <Pop at={at} style={{left: cx - t / 2, top: cy - t / 2, width: t, height: t}}>
    <Img src={staticFile(`fluent/${nom}.png`)} style={{width: t, height: t}} />
  </Pop>
);
const pilule = (k: string, at: number, x: number, y: number, w: number, h: number, c: string, txt: string, taille: number) => [
  <Trace key={`p${k}`} d={rect(x, y, w, h, h / 2)} at={at} duree={0.25} c={c} ep={5} remplir={c} remplirA={at + 0.2} />,
  lab(at + 0.25, x, y + (h - taille * 1.15) / 2, w, txt, C.blanc, taille, MAIN_LEVEE),
];
const coche = (x: number, y: number, k = 1) => `M${x},${y} l${18 * k},${20 * k} l${36 * k},${-46 * k}`;
const croix = (x: number, y: number, w: number, h: number) => `M${x},${y} L${x + w},${y + h} M${x + w},${y} L${x},${y + h}`;

/** Poisson complet : arête, tête, 6 branches (3 en haut, 3 en bas), étiquettes, arêtes secondaires. */
const poisson = (y: number, q: Parameters<Schema>[0], o: {t0: number; tB: number; cotes: boolean; k: number}) => {
  const cy = y + 430;
  const out: React.ReactNode[] = [];
  const sp = fleche(60, cy, 800, cy, 34);
  const aS = q.t(o.t0, 0.5 * o.k, sp);
  out.push(<Trace key="sp" d={sp} at={aS} duree={0.5 * o.k} c={C.navy} ep={12} />);
  const tete = `M800,${cy - 150} Q1050,${cy - 150} 1050,${cy} Q1050,${cy + 150} 800,${cy + 150} Z`;
  const aT = q.t(o.t0, 0.4 * o.k, tete);
  out.push(<Trace key="te" d={tete} at={aT} duree={0.4 * o.k} c={C.rouge} ep={8} remplir="#D9414122" remplirA={aT + 0.3} />);
  out.push(lab(aT + 0.3, 805, cy - 75, 230, <>Chutes de<br />hauteur</>, C.rouge, 40, MARKER));
  M6.forEach((m, i) => {
    const haut = i < 3;
    const xa = [310, 530, 750][i % 3];
    const ya = cy;
    const xe = xa - 150;
    const ye = haut ? cy - 320 : cy + 320;
    const br = `M${xe},${ye} L${xa},${ya}`;
    const a = q.t(o.tB, 0.28 * o.k, br);
    out.push(<Trace key={`b${i}`} d={br} at={a} duree={0.28 * o.k} c={m.c} ep={9} />);
    out.push(...pilule(String(i), a + 0.1, xe - 104, haut ? ye - 76 : ye + 10, 208, 64, m.c, m.nom, 28));
    if (o.cotes) {
      const ribs = [0.3, 0.55, 0.8]
        .map((f) => {
          const px = xe + (xa - xe) * f;
          const py = ye + (ya - ye) * f;
          return `M${px - 95},${py} L${px},${py}`;
        })
        .join(' ');
      out.push(<Trace key={`r${i}`} d={ribs} at={a + 0.3} duree={0.3} c={m.c} ep={5} />);
    }
  });
  return out;
};

/** Une branche agrandie : étiquette, branche oblique, arête principale, causes écrites à la main au moment où la voix les cite. */
const branche = (i: number, at0: number, causes: [string[], number][]): Schema => (q, y) => {
  const m = M6[i];
  const top = y + 20;
  const bx0 = 620;
  const by0 = top + 100;
  const bx1 = 950;
  const by1 = top + 1010;
  const out: React.ReactNode[] = [];
  const sp = fleche(40, by1, 1040, by1, 36);
  const aS = q.t(0, 0.35, sp);
  out.push(<Trace key="sp" d={sp} at={aS} duree={0.35} c={C.navy} ep={12} />);
  const br = `M${bx0},${by0} L${bx1},${by1}`;
  const aB = q.t(0, 0.35, br);
  out.push(<Trace key="br" d={br} at={aB} duree={0.35} c={m.c} ep={12} />);
  out.push(...pilule('t', aB, bx0 - 190, top, 380, 92, m.c, m.nom, 46));
  out.push(emoji(aB + 0.3, m.ic, bx0 + 240, top + 46, 96));
  causes.forEach(([lignes, tv], k) => {
    const ry = top + 290 + k * 185;
    const rx = bx0 + ((ry - by0) / (by1 - by0)) * (bx1 - bx0);
    const rib = fleche(50, ry, rx - 6, ry, 20);
    const a = q.t(tv - at0, 0.25, rib);
    out.push(<Trace key={`r${k}`} d={rib} at={a} duree={0.25} c={m.c} ep={7} />);
    const lh = 38 * 1.22;
    const w = q.e(tv - at0, lignes, 38, ry - 12 - lh * lignes.length, {x: 60}, 24, 'main');
    out.push(<Ecrit key={`e${k}`} w={w} c={C.graphite} accent={m.c} />);
  });
  return <>{out}</>;
};

/** Liste numérotée (causes confirmées / actions), chaque élément au moment où la voix le cite. */
const liste = (at0: number, items: [string[], number][], c: string, fin: 'tampon' | 'coche'): Schema => (q, y) => {
  const out: React.ReactNode[] = [];
  items.forEach(([lignes, tv], k) => {
    const y0 = y + 40 + k * 300;
    const ca = rect(60, y0, 960, 250, 28);
    const a = q.t(tv - at0, 0.35, ca);
    out.push(<Trace key={`c${k}`} d={ca} at={a} duree={0.35} c={c} ep={7} remplir={`${c}12`} remplirA={a + 0.3} />);
    const rd = cercle(150, y0 + 125, 58);
    const aR = q.t(tv - at0, 0.25, rd);
    out.push(<Trace key={`n${k}`} d={rd} at={aR} duree={0.25} c={c} ep={8} remplir={c} remplirA={aR + 0.2} />);
    out.push(lab(aR + 0.2, 92, y0 + 88, 116, String(k + 1), C.blanc, 64, MARKER));
    const lh = 42 * 1.22;
    const w = q.e(tv - at0, lignes, 42, y0 + 125 - (lh * lignes.length) / 2 - 6, {x: 240}, 22, 'main');
    out.push(<Ecrit key={`e${k}`} w={w} c={C.graphite} accent={c} />);
    if (fin === 'tampon') {
      out.push(
        <Pop key={`t${k}`} at={w.a + w.plan.duree + 0.1} style={{left: 700, top: y0 + 178, transform: 'rotate(-6deg)', border: `5px solid ${C.vert}`, borderRadius: 10, padding: '2px 16px', fontFamily: MARKER, fontSize: 34, color: C.vert, background: C.blanc}}>
          CONFIRMÉE
        </Pop>,
      );
    } else {
      const ck = coche(950, y0 + 140, 1);
      const aC = q.t(0, 0.2, ck);
      out.push(<Trace key={`k${k}`} d={ck} at={aC} duree={0.2} c={C.vert} ep={11} />);
    }
  });
  return <>{out}</>;
};

export const SCHEMAS: Record<string, Schema> = {
  /** Mais pourquoi ? Travailleurs, méthodes, équipements, conditions de travail. */
  pourquoi: (q, y) => {
    const at0 = 12.8;
    const out: React.ReactNode[] = [lab(0.3, 340, y + 260, 400, '?', C.navy, 300, MARKER)];
    const items: [string, string, number, number, number, string][] = [
      ['ouvrier', 'Les travailleurs ?', 15.36, 250, y + 140, C.rouge],
      ['clipboard', 'Les méthodes ?', 16.72, 830, y + 140, '#2D6FD8'],
      ['echelle', 'Les équipements ?', 17.64, 250, y + 720, C.orange],
      ['soleil', 'Les conditions ?', 18.64, 830, y + 720, C.vert],
    ];
    items.forEach(([ic, nom, tv, cx, cy, c], k) => {
      const d = cercle(cx, cy, 120);
      const a = q.t(tv - at0, 0.3, d);
      out.push(<Trace key={k} d={d} at={a} duree={0.3} c={c} ep={8} remplir={`${c}18`} remplirA={a + 0.25} />);
      out.push(emoji(a + 0.15, ic, cx, cy, 130));
      out.push(lab(a + 0.3, cx - 200, cy + 135, 400, nom, c, 42));
    });
    return <>{out}</>;
  },

  /** Les 6M. */
  sixm: (q, y) => {
    const out: React.ReactNode[] = [];
    M6.forEach((m, i) => {
      const x = i % 2 ? 560 : 80;
      const y0 = y + 40 + Math.floor(i / 2) * 230;
      const d = rect(x, y0, 440, 170, 85);
      const a = q.t(25.9 - 20.4 + i * 0.25, 0.3, d);
      out.push(<Trace key={i} d={d} at={a} duree={0.3} c={m.c} ep={7} remplir={`${m.c}1E`} remplirA={a + 0.25} />);
      out.push(emoji(a + 0.15, m.ic, x + 95, y0 + 85, 100));
      out.push(<Pop key={`t${i}`} at={a + 0.25} style={{left: x + 160, top: y0 + 18, width: 270, fontFamily: MARKER, fontSize: 44, lineHeight: 1.05, color: m.c}}>{m.nom.split(' ').map((s, j) => <div key={j}>{s}</div>)}</Pop>);
    });
    out.push(lab(q.fin + 0.2, 60, y + 760, 960, <><span style={{color: C.vert}}>6 familles</span> de causes</>, C.navy, 56, MARKER));
    return <>{out}</>;
  },

  /** La tête du poisson : le problème, à droite. */
  tete: (q, y) => {
    const at0 = 35.5;
    const cy = y + 400;
    const sp = `M40,${cy} H330`;
    const tete = `M330,${cy - 300} Q1060,${cy - 300} 1060,${cy} Q1060,${cy + 300} 330,${cy + 300} Z`;
    const aT = q.t(41.9 - at0, 0.6, tete);
    const w = q.e(42.2 - at0, ['Augmentation des', 'accidents liés aux', '*chutes de hauteur*', 'sur les chantiers'], 50, cy - 140, {x: 380}, 20, 'main');
    const aS = q.t(45.0 - at0, 0.3, sp);
    return (
      <>
        <Trace d={tete} at={aT} duree={0.6} c={C.rouge} ep={10} remplir="#D9414114" remplirA={aT + 0.5} />
        <Trace d={sp} at={aS} duree={0.3} c={C.navy} ep={12} />
        {pilule('lp', aT + 0.4, 520, cy - 380, 380, 70, C.navy, 'Le problème', 36)}
        <Ecrit w={w} c={C.navy} accent={C.rouge} />
      </>
    );
  },

  /** Arête principale + 6 grandes branches. */
  squelette: (q, y) => <>{poisson(y, q, {t0: 0, tB: 52.4 - 46.6, cotes: false, k: 1})}</>,
  /** Diagramme rempli. */
  complet: (q, y) => (
    <>
      {poisson(y, q, {t0: 0, tB: 0, cotes: true, k: 0.7})}
      {lab(q.fin + 0.3, 60, y + 900, 960, <>Problème · <span style={{color: C.vert}}>6 familles</span> · causes</>, C.navy, 50, MARKER)}
    </>
  ),

  br0: branche(0, 65.9, [
    [['Formation insuffisante', 'au *travail en hauteur*'], 69.0],
    [['Méconnaissance des', '*risques de chute*'], 71.44],
    [['Non-respect des', '*consignes de sécurité*'], 73.68],
    [['Utilisation incorrecte', 'des *EPI*'], 76.04],
  ]),
  br1: branche(1, 91.4, [
    [['Absence d’*analyse*', '*préalable* des risques'], 93.6],
    [['Absence de *procédure*', '*adaptée* aux travaux en hauteur'], 95.9],
    [['Mauvaise *organisation*', 'des interventions'], 99.0],
    [['Absence de *vérification*', 'avant les travaux'], 101.32],
  ]),
  br2: branche(2, 118.2, [
    [['*Échelle inadaptée* à', 'certaines interventions'], 118.24],
    [['*Échafaudages* présentant', 'des défauts'], 121.04],
    [['*Harnais* de sécurité', 'détériorés'], 123.2],
    [['Absence de *protection', 'collective* adaptée'], 125.48],
  ]),
  br3: branche(3, 139.5, [
    [['*Sol instable*', 'ou glissant'], 140.8],
    [['Conditions *météo*', 'défavorables'], 142.5],
    [['*Éclairage*', 'insuffisant'], 145.0],
    [['Zone de travail', '*encombrée*'], 146.72],
  ]),
  br4: branche(4, 162.2, [
    [['*Planches de platelage*', 'présentant des défauts'], 163.56],
    [['Matériaux de construction', '*mal stockés*'], 166.16],
    [['Éléments de *fixation*', 'inadaptés'], 168.48],
    [['Matériaux encombrant les', '*zones de circulation*'], 170.72],
  ]),
  br5: branche(5, 186.5, [
    [['Absence de *contrôle*', '*périodique* des échafaudages'], 187.9],
    [['Harnais *non vérifiés*', 'avant utilisation'], 190.6],
    [['Défaut de *suivi des', 'inspections* de sécurité'], 194.0],
    [['Anomalies constatées', '*non enregistrées*'], 196.6],
  ]),

  confirmees: liste(228.9, [
    [['*Échafaudages* utilisés', 'sans vérification préalable'], 229.56],
    [['*Protections collectives*', 'absentes sur certaines zones'], 234.92],
    [['Travailleurs *non formés*', 'aux interventions en hauteur'], 240.04],
  ], C.rouge, 'tampon'),
  actions: liste(244.5, [
    [['*Renforcer les inspections*', 'des échafaudages'], 247.4],
    [['*Installer les protections*', 'collectives adaptées'], 249.6],
    [['*Former* les travailleurs', 'concernés'], 252.0],
  ], C.vert, 'coche'),

  /** Pas un coupable : les causes. */
  coupable: (q, y) => {
    const at0 = 264.5;
    const c1 = rect(60, y + 40, 960, 300, 30);
    const a1 = q.t(266.9 - at0, 0.35, c1);
    const w1 = q.e(266.9 - at0, ['désigner un *coupable*'], 56, y + 150, {x: 290}, 22, 'main');
    const x1 = croix(90, y + 70, 900, 240);
    const aX = q.t(268.2 - at0, 0.3, x1);
    const c2 = rect(60, y + 440, 960, 340, 30);
    const a2 = q.t(268.7 - at0, 0.35, c2);
    const w2 = q.e(268.8 - at0, ['rechercher *méthodiquement*', 'les causes possibles'], 50, y + 545, {x: 290}, 22, 'main');
    const ck = coche(140, y + 830, 1.6);
    const aC = q.t(0, 0.3, ck);
    return (
      <>
        <Trace d={c1} at={a1} duree={0.35} c="#9A9A96" ep={7} />
        {emoji(a1 + 0.2, 'juge', 175, y + 190, 140)}
        <Ecrit w={w1} c="#6A6A66" accent={C.rouge} />
        <Trace d={x1} at={aX} duree={0.3} c={C.rouge} ep={14} />
        <Trace d={c2} at={a2} duree={0.35} c={C.vert} ep={8} remplir="#16865314" remplirA={a2 + 0.3} />
        {emoji(a2 + 0.2, 'loupe', 175, y + 610, 140)}
        <Ecrit w={w2} c={C.navy} accent={C.vert} />
        <Trace d={ck} at={aC} duree={0.3} c={C.vert} ep={14} />
      </>
    );
  },

  /** Et vous ? Bulle de commentaire. */
  commentaire: (q, y) => {
    const b = `${rect(120, y + 60, 840, 420, 60)} M300,${y + 480} L260,${y + 600} L420,${y + 480}`;
    const a = q.t(0, 0.6, b);
    return (
      <>
        <Trace d={b} at={a} duree={0.6} c={C.navy} ep={9} remplir="#142B450D" remplirA={a + 0.5} />
        {emoji(a + 0.4, 'bulle', 290, y + 270, 150)}
        {lab(a + 0.6, 400, y + 200, 520, <>+ vos <span style={{color: C.orange}}>causes</span><br />en commentaire</>, C.navy, 58, MARKER)}
      </>
    );
  },
};
