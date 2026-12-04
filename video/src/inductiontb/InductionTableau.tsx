import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {CHEMINS} from './chemins';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';

/** « Induction ou sensibilisation HSE ? » (3 min 47) au format tableau blanc, sur la voix d'origine ; débuts calés sur la transcription. */
const D: DonneesCapsule = {
  dossier: 'inductiontb',
  rubrique: 'Induction ou sensibilisation HSE ?',
  chemins: CHEMINS,
  couverture: {modele: 'parcours', mots: ['1er jour', 'Tous les jours'], lignes: ['Induction', 'ou *sensibilisation* ?'], accroche: 'Deux démarches HSE à ne pas confondre', badge: '*4 différences* clés', images: ['inductiontb/04-couleur.png', 'inductiontb/09-couleur.png']},
  finAt: 223.2,
  fin: 226.8,
  temps: [
    {at: 0.25, fin: 8.25, titre: 'Induction HSE', lignes: ['ou', '*sensibilisation* HSE ?']},
    {at: 8.25, fin: 13.7, titre: 'Deux concepts liés', lignes: ['à la gestion de la *sécurité*', 'et de l’*environnement* au travail']},
    {at: 13.7, fin: 20.7, titre: 'Complémentaires…', lignes: ['mais des *objectifs différents*', 'et des *approches distinctes*']},
    {at: 20.7, fin: 29.7, titre: 'L’induction HSE', lignes: ['*Introduction* et *formation*', 'des *nouveaux employés*', 'et des *visiteurs*']},
    {at: 29.7, fin: 37.1, titre: 'Se familiariser', lignes: ['avec les *procédures*,', 'les *risques* et les mesures', 'de *prévention* du site']},
    {at: 37.1, fin: 44.9, titre: 'Son objectif', lignes: ['Comprendre les *risques*', 'de son activité et travailler', 'en toute *sécurité*']},
    {at: 44.9, fin: 58.4, titre: 'Ce qu’elle aborde', lignes: ['*Politiques* et procédures', '*EPI* requis', '*Urgences* et premiers secours']},
    {at: 58.4, fin: 65.7, titre: 'Ce qu’elle aborde', lignes: ['*Dangers* et évaluation', 'des risques', '*Circulation* sur le site']},
    {at: 65.7, fin: 79.5, titre: 'La sensibilisation', lignes: ['Un *processus continu*', 'pour renforcer la conscience', '*sécurité*, *hygiène*, *environnement*']},
    {at: 79.5, fin: 90.6, titre: 'Ses formes', lignes: ['*Formations* régulières', '*Séances* d’information', '*Campagnes* · *Exercices*']},
    {at: 90.6, fin: 105.4, titre: 'Ses objectifs', lignes: ['Garder un haut niveau', 'de *vigilance*', 'Prévenir *accidents* et *incidents*']},
    {at: 105.4, fin: 114.9, titre: 'Ses objectifs', lignes: ['Une *culture sécurité* positive', 'Informer des *nouveaux risques*', 'et des *changements*']},
    {at: 114.9, fin: 120.0, titre: 'Les différences', lignes: ['*quatre* points clés']},
    {at: 120.0, fin: 138.1, titre: '1 · L’objectif', lignes: ['*Induction* : les bases,', 'dès le début', '*Sensibilisation* : renforcer', 'au fil du temps']},
    {at: 138.1, fin: 151.8, titre: '2 · Le public', lignes: ['*Induction* : nouveaux', 'employés et visiteurs', '*Sensibilisation* :', 'tous les employés']},
    {at: 151.8, fin: 174.6, titre: '3 · Le format', lignes: ['*Induction* : formation structurée', '*Sensibilisation* : ateliers,', 'affiches, causeries,', 'formations courtes']},
    {at: 174.6, fin: 191.5, titre: '4 · La fréquence', lignes: ['*Induction* : une seule fois', '*Sensibilisation* : continue', 'ou périodique']},
    {at: 191.5, fin: 201.4, titre: 'En résumé', lignes: ['*L’induction* : une étape', 'initiale *cruciale*']},
    {at: 201.4, fin: 213.5, titre: 'En résumé', lignes: ['*La sensibilisation* :', 'un processus *continu*', 'de vigilance']},
    {at: 213.5, fin: 223.2, titre: 'Autrement dit', lignes: ['L’induction pour', '*bien commencer*', 'La sensibilisation pour', '*rester vigilant*']},
  ],
};
export const INDUCTIONTB_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const InductionTableau: React.FC = () => <CapsuleVoix d={D} />;
