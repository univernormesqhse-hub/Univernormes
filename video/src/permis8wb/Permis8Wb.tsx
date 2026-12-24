import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {Chemin} from '../tableaublanc/TableauBlanc';
import {CapsulePremium, OptionsPremium, TempsPremiumData, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {SCHEMAS} from './Schemas';
import {CHEMINS as PT} from '../permistravail/chemins';
import {CHEMINS as RHSE} from '../responsablehse/chemins';
import {CHEMINS as DR} from '../dangerrisque/chemins';
import {CHEMINS as PR} from '../principes/chemins';
import {CHEMINS as ROLES} from '../rolesqhse/chemins';

/**
 * « Les 8 permis essentiels » (parties 3 et 4) au modèle whiteboard premium. Bande son extraite de la vidéo source
 * (public/permis8wb/voix.m4a), ralentie à 88 % (voix-88.m4a). Textes repris de la narration (transcription horodatée).
 */
const ch = (pref: string, m: Record<string, Chemin>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [`${pref}/${k}`, v]));
const TEMPS: TempsPremiumData[] = [
  {at: 0.0, fin: 4.9, titre: 'Les 8 permis essentiels', lignes: ['regroupés en *catégories logiques*'], schema: 'categories'},
  {at: 4.9, fin: 10.2, titre: 'Les risques thermiques', lignes: ['un contraste vraiment *saisissant*'], schema: 'froidchaud'},
  {at: 10.2, fin: 14.7, titre: 'Le permis à froid', lignes: ['aucune *étincelle*', 'ni *chaleur*'], image: 'permistravail/05'},
  {at: 14.7, fin: 18.6, titre: 'La coordination', lignes: ['son *défi principal*'], image: 'rolesqhse/04'},
  {at: 18.6, fin: 25.0, titre: 'Plusieurs équipes', lignes: ['au même endroit, en même temps :', 'éviter qu’elles se *rentrent dedans*', 'ou créent un *danger indirect*'], image: 'responsablehse/18'},
  {at: 25.0, fin: 29.9, titre: 'Le permis à chaud', lignes: ['un saut *massif*', 'dans le niveau de danger'], image: 'permistravail/18'},
  {at: 29.9, fin: 36.5, titre: 'Étincelles ou chaleur', lignes: ['l’une des causes majeures', 'd’*incendie professionnel*'], image: 'permistravail/19'},
  {at: 36.5, fin: 44.9, titre: 'Ce permis exige', lignes: ['des *listes de contrôle incendie*,', 'des *extincteurs* prêts à l’emploi,', 'un *plan d’évacuation* spécifique'], image: 'permistravail/21'},
  {at: 44.9, fin: 49.6, titre: 'Les risques liés à l’espace', lignes: ['le permis *espaces confinés*'], image: 'permistravail/25'},
  {at: 49.6, fin: 56.3, titre: 'Une préparation chirurgicale', lignes: ['dangereux de base ou non,', 'y entrer demande une', '*préparation chirurgicale*'], image: 'permistravail/26'},
  {at: 56.3, fin: 62.8, titre: 'Une barrière administrative', lignes: ['*stricte*, face à un environnement', '*imprévisible* ou *toxique*'], image: 'permistravail/09'},
  {at: 62.8, fin: 66.9, titre: 'Une check-list exhaustive', lignes: ['calée sur les', '*normes internationales*'], image: 'permistravail/13'},
  {at: 66.9, fin: 76.5, titre: 'On valide', lignes: ['la *ventilation*,', 'l’absence de *gaz toxique*,', 'des *observateurs* à l’extérieur'], image: 'permistravail/27'},
  {at: 76.5, fin: 84.3, titre: 'Le travail en hauteur', lignes: ['les *chutes* : l’une des causes', 'les plus fréquentes d’*accidents graves*'], image: 'permistravail/28'},
  {at: 84.3, fin: 90.0, titre: 'Un bouton pause obligatoire', lignes: ['l’équipe doit *s’arrêter*'], image: 'responsablehse/21'},
  {at: 90.0, fin: 100.1, titre: 'Avant de grimper', lignes: ['*inspecter* l’environnement,', 'valider les *barrières*', 'et les *harnais antichutes*'], image: 'permistravail/29'},
  {at: 100.1, fin: 104.3, titre: 'Les énergies', lignes: ['et les *installations complexes*'], image: 'permistravail/31'},
  {at: 104.3, fin: 109.8, titre: 'Les 4 derniers permis', lignes: ['une exigence *absolue*'], schema: 'quatre'},
  {at: 109.8, fin: 115.1, titre: 'L’excavation', lignes: ['risque : les *réseaux souterrains*', '*relevés topographiques* et plans'], image: 'permistravail/23'},
  {at: 115.1, fin: 121.1, titre: 'L’électricité', lignes: ['risque de *choc mortel* ou d’*incendie*', 'un *certificat d’isolation*'], image: 'dangerrisque/07'},
  {at: 121.1, fin: 128.3, titre: 'La consignation', lignes: ['énergies *mécaniques* ou *chimiques*', '*tolérance zéro*, présence totale'], schema: 'cadenas'},
  {at: 128.3, fin: 135.0, titre: 'La radiographie', lignes: ['exposition aux *rayons X* :', 'une intervention *ciblée et isolée*'], schema: 'radiation'},
  {at: 135.0, fin: 142.5, titre: 'Zoom sur le LOTO', lignes: ['le mot d’ordre :', '*tolérance zéro absolue*'], schema: 'cadenas'},
  {at: 142.5, fin: 152.6, titre: 'Un équipement neutre', lignes: ['seulement si *toutes les parties prenantes*', 'sont là pour *vérifier et verrouiller*'], schema: 'multicadenas'},
  {at: 152.6, fin: 163.8, titre: 'Même règle pour redémarrer', lignes: ['pour qu’une machine ne redémarre *jamais*', 'avec un technicien à l’*intérieur*'], image: 'responsablehse/22'},
  {at: 163.8, fin: 176.8, titre: 'Dernière partie', lignes: ['les *limites physiques*', 'du *contrôle administratif*'], image: 'permistravail/32'},
  {at: 176.8, fin: 187.4, titre: 'La hiérarchie du contrôle', lignes: ['le contrôle administratif : la *4ᵉ option*,', 'pas le *seul recours*'], schema: 'hierarchie'},
  {at: 187.4, fin: 202.0, titre: 'Le piège à éviter', lignes: ['un papier parfait n’a jamais', '*rattrapé* un travailleur qui tombe', 'ni *éteint* un incendie'], image: 'permistravail/34'},
  {at: 202.0, fin: 211.2, titre: 'Des facilitateurs', lignes: ['pour appliquer les procédures *concrètes* :', 'mettre un *harnais*, poser un *cadenas*'], image: 'permistravail/05'},
  {at: 211.2, fin: 218.2, titre: 'Ils organisent la sécurité', lignes: ['mais ne la *remplacent* pas :', 'une *culture d’entreprise* solide'], image: 'principes/10'},
  {at: 218.2, fin: 227.6, titre: 'Au final', lignes: ['la sécurité se construit', 'par vos *actions réelles*', 'et la *vigilance humaine*'], image: 'permistravail/33'},
  {at: 227.6, fin: 235.1, titre: 'La question', lignes: ['ces procédures garantissent-elles,', 'à elles seules, une *sécurité absolue* ?'], image: 'responsablehse/23'},
  {at: 235.1, fin: 244.9, titre: '8 permis incontournables', lignes: ['le papier seul ne protège pas :', 'ce sont nos *actes* qui sauvent des vies'], image: 'responsablehse/24'},
  {at: 244.9, fin: 250.0, titre: 'Le squelette et le cœur', lignes: ['la procédure, l’*attention humaine*'], schema: 'coeur'},
  {at: 250.0, fin: 256.8, titre: 'Merci !', lignes: ['une nouvelle perspective', 'sur la *sécurité au travail*'], image: 'permistravail/31'},
];
const D: DonneesCapsule = {
  dossier: 'permis8wb',
  rubrique: 'Permis de travail',
  chemins: {...ch('permistravail', PT), ...ch('responsablehse', RHSE), ...ch('dangerrisque', DR), ...ch('principes', PR), ...ch('rolesqhse', ROLES)},
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 256.8,
  fin: 261.6,
  temps: TEMPS,
};
const O: OptionsPremium = {
  voix: 'permis8wb/voix-88.m4a',
  r: 1 / 0.88,
  couv: 0.9,
  schemas: SCHEMAS,
  couverture: {
    lignes: (
      <>
        Les <span style={{color: C.orange}}>8 permis</span>
        <br />
        essentiels
      </>
    ),
    sous: 'Catégories, exigences et limites',
  },
};
export const PERMIS8WB_FRAMES = framesPremium(D, O);
export const Permis8Wb: React.FC = () => <CapsulePremium d={D} o={O} />;
