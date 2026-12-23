import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « C'est quoi exactement le QHSE ? » (4 min 12) au format tableau blanc, sur la voix d'origine. */
export const D: DonneesCapsule = {
  dossier: 'qhsedemarche',
  rubrique: 'Le QHSE expliqué',
  chemins: CHEMINS,
  rapide: true,
  couverture: {
    modele: 'temple',
    mots: ['Qualité', 'Hygiène', 'Sécurité', 'Environnement'],
    lignes: ['C’est quoi', 'le *QHSE* ?'],
    accroche: 'Les 4 piliers expliqués',
    badge: '*4 piliers* · 1 démarche',
    images: CHEMINS['01'] ? ['qhsedemarche/01-couleur.png'] : ['qhsedemarche/99-couleur.png'],
  },
  finAt: 249.0,
  fin: 251.9,
  temps: [
    {at: 0.2, fin: 11.6, titre: 'C’est quoi le QHSE ?', lignes: ['une démarche de *management*', 'qui regroupe *4 domaines*']},
    {at: 11.6, fin: 20.8, titre: 'L’objectif', lignes: ['maîtriser ses *activités*', 'satisfaire ses *clients*', 'protéger les *travailleurs*', 'préserver l’*environnement*']},
    {at: 20.8, fin: 24.5, titre: 'Chaque lettre', lignes: ['que signifie ce *sigle* ?']},
    {at: 24.5, fin: 33.3, titre: 'Q · Qualité', lignes: ['produits et services conformes', 'aux *exigences* et *attentes*', 'des *clients*']},
    {at: 33.3, fin: 44.5, titre: 'Exemple : jus de fruit', lignes: ['*composition*, *goût* et', '*conformité sanitaire*']},
    {at: 44.5, fin: 51.2, titre: 'Objectif qualité', lignes: ['un produit *conforme*', 'et un client *satisfait*']},
    {at: 51.2, fin: 54.9, titre: 'H · Hygiène', lignes: ['le deuxième *domaine*']},
    {at: 54.9, fin: 62.6, titre: 'L’hygiène', lignes: ['préserver la *propreté*,', 'prévenir les *contaminations*']},
    {at: 62.6, fin: 70.3, titre: 'En agroalimentaire', lignes: ['*lavage des mains*,', '*nettoyage* et *désinfection*']},
    {at: 70.3, fin: 74.9, titre: 'Le personnel', lignes: ['règles d’*hygiène*,', 'maîtrise des *contaminations*']},
    {at: 74.9, fin: 82.5, titre: 'Objectif hygiène', lignes: ['préserver la *santé*', 'des personnes']},
    {at: 82.5, fin: 85.3, titre: 'S · Sécurité', lignes: ['le troisième *pilier*']},
    {at: 85.3, fin: 92.2, titre: 'La sécurité', lignes: ['prévenir les *accidents*', 'et protéger contre', 'les *dangers*']},
    {at: 92.2, fin: 102.5, titre: 'Dans une usine', lignes: ['*chutes*, *brûlures*,', '*électrocutions*, *coupures*,', 'accidents de *machines*']},
    {at: 102.5, fin: 109.0, titre: 'Objectif sécurité', lignes: ['protéger les *travailleurs*']},
    {at: 109.0, fin: 111.6, titre: 'E · Environnement', lignes: ['le quatrième *domaine*']},
    {at: 111.6, fin: 118.1, titre: 'L’environnement', lignes: ['maîtriser les *impacts*', 'des activités']},
    {at: 118.1, fin: 128.9, titre: 'En usine', lignes: ['*eaux usées*, *déchets*,', 'consommation d’*eau*', 'et d’*énergie*']},
    {at: 128.9, fin: 131.1, titre: 'Prévenir', lignes: ['toutes les *pollutions*']},
    {at: 131.1, fin: 138.5, titre: 'Objectif environnement', lignes: ['une activité *durable*']},
    {at: 138.5, fin: 147.5, titre: 'Bien plus', lignes: ['qu’un *casque*, des *panneaux*', 'ou des *procédures*']},
    {at: 147.5, fin: 158.6, titre: 'Une démarche globale', lignes: ['*conformité*, *prévention*,', '*santé* et *pollutions*']},
    {at: 158.6, fin: 172.5, titre: 'Elle impose', lignes: ['les exigences *légales*,', '*performance*, *satisfaction*,', '*amélioration continue*']},
    {at: 172.5, fin: 180.2, titre: 'ISO 9001', lignes: ['management de la *qualité*']},
    {at: 180.2, fin: 184.1, titre: 'ISO 14001', lignes: ['management *environnemental*']},
    {at: 184.1, fin: 190.4, titre: 'ISO 45001', lignes: ['*santé* et *sécurité* au travail']},
    {at: 190.4, fin: 196.1, titre: 'SMI', lignes: ['système de management *intégré*']},
    {at: 196.1, fin: 207.6, titre: 'Et l’hygiène ?', lignes: ['principes *HACCP* et', '*programmes prérequis*']},
    {at: 207.6, fin: 212.2, titre: 'Le QHSE', lignes: ['désigne les *domaines*', 'et la *démarche*']},
    {at: 212.2, fin: 222.8, titre: 'Le responsable QHSE', lignes: ['coordonne, déploie, suit', 'et *améliore* le système']},
    {at: 222.8, fin: 233.2, titre: 'Une démarche systémique', lignes: ['*performance* et *protection*', 'des personnes']},
    {at: 233.2, fin: 242.7, titre: 'À retenir', lignes: ['produire avec *qualité*,', 'travailler en *sécurité*,', '*hygiène* et *environnement*']},
    {at: 242.7, fin: 249.0, titre: 'Et chez vous ?', lignes: ['quel domaine est le', 'plus *négligé* ?']},
  ],
};
export const QHSEDEMARCHE_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const QhseDemarche: React.FC = () => <CapsuleVoix d={D} />;
