import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {Chemin} from '../tableaublanc/TableauBlanc';
import {CapsulePremium, OptionsPremium, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {CHEMINS as RHSE} from '../responsablehse/chemins';
import {CHEMINS as RQHSE} from '../respqhse/chemins';
import {CHEMINS as ROLES} from '../rolesqhse/chemins';

/**
 * « Agent HSE ou superviseur HSE ? » au modèle whiteboard premium. Voix d'origine extraite de la vidéo source
 * (public/agentsup/voix.m4a), ralentie à 85 % (voix-85.m4a). Textes repris mot pour mot de la narration
 * (transcription horodatée sherpa-onnx). Illustrations : banque existante (responsable HSE, responsable QHSE, fonctions QHSE).
 */
const ch = (pref: string, m: Record<string, Chemin>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [`${pref}/${k}`, v]));
const D: DonneesCapsule = {
  dossier: 'agentsup',
  rubrique: 'Rôles HSE',
  chemins: {...ch('responsablehse', RHSE), ...ch('respqhse', RQHSE), ...ch('rolesqhse', ROLES)},
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 57.0,
  fin: 61.8,
  temps: [
    {at: 0.0, fin: 3.85, titre: 'Agent ou superviseur ?', lignes: ['l’*agent HSE* et', 'le *superviseur HSE*'], image: 'responsablehse/01'},
    {at: 3.85, fin: 6.85, titre: 'Des rôles distincts', lignes: ['leurs *responsabilités*', 'sont bien *distinctes*'], image: 'respqhse/07'},
    {at: 6.85, fin: 10.45, titre: 'L’agent HSE', lignes: ['véritablement', 'l’*œil du terrain*'], image: 'respqhse/14'},
    {at: 10.45, fin: 13.2, titre: 'L’action immédiate', lignes: ['sa *mission principale*'], image: 'responsablehse/05'},
    {at: 13.2, fin: 15.1, titre: 'Il inspecte', lignes: ['les *installations*'], image: 'responsablehse/13'},
    {at: 15.1, fin: 17.15, titre: 'Il vérifie', lignes: ['le bon port des *EPI*'], image: 'responsablehse/10'},
    {at: 17.15, fin: 18.85, titre: 'Il anime', lignes: ['les *causeries* de sécurité'], image: 'responsablehse/09'},
    {at: 18.85, fin: 21.9, titre: 'Il signale', lignes: ['la moindre', '*situation dangereuse*'], image: 'responsablehse/08'},
    {at: 21.9, fin: 24.9, titre: 'Le superviseur HSE', lignes: ['prend de la *hauteur*'], image: 'respqhse/22'},
    {at: 24.9, fin: 28.2, titre: 'Coordonner', lignes: ['sa fonction première :', 'la *coordination*'], image: 'rolesqhse/04'},
    {at: 28.2, fin: 30.4, titre: 'Il organise', lignes: ['le travail des *agents*'], image: 'respqhse/04'},
    {at: 30.4, fin: 33.15, titre: 'Il veille', lignes: ['à l’application rigoureuse', 'des *mesures correctives*'], image: 'responsablehse/16'},
    {at: 33.15, fin: 36.45, titre: 'Il analyse', lignes: ['la *performance globale*', 'du site'], image: 'respqhse/17'},
    {at: 36.45, fin: 40.2, titre: 'En résumé : la base', lignes: ['*observe*, *contrôle*', 'et *alerte*'], image: 'responsablehse/07'},
    {at: 40.2, fin: 44.8, titre: 'Le niveau supérieur', lignes: ['*planifie*, *supervise*', 'et *fait appliquer*'], image: 'respqhse/23'},
    {at: 44.8, fin: 49.2, titre: 'Bien sûr…', lignes: ['selon la *taille* de la structure,', 'les rôles peuvent *s’entrecroiser*'], image: 'respqhse/19'},
    {at: 49.2, fin: 53.55, titre: 'Votre place', lignes: ['dans la', '*chaîne de sécurité*'], image: 'rolesqhse/05'},
    {at: 53.55, fin: 57.0, titre: 'Et vous ?', lignes: ['plutôt *action terrain*', 'ou *pilotage global* ?'], image: 'responsablehse/24'},
  ],
};
const O: OptionsPremium = {
  voix: 'agentsup/voix-85.m4a',
  r: 1 / 0.85,
  couv: 0.9,
  couverture: {
    lignes: (
      <>
        Agent <span style={{color: C.rouge}}>ou</span>
        <br />
        <span style={{color: C.vert}}>superviseur</span> HSE ?
      </>
    ),
    sous: 'Deux rôles, deux missions',
  },
};
export const AGENTSUP_FRAMES = framesPremium(D, O);
export const AgentSup: React.FC = () => <CapsulePremium d={D} o={O} />;
