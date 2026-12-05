import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Les sigles importants à connaître en QHSE » (1 min) au format tableau blanc, sur la voix d'origine : 20 sigles en écriture rapide. */
const D: DonneesCapsule = {
  dossier: 'siglesqhse',
  rubrique: 'Les sigles QHSE',
  chemins: CHEMINS,
  rapide: true,
  couverture: {
    modele: 'sigles',
    mots: ['AT', 'PA', 'TF', 'TG', 'IF', 'IG', 'LTI', 'LTIR', 'TRIR', 'MTI', 'FAI', 'RWC', 'DART', 'SIF', 'SIFp', 'RCA', 'ICAM', '5 Why', 'FTA', 'JSA'],
    lignes: ['Les sigles', '*QHSE*'],
    accroche: 'à connaître absolument',
    badge: '*20 sigles* en 1 minute',
    images: CHEMINS['01'] ? ['siglesqhse/01-couleur.png'] : ['siglesqhse/99-couleur.png'],
  },
  finAt: 56.9,
  fin: 59.9,
  temps: [
    {at: 0.2, fin: 3.4, titre: 'Les sigles QHSE', lignes: ['importants à *connaître*']},
    {at: 3.4, fin: 6.2, titre: 'AT', lignes: ['*Accident* du travail']},
    {at: 6.2, fin: 7.6, titre: 'PA', lignes: ['*Presque* accident']},
    {at: 7.6, fin: 9.5, titre: 'TF', lignes: ['Taux de *fréquence*']},
    {at: 9.5, fin: 11.5, titre: 'TG', lignes: ['Taux de *gravité*']},
    {at: 11.5, fin: 13.6, titre: 'IF', lignes: ['Indice de *fréquence*']},
    {at: 13.6, fin: 15.5, titre: 'IG', lignes: ['Indice de *gravité*']},
    {at: 15.5, fin: 18.0, titre: 'LTI', lignes: ['Accident avec', '*arrêt* de travail']},
    {at: 18.0, fin: 21.2, titre: 'LTIR', lignes: ['Taux de fréquence des', 'accidents *avec arrêt*']},
    {at: 21.2, fin: 24.5, titre: 'TRIR', lignes: ['Taux d’incidence des', 'accidents *enregistrables*']},
    {at: 24.5, fin: 27.6, titre: 'MTI', lignes: ['Accident nécessitant un', '*traitement médical*']},
    {at: 27.6, fin: 30.8, titre: 'FAI', lignes: ['Accident nécessitant', 'des *premiers soins*']},
    {at: 30.8, fin: 34.0, titre: 'RWC', lignes: ['Accident avec', '*restriction* de travail']},
    {at: 34.0, fin: 38.0, titre: 'DART', lignes: ['Jours d’*absence*, de *restriction*', 'ou de *changement de poste*']},
    {at: 38.0, fin: 40.4, titre: 'SIF', lignes: ['Blessure *grave*', 'ou *mortelle*']},
    {at: 40.4, fin: 43.5, titre: 'SIFp', lignes: ['*Potentiel* de blessure', 'grave ou mortelle']},
    {at: 43.5, fin: 46.2, titre: 'RCA', lignes: ['Analyse des', '*causes racines*']},
    {at: 46.2, fin: 49.6, titre: 'ICAM', lignes: ['Méthode d’analyse des', '*causes d’incident*']},
    {at: 49.6, fin: 51.2, titre: '5 Why', lignes: ['Méthode des', '*5 pourquoi*']},
    {at: 51.2, fin: 54.5, titre: 'FTA', lignes: ['Analyse par', '*arbre des causes*']},
    {at: 54.5, fin: 56.9, titre: 'JSA', lignes: ['Analyse de *sécurité*', 'du travail']},
  ],
};
export const SIGLESQHSE_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const SiglesQhseTB: React.FC = () => <CapsuleVoix d={D} />;
