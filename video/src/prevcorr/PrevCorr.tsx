import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Cadre, Ecriture, Effaceur, MAIN, useMesure} from '../dicotb/DicoTableauBlanc';
import {Dessin, TB} from '../tableaublanc/TableauBlanc';
import {AvecCouverture, DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {CHEMINS} from './chemins';

/**
 * « Action préventive / action corrective » — animation tableau blanc pédagogique (≈ 1 min 55).
 * Voix d'origine découpée en 4 passages (définitions, objectifs, chronologie), séquences dessinées sur musique entre
 * les passages : accroche, chaîne préventive en 5 étapes + bouclier, chaîne corrective en 6 étapes, frise
 * chronologique, synthèse en deux colonnes et phrase finale. Fond blanc légèrement quadrillé, marine / orange / vert.
 */
const DOS = 'prevcorr';
const VERT = '#1F9D55';
const ORANGE = TB.etiquette;
const NAVY = '#0D2B6B';

/* ---------- découpage de la voix d'origine : [début source, fin source, début dans la vidéo] ---------- */
const VOIX: [number, number, number][] = [
  [0.2, 8.25, 8.0], // définition de l'action préventive
  [8.25, 15.35, 31.0], // définition de l'action corrective
  [15.35, 52.64, 58.0], // objectifs + chronologie
];
const FIN = 114.2;

/* ---------- briques graphiques ---------- */
const Quadrillage: React.FC = () => (
  <AbsoluteFill
    style={{
      background: '#fff',
      backgroundImage: 'linear-gradient(#EDF1F6 2px, transparent 2px), linear-gradient(90deg, #EDF1F6 2px, transparent 2px)',
      backgroundSize: '60px 60px',
    }}
  />
);

const Scene: React.FC<{rubrique: string; children: React.ReactNode; efface?: number}> = ({rubrique, children, efface}) => (
  <AbsoluteFill>
    <Quadrillage />
    <div style={{position: 'absolute', left: 60, top: 296, fontFamily: sansFont, fontWeight: 800, fontSize: 32, color: NAVY, opacity: 0.75}}>{rubrique}</div>
    {children}
    {efface !== undefined && <Effaceur at={efface} />}
  </AbsoluteFill>
);

/** Flèche tracée à main levée (corps puis pointe). */
const Fleche: React.FC<{at: number; x0: number; y0: number; x1: number; y1: number; couleur?: string; duree?: number; ep?: number}> = ({at, x0, y0, x1, y1, couleur = NAVY, duree = 0.35, ep = 7}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const x = x0 + (x1 - x0) * p;
  const y = y0 + (y1 - y0) * p;
  const a = Math.atan2(y1 - y0, x1 - x0);
  const L = 26;
  const pointe = p >= 1 ? `M ${x1 - L * Math.cos(a - 0.5)} ${y1 - L * Math.sin(a - 0.5)} L ${x1} ${y1} L ${x1 - L * Math.cos(a + 0.5)} ${y1 - L * Math.sin(a + 0.5)}` : '';
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <path d={`M ${x0} ${y0} Q ${(x0 + x) / 2 + 6} ${(y0 + y) / 2 - 4} ${x} ${y}`} fill="none" stroke={couleur} strokeWidth={ep} strokeLinecap="round" />
      {pointe && <path d={pointe} fill="none" stroke={couleur} strokeWidth={ep} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

/** Trait droit (séparations, frise). */
const Trait: React.FC<{at: number; duree: number; x0: number; y0: number; x1: number; y1: number; couleur?: string; ep?: number}> = ({at, duree, x0, y0, x1, y1, couleur = '#BFC6D1', ep = 5}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <line x1={x0} y1={y0} x2={x0 + (x1 - x0) * p} y2={y0 + (y1 - y0) * p} stroke={couleur} strokeWidth={ep} strokeLinecap="round" />
    </svg>
  );
};

/** Bouclier vert de la prévention : contour tracé, remplissage, coche blanche. */
const Bouclier: React.FC<{at: number; x: number; y: number; taille: number}> = ({at, x, y, taille}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + 0.6, easeInOut);
  const f = prog(t, at + 0.55, at + 0.85);
  const c = prog(t, at + 0.8, at + 1.05);
  const d = 'M 50 4 L 92 18 Q 92 70 50 96 Q 8 70 8 18 Z';
  return (
    <svg width={taille} height={taille} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${1 + 0.08 * Math.sin(Math.min(1, c) * Math.PI)})`}}>
      <path d={d} fill={VERT} fillOpacity={f} stroke={NAVY} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeLinejoin="round" />
      <polyline points="30,50 45,65 72,36" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c} />
    </svg>
  );
};

/** Pastille numérotée qui apparaît. */
const Pastille: React.FC<{at: number; x: number; y: number; n: string; couleur: string}> = ({at, x, y, n, couleur}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.2);
  return (
    <div style={{position: 'absolute', left: x - 28, top: y - 28, width: 56, height: 56, borderRadius: 28, background: couleur, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`}}>{n}</div>
  );
};

