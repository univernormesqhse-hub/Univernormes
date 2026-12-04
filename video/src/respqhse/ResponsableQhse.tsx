import React from 'react';
import {s} from '../theme';
import {CapsuleVoix, DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/** « Le responsable QHSE : le métier en 3 minutes » au format tableau blanc, sur la voix d'origine ; débuts calés sur la transcription. */
const D: DonneesCapsule = {
  dossier: 'respqhse',
  rubrique: 'Le responsable QHSE',
  chemins: CHEMINS,
  couverture: {modele: 'metier', lignes: ['Responsable'], mots: ['Qualité', 'Hygiène', 'Sécurité', 'Environnement'], accroche: 'Le métier en 3 minutes', badge: 'Rôle, missions *et* compétences', images: CHEMINS['01'] ? ['respqhse/01-couleur.png'] : []},
  finAt: 188.6,
  fin: 191.8,
  temps: [
    {at: 0.45, fin: 3.1, titre: 'Responsable QHSE', lignes: ['Qu’est-ce que c’est ?']},
    {at: 3.1, fin: 12.7, titre: 'Son rôle', lignes: ['Veiller aux *conditions de travail*', 'à la *fabrication* et à la *sécurité*', 'dans le respect des normes *HSE*']},
    {at: 12.7, fin: 21.7, titre: 'Sa mission', lignes: ['*Créer*, déterminer, *négocier*,', 'établir et *garantir*', 'la *politique QHSE*']},
    {at: 21.7, fin: 25.8, titre: 'Son équipe', lignes: ['*Contrôleurs* qualité', 'et *techniciens* qualité']},
    {at: 25.8, fin: 29.6, titre: 'Son supérieur', lignes: ['le *directeur qualité*']},
    {at: 29.6, fin: 35.9, titre: 'Un autre nom', lignes: ['Responsable gestion', 'des *risques industriels*']},
    {at: 35.9, fin: 43.0, titre: 'Ou encore…', lignes: ['*Coordinateur* QHSE', 'Chargé de *prévention*', '*Auditeur* · *Technicien* QHSE']},
    {at: 43.0, fin: 50.3, titre: 'Il travaille avec', lignes: ['les *directions* de l’entreprise', 'et les *équipes opérationnelles*']},
    {at: 50.3, fin: 54.6, titre: 'En lien direct', lignes: ['avec les *fournisseurs*', 'et les organismes de *certification*']},
    {at: 54.6, fin: 59.8, titre: 'Plusieurs sites', lignes: ['il peut être amené', 'à se *déplacer*']},
    {at: 59.8, fin: 67.4, titre: 'Son profil', lignes: ['Compétences *managériales*,', '*organisationnelles* et *techniques*', 'Un *ingénieur* qui pilote le système']},
    {at: 67.4, fin: 71.6, titre: 'Il garantit', lignes: ['les *outils qualité*', 'de la production']},
    {at: 71.6, fin: 81.2, titre: 'Il fait respecter', lignes: ['les règles d’*hygiène*,', 'de *sécurité* et d’*environnement*', 'sans freiner la *performance*']},
    {at: 81.2, fin: 89.5, titre: 'Au quotidien', lignes: ['*Limiter* les risques', 'industriels']},
    {at: 89.5, fin: 95.8, titre: 'La réglementation', lignes: ['*Qualité* · *Hygiène*', '*Sécurité* · *Environnement*']},
    {at: 95.8, fin: 102.6, titre: 'Former', lignes: ['*Formation* et *sensibilisation*', 'du personnel']},
    {at: 102.6, fin: 110.3, titre: 'Audit et amélioration', lignes: ['Un *audit*, puis des actions', 'd’*amélioration continue*', 'renouvelé *régulièrement*']},
    {at: 110.3, fin: 116.0, titre: 'Un rôle clé', lignes: ['pour la *compétitivité*', 'et de *nouveaux marchés*']},
    {at: 116.0, fin: 124.4, titre: 'Ses activités', lignes: ['selon la *taille*, l’*activité*', 'et l’*organisation*']},
    {at: 124.4, fin: 129.0, titre: 'La politique QHSE', lignes: ['*Élaborer* et *négocier*', 'avec la direction']},
    {at: 129.0, fin: 139.6, titre: 'Le schéma directeur', lignes: ['avec le *directeur qualité* :', '*développement durable*,', '*clients*, *réglementation*']},
    {at: 139.6, fin: 145.0, titre: 'La veille', lignes: ['*technologique* et *réglementaire*', 'en QHSE']},
    {at: 145.0, fin: 150.6, titre: 'Objectifs et budget', lignes: ['*Buts* à atteindre', '*Surveillance* et *audit*', '*Budget*']},
    {at: 150.6, fin: 156.8, titre: 'Communiquer', lignes: ['*Promouvoir* la politique QHSE', 'avec les responsables']},
    {at: 156.8, fin: 166.4, titre: 'Animer la politique', lignes: ['Rédiger *instructions*,', '*procédures* et *directives*']},
    {at: 166.4, fin: 177.2, titre: 'Les outils', lignes: ['Formaliser *techniques* et *outils*', 'pour la *prévention* des risques', 'et l’*environnement*']},
    {at: 177.2, fin: 181.0, titre: 'Groupes de travail', lignes: ['*Amélioration* et', '*résolution de problèmes*']},
    {at: 181.0, fin: 185.6, titre: 'Former l’encadrement', lignes: ['*Chefs d’équipe*, *cadres*,', '*techniciens*']},
    {at: 185.6, fin: 188.6, titre: 'Sensibiliser', lignes: ['*l’ensemble* du personnel']},
  ],
};
export const RESPQHSE_FRAMES = s(D.fin + DUREE_COUVERTURE);
export const ResponsableQhse: React.FC = () => <CapsuleVoix d={D} />;
