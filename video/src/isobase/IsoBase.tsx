import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Cadre, Ecriture, Effaceur, Entourage, MAIN} from '../dicotb/DicoTableauBlanc';
import {Dessin, TB} from '../tableaublanc/TableauBlanc';
import {AvecCouverture, DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {DonneesCapsule, Fin, Temps} from '../tableaublanc/CapsuleVoix';
import {CHEMINS} from './chemins';

/**
 * « Les 4 normes ISO de base » en tableau récapitulatif :
 * phase 1 — la main trace la grille et écrit les 4 normes l'une sous l'autre ;
 * phase 2 — elle revient sur chaque ligne : entoure la norme, dessine son icône, écrit « = domaine »
 * puis coche ses actions au rythme de la voix. Intro et conclusion au format tableau blanc habituel.
 */
const DOS = 'isobase';
const COULEURS = ['#2F6FDB', '#2E9B3E', '#E8772E', '#8A4FD0'];

type Norme = {nom: string; at: number; sens: string; sensAt: number; actions: [string, number][]};
const NORMES: Norme[] = [
  {nom: 'ISO 9001', at: 17.6, sens: '= Management de la *qualité*', sensAt: 20.2, actions: [['Structurer les processus', 23.5], ['Maîtriser les non-conformités', 25.2], ['Suivre les indicateurs', 27.3], ['Actions correctives', 29.5], ['Amélioration continue', 31.3]]},
  {nom: 'ISO 14001', at: 34.7, sens: '= Management *environnemental*', sensAt: 37.2, actions: [['Aspects et impacts', 41.4], ['Maîtriser les déchets', 44.2], ['Prévenir les pollutions', 45.6], ['Performance environnementale', 47.1]]},
  {nom: 'ISO 45001', at: 50.9, sens: '= *Santé et sécurité* au travail', sensAt: 53.5, actions: [['Identifier les dangers', 57.3], ['Évaluer les risques', 59.3], ['Mesures de prévention', 61.5], ['Réduire accidents et maladies', 63.7]]},
  {nom: 'ISO 19011', at: 67.2, sens: '= Lignes directrices d’*audit*', sensAt: 70.4, actions: [['Programme d’audit', 74.6], ['Conduire des entretiens', 76.9], ['Preuves objectives', 78.7], ['Formuler des constats', 80.8], ['Suivre les actions correctives', 82.6]]},
];
const T0 = 11.3; // début du tableau
const T1 = 84.8; // fin du tableau
const Y0 = 400; // haut de la première ligne
const H = 330; // hauteur d'une ligne
const XC = 318; // séparation des colonnes

/** Trait à main levée (grille du tableau). */
const Trait: React.FC<{at: number; duree: number; x0: number; y0: number; x1: number; y1: number; couleur?: string; ep?: number}> = ({at, duree, x0, y0, x1, y1, couleur = '#C9C9C4', ep = 5}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <line x1={x0} y1={y0} x2={x0 + (x1 - x0) * p} y2={y0 + (y1 - y0) * p} stroke={couleur} strokeWidth={ep} strokeLinecap="round" />
    </svg>
  );
};

