import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {s} from '../theme';
import {Dessin, TB, TitreEcrit} from '../tableaublanc/TableauBlanc';
import {CHEMINS} from './chemins';

/**
 * « Dictionnaire de la prévention » (10 sigles, 40 s) refait au format tableau blanc (skill capsule-tableau-blanc),
 * sur la voix d'origine de la vidéo UNIVERSNORMES. Chaque sigle : le sigle s'écrit au feutre, puis sa signification,
 * puis la main trace l'illustration au trait et la couleur balaie le dessin en diagonale. Fin : la devise s'écrit et
 * le logo officiel se dessine. Les illustrations NN-couleur.png se déposent dans public/dicotb/ puis
 * `python3 -I tools/prepare-tableau.py public/dicotb src/dicotb` ; tant qu'une image manque, seul le texte s'affiche.
 */
type Temps = {nn: string; at: number; fin: number; sigle: string; sens: string[]};

// Débuts calés sur la transcription de la voix (mot où le sigle est prononcé).
const TEMPS: Temps[] = [
  {nn: '01', at: 0.45, fin: 4.75, sigle: 'QHSE', sens: ['Qualité Hygiène', 'Sécurité Environnement']},
  {nn: '02', at: 4.75, fin: 8.2, sigle: 'HSE', sens: ['Hygiène Sécurité', 'Environnement']},
  {nn: '03', at: 8.2, fin: 11.15, sigle: 'SST', sens: ['Santé et Sécurité', 'au Travail']},
  {nn: '04', at: 11.15, fin: 15.35, sigle: 'EPI', sens: ['Équipement de', 'Protection Individuelle']},
  {nn: '05', at: 15.35, fin: 19.1, sigle: 'EPC', sens: ['Équipement de', 'Protection Collective']},
  {nn: '06', at: 19.1, fin: 23.65, sigle: 'DUERP', sens: ["Document Unique d'Évaluation", 'des Risques Professionnels']},
  {nn: '07', at: 23.65, fin: 26.4, sigle: 'AT', sens: ['Accident du Travail']},
  {nn: '08', at: 26.4, fin: 29.75, sigle: 'FDS', sens: ['Fiche de Données', 'de Sécurité']},
  {nn: '09', at: 29.75, fin: 32.8, sigle: 'RPS', sens: ['Risques', 'Psychosociaux']},
  {nn: '10', at: 32.8, fin: 36.6, sigle: 'PDCA', sens: ['Plan · Do', 'Check · Act']},
];
const END = 40.4;
export const DICOTB_FRAMES = s(END);

/** Un sigle : écriture du sigle, de sa signification, tracé puis colorisation de l'illustration. */
const Sigle: React.FC<{t: Temps; i: number}> = ({t, i}) => {
  const d = t.fin - t.at;
  const lps = 26;
  const finSigle = 0.05 + t.sigle.length / 14;
  const finSens = finSigle + t.sens.join('').length / lps;
  const chemin = CHEMINS[t.nn];
  const debutDessin = Math.min(finSens + 0.05, d - 2.2);
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <TitreEcrit etiquette={`Sigle ${i + 1}/10`} lignes={[t.sigle]} at={0.05} lettresParSeconde={14} taille={150} />
      <TitreEcrit etiquette="" lignes={t.sens} at={finSigle} lettresParSeconde={lps} taille={t.sens[0].length > 24 ? 50 : 60} top={390} />
      {chemin && (
        <Dessin id={`d${t.nn}`} trait={`dicotb/${t.nn}-trait.png`} couleur={`dicotb/${t.nn}-couleur.png`} chemin={chemin} at={debutDessin} duree={Math.max(1.3, d - debutDessin - 1.1)} x={140} y={640} largeur={800} />
      )}
    </AbsoluteFill>
  );
};

/** Fin : la devise s'écrit, le logo officiel se dessine puis se colorise. */
const Fin: React.FC = () => {
  const chemin = CHEMINS['11'];
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <TitreEcrit etiquette="UNIVERSNORMES" lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lettresParSeconde={30} taille={66} />
      {chemin && <Dessin id="logo" trait="dicotb/11-trait.png" couleur="dicotb/11-couleur.png" chemin={chemin} at={1.35} duree={1.2} x={90} y={760} largeur={900} />}
    </AbsoluteFill>
  );
};

export const DicoTableauBlanc: React.FC = () => (
  <AbsoluteFill style={{background: TB.fond}}>
    {TEMPS.map((t, i) => (
      <Sequence key={t.nn} from={s(t.at)} durationInFrames={s(t.fin - t.at)} layout="none">
        <Sigle t={t} i={i} />
      </Sequence>
    ))}
    <Sequence from={s(36.6)} durationInFrames={s(END - 36.6)} layout="none">
      <Fin />
    </Sequence>
    <Audio src={staticFile('dicotb/voix.m4a')} />
    <SoundDesign cues={SFX} />
  </AbsoluteFill>
);

// bruits de feutre pendant l'écriture et le tracé de chaque sigle, souffle sur chaque colorisation
const SFX: Sfx[] = [...TEMPS.map((t) => t.at), 36.6].flatMap((at) => [
  {at: at + 0.05, s: 'stylo', v: 0.18},
  {at: at + 1.2, s: 'stylo', v: 0.16},
]);
