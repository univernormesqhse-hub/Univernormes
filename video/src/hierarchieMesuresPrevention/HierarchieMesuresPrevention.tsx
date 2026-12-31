/**
 * « La hiérarchie des mesures de prévention » — capsule de 1 min 30 sur la voix off fournie (30 décembre, 1 min 23),
 * dans le modèle UNIVERSNORMES. Chaque idée de la voix devient un élément visuel qui apparaît au moment où elle est dite,
 * dans une mise en page fixe et structurée (titre en haut, schéma au centre, panneau d'exemples en bas) :
 *   1. accroche : un travailleur équipé, ses EPI pointés un à un, puis le tampon « pas la meilleure solution » ;
 *   2. explication : cinq mesures, cinq niveaux d'efficacité (barres qui montent, sans valeur chiffrée) ;
 *   3. exigences : le modèle reconnu (ISO 45001, Code du travail, OIT) et le gabarit vide de la pyramide ;
 *   4. schéma 3D (47 s) : la pyramide inversée se monte bloc par bloc dans un atelier, chaque niveau avec sa définition
 *      et ses exemples ; le flux du danger est arrêté plus ou moins par chaque niveau ; vue éclatée et remontée ;
 *   5. audit : le réflexe « danger → EPI » contrôlé sur une grille, écart relevé ;
 *   6. méthode : rechercher d'abord comment supprimer ou réduire le danger ;
 *   7. terrain : le captage à la source, et la pyramide récapitulative.
 * Décor du modèle : couverture, fond blanc, halo de couleur par partie, police Cambria / Caladea, bordure barrière, logo et
 * panneau PDCA, roues de Deming dans les coins, iris de Deming (à plat), ligne de métro, bandeaux de références avec la
 * preuve à garder, sous-titres à mot-clé, fuites de lumière, néon, mots-chocs. Voix d'origine, sans musique.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {Check, cl, Cross, GOLD, GR, INK, lerp, MUTE, NV, o, Obj, Persona, PhotoCard, Pill, Pop, RED, Sc, SHADOW, Slide, sp, Title, useS} from './kit';
import {AuditStamp, Bands, Cam, CrtOff, Glitch, KeyCaptions, Leak, Metro, Neon, Progress, Ref, Shock, Slam, Station, Vignette} from './old';
import {LV, P3, Pyramide3D, slabBottom, slabEdge, srcScreen, workerScreen} from './Pyramide3D';

/* ═════════════ temps (voix ; la vidéo = voix + 1,0 s de couverture) ═════════════ */
const OUTRO_AT = o(84.6);
export const HIERARCHIE_MESURES_PREVENTION_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
/** couleurs de texte lisibles sur blanc, par niveau */
const LT = ['#1E8E3E', '#5C8F26', '#A77900', '#D46A12', '#D7263D'];
const LC = LV.map((l) => l.c);
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/* ═════════════ petites briques ═════════════ */
const Tag: React.FC<{c: string; fg?: string; fs?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c, fg = '#fff', fs = 24, children, style}) => <div style={{background: c, color: fg, fontWeight: 700, fontSize: fs, letterSpacing: 2, padding: '5px 14px', borderRadius: 10, whiteSpace: 'nowrap', boxShadow: `0 8px 18px ${c}44`, ...style}}>{children}</div>;
/** pastille de niveau (disque numéroté) */
const Num: React.FC<{i: number; d?: number}> = ({i, d = 64}) => <div style={{width: d, height: d, borderRadius: d / 2, background: LC[i], color: LV[i].fg, fontWeight: 900, fontSize: d * 0.52, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 18px ${LC[i]}66`, flexShrink: 0, border: '4px solid #fff'}}>{i + 1}</div>;
/** jauge qualitative d'efficacité : 5 segments, sans valeur */
const EffGauge: React.FC<{n: number; c: string; at: number}> = ({n, c, at}) => {
  const ts = useS();
  return <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6}}>
    <div style={{fontWeight: 700, fontSize: 18, letterSpacing: 3, color: MUTE}}>EFFICACITÉ</div>
    <div style={{display: 'flex', gap: 6}}>{[0, 1, 2, 3, 4].map((k) => { const on = k < n; const q = prog(ts, at + k * 0.08, at + k * 0.08 + 0.25); return <div key={k} style={{width: 34, height: 22, borderRadius: 6, background: on ? c : '#E4E8EF', opacity: on ? 0.25 + 0.75 * q : 1, transform: `scaleY(${on ? 0.6 + 0.4 * q : 1})`}} />; })}</div>
  </div>;
};
/** flèche qui se trace (SVG plein cadre) */
const Arrow: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dur?: number}> = ({at, x1, y1, x2, y2, c = GOLD, w = 8, dur = 0.4}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + dur, easeOut);
  const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k);
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.6;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
    <line x1={x1} y1={y1} x2={ex - Math.cos(a) * h * 0.6} y2={ey - Math.sin(a) * h * 0.6} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <polygon points={`${ex},${ey} ${ex - Math.cos(a - 0.5) * h},${ey - Math.sin(a - 0.5) * h} ${ex - Math.cos(a + 0.5) * h},${ey - Math.sin(a + 0.5) * h}`} fill={c} />
  </svg>;
};
/** tuile d'exemple : image (ou dessin) + légende */
const ExTile: React.FC<{at: number; x: number; y: number; w: number; h: number; n?: string; l: string; c: string; children?: React.ReactNode; dim?: number}> = ({at, x, y, w, h, n, l, c, children, dim = 0}) => <Pop at={at} x={x} y={y} from={0.6}>
  <div style={{width: w, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderBottom: `7px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '12px 8px 10px', boxSizing: 'border-box', opacity: 1 - dim}}>
    <div style={{flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>{children ?? (n && <Obj n={n} size={h - 70} />)}</div>
    <div style={{fontWeight: 700, fontSize: 24, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div>
  </div>
</Pop>;
/** pyramide inversée dessinée (gabarit vide, ou remplie avec les noms) */
const PYR_NAMES = ['Élimination', 'Substitution', 'Protection collective', 'Mesures administratives', 'EPI'];
const Pyr2D: React.FC<{x: number; y: number; w: number; h: number; at: number; mode: 'outline' | 'filled'; glow?: number; fs?: number; dim?: number}> = ({x, y, w, h, at, mode, glow, fs = 30, dim = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const gap = h * 0.025, bh = (h - 4 * gap) / 5, wb = w * 0.3;
  const wAt = (k: number) => lerp(w, wb, k / 5);
  return <svg width={w + 40} height={h + 40} viewBox={`${-w / 2 - 20} -20 ${w + 40} ${h + 40}`} style={{position: 'absolute', left: x - w / 2 - 20, top: y - 20, overflow: 'visible'}}>
    {LV.map((lv, i) => {
      const y0 = i * (bh + gap), y1 = y0 + bh;
      const t0 = wAt(i + (i * gap) / (bh + gap) * 0) / 2, t1 = wAt(i + 1) / 2;
      const pts = `${-t0},${y0} ${t0},${y0} ${t1},${y1} ${-t1},${y1}`;
      const k = prog(ts, at + i * 0.22, at + i * 0.22 + 0.5, easeOut);
      const per = 2 * (t0 + t1) + 2 * Math.hypot(t0 - t1, bh);
      const g = glow !== undefined && i === 0 ? prog(ts, glow, glow + 0.4) : 0;
      const dm = i === 0 ? 0 : dim;
      if (mode === 'outline') return <g key={i} opacity={k}>
        <polygon points={pts} fill="rgba(13,43,94,0.04)" stroke={NV} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={per * (1 - k)} />
        <circle cx={-t1 + 10} cy={(y0 + y1) / 2} r={bh * 0.3} fill={LC[i]} opacity={prog(ts, at + 0.5 + i * 0.1, at + 0.8 + i * 0.1)} />
        <text x={-t1 + 10} y={(y0 + y1) / 2 + bh * 0.11} textAnchor="middle" fontWeight={900} fontSize={bh * 0.34} fill="#fff" opacity={prog(ts, at + 0.5 + i * 0.1, at + 0.8 + i * 0.1)}>{i + 1}</text>
        <text x={bh * 0.15} y={(y0 + y1) / 2 + bh * 0.16} textAnchor="middle" fontWeight={900} fontSize={bh * 0.46} fill={MUTE} opacity={0.7 * prog(ts, at + 0.7 + i * 0.1, at + 1.0 + i * 0.1)}>?</text>
      </g>;
      const full = `${i + 1}. ${PYR_NAMES[i]}`, fit = (l: string) => Math.min(fs, (t1 * 2 - 36) / (l.length * 0.52));
      const name = fit(full) >= fs * 0.8 ? full : PYR_NAMES[i];
      const f = fit(name);
      return <g key={i} opacity={k * (1 - 0.6 * dm)} transform={`translate(0 ${(1 - k) * -30})`}>
        {g > 0 && <polygon points={pts} fill="none" stroke="#7CFF9A" strokeWidth={22 * g} opacity={0.55 * g} strokeLinejoin="round" />}
        <polygon points={pts} fill={lv.c} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
        <polygon points={`${-t0},${y0} ${t0},${y0} ${t0 - 4},${y0 + bh * 0.16} ${-t0 + 4},${y0 + bh * 0.16}`} fill="#fff" opacity={0.18} />
        <text x={0} y={(y0 + y1) / 2 + f * 0.36} textAnchor="middle" fontWeight={800} fontSize={f} fill={lv.fg}>{name}</text>
      </g>;
    })}
  </svg>;
};

/* ═════════════ 1 — accroche : le travailleur équipé, ses EPI, et la question ═════════════ */
const PPE: [string, string, number, number, number, number, number][] = [
  /* image, légende, temps, x et y de la carte, point visé sur le travailleur */
  ['epi-casque', 'Casque', 1.6, 60, 500, 540, 520], ['epi-lunettes', 'Lunettes', 1.95, 60, 690, 528, 585], ['epi-gants', 'Gants', 2.3, 60, 880, 448, 935],
  ['epi-masque', 'Masque', 2.65, 740, 590, 540, 610], ['epi-chaussures', 'Chaussures', 3.0, 740, 1110, 560, 1335],
];
const SHook: React.FC = () => {
  const ts = useS();
  const dim = prog(ts, 4.55, 4.9);
  return <Sc a={-1} b={7.55}>
    <Title at={0.15} y={262} kicker="SAVIEZ-VOUS QUE…" kc={RED} text="Porter des EPI : la meilleure solution ?" hl={{EPI: RED}} fs={54} />
    <Slide at={3.42} x={0} y={420} center dy={20} dx={0}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 20, padding: '8px 22px', boxShadow: SHADOW, fontSize: 32, color: INK}}><span style={{fontWeight: 900, color: '#fff', background: NV, borderRadius: 12, padding: '2px 14px', letterSpacing: 4}}>EPI</span><span><b>É</b>quipements de <b>P</b>rotection <b>I</b>ndividuelle</span></div></Slide>
    <Persona n="epi-travailleur" at={0.25} x={540} y={1360} h={880} c={NV} dim={dim * 0.7} />
    {PPE.map(([n, l, at, x, y, px, py]) => { if (ts < at) return null; const k = prog(ts, at + 0.1, at + 0.45, easeOut); const cx = x < 540 ? x + 280 : x, cy = y + 60; return <React.Fragment key={n}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.6 * dim}}><line x1={cx} y1={cy} x2={lerp(cx, px, k)} y2={lerp(cy, py, k)} stroke={NV} strokeWidth={4} strokeDasharray="10 8" /><circle cx={px} cy={py} r={10 * k} fill="#fff" stroke={NV} strokeWidth={4} /></svg>
      <Pop at={at} x={x} y={y} from={0.6}><div style={{width: 280, height: 120, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `8px solid ${NV}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box', opacity: 1 - 0.5 * dim}}><Obj n={n} size={96} /><div style={{fontWeight: 700, fontSize: 30, color: INK}}>{l}</div></div></Pop>
    </React.Fragment>; })}
    {/* le tampon : pas la meilleure solution */}
    {ts >= 4.58 && (() => { const q = prog(ts, 4.58, 4.8, easeOut); return <div style={{position: 'absolute', left: 90, top: 760, width: 900, opacity: cl(q * 1.4), transform: `rotate(-7deg) scale(${lerp(2.0, 1, q)})`, zIndex: 20}}>
      <div style={{border: `10px double ${RED}`, borderRadius: 20, padding: '14px 18px', background: 'rgba(255,255,255,0.93)', textAlign: 'center', boxShadow: '0 14px 34px rgba(0,0,0,0.18)'}}>
        <div style={{fontWeight: 700, fontSize: 26, letterSpacing: 6, color: RED}}>LES EPI</div>
        <div style={{fontWeight: 900, fontSize: 64, color: RED, lineHeight: 1.02}}>PAS LA MEILLEURE SOLUTION</div>
      </div>
    </div>; })()}
    <Cross at={4.45} x={540} y={700} r={56} />
    <Pop at={5.9} x={0} y={1010} from={0.7}><div style={{width: 1080, display: 'flex', justifyContent: 'center'}}><Pill bg={NV} fs={38}>pour prévenir un risque professionnel</Pill></div></Pop>
    {[0, 1].map((k) => ts >= 6.7 + k * 0.25 && <div key={k} style={{position: 'absolute', left: k ? 900 : 120, top: k ? 1150 : 1120, fontWeight: 900, fontSize: 110, color: RED, opacity: prog(ts, 6.7 + k * 0.25, 6.95 + k * 0.25), transform: `scale(${Math.min(1.1, sp(ts, 6.7 + k * 0.25))}) rotate(${k ? 12 : -12}deg)`, textShadow: '0 8px 18px rgba(215,38,61,0.35)'}}>?</div>)}
  </Sc>;
};

/* ═════════════ 2 — explication : pas le même niveau d'efficacité ═════════════ */
const BAR_ICO = ['danger', 'bidon', 'garde-corps', 'procedures', 'epi-casque'];
const BAR_H = [610, 500, 390, 280, 170];
const SEfficacite: React.FC = () => {
  const ts = useS();
  const base = 1250, x0 = 190, dx = 172, bw = 128;
  const ko = 1 - prog(ts, 10.55, 10.85);
  return <Sc a={8.2} b={14.55}>
    {/* le domaine : santé et sécurité au travail */}
    {ko > 0 && <div style={{opacity: ko}}>
      <Pop at={8.6} x={340} y={430}><Obj n="insigne-sst" size={400} /></Pop>
      <Slide at={8.9} x={0} y={880} center dy={24} dx={0}><Pill bg={GR} fs={44}>Santé et sécurité au travail</Pill></Slide>
    </div>}
    {ts >= 10.75 && <>
      <Title at={10.91} y={262} kicker="TOUTES LES MESURES DE PRÉVENTION" kc={NV} text="Pas le même niveau d'efficacité" hl={{efficacité: RED}} fs={54} />
      {/* axe vertical « efficacité » */}
      {(() => { const k = prog(ts, 11.0, 11.5, easeOut); return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={110} y1={base} x2={110} y2={lerp(base, 520, k)} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <polygon points={`${110},${lerp(base, 520, k) - 26} ${96},${lerp(base, 520, k)} ${124},${lerp(base, 520, k)}`} fill={INK} />
        <line x1={110} y1={base} x2={lerp(110, 1010, k)} y2={base} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </svg>; })()}
      <div style={{position: 'absolute', left: 50, top: 900, transform: 'rotate(-90deg)', transformOrigin: '0 0', fontWeight: 700, fontSize: 28, letterSpacing: 6, color: INK, opacity: prog(ts, 13.72, 14.0), whiteSpace: 'nowrap'}}>EFFICACITÉ</div>
      {BAR_ICO.map((n, i) => { const at = 10.95 + i * 0.22; const g = prog(ts, 13.02 + i * 0.12, 13.9 + i * 0.12, easeInOut); const hh = 40 + (BAR_H[i] - 40) * g; const x = x0 + i * dx; return <React.Fragment key={n}>
        <Pop at={at} x={x} y={base + 18} from={0.5}><div style={{width: bw, display: 'flex', justifyContent: 'center'}}><Num i={i} d={58} /></div></Pop>
        {ts >= at && <div style={{position: 'absolute', left: x, top: base - hh, width: bw, height: hh, borderRadius: '18px 18px 0 0', background: `linear-gradient(180deg, ${LC[i]}, ${LC[i]}CC)`, boxShadow: `0 10px 24px ${LC[i]}44`, opacity: prog(ts, at, at + 0.25)}} />}
        <Pop at={at + 0.1} x={x + bw / 2 - 62} y={base - hh - 132} from={0.5}><div style={{width: 124, height: 124, borderRadius: 62, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `5px solid ${LC[i]}`}}><Obj n={n} size={92} /></div></Pop>
      </React.Fragment>; })}
      {[0, 1, 2, 3].map((i) => <Pop key={i} at={12.22 + i * 0.12} x={x0 + i * dx + bw + 2} y={base - 120} from={0.4}><div style={{width: dx - bw - 4, textAlign: 'center', fontWeight: 900, fontSize: 40, color: RED}}>≠</div></Pop>)}
    </>}
  </Sc>;
};

/* ═════════════ 3 — exigences : un modèle reconnu internationalement ═════════════ */
const REFS: [string, string, string, string][] = [
  ['ISO 45001:2018', '§ 8.1.2', 'Élimination des dangers et réduction des risques pour la SST', '#F28C28'],
  ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention', NV],
  ['OIT · ILO-OSH 2001', '§ 3.10.1', 'Mesures de prévention et de maîtrise, par ordre de priorité', '#1F5BD8'],
];
const SModele: React.FC = () => {
  const ts = useS();
  const k1 = 1 - prog(ts, 16.7, 17.0);
  const k2 = 1 - prog(ts, 19.6, 19.9);
  return <Sc a={15.0} b={21.95}>
    {k1 > 0 && <div style={{opacity: k1}}>
      <Pop at={15.05} x={360} y={470}><Obj n="bouclier" size={360} /></Pop>
      <Slide at={15.0} x={0} y={880} center dy={24} dx={0}><Pill bg={NV} fs={44}>Maîtriser les risques professionnels</Pill></Slide>
    </div>}
    {ts >= 16.9 && k2 > 0 && <div style={{opacity: k2}}>
      <Title at={16.98} y={262} kicker="POUR MAÎTRISER LES RISQUES" kc={GR} text="Un modèle reconnu internationalement" hl={{internationalement: GR}} fs={52} />
      <Pop at={18.3} x={400} y={460}><Obj n="globe" size={280} float={4} /></Pop>
      {REFS.map(([tag, ref, sub, c], i) => <Slide key={tag} at={18.55 + i * 0.3} x={70} y={770 + i * 170} dx={140}><div style={{width: 940, height: 148, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${c}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box', position: 'relative'}}>
        <div style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}><span style={{fontWeight: 900, fontSize: 36, color: c}}>{tag}</span><span style={{fontWeight: 700, fontSize: 30, color: INK}}>{ref}</span></div>
          <div style={{fontStyle: 'italic', fontSize: 28, color: '#4A5568', marginTop: 4, lineHeight: 1.1}}>{sub}</div>
        </div>
        <div style={{position: 'relative', width: 70, height: 70}}><Check at={18.85 + i * 0.3} x={35} y={35} r={32} /></div>
      </div></Slide>)}
    </div>}
    {ts >= 19.75 && <>
      <Title at={19.9} y={262} kicker="LE MODÈLE" kc={GR} text="La hiérarchie des mesures de prévention" hl={{hiérarchie: GR}} fs={52} />
      <Pyr2D x={540} y={520} w={900} h={760} at={20.1} mode="outline" />
    </>}
  </Sc>;
};

/* ═════════════ 4 — schéma 3D : les cinq niveaux, bloc par bloc ═════════════ */
const PY = 1002, PH = 383;
/** dessins des exemples (pas d'image dans le stock) */
const GreenCan: React.FC<{s: number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <rect x={22} y={22} width={56} height={70} rx={10} fill="#43A047" stroke="#1B5E20" strokeWidth={4} />
  <rect x={36} y={10} width={22} height={14} rx={3} fill="#2E7D32" stroke="#1B5E20" strokeWidth={3} />
  <rect x={30} y={36} width={40} height={36} rx={6} fill="#fff" />
  <path d="M 50 66 C 38 60 38 46 50 40 C 62 46 62 60 50 66 Z" fill="#43A047" /><line x1={50} y1={66} x2={50} y2={46} stroke="#1B5E20" strokeWidth={2.5} />
  <rect x={28} y={26} width={8} height={60} rx={4} fill="#fff" opacity={0.25} />
</svg>;
const Workers3: React.FC<{s: number; k: number}> = ({s, k}) => <svg width={s * 1.4} height={s} viewBox="0 0 140 100">
  <path d="M 12 52 Q 70 -8 128 52" fill="none" stroke={LC[2]} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${190 * k} 999`} />
  {[30, 70, 110].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? 52 : 58})`}>
    <path d="M -17 44 Q -17 20 0 20 Q 17 20 17 44 Z" fill="#1F4E8C" /><rect x={-11} y={24} width={22} height={18} rx={4} fill="#FF8A1F" />
    <circle cx={0} cy={8} r={10} fill="#7A4B2A" /><path d="M -12 5 Q -12 -8 0 -8 Q 12 -8 12 5 Z" fill={LC[2]} stroke="#8A6500" strokeWidth={1.5} />
  </g>)}
</svg>;
const Dust: React.FC<{at: number; w: number; h: number}> = ({at, w, h}) => {
  const ts = useS();
  if (ts < at) return null;
  return <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>{Array.from({length: 22}, (_, i) => {
    const u = ((ts - at) * 0.9 + i / 22) % 1;
    const sx = w * (0.08 + 0.12 * ((i * 37) % 10) / 10), sy = h * (0.75 + 0.2 * ((i * 53) % 10) / 10);
    const tx = w * 0.72, ty = h * 0.3;
    return <circle key={i} cx={lerp(sx, tx, u * u)} cy={lerp(sy, ty, u) - Math.sin(u * Math.PI) * 18} r={4.5 * (1 - u * 0.6)} fill="#8D6E63" opacity={0.85 * (1 - u)} />;
  })}</svg>;
};
/** contenu des exemples, niveau par niveau (dans le panneau du bas) */
const Examples: React.FC<{i: number}> = ({i}) => {
  const ts = useS();
  const y = PY + 168, h = 200, X = 40 + 30, W = 1000 - 60;
  const row = (n: number, k: number, gap = 22) => { const w = (W - (n - 1) * gap) / n; return {x: X + k * (w + gap), w}; };
  if (i === 0) { const e = prog(ts, 26.7, 27.6, easeInOut); const a = row(3, 0, 60), b = row(3, 2, 60); return <>
    <ExTile at={26.33} x={a.x} y={y} w={a.w} h={h} l="Le danger" c={RED}><div style={{opacity: 1 - 0.85 * e, transform: `scale(${1 - 0.3 * e})`, filter: `blur(${e * 3}px)`}}><Obj n="danger" size={130} /></div>
      {e > 0 && <div style={{position: 'absolute', left: '50%', top: '50%', width: 150 * e, height: 10, background: RED, borderRadius: 5, transform: 'translate(-50%, -50%) rotate(-30deg)'}} />}</ExTile>
    <Arrow at={26.9} x1={a.x + a.w + 14} y1={y + 90} x2={b.x - 14} y2={y + 90} c={LT[0]} />
    <ExTile at={27.6} x={b.x} y={y} w={b.w} h={h} l="Danger supprimé" c={LC[0]}><div style={{width: 120, height: 110, border: `5px dashed ${LC[0]}`, borderRadius: 18, position: 'relative'}}><Check at={27.75} x={60} y={55} r={40} c={LC[0]} /></div></ExTile>
  </>; }
  if (i === 1) { const a = row(3, 0, 60), b = row(3, 2, 60); return <>
    <ExTile at={31.4} x={a.x} y={y} w={a.w} h={h} l="Produit dangereux" c={RED}><Obj n="bidon" size={128} />{ts >= 32.62 && <div style={{position: 'absolute', right: 18, top: 0, transform: `scale(${Math.min(1.1, sp(ts, 32.62))})`}}><Obj n="sgh-toxique" size={78} /></div>}</ExTile>
    <Arrow at={33.25} x1={a.x + a.w + 14} y1={y + 90} x2={b.x - 14} y2={y + 90} c={LT[1]} />
    <div style={{position: 'absolute', left: a.x + a.w + 10, width: b.x - a.x - a.w - 20, top: y + 112, textAlign: 'center', fontWeight: 700, fontSize: 24, color: LT[1], opacity: prog(ts, 33.4, 33.7)}}>remplacer</div>
    <ExTile at={33.82} x={b.x} y={y} w={b.w} h={h} l="Moins dangereux" c={LC[1]}><GreenCan s={128} /><div style={{position: 'absolute', right: 10, top: 0}}><div style={{position: 'relative', width: 60, height: 60}}><Check at={34.3} x={30} y={30} r={28} c={LC[1]} /></div></div></ExTile>
  </>; }
  if (i === 2) { const a = row(3, 0), b = row(3, 1), c = row(3, 2); return <>
    <ExTile at={40.94} x={a.x} y={y} w={a.w} h={h} l="Plusieurs travailleurs" c={LC[2]}><Workers3 s={110} k={prog(ts, 41.1, 41.7)} /></ExTile>
    <ExTile at={42.56} x={b.x} y={y} w={b.w} h={h} l="Garde-corps" c={LC[2]}><div style={{width: b.w - 30, height: 118, borderRadius: 14, overflow: 'hidden'}}><Img src={staticFile('epi/garde-corps.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></ExTile>
    <ExTile at={43.92} x={c.x} y={y} w={c.w} h={h} l="Captage des poussières" c={LC[2]}><div style={{position: 'relative', width: c.w - 30, height: 124}}><div style={{position: 'absolute', right: 6, top: -4}}><Obj n="aspirateur" size={128} /></div><Dust at={44.1} w={c.w - 30} h={124} /></div></ExTile>
  </>; }
  if (i === 3) { const a = row(3, 0), b = row(3, 1), c = row(3, 2); return <>
    <ExTile at={48.82} x={a.x} y={y} w={a.w} h={h} n="procedures" l="Procédures" c={LC[3]} />
    <ExTile at={50.36} x={b.x} y={y} w={b.w} h={h} l="Formations" c={LC[3]}><div style={{width: b.w - 30, height: 118, borderRadius: 14, overflow: 'hidden'}}><Img src={staticFile('smi-complet-epure/photos/photo-formation.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></ExTile>
    <ExTile at={51.34} x={c.x} y={y} w={c.w} h={h} l="Temps d'exposition limité" c={LC[3]}><Obj n="chrono" size={124} />{ts >= 52.28 && <div style={{position: 'absolute', right: 6, top: 4, background: LC[3], color: '#fff', fontWeight: 900, fontSize: 30, borderRadius: 12, padding: '0 10px', transform: `scale(${Math.min(1.1, sp(ts, 52.28))})`}}>−</div>}</ExTile>
  </>; }
  const items: [string, string, number][] = [['epi-casque', 'Casque', 56.82], ['epi-gants', 'Gants', 57.26], ['epi-lunettes', 'Lunettes', 57.98], ['epi-chaussures', 'Chaussures', 58.54], ['epi-masque', 'Protection respiratoire', 59.98]];
  return <>{items.map(([n, l, at], k) => { const r = row(5, k, 14); return <ExTile key={n} at={at} x={r.x} y={y} w={r.w} h={h} n={n} l={l} c={LC[4]} />; })}</>;
};
const DEF = ['Supprimer complètement le danger', 'Remplacer par une solution moins dangereuse', 'Des dispositifs qui protègent plusieurs travailleurs', 'Procédures, formations, temps d\'exposition limité', 'Une protection portée par chaque travailleur'];
const LvPanel: React.FC<{i: number}> = ({i}) => {
  const ts = useS();
  const a = P3.lv[i] + 0.35, b = i < 4 ? P3.lv[i + 1] - 0.45 : P3.exp0 - 0.6;
  if (ts < a || ts > b + 0.35) return null;
  const k = prog(ts, a, a + 0.4, easeOut), q = 1 - prog(ts, b, b + 0.35);
  const dk = prog(ts, P3.def[i] - 0.05, P3.def[i] + 0.35, easeOut);
  const [bx, by] = slabBottom(ts, i);
  const lk = prog(ts, a + 0.2, a + 0.6, easeOut);
  return <div style={{opacity: k * q}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <line x1={540} y1={PY} x2={lerp(540, bx, lk)} y2={lerp(PY, by, lk)} stroke={LC[i]} strokeWidth={5} strokeDasharray="12 9" />
      <circle cx={bx} cy={by} r={11 * lk} fill="#fff" stroke={LC[i]} strokeWidth={5} />
    </svg>
    <div style={{position: 'absolute', left: 40, top: PY, width: 1000, height: PH, borderRadius: 30, background: 'rgba(255,255,255,0.97)', boxShadow: SHADOW, borderTop: `10px solid ${LC[i]}`, boxSizing: 'border-box', transform: `translateY(${(1 - k) * 60}px)`}}>
      <div style={{position: 'absolute', left: 28, top: 16}}><Num i={i} d={78} /></div>
      <div style={{position: 'absolute', left: 124, top: 14}}>
        <div style={{fontWeight: 700, fontSize: 22, letterSpacing: 5, color: MUTE}}>NIVEAU {i + 1}</div>
        <div style={{fontWeight: 900, fontSize: i === 3 ? 40 : 46, color: LT[i], lineHeight: 1.05}}>{LV[i].name === 'EPI' ? 'Les EPI' : PYR_NAMES[i]}</div>
      </div>
      <div style={{position: 'absolute', right: 28, top: 22}}><EffGauge n={5 - i} c={LC[i]} at={a + 0.3} /></div>
      <div style={{position: 'absolute', left: 28, right: 28, top: 112, height: 46, display: 'flex', alignItems: 'center', gap: 14, opacity: dk, transform: `translateX(${(1 - dk) * 40}px)`}}>
        <div style={{width: 8, height: 40, borderRadius: 4, background: LC[i]}} />
        <div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: INK, whiteSpace: 'nowrap'}}>{DEF[i]}</div>
      </div>
    </div>
    <Examples i={i} />
  </div>;
};
const S3D: React.FC = () => {
  const ts = useS();
  if (ts < P3.start - 0.1 || ts > P3.end + 0.5) return null;
  const vis = (a: number, b: number) => ts >= a - 0.25 && ts < b + 0.35;
  const fo = (a: number, b: number) => prog(ts, a - 0.25, a + 0.1) * (1 - prog(ts, b, b + 0.35));
  const top = ts < P3.lv[0] || ts > P3.exp0 - 0.3 ? 1 : 0.0;
  /* repères 2D de l'introduction */
  const [sx, sy] = srcScreen(ts), [wx, wy] = workerScreen(ts);
  const ex = prog(ts, P3.exp1 - 0.1, P3.exp1 + 0.3) * (1 - prog(ts, P3.back0 - 0.3, P3.back0));
  return <Sc a={P3.start - 0.05} b={P3.end}>
    <Pyramide3D ts={ts} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 470, background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.88) 55%, rgba(255,255,255,0) 100%)', opacity: 0.55 + 0.45 * top}} />
    {/* introduction : cinq emplacements, la source du danger, le travailleur exposé */}
    {vis(22.3, P3.lv[0] - 0.3) && <div style={{opacity: fo(22.3, P3.lv[0] - 0.3)}}>
      <Title at={22.39} y={262} kicker="LA HIÉRARCHIE REPOSE SUR" kc={GR} text="Cinq niveaux" hl={{Cinq: GR}} fs={60} />
      {ts > 23.5 && <div style={{position: 'absolute', left: sx + 46, top: sy - 22, opacity: prog(ts, 23.5, 23.8)}}><Tag c={RED} fs={24}>LA SOURCE DU DANGER</Tag></div>}
      {ts > 23.9 && <div style={{position: 'absolute', left: wx, top: wy - 70, transform: 'translateX(-50%)', whiteSpace: 'nowrap', opacity: prog(ts, 23.9, 24.2)}}><Tag c={NV} fs={22}>LE TRAVAILLEUR EXPOSÉ</Tag></div>}
    </div>}
    {LV.map((_, i) => <LvPanel key={i} i={i} />)}
    {/* retenez : vue éclatée, flèche d'efficacité, la source */}
    {vis(61.94, 66.0) && <div style={{opacity: fo(61.94, 66.0)}}><Title at={61.94} y={262} kicker="RETENEZ CECI" kc={GR} text="Plus une mesure est en haut…" hl={{haut: GR}} fs={52} /></div>}
    {vis(66.19, P3.end) && <div style={{opacity: fo(66.19, P3.end)}}><Title at={66.19} y={262} kicker="RETENEZ CECI" kc={GR} text="…plus elle réduit le risque à la source" hl={{source: GR}} fs={50} /></div>}
    {ts > 64.4 && ts < P3.back0 + 0.3 && (() => {
      const yT = slabEdge(ts, 0, -1)[1], yB = slabEdge(ts, 4, -1)[1];
      const k = prog(ts, 64.64, 65.3, easeOut) * (1 - prog(ts, P3.back0 - 0.3, P3.back0));
      return <div style={{opacity: cl(k * 2) * ex}}>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <defs><linearGradient id="effg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={RED} /><stop offset="0.5" stopColor={LC[2]} /><stop offset="1" stopColor={LC[0]} /></linearGradient></defs>
          <rect x={58} y={lerp(yB, yT, k)} width={22} height={(yB - yT) * k} rx={11} fill="url(#effg)" />
          <polygon points={`69,${lerp(yB, yT, k) - 46} 40,${lerp(yB, yT, k) + 6} 98,${lerp(yB, yT, k) + 6}`} fill={LC[0]} />
        </svg>
        <div style={{position: 'absolute', left: 34, top: yT - 108, opacity: prog(ts, 65.1, 65.4)}}><Tag c={LC[0]} fs={26}>PLUS EFFICACE</Tag></div>
        <div style={{position: 'absolute', left: 34, top: yB + 26, opacity: prog(ts, 65.3, 65.6)}}><Tag c={RED} fs={22}>MOINS EFFICACE</Tag></div>
      </div>;
    })()}
    {ts > 67.9 && (() => { const [x, y] = slabEdge(ts, 0, 1); const k = prog(ts, 67.9, 68.3, easeOut); return <div style={{opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><line x1={x} y1={y} x2={x + 40 * k} y2={y - 70 * k} stroke={LC[0]} strokeWidth={5} /><circle cx={x} cy={y} r={10} fill="#fff" stroke={LC[0]} strokeWidth={5} /></svg>
      <div style={{position: 'absolute', right: Math.max(30, 1080 - (x + 40) - 120), top: y - 70 - 46}}><Tag c={LC[0]} fs={30}>À LA SOURCE</Tag></div>
    </div>; })()}
  </Sc>;
};

/* ═════════════ 5 — audit : le réflexe « danger → EPI » ═════════════ */
const SAudit: React.FC = () => {
  const ts = useS();
  const gx = 470, gy = 560, gw = 570;
  const row = (at: number, yy: number, n: string, l: string, ok: boolean | null) => <Slide at={at} x={gx + 20} y={gy + 96 + yy} dx={80}><div style={{width: gw - 40, height: 132, borderRadius: 18, background: '#F6F8FB', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box', position: 'relative'}}>
    <Obj n={n} size={100} /><div style={{flex: 1, fontWeight: 700, fontSize: 27, color: INK, lineHeight: 1.1}}>{l}</div>
    <div style={{position: 'relative', width: 60, height: 60, flexShrink: 0}}>{ok === true && <Check at={at + 0.3} x={30} y={30} r={28} />}{ok === false && <Cross at={74.64} x={30} y={30} r={28} />}</div>
  </div></Slide>;
  return <Sc a={69.59} b={75.7}>
    <Title at={69.62} y={262} kicker="L'ERREUR À ÉVITER" kc={RED} text="Un bon responsable HSE…" hl={{HSE: GR}} fs={54} />
    <Persona n="responsable" at={69.88} x={235} y={1390} h={860} c={NV} />
    <Pop at={70.52} x={70} y={1240}><Tag c={NV} fs={30}>Responsable HSE</Tag></Pop>
    <Slide at={71.4} x={0} y={420} center dy={20} dx={0}><Pill bg={RED} fs={38}>ne répond pas systématiquement par des EPI</Pill></Slide>
    <Pop at={70.9} x={gx} y={gy} from={0.8} origin="50% 0%"><div style={{width: gw, height: 600, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderTop: `10px solid ${NV}`, boxSizing: 'border-box', padding: '18px 24px'}}>
      <div style={{fontWeight: 700, fontSize: 22, letterSpacing: 4, color: MUTE}}>GRILLE D'AUDIT</div>
      <div style={{fontWeight: 900, fontSize: 32, color: NV}}>Réponse au danger</div>
    </div></Pop>
    {row(72.62, 0, 'danger', 'Danger identifié', true)}
    {row(74.14, 146, 'kit-epi', 'Réponse : distribution d\'EPI', null)}
    {row(74.4, 292, 'bouclier', 'Niveaux 1 à 4 étudiés ?', false)}
    <AuditStamp x={640} y={1150} at={o(74.9)} cls="ÉCART" clause="EPI sans étude des niveaux 1 à 4" />
  </Sc>;
};

/* ═════════════ 6 — méthode : d'abord supprimer ou réduire ═════════════ */
const SMethode: React.FC = () => {
  const ts = useS();
  const lx = 540 + Math.cos((ts - 76.56) * 2.6) * 70, ly = 560 + Math.sin((ts - 76.56) * 2.6) * 40;
  const step = (at: number, y: number, c: string, num: string, l: string, sub: string, ok: number | null) => <Slide at={at} x={70} y={y} dx={140}><div style={{width: 940, height: 150, borderRadius: 26, background: '#fff', boxShadow: SHADOW, borderLeft: `12px solid ${c}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxSizing: 'border-box'}}>
    <div style={{width: 76, height: 76, borderRadius: 38, background: c, color: '#fff', fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>
    <div style={{flex: 1}}><div style={{fontWeight: 900, fontSize: 42, color: INK, lineHeight: 1.05}}>{l}</div><div style={{fontStyle: 'italic', fontSize: 28, color: '#4A5568', marginTop: 2}}>{sub}</div></div>
    <div style={{position: 'relative', width: 70, height: 70}}>{ok !== null && <Check at={ok} x={35} y={35} r={32} c={c} />}</div>
  </div></Slide>;
  return <Sc a={75.85} b={80.0}>
    <Title at={75.95} y={262} kicker="LA MÉTHODE" kc={GR} text="D'abord : supprimer ou réduire" hl={{supprimer: LT[0], réduire: LT[1]}} fs={54} />
    <Pop at={76.1} x={420} y={440}><Obj n="danger" size={240} /></Pop>
    {ts >= 76.56 && <div style={{position: 'absolute', left: lx - 120, top: ly - 110, opacity: prog(ts, 76.56, 76.8) * (1 - prog(ts, 79.5, 79.8))}}><Obj n="loupe" size={260} /></div>}
    <Pop at={76.7} x={680} y={480}><Tag c={NV} fs={28}>rechercher</Tag></Pop>
    {step(77.62, 800, LC[0], '1', 'Supprimer le danger', 'élimination, substitution', 78.1)}
    {step(78.7, 975, LC[2], '2', 'Réduire le danger', 'protection collective, organisation', 79.15)}
    {step(79.0, 1150, RED, '3', 'EPI en complément', 'pour le risque qui subsiste', null)}
  </Sc>;
};

/* ═════════════ 7 — terrain : à la source du danger ═════════════ */
const STerrain: React.FC = () => {
  const ts = useS();
  return <Sc a={80.1} b={OUTRO_AT - 1.1}>
    <Title at={80.5} y={262} kicker="SUR LE TERRAIN" kc={GR} text="La meilleure prévention commence à la source" hl={{source: GR}} fs={50} />
    <PhotoCard n="photo-captage" at={80.6} x={60} y={490} w={560} h={600} c={GR}><div style={{position: 'absolute', left: 24, top: 24}}><Tag c={GR} fs={24}>CAPTAGE À LA SOURCE</Tag></div></PhotoCard>
    <Pyr2D x={850} y={545} w={420} h={540} at={80.6} mode="filled" glow={82.2} fs={24} dim={0.55 * prog(ts, 82.2, 82.6)} />
    {ts > 82.2 && <div style={{position: 'absolute', left: 650, top: 470, opacity: prog(ts, 82.2, 82.5), transform: `scale(${Math.min(1.08, sp(ts, 82.2))})`}}><Tag c={LC[0]} fs={26}>LE PLUS EFFICACE</Tag></div>}
    <Slide at={82.6} x={0} y={1150} center dy={24} dx={0}><Pill bg={GR} fs={40}>Supprimer ou réduire le danger, d'abord</Pill></Slide>
  </Sc>;
};

/* ═════════════ en-tête du modèle : logo, chapitre, panneau PDCA ═════════════ */
const IR = {a1: 7.9, a2: 14.75, a3: 22.0, a4: 69.55, a5: 80.1};
const CHAP: [number, string, string][] = [[0, '', 'ACCROCHE · LES EPI, LA MEILLEURE SOLUTION ?'], [o(IR.a1), '01', 'EXPLICATION · PAS LA MÊME EFFICACITÉ'], [o(IR.a2), '02', 'EXIGENCES · UN MODÈLE RECONNU'],
  [o(IR.a3), '03', 'SCHÉMA · LES CINQ NIVEAUX'], ...LV.map((l, i) => [o(P3.lv[i] - 0.3), '03', `SCHÉMA · ${i + 1} · ${l.name}`] as [number, string, string]), [o(61.7), '03', 'SCHÉMA · RETENEZ CECI'],
  [o(IR.a4), '04', "AUDIT · L'ERREUR À ÉVITER"], [o(75.8), '04', "MÉTHODE · D'ABORD SUPPRIMER OU RÉDUIRE"], [o(IR.a5), '05', 'TERRAIN · À LA SOURCE DU DANGER']];
/** PDCA : planifier (le constat, le modèle), faire (les cinq niveaux), vérifier (l'audit), agir (la méthode) */
const AT_PDCA: [number, number][] = [[0, 0], [o(IR.a3), 1], [o(IR.a4), 2], [o(75.8), 3]];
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
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none', fontFamily: SERIF}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 4, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)', whiteSpace: 'nowrap'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    {po > 0 && <div style={{position: 'absolute', left: 54, top: 56, opacity: po, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.263)', transformOrigin: '0 0', background: '#fff', borderRadius: 20, padding: '7px 16px 7px 8px', boxShadow: '0 6px 19px rgba(20,33,61,0.12)'}}>
      <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
        {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const pp = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = pp(a0), [x1, y1] = pp(a1); const m = pp(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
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

/* ═════════════ décor du modèle : halos, métro, bandeaux, iris, effets ═════════════ */
const PART_C: [number, string][] = [[0, RED], [8.2, NV], [15.0, GR], [22.0, NV], ...P3.lv.map((a, i) => [a, LC[i]] as [number, string]), [61.94, GR], [69.59, RED], [75.92, GR], [80.26, GR]];
const PartGlow: React.FC = () => {
  const ts = useS(), t = useT();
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
const STATIONS: Station[] = [
  {n: '•', s: 'Accroche', at: 2.8}, {n: '1', s: 'Efficacité', at: o(8.2)}, {n: '2', s: 'Le modèle', at: o(15.0)},
  ...LV.map((l, i) => ({n: `${i + 1}`, s: ['Élimination', 'Substitution', 'Collective', 'Administratives', 'EPI'][i], at: o(P3.lv[i])})),
  {n: '!', s: 'Retenir', at: o(61.94)}, {n: '★', s: 'Bon réflexe', at: o(69.59)},
];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(IR.a2) - 0.8, [['Code du travail', 'Art. L4121-2, 8°', 'Protection collective prioritaire sur la protection individuelle'], ['Code du travail', 'Art. R4323-91', 'EPI appropriés aux risques à prévenir']], 'Évaluation des risques avant le choix des EPI'],
  [o(IR.a2) + 1.2, o(P3.lv[0]) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques pour la SST'], ['Code du travail', 'Art. L4121-2', 'Principes généraux de prévention']], "Document unique d'évaluation des risques"],
  [o(P3.lv[0]) + 1.2, o(P3.lv[2]) - 0.8, [['Code du travail', 'Art. L4121-2, 1° et 3°', 'Éviter les risques ; combattre les risques à la source'], ['Code du travail', 'Art. L4121-2, 6°', "Remplacer ce qui est dangereux par ce qui l'est moins"]], "Études d'élimination et de substitution"],
  [o(P3.lv[2]) + 1.2, o(P3.lv[4]) - 0.8, [['Code du travail', 'Art. L4121-2, 8°', 'Protection collective prioritaire'], ['Code du travail', 'Art. L4121-2, 9°', 'Donner les instructions appropriées aux travailleurs']], 'Procédures et attestations de formation'],
  [o(P3.lv[4]) + 1.2, o(69.59) - 0.8, [['Code du travail', 'Art. R4323-91', 'EPI appropriés aux risques à prévenir'], ['ISO 45001', 'ISO 45001:2018, § 8.1.2 e)', 'EPI adéquats, en dernier niveau de la hiérarchie']], 'Fiches de remise des EPI'],
  [o(69.59) + 1.2, OUTRO_AT - 0.2, [['ISO 45001', 'ISO 45001:2018, § 9.2', 'Audit interne'], ['Code du travail', 'Art. L4121-1', "Obligation de sécurité de l'employeur"]], "Plan d'actions de prévention hiérarchisé"],
];
const IRIS: [number, string, string, string, number][] = [[o(IR.a1), '01', "Pas la même efficacité", '', 0], [o(IR.a2), '02', 'Un modèle reconnu', '', 1], [o(IR.a3), '03', 'Les cinq niveaux', '', 2],
  [o(IR.a4), '04', 'Le bon réflexe', '', 3]];
const LEAK = [IR.a1, IR.a2, IR.a3, ...P3.lv, 61.94, IR.a4, 75.85, IR.a5];
const NEON: [number, string][] = [[8.9, NV], [15.9, GR], [23.0, NV], ...P3.lv.map((a, i) => [a + 0.2, LC[i]] as [number, string]), [62.2, GR], [70.6, RED], [76.0, GR], [81.2, GR]];
const SLAM: [number, string, string][] = [[13.72, 'EFFICACITÉ', NV], [19.94, 'HIÉRARCHIE', GR], [64.64, 'EN HAUT', GR]];
const SCENE_A = [0, 8.2, 15.0, 69.59, 75.85, 80.1];
const IMPACT = [4.58, 74.9];

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>SANTÉ ET SÉCURITÉ AU TRAVAIL</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 415, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 88, lineHeight: 1.02, color: NV}}>La hiérarchie des<br />mesures de prévention</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: RED, color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 40, padding: '12px 36px', borderRadius: 40, boxShadow: `0 12px 28px ${RED}55`}}>Les EPI, pas la meilleure solution</div></div>
  <svg width={1080} height={700} viewBox="0 0 1080 700" style={{position: 'absolute', left: 0, top: 770}}>
    {LV.map((lv, i) => { const gap = 14, bh = 112, w = 900, wb = 270; const wAt = (k: number) => w + (wb - w) * k / 5; const y0 = 20 + i * (bh + gap), y1 = y0 + bh; const t0 = wAt(i) / 2, t1 = wAt(i + 1) / 2; const nm = ['1. Élimination', '2. Substitution', '3. Protection collective', '4. Mesures administratives', '5. EPI'][i]; const f = Math.min(50, (2 * t1 - 50) / (nm.length * 0.52)); return <g key={i}>
      <polygon points={`${540 - t0},${y0} ${540 + t0},${y0} ${540 + t1},${y1} ${540 - t1},${y1}`} fill={lv.c} stroke="#fff" strokeWidth={5} />
      <polygon points={`${540 - t0},${y0} ${540 + t0},${y0} ${540 + t0 - 4},${y0 + 18} ${540 - t0 + 4},${y0 + 18}`} fill="#fff" opacity={0.2} />
      <text x={540} y={(y0 + y1) / 2 + f * 0.36} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={f} fill={lv.fg}>{nm}</text>
    </g>; })}
  </svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: '#7E8796'}}>5 niveaux · <span style={{color: GOLD}}>des exemples concrets</span></div>
</CoverWipe>;

/* ═════════════ fin : « Formez vos équipes avec UNIVERSNORMES » ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 0.45, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80, fontFamily: SERIF}}>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, opacity: cl(prog(t, a + 0.45, a + 0.7)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', fontWeight: 700, fontSize: 50, color: NV, opacity: prog(t, a + 1.0, a + 1.4)}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center', gap: 34}}>{sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 32, color: '#4A5568', opacity: prog(t, a + 1.4 + i * 0.15, a + 1.7 + i * 0.15)}}>{l}</div>)}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center'}}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '16px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.1))})`, opacity: cl(prog(t, a + 2.1, a + 2.3))}}>WhatsApp · UNIVERSNORMES</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1445, textAlign: 'center', fontStyle: 'italic', fontSize: 36, color: '#8A93A3', opacity: prog(t, a + 2.6, a + 3.0)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;
const CUES: {at: number; s: string; v: number; dur?: number}[] = [
  ...PPE.map(([, , a]) => ({at: a, s: 'sfx/pop', v: 0.25})), {at: 3.42, s: 'notification', v: 0.25}, {at: 4.58, s: 'tampon', v: 0.45}, {at: 5.9, s: 'sfx/pop', v: 0.22}, {at: 6.7, s: 'sfx/pop', v: 0.22},
  {at: 8.6, s: 'gyro-tinte', v: 0.25}, ...[0, 1, 2, 3, 4].map((i) => ({at: 10.95 + i * 0.22, s: 'sfx/click', v: 0.2})), {at: 13.02, s: 'riser', v: 0.22, dur: 1.4},
  {at: 15.05, s: 'sfx/pop', v: 0.25}, {at: 18.3, s: 'sfx/pop', v: 0.25}, ...[0, 1, 2].map((i) => ({at: 18.85 + i * 0.3, s: 'validation', v: 0.18})), {at: 20.1, s: 'stylo', v: 0.3, dur: 1.6},
  {at: 22.46, s: 'soft-whoosh', v: 0.25, dur: 1}, ...P3.lv.flatMap((a, i) => [{at: a + 0.5, s: 'sfx/thud', v: 0.4}, {at: a + 0.5, s: 'bass-hit', v: 0.15}, {at: P3.def[i], s: 'page', v: 0.22}]),
  {at: 27.6, s: 'validation', v: 0.25}, {at: 33.82, s: 'validation', v: 0.25}, ...[40.94, 42.56, 43.92, 48.82, 50.36, 51.34, 56.82, 57.26, 57.98, 58.54, 59.98].map((a) => ({at: a, s: 'sfx/pop', v: 0.22})),
  {at: 62.0, s: 'riser', v: 0.22, dur: 1.2}, {at: 64.64, s: 'soft-whoosh', v: 0.25, dur: 1}, {at: 66.3, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 67.9, s: 'gyro-carillon', v: 0.25},
  {at: 70.52, s: 'sfx/pop', v: 0.22}, {at: 70.9, s: 'page', v: 0.22}, {at: 72.62, s: 'sfx/click', v: 0.22}, {at: 74.14, s: 'sfx/click', v: 0.22}, {at: 74.64, s: 'sfx/thud', v: 0.25}, {at: 74.9, s: 'tampon', v: 0.45},
  {at: 76.56, s: 'soft-whoosh', v: 0.2, dur: 1}, {at: 78.1, s: 'validation', v: 0.25}, {at: 79.15, s: 'validation', v: 0.25}, {at: 79.34, s: 'sfx/click', v: 0.2},
  {at: 80.6, s: 'sfx/swish', v: 0.22}, {at: 82.2, s: 'gyro-carillon', v: 0.25}, {at: 82.6, s: 'sfx/pop', v: 0.22},
  ...LEAK.map((a) => ({at: a, s: 'soft-whoosh', v: 0.15, dur: 1})), ...SLAM.map(([a]) => ({at: a, s: 'deep-hit', v: 0.3})),
];
const OLD_CUES = [...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})), {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3}];

export const HierarchieMesuresPrevention: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.94}>
      <SHook /><SEfficacite /><SModele />
      <SAudit /><SMethode /><STerrain />
    </Cam>
    <S3D />
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(4.5), o(7.5)], [o(74.6), o(75.7)]]} /><Glitch at={[o(4.58)]} />
    <Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} lite /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-hierarchie-mesures-prevention.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: c.v * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
