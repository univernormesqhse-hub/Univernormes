/**
 * Promo « Formation Management QHSE », version « pro » : mêmes animations, mêmes textes et même voix que
 * PromoFormationQhse ; seules changent les photos (deux photos professionnelles fournies), la police (Cambria,
 * repli Caladea) et le décor (fond studio blanc, bordure barrière jaune et noire, pictogrammes flottants).
 *
 * Origine : promo « Formation Management QHSE » — motion « parcours iPhone » (skill promo-parcours-iphone) calé mot à mot
 * sur la voix d'origine de la vidéo fournie (musique de fond retirée par séparation de sources).
 * Session : janvier 2027 (sans jour précis). Ni prix, ni numéro de téléphone. Fin : logos TikTok et Facebook animés.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useVideoConfig} from 'remotion';
import {
  BlurExit, BoardingPass, BookingScreen, C, Checklist, ConfirmScreen, DestinationSlide, FONT, LetterRise, LockScreen, LogoEnd, LoopFade, Overline,
  PeachBg, PhonePose, PhotoScatter, RedCurtain, RedPillWord, StampSlam, ZoomToPhone, enterPose, exitPose, lerp, pop, ramp, shake, useT, cl, easeInOut,
} from '../promoParcoursIphone/kit';
import {DynamicIsland, ProgressRing, SlotDigit, SplitCompare, SwipeDeck, TrioFlow} from '../promoParcoursIphone/kit2';
import {CAPS} from './captions';
import {loadFont} from '@remotion/fonts';
import {WhiteStudioBg} from '../cinemaKit/WhiteBg';
import {Award, ClipboardCheck, GraduationCap, HardHat, Leaf, ShieldCheck, Target, Users} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';

/* police habituelle des capsules : Cambria, repli Caladea embarqué */
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Regular.ttf'), weight: '400'}).catch(() => undefined);
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Bold.ttf'), weight: '700'}).catch(() => undefined);
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Italic.ttf'), weight: '400', style: 'italic'}).catch(() => undefined);
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-BoldItalic.ttf'), weight: '700', style: 'italic'}).catch(() => undefined);
const CAMBRIA_CSS = ".cambria, .cambria * { font-family: Cambria, 'Caladea', Georgia, serif !important; }";

