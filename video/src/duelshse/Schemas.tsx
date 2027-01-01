import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Schema} from '../wbpremium/CapsulePremium';
import {Ecrit, MARKER, MAIN_LEVEE, Pop, Trace, cercle, rect} from '../wbpremium/Premium';

/** Schémas « 3 duels de métiers HSE » — marqueur noir, bleu marine et jaune (charte de la demande), synchronisés sur la voix. */
export const N = '#0E2A5C';
export const J = '#F2B705';
export const K = '#151515';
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
const coche = (x: number, y: number, k = 1) => `M${x},${y} l${18 * k},${20 * k} l${36 * k},${-46 * k}`;

type Cote = {nom: string[]; sous: string; img: string; t: number};
/** Duel : deux cercles tracés, nom de chaque métier au moment où la voix le présente, VS jaune, « Quelle différence ? ». */
const duel = (at0: number, a: Cote, b: Cote, tq: number): Schema => (q, y) => {
  const out: React.ReactNode[] = [];
  [a, b].forEach((m, k) => {
    const cx = k ? 790 : 290;
    const cy = y + 290;
    const d = cercle(cx, cy, 200);
    const at = q.t(m.t - at0, 0.45, d);
    out.push(<Trace key={`c${k}`} d={d} at={at} duree={0.45} c={K} ep={8} remplir={k ? '#F2B70518' : '#0E2A5C10'} remplirA={at + 0.4} />);
    out.push(
      <Pop key={`i${k}`} at={at + 0.3} style={{left: cx - 185, top: cy - 185, width: 370, height: 370, borderRadius: 185, overflow: 'hidden'}}>
        <Img src={staticFile(`${m.img}-trait.png`)} style={{width: 370, height: 370, objectFit: 'cover'}} />
      </Pop>,
    );
    out.push(lab(at + 0.35, cx - 250, cy + 225, 500, m.nom.map((s, j) => <div key={j}>{s}</div>), N, 54, MARKER));
    out.push(lab(at + 0.6, cx - 250, cy + 225 + m.nom.length * 60 + 10, 500, m.sous, '#7A7A76', 32, MAIN_LEVEE, {fontStyle: 'italic'}));
  });
  const vs = cercle(540, y + 290, 62);
  const aV = q.t(b.t - at0 + 0.5, 0.3, vs);
  out.push(<Trace key="vs" d={vs} at={aV} duree={0.3} c={J} ep={8} remplir={J} remplirA={aV + 0.2} />);
  out.push(lab(aV + 0.2, 480, y + 254, 120, 'VS', N, 56, MARKER));
  return <>{out}</>;
};

/** Cartes numérotées avec icône, chacune au moment où la voix la cite. */
const cartes = (at0: number, items: [string[], string, number][], o: {coches?: boolean; note?: [string, number]} = {}): Schema => (q, y) => {
  const n = items.length;
  const pas = n >= 5 ? 205 : n === 4 ? 250 : 300;
  const h = pas - 40;
  const out: React.ReactNode[] = [];
  items.forEach(([lignes, ic, tv], k) => {
    const y0 = y + 30 + k * pas;
    const ca = rect(60, y0, 960, h, 28);
    const a = q.t(tv - at0, 0.22, ca);
    out.push(<Trace key={`c${k}`} d={ca} at={a} duree={0.22} c={K} ep={6} />);
    const bande = `M72,${y0 + 24} V${y0 + h - 24}`;
    out.push(<Trace key={`b${k}`} d={bande} at={a + 0.25} duree={0.15} c={J} ep={14} />);
    out.push(emoji(a + 0.2, ic, 165, y0 + h / 2, Math.min(110, h - 40)));
    const lh = 40 * 1.22;
    const w = q.e(tv - at0 + 0.1, lignes, 40, y0 + h / 2 - (lh * lignes.length) / 2 - 4, {x: 250}, 34, 'main');
    out.push(<Ecrit key={`e${k}`} w={w} c={K} accent={N} />);
    if (o.coches) {
      const ck = coche(940, y0 + h / 2 + 4, 1);
      const aC = q.t(0, 0.2, ck);
      out.push(<Trace key={`k${k}`} d={ck} at={aC} duree={0.2} c={N} ep={11} />);
    }
  });
  if (o.note) {
    const w = q.e(o.note[1] - at0, [o.note[0]], 40, y + 40 + n * pas, {cx: 540}, 22, 'main');
    out.push(<Ecrit key="note" w={w} c="#6A6A66" accent={N} />);
  }
  return <>{out}</>;
};

/** Aiguille de cadran qui monte. */
const Aiguille: React.FC<{at: number; cx: number; cy: number; r: number}> = ({at, cx, cy, r}) => {
  const t = useCurrentFrame() / 30;
  if (t < at) return null;
  const ang = interpolate(t, [at, at + 0.8], [195, 300], {extrapolateRight: 'clamp'});
  const rad = (ang * Math.PI) / 180;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1080} height={1920}>
      <line x1={cx} y1={cy} x2={cx + r * Math.cos(rad)} y2={cy + r * Math.sin(rad)} stroke={N} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={11} fill={N} />
    </svg>
  );
};

