import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {CapsulePremium, OptionsPremium, TempsPremiumData, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {SCHEMAS} from './Schemas';
import {CHEMINS} from './chemins';

/**
 * « Le 5S » au modèle whiteboard premium, structuré comme la vidéo de référence (2 min 15) : escalier Lean,
 * secteurs, jauges, un même poste de travail qui se transforme d'étape en étape, roue des 5 étapes.
 * Voix ElevenLabs fournie (public/cinqs/voix.mp3) ralentie à 88 % (voix-88.m4a). Images : prompts-5s.md.
 */
const TEMPS: TempsPremiumData[] = [
  {at: 0.0, fin: 6.7, titre: 'Qu’est-ce que le 5S ?', lignes: ['l’un des premiers outils', 'du *Lean management*'], schema: 'escalier'},
  {at: 6.7, fin: 13.35, titre: 'Quel que soit le secteur', lignes: [], schema: 'secteurs'},
  {at: 13.35, fin: 17.95, titre: 'Il permet', lignes: ['d’améliorer l’*environnement de travail*', 'et d’éliminer les *pertes d’efficacité*'], schema: 'jauges'},
  {at: 17.95, fin: 26.2, titre: 'Une philosophie de travail', lignes: ['l’*efficacité* en permanence,', 'la *sécurité* et les *conditions de travail*'], image: '01'},
  {at: 26.2, fin: 30.35, titre: 'Un poste désorganisé', lignes: ['engendre de nombreuses', '*pertes de temps*'], image: '02'},
  {at: 30.35, fin: 35.85, titre: 'Du temps perdu à…', lignes: ['rechercher un *objet*,', 'vérifier les *outils*,', 'interpréter une *charge de travail*'], image: '03'},
  {at: 35.85, fin: 43.15, titre: 'Un projet 5S', lignes: ['une équipe de *3 à 4 collaborateurs*', 'réfléchit au *poste idéal*'], image: '04'},
  {at: 43.15, fin: 46.05, titre: '5 étapes', lignes: [], schema: 'roue'},
  {at: 46.05, fin: 49.95, titre: '1S · Trier', lignes: ['*supprimer l’inutile*'], schema: 'roue1'},
  {at: 49.95, fin: 54.05, titre: 'S’interroger', lignes: ['sur l’*utilité* de chaque objet', 'du poste de travail'], image: '05'},
  {at: 54.05, fin: 61.55, titre: 'Jeter ou stocker ailleurs', lignes: ['ne garder que les objets', '*utiles au quotidien*'], image: '06'},
  {at: 61.55, fin: 66.25, titre: '2S · Ranger', lignes: ['*situer* et ranger'], schema: 'roue2'},
  {at: 66.25, fin: 70.35, titre: 'Une place pour chaque objet', lignes: ['selon sa *fréquence d’utilisation*'], image: '07'},
  {at: 70.35, fin: 77.55, titre: 'Près ou loin ?', lignes: ['limiter les *gestes inutiles*'], schema: 'frequence'},
  {at: 77.55, fin: 81.05, titre: '3S · Nettoyer', lignes: [], schema: 'roue3'},
  {at: 81.05, fin: 92.4, titre: 'Propreté et entretien', lignes: ['nettoyer les outils, vérifier', 'leur *bon fonctionnement* :', 'ne les *négligez pas* !'], image: '08'},
  {at: 92.4, fin: 96.35, titre: '4S · Standardiser', lignes: [], schema: 'roue4'},
  {at: 96.35, fin: 103.35, titre: 'Rendre évidente la place', lignes: ['*affichage*, *marquage au sol*,', '*codes couleur*'], image: '09'},
  {at: 103.35, fin: 109.35, titre: 'Diffuser des consignes', lignes: ['pour appliquer les règles', 'du *poste de travail modèle*'], schema: 'consignes'},
  {at: 109.35, fin: 112.95, titre: '5S · Suivre', lignes: [], schema: 'roue5'},
  {at: 112.95, fin: 119.95, titre: 'Au quotidien', lignes: ['faire respecter les *4 premiers S* :', 'toute l’équipe est *garante*'], image: '10'},
  {at: 119.95, fin: 124.0, titre: 'Sans rigueur…', lignes: ['l’exercice devra être', 'mené *une nouvelle fois*'], image: '11'},
];
const D: DonneesCapsule = {
  dossier: 'cinqs',
  rubrique: 'Lean · 5S',
  chemins: CHEMINS,
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 124.0,
  fin: 128.8,
  temps: TEMPS,
};
const O: OptionsPremium = {
  voix: 'cinqs/voix-88.m4a',
  r: 1 / 0.88,
  couv: 0.9,
  schemas: SCHEMAS,
  couverture: {
    lignes: (
      <>
        Le <span style={{color: C.vert}}>5S</span>
        <br />
        en 5 étapes
      </>
    ),
    sous: 'Trier · Ranger · Nettoyer · Standardiser · Suivre',
  },
};
export const CINQS_FRAMES = framesPremium(D, O);
export const CinqS: React.FC = () => <CapsulePremium d={D} o={O} />;
