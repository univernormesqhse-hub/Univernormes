import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Dessin, Main, TB, TitreEcrit} from '../tableaublanc/TableauBlanc';
import {CHEMINS} from './chemins';

/**
 * « Dictionnaire de la prévention » (10 sigles, 40 s) refait au format tableau blanc (skill capsule-tableau-blanc),
 * sur la voix d'origine de la vidéo UNIVERSNORMES. Le texte est le héros : pour chaque sigle, la main écrit le sigle
 * en très grand au centre, l'entoure d'un coup de feutre, puis écrit la définition dont les initiales du sigle
 * ressortent en orange ; un coup d'effaceur nettoie le tableau avant le sigle suivant. Fin : la devise s'écrit et le
 * logo officiel se dessine. Aucune illustration extérieure n'est nécessaire.
 */
type Temps = {at: number; fin: number; sigle: string; sens: string[]};

// Débuts calés sur la transcription de la voix (instant où le sigle est prononcé).
const TEMPS: Temps[] = [
  {at: 0.45, fin: 4.75, sigle: 'QHSE', sens: ['Qualité Hygiène', 'Sécurité Environnement']},
  {at: 4.75, fin: 8.2, sigle: 'HSE', sens: ['Hygiène Sécurité', 'Environnement']},
  {at: 8.2, fin: 11.15, sigle: 'SST', sens: ['Santé et Sécurité', 'au Travail']},
  {at: 11.15, fin: 15.35, sigle: 'EPI', sens: ['Équipement de', 'Protection Individuelle']},
  {at: 15.35, fin: 19.1, sigle: 'EPC', sens: ['Équipement de', 'Protection Collective']},
  {at: 19.1, fin: 23.65, sigle: 'DUERP', sens: ['Document Unique', "d'Évaluation des", 'Risques Professionnels']},
  {at: 23.65, fin: 26.4, sigle: 'AT', sens: ['Accident', 'du Travail']},
  {at: 26.4, fin: 29.75, sigle: 'FDS', sens: ['Fiche de Données', 'de Sécurité']},
  {at: 29.75, fin: 32.8, sigle: 'RPS', sens: ['Risques', 'PsychoSociaux']},
  {at: 32.8, fin: 36.6, sigle: 'PDCA', sens: ['Plan · Do', 'Check · Act']},
];
const END = 40.4;
export const DICOTB_FRAMES = s(END);
const ORANGE = TB.etiquette;

/** Mesure d'un texte dans la police réelle (Montserrat 900), pour placer la pointe du feutre au bout du mot. */
const useMesure = (taille: number) =>
  React.useMemo(() => {
    const ctx = document.createElement('canvas').getContext('2d')!;
    ctx.font = `900 ${taille}px Montserrat`;
    return (txt: string) => ctx.measureText(txt).width;
  }, [taille]);

/** Texte centré écrit lettre à lettre au feutre ; les majuscules (initiales du sigle) peuvent ressortir en orange. */
const Ecriture: React.FC<{lignes: string[]; at: number; lps: number; taille: number; y: number; initiales?: boolean; couleur?: string}> = ({lignes, at, lps, taille, y, initiales, couleur = TB.encre}) => {
  const t = useT();
  const mesure = useMesure(taille);
  if (t < at) return null;
  const n = Math.floor((t - at) * lps);
  const total = lignes.join('').length;
  let reste = n;
  let pointe: [number, number] | null = null;
  const lh = taille * 1.12;
  return (
    <>
      {lignes.map((l, i) => {
        const vis = Math.max(0, Math.min(l.length, reste));
        reste -= l.length;
        const x0 = 540 - mesure(l) / 2;
        if (n < total && vis > 0 && reste < 0) pointe = [x0 + mesure(l.slice(0, vis)), y + i * lh + taille * 0.8];
        return (
          <div key={i} style={{position: 'absolute', left: x0, top: y + i * lh, fontFamily: sansFont, fontWeight: 900, fontSize: taille, letterSpacing: 0, color: couleur, whiteSpace: 'pre'}}>
            {[...l.slice(0, vis)].map((c, k) => (
              <span key={k} style={initiales && /[A-ZÀ-Ý]/.test(c) ? {color: ORANGE} : undefined}>
                {c}
              </span>
            ))}
          </div>
        );
      })}
      {pointe && <Main x={pointe[0]} y={pointe[1]} />}
    </>
  );
};

