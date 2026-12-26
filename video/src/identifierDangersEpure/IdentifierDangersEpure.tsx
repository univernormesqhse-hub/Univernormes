import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Quiz, Ref, Shock, Slam, Station, Vignette} from './old';
import {
  Check, cl, Cross, DOM, DMS, GOLD, GR, INK, Insigne, lerp, MUTE, NV, o, Obj, PhotoCard, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, Tile, Title, useS,
} from './kit';
import {HOT, M3, Machine3D, MACHINE_PARTS} from './Machine3D';

/**
 * « Comment identifier les dangers dans un environnement de travail » (voix de 2 min 29) — capsule montée dans le modèle
 * UNIVERSNORMES épuré, avec la mise en scène pédagogique en six séquences et une séquence 3D (règle 8) :
 * accroche (dangers visibles et dangers difficiles à détecter), explication (le danger, observer les lieux),
 * schéma 3D (scie circulaire à métaux montée pièce par pièce, découpe, vue éclatée), terrain (l'observation dans l'atelier),
 * audit (les dangers identifiés, la grille des familles de dangers), exigences (les sources à consulter, le rôle du QHSE)
 * et méthode (identifier, évaluer, prioriser, prévenir).
 * Une couleur et un insigne par réflexe : observer en bleu, questionner en vert, analyser en orange.
 * Aucune image générée : toutes les illustrations viennent du stock (`kit.tsx`).
 */
const I1 = 30.75, I2 = 46.4, I3 = 82.4, I4 = 97.95, I5 = 108.9, I6 = 129.4, END = 148.95;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 149.9, X1 = 156.5, X2 = 163.5, X3 = 172.2;
const OUTRO_AT = o(X3);
export const IDENTIFIER_DANGERS_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const OC = DOM.o.c, QC = DOM.q.c, AC = DOM.a.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Identifier un danger', '', 0], [o(I2), '02', "L'atelier de production", '', 1], [o(I3), '03', "Au-delà de l'observation", '', 2],
  [o(I4), '04', 'Les familles de dangers', '', 3], [o(I5), '05', 'Évaluer et coordonner', '', 0], [o(I6), '06', 'À retenir', '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · RECONNAÎTRE LE DANGER'], [o(10.4), '', 'ACCROCHE · VISIBLES OU CACHÉS'], [o(25.9), '', 'ACCROCHE · LA QUESTION'],
  [o(I1), '01', 'IDENTIFIER UN DANGER'], [o(I1 + 1.15), '01', 'EXPLICATION · LE DANGER'], [o(40.6), '01', 'EXPLICATION · OBSERVER'],
  [o(I2), '02', "L'ATELIER DE PRODUCTION"], [o(I2 + 1.15), '02', 'SCHÉMA 3D · LA MACHINE DE DÉCOUPE'], [o(M3.obs), '02', "TERRAIN · L'OBSERVATION"], [o(M3.dang), '02', 'AUDIT · LES DANGERS IDENTIFIÉS'], [o(M3.up0), '02', 'SCHÉMA 3D · VUE ÉCLATÉE'],
  [o(I3), '03', "AU-DELÀ DE L'OBSERVATION"], [o(I3 + 1.15), '03', 'EXIGENCES · LES SOURCES À CONSULTER'],
  [o(I4), '04', 'LES FAMILLES DE DANGERS'], [o(I4 + 1.15), '04', 'AUDIT · LA GRILLE DES FAMILLES'],
  [o(I5), '05', 'ÉVALUER ET COORDONNER'], [o(I5 + 1.15), '05', 'MÉTHODE · ÉTAPE PAR ÉTAPE'], [o(120.9), '05', 'EXIGENCES · LE RÔLE DU QHSE'],
  [o(I6), '06', 'À RETENIR'], [o(141.5), '06', 'LES TROIS RÉFLEXES'],
  [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, OC], [I2, NV], [I3, QC], [I4, AC], [I5, NV], [I6, GR], [X0, NV]];