const Illu: React.FC<{nn: string; at: number; duree: number; x: number; y: number; largeur: number}> = ({nn, at, duree, x, y, largeur}) => {
  const ch = CHEMINS[nn];
  if (!ch) return null;
  return <Dessin id={`${DOS}${nn}-${Math.round(at * 10)}`} trait={`${DOS}/${nn}-trait.png`} couleur={`${DOS}/${nn}-couleur.png`} chemin={ch} at={at} duree={duree} couleurA={at + duree + 0.05} x={x} y={y} largeur={largeur} main={MAIN} />;
};

/* ---------- scènes (temps locaux) ---------- */
const Accroche: React.FC = () => (
  <Scene rubrique="Prévention · correction" efface={7.45}>
    <Ecriture lignes={['Faut-il attendre', 'un *accident* pour agir ?']} at={0.1} lps={26} taille={70} y={360} />
    <Illu nn="01" at={1.8} duree={2.3} x={210} y={560} largeur={660} />
    <Ecriture lignes={['ACTION PRÉVENTIVE']} at={4.9} lps={30} taille={58} y={1260} couleur={VERT} />
    <Ecriture lignes={['ACTION CORRECTIVE']} at={5.9} lps={30} taille={58} y={1380} couleur={ORANGE} />
    <Fleche at={4.6} x0={120} y0={1300} x1={180} y1={1300} couleur={VERT} duree={0.2} />
    <Fleche at={5.6} x0={120} y0={1420} x1={180} y1={1420} couleur={ORANGE} duree={0.2} />
  </Scene>
);

/** Définition : titre coloré, définition écrite, illustration. */
const Definition: React.FC<{titre: string; couleur: string; lignes: string[]; nn: string; lps: number; duree: number}> = ({titre, couleur, lignes, nn, lps, duree}) => {
  const fin = 0.1 + titre.length / 18;
  const debut = fin + 0.2;
  const dessin = debut + lignes.join('').length / lps + 0.1;
  return (
    <Scene rubrique="Définition" efface={duree - 0.34}>
      <Ecriture lignes={[titre]} at={0.1} lps={18} taille={92} y={360} couleur={couleur} />
      <Trait at={fin} duree={0.3} x0={180} y0={480} x1={900} y1={480} couleur={couleur} ep={8} />
      <Ecriture lignes={lignes} at={debut} lps={lps} taille={50} y={530} />
      <Illu nn={nn} at={dessin} duree={Math.max(1.2, duree - dessin - 1.4)} x={190} y={530 + lignes.length * 58 + 50} largeur={700} />
    </Scene>
  );
};

