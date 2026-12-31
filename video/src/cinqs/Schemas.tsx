import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Schema} from '../wbpremium/CapsulePremium';
import {C, MARKER, MAIN_LEVEE, Pop, Trace, cercle, fleche, rect} from '../wbpremium/Premium';

/** Schémas tracés à la main pour « Le 5S » (structure de la vidéo de référence : escalier Lean, jauges, roue des 5 étapes). */
const ech = (budget: number, nominal: number, n: number) => Math.min(1, Math.max(0.15, (budget - 0.07 * n) / nominal));
const BLEU = '#2D6FD8';
export const ETAPES: {n: string; fr: string; en: string; c: string}[] = [
  {n: '1S', fr: 'Trier', en: 'Sort', c: C.rouge},
  {n: '2S', fr: 'Ranger', en: 'Set in order', c: C.vert},
  {n: '3S', fr: 'Nettoyer', en: 'Shine', c: BLEU},
  {n: '4S', fr: 'Standardiser', en: 'Standardize', c: C.orange},
  {n: '5S', fr: 'Suivre', en: 'Sustain', c: C.navy},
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
const boite = (x: number, y: number) => `${rect(x, y, 200, 120, 14)} M${x + 60},${y} V${y - 40} H${x + 140} V${y} M${x},${y + 45} H${x + 200}`;
const marches = (x0: number, y0: number, n: number, dx: number, dy: number) => {
  let d = `M${x0},${y0}`;
  for (let i = 0; i < n; i++) d += ` h${dx} v${-dy}`;
  return d;
};

/** Aiguille de jauge qui monte. */
const Aiguille: React.FC<{at: number; cx: number; cy: number; r: number; de: number; a: number; c: string}> = ({at, cx, cy, r, de, a, c}) => {
  const t = useCurrentFrame() / 30;
  const ang = interpolate(t, [at, at + 1.1], [de, a], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (t < at - 0.3) return null;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1080} height={1920}>
      <line x1={cx} y1={cy} x2={cx + r * Math.cos((ang * Math.PI) / 180)} y2={cy + r * Math.sin((ang * Math.PI) / 180)} stroke={c} strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={c} />
    </svg>
  );
};

/** Roue des 5 étapes ; n = étape mise en avant (0 = toutes). */
const roue = (n: number): Schema => (q, y, b) => {
  const k = ech(b, n ? 1.1 : 2.4, n ? 2 : 6);
  const cx = 540;
  const cy = y + 330;
  const R = 300;
  const pt = (r: number, a: number) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)},${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  const a0 = (i: number) => -90 + i * 72 - 36;
  const rayons = [0, 1, 2, 3, 4].map((i) => `M${pt(90, a0(i))} L${pt(R, a0(i))}`).join(' ');
  const contour = `${cercle(cx, cy, R)} ${cercle(cx, cy, 90)}`;
  const aC = q.t(0, (n ? 0.5 : 0.9) * k, contour);
  const aR = q.t(0, (n ? 0.3 : 0.6) * k, rayons);
  const out: React.ReactNode[] = [<Trace key="c" d={contour} at={aC} duree={(n ? 0.5 : 0.9) * k} c={C.graphite} ep={7} />, <Trace key="r" d={rayons} at={aR} duree={(n ? 0.3 : 0.6) * k} c={C.graphite} ep={5} />];
  out.push(lab(aC + 0.3, cx - 90, cy - 40, 180, '5S', C.vert, 70, MARKER));
  ETAPES.forEach((e, i) => {
    const am = a0(i) + 36;
    const lx = cx + 200 * Math.cos((am * Math.PI) / 180);
    const ly = cy + 200 * Math.sin((am * Math.PI) / 180);
    const on = n === 0 || n === i + 1;
    if (n === i + 1) {
      const sect = `M${pt(92, a0(i))} L${pt(R - 2, a0(i))} A${R - 2},${R - 2} 0 0,1 ${pt(R - 2, a0(i) + 72)} L${pt(92, a0(i) + 72)} A92,92 0 0,0 ${pt(92, a0(i))} Z`;
      const aS = q.t(0, 0.45 * k, sect);
      out.push(<Trace key={`s${i}`} d={sect} at={aS} duree={0.45 * k} c={e.c} ep={9} remplir={`${e.c}33`} />);
    }
    const at = n === 0 ? aR + 0.25 * k + i * 0.18 * k : aR + 0.2;
    out.push(lab(at, lx - 110, ly - 46, 220, <>{e.n}<br /><span style={{fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: on ? 34 : 28}}>{e.fr}</span></>, on ? e.c : '#B8B8B4', on && n ? 56 : 46, MARKER));
  });
  if (n) {
    const e = ETAPES[n - 1];
    out.push(lab(aR + 0.9 * k, 90, cy + R + 50, 900, `${e.n} · ${e.en}`, e.c, 64, MARKER));
  }
  return <>{out}</>;
};

