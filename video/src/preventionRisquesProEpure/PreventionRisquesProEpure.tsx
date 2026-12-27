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
import {P3, Prevention3D, PREVENTION_PARTS} from './Prevention3D';

/**
 * « Qu'est-ce que la prévention des risques professionnels ? » (voix de 2 min 46) — capsule montée dans le modèle
 * UNIVERSNORMES épuré, avec la mise en scène pédagogique en six séquences et une séquence 3D (règle 8) :
 * accroche (les dangers du quotidien, la question « comment les éviter ? »), explication (la définition, agir avant),
 * schéma 3D (machine à transmission par courroie montée pièce par pièce, protecteur fixe et capot verrouillé, vue éclatée),
 * terrain (l'opérateur et la machine dans l'usine), audit (identifier, évaluer le risque), exigences (l'ordre de priorité
 * des mesures, le rôle du QHSE) et méthode (les actions complémentaires, en boucle).
 * Une couleur et un insigne par temps de la démarche : identifier en bleu, évaluer en orange, agir en vert.
 * Aucune image générée : toutes les illustrations viennent du stock (`kit.tsx`).
 */
const I1 = 21.9, I2 = 48.15, I3 = 92.85, I4 = 112.7, I5 = 129.7, I6 = 143.05, END = 165.5;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 166.4, X1 = 173.0, X2 = 180.0, X3 = 188.7;
const OUTRO_AT = o(X3);
export const PREVENTION_RISQUES_PRO_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const IC = DOM.i.c, EC = DOM.e.c, AGC = DOM.a.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'La définition', '', 0], [o(I2), '02', "L'exemple de la machine", '', 1], [o(I3), '03', "L'ordre des priorités", '', 2],
  [o(I4), '04', 'En pratique', '', 3], [o(I5), '05', 'Le rôle du QHSE', '', 0], [o(I6), '06', 'À retenir', '', 1]];
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · LES DANGERS DU QUOTIDIEN'], [o(13.9), '', 'ACCROCHE · LA QUESTION'],
  [o(I1), '01', 'LA DÉFINITION'], [o(I1 + 1.15), '01', 'EXPLICATION · LA PRÉVENTION'], [o(40.9), '01', 'EXPLICATION · AGIR AVANT'],
  [o(I2), '02', "L'EXEMPLE DE LA MACHINE"], [o(I2 + 1.15), '02', 'SCHÉMA 3D · LA MACHINE À COURROIE'], [o(57.3), '02', "TERRAIN · LE RISQUE D'ENTRAÎNEMENT"], [o(61.1), '02', 'AUDIT · IDENTIFIER, ÉVALUER'],
  [o(69.4), '02', 'SCHÉMA 3D · LES PROTECTIONS'], [o(80.7), '02', 'MÉTHODE · LES MESURES COMPLÉMENTAIRES'], [o(P3.up0), '02', 'SCHÉMA 3D · VUE ÉCLATÉE'],
  [o(I3), '03', "L'ORDRE DES PRIORITÉS"], [o(I3 + 1.15), '03', 'EXIGENCES · LA HIÉRARCHIE DES MESURES'],
  [o(I4), '04', 'EN PRATIQUE'], [o(I4 + 1.15), '04', 'MÉTHODE · LA BOUCLE DE PRÉVENTION'],
  [o(I5), '05', 'LE RÔLE DU QHSE'], [o(I5 + 1.15), '05', 'EXIGENCES · LE SERVICE QHSE'],
  [o(I6), '06', 'À RETENIR'], [o(153.1), '06', "L'ESSENCE DE LA PRÉVENTION"],
  [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, RED], [I1, AGC], [I2, NV], [I3, RED], [I4, IC], [I5, AGC], [I6, GR], [X0, NV]];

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

/** carte « temps de la démarche » : insigne + verbe + complément */
const StepCard: React.FC<{at: number; x: number; y: number; d: 'i' | 'e' | 'a'; l: string; w?: number; h?: number; children?: React.ReactNode}> = ({at, x, y, d, l, w = 300, h = 360, children}) => <Pop at={at} x={x} y={y} from={0.6}><div style={{width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: `0 0 26px ${DOM[d].c}33, ${SHADOW}`, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14, boxSizing: 'border-box'}}>
  <Insigne d={d} s={130} /><div style={{fontWeight: 900, fontSize: 38, color: DOM[d].d}}>{SHORT[d]}</div>
  <div style={{fontWeight: 700, fontSize: 28, color: INK, textAlign: 'center', lineHeight: 1.1}}>{l}</div>{children}
