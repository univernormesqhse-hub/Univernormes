import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {s} from '../theme';
import {Cadre, Ecriture, Effaceur, MAIN} from '../dicotb/DicoTableauBlanc';
import {Dessin, TB} from '../tableaublanc/TableauBlanc';
import {CHEMINS} from '../dicotb/chemins';
import {FAMS} from '../familles/Familles';
import {FamillesCouverture} from '../familles/Couverture';
import {Sigle, TableauListe} from '../siglesliste/SiglesListe';

/**
 * « Les 40 familles de risques SST » refait au format « liste d'abréviations » (comme SiglesListe / DicoListe) :
 * 4 tableaux de 10 familles ; les numéros sont déjà inscrits, la main écrit le nom de chaque famille au moment
 * où la voix la prononce. Voix d'origine ; couverture d'origine.
 */
const COUV = 1.2;
const FIN_AT = 121.2;
const END = 126.0;
export const FAMILLESLISTE_FRAMES = s(END + COUV);

const ITEMS: Sigle[] = FAMS.map((f, i) => ({
  sigle: `${f.n}.`,
  def: [f.title.replace(/&/g, '*&*')],
  at: f.at,
  fin: i < FAMS.length - 1 ? FAMS[i + 1].at : 120.95,
}));
const TABLEAUX = [0, 1, 2, 3].map((k) => ({
  debut: k === 0 ? 0 : ITEMS[k * 10].at,
  fin: k < 3 ? ITEMS[(k + 1) * 10].at : FIN_AT,
  sigles: ITEMS.slice(k * 10, k * 10 + 10),
}));

const Fin: React.FC = () => (
  <AbsoluteFill style={{background: TB.fond}}>
    <Ecriture lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lps={34} taille={62} y={430} />
    {CHEMINS['11'] && <Dessin id="logo" trait="dicotb/11-trait.png" couleur="dicotb/11-couleur.png" chemin={CHEMINS['11']} at={1.5} duree={1.3} x={110} y={760} largeur={860} main={MAIN} />}
  </AbsoluteFill>
);

export const FamillesListeTB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[...ITEMS.map((x) => x.at), FIN_AT].map((at) => ({at: at + 0.1, s: 'stylo', v: 0.16})),
    ...TABLEAUX.map((tb) => ({at: tb.fin - 0.34, s: 'soft-whoosh', v: 0.18})),
  ];
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <Sequence from={s(COUV)} layout="none">
        {TABLEAUX.map((tb, i) => (
          <Sequence key={i} from={s(tb.debut)} durationInFrames={s(tb.fin - tb.debut)} layout="none">
            <TableauListe tb={tb} titre="Les 40 familles de risques" sousTitre={`familles *${i * 10 + 1}* à *${i * 10 + 10}*`} xDef={228} tailleDef={46} sousTitreAt={-10} />
          </Sequence>
        ))}
        <Sequence from={s(FIN_AT)} durationInFrames={s(END - FIN_AT)} layout="none">
          <Fin />
        </Sequence>
        <Audio src={staticFile('voix-off-40familles.m4a')} />
        <SoundDesign cues={sfx} />
        <Cadre />
      </Sequence>
      <Sequence durationInFrames={s(COUV)} layout="none">
        <FamillesCouverture />
        <Effaceur at={COUV - 0.34} />
      </Sequence>
    </AbsoluteFill>
  );
};
