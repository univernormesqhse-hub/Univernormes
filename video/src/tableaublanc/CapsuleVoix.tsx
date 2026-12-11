import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Cadre, Ecriture, Effaceur, MAIN, useMesure} from '../dicotb/DicoTableauBlanc';
import {Chemin, Dessin, Main, TB} from './TableauBlanc';
import {AvecCouverture, CouvertureProps} from './Couverture';

/**
 * Moteur commun des capsules « tableau blanc sur voix d'origine » (skill capsule-tableau-blanc), au rendu identique au
 * Dictionnaire de la prévention : cadre UNIVERSNORMES, vraie main au feutre, coup d'effaceur entre deux idées.
 * Chaque temps : le titre s'écrit en grand et se souligne à main levée, les lignes s'écrivent dessous (passages entre
 * *astérisques* en orange), puis l'illustration NN-couleur.png (si elle existe) est tracée et colorisée.
 * Fin : la devise s'écrit, le logo (dessin 99) se dessine et se colorise.
 */
export type TempsCapsule = {at: number; fin: number; titre: string; lignes: string[]; /** numéro d'illustration si différent du rang */ image?: string};
export type DonneesCapsule = {dossier: string; rubrique: string; couverture: CouvertureProps; temps: TempsCapsule[]; finAt: number; fin: number; chemins: Record<string, Chemin>;
  /** voix très rapide (temps de 1,5 à 3 s) : écriture et tracé accélérés sur les temps courts */
  rapide?: boolean};
const ORANGE = TB.etiquette;

/** Trait orange ondulé tracé à main levée sous le titre. */
const Soulignement: React.FC<{at: number; duree: number; x0: number; x1: number; y: number}> = ({at, duree, x0, x1, y}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const N = 60;
  const pts = Array.from({length: Math.max(2, Math.round(N * p))}, (_, i) => {
    const k = i / N;
    return [x0 + (x1 - x0) * k, y + Math.sin(k * 7.5) * 5 + k * 6] as [number, number];
  });
  const tete = pts[pts.length - 1];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={ORANGE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {p < 1 && <Main x={tete[0]} y={tete[1]} main={MAIN} />}
    </>
  );
};

const longueur = (l: string) => l.replace(/\*/g, '').length;

export const Temps: React.FC<{t: TempsCapsule; i: number; n: number; d: DonneesCapsule; dernier: boolean}> = ({t, i, n, d, dernier}) => {
  const duree = t.fin - t.at;
  const court = !!d.rapide && duree < 3.2;
  const lpsTitre = court ? 32 : 15;
  const nn = String(i + 1).padStart(2, '0');
  // titre : une ligne, le plus grand possible dans 940 px (Montserrat 900 ≈ 0,62 em par lettre)
  const tailleTitre = Math.min(130, Math.floor(940 / (longueur(t.titre) * 0.62)));
  const largeurTitre = useMesure(tailleTitre)(t.titre.replace(/\*/g, ''));
  const finTitre = 0.05 + longueur(t.titre) / lpsTitre;
  const yTitre = 380;
  const ySoul = yTitre + tailleTitre * 1.08;
  const tailleLignes = t.lignes.length ? Math.min(66, Math.floor(950 / (Math.max(...t.lignes.map(longueur)) * 0.6))) : 0;
  const yLignes = ySoul + 60;
  const debutLignes = finTitre + (court ? 0.1 : 0.35);
  const nbLettres = t.lignes.map(longueur).reduce((a, b) => a + b, 0);
  const lps = court ? Math.max(55, nbLettres / Math.max(0.3, (duree - debutLignes) * 0.3)) : Math.max(24, nbLettres / Math.max(0.6, (duree - debutLignes) * 0.38));
  const debutDessin = debutLignes + nbLettres / lps + 0.1;
  const im = t.image ?? nn;
  const chemin = d.chemins[im];
  // illustration : dans l'espace restant au-dessus du pied de page
  const yDessin = yLignes + t.lignes.length * tailleLignes * 1.12 + 40;
  const taille = Math.min(720, 1730 - yDessin);
  const dureeDessin = court ? Math.min(1.4, Math.max(0.35, duree - debutDessin - 0.6)) : Math.min(3.2, Math.max(0.9, duree - debutDessin - 1.2));
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: sansFont, fontWeight: 800, fontSize: 34, color: ORANGE}}>{d.rubrique}</div>
      <div style={{position: 'absolute', right: 60, top: 300, fontFamily: sansFont, fontWeight: 800, fontSize: 34, color: '#9A9A96'}}>
        {nn}/{String(n).padStart(2, '0')}
      </div>
      <Ecriture lignes={[t.titre]} at={0.05} lps={lpsTitre} taille={tailleTitre} y={yTitre} />
      <Soulignement at={finTitre} duree={court ? 0.15 : 0.32} x0={540 - largeurTitre / 2 - 10} x1={540 + largeurTitre / 2 + 10} y={ySoul} />
      {t.lignes.length > 0 && <Ecriture lignes={t.lignes} at={debutLignes} lps={lps} taille={tailleLignes} y={yLignes} />}
      {chemin && taille > 260 && (
        <Dessin id={`${d.dossier}${im}`} trait={`${d.dossier}/${im}-trait.png`} couleur={`${d.dossier}/${im}-couleur.png`} chemin={chemin} at={debutDessin} duree={dureeDessin} couleurA={debutDessin + dureeDessin + 0.05} x={540 - taille / 2} y={yDessin} largeur={taille} main={MAIN} />
      )}
      {!dernier && <Effaceur at={duree - 0.34} />}
    </AbsoluteFill>
  );
};

export const Fin: React.FC<{d: DonneesCapsule}> = ({d}) => {
  const chemin = d.chemins['99'];
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <Ecriture lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lps={34} taille={62} y={430} />
      {chemin && <Dessin id={`${d.dossier}fin`} trait={`${d.dossier}/99-trait.png`} couleur={`${d.dossier}/99-couleur.png`} chemin={chemin} at={1.5} duree={1.3} x={110} y={760} largeur={860} main={MAIN} />}
    </AbsoluteFill>
  );
};

export const CapsuleVoix: React.FC<{d: DonneesCapsule}> = ({d}) => {
  const sfx: Sfx[] = [
    ...[...d.temps.map((t) => t.at), d.finAt].flatMap((at) => [
      {at: at + 0.05, s: 'stylo', v: 0.2},
      {at: at + 1.1, s: 'stylo', v: 0.18},
      {at: at + 2.0, s: 'stylo', v: 0.16},
    ]),
    ...d.temps.slice(0, -1).map((t) => ({at: t.fin - 0.34, s: 'soft-whoosh', v: 0.18})),
  ];
  return (
    <AvecCouverture couverture={d.couverture} cadre={<Cadre />}>
      {d.temps.map((t, i) => (
        <Sequence key={i} from={s(t.at)} durationInFrames={s(t.fin - t.at)} layout="none">
          <Temps t={t} i={i} n={d.temps.length} d={d} dernier={i === d.temps.length - 1} />
        </Sequence>
      ))}
      <Sequence from={s(d.finAt)} durationInFrames={s(d.fin - d.finAt)} layout="none">
        <Fin d={d} />
      </Sequence>
      <Audio src={staticFile(`${d.dossier}/voix.m4a`)} />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
