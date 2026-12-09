import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Danger ou risque ? » (34 s) au format tableau blanc, sur la voix d'origine. */
const img = (nn: string) => (CHEMINS[nn] ? `dangerrisque/${nn}-couleur.png` : 'dangerrisque/99-couleur.png');
const D: DonneesCapsule = {
  dossier: 'dangerrisque',
  rubrique: 'Danger ou risque ?',
  chemins: CHEMINS,
  rapide: true,
  couverture: {modele: 'duel', mots: ['DANGER', 'RISQUE'], lignes: ['Danger', 'ou *risque* ?'], accroche: 'Deux concepts bien distincts', badge: 'Une nuance *cruciale*', images: [img('03'), img('06')]},
  finAt: 34.3,
  fin: 37.3,
  temps: [
    {at: 0.2, fin: 6.2, titre: 'Danger ou risque ?', lignes: ['souvent utilisés de', 'manière *interchangeable*']},
    {at: 6.2, fin: 9.4, titre: 'Au travail', lignes: ['deux concepts', 'bien *distincts*']},
    {at: 9.4, fin: 13.3, titre: 'Le danger', lignes: ['la chose elle-même :', 'une propriété *intrinsèque*']},
    {at: 13.3, fin: 16.6, titre: 'Exemples', lignes: ['l’*électricité*,', 'un *escalier*']},
    {at: 16.6, fin: 18.6, titre: 'Ils existent', lignes: ['un fait *indéniable*']},
    {at: 18.6, fin: 22.9, titre: 'Le risque', lignes: ['l’événement *potentiel*', 'quand on y est *exposé*']},
    {at: 22.9, fin: 24.8, titre: 'L’électrocution', lignes: ['en changeant une *ampoule*']},
    {at: 24.8, fin: 26.4, titre: 'La chute', lignes: ['dans cet *escalier*']},
    {at: 26.4, fin: 31.8, titre: 'On évalue', lignes: ['la *probabilité* et la', '*gravité* d’une chute']},
    {at: 31.8, fin: 34.3, titre: 'À retenir', lignes: ['*danger* ≠ *risque*']},
  ],
};
export const DANGERRISQUE_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const DangerRisqueTB: React.FC = () => <CapsuleVoix d={D} />;
