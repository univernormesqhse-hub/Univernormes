import React from 'react';
import {Schema} from '../wbpremium/CapsulePremium';
import {C, MARKER, MAIN_LEVEE, Pop, Trace, cercle, rect} from '../wbpremium/Premium';

/** Schémas tracés à la main pour « Les 8 permis essentiels » (catégories et permis cités par la narration). */
const ech = (budget: number, nominal: number, n: number) => Math.min(1, Math.max(0.15, (budget - 0.07 * n) / nominal));
const etiq = (at: number, x: number, y: number, w: number, txt: React.ReactNode, c: string, taille = 40, police = MAIN_LEVEE) => (
  <Pop at={at} style={{left: x, top: y, width: w, textAlign: 'center', fontFamily: police, fontWeight: police === MAIN_LEVEE ? 700 : 400, fontSize: taille, lineHeight: 1.1, color: c}}>{txt}</Pop>
);
const flamme = (cx: number, cy: number, k: number) =>
  `M${cx},${cy + 90 * k} C${cx - 80 * k},${cy + 90 * k} ${cx - 90 * k},${cy + 10 * k} ${cx - 40 * k},${cy - 40 * k} C${cx - 30 * k},${cy} ${cx - 10 * k},${cy + 5 * k} ${cx - 5 * k},${cy - 20 * k} C${cx - 15 * k},${cy - 60 * k} ${cx + 10 * k},${cy - 90 * k} ${cx + 20 * k},${cy - 110 * k} C${cx + 30 * k},${cy - 60 * k} ${cx + 90 * k},${cy - 30 * k} ${cx + 80 * k},${cy + 30 * k} C${cx + 75 * k},${cy + 70 * k} ${cx + 40 * k},${cy + 90 * k} ${cx},${cy + 90 * k} Z`;
const flocon = (cx: number, cy: number, r: number) =>
  [0, 60, 120].map((a) => {
    const t = (a * Math.PI) / 180;
    const dx = Math.cos(t) * r;
    const dy = Math.sin(t) * r;
    return `M${cx - dx},${cy - dy} L${cx + dx},${cy + dy}`;
  }).join(' ') +
  ' ' +
  [0, 60, 120, 180, 240, 300].map((a) => {
    const t = (a * Math.PI) / 180;
    const px = cx + Math.cos(t) * r * 0.65;
    const py = cy + Math.sin(t) * r * 0.65;
    const b1 = t + 2.4;
    const b2 = t - 2.4;
    return `M${px},${py} L${px + Math.cos(b1) * r * 0.3},${py + Math.sin(b1) * r * 0.3} M${px},${py} L${px + Math.cos(b2) * r * 0.3},${py + Math.sin(b2) * r * 0.3}`;
  }).join(' ');
const cadenas = (cx: number, cy: number, k: number) =>
  `M${cx - 55 * k},${cy} V${cy - 50 * k} A${55 * k},${55 * k} 0 0,1 ${cx + 55 * k},${cy - 50 * k} V${cy} ` +
  rect(cx - 90 * k, cy, 180 * k, 150 * k, 22 * k) +
  ` M${cx},${cy + 55 * k} V${cy + 95 * k}`;

