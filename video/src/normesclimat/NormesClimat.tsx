import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Les 31 normes ISO impactées par le changement climatique » (amendement A1:2024, 4 min 24) au format tableau blanc, sur la voix d'origine. */
const D: DonneesCapsule = {
  dossier: 'normesclimat',
  rubrique: 'Normes ISO & climat',
  chemins: CHEMINS,
  couverture: {
    modele: 'dico',
    mots: ['Qualité', 'Santé-sécurité', 'Gouvernance', 'Environnement', 'Secteurs', 'Information', 'Autres', 'Spécifiques'],
    lignes: ['31 normes ISO', 'et le *climat*'],
    accroche: 'Amendement A1:2024',
    badge: '*8 domaines* · 31 normes',
    images: CHEMINS['01'] ? ['normesclimat/01-couleur.png'] : ['normesclimat/99-couleur.png'],
  },
  finAt: 260.6,
  fin: 264.2,
  temps: [
    {at: 0.2, fin: 9.6, titre: '31 normes ISO', lignes: ['de *systèmes de management*', 'impactées par le', '*changement climatique*']},
    {at: 9.6, fin: 16.3, titre: 'Amendement A1:2024', lignes: ['il porte sur le *texte*', 'des *31 normes*, quel que', 'soit leur état']},
    {at: 16.3, fin: 33.4, titre: 'Les 8 domaines', lignes: ['*Qualité* · *Santé-sécurité*', '*Gouvernance* · *Environnement*', '*Sectorielles* · *Information*', '*Autres* · *Spécifiques*']},
    {at: 33.4, fin: 40.4, titre: '1 · La qualité', lignes: ['*5 normes* ISO']},
    {at: 40.4, fin: 44.8, titre: 'ISO 9001', lignes: ['management de la *qualité*']},
    {at: 44.8, fin: 51.4, titre: 'ISO 15378', lignes: ['qualité des *emballages*', '*pharmaceutiques*']},
    {at: 51.4, fin: 58.0, titre: 'ISO 19443', lignes: ['qualité dans le', 'secteur *nucléaire*']},
    {at: 58.0, fin: 64.0, titre: 'ISO 22163', lignes: ['qualité dans le', 'secteur *ferroviaire*']},
    {at: 64.0, fin: 71.7, titre: 'ISO 29001', lignes: ['qualité : *pétrole*', 'et *gaz*']},
    {at: 71.7, fin: 77.2, titre: '2 · Santé-sécurité', lignes: ['*4 normes* ISO']},
    {at: 77.2, fin: 83.0, titre: 'ISO 45001', lignes: ['*santé* et *sécurité*', 'au travail']},
    {at: 83.0, fin: 88.3, titre: 'ISO 39001', lignes: ['*sécurité routière*']},
    {at: 88.3, fin: 94.4, titre: 'ISO 18788', lignes: ['*opérations* de sécurité']},
    {at: 94.4, fin: 99.6, titre: 'ISO 35001', lignes: ['management des', '*biorisques*']},
    {at: 99.6, fin: 104.9, titre: '3 · Gouvernance', lignes: ['*4 normes* ISO']},
    {at: 104.9, fin: 110.0, titre: 'ISO 37301', lignes: ['management de la', '*conformité*']},
    {at: 110.0, fin: 115.4, titre: 'ISO 37001', lignes: ['management', '*anticorruption*']},
    {at: 115.4, fin: 120.3, titre: 'ISO 30401', lignes: ['management des', '*connaissances*']},
    {at: 120.3, fin: 126.4, titre: 'ISO 30301', lignes: ['l’*information*', '*documentée*']},
    {at: 126.4, fin: 132.7, titre: '4 · Environnement', lignes: ['et *énergie* · *4 normes*']},
    {at: 132.7, fin: 137.5, titre: 'ISO 14001', lignes: ['management', '*environnemental*']},
    {at: 137.5, fin: 142.9, titre: 'ISO 46001', lignes: ['utilisation', 'de l’*eau*']},
    {at: 142.9, fin: 147.3, titre: 'ISO 50001', lignes: ['management', 'de l’*énergie*']},
    {at: 147.3, fin: 152.6, titre: 'ISO 37101', lignes: ['*développement*', '*durable*']},
    {at: 152.6, fin: 158.3, titre: '5 · Sectorielles', lignes: ['*4 normes* ISO']},
    {at: 158.3, fin: 163.0, titre: 'ISO 22000', lignes: ['sécurité *alimentaire*']},
    {at: 163.0, fin: 167.9, titre: 'ISO 28000', lignes: ['sécurité *logistique*']},
    {at: 167.9, fin: 174.0, titre: 'ISO 41001', lignes: ['*facility*', '*management*']},
    {at: 174.0, fin: 179.8, titre: 'ISO 21401', lignes: ['*hôtellerie*', '*durable*']},
    {at: 179.8, fin: 186.3, titre: '6 · Information', lignes: ['*sécurité* de l’information', '*3 normes* ISO']},
    {at: 186.3, fin: 191.2, titre: 'ISO 27001', lignes: ['sécurité de', 'l’*information*']},
    {at: 191.2, fin: 196.7, titre: 'ISO 20000-1', lignes: ['*services* informatiques']},
    {at: 196.7, fin: 203.3, titre: 'ISO 19770', lignes: ['*actifs logiciels*']},
    {at: 203.3, fin: 209.5, titre: '7 · Autres systèmes', lignes: ['*4 normes* ISO']},
    {at: 209.5, fin: 214.7, titre: 'ISO 21001', lignes: ['*organismes*', 'de *formation*']},
    {at: 214.7, fin: 220.2, titre: 'ISO 21101', lignes: ['*tourisme*', 'd’*aventure*']},
    {at: 220.2, fin: 226.5, titre: 'ISO 14298', lignes: ['*impression*', '*sécurisée*']},
    {at: 226.5, fin: 232.3, titre: 'ISO 16000-40', lignes: ['qualité de', 'l’*air intérieur*']},
    {at: 232.3, fin: 238.2, titre: '8 · Spécifiques', lignes: ['*3 normes* ISO']},
    {at: 238.2, fin: 243.0, titre: 'ISO 22301', lignes: ['*continuité*', 'd’activité']},
    {at: 243.0, fin: 248.3, titre: 'ISO 34101', lignes: ['*cacao* durable']},
    {at: 248.3, fin: 253.0, titre: 'ISO 44001', lignes: ['management', '*collaboratif*']},
    {at: 253.0, fin: 260.6, titre: 'À retenir', lignes: ['*31 normes* concernées', 'par l’amendement', '*A1:2024* · climat']},
  ],
};
export const NORMESCLIMAT_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const NormesClimat: React.FC = () => <CapsuleVoix d={D} />;