type Etape = {label: string; at: number; nn: string};
/** Chaîne d'étapes verticale : icône + pastille + libellé, flèches entre les étapes. */
const Chaine: React.FC<{titre: string; etapes: Etape[]; couleur: string; y0: number; h: number; icone: number; duree: number; fin?: React.ReactNode}> = ({titre, etapes, couleur, y0, h, icone, duree, fin}) => (
  <Scene rubrique={couleur === VERT ? 'Action préventive' : 'Action corrective'} efface={duree - 0.34}>
    <Ecriture lignes={[titre]} at={0.1} lps={26} taille={54} y={340} />
    {etapes.map((e, i) => {
      const y = y0 + i * h;
      return (
        <React.Fragment key={i}>
          {i > 0 && <Fleche at={e.at - 0.35} x0={110 + icone / 2} y0={y - h + icone + 8} x1={110 + icone / 2} y1={y - 6} couleur={couleur} duree={0.3} />}
          <Illu nn={e.nn} at={e.at} duree={1.0} x={110} y={y} largeur={icone} />
          <Pastille at={e.at} x={100} y={y + 10} n={String(i + 1)} couleur={couleur} />
          <Ecriture lignes={[e.label]} at={e.at + 0.35} lps={30} taille={44} y={y + icone / 2 - 30} x={150 + icone} couleur={i === etapes.length - 1 ? couleur : NAVY} />
        </React.Fragment>
      );
    })}
    {fin}
  </Scene>
);

const Objectifs: React.FC<{duree: number; a: number; b: number}> = ({duree, a, b}) => (
  <Scene rubrique="Deux objectifs" efface={duree - 0.34}>
    <Ecriture lignes={['Deux *objectifs*']} at={0.1} lps={20} taille={76} y={350} />
    <Trait at={0.6} duree={0.5} x0={540} y0={500} x1={540} y1={1640} />
    <Ecriture lignes={['PRÉVENTIVE']} at={a} lps={22} taille={50} y={520} x={60} couleur={VERT} />
    <Ecriture lignes={['éviter', 'l’*événement*']} at={a + 0.6} lps={24} taille={46} y={600} x={60} />
    <Illu nn="07" at={a + 1.6} duree={1.4} x={50} y={780} largeur={450} />
    <Ecriture lignes={['CORRECTIVE']} at={b} lps={22} taille={50} y={520} x={590} couleur={ORANGE} />
    <Ecriture lignes={['qu’il ne se', 'répète *jamais*']} at={b + 0.6} lps={24} taille={46} y={600} x={590} />
    <Illu nn="14" at={b + 1.6} duree={1.4} x={580} y={780} largeur={450} />
  </Scene>
);

type Station = {nom: string; at: number; desc: string[]; nn: string; couleur: string};
const Chronologie: React.FC<{duree: number; stations: Station[]}> = ({duree, stations}) => {
  const Y0 = 470;
  const H = 300;
  return (
    <Scene rubrique="Chronologie" efface={duree - 0.34}>
      <Ecriture lignes={['Chronologie d’un *incident*']} at={0.1} lps={24} taille={62} y={345} />
      <Trait at={0.9} duree={1.2} x0={100} y0={Y0} x1={100} y1={Y0 + 4 * H - 40} couleur={NAVY} ep={8} />
      {stations.map((st, i) => {
        const y = Y0 + i * H;
        return (
          <React.Fragment key={i}>
            <Pastille at={st.at} x={100} y={y + 34} n={String(i + 1)} couleur={st.couleur} />
            <Ecriture lignes={[st.nom]} at={st.at + 0.1} lps={20} taille={50} y={y + 4} x={150} couleur={st.couleur} />
            <Ecriture lignes={st.desc} at={st.at + 0.8} lps={30} taille={32} y={y + 76} x={150} />
            <Illu nn={st.nn} at={st.at + 1.4} duree={1.2} x={760} y={y - 10} largeur={270} />
          </React.Fragment>
        );
      })}
    </Scene>
  );
};

