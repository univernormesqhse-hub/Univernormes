import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {s} from '../theme';
import {Cadre, Ecriture, Effaceur, Entourage, MAIN, useMesure} from '../dicotb/DicoTableauBlanc';
import {Dessin, TB} from '../tableaublanc/TableauBlanc';
import {AvecCouverture, COULEURS_9, DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {DonneesCapsule, Fin, Temps} from '../tableaublanc/CapsuleVoix';
import {CHEMINS} from './chemins';

/**
 * « 9 normes ISO incontournables » en tableau récapitulatif à 9 lignes :
 * phase 1 (pendant l'accroche) — la main trace la grille et écrit les 9 normes ;
 * phase 2 — pour chaque norme : entourage, petite icône à droite, « = domaine », puis les mots-clés au fil de la voix.
 * Fin : effaceur, 2 temps de conclusion au format habituel, devise et logo.
 */
const DOS = 'normes9';
const T0 = 0.5; // début du tableau
const T1 = 142.6; // fin du tableau
const Y0 = 385; // haut de la première ligne
const H = 148; // hauteur d'une ligne
const XC = 318; // séparation des colonnes
const XI = 922; // colonne des icônes

type Mot = [string, number];
type Norme = {nom: string; at: number; sens: string; sensAt: number; mots: Mot[]};
const NORMES: Norme[] = [
  {nom: 'ISO 9001', at: 12.8, sens: '= Management de la *qualité*', sensAt: 14.5, mots: [['Clients satisfaits', 19.6], ['Processus', 21.2], ['Amélioration continue', 23.1]]},
  {nom: 'ISO 14001', at: 25.9, sens: '= Management *environnemental*', sensAt: 27.9, mots: [['Impacts', 29.0], ['Pollution', 31.4], ['Déchets', 33.0], ['Performance', 34.4]]},
  {nom: 'ISO 45001', at: 37.1, sens: '= *Santé et sécurité* au travail', sensAt: 39.4, mots: [['Dangers', 44.9], ['Risques', 46.4], ['Accidents et maladies', 48.5]]},
  {nom: 'ISO 22000', at: 52.0, sens: '= Sécurité des *aliments*', sensAt: 53.9, mots: [['Chaîne alimentaire', 58.9], ['Dangers bio, chimiques, physiques', 61.6]]},
  {nom: 'ISO 26000', at: 67.6, sens: '= Responsabilité *sociétale*', sensAt: 69.2, mots: [['Social', 74.3], ['Environnement', 75.3], ['Éthique', 76.6], ['*Non certifiable*', 82.8]]},
  {nom: 'ISO 50001', at: 85.3, sens: '= Performance *énergétique*', sensAt: 87.0, mots: [['Consommation', 90.6], ['Usages', 92.6], ['Coûts', 94.4]]},
  {nom: 'ISO 27001', at: 96.0, sens: '= Sécurité de l’*information*', sensAt: 97.8, mots: [['Confidentialité', 104.1], ['Intégrité', 105.1], ['Disponibilité', 106.3]]},
  {nom: 'ISO 13485', at: 110.2, sens: '= *Dispositifs médicaux*', sensAt: 113.1, mots: [['Processus', 121.7], ['Exigences réglementaires', 123.2]]},
  {nom: 'ISO/IEC 17025', at: 126.2, sens: '= Compétence des *laboratoires*', sensAt: 129.7, mots: [['Impartialité', 131.7], ['Résultats fiables', 137.3], ['Confiance', 139.4]]},
];

const Trait: React.FC<{at: number; duree: number; x0: number; y0: number; x1: number; y1: number}> = ({at, duree, x0, y0, x1, y1}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <line x1={x0} y1={y0} x2={x0 + (x1 - x0) * p} y2={y0 + (y1 - y0) * p} stroke="#C9C9C4" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};

/** Bandeau léger derrière la ligne active. */
const Actif: React.FC<{de: number; a: number; y: number; couleur: string}> = ({de, a, y, couleur}) => {
  const t = useT();
  if (t < de || t > a + 0.4) return null;
  const o = Math.min(prog(t, de, de + 0.3), 1 - prog(t, a, a + 0.4));
  return <div style={{position: 'absolute', left: 36, right: 36, top: y - 10, height: H - 8, borderRadius: 18, background: couleur, opacity: 0.08 * o}} />;
};

/** Mots-clés séparés par des puces, écrits au fil de la voix, retour à la ligne automatique. */
const Mots: React.FC<{mots: Mot[]; x0: number; y0: number; largeur: number; taille: number; couleur: string; r: (a: number) => number}> = ({mots, x0, y0, largeur, taille, couleur, r}) => {
  const t = useT();
  const mesure = useMesure(taille);
  let x = x0;
  let y = y0;
  return (
    <>
      {mots.map(([m, at], k) => {
        const w = mesure(m.replace(/\*/g, '')) + 26;
        if (x > x0 && x + w > x0 + largeur) {
          x = x0;
          y += taille * 1.3;
        }
        const pos = {x, y};
        x += w + 18;
        const a = r(at);
        return (
          <React.Fragment key={k}>
            {t >= a && <div style={{position: 'absolute', left: pos.x, top: pos.y + taille * 0.36, width: 12, height: 12, borderRadius: 6, background: couleur, transform: `scale(${prog(t, a, a + 0.15)})`}} />}
            <Ecriture lignes={[m]} at={a + 0.08} lps={34} taille={taille} y={pos.y} x={pos.x + 24} couleur="#3A3A3A" />
          </React.Fragment>
        );
      })}
    </>
  );
};

const Ligne: React.FC<{n: Norme; i: number; r: (a: number) => number}> = ({n, i, r}) => {
  const y = Y0 + i * H;
  const c = COULEURS_9[i];
  const fin = i < NORMES.length - 1 ? NORMES[i + 1].at - 0.3 : T1 - 0.6;
  const nn = String(i + 1).padStart(2, '0');
  const ch = CHEMINS[nn];
  const tLabel = Math.min(40, Math.floor(268 / (n.nom.length * 0.62)));
  const wLabel = useMesure(tLabel)(n.nom);
  const lSens = n.sens.replace(/\*/g, '').length;
  const tSens = Math.min(32, Math.floor((XI - XC - 40) / (lSens * 0.64)));
  return (
    <>
      <Actif de={r(n.at)} a={r(fin)} y={y} couleur={c} />
      {/* phase 1 */}
      <Ecriture lignes={[n.nom]} at={1.2 + i * 1.15} lps={13} taille={tLabel} y={y + 6} x={58} couleur={c} />
      {/* phase 2 */}
      <Entourage at={r(n.at)} duree={0.4} cx={58 + wLabel / 2} cy={y + 6 + tLabel * 0.58} rx={wLabel / 2 + 30} ry={tLabel * 0.95} />
      {ch && <Dessin id={`${DOS}n${i}`} trait={`${DOS}/${nn}-trait.png`} couleur={`${DOS}/${nn}-couleur.png`} chemin={ch} at={r(n.at) + 0.5} duree={1.0} couleurA={r(n.at) + 1.6} x={XI} y={y + 6} largeur={118} main={MAIN} />}
      <Ecriture lignes={[n.sens]} at={r(n.sensAt)} lps={24} taille={tSens} y={y + 8} x={XC + 22} />
      <Mots mots={n.mots} x0={XC + 22} y0={y + 58} largeur={XI - XC - 40} taille={24} couleur={c} r={r} />
    </>
  );
};

export const Tableau9: React.FC = () => {
  const r = (abs: number) => abs - T0;
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <Ecriture lignes={['*9 normes ISO* incontournables']} at={0.05} lps={24} taille={50} y={300} />
      <Trait at={0.2} duree={0.6} x0={XC} y0={Y0 - 14} x1={XC} y1={Y0 + 9 * H - 20} />
      {Array.from({length: 8}, (_, k) => (
        <Trait key={k} at={0.4 + k * 0.08} duree={0.35} x0={46} y0={Y0 + (k + 1) * H - 16} x1={1034} y1={Y0 + (k + 1) * H - 16} />
      ))}
      {NORMES.map((n, i) => (
        <Ligne key={i} n={n} i={i} r={r} />
      ))}
      <Effaceur at={T1 - T0 - 0.34} />
    </AbsoluteFill>
  );
};

