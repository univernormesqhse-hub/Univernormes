import React from 'react';
import {Schema} from '../wbpremium/CapsulePremium';
import {C, Ecrit, FileMain, MARKER, MAIN_LEVEE, Pop, Trace, cercle, fleche, rect} from '../wbpremium/Premium';

/** Schémas tracés à la main pour la matrice des risques 4 × 4 (valeurs reprises de la capsule source). */

const echelleT = (budget: number, nominal: number, n: number) => Math.min(1, Math.max(0.15, (budget - 0.07 * n) / nominal));
const couleur = (v: number) => (v <= 3 ? C.vert : v <= 6 ? '#E8B43A' : v <= 9 ? C.orange : C.rouge);

/** Grille 4 × 4 : lignes tracées, cases colorées avec P × G, axes Probabilité (vertical) et Gravité (horizontal). */
const grille = (q: FileMain, y: number, budget: number, surligne: boolean) => {
  const cote = 140;
  const gx = 540 - 2 * cote + 30;
  const gy = y + 20;
  const k = echelleT(budget, surligne ? 1.5 : 1.1, surligne ? 2 : 1);
  const lignes = [0, 1, 2, 3, 4].map((i) => `M${gx},${gy + i * cote} H${gx + 4 * cote}`).join(' ') + ' ' + [0, 1, 2, 3, 4].map((i) => `M${gx + i * cote},${gy} V${gy + 4 * cote}`).join(' ');
  const aG = q.t(0, 1.1 * k, lignes);
  const aS = surligne ? q.t(0, 0.4 * k, rect(gx + 3 * cote - 8, gy + cote - 8, cote + 16, cote + 16, 14)) : 0;
  const cases = [];
  for (let p = 1; p <= 4; p++)
    for (let g = 1; g <= 4; g++) {
      const v = p * g;
      const at = aG + 0.15 + ((p - 1) * 4 + (g - 1)) * (0.9 * k / 16);
      const x = gx + (g - 1) * cote;
      const yy = gy + (4 - p) * cote;
      const fort = surligne && p === 3 && g === 4;
      cases.push(
        <Pop key={`${p}-${g}`} at={at} style={{left: x + 6, top: yy + 6, width: cote - 12, height: cote - 12, borderRadius: 14, background: couleur(v), opacity: surligne && !fort ? 0.35 : 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MARKER, fontSize: fort ? 64 : 52, color: '#fff'}}>
          {v}
        </Pop>,
      );
    }
  return (
    <>
      <Trace d={lignes} at={aG} duree={1.1 * k} c={C.graphite} ep={5} />
      {cases}
      {[1, 2, 3, 4].map((n) => (
        <Pop key={`p${n}`} at={aG + 0.2} style={{left: gx - 52, top: gy + (4 - n) * cote + cote / 2 - 30, fontFamily: MARKER, fontSize: 42, color: C.navy}}>{n}</Pop>
      ))}
      {[1, 2, 3, 4].map((n) => (
        <Pop key={`g${n}`} at={aG + 0.2} style={{left: gx + (n - 1) * cote + cote / 2 - 12, top: gy + 4 * cote + 8, fontFamily: MARKER, fontSize: 42, color: C.rouge}}>{n}</Pop>
      ))}
      <Pop at={aG + 0.3} style={{left: gx - 205, top: gy + 2 * cote - 24, width: 220, textAlign: 'center', transform: 'rotate(-90deg)', fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 36, color: C.navy}}>Probabilité ↑</Pop>
      <Pop at={aG + 0.3} style={{left: gx, top: gy + 4 * cote + 64, width: 4 * cote, textAlign: 'center', fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 36, color: C.rouge}}>Gravité →</Pop>
      {surligne && <Trace d={rect(gx + 3 * cote - 8, gy + cote - 8, cote + 16, cote + 16, 14)} at={aS} duree={0.4 * k} c={C.rouge} ep={9} />}
    </>
  );
};

