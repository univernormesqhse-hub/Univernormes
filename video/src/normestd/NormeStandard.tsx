import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {CHEMINS} from './chemins';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';

/** « Norme ou standard ? » (27 s) au format tableau blanc, sur la voix d'origine ; débuts calés sur la transcription. */
const D: DonneesCapsule = {
  dossier: 'normestd',
  rubrique: 'Norme ou standard ?',
  chemins: CHEMINS,
  couverture: {modele: 'duel', mots: ['NORME', 'STANDARD'], lignes: ['Norme', 'ou *standard* ?'], accroche: 'Ce n’est pas la même chose !', badge: 'De jure *ou* de facto ?', images: ['normestd/02-couleur.png', 'normestd/03-couleur.png']},
  finAt: 23.3,
  fin: 26.6,
  temps: [
    {at: 0.25, fin: 3.55, titre: 'La différence', lignes: ['entre une *norme*', 'et un *standard*']},
    {at: 3.55, fin: 8.55, titre: 'La norme', lignes: ['*Officielle*, validée par', 'un organisme comme l’*ISO*', '= *de jure*']},
    {at: 8.55, fin: 11.15, titre: 'Le standard', lignes: ['Imposé par l’*usage*', '= *de facto*']},
    {at: 11.15, fin: 16.95, titre: 'Exemple : le PDF', lignes: ['Créé par *Adobe*,', 'pas par un organisme', 'de normalisation']},
    {at: 16.95, fin: 21.0, titre: 'Adopté par tous', lignes: ['Il est devenu un', '*standard de fait*']},
    {at: 21.0, fin: 23.3, titre: 'Personne', lignes: ['ne l’a imposé', '*officiellement*']},
  ],
};
export const NORMESTD_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const NormeStandard: React.FC = () => <CapsuleVoix d={D} />;
