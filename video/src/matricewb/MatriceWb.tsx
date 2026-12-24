import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {Chemin} from '../tableaublanc/TableauBlanc';
import {CapsulePremium, OptionsPremium, TempsPremiumData, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {SCHEMAS} from './Schemas';
import {CHEMINS as DR} from '../dangerrisque/chemins';
import {CHEMINS as PT} from '../permistravail/chemins';
import {CHEMINS as PR} from '../principes/chemins';
import {CHEMINS as RHSE} from '../responsablehse/chemins';

/**
 * « La matrice des risques 4 × 4 » au modèle whiteboard premium. Bande son extraite de la vidéo source
 * (public/matricewb/voix.m4a), ralentie à 88 % (voix-88.m4a). Textes repris de la narration (transcription
 * horodatée) ; valeurs de la source : échelle 1 à 4, exemple travail en hauteur P 3 × G 4 = 12, risque élevé.
 * La matrice, l'échelle et le calcul sont des schémas tracés à la main (Schemas.tsx).
 */
const ch = (pref: string, m: Record<string, Chemin>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [`${pref}/${k}`, v]));
const TEMPS: TempsPremiumData[] = [
  {at: 0.0, fin: 3.6, titre: 'Un danger…', lignes: ['peut-il mettre votre entreprise', 'en *difficulté* ?'], image: 'dangerrisque/03'},
  {at: 3.6, fin: 10.45, titre: 'Le savoir en quelques secondes', lignes: ['grâce à la', '*matrice des risques 4 × 4*'], image: 'principes/03'},
  {at: 10.45, fin: 16.3, titre: 'La matrice 4 × 4', lignes: ['un outil pour *évaluer* et *hiérarchiser*', 'les risques professionnels'], schema: 'matrice'},
  {at: 16.3, fin: 21.5, titre: 'Comment fonctionne-t-elle ?', lignes: ['deux *critères* essentiels'], schema: 'criteres'},
  {at: 21.5, fin: 28.8, titre: '1 · La probabilité', lignes: ['d’apparition du risque :', 'sa *fréquence* ou', 'sa *possibilité de survenue*'], image: 'dangerrisque/06'},
  {at: 28.8, fin: 33.1, titre: '2 · La gravité', lignes: ['des *conséquences*', 'si l’accident se produit'], image: 'dangerrisque/08'},
  {at: 33.1, fin: 38.3, titre: 'Une échelle de 1 à 4', lignes: ['pour *chaque critère*'], schema: 'echelle'},
  {at: 38.3, fin: 40.2, titre: 'Le niveau de risque', lignes: [], schema: 'formule'},
  {at: 40.2, fin: 45.1, titre: 'Exemple', lignes: ['un opérateur en *hauteur*', 'sans protection contre les *chutes*'], image: 'permistravail/28'},
  {at: 45.1, fin: 50.2, titre: 'L’évaluation', lignes: ['probabilité *3*, gravité *4*'], schema: 'notes'},
  {at: 50.2, fin: 53.7, titre: 'Le calcul', lignes: ['*3 × 4 = 12*'], schema: 'calcul'},
  {at: 53.7, fin: 58.5, titre: 'Un risque élevé', lignes: ['des mesures de *prévention*', '*prioritaires*'], image: 'principes/09'},
  {at: 58.5, fin: 64.5, titre: 'Retenez ceci', lignes: ['identifier un danger, c’est *bien*', 'évaluer le risque, c’est *mieux*'], image: 'responsablehse/07'},
  {at: 64.5, fin: 68.1, titre: 'La prévention', lignes: ['mettre en place des mesures', 'de prévention est *indispensable*'], image: 'principes/08'},
  {at: 68.1, fin: 73.8, titre: 'Et chez vous ?', lignes: ['utilisez-vous déjà', 'la *matrice 4 × 4* ?', 'dites-le en *commentaire*'], image: 'responsablehse/24'},
];
const D: DonneesCapsule = {
  dossier: 'matricewb',
  rubrique: 'Évaluation des risques',
  chemins: {...ch('dangerrisque', DR), ...ch('permistravail', PT), ...ch('principes', PR), ...ch('responsablehse', RHSE)},
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 73.8,
  fin: 78.6,
  temps: TEMPS,
};
const O: OptionsPremium = {
  voix: 'matricewb/voix-88.m4a',
  r: 1 / 0.88,
  couv: 0.9,
  schemas: SCHEMAS,
  couverture: {
    lignes: (
      <>
        La matrice
        <br />
        <span style={{color: C.orange}}>4</span> <span style={{color: C.rouge}}>×</span> <span style={{color: C.orange}}>4</span>
      </>
    ),
    sous: 'Probabilité × Gravité = niveau de risque',
  },
};
export const MATRICEWB_FRAMES = framesPremium(D, O);
export const MatriceWb: React.FC = () => <CapsulePremium d={D} o={O} />;
