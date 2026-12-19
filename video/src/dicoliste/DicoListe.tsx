import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {s} from '../theme';
import {Cadre, Ecriture, MAIN} from '../dicotb/DicoTableauBlanc';
import {Dessin, TB} from '../tableaublanc/TableauBlanc';
import {AvecCouverture, DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from '../dicotb/chemins';
import {Sigle, TableauListe} from '../siglesliste/SiglesListe';

/**
 * « Dictionnaire de la prévention » refait au format « liste d'abréviations » (comme SiglesListe) :
 * un seul tableau de 10 sigles, la main écrit chaque définition au moment où la voix la prononce (initiales en orange).
 */
const SIGLES: Sigle[] = [
  {sigle: 'QHSE', def: ['Qualité Hygiène', 'Sécurité Environnement'], at: 0.45, fin: 4.75},
  {sigle: 'HSE', def: ['Hygiène Sécurité', 'Environnement'], at: 4.75, fin: 8.2},
  {sigle: 'SST', def: ['Santé et Sécurité', 'au Travail'], at: 8.2, fin: 11.15},
  {sigle: 'EPI', def: ['Équipement de', 'Protection Individuelle'], at: 11.15, fin: 15.35},
  {sigle: 'EPC', def: ['Équipement de', 'Protection Collective'], at: 15.35, fin: 19.1},
  {sigle: 'DUERP', def: ['Document Unique d’Évaluation', 'des Risques Professionnels'], at: 19.1, fin: 23.65},
  {sigle: 'AT', def: ['Accident du Travail'], at: 23.65, fin: 26.4},
  {sigle: 'FDS', def: ['Fiche de Données', 'de Sécurité'], at: 26.4, fin: 29.75},
  {sigle: 'RPS', def: ['Risques PsychoSociaux'], at: 29.75, fin: 32.8},
  {sigle: 'PDCA', def: ['Plan · Do · Check · Act'], at: 32.8, fin: 36.6},
];
const FIN_AT = 36.6;
const END = 40.4;
export const DICOLISTE_FRAMES = s(END + DUREE_COUVERTURE);

const Fin: React.FC = () => (
  <AbsoluteFill style={{background: TB.fond}}>
    <Ecriture lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lps={34} taille={62} y={430} />
    {CHEMINS['11'] && <Dessin id="logo" trait="dicotb/11-trait.png" couleur="dicotb/11-couleur.png" chemin={CHEMINS['11']} at={1.5} duree={1.3} x={110} y={760} largeur={860} main={MAIN} />}
  </AbsoluteFill>
);

export const DicoListeTB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[...SIGLES.map((x) => x.at), FIN_AT].map((at) => ({at: at + 0.1, s: 'stylo', v: 0.18})),
    {at: FIN_AT - 0.34, s: 'soft-whoosh', v: 0.18},
  ];
  return (
    <AvecCouverture
      couverture={{modele: 'dico', mots: ['QHSE', 'EPI', 'SST', 'DUERP', 'EPC', 'FDS', 'AT', 'RPS', 'HSE', 'PDCA'], lignes: ['Dictionnaire de', 'la *prévention*'], accroche: 'Les sigles QHSE à connaître', badge: '*10 sigles* en 40 secondes', images: ['dicotb/01-couleur.png', 'dicotb/04-couleur.png', 'dicotb/10-couleur.png']}}
      cadre={<Cadre />}
    >
      <Sequence from={0} durationInFrames={s(FIN_AT)} layout="none">
        <TableauListe tb={{debut: 0, fin: FIN_AT, sigles: SIGLES}} titre="Dictionnaire de la prévention" initiales />
      </Sequence>
      <Sequence from={s(FIN_AT)} durationInFrames={s(END - FIN_AT)} layout="none">
        <Fin />
      </Sequence>
      <Audio src={staticFile('dicotb/voix.m4a')} />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
