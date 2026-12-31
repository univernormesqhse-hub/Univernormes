import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {Chemin} from '../tableaublanc/TableauBlanc';
import {CapsulePremium, OptionsPremium, TempsPremiumData, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {SCHEMAS} from './Schemas';
import {CHEMINS as PC} from '../prevcorr/chemins';
import {CHEMINS as PC2} from '../prevcorr2/chemins';
import {CHEMINS as DR} from '../dangerrisque/chemins';
import {CHEMINS as PT} from '../permistravail/chemins';
import {CHEMINS as ISO} from '../iso45001tb/chemins';

/**
 * « Comment remplir un diagramme d'Ishikawa de A à Z » (exemple chantier, chutes de hauteur) au modèle whiteboard premium.
 * Voix extraite de la vidéo épurée fournie (ishikawa-chantier-hd.mp4), ralentie à 88 %. Sans musique de fond.
 */
const ch = (pref: string, m: Record<string, Chemin>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [`${pref}/${k}`, v]));
const TEMPS: TempsPremiumData[] = [
  {at: 0.0, fin: 6.7, titre: 'Ishikawa de A à Z', lignes: ['*exemple pratique* :', 'comment remplir le diagramme'], image: 'prevcorr/12'},
  {at: 6.7, fin: 12.8, titre: 'Une entreprise de BTP', lignes: ['plus d’accidents liés aux', '*chutes de hauteur* sur ses chantiers'], image: 'dangerrisque/07'},
  {at: 12.8, fin: 20.4, titre: 'Mais pourquoi ?', lignes: [], schema: 'pourquoi'},
  {at: 20.4, fin: 28.8, titre: 'La méthode des 6M', lignes: ['construire *progressivement*', 'le diagramme d’Ishikawa'], schema: 'sixm'},
  {at: 28.8, fin: 35.5, titre: '1 · Le problème', lignes: ['avant de commencer :', 'le *formuler clairement*'], image: 'prevcorr2/06'},
  {at: 35.5, fin: 46.6, titre: 'La tête du poisson', lignes: ['le problème, *à droite*'], schema: 'tete'},
  {at: 46.6, fin: 55.7, titre: 'L’arête principale', lignes: ['puis les *6 grandes branches*'], schema: 'squelette'},
  {at: 55.7, fin: 65.9, titre: '2 · Main d’œuvre', lignes: ['quelle cause liée au *travailleur*', 'pourrait expliquer ces accidents ?'], image: 'permistravail/04'},
  {at: 65.9, fin: 82.7, titre: 'Les causes identifiées', lignes: [], schema: 'br0'},
  {at: 82.7, fin: 91.4, titre: '3 · Méthodes', lignes: ['l’*organisation* et les', '*procédures* de travail'], image: 'prevcorr2/09'},
  {at: 91.4, fin: 107.3, titre: 'Les causes identifiées', lignes: [], schema: 'br1'},
  {at: 107.3, fin: 118.2, titre: '4 · Matériel', lignes: ['les *équipements* utilisés', 'pour les travaux en hauteur'], image: 'permistravail/29'},
  {at: 118.2, fin: 131.5, titre: 'Les causes identifiées', lignes: [], schema: 'br2'},
  {at: 131.5, fin: 139.5, titre: '5 · Milieu', lignes: ['les *conditions* dans lesquelles', 'les travaux sont réalisés'], image: 'permistravail/12'},
  {at: 139.5, fin: 151.4, titre: 'Les causes identifiées', lignes: [], schema: 'br3'},
  {at: 151.4, fin: 162.2, titre: '6 · Matières', lignes: ['les *matériaux* et éléments', 'utilisés pendant les travaux'], image: 'permistravail/17'},
  {at: 162.2, fin: 176.4, titre: 'Les causes identifiées', lignes: [], schema: 'br4'},
  {at: 176.4, fin: 186.5, titre: '7 · Mesure', lignes: ['les *contrôles* et vérifications', 'sont-ils *suffisants* ?'], image: 'permistravail/13'},
  {at: 186.5, fin: 199.4, titre: 'Les causes identifiées', lignes: [], schema: 'br5'},
  {at: 199.4, fin: 210.9, titre: 'Le diagramme est rempli', lignes: [], schema: 'complet'},
  {at: 210.9, fin: 216.3, titre: 'Mais attention !', lignes: ['ces causes ne sont pas', '*automatiquement responsables*'], image: 'iso45001tb/06'},
  {at: 216.3, fin: 228.9, titre: '8 · Vérifier sur le terrain', lignes: ['*observations*, *inspections*,', '*entretiens* avec les travailleurs'], image: 'iso45001tb/05'},
  {at: 228.9, fin: 244.5, titre: '3 causes confirmées', lignes: [], schema: 'confirmees'},
  {at: 244.5, fin: 253.8, titre: 'Les actions correctives', lignes: [], schema: 'actions'},
  {at: 253.8, fin: 258.9, titre: 'L’objectif', lignes: ['traiter les causes identifiées', 'pour éviter la *répétition*'], image: 'permistravail/05'},
  {at: 258.9, fin: 264.5, titre: 'Voilà comment faire', lignes: ['construire et remplir un *Ishikawa*', 'à partir d’un problème de chantier'], image: 'prevcorr2/14'},
  {at: 264.5, fin: 272.6, titre: 'Retenez ceci', lignes: [], schema: 'coupable'},
  {at: 272.6, fin: 277.8, titre: 'Et vous ?', lignes: ['quelles autres causes', 'auriez-vous ajoutées ?'], schema: 'commentaire'},
  {at: 277.8, fin: 282.7, titre: 'À très bientôt', lignes: ['pour une nouvelle', '*capsule de formation*'], image: 'prevcorr2/15'},
];
const D: DonneesCapsule = {
  dossier: 'ishiwb',
  rubrique: 'Ishikawa · chantier',
  chemins: {...ch('prevcorr', PC), ...ch('prevcorr2', PC2), ...ch('dangerrisque', DR), ...ch('permistravail', PT), ...ch('iso45001tb', ISO)},
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 282.7,
  fin: 287.5,
  temps: TEMPS,
};
const O: OptionsPremium = {
  voix: 'ishiwb/voix-88.m4a',
  r: 1 / 0.88,
  couv: 0.9,
  musique: false,
  schemas: SCHEMAS,
  couverture: {
    lignes: (
      <>
        Le diagramme
        <br />
        d’<span style={{color: C.vert}}>Ishikawa</span>
      </>
    ),
    sous: 'Exemple pratique · chutes de hauteur sur chantier',
  },
};
export const ISHIWB_FRAMES = framesPremium(D, O);
export const IshiWb: React.FC = () => <CapsulePremium d={D} o={O} />;