export const SCHEMAS: Record<string, Schema> = {
  /** Les 8 permis regroupés en 3 catégories. */
  categories: (q, y, b) => {
    const k = ech(b, 1.05, 3);
    const boites: [number, number, string, string, string[]][] = [
      [60, 300, 'Thermiques', C.rouge, ['à froid', 'à chaud']],
      [390, 300, 'Espace', C.vert, ['confinés', 'hauteur']],
      [720, 300, 'Énergies', C.navy, ['excavation', 'électricité', 'consignation', 'radiographie']],
    ];
    return (
      <>
        {boites.map(([x, w, nom, c, items], i) => {
          const d = rect(x, y + 20, w, 560, 24);
          const a = q.t(0, 0.35 * k, d);
          return (
            <React.Fragment key={i}>
              <Trace d={d} at={a} duree={0.35 * k} c={c} ep={7} />
              {etiq(a + 0.2 * k, x, y + 50, w, nom, c, 46, MARKER)}
              {items.map((it, j) => etiq(a + 0.4 * k + j * 0.08, x, y + 150 + j * 90, w, it, C.graphite, 38))}
            </React.Fragment>
          );
        })}
      </>
    );
  },

  /** Froid ≠ chaud. */
  froidchaud: (q, y, b) => {
    const k = ech(b, 1.2, 2);
    const fl = flocon(290, y + 230, 130);
    const fe = flamme(790, y + 240, 1.5);
    const a1 = q.t(0, 0.6 * k, fl);
    const a2 = q.t(0, 0.6 * k, fe);
    return (
      <>
        <Trace d={fl} at={a1} duree={0.6 * k} c={C.navy} ep={10} />
        {etiq(a1 + 0.5 * k, 140, y + 420, 300, 'à froid', C.navy, 48, MARKER)}
        {etiq(a1 + 0.6 * k, 490, y + 170, 100, '≠', C.graphite, 100, MARKER)}
        <Trace d={fe} at={a2} duree={0.6 * k} c={C.rouge} ep={10} remplir="#D9414122" />
        {etiq(a2 + 0.5 * k, 640, y + 420, 300, 'à chaud', C.rouge, 48, MARKER)}
      </>
    );
  },

  /** Les 4 derniers permis (matrice 2 × 2). */
  quatre: (q, y, b) => {
    const k = ech(b, 1.6, 4);
    const cases: [number, number, string, string][] = [
      [90, y + 20, 'Excavation', C.orange],
      [560, y + 20, 'Électricité', C.rouge],
      [90, y + 330, 'Consignation', C.navy],
      [560, y + 330, 'Radiographie', C.vert],
    ];
    return (
      <>
        {cases.map(([x, yy, nom, c], i) => {
          const d = rect(x, yy, 430, 270, 24);
          const a = q.t(0, 0.4 * k, d);
          return (
            <React.Fragment key={i}>
              <Trace d={d} at={a} duree={0.4 * k} c={c} ep={8} remplir={`${c}14`} />
              {etiq(a + 0.3 * k, x, yy + 105, 430, nom, c, 52, MARKER)}
            </React.Fragment>
          );
        })}
      </>
    );
  },

  /** Cadenas de consignation. */
  cadenas: (q, y, b) => {
    const k = ech(b, 1.0, 1);
    const d = cadenas(540, y + 230, 1.6);
    const a = q.t(0, 1.0 * k, d);
    return (
      <>
        <Trace d={d} at={a} duree={1.0 * k} c={C.rouge} ep={11} remplir="#D9414118" />
        {etiq(a + 0.8 * k, 240, y + 520, 600, 'LOTO', C.navy, 64, MARKER)}
      </>
    );
  },

  /** Plusieurs cadenas sur le même moraillon : chaque partie prenante verrouille. */
  multicadenas: (q, y, b) => {
    const k = ech(b, 1.6, 4);
    const barre = `M200,${y + 120} H880`;
    const aB = q.t(0, 0.3 * k, barre);
    const out: React.ReactNode[] = [<Trace key="b" d={barre} at={aB} duree={0.3 * k} c={C.graphite} ep={14} />];
    [C.rouge, C.orange, C.vert].forEach((c, i) => {
      const d = cadenas(300 + i * 240, y + 250, 0.95);
      const a = q.t(0, 0.4 * k, d);
      out.push(<Trace key={i} d={d} at={a} duree={0.4 * k} c={c} ep={9} remplir={`${c}20`} />);
    });
    out.push(etiq(aB + 1.3 * k, 140, y + 470, 800, 'toutes les parties prenantes', C.navy, 44));
    return <>{out}</>;
  },

  /** Symbole de rayonnement (rayons X). */
  radiation: (q, y, b) => {
    const k = ech(b, 1.2, 4);
    const cx = 540;
    const cy = y + 260;
    const secteur = (a0: number) => {
      const r1 = 60;
      const r2 = 200;
      const p = (r: number, a: number) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)},${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
      return `M${p(r1, a0)} L${p(r2, a0)} A${r2},${r2} 0 0,1 ${p(r2, a0 + 60)} L${p(r1, a0 + 60)} A${r1},${r1} 0 0,0 ${p(r1, a0)} Z`;
    };
    const ds = [-120, 0, 120].map((a) => secteur(a - 30 - 90));
    const c0 = cercle(cx, cy, 38);
    const a0 = q.t(0, 0.25 * k, c0);
    const as = ds.map((d) => q.t(0, 0.3 * k, d));
    return (
      <>
        <Trace d={c0} at={a0} duree={0.25 * k} c={C.graphite} ep={8} remplir={C.orange} />
        {ds.map((d, i) => (
          <Trace key={i} d={d} at={as[i]} duree={0.3 * k} c={C.graphite} ep={8} remplir={C.orange} />
        ))}
        {etiq(as[2] + 0.3 * k, 240, y + 500, 600, 'rayons X', C.navy, 56, MARKER)}
      </>
    );
  },

  /** Hiérarchie du contrôle des risques : 5 niveaux, le contrôle administratif au 4ᵉ rang. */
  hierarchie: (q, y, b) => {
    const k = ech(b, 1.8, 5);
    const out: React.ReactNode[] = [];
    for (let i = 0; i < 5; i++) {
      const w = 820 - i * 130;
      const x = 540 - w / 2;
      const yy = y + 20 + i * 112;
      const d = rect(x, yy, w, 96, 16);
      const fort = i === 3;
      const a = q.t(0, 0.32 * k, d);
      out.push(
        <React.Fragment key={i}>
          <Trace d={d} at={a} duree={0.32 * k} c={fort ? C.rouge : '#9A9A96'} ep={fort ? 9 : 5} remplir={fort ? '#D9414122' : undefined} />
          {etiq(a + 0.25 * k, x, yy + (fort ? 28 : 18), w, fort ? '4 · contrôle administratif' : String(i + 1), fort ? C.rouge : '#9A9A96', fort ? 31 : 44, MARKER)}
        </React.Fragment>,
      );
    }
    return <>{out}</>;
  },

  /** La procédure (squelette) et l'attention humaine (cœur). */
  coeur: (q, y, b) => {
    const k = ech(b, 1.4, 3);
    const doc = rect(130, y + 40, 300, 380, 18) + ' ' + [0, 1, 2, 3, 4].map((i) => `M170,${y + 110 + i * 60} H${390 - (i % 2) * 60}`).join(' ');
    const cx = 790;
    const cy = y + 200;
    const coeur = `M${cx},${cy + 170} C${cx - 260},${cy} ${cx - 150},${cy - 170} ${cx},${cy - 60} C${cx + 150},${cy - 170} ${cx + 260},${cy} ${cx},${cy + 170} Z`;
    const a1 = q.t(0, 0.6 * k, doc);
    const a2 = q.t(0, 0.6 * k, coeur);
    return (
      <>
        <Trace d={doc} at={a1} duree={0.6 * k} c={C.navy} ep={7} />
        {etiq(a1 + 0.5 * k, 80, y + 450, 400, 'le squelette', C.navy, 46, MARKER)}
        <Trace d={coeur} at={a2} duree={0.6 * k} c={C.rouge} ep={10} remplir="#D9414130" />
        {etiq(a2 + 0.5 * k, 590, y + 450, 400, 'le cœur battant', C.rouge, 46, MARKER)}
      </>
    );
  },
};
