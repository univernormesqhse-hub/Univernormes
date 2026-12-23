import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {getLength, getPointAtLength} from '@remotion/paths';
import {easeInOut, prog, useT} from '../anim';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Ecriture, Effaceur, Entourage, MAIN, useMesure} from '../dicotb/DicoTableauBlanc';
import {Dessin, Main} from '../tableaublanc/TableauBlanc';
import {CHEMINS as CH_RHSE} from '../responsablehse/chemins';

/**
 * « Identifier ou évaluer les risques ? » — whiteboard animation premium UNIVERSNORMES QHSE (1080 × 1920, 30 i/s).
 * Narration d'origine (public/voix-off-identification.m4a), contenu strictement repris de la capsule source :
 * définitions, exemple des 5 dangers, niveaux /16 (12, 8, 9, 16, 6), machine P 4 × G 4 = 16, résumé, règle d'or.
 * Schémas en SVG tracés progressivement (stroke-dashoffset) avec la main qui suit la pointe du tracé ;
 * texte écrit lettre à lettre par la même main ; coup d'effaceur entre les séquences.
 */
export const C = {navy: '#142B45', vert: '#168653', orange: '#F39A32', rouge: '#D94141', graphite: '#252525', blanc: '#FFFFFF'};

const INTRO = 2.0; // ouverture institutionnelle avant la voix
const VOIX_FIN = 55.6; // fin de la dernière phrase (+ marge)
const END = 60.4; // fin de la conclusion (temps voix)
export const IDENTWB_FRAMES = s(INTRO + END);

/* ---------- primitives ---------- */

