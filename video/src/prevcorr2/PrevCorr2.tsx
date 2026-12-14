import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

const img = (nn: string) => (CHEMINS[nn] ? `prevcorr2/${nn}-couleur.png` : 'prevcorr2/99-couleur.png');
const D: DonneesCapsule = {
  dossier: 'prevcorr2', rubrique: 'Prévention · correction', chemins: CHEMINS, rapide: true,
  couverture: {modele: 'parcours', mots: ['Avant', 'Après'], lignes: ['Préventive', 'ou *corrective* ?'], accroche: 'Agir avant ou après le problème', badge: 'La *chronologie* d’un incident', images: [img('05'), img('14')]},
  finAt: 55.2, fin: 58.6,
  temps: [
    {at: 0.3, fin: 4.5, titre: 'Action *préventive*', lignes: ['éliminer la cause d’une', 'non-conformité *potentielle*']},
    {at: 4.6, fin: 8.3, titre: '*Avant* qu’elle survienne', lignes: ['on agit en amont,', 'sur le *risque*']},
    {at: 8.4, fin: 12.2, titre: 'Action *corrective*', lignes: ['à l’inverse,', 'après le *problème*']},
    {at: 12.3, fin: 16.2, titre: 'Non-conformité *détectée*', lignes: ['ou déjà', '*survenue*']},
    {at: 16.3, fin: 19.7, titre: 'Objectif 1 : *éviter*', lignes: ['purement et simplement', 'l’*événement*']},
    {at: 19.8, fin: 25.2, titre: 'Objectif 2 : *plus jamais*', lignes: ['un incident déjà survenu', 'ne doit pas se *répéter*']},
    {at: 25.3, fin: 28.1, titre: 'La *chronologie*', lignes: ['d’un *incident*']},
    {at: 28.2, fin: 31.1, titre: '1 · *Avant*', lignes: ['le risque est *identifié*']},
    {at: 31.2, fin: 34.1, titre: 'La *prévention* opère', lignes: ['c’est *exactement* là']},
    {at: 34.2, fin: 38.9, titre: '2 · *Jour J*', lignes: ['si le système échoue :', 'l’accident *survient*']},
    {at: 39.0, fin: 42.0, titre: '3 · *Immédiatement*', lignes: ['une action *curative*']},
    {at: 42.1, fin: 45.4, titre: 'Stopper l’*hémorragie*', lignes: ['sans encore chercher', 'les causes *profondes*']},
    {at: 45.5, fin: 49.2, titre: '4 · *Après*', lignes: ['on déploie l’action', '*corrective*']},
    {at: 49.3, fin: 51.0, titre: 'Fouiller en *profondeur*', lignes: []},
    {at: 51.0, fin: 55.0, titre: 'Zéro *récidive*', lignes: ['l’amélioration *continue*']},
  ],
};
export const PREVCORR2_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const PrevCorr2TB: React.FC = () => <CapsuleVoix d={D} />;