const Synthese: React.FC = () => (
  <Scene rubrique="À retenir">
    <Ecriture lignes={['À *retenir*']} at={0.1} lps={20} taille={80} y={350} />
    <Trait at={0.5} duree={0.6} x0={540} y0={490} x1={540} y1={1100} couleur={NAVY} />
    <Bouclier at={0.6} x={190} y={500} taille={150} />
    <Ecriture lignes={['ACTION', 'PRÉVENTIVE']} at={0.9} lps={22} taille={48} y={680} x={60} couleur={VERT} />
    <Ecriture lignes={['Empêcher qu’un', 'problème ne', '*survienne*']} at={2.0} lps={24} taille={38} y={820} x={60} />
    <Ecriture lignes={['ACTION', 'CORRECTIVE']} at={4.2} lps={22} taille={48} y={680} x={590} couleur={ORANGE} />
    <Ecriture lignes={['Éliminer la cause', 'd’un problème', 'survenu pour éviter', 'sa *répétition*']} at={5.3} lps={26} taille={36} y={820} x={590} />
    <svg width={160} height={160} viewBox="0 0 100 100" style={{position: 'absolute', left: 730, top: 505}}>
      <circle cx={42} cy={42} r={28} fill="none" stroke={ORANGE} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={0} />
      <line x1={62} y1={62} x2={90} y2={90} stroke={NAVY} strokeWidth={11} strokeLinecap="round" />
    </svg>
    <Effaceur at={8.6} />
  </Scene>
);

const Final: React.FC = () => (
  <Scene rubrique="Le réflexe QHSE">
    <Ecriture lignes={['En management QHSE,', 'on ne se contente', 'pas de *réparer* :']} at={0.05} lps={26} taille={62} y={520} />
    <Ecriture lignes={['on *anticipe*,', 'on *analyse*', 'et on *améliore*.']} at={2.3} lps={22} taille={72} y={860} couleur={NAVY} />
    <Fleche at={4.6} x0={200} y0={1180} x1={880} y1={1180} couleur={VERT} duree={0.5} ep={9} />
  </Scene>
);

const FinLogo: React.FC = () => {
  const ch = CHEMINS['99'];
  return (
    <AbsoluteFill>
      <Quadrillage />
      <Ecriture lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lps={34} taille={62} y={430} />
      {ch && <Dessin id={`${DOS}fin`} trait={`${DOS}/99-trait.png`} couleur={`${DOS}/99-couleur.png`} chemin={ch} at={1.4} duree={1.2} x={110} y={760} largeur={860} main={MAIN} />}
    </AbsoluteFill>
  );
};

