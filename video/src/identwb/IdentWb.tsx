import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {MAIN} from '../dicotb/DicoTableauBlanc';
import {Dessin} from '../tableaublanc/TableauBlanc';
import {FileMain, MainUnique, Trace, Ecrit, Gomme, Effaceur, ellipse, rect, cercle, fleche, loupe, triangle, balance, Pop, Zoom, Texture, Signature, MARKER} from '../wbpremium/Premium';
import {CHEMINS as CH_RHSE} from '../responsablehse/chemins';

/**
 * « Identifier ou évaluer les risques ? » — whiteboard animation premium UNIVERSNORMES QHSE (1080 × 1920, 30 i/s).
 * Narration d'origine (public/voix-off-identification.m4a), contenu strictement repris de la capsule source :
 * définitions, exemple des 5 dangers, niveaux /16 (12, 8, 9, 16, 6), machine P 4 × G 4 = 16, résumé, règle d'or.
 *
 * Une seule main par séquence (classe FileMain) : chaque texte ou tracé « à la main » est mis en file, la main
 * passe de l'un à l'autre en glissant (jamais de téléportation), sort du cadre quand elle n'a rien à faire,
 * et écrit chaque lettre en un temps proportionnel à sa largeur (pointe qui monte et descend dans la lettre).
 */
import {C} from '../wbpremium/Premium';
export {C};

/** Voix ralentie à 90 % (ffmpeg atempo, timbre conservé) : tous les instants de la voix d'origine sont multipliés par R. */
const R = 1 / 0.9;
const v = (x: number) => x * R;
const COUV = 0.9; // couverture : effacée dès le début de la voix (0,8 s)
const VOIX_FIN = v(55.6); // fin de la dernière phrase (+ marge)
const END = VOIX_FIN + 4.8; // fin de la conclusion
export const IDENTWB_FRAMES = s(END);

/* ---------- séquences ---------- */
// Dans chaque séquence, les instants « voulus » passés à la file sont en temps de la voix d'origine, relatifs au début
// de la séquence (0 = dès que possible). La file les convertit (× R) et les décale si la main est encore occupée.

const T = (q: FileMain, l: string, y = 330, taille = 72, at = 0.1) => q.e(at, [l], taille, y, {cx: 540}, 16);