</div></Pop>;
/** pastille d'étape en surimpression (séquence 3D) */
const Chip: React.FC<{at: number; x: number; y: number; c: string; num: string; l: string; n?: string; w?: number}> = ({at, x, y, c, num, l, n, w = 455}) => <Slide at={at} x={x} y={y} dx={90}><div style={{width: w, height: 104, borderRadius: 22, background: 'rgba(255,255,255,0.96)', boxShadow: SHADOW, borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
  <div style={{width: 48, height: 48, borderRadius: 24, background: c, color: '#fff', fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>
  {n && <Obj n={n} size={78} />}<div style={{flex: 1, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.08}}>{l}</div>
</div></Slide>;

/* ═════════════ accroche ═════════════ */
const DANG: [string, string, number][] = [['Machines en mouvement', 'photo-pieces-mouvement', 7.28], ['Produits chimiques', 'photo-vapeurs-chimiques', 8.17], ['Bruits', 'haut-parleur', 9.2], ['Poussières', 'photo-fumees', 9.85],
  ['Chutes', 'photo-chute', 10.55], ['Manutention', 'photo-port-charge', 11.17], ['Risques électriques', 'armoire-electrique', 12.47]];
const SHook: React.FC = () => <Sc a={0} b={13.9}>
  <Title at={0.15} y={262} kicker="QU'EST-CE QUE" text="La prévention des risques professionnels" hl={{prévention: GR}} fs={54} />
  <Italic at={3.36} y={440}>chaque jour, des travailleurs sont exposés</Italic>
  {DANG.map(([l, n, at], i) => { const row = i < 4 ? 0 : 1; const col = row ? i - 4 : i; const nn = row ? 3 : 4; const w = 225; const x = 540 - (nn * w + (nn - 1) * 14) / 2 + col * (w + 14); return <Pop key={l} at={at} x={x} y={510 + row * 330}><Tile n={n} l={l} w={w} h={310} fs={26} c={RED} /></Pop>; })}
</Sc>;
const SQuestion: React.FC = () => {
  const ts = useS();
  return <Sc a={13.9} b={I1 - 0.75}>
    <Title at={14.0} y={262} kicker="UNE QUESTION ESSENTIELLE" kc={RED} text="Comment les éviter ?" hl={{éviter: GR}} fs={66} />
    <Pop at={14.6} x={540 - 120} y={420}><div style={{width: 240, height: 240, borderRadius: 120, background: '#fff', boxShadow: `0 0 30px ${RED}33, ${SHADOW}`, border: `6px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Obj n="insigne-danger" size={130} /><div style={{fontWeight: 900, fontSize: 30, color: RED}}>DANGERS</div></div></Pop>
    <DownArrow at={18.27} x={290} y0={660} y1={760} c={RED} /><DownArrow at={19.5} x={790} y0={660} y1={760} c={RED} />
    <PhotoCard n="photo-accidents" at={18.85} x={70} y={770} w={455} h={330} c={RED}><Tag at={19.1} c={RED}>ACCIDENTS DU TRAVAIL</Tag></PhotoCard>
    <PhotoCard n="photo-douleur-dos" at={20.05} x={555} y={770} w={455} h={330} c={RED} pos="50% 30%"><Tag at={20.3} c={RED}>MALADIES PROFESSIONNELLES</Tag></PhotoCard>
    {DMS.map((d, i) => <QMark key={d} at={16.83 + i * 0.25} x={470 + i * 60} y={1130} s={70} ph={i} />)}
    {ts > 0 && null}
  </Sc>;
};

/* ═════════════ 01 — la définition ═════════════ */
const SDef: React.FC = () => <Sc a={I1 + 1.15} b={40.9}>
  <PartBanner at={I1 + 1.25} ins="insigne-agir" k="L'OBJECTIF" t="La prévention" c={AGC} />
  <DefCard at={26.03} y={455} c={AGC} k="LA PRÉVENTION DES RISQUES PROFESSIONNELS, C'EST">l'<Hl at={28.16} c={AGC}>ensemble des mesures</Hl> mises en place pour…</DefCard>
  <StepCard at={30.05} x={60} y={680} d="i" l="les dangers" />
  <StepCard at={30.9} x={390} y={680} d="e" l="les risques" />
  <StepCard at={32.69} x={720} y={680} d="a" l="empêcher, réduire ou maîtriser" />
  <Slide at={37.32} x={70} y={1070}><div style={{width: 940, height: 150, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${AGC}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', boxSizing: 'border-box'}}>
    <div style={{fontWeight: 700, fontSize: 30, color: MUTE}}>pour protéger</div>
    <PopI at={37.92}><div style={{display: 'flex', alignItems: 'center', gap: 8}}><Obj n="coeur" size={80} /><div style={{fontWeight: 900, fontSize: 34, color: INK}}>la santé</div></div></PopI>
    <PopI at={39.0}><div style={{display: 'flex', alignItems: 'center', gap: 8}}><Obj n="casque-epi" size={80} /><div style={{fontWeight: 900, fontSize: 34, color: INK}}>la sécurité</div></div></PopI>
  </div></Slide>
</Sc>;
const SAvant: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 41.2, 41.8, easeInOut);
  return <Sc a={40.9} b={I2 - 0.75}>
    <Title at={41.0} y={262} kicker="AUTREMENT DIT" kc={NV} text="Agir avant" hl={{avant: GR}} fs={70} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: k}}>
      <line x1={90} y1={560} x2={lerp(90, 990, k)} y2={560} stroke="#C3CAD6" strokeWidth={12} strokeLinecap="round" />
      <polygon points="990,540 1020,560 990,580" fill="#C3CAD6" />
    </svg>
    <Pop at={41.6} x={540 - 60} y={500}><div style={{width: 120, height: 120, borderRadius: 60, background: '#fff', border: `5px solid ${RED}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n="danger" size={86} /></div></Pop>
    <Slide at={41.8} x={0} y={640} center dx={0} dy={16}><div style={{fontWeight: 700, fontSize: 26, letterSpacing: 4, color: RED}}>L'ACCIDENT</div></Slide>
    <Pop at={43.48} x={570} y={720} from={0.8}><div style={{position: 'relative', width: 440, height: 430, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, boxSizing: 'border-box', opacity: 1 - 0.4 * prog(ts, 45.2, 45.7)}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: RED}}>APRÈS</div><Obj n="trousse-secours" size={190} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center'}}>réagir</div>
      <div style={{position: 'absolute', right: 18, top: 18, fontWeight: 700, fontStyle: 'italic', fontSize: 22, color: MUTE}}>pas seulement</div>
    </div></Pop>
    <Pop at={45.73} x={70} y={720} from={0.8}><div style={{width: 440, height: 430, borderRadius: 30, background: '#fff', boxShadow: `0 0 34px ${GR}55, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, boxSizing: 'border-box'}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: GR}}>AVANT</div><Obj n="bouclier" size={190} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center'}}>agir</div>
    </div></Pop>
  </Sc>;
};

/* ═════════════ 02 — l'exemple de la machine, en 3D (hors du cadre caméra pour remplir l'écran) ═════════════ */
const S3D: React.FC = () => {
  const ts = useS();
  const vis = (a: number, b: number) => ts >= a - 0.05 && ts < b + 0.4;
  const fo = (b: number) => 1 - prog(ts, b, b + 0.35);
  return <Sc a={I2 + 1.15} b={I3 - 0.75}>
    <Prevention3D ts={ts} />
    {ts < P3.up0 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 520, background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 62%, rgba(255,255,255,0) 100%)', opacity: 1 - prog(ts, P3.up0 - 0.5, P3.up0)}} />}
    {vis(49.4, 57.1) && <div style={{opacity: fo(57.1)}}><Title at={49.4} y={262} kicker="PRENONS UN EXEMPLE" kc={NV} text="Dans une usine" hl={{usine: NV}} fs={58} /></div>}
    {vis(53.41, 57.1) && <div style={{opacity: fo(57.1)}}><PhotoCard n="photo-pieces-mouvement" at={53.41} x={710} y={398} w={310} h={200} c={RED}><Tag at={53.7} c={RED}>EN MOUVEMENT</Tag></PhotoCard></div>}
    {vis(57.47, 60.9) && <div style={{opacity: fo(60.9)}}><Title at={57.47} y={262} kicker="CES PIÈCES PRÉSENTENT" kc={RED} text="Un risque" hl={{risque: RED}} fs={58} /></div>}
    {vis(61.1, 69.3) && <div style={{opacity: fo(69.3)}}>
      <Title at={61.1} y={262} kicker="UNE DÉMARCHE DE PRÉVENTION" kc={AGC} text="Commence par…" fs={56} />
      <Chip at={62.95} x={60} y={400} c={IC} num="1" l="Identifier le danger" n="insigne-identifier" w={470} />
      <Chip at={65.42} x={550} y={400} c={EC} num="2" l="Évaluer le risque" n="insigne-evaluer" w={470} />
    </div>}
    {vis(69.57, 80.6) && <div style={{opacity: fo(80.6)}}>
      <Title at={69.57} y={262} kicker="ENSUITE" kc={AGC} text="Les solutions les plus efficaces" hl={{efficaces: AGC}} fs={50} />
      <Chip at={73.11} x={60} y={400} c={AGC} num="3" l="Empêcher l'accès aux parties dangereuses" n="insigne-agir" w={960} />
    </div>}
    {vis(80.86, P3.up0 - 0.3) && <div style={{opacity: fo(P3.up0 - 0.3)}}>
      <Title at={80.86} y={262} kicker="ELLE PEUT ÉGALEMENT" kc={NV} text="Compléter les protections" hl={{Compléter: NV}} fs={50} />
      <Chip at={82.05} x={40} y={400} c={NV} num="a" l="Procédures" n="procedures" w={325} />
      <Chip at={83.5} x={378} y={400} c={NV} num="b" l="Former" n="photo-formation" w={325} />
      <Chip at={85.22} x={716} y={400} c={NV} num="c" l="EPI adaptés" n="gants-epi" w={325} />
    </div>}
  </Sc>;
};

/* ═════════════ 03 — l'ordre des priorités ═════════════ */
const PRIO: [string, string, number, string, number][] = [['Supprimer le danger', 'insigne-danger', 95.15, GR, 940], ['Le réduire à la source', 'photo-aspiration-source', 98.69, '#5BA84A', 860],
  ['Les protections collectives', 'photo-garde-corps', 101.0, EC, 780], ['Les équipements de protection individuelle', 'casque-epi', 103.23, RED, 700]];
const SPrio: React.FC = () => {
  const ts = useS();
  return <Sc a={I3 + 1.15} b={I4 - 0.75}>
    <Title at={I3 + 1.25} y={262} kicker="LA PRIORITÉ DOIT ÊTRE DONNÉE" kc={RED} text="L'ordre des mesures" hl={{ordre: RED}} fs={60} />
    {PRIO.map(([l, n, at, c, w], i) => <Pop key={l} at={at} x={540 - w / 2} y={420 + i * 190} from={0.85}><div style={{position: 'relative', width: w, height: 170, borderRadius: 24, background: i === 0 ? c : '#fff', boxShadow: SHADOW, border: `5px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', boxSizing: 'border-box'}}>
      <div style={{width: 54, height: 54, borderRadius: 27, background: i === 0 ? '#fff' : c, color: i === 0 ? c : '#fff', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
      <div style={{position: 'relative'}}><Obj n={n} size={120} />{i === 0 && ts >= 95.67 && <div style={{position: 'absolute', left: 24, top: 24}}><Cross at={95.67} x={36} y={36} r={36} /></div>}</div>
      <div style={{flex: 1, fontWeight: 900, fontSize: 34, color: i === 0 ? '#fff' : INK, lineHeight: 1.08}}>{l}</div>
      {i === 3 && <div style={{display: 'flex', gap: 4}}>{([['gants-epi', 105.61], ['lunettes-epi', 106.25], ['chaussures-epi', 106.88]] as [string, number][]).map(([e, t0]) => <PopI key={e} at={t0}><Obj n={e} size={70} /></PopI>)}</div>}
    </div></Pop>)}
    <PillAt at={108.37} y={1200} bg={GOLD} fs={30}>en complément, lorsque c'est nécessaire</PillAt>
    <Slide at={96.2} x={0} y={390} dx={0} dy={12}><div style={{position: 'absolute', left: 14, top: 40, width: 30, height: 720, borderRadius: 15, background: `linear-gradient(180deg, ${GR}, ${RED})`, opacity: 0.85}} /></Slide>
  </Sc>;
};

/* ═════════════ 04 — en pratique : la boucle ═════════════ */
const LOOP: [string, string, number, string][] = [['Identifier les dangers', 'insigne-identifier', 118.47, IC], ['Analyser les risques', 'photo-tablette-matrice', 120.03, EC], ['Mettre en œuvre des mesures', 'photo-consignation', 121.47, AGC],
  ['Informer et former', 'photo-formation', 123.91, NV], ['Vérifier l\'efficacité', 'fiche-inspection', 126.81, '#7B3FC4']];
const SLoop: React.FC = () => {
  const ts = useS();
  const CX = 540, CY = 860, R = 330;
  const pos = (i: number) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [CX + Math.cos(a) * R, CY + Math.sin(a) * R]; };
  return <Sc a={I4 + 1.15} b={I5 - 0.75}>
    <Title at={I4 + 1.25} y={262} kicker="EN PRATIQUE" kc={IC} text="Des actions complémentaires" hl={{complémentaires: IC}} fs={54} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {LOOP.map(([l, , at], i) => { const [x0, y0] = pos(i), [x1, y1] = pos((i + 1) % 5); const k = prog(ts, (i < 4 ? LOOP[i + 1][2] : 127.67) - 0.5, (i < 4 ? LOOP[i + 1][2] : 127.67), easeOut); const mx = (x0 + x1) / 2 + (((x0 + x1) / 2 - CX) * 0.32), my = (y0 + y1) / 2 + (((y0 + y1) / 2 - CY) * 0.32); return k > 0 && <path key={l} d={`M ${x0} ${y0} Q ${mx} ${my} ${lerp(x0, x1, k)} ${lerp(y0, y1, k)}`} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="16 12" opacity={0.85} />; })}
    </svg>
    <Pop at={116.03} x={CX - 115} y={CY - 115}><div style={{width: 230, height: 230, borderRadius: 115, background: '#fff', boxShadow: `0 0 30px ${GR}33, ${SHADOW}`, border: `6px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2}}><Obj n="insigne-agir" size={118} /><div style={{fontWeight: 900, fontSize: 26, color: GR}}>PRÉVENTION</div></div></Pop>
    {LOOP.map(([l, n, at, c], i) => { const [x, y] = pos(i); return <Pop key={l} at={at} x={x - 105} y={y - 95}><div style={{position: 'relative', width: 210, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 150, height: 150, borderRadius: 75, background: '#fff', boxShadow: SHADOW, border: `5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}><Obj n={n} size={112} /></div>
      <div style={{marginTop: 6, background: c, color: '#fff', fontWeight: 700, fontSize: 24, padding: '3px 10px', borderRadius: 12, textAlign: 'center', lineHeight: 1.1, maxWidth: 230}}>{l}</div>
      <div style={{position: 'absolute', left: 2, top: -6, width: 44, height: 44, borderRadius: 22, background: c, color: '#fff', fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #fff'}}>{i + 1}</div>
    </div></Pop>; })}
    <PillAt at={127.22} y={1290} bg="#7B3FC4" fs={28}>régulièrement, puis on recommence</PillAt>
  </Sc>;
};

/* ═════════════ 05 — le rôle du service QHSE ═════════════ */
const SRole: React.FC = () => <Sc a={I5 + 1.15} b={I6 - 0.75}>
  <Title at={I5 + 1.25} y={262} kicker="LE SERVICE QHSE" kc={AGC} text="Accompagner la démarche" hl={{Accompagner: AGC}} fs={56} />
  <PhotoCard n="photo-service-qhse" at={131.02} x={190} y={400} w={700} h={330} c={AGC}><Tag at={131.3} c={AGC}>SERVICE QHSE</Tag></PhotoCard>
  <CheckRow at={133.73} y={760} n="insigne-agir" l="Accompagner la démarche" c={AGC} h={120} fs={32} />
  <CheckRow at={135.35} y={895} n="megaphone" l="Sensibiliser le personnel" c={AGC} h={120} fs={32} />
  <CheckRow at={137.09} y={1030} n="tableau-bord" l="Suivre les actions engagées" c={AGC} h={120} fs={32} />
  <Slide at={139.61} x={70} y={1170}><div style={{width: 940, height: 150, borderRadius: 24, background: '#fff', boxShadow: SHADOW, borderLeft: `10px solid ${NV}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxSizing: 'border-box'}}>
    <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: MUTE, width: 150}}>avec</div>
    <PopI at={140.6}><div style={{display: 'flex', alignItems: 'center', gap: 8}}><Obj n="directeur" size={110} /><div style={{fontWeight: 900, fontSize: 30, color: INK}}>la direction</div></div></PopI>
    <PopI at={141.27}><div style={{display: 'flex', alignItems: 'center', gap: 8}}><Obj n="responsable" size={110} /><div style={{fontWeight: 900, fontSize: 28, color: INK, lineHeight: 1.05}}>les responsables<br />opérationnels</div></div></PopI>
  </div></Slide>
</Sc>;

/* ═════════════ 06 — à retenir ═════════════ */
const SRetain: React.FC = () => <Sc a={I6 + 1.15} b={153.1}>
  <Ribbon at={I6 + 1.25} y={262} c={NV}>À RETENIR</Ribbon>
  <PhotoCard n="photo-anticiper" at={145.26} x={240} y={390} w={600} h={540} c={GR} pos="50% 40%" />
  <Slide at={147.58} x={70} y={970}><div style={{width: 940, borderRadius: 28, background: '#fff', boxShadow: SHADOW, borderLeft: `14px solid ${GR}`, padding: '20px 26px', boxSizing: 'border-box'}}>
    <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: GR}}>LA PRÉVENTION, C'EST</div>
    <div style={{fontWeight: 700, fontSize: 38, color: INK, marginTop: 6, lineHeight: 1.15}}><Hl at={148.25} c={GR}>anticiper les dangers</Hl> et <Hl at={149.95} c={GR}>agir avant</Hl> qu'ils ne provoquent des dommages</div>
  </div></Slide>
</Sc>;
const SFinal: React.FC = () => {
  const ts = useS();
  return <Sc a={153.1} b={END - 0.05}>
    <Title at={153.2} y={262} kicker="UNE ENTREPRISE PERFORMANTE" kc={NV} text="S'organiser pour éviter" hl={{éviter: GR}} fs={58} />
    <Pop at={154.9} x={70} y={430} from={0.8}><div style={{position: 'relative', width: 430, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 18, boxSizing: 'border-box', opacity: 1 - 0.35 * prog(ts, 158.2, 158.7)}}>
      <Obj n="trousse-secours" size={200} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.12}}>gérer les accidents après leur survenue</div>
    </div></Pop>
    {ts >= 155.47 && <div style={{position: 'absolute', left: 430, top: 450}}><Cross at={155.47} x={36} y={36} r={36} /></div>}
    <Pop at={158.62} x={580} y={430} from={0.8}><div style={{width: 430, height: 520, borderRadius: 30, background: '#fff', boxShadow: `0 0 30px ${GR}44, ${SHADOW}`, borderTop: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 18, boxSizing: 'border-box'}}>
      <Obj n="photo-planification" size={210} /><div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.12}}>organiser son travail pour <span style={{color: GR}}>éviter</span> qu'ils se produisent</div>
    </div></Pop>
    <PillAt at={161.99} y={1030} bg={GR} fs={32}>l'essence même de la prévention en QHSE</PillAt>
  </Sc>;
};

/* ═════════════ après la voix ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="EPI CHOISIS EN PREMIER" clause="ISO 45001:2018 · § 8.1.2" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Pour ce risque, montrez-moi pourquoi des EPI : la suppression du danger et une protection collective ont-elles été étudiées ?" clause="ISO 45001:2018 · § 8.1.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Face aux pièces en mouvement d'une machine, quelle mesure passe en priorité ?" opts={[['A', 'Fournir des gants', RED], ['B', 'Installer un protecteur fixe', GR], ['C', 'Afficher une consigne', EC]]} ok="B" refl="la protection collective passe avant les EPI" />
</Sc>;

/* ═════════════ métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Définition', at: o(I1)}, {n: '2', s: 'Exemple', at: o(I2)}, {n: '3', s: 'Priorités', at: o(I3)},
  {n: '4', s: 'Pratique', at: o(I4)}, {n: '5', s: 'QHSE', at: o(I5)}, {n: '★', s: 'Retenir', at: o(I6)},
];
const PGP = 'Principes généraux de prévention';
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [['Code du travail', 'Art. L4121-1', "Obligation de sécurité de l'employeur"], ['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', 'Identification des dangers']], 'Document unique à jour'],
  [o(I1) + 1.2, o(I2) - 0.8, [['Code du travail', 'Art. L4121-2', PGP], ['ISO 45001', 'ISO 45001:2018, § 6.1.2.2', 'Évaluation des risques pour la SST']], "Document unique et plan d'actions"],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 12100', 'ISO 12100:2010', 'Sécurité des machines, appréciation et réduction du risque'], ['ISO 14120', 'ISO 14120:2015', 'Protecteurs fixes et mobiles des machines']], 'Vérification des protecteurs'],
  [o(I3) + 1.2, o(I4) - 0.8, [['Code du travail', 'Art. L4121-2', PGP], ['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST']], 'Justification du choix des mesures'],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.4', "Planification d'actions"], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], "Suivi de l'efficacité des mesures"],
  [o(I5) + 1.2, o(I6) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 7.3', 'Sensibilisation'], ['ISO 45001', 'ISO 45001:2018, § 5.4', 'Consultation et participation des travailleurs']], "Plan d'actions suivi"],
  [o(I6) + 1.2, OUTRO_AT - 0.2, [['Code du travail', 'Art. L4121-1', "Obligation de sécurité de l'employeur"], ['ISO 45001', 'ISO 45001:2018, § 10.3', 'Amélioration continue']], 'Document unique à jour'],
];
const SCENE_A = [0, 13.9, I1 + 1.15, 40.9, I3 + 1.15, I4 + 1.15, I5 + 1.15, I6 + 1.15, 153.1, X0, X1, X2];
const IMPACT = [45.73, X0 + 0.4];
const LEAK = SCENE_A.slice(1);
const NEON: [number, string][] = [[I1 + 1.15, AGC], [40.9, GR], [I3 + 1.15, RED], [I4 + 1.15, IC], [I5 + 1.15, AGC]];
const SLAM: [number, string, string][] = [[45.73, 'AVANT', GR], [P3.guard, 'PROTÉGER', GR], [148.25, 'ANTICIPER', GR]];
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...PREVENTION_PARTS.map((a) => ({at: o(a), s: 'sfx/whoosh', v: 0.22})), ...PREVENTION_PARTS.map((a) => ({at: o(a + 0.45), s: 'sfx/click', v: 0.26})),
  {at: o(P3.run0), s: 'riser', v: 0.18, dur: 1.5}, {at: o(P3.run0 + 0.4), s: 'ambiance-usine', v: 0.25, dur: P3.up0 - P3.run0}, {at: o(P3.hot), s: 'tick', v: 0.35},
  {at: o(P3.guard + 0.6), s: 'cadenas', v: 0.35}, {at: o(P3.dev + 0.75), s: 'cadenas', v: 0.35}, {at: o(P3.acc), s: 'validation', v: 0.3},
  {at: o(P3.up0), s: 'sfx/whoosh', v: 0.25}, {at: o(P3.exp0), s: 'sfx/swish', v: 0.25}, {at: o(P3.back0), s: 'sfx/swish', v: 0.25},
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
  <div style={{position: 'absolute', left: 30, right: 30, top: 415, textAlign: 'center', fontWeight: 900, fontSize: 84, lineHeight: 1.04, color: NV}}>La prévention<br />des risques pro</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 630, display: 'flex', justifyContent: 'center'}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${GR}55`}}>agir avant l'accident</div></div>
  <div style={{position: 'absolute', left: 540 - 300, top: 730, width: 600, height: 580}}><Img src={staticFile('epi/garde-corps.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 40, boxShadow: '0 20px 40px rgba(20,25,40,0.25)'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 40}}>
    {DMS.map((d) => <div key={d} style={{width: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Insigne d={d} s={130} /><div style={{fontWeight: 700, fontSize: 30, color: DOM[d].d, textAlign: 'center'}}>{SHORT[d]}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>définition · priorités · <span style={{color: GOLD}}>3D</span> · méthode</div>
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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(P3.guard), 1], [o(I3), 0], [o(I4), 0], [o(121.47), 1], [o(126.81), 2], [o(I5), 3], [o(I6), 3]];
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

export const PreventionRisquesProEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SQuestion />
    <SDef /><SAvant />
    <SPrio />
    <SLoop />
    <SRole />
    <SRetain /><SFinal />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <S3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(7.0), o(13.6)], [o(P3.hot), o(P3.guard)]]} /><Glitch at={[o(18.85)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} samples={6} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-prevention-risques-pro-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