/** Tracé SVG qui se dessine progressivement ; la main suit la pointe. */
const Trace: React.FC<{d: string; at: number; duree: number; c?: string; ep?: number; main?: boolean; remplir?: string; remplirA?: number}> = ({d, at, duree, c = C.graphite, ep = 7, main = true, remplir, remplirA}) => {
  const t = useT();
  const L = React.useMemo(() => getLength(d), [d]);
  if (t < at) return null;
  const p = prog(t, at, at + duree, easeInOut);
  const pt = p > 0 && p < 1 ? getPointAtLength(d, p * L) : null;
  const fA = remplirA ?? at + duree;
  const fo = remplir ? interpolate(t, [fA, fA + 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {remplir && <path d={d} fill={remplir} opacity={fo} stroke="none" />}
        <path d={d} fill="none" stroke={c} strokeWidth={ep} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      </svg>
      {main && pt && <Main x={pt.x} y={pt.y} main={MAIN} />}
    </>
  );
};

/** Texte écrit à la main, centré sur cx. */
const Ecrit: React.FC<{l: string[]; at: number; taille: number; y: number; cx?: number; x?: number; c?: string; accent?: string; lps?: number}> = ({l, at, taille, y, cx, x, c = C.graphite, accent = C.orange, lps = 20}) => {
  const m = useMesure(taille);
  const w = Math.max(...l.map((li) => m(li.replace(/\*/g, ''))));
  const x0 = x ?? (cx !== undefined ? cx - w / 2 : undefined);
  return <Ecriture lignes={l} at={at} lps={lps} taille={taille} y={y} x={x0} couleur={c} accent={accent} />;
};

const Titre: React.FC<{l: string; at?: number; y?: number; taille?: number}> = ({l, at = 0.12, y = 330, taille = 72}) => <Ecrit l={[l]} at={at} taille={taille} y={y} cx={540} c={C.navy} lps={24} />;

const rect = (x: number, y: number, w: number, h: number, r = 26) => `M${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;
const cercle = (cx: number, cy: number, r: number) => `M${cx},${cy - r} A${r},${r} 0 1,1 ${cx - 0.01},${cy - r} Z`;
const fleche = (x1: number, y1: number, x2: number, y2: number, k = 30) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p1 = [x2 - k * Math.cos(a - 0.5), y2 - k * Math.sin(a - 0.5)];
  const p2 = [x2 - k * Math.cos(a + 0.5), y2 - k * Math.sin(a + 0.5)];
  return `M${x1},${y1} L${x2},${y2} M${p1[0]},${p1[1]} L${x2},${y2} L${p2[0]},${p2[1]}`;
};
const loupe = (cx: number, cy: number, r: number) => `${cercle(cx, cy, r)} M${cx + r * 0.72},${cy + r * 0.72} L${cx + r * 1.55},${cy + r * 1.55}`;
const triangle = (cx: number, cy: number, r: number) => `M${cx},${cy - r} L${cx + r * 0.95},${cy + r * 0.65} L${cx - r * 0.95},${cy + r * 0.65} Z M${cx},${cy - r * 0.42} V${cy + r * 0.12} M${cx},${cy + r * 0.36} V${cy + r * 0.4}`;
const balance = (cx: number, cy: number, k: number) =>
  `M${cx},${cy - 90 * k} V${cy + 90 * k} M${cx - 60 * k},${cy + 90 * k} H${cx + 60 * k} M${cx - 110 * k},${cy - 60 * k} H${cx + 110 * k}` +
  ` M${cx - 110 * k},${cy - 60 * k} L${cx - 150 * k},${cy + 10 * k} M${cx - 110 * k},${cy - 60 * k} L${cx - 70 * k},${cy + 10 * k} M${cx - 155 * k},${cy + 10 * k} Q${cx - 110 * k},${cy + 55 * k} ${cx - 65 * k},${cy + 10 * k} Z` +
  ` M${cx + 110 * k},${cy - 60 * k} L${cx + 70 * k},${cy + 10 * k} M${cx + 110 * k},${cy - 60 * k} L${cx + 150 * k},${cy + 10 * k} M${cx + 65 * k},${cy + 10 * k} Q${cx + 110 * k},${cy + 55 * k} ${cx + 155 * k},${cy + 10 * k} Z`;

/** Apparition douce (pastille, chiffre). */
const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const t = useT();
  const p = prog(t, at, at + 0.3, easeInOut);
  if (t < at) return null;
  return <div style={{position: 'absolute', opacity: p, transform: `scale(${0.7 + 0.3 * p})`, ...style}}>{children}</div>;
};

/** Léger zoom continu sur la scène (respiration de caméra). */
const Zoom: React.FC<{duree: number; children: React.ReactNode; cy?: number}> = ({duree, children, cy = 960}) => {
  const t = useT();
  const z = 1 + 0.025 * Math.min(1, t / duree);
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `540px ${cy}px`}}>{children}</AbsoluteFill>;
};

/* ---------- habillage ---------- */

const Texture: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none', mixBlendMode: 'multiply', opacity: 0.05}}>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

const Signature: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 48, top: 44, display: 'flex', alignItems: 'center', gap: 16, zIndex: 28}}>
      <Img src={staticFile('promo/logo.png')} style={{height: 92}} />
    </div>
    <div style={{position: 'absolute', right: 52, top: 74, zIndex: 28, fontFamily: sansFont, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: C.navy}}>
      UNIVERSNORMES <span style={{color: C.vert}}>QHSE</span>
    </div>
    <div style={{position: 'absolute', left: 48, right: 48, top: 170, height: 3, background: `linear-gradient(90deg, ${C.vert}, ${C.vert}00)`, zIndex: 28}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', zIndex: 28, fontFamily: sansFont, fontWeight: 600, fontStyle: 'italic', fontSize: 28, color: C.navy, opacity: 0.75}}>
      Des normes aujourd’hui, <span style={{color: C.vert}}>un avenir durable demain</span>
    </div>
  </>
);

/* ---------- séquences (temps local) ---------- */

const SceneA: React.FC<{d: number}> = ({d}) => (
  <AbsoluteFill>
    <Zoom duree={d}>
      <Ecrit l={['*Identifier* ou', '*évaluer* les risques ?']} at={0.7} taille={74} y={300} cx={540} c={C.navy} lps={22} />
      <Trace d={rect(90, 640, 400, 520)} at={1.9} duree={0.6} c={C.vert} ep={8} />
      <Trace d={loupe(270, 850, 88)} at={2.45} duree={0.6} c={C.vert} ep={14} />
      <Ecrit l={['Identification']} at={2.95} taille={46} y={1060} cx={290} c={C.vert} lps={26} />
      <Trace d={rect(590, 640, 400, 520)} at={3.25} duree={0.55} c={C.orange} ep={8} />
      <Trace d={balance(790, 860, 1)} at={3.75} duree={0.6} c={C.orange} ep={9} />
      <Ecrit l={['Évaluation']} at={4.3} taille={46} y={1060} cx={790} c={C.orange} lps={26} />
      <Ecrit l={['≠']} at={3.6} taille={130} y={810} cx={540} c={C.rouge} lps={8} />
      <Ecrit l={['Quelle est la *différence* ?']} at={4.0} taille={50} y={1260} cx={540} c={C.graphite} accent={C.rouge} lps={30} />
    </Zoom>
    <Effaceur at={d - 0.34} />
  </AbsoluteFill>
);

const SceneB: React.FC<{d: number}> = ({d}) => (
  <AbsoluteFill>
    <Zoom duree={d}>
      <Titre l="*Identifier*, c’est *repérer*" />
      <Trace d={loupe(540, 860, 165)} at={0.6} duree={1.0} c={C.vert} ep={18} />
      <Trace d={triangle(540, 860, 92)} at={1.55} duree={0.6} c={C.rouge} ep={11} remplir="#D9414118" />
      <Trace d={fleche(420, 760, 250, 600)} at={2.05} duree={0.35} c={C.navy} />
      <Ecrit l={['les *dangers*']} at={2.3} taille={50} y={500} cx={250} accent={C.rouge} />
      <Trace d={fleche(660, 760, 830, 600)} at={2.8} duree={0.35} c={C.navy} />
      <Ecrit l={['les situations', 'à *risque*']} at={3.0} taille={46} y={460} cx={830} accent={C.rouge} lps={24} />
      <Trace d={fleche(390, 1010, 280, 1210)} at={4.6} duree={0.35} c={C.navy} />
      <Ecrit l={['susceptibles de causer', 'un *dommage*']} at={4.75} taille={46} y={1240} cx={330} accent={C.rouge} lps={34} />
      <Trace d={rect(30, 1222, 610, 136, 20)} at={5.55} duree={0.4} c={C.rouge} ep={5} main={false} />
    </Zoom>
    <Effaceur at={d - 0.34} />
  </AbsoluteFill>
);

const DANGERS: {txt: string; at: number; e?: [number, number, number, number]}[] = [
  {txt: 'Chute d’objets', at: 16.5, e: [770, 630, 75, 60]},
  {txt: 'Risque électrique', at: 18.2, e: [530, 905, 80, 72]},
  {txt: 'Glissade', at: 19.9, e: [680, 1000, 105, 60]},
  {txt: 'Machine', at: 22.4, e: [585, 800, 80, 50]},
  {txt: 'Absence d’EPI', at: 24.1},
];
const SceneC: React.FC<{d: number; t0: number}> = ({d, t0}) => (
  <AbsoluteFill>
    <Titre l="Par *exemple*" y={300} />
    <Dessin id="identwb-ex" trait="responsablehse/07-trait.png" couleur="responsablehse/07-couleur.png" chemin={CH_RHSE['07']} at={0.7} duree={2.6} couleurA={3.35} x={210} y={400} largeur={660} main={MAIN} />
    <Ecrit l={['*5 dangers* identifiés']} at={2.25} taille={50} y={1090} cx={540} c={C.navy} accent={C.rouge} lps={26} />
    {DANGERS.map((g, k) => {
      const a = g.at - t0;
      const col = k % 2;
      const row = Math.floor(k / 2);
      const x = k === 4 ? 320 : 70 + col * 500;
      const y = 1200 + row * 120;
      return (
        <React.Fragment key={k}>
          <Trace d={cercle(x + 34, y + 30, 32)} at={a} duree={0.3} c={C.rouge} ep={6} main={false} remplir={C.rouge} remplirA={a + 0.2} />
          <Pop at={a + 0.25} style={{left: x + 4, top: y + 4, width: 60, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: '#fff'}}>{k + 1}</Pop>
          <Ecrit l={[g.txt]} at={a + 0.15} taille={40} y={y + 6} x={x + 84} lps={26} />
          {g.e && <Entourage at={a + 0.1} duree={0.45} cx={g.e[0]} cy={g.e[1]} rx={g.e[2]} ry={g.e[3]} />}
        </React.Fragment>
      );
    })}
    <Effaceur at={d - 0.34} />
  </AbsoluteFill>
);

const NIVEAUX: [string, number, string][] = [
  ['Chute d’objets', 12, C.rouge],
  ['Risque électrique', 8, C.orange],
  ['Glissade', 9, C.orange],
  ['Machine', 16, C.rouge],
  ['Absence d’EPI', 6, C.vert],
];
const SceneD: React.FC<{d: number}> = ({d}) => (
  <AbsoluteFill>
    <Zoom duree={d}>
      <Titre l="*Évaluer*, c’est *hiérarchiser*" taille={68} />
      <Ecrit l={['analyser le *niveau* de chaque risque']} at={1.5} taille={44} y={440} cx={540} lps={30} />
      {NIVEAUX.map(([nom, v, col], k) => {
        const y = 600 + k * 140;
        const a = 2.4 + k * 0.72;
        return (
          <React.Fragment key={k}>
            <Ecrit l={[nom]} at={a} taille={40} y={y} x={90} lps={30} />
            <Trace d={`M90,${y + 78} H800`} at={a + 0.25} duree={0.25} c="#D9D9D6" ep={14} main={false} />
            <Trace d={`M90,${y + 78} H${90 + (710 * v) / 16}`} at={a + 0.4} duree={0.35} c={col} ep={14} />
            <Pop at={a + 0.7} style={{left: 830, top: y + 46, fontFamily: sansFont, fontWeight: 900, fontSize: 46, color: col}}>
              {v}
              <span style={{fontSize: 28, color: C.graphite}}>/16</span>
            </Pop>
          </React.Fragment>
        );
      })}
      <Trace d={rect(60, 600 + 3 * 140 - 22, 960, 140, 22)} at={6.45} duree={0.55} c={C.rouge} ep={7} />
      <Ecrit l={['→ *priorité n°1* de traitement']} at={7.0} taille={46} y={1330} cx={540} c={C.navy} accent={C.rouge} lps={30} />
    </Zoom>
    <Effaceur at={d - 0.34} />
  </AbsoluteFill>
);

const SceneE: React.FC<{d: number}> = ({d}) => {
  const cells = [0, 1, 2, 3];
  const gx = 330;
  const gy = 1190;
  const k = 100;
  return (
    <AbsoluteFill>
      <Titre l="Pour chaque *risque*" />
      <Ecrit l={['Exemple : la *machine*']} at={0.8} taille={46} y={440} cx={540} c={C.navy} lps={26} />
      <Trace d={cercle(290, 720, 125)} at={1.8} duree={0.6} c={C.navy} ep={10} />
      <Ecrit l={['4']} at={2.35} taille={120} y={650} cx={290} c={C.navy} lps={8} />
      <Ecrit l={['Probabilité']} at={2.5} taille={44} y={870} cx={290} c={C.navy} lps={26} />
      <Ecrit l={['×']} at={3.9} taille={110} y={655} cx={540} c={C.graphite} lps={8} />
      <Trace d={cercle(790, 720, 125)} at={4.4} duree={0.6} c={C.rouge} ep={10} />
      <Ecrit l={['4']} at={4.95} taille={120} y={650} cx={790} c={C.rouge} lps={8} />
      <Ecrit l={['Gravité']} at={5.1} taille={44} y={870} cx={790} c={C.rouge} lps={26} />
      <Ecrit l={['= criticité *16/16*']} at={6.2} taille={56} y={990} cx={540} c={C.navy} accent={C.rouge} lps={30} />
      <Ecrit l={['risque *prioritaire*']} at={6.7} taille={46} y={1075} cx={540} accent={C.rouge} lps={30} />
      {/* petite matrice 4 × 4, case P4 × G4 en rouge */}
      <Trace d={cells.map((i) => `M${gx},${gy + i * k} H${gx + 4 * k}`).join(' ') + ` M${gx},${gy + 4 * k} H${gx + 4 * k}` + cells.map((i) => ` M${gx + i * k},${gy} V${gy + 4 * k}`).join('') + ` M${gx + 4 * k},${gy} V${gy + 4 * k}`} at={6.2} duree={0.9} c={C.graphite} ep={4} />
      <Trace d={rect(gx + 3 * k + 6, gy + 6, k - 12, k - 12, 10)} at={7.1} duree={0.25} c={C.rouge} ep={5} main={false} remplir={C.rouge} />
      <Pop at={7.25} style={{left: gx + 3 * k, top: gy + 22, width: k, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: '#fff'}}>16</Pop>
      <Pop at={6.6} style={{left: gx - 70, top: gy + 170, fontFamily: sansFont, fontWeight: 800, fontSize: 30, color: C.navy, transform: 'rotate(-90deg)'}}>P</Pop>
      <Pop at={6.6} style={{left: gx + 185, top: gy + 4 * k + 10, fontFamily: sansFont, fontWeight: 800, fontSize: 30, color: C.rouge}}>G</Pop>
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const SceneF: React.FC<{d: number}> = ({d}) => (
  <AbsoluteFill>
    <Zoom duree={d}>
      <Titre l="En *résumé*" y={300} />
      <Trace d={rect(70, 460, 940, 400)} at={1.3} duree={0.6} c={C.vert} ep={8} />
      <Trace d={cercle(150, 545, 42)} at={1.6} duree={0.25} c={C.vert} ep={6} main={false} remplir={C.vert} />
      <Pop at={1.75} style={{left: 108, top: 515, width: 84, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 46, color: '#fff'}}>1</Pop>
      <Ecrit l={['*Identifier*']} at={1.7} taille={66} y={505} x={220} c={C.navy} accent={C.vert} lps={18} />
      <Ecrit l={['= trouver les *dangers*', 'et les *risques*']} at={2.35} taille={44} y={640} x={130} accent={C.vert} lps={30} />
      <Trace d={loupe(860, 690, 58)} at={3.6} duree={0.5} c={C.vert} ep={10} />
      <Trace d={fleche(540, 880, 540, 990, 26)} at={4.25} duree={0.3} c={C.navy} ep={8} />
      <Trace d={rect(70, 1010, 940, 430)} at={4.45} duree={0.6} c={C.orange} ep={8} />
      <Trace d={cercle(150, 1095, 42)} at={4.75} duree={0.25} c={C.orange} ep={6} main={false} remplir={C.orange} />
      <Pop at={4.9} style={{left: 108, top: 1065, width: 84, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 46, color: '#fff'}}>2</Pop>
      <Ecrit l={['*Évaluer*']} at={4.85} taille={66} y={1055} x={220} c={C.navy} accent={C.orange} lps={18} />
      <Ecrit l={['= déterminer leurs *niveaux*', 'et les *hiérarchiser*']} at={5.3} taille={44} y={1190} x={130} lps={30} />
      <Trace d={'M800,1380 V1320 M860,1380 V1270 M920,1380 V1220 M780,1385 H945'} at={7.0} duree={0.5} c={C.orange} ep={14} />
    </Zoom>
    <Effaceur at={d - 0.34} />
  </AbsoluteFill>
);

const SceneG: React.FC<{d: number}> = ({d}) => (
  <AbsoluteFill>
    <Titre l="La *règle d’or*" y={340} />
    <Ecrit l={['1. On *identifie* d’abord']} at={0.2} taille={62} y={640} cx={540} c={C.navy} accent={C.vert} lps={22} />
    <Trace d={fleche(540, 760, 540, 960, 40)} at={1.35} duree={0.35} c={C.navy} ep={12} />
    <Ecrit l={['2. Puis on *évalue*']} at={1.7} taille={62} y={1000} cx={540} c={C.navy} accent={C.orange} lps={22} />
    <Trace d={rect(80, 600, 920, 520, 30)} at={2.5} duree={0.5} c={C.vert} ep={6} />
    <Effaceur at={d - 0.34} />
  </AbsoluteFill>
);

/* ---------- ouverture et conclusion institutionnelles ---------- */

const Ouverture: React.FC = () => {
  const t = useT();
  const p = prog(t, 0.05, 0.6, easeInOut);
  return (
    <AbsoluteFill style={{background: C.blanc}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
        <Img src={staticFile('promo/logo.png')} style={{width: 520}} />
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 880, textAlign: 'center', fontFamily: sansFont, opacity: p}}>
        <div style={{fontWeight: 900, fontSize: 96, lineHeight: 1.02, color: C.navy, letterSpacing: -2}}>
          Identifier <span style={{color: C.rouge}}>≠</span>
          <br />
          <span style={{color: C.vert}}>Évaluer</span>
        </div>
        <div style={{marginTop: 30, fontWeight: 700, fontSize: 42, color: C.graphite}}>les risques professionnels</div>
        <div style={{marginTop: 60, display: 'inline-block', padding: '14px 34px', borderRadius: 50, background: C.navy, color: '#fff', fontWeight: 800, fontSize: 30, letterSpacing: 2}}>
          UNIVERSNORMES <span style={{color: C.orange}}>QHSE</span>
        </div>
      </div>
      <Effaceur at={INTRO - 0.34} />
    </AbsoluteFill>
  );
};

const Conclusion: React.FC = () => {
  const t = useT();
  const p = prog(t, 0.1, 0.8, easeInOut);
  return (
    <AbsoluteFill style={{background: C.blanc}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', opacity: p, transform: `scale(${0.92 + 0.08 * p})`}}>
        <Img src={staticFile('promo/logo.png')} style={{width: 600}} />
      </div>
      <Ecrit l={['Des normes aujourd’hui,', '*un avenir durable demain*']} at={0.9} taille={56} y={1050} cx={540} c={C.navy} accent={C.vert} lps={36} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: C.graphite, opacity: prog(t, 2.6, 3.0)}}>
        FORMATIONS · AUDITS · ACCOMPAGNEMENT · CONSEIL
      </div>
    </AbsoluteFill>
  );
};

/* ---------- montage ---------- */

const SCENES: {de: number; a: number; C: React.FC<{d: number; t0: number}>}[] = [
  {de: 0, a: 5.55, C: SceneA},
  {de: 5.55, a: 11.7, C: SceneB},
  {de: 11.7, a: 26.6, C: SceneC},
  {de: 26.6, a: 35.3, C: SceneD},
  {de: 35.3, a: 43.6, C: SceneE},
  {de: 43.6, a: 52.4, C: SceneF},
  {de: 52.4, a: VOIX_FIN, C: SceneG},
];

export const IdentWb: React.FC = () => {
  const ecritures = [0.7, 3.0, 5.7, 7.9, 10.3, 11.8, 14.0, 16.6, 18.3, 20.0, 22.5, 24.2, 26.7, 28.1, 29.0, 33.1, 35.4, 37.1, 39.7, 41.5, 43.7, 45.0, 48.1, 52.6, 54.1, VOIX_FIN + 0.9];
  const sfx: Sfx[] = [
    ...ecritures.map((at) => ({at: INTRO + at, s: 'stylo', v: 0.14})),
    {at: INTRO - 0.34, s: 'soft-whoosh', v: 0.16},
    ...SCENES.map((sc) => ({at: INTRO + sc.a - 0.34, s: 'soft-whoosh', v: 0.16})),
  ];
  return (
    <AbsoluteFill style={{background: C.blanc}}>
      <Sequence durationInFrames={s(INTRO)} layout="none">
        <Ouverture />
      </Sequence>
      <Sequence from={s(INTRO)} durationInFrames={s(VOIX_FIN)} layout="none">
        <Signature />
        {SCENES.map((sc, i) => (
          <Sequence key={i} from={s(sc.de)} durationInFrames={s(sc.a - sc.de)} layout="none">
            <sc.C d={sc.a - sc.de} t0={sc.de} />
          </Sequence>
        ))}
      </Sequence>
      <Sequence from={s(INTRO + VOIX_FIN)} layout="none">
        <Conclusion />
      </Sequence>
      <Sequence from={s(INTRO)} layout="none">
        <Audio src={staticFile('voix-off-identification.m4a')} />
      </Sequence>
      <Audio src={staticFile('musique-promo.m4a')} volume={(f) => interpolate(f, [0, s(INTRO), s(INTRO + VOIX_FIN), s(INTRO + VOIX_FIN + 1), s(INTRO + END - 1), s(INTRO + END)], [0.12, 0.05, 0.05, 0.14, 0.14, 0], {extrapolateRight: 'clamp'})} />
      <SoundDesign cues={sfx} />
      <Texture />
    </AbsoluteFill>
  );
};