export const SCHEMAS: Record<string, Schema> = {
  duel1: duel(0, {nom: ['Inspecteur', 'HSE'], sous: 'sur le terrain', img: 'responsablehse/08', t: 1.28}, {nom: ['Auditeur', 'HSE'], sous: 'le système', img: 'isobase/06', t: 3.84}, 6.16),
  duel2: duel(41.6, {nom: ['Officier', 'HSE'], sous: 'la mise en œuvre', img: 'responsablehse/09', t: 41.6}, {nom: ['Ingénieur', 'HSE'], sous: 'la technique', img: 'respqhse/02', t: 43.84}, 45.84),
  duel3: duel(82.64, {nom: ['Responsable', 'santé au travail'], sous: 'Occupational Health Officer', img: 'siglesqhse/11', t: 82.64}, {nom: ['Hygiéniste', 'industriel'], sous: 'Industrial Hygienist', img: 'respqhse/06', t: 87.2}, 90.88),

  identifier: cartes(16.08, [
    [['Les *conditions* dangereuses'], 'danger', 17.04],
    [['Les *comportements* dangereux'], 'collision', 18.56],
    [['Les *non-conformités* aux', 'procédures et exigences'], 'clipboard', 19.92],
  ]),
  criteres: cartes(30.28, [
    [['Exigences de l’*ISO 45001*'], 'diplome', 34.0],
    [['Les *réglementations*'], 'juge', 36.6],
    [['Les *procédures internes*'], 'dossier', 37.8],
    [['Les *normes* de l’organisation'], 'equerre', 39.3],
  ]),
  terrain: cartes(52.48, [
    [['Réalisation d’*inspections*'], 'loupe', 53.9],
    [['*Suivi* des travaux'], 'chantier', 55.4],
    [['Application des *procédures*'], 'clipboard', 56.64],
    [['Identification des *dangers*'], 'danger', 58.92],
    [['Surveillance de la', '*maîtrise des risques*'], 'yeux', 61.2],
  ], {coches: true}),
  ingenieur: cartes(68.92, [
    [['Évaluation des *risques*'], 'graphique', 68.92],
    [['Prévention technique', '(*engineering controls*)'], 'barriere', 71.0],
    [['Sécurité *dès la conception*', 'et dans les processus'], 'equerre', 74.6],
    [['*Recommandations techniques*', 'pour réduire les risques'], 'memo', 79.2],
  ]),
  sante: cartes(98.2, [
    [['Suivi de l’*état de santé*'], 'coeur', 98.2],
    [['Appui aux *visites médicales*'], 'stethoscope', 99.8],
    [['Analyse des *tendances sanitaires*'], 'graphique', 101.4],
    [['Prévention des', '*maladies professionnelles*'], 'pansement', 103.8],
  ], {note: ['selon ses compétences et prérogatives', 105.6]}),

  /** Mesurer l'exposition : 5 cadrans. */
  exposition: (q, y) => {
    const at0 = 118.4;
    const items: [string, string, number][] = [
      ['Bruit', 'haut-parleur', 120.7],
      ['Agents chimiques', 'eprouvette', 121.3],
      ['Contaminants de l’air', 'vent', 122.4],
      ['Stress thermique', 'thermometre', 124.4],
      ['Contraintes ergonomiques', 'courbe-dos', 125.6],
    ];
    const out: React.ReactNode[] = [];
    items.forEach(([nom, ic, tv], k) => {
      const col = k < 3 ? k : k - 3;
      const cx = k < 3 ? 190 + col * 350 : 365 + col * 350;
      const cy = y + 250 + (k < 3 ? 0 : 470);
      const arc = `M${cx - 140},${cy} A140,140 0 0,1 ${cx + 140},${cy}`;
      const a = q.t(tv - at0, 0.22, arc);
      out.push(<Trace key={`a${k}`} d={arc} at={a} duree={0.22} c={K} ep={8} />);
      const zone = `M${cx + 118 * Math.cos((300 * Math.PI) / 180)},${cy + 118 * Math.sin((300 * Math.PI) / 180)} A118,118 0 0,1 ${cx + 118},${cy}`;
      out.push(<Trace key={`z${k}`} d={zone} at={a + 0.25} duree={0.2} c={J} ep={16} />);
      out.push(<Aiguille key={`n${k}`} at={a + 0.35} cx={cx} cy={cy} r={105} />);
      out.push(emoji(a + 0.2, ic, cx, cy + 80, 86));
      out.push(lab(a + 0.15, cx - 170, cy + 130, 340, nom, N, 40, MARKER));
    });
    return <>{out}</>;
  },
};
