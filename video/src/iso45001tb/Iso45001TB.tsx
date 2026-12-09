import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Qu'est-ce que l'ISO 45001 ? » (34 s) au format tableau blanc, sur la voix d'origine : une approche proactive en 3 étapes. */
const D: DonneesCapsule = {
  dossier: 'iso45001tb',
  rubrique: 'L’ISO 45001',
  chemins: CHEMINS,
  rapide: true,
  couverture: {
    modele: 'roles',
    mots: ['Évaluer les dangers', 'Prévenir', 'Améliorer'],
    lignes: ['étapes de', 'l’*ISO 45001*'],
    accroche: 'Une sécurité proactive',
    badge: '*Un cycle* sans fin',
    images: CHEMINS['01'] ? ['iso45001tb/01-couleur.png'] : ['iso45001tb/99-couleur.png'],
  },
  finAt: 34.3,
  fin: 37.3,
  temps: [
    {at: 0.2, fin: 5.7, titre: 'ISO 45001', lignes: ['une approche *proactive*', 'de la *sécurité*']},
    {at: 5.7, fin: 10.5, titre: 'Changer de regard', lignes: ['plus qu’une simple', 'question de *procédure*']},
    {at: 10.5, fin: 13.8, titre: 'Une culture', lignes: ['un changement de *culture*', 'd’entreprise']},
    {at: 13.8, fin: 18.8, titre: '3 piliers', lignes: ['*3 étapes* super logiques']},
    {at: 18.8, fin: 21.9, titre: '1 · Évaluer', lignes: ['les *dangers*']},
    {at: 21.9, fin: 24.1, titre: 'La question', lignes: ['qu’est-ce qui pourrait', '*mal tourner* ici ?']},
    {at: 24.1, fin: 28.0, titre: '2 · Prévenir', lignes: ['des *mesures* pour', '*empêcher* ça']},
    {at: 28.0, fin: 30.3, titre: '3 · Améliorer', lignes: ['la plus *importante*']},
    {at: 30.3, fin: 31.7, titre: 'Toujours mieux', lignes: ['faire *mieux*']},
    {at: 31.7, fin: 34.3, titre: 'Un cycle sans fin', lignes: ['quête permanente', 'd’*amélioration*']},
  ],
};
export const ISO45001TB_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const Iso45001TB: React.FC = () => <CapsuleVoix d={D} />;
