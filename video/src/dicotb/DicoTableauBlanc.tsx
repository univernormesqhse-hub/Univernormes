import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Dessin, Main, MainImg, TB} from '../tableaublanc/TableauBlanc';
import {CHEMINS} from './chemins';
import {AvecCouverture, DUREE_COUVERTURE} from '../tableaublanc/Couverture';

/**
 * « Dictionnaire de la prévention » (10 sigles, 40 s) refait au format tableau blanc (skill capsule-tableau-blanc),
 * sur la voix d'origine de la vidéo UNIVERSNORMES et dans son cadre (en-tête logo + bandeau « Formations · Audits ·
 * Accompagnement · Conseil », pied de page « Des normes aujourd'hui, un avenir durable demain »), recréé en HD.
 * Pour chaque sigle, une vraie main au feutre écrit le sigle, l'entoure, écrit la définition (initiales en orange),
 * trace l'illustration au trait puis la colorise ; un coup d'effaceur nettoie le tableau avant le sigle suivant.
 * Illustrations générées par l'utilisateur (public/dicotb/NN-couleur.png), préparées par tools/prepare-tableau.py.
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
export const DICOTB_FRAMES = s(END + DUREE_COUVERTURE);
const ORANGE = TB.etiquette;
const NAVY = '#0D2B6B';
const VERT = '#2EA043';

/** Photo de main fournie (bras entier, détouré sur fond magenta) : il monte du bas à droite, pointe du feutre en haut à gauche, comme un droitier au tableau. */
export const MAIN: MainImg = {src: 'dicotb/main.png', pointe: [0.0058, 0.0219], ratio: 1098 / 688, largeur: 1050};

/* ---------- Cadre de la vidéo d'origine, recréé en vectoriel ---------- */
export const Cadre: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30}}>
    {/* en-tête : bandeau marine à droite */}
    <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 455 0 L 1080 0 L 1080 86 L 520 86 Q 488 86 478 58 Z" fill={NAVY} />
      <path d="M 470 -4 C 452 150 430 236 340 252 C 250 268 110 258 -4 266" fill="none" stroke={VERT} strokeWidth={7} strokeLinecap="round" />
      {/* WhatsApp */}
      <g transform="translate(578 43)" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
        <path d="M -12 21 L -21 25 L -18 15 A 22 22 0 1 1 -12 21 Z" />
        <path d="M -8 -9 q -3 3 0 9 q 5 9 14 13 q 6 2 8 -2 l -1 -4 l -6 -2 l -3 3 q -6 -3 -9 -9 l 3 -3 l -2 -6 l -4 -1 z" fill="#fff" strokeWidth={1.5} />
      </g>
      <rect x={724} y={17} width={5} height={54} fill={VERT} />
    </svg>
    <div style={{position: 'absolute', left: 748, top: 20, fontFamily: sansFont, fontWeight: 800, fontSize: 19, lineHeight: 1.4, color: '#fff', letterSpacing: 0.3}}>
      FORMATIONS · AUDITS
      <br />
      ACCOMPAGNEMENT · CONSEIL
    </div>
    <Img src={staticFile('promo/logo.png')} style={{position: 'absolute', left: 18, top: 10, width: 360}} />
    {/* pied de page : bandeau marine incliné avec la devise */}
    <svg width={1080} height={170} style={{position: 'absolute', left: 0, top: 1750}}>
      <path d="M 560 45 L 1080 45 L 1080 170 L 470 170 Z" fill={NAVY} />
      <path d="M 532 40 L 446 172" stroke={VERT} strokeWidth={5} />
      <path d="M 596 62 L 634 62 L 600 160 L 562 160 Z" fill={VERT} />
    </svg>
    <div style={{position: 'absolute', left: 622, top: 1822, fontFamily: sansFont, fontStyle: 'italic', fontWeight: 800, fontSize: 31, lineHeight: 1.35, color: '#fff'}}>
      Des normes aujourd’hui,
      <br />
      <span style={{color: '#3CC35A'}}>un avenir durable demain</span>
    </div>
  </AbsoluteFill>
);

/* ---------- Écriture au feutre ---------- */
export const useMesure = (taille: number) =>
  React.useMemo(() => {
    const ctx = document.createElement('canvas').getContext('2d')!;
    ctx.font = `900 ${taille}px Montserrat`;
    return (txt: string) => ctx.measureText(txt).width;
  }, [taille]);

