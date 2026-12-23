import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import koffiChemin from './koffi-chemin.json';

/**
 * Format « tableau blanc » (skill capsule-tableau-blanc) : fond blanc, étiquette orange « Format n/N », titre noir
 * très gras écrit par une main au feutre, puis un dessin au trait tracé par la même main (elle suit réellement les
 * traits, case encrée après case encrée), et enfin la colorisation qui balaie le dessin en diagonale pendant que la
 * main sort de l'image. Le trait et l'ordre de tracé se préparent avec tools/lineart.py et tools/trace-path.py.
 */
export const TB = {fond: '#FFFFFF', encre: '#0F0F0F', etiquette: '#C45129'};

export type Chemin = {w: number; h: number; case: number; points: number[][]};

/** Feutre blanc à capuchon noir tenu en biais ; la pointe est au point (0, 0). Remplacé par `main` si fourni. */
const Feutre: React.FC = () => (
  <svg width={420} height={420} viewBox="0 0 420 420" style={{position: 'absolute', left: -6, top: -8, overflow: 'visible'}}>
    <g transform="rotate(-38 0 0)">
      <path d="M0 0 L26 -9 L26 9 Z" fill="#1B1B1B" />
      <rect x={24} y={-15} width={46} height={30} rx={6} fill="#2A2A2A" />
      <rect x={66} y={-19} width={210} height={38} rx={14} fill="#F7F7F5" stroke="#BDBDBD" strokeWidth={2} />
      <rect x={270} y={-17} width={60} height={34} rx={10} fill="#1B1B1B" />
      <rect x={90} y={-13} width={150} height={6} rx={3} fill="#E3E3E0" />
    </g>
  </svg>
);

/** Image de main détourée : `pointe` = position de la pointe du feutre (fractions 0–1), `ratio` = hauteur / largeur. */
export type MainImg = string | {src: string; pointe: [number, number]; ratio: number; largeur?: number};

/** La main (ou le feutre seul si aucune image), pointe posée en (x, y). */
export const Main: React.FC<{x: number; y: number; main?: MainImg; pointe?: [number, number]; largeur?: number}> = ({x, y, main, pointe = [0.08, 0.05], largeur = 520}) => {
  const t = useT();
  const jx = Math.sin(t * 23) * 1.5;
  const jy = Math.cos(t * 19) * 1.5;
  const m = typeof main === 'string' ? {src: main, pointe, ratio: 1.5, largeur} : main;
  const w = m?.largeur ?? largeur;
  return (
    <div style={{position: 'absolute', left: x + jx, top: y + jy, zIndex: 20, pointerEvents: 'none'}}>
      {m ? <Img src={staticFile(m.src)} style={{position: 'absolute', width: w, left: -m.pointe[0] * w, top: -m.pointe[1] * w * m.ratio, filter: 'drop-shadow(0 18px 22px rgba(0,0,0,0.22))'}} /> : <Feutre />}
    </div>
  );
};

/** Étiquette orange + titre écrit lettre à lettre par la main. Renvoie aussi l'instant de fin d'écriture. */
export const TitreEcrit: React.FC<{etiquette: string; lignes: string[]; at: number; lettresParSeconde?: number; taille?: number; main?: MainImg; jusqua?: number; top?: number}> = ({etiquette, lignes, at, lettresParSeconde = 16, taille = 84, main, jusqua = Infinity, top = 200}) => {
  const t = useT();
  const mesure = React.useMemo(() => {
    const ctx = document.createElement('canvas').getContext('2d')!;
    ctx.font = `900 ${taille}px Montserrat`;
    return (txt: string) => ctx.measureText(txt).width;
  }, [taille]);
  if (t < at || t >= jusqua) return null;
  const total = lignes.join('').length;
  const n = Math.floor((t - at) * lettresParSeconde);
  const ecrit = n < total;
  let reste = n;
  let mainPos: [number, number] | null = null;
  const x0 = 64;
  const y0 = top;
  const lh = taille * 1.08;
  return (
    <>
      {etiquette && <div style={{position: 'absolute', left: x0, top: 120, fontFamily: sansFont, fontWeight: 800, fontSize: 40, color: TB.etiquette}}>{etiquette}</div>}
      {lignes.map((l, i) => {
        const vis = Math.max(0, Math.min(l.length, reste));
        reste -= l.length;
        if (ecrit && vis > 0 && vis < l.length + 1 && reste < 0) mainPos = [x0 + mesure(l.slice(0, vis)), y0 + i * lh + taille * 0.78];
        return (
          <div key={i} style={{position: 'absolute', left: x0, top: y0 + i * lh, fontFamily: sansFont, fontWeight: 900, fontSize: taille, color: TB.encre, letterSpacing: -1, whiteSpace: 'pre'}}>
            {l.slice(0, vis)}
          </div>
        );
      })}
      {mainPos && <Main x={mainPos[0]} y={mainPos[1]} main={main} />}
    </>
  );
};

