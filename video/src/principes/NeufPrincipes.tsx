import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Les 9 principes généraux de prévention » (48 s) au format tableau blanc, sur la voix d'origine (Code du travail, art. L4121-2). */
const D: DonneesCapsule = {
  dossier: 'principes',
  rubrique: 'Les 9 principes de prévention',
  chemins: CHEMINS,
  couverture: {modele: 'dico', mots: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], lignes: ['Les 9 principes', 'de *prévention*'], accroche: 'Code du travail · art. L4121-2', badge: '*9 principes* en 45 secondes', images: CHEMINS['01'] ? ['principes/01-couleur.png'] : ['principes/99-couleur.png']},
  finAt: 41.6,
  fin: 47.8,
  temps: [
    {at: 0.2, fin: 4.1, titre: 'Les 9 principes', lignes: ['généraux de *prévention*']},
    {at: 4.1, fin: 6.4, titre: '1 · Éviter', lignes: ['les *risques*']},
    {at: 6.4, fin: 10.6, titre: '2 · Évaluer', lignes: ['les risques qui ne peuvent', 'pas être *évités*']},
    {at: 10.6, fin: 14.1, titre: '3 · Combattre', lignes: ['les risques *à la source*']},
    {at: 14.1, fin: 17.2, titre: '4 · Adapter', lignes: ['le travail *à l’homme*']},
    {at: 17.2, fin: 21.2, titre: '5 · S’adapter', lignes: ['à l’*évolution* de la technique']},
    {at: 21.2, fin: 27.1, titre: '6 · Remplacer', lignes: ['ce qui est *dangereux*', 'par ce qui ne l’est *pas*', 'ou l’est *moins*']},
    {at: 27.1, fin: 31.0, titre: '7 · Planifier', lignes: ['la *prévention*']},
    {at: 31.0, fin: 37.4, titre: '8 · Collectif', lignes: ['la protection *collective*', 'avant la protection', '*individuelle*']},
    {at: 37.4, fin: 41.6, titre: '9 · Informer', lignes: ['donner les bonnes', '*instructions* aux travailleurs']},
  ],
};
export const PRINCIPES_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const NeufPrincipes: React.FC = () => <CapsuleVoix d={D} />;
