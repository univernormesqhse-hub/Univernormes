import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

const img = (nn: string) => (CHEMINS[nn] ? `rolesqhse/${nn}-couleur.png` : 'rolesqhse/99-couleur.png');
const D: DonneesCapsule = {
  dossier: 'rolesqhse', rubrique: 'Les métiers QHSE', chemins: CHEMINS, rapide: true,
  couverture: {modele: 'roles', mots: ['Assistant', 'Animateur', 'Chargé', 'Responsable'],
    lignes: ['fonctions', '*QHSE*'], accroche: 'Qui fait quoi ?', badge: 'Le titre ne fait *pas tout*', images: [img('04')]},
  finAt: 61.2, fin: 64.6,
  temps: [
    {at: 0.8, fin: 5.5, titre: 'L’*assistant* QHSE', lignes: ['soutien administratif', 'et *documentaire*']},
    {at: 5.6, fin: 10.9, titre: 'L’*animateur* QHSE', lignes: ['fait vivre les exigences', 'sur le *terrain*']},
    {at: 11.0, fin: 16.3, titre: 'Le *chargé* QHSE', lignes: ['pilote en autonomie', 'des dossiers *spécifiques*']},
    {at: 16.4, fin: 21.6, titre: 'Le *responsable* QHSE', lignes: ['coordonne, supervise,', 'pilote la *démarche*']},
    {at: 21.7, fin: 26.9, titre: '4 fonctions *articulées*', lignes: ['une organisation', '*réfléchie*']},
    {at: 27.0, fin: 30.5, titre: 'Une couverture *sans faille*', lignes: ['exigences normatives', 'et *opérationnelles*']},
    {at: 30.6, fin: 33.8, titre: '*Attention* !', lignes: ['pas une hiérarchie', '*rigide* ni universelle']},
    {at: 33.9, fin: 39.7, titre: 'Dans certaines *entreprises*', lignes: ['un chargé peut avoir des', 'responsabilités très *étendues*']},
    {at: 39.8, fin: 47.0, titre: 'Dans une petite *structure*', lignes: ['le responsable gère *seul*', 'tout le système']},
    {at: 47.1, fin: 51.6, titre: 'Pas seulement le *titre*', lignes: ['inscrit sur le', 'contrat de *travail*']},
    {at: 51.7, fin: 55.3, titre: 'Les *missions* confiées', lignes: ['et le degré', 'd’*autonomie*']},
    {at: 55.4, fin: 61.0, titre: 'Le vrai *pouvoir*', lignes: ['de décision et la portée', 'des *responsabilités*']},
  ],
};
export const ROLESQHSE_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const RolesQhseTB: React.FC = () => <CapsuleVoix d={D} />;