/** Découpe le chemin en traits continus (la main se lève entre deux traits éloignés). */
const traits = (c: Chemin) => {
  const out: {debut: number; pts: number[][]}[] = [];
  c.points.forEach((p, i) => {
    const prev = c.points[i - 1];
    if (!prev || Math.hypot(p[0] - prev[0], p[1] - prev[1]) > c.case * 1.6) out.push({debut: i, pts: [p]});
    else out[out.length - 1].pts.push(p);
  });
  return out;
};

/**
 * Dessin au trait tracé par la main, puis colorisé en diagonale.
 * trait / couleur : images de même taille (public/…), chemin : sortie de tools/trace-path.py.
 */
export const Dessin: React.FC<{id: string; trait: string; couleur: string; chemin: Chemin; at: number; duree: number; couleurA?: number; x: number; y: number; largeur: number; main?: MainImg; /** la main est gérée ailleurs (moteur premium) */ sansMain?: boolean}> = ({id, trait, couleur, chemin, at, duree, couleurA, x, y, largeur, main, sansMain}) => {
  const t = useT();
  const segs = React.useMemo(() => traits(chemin), [chemin]);
  if (t < at) return null;
  const k = largeur / chemin.w;
  const hauteur = chemin.h * k;
  const N = chemin.points.length;
  const n = Math.floor(prog(t, at, at + duree, (v) => v) * N);
  const tc = couleurA ?? at + duree + 0.25;
  const c = prog(t, tc, tc + 0.45, easeInOut); // avancée de la colorisation diagonale
  const head = chemin.points[Math.max(0, Math.min(N - 1, n - 1))];
  // pendant la colorisation, la main suit le front diagonal puis sort en bas à droite
  const mainXY: [number, number] | null =
    t < at + duree ? [x + head[0] * k, y + head[1] * k] : t < tc ? null : c < 1 ? [x + c * largeur * 1.2, y + c * hauteur * 1.2] : null;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: largeur, height: hauteur}}>
        <svg width={largeur} height={hauteur} viewBox={`0 0 ${chemin.w} ${chemin.h}`} style={{position: 'absolute', inset: 0}}>
          <defs>
            <mask id={`m-${id}`} maskUnits="userSpaceOnUse">
              {segs.map((sg, i) => {
                const vis = Math.max(0, Math.min(sg.pts.length, n - sg.debut));
                if (vis <= 0) return null;
                return <polyline key={i} points={sg.pts.slice(0, vis).map((p) => p.join(',')).join(' ')} fill="none" stroke="#fff" strokeWidth={chemin.case * 2.4} strokeLinecap="round" strokeLinejoin="round" />;
              })}
            </mask>
          </defs>
          <image href={staticFile(trait)} width={chemin.w} height={chemin.h} mask={`url(#m-${id})`} />
        </svg>
        {c > 0 && (
          <Img
            src={staticFile(couleur)}
            style={{position: 'absolute', inset: 0, width: '100%', height: '100%', clipPath: `polygon(0 0, ${c * 220}% 0, 0 ${c * 220}%)`}}
          />
        )}
      </div>
      {mainXY && !sansMain && <Main x={mainXY[0]} y={mainXY[1]} main={main} />}
    </>
  );
};

/** Démonstration : un « format » complet (titre écrit, dessin tracé, colorisation), sur l'illustration de Koffi. */
export const TableauBlancDemo: React.FC = () => (
  <AbsoluteFill style={{background: TB.fond}}>
    <TitreEcrit etiquette="Format 1/3" lignes={['Le classeur', 'parfait']} at={0.2} />
    <Dessin id="koffi" trait="tableaublanc/koffi-trait.png" couleur="tableaublanc/koffi-couleur.png" chemin={koffiChemin as Chemin} at={1.6} duree={4.2} x={140} y={560} largeur={800} />
    <SoundDesign cues={SFX_DEMO} />
  </AbsoluteFill>
);
export const TABLEAUBLANC_DEMO_FRAMES = s(8);

const SFX_DEMO: Sfx[] = [
  ...[0.2, 0.8].map((at) => ({at, s: 'stylo', v: 0.25})),
  ...Array.from({length: 7}, (_, i) => ({at: 1.6 + i * 0.6, s: 'stylo', v: 0.22})),
  {at: 6.05, s: 'soft-whoosh', v: 0.25},
];

