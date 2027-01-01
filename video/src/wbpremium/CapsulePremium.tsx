import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {sansFont, s} from '../theme';
import {Dessin} from '../tableaublanc/TableauBlanc';
import {DonneesCapsule, TempsCapsule} from '../tableaublanc/CapsuleVoix';
import {C, CouverturePremium, Ecrit, Effaceur, FileMain, MainUnique, MAIN_LEVEE, Signature, Texture, Trace, Zoom, planifier} from './Premium';

/**
 * Capsule « whiteboard premium » sur voix d'origine (éventuellement ralentie) à partir des mêmes données que les
 * capsules tableau blanc (titre, lignes, illustration NN par temps). Une seule main : titre au feutre, soulignement,
 * lignes manuscrites, illustration tracée puis colorisée ; gomme entre deux temps ; conclusion institutionnelle.
 * La vitesse d'écriture et la durée du tracé s'adaptent à la durée de chaque temps (rien ne déborde).
 */
export type OptionsPremium = {
  voix: string; // fichier ralenti
  r: number; // 1 / vitesse de la voix (ex. 1 / 0,88)
  couv: number; // durée de la couverture (s)
  couverture: {lignes: React.ReactNode; sous?: string};
  /** schémas dessinés à la main (à la place d'une illustration) : temps.schema = clé */
  schemas?: Record<string, Schema>;
  /** false : pas de musique de fond (conclusion comprise) */
  musique?: boolean;
  /** palette du texte (défaut : marine / orange / graphite) */
  couleurs?: {titre: string; accent: string; texte: string; souligne: string; rubrique?: string};
  /** true : les illustrations restent au trait noir (pas de colorisation) */
  traitSeul?: boolean;
};
/** Un schéma met ses tracés et textes dans la file de la main (temps disponible : budget, à partir de y) et renvoie son rendu. */
export type Schema = (q: FileMain, y: number, budget: number) => React.ReactNode;
export type TempsPremiumData = TempsCapsule & {schema?: string};

const PAUSES = 0.3;
const COLOR = 0.75;
const vague = (x0: number, x1: number, y: number) =>
  'M' + Array.from({length: 41}, (_, i) => `${(x0 + ((x1 - x0) * i) / 40).toFixed(1)},${(y + Math.sin((i / 40) * 7.5) * 5 + (i / 40) * 6).toFixed(1)}`).join(' L');