/* ---------- montage ---------- */
type Bloc = {at: number; fin: number; el: React.ReactNode};
const PREV: Etape[] = [
  {label: 'Danger', at: 0.6, nn: '03'},
  {label: 'Identification', at: 3.4, nn: '04'},
  {label: 'Analyse du risque', at: 6.2, nn: '05'},
  {label: 'Mesure préventive', at: 9.0, nn: '06'},
  {label: 'Risque maîtrisé', at: 11.8, nn: '07'},
];
const CORR: Etape[] = [
  {label: 'Incident / accident', at: 0.6, nn: '09'},
  {label: 'Arrêt et sécurisation', at: 3.6, nn: '10'},
  {label: 'Prise en charge', at: 6.6, nn: '11'},
  {label: 'Analyse des causes', at: 9.6, nn: '12'},
  {label: 'Action corrective', at: 12.6, nn: '13'},
  {label: 'Vérification', at: 15.6, nn: '14'},
];
const O = 42.65; // décalage source → vidéo du 3e passage de voix
const BLOCS: Bloc[] = [
  {at: 0, fin: 7.8, el: <Accroche />},
  {at: 7.8, fin: 16.25, el: <Definition titre="Action préventive" couleur={VERT} lignes={['éliminer la cause d’une', 'non-conformité *potentielle*', 'avant qu’elle ne survienne']} nn="02" lps={22} duree={8.45} />},
  {at: 16.25, fin: 30.8, el: <Chaine titre="Détecter avant l’accident" etapes={PREV} couleur={VERT} y0={460} h={236} icone={180} duree={14.55} fin={<Bouclier at={13.0} x={800} y={460 + 4 * 236 - 10} taille={190} />} />},
  {at: 30.8, fin: 38.3, el: <Definition titre="Action corrective" couleur={ORANGE} lignes={['éliminer la cause d’une', 'non-conformité *détectée*', 'ou déjà survenue']} nn="08" lps={22} duree={7.5} />},
  {at: 38.3, fin: 57.8, el: <Chaine titre="Après l’accident : 6 étapes" etapes={CORR} couleur={ORANGE} y0={440} h={205} icone={160} duree={19.5} />},
  {at: 57.8, fin: 67.95, el: <Objectifs duree={10.15} a={16.4 + O - 57.8} b={20.3 + O - 57.8} />},
  {
    at: 67.95,
    fin: 95.4,
    el: (
      <Chronologie
        duree={27.45}
        stations={[
          {nom: 'AVANT', at: 28.9 + O - 67.95, desc: ['risque identifié :', '*action préventive*'], nn: '15', couleur: VERT},
          {nom: 'JOUR J', at: 35.5 + O - 67.95, desc: ['l’accident ou la', 'non-conformité *survient*'], nn: '16', couleur: '#C62828'},
          {nom: 'IMMÉDIATEMENT', at: 39.0 + O - 67.95, desc: ['correction : on stoppe', 'les *conséquences*'], nn: '17', couleur: NAVY},
          {nom: 'APRÈS ANALYSE', at: 45.7 + O - 67.95, desc: ['causes profondes :', '*action corrective*'], nn: '18', couleur: ORANGE},
        ]}
      />
    ),
  },
  {at: 95.4, fin: 104.35, el: <Synthese />},
  {at: 104.35, fin: 110.6, el: <Final />},
  {at: 110.6, fin: FIN, el: <FinLogo />},
];

/** Musique discrète : plus présente entre les passages de voix. */
const Musique: React.FC = () => {
  const f = useCurrentFrame() / 30;
  const enVoix = VOIX.some(([a, b, at]) => f > at - 0.4 && f < at + (b - a) + 0.3);
  const base = enVoix ? 0.05 : 0.15;
  const fondu = interpolate(f, [0, 1, FIN - 2.5, FIN], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <Audio src={staticFile('musique-charte.m4a')} volume={base * fondu} />;
};

export const PREVCORR_FRAMES = s(FIN + DUREE_COUVERTURE);

export const PrevCorrTB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[0.1, 4.9, 5.9, 7.9, 16.35, 30.9, 38.4, 57.9, 68.05, 95.5, 104.6, 110.7].map((at) => ({at, s: 'stylo', v: 0.18})),
    ...[...PREV.map((e) => e.at + 16.25), ...CORR.map((e) => e.at + 38.3)].map((at) => ({at: at + 0.35, s: 'stylo', v: 0.15})),
    ...BLOCS.slice(0, -2).map((b) => ({at: b.fin - 0.34, s: 'soft-whoosh', v: 0.18})),
    {at: 16.25 + 13.0, s: 'validation', v: 0.22},
    {at: 104.2, s: 'soft-whoosh', v: 0.18},
  ];
  return (
    <AvecCouverture
      couverture={{modele: 'duel', mots: ['PRÉVENTIVE', 'CORRECTIVE'], lignes: ['Préventive', 'ou *corrective* ?'], accroche: 'Agir avant ou après le problème', badge: 'La différence *clé*', images: [`${DOS}/07-couleur.png`, `${DOS}/12-couleur.png`]}}
      cadre={<Cadre />}
    >
      {BLOCS.map((b, i) => (
        <Sequence key={i} from={s(b.at)} durationInFrames={s(b.fin - b.at)} layout="none">
          {b.el}
        </Sequence>
      ))}
      {VOIX.map(([a, b, at], i) => (
        <Sequence key={i} from={s(at)} durationInFrames={s(b - a)} layout="none">
          <Audio src={staticFile(`${DOS}/voix.m4a`)} startFrom={s(a)} />
        </Sequence>
      ))}
      <Musique />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
