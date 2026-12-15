import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

const img = (nn: string) => (CHEMINS[nn] ? `smitb/${nn}-couleur.png` : 'smitb/99-couleur.png');
const D: DonneesCapsule = {
  dossier: 'smitb', rubrique: 'Système de management intégré', chemins: CHEMINS, rapide: true,
  couverture: {modele: 'grille', lignes: ['C’est quoi', 'un *SMI* ?'], accroche: 'La fusion des systèmes de management', badge: '4 normes · *1 cadre*', images: [img('02')],
    mots: ['ISO 9001|Qualité', 'ISO 14001|Environnement', 'ISO 45001|Santé-sécurité', 'ISO 27001|Information']},
  finAt: 38.2, fin: 41.6,
  temps: [
    {at: 0.5, fin: 4.4, titre: 'Qu’est-ce qu’un *SMI* ?', lignes: ['la *fusion* des systèmes', 'de management']},
    {at: 4.5, fin: 9.4, titre: 'Management *intégré*', lignes: ['plusieurs systèmes en un seul', 'cadre *cohérent*']},
    {at: 9.5, fin: 12.1, titre: 'ISO *9001*', lignes: ['la *qualité*']},
    {at: 12.2, fin: 14.3, titre: 'ISO *14001*', lignes: ['l’*environnement*']},
    {at: 14.4, fin: 17.6, titre: 'ISO *45001*', lignes: ['santé et *sécurité* au travail']},
    {at: 17.7, fin: 20.8, titre: 'ISO *27001*', lignes: ['sécurité de l’*information*']},
    {at: 20.9, fin: 24.5, titre: 'Fini les *silos*', lignes: ['les normes ne sont plus', 'traitées *séparément*']},
    {at: 24.6, fin: 28.4, titre: 'Une structure *commune*', lignes: ['rassemblées et gérées', '*ensemble*']},
    {at: 28.5, fin: 34.6, titre: 'Elles se *renforcent*', lignes: ['qualité · environnement ·', 'sécurité · *données*']},
    {at: 34.7, fin: 38.0, titre: 'Un cadre *unifié*', lignes: ['un seul *système*']},
  ],
};
export const SMITB_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const SmiTB: React.FC = () => <CapsuleVoix d={D} />;
