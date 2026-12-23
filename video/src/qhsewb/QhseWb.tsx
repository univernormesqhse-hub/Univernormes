import React from 'react';
import {CapsulePremium, OptionsPremium, framesPremium} from '../wbpremium/CapsulePremium';
import {C} from '../wbpremium/Premium';
import {D} from '../qhsedemarche/QhseDemarche';

/** « C'est quoi exactement le QHSE ? » au modèle whiteboard premium (voix d'origine ralentie à 88 %). */
const O: OptionsPremium = {
  voix: 'qhsedemarche/voix-88.m4a',
  r: 1 / 0.88,
  couv: 0.9,
  couverture: {
    lignes: (
      <>
        C’est quoi
        <br />
        le <span style={{color: C.orange}}>QHSE</span> ?
      </>
    ),
    sous: 'Les 4 piliers expliqués',
  },
};
export const QHSEWB_FRAMES = framesPremium(D, O);
export const QhseWb: React.FC = () => <CapsulePremium d={D} o={O} />;
