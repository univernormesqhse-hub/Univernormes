import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Les 10 rôles et responsabilités essentiels du responsable sécurité (HSE Officer) » (2 min 42, voix Isac) au format tableau blanc. */
const D: DonneesCapsule = {
  dossier: 'responsablehse',
  rubrique: 'Le responsable HSE',
  chemins: CHEMINS,
  rapide: true,
  couverture: {
    modele: 'roles',
    mots: ['Conseiller', 'Contrôler', 'Identifier', 'Sensibiliser', 'Évaluer', 'Inspecter', 'Enquêter', 'Permis de travail', 'Urgences', 'Stop Work'],
    lignes: ['rôles du', '*responsable*', '*HSE*'],
    accroche: 'HSE Officer',
    badge: '*Il protège* des vies',
    images: CHEMINS['01'] ? ['responsablehse/01-couleur.png'] : ['responsablehse/99-couleur.png'],
  },
  finAt: 162.3,
  fin: 165.4,
  temps: [
    {at: 0.1, fin: 11.0, titre: 'Responsable HSE', lignes: ['*10 rôles* et', 'responsabilités', '*essentiels*']},
    {at: 11.0, fin: 13.8, titre: 'HSE Officer', lignes: ['le *responsable sécurité*']},
    {at: 13.8, fin: 21.2, titre: '1 · Conseil', lignes: ['il conseille la *direction*,', 'les superviseurs et', 'les *travailleurs*']},
    {at: 21.2, fin: 28.9, titre: 'Santé · Sécurité', lignes: ['*santé*, *sécurité*, *environnement* :', 'un travail effectué', 'en toute sécurité']},
    {at: 28.9, fin: 37.7, titre: '2 · Conformité', lignes: ['il surveille les *activités*', 'quotidiennes et le respect', 'des *procédures*']},
    {at: 37.7, fin: 44.8, titre: 'Il vérifie', lignes: ['les *règles de sécurité*,', 'les *permis de travail*,', 'les *exigences légales*']},
    {at: 44.8, fin: 49.6, titre: '3 · Les dangers', lignes: ['*identification*', 'des dangers']},
    {at: 49.6, fin: 56.2, titre: 'Avant l’accident', lignes: ['*comportements* dangereux,', 'situations *à risque*,', 'dangers sur le site']},
    {at: 56.2, fin: 64.6, titre: '4 · Sensibilisation', lignes: ['*réunions* de sécurité et', '*causeries* aux postes', 'de travail']},
    {at: 64.6, fin: 71.7, titre: 'Rappeler', lignes: ['les *risques* des tâches', 'et les *précautions*', 'à prendre']},
    {at: 71.7, fin: 81.4, titre: '5 · Évaluer', lignes: ['les *risques* : analyse', 'de sécurité des tâches', '(*JSA*)']},
    {at: 81.4, fin: 90.8, titre: 'HIRA', lignes: ['identifier les *dangers*,', 'évaluer les risques et', 'mettre en œuvre la *prévention*']},
    {at: 90.8, fin: 98.8, titre: '6 · Inspections', lignes: ['*inspections*, *audits*', 'et *visites* de sécurité', 'sur le lieu de travail']},
    {at: 98.8, fin: 105.4, titre: 'Détecter', lignes: ['conditions *dangereuses*,', 'équipements *endommagés*,', '*manquements* aux règles']},
    {at: 105.4, fin: 111.6, titre: '7 · Enquêter', lignes: ['sur les *accidents*,', 'les *incidents* et les', '*presque accidents*']},
    {at: 111.6, fin: 115.9, titre: 'Cause profonde', lignes: ['la trouver pour éviter', 'qu’ils se *reproduisent*']},
    {at: 115.9, fin: 122.2, titre: '8 · Permis de travail', lignes: ['pour les activités', '*à haut risque*']},
    {at: 122.2, fin: 129.9, titre: 'Haut risque', lignes: ['*travail à chaud*, *espace confiné*,', 'excavations, *levage*,', 'travaux *électriques*']},
    {at: 129.9, fin: 137.0, titre: '9 · Urgences', lignes: ['exercices d’*incendie*,', 'd’*évacuation* et', 'de *sauvetage*']},
    {at: 137.0, fin: 141.6, titre: 'Plans d’urgence', lignes: ['préparer à faire face', 'aux situations *critiques*']},
    {at: 141.6, fin: 145.5, titre: '10 · Stop Work', lignes: ['le *droit d’arrêt*', 'de travail']},
    {at: 145.5, fin: 156.1, titre: 'Danger immédiat', lignes: ['l’*autorité* d’interrompre', 'le travail jusqu’à ce que', 'la zone soit *sûre*']},
    {at: 156.1, fin: 160.4, titre: 'Pas de paperasse', lignes: ['son travail ne se résume', 'pas à la *paperasse*']},
    {at: 160.4, fin: 162.3, titre: 'Il protège', lignes: ['*des vies chaque jour*']},
  ],
};
export const RESPONSABLEHSE_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const ResponsableHse: React.FC = () => <CapsuleVoix d={D} />;
