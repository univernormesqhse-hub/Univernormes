import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {Chemin} from '../tableaublanc/TableauBlanc';
import {CapsulePremium, OptionsPremium, TempsPremiumData, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {CHEMINS as RHSE} from '../responsablehse/chemins';
import {CHEMINS as RQHSE} from '../respqhse/chemins';
import {CHEMINS as PT} from '../permistravail/chemins';
import {CHEMINS as SGH} from '../sgh/chemins';

/**
 * « Le superviseur HSE » au modèle whiteboard premium. Voix d'origine public/voix-off.m4a (texte exact :
 * src/captions.ts), ralentie à 85 % (public/supwb/voix-85.m4a). Illustrations : banque existante.
 */
const ch = (pref: string, m: Record<string, Chemin>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [`${pref}/${k}`, v]));
const TEMPS: TempsPremiumData[] = [
  {at: 0.0, fin: 4.1, titre: 'Le superviseur HSE', lignes: ['son seul *objectif* ?'], image: 'responsablehse/02'},
  {at: 4.1, fin: 8.2, titre: 'Sain et sauf', lignes: ['que chaque travailleur', 'rentre chez lui *sain et sauf*'], image: 'responsablehse/24'},
  {at: 8.2, fin: 12.3, titre: 'Sur le terrain', lignes: ['il ne reste pas au *bureau* :', 'il est *omniprésent*'], image: 'responsablehse/23'},
  {at: 12.3, fin: 16.6, titre: 'Il traque les dangers', lignes: ['mène des *inspections*,', 'corrige les gestes en *temps réel*'], image: 'responsablehse/07'},
  {at: 16.6, fin: 19.8, titre: 'Le dernier mot', lignes: ['avant toute *opération critique*'], image: 'responsablehse/21'},
  {at: 19.8, fin: 25.4, titre: 'Le permis de travail', lignes: ['soudure, levage, espace confiné :', 'rien ne démarre sans sa *validation*'], image: 'responsablehse/17'},
  {at: 25.4, fin: 27.6, titre: 'Les exercices d’urgence', lignes: ['il les *orchestre*'], image: 'responsablehse/19'},
  {at: 27.6, fin: 30.4, titre: 'Le tri des déchets', lignes: ['*industriels*'], image: 'sgh/58'},
  {at: 30.4, fin: 33.7, titre: 'Attention !', lignes: ['ne pas le confondre', 'avec le *responsable HSE*'], image: 'respqhse/07'},
  {at: 33.7, fin: 38.0, titre: 'Le responsable HSE', lignes: ['*pilote* le système,', 'décortique les *chiffres*,', 'conseille la *direction*'], image: 'respqhse/20'},
  {at: 38.0, fin: 44.0, titre: 'Le superviseur', lignes: ['vit dans l’*action* :', 'il *observe*, *alerte*', 'et fait *appliquer les règles*'], image: 'responsablehse/05'},
  {at: 44.0, fin: 46.5, titre: 'Les manuels de sécurité', lignes: ['ne sauvent aucune vie', 'à eux *seuls*'], image: 'permistravail/01'},
  {at: 46.5, fin: 51.7, titre: 'Un bouclier protecteur', lignes: ['il transforme la *théorie*', 'en *bouclier* pour ses équipes'], image: 'permistravail/06'},
];
const D: DonneesCapsule = {
  dossier: 'supwb',
  rubrique: 'Métiers HSE',
  chemins: {...ch('responsablehse', RHSE), ...ch('respqhse', RQHSE), ...ch('permistravail', PT), ...ch('sgh', SGH)},
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 51.7,
  fin: 56.5,
  temps: TEMPS,
};
const O: OptionsPremium = {
  voix: 'supwb/voix-85.m4a',
  r: 1 / 0.85,
  couv: 0.9,
  couverture: {
    lignes: (
      <>
        Le <span style={{color: C.vert}}>superviseur</span>
        <br />
        HSE
      </>
    ),
    sous: 'L’homme de terrain',
  },
};
export const SUPWB_FRAMES = framesPremium(D, O);
export const SupWb: React.FC = () => <CapsulePremium d={D} o={O} />;