/* ═════════════ petites briques ═════════════ */
const DefCard: React.FC<{at: number; y: number; c: string; k: string; children: React.ReactNode; out?: number}> = ({at, y, c, k, children, out}) => <Slide at={at} x={70} y={y} out={out}><div style={{width: 940, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${c}`, padding: '18px 26px', boxSizing: 'border-box'}}>
  <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: c}}>{k}</div>
  <div style={{fontWeight: 700, fontSize: 36, color: INK, marginTop: 6, lineHeight: 1.18}}>{children}</div>
</div></Slide>;
const Hl: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.35);
  return <span style={{color: k > 0.5 ? c : INK, backgroundImage: `linear-gradient(${c}33, ${c}33)`, backgroundRepeat: 'no-repeat', backgroundSize: `${k * 100}% 40%`, backgroundPosition: '0 90%'}}>{children}</span>;
};
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
const PopI: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  if (ts < at) return <div style={{visibility: 'hidden'}}>{children}</div>;
  const k = Math.min(1.06, sp(ts, at));
  return <div style={{transform: `scale(${0.35 + 0.65 * k})`, opacity: cl(prog(ts, at, at + 0.2))}}>{children}</div>;
};
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{children}</div></Pop>;
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; bad?: boolean; x?: number; w?: number}> = ({at, y, n, l, c, num, h = 100, fs = 32, bad, x = 70, w = 940}) => <Slide at={at} x={x} y={y} dx={120}>
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, maxWidth: 66, maxHeight: 66, borderRadius: 40, background: c, color: '#fff', fontWeight: 700, fontSize: Math.min(34, h * 0.26), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={Math.min(h * 0.8, 130)} />
    <div style={{flex: 1, fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>
    <div style={{position: 'relative', width: 64, height: 64, flexShrink: 0}}>{bad ? <Cross at={at + 0.6} x={32} y={32} r={30} /> : <Check at={at + 0.6} x={32} y={32} r={30} c={c} />}</div>
  </div>
</Slide>;
const Italic: React.FC<{at: number; y: number; children: React.ReactNode; fs?: number; c?: string; out?: number}> = ({at, y, children, fs = 30, c = NV, out}) => <Slide at={at} x={0} y={y} center dx={0} dy={20} out={out}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: fs, color: c, background: 'rgba(255,255,255,0.85)', borderRadius: 18, padding: '4px 16px'}}>{children}</div></Slide>;
const DownArrow: React.FC<{at: number; x: number; y0: number; y1: number; c?: string}> = ({at, x, y0, y1, c = GOLD}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.4, easeInOut);
  if (k <= 0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><line x1={x} y1={y0} x2={x} y2={lerp(y0, y1 - 18, k)} stroke={c} strokeWidth={10} strokeLinecap="round" />{k > 0.95 && <polygon points={`${x - 20},${y1 - 26} ${x + 20},${y1 - 26} ${x},${y1}`} fill={c} />}</svg>;
};
/** carte photo + texte sur une ligne */
const PhotoRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; h?: number; fs?: number; sub?: string}> = ({at, y, n, l, c, num, h = 260, fs = 36, sub}) => <Slide at={at} x={70} y={y} dx={130}><div style={{position: 'relative', width: 940, height: h, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', boxSizing: 'border-box'}}>
  {num && <div style={{width: 60, height: 60, borderRadius: 30, background: c, color: '#fff', fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
  <Obj n={n} size={h - 40} />
  <div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>{sub && <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: MUTE, marginTop: 6}}>{sub}</div>}</div>
</div></Slide>;

/** bandeau d'en-tête de partie : insigne + titre */
const PartBanner: React.FC<{at: number; ins: string; k: string; t: string; c: string}> = ({at, ins, k: kick, t, c}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.5, easeOut);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 70, padding: '10px 40px 10px 12px', boxShadow: SHADOW, border: `4px solid ${c}`}}>
      <div style={{transform: `scale(${Math.min(1.06, sp(ts, at, 7, 12))})`}}><Obj n={ins} size={120} /></div>
      <div><div style={{fontWeight: 700, fontSize: 22, letterSpacing: 5, color: MUTE}}>{kick}</div><div style={{fontWeight: 900, fontSize: 56, color: c, lineHeight: 1}}>{t}</div></div>
    </div>
  </div>;
};
/** câble électrique endommagé, dessiné : gaine fendue, brins de cuivre à nu, étincelles */
const CableArt: React.FC<{w: number; h: number}> = ({w, h}) => {
  const ts = useS();
  const fl = Math.max(0, Math.sin(ts * 23)) * Math.max(0, Math.sin(ts * 7.3));
  return <svg width={w} height={h} viewBox="0 0 400 260" style={{display: 'block'}}>
    <rect width={400} height={260} rx={18} fill="#EEF2F8" />
    <path d="M -10 190 C 80 200 120 120 170 128" fill="none" stroke="#1E2228" strokeWidth={30} strokeLinecap="round" />
    <path d="M 232 122 C 290 112 320 60 410 70" fill="none" stroke="#1E2228" strokeWidth={30} strokeLinecap="round" />
    <path d="M -10 184 C 80 194 120 114 170 122" fill="none" stroke="#5A616C" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
    {[-9, -3, 3, 9].map((d, i) => <path key={i} d={`M 168 ${126 + d} C 190 ${118 + d * 2.2} 210 ${132 - d * 1.6} 234 ${122 + d}`} fill="none" stroke={['#C8742B', '#E09A4F', '#B5651D', '#D98A3D'][i]} strokeWidth={4.5} strokeLinecap="round" />)}
    <path d="M 160 112 L 172 106 L 168 140 L 158 136 Z" fill="#2A2F37" /><path d="M 236 108 L 246 114 L 242 138 L 232 134 Z" fill="#2A2F37" />
    <g opacity={0.35 + 0.65 * fl} transform="translate(204 104)">
      <polygon points="0,-30 7,-9 28,-12 11,2 20,22 0,10 -20,22 -11,2 -28,-12 -7,-9" fill="#FFD43B" stroke="#F28C28" strokeWidth={3} />
    </g>
    {[[180, 86], [232, 84], [196, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y - 8 * fl} r={4} fill="#FFB347" opacity={fl} />)}
  </svg>;
};
/** rangée « source à consulter » : numéro, image, texte */
const SrcRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num: string; sub?: string; h?: number; children?: React.ReactNode}> = ({at, y, n, l, c, num, sub, h = 160, children}) => <Slide at={at} x={70} y={y} dx={130}><div style={{position: 'relative', width: 940, height: h, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', boxSizing: 'border-box'}}>
  <div style={{width: 56, height: 56, borderRadius: 28, background: c, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>
  <Obj n={n} size={h - 30} />
  <div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: 33, color: INK, lineHeight: 1.1}}>{l}</div>{sub && <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 24, color: MUTE, marginTop: 4}}>{sub}</div>}</div>
  {children}
</div></Slide>;
/** carte « danger difficile à détecter » : d'abord floue, puis nette au passage de la loupe */
const HiddenRow: React.FC<{at: number; y: number; n: string; l: string}> = ({at, y, n, l}) => {
  const ts = useS();
  const k = prog(ts, at + 0.15, at + 0.85, easeInOut);
  return <Slide at={at} x={555} y={y} dx={110}><div style={{position: 'relative', width: 455, height: 205, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box'}}>
    <div style={{filter: k < 1 ? `blur(${(1 - k) * 9}px)` : undefined, opacity: 0.45 + 0.55 * k}}><Obj n={n} size={160} /></div>
    <div style={{flex: 1, fontWeight: 700, fontSize: 29, color: INK, lineHeight: 1.1, opacity: 0.4 + 0.6 * k}}>{l}</div>
    {ts >= at && k < 1 && <div style={{position: 'absolute', left: 20 + 150 * k, top: 30 + 30 * Math.sin(k * 6)}}><Obj n="loupe" size={120} /></div>}
  </div></Slide>;
};

/* ═════════════ accroche ═════════════ */
const SPOTS: [number, number, number][] = [[2.2, 250, 150], [2.9, 610, 250], [3.6, 420, 360]];
const SHook: React.FC = () => {
  const ts = useS();
  const lx = 140 + 620 * (0.5 + 0.5 * Math.sin(ts * 1.3)), ly = 120 + 230 * (0.5 + 0.5 * Math.sin(ts * 2.1 + 1));
  return <Sc a={0} b={10.4}>
    <Title at={0.15} y={262} kicker="SANTÉ ET SÉCURITÉ AU TRAVAIL" text="Identifier les dangers" hl={{dangers: RED}} fs={70} />
    <PhotoCard n="photo-atelier-production" at={0.5} x={70} y={410} w={940} h={520} c={RED}>
      {SPOTS.map(([at, x, y]) => ts >= at && <div key={at} style={{position: 'absolute', left: x, top: y, transform: `scale(${Math.min(1.08, sp(ts, at, 8, 14))})`}}><Obj n="danger" size={86} /></div>)}
      {ts < 5.2 && <div style={{position: 'absolute', left: lx, top: ly, opacity: prog(ts, 1.0, 1.4) * (1 - prog(ts, 4.8, 5.2))}}><Obj n="loupe" size={150} /></div>}
    </PhotoCard>
    <Pop at={7.09} x={70} y={990}><div style={{width: 430, height: 330, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${OC}44, ${SHADOW}`, borderBottom: `10px solid ${OC}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: OC}}>D'ABORD</div><Obj n="insigne-observer" size={130} />
      <div style={{fontWeight: 700, fontSize: 30, color: INK, textAlign: 'center', lineHeight: 1.1}}>reconnaître ce qui peut le provoquer</div>
    </div></Pop>
    <Pop at={5.34} x={580} y={990}><div style={{width: 430, height: 330, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: GR}}>AVANT DE</div><Obj n="bouclier" size={130} />
      <div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.1}}>prévenir un accident</div>
    </div></Pop>
    <Pop at={8.6} x={500} y={1115}><div style={{width: 80, height: 80, borderRadius: 40, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}><svg width={46} height={46} viewBox="0 0 46 46"><path d="M 6 23 L 36 23 M 24 10 L 38 23 L 24 36" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg></div></Pop>
  </Sc>;
};
const SVisible: React.FC = () => <Sc a={10.4} b={25.9}>
  <Title at={10.5} y={262} kicker="DANS UNE ENTREPRISE" kc={NV} text="Visibles… ou cachés" hl={{cachés: RED}} fs={62} />
  <Slide at={12.4} x={70} y={395}><div style={{width: 455, fontWeight: 700, fontSize: 25, letterSpacing: 3, color: OC, textAlign: 'center'}}>PARFOIS VISIBLES</div></Slide>
  <PhotoCard n="photo-machine-sans-protection" at={14.32} x={70} y={440} w={455} h={330} c={OC}><Tag at={14.6} c={OC}>SANS PROTECTION</Tag></PhotoCard>
  <Pop at={15.79} x={70} y={790}><div style={{width: 455, borderRadius: 30, background: '#fff', boxShadow: SHADOW, padding: 10, boxSizing: 'border-box', borderBottom: `6px solid ${OC}`}}>
    <CableArt w={435} h={250} />
    <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center', padding: '8px 0 4px'}}>câble électrique endommagé</div>
  </div></Pop>
  <Slide at={18.9} x={555} y={395}><div style={{width: 455, fontWeight: 700, fontSize: 25, letterSpacing: 3, color: RED, textAlign: 'center'}}>PLUS DIFFICILES À DÉTECTER</div></Slide>
  <HiddenRow at={21.6} y={440} n="casque-auditif" l="L'exposition prolongée au bruit" />
  <HiddenRow at={22.96} y={665} n="photo-vapeurs-chimiques" l="Les produits chimiques" />
  <HiddenRow at={24.39} y={890} n="photo-port-charge" l="Les contraintes physiques" />
</Sc>;
const SQuestion: React.FC = () => {
  const ts = useS();
  return <Sc a={25.9} b={I1 - 0.75}>
    <Title at={26.0} y={262} kicker="ALORS" kc={NV} text="Comment les identifier ?" hl={{identifier: OC}} fs={66} />
    <PillAt at={27.8} y={420} bg={GOLD} fs={40}>efficacement</PillAt>
    {DMS.map((d, i) => <React.Fragment key={d}>
      <Pop at={28.4 + i * 0.2} x={60 + i * 330} y={560}><div style={{width: 300, height: 340, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderBottom: '10px solid #C3CAD6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}>
        <div style={{filter: 'grayscale(1)', opacity: 0.55}}><Insigne d={d} s={150} /></div><div style={{fontWeight: 900, fontSize: 40, color: '#C3CAD6'}}>?</div>
      </div></Pop>
      <QMark at={28.7 + i * 0.2} x={60 + i * 330 + 230} y={520} s={84} ph={i} />
    </React.Fragment>)}
    <Italic at={29.24} y={960}>dans un environnement de travail</Italic>
    {ts > 0 && null}
  </Sc>;
};

/* ═════════════ 01 — identifier un danger ═════════════ */
const OUTC: [string, string, number][] = [['Une blessure', 'blessure', 36.15], ['Une maladie', 'stethoscope', 37.38], ['Une atteinte à la santé', 'coeur', 38.4]];
const SDef: React.FC = () => <Sc a={I1 + 1.15} b={40.6}>
  <PartBanner at={I1 + 1.25} ins="insigne-danger" k="LA DÉFINITION" t="Identifier un danger" c={RED} />
  <DefCard at={32.43} y={470} c={RED} k="IDENTIFIER UN DANGER, C'EST">repérer <Hl at={33.65} c={RED}>une source</Hl> ou <Hl at={34.48} c={RED}>une situation</Hl> susceptible de provoquer…</DefCard>
  {OUTC.map(([l, n, at], i) => <React.Fragment key={l}>
    <DownArrow at={at - 0.35} x={210 + i * 330} y0={712} y1={800} c={RED} />
    <Pop at={at} x={60 + i * 330} y={810}><Tile n={n} l={l} w={300} h={380} fs={32} c={RED} /></Pop>
  </React.Fragment>)}
  <Slide at={39.14} x={70} y={1220}><div style={{width: 940, fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: NV, textAlign: 'center'}}>… des travailleurs</div></Slide>
</Sc>;
const SObserve: React.FC = () => <Sc a={40.6} b={I2 - 0.75}>
  <Title at={40.7} y={262} kicker="POUR Y PARVENIR" kc={OC} text="Observer attentivement" hl={{attentivement: OC}} fs={60} />
  <Pop at={42.66} x={540 - 110} y={400}><div style={{transform: 'scale(1)'}}><Insigne d="o" s={220} /></div></Pop>
  <PhotoRow at={44.1} y={660} n="photo-inspection-qhse" l="Les lieux" c={OC} num="1" h={290} fs={40} />
  <PhotoRow at={44.83} y={980} n="photo-lampe-inspection" l="Les conditions de travail" c={OC} num="2" h={290} fs={40} />
</Sc>;

/* ═════════════ 02 — l'atelier de production, en 3D (hors du cadre caméra pour remplir l'écran) ═════════════ */
const S3D: React.FC = () => {
  const ts = useS();
  const vis = (a: number, b: number) => ts >= a - 0.05 && ts < b + 0.4;
  const fo = (b: number) => 1 - prog(ts, b, b + 0.35);
  return <Sc a={I2 + 1.15} b={I3 - 0.75}>
    <Machine3D ts={ts} />
    {ts < M3.up0 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 470, background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 62%, rgba(255,255,255,0) 100%)', opacity: 1 - prog(ts, M3.up0 - 0.5, M3.up0)}} />}
    {vis(47.6, 54.0) && <div style={{opacity: fo(54.0)}}><Title at={47.65} y={262} kicker="PRENONS UN EXEMPLE" kc={NV} text="Un atelier de production" hl={{atelier: NV}} fs={56} /></div>}
    {vis(49.96, 54.0) && <div style={{opacity: fo(54.0)}}><PhotoCard n="photo-decoupe-metal" at={49.96} x={710} y={398} w={310} h={200} c={NV}><Tag at={50.2} c={NV}>L'OPÉRATEUR</Tag></PhotoCard></div>}
    {vis(M3.obs, M3.dang - 0.4) && <div style={{opacity: fo(M3.dang - 0.4)}}><PartBanner at={M3.obs} ins="insigne-observer" k="LORS DE L'OBSERVATION" t="On remarque…" c={OC} /></div>}
    {vis(M3.dang, M3.up0 - 0.3) && <div style={{opacity: fo(M3.up0 - 0.3)}}>
      <Title at={M3.dang} y={262} kicker="ALORS" kc={RED} text="Plusieurs dangers identifiés" hl={{dangers: RED}} fs={54} />
      {ts >= 75.07 && <Slide at={75.07} x={70} y={1300} dx={0} dy={16}><div style={{width: 940, textAlign: 'center'}}><span style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: HOT.son, background: 'rgba(255,255,255,0.9)', borderRadius: 14, padding: '4px 14px'}}>atteinte auditive : après une exposition répétée</span></div></Slide>}
    </div>}
  </Sc>;
};

/* ═════════════ 03 — au-delà de l'observation ═════════════ */
const SSources: React.FC = () => <Sc a={I3 + 1.15} b={I4 - 0.75}>
  <Title at={I3 + 1.25} y={262} kicker="IL FAUT ÉGALEMENT" kc={QC} text="Au-delà du visuel" hl={{visuel: QC}} fs={62} />
  <SrcRow at={83.7} y={400} n="photo-causerie-qhse" l="Échanger avec les travailleurs" c={QC} num="1" />
  <SrcRow at={85.53} y={578} n="fds-classeur" l="Consulter les fiches de données de sécurité" sub="des produits chimiques" c={QC} num="2" />
  <SrcRow at={88.63} y={756} n="registre-incidents" l="Examiner les rapports d'incidents" c={AC} num="3" />
  <SrcRow at={90.79} y={934} n="procedures" l="Analyser les procédures de travail" c={AC} num="4" />
  <SrcRow at={92.86} y={1112} n="insigne-analyser" l="Les opérations inhabituelles" c={NV} num="5" h={180}>
    <div style={{display: 'flex', gap: 10}}>
      {([['photo-nettoyage', 'nettoyage', 95.87], ['photo-maintenance-sans-consignation', 'maintenance', 96.66]] as [string, string, number][]).map(([n, l, at]) => <PopI key={n} at={at}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2}}><Obj n={n} size={112} /><div style={{fontWeight: 700, fontSize: 20, color: NV}}>{l}</div></div></PopI>)}
    </div>
  </SrcRow>
</Sc>;

/* ═════════════ 04 — les familles de dangers ═════════════ */
const FAM: [string, string, number][] = [['Physiques', 'fam-physique', 102.35], ['Chimiques', 'fam-chimique', 103.61], ['Biologiques', 'fam-biologique', 104.45], ['Mécaniques', 'fam-mecanique', 105.3],
  ['Électriques', 'fam-electrique', 106.22], ['Ergonomiques', 'fam-ergonomique', 107.13], ['Psychosociaux', 'fam-psychosocial', 107.89]];
const SFamilies: React.FC = () => {
  const ts = useS();
  const CX = 540, CY = 850, R = 330;
  return <Sc a={I4 + 1.15} b={I5 - 0.75}>
    <Title at={I4 + 1.25} y={262} kicker="EXAMINER LES DIFFÉRENTES" kc={AC} text="Familles de dangers" hl={{Familles: AC}} fs={62} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {FAM.map(([l, , at], i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; const k = prog(ts, at - 0.3, at, easeOut); return <line key={l} x1={CX} y1={CY} x2={CX + Math.cos(a) * R * k} y2={CY + Math.sin(a) * R * k} stroke={AC} strokeWidth={6} strokeDasharray="14 10" opacity={0.6} />; })}
    </svg>
    <Pop at={100.4} x={CX - 115} y={CY - 115}><div style={{width: 230, height: 230, borderRadius: 115, background: '#fff', boxShadow: `0 0 30px ${RED}33, ${SHADOW}`, border: `6px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2}}>
      <Obj n="insigne-danger" size={120} /><div style={{fontWeight: 900, fontSize: 30, color: RED}}>DANGERS</div>
    </div></Pop>
    {FAM.map(([l, n, at], i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; const x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R; return <Pop key={l} at={at} x={x - 95} y={y - 95}><div style={{position: 'relative', width: 190, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 150, height: 150, borderRadius: 75, background: '#fff', boxShadow: SHADOW, border: `5px solid ${AC}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={104} /></div>
      <div style={{marginTop: 6, background: AC, color: '#fff', fontWeight: 700, fontSize: 26, padding: '3px 12px', borderRadius: 12, whiteSpace: 'nowrap'}}>{l}</div>
      <div style={{position: 'absolute', right: 6, top: -8, width: 56, height: 56}}><Check at={at + 0.5} x={28} y={28} r={26} c={GR} /></div>
    </div></Pop>; })}
  </Sc>;
};

/* ═════════════ 05 — évaluer, prioriser, prévenir ; le rôle du QHSE ═════════════ */
const STEPS: [string, string, number, string][] = [['Dangers identifiés', 'insigne-danger', 110.64, RED], ['Évaluer les risques associés', 'photo-tablette-matrice', 112.9, NV], ["Déterminer les priorités d'action", 'cible', 115.66, AC], ['Des mesures de prévention adaptées', 'bouclier', 117.8, GR]];
const SSteps: React.FC = () => <Sc a={I5 + 1.15} b={120.9}>
  <Title at={I5 + 1.25} y={262} kicker="UNE FOIS LES DANGERS IDENTIFIÉS" kc={NV} text="L'étape suivante" hl={{suivante: GR}} fs={60} />
  {STEPS.map(([l, n, at, c], i) => <React.Fragment key={l}>
    <CheckRow at={at} y={420 + i * 215} n={n} l={l} c={c} num={`${i + 1}`} h={175} fs={36} />
    {i < 3 && <DownArrow at={STEPS[i + 1][2] - 0.45} x={540} y0={600 + i * 215} y1={632 + i * 215} c={GOLD} />}
  </React.Fragment>)}
</Sc>;
const SRole: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 125.02, 125.6, easeInOut);
  return <Sc a={120.9} b={I6 - 0.75}>
    <Title at={121.0} y={262} kicker="LE SERVICE QHSE" kc={GR} text="Coordonner la démarche" hl={{Coordonner: GR}} fs={58} />
    <PhotoCard n="photo-service-qhse" at={121.9} x={190} y={400} w={700} h={380} c={GR}><Tag at={122.2} c={GR}>SERVICE QHSE</Tag></PhotoCard>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: k}}>
      <path d={`M 540 780 L 540 ${lerp(780, 850, k)} M 540 850 L ${lerp(540, 290, k)} 850 L ${lerp(540, 290, k)} ${lerp(850, 900, k)} M 540 850 L ${lerp(540, 790, k)} 850 L ${lerp(540, 790, k)} ${lerp(850, 900, k)}`} fill="none" stroke={GR} strokeWidth={8} strokeLinecap="round" />
    </svg>
    <Pop at={125.02} x={390} y={815}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 30, padding: '6px 22px', borderRadius: 20, boxShadow: SHADOW}}>coordonne</div></Pop>
    <Pop at={126.36} x={70} y={905}><Tile n="responsable" l="les responsables opérationnels" w={440} h={400} fs={32} c={NV} /></Pop>
    <Pop at={127.79} x={570} y={905}><Tile n="travailleuse" l="les travailleurs concernés" w={440} h={400} fs={32} c={QC} /></Pop>
  </Sc>;
};

/* ═════════════ 06 — à retenir ═════════════ */
const SRetain: React.FC = () => {
  const ts = useS();
  return <Sc a={I6 + 1.15} b={141.5}>
    <Ribbon at={I6 + 1.25} y={262} c={NV}>À RETENIR</Ribbon>
    <Pop at={131.36} x={70} y={400} from={0.8}><div style={{position: 'relative', width: 940, height: 300, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderLeft: `14px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxSizing: 'border-box'}}>
      <div style={{position: 'relative'}}><Obj n="danger" size={170} gray={prog(ts, 134.3, 134.8)} />{ts >= 134.88 && <div style={{position: 'absolute', left: 50, top: 40}}><Cross at={134.88} x={36} y={36} r={36} /></div>}</div>
      <div style={{flex: 1, fontWeight: 700, fontSize: 36, color: INK, lineHeight: 1.15}}>On ne maîtrise pas efficacement un risque <span style={{color: RED}}>que l'on n'a pas identifié</span></div>
    </div></Pop>
    {([['Prévention', 'bouclier', 140.28, GR, 520], ['Évaluation des risques', 'photo-tablette-matrice', 139.4, NV, 720], ['Identification des dangers', 'insigne-danger', 137.36, RED, 940]] as [string, string, number, string, number][]).map(([l, n, at, c, w], i) => <Pop key={l} at={at} x={540 - w / 2} y={760 + i * 175} from={0.85}><div style={{width: w, height: 155, borderRadius: 22, background: i === 2 ? c : '#fff', boxShadow: SHADOW, border: `5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, boxSizing: 'border-box'}}>
      <Obj n={n} size={100} /><div style={{fontWeight: 900, fontSize: 36, color: i === 2 ? '#fff' : c}}>{l}</div>
    </div></Pop>)}
    {ts >= 138.4 && <div style={{position: 'absolute', left: 70, top: 1295, width: 940, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: RED, opacity: prog(ts, 138.4, 138.8)}}>une étape fondamentale de toute démarche de prévention</div>}
  </Sc>;
};
const SFinal: React.FC = () => <Sc a={141.5} b={END - 0.05}>
  <Title at={141.6} y={262} kicker="EN MATIÈRE DE QHSE" kc={NV} text="Les premiers réflexes" hl={{réflexes: GR}} fs={62} />
  {DMS.map((d, i) => <Pop key={d} at={[143.84, 144.48, 145.24][i]} x={60 + i * 330} y={430} from={0.6}><div style={{width: 300, height: 380, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${DOM[d].c}44, ${SHADOW}`, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
    <Insigne d={d} s={170} /><div style={{fontWeight: 900, fontSize: 40, color: DOM[d].d}}>{SHORT[d]}</div>
  </div></Pop>)}
  <Slide at={147.14} x={70} y={880}><div style={{width: 940, height: 230, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${GR}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', boxSizing: 'border-box'}}>
    <Obj n="photo-causerie-qhse" size={180} />
    <div style={{flex: 1, fontWeight: 700, fontSize: 40, color: INK, lineHeight: 1.12}}>pour <span style={{color: GR}}>protéger</span> les travailleurs</div>
  </div></Slide>
</Sc>;

/* ═════════════ après la voix ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="DANGERS NON IDENTIFIÉS" clause="ISO 45001:2018 · § 6.1.2.1" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi comment les dangers de ce poste ont été identifiés, y compris pour le nettoyage et la maintenance." clause="ISO 45001:2018 · § 6.1.2.1" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Pour identifier les dangers d'un poste, une observation visuelle suffit-elle ?" opts={[['A', 'Oui, toujours', RED], ['B', 'Non : échanger, consulter, analyser', QC], ['C', 'Seulement en maintenance', AC]]} ok="B" refl="l'identification ne se limite pas à l'observation visuelle" />
</Sc>;

/* ═════════════ métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Danger', at: o(I1)}, {n: '2', s: 'Atelier', at: o(I2)}, {n: '3', s: 'Sources', at: o(I3)},
  {n: '4', s: 'Familles', at: o(I4)}, {n: '5', s: 'Évaluer', at: o(I5)}, {n: '★', s: 'Retenir', at: o(I6)},
];
const IDD = 'Identification des dangers';
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', IDD], ['Code du travail', 'Art. L4121-3', "Évaluation des risques par l'employeur"]], 'Document unique à jour'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', IDD], ['ISO 45001', 'ISO 45001:2018, § 6.1.2.2', 'Évaluation des risques pour la SST']], "Relevés d'observation des postes"],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 12100', 'ISO 12100:2010', 'Sécurité des machines, appréciation et réduction du risque'], ['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', IDD]], "Grille d'observation du poste"],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 5.4', 'Consultation et participation des travailleurs'], ['REACH', 'Règlement (CE) 1907/2006, art. 31', 'Fiches de données de sécurité']], "FDS et comptes rendus d'échanges"],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', IDD], ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention']], 'Inventaire des dangers par famille'],
  [o(I5) + 1.2, o(I6) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.2', 'Évaluation des risques pour la SST'], ['ISO 45001', 'ISO 45001:2018, § 6.1.4', "Planification d'actions"]], "Plan d'actions de prévention"],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', IDD], ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention']], 'Document unique à jour'],
];
const SCENE_A = [0, 10.4, 25.9, I1 + 1.15, 40.6, I3 + 1.15, I4 + 1.15, I5 + 1.15, 120.9, I6 + 1.15, 141.5, X0, X1, X2];
const IMPACT = [18.9, X0 + 0.4];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 1.15, RED], [40.6, OC], [I3 + 1.15, QC], [I4 + 1.15, AC], [I5 + 1.15, NV], [120.9, GR]];
const SLAM: [number, string, string][] = [[18.9, 'DIFFICILES', RED], [M3.dang, 'DANGERS', RED], [138.8, 'FONDAMENTALE', GR]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...MACHINE_PARTS.map((a) => ({at: o(a), s: 'sfx/whoosh', v: 0.22})), ...MACHINE_PARTS.map((a) => ({at: o(a + 0.45), s: 'sfx/click', v: 0.26})),
  {at: o(M3.run0), s: 'riser', v: 0.18, dur: 1.5}, {at: o(M3.run0 + 0.4), s: 'ambiance-usine', v: 0.3, dur: M3.up0 - M3.run0}, {at: o(M3.mob), s: 'tick', v: 0.35}, {at: o(M3.sol), s: 'tick', v: 0.35}, {at: o(M3.son), s: 'tick', v: 0.35},
  {at: o(M3.up0), s: 'sfx/whoosh', v: 0.25}, {at: o(M3.exp0), s: 'sfx/swish', v: 0.25}, {at: o(M3.back0), s: 'sfx/swish', v: 0.25},
  {at: o(X0 + 0.4), s: 'tampon', v: 0.45}, {at: o(X0 + 2.3), s: 'notification', v: 0.3}, {at: o(X1 + 0.3), s: 'page', v: 0.4},
  {at: o(X2 + 0.2), s: 'notification', v: 0.3}, ...[0, 1, 2].map((k) => ({at: o(X2 + 2.2 + k), s: 'tick', v: 0.35})), {at: o(X2 + 5.2), s: 'validation', v: 0.45},
  {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3},
];

/* ═════════════ halo de fond : couleur de la partie ═════════════ */
const PartGlow: React.FC = () => {
  const ts = useS();
  const t = useT();
  if (t > OUTRO_AT) return null;
  const i = PART_C.reduce((a, [at], k) => (ts >= at ? k : a), 0);
  const prev = PART_C[Math.max(0, i - 1)][1], cur = PART_C[i][1];
  const k = prog(ts, PART_C[i][0], PART_C[i][0] + 1.2);
  const blob = (c: string, op: number, x: number, y: number, r: number) => <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: `radial-gradient(closest-side, ${c}, ${c}00)`, opacity: op}} />;
  return <AbsoluteFill style={{opacity: prog(t, 1.2, 2.2)}}>
    {blob(prev, 0.09 * (1 - k), 980 + 40 * Math.sin(ts * 0.3), 1500, 620)}{blob(cur, 0.09 * k, 980 + 40 * Math.sin(ts * 0.3), 1500, 620)}
    {blob(prev, 0.06 * (1 - k), 120, 560 + 40 * Math.cos(ts * 0.25), 520)}{blob(cur, 0.06 * k, 120, 560 + 40 * Math.cos(ts * 0.25), 520)}
  </AbsoluteFill>;
};

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>SANTÉ ET SÉCURITÉ AU TRAVAIL</div>
  <div style={{position: 'absolute', left: 30, right: 30, top: 415, textAlign: 'center', fontWeight: 900, fontSize: 92, lineHeight: 1.04, color: NV}}>Identifier<br />les dangers</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 630, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>dans un environnement de travail</div></div>
  <div style={{position: 'absolute', left: 540 - 300, top: 730, width: 600, height: 580}}><Img src={staticFile('conformite-jure-facto-epure/objets/machine-industrielle.png')} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 26px rgba(20,25,40,0.25))'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 40}}>
    {DMS.map((d) => <div key={d} style={{width: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={130} /><div style={{fontWeight: 700, fontSize: 30, color: DOM[d].d, textAlign: 'center'}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>observer · questionner · analyser · <span style={{color: GOLD}}>3D</span></div>
</CoverWipe>;

/* ═════════════ fin : « Formez vos équipes avec UNIVERSNORMES » ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 0.45, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80}}>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, opacity: cl(prog(t, a + 0.45, a + 0.7)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', fontWeight: 700, fontSize: 50, color: NV, opacity: prog(t, a + 1.0, a + 1.4), transform: `translateY(${(1 - prog(t, a + 1.0, a + 1.4)) * 20}px)`}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center', gap: 34}}>
      {sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 32, color: '#4A5568', opacity: prog(t, a + 1.4 + i * 0.15, a + 1.7 + i * 0.15)}}>{l}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '16px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.1))})`, opacity: cl(prog(t, a + 2.1, a + 2.3))}}>WhatsApp · UNIVERSNORMES</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1445, textAlign: 'center', fontStyle: 'italic', fontSize: 36, color: '#8A93A3', opacity: prog(t, a + 2.6, a + 3.0)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ en-tête : logo, chapitre, PDCA ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(M3.obs), 2], [o(M3.up0), 0], [o(I3), 2], [o(I4), 2], [o(I5), 0], [o(117.8), 1], [o(120.9), 3], [o(I6), 3]];
const NBK = '#111';
const Header: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT - 0.45) return null;
  const lo = prog(t, 1.2, 1.4);
  const po = prog(t, 1.4, 1.9);
  let cur = 0, since = 0;
  AT_PDCA.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  const ch = CHAP.reduce((a, c) => (t >= c[0] ? c : a), CHAP[0]);
  const to = prog(t, 1.9, 2.3);
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    {po > 0 && <div style={{position: 'absolute', left: 54, top: 56, opacity: po, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.263)', transformOrigin: '0 0', background: '#fff', borderRadius: 20, padding: '7px 16px 7px 8px', boxShadow: '0 6px 19px rgba(20,33,61,0.12)'}}>
      <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
        {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const p = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); const m = p(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
        <circle r={9} fill="#fff" stroke={NBK} strokeWidth={2.5} />
      </svg>
      <div>
        <div style={{fontWeight: 800, fontSize: 13, letterSpacing: 2, color: '#5d6675'}}>PDCA · ÉTAPE</div>
        <div style={{fontWeight: 900, fontSize: 22, color: col, lineHeight: 1}}>{lab}</div>
        <div style={{marginTop: 5, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12, color: INK}}>
          <span style={{display: 'inline-flex', width: 24, height: 15, border: `1.5px solid ${NBK}`}}><span style={{flex: 1, background: '#0055A4'}} /><span style={{flex: 1, background: '#fff'}} /><span style={{flex: 1, background: '#EF4135'}} /></span>DROIT FRANÇAIS
        </div>
      </div>
    </div>}
  </AbsoluteFill>;
};

/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;

export const IdentifierDangersEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SVisible /><SQuestion />
    <SDef /><SObserve />
    <SSources />
    <SFamilies />
    <SSteps /><SRole />
    <SRetain /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <S3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(18.6), o(25.6)], [o(M3.mob), o(M3.up0)]]} /><Glitch at={[o(18.9), o(M3.dang)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-identifier-dangers-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