/**
 * Texte centré écrit au feutre dans l'ordre naturel (ligne par ligne, de gauche à droite) : chaque lettre se dévoile
 * progressivement de gauche à droite sous la pointe, qui monte et descend dans la lettre comme si elle la traçait.
 * Les majuscules (initiales du sigle) peuvent ressortir en orange.
 */
export const Ecriture: React.FC<{lignes: string[]; at: number; lps: number; taille: number; y: number; initiales?: boolean; couleur?: string; x?: number; accent?: string}> = ({lignes, at, lps, taille, y, initiales, couleur = TB.encre, x, accent = ORANGE}) => {
  const t = useT();
  const mesure = useMesure(taille);
  if (t < at) return null;
  const avance = (t - at) * lps; // lettres écrites, avec la fraction de la lettre en cours
  const total = lignes.join('').replace(/\*/g, '').length;
  let avant = 0;
  let pointe: [number, number] | null = null;
  const lh = taille * 1.12;
  return (
    <>
      {lignes.map((brute, i) => {
        // balisage : les passages entre astérisques (*mot*) ressortent en orange
        const orange: boolean[] = [];
        let dedans = false;
        for (const c of brute) {
          if (c === '*') dedans = !dedans;
          else orange.push(dedans);
        }
        const l = brute.replace(/\*/g, '');
        const x0 = x ?? 540 - mesure(l) / 2;
        const ici = Math.max(0, Math.min(l.length, avance - avant));
        const pleines = Math.floor(ici);
        const frac = ici - pleines;
        avant += l.length;
        const enCours = avance < total && ici > 0 && ici < l.length;
        const xLettre = x0 + mesure(l.slice(0, pleines));
        const wLettre = pleines < l.length ? mesure(l.slice(0, pleines + 1)) - mesure(l.slice(0, pleines)) : 0;
        if (enCours && l[pleines] !== ' ') {
          // la pointe balaie la lettre en zigzag : haut → bas → haut, en avançant vers la droite
          const zig = Math.abs(Math.sin(frac * Math.PI * 1.5));
          pointe = [xLettre + wLettre * frac, y + i * lh + taille * (0.22 + 0.62 * zig)];
        } else if (enCours) pointe = [xLettre + wLettre * frac, y + i * lh + taille * 0.75];
        const style = (c: string, k: number) => ((initiales && /[A-ZÀ-Ý]/.test(c)) || orange[k] ? {color: accent} : {});
        return (
          <div key={i} style={{position: 'absolute', left: x0, top: y + i * lh, fontFamily: sansFont, fontWeight: 900, fontSize: taille, color: couleur, whiteSpace: 'pre'}}>
            {[...l.slice(0, pleines)].map((c, k) => (
              <span key={k} style={style(c, k)}>
                {c}
              </span>
            ))}
            {pleines < l.length && frac > 0 && (
              <span style={{...style(l[pleines], pleines), display: 'inline-block', clipPath: `inset(-20% ${(1 - frac) * 100}% -20% 0)`}}>{l[pleines]}</span>
            )}
          </div>
        );
      })}
      {pointe && <Main x={pointe[0]} y={pointe[1]} main={MAIN} />}
    </>
  );
};

/** Ellipse tracée à main levée autour du sigle. */
export const Entourage: React.FC<{at: number; duree: number; cx: number; cy: number; rx: number; ry: number}> = ({at, duree, cx, cy, rx, ry}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const N = 90;
  const pt = (k: number): [number, number] => {
    const a = -Math.PI * 0.75 + k * Math.PI * 2 * 1.12;
    const w = 1 + 0.04 * Math.sin(k * 9) + 0.05 * k;
    return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w];
  };
  const pts = Array.from({length: Math.max(2, Math.round(N * p))}, (_, i) => pt(i / N));
  const tete = pts[pts.length - 1];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={ORANGE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {p < 1 && <Main x={tete[0]} y={tete[1]} main={MAIN} />}
    </>
  );
};

/** Coup d'effaceur : une brosse balaie le tableau de gauche à droite et efface tout. */
export const Effaceur: React.FC<{at: number; duree?: number}> = ({at, duree = 0.32}) => {
  const t = useT();
  if (t < at) return null;
  const x = -260 + prog(t, at, at + duree, easeInOut) * 1600;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(0, x + 120), background: TB.fond, zIndex: 25}} />
      <div style={{position: 'absolute', left: x, top: 520, width: 240, height: 900, transform: 'rotate(6deg)', zIndex: 26}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: 'linear-gradient(90deg, #2E2E2E, #4A4A4A)', boxShadow: '0 20px 40px rgba(0,0,0,0.25)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, borderRadius: '0 0 26px 26px', background: '#9A9A96'}} />
      </div>
    </>
  );
};