/** Ellipse tracée à main levée autour du sigle (un peu plus d'un tour, légèrement irrégulière). */
const Entourage: React.FC<{at: number; duree: number; cx: number; cy: number; rx: number; ry: number}> = ({at, duree, cx, cy, rx, ry}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const tours = 1.12;
  const N = 90;
  const pt = (k: number): [number, number] => {
    const a = -Math.PI * 0.75 + k * Math.PI * 2 * tours;
    const w = 1 + 0.04 * Math.sin(k * 9) + 0.05 * k;
    return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w];
  };
  const pts = Array.from({length: Math.max(2, Math.round(N * p))}, (_, i) => pt((i / N) * 1));
  const tete = pts[pts.length - 1];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={ORANGE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {p < 1 && <Main x={tete[0]} y={tete[1]} />}
    </>
  );
};

/** Coup d'effaceur : une brosse balaie le tableau de gauche à droite et efface tout. */
const Effaceur: React.FC<{at: number; duree?: number}> = ({at, duree = 0.32}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const x = -260 + p * 1600;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(0, x + 120), background: TB.fond}} />
      <div style={{position: 'absolute', left: x, top: 560, width: 240, height: 900, transform: 'rotate(6deg)'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: 'linear-gradient(90deg, #2E2E2E, #4A4A4A)', boxShadow: '0 20px 40px rgba(0,0,0,0.25)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, borderRadius: '0 0 26px 26px', background: '#9A9A96'}} />
      </div>
    </>
  );
};

/** Un sigle : étiquette, sigle écrit en très grand, entourage, définition, coup d'effaceur. */
const Sigle: React.FC<{t: Temps; i: number; dernier: boolean}> = ({t, i, dernier}) => {
  const d = t.fin - t.at;
  const tailleSigle = t.sigle.length > 4 ? 200 : 240;
  const finSigle = 0.05 + t.sigle.length / 13;
  const mesure = useMesure(tailleSigle);
  const largeur = mesure(t.sigle);
  const entourage = Math.min(0.45, d * 0.12);
  // définition la plus grande possible sans dépasser 960 px de large (Montserrat 900 ≈ 0,58 em par lettre)
  const tailleSens = Math.min(96, Math.floor(960 / (Math.max(...t.sens.map((l) => l.length)) * 0.6)));
  const lps = Math.max(22, t.sens.join('').length / Math.max(0.8, d - finSigle - entourage - 0.9));
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <div style={{position: 'absolute', left: 64, top: 120, fontFamily: sansFont, fontWeight: 800, fontSize: 38, color: ORANGE}}>Dictionnaire de la prévention</div>
      <div style={{position: 'absolute', right: 64, top: 120, fontFamily: sansFont, fontWeight: 800, fontSize: 38, color: '#9A9A96'}}>
        {String(i + 1).padStart(2, '0')}/10
      </div>
      <Ecriture lignes={[t.sigle]} at={0.05} lps={13} taille={tailleSigle} y={560} />
      <Entourage at={finSigle} duree={entourage} cx={540} cy={560 + tailleSigle * 0.55} rx={largeur / 2 + 90} ry={tailleSigle * 0.72} />
      <Ecriture lignes={t.sens} at={finSigle + entourage} lps={lps} taille={tailleSens} y={1090} initiales />
      {!dernier && <Effaceur at={d - 0.34} />}
    </AbsoluteFill>
  );
};

/** Fin : la devise s'écrit, le logo officiel se dessine puis se colorise. */
const Fin: React.FC = () => {
  const chemin = CHEMINS['11'];
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <TitreEcrit etiquette="UNIVERSNORMES" lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lettresParSeconde={30} taille={66} />
      {chemin && <Dessin id="logo" trait="dicotb/11-trait.png" couleur="dicotb/11-couleur.png" chemin={chemin} at={1.35} duree={1.2} x={90} y={760} largeur={900} />}
    </AbsoluteFill>
  );
};

export const DicoTableauBlanc: React.FC = () => (
  <AbsoluteFill style={{background: TB.fond}}>
    {TEMPS.map((t, i) => (
      <Sequence key={t.sigle} from={s(t.at)} durationInFrames={s(t.fin - t.at)} layout="none">
        <Sigle t={t} i={i} dernier={i === TEMPS.length - 1} />
      </Sequence>
    ))}
    <Sequence from={s(36.6)} durationInFrames={s(END - 36.6)} layout="none">
      <Fin />
    </Sequence>
    <Audio src={staticFile('dicotb/voix.m4a')} />
    <SoundDesign cues={SFX} />
  </AbsoluteFill>
);

// bruits de feutre pendant l'écriture, souffle de l'effaceur avant chaque nouveau sigle
const SFX: Sfx[] = [
  ...[...TEMPS.map((t) => t.at), 36.6].flatMap((at) => [
    {at: at + 0.05, s: 'stylo', v: 0.2},
    {at: at + 1.1, s: 'stylo', v: 0.18},
  ]),
  ...TEMPS.slice(0, -1).map((t) => ({at: t.fin - 0.34, s: 'soft-whoosh', v: 0.18})),
];
