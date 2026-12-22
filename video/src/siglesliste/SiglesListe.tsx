import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Cadre, Ecriture, Effaceur} from '../dicotb/DicoTableauBlanc';
import {TB} from '../tableaublanc/TableauBlanc';
import {AvecCouverture, DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {DonneesCapsule, Fin} from '../tableaublanc/CapsuleVoix';
import {CHEMINS} from '../siglesqhse/chemins';

/**
 * « Les sigles QHSE » refait au format « liste d'abréviations » (référence : HSE Tutorials, « HSE Abbreviations ») :
 * un tableau titré dans un cadre rouge, les sigles déjà inscrits en colonne, et la main écrit en bleu la définition
 * de chaque sigle au moment où la voix la prononce. Deux tableaux de 10 sigles séparés par un coup d'effaceur.
 */
const BLEU = '#1F4E9C';
const ROUGE = '#C62828';

export type Sigle = {sigle: string; def: string[]; at: number; fin: number};
const SIGLES: Sigle[] = [
  {sigle: 'AT', def: ['Accident du *travail*'], at: 3.4, fin: 6.2},
  {sigle: 'PA', def: ['*Presque* accident'], at: 6.2, fin: 7.6},
  {sigle: 'TF', def: ['Taux de *fréquence*'], at: 7.6, fin: 9.5},
  {sigle: 'TG', def: ['Taux de *gravité*'], at: 9.5, fin: 11.5},
  {sigle: 'IF', def: ['Indice de *fréquence*'], at: 11.5, fin: 13.6},
  {sigle: 'IG', def: ['Indice de *gravité*'], at: 13.6, fin: 15.5},
  {sigle: 'LTI', def: ['Accident avec', '*arrêt* de travail'], at: 15.5, fin: 18.0},
  {sigle: 'LTIR', def: ['Taux de fréquence des', 'accidents *avec arrêt*'], at: 18.0, fin: 21.2},
  {sigle: 'TRIR', def: ['Taux d’incidence des', 'accidents *enregistrables*'], at: 21.2, fin: 24.5},
  {sigle: 'MTI', def: ['Accident nécessitant un', '*traitement médical*'], at: 24.5, fin: 27.6},
  {sigle: 'FAI', def: ['Accident nécessitant', 'des *premiers soins*'], at: 27.6, fin: 30.8},
  {sigle: 'RWC', def: ['Accident avec', '*restriction* de travail'], at: 30.8, fin: 34.0},
  {sigle: 'DART', def: ['Jours d’*absence*, de *restriction*', 'ou de *changement de poste*'], at: 34.0, fin: 38.0},
  {sigle: 'SIF', def: ['Blessure *grave* ou *mortelle*'], at: 38.0, fin: 40.4},
  {sigle: 'SIFp', def: ['*Potentiel* de blessure', 'grave ou mortelle'], at: 40.4, fin: 43.5},
  {sigle: 'RCA', def: ['Analyse des *causes racines*'], at: 43.5, fin: 46.2},
  {sigle: 'ICAM', def: ['Méthode d’analyse des', '*causes d’incident*'], at: 46.2, fin: 49.6},
  {sigle: '5 Why', def: ['Méthode des *5 pourquoi*'], at: 49.6, fin: 51.2},
  {sigle: 'FTA', def: ['Analyse par', '*arbre des causes*'], at: 51.2, fin: 54.5},
  {sigle: 'JSA', def: ['Analyse de *sécurité*', 'du travail'], at: 54.5, fin: 56.9},
];

const TABLEAUX = [
  {debut: 0.2, fin: 27.6, sigles: SIGLES.slice(0, 10)},
  {debut: 27.6, fin: 56.9, sigles: SIGLES.slice(10)},
];

const Y0 = 520;
const PAS = 124;
const X_SIGLE = 70;
const X_DEF = 330;
const T_DEF = 36;

export const TitreEncadre: React.FC<{apparition: number; texte?: string}> = ({apparition, texte = 'Les sigles QHSE'}) => {
  const t = useT();
  const p = easeInOut(prog(t, apparition, apparition + 0.35));
  return (
    <div style={{position: 'absolute', top: 318, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: p}}>
      <div style={{border: `5px solid ${ROUGE}`, borderRadius: 6, padding: '10px 34px', fontFamily: sansFont, fontWeight: 900, fontSize: 60, color: ROUGE, background: '#fff', boxShadow: '4px 4px 0 rgba(198,40,40,0.18)'}}>
        {texte}
      </div>
    </div>
  );
};

/** Un tableau : titre encadré, colonne des sigles (déjà inscrits), définitions écrites à la main au fil de la voix. */
export const TableauListe: React.FC<{tb: {debut: number; fin: number; sigles: Sigle[]}; titre?: string; sousTitre?: string; initiales?: boolean; efface?: boolean; xDef?: number; tailleDef?: number; sousTitreAt?: number}> = ({tb, titre, sousTitre, sousTitreAt = 1.2, initiales, efface = true, xDef = X_DEF, tailleDef = T_DEF}) => (
  <AbsoluteFill style={{background: TB.fond}}>
    <TitreEncadre apparition={0.05} texte={titre} />
    {sousTitre && <Ecriture lignes={[sousTitre]} at={sousTitreAt} lps={16} taille={44} y={440} />}
    {tb.sigles.map((sg, k) => {
      const y = Y0 + k * PAS;
      const at = sg.at - tb.debut + 0.12;
      const n = sg.def.join('').replace(/\*/g, '').length;
      const lps = Math.max(12, n / Math.max(0.6, sg.fin - sg.at - 0.55));
      const yDef = y + 8 + (36 - tailleDef) / 2 - (sg.def.length - 1) * 21;
      return (
        <React.Fragment key={k}>
          <div style={{position: 'absolute', left: X_SIGLE, top: y, fontFamily: sansFont, fontWeight: 900, fontSize: 50, color: TB.encre, whiteSpace: 'pre'}}>
            <span style={{color: ROUGE}}>• </span>
            {sg.sigle}
          </div>
          <Ecriture lignes={sg.def} at={at} lps={lps} taille={tailleDef} y={yDef} x={xDef} couleur={BLEU} initiales={initiales} />
        </React.Fragment>
      );
    })}
    {efface && <Effaceur at={tb.fin - tb.debut - 0.34} />}
  </AbsoluteFill>
);

const D: DonneesCapsule = {
  dossier: 'siglesqhse',
  rubrique: 'Les sigles QHSE',
  chemins: CHEMINS,
  couverture: {
    modele: 'sigles',
    mots: SIGLES.map((x) => x.sigle),
    lignes: ['Les sigles', '*QHSE*'],
    accroche: 'à connaître absolument',
    badge: '*20 sigles* en 1 minute',
    images: ['siglesqhse/01-couleur.png'],
  },
  finAt: 56.9,
  fin: 59.9,
  temps: [],
};

export const SIGLESLISTE_FRAMES = s(D.fin + DUREE_COUVERTURE);

export const SiglesListeTB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[...SIGLES.map((x) => x.at), D.finAt].map((at) => ({at: at + 0.1, s: 'stylo', v: 0.18})),
    {at: 27.6 - 0.34, s: 'soft-whoosh', v: 0.18},
    {at: 56.9 - 0.34, s: 'soft-whoosh', v: 0.18},
  ];
  return (
    <AvecCouverture couverture={D.couverture} cadre={<Cadre />}>
      {TABLEAUX.map((tb, i) => (
        <Sequence key={i} from={s(tb.debut)} durationInFrames={s(tb.fin - tb.debut)} layout="none">
          <TableauListe tb={tb} sousTitre={i === 0 ? 'importants à *connaître*' : undefined} />
        </Sequence>
      ))}
      <Sequence from={s(D.finAt)} durationInFrames={s(D.fin - D.finAt)} layout="none">
        <Fin d={D} />
      </Sequence>
      <Audio src={staticFile('siglesqhse/voix.m4a')} />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