/* décor habituel : bordure barrière jaune et noire sur les quatre bords */
const HazardFrame: React.FC = () => {
  const B = 26, stripes = 'repeating-linear-gradient(45deg, #F6C744 0px, #F6C744 26px, #141414 26px, #141414 52px)';
  const side = (x: number, y: number, w: number, h: number) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 40%, rgba(0,0,0,0.12)), ${stripes}`, backgroundSize: '1080px 1920px', backgroundPosition: `${-x}px ${-y}px`}} />;
  return <AbsoluteFill style={{pointerEvents: 'none', zIndex: 120}}>
    {side(0, 0, 1080, B)}{side(0, 1920 - B, 1080, B)}{side(0, B, B, 1920 - 2 * B)}{side(1080 - B, B, B, 1920 - 2 * B)}
    <div style={{position: 'absolute', left: B, top: B, width: 1080 - 2 * B, height: 1920 - 2 * B, boxSizing: 'border-box', border: '3px solid #141414', boxShadow: 'inset 0 0 18px rgba(0,0,0,0.25)'}} />
  </AbsoluteFill>;
};
/* pictogrammes QHSE qui flottent en filigrane derrière les animations */
const FLOAT: LucideIcon[] = [ShieldCheck, HardHat, GraduationCap, ClipboardCheck, Leaf, Award, Target, Users];
const Floaters: React.FC = () => {
  const t = useT();
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{FLOAT.map((I, i) => { const sx = 90 + ((i * 271) % 880), sy = 300 + ((i * 397) % 1300); const dx = Math.sin(t * 0.35 + i * 1.7) * 40, dy = (t * (14 + i * 3)) % 140 - 70;
    return <div key={i} style={{position: 'absolute', left: sx + dx, top: sy - dy, opacity: 0.12, transform: `rotate(${Math.sin(t * 0.5 + i) * 18}deg)`}}><I size={70 + (i % 3) * 18} color="#0B2E6B" strokeWidth={2} /></div>; })}</AbsoluteFill>;
};

export const PROMO_FORMATION_PRO_FRAMES = Math.round(78.3 * 30);
const LOGO = 'promo/logo.png';
const P = {form: 'promo/management-qhse-presentation.jpg', reunion: 'promo/management-qhse-reunion.jpg', part: 'promo/management-qhse-presentation.jpg', consig: 'promo/management-qhse-reunion.jpg', usine: 'promo/management-qhse-presentation.jpg', mine: 'promo/management-qhse-reunion.jpg', raff: 'promo/management-qhse-presentation.jpg'};
const NOTIFS = [
  {at: 0.24, app: 'UNIVERSNORMES', title: 'Formation Management QHSE', icon: LOGO},
  {at: 0.68, app: 'UNIVERSNORMES', title: 'Prochaine cohorte : janvier 2027', icon: LOGO},
  {at: 1.24, app: 'UNIVERSNORMES', title: 'Inscriptions ouvertes', icon: LOGO},
];
const Lock: React.FC<{scale?: number}> = ({scale = 1}) => <LockScreen src={P.form} date="janvier 2027" time="12:35" notifs={NOTIFS} scale={scale} />;
const Title: React.FC<{text: string; at: number; out: number; y?: number; size?: number; over?: string; dot?: boolean}> = ({text, at, out, y = 200, size = 120, over, dot = true}) => {
  const t = useT();
  if (t < at - 0.05 || t > out + 0.5) return null;
  return <div style={{position: 'absolute', inset: 0, zIndex: 25}}><BlurExit at={out}>
    {over && <Overline text={over} at={at} y={y - 50} />}
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center'}}><LetterRise text={text} at={at + 0.05} size={size} dot={dot} stagger={0.04} /></div>
  </BlurExit></div>;
};

/* sous-titres mot à mot : le mot prononcé passe en rouge */
const Captions: React.FC = () => {
  const t = useT();
  const g = CAPS.find((c) => t >= c.a - 0.05 && t <= c.b + 0.15);
  if (!g) return null;
  const k = ramp(t, g.a - 0.05, g.a + 0.12);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 1700, display: 'flex', justifyContent: 'center', zIndex: 60}}>
    <div style={{background: '#fff', borderRadius: 28, padding: '14px 30px', boxShadow: '0 12px 30px rgba(90,40,30,0.18)', fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.ink, transform: `scale(${0.9 + 0.1 * k})`, opacity: k, whiteSpace: 'nowrap'}}>
      {g.w.map(([wa, w], i) => <span key={i} style={{color: t >= wa && (i === g.w.length - 1 || t < g.w[i + 1][0]) ? C.red : C.ink}}>{i ? ' ' : ''}{w}</span>)}
    </div>
  </div>;
};

/* trois pastilles ISO qui tombent et se cochent */
const IsoBadges: React.FC<{ats: number[]; y: number}> = ({ats, y}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34}}>
    {['9001', '14001', '45001'].map((n, i) => { const q = pop(t, ats[i], fps, 9, 200);
      return <div key={i} style={{width: 270, height: 200, borderRadius: 36, background: i === 2 ? C.red : '#fff', boxShadow: '0 18px 36px rgba(90,40,30,0.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${q}) translateY(${(1 - Math.min(1, q)) * -200}px) rotate(${i === 1 ? 0 : i ? 3 : -3}deg)`, fontFamily: FONT, color: i === 2 ? '#fff' : C.ink}}>
        <div style={{fontSize: 30, fontWeight: 700, letterSpacing: 6, color: i === 2 ? '#fff' : C.red}}>ISO</div><div style={{fontSize: 70, fontWeight: 900, lineHeight: 1}}>{n}</div>
      </div>; })}
  </div>;
};
/* liste des modules : chaque ligne glisse de la droite, numéro rouge, coche qui se dessine */
const ModuleList: React.FC<{y: number; rows: [number, string, string][]}> = ({y, rows}) => {
  const t = useT(); const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', top: y, left: 90, right: 90}}>
    {rows.map(([ra, l, ic], i) => { const k = ramp(t, ra, ra + 0.35), ck = ramp(t, ra + 0.3, ra + 0.6);
      return <div key={i} style={{height: 128, marginBottom: 22, borderRadius: 30, background: '#fff', boxShadow: '0 12px 26px rgba(90,40,30,0.12)', display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', opacity: k, transform: `translateX(${(1 - k) * 600}px)`, fontFamily: FONT}}>
        <div style={{width: 74, height: 74, borderRadius: 37, background: C.red, color: '#fff', fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(t, ra, fps)})`}}>{i + 4}</div>
        <span style={{fontSize: 44}}>{ic}</span>
        <div style={{flex: 1, fontWeight: 800, fontSize: 42, color: C.ink}}>{l}</div>
        <svg width={56} height={56} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={ck > 0 ? '#2BB673' : '#EEE'} /><path d="M6.5 12.5 L10.5 16 L17.5 8.5" fill="none" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>
      </div>; })}
  </div>;
};
/* fiche « infos pratiques » : lignes qui pop, pilule « inscriptions ouvertes » */
const InfoCard: React.FC<{at: number; rows: [string, string, string][]; pill: string}> = ({at, rows, pill}) => {
  const t = useT(); const {fps} = useVideoConfig();
  const k = pop(t, at, fps, 11, 180);
  return <div style={{position: 'absolute', left: 110, top: 470, width: 860, borderRadius: 44, background: '#fff', boxShadow: '0 30px 60px rgba(90,40,30,0.18)', padding: '40px 44px', transform: `scale(${k})`, fontFamily: FONT}}>
    <div style={{display: 'inline-block', background: C.red, color: '#fff', borderRadius: 999, padding: '8px 24px', fontWeight: 800, fontSize: 26, letterSpacing: 3}}>FORMATION · MANAGEMENT QHSE</div>
    {rows.map(([ic, l, v], i) => { const q = ramp(t, at + 0.35 + i * 0.3, at + 0.65 + i * 0.3);
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 34, opacity: q, transform: `translateY(${(1 - q) * 24}px)`}}>
        <div style={{width: 96, height: 96, borderRadius: 26, background: '#FBE0D4', fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ic}</div>
        <div><div style={{fontSize: 24, letterSpacing: 5, color: C.grey, fontWeight: 700}}>{l}</div><div style={{fontSize: 52, fontWeight: 900, color: C.ink}}>{v}</div></div>
      </div>; })}
    <div style={{marginTop: 40, display: 'flex', justifyContent: 'center'}}><span style={{background: C.red, color: '#fff', borderRadius: 999, padding: '16px 40px', fontWeight: 900, fontSize: 40, transform: `scale(${pop(t, at + 1.4, fps)})`, display: 'inline-block'}}>{pill}</span></div>
  </div>;
};

/* logos des réseaux, dessinés en vectoriel */
const TikTokLogo: React.FC<{s: number; glitch: number}> = ({s, glitch}) => {
  const note = 'M52 18 h13 c1.5 9 8 16 17 17 v13 c-6.5 0 -12.5 -2 -17 -5.5 V64 c0 11 -9 20 -20 20 s-20 -9 -20 -20 s9 -20 20 -20 c1.4 0 2.7 0.1 4 0.4 v13.5 c-1.2 -0.5 -2.6 -0.8 -4 -0.8 c-3.6 0 -6.5 2.9 -6.5 6.5 s2.9 6.5 6.5 6.5 s6.5 -2.9 6.5 -6.5 Z';
  const d = 2.6 + glitch * 6;
  return <svg width={s} height={s} viewBox="0 0 100 100"><rect width={100} height={100} rx={24} fill="#010101" />
    <path d={note} fill="#25F4EE" transform={`translate(${-d} ${-d * 0.6})`} /><path d={note} fill="#FE2C55" transform={`translate(${d} ${d * 0.6})`} /><path d={note} fill="#fff" /></svg>;
};
const FacebookLogo: React.FC<{s: number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100"><rect width={100} height={100} rx={24} fill="#1877F2" />
  <path d="M58 100 V58 h12 l2 -14 H58 v-8 c0 -4.5 2 -7.5 8 -7.5 h7 V16 c-3 -0.5 -7.5 -1 -12 -1 c-11.5 0 -19 7 -19 19.5 V44 H30 v14 h12 v42 Z" fill="#fff" /></svg>;
const SocialEnd: React.FC<{at: number}> = ({at}) => {
  const t = useT(); const {fps} = useVideoConfig();
  if (t < at) return null;
  const lk = ramp(t, at, at + 0.35);
  const icon = (i: number, node: React.ReactNode, label: string, accent: string) => {
    const a = at + 0.25 + i * 0.3, q = pop(t, a, fps, 9, 160), flip = ramp(t, a, a + 0.7, easeInOut) * 360, bob = Math.sin(t * 2.4 + i * 1.7) * 10;
    const ring = cl(((t - a - 0.7) % 1.4) / 1.4);
    return <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, transform: `translateY(${(1 - Math.min(1, q)) * 400 + bob}px)`, opacity: cl(q * 2)}}>
      <div style={{position: 'relative', width: 220, height: 220}}>
        {t > a + 0.7 && <div style={{position: 'absolute', left: 110 - 110 * (1 + ring * 0.5), top: 110 - 110 * (1 + ring * 0.5), width: 220 * (1 + ring * 0.5), height: 220 * (1 + ring * 0.5), borderRadius: 56 * (1 + ring * 0.5), border: `6px solid ${accent}`, opacity: 1 - ring}} />}
        <div style={{transform: `perspective(800px) rotateY(${flip}deg) scale(${Math.min(1.1, q)})`, filter: 'drop-shadow(0 18px 26px rgba(0,0,0,0.25))'}}>{node}</div>
      </div>
      <span style={{background: '#fff', borderRadius: 999, padding: '10px 30px', fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.ink, boxShadow: '0 8px 18px rgba(90,40,30,0.12)'}}>{label}</span>
    </div>;
  };
  const gl = t > at + 0.6 && (Math.floor(t * 8) % 7 === 0) ? 1 : 0;
  return <div style={{position: 'absolute', left: 0, right: 0, top: 1380, zIndex: 30}}>
    <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, letterSpacing: 10, color: C.red, opacity: lk, marginBottom: 26}}>SUIS-NOUS</div>
    <div style={{display: 'flex', justifyContent: 'center', gap: 110}}>
      {icon(0, <TikTokLogo s={220} glitch={gl} />, 'TikTok', '#FE2C55')}
      {icon(1, <FacebookLogo s={220} />, 'Facebook', '#1877F2')}
    </div>
  </div>;
};

const SFX: [number, string, number][] = [];
const add = (s: string, v: number, ...ats: number[]) => ats.forEach((a) => SFX.push([a, s, v]));
add('pop', 0.35, 0.24, 0.68, 1.24, 3.44, 10.92, 12.32, 13.68, 15.28, 17.28, 34.48, 34.88, 35.2, 65.04, 65.94, 66.84, 68.7, 75.0, 75.3);
add('whoosh', 0.45, 2.48, 3.0, 5.16, 8.5, 10.7, 20.8, 30.6, 34.2, 43.7, 50.4, 53.3, 59.3, 64.8, 68.2, 70.9);
add('swish', 0.45, 6.56, 36.08, 37.52, 39.0, 40.56, 42.24, 45.0, 46.0, 47.2, 48.5, 49.9, 55.32, 60.6);
add('click', 0.45, 29.16, 61.6);
add('thud', 0.7, 7.76, 19.28, 63.04);
add('ding', 0.3, 11.2, 12.6, 14.0, 15.6, 17.6, 18.9, 29.5, 52.1, 62.1);
add('rise', 0.35, 21.08, 31.2, 71.0);

export const PromoFormationQhsePro: React.FC = () => {
  const t = useT(); const {fps} = useVideoConfig();
  const ex1 = exitPose(t, 2.98, 0.4, 'up');
  const en2 = enterPose(t, 10.7, 0.5, 'bottom', [-8, 2]), ex2 = exitPose(t, 20.8, 0.4, 'down');
  const ex3 = exitPose(t, 30.55, 0.4, 'down'), sh = shake(t, 7.76, 12), sh2 = shake(t, 63.04, 10);
  return <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: FONT}}>
    <style>{CAMBRIA_CSS}</style>
    <WhiteStudioBg />
    <Floaters />

    {/* 0 → 3,4 s : « Tu travailles en QHSE ? » */}
    {t < 2.48 && <><Lock /><DynamicIsland at={0.9} out={2.3} icon={LOGO} label="Tu travailles en QHSE ?" value="Formation QHSE" /></>}
    {t >= 2.48 && t < 3.5 && <div style={{position: 'absolute', inset: 0, transform: `translate(${ex1.dx}px, ${ex1.dy}px) rotate(${ex1.rot}deg)`, filter: ex1.blur > 0.3 ? `blur(${ex1.blur}px)` : undefined}}>
      <ZoomToPhone at={2.48} dur={0.45} w={560} rot={[-3, 6]}><Lock scale={0.43} /></ZoomToPhone>
    </div>}
    {/* 3 → 5,2 s : « cette formation peut changer ta manière de travailler » */}
    {t >= 2.95 && t < 5.6 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={5.05}>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', lineHeight: 1.15}}>
        <div><LetterRise text="Cette formation" at={3.0} size={104} stagger={0.03} /></div>
        <div style={{margin: '10px 0'}}><RedPillWord text="change" at={3.4} size={112} /></div>
        <div><LetterRise text="ta pratique" at={3.75} size={104} stagger={0.035} dot /></div>
      </div>
    </BlurExit></div>}

    {/* 5,2 → 8,5 s : connaître les notions ne suffit pas */}
    {t >= 5.15 && t < 8.9 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh}px)`}}><BlurExit at={8.45}>
      <Overline text="EN QHSE" at={5.2} y={250} />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}><LetterRise text="Connaître" at={6.56} size={150} /></div>
      <PhotoScatter at={7.0} cards={[{src: P.reunion, x: 230, y: 1050, w: 260, rot: -8}, {src: P.part, x: 540, y: 1180, w: 300, rot: 4}, {src: P.consig, x: 850, y: 1050, w: 250, rot: 9}]} />
      <div style={{position: 'absolute', inset: 0, zIndex: 40}}><StampSlam at={7.76} text="NE SUFFIT PAS" x={540} y={640} size={96} /></div>
    </BlurExit></div>}

    {/* 8,6 → 10,8 s : appliquer sur le terrain */}
    <DestinationSlide src={P.mine} a={8.56} b={10.6} idx={0} n={1} over="IL FAUT SAVOIR" name="Appliquer" sub="sur le terrain" coords="UNIVERSNORMES · FORMATION" />

    {/* 10,7 → 21 s : les 5 compétences cochées une à une */}
    <Title text="Compétences" at={10.8} out={20.8} />
    {t >= 10.7 && t < 21.3 && <PhonePose x={540 + en2.dx} y={1060 + en2.dy + ex2.dy} w={560} rot={en2.rot + ex2.rot} blur={en2.blur + ex2.blur}>
      <Checklist at={10.7} over="TES COMPÉTENCES" title="QHSE" items={[{at: 10.92, label: 'Identifier les risques', sub: 'Dangers · évaluation', icon: '⚠️'}, {at: 12.32, label: 'Conduire un audit', sub: 'Exigences · preuves', icon: '🔍'}, {at: 13.68, label: 'Analyser un incident', sub: 'Causes · faits', icon: '🧩'}, {at: 15.28, label: 'Suivre les actions', sub: 'Actions correctives', icon: '🛠️'}, {at: 17.28, label: 'Piloter les indicateurs', sub: 'Tableau de bord', icon: '📈'}]} cta={{at: 18.9, text: '5/5 · essentielles'}} />
    </PhonePose>}
    {t >= 19.28 && t < 21.2 && <StampSlam at={19.28} text="ESSENTIELLES" x={540} y={1000} size={110} settle={{x: 560, y: 900, s: 0.6}} />}

    {/* 21 → 30,6 s : rideau rouge, « Maîtrise. », page de la formation, inscription */}
    {t >= 21.08 && t < 31.1 && <div style={{position: 'absolute', inset: 0}}>
      <RedCurtain at={21.08} phone={{x: 260, y: 400, w: 560, h: 1165}} pill={{x: 120, y: 120, w: 840, h: 190}}>
        {t >= 21.55 && <PhonePose x={540 + ex3.dx} y={985 + ex3.dy} w={560} rot={2 + ex3.rot} blur={ex3.blur}>
          {t < 29.3 ? <BookingScreen brand="UNIVERSNORMES" photos={[P.form, P.reunion, P.part]} photoTimes={[0, 24.36, 26.88]} title="Formation Management QHSE" month="janvier 2027" start={99} end={99} rangeAt={999} price="Janvier 2027" unit="· en ligne" cta="S'inscrire" tapAt={29.16} footer="universnormes" />
            : <ConfirmScreen at={29.3} title="Place réservée." rows={[['Formation', 'Management QHSE'], ['Session', 'Janvier 2027'], ['Format', 'En ligne'], ['Statut', 'Confirmé']]} accentRow={3} />}
        </PhonePose>}
      </RedCurtain>
      <div style={{position: 'absolute', inset: 0, zIndex: 25}}><BlurExit at={30.55}>
        <Overline text="AVEC NOTRE FORMATION" at={21.9} y={70} />
        <div style={{position: 'absolute', left: 120, top: 120, width: 840, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-2deg)'}}><LetterRise text="Maîtrise" at={21.95} size={140} color="#fff" dot dotColor="#fff" /></div>
        <div style={{position: 'absolute', top: 1600, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18}}>
          {([[25.0, 'Outils'], [25.88, 'Méthodes'], [26.88, 'Exigences']] as [number, string][]).map(([a, l], i) => <span key={i} style={{background: i === 2 ? C.red : '#fff', color: i === 2 ? '#fff' : C.ink, borderRadius: 999, padding: '12px 30px', fontWeight: 800, fontSize: 36, boxShadow: '0 10px 22px rgba(90,40,30,0.16)', transform: `scale(${pop(t, a, fps)}) rotate(${i % 2 ? 2 : -2}deg)`}}>{l}</span>)}
        </div>
      </BlurExit></div>
    </div>}

    {/* 30,7 → 43,4 s : au programme */}
    <Title text="Au programme" at={30.72} out={43.3} />
    {t >= 31.0 && t < 34.6 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={34.15}>
      <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 150, color: C.ink, whiteSpace: 'nowrap'}}><SlotDigit at={31.2} to={8} size={150} /> thèmes<span style={{color: C.red}}>.</span></div>
      <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center'}}><RedPillWord text="Normes · Méthodes · Outils" at={32.4} size={56} /></div>
    </BlurExit></div>}
    {t >= 34.4 && t < 43.8 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={43.3}>
      <IsoBadges ats={[34.48, 34.88, 35.2]} y={400} />
      <ModuleList y={680} rows={[[36.08, 'Analyse des risques', '⚠️'], [37.52, 'Audit QHSE', '🔍'], [39.0, 'Actions correctives', '🛠️'], [40.56, 'Indicateurs de performance', '📈'], [42.24, 'Amélioration continue', '♻️']]} />
    </BlurExit></div>}

    {/* 43,7 → 53,3 s : pour qui ? */}
    <Title text="Pour qui ?" at={43.76} out={50.2} dot={false} />
    {t >= 43.7 && t < 50.8 && <SwipeDeck at={43.8} y={1100} yes="C'EST POUR TOI ✓" no="" cards={[{src: P.part, title: 'Étudiant', sub: 'Pour démarrer', swipe: 45.0, dir: 1}, {src: P.consig, title: 'Débutant', sub: 'Pour progresser', swipe: 46.0, dir: 1}, {src: P.usine, title: 'Agent HSE', sub: 'Sur le terrain', swipe: 47.2, dir: 1}, {src: P.mine, title: 'Superviseur', sub: 'Pour encadrer', swipe: 48.5, dir: 1}, {src: P.reunion, title: 'Professionnel', sub: 'QHSE', swipe: 49.9, dir: 1}]} />}
    <Title text="Pour toi" at={50.45} out={53.1} />
    {t >= 50.4 && t < 53.6 && <div style={{opacity: 1 - ramp(t, 53.1, 53.5)}}><ProgressRing at={50.6} dur={1.5} label="Tes compétences" done="Renforcées" /></div>}

    {/* 53,4 → 59,4 s : connaître → maîtriser */}
    <Title text="Passe à l'action" at={53.4} out={59.2} size={104} />
    {t >= 53.4 && t < 59.6 && <div style={{opacity: 1 - ramp(t, 59.2, 59.55)}}><SplitCompare at={53.45} src={P.consig} sweep={55.32} left="Connaître" right="Maîtriser" pins={[[0.25, 0.3, 'Outils'], [0.7, 0.55, 'Méthode'], [0.4, 0.82, 'Mise en œuvre']]} /></div>}

    {/* 59,4 → 65 s : rejoins la prochaine cohorte */}
    {t >= 59.4 && t < 65.3 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh2}px)`}}><BlurExit at={64.85}>
      <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', lineHeight: 1.15}}>
        <div><LetterRise text="Rejoins la prochaine" at={59.44} size={92} stagger={0.03} /></div>
        <div style={{marginTop: 10}}><RedPillWord text="cohorte" at={60.2} size={104} /></div>
      </div>
      {(() => { const k = ramp(t, 60.6, 60.95); return <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - k) * 1000}px)`, filter: (1 - k) * 12 > 0.3 ? `blur(${(1 - k) * 12}px)` : undefined}}>
        <BoardingPass x={540} y={1080} w={920} brand="UNIVERSNORMES" kind="INSCRIPTION" code="QHSE" from="QHSE" to="PRO" fromCity="Formation" toCity="Management QHSE" fields={[['SESSION', 'JANV. 2027'], ['FORMAT', 'EN LIGNE']]} scanAt={61.6} scanLabel="INSCRIT ✓" />
      </div>; })()}
      <StampSlam at={63.04} text="INSCRIPTIONS OUVERTES" x={540} y={1460} size={64} />
    </BlurExit></div>}

    {/* 65 → 68,2 s : forme-toi, maîtrise, évolue */}
    {t >= 64.95 && t < 68.6 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={68.1}><TrioFlow at={65.04} step={0.9} top={500} items={[['🎓', 'Forme-toi'], ['🛠️', 'Maîtrise'], ['🚀', 'Évolue']]} /></BlurExit></div>}

    {/* 68,2 → 71 s : infos pratiques (sans prix ni téléphone) */}
    {t >= 68.2 && t < 71.3 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={70.85}>
      <Title text="Infos pratiques" at={68.25} out={70.85} size={104} />
      <InfoCard at={68.4} rows={[['📅', 'DATE', 'Janvier 2027'], ['💻', 'LIEU', 'En ligne · Google Meet'], ['🎓', 'FORMATION', 'Management QHSE']]} pill="Inscriptions ouvertes" />
    </BlurExit></div>}

    {/* 71 → 77,4 s : marque + réseaux TikTok et Facebook */}
    <LogoEnd at={71.0} logo={LOGO} name={['UNIVERSNORMES']} over="FORMATIONS · AUDITS · CONSEIL" tagline="Des normes aujourd'hui, un avenir durable demain" pills={['Forme-toi', 'Maîtrise', 'Évolue']} contacts={[]} />
    <SocialEnd at={73.4} />
    <LoopFade at={77.4} dur={0.8}><Lock /></LoopFade>

    <Captions />
    <HazardFrame />
    <Audio src={staticFile('voix-promo-formation-qhse-origine.m4a')} />
    {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.round(at * fps)} durationInFrames={Math.round(1.5 * fps)}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v * 0.6} /></Sequence>)}
  </AbsoluteFill>;
};
export const _pro = [lerp, Img, PeachBg];
