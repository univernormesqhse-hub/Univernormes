import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

const img = (nn: string) => (CHEMINS[nn] ? `permistravail/${nn}-couleur.png` : 'permistravail/99-couleur.png');
const D: DonneesCapsule = {
  dossier: 'permistravail', rubrique: 'Permis de travail', chemins: CHEMINS,
  couverture: {modele: 'permis', lignes: ['Opérations', 'à *risques*'], accroche: 'Le permis de travail, bouclier du terrain', badge: 'Les 4 permis essentiels', images: [img('19')],
    mots: ['Permis de feu', 'Permis de fouille', 'Espace confiné', 'Travail en hauteur']},
  finAt: 238.2, fin: 241.6,
  temps: [
    {at: 1.8, fin: 7.1, titre: 'Opérations à *risques*', lignes: ['on pourrait croire', 'à de la simple *paperasse*']},
    {at: 7.3, fin: 12.3, titre: 'Pas du *tout* !', lignes: ['c’est la ligne de fond de la', '*sécurité industrielle*'], image: '31'},
    {at: 12.5, fin: 17.4, titre: 'Dompter un *danger brut*', lignes: ['grâce à des protocoles', '*super stricts*']},
    {at: 17.6, fin: 22.9, titre: 'Une zone *sous contrôle*', lignes: ['un environnement périlleux', 'pour des travaux *complexes*']},
    {at: 23.1, fin: 30.6, titre: 'Les *permis de travail*', lignes: ['encadrent les opérations à risques', 'le mot-clé : *encadrer*']},
    {at: 30.8, fin: 34.0, titre: 'Un *bouclier* invisible', lignes: ['mais très *concret*']},
    {at: 34.2, fin: 39.5, titre: 'Une opération *dangereuse*', lignes: ['par nature', 'super *instable*']},
    {at: 39.7, fin: 44.0, titre: 'Le permis *enferme* le risque', lignes: ['pour l’empêcher', 'de *s’étendre*']},
    {at: 44.2, fin: 50.4, titre: 'Un *barrage* obligatoire', lignes: ['pas un simple conseil :', 'la *fondation* de la prévention']},
    {at: 50.6, fin: 61.8, titre: 'Un contraste *frappant*', lignes: ['le danger *chaotique*', 'face à la solution *structurée*']},
    {at: 62.0, fin: 67.2, titre: 'Porte ouverte à l’*accident*', lignes: ['le permis, c’est l’*ordre*', 'et l’*anticipation*']},
    {at: 67.3, fin: 73.0, titre: 'Une *passerelle*', lignes: ['entre la théorie sur papier', 'et la vraie vie de *chantier*']},
    {at: 73.1, fin: 79.7, titre: 'Analyser *avant* d’agir', lignes: ['la réflexion devient obligatoire', 'avant de bouger le *petit doigt*']},
    {at: 79.8, fin: 83.7, titre: 'Reprendre le *dessus*', lignes: ['sur le *danger*']},
    {at: 83.8, fin: 89.6, titre: '*4 piliers* fondamentaux', lignes: ['comment tout s’articule', 'sur le *terrain*']},
    {at: 89.8, fin: 95.8, titre: 'Les *4 permis*', lignes: ['feu · fouille', 'espace confiné · *hauteur*']},
    {at: 95.9, fin: 105.8, titre: 'Un espace *quadrillé*', lignes: ['la chaleur, le sous-sol,', 'les espaces restreints, *les airs*']},
    {at: 105.9, fin: 114.3, titre: '1 · Permis de *feu*', lignes: ['soudure, découpage :', 'travaux par *point chaud*']},
    {at: 114.4, fin: 121.0, titre: 'Une seule *étincelle*…', lignes: ['peut être', '*dévastatrice*']},
    {at: 121.1, fin: 126.2, titre: 'Avant la moindre *flamme*', lignes: ['zone purgée de tout', 'produit *inflammable*']},
    {at: 126.3, fin: 131.6, titre: 'Extincteur et *surveillance*', lignes: ['pour éviter la', '*catastrophe*']},
    {at: 131.7, fin: 140.9, titre: 'Le danger *souterrain*', lignes: ['aussi critique que', 'ce qu’on *voit*']},
    {at: 141.1, fin: 148.6, titre: '2 · Permis de *fouille*', lignes: ['creuser à l’aveugle : un *câble*', 'haute tension, une conduite de *gaz*']},
    {at: 148.8, fin: 155.1, titre: '*Cartographie* précise', lignes: ['une méthode stricte avant', 'le premier coup de *pelle*']},
    {at: 155.2, fin: 164.3, titre: '3 · Espace *confiné*', lignes: ['au-delà du visible :', 'une menace *insidieuse*']},
    {at: 164.5, fin: 174.1, titre: 'Cuve, *silo*…', lignes: ['air *toxique*, oxygène qui manque,', 'sortie *difficile*']},
    {at: 174.2, fin: 183.6, titre: 'Encadrement *absolu*', lignes: ['contrôle de l’air, ventilation,', '*sauveteurs* à l’extérieur']},
    {at: 183.8, fin: 191.5, titre: '4 · Travail en *hauteur*', lignes: ['la moindre *chute*', 'peut être fatale']},
    {at: 191.7, fin: 200.8, titre: 'Tout est *inspecté*', lignes: ['harnais, échafaudages,', '*lignes de vie*']},
    {at: 201.0, fin: 208.8, titre: 'Le dispositif est *complet*', lignes: ['feu · sous-sol ·', 'enfermement · *altitude*']},
    {at: 209.0, fin: 216.3, titre: 'Un danger *inévitable*', lignes: ['les opérations à risques', 'font partie du *décor*']},
    {at: 216.4, fin: 222.5, titre: 'Toujours bien *encadrées* ?', lignes: ['des permis impeccables', 'sur *papier*…']},
    {at: 222.6, fin: 229.6, titre: 'Rigueur *implacable*', lignes: ['chaque jour,', 'à chaque *minute*']},
    {at: 229.8, fin: 238.0, titre: '*Vigilance* permanente', lignes: ['un bout de papier ou', 'une vraie *garantie* ?']},
  ],
};
export const PERMISTRAVAIL_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const PermisTravailTB: React.FC = () => <CapsuleVoix d={D} />;