export const SCHEMAS: Record<string, Schema> = {
  matrice: (q, y, b) => grille(q, y, b, false),
  calcul: (q, y, b) => grille(q, y, b, true),

  /** Deux axes : la probabilité (↑) et la gravité (→). */
  criteres: (q, y, b) => {
    const k = echelleT(b, 2.6, 4);
    const x0 = 230;
    const y0 = y + 560;
    const fV = fleche(x0, y0, x0, y + 60, 40);
    const fH = fleche(x0, y0, x0 + 640, y0, 40);
    const aV = q.t(0, 0.45 * k, fV);
    const lP = q.e(0, ['*1* · Probabilité'], 48, y + 40, {x: x0 + 40}, 16 / k);
    const aH = q.t(0, 0.45 * k, fH);
    const lG = q.e(0, ['*2* · Gravité'], 48, y0 + 30, {x: x0 + 260}, 16 / k);
    return (
      <>
        <Trace d={fV} at={aV} duree={0.45 * k} c={C.navy} ep={10} />
        <Ecrit w={lP} c={C.navy} accent={C.vert} />
        <Trace d={fH} at={aH} duree={0.45 * k} c={C.rouge} ep={10} />
        <Ecrit w={lG} c={C.rouge} accent={C.vert} />
      </>
    );
  },

  /** Échelle de 1 à 4 (cases empilées). */
  echelle: (q, y, b) => {
    const k = echelleT(b, 1.6, 4);
    const out: React.ReactNode[] = [];
    [1, 2, 3, 4].forEach((n) => {
      const yy = y + 40 + (4 - n) * 150;
      const d = rect(390, yy, 300, 120, 20);
      const a = q.t(0, 0.4 * k, d);
      out.push(
        <React.Fragment key={n}>
          <Trace d={d} at={a} duree={0.4 * k} c={couleur(n * 4 - 2)} ep={8} remplir={couleur(n * 4 - 2)} remplirA={a + 0.4 * k} />
          <Pop at={a + 0.4 * k} style={{left: 390, top: yy + 18, width: 300, textAlign: 'center', fontFamily: MARKER, fontSize: 70, color: '#fff'}}>{n}</Pop>
        </React.Fragment>,
      );
    });
    return <>{out}</>;
  },

  /** P × G = niveau de risque. */
  formule: (q, y, b) => {
    const k = echelleT(b, 1.8, 3);
    const cP = cercle(270, y + 200, 110);
    const cG = cercle(810, y + 200, 110);
    const aP = q.t(0, 0.4 * k, cP);
    const aG = q.t(0, 0.4 * k, cG);
    return (
      <>
        <Trace d={cP} at={aP} duree={0.4 * k} c={C.navy} ep={9} />
        <Pop at={aP + 0.3 * k} style={{left: 160, top: y + 135, width: 220, textAlign: 'center', fontFamily: MARKER, fontSize: 110, color: C.navy}}>P</Pop>
        <Pop at={aP + 0.4 * k} style={{left: 480, top: y + 140, width: 120, textAlign: 'center', fontFamily: MARKER, fontSize: 100, color: C.graphite}}>×</Pop>
        <Trace d={cG} at={aG} duree={0.4 * k} c={C.rouge} ep={9} />
        <Pop at={aG + 0.3 * k} style={{left: 700, top: y + 135, width: 220, textAlign: 'center', fontFamily: MARKER, fontSize: 110, color: C.rouge}}>G</Pop>
        <Pop at={aG + 0.35 * k} style={{left: 0, right: 0, top: y + 370, textAlign: 'center', fontFamily: MARKER, fontSize: 64, color: C.navy}}>
          = <span style={{color: C.orange}}>niveau de risque</span>
        </Pop>
      </>
    );
  },

  /** Probabilité 3, gravité 4. */
  notes: (q, y, b) => {
    const k = echelleT(b, 1.4, 2);
    const cP = cercle(310, y + 210, 125);
    const cG = cercle(770, y + 210, 125);
    const aP = q.t(0, 0.45 * k, cP);
    const aG = q.t(0, 0.45 * k, cG);
    return (
      <>
        <Trace d={cP} at={aP} duree={0.45 * k} c={C.navy} ep={10} />
        <Pop at={aP + 0.35 * k} style={{left: 185, top: y + 120, width: 250, textAlign: 'center', fontFamily: MARKER, fontSize: 140, color: C.navy}}>3</Pop>
        <Pop at={aP + 0.35 * k} style={{left: 160, top: y + 350, width: 300, textAlign: 'center', fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 42, color: C.navy}}>Probabilité</Pop>
        <Trace d={cG} at={aG} duree={0.45 * k} c={C.rouge} ep={10} />
        <Pop at={aG + 0.35 * k} style={{left: 645, top: y + 120, width: 250, textAlign: 'center', fontFamily: MARKER, fontSize: 140, color: C.rouge}}>4</Pop>
        <Pop at={aG + 0.35 * k} style={{left: 620, top: y + 350, width: 300, textAlign: 'center', fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 42, color: C.rouge}}>Gravité</Pop>
      </>
    );
  },
};