/* ---------- Un sigle ---------- */
const Sigle: React.FC<{t: Temps; i: number; dernier: boolean}> = ({t, i, dernier}) => {
  const d = t.fin - t.at;
  const tailleSigle = t.sigle.length > 4 ? 150 : 170;
  const finSigle = 0.05 + t.sigle.length / 14;
  const largeur = useMesure(tailleSigle)(t.sigle);
  const entourage = 0.32;
  const tailleSens = Math.min(70, Math.floor(940 / (Math.max(...t.sens.map((l) => l.length)) * 0.6)));
  // la définition s'écrit sur ~30 % du temps restant, le dessin occupe la suite
  const debutSens = finSigle + entourage;
  const lps = Math.max(26, t.sens.join('').length / Math.max(0.6, (d - debutSens) * 0.3));
  const debutDessin = debutSens + t.sens.join('').length / lps + 0.05;
  const dureeDessin = Math.max(0.9, d - debutDessin - 1.05);
  const chemin = CHEMINS[String(i + 1).padStart(2, '0')];
  const nn = String(i + 1).padStart(2, '0');
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: sansFont, fontWeight: 800, fontSize: 34, color: ORANGE}}>Dictionnaire de la prévention</div>
      <div style={{position: 'absolute', right: 60, top: 300, fontFamily: sansFont, fontWeight: 800, fontSize: 34, color: '#9A9A96'}}>{nn}/10</div>
      <Ecriture lignes={[t.sigle]} at={0.05} lps={14} taille={tailleSigle} y={375} />
      <Entourage at={finSigle} duree={entourage} cx={540} cy={375 + tailleSigle * 0.56} rx={largeur / 2 + 80} ry={tailleSigle * 0.7} />
      <Ecriture lignes={t.sens} at={debutSens} lps={lps} taille={tailleSens} y={640} initiales />
      {chemin && (
        <Dessin id={`d${nn}`} trait={`dicotb/${nn}-trait.png`} couleur={`dicotb/${nn}-couleur.png`} chemin={chemin} at={debutDessin} duree={dureeDessin} couleurA={debutDessin + dureeDessin + 0.05} x={190} y={t.sens.length > 2 ? 920 : 870} largeur={700} main={MAIN} />
      )}
      {!dernier && <Effaceur at={d - 0.34} />}
    </AbsoluteFill>
  );
};

/** Fin : la devise s'écrit, le logo officiel se dessine puis se colorise. */
const Fin: React.FC = () => {
  const chemin = CHEMINS['11'];
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      <Ecriture lignes={['Des normes aujourd’hui,', 'un avenir durable demain']} at={0.05} lps={34} taille={62} y={430} />
      {chemin && <Dessin id="logo" trait="dicotb/11-trait.png" couleur="dicotb/11-couleur.png" chemin={chemin} at={1.5} duree={1.3} x={110} y={760} largeur={860} main={MAIN} />}
    </AbsoluteFill>
  );
};

export const DicoTableauBlanc: React.FC = () => (
  <AvecCouverture
    couverture={{modele: 'dico', mots: ['QHSE', 'EPI', 'SST', 'DUERP', 'EPC', 'FDS', 'AT', 'RPS', 'HSE', 'PDCA'], lignes: ['Dictionnaire de', 'la *prévention*'], accroche: 'Les sigles QHSE à connaître', badge: '*10 sigles* en 40 secondes', images: ['dicotb/01-couleur.png', 'dicotb/04-couleur.png', 'dicotb/10-couleur.png']}}
    cadre={<Cadre />}
  >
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
  </AvecCouverture>
);

const SFX: Sfx[] = [
  ...[...TEMPS.map((t) => t.at), 36.6].flatMap((at) => [
    {at: at + 0.05, s: 'stylo', v: 0.2},
    {at: at + 1.1, s: 'stylo', v: 0.18},
    {at: at + 2.0, s: 'stylo', v: 0.16},
  ]),
  ...TEMPS.slice(0, -1).map((t) => ({at: t.fin - 0.34, s: 'soft-whoosh', v: 0.18})),
];
