import React from 'react';
import {DonneesCapsule} from '../tableaublanc/CapsuleVoix';
import {Chemin} from '../tableaublanc/TableauBlanc';
import {CapsulePremium, OptionsPremium, TempsPremiumData, framesPremium} from '../wbpremium/CapsulePremium';
import {J, K, N, SCHEMAS} from './Schemas';
import {CHEMINS as RHSE} from '../responsablehse/chemins';
import {CHEMINS as ISB} from '../isobase/chemins';
import {CHEMINS as RQ} from '../respqhse/chemins';
import {CHEMINS as SQ} from '../siglesqhse/chemins';

/**
 * « 3 duels de métiers HSE » en whiteboard animation : inspecteur / auditeur, officier / ingénieur,
 * responsable santé au travail / hygiéniste industriel. Audio d'origine intégral, vitesse inchangée (public/duelshse/voix.m4a).
 * Tracés noirs (illustrations au trait, sans colorisation), bleu marine #0E2A5C et jaune #F2B705 pour l'essentiel.
 */
const ch = (pref: string, m: Record<string, Chemin>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [`${pref}/${k}`, v]));
const TEMPS: TempsPremiumData[] = [
  {at: 0.0, fin: 6.16, titre: 'Inspecteur ou auditeur ?', lignes: [], schema: 'duel1'},
  {at: 6.16, fin: 16.08, titre: 'L’inspecteur HSE', lignes: ['examine le *terrain* : conditions,', '*équipements*, *installations*, activités'], image: 'responsablehse/08'},
  {at: 16.08, fin: 23.84, titre: 'Pour identifier', lignes: [], schema: 'identifier'},
  {at: 23.84, fin: 30.28, titre: 'L’auditeur HSE', lignes: ['une évaluation *systématique*', 'du *système de management HSE*'], image: 'isobase/06'},
  {at: 30.28, fin: 41.6, titre: 'Les critères d’audit', lignes: [], schema: 'criteres'},
  {at: 41.6, fin: 45.84, titre: 'Officier ou ingénieur ?', lignes: [], schema: 'duel2'},
  {at: 45.84, fin: 52.48, titre: 'L’officier HSE', lignes: ['la *mise en œuvre* des', '*programmes HSE* sur le terrain'], image: 'responsablehse/09'},
  {at: 52.48, fin: 63.5, titre: 'Sur le terrain', lignes: [], schema: 'terrain'},
  {at: 63.5, fin: 68.92, titre: 'L’ingénieur HSE', lignes: ['les *aspects techniques*', 'de la gestion HSE'], image: 'respqhse/02'},
  {at: 68.92, fin: 82.64, titre: 'Ses missions', lignes: [], schema: 'ingenieur'},
  {at: 82.64, fin: 90.88, titre: 'Santé ou hygiène ?', lignes: [], schema: 'duel3'},
  {at: 90.88, fin: 98.2, titre: 'Le responsable santé', lignes: ['se concentre sur les *programmes*', 'de *santé des salariés*'], image: 'siglesqhse/11'},
  {at: 98.2, fin: 107.9, titre: 'Ses missions', lignes: [], schema: 'sante'},
  {at: 107.9, fin: 118.4, titre: 'L’hygiéniste industriel', lignes: ['*identifier*, *évaluer*, *maîtriser*', 'les facteurs environnementaux', 'pouvant causer des *maladies*'], image: 'respqhse/06'},
  {at: 118.4, fin: 127.6, titre: 'Mesurer l’exposition', lignes: [], schema: 'exposition'},
];
const D: DonneesCapsule = {
  dossier: 'duelshse',
  rubrique: '3 duels HSE',
  chemins: {...ch('responsablehse', RHSE), ...ch('isobase', ISB), ...ch('respqhse', RQ), ...ch('siglesqhse', SQ)},
  couverture: {modele: 'temple', mots: [], lignes: [], accroche: '', badge: '', images: []},
  finAt: 127.6,
  fin: 132.4,
  temps: TEMPS,
};
const O: OptionsPremium = {
  voix: 'duelshse/voix.m4a',
  r: 1,
  couv: 0.9,
  musique: false,
  traitSeul: true,
  couleurs: {titre: N, accent: N, texte: K, souligne: J, rubrique: N},
  schemas: SCHEMAS,
  couverture: {
    lignes: (
      <>
        <span style={{color: N}}>3 duels</span>
        <br />
        de métiers HSE
      </>
    ),
    sous: 'Inspecteur · Auditeur · Officier · Ingénieur · Santé · Hygiène',
  },
};
export const DUELSHSE_FRAMES = framesPremium(D, O);
export const DuelsHse: React.FC = () => <CapsulePremium d={D} o={O} />;