/** Coche verte tracée en 0,2 s. */
const Coche: React.FC<{at: number; x: number; y: number; couleur: string}> = ({at, x, y, couleur}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + 0.2, easeInOut);
  const pts: [number, number][] = [[0, 12], [9, 22], [26, 0]];
  const L1 = Math.hypot(9, 10);
  const L2 = Math.hypot(17, 22);
  const d = p * (L1 + L2);
  const fin: [number, number] = d <= L1 ? [(9 * d) / L1, 12 + (10 * d) / L1] : [9 + (17 * (d - L1)) / L2, 22 - (22 * (d - L1)) / L2];
  const poly = d <= L1 ? [pts[0], fin] : [pts[0], pts[1], fin];
  return (
    <svg width={40} height={40} style={{position: 'absolute', left: x, top: y}} viewBox="-4 -4 34 32">
      <polyline points={poly.map((q) => q.join(',')).join(' ')} fill="none" stroke={couleur} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Bandeau léger derrière la ligne active. */
const Actif: React.FC<{de: number; a: number; y: number; couleur: string}> = ({de, a, y, couleur}) => {
  const t = useT();
  if (t < de || t > a + 0.4) return null;
  const o = Math.min(prog(t, de, de + 0.3), 1 - prog(t, a, a + 0.4));
  return <div style={{position: 'absolute', left: 40, right: 40, top: y - 14, height: H - 18, borderRadius: 22, background: couleur, opacity: 0.07 * o}} />;
};

export const Tableau: React.FC = () => {
  const r = (abs: number) => abs - T0; // temps local
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <div style={{position: 'absolute', left: 60, top: 296, fontFamily: sansFont, fontWeight: 800, fontSize: 34, color: TB.etiquette}}>Les 4 normes ISO de base</div>
      {/* phase 1 : grille */}
      <Trait at={0.05} duree={0.5} x0={XC} y0={Y0 - 20} x1={XC} y1={Y0 + 4 * H - 30} />
      {[1, 2, 3].map((k) => (
        <Trait key={k} at={0.3 + k * 0.12} duree={0.4} x0={50} y0={Y0 + k * H - 24} x1={1030} y1={Y0 + k * H - 24} />
      ))}
      {NORMES.map((n, i) => {
        const y = Y0 + i * H;
        const c = COULEURS[i];
        const fin = i < 3 ? NORMES[i + 1].at - 0.3 : T1 - 0.6;
        const nn = String(i + 3).padStart(2, '0');
        const ch = CHEMINS[nn];
        const lps = Math.max(26, n.actions.reduce((a, [l]) => a + l.length, 0) / 6);
        return (
          <React.Fragment key={i}>
            <Actif de={r(n.at)} a={r(fin)} y={y} couleur={c} />
            {/* phase 1 : la norme s'écrit */}
            <Ecriture lignes={[n.nom]} at={1.1 + i * 1.25} lps={11} taille={44} y={y} x={62} couleur={c} />
            {/* phase 2 : la main revient sur la ligne */}
            <Entourage at={r(n.at)} duree={0.45} cx={62 + 116} cy={y + 27} rx={134} ry={42} />
            {ch && <Dessin id={`${DOS}n${i}`} trait={`${DOS}/${nn}-trait.png`} couleur={`${DOS}/${nn}-couleur.png`} chemin={ch} at={r(n.at) + 0.6} duree={1.3} couleurA={r(n.at) + 2.0} x={72} y={y + 80} largeur={222} main={MAIN} />}
            <Ecriture lignes={[n.sens]} at={r(n.sensAt)} lps={24} taille={36} y={y + 6} x={XC + 26} />
            {n.actions.map(([l, at], j) => (
              <React.Fragment key={j}>
                <Coche at={r(at)} x={XC + 28} y={y + 70 + j * 44} couleur={c} />
                <Ecriture lignes={[l]} at={r(at) + 0.15} lps={lps} taille={30} y={y + 66 + j * 44} x={XC + 74} couleur="#2B2B2B" />
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      })}
      <Effaceur at={T1 - T0 - 0.34} />
    </AbsoluteFill>
  );
};

const img = (nn: string) => (CHEMINS[nn] ? `${DOS}/${nn}-couleur.png` : `${DOS}/99-couleur.png`);
const D: DonneesCapsule = {
  dossier: DOS, rubrique: 'Les 4 normes ISO de base', chemins: CHEMINS, rapide: true,
  couverture: {modele: 'grille', lignes: ['Les *4 normes', 'ISO* de base'], accroche: 'Ce que tout pro QHSE doit maîtriser', badge: 'À enregistrer', images: [img('03')],
    mots: ['ISO 9001|Qualité', 'ISO 14001|Environnement', 'ISO 45001|Santé-sécurité', 'ISO 19011|Audit']},
  finAt: 106.4, fin: 109.5,
  temps: [
    {at: 0.2, fin: 5.6, titre: 'Les *4 normes ISO*', lignes: ['de base que tout professionnel', '*QHSE* doit maîtriser']},
    {at: 5.8, fin: 11.1, titre: 'Pro *QHSE* ?', lignes: ['assistant QHSE ou', 'futur *responsable* QHSE ?']},
  ],
};
// temps de conclusion, illustrations 07 à 10
const CONCLUSION = [
  {at: 85.0, fin: 89.5, titre: 'Connaître ne suffit *pas*', lignes: ['les exigences de ces normes', 'ne suffisent *pas*']},
  {at: 89.7, fin: 94.2, titre: 'Outils *opérationnels*', lignes: ['traduire les exigences', 'en *outils* concrets']},
  {at: 94.4, fin: 99.4, titre: 'Sur le *terrain*', lignes: ['les appliquer et démontrer', 'des *résultats mesurables*']},
  {at: 99.6, fin: 106.2, titre: 'De la théorie à la *pratique*', lignes: ['Universnormes QHSE', 't’accompagne dans tes *compétences*']},
];
const IMAGES_TEMPS = ['01', '02', '07', '08', '09', '10'];
const TOUS = [...D.temps, ...CONCLUSION];

export const ISOBASE_FRAMES = s(D.fin + DUREE_COUVERTURE);

export const IsoBaseTB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[...TOUS.map((t) => t.at), T0, ...NORMES.flatMap((n) => [n.at, n.sensAt, ...n.actions.map(([, a]) => a)]), D.finAt].map((at) => ({at: at + 0.05, s: 'stylo', v: 0.18})),
    ...[D.temps[0].fin, D.temps[1].fin, T1, ...CONCLUSION.slice(0, -1).map((t) => t.fin)].map((at) => ({at: at - 0.34, s: 'soft-whoosh', v: 0.18})),
  ];
  return (
    <AvecCouverture couverture={D.couverture} cadre={<Cadre />}>
      {TOUS.map((t, k) => (
        <Sequence key={k} from={s(t.at)} durationInFrames={s(t.fin - t.at)} layout="none">
          <Temps i={k} t={{...t, image: IMAGES_TEMPS[k]}} d={D} n={TOUS.length} dernier={k === TOUS.length - 1} />
        </Sequence>
      ))}
      <Sequence from={s(T0)} durationInFrames={s(T1 - T0)} layout="none">
        <Tableau />
      </Sequence>
      <Sequence from={s(D.finAt)} durationInFrames={s(D.fin - D.finAt)} layout="none">
        <Fin d={D} />
      </Sequence>
      <Audio src={staticFile(`${DOS}/voix.m4a`)} />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