const SceneA: React.FC<{d: number}> = ({d}) => {
  const q = new FileMain(d, 'A', R);
  const ti = q.e(0.75, ['*Identifier* ou', '*évaluer* les risques ?'], 74, 300, {cx: 540}, 16);
  const aLo = q.t(0, 0.4, loupe(270, 850, 88));
  const id = q.e(0, ['Identification'], 46, 1060, {cx: 290}, 16);
  const aBa = q.t(0, 0.4, balance(790, 860, 1));
  const ev = q.e(0, ['Évaluation'], 46, 1060, {cx: 790}, 16);
  return (
    <AbsoluteFill>
      <Zoom duree={d}>
        <Ecrit w={ti} c={C.navy} />
        <Trace d={rect(90, 640, 400, 520)} at={aLo - 0.2} duree={0.5} c={C.vert} ep={8} />
        <Trace d={loupe(270, 850, 88)} at={aLo} duree={0.4} c={C.vert} ep={14} />
        <Ecrit w={id} c={C.vert} />
        <Pop at={aBa - 0.35} style={{left: 490, top: 760, width: 100, textAlign: 'center', fontFamily: MARKER, fontWeight: 400, fontSize: 130, color: C.rouge}}>≠</Pop>
        <Trace d={rect(590, 640, 400, 520)} at={aBa - 0.2} duree={0.5} c={C.orange} ep={8} />
        <Trace d={balance(790, 860, 1)} at={aBa} duree={0.4} c={C.orange} ep={9} />
        <Ecrit w={ev} c={C.orange} />
        <Pop at={Math.max(v(4.3), ev.a + 0.3)} style={{left: 0, right: 0, top: 1260, textAlign: 'center', fontFamily: MARKER, fontWeight: 400, fontSize: 54, color: C.graphite}}>
          Quelle est la <span style={{color: C.rouge}}>différence</span> ?
        </Pop>
        <MainUnique q={q} />
      </Zoom>
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const SceneB: React.FC<{d: number}> = ({d}) => {
  const q = new FileMain(d, 'B', R);
  const ti = T(q, '*Identifier*, c’est *repérer*');
  const aLo = q.t(0, 0.5, loupe(540, 860, 165));
  const aTr = q.t(0, 0.35, triangle(540, 860, 92));
  const aF1 = q.t(0, 0.22, fleche(420, 760, 250, 600));
  const dg = q.e(0, ['les *dangers*'], 50, 500, {cx: 250});
  const aF2 = q.t(0, 0.22, fleche(660, 760, 830, 600));
  const si = q.e(0, ['les situations', 'à *risque*'], 46, 460, {cx: 830}, 15);
  const aF3 = q.t(0, 0.22, fleche(390, 1010, 280, 1210));
  const dm = q.e(0, ['susceptibles de causer', 'un *dommage*'], 46, 1240, {cx: 330}, 16);
  return (
    <AbsoluteFill>
      <Zoom duree={d}>
        <Ecrit w={ti} c={C.navy} />
        <Trace d={loupe(540, 860, 165)} at={aLo} duree={0.5} c={C.vert} ep={18} />
        <Trace d={triangle(540, 860, 92)} at={aTr} duree={0.35} c={C.rouge} ep={11} remplir="#D9414118" />
        <Trace d={fleche(420, 760, 250, 600)} at={aF1} duree={0.22} c={C.navy} />
        <Ecrit w={dg} accent={C.rouge} />
        <Trace d={fleche(660, 760, 830, 600)} at={aF2} duree={0.22} c={C.navy} />
        <Ecrit w={si} accent={C.rouge} />
        <Trace d={fleche(390, 1010, 280, 1210)} at={aF3} duree={0.22} c={C.navy} />
        <Ecrit w={dm} accent={C.rouge} />
        <Trace d={rect(30, 1222, 610, 136, 20)} at={q.fin + 0.1} duree={0.3} c={C.rouge} ep={5} />
        <MainUnique q={q} />
      </Zoom>
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const DANGERS: {txt: string; at: number; e?: [number, number, number, number]}[] = [
  {txt: 'Chute d’objets', at: 16.5, e: [770, 630, 75, 60]},
  {txt: 'Risque électrique', at: 18.2, e: [530, 905, 80, 72]},
  {txt: 'Glissade', at: 19.9, e: [680, 1000, 105, 60]},
  {txt: 'Machine', at: 21.6, e: [585, 800, 80, 50]},
  {txt: 'Absence d’EPI', at: 24.1},
];
const SceneC: React.FC<{d: number; t0: number}> = ({d, t0}) => {
  const q = new FileMain(d, 'C', R);
  const ti = T(q, 'Par *exemple*', 300);
  const de = q.dessin(0.6, 2.6, CH_RHSE['07'], 210, 400, 660);
  const cinq = q.e(0, ['*5 dangers* identifiés'], 50, 1090, {cx: 540});
  const items = DANGERS.map((g, k) => {
    const col = k % 2;
    const row = Math.floor(k / 2);
    const x = k === 4 ? 320 : 70 + col * 500;
    const y = 1200 + row * 120;
    const aE = g.e ? q.t(g.at - t0, 0.4, ellipse(...g.e)) : null;
    const w = q.e(g.e ? 0 : g.at - t0, [g.txt], 40, y + 6, {x: x + 84});
    return {x, y, aE, w, aN: aE ?? w.a};
  });
  return (
    <AbsoluteFill>
      <Ecrit w={ti} c={C.navy} />
      <Dessin id="identwb-ex" trait="responsablehse/07-trait.png" couleur="responsablehse/07-couleur.png" chemin={CH_RHSE['07']} at={de.a} duree={2.6} couleurA={de.couleurA} x={210} y={400} largeur={660} sansMain />
      <Ecrit w={cinq} c={C.navy} accent={C.rouge} />
      {DANGERS.map((g, k) => {
        const {x, y, aE, w, aN} = items[k];
        return (
          <React.Fragment key={k}>
            {g.e && aE !== null && <Trace d={ellipse(...g.e)} at={aE} duree={0.4} c={C.orange} ep={8} />}
            <Trace d={cercle(x + 34, y + 30, 32)} at={aN} duree={0.3} c={C.rouge} ep={6} remplir={C.rouge} remplirA={aN + 0.2} />
            <Pop at={aN + 0.25} style={{left: x + 4, top: y + 4, width: 60, textAlign: 'center', fontFamily: MARKER, fontWeight: 400, fontSize: 40, color: '#fff'}}>{k + 1}</Pop>
            <Ecrit w={w} />
          </React.Fragment>
        );
      })}
      <MainUnique q={q} />
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const NIVEAUX: [string, number, string][] = [
  ['Chute d’objets', 12, C.rouge],
  ['Risque électrique', 8, C.orange],
  ['Glissade', 9, C.orange],
  ['Machine', 16, C.rouge],
  ['Absence d’EPI', 6, C.vert],
];
const SceneD: React.FC<{d: number}> = ({d}) => {
  const q = new FileMain(d, 'D', R);
  const ti = T(q, '*Évaluer*, c’est *hiérarchiser*', 330, 68);
  const so = q.e(1.4, ['analyser le *niveau* de chaque risque'], 44, 440, {cx: 540}, 17);
  const lignes = NIVEAUX.map(([nom, val], k) => {
    const y = 600 + k * 140;
    const w = q.e(k === 0 ? 2.4 : 0, [nom], 40, y, {x: 90}, 17);
    const aB = q.t(0, 0.28, `M90,${y + 78} H${90 + (710 * val) / 16}`);
    return {y, w, aB};
  });
  const aCa = q.t(6.5, 0.45, rect(60, 600 + 3 * 140 - 22, 960, 140, 22));
  const pr = q.e(0, ['→ *priorité n°1* de traitement'], 46, 1330, {cx: 540}, 17);
  return (
    <AbsoluteFill>
      <Zoom duree={d}>
        <Ecrit w={ti} c={C.navy} />
        <Ecrit w={so} />
        {NIVEAUX.map(([, val, col], k) => {
          const {y, w, aB} = lignes[k];
          return (
            <React.Fragment key={k}>
              <Ecrit w={w} />
              <Trace d={`M90,${y + 78} H800`} at={w.a + 0.1} duree={0.25} c="#D9D9D6" ep={14} />
              <Trace d={`M90,${y + 78} H${90 + (710 * val) / 16}`} at={aB} duree={0.28} c={col} ep={14} />
              <Pop at={aB + 0.28} style={{left: 830, top: y + 46, fontFamily: MARKER, fontWeight: 400, fontSize: 46, color: col}}>
                {val}
                <span style={{fontSize: 28, color: C.graphite}}>/16</span>
              </Pop>
            </React.Fragment>
          );
        })}
        <Trace d={rect(60, 600 + 3 * 140 - 22, 960, 140, 22)} at={aCa} duree={0.45} c={C.rouge} ep={7} />
        <Ecrit w={pr} c={C.navy} accent={C.rouge} />
        <MainUnique q={q} />
      </Zoom>
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const SceneE: React.FC<{d: number}> = ({d}) => {
  const cells = [0, 1, 2, 3];
  const gx = 330;
  const gy = 1190;
  const k = 100;
  const q = new FileMain(d, 'E', R);
  const ti = T(q, 'Pour chaque *risque*');
  const ex = q.e(0.8, ['Exemple : la *machine*'], 46, 440, {cx: 540});
  const aCP = q.t(1.8, 0.45, cercle(290, 720, 125));
  const p4 = q.e(0, ['4'], 120, 650, {cx: 290}, 10);
  const pr = q.e(0, ['Probabilité'], 44, 870, {cx: 290}, 16);
  const fo = q.e(3.6, ['×'], 110, 655, {cx: 540}, 10);
  const aCG = q.t(0, 0.45, cercle(790, 720, 125));
  const g4 = q.e(0, ['4'], 120, 650, {cx: 790}, 10);
  const gr = q.e(0, ['Gravité'], 44, 870, {cx: 790}, 16);
  const cr = q.e(6.0, ['= criticité *16/16*'], 56, 990, {cx: 540}, 17);
  const rp = q.e(0, ['risque *prioritaire*'], 46, 1075, {cx: 540}, 17);
  const aGr = q.fin - 0.6;
  const aCase = rp.a + rp.plan.duree + 0.1;
  return (
    <AbsoluteFill>
      <Ecrit w={ti} c={C.navy} />
      <Ecrit w={ex} c={C.navy} />
      <Trace d={cercle(290, 720, 125)} at={aCP} duree={0.45} c={C.navy} ep={10} />
      <Ecrit w={p4} c={C.navy} />
      <Ecrit w={pr} c={C.navy} />
      <Ecrit w={fo} />
      <Trace d={cercle(790, 720, 125)} at={aCG} duree={0.45} c={C.rouge} ep={10} />
      <Ecrit w={g4} c={C.rouge} />
      <Ecrit w={gr} c={C.rouge} />
      <Ecrit w={cr} c={C.navy} accent={C.rouge} />
      <Ecrit w={rp} accent={C.rouge} />
      {/* matrice 4 × 4 posée en fond pendant l'écriture (lignes de guidage, sans main), case P4 × G4 en rouge */}
      <Trace d={cells.map((i) => `M${gx},${gy + i * k} H${gx + 4 * k}`).join(' ') + ` M${gx},${gy + 4 * k} H${gx + 4 * k}` + cells.map((i) => ` M${gx + i * k},${gy} V${gy + 4 * k}`).join('') + ` M${gx + 4 * k},${gy} V${gy + 4 * k}`} at={aGr} duree={0.7} c="#9A9A9A" ep={3} />
      <Trace d={rect(gx + 3 * k + 6, gy + 6, k - 12, k - 12, 10)} at={aCase} duree={0.2} c={C.rouge} ep={5} remplir={C.rouge} />
      <Pop at={aCase + 0.15} style={{left: gx + 3 * k, top: gy + 22, width: k, textAlign: 'center', fontFamily: MARKER, fontWeight: 400, fontSize: 40, color: '#fff'}}>16</Pop>
      <Pop at={aGr + 0.4} style={{left: gx - 70, top: gy + 170, fontFamily: MARKER, fontSize: 40, color: C.navy, transform: 'rotate(-90deg)'}}>P</Pop>
      <Pop at={aGr + 0.4} style={{left: gx + 185, top: gy + 4 * k + 10, fontFamily: MARKER, fontSize: 40, color: C.rouge}}>G</Pop>
      <MainUnique q={q} />
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const SceneF: React.FC<{d: number}> = ({d}) => {
  const q = new FileMain(d, 'F', R);
  const ti = T(q, 'En *résumé*', 300, 72, 0.15);
  const aR1 = q.t(1.2, 0.4, rect(70, 460, 940, 400));
  const i1 = q.e(0, ['*Identifier*'], 66, 505, {x: 220}, 16);
  const l1 = q.e(0, ['= trouver les *dangers*', 'et les *risques*'], 44, 640, {x: 130}, 16);
  const aLo = q.t(0, 0.35, loupe(860, 690, 58));
  const aF = q.t(0, 0.22, fleche(540, 880, 540, 990, 26));
  const aR2 = q.t(4.4, 0.4, rect(70, 1010, 940, 430));
  const i2 = q.e(0, ['*Évaluer*'], 66, 1055, {x: 220}, 16);
  const l2 = q.e(0, ['= déterminer leurs *niveaux*', 'et les *hiérarchiser*'], 44, 1190, {x: 130}, 16);
  const aBa = q.t(0, 0.35, 'M800,1380 V1320 M860,1380 V1270 M920,1380 V1220 M780,1385 H945');
  return (
    <AbsoluteFill>
      <Zoom duree={d}>
        <Ecrit w={ti} c={C.navy} />
        <Trace d={rect(70, 460, 940, 400)} at={aR1} duree={0.4} c={C.vert} ep={8} />
        <Trace d={cercle(150, 545, 42)} at={aR1 + 0.3} duree={0.25} c={C.vert} ep={6} remplir={C.vert} />
        <Pop at={aR1 + 0.45} style={{left: 108, top: 515, width: 84, textAlign: 'center', fontFamily: MARKER, fontWeight: 400, fontSize: 46, color: '#fff'}}>1</Pop>
        <Ecrit w={i1} c={C.navy} accent={C.vert} />
        <Ecrit w={l1} accent={C.vert} />
        <Trace d={loupe(860, 690, 58)} at={aLo} duree={0.35} c={C.vert} ep={10} />
        <Trace d={fleche(540, 880, 540, 990, 26)} at={aF} duree={0.22} c={C.navy} ep={8} />
        <Trace d={rect(70, 1010, 940, 430)} at={aR2} duree={0.4} c={C.orange} ep={8} />
        <Trace d={cercle(150, 1095, 42)} at={aR2 + 0.3} duree={0.25} c={C.orange} ep={6} remplir={C.orange} />
        <Pop at={aR2 + 0.45} style={{left: 108, top: 1065, width: 84, textAlign: 'center', fontFamily: MARKER, fontWeight: 400, fontSize: 46, color: '#fff'}}>2</Pop>
        <Ecrit w={i2} c={C.navy} accent={C.orange} />
        <Ecrit w={l2} />
        <Trace d={'M800,1380 V1320 M860,1380 V1270 M920,1380 V1220 M780,1385 H945'} at={aBa} duree={0.35} c={C.orange} ep={14} />
        <MainUnique q={q} />
      </Zoom>
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

const SceneG: React.FC<{d: number}> = ({d}) => {
  const q = new FileMain(d, 'G', R);
  const ti = T(q, 'La *règle d’or*', 340, 72, 0.05);
  const u = q.e(0, ['1. On *identifie* d’abord'], 62, 640, {cx: 540}, 17);
  const aF = q.t(0, 0.25, fleche(540, 760, 540, 960, 40));
  const dd = q.e(0, ['2. Puis on *évalue*'], 62, 1000, {cx: 540}, 17);
  return (
    <AbsoluteFill>
      <Ecrit w={ti} c={C.navy} />
      <Ecrit w={u} c={C.navy} accent={C.vert} />
      <Trace d={fleche(540, 760, 540, 960, 40)} at={aF} duree={0.25} c={C.navy} ep={12} />
      <Ecrit w={dd} c={C.navy} accent={C.orange} />
      <Trace d={rect(80, 600, 920, 520, 30)} at={dd.a + dd.plan.duree + 0.05} duree={0.4} c={C.vert} ep={6} />
      <MainUnique q={q} />
      <Effaceur at={d - 0.34} />
    </AbsoluteFill>
  );
};

/* ---------- couverture et conclusion institutionnelles ---------- */

/** Couverture très courte (0,9 s), balayée par la gomme au moment où la voix commence. */
const Couverture: React.FC = () => {
  const t = useT();
  const x = -260 + prog(t, COUV - 0.34, COUV - 0.02, easeInOut) * 1600;
  return (
    <AbsoluteFill style={{zIndex: 40}}>
      <AbsoluteFill style={{background: C.blanc, clipPath: `inset(0 0 0 ${Math.max(0, x + 120)}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
          <Img src={staticFile('promo/logo.png')} style={{width: 520}} />
        </div>
        <div style={{position: 'absolute', left: 60, right: 60, top: 880, textAlign: 'center', fontFamily: sansFont}}>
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
      </AbsoluteFill>
      {t > COUV - 0.34 && <Gomme x={x} />}
    </AbsoluteFill>
  );
};

const Conclusion: React.FC = () => {
  const t = useT();
  const p = prog(t, 0.1, 0.8, easeInOut);
  const q = new FileMain(10, 'fin', R);
  const sl = q.e(0.8, ['Des normes aujourd’hui,', '*un avenir durable demain*'], 56, 1050, {cx: 540}, 16);
  return (
    <AbsoluteFill style={{background: C.blanc}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', opacity: p, transform: `scale(${0.92 + 0.08 * p})`}}>
        <Img src={staticFile('promo/logo.png')} style={{width: 600}} />
      </div>
      <Ecrit w={sl} c={C.navy} accent={C.vert} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: C.graphite, opacity: prog(t, 3.2, 3.6)}}>
        FORMATIONS · AUDITS · ACCOMPAGNEMENT · CONSEIL
      </div>
      <MainUnique q={q} />
    </AbsoluteFill>
  );
};

/* ---------- montage ---------- */

// bornes des séquences en temps de la voix d'origine (converties × R)
const SCENES: {de: number; a: number; C: React.FC<{d: number; t0: number}>}[] = [
  {de: 0, a: 5.55, C: SceneA},
  {de: 5.55, a: 11.7, C: SceneB},
  {de: 11.7, a: 26.6, C: SceneC},
  {de: 26.6, a: 35.3, C: SceneD},
  {de: 35.3, a: 43.6, C: SceneE},
  {de: 43.6, a: 52.4, C: SceneF},
  {de: 52.4, a: 55.6, C: SceneG},
];

export const IdentWb: React.FC = () => {
  const sfx: Sfx[] = [
    {at: COUV - 0.34, s: 'soft-whoosh', v: 0.16},
    ...SCENES.map((sc) => ({at: v(sc.a) - 0.34, s: 'soft-whoosh', v: 0.16})),
    ...[1.0, 6.0, 12.0, 17.0, 26.8, 35.5, 43.8, 52.6].map((at) => ({at: v(at), s: 'stylo', v: 0.12})),
  ];
  return (
    <AbsoluteFill style={{background: C.blanc}}>
      <Sequence durationInFrames={s(VOIX_FIN)} layout="none">
        <Signature />
        {SCENES.map((sc, i) => (
          <Sequence key={i} from={s(v(sc.de))} durationInFrames={s(v(sc.a)) - s(v(sc.de))} layout="none">
            <sc.C d={v(sc.a) - v(sc.de)} t0={sc.de} />
          </Sequence>
        ))}
      </Sequence>
      <Sequence durationInFrames={s(COUV)} layout="none">
        <Couverture />
      </Sequence>
      <Sequence from={s(VOIX_FIN)} layout="none">
        <Conclusion />
      </Sequence>
      <Audio src={staticFile('identwb/voix-90.m4a')} />
      <Audio src={staticFile('musique-promo.m4a')} volume={(f) => interpolate(f, [0, s(1), s(VOIX_FIN), s(VOIX_FIN + 1), s(END - 1), s(END)], [0.05, 0.05, 0.05, 0.14, 0.14, 0], {extrapolateRight: 'clamp'})} />
      <SoundDesign cues={sfx} />
      <Texture />
    </AbsoluteFill>
  );
};