export const SCHEMAS: Record<string, Schema> = {
  /** Boîte à outils 5S au pied d'un escalier vert qui monte vers le Lean management. */
  escalier: (q, y, b) => {
    const k = ech(b, 1.8, 3);
    const esc = marches(300, y + 560, 7, 80, 60);
    const fl = fleche(860, y + 140, 940, y + 40, 50);
    const bx = boite(70, y + 470);
    const aB = q.t(0, 0.5 * k, bx);
    const aE = q.t(0, 0.9 * k, esc);
    const aF = q.t(0, 0.3 * k, fl);
    return (
      <>
        <Trace d={bx} at={aB} duree={0.5 * k} c={C.graphite} ep={7} remplir="#F39A3233" />
        {lab(aB + 0.3, 70, y + 518, 200, '5S', C.rouge, 56, MARKER)}
        <Trace d={esc} at={aE} duree={0.9 * k} c={C.vert} ep={14} />
        <Trace d={fl} at={aF} duree={0.3 * k} c={C.vert} ep={14} />
        {lab(aF + 0.2, 560, y + 40, 330, <>Lean<br />management</>, C.navy, 54, MARKER)}
      </>
    );
  },

  /** Tous les secteurs : industrie, logistique, distribution, restauration, administratif. */
  secteurs: (q, y, b) => {
    const k = ech(b, 1.6, 6);
    const items: [string, string][] = [
      ['usine', 'Industrie'],
      ['camion', 'Logistique'],
      ['chariot', 'Distribution'],
      ['cuisinier', 'Restauration'],
      ['ordinateur', 'Administratif'],
    ];
    const out: React.ReactNode[] = [];
    items.forEach(([ic, nom], i) => {
      const cx = 160 + i * 190;
      const cy = y + 330 - (i % 2) * 150;
      const d = cercle(cx, cy, 80);
      const a = q.t(0, 0.28 * k, d);
      out.push(<Trace key={i} d={d} at={a} duree={0.28 * k} c={C.vert} ep={7} />);
      out.push(emoji(a + 0.15, ic, cx, cy, 100));
      out.push(lab(a + 0.25, cx - 100, cy + 92, 200, nom, C.graphite, 32));
    });
    return <>{out}</>;
  },

  /** Deux jauges qui montent : efficacité et environnement de travail. */
  jauges: (q, y, b) => {
    const k = ech(b, 1.2, 4);
    const g = (cx: number) => `M${cx - 190},${y + 340} A190,190 0 0,1 ${cx + 190},${y + 340}`;
    const aG1 = q.t(0, 0.4 * k, g(290));
    const aG2 = q.t(0, 0.4 * k, g(790));
    const zone = (cx: number, c: string, a0: number, a1: number, at: number, key: string) => {
      const p = (a: number) => `${cx + 160 * Math.cos((a * Math.PI) / 180)},${y + 340 + 160 * Math.sin((a * Math.PI) / 180)}`;
      return <Trace key={key} d={`M${p(a0)} A160,160 0 0,1 ${p(a1)}`} at={at} duree={0.25} c={c} ep={22} />;
    };
    return (
      <>
        <Trace d={g(290)} at={aG1} duree={0.4 * k} c={C.graphite} ep={7} />
        <Trace d={g(790)} at={aG2} duree={0.4 * k} c={C.graphite} ep={7} />
        {[290, 790].map((cx, i) => (
          <React.Fragment key={cx}>
            {zone(cx, C.rouge, 180, 240, (i ? aG2 : aG1) + 0.2, `r${i}`)}
            {zone(cx, C.orange, 240, 300, (i ? aG2 : aG1) + 0.3, `o${i}`)}
            {zone(cx, C.vert, 300, 360, (i ? aG2 : aG1) + 0.4, `v${i}`)}
            <Aiguille at={aG2 + 0.6 + i * 0.3} cx={cx} cy={y + 340} r={140} de={200} a={335} c={C.navy} />
          </React.Fragment>
        ))}
        {lab(aG1 + 0.5, 90, y + 380, 400, 'Efficacité', C.navy, 44, MARKER)}
        {lab(aG2 + 0.5, 590, y + 380, 400, <>Environnement<br />de travail</>, C.navy, 44, MARKER)}
      </>
    );
  },

  roue: roue(0),
  roue1: roue(1),
  roue2: roue(2),
  roue3: roue(3),
  roue4: roue(4),
  roue5: roue(5),

  /** Près / loin selon la fréquence d'utilisation. */
  frequence: (q, y, b) => {
    const k = ech(b, 1.2, 3);
    const cx = 540;
    const cy = y + 330;
    const c1 = cercle(cx, cy, 150);
    const c2 = cercle(cx, cy, 300);
    const a1 = q.t(0, 0.45 * k, c1);
    const a2 = q.t(0, 0.6 * k, c2);
    return (
      <>
        <Trace d={c2} at={a2} duree={0.6 * k} c="#B8B8B4" ep={7} remplir="#B8B8B418" />
        <Trace d={c1} at={a1} duree={0.45 * k} c={C.vert} ep={9} remplir="#16865322" />
        {emoji(a1 + 0.2, 'ouvrier', cx, cy, 130)}
        {emoji(a1 + 0.4, 'cle', cx - 105, cy - 70, 62)}
        {emoji(a1 + 0.5, 'tournevis', cx + 100, cy + 60, 62)}
        {emoji(a2 + 0.4, 'colis', cx - 230, cy - 170, 70)}
        {emoji(a2 + 0.5, 'classeur', cx + 225, cy + 175, 70)}
        {lab(a1 + 0.6, 90, cy + 320, 900, <>Au quotidien : <span style={{color: C.vert}}>à portée de main</span></>, C.graphite, 40)}
        {lab(a2 + 0.8, 90, cy + 380, 900, <>Peu utilisés : <span style={{color: '#8A8A86'}}>rangement secondaire</span></>, C.graphite, 40)}
      </>
    );
  },

  /** Diffuser des consignes : document de règles à cocher + poste modèle. */
  consignes: (q, y, b) => {
    const k = ech(b, 1.4, 5);
    const doc = rect(120, y + 40, 360, 470, 20);
    const lignes = [0, 1, 2, 3].map((i) => `M${230},${y + 130 + i * 95} H${430}`).join(' ');
    const coches = [0, 1, 2, 3].map((i) => `M${160},${y + 130 + i * 95} l14,16 l26,-34`).join(' ');
    const aD = q.t(0, 0.4 * k, doc);
    const aL = q.t(0, 0.4 * k, lignes);
    const aCo = q.t(0, 0.5 * k, coches);
    const cadre = rect(560, y + 90, 400, 400, 20);
    const aCa = q.t(0, 0.4 * k, cadre);
    return (
      <>
        <Trace d={doc} at={aD} duree={0.4 * k} c={C.navy} ep={7} />
        <Trace d={lignes} at={aL} duree={0.4 * k} c={C.graphite} ep={6} />
        <Trace d={coches} at={aCo} duree={0.5 * k} c={C.vert} ep={9} />
        <Trace d={cadre} at={aCa} duree={0.4 * k} c={C.orange} ep={8} />
        <Pop at={aCa + 0.3} style={{left: 575, top: y + 105, width: 370, height: 370}}>
          <Img src={staticFile('cinqs/09-couleur.png')} style={{width: 370, height: 370, borderRadius: 12}} />
        </Pop>
        {lab(aD + 0.3, 90, y + 540, 420, 'Les règles', C.navy, 44, MARKER)}
        {lab(aCa + 0.4, 540, y + 540, 440, 'Le poste modèle', C.orange, 44, MARKER)}
      </>
    );
  },
};