const D: DonneesCapsule = {
  dossier: DOS, rubrique: '9 normes ISO incontournables', chemins: CHEMINS, rapide: true,
  couverture: {modele: 'grille', lignes: ['*9 normes ISO*', 'incontournables'], accroche: 'Laquelle connais-tu déjà ?', badge: 'À enregistrer', images: [`${DOS}/01-couleur.png`],
    mots: ['ISO 9001|Qualité', 'ISO 14001|Environnement', 'ISO 45001|Santé-sécurité', 'ISO 22000|Sécurité des aliments', 'ISO 26000|RSE', 'ISO 50001|Énergie', 'ISO 27001|Sécurité de l’information', 'ISO 13485|Dispositifs médicaux', 'ISO/IEC 17025|Laboratoires']},
  finAt: 155.6, fin: 159.6,
  temps: [
    {at: 142.8, fin: 152.3, titre: 'Un objectif *commun*', lignes: ['améliorer la performance,', 'maîtriser les risques,', 'renforcer la *confiance*'], image: '10'},
    {at: 152.5, fin: 155.4, titre: 'Lesquelles connais-tu *déjà* ?', lignes: ['dis-le en commentaire'], image: '11'},
  ],
};

export const NORMES9_FRAMES = s(D.fin + DUREE_COUVERTURE);

export const Normes9TB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[T0, ...NORMES.flatMap((n) => [n.at, n.sensAt, ...n.mots.map(([, a]) => a)]), ...D.temps.map((t) => t.at), D.finAt].map((at) => ({at: at + 0.05, s: 'stylo', v: 0.18})),
    ...[T1, D.temps[0].fin].map((at) => ({at: at - 0.34, s: 'soft-whoosh', v: 0.18})),
  ];
  return (
    <AvecCouverture couverture={D.couverture} cadre={<Cadre />}>
      <Sequence from={s(T0)} durationInFrames={s(T1 - T0)} layout="none">
        <Tableau9 />
      </Sequence>
      {D.temps.map((t, k) => (
        <Sequence key={k} from={s(t.at)} durationInFrames={s(t.fin - t.at)} layout="none">
          <Temps i={k} t={t} d={D} n={D.temps.length} dernier={k === D.temps.length - 1} />
        </Sequence>
      ))}
      <Sequence from={s(D.finAt)} durationInFrames={s(D.fin - D.finAt)} layout="none">
        <Fin d={D} />
      </Sequence>
      <Audio src={staticFile(`${DOS}/voix.m4a`)} />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
