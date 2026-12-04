import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « L'induction HSE en 40 secondes » au format tableau blanc, sur la voix d'origine ; illustrations reprises des capsules induction, dictionnaire et principes. */
const D: DonneesCapsule = {
  dossier: 'induction2',
  rubrique: 'L’induction HSE',
  chemins: CHEMINS,
  couverture: {modele: 'parcours', mots: ['Accueil', 'Sécurité'], lignes: ['L’induction', '*HSE*'], accroche: 'Bien commencer sur un site', badge: '*7 éléments* essentiels', images: ['induction2/01-couleur.png', 'induction2/05-couleur.png']},
  finAt: 42.6,
  fin: 45.6,
  temps: [
    {at: 0.2, fin: 7.6, titre: 'L’induction HSE', lignes: ['Introduction et *formation*', 'des *nouveaux employés*', 'et des *visiteurs*']},
    {at: 7.6, fin: 15.0, titre: 'Se familiariser', lignes: ['avec les *procédures*,', 'les *risques* et la', '*prévention* sur le site']},
    {at: 15.0, fin: 22.6, titre: 'Son objectif', lignes: ['Comprendre les *risques*', 'de son activité et travailler', 'en toute *sécurité*']},
    {at: 22.6, fin: 27.2, titre: 'Ce qu’elle aborde', lignes: ['plusieurs éléments', '*essentiels*']},
    {at: 27.2, fin: 33.1, titre: 'Règles et EPI', lignes: ['*Politiques* et procédures', 'de sécurité · *EPI* requis']},
    {at: 33.1, fin: 36.3, titre: 'Les urgences', lignes: ['*Procédures d’urgence*', 'et *premiers secours*']},
    {at: 36.3, fin: 39.5, titre: 'Les dangers', lignes: ['*Identifier* les dangers,', '*évaluer* les risques']},
    {at: 39.5, fin: 42.6, titre: 'La circulation', lignes: ['Règles de *circulation*', 'et de *sécurité* sur le site']},
  ],
};
export const INDUCTION2_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const InductionCourte: React.FC = () => <CapsuleVoix d={D} />;