const TempsPremium: React.FC<{t: TempsPremiumData; i: number; n: number; d: DonneesCapsule; o: OptionsPremium; dur: number; dernier: boolean}> = ({t, i, n, d, o, dur, dernier}) => {
  const tNow = useT();
  const A = dur - 0.8; // le texte et le dessin finissent ~0,45 s avant la gomme (lisibles un instant)
  const debut = i === 0 ? Math.max(0.1, o.couv + 0.05 - t.at * o.r) : 0.1; // ne pas écrire sous la couverture
  const nn = t.image ?? String(i + 1).padStart(2, '0');
  const ch = d.chemins[nn];
  const chemin = nn.includes('/') ? nn : `${d.dossier}/${nn}`; // image d'un autre dossier : « dossier/NN »
  // essai à vitesse normale pour connaître les durées de base
  const pT0 = planifier([t.titre], 80, 300, {cx: 540}, 16, 'marker');
  const tl = Math.min(54, 54);
  const pL0 = t.lignes.length ? planifier(t.lignes, tl, 0, {cx: 540}, 15, 'main') : null;
  const texte0 = pT0.duree + (pL0?.duree ?? 0);
  const fixe = debut + 0.3 + PAUSES;
  let f = 1;
  const sch = t.schema ? o.schemas?.[t.schema] : undefined;
  let avecImage = !!ch || !!sch;
  const reste0 = A - fixe - texte0;
  if (avecImage && reste0 < 0.8 + COLOR) f = texte0 / Math.max(0.01, A - fixe - 0.8 - COLOR);
  let fondu = false; // temps trop court pour tracer : l'illustration apparaît en fondu pendant l'écriture
  if (f > 2.6) {
    avecImage = false;
    fondu = !!ch && !sch;
    f = Math.max(1, texte0 / Math.max(0.01, A - fixe));
  }
  const q = new FileMain(dur, `temps ${i + 1}`, 1);
  const ti = q.e(debut, [t.titre], 80, 300, {cx: 540}, 16 * f, 'marker');
  const wT = ti.plan.lettres.reduce((m, le) => Math.max(m, le.x + le.w), 0);
  const xT = ti.plan.lettres[0]?.x ?? 100;
  const ySoul = 300 + ti.plan.lh * 0.98;
  const so = vague(xT - 10, wT + 10, ySoul);
  const aSo = q.t(0, 0.3, so);
  const yL = ySoul + 50;
  const li = t.lignes.length ? q.e(0, t.lignes, tl, yL, {cx: 540}, 15 * f, 'main') : null;
  const yImg = yL + (li ? li.plan.nbLignes * li.plan.lh : 0) + 50;
  let dess: {a: number; couleurA: number} | null = null;
  let geo = {x: 0, y: 0, w: 0};
  const rendSchema = sch ? sch(q, yImg, Math.max(0.3, A - (q.fin + 0.06))) : null;
  if (avecImage && ch && !sch) {
    const maxH = 1700 - yImg;
    const w = Math.min(880, (maxH * ch.w) / ch.h);
    if (w > 300) {
      const duree = Math.max(0.6, Math.min(2.8, A - (q.fin + 0.06) - COLOR));
      geo = {x: 540 - w / 2, y: yImg + Math.max(0, (maxH - (w * ch.h) / ch.w) / 2) * 0.4, w};
      dess = q.dessin(0, duree, ch, geo.x, geo.y, geo.w);
      dess = {...dess, couleurA: dess.couleurA};
      (geo as {duree?: number}).duree = duree;
    }
  }
  const dureeD = (geo as {duree?: number}).duree ?? 0;
  let geoF: {x: number; y: number; w: number; h: number} | null = null;
  if (fondu && ch) {
    const maxH = 1700 - yImg;
    const w = Math.min(820, (maxH * ch.w) / ch.h);
    const h = (w * ch.h) / ch.w;
    geoF = {x: 540 - w / 2, y: yImg + Math.max(0, (maxH - h) / 2) * 0.4, w, h};
  }
  const aF = li ? li.a : ti.a + 0.3;
  return (
    <AbsoluteFill>
      <Zoom duree={dur}>
        <div style={{position: 'absolute', left: 60, top: 205, fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 36, color: o.couleurs?.rubrique ?? C.vert}}>{d.rubrique}</div>
        <div style={{position: 'absolute', right: 60, top: 205, fontFamily: MAIN_LEVEE, fontWeight: 700, fontSize: 36, color: '#9A9A96'}}>
          {String(i + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}
        </div>
        <Ecrit w={ti} c={o.couleurs?.titre ?? C.navy} accent={o.couleurs?.accent ?? C.orange} />
        <Trace d={so} at={aSo} duree={0.3} c={o.couleurs?.souligne ?? C.orange} ep={8} />
        {li && <Ecrit w={li} c={o.couleurs?.texte ?? C.graphite} accent={o.couleurs?.accent ?? C.orange} />}
        {dess && ch && <Dessin id={`${d.dossier}-p${i}`} trait={`${chemin}-trait.png`} couleur={`${chemin}-couleur.png`} chemin={ch} at={dess.a} duree={dureeD} couleurA={o.traitSeul ? 1e6 : dess.couleurA} x={geo.x} y={geo.y} largeur={geo.w} sansMain />}
        {rendSchema}
        {geoF && (
          <Img src={staticFile(`${chemin}-${o.traitSeul ? 'trait' : 'couleur'}.png`)} style={{position: 'absolute', left: geoF.x, top: geoF.y, width: geoF.w, height: geoF.h, opacity: interpolate(tNow, [aF, aF + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `scale(${interpolate(tNow, [aF, aF + 0.5], [0.94, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`}} />
        )}
        <MainUnique q={q} />
      </Zoom>
      {!dernier && <Effaceur at={dur - 0.34} />}
    </AbsoluteFill>
  );
};

const Conclusion: React.FC = () => {
  const t = useT();
  const p = prog(t, 0.1, 0.8, easeInOut);
  const q = new FileMain(10, 'fin', 1);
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

export const DUREE_CONCLUSION = 4.8;
export const framesPremium = (d: DonneesCapsule, o: OptionsPremium) => s(d.finAt * o.r + DUREE_CONCLUSION);

export const CapsulePremium: React.FC<{d: DonneesCapsule; o: OptionsPremium}> = ({d, o}) => {
  const v = (x: number) => x * o.r;
  const FIN = v(d.finAt);
  const END = FIN + DUREE_CONCLUSION;
  const sfx: Sfx[] = [
    {at: o.couv - 0.34, s: 'soft-whoosh', v: 0.16},
    ...d.temps.slice(0, -1).map((t) => ({at: v(t.fin) - 0.34, s: 'soft-whoosh', v: 0.16})),
    ...d.temps.map((t) => ({at: v(t.at) + 0.15, s: 'stylo', v: 0.11})),
  ];
  return (
    <AbsoluteFill style={{background: C.blanc}}>
      <Sequence durationInFrames={s(FIN)} layout="none">
        <Signature />
        {d.temps.map((t, i) => (
          <Sequence key={i} from={s(v(t.at))} durationInFrames={s(v(t.fin)) - s(v(t.at))} layout="none">
            <TempsPremium t={t} i={i} n={d.temps.length} d={d} o={o} dur={(s(v(t.fin)) - s(v(t.at))) / 30} dernier={i === d.temps.length - 1} />
          </Sequence>
        ))}
      </Sequence>
      <Sequence durationInFrames={s(o.couv)} layout="none">
        <CouverturePremium duree={o.couv} lignes={o.couverture.lignes} sous={o.couverture.sous} />
      </Sequence>
      <Sequence from={s(FIN)} layout="none">
        <Conclusion />
      </Sequence>
      <Audio src={staticFile(o.voix)} />
      {o.musique !== false && <Audio src={staticFile('musique-promo.m4a')} loop volume={(f) => interpolate(f, [0, s(FIN), s(FIN + 1), s(END - 1), s(END)], [0.04, 0.04, 0.14, 0.14, 0], {extrapolateRight: 'clamp'})} />}
      <SoundDesign cues={sfx} />
      <Texture />
    </AbsoluteFill>
  );
};
