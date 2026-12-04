import React, {useMemo} from 'react';
import {loadFont} from '@remotion/fonts';
import {interpolateColors} from 'remotion';
import {evolvePath, interpolatePath} from '@remotion/paths';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {Blob, Cam, camKF, CK, CubeMatrix, Env, GLStage, InkWipe, Letter3D, Lights, Membrane, Orbiters, ParticleMorph, PhotoFX, Ring, cloudPts, compassPts, gback, lettersPts, project, V3} from '../swotRecordMetro/SwotGL';
import {BrickWall as BrickWall3D, Bolt3D, Cup, Figure, GLStageS, GlassJar, KeyLight, Meter, ShadowFloor, Sparks, Stairs} from '../dangerRecordMetro/DangerGL';
import {HardHat as HardHat3D} from '../securiteRecordMetro/SafeGL';
import {Shards} from '../securiteRecordMetro/SafeGL';
import {Matrix16, Scaffold} from '../matriceRecordMetro/MxGL';
import {Bars3D, Hub, Tag} from '../respQhseRecordMetro/RqGL';
import {Beacon, Conveyor, EStop, LightCurtain, Padlock, Balance} from '../securiteRecordMetro/SafeGL';
import {CurlCard, GrowTube} from '../ishikawaRecordMetro/FishGL';
import {DemingCorner, DemingFrame, PDCA} from '../demarchePreventionHse/WhiteDecor';
import {PaperGoldBg, PAPER_CREME} from '../reglesOrPapier/PaperDecor';
import * as THREE from 'three';
import {gridPts} from '../swotRecordMetro/SwotGL';
import {textPts} from '../swotRecordMetro/SwotGL';
import type {LucideIcon} from 'lucide-react';
import {ArrowUp, ArrowUpFromLine, Bandage, Biohazard, Boxes, CircleOff, CloudFog, CookingPot, Database, Equal, FileWarning, Home, Inbox, ShieldPlus, SlidersHorizontal, SprayCan, TrafficCone, TreePine, UserRound, Warehouse, BarChart3, Calculator, Camera, Cross, FolderCheck, LayoutList, Merge, MessageSquareWarning, PackageX, Percent, Sunrise, Atom, Cable, CircleCheck, CircleDashed, Container, FileSearch, FileX, Fuel, GitMerge, MessageCircleQuestion, MessagesSquare, OctagonX, Pointer, ArrowLeftRight, Cigarette, Diamond, HelpCircle, Languages, PersonStanding, Shapes, Square, Utensils, Anchor, CircleAlert, Microscope, Coins, Clover, Dices, Gift, Bomb, Ghost, Skull, HeartCrack, Bone, Wallet, SquareCheck, ArrowDown, Weight, Wind, Gamepad2, BellOff, BatteryFull, Sofa, Mountain, Paintbrush, Folder, Waves, Cpu, Filter, Grid2x2, Printer, Undo2, Volume2, ShoppingCart, Gem, Key, ChartPie, Plane, Radar, Activity, ArrowRight, Package, Store as LStore, Rocket, Compass, Telescope, Snowflake, Shovel, Radiation, Crown, Hammer, KeyRound, Construction, Turtle, ScanEye, Car, Laptop, HeartPulse, Accessibility, Apple, Carrot, Wheat, Fish, Milk, Trash2, CircleHelp, TrainFront, Play, Music, CreditCard, Files, Trophy, Building2, Copy, Ruler, Tag as LTag, BrickWall, EyeOff, Shuffle, Swords, Droplet, Spline, Archive, Crosshair, Coffee, Unplug, Pencil, Drill, Smile, Palette, ListOrdered, Star, UtensilsCrossed, Truck, Award, BadgeCheck, Ban, Bell, BellRing, BookOpen, Briefcase, BriefcaseMedical, CalendarClock, CalendarDays, ChartColumn, ChartNoAxesCombined, Check as LCheck, CircleCheckBig, CircleX, ClipboardCheck, ClipboardList, Clock, DoorOpen, Droplets, Ear, Eye, Factory, Fan, FileText, FireExtinguisher, Flag, FlaskConical, FolderOpen, Footprints, Gauge, Gavel, Glasses, Globe, GraduationCap, Hand, HandHeart, HardHat, IdCard, Image as ImageIcon, Infinity as InfinityIcon, TrendingUp, TrendingDown, Dumbbell, CalendarSync, Cog, MessageCircle, Send, Phone, MousePointerClick, FileCheck, Stamp as StampIcon, Mic, History as HistoryIcon, Timer, RotateCcw, Brain, Hourglass, Repeat2, Sparkles, Calendar, Quote, Signpost, Heart, House, Video, Shield, Flame, Landmark, Scissors, Handshake, Thermometer, ChartGantt, CloudSun, ScanSearch, Unlink, Layers, Leaf, Lightbulb, Link, Navigation, ListChecks, Lock, LockOpen, Mail, MapPin, Megaphone, MessageCircleOff, MessageSquareText, Network, Newspaper, OctagonAlert, PenLine, Power, Presentation, Puzzle, Recycle, RefreshCw, Repeat, Route, Scale, ScrollText, Search, Settings2, ShieldAlert, ShieldCheck, Siren, Split, Sprout, Target, ThumbsUp, TriangleAlert, User, UserCheck, UserPlus, Users, VolumeX, Workflow, Wrench, Zap} from 'lucide-react';
import {AbsoluteFill, Audio, Img, random, staticFile} from 'remotion';
import {Gate, TimeWarp} from '../anim';
import {Captions} from '../components/Captions';
import {Blinds, Board, Deep, Dust, Kin, Out, Pill, Stamp, Tile} from '../durab/Durab';
import {F} from '../iso/ui';
import {Sfx, SoundDesign} from '../prevention2/Cine';
import {Outro} from '../scenes/Outro';
import {handFont, s, sansFont} from '../theme';
import {Abs, DIM, easeIn, easeInOut, easeOut, GREEN, INK, lerp, LOGO, PH, pop, prog, RED, spring, T, useT} from '../implIso/kit';
import {Brut, HiLine, Mono, Strike} from '../tdbPilot/TdbPilot';
import {captions} from './captions';
import {NeoCaptions} from '../components/NeoCaptions';

/**
 * « DUERP, PDP et PPSPS » — capsule métro 2D sur la voix d'origine (musique de fond retirée par séparation de sources).
 * Chaque acronyme se décode lettre par lettre, chaque document entre en pivotant, et chaque notion citée a son effet :
 * tornade de lettres, radar sur l'usine, coactivité qui se superpose, bouclier qui s'assemble, toiture sécurisée,
 * tableau à volets, lingots d'or, globe et épingle. Acteurs : photos réelles détourées.
 */
const IMG = {
  p_usine: 'isoperf-gen/usine-a-gaz.jpg',
  p_entre: 'ident/entrepot.jpg',
  p_form: 'promo/formation-incendie.jpg',
  q_chim: 'hazid-gen/chantier-chimique.jpg',
  q_trans: 'siglesqse-gen/transport.jpg',
  q_flaque: 'ishikawa-gen/flaque.jpg',
  q_routine: 'lois-gen/routine.jpg',
  p_sign: 'epi/signalisation.jpg',
  p_ext: 'permisfeu/extincteur.jpg',
  p_evac: 'evacuation-gen/rassemblement.jpg',
  p_chim: 'hazid-gen/chantier-chimique.jpg',
  cover: 'climat-gen/gouvernance.jpg',
  direction: 'maturite-gen/direction.jpg',
  piliers: 'principes-gen/piliers.jpg',
  base: 'principes-gen/base.jpg',
  plan: 'missions-gen/planification.jpg',
  archi: 'sysqsse-gen/architecte.jpg',
  horizon: 'swotmetro-gen/horizon-croissance.jpg',
  forces: 'swotmetro-gen/equipe-forces.jpg',
  orage: 'swotmetro-gen/orage-menaces.jpg',
  swot: 'swotmetro-gen/atelier-swot.jpg',
  desordre: 'diag-gen/poste.jpg',
  tablette: 'iso26/tablette-matrice.jpg',
  salle: 'swot/salle-pleine.jpg',
  bistrot: 'swot/nouveau-bistrot.jpg',
  reunion: 'iso9001-gen/reunion-plan-transition.jpg',
  triple: 'principes-gen/triple.jpg',
  courage: 'bench-gen/curiosite.jpg',
  c1: 'missions-gen/planification.jpg',
  c2: 'principes-gen/triple.jpg',
};
const BLUE = '#1F6FD1';
const NAVY = '#0E2A5C';
const ORANGE = '#F07A12';
const YEL = '#F5C400';
const BURG = '#7A1F2B';
const NIGHT = '#151A26';
const TEAL = '#0F9D8F';
const VIO = '#6D4BD8';
const GOLD = '#E0A100';
const GLASS = '#BFD7EA';
const MONO = '"JetBrains Mono", "IBM Plex Mono", "DejaVu Sans Mono", monospace';
const OUTRO_AT = 319.2;
export const DUERP_PDP_PPSPS_METRO_FRAMES = s(OUTRO_AT + 3.8);
type TK = 'tube' | 'gyro' | 'loupe' | 'store' | 'none';
type SX = {at: number; n: string; title: string; s: string; c: string; g: string; k: TK; lab: string};
const SECT: SX[] = [
  {at: 2.9, n: '!', title: "DUERP, PDP et PPSPS", s: "Trois acronymes clés", c: NAVY, g: "Intro", k: 'none', lab: 'INTRODUCTION'},
  {at: 21.9, n: '1', title: "Le DUERP", s: "Évaluer les risques", c: '#D7263D', g: "DUERP", k: 'gyro', lab: 'PARTIE 1'},
  {at: 92.3, n: '2', title: "Le plan de prévention", s: "Encadrer la coactivité", c: '#1F5BD8', g: "PDP", k: 'gyro', lab: 'PARTIE 2'},
  {at: 157.1, n: '3', title: "Le PPSPS", s: "Sécuriser le chantier", c: '#F28C28', g: "PPSPS", k: 'gyro', lab: 'PARTIE 3'},
  {at: 220.8, n: '4', title: "La comparaison", s: "Trois documents, trois rôles", c: '#7A3EB1', g: "Compare", k: 'gyro', lab: 'PARTIE 4'},
  {at: 278.4, n: '5', title: "Vigilance", s: "Vérifier la loi locale", c: '#0FA3A3', g: "Vigilance", k: 'gyro', lab: 'PARTIE 5'},
  {at: 298.5, n: '6', title: "En résumé", s: "Maîtriser les acronymes", c: '#0E2A5C', g: "Bilan", k: 'gyro', lab: 'CONCLUSION'},
];
const SECTX = SECT;
const sectIdx = (t: number) => SECT.reduce((k, x, i) => (t >= x.at ? i : k), -1);
const ALLDONE = 318.8;
const Count: React.FC<{n: number; a: number; b: number; from?: number; dec?: number; suf?: string}> = ({n, a, b, from = 0, dec = 0, suf = ''}) => {
  const t = useT();
  const v = lerp(from, n, prog(t, a, b, easeOut));
  return <>{v.toFixed(dec).replace('.', ',')}{suf}</>;
};
const Capsule: React.FC<{w: number; c: string; open?: number}> = ({w, c, open = 0}) => {
  const h = w * 0.36;
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      <div style={{position: 'absolute', left: h * 0.3, right: h * 0.3, top: 0, bottom: 0, background: `linear-gradient(180deg, #fff, ${c} 35%, ${c} 70%, #0003)`, borderRadius: 6}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: h * 0.6, height: h, borderRadius: '50%', background: 'linear-gradient(180deg, #EEE, #888)', transform: `translateX(${-open * h * 0.4}px)`}} />
      <div style={{position: 'absolute', right: 0, top: 0, width: h * 0.6, height: h, borderRadius: '50%', background: 'linear-gradient(180deg, #EEE, #888)', transform: `translateX(${open * h * 0.4}px)`}} />
      <div style={{position: 'absolute', left: '30%', right: '30%', top: '42%', height: '16%', background: 'rgba(255,255,255,0.55)', borderRadius: 4}} />
    </div>
  );
};
const Tube: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h / 2, background: `linear-gradient(180deg, rgba(255,255,255,0.9), ${GLASS}88 40%, ${GLASS}CC 75%, rgba(255,255,255,0.7))`, border: `3px solid ${GLASS}`, boxShadow: 'inset 0 6px 10px rgba(255,255,255,0.8), 0 10px 20px rgba(20,33,61,0.1)'}} />
);
/** Fenêtre d'interface (barre à pastilles). */
const Win: React.FC<{x: number; y: number; w: number; h: number; at: number; title: string; c?: string; dark?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, w, h, at, title, c = INK, dark, style, children}) => {
  const t = useT();
  const p = Math.max(0, Math.min(1, spring(t, at, 8, 13)));
  return (
    <Abs x={x} y={y} w={w} h={h} style={{background: dark ? NIGHT : '#fff', border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `8px 8px 0 ${c}`, overflow: 'hidden', opacity: t >= at ? 1 : 0, transform: `translateY(${(1 - p) * 60}px) scale(${0.92 + 0.08 * p})`, ...style}}>
      <div style={{height: 44, background: dark ? '#0E1320' : '#EEF1F5', display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 14, borderBottom: `3px solid ${INK}`}}>{[RED, YEL, GREEN].map((q) => <div key={q} style={{width: 13, height: 13, borderRadius: 7, background: q}} />)}<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: dark ? '#8B95A8' : DIM, marginLeft: 10}}>{title}</span></div>
      <div style={{position: 'relative', height: h - 49}}>{children}</div>
    </Abs>
  );
};
/** Ligne de case cochée (brique « William »). */
const Check: React.FC<{at: number; label: string; c?: string; size?: number}> = ({at, label, c = GREEN, size = 32}) => {
  const t = useT();
  const p = pop(t, at);
  const k = prog(t, at + 0.25, at + 0.55, easeOut);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: '14px 18px', boxShadow: `6px 6px 0 ${k > 0.5 ? c : '#C9D2DF'}`, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
      <div style={{width: 48, height: 48, borderRadius: 10, border: `4px solid ${INK}`, background: k > 0 ? c : '#fff', color: '#fff', fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + 0.2 * Math.sin(k * Math.PI)})`}}>{k > 0.3 ? '✓' : ''}</div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: size, color: INK}}>{label}</div>
    </div>
  );
};

/* ═════════════ Fil rouge : le tube à six guichets ═════════════ */
const Header: React.FC = () => {
  const t = useT();
  const si = sectIdx(t);
  const sx = (k: number) => 86 + k * (835 / (SECT.length - 1));
  const a = si >= 0 ? SECT[si].at : 0;
  const pr = si < 0 ? 0 : prog(t, a, a + 1.4, easeInOut);
  const from = si <= 0 ? -0.45 : si - 1;
  const to = si < 0 ? -0.45 : si;
  const pos = lerp(from, to, pr);
  const x0 = Math.floor(pos);
  const cx = pos < 0 ? lerp(20, sx(0), pos + 1) : lerp(sx(x0), sx(Math.min(SECT.length - 1, x0 + 1)), pos - x0);
  const c = si < 0 ? INK : SECT[si].c;
  return (
    <AbsoluteFill style={{zIndex: 40, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)'}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
      {t > 2.6 && t < OUTRO_AT && (
        <div style={{position: 'absolute', left: 36, right: 36, top: 178, height: 108, borderRadius: 20, background: '#fff', border: `5px solid ${INK}`, boxShadow: `7px 7px 0 ${BURG}`, opacity: pop(t, 2.6), overflow: 'hidden'}}>
          <Tube x={30} y={26} w={940} h={26} />
          {SECT.map((x, k) => {
            const passed = k < si || t >= ALLDONE;
            const here = k === si && t < ALLDONE;
            return (
              <div key={k} style={{position: 'absolute', left: sx(k) - 22, top: 16}}>
                <div style={{width: 44, height: 44, borderRadius: 10, background: passed ? GREEN : here ? x.c : '#fff', border: `4px solid ${passed || here ? '#fff' : '#C9D2DF'}`, boxShadow: here ? `0 0 0 3px ${x.c}66` : passed ? `0 0 0 3px ${GREEN}55` : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 20}}>{passed ? '✓' : here ? x.n : ''}</div>
                <div style={{position: 'absolute', left: -40, width: 124, top: 50, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 13, color: here ? x.c : passed ? GREEN : '#A9B1BE'}}>{x.g}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: cx - 30, top: 29, filter: pr > 0 && pr < 1 ? 'blur(1.5px)' : undefined}}><Capsule w={60} c={c} /></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ═════════════ Transitions ═════════════ */
const TitleBlock: React.FC<{i: number; y: number; at: number; dark?: boolean}> = ({i, y, at, dark}) => {
  const t = useT();
  const S0 = SECTX[i];
  return (
    <>
      <Abs x={60} y={y} w={960} style={{textAlign: 'center'}}><Kin text={S0.title} at={at} size={S0.title.length > 20 ? 66 : 80} color={dark ? '#fff' : INK} /></Abs>
      <Abs x={0} y={y + (S0.title.length > 20 ? 190 : 120)} w={1080} style={{textAlign: 'center'}}><div style={{display: 'inline-block', background: S0.c, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 2, padding: '6px 16px', borderRadius: 6, opacity: pop(t, at + 0.5)}}>{S0.s.toUpperCase()}</div></Abs>
    </>
  );
};
const Pneumatique: React.FC<{i: number}> = ({i}) => {
  const t = useT();
  const S0 = SECTX[i];
  const k = t - S0.at;
  if (k < 0 || k > 3.6) return null;
  const bg = prog(t, S0.at, S0.at + 0.3, easeOut) * (1 - prog(t, S0.at + 3.25, S0.at + 3.6, easeIn));
  const arrive = prog(t, S0.at + 0.15, S0.at + 0.75, easeOut);
  const leave = prog(t, S0.at + 2.9, S0.at + 3.4, easeIn);
  const cx = leave > 0 ? lerp(540, 1500, leave) : lerp(-300, 540, arrive);
  const bump = Math.max(0, 1 - Math.abs(k - 0.78) * 8);
  const open = prog(t, S0.at + 0.8, S0.at + 1.0, easeOut) * (1 - prog(t, S0.at + 2.65, S0.at + 2.85, easeIn));
  const unroll = prog(t, S0.at + 0.95, S0.at + 1.6, easeOut) * (1 - prog(t, S0.at + 2.4, S0.at + 2.85, easeInOut));
  const H = 760;
  const word = S0.g.toUpperCase().slice(0, 7);
  return (
    <AbsoluteFill style={{zIndex: 35, opacity: bg}}>
      <AbsoluteFill style={{background: PAPER_CREME}} />
      <AbsoluteFill style={{opacity: 0}} />
      <Tube x={-40} y={560} w={1160} h={120} />
      {unroll > 0 && (
        <div style={{position: 'absolute', left: 140, top: 650, width: 800, height: H * unroll, overflow: 'hidden', background: 'linear-gradient(90deg, #EFE3C2, #FBF4DF 12%, #FBF4DF 88%, #EFE3C2)', boxShadow: '0 30px 60px rgba(20,33,61,0.25)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center'}}><div style={{display: 'inline-block', padding: '8px 24px', border: `6px solid ${S0.c}`, borderRadius: 12, color: S0.c, fontFamily: sansFont, fontWeight: 900, fontSize: 38, letterSpacing: 3, transform: 'rotate(-4deg)', opacity: prog(t, S0.at + 1.3, S0.at + 1.45)}}>{S0.lab}</div></div>
          <div style={{position: 'absolute', left: 40, right: 40, top: 190, textAlign: 'center'}}><Kin text={S0.title} at={S0.at + 1.35} size={S0.title.length > 20 ? 60 : 76} /></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 10}}>{word.split('').map((ch, j) => <div key={j} style={{transform: `scale(${Math.max(0, Math.min(1, spring(t, S0.at + 1.6 + j * 0.06, 8, 12)))})`}}><Tile ch={ch} size={word.length > 6 ? 72 : 82} c={S0.c} /></div>)}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center'}}><div style={{display: 'inline-block', background: S0.c, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 26, padding: '6px 14px', borderRadius: 6}}>{S0.s.toUpperCase()}</div></div>
        </div>
      )}
      {unroll > 0 && <div style={{position: 'absolute', left: 120, top: 650 + H * unroll - 22, width: 840, height: 44, borderRadius: 22, background: 'linear-gradient(180deg, #E6D3A0, #B9995A)', boxShadow: '0 10px 20px rgba(0,0,0,0.25)'}} />}
      <div style={{position: 'absolute', left: cx - 160, top: 564, transform: `scaleX(${1 + bump * 0.08}) scaleY(${1 - bump * 0.06})`}}><Capsule w={320} c={S0.c} open={open} /></div>
    </AbsoluteFill>
  );
};
const Gyro: React.FC<{i: number}> = ({i}) => {
  const t = useT();
  const S0 = SECTX[i];
  const k = t - S0.at;
  if (k < 0 || k > 3.4) return null;
  const inn = prog(t, S0.at, S0.at + 0.25, easeOut) * (1 - prog(t, S0.at + 3.0, S0.at + 3.4, easeIn));
  const band = prog(t, S0.at + 0.3, S0.at + 1.0, easeOut);
  const beam = S0.n === '!' || S0.c === RED ? '224,74,63' : '31,111,209';
  return (
    <AbsoluteFill style={{zIndex: 35, opacity: inn, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: PAPER_CREME}} />
      <PaperGoldBg />
      <AbsoluteFill style={{background: `conic-gradient(from ${k * 520}deg at 540px 300px, rgba(${beam},0.38) 0deg, transparent 26deg, transparent 180deg, rgba(${beam},0.38) 180deg, transparent 206deg)`, opacity: 1 - prog(t, S0.at + 1.6, S0.at + 2.4)}} />
      <div style={{position: 'absolute', left: 470, top: 250, width: 140, height: 90, borderRadius: '70px 70px 12px 12px', background: `radial-gradient(circle at 50% 40%, #fff, rgb(${beam}) 60%)`, border: `5px solid ${INK}`, boxShadow: `0 0 ${40 + 30 * Math.abs(Math.sin(k * 9))}px rgb(${beam})`}} />
      <div style={{position: 'absolute', left: -400, top: 760, width: 1900, height: 260, transform: `translateX(${lerp(-1900, 0, band)}px) rotate(-8deg)`, background: `repeating-conic-gradient(${NAVY} 0 25%, ${YEL} 0 50%) 0 0 / 130px 130px`, border: `8px solid ${INK}`}} />
      <div style={{position: 'absolute', left: 110, top: 740, width: 860, height: 300, transform: `rotate(-8deg) scale(${Math.max(0, Math.min(1, spring(t, S0.at + 0.9, 8, 12)))})`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 24, boxShadow: `12px 12px 0 ${S0.c}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', boxSizing: 'border-box'}}>
        <div style={{width: 150, height: 150, borderRadius: 75, background: S0.c, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{S0.n}</div>
        <div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: DIM, letterSpacing: 3}}>{S0.lab}</div><Kin text={S0.title} at={S0.at + 1.1} size={S0.title.length > 18 ? 50 : 62} /></div>
      </div>
      <Abs x={0} y={1140} w={1080} style={{textAlign: 'center'}}><div style={{display: 'inline-block', background: S0.c, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 2, padding: '6px 16px', borderRadius: 6, opacity: pop(t, S0.at + 1.6)}}>{S0.s.toUpperCase()}</div></Abs>
    </AbsoluteFill>
  );
};
const Loupe: React.FC<{i: number}> = ({i}) => {
  const t = useT();
  const S0 = SECTX[i];
  const k = t - S0.at;
  if (k < 0 || k > 3.5) return null;
  const slide = prog(t, S0.at, S0.at + 0.75, easeOut);
  const iris = prog(t, S0.at + 1.1, S0.at + 1.7, easeInOut);
  const out = prog(t, S0.at + 3.1, S0.at + 3.5, easeIn);
  const cx = lerp(1350, 540, slide);
  const cy = 860;
  const r = lerp(250, 1500, iris);
  return (
    <AbsoluteFill style={{zIndex: 35, opacity: 1 - out}}>
      <AbsoluteFill style={{background: `rgba(238,232,206,${0.6 * slide * (1 - iris) + iris})`}} />
      <AbsoluteFill style={{clipPath: `circle(${r}px at ${cx}px ${cy}px)`}}>
        <AbsoluteFill style={{background: PAPER_CREME}} />
        <PaperGoldBg />
        <AbsoluteFill style={{background: `radial-gradient(circle at ${cx}px ${cy}px, ${S0.c}22, transparent 60%)`}} />
        <Abs x={0} y={560} w={1080} style={{display: 'flex', justifyContent: 'center', transform: `scale(${lerp(1.5, 1, iris)})`}}><Tile ch={S0.n} size={170} c={S0.c} /></Abs>
        <TitleBlock i={i} y={790} at={S0.at + 0.4} />
      </AbsoluteFill>
      {iris < 1 && (
        <>
          <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${lerp(26, 6, iris)}px solid ${INK}`, boxShadow: 'inset 0 0 40px rgba(255,255,255,0.6), 0 30px 60px rgba(20,33,61,0.3)', opacity: 1 - iris}} />
          <div style={{position: 'absolute', left: cx + r * 0.68, top: cy + r * 0.68, width: 60, height: 300, background: `linear-gradient(90deg, ${NIGHT}, #4A5468, ${NIGHT})`, borderRadius: 30, transform: 'rotate(-45deg)', transformOrigin: '50% 0', opacity: 1 - iris}} />
        </>
      )}
    </AbsoluteFill>
  );
};
/** Le store vénitien : les lamelles se ferment, portent le titre, puis se rouvrent sur la scène suivante. */
const Store: React.FC<{i: number}> = ({i}) => {
  const t = useT();
  const S0 = SECTX[i];
  const k = t - S0.at;
  if (k < 0 || k > 3.5) return null;
  const n = 12;
  const lh = 1920 / n;
  const show = prog(t, S0.at + 0.55, S0.at + 0.8) * (1 - prog(t, S0.at + 2.7, S0.at + 2.9));
  return (
    <AbsoluteFill style={{zIndex: 35}}>
      {Array.from({length: n}, (_, j) => {
        const close = prog(t, S0.at + j * 0.035, S0.at + 0.4 + j * 0.035, easeOut);
        const open = prog(t, S0.at + 2.85 + j * 0.035, S0.at + 3.2 + j * 0.035, easeIn);
        const p = close * (1 - open);
        return (
          <div key={j} style={{position: 'absolute', left: 0, right: 0, top: j * lh, height: lh + 1, perspective: 1200}}>
            <div style={{width: '100%', height: '100%', transform: `rotateX(${(1 - p) * 88}deg)`, background: `linear-gradient(180deg, ${j % 2 ? '#FBF4E4' : '#F4EAD2'}, ${j % 2 ? '#EADCB9' : '#E3D2AA'})`, boxShadow: 'inset 0 -6px 10px rgba(0,0,0,0.12), 0 2px 0 rgba(0,0,0,0.08)', opacity: p > 0.01 ? 1 : 0}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 520, top: 0, width: 8, height: 1920 * prog(t, S0.at + 0.3, S0.at + 0.7) * (1 - prog(t, S0.at + 2.85, S0.at + 3.2)), background: '#B39A6A'}} />
      <AbsoluteFill style={{opacity: show}}>
        <Abs x={0} y={520} w={1080} style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: DIM}}>{S0.lab}</Abs>
        <Abs x={0} y={610} w={1080} style={{display: 'flex', justifyContent: 'center'}}><Tile ch={S0.n} size={150} c={S0.c} /></Abs>
        <TitleBlock i={i} y={830} at={S0.at + 0.7} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


/* ═════════════ Barre de recherche qui trouve et OUVRE l'élément ═════════════ */
const SearchOpen: React.FC<{x: number; y: number; w: number; h: number; at: number; query: string; results: string[]; found: number; foundAt: number; clickAt: number; c: string; children: React.ReactNode}> = ({x, y, w, h, at, query, results, found, foundAt, clickAt, c, children}) => {
  const t = useT();
  const typeEnd = at + 0.3 + query.length * 0.05;
  const typed = Math.floor(prog(t, at + 0.3, typeEnd) * query.length);
  const drop = prog(t, typeEnd + 0.1, typeEnd + 0.5, easeOut);
  const hit = prog(t, foundAt, foundAt + 0.3, easeOut);
  const cur = prog(t, foundAt + 0.1, clickAt, easeInOut);
  const open = prog(t, clickAt + 0.15, clickAt + 0.85, easeInOut);
  const rowH = 86;
  const ry = y + 130 + found * rowH;
  const rowRect = {l: x + 30, t: ry, w: w - 60, h: rowH};
  const box = {l: lerp(rowRect.l, x, open), t: lerp(rowRect.t, y, open), w: lerp(rowRect.w, w, open), h: lerp(rowRect.h, h, open)};
  const ring = (t - clickAt) / 0.6;
  return (
    <>
      <Abs x={x} y={y} w={w} style={{opacity: pop(t, at) * (1 - open), transform: `translateY(${(1 - pop(t, at)) * 30}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 104, background: '#fff', border: `5px solid ${INK}`, borderRadius: 52, boxShadow: `8px 8px 0 ${c}`, padding: '0 30px'}}>
          <F n="loupe" size={62} />
          <div style={{flex: 1, fontFamily: sansFont, fontWeight: 800, fontSize: 30, color: INK, whiteSpace: 'nowrap', overflow: 'hidden'}}>{query.slice(0, typed)}<span style={{opacity: Math.sin(t * 12) > 0 ? 1 : 0, color: c}}>|</span></div>
          <div style={{width: 64, height: 64, borderRadius: 32, background: c, color: '#fff', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.25 * Math.max(0, 1 - Math.abs(t - typeEnd) * 6)})`}}>↵</div>
        </div>
        <div style={{margin: '22px 30px 0', background: '#fff', border: `4px solid ${INK}`, borderRadius: 22, overflow: 'hidden', height: drop * results.length * rowH, boxShadow: '0 20px 40px rgba(20,33,61,0.15)'}}>
          {results.map((r, k) => {
            const isF = k === found && hit > 0;
            const scanning = hit === 0 && Math.floor((t * 3) % results.length) === k;
            return (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, height: rowH, boxSizing: 'border-box', padding: '0 24px', borderBottom: '2px solid #EEF1F5', background: isF ? `${c}22` : scanning ? '#F2F6FC' : '#fff', opacity: pop(t, typeEnd + 0.4 + k * 0.12)}}>
                <div style={{width: 14, height: 14, borderRadius: 7, background: isF ? c : '#C9D2DF'}} />
                <div style={{flex: 1, fontFamily: sansFont, fontWeight: isF ? 900 : 700, fontSize: 27, color: isF ? INK : DIM}}>{r}</div>
                {isF && <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#fff', background: c, padding: '4px 12px', borderRadius: 6, transform: `scale(${hit})`}}>TROUVÉ ✓</div>}
              </div>
            );
          })}
        </div>
      </Abs>
      {t > foundAt && open < 1 && (
        <div style={{position: 'absolute', left: lerp(x + w - 120, rowRect.l + rowRect.w * 0.55, cur), top: lerp(y + 40, ry + 40, cur), zIndex: 20, transform: `scale(${t > clickAt && t < clickAt + 0.15 ? 0.85 : 1})`}}>
          <svg width={54} height={66} viewBox="0 0 24 30"><path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" /></svg>
        </div>
      )}
      {ring > 0 && ring < 1 && <div style={{position: 'absolute', left: rowRect.l + rowRect.w * 0.55 - ring * 90, top: ry + 40 - ring * 90, width: ring * 180, height: ring * 180, borderRadius: '50%', border: `6px solid ${c}`, opacity: 1 - ring, zIndex: 19}} />}
      {open > 0 && (
        <div style={{position: 'absolute', left: box.l, top: box.t, width: box.w, height: box.h, background: '#fff', border: `5px solid ${INK}`, borderRadius: lerp(14, 26, open), boxShadow: `10px 10px 0 ${c}`, overflow: 'hidden', zIndex: 10}}>
          <div style={{height: 50, background: `${c}22`, borderBottom: `3px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: INK}}><span style={{color: c}}>●</span>{results[found]}</div>
          <div style={{position: 'relative', height: h - 55, opacity: prog(t, clickAt + 0.7, clickAt + 1.0)}}>{children}</div>
        </div>
      )}
    </>
  );
};

/* ═════════════ Couverture ═════════════ */
const Card: React.FC<{x: number; y: number; w: number; h: number; at: number; c: string; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, at, c, children, style}) => {
  const t = useT();
  const p = Math.max(0, Math.min(1, spring(t, at, 8, 13)));
  return <Abs x={x} y={y} w={w} h={h} style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 22, boxShadow: `8px 8px 0 ${c}`, overflow: 'hidden', opacity: t >= at ? 1 : 0, transform: `translateY(${(1 - p) * 50}px) scale(${0.9 + 0.1 * p})`, ...style}}>{children}</Abs>;
};
const IcoLab: React.FC<{ic: string; l: string; size?: number; fs?: number; c?: string}> = ({ic, l, size = 100, fs = 28, c = INK}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 10, textAlign: 'center', padding: '0 10px'}}><F n={ic} size={size} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: c, lineHeight: 1.1}}>{l}</div></div>
);
/* ═════════════ Briques « ultra premium » ═════════════ */
/** Reflet lumineux qui balaie une surface (à placer dans un parent overflow: hidden). */
const Shine: React.FC<{at: number; dur?: number; every?: number}> = ({at, dur = 0.9, every = 0}) => {
  const t = useT();
  const k = every > 0 && t > at ? ((t - at) % every) : t - at;
  if (k < 0 || k > dur) return null;
  const p = k / dur;
  return <div style={{position: 'absolute', top: -40, bottom: -40, left: `${lerp(-60, 140, p)}%`, width: '35%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.75), transparent)', transform: 'skewX(-18deg)', pointerEvents: 'none', zIndex: 5}} />;
};
/** Carte en verre dépoli à ombre colorée et reflet. */
const GlassCard: React.FC<{x: number; y: number; w: number; h: number; at: number; c: string; children: React.ReactNode; tilt?: number}> = ({x, y, w, h, at, c, children, tilt = 0}) => {
  const t = useT();
  const p = Math.max(0, Math.min(1, spring(t, at, 8, 13)));
  return (
    <Abs x={x} y={y} w={w} h={h} style={{opacity: t >= at ? 1 : 0, transform: `perspective(1400px) rotateY(${(1 - p) * 35 + tilt}deg) translateY(${(1 - p) * 60}px)`, borderRadius: 26, background: 'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(255,255,255,0.62))', border: `4px solid ${INK}`, boxShadow: `0 24px 50px ${c}44, 8px 8px 0 ${c}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 20% 0%, ${c}22, transparent 60%)`}} />
      {children}
      <Shine at={at + 0.3} />
    </Abs>
  );
};
const Num: React.FC<{n: number | string; c: string; size?: number}> = ({n, c, size = 90}) => (
  <div style={{width: size, height: size, borderRadius: size / 2, background: `radial-gradient(circle at 35% 30%, #fff8, ${c} 55%)`, border: `5px solid ${INK}`, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: size * 0.55, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 0 18px ${c}88`}}>{n}</div>
);


/* ═════════════ Briques communes ═════════════ */
const Pic: React.FC<{src: string; ic: string; w: number; h: number; zoom?: number; pos?: string; filter?: string}> = ({src, ic, w, h, zoom = 1, pos = 'center', filter}) => (src ? <Img src={PH(src)} style={{width: w, height: h, objectFit: 'cover', objectPosition: pos, transform: `scale(${zoom})`, display: 'block', filter}} /> : <div style={{width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F4F6FA', filter}}><F n={ic} size={Math.min(w, h) * 0.5} /></div>);
const Shot: React.FC<{src: string; ic: string; x: number; y: number; w: number; h: number; at: number; pos?: string; blinds?: boolean; c?: string; children?: React.ReactNode; filter?: string}> = ({src, ic, x, y, w, h, at, pos = '50% 40%', blinds, c = INK, children, filter}) => {
  const t = useT();
  if (src) return blinds ? (t > at ? <Blinds src={src} x={x} y={y} w={w} h={h} at={at} pos={pos} filter={filter}>{children}</Blinds> : null) : <Deep src={src} x={x} y={y} w={w} h={h} at={at} pos={pos} filter={filter}>{children}</Deep>;
  return <Abs x={x} y={y} w={w} h={h} style={{background: '#F4F6FA', border: `5px solid ${INK}`, borderRadius: 30, boxShadow: `8px 8px 0 ${c}`, overflow: 'hidden', opacity: pop(t, at), display: 'flex', alignItems: 'center', justifyContent: 'center', filter}}><F n={ic} size={Math.min(w, h) * 0.5} />{children}</Abs>;
};
const PneuDeliver: React.FC<{x: number; y: number; w: number; at: number; c: string}> = ({x, y, w, at, c}) => {
  const t = useT();
  const p = prog(t, at, at + 0.7, easeInOut);
  if (t < at - 0.2) return null;
  return (
    <Abs x={x} y={y} w={w} h={60} style={{opacity: 1 - prog(t, at + 0.9, at + 1.3)}}>
      <Tube x={0} y={14} w={w} h={30} />
      <div style={{position: 'absolute', left: lerp(-40, w - 60, p), top: 16, filter: p > 0 && p < 1 ? 'blur(2px)' : undefined}}><Capsule w={70} c={c} /></div>
    </Abs>
  );
};
const LoupeSweep: React.FC<{x0: number; y0: number; x1: number; y1: number; a: number; b: number; size?: number}> = ({x0, y0, x1, y1, a, b, size = 200}) => {
  const t = useT();
  const p = prog(t, a, b, easeInOut);
  if (t < a || t > b + 0.4) return null;
  return (
    <div style={{position: 'absolute', left: lerp(x0, x1, p), top: lerp(y0, y1, p), width: size, height: size, borderRadius: '50%', border: `${size * 0.05}px solid ${INK}`, background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.65), rgba(191,215,234,0.3) 60%)', boxShadow: '0 12px 30px rgba(0,0,0,0.25)', zIndex: 8, opacity: 1 - prog(t, b, b + 0.4)}}>
      <div style={{position: 'absolute', right: -size * 0.3, bottom: -size * 0.2, width: size * 0.5, height: size * 0.14, background: INK, borderRadius: size * 0.07, transform: 'rotate(40deg)'}} />
    </div>
  );
};

/* ═════════════ La ligne de métro (6 stations = 6 maillons) ═════════════ */
const STATIONS = [
  {n: 1, l: "Trois acronymes", s: "Enjeu", at: 2.0},
  {n: 2, l: "Le Document unique", s: "DUERP", at: 23.1},
  {n: 3, l: "Cinq axes", s: "Méthode", at: 48.64},
  {n: 4, l: "Usine agro", s: "Agro", at: 72.62},
  {n: 5, l: "Plan de prévention", s: "PDP", at: 93.5},
  {n: 6, l: "Cinq actions", s: "Actions", at: 119.04},
  {n: 7, l: "Maintenance", s: "Chaudière", at: 140.16},
  {n: 8, l: "Le PPSPS", s: "PPSPS", at: 158.3},
  {n: 9, l: "Six éléments", s: "Contenu", at: 187.12},
  {n: 10, l: "Toiture", s: "Toiture", at: 205.81},
  {n: 11, l: "Comparaison", s: "Compare", at: 222.0},
  {n: 12, l: "Vigilance", s: "Vigilance", at: 279.6},
];
const Metro: React.FC = () => {
  const t = useT();
  const cur = STATIONS.reduce((a, x, k) => (t >= x.at ? k : a), -1);
  const sx = (k: number) => 80 + k * (800 / (STATIONS.length - 1));
  const mv = cur <= 0 ? 1 : prog(t, STATIONS[cur].at - 0.8, STATIONS[cur].at, easeInOut);
  const tx = cur < 0 ? sx(0) - 50 : cur === 0 ? sx(0) : lerp(sx(cur - 1), sx(cur), mv);
  return (
    <Abs x={60} y={1400} w={960} h={104} style={{zIndex: 30, background: 'rgba(255,255,255,0.95)', border: `4px solid ${INK}`, borderRadius: 20, boxShadow: `5px 5px 0 ${NAVY}`}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 30, height: 12, borderRadius: 6, background: `linear-gradient(90deg, ${GREEN}, ${BLUE}, ${RED}, ${ORANGE}, ${VIO}, ${TEAL})`}} />
      {STATIONS.map((x, k) => { const on = k <= cur; return <div key={x.n} style={{position: 'absolute', left: sx(k) - 18, top: 18, width: 36, height: 36, borderRadius: 18, background: on ? `radial-gradient(circle at 35% 30%, #DDEBFF, ${BLUE})` : '#fff', border: `4px solid ${on ? INK : '#9FB3CC'}`, boxSizing: 'border-box', color: on ? '#fff' : INK, fontFamily: sansFont, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: k === cur ? `0 0 18px ${BLUE}` : 'none'}}>{x.n}</div>; })}
      {STATIONS.map((x, k) => <div key={`l${k}`} style={{position: 'absolute', left: sx(k) - 66, width: 132, top: 62, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 15, color: k === cur ? BURG : DIM}}>{x.s}</div>)}
      {cur >= 0 && <Img src={staticFile('metroiso-gen/metro/rame-dessus.png')} style={{position: 'absolute', left: tx - 50, top: 18, width: 100, height: 34, filter: 'drop-shadow(0 0 8px rgba(120,180,255,0.9))'}} />}
    </Abs>
  );
};
const StationBanner: React.FC = () => {
  const t = useT();
  const r = STATIONS.find((x) => t >= x.at - 0.1 && t < x.at + 3.0);
  if (!r) return null;
  const q = prog(t, r.at - 0.1, r.at + 0.3, easeOut);
  const out = prog(t, r.at + 2.6, r.at + 3.0, easeIn);
  return (
    <Abs x={40} y={1230} w={1000} h={150} style={{zIndex: 32, opacity: 1 - out, transform: `translateY(${(1 - q) * 110}px) scale(${0.8 + 0.2 * q})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: `linear-gradient(110deg, #0B2147, ${NIGHT})`, border: `5px solid ${BLUE}`, boxShadow: `0 0 40px ${BLUE}AA`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', overflow: 'hidden'}}>
        <div style={{width: 100, height: 100, borderRadius: 50, background: `radial-gradient(circle at 35% 30%, #DDEBFF, ${BLUE} 60%, #0B2147)`, border: '5px solid #fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `rotateY(${(1 - q) * 360}deg)`}}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 12, color: '#fff'}}>STATION</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: '#fff', lineHeight: 0.9}}>{r.n}</div></div>
        <div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#9CC6FF', letterSpacing: 3}}>LIGNE SMQ · STATION {r.n} / 12</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: r.l.length > 32 ? 32 : 38, color: '#fff', lineHeight: 1.1}}>{r.l}</div></div>
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 120, left: lerp(-160, 1100, prog(t, r.at + 0.2, r.at + 1.1)), background: 'linear-gradient(90deg, transparent, rgba(200,225,255,0.5), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
    </Abs>
  );
};

/** Lettre-photo : la photo n'apparaît qu'à l'intérieur du glyphe, contour marine (charte « L'INDUCTION HSE »). */
const PhotoLetter: React.FC<{ch: string; src: string; size: number; pos?: string; ls?: number}> = ({ch, src, size, pos = 'center', ls = -4}) => (
  <div style={{position: 'relative', fontFamily: sansFont, fontWeight: 900, fontSize: size, lineHeight: 0.92, letterSpacing: ls}}>
    <span style={{position: 'absolute', left: 0, top: 0, color: 'transparent', WebkitTextStroke: `${size * 0.03}px ${NAVY}`}}>{ch}</span>
    <span style={{position: 'relative', color: 'transparent', backgroundImage: `url(${PH(src)})`, backgroundSize: 'cover', backgroundPosition: pos, WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>{ch}</span>
  </div>
);
const Watermark: React.FC<{o?: number}> = ({o = 0.05}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>{Array.from({length: 13}, (_, k) => <div key={k} style={{position: 'absolute', left: -20, top: 300 + k * 140, fontFamily: 'Arial, sans-serif', fontWeight: 500, fontSize: 150, color: `rgba(20,33,61,${o})`, whiteSpace: 'nowrap', letterSpacing: -2}}>UNIVERSNORMES</div>)}</AbsoluteFill>
);

/** Lettres-photos ANIMÉES : la photo dérive lentement à l'intérieur des glyphes + reflet qui balaie. */
const PhotoLetterAnim: React.FC<{ch: string; src: string; size: number; ls?: number; seed?: number}> = ({ch, src, size, ls = -2, seed = 0}) => {
  const t = useT();
  const px = 50 + Math.sin(t * 1.3 + seed) * 22;
  const py = 45 + Math.cos(t * 0.9 + seed) * 14;
  const sweep = ((t * 0.55 + seed * 0.3) % 1.6) - 0.3;
  return (
    <div style={{position: 'relative', fontFamily: sansFont, fontWeight: 900, fontSize: size, lineHeight: 0.92, letterSpacing: ls}}>
      <span style={{position: 'absolute', left: 0, top: 0, color: 'transparent', WebkitTextStroke: `${size * 0.03}px ${NAVY}`}}>{ch}</span>
      <span style={{position: 'relative', color: 'transparent', backgroundImage: `url(${PH(src)})`, backgroundSize: '170% auto', backgroundPosition: `${px}% ${py}%`, WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>{ch}</span>
      <span style={{position: 'absolute', left: 0, top: 0, color: 'transparent', backgroundImage: `linear-gradient(105deg, transparent ${sweep * 100 - 12}%, rgba(255,255,255,0.75) ${sweep * 100}%, transparent ${sweep * 100 + 12}%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text'}}>{ch}</span>
    </div>
  );
};

/* ═════════════ Kit néo-brutaliste (skill capsule-ui-neo-brutal) ═════════════ */
const NBK = '#111';
const ACC = '#22B573';
const nb = (bg = '#fff', sh = 8): React.CSSProperties => ({background: bg, border: `4px solid ${NBK}`, borderRadius: 18, boxShadow: `${sh}px ${sh}px 0 ${NBK}`, boxSizing: 'border-box'});
const NBadge: React.FC<{at: number; text: string; bg?: string; rot?: number; size?: number}> = ({at, text, bg = ACC, rot = -10, size = 30}) => {
  const t = useT();
  if (t < at) return null;
  const sc = spring(t, at);
  return <div style={{display: 'inline-block', background: bg, color: '#fff', border: `4px solid ${NBK}`, borderRadius: 10, padding: '4px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: size, letterSpacing: 1, transform: `rotate(${rot}deg) scale(${lerp(1.5, 1, Math.min(1, sc))})`, boxShadow: `4px 4px 0 ${NBK}`, whiteSpace: 'nowrap'}}>{text}</div>;
};
const Chip: React.FC<{at: number; ic: string; l: string; c: string}> = ({at, ic, l, c}) => {
  const t = useT();
  const on = t > at;
  return <div style={{...nb(on ? '#fff' : '#F1F1EA', 5), display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px 8px 8px', opacity: on ? 1 : 0.35, transform: `scale(${on ? Math.min(1.04, spring(t, at)) : 0.94})`}}><div style={{width: 54, height: 54, borderRadius: 12, background: on ? c : '#DDD', border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><F n={ic} size={38} /></div><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: NBK, whiteSpace: 'nowrap'}}>{l}</span>{on && <span style={{fontSize: 26, fontWeight: 900, color: ACC}}>✓</span>}</div>;
};
/* ═════════════ Outils communs ═════════════ */
type HD = [number, string[], number[]];
const headAt = (h: HD[], t: number) => h.reduce((a, x) => (t >= x[0] - 0.2 ? x : a), h[0]);
const Heads: React.FC<{h: HD[]}> = ({h}) => {
  const t = useT();
  const x = headAt(h, t);
  const len = x[1].join(' ').length;
  return <HiLine words={x[1]} mark={x[2]} at={x[0]} y={330} size={len > 26 ? 50 : len > 20 ? 56 : 62} />;
};
const fmt = (v: number) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const arcP = (r: number, a0: number, a1: number) => { const p = (a: number) => [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)]; const [x0, y0] = p(a0); const [x1, y1] = p(a1); return `M 0 0 L ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1} Z`; };
const Strk: React.FC<{at: number; c?: string}> = ({at, c = RED}) => {
  const t = useT();
  return <div style={{position: 'absolute', left: 8, right: 8, top: '50%', height: 7, background: c, borderRadius: 4, transform: `scaleX(${prog(t, at, at + 0.4)}) rotate(-3deg)`, transformOrigin: '0 50%'}} />;
};
const Row: React.FC<{at: number; ic: string; l: string; c: string; fs?: number; w?: number}> = ({at, ic, l, c, fs = 30, w}) => {
  const t = useT();
  const on = t > at;
  return <div style={{...nb('#fff', 5), boxShadow: `5px 5px 0 ${c}`, width: w, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, lineHeight: 1.1, opacity: on ? 1 : 0, transform: `translateX(${on ? (1 - Math.min(1, spring(t, at))) * -160 : 0}px)`}}><F n={ic} size={58} /><span style={{flex: 1}}>{l}</span><span style={{color: ACC}}>{t > at + 0.4 ? '✓' : ''}</span></div>;
};

/* ═════════════ Couverture ═════════════ */
const Cover: React.FC = () => {
  const t = useT();
  const out = prog(t, 2.0, 2.7, easeIn);
  if (out >= 1) return null;
  return (
    <AbsoluteFill style={{zIndex: 60, background: PAPER_CREME, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${1 + t * 0.02})`, transformOrigin: '50% 30%'}}><Pic src={IMG.cover} ic="danger" w={1080} h={820} pos="52% 30%" /></div>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${PAPER_CREME}00 0%, ${PAPER_CREME}00 24%, ${PAPER_CREME}CC 32%, ${PAPER_CREME} 37%)`}} />
      <Abs x={0} y={70} w={1080} style={{display: 'flex', justifyContent: 'flex-end', paddingRight: 50, boxSizing: 'border-box'}}><div style={{background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}><Img src={staticFile(LOGO)} style={{height: 84, display: 'block'}} /></div></Abs>
      <Abs x={0} y={590} w={1080} style={{display: 'flex', justifyContent: 'center'}}><PhotoLetterAnim ch="TECHNIQUE" src={IMG.c2} size={96} ls={2} seed={2} /></Abs>
      <Abs x={0} y={700} w={1080} style={{display: 'flex', justifyContent: 'center'}}><PhotoLetterAnim ch="STRUCTURÉE" src={IMG.c2} size={96} ls={2} seed={4} /></Abs>
      <Abs x={0} y={810} w={1080} style={{display: 'flex', justifyContent: 'center'}}><PhotoLetterAnim ch="D'ANALYSE :" src={IMG.c2} size={96} ls={2} seed={5} /></Abs>
      <Abs x={0} y={925} w={1080} style={{display: 'flex', justifyContent: 'center'}}><PhotoLetterAnim ch="SWIFT" src={IMG.c1} size={210} ls={4} /></Abs>
      <Abs x={40} y={1200} w={1000} style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10}}>{[['PÉRIMÈTRE', BLUE], ['QUESTIONS', VIO], ['SCÉNARIOS', ORANGE], ['ÉVALUATION', RED], ['MESURES', GREEN]].map(([n, c], k) => <div key={n} style={{...nb(c, 4), padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff', transform: `translateY(${(1 - Math.min(1, spring(t, 0.3 + k * 0.08))) * 60}px)`}}>{n}</div>)}</Abs>
      <Abs x={60} y={1480} w={960} h={120} style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `7px 7px 0 ${BURG}`, overflow: 'hidden'}}>
        <Tube x={30} y={34} w={900} h={24} />
        {SECT.map((x, k) => <div key={k} style={{position: 'absolute', left: 70 + k * 164 - 20, top: 26, width: 40, height: 40, borderRadius: 10, background: x.c, border: '4px solid #fff', boxSizing: 'border-box', color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{x.n}</div>)}
        <div style={{position: 'absolute', left: 140, top: 36}}><Capsule w={56} c={NAVY} /></div>
        {SECT.map((x, k) => <div key={`l${k}`} style={{position: 'absolute', left: 70 + k * 164 - 75, width: 150, top: 74, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 15, color: x.c}}>{x.g}</div>)}
      </Abs>
    </AbsoluteFill>
  );
};

const Barred: React.FC<{at: number; strk: number; text: string; fs?: number}> = ({at, strk, text, fs = 30}) => {
  const t = useT();
  if (t < at) return null;
  return <div style={{position: 'relative', display: 'inline-block', ...nb('#fff', 5), padding: '10px 18px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: DIM, transform: `scale(${pop(t, at)})`}}>{text}<Strk at={strk} /></div>;
};


/* ═════════════ Les 15 normes ═════════════ */
const Flap: React.FC<{text: string; at: number; size: number; c: string}> = ({text, at, size, c}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', gap: size * 0.08}}>
      {text.split('').map((ch, i) => {
        const land = at + 0.25 + i * 0.12;
        const done = t >= land;
        const roll = Math.floor((t - at) * 22 + i * 3);
        const shown = done ? ch : /[0-9]/.test(ch) ? String((roll % 10 + 10) % 10) : ch === ' ' ? ' ' : String.fromCharCode(65 + ((roll % 26) + 26) % 26);
        const flip = done ? Math.max(0, 1 - (t - land) * 6) : (t * 22) % 1;
        if (t < at) return <div key={i} style={{width: size * 0.66, height: size}} />;
        return (
          <div key={i} style={{position: 'relative', width: size * 0.66, height: size, borderRadius: size * 0.08, background: ch === ' ' ? 'transparent' : NIGHT, border: ch === ' ' ? 'none' : `3px solid ${NBK}`, boxShadow: ch === ' ' ? 'none' : `0 ${size * 0.06}px 0 #00000055`, overflow: 'hidden', perspective: 400}}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: size * 0.7, color: done ? (ch === ' ' ? 'transparent' : '#fff') : '#9CC6FF', transform: `rotateX(${flip * 70}deg)`, textShadow: done ? `0 0 12px ${c}` : 'none'}}>{shown}</div>
            {ch !== ' ' && <div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: '#000', opacity: 0.6}} />}
          </div>
        );
      })}
    </div>
  );
};
/** Mini tableau périodique (5 × 3) qui se remplit au fil des normes. */






/* Icônes au trait (lucide, esprit iconoir) pour une écriture « cabinet international » ; repli sur Fluent si absent. */
const LUC: Record<string, LucideIcon> = {ArrowUp, ArrowUpFromLine, Bandage, Biohazard, Boxes, CircleOff, CloudFog, CookingPot, Database, Equal, FileWarning, Home, Inbox, ShieldPlus, SlidersHorizontal, SprayCan, TrafficCone, TreePine, UserRound, Warehouse, BarChart3, Calculator, Camera, Cross, FolderCheck, LayoutList, Merge, MessageSquareWarning, PackageX, Percent, Sunrise, Atom, Cable, CircleCheck, CircleDashed, Container, FileSearch, FileX, Fuel, GitMerge, MessageCircleQuestion, MessagesSquare, OctagonX, Pointer, ArrowLeftRight, Cigarette, Diamond, HelpCircle, Languages, PersonStanding, Shapes, Square, Utensils, ArrowRight, Anchor, CircleAlert, Microscope, Coins, Clover, Dices, Gift, Bomb, Ghost, Skull, HeartCrack, Bone, Wallet, SquareCheck, ArrowDown, Weight, Wind, Gamepad2, BellOff, BatteryFull, Sofa, Mountain, Paintbrush, Folder, Waves, Cpu, Filter, Grid2x2, Printer, Undo2, Volume2, ShoppingCart, Gem, Key, ChartPie, Plane, Radar, Heart, House, Video, Shield, Flame, Landmark, Scissors, Handshake, Thermometer, ChartGantt, CloudSun, ScanSearch, Unlink, Quote, Signpost, TrendingUp, TrendingDown, Dumbbell, CalendarSync, Cog, MessageCircle, Send, Phone, MousePointerClick, FileCheck, Stamp: StampIcon, Mic, History: HistoryIcon, Timer, RotateCcw, Brain, Hourglass, Repeat2, Sparkles, Calendar, DoorOpen, UserPlus, IdCard, Route, BriefcaseMedical, Newspaper, Presentation, Image: ImageIcon, Mail, Clock, Eye, Bell, BellRing, Sprout, ThumbsUp, HandHeart, Infinity: InfinityIcon, Flag, MapPin, Link, Puzzle, Split, User, Droplets, Lightbulb, Navigation, Activity, Ear, Siren, MessageSquareText, MessageCircleOff, VolumeX, Power, OctagonAlert, Fan, Megaphone, FlaskConical, LockOpen, Ban, Repeat, Zap, UserCheck, Network, BookOpen, Workflow, Search, FileText, CircleX, ChartColumn, FolderOpen, HardHat, TriangleAlert, Target, ClipboardList, ScrollText, Lock, ShieldAlert, FireExtinguisher, Wrench, Leaf, Factory, Scale, Recycle, Gavel, ShieldCheck, Globe, Layers, BadgeCheck, CalendarDays, PenLine, Gauge, RefreshCw, CalendarClock, ListChecks, Settings2, Award, GraduationCap, Briefcase, Users, ClipboardCheck, ChartNoAxesCombined, Glasses, Hand, Footprints, Check: LCheck, CircleCheckBig, Package, Store: LStore, Rocket, Compass, Telescope, Snowflake, Shovel, Radiation, Crown, Hammer, KeyRound, Construction, Turtle, ScanEye, Car, Laptop, HeartPulse, Accessibility, Apple, Carrot, Wheat, Fish, Milk, Trash2, CircleHelp, TrainFront, Play, Music, CreditCard, Files, Trophy, Building2, Copy, Ruler, Tag: LTag, BrickWall, EyeOff, Shuffle, Swords, Droplet, Spline, Archive, Crosshair, Coffee, Unplug, Pencil, Drill, Smile, Palette, ListOrdered, Star, UtensilsCrossed, Truck,
  'agent-hse': UserCheck, danger: TriangleAlert, graphique: ChartNoAxesCombined, check: BadgeCheck, loupe: Search, chantier: HardHat, auditeur: ClipboardCheck, engrenage: Settings2, livres: BookOpen, outils: Wrench, dossier: FolderOpen};
const Ico: React.FC<{n: string; size: number; c?: string}> = ({n, size, c = INK}) => { const L = LUC[n]; return L ? <L size={size} color={c} strokeWidth={1.9} /> : <F n={n} size={size} />; };

/* ═════════════ Outils hérités des capsules « 15 méthodes » et « programme QHSE » ═════════════ */
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sp = (t: number, a: number, k = 8, w = 13) => (t < a ? 0 : Math.max(0, spring(t, a, k, w)));
const hexMix = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((j) => parseInt(a.slice(j, j + 2), 16)), pb = [1, 3, 5].map((j) => parseInt(b.slice(j, j + 2), 16));
  return `rgb(${pa.map((v, j) => Math.round(v + (pb[j] - v) * Math.max(0, Math.min(1, k)))).join(',')})`;
};
const lin = (v: number) => v;
const ACR = ['HAZID', 'APR', 'HAZOP', 'AMDEC', 'WHAT IF', 'SWIFT', 'JSA · AST', 'FTA', 'ETA', 'BOW-TIE', 'MOSAR', 'HACCP', 'LOPA', 'QRA', 'HRA'];
const MC = [ORANGE, ORANGE, BLUE, BLUE, VIO, VIO, VIO, TEAL, TEAL, TEAL, NAVY, NAVY, NAVY, GREEN, GREEN];
const ICO = ['loupe', 'clipboard', 'engrenage', 'outils', 'question', 'classeur', 'casque', 'arbre', 'feu', 'ruban', 'usine', 'pasteque', 'bouclier', 'graphique', 'cerveau'];

/** Rouleau-prisme des 15 sigles : il défile en flou de bougé puis s'arrête net sur la méthode annoncée (cadre noir, triangles jaunes). */
const Drum: React.FC<{n: number; at: number; y?: number}> = ({n, at, y = 430}) => {
  const t = useT();
  const N = ACR.length;
  const target = n - 1;
  const start = target - 24;
  const D = 1.7;
  const q = prog(t, at, at + D, lin);
  const e = 1 - Math.pow(1 - q, 3);
  const k = (t - at - D) / 0.45;
  const over = q >= 1 && k < 1 ? Math.sin(k * Math.PI) * 0.1 : 0;
  const pos = start + (target - start) * e - over;
  const speed = q < 1 ? ((target - start) * 3 * Math.pow(1 - q, 2)) / D : 0;
  const blur = Math.min(7, speed * 0.22);
  const W = 860, H = 300, IH = 118;
  const app = sp(t, at - 0.35);
  const land = q >= 1 ? Math.max(0, 1 - (t - at - D) * 2.2) : 0;
  const items: React.ReactNode[] = [];
  for (let i = Math.floor(pos) - 2; i <= Math.floor(pos) + 3; i++) {
    const rel = i - pos;
    const ang = rel * 0.62;
    if (Math.abs(ang) > 1.5) continue;
    const yy = Math.sin(ang) * H * 0.56;
    const sc = Math.max(0.02, Math.cos(ang));
    const idx = ((i % N) + N) % N;
    const on = idx === target && Math.abs(rel) < 0.5 && q > 0.9;
    items.push(
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: H / 2 - IH / 2 + yy, height: IH, transform: `scaleY(${sc})`, opacity: 0.25 + 0.75 * sc, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, background: on ? '#FFFDF3' : 'linear-gradient(180deg, #FFFFFF, #EEF0F4)', borderTop: '3px solid #D5D9E0', borderBottom: '3px solid #D5D9E0', filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: on ? MC[idx] : '#9AA3B2'}}>{String(idx + 1).padStart(2, '0')}</span>
        <span style={{fontFamily: sansFont, fontWeight: 900, fontSize: ACR[idx].length > 7 ? 80 : 96, color: on ? MC[idx] : NBK, letterSpacing: 2}}>{ACR[idx]}</span>
      </div>,
    );
  }
  return (
    <Abs x={(1080 - W) / 2} y={y} w={W} h={H} style={{transform: `scale(${app * (1 + land * 0.04)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: '#fff', border: `12px solid ${NBK}`, boxShadow: `10px 12px 0 ${MC[target]}`, overflow: 'hidden'}}>
        {items}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,12,20,0.55) 0%, rgba(10,12,20,0) 30%, rgba(10,12,20,0) 70%, rgba(10,12,20,0.55) 100%)'}} />
        {land > 0 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle, ${MC[target]}55, transparent 70%)`, opacity: land}} />}
      </div>
      {[0, 1].map((s) => <div key={s} style={{position: 'absolute', top: H / 2 - 34, [s ? 'right' : 'left']: -58, width: 0, height: 0, borderTop: '34px solid transparent', borderBottom: '34px solid transparent', [s ? 'borderRight' : 'borderLeft']: `52px solid ${YEL}`, filter: `drop-shadow(0 0 0 ${NBK}) drop-shadow(3px 3px 0 ${NBK})`}} />)}
    </Abs>
  );
};

/** Mot à initiales repérées : « [Haz]ard » → « Haz » en couleur et souligné. */
const Marked: React.FC<{w: string; c: string}> = ({w, c}) => {
  const parts = w.split(/(\[[^\]]+\])/).filter(Boolean);
  return <>{parts.map((p, k) => (p.startsWith('[') ? <span key={k} style={{color: c, textDecoration: 'underline', textDecorationThickness: 6, textUnderlineOffset: 6}}>{p.slice(1, -1)}</span> : <span key={k}>{p}</span>))}</>;
};

/** Annonce d'une méthode : rouleau → « MÉTHODE n / 15 » → sigle déployé mot à mot → traduction manuscrite. Se replie ensuite en badge. */
const Announce: React.FC<{n: number; at: number; end: number; en: [string, number][]; fr?: string; frAt?: number}> = ({n, at, end, en, fr, frAt = 0}) => {
  const t = useT();
  const c = MC[n - 1];
  const fold = prog(t, end - 0.45, end, easeInOut);
  if (fold >= 1) return null;
  return (
    <AbsoluteFill style={{transformOrigin: '90px 390px', transform: `scale(${1 - fold * 0.85})`, opacity: 1 - fold}}>
      <Drum n={n} at={at} />
      <Abs x={0} y={760} w={1080} style={{display: 'flex', justifyContent: 'center', opacity: pop(t, at + 1.5)}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: '#fff', background: NBK, padding: '8px 22px', borderRadius: 10}}>MÉTHODE {String(n).padStart(2, '0')} / 15</div>
      </Abs>
      <Abs x={50} y={840} w={980} style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 16, rowGap: 4, fontFamily: sansFont, fontWeight: 900, fontSize: en.length > 6 ? 46 : 58, lineHeight: 1.2, color: INK}}>
        {en.map(([w, wa], k) => <span key={k} style={{opacity: t > wa ? 1 : 0.08, transform: `translateY(${(1 - cl((t - wa) / 0.25)) * 16}px)`, display: 'inline-block'}}><Marked w={w} c={c} /></span>)}
      </Abs>
      {fr && t > frAt && (
        <Abs x={60} y={en.length > 6 ? 1040 : 1000} w={960} style={{textAlign: 'center'}}>
          <div style={{display: 'inline-block', position: 'relative', fontFamily: handFont, fontSize: fr.length > 40 ? 50 : 62, color: c, clipPath: `inset(0 ${(1 - prog(t, frAt, frAt + 0.9, easeOut)) * 100}% 0 0)`}}>
            {fr}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: -6, height: 8, borderRadius: 4, background: YEL, opacity: 0.7, transform: `scaleX(${prog(t, frAt + 0.6, frAt + 1.2, easeOut)})`, transformOrigin: '0 50%'}} />
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

/** Badge permanent de la méthode en cours (coin haut gauche). */
const MBadge: React.FC<{n: number; from: number}> = ({n, from}) => {
  const t = useT();
  if (t < from) return null;
  const c = MC[n - 1];
  const q = sp(t, from);
  return (
    <Abs x={36} y={398} w={420} h={62} style={{transform: `scale(${q})`, transformOrigin: '0 50%', display: 'flex', alignItems: 'center', gap: 10, zIndex: 20}}>
      <div style={{height: 56, minWidth: 56, borderRadius: 14, background: c, border: `4px solid ${NBK}`, boxShadow: `4px 4px 0 ${NBK}`, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>{String(n).padStart(2, '0')}</div>
      <div style={{height: 56, borderRadius: 14, background: '#fff', border: `4px solid ${NBK}`, boxShadow: `4px 4px 0 ${c}`, padding: '0 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: NBK, display: 'flex', alignItems: 'center', boxSizing: 'border-box', letterSpacing: 1}}>{ACR[n - 1]}</div>
    </Abs>
  );
};

type ST = [string, number, string?];
/** Schéma en ligne de métro verticale : chaque étape est une station, la capsule descend au rythme de la voix. */
const RailSteps: React.FC<{items: ST[]; c: string; y: number; h: number; at: number; fs?: number}> = ({items, c, y, h, at, fs = 42}) => {
  const t = useT();
  const n = items.length;
  const gap = h / n;
  const cur = items.reduce((a, x, k) => (t >= x[1] - 0.1 ? k : a), -1);
  const prev = Math.max(0, cur - 1);
  const mv = cur < 0 ? 0 : prog(t, items[cur][1] - 0.1, items[cur][1] + 0.4, easeInOut);
  const cy = cur < 0 ? 0 : lerp(prev * gap, cur * gap, cur === 0 ? 1 : mv) + gap / 2;
  const line = prog(t, at, at + 0.6, easeOut);
  return (
    <Abs x={60} y={y} w={960} h={h}>
      <div style={{position: 'absolute', left: 64, top: gap / 2, width: 14, height: (h - gap) * line, borderRadius: 7, background: `linear-gradient(180deg, ${c}, ${hexMix(c, '#ffffff', 0.45)})`, border: `3px solid ${NBK}`}} />
      {items.map(([l, a, ic], k) => {
        const on = t >= a - 0.1;
        const here = k === cur;
        const q = sp(t, a - 0.1);
        return (
          <div key={k} style={{position: 'absolute', left: 0, top: k * gap, height: gap, width: 960, display: 'flex', alignItems: 'center'}}>
            <div style={{position: 'absolute', left: 48, width: 46, height: 46, borderRadius: 23, background: on ? (here ? c : GREEN) : '#fff', border: `5px solid ${NBK}`, boxSizing: 'border-box', color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: here ? `0 0 0 8px ${c}44` : 'none'}}>{on && !here ? '✓' : k + 1}</div>
            <div style={{position: 'absolute', left: 130, right: 10, height: Math.min(gap - 18, 110), ...nb(here ? '#fff' : on ? '#F7FAF7' : '#fff', here ? 7 : 4), borderColor: here ? c : NBK, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', opacity: q, transform: `translateX(${(1 - q) * 120}px) scale(${here ? 1.03 : 1})`, transformOrigin: '0 50%'}}>
              {ic && <Ico n={ic} c={here ? c : INK} size={Math.min(64, gap - 46)} />}
              <span style={{fontFamily: sansFont, fontWeight: 800, fontSize: l.length > 34 ? fs - 6 : fs, color: here ? c : INK, lineHeight: 1.1, letterSpacing: -0.3}}>{l}</span>
            </div>
          </div>
        );
      })}
      {cur >= 0 && <div style={{position: 'absolute', left: 71 - 18, top: cy - 30, transform: 'rotate(90deg)'}}><Capsule w={60} c={c} /></div>}
    </Abs>
  );
};

/** Schéma en escalier : chaque marche s'empile en décalé, un casque saute de marche en marche. */
const StairSteps: React.FC<{items: ST[]; c: string; y: number; h: number; fs?: number}> = ({items, c, y, h, fs = 32}) => {
  const t = useT();
  const n = items.length;
  const gh = h / n;
  const step = (960 - 560) / Math.max(1, n - 1);
  const cur = items.reduce((a, x, k) => (t >= x[1] - 0.1 ? k : a), -1);
  const hop = cur < 0 ? 0 : prog(t, items[cur][1] - 0.1, items[cur][1] + 0.35, lin);
  const px = (k: number) => 60 + k * step + 40;
  const py = (k: number) => y + k * gh - 64;
  const hx = cur <= 0 ? px(Math.max(0, cur)) : lerp(px(cur - 1), px(cur), hop);
  const hy = cur <= 0 ? py(0) : lerp(py(cur - 1), py(cur), hop) - Math.sin(hop * Math.PI) * 70;
  return (
    <>
      {items.map(([l, a, ic], k) => {
        const q = sp(t, a - 0.1);
        const on = k <= cur;
        return (
          <Abs key={k} x={60 + k * step} y={y + k * gh} w={560} h={gh - 14} style={{...nb(on ? (k === cur ? c : '#fff') : '#fff', 6), borderColor: NBK, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', opacity: q, transform: `translateY(${(1 - q) * -80}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: k === cur ? '#fff' : c}}>{String(k + 1).padStart(2, '0')}</div>
            {ic && <Ico n={ic} c={k === cur ? '#fff' : c} size={Math.min(56, gh - 40)} />}
            <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 26 ? fs - 5 : fs, color: k === cur ? '#fff' : INK, lineHeight: 1.05}}>{l}</div>
          </Abs>
        );
      })}
      {cur >= 0 && <Abs x={hx + 380} y={hy} w={90} h={90}><F n="casque" size={84} /></Abs>}
    </>
  );
};

/** Schéma en zigzag : cartes alternées gauche / droite reliées par des flèches qui se tracent. */
const ZigSteps: React.FC<{items: ST[]; c: string; y: number; h: number; fs?: number}> = ({items, c, y, h, fs = 38}) => {
  const t = useT();
  const n = items.length;
  const gh = h / n;
  return (
    <>
      <svg width={1080} height={h + 40} style={{position: 'absolute', left: 0, top: y}}>
        {items.slice(1).map(([, a], k) => { const L = k % 2 === 0; const y0 = k * gh + gh * 0.5; const y1 = (k + 1) * gh + gh * 0.5; const p = prog(t, a - 0.5, a - 0.05, easeOut); return <path key={k} d={L ? `M 470 ${y0} C 600 ${y0}, 640 ${y1}, 610 ${y1}` : `M 610 ${y0} C 480 ${y0}, 440 ${y1}, 470 ${y1}`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} opacity={p > 0.01 ? 1 : 0} />; })}
      </svg>
      {items.map(([l, a, ic], k) => {
        const L = k % 2 === 0;
        const q = sp(t, a - 0.1);
        return (
          <Abs key={k} x={L ? 60 : 520} y={y + k * gh + 6} w={500} h={gh - 12} style={{...nb('#fff', 7), borderColor: c, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', opacity: q, transform: `translateX(${(1 - q) * (L ? -200 : 200)}px) rotate(${(1 - q) * (L ? -8 : 8)}deg)`}}>
            {ic && <Ico n={ic} c={c} size={Math.min(66, gh - 46)} />}
            <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 22 ? fs - 6 : fs, color: INK, lineHeight: 1.05}}>{l}</div>
          </Abs>
        );
      })}
    </>
  );
};

/** Point chaud sur photo : onde qui pulse + étiquette reliée par un trait. */
const Hot: React.FC<{x: number; y: number; at: number; l: string; c: string; dx?: number; dy?: number; ic?: string}> = ({x, y, at, l, c, dx = 60, dy = -70, ic}) => {
  const t = useT();
  if (t < at) return null;
  const q = sp(t, at);
  const ring = ((t - at) * 1.2) % 1;
  return (
    <>
      <div style={{position: 'absolute', left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, background: c, border: '5px solid #fff', boxShadow: `0 0 0 4px ${NBK}`, transform: `scale(${q})`}} />
      <div style={{position: 'absolute', left: x - 18 - ring * 40, top: y - 18 - ring * 40, width: 36 + ring * 80, height: 36 + ring * 80, borderRadius: '50%', border: `5px solid ${c}`, opacity: 1 - ring}} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={x} y1={y} x2={x + dx * q} y2={y + dy * q} stroke={NBK} strokeWidth={5} /></svg>
      <div style={{position: 'absolute', left: x + dx + (dx < 0 ? -10 : 0), top: y + dy - 28, transform: `translateX(${dx < 0 ? '-100%' : '0'}) scale(${q})`, transformOrigin: dx < 0 ? '100% 50%' : '0 50%', ...nb('#fff', 5), borderColor: c, padding: '5px 12px', display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: INK}}>{ic && <F n={ic} size={36} />}{l}</div>
    </>
  );
};

/** Bulle de question tapée lettre à lettre (« Que se passerait-il si… »). */
const QBubble: React.FC<{at: number; text: string; x: number; y: number; w: number; c: string; side?: 'l' | 'r'; dur?: number; fs?: number}> = ({at, text, x, y, w, c, side = 'l', dur = 1.4, fs = 34}) => {
  const t = useT();
  if (t < at) return null;
  const q = sp(t, at);
  const nch = Math.floor(text.length * prog(t, at + 0.1, at + dur, lin));
  return (
    <Abs x={x} y={y} w={w} style={{transform: `scale(${q})`, transformOrigin: side === 'l' ? '0 100%' : '100% 100%'}}>
      <div style={{position: 'relative', ...nb('#fff', 6), borderColor: c, borderRadius: 28, padding: '18px 24px', fontFamily: sansFont, fontWeight: 800, fontSize: fs, lineHeight: 1.2, color: INK}}>
        {text.slice(0, nch)}<span style={{opacity: nch < text.length && Math.floor(t * 4) % 2 ? 1 : 0, color: c}}>▌</span>
        <div style={{position: 'absolute', bottom: -26, [side === 'l' ? 'left' : 'right']: 40, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderTop: `26px solid ${c}`}} />
      </div>
    </Abs>
  );
};

/** Grille des 15 méthodes : tuiles qui se retournent en cascade ; `hi` met certaines tuiles en avant. */
const Grid15: React.FC<{at: number; y: number; x?: number; hi?: (k: number, t: number) => number; dim?: number; check?: (k: number, t: number) => boolean}> = ({at, y, x = 60, hi, dim = 0, check}) => {
  const t = useT();
  return (
    <Abs x={x} y={y} w={960} h={600}>
      {ACR.map((a, k) => {
        const col = k % 5, row = Math.floor(k / 5);
        const d = at + (col + row) * 0.07;
        const f = prog(t, d, d + 0.45, easeOut);
        const h = hi ? hi(k, t) : 0;
        const ok = check ? check(k, t) : false;
        return (
          <div key={k} style={{position: 'absolute', left: col * 192, top: row * 196, width: 178, height: 180, perspective: 900}}>
            <div style={{width: '100%', height: '100%', transform: `rotateY(${(1 - f) * 180}deg) scale(${1 + h * 0.08})`, opacity: f > 0.5 ? 1 - dim * (1 - h) : 0, ...nb(h > 0.5 ? MC[k] : '#fff', 5), borderColor: NBK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: h > 0.5 ? `0 0 26px ${MC[k]}, 5px 5px 0 ${NBK}` : `5px 5px 0 ${NBK}`}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: h > 0.5 ? '#fff' : MC[k]}}>{String(k + 1).padStart(2, '0')}</div>
              <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: a.length > 7 ? 26 : a.length > 5 ? 32 : 38, color: h > 0.5 ? '#fff' : NBK, textAlign: 'center', lineHeight: 1}}>{a}</div>
              {ok && <div style={{position: 'absolute', right: -12, top: -12, width: 48, height: 48, borderRadius: 24, background: GREEN, border: `4px solid ${NBK}`, color: '#fff', fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>}
            </div>
          </div>
        );
      })}
    </Abs>
  );
};

/** Transition « rame plein cadre » : la rame surgit du tunnel, fonce vers la caméra et ouvre la méthode suivante. */
const RameWipe: React.FC<{at: number; n: number}> = ({at, n}) => {
  const t = useT();
  const k = t - at;
  if (k < 0 || k > 1.5) return null;
  const z = prog(t, at, at + 1.0, easeIn);
  const fl = Math.max(0, 1 - Math.abs(k - 1.0) * 4);
  const bg = prog(t, at, at + 0.2) * (1 - prog(t, at + 1.05, at + 1.45, easeOut));
  return (
    <AbsoluteFill style={{zIndex: 36, pointerEvents: 'none'}}>
      <AbsoluteFill style={{opacity: bg, background: `radial-gradient(circle at 540px 860px, #1B2A4A 0%, ${NIGHT} 55%, #05070C 100%)`}} />
      <AbsoluteFill style={{opacity: bg}}>{Array.from({length: 28}, (_, j) => { const a = (j / 28) * Math.PI * 2 + j; const r0 = 80 + ((k * 900 + j * 97) % 700); return <div key={j} style={{position: 'absolute', left: 540 + Math.cos(a) * r0, top: 860 + Math.sin(a) * r0, width: 4 + (r0 / 700) * 10, height: 60 + r0 * 0.4, background: j % 3 ? '#7FB2FF' : '#fff', opacity: 0.55, borderRadius: 4, transform: `rotate(${(a * 180) / Math.PI + 90}deg)`, transformOrigin: '50% 0'}} />; })}</AbsoluteFill>
      <div style={{position: 'absolute', left: 540, top: 860, width: 700, height: 707, marginLeft: -350, marginTop: -353, transform: `scale(${lerp(0.08, 4.2, z)})`, opacity: bg}}><Img src={staticFile('metroiso-gen/metro/rame-face.png')} style={{width: 700, height: 707}} /></div>
      <Abs x={0} y={1180} w={1080} style={{textAlign: 'center', opacity: bg * (1 - z), fontFamily: MONO, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: '#9CC6FF'}}>PROCHAINE STATION · {String(n).padStart(2, '0')}</Abs>
      <AbsoluteFill style={{background: '#fff', opacity: fl}} />
    </AbsoluteFill>
  );
};

/** Carte photo encadrée néo-brutale avec zoom lent (Ken Burns) et étiquette. */
const Photo: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; c: string; pos?: string; tag?: string; children?: React.ReactNode; z0?: number}> = ({src, x, y, w, h, at, c, pos = 'center', tag, children, z0 = 1.04}) => {
  const t = useT();
  const q = sp(t, at);
  return (
    <Abs x={x} y={y} w={w} h={h} style={{...nb('#fff', 8), borderColor: NBK, overflow: 'hidden', transform: `scale(${0.85 + 0.15 * q}) rotate(${(1 - q) * -4}deg)`, opacity: cl(q * 1.5)}}>
      <Img src={PH(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z0 + (t - at) * 0.012})`}} />
      {children}
      {tag && <div style={{position: 'absolute', left: 18, top: 18}}><NBadge at={at + 0.3} text={tag} bg={c} rot={-2} size={26} /></div>}
    </Abs>
  );
};

/** Chariot élévateur dessiné (l'icône « chariot » du jeu Fluent est un caddie). */
const Forklift: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={150 * s} height={110 * s} viewBox="0 0 150 110">
    <rect x={18} y={42} width={74} height={44} rx={8} fill={YEL} stroke={NBK} strokeWidth={5} />
    <path d="M 34 42 L 40 14 L 76 14 L 80 42" fill="none" stroke={NBK} strokeWidth={5} />
    <rect x={96} y={4} width={10} height={86} fill="#5B6472" stroke={NBK} strokeWidth={3} />
    <rect x={104} y={78} width={44} height={8} fill="#5B6472" stroke={NBK} strokeWidth={3} />
    <circle cx={38} cy={92} r={13} fill={NBK} /><circle cx={80} cy={92} r={13} fill={NBK} />
    <circle cx={38} cy={92} r={5} fill="#C9D2DF" /><circle cx={80} cy={92} r={5} fill="#C9D2DF" />
  </svg>
);

/** Éclair de gyrophare rouge / bleu sur tout l'écran (0,9 s). */
const GyroFlash: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const q = (t - at) / 0.9;
  if (q < 0 || q > 1) return null;
  const a = Math.sin(q * Math.PI);
  return <AbsoluteFill style={{zIndex: 70, pointerEvents: 'none', opacity: a * 0.6, background: `radial-gradient(circle at ${50 + 45 * Math.cos(q * 12)}% 10%, rgba(224,56,62,0.85), transparent 45%), radial-gradient(circle at ${50 - 45 * Math.cos(q * 12)}% 10%, rgba(31,111,209,0.85), transparent 45%)`}} />;
};

/* ═════════════ Outils repris du film ISO 45001 (carrousel cylindrique, tampon, flèche, avatar) ═════════════ */
const wn = (t: number, a: number, b: number, f = 0.3) => prog(t, a, a + f) * (1 - prog(t, b - f, b));
const CAP: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase'};
const STAGE: React.CSSProperties = {background: 'radial-gradient(120% 90% at 50% 30%, #2A251E 0%, #16130F 60%, #0B0A08 100%)', border: `5px solid ${NBK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${NBK}`, overflow: 'hidden'};
const SCAN: React.CSSProperties = {position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 6px)', pointerEvents: 'none'};
const RING_ISO = ['promo/audit-reunion.jpg', 'promo/hse-machine.jpg', 'rhse-gen/prevention.jpg', 'promo/terrain-controle.jpg', 'sysqsse-gen/sante.jpg', 'promo/participants.jpg', 'rhse-gen/responsable.jpg', 'principes-gen/chef-projet.jpg'];

/**
 * Carrousel cylindrique 3D — l'« effet rotatif » de la capture : cartes-photos posées à l'intérieur d'un cylindre et
 * vues depuis son centre. Les deux cartes de face sont grandes, celles des bords fuient en perspective ; reflet au sol,
 * ombrage selon l'angle, entrée en vrille puis rotation lente continue.
 */
const Ring3D: React.FC<{imgs: string[]; at: number; w: number; h: number; cw?: number; ch?: number; R?: number; zr?: number; speed?: number; persp?: number; cy?: number; frame?: string}> = ({imgs, at, w, h, cw = 380, ch = 270, R = 560, zr = 300, speed = 16, persp = 1000, cy = 0.42, frame = '#fff'}) => {
  const t = useT();
  const N = imgs.length;
  const step = 360 / N;
  const app = Math.min(1, sp(t, at, 7, 14));
  const k = Math.max(0, t - at);
  const rot = step / 2 - k * speed - (1 - app) * 70;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, perspective: persp, perspectiveOrigin: `50% ${cy * 100}%`, overflow: 'hidden', opacity: cl(app * 1.6)}}>
      <div style={{position: 'absolute', left: w / 2, top: h * cy, transformStyle: 'preserve-3d', transform: `translateZ(${zr * app}px) rotateY(${rot}deg)`}}>
        {imgs.map((src, i) => {
          const a = ((((i * step + rot) % 360) + 540) % 360) - 180;
          const dark = cl((Math.abs(a) - 25) / 70) * 0.7;
          return (
            <div key={i} style={{position: 'absolute', left: -cw / 2, top: -ch / 2, width: cw, height: ch, transform: `rotateY(${i * step}deg) translateZ(${-R}px)`, backfaceVisibility: 'hidden'}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `6px solid ${frame}`, boxShadow: '0 24px 50px rgba(0,0,0,0.55)', background: '#222'}}>
                <Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                <div style={{position: 'absolute', inset: 0, background: `rgba(10,8,6,${dark})`}} />
                <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 35%)'}} />
              </div>
              <div style={{position: 'absolute', left: 0, top: ch + 16, width: cw, height: ch, borderRadius: 22, overflow: 'hidden', transform: 'scaleY(-1)', opacity: 0.3 * (1 - dark), WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 55%)', maskImage: 'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 55%)'}}>
                <Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Avatar rond à pictogramme (direction, opérateur, travailleurs). */
const Avatar: React.FC<{ic: string; c: string; size?: number; label?: string; shake?: number; mute?: number}> = ({ic, c, size = 150, label, shake = 0, mute = 0}) => {
  const t = useT();
  const dx = shake * Math.sin(t * 70) * 6;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, transform: `translateX(${dx}px)`}}>
      <div style={{position: 'relative', width: size, height: size, borderRadius: size / 2, background: '#fff', border: `5px solid ${NBK}`, boxShadow: `6px 6px 0 ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Ico n={ic} size={size * 0.52} c={c} />
        {mute > 0 && <div style={{position: 'absolute', right: -size * 0.12, top: -size * 0.12, width: size * 0.46, height: size * 0.46, borderRadius: '50%', background: RED, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mute})`}}><Ico n="MessageCircleOff" size={size * 0.26} c="#fff" /></div>}
      </div>
      {label && <div style={{...CAP, fontSize: Math.max(15, size * 0.12), color: INK, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
};

/** Tampon qui s'abat (échelle 2,4 → 1, rebond) ; renvoie aussi l'intensité de secousse pour l'écran. */
const slamK = (t: number, at: number) => (t < at ? 0 : Math.max(0, 1 - (t - at) / 0.45));
const SlamTag: React.FC<{at: number; text: string; c: string; rot?: number; size?: number; ic?: string}> = ({at, text, c, rot = -8, size = 54, ic}) => {
  const t = useT();
  if (t < at - 0.12) return null;
  const q = prog(t, at - 0.12, at, easeIn);
  const bounce = t > at ? Math.sin(Math.min(1, (t - at) / 0.3) * Math.PI) * 0.06 : 0;
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: c, color: '#fff', border: `6px solid ${NBK}`, borderRadius: 14, padding: '10px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: size, letterSpacing: 3, boxShadow: `8px 8px 0 ${NBK}`, transform: `rotate(${rot}deg) scale(${lerp(2.4, 1, q) + bounce})`, opacity: cl(q * 2), whiteSpace: 'nowrap'}}>{ic && <Ico n={ic} size={size} c="#fff" />}{text}</div>
  );
};

/** Flèche SVG qui se trace (stroke-dasharray). */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; at: number; c: string; dur?: number; dash?: boolean; w?: number}> = ({x1, y1, x2, y2, at, c, dur = 0.6, dash, w = 10}) => {
  const t = useT();
  const p = prog(t, at, at + dur, easeOut);
  if (p <= 0) return null;
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = x1 + (x2 - x1) * p, hy = y1 + (y2 - y1) * p;
  const hs = w * 3.2;
  const pts = [[hx, hy], [hx - hs * Math.cos(ang - 0.45), hy - hs * Math.sin(ang - 0.45)], [hx - hs * Math.cos(ang + 0.45), hy - hs * Math.sin(ang + 0.45)]].map((q) => q.join(',')).join(' ');
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 1.6} ${w * 1.8}` : `${L} ${L}`} />
      <polygon points={pts} fill={c} />
    </svg>
  );
};


/** Carte « puce » à icône (apparition à ressort). */
const Pill2: React.FC<{at: number; ic: string; l: string; c: string; fs?: number; w?: number}> = ({at, ic, l, c, fs = 30, w}) => {
  const t = useT();
  if (t < at - 0.05) return null;
  const q = Math.min(1, sp(t, at));
  return (
    <div style={{...nb('#fff', 6), borderColor: NBK, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', width: w, opacity: cl(q * 1.5), transform: `translateY(${(1 - q) * 40}px) scale(${0.85 + 0.15 * q})`}}>
      <div style={{width: 62, height: 62, borderRadius: 14, background: `${c}1A`, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={38} c={c} /></div>
      <span style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: INK, lineHeight: 1.08}}>{l}</span>
    </div>
  );
};

/* ═════════════ Outils de scène ═════════════ */
const Ph: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const t = useT();
  if (t < a - 0.02 || t > b) return null;
  const o = pop(t, a, 0.35) * (1 - prog(t, b - 0.3, b, easeIn));
  /* caméra : Ken Burns lent par séquence + petit zoom avant sur chaque impact */
  const hs = SW_SCENE.filter((h) => h >= a - 0.05 && h <= b);
  let h0 = a, h1 = b, idx = 0;
  hs.forEach((h, i) => { if (t >= h) { h0 = h; idx = i; h1 = i + 1 < hs.length ? hs[i + 1] : b; } });
  const kb = prog(t, h0, h1, easeInOut);
  const dir = idx % 2 ? -1 : 1;
  const punch = SW_IMPACT.reduce((m, at) => Math.max(m, t >= at && t < at + 0.7 ? Math.sin(Math.min(1, (t - at) / 0.12) * Math.PI / 2) * (1 - prog(t, at + 0.12, at + 0.7, easeOut)) : 0), 0);
  const sc = 1 + 0.03 * kb + 0.035 * punch;
  const tx = dir * lerp(-8, 8, kb), ty = lerp(6, -6, kb);
  return <AbsoluteFill style={{opacity: o, transform: `translate(${tx}px, ${ty}px) scale(${sc})`, transformOrigin: '540px 900px'}}>{children}</AbsoluteFill>;
};
const TChip: React.FC<{at: number; l: string; c: string; fs?: number; ic?: string; fill?: boolean}> = ({at, l, c, fs = 32, ic, fill}) => {
  const t = useT();
  const q = t > at ? Math.min(1, sp(t, at, 9, 13)) : 0;
  return <div style={{...nb(fill ? c : '#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${fill ? NBK : c}`, display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 22px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: fill ? '#fff' : INK, transform: `scale(${q})`, opacity: t > at ? 1 : 0, whiteSpace: 'nowrap'}}>{ic && <Ico n={ic} size={fs * 1.3} c={fill ? '#fff' : c} />}{l}</div>;
};
const Row3: React.FC<{y: number; children: React.ReactNode; gap?: number}> = ({y, children, gap = 20}) => <Abs x={60} y={y} w={960} style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap}}>{children}</Abs>;
const SlamCard: React.FC<{at: number; lines: string[]; c: string; rot?: number; size?: number}> = ({at, lines, c, rot = -4, size = 60}) => {
  const t = useT();
  if (t < at - 0.12) return null;
  const q = prog(t, at - 0.12, at, easeIn);
  const bounce = t > at ? Math.sin(Math.min(1, (t - at) / 0.3) * Math.PI) * 0.05 : 0;
  return <div style={{display: 'inline-block', background: c, color: '#fff', border: `7px solid ${NBK}`, borderRadius: 18, padding: '18px 34px', boxShadow: `10px 10px 0 ${NBK}`, transform: `rotate(${rot}deg) scale(${lerp(2.4, 1, q) + bounce})`, opacity: cl(q * 2), fontFamily: sansFont, fontWeight: 900, fontSize: size, lineHeight: 1.05, letterSpacing: 2, textAlign: 'center'}}>{lines.map((l, k) => <div key={k}>{l}</div>)}</div>;
};


/* ═════════════ Repris du film des sigles : révélation à l'encre, définition mot à mot, pastille d'axe, bandeau ═════════════ */
const par = (pos: string) => { const v = pos.split(' ').map((x) => (x === 'center' ? 50 : parseFloat(x))); const f = (n: number) => (n < 34 ? 'Min' : n > 66 ? 'Max' : 'Mid'); return `x${f(v[0] ?? 50)}Y${f(v[1] ?? v[0] ?? 50)} slice`; };
const ZInk: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; c: string; pos?: string; tag?: string; dur?: number}> = ({src, x, y, w, h, at, c, pos = 'center', tag, dur = 1.1}) => {
  const t = useT();
  if (t < at) return null;
  const id = `ink${Math.round(x)}${Math.round(y)}${Math.round(at * 10)}`;
  const blobs = Array.from({length: 11}, (_, k) => ({cx: w * (0.15 + 0.7 * random(`${id}x${k}`)), cy: h * (0.15 + 0.7 * random(`${id}y${k}`)), r: Math.max(w, h) * (0.25 + 0.35 * random(`${id}r${k}`)), d: k * 0.06}));
  const z = 1.06 + (t - at) * 0.01;
  return (
    <Abs x={x} y={y} w={w} h={h} style={{...nb('#fff', 8), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><clipPath id={id}>{blobs.map((b, k) => <circle key={k} cx={b.cx} cy={b.cy} r={b.r * prog(t, at + b.d, at + b.d + dur, easeOut)} />)}</clipPath></defs>
        <image href={PH(src)} x={-w * (z - 1) / 2} y={-h * (z - 1) / 2} width={w * z} height={h * z} preserveAspectRatio={par(pos)} clipPath={`url(#${id})`} />
        {blobs.slice(0, 5).map((b, k) => { const q = prog(t, at + b.d, at + b.d + dur, easeOut); return q < 1 ? <circle key={k} cx={b.cx} cy={b.cy} r={b.r * q} fill="none" stroke={c} strokeWidth={10 * (1 - q)} opacity={0.6 * (1 - q)} /> : null; })}
      </svg>
      {tag && <div style={{position: 'absolute', left: 18, top: 18}}><NBadge at={at + 0.4} text={tag} bg={c} rot={-2} size={26} /></div>}
    </Abs>
  );
};

const ZTicker: React.FC<{y: number; at: number; text: string; rot?: number; c?: string; out?: number}> = ({y, at, text, rot = -6, c = YEL, out = 1e9}) => {
  const t = useT();
  if (t < at) return null;
  const q = prog(t, at, at + 0.5, easeOut) * (1 - prog(t, out - 0.4, out, easeIn));
  const shift = ((t - at) * 260) % 700;
  return (
    <div style={{position: 'absolute', left: -200, top: y, width: 1480, height: 96, transform: `rotate(${rot}deg) translateX(${(1 - q) * -1500}px)`, background: c, borderTop: `10px solid ${NBK}`, borderBottom: `10px solid ${NBK}`, overflow: 'hidden', boxShadow: '0 14px 30px rgba(0,0,0,0.25)', zIndex: 6}}>
      <div style={{position: 'absolute', inset: 0, background: `repeating-linear-gradient(45deg, ${NBK} 0 18px, transparent 18px 46px)`, opacity: 0.12}} />
      <div style={{position: 'absolute', left: -shift, top: 0, height: 76, display: 'flex', alignItems: 'center', gap: 40, whiteSpace: 'nowrap', fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: NBK, letterSpacing: 4}}>
        {Array.from({length: 8}, (_, k) => <span key={k}>⚠ {text}</span>)}
      </div>
    </div>
  );
};

const ZAxis: React.FC<{l: string; name: string; c: string; at: number; x?: number; y?: number}> = ({l, name, c, at, x = 60, y = 470}) => {
  const t = useT();
  const q = Math.min(1, sp(t, at, 9, 13));
  return (
    <Abs x={x} y={y} style={{display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${q})`, transformOrigin: '0 50%', opacity: t > at ? 1 : 0}}>
      <div style={{width: 70, height: 70, borderRadius: 16, background: c, border: `4px solid ${NBK}`, boxShadow: `4px 4px 0 ${NBK}`, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{l}</div>
      <div style={{...nb('#fff', 5), borderColor: NBK, boxShadow: `5px 5px 0 ${c}`, padding: '8px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: INK}}>{name}</div>
    </Abs>
  );
};
/** Définition écrite mot à mot au rythme de la voix. */
const ZDef: React.FC<{text: string; a: number; e: number; x?: number; y: number; w?: number; fs?: number; c?: string}> = ({text, a, e, x = 60, y, w = 960, fs = 40, c = INK}) => {
  const t = useT();
  const words = text.split(' ');
  const tot = words.reduce((s0, ww) => s0 + ww.length + 1, 0);
  let acc = 0;
  return (
    <Abs x={x} y={y} w={w} style={{display: 'flex', flexWrap: 'wrap', columnGap: fs * 0.28, rowGap: 2}}>
      {words.map((ww, k) => { const at = a + ((e - a) * acc) / tot - 0.1; acc += ww.length + 1; const p = Math.min(1, spring(t, at, 11, 16)); return <span key={k} style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, lineHeight: 1.15, color: c, opacity: t >= at ? 1 : 0, transform: `translateY(${(1 - p) * 26}px)`, display: 'inline-block'}}>{ww}</span>; })}
    </Abs>
  );
};

/* ═════════════ Palette : inductives (rouge) / déductives (orange) ═════════════ */
Object.assign(LUC, {ArrowRight});
const CI = '#E04E3C', CD = '#E8901E';
const METH: [string, string, number][] = [['APR', 'Analyse préliminaire des risques', 29.3], ['Arbre des conséquences', 'Arbre des conséquences', 31.6], ['AMDE', 'Modes de défaillance et effets', 33.3], ['AMDEC', 'AMDE + criticité', 34.2], ['HAZOP', 'Étude des dangers et de l’opérabilité', 35.4], ['Nœud papillon', 'Causes · événement · conséquences', 37.6], ['MADS-MOSAR', 'Méthode d’analyse des risques', 39.5]];

/* ═════════════ 1. Texte qui court sur une trajectoire circulaire ═════════════ */
const JCirText: React.FC<{cx: number; cy: number; R: number; at: number; text: string; c: string}> = ({cx, cy, R, at, text, c}) => {
  const t = useT();
  const app = pop(t, at, 0.6);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: app}}>
      <defs><path id="cirp" d={`M ${cx} ${cy} m ${-R} 0 a ${R} ${R} 0 1 1 ${2 * R} 0 a ${R} ${R} 0 1 1 ${-2 * R} 0`} /></defs>
      <circle cx={cx} cy={cy} r={R - 40} fill="#fff" stroke={NBK} strokeWidth={8} />
      <circle cx={cx} cy={cy} r={R + 34} fill="none" stroke={c} strokeWidth={4} strokeDasharray="6 12" />
      <g transform={`rotate(${(t - at) * 40} ${cx} ${cy})`}><text fontFamily={sansFont} fontWeight={900} fontSize={46} fill={NBK} letterSpacing={6}><textPath href="#cirp">{text}</textPath></text></g>
    </svg>
  );
};

/* ═════════════ 2. Miroir : l'approche inductive se reflète en approche déductive ═════════════ */
const JMirror: React.FC<{a: number; b: number; y: number}> = ({a, b, y}) => {
  const t = useT();
  const qa = Math.min(1, sp(t, a, 8, 12)), fb = prog(t, b - 0.1, b + 0.5, easeInOut);
  const sweep = prog(t, b - 0.4, b + 0.3, lin);
  const card = (l: string, c: string, dir: number): React.ReactNode => <div style={{width: 440, height: 300, ...nb('#fff', 8), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 56, color: c}}>{l}</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: NBK}}>{dir > 0 ? 'C → E' : 'E → C'}</div><div style={{...CAP, fontSize: 20, color: DIM}}>{dir > 0 ? 'causes vers effets' : 'effets vers causes'}</div></div>;
  return (
    <>
      <Abs x={60} y={y} w={440} h={300} style={{transform: `scale(${qa})`}}>{card('Inductives', CI, 1)}</Abs>
      <div style={{position: 'absolute', left: 536, top: y - 40, width: 8, height: 380, background: `linear-gradient(180deg, transparent, ${NAVY}, transparent)`}} />
      {sweep > 0 && sweep < 1 && <div style={{position: 'absolute', left: 520, top: y - 40 + 380 * sweep - 40, width: 40, height: 80, background: 'radial-gradient(circle, #fff, transparent 70%)'}} />}
      <Abs x={580} y={y} w={440} h={300} style={{transform: `perspective(1000px) rotateY(${(1 - fb) * -90}deg)`, transformOrigin: '0 50%', opacity: fb > 0 ? 1 : 0}}>{card('Déductives', CD, -1)}</Abs>
    </>
  );
};

/* ═════════════ 3. Pendule de Newton : la cause frappe, l'effet s'envole ═════════════ */
const JNewton: React.FC<{cx: number; y: number; at: number; hit: number; c: string}> = ({cx, y, at, hit, c}) => {
  const t = useT();
  const L = 300, r = 46, n = 5;
  const k = t - hit;
  const amp = 38;
  let a0 = 0, a4 = 0;
  if (t < hit) a0 = -amp * prog(t, at + 0.3, hit - 0.6, easeOut) * (t > hit - 0.6 ? Math.cos(((t - (hit - 0.6)) / 0.6) * Math.PI / 2) : 1);
  else { const ph = (k * 1.6) % 2; const damp = Math.exp(-k * 0.35); if (ph < 1) a4 = amp * Math.sin(ph * Math.PI) * damp; else a0 = -amp * Math.sin((ph - 1) * Math.PI) * damp; }
  const ball = (i: number, ang: number): React.ReactNode => { const px = cx + (i - 2) * 2 * r; const rad = (ang * Math.PI) / 180; const bx = px + Math.sin(rad) * L, by = y + Math.cos(rad) * L; return <g key={i}><line x1={px} y1={y} x2={bx} y2={by} stroke="#5B6472" strokeWidth={4} /><circle cx={bx} cy={by} r={r} fill={`url(#nb${i === 0 ? 'c' : i === 4 ? 'e' : 'm'})`} stroke={NBK} strokeWidth={4} /></g>; };
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <defs>
        <radialGradient id="nbm" cx="35%" cy="35%"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor="#8A96A8" /></radialGradient>
        <radialGradient id="nbc" cx="35%" cy="35%"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor={c} /></radialGradient>
        <radialGradient id="nbe" cx="35%" cy="35%"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor={NAVY} /></radialGradient>
      </defs>
      <rect x={cx - 280} y={y - 26} width={560} height={22} rx={10} fill={NBK} />
      {Array.from({length: n}, (_, i) => ball(i, i === 0 ? a0 : i === 4 ? a4 : 0))}
      {k > 0 && k < 0.25 && <circle cx={cx - r} cy={y + L} r={30 + k * 300} fill="none" stroke={YEL} strokeWidth={6} opacity={1 - k * 4} />}
    </svg>
  );
};

/* ═════════════ 4. Mèche allumée : trois départs possibles, la flamme court jusqu'à l'accident ═════════════ */
const fusePt = (u: number): [number, number] => { const x = 120 + u * 780; const y = 1000 - Math.sin(u * Math.PI * 2.2) * 120 - u * 160; return [x, y]; };
const JFuse: React.FC<{at: number; starts: [string, number][]; burn: [number, number]; c: string}> = ({at, starts, burn, c}) => {
  const t = useT();
  const p = prog(t, burn[0], burn[1], lin);
  const pts = Array.from({length: 81}, (_, i) => fusePt(i / 80));
  const burnt = pts.slice(0, Math.max(1, Math.floor(80 * p) + 1));
  const [hx, hy] = fusePt(p);
  const boom = t > burn[1] ? Math.min(1, (t - burn[1]) / 0.5) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke="#C8A86B" strokeWidth={14} strokeLinecap="round" strokeDasharray="2 10" />
        <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke="#8A6A44" strokeWidth={8} strokeLinecap="round" />
        {p > 0 && <polyline points={burnt.map((q) => q.join(',')).join(' ')} fill="none" stroke="#2B2B2B" strokeWidth={10} strokeLinecap="round" />}
        {p > 0 && p < 1 && <><circle cx={hx} cy={hy} r={18 + Math.sin(t * 40) * 4} fill="#FFD27A" style={{filter: 'drop-shadow(0 0 16px #FF7A1F)'}} />{Array.from({length: 7}, (_, k) => <circle key={k} cx={hx + (random(`fz${k}${Math.floor(t * 25)}`) - 0.5) * 60} cy={hy + (random(`fy${k}${Math.floor(t * 25)}`) - 0.5) * 60} r={4} fill="#FFB020" />)}</>}
      </svg>
      {starts.map(([l, a], k) => { const [x, y] = fusePt(k * 0.08); const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: x - 40 + k * 10, top: y - 160 - k * 70, ...nb('#fff', 5), borderColor: NBK, boxShadow: `5px 5px 0 ${c}`, padding: '8px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK, transform: `scale(${q})`, transformOrigin: '0 100%', whiteSpace: 'nowrap'}}>🔥 {l}</div>; })}
      <div style={{position: 'absolute', left: 860, top: 640, width: 160, height: 160, borderRadius: 80, background: NBK, border: `6px solid ${NBK}`, transform: `scale(${1 - boom})`, opacity: 1 - boom, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="TriangleAlert" size={80} c={YEL} /></div>
      {boom > 0 && <><div style={{position: 'absolute', left: 940 - 260 * boom, top: 720 - 260 * boom, width: 520 * boom, height: 520 * boom, borderRadius: '50%', background: `radial-gradient(circle, #FFF6C2 0%, #FFB020 35%, ${c} 60%, transparent 72%)`, opacity: 1 - boom * 0.6}} /><Abs x={0} y={1160} w={1080} style={{display: 'flex', justifyContent: 'center'}}><SlamTag at={burn[1]} text="ACCIDENT" c={c} size={60} rot={-4} /></Abs></>}
    </>
  );
};

/* ═════════════ 5. Onde de choc à aberration chromatique (+ secousse) ═════════════ */
const JShock: React.FC<{at: number; cx: number; cy: number}> = ({at, cx, cy}) => {
  const t = useT();
  const k = (t - at) / 1.0;
  if (k < 0 || k > 1) return null;
  const r = 40 + k * 900;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 8}}>
      {[['rgba(255,0,60,0.7)', -8], ['rgba(0,220,255,0.7)', 8], ['rgba(255,255,255,0.9)', 0]].map(([col, dx], i) => <div key={i} style={{position: 'absolute', left: cx - r + (dx as number) * (1 - k), top: cy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: `${14 * (1 - k)}px solid ${col}`, opacity: 1 - k}} />)}
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(0, 0.6 - k * 3)}} />
    </AbsoluteFill>
  );
};

/* ═════════════ 6. Arbre qui se ramifie (vers le bas : conséquences ; vers le haut : racines des causes) ═════════════ */
type TN = [string, number];
const JTree: React.FC<{cx: number; y: number; at: number; root: string; kids: TN[]; c: string; up?: boolean; h?: number; spread?: number; kw?: number; fs?: number}> = ({cx, y, at, root, kids, c, up, h = 420, spread = 330, kw = 300, fs = 28}) => {
  const t = useT();
  const n = kids.length;
  const dir = up ? -1 : 1;
  const rootQ = Math.min(1, sp(t, at, 8, 12));
  const ky = y + dir * h;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {kids.map(([, a], i) => { const kx = cx + (i - (n - 1) / 2) * spread; const p = prog(t, a - 0.3, a + 0.4, easeOut); const d = `M ${cx} ${y} C ${cx} ${y + dir * h * 0.5}, ${kx} ${y + dir * h * 0.4}, ${kx} ${ky}`; return <g key={i}>{up && [0, 1].map((s) => <path key={s} d={`M ${kx} ${ky} q ${(s ? 1 : -1) * 60} ${-60} ${(s ? 1 : -1) * 90} ${-130}`} fill="none" stroke="#7A4A22" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${prog(t, a + 0.3, a + 0.9)} 1`} />)}<path d={d} fill="none" stroke={up ? '#7A4A22' : c} strokeWidth={up ? 16 * (1 - 0.5 * p) + 6 : 8} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />{!up && <polygon points={`${kx - 14},${ky - 24} ${kx + 14},${ky - 24} ${kx},${ky - 4}`} fill={c} opacity={p > 0.95 ? 1 : 0} />}</g>; })}
      </svg>
      <div style={{position: 'absolute', left: cx - 160, top: y - 45, width: 320, height: 90, ...nb(up ? CD : YEL, 7), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: up ? '#fff' : NBK, transform: `scale(${rootQ})`, textAlign: 'center', lineHeight: 1.05, zIndex: 3}}>{root}</div>
      {kids.map(([l, a], i) => { const kx = cx + (i - (n - 1) / 2) * spread; const q = t > a ? Math.min(1, sp(t, a + 0.2, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: kx - kw / 2, top: ky + (up ? -70 : 0), width: kw, minHeight: 70, ...nb('#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${up ? CD : c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 12px', boxSizing: 'border-box', fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: INK, textAlign: 'center', transform: `scale(${q})`, zIndex: 3}}>{l}</div>; })}
    </>
  );
};

/* ═════════════ 7. Accordéon : chaque méthode citée déplie un nouveau panneau ═════════════ */
const JAccordion: React.FC<{x: number; y: number; w: number; rowH: number; items: [string, string, number][]; c: string}> = ({x, y, w, rowH, items, c}) => {
  const t = useT();
  return (
    <Abs x={x} y={y} w={w} h={items.length * rowH} style={{perspective: 1200}}>
      {items.map(([l, s0, a], i) => { const q = prog(t, a - 0.1, a + 0.45, easeOut); const cur = items.reduce((acc, it, k) => (t >= it[2] - 0.1 ? k : acc), -1) === i; return (
        <div key={l} style={{position: 'absolute', left: 0, top: i * rowH, width: w, height: rowH - 8, transformOrigin: i % 2 ? '50% 0' : '50% 100%', transform: `rotateX(${(1 - q) * (i % 2 ? -90 : 90)}deg)`, opacity: q > 0 ? 1 : 0, ...nb(cur ? c : '#fff', 5), borderColor: NBK, display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', boxSizing: 'border-box', background: cur ? c : `linear-gradient(${i % 2 ? 180 : 0}deg, #fff, #F2F0EA)`}}>
          <div style={{width: 40, height: 40, borderRadius: 20, background: cur ? '#fff' : c, color: cur ? c : '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: cur ? '#fff' : INK, whiteSpace: 'nowrap'}}>{l}</div>
          <div style={{marginLeft: 'auto', fontFamily: sansFont, fontWeight: 800, fontSize: 20, color: cur ? '#fff' : DIM, whiteSpace: 'nowrap'}}>{s0}</div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 8. Carrousel orbital des méthodes ═════════════ */
const JRing: React.FC<{cx: number; cy: number; at: number; items: string[]; c: string; R?: number}> = ({cx, cy, at, items, c, R = 340}) => {
  const t = useT();
  const app = Math.min(1, sp(t, at, 7, 12));
  const els = items.map((l, i) => { const th = (i / items.length) * Math.PI * 2 + (t - at) * 0.7; return {l, x: Math.cos(th) * R * app, z: Math.sin(th)}; }).sort((u, v) => u.z - v.z);
  return <>{els.map(({l, x, z}) => { const sc = 0.65 + 0.35 * ((z + 1) / 2); return <div key={l} style={{position: 'absolute', left: cx + x, top: cy + z * 190, transform: `translate(-50%, -50%) scale(${sc})`, ...nb(z > 0.2 ? c : '#fff', 6), borderColor: NBK, padding: '12px 24px', fontFamily: sansFont, fontWeight: 900, fontSize: 42, color: z > 0.2 ? '#fff' : INK, whiteSpace: 'nowrap', opacity: 0.4 + 0.6 * ((z + 1) / 2), zIndex: Math.round(z * 10) + 10}}>{l}</div>; })}</>;
};

/* ═════════════ 9. Papillon qui se transforme en nœud papillon (causes · événement · conséquences) ═════════════ */
const JButterfly: React.FC<{cx: number; cy: number; at: number; morph: number; c: string}> = ({cx, cy, at, morph, c}) => {
  const t = useT();
  const m = prog(t, morph, morph + 0.9, easeInOut);
  const flap = (1 - m) * (0.55 + 0.45 * Math.cos((t - at) * 12));
  const wing: [number, number][] = [[0, 0], [-60, -150], [-200, -190], [-300, -120], [-260, 0], [-300, 120], [-200, 190], [-60, 150]];
  const tri: [number, number][] = [[0, 0], [-90, -50], [-200, -120], [-340, -170], [-340, 0], [-340, 170], [-200, 120], [-90, 50]];
  const pts = (s: number) => wing.map(([wx, wy], i) => { const [tx, ty] = tri[i]; const x = lerp(wx * (0.35 + 0.65 * flap), tx, m), y = lerp(wy, ty, m); return `${cx + s * x},${cy + y}`; }).join(' ');
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <polygon points={pts(1)} fill={hexMix(CI, '#ffffff', 0.15)} stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
        <polygon points={pts(-1)} fill={hexMix(c, '#000000', 0.05)} stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
        {m < 0.5 && <><ellipse cx={cx} cy={cy} rx={16} ry={110} fill={NBK} /><path d={`M ${cx - 6} ${cy - 100} q -30 -60 -60 -70 M ${cx + 6} ${cy - 100} q 30 -60 60 -70`} fill="none" stroke={NBK} strokeWidth={5} /></>}
        {m > 0.5 && <circle cx={cx} cy={cy} r={50 * m} fill={YEL} stroke={NBK} strokeWidth={6} />}
      </svg>
      {m > 0.8 && <><div style={{position: 'absolute', left: cx - 235 - 110, top: cy - 18, width: 220, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff', opacity: pop(t, morph + 0.8)}}>Causes</div><div style={{position: 'absolute', left: cx + 235 - 110, top: cy - 18, width: 220, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff', opacity: pop(t, morph + 0.9)}}>Conséquences</div><div style={{position: 'absolute', left: cx - 170, top: cy - 160, width: 340, textAlign: 'center', ...CAP, fontSize: 21, color: NBK, opacity: pop(t, morph + 1.0)}}>Événement redouté</div></>}
    </>
  );
};

/* ═════════════ 10. Mini-AMDE / AMDEC : la colonne « criticité » s'ajoute ═════════════ */
const JAmdec: React.FC<{x: number; y: number; at: number; crit: number}> = ({x, y, at, crit}) => {
  const t = useT();
  const cq = prog(t, crit, crit + 0.5, easeOut);
  const heads = ['Mode', 'Effet'];
  const cols = ['#1E9E5A', '#E8912D', '#E2483B'];
  return (
    <Abs x={x} y={y} w={760} h={320} style={{opacity: pop(t, at)}}>
      {heads.map((h0, j) => <div key={h0} style={{position: 'absolute', left: j * 250, top: 0, width: 240, height: 60, ...nb(NAVY, 4), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff'}}>{h0}</div>)}
      {[0, 1, 2].map((r) => heads.map((h0, j) => <div key={`${r}${j}`} style={{position: 'absolute', left: j * 250, top: 70 + r * 80, width: 240, height: 70, ...nb('#fff', 3), borderColor: NBK, opacity: pop(t, at + 0.2 + r * 0.15 + j * 0.05)}}><div style={{margin: '24px 20px', height: 14, borderRadius: 7, background: '#D5DAE2', width: 120 + ((r + j) % 3) * 30}} /></div>))}
      <div style={{position: 'absolute', left: 500 + (1 - cq) * 300, top: 0, width: 240, height: 60, ...nb(CI, 4), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff', opacity: cq}}>Criticité</div>
      {[0, 1, 2].map((r) => <div key={`c${r}`} style={{position: 'absolute', left: 500 + (1 - cq) * 300, top: 70 + r * 80, width: 240, height: 70, ...nb(cols[r], 3), borderColor: NBK, opacity: cq * pop(t, crit + 0.3 + r * 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}>{['Faible', 'Moyenne', 'Élevée'][r]}</div>)}
    </Abs>
  );
};

/* ═════════════ 11. Mini-HAZOP : la canalisation, le flux, la vanne qui tourne ═════════════ */
const JHazop: React.FC<{x: number; y: number; at: number; c: string}> = ({x, y, at, c}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  return (
    <Abs x={x} y={y} w={900} h={300} style={{opacity: pop(t, at)}}>
      <svg width={900} height={300}>
        <rect x={20} y={130} width={860} height={60} rx={10} fill="#C9D2DF" stroke={NBK} strokeWidth={6} />
        {Array.from({length: 14}, (_, i) => { const xx = ((k * 220 + i * 70) % 860) + 20; return <circle key={i} cx={xx} cy={160} r={10} fill={c} opacity={0.8} />; })}
        <rect x={420} y={70} width={60} height={60} fill="#8A96A8" stroke={NBK} strokeWidth={5} />
        <g transform={`rotate(${k * 120} 450 60)`}><rect x={390} y={52} width={120} height={16} rx={8} fill={RED} stroke={NBK} strokeWidth={4} /></g>
        <circle cx={450} cy={60} r={12} fill={NBK} />
      </svg>
      {[['Plus de débit', 0.15, 120], ['Moins de pression', 0.4, 600]].map(([l, d, xx]) => <div key={l as string} style={{position: 'absolute', left: xx as number, top: 220, ...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${c}`, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: INK, opacity: pop(t, at + (d as number))}}>{l}</div>)}
    </Abs>
  );
};

/* ═════════════ 12. Sablier qui se retourne (la logique s'inverse) ═════════════ */
const JHourglass: React.FC<{cx: number; cy: number; at: number; flip: number}> = ({cx, cy, at, flip}) => {
  const t = useT();
  const f = prog(t, flip, flip + 0.7, easeInOut);
  const sand = 1 - prog(t, at, flip, lin);
  const sand2 = prog(t, flip + 0.7, flip + 4, lin);
  const top = f < 0.5 ? sand : 1 - sand2, bot = f < 0.5 ? 1 - sand : sand2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <defs><clipPath id="hgTop"><polygon points={`${cx - 110},${cy - 170} ${cx + 110},${cy - 170} ${cx + 12},${cy} ${cx - 12},${cy}`} /></clipPath><clipPath id="hgBot"><polygon points={`${cx - 12},${cy} ${cx + 12},${cy} ${cx + 110},${cy + 170} ${cx - 110},${cy + 170}`} /></clipPath></defs>
      <g transform={`rotate(${f * 180} ${cx} ${cy})`}>
        <rect x={cx - 150} y={cy - 200} width={300} height={30} rx={10} fill="#7A4A22" stroke={NBK} strokeWidth={5} />
        <rect x={cx - 150} y={cy + 170} width={300} height={30} rx={10} fill="#7A4A22" stroke={NBK} strokeWidth={5} />
        <rect x={cx - 110} y={cy - 170 + 170 * (1 - top)} width={220} height={170 * top} fill={f < 0.5 ? CI : CD} clipPath="url(#hgTop)" />
        <rect x={cx - 110} y={cy + 170 - 170 * bot} width={220} height={170 * bot} fill={f < 0.5 ? CI : CD} clipPath="url(#hgBot)" />
        {f === 0 && sand > 0 && <rect x={cx - 3} y={cy} width={6} height={170 * (1 - bot)} fill={CI} />}
        <polygon points={`${cx - 110},${cy - 170} ${cx + 110},${cy - 170} ${cx + 12},${cy} ${cx + 110},${cy + 170} ${cx - 110},${cy + 170} ${cx - 12},${cy}`} fill="rgba(200,230,255,0.25)" stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/* ═════════════ 13. Rembobinage VHS : bandes, timecode qui recule, « ◀◀ REW » ═════════════ */
const JRewind: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const t = useT();
  if (t < a || t > b) return <>{children}</>;
  const k = (t - a) / (b - a);
  const tc = Math.max(0, 21.6 - k * 21.6);
  const jit = (random(`vh${Math.floor(t * 30)}`) - 0.5) * 18;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${jit}px) skewX(${jit * 0.2}deg)`, filter: 'saturate(0.6) contrast(1.15)'}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0 2px, transparent 2px 5px)'}} />
      {[0, 1, 2].map((i) => { const y = ((t * 900 + i * 520) % 1500) + 380; return <div key={i} style={{position: 'absolute', left: 0, top: y, width: 1080, height: 26 + i * 8, background: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(2px)', transform: `translateX(${(random(`vb${i}${Math.floor(t * 15)}`) - 0.5) * 60}px)`}} />; })}
      <div style={{position: 'absolute', left: 70, top: 470, fontFamily: MONO, fontWeight: 700, fontSize: 52, color: '#fff', textShadow: '3px 3px 0 #000, 0 0 12px rgba(0,255,200,0.6)'}}>◀◀ REW</div>
      <div style={{position: 'absolute', right: 70, top: 470, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: '#fff', textShadow: '3px 3px 0 #000'}}>{`00:${String(Math.floor(tc)).padStart(2, '0')}:${String(Math.floor((tc % 1) * 30)).padStart(2, '0')}`}</div>
    </AbsoluteFill>
  );
};

/* ═════════════ 14. Flèche élastique qui se retourne : C → E devient E → C ═════════════ */
const JFlipArrow: React.FC<{y: number; at: number; flip: number}> = ({y, at, flip}) => {
  const t = useT();
  const q = Math.min(1, sp(t, at, 8, 12));
  const f = t < flip ? 0 : Math.min(1.12, sp(t, flip, 7, 9));
  const stretch = 1 + Math.sin(Math.min(1, prog(t, flip, flip + 0.5)) * Math.PI) * 0.25;
  const card = (l: string, c: string, sub: string): React.ReactNode => <div style={{width: 280, height: 200, ...nb('#fff', 7), borderColor: NBK, boxShadow: `7px 7px 0 ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 54, color: c}}>{l}</div><div style={{...CAP, fontSize: 18, color: DIM}}>{sub}</div></div>;
  const flipped = f > 0.5;
  return (
    <Abs x={0} y={y} w={1080} h={260} style={{transform: `scale(${q})`}}>
      <div style={{position: 'absolute', left: 60, top: 20, transition: 'none', transform: `translateX(${lerp(0, 680, cl(f))}px)`}}>{card('Causes', CI, 'origine')}</div>
      <div style={{position: 'absolute', left: 740, top: 20, transform: `translateX(${lerp(0, -680, cl(f))}px)`}}>{card('Effets', CD, 'résultat')}</div>
      <svg width={1080} height={260} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(540 120) scale(${stretch * Math.max(0.08, Math.abs(Math.cos(cl(f) * Math.PI)))} 1)`}>
          <rect x={-150} y={-16} width={250} height={32} rx={10} fill={flipped ? CD : CI} stroke={NBK} strokeWidth={5} />
          <polygon points="90,-46 160,0 90,46" fill={flipped ? CD : CI} stroke={NBK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      </svg>
    </Abs>
  );
};

/* ═════════════ 15. Tableau d'enquête : punaises et fils rouges vers l'accident ═════════════ */
const JBoard: React.FC<{x: number; y: number; w: number; h: number; at: number; center: [string, string, number]; pins: [string, number, number, number][]}> = ({x, y, w, h, at, center, pins}) => {
  const t = useT();
  const cx = w / 2, cy = h / 2 + 10;
  const cq = Math.min(1, sp(t, center[2], 8, 12));
  return (
    <Abs x={x} y={y} w={w} h={h} style={{opacity: pop(t, at), background: '#B58A5A', border: `10px solid #6E4A26`, borderRadius: 14, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,0.12) 1.5px, transparent 1.5px)', backgroundSize: '9px 9px'}} />
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, zIndex: 2}}>
        {pins.map(([l, px, py, a]) => { const p = prog(t, a + 0.15, a + 0.6, easeOut); const sag = 40; return <path key={l} d={`M ${px} ${py} Q ${(px + cx) / 2} ${(py + cy) / 2 + sag} ${cx} ${cy - 145}`} fill="none" stroke="#D3202E" strokeWidth={5} pathLength={1} strokeDasharray={`${p} 1`} />; })}
      </svg>
      <div style={{position: 'absolute', left: cx - 210, top: cy - 165, width: 420, height: 340, background: '#fff', padding: 14, boxSizing: 'border-box', transform: `rotate(-3deg) scale(${cq})`, boxShadow: '6px 8px 0 rgba(0,0,0,0.3)', zIndex: 1}}>
        <Img src={PH(center[1])} style={{width: '100%', height: 250, objectFit: 'cover'}} />
        <div style={{fontFamily: handFont, fontSize: 40, color: '#D3202E', textAlign: 'center', marginTop: 2}}>{center[0]}</div>
      </div>
      <div style={{position: 'absolute', left: cx - 14, top: cy - 158, width: 28, height: 28, borderRadius: 14, background: '#D3202E', border: '3px solid #7A0D14', zIndex: 3, transform: `scale(${cq})`}} />
      {pins.map(([l, px, py, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 11)) : 0; return <div key={l} style={{position: 'absolute', left: px - 125, top: py - 10, width: 250, minHeight: 90, background: i % 2 ? '#FFF3A8' : '#FFE0E0', padding: '24px 12px 10px', boxSizing: 'border-box', transform: `rotate(${i % 2 ? 4 : -4}deg) scale(${q})`, boxShadow: '4px 6px 0 rgba(0,0,0,0.25)', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK, textAlign: 'center', zIndex: 3}}><div style={{position: 'absolute', left: 111, top: -4, width: 28, height: 28, borderRadius: 14, background: '#D3202E', border: '3px solid #7A0D14'}} />{l}</div>; })}
    </Abs>
  );
};

/* ═════════════ 16. Pelote qui se dévide : on remonte le fil jusqu'aux causes ═════════════ */
const JYarn: React.FC<{y: number; at: number; dur: number; stops: [string, number][]}> = ({y, at, dur, stops}) => {
  const t = useT();
  const p = prog(t, at, at + dur, easeInOut);
  const bx = lerp(900, 880, p), r = 90 * (1 - 0.45 * p);
  const N = 60;
  const pts = Array.from({length: N + 1}, (_, i) => { const u = i / N; const xx = bx - u * 800 * p; const yy = y + Math.sin(u * 9 + t * 2) * 26 * (1 - u * 0.3); return `${xx.toFixed(1)},${yy.toFixed(1)}`; });
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.3)}}>
        {p > 0 && <polyline points={pts.join(' ')} fill="none" stroke="#D3202E" strokeWidth={8} strokeLinecap="round" />}
        <g transform={`rotate(${-p * 900} ${bx} ${y})`}>
          <circle cx={bx} cy={y} r={r} fill="#E2483B" stroke={NBK} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={bx} cy={y} rx={r * 0.95} ry={r * (0.25 + i * 0.15)} fill="none" stroke="#9E1F1F" strokeWidth={4} transform={`rotate(${i * 36} ${bx} ${y})`} />)}
        </g>
      </svg>
      <div style={{position: 'absolute', left: bx - 110, top: y + r + 16, width: 220, textAlign: 'center', ...CAP, fontSize: 22, color: NBK, opacity: pop(t, at)}}>Accident</div>
      {stops.map(([l, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; const xx = 820 - (i + 1) * (640 / stops.length); return <div key={l} style={{position: 'absolute', left: xx - 140, top: y - 170, width: 280, ...nb('#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${CD}`, padding: '14px 10px', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK, textAlign: 'center', transform: `translateY(${(1 - q) * 60}px) scale(${q})`}}>{l}</div>; })}
    </>
  );
};

/* ═════════════ 17. Empreinte digitale révélée à la loupe ═════════════ */
const JPrint: React.FC<{cx: number; cy: number; at: number; c: string}> = ({cx, cy, at, c}) => {
  const t = useT();
  const p = prog(t, at, at + 1.2, easeInOut);
  const lx = cx - 180 + p * 360;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.2)}}>
      <defs><clipPath id="fpc"><circle cx={lx} cy={cy} r={110} /></clipPath><clipPath id="fpr"><rect x={cx - 140} y={cy - 170} width={(lx - cx + 140)} height={340} /></clipPath></defs>
      <g clipPath="url(#fpr)">{Array.from({length: 11}, (_, i) => <ellipse key={i} cx={cx} cy={cy + 10} rx={20 + i * 11} ry={30 + i * 13} fill="none" stroke={c} strokeWidth={5} strokeDasharray={i % 3 === 1 ? '40 10' : undefined} opacity={0.85} />)}</g>
      <g clipPath="url(#fpc)"><circle cx={lx} cy={cy} r={110} fill="rgba(255,255,255,0.35)" />{Array.from({length: 11}, (_, i) => <ellipse key={i} cx={cx} cy={cy + 10} rx={20 + i * 11} ry={30 + i * 13} fill="none" stroke={NBK} strokeWidth={6} />)}</g>
      <circle cx={lx} cy={cy} r={110} fill="none" stroke={NBK} strokeWidth={12} />
      <line x1={lx + 78} y1={cy + 78} x2={lx + 170} y2={cy + 170} stroke={NBK} strokeWidth={26} strokeLinecap="round" />
    </svg>
  );
};

/* ═════════════ 18. Arbre de défaillances : portes logiques ET / OU qui s'allument ═════════════ */
const Gate2: React.FC<{x: number; y: number; kind: 'ET' | 'OU'; on: number; c: string}> = ({x, y, kind, on, c}) => (
  <g transform={`translate(${x} ${y})`} opacity={on}>
    {kind === 'ET' ? <path d="M -40 40 V 0 A 40 40 0 0 1 40 0 V 40 Z" fill="#fff" stroke={c} strokeWidth={6} /> : <path d="M -42 40 Q 0 20 42 40 Q 36 -10 0 -40 Q -36 -10 -42 40 Z" fill="#fff" stroke={c} strokeWidth={6} />}
    <text x={0} y={30} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={22} fill={c}>{kind}</text>
  </g>
);
const JFault: React.FC<{x: number; y: number; at: number; c: string}> = ({x, y, at, c}) => {
  const t = useT();
  const on = (d: number) => prog(t, at + d, at + d + 0.35, easeOut);
  const ln = (x1: number, y1: number, x2: number, y2: number, d: number) => <path d={`M ${x1} ${y1} V ${(y1 + y2) / 2} H ${x2} V ${y2}`} fill="none" stroke={NBK} strokeWidth={4} pathLength={1} strokeDasharray={`${on(d)} 1`} />;
  return (
    <svg width={460} height={520} style={{position: 'absolute', left: x, top: y}}>
      <rect x={110} y={10} width={240} height={70} rx={12} fill={c} stroke={NBK} strokeWidth={5} opacity={on(0)} />
      <text x={230} y={54} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={24} fill="#fff" opacity={on(0)}>Événement redouté</text>
      {ln(230, 80, 230, 120, 0.2)}
      <Gate2 x={230} y={150} kind="OU" on={on(0.3)} c={c} />
      {ln(230, 190, 110, 250, 0.5)}{ln(230, 190, 350, 250, 0.55)}
      <Gate2 x={110} y={280} kind="ET" on={on(0.7)} c={c} />
      <circle cx={350} cy={290} r={36} fill="#FFF3A8" stroke={NBK} strokeWidth={5} opacity={on(0.75)} />
      {ln(110, 320, 50, 390, 0.9)}{ln(110, 320, 170, 390, 0.95)}
      <circle cx={50} cy={420} r={32} fill="#FFF3A8" stroke={NBK} strokeWidth={5} opacity={on(1.1)} />
      <circle cx={170} cy={420} r={32} fill="#FFF3A8" stroke={NBK} strokeWidth={5} opacity={on(1.15)} />
      <text x={230} y={500} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={DIM} opacity={on(1.3)}>ÉVÉNEMENTS DE BASE</text>
    </svg>
  );
};

/* ═════════════ 19. Engrenages réversibles : l'un tourne C → E, l'autre E → C ═════════════ */
const gearPath = (r: number, teeth: number) => { const pts: string[] = []; for (let i = 0; i < teeth * 2; i++) { const a = (i / (teeth * 2)) * Math.PI * 2; const rr = i % 2 ? r : r + 22; const a2 = a + Math.PI / (teeth * 2); pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`, `${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)}`); } return `M ${pts.join(' L ')} Z`; };
const JGears: React.FC<{y: number; a: number; b: number}> = ({y, a, b}) => {
  const t = useT();
  const sa = Math.max(0, t - a), sb = Math.max(0, t - b);
  const g = (cx: number, r: number, teeth: number, ang: number, c: string, on: number, l: string, sub: string) => (
    <g opacity={0.35 + 0.65 * on}>
      <g transform={`translate(${cx} ${y}) rotate(${ang})`}><path d={gearPath(r, teeth)} fill={c} stroke={NBK} strokeWidth={6} strokeLinejoin="round" /><circle r={r * 0.42} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
      <text x={cx} y={y + 8} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={34} fill={c}>{sub}</text>
      <text x={cx} y={y + r + 80} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={40} fill={NBK}>{l}</text>
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, a - 0.2)}}>
      {g(330, 170, 12, sa * 50 - sb * 0, CI, 1, 'Inductives', 'C → E')}
      {g(330 + 170 + 22 + 150 - 4, 150, 10, -sa * 50 * (170 / 150) + 9, CD, prog(t, b, b + 0.4), 'Déductives', 'E → C')}
    </svg>
  );
};

/* ═════════════ 20. Yin-yang complémentaire qui tourne ═════════════ */
const JYinYang: React.FC<{cx: number; cy: number; R: number; at: number}> = ({cx, cy, R, at}) => {
  const t = useT();
  const q = Math.min(1, sp(t, at, 7, 12));
  const ang = Math.max(0, t - at) * 60;
  const h = R / 2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${cx} ${cy}) scale(${q}) rotate(${ang})`}>
        <circle r={R + 10} fill={NBK} />
        <path d={`M 0 ${-R} A ${R} ${R} 0 0 1 0 ${R} A ${h} ${h} 0 0 1 0 0 A ${h} ${h} 0 0 0 0 ${-R} Z`} fill={CD} />
        <path d={`M 0 ${-R} A ${R} ${R} 0 0 0 0 ${R} A ${h} ${h} 0 0 1 0 0 A ${h} ${h} 0 0 0 0 ${-R} Z`} fill={CI} />
        <circle cy={-h} r={R * 0.14} fill={CD} stroke={NBK} strokeWidth={4} />
        <circle cy={h} r={R * 0.14} fill={CI} stroke={NBK} strokeWidth={4} />
      </g>
      <g opacity={pop(t, at + 0.6)}>
        <text x={cx - R - 30} y={cy + 10} textAnchor="end" fontFamily={sansFont} fontWeight={900} fontSize={34} fill={CI}>Inductives</text>
        <text x={cx + R + 30} y={cy + 10} textAnchor="start" fontFamily={sansFont} fontWeight={900} fontSize={34} fill={CD}>Déductives</text>
      </g>
    </svg>
  );
};

/* ═════════════ 21. Écran cathodique qui s'éteint (fin de démonstration) ═════════════ */
const JCrtOff: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = (t - at) / 0.55;
  if (k < 0 || k > 1.25) return null;
  const sy = k < 0.55 ? 1 - (k / 0.55) * 0.995 : 0.005;
  const sx = k < 0.55 ? 1 : Math.max(0, 1 - (k - 0.55) / 0.45);
  return (
    <AbsoluteFill style={{zIndex: 79, pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: '#000', opacity: Math.min(1, k * 1.6) * 0.92}} />
      <div style={{position: 'absolute', left: 540 - 540 * sx, top: 960 - 960 * sy, width: 1080 * sx, height: Math.max(4, 1920 * sy), background: '#fff', boxShadow: '0 0 40px #fff, 0 0 90px #9DE7FF', opacity: k < 1 ? 1 : 1 - (k - 1) * 4, borderRadius: k > 0.55 ? 4 : 0}} />
    </AbsoluteFill>
  );
};

/* ═════════════ 22. Constellation de sigles (couverture) ═════════════ */
const CONST: [string, number, number, string][] = [['APR', 170, 470, CI], ['AMDE', 410, 400, CI], ['AMDEC', 690, 450, CI], ['HAZOP', 900, 560, CI], ['Nœud papillon', 260, 640, CI], ['MADS-MOSAR', 780, 700, CI], ['Arbre des causes', 300, 820, CD], ['Arbre de défaillances', 720, 860, CD]];
const JConstellation: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 1], [2, 5], [3, 5], [4, 6], [6, 7], [5, 7]];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {links.map(([u, v], i) => { const p = prog(t, at + 0.15 + i * 0.06, at + 0.5 + i * 0.06, easeOut); const [, x1, y1] = CONST[u]; const [, x2, y2] = CONST[v]; return <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={NAVY} strokeWidth={3} strokeDasharray="4 8" opacity={0.7} />; })}
      </svg>
      {CONST.map(([l, x, y, c], i) => { const q = Math.min(1, sp(t, at + i * 0.07, 9, 12)); const tw = 0.85 + 0.15 * Math.sin(t * 5 + i * 1.7); return <div key={l} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${q})`, display: 'flex', alignItems: 'center', gap: 10}}><div style={{width: 22, height: 22, borderRadius: 11, background: c, boxShadow: `0 0 ${18 * tw}px ${c}`, border: '3px solid #fff'}} /><div style={{...nb('#fff', 4), borderColor: NBK, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: c, whiteSpace: 'nowrap'}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ Palette de l'évacuation ═════════════ */
const CG = '#1E9E5A', CR = '#E2483B', CY = '#F5C400', CO = '#F08A24';
Object.assign(LUC, {ArrowRight});

/* Pictogramme « sortie de secours » (silhouette qui court + porte), dessiné en SVG */
const ExitRunner: React.FC<{size: number; ph?: number; c?: string; bg?: string}> = ({size, ph = 0, c = '#fff', bg = CG}) => {
  const a = Math.sin(ph * 10) * 22;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect x={2} y={2} width={96} height={96} rx={10} fill={bg} />
      <rect x={62} y={18} width={28} height={64} fill="none" stroke={c} strokeWidth={5} />
      <circle cx={42} cy={22} r={7} fill={c} />
      <line x1={40} y1={32} x2={34} y2={56} stroke={c} strokeWidth={8} strokeLinecap="round" />
      <line x1={38} y1={38} x2={38 + 14 * Math.cos(((-30 + a) * Math.PI) / 180)} y2={38 + 14 * Math.sin(((-30 + a) * Math.PI) / 180) + 6} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <line x1={38} y1={38} x2={38 - 14 * Math.cos(((30 - a) * Math.PI) / 180)} y2={38 + 14 * Math.sin(((30 - a) * Math.PI) / 180)} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <line x1={34} y1={56} x2={34 + 16 * Math.sin(((40 + a) * Math.PI) / 180)} y2={56 + 16 * Math.cos(((40 + a) * Math.PI) / 180)} stroke={c} strokeWidth={7} strokeLinecap="round" />
      <line x1={34} y1={56} x2={34 - 16 * Math.sin(((40 - a) * Math.PI) / 180)} y2={56 + 16 * Math.cos(((40 - a) * Math.PI) / 180)} stroke={c} strokeWidth={7} strokeLinecap="round" />
    </svg>
  );
};
/* Pictogramme « point de rassemblement » (quatre flèches vers un groupe) */
const AssemblyIcon: React.FC<{size: number; k?: number; bg?: string}> = ({size, k = 0, bg = CG}) => {
  const d = 4 * Math.sin(k * 6);
  const arrow = (r: number) => <g transform={`rotate(${r} 50 50)`}><polygon points={`50,${6 + d} 40,${18 + d} 46,${18 + d} 46,${26 + d} 54,${26 + d} 54,${18 + d} 60,${18 + d}`} fill="#fff" /></g>;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect x={2} y={2} width={96} height={96} rx={10} fill={bg} />
      {[0, 90, 180, 270].map((r) => <g key={r}>{arrow(r + 180)}</g>)}
      {[[40, 44], [60, 44], [50, 56]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 8} r={4.5} fill="#fff" /><rect x={x - 5} y={y - 3} width={10} height={14} rx={4} fill="#fff" /></g>)}
    </svg>
  );
};

/* ═════════════ 1. Sirène : ondes sonores qui pulsent + stroboscope rouge sur les bords ═════════════ */
const ESiren: React.FC<{cx: number; cy: number; at: number; until?: number}> = ({cx, cy, at, until = 1e9}) => {
  const t = useT();
  const on = t >= at && t < until;
  const k = Math.max(0, t - at);
  const strobe = on ? (Math.floor(k * 4) % 2 === 0 ? 1 : 0.15) : 0;
  return (
    <>
      {on && <AbsoluteFill style={{pointerEvents: 'none', boxShadow: `inset 0 0 ${120 + 60 * strobe}px rgba(226,72,59,${0.55 * strobe})`, zIndex: 6}} />}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {[0, 1, 2, 3].map((i) => { const r = ((k * 1.4 + i / 4) % 1); return <g key={i} opacity={(1 - r) * (on ? 1 : 0)}>{[-1, 1].map((sd) => <path key={sd} d={`M ${cx + sd * (90 + r * 230)} ${cy - 70 - r * 160} Q ${cx + sd * (130 + r * 300)} ${cy} ${cx + sd * (90 + r * 230)} ${cy + 70 + r * 160}`} fill="none" stroke={i % 2 ? CO : CR} strokeWidth={16 - r * 8} strokeLinecap="round" />)}</g>; })}
        <rect x={cx - 70} y={cy - 70} width={140} height={140} rx={30} fill="#C9D2DF" stroke={NBK} strokeWidth={7} />
        <circle cx={cx} cy={cy} r={48} fill={`rgba(226,72,59,${0.4 + 0.6 * strobe})`} stroke={NBK} strokeWidth={6} style={{filter: `drop-shadow(0 0 ${30 * strobe}px ${CR})`}} />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={cx - 36 + i * 10} y1={cy - 28} x2={cx - 36 + i * 10} y2={cy + 28} stroke={NBK} strokeWidth={3} opacity={0.35} />)}
      </svg>
    </>
  );
};

/* ═════════════ 2. Boussole : l'aiguille s'affole puis pointe la sortie ═════════════ */
const ECompass: React.FC<{cx: number; cy: number; at: number; lock: number; R?: number}> = ({cx, cy, at, lock, R = 210}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const wild = Math.sin(k * 7) * 140 + Math.sin(k * 13) * 60 + k * 300;
  const L = prog(t, lock, lock + 0.8, easeOut);
  const ang = lerp(wild, 45 + Math.sin(Math.max(0, t - lock - 0.8) * 9) * 6 * Math.exp(-Math.max(0, t - lock - 0.8) * 3), L);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <circle cx={cx} cy={cy} r={R + 24} fill="#7A4A22" stroke={NBK} strokeWidth={8} />
      <circle cx={cx} cy={cy} r={R} fill="#FBF7EE" stroke={NBK} strokeWidth={5} />
      {Array.from({length: 36}, (_, i) => { const a = (i / 36) * Math.PI * 2; const r1 = i % 9 === 0 ? R - 40 : R - 20; return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * (R - 6)} y2={cy + Math.sin(a) * (R - 6)} stroke={NBK} strokeWidth={i % 9 === 0 ? 5 : 2} />; })}
      {[['N', 0], ['E', 90], ['S', 180], ['O', 270]].map(([l, a]) => <text key={l as string} x={cx + Math.sin(((a as number) * Math.PI) / 180) * (R - 70)} y={cy - Math.cos(((a as number) * Math.PI) / 180) * (R - 70) + 14} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={38} fill={NBK}>{l}</text>)}
      <g transform={`rotate(${ang} ${cx} ${cy})`}><polygon points={`${cx},${cy - R + 50} ${cx + 22},${cy} ${cx},${cy + R - 50} ${cx - 22},${cy}`} fill="#fff" stroke={NBK} strokeWidth={4} /><polygon points={`${cx},${cy - R + 50} ${cx + 22},${cy} ${cx - 22},${cy}`} fill={CG} stroke={NBK} strokeWidth={4} /></g>
      <circle cx={cx} cy={cy} r={16} fill={CY} stroke={NBK} strokeWidth={5} />
      {L > 0.9 && <g transform={`translate(${cx + Math.sin(Math.PI / 4) * (R + 70) - 60} ${cy - Math.cos(Math.PI / 4) * (R + 70) - 60}) scale(${Math.min(1, sp(t, lock + 0.7, 9, 12))})`}><foreignObject width={120} height={120}><ExitRunner size={120} ph={t} /></foreignObject></g>}
    </svg>
  );
};

/* ═════════════ 3. Néon « sortie » qui grésille avant de s'allumer, puis le pictogramme sort du panneau et court ═════════════ */
const ENeonExit: React.FC<{x: number; y: number; at: number; run: number; w?: number}> = ({x, y, at, run, w = 520}) => {
  const t = useT();
  const k = t - at;
  const flick = k < 0 ? 0 : k < 0.9 ? (random(`nx${Math.floor(t * 24)}`) > 0.45 ? 1 : 0.15) : 1;
  const rp = prog(t, run, run + 1.4, easeInOut);
  const h = w * 0.42;
  return (
    <>
      <Abs x={x} y={y} w={w} h={h} style={{background: flick > 0.5 ? CG : '#2B4A3A', border: `8px solid ${NBK}`, borderRadius: 18, boxShadow: flick > 0.5 ? `0 0 60px ${CG}, 0 0 120px rgba(30,158,90,0.6)` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
        <div style={{opacity: 1 - rp}}><ExitRunner size={h - 40} ph={t} bg="transparent" /></div>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: h * 0.32, color: flick > 0.5 ? '#fff' : '#6E8F7E', letterSpacing: 4}}>SORTIE</div>
      </Abs>
      {rp > 0 && rp < 1 && <div style={{position: 'absolute', left: x + 20 + rp * 900 - 200, top: y + 20 - Math.sin(rp * Math.PI) * 120, transform: `scale(${1 + Math.sin(rp * Math.PI) * 0.6})`}}><ExitRunner size={h - 40} ph={t * 1.6} bg="transparent" c={CG} /></div>}
    </>
  );
};

/* ═════════════ 4. Plan d'évacuation vu du dessus : « vous êtes ici », foule de points qui suit le chemin jusqu'au rassemblement ═════════════ */
const ROUTE: [number, number][] = [[140, 160], [140, 420], [420, 420], [420, 620], [760, 620], [760, 780], [900, 780]];
const routeAt = (u: number): [number, number] => { const seg = ROUTE.length - 1; const L = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])); const tot = L.reduce((a, b) => a + b, 0); let d = Math.max(0, Math.min(1, u)) * tot; for (let i = 0; i < seg; i++) { if (d <= L[i]) { const f = d / L[i]; return [lerp(ROUTE[i][0], ROUTE[i + 1][0], f), lerp(ROUTE[i][1], ROUTE[i + 1][1], f)]; } d -= L[i]; } return ROUTE[seg]; };
const EFloorPlan: React.FC<{x: number; y: number; at: number; pin: number; flow: number; scale?: number}> = ({x, y, at, pin, flow, scale = 1}) => {
  const t = useT();
  const draw = prog(t, at, at + 1.2, easeOut);
  const path = prog(t, flow, flow + 1.4, easeInOut);
  const pq = t > pin ? Math.min(1, sp(t, pin, 9, 10)) : 0;
  const pts = ROUTE.map((p) => p.join(',')).join(' ');
  return (
    <Abs x={x} y={y} w={960} h={900} style={{transform: `scale(${scale})`, transformOrigin: '0 0', opacity: pop(t, at)}}>
      <svg width={960} height={900}>
        <rect x={10} y={10} width={940} height={880} rx={16} fill="#FBF7EE" stroke={NBK} strokeWidth={6} />
        {[[40, 40, 260, 320], [300, 40, 300, 320], [640, 40, 280, 520], [40, 480, 300, 380], [480, 680, 200, 180]].map(([rx, ry, rw, rh], i) => <rect key={i} x={rx} y={ry} width={rw} height={rh} fill="#fff" stroke="#3A4250" strokeWidth={5} pathLength={1} strokeDasharray={`${draw} 1`} />)}
        {[[230, 360], [560, 360], [640, 300], [340, 640]].map(([dx, dy], i) => <path key={i} d={`M ${dx} ${dy} a 40 40 0 0 1 40 -40`} fill="none" stroke="#8A96A8" strokeWidth={3} opacity={draw} />)}
        <polyline points={pts} fill="none" stroke={CG} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${path} 1`} opacity={0.35} />
        <polyline points={pts} fill="none" stroke={CG} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18 16" strokeDashoffset={-t * 60} opacity={path} />
        {path > 0 && Array.from({length: 14}, (_, i) => { const u = ((t - flow) * 0.28 - i * 0.045); if (u < 0 || u > 1) return null; const [px, py] = routeAt(u); return <circle key={i} cx={px + (i % 3 - 1) * 8} cy={py + ((i + 1) % 3 - 1) * 8} r={10} fill={i % 4 === 0 ? CY : NAVY} stroke="#fff" strokeWidth={2} />; })}
        <g transform="translate(900 780)" opacity={draw}><circle r={46} fill={CG} stroke={NBK} strokeWidth={5} /><foreignObject x={-34} y={-34} width={68} height={68}><AssemblyIcon size={68} k={t} /></foreignObject></g>
        <g transform={`translate(140 ${160 - (1 - pq) * 200})`} opacity={pq}>
          {[0, 1].map((i) => { const r = (((t - pin) * 1.2 + i / 2) % 1); return <circle key={i} r={20 + r * 70} fill="none" stroke={CR} strokeWidth={4} opacity={(1 - r) * pq} />; })}
          <path d="M 0 0 C -30 -40 -30 -80 0 -80 C 30 -80 30 -40 0 0 Z" fill={CR} stroke={NBK} strokeWidth={4} /><circle cy={-56} r={10} fill="#fff" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 170, top: 60, ...nb('#fff', 4), borderColor: NBK, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: CR, transform: `scale(${pq})`, transformOrigin: '0 50%'}}>Vous êtes ici</div>
    </Abs>
  );
};

/* ═════════════ 5. Balisage lumineux au sol : coupure de courant, les bandes s'allument vers la sortie ═════════════ */
const EBlackout: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT();
  if (t < a || t > b) return null;
  const dark = prog(t, a, a + 0.25) * (1 - prog(t, b - 0.35, b));
  return (
    <AbsoluteFill style={{zIndex: 7, pointerEvents: 'none', opacity: dark}}>
      <AbsoluteFill style={{background: 'rgba(8,12,20,0.88)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 12}, (_, i) => { const on = prog(t, a + 0.35 + i * 0.09, a + 0.5 + i * 0.09); const yy = 1460 - i * 80; const sc = 1 - i * 0.055; return <g key={i} opacity={on}><rect x={540 - 330 * sc} y={yy} width={80 * sc} height={16 * sc} rx={6} fill="#7CFFB0" style={{filter: 'drop-shadow(0 0 10px #39FF8E)'}} /><rect x={540 + 250 * sc} y={yy} width={80 * sc} height={16 * sc} rx={6} fill="#7CFFB0" style={{filter: 'drop-shadow(0 0 10px #39FF8E)'}} /></g>; })}
      </svg>
      <div style={{position: 'absolute', left: 390, top: 450, opacity: prog(t, a + 1.3, a + 1.6), filter: 'drop-shadow(0 0 30px #39FF8E)'}}><ExitRunner size={300} ph={t} /></div>
    </AbsoluteFill>
  );
};

/* ═════════════ 6. Gilets qui tombent du ciel et tournent sur eux-mêmes ═════════════ */
const Vest: React.FC<{c: string; label: string; w?: number}> = ({c, label, w = 260}) => (
  <svg width={w} height={w * 1.1} viewBox="0 0 100 110">
    <path d="M 30 6 L 42 6 Q 50 22 58 6 L 70 6 L 92 26 L 84 46 L 78 40 L 78 104 L 22 104 L 22 40 L 16 46 L 8 26 Z" fill={c} stroke={NBK} strokeWidth={3} strokeLinejoin="round" />
    <rect x={22} y={62} width={56} height={8} fill="#E6E9EE" stroke={NBK} strokeWidth={1.5} /><rect x={22} y={80} width={56} height={8} fill="#E6E9EE" stroke={NBK} strokeWidth={1.5} />
    <line x1={50} y1={22} x2={50} y2={104} stroke={NBK} strokeWidth={1.5} />
    <rect x={18} y={42} width={64} height={15} rx={3} fill="#fff" stroke={NBK} strokeWidth={1.5} />
    <text x={50} y={53} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={8} fill={NBK} textLength={label.length > 6 ? 58 : undefined} lengthAdjust="spacingAndGlyphs">{label}</text>
  </svg>
);
const EVestDrop: React.FC<{x: number; y: number; at: number; c: string; label: string; w?: number}> = ({x, y, at, c, label, w = 260}) => {
  const t = useT();
  const k = t - at;
  if (k < 0) return null;
  const fall = Math.min(1, sp(t, at, 7, 9));
  const spin = Math.max(0, 1 - k / 1.2) * 720;
  return <div style={{position: 'absolute', left: x, top: y - (1 - fall) * 900, transform: `perspective(900px) rotateY(${spin}deg) rotate(${(1 - fall) * 25}deg)`, filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.18))'}}><Vest c={c} label={label} w={w} /></div>;
};

/* ═════════════ 7. File indienne : le guide en tête, le serre-file en queue ═════════════ */
const Walker: React.FC<{c: string; ph: number; vest?: string; s?: number}> = ({c, ph, vest, s = 1}) => {
  const a = Math.sin(ph) * 26;
  return (
    <svg width={60 * s} height={120 * s} viewBox="0 0 60 120">
      <circle cx={30} cy={14} r={11} fill="#6B4A2E" />
      <rect x={18} y={28} width={24} height={44} rx={10} fill={vest ?? c} stroke={NBK} strokeWidth={2.5} />
      <line x1={24} y1={70} x2={24 + Math.sin((a * Math.PI) / 180) * 22} y2={70 + Math.cos((a * Math.PI) / 180) * 40} stroke="#2B3038" strokeWidth={8} strokeLinecap="round" />
      <line x1={36} y1={70} x2={36 - Math.sin((a * Math.PI) / 180) * 22} y2={70 + Math.cos((a * Math.PI) / 180) * 40} stroke="#2B3038" strokeWidth={8} strokeLinecap="round" />
      <line x1={20} y1={36} x2={20 - Math.sin((a * Math.PI) / 180) * 14} y2={64} stroke={vest ?? c} strokeWidth={7} strokeLinecap="round" />
      <line x1={40} y1={36} x2={40 + Math.sin((a * Math.PI) / 180) * 14} y2={64} stroke={vest ?? c} strokeWidth={7} strokeLinecap="round" />
    </svg>
  );
};
const EQueue: React.FC<{y: number; at: number; n?: number; guideAt?: number; closeAt?: number}> = ({y, at, n = 8, guideAt = 0, closeAt = 0}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const off = (k * 120) % 110;
  return (
    <Abs x={0} y={y} w={1080} h={260} style={{opacity: pop(t, at)}}>
      <div style={{position: 'absolute', left: 0, top: 200, width: 1080, height: 14, background: '#C9D2DF'}} />
      {Array.from({length: n}, (_, i) => { const isG = i === 0, isS = i === n - 1; const xx = 900 - i * 110 + off - 110; return <div key={i} style={{position: 'absolute', left: xx, top: 60 + (isG || isS ? -20 : 0)}}><Walker c={['#4B6CB7', '#8E5BC2', '#2E9C8E', '#C2185B', '#5D6D7E', '#D35400'][i % 6]} ph={k * 9 + i} vest={isG ? CY : isS ? CO : undefined} s={isG || isS ? 1.25 : 1} /></div>; })}
      {guideAt > 0 && <div style={{position: 'absolute', left: 900 + off - 110 - 40, top: -40, ...nb(CY, 4), borderColor: NBK, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: NBK, opacity: pop(t, guideAt), whiteSpace: 'nowrap'}}>Guide-file</div>}
      {closeAt > 0 && <div style={{position: 'absolute', left: 900 - (n - 1) * 110 + off - 110 - 40, top: -40, ...nb(CO, 4), borderColor: NBK, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: '#fff', opacity: pop(t, closeAt), whiteSpace: 'nowrap'}}>Serre-file</div>}
    </Abs>
  );
};

/* ═════════════ 8. Porte 3D qui se referme (le serre-file ferme la marche) ═════════════ */
const EDoor: React.FC<{x: number; y: number; at: number; close: number}> = ({x, y, at, close}) => {
  const t = useT();
  const c = prog(t, close, close + 0.6, easeIn);
  const bounce = t > close + 0.6 ? Math.sin((t - close - 0.6) * 30) * Math.exp(-(t - close - 0.6) * 8) * 4 : 0;
  return (
    <Abs x={x} y={y} w={340} h={560} style={{opacity: pop(t, at), perspective: 1100}}>
      <div style={{position: 'absolute', inset: 0, background: '#2B3038', border: `10px solid ${NBK}`, borderRadius: 8, overflow: 'hidden'}}><div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #FFF6D8, #F5C400)', opacity: 1 - c}} /></div>
      <div style={{position: 'absolute', left: 10, top: 10, width: 320, height: 540, background: 'linear-gradient(90deg, #C98B4F, #A86F3B)', border: `5px solid ${NBK}`, transformOrigin: '0 50%', transform: `rotateY(${-75 * (1 - c) + bounce}deg)`, boxShadow: 'inset 0 0 0 14px rgba(0,0,0,0.08)'}}>
        <div style={{position: 'absolute', right: 26, top: 260, width: 40, height: 14, borderRadius: 7, background: '#D9DEE6', border: `3px solid ${NBK}`}} />
        <div style={{position: 'absolute', left: 60, top: 40, width: 200, height: 86}}><ExitRunner size={86} ph={0} /></div>
      </div>
      {c >= 1 && t < close + 0.9 && <div style={{position: 'absolute', left: -60, top: 230, width: 460, height: 100, border: `6px solid ${CO}`, borderRadius: 50, opacity: 1 - (t - close - 0.6) / 0.3, transform: `scale(${1 + (t - close - 0.6) * 2})`}} />}
    </Abs>
  );
};

/* ═════════════ 9. Sonar du serre-file : les pièces balayées une à une, « personne n'est resté » ═════════════ */
const ESonar: React.FC<{x: number; y: number; at: number; dur: number}> = ({x, y, at, dur}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const ang = (k / dur) * 360 * 1.5;
  const rooms: [number, number][] = [[-170, -150], [150, -170], [190, 120], [-150, 160], [0, -10]];
  const S2 = 420;
  return (
    <Abs x={x} y={y} w={S2} h={S2} style={{opacity: pop(t, at)}}>
      <svg width={S2} height={S2}>
        <circle cx={S2 / 2} cy={S2 / 2} r={S2 / 2 - 6} fill="#0E2A1E" stroke={NBK} strokeWidth={8} />
        {[0.33, 0.66].map((f) => <circle key={f} cx={S2 / 2} cy={S2 / 2} r={(S2 / 2 - 6) * f} fill="none" stroke="#2F7A52" strokeWidth={2} />)}
        <line x1={0} y1={S2 / 2} x2={S2} y2={S2 / 2} stroke="#2F7A52" strokeWidth={2} /><line x1={S2 / 2} y1={0} x2={S2 / 2} y2={S2} stroke="#2F7A52" strokeWidth={2} />
        <g transform={`rotate(${ang} ${S2 / 2} ${S2 / 2})`}><path d={`M ${S2 / 2} ${S2 / 2} L ${S2 / 2} 8 A ${S2 / 2 - 8} ${S2 / 2 - 8} 0 0 1 ${S2 / 2 + (S2 / 2 - 8) * Math.sin(0.6)} ${S2 / 2 - (S2 / 2 - 8) * Math.cos(0.6)} Z`} fill="rgba(124,255,176,0.35)" /></g>
        {rooms.map(([rx, ry], i) => { const ra = (Math.atan2(rx, -ry) * 180) / Math.PI; const seen = ang >= ((ra + 360) % 360) + (i === 4 ? 360 : 0) * 0; return <g key={i}><rect x={S2 / 2 + rx * 0.8 - 26} y={S2 / 2 + ry * 0.8 - 18} width={52} height={36} rx={6} fill={seen ? '#7CFFB0' : 'none'} stroke="#7CFFB0" strokeWidth={3} opacity={seen ? 0.9 : 0.5} />{seen && <path d={`M ${S2 / 2 + rx * 0.8 - 12} ${S2 / 2 + ry * 0.8} l 8 8 l 16 -16`} fill="none" stroke="#0E2A1E" strokeWidth={5} />}</g>; })}
      </svg>
    </Abs>
  );
};

/* ═════════════ 10. Talkie-walkie : antenne, ondes et forme d'onde vocale ═════════════ */
const ERadio: React.FC<{x: number; y: number; at: number; c?: string}> = ({x, y, at, c = CR}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  return (
    <Abs x={x} y={y} w={420} h={520} style={{opacity: pop(t, at)}}>
      <svg width={420} height={520}>
        <rect x={150} y={20} width={22} height={120} rx={8} fill="#2B3038" stroke={NBK} strokeWidth={4} />
        {[0, 1, 2].map((i) => { const r = ((k * 1.3 + i / 3) % 1); return <path key={i} d={`M ${161 + 30 + r * 80} ${40 - r * 30} a ${40 + r * 80} ${40 + r * 80} 0 0 1 0 ${60 + r * 80}`} fill="none" stroke={c} strokeWidth={6} opacity={1 - r} />; })}
        <rect x={110} y={130} width={200} height={360} rx={30} fill="#2B3038" stroke={NBK} strokeWidth={6} />
        <rect x={135} y={160} width={150} height={90} rx={10} fill="#9EE6B8" stroke={NBK} strokeWidth={4} />
        <polyline points={Array.from({length: 30}, (_, i) => `${140 + i * 5},${205 + Math.sin(i * 1.3 + k * 18) * 26 * Math.abs(Math.sin(k * 3 + i * 0.2))}`).join(' ')} fill="none" stroke="#0E2A1E" strokeWidth={3} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={150 + (i % 4) * 40} cy={300 + Math.floor(i / 4) * 40} r={12} fill="#4A525C" />)}
        <rect x={130} y={440} width={160} height={24} rx={12} fill={c} opacity={0.6 + 0.4 * Math.sin(k * 10)} />
      </svg>
    </Abs>
  );
};

/* ═════════════ 11. Hub qui centralise : les informations convergent vers le responsable ═════════════ */
const EHub: React.FC<{cx: number; cy: number; at: number; nodes: [string, number][]; center: string; c: string}> = ({cx, cy, at, nodes, center, c}) => {
  const t = useT();
  const n = nodes.length;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {nodes.map(([, a], i) => { const th = -Math.PI / 2 + (i / n) * Math.PI * 2; const nx = cx + Math.cos(th) * 330, ny = cy + Math.sin(th) * 260; const p = prog(t, a, a + 0.5); const pk = ((t - a) * 0.9) % 1; return <g key={i}><line x1={nx} y1={ny} x2={lerp(nx, cx, p)} y2={lerp(ny, cy, p)} stroke={c} strokeWidth={5} strokeDasharray="10 8" />{t > a + 0.5 && <circle cx={lerp(nx, cx, pk)} cy={lerp(ny, cy, pk)} r={10} fill={CY} stroke={NBK} strokeWidth={3} />}</g>; })}
      </svg>
      <div style={{position: 'absolute', left: cx - 120, top: cy - 120, width: 240, height: 240, borderRadius: 120, background: c, border: `8px solid ${NBK}`, boxShadow: `0 0 0 ${10 + 6 * Math.sin(t * 5)}px ${c}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff', lineHeight: 1.1, padding: 20, boxSizing: 'border-box', transform: `scale(${Math.min(1, sp(t, at, 8, 12))})`, zIndex: 3}}>{center}</div>
      {nodes.map(([l, a], i) => { const th = -Math.PI / 2 + (i / n) * Math.PI * 2; const nx = cx + Math.cos(th) * 330, ny = cy + Math.sin(th) * 260; const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: nx - 140, top: ny - 40, width: 280, minHeight: 80, ...nb('#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: INK, textAlign: 'center', transform: `scale(${q})`, zIndex: 3}}>{l}</div>; })}
    </>
  );
};

/* ═════════════ 12. Confusion : flèches affolées dans toutes les directions, points d'interrogation ═════════════ */
const EConfusion: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {Array.from({length: 14}, (_, i) => { const r0 = 120 + random(`cr${i}`) * 300; const th = random(`ct${i}`) * Math.PI * 2 + Math.sin(k * (1 + random(`cs${i}`) * 2)) * 0.6; const x = cx + Math.cos(th) * r0, y = cy + Math.sin(th) * r0 * 0.8; const rot = k * (random(`cv${i}`) - 0.5) * 900 + i * 40; return <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-40} y={-9} width={60} height={18} rx={6} fill={i % 3 ? CR : NAVY} stroke={NBK} strokeWidth={3} /><polygon points="18,-24 48,0 18,24" fill={i % 3 ? CR : NAVY} stroke={NBK} strokeWidth={3} /></g>; })}
      {Array.from({length: 5}, (_, i) => { const y = cy - 60 - ((k * 120 + i * 90) % 420); return <text key={`q${i}`} x={cx - 200 + i * 100} y={y} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={90} fill={NBK} opacity={0.25 + 0.5 * Math.abs(Math.sin(k * 2 + i))}>?</text>; })}
    </svg>
  );
};

/* ═════════════ 13. Dé du hasard : il roule, puis il est barré ═════════════ */
const EDice: React.FC<{cx: number; cy: number; at: number; ban: number}> = ({cx, cy, at, ban}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const roll = Math.max(0, 1 - k / 1.4);
  const face = Math.min(6, 1 + Math.floor(random(`dz${Math.floor(Math.min(k, 1.4) * 10)}`) * 6));
  const dots: Record<number, [number, number][]> = {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]};
  const b = prog(t, ban, ban + 0.35, easeOut);
  return (
    <>
      <div style={{position: 'absolute', left: cx - 130 - roll * 300, top: cy - 130 - Math.abs(Math.sin(k * 8)) * 120 * roll, width: 260, height: 260, background: '#fff', border: `8px solid ${NBK}`, borderRadius: 40, boxShadow: `10px 10px 0 ${NBK}`, transform: `rotate(${roll * 720}deg)`, opacity: pop(t, at)}}>
        {dots[face].map(([dx, dy], i) => <div key={i} style={{position: 'absolute', left: 110 + dx * 70 - 22, top: 110 + dy * 70 - 22, width: 44, height: 44, borderRadius: 22, background: NBK}} />)}
      </div>
      {b > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><circle cx={cx} cy={cy} r={210} fill="none" stroke={CR} strokeWidth={26} pathLength={1} strokeDasharray={`${b} 1`} /><line x1={cx - 150} y1={cy + 150} x2={cx - 150 + 300 * b} y2={cy + 150 - 300 * b} stroke={CR} strokeWidth={26} strokeLinecap="round" /></svg>}
    </>
  );
};

/* ═════════════ 14. Mètre ruban qui se déroule du bâtiment jusqu'au point de rassemblement ═════════════ */
const ETape: React.FC<{y: number; at: number; dur: number}> = ({y, at, dur}) => {
  const t = useT();
  const p = prog(t, at + 0.4, at + 0.4 + dur, easeInOut);
  const x0 = 260, x1 = 820;
  const xe = lerp(x0, x1, p);
  const fl = 0.8 + 0.2 * Math.sin(t * 20);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={60} y={y - 220} width={180} height={260} fill="#C9D2DF" stroke={NBK} strokeWidth={6} />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={85 + c * 75} y={y - 190 + r * 70} width={55} height={45} fill="#7FA7D9" stroke={NBK} strokeWidth={3} />))}
      <path d={`M 150 ${y - 220} c -40 -60 20 -80 0 -140 c 50 40 70 90 30 140 z`} fill={CO} stroke={NBK} strokeWidth={4} transform={`translate(150 ${y - 220}) scale(${fl}) translate(-150 ${-(y - 220)})`} />
      <rect x={x0} y={y - 20} width={xe - x0} height={40} fill={CY} stroke={NBK} strokeWidth={4} />
      {Array.from({length: Math.floor((xe - x0) / 28)}, (_, i) => <line key={i} x1={x0 + i * 28} y1={y - 20} x2={x0 + i * 28} y2={y - 20 + (i % 5 === 0 ? 24 : 12)} stroke={NBK} strokeWidth={i % 5 === 0 ? 3 : 2} />)}
      <rect x={xe - 6} y={y - 34} width={18} height={68} rx={4} fill="#8A96A8" stroke={NBK} strokeWidth={4} />
      <g transform={`translate(${x1 + 40} ${y - 80})`} opacity={prog(t, at + dur * 0.8, at + dur + 0.4)}><foreignObject width={150} height={150}><AssemblyIcon size={150} k={t} /></foreignObject></g>
      <rect x={x0 - 60} y={y + 30} width={130} height={110} rx={20} fill={CY} stroke={NBK} strokeWidth={6} /><circle cx={x0 + 5} cy={y + 85} r={30} fill="#fff" stroke={NBK} strokeWidth={5} />
    </svg>
  );
};

/* ═════════════ 15. Échiquier : le cavalier joue un coup stratégique ═════════════ */
const EChess: React.FC<{x: number; y: number; at: number; move: number}> = ({x, y, at, move}) => {
  const t = useT();
  const m = prog(t, move, move + 0.8, easeInOut);
  const C = 100;
  const fx = lerp(1, 2, m) * C + C / 2, fy = lerp(5, 3, m) * C + C / 2 - Math.sin(m * Math.PI) * 120;
  return (
    <Abs x={x} y={y} w={600} h={600} style={{opacity: pop(t, at), transform: `perspective(1400px) rotateX(${28 - 8 * m}deg)`, transformOrigin: '50% 100%'}}>
      <svg width={600} height={600}>
        {Array.from({length: 36}, (_, i) => <rect key={i} x={(i % 6) * C} y={Math.floor(i / 6) * C} width={C} height={C} fill={(i % 6 + Math.floor(i / 6)) % 2 ? '#7A4A22' : '#F3E3C3'} />)}
        <rect x={0} y={0} width={600} height={600} fill="none" stroke={NBK} strokeWidth={8} />
        <rect x={2 * C} y={3 * C} width={C} height={C} fill="none" stroke={CG} strokeWidth={8} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 4))} />
        <g transform={`translate(${fx} ${fy})`}>
          <ellipse cx={0} cy={36} rx={34} ry={10} fill="rgba(0,0,0,0.25)" />
          <path d="M -26 34 L 26 34 L 20 18 L 16 -6 Q 30 -14 22 -34 Q 6 -48 -14 -40 L -24 -22 Q -10 -18 -14 -8 L -20 18 Z" fill={NAVY} stroke="#fff" strokeWidth={3} />
          <circle cx={6} cy={-30} r={3} fill="#fff" />
        </g>
      </svg>
    </Abs>
  );
};

/* ═════════════ 16. Entonnoir : un flux désordonné devient une file ordonnée ═════════════ */
const EFunnel: React.FC<{y: number; at: number}> = ({y, at}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <path d={`M 140 ${y} L 940 ${y} L 600 ${y + 330} L 600 ${y + 520} L 480 ${y + 520} L 480 ${y + 330} Z`} fill="rgba(30,158,90,0.10)" stroke={CG} strokeWidth={8} strokeLinejoin="round" />
      {Array.from({length: 40}, (_, i) => { const u = ((k * 0.35 + i / 40) % 1); const sx = 170 + random(`fx${i}`) * 740; const yy = y - 160 + u * 760; let xx: number; if (yy < y) xx = sx + Math.sin(k * 3 + i) * 30; else if (yy < y + 330) { const f = (yy - y) / 330; xx = lerp(sx, 540 + (random(`fo${i}`) - 0.5) * 80, f); } else xx = 540 + (random(`fo${i}`) - 0.5) * 80 * Math.max(0, 1 - (yy - y - 330) / 100); return <circle key={i} cx={xx} cy={yy} r={14} fill={yy < y ? CR : yy < y + 330 ? CO : CG} stroke="#fff" strokeWidth={3} opacity={u < 0.92 ? 1 : (1 - u) * 12} />; })}
    </svg>
  );
};

/* ═════════════ 17. Recensement : les silhouettes cochées une à une, une place reste vide ═════════════ */
const ETally: React.FC<{x: number; y: number; at: number; step: number; missAt: number; cols?: number; rows?: number}> = ({x, y, at, step, missAt, cols = 6, rows = 3}) => {
  const t = useT();
  const n = cols * rows, miss = n - 4;
  return (
    <Abs x={x} y={y} w={cols * 150} h={rows * 170} style={{opacity: pop(t, at)}}>
      {Array.from({length: n}, (_, i) => { const ck = at + 0.3 + i * step; const isMiss = i === miss; const q = Math.min(1, sp(t, at + i * 0.04, 9, 12)); const checked = !isMiss && t > ck; const blink = isMiss && t > missAt ? (Math.floor((t - missAt) * 4) % 2 ? 1 : 0.35) : 1; return (
        <div key={i} style={{position: 'absolute', left: (i % cols) * 150, top: Math.floor(i / cols) * 170, width: 130, height: 150, transform: `scale(${q})`, opacity: blink}}>
          {isMiss ? <div style={{position: 'absolute', inset: 6, border: `5px dashed ${t > missAt ? CR : '#B9C0C8'}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: CR}}>{t > missAt ? '?' : ''}</div> : <svg width={130} height={150}><circle cx={65} cy={38} r={24} fill={checked ? CG : '#8A96A8'} /><path d="M 25 140 Q 25 72 65 72 Q 105 72 105 140 Z" fill={checked ? CG : '#8A96A8'} />{checked && <><circle cx={102} cy={30} r={22} fill="#fff" stroke={CG} strokeWidth={5} /><path d="M 91 30 l 8 8 l 14 -16" fill="none" stroke={CG} strokeWidth={6} strokeLinecap="round" /></>}</svg>}
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 18. Marteau du juge qui frappe le Code du travail ═════════════ */
const EGavel: React.FC<{cx: number; cy: number; at: number; hit: number; label?: string}> = ({cx, cy, at, hit, label = 'CODE DU TRAVAIL'}) => {
  const t = useT();
  const up = t < hit ? prog(t, at, hit - 0.15, easeOut) : 0;
  const down = t < hit ? prog(t, hit - 0.15, hit, easeIn) : 1;
  const ang = -50 * up * (1 - down);
  const k = t - hit;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={cx - 280} y={cy + 60} width={560} height={130} rx={12} fill="#C9A227" stroke={NBK} strokeWidth={7} />
      <rect x={cx - 260} y={cy + 76} width={30} height={100} fill="#9A7A12" />
      <text x={cx + 10} y={cy + 145} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={46} fill={NBK}>{label}</text>
      <ellipse cx={cx + 120} cy={cy + 58} rx={110} ry={20} fill="#6E4A26" stroke={NBK} strokeWidth={5} />
      <g transform={`rotate(${ang} ${cx + 360} ${cy - 40})`}>
        <rect x={cx + 120} y={cy - 54} width={250} height={26} rx={10} fill="#8A5A2B" stroke={NBK} strokeWidth={5} />
        <rect x={cx + 40} y={cy - 110} width={150} height={120} rx={20} fill="#A86F3B" stroke={NBK} strokeWidth={6} />
        <rect x={cx + 40} y={cy - 70} width={150} height={20} fill="#C9A227" stroke={NBK} strokeWidth={3} />
      </g>
      {k > 0 && k < 0.5 && [0, 1, 2].map((i) => <ellipse key={i} cx={cx + 120} cy={cy + 58} rx={110 + k * 500 + i * 30} ry={20 + k * 90 + i * 6} fill="none" stroke={CY} strokeWidth={6 - i * 2} opacity={1 - k * 2} />)}
    </svg>
  );
};

/* ═════════════ 19. Baguette du chef d'orchestre : traînée lumineuse en huit ═════════════ */
const EBaton: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const pt = (u: number): [number, number] => { const a = u * Math.PI * 2; return [cx + Math.sin(a) * 230, cy + Math.sin(a * 2) * 110]; };
  const trail = Array.from({length: 26}, (_, i) => pt(k * 0.55 - i * 0.012));
  const [hx, hy] = trail[0];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {trail.slice(1).map(([x2, y2], i) => { const [x1, y1] = trail[i]; return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={CY} strokeWidth={18 - i * 0.6} strokeLinecap="round" opacity={1 - i / 26} style={{filter: `drop-shadow(0 0 8px ${CY})`}} />; })}
      <line x1={cx} y1={cy + 330} x2={hx} y2={hy} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <line x1={cx} y1={cy + 330} x2={hx} y2={hy} stroke={NBK} strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy + 330} r={24} fill="#6B4A2E" stroke={NBK} strokeWidth={4} />
      {[0, 1, 2].map((i) => { const u = ((k * 0.6 + i / 3) % 1); return <text key={i} x={cx - 300 + i * 260 + Math.sin(u * 6) * 20} y={cy - 160 - u * 160} fontSize={64} fill={i % 2 ? CR : NAVY} opacity={1 - u}>♪</text>; })}
    </svg>
  );
};

/* ═════════════ 20. Camion de pompiers qui arrive, gyrophares allumés ═════════════ */
const EFiretruck: React.FC<{y: number; at: number}> = ({y, at}) => {
  const t = useT();
  const q = Math.min(1, sp(t, at, 6, 13));
  const x = lerp(1200, 300, q);
  const fl = Math.floor(t * 6) % 2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${x} ${y})`}>
        <rect x={0} y={40} width={520} height={150} rx={18} fill={CR} stroke={NBK} strokeWidth={6} />
        <rect x={-150} y={70} width={170} height={120} rx={16} fill={CR} stroke={NBK} strokeWidth={6} />
        <rect x={-130} y={86} width={110} height={56} rx={8} fill="#BFE3FF" stroke={NBK} strokeWidth={4} />
        <rect x={40} y={0} width={420} height={22} rx={8} fill="#C9D2DF" stroke={NBK} strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={60 + i * 45} y1={0} x2={60 + i * 45} y2={22} stroke={NBK} strokeWidth={3} />)}
        <rect x={20} y={110} width={480} height={18} fill="#fff" opacity={0.85} />
        {[-80, 120, 400].map((wx) => <g key={wx}><circle cx={wx} cy={196} r={38} fill="#2B3038" stroke={NBK} strokeWidth={5} /><circle cx={wx} cy={196} r={14} fill="#C9D2DF" /></g>)}
        <rect x={-120} y={48} width={40} height={24} rx={8} fill={fl ? '#4FA3FF' : '#1B3A66'} style={{filter: fl ? 'drop-shadow(0 0 20px #4FA3FF)' : undefined}} />
        <rect x={-60} y={48} width={40} height={24} rx={8} fill={fl ? '#1B3A66' : '#4FA3FF'} style={{filter: fl ? undefined : 'drop-shadow(0 0 20px #4FA3FF)'}} />
      </g>
      {q < 0.98 && Array.from({length: 5}, (_, i) => <line key={i} x1={x + 540} y1={y + 60 + i * 28} x2={x + 640 + i * 20} y2={y + 60 + i * 28} stroke="#8A96A8" strokeWidth={5} strokeLinecap="round" opacity={0.7 * (1 - q)} />)}
    </svg>
  );
};

/* ═════════════ 21. Manomètre : l'aiguille monte dans le rouge (la pression d'une vraie urgence) ═════════════ */
const EGauge: React.FC<{cx: number; cy: number; at: number; R?: number; label?: string}> = ({cx, cy, at, R = 240, label = 'PRESSION'}) => {
  const t = useT();
  const p = prog(t, at, at + 2.2, easeInOut);
  const jit = p > 0.85 ? Math.sin(t * 50) * 3 : 0;
  const ang = -120 + 230 * p + jit;
  const arc = (a0: number, a1: number, c: string) => { const r = R - 30; const p0 = [cx + Math.sin((a0 * Math.PI) / 180) * r, cy - Math.cos((a0 * Math.PI) / 180) * r]; const p1 = [cx + Math.sin((a1 * Math.PI) / 180) * r, cy - Math.cos((a1 * Math.PI) / 180) * r]; return <path d={`M ${p0[0]} ${p0[1]} A ${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}`} fill="none" stroke={c} strokeWidth={34} />; };
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.3)}}>
      <circle cx={cx} cy={cy} r={R + 20} fill="#C9D2DF" stroke={NBK} strokeWidth={8} />
      <circle cx={cx} cy={cy} r={R} fill="#fff" stroke={NBK} strokeWidth={4} />
      {arc(-120, -20, CG)}{arc(-20, 60, CY)}{arc(60, 120, CR)}
      {Array.from({length: 13}, (_, i) => { const a = ((-120 + i * 20) * Math.PI) / 180; return <line key={i} x1={cx + Math.sin(a) * (R - 60)} y1={cy - Math.cos(a) * (R - 60)} x2={cx + Math.sin(a) * (R - 80)} y2={cy - Math.cos(a) * (R - 80)} stroke={NBK} strokeWidth={4} />; })}
      <g transform={`rotate(${ang} ${cx} ${cy})`}><polygon points={`${cx - 10},${cy} ${cx},${cy - R + 50} ${cx + 10},${cy}`} fill={CR} stroke={NBK} strokeWidth={3} /></g>
      <circle cx={cx} cy={cy} r={26} fill={NBK} />
      <text x={cx} y={cy + 110} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={NBK}>{label}</text>
    </svg>
  );
};

/* ═════════════ 22. Dominos : chaque étape fait tomber la suivante ═════════════ */
const EDomino: React.FC<{y: number; at: number; tiles: [string, number][]}> = ({y, at, tiles}) => {
  const t = useT();
  const n = tiles.length; const gap = 960 / n;
  return (
    <Abs x={60} y={y} w={960} h={520} style={{opacity: pop(t, at)}}>
      <div style={{position: 'absolute', left: 0, top: 470, width: 960, height: 14, background: '#C9D2DF', borderRadius: 7}} />
      {tiles.map(([l, a], i) => { const f = prog(t, a, a + 0.45, easeIn); const ang = f * (i === n - 1 ? 0 : 62); const lit = t > a; return (
        <div key={l} style={{position: 'absolute', left: i * gap + gap / 2 - 60, top: 120, width: 120, height: 350, transformOrigin: '100% 100%', transform: `rotate(${ang}deg)`, ...nb(lit ? (i === n - 1 ? CG : CO) : '#fff', 6), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: lit ? '#fff' : INK}}>{l}</div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 23. Cycle des six étapes : un coureur fait le tour et allume chaque étape ═════════════ */
const ECycle: React.FC<{cx: number; cy: number; at: number; steps: [string, string, number][]; R?: number}> = ({cx, cy, at, steps, R = 330}) => {
  const t = useT();
  const n = steps.length;
  const cur = steps.reduce((acc, s0, i) => (t >= s0[2] ? i : acc), -1);
  const runA = cur < 0 ? -90 : -90 + (cur / n) * 360 + prog(t, steps[cur][2], steps[cur][2] + 0.6, easeOut) * 0;
  const [rx, ry] = [cx + Math.cos((runA * Math.PI) / 180) * R, cy + Math.sin((runA * Math.PI) / 180) * R];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#D5DAE2" strokeWidth={18} />
        {cur >= 0 && <circle cx={cx} cy={cy} r={R} fill="none" stroke={CG} strokeWidth={18} pathLength={1} strokeDasharray={`${(cur + 1) / n} 1`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />}
        {cur >= 0 && <circle cx={rx} cy={ry} r={20} fill={CY} stroke={NBK} strokeWidth={4} style={{filter: `drop-shadow(0 0 14px ${CY})`}} />}
      </svg>
      {steps.map(([l, ic, a], i) => { const th = ((-90 + (i / n) * 360) * Math.PI) / 180; const x = cx + Math.cos(th) * R, y = cy + Math.sin(th) * R; const on = t >= a; const q = Math.min(1, sp(t, at + i * 0.06, 9, 12)); return <div key={l} style={{position: 'absolute', left: x - 92, top: y - 72, width: 184, height: 144, ...nb(on ? (i === cur ? CG : '#fff') : '#F2F0EA', 6), borderColor: NBK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, transform: `scale(${q * (i === cur ? 1.1 : 1)})`, opacity: on ? 1 : 0.6, zIndex: i === cur ? 3 : 2}}><div style={{display: 'flex', alignItems: 'center', gap: 8}}><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: i === cur ? '#fff' : CG}}>{i + 1}</span><Ico n={ic} size={40} c={i === cur ? '#fff' : NAVY} /></div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: i === cur ? '#fff' : INK}}>{l}</div></div>; })}
      <div style={{position: 'absolute', left: cx - 140, top: cy - 140, width: 280, height: 280, borderRadius: 140, background: '#fff', border: `6px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pop(t, at)}}>{cur >= 0 && <div key={cur} style={{transform: `scale(${Math.min(1, sp(t, steps[cur][2], 9, 12))})`}}><Ico n={steps[cur][1]} size={150} c={CG} /></div>}</div>
    </>
  );
};

/* ═════════════ 24. Anneau des douze mois : deux exercices à six mois d'écart ═════════════ */
const MOIS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const EMonths: React.FC<{cx: number; cy: number; at: number; two: number; six: number}> = ({cx, cy, at, two, six}) => {
  const t = useT();
  const rot = Math.max(0, t - at) * 12;
  const arcP = prog(t, six, six + 1.0, easeInOut);
  const R = 290;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g transform={`rotate(${rot} ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#E4DCCB" strokeWidth={70} />
        <path d={`M ${cx} ${cy - R} A ${R} ${R} 0 0 1 ${cx} ${cy + R}`} fill="none" stroke={CY} strokeWidth={70} pathLength={1} strokeDasharray={`${arcP} 1`} opacity={0.85} />
        {MOIS.map((m, i) => { const a = ((i / 12) * 360 * Math.PI) / 180; const x = cx + Math.sin(a) * R, y = cy - Math.cos(a) * R; const ex = (i === 0 || i === 6) && t > two + (i ? 0.4 : 0); return <g key={i} transform={`rotate(${-rot} ${x} ${y})`}><circle cx={x} cy={y} r={ex ? 40 : 30} fill={ex ? CG : '#fff'} stroke={NBK} strokeWidth={4} /><text x={x} y={y + 12} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={32} fill={ex ? '#fff' : NBK}>{m}</text></g>; })}
      </g>
    </svg>
  );
};

/* ═════════════ 25. Fiche d'évaluation : le stylo coche les lignes ═════════════ */
const EChecklist: React.FC<{x: number; y: number; at: number; rows: [string, number, boolean][]}> = ({x, y, at, rows}) => {
  const t = useT();
  const last = rows.reduce((acc, r, i) => (t >= r[1] ? i : acc), -1);
  const pen = last >= 0 ? prog(t, rows[last][1], rows[last][1] + 0.4) : 0;
  const py = 150 + Math.max(0, last) * 120;
  return (
    <Abs x={x} y={y} w={700} h={150 + rows.length * 120 + 40} style={{opacity: pop(t, at), transform: `rotate(-2deg) translateY(${(1 - pop(t, at)) * 80}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: '#fff', border: `6px solid ${NBK}`, borderRadius: 18, boxShadow: `10px 10px 0 ${NAVY}`}} />
      <div style={{position: 'absolute', left: 250, top: -30, width: 200, height: 60, background: '#8A96A8', border: `5px solid ${NBK}`, borderRadius: 14}} />
      <div style={{position: 'absolute', left: 40, top: 50, ...CAP, fontSize: 26, color: NAVY}}>Fiche d'évaluation</div>
      {rows.map(([l, a, ok], i) => { const c = prog(t, a, a + 0.4); return <div key={l} style={{position: 'absolute', left: 40, top: 120 + i * 120, width: 620, height: 90, display: 'flex', alignItems: 'center', gap: 20, borderBottom: '3px solid #EEF1F5'}}><div style={{width: 60, height: 60, border: `5px solid ${NBK}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><svg width={50} height={50}>{ok ? <path d="M 8 26 L 20 38 L 42 12" fill="none" stroke={CG} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${c} 1`} /> : <path d="M 25 8 A 17 17 0 1 1 9 30 M 9 30 L 4 20 M 9 30 L 19 28" fill="none" stroke={CO} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${c} 1`} />}</svg></div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: t > a ? INK : '#B9C0C8'}}>{l}</div></div>; })}
      {last >= 0 && <svg width={160} height={160} style={{position: 'absolute', left: 60 + Math.sin(pen * Math.PI * 3) * 20, top: py - 120 + pen * 20}}><g transform="rotate(35 80 80)"><rect x={66} y={0} width={28} height={120} rx={6} fill={NAVY} stroke={NBK} strokeWidth={4} /><polygon points="66,120 94,120 80,150" fill="#F3E3C3" stroke={NBK} strokeWidth={4} /></g></svg>}
    </Abs>
  );
};

/* ═════════════ 26. Spirale de progrès : on monte en continu ═════════════ */
const ESpiral: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const p = prog(t, at, at + 1.8, easeInOut);
  const N = 120;
  const pt = (u: number): [number, number] => { const a = u * Math.PI * 2 * 3; return [cx + Math.cos(a) * (60 + u * 230), cy + 220 - u * 460 + Math.sin(a) * 50]; };
  const pts = Array.from({length: Math.max(2, Math.floor(N * p))}, (_, i) => pt(i / N));
  const [hx, hy] = pt(p);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.2)}}>
      <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={CG} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hx} cy={hy} r={26} fill={CY} stroke={NBK} strokeWidth={5} style={{filter: `drop-shadow(0 0 16px ${CY})`}} />
      {p > 0.95 && <polygon points={`${hx - 34},${hy - 30} ${hx},${hy - 80} ${hx + 34},${hy - 30}`} fill={CG} stroke={NBK} strokeWidth={4} />}
    </svg>
  );
};

/* ═════════════ 27. Plume qui tombe en se balançant (« prendre à la légère ») ═════════════ */
const EFeather: React.FC<{cx: number; at: number; y0: number; y1: number; dur: number}> = ({cx, at, y0, y1, dur}) => {
  const t = useT();
  const p = prog(t, at, at + dur, lin);
  const x = cx + Math.sin(p * Math.PI * 4) * 160, y = lerp(y0, y1, p);
  const rot = Math.cos(p * Math.PI * 4) * 35;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d="M 0 -150 C 70 -110 80 20 0 140 C -80 20 -70 -110 0 -150 Z" fill="#FBF7EE" stroke={NBK} strokeWidth={5} />
        <line x1={0} y1={-150} x2={0} y2={190} stroke={NBK} strokeWidth={5} />
        {Array.from({length: 9}, (_, i) => <g key={i}><line x1={0} y1={-110 + i * 26} x2={-50 + Math.abs(i - 4) * 6} y2={-90 + i * 26} stroke="#B9C0C8" strokeWidth={3} /><line x1={0} y1={-110 + i * 26} x2={50 - Math.abs(i - 4) * 6} y2={-90 + i * 26} stroke="#B9C0C8" strokeWidth={3} /></g>)}
      </g>
    </svg>
  );
};

/* ═════════════ 28. Compteur à rouleaux (machine à sous) : 10 000 € ═════════════ */
const EOdometer: React.FC<{x: number; y: number; at: number; digits: string; size?: number; c?: string}> = ({x, y, at, digits, size = 170, c = CR}) => {
  const t = useT();
  const W2 = size * 0.62, H = size * 1.2;
  let di = 0;
  return (
    <Abs x={x} y={y} w={1000} h={H + 40} style={{display: 'flex', justifyContent: 'center', gap: 10, opacity: pop(t, at - 0.2)}}>
      {digits.split('').map((ch, i) => {
        if (!/[0-9]/.test(ch)) return <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: size, color: c, lineHeight: `${H}px`, width: ch === ' ' ? size * 0.25 : undefined}}>{ch === ' ' ? '' : ch}</div>;
        const d = parseInt(ch, 10); const stop = at + 0.5 + di * 0.25; di++;
        const p = prog(t, at, stop, easeOut); const pos = (1 - p) * 30 + d; const off = pos % 10;
        return (
          <div key={i} style={{position: 'relative', width: W2, height: H, overflow: 'hidden', background: '#fff', border: `6px solid ${NBK}`, borderRadius: 14, boxShadow: `6px 6px 0 ${NBK}`}}>
            <div style={{position: 'absolute', left: 0, top: -off * H, width: W2}}>{Array.from({length: 11}, (_, k) => <div key={k} style={{height: H, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: size * 0.9, color: NBK, filter: p < 1 ? `blur(${(1 - p) * 4}px)` : undefined}}>{k % 10}</div>)}</div>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25), transparent 30%, transparent 70%, rgba(0,0,0,0.25))'}} />
          </div>
        );
      })}
    </Abs>
  );
};

/* ═════════════ 29. Écran qui se fissure sous le coup de massue ═════════════ */
const ECrack: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const k = t - at;
  if (k < 0) return null;
  const p = Math.min(1, k / 0.25);
  const shake = k < 0.4 ? Math.sin(k * 80) * 14 * (1 - k / 0.4) : 0;
  return (
    <AbsoluteFill style={{zIndex: 9, pointerEvents: 'none', transform: `translateX(${shake}px)`}}>
      <svg width={1080} height={1920}>
        {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2 + random(`ka${i}`) * 0.3; const L = (300 + random(`kl${i}`) * 500) * p; const mx = cx + Math.cos(a + 0.15) * L * 0.5, my = cy + Math.sin(a + 0.15) * L * 0.5; return <polyline key={i} points={`${cx},${cy} ${mx},${my} ${cx + Math.cos(a) * L},${cy + Math.sin(a) * L}`} fill="none" stroke="#fff" strokeWidth={6} style={{filter: 'drop-shadow(0 0 2px #000)'}} />; })}
        {[90, 180].map((r) => <circle key={r} cx={cx} cy={cy} r={r * p} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="30 18" style={{filter: 'drop-shadow(0 0 2px #000)'}} />)}
      </svg>
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(0, 0.5 - k * 2.5)}} />
    </AbsoluteFill>
  );
};

/* ═════════════ 30. Clou enfoncé en trois coups de marteau ═════════════ */
const ENail: React.FC<{cx: number; cy: number; at: number; hits: number[]}> = ({cx, cy, at, hits}) => {
  const t = useT();
  const done = hits.filter((h) => t >= h).length;
  const depth = done * 50;
  const next = hits.find((h) => t < h);
  const swing = next ? prog(t, next - 0.35, next - 0.05, easeIn) : 0;
  const raise = next ? 1 - prog(t, next - 0.7, next - 0.35, easeOut) : 1;
  const ang = -60 * (1 - swing) * (1 - raise * 0) ;
  const recent = hits.filter((h) => t >= h && t - h < 0.3).length > 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={cx - 360} y={cy + 100} width={720} height={160} fill="#A86F3B" stroke={NBK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${cx - 340} ${cy + 140 + i * 40} q 200 ${-14 + i * 8} 680 0`} fill="none" stroke="#7A4A22" strokeWidth={3} />)}
      <rect x={cx - 9} y={cy - 60 + depth} width={18} height={160} fill="#8A96A8" stroke={NBK} strokeWidth={3} />
      <rect x={cx - 40} y={cy - 74 + depth} width={80} height={16} rx={4} fill="#8A96A8" stroke={NBK} strokeWidth={4} />
      {recent && <circle cx={cx} cy={cy - 74 + depth} r={60} fill="none" stroke={CY} strokeWidth={6} />}
      {done < hits.length || t - hits[hits.length - 1] < 0.6 ? <g transform={`rotate(${next ? ang : 0} ${cx + 300} ${cy - 80 + depth})`}><rect x={cx + 20} y={cy - 96 + depth} width={300} height={28} rx={8} fill="#8A5A2B" stroke={NBK} strokeWidth={5} /><rect x={cx - 40} y={cy - 150 + depth} width={70} height={130} rx={10} fill="#5B6472" stroke={NBK} strokeWidth={6} /></g> : null}
    </svg>
  );
};

/* ═════════════ 31. Cible : la flèche se plante au centre (le résultat) ═════════════ */
const ETarget: React.FC<{cx: number; cy: number; at: number; hit: number}> = ({cx, cy, at, hit}) => {
  const t = useT();
  const f = prog(t, hit - 0.4, hit, easeIn);
  const k = t - hit;
  const wob = k > 0 ? Math.sin(k * 40) * 6 * Math.exp(-k * 6) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {[220, 170, 120, 70, 26].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} fill={i % 2 ? '#fff' : CR} stroke={NBK} strokeWidth={5} />)}
      <g transform={`translate(${lerp(-700, 0, f)} ${lerp(-240, 0, f)}) rotate(${wob} ${cx} ${cy})`}>
        <line x1={cx - 260} y1={cy - 90} x2={cx} y2={cy} stroke={NBK} strokeWidth={10} />
        <polygon points={`${cx - 260},${cy - 90} ${cx - 300},${cy - 130} ${cx - 240},${cy - 120}`} fill={CY} stroke={NBK} strokeWidth={3} />
        <polygon points={`${cx - 260},${cy - 90} ${cx - 310},${cy - 80} ${cx - 270},${cy - 50}`} fill={CY} stroke={NBK} strokeWidth={3} />
      </g>
      {k > 0 && k < 0.5 && <circle cx={cx} cy={cy} r={30 + k * 400} fill="none" stroke={CY} strokeWidth={8} opacity={1 - k * 2} />}
    </svg>
  );
};

/* ═════════════ 32. Ronde de l'unité : la sécurité, l'affaire de toutes et de tous ═════════════ */
const EUnity: React.FC<{cx: number; cy: number; at: number; R?: number}> = ({cx, cy, at, R = 300}) => {
  const t = useT();
  const n = 12;
  const rot = Math.max(0, t - at) * 14;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={CG} strokeWidth={10} strokeDasharray="4 18" opacity={pop(t, at + 0.6)} />
      {Array.from({length: n}, (_, i) => { const q = Math.min(1, sp(t, at + i * 0.08, 9, 12)); const a = ((i / n) * 360 + rot) * Math.PI / 180; const x = cx + Math.cos(a) * R * q, y = cy + Math.sin(a) * R * q; const c = ['#4B6CB7', CO, '#2E9C8E', CY, '#C2185B', CG][i % 6]; return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`} opacity={q}><circle cy={-34} r={20} fill="#6B4A2E" /><path d="M -26 30 Q -26 -10 0 -10 Q 26 -10 26 30 Z" fill={c} stroke={NBK} strokeWidth={3} /></g>; })}
      <g transform={`translate(${cx} ${cy}) scale(${Math.min(1, sp(t, at + 1.0, 8, 12))})`}><path d="M 0 -120 L 100 -80 L 100 10 Q 100 90 0 130 Q -100 90 -100 10 L -100 -80 Z" fill={CG} stroke={NBK} strokeWidth={8} /><path d="M -45 0 L -10 35 L 50 -30" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  );
};

/* ═════════════ Palette des lois invisibles ═════════════ */
const LY = '#F5C400', LN = '#1F3A68', LR = '#E2483B', LG = '#1E9E5A', LB = '#1F6FD1';
Object.assign(LUC, {ArrowRight});

/* ═════════════ 1. Modèle du fromage suisse en 3D : les trous s'alignent, le danger traverse ═════════════ */
const LSwiss: React.FC<{cy: number; at: number; align: number; shoot: number; n?: number}> = ({cy, at, align, shoot, n = 5}) => {
  const t = useT();
  const al = prog(t, align, align + 1.0, easeInOut);
  const sh = prog(t, shoot, shoot + 1.1, easeIn);
  const k = t - shoot - 1.1;
  const gap = Math.min(170, 860 / (n - 1)), x0 = 540 - ((n - 1) * gap) / 2;
  const HY = cy;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <defs><linearGradient id="chz" x1="0" x2="1"><stop offset="0%" stopColor="#FFE07A" /><stop offset="100%" stopColor="#F2B705" /></linearGradient></defs>
      {Array.from({length: n}, (_, i) => {
        const x = x0 + i * gap; const q = Math.min(1, sp(t, at + i * 0.12, 8, 12));
        const off = (random(`sw${i}`) - 0.5) * 300 * (1 - al);
        const holes: [number, number, number][] = [[0, off, 30], [-30, -190 + random(`sh${i}`) * 60, 20], [25, 170 - random(`sk${i}`) * 50, 24], [-20, 110 + random(`sj${i}`) * 30, 14]];
        return (
          <g key={i} transform={`translate(${x} ${HY}) scale(${q})`}>
            <path d="M -40 -300 L 40 -260 L 40 300 L -40 260 Z" fill="url(#chz)" stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M -40 -300 L -62 -290 L -62 270 L -40 260 Z" fill="#D49A00" stroke={NBK} strokeWidth={5} strokeLinejoin="round" />
            {holes.map(([hx, hy, r], j) => <ellipse key={j} cx={hx * 0.5} cy={hy} rx={r * 0.55} ry={r} fill="#8A5A00" opacity={0.85} />)}
            <ellipse cx={0} cy={off} rx={18} ry={32} fill="#3A2500" />
          </g>
        );
      })}
      {sh > 0 && <><line x1={x0 - 160} y1={HY} x2={lerp(x0 - 160, x0 + (n - 1) * gap + 180, sh)} y2={HY} stroke={LR} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${LR})`}} /><polygon points={`${lerp(x0 - 160, x0 + (n - 1) * gap + 180, sh)},${HY - 28} ${lerp(x0 - 160, x0 + (n - 1) * gap + 180, sh) + 48},${HY} ${lerp(x0 - 160, x0 + (n - 1) * gap + 180, sh)},${HY + 28}`} fill={LR} stroke={NBK} strokeWidth={4} /></>}
      {k > 0 && k < 0.6 && <circle cx={x0 + (n - 1) * gap + 230} cy={HY} r={30 + k * 300} fill="none" stroke={LR} strokeWidth={10} opacity={1 - k / 0.6} />}
    </svg>
  );
};

/* ═════════════ 2. Iceberg : la caméra plonge sous la ligne d'eau ═════════════ */
const LIceberg: React.FC<{at: number; dive: number; top: [string, number][]; bottom: [string, number][]}> = ({at, dive, top, bottom}) => {
  const t = useT();
  const d = prog(t, dive, dive + 1.4, easeInOut);
  const wl = 820 - d * 360;
  const k = Math.max(0, t - at);
  return (
    <AbsoluteFill style={{opacity: pop(t, at), overflow: 'hidden', clipPath: 'inset(440px 0 0 0)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3D8BD9" /><stop offset="100%" stopColor="#0C2E5C" /></linearGradient><linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#B9DDF7" /></linearGradient></defs>
        <rect x={0} y={wl} width={1080} height={1920 - wl} fill="url(#sea)" />
        <g transform={`translate(0 ${-d * 360})`}>
          <polygon points="540,560 640,660 700,820 380,820 450,650" fill="url(#ice)" stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
          <polygon points="380,820 700,820 860,1000 900,1200 760,1420 420,1460 220,1260 240,1000" fill="#9CCBEF" stroke={NBK} strokeWidth={6} strokeLinejoin="round" opacity={0.92} />
        </g>
        <path d={`M 0 ${wl} ${Array.from({length: 28}, (_, i) => `Q ${i * 40 + 20} ${wl - 10 * Math.sin(k * 3 + i)} ${(i + 1) * 40} ${wl}`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />
        {Array.from({length: 10}, (_, i) => { const yy = 1900 - ((k * 120 + i * 170) % (1900 - wl)); return yy > wl ? <circle key={i} cx={120 + i * 90} cy={yy} r={5 + (i % 3) * 3} fill="none" stroke="#BFE3FF" strokeWidth={2} opacity={0.6} /> : null; })}
      </svg>
      {top.map(([l, a], i) => <div key={l} style={{position: 'absolute', left: 140 + i * 520, top: 600 - d * 360, ...nb('#fff', 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: LN, transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`, whiteSpace: 'nowrap'}}>{l}</div>)}
      {bottom.map(([l, a], i) => <div key={l} style={{position: 'absolute', left: 260 + (i % 2) * 300, top: 1000 + i * 110 - d * 360, ...nb(LY, 6), borderColor: NBK, padding: '10px 22px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: NBK, transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`, whiteSpace: 'nowrap', boxShadow: `0 0 30px rgba(245,196,0,0.6)`}}>{l}</div>)}
    </AbsoluteFill>
  );
};

/* ═════════════ 3. Tour de blocs : chaque jour sans accident est un succès fragile ═════════════ */
const LJenga: React.FC<{cx: number; base: number; at: number; pull: number}> = ({cx, base, at, pull}) => {
  const t = useT();
  const p = prog(t, pull, pull + 0.9, easeInOut);
  const wob = t > pull + 0.6 ? Math.sin((t - pull - 0.6) * 9) * 3.5 * Math.exp(-(t - pull - 0.6) * 0.8) : 0;
  const L = 14, bh = 46, bw = 300;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={cx - 260} y={base} width={520} height={22} rx={8} fill="#5B6472" />
      <g transform={`rotate(${wob} ${cx} ${base})`}>
        {Array.from({length: L}, (_, r) => { const y = base - (r + 1) * bh; const q = prog(t, at + r * 0.06, at + r * 0.06 + 0.3, easeOut); return (
          <g key={r} opacity={q} transform={`translate(0 ${(1 - q) * -80})`}>
            {r % 2 === 0 ? [0, 1, 2].map((c) => { const out = r === 5 && c === 1 ? p * 360 : 0; const holeMissing = r === 3 && c === 0; return holeMissing ? null : <rect key={c} x={cx - bw / 2 + c * (bw / 3) + 2 + out} y={y} width={bw / 3 - 4} height={bh - 4} rx={5} fill={r === 5 && c === 1 ? LY : '#E2B47A'} stroke={NBK} strokeWidth={3} />; }) : <rect x={cx - bw / 2} y={y} width={bw} height={bh - 4} rx={5} fill="#D9A566" stroke={NBK} strokeWidth={3} />}
          </g>
        ); })}
      </g>
      {p > 0 && <g transform={`translate(${cx + 30 + p * 360} ${base - 6 * bh + 20})`}><path d="M 0 0 q 40 -30 90 -10 q 30 14 70 10 l 0 30 q -60 10 -100 0 q -40 10 -60 -30 z" fill="#8D5524" stroke={NBK} strokeWidth={4} /></g>}
    </svg>
  );
};

/* ═════════════ 4. Papier déchiré : terrain réel contre procédure écrite ═════════════ */
const LTorn: React.FC<{at: number; tear: number; left: [string, [string, number][]]; right: [string, [string, number][]]; y?: number; h?: number}> = ({at, tear, left, right, y = 470, h = 840}) => {
  const t = useT();
  const s0 = prog(t, tear, tear + 0.8, easeOut);
  const zig = Array.from({length: Math.ceil(h / 40) + 1}, (_, i) => `${540 + (i % 2 ? 18 : -18)},${Math.min(h, i * 40)}`).join(' ');
  const half = (side: 'l' | 'r', title: string, items: [string, number][], c: string) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: h, clipPath: side === 'l' ? `polygon(0 0, ${zig.split(' ').map((p) => p.replace(',', 'px ') + 'px').join(', ')}, 0 ${h}px)` : `polygon(1080px 0, ${zig.split(' ').map((p) => p.replace(',', 'px ') + 'px').join(', ')}, 1080px ${h}px)`, transform: `translateX(${(side === 'l' ? -1 : 1) * s0 * 40}px) rotate(${(side === 'l' ? -1 : 1) * s0 * 2}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: side === 'l' ? '#FFF6D8' : '#EEF2F8', border: `6px solid ${NBK}`}} />
      <div style={{position: 'absolute', left: side === 'l' ? 50 : 600, top: 40, width: 430}}>
        <div style={{...nb(c, 5), borderColor: NBK, padding: '8px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: '#fff', display: 'inline-block'}}>{title}</div>
        {items.map(([it, ia]) => <div key={it} style={{marginTop: 34, fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: INK, opacity: pop(t, ia), transform: `translateX(${(1 - pop(t, ia)) * (side === 'l' ? -40 : 40)}px)`}}>{side === 'l' ? '≈ ' : '▪ '}{it}</div>)}
      </div>
      <div style={{position: 'absolute', left: side === 'l' ? 130 : 680, top: h - 330, opacity: 0.85 * pop(t, tear + 0.5)}}><Ico n={side === 'l' ? 'Route' : 'ClipboardList'} size={260} c={c} /></div>
    </div>
  );
  return (
    <Abs x={0} y={y} w={1080} h={h} style={{opacity: pop(t, at)}}>
      {half('l', left[0], left[1], LR)}{half('r', right[0], right[1], LN)}
    </Abs>
  );
};

/* ═════════════ 5. Signal faible : un minuscule pic détecté puis amplifié ═════════════ */
const LWeak: React.FC<{cy: number; at: number; amp: number}> = ({cy, at, amp}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const A = prog(t, amp, amp + 0.8, easeOut);
  const pts = Array.from({length: 120}, (_, i) => { const x = 60 + i * 8; const base = Math.sin(i * 0.6 + k * 6) * 8 + (random(`ns${i}${Math.floor(t * 10)}`) - 0.5) * 6; const spike = Math.exp(-((i - 70) ** 2) / 12) * (14 + A * 220) * Math.sin(k * 10 + i) ; return `${x},${cy + base - Math.abs(spike)}`; });
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={40} y={cy - 300} width={1000} height={420} rx={24} fill="#0E1A2E" stroke={NBK} strokeWidth={8} />
      {Array.from({length: 11}, (_, i) => <line key={i} x1={60 + i * 96} y1={cy - 280} x2={60 + i * 96} y2={cy + 100} stroke="#1E3A5C" strokeWidth={2} />)}
      <polyline points={pts.join(' ')} fill="none" stroke="#7CFFB0" strokeWidth={4} style={{filter: 'drop-shadow(0 0 6px #39FF8E)'}} />
      {A > 0 && <><circle cx={620} cy={cy - 40 - A * 160} r={40 + 20 * Math.sin(t * 8)} fill="none" stroke={LY} strokeWidth={5} /><text x={690} y={cy - 70 - A * 160} fontFamily={MONO} fontWeight={700} fontSize={30} fill={LY}>SIGNAL FAIBLE</text></>}
    </svg>
  );
};

/* ═════════════ 6. Engrenages tolérants : une dent casse, le système continue de tourner ═════════════ */
const LGearsTol: React.FC<{cy: number; at: number; brk: number}> = ({cy, at, brk}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const b = t > brk;
  const sh = b && t - brk < 0.4 ? Math.sin((t - brk) * 60) * 8 : 0;
  const gp = (r: number, n: number, missing = -1) => { const pts: string[] = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; const tooth = i % 2 === 0 && Math.floor(i / 2) !== missing; const rr = tooth ? r + 20 : r; const a2 = a + Math.PI / (n * 2); pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`, `${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)}`); } return `M ${pts.join(' L ')} Z`; };
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g transform={`translate(${sh} 0)`}>
        <g transform={`translate(330 ${cy}) rotate(${k * 40})`}><path d={gp(150, 12, b ? 3 : -1)} fill={LN} stroke={NBK} strokeWidth={6} /><circle r={50} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
        <g transform={`translate(${330 + 150 + 20 + 110 - 2} ${cy - 40}) rotate(${-k * 40 * (150 / 110) + 8})`}><path d={gp(110, 9)} fill={LY} stroke={NBK} strokeWidth={6} /><circle r={36} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
        <g transform={`translate(560 ${cy + 230}) rotate(${-k * 40 * (150 / 100) + 4})`} opacity={b ? 1 : 0.35}><path d={gp(100, 8)} fill={LG} stroke={NBK} strokeWidth={6} /><circle r={30} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
      </g>
      {b && t - brk < 0.8 && <g transform={`translate(${330 + Math.cos(3 * Math.PI / 6 + k * 0.7) * 170} ${cy + 120 + (t - brk) * 400})`}><rect x={-14} y={-10} width={28} height={20} fill={LR} stroke={NBK} strokeWidth={3} transform={`rotate(${(t - brk) * 720})`} /></g>}
      {b && <text x={560} y={cy + 380} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={LG} opacity={pop(t, brk + 0.3)}>LE SYSTÈME CONTINUE</text>}
    </svg>
  );
};

/* ═════════════ 7. Ce que les managers DISENT / ce qu'ils FONT : écran partagé qui se désynchronise ═════════════ */
const LSayDo: React.FC<{at: number; say: [string, number]; doIt: [string, number]; y?: number}> = ({at, say, doIt, y = 480}) => {
  const t = useT();
  const sq = Math.min(1, sp(t, say[1], 9, 12)), dq = Math.min(1, sp(t, doIt[1], 9, 12));
  const glitch = t > doIt[1] && t < doIt[1] + 0.5 ? (random(`gl${Math.floor(t * 30)}`) - 0.5) * 30 : 0;
  const k = Math.max(0, t - doIt[1]);
  return (
    <Abs x={40} y={y} w={1000} h={760} style={{opacity: pop(t, at)}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 480, height: 760, ...nb('#FFF6D8', 8), borderColor: NBK, overflow: 'hidden'}}>
        <div style={{...CAP, fontSize: 26, color: LN, margin: 26}}>Ce qu'ils DISENT</div>
        <div style={{position: 'absolute', left: 140, top: 120, transform: `scale(${sq}) rotate(${Math.sin(t * 6) * 4}deg)`}}><Ico n="Megaphone" size={200} c={LN} /></div>
        <div style={{position: 'absolute', left: 30, top: 380, width: 420, ...nb('#fff', 5), borderColor: NBK, padding: '18px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: INK, transform: `scale(${sq})`, transformOrigin: '20% 0'}}>« {say[0]} »</div>
      </div>
      <div style={{position: 'absolute', left: 520, top: 0, width: 480, height: 760, ...nb('#FFE5E2', 8), borderColor: NBK, overflow: 'hidden', transform: `translateX(${glitch}px)`}}>
        <div style={{...CAP, fontSize: 26, color: LR, margin: 26}}>Ce qu'ils FONT</div>
        <svg width={480} height={330} style={{position: 'absolute', left: 0, top: 80, opacity: dq}}>
          <rect x={250} y={190} width={180} height={24} fill={LR} stroke={NBK} strokeWidth={4} /><rect x={250} y={190} width={180} height={24} fill="url(#stp)" />
          <defs><pattern id="stp" width="40" height="24" patternUnits="userSpaceOnUse"><rect width="20" height="24" fill="#fff" /></pattern></defs>
          <rect x={262} y={214} width={14} height={90} fill={NBK} /><rect x={404} y={214} width={14} height={90} fill={NBK} />
          <g transform={`translate(${80 + Math.min(1, k / 1.2) * 300} ${150 - Math.sin(Math.min(1, k / 1.2) * Math.PI) * 120})`}>
            <circle cx={0} cy={-60} r={22} fill="#6B4A2E" /><rect x={-20} y={-36} width={40} height={70} rx={14} fill={LN} />
            <line x1={-10} y1={34} x2={-34 + Math.sin(k * 14) * 18} y2={90} stroke={NBK} strokeWidth={12} strokeLinecap="round" /><line x1={10} y1={34} x2={34 - Math.sin(k * 14) * 18} y2={90} stroke={NBK} strokeWidth={12} strokeLinecap="round" />
            <rect x={22} y={-20} width={40} height={30} rx={4} fill="#8A5A2B" stroke={NBK} strokeWidth={3} />
          </g>
          <g transform="translate(400 70)"><circle r={46} fill="#fff" stroke={NBK} strokeWidth={5} /><line x1={0} y1={0} x2={0} y2={-34} stroke={NBK} strokeWidth={5} transform={`rotate(${t * 360})`} /><line x1={0} y1={0} x2={22} y2={0} stroke={NBK} strokeWidth={5} /></g>
        </svg>
        <div style={{position: 'absolute', left: 30, top: 440, width: 420, ...nb('#fff', 5), borderColor: NBK, padding: '18px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: INK, transform: `scale(${dq})`, transformOrigin: '20% 0'}}>{doIt[0]}</div>
      </div>
      {t > doIt[1] + 0.3 && <div style={{position: 'absolute', left: 470, top: 300, width: 60, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 120, color: LR, transform: `scale(${Math.min(1, sp(t, doIt[1] + 0.3, 9, 10))})`, textShadow: `4px 4px 0 ${NBK}`}}>≠</div>}
    </Abs>
  );
};

/* ═════════════ 8. Calendrier qui s'effeuille sur une pellicule : chaque jour ═════════════ */
const LDaily: React.FC<{cy: number; at: number; dur: number}> = ({cy, at, dur}) => {
  const t = useT();
  const p = prog(t, at, at + dur, lin);
  const day = 1 + Math.floor(p * 29);
  const fl = (p * 29) % 1;
  return (
    <>
      <Abs x={0} y={cy + 200} w={1080} h={150} style={{background: NBK, opacity: pop(t, at), overflow: 'hidden'}}>
        {Array.from({length: 30}, (_, i) => <div key={i} style={{position: 'absolute', left: ((i * 60 - t * 240) % 1800 + 1800) % 1800 - 60, top: 10, width: 36, height: 22, borderRadius: 5, background: '#EEE'}} />)}
        {Array.from({length: 30}, (_, i) => <div key={`b${i}`} style={{position: 'absolute', left: ((i * 60 - t * 240) % 1800 + 1800) % 1800 - 60, top: 118, width: 36, height: 22, borderRadius: 5, background: '#EEE'}} />)}
        {Array.from({length: 8}, (_, i) => <div key={`f${i}`} style={{position: 'absolute', left: ((i * 220 - t * 240) % 1760 + 1760) % 1760 - 220, top: 40, width: 200, height: 70, background: i % 2 ? '#2E4A72' : '#5B3A2E', border: '3px solid #EEE', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={['HardHat', 'ShieldCheck', 'Users', 'Eye'][i % 4]} size={44} c="#fff" /></div>)}
      </Abs>
      <Abs x={340} y={cy - 260} w={400} h={420} style={{opacity: pop(t, at), perspective: 1000}}>
        <div style={{position: 'absolute', inset: 0, ...nb('#fff', 8), borderColor: NBK}}><div style={{height: 100, background: LR, borderBottom: `6px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...CAP, fontSize: 40, color: '#fff'}}>JOUR</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 200, color: NBK, textAlign: 'center', lineHeight: '300px'}}>{day}</div></div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 400, height: 320, background: '#fff', border: `6px solid ${NBK}`, transformOrigin: '50% 0', transform: `rotateX(${fl * 160}deg)`, opacity: 1 - fl, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 200, color: '#B9C0C8'}}>{Math.max(1, day - 1)}</div>
      </Abs>
    </>
  );
};

/* ═════════════ 9. Balance : coût de la prévention contre coût d'un accident ═════════════ */
const LBalance: React.FC<{cy: number; at: number; tip: number; l: string; r: string}> = ({cy, at, tip, l, r}) => {
  const t = useT();
  const a = -16 * prog(t, tip, tip + 0.9, easeOut) + (t > tip + 0.9 ? Math.sin((t - tip - 0.9) * 6) * 1.5 * Math.exp(-(t - tip - 0.9)) : 0);
  const rad = (a * Math.PI) / 180;
  const lx = 540 - Math.cos(rad) * 320, ly = cy - Math.sin(rad) * 320 * -1;
  const rx = 540 + Math.cos(rad) * 320, ry = cy + Math.sin(rad) * 320 * -1;
  const pan = (x: number, y: number, label: string, c: string, big: boolean) => <g><line x1={x} y1={y} x2={x - 90} y2={y + 160} stroke={NBK} strokeWidth={4} /><line x1={x} y1={y} x2={x + 90} y2={y + 160} stroke={NBK} strokeWidth={4} /><path d={`M ${x - 120} ${y + 160} Q ${x} ${y + 230} ${x + 120} ${y + 160} Z`} fill={c} stroke={NBK} strokeWidth={6} />{big ? [0, 1, 2, 3, 4].map((i) => <rect key={i} x={x - 70 + (i % 3) * 50} y={y + 110 - Math.floor(i / 3) * 40} width={44} height={34} rx={6} fill={LR} stroke={NBK} strokeWidth={3} />) : <circle cx={x} cy={y + 140} r={22} fill={LG} stroke={NBK} strokeWidth={3} />}<text x={x} y={y + 280} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={36} fill={NBK}>{label}</text></g>;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <polygon points={`540,${cy - 20} 500,${cy + 420} 580,${cy + 420}`} fill="#8A96A8" stroke={NBK} strokeWidth={6} />
      <rect x={420} y={cy + 410} width={240} height={30} rx={10} fill="#5B6472" stroke={NBK} strokeWidth={5} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={NBK} strokeWidth={16} strokeLinecap="round" />
      <circle cx={540} cy={cy} r={22} fill={LY} stroke={NBK} strokeWidth={5} />
      {pan(lx, ly, l, '#D7F5E3', false)}{pan(rx, ry, r, '#FFE0DC', true)}
    </svg>
  );
};

/* ═════════════ 10. Avion de papier (l'erreur) rattrapé par un filet (le système tolérant) ═════════════ */
const LPlane: React.FC<{cy: number; at: number; net: number}> = ({cy, at, net}) => {
  const t = useT();
  const p = prog(t, at, at + 2.0, easeIn);
  const x = lerp(80, 760, p), y = cy - 200 + Math.sin(p * Math.PI * 1.5) * 60 + p * p * 300;
  const nq = Math.min(1, sp(t, net, 8, 10));
  const caught = t > at + 2.0;
  const sag = caught ? 60 * Math.exp(-(t - at - 2.0) * 3) * Math.cos((t - at - 2.0) * 12) + 40 : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <g opacity={nq}><line x1={560} y1={cy + 60} x2={560} y2={cy + 260} stroke={NBK} strokeWidth={8} /><line x1={980} y1={cy + 60} x2={980} y2={cy + 260} stroke={NBK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M 560 ${cy + 80 + i * 18} Q 770 ${cy + 120 + i * 18 + sag} 980 ${cy + 80 + i * 18}`} fill="none" stroke={LG} strokeWidth={3} />)}
        {Array.from({length: 12}, (_, i) => <line key={`v${i}`} x1={560 + i * 38} y1={cy + 80} x2={560 + i * 38} y2={cy + 230 + Math.sin((i / 11) * Math.PI) * sag} stroke={LG} strokeWidth={3} />)}</g>
      <g transform={`translate(${caught ? 770 : x} ${caught ? cy + 140 + sag : y}) rotate(${caught ? 10 : 15 + p * 30})`} opacity={pop(t, at)}>
        <polygon points="-70,0 70,-10 -20,10" fill="#fff" stroke={NBK} strokeWidth={4} /><polygon points="-70,0 70,-10 -30,40" fill="#E6EAF0" stroke={NBK} strokeWidth={4} />
      </g>
      {!caught && <path d={Array.from({length: 20}, (_, i) => { const pp = Math.max(0, p - i * 0.02); return `${i ? 'L' : 'M'} ${lerp(80, 760, pp)} ${cy - 200 + Math.sin(pp * Math.PI * 1.5) * 60 + pp * pp * 300}`; }).join(' ')} fill="none" stroke="#B9C0C8" strokeWidth={4} strokeDasharray="8 10" />}
    </svg>
  );
};

/* ═════════════ 11. Carte de loi : le numéro se retourne comme une plaque de gare ═════════════ */
const LLaw: React.FC<{n: number; title: string; at: number; c?: string; y?: number}> = ({n, title, at, c = LN, y = 470}) => {
  const t = useT();
  const f = prog(t, at, at + 0.7, easeOut);
  const digits = String(n).padStart(2, '0').split('');
  return (
    <Abs x={60} y={y} w={960} h={300} style={{opacity: pop(t, at - 0.1)}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 300, ...nb('#fff', 10), borderColor: NBK, boxShadow: `10px 10px 0 ${c}`}} />
      <div style={{position: 'absolute', left: 30, top: 30, ...CAP, fontSize: 26, color: DIM}}>Loi n°</div>
      <div style={{position: 'absolute', left: 30, top: 80, display: 'flex', gap: 10, perspective: 600}}>
        {digits.map((d, i) => { const fi = prog(t, at + i * 0.15, at + i * 0.15 + 0.5, easeOut); return <div key={i} style={{position: 'relative', width: 110, height: 170, background: NBK, borderRadius: 14, overflow: 'hidden'}}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 140, color: LY}}>{d}</div><div style={{position: 'absolute', left: 0, top: 0, width: 110, height: 85, background: '#2B3038', transformOrigin: '50% 100%', transform: `rotateX(${fi * 180}deg)`, backfaceVisibility: 'hidden'}} /><div style={{position: 'absolute', left: 0, top: 84, width: 110, height: 3, background: '#000'}} /></div>; })}
      </div>
      <div style={{position: 'absolute', left: 290, top: 60, width: 640, fontFamily: sansFont, fontWeight: 900, fontSize: title.length > 40 ? 40 : 48, lineHeight: 1.15, color: INK, opacity: f, transform: `translateX(${(1 - f) * 40}px)`}}>{title}</div>
    </Abs>
  );
};

/* ═════════════ 12. Le manuel fermé dont la lumière s'échappe : ce qu'on ne trouve pas dans les manuels ═════════════ */
const LBook: React.FC<{cx: number; cy: number; at: number; open: number}> = ({cx, cy, at, open}) => {
  const t = useT();
  const o = prog(t, open, open + 1.0, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {o > 0 && Array.from({length: 9}, (_, i) => { const a = -60 + i * 15; const L = 520 * o; return <polygon key={i} points={`${cx},${cy - 40} ${cx + Math.sin(((a - 4) * Math.PI) / 180) * L},${cy - 40 - Math.cos(((a - 4) * Math.PI) / 180) * L} ${cx + Math.sin(((a + 4) * Math.PI) / 180) * L},${cy - 40 - Math.cos(((a + 4) * Math.PI) / 180) * L}`} fill={LY} opacity={0.25 + 0.15 * Math.sin(t * 4 + i)} />; })}
      <g transform={`translate(${cx} ${cy})`}>
        <rect x={-260} y={-40} width={520} height={200} rx={10} fill="#E6E9EE" stroke={NBK} strokeWidth={6} />
        {Array.from({length: 6}, (_, i) => <line key={i} x1={-250} y1={-20 + i * 30} x2={250} y2={-20 + i * 30} stroke="#B9C0C8" strokeWidth={3} />)}
        <g transform={`translate(0 -40) scale(1 ${1 - 1.75 * o}) translate(0 40)`}><rect x={-262} y={-40} width={524} height={200} rx={10} fill={1 - 1.75 * o > 0 ? LN : "#2B4C80"} stroke={NBK} strokeWidth={6} /><rect x={-200} y={30} width={400} height={60} rx={8} fill="#fff" opacity={1 - 1.75 * o > 0 ? 1 : 0} /><text x={0} y={72} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={NBK} opacity={1 - 1.75 * o > 0 ? 1 : 0}>MANUEL QHSE</text></g>
        <rect x={-260} y={150} width={520} height={30} rx={8} fill={LN} stroke={NBK} strokeWidth={6} />
        
      </g>
      {o > 0.5 && Array.from({length: 12}, (_, i) => { const u = ((t * 0.5 + i / 12) % 1); return <circle key={i} cx={cx - 200 + random(`bk${i}`) * 400} cy={cy - 60 - u * 480} r={6 + (i % 3) * 3} fill={LY} opacity={1 - u} />; })}
    </svg>
  );
};

/* ═════════════ 13. Empreintes du leader : les autres marchent dans ses pas ═════════════ */
const LSteps: React.FC<{y: number; at: number; follow: number}> = ({y, at, follow}) => {
  const t = useT();
  const n = 9;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {Array.from({length: n}, (_, i) => { const x = 120 + i * 105, yy = y + (i % 2 ? 50 : -10); const q = prog(t, at + i * 0.25, at + i * 0.25 + 0.2); const f2 = prog(t, follow + i * 0.25, follow + i * 0.25 + 0.2); return <g key={i} transform={`translate(${x} ${yy}) rotate(90)`}><ellipse rx={20} ry={36} fill={LN} opacity={q} /><ellipse cy={-48} rx={14} ry={12} fill={LN} opacity={q} /><ellipse rx={14} ry={26} fill={LY} opacity={f2 * 0.9} /></g>; })}
      <g transform={`translate(${120 + Math.min(n - 1, Math.max(0, (t - at) / 0.25)) * 105} ${y - 180})`}><circle r={34} fill="#6B4A2E" /><rect x={-30} y={34} width={60} height={110} rx={20} fill={LN} stroke={NBK} strokeWidth={4} /><path d="M -40 -20 Q 0 -70 40 -20 Z" fill={LY} stroke={NBK} strokeWidth={4} /></g>
    </svg>
  );
};

/* ═════════════ 14. Sceau de cire « confidentiel » qui se fend : le secret de Polichinelle ═════════════ */
const LSeal: React.FC<{cx: number; cy: number; at: number; crack: number}> = ({cx, cy, at, crack}) => {
  const t = useT();
  const c = prog(t, crack, crack + 0.5, easeOut);
  const o = prog(t, crack + 0.4, crack + 1.2, easeInOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={cx - 360} y={cy - 220} width={720} height={440} rx={14} fill="#F3E3C3" stroke={NBK} strokeWidth={7} />
      <g transform={`translate(0 ${cy - 220}) scale(1 ${1 - 2 * o}) translate(0 ${-(cy - 220)})`}><polygon points={`${cx - 360},${cy - 220} ${cx + 360},${cy - 220} ${cx},${cy + 40}`} fill="#E8D3A8" stroke={NBK} strokeWidth={7} strokeLinejoin="round" /></g>
      <polyline points={`${cx - 360},${cy + 220} ${cx},${cy - 10} ${cx + 360},${cy + 220}`} fill="none" stroke={NBK} strokeWidth={5} opacity={0.4} />
      {o > 0.3 && <text x={cx} y={cy + 40 - o * 160} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={170} fill={LY} stroke={NBK} strokeWidth={6} opacity={o}>25</text>}
      <g transform={`translate(${cx} ${cy + 30}) scale(${1 - o * 0.3})`} opacity={1 - o}>
        {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * c * 30} ${c * 20}) rotate(${sd * c * 20})`}><path d={sd < 0 ? 'M 0 -80 A 80 80 0 0 0 0 80 L 10 30 L -10 0 L 8 -40 Z' : 'M 0 -80 A 80 80 0 0 1 0 80 L 10 30 L -10 0 L 8 -40 Z'} fill="#B3202B" stroke={NBK} strokeWidth={5} /></g>)}
        <text y={14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#FFD9D9" opacity={1 - c}>SECRET</text>
      </g>
    </svg>
  );
};

/* ═════════════ 15. Gravure au laser dans la tête : l'expérience qui s'imprime ═════════════ */
const LEngrave: React.FC<{cx: number; cy: number; at: number; burn: number; text: string}> = ({cx, cy, at, burn, text}) => {
  const t = useT();
  const p = prog(t, burn, burn + 1.6, lin);
  const n = Math.floor(text.length * p);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <path d={`M ${cx - 120} ${cy + 300} L ${cx - 120} ${cy + 180} Q ${cx - 260} ${cy + 120} ${cx - 250} ${cy - 40} Q ${cx - 240} ${cy - 260} ${cx} ${cy - 280} Q ${cx + 250} ${cy - 280} ${cx + 270} ${cy - 60} L ${cx + 330} ${cy + 40} L ${cx + 280} ${cy + 60} L ${cx + 290} ${cy + 140} Q ${cx + 280} ${cy + 200} ${cx + 180} ${cy + 190} L ${cx + 170} ${cy + 300} Z`} fill="#E6EAF0" stroke={NBK} strokeWidth={8} strokeLinejoin="round" />
        {p > 0 && p < 1 && <><line x1={cx + 600} y1={cy - 500} x2={cx - 160 + p * 340} y2={cy - 40} stroke={LR} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${LR})`}} />{Array.from({length: 8}, (_, i) => <circle key={i} cx={cx - 160 + p * 340 + (random(`eg${i}${Math.floor(t * 30)}`) - 0.5) * 60} cy={cy - 40 + (random(`eh${i}${Math.floor(t * 30)}`) - 0.5) * 60} r={4} fill={LY} />)}</>}
      </svg>
      <div style={{position: 'absolute', left: cx - 200, top: cy - 90, width: 400, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 52, color: '#5A2A10', textShadow: '0 0 8px rgba(255,120,0,0.8)', letterSpacing: 2}}>{text.slice(0, n)}</div>
    </>
  );
};

/* ═════════════ 16. Classeurs qui s'empilent, coches d'audit… puis les incidents éclatent quand même ═════════════ */
const LBinders: React.FC<{at: number; audit: number; boom: number}> = ({at, audit, boom}) => {
  const t = useT();
  const sh = t > boom && t < boom + 0.5 ? Math.sin((t - boom) * 70) * 10 : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${sh}px)`}}>
      {Array.from({length: 7}, (_, i) => { const q = Math.min(1, sp(t, at + i * 0.18, 9, 12)); return <div key={i} style={{position: 'absolute', left: 120 + i * 62, top: 640 - (1 - q) * 300, width: 58, height: 420, background: [LN, LB, LG, LY, LR, '#6D4BD8', '#0F9D8F'][i], border: `5px solid ${NBK}`, borderRadius: 8, opacity: q}}><div style={{margin: '30px 8px', height: 120, background: '#fff', borderRadius: 4}} /><div style={{position: 'absolute', left: 14, bottom: 40, width: 22, height: 22, borderRadius: 11, border: `4px solid ${NBK}`, background: '#fff'}} /></div>; })}
      <Abs x={600} y={640} w={380} h={420} style={{...nb('#fff', 8), borderColor: NBK, opacity: pop(t, audit)}}>
        <div style={{...CAP, fontSize: 22, color: LN, margin: 20}}>Audit</div>
        {[0, 1, 2, 3].map((i) => { const c = prog(t, audit + 0.3 + i * 0.25, audit + 0.5 + i * 0.25); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, margin: '18px 24px'}}><div style={{width: 44, height: 44, border: `4px solid ${NBK}`, borderRadius: 8, background: c > 0.5 ? LG : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 30}}>{c > 0.5 ? '✓' : ''}</div><div style={{height: 14, width: 200, borderRadius: 7, background: '#D5DAE2'}} /></div>; })}
      </Abs>
      {t > boom && [[180, 560], [820, 600], [420, 1120], [760, 1150], [260, 900], [940, 980]].map(([x, y], i) => { const q = Math.min(1, sp(t, boom + i * 0.12, 8, 9)); return <div key={i} style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, transform: `scale(${q}) rotate(${(i % 2 ? 1 : -1) * 10}deg)`, filter: `drop-shadow(0 0 16px ${LR})`}}><Ico n="TriangleAlert" size={140} c={LR} /></div>; })}
    </AbsoluteFill>
  );
};

/* ═════════════ 17. Deux rails qui divergent : ce qui est écrit / ce qui se passe vraiment ═════════════ */
const LGap: React.FC<{cy: number; at: number; split: number}> = ({cy, at, split}) => {
  const t = useT();
  const d = prog(t, split, split + 1.8, easeInOut);
  const y1 = (x: number) => cy - 140 * d * Math.max(0, (x - 200) / 760), y2 = (x: number) => cy + 140 * d * Math.max(0, (x - 200) / 760);
  const pts = (f: (x: number) => number) => Array.from({length: 40}, (_, i) => { const x = 80 + i * 24; return `${x},${f(x)}`; }).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <polyline points={pts(y1)} fill="none" stroke={LN} strokeWidth={16} strokeLinecap="round" />
      <polyline points={pts(y2)} fill="none" stroke={LR} strokeWidth={16} strokeLinecap="round" strokeDasharray="1 0" />
      <text x={90} y={cy - 190} fontFamily={sansFont} fontWeight={900} fontSize={46} fill={LN}>▲ Ce qui est écrit</text>
      <text x={90} y={cy + 230} fontFamily={sansFont} fontWeight={900} fontSize={46} fill={LR}>▼ Ce qui se passe vraiment</text>
      {d > 0.3 && <g opacity={d}><line x1={980} y1={y1(980) + 20} x2={980} y2={y2(980) - 20} stroke={NBK} strokeWidth={5} /><polygon points={`968,${y1(980) + 30} 992,${y1(980) + 30} 980,${y1(980) + 10}`} fill={NBK} /><polygon points={`968,${y2(980) - 30} 992,${y2(980) - 30} 980,${y2(980) - 10}`} fill={NBK} /><text x={940} y={cy + 12} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={30} fill={NBK}>DÉCALAGE</text></g>}
    </svg>
  );
};

/* ═════════════ 18. Grille des 25 lois : les tuiles se retournent en vague ═════════════ */
const L25: React.FC<{x: number; y: number; at: number; lit?: number[]; w?: number}> = ({x, y, at, lit = [], w = 900}) => {
  const t = useT();
  const c = w / 5;
  return (
    <Abs x={x} y={y} w={w} h={w} style={{perspective: 1400}}>
      {Array.from({length: 25}, (_, i) => { const r = Math.floor(i / 5), col = i % 5; const d = (r + col) * 0.08; const f = prog(t, at + d, at + d + 0.5, easeOut); const on = lit.includes(i + 1); return <div key={i} style={{position: 'absolute', left: col * c + 6, top: r * c + 6, width: c - 12, height: c - 12, borderRadius: 14, border: `5px solid ${NBK}`, background: f > 0.5 ? (on ? LY : '#fff') : LN, transform: `rotateY(${(1 - f) * 180}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: c * 0.38, color: on ? NBK : LN, boxShadow: on && f > 0.9 ? `0 0 24px ${LY}` : `5px 5px 0 ${NBK}`}}>{f > 0.5 ? i + 1 : ''}</div>; })}
    </Abs>
  );
};

/* ═════════════ 19. Marionnettiste : les lois invisibles tirent les fils de Q, S et E ═════════════ */
const LPuppet: React.FC<{at: number; labels: [string, string, number][]}> = ({at, labels}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const bar = Math.sin(k * 1.8) * 14;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g transform={`rotate(${bar} 540 520)`}><rect x={240} y={505} width={600} height={30} rx={12} fill="#8A5A2B" stroke={NBK} strokeWidth={5} /><rect x={525} y={440} width={30} height={160} rx={12} fill="#8A5A2B" stroke={NBK} strokeWidth={5} /></g>
      {labels.map(([l, c, a], i) => { const x = 270 + i * 270; const sway = Math.sin(k * 2.2 + i) * 18; const by = 940 + Math.sin(k * 2 + i * 1.3) * 30; const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0.25; const sx = 540 + (x - 540) * Math.cos((bar * Math.PI) / 180), sy = 520 + (x - 540) * Math.sin((bar * Math.PI) / 180); return <g key={l}><line x1={sx} y1={sy} x2={x + sway} y2={by - 110} stroke={NBK} strokeWidth={2.5} strokeDasharray="10 6" /><g transform={`translate(${x + sway} ${by}) scale(${q})`}><rect x={-115} y={-110} width={230} height={220} rx={30} fill={c} stroke={NBK} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={110} fill="#fff">{l[0]}</text><text y={160} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={34} fill={NBK}>{l}</text></g></g>; })}
    </svg>
  );
};

/* ═════════════ 20. Organigramme vivant : les impulsions circulent (la dynamique d'une organisation) ═════════════ */
const LOrg: React.FC<{at: number; cy: number}> = ({at, cy}) => {
  const t = useT();
  const nodes: [number, number][] = [[540, cy - 260], [300, cy - 40], [780, cy - 40], [180, cy + 200], [420, cy + 200], [660, cy + 200], [900, cy + 200]];
  const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 5]];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {edges.map(([a, b], i) => { const [x1, y1] = nodes[a], [x2, y2] = nodes[b]; const u = ((t - at) * 0.8 + i * 0.17) % 1; return <g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8A96A8" strokeWidth={5} /><circle cx={lerp(x1, x2, u)} cy={lerp(y1, y2, u)} r={10} fill={LY} stroke={NBK} strokeWidth={3} /></g>; })}
      {nodes.map(([x, y], i) => { const q = Math.min(1, sp(t, at + i * 0.08, 9, 12)); const pulse = 1 + 0.06 * Math.sin(t * 5 + i); return <g key={i} transform={`translate(${x} ${y}) scale(${q * pulse})`}><circle r={i === 0 ? 70 : 52} fill={i === 0 ? LN : '#fff'} stroke={NBK} strokeWidth={6} /><circle cy={-12} r={14} fill={i === 0 ? '#fff' : LN} /><path d="M -24 28 Q -24 6 0 6 Q 24 6 24 28 Z" fill={i === 0 ? '#fff' : LN} /></g>; })}
    </svg>
  );
};

/* ═════════════ 21. Silhouette au centre, orbite des comportements / perceptions / faiblesses ═════════════ */
const LOrbit: React.FC<{cx: number; cy: number; at: number; items: [string, number, string][]}> = ({cx, cy, at, items}) => {
  const t = useT();
  const n = items.length;
  const els = items.map(([l, a, c], i) => { const th = (i / n) * Math.PI * 2 + (t - at) * 0.8; return {l, a, c, x: Math.cos(th) * 360, z: Math.sin(th)}; }).sort((u, v) => u.z - v.z);
  const back = els.filter((e) => e.z < 0), front = els.filter((e) => e.z >= 0);
  const chip = ({l, a, c, x, z}: {l: string; a: number; c: string; x: number; z: number}) => { const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: cx + x, top: cy + z * 140, transform: `translate(-50%, -50%) scale(${q * (0.75 + 0.25 * (z + 1) / 2)})`, ...nb(c, 6), borderColor: NBK, padding: '12px 24px', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: '#fff', whiteSpace: 'nowrap', opacity: 0.55 + 0.45 * (z + 1) / 2}}>{l}</div>; };
  return (
    <>
      {back.map(chip)}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <ellipse cx={cx} cy={cy} rx={360} ry={140} fill="none" stroke="#B9C0C8" strokeWidth={4} strokeDasharray="10 12" />
        <circle cx={cx} cy={cy - 150} r={70} fill={LN} /><path d={`M ${cx - 120} ${cy + 180} Q ${cx - 120} ${cy - 60} ${cx} ${cy - 60} Q ${cx + 120} ${cy - 60} ${cx + 120} ${cy + 180} Z`} fill={LN} />
        <circle cx={cx} cy={cy - 150} r={70 + 10 * Math.sin(t * 3)} fill="none" stroke={LY} strokeWidth={6} opacity={0.6} />
      </svg>
      {front.map(chip)}
    </>
  );
};

/* ═════════════ 22. La responsabilité glisse : un jeton qui descend le rail de l'opérateur au concepteur ═════════════ */
const LSlide: React.FC<{cy: number; at: number; slide: number}> = ({cy, at, slide}) => {
  const t = useT();
  const tilt = prog(t, slide - 0.4, slide, easeOut) * 12;
  const p = prog(t, slide, slide + 1.4, easeIn);
  const x = lerp(220, 860, p);
  const rad = (tilt * Math.PI) / 180;
  const y = cy - 40 - Math.tan(rad) * (540 - x);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g transform={`rotate(${tilt} 540 ${cy})`}><rect x={120} y={cy} width={840} height={24} rx={12} fill="#8A96A8" stroke={NBK} strokeWidth={5} /></g>
      <polygon points={`540,${cy + 24} 500,${cy + 120} 580,${cy + 120}`} fill="#5B6472" stroke={NBK} strokeWidth={5} />
      <g transform={`translate(${x} ${y})`}><rect x={-120} y={-80} width={240} height={80} rx={20} fill={LY} stroke={NBK} strokeWidth={6} /><text y={-30} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={24} fill={NBK}>RESPONSABILITÉ</text></g>
      <text x={160} y={cy + 190} fontFamily={sansFont} fontWeight={900} fontSize={34} fill={DIM}>Opérateur</text>
      <text x={940} y={cy + 190} textAnchor="end" fontFamily={sansFont} fontWeight={900} fontSize={34} fill={p > 0.95 ? LN : DIM}>Concepteur du système</text>
    </svg>
  );
};

/* ═════════════ 23. Batterie qui se vide : la fatigue invisible ═════════════ */
const LBattery: React.FC<{x: number; y: number; at: number; drain: number}> = ({x, y, at, drain}) => {
  const t = useT();
  const lvl = 1 - 0.88 * prog(t, at, at + drain, easeInOut);
  const c = lvl > 0.5 ? LG : lvl > 0.25 ? LY : LR;
  const blink = lvl < 0.2 ? (Math.floor(t * 4) % 2 ? 1 : 0.4) : 1;
  return (
    <Abs x={x} y={y} w={320} h={520} style={{opacity: pop(t, at)}}>
      <div style={{position: 'absolute', left: 110, top: 0, width: 100, height: 40, background: NBK, borderRadius: '10px 10px 0 0'}} />
      <div style={{position: 'absolute', left: 20, top: 36, width: 280, height: 460, border: `10px solid ${NBK}`, borderRadius: 30, background: '#fff', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 10, right: 10, bottom: 10, height: `${lvl * 420}px`, background: c, borderRadius: 14, opacity: blink}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: NBK}}><Ico n="Zap" size={110} c={NBK} /></div>
      </div>
    </Abs>
  );
};

/* ═════════════ 24. Trois engrenages du système : culture, complexité, coûts ═════════════ */
const LTri: React.FC<{cy: number; at: number; items: [string, number, string][]}> = ({cy, at, items}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const pos: [number, number, number][] = [[300, cy - 120, 170], [720, cy - 60, 150], [470, cy + 240, 140]];
  const gp = (r: number, n: number) => { const pts: string[] = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; const rr = i % 2 ? r : r + 24; const a2 = a + Math.PI / (n * 2); pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`, `${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)}`); } return `M ${pts.join(' L ')} Z`; };
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {items.map(([l, a, c], i) => { const [x, y, r] = pos[i]; const q = t > a ? Math.min(1, sp(t, a, 8, 11)) : 0; return <g key={l} transform={`translate(${x} ${y}) scale(${q})`}><g transform={`rotate(${(i % 2 ? -1 : 1) * k * 30 * (170 / r)})`}><path d={gp(r, 11)} fill={c} stroke={NBK} strokeWidth={6} /></g><circle r={r * 0.62} fill="#fff" stroke={NBK} strokeWidth={6} /><text y={12} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={r > 150 ? 38 : 32} fill={NBK}>{l}</text></g>; })}
    </svg>
  );
};

/* ═════════════ 25. Boucle de la routine : la vigilance se vide à chaque tour ═════════════ */
const LRoutine: React.FC<{cx: number; cy: number; at: number; danger: number}> = ({cx, cy, at, danger}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const vig = Math.max(0.08, 1 - k / Math.max(0.1, danger - at));
  const R = 230;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#D5DAE2" strokeWidth={40} />
      <g transform={`rotate(${k * 160} ${cx} ${cy})`}><path d={`M ${cx + R} ${cy} A ${R} ${R} 0 1 1 ${cx} ${cy - R}`} fill="none" stroke={LN} strokeWidth={40} strokeLinecap="round" /><polygon points={`${cx - 40},${cy - R - 40} ${cx + 30},${cy - R} ${cx - 40},${cy - R + 40}`} fill={LN} /></g>
      <text x={cx} y={cy - 10} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={56} fill={NBK}>Routine</text>
      <text x={cx} y={cy + 50} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={DIM}>TOUR {1 + Math.floor(k * 160 / 360)}</text>
      <rect x={cx + R + 70} y={cy - 220} width={60} height={440} rx={14} fill="#fff" stroke={NBK} strokeWidth={6} />
      <rect x={cx + R + 80} y={cy - 210 + 420 * (1 - vig)} width={40} height={420 * vig} rx={8} fill={vig > 0.5 ? LG : vig > 0.25 ? LY : LR} />
      <text x={cx + R + 100} y={cy + 270} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={NBK}>VIGILANCE</text>
      {t > danger && <g transform={`translate(${cx} ${cy}) scale(${Math.min(1, sp(t, danger, 8, 9))})`}><polygon points="0,-110 100,70 -100,70" fill={LR} stroke={NBK} strokeWidth={6} /><text y={50} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={110} fill="#fff">!</text></g>}
    </svg>
  );
};

/* ═════════════ 26. Neuf fois sur dix : jauge de dix points ═════════════ */
const LNine: React.FC<{y: number; at: number}> = ({y, at}) => {
  const t = useT();
  return (
    <Abs x={60} y={y} w={960} h={140} style={{display: 'flex', justifyContent: 'center', gap: 14}}>
      {Array.from({length: 10}, (_, i) => { const q = Math.min(1, sp(t, at + i * 0.08, 9, 12)); const red = i < 9; return <div key={i} style={{width: 80, height: 80, borderRadius: 40, border: `5px solid ${NBK}`, background: red ? LR : LG, transform: `scale(${q})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 40}}>{red ? '✕' : '✓'}</div>; })}
    </Abs>
  );
};

/* ═════════════ 27. Graine qui pousse en arbre à pièces : la prévention, un investissement ═════════════ */
const LPlant: React.FC<{cx: number; base: number; at: number}> = ({cx, base, at}) => {
  const t = useT();
  const g = prog(t, at, at + 1.6, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.2)}}>
      <path d={`M ${cx - 180} ${base} Q ${cx} ${base - 60} ${cx + 180} ${base} Z`} fill="#8A5A2B" stroke={NBK} strokeWidth={5} />
      <path d={`M ${cx} ${base - 20} C ${cx - 20} ${base - 160}, ${cx + 30} ${base - 260}, ${cx} ${base - 20 - 380 * g}`} fill="none" stroke="#3F7D2C" strokeWidth={16} strokeLinecap="round" />
      {[[-110, -220, 0.3], [100, -270, 0.45], [-90, -350, 0.6], [80, -400, 0.75]].map(([dx, dy, d], i) => { const q = prog(t, at + (d as number) * 1.6, at + (d as number) * 1.6 + 0.4, easeOut); return <g key={i} transform={`translate(${cx + (dx as number) * q} ${base + (dy as number)}) scale(${q})`}><path d="M 0 0 C -40 -30 -70 -10 -80 10 C -40 20 -20 10 0 0 Z" fill={LG} stroke={NBK} strokeWidth={3} transform={`scale(${(dx as number) < 0 ? 1 : -1} 1)`} /><circle cx={(dx as number) < 0 ? -60 : 60} cy={-30} r={30} fill={LY} stroke={NBK} strokeWidth={4} /><text x={(dx as number) < 0 ? -60 : 60} y={-20} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={30} fill={NBK}>€</text></g>; })}
    </svg>
  );
};

/* ═════════════ 28. Pyramide qui s'assemble, la pierre du sommet s'illumine (le leadership) ═════════════ */
const LPyramid: React.FC<{cy: number; at: number; levels: [string, string, number][]}> = ({cy, at, levels}) => {
  const t = useT();
  const n = levels.length;
  const H = 520, W0 = 860;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {levels.map(([l, c, a], i) => { const yb = cy + H / 2 - (i * H) / n, yt = cy + H / 2 - ((i + 1) * H) / n; const wb = W0 * (1 - i / n), wt = W0 * (1 - (i + 1) / n); const q = t > a ? Math.min(1, sp(t, a, 8, 11)) : 0; const top = i === n - 1; return (
        <g key={l} transform={`translate(0 ${(1 - q) * -400})`} opacity={q}>
          <polygon points={`${540 - wb / 2},${yb} ${540 + wb / 2},${yb} ${540 + wt / 2},${yt} ${540 - wt / 2},${yt}`} fill={c} stroke={NBK} strokeWidth={6} strokeLinejoin="round" style={top && q > 0.9 ? {filter: `drop-shadow(0 0 ${24 + 10 * Math.sin(t * 5)}px ${LY})`} : undefined} />
          <text x={540} y={(yb + yt) / 2 + 14} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={top ? 34 : 42} fill={top ? NBK : '#fff'}>{l}</text>
        </g>
      ); })}
    </svg>
  );
};

/* ═════════════ 29. Arche de pierres : la clé de voûte tombe et tout tient ═════════════ */
const LArch: React.FC<{cx: number; cy: number; at: number; key0: number}> = ({cx, cy, at, key0}) => {
  const t = useT();
  const R1 = 300, R2 = 190, n = 9;
  const kq = Math.min(1, sp(t, key0, 7, 9));
  const stones = Array.from({length: n}, (_, i) => { const a0 = Math.PI - (i / n) * Math.PI, a1 = Math.PI - ((i + 1) / n) * Math.PI; return `M ${cx + Math.cos(a0) * R1} ${cy - Math.sin(a0) * R1} A ${R1} ${R1} 0 0 1 ${cx + Math.cos(a1) * R1} ${cy - Math.sin(a1) * R1} L ${cx + Math.cos(a1) * R2} ${cy - Math.sin(a1) * R2} A ${R2} ${R2} 0 0 0 ${cx + Math.cos(a0) * R2} ${cy - Math.sin(a0) * R2} Z`; });
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {stones.map((d, i) => { const isKey = i === 4; const q = isKey ? kq : Math.min(1, sp(t, at + Math.abs(i - 4) * 0.1, 9, 12)); return <path key={i} d={d} fill={isKey ? LY : '#C9B79C'} stroke={NBK} strokeWidth={5} transform={isKey ? `translate(0 ${(1 - kq) * -500})` : `translate(0 ${(1 - q) * 60})`} opacity={isKey ? (t > key0 ? 1 : 0) : q} style={isKey && kq > 0.95 ? {filter: `drop-shadow(0 0 20px ${LY})`} : undefined} />; })}
      <rect x={cx - R1} y={cy} width={R1 - R2} height={260} fill="#C9B79C" stroke={NBK} strokeWidth={5} /><rect x={cx + R2} y={cy} width={R1 - R2} height={260} fill="#C9B79C" stroke={NBK} strokeWidth={5} />
      {t > key0 + 0.35 && t < key0 + 0.9 && <circle cx={cx} cy={cy - 245} r={40 + (t - key0 - 0.35) * 300} fill="none" stroke={LY} strokeWidth={8} opacity={1 - (t - key0 - 0.35) / 0.55} />}
    </svg>
  );
};

/* ═════════════ 30. Signature qui se trace… puis se barre (« ce n'est pas juste signer un papier ») ═════════════ */
const LSign: React.FC<{cx: number; cy: number; at: number; ban: number}> = ({cx, cy, at, ban}) => {
  const t = useT();
  const p = prog(t, at + 0.2, at + 1.2, lin);
  const b = prog(t, ban, ban + 0.35, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={cx - 300} y={cy - 220} width={600} height={420} rx={10} fill="#fff" stroke={NBK} strokeWidth={6} transform={`rotate(-3 ${cx} ${cy})`} />
      {Array.from({length: 5}, (_, i) => <rect key={i} x={cx - 250} y={cy - 170 + i * 44} width={i === 4 ? 260 : 500} height={14} rx={7} fill="#D5DAE2" transform={`rotate(-3 ${cx} ${cy})`} />)}
      <path d={`M ${cx - 200} ${cy + 130} c 30 -60 50 -60 60 0 s 30 50 50 -10 s 30 -60 50 0 s 40 40 70 -20 s 40 10 90 -10`} fill="none" stroke={LN} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      {b > 0 && <><line x1={cx - 330} y1={cy + 230} x2={cx - 330 + 660 * b} y2={cy + 230 - 480 * b} stroke={LR} strokeWidth={26} strokeLinecap="round" /></>}
    </svg>
  );
};

/* ═════════════ 31. Tricot : la culture sécurité se tricote rang après rang ═════════════ */
const LKnit: React.FC<{cx: number; top: number; at: number; dur: number; rows?: number}> = ({cx, top, at, dur, rows = 12}) => {
  const t = useT();
  const p = prog(t, at, at + dur, lin);
  const R = Math.floor(p * rows);
  const cols = 9, cw = 60, rh = 38;
  const x0 = cx - (cols * cw) / 2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {Array.from({length: Math.min(rows, R + 1)}, (_, r) => Array.from({length: cols}, (_, c) => { const done = r < R || c < Math.floor(((p * rows) % 1) * cols); if (!done) return null; const x = x0 + c * cw, y = top + r * rh; const col = [LR, LY, LN, LG][Math.floor(r / 3) % 4]; return <path key={`${r}-${c}`} d={`M ${x + 4} ${y} Q ${x + cw / 2} ${y + rh + 10} ${x + cw - 4} ${y} Q ${x + cw / 2} ${y + 14} ${x + 4} ${y} Z`} fill={col} stroke={NBK} strokeWidth={2.5} />; }))}
      {[-1, 1].map((sd) => <line key={sd} x1={cx + sd * 40 + Math.sin(t * 12) * 10} y1={top - 140} x2={cx + sd * 200 + Math.sin(t * 12) * 30} y2={top + R * rh + 20} stroke="#8A5A2B" strokeWidth={14} strokeLinecap="round" />)}
      <circle cx={cx + 330} cy={top - 60} r={70} fill={LR} stroke={NBK} strokeWidth={5} />
      {Array.from({length: 5}, (_, i) => <path key={i} d={`M ${cx + 270} ${top - 90 + i * 14} q 60 ${-20 + i * 8} 120 0`} fill="none" stroke="#9E1F1F" strokeWidth={3} />)}
    </svg>
  );
};

/* ═════════════ 32. Ancre qui tombe et se plante : la répétition ancre les choses ═════════════ */
const LAnchor: React.FC<{cx: number; at: number; y1: number}> = ({cx, at, y1}) => {
  const t = useT();
  const q = Math.min(1, sp(t, at, 7, 9));
  const y = lerp(300, y1, q);
  const k = t - at - 0.45;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.1)}}>
      <line x1={cx} y1={0} x2={cx} y2={y - 160} stroke="#5B6472" strokeWidth={8} strokeDasharray="22 10" />
      <g transform={`translate(${cx} ${y})`}><circle cy={-160} r={26} fill="none" stroke={NBK} strokeWidth={12} /><rect x={-10} y={-136} width={20} height={240} fill={NBK} /><rect x={-70} y={-110} width={140} height={20} rx={8} fill={NBK} /><path d="M -130 40 Q -110 120 0 120 Q 110 120 130 40 L 150 70 L 130 0 L 80 30 L 110 40 Q 90 90 0 90 Q -90 90 -110 40 L -80 30 L -130 0 L -150 70 Z" fill={NBK} /></g>
      {k > 0 && k < 0.6 && [0, 1].map((i) => <ellipse key={i} cx={cx} cy={y1 + 120} rx={60 + k * 500 + i * 40} ry={14 + k * 60} fill="none" stroke={LN} strokeWidth={5} opacity={1 - k / 0.6} />)}
      <rect x={60} y={y1 + 120} width={960} height={12} rx={6} fill="#8A6A44" opacity={0.6} />
    </svg>
  );
};

/* ═════════════ 33. Distillation : des décennies d'expérience condensées en une seule goutte ═════════════ */
const LDistill: React.FC<{cx: number; cy: number; at: number; drop: number}> = ({cx, cy, at, drop}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const d = prog(t, drop, drop + 0.8, easeIn);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <path d={`M ${cx - 300} ${cy - 300} L ${cx + 300} ${cy - 300} L ${cx + 40} ${cy} L ${cx + 40} ${cy + 60} L ${cx - 40} ${cy + 60} L ${cx - 40} ${cy} Z`} fill="rgba(31,111,209,0.08)" stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({length: 26}, (_, i) => { const u = ((k * 0.5 + i / 26) % 1); const sx = cx - 260 + random(`ds${i}`) * 520; const x = lerp(sx, cx, Math.min(1, u * 1.3)); const y = lerp(cy - 420, cy, u); return <circle key={i} cx={x} cy={y} r={9} fill={['#8A96A8', LB, LN][i % 3]} opacity={u < 0.95 ? 1 : 0} />; })}
      <path d={`M ${cx} ${cy + 80 + d * 280} c -24 34 -36 52 -36 70 a 36 36 0 0 0 72 0 c 0 -18 -12 -36 -36 -70 z`} fill={LY} stroke={NBK} strokeWidth={5} style={{filter: `drop-shadow(0 0 20px ${LY})`}} opacity={prog(t, drop - 0.5, drop)} />
    </svg>
  );
};

/* ═════════════ 34. Jonglage : normes, outils, audits ═════════════ */
const LJuggle: React.FC<{cx: number; cy: number; at: number; balls: [string, string, number][]}> = ({cx, cy, at, balls}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={cx + sd * 220} cy={cy + 250 + Math.sin(k * 6 + (sd > 0 ? Math.PI : 0)) * 14} rx={70} ry={30} fill="#8D5524" stroke={NBK} strokeWidth={5} /></g>)}
      {balls.map(([l, c, a], i) => { if (t < a) return null; const ph = (k * 0.7 + i / balls.length) % 1; const x = cx + Math.cos(ph * Math.PI * 2) * 220; const y = cy + 230 - Math.abs(Math.sin(ph * Math.PI)) * 520; return <g key={l}><circle cx={x} cy={y} r={78} fill={c} stroke={NBK} strokeWidth={6} /><text x={x} y={y + 12} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={30} fill="#fff">{l}</text></g>; })}
    </svg>
  );
};

/* ═════════════ 35. Trophée qui se fend : la sécurité ne se gagne pas une fois pour toutes ═════════════ */
const LTrophy: React.FC<{cx: number; cy: number; at: number; crack: number}> = ({cx, cy, at, crack}) => {
  const t = useT();
  const c = prog(t, crack, crack + 0.4, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g style={{filter: c < 0.1 ? `drop-shadow(0 0 30px ${LY})` : undefined}}>
        <path d={`M ${cx - 160} ${cy - 260} L ${cx + 160} ${cy - 260} Q ${cx + 160} ${cy - 20} ${cx} ${cy + 20} Q ${cx - 160} ${cy - 20} ${cx - 160} ${cy - 260} Z`} fill={LY} stroke={NBK} strokeWidth={7} />
        <path d={`M ${cx - 160} ${cy - 220} q -100 0 -90 80 q 10 70 100 70`} fill="none" stroke={NBK} strokeWidth={14} /><path d={`M ${cx + 160} ${cy - 220} q 100 0 90 80 q -10 70 -100 70`} fill="none" stroke={NBK} strokeWidth={14} />
        <rect x={cx - 30} y={cy + 20} width={60} height={100} fill={LY} stroke={NBK} strokeWidth={6} /><rect x={cx - 130} y={cy + 120} width={260} height={60} rx={10} fill="#8A5A2B" stroke={NBK} strokeWidth={6} />
      </g>
      {c > 0 && <polyline points={`${cx - 20},${cy - 260} ${cx + 20},${cy - 200} ${cx - 30},${cy - 140} ${cx + 25},${cy - 80} ${cx - 10},${cy - 20}`} fill="none" stroke={NBK} strokeWidth={6} pathLength={1} strokeDasharray={`${c} 1`} />}
    </svg>
  );
};

/* ═════════════ 36. Interrupteur : connaître → appliquer ═════════════ */
const LToggle: React.FC<{cy: number; at: number; flip: number}> = ({cy, at, flip}) => {
  const t = useT();
  const f = prog(t, flip, flip + 0.45, easeInOut);
  return (
    <Abs x={0} y={cy - 160} w={1080} h={320} style={{opacity: pop(t, at)}}>
      <div style={{position: 'absolute', left: 60, top: 120, width: 300, textAlign: 'right', fontFamily: sansFont, fontWeight: 900, fontSize: 52, color: f < 0.5 ? INK : '#B9C0C8', textDecoration: f > 0.5 ? 'line-through' : 'none'}}>Connaître</div>
      <div style={{position: 'absolute', left: 400, top: 80, width: 280, height: 150, borderRadius: 75, background: f > 0.5 ? LG : '#C9D2DF', border: `8px solid ${NBK}`}}>
        <div style={{position: 'absolute', left: 10 + f * 130, top: 10, width: 114, height: 114, borderRadius: 57, background: '#fff', border: `6px solid ${NBK}`, boxShadow: '0 6px 0 rgba(0,0,0,0.2)'}} />
      </div>
      <div style={{position: 'absolute', left: 720, top: 120, width: 320, fontFamily: sansFont, fontWeight: 900, fontSize: 52, color: f > 0.5 ? LG : '#B9C0C8'}}>Appliquer</div>
    </Abs>
  );
};

/* ═════════════ 37. Oreille et radar : écouter le presque-accident ═════════════ */
const LEar: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {[0, 1, 2, 3].map((i) => { const r = ((k * 0.6 + i / 4) % 1); return <path key={i} d={`M ${cx - 150 - r * 300} ${cy - 90 - r * 200} Q ${cx - 230 - r * 380} ${cy} ${cx - 150 - r * 300} ${cy + 90 + r * 200}`} fill="none" stroke={LY} strokeWidth={10 - r * 6} opacity={1 - r} />; })}
      <path d={`M ${cx - 80} ${cy - 40} C ${cx - 80} ${cy - 200}, ${cx + 160} ${cy - 220}, ${cx + 150} ${cy - 30} C ${cx + 140} ${cy + 80}, ${cx + 40} ${cy + 80}, ${cx + 40} ${cy + 160} C ${cx + 40} ${cy + 230}, ${cx - 60} ${cy + 230}, ${cx - 70} ${cy + 160}`} fill="#C68642" stroke={NBK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${cx - 20} ${cy - 40} C ${cx - 20} ${cy - 120}, ${cx + 90} ${cy - 120}, ${cx + 80} ${cy - 30} C ${cx + 74} ${cy + 20}, ${cx + 20} ${cy + 30}, ${cx + 10} ${cy + 70}`} fill="none" stroke={NBK} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
};

/* ═════════════ Palette du superviseur QHSE (turquoise de la source + accents) ═════════════ */
const VT = '#12A58C', VN = '#1F3A68', VY = '#F5C400', VR = '#E2483B', VB = '#1F6FD1', VG = '#1E9E5A';

/* ═════════════ 1. Champ de force : une bulle invisible protège travailleurs, produits et planète ═════════════ */
const VForce: React.FC<{cx: number; cy: number; at: number; items: [string, string, number][]}> = ({cx, cy, at, items}) => {
  const t = useT();
  const R = 330;
  const q = Math.min(1, sp(t, at, 7, 12));
  const k = Math.max(0, t - at);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><radialGradient id="vfg" cx="50%" cy="40%"><stop offset="0%" stopColor="rgba(18,165,140,0.02)" /><stop offset="80%" stopColor="rgba(18,165,140,0.12)" /><stop offset="100%" stopColor="rgba(18,165,140,0.45)" /></radialGradient></defs>
        <circle cx={cx} cy={cy} r={R * q} fill="url(#vfg)" stroke={VT} strokeWidth={4} strokeDasharray="2 10" opacity={0.9} />
        {Array.from({length: 6}, (_, i) => { const a = (i / 6) * Math.PI * 2 + k * 0.6; return <path key={i} d={`M ${cx + Math.cos(a) * R * q} ${cy + Math.sin(a) * R * q} A ${R * q} ${R * q} 0 0 1 ${cx + Math.cos(a + 0.5) * R * q} ${cy + Math.sin(a + 0.5) * R * q}`} fill="none" stroke="#7CFFE4" strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.35 * Math.sin(k * 3 + i)} />; })}
        {[0, 1, 2].map((i) => { const r = ((k * 0.5 + i / 3) % 1); return <circle key={i} cx={cx} cy={cy} r={R * q * (0.6 + r * 0.5)} fill="none" stroke={VT} strokeWidth={3} opacity={(1 - r) * 0.5} />; })}
      </svg>
      {items.map(([l, ic, a], i) => { const th = -Math.PI / 2 + (i / items.length) * Math.PI * 2; const x = cx + Math.cos(th) * 170, y = cy + Math.sin(th) * 150; const iq = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: x - 110, top: y - 90, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, transform: `scale(${iq})`}}><div style={{width: 120, height: 120, borderRadius: 60, background: '#fff', border: `6px solid ${NBK}`, boxShadow: `6px 6px 0 ${VT}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={70} c={VN} /></div><div style={{...nb(VT, 4), borderColor: NBK, padding: '4px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff', whiteSpace: 'nowrap'}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 2. Sigle Q·H·S·E : chaque lettre se déplie en son mot ═════════════ */
const VAcro: React.FC<{y: number; at: number; words: [string, string, string, number][]}> = ({y, at, words}) => {
  const t = useT();
  return (
    <Abs x={60} y={y} w={960} h={600} style={{opacity: pop(t, at)}}>
      {words.map(([L, rest, c, a], i) => { const q = Math.min(1, sp(t, at + i * 0.12, 9, 12)); const u = prog(t, a, a + 0.6, easeOut); return (
        <div key={L} style={{position: 'absolute', left: 0, top: i * 145, height: 125, display: 'flex', alignItems: 'center', transform: `translateX(${(1 - q) * -200}px)`, opacity: q}}>
          <div style={{width: 125, height: 125, borderRadius: 24, background: c, border: `6px solid ${NBK}`, boxShadow: `6px 6px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 90, color: '#fff', flexShrink: 0}}>{L}</div>
          <div style={{marginLeft: 22, overflow: 'hidden', width: 780 * u, whiteSpace: 'nowrap', fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: INK}}>{rest}</div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 3. Quatre cartes-sommaire qui se retournent en mosaïque ═════════════ */
const VFour: React.FC<{y: number; at: number; cards: [string, string, string, number][]}> = ({y, at, cards}) => {
  const t = useT();
  return (
    <Abs x={60} y={y} w={960} h={760} style={{perspective: 1400}}>
      {cards.map(([n, l, ic, a], i) => { const f = prog(t, a, a + 0.6, easeOut); const x = (i % 2) * 490, yy = Math.floor(i / 2) * 390; return (
        <div key={n} style={{position: 'absolute', left: x, top: yy, width: 470, height: 360, transform: `rotateY(${(1 - f) * 180}deg)`, transformStyle: 'preserve-3d'}}>
          <div style={{position: 'absolute', inset: 0, ...nb(f > 0.5 ? '#fff' : VT, 8), borderColor: NBK, boxShadow: `10px 10px 0 ${VN}`, backfaceVisibility: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 30, boxSizing: 'border-box', transform: f > 0.5 ? 'none' : 'rotateY(180deg)'}}>
            {f > 0.5 ? <><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 60, color: VT}}>{n}</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: INK, lineHeight: 1.1, marginTop: 10}}>{l}</div><div style={{position: 'absolute', right: 24, bottom: 20}}><Ico n={ic} size={80} c={VN} /></div></> : <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 90, color: '#fff', textAlign: 'center'}}>?</div>}
          </div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 4. Roue des missions : la mission citée vient se placer en face ═════════════ */
const VWheel: React.FC<{cx: number; cy: number; at: number; items: [string, string, number][]}> = ({cx, cy, at, items}) => {
  const t = useT();
  const n = items.length;
  const cur = items.reduce((acc, it, i) => (t >= it[2] ? i : acc), -1);
  const target = cur < 0 ? 0 : -(cur / n) * 360;
  const prevT = cur <= 0 ? at : items[cur][2];
  const rot = cur < 0 ? (t - at) * 20 : lerp(cur === 0 ? 0 : -((cur - 1) / n) * 360, target, prog(t, prevT, prevT + 0.7, easeInOut));
  const R = 300;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <circle cx={cx} cy={cy} r={R + 70} fill="#fff" stroke={NBK} strokeWidth={8} />
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          {items.map((_, i) => { const a0 = ((i - 0.5) / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2; return <path key={i} d={`M ${cx} ${cy} L ${cx + Math.cos(a0) * (R + 60)} ${cy + Math.sin(a0) * (R + 60)} A ${R + 60} ${R + 60} 0 0 1 ${cx + Math.cos(a1) * (R + 60)} ${cy + Math.sin(a1) * (R + 60)} Z`} fill={i === cur ? VT : i % 2 ? '#EAF7F4' : '#fff'} stroke={NBK} strokeWidth={4} />; })}
        </g>
        <circle cx={cx} cy={cy} r={90} fill={VN} stroke={NBK} strokeWidth={6} />
        <polygon points={`${cx - 30},${cy - R - 110} ${cx + 30},${cy - R - 110} ${cx},${cy - R - 60}`} fill={VR} stroke={NBK} strokeWidth={5} />
      </svg>
      {items.map(([l, ic], i) => { const th = ((i / n) * 360 + rot - 90) * Math.PI / 180; const x = cx + Math.cos(th) * (R - 40), y = cy + Math.sin(th) * (R - 40); const on = i === cur; return <div key={l} style={{position: 'absolute', left: x - 90, top: y - 60, width: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, opacity: pop(t, at + i * 0.08)}}><Ico n={ic} size={on ? 64 : 48} c={on ? '#fff' : VN} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: on ? 22 : 18, color: on ? '#fff' : INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div></div>; })}
      <div style={{position: 'absolute', left: cx - 70, top: cy - 70, width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pop(t, at)}}><Ico n="HardHat" size={90} c="#fff" /></div>
    </>
  );
};

/* ═════════════ 5. Jauge circulaire de pourcentage (valeur citée par la voix) ═════════════ */
const VGauge: React.FC<{cx: number; cy: number; at: number; pct: number; label: string; c?: string}> = ({cx, cy, at, pct, label, c = VT}) => {
  const t = useT();
  const p = prog(t, at, at + 1.6, easeOut) * pct / 100;
  const R = 230;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at - 0.2)}}>
      <circle cx={cx} cy={cy} r={R} fill="#fff" stroke="#E4E8EE" strokeWidth={56} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={c} strokeWidth={56} pathLength={1} strokeDasharray={`${p} 1`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={R + 32} fill="none" stroke={NBK} strokeWidth={5} /><circle cx={cx} cy={cy} r={R - 32} fill="none" stroke={NBK} strokeWidth={5} />
      <text x={cx} y={cy + 40} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={150} fill={NBK}>{Math.round(p * 100)}%</text>
      <text x={cx} y={cy + R + 120} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={40} fill={INK}>{label}</text>
    </svg>
  );
};

/* ═════════════ 6. Trois piliers qui fusionnent dans l'engrenage du système intégré ═════════════ */
const VPillars: React.FC<{cy: number; at: number; merge: number; labels: [string, string][]}> = ({cy, at, merge, labels}) => {
  const t = useT();
  const m = prog(t, merge, merge + 1.2, easeInOut);
  const k = Math.max(0, t - at);
  const gp = (r: number, n: number) => { const pts: string[] = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; const rr = i % 2 ? r : r + 26; const a2 = a + Math.PI / (n * 2); pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`, `${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)}`); } return `M ${pts.join(' L ')} Z`; };
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {labels.map(([l, c], i) => { const x0 = 220 + i * 320; const x = lerp(x0, 540, m), y = lerp(cy - 120, cy + 120, m); const q = Math.min(1, sp(t, at + i * 0.2, 8, 12)); return <g key={l} opacity={1 - m * 0.85} transform={`translate(${x} ${y}) scale(${q * (1 - m * 0.5)})`}><rect x={-80} y={-200} width={160} height={400} rx={14} fill={c} stroke={NBK} strokeWidth={6} /><rect x={-100} y={-230} width={200} height={40} rx={10} fill="#fff" stroke={NBK} strokeWidth={5} /><rect x={-100} y={190} width={200} height={40} rx={10} fill="#fff" stroke={NBK} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={34} fill="#fff" transform="rotate(-90)">{l}</text></g>; })}
      {m > 0 && labels.map(([, c], i) => { const x0 = 220 + i * 320; return <path key={i} d={`M ${x0} ${cy + 80} C ${x0} ${cy + 260}, 540 ${cy + 140}, 540 ${cy + 230}`} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${m} 1`} />; })}
      <g transform={`translate(540 ${cy + 260}) scale(${m}) rotate(${k * 40})`}><path d={gp(130, 12)} fill={VT} stroke={NBK} strokeWidth={6} /><circle r={80} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
      {m > 0.6 && <text x={540} y={cy + 278} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={54} fill={VN} opacity={(m - 0.6) / 0.4}>SMI</text>}
    </svg>
  );
};

/* ═════════════ 7. Rétroviseur (indicateurs réactifs) et phares (indicateurs proactifs) ═════════════ */
const VMirror: React.FC<{at: number; lead: number}> = ({at, lead}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const L = prog(t, lead, lead + 0.8, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <defs><linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A4250" /><stop offset="100%" stopColor="#1A1F28" /></linearGradient><clipPath id="mir"><rect x={190} y={500} width={700} height={250} rx={120} /></clipPath></defs>
      <polygon points="540,820 1080,1380 0,1380" fill="url(#road)" />
      {Array.from({length: 7}, (_, i) => { const u = ((k * 0.7 + i / 7) % 1); const y = 830 + u * u * 560; const w = 6 + u * 30; return <rect key={i} x={540 - w / 2} y={y} width={w} height={20 + u * 60} fill="#fff" opacity={0.8} />; })}
      {L > 0 && <polygon points={`380,1380 540,820 700,1380`} fill={VY} opacity={0.25 * L} />}
      {L > 0 && <polygon points={`150,1380 520,830 560,830 930,1380`} fill={VY} opacity={0.12 * L} />}
      <rect x={170} y={480} width={740} height={290} rx={140} fill="#2B3038" stroke={NBK} strokeWidth={8} />
      <g clipPath="url(#mir)"><rect x={190} y={500} width={700} height={250} fill="#9CC3E6" /><rect x={190} y={650} width={700} height={100} fill="#5B6472" />{Array.from({length: 5}, (_, i) => { const u = ((k * 0.7 + i / 5) % 1); return <rect key={i} x={540 - 3 + (1 - u) * 0} y={650 + u * 100} width={6 + u * 12} height={16} fill="#fff" />; })}<g transform={`translate(${540 + Math.sin(k) * 40} 640)`}><polygon points="-40,-30 40,-30 26,-60 -26,-60" fill={VR} stroke={NBK} strokeWidth={3} /><rect x={-50} y={-32} width={100} height={36} rx={8} fill={VR} stroke={NBK} strokeWidth={3} /></g></g>
      <text x={540} y={460} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={VR}>RÉTROVISEUR · RÉACTIFS</text>
      {L > 0 && <text x={540} y={1340} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={VY} opacity={L}>PHARES · PROACTIFS</text>}
    </svg>
  );
};

/* ═════════════ 8. Badge qui se transforme : contrôleur → partenaire ═════════════ */
const VMorph: React.FC<{cy: number; at: number; flip: number; from: [string, string]; to: [string, string]}> = ({cy, at, flip, from, to}) => {
  const t = useT();
  const f = prog(t, flip, flip + 0.8, easeInOut);
  const side = f < 0.5 ? from : to;
  const c = f < 0.5 ? VR : VG;
  return (
    <Abs x={290} y={cy - 250} w={500} h={500} style={{opacity: pop(t, at), perspective: 1200}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 250, background: '#fff', border: `12px solid ${c}`, boxShadow: `12px 12px 0 ${NBK}`, transform: `rotateY(${f * 180}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <div style={{transform: `scaleX(${f < 0.5 ? 1 : -1})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}><Ico n={side[1]} size={170} c={c} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: side[0].length > 12 ? 46 : 56, color: NBK, maxWidth: 400, textAlign: 'center', lineHeight: 1.05}}>{side[0]}</div></div>
      </div>
    </Abs>
  );
};

/* ═════════════ 9. Escalier de carrière : le personnage gravit les marches ═════════════ */
const VStairs: React.FC<{at: number; steps: [string, number][]; base?: number}> = ({at, steps, base = 1250}) => {
  const t = useT();
  const n = steps.length;
  const sw = 820 / n, sh = 120;
  const cur = steps.reduce((acc, s0, i) => (t >= s0[1] ? i : acc), -1);
  const pos = cur < 0 ? -0.6 : cur + prog(t, steps[cur][1], steps[cur][1] + 0.6, easeOut) * 0;
  const px = 130 + Math.max(0, pos) * sw + sw / 2, py = base - (Math.max(0, pos) + 1) * sh;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {steps.map(([l, a], i) => { const x = 130 + i * sw, y = base - (i + 1) * sh; const on = t >= a; return <g key={l}><rect x={x} y={y} width={sw} height={(i + 1) * sh} fill={on ? (i === n - 1 ? VY : VT) : '#E4E8EE'} stroke={NBK} strokeWidth={5} /><text x={x + sw / 2} y={y + 50} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={24} fill={on ? (i === n - 1 ? NBK : '#fff') : DIM}>{l}</text></g>; })}
      {cur >= 0 && <g transform={`translate(${px} ${py - 10 - Math.abs(Math.sin((t - at) * 6)) * 6})`}><circle cy={-120} r={26} fill="#6B4A2E" /><path d="M -34 -146 Q 0 -190 34 -146 Z" fill={VY} stroke={NBK} strokeWidth={3} /><rect x={-28} y={-94} width={56} height={70} rx={14} fill={VR} stroke={NBK} strokeWidth={3} /><line x1={-14} y1={-26} x2={-24} y2={0} stroke={NBK} strokeWidth={10} strokeLinecap="round" /><line x1={14} y1={-26} x2={24} y2={0} stroke={NBK} strokeWidth={10} strokeLinecap="round" /></g>}
      {cur === n - 1 && <g transform={`translate(${130 + (n - 1) * sw + sw / 2 + 60} ${base - n * sh - 180})`}><polygon points="0,0 0,-80 60,-60 0,-40" fill={VR} stroke={NBK} strokeWidth={3} /><line x1={0} y1={0} x2={0} y2={-90} stroke={NBK} strokeWidth={5} /></g>}
    </svg>
  );
};

/* ═════════════ 10. Anneau des compétences : technique + humaines, en équilibre ═════════════ */
const VSkills: React.FC<{cx: number; cy: number; at: number; tech: [string, number][]; soft: [string, number][]}> = ({cx, cy, at, tech, soft}) => {
  const t = useT();
  const R = 250;
  const p = prog(t, at, at + 1.2, easeOut);
  const seg = (a0: number, a1: number, c: string) => <path d={`M ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`} fill="none" stroke={c} strokeWidth={70} />;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {seg(-Math.PI / 2, -Math.PI / 2 + Math.PI * p, VB)}{seg(Math.PI / 2, Math.PI / 2 + Math.PI * p, VY)}
        <circle cx={cx} cy={cy} r={R - 50} fill="#fff" stroke={NBK} strokeWidth={5} />
        <text x={cx} y={cy + 14} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={40} fill={NBK}>Compétences</text>
      </svg>
      <Abs x={60} y={cy - R - 140} w={960} style={{display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap'}}>{tech.map(([l, a]) => <div key={l} style={{...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${VB}`, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK, transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`, whiteSpace: 'nowrap'}}>{l}</div>)}</Abs>
      <Abs x={60} y={cy + R + 60} w={960} style={{display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap'}}>{soft.map(([l, a]) => <div key={l} style={{...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${VY}`, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK, transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`, whiteSpace: 'nowrap'}}>{l}</div>)}</Abs>
    </>
  );
};

/* ═════════════ 11. QHSE 4.0 : capteurs connectés qui remontent vers le cloud et l'IA prédictive ═════════════ */
const VIoT: React.FC<{at: number; nodes: [string, string, number][]}> = ({at, nodes}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const pos: [number, number][] = [[220, 660], [860, 660], [540, 1170]];
  return (
    <AbsoluteFill style={{opacity: pop(t, at)}}>
      <AbsoluteFill style={{clipPath: 'inset(440px 0 520px 0)', background: 'radial-gradient(circle at 50% 50%, #12305A, #071426 70%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={460 + i * 80} x2={1080} y2={460 + i * 80} stroke="#123A66" strokeWidth={1} />)}
        {nodes.map(([, , a], i) => { const [x, y] = pos[i % 3]; const p = prog(t, a, a + 0.6); const u = ((k * 0.8 + i * 0.3) % 1); return <g key={i}><line x1={x} y1={y} x2={lerp(x, 540, p)} y2={lerp(y, 880, p)} stroke="#4FC3F7" strokeWidth={4} strokeDasharray="10 8" />{p > 0.99 && <circle cx={lerp(x, 540, u)} cy={lerp(y, 880, u)} r={9} fill="#7CFFE4" style={{filter: 'drop-shadow(0 0 8px #7CFFE4)'}} />}</g>; })}
        {[0, 1, 2].map((i) => { const r = ((k * 0.6 + i / 3) % 1); return <circle key={i} cx={540} cy={880} r={110 + r * 160} fill="none" stroke="#4FC3F7" strokeWidth={3} opacity={1 - r} />; })}
        <circle cx={540} cy={880} r={110} fill="#0E2547" stroke="#4FC3F7" strokeWidth={6} style={{filter: 'drop-shadow(0 0 20px #4FC3F7)'}} />
      </svg>
      <div style={{position: 'absolute', left: 470, top: 810, width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Brain" size={100} c="#7CFFE4" /></div>
      {nodes.map(([l, ic, a], i) => { const [x, y] = pos[i % 3]; const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: x - 110, top: y - 80, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, transform: `scale(${q})`}}><div style={{width: 110, height: 110, borderRadius: 55, background: '#0E2547', border: '5px solid #4FC3F7', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(79,195,247,0.6)'}}><Ico n={ic} size={60} c="#7CFFE4" /></div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#BFE9FF', textAlign: 'center', letterSpacing: 1}}>{l}</div></div>; })}
    </AbsoluteFill>
  );
};

/* ═════════════ 12. Plan d'architecte qui se trace : le superviseur, architecte de l'avenir ═════════════ */
const VBlueprint: React.FC<{at: number; cy: number}> = ({at, cy}) => {
  const t = useT();
  const p = prog(t, at, at + 2.4, easeInOut);
  const lines = [`M 160 ${cy + 260} H 920`, `M 220 ${cy + 260} V ${cy - 40} H 860 V ${cy + 260}`, `M 200 ${cy - 40} L 540 ${cy - 300} L 880 ${cy - 40}`, `M 300 ${cy + 260} V ${cy + 60} H 420 V ${cy + 260}`, `M 520 ${cy + 40} H 760 V ${cy + 160} H 520 Z`, `M 640 ${cy + 40} V ${cy + 160}`, `M 540 ${cy - 300} V ${cy - 380}`];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={100} y={cy - 440} width={880} height={780} rx={16} fill="#0F4C81" stroke={NBK} strokeWidth={7} />
      {Array.from({length: 22}, (_, i) => <line key={`h${i}`} x1={100} y1={cy - 440 + i * 36} x2={980} y2={cy - 440 + i * 36} stroke="#3B78B5" strokeWidth={1} />)}
      {Array.from({length: 25}, (_, i) => <line key={`v${i}`} x1={100 + i * 36} y1={cy - 440} x2={100 + i * 36} y2={cy + 340} stroke="#3B78B5" strokeWidth={1} />)}
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke="#EAF4FF" strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray={`${cl(p * lines.length - i)} 1`} />)}
      {p > 0.85 && <g transform={`translate(540 ${cy - 400}) scale(${prog(t, at + 2.0, at + 2.5, easeOut)})`}><polygon points="0,-30 9,-9 31,-9 13,4 20,26 0,12 -20,26 -13,4 -31,-9 -9,-9" fill={VY} stroke={NBK} strokeWidth={3} /></g>}
    </svg>
  );
};

/* ═════════════ Palette ISO 9001 ═════════════ */
const YB = '#1F5FBF', YN = '#14284B', YT = '#12A58C', YO = '#F08A24', YR = '#E2483B', YG = '#1E9E5A', YY = '#F5C400';

/* ═════════════ 1. Feuille de route : une route sinueuse se trace, une capsule roule vers chaque jalon ═════════════ */
const YRoad: React.FC<{at: number; cy: number; stops: [string, string, string, number][]}> = ({at, cy, stops}) => {
  const t = useT();
  const N = 120;
  const P = (u: number): [number, number] => [320 + 170 * Math.sin(u * Math.PI * 2.1 - 0.4), cy + 400 - 800 * u];
  const draw = prog(t, at, at + 1.4, easeOut);
  const pts = Array.from({length: N + 1}, (_, i) => P(i / N));
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const fr = stops.map((_, i) => 0.08 + (i / Math.max(1, stops.length - 1)) * 0.84);
  const cur = stops.reduce((acc, s0, i) => (t >= s0[3] ? i : acc), -1);
  const u = cur < 0 ? 0 : lerp(cur === 0 ? 0 : fr[cur - 1], fr[cur], prog(t, stops[cur][3], stops[cur][3] + 0.9, easeInOut));
  const [vx, vy] = P(u);
  const [vx2, vy2] = P(Math.min(1, u + 0.01));
  const ang = (Math.atan2(vy2 - vy, vx2 - vx) * 180) / Math.PI;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <path d={d} fill="none" stroke="#3A4250" strokeWidth={84} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
        <path d={d} fill="none" stroke="#5B6472" strokeWidth={70} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
        <path d={d} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="22 22" opacity={draw > 0.98 ? 0.9 : 0} />
        {cur >= 0 && <path d={pts.filter((_, i) => i / N <= u).map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ')} fill="none" stroke={YY} strokeWidth={12} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${YY})`}} />}
      </svg>
      {stops.map(([l, ic, c, a], i) => { const [x, y] = P(fr[i]); const on = t >= a; const q = Math.min(1, sp(t, at + 0.5 + i * 0.12, 9, 12)); void x; return (
        <React.Fragment key={l}>
          <div style={{position: 'absolute', left: x - 50, top: y - 50, width: 100, height: 100, borderRadius: 50, background: on ? c : '#fff', border: `6px solid ${NBK}`, boxShadow: on ? `0 0 30px ${c}` : `5px 5px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q * (on ? 1.08 : 1)})`, zIndex: 3}}><Ico n={ic} size={52} c={on ? '#fff' : NBK} /></div>
          <div style={{position: 'absolute', left: 580, top: y - 40, width: 450, textAlign: 'left', opacity: on ? 1 : 0.3, transform: `translateX(${(1 - prog(t, a, a + 0.4, easeOut)) * 40}px)`, fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: on ? c : DIM, lineHeight: 1.05, zIndex: 3}}>{l}</div>
        </React.Fragment>
      ); })}
      {cur >= 0 && <div style={{position: 'absolute', left: vx - 46, top: vy - 24, width: 92, height: 48, transform: `rotate(${ang}deg)`, zIndex: 4}}><Capsule w={92} c={NAVY} /></div>}
    </>
  );
};

/* ═════════════ 2. Du plan à la maison : le plan se trace sur papier bleu, la maison s'élève ═════════════ */
const YHouse: React.FC<{at: number; build: number; cy: number}> = ({at, build, cy}) => {
  const t = useT();
  const p = prog(t, at + 0.2, at + 1.8, easeInOut);
  const b = prog(t, build, build + 1.2, easeOut);
  const x0 = 200, y0 = cy - 300, W = 680, H = 600;
  const lines: string[] = [`M ${x0} ${y0} H ${x0 + W} V ${y0 + H} H ${x0} Z`, `M ${x0 + 280} ${y0} V ${y0 + 360}`, `M ${x0} ${y0 + 360} H ${x0 + 460}`, `M ${x0 + 460} ${y0 + 360} V ${y0 + H}`, `M ${x0 + 280} ${y0 + 180} H ${x0 + W}`];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={120} y={cy - 380} width={840} height={760} rx={18} fill="#1D4E89" stroke={NBK} strokeWidth={6} />
      {Array.from({length: 15}, (_, i) => <line key={`v${i}`} x1={120 + i * 60} y1={cy - 380} x2={120 + i * 60} y2={cy + 380} stroke="#3A6CA8" strokeWidth={2} />)}
      {Array.from({length: 13}, (_, i) => <line key={`h${i}`} x1={120} y1={cy - 380 + i * 60} x2={960} y2={cy - 380 + i * 60} stroke="#3A6CA8" strokeWidth={2} />)}
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke="#fff" strokeWidth={8} pathLength={1} strokeDasharray={`${Math.max(0, Math.min(1, p * 5 - i))} 1`} strokeLinecap="round" />)}
      <g opacity={b} transform={`translate(540 ${cy + 300}) scale(1 ${Math.max(0.001, b)}) translate(-540 ${-(cy + 300)})`}>
        <rect x={330} y={cy - 40} width={420} height={340} fill="#F6E7CF" stroke={NBK} strokeWidth={7} />
        <polygon points={`${300},${cy - 30} ${540},${cy - 250} ${780},${cy - 30}`} fill={YR} stroke={NBK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={500} y={cy + 140} width={80} height={160} fill={YN} stroke={NBK} strokeWidth={6} />
        <rect x={370} y={cy + 30} width={90} height={80} fill="#9FD3FF" stroke={NBK} strokeWidth={6} /><rect x={620} y={cy + 30} width={90} height={80} fill="#9FD3FF" stroke={NBK} strokeWidth={6} />
      </g>
    </svg>
  );
};

/* ═════════════ 3. Le moteur SMQ : engrenages, piston, carburant des 7 principes qui fait monter le régime ═════════════ */
const yGearPath = (r: number, teeth: number) => { const pts: string[] = []; for (let i = 0; i < teeth * 2; i++) { const a = (i / (teeth * 2)) * Math.PI * 2; const rr = i % 2 ? r : r + r * 0.16; const a2 = a + Math.PI / (teeth * 2); pts.push(`${Math.cos(a) * rr},${Math.sin(a) * rr}`, `${Math.cos(a2) * rr},${Math.sin(a2) * rr}`); } return `M ${pts.join(' L ')} Z`; };
const YEngine: React.FC<{at: number; fuel: number; cy: number; label?: string; fuelLabel?: string}> = ({at, fuel, cy, label = 'SMQ', fuelLabel = '7 principes'}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const f = prog(t, fuel, fuel + 1.6, easeInOut);
  const spd = 30 + f * 140;
  const rot = k * spd;
  const pis = Math.sin((rot * Math.PI) / 90) * 40;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={130} y={cy - 360 + pis} width={90} height={150} rx={12} fill="#C9D2DF" stroke={NBK} strokeWidth={6} />
        <line x1={175} y1={cy - 210 + pis} x2={470 + Math.cos((rot * Math.PI) / 180) * 120} y2={cy + Math.sin((rot * Math.PI) / 180) * 120} stroke={NBK} strokeWidth={14} strokeLinecap="round" />
        <g transform={`translate(470 ${cy}) rotate(${rot})`}><path d={yGearPath(190, 14)} fill={YB} stroke={NBK} strokeWidth={8} /><circle r={70} fill="#fff" stroke={NBK} strokeWidth={8} /></g>
        <circle cx={470 + Math.cos((rot * Math.PI) / 180) * 120} cy={cy + Math.sin((rot * Math.PI) / 180) * 120} r={16} fill={YY} stroke={NBK} strokeWidth={5} />
        <g transform={`translate(745 ${cy - 210}) rotate(${-rot * 1.6 + 9})`}><path d={yGearPath(110, 9)} fill={YT} stroke={NBK} strokeWidth={7} /><circle r={36} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
        <g transform={`translate(760 ${cy + 190}) rotate(${-rot * 1.9})`}><path d={yGearPath(90, 8)} fill={YO} stroke={NBK} strokeWidth={7} /><circle r={30} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
        <rect x={100} y={cy + 230} width={170} height={210} rx={16} fill="#fff" stroke={NBK} strokeWidth={7} />
        <rect x={110} y={cy + 430 - 190 * f} width={150} height={190 * f} fill={YY} />
        <rect x={100} y={cy + 230} width={170} height={210} rx={16} fill="none" stroke={NBK} strokeWidth={7} />
        <path d={`M 270 ${cy + 300} C 340 ${cy + 300}, 340 ${cy + 120}, 380 ${cy + 90}`} fill="none" stroke={f > 0 ? YY : '#C9D2DF'} strokeWidth={18} strokeLinecap="round" strokeDasharray={f > 0 ? '30 14' : undefined} strokeDashoffset={-k * 120} />
      </svg>
      <div style={{position: 'absolute', left: 470 - 70, top: cy - 70, width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: YN, opacity: pop(t, at)}}>{label}</div>
      <div style={{position: 'absolute', left: 80, top: cy + 450, width: 210, textAlign: 'center', ...CAP, fontSize: 22, color: YN, opacity: pop(t, fuel - 0.3)}}>{fuelLabel}</div>
    </>
  );
};

/* ═════════════ 4. Classeurs qui prennent la poussière… barrés d'un grand X ═════════════ */
const YDust: React.FC<{at: number; cross: number; cy: number}> = ({at, cross, cy}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const x = prog(t, cross, cross + 0.4, easeOut);
  const cols = [YB, YN, YT, '#8A96A8', YO, YB, YN];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={140} y={cy + 170} width={800} height={30} fill="#8A5A2B" stroke={NBK} strokeWidth={6} />
      {cols.map((c, i) => { const q = Math.min(1, sp(t, at + i * 0.1, 9, 12)); return <g key={i} transform={`translate(${190 + i * 102} ${cy + 170 - 330 * q})`}><rect width={88} height={330} rx={8} fill={c} stroke={NBK} strokeWidth={6} /><rect x={20} y={40} width={48} height={70} rx={6} fill="#fff" stroke={NBK} strokeWidth={4} /><circle cx={44} cy={270} r={14} fill="#fff" stroke={NBK} strokeWidth={4} /></g>; })}
      {Array.from({length: 40}, (_, i) => { const u = ((k * 0.12 + random(`d${i}`)) % 1); return <circle key={i} cx={160 + random(`dx${i}`) * 760 + Math.sin(k + i) * 10} cy={cy - 260 + u * 440} r={3 + random(`dr${i}`) * 4} fill="#B9A98F" opacity={0.6 * (1 - u)} />; })}
      <rect x={150} y={cy - 180} width={780} height={10} fill="#D8CFC0" opacity={0.8} />
      {x > 0 && <g strokeLinecap="round" stroke={YR} strokeWidth={34}><line x1={180} y1={cy - 230} x2={180 + 720 * x} y2={cy - 230 + 460 * x} /><line x1={900} y1={cy - 230} x2={900 - 720 * x} y2={cy - 230 + 460 * x} /></g>}
    </svg>
  );
};

/* ═════════════ 5. Cubes 3D qui pivotent : du « ? » à la réponse (qui, quoi, comment, pourquoi) ═════════════ */
const YCubes: React.FC<{y: number; at: number; items: [string, string, number][]}> = ({y, at, items}) => {
  const t = useT();
  const S0 = 220;
  return (
    <Abs x={240} y={y} w={600} h={560} style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 50, perspective: 1600}}>
      {items.map(([l, c, a], i) => { const r = prog(t, a, a + 0.7, easeInOut); const q = Math.min(1, sp(t, at + i * 0.1, 9, 12)); return (
        <div key={l} style={{width: S0, height: S0, position: 'relative', transformStyle: 'preserve-3d', transform: `scale(${q}) translateZ(${-S0 / 2}px) rotateX(${r * 90}deg)`}}>
          <div style={{position: 'absolute', inset: 0, background: '#fff', border: `7px solid ${NBK}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 130, color: DIM, transform: `translateZ(${S0 / 2}px)`, backfaceVisibility: 'hidden', boxSizing: 'border-box'}}>?</div>
          <div style={{position: 'absolute', inset: 0, background: c, border: `7px solid ${NBK}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 6 ? 40 : 54, color: '#fff', transform: `rotateX(-90deg) translateZ(${S0 / 2}px)`, backfaceVisibility: 'hidden', boxSizing: 'border-box'}}>{l}</div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 6. Boussole : l'aiguille pointe chaque principe cité ═════════════ */
const YCompass: React.FC<{cx: number; cy: number; at: number; items: [string, string, number][]}> = ({cx, cy, at, items}) => {
  const t = useT();
  const R = 300;
  const angs = items.map((_, i) => -90 + i * (360 / items.length) + 45);
  const cur = items.reduce((acc, it, i) => (t >= it[2] ? i : acc), -1);
  const wob = Math.sin(t * 3) * 4;
  const target = cur < 0 ? -90 + Math.sin(t * 1.5) * 60 : angs[cur];
  const prev = cur <= 0 ? -90 : angs[cur - 1];
  const a = cur < 0 ? target : lerp(prev, target, Math.min(1, sp(t, items[cur][2], 7, 7))) + wob;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <circle cx={cx} cy={cy} r={R + 30} fill="#F3EBDD" stroke={NBK} strokeWidth={10} />
        <circle cx={cx} cy={cy} r={R - 20} fill="#fff" stroke="#C8B99E" strokeWidth={4} />
        {Array.from({length: 36}, (_, i) => { const th = (i / 36) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(th) * (R - 20)} y1={cy + Math.sin(th) * (R - 20)} x2={cx + Math.cos(th) * (R - (i % 9 === 0 ? 70 : 40))} y2={cy + Math.sin(th) * (R - (i % 9 === 0 ? 70 : 40))} stroke={NBK} strokeWidth={i % 9 === 0 ? 6 : 3} />; })}
        {['N', 'E', 'S', 'O'].map((l, i) => <text key={l} x={cx + Math.sin((i * Math.PI) / 2) * (R - 110)} y={cy - Math.cos((i * Math.PI) / 2) * (R - 110) + 16} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={44} fill={i === 0 ? YR : NBK}>{l}</text>)}
        <g transform={`rotate(${a + 90} ${cx} ${cy})`}><polygon points={`${cx},${cy - R + 60} ${cx + 30},${cy} ${cx},${cy + 30} ${cx - 30},${cy}`} fill={YR} stroke={NBK} strokeWidth={5} /><polygon points={`${cx},${cy + R - 60} ${cx + 30},${cy} ${cx - 30},${cy}`} fill="#fff" stroke={NBK} strokeWidth={5} /></g>
        <circle cx={cx} cy={cy} r={22} fill={YY} stroke={NBK} strokeWidth={5} />
      </svg>
      {items.map(([l, ic, a0], i) => { const th = (angs[i] * Math.PI) / 180; const x = cx + Math.cos(th) * (R + 150), y = cy + Math.sin(th) * (R + 140); const on = i === cur; const q = t > a0 ? Math.min(1, sp(t, a0, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: x - 140, top: y - 50, width: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transform: `scale(${q * (on ? 1.08 : 0.92)})`}}><div style={{width: 64, height: 64, borderRadius: 32, background: on ? YB : '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={36} c={on ? '#fff' : YB} /></div><div style={{...nb(on ? YY : '#fff', 4), borderColor: NBK, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 7. Bingo : sept boules tombent dans le rail, s'allument… BINGO ! ═════════════ */
const YBingo: React.FC<{cy: number; at: number; step: number; bingo: number; n?: number}> = ({cy, at, step, bingo, n = 7}) => {
  const t = useT();
  const W = 118;
  const x0 = 540 - ((n - 1) * W) / 2;
  const bq = t > bingo ? Math.min(1, sp(t, bingo, 8, 9)) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={x0 - 80} y={cy + 60} width={(n - 1) * W + 160} height={40} rx={20} fill="#C9D2DF" stroke={NBK} strokeWidth={6} />
        {Array.from({length: n}, (_, i) => { const a = at + 0.3 + i * step; const f = prog(t, a, a + 0.45, easeIn); const bounce = t > a + 0.45 ? Math.abs(Math.sin((t - a - 0.45) * 12)) * 20 * Math.exp(-(t - a - 0.45) * 5) : 0; const y = lerp(cy - 520, cy, f) - bounce; const lit = t > bingo; return <g key={i} opacity={t > a ? 1 : 0}><circle cx={x0 + i * W} cy={y} r={50} fill={lit ? YG : YB} stroke={NBK} strokeWidth={6} style={{filter: lit ? `drop-shadow(0 0 ${16 + 8 * Math.sin(t * 10 + i)}px ${YY})` : undefined}} /><circle cx={x0 + i * W} cy={y} r={28} fill="#fff" stroke={NBK} strokeWidth={4} /><path d={`M ${x0 + i * W - 13} ${y} l 9 10 l 18 -20`} fill="none" stroke={lit ? YG : YB} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
        {bq > 0 && Array.from({length: 16}, (_, i) => { const th = (i / 16) * Math.PI * 2; const r0 = 120 + 300 * prog(t, bingo, bingo + 0.6, easeOut); return <line key={i} x1={540 + Math.cos(th) * r0 * 0.7} y1={cy - 230 + Math.sin(th) * r0 * 0.5} x2={540 + Math.cos(th) * r0} y2={cy - 230 + Math.sin(th) * r0 * 0.7} stroke={YY} strokeWidth={10} strokeLinecap="round" opacity={1 - prog(t, bingo + 0.3, bingo + 0.9)} />; })}
      </svg>
      {bq > 0 && <div style={{position: 'absolute', left: 0, top: cy - 310, width: 1080, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${bq}) rotate(-6deg)`, ...nb(YY, 10), borderColor: NBK, padding: '14px 46px', fontFamily: sansFont, fontWeight: 900, fontSize: 110, color: NBK}}>BINGO !</div></div>}
    </>
  );
};

/* ═════════════ 8. Le socle : les briques des premières étapes se posent sur la dalle ═════════════ */
const YBricks: React.FC<{base: number; at: number; items: [string, string, number][]}> = ({base, at, items}) => {
  const t = useT();
  const slots: [number, number, number][] = [[120, 0, 410], [550, 0, 410], [120, 1, 270], [410, 1, 260], [690, 1, 270]];
  return (
    <>
      <Abs x={80} y={base} w={920} h={90} style={{...nb('#9AA4B2', 8), borderColor: NBK, opacity: pop(t, at), display: 'flex', alignItems: 'center', justifyContent: 'center', ...CAP, fontSize: 30, color: '#fff'}}>Le socle du projet</Abs>
      {items.map(([l, c, a], i) => { const [x, row, w] = slots[i % slots.length]; const f = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; const yy = base - 150 - row * 150; return <div key={l} style={{position: 'absolute', left: x, top: lerp(yy - 500, yy, Math.min(1, f)), width: w, height: 140, ...nb(c, 8), borderColor: NBK, opacity: t > a ? 1 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: c === YY ? NBK : '#fff', lineHeight: 1.08}}>{l}</div>; })}
    </>
  );
};

/* ═════════════ 9. Vague d'adhésion : la foule passe du gris à la couleur, en ola ═════════════ */
const YWave: React.FC<{cy: number; at: number; go: number; cols?: number; rows?: number}> = ({cy, at, go, cols = 7, rows = 4}) => {
  const t = useT();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {Array.from({length: cols * rows}, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const x = 540 + (c - (cols - 1) / 2) * 130, y = cy - 240 + r * 160; const d = go + c * 0.12 + r * 0.05; const on = prog(t, d, d + 0.25); const jump = t > d && t < d + 0.6 ? Math.sin(((t - d) / 0.6) * Math.PI) * 40 : 0; const col = on > 0.5 ? [YG, YB, YT, YO][(c + r) % 4] : '#C3C9D2'; return <g key={i} transform={`translate(${x} ${y - jump})`}><circle cy={-38} r={26} fill={col} stroke={NBK} strokeWidth={5} /><path d="M -40 40 Q -40 -6 0 -6 Q 40 -6 40 40 Z" fill={col} stroke={NBK} strokeWidth={5} />{on > 0.5 && <path d={`M -40 0 L -58 ${-40 - jump * 0.3}`} stroke={NBK} strokeWidth={8} strokeLinecap="round" />}{on > 0.5 && <path d={`M 40 0 L 58 ${-40 - jump * 0.3}`} stroke={NBK} strokeWidth={8} strokeLinecap="round" />}</g>; })}
    </svg>
  );
};

/* ═════════════ 10. Radar 360° : enjeux internes au centre, externes (PESTEL) d'un côté, parties intéressées de l'autre ═════════════ */
const YRadar: React.FC<{cx: number; cy: number; at: number; ext: number; letters?: number; inn: number; par: number; extL: string[]; innL: [string, number][]; parL: [string, string, number][]}> = ({cx, cy, at, ext, letters, inn, par, extL, innL, parL}) => {
  const t = useT();
  const R = 330;
  const sw = Math.max(0, t - at) * 140;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <circle cx={cx} cy={cy} r={R} fill="#0E2238" stroke={NBK} strokeWidth={8} />
        {[0.33, 0.66, 1].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#2F6B5E" strokeWidth={3} />)}
        <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="#2F6B5E" strokeWidth={3} /><line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke="#2F6B5E" strokeWidth={3} />
        {Array.from({length: 18}, (_, i) => { const a0 = ((sw - i * 2.2) * Math.PI) / 180; return <path key={i} d={`M ${cx} ${cy} L ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A ${R} ${R} 0 0 0 ${cx + Math.cos(a0 - 0.04) * R} ${cy + Math.sin(a0 - 0.04) * R} Z`} fill="#3CFFB0" opacity={0.28 * (1 - i / 18)} />; })}
        <line x1={cx} y1={cy} x2={cx + Math.cos((sw * Math.PI) / 180) * R} y2={cy + Math.sin((sw * Math.PI) / 180) * R} stroke="#3CFFB0" strokeWidth={6} style={{filter: 'drop-shadow(0 0 8px #3CFFB0)'}} />
        <circle cx={cx} cy={cy} r={R * 0.3} fill={t > inn ? YT : '#1B3A55'} stroke="#fff" strokeWidth={4} opacity={0.95} />
      </svg>
      <div style={{position: 'absolute', left: cx - 95, top: cy - 30, width: 190, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff', opacity: pop(t, inn)}}>Internes</div>
      {innL.map(([l, a], i) => <div key={l} style={{position: 'absolute', left: cx - 120, top: cy + 10 + i * 40, width: 240, textAlign: 'center', fontFamily: sansFont, fontWeight: 700, fontSize: 24, color: '#E5FFF6', opacity: pop(t, a)}}>{l}</div>)}
      <div style={{position: 'absolute', left: 40, top: cy - R - 70, ...CAP, fontSize: 24, color: YB, opacity: pop(t, ext)}}>Enjeux externes</div>
      {extL.map((l, i) => { const ang = Math.PI - (i / Math.max(1, extL.length - 1) - 0.5) * 1.9; const px = cx + Math.cos(ang) * (R * 0.66), py = cy - Math.sin(ang) * (R * 0.66) * 1.0; const la = (letters ?? ext) + 0.12 * i; const q = t > la ? Math.min(1, sp(t, la, 9, 12)) : 0; return <div key={i} style={{position: 'absolute', left: px - 32, top: py - 32, width: 64, height: 64, borderRadius: 32, background: YB, border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: '#fff', transform: `scale(${q})`, boxShadow: '0 0 16px rgba(60,255,176,0.6)'}}>{l}</div>; })}
      <div style={{position: 'absolute', right: 40, top: cy - R - 70, textAlign: 'right', ...CAP, fontSize: 24, color: YO, opacity: pop(t, par)}}>Parties intéressées</div>
      {parL.map(([l, ic, a], i) => { const ang = (i / Math.max(1, parL.length - 1) - 0.5) * 1.6; const px = cx + Math.cos(ang) * (R * 0.7), py = cy - Math.sin(ang) * (R * 0.7); const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: px - 80, top: py - 46, width: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, transform: `scale(${q})`}}><div style={{width: 60, height: 60, borderRadius: 30, background: YO, border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={34} c="#fff" /></div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: '#fff', background: 'rgba(14,34,56,0.85)', padding: '2px 8px', borderRadius: 8}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 11. Moniteur médical : le tracé s'aplatit en alerte rouge… puis repart sous le bouclier ═════════════ */
const YFlatline: React.FC<{cy: number; at: number; fail: number; fix: number}> = ({cy, at, fail, fix}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const bad = t > fail && t < fix;
  const fixed = t >= fix;
  const N = 140;
  const beat = (u: number) => { const z = ((u % 0.2) + 0.2) % 0.2 / 0.2; return z < 0.4 ? 0 : z < 0.46 ? -40 : z < 0.52 ? 150 : z < 0.58 ? -60 : 0; };
  const pts = Array.from({length: N}, (_, i) => { const u = i / N; const y = bad ? 0 : beat(u + k * 0.6) * (fixed ? Math.min(1, (t - fix) * 2) : 1); return `${140 + 800 * u},${cy - y * 0.9}`; }).join(' ');
  const blink = bad ? (Math.floor(t * 4) % 2 === 0 ? 1 : 0.35) : 0;
  const c = bad ? YR : '#3CFF8A';
  const sq = fixed ? Math.min(1, sp(t, fix, 8, 10)) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={100} y={cy - 300} width={880} height={560} rx={30} fill="#2B3240" stroke={NBK} strokeWidth={8} />
        <rect x={130} y={cy - 270} width={820} height={440} rx={16} fill="#06141F" stroke={bad ? YR : '#1E3A4A'} strokeWidth={bad ? 10 * blink : 4} />
        {Array.from({length: 11}, (_, i) => <line key={`v${i}`} x1={140 + i * 80} y1={cy - 260} x2={140 + i * 80} y2={cy + 160} stroke="#0F2E3D" strokeWidth={2} />)}
        {Array.from({length: 6}, (_, i) => <line key={`h${i}`} x1={140} y1={cy - 250 + i * 80} x2={940} y2={cy - 250 + i * 80} stroke="#0F2E3D" strokeWidth={2} />)}
        <polyline points={pts} fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${c})`}} />
        <circle cx={880} cy={cy + 215} r={22} fill={bad ? YR : '#3CFF8A'} opacity={bad ? blink : 0.9} />
        <rect x={160} y={cy + 195} width={260} height={40} rx={10} fill="#3B4454" />
      </svg>
      {bad && <div style={{position: 'absolute', left: 0, top: cy - 240, width: 1080, display: 'flex', justifyContent: 'center', opacity: blink}}><div style={{...nb(YR, 6), borderColor: NBK, padding: '8px 26px', ...CAP, fontSize: 34, color: '#fff', display: 'flex', alignItems: 'center', gap: 12}}><Ico n="TriangleAlert" size={36} c="#fff" />Alerte</div></div>}
      {sq > 0 && <div style={{position: 'absolute', left: 540 - 90, top: cy - 230, width: 180, height: 180, borderRadius: 90, background: '#fff', border: `8px solid ${YG}`, boxShadow: `8px 8px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sq})`}}><Ico n="ShieldCheck" size={110} c={YG} /></div>}
    </>
  );
};

/* ═════════════ 12. Le cœur du réacteur : noyau incandescent, satellites qui s'allument et le relient ═════════════ */
const YReactor: React.FC<{cx: number; cy: number; at: number; items: [string, string, number][]; R?: number}> = ({cx, cy, at, items, R = 330}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const n = items.length;
  const lit = items.filter((it) => t >= it[2]).length;
  const pulse = 1 + 0.05 * Math.sin(k * 6) + lit * 0.02;
  const pos = items.map((_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.92] as [number, number]; });
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <defs><radialGradient id="yrcore"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="35%" stopColor="#7FE7FF" /><stop offset="100%" stopColor={YB} stopOpacity={0} /></radialGradient></defs>
        {items.map((it, i) => t >= it[2] && <line key={i} x1={cx} y1={cy} x2={pos[i][0]} y2={pos[i][1]} stroke="#7FE7FF" strokeWidth={10} strokeDasharray="24 16" strokeDashoffset={-k * 160} style={{filter: 'drop-shadow(0 0 8px #7FE7FF)'}} />)}
        <circle cx={cx} cy={cy} r={230 * pulse} fill="url(#yrcore)" />
        {[0, 1, 2].map((j) => <ellipse key={j} cx={cx} cy={cy} rx={170} ry={58} fill="none" stroke="#BFF4FF" strokeWidth={4} transform={`rotate(${j * 60 + k * 30} ${cx} ${cy})`} />)}
        {[0, 1, 2].map((j) => { const a = k * 3 + j * 2.1; const ex = Math.cos(a) * 170, ey = Math.sin(a) * 58; const r0 = ((j * 60 + k * 30) * Math.PI) / 180; return <circle key={`e${j}`} cx={cx + ex * Math.cos(r0) - ey * Math.sin(r0)} cy={cy + ex * Math.sin(r0) + ey * Math.cos(r0)} r={12} fill="#fff" style={{filter: 'drop-shadow(0 0 10px #7FE7FF)'}} />; })}
        <circle cx={cx} cy={cy} r={70} fill={YN} stroke="#fff" strokeWidth={6} />
      </svg>
      <div style={{position: 'absolute', left: cx - 70, top: cy - 70, width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pop(t, at)}}><Ico n="Zap" size={70} c={YY} /></div>
      {items.map(([l, ic, a], i) => { const on = t >= a; const q = Math.min(1, sp(t, at + 0.2 + i * 0.08, 9, 12)); return <div key={l} style={{position: 'absolute', left: pos[i][0] - 110, top: pos[i][1] - 60, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${q * (on ? 1.06 : 0.9)})`, opacity: on ? 1 : 0.45}}><div style={{width: 84, height: 84, borderRadius: 42, background: on ? YB : '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? '0 0 26px #7FE7FF' : undefined}}><Ico n={ic} size={46} c={on ? '#fff' : YB} /></div><div style={{...nb('#fff', 4), borderColor: NBK, padding: '4px 10px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 13. Tableau de bord : quatre cadrans dont l'aiguille s'anime (aucune valeur inventée) ═════════════ */
const YDials: React.FC<{y: number; at: number; items: [string, string, number][]}> = ({y, at, items}) => {
  const t = useT();
  return (
    <Abs x={70} y={y} w={940} h={760} style={{display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'center'}}>
      {items.map(([l, ic, a], i) => { const on = t > a; const q = on ? Math.min(1, sp(t, a, 9, 12)) : 0; const ang = -120 + prog(t, a, a + 1.0, easeOut) * (150 + 30 * Math.sin(i * 2.3)) + Math.sin(t * 2.4 + i) * 4; return (
        <div key={l} style={{width: 440, height: 360, ...nb('#fff', 8), borderColor: NBK, transform: `scale(${q})`, position: 'relative'}}>
          <svg width={440} height={250} style={{position: 'absolute', left: 0, top: 10}}>
            {[[-120, -60, YR], [-60, 0, YO], [0, 60, YY], [60, 120, YG]].map(([a0, a1, c], j) => { const p0 = ((Number(a0) - 90) * Math.PI) / 180, p1 = ((Number(a1) - 90) * Math.PI) / 180; return <path key={j} d={`M ${220 + Math.cos(p0) * 150} ${220 + Math.sin(p0) * 150} A 150 150 0 0 1 ${220 + Math.cos(p1) * 150} ${220 + Math.sin(p1) * 150}`} fill="none" stroke={String(c)} strokeWidth={30} />; })}
            <g transform={`rotate(${ang} 220 220)`}><polygon points="214,220 226,220 220,90" fill={NBK} /></g>
            <circle cx={220} cy={220} r={18} fill={YN} stroke={NBK} strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: 0, bottom: 24, width: 440, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK}}><Ico n={ic} size={34} c={YB} />{l}</div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 14. Connaissance / compétence : la notice d'un côté, le meuble qui se monte de l'autre ═════════════ */
const YFlatpack: React.FC<{cy: number; at: number; know: number; skill: number; screws: number; cross: number}> = ({cy, at, know, skill, screws, cross}) => {
  const t = useT();
  const parts: [number, number, number, number, number][] = [[0, 0, 26, 420, 0], [254, 0, 26, 420, 0.25], [0, 0, 280, 26, 0.5], [0, 394, 280, 26, 0.75], [26, 26, 114, 368, 1.0], [140, 26, 114, 368, 1.2]];
  const op = prog(t, know, know + 0.6, easeOut);
  const sc = prog(t, screws, screws + 0.5, easeIn);
  const cr = prog(t, cross, cross + 0.35, easeOut);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <g transform={`translate(80 ${cy - 220})`} opacity={pop(t, know - 0.3)}>
          <rect x={0} y={0} width={180} height={250} fill="#fff" stroke={NBK} strokeWidth={6} transform={`skewY(${-8 * op})`} />
          <rect x={180} y={0} width={180 * op} height={250} fill="#F7F7F2" stroke={NBK} strokeWidth={6} transform={`skewY(${8 * op})`} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={24} y={40 + i * 46} width={130} height={18} rx={4} fill="#C9D2DF" transform={`skewY(${-8 * op})`} />)}
          {op > 0.6 && [0, 1, 2].map((i) => <rect key={`r${i}`} x={204} y={50 + i * 60} width={120} height={36} rx={6} fill="none" stroke={YB} strokeWidth={4} transform={`skewY(8)`} />)}
        </g>
        <rect x={560} y={cy + 230} width={440} height={30} rx={10} fill="#B9845A" opacity={0.6} />
        <g transform={`translate(640 ${cy - 200})`}>
          {parts.map(([x, y, w, h, d], i) => { const a = skill + d; const f = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <rect key={i} x={x} y={y - (1 - f) * 260} width={w} height={h} fill={i >= 4 ? '#E9C79A' : '#D7A86E'} stroke={NBK} strokeWidth={5} opacity={t > a ? 1 : 0} />; })}
          {t > skill + 1.4 && <><circle cx={128} cy={210} r={8} fill={NBK} /><circle cx={152} cy={210} r={8} fill={NBK} /></>}
        </g>
        {[0, 1, 2].map((i) => { const x = 700 + i * 70; const y = lerp(cy - 120, cy + 236, sc) + (i % 2) * 6; return <g key={i} opacity={t > screws ? 1 : 0} transform={`translate(${x} ${y}) rotate(${sc * (200 + i * 70)})`}><rect x={-6} y={-30} width={12} height={44} rx={3} fill="#8A96A8" stroke={NBK} strokeWidth={3} /><rect x={-16} y={-36} width={32} height={12} rx={4} fill="#8A96A8" stroke={NBK} strokeWidth={3} /></g>; })}
        {cr > 0 && <g stroke={YR} strokeWidth={16} strokeLinecap="round"><line x1={650} y1={cy + 160} x2={650 + 260 * cr} y2={cy + 160 + 120 * cr} /><line x1={910} y1={cy + 160} x2={910 - 260 * cr} y2={cy + 160 + 120 * cr} /></g>}
      </svg>
      <div style={{position: 'absolute', left: 60, top: cy + 110, width: 400, textAlign: 'center', opacity: pop(t, know)}}><div style={{display: 'inline-block', ...nb(YB, 6), borderColor: NBK, padding: '8px 22px', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: '#fff'}}>Connaissance</div><div style={{...CAP, fontSize: 22, color: DIM, marginTop: 12}}>la théorie, la notice</div></div>
      <div style={{position: 'absolute', left: 580, top: cy - 330, width: 440, textAlign: 'center', opacity: pop(t, skill)}}><div style={{display: 'inline-block', ...nb(YG, 6), borderColor: NBK, padding: '8px 22px', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: '#fff'}}>Compétence</div></div>
    </>
  );
};

/* ═════════════ 15. Le coffre de confiance : l'immeuble du client sous un dôme, la clé tourne dans la serrure ═════════════ */
const YVault: React.FC<{cx: number; cy: number; at: number; dome: number; key0: number}> = ({cx, cy, at, dome, key0}) => {
  const t = useT();
  const d = prog(t, dome, dome + 0.9, easeOut);
  const kq = prog(t, key0, key0 + 0.8, easeInOut);
  const turn = prog(t, key0 + 0.8, key0 + 1.2, easeOut);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={cx - 380} y={cy + 230} width={760} height={30} rx={12} fill="#8A96A8" stroke={NBK} strokeWidth={5} />
        <rect x={cx - 170} y={cy - 160} width={340} height={390} fill="#F2E6D4" stroke={NBK} strokeWidth={7} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={cx - 140 + (i % 3) * 100} y={cy - 130 + Math.floor(i / 3) * 80} width={70} height={52} fill={(i + Math.floor(t * 2)) % 7 === 0 ? YY : '#9FD3FF'} stroke={NBK} strokeWidth={4} />)}
        <rect x={cx - 40} y={cy + 160} width={80} height={70} fill={YN} stroke={NBK} strokeWidth={5} />
        <path d={`M ${cx - 330} ${cy + 230} A 330 400 0 0 1 ${cx + 330} ${cy + 230}`} fill="rgba(127,231,255,0.18)" stroke="#5BC8F0" strokeWidth={8} pathLength={1} strokeDasharray={`${d} 1`} style={{filter: d > 0.9 ? 'drop-shadow(0 0 18px #7FE7FF)' : undefined}} />
        <g transform={`translate(${cx + 260} ${cy - 250})`} opacity={pop(t, key0 - 0.4)}>
          <rect x={-60} y={-10} width={120} height={110} rx={16} fill={YY} stroke={NBK} strokeWidth={6} /><path d="M -36 -10 V -48 A 36 36 0 0 1 36 -48 V -10" fill="none" stroke={NBK} strokeWidth={12} transform={`translate(0 ${turn * -14})`} /><circle cx={0} cy={36} r={12} fill={NBK} /><rect x={-5} y={36} width={10} height={34} fill={NBK} />
        </g>
        <g transform={`translate(${lerp(cx - 420, cx + 260, kq)} ${lerp(cy - 400, cy - 214, kq)}) rotate(${turn * 90})`} opacity={t > key0 - 0.2 ? 1 - prog(t, key0 + 1.4, key0 + 1.7) : 0}>
          <circle cx={-70} cy={0} r={30} fill="none" stroke={YO} strokeWidth={14} /><rect x={-40} y={-7} width={80} height={14} fill={YO} /><rect x={22} y={0} width={10} height={22} fill={YO} /><rect x={6} y={0} width={10} height={16} fill={YO} />
        </g>
      </svg>
    </>
  );
};

/* ═════════════ 16. Lever de rideau : le rideau rouge s'ouvre sur la scène, poursuite comprise (la répétition générale) ═════════════ */
const YCurtain: React.FC<{x: number; y: number; w: number; h: number; at: number; open: number; children: React.ReactNode}> = ({x, y, w, h, at, open, children}) => {
  const t = useT();
  const o = prog(t, open, open + 1.2, easeInOut);
  const fold = (side: number) => Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', top: 0, bottom: 0, left: `${(i / 6) * 100}%`, width: `${100 / 6}%`, background: `linear-gradient(90deg, #7A0F17, #C8202D ${40 + side * 10}%, #7A0F17)`}} />);
  return (
    <Abs x={x} y={y} w={w} h={h} style={{opacity: pop(t, at), overflow: 'hidden', border: `8px solid ${NBK}`, borderRadius: 20, boxShadow: `10px 10px 0 ${NBK}`, background: '#120A06'}}>
      <div style={{position: 'absolute', inset: 0}}>{children}</div>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 40% 60% at 50% 55%, rgba(255,240,200,${0.25 * o}) 0%, rgba(0,0,0,${0.45 * o}) 70%)`}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: w / 2 + 4, transform: `translateX(${-o * (w / 2 - 50)}px) scaleX(${1 - o * 0.75})`, transformOrigin: '0 50%'}}>{fold(0)}</div>
      <div style={{position: 'absolute', top: 0, bottom: 0, right: 0, width: w / 2 + 4, transform: `translateX(${o * (w / 2 - 50)}px) scaleX(${1 - o * 0.75})`, transformOrigin: '100% 50%'}}>{fold(1)}</div>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 70, background: 'linear-gradient(#A0141F, #6E0D14)', borderBottom: `6px solid ${YY}`}} />
    </Abs>
  );
};

/* ═════════════ 17. Voyants au vert… BOUM ! ═════════════ */
const YLights: React.FC<{cy: number; at: number; step: number; boom: number}> = ({cy, at, step, boom}) => {
  const t = useT();
  const bq = t > boom ? Math.min(1, sp(t, boom, 8, 8)) : 0;
  return (
    <>
      <Abs x={190} y={cy - 130} w={700} h={260} style={{...nb('#2B3240', 10), borderColor: NBK, opacity: pop(t, at), display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
        {[0, 1, 2].map((i) => { const on = t > at + 0.3 + i * step; return <div key={i} style={{width: 150, height: 150, borderRadius: 75, background: on ? '#3CFF8A' : '#4A5363', border: `7px solid ${NBK}`, boxShadow: on ? '0 0 50px #3CFF8A, inset 0 -10px 20px rgba(0,0,0,0.25)' : 'inset 0 -10px 20px rgba(0,0,0,0.35)'}} />; })}
      </Abs>
      {bq > 0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 20}, (_, i) => { const th = (i / 20) * Math.PI * 2; const r0 = 200 + 380 * prog(t, boom, boom + 0.6, easeOut); return <line key={i} x1={540 + Math.cos(th) * r0 * 0.6} y1={cy + 280 + Math.sin(th) * r0 * 0.4} x2={540 + Math.cos(th) * r0} y2={cy + 280 + Math.sin(th) * r0 * 0.6} stroke={i % 2 ? YY : YO} strokeWidth={12} strokeLinecap="round" opacity={1 - prog(t, boom + 0.3, boom + 0.9)} />; })}</svg>}
      {bq > 0 && <div style={{position: 'absolute', left: 0, top: cy + 210, width: 1080, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${bq}) rotate(-5deg)`, ...nb(YO, 10), borderColor: NBK, padding: '10px 40px', fontFamily: sansFont, fontWeight: 900, fontSize: 96, color: '#fff'}}>BOUM !</div></div>}
    </>
  );
};

/* ═════════════ 18. La loupe de l'auditeur glisse sur la liste et coche chaque critère ═════════════ */
const YMagnify: React.FC<{x: number; y: number; at: number; rows: [string, number][]}> = ({x, y, at, rows}) => {
  const t = useT();
  const cur = rows.reduce((acc, r, i) => (t >= r[1] ? i : acc), -1);
  const ly = cur < 0 ? -40 : lerp(cur === 0 ? -40 : 150 + (cur - 1) * 150, 150 + cur * 150, prog(t, rows[cur][1], rows[cur][1] + 0.5, easeInOut));
  return (
    <Abs x={x} y={y} w={900} h={190 + rows.length * 150} style={{opacity: pop(t, at)}}>
      <div style={{position: 'absolute', inset: 0, ...nb('#fff', 10), borderColor: NBK}} />
      <div style={{position: 'absolute', left: 36, top: 40, ...CAP, fontSize: 28, color: YN}}>Critères de l'audit</div>
      {rows.map(([l, a], i) => { const c = prog(t, a + 0.35, a + 0.6, easeOut); return <div key={l} style={{position: 'absolute', left: 36, top: 110 + i * 150, width: 830, height: 120, display: 'flex', alignItems: 'center', gap: 24, borderBottom: '3px solid #EEF1F5', opacity: t > a - 0.2 ? 1 : 0.35}}><div style={{width: 74, height: 74, borderRadius: 14, border: `6px solid ${NBK}`, background: c > 0 ? YG : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{c > 0 && <div style={{transform: `scale(${c})`}}><Ico n="Check" size={50} c="#fff" /></div>}</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: INK, lineHeight: 1.08}}>{l}</div></div>; })}
      {cur >= 0 && <svg width={260} height={260} style={{position: 'absolute', left: 600, top: ly + 40}}><circle cx={100} cy={100} r={70} fill="rgba(160,215,255,0.25)" stroke={NBK} strokeWidth={12} /><line x1={150} y1={150} x2={230} y2={230} stroke={NBK} strokeWidth={22} strokeLinecap="round" /></svg>}
    </Abs>
  );
};

/* ═════════════ 19. Le certificat se déroule, le sceau d'or tombe, confettis ═════════════ */
const YCert: React.FC<{cy: number; at: number; seal: number; title?: string; sub?: string}> = ({cy, at, seal, title = 'CERTIFICAT', sub = 'ISO 9001'}) => {
  const t = useT();
  const u = prog(t, at, at + 0.9, easeOut);
  const s = t > seal ? Math.min(1, sp(t, seal, 8, 9)) : 0;
  return (
    <>
      <Abs x={170} y={cy - 360} w={740} h={720} style={{transform: `scaleY(${Math.max(0.02, u)})`, transformOrigin: '50% 0%', background: '#FFFCF2', border: `8px solid ${NBK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${YN}`}}>
        <div style={{position: 'absolute', inset: 22, border: `5px double ${YO}`, borderRadius: 8}} />
        <div style={{position: 'absolute', left: 0, top: 90, width: 740, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: YN, letterSpacing: 6}}>{title}</div>
        <div style={{position: 'absolute', left: 0, top: 200, width: 740, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 92, color: YB}}>{sub}</div>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 120, top: 360 + i * 50, width: 500 - i * 80, height: 16, borderRadius: 8, background: '#E4DCCB'}} />)}
      </Abs>
      {s > 0 && <div style={{position: 'absolute', left: 640, top: cy + 140, width: 200, height: 200, transform: `scale(${2 - s}) rotate(${(1 - s) * 40}deg)`, opacity: s}}><svg width={200} height={200}>{Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2; return <circle key={i} cx={100 + Math.cos(a) * 86} cy={100 + Math.sin(a) * 86} r={14} fill="#E0A800" />; })}<circle cx={100} cy={100} r={84} fill={YY} stroke={NBK} strokeWidth={6} /><circle cx={100} cy={100} r={60} fill="none" stroke={NBK} strokeWidth={3} /></svg><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Award" size={80} c={NBK} /></div></div>}
      {s > 0 && Array.from({length: 40}, (_, i) => { const k = t - seal; const x = 540 + (random(`cfx${i}`) - 0.5) * 1000 * Math.min(1, k * 1.5); const y = cy - 300 + k * (300 + random(`cfy${i}`) * 500) - Math.max(0, 1 - k) * 200; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 16, height: 26, background: [YR, YB, YY, YG, YO][i % 5], transform: `rotate(${k * 400 + i * 30}deg)`, opacity: 1 - prog(t, seal + 2.0, seal + 3.0)}} />; })}
    </>
  );
};

/* ═════════════ 20. Le cycle de trois ans : deux audits de surveillance, puis le renouvellement ═════════════ */
const YTriad: React.FC<{cx: number; cy: number; at: number; marks: [string, string, number][]; center: string}> = ({cx, cy, at, marks, center}) => {
  const t = useT();
  const R = 300;
  const cur = marks.reduce((acc, m, i) => (t >= m[2] ? i : acc), -1);
  const ang = cur < 0 ? -90 : -90 + (cur + prog(t, marks[cur][2], marks[cur][2] + 0.8, easeInOut) * 0) * 120 + 60;
  const sat = cur < 0 ? -90 : lerp(cur === 0 ? -90 : -90 + (cur - 1) * 120 + 60, -90 + cur * 120 + 60, prog(t, marks[cur][2], marks[cur][2] + 0.8, easeInOut));
  void ang;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {marks.map((m, i) => { const a0 = ((-90 + i * 120 + 4) * Math.PI) / 180, a1 = ((-90 + (i + 1) * 120 - 4) * Math.PI) / 180; return <path key={i} d={`M ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`} fill="none" stroke={t >= m[2] ? m[1] : '#D5DAE2'} strokeWidth={60} strokeLinecap="butt" />; })}
        {cur >= 0 && <circle cx={cx + Math.cos((sat * Math.PI) / 180) * R} cy={cy + Math.sin((sat * Math.PI) / 180) * R} r={34} fill="#fff" stroke={NBK} strokeWidth={6} style={{filter: 'drop-shadow(0 0 12px rgba(0,0,0,0.3))'}} />}
        <circle cx={cx} cy={cy} r={170} fill="#fff" stroke={NBK} strokeWidth={8} />
      </svg>
      <div style={{position: 'absolute', left: cx - 170, top: cy - 70, width: 340, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 100, color: YN, opacity: pop(t, at), lineHeight: 1}}>{center}</div>
      <div style={{position: 'absolute', left: cx - 170, top: cy + 34, width: 340, textAlign: 'center', ...CAP, fontSize: 22, color: DIM, opacity: pop(t, at)}}>un cycle</div>
      {marks.map(([l, c, a], i) => { const th = ((-90 + i * 120 + 60) * Math.PI) / 180; const x = cx + Math.cos(th) * (R + 120), y = cy + Math.sin(th) * (R + 90); const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={i} style={{position: 'absolute', left: x - 150, top: y - 30, width: 300, display: 'flex', justifyContent: 'center', transform: `scale(${q})`}}><div style={{...nb(c, 5), borderColor: NBK, padding: '8px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff', whiteSpace: 'nowrap'}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 21. La boîte à outils : quatre cartes qui jaillissent, chacune avec sa mini-animation ═════════════ */
const ToolArt: React.FC<{k: string; t0: number}> = ({k, t0}) => {
  const t = useT();
  const u = Math.max(0, t - t0);
  if (k === 'why') return <svg width={300} height={170}>{Array.from({length: 5}, (_, i) => { const on = u > i * 0.25; return <g key={i} opacity={on ? 1 : 0.15}><rect x={40 + i * 10} y={10 + i * 30} width={220 - i * 20} height={24} rx={8} fill={i === 4 ? YR : '#C9A77C'} stroke={NBK} strokeWidth={3} /><text x={150} y={28 + i * 30} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={18} fill={i === 4 ? '#fff' : NBK}>Pourquoi ?</text></g>; })}</svg>;
  if (k === 'dmaic') return <div style={{display: 'flex', gap: 8, padding: '40px 10px'}}>{['D', 'M', 'A', 'I', 'C'].map((l, i) => { const on = Math.floor(u * 2.5) % 6 >= i + 1 || u > 2.4; return <div key={i} style={{width: 50, height: 70, borderRadius: 10, background: on ? YT : '#fff', border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: on ? '#fff' : NBK}}>{l}</div>; })}</div>;
  if (k === 'gantt') return <svg width={300} height={170}>{[[20, 90], [80, 120], [150, 100], [60, 160], [200, 80]].map(([x, w], i) => <rect key={i} x={x} y={14 + i * 30} width={w * prog(t, t0 + i * 0.15, t0 + i * 0.15 + 0.6, easeOut)} height={20} rx={6} fill={[YB, YO, YG, YT, YR][i]} stroke={NBK} strokeWidth={3} />)}<line x1={10} y1={5} x2={10} y2={165} stroke={NBK} strokeWidth={4} /></svg>;
  return <svg width={300} height={170}><g transform={`translate(150 85) rotate(${u * 90})`}>{['P', 'D', 'C', 'A'].map((l, i) => { const a0 = (i * Math.PI) / 2 - Math.PI / 2, a1 = a0 + Math.PI / 2; return <g key={l}><path d={`M 0 0 L ${Math.cos(a0) * 75} ${Math.sin(a0) * 75} A 75 75 0 0 1 ${Math.cos(a1) * 75} ${Math.sin(a1) * 75} Z`} fill={[YB, YG, YO, YR][i]} stroke={NBK} strokeWidth={4} /><text x={Math.cos(a0 + Math.PI / 4) * 44} y={Math.sin(a0 + Math.PI / 4) * 44 + 12} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={34} fill="#fff" transform={`rotate(${-u * 90} ${Math.cos(a0 + Math.PI / 4) * 44} ${Math.sin(a0 + Math.PI / 4) * 44})`}>{l}</text></g>; })}</g></svg>;
};
const YToolbox: React.FC<{y: number; at: number; items: [string, string, number][]}> = ({y, at, items}) => {
  const t = useT();
  const lid = prog(t, at + 0.2, at + 0.7, easeOut);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={340} y={y + 700} width={400} height={150} rx={16} fill={YR} stroke={NBK} strokeWidth={7} />
        <g transform={`rotate(${-lid * 35} 340 ${y + 700})`}><rect x={330} y={y + 660} width={420} height={50} rx={12} fill="#B8352B" stroke={NBK} strokeWidth={7} /></g>
        <rect x={480} y={y + 740} width={120} height={30} rx={10} fill="#8A2A22" stroke={NBK} strokeWidth={5} />
      </svg>
      {items.map(([l, k, a], i) => { const f = t > a ? Math.min(1, sp(t, a, 9, 11)) : 0; const tx = (i % 2) * 480, ty = Math.floor(i / 2) * 330; return (
        <div key={l} style={{position: 'absolute', left: lerp(390, 70 + tx, f), top: lerp(y + 720, y + ty, f), width: 460, height: 310, transform: `scale(${0.3 + 0.7 * f}) rotate(${(1 - f) * (i % 2 ? 30 : -30)}deg)`, opacity: t > a ? 1 : 0, ...nb('#fff', 8), borderColor: NBK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
          <ToolArt k={k} t0={a} />
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: YN}}>{l}</div>
        </div>
      ); })}
    </>
  );
};

/* ═════════════ 22. La roue de Deming gravit la pente, la cale l'empêche de redescendre ═════════════ */
const YDeming: React.FC<{cy: number; at: number; steps: [string, number][]}> = ({cy, at, steps}) => {
  const t = useT();
  const climb = prog(t, at + 0.3, steps[steps.length - 1][1] + 0.8, easeInOut);
  const slope = -0.42;
  const x0 = 160, y0 = cy + 280;
  const R = 150;
  const wx = lerp(x0 + 140, 760, climb), wy = y0 + (wx - x0) * slope;
  const rot = -((wx - x0 - 140) / R) * (180 / Math.PI);
  const L = Math.sqrt(1 + slope * slope);
  const ps = (x: number): [number, number] => [x, y0 + (x - x0) * slope];
  const [ax, ay] = ps(wx - R * 0.62), [bx, by] = ps(wx - R * 0.62 - 120);
  const [tx, ty] = [ax + (slope / L) * 95, ay - 95 / L];
  const cur = steps.reduce((acc, s0, i) => (t >= s0[1] ? i : acc), -1);
  const cols = [YB, YG, YO, YR];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <polygon points={`${x0},${y0} ${980},${y0 + (980 - x0) * slope} ${980},${y0 + 60} ${x0},${y0 + 60}`} fill="#E4DCCB" stroke={NBK} strokeWidth={7} />
        <g transform={`translate(${wx + (R * slope) / L} ${wy - R / L})`}>
          <g transform={`rotate(${rot})`}>{['P', 'D', 'C', 'A'].map((l, i) => { const a0 = (i * Math.PI) / 2 - Math.PI, a1 = a0 + Math.PI / 2; const on = cur === i; return <g key={l}><path d={`M 0 0 L ${Math.cos(a0) * R} ${Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={cols[i]} stroke={NBK} strokeWidth={7} opacity={on || cur < 0 ? 1 : 0.75} /><text x={Math.cos(a0 + Math.PI / 4) * 88} y={Math.sin(a0 + Math.PI / 4) * 88 + 22} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={64} fill="#fff" transform={`rotate(${-rot} ${Math.cos(a0 + Math.PI / 4) * 88} ${Math.sin(a0 + Math.PI / 4) * 88})`}>{l}</text></g>; })}</g>
          <circle r={26} fill="#fff" stroke={NBK} strokeWidth={6} />
        </g>
        <polygon points={`${ax},${ay} ${bx},${by} ${tx},${ty}`} fill={YY} stroke={NBK} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      {steps.map(([l, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: 70 + i * 240, top: cy - 420, width: 220, display: 'flex', justifyContent: 'center', transform: `scale(${q})`}}><div style={{...nb(cols[i], 5), borderColor: NBK, padding: '8px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 23. La magie du système : un insigne entouré d'étoiles qui scintillent ═════════════ */
const YMagic: React.FC<{cx: number; cy: number; at: number; label: string}> = ({cx, cy, at, label}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const q = Math.min(1, sp(t, at, 8, 10));
  const star = (r: number) => Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const rr = i % 2 ? r * 0.42 : r; return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; }).join(' ');
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2 + k * 0.4; const r0 = 260 + 60 * Math.sin(k * 2 + i); const tw = 0.5 + 0.5 * Math.sin(k * 6 + i * 1.7); return <polygon key={i} points={star(16 + 14 * tw)} transform={`translate(${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0 * 0.9})`} fill={i % 3 ? YY : '#fff'} stroke={NBK} strokeWidth={3} opacity={0.4 + 0.6 * tw} />; })}
        <circle cx={cx} cy={cy} r={200 * q} fill={YB} stroke={NBK} strokeWidth={10} style={{filter: `drop-shadow(0 0 ${30 + 10 * Math.sin(k * 4)}px ${YY})`}} />
        <circle cx={cx} cy={cy} r={160 * q} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" transform={`rotate(${k * 20} ${cx} ${cy})`} />
      </svg>
      <div style={{position: 'absolute', left: cx - 200, top: cy - 50, width: 400, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 96, color: '#fff', transform: `scale(${q})`}}>{label}</div>
    </>
  );
};

/* ═════════════ Palette QSE intégrée ═════════════ */
const IQ = '#1F5FBF', IS = '#E2483B', IE = '#1E9E5A', IN = '#14284B', IO = '#F08A24';
const QSE3: [string, string][] = [['9001', IQ], ['14001', IE], ['45001', IS]];

/* ═════════════ 1. Trois cordons parallèles qui s'emmêlent en nœud (le casse-tête administratif) ═════════════ */
const ITangle: React.FC<{cy: number; at: number; knot: number}> = ({cy, at, knot}) => {
  const t = useT();
  const k = prog(t, knot, knot + 1.4, easeInOut);
  const draw = prog(t, at + 0.2, at + 1.4, easeOut);
  const path = (i: number) => { const N = 60; const y0 = cy - 160 + i * 160; return Array.from({length: N + 1}, (_, j) => { const u = j / N; const x = 220 + 760 * u; const tang = Math.sin(u * Math.PI) ** 2; const y = y0 + k * tang * (Math.sin(u * 14 + i * 2.1 + t * 1.5) * 170 + (cy - y0) * 0.9); return `${j ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' '); };
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {QSE3.map(([, c], i) => <path key={i} d={path(i)} fill="none" stroke={NBK} strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />)}
        {QSE3.map(([, c], i) => <path key={`c${i}`} d={path(i)} fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />)}
      </svg>
      {QSE3.map(([l, c], i) => { const q = Math.min(1, sp(t, at + i * 0.15, 9, 12)); return <div key={l} style={{position: 'absolute', left: 50, top: cy - 160 + i * 160 - 50, width: 170, height: 100, ...nb(c, 6), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 42, color: '#fff', transform: `scale(${q})`}}>{l}</div>; })}
    </>
  );
};

/* ═════════════ 2. Le trilemme : la bille choisit un sommet… puis « non » : tout s'allume, la bille au centre ═════════════ */
const ITrilemma: React.FC<{cx: number; cy: number; at: number; verts: [string, string, number][]; choose: number; none: number}> = ({cx, cy, at, verts, choose, none}) => {
  const t = useT();
  const R = 340;
  const P = verts.map((_, i) => { const a = -Math.PI / 2 + (i / 3) * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.95] as [number, number]; });
  const ch = prog(t, choose, choose + 0.8, easeInOut), nn = prog(t, none, none + 0.7, easeInOut);
  const bx = lerp(lerp(cx, P[0][0], ch), cx, nn), by = lerp(lerp(cy, P[0][1], ch), cy, nn);
  const fill = nn;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <polygon points={P.map((p) => p.join(',')).join(' ')} fill={`rgba(30,158,90,${0.18 * fill})`} stroke={NBK} strokeWidth={8} strokeLinejoin="round" />
        {P.map((p, i) => <line key={i} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke="#C9D2DF" strokeWidth={4} strokeDasharray="12 10" />)}
        <circle cx={bx} cy={by} r={38} fill={nn > 0.5 ? IE : IO} stroke={NBK} strokeWidth={6} style={{filter: nn > 0.5 ? `drop-shadow(0 0 20px ${IE})` : undefined}} />
      </svg>
      {verts.map(([l, ic, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; const dim = ch > 0.5 && nn < 0.5 && i > 0; return <div key={l} style={{position: 'absolute', left: P[i][0] - 110, top: P[i][1] - 80, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${q})`, opacity: dim ? 0.3 : 1}}><div style={{width: 110, height: 110, borderRadius: 55, background: nn > 0.5 || (i === 0 && ch > 0.5) ? [IQ, IS, IE][i] : '#fff', border: `6px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={60} c={nn > 0.5 || (i === 0 && ch > 0.5) ? '#fff' : NBK} /></div><div style={{...nb('#fff', 4), borderColor: NBK, padding: '4px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 3. Trois cercles qui convergent : leur cœur commun devient le SMI ═════════════ */
const IVenn: React.FC<{cx: number; cy: number; at: number; merge: number; core: number; labels: [string, string][]; coreL: string}> = ({cx, cy, at, merge, core, labels, coreL}) => {
  const t = useT();
  const m = prog(t, merge, merge + 1.4, easeInOut);
  const d = lerp(260, 120, m);
  const cq = t > core ? Math.min(1, sp(t, core, 8, 10)) : 0;
  const pos = labels.map((_, i) => { const a = -Math.PI / 2 + (i / 3) * Math.PI * 2; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d] as [number, number]; });
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {pos.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={210} fill={labels[i][1]} opacity={0.42} stroke={NBK} strokeWidth={6} style={{mixBlendMode: 'multiply'}} />)}
        {cq > 0 && <circle cx={cx} cy={cy} r={90 * cq} fill="#fff" stroke={NBK} strokeWidth={7} style={{filter: `drop-shadow(0 0 ${24 + 8 * Math.sin(t * 6)}px ${YY})`}} />}
      </svg>
      {labels.map(([l], i) => { const a = -Math.PI / 2 + (i / 3) * Math.PI * 2; const lx = cx + Math.cos(a) * (d + 150), ly = cy + Math.sin(a) * (d + 150); return <div key={l} style={{position: 'absolute', left: lx - 150, top: ly - 26, width: 300, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: '#fff', textShadow: `0 3px 0 ${NBK}, 0 0 10px ${NBK}`, opacity: pop(t, at + 0.3 + i * 0.2)}}>{l}</div>; })}
      {cq > 0 && <div style={{position: 'absolute', left: cx - 90, top: cy - 40, width: 180, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 64, color: IN, transform: `scale(${cq})`}}>{coreL}</div>}
    </>
  );
};

/* ═════════════ 4. Trois silos étanches : chaque domaine reçoit sa propre procédure ═════════════ */
const ISilos: React.FC<{cy: number; at: number; docs: [string, string, number][]}> = ({cy, at, docs}) => {
  const t = useT();
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={60} y={cy + 330} width={960} height={26} fill="#8A96A8" stroke={NBK} strokeWidth={5} />
        {docs.map(([, c, a], i) => { const x = 120 + i * 300; const q = Math.min(1, sp(t, at + i * 0.15, 9, 12)); const dq = prog(t, a, a + 0.7, easeIn); return (
          <g key={i}>
            <g transform={`translate(${x} ${cy + 330}) scale(1 ${q}) translate(${-x} ${-(cy + 330)})`}>
              <rect x={x} y={cy - 250} width={240} height={580} fill="#E7EBF0" stroke={NBK} strokeWidth={7} />
              <ellipse cx={x + 120} cy={cy - 250} rx={120} ry={38} fill="#CFD6E0" stroke={NBK} strokeWidth={7} />
              {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={x} y1={cy - 150 + j * 100} x2={x + 240} y2={cy - 150 + j * 100} stroke="#B9C2CE" strokeWidth={4} />)}
              <rect x={x + 30} y={cy + 160} width={180} height={120} rx={10} fill={c} stroke={NBK} strokeWidth={5} />
            </g>
            {t > a && <g transform={`translate(${x + 120} ${lerp(cy - 520, cy - 140, dq)}) rotate(${(1 - dq) * 20})`} opacity={1 - prog(t, a + 0.7, a + 1.0)}><rect x={-55} y={-70} width={110} height={140} rx={8} fill="#fff" stroke={NBK} strokeWidth={5} />{[0, 1, 2].map((j) => <rect key={j} x={-35} y={-40 + j * 30} width={70} height={10} rx={4} fill={c} />)}</g>}
          </g>
        ); })}
      </svg>
      {docs.map(([l, , a], i) => <div key={l} style={{position: 'absolute', left: 120 + i * 300, top: cy + 190, width: 240, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 9 ? 26 : 32, color: '#fff', opacity: pop(t, a + 0.5)}}>{l}</div>)}
    </>
  );
};

/* ═════════════ 5. Trois documents jumeaux : le scanner révèle qu'ils sont identiques ═════════════ */
const IClone: React.FC<{cy: number; at: number; eq: number}> = ({cy, at, eq}) => {
  const t = useT();
  const sc = prog(t, at + 0.3, eq, lin);
  const e = t > eq ? Math.min(1, sp(t, eq, 8, 10)) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {QSE3.map(([, c], i) => { const x = 90 + i * 330; return <g key={i}><rect x={x} y={cy - 220} width={240} height={330} rx={12} fill="#fff" stroke={NBK} strokeWidth={6} /><rect x={x} y={cy - 220} width={240} height={50} rx={12} fill={c} stroke={NBK} strokeWidth={6} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 26} y={cy - 140 + j * 44} width={[180, 150, 170, 120, 160][j]} height={16} rx={6} fill={sc * 5 > j ? YY : '#D5DAE2'} />)}</g>; })}
      <rect x={70} y={cy - 220 + sc * 330} width={940} height={8} fill="#3CFFB0" opacity={sc < 1 ? 0.9 : 0} style={{filter: 'drop-shadow(0 0 10px #3CFFB0)'}} />
      {[0, 1].map((i) => <text key={i} x={350 + i * 330} y={cy - 40} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={110 * e} fill={IO} stroke={NBK} strokeWidth={4}>=</text>)}
      {e > 0 && [0, 1, 2].map((i) => { const y = cy + 180 + ((t - eq) * 300 + i * 60) % 180; return <path key={`d${i}`} d={`M ${300 + i * 240} ${y} q 26 40 0 56 q -26 -16 0 -56 Z`} fill="#5BC8F0" stroke={NBK} strokeWidth={4} />; })}
    </svg>
  );
};

/* ═════════════ 6. La tour de documents qui s'empilent, vacille… et devient illisible ═════════════ */
const IPile: React.FC<{cx: number; base: number; at: number; blur: number}> = ({cx, base, at, blur}) => {
  const t = useT();
  const bl = prog(t, blur, blur + 0.8, easeOut);
  const n = 14;
  return (
    <div style={{position: 'absolute', inset: 0, filter: bl > 0 ? `blur(${bl * 6}px)` : undefined, opacity: pop(t, at)}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: n}, (_, i) => { const a = at + 0.2 + i * 0.28; const q = prog(t, a, a + 0.3, easeOut); const sway = Math.sin(t * 3 + i * 0.4) * i * 1.6; const c = [IQ, IS, IE][i % 3]; return <g key={i} opacity={t > a ? 1 : 0} transform={`translate(${cx + sway + (i % 2 ? 14 : -14)} ${lerp(base - 900, base - 60 - i * 52, q)}) rotate(${(i % 3 - 1) * 4 + sway * 0.3})`}><rect x={-170} y={-24} width={340} height={48} rx={6} fill="#fff" stroke={NBK} strokeWidth={5} /><rect x={-170} y={-24} width={26} height={48} fill={c} stroke={NBK} strokeWidth={5} /></g>; })}
      </svg>
      {Array.from({length: 6}, (_, i) => { const a = at + 1.6 + i * 0.5; return <svg key={i} width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, a)}}><path d={`M ${150 + i * 140} ${base - 700 + (i % 2) * 120} C ${400} ${base - 300}, ${700} ${base - 900}, ${930 - i * 120} ${base - 400 - (i % 3) * 90}`} fill="none" stroke={[IQ, IS, IE][i % 3]} strokeWidth={7} strokeDasharray="16 10" markerEnd="" /></svg>; })}
    </div>
  );
};

/* ═════════════ 7. L'usine à gaz : tuyaux en labyrinthe, vannes, bouffées de gaz et horloge qui s'affole ═════════════ */
const IGasworks: React.FC<{cy: number; at: number; clock: number}> = ({cy, at, clock}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const pipes = ['M 100 Y0 H 400 V Y1 H 700 V Y2 H 980', 'M 100 Y1 H 250 V Y3 H 560 V Y0 H 860 V Y3 H 980', 'M 160 Y2 V Y4 H 480 V Y1 H 620 V Y4 H 900 V Y2'];
  const ys = [cy - 260, cy - 120, cy + 20, cy + 160, cy + 300];
  const sub = (p: string) => p.replace(/Y(\d)/g, (_, d) => String(ys[Number(d)]));
  const cl = prog(t, clock, clock + 0.4, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {pipes.map((p, i) => <path key={i} d={sub(p)} fill="none" stroke={NBK} strokeWidth={40} strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog(t, at + i * 0.2, at + 1.0 + i * 0.2, easeOut)} 1`} />)}
      {pipes.map((p, i) => <path key={`c${i}`} d={sub(p)} fill="none" stroke={['#9AA4B2', '#B8C1CC', '#7D8896'][i]} strokeWidth={28} strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog(t, at + i * 0.2, at + 1.0 + i * 0.2, easeOut)} 1`} />)}
      {[[400, 1], [560, 0], [860, 3], [250, 3], [620, 4]].map(([x, yi], i) => <g key={i} transform={`translate(${x} ${ys[yi]}) rotate(${k * 90 * (i % 2 ? 1 : -1)})`} opacity={pop(t, at + 0.8)}><circle r={28} fill={IS} stroke={NBK} strokeWidth={5} /><rect x={-36} y={-6} width={72} height={12} fill={NBK} /></g>)}
      {Array.from({length: 10}, (_, i) => { const u = ((k * 0.5 + i / 10) % 1); const x = [300, 520, 760, 900, 180][i % 5]; return <circle key={`g${i}`} cx={x + Math.sin(k * 2 + i) * 20} cy={ys[i % 5] - 40 - u * 220} r={20 + u * 40} fill="#C9D2DF" opacity={0.7 * (1 - u)} />; })}
      {cl > 0 && <g transform={`translate(860 ${cy - 400}) scale(${cl})`}><circle r={90} fill="#fff" stroke={NBK} strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-64} stroke={NBK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(t - clock) * 720})`} /><line x1={0} y1={0} x2={44} y2={0} stroke={IS} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(t - clock) * 120})`} /><circle r={10} fill={NBK} /></g>}
    </svg>
  );
};

/* ═════════════ 8. Trois colonnes qui s'élèvent (avec option fronton) ═════════════ */
const IColumns: React.FC<{cy: number; at: number; rise: number; cols: [string, string, number][]; roof?: string; roofAt?: number}> = ({cy, at, rise, cols, roof, roofAt = 1e9}) => {
  const t = useT();
  const rq = t > roofAt ? Math.min(1, sp(t, roofAt, 8, 10)) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <rect x={110} y={cy + 300} width={860} height={50} rx={8} fill="#C9B79C" stroke={NBK} strokeWidth={6} />
        {cols.map(([, c], i) => { const x = 180 + i * 290; const h = 480 * prog(t, rise + i * 0.2, rise + i * 0.2 + 0.8, easeOut); return <g key={i}><rect x={x} y={cy + 300 - h} width={140} height={h} fill="#F2E6D4" stroke={NBK} strokeWidth={6} />{[0, 1, 2].map((j) => <line key={j} x1={x + 35 + j * 35} y1={cy + 300 - h + 20} x2={x + 35 + j * 35} y2={cy + 290} stroke="#C9B79C" strokeWidth={5} opacity={h > 40 ? 1 : 0} />)}<rect x={x - 20} y={cy + 300 - h - 34} width={180} height={34} fill={c} stroke={NBK} strokeWidth={6} opacity={h > 40 ? 1 : 0} /></g>; })}
        {roof && rq > 0 && <g transform={`translate(540 ${cy - 220}) scale(${rq}) translate(-540 ${-(cy - 220)})`}><polygon points={`${90},${cy - 180} ${540},${cy - 360} ${990},${cy - 180}`} fill={YY} stroke={NBK} strokeWidth={7} strokeLinejoin="round" /><rect x={90} y={cy - 186} width={900} height={36} fill="#E9C99A" stroke={NBK} strokeWidth={6} /></g>}
      </svg>
      {cols.map(([l, c, a], i) => l && <div key={i} style={{position: 'absolute', left: 140 + i * 290, top: cy + 360, width: 220, display: 'flex', justifyContent: 'center', transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`}}><div style={{...nb(c, 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff'}}>{l}</div></div>)}
      {roof && rq > 0 && <div style={{position: 'absolute', left: 0, top: cy - 280, width: 1080, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: NBK, transform: `scale(${rq})`}}>{roof}</div>}
    </>
  );
};

/* ═════════════ 9. Le convoyeur : produits livrés de manière fiable et constante, le client sourit ═════════════ */
const IConveyor: React.FC<{cy: number; at: number; happy: number}> = ({cy, at, happy}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const h = prog(t, happy, happy + 0.6, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={60} y={cy + 60} width={700} height={40} rx={20} fill="#5B6472" stroke={NBK} strokeWidth={6} />
      {Array.from({length: 8}, (_, i) => <circle key={i} cx={100 + i * 90} cy={cy + 80} r={14} fill="#C9D2DF" stroke={NBK} strokeWidth={4} transform={`rotate(${k * 300} ${100 + i * 90} ${cy + 80})`} />)}
      {Array.from({length: 5}, (_, i) => { const u = (k * 0.35 + i / 5) % 1; const x = 80 + u * 640; return <g key={`b${i}`} transform={`translate(${x} ${cy - 10})`} opacity={u > 0.92 ? (1 - u) / 0.08 : 1}><rect x={-46} y={-60} width={92} height={70} rx={6} fill="#D7A86E" stroke={NBK} strokeWidth={5} /><path d="M -12 -40 l 9 10 l 18 -20" fill="none" stroke={IE} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      <g transform={`translate(880 ${cy - 30})`}>
        <circle cy={-130} r={70} fill="#8D5524" stroke={NBK} strokeWidth={6} />
        <path d="M -110 120 Q -110 -40 0 -40 Q 110 -40 110 120 Z" fill={IQ} stroke={NBK} strokeWidth={6} />
        <circle cx={-24} cy={-140} r={8} fill={NBK} /><circle cx={24} cy={-140} r={8} fill={NBK} />
        <path d={`M -28 ${-104 - 0} Q 0 ${-104 + 26 * h - 6 * (1 - h)} 28 -104`} fill="none" stroke={NBK} strokeWidth={6} strokeLinecap="round" />
        {h > 0.5 && [0, 1, 2].map((i) => <path key={i} d="M 0 -12 l 4 -10 l 10 0 l -8 -7 l 3 -10 l -9 6 l -9 -6 l 3 10 l -8 7 l 10 0 Z" transform={`translate(${-80 + i * 80} ${-240 - Math.sin(t * 5 + i) * 10}) scale(1.6)`} fill={YY} stroke={NBK} strokeWidth={2} />)}
      </g>
    </svg>
  );
};

/* ═════════════ 10. La planète : la fumée locale se dissipe, le thermomètre global se stabilise ═════════════ */
const IGlobe: React.FC<{cx: number; cy: number; at: number; local: number; global: number}> = ({cx, cy, at, local, global}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const l = prog(t, local + 0.5, local + 1.5, easeOut);
  const g = prog(t, global, global + 1.4, easeInOut);
  const R = 260;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <defs><clipPath id="iglobe"><circle cx={cx} cy={cy} r={R} /></clipPath></defs>
      <circle cx={cx} cy={cy} r={R} fill="#4FA3E0" stroke={NBK} strokeWidth={8} />
      <g clipPath="url(#iglobe)">{[0, 1, 2, 3].map((i) => { const x = ((k * 40 + i * 260) % 1040) - 260 + cx - 260; return <path key={i} d={`M ${x} ${cy - 120 + i * 40} q 60 -80 140 -20 q 60 40 20 120 q -60 60 -140 10 q -50 -40 -20 -110 Z`} fill={IE} stroke={NBK} strokeWidth={5} />; })}</g>
      <g opacity={pop(t, local - 0.3)} transform={`translate(${cx - 120} ${cy - R + 40})`}><rect x={-30} y={-40} width={60} height={80} fill="#5B6472" stroke={NBK} strokeWidth={5} /><rect x={-10} y={-90} width={22} height={60} fill="#5B6472" stroke={NBK} strokeWidth={5} />{[0, 1, 2].map((i) => <circle key={i} cx={4 + Math.sin(k * 2 + i) * 10} cy={-110 - i * 40 - ((k * 30) % 40)} r={18 + i * 8} fill={l > 0.5 ? '#E8F4EA' : '#6E6E6E'} opacity={(1 - l) * 0.8 + 0.15} />)}</g>
      <g opacity={pop(t, global - 0.3)} transform={`translate(${cx + R + 60} ${cy})`}><rect x={-22} y={-200} width={44} height={330} rx={22} fill="#fff" stroke={NBK} strokeWidth={6} /><circle cy={160} r={44} fill={IS} stroke={NBK} strokeWidth={6} /><rect x={-10} y={lerp(-170, -60, g)} width={20} height={lerp(330, 220, g)} fill={IS} /></g>
    </svg>
  );
};

/* ═════════════ 11. Le bouclier : les dangers rebondissent sur le travailleur protégé ═════════════ */
const IShield: React.FC<{cx: number; cy: number; at: number; shield: number; hazards: [string, number][]}> = ({cx, cy, at, shield, hazards}) => {
  const t = useT();
  const s = prog(t, shield, shield + 0.7, easeOut);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <g transform={`translate(${cx} ${cy + 60})`}>
          <circle cy={-150} r={58} fill="#8D5524" stroke={NBK} strokeWidth={6} />
          <path d="M -70 -170 Q 0 -250 70 -170 L 76 -150 L -76 -150 Z" fill={YY} stroke={NBK} strokeWidth={6} />
          <path d="M -100 140 Q -100 -60 0 -60 Q 100 -60 100 140 Z" fill={IO} stroke={NBK} strokeWidth={6} />
          <rect x={-100} y={20} width={200} height={20} fill="#E6F0A0" />
        </g>
        <path d={`M ${cx} ${cy - 300} C ${cx + 260} ${cy - 260}, ${cx + 260} ${cy + 80}, ${cx} ${cy + 260} C ${cx - 260} ${cy + 80}, ${cx - 260} ${cy - 260}, ${cx} ${cy - 300} Z`} fill="rgba(30,158,90,0.16)" stroke={IE} strokeWidth={10} pathLength={1} strokeDasharray={`${s} 1`} style={{filter: s > 0.95 ? `drop-shadow(0 0 16px ${IE})` : undefined}} />
      </svg>
      {hazards.map(([l, a], i) => { if (t < a) return null; const u = Math.min(1, (t - a) / 1.2); const side = i % 2 ? 1 : -1; const hitU = 0.45; const x = u < hitU ? lerp(cx + side * 520, cx + side * 230, u / hitU) : lerp(cx + side * 230, cx + side * 560, (u - hitU) / (1 - hitU)); const y = cy - 200 + i * 170 + (u > hitU ? -(u - hitU) * 300 : 0); return <div key={l} style={{position: 'absolute', left: x - 120, top: y - 30, width: 240, display: 'flex', justifyContent: 'center', opacity: u > 0.85 ? (1 - u) / 0.15 : 1, transform: `rotate(${u > hitU ? side * (u - hitU) * 60 : 0}deg)`}}><div style={{...nb(IS, 5), borderColor: NBK, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 8}}><Ico n="TriangleAlert" size={28} c="#fff" />{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 12. Soudure : trois fondations glissent l'une contre l'autre, étincelles, un seul bloc ═════════════ */
const IWeld: React.FC<{cy: number; at: number; slide: number; weld: number; label: string; labelAt: number}> = ({cy, at, slide, weld, label, labelAt}) => {
  const t = useT();
  const s = prog(t, slide, slide + 1.0, easeInOut);
  const w = prog(t, weld, weld + 1.0, lin);
  const lq = t > labelAt ? Math.min(1, sp(t, labelAt, 8, 10)) : 0;
  const xs = [lerp(80, 150, s), lerp(400, 410, s), lerp(720, 670, s)];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {QSE3.map(([, c], i) => <g key={i}><rect x={xs[i]} y={cy - 80} width={260} height={220} fill={w >= 1 ? '#8A96A8' : c} stroke={NBK} strokeWidth={7} />{[0, 1, 2].map((j) => <line key={j} x1={xs[i]} y1={cy - 10 + j * 50} x2={xs[i] + 260} y2={cy - 10 + j * 50} stroke="rgba(0,0,0,0.15)" strokeWidth={4} />)}</g>)}
        {s >= 1 && [410, 670].map((x, i) => { const yy = cy - 80 + 220 * Math.min(1, w * 1.05); return <g key={i}><line x1={x} y1={cy - 80} x2={x} y2={yy} stroke={YY} strokeWidth={14} style={{filter: `drop-shadow(0 0 10px ${YO})`}} />{w < 1 && Array.from({length: 10}, (_, j) => { const a = random(`sp${i}${j}${Math.floor(t * 20)}`) * Math.PI * 2; const r0 = 20 + random(`sr${i}${j}${Math.floor(t * 20)}`) * 70; return <line key={j} x1={x} y1={yy} x2={x + Math.cos(a) * r0} y2={yy + Math.sin(a) * r0} stroke={j % 2 ? YY : '#fff'} strokeWidth={4} strokeLinecap="round" />; })}</g>; })}
        {w >= 1 && <rect x={150} y={cy - 80} width={780} height={220} fill="none" stroke={YY} strokeWidth={10} style={{filter: `drop-shadow(0 0 ${14 + 6 * Math.sin(t * 6)}px ${YY})`}} />}
      </svg>
      {lq > 0 && <div style={{position: 'absolute', left: 0, top: cy - 30, width: 1080, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 110, color: '#fff', textShadow: `0 6px 0 ${NBK}`, transform: `scale(${lq})`}}>{label}</div>}
    </>
  );
};

/* ═════════════ 13. Avant / après : le curseur balaie l'écran, le silo laisse place à l'intégré ═════════════ */
const IBeforeAfter: React.FC<{y: number; at: number; wipe: number; left: [string, number][]; right: [string, number][]}> = ({y, at, wipe, left, right}) => {
  const t = useT();
  const W = 960, H = 760;
  const sx = lerp(W, 0, prog(t, wipe, wipe + 1.1, easeInOut));
  const panel = (title: string, c: string, bg: string, items: [string, number][], icon: string, chaos: boolean) => (
    <div style={{position: 'absolute', inset: 0, background: bg, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 40, gap: 26}}>
      <div style={{...nb(c, 6), borderColor: NBK, padding: '8px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: '#fff', display: 'flex', alignItems: 'center', gap: 12}}><Ico n={icon} size={44} c="#fff" />{title}</div>
      {chaos && <svg width={600} height={160}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${40 + i * 70} ${20 + (i % 3) * 40} C ${200} ${160}, ${400} ${0}, ${560 - i * 60} ${140 - (i % 2) * 60}`} fill="none" stroke={[IQ, IS, IE][i % 3]} strokeWidth={6} />)}</svg>}
      {!chaos && <svg width={600} height={160}><rect x={60} y={20} width={480} height={120} rx={16} fill="#fff" stroke={NBK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={100 + i * 110} y={120 - (40 + i * 18)} width={70} height={40 + i * 18} fill={[IQ, IE, IS, IO][i]} />)}</svg>}
      {items.map(([l, a]) => <div key={l} style={{transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`, ...nb('#fff', 5), borderColor: NBK, boxShadow: `5px 5px 0 ${c}`, padding: '10px 24px', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: INK}}>{l}</div>)}
    </div>
  );
  return (
    <Abs x={60} y={y} w={W} h={H} style={{opacity: pop(t, at), border: `8px solid ${NBK}`, borderRadius: 22, overflow: 'hidden', boxShadow: `12px 12px 0 ${NBK}`}}>
      {panel('Intégré', IE, '#EAF8EF', right, 'Layers', false)}
      <div style={{position: 'absolute', left: 0, top: 0, width: sx, height: H, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, width: W, height: H}}>{panel('En silo', IS, '#FDECEA', left, 'Split', true)}</div></div>
      <div style={{position: 'absolute', left: sx - 6, top: 0, width: 12, height: H, background: NBK}} />
      <div style={{position: 'absolute', left: sx - 40, top: H / 2 - 40, width: 80, height: 80, borderRadius: 40, background: YY, border: `6px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: NBK}}>⇆</div>
    </Abs>
  );
};

/* ═════════════ 14. Le coffre-fort : la molette tourne, la porte s'ouvre sur une lumière ═════════════ */
const ISafe: React.FC<{cx: number; cy: number; at: number; open: number}> = ({cx, cy, at, open}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const o = prog(t, open, open + 1.2, easeInOut);
  const dial = t < open ? Math.sin(k * 3) * 120 + k * 60 : 0;
  return (
    <Abs x={cx - 320} y={cy - 320} w={640} h={640} style={{opacity: pop(t, at), perspective: 1600}}>
      <div style={{position: 'absolute', inset: 0, background: '#2B3240', border: `10px solid ${NBK}`, borderRadius: 30}} />
      <div style={{position: 'absolute', inset: 40, background: `radial-gradient(circle, #FFF7CC 0%, ${YY} 35%, #8A6A00 100%)`, borderRadius: 16, boxShadow: `inset 0 0 ${60 * o}px #fff`, opacity: o}} />
      <div style={{position: 'absolute', inset: 30, background: 'linear-gradient(135deg, #8A96A8, #5B6472)', border: `8px solid ${NBK}`, borderRadius: 20, transformOrigin: '0% 50%', transform: `rotateY(${-o * 105}deg)`, backfaceVisibility: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 260, height: 260, borderRadius: 130, background: '#C9D2DF', border: `10px solid ${NBK}`, transform: `rotate(${dial}deg)`, position: 'relative'}}>{Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: 125, top: 6, width: 10, height: 30, background: NBK, transformOrigin: '5px 124px', transform: `rotate(${i * 30}deg)`}} />)}<div style={{position: 'absolute', left: 80, top: 80, width: 100, height: 100, borderRadius: 50, background: '#5B6472', border: `8px solid ${NBK}`}} /></div>
        <div style={{position: 'absolute', right: 40, top: 250, width: 40, height: 100, borderRadius: 14, background: '#C9D2DF', border: `6px solid ${NBK}`}} />
      </div>
    </Abs>
  );
};

/* ═════════════ 15. La double hélice d'un ADN commun, aux trois couleurs ═════════════ */
const IHelix: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const n = 16, H = 720;
  const g = prog(t, at, at + 1.0, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {Array.from({length: n}, (_, i) => { const y = cy - H / 2 + (i / (n - 1)) * H; const ph = i * 0.55 + k * 2.4; const x1 = cx + Math.sin(ph) * 220 * g, x2 = cx - Math.sin(ph) * 220 * g; const z = Math.cos(ph); const c = QSE3[i % 3][1]; return <g key={i}><line x1={x1} y1={y} x2={x2} y2={y} stroke={c} strokeWidth={10} opacity={0.6 + 0.4 * Math.abs(z)} /><circle cx={x1} cy={y} r={18 + 6 * z} fill={z > 0 ? IN : '#5B7BB0'} stroke={NBK} strokeWidth={4} /><circle cx={x2} cy={y} r={18 - 6 * z} fill={z < 0 ? IN : '#5B7BB0'} stroke={NBK} strokeWidth={4} /></g>; })}
    </svg>
  );
};

/* ═════════════ 16. Trois calques translucides qui se superposent exactement : le même plan pour les trois normes ═════════════ */
const IOverlay: React.FC<{cy: number; at: number; align: number}> = ({cy, at, align}) => {
  const t = useT();
  const a = prog(t, at + 0.2, align, easeInOut);
  const offs: [number, number, number][] = [[-260, -120, -14], [260, 60, 12], [0, 240, -6]];
  const lock = t > align ? Math.min(1, sp(t, align, 8, 10)) : 0;
  return (
    <>
      {QSE3.map(([l, c], i) => { const [dx, dy, r] = offs[i]; return (
        <div key={l} style={{position: 'absolute', left: 240 + dx * (1 - a), top: cy - 280 + dy * (1 - a), width: 600, height: 560, background: `${c}22`, border: `6px solid ${c}`, borderRadius: 18, transform: `rotate(${r * (1 - a)}deg)`, opacity: pop(t, at + i * 0.15)}}>
          <svg width={588} height={548} style={{position: 'absolute', left: 0, top: 0}}><rect x={60} y={60} width={470} height={430} fill="none" stroke={c} strokeWidth={5} /><line x1={60} y1={260} x2={530} y2={260} stroke={c} strokeWidth={4} /><line x1={300} y1={60} x2={300} y2={490} stroke={c} strokeWidth={4} /><circle cx={300} cy={260} r={70} fill="none" stroke={c} strokeWidth={4} /></svg>
          <div style={{position: 'absolute', left: 14 + i * 150, top: -28, ...nb(c, 4), borderColor: NBK, padding: '2px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff'}}>{l}</div>
        </div>
      ); })}
      {lock > 0 && <div style={{position: 'absolute', left: 540 - 70, top: cy - 70, width: 140, height: 140, borderRadius: 70, background: YY, border: `7px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${lock})`}}><Ico n="Check" size={80} c={NBK} /></div>}
    </>
  );
};

/* ═════════════ 17. Harmonisation : trois colonnes décalées se recalent ligne à ligne ═════════════ */
const IAlign: React.FC<{y: number; at: number; snap: number; rows: [string, number][]}> = ({y, at, snap, rows}) => {
  const t = useT();
  const s = prog(t, snap, snap + 0.9, easeInOut);
  const off = [-90, 70, -40];
  return (
    <Abs x={60} y={y} w={960} h={rows.length * 150 + 120} style={{opacity: pop(t, at)}}>
      {QSE3.map(([l, c], j) => <div key={l} style={{position: 'absolute', left: 300 + j * 220, top: 0, width: 200, textAlign: 'center', ...nb(c, 4), borderColor: NBK, padding: '6px 0', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}>{l}</div>)}
      {rows.map(([l, a], i) => <React.Fragment key={l}>
        <div style={{position: 'absolute', left: 0, top: 100 + i * 150, width: 280, height: 110, display: 'flex', alignItems: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK, opacity: pop(t, a)}}>{l}</div>
        {QSE3.map(([, c], j) => <div key={j} style={{position: 'absolute', left: 300 + j * 220, top: 100 + i * 150 + off[(i + j) % 3] * (1 - s), width: 200, height: 110, borderRadius: 14, background: s > 0.95 ? '#fff' : '#F4F6F9', border: `5px solid ${s > 0.95 ? c : '#C9D2DF'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: s > 0.95 ? `5px 5px 0 ${NBK}` : undefined}}>{[0, 1, 2].map((k) => <div key={k} style={{width: 34, height: 12, borderRadius: 6, margin: 4, background: s > 0.95 ? c : '#C9D2DF'}} />)}</div>)}
      </React.Fragment>)}
      {s > 0.95 && rows.map((_, i) => <div key={`l${i}`} style={{position: 'absolute', left: 290, top: 150 + i * 150, width: 680, height: 6, background: YY, opacity: 0.8, transform: `scaleX(${prog(t, snap + 0.9 + i * 0.1, snap + 1.3 + i * 0.1)})`, transformOrigin: '0 50%'}} />)}
    </Abs>
  );
};

/* ═════════════ 18. Le tableau de la structure commune : les coches tombent ligne par ligne ═════════════ */
const ITable: React.FC<{y: number; at: number; cols: number[]; rows: [string, number][]; same: number}> = ({y, at, cols, rows, same}) => {
  const t = useT();
  const sm = prog(t, same, same + 0.6, easeOut);
  return (
    <Abs x={50} y={y} w={980} h={130 + rows.length * 128} style={{opacity: pop(t, at), ...nb('#fff', 10), borderColor: NBK}}>
      {QSE3.map(([l, c], j) => <div key={l} style={{position: 'absolute', left: 430 + j * 180, top: 24, width: 160, textAlign: 'center', ...nb(c, 4), borderColor: NBK, padding: '8px 0', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: '#fff', transform: `scale(${t > cols[j] ? Math.min(1, sp(t, cols[j], 9, 12)) : 0})`}}>{l}</div>)}
      {rows.map(([l, a], i) => { const on = t > a; return <React.Fragment key={l}>
        <div style={{position: 'absolute', left: 0, top: 110 + i * 128, width: 980, height: 118, background: on ? `rgba(245,196,0,${0.18 * sm + (t < a + 1.2 ? 0.25 * (1 - prog(t, a, a + 1.2)) : 0)})` : 'transparent', borderTop: '3px solid #EEF1F5'}} />
        <div style={{position: 'absolute', left: 30, top: 110 + i * 128, width: 390, height: 118, display: 'flex', alignItems: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK, opacity: on ? 1 : 0.25, lineHeight: 1.05}}>{l}</div>
        {QSE3.map(([, c], j) => { const q = t > a + j * 0.1 ? Math.min(1, sp(t, a + j * 0.1, 9, 11)) : 0; return <div key={j} style={{position: 'absolute', left: 470 + j * 180, top: 130 + i * 128, width: 80, height: 80, borderRadius: 40, background: c, border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q})`}}><Ico n="Check" size={48} c="#fff" /></div>; })}
      </React.Fragment>; })}
    </Abs>
  );
};

/* ═════════════ 19. La colonne vertébrale commune : les vertèbres s'empilent, la clé de voûte s'illumine ═════════════ */
const ISpine: React.FC<{cx: number; base: number; at: number; key0: number; n?: number}> = ({cx, base, at, key0, n = 7}) => {
  const t = useT();
  const kq = t > key0 ? Math.min(1, sp(t, key0, 8, 9)) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <line x1={cx} y1={base} x2={cx} y2={base - n * 105} stroke="#E4DCCB" strokeWidth={30} strokeLinecap="round" />
      {Array.from({length: n}, (_, i) => { const a = at + 0.1 + i * 0.25; const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; const y = base - i * 105 - 50; const top = i === n - 1; const c = top ? (kq > 0 ? YY : '#F2E6D4') : '#F2E6D4'; return <g key={i} transform={`translate(${cx} ${y}) scale(${q})`}><path d="M -150 -20 Q -150 -44 -110 -44 L 110 -44 Q 150 -44 150 -20 L 150 20 Q 150 44 110 44 L -110 44 Q -150 44 -150 20 Z" fill={c} stroke={NBK} strokeWidth={6} style={{filter: top && kq > 0 ? `drop-shadow(0 0 ${20 * kq}px ${YY})` : undefined}} /><rect x={-170} y={-10} width={40} height={20} rx={8} fill={QSE3[i % 3][1]} stroke={NBK} strokeWidth={4} /><rect x={130} y={-10} width={40} height={20} rx={8} fill={QSE3[(i + 1) % 3][1]} stroke={NBK} strokeWidth={4} /></g>; })}
    </svg>
  );
};

/* ═════════════ 20. Le prisme des bénéfices : un prisme 3D à quatre faces tourne vers chaque avantage ═════════════ */
const IPrism: React.FC<{cy: number; at: number; faces: [string, string, string, number, [string, number][]][]}> = ({cy, at, faces}) => {
  const t = useT();
  const n = faces.length;
  const cur = faces.reduce((acc, f, i) => (t >= f[3] ? i : acc), -1);
  const prev = cur <= 0 ? 0 : cur - 1;
  const rot = cur < 0 ? 0 : lerp(prev * 90, cur * 90, prog(t, faces[cur][3], faces[cur][3] + 0.8, easeInOut));
  const Wd = 900, Hd = 760, dz = Wd / 2;
  return (
    <Abs x={90} y={cy - Hd / 2} w={Wd} h={Hd} style={{perspective: 3200, opacity: pop(t, at)}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(${-dz}px) rotateY(${-rot}deg)`}}>
        {faces.map(([title, ic, c, , subs], i) => (
          <div key={title} style={{position: 'absolute', inset: 0, transform: `rotateY(${i * (360 / n)}deg) translateZ(${dz}px)`, backfaceVisibility: 'hidden', background: '#fff', border: `9px solid ${NBK}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 50, gap: 24}}>
            <div style={{width: 170, height: 170, borderRadius: 85, background: c, border: `7px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={96} c="#fff" /></div>
            <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 52, color: c, textAlign: 'center', lineHeight: 1.05, padding: '0 30px'}}>{title}</div>
            {subs.map(([l, a]) => <div key={l} style={{transform: `scale(${t > a ? Math.min(1, sp(t, a, 9, 12)) : 0})`, ...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${c}`, padding: '8px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK}}>{l}</div>)}
          </div>
        ))}
      </div>
    </Abs>
  );
};

/* ═════════════ 21. Le tremplin : la bille QSE rebondit et atterrit sur la plateforme RSE ═════════════ */
const ITrampoline: React.FC<{cy: number; at: number; jump: number; land: number; target: string}> = ({cy, at, jump, land, target}) => {
  const t = useT();
  const press = t < jump ? prog(t, at + 0.4, jump, easeIn) : Math.max(0, 1 - (t - jump) * 6);
  const fl = prog(t, jump, land, lin);
  const bx = t < jump ? 260 : lerp(260, 800, fl);
  const by = t < jump ? cy + 160 + press * 40 : lerp(cy + 160, cy - 300, fl) - Math.sin(fl * Math.PI) * 300;
  const lq = t > land ? Math.min(1, sp(t, land, 8, 9)) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <line x1={150} y1={cy + 330} x2={180} y2={cy + 210} stroke={NBK} strokeWidth={10} /><line x1={370} y1={cy + 330} x2={340} y2={cy + 210} stroke={NBK} strokeWidth={10} />
        <path d={`M 150 ${cy + 210} Q 260 ${cy + 210 + press * 90} 370 ${cy + 210}`} fill="none" stroke={IO} strokeWidth={14} strokeLinecap="round" />
        <rect x={790} y={cy - 140} width={40} height={470} fill="#8A96A8" stroke={NBK} strokeWidth={6} /><rect x={650} y={cy - 240} width={320} height={100} rx={14} fill={IE} stroke={NBK} strokeWidth={6} />
        {t > jump && fl < 1 && Array.from({length: 8}, (_, i) => { const u = Math.max(0, fl - i * 0.04); const x = lerp(260, 800, u), y = lerp(cy + 160, cy - 300, u) - Math.sin(u * Math.PI) * 300; return <circle key={i} cx={x} cy={y} r={30 - i * 3} fill={YY} opacity={0.5 - i * 0.06} />; })}
        <circle cx={bx} cy={t > land ? cy - 300 : by} r={44} fill={IQ} stroke={NBK} strokeWidth={6} />
        <text x={bx} y={(t > land ? cy - 300 : by) + 14} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={30} fill="#fff">QSE</text>
        {lq > 0 && Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; const r0 = 60 + 140 * prog(t, land, land + 0.5, easeOut); return <line key={i} x1={800 + Math.cos(a) * r0 * 0.6} y1={cy - 300 + Math.sin(a) * r0 * 0.6} x2={800 + Math.cos(a) * r0} y2={cy - 300 + Math.sin(a) * r0} stroke={YY} strokeWidth={8} strokeLinecap="round" opacity={1 - prog(t, land + 0.3, land + 0.8)} />; })}
      </svg>
      <div style={{position: 'absolute', left: 650, top: cy - 236, width: 320, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 64, color: '#fff', transform: `scale(${0.8 + 0.2 * lq})`, opacity: pop(t, at + 0.3)}}>{target}</div>
    </>
  );
};

/* ═════════════ 22. Le porte-voix : le message part en ondes vers clients, partenaires et équipes ═════════════ */
const IBroadcast: React.FC<{cy: number; at: number; targets: [string, string, number][]}> = ({cy, at, targets}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const pos: [number, number][] = [[820, cy - 300], [880, cy], [820, cy + 300]];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <g transform={`translate(200 ${cy}) rotate(${Math.sin(k * 8) * 2})`}><polygon points="0,-60 170,-150 170,150 0,60" fill={IO} stroke={NBK} strokeWidth={7} strokeLinejoin="round" /><rect x={-70} y={-60} width={80} height={120} rx={12} fill={IN} stroke={NBK} strokeWidth={7} /><rect x={-40} y={60} width={30} height={90} rx={8} fill={IN} stroke={NBK} strokeWidth={6} /></g>
        {Array.from({length: 5}, (_, i) => { const u = ((k * 0.9 + i / 5) % 1); return <path key={i} d={`M ${400 + u * 300} ${cy - 120 - u * 160} Q ${470 + u * 360} ${cy} ${400 + u * 300} ${cy + 120 + u * 160}`} fill="none" stroke={IO} strokeWidth={10 - u * 6} strokeLinecap="round" opacity={1 - u} />; })}
      </svg>
      {targets.map(([l, ic, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{position: 'absolute', left: pos[i][0] - 120, top: pos[i][1] - 80, width: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${q})`}}><div style={{width: 110, height: 110, borderRadius: 55, background: [IQ, IE, IS][i], border: `6px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${20 + 10 * Math.sin(t * 6 + i)}px ${YY}`}}><Ico n={ic} size={60} c="#fff" /></div><div style={{...nb('#fff', 4), borderColor: NBK, padding: '4px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 23. Le podium : la première marche s'élève, trophée et rayons ═════════════ */
const IPodium: React.FC<{cy: number; at: number; rise: number}> = ({cy, at, rise}) => {
  const t = useT();
  const r = prog(t, rise, rise + 0.9, easeOut);
  const tq = t > rise + 0.6 ? Math.min(1, sp(t, rise + 0.6, 8, 9)) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {tq > 0 && Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.6; return <polygon key={i} points={`540,${cy - 260} ${540 + Math.cos(a - 0.08) * 600},${cy - 260 + Math.sin(a - 0.08) * 600} ${540 + Math.cos(a + 0.08) * 600},${cy - 260 + Math.sin(a + 0.08) * 600}`} fill={YY} opacity={0.18 * tq} />; })}
      <rect x={140} y={cy + 140} width={260} height={200} fill="#C9D2DF" stroke={NBK} strokeWidth={7} /><text x={270} y={cy + 270} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={70} fill={NBK} opacity={0.35}>·</text>
      <rect x={680} y={cy + 200} width={260} height={140} fill="#D7A86E" stroke={NBK} strokeWidth={7} />
      <rect x={410} y={cy + 340 - 340 * r} width={260} height={340 * r} fill={YY} stroke={NBK} strokeWidth={7} />
      {tq > 0 && <g transform={`translate(540 ${cy - 120 + (1 - r) * 340}) scale(${tq})`}><path d="M -70 -120 H 70 V -60 Q 70 10 0 30 Q -70 10 -70 -60 Z" fill={YY} stroke={NBK} strokeWidth={7} /><path d="M -70 -100 Q -130 -100 -110 -50 Q -95 -20 -60 -30" fill="none" stroke={NBK} strokeWidth={7} /><path d="M 70 -100 Q 130 -100 110 -50 Q 95 -20 60 -30" fill="none" stroke={NBK} strokeWidth={7} /><rect x={-14} y={30} width={28} height={50} fill={YY} stroke={NBK} strokeWidth={6} /><rect x={-60} y={80} width={120} height={36} rx={8} fill={IN} stroke={NBK} strokeWidth={6} /></g>}
    </svg>
  );
};

/* ═════════════ 24. La question ouverte : le point du « ? » devient une porte qui s'ouvre sur la lumière ═════════════ */
const IOpenQ: React.FC<{cy: number; at: number; open: number}> = ({cy, at, open}) => {
  const t = useT();
  const o = prog(t, open, open + 0.7, easeInOut);
  const q = Math.min(1, sp(t, at, 8, 10));
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: cy - 420, width: 1080, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 560, lineHeight: 1, color: IQ, WebkitTextStroke: `10px ${NBK}`, transform: `scale(${q})`, clipPath: 'inset(0 0 26% 0)'}}>?</div>
      <div style={{position: 'absolute', left: 540 - 90, top: cy + 30, width: 180, height: 260, background: `radial-gradient(circle, #FFFDE8, ${YY})`, border: `7px solid ${NBK}`, borderRadius: 10, boxShadow: `0 0 ${80 * o}px ${YY}`, transform: `scale(${q})`, perspective: 600}}>
        <div style={{position: 'absolute', inset: 0, background: IN, borderRadius: 4, transformOrigin: '0% 50%', transform: `rotateY(${-o * 100}deg)`}}><div style={{position: 'absolute', right: 20, top: 124, width: 20, height: 20, borderRadius: 10, background: YY}} /></div>
      </div>
    </>
  );
};

/* ═════════════ Palette TMS ═════════════ */
const QR = '#E2483B', QN = '#14284B', QB = '#1F5FBF', QG = '#1E9E5A', QO = '#F08A24', QY = '#F5C400';

/* ═════════════ Géométrie d'une silhouette humaine (articulations nommées) ═════════════ */
type QJ = 'tete' | 'nuque' | 'epauleG' | 'epauleD' | 'coudeG' | 'coudeD' | 'poignetG' | 'poignetD' | 'dos' | 'hancheG' | 'hancheD' | 'genouG' | 'genouD' | 'piedG' | 'piedD';
const qBody = (cx: number, cy: number, s: number): Record<QJ, [number, number]> => {
  const p = (x: number, y: number): [number, number] => [cx + x * s, cy + y * s];
  return {tete: p(0, -330), nuque: p(0, -250), epauleG: p(-120, -215), epauleD: p(120, -215), coudeG: p(-165, -60), coudeD: p(165, -60), poignetG: p(-185, 80), poignetD: p(185, 80), dos: p(0, 30), hancheG: p(-70, 100), hancheD: p(70, 100), genouG: p(-80, 290), genouD: p(80, 290), piedG: p(-90, 470), piedD: p(90, 470)};
};
const QSilhouette: React.FC<{cx: number; cy: number; s: number; fill: string; stroke?: string; sw?: number}> = ({cx, cy, s, fill, stroke = NBK, sw = 6}) => {
  const J = qBody(cx, cy, s);
  const limb = (a: QJ, b: QJ, c: QJ, w: number) => <polyline points={[J[a], J[b], J[c]].map((q) => q.join(',')).join(' ')} fill="none" stroke={fill} strokeWidth={w * s} strokeLinecap="round" strokeLinejoin="round" />;
  const limbO = (a: QJ, b: QJ, c: QJ, w: number) => <polyline points={[J[a], J[b], J[c]].map((q) => q.join(',')).join(' ')} fill="none" stroke={stroke} strokeWidth={w * s + sw * 2} strokeLinecap="round" strokeLinejoin="round" />;
  const torso = `M ${J.epauleG[0]} ${J.epauleG[1] - 20 * s} Q ${cx} ${J.epauleG[1] - 45 * s} ${J.epauleD[0]} ${J.epauleD[1] - 20 * s} L ${J.hancheD[0] + 20 * s} ${J.hancheD[1] + 20 * s} L ${J.hancheG[0] - 20 * s} ${J.hancheG[1] + 20 * s} Z`;
  return (
    <g>
      {limbO('epauleG', 'coudeG', 'poignetG', 64)}{limbO('epauleD', 'coudeD', 'poignetD', 64)}{limbO('hancheG', 'genouG', 'piedG', 84)}{limbO('hancheD', 'genouD', 'piedD', 84)}
      <path d={torso} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      <rect x={J.nuque[0] - 30 * s} y={J.nuque[1] - 30 * s} width={60 * s} height={60 * s} fill={fill} />
      <circle cx={J.tete[0]} cy={J.tete[1]} r={64 * s} fill={fill} stroke={stroke} strokeWidth={sw} />
      {limb('epauleG', 'coudeG', 'poignetG', 64)}{limb('epauleD', 'coudeD', 'poignetD', 64)}{limb('hancheG', 'genouG', 'piedG', 84)}{limb('hancheD', 'genouD', 'piedD', 84)}
    </g>
  );
};

/* ═════════════ 1. Radiographie : la barre de scan révèle le squelette, les zones douloureuses s'allument ═════════════ */
const QXray: React.FC<{cx: number; cy: number; s?: number; at: number; scan: number; spots: [string, QJ, number, ('L' | 'R')?][]; side?: 'both' | 'none'}> = ({cx, cy, s = 0.85, at, scan, spots, side = 'both'}) => {
  const t = useT();
  const J = qBody(cx, cy, s);
  const sc = prog(t, scan, scan + 1.6, easeInOut);
  const top = cy - 420 * s, bot = cy + 520 * s;
  const sy = lerp(top, bot, sc);
  const bone = '#CFEFFF';
  const id = `qx${Math.round(cx)}${Math.round(cy)}`;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <defs><clipPath id={id}><rect x={0} y={0} width={1080} height={sc >= 1 ? 1920 : sy} /></clipPath></defs>
        <QSilhouette cx={cx} cy={cy} s={s} fill="#C9D2DF" />
        <g clipPath={`url(#${id})`}>
          <QSilhouette cx={cx} cy={cy} s={s} fill="#0F2A44" stroke="#5BC8F0" sw={4} />
          <circle cx={J.tete[0]} cy={J.tete[1] + 4 * s} r={44 * s} fill="none" stroke={bone} strokeWidth={7 * s} />
          {Array.from({length: 12}, (_, i) => { const y = J.nuque[1] + i * ((J.dos[1] + 60 * s - J.nuque[1]) / 11); return <rect key={i} x={cx - 13 * s} y={y - 8 * s} width={26 * s} height={14 * s} rx={4 * s} fill={bone} />; })}
          {Array.from({length: 5}, (_, i) => <path key={`r${i}`} d={`M ${cx} ${J.epauleG[1] + (25 + i * 30) * s} q ${-95 * s} ${-6 * s} ${-100 * s} ${30 * s} M ${cx} ${J.epauleG[1] + (25 + i * 30) * s} q ${95 * s} ${-6 * s} ${100 * s} ${30 * s}`} fill="none" stroke={bone} strokeWidth={5 * s} opacity={0.8} />)}
          {(['G', 'D'] as const).map((sd) => <g key={sd} stroke={bone} strokeWidth={9 * s} strokeLinecap="round" fill="none"><polyline points={[J[`epaule${sd}` as QJ], J[`coude${sd}` as QJ], J[`poignet${sd}` as QJ]].map((q) => q.join(',')).join(' ')} /><polyline points={[J[`hanche${sd}` as QJ], J[`genou${sd}` as QJ], J[`pied${sd}` as QJ]].map((q) => q.join(',')).join(' ')} /></g>)}
          <path d={`M ${J.hancheG[0] - 10 * s} ${J.hancheG[1]} Q ${cx} ${J.hancheG[1] + 60 * s} ${J.hancheD[0] + 10 * s} ${J.hancheD[1]}`} fill="none" stroke={bone} strokeWidth={9 * s} />
        </g>
        {sc > 0 && sc < 1 && <rect x={cx - 330} y={sy - 4} width={660} height={8} fill="#3CFFB0" style={{filter: 'drop-shadow(0 0 12px #3CFFB0)'}} />}
        {spots.map(([, j, a], i) => { if (t < a) return null; const [x, y] = J[j]; const k = t - a; const r0 = 30 + 10 * Math.sin(k * 6); return <g key={i}><circle cx={x} cy={y} r={r0 + 26} fill={QR} opacity={0.18} /><circle cx={x} cy={y} r={r0} fill={QR} opacity={0.55} style={{filter: `drop-shadow(0 0 16px ${QR})`}} /><circle cx={x} cy={y} r={12} fill="#fff" />{k < 0.8 && <circle cx={x} cy={y} r={30 + k * 120} fill="none" stroke={QR} strokeWidth={6} opacity={1 - k / 0.8} />}</g>; })}
      </svg>
      {side === 'both' && spots.map(([l, j, a, sd], i) => { if (t < a) return null; const [x, y] = J[j]; const right = sd ? sd === 'R' : x >= cx; const lx = right ? 1050 : 30; const q = Math.min(1, sp(t, a, 9, 12)); return <React.Fragment key={`l${i}`}><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><line x1={x} y1={y} x2={right ? 820 : 260} y2={y} stroke={QR} strokeWidth={4} strokeDasharray="8 6" opacity={q} /></svg><div style={{position: 'absolute', left: right ? 820 : lx, top: y - 30, width: 230, display: 'flex', justifyContent: right ? 'flex-start' : 'flex-end', transform: `scale(${q})`, transformOrigin: right ? '0 50%' : '100% 50%'}}><div style={{...nb('#fff', 5), borderColor: NBK, boxShadow: `5px 5px 0 ${QR}`, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK, whiteSpace: 'nowrap'}}>{l}</div></div></React.Fragment>; })}
    </>
  );
};

/* ═════════════ 2. La foule silencieuse : des milliers de points, certains s'allument en rouge sans un bruit ═════════════ */
const QCrowd: React.FC<{cy: number; at: number; light: number}> = ({cy, at, light}) => {
  const t = useT();
  const cols = 34, rows = 26;
  const l = prog(t, light, light + 2.4, easeOut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      {Array.from({length: cols * rows}, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const x = 70 + c * 28.5 + (r % 2) * 14, y = cy - 360 + r * 28; const red = random(`qc${i}`) < 0.32 * l; const tw = red ? 0.6 + 0.4 * Math.sin(t * 5 + i) : 1; const q = prog(t, at + (c + r) * 0.012, at + (c + r) * 0.012 + 0.3); return <circle key={i} cx={x} cy={y} r={red ? 9 : 7} fill={red ? QR : '#9AA4B2'} opacity={q * tw} />; })}
      <g transform={`translate(540 ${cy + 420})`} opacity={pop(t, light)}><rect x={-60} y={-40} width={50} height={80} rx={10} fill={QN} /><polygon points="-10,-40 40,-80 40,80 -10,40" fill={QN} /><line x1={60} y1={-50} x2={130} y2={50} stroke={QR} strokeWidth={14} strokeLinecap="round" /><line x1={130} y1={-50} x2={60} y2={50} stroke={QR} strokeWidth={14} strokeLinecap="round" /></g>
    </svg>
  );
};

/* ═════════════ 3. Le poste de bureau : les heures défilent, le poignet rougit ═════════════ */
const QDesk: React.FC<{cy: number; at: number; pain: number; back?: number}> = ({cy, at, pain, back = 1e9}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const p = prog(t, pain, pain + 3, easeIn);
  const b = prog(t, back, back + 1.2, easeOut);
  const type = Math.sin(k * 22) * 6;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={120} y={cy + 120} width={840} height={30} rx={8} fill="#B9845A" stroke={NBK} strokeWidth={6} />
      <rect x={520} y={cy - 220} width={380} height={250} rx={16} fill="#2B3240" stroke={NBK} strokeWidth={7} /><rect x={540} y={cy - 200} width={340} height={200} rx={8} fill="#9FD3FF" />{[0, 1, 2, 3].map((i) => <rect key={i} x={565} y={cy - 180 + i * 42} width={[260, 200, 280, 160][i]} height={18} rx={6} fill="#fff" opacity={0.85} />)}<rect x={690} y={cy + 30} width={40} height={90} fill="#2B3240" stroke={NBK} strokeWidth={5} />
      <rect x={480} y={cy + 92} width={300} height={28} rx={6} fill="#C9D2DF" stroke={NBK} strokeWidth={5} />
      <g transform={`translate(330 ${cy - 40})`}>
        <circle cy={-170} r={58} fill="#8D5524" stroke={NBK} strokeWidth={6} />
        <path d={`M -90 160 Q -100 -60 0 -90 Q 90 -60 ${90 + b * 0} 160 Z`} fill={QB} stroke={NBK} strokeWidth={6} transform={`rotate(${(1 - b) * 0 + b * 0})`} />
        <path d={`M 60 -40 L 190 ${110 + type} L 300 ${132 + type}`} fill="none" stroke={NBK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d={`M 60 -40 L 190 ${110 + type} L 300 ${132 + type}`} fill="none" stroke={QB} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        {p > 0 && <circle cx={290} cy={130 + type} r={26 + 18 * p} fill={QR} opacity={0.35 + 0.4 * p} style={{filter: `drop-shadow(0 0 ${12 + 20 * p}px ${QR})`}} />}
        {b > 0 && <circle cx={-10} cy={90} r={30 + 30 * b} fill={QR} opacity={0.4 + 0.3 * b} style={{filter: `drop-shadow(0 0 20px ${QR})`}} />}
      </g>
      <g transform={`translate(880 ${cy - 400})`}><circle r={80} fill="#fff" stroke={NBK} strokeWidth={7} /><line x1={0} y1={0} x2={0} y2={-58} stroke={NBK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${k * 360})`} /><line x1={0} y1={0} x2={38} y2={0} stroke={QR} strokeWidth={7} strokeLinecap="round" transform={`rotate(${k * 30})`} /><circle r={8} fill={NBK} /></g>
    </svg>
  );
};

/* ═════════════ 4. Le signe avant-coureur : le panneau clignote, des ondes d'alerte s'échappent ═════════════ */
const QSign: React.FC<{cx: number; cy: number; at: number; flash: number}> = ({cx, cy, at, flash}) => {
  const t = useT();
  const on = t > flash && Math.floor((t - flash) * 3) % 2 === 0;
  const k = Math.max(0, t - flash);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={cx - 14} y={cy + 40} width={28} height={420} fill="#8A96A8" stroke={NBK} strokeWidth={6} />
      {t > flash && [0, 1, 2].map((i) => { const u = (k * 0.8 + i / 3) % 1; return <circle key={i} cx={cx} cy={cy - 60} r={200 + u * 260} fill="none" stroke={QY} strokeWidth={10 - u * 8} opacity={1 - u} />; })}
      <polygon points={`${cx},${cy - 300} ${cx + 230},${cy + 90} ${cx - 230},${cy + 90}`} fill={on ? QY : '#FFE27A'} stroke={NBK} strokeWidth={12} strokeLinejoin="round" style={{filter: on ? `drop-shadow(0 0 40px ${QY})` : undefined}} />
      <polygon points={`${cx},${cy - 230} ${cx + 175},${cy + 55} ${cx - 175},${cy + 55}`} fill="none" stroke={QR} strokeWidth={14} strokeLinejoin="round" />
      <rect x={cx - 14} y={cy - 150} width={28} height={130} rx={10} fill={NBK} /><circle cx={cx} cy={cy + 10} r={16} fill={NBK} />
    </svg>
  );
};

/* ═════════════ 5. Les quatre tissus : muscle qui se contracte, tendon qui se tend, influx nerveux, articulation qui pivote ═════════════ */
const QTissues: React.FC<{y: number; at: number; items: [string, number][]}> = ({y, at, items}) => {
  const t = useT();
  const art = (i: number, a: number) => {
    const k = Math.max(0, t - a);
    if (i === 0) { const f = 1 + 0.18 * Math.sin(k * 5); return <g><ellipse cx={150} cy={110} rx={95 * (2 - f) / 1.0 * 0.6} ry={46 * f} fill={QR} stroke={NBK} strokeWidth={5} />{[0, 1, 2, 3].map((j) => <line key={j} x1={70 + j * 10} y1={100 + j * 6} x2={230 - j * 10} y2={100 + j * 6} stroke="#fff" strokeWidth={3} opacity={0.6} />)}</g>; }
    if (i === 1) { const s0 = 1 + 0.15 * Math.sin(k * 4); return <g><rect x={150 - 110 * s0} y={98} width={220 * s0} height={24} rx={12} fill="#F4EBDD" stroke={NBK} strokeWidth={5} /><circle cx={150 - 110 * s0} cy={110} r={22} fill={QR} stroke={NBK} strokeWidth={5} /><circle cx={150 + 110 * s0} cy={110} r={22} fill="#E9E1D2" stroke={NBK} strokeWidth={5} /></g>; }
    if (i === 2) { const u = (k * 0.9) % 1; return <g><path d="M 30 110 C 80 60, 120 160, 170 110 S 250 60, 270 110" fill="none" stroke={QY} strokeWidth={10} strokeLinecap="round" /><circle cx={30 + u * 240} cy={110 + Math.sin(u * Math.PI * 3) * -24} r={14} fill="#fff" stroke={QO} strokeWidth={5} style={{filter: `drop-shadow(0 0 10px ${QY})`}} /></g>; }
    const r = Math.sin(k * 2.5) * 35; return <g><rect x={60} y={98} width={90} height={26} rx={12} fill="#E9E1D2" stroke={NBK} strokeWidth={5} /><g transform={`rotate(${r} 150 110)`}><rect x={150} y={98} width={100} height={26} rx={12} fill="#E9E1D2" stroke={NBK} strokeWidth={5} /></g><circle cx={150} cy={110} r={26} fill={QB} stroke={NBK} strokeWidth={5} /></g>;
  };
  return (
    <Abs x={70} y={y} w={940} h={700} style={{display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'center', opacity: pop(t, at)}}>
      {items.map(([l, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 12)) : 0; return <div key={l} style={{width: 440, height: 320, ...nb('#fff', 8), borderColor: NBK, transform: `scale(${q})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}><svg width={300} height={220}>{art(i, a)}</svg><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: [QR, QO, '#B98A00', QB][i]}}>{l}</div></div>; })}
    </Abs>
  );
};

/* ═════════════ 6. L'engrenage qui s'use : à chaque tour, les dents rétrécissent… jusqu'à la cassure ═════════════ */
const QGear: React.FC<{cx: number; cy: number; at: number; wear: number; brk: number}> = ({cx, cy, at, wear, brk}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const w = prog(t, at + 0.5, wear, easeIn);
  const b = t > brk;
  const n = 14, R = 230;
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; const tooth = i % 2 === 0; const broken = b && i === 6; const rr = tooth && !broken ? R + 60 * (1 - w * 0.7) : R; const a2 = a + Math.PI / (n * 2); pts.push(`${Math.cos(a) * rr},${Math.sin(a) * rr}`, `${Math.cos(a2) * rr},${Math.sin(a2) * rr}`); }
  const shake = b ? Math.sin(k * 50) * 4 * Math.exp(-(t - brk) * 3) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <g transform={`translate(${cx + shake} ${cy}) rotate(${k * 70})`}><path d={`M ${pts.join(' L ')} Z`} fill={w > 0.6 ? '#9AA4B2' : QB} stroke={NBK} strokeWidth={9} strokeLinejoin="round" /><circle r={90} fill="#fff" stroke={NBK} strokeWidth={9} /><circle r={30} fill={NBK} /></g>
      {Array.from({length: 16}, (_, i) => { const u = ((k * 0.8 + i / 16) % 1); const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={cx + Math.cos(a) * (R + 70 + u * 120)} cy={cy + Math.sin(a) * (R + 70 + u * 120) + u * 80} r={5} fill="#B9A98F" opacity={w * (1 - u)} />; })}
      {b && <g transform={`translate(${cx + 280 + (t - brk) * 200} ${cy - 200 + (t - brk) ** 2 * 600}) rotate(${(t - brk) * 400})`}><rect x={-30} y={-30} width={60} height={60} fill="#9AA4B2" stroke={NBK} strokeWidth={6} /></g>}
      {b && t - brk < 0.6 && Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={`s${i}`} x1={cx + 250} y1={cy - 120} x2={cx + 250 + Math.cos(a) * 80 * (t - brk) / 0.6 * 1.5} y2={cy - 120 + Math.sin(a) * 80 * (t - brk) / 0.6 * 1.5} stroke={QY} strokeWidth={6} strokeLinecap="round" />; })}
    </svg>
  );
};

/* ═════════════ 7. L'équation qui s'assemble (terme à terme, flèche de cause) ═════════════ */
const QEquation: React.FC<{y: number; terms: [string, string, number][]; cause?: [string, number]}> = ({y, terms, cause}) => {
  const t = useT();
  return (
    <>
      <Abs x={30} y={y} w={1020} h={180} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        {terms.map(([l, c, a], i) => { const q = t > a ? Math.min(1, sp(t, a, 9, 11)) : 0; const op = l === '=' || l === '+' || l === '/'; return <div key={i} style={{transform: `translateY(${(1 - q) * -80}px) scale(${q})`, opacity: q > 0 ? 1 : 0, ...(op ? {fontFamily: sansFont, fontWeight: 900, fontSize: 96, color: NBK} : {...nb(c, 7), borderColor: NBK, padding: '16px 22px', fontFamily: sansFont, fontWeight: 900, fontSize: 52, color: '#fff'})}}>{l}</div>; })}
      </Abs>
      {cause && t > cause[1] && <>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><path d={`M 540 ${y + 470} L 540 ${y + 200}`} stroke={NBK} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${prog(t, cause[1], cause[1] + 0.5)} 1`} /><polygon points={`510,${y + 230} 540,${y + 190} 570,${y + 230}`} fill={NBK} opacity={prog(t, cause[1] + 0.4, cause[1] + 0.5)} /></svg>
        <Abs x={0} y={y + 480} w={1080} style={{display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${Math.min(1, sp(t, cause[1] + 0.3, 9, 12))})`, ...nb(QN, 7), borderColor: NBK, padding: '14px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: '#fff', display: 'flex', alignItems: 'center', gap: 14}}><Ico n="Factory" size={48} c="#fff" />{cause[0]}</div></Abs>
      </>}
    </>
  );
};

/* ═════════════ 8. Le tapissage : les coupables alignés devant la toise, la lampe s'arrête sur chacun ═════════════ */
const QLineup: React.FC<{y: number; at: number; items: [string, string, number][]}> = ({y, at, items}) => {
  const t = useT();
  const n = items.length;
  const cur = items.reduce((acc, it, i) => (t >= it[2] ? i : acc), -1);
  const W = 960 / n;
  const spot = cur < 0 ? -1 : lerp(cur === 0 ? -1 : cur - 1, cur, prog(t, items[cur][2], items[cur][2] + 0.4, easeInOut));
  return (
    <Abs x={60} y={y} w={960} h={820} style={{opacity: pop(t, at), background: '#2B3240', border: `8px solid ${NBK}`, borderRadius: 20, overflow: 'hidden'}}>
      {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, top: 80 + i * 70, width: 960, height: 3, background: 'rgba(255,255,255,0.18)'}} />)}
      {spot >= 0 && <div style={{position: 'absolute', left: spot * W + W / 2 - 160, top: -40, width: 320, height: 860, background: 'radial-gradient(ellipse 50% 60% at 50% 55%, rgba(255,240,180,0.55), rgba(255,240,180,0) 70%)'}} />}
      {items.map(([l, ic, a], i) => { const lit = i === cur; const shown = t > a - 0.1 || t > items[0][2]; return (
        <div key={l} style={{position: 'absolute', left: i * W, top: 120, width: W, height: 680, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: shown ? (lit ? 1 : 0.55) : 0.3}}>
          <svg width={W} height={420}><g transform={`translate(${W / 2} 0)`}><circle cy={90} r={58} fill={lit ? '#5B6472' : '#3A4250'} stroke={NBK} strokeWidth={5} /><path d="M -90 420 Q -95 170 0 160 Q 95 170 90 420 Z" fill={lit ? '#5B6472' : '#3A4250'} stroke={NBK} strokeWidth={5} /></g></svg>
          <div style={{marginTop: -230, width: 110, height: 110, borderRadius: 55, background: lit ? QR : '#4A5363', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: lit ? `0 0 30px ${QR}` : undefined}}><Ico n={ic} size={60} c="#fff" /></div>
          <div style={{marginTop: 50, width: W - 16, minHeight: 120, background: '#111', border: `4px solid ${lit ? QY : '#5B6472'}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: lit ? QY : '#B9C2CE', lineHeight: 1.15, padding: 6, boxSizing: 'border-box'}}>{l}</div>
        </div>
      ); })}
    </Abs>
  );
};

/* ═════════════ 9. Prendre du recul : la caméra recule, une silhouette devient une foule entière ═════════════ */
const QPullback: React.FC<{cy: number; at: number; pull: number}> = ({cy, at, pull}) => {
  const t = useT();
  const z = lerp(4.2, 1, prog(t, pull, pull + 2.0, easeInOut));
  const cols = 9, rows = 7;
  return (
    <Abs x={0} y={cy - 420} w={1080} h={840} style={{overflow: 'hidden', opacity: pop(t, at)}}>
      <svg width={1080} height={840} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${z})`, transformOrigin: `${540}px ${420}px`}}>
        {Array.from({length: cols * rows}, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const x = 60 + c * 120, y = 50 + r * 120; const center = c === 4 && r === 3; const red = center || random(`pb${i}`) < 0.3; return <g key={i} transform={`translate(${x} ${y})`}><circle cy={-18} r={16} fill={red ? QR : '#9AA4B2'} stroke={NBK} strokeWidth={3} /><path d="M -26 40 Q -26 2 0 2 Q 26 2 26 40 Z" fill={red ? QR : '#9AA4B2'} stroke={NBK} strokeWidth={3} />{red && <circle cx={14} cy={18} r={8} fill={QY} opacity={0.6 + 0.4 * Math.sin(t * 6 + i)} />}</g>; })}
      </svg>
    </Abs>
  );
};

/* ═════════════ 10. Le monolithe : un « 1 » extrudé en 3D s'élève sous les projecteurs ═════════════ */
const QMonolith: React.FC<{cy: number; at: number; rise: number; label?: string; labelAt?: number}> = ({cy, at, rise, label, labelAt = 1e9}) => {
  const t = useT();
  const r = prog(t, rise, rise + 1.2, easeOut);
  const lq = t > labelAt ? Math.min(1, sp(t, labelAt, 8, 10)) : 0;
  const depth = 22;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        {[-1, 1].map((sd) => <polygon key={sd} points={`${540 + sd * 420},${cy - 620} ${540 + sd * 120},${cy + 330} ${540 + sd * 300},${cy + 330}`} fill="#FFF3C4" opacity={0.35 * r} />)}
        <ellipse cx={540} cy={cy + 340} rx={300} ry={40} fill="rgba(0,0,0,0.15)" />
      </svg>
      <div style={{position: 'absolute', left: 0, top: cy - 420 + (1 - r) * 300, width: 1080, height: 760, display: 'flex', justifyContent: 'center', overflow: 'hidden', opacity: r}}>
        <div style={{position: 'relative', fontFamily: sansFont, fontWeight: 900, fontSize: 720, lineHeight: 1}}>
          {Array.from({length: depth}, (_, i) => <div key={i} style={{position: 'absolute', left: depth - i, top: depth - i, color: i === 0 ? NBK : `hsl(220, 45%, ${18 + i}%)`}}>1</div>)}
          <div style={{position: 'relative', color: QY, WebkitTextStroke: `10px ${NBK}`}}>1</div>
        </div>
      </div>
      {label && lq > 0 && <div style={{position: 'absolute', left: 0, top: cy + 360, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${lq})`}}><div style={{...nb(QR, 8), borderColor: NBK, padding: '10px 28px', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: '#fff'}}>{label}</div></div>}
    </>
  );
};

/* ═════════════ 11. Les secteurs : trois en tête de liste… puis tous s'allument, bureau compris ═════════════ */
const QSectors: React.FC<{y: number; at: number; top: [string, string, number][]; rest: [string, string][]; all: number}> = ({y, at, top, rest, all}) => {
  const t = useT();
  const a = prog(t, all, all + 1.0, easeOut);
  const tiles = [...top.map(([l, ic, tt]) => ({l, ic, tt, top: true})), ...rest.map(([l, ic], i) => ({l, ic, tt: all + 0.1 + i * 0.12, top: false}))];
  return (
    <Abs x={60} y={y} w={960} h={760} style={{display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', opacity: pop(t, at)}}>
      {tiles.map(({l, ic, tt, top: tp}) => { const on = t > tt; const q = tp ? (on ? Math.min(1, sp(t, tt, 9, 12)) : 0.001) : Math.max(0.6, a > 0 ? 1 : 0.6); const red = on; return <div key={l} style={{width: 290, height: 220, ...nb(red ? (tp ? QR : '#F7B9B2') : '#fff', 7), borderColor: NBK, transform: `scale(${q})`, opacity: tp ? 1 : 0.5 + 0.5 * a, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}><Ico n={ic} size={80} c={red ? (tp ? '#fff' : QR) : DIM} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: red && tp ? '#fff' : INK}}>{l}</div></div>; })}
    </Abs>
  );
};

/* ═════════════ 12. Le trousseau de la prévention : quatre clés qui se détachent une à une ═════════════ */
const QKeys: React.FC<{cy: number; at: number; keys: [string, string, number][]}> = ({cy, at, keys}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const swing = Math.sin(k * 2) * 8;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <circle cx={540} cy={cy - 330} r={70} fill="none" stroke="#8A96A8" strokeWidth={16} />
        {keys.map(([, , a], i) => { const ang = -60 + i * 40 + swing; const out = prog(t, a, a + 0.7, easeOut); const c = [QB, QO, QG, QN][i]; return <g key={i} transform={`translate(540 ${cy - 260}) rotate(${ang * (1 - out)}) translate(0 ${out * 60})`}><g transform={`translate(${out * (-330 + i * 220)} ${out * (120 + (i % 2) * 140)})`}><circle cy={30} r={44} fill="none" stroke={c} strokeWidth={18} /><rect x={-10} y={70} width={20} height={230} fill={c} stroke={NBK} strokeWidth={4} /><rect x={10} y={240} width={40} height={18} fill={c} stroke={NBK} strokeWidth={4} /><rect x={10} y={276} width={28} height={18} fill={c} stroke={NBK} strokeWidth={4} /></g></g>; })}
      </svg>
      {keys.map(([l, ic, a], i) => { const q = t > a + 0.5 ? Math.min(1, sp(t, a + 0.5, 9, 12)) : 0; const x = 540 + (-330 + i * 220), y = cy + 120 + (i % 2) * 140; return <div key={l} style={{position: 'absolute', left: x - 120, top: y + 80, width: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${q})`}}><div style={{width: 76, height: 76, borderRadius: 38, background: [QB, QO, QG, QN][i], border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={42} c="#fff" /></div><div style={{...nb('#fff', 4), borderColor: NBK, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK, textAlign: 'center', lineHeight: 1.05}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 13. Le poste ergonomique : le siège se règle, l'écran monte à hauteur des yeux ═════════════ */
const QWorkstation: React.FC<{cy: number; at: number; seat: number; screen: number}> = ({cy, at, seat, screen}) => {
  const t = useT();
  const s = prog(t, seat, seat + 0.9, easeInOut), e = prog(t, screen, screen + 0.9, easeInOut);
  const sy = lerp(60, 0, s), my = lerp(120, 0, e);
  const ok = s > 0.95 && e > 0.95;
  const eyeY = cy - 250 + sy;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={560} y={cy + 60} width={420} height={26} rx={8} fill="#B9845A" stroke={NBK} strokeWidth={6} /><rect x={940} y={cy + 86} width={20} height={300} fill="#8A96A8" stroke={NBK} strokeWidth={4} />
      <g transform={`translate(0 ${my})`}><rect x={720} y={cy - 330} width={240} height={170} rx={12} fill="#2B3240" stroke={NBK} strokeWidth={7} /><rect x={736} y={cy - 314} width={208} height={138} rx={6} fill="#9FD3FF" /><rect x={830} y={cy - 160} width={22} height={120 - my} fill="#2B3240" stroke={NBK} strokeWidth={4} /></g>
      <rect x={600} y={cy + 40} width={170} height={20} rx={6} fill="#C9D2DF" stroke={NBK} strokeWidth={4} />
      <g transform={`translate(0 ${sy})`}>
        <rect x={250} y={cy + 30} width={250} height={34} rx={14} fill={QN} stroke={NBK} strokeWidth={6} /><rect x={250} y={cy - 220} width={40} height={260} rx={14} fill={QN} stroke={NBK} strokeWidth={6} />
        <circle cx={400} cy={cy - 290} r={56} fill="#8D5524" stroke={NBK} strokeWidth={6} />
        <path d={`M 340 ${cy + 30} L 345 ${cy - 220} Q 400 ${cy - 245} 450 ${cy - 220} L 470 ${cy + 30} Z`} fill={QG} stroke={NBK} strokeWidth={6} />
        <path d={`M 440 ${cy - 170} L 560 ${cy - 60} L 650 ${cy + 40 - sy}`} fill="none" stroke={NBK} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" /><path d={`M 440 ${cy - 170} L 560 ${cy - 60} L 650 ${cy + 40 - sy}`} fill="none" stroke={QG} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M 450 ${cy + 50} L 600 ${cy + 50} L 600 ${cy + 300}`} fill="none" stroke={NBK} strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" /><path d={`M 450 ${cy + 50} L 600 ${cy + 50} L 600 ${cy + 300}`} fill="none" stroke={QN} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x={360} y={cy + 64 + sy} width={30} height={320 - sy} fill="#8A96A8" stroke={NBK} strokeWidth={4} /><rect x={270} y={cy + 380} width={210} height={20} rx={10} fill="#5B6472" stroke={NBK} strokeWidth={4} />
      <line x1={430} y1={eyeY} x2={740} y2={cy - 290 + my} stroke={ok ? QG : QO} strokeWidth={6} strokeDasharray="14 10" />
      {ok && <g transform={`translate(560 ${cy - 400})`}><circle r={44} fill={QG} stroke={NBK} strokeWidth={6} /><path d="M -18 0 l 12 14 l 26 -28" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </svg>
  );
};

/* ═════════════ 14. La rotation des tâches : le travailleur tourne entre trois postes, chaque fois un groupe de muscles différent ═════════════ */
const QRotate: React.FC<{cx: number; cy: number; at: number; stations: [string, string][]}> = ({cx, cy, at, stations}) => {
  const t = useT();
  const k = Math.max(0, t - at);
  const n = stations.length, R = 300;
  const ph = (k * 0.45) % n;
  const cur = Math.floor(ph);
  const f = easeInOut(Math.min(1, (ph - cur) * 2.2));
  const ang = (i: number) => -Math.PI / 2 + (i / n) * Math.PI * 2;
  const a = lerp(ang(cur), ang(cur + 1), f);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#C9D2DF" strokeWidth={14} strokeDasharray="24 16" />
        {[0, 1, 2].map((i) => { const a0 = ang(i) + 0.5, a1 = ang(i) + 1.6; return <path key={i} d={`M ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`} fill="none" stroke={QO} strokeWidth={10} markerEnd="" />; })}
        <g transform={`translate(${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R})`}><circle cy={-50} r={30} fill="#8D5524" stroke={NBK} strokeWidth={5} /><path d="M -40 50 Q -40 -16 0 -16 Q 40 -16 40 50 Z" fill={QO} stroke={NBK} strokeWidth={5} /></g>
      </svg>
      {stations.map(([l, ic], i) => { const x = cx + Math.cos(ang(i)) * (R + 0), y = cy + Math.sin(ang(i)) * R; const on = i === (f > 0.5 ? (cur + 1) % n : cur); return <div key={l} style={{position: 'absolute', left: x - 120, top: y - (i === 0 ? 210 : -60), width: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><div style={{width: 100, height: 100, borderRadius: 22, background: on ? QO : '#fff', border: `6px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 26px ${QO}` : `5px 5px 0 ${NBK}`}}><Ico n={ic} size={56} c={on ? '#fff' : QO} /></div><div style={{...nb('#fff', 4), borderColor: NBK, padding: '4px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: INK, whiteSpace: 'nowrap'}}>{l}</div></div>; })}
    </>
  );
};

/* ═════════════ 15. Le bon geste de levage : dos rond barré, genoux fléchis validés ═════════════ */
const QLift: React.FC<{cy: number; at: number; bad: number; good: number}> = ({cy, at, bad, good}) => {
  const t = useT();
  const fig = (x: number, kind: 'bad' | 'good', a: number) => {
    const k = Math.max(0, t - a);
    const lift = (Math.sin(k * 2.2 - Math.PI / 2) + 1) / 2;
    const c = kind === 'bad' ? QR : QG;
    if (kind === 'bad') return <g transform={`translate(${x} ${cy})`}><path d={`M 0 200 L 0 60 Q 40 ${-10 + lift * -60} ${110 - lift * 60} ${40 - lift * 120}`} fill="none" stroke={NBK} strokeWidth={34} strokeLinecap="round" /><path d={`M 0 200 L 0 60 Q 40 ${-10 + lift * -60} ${110 - lift * 60} ${40 - lift * 120}`} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" /><circle cx={140 - lift * 70} cy={20 - lift * 130} r={36} fill="#8D5524" stroke={NBK} strokeWidth={5} /><rect x={90 - lift * 50} y={170 - lift * 120} width={110} height={80} fill="#D7A86E" stroke={NBK} strokeWidth={5} /><path d="M 0 200 L -30 330 M 0 200 L 30 330" stroke={NBK} strokeWidth={20} strokeLinecap="round" /></g>;
    return <g transform={`translate(${x} ${cy + lift * -40})`}><path d={`M 0 ${120 - lift * 40} L 0 ${-60 - lift * 20}`} stroke={NBK} strokeWidth={34} strokeLinecap="round" /><path d={`M 0 ${120 - lift * 40} L 0 ${-60 - lift * 20}`} stroke={c} strokeWidth={22} strokeLinecap="round" /><circle cx={0} cy={-110 - lift * 20} r={36} fill="#8D5524" stroke={NBK} strokeWidth={5} /><rect x={-55} y={110 - lift * 80} width={110} height={80} fill="#D7A86E" stroke={NBK} strokeWidth={5} /><path d={`M 0 ${120 - lift * 40} L ${-60 + lift * 50} ${230 - lift * 20} L -20 ${330 + lift * 40} M 0 ${120 - lift * 40} L ${60 - lift * 50} ${230 - lift * 20} L 20 ${330 + lift * 40}`} fill="none" stroke={NBK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /></g>;
  };
  const bq = t > bad ? Math.min(1, sp(t, bad + 0.6, 8, 10)) : 0, gq = t > good ? Math.min(1, sp(t, good + 0.6, 8, 10)) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <line x1={60} y1={cy + 340} x2={1020} y2={cy + 340} stroke={NBK} strokeWidth={6} />
      {t > bad && fig(260, 'bad', bad)}{t > good && fig(780, 'good', good)}
      {bq > 0 && <g transform={`translate(270 ${cy - 260}) scale(${bq})`}><circle r={56} fill={QR} stroke={NBK} strokeWidth={6} /><path d="M -22 -22 L 22 22 M 22 -22 L -22 22" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>}
      {gq > 0 && <g transform={`translate(780 ${cy - 260}) scale(${gq})`}><circle r={56} fill={QG} stroke={NBK} strokeWidth={6} /><path d="M -24 0 l 16 18 l 32 -36" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </svg>
  );
};

/* ═════════════ 16. L'aide mécanique : le palan soulève la charge, le dos est épargné ═════════════ */
const QHoist: React.FC<{cy: number; at: number; lift: number}> = ({cy, at, lift}) => {
  const t = useT();
  const l = prog(t, lift, lift + 1.6, easeInOut);
  const hy = lerp(cy + 160, cy - 120, l);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <rect x={140} y={cy - 420} width={800} height={36} fill={QY} stroke={NBK} strokeWidth={7} />{Array.from({length: 8}, (_, i) => <line key={i} x1={160 + i * 100} y1={cy - 420} x2={210 + i * 100} y2={cy - 384} stroke={NBK} strokeWidth={6} />)}
      <rect x={140} y={cy - 384} width={36} height={740} fill={QY} stroke={NBK} strokeWidth={7} /><rect x={100} y={cy + 350} width={120} height={30} fill="#5B6472" stroke={NBK} strokeWidth={6} />
      <rect x={580} y={cy - 380} width={120} height={80} rx={10} fill="#5B6472" stroke={NBK} strokeWidth={6} />
      <line x1={640} y1={cy - 300} x2={640} y2={hy - 40} stroke={NBK} strokeWidth={8} />
      <path d={`M 640 ${hy - 40} q 0 30 -24 30`} fill="none" stroke={NBK} strokeWidth={8} />
      <rect x={540} y={hy - 10} width={200} height={150} fill="#D7A86E" stroke={NBK} strokeWidth={7} /><path d={`M 560 ${hy - 10} L 640 ${hy - 40} L 720 ${hy - 10}`} fill="none" stroke={NBK} strokeWidth={5} />
      <g transform={`translate(330 ${cy + 120})`}><circle cy={-170} r={50} fill="#8D5524" stroke={NBK} strokeWidth={6} /><path d="M -60 220 L -60 -100 Q 0 -130 60 -100 L 60 220 Z" fill={QG} stroke={NBK} strokeWidth={6} /><path d={`M 50 -60 L 150 ${-120 + l * 0} L 230 ${-150}`} fill="none" stroke={NBK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><path d={`M 50 -60 L 150 -120 L 230 -150`} fill="none" stroke={QG} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /><rect x={210} y={-180} width={60} height={40} rx={8} fill={QR} stroke={NBK} strokeWidth={5} /></g>
      <line x1={140} y1={cy + 380} x2={1000} y2={cy + 380} stroke={NBK} strokeWidth={6} />
    </svg>
  );
};

/* ═════════════ 17. La responsabilité partagée : deux pièces de puzzle (entreprise / collaborateur) s'emboîtent ═════════════ */
const QPuzzle: React.FC<{cy: number; at: number; left: [string, string, number]; right: [string, string, number]; join: number}> = ({cy, at, left, right, join}) => {
  const t = useT();
  const j = prog(t, join, join + 0.9, easeInOut);
  const piece = (side: 1 | -1) => `M ${-260 * (side === 1 ? 1 : 0)} -160 H ${side === 1 ? 0 : 260} V -40 ${side === 1 ? 'a 50 50 0 1 1 0 80' : 'a 50 50 0 1 0 0 80'} V 160 H ${side === 1 ? -260 : 0} Z`;
  const lq = t > left[2] ? Math.min(1, sp(t, left[2], 9, 12)) : 0, rq = t > right[2] ? Math.min(1, sp(t, right[2], 9, 12)) : 0;
  const glow = t > join + 0.9;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
        <g transform={`translate(${lerp(400, 540, j)} ${cy}) scale(${lq})`}><path d={piece(1)} fill={QB} stroke={NBK} strokeWidth={8} style={{filter: glow ? `drop-shadow(0 0 20px ${QY})` : undefined}} /></g>
        <g transform={`translate(${lerp(680, 540, j)} ${cy}) scale(${rq})`}><path d={`M 0 -160 H 260 V 160 H 0 V 40 a 50 50 0 1 0 0 -80 Z`} fill={QG} stroke={NBK} strokeWidth={8} style={{filter: glow ? `drop-shadow(0 0 20px ${QY})` : undefined}} /></g>
      </svg>
      <div style={{position: 'absolute', left: lerp(400, 540, j) - 250, top: cy - 60, width: 220, textAlign: 'center', transform: `scale(${lq})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}><Ico n={left[1]} size={64} c="#fff" /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: '#fff'}}>{left[0]}</div></div>
      <div style={{position: 'absolute', left: lerp(680, 540, j) + 40, top: cy - 60, width: 220, textAlign: 'center', transform: `scale(${rq})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}><Ico n={right[1]} size={64} c="#fff" /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: '#fff'}}>{right[0]}</div></div>
    </>
  );
};

/* ═════════════ 18. Le bon geste : une main trace une courbe de lumière parfaite qui devient un cœur ═════════════ */
const QGesture: React.FC<{cy: number; at: number; heart: number}> = ({cy, at, heart}) => {
  const t = useT();
  const p = prog(t, at + 0.3, heart, easeInOut);
  const h = prog(t, heart, heart + 0.8, easeOut);
  const N = 80;
  const curve = (u: number): [number, number] => { const a = u * Math.PI * 2; const x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); return [540 + x * 18 * (0.4 + 0.6 * h) + (1 - h) * (u - 0.5) * 700, cy - y * 18 * (0.4 + 0.6 * h) + (1 - h) * Math.sin(u * Math.PI) * -200]; };
  const pts = Array.from({length: Math.max(2, Math.floor(N * p))}, (_, i) => curve(i / N));
  const tip = pts[pts.length - 1];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pop(t, at)}}>
      <polyline points={pts.map((q) => q.join(',')).join(' ')} fill={h > 0.9 ? 'rgba(226,72,59,0.25)' : 'none'} stroke={h > 0.5 ? QR : QY} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 18px ${h > 0.5 ? QR : QY})`}} />
      {pts.filter((_, i) => i % 6 === 0).map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={4} fill="#fff" opacity={0.7} />)}
      <g transform={`translate(${tip[0]} ${tip[1]})`}><circle r={16} fill="#fff" style={{filter: `drop-shadow(0 0 16px ${QY})`}} /><path d="M 10 10 q 40 30 70 90 l -30 18 q -30 -40 -60 -70 Z" fill="#8D5524" stroke={NBK} strokeWidth={5} /></g>
    </svg>
  );
};
/* ═════════════ Palette et données : analyse et matrice SWOT ═════════════ */
const SwF = '#14A35A', SwFa = '#F07D1A', SwOp = '#2563EB', SwMe = '#D7263D';
/* couleurs des quatre stratégies */
const SW_STRAT = ['#0E9F6E', '#1F5BD8', '#8E5BD8', '#D7263D'];
const SW4C = [SwF, SwFa, SwOp, SwMe];
const SwN = '#0B2E6B', SwR = '#D7263D', SwO = '#F28C28', SwG = '#2FA84F', SwB = '#1F5BD8', SwT = '#14A3A3', SwY = '#F6C744', SwV = '#8E5BD8', SwP = '#D6457A', SwK = '#1B1B1B', SwSl = '#5B6577', SwGold = '#C99A06';
/* couleurs de cycle pour les effets globaux */
const SW_C = [SwR, SwB, SwG, SwO, SwT, SwV, SwP, SwGold, SwN];
/* échelle de criticité de la matrice, du vert au rouge */
const SW_HEAT = ['#2FA84F', '#7DBB3A', '#C6CB2E', '#F6C744', '#F5A623', '#F28C28', '#E8592E', '#D7263D', '#B0122B'];
const SW_PTS_RAW = '792276183258801198111246408192312240774288276276339246267174681282510180564204450264090312552204201306684288117186606228126204825174540216345234648288849306252288396204507282435234204312276264102192342300723198198192705282783294579210849186099282801270537294303234186216711222675282252312558336447222780312159210480300237282360240834228387186696288114240165294183222444228450252558228813246321306612216138180504288324192771306639282633186144180093186441258276312258228243246399186183246804204252204798252108204417258810312684276267198495210558288381282369282801210315234189198861246567210822300522204762216645222588336399294177210111174615258204228270204447198336240621270768180339306399270618228567318723234777210783198819186309294384264198228342216156204864180615282807246717234531342300228627210822288642192381174768276474288120288396252543318102216630276180204309198255258804228789282771258870204315294702180087198633258711234561246168264825294702192105282246180096264639294369174333174129222567270501318360228126240501186573342843246351306330180738180624192414252447258702240186288402192132300474180699258378240327246762288540192279210732276459234651294558264726216702216531210327186402252564324246192816252102252507198774240633270474204393282783234720288804300714204552348348252444276117258189282474192249174723210786228309282834240828252144252252240519318117210270288534192459270090264702228099198699246642204858252579234111198714264126228522192114228354240531330189270828228804180105294696300768264102288468180849246723282273258621210855186705174702204873282813306195186834204153186369234582216123270576276699174849294369294105258870312099270531306852288120276249222369306273246273210786192534204477234555222243258510324189210258204534324441222366240438216807174840180774264708276087186357294459186510288606252822228720240798228609174705198366252606192798312858204552252165306468204312204774276153246864300174264714216834252798204186312339222111186798288861306096276714276477198321282093294738204816240348300699306387210099186486216459282531294810204243210096180669282201294525318513330207234708288129282189294357234378252612192771282132180495318459246675306450204807294351246846204711258582228819234693306312192660300528288267234777282483306639174561222822192765294858192582336102300537318129258528324735246459258639186537330105270390180195246630216315210777174351198732252117282768204375246258300570312837198474240513318549246087258396180558240774252495282585234150264132216537282864192681294732240570288345294348204786240768288129234804240648228087234480276234216561330330216102264552300870192303294702252174288198264144192318300846228498288522312555186711186870300564252324300255282528312579330249282456252624288849234540204318240639258630180261282342240516336852300387198234288171270330240264228306216276192555246549294111294687282555282864240543186858312546240498204243198801258372192165282726192348180246312441246156288564216336300768312207246489186351186348288543306186252678312273306504180393258096288609234774228156180321294525294336228354204546216435258699186735222468228540312189258618204624240606204633234720192510204540264711210618264762204567342108216606240366204195258768240363186615210618180264300720276396192633198648204567330360192783174774192177270630204813294465246333306447270843294717246378300270252549330663294087270330204522324186204120192453282186180792240399282546300237246855198543210486300411186108300393306495198327294318288114192270264393234108192852228099210573222468252669294159294162276843234861174462300708192852240249186627246243234570204450288765210729198867306108252510192234192234312708240552288858240714300264180792204831282357258804312534276201246198204432252126312207306279270825246366192519330873306477294174300645186411282609198795306360180513198591330861282699222243186849174279282363258438228768252537198798192384192210300192276795234732192621234336180726288558348525342159186339198828204144276237186168276198300270276762276438264792192336252318228582324198216765282111282516324195222135198774216855306369186417270717210471234828312252228093210627198831246456216801186402276795222162252459222363282864252186192789198780180273234840192390276867198504300090240468264168240243306624264405198831294786288522288258288180252192216507294105198528276252300279306234300567222564192549234846240324216156252825282192204192252336216525306279294090300177282105306153258798240504192642288375270087282705306375234855174456276615270120264174276867258390288477306537270342228252180126288354252255222318276780276387234501306645258672300303210261270843198474264270312267222630252264276543198447210357174645294270216135246432228579258768216252276132204141174732264552336117198477222570336612264324288708228159246819198147246696276825234837186090216549306363198249294645282723258873186477282165258537222333294690288342204726228279234816192363234261246627258492180180180543222795174762240120204531282804252237294336288330300444204813174672288549258720180522300255198651270264312558204276288237270735210585330513186117270798300090204462240705234636216627282867246663282279198375198483210345210507306621282726204309234477270642240318216249270126252825198456192720252573330132228381246249234738216519174795186387270366228777246468288276228186276168252240300864288735186621198507186561342711246135174855258117222468216699270789186723270345198351222609270840204255174354288732180237210807186213234849198171246453294543330771270618276387282420264441282612240402180177246543270108312093222654300441234612204726276822180525186120228150252648276312216858300342312519282162180093270372240273186237174387174777294762312114180573258210204708180615246537210468276402204324312198252261174393246330312810180696240531198447234627294321198189246660276210240144204855282141186534288534180120216567258099294096300171198378276726180204192357282789258399198129270786252108180720228645198651258819282492192798180612276555258123186258264141246243174642300180288639234792312855294612228255234462228528300804276090228639198648240345282501174657282168216729210240216849282543234840252660288111234795198480204180228450276180312870180714240633174867234129210447282234276345174339234831306807198372180090276588324645234651306615174261294117294837294147174369246270300540252555234648252552264246252147198504324198240345186516312378192774312822204516300390264573282837258177234255294570216546228249246408276189186576336333210309306873294708216405246339258234240765186393174579342396240438252696216765222540240330252582264387246216312153174621222813234378228387294243282699234852192693282240252549198636276624180471186345222477186162288474276471306495186453222240312552216279186348312534312648300405258405186555294150204711294711270303198174216786180129246258192324240636252828180735258465186861294315198195234195198465210561270462192801174792228261198375306396288171210732228087306372204264252792252462288102276618252474228609246360288096204132288624228834180780192558252180264633210441210711198492276783306786312858288549186852252108228210216561198267246123198093282192228618288240228816228567246648216306204813186441270525282666312720300162264114300552276183186111258417282513282864204816288699210630228384252189222171186762252846180546288213210555198729282531174315222177306390192570264639306861258372252345306330228828288180240630240789222840240789210735174576312627174489282207198816300822240399258414288633222837306405282363246558276237306258216465198183210381186381270489294465270243270771222624276375282807258516288798216348228468240540180456204300300435222336204540288087246096252468300183306105210765258771198129294846312159282675294549282246276330276099174567198366180768228096192555342105174693294195282120240684300636192408288327234171306132312714252729234138204609258666300123282813282';
const SW_PTS: [number, number][] = Array.from({length: SW_PTS_RAW.length / 6}, (_, i) => [parseInt(SW_PTS_RAW.slice(i * 6, i * 6 + 3), 10), parseInt(SW_PTS_RAW.slice(i * 6 + 3, i * 6 + 6), 10)]);
/* ═════════════ Cadre de la vidéo : bandes de marquage au sol jaune / noir sur les quatre bords, rayures continues dans les angles ═════════════ */
const SW_BORDER = 26;
const SwHazardFrame: React.FC = () => {
  const B = SW_BORDER;
  const stripes = `repeating-linear-gradient(45deg, ${SwY} 0px, ${SwY} 26px, #141414 26px, #141414 52px)`;
  const side = (x: number, y: number, w: number, h: number) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 40%, rgba(0,0,0,0.12)), ${stripes}`, backgroundSize: '1080px 1920px', backgroundPosition: `${-x}px ${-y}px`}} />;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {side(0, 0, 1080, B)}
      {side(0, 1920 - B, 1080, B)}
      {side(0, B, B, 1920 - 2 * B)}
      {side(1080 - B, B, B, 1920 - 2 * B)}
      <div style={{position: 'absolute', left: B, top: B, width: 1080 - 2 * B, height: 1920 - 2 * B, boxSizing: 'border-box', border: '3px solid #141414', boxShadow: 'inset 0 0 18px rgba(0,0,0,0.25)'}} />
    </AbsoluteFill>
  );
};

/* ═════════════ Outils SWOT : pastille, mot-titre, mot fantôme ═════════════ */
const SwChip: React.FC<{x: number; y: number; w?: number; at: number; l: string; c?: string; ic?: string; fs?: number; fill?: boolean; out?: number}> = ({x, y, w = 440, at, l, c = SwK, ic, fs = 30, fill, out}) => {
  const t = useT();
  const q = (t > at ? Math.min(1, sp(t, at, 9, 12)) : 0) * (out ? 1 - prog(t, out - 0.2, out, easeIn) : 1);
  if (q <= 0.001) return null;
  const fg = fill ? (c === SwY ? NBK : '#fff') : INK;
  return <div style={{position: 'absolute', left: x - w / 2, top: Math.max(448, y), width: w, display: 'flex', justifyContent: 'center', transform: `scale(${q})`, zIndex: 8}}><div style={{...nb(fill ? c : '#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${fill ? NBK : c}`, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: fg, textAlign: 'center', lineHeight: 1.1, whiteSpace: 'nowrap'}}>{ic && <Ico n={ic} size={fs + 8} c={fill ? fg : c} />}{l}</div></div>;
};
const SwGhost: React.FC<{n: string; c: string; at: number; end: number; fs?: number}> = ({n, c, at, end, fs = 1000}) => {
  const t = useT();
  const u = prog(t, at, end, (v: number) => v);
  const q = prog(t, at, at + 0.4, easeOut) * (1 - prog(t, end - 0.3, end, easeIn));
  return <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 980, overflow: 'hidden', zIndex: 1, pointerEvents: 'none'}}><div style={{position: 'absolute', left: lerp(380, 260, u), top: lerp(40, 0, u), fontFamily: sansFont, fontWeight: 900, fontSize: fs, lineHeight: 0.85, color: 'transparent', WebkitTextStroke: `4px ${c}`, opacity: 0.13 * q, whiteSpace: 'nowrap'}}>{n}</div></div>;
};
/* Conversion écran ↔ monde 3D pour la caméra fixe (0, 0, 12), champ 35° : 1 unité = 253,7 px */
const PXU = 253.73;
const wX = (px: number) => (px - 540) / PXU;
const wY = (py: number) => (960 - py) / PXU;

/* ═════════════ Morphing de tracés SVG (interpolatePath de @remotion/paths) ═════════════ */
const swArcArrow = (cx: number, cy: number, R: number, r: number, a0: number, a1: number) => {
  const P = (a: number, rr: number) => `${(cx + Math.cos((a * Math.PI) / 180) * rr).toFixed(1)} ${(cy + Math.sin((a * Math.PI) / 180) * rr).toFixed(1)}`;
  const N = 18, out: string[] = [], inn: string[] = [];
  for (let i = 0; i <= N; i++) { const a = a0 + ((a1 - a0) * i) / N; out.push(P(a, R)); inn.push(P(a, r)); }
  return `M ${out.join(' L ')} L ${P(a1, R + 18)} L ${P(a1 + 30, (R + r) / 2)} L ${P(a1, r - 18)} L ${inn.reverse().join(' L ')} Z`;
};
const swLoupe = () => {
  const cx = 86, cy = 86, R = 62, pts: string[] = [];
  for (let i = 0; i <= 28; i++) { const a = ((60 + (i / 28) * 330) * Math.PI) / 180; pts.push(`${(cx + Math.cos(a) * R).toFixed(1)} ${(cy + Math.sin(a) * R).toFixed(1)}`); }
  return `M ${pts.join(' L ')} L 186 172 L 172 186 Z`;
};
const SW_PATH: Record<string, string> = {
  shield: 'M 100 12 L 176 40 L 176 100 C 176 150 142 178 100 192 C 58 178 24 150 24 100 L 24 40 Z',
  warn: 'M 100 14 L 190 178 L 10 178 Z',
  up: 'M 40 182 L 18 160 L 116 62 L 88 34 L 180 20 L 166 112 L 138 84 Z',
  bolt: 'M 120 8 L 36 114 L 92 114 L 72 194 L 166 80 L 108 80 L 130 8 Z',
  right: 'M 10 72 L 112 72 L 112 26 L 192 100 L 112 174 L 112 128 L 10 128 Z',
  loop: swArcArrow(100, 100, 82, 50, -70, 220),
  heart: 'M 100 182 C 40 140 8 102 26 62 C 42 28 84 28 100 60 C 116 28 158 28 174 62 C 192 102 160 140 100 182 Z',
  star: 'M 100 4 L 122 78 L 196 100 L 122 122 L 100 196 L 78 122 L 4 100 L 78 78 Z',
  loupe: swLoupe(),
};
/** Pastille-icône qui se métamorphose : `keys` = [instant, forme, couleur] ; morphing de `dur` s avant chaque instant. */
const SwMorph: React.FC<{x: number; y: number; size: number; at: number; keys: [number, string, string][]; dur?: number; out?: number}> = ({x, y, size, at, keys, dur = 0.5, out}) => {
  const t = useT();
  const q = (t > at ? Math.min(1, sp(t, at, 9, 11)) : 0) * (out ? 1 - prog(t, out - 0.25, out, easeIn) : 1);
  if (q <= 0.001) return null;
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
  const nx = keys[i + 1];
  const k = nx ? prog(t, nx[0] - dur, nx[0], easeInOut) : 0;
  const d = k > 0 && nx ? interpolatePath(k, SW_PATH[keys[i][1]], SW_PATH[nx[1]]) : SW_PATH[keys[i][1]];
  const c = k > 0 && nx ? interpolateColors(k, [0, 1], [keys[i][2], nx[2]]) : keys[i][2];
  const spin = k > 0 ? Math.sin(k * Math.PI) * 14 : 0;
  return <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${q * (1 + 0.12 * Math.sin(k * Math.PI))}) rotate(${spin}deg)`, zIndex: 9}}>
    <svg width={size} height={size} viewBox="-10 -10 220 220" style={{overflow: 'visible'}}>
      <defs><linearGradient id={`swmg${x}${y}`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.55} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
      <path d={d} transform="translate(9 9)" fill={NBK} />
      <path d={d} fill={c} stroke={NBK} strokeWidth={8} strokeLinejoin="round" />
      <path d={d} fill={`url(#swmg${x}${y})`} />
    </svg>
  </div>;
};
/** Tracé qui se dessine (evolvePath de @remotion/paths). */
const SwTrace: React.FC<{d: string; at: number; dur?: number; c: string; w?: number; out?: number; glow?: boolean; z?: number}> = ({d, at, dur = 0.8, c, w = 10, out, glow, z = 9}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + dur, easeInOut);
  const o = out ? 1 - prog(t, out - 0.25, out, easeIn) : 1;
  if (o <= 0) return null;
  const ev = evolvePath(Math.max(0.001, k), d);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: z, pointerEvents: 'none', opacity: o, filter: glow ? `drop-shadow(0 0 10px ${c})` : undefined}}><path d={d} fill="none" stroke={NBK} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} /></svg>;
};

/* ═════════════ Mot-titre cinétique avec vrai flou de mouvement (CameraMotionBlur de @remotion/motion-blur) ═════════════ */
const SwWhipWordInner: React.FC<{y: number; at: number; word: string; c: string; fs: number}> = ({y, at, word, c, fs}) => {
  const t = useT();
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, display: 'flex', justifyContent: 'center', gap: 2, zIndex: 6}}>{word.split('').map((ch, i) => {
    const a = at + i * 0.06;
    const k = prog(t, a, a + 0.32, (v: number) => 1 - Math.pow(1 - v, 4));
    const x = (1 - k) * 1300, sk = (1 - k) * -28;
    const set = t > a + 0.32 ? Math.min(1, sp(t, a + 0.32, 10, 8)) : 0;
    return <span key={i} style={{display: 'inline-block', fontFamily: sansFont, fontWeight: 900, fontSize: fs, lineHeight: 1, color: c, WebkitTextStroke: `5px ${NBK}`, textShadow: `8px 8px 0 ${NBK}`, transform: `translateX(${x}px) skewX(${sk}deg) scaleY(${1 + 0.18 * Math.sin(set * Math.PI)})`, opacity: k > 0 ? 1 : 0}}>{ch}</span>;
  })}</div>;
};
const SwWhipWord: React.FC<{y: number; at: number; word: string; c: string; fs?: number}> = ({y, at, word, c, fs = 150}) => {
  const t = useT();
  const moving = t >= at - 0.05 && t < at + word.length * 0.06 + 0.4;
  return moving ? <CameraMotionBlur samples={8} shutterAngle={220}><SwWhipWordInner y={y} at={at} word={word} c={c} fs={fs} /></CameraMotionBlur> : <AbsoluteFill><SwWhipWordInner y={y} at={at} word={word} c={c} fs={fs} /></AbsoluteFill>;
};

/* ═════════════ Carte-titre d'élément ou de stratégie (bandeau sur la photo 3D) ═════════════ */
const SwBand: React.FC<{y: number; items: [number, number, string, string][]}> = ({y, items}) => {
  const t = useT();
  return <>{items.map(([a, b, l, c]) => { if (t < a || t > b) return null; const q = Math.min(1, sp(t, a, 10, 11)) * (1 - prog(t, b - 0.25, b, easeIn)); const fs = Math.min(92, 1500 / l.length); return <div key={l} style={{position: 'absolute', left: 0, top: y, width: 1080, display: 'flex', justifyContent: 'center', zIndex: 9}}><div style={{transform: `scale(${q}) rotate(-2deg)`, ...nb(c, 8), borderColor: NBK, padding: '6px 34px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, letterSpacing: 3, color: '#fff', textShadow: `4px 4px 0 ${NBK}`}}>{l}</div></div>; })}</>;
};
/* ═════════════ Scènes 2D « 14 outils stratégiques » (fond papier, photos animées, aucune 3D) ═════════════ */
const DP_B = '#1F5BD8', DP_R = '#D7263D', DP_Y = '#F5B400', DP_G = '#14A35A', DP_O = '#F28C28', DP_V = '#7A3EB1', DP_T = '#14A3A3';
const cl1 = (v: number) => Math.min(1, Math.max(0, v));
const eo3 = (x: number) => 1 - Math.pow(1 - cl1(x), 3);
const DP_FILM = [IMG.cover, IMG.plan, IMG.archi, IMG.swot, IMG.tablette, IMG.salle, IMG.bistrot, IMG.direction, IMG.triple, IMG.courage];

/* T-A — mot tracé au trait (contour qui se dessine) puis rempli, soulignement qui balaie */
const DrawWord: React.FC<{text: string; at: number; y: number; size: number; c: string; dur?: number; out?: number; x?: number; w?: number}> = ({text, at, y, size, c, dur = 1.0, out, x = 0, w = 1080}) => {
  const t = useT();
  if (t < at - 0.02) return null;
  const k = prog(t, at, at + dur, easeInOut);
  const f = prog(t, at + dur * 0.7, at + dur + 0.3, easeOut);
  const o = out ? 1 - prog(t, out - 0.3, out, easeIn) : 1;
  if (o <= 0) return null;
  const h = size * 1.3;
  return (
    <svg width={w} height={h + 24} style={{position: 'absolute', left: x, top: y, zIndex: 6, opacity: o, overflow: 'visible'}}>
      <text x={w / 2} y={size} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={size} letterSpacing={2} fill={c} fillOpacity={f} stroke={c} strokeWidth={3} strokeDasharray={2400} strokeDashoffset={2400 * (1 - k)} strokeLinejoin="round">{text}</text>
      <rect x={w / 2 - (text.length * size * 0.36)} y={size + 14} height={9} rx={4.5} width={text.length * size * 0.72 * prog(t, at + dur * 0.8, at + dur + 0.5, easeOut)} fill={DP_Y} />
    </svg>
  );
};
/* T-B — carte néo-brutaliste qui se déplie (rideau vertical) avec icône */
const Fold: React.FC<{x: number; y: number; w: number; h?: number; at: number; c: string; ic?: string; l: string; sub?: string; out?: number; fs?: number; dim?: number}> = ({x, y, w, h = 120, at, c, ic, l, sub, out, fs = 34, dim = 0}) => {
  const t = useT();
  if (t < at - 0.02) return null;
  const k = eo3((t - at) / 0.45);
  const o = out ? 1 - prog(t, out - 0.25, out, easeIn) : 1;
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, opacity: o * (1 - dim * 0.55), clipPath: `inset(0 0 ${100 - k * 100}% 0)`}}>
      <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `7px 7px 0 ${c}`, width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
        {ic && <div style={{width: h - 36, height: h - 36, borderRadius: 14, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `rotate(${(1 - k) * -40}deg)`}}><Ico n={ic} size={(h - 36) * 0.6} c="#fff" /></div>}
        <div style={{display: 'flex', flexDirection: 'column', gap: 4}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: INK, lineHeight: 1.05}}>{l}</div>{sub && <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: c, letterSpacing: 1}}>{sub}</div>}</div>
      </div>
    </div>
  );
};
/* T-C — tampon qui frappe en biais */
const Stamp2: React.FC<{x: number; y: number; at: number; l: string; c: string; rot?: number; fs?: number; out?: number}> = ({x, y, at, l, c, rot = -8, fs = 46, out}) => {
  const t = useT();
  if (t < at || (out && t > out)) return null;
  const k = prog(t, at, at + 0.18, easeIn);
  return <div style={{position: 'absolute', left: x, top: y, zIndex: 9, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${lerp(2.4, 1, k)})`, opacity: k, border: `7px solid ${c}`, borderRadius: 14, padding: '6px 20px', color: c, fontFamily: sansFont, fontWeight: 900, fontSize: fs, letterSpacing: 3, background: 'rgba(255,255,255,0.86)', whiteSpace: 'nowrap'}}>{l}</div>;
};
/* T-D — barré rouge animé */
const DpStrike: React.FC<{x: number; y: number; w: number; at: number}> = ({x, y, w, at}) => {
  const t = useT();
  return <div style={{position: 'absolute', left: x, top: y, width: w * prog(t, at, at + 0.3, easeOut), height: 10, background: DP_R, borderRadius: 5, transform: 'rotate(-6deg)', transformOrigin: '0 50%', zIndex: 10}} />;
};
/* T-E — chemin SVG qui se trace */
const Trace: React.FC<{d: string; at: number; dur?: number; c: string; w?: number; dash?: string; head?: boolean}> = ({d, at, dur = 0.8, c, w = 8, dash, head}) => {
  const t = useT();
  const k = prog(t, at, at + dur, easeInOut);
  if (k <= 0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 5, pointerEvents: 'none'}}><defs><marker id={`ah${Math.round(at * 10)}`} markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={c} /></marker></defs><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} pathLength={1} style={{strokeDasharray: dash ? undefined : `${k} 1`}} markerEnd={head && k > 0.98 ? `url(#ah${Math.round(at * 10)})` : undefined} /></svg>;
};
/* T-F — compteur de jauge en arc */
const ArcGauge: React.FC<{cx: number; cy: number; r: number; v: number; c: string; label: string}> = ({cx, cy, r, v, c, label}) => {
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  const p = (a: number) => `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
  const av = a0 + (a1 - a0) * cl1(v);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 5}}>
    <path d={`M ${p(a0)} A ${r} ${r} 0 1 1 ${p(a1)}`} fill="none" stroke="#E3E8EF" strokeWidth={26} strokeLinecap="round" />
    {v > 0.005 && <path d={`M ${p(a0)} A ${r} ${r} 0 ${av - a0 > Math.PI ? 1 : 0} 1 ${p(av)}`} fill="none" stroke={c} strokeWidth={26} strokeLinecap="round" />}
    <line x1={cx} y1={cy} x2={cx + Math.cos(av) * (r - 34)} y2={cy + Math.sin(av) * (r - 34)} stroke={INK} strokeWidth={8} strokeLinecap="round" /><circle cx={cx} cy={cy} r={14} fill={INK} />
    <text x={cx} y={cy + r * 0.62} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={30} fill={c}>{label}</text>
  </svg>;
};

const FilmStrip: React.FC<{imgs: string[]; at: number; w: number; h: number}> = ({imgs, at, w, h}) => {
  const t = useT();
  const u = Math.max(0, t - at);
  const cw = 360, gap = 30;
  const pos = u * 1.1;
  return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#0B1220'}}>
    {[0, 1].map((r) => <div key={r} style={{position: 'absolute', left: 0, top: r ? h - 40 : 10, width: w, height: 30, backgroundImage: 'repeating-linear-gradient(90deg, #fff 0 18px, transparent 18px 44px)', opacity: 0.6, backgroundPosition: `${-pos * (cw + gap)}px 0`}} />)}
    {imgs.map((src, i) => { const x = w / 2 - cw / 2 + (i - pos) * (cw + gap); const dc = Math.abs(x + cw / 2 - w / 2) / (w / 2); const s = 1.12 - Math.min(1, dc) * 0.3; return x > -cw - 40 && x < w + 40 ? <div key={i} style={{position: 'absolute', left: x, top: h / 2 - 240, width: cw, height: 480, transform: `scale(${s})`, border: '6px solid #fff', borderRadius: 14, overflow: 'hidden', filter: `grayscale(${Math.min(1, dc * 1.2)})`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div> : null; })}
  </div>;
};
const DpRing: React.FC = () => {
  const t = useT();
  const si = SECT.reduce((acc, x, k) => (t >= x.at ? k : acc), 0);
  return <DemingCorner active={si} show={prog(t, 2.8, 3.2) * (t < OUTRO_AT ? 1 : 0)} done={prog(t, ALLDONE, ALLDONE + 1.0, easeInOut)} />;
};

/* ─── outils génériques ─── */
const AC_C = [DP_B, DP_O, DP_V, DP_T, DP_G];
/* liste numérotée en tiroirs qui glissent, numéro qui devient ✓ */
const NumList: React.FC<{items: [string, string, string, number][]; y: number; enter: number; h?: number; gap?: number; cols?: string[]}> = ({items, y, enter, h = 140, gap = 30, cols = [DP_B, DP_O, DP_G, DP_V]}) => {
  const t = useT();
  return <>{items.map(([l, s, ic, a], i) => { const c = cols[i % cols.length]; return <div key={l} style={{position: 'absolute', left: 90, top: y + i * (h + gap), width: 900, height: h, zIndex: 6, transform: `translateX(${(1 - eo3((t - Math.min(a, enter + i * 0.25)) / 0.5)) * -1100}px)`}}>
    <div style={{...nb(t > a ? '#fff' : '#F1F4F8', 7), borderColor: NBK, boxShadow: `7px 7px 0 ${c}`, height: '100%', display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px'}}>
      <div style={{width: h - 48, height: h - 48, borderRadius: (h - 48) / 2, background: t > a ? c : '#C9D1DC', color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: (h - 48) * 0.58, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{t > a + 0.4 ? '✓' : String(i + 1)}</div>
      <div style={{flex: 1}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: h * 0.27, color: INK}}>{l}</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: c, opacity: t > a ? 1 : 0}}>{s}</div></div>
      <Ico n={ic} size={h * 0.44} c={t > a ? c : '#C9D1DC'} />
    </div></div>; })}</>;
};
/* pastille qui surgit (ressort) */
const PopChip: React.FC<{x: number; y: number; at: number; l: string; c: string; ic?: string; fs?: number; out?: number}> = ({x, y, at, l, c, ic, fs = 28, out}) => {
  const t = useT();
  if (t < at || (out && t > out)) return null;
  return <div style={{position: 'absolute', left: x, top: y, zIndex: 7, transform: `translate(-50%, 0) scale(${Math.min(1.08, sp(t, at, 9, 11))})`}}><span style={{...nb(c, 6), borderColor: NBK, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '9px 18px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: '#fff', whiteSpace: 'nowrap'}}>{ic && <Ico n={ic} size={fs + 6} c="#fff" />}{l}</span></div>;
};
/* acronyme qui se déploie lettre à lettre */
const Acronym: React.FC<{x: number; y: number; w: number; title: string; rows: [string, string, number][]; c: string; at: number}> = ({x, y, w, title, rows, c, at}) => {
  const t = useT();
  const open = prog(t, at, at + 0.6, easeOut);
  return <div style={{position: 'absolute', left: x, top: y, width: w, zIndex: 6, transform: `scaleY(${open})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 9), borderColor: NBK, padding: 26}}>
      <div style={{background: c, margin: '-26px -26px 16px', padding: '14px 26px', color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 42, letterSpacing: 5}}>{title}</div>
      {rows.map(([L, rest, a]) => <div key={L + rest} style={{display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6, opacity: t > a ? 1 : 0.15}}><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 50, color: c, width: 48}}>{L}</span><span style={{fontFamily: sansFont, fontWeight: 800, fontSize: 32, color: INK, clipPath: `inset(0 ${100 - prog(t, a, a + 0.4) * 100}% 0 0)`}}>{rest}</span></div>)}
    </div></div>;
};
const Gear: React.FC<{cx: number; cy: number; r: number; n: number; a: number; c: string}> = ({cx, cy, r, n, a, c}) => {
  const pts = Array.from({length: n * 2}, (_, i) => { const ang = (i / (n * 2)) * Math.PI * 2 + a; const rr = i % 2 ? r : r + r * 0.18; return `${cx + Math.cos(ang) * rr},${cy + Math.sin(ang) * rr}`; }).join(' ');
  return <g><polygon points={pts} fill={c} stroke={NBK} strokeWidth={5} strokeLinejoin="round" /><circle cx={cx} cy={cy} r={r * 0.42} fill="#fff" stroke={NBK} strokeWidth={5} /></g>;
};
/* carte barrée (idée écartée) */
const Crossed: React.FC<{x: number; y: number; w: number; at: number; strike: number; l: string; fs?: number}> = ({x, y, w, at, strike, l, fs = 34}) => {
  const t = useT();
  if (t < at) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, zIndex: 6, transform: `scale(${sp(t, at)})`}}><div style={{...nb('#fff', 6), borderColor: NBK, padding: '20px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: '#8A93A3', textAlign: 'center'}}>{l}</div><DpStrike x={10} y={40} w={w - 20} at={strike} /></div>;
};

/* ═══ Boîte à outils « motion sur photos » (capsule 10 outils QHSE) ═══ */
const TO_GOLD = '#D4A017';
const Medal: React.FC<{x: number; y: number; r: number; at: number; c: string; ic: string; glow?: boolean; out?: number}> = ({x, y, r, at, c, ic, glow, out}) => {
  const t = useT();
  if (t < at || (out && t > out)) return null;
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: c, border: `8px solid ${NBK}`, zIndex: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.08, sp(t, at, 9, 11))})`, boxShadow: glow ? `0 0 ${40 + 30 * Math.abs(Math.sin(t * 5))}px ${c}` : undefined}}><Ico n={ic} size={r * 1.1} c="#fff" /></div>;
};
/* PH-1 — photo à effet d'entrée : iris, stores, tuiles, volet diagonal, rideau central, encre ; Ken Burns continu,
   reflet qui balaie, étiquette ; `out` = sortie inverse */
type PhMode = 'iris' | 'blinds' | 'tiles' | 'wipe' | 'shutter' | 'ink' | 'zoom';
const PicFX: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; mode?: PhMode; tag?: string; c?: string; out?: number; kb?: [number, number, number, number]; gray?: number; z?: number; rot?: number}> = ({src, x, y, w, h, at, mode = 'iris', tag, c = DP_B, out, kb = [1.12, 1.0, -20, 20], gray = 0, z = 6, rot = 0}) => {
  const t = useT();
  if (t < at - 0.02 || (out !== undefined && t > out + 0.5)) return null;
  const kIn = prog(t, at, at + 0.9, easeInOut);
  const kOut = out !== undefined ? prog(t, out, out + 0.5, easeIn) : 0;
  const k = kIn * (1 - kOut);
  const life = prog(t, at, at + 9, (v: number) => v);
  const scale = lerp(kb[0], kb[1], life), tx = lerp(kb[2], kb[3], life);
  const sweep = prog(t, at + 0.7, at + 1.6, easeInOut);
  const N = 8;
  let clip: string | undefined;
  let body: React.ReactNode = <Img src={PH(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale}) translateX(${tx}px)`, filter: `grayscale(${gray}) contrast(1.05) saturate(1.08)`}} />;
  if (mode === 'iris') clip = `circle(${k * 75}% at 50% 50%)`;
  if (mode === 'wipe') clip = `polygon(0 0, ${k * 200}% 0, ${k * 200 - 100}% 100%, 0 100%)`;
  if (mode === 'shutter') clip = `inset(0 ${50 - k * 50}% 0 ${50 - k * 50}%)`;
  if (mode === 'zoom') clip = `inset(${(1 - k) * 40}% ${(1 - k) * 40}% ${(1 - k) * 40}% ${(1 - k) * 40}% round 24px)`;
  if (mode === 'ink') clip = `circle(${k * 80}% at 20% 80%)`;
  if (mode === 'blinds') body = <>{Array.from({length: N}, (_, i) => { const kk = eo3((t - at - i * 0.06) / 0.5) * (1 - kOut); return <div key={i} style={{position: 'absolute', left: 0, top: (i * h) / N, width: w, height: h / N + 1, overflow: 'hidden', clipPath: `inset(0 ${(1 - kk) * 100}% 0 0)`}}><Img src={PH(src)} style={{position: 'absolute', left: tx, top: -(i * h) / N, width: w, height: h, objectFit: 'cover', transform: `scale(${scale})`, filter: `grayscale(${gray})`}} /></div>; })}</>;
  if (mode === 'tiles') body = <>{Array.from({length: 12}, (_, i) => { const cx = i % 4, cy = Math.floor(i / 4); const kk = eo3((t - at - (cx + cy) * 0.07) / 0.45) * (1 - kOut); return <div key={i} style={{position: 'absolute', left: (cx * w) / 4, top: (cy * h) / 3, width: w / 4 + 1, height: h / 3 + 1, overflow: 'hidden', transform: `perspective(700px) rotateY(${(1 - kk) * 90}deg)`, opacity: kk}}><Img src={PH(src)} style={{position: 'absolute', left: -(cx * w) / 4, top: -(cy * h) / 3, width: w, height: h, objectFit: 'cover', transform: `scale(${scale})`, filter: `grayscale(${gray})`}} /></div>; })}</>;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z, transform: `rotate(${rot}deg)`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `7px solid ${NBK}`, boxShadow: `9px 9px 0 ${c}`, clipPath: clip, background: '#222', opacity: mode === 'blinds' || mode === 'tiles' ? 1 : Math.min(1, k * 3)}}>
      {body}
      <div style={{position: 'absolute', top: 0, bottom: 0, width: w * 0.25, left: -w * 0.3 + sweep * w * 1.5, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.35), rgba(255,255,255,0))', transform: 'skewX(-18deg)'}} />
    </div>
    {tag && <div style={{position: 'absolute', left: 18, top: -24, zIndex: 2, opacity: prog(t, at + 0.5, at + 0.8) * (1 - kOut), transform: `translateY(${(1 - prog(t, at + 0.5, at + 0.8, easeOut)) * 20}px)`}}><span style={{...nb(c, 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff', whiteSpace: 'nowrap'}}>{tag}</span></div>}
  </div>;
};
/* PH-2 — scanner : photo en noir et blanc, barre lumineuse qui balaie et colorise, coins de visée, grille HUD */
const PhotoScan: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; dur?: number; tag?: string; c?: string; target?: [number, number, number]}> = ({src, x, y, w, h, at, dur = 3, tag, c = DP_R, target}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.5, easeOut);
  const sc = ((t - at) / dur) % 1;
  const ly = sc * h;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, opacity: k}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `7px solid ${NBK}`, boxShadow: `9px 9px 0 ${c}`}}>
      <Img src={PH(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) brightness(0.8)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: ly, overflow: 'hidden'}}><Img src={PH(src)} style={{position: 'absolute', left: 0, top: 0, width: w - 14, height: h - 14, objectFit: 'cover'}} /></div>
      <div style={{position: 'absolute', left: 0, top: ly - 3, width: '100%', height: 6, background: c, boxShadow: `0 0 30px 10px ${c}`}} />
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
    </div>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>{[[16, 16, 1, 1], [w - 16, 16, -1, 1], [16, h - 16, 1, -1], [w - 16, h - 16, -1, -1]].map(([cx, cy, sx, sy], i) => <path key={i} d={`M ${cx} ${cy + sy * 50} L ${cx} ${cy} L ${cx + sx * 50} ${cy}`} stroke="#fff" strokeWidth={6} fill="none" />)}
      {target && t > target[2] && <g transform={`translate(${target[0]} ${target[1]})`}>{[0, 1].map((i) => { const u = ((t - target[2]) * 1.2 + i / 2) % 1; return <circle key={i} r={40 + u * 60} fill="none" stroke={DP_R} strokeWidth={5} opacity={1 - u} />; })}<circle r={34} fill="none" stroke={DP_R} strokeWidth={6} /><line x1={-50} y1={0} x2={50} y2={0} stroke={DP_R} strokeWidth={4} /><line x1={0} y1={-50} x2={0} y2={50} stroke={DP_R} strokeWidth={4} /></g>}
    </svg>
    {tag && <div style={{position: 'absolute', left: 18, top: -24}}><span style={{...nb(c, 5), borderColor: NBK, padding: '6px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#fff'}}>{tag}</span></div>}
  </div>;
};
/* PH-3 — loupe : lentille ronde qui se promène et grossit la photo (microscope) */
const PhotoLoupe: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; zoom?: number; tag?: string; c?: string}> = ({src, x, y, w, h, at, zoom = 2.4, tag, c = DP_V}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.6, easeOut);
  const u = t - at;
  const lx = w / 2 + Math.cos(u * 0.9) * w * 0.28, ly = h / 2 + Math.sin(u * 1.3) * h * 0.22;
  const R = 130;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, opacity: k}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `7px solid ${NBK}`, boxShadow: `9px 9px 0 ${c}`}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7) saturate(0.8)'}} /></div>
    <div style={{position: 'absolute', left: lx - R, top: ly - R, width: R * 2, height: R * 2, borderRadius: R, overflow: 'hidden', border: `10px solid ${NBK}`, boxShadow: `0 0 0 6px #fff, 0 20px 40px rgba(0,0,0,0.4)`, transform: `scale(${k})`}}>
      <Img src={PH(src)} style={{position: 'absolute', left: -lx * zoom + R, top: -ly * zoom + R, width: w * zoom, height: h * zoom, objectFit: 'cover'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), rgba(255,255,255,0) 45%)'}} />
    </div>
    <div style={{position: 'absolute', left: lx + R * 0.62, top: ly + R * 0.62, width: 40, height: 150, background: NBK, borderRadius: 20, transform: 'rotate(-45deg)', transformOrigin: '20px 0', opacity: k}} />
    {tag && <div style={{position: 'absolute', left: 18, top: -24}}><span style={{...nb(c, 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff'}}>{tag}</span></div>}
  </div>;
};
/* PH-4 — polaroïds qui tombent, tournent et s'empilent */
const Polaroids: React.FC<{items: [string, string, number][]; x0: number; y0: number; gap?: number; w?: number}> = ({items, x0, y0, gap = 300, w = 300}) => {
  const t = useT();
  return <>{items.map(([src, l, a], i) => { if (t < a) return null; const u = Math.min(1.04, sp(t, a, 8, 10)); const rot = [-7, 5, -3, 8, -5][i % 5]; return <div key={src + i} style={{position: 'absolute', left: x0 + i * gap, top: y0 - (1 - Math.min(1, u)) * 500, width: w, zIndex: 6 + i, transform: `rotate(${rot * Math.min(1, u) + (1 - Math.min(1, u)) * 40}deg)`, background: '#fff', padding: '14px 14px 60px', border: `5px solid ${NBK}`, boxShadow: '8px 12px 0 rgba(0,0,0,0.25)'}}><div style={{width: '100%', height: w * 0.8, overflow: 'hidden', background: '#ddd'}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.1 * prog(t, a, a + 6)})`}} /></div><div style={{position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center', fontFamily: handFont, fontSize: 30, color: INK}}>{l}</div></div>; })}</>;
};
/* PH-5 — comparateur avant / après : curseur qui glisse entre deux photos */
const PhotoCompare: React.FC<{a: string; b: string; la: string; lb: string; x: number; y: number; w: number; h: number; at: number; slide: [number, number]}> = ({a, b, la, lb, x, y, w, h, at, slide}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.6, easeOut);
  const p = lerp(0.88, 0.12, prog(t, slide[0], slide[1], easeInOut)) + Math.sin(t * 2) * 0.01;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, opacity: k, transform: `scale(${lerp(0.9, 1, k)})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `7px solid ${NBK}`, boxShadow: `9px 9px 0 ${DP_V}`}}>
      <Img src={PH(b)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: `${p * 100}%`, height: '100%', overflow: 'hidden'}}><Img src={PH(a)} style={{position: 'absolute', left: 0, top: 0, width: w - 14, height: h - 14, objectFit: 'cover', filter: 'sepia(0.6) grayscale(0.4)'}} /></div>
      <div style={{position: 'absolute', left: `${p * 100}%`, top: 0, width: 8, height: '100%', background: '#fff', transform: 'translateX(-4px)', boxShadow: '0 0 20px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: `${p * 100}%`, top: '50%', width: 70, height: 70, borderRadius: 35, background: '#fff', border: `5px solid ${NBK}`, transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: NBK}}>⇄</div>
    </div>
    <div style={{position: 'absolute', left: 18, top: -24}}><span style={{...nb('#8A6A3A', 5), borderColor: NBK, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: '#fff'}}>{la}</span></div>
    <div style={{position: 'absolute', right: 18, top: -24}}><span style={{...nb(DP_G, 5), borderColor: NBK, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: '#fff'}}>{lb}</span></div>
  </div>;
};
/* PH-6 — radar : balayage circulaire sur la photo, échos qui s'allument */
const PhotoRadar: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; tag?: string}> = ({src, x, y, w, h, at, tag}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.6, easeOut);
  const ang = (t - at) * 2.2;
  const cx = w / 2, cy = h / 2, R = Math.hypot(w, h) / 2;
  const blips = [[0.25, 0.3], [0.7, 0.35], [0.6, 0.75], [0.3, 0.7], [0.82, 0.6]];
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, opacity: k}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `7px solid ${NBK}`, boxShadow: `9px 9px 0 ${DP_T}`}}>
      <Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) hue-rotate(-10deg)'}} />
      <div style={{position: 'absolute', inset: 0, background: `conic-gradient(from ${(ang * 180) / Math.PI}deg at 50% 50%, rgba(20,163,163,0.55), rgba(20,163,163,0) 60deg, rgba(20,163,163,0) 360deg)`}} />
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>{[0.25, 0.5, 0.75, 1].map((f) => <circle key={f} cx={cx} cy={cy} r={R * f * 0.7} fill="none" stroke="rgba(120,255,240,0.5)" strokeWidth={2} />)}<line x1={cx} y1={cy} x2={cx + Math.cos(ang) * R} y2={cy + Math.sin(ang) * R} stroke="#7FFFF0" strokeWidth={4} />
        {blips.map(([bx, by], i) => { const ba = Math.atan2(by * h - cy, bx * w - cx); const d = ((ang - ba) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2); const on = d < 1.6 && t > at + 0.5; return <circle key={i} cx={bx * w} cy={by * h} r={on ? 14 - d * 6 : 4} fill="#7FFFF0" opacity={on ? 1 - d / 1.6 : 0.3} />; })}
      </svg>
    </div>
    {tag && <div style={{position: 'absolute', left: 18, top: -24}}><span style={{...nb(DP_T, 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff'}}>{tag}</span></div>}
  </div>;
};
/* PH-7 — carte photo en 3D qui bascule, reflet métal */
const PhotoTilt: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; tag?: string; c?: string; lift?: number}> = ({src, x, y, w, h, at, tag, c = DP_B, lift}) => {
  const t = useT();
  if (t < at) return null;
  const k = eo3((t - at) / 0.8);
  const ry = Math.sin((t - at) * 0.8) * 10 * k + (1 - k) * 70, rx = Math.cos((t - at) * 0.6) * 6 * k;
  const lf = lift !== undefined ? prog(t, lift, lift + 0.8, easeInOut) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, perspective: 1200}}>
    <div style={{position: 'absolute', inset: 0, transform: `rotateY(${ry}deg) rotateX(${rx - lf * 55}deg)`, transformOrigin: lf > 0 ? '50% 0%' : '50% 50%', borderRadius: 22, overflow: 'hidden', border: `7px solid ${NBK}`, boxShadow: `12px 16px 0 ${c}`, opacity: k}}>
      <Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${110 + ry * 3}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 70%)`}} />
    </div>
    {tag && <div style={{position: 'absolute', left: 18, top: -24}}><span style={{...nb(c, 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff'}}>{tag}</span></div>}
  </div>;
};
/* PH-8 — photo qui se fend en bandes et s'effondre */
const PhotoShatter: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; crash: number; c?: string}> = ({src, x, y, w, h, at, crash, c = DP_R}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.5, easeOut);
  const N = 6;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 6, opacity: k}}>{Array.from({length: N}, (_, i) => { const f = prog(t, crash + i * 0.06, crash + 0.9 + i * 0.06, easeIn); return <div key={i} style={{position: 'absolute', left: (i * w) / N, top: 0, width: w / N + 1, height: h, overflow: 'hidden', transform: `translateY(${f * (380 + i * 40)}px) rotate(${f * (i % 2 ? 24 : -20)}deg)`, opacity: 1 - f, borderLeft: i && t > crash ? `3px solid ${NBK}` : undefined}}><Img src={PH(src)} style={{position: 'absolute', left: -(i * w) / N, top: 0, width: w, height: h, objectFit: 'cover', filter: t > crash ? 'saturate(1.4) contrast(1.2)' : undefined}} /></div>; })}
    <div style={{position: 'absolute', inset: 0, border: `7px solid ${NBK}`, borderRadius: 4, boxShadow: `9px 9px 0 ${c}`, opacity: 1 - prog(t, crash, crash + 0.2)}} /></div>;
};
/* PH-9 — mur de photos : grille qui se retourne carte par carte */
const PhotoWall: React.FC<{srcs: string[]; x: number; y: number; w: number; h: number; cols: number; at: number; step?: number; hl?: [number, number][]}> = ({srcs, x, y, w, h, cols, at, step = 0.12, hl = []}) => {
  const t = useT();
  if (t < at) return null;
  const rows = Math.ceil(srcs.length / cols), cw = (w - (cols - 1) * 14) / cols, ch = (h - (rows - 1) * 14) / rows;
  return <>{srcs.map((s0, i) => { const a = at + i * step; const kk = eo3((t - a) / 0.5); const lit = hl.find(([j, ta]) => j === i && t >= ta); return <div key={i} style={{position: 'absolute', left: x + (i % cols) * (cw + 14), top: y + Math.floor(i / cols) * (ch + 14), width: cw, height: ch, zIndex: lit ? 8 : 6, transform: `perspective(800px) rotateY(${(1 - kk) * 180}deg) scale(${lit ? 1.08 : 1})`, opacity: kk > 0.01 ? 1 : 0, borderRadius: 14, overflow: 'hidden', border: `5px solid ${lit ? TO_GOLD : NBK}`, boxShadow: lit ? `0 0 30px ${TO_GOLD}` : '5px 5px 0 rgba(0,0,0,0.25)'}}><Img src={PH(s0)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 + Math.sin(t * 0.5 + i) * 0.04})`, filter: lit || !hl.length ? undefined : 'grayscale(0.7) brightness(0.85)'}} /></div>; })}</>;
};
/* PH-10 — anneau de photos qui tourne, reliées par un réseau lumineux */
const PhotoRing: React.FC<{srcs: string[]; cx: number; cy: number; r: number; at: number; links?: number; flow?: [number, number][]; nums?: boolean}> = ({srcs, cx, cy, r, at, links, flow = [], nums = true}) => {
  const t = useT();
  if (t < at) return null;
  const n = srcs.length;
  const rot = (t - at) * 0.12;
  const pos = srcs.map((_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2 + rot; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const lk = links !== undefined ? prog(t, links, links + 1.2, easeOut) : 0;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 5}}>
      {lk > 0 && pos.map(([x1, y1], i) => pos.slice(i + 1).map(([x2, y2], j) => (i + j) % 3 === 0 ? <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={TO_GOLD} strokeWidth={3} opacity={0.5 * lk} /> : null))}
      {flow.map(([i, ta], q) => { if (t < ta || q === 0) return null; const [x1, y1] = pos[flow[q - 1][0]], [x2, y2] = pos[i]; const u = Math.min(1, (t - ta) / 0.6); return <g key={q}><line x1={x1} y1={y1} x2={lerp(x1, x2, u)} y2={lerp(y1, y2, u)} stroke={DP_R} strokeWidth={10} strokeLinecap="round" />{u < 1 && <circle cx={lerp(x1, x2, u)} cy={lerp(y1, y2, u)} r={14} fill={TO_GOLD} stroke={NBK} strokeWidth={3} />}</g>; })}
    </svg>
    {srcs.map((s0, i) => { const [x, y] = pos[i]; const a = at + i * 0.1; const kk = Math.min(1.06, sp(t, a, 9, 11)); const on = flow.some(([j, ta]) => j === i && t >= ta); return <div key={i} style={{position: 'absolute', left: x - 75, top: y - 75, width: 150, height: 150, borderRadius: 75, overflow: 'hidden', zIndex: on ? 8 : 6, border: `6px solid ${on ? DP_R : NBK}`, transform: `scale(${kk * (on ? 1.15 : 1)})`, boxShadow: on ? `0 0 30px ${DP_R}` : undefined}}><Img src={PH(s0)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />{nums && <div style={{position: 'absolute', right: 6, bottom: 6, width: 40, height: 40, borderRadius: 20, background: TO_GOLD, border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 20, color: NBK}}>{i + 1}</div>}</div>; })}
  </>;
};
/* PH-11 — pile de photos en parallaxe (trois plans à vitesses différentes) */
const PhotoDeck: React.FC<{srcs: string[]; at: number; y: number}> = ({srcs, at, y}) => {
  const t = useT();
  if (t < at) return null;
  const u = t - at;
  return <>{srcs.map((s0, i) => { const k = eo3((u - i * 0.25) / 0.7); const dx = (i - 1) * 260 + Math.sin(u * 0.6 + i) * (20 + i * 10); return <div key={i} style={{position: 'absolute', left: 540 - 220 + dx * k, top: y + i * 40 - (1 - k) * 200, width: 440, height: 300, zIndex: 6 + i, transform: `rotate(${(i - 1) * 6 * k}deg)`, opacity: k, borderRadius: 18, overflow: 'hidden', border: `6px solid ${NBK}`, boxShadow: '10px 14px 0 rgba(0,0,0,0.25)'}}><Img src={PH(s0)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.08 * Math.min(1, u / 6)})`}} /></div>; })}</>;
};
/* bandeau « OUTIL n / 10 » */
const ToolBanner: React.FC<{n: number; l: string; at: number; y?: number; out?: number; c?: string; kind?: string; of?: number}> = ({n, l, at, y = 1200, out, c = DP_B, kind = 'OUTIL', of = 10}) => {
  const t = useT();
  if (t < at || (out && t > out)) return null;
  const k = eo3((t - at) / 0.5);
  const sweep = prog(t, at + 0.3, at + 1.1, easeInOut);
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 9, transform: `translateY(${(1 - k) * 80}px)`, opacity: k}}>
    <div style={{...nb('#1B1B1B', 8), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, display: 'flex', alignItems: 'center', gap: 20, padding: '14px 22px', overflow: 'hidden', position: 'relative'}}>
      <div style={{width: 84, height: 84, borderRadius: 42, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 42, color: '#fff', flexShrink: 0, transform: `rotate(${(1 - k) * -180}deg)`}}>{n}</div>
      <div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#FFD966', letterSpacing: 3}}>{kind} · {n} / {of}</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 34 ? 30 : 36, color: '#fff', lineHeight: 1.1}}>{l}</div></div>
      <div style={{position: 'absolute', top: 0, bottom: 0, width: 120, left: -160 + sweep * 1200, background: 'linear-gradient(90deg, rgba(255,217,102,0), rgba(255,217,102,0.35), rgba(255,217,102,0))', transform: 'skewX(-20deg)'}} />
    </div></div>;
};
/* réseau nerveux : impulsions lumineuses le long de lignes */
const NerveNet: React.FC<{at: number; y0: number; y1: number}> = ({at, y0, y1}) => {
  const t = useT();
  if (t < at) return null;
  const ps: [number, number][] = Array.from({length: 9}, (_, i) => [140 + random(`nn${i}`) * 800, y0 + random(`nm${i}`) * (y1 - y0)]);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7, pointerEvents: 'none'}}>
    {ps.map(([x1, y1_], i) => ps.slice(i + 1, i + 3).map(([x2, y2], j) => { const u = ((t - at) * 0.9 + i * 0.2 + j * 0.3) % 1; return <g key={`${i}${j}`}><line x1={x1} y1={y1_} x2={x2} y2={y2} stroke="rgba(255,217,102,0.8)" strokeWidth={3} strokeDasharray="6 8" /><circle cx={lerp(x1, x2, u)} cy={lerp(y1_, y2, u)} r={8} fill="#FFD966" /></g>; }))}
    {ps.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10 + 3 * Math.sin(t * 4 + i)} fill={TO_GOLD} stroke={NBK} strokeWidth={3} />)}
  </svg>;
};
/* chaîne dont le maillon faible casse */
const WeakChain: React.FC<{at: number; brk: number; y: number}> = ({at, brk, y}) => {
  const t = useT();
  if (t < at) return null;
  const b = prog(t, brk, brk + 0.5, easeOut);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 6}}>{Array.from({length: 7}, (_, i) => { const weak = i === 4; const x = 180 + i * 120; const dx = weak ? 0 : (i > 4 ? b * 60 : i < 4 ? -b * 20 : 0); const dy = i > 4 ? b * b * 200 : 0; return <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${i % 2 ? 0 : 0})`} opacity={prog(t, at + i * 0.08, at + i * 0.08 + 0.2)}><rect x={-70} y={-36} width={140} height={72} rx={36} fill="none" stroke={weak ? (b > 0 ? DP_R : '#B9A57A') : '#6B7480'} strokeWidth={22} strokeDasharray={weak && b > 0 ? `${200 - b * 120} 40` : undefined} /></g>; })}</svg>;
};


/* ═══ Outils propres à la capsule « coordonnateur HSE » ═══ */
/* carte-verbe : grande tuile icône + mot qui surgit (ressort), sous-titre */
const VerbCard: React.FC<{x: number; y: number; w: number; at: number; c: string; ic: string; l: string; sub?: string}> = ({x, y, w, at, c, ic, l, sub}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.06, sp(t, at, 9, 11));
  return <div style={{position: 'absolute', left: x, top: y, width: w, zIndex: 8, transform: `scale(${k}) rotate(${(1 - Math.min(1, k)) * -12}deg)`}}>
    <div style={{...nb(c, 7), borderColor: NBK, boxShadow: `7px 7px 0 ${NBK}`, padding: '16px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
      <Ico n={ic} size={64} c="#fff" />
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: '#fff'}}>{l}</div>
      {sub && <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, color: '#FFE9A8', letterSpacing: 2}}>{sub}</div>}
    </div>
  </div>;
};
/* pont : arche qui se trace entre deux piles, tablier qui s'allume */
const Bridge: React.FC<{x0: number; x1: number; y: number; at: number}> = ({x0, x1, y, at}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 1.0, easeInOut);
  const L = x1 - x0, mid = (x0 + x1) / 2, H = 160;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}>
    <path d={`M ${x0} ${y} Q ${mid} ${y - H * 2} ${x1} ${y}`} fill="none" stroke={TO_GOLD} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    <line x1={x0} y1={y} x2={lerp(x0, x1, k)} y2={y} stroke={NBK} strokeWidth={12} strokeLinecap="round" />
    {Array.from({length: 9}, (_, i) => { const u = (i + 1) / 10; if (u > k) return null; const xx = x0 + L * u; const yy = y - 4 * H * u * (1 - u) * 1; return <line key={i} x1={xx} y1={y} x2={xx} y2={yy} stroke={NBK} strokeWidth={5} />; })}
    {k >= 1 && [0, 1, 2].map((i) => { const u = ((t - at - 1) * 0.6 + i / 3) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={y - 14} r={10} fill={DP_G} stroke={NBK} strokeWidth={3} />; })}
  </svg>;
};
/* calendrier d'inspection : grille qui se dessine, cases ciblées qui s'allument puis se cochent */
const InspCal: React.FC<{x: number; y: number; at: number; done: number}> = ({x, y, at, done}) => {
  const t = useT();
  if (t < at) return null;
  const tg = [1, 4, 8, 10, 13];
  return <div style={{position: 'absolute', left: x, top: y, width: 760, zIndex: 7, opacity: prog(t, at, at + 0.3), transform: `translateY(${(1 - eo3((t - at) / 0.5)) * 40}px)`}}>
    <div style={{...nb('#fff', 6), borderColor: NBK, boxShadow: `7px 7px 0 ${DP_B}`, overflow: 'hidden'}}>
      <div style={{background: DP_B, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 26, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 10}}><Ico n="CalendarDays" size={30} c="#fff" />Calendrier d'inspection</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, padding: 12}}>{Array.from({length: 15}, (_, i) => { const a = at + 0.2 + i * 0.04; const on = tg.includes(i) && t > at + 0.6 + tg.indexOf(i) * 0.15; const ok = on && t > done + tg.indexOf(i) * 0.15; return <div key={i} style={{height: 46, borderRadius: 8, border: `3px solid ${on ? DP_B : '#C9C1A6'}`, background: ok ? DP_G : on ? '#DCE7FF' : '#F6F2E4', opacity: prog(t, a, a + 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ok ? <Ico n="Check" size={28} c="#fff" /> : on ? <Ico n="Target" size={26} c={DP_B} /> : null}</div>; })}</div>
    </div></div>;
};
/* balance anticipation / réaction */
const Scale2: React.FC<{at: number; y: number; tilt: [number, number][]}> = ({at, y, tilt}) => {
  const t = useT();
  if (t < at) return null;
  let a = 0; tilt.forEach(([ta, v]) => { a = lerp(a, v, prog(t, ta, ta + 0.6, easeInOut)); });
  a += Math.sin(t * 2.2) * 1.2;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7, opacity: prog(t, at, at + 0.3)}}>
    <path d={`M 500 ${y + 120} L 540 ${y} L 580 ${y + 120} Z`} fill={NBK} />
    <g transform={`translate(540 ${y}) rotate(${a})`}><rect x={-400} y={-8} width={800} height={16} rx={8} fill={NBK} /><circle r={20} fill={TO_GOLD} stroke={NBK} strokeWidth={5} /></g>
  </svg>;
};
/* flux de données : points qui convergent vers un entonnoir de consolidation */
const DataFlow: React.FC<{at: number; merge: number; y0: number; y1: number}> = ({at, merge, y0, y1}) => {
  const t = useT();
  if (t < at) return null;
  const m = prog(t, merge, merge + 1.0, easeInOut);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}>
    <path d={`M 360 ${y1 - 120} L 720 ${y1 - 120} L 600 ${y1} L 480 ${y1} Z`} fill={DP_V} stroke={NBK} strokeWidth={5} opacity={0.15 + 0.85 * m} />
    {Array.from({length: 46}, (_, i) => { const sx = 120 + random(`df${i}`) * 840; const sy = y0 + random(`dg${i}`) * 80; const u = ((t - at) * 0.5 + random(`dh${i}`)) % 1; const tx = lerp(sx, 540, m * u), ty = lerp(sy, y1 - 60, u); return <rect key={i} x={tx - 9} y={ty - 9} width={18} height={18} rx={4} fill={[DP_B, DP_O, DP_G, DP_T][i % 4]} opacity={prog(t, at + i * 0.02, at + i * 0.02 + 0.2) * (1 - u * 0.3)} />; })}
  </svg>;
};
/* cycle ininterrompu : trois nœuds reliés par une flèche circulaire qui tourne */
const Cycle3: React.FC<{cx: number; cy: number; r: number; at: number; nodes: [string, string, string][]}> = ({cx, cy, r, at, nodes}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 0.8, easeOut), rot = (t - at) * 40;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}><g transform={`rotate(${rot} ${cx} ${cy})`}><circle cx={cx} cy={cy} r={r} fill="none" stroke={TO_GOLD} strokeWidth={12} strokeDasharray="60 26" opacity={k} />{[0, 120, 240].map((d) => { const a = (d * Math.PI) / 180; return <path key={d} d={`M ${cx + Math.cos(a) * r - 18} ${cy + Math.sin(a) * r - 14} l 30 14 l -30 14 z`} fill={NBK} transform={`rotate(${d + 90} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r})`} opacity={k} />; })}</g></svg>
    {nodes.map(([l, ic, c], i) => { const a = (i / 3) * Math.PI * 2 - Math.PI / 2; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const kk = Math.min(1.06, sp(t, at + i * 0.2, 9, 11)); return <div key={l} style={{position: 'absolute', left: x - 90, top: y - 60, width: 180, zIndex: 8, transform: `scale(${kk})`}}><div style={{...nb(c, 5), borderColor: NBK, padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}><Ico n={ic} size={40} c="#fff" /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: '#fff'}}>{l}</span></div></div>; })}
  </>;
};
/* pyramide des 4 niveaux : chaque étage se construit puis reçoit sa photo et son rôle */
const Pyramid: React.FC<{at: number; rows: [string, string, string, string, number][]; hl?: [number, number]; links?: number}> = ({at, rows, hl, links}) => {
  const t = useT();
  if (t < at) return null;
  const H = 172, gap = 12, yb = 1290;
  return <>{rows.map(([src, l, sub, c, a], i) => {
    const w = 960 - i * 110, x = 540 - w / 2, y = yb - (i + 1) * H - i * gap;
    const shell = eo3((t - at - i * 0.15) / 0.5);
    const fill = prog(t, a, a + 0.6, easeOut);
    const lit = hl && i === hl[0] && t > hl[1];
    return <div key={i} style={{position: 'absolute', left: x, top: y + (1 - shell) * 60, width: w, height: H, zIndex: 7, opacity: shell}}>
      <div style={{position: 'absolute', inset: 0, ...nb(fill > 0 ? '#fff' : '#F4EFDC', 6), borderColor: lit ? TO_GOLD : NBK, boxShadow: lit ? `0 0 ${30 + 14 * Math.sin(t * 5)}px ${TO_GOLD}` : `6px 6px 0 ${c}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: c}} />
        {fill > 0 && <div style={{position: 'absolute', left: 26, top: 14, width: H - 28, height: H - 28, borderRadius: (H - 28) / 2, overflow: 'hidden', border: `5px solid ${c}`, transform: `scale(${Math.min(1.05, sp(t, a, 10, 11))})`}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>}
        {fill > 0 && <div style={{position: 'absolute', left: H + 20, top: 30, right: 16, clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)`}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: c}}>{l}</div><div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 24, color: INK, marginTop: 6}}>{sub}</div></div>}
        <div style={{position: 'absolute', right: 16, top: 12, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#9A916F'}}>NIVEAU {i + 1}</div>
      </div>
      {links !== undefined && i === 2 && t > links && <svg width={w + 200} height={H + 200} style={{position: 'absolute', left: -100, top: -100, overflow: 'visible'}}>{[0, 1, 2].map((j) => { const u = ((t - links) * 0.8 + j / 3) % 1; return <circle key={j} cx={100 + u * w} cy={100 + H + gap / 2 + 6} r={9} fill={TO_GOLD} stroke={NBK} strokeWidth={3} />; })}</svg>}
    </div>;
  })}</>;
};
/* quatre compartiments verrouillés */
const Compartments: React.FC<{at: number; lock: number; items: [string, string, string][]}> = ({at, lock, items}) => {
  const t = useT();
  if (t < at) return null;
  return <>{items.map(([src, l, c], i) => { const x = 90 + (i % 2) * 460, y = 480 + Math.floor(i / 2) * 330; const k = eo3((t - at - i * 0.12) / 0.5); const lk = prog(t, lock + i * 0.1, lock + i * 0.1 + 0.3, easeOut); return <div key={i} style={{position: 'absolute', left: x, top: y, width: 440, height: 310, zIndex: 7, opacity: k, transform: `scale(${lerp(0.85, 1, k)})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: `7px solid ${lk > 0.5 ? c : NBK}`, boxShadow: `7px 7px 0 ${c}`}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '10px 14px', background: 'linear-gradient(0deg, rgba(11,18,32,0.85), rgba(11,18,32,0))', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}>{l}</div></div>
    {lk > 0 && <div style={{position: 'absolute', right: -14, top: -14, width: 64, height: 64, borderRadius: 32, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.1, sp(t, lock + i * 0.1, 10, 10))})`}}><Ico n="Lock" size={34} c="#fff" /></div>}
  </div>; })}</>;
};


/* ═══ Outils propres à la capsule « critères QHSE via le SMI » ═══ */
/* fil des 7 étapes : pastilles reliées, chaque étape s'allume quand elle est prononcée */
const StepTrack: React.FC<{y: number; at: number; end: number; steps: [string, number][]}> = ({y, at, end, steps}) => {
  const t = useT();
  if (t < at || t > end) return null;
  const k = prog(t, at, at + 0.5, easeOut) * (1 - prog(t, end - 0.4, end));
  const n = steps.length, x0 = 110, x1 = 970, dx = (x1 - x0) / (n - 1);
  const cur = steps.reduce((acc, [, a], i) => (t >= a ? i : acc), -1);
  const fillX = cur < 0 ? x0 : x0 + cur * dx;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 110, zIndex: 8, opacity: k}}>
    <svg width={1080} height={110} style={{position: 'absolute', left: 0, top: 0}}><line x1={x0} y1={40} x2={x1} y2={40} stroke="#CFC6A6" strokeWidth={10} strokeLinecap="round" /><line x1={x0} y1={40} x2={fillX} y2={40} stroke={TO_GOLD} strokeWidth={10} strokeLinecap="round" /></svg>
    {steps.map(([l, a], i) => { const on = t >= a; const here = i === cur; const s = here ? 1 + 0.12 * Math.abs(Math.sin((t - a) * 4)) * Math.max(0, 1 - (t - a) / 1.5) : 1; return <div key={i} style={{position: 'absolute', left: x0 + i * dx - 60, top: 6, width: 120, textAlign: 'center'}}>
      <div style={{margin: '0 auto', width: 68, height: 68, borderRadius: 34, background: on ? (here ? TO_GOLD : DP_G) : '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: on ? '#fff' : '#9A916F', transform: `scale(${s})`, boxShadow: here ? `0 0 24px ${TO_GOLD}` : undefined}}>{on && !here ? <Ico n="Check" size={32} c="#fff" /> : i + 1}</div>
      <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 15, color: on ? INK : '#9A916F', marginTop: 4, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </div>;
};
/* orbite des variables stratégiques autour d'une photo ronde */
const VarOrbit: React.FC<{src: string; at: number; cx: number; cy: number; R: number; items: [string, string, string, number][]}> = ({src, at, cx, cy, R, items}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.05, sp(t, at, 9, 11));
  const rot = (t - at) * 0.08;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 6}}><circle cx={cx} cy={cy} r={R} fill="none" stroke={TO_GOLD} strokeWidth={4} strokeDasharray="12 14" opacity={0.7} transform={`rotate(${(t - at) * 12} ${cx} ${cy})`} />
      {items.map(([, , , a], i) => { if (t < a) return null; const ang = (i / items.length) * Math.PI * 2 - Math.PI / 2 + rot; return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(ang) * R * prog(t, a, a + 0.4)} y2={cy + Math.sin(ang) * R * prog(t, a, a + 0.4)} stroke={NBK} strokeWidth={3} strokeDasharray="6 8" />; })}
    </svg>
    <div style={{position: 'absolute', left: cx - 150, top: cy - 150, width: 300, height: 300, borderRadius: 150, overflow: 'hidden', border: `8px solid ${NBK}`, boxShadow: `0 0 0 8px ${TO_GOLD}`, zIndex: 7, transform: `scale(${k})`}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.1 * prog(t, at, at + 10)})`}} /></div>
    {items.map(([l, ic, c, a], i) => { if (t < a) return null; const ang = (i / items.length) * Math.PI * 2 - Math.PI / 2 + rot; const kk = Math.min(1.08, sp(t, a, 9, 10)); return <div key={l} style={{position: 'absolute', left: cx + Math.cos(ang) * R - 130, top: cy + Math.sin(ang) * R - 32, width: 260, display: 'flex', justifyContent: 'center', zIndex: 8, transform: `scale(${kk})`}}><span style={{...nb(c, 5), borderColor: NBK, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 8, fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: '#fff', whiteSpace: 'nowrap'}}><Ico n={ic} size={26} c="#fff" />{l}</span></div>; })}
  </>;
};
/* absorption : photos rondes des politiques qui convergent vers le noyau « SMI » */
const Absorb: React.FC<{at: number; pull: number; cx: number; cy: number; items: [string, string, string][]; lab?: string; sub?: string; fs?: number}> = ({at, pull, cx, cy, items, lab = 'SMI', sub = 'STRUCTURE UNIFIÉE', fs = 70}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, pull, pull + 1.4, easeInOut);
  const core = 120 + 40 * p + 6 * Math.sin(t * 3);
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 6}}>{[0, 1, 2].map((i) => { const u = ((t - at) * 0.7 + i / 3) % 1; return <circle key={i} cx={cx} cy={cy} r={core + u * 200} fill="none" stroke={TO_GOLD} strokeWidth={4} opacity={(1 - u) * 0.6} />; })}</svg>
    <div style={{position: 'absolute', left: cx - core, top: cy - core, width: core * 2, height: core * 2, borderRadius: core, background: `radial-gradient(circle at 35% 30%, #2C6BEA, ${NAVY})`, border: `8px solid ${NBK}`, zIndex: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.05, sp(t, at, 9, 11))})`}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs + 20 * p, color: '#fff', letterSpacing: 4}}>{lab}</div>{p > 0.5 && <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, color: '#FFD966', letterSpacing: 2, opacity: prog(t, pull + 0.7, pull + 1.1)}}>{sub}</div>}</div>
    {items.map(([src, l, c], i) => { const a0 = (i / items.length) * Math.PI * 2 - Math.PI / 4 + (t - at) * 0.2 * (1 - p); const R = lerp(265, 0, p); const sz = lerp(170, 60, p); const kk = Math.min(1.05, sp(t, at + 0.2 + i * 0.15, 9, 11)); return <div key={i} style={{position: 'absolute', left: cx + Math.cos(a0) * R - sz / 2, top: cy + Math.sin(a0) * R - sz / 2, width: sz, height: sz, zIndex: 7, opacity: 1 - prog(t, pull + 1.1, pull + 1.4), transform: `scale(${kk})`}}>
      <div style={{width: '100%', height: '100%', borderRadius: sz / 2, overflow: 'hidden', border: `6px solid ${c}`}}><Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
      {p < 0.3 && <div style={{position: 'absolute', left: -40, right: -40, top: sz + 4, textAlign: 'center'}}><span style={{...nb(c, 4), borderColor: NBK, padding: '3px 10px', fontFamily: sansFont, fontWeight: 900, fontSize: 20, color: '#fff'}}>{l}</span></div>}
    </div>; })}
  </>;
};
/* boucle à N nœuds (observer, ajuster, optimiser, recommencer) */
const LoopN: React.FC<{cx: number; cy: number; r: number; at: number; nodes: [string, string, string, number][]}> = ({cx, cy, r, at, nodes}) => {
  const t = useT();
  if (t < at) return null;
  const n = nodes.length, rot = (t - at) * 50;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}><g transform={`rotate(${rot} ${cx} ${cy})`}><circle cx={cx} cy={cy} r={r} fill="none" stroke={TO_GOLD} strokeWidth={12} strokeDasharray="70 24" />{Array.from({length: n}, (_, i) => { const d = (i * 360) / n + 45; const a = (d * Math.PI) / 180; return <path key={i} d={`M ${cx + Math.cos(a) * r - 18} ${cy + Math.sin(a) * r - 14} l 30 14 l -30 14 z`} fill={NBK} transform={`rotate(${d + 90} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r})`} />; })}</g></svg>
    {nodes.map(([l, ic, c, a], i) => { if (t < a) return null; const ang = (i / n) * Math.PI * 2 - Math.PI / 2; const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r; const kk = Math.min(1.08, sp(t, a, 9, 10)); return <div key={l} style={{position: 'absolute', left: x - 95, top: y - 60, width: 190, zIndex: 8, transform: `scale(${kk})`}}><div style={{...nb(c, 5), borderColor: NBK, padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}><Ico n={ic} size={40} c="#fff" /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: '#fff'}}>{l}</span></div></div>; })}
  </>;
};
/* « OU » entre deux options */
const OrBadge: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const t = useT();
  if (t < at) return null;
  return <div style={{position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110, borderRadius: 55, background: NBK, border: `6px solid ${TO_GOLD}`, zIndex: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: TO_GOLD, transform: `scale(${Math.min(1.1, sp(t, at, 10, 10))}) rotate(${(1 - Math.min(1, sp(t, at, 10, 10))) * 180}deg)`}}>OU</div>;
};


const lerpC = (a: string, b: string, k: number) => { const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`; };

/* ═══ Kit « rubalise » : bandeau de référence normative + transitions ruban / barrière / ruban qui se déroule ═══ */
const TP_R = '#D7263D';
const TP_STRIPES = (w: number, a = 45) => `repeating-linear-gradient(${a}deg, ${TP_R} 0 ${w}px, #FFFFFF ${w}px ${w * 2}px)`;
/* R-1 — bandeau de référence normative : « ISO 45001 § 6.1.2 » qui glisse depuis la gauche, liseré rubalise, puis repart */
const NormRef: React.FC<{at: number; dur?: number; l: string; sub?: string; y?: number}> = ({at, dur = 4.5, l, sub, y = 1250}) => {
  const t = useT();
  if (t < at || t > at + dur + 0.6) return null;
  const k = eo3((t - at) / 0.5) * (1 - prog(t, at + dur, at + dur + 0.5, easeIn));
  const sweep = prog(t, at + 0.4, at + 1.2, easeInOut);
  return <div style={{position: 'absolute', left: 50 - (1 - k) * 700, top: y, zIndex: 72, display: 'flex', alignItems: 'stretch', filter: 'drop-shadow(5px 5px 0 rgba(0,0,0,0.35))'}}>
    <div style={{width: 18, background: TP_STRIPES(9), borderRadius: '10px 0 0 10px', border: `3px solid ${NBK}`, borderRight: 'none'}} />
    <div style={{background: NAVY, border: `3px solid ${NBK}`, borderLeft: 'none', borderRadius: '0 12px 12px 0', padding: '8px 18px 8px 14px', display: 'flex', alignItems: 'center', gap: 12, position: 'relative', overflow: 'hidden'}}>
      <Ico n="BookOpen" size={30} c="#FFD966" />
      <div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 14, color: '#FFD966', letterSpacing: 3}}>{sub ?? 'RÉFÉRENCE'}</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff', whiteSpace: 'nowrap'}}>{l}</div></div>
      <div style={{position: 'absolute', top: 0, bottom: 0, width: 80, left: -100 + sweep * 700, background: 'linear-gradient(90deg, rgba(255,217,102,0), rgba(255,217,102,0.45), rgba(255,217,102,0))', transform: 'skewX(-20deg)'}} />
    </div>
  </div>;
};
/* R-2 — ruban diagonal qui traverse l'écran et emporte l'image : bande papier bordée de rubalise, coupure cachée au milieu */
const RibbonSweep: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const u = (t - (at - 0.5)) / 1.0;
  if (u <= 0 || u >= 1) return null;
  const p = lerp(-3800, 1400, eo3(u) * 0.5 + u * 0.5);
  const W = 2600;
  return <AbsoluteFill style={{zIndex: 70, pointerEvents: 'none', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 540, top: 960, width: 0, height: 0, transform: 'rotate(-28deg)'}}>
      <div style={{position: 'absolute', left: p, top: -2200, width: W, height: 4400, background: `radial-gradient(circle at 50% 50%, ${PAPER_CREME}, #E2D9B8)`}}>
        {[0, 1].map((e) => <div key={e} style={{position: 'absolute', top: 0, bottom: 0, width: 110, left: e ? W - 55 : -55, background: TP_STRIPES(34, 0), boxShadow: '0 0 30px rgba(0,0,0,0.35)', border: `4px solid ${NBK}`}} />)}
        <div style={{position: 'absolute', left: W / 2 - 230, top: 2200 - 60, width: 460, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(28deg)'}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 54, color: NBK, letterSpacing: 6, opacity: 0.8}}>UNIVERSNORMES</div></div>
      </div>
    </div>
  </AbsoluteFill>;
};
/* R-3 — barrière : bandes de signalisation qui glissent et se ferment, puis se lèvent en pivotant comme une barrière */
const BarrierLift: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  if (t < at - 0.5 || t > at + 0.75) return null;
  const N = 6, H = 1920 / N + 2;
  return <AbsoluteFill style={{zIndex: 70, pointerEvents: 'none', overflow: 'hidden'}}>{Array.from({length: N}, (_, i) => {
    const d = i * 0.05;
    const close = eo3((t - (at - 0.5) - d) / 0.4);
    const lift = prog(t, at + 0.05 + d * 1.2, at + 0.6 + d * 1.2, easeIn);
    const fromLeft = i % 2 === 0;
    return <div key={i} style={{position: 'absolute', left: 0, top: i * (H - 2), width: 1080, height: H, transformOrigin: fromLeft ? '0% 50%' : '100% 50%', transform: `translateX(${(1 - close) * (fromLeft ? -1100 : 1100)}px) rotate(${(fromLeft ? -1 : 1) * lift * 85}deg)`, opacity: 1 - prog(t, at + 0.45 + d, at + 0.7 + d)}}>
      <div style={{position: 'absolute', inset: 0, background: TP_STRIPES(46, fromLeft ? 60 : 120), borderTop: `5px solid ${NBK}`, borderBottom: `5px solid ${NBK}`}} />
      <div style={{position: 'absolute', top: H / 2 - 22, [fromLeft ? 'left' : 'right']: 24, width: 44, height: 44, borderRadius: 22, background: NBK, border: '6px solid #fff'}} />
    </div>;
  })}</AbsoluteFill>;
};
/* R-4a — rubalise qui se déroule le long d'un rectangle pour délimiter une zone (rouleau à la tête du ruban) */
const TapeZone: React.FC<{x: number; y: number; w: number; h: number; at: number; dur?: number; out?: number}> = ({x, y, w, h, at, dur = 1.4, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.5)) return null;
  const k = prog(t, at, at + dur, easeInOut);
  const fade = out !== undefined ? 1 - prog(t, out, out + 0.5) : 1;
  const P = 2 * (w + h), L = k * P;
  const pt = (s: number): [number, number] => s < w ? [x + s, y] : s < w + h ? [x + w, y + s - w] : s < 2 * w + h ? [x + w - (s - w - h), y + h] : [x, y + h - (s - 2 * w - h)];
  const [hx, hy] = pt(Math.min(L, P - 0.01));
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 71, pointerEvents: 'none', opacity: fade}}>
    <defs><pattern id={`tz${at}`} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="40" fill={TP_R} /><rect x="20" width="20" height="40" fill="#fff" /></pattern></defs>
    <path d={`M ${x} ${y} h ${w} v ${h} h ${-w} Z`} fill="none" stroke={NBK} strokeWidth={30} pathLength={P} strokeDasharray={`${L} ${P}`} strokeLinejoin="round" />
    <path d={`M ${x} ${y} h ${w} v ${h} h ${-w} Z`} fill="none" stroke={`url(#tz${at})`} strokeWidth={22} pathLength={P} strokeDasharray={`${L} ${P}`} strokeLinejoin="round" />
    {k < 1 && <g transform={`translate(${hx} ${hy}) rotate(${L * 3})`}><circle r={30} fill="#fff" stroke={NBK} strokeWidth={6} /><circle r={12} fill={TP_R} stroke={NBK} strokeWidth={4} /></g>}
  </svg>;
};
/* R-4b — transition « rubalise » : quatre rubans se déroulent en travers de l'écran, éclair papier pour masquer la coupure */
const TapeCross: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  if (t < at - 0.55 || t > at + 0.7) return null;
  const tapes: [number, number, number][] = [[-30, 420, 0], [24, 1500, 0.08], [-14, 980, 0.16], [36, 700, 0.24]];
  const fl = Math.max(0, 1 - Math.abs(t - at) / 0.22);
  return <AbsoluteFill style={{zIndex: 70, pointerEvents: 'none', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: PAPER_CREME, opacity: 0.92 * fl}} />
    {tapes.map(([ang, cy, d], i) => { const k = eo3((t - (at - 0.55) - d) / 0.4); const gone = prog(t, at + 0.2 + d, at + 0.65 + d, easeIn); const len = 2600 * k; return <div key={i} style={{position: 'absolute', left: -760, top: cy - 45, width: 2600, height: 90, transformOrigin: '50% 50%', transform: `rotate(${ang}deg) translateY(${gone * 1400}px)`}}>
      <div style={{position: 'absolute', left: i % 2 ? 2600 - len : 0, top: 0, width: len, height: 90, background: TP_STRIPES(30), border: `5px solid ${NBK}`, boxShadow: '0 10px 24px rgba(0,0,0,0.3)'}} />
      {k < 1 && <div style={{position: 'absolute', left: (i % 2 ? 2600 - len : len) - 55, top: -10, width: 110, height: 110, borderRadius: 55, background: '#fff', border: `7px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 40, height: 40, borderRadius: 20, background: TP_R, border: `5px solid ${NBK}`}} /></div>}
    </div>; })}
  </AbsoluteFill>;
};
/* orchestration : une transition rubalise sur chaque changement de scène (hors guichets), en alternance */
const TapeFX: React.FC<{events: [number, 'ribbon' | 'barrier' | 'tape'][]; zones?: [number, number, number, number, number, number][]; refs?: [number, string, string?][]}> = ({events, zones = [], refs = []}) => (
  <>
    {events.map(([a, k], i) => k === 'ribbon' ? <RibbonSweep key={i} at={a} /> : k === 'barrier' ? <BarrierLift key={i} at={a} /> : <TapeCross key={i} at={a} />)}
    {zones.map(([x, y, w, h, a, o], i) => <TapeZone key={`z${i}`} x={x} y={y} w={w} h={h} at={a} out={o} />)}
    {refs.map(([a, l, s], i) => <NormRef key={`r${i}`} at={a} l={l} sub={s} />)}
  </>
);
const LetterTiles: React.FC<{y: number; at: number; word: string; c: string; s?: number; step?: number}> = ({y, at, word, c, s = 120, step = 0.1}) => {
  const t = useT();
  if (t < at) return null;
  const g = 12, W = word.length * s + (word.length - 1) * g, x0 = 540 - W / 2;
  return <>{word.split('').map((ch, i) => { const a = at + i * step; const k = Math.min(1.06, sp(t, a, 10, 11)); return <div key={i} style={{position: 'absolute', left: x0 + i * (s + g), top: y, width: s, height: s * 1.12, zIndex: 8, transform: `translateY(${(1 - Math.min(1, k)) * -260}px) rotate(${(1 - Math.min(1, k)) * (i % 2 ? 18 : -18)}deg) scale(${k})`, opacity: t < a ? 0 : 1, ...nb(i % 2 ? '#fff' : c, 6), borderColor: NBK, boxShadow: `6px 6px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: s * 0.62, color: i % 2 ? c : '#fff'}}>{ch}</div>; })}</>;
};
const SwotGrid: React.FC<{y: number; at: number; items: [string, string, string, string, number][]}> = ({y, at, items}) => {
  const t = useT();
  if (t < at) return null;
  const S = 370, g = 20, x0 = 540 - S - g / 2;
  return <>{items.map(([src, L, l, c, a], i) => { const on = t >= a; const kk = on ? Math.min(1.05, sp(t, a, 9, 11)) : 1; const x = x0 + (i % 2) * (S + g), yy = y + Math.floor(i / 2) * (S + g); return <div key={L} style={{position: 'absolute', left: x, top: yy, width: S, height: S, zIndex: 8, transform: `scale(${kk})`, border: `6px solid ${NBK}`, borderRadius: 22, overflow: 'hidden', boxShadow: on ? `8px 8px 0 ${c}` : 'none', background: '#fff', opacity: eo3((t - at - i * 0.08) / 0.4)}}>
    <Img src={PH(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: on ? 'none' : 'grayscale(1) brightness(1.15)', opacity: on ? 1 : 0.35}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 130, height: 130, background: on ? c : '#bbb', borderRight: `6px solid ${NBK}`, borderBottom: `6px solid ${NBK}`, borderBottomRightRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 80, color: '#fff'}}>{L}</div>
    {on && <div style={{position: 'absolute', left: 14, right: 14, bottom: 14, ...nb('#fff', 4), borderColor: NBK, padding: '6px 10px', textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: c}}>{l}</div>}
  </div>; })}</>;
};
const BigWord: React.FC<{y: number; at: number; l: string; fs?: number; out?: number}> = ({y, at, l, fs = 260, out}) => {
  const t = useT();
  if (t < at || (out && t > out)) return null;
  const k = Math.min(1.08, sp(t, at, 11, 9));
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, textAlign: 'center', zIndex: 9, fontFamily: sansFont, fontWeight: 900, fontSize: fs, lineHeight: 1, color: TO_GOLD, WebkitTextStroke: `6px ${NBK}`, textShadow: `10px 10px 0 ${NBK}`, transform: `scale(${k}) rotate(${(1 - Math.min(1, k)) * -8}deg)`}}>{l}</div>;
};

/* ═══ Composants propres à « 14 outils stratégiques » ═══ */
const ST_TOOLS: [string, string][] = [['Plan', DP_B], ['BMC', DP_B], ['SWOT', DP_O], ['PESTEL', DP_O], ['Porter', DP_O], ['Mix', DP_G], ['Ansoff', DP_G], ['Groupes', DP_G], ['Chaîne', DP_V], ['FCS', DP_V], ['VRIO', DP_V], ['McKinsey', DP_T], ['BCG', DP_T], ['7S', DP_R]];
/* grille des 14 outils (2 × 7) : tuiles qui tombent, celles de la section s'allument */
const ToolGrid14: React.FC<{y: number; at: number; lit: number[]; seq?: number}> = ({y, at, lit, seq = 0.06}) => {
  const t = useT();
  if (t < at) return null;
  const W = 128, H = 118, g = 10, x0 = 540 - (7 * W + 6 * g) / 2;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 2 * H + g, zIndex: 8}}>
    {ST_TOOLS.map(([l, c], i) => { const on = lit.includes(i + 1); const a = at + i * seq; const k = eo3((t - a) / 0.4); const pulse = on ? 1 + 0.05 * Math.sin((t - a) * 5 + i) : 1; return <div key={l} style={{position: 'absolute', left: x0 + (i % 7) * (W + g), top: Math.floor(i / 7) * (H + g) + (1 - k) * -120, width: W, height: H, opacity: k * (on ? 1 : 0.4), transform: `scale(${pulse}) rotate(${(1 - k) * (i % 2 ? 14 : -14)}deg)`, ...nb(on ? c : '#fff', 5), borderColor: NBK, boxShadow: on ? `5px 5px 0 ${NBK}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 40, lineHeight: 1, color: on ? '#fff' : NBK}}>{i + 1}</div>
      <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: l.length > 6 ? 17 : 20, color: on ? '#FFD966' : '#666'}}>{l}</div>
    </div>; })}
  </div>;
};
/* icônes qui dérivent lentement en fond (mouvement ambiant permanent) */
const Floaters: React.FC<{icons: string[]; a: number; b: number; c?: string}> = ({icons, a, b, c = NAVY}) => {
  const t = useT();
  if (t < a || t > b) return null;
  const o = prog(t, a, a + 0.8) * (1 - prog(t, b - 0.6, b));
  return <>{icons.map((ic, i) => { const sx = 90 + ((i * 271) % 900), sy = 470 + ((i * 397) % 880); const dx = Math.sin(t * 0.35 + i * 1.7) * 40, dy = ((t - a) * (14 + i * 3)) % 140 - 70; return <div key={i} style={{position: 'absolute', left: sx + dx, top: sy - dy, zIndex: 2, opacity: 0.13 * o, transform: `rotate(${Math.sin(t * 0.5 + i) * 18}deg)`}}><Ico n={ic} size={70 + (i % 3) * 18} c={c} /></div>; })}</>;
};
/* compteur qui défile jusqu'au nombre prononcé */
const Counter: React.FC<{y: number; at: number; to: number; dur?: number; label?: string}> = ({y, at, to, dur = 1.0, label}) => {
  const t = useT();
  if (t < at) return null;
  const v = Math.round(to * prog(t, at, at + dur, easeOut)); const k = Math.min(1.06, sp(t, at, 10, 10));
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, textAlign: 'center', zIndex: 9, transform: `scale(${k})`}}>
    <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 230, lineHeight: 1, color: TO_GOLD, WebkitTextStroke: `6px ${NBK}`, textShadow: `10px 10px 0 ${NBK}`}}>{v}</div>
    {label && <div style={{display: 'inline-block', marginTop: 10, ...nb(NAVY, 5), borderColor: NBK, padding: '6px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: '#fff'}}>{label}</div>}
  </div>;
};
/* boussole : la rose tourne puis l'aiguille se stabilise sur le cap */
const Boussole: React.FC<{cx: number; cy: number; r: number; at: number; lock?: number}> = ({cx, cy, r, at, lock = at + 1.6}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.05, sp(t, at, 9, 11));
  const wob = t < lock ? Math.sin((t - at) * 9) * 70 * (1 - prog(t, at, lock)) : Math.sin((t - lock) * 6) * 6 * Math.exp(-(t - lock) * 2);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 8}}><g transform={`translate(${cx} ${cy}) scale(${k})`}>
    <circle r={r + 16} fill={NBK} /><circle r={r} fill="#FFF8E6" stroke={TO_GOLD} strokeWidth={10} />
    {Array.from({length: 36}, (_, i) => { const a = (i / 36) * Math.PI * 2; const L = i % 9 === 0 ? 34 : 14; return <line key={i} x1={Math.cos(a) * (r - 8)} y1={Math.sin(a) * (r - 8)} x2={Math.cos(a) * (r - 8 - L)} y2={Math.sin(a) * (r - 8 - L)} stroke={NBK} strokeWidth={i % 9 === 0 ? 6 : 3} />; })}
    {['N', 'E', 'S', 'O'].map((l, i) => { const a = (i / 4) * Math.PI * 2 - Math.PI / 2; return <text key={l} x={Math.cos(a) * (r - 70)} y={Math.sin(a) * (r - 70) + 16} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={46} fill={i === 0 ? DP_R : NBK}>{l}</text>; })}
    <g transform={`rotate(${wob})`}><polygon points={`0,${-r + 50} 22,0 0,${r - 50} -22,0`} fill={DP_R} stroke={NBK} strokeWidth={5} /><polygon points={`0,0 22,0 0,${r - 50} -22,0`} fill="#fff" stroke={NBK} strokeWidth={5} /></g>
    <circle r={18} fill={TO_GOLD} stroke={NBK} strokeWidth={5} />
  </g></svg>;
};
/* flèche « long terme » avec jalons qui se posent */
const TimeArrow: React.FC<{y: number; at: number; items: [string, number][]; c?: string}> = ({y, at, items, c = DP_B}) => {
  const t = useT();
  if (t < at) return null;
  const k = prog(t, at, at + 1.0, easeInOut), X0 = 110, X1 = 970;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}>
      <line x1={X0} y1={y} x2={lerp(X0, X1 - 40, k)} y2={y} stroke={NBK} strokeWidth={22} strokeLinecap="round" /><line x1={X0} y1={y} x2={lerp(X0, X1 - 40, k)} y2={y} stroke={c} strokeWidth={12} strokeLinecap="round" />
      {k > 0.95 && <polygon points={`${X1 - 50},${y - 34} ${X1 + 10},${y} ${X1 - 50},${y + 34}`} fill={c} stroke={NBK} strokeWidth={6} />}
    </svg>
    {items.map(([l, a], i) => { if (t < a) return null; const x = X0 + 60 + i * ((X1 - X0 - 160) / Math.max(1, items.length - 1)); const kk = Math.min(1.08, sp(t, a, 10, 10)); const up = i % 2 === 0; return <div key={l} style={{position: 'absolute', left: x - 100, top: up ? y - 130 : y + 30, width: 200, zIndex: 8, transform: `scale(${kk})`, display: 'flex', flexDirection: up ? 'column' : 'column-reverse', alignItems: 'center', gap: 6}}>
      <div style={{...nb('#fff', 4), borderColor: NBK, padding: '6px 10px', fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: c, textAlign: 'center'}}>{l}</div>
      <div style={{width: 26, height: 26, borderRadius: 13, background: TO_GOLD, border: `5px solid ${NBK}`}} />
    </div>; })}
  </>;
};
/* Business Model Canvas : les 9 blocs se posent, la proposition de valeur s'illumine */
const BMC_B: [string, string, number, number, number, number][] = [['Partenaires clés', 'Handshake', 0, 0, 1, 2], ['Activités clés', 'Cog', 1, 0, 1, 1], ['Ressources clés', 'Package', 1, 1, 1, 1], ['Proposition de valeur', 'Gift', 2, 0, 1, 2], ['Relations clients', 'Heart', 3, 0, 1, 1], ['Canaux', 'Truck', 3, 1, 1, 1], ['Segments clients', 'Users', 4, 0, 1, 2], ['Coûts', 'Coins', 0, 2, 2.5, 1], ['Revenus', 'Wallet', 2.5, 2, 2.5, 1]];
const BmcCanvas: React.FC<{y: number; at: number; step?: number; glow?: number}> = ({y, at, step = 0.16, glow}) => {
  const t = useT();
  if (t < at) return null;
  const CW = 184, CH = 168, g = 6, x0 = 540 - (5 * CW) / 2;
  return <>{BMC_B.map(([l, ic, cx, cy, w, h], i) => { const a = at + i * step; if (t < a) return null; const kk = Math.min(1.05, sp(t, a, 11, 10)); const hot = i === 3; const gl = glow !== undefined && t > glow ? 0.5 + 0.5 * Math.sin((t - glow) * 6) : 0; return <div key={l} style={{position: 'absolute', left: x0 + cx * CW + g / 2, top: y + cy * CH + g / 2, width: w * CW - g, height: h * CH - g, zIndex: 8, transform: `scale(${kk})`, ...nb(hot ? TO_GOLD : '#fff', 5), borderColor: NBK, boxShadow: hot ? `0 0 ${30 * gl}px ${TO_GOLD}, 5px 5px 0 ${NBK}` : `4px 4px 0 ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 8}}>
    <Ico n={ic} size={hot ? 54 : 40} c={hot ? NBK : DP_B} />
    <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: hot ? 24 : 19, color: NBK, textAlign: 'center', lineHeight: 1.1}}>{l}</div>
  </div>; })}</>;
};
/* radar à large spectre : balayage tournant, échos PESTEL qui s'allument sur la voix */
const RadarSweep: React.FC<{cx: number; cy: number; r: number; at: number; items: [string, string, string, number][]}> = ({cx, cy, r, at, items}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.04, sp(t, at, 9, 11)), ang = (t - at) * 140;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}><g transform={`translate(${cx} ${cy}) scale(${k})`}>
      <circle r={r} fill="#0B1E36" stroke={NBK} strokeWidth={10} />
      {[0.33, 0.66, 1].map((q) => <circle key={q} r={r * q - 6} fill="none" stroke="#2BD47D" strokeWidth={2} opacity={0.5} />)}
      <line x1={-r} y1={0} x2={r} y2={0} stroke="#2BD47D" strokeWidth={2} opacity={0.4} /><line x1={0} y1={-r} x2={0} y2={r} stroke="#2BD47D" strokeWidth={2} opacity={0.4} />
      <g transform={`rotate(${ang})`}><path d={`M 0 0 L ${r - 6} 0 A ${r - 6} ${r - 6} 0 0 0 ${(r - 6) * Math.cos(-0.7)} ${(r - 6) * Math.sin(-0.7)} Z`} fill="#2BD47D" opacity={0.35} /><line x1={0} y1={0} x2={r - 6} y2={0} stroke="#7CFFB5" strokeWidth={5} /></g>
    </g></svg>
    {items.map(([L, l, c, a], i) => { if (t < a) return null; const an = (i / items.length) * Math.PI * 2 - Math.PI / 2; const R = r * 0.62; const x = cx + Math.cos(an) * R, y = cy + Math.sin(an) * R; const kk = Math.min(1.1, sp(t, a, 11, 9)); const ping = (t - a) % 1.2; return <React.Fragment key={i}>
      <div style={{position: 'absolute', left: x - 30 - ping * 40, top: y - 30 - ping * 40, width: 60 + ping * 80, height: 60 + ping * 80, borderRadius: '50%', border: `4px solid ${c}`, opacity: 1 - ping / 1.2, zIndex: 8}} />
      <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: c, border: `5px solid ${NBK}`, zIndex: 9, transform: `scale(${kk})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff'}}>{L}</div>
      <div style={{position: 'absolute', left: x - 110, top: y + (Math.sin(an) > 0.3 ? 40 : -72), width: 220, textAlign: 'center', zIndex: 9, transform: `scale(${kk})`}}><span style={{...nb('#fff', 4), borderColor: NBK, padding: '3px 10px', fontFamily: sansFont, fontWeight: 900, fontSize: 21, color: c}}>{l}</span></div>
    </React.Fragment>; })}
  </>;
};
/* cinq forces : rivalité au centre, quatre forces qui poussent vers le centre (flèches pulsées) */
const FiveForces: React.FC<{cy: number; at: number; center: [string, number]; nodes: [string, string, string, number][]}> = ({cy, at, center, nodes}) => {
  const t = useT();
  if (t < at) return null;
  const P: [number, number][] = [[540, cy - 300], [880, cy], [540, cy + 300], [200, cy]];
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}>{nodes.map(([, , c, a], i) => { if (t < a) return null; const [x, y] = P[i]; const q = prog(t, a, a + 0.5, easeOut); const ex = lerp(x, 540, 0.55 * q), ey = lerp(y, cy, 0.55 * q); const pulse = ((t - a) * 1.3) % 1; return <g key={i}><line x1={x} y1={y} x2={ex} y2={ey} stroke={NBK} strokeWidth={18} strokeLinecap="round" /><line x1={x} y1={y} x2={ex} y2={ey} stroke={c} strokeWidth={10} strokeLinecap="round" /><circle cx={lerp(x, ex, pulse)} cy={lerp(y, ey, pulse)} r={10} fill="#fff" stroke={NBK} strokeWidth={3} /></g>; })}</svg>
    {t >= center[1] && <div style={{position: 'absolute', left: 540 - 140, top: cy - 85, width: 280, height: 170, zIndex: 9, transform: `scale(${Math.min(1.05, sp(t, center[1], 9, 11))}) rotate(${Math.sin(t * 3) * 1.5}deg)`, ...nb(DP_R, 6), borderColor: NBK, boxShadow: `7px 7px 0 ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}><Ico n="Swords" size={50} c="#fff" /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 25, color: '#fff', textAlign: 'center'}}>{center[0]}</div></div>}
    {nodes.map(([l, ic, c, a], i) => { if (t < a) return null; const [x, y] = P[i]; const kk = Math.min(1.06, sp(t, a, 10, 10)); return <div key={l} style={{position: 'absolute', left: x - 115, top: y - 62, width: 230, height: 124, zIndex: 9, transform: `scale(${kk})`, ...nb('#fff', 5), borderColor: NBK, boxShadow: `5px 5px 0 ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}><Ico n={ic} size={40} c={c} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 21, color: NBK, textAlign: 'center', lineHeight: 1.1}}>{l}</div></div>; })}
  </>;
};
/* cible : la flèche part et se plante au centre */
const Bullseye: React.FC<{cx: number; cy: number; at: number; hit: number}> = ({cx, cy, at, hit}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.05, sp(t, at, 9, 11)), q = prog(t, hit - 0.5, hit, easeIn), sh = t > hit ? Math.sin((t - hit) * 40) * 6 * Math.exp(-(t - hit) * 5) : 0;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 8}}><g transform={`translate(${cx + sh} ${cy}) scale(${k})`}>
    {[200, 155, 110, 65, 25].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#fff' : DP_R} stroke={NBK} strokeWidth={6} />)}
  </g><g transform={`translate(${lerp(cx + 520, cx, q)} ${lerp(cy - 420, cy, q)}) rotate(${-39})`}><line x1={0} y1={0} x2={190} y2={0} stroke={NBK} strokeWidth={12} /><polygon points="0,0 -10,0 26,-16 26,16" transform="translate(-20 0) rotate(180)" fill={NBK} /><polygon points="170,0 205,-26 205,26" fill={TO_GOLD} stroke={NBK} strokeWidth={4} /></g></svg>;
};
/* matrice 2 × 2 générique avec axes (Ansoff, BCG) */
const Quad: React.FC<{y: number; at: number; S?: number; ax: [string, string]; cols: [string, string]; rows: [string, string]; items: [string, string, string, number, boolean?][]}> = ({y, at, S = 330, ax, cols, rows, items}) => {
  const t = useT();
  if (t < at) return null;
  const g = 16, x0 = 540 - S - g / 2 + 40, k = eo3((t - at) / 0.5);
  return <>
    <div style={{position: 'absolute', left: x0, top: y - 50, width: 2 * S + g, display: 'flex', zIndex: 8, opacity: k}}>{cols.map((c) => <div key={c} style={{flex: 1, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: 2, color: NBK}}>{c}</div>)}</div>
    <div style={{position: 'absolute', left: x0 - 70, top: y, width: 50, height: 2 * S + g, zIndex: 8, opacity: k, display: 'flex', flexDirection: 'column'}}>{rows.map((r) => <div key={r} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: 2, color: NBK}}>{r}</div></div>)}</div>
    <div style={{position: 'absolute', left: x0 - 100, top: y + 2 * S + g + 14, width: 2 * S + g + 100, display: 'flex', justifyContent: 'space-between', zIndex: 8, opacity: prog(t, at + 0.6, at + 1.0)}}><span style={{...nb(NAVY, 4), borderColor: NBK, padding: '3px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 20, color: '#fff'}}>↑ {ax[1]}</span><span style={{...nb(NAVY, 4), borderColor: NBK, padding: '3px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 20, color: '#fff'}}>{ax[0]} →</span></div>
    {items.map(([l, ic, c, a, alarm], i) => { const on = t >= a; const kk = on ? Math.min(1.06, sp(t, a, 10, 10)) : 1; const x = x0 + (i % 2) * (S + g), yy = y + Math.floor(i / 2) * (S + g); const shake = alarm && on ? Math.sin((t - a) * 30) * 4 * Math.exp(-(t - a) * 1.5) : 0; return <div key={l} style={{position: 'absolute', left: x + shake, top: yy, width: S, height: S, zIndex: 8, transform: `scale(${kk})`, opacity: eo3((t - at - i * 0.1) / 0.4), ...nb(on ? c : '#fff', 6), borderColor: NBK, boxShadow: on ? `8px 8px 0 ${NBK}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14}}>
      <Ico n={ic} size={70} c={on ? '#fff' : '#bbb'} />
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: on ? '#fff' : '#aaa', textAlign: 'center', lineHeight: 1.1}}>{l}</div>
      {alarm && on && <div style={{position: 'absolute', top: -18, right: -18, ...nb('#fff', 4), borderColor: NBK, padding: '3px 10px', fontFamily: MONO, fontWeight: 700, fontSize: 16, color: DP_R, transform: `rotate(8deg)`}}>RISQUÉ</div>}
    </div>; })}
  </>;
};
/* carte de groupes stratégiques : points épars qui se regroupent en trois familles */
const ClusterMap: React.FC<{y: number; at: number; group: number; watch: number}> = ({y, at, group, watch}) => {
  const t = useT();
  if (t < at) return null;
  const k = eo3((t - at) / 0.5), q = prog(t, group, group + 1.4, easeInOut), w = prog(t, watch, watch + 0.8);
  const C: [number, number, string, string][] = [[300, y + 200, DP_B, 'Groupe A'], [760, y + 260, DP_O, 'Groupe B'], [480, y + 560, DP_G, 'Nous']];
  const pts = Array.from({length: 15}, (_, i) => { const ci = i % 3; const rx = 160 + ((i * 197) % 760), ry = y + 60 + ((i * 131) % 620); const [cx, cy] = C[ci]; const ox = Math.cos(i * 2.1) * 70, oy = Math.sin(i * 2.1) * 55; return [lerp(rx, cx + ox, q), lerp(ry, cy + oy, q), ci] as [number, number, number]; });
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 8}} opacity={k}>
    <rect x={110} y={y} width={860} height={720} rx={24} fill="#fff" stroke={NBK} strokeWidth={6} />
    <line x1={150} y1={y + 680} x2={940} y2={y + 680} stroke={NBK} strokeWidth={4} /><line x1={150} y1={y + 680} x2={150} y2={y + 40} stroke={NBK} strokeWidth={4} />
    {C.map(([cx, cy, c, l], i) => <g key={l} opacity={q}><circle cx={cx} cy={cy} r={130} fill={c} opacity={0.14} stroke={c} strokeWidth={5} strokeDasharray="14 10" /><text x={cx} y={cy - 140} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={28} fill={c}>{l}</text></g>)}
    {pts.map(([x, yy, ci], i) => <circle key={i} cx={x} cy={yy} r={ci === 2 ? 20 : 16} fill={C[ci][2]} stroke={NBK} strokeWidth={4} />)}
    {w > 0 && [0, 1].map((i) => { const [sx, sy] = C[i]; const [ex, ey] = C[2]; const mx = lerp(sx, ex, 0.5 * w + 0.15), my = lerp(sy, ey, 0.5 * w + 0.15); return <g key={i}><line x1={sx} y1={sy} x2={mx} y2={my} stroke={DP_R} strokeWidth={6} strokeDasharray="12 8" /><circle cx={mx} cy={my} r={12} fill={DP_R} /></g>; })}
  </svg>;
};
/* chaîne de valeur : chevrons qui s'allument un à un, puis la marge dorée */
const ValueChain: React.FC<{y: number; at: number; steps: [string, string, number][]; marge: number}> = ({y, at, steps, marge}) => {
  const t = useT();
  if (t < at) return null;
  const n = steps.length, W = 175, H = 190, x0 = 60;
  const mk = prog(t, marge, marge + 0.6, easeOut);
  return <>{steps.map(([l, ic, a], i) => { const on = t >= a; const kk = eo3((t - at - i * 0.08) / 0.4); return <div key={l} style={{position: 'absolute', left: x0 + i * (W - 18), top: y, width: W, height: H, zIndex: 8 + i, opacity: kk, transform: `translateY(${(1 - kk) * 60}px) scale(${on ? 1 + 0.04 * Math.sin((t - a) * 6) : 1})`, clipPath: 'polygon(0 0, 84% 0, 100% 50%, 84% 100%, 0 100%, 16% 50%)', background: on ? [DP_B, DP_T, DP_O, DP_G, DP_V][i % 5] : '#E3DDC7', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '0 30px'}}>
    <Ico n={ic} size={44} c={on ? '#fff' : '#999'} />
    <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 17, color: on ? '#fff' : '#888', textAlign: 'center', lineHeight: 1.1}}>{l}</div>
  </div>; })}
    {mk > 0 && <div style={{position: 'absolute', left: x0 + n * (W - 18) - 6, top: y - 10 * mk, width: 1080 - (x0 + n * (W - 18)) - 40 + 10, height: H + 20 * mk, zIndex: 20, clipPath: 'polygon(0 0, 70% 0, 100% 50%, 70% 100%, 0 100%, 20% 50%)', background: TO_GOLD, transform: `scaleX(${mk})`, transformOrigin: '0% 50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: NBK}}>MARGE</div>}
  </>;
};
/* liste de critères qui se cochent */
const CheckList: React.FC<{x: number; y: number; w: number; at: number; items: [string, number][]; c?: string}> = ({x, y, w, at, items, c = DP_V}) => {
  const t = useT();
  if (t < at) return null;
  const k = eo3((t - at) / 0.5);
  return <div style={{position: 'absolute', left: x, top: y, width: w, zIndex: 8, opacity: k, transform: `translateY(${(1 - k) * 50}px)`, ...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, padding: '10px 20px'}}>
    {items.map(([l, a], i) => { const on = t >= a; const ck = prog(t, a, a + 0.35); return <div key={l} style={{display: 'flex', alignItems: 'center', gap: 16, height: 86, borderBottom: i < items.length - 1 ? '3px dashed #D8D2BC' : 'none'}}>
      <div style={{width: 52, height: 52, borderRadius: 12, border: `5px solid ${NBK}`, background: on ? DP_G : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on ? Math.min(1.15, sp(t, a, 12, 9)) : 1})`}}>{on && <svg width={34} height={34}><path d="M 4 18 L 13 27 L 30 6" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>}</div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: on ? NBK : '#AAA'}}>{l}</div>
    </div>; })}
  </div>;
};
/* lettres-cartes (VRIO) : lettre géante + mot, cochées sur la voix */
const LetterCards: React.FC<{y: number; at: number; items: [string, string, string, number][]}> = ({y, at, items}) => {
  const t = useT();
  if (t < at) return null;
  const W = 220, g = 16, x0 = 540 - (items.length * W + (items.length - 1) * g) / 2;
  return <>{items.map(([L, l, c, a], i) => { const on = t >= a; const fl = prog(t, a, a + 0.5, easeInOut); const kk = eo3((t - at - i * 0.1) / 0.4); return <div key={L + i} style={{position: 'absolute', left: x0 + i * (W + g), top: y, width: W, height: 320, zIndex: 8, opacity: kk, perspective: 900}}>
    <div style={{position: 'absolute', inset: 0, transform: `rotateY(${(1 - fl) * 180}deg)`, transformStyle: 'preserve-3d', ...nb(on ? c : '#fff', 6), borderColor: NBK, boxShadow: `7px 7px 0 ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 150, lineHeight: 1, color: on ? '#fff' : NBK, transform: fl < 0.5 ? 'scaleX(-1)' : 'none'}}>{L}</div>
      {fl >= 0.5 && <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 23, color: '#fff', textAlign: 'center'}}>{l}</div>}
      {fl >= 1 && <div style={{position: 'absolute', top: -20, right: -20, width: 56, height: 56, borderRadius: 28, background: DP_G, border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Check" size={32} c="#fff" /></div>}
    </div>
  </div>; })}</>;
};
/* matrice McKinsey 3 × 3 : cases vert / jaune / rouge, une case s'allume pour « investir », une autre pour « se désengager » */
const Grid9: React.FC<{y: number; at: number; hot: [number, number, string, number][]; ax: [string, string]; axAt: [number, number]}> = ({y, at, hot, ax, axAt}) => {
  const t = useT();
  if (t < at) return null;
  const S = 210, g = 10, x0 = 540 - (3 * S + 2 * g) / 2 + 30;
  const col = (r: number, c: number) => (r + c <= 1 ? DP_G : r + c >= 3 ? DP_R : DP_Y);
  return <>
    {Array.from({length: 9}, (_, i) => { const r = Math.floor(i / 3), c = i % 3; const a = at + (r + c) * 0.1; const kk = eo3((t - a) / 0.4); const h = hot.find(([hr, hc]) => hr === r && hc === c); const on = h && t >= h[3]; const pulse = on ? 1 + 0.05 * Math.sin((t - h![3]) * 7) : 1; return <div key={i} style={{position: 'absolute', left: x0 + c * (S + g), top: y + r * (S + g), width: S, height: S, zIndex: on ? 10 : 8, opacity: kk * (h ? 1 : 0.75), transform: `scale(${kk * pulse})`, background: col(r, c), border: `6px solid ${NBK}`, borderRadius: 18, boxShadow: on ? `0 0 40px ${col(r, c)}, 6px 6px 0 ${NBK}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10}}>{on && <div style={{...nb('#fff', 4), borderColor: NBK, padding: '6px 10px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: col(r, c) === DP_Y ? NBK : col(r, c), textAlign: 'center'}}>{h![2]}</div>}</div>; })}
    {t > axAt[0] && <div style={{position: 'absolute', left: x0 - 80, top: y, width: 60, height: 3 * S + 2 * g, zIndex: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(t, axAt[0], axAt[0] + 0.4)}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', ...nb(NAVY, 4), borderColor: NBK, padding: '4px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: '#fff'}}>{ax[0]} ↑</div></div>}
    {t > axAt[1] && <div style={{position: 'absolute', left: x0, top: y + 3 * S + 2 * g + 14, width: 3 * S + 2 * g, zIndex: 9, textAlign: 'center', opacity: prog(t, axAt[1], axAt[1] + 0.4)}}><span style={{...nb(NAVY, 4), borderColor: NBK, padding: '4px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: '#fff'}}>← {ax[1]}</span></div>}
  </>;
};
/* pièces qui volent d'un point à un autre (financement) */
const CoinFlow: React.FC<{x0: number; y0: number; x1: number; y1: number; at: number; n?: number}> = ({x0, y0, x1, y1, at, n = 7}) => {
  const t = useT();
  if (t < at) return null;
  return <>{Array.from({length: n}, (_, i) => { const u = ((t - at) * 0.9 - i * 0.13); if (u < 0) return null; const q = u % 1; const x = lerp(x0, x1, q), y = lerp(y0, y1, q) - Math.sin(q * Math.PI) * 140; return <div key={i} style={{position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: TO_GOLD, border: `4px solid ${NBK}`, zIndex: 12, transform: `rotateY(${q * 720}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: NBK}}>€</div>; })}</>;
};
/* 7S : six S autour du cœur « valeurs partagées » */
const SevenS: React.FC<{cx: number; cy: number; r: number; at: number; nodes: [string, string, string, number][]; core: number}> = ({cx, cy, r, at, nodes, core}) => {
  const t = useT();
  if (t < at) return null;
  const P = nodes.map((_, i) => { const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const ck = t >= core ? Math.min(1.06, sp(t, core, 9, 11)) : 0;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 7}}>
      {P.map(([x, y], i) => P.slice(i + 1).map(([x2, y2], j) => { const a = Math.max(nodes[i][3], nodes[i + 1 + j][3]); return t > a ? <line key={`${i}${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={TO_GOLD} strokeWidth={4} opacity={0.6 * prog(t, a, a + 0.4)} /> : null; }))}
      {ck > 0 && P.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={cx} y2={cy} stroke={NBK} strokeWidth={8} opacity={prog(t, core, core + 0.5)} />)}
    </svg>
    {nodes.map(([l, ic, c, a], i) => { if (t < a) return null; const [x, y] = P[i]; const kk = Math.min(1.08, sp(t, a, 10, 10)); return <div key={l} style={{position: 'absolute', left: x - 95, top: y - 62, width: 190, height: 124, zIndex: 9, transform: `scale(${kk})`, ...nb(c, 5), borderColor: NBK, boxShadow: `5px 5px 0 ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}><Ico n={ic} size={38} c="#fff" /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 21, color: '#fff'}}>{l}</div></div>; })}
    {ck > 0 && <div style={{position: 'absolute', left: cx - 120, top: cy - 120, width: 240, height: 240, borderRadius: 120, zIndex: 10, transform: `scale(${ck}) rotate(${Math.sin(t * 2) * 3}deg)`, background: `radial-gradient(circle at 35% 30%, #F7D56B, ${TO_GOLD})`, border: `8px solid ${NBK}`, boxShadow: `0 0 50px ${TO_GOLD}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}><Ico n="Heart" size={52} c={NBK} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 25, color: NBK, textAlign: 'center', lineHeight: 1.1}}>Valeurs<br />partagées</div></div>}
  </>;
};
/* barre en deux phases : diagnostic puis exécution */
const PhaseBar: React.FC<{y: number; at: number; a: [string, number]; b: [string, number]}> = ({y, at, a, b}) => {
  const t = useT();
  if (t < at) return null;
  const k1 = prog(t, a[1], a[1] + 1.0, easeInOut), k2 = prog(t, b[1], b[1] + 1.0, easeInOut);
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 8, opacity: eo3((t - at) / 0.4)}}>
    {[[a[0], k1, DP_B, 'Microscope'], [b[0], k2, DP_G, 'Rocket']].map(([l, k, c, ic], i) => <div key={i} style={{marginBottom: 30}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}><Ico n={ic as string} size={40} c={c as string} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: NBK}}>{l as string}</div></div>
      <div style={{height: 56, ...nb('#fff', 5), borderColor: NBK, padding: 6, overflow: 'hidden'}}><div style={{height: '100%', width: `${(k as number) * 100}%`, borderRadius: 8, background: `repeating-linear-gradient(-45deg, ${c} 0 22px, ${c}CC 22px 44px)`, backgroundPosition: `${t * 60}px 0`}} /></div>
    </div>)}
  </div>;
};
/* transition « gyrophare » : le gyrophare surgit en haut, ses faisceaux rouge / ambre balaient l'écran et masquent la coupe */
const BeaconSweep: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const u = t - (at - 0.55);
  if (u < 0 || u > 1.25) return null;
  const inn = eo3(u / 0.3), out = 1 - prog(t, at + 0.35, at + 0.7, easeIn);
  const k = inn * out, peak = Math.max(0, 1 - Math.abs(t - at) / 0.3);
  const ang = u * 760, by = lerp(-160, 230, inn) - (1 - out) * 300;
  const beam = (a: number, c: string) => { const r = (d: number) => [540 + Math.cos(((a + d) * Math.PI) / 180) * 2400, by + Math.sin(((a + d) * Math.PI) / 180) * 2400]; const [x1, y1] = r(-13), [x2, y2] = r(13); return <polygon points={`540,${by} ${x1},${y1} ${x2},${y2}`} fill={`url(#bs${c})`} />; };
  return <AbsoluteFill style={{zIndex: 69, pointerEvents: 'none', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: Math.floor(u * 6) % 2 ? 'rgba(215,38,61,1)' : 'rgba(245,180,0,1)', opacity: 0.5 * peak}} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
      <defs>
        <radialGradient id="bsR" cx="540" cy={by} r="1600" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FF3B3B" stopOpacity="0.85" /><stop offset="1" stopColor="#FF3B3B" stopOpacity="0" /></radialGradient>
        <radialGradient id="bsA" cx="540" cy={by} r="1600" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFC21A" stopOpacity="0.8" /><stop offset="1" stopColor="#FFC21A" stopOpacity="0" /></radialGradient>
      </defs>
      {beam(ang, 'R')}{beam(ang + 180, 'A')}
      <rect x={540 - 120} y={by + 70} width={240} height={46} rx={10} fill="#2B2B2B" stroke={NBK} strokeWidth={6} />
      <path d={`M ${540 - 95} ${by + 74} L ${540 - 95} ${by - 20} A 95 95 0 0 1 ${540 + 95} ${by - 20} L ${540 + 95} ${by + 74} Z`} fill={DP_R} stroke={NBK} strokeWidth={7} />
      <ellipse cx={540 + Math.cos((ang * Math.PI) / 180) * 55} cy={by + 10} rx={26} ry={60} fill="#fff" opacity={0.55} />
      <circle cx={540} cy={by + 10} r={34} fill="#FFE27A" opacity={0.6 + 0.4 * Math.abs(Math.sin(u * 14))} />
    </svg>
  </AbsoluteFill>;
};
const BeaconFX: React.FC<{times: number[]}> = ({times}) => <>{times.map((a) => <BeaconSweep key={a} at={a} />)}</>;

const ST_FILM = [IMG.plan, IMG.archi, IMG.swot, IMG.tablette, IMG.salle, IMG.bistrot, IMG.direction, IMG.triple];

const StIntro: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Compass', 'Target', 'ChartColumn', 'Lightbulb', 'Puzzle', 'Crosshair', 'Brain']} a={2.0} b={29.5} />
      {t < 7.0 && <>
        <PicFX src={IMG.cover} x={140} y={470} w={800} h={440} at={2.1} mode="iris" tag="Une stratégie vraiment efficace" c={NAVY} kb={[1.0, 1.1, 0, 0]} />
        {t > 4.2 && <Crossed x={140} y={980} w={800} at={4.3} strike={5.2} l="Une vague intuition" fs={32} />}
        {t > 5.4 && <Stamp2 x={540} y={1150} at={5.5} l="ÇA NE MARCHE PAS" c={DP_R} fs={48} />}
      </>}
      {t >= 7.0 && t < 15.4 && <>
        <PopChip x={540} y={480} at={7.4} l="Des outils d'analyse rigoureux" c={NAVY} ic="Wrench" fs={28} />
        <VerbCard x={140} y={570} w={800} at={9.5} c={DP_B} ic="ScanSearch" l="Décortiquer" sub="les situations" />
        <VerbCard x={140} y={770} w={800} at={12.2} c={DP_O} ic="Gavel" l="Décider" sub="de manière éclairée" />
        <VerbCard x={140} y={970} w={800} at={13.7} c={DP_G} ic="Zap" l="Agir" sub="avec précision" />
        <Medal x={900} y={1220} r={70} at={14.6} c={DP_R} ic="Crosshair" glow />
        <PopChip x={430} y={1220} at={14.4} l="Une précision chirurgicale" c={DP_R} fs={24} />
      </>}
      {t >= 15.4 && t < 23.0 && <>
        <PicFX src={IMG.direction} x={140} y={470} w={800} h={420} at={15.6} mode="blinds" tag="La base du management stratégique" c={DP_B} />
        <Medal x={330} y={1030} r={80} at={19.7} c={DP_Y} ic="Lightbulb" glow out={21.3} />
        {t > 21.3 && <Medal x={330} y={1030} r={80} at={21.3} c="#999" ic="Lightbulb" />}
        <PopChip x={700} y={990} at={20.2} l="L'intuition, c'est bien…" c={INK} fs={26} />
        <PopChip x={700} y={1090} at={22.6} l="… mais elle a ses limites" c={DP_R} ic="TriangleAlert" fs={26} />
      </>}
      {t >= 23.0 && <>
        <Counter y={450} at={24.6} to={14} dur={0.9} label="outils d'analyse" />
        <ToolGrid14 y={860} at={25.2} lit={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]} seq={0.1} />
        <PopChip x={540} y={1170} at={26.9} l="Les leviers de la performance" c={DP_G} ic="TrendingUp" fs={28} />
      </>}
    </>
  );
};

const StFond: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Landmark', 'Compass', 'MapPin', 'Flag', 'Building2', 'Target']} a={30.6} b={73.0} c={DP_B} />
      {t < 37.2 && <>
        <PicFX src={IMG.piliers} x={140} y={470} w={800} h={400} at={30.7} mode="tiles" tag="Section 1 · Les fondations" c={DP_B} />
        <ToolGrid14 y={930} at={32.2} lit={[1, 2]} />
        <PopChip x={540} y={1240} at={34.1} l="Le socle de tout l'édifice" c={NAVY} ic="Building2" fs={28} />
      </>}
      <ToolBanner n={1} l="Le plan stratégique" at={40.3} y={440} out={57.3} c={DP_B} kind="OUTIL" of={14} />
      {t >= 37.2 && t < 49.7 && <>
        <PopChip x={540} y={480} at={37.6} l="Le point de départ incontournable" c={INK} ic="Flag" fs={26} out={40.2} />
        <PicFX src={IMG.plan} x={140} y={600} w={800} h={300} at={41.5} mode="shutter" tag="Le cadre de référence" c={DP_B} />
        <TimeArrow y={1050} at={44.3} items={[['Noir sur blanc', 45.8], ['Orientations', 46.6], ['Objectifs', 47.4], ['Long terme', 47.9]]} />
      </>}
      {t >= 49.7 && t < 57.4 && <>
        <Boussole cx={540} cy={840} r={230} at={50.2} lock={51.4} />
        {t > 51.6 && <Crossed x={140} y={1110} w={800} at={51.7} strike={52.5} l="Naviguer à vue" fs={32} />}
        <PopChip x={540} y={1250} at={53.3} l="On sait tous comment ça se termine" c={DP_R} ic="TriangleAlert" fs={24} />
      </>}
      <ToolBanner n={2} l="Le Business Model Canvas" at={58.4} y={440} out={72.9} c={DP_B} kind="OUTIL" of={14} />
      {t >= 57.4 && t < 69.6 && <>
        <BmcCanvas y={600} at={59.3} step={0.17} glow={64.4} />
        <PopChip x={230} y={1140} at={65.8} l="Créer" c={DP_B} ic="Sparkles" fs={28} />
        <PopChip x={540} y={1140} at={66.6} l="Délivrer" c={DP_O} ic="Truck" fs={28} />
        <PopChip x={850} y={1140} at={67.4} l="Capturer" c={DP_G} ic="Wallet" fs={28} />
        <PopChip x={540} y={1240} at={61.6} l="Le modèle économique, en un coup d'œil" c={NAVY} ic="Eye" fs={22} />
      </>}
      {t >= 69.6 && <>
        <PicFX src={IMG.archi} x={140} y={600} w={800} h={400} at={69.8} mode="zoom" tag="La cartographie de votre moteur économique" c={DP_B} kb={[1.0, 1.15, 0, 0]} />
        <Medal x={540} y={1110} r={75} at={71.8} c={DP_O} ic="Cog" glow />
      </>}
    </>
  );
};

const StEnv: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Globe', 'CloudSun', 'Radar', 'Eye', 'Telescope', 'Signpost']} a={74.1} b={141.2} c={DP_O} />
      {t < 81.9 && <>
        <PicFX src={IMG.horizon} x={140} y={470} w={800} h={400} at={74.2} mode="tiles" tag="Section 2 · L'analyse de l'environnement" c={DP_O} />
        <ToolGrid14 y={930} at={76.5} lit={[3, 4, 5]} />
        <PopChip x={540} y={1240} at={80.0} l="Une entreprise ne vit pas dans une bulle" c={DP_O} ic="Globe" fs={24} />
      </>}
      <ToolBanner n={3} l="La matrice SWOT" at={86.0} y={440} out={99.0} c={DP_O} kind="OUTIL" of={14} />
      {t >= 81.9 && t < 99.1 && <>
        {t < 86.6 && <><PopChip x={300} y={620} at={84.4} l="L'interne" c={DP_B} ic="Building2" fs={30} /><Bridge x0={380} x1={700} y={700} at={84.6} /><PopChip x={780} y={620} at={85.0} l="L'externe" c={DP_O} ic="Globe" fs={30} /></>}
        <SwotGrid y={590} at={86.8} items={[[IMG.forces, 'F', 'Forces', DP_G, 90.3], [IMG.desordre, 'F', 'Faiblesses', DP_O, 90.8], [IMG.horizon, 'O', 'Opportunités', DP_B, 95.8], [IMG.orage, 'M', 'Menaces', DP_R, 97.5]]} />
      </>}
      <ToolBanner n={4} l="L'analyse PESTEL" at={102.4} y={440} out={118.9} c={DP_O} kind="OUTIL" of={14} />
      {t >= 99.1 && t < 106.5 && <>
        <PopChip x={540} y={480} at={100.3} l="Menaces et opportunités externes" c={DP_R} ic="Eye" fs={26} out={102.3} />
        <PhotoRadar src={IMG.tablette} x={140} y={610} w={800} h={420} at={103.2} tag="Un radar à très large spectre" />
        <PopChip x={540} y={1100} at={105.3} l="Très large spectre" c={DP_O} ic="Radar" fs={26} />
      </>}
      {t >= 106.5 && t < 119.0 && <>
        <RadarSweep cx={540} cy={890} r={320} at={106.6} items={[['P', 'Politique', DP_B, 110.2], ['E', 'Économique', DP_O, 110.9], ['S', 'Socioculturel', DP_V, 111.6], ['T', 'Technologique', DP_T, 112.5], ['E', 'Environnemental', DP_G, 113.3], ['L', 'Légal', DP_R, 114.3]]} />
        {t > 116.4 && <Stamp2 x={540} y={1290} at={116.5} l="LES LAMES DE FOND" c={DP_R} fs={36} />}
      </>}
      <ToolBanner n={5} l="Les cinq forces de Porter" at={125.0} y={440} out={141.1} c={DP_O} kind="OUTIL" of={14} />
      {t >= 119.0 && t < 128.4 && <>
        <PicFX src={IMG.salle} x={140} y={610} w={800} h={420} at={120.5} mode="zoom" tag="De la macroéconomie à l'industrie" c={DP_O} kb={[1.0, 1.35, 0, 0]} />
        <PopChip x={540} y={1110} at={127.0} l="Indispensable" c={DP_R} ic="Zap" fs={30} />
      </>}
      {t >= 128.4 && <>
        <FiveForces cy={900} at={128.5} center={['Concurrents directs', 129.9]} nodes={[['Fournisseurs', 'Truck', DP_B, 136.7], ['Substitution', 'Shuffle', DP_V, 139.3], ['Clients', 'Users', DP_G, 137.4], ['Nouveaux entrants', 'UserPlus', DP_O, 133.3]]} />
        <PopChip x={540} y={1290} at={131.4} l="Beaucoup plus fin que ça" c={INK} ic="ScanSearch" fs={24} />
      </>}
    </>
  );
};

const StCroiss: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['TrendingUp', 'Rocket', 'Target', 'Megaphone', 'Coins', 'Package']} a={142.3} b={201.4} c={DP_G} />
      {t < 150.2 && <>
        <PicFX src={IMG.reunion} x={140} y={470} w={800} h={400} at={142.4} mode="tiles" tag="Section 3 · Croissance et positionnement" c={DP_G} />
        <ToolGrid14 y={930} at={144.3} lit={[6, 7, 8]} />
        <PopChip x={540} y={1240} at={148.0} l="Verrouiller un vrai positionnement" c={DP_G} ic="Lock" fs={26} />
      </>}
      <ToolBanner n={6} l="Le marketing mix" at={154.1} y={440} out={166.6} c={DP_G} kind="OUTIL" of={14} />
      {t >= 150.2 && t < 164.0 && <>
        <PopChip x={540} y={480} at={152.1} l="Des actions tangibles" c={INK} ic="Hammer" fs={26} out={154.0} />
        <VerbCard x={70} y={610} w={455} at={160.1} c={DP_B} ic="Package" l="Produit" />
        <VerbCard x={555} y={610} w={455} at={161.0} c={DP_O} ic="Coins" l="Prix" />
        <VerbCard x={70} y={810} w={455} at={161.7} c={DP_G} ic="Truck" l="Distribution" />
        <VerbCard x={555} y={810} w={455} at={162.8} c={DP_V} ic="Megaphone" l="Communication" />
        <PopChip x={540} y={1060} at={156.7} l="Orchestré de façon presque militaire" c={NAVY} ic="Flag" fs={24} />
        <PopChip x={540} y={1160} at={158.9} l="Quatre piliers" c={DP_G} ic="Layers" fs={26} />
      </>}
      {t >= 164.0 && t < 166.7 && <>
        <Bullseye cx={540} cy={850} at={164.1} hit={165.4} />
        <PopChip x={540} y={1150} at={166.0} l="Un maximum d'impact" c={DP_R} ic="Crosshair" fs={30} />
      </>}
      <ToolBanner n={7} l="La matrice d'Ansoff" at={171.0} y={440} out={185.9} c={DP_G} kind="OUTIL" of={14} />
      {t >= 166.7 && t < 186.0 && <>
        {t < 173.0 && <><Boussole cx={540} cy={820} r={200} at={168.4} lock={170.0} /><PopChip x={540} y={1110} at={169.2} l="Quelle direction pour la croissance ?" c={DP_G} ic="Signpost" fs={24} /></>}
        {t >= 173.0 && <Quad y={640} at={173.2} S={300} ax={['Produits', 'Marchés']} cols={['EXISTANTS', 'NOUVEAUX']} rows={['EXISTANTS', 'NOUVEAUX']} items={[['Pénétration de marché', 'Target', DP_G, 178.1], ['Innovation produit', 'Lightbulb', DP_O, 181.1], ['Nouveaux marchés', 'Globe', DP_B, 179.6], ['Diversification', 'Shuffle', DP_R, 184.4, true]]} />}
        {t >= 173.0 && <PopChip x={540} y={1345} at={176.4} l="4 options bien nettes" c={NAVY} ic="Grid2x2" fs={22} />}
      </>}
      <ToolBanner n={8} l="Les groupes stratégiques" at={192.0} y={440} out={201.3} c={DP_G} kind="OUTIL" of={14} />
      {t >= 186.0 && t < 194.3 && <>
        <PopChip x={540} y={480} at={186.5} l="Sécuriser la croissance" c={DP_G} ic="ShieldCheck" fs={26} out={191.9} />
        <PicFX src={IMG.bistrot} x={140} y={600} w={800} h={420} at={188.4} mode="blinds" tag="Qui sont ses voisins immédiats ?" c={DP_G} />
        <PopChip x={540} y={1100} at={189.3} l="Ses voisins immédiats" c={DP_O} ic="Users" fs={26} />
      </>}
      {t >= 194.3 && <>
        <ClusterMap y={590} at={194.4} group={195.0} watch={199.2} />
        <PopChip x={540} y={1340} at={198.0} l="Anticiper leurs mouvements" c={DP_R} ic="Eye" fs={22} />
      </>}
    </>
  );
};

const StAvant: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Lock', 'Award', 'Shield', 'Gem', 'Key', 'Trophy']} a={202.5} b={263.6} c={DP_V} />
      {t < 215.6 && <>
        <PicFX src={IMG.base} x={140} y={470} w={800} h={400} at={202.6} mode="tiles" tag="Section 4 · L'avantage concurrentiel" c={DP_V} />
        <ToolGrid14 y={930} at={205.3} lit={[9, 10, 11]} />
        <PopChip x={300} y={1240} at={209.0} l="À l'intérieur" c={DP_V} ic="ScanSearch" fs={24} />
        <PopChip x={760} y={1240} at={213.0} l="Impossible à copier" c={DP_R} ic="Lock" fs={24} />
      </>}
      <ToolBanner n={9} l="La chaîne de valeur" at={217.0} y={440} out={230.7} c={DP_V} kind="OUTIL" of={14} />
      {t >= 215.6 && t < 230.8 && <>
        <PopChip x={540} y={620} at={219.1} l="Étape par étape" c={INK} ic="ListOrdered" fs={26} />
        <ValueChain y={720} at={219.0} steps={[['Approvi- sionnement', 'Package', 219.9], ['Production', 'Factory', 220.8], ['Logistique', 'Truck', 221.4], ['Vente', 'Store', 222.0], ['Service', 'Handshake', 222.4]]} marge={229.3} />
        <PopChip x={540} y={1000} at={224.8} l="Où l'on crée de la valeur pour le client" c={DP_V} ic="Gem" fs={24} />
        <PopChip x={540} y={1100} at={227.4} l="En décortiquant les rouages" c={NAVY} ic="Cog" fs={24} />
      </>}
      <ToolBanner n={10} l="Les facteurs clés de succès" at={233.4} y={440} out={245.8} c={DP_V} kind="OUTIL" of={14} />
      {t >= 230.8 && t < 245.9 && <>
        <CheckList x={140} y={600} w={800} at={231.2} items={[['Isolés par la dissection', 232.2], ['Dictés par le marché', 236.5], ['Incontournables', 235.8], ['À maîtriser absolument', 239.8]]} />
        {t > 241.4 && <Stamp2 x={540} y={1060} at={241.5} l="SORTIE DE ROUTE ASSURÉE" c={DP_R} fs={36} />}
        <PopChip x={540} y={1220} at={244.0} l="Aucune impasse possible" c={DP_R} ic="Ban" fs={26} />
      </>}
      <ToolBanner n={11} l="Le modèle VRIO" at={250.8} y={440} out={263.5} c={DP_V} kind="OUTIL" of={14} />
      {t >= 245.9 && <>
        {t < 252.3 && <><PicFX src={IMG.forces} x={140} y={600} w={800} h={400} at={246.2} mode="shutter" tag="Nos forces sont-elles de vrais atouts ?" c={DP_V} /><Stamp2 x={540} y={1110} at={250.2} l="CRASH TEST" c={DP_R} fs={52} /></>}
        <LetterCards y={610} at={252.4} items={[['V', 'Valorisables', DP_B, 255.1], ['R', 'Rares', DP_O, 255.6], ['I', 'Inimitables', DP_V, 256.3], ['O', 'Organisées', DP_G, 258.1]]} />
        {t > 252.3 && <PopChip x={540} y={990} at={253.2} l="Ressources et compétences" c={INK} ic="Briefcase" fs={26} />}
        <Medal x={540} y={1130} r={75} at={260.0} c={TO_GOLD} ic="Trophy" glow />
        <PopChip x={540} y={1260} at={261.3} l="Un avantage qui dure dans le temps" c={DP_G} ic="Hourglass" fs={24} />
      </>}
    </>
  );
};

const StPort: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Briefcase', 'ChartPie', 'Coins', 'Star', 'Milk', 'ChartColumn']} a={264.7} b={307.7} c={DP_T} />
      {t < 273.9 && <>
        <PicFX src={IMG.tablette} x={140} y={470} w={800} h={400} at={264.8} mode="tiles" tag="Section 5 · La gestion de portefeuille" c={DP_T} />
        <ToolGrid14 y={930} at={267.3} lit={[12, 13]} />
        <PopChip x={540} y={1240} at={270.4} l="Allouer ses ressources intelligemment" c={DP_T} ic="Coins" fs={24} />
      </>}
      <ToolBanner n={12} l="La matrice McKinsey" at={275.6} y={440} out={290.4} c={DP_T} kind="OUTIL" of={14} />
      {t >= 273.9 && t < 290.5 && <>
        <PopChip x={540} y={590} at={277.2} l="Un filtre de décision" c={INK} ic="Filter" fs={24} />
        <Grid9 y={680} at={276.9} ax={["Attrait de l'activité", 'Position concurrentielle']} axAt={[279.5, 282.1]} hot={[[0, 0, 'Investir', 286.3], [2, 2, 'Se désengager', 289.2]]} />
      </>}
      <ToolBanner n={13} l="La matrice BCG" at={292.8} y={440} out={307.6} c={DP_T} kind="OUTIL" of={14} />
      {t >= 290.5 && <>
        <Quad y={650} at={293.5} S={290} ax={['Part de marché relative', 'Croissance du marché']} cols={['FORTE', 'FAIBLE']} rows={['FORTE', 'FAIBLE']} items={[['Étoiles', 'Star', DP_Y, 306.0], ['Dilemmes', 'CircleHelp', DP_V, 999], ['Vaches à lait', 'Milk', DP_G, 302.2], ['Poids morts', 'TrendingDown', '#999', 999]]} />
        <PopChip x={540} y={560} at={294.2} l="Une lecture instantanée" c={INK} ic="Eye" fs={24} out={297.8} />
        <CoinFlow x0={390} y0={1000} x1={390} y1={700} at={303.9} />
        <PopChip x={540} y={1345} at={303.9} l="Des activités rentables qui financent demain" c={DP_G} ic="Coins" fs={22} />
      </>}
    </>
  );
};

const StDecide: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Network', 'Users', 'Handshake', 'Cog', 'Heart', 'Workflow']} a={308.8} b={358.4} c={DP_R} />
      {t < 319.9 && <>
        <PicFX src={IMG.triple} x={140} y={470} w={800} h={400} at={308.9} mode="tiles" tag="Section 6 · Décisions et actions cohérentes" c={DP_R} />
        <ToolGrid14 y={930} at={311.2} lit={[14]} />
        <PopChip x={300} y={1240} at={313.6} l="Atterrir" c={DP_O} ic="Plane" fs={26} />
        <PopChip x={760} y={1240} at={316.1} l="L'alignement" c={DP_R} ic="Workflow" fs={26} />
      </>}
      {t >= 319.9 && t < 323.5 && <>
        <PopChip x={540} y={560} at={320.2} l="Une exécution parfaite" c={INK} ic="Rocket" fs={28} />
        <BigWord y={720} at={322.0} l="ALIGNEMENT" fs={118} />
      </>}
      <ToolBanner n={14} l="Le modèle des 7S" at={324.9} y={440} out={336.8} c={DP_R} kind="OUTIL" of={14} />
      {t >= 323.5 && t < 336.8 && <>
        <SevenS cx={540} cy={920} r={300} at={326.0} core={335.6} nodes={[['Stratégie', 'Target', DP_B, 327.2], ['Structure', 'Network', DP_O, 330.6], ['Systèmes', 'Cog', DP_T, 331.6], ['Style', 'Crown', DP_V, 333.0], ['Équipes', 'Users', DP_G, 334.1], ['Compétences', 'GraduationCap', DP_R, 334.7]]} />
      </>}
      {t >= 336.8 && t < 344.1 && <>
        <PicFX src={IMG.base} x={140} y={480} w={800} h={420} at={337.1} mode="wipe" tag="Le ciment qui empêche la maison de s'effondrer" c={DP_R} />
        {t > 340.4 && <Stamp2 x={540} y={990} at={340.5} l="ATTENTION AU PIÈGE" c={DP_R} fs={40} />}
        {t > 342.6 && <Crossed x={140} y={1120} w={800} at={342.7} strike={343.6} l="Une formule magique" fs={32} />}
      </>}
      {t >= 344.1 && t < 350.0 && <>
        <ToolGrid14 y={560} at={344.2} lit={[]} seq={0.04} />
        <PopChip x={540} y={880} at={344.8} l="Aucun outil, même le plus brillant…" c={INK} ic="Sparkles" fs={26} />
        <PopChip x={540} y={990} at={346.9} l="… ne se suffit à lui-même" c={DP_R} ic="Ban" fs={26} />
        <PopChip x={540} y={1110} at={348.6} l="La vraie compétence managériale" c={DP_G} ic="Award" fs={26} />
      </>}
      {t >= 350.0 && <>
        <VerbCard x={140} y={500} w={800} at={350.6} c={DP_B} ic="Filter" l="Choisir" sub="les outils" />
        <VerbCard x={140} y={700} w={800} at={351.7} c={DP_O} ic="Shuffle" l="Croiser" sub="leurs résultats" />
        <VerbCard x={140} y={900} w={800} at={353.2} c={DP_G} ic="Gavel" l="Transformer" sub="en décision concrète" />
        {t > 356.9 && <Stamp2 x={540} y={1180} at={357.0} l="TRANCHER DANS LE VIF" c={DP_R} fs={40} />}
      </>}
    </>
  );
};

const StEnd: React.FC = () => {
  const t = useT();
  return (
    <>
      <Floaters icons={['Rocket', 'Flag', 'Target', 'Eye', 'Zap', 'Compass']} a={359.5} b={OUTRO_AT} c={NAVY} />
      {t < 369.2 && <>
        <PopChip x={540} y={480} at={359.4} l="Gardons ça en tête" c={INK} ic="Brain" fs={26} />
        <PhaseBar y={590} at={361.1} a={['Un diagnostic ultra rigoureux', 363.5]} b={['Une exécution implacable', 368.3]} />
        {t > 365.6 && <Stamp2 x={540} y={1110} at={365.7} l="SINON, ELLE MEURT" c={DP_R} fs={44} out={368.2} />}
      </>}
      {t >= 369.2 && t < 373.7 && <>
        <PhotoWall srcs={ST_FILM.slice(0, 6)} x={110} y={480} w={860} h={560} cols={3} at={369.3} step={0.12} />
        <PopChip x={540} y={1110} at={369.6} l="Les outils sont sur la table" c={NAVY} ic="Wrench" fs={26} />
        <PopChip x={540} y={1210} at={371.9} l="La théorie, on la connaît" c={DP_G} ic="BookOpen" fs={26} />
      </>}
      {t >= 373.7 && <>
        <PicFX src={IMG.courage} x={140} y={470} w={800} h={460} at={373.8} mode="iris" tag="Regarder la réalité en face" c={NAVY} kb={[1.0, 1.1, 0, 0]} />
        <PopChip x={540} y={1000} at={376.1} l="Le courage" c={DP_O} ic="Flame" fs={30} />
        {t > 378.8 && <Stamp2 x={540} y={1150} at={378.9} l="PASSER À L'ACTION" c={DP_G} fs={46} />}
      </>}
    </>
  );
};

/* ═════════════ Pack « 25 techniques » : caméra, lumière, texture, typographie et transitions posées sur toute la capsule ═════════════ */
const SW_IMPACT = [19.36, 47.44, 52.16, 90.12, 117.6, 182.24, 190.32, 257.4];
const SW_SCENE = [2.0, 7.0, 14.04, 18.2, 23.1, 28.9, 36.48, 44.72, 48.64, 70.64, 93.5, 99.2, 110.12, 119.04, 140.16, 147.16, 158.3, 168.24, 173.52, 187.12, 205.81, 222.0, 231.92, 256.92, 264.24, 279.6, 286.04, 292.44, 299.6, 306.16, 313.1];
const SW_GYRO = [21.9, 92.3, 157.1, 220.8, 278.4, 298.5];
const swDecay = (t: number, a: number, d = 0.35) => (t >= a && t < a + d ? 1 - (t - a) / d : 0);

/* T1 + T2 + T3 — caméra : secousse amortie sur chaque impact, travelling avant continu dans chaque scène, punch-in ciblé sur la case verrouillée */
const SwCam: React.FC<{children: React.ReactNode}> = ({children}) => {
  const t = useT();
  let sx = 0, sy = 0;
  SW_IMPACT.forEach((a, i) => { const d = swDecay(t, a, 0.38); if (d > 0) { const u = t - a; sx += Math.sin(u * 70 + i) * 11 * d; sy += Math.cos(u * 55 + i * 2) * 8 * d; } });
  const si = SW_SCENE.reduce((acc, a, k) => (t >= a ? k : acc), -1);
  const s0 = si >= 0 ? SW_SCENE[si] : 0, s1 = si >= 0 && si + 1 < SW_SCENE.length ? SW_SCENE[si + 1] : OUTRO_AT;
  const dolly = si >= 0 ? 1 + 0.028 * prog(t, s0, s1, (v: number) => v) : 1;
  const pin = 0;
  const thru = prog(t, 999, 999.2, easeIn) * (1 - prog(t, 999.2, 999.4, easeOut));
  const tilt = si >= 0 ? (1 - prog(t, s0, s0 + 0.5, easeOut)) * 10 : 0;
  return <AbsoluteFill style={{transformOrigin: pin > 0 ? '540px 900px' : '540px 900px', transform: `perspective(1800px) rotateX(${tilt}deg) translate(${sx}px, ${sy}px) scale(${dolly * (1 + 0.1 * pin) * (1 + 0.7 * thru)})`, filter: thru > 0.02 ? `blur(${thru * 9}px)` : undefined, opacity: 1 - 0.5 * thru}}>{children}</AbsoluteFill>;
};

/* T4 — onde de choc plein écran à chaque impact */
const SwShock: React.FC = () => {
  const t = useT();
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none'}}>{SW_IMPACT.map((a, i) => { const u = t - a; if (u < 0 || u > 0.6) return null; const q = u / 0.6; return <circle key={i} cx={540} cy={900} r={80 + q * 900} fill="none" stroke={SW_C[i % 9]} strokeWidth={26 * (1 - q)} opacity={0.35 * (1 - q)} />; })}</svg>;
};

/* T5 — flash blanc de coupe à l'ouverture de chaque gyrophare */
const SwFlash: React.FC = () => {
  const t = useT();
  const o = SW_GYRO.reduce((m, a) => Math.max(m, swDecay(t, a, 0.14)), 0);
  return o > 0 ? <AbsoluteFill style={{zIndex: 36, background: '#fff', opacity: 0.7 * o, pointerEvents: 'none'}} /> : null;
};

/* T6 — fuite de lumière chaude en diagonale à l'entrée de chaque scène */
const SwLeak: React.FC = () => {
  const t = useT();
  const a = SW_SCENE.find((x) => t >= x && t < x + 0.9);
  if (a === undefined) return null;
  const q = (t - a) / 0.9;
  return <AbsoluteFill style={{zIndex: 33, pointerEvents: 'none', mixBlendMode: 'screen', opacity: Math.sin(q * Math.PI) * 0.9, background: `linear-gradient(115deg, transparent ${q * 140 - 40}%, rgba(255,196,110,0.55) ${q * 140 - 20}%, rgba(255,240,200,0.7) ${q * 140 - 12}%, rgba(255,150,90,0.35) ${q * 140 - 4}%, transparent ${q * 140 + 10}%)`}} />;
};

/* T7 — vignette dynamique : bords qui rougissent sur les moments de danger */
const SwVignette: React.FC = () => {
  const t = useT();
  const W2: [number, number][] = [[11.43, 12.4], [93.3, 94.3]];
  const danger = W2.reduce((m, [a, b]) => Math.max(m, prog(t, a, a + 0.2) * (1 - prog(t, b - 0.3, b))), 0);
  return <AbsoluteFill style={{zIndex: 32, pointerEvents: 'none', background: `radial-gradient(ellipse 75% 60% at 50% 50%, transparent 55%, rgba(${Math.round(lerp(20, 215, danger))},${Math.round(lerp(30, 38, danger))},${Math.round(lerp(60, 61, danger))},${0.1 + 0.25 * danger}) 100%)`}} />;
};

/* T8 — grain argentique animé sur toute l'image */
const SwGrain: React.FC = () => {
  const t = useT();
  const seed = Math.floor(t * 30) % 97;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 115, pointerEvents: 'none', opacity: 0.06, mixBlendMode: 'multiply'}}><filter id={`rbg${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} /><feColorMatrix type="saturate" values="0" /></filter><rect width={1080} height={1920} filter={`url(#rbg${seed})`} /></svg>;
};

/* T9 — mot-choc cinétique plein écran sur le verbe de chaque principe */
const SW_SLAM: [number, string, string][] = [];
const SwSlam: React.FC = () => {
  const t = useT();
  const ghost = SW_SLAM.find(([a]) => t >= a + 0.3 && t < a + 0.95);
  const w = SW_SLAM.find(([a]) => t >= a && t < a + 0.42);
  const gEl = ghost ? (() => { const [a, l, c] = ghost; const q = prog(t, a + 0.3, a + 0.95, easeOut); return <AbsoluteFill key="g" style={{zIndex: 37, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: Math.min(190, 1650 / l.length), letterSpacing: 4, color: 'transparent', WebkitTextStroke: `3px ${c}`, transform: `scale(${1 + 0.35 * q})`, opacity: 0.55 * (1 - q), marginTop: -40}}>{l}</div></AbsoluteFill>; })() : null;
  if (!w) return gEl;
  const [a, l, c] = w;
  const u = t - a;
  const inn = prog(t, a, a + 0.1, easeOut), out = prog(t, a + 0.27, a + 0.42, easeIn);
  const fs = Math.min(190, 1650 / l.length);
  return <>{gEl}<AbsoluteFill style={{zIndex: 38, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, letterSpacing: 4, color: '#fff', WebkitTextStroke: `6px ${NBK}`, textShadow: `10px 10px 0 ${c}, 20px 20px 0 ${NBK}`, transform: `translateY(${-out * 420}px) scale(${lerp(2.3, 1, inn) * (1 - 0.5 * out)}) skewX(${-8 + 8 * inn}deg)`, filter: `blur(${(1 - inn) * 10}px)`, opacity: inn * (1 - out), marginTop: -40 + u * 0}}>{l}</div></AbsoluteFill></>;
};

/* T10 — anneau de progression à neuf segments, en haut à droite */
const SwRing9: React.FC = () => {
  const t = useT();
  if (t < 2.8 || t > OUTRO_AT) return null;
  const cur = SW_GYRO.reduce((acc, a, k) => (t >= a + 0.5 ? k : acc), -1);
  const R = 46;
  const NS = SW_GYRO.length;
  const arc = (k: number) => { const a0 = -Math.PI / 2 + (k / NS) * Math.PI * 2 + 0.08, a1 = -Math.PI / 2 + ((k + 1) / NS) * Math.PI * 2 - 0.08; return `M ${Math.cos(a0) * R} ${Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R}`; };
  return <svg width={140} height={140} style={{position: 'absolute', left: 900, top: 44, zIndex: 41, opacity: pop(t, 2.8)}}><g transform="translate(70 70)"><circle r={60} fill="#fff" stroke={NBK} strokeWidth={5} /><g transform={`rotate(${t > ALLDONE ? (t - ALLDONE) * 420 : 0})`}>{Array.from({length: NS}, (_, k) => <path key={k} d={arc(k)} fill="none" stroke={k <= cur ? SW_C[k] : '#DDE2EA'} strokeWidth={k === cur ? 14 + 3 * Math.sin(t * 8) : 12} strokeLinecap="round" />)}</g><text y={11} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={30} fill={cur >= 0 ? SW_C[cur] : SwN}>QHSE</text></g></svg>;
};

/* T11 — projecteur : tout s'assombrit sauf la case verrouillée de la matrice */
const SwSpot: React.FC = () => {
  const t = useT();
  const q = prog(t, 999, 999.3, easeOut) * (1 - prog(t, 999.5, 999.8, easeIn));
  if (q <= 0) return null;
  return <AbsoluteFill style={{zIndex: 33, pointerEvents: 'none', background: `radial-gradient(circle at 540px 900px, transparent ${lerp(520, 210, q)}px, rgba(8,18,40,${0.5 * q}) ${lerp(600, 280, q)}px)`}} />;
};

/* T12 — glitch numérique en tranches sur « dangereux » */
const SwGlitch: React.FC = () => {
  const t = useT();
  const g = Math.max(swDecay(t, 11.43, 0.3), swDecay(t, 93.3, 0.3), swDecay(t, 125.2, 0.3));
  if (g <= 0) return null;
  const f = Math.floor(t * 30);
  return <AbsoluteFill style={{zIndex: 37, pointerEvents: 'none'}}>{Array.from({length: 9}, (_, i) => { const y = 460 + random(`gy${f}${i}`) * 900, h = 8 + random(`gh${f}${i}`) * 50; const dx = (random(`gx${f}${i}`) - 0.5) * 120 * g; return <div key={i} style={{position: 'absolute', left: dx, top: y, width: 1080, height: h, background: i % 2 ? 'rgba(0,220,255,0.28)' : 'rgba(255,40,80,0.28)', mixBlendMode: 'multiply'}} />; })}</AbsoluteFill>;
};

/* T13 — étincelles étoilées sur les validations */
const SW_SPARK: [number, number, number][] = [];
const SwSparkle: React.FC = () => {
  const t = useT();
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 37, pointerEvents: 'none'}}>{SW_SPARK.map(([a, x, y], j) => { const u = t - a; if (u < 0 || u > 0.8) return null; return Array.from({length: 8}, (_, i) => { const ang = (i / 8) * Math.PI * 2 + j; const r = 50 + u * 160; const s = Math.sin((u / 0.8) * Math.PI) * (10 + (i % 3) * 5); return <path key={`${j}${i}`} d={`M 0 ${-s * 2} L ${s * 0.45} ${-s * 0.45} L ${s * 2} 0 L ${s * 0.45} ${s * 0.45} L 0 ${s * 2} L ${-s * 0.45} ${s * 0.45} L ${-s * 2} 0 L ${-s * 0.45} ${-s * 0.45} Z`} transform={`translate(${x + Math.cos(ang) * r} ${y + Math.sin(ang) * r}) rotate(${u * 200})`} fill={i % 2 ? SwY : '#fff'} stroke={NBK} strokeWidth={2} />; }); })}</svg>;
};

/* T14 — flare anamorphique : longue traînée horizontale de lumière */
const SwFlare: React.FC = () => {
  const t = useT();
  const F: [number, number][] = [[41.2, 1180], [129.2, 800], [211.6, 900], [263.0, 1200]];
  return <>{F.map(([a, y], i) => { const u = t - a; if (u < 0 || u > 0.7) return null; const q = Math.sin((u / 0.7) * Math.PI); return <div key={i} style={{position: 'absolute', left: 0, top: y - 40, width: 1080, height: 80, zIndex: 37, pointerEvents: 'none', mixBlendMode: 'screen', opacity: q}}><div style={{position: 'absolute', left: 0, top: 36, width: 1080, height: 8, background: 'linear-gradient(90deg, transparent, rgba(140,200,255,0.9) 30%, #fff 50%, rgba(140,200,255,0.9) 70%, transparent)'}} /><div style={{position: 'absolute', left: 540 - 60, top: -20, width: 120, height: 120, borderRadius: 60, background: 'radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,220,150,0.4) 40%, transparent 70%)'}} />{[0.2, 0.35, 0.68, 0.82].map((f, m) => <div key={m} style={{position: 'absolute', left: f * 1080 - 22, top: 18, width: 44, height: 44, borderRadius: 22, border: `3px solid ${SW_C[m * 2]}`, opacity: 0.6}} />)}</div>; })}</>;
};

/* T15 — lignes de vitesse radiales (départ du travailleur, envol des tuiles) */
const SwSpeed: React.FC = () => {
  const t = useT();
  const W: [number, number, number, number][] = [[11.43, 12.1, 300, 580], [125.2, 125.9, 790, 700]];
  const w = W.find(([a, b]) => t >= a && t < b);
  if (!w) return null;
  const [a, b, cx, cy] = w;
  const q = Math.sin(((t - a) / (b - a)) * Math.PI);
  const f = Math.floor(t * 30);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none', opacity: 0.5 * q}}><defs><clipPath id="swSp"><rect x={30} y={452} width={1020} height={930} /></clipPath></defs><g clipPath="url(#swSp)">{Array.from({length: 46}, (_, i) => { const ang = random(`sa${f}${i}`) * Math.PI * 2; const r0 = 260 + random(`sr${f}${i}`) * 200, r1 = r0 + 200 + random(`sl${f}${i}`) * 300; return <line key={i} x1={cx + Math.cos(ang) * r0} y1={cy + Math.sin(ang) * r0} x2={cx + Math.cos(ang) * r1} y2={cy + Math.sin(ang) * r1} stroke={SwN} strokeWidth={3 + (i % 3) * 2} strokeLinecap="round" />; })}</g></svg>;
};

/* T16 — volet liquide : une goutte marine aux bords ondulants avale la recherche et révèle la scène suivante */
const SwBlob: React.FC = () => {
  const t = useT();
  const a = 999;
  const u = t - a;
  if (u < 0 || u > 0.55) return null;
  const grow = prog(t, a, a + 0.23, easeIn), fade = prog(t, a + 0.25, a + 0.55, easeOut);
  const R = 1250 * grow + 300 * fade;
  const d = Array.from({length: 49}, (_, i) => { const th = (i / 48) * Math.PI * 2; const r = R * (1 + 0.07 * Math.sin(th * 6 + u * 18) + 0.04 * Math.sin(th * 11 - u * 25)); return `${i ? 'L' : 'M'} ${540 + Math.cos(th) * r} ${900 + Math.sin(th) * r}`; }).join(' ') + ' Z';
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 34, pointerEvents: 'none', opacity: 1 - fade}}><path d={d} fill={SwN} /></svg>;
};

/* T17 — ondulation lumineuse de la grille de fond à chaque arrivée de scène */
const SwRipple: React.FC = () => {
  const t = useT();
  const k = SW_SCENE.reduce((acc, a, i) => (t >= a && t < a + 1.2 ? i : acc), -1);
  if (k < 0) return null;
  const u = t - SW_SCENE[k];
  const c = SW_C[Math.min(8, k)];
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>{Array.from({length: 16 * 15}, (_, i) => { const x = 60 + (i % 16) * 64, y = 470 + Math.floor(i / 16) * 64; const dist = Math.hypot(x - 540, y - 900); const w = Math.max(0, 1 - Math.abs(dist - u * 900) / 90); return w > 0.02 ? <circle key={i} cx={x} cy={y} r={3 + 6 * w} fill={c} opacity={0.55 * w * (1 - u / 1.2)} /> : null; })}</svg>;
};

/* T18 — bokeh : grands disques flous de couleur qui dérivent lentement derrière tout */
const SwBokeh: React.FC = () => {
  const t = useT();
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{Array.from({length: 12}, (_, i) => { const x = 80 + random(`bx${i}`) * 920 + Math.sin(t * 0.3 + i) * 40, y = 500 + random(`by${i}`) * 850 + Math.cos(t * 0.25 + i * 2) * 50; const r = 50 + random(`br${i}`) * 90; return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: `radial-gradient(circle, ${SW_C[i % 9]}2E, ${SW_C[i % 9]}12 55%, transparent 72%)`}} />; })}</AbsoluteFill>;
};

/* T19 — texte qui se décode lettre à lettre (signes aléatoires puis la bonne lettre) */
const SwScramble: React.FC<{text: string; at: number; y: number; c: string; size?: number}> = ({text, at, y, c, size = 72}) => {
  const t = useT();
  if (t < at) return null;
  const f = Math.floor(t * 30);
  const G = '#%&@$?!*+=<>/\\';
  const s = text.split('').map((ch, i) => { const rv = at + 0.08 + i * 0.045; if (ch === ' ' || t >= rv) return ch; return G[Math.floor(random(`sc${f}${i}`) * G.length)]; }).join('');
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, display: 'flex', justifyContent: 'center', zIndex: 7}}><div style={{...nb('#fff', 10), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, padding: '6px 30px', fontFamily: 'monospace', fontWeight: 900, fontSize: size, letterSpacing: 8, color: c, opacity: pop(t, at, 0.15)}}>{s}</div></div>;
};

/* T20 — faisceaux volumétriques rotatifs derrière la pyramide */
const SwRays: React.FC<{at: number; cx: number; cy: number}> = ({at, cx, cy}) => {
  const t = useT();
  if (t < at) return null;
  const q = prog(t, at, at + 0.5, easeOut);
  return <div style={{position: 'absolute', left: cx - 700, top: cy - 700, width: 1400, height: 1400, zIndex: 2, pointerEvents: 'none', opacity: 0.85 * q, transform: `rotate(${(t - at) * 25}deg)`, background: 'repeating-conic-gradient(from 0deg, rgba(246,199,68,0.32) 0deg 7deg, transparent 7deg 20deg)', WebkitMaskImage: 'radial-gradient(circle, black 18%, transparent 62%)', maskImage: 'radial-gradient(circle, black 18%, transparent 62%)'}} />;
};

/* T21 — colorisation progressive : la photo trouvée passe du noir et blanc à la couleur */
const SwColorImg: React.FC<{src: string; a: number; b: number}> = ({src, a, b}) => {
  const t = useT();
  const q = prog(t, a, b, easeInOut);
  return <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: `grayscale(${1 - q}) contrast(${1.15 - 0.15 * q}) brightness(0.95)`, transform: `scale(${1.12 - 0.08 * q})`}} />;
};

/* T22 — reflet holographique : une bande irisée balaie le carrousel */
const SwHolo: React.FC = () => {
  const t = useT();
  const ring = false;
  if (!ring) return null;
  const u = (t / 1.1) % 1;
  return <div style={{position: 'absolute', left: 0, top: 460, width: 1080, height: 820, zIndex: 33, pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.55, background: `linear-gradient(105deg, transparent ${u * 160 - 40}%, rgba(255,120,200,0.45) ${u * 160 - 28}%, rgba(120,220,255,0.5) ${u * 160 - 18}%, rgba(255,240,140,0.45) ${u * 160 - 8}%, transparent ${u * 160 + 4}%)`}} />;
};

/* ═════════════ Pack « 15 effets de plus » ═════════════ */

/* E1 — rideau de lamelles : douze lames marine se ferment puis s'ouvrent à la sortie de la couverture */
const SwBlinds: React.FC = () => {
  const t = useT();
  if (t < 2.5 || t > 3.05) return null;
  return <AbsoluteFill style={{zIndex: 61, pointerEvents: 'none'}}>{Array.from({length: 12}, (_, i) => { const d = i * 0.012; const q = prog(t, 2.5 + d, 2.68 + d, easeIn) * (1 - prog(t, 2.72 + d, 2.92 + d, easeOut)); return <div key={i} style={{position: 'absolute', left: 0, top: i * 160, width: 1080, height: 160, transformOrigin: i % 2 ? '50% 0%' : '50% 100%', transform: `scaleY(${q})`, background: i % 2 ? SwN : '#12387F', borderBottom: q > 0.5 ? `4px solid ${SwY}` : undefined}} />; })}</AbsoluteFill>;
};

/* E2 — contour néon qui se trace autour de la scène à son entrée */
const SwNeon: React.FC = () => {
  const t = useT();
  const k = SW_SCENE.reduce((acc, a, i) => (t >= a && t < a + 1.1 ? i : acc), -1);
  if (k < 0) return null;
  const a = SW_SCENE[k], c = SW_C[Math.min(8, k)];
  const q = prog(t, a, a + 0.55, easeInOut), out = prog(t, a + 0.75, a + 1.1, easeIn);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none', opacity: 1 - out, filter: `drop-shadow(0 0 10px ${c}) drop-shadow(0 0 22px ${c})`}}><rect x={52} y={446} width={976} height={940} rx={36} fill="none" stroke={c} strokeWidth={6} pathLength={1} strokeDasharray={`${q} 1`} /></svg>;
};

/* E3 — paillettes dorées qui tombent en se balançant (couverture et final) */
const SwDust: React.FC<{a: number; b: number; z: number}> = ({a, b, z}) => {
  const t = useT();
  if (t < a || t > b) return null;
  const k = t - a;
  const o = prog(t, a, a + 0.3) * (1 - prog(t, b - 0.3, b));
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: z, pointerEvents: 'none', opacity: o}}>{Array.from({length: 46}, (_, i) => { const x = 40 + random(`dx${i}`) * 1000 + Math.sin(k * 2 + i) * 24; const y = ((random(`dy${i}`) * 1920 + k * (90 + random(`dv${i}`) * 120)) % 1920); const r = 2.5 + random(`dr${i}`) * 4; const tw = 0.5 + 0.5 * Math.sin(k * 9 + i * 1.7); return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? '#F6C744' : '#FFF3C4'} opacity={0.5 + 0.5 * tw} />; })}</svg>;
};

/* E4 — balayage laser : une ligne rouge scanne la matrice pendant qu'elle se remplit */
const SwLaser: React.FC = () => {
  const t = useT();
  if (t < 999 || t > 999.5) return null;
  const q = prog(t, 999, 999.5, easeInOut);
  const y = lerp(500, 1120, q);
  return <div style={{position: 'absolute', left: 60, top: y - 30, width: 960, height: 60, zIndex: 33, pointerEvents: 'none', background: 'linear-gradient(180deg, transparent, rgba(215,38,61,0.18) 45%, rgba(255,70,90,0.95) 50%, rgba(215,38,61,0.18) 55%, transparent)', boxShadow: '0 0 30px rgba(255,60,80,0.6)', opacity: Math.sin(q * Math.PI)}} />;
};

/* E5 — éclatement : la carte « dangereux » vole en éclats triangulaires */
const SwShatter: React.FC = () => {
  const t = useT();
  const a = 999, u = t - a;
  if (u < 0 || u > 0.9) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 37, pointerEvents: 'none'}}>{Array.from({length: 20}, (_, i) => { const ang = (i / 20) * Math.PI * 2 + random(`sh${i}`) * 0.4; const v = 380 + random(`sv${i}`) * 520; const x = 540 + Math.cos(ang) * v * u, y = 900 + Math.sin(ang) * v * u + 900 * u * u; const s = 18 + random(`ss${i}`) * 26; return <path key={i} d={`M 0 ${-s} L ${s * 0.9} ${s * 0.7} L ${-s * 0.8} ${s * 0.5} Z`} transform={`translate(${x} ${y}) rotate(${u * 720 * (random(`sr${i}`) - 0.5)})`} fill={i % 3 ? SwR : '#fff'} stroke={NBK} strokeWidth={3} opacity={1 - u / 0.9} />; })}</svg>;
};

/* E6 — ondes sonar sous les pastilles des instructions */
const SwSonar: React.FC = () => {
  const t = useT();
  const A = [41.2, 129.2, 263.0];
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none'}}>{A.map((a, i) => [0, 0.15, 0.3].map((d) => { const u = t - a - d; if (u < 0 || u > 0.8) return null; return <ellipse key={`${i}${d}`} cx={540} cy={1318} rx={80 + u * 520} ry={20 + u * 120} fill="none" stroke={[SwR, SwGold, SwG][i]} strokeWidth={8 * (1 - u / 0.8)} opacity={1 - u / 0.8} />; }))}</svg>;
};

/* E7 — confettis 3D qui retournent leur face en tombant (final) */
const SwConfetti: React.FC = () => {
  const t = useT();
  const a = 999, u = t - a;
  if (u < 0 || u > 1.0) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 37, pointerEvents: 'none'}}><defs><clipPath id="swCf"><rect x={30} y={452} width={1020} height={930} /></clipPath></defs><g clipPath="url(#swCf)">{Array.from({length: 56}, (_, i) => { const x0 = 60 + random(`cx${i}`) * 960; const y = 430 + u * (500 + random(`cy${i}`) * 500) - random(`cd${i}`) * 200; const x = x0 + Math.sin(u * 6 + i) * 30; const spin = u * (8 + random(`cs${i}`) * 10) + i; const sx = Math.abs(Math.cos(spin)); return <rect key={i} x={-10} y={-6} width={20} height={12} rx={2} fill={SW_C[i % 9]} transform={`translate(${x} ${y}) rotate(${spin * 40}) scale(${Math.max(0.08, sx)} 1)`} />; })}</g></svg>;
};

/* E8 — damier : la scène se révèle case par case en diagonale */
const SwChecker: React.FC = () => {
  const t = useT();
  const W: [number, string][] = [];
  const w = W.find(([a]) => t >= a && t < a + 0.6);
  if (!w) return null;
  const [a, c] = w;
  return <AbsoluteFill style={{zIndex: 34, pointerEvents: 'none'}}>{Array.from({length: 9 * 16}, (_, i) => { const cx = i % 9, cy = Math.floor(i / 9); const d = (cx + cy) * 0.016; const q = 1 - prog(t, a + d, a + d + 0.22, easeIn); return q > 0.01 ? <div key={i} style={{position: 'absolute', left: cx * 120, top: cy * 120, width: 120, height: 120, background: (cx + cy) % 2 ? c : hexMix(c, '#FFFFFF', 0.25), transform: `scale(${q}) rotate(${(1 - q) * 45}deg)`}} /> : null; })}</AbsoluteFill>;
};

/* E9 — tache d'encre qui se diffuse derrière la scène */
const SwInk: React.FC = () => {
  const t = useT();
  const W: [number, string][] = [];
  return <>{W.map(([a, c], j) => { const u = t - a; if (u < 0 || u > 2.2) return null; const q = prog(t, a, a + 0.9, easeOut); const R = 80 + q * 620; const d = Array.from({length: 61}, (_, i) => { const th = (i / 60) * Math.PI * 2; const r = R * (1 + 0.12 * Math.sin(th * 7 + j) + 0.06 * Math.sin(th * 13 + u * 2)); return `${i ? 'L' : 'M'} ${540 + Math.cos(th) * r} ${900 + Math.sin(th) * r * 0.9}`; }).join(' ') + ' Z'; return <svg key={j} width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: 0.1 * (1 - prog(t, a + 1.4, a + 2.2))}}><path d={d} fill={c} /></svg>; })}</>;
};

/* E10 — lucioles : points lumineux sur des courbes de Lissajous autour du centre (intro et final) */
const SwFireflies: React.FC = () => {
  const t = useT();
  const on = (t >= 283.0 && t < OUTRO_AT);
  if (!on) return null;
  const o = t < 4.5 ? prog(t, 2.6, 2.9) * (1 - prog(t, 4.2, 4.5)) : prog(t, 283.0, 283.15) * (1 - prog(t, OUTRO_AT - 0.1, OUTRO_AT));
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 33, pointerEvents: 'none', opacity: o}}>{Array.from({length: 24}, (_, i) => { const p = i * 0.7; const x = 540 + Math.sin(t * (1.1 + (i % 4) * 0.2) + p) * (330 + (i % 5) * 20), y = 860 + Math.sin(t * (1.7 + (i % 3) * 0.25) + p * 1.3) * (360 + (i % 4) * 15); const g = 0.5 + 0.5 * Math.sin(t * 7 + i); return <g key={i}><circle cx={x} cy={y} r={14 * g + 6} fill={SW_C[i % 9]} opacity={0.18} /><circle cx={x} cy={y} r={4 + 2 * g} fill="#fff" stroke={SW_C[i % 9]} strokeWidth={2} /></g>; })}</svg>;
};

/* E11 — barre de progression de lecture aux neuf couleurs, au ras du cadre bas */
const SwProgress: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT) return null;
  const q = Math.min(1, t / OUTRO_AT);
  return <div style={{position: 'absolute', left: 44, top: 1872, width: 992, height: 10, borderRadius: 5, background: 'rgba(20,20,20,0.12)', zIndex: 119, overflow: 'hidden'}}><div style={{width: `${q * 100}%`, height: '100%', background: `linear-gradient(90deg, ${SW_C.join(', ')})`, backgroundSize: '992px 10px'}} /></div>;
};
/* ═════════════ Outils de scène propres à la capsule ═════════════ */
const Center: React.FC<{y: number; children: React.ReactNode; z?: number}> = ({y, children, z = 4}) => <Abs x={0} y={y} w={1080} style={{display: 'flex', justifyContent: 'center', zIndex: z}}>{children}</Abs>;
/* ═════════════ Briques propres à « Le langage des panneaux de sécurité » ═════════════ */
type PkK = 'ban' | 'must' | 'warn' | 'safe' | 'fire' | 'ghs';
const PK_RED = '#D7263D', PK_BLUE = '#1F5BD8', PK_YEL = '#F6C700', PK_GRN = '#14A35A';
/* panneau dessiné : contour qui se trace, pictogramme qui apparaît, barre d'interdiction qui se tire */
const PkSign: React.FC<{x: number; y: number; s: number; at: number; k: PkK; ic: string; l?: string; out?: number; flash?: [number, number]; z?: number}> = ({x, y, s, at, k, ic, l, out, flash, z = 8}) => {
  const t = useT();
  if (t < at || (out !== undefined && t >= out)) return null;
  const e = Math.min(1.06, sp(t, at, 10, 10));
  const d = prog(t, at, at + 0.6, easeOut);
  const fl = flash && t >= flash[0] && t < flash[1] ? 0.5 + 0.5 * Math.sin((t - flash[0]) * 16) : 0;
  const icC = k === 'ban' || k === 'warn' || k === 'ghs' ? NBK : '#fff';
  const icY = k === 'warn' ? s * 0.6 : s * 0.5;
  const icS = k === 'warn' ? s * 0.36 : k === 'ghs' ? s * 0.38 : s * 0.46;
  const glow = k === 'warn' ? PK_YEL : k === 'must' ? PK_BLUE : k === 'safe' ? PK_GRN : PK_RED;
  const bp = prog(t, at + 0.45, at + 0.8, easeOut);
  return <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, zIndex: z}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: s, height: s, transform: `scale(${e * (1 + 0.06 * fl)}) rotate(${(1 - Math.min(1, e)) * -20}deg)`, filter: `drop-shadow(7px 7px 0 ${NBK})${fl ? ` drop-shadow(0 0 ${34 * fl}px ${glow})` : ''}`}}>
      <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: 0, top: 0}}>
        {k === 'ban' && <circle cx={50} cy={50} r={43} fill="#fff" stroke={PK_RED} strokeWidth={11} pathLength={1} strokeDasharray={`${d} 1`} />}
        {k === 'must' && <circle cx={50} cy={50} r={47} fill={PK_BLUE} stroke="#fff" strokeWidth={3} opacity={0.4 + 0.6 * d} />}
        {k === 'warn' && <polygon points="50,6 96,90 4,90" fill={PK_YEL} stroke={NBK} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} />}
        {(k === 'safe' || k === 'fire') && <rect x={4} y={4} width={92} height={92} rx={8} fill={k === 'safe' ? PK_GRN : PK_RED} stroke="#fff" strokeWidth={3} opacity={0.4 + 0.6 * d} />}
        {k === 'ghs' && <polygon points="50,3 97,50 50,97 3,50" fill="#fff" stroke={PK_RED} strokeWidth={8} strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} />}
      </svg>
      <div style={{position: 'absolute', left: 0, top: icY - icS / 2, width: s, height: icS, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: prog(t, at + 0.2, at + 0.5)}}>{ic === '!' ? <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: icS * 1.1, lineHeight: 1, color: NBK}}>!</div> : <Ico n={ic} size={icS} c={icC} />}</div>
      {k === 'ban' && bp > 0 && <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: 0, top: 0}}><line x1={20} y1={20} x2={lerp(20, 80, bp)} y2={lerp(20, 80, bp)} stroke={PK_RED} strokeWidth={11} /></svg>}
    </div>
    {l && <div style={{position: 'absolute', left: -80, right: -80, top: s + 20, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: Math.max(24, Math.min(34, s * 0.13)), color: glow === PK_YEL ? INK : glow, lineHeight: 1.1, opacity: prog(t, at + 0.3, at + 0.6)}}>{l}</div>}
  </div>;
};
/* ligne de grammaire : forme + couleur = sens */
const PkRule: React.FC<{y: number; at: number; k: PkK; ic: string; l: string; sub: string; c: string}> = ({y, at, k, ic, l, sub, c}) => {
  const t = useT();
  if (t < at) return null;
  const p = prog(t, at, at + 0.45, easeOut);
  return <div style={{position: 'absolute', left: 60 + (1 - p) * 900, top: y, width: 960, height: 140, zIndex: 7, ...nb('#fff', 7), borderColor: NBK, opacity: Math.min(1, p * 1.5)}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, background: c}} />
    <PkSign x={105} y={68} s={108} at={at + 0.15} k={k} ic={ic} />
    <div style={{position: 'absolute', left: 196, top: 20, fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: c === PK_YEL ? INK : c}}>{l}</div>
    <div style={{position: 'absolute', left: 196, top: 82, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, letterSpacing: 1}}>= {sub}</div>
  </div>;
};
/* panneau vert d'évacuation : un petit bonhomme qui court vers la porte */
const PkRunner: React.FC<{x: number; y: number; w: number; at: number}> = ({x, y, w, at}) => {
  const t = useT();
  if (t < at) return null;
  const e = Math.min(1.05, sp(t, at, 10, 10));
  const h = w / 2, sw = Math.sin((t - at) * 7) * 24;
  const L = (bx: number, by: number, len: number, a: number) => <line x1={bx} y1={by} x2={bx + len * Math.cos(a * Math.PI / 180)} y2={by + len * Math.sin(a * Math.PI / 180)} stroke="#fff" strokeWidth={8} strokeLinecap="round" />;
  const run = prog(t, at + 0.3, at + 1.1, easeOut);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 8, transform: `scale(${e})`, background: PK_GRN, border: `7px solid ${NBK}`, borderRadius: 18, boxShadow: `9px 9px 0 ${NBK}, 0 0 ${22 + 14 * Math.sin(t * 4)}px ${PK_GRN}`, overflow: 'hidden'}}>
    <svg width={w - 14} height={h - 14} viewBox="0 0 200 100" style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={138} y={12} width={48} height={78} rx={2} fill="none" stroke="#fff" strokeWidth={6} />
      <line x1={14} y1={52} x2={14 + 32 * run} y2={52} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      {run > 0.9 && <polygon points="44,41 60,52 44,63" fill="#fff" />}
      <g transform={`translate(${(run - 1) * 30} 0)`}>
        <circle cx={104} cy={22} r={9} fill="#fff" />
        <line x1={99} y1={35} x2={88} y2={62} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        {L(98, 38, 20, -15 + sw * 0.8)}{L(98, 38, 20, 160 - sw * 0.8)}
        {L(88, 62, 26, 55 + sw)}{L(88, 62, 26, 125 - sw)}
      </g>
    </svg>
  </div>;
};
/* frise de dates : la ligne avance d'une date prononcée à la suivante */
const PkDates: React.FC<{y: number; at: number; items: [string, string, number][]; c?: string}> = ({y, at, items, c = PK_GRN}) => {
  const t = useT();
  if (t < at) return null;
  const n = items.length, X = (i: number) => 190 + i * (700 / (n - 1));
  const last = items.reduce((k, it, i) => (t >= it[2] ? i : k), -1);
  const xe = last < 0 ? 190 : lerp(last === 0 ? 190 : X(last - 1), X(last), prog(t, items[last][2], items[last][2] + 0.5, easeOut));
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 270, zIndex: 7, opacity: prog(t, at, at + 0.3)}}>
    <svg width={1080} height={270} style={{position: 'absolute', left: 0, top: 0}}><line x1={190} y1={70} x2={890} y2={70} stroke="#D9D0BC" strokeWidth={12} strokeLinecap="round" /><line x1={190} y1={70} x2={xe} y2={70} stroke={c} strokeWidth={12} strokeLinecap="round" /></svg>
    {items.map(([yr, l, a], i) => { if (t < a) return null; const k = Math.min(1.1, sp(t, a, 10, 9)); return <div key={yr}>
      <div style={{position: 'absolute', left: X(i) - 30, top: 40, width: 60, height: 60, borderRadius: 30, background: c, border: `6px solid ${NBK}`, transform: `scale(${k})`}} />
      <div style={{position: 'absolute', left: X(i) - 170, top: 112, width: 340, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 66, color: NBK, transform: `translateY(${(1 - Math.min(1, k)) * 30}px)`}}>{yr}</div>
      <div style={{position: 'absolute', left: X(i) - 170, top: 192, width: 340, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 21, color: INK, lineHeight: 1.2, opacity: prog(t, a + 0.2, a + 0.5)}}>{l}</div>
    </div>; })}
  </div>;
};
/* compteur : le nombre prononcé monte jusqu'à sa valeur */
const PkCount: React.FC<{y: number; at: number; n: number; pre: string; sub: string; c: string}> = ({y, at, n, pre, sub, c}) => {
  const t = useT();
  if (t < at) return null;
  const e = Math.min(1.05, sp(t, at, 10, 11));
  const v = Math.round(n * prog(t, at + 0.2, at + 1.4, easeOut));
  return <div style={{position: 'absolute', left: 160, top: y, width: 760, height: 360, zIndex: 7, transform: `scale(${e})`, ...nb('#fff', 9), borderColor: NBK, overflow: 'hidden'}}>
    <div style={{position: 'absolute', right: -40, top: -40, opacity: 0.16, transform: `rotate(${t * 20}deg)`}}><Ico n="Globe" size={260} c={c} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: INK, letterSpacing: 3}}>{pre}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 200, lineHeight: 1, color: c}}>{v}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 2}}>{sub}</div>
  </div>;
};
/* signe « ≠ » entre deux panneaux */
const PkNeq: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const t = useT();
  if (t < at) return null;
  const e = Math.min(1.1, sp(t, at, 10, 9));
  return <div style={{position: 'absolute', left: x - 60, top: y - 70, width: 120, height: 140, zIndex: 9, transform: `scale(${e})`, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 130, lineHeight: 1, color: NBK}}>≠</div>;
};

/* ═════════════ Scènes ═════════════ */
/* ═════════════ Accident du travail — illustrations semi-réalistes en SVG (At*) ═════════════
 * Méthode du skill illustration-semi-realiste-svg : ombre au sol, pièces arrière, volume en dégradé de matière,
 * ombres internes, détails, reflets spéculaires, ombres de contact. Lumière toujours en haut à gauche.
 */
const AT_R = '#D7263D', AT_B = '#1F5BD8', AT_G = '#14A35A', AT_O = '#F28C28', AT_Y = '#F6C700', AT_V = '#7A3EB1', AT_T = '#0FA3A3';
const AtDefs: React.FC = () => (
  <defs>
    <linearGradient id="aInox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4e5860" /><stop offset="0.1" stopColor="#9aa5ae" /><stop offset="0.22" stopColor="#f4f7f9" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.42" stopColor="#b9c3ca" /><stop offset="0.62" stopColor="#8b959d" /><stop offset="0.8" stopColor="#c7cfd5" /><stop offset="0.9" stopColor="#7a848c" /><stop offset="1" stopColor="#3c444a" /></linearGradient>
    <linearGradient id="aInoxV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4e5860" /><stop offset="0.12" stopColor="#c9d1d7" /><stop offset="0.28" stopColor="#ffffff" /><stop offset="0.5" stopColor="#9aa5ae" /><stop offset="0.8" stopColor="#c7cfd5" /><stop offset="1" stopColor="#3c444a" /></linearGradient>
    <linearGradient id="aChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#9aa3aa" /><stop offset="0.5" stopColor="#2f363b" /><stop offset="0.55" stopColor="#d9dfe3" /><stop offset="1" stopColor="#6c757c" /></linearGradient>
    <radialGradient id="aRubber" cx="0.4" cy="0.35" r="0.7"><stop offset="0.55" stopColor="#3a3d40" /><stop offset="0.85" stopColor="#1b1d1f" /><stop offset="1" stopColor="#0a0b0c" /></radialGradient>
    <radialGradient id="aRim" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#c9d0d5" /><stop offset="0.75" stopColor="#7d868d" /><stop offset="1" stopColor="#40474d" /></radialGradient>
    <linearGradient id="aGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfe6f5" /><stop offset="0.45" stopColor="#6f9bbb" /><stop offset="1" stopColor="#20384d" /></linearGradient>
    <radialGradient id="aLens" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" stopOpacity="0.55" /><stop offset="0.5" stopColor="#d8ecf7" stopOpacity="0.12" /><stop offset="1" stopColor="#6f9bbb" stopOpacity="0.35" /></radialGradient>
    <linearGradient id="aSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a5f64" /><stop offset="0.35" stopColor="#2c3034" /><stop offset="1" stopColor="#111315" /></linearGradient>
    <radialGradient id="aHelmet" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff1a6" /><stop offset="0.35" stopColor="#f5c518" /><stop offset="1" stopColor="#a87a00" /></radialGradient>
    <radialGradient id="aHelmetW" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#e6eaee" /><stop offset="1" stopColor="#9aa3ab" /></radialGradient>
    <radialGradient id="aSkin" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#a86b45" /><stop offset="0.6" stopColor="#7a4a2c" /><stop offset="1" stopColor="#4a2a17" /></radialGradient>
    <linearGradient id="aSkinL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9a6040" /><stop offset="0.5" stopColor="#7a4a2c" /><stop offset="1" stopColor="#52301b" /></linearGradient>
    <linearGradient id="aCloth" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4d6fae" /><stop offset="0.45" stopColor="#34528f" /><stop offset="1" stopColor="#1b2d57" /></linearGradient>
    <linearGradient id="aCoat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#eef1f4" /><stop offset="1" stopColor="#b8c0c8" /></linearGradient>
    <linearGradient id="aSuit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a5160" /><stop offset="0.5" stopColor="#323846" /><stop offset="1" stopColor="#1b1f28" /></linearGradient>
    <linearGradient id="aVest" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb054" /><stop offset="0.5" stopColor="#f58a12" /><stop offset="1" stopColor="#b65a00" /></linearGradient>
    <linearGradient id="aWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a468" /><stop offset="0.5" stopColor="#b07a43" /><stop offset="1" stopColor="#6e4522" /></linearGradient>
    <linearGradient id="aBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b8" /><stop offset="0.3" stopColor="#e2b54a" /><stop offset="0.6" stopColor="#a87a1c" /><stop offset="0.8" stopColor="#d9a93c" /><stop offset="1" stopColor="#6e4c0c" /></linearGradient>
    <linearGradient id="aPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f3f1ea" /><stop offset="1" stopColor="#dcd7c9" /></linearGradient>
    <linearGradient id="aRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6b6b" /><stop offset="0.18" stopColor="#e63b3b" /><stop offset="0.55" stopColor="#c81e1e" /><stop offset="1" stopColor="#5e0a0a" /></linearGradient>
    <linearGradient id="aRedV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff7a7a" /><stop offset="0.25" stopColor="#e23434" /><stop offset="0.7" stopColor="#b51818" /><stop offset="1" stopColor="#5e0a0a" /></linearGradient>
    <linearGradient id="aBlueP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb0ff" /><stop offset="0.18" stopColor="#3f7fe6" /><stop offset="0.55" stopColor="#1f5bd8" /><stop offset="1" stopColor="#0b2766" /></linearGradient>
    <linearGradient id="aGreenP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fe0a6" /><stop offset="0.2" stopColor="#2fbf6e" /><stop offset="0.6" stopColor="#14a35a" /><stop offset="1" stopColor="#06502a" /></linearGradient>
    <linearGradient id="aLeather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a5643a" /><stop offset="0.5" stopColor="#7b4322" /><stop offset="1" stopColor="#3f1f0c" /></linearGradient>
    <linearGradient id="aConcrete" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9d4ca" /><stop offset="1" stopColor="#a39d91" /></linearGradient>
    <linearGradient id="aAsphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a5f66" /><stop offset="1" stopColor="#2e3237" /></linearGradient>
    <linearGradient id="aBrick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c56a4a" /><stop offset="1" stopColor="#8f4027" /></linearGradient>
    <linearGradient id="aRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a3b2a" /><stop offset="1" stopColor="#4d1d12" /></linearGradient>
    <linearGradient id="aEdge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0.45" /><stop offset="0.08" stopColor="#000" stopOpacity="0" /><stop offset="0.92" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.4" /></linearGradient>
    <linearGradient id="aEdgeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></linearGradient>
    <linearGradient id="aShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    <linearGradient id="aLiquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3ff" /><stop offset="0.1" stopColor="#6fb2e8" /><stop offset="1" stopColor="#2a6aa8" /></linearGradient>
    <filter id="aGround" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="12" /></filter>
    <filter id="aSoft" x="-15%" y="-15%" width="140%" height="150%"><feDropShadow dx="4" dy="8" stdDeviation="7" floodColor="#000" floodOpacity="0.3" /></filter>
    <filter id="aBlur2"><feGaussianBlur stdDeviation="2" /></filter>
    <filter id="aBlur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);
const AtSvg: React.FC<{o?: number; z?: number; children: React.ReactNode}> = ({o = 1, z = 8, children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: z, pointerEvents: 'none', opacity: o}}><AtDefs />{children}</svg>
);
const AtShadow: React.FC<{cx: number; cy: number; rx: number; ry?: number; o?: number}> = ({cx, cy, rx, ry, o = 0.35}) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry ?? rx * 0.16} fill="#000" opacity={o} filter="url(#aGround)" />;
const atPop = (t: number, at: number) => Math.min(1.04, sp(t, at, 9, 12));
const atScale = (cx: number, cy: number, k: number) => `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`;
const atOut = (t: number, out?: number) => (out === undefined ? 1 : 1 - prog(t, out, out + 0.3));
/* personnage semi-réaliste (pieds à l'origine, ~370 de haut) : bleu de travail + gilet HV, blouse de médecin, ou costume */
type AtKind = 'worker' | 'doctor' | 'suit';
const AtPerson: React.FC<{x: number; y: number; s?: number; kind?: AtKind; aL?: number; aR?: number; helmet?: boolean; hw?: boolean; cast?: boolean; crutch?: boolean; smile?: boolean; badge?: string; bc?: string; lean?: number}> = ({x, y, s = 1, kind = 'worker', aL = 12, aR = -12, helmet, hw, cast, crutch, smile, badge, bc = AT_B, lean = 0}) => {
  const body = kind === 'doctor' ? 'url(#aCoat)' : kind === 'suit' ? 'url(#aSuit)' : 'url(#aCloth)';
  const leg = kind === 'worker' ? 'url(#aCloth)' : kind === 'doctor' ? '#3a4a63' : 'url(#aSuit)';
  const sleeve = body;
  const arm = (sx: number, a: number, k: string) => (
    <g key={k} transform={`translate(${sx} -284) rotate(${a})`}>
      <rect x={-11} y={-4} width={22} height={124} rx={11} fill={sleeve} stroke="#1b2033" strokeOpacity={0.35} strokeWidth={1.5} />
      <rect x={-11} y={-4} width={22} height={124} rx={11} fill="url(#aEdge)" />
      <ellipse cx={0} cy={128} rx={12} ry={13} fill="url(#aSkin)" />
    </g>
  );
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
    <ellipse cx={0} cy={0} rx={78} ry={13} fill="#000" opacity={0.32} filter="url(#aGround)" />
    {crutch && <g transform="translate(-74 0) rotate(4)"><rect x={-5} y={-250} width={10} height={250} rx={5} fill="url(#aInoxV)" /><rect x={-16} y={-262} width={32} height={14} rx={7} fill="#2a2d30" /><rect x={-12} y={-150} width={24} height={10} rx={5} fill="#2a2d30" /><rect x={-7} y={-8} width={14} height={10} rx={4} fill="#111" /></g>}
    {/* jambes */}
    <rect x={-40} y={-176} width={34} height={160} rx={12} fill={leg} />
    <rect x={6} y={-176} width={34} height={160} rx={12} fill={leg} />
    <rect x={-40} y={-176} width={34} height={160} rx={12} fill="url(#aEdge)" />
    <rect x={6} y={-176} width={34} height={160} rx={12} fill="url(#aEdge)" />
    {kind === 'worker' && <><rect x={-40} y={-70} width={34} height={9} fill="#d9dde0" /><rect x={6} y={-70} width={34} height={9} fill="#d9dde0" /><rect x={-40} y={-70} width={34} height={3} fill="#fff" opacity={0.8} /><rect x={6} y={-70} width={34} height={3} fill="#fff" opacity={0.8} /></>}
    {cast && <g><rect x={4} y={-110} width={40} height={96} rx={14} fill="url(#aCoat)" stroke="#9aa3ab" strokeWidth={2} />{[-96, -80, -64, -48, -32].map((yy) => <path key={yy} d={`M 6 ${yy} Q 24 ${yy + 6} 42 ${yy}`} stroke="#b8c0c8" strokeWidth={2} fill="none" />)}</g>}
    {/* chaussures de sécurité */}
    <path d="M -48 -2 L -48 -20 Q -46 -30 -30 -30 L -6 -30 L -4 -2 Z" fill="url(#aSteel)" />
    <path d="M 48 -2 L 48 -20 Q 46 -30 30 -30 L 6 -30 L 4 -2 Z" fill="url(#aSteel)" />
    <rect x={-50} y={-6} width={48} height={7} rx={3} fill="#0c0d0e" /><rect x={2} y={-6} width={48} height={7} rx={3} fill="#0c0d0e" />
    <path d="M -44 -24 Q -38 -28 -28 -28" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} fill="none" />
    {arm(-50, aL, 'l')}
    {/* buste */}
    <path d={kind === 'doctor' ? 'M -52 -292 Q -58 -190 -54 -96 L 54 -96 Q 58 -190 52 -292 Q 0 -308 -52 -292 Z' : 'M -52 -292 Q -56 -200 -46 -166 L 46 -166 Q 56 -200 52 -292 Q 0 -308 -52 -292 Z'} fill={body} stroke="#1b2033" strokeOpacity={0.3} strokeWidth={1.5} />
    <path d={kind === 'doctor' ? 'M -52 -292 Q -58 -190 -54 -96 L 54 -96 Q 58 -190 52 -292 Q 0 -308 -52 -292 Z' : 'M -52 -292 Q -56 -200 -46 -166 L 46 -166 Q 56 -200 52 -292 Q 0 -308 -52 -292 Z'} fill="url(#aEdge)" />
    {kind === 'worker' && <g>
      <path d="M -50 -288 L -24 -296 L -16 -200 L -46 -172 Z M 50 -288 L 24 -296 L 16 -200 L 46 -172 Z" fill="url(#aVest)" />
      <path d="M -46 -172 L -16 -200 L 16 -200 L 46 -172 L 46 -186 L -46 -186 Z" fill="url(#aVest)" />
      <rect x={-49} y={-236} width={33} height={10} fill="#d9dde0" /><rect x={16} y={-236} width={33} height={10} fill="#d9dde0" />
      <rect x={-47} y={-198} width={94} height={10} fill="#d9dde0" /><rect x={-47} y={-198} width={94} height={3} fill="#fff" opacity={0.85} />
      <rect x={-46} y={-170} width={92} height={10} rx={3} fill="#1d1f22" /><rect x={-8} y={-171} width={16} height={12} rx={2} fill="url(#aChrome)" />
    </g>}
    {kind === 'doctor' && <g>
      <path d="M -14 -296 L 0 -250 L 14 -296" fill="#cfe3f2" />
      <path d="M -24 -296 L -6 -230 L -10 -120 M 24 -296 L 6 -230 L 10 -120" stroke="#aab3bb" strokeWidth={2.5} fill="none" />
      <rect x={18} y={-250} width={26} height={30} rx={3} fill="#fff" stroke="#c6cdd3" strokeWidth={2} /><rect x={24} y={-262} width={4} height={22} fill={AT_B} /><rect x={31} y={-262} width={4} height={20} fill="#111" />
      <path d="M -18 -296 Q -34 -240 -20 -214 Q -6 -196 8 -214 Q 22 -240 18 -296" stroke="#2a2d30" strokeWidth={5} fill="none" />
      <circle cx={-6} cy={-206} r={10} fill="url(#aChrome)" stroke="#2a2d30" strokeWidth={2} />
    </g>}
    {kind === 'suit' && <g><path d="M -14 -296 L 0 -230 L 14 -296 Z" fill="#f4f6f8" /><path d="M -5 -290 L 5 -290 L 8 -230 L 0 -214 L -8 -230 Z" fill={AT_R} /><path d="M -14 -296 L -26 -240 L -6 -250 Z M 14 -296 L 26 -240 L 6 -250 Z" fill="#20242e" /></g>}
    {badge && <g transform="translate(-30 -258)"><rect x={-22} y={-14} width={44} height={28} rx={5} fill="#fff" stroke={bc} strokeWidth={3} /><text x={0} y={6} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={13} fill={bc}>{badge}</text></g>}
    {arm(50, aR, 'r')}
    {/* cou, tête */}
    <rect x={-11} y={-318} width={22} height={28} fill="url(#aSkinL)" />
    <ellipse cx={-25} cy={-338} rx={6} ry={9} fill="#6b3f24" /><ellipse cx={25} cy={-338} rx={6} ry={9} fill="#5a341d" />
    <ellipse cx={0} cy={-340} rx={25} ry={30} fill="url(#aSkin)" />
    {!helmet && <path d="M -25 -344 Q -26 -374 0 -373 Q 26 -374 25 -344 Q 18 -360 0 -360 Q -18 -360 -25 -344 Z" fill="#1a120c" />}
    <ellipse cx={-9} cy={-342} rx={3} ry={3.6} fill="#1a120c" /><ellipse cx={9} cy={-342} rx={3} ry={3.6} fill="#1a120c" />
    <path d="M -15 -351 Q -9 -354 -3 -351 M 3 -351 Q 9 -354 15 -351" stroke="#1a120c" strokeWidth={2} fill="none" />
    <path d="M -2 -340 Q -4 -330 2 -330" stroke="#4a2a17" strokeWidth={2} fill="none" />
    <path d={smile ? 'M -9 -322 Q 0 -314 9 -322' : 'M -8 -320 Q 0 -322 8 -320'} stroke="#3a1a0c" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <ellipse cx={-12} cy={-352} rx={7} ry={5} fill="#fff" opacity={0.12} />
    {helmet && <g>
      <path d="M -31 -348 Q -32 -384 0 -386 Q 32 -384 31 -348 Z" fill={hw ? 'url(#aHelmetW)' : 'url(#aHelmet)'} stroke={hw ? '#8a939b' : '#8a6200'} strokeWidth={1.5} />
      <rect x={-38} y={-352} width={76} height={8} rx={4} fill={hw ? '#c9d0d6' : '#d9a800'} stroke={hw ? '#8a939b' : '#8a6200'} strokeWidth={1.2} />
      <path d="M -6 -385 L -4 -350 M 6 -385 L 4 -350" stroke={hw ? '#9aa3ab' : '#b88a00'} strokeWidth={3} />
      <path d="M -22 -372 Q -14 -382 -2 -383" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} fill="none" />
    </g>}
  </g>;
};
/* pancarte ISO 7010 triangle danger */
const AtWarn: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#aSoft)">
    <path d="M 0 -60 L 62 48 L -62 48 Z" fill="#111" stroke="#111" strokeWidth={10} strokeLinejoin="round" />
    <path d="M 0 -44 L 49 40 L -49 40 Z" fill={AT_Y} />
    <rect x={-5} y={-18} width={10} height={36} rx={4} fill="#111" /><circle cx={0} cy={28} r={6} fill="#111" />
    <path d="M -16 -20 L -4 -40" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
  </g>
);
/* éclat d'impact */
const AtBurst: React.FC<{x: number; y: number; at: number; r?: number; c?: string}> = ({x, y, at, r = 90, c = AT_Y}) => {
  const t = useT();
  if (t < at || t > at + 1.6) return null;
  const k = prog(t, at, at + 0.25, easeOut), o = 1 - prog(t, at + 1.0, at + 1.6);
  const pts = Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; const rr = (i % 2 ? r * 0.45 : r) * k; return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`; }).join(' ');
  return <g opacity={o}><polygon points={pts} fill={c} stroke={AT_R} strokeWidth={5} strokeLinejoin="round" /><circle cx={x} cy={y} r={r * 0.25 * k} fill="#fff" /></g>;
};
/* chute d'échelle : mur de briques, échelle alu, ouvrier qui bascule puis au sol */
const AtLadderFall: React.FC<{y: number; at: number; fall: number; out?: number}> = ({y, at, fall, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const f = prog(t, fall, fall + 0.7, easeIn);
  const g = y + 470;
  const lad = lerp(0, 87, f);
  const wx = lerp(395, 600, f), wy = lerp(g - 210, g - 18, f), wr = lerp(-10, 90, f);
  const ouch = t > fall + 0.7;
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, g, k)}>
      <rect x={110} y={y + 20} width={300} height={450} fill="url(#aBrick)" />
      {Array.from({length: 15}, (_, r) => Array.from({length: 6}, (_, c) => <rect key={r + '-' + c} x={110 + c * 56 - (r % 2) * 28} y={y + 20 + r * 30} width={52} height={26} rx={2} fill="#000" opacity={0.08 + ((r * 7 + c * 3) % 5) * 0.02} />))}
      <rect x={110} y={y + 20} width={300} height={450} fill="url(#aEdge)" />
      <rect x={60} y={g} width={960} height={36} fill="url(#aConcrete)" />
      <rect x={60} y={g} width={960} height={4} fill="#fff" opacity={0.4} />
      <AtShadow cx={680} cy={g + 6} rx={160} o={0.25 * f} />
      <g transform={`rotate(${lad} 470 ${g})`}>
        <AtShadow cx={470} cy={g + 4} rx={60} o={0.3} />
        {[440, 500].map((lx) => <path key={lx} d={`M ${lx} ${g} L ${lx - 90} ${y + 40}`} stroke="url(#aInoxV)" strokeWidth={14} strokeLinecap="round" />)}
        {Array.from({length: 10}, (_, i) => { const u = (i + 0.6) / 10.5; return <line key={i} x1={440 - 90 * u} y1={g - (g - y - 40) * u} x2={500 - 90 * u} y2={g - (g - y - 40) * u} stroke="#8b959d" strokeWidth={8} strokeLinecap="round" />; })}
        {[440, 500].map((lx) => <path key={'h' + lx} d={`M ${lx - 4} ${g - 10} L ${lx - 92} ${y + 44}`} stroke="#fff" strokeWidth={3} opacity={0.6} />)}
        <rect x={428} y={g - 10} width={24} height={12} rx={4} fill="#1b1d1f" /><rect x={488} y={g - 10} width={24} height={12} rx={4} fill="#1b1d1f" />
      </g>
      <AtPerson x={wx} y={wy} s={0.62} helmet aL={lerp(-150, -60, f)} aR={lerp(150, 70, f)} lean={wr} />
      {f > 0 && f < 1 && <path d={`M ${wx - 60} ${wy - 250} q 20 -30 40 0 M ${wx - 20} ${wy - 270} q 20 -30 40 0`} stroke="#7C8796" strokeWidth={4} fill="none" opacity={0.6} />}
      {/* seau de peinture qui tombe */}
      <g transform={`translate(${lerp(300, 260, f)} ${lerp(y + 150, g - 40, prog(t, fall + 0.1, fall + 0.6, easeIn))}) rotate(${lerp(0, -70, f)})`}>
        <path d="M -26 -30 L 26 -30 L 20 30 L -20 30 Z" fill="url(#aInoxV)" stroke="#5a646c" strokeWidth={2} /><ellipse cx={0} cy={-30} rx={26} ry={7} fill={AT_B} /><path d="M -26 -30 Q 0 -70 26 -30" stroke="#5a646c" strokeWidth={3} fill="none" />
      </g>
      {t > fall + 0.6 && <ellipse cx={240} cy={g + 8} rx={lerp(10, 90, prog(t, fall + 0.6, fall + 1.4, easeOut))} ry={lerp(3, 14, prog(t, fall + 0.6, fall + 1.4, easeOut))} fill={AT_B} opacity={0.75} />}
    </g>
    <AtBurst x={700} y={g - 40} at={fall + 0.68} r={80} />
    {ouch && [0, 1, 2].map((i) => <path key={i} d={`M ${840 + i * 22} ${g - 120 - i * 10} l 12 -30`} stroke={AT_R} strokeWidth={6} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 10 + i)} />)}
  </AtSvg>;
};
/* berline semi-réaliste vue de profil */
const AtCarBody: React.FC<{x: number; y: number; s?: number; wheel?: number; c?: 'red' | 'blue'}> = ({x, y, s = 1, wheel = 0, c = 'red'}) => {
  const paint = c === 'red' ? 'url(#aRed)' : 'url(#aBlueP)';
  const roue = (wx: number) => <g key={wx} transform={`translate(${wx} 0) rotate(${wheel})`}>
    <circle r={46} fill="url(#aRubber)" /><circle r={41} fill="none" stroke="#2a2d30" strokeWidth={5} strokeDasharray="5 6" />
    <circle r={27} fill="url(#aRim)" />{[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-3} y={-25} width={6} height={18} fill="#5c656c" transform={`rotate(${a})`} />)}
    <circle r={7} fill="url(#aChrome)" /><path d="M -20 -14 A 25 25 0 0 1 8 -24" stroke="#fff" strokeWidth={3} fill="none" opacity={0.8} />
  </g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={230} ry={18} fill="#000" opacity={0.38} filter="url(#aGround)" />
    <path d="M -220 -40 Q -224 -90 -180 -98 L -120 -104 Q -80 -170 -20 -172 L 70 -172 Q 120 -170 160 -110 L 205 -100 Q 232 -92 228 -50 L 226 -22 Q 224 -8 210 -8 L -208 -8 Q -222 -8 -222 -24 Z" fill={paint} stroke="#3a0606" strokeOpacity={0.45} strokeWidth={2} />
    <path d="M -220 -40 Q -224 -90 -180 -98 L -120 -104 Q -80 -170 -20 -172 L 70 -172 Q 120 -170 160 -110 L 205 -100 Q 232 -92 228 -50 L 226 -22 Q 224 -8 210 -8 L -208 -8 Q -222 -8 -222 -24 Z" fill="url(#aEdgeV)" />
    <path d="M -106 -106 Q -74 -158 -22 -160 L 20 -160 L 20 -106 Z" fill="url(#aGlass)" />
    <path d="M 32 -160 L 68 -160 Q 108 -158 140 -108 L 32 -106 Z" fill="url(#aGlass)" />
    <path d="M -80 -112 L -40 -156 L -26 -156 L -66 -112 Z M 50 -112 L 76 -156 L 86 -156 L 60 -112 Z" fill="#fff" opacity={0.3} />
    <path d="M -170 -96 L 196 -96" stroke="#fff" strokeWidth={3} opacity={0.55} />
    <path d="M 24 -104 L 24 -22 M -108 -104 Q -116 -60 -110 -22" stroke="#4d0909" strokeWidth={2} opacity={0.5} fill="none" />
    <rect x={-60} y={-80} width={26} height={7} rx={3} fill="url(#aChrome)" /><rect x={52} y={-80} width={26} height={7} rx={3} fill="url(#aChrome)" />
    <path d="M 206 -70 Q 226 -70 226 -56 L 206 -56 Z" fill="#fff6c8" stroke="#b89a2e" strokeWidth={1.5} />
    <rect x={-224} y={-74} width={12} height={20} rx={3} fill="#ff3b3b" />
    <rect x={-226} y={-34} width={30} height={14} rx={4} fill="url(#aChrome)" /><rect x={198} y={-34} width={30} height={14} rx={4} fill="url(#aChrome)" />
    <path d="M -168 -10 A 54 54 0 0 1 -62 -10 Z M 82 -10 A 54 54 0 0 1 188 -10 Z" fill="#1a0505" />
    {roue(-115)}{roue(135)}
    <ellipse cx={-115} cy={44} rx={40} ry={6} fill="#000" opacity={0.55} filter="url(#aBlur2)" /><ellipse cx={135} cy={44} rx={40} ry={6} fill="#000" opacity={0.55} filter="url(#aBlur2)" />
  </g>;
};
const AtRoad: React.FC<{y: number; t: number; v: number}> = ({y, t, v}) => (
  <g><rect x={0} y={y} width={1080} height={110} fill="url(#aAsphalt)" /><rect x={0} y={y} width={1080} height={6} fill="#c9c4ba" /><rect x={0} y={y + 104} width={1080} height={6} fill="#c9c4ba" />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={(((i * 140 - t * v) % 1260) + 1260) % 1260 - 90} y={y + 52} width={80} height={8} rx={2} fill="#f2f2f2" opacity={0.85} />)}</g>
);
const AtCarScene: React.FC<{y: number; at: number; brake?: number; out?: number}> = ({y, at, brake, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const stop = brake !== undefined ? prog(t, brake, brake + 0.6, easeOut) : 0;
  const v = 520 * (1 - stop);
  const x = lerp(-260, 560, prog(t, at, at + 1.1, easeOut));
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 250, k)}>
      <AtRoad y={y + 200} t={brake !== undefined && t > brake ? brake + (t - brake) * (1 - stop) : t} v={520} />
      <AtCarBody x={x + (stop > 0 ? Math.sin(t * 40) * 3 * (1 - stop) : 0)} y={y + 250} s={0.95} wheel={-t * v * 0.9} />
      {stop > 0 && stop < 1 && <path d={`M ${x - 330} ${y + 292} L ${x - 120} ${y + 292} M ${x - 80} ${y + 292} L ${x + 120} ${y + 292}`} stroke="#111" strokeWidth={6} opacity={0.5} />}
    </g>
    {brake !== undefined && <AtBurst x={x + 250} y={y + 170} at={brake + 0.3} r={70} />}
  </AtSvg>;
};
/* carte du trajet protégé : domicile → travail → repas ; détour → hors protection */
const atPath = (pts: [number, number][], u: number): [number, number] => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = L.reduce((a, b) => a + b, 0) * Math.max(0, Math.min(1, u));
  for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const r = d / L[i]; return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)]; } d -= L[i]; }
  return pts[pts.length - 1];
};
const AtHouse: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <AtShadow cx={0} cy={4} rx={90} />
    <rect x={-70} y={-110} width={140} height={110} fill="url(#aPaper)" stroke="#a39d91" strokeWidth={2} /><rect x={-70} y={-110} width={140} height={110} fill="url(#aEdge)" />
    <path d="M -90 -104 L 0 -176 L 90 -104 Z" fill="url(#aRoof)" />{[-150, -135, -120].map((yy) => <path key={yy} d={`M ${-90 + (yy + 176) * 1.25} ${yy} L ${90 - (yy + 176) * 1.25} ${yy}`} stroke="#000" opacity={0.15} strokeWidth={2} />)}
    <rect x={-18} y={-58} width={36} height={58} fill="url(#aWood)" /><circle cx={10} cy={-28} r={3} fill="url(#aBrass)" />
    <rect x={-56} y={-90} width={30} height={28} fill="url(#aGlass)" /><rect x={26} y={-90} width={30} height={28} fill="url(#aGlass)" />
    <rect x={30} y={-170} width={18} height={40} fill="url(#aBrick)" />
  </g>
);
const AtFactory: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <AtShadow cx={0} cy={4} rx={110} />
    <rect x={56} y={-210} width={26} height={110} fill="url(#aBrick)" /><rect x={52} y={-214} width={34} height={10} fill="#5a2a1a" />
    <path d="M -100 0 L -100 -100 L -60 -140 L -60 -100 L -20 -140 L -20 -100 L 20 -140 L 20 -100 L 60 -140 L 60 -100 L 100 -100 L 100 0 Z" fill="url(#aConcrete)" stroke="#6e685d" strokeWidth={2} />
    {[-80, -40, 0, 40].map((wx) => <path key={wx} d={`M ${wx - 18} -104 L ${wx + 20} -136 L ${wx + 20} -104 Z`} fill="url(#aGlass)" />)}
    <rect x={-100} y={-100} width={200} height={100} fill="url(#aEdge)" />
    <rect x={-30} y={-60} width={60} height={60} fill="url(#aSteel)" />{[-50, -40, -30, -20, -10].map((yy) => <rect key={yy} x={-28} y={yy} width={56} height={3} fill="#fff" opacity={0.15} />)}
  </g>
);
const AtDiner: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <AtShadow cx={0} cy={4} rx={80} />
    <rect x={-66} y={-100} width={132} height={100} fill="url(#aPaper)" stroke="#a39d91" strokeWidth={2} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${-72 + i * 24} -100 L ${-48 + i * 24} -100 L ${-48 + i * 24} -78 Q ${-60 + i * 24} -68 ${-72 + i * 24} -78 Z`} fill={i % 2 ? '#fff' : AT_R} />)}
    <rect x={-50} y={-64} width={100} height={40} fill="url(#aGlass)" />
    <g transform="translate(0 -122)"><rect x={-36} y={-16} width={72} height={30} rx={8} fill="url(#aWood)" /><path d="M -14 -6 L -14 6 M -18 -6 L -18 0 M -10 -6 L -10 0 M 10 -6 Q 18 0 10 6" stroke="#fff" strokeWidth={3} fill="none" /></g>
  </g>
);
const AtShop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <AtShadow cx={0} cy={4} rx={80} />
    <rect x={-66} y={-96} width={132} height={96} fill="url(#aConcrete)" />
    <rect x={-70} y={-118} width={140} height={26} rx={4} fill="url(#aGreenP)" />
    <rect x={-50} y={-80} width={100} height={60} fill="url(#aGlass)" />
    <g transform="translate(0 -105)" stroke="#fff" strokeWidth={3} fill="none"><path d="M -16 -8 L -10 -8 L -4 6 L 12 6 L 16 -4 L -8 -4" /><circle cx={-2} cy={10} r={2} fill="#fff" /><circle cx={10} cy={10} r={2} fill="#fff" /></g>
  </g>
);
const AtRouteMap: React.FC<{y: number; at: number; go: [number, number]; meal: [number, number]; det: [number, number]; off: number; out?: number}> = ({y, at, go, meal, det, off, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const H: [number, number] = [210, y + 700], Wk: [number, number] = [860, y + 700], R: [number, number] = [540, y + 300], Sh: [number, number] = [300, y + 330];
  const p1: [number, number][] = [H, [540, y + 700], Wk];
  const p2: [number, number][] = [Wk, [860, y + 500], [540, y + 480], R];
  const p3: [number, number][] = [[540, y + 480], [300, y + 480], Sh];
  const u1 = prog(t, go[0], go[1], easeInOut), u2 = prog(t, meal[0], meal[1], easeInOut), u3 = prog(t, det[0], det[1], easeInOut);
  let car: [number, number] = H;
  if (t >= go[0]) car = atPath(p1, u1);
  if (t >= meal[0]) car = atPath(p2, u2);
  if (t >= det[0]) car = atPath([Wk, [860, y + 500], [540, y + 480], ...p3.slice(1)], u3);
  const offk = prog(t, off, off + 0.4, easeOut);
  const dash = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 520, k)}>
      <rect x={70} y={y + 120} width={940} height={740} rx={36} fill="#EAF2E3" stroke="#B9C9AE" strokeWidth={3} filter="url(#aSoft)" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${90 + i * 150} ${y + 140} L ${90 + i * 150} ${y + 840}`} stroke="#fff" strokeWidth={10} opacity={0.6} />)}
      {Array.from({length: 5}, (_, i) => <path key={'h' + i} d={`M 90 ${y + 200 + i * 150} L 990 ${y + 200 + i * 150}`} stroke="#fff" strokeWidth={10} opacity={0.6} />)}
      <circle cx={900} cy={y + 220} r={50} fill="#BFD9AE" /><circle cx={180} cy={y + 520} r={40} fill="#BFD9AE" />
      {[p1, p2].map((pp, i) => <g key={i}><path d={dash(pp)} stroke="url(#aAsphalt)" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={dash(pp)} stroke={AT_G} strokeWidth={8} fill="none" strokeDasharray="20 16" strokeDashoffset={-t * 60} strokeLinecap="round" opacity={t > go[0] - 0.4 ? 1 : 0} /></g>)}
      <path d={dash(p3)} stroke="url(#aAsphalt)" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={t > det[0] - 0.6 ? 1 : 0.35} />
      {t > det[0] && <path d={dash(p3)} stroke={AT_R} strokeWidth={8} fill="none" strokeDasharray="14 14" strokeLinecap="round" />}
      <AtHouse x={H[0]} y={H[1] - 24} s={0.8} /><AtFactory x={Wk[0]} y={Wk[1] - 24} s={0.8} /><AtDiner x={R[0]} y={R[1] - 26} s={0.8} /><AtShop x={Sh[0]} y={Sh[1] - 26} s={0.75} />
      {[[H, 'DOMICILE'], [Wk, 'TRAVAIL'], [R, 'REPAS'], [Sh, 'COURSE PERSO']].map(([p, l]) => { const pp = p as [number, number]; return <g key={l as string}><rect x={pp[0] - 92} y={pp[1] + 10} width={184} height={38} rx={19} fill="#fff" stroke={l === 'COURSE PERSO' ? AT_R : NAVY} strokeWidth={3} /><text x={pp[0]} y={pp[1] + 37} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={l === 'COURSE PERSO' ? AT_R : NAVY}>{l as string}</text></g>; })}
      <g transform={`translate(${car[0]} ${car[1]})`}>
        <circle r={34} fill={AT_Y} opacity={0.35} />
        <rect x={-26} y={-16} width={52} height={32} rx={10} fill="url(#aRed)" stroke="#5e0a0a" strokeWidth={2} /><rect x={-10} y={-12} width={22} height={24} rx={5} fill="url(#aGlass)" />
      </g>
      {offk > 0 && <g transform={atScale(300, y + 480, offk)}>
        <circle cx={300} cy={y + 480} r={44} fill={AT_R} stroke="#fff" strokeWidth={6} />
        <path d={`M 282 ${y + 462} L 318 ${y + 498} M 318 ${y + 462} L 282 ${y + 498}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      </g>}
      {t > go[0] && <g transform={`translate(540 ${y + 790})`} opacity={prog(t, go[0], go[0] + 0.4)}><rect x={-200} y={-26} width={400} height={52} rx={26} fill={AT_G} /><text x={0} y={10} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={28} fill="#fff">ITINÉRAIRE PROTÉGÉ</text></g>}
    </g>
  </AtSvg>;
};
/* chronomètre chromé qui tourne */
const AtWatch: React.FC<{x: number; y: number; r?: number; at: number; run?: [number, number]; out?: number; label?: string; c?: string}> = ({x, y, r = 170, at, run = [0, 0], out, label, c = AT_R}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const a = (Math.max(0, Math.min(t, run[1]) - run[0])) * 180;
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(x, y, k)}>
      <AtShadow cx={x} cy={y + r + 30} rx={r * 0.9} />
      <rect x={x - 26} y={y - r - 58} width={52} height={40} rx={10} fill="url(#aChrome)" stroke="#40474d" strokeWidth={2} />
      <rect x={x - 14} y={y - r - 26} width={28} height={30} fill="url(#aInoxV)" />
      <g transform={`rotate(40 ${x} ${y})`}><rect x={x - 16} y={y - r - 34} width={32} height={26} rx={6} fill="url(#aChrome)" /></g>
      <circle cx={x} cy={y} r={r} fill="url(#aChrome)" stroke="#2f363b" strokeWidth={3} />
      <circle cx={x} cy={y} r={r * 0.88} fill="#f7f8f9" />
      <circle cx={x} cy={y} r={r * 0.88} fill="url(#aEdgeV)" />
      {Array.from({length: 60}, (_, i) => <line key={i} x1={x} y1={y - r * 0.84} x2={x} y2={y - r * (i % 5 ? 0.79 : 0.72)} stroke="#1b1d1f" strokeWidth={i % 5 ? 2 : 5} transform={`rotate(${i * 6} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={c} strokeWidth={r * 0.1} strokeDasharray={`${2 * Math.PI * r * 0.68 * ((a % 360) / 360)} 9999`} transform={`rotate(-90 ${x} ${y})`} opacity={0.25} />
      {label && <text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={r * 0.3} fill={NBK}>{label}</text>}
      <g transform={`rotate(${a} ${x} ${y})`}><path d={`M ${x - 4} ${y + r * 0.16} L ${x} ${y - r * 0.8} L ${x + 4} ${y + r * 0.16} Z`} fill={c} /><circle cx={x} cy={y} r={r * 0.07} fill="url(#aChrome)" stroke="#2f363b" strokeWidth={2} /></g>
      <path d={`M ${x - r * 0.62} ${y - r * 0.4} A ${r * 0.75} ${r * 0.75} 0 0 1 ${x + r * 0.1} ${y - r * 0.76}`} stroke="#fff" strokeWidth={r * 0.08} strokeLinecap="round" opacity={0.55} fill="none" />
    </g>
  </AtSvg>;
};
/* smartphone qui sonne */
const AtPhone: React.FC<{x: number; y: number; s?: number; t: number; ring?: boolean}> = ({x, y, s = 1, t, ring}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ring ? Math.sin(t * 40) * 4 : 0})`}>
    <AtShadow cx={6} cy={120} rx={60} />
    <rect x={-56} y={-110} width={112} height={220} rx={20} fill="url(#aSteel)" />
    <rect x={-48} y={-98} width={96} height={190} rx={10} fill="url(#aGlass)" />
    <circle cx={0} cy={-40} r={22} fill="#fff" opacity={0.9} /><path d="M -8 -48 Q 0 -60 8 -48" stroke="#999" strokeWidth={3} fill="none" />
    <rect x={-30} y={-6} width={60} height={8} rx={4} fill="#fff" opacity={0.8} />
    <circle cx={-22} cy={60} r={14} fill={AT_R} /><circle cx={22} cy={60} r={14} fill={AT_G} />
    <path d="M -40 -96 L -10 -96 L -48 40 L -48 -40 Z" fill="#fff" opacity={0.18} />
    {ring && [0, 1].map((i) => <path key={i} d={`M ${70 + i * 18} -60 Q ${86 + i * 18} -30 ${70 + i * 18} 0`} stroke={AT_G} strokeWidth={5} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 12 - i)} strokeLinecap="round" />)}
  </g>
);
/* stéthoscope */
const AtSteth: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <AtShadow cx={0} cy={110} rx={80} />
    <path d="M -40 -90 Q -60 10 0 30 Q 60 10 40 -90" stroke="#1d1f22" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M 0 30 Q 0 80 50 90" stroke="#1d1f22" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={-40} cy={-96} r={8} fill="url(#aChrome)" /><circle cx={40} cy={-96} r={8} fill="url(#aChrome)" />
    <circle cx={70} cy={92} r={30} fill="url(#aChrome)" stroke="#40474d" strokeWidth={3} /><circle cx={70} cy={92} r={19} fill="url(#aRim)" />
    <path d="M -46 -70 Q -52 -20 -30 10" stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.4} />
  </g>
);
/* enveloppe + écran : déclaration */
const AtLaptop: React.FC<{x: number; y: number; s?: number; t: number; send: number}> = ({x, y, s = 1, t, send}) => {
  const q = prog(t, send, send + 0.8, easeInOut);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <AtShadow cx={0} cy={90} rx={140} />
    <path d="M -130 80 L 130 80 L 150 96 L -150 96 Z" fill="url(#aInox)" />
    <rect x={-110} y={-80} width={220} height={150} rx={10} fill="url(#aSteel)" />
    <rect x={-100} y={-70} width={200} height={130} rx={4} fill="#eaf2fb" />
    <rect x={-100} y={-70} width={200} height={22} fill={AT_B} /><text x={0} y={-53} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={13} fill="#fff">DÉCLARATION</text>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-84} y={-36 + i * 20} width={i === 3 ? 90 : 168} height={8} rx={4} fill="#b9c6d6" />)}
    <rect x={-100} y={-70} width={200} height={130} fill="url(#aEdgeV)" />
    <g transform={`translate(${lerp(0, 150, q)} ${lerp(0, -120, q)}) scale(${lerp(1, 0.5, q)})`} opacity={1 - prog(t, send + 0.7, send + 1.0)}>
      <rect x={-50} y={-30} width={100} height={64} rx={4} fill="url(#aPaper)" stroke="#b5ae9c" strokeWidth={2} /><path d="M -50 -30 L 0 10 L 50 -30" stroke="#b5ae9c" strokeWidth={2} fill="none" />
    </g>
  </g>;
};
/* trio d'urgence : trois rangées illustrées */
const AtTrio: React.FC<{y: number; at: number; rows: [number, 'phone' | 'steth' | 'laptop', string, string, string][]; out?: number}> = ({y, at, rows, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  return <AtSvg o={atOut(t, out)}>
    {rows.map(([ta, kind, big, l, sub], i) => {
      if (t < ta) return null;
      const k = atPop(t, ta), yy = y + i * 300, c = [AT_R, AT_B, AT_O][i];
      return <g key={i} transform={atScale(540, yy + 130, k)}>
        <rect x={60} y={yy} width={960} height={260} rx={30} fill="#fff" stroke={c} strokeWidth={5} filter="url(#aSoft)" />
        <rect x={60} y={yy} width={300} height={260} rx={30} fill={c} opacity={0.08} />
        {kind === 'phone' && <AtPhone x={210} y={yy + 124} s={0.95} t={t} ring={t < ta + 2.5} />}
        {kind === 'steth' && <AtSteth x={200} y={yy + 120} s={0.95} />}
        {kind === 'laptop' && <AtLaptop x={210} y={yy + 130} s={0.8} t={t} send={ta + 1.2} />}
        <text x={400} y={yy + 110} fontFamily={sansFont} fontWeight={900} fontSize={big.length > 6 ? 54 : 92} fill={c}>{big}</text>
        <text x={400} y={yy + 170} fontFamily={sansFont} fontWeight={800} fontSize={34} fill={NBK}>{l}</text>
        <text x={400} y={yy + 214} fontFamily={MONO} fontWeight={700} fontSize={22} fill="#5d6675">{sub}</text>
      </g>;
    })}
  </AtSvg>;
};
/* main qui tend la feuille d'accident du travail, tampon 100 % */
const AtSheet: React.FC<{y: number; at: number; stamp: number; out?: number}> = ({y, at, stamp, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const q = prog(t, at, at + 1.0, easeOut);
  const sk = prog(t, stamp, stamp + 0.25, easeIn);
  const sx = lerp(1.6, 1, sk), so = sk;
  return <AtSvg o={atOut(t, out)}>
    <g transform={`translate(${lerp(500, 0, q)} ${lerp(80, 0, q)}) rotate(${lerp(14, -3, q)} 540 ${y + 300})`}>
      <AtShadow cx={540} cy={y + 640} rx={300} o={0.25} />
      <rect x={300} y={y + 40} width={480} height={580} rx={10} fill="url(#aPaper)" stroke="#b5ae9c" strokeWidth={2} filter="url(#aSoft)" />
      <rect x={300} y={y + 40} width={480} height={90} rx={10} fill={AT_B} />
      <text x={540} y={y + 80} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={26} fill="#fff">FEUILLE D'ACCIDENT</text>
      <text x={540} y={y + 112} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={26} fill="#fff">DU TRAVAIL</text>
      {Array.from({length: 9}, (_, i) => <g key={i}><rect x={330} y={y + 160 + i * 46} width={130} height={10} rx={5} fill="#c9c3b3" /><rect x={480} y={y + 156 + i * 46} width={i % 3 === 2 ? 160 : 270} height={18} rx={3} fill="none" stroke="#d6d0bf" strokeWidth={2} /></g>)}
      <path d="M 740 620 l 40 -40 l 0 40 z" transform={`translate(0 ${y})`} fill="#d6d0bf" />
      {/* main */}
      <g transform={`translate(780 ${y + 420})`}>
        <path d="M 120 -38 L 30 -44 Q 0 -46 -10 -30 L -10 30 Q 0 44 30 42 L 120 40 Z" fill="url(#aSkin)" />
        {[-30, -12, 6, 24].map((fy, i) => <rect key={fy} x={-62 + i * 3} y={fy} width={66} height={17} rx={8.5} fill="url(#aSkin)" stroke="#3a1f0e" strokeOpacity={0.35} strokeWidth={1.2} />)}
        <path d="M 30 -44 Q -10 -70 -40 -58 Q -52 -52 -40 -44 Q -10 -40 10 -30 Z" fill="url(#aSkin)" stroke="#3a1f0e" strokeOpacity={0.35} strokeWidth={1.2} />
        {[-26, -8, 10, 28].map((fy, i) => <ellipse key={'n' + fy} cx={-54 + i * 3} cy={fy + 4} rx={5} ry={3.5} fill="#c99a7a" opacity={0.7} />)}
        <path d="M 20 -36 Q 60 -40 110 -32" stroke="#fff" strokeOpacity={0.18} strokeWidth={5} fill="none" />
        <rect x={110} y={-60} width={160} height={120} rx={20} fill="url(#aSuit)" />
        <rect x={100} y={-50} width={20} height={100} rx={6} fill="#f4f6f8" />
      </g>
    </g>
    {t > stamp && <g transform={`translate(560 ${y + 380}) rotate(-12) scale(${sx})`} opacity={so}>
      <rect x={-200} y={-80} width={400} height={160} rx={18} fill="none" stroke={AT_G} strokeWidth={10} />
      <text x={0} y={26} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={92} fill={AT_G}>100 %</text>
      <text x={0} y={66} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={AT_G}>PRISE EN CHARGE</text>
    </g>}
  </AtSvg>;
};
/* portefeuille en cuir qui reste fermé */
const AtWallet: React.FC<{x: number; y: number; at: number; out?: number}> = ({x, y, at, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(x, y, k)}>
      <AtShadow cx={x} cy={y + 120} rx={190} />
      <rect x={x - 180} y={y - 100} width={360} height={210} rx={26} fill="url(#aLeather)" />
      <rect x={x - 166} y={y - 86} width={332} height={182} rx={18} fill="none" stroke="#e0b48a" strokeWidth={3} strokeDasharray="10 8" opacity={0.7} />
      <path d={`M ${x + 40} ${y - 30} L ${x + 190} ${y - 30} Q ${x + 200} ${y - 30} ${x + 200} ${y - 18} L ${x + 200} ${y + 34} Q ${x + 200} ${y + 46} ${x + 190} ${y + 46} L ${x + 40} ${y + 46} Z`} fill="url(#aLeather)" stroke="#2a1306" strokeWidth={2} />
      <circle cx={x + 160} cy={y + 8} r={14} fill="url(#aBrass)" stroke="#6e4c0c" strokeWidth={2} />
      <path d={`M ${x - 160} ${y - 80} Q ${x - 40} ${y - 96} ${x + 120} ${y - 84}`} stroke="#fff" strokeWidth={5} opacity={0.2} fill="none" />
      {[0, 1, 2].map((i) => { const u = prog(t, at + 0.5 + i * 0.25, at + 1.1 + i * 0.25, easeIn); return <g key={i} opacity={1 - u}><ellipse cx={x - 80 + i * 60} cy={y - 160 + u * 120} rx={34} ry={34} fill="url(#aBrass)" stroke="#6e4c0c" strokeWidth={3} /><ellipse cx={x - 80 + i * 60} cy={y - 160 + u * 120} rx={22} ry={22} fill="none" stroke="#fff3c4" strokeWidth={2} /></g>; })}
      <g transform={`translate(${x + 150} ${y - 120})`} opacity={prog(t, at + 1.5, at + 1.8)}><circle r={46} fill={AT_G} stroke="#fff" strokeWidth={6} /><path d="M -20 0 L -6 16 L 22 -16" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  </AtSvg>;
};
/* médecin + certificat médical initial qui s'écrit + lien de causalité */
const AtDoctor: React.FC<{y: number; at: number; write: [number, number]; link?: number; out?: number}> = ({y, at, write, link, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), w = prog(t, write[0], write[1]);
  const lk = link !== undefined ? prog(t, link, link + 1.2, easeInOut) : 0;
  const nl = 6, lw = (i: number) => Math.max(0, Math.min(1, w * nl - i));
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 500, k)}>
      <AtPerson x={250} y={y + 560} s={1.12} kind="doctor" aL={14} aR={-58} smile />
      <g transform={`translate(640 ${y + 300}) rotate(4)`} filter="url(#aSoft)">
        <rect x={-190} y={-230} width={380} height={480} rx={16} fill="url(#aWood)" />
        <rect x={-170} y={-200} width={340} height={430} rx={6} fill="url(#aPaper)" />
        <rect x={-60} y={-246} width={120} height={40} rx={10} fill="url(#aChrome)" stroke="#40474d" strokeWidth={2} />
        <text x={0} y={-160} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={24} fill={NBK}>CERTIFICAT MÉDICAL</text>
        <text x={0} y={-130} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={24} fill={AT_B}>INITIAL</text>
        <path d="M -150 -112 L 150 -112" stroke="#c9c3b3" strokeWidth={2} />
        {Array.from({length: nl}, (_, i) => <path key={i} d={`M -140 ${-80 + i * 40} q 20 -10 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} stroke="#2a3a6a" strokeWidth={3.5} fill="none" strokeDasharray="320" strokeDashoffset={320 * (1 - lw(i)) * (i === nl - 1 ? 1.6 : 1)} />)}
        {w > 0 && w < 1 && <g transform={`translate(${-140 + 280 * ((w * nl) % 1)} ${-90 + Math.floor(w * nl) * 40}) rotate(30)`}><rect x={-6} y={-70} width={12} height={80} rx={4} fill="url(#aBlueP)" /><path d="M -6 10 L 0 24 L 6 10 Z" fill="#c9a24a" /></g>}
        <circle cx={100} cy={180} r={36} fill="none" stroke={AT_B} strokeWidth={4} opacity={w >= 1 ? 0.8 : 0} /><text x={100} y={186} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={AT_B} opacity={w >= 1 ? 0.8 : 0}>Dr</text>
      </g>
      {lk > 0 && <g>
        {[['LÉSIONS', 330, AT_R], ['ACCIDENT', 750, NAVY]].map(([l, cx, c]) => <g key={l as string}><rect x={(cx as number) - 140} y={y + 810} width={280} height={74} rx={37} fill={c as string} filter="url(#aSoft)" /><text x={cx as number} y={y + 858} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={32} fill="#fff">{l as string}</text></g>)}
        {Array.from({length: 4}, (_, i) => { const u = Math.max(0, Math.min(1, lk * 4 - i)); return <g key={i} opacity={u} transform={atScale(490 + i * 34, y + 847, 0.6 + 0.4 * u)}><ellipse cx={490 + i * 34} cy={y + 847} rx={26} ry={15} fill="none" stroke="url(#aChrome)" strokeWidth={8} transform={`rotate(${i % 2 ? 90 : 0} ${490 + i * 34} ${y + 847})`} /></g>; })}
      </g>}
    </g>
  </AtSvg>;
};
/* loupe chromée qui grossit une scène d'accident */
const AtScene0: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={90} y={y + 120} width={900} height={500} rx={30} fill="#f1ede4" />
    <rect x={90} y={y + 460} width={900} height={160} fill="url(#aConcrete)" />
    <ellipse cx={420} cy={y + 520} rx={120} ry={20} fill="url(#aLiquid)" opacity={0.85} />
    <g transform={`rotate(70 300 ${y + 470})`}>{[280, 320].map((lx) => <path key={lx} d={`M ${lx} ${y + 470} L ${lx - 40} ${y + 200}`} stroke="url(#aInoxV)" strokeWidth={10} />)}</g>
    <g transform={`translate(760 ${y + 470})`}><path d="M -40 0 L -10 -110 L 10 -110 L 40 0 Z" fill={AT_O} /><rect x={-24} y={-70} width={48} height={14} fill="#fff" /><rect x={-46} y={-6} width={92} height={10} rx={3} fill="#222" /></g>
    <AtWarn x={600} y={y + 260} s={0.9} />
  </g>
);
const AtMagnifier: React.FC<{y: number; at: number; path: [number, number, number][]; out?: number}> = ({y, at, path, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  let cx = path[0][1], cy = path[0][2];
  for (let i = 1; i < path.length; i++) if (t >= path[i - 1][0]) { const u = prog(t, path[i - 1][0], path[i][0], easeInOut); cx = lerp(path[i - 1][1], path[i][1], u); cy = lerp(path[i - 1][2], path[i][2], u); }
  const R = 150, Z = 1.7;
  return <AtSvg o={atOut(t, out)}>
    <defs><clipPath id="atLensClip"><circle cx={cx} cy={cy} r={R} /></clipPath></defs>
    <g transform={atScale(540, y + 400, k)}>
      <AtScene0 y={y} />
      <g clipPath="url(#atLensClip)"><rect x={0} y={0} width={1080} height={1920} fill="#f1ede4" /><g transform={atScale(cx, cy, Z)}><AtScene0 y={y} /></g></g>
      <circle cx={cx} cy={cy} r={R} fill="url(#aLens)" />
      <circle cx={cx} cy={cy} r={R + 12} fill="none" stroke="url(#aChrome)" strokeWidth={24} />
      <circle cx={cx} cy={cy} r={R + 12} fill="none" stroke="#2f363b" strokeWidth={2} />
      <path d={`M ${cx - R * 0.7} ${cy - R * 0.3} A ${R * 0.8} ${R * 0.8} 0 0 1 ${cx - R * 0.1} ${cy - R * 0.75}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} fill="none" />
      <g transform={`translate(${cx + (R + 12) * 0.707} ${cy + (R + 12) * 0.707}) rotate(-45)`}>
        <rect x={-18} y={0} width={36} height={40} fill="url(#aChrome)" />
        <rect x={-22} y={36} width={44} height={170} rx={20} fill="url(#aWood)" /><rect x={-22} y={36} width={44} height={170} rx={20} fill="url(#aEdge)" />
        <rect x={-12} y={50} width={8} height={140} rx={4} fill="#fff" opacity={0.3} />
      </g>
    </g>
  </AtSvg>;
};
/* équipe d'enquête : membre du CSE + représentant de l'employeur */
const AtTeam: React.FC<{y: number; at: number; b: number; out?: number}> = ({y, at, b, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k1 = atPop(t, at), k2 = atPop(t, b);
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(330, y + 520, k1)}><AtPerson x={330} y={y + 520} s={1.05} helmet badge="CSE" bc={AT_B} aL={14} aR={-40} smile /></g>
    {t >= b && <g transform={atScale(750, y + 520, k2)}><AtPerson x={750} y={y + 520} s={1.05} kind="suit" helmet hw badge="EMPL." bc={AT_O} aL={40} aR={-14} smile /></g>}
    {t >= b && <g opacity={prog(t, b + 0.3, b + 0.7)}><path d={`M 420 ${y + 180} Q 540 ${y + 120} 660 ${y + 180}`} stroke={AT_G} strokeWidth={6} fill="none" strokeDasharray="12 10" /><circle cx={540} cy={y + 142} r={30} fill={AT_G} /><path d={`M 526 ${y + 142} L 536 ${y + 152} L 556 ${y + 130}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
  </AtSvg>;
};
/* objets des pouvoirs d'enquête */
const AtCone: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}><AtShadow cx={0} cy={4} rx={60} /><rect x={-56} y={-12} width={112} height={14} rx={4} fill="#1d1f22" /><path d="M -40 -12 L -10 -130 L 10 -130 L 40 -12 Z" fill="url(#aVest)" /><path d="M -30 -50 L 30 -50 L 26 -66 L -26 -66 Z M -20 -90 L 20 -90 L 17 -104 L -17 -104 Z" fill="#eef1f4" /><path d="M -8 -126 L -30 -16" stroke="#fff" strokeWidth={4} opacity={0.35} /></g>);
const AtBinders: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}><AtShadow cx={0} cy={4} rx={90} />{[['aBlueP', -60], ['aRed', -20], ['aGreenP', 20], ['aBlueP', 60]].map(([g, bx], i) => <g key={i} transform={`translate(${bx} 0) rotate(${i === 3 ? 8 : 0} 0 0)`}><rect x={-20} y={-130} width={40} height={130} rx={4} fill={`url(#${g})`} /><rect x={-20} y={-130} width={40} height={130} rx={4} fill="url(#aEdge)" /><rect x={-13} y={-110} width={26} height={30} rx={3} fill="#fff" opacity={0.9} /><circle cx={0} cy={-36} r={7} fill="#1d1f22" /></g>)}</g>);
const AtTalk: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}><g transform="translate(-40 0) scale(0.42)"><AtPerson x={0} y={0} helmet /></g><g transform="translate(50 0) scale(0.42)"><AtPerson x={0} y={0} /></g><g transform="translate(-30 -190)"><path d="M -40 -30 Q -40 -50 -20 -50 L 30 -50 Q 50 -50 50 -30 L 50 -6 Q 50 14 30 14 L 0 14 L -20 30 L -16 14 Q -40 14 -40 -6 Z" fill="#fff" stroke={NAVY} strokeWidth={3} /><circle cx={-10} cy={-18} r={4} fill={NAVY} /><circle cx={5} cy={-18} r={4} fill={NAVY} /><circle cx={20} cy={-18} r={4} fill={NAVY} /></g></g>);
const AtCamera: React.FC<{x: number; y: number; t: number; flash: number}> = ({x, y, t, flash}) => { const fl = t > flash ? Math.max(0, 1 - (t - flash) * 2.5) : 0; return <g transform={`translate(${x} ${y})`}><AtShadow cx={0} cy={4} rx={100} /><rect x={-100} y={-120} width={200} height={120} rx={18} fill="url(#aSteel)" /><rect x={-60} y={-140} width={70} height={30} rx={6} fill="url(#aSteel)" /><rect x={50} y={-136} width={34} height={16} rx={4} fill="url(#aChrome)" /><circle cx={0} cy={-60} r={50} fill="url(#aChrome)" /><circle cx={0} cy={-60} r={38} fill="#0c1a2a" /><circle cx={0} cy={-60} r={26} fill="url(#aGlass)" /><circle cx={-10} cy={-72} r={9} fill="#fff" opacity={0.7} /><rect x={-92} y={-108} width={30} height={20} rx={4} fill="#fff" opacity={0.25} />{fl > 0 && <circle cx={-30} cy={-124} r={120 * fl + 30} fill="#fff" opacity={0.8 * fl} filter="url(#aBlur6)" />}</g>; };
const AtTape: React.FC<{x: number; y: number; t: number; at: number}> = ({x, y, t, at}) => { const e = prog(t, at, at + 0.9, easeOut) * 150; return <g transform={`translate(${x} ${y})`}><AtShadow cx={0} cy={4} rx={110} /><rect x={-50} y={-20} width={e + 50} height={14} fill="#f6d24a" stroke="#8a6a00" strokeWidth={1.5} transform={`translate(40 0)`} />{Array.from({length: Math.floor(e / 12)}, (_, i) => <rect key={i} x={46 + i * 12} y={-20} width={2} height={i % 5 ? 6 : 10} fill="#111" />)}<rect x={40 + e} y={-26} width={8} height={26} fill="url(#aChrome)" /><rect x={-80} y={-110} width={120} height={110} rx={26} fill="url(#aHelmet)" stroke="#8a6200" strokeWidth={2} /><circle cx={-20} cy={-55} r={30} fill="url(#aSteel)" /><circle cx={-20} cy={-55} r={12} fill="url(#aChrome)" /><path d="M -66 -96 Q -40 -108 0 -104" stroke="#fff" strokeWidth={5} opacity={0.5} fill="none" /></g>; };
const AtClip: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (<g transform={`translate(${x} ${y})`}><AtShadow cx={0} cy={4} rx={80} /><rect x={-70} y={-170} width={140} height={170} rx={10} fill="url(#aWood)" /><rect x={-60} y={-156} width={120} height={150} rx={4} fill="url(#aPaper)" /><rect x={-24} y={-180} width={48} height={20} rx={6} fill="url(#aChrome)" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-48} y={-128 + i * 30} width={14} height={14} rx={3} fill="none" stroke={AT_G} strokeWidth={3} /><rect x={-26} y={-124 + i * 30} width={70} height={7} rx={3} fill="#c9c3b3" /></g>)}<g transform="translate(70 -40)"><circle r={36} fill="url(#aChrome)" /><circle r={28} fill="#fff" /><path d="M -20 8 A 22 22 0 0 1 20 8" stroke={AT_G} strokeWidth={5} fill="none" /><line x1={0} y1={0} x2={0} y2={-20} stroke={AT_R} strokeWidth={4} transform={`rotate(${-50 + 70 * (0.5 + 0.5 * Math.sin(t * 3))})`} /></g></g>);
const AtPowers: React.FC<{y: number; at: number; items: [number, string, string][]; out?: number}> = ({y, at, items, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  return <AtSvg o={atOut(t, out)}>
    {items.map(([ta, kind, l], i) => {
      if (t < ta) return null;
      const col = i % 2, row = Math.floor(i / 2), x = 60 + col * 490, yy = y + row * 300, k = atPop(t, ta);
      const cx = x + 235;
      return <g key={i} transform={atScale(cx, yy + 130, k)}>
        <rect x={x} y={yy} width={470} height={280} rx={28} fill="#fff" stroke={[AT_B, AT_G, AT_O, AT_V, AT_T, AT_R][i]} strokeWidth={4} filter="url(#aSoft)" />
        {kind === 'cone' && <AtCone x={cx} y={yy + 200} />}
        {kind === 'docs' && <AtBinders x={cx} y={yy + 200} />}
        {kind === 'talk' && <AtTalk x={cx} y={yy + 210} />}
        {kind === 'cam' && <AtCamera x={cx} y={yy + 200} t={t} flash={ta + 0.4} />}
        {kind === 'tape' && <AtTape x={cx - 40} y={yy + 190} t={t} at={ta + 0.2} />}
        {kind === 'clip' && <AtClip x={cx - 30} y={yy + 210} t={t} />}
        <rect x={x + 20} y={yy + 222} width={430} height={44} rx={22} fill={[AT_B, AT_G, AT_O, AT_V, AT_T, AT_R][i]} />
        <text x={cx} y={yy + 253} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={25} fill="#fff">{l}</text>
      </g>;
    })}
  </AtSvg>;
};
/* rapport d'enquête : dossier, description des faits barrée, analyse, actions de prévention cochées */
const AtReport: React.FC<{y: number; at: number; strike: number; deep: number; acts: number; out?: number}> = ({y, at, strike, deep, acts, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), st = prog(t, strike, strike + 0.5, easeOut);
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 450, k)}>
      <AtShadow cx={540} cy={y + 900} rx={380} />
      <path d={`M 150 ${y + 70} L 420 ${y + 70} L 460 ${y + 110} L 930 ${y + 110} L 930 ${y + 890} L 150 ${y + 890} Z`} fill="url(#aWood)" opacity={0.9} />
      <rect x={180} y={y + 100} width={720} height={770} rx={10} fill="url(#aPaper)" filter="url(#aSoft)" />
      <rect x={180} y={y + 100} width={720} height={110} rx={10} fill={NAVY} />
      <text x={540} y={y + 172} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={44} fill="#fff">RAPPORT D'ENQUÊTE</text>
      <g opacity={t > at + 0.3 ? 1 : 0}>
        <text x={220} y={y + 270} fontFamily={sansFont} fontWeight={800} fontSize={32} fill="#5d6675">Description des faits</text>
        {[0, 1].map((i) => <rect key={i} x={220} y={y + 290 + i * 26} width={i ? 380 : 600} height={10} rx={5} fill="#c9c3b3" />)}
        <path d={`M 210 ${y + 290} L ${210 + 640 * st} ${y + 268 + 40 * st}`} stroke={AT_R} strokeWidth={8} strokeLinecap="round" opacity={st > 0 ? 1 : 0} />
        {st >= 1 && <text x={840} y={y + 290} textAnchor="end" fontFamily={sansFont} fontWeight={900} fontSize={30} fill={AT_R}>pas seulement !</text>}
      </g>
      {t > deep && <g opacity={prog(t, deep, deep + 0.4)}>
        <text x={220} y={y + 410} fontFamily={sansFont} fontWeight={800} fontSize={32} fill={AT_B}>Analyse approfondie des causes</text>
        {[0, 1, 2].map((i) => <g key={i}><circle cx={250 + i * 220} cy={y + 480} r={34} fill="#fff" stroke={AT_B} strokeWidth={4} /><text x={250 + i * 220} y={y + 492} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={32} fill={AT_B}>?</text>{i < 2 && <path d={`M ${290 + i * 220} ${y + 480} L ${426 + i * 220} ${y + 480}`} stroke={AT_B} strokeWidth={4} strokeDasharray="10 8" />}</g>)}
      </g>}
      {t > acts && <g>
        <text x={220} y={y + 600} fontFamily={sansFont} fontWeight={800} fontSize={32} fill={AT_G} opacity={prog(t, acts, acts + 0.3)}>Actions concrètes de prévention</text>
        {[0, 1, 2].map((i) => { const u = prog(t, acts + 0.4 + i * 0.45, acts + 0.75 + i * 0.45, easeOut); return <g key={i} opacity={u}><rect x={220} y={y + 630 + i * 66} width={44} height={44} rx={8} fill={AT_G} /><path d={`M 230 ${y + 652 + i * 66} L 240 ${y + 662 + i * 66} L 256 ${y + 642 + i * 66}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><rect x={284} y={y + 646 + i * 66} width={[460, 380, 420][i] * u} height={12} rx={6} fill="#a8d8bb" /></g>; })}
      </g>}
    </g>
  </AtSvg>;
};
/* trois scénarios illustrés : guérison, consolidation (béquille + plâtre), rechute */
const AtScenarios: React.FC<{y: number; at: number; tA: number; tB: number; tC: number; out?: number}> = ({y, at, tA, tB, tC, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const cols: [number, string, string, string][] = [[tA, 'GUÉRISON', AT_G, 'Lésions disparues'], [tB, 'CONSOLIDATION', AT_O, 'Séquelles définitives'], [tC, 'RECHUTE', AT_R, 'Nouvelle dégradation']];
  return <AtSvg o={atOut(t, out)}>
    {cols.map(([ta, l, c, sub], i) => {
      if (t < ta) return null;
      const x = 50 + i * 335, k = atPop(t, ta), cx = x + 155;
      const on = t >= ta && (i === 2 || t < cols[i + 1][0] + 0.2) ? 1 : 0.55;
      return <g key={i} transform={atScale(cx, y + 420, k)} opacity={on}>
        <rect x={x} y={y} width={310} height={840} rx={30} fill="#fff" stroke={c} strokeWidth={5} filter="url(#aSoft)" />
        <rect x={x} y={y} width={310} height={90} rx={30} fill={c} />
        <text x={cx} y={y + 58} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={l.length > 10 ? 27 : 34} fill="#fff">{l}</text>
        {i === 0 && <><circle cx={cx} cy={y + 360} r={130} fill={AT_G} opacity={0.12 + 0.05 * Math.sin(t * 4)} /><AtPerson x={cx} y={y + 600} s={0.95} helmet aL={150} aR={-150} smile /></>}
        {i === 1 && <AtPerson x={cx + 10} y={y + 600} s={0.95} helmet cast crutch aR={-6} />}
        {i === 2 && <g>
          <AtPerson x={cx} y={y + 600} s={0.95} helmet aL={-20} aR={30} lean={8} />
          <path d={`M ${x + 30} ${y + 200} Q ${x + 90} ${y + 120} ${x + 150} ${y + 160} T ${x + 280} ${y + 300}`} stroke={AT_R} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 * (1 - prog(t, ta + 0.2, ta + 1.2))} />
          <path d={`M ${x + 262} ${y + 270} L ${x + 282} ${y + 302} L ${x + 246} ${y + 304}`} fill={AT_R} opacity={prog(t, ta + 1.1, ta + 1.3)} />
        </g>}
        <text x={cx} y={y + 690} textAnchor="middle" fontFamily={sansFont} fontWeight={800} fontSize={27} fill={NBK}>{sub}</text>
        <g transform={`translate(${cx} ${y + 770})`}><rect x={-110} y={-34} width={220} height={60} rx={8} fill="url(#aPaper)" stroke="#b5ae9c" strokeWidth={2} /><text x={0} y={-4} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={c}>CERTIFICAT</text><text x={0} y={16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={c}>MÉDICAL</text></g>
      </g>;
    })}
  </AtSvg>;
};
/* balance de la justice en laiton + marteau de juge */
const AtScale: React.FC<{y: number; at: number; tilt: number; hits: number[]; out?: number}> = ({y, at, tilt, hits, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const a = lerp(0, 14, prog(t, tilt, tilt + 1.0, easeOut)) + Math.sin(t * 2) * 1.2;
  const cx = 420, top = y + 150;
  const hit = hits.reduce((m, h) => (t >= h - 0.25 && t < h + 0.4 ? (t < h ? prog(t, h - 0.25, h, easeIn) : 1 - prog(t, h, h + 0.4, easeOut)) : m), 0);
  const pan = (side: number) => { const px = cx + side * 220 * Math.cos(a * Math.PI / 180), py = top + side * 220 * Math.sin(a * Math.PI / 180); return <g key={side}><path d={`M ${px} ${py} L ${px - 80} ${py + 190} M ${px} ${py} L ${px + 80} ${py + 190}`} stroke="#8a6a1c" strokeWidth={3} /><path d={`M ${px - 100} ${py + 190} Q ${px} ${py + 260} ${px + 100} ${py + 190} Z`} fill="url(#aBrass)" stroke="#6e4c0c" strokeWidth={2} /><path d={`M ${px - 70} ${py + 200} Q ${px} ${py + 230} ${px + 60} ${py + 204}`} stroke="#fff" strokeWidth={4} opacity={0.45} fill="none" /></g>; };
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 500, k)}>
      <AtShadow cx={cx} cy={y + 720} rx={200} />
      <path d={`M ${cx - 130} ${y + 720} L ${cx + 130} ${y + 720} L ${cx + 100} ${y + 680} L ${cx - 100} ${y + 680} Z`} fill="url(#aBrass)" stroke="#6e4c0c" strokeWidth={2} />
      <rect x={cx - 14} y={top} width={28} height={y + 690 - top} fill="url(#aBrass)" /><rect x={cx - 8} y={top} width={6} height={y + 690 - top} fill="#fff" opacity={0.35} />
      <g transform={`rotate(${a} ${cx} ${top})`}><rect x={cx - 230} y={top - 10} width={460} height={20} rx={10} fill="url(#aBrass)" stroke="#6e4c0c" strokeWidth={2} /></g>
      {pan(-1)}{pan(1)}
      <circle cx={cx} cy={top - 20} r={26} fill="url(#aBrass)" stroke="#6e4c0c" strokeWidth={2} />
      {/* socle + marteau */}
      <AtShadow cx={830} cy={y + 726} rx={130} />
      <ellipse cx={830} cy={y + 700} rx={120} ry={26} fill="url(#aWood)" /><rect x={710} y={y + 700} width={240} height={24} fill="#6e4522" /><ellipse cx={830} cy={y + 724} rx={120} ry={22} fill="#5a3818" />
      <g transform={`rotate(${lerp(-38, 4, hit)} 960 ${y + 560})`}>
        <rect x={810} y={y + 556} width={160} height={18} rx={9} fill="url(#aWood)" />
        <rect x={740} y={y + 520} width={110} height={90} rx={18} fill="url(#aWood)" /><rect x={760} y={y + 520} width={14} height={90} fill="url(#aBrass)" /><rect x={816} y={y + 520} width={14} height={90} fill="url(#aBrass)" />
        <path d={`M 748 ${y + 532} L 846 ${y + 532}`} stroke="#fff" strokeWidth={4} opacity={0.35} />
      </g>
      {hits.map((h) => t > h && t < h + 0.6 ? <g key={h} opacity={1 - prog(t, h, h + 0.6)}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${830 + Math.cos(-2.6 + i * 0.5) * 130} ${y + 690 + Math.sin(-2.6 + i * 0.5) * 60} l ${Math.cos(-2.6 + i * 0.5) * 50} ${Math.sin(-2.6 + i * 0.5) * 30}`} stroke={AT_Y} strokeWidth={7} strokeLinecap="round" />)}</g> : null)}
    </g>
  </AtSvg>;
};
/* machine aux engrenages découverts : carter de protection absent */
const AtMachine: React.FC<{y: number; at: number; ghost: number; cross: number; out?: number}> = ({y, at, ghost, cross, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), gq = prog(t, ghost, ghost + 0.6), cq = prog(t, cross, cross + 0.4, easeOut);
  const gear = (gx: number, gy: number, r: number, n: number, rot: number) => <g transform={`translate(${gx} ${gy}) rotate(${rot})`}>
    {Array.from({length: n}, (_, i) => <rect key={i} x={-r * 0.14} y={-r - 18} width={r * 0.28} height={30} rx={4} fill="url(#aInoxV)" transform={`rotate(${(i * 360) / n})`} />)}
    <circle r={r} fill="url(#aInox)" stroke="#3c444a" strokeWidth={2} /><circle r={r * 0.62} fill="url(#aSteel)" /><circle r={r * 0.22} fill="url(#aChrome)" />
    {[0, 90, 180, 270].map((a) => <circle key={a} cx={r * 0.42} cy={0} r={r * 0.08} fill="#1b1d1f" transform={`rotate(${a})`} />)}
  </g>;
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 450, k)}>
      <AtShadow cx={540} cy={y + 760} rx={400} />
      <rect x={140} y={y + 240} width={800} height={520} rx={26} fill="url(#aGreenP)" stroke="#06502a" strokeWidth={2} />
      <rect x={140} y={y + 240} width={800} height={520} rx={26} fill="url(#aEdge)" />
      <rect x={170} y={y + 270} width={500} height={330} rx={14} fill="#1b1d1f" />
      {gear(330, y + 430, 100, 12, t * 90)}{gear(500, y + 380, 66, 9, -t * 136 + 10)}{gear(540, y + 520, 50, 8, t * 180)}
      <rect x={710} y={y + 290} width={190} height={130} rx={10} fill="url(#aSteel)" /><circle cx={760} cy={y + 355} r={26} fill={AT_R} stroke="#5e0a0a" strokeWidth={3} /><circle cx={840} cy={y + 355} r={22} fill={AT_G} />
      <rect x={140} y={y + 240} width={800} height={10} fill="#fff" opacity={0.3} />
      {gq > 0 && <rect x={160} y={y + 260} width={520} height={350} rx={16} fill={AT_Y} fillOpacity={0.12 * gq} stroke={AT_R} strokeWidth={6} strokeDasharray="22 14" opacity={gq} />}
      {gq > 0 && <text x={420} y={y + 650} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#fff" opacity={gq}>CARTER DE PROTECTION ?</text>}
      {cq > 0 && <g transform={atScale(420, y + 430, cq)}><circle cx={420} cy={y + 430} r={70} fill={AT_R} stroke="#fff" strokeWidth={8} /><path d={`M 392 ${y + 402} L 448 ${y + 458} M 448 ${y + 402} L 392 ${y + 458}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>}
      <AtWarn x={820} y={y + 600} s={1.2} />
    </g>
  </AtSvg>;
};
/* manomètre chromé : rente majorée au maximum */
const AtGauge: React.FC<{x: number; y: number; at: number; rise: number; l: string; out?: number}> = ({x, y, at, rise, l, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), v = prog(t, rise, rise + 1.2, easeOut);
  const a = lerp(-120, 120, v) + (v >= 1 ? Math.sin(t * 30) * 1.5 : 0), r = 190;
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(x, y, k)}>
      <AtShadow cx={x} cy={y + r + 40} rx={r} />
      <circle cx={x} cy={y} r={r + 22} fill="url(#aChrome)" stroke="#2f363b" strokeWidth={3} />
      <circle cx={x} cy={y} r={r} fill="#fbfbf8" />
      {[[-120, -40, AT_G], [-40, 40, AT_Y], [40, 120, AT_R]].map(([a0, a1, c]) => { const p = (d: number) => [x + Math.sin(d * Math.PI / 180) * r * 0.8, y - Math.cos(d * Math.PI / 180) * r * 0.8]; const [x0, y0] = p(a0 as number), [x1, y1] = p(a1 as number); return <path key={c as string} d={`M ${x0} ${y0} A ${r * 0.8} ${r * 0.8} 0 0 1 ${x1} ${y1}`} stroke={c as string} strokeWidth={26} fill="none" />; })}
      {Array.from({length: 13}, (_, i) => <line key={i} x1={x} y1={y - r * 0.92} x2={x} y2={y - r * 0.68} stroke="#1b1d1f" strokeWidth={i % 3 ? 2 : 5} transform={`rotate(${-120 + i * 20} ${x} ${y})`} />)}
      <text x={x} y={y + r * 0.45} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={40} fill={NBK}>{l}</text>
      <text x={x + Math.sin(110 * Math.PI / 180) * r * 0.5} y={y - Math.cos(110 * Math.PI / 180) * r * 0.5 + 10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={AT_R}>MAX</text>
      <g transform={`rotate(${a} ${x} ${y})`}><path d={`M ${x - 9} ${y + 24} L ${x} ${y - r * 0.86} L ${x + 9} ${y + 24} Z`} fill={AT_R} /></g>
      <circle cx={x} cy={y} r={22} fill="url(#aChrome)" stroke="#2f363b" strokeWidth={2} />
      <path d={`M ${x - r * 0.7} ${y - r * 0.45} A ${r * 0.85} ${r * 0.85} 0 0 1 ${x} ${y - r * 0.85}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5} fill="none" />
    </g>
  </AtSvg>;
};
/* extincteur, trousse de secours, casque */
const AtExt: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <AtShadow cx={0} cy={2} rx={70} />
  <rect x={-50} y={-300} width={100} height={300} rx={46} fill="url(#aRedV)" /><rect x={-50} y={-300} width={100} height={300} rx={46} fill="url(#aEdgeV)" />
  <rect x={-38} y={-210} width={76} height={110} rx={6} fill="#fff" /><text x={0} y={-176} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={18} fill={AT_R}>A B C</text><rect x={-28} y={-160} width={56} height={6} fill="#ccc" /><rect x={-28} y={-146} width={40} height={6} fill="#ccc" />
  <rect x={-14} y={-336} width={28} height={40} fill="url(#aChrome)" /><path d="M -10 -336 L 60 -350 L 64 -340 L -6 -326 Z" fill="url(#aChrome)" /><path d="M 10 -320 Q 70 -300 60 -200 Q 56 -150 70 -130" stroke="#1b1d1f" strokeWidth={10} fill="none" strokeLinecap="round" />
  <circle cx={-26} cy={-330} r={14} fill="url(#aChrome)" /><circle cx={-26} cy={-330} r={9} fill="#fff" /><path d="M -32 -330 A 6 6 0 0 1 -20 -330" stroke={AT_G} strokeWidth={3} fill="none" />
  <rect x={-34} y={-290} width={12} height={240} rx={6} fill="#fff" opacity={0.35} />
</g>);
const AtKit: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <AtShadow cx={0} cy={2} rx={130} />
  <rect x={-120} y={-150} width={240} height={150} rx={18} fill="url(#aGreenP)" /><rect x={-120} y={-150} width={240} height={150} rx={18} fill="url(#aEdge)" />
  {open > 0 && <g opacity={open}><rect x={-80} y={-200 - 30 * open} width={60} height={60} rx={30} fill="url(#aPaper)" stroke="#b5ae9c" strokeWidth={2} /><circle cx={-50} cy={-170 - 30 * open} r={10} fill="none" stroke="#b5ae9c" strokeWidth={2} /><rect x={10} y={-210 - 40 * open} width={70} height={40} rx={6} fill="url(#aPaper)" stroke="#b5ae9c" strokeWidth={2} /><path d="M 38 -200 L 52 -200 M 45 -207 L 45 -193" transform={`translate(0 ${-40 * open})`} stroke={AT_R} strokeWidth={4} /></g>}
  <g transform={`rotate(${-38 * open} -120 -150)`}><rect x={-126} y={-166} width={252} height={40} rx={14} fill="url(#aGreenP)" stroke="#06502a" strokeWidth={2} /><rect x={-40} y={-186} width={80} height={22} rx={10} fill="none" stroke="#1d1f22" strokeWidth={9} /></g>
  <rect x={-34} y={-110} width={68} height={68} rx={8} fill="#fff" /><rect x={-10} y={-100} width={20} height={48} fill={AT_G} /><rect x={-24} y={-86} width={48} height={20} fill={AT_G} />
  <rect x={-110} y={-124} width={220} height={8} rx={4} fill="#fff" opacity={0.35} />
</g>);
const AtHelmet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <AtShadow cx={0} cy={4} rx={130} />
  <path d="M -110 -20 Q -110 -170 0 -176 Q 110 -170 110 -20 Z" fill="url(#aHelmet)" stroke="#8a6200" strokeWidth={2} />
  <path d="M -140 -26 Q 0 -6 140 -26 L 140 -6 Q 0 14 -140 -6 Z" fill="#d9a800" stroke="#8a6200" strokeWidth={2} />
  <path d="M -20 -174 L -14 -22 M 20 -174 L 14 -22" stroke="#b88a00" strokeWidth={8} />
  <path d="M -80 -100 Q -60 -150 -10 -160" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} fill="none" />
</g>);
const AtCulture: React.FC<{y: number; at: number; flip: number; all?: number; out?: number}> = ({y, at, flip, all, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), f = prog(t, flip, flip + 0.8, easeInOut), beacon = 0.5 + 0.5 * Math.sin(t * 14);
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, y + 400, k)}>
      <g opacity={lerp(1, 0.4, f)}>
        <rect x={60} y={y + 60} width={440} height={560} rx={30} fill="#fff" stroke={AT_R} strokeWidth={5} filter="url(#aSoft)" />
        <text x={280} y={y + 120} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={36} fill={AT_R}>RÉACTION</text>
        <text x={280} y={y + 156} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#5d6675">APRÈS L'ACCIDENT</text>
        <g transform={`translate(280 ${y + 300})`}><circle r={90 + 20 * beacon} fill={AT_R} opacity={0.12 * (1 - f)} /><path d="M -50 40 L -40 -30 Q 0 -70 40 -30 L 50 40 Z" fill="url(#aRed)" opacity={0.7 + 0.3 * beacon * (1 - f)} /><rect x={-62} y={40} width={124} height={22} rx={6} fill="url(#aSteel)" /><path d="M -26 -24 Q -10 -44 10 -44" stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" /></g>
        <AtKit x={280} y={y + 580} s={0.85} open={0} />
      </g>
      <g transform={atScale(810, y + 340, lerp(0.9, 1.06, f))}>
        <rect x={580} y={y + 60} width={440} height={560} rx={30} fill="#fff" stroke={AT_G} strokeWidth={lerp(5, 9, f)} filter="url(#aSoft)" />
        <text x={800} y={y + 120} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={36} fill={AT_G}>PRÉVENTION</text>
        <text x={800} y={y + 156} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#5d6675">AVANT LE DRAME</text>
        <AtHelmet x={720} y={y + 430} s={0.75} /><AtExt x={900} y={y + 580} s={0.95} />
      </g>
      <g opacity={f}><path d={`M 470 ${y + 680} Q 540 ${y + 740} 610 ${y + 680}`} stroke={AT_G} strokeWidth={10} fill="none" strokeLinecap="round" /><path d={`M 596 ${y + 664} L 620 ${y + 676} L 604 ${y + 698} Z`} fill={AT_G} /></g>
      {all !== undefined && t > all && [0, 1, 2, 3, 4].map((i) => { const kk = atPop(t, all + i * 0.15); return <g key={i} transform={atScale(140 + i * 200, y + 860, kk)}><AtPerson x={140 + i * 200} y={y + 860} s={0.52} helmet hw={i % 2 === 1} kind={i === 2 ? 'suit' : 'worker'} aL={i % 2 ? 150 : 14} aR={i % 2 ? -150 : -14} smile /></g>; })}
    </g>
  </AtSvg>;
};
/* le parcours : route qui serpente avec jalons */
const AtParcours: React.FC<{y: number; at: number; flags: [number, string, string][]; out?: number}> = ({y, at, flags, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const d = `M 120 ${y + 820} C 400 ${y + 820}, 700 ${y + 760}, 820 ${y + 620} S 300 ${y + 480}, 260 ${y + 330} S 700 ${y + 150}, 960 ${y + 130}`;
  const q = prog(t, at, at + 1.4, easeInOut);
  const P: [number, number][] = [[230, y + 818], [800, y + 640], [270, y + 360], [900, y + 135]];
  return <AtSvg o={atOut(t, out)}>
    <path d={d} stroke="#000" strokeOpacity={0.25} strokeWidth={96} fill="none" strokeLinecap="round" filter="url(#aBlur6)" transform="translate(6 14)" strokeDasharray="3000" strokeDashoffset={3000 * (1 - q)} />
    <path d={d} stroke="url(#aAsphalt)" strokeWidth={90} fill="none" strokeLinecap="round" strokeDasharray="3000" strokeDashoffset={3000 * (1 - q)} />
    <path d={d} stroke="#c9c4ba" strokeWidth={90} fill="none" strokeLinecap="round" strokeDasharray="3000" strokeDashoffset={3000 * (1 - q)} opacity={0.0} />
    <path d={d} stroke="#f2f2f2" strokeWidth={6} fill="none" strokeDasharray="30 26" opacity={q >= 1 ? 0.9 : 0} />
    {flags.map(([ta, n, l], i) => {
      if (t < ta) return null;
      const kk = atPop(t, ta), [fx, fy] = P[i], c = [AT_O, AT_B, AT_G, AT_R][i], right = fx < 540;
      return <g key={i} transform={atScale(fx, fy, kk)}>
        <AtShadow cx={fx} cy={fy + 6} rx={30} />
        <rect x={fx - 4} y={fy - 150} width={8} height={150} fill="url(#aInoxV)" />
        <path d={`M ${fx + 4} ${fy - 150} Q ${fx + 50} ${fy - 160 + Math.sin(t * 6 + i) * 6} ${fx + 90} ${fy - 145} L ${fx + 90} ${fy - 95} Q ${fx + 50} ${fy - 110 + Math.sin(t * 6 + i) * 6} ${fx + 4} ${fy - 100} Z`} fill={c} />
        <text x={fx + 44} y={fy - 113} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={30} fill="#fff">{n}</text>
        <g transform={`translate(${right ? fx + 110 : fx - 110} ${fy - 120})`}><rect x={right ? 0 : -300} y={-30} width={300} height={60} rx={30} fill="#fff" stroke={c} strokeWidth={4} filter="url(#aSoft)" /><text x={right ? 150 : -150} y={9} textAnchor="middle" fontFamily={sansFont} fontWeight={800} fontSize={l.length > 18 ? 22 : 26} fill={NBK}>{l}</text></g>
      </g>;
    })}
  </AtSvg>;
};
/* livre de la loi */
const AtLaw: React.FC<{x: number; y: number; at: number; out?: number}> = ({x, y, at, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), sh = ((t - at) % 3) / 3;
  return <AtSvg o={atOut(t, out)}>
    <defs><clipPath id="atLawClip"><rect x={x - 170} y={y - 230} width={340} height={460} rx={14} /></clipPath></defs>
    <g transform={`${atScale(x, y, k)} rotate(-6 ${x} ${y})`}>
      <AtShadow cx={x + 20} cy={y + 270} rx={220} />
      <rect x={x - 160} y={y - 220} width={350} height={470} rx={14} fill="url(#aPaper)" />
      {Array.from({length: 10}, (_, i) => <rect key={i} x={x + 175} y={y - 210 + i * 46} width={12} height={2} fill="#c9c3b3" />)}
      <rect x={x - 170} y={y - 230} width={340} height={460} rx={14} fill="url(#aRed)" />
      <rect x={x - 170} y={y - 230} width={40} height={460} rx={10} fill="#5e0a0a" opacity={0.5} />
      <rect x={x - 110} y={y - 190} width={250} height={380} rx={8} fill="none" stroke="url(#aBrass)" strokeWidth={5} />
      <text x={x + 15} y={y - 60} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={70} fill="url(#aBrass)">LA LOI</text>
      <g transform={`translate(${x + 15} ${y + 70}) scale(0.5)`} stroke="url(#aBrass)" strokeWidth={8} fill="none"><path d="M 0 -80 L 0 80 M -110 -60 L 110 -60 M -110 -60 L -150 20 L -70 20 Z M 110 -60 L 70 20 L 150 20 Z M -60 80 L 60 80" /></g>
      <g clipPath="url(#atLawClip)"><rect x={x - 300 + sh * 700} y={y - 300} width={60} height={600} fill="#fff" opacity={0.25} transform={`rotate(20 ${x} ${y})`} /></g>
    </g>
  </AtSvg>;
};
/* trois conditions sur trois socles */
const AtCalendar: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}>
  <rect x={-80} y={-170} width={160} height={170} rx={12} fill="url(#aPaper)" stroke="#b5ae9c" strokeWidth={2} filter="url(#aSoft)" />
  <rect x={-80} y={-170} width={160} height={46} rx={12} fill="url(#aRed)" /><rect x={-50} y={-184} width={12} height={30} rx={6} fill="url(#aChrome)" /><rect x={38} y={-184} width={12} height={30} rx={6} fill="url(#aChrome)" />
  {Array.from({length: 12}, (_, i) => <rect key={i} x={-66 + (i % 4) * 34} y={-112 + Math.floor(i / 4) * 34} width={26} height={26} rx={4} fill={i === 6 ? 'none' : '#e6e1d4'} />)}
  <circle cx={-66 + 2 * 34 + 13} cy={-112 + 34 + 13} r={20} fill="none" stroke={AT_R} strokeWidth={5} />
  <path d="M 90 -200 L 60 -130 L 84 -130 L 56 -60 L 120 -150 L 94 -150 L 118 -200 Z" fill={AT_Y} stroke="#8a6200" strokeWidth={3} />
</g>);
const AtInjury: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (<g transform={`translate(${x} ${y})`}>
  <path d="M -120 -30 Q -60 -70 40 -60 L 90 -64 Q 120 -66 120 -44 Q 120 -24 94 -24 L 40 -26 Q -60 -10 -120 10 Z" fill="url(#aSkin)" filter="url(#aSoft)" />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={-60 + i * 22} y={-64 + i * 1} width={26} height={58} rx={6} fill="url(#aCoat)" stroke="#c6cdd3" strokeWidth={2} transform={`rotate(-8 ${-47 + i * 22} -35)`} />)}
  <ellipse cx={-10} cy={-40} rx={12} ry={8} fill={AT_R} opacity={0.6} />
  <g transform="translate(40 -150)"><path d="M -50 0 Q -60 -50 -10 -56 Q 30 -80 60 -40 Q 90 -30 70 4 Q 60 30 20 20 Q -10 34 -30 20 Q -60 24 -50 0 Z" fill="#fff" stroke={AT_V} strokeWidth={4} /><path d="M -20 -10 q 10 -20 20 0 t 20 0 t 20 0" stroke={AT_V} strokeWidth={4} fill="none" transform={`translate(0 ${Math.sin(t * 6) * 3})`} /></g>
</g>);
const AtClockHelm: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (<g transform={`translate(${x} ${y})`}>
  <g transform="translate(-20 -110)"><circle r={74} fill="url(#aChrome)" filter="url(#aSoft)" /><circle r={62} fill="#fbfbf8" />{Array.from({length: 12}, (_, i) => <rect key={i} x={-2} y={-58} width={4} height={i % 3 ? 8 : 14} fill="#1b1d1f" transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-40} stroke="#1b1d1f" strokeWidth={5} transform={`rotate(${t * 30})`} /><line x1={0} y1={0} x2={0} y2={-52} stroke={AT_R} strokeWidth={3} transform={`rotate(${t * 360 / 4})`} /><circle r={6} fill="url(#aChrome)" /></g>
  <AtHelmet x={60} y={-4} s={0.42} />
</g>);
const AtConditions: React.FC<{y: number; at: number; items: [number, string, string][]; fail?: number; out?: number}> = ({y, at, items, fail, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const fq = fail !== undefined ? prog(t, fail, fail + 0.7, easeIn) : 0;
  return <AtSvg o={atOut(t, out)}>
    {items.map(([ta, n, l], i) => {
      if (t < ta) return null;
      const x = 190 + i * 350, k = atPop(t, ta), c = [AT_B, AT_V, AT_O][i], drop = i === 1 ? fq : 0;
      return <g key={i} transform={`${atScale(x, y + 700, k)} translate(0 ${drop * 260})`} opacity={1 - drop * 0.75}>
        <AtShadow cx={x} cy={y + 836} rx={150} />
        <rect x={x - 120} y={y + 560} width={240} height={270} fill="url(#aConcrete)" /><rect x={x - 120} y={y + 560} width={240} height={270} fill="url(#aEdge)" />
        <ellipse cx={x} cy={y + 560} rx={120} ry={22} fill="#e8e4dc" stroke="#a39d91" strokeWidth={2} />
        <ellipse cx={x} cy={y + 830} rx={120} ry={22} fill="#a39d91" />
        <text x={x} y={y + 680} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={30} fill={c}>{n}</text>
        <text x={x} y={y + 724} textAnchor="middle" fontFamily={sansFont} fontWeight={800} fontSize={l.length > 14 ? 22 : 26} fill={NBK}>{l}</text>
        {i === 0 && <AtCalendar x={x - 10} y={y + 540} />}
        {i === 1 && <AtInjury x={x} y={y + 530} t={t} />}
        {i === 2 && <AtClockHelm x={x} y={y + 548} t={t} />}
      </g>;
    })}
    {fq > 0.5 && <g opacity={prog(t, fail! + 0.4, fail! + 0.8)}><circle cx={540} cy={y + 640} r={60} fill={AT_R} stroke="#fff" strokeWidth={6} /><text x={540} y={y + 664} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={64} fill="#fff">?</text></g>}
  </AtSvg>;
};
const PI_ACT: Record<string, string> = {A01: 'piliers-acteurs/a01.png', A02: 'piliers-acteurs/a02.png', A03: 'piliers-acteurs/a03.png', A04: 'piliers-acteurs/a04.png', A05: 'piliers-acteurs/a05.png', A06: 'piliers-acteurs/a06.png', A07: 'piliers-acteurs/a07.png', A08: 'piliers-acteurs/a08.png', A09: 'piliers-acteurs/a09.png', A10: 'piliers-acteurs/a10.png', A11: 'piliers-acteurs/a11.png', A12: 'piliers-acteurs/a12.png', A13: 'piliers-acteurs/a13.png', A14: 'piliers-acteurs/a14.png', A15: 'piliers-acteurs/a15.png', A16: 'piliers-acteurs/a16.png', B01: 'edifice-acteurs/b01.png', B02: 'edifice-acteurs/b02.png', B03: 'edifice-acteurs/b03.png', B04: 'edifice-acteurs/b04.png', B05: 'edifice-acteurs/b05.png', B06: 'edifice-acteurs/b06.png', B07: 'edifice-acteurs/b07.png'};
/* ═════════════ Les 10 piliers — acteurs en photos réelles détourées + illustrations semi-réalistes ═════════════ */
/* acteur : photo détourée posée sur un panneau coloré (le bas de la photo est coupé net par le bas du panneau, la tête déborde en haut) */
const PI_PERSON: Record<string, {aL?: number; aR?: number; lean?: number; helmet?: boolean; hw?: boolean}> = {
  A05: {aL: -70, aR: 60, lean: 14, helmet: true, hw: true},
  A13: {aL: 165, aR: -165, helmet: false},
  A16: {aL: 30, aR: -30, helmet: true, hw: true},
};
const AtActor: React.FC<{id: string; x: number; y: number; w?: number; h?: number; at: number; out?: number; c?: string; label?: string; from?: 'l' | 'r' | 'b'; mood?: 'gray' | 'glow'; moodAt?: number; flip?: boolean; z?: number; tilt?: [number, number]}> = ({id, x, y, w = 420, h = 560, at, out, c = AT_B, label, from = 'b', mood, moodAt = 0, flip, z = 7, tilt}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = eo3((t - at) / 0.6);
  const dx = from === 'l' ? -(1 - k) * 760 : from === 'r' ? (1 - k) * 760 : 0;
  const dy = from === 'b' ? (1 - k) * 420 : 0;
  const br = 1 + 0.008 * Math.sin((t - at) * 2.1);
  const rot = tilt ? tilt[1] * prog(t, tilt[0], tilt[0] + 0.35, easeOut) : 0;
  const src = PI_ACT[id] ?? '';
  const ph = h * 0.74;
  const mk = mood && t >= moodAt ? prog(t, moodAt, moodAt + 0.6) : 0;
  const filt = mood === 'gray' ? `grayscale(${0.85 * mk}) brightness(${1 - 0.18 * mk})` : '';
  const glow = mood === 'glow' ? mk : 0;
  const outline = 'drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(10px 12px 10px rgba(0,0,0,0.35))';
  return <div style={{position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h + 70, zIndex: z, opacity: atOut(t, out), transform: `translate(${dx}px, ${dy}px)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, height: ph, borderRadius: 34, border: `5px solid ${NBK}`, background: `radial-gradient(120% 90% at 30% 20%, #ffffff 0%, ${c}55 38%, ${c} 100%)`, boxShadow: `10px 10px 0 ${NBK}${glow ? `, 0 0 ${40 * glow}px ${20 * glow}px ${AT_G}88` : ''}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.12) 0 14px, rgba(255,255,255,0) 14px 28px)'}} />
      <div style={{position: 'absolute', left: '50%', top: '42%', width: ph * 0.9, height: ph * 0.9, marginLeft: -ph * 0.45, marginTop: -ph * 0.45, borderRadius: '50%', background: 'rgba(255,255,255,0.35)', filter: 'blur(18px)'}} />
    </div>
    <div style={{position: 'absolute', left: -w * 0.15, width: w * 1.3, top: -60, height: h + 60, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, transform: `rotate(${rot}deg) scale(${br})${flip ? ' scaleX(-1)' : ''}`, transformOrigin: '50% 100%', filter: `${outline} ${filt}`}}>
        {src ? <Img src={staticFile(src)} style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% 100%'}} />
          : <svg width={w * 1.3} height={h} viewBox={`0 0 ${w * 1.3} ${h}`} style={{position: 'absolute', left: 0, bottom: 0}}><AtDefs /><AtPerson x={w * 0.65} y={h * 1.02} s={h / 400} kind="worker" {...(PI_PERSON[id] ?? {})} /></svg>}
      </div>
    </div>
    {label && <div style={{position: 'absolute', left: '50%', bottom: 18, transform: `translateX(-50%) scale(${prog(t, at + 0.4, at + 0.7, easeOut)})`, background: NAVY, color: '#fff', border: `3px solid ${NBK}`, borderRadius: 30, padding: '6px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 24, whiteSpace: 'nowrap', boxShadow: `4px 4px 0 ${c}`}}>{label}</div>}
  </div>;
};
/* buste rond d'un acteur (pour les rangées d'étapes) */
const AtBust: React.FC<{id: string; d: number; c: string}> = ({id, d, c}) => {
  const src = PI_ACT[id] ?? '';
  return <div style={{width: d, height: d, borderRadius: '50%', border: `5px solid ${NBK}`, background: `radial-gradient(circle at 35% 30%, #fff, ${c})`, overflow: 'hidden', flexShrink: 0, position: 'relative', boxShadow: `4px 4px 0 ${NBK}`}}>
    {src ? <Img src={staticFile(src)} style={{position: 'absolute', left: '-15%', top: 0, width: '130%', height: '300%', objectFit: 'contain', objectPosition: '50% 0%'}} />
      : <svg width={d} height={d} viewBox="0 0 200 200" style={{position: 'absolute', inset: 0}}><AtDefs /><AtPerson x={100} y={390} s={1.0} kind="worker" {...(PI_PERSON[id] ?? {})} /></svg>}
  </div>;
};
/* rangée d'étapes numérotées avec buste photo */
const PiSteps: React.FC<{y: number; rows: [number, string, string, string, string, string][]; rh?: number; out?: number}> = ({y, rows, rh = 230, out}) => {
  const t = useT();
  if (t < rows[0][0] || (out !== undefined && t > out + 0.3)) return null;
  return <>{rows.map(([at, n, l, sub, id, c], i) => {
    if (t < at) return null;
    const k = eo3((t - at) / 0.5), last = rows.filter((r) => t >= r[0]).length - 1 === i;
    return <div key={i} style={{position: 'absolute', left: 70, top: y + i * rh, width: 940, height: rh - 30, zIndex: 9, opacity: atOut(t, out), transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px) scale(${last ? 1 + 0.02 * Math.sin(Math.min(1, (t - at) / 0.4) * Math.PI) : 1})`}}>
      <div style={{...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, height: '100%', display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', overflow: 'hidden'}}>
        <div style={{width: 74, height: 74, borderRadius: 37, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: '#fff', flexShrink: 0}}>{n}</div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 3, color: c}}>{sub}</div>
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 26 ? 36 : 42, color: INK, lineHeight: 1.08}}>{l}</div>
        </div>
        <AtBust id={id} d={rh - 60} c={c} />
      </div>
    </div>;
  })}</>;
};
/* le temple des 10 piliers (socle, colonnes qui montent, fronton) */
const PI_COL: [string, string][] = [['EPI', AT_B], ['SIGNALISATION', AT_B], ['ENTRETIEN', AT_B], ['PROPRETÉ', AT_B], ['INCENDIE', AT_R], ['ÉVACUATION', AT_R], ['SECOURS', AT_R], ['FORMATION', AT_G], ['SIGNALEMENT', AT_G], ['SANTÉ MENTALE', AT_G]];
const PiPillars: React.FC<{y: number; at: number; rise?: [number, number]; roof?: number; hi?: [number, number]; out?: number}> = ({y, at, rise = [0, 0], roof, hi, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const base = y + 600, H = 400, cw = 64, gap = 22, x0 = 540 - (10 * cw + 9 * gap) / 2;
  const rf = roof !== undefined ? prog(t, roof, roof + 0.7, easeOut) : 0;
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, base, k)}>
      <AtShadow cx={540} cy={base + 60} rx={480} o={0.4} />
      <rect x={70} y={base} width={940} height={34} rx={6} fill="url(#aConcrete)" stroke="#7a7466" strokeWidth={2} />
      <rect x={40} y={base + 34} width={1000} height={30} rx={6} fill="url(#aConcrete)" stroke="#7a7466" strokeWidth={2} />
      <rect x={70} y={base + 4} width={940} height={6} fill="#fff" opacity={0.5} />
      {PI_COL.map(([l, c], i) => {
        const r = rise[1] > rise[0] ? prog(t, rise[0] + i * (rise[1] - rise[0]) / 10, rise[0] + (i + 1.6) * (rise[1] - rise[0]) / 10, easeOut) : 1;
        const lit = !hi || (i >= hi[0] && i <= hi[1]);
        const x = x0 + i * (cw + gap), hh = H * r;
        return <g key={i} opacity={lit ? 1 : 0.32}>
          <rect x={x - 6} y={base - 22} width={cw + 12} height={22} rx={3} fill="url(#aConcrete)" stroke="#7a7466" strokeWidth={1.5} />
          {hh > 4 && <g>
            <rect x={x} y={base - 22 - hh} width={cw} height={hh} fill="url(#aInoxV)" />
            {[0.18, 0.42, 0.66].map((f) => <rect key={f} x={x + cw * f} y={base - 22 - hh} width={4} height={hh} fill="#000" opacity={0.08} />)}
            <rect x={x - 8} y={base - 22 - hh - 26} width={cw + 16} height={26} rx={4} fill={c} stroke={NBK} strokeWidth={2.5} />
            <text transform={`translate(${x + cw / 2 + 8} ${base - 30}) rotate(-90)`} fontFamily={sansFont} fontWeight={900} fontSize={21} fill={NBK} opacity={prog(r, 0.6, 1)}>{l}</text>
          </g>}
          {lit && hi && <rect x={x - 10} y={base - 22 - hh - 30} width={cw + 20} height={hh + 34} rx={8} fill="none" stroke={c} strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(t * 5)} />}
        </g>;
      })}
      {rf > 0 && <g transform={`translate(0 ${(1 - rf) * -200})`} opacity={rf}>
        <rect x={60} y={base - 22 - H - 26 - 40} width={960} height={40} rx={6} fill="url(#aConcrete)" stroke="#7a7466" strokeWidth={2} />
        <path d={`M 50 ${base - H - 108} L 540 ${base - H - 250} L 1030 ${base - H - 108} Z`} fill="url(#aConcrete)" stroke="#7a7466" strokeWidth={3} />
        <path d={`M 120 ${base - H - 118} L 540 ${base - H - 236} L 960 ${base - H - 118} Z`} fill={NAVY} opacity={0.92} />
        <text x={540} y={base - H - 142} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={34} fill="#fff">SÉCURITÉ INDUSTRIELLE</text>
      </g>}
    </g>
  </AtSvg>;
};
/* écosystème interdépendant : 10 nœuds reliés, 4 / 3 / 3 */
const PI_NODE: [string, string][] = [['HardHat', AT_B], ['TriangleAlert', AT_B], ['Wrench', AT_B], ['Sparkles', AT_B], ['FireExtinguisher', AT_R], ['DoorOpen', AT_R], ['Cross', AT_R], ['GraduationCap', AT_G], ['Hand', AT_G], ['Brain', AT_G]];
const PiEco: React.FC<{y: number; at: number; g: [number, number, number]; out?: number}> = ({y, at, g, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const cx = 540, cy = y + 380, R = 330;
  const P = PI_NODE.map((_, i) => [cx + R * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 10), cy + R * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / 10)]);
  const ga = (i: number) => (i < 4 ? g[0] : i < 7 ? g[1] : g[2]) + (i < 4 ? i : i < 7 ? i - 4 : i - 7) * 0.12;
  const on = (i: number) => t >= ga(i);
  const links: [number, number][] = [];
  for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) if ((j - i) % 3 === 1 || j - i === 5) links.push([i, j]);
  return <div style={{position: 'absolute', inset: 0, zIndex: 8, opacity: atOut(t, out)}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {links.map(([i, j], n) => { const q = Math.min(prog(t, ga(i) + 0.2, ga(i) + 0.7), prog(t, ga(j) + 0.2, ga(j) + 0.7)); if (q <= 0) return null; const [x1, y1] = P[i], [x2, y2] = P[j]; return <line key={n} x1={x1} y1={y1} x2={x1 + (x2 - x1) * q} y2={y1 + (y2 - y1) * q} stroke={NAVY} strokeWidth={4} strokeOpacity={0.35} strokeDasharray="10 8" strokeDashoffset={-t * 40} />; })}
    </svg>
    <div style={{position: 'absolute', left: cx - 120, top: cy - 120, width: 240, height: 240, borderRadius: 120, background: NAVY, border: `6px solid ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${atPop(t, at)})`, boxShadow: `8px 8px 0 ${AT_Y}`}}>
      <Ico n="ShieldCheck" size={64} c={AT_Y} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff', textAlign: 'center', lineHeight: 1.05}}>10<br />PROTOCOLES</div>
    </div>
    {PI_NODE.map(([ic, c], i) => on(i) && <div key={i} style={{position: 'absolute', left: P[i][0] - 62, top: P[i][1] - 62, width: 124, height: 124, borderRadius: 62, background: '#fff', border: `6px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${atPop(t, ga(i))})`, boxShadow: `5px 5px 0 ${NBK}`}}><Ico n={ic} size={60} c={c} /></div>)}
    {([[g[0], '4 · PRÉVENTION', AT_B, 760, y - 10], [g[1], '3 · URGENCES', AT_R, 760, y + 760], [g[2], '3 · HUMAIN', AT_G, 70, y + 380]] as [number, string, string, number, number][]).map(([ta, l, c, x, yy], i) => t >= ta && <div key={i} style={{position: 'absolute', left: x, top: yy, transform: `scale(${atPop(t, ta)})`, background: c, color: '#fff', border: `4px solid ${NBK}`, borderRadius: 12, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, boxShadow: `5px 5px 0 ${NBK}`}}>{l}</div>)}
  </div>;
};
/* château de cartes : une carte « communication » cède, tout s'effondre */
const PiCards: React.FC<{y: number; at: number; pull: number; fall: number; out?: number}> = ({y, at, pull, fall, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), base = y + 640, cw = 120, ch = 170;
  const lab = ['EPI', 'MACHINES', 'ALARMES', 'FORMATION', 'SIGNAUX', 'SECOURS', 'PROCÉDURES', 'ÉVACUATION', 'SANTÉ', 'COMMUNICATION'];
  const cards: {x: number; y: number; r: number; i: number}[] = [];
  let n = 0;
  [4, 3, 2, 1].forEach((m, lv) => { for (let j = 0; j < m; j++) { const cx = 540 + (j - (m - 1) / 2) * 2 * cw * 0.62; const cy = base - lv * (ch - 6); cards.push({x: cx - cw * 0.3, y: cy, r: 16, i: n++}); cards.push({x: cx + cw * 0.3, y: cy, r: -16, i: n++}); } });
  const weak = 2;
  return <AtSvg o={atOut(t, out)}>
    <g transform={atScale(540, base, k)}>
      <AtShadow cx={540} cy={base + 10} rx={460} o={0.35} />
      <rect x={80} y={base} width={920} height={20} rx={6} fill="url(#aWood)" />
      {cards.map(({x, y: cy, r, i}) => {
        const pulled = i === weak;
        const pq = pulled ? prog(t, pull, pull + 0.6, easeIn) : 0;
        const fq = !pulled && t > fall ? Math.min(1, (t - fall - (i % 7) * 0.04) / 0.9) : 0;
        const f = Math.max(0, fq);
        const fx = x + (pulled ? -560 * pq : ((i * 37) % 11 - 5) * 26 * f), fy = cy + (pulled ? 0 : f * f * (base - cy + 40)), fr = r + (pulled ? -40 * pq : ((i * 53) % 9 - 4) * 22 * f);
        const label = lab[i % lab.length];
        const c = pulled ? AT_R : [AT_B, AT_G, AT_O][i % 3];
        return <g key={i} transform={`translate(${fx} ${fy}) rotate(${fr})`} opacity={pulled ? 1 - prog(t, pull + 0.4, pull + 0.8) : 1}>
          <rect x={-cw / 2 + 4} y={-ch + 6} width={cw} height={ch} rx={10} fill="#000" opacity={0.2} />
          <rect x={-cw / 2} y={-ch} width={cw} height={ch} rx={10} fill="url(#aPaper)" stroke={pulled ? AT_R : '#8b8577'} strokeWidth={pulled ? 4 : 2} />
          <rect x={-cw / 2 + 8} y={-ch + 8} width={cw - 16} height={ch - 16} rx={6} fill="none" stroke={c} strokeWidth={3} />
          <text x={0} y={-ch / 2 + 8} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={label.length > 9 ? 13 : 17} fill={c}>{label}</text>
        </g>;
      })}
    </g>
  </AtSvg>;
};
/* sol encombré : câbles et cartons au sol */
const PiClutter: React.FC<{y: number; at: number; out?: number}> = ({y, at, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const q = prog(t, at, at + 0.6, easeOut);
  return <AtSvg z={9} o={atOut(t, out)}>
    <g opacity={q}>
      <rect x={60} y={y} width={960} height={90} rx={10} fill="url(#aConcrete)" opacity={0.85} />
      <path d={`M 80 ${y + 50} C 260 ${y + 10}, 330 ${y + 90}, 470 ${y + 40} S 700 ${y + 10}, 760 ${y + 60} S 940 ${y + 80}, 1000 ${y + 30}`} stroke="#111" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M 80 ${y + 50} C 260 ${y + 10}, 330 ${y + 90}, 470 ${y + 40} S 700 ${y + 10}, 760 ${y + 60} S 940 ${y + 80}, 1000 ${y + 30}`} stroke="#555" strokeWidth={4} fill="none" strokeLinecap="round" transform="translate(-3 -4)" />
      <path d={`M 120 ${y + 70} C 300 ${y + 90}, 420 ${y + 20}, 600 ${y + 70}`} stroke={AT_O} strokeWidth={12} fill="none" strokeLinecap="round" />
      {[[180, 1.0], [840, 1.2]].map(([bx, s], i) => <g key={i} transform={`translate(${bx} ${y + 40}) scale(${s})`}><AtShadow cx={0} cy={4} rx={70} /><rect x={-60} y={-90} width={120} height={90} fill="url(#aWood)" stroke="#6e4522" strokeWidth={2} /><rect x={-60} y={-90} width={120} height={18} fill="#000" opacity={0.15} /><rect x={-10} y={-90} width={20} height={90} fill="#d9c08a" opacity={0.8} /></g>)}
      <g transform={`translate(540 ${y + 40})`}><AtWarn x={0} y={-40} s={0.9} /></g>
    </g>
  </AtSvg>;
};
/* panneau de signalisation (sortie de secours) qui s'allume */
const PiExitSign: React.FC<{x: number; y: number; at: number; out?: number}> = ({x, y, at, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at), g = 0.6 + 0.4 * Math.sin(t * 6);
  return <div style={{position: 'absolute', left: x - 150, top: y - 80, width: 300, height: 160, zIndex: 11, transform: `scale(${k})`, opacity: atOut(t, out)}}>
    <div style={{width: '100%', height: '100%', borderRadius: 14, background: '#0A8F45', border: `5px solid ${NBK}`, boxShadow: `0 0 ${30 * g}px ${12 * g}px rgba(20,200,90,0.6), 6px 6px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <Ico n="PersonStanding" size={74} c="#fff" /><Ico n="ArrowRight" size={60} c="#fff" /><Ico n="DoorOpen" size={64} c="#fff" />
    </div>
  </div>;
};
/* le gouffre : risques silencieux vs risques signalés */
const PiSplit: React.FC<{y: number; at: number; right: number; win: number; out?: number}> = ({y, at, right, win, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const kl = eo3((t - at) / 0.5), kr = t >= right ? eo3((t - right) / 0.5) : 0, w = prog(t, win, win + 0.8, easeInOut);
  return <>
    <div style={{position: 'absolute', left: 40 - (1 - kl) * 600, top: y, width: 490, height: 560, zIndex: 6, opacity: atOut(t, out) * (1 - 0.45 * w), borderRadius: 26, border: `5px solid ${NBK}`, background: 'linear-gradient(160deg, #3a3f4b, #161a22)', boxShadow: `8px 8px 0 ${NBK}`}}>
      <div style={{position: 'absolute', top: 16, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#ff8a8a'}}>RISQUES SILENCIEUX</div>
      <div style={{position: 'absolute', top: 54, left: 0, right: 0, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 24, color: '#cfd5df'}}>cachés par peur des représailles</div>
      <div style={{position: 'absolute', right: 20, top: 110, width: 70, height: 70, borderRadius: 35, background: AT_R, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Lock" size={38} c="#fff" /></div>
    </div>
    {kr > 0 && <div style={{position: 'absolute', left: 550 + (1 - kr) * 600, top: y, width: 490, height: 560, zIndex: 6, opacity: atOut(t, out), borderRadius: 26, border: `5px solid ${NBK}`, background: 'linear-gradient(160deg, #e9fff2, #9fe3bd)', boxShadow: `8px 8px 0 ${NBK}${w ? `, 0 0 ${40 * w}px ${14 * w}px rgba(20,163,90,0.55)` : ''}`, transform: `scale(${1 + 0.04 * w})`}}>
      <div style={{position: 'absolute', top: 16, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: AT_G}}>RISQUES SIGNALÉS</div>
      <div style={{position: 'absolute', top: 54, left: 0, right: 0, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 24, color: INK}}>dans un système de confiance</div>
      <div style={{position: 'absolute', left: 20, top: 110, width: 70, height: 70, borderRadius: 35, background: AT_G, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="MessageCircle" size={38} c="#fff" /></div>
    </div>}
    <AtActor id="A13" x={285} y={y + 540} w={360} h={420} at={at + 0.2} out={out} c="#6b7280" mood="gray" moodAt={at} z={7} />
    {t >= right && <AtActor id="A12" x={795} y={y + 540} w={360} h={420} at={right + 0.2} out={out} c={AT_G} mood="glow" moodAt={win} z={7} />}
  </>;
};
/* ═════════════ L'édifice QHSE — illustrations semi-réalistes (Ed*) ═════════════ */
const EdTag: React.FC<{x: number; y: number; l: string; c: string; k: number; fs?: number; dark?: boolean}> = ({x, y, l, c, k, fs = 22, dark}) => {
  if (k <= 0) return null;
  const w = l.length * fs * 0.66 + 34;
  return <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, k)})`} opacity={Math.min(1, k * 2)}>
    <rect x={-w / 2 + 5} y={-fs * 0.95 + 5} width={w} height={fs * 1.9} rx={fs * 0.95} fill={NBK} />
    <rect x={-w / 2} y={-fs * 0.95} width={w} height={fs * 1.9} rx={fs * 0.95} fill={c} stroke={NBK} strokeWidth={3.5} />
    <text x={0} y={fs * 0.36} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={fs} fill={dark ? INK : '#fff'} letterSpacing={1}>{l}</text>
  </g>;
};
const ED_FOUND = ['RÉGLEMENTATION', 'CLIENTS', 'SALARIÉS', 'COLLECTIVITÉ', 'AMBITIONS'];
/* le bâtiment : fondations (5 socles), murs porteurs montés rang par rang, fenêtres, clé de voûte « 3 », toit, arbres */
const EdBuilding: React.FC<{y: number; at: number; s?: number; found?: number; walls?: [number, number]; win?: number; roof?: number; k3?: number; eco?: number; flab?: number; roofLab?: number; wallLab?: number; ecoLab?: number; crack?: number; out?: number}> = ({y, at, s = 1, found, walls, win, roof, k3, eco, flab, roofLab, wallLab, ecoLab, crack, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const on = (v?: number) => v !== undefined && t >= v;
  const fx0 = 130, fw = 156, fg = 10;
  const rows = 10, rh = 33;
  const rowK = (i: number) => (walls ? prog(t, walls[0] + i * (walls[1] - walls[0]) / rows, walls[0] + (i + 1.2) * (walls[1] - walls[0]) / rows, easeOut) : 0);
  const rf = on(roof) ? eo3((t - (roof as number)) / 0.55) : 0;
  const kk = on(k3) ? eo3((t - (k3 as number)) / 0.45) : 0;
  const glow3 = on(k3) ? 0.5 + 0.5 * Math.sin((t - (k3 as number)) * 6) : 0;
  const ek = on(eco) ? prog(t, eco as number, (eco as number) + 0.9, easeOut) : 0;
  const shake = on(crack) ? Math.sin((t - (crack as number)) * 60) * 6 * (1 - prog(t, crack as number, (crack as number) + 0.8)) : 0;
  const tg = (v?: number) => (on(v) ? Math.min(1.06, sp(t, v as number, 9, 12)) : 0);
  return <AtSvg o={atOut(t, out)}>
    <g transform={`translate(540 ${y}) scale(${s * k}) translate(-540 0) translate(${shake} 0)`}>
      <AtShadow cx={540} cy={650} rx={520} o={0.35} />
      {/* arbres et pelouse : l'écosystème */}
      {ek > 0 && <g opacity={ek}>
        <rect x={20} y={628} width={1040} height={18} rx={9} fill="#4caf50" stroke={NBK} strokeWidth={3} />
        {[[70, 1], [1010, 1], [150, 0.7], [930, 0.7]].map(([tx, ts], i) => <g key={i} transform={`translate(${tx} 632) scale(${ts * ek})`}>
          <rect x={-9} y={-90} width={18} height={92} fill="url(#aWood)" stroke={NBK} strokeWidth={3} />
          <circle cx={0} cy={-130} r={62} fill="url(#aGreenP)" stroke={NBK} strokeWidth={3.5} />
          <circle cx={-30} cy={-100} r={38} fill="url(#aGreenP)" stroke={NBK} strokeWidth={3} />
          <circle cx={32} cy={-104} r={36} fill="url(#aGreenP)" stroke={NBK} strokeWidth={3} />
          <ellipse cx={-18} cy={-152} rx={20} ry={11} fill="#fff" opacity={0.35} />
        </g>)}
      </g>}
      {/* fondations : 5 socles en béton */}
      {found !== undefined && ED_FOUND.map((l, i) => {
        const q = prog(t, found + i * 0.22, found + i * 0.22 + 0.45, easeOut);
        if (q <= 0) return null;
        const x = fx0 + i * (fw + fg);
        return <g key={i} transform={`translate(0 ${(1 - q) * 60})`} opacity={q}>
          <rect x={x + 6} y={566} width={fw} height={70} rx={6} fill={NBK} />
          <rect x={x} y={560} width={fw} height={70} rx={6} fill="url(#aConcrete)" stroke={NBK} strokeWidth={3.5} />
          <rect x={x + 6} y={565} width={fw - 12} height={6} rx={3} fill="#fff" opacity={0.55} />
          {[0, 1, 2].map((j) => <circle key={j} cx={x + 30 + j * 48} cy={612} r={3} fill="#8b8576" />)}
          {flab !== undefined && t >= flab + i * 0.15 && <text x={x + fw / 2} y={601} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={l.length > 12 ? 19 : 23} fill={INK}>{l}</text>}
        </g>;
      })}
      {/* murs porteurs en briques, montés de bas en haut */}
      {walls && Array.from({length: rows}).map((_, i) => {
        const q = rowK(i);
        if (q <= 0) return null;
        const yy = 560 - (i + 1) * rh;
        return <g key={i} transform={`translate(0 ${(1 - q) * -50})`} opacity={q}>
          <rect x={190} y={yy} width={700} height={rh} fill="url(#aBrick)" stroke={NBK} strokeWidth={2} />
          {Array.from({length: 12}).map((__, j) => <line key={j} x1={190 + (i % 2 ? 30 : 60) + j * 60} y1={yy} x2={190 + (i % 2 ? 30 : 60) + j * 60} y2={yy + rh} stroke="#e9dccb" strokeWidth={2.5} />)}
          <line x1={190} y1={yy + 2} x2={890} y2={yy + 2} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
        </g>;
      })}
      {walls && rowK(rows - 1) > 0 && <rect x={190} y={230} width={700} height={330} fill="none" stroke={NBK} strokeWidth={5} opacity={rowK(rows - 1)} />}
      {/* fenêtres et porte */}
      {on(win) && <g opacity={prog(t, win as number, (win as number) + 0.4)}>
        {[260, 680].map((wx) => [270, 400].map((wy) => <g key={`${wx}${wy}`}><rect x={wx} y={wy} width={140} height={90} rx={6} fill="url(#aGlass)" stroke={NBK} strokeWidth={4} /><line x1={wx + 70} y1={wy} x2={wx + 70} y2={wy + 90} stroke={NBK} strokeWidth={3} /><path d={`M ${wx + 12} ${wy + 70} L ${wx + 50} ${wy + 12}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={6} /></g>))}
        <path d="M 485 560 L 485 450 Q 540 400 595 450 L 595 560 Z" fill="url(#aWood)" stroke={NBK} strokeWidth={4} />
        <circle cx={578} cy={510} r={6} fill="url(#aBrass)" stroke={NBK} strokeWidth={2} />
      </g>}
      {/* clé de voûte « 3 » */}
      {kk > 0 && <g transform={`translate(540 ${lerp(-120, 236, kk)})`}>
        <circle r={70} fill={AT_Y} opacity={0.35 * glow3} />
        <path d="M -44 -38 L 44 -38 L 30 38 L -30 38 Z" fill="url(#aConcrete)" stroke={NBK} strokeWidth={4.5} />
        <text x={0} y={22} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={60} fill={AT_R}>3</text>
      </g>}
      {/* toit */}
      {rf > 0 && <g transform={`translate(0 ${(1 - rf) * -260})`} opacity={Math.min(1, rf * 1.5)}>
        <path d="M 156 238 L 924 238 L 540 50 Z" fill={NBK} transform="translate(7 7)" />
        <path d="M 150 232 L 930 232 L 540 44 Z" fill="url(#aRoof)" stroke={NBK} strokeWidth={5} />
        <path d="M 214 222 L 540 64 L 866 222" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} />
        <rect x={140} y={226} width={800} height={16} rx={6} fill="url(#aConcrete)" stroke={NBK} strokeWidth={3} />
      </g>}
      <EdTag x={540} y={170} l="SATISFACTION CLIENT" c={AT_B} k={tg(roofLab)} fs={26} />
      <EdTag x={540} y={360} l="SANTÉ ET SÉCURITÉ" c={AT_R} k={tg(wallLab)} fs={26} />
      <EdTag x={540} y={700} l="ENVIRONNEMENT" c={AT_G} k={tg(ecoLab)} fs={26} />
    </g>
  </AtSvg>;
};
/* plan de construction : les 6 phases */
const EdPlan: React.FC<{y: number; rows: [number, string, string, string, string][]; rh?: number; out?: number}> = ({y, rows, rh = 140, out}) => {
  const t = useT();
  if (t < rows[0][0] || (out !== undefined && t > out + 0.3)) return null;
  const cur = rows.filter((r) => t >= r[0]).length - 1;
  return <>{rows.map(([at, n, l, ic, c], i) => {
    if (t < at) return null;
    const k = eo3((t - at) / 0.45);
    return <div key={i} style={{position: 'absolute', left: 80, top: y + i * rh, width: 920, height: rh - 22, zIndex: 9, opacity: atOut(t, out), transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px) scale(${i === cur ? 1 + 0.025 * Math.sin(Math.min(1, (t - at) / 0.4) * Math.PI) : 1})`}}>
      <div style={{...nb(i === cur ? c : '#fff', 6), borderColor: NBK, boxShadow: `7px 7px 0 ${i === cur ? NBK : c}`, height: '100%', display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px'}}>
        <div style={{width: 70, height: 70, borderRadius: 14, background: i === cur ? '#fff' : c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: i === cur ? c : '#fff', flexShrink: 0}}>{n}</div>
        <div style={{flex: 1, fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: i === cur ? '#fff' : INK, lineHeight: 1.05}}>{l}</div>
        <Ico n={ic} size={56} c={i === cur ? '#fff' : c} />
      </div>
    </div>;
  })}</>;
};
/* silos : pièces sans porte, puis les cloisons tombent et le flux circule */
const ED_ROOMS: [string, string][] = [['ACHATS', AT_O], ['PRODUCTION', AT_B], ['QUALITÉ', AT_V], ['SÉCURITÉ', AT_R], ['ENVIRONNEMENT', AT_G], ['CLIENTS', AT_T]];
const EdSilos: React.FC<{y: number; at: number; brk: number; flow: number; out?: number}> = ({y, at, brk, flow, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const x0 = 120, W = 840, H = 560, cw = W / 3, ch = H / 2;
  const fall = prog(t, brk, brk + 0.8, easeIn);
  const walls: [number, number, number, number][] = [[x0 + cw, y, x0 + cw, y + H], [x0 + 2 * cw, y, x0 + 2 * cw, y + H], [x0, y + ch, x0 + W, y + ch]];
  const ctr = (i: number) => [x0 + (i % 3) * cw + cw / 2, y + Math.floor(i / 3) * ch + ch / 2];
  const order = [0, 1, 2, 5, 4, 3];
  const pts = order.map(ctr);
  const d = pts.map(([px, py], i) => `${i ? 'L' : 'M'} ${px} ${py}`).join(' ');
  const len = 2 * cw + ch + 2 * cw;
  const fk = prog(t, flow, flow + 1.6, easeInOut);
  return <>
    <div style={{position: 'absolute', left: x0, top: y, width: W, height: H, zIndex: 7, transform: `scale(${k})`, transformOrigin: '540px 50%', opacity: atOut(t, out)}}>
      {ED_ROOMS.map(([l, c], i) => <div key={l} style={{position: 'absolute', left: (i % 3) * cw + 10, top: Math.floor(i / 3) * ch + 10, width: cw - 20, height: ch - 20, borderRadius: 14, background: `linear-gradient(160deg, #fff 0%, ${c}33 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: prog(t, at + 0.2 + i * 0.12, at + 0.5 + i * 0.12)}}>
        <div style={{width: 84, height: 84, borderRadius: 42, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `4px 4px 0 ${NBK}`}}><Ico n={['ShoppingCart', 'Factory', 'BadgeCheck', 'HardHat', 'Leaf', 'Users'][i]} size={46} c="#fff" /></div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: l.length > 11 ? 17 : 20, letterSpacing: 2, color: INK}}>{l}</div>
        {t < brk && <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 17, color: '#8b8576'}}>sans porte</div>}
      </div>)}
      <div style={{position: 'absolute', inset: 0, border: `12px solid ${NBK}`, borderRadius: 18, boxShadow: `10px 10px 0 rgba(0,0,0,0.25)`}} />
    </div>
    <AtSvg o={atOut(t, out)} z={8}>
      <g transform={atScale(540, y + H / 2, k)}>
        {walls.map(([a1, b1, a2, b2], i) => <g key={i} transform={`translate(${(i - 1) * 40 * fall} ${fall * 260}) rotate(${(i % 2 ? 1 : -1) * 25 * fall} ${(a1 + a2) / 2} ${(b1 + b2) / 2})`} opacity={1 - fall}>
          <line x1={a1} y1={b1} x2={a2} y2={b2} stroke={NBK} strokeWidth={14} />
          <line x1={a1} y1={b1} x2={a2} y2={b2} stroke="url(#aBrick)" strokeWidth={8} />
        </g>)}
        {fk > 0 && <>
          <path d={d} fill="none" stroke={AT_G} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - fk)} opacity={0.85} />
          {[0, 1, 2, 3].map((j) => { const u = ((t - flow) * 0.35 + j / 4) % 1; const seg = u * 5, si = Math.min(4, Math.floor(seg)), f = seg - si; const [ax, ay] = pts[si], [bx, by] = pts[si + 1]; return fk >= 1 ? <circle key={j} cx={lerp(ax, bx, f)} cy={lerp(ay, by, f)} r={13} fill="#fff" stroke={AT_G} strokeWidth={5} /> : null; })}
        </>}
      </g>
    </AtSvg>
  </>;
};
/* deux moteurs : la prévention (radar) et l'amélioration continue (engrenage) */
const EdEngines: React.FC<{y: number; at: number; l: number; r: number; bal: number; out?: number}> = ({y, at, l, r, bal, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const lk = t >= l ? Math.min(1.05, sp(t, l, 9, 12)) : 0, rk = t >= r ? Math.min(1.05, sp(t, r, 9, 12)) : 0;
  const sweep = (t - l) * 140, gear = (t - r) * 70;
  const tilt = t < bal ? lerp(0, -8, prog(t, l, l + 1)) + lerp(0, 8, prog(t, r, r + 1)) : 0;
  const teeth = Array.from({length: 12}).map((_, i) => { const a = i * 30 * Math.PI / 180; return `M ${Math.cos(a - 0.12) * 120} ${Math.sin(a - 0.12) * 120} L ${Math.cos(a - 0.09) * 150} ${Math.sin(a - 0.09) * 150} L ${Math.cos(a + 0.09) * 150} ${Math.sin(a + 0.09) * 150} L ${Math.cos(a + 0.12) * 120} ${Math.sin(a + 0.12) * 120}`; }).join(' ');
  return <>
    <AtSvg o={atOut(t, out)}>
      <g transform={atScale(540, y + 300, k)}>
        {lk > 0 && <g transform={`translate(285 ${y + 200}) scale(${lk})`}>
          <circle r={168} fill={NBK} transform="translate(8 8)" />
          <circle r={168} fill="#0b2a3a" stroke={NBK} strokeWidth={6} />
          {[50, 100, 150].map((rr) => <circle key={rr} r={rr} fill="none" stroke="#3ce0a0" strokeOpacity={0.45} strokeWidth={3} />)}
          <line x1={-168} y1={0} x2={168} y2={0} stroke="#3ce0a0" strokeOpacity={0.3} strokeWidth={2} /><line x1={0} y1={-168} x2={0} y2={168} stroke="#3ce0a0" strokeOpacity={0.3} strokeWidth={2} />
          <g transform={`rotate(${sweep})`}><path d="M 0 0 L 160 0 A 160 160 0 0 0 113 -113 Z" fill="#3ce0a0" opacity={0.45} /><line x1={0} y1={0} x2={160} y2={0} stroke="#b9ffe0" strokeWidth={4} /></g>
          {[[70, -60], [-90, 40], [40, 100]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={9} fill={AT_O} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i))} />)}
          <circle r={10} fill="#b9ffe0" />
        </g>}
        {rk > 0 && <g transform={`translate(795 ${y + 200}) scale(${rk})`}>
          <g transform={`rotate(${gear}) translate(8 8)`}><path d={teeth} fill={NBK} /><circle r={124} fill={NBK} /></g>
          <g transform={`rotate(${gear})`}><path d={teeth} fill="url(#aInox)" stroke={NBK} strokeWidth={5} /><circle r={124} fill="url(#aInox)" stroke={NBK} strokeWidth={6} /><circle r={46} fill="#fff" stroke={NBK} strokeWidth={6} /></g>
          <path d="M -40 30 L 0 -30 L 40 30" fill="none" stroke={AT_G} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${-6 * Math.sin(t * 4)})`} />
        </g>}
        {/* balance : l'équilibre parfait */}
        <g transform={`translate(540 ${y + 520})`} opacity={prog(t, l, l + 0.4)}>
          <path d="M -40 70 L 0 0 L 40 70 Z" fill="url(#aInox)" stroke={NBK} strokeWidth={4} />
          <g transform={`rotate(${tilt})`}>
            <rect x={-330} y={-12} width={660} height={24} rx={12} fill={t >= bal ? AT_G : '#7C8796'} stroke={NBK} strokeWidth={4} />
          </g>
        </g>
      </g>
    </AtSvg>
    {lk > 0 && <div style={{position: 'absolute', left: 285 - 200, top: y + 395, width: 400, textAlign: 'center', zIndex: 9}}><span style={{...nb(AT_B, 5), padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff', display: 'inline-block'}}>La prévention</span><div style={{marginTop: 8, fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 2, color: AT_B}}>LE RADAR · ANTICIPER</div></div>}
    {rk > 0 && <div style={{position: 'absolute', left: 795 - 220, top: y + 395, width: 440, textAlign: 'center', zIndex: 9}}><span style={{...nb(AT_G, 5), padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff', display: 'inline-block'}}>L'amélioration continue</span><div style={{marginTop: 8, fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 2, color: AT_G}}>RENFORCER · TIRER LES LEÇONS</div></div>}
  </>;
};
/* gommer sur le plan (gratuit) contre détruire un mur mal monté */
const EdEraser: React.FC<{y: number; at: number; wall: number; out?: number}> = ({y, at, wall, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k1 = Math.min(1.04, sp(t, at, 9, 12)), k2 = t >= wall - 0.6 ? Math.min(1.04, sp(t, wall - 0.6, 9, 12)) : 0;
  const rub = prog(t, at + 0.4, at + 1.6);
  const ex = 230 + Math.sin(rub * Math.PI * 6) * 40, ey = y + 230 + Math.cos(rub * Math.PI * 6) * 14;
  const fall = prog(t, wall, wall + 0.9, easeIn);
  const tagA = t >= at + 1.7 ? Math.min(1.06, sp(t, at + 1.7, 9, 12)) : 0, tagB = t >= wall + 0.5 ? Math.min(1.06, sp(t, wall + 0.5, 9, 12)) : 0;
  return <>
    <div style={{position: 'absolute', left: 60, top: y, width: 450, height: 470, zIndex: 7, opacity: atOut(t, out), transform: `scale(${k1})`}}>
      <div style={{...nb('#1d4f91', 7), borderColor: NBK, height: '100%', backgroundImage: 'linear-gradient(rgba(255,255,255,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.14) 2px, transparent 2px)', backgroundSize: '30px 30px'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -64, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK}}>Gommer sur le plan</div>
    </div>
    <div style={{position: 'absolute', left: 570, top: y, width: 450, height: 470, zIndex: 7, opacity: atOut(t, out) * Math.min(1, k2 * 2), transform: `scale(${k2})`}}>
      <div style={{...nb('#EDE7DA', 7), borderColor: NBK, height: '100%'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -64, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK}}>Détruire un mur</div>
    </div>
    <AtSvg o={atOut(t, out)} z={8}>
      <g transform={atScale(285, y + 235, k1)}>
        <path d={`M 120 ${y + 360} L 120 ${y + 120} L 300 ${y + 120} L 300 ${y + 240} L 450 ${y + 240} L 450 ${y + 360} Z`} fill="none" stroke="#fff" strokeWidth={5} />
        <line x1={120} y1={y + 300} x2={300} y2={y + 300} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />
        <g opacity={1 - rub}><line x1={190} y1={y + 180} x2={270} y2={y + 260} stroke={AT_R} strokeWidth={12} strokeLinecap="round" /><line x1={270} y1={y + 180} x2={190} y2={y + 260} stroke={AT_R} strokeWidth={12} strokeLinecap="round" /></g>
        {rub < 1 && t > at + 0.3 && <g transform={`translate(${ex} ${ey}) rotate(-30)`}><rect x={-44} y={-22} width={88} height={44} rx={8} fill="#f4a3b4" stroke={NBK} strokeWidth={4} /><rect x={-44} y={-22} width={34} height={44} rx={8} fill="#5b8fd9" stroke={NBK} strokeWidth={4} /></g>}
      </g>
      {k2 > 0 && <g transform={atScale(795, y + 235, k2)}>
        {Array.from({length: 7}).map((_, i) => Array.from({length: 4}).map((__, j) => {
          const bx = 640 + j * 82 + (i % 2 ? 41 : 0) - (i % 2 && j === 3 ? 0 : 0), by = y + 380 - i * 40;
          if (bx + 78 > 960) return null;
          const fx = fall * ((j - 1.5) * 50 + (i * 13) % 30), fy = fall * fall * (260 + i * 30), rot = fall * ((i + j) % 2 ? 40 : -35);
          return <g key={`${i}${j}`} transform={`translate(${fx} ${fy}) rotate(${rot} ${bx + 39} ${by + 18})`} opacity={1 - prog(t, wall + 0.7, wall + 1.2)}><rect x={bx} y={by} width={78} height={36} rx={3} fill="url(#aBrick)" stroke={NBK} strokeWidth={3} /></g>;
        }))}
        {fall > 0 && <ellipse cx={795} cy={y + 420} rx={160 * fall} ry={30 * fall} fill="#b9ad97" opacity={0.6 * (1 - prog(t, wall + 0.9, wall + 1.6))} />}
      </g>}
      <EdTag x={285} y={y + 60} l="GRATUIT" c={AT_G} k={tagA} fs={30} />
      <EdTag x={795} y={y + 60} l="TOUT À REFAIRE" c={AT_R} k={tagB} fs={28} />
    </AtSvg>
  </>;
};
/* citation de la diapo, mots surlignés */
const EdQuote: React.FC<{y: number; at: number; hl: number; out?: number}> = ({y, at, hl, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const H = (w: string, d: number) => { const q = prog(t, hl + d, hl + d + 0.4, easeOut); return <span style={{background: `linear-gradient(90deg, ${AT_Y} ${q * 100}%, transparent ${q * 100}%)`, padding: '0 6px', borderRadius: 6}}>{w}</span>; };
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${NAVY}`, padding: '22px 30px 22px 90px', position: 'relative'}}>
      <div style={{position: 'absolute', left: 18, top: -10, fontFamily: 'Georgia, serif', fontWeight: 900, fontSize: 130, color: AT_G, lineHeight: 1}}>“</div>
      <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 40, color: INK, lineHeight: 1.3}}>La {H('qualité', 0)}, la {H('santé-sécurité', 0.25)}, l'{H('environnement', 0.5)} sont des actes de {H('management', 0.9)}.</div>
    </div>
  </div>;
};
/* chaque métier autour de l'architecte : bustes photo reliés au centre */
const ED_TRADES: [string, string, string][] = [['A02', 'OPÉRATEURS', AT_B], ['A03', 'LABORATOIRE', AT_V], ['A04', 'MAINTENANCE', AT_O], ['A06', 'LOGISTIQUE', AT_G], ['A08', 'INCENDIE', AT_R], ['A10', 'SECOURS', AT_T]];
const EdTrades: React.FC<{y: number; at: number; step?: number; out?: number}> = ({y, at, step = 0.3, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const cy = y + 300, R = 300;
  const pos = ED_TRADES.map((_, i) => { const a = (-90 + i * 60) * Math.PI / 180; return [540 + Math.cos(a) * R * 1.25, cy + Math.sin(a) * R * 0.95]; });
  const ck = Math.min(1.05, sp(t, at, 9, 12));
  return <>
    <AtSvg o={atOut(t, out)} z={7}>
      {pos.map(([px, py], i) => { const q = prog(t, at + 0.2 + i * step, at + 0.6 + i * step, easeOut); return <line key={i} x1={540} y1={cy} x2={lerp(540, px, q)} y2={lerp(cy, py, q)} stroke={ED_TRADES[i][2]} strokeWidth={8} strokeDasharray="16 10" strokeDashoffset={-t * 40} />; })}
    </AtSvg>
    <div style={{position: 'absolute', left: 540 - 110, top: cy - 110, width: 220, height: 220, borderRadius: 110, background: NAVY, border: `6px solid ${NBK}`, boxShadow: `8px 8px 0 ${AT_Y}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 9, opacity: atOut(t, out), transform: `scale(${ck})`}}>
      <Ico n="Building2" size={70} c={AT_Y} />
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff'}}>QHSE</div>
    </div>
    {ED_TRADES.map(([id, l, c], i) => { const at2 = at + 0.2 + i * step; if (t < at2) return null; const q = Math.min(1.06, sp(t, at2, 9, 12)); const [px, py] = pos[i]; return <div key={id} style={{position: 'absolute', left: px - 80, top: py - 80, width: 160, zIndex: 10, opacity: atOut(t, out), transform: `scale(${q})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
      <AtBust id={id} d={140} c={c} />
      <div style={{background: c, border: `3px solid ${NBK}`, borderRadius: 8, padding: '2px 10px', fontFamily: MONO, fontWeight: 800, fontSize: 15, color: '#fff', letterSpacing: 1, whiteSpace: 'nowrap'}}>{l}</div>
    </div>; })}
  </>;
};
/* ═════════════ Mesurer l'efficacité du SMQ — illustrations (Sm*) ═════════════ */
/* certificat encadré accroché au mur du hall */
const SmCert: React.FC<{y: number; at: number; out?: number}> = ({y, at, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = atPop(t, at);
  const sw = Math.sin((t - at) * 2.2) * 2 * (1 - prog(t, at, at + 3));
  return <AtSvg o={atOut(t, out)}>
    <g transform={`${atScale(540, y + 40, k)} rotate(${sw} 540 ${y})`}>
      <line x1={540} y1={y} x2={380} y2={y + 90} stroke={NBK} strokeWidth={3} /><line x1={540} y1={y} x2={700} y2={y + 90} stroke={NBK} strokeWidth={3} />
      <circle cx={540} cy={y} r={9} fill="url(#aBrass)" stroke={NBK} strokeWidth={3} />
      <rect x={318} y={y + 98} width={460} height={330} rx={8} fill={NBK} />
      <rect x={310} y={y + 90} width={460} height={330} rx={8} fill="url(#aWood)" stroke={NBK} strokeWidth={4} />
      <rect x={336} y={y + 116} width={408} height={278} fill="url(#aPaper)" stroke="#b9ad97" strokeWidth={3} />
      <rect x={350} y={y + 130} width={380} height={250} fill="none" stroke="#d9c88f" strokeWidth={3} strokeDasharray="8 5" />
      <text x={540} y={y + 186} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={40} fill={NAVY} letterSpacing={4}>CERTIFICAT</text>
      <text x={540} y={y + 230} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={34} fill={INK}>ISO 9001</text>
      {[262, 286, 310].map((ly, i) => <line key={i} x1={400} y1={y + ly} x2={680 - i * 40} y2={y + ly} stroke="#c9c3b3" strokeWidth={5} strokeLinecap="round" />)}
      <g transform={`translate(690 ${y + 340})`}>
        <path d="M -22 10 L -34 60 L -14 48 L -4 66 L 4 18 Z" fill={AT_R} stroke={NBK} strokeWidth={3} />
        <path d="M 22 10 L 34 60 L 14 48 L 4 66 L -4 18 Z" fill={AT_R} stroke={NBK} strokeWidth={3} />
        <circle r={36} fill="url(#aBrass)" stroke={NBK} strokeWidth={4} />
        <circle r={24} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} />
      </g>
      <path d={`M 330 ${y + 112} L 420 ${y + 112} L 330 ${y + 200} Z`} fill="#fff" opacity={0.35} />
    </g>
  </AtSvg>;
};
/* ═════════════ Ingrédients « valeur ajoutée » : coût de l'erreur, écart d'audit, PDCA, question d'auditeur, preuve, quiz, criticité, fiche réflexe ═════════════ */
/* 2 — tampon « écart d'audit » */
const AtAudit: React.FC<{x: number; y: number; at: number; cls: string; clause: string; c?: string; rot?: number; out?: number}> = ({x, y, at, cls, clause, c = AT_R, rot = -9, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const q = prog(t, at, at + 0.22, easeIn), s = lerp(2.2, 1, q);
  return <div style={{position: 'absolute', left: x - 330, top: y - 85, width: 660, zIndex: 30, opacity: Math.min(q * 1.4, 1) * atOut(t, out), transform: `rotate(${rot}deg) scale(${s})`}}>
    <div style={{border: `9px double ${c}`, borderRadius: 16, padding: '10px 18px', background: 'rgba(255,255,255,0.88)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 4, color: c}}>ÉCART D'AUDIT</div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: c, lineHeight: 1.05}}>{cls}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: c}}>{clause}</div>
    </div>
  </div>;
};
/* 3 — fil rouge PDCA (haut gauche) + 10 contexte local + 9 badge de mise à jour */
const AT_PDCA: [number, number][] = [[2.0, 0], [23.1, 0], [64.04, 1], [67.96, 2], [93.5, 0], [132.88, 1], [158.3, 0], [205.81, 1], [222.0, 2], [279.6, 2], [299.6, 3]];
const AT_PDCA_L = [['P', 'PLANIFIER', AT_B], ['D', 'FAIRE', AT_G], ['C', 'VÉRIFIER', AT_O], ['A', 'AGIR', AT_R]] as const;
const AtPdca: React.FC = () => {
  const t = useT();
  if (t < 2.0 || t > OUTRO_AT) return null;
  let cur = 0, since = 2.0;
  AT_PDCA.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  const o = prog(t, 2.0, 2.5);
  return <div style={{position: 'absolute', left: 54, top: 40, zIndex: 98, opacity: o, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.3)', transformOrigin: '0 0', background: 'rgba(255,255,255,0.85)', border: `3px solid ${NBK}`, borderRadius: 14, padding: '4px 12px 4px 6px', boxShadow: `4px 4px 0 ${col}`}}>
    <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
      {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const p = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); const m = p(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontFamily={sansFont} fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
      <circle r={9} fill="#fff" stroke={NBK} strokeWidth={2.5} />
    </svg>
    <div>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 13, letterSpacing: 2, color: '#5d6675'}}>PDCA · ÉTAPE</div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: col, lineHeight: 1}}>{lab}</div>
      <div style={{marginTop: 5, display: 'flex', alignItems: 'center', gap: 6, fontFamily: MONO, fontWeight: 700, fontSize: 12, color: INK}}>
        <span style={{display: 'inline-flex', width: 24, height: 15, border: `1.5px solid ${NBK}`}}><span style={{flex: 1, background: '#0055A4'}} /><span style={{flex: 1, background: '#fff'}} /><span style={{flex: 1, background: '#EF4135'}} /></span>DROIT FRANÇAIS
      </div>
    </div>
  </div>;
};
/* 4 — la question d'auditeur */
const AtAsk: React.FC<{y: number; at: number; out: number; q: string; clause: string}> = ({y, at, out, q, clause}) => {
  const t = useT();
  if (t < at || t > out + 0.3) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const n = Math.floor(q.length * prog(t, at + 0.3, at + 1.8));
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 12, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '10% 100%'}}>
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>
      <div style={{width: 92, height: 92, borderRadius: 46, background: NAVY, border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n="ClipboardCheck" size={48} c={AT_Y} /></div>
      <div style={{...nb('#FFF6D6', 6), borderColor: NBK, boxShadow: `7px 7px 0 ${NAVY}`, padding: '12px 20px', borderBottomLeftRadius: 0, flex: 1}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 16, letterSpacing: 2, color: AT_B}}>CE QUE L'AUDITEUR VA VOUS DEMANDER</div>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 29, color: INK, lineHeight: 1.2, minHeight: 70}}>« {q.slice(0, n)}{n < q.length ? '' : ' »'}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 14, color: '#5d6675', marginTop: 4}}>{clause}</div>
      </div>
    </div>
  </div>;
};
/* 6 — mini-quiz avec compte à rebours */
const AtQuiz: React.FC<{at: number; go: number; ans: number; out: number; q: string; opts: [string, string][]; ok: string; refl: string}> = ({at, go, ans, out, q, opts, ok: good, refl}) => {
  const t = useT();
  if (t < at || t > out + 0.3) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12)), rev = t >= ans;
  const left = Math.max(0, Math.ceil(3 - (t - go)));
  return <div style={{position: 'absolute', left: 90, top: 470, width: 900, zIndex: 10, opacity: atOut(t, out), transform: `scale(${k})`}}>
    <div style={{...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${AT_V}`, overflow: 'hidden'}}>
      <div style={{background: AT_V, color: '#fff', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3}}><span>MINI-QUIZ</span><span style={{fontSize: 16}}>RÉPONDEZ EN COMMENTAIRE</span></div>
      <div style={{padding: '18px 24px 8px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: INK, lineHeight: 1.18}}>{q}</div>
      {opts.map(([l, v], i) => { const ok = rev && l === good, bad = rev && l !== good; const kk = prog(t, at + 0.4 + i * 0.2, at + 0.7 + i * 0.2, easeOut); return <div key={l} style={{margin: '10px 24px', ...nb(ok ? AT_G : '#F5F3EC', 5), borderColor: NBK, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 16px', opacity: kk * (bad ? 0.45 : 1), transform: `translateX(${(1 - kk) * -60}px) scale(${ok ? 1 + 0.04 * Math.sin(Math.min(1, (t - ans) / 0.3) * Math.PI) : 1})`}}>
        <div style={{width: 50, height: 50, borderRadius: 25, background: ok ? '#fff' : NAVY, color: ok ? AT_G : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 28}}>{l}</div>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: ok ? '#fff' : INK}}>{v}</div>
        {ok && <div style={{marginLeft: 'auto'}}><Ico n="CircleCheck" size={40} c="#fff" /></div>}
      </div>; })}
      <div style={{height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        {!rev && t >= go && <><div style={{width: 64, height: 64, borderRadius: 32, border: `6px solid ${AT_V}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: AT_V, transform: `scale(${1 + 0.15 * (1 - ((t - go) % 1))})`}}>{left}</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: AT_V}}>À VOUS…</div></>}
        {rev && <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 19, color: AT_G}}>Réponse {good} · {refl}</div>}
      </div>
    </div>
  </div>;
};
/* 7 — jauge de criticité (gravité × probabilité) */
const AtRisk: React.FC<{y: number; at: number; good?: number; out?: number}> = ({y, at, good, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const g = good !== undefined ? prog(t, good, good + 1.2, easeInOut) : 0;
  const v = lerp(0.9, 0.18, g) * prog(t, at + 0.2, at + 1.0, easeOut);
  const c = interpolateColors(g, [0, 0.5, 1], [AT_R, AT_O, AT_G]);
  return <div style={{position: 'absolute', left: 140, top: y, width: 800, zIndex: 11, opacity: atOut(t, out), transform: `scale(${k})`}}>
    <div style={{...nb('#fff', 5), borderColor: NBK, boxShadow: `6px 6px 0 ${c}`, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 15, lineHeight: 1.1, color: INK, width: 150}}>CRITICITÉ<br /><span style={{fontSize: 12, color: '#5d6675'}}>GRAVITÉ × PROBABILITÉ</span></div>
      <div style={{flex: 1, height: 26, borderRadius: 13, border: `3px solid ${NBK}`, background: `linear-gradient(90deg, ${AT_G}, ${AT_Y}, ${AT_O}, ${AT_R})`, position: 'relative'}}>
        <div style={{position: 'absolute', top: -9, left: `calc(${v * 100}% - 9px)`, width: 18, height: 38, borderRadius: 6, background: '#fff', border: `3px solid ${NBK}`}} />
      </div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: c, width: 150, textAlign: 'right'}}>{g > 0.5 ? 'MAÎTRISÉE' : 'ÉLEVÉE'}</div>
    </div>
  </div>;
};
/* ═════════════ « Danger vs risque » — la vidéo se fabrique sous vos yeux (couche autoréférentielle) ═════════════ */
/* cadres de construction, code (const / let), compteur de mots */
/* cadre de construction : la boîte de sélection d'un logiciel de mise en page, juste avant que l'élément ne se pose */
const Blueprint: React.FC<{x: number; y: number; w: number; h: number; at: number; label: string; c?: string}> = ({x, y, w, h, at, label, c = '#1F5BD8'}) => {
  const t = useT();
  const a0 = at - 0.32, a1 = at + 0.9;
  if (t < a0 || t > a1) return null;
  const draw = prog(t, a0, a0 + 0.3, easeOut);
  const o = prog(t, a0, a0 + 0.08) * (1 - prog(t, at + 0.5, a1, easeIn));
  const g = prog(t, a0 + 0.05, a0 + 0.38, easeOut);
  const cx = x + w / 2, cy = y + h / 2;
  const hd = [[x, y], [x + w, y], [x, y + h], [x + w, y + h], [cx, y], [cx, y + h], [x, cy], [x + w, cy]];
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, zIndex: 14, pointerEvents: 'none', opacity: o, overflow: 'visible'}}>
    <line x1={cx - 520 * g} y1={cy} x2={cx + 520 * g} y2={cy} stroke={c} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.55} />
    <line x1={cx} y1={cy - 320 * g} x2={cx} y2={cy + 320 * g} stroke={c} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.55} />
    <path d={`M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`} fill={`${c}12`} stroke={c} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    {hd.map(([px, py], i) => <rect key={i} x={px - 6} y={py - 6} width={12} height={12} fill="#fff" stroke={c} strokeWidth={2.5} opacity={prog(t, a0 + 0.2 + i * 0.015, a0 + 0.3 + i * 0.015)} />)}
    <g opacity={prog(t, a0 + 0.15, a0 + 0.3)}>
      <rect x={cx - 74} y={y - 40} width={148} height={28} rx={6} fill={c} />
      <text x={cx} y={y - 20} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill="#fff">{Math.round(w)} × {Math.round(h)}</text>
      <text x={x + 4} y={y + h + 24} fontFamily={MONO} fontWeight={800} fontSize={15} fill={c}>{label}</text>
    </g>
  </svg>;
};
/* coloration syntaxique (thème sombre) */
type Seg = [string, string];
const DZ_SYN: Record<string, string> = {kw: '#FF7B72', id: '#79C0FF', v: '#FFA657', op: '#E6EDF3', st: '#A5D6FF', cm: '#8B949E', fn: '#D2A8FF'};
const segLen = (segs: Seg[]) => segs.reduce((a, [s]) => a + s.length, 0);
const CodeLine: React.FC<{segs: Seg[]; n: number; hl?: (i: number) => number}> = ({segs, n, hl}) => {
  let left = n;
  return <>{segs.map(([s, kd], i) => {
    const vis = Math.max(0, Math.min(s.length, left));
    left -= s.length;
    if (vis <= 0) return null;
    const h = hl ? hl(i) : 0;
    return <span key={i} style={{color: DZ_SYN[kd], fontStyle: kd === 'cm' ? 'italic' : 'normal', background: h > 0 ? `rgba(246,199,0,${0.4 * h})` : 'transparent', borderRadius: 6, boxShadow: h > 0 ? `0 0 0 ${4 * h}px rgba(246,199,0,${0.4 * h})` : 'none'}}>{s.slice(0, vis)}</span>;
  })}</>;
};
const CodeChip: React.FC<{x: number; y: number; at: number; segs: Seg[]; out?: number}> = ({x, y, at, segs, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.05, sp(t, at, 9, 12));
  const n = Math.floor(segLen(segs) * prog(t, at + 0.1, at + 0.7));
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${k})`, zIndex: 10, opacity: atOut(t, out), background: '#0D1117', border: `4px solid ${NBK}`, borderRadius: 16, boxShadow: `6px 6px 0 ${AT_R}`, padding: '12px 22px', fontFamily: MONO, fontWeight: 700, fontSize: 30, whiteSpace: 'pre'}}>
    <CodeLine segs={segs} n={n} /><span style={{color: '#E6EDF3', opacity: Math.sin(t * 10) > 0 ? 1 : 0}}>▍</span>
  </div>;
};
/* « une confusion majeure » : les deux mots se croisent et s'échangent, puis une coupe nette les sépare */
const DzWord: React.FC<{x: number; l: string; c: string; r: number; z: number; k: number}> = ({x, l, c, r, z, k}) => (
  <div style={{position: 'absolute', left: x - 190, top: 40, width: 380, height: 150, zIndex: z, transform: `rotate(${r}deg) scale(${k})`, ...nb(c, 8), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 78, color: '#fff', textShadow: `4px 4px 0 ${NBK}`, letterSpacing: 3}}>{l}</div>
);
const Confusion: React.FC<{y: number; at: number; sep: number; neq: number; out?: number}> = ({y, at, sep, neq, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const u = t - at;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const mix = 1 - prog(t, sep, sep + 0.45, easeOut);
  const sw = Math.sin(u * 3.3);
  const xd = lerp(300, 540 + 175 * sw, mix), xr = lerp(780, 540 - 175 * sw, mix);
  const cut = prog(t, sep - 0.12, sep + 0.18, easeOut);
  const nk = t >= neq ? Math.min(1.1, sp(t, neq, 9, 11)) : 0;
  const q = mix * prog(t, at + 0.5, at + 0.8);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 240, zIndex: 9, opacity: atOut(t, out)}}>
    <DzWord x={xd} l="DANGER" c={AT_R} r={mix * 6 * Math.sin(u * 4.1)} z={sw > 0 ? 2 : 1} k={k} />
    <DzWord x={xr} l="RISQUE" c={AT_O} r={-mix * 6 * Math.sin(u * 3.7)} z={sw > 0 ? 1 : 2} k={k} />
    {q > 0.02 && <div style={{position: 'absolute', left: 500, top: -50, zIndex: 3, opacity: q, transform: `rotate(${8 * Math.sin(u * 5)}deg)`}}><Ico n="CircleHelp" size={80} c={NBK} /></div>}
    <svg width={1080} height={240} style={{position: 'absolute', left: 0, top: 0, zIndex: 4, overflow: 'visible'}}>
      <path d="M 575 -30 L 505 270" stroke={NBK} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cut} opacity={cut > 0 ? 1 - prog(t, sep + 0.5, sep + 0.9) : 0} />
    </svg>
    {nk > 0 && <div style={{position: 'absolute', left: 490, top: 52, width: 100, height: 120, zIndex: 5, transform: `scale(${nk})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 110, color: NBK}}>≠</div>}
  </div>;
};
/* « qu'un opérateur soit présent ou non » : l'interrupteur bascule, le danger ne bouge pas */
const Presence: React.FC<{y: number; at: number; flips: number[]; actor: string; out?: number}> = ({y, at, flips, actor, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const nOn = flips.filter((f) => t >= f).length;
  const last = nOn > 0 ? flips[nOn - 1] : at;
  const m = prog(t, last, last + 0.18, easeOut);
  const knob = nOn === 0 ? 0 : nOn % 2 === 1 ? m : 1 - m;
  const src = PI_ACT[actor] ?? '';
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, height: 400, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 430, height: 390, ...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${AT_B}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 20, top: 18, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: AT_B}}>OPÉRATEUR</div>
      <div style={{position: 'absolute', right: 20, top: 12, width: 96, height: 48, borderRadius: 24, background: knob > 0.5 ? AT_G : '#C9C3B3', border: `4px solid ${NBK}`, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', top: 4, left: 4 + 48 * knob, width: 32, height: 32, borderRadius: 16, background: '#fff', border: `3px solid ${NBK}`, boxSizing: 'border-box'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 78, bottom: 58, opacity: knob, transform: `translateY(${(1 - knob) * 30}px)`}}>{src ? <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% 100%'}} /> : null}</div>
      <div style={{position: 'absolute', left: 150, right: 150, top: 110, bottom: 70, border: `4px dashed #C9C3B3`, borderRadius: 60, opacity: 1 - knob}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: knob > 0.5 ? AT_G : '#7a7466'}}>{knob > 0.5 ? 'PRÉSENT' : 'ABSENT'}</div>
    </div>
    <div style={{position: 'absolute', right: 0, top: 0, width: 430, height: 390, ...nb(AT_R, 6), borderColor: NBK, boxShadow: `8px 8px 0 ${NBK}`}}>
      <div style={{position: 'absolute', left: 20, top: 18, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#fff'}}>DANGER</div>
      <div style={{position: 'absolute', right: 18, top: 12, display: 'flex', alignItems: 'center', gap: 6, background: '#0D1117', border: `3px solid ${NBK}`, borderRadius: 10, padding: '4px 10px'}}><Ico n="Lock" size={20} c="#FF7B72" /><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 18, color: '#FF7B72'}}>const</span></div>
      <div style={{position: 'absolute', left: '50%', top: 185, transform: `translate(-50%, -50%) rotate(${(t - at) * 90}deg)`}}><Ico n="Cog" size={170} c="#fff" /></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}>TOUJOURS LÀ</div>
    </div>
  </div>;
};
/* l'exposition : le cercle « humain » rejoint le cercle « danger » ; leur intersection, c'est le risque */
const VennExpo: React.FC<{id: string; y: number; at: number; hum: number; join: number; label: string; apart?: [number, string]; noDanger?: [number, number, string]; out?: number}> = ({id, y, at, hum, join, label, apart, noDanger, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const R = 190, cy = 260, dx = 340;
  const kd = Math.min(1.05, sp(t, at, 9, 12));
  const hin = t >= hum ? eo3((t - hum) / 0.6) : 0;
  const jn = prog(t, join, join + 0.55, easeInOut);
  const hx = lerp(1300, 800, hin) - 165 * jn;
  const dOff = noDanger ? prog(t, noDanger[0], noDanger[0] + 0.35) * (1 - prog(t, noDanger[1], noDanger[1] + 0.35)) : 0;
  const lens = jn * (1 - dOff);
  const lk = t >= join + 0.25 ? Math.min(1.08, sp(t, join + 0.25, 9, 11)) : 0;
  const lx = (dx + R + hx - R) / 2;
  const pill = (txt: string, c: string, ic: string, kk: number) => <div style={{position: 'absolute', left: 0, right: 0, top: cy + R + 30, display: 'flex', justifyContent: 'center', transform: `scale(${kk})`}}><span style={{...nb(c, 6), borderColor: NBK, padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: '#fff', textShadow: `2px 2px 0 ${NBK}`}}><Ico n={ic} size={36} c="#fff" />{txt}</span></div>;
  const ak = apart && t >= apart[0] ? Math.min(1.06, sp(t, apart[0], 9, 12)) : 0;
  const nk = noDanger && t >= noDanger[0] ? Math.min(1.06, sp(t, noDanger[0], 9, 12)) : 0;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 560, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={1080} height={560} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs><clipPath id={`dzv-${id}`}><circle cx={dx} cy={cy} r={R * kd} /></clipPath></defs>
      <circle cx={dx} cy={cy} r={R * kd} fill={AT_R} fillOpacity={0.22 * (1 - dOff)} stroke={AT_R} strokeWidth={6} strokeDasharray={dOff > 0.5 ? '14 12' : undefined} opacity={1 - 0.5 * dOff} />
      <circle cx={hx} cy={cy} r={R} fill={AT_B} fillOpacity={0.2} stroke={AT_B} strokeWidth={6} opacity={hin} />
      <circle cx={hx} cy={cy} r={R} fill={AT_O} clipPath={`url(#dzv-${id})`} opacity={0.92 * lens} />
      {lens > 0.6 && <line x1={lx} y1={cy + 40} x2={lx} y2={cy + R + 30} stroke={NBK} strokeWidth={4} opacity={lk > 0 ? 1 : 0} />}
    </svg>
    <div style={{position: 'absolute', left: dx - 170, top: cy - 75, width: 220, textAlign: 'center', opacity: kd * (1 - 0.6 * dOff)}}><Ico n="TriangleAlert" size={64} c={AT_R} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK}}>DANGER</div></div>
    <div style={{position: 'absolute', left: hx - 50, top: cy - 75, width: 220, textAlign: 'center', opacity: hin}}><Ico n="UserRound" size={64} c={AT_B} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK}}>HUMAIN</div></div>
    {lens > 0.6 && lk > 0 && <div style={{position: 'absolute', left: lx - 200, width: 400, top: 0, height: 0}}>{pill(label, AT_O, 'Zap', lk)}</div>}
    {ak > 0 && jn < 0.05 && dOff < 0.3 && apart && pill(apart[1], '#6b7280', 'CircleOff', ak)}
    {nk > 0 && dOff > 0.3 && noDanger && pill(noDanger[2], '#6b7280', 'CircleOff', nk)}
  </div>;
};
/* R = P × G : cinq impacts successifs, avec traînées (smear frames) */
const FormulaHero: React.FC<{y: number; r: number; eq: number; p: number; x: number; g: number; out?: number}> = ({y, r, eq, p, x, g, out}) => {
  const t = useT();
  if (t < r || (out !== undefined && t > out + 0.3)) return null;
  const G: [number, number, string, string, string][] = [[r, 150, 'R', AT_O, 'RISQUE'], [eq, 330, '=', INK, ''], [p, 510, 'P', AT_B, 'PROBABILITÉ'], [x, 690, '×', INK, ''], [g, 870, 'G', AT_R, 'GRAVITÉ']];
  const done = Math.max(r, eq, p, x, g);
  const sh = prog(t, done + 0.4, done + 1.2, easeInOut);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 300, zIndex: 9, opacity: atOut(t, out)}}>
    {G.map(([a, cx, ch, c, lab], i) => {
      if (t < a) return null;
      const u = t - a;
      const s1 = u < 0.16 ? lerp(1.9, 1, eo3(u / 0.16)) : 1 + 0.06 * Math.sin((u - 0.16) * 20) * Math.exp(-(u - 0.16) * 9);
      const tile = lab !== '';
      const face: React.CSSProperties = tile ? {...nb(c, 8), borderColor: NBK} : {};
      return <div key={i} style={{position: 'absolute', left: cx - 85, top: 20, width: 170, height: 170}}>
        {u < 0.2 && [1, 2].map((j) => <div key={j} style={{position: 'absolute', inset: 0, ...face, boxShadow: 'none', transform: `translateY(${-j * 36 * (1 - u / 0.2)}px) scale(${s1 + 0.12 * j})`, opacity: (0.24 / j) * (1 - u / 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 118, color: tile ? '#fff' : INK}}>{ch}</div>)}
        <div style={{position: 'absolute', inset: 0, opacity: prog(t, a, a + 0.06), transform: `scale(${s1})`, ...face, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: tile ? 118 : 124, color: tile ? '#fff' : INK, textShadow: tile ? `5px 5px 0 ${NBK}` : 'none'}}>{ch}</div>
        {tile && <div style={{position: 'absolute', left: -50, right: -50, top: 194, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: c, opacity: prog(t, a + 0.2, a + 0.45)}}>{lab}</div>}
      </div>;
    })}
    {sh > 0 && sh < 1 && <div style={{position: 'absolute', left: lerp(-200, 1080, sh), top: 14, width: 120, height: 186, zIndex: 3, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.75), rgba(255,255,255,0))', transform: 'skewX(-18deg)'}} />}
  </div>;
};
/* éditeur de code : « le danger est une donnée fixe (const), le risque une variable (let) » */
type DzCL = {at: number; dur: number; segs: Seg[]};
const CodeCard: React.FC<{y: number; at: number; file: string; lines: DzCL[]; hls?: [number, number, number][]; tags?: [number, number, string, string][]; note?: [number, string]; out?: number}> = ({y, at, file, lines, hls = [], tags = [], note, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const hlv = (li: number, si: number) => hls.reduce((m, [ht, l, s]) => (l === li && s === si ? Math.max(m, prog(t, ht, ht + 0.3)) : m), 0);
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{background: '#0D1117', border: `5px solid ${NBK}`, borderRadius: 20, boxShadow: `10px 10px 0 ${AT_O}`, overflow: 'hidden'}}>
      <div style={{height: 50, background: '#161B22', borderBottom: '2px solid #30363D', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
        {['#FF5F56', '#FFBD2E', '#27C93F'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
        <div style={{marginLeft: 14, fontFamily: MONO, fontWeight: 700, fontSize: 19, color: '#C9D1D9'}}>{file}</div>
        <div style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 700, fontSize: 16, color: '#8B949E'}}>UNIVERSNORMES · QHSE</div>
      </div>
      <div style={{padding: '16px 0 18px'}}>
        {lines.map((L, i) => {
          const n = Math.floor(segLen(L.segs) * prog(t, L.at, L.at + L.dur));
          const typing = t >= L.at && t < L.at + L.dur + 0.4;
          const tg = tags.find((x) => x[1] === i && t >= x[0]);
          const tk = tg ? Math.min(1.08, sp(t, tg[0], 9, 11)) : 0;
          return <div key={i} style={{display: 'flex', alignItems: 'center', height: 56, padding: '0 22px', fontFamily: MONO, fontWeight: 700, fontSize: 29, whiteSpace: 'pre', background: typing ? 'rgba(56,139,253,0.14)' : 'transparent'}}>
            <span style={{width: 44, color: '#484F58', fontSize: 22}}>{i + 1}</span>
            <CodeLine segs={L.segs} n={n} hl={(si) => hlv(i, si)} />
            {typing && <span style={{color: '#E6EDF3', opacity: Math.sin(t * 12) > 0 ? 1 : 0}}>▍</span>}
            {tg && <span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, background: AT_Y, border: `3px solid ${NBK}`, borderRadius: 10, padding: '4px 12px', fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 2, color: NBK, transform: `scale(${tk})`}}><Ico n={tg[2]} size={20} c={NBK} />{tg[3]}</span>}
          </div>;
        })}
      </div>
    </div>
    {note && t >= note[0] && <div style={{marginTop: 14, fontFamily: MONO, fontWeight: 700, fontSize: 19, color: '#5d6675', opacity: prog(t, note[0], note[0] + 0.4)}}>{note[1]}</div>}
  </div>;
};
/* matrice qualitative (sans chiffres) : faire baisser le risque en réduisant P, G, ou les deux */
const RiskMatrix: React.FC<{y: number; at: number; tP: number; tG: number; tB: number; out?: number}> = ({y, at, tP, tG, tB, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const cs = 80, gx = 540 - 2.5 * cs, gy = 20;
  const px = (c: number) => gx + (c + 0.5) * cs, py = (r: number) => gy + (4 - r + 0.5) * cs;
  const col = (c: number, r: number) => { const s = c + r; return s <= 2 ? '#5BB85C' : s <= 4 ? '#F6C700' : s <= 6 ? '#F28C28' : '#D7263D'; };
  const arrow = (c0: number, r0: number, c1: number, r1: number, ta: number, cc: string) => {
    const q = prog(t, ta, ta + 0.5, easeOut);
    if (q <= 0) return null;
    const x0 = px(c0), y0 = py(r0), x1 = lerp(x0, px(c1), q), y1 = lerp(y0, py(r1), q);
    const an = Math.atan2(py(r1) - y0, px(c1) - x0);
    return <g><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={cc} strokeWidth={9} strokeLinecap="round" />{q > 0.9 && <path d={`M ${x1 + 22 * Math.cos(an)} ${y1 + 22 * Math.sin(an)} L ${x1 + 14 * Math.cos(an + 2.3)} ${y1 + 14 * Math.sin(an + 2.3)} L ${x1 + 14 * Math.cos(an - 2.3)} ${y1 + 14 * Math.sin(an - 2.3)} Z`} fill={cc} stroke={NBK} strokeWidth={2} />}</g>;
  };
  const ghost = (c1: number, r1: number, ta: number) => {
    const q = prog(t, ta + 0.1, ta + 0.6, easeInOut), o = prog(t, ta + 0.1, ta + 0.2) * (1 - prog(t, ta + 0.8, ta + 1.3));
    if (o <= 0) return null;
    return <circle cx={lerp(px(4), px(c1), q)} cy={lerp(py(4), py(r1), q)} r={22} fill="#fff" stroke={NBK} strokeWidth={4} opacity={0.55 * o} />;
  };
  const mv = prog(t, tB + 0.1, tB + 0.8, easeInOut);
  const dX = lerp(px(4), px(1), mv), dY = lerp(py(4), py(1), mv);
  const ok = t >= tB + 0.8 ? Math.min(1.1, sp(t, tB + 0.8, 9, 11)) : 0;
  const pulse = 1 + 0.12 * Math.sin(t * 6);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 480, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={1080} height={480} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {Array.from({length: 25}).map((_, i) => { const c = i % 5, r = Math.floor(i / 5), kk = prog(t, at + (c + r) * 0.04, at + 0.25 + (c + r) * 0.04, easeOut); return <rect key={i} x={gx + c * cs + 3 + (1 - kk) * 30} y={gy + (4 - r) * cs + 3 + (1 - kk) * 30} width={(cs - 6) * kk} height={(cs - 6) * kk} rx={10} fill={col(c, r)} opacity={0.78} stroke={NBK} strokeWidth={2.5} />; })}
      <rect x={gx - 6} y={gy - 6} width={5 * cs + 12} height={5 * cs + 12} rx={14} fill="none" stroke={NBK} strokeWidth={5} opacity={prog(t, at, at + 0.3)} />
      {arrow(4, 4, 1, 4, tP, AT_B)}
      {arrow(4, 4, 4, 1, tG, AT_R)}
      {arrow(4, 4, 1, 1, tB, AT_G)}
      {ghost(1, 4, tP)}
      {ghost(4, 1, tG)}
      {mv < 0.01 && <circle cx={px(4)} cy={py(4)} r={30 * pulse} fill="none" stroke={AT_R} strokeWidth={4} opacity={0.6} />}
      <circle cx={dX} cy={dY} r={26} fill={mv > 0.98 ? AT_G : '#fff'} stroke={NBK} strokeWidth={5} opacity={prog(t, at + 0.4, at + 0.6)} />
      <text x={dX} y={dY + 10} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={mv > 0.98 ? '#fff' : NBK} opacity={prog(t, at + 0.4, at + 0.6)}>R</text>
    </svg>
    <div style={{position: 'absolute', left: gx, width: 5 * cs, top: gy + 5 * cs + 16, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 3, color: AT_B, opacity: prog(t, at + 0.3, at + 0.6)}}>PROBABILITÉ →</div>
    <div style={{position: 'absolute', left: gx - 250, width: 400, top: gy + 2.5 * cs - 12, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 3, color: AT_R, transform: 'rotate(-90deg)', opacity: prog(t, at + 0.3, at + 0.6)}}>GRAVITÉ →</div>
    {t >= tP && <div style={{position: 'absolute', left: px(2.5) - 60, top: py(4) - 82, width: 120, textAlign: 'center', transform: `scale(${Math.min(1.1, sp(t, tP, 9, 11))})`}}><span style={{...nb(AT_B, 4), borderColor: NBK, padding: '4px 12px', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: '#fff'}}>P ↓</span></div>}
    {t >= tG && <div style={{position: 'absolute', left: px(4) + 46, top: py(2.5) - 20, transform: `scale(${Math.min(1.1, sp(t, tG, 9, 11))})`}}><span style={{...nb(AT_R, 4), borderColor: NBK, padding: '4px 12px', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: '#fff'}}>G ↓</span></div>}
    {ok > 0 && <div style={{position: 'absolute', left: px(1) - 170, top: py(1) + 36, width: 340, textAlign: 'center', transform: `scale(${ok})`}}><span style={{...nb(AT_G, 5), borderColor: NBK, padding: '6px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#fff', display: 'inline-flex', alignItems: 'center', gap: 8}}><Ico n="Check" size={28} c="#fff" />LES DEUX</span></div>}
  </div>;
};
/* un cas : DANGER (const, la source) ── EXPOSITION ──▶ RISQUE (let, la conséquence) */
const ExampleCard: React.FC<{y: number; at: number; n: string; title: string; d: [number, string, string]; r: [number, string, string]; e: [number, string]; hi?: number; out?: number}> = ({y, at, n, title, d, r, e, hi, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const hk = Math.min(1.04, sp(t, at, 9, 12));
  const dk = t >= d[0] ? eo3((t - d[0]) / 0.45) : 0;
  const rk = t >= r[0] ? eo3((t - r[0]) / 0.45) : 0;
  const ek = prog(t, e[0], e[0] + 0.5, easeOut);
  const bk = t >= e[0] ? Math.min(1.1, sp(t, e[0], 9, 11)) : 0;
  const flow = (t * 60) % 30;
  const hiK = hi !== undefined && t >= hi ? 0.5 + 0.5 * Math.sin((t - hi) * 8) : 0;
  const needle = Math.sin((t - at) * 2.6) * 55;
  const tag = (txt: string, ic: string, c: string) => <div style={{position: 'absolute', right: 14, top: 12, display: 'flex', alignItems: 'center', gap: 6, background: '#0D1117', border: `3px solid ${NBK}`, borderRadius: 10, padding: '3px 10px'}}><Ico n={ic} size={18} c={c} /><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 17, color: c}}>{txt}</span></div>;
  const side = (k: number, x: number, c: string, head: string, lab: string, ic: string, tg: React.ReactNode, sub: string) => <div style={{position: 'absolute', left: x, top: 84, width: 390, height: 290, opacity: k, transform: `translateX(${(1 - k) * (x < 300 ? -500 : 500)}px)`, ...nb(c, 6), borderColor: NBK, boxShadow: `8px 8px 0 ${NBK}`}}>
    <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#fff'}}>{head}</div>
    <div style={{position: 'absolute', left: 18, top: 38, fontFamily: MONO, fontWeight: 700, fontSize: 14, letterSpacing: 2, color: 'rgba(255,255,255,0.85)'}}>{sub}</div>
    {tg}
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><div style={{width: 100, height: 100, borderRadius: 50, background: '#fff', border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={56} c={c} /></div></div>
    <div style={{position: 'absolute', left: 14, right: 14, top: 184, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: lab.length > 26 ? 27 : 32, lineHeight: 1.1, color: '#fff', textShadow: `2px 2px 0 ${NBK}`}}>{lab}</div>
  </div>;
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, height: 480, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${hk})`, transformOrigin: '0% 50%'}}>
      <span style={{background: NBK, color: AT_Y, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, padding: '8px 16px', borderRadius: 12, border: `3px solid ${NBK}`}}>CAS N° {n}</span>
      <span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: INK}}>{title}</span>
    </div>
    {side(dk, 0, AT_R, 'DANGER', d[1], d[2], tag('const', 'Lock', '#FF7B72'), 'LA SOURCE · FIXE')}
    {side(rk, 590, AT_O, 'RISQUE', r[1], r[2], <>{tag('let', 'SlidersHorizontal', '#FFA657')}<svg width={64} height={36} style={{position: 'absolute', right: 20, top: 52}}><path d="M 6 32 A 26 26 0 0 1 58 32" fill="none" stroke="#fff" strokeWidth={5} /><line x1={32} y1={32} x2={32 + 22 * Math.sin((needle * Math.PI) / 180)} y2={32 - 22 * Math.cos((needle * Math.PI) / 180)} stroke={NBK} strokeWidth={4} strokeLinecap="round" /></svg></>, 'LA CONSÉQUENCE · VARIABLE')}
    <svg width={980} height={480} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 2}}>
      <path d="M 396 229 L 584 229" stroke={AT_B} strokeWidth={10} strokeDasharray="18 12" strokeDashoffset={-flow} opacity={ek} />
      <path d="M 566 213 L 590 229 L 566 245 Z" fill={AT_B} stroke={NBK} strokeWidth={2} opacity={ek} />
    </svg>
    <div style={{position: 'absolute', left: 490 - 46, top: 229 - 46, width: 92, height: 92, borderRadius: 46, background: '#fff', border: `5px solid ${AT_B}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${bk})`, zIndex: 3, boxShadow: hiK > 0 ? `0 0 ${18 + 16 * hiK}px ${AT_Y}` : 'none'}}><Ico n="UserRound" size={50} c={AT_B} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 398, display: 'flex', justifyContent: 'center', opacity: ek, transform: `translateY(${(1 - ek) * 20}px)`}}>
      <span style={{...nb('#fff', 5), borderColor: NBK, boxShadow: `5px 5px 0 ${AT_B}`, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: INK, background: hiK > 0 ? `rgba(246,199,0,${0.3 + 0.25 * hiK})` : '#fff'}}><span style={{fontFamily: MONO, fontSize: 17, letterSpacing: 2, color: AT_B}}>EXPOSITION</span>{e[1]}</span>
    </div>
  </div>;
};
/* confondre danger et risque : une erreur de type */
const BugCard: React.FC<{y: number; at: number; err: number; cnt: number; out?: number}> = ({y, at, err, cnt, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const segs: Seg[] = [['let', 'kw'], [' risque', 'id'], [' = ', 'op'], ['danger', 'v'], [';', 'op'], ['  // confusion', 'cm']];
  const n = Math.floor(segLen(segs) * prog(t, at + 0.1, at + 0.8));
  const CH = 24, X0 = 22 + 44;
  const sq = prog(t, err, err + 0.35, easeOut);
  const tip = t >= err + 0.25 ? Math.min(1.05, sp(t, err + 0.25, 9, 12)) : 0;
  const ck = t >= cnt ? Math.min(1.08, sp(t, cnt, 9, 11)) : 0;
  const wave = Array.from({length: 13}).map((_, i) => `${i === 0 ? 'M' : 'L'} ${i * 12} ${i % 2 ? 0 : 10}`).join(' ');
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{background: '#0D1117', border: `5px solid ${NBK}`, borderRadius: 20, boxShadow: `10px 10px 0 ${AT_R}`, overflow: 'hidden'}}>
      <div style={{height: 50, background: '#161B22', borderBottom: '2px solid #30363D', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
        {['#FF5F56', '#FFBD2E', '#27C93F'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
        <div style={{marginLeft: 14, fontFamily: MONO, fontWeight: 700, fontSize: 19, color: '#C9D1D9'}}>analyse.qhse</div>
      </div>
      <div style={{position: 'relative', height: 100, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: MONO, fontWeight: 700, fontSize: 40, whiteSpace: 'pre'}}>
        <span style={{width: 44, color: '#484F58', fontSize: 24}}>1</span><CodeLine segs={segs} n={n} />
        <svg width={6 * CH + 12} height={14} style={{position: 'absolute', left: X0 + 13 * CH, top: 74, overflow: 'visible'}}><path d={wave} fill="none" stroke="#FF7B72" strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sq} /></svg>
      </div>
      <div style={{height: 44, background: ck > 0 ? '#3B1219' : '#161B22', borderTop: '2px solid #30363D', display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', fontFamily: MONO, fontWeight: 800, fontSize: 19, color: '#8B949E'}}>
        {ck > 0 && <span style={{color: '#FF7B72', display: 'inline-block', transform: `scale(${ck})`}}>✖ 3 erreurs</span>}
        <span style={{marginLeft: 'auto'}}>QHSE · ISO 45001</span>
      </div>
    </div>
    {tip > 0 && <div style={{position: 'absolute', left: 30, top: 214, transform: `scale(${tip})`, transformOrigin: '30% 0%', ...nb('#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${AT_R}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK, zIndex: 3}}><Ico n="CircleX" size={34} c={AT_R} />Erreur de type : un danger n'est pas un risque</div>}
  </div>;
};
/* hiérarchie des mesures de prévention : cinq niveaux, du plus efficace au dernier recours */
const HierLadder: React.FC<{y: number; at: number; arrow: number; best: number; last: number; lv: [number, number, string, string, string, string][]; out?: number}> = ({y, at, arrow, best, last, lv, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const RH = 128, GAP = 14, X0 = 150, H = 5 * (RH + GAP);
  const cur = lv.reduce((a, L, i) => (t >= L[0] ? i : a), -1);
  const ak = prog(t, arrow, arrow + 0.8, easeInOut);
  const badge = (txt: string, c: string, fg: string, ta: number, x: number, yy: number) => t >= ta && <div style={{position: 'absolute', left: x, top: yy, zIndex: 4, transform: `scale(${Math.min(1.1, sp(t, ta, 9, 11))}) rotate(-3deg)`}}><span style={{...nb(c, 5), borderColor: NBK, padding: '6px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: fg, whiteSpace: 'nowrap'}}>{txt}</span></div>;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: H, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={110} height={H} style={{position: 'absolute', left: 44, top: 0, overflow: 'visible'}}>
      <defs><linearGradient id="dzEff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={AT_G} /><stop offset="1" stopColor={AT_R} /></linearGradient></defs>
      <rect x={34} y={30} width={28} height={Math.max(0, (H - 110) * ak)} rx={14} fill="url(#dzEff)" stroke={NBK} strokeWidth={4} />
      {ak > 0.95 && <path d={`M 22 ${H - 86} L 48 ${H - 46} L 74 ${H - 86} Z`} fill={AT_R} stroke={NBK} strokeWidth={4} />}
    </svg>
    <div style={{position: 'absolute', left: 50, top: 0, width: 90, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 15, color: AT_G, opacity: ak}}>+ EFFICACE</div>
    <div style={{position: 'absolute', left: 50, top: H - 36, width: 90, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 15, color: AT_R, opacity: ak}}>– EFFICACE</div>
    {lv.map(([ta, te, title, ex, ic, c], i) => {
      const w = 860 - i * 60, top = i * (RH + GAP);
      const sk = prog(t, at + i * 0.08, at + 0.3 + i * 0.08, easeOut);
      const fk = t >= ta ? eo3((t - ta) / 0.45) : 0;
      const exk = prog(t, te, te + 0.5, easeOut);
      const on = i === cur;
      return <div key={i} style={{position: 'absolute', left: X0, top, width: w, height: RH, opacity: sk}}>
        <div style={{position: 'absolute', inset: 0, border: `4px dashed rgba(17,17,17,0.3)`, borderRadius: 18}} />
        {fk === 0 && <div style={{position: 'absolute', left: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: '#9a9384'}}>NIVEAU {i + 1}</div>}
        {fk > 0 && <div style={{position: 'absolute', inset: 0, transform: `scaleX(${fk})`, transformOrigin: '0% 50%', ...nb(c, 6), borderColor: NBK, boxShadow: on ? `0 0 0 6px ${AT_Y}, 8px 8px 0 ${NBK}` : `6px 6px 0 ${NBK}`}} />}
        {fk > 0 && <div style={{position: 'absolute', left: 18, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 16, opacity: fk}}>
          <div style={{width: 74, height: 74, borderRadius: 37, background: '#fff', border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={40} c={c} /></div>
          <div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 16, letterSpacing: 3, color: '#fff'}}>NIVEAU {i + 1}</div>
            <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 33, color: '#fff', textShadow: `2px 2px 0 ${NBK}`, lineHeight: 1.05}}>{title}</div>
            <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 21, color: '#fff', opacity: exk, transform: `translateY(${(1 - exk) * 10}px)`, whiteSpace: 'nowrap'}}>{ex}</div>
          </div>
        </div>}
      </div>;
    })}
    {badge('LA PLUS EFFICACE', AT_Y, NBK, best, X0 + 860 - 270, 42)}
    {badge('DERNIER RECOURS', AT_R, '#fff', last, X0 + 620 - 230, 4 * (RH + GAP) - 20)}
  </div>;
};
/* la méthode en orbite : cinq étapes sur un anneau, le détail au centre (la boucle se referme à chaque révision) */
type DzStep = [number, string, string, string, string, [number, string, string][]];
const StepOrbit: React.FC<{cy: number; at: number; five: number; implac: number; steps: DzStep[]; out?: number; tag?: string}> = ({cy, at, five, implac, steps, out, tag = 'ÉTAPE'}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const R = 300, cx = 540;
  const A = (i: number) => (-90 + i * 72) * (Math.PI / 180);
  const cur = steps.reduce((a, S, i) => (t >= S[0] ? i : a), -1);
  const ringK = prog(t, at, at + 0.8, easeOut);
  const prevAng = cur <= 0 ? -90 : -90 + (cur - 1) * 72;
  const curAng = cur < 0 ? -90 : -90 + cur * 72;
  const mv = cur < 0 ? 0 : prog(t, steps[cur][0], steps[cur][0] + 0.6, easeInOut);
  const ang = cur < 0 ? -90 : lerp(prevAng, curAng, mv);
  const arcPath = (a0: number, a1: number) => { const r0 = (a0 * Math.PI) / 180, r1 = (a1 * Math.PI) / 180; return `M ${cx + R * Math.cos(r0)} ${R * Math.sin(r0) + cy} A ${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${cx + R * Math.cos(r1)} ${cy + R * Math.sin(r1)}`; };
  const cr = (ang * Math.PI) / 180;
  const S = cur >= 0 ? steps[cur] : null;
  const fk = t >= five ? Math.min(1.08, sp(t, five, 9, 11)) : 0;
  const ik = t >= implac ? Math.min(1.08, sp(t, implac, 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 9, opacity: atOut(t, out), pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={NBK} strokeWidth={10} opacity={0.18} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ringK} />
      {cur >= 0 && ang > -89.9 && <path d={arcPath(-90, ang)} fill="none" stroke={AT_V} strokeWidth={12} strokeLinecap="round" />}
      {cur >= 0 && <circle cx={cx + R * Math.cos(cr)} cy={cy + R * Math.sin(cr)} r={14} fill={AT_Y} stroke={NBK} strokeWidth={4} />}
      <circle cx={cx} cy={cy} r={205 * ringK} fill="#fff" stroke={NBK} strokeWidth={6} />
    </svg>
    {steps.map(([ta, lab, , ic, c], i) => {
      const nx = cx + R * Math.cos(A(i)), ny = cy + R * Math.sin(A(i));
      const pk = Math.min(1.08, sp(t, at + 0.25 + i * 0.1, 9, 11));
      const done = t >= ta, on = i === cur;
      const lx = nx + (i === 1 ? 45 : i === 4 ? -45 : 0), ly = ny + (i === 0 ? -98 : 80);
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: nx - 60, top: ny - 60, width: 120, height: 120, borderRadius: 60, background: done ? c : '#fff', border: `5px solid ${NBK}`, boxShadow: on ? `0 0 0 8px ${AT_Y}, 6px 6px 0 ${NBK}` : `6px 6px 0 ${NBK}`, transform: `scale(${pk * (on ? 1.08 : 1)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
          <Ico n={ic} size={42} c={done ? '#fff' : '#9a9384'} />
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: done ? '#fff' : '#9a9384'}}>{i + 1}</div>
        </div>
        <div style={{position: 'absolute', left: lx - 90, top: ly - 20, width: 180, textAlign: 'center', opacity: pk, fontFamily: sansFont, fontWeight: 900, fontSize: 25, color: on ? c : INK}}>{lab}</div>
      </React.Fragment>;
    })}
    <div style={{position: 'absolute', left: cx - 180, top: cy - 185, width: 360, height: 370, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center'}}>
      {!S && fk > 0 && <><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 150, lineHeight: 1, color: AT_V, WebkitTextStroke: `3px ${NBK}`, transform: `scale(${fk})`}}>5</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: INK}}>ÉTAPES</div></>}
      {S && <>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 4, color: S[4]}}>{tag} {cur + 1}</div>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 33, lineHeight: 1.08, color: INK, transform: `scale(${Math.min(1.06, sp(t, S[0], 9, 12))})`}}>{S[2]}</div>
        {S[5].map(([ca, cl, cic], j) => t >= ca && <div key={j} style={{transform: `scale(${Math.min(1.08, sp(t, ca, 9, 11))})`, ...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${S[4]}`, padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 8, fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: INK, whiteSpace: 'nowrap'}}><Ico n={cic} size={22} c={S[4]} />{cl}</div>)}
      </>}
    </div>
    {ik > 0 && !S && <div style={{position: 'absolute', left: cx - 200, top: cy + 122, width: 400, display: 'flex', justifyContent: 'center', transform: `scale(${ik}) rotate(-8deg)`}}><span style={{border: `5px solid ${AT_R}`, color: AT_R, borderRadius: 12, padding: '6px 22px', fontFamily: sansFont, fontWeight: 900, fontSize: 40, letterSpacing: 3, background: 'rgba(255,255,255,0.85)'}}>IMPLACABLE</span></div>}
  </div>;
};
/* « mot pour mot » : la conclusion s'écrit littéralement mot par mot, et la vidéo compte ses propres mots */
const WordByWord: React.FC<{y: number; tag: number; lines: [string, string, string, [number, string][]][]; hl: string[]; out?: number; tagText?: string; mh?: number; fs?: number}> = ({y, tag, lines, hl, out, tagText = '« MOT POUR MOT »', mh = 196, fs = 46}) => {
  const t = useT();
  if (t < tag || (out !== undefined && t > out + 0.3)) return null;
  const all = lines.flatMap((L) => L[3]);
  const shown = all.filter(([wt]) => t >= wt).length;
  const tk = Math.min(1.06, sp(t, tag, 9, 12));
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${tk})`, transformOrigin: '0% 50%'}}>
      <span style={{...nb(AT_Y, 5), borderColor: NBK, padding: '8px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: NBK}}>{tagText}</span>
      <span style={{background: NBK, color: AT_Y, borderRadius: 12, padding: '8px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2}}>MOT {String(shown).padStart(2, '0')} / {all.length}</span>
    </div>
    {lines.map(([verb, ic, c, words], i) => {
      const a = words[0][0];
      if (t < a - 0.2) return null;
      const ck = eo3((t - (a - 0.2)) / 0.4);
      return <div key={i} style={{marginTop: mh < 180 ? 16 : 26, display: 'flex', alignItems: 'stretch', minHeight: mh, opacity: ck, transform: `translateX(${(1 - ck) * -60}px)`, ...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, overflow: 'hidden'}}>
        <div style={{width: 170, flexShrink: 0, background: c, borderRight: `5px solid ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Ico n={ic} size={50} c="#fff" /><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 2, color: '#fff'}}>{verb}</span></div>
        <div style={{flex: 1, padding: '18px 22px', display: 'flex', flexWrap: 'wrap', alignContent: 'center', columnGap: 14, rowGap: 4}}>
          {words.map(([wt, w], j) => {
            const k = prog(t, wt, wt + 0.18, easeOut);
            const isH = hl.includes(w);
            const mk = isH ? prog(t, wt + 0.1, wt + 0.45, easeOut) : 0;
            return <span key={j} style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, lineHeight: 1.15, color: isH ? NBK : INK, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, display: 'inline-block', background: isH ? `linear-gradient(90deg, ${AT_Y} ${mk * 100}%, transparent ${mk * 100}%)` : 'transparent', borderRadius: 6, padding: isH ? '0 6px' : 0}}>{w}</span>;
          })}
        </div>
      </div>;
    })}
  </div>;
};
/* « de simples pansements sur des dangers que l'on a ignorés ? » */
const PlasterFX: React.FC<{y: number; at: number; slap: number; peel: number; out?: number}> = ({y, at, slap, peel, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const s0 = t < slap - 0.3 ? 0 : eo3((t - (slap - 0.3)) / 0.3);
  const shake = t >= slap ? Math.sin((t - slap) * 60) * 7 * Math.max(0, 1 - (t - slap) / 0.3) : 0;
  const pl = prog(t, peel, peel + 0.45, easeIn);
  const fall = prog(t, peel + 0.35, peel + 1.1, easeIn);
  const bx = lerp(1000, 540, s0), by = lerp(-160, 330, s0);
  const rot = lerp(25, -24, s0);
  const glow = t >= peel + 0.3 ? 0.5 + 0.5 * Math.sin((t - peel) * 9) : 0;
  const lk1 = t >= slap + 0.2 && t < peel + 0.4 ? Math.min(1.06, sp(t, slap + 0.2, 9, 12)) : 0;
  const lk2 = t >= peel + 0.5 ? Math.min(1.06, sp(t, peel + 0.5, 9, 12)) : 0;
  const tri = 'M 540 110 L 810 580 L 270 580 Z';
  const pill = (txt: string, c: string, kk: number) => <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', transform: `scale(${kk})`}}><span style={{...nb(c, 6), borderColor: NBK, padding: '10px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff', textShadow: `2px 2px 0 ${NBK}`}}>{txt}</span></div>;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 760, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={1080} height={760} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(540 345) scale(${k}) translate(-540 -345)`}>
        {glow > 0 && <path d={tri} fill="none" stroke={AT_R} strokeWidth={30} strokeLinejoin="round" opacity={0.35 * glow} />}
        <path d={tri} fill={AT_Y} stroke={NBK} strokeWidth={14} strokeLinejoin="round" />
        <rect x={521} y={250} width={38} height={180} rx={19} fill={NBK} />
        <circle cx={540} cy={492} r={24} fill={NBK} />
      </g>
      {t >= slap - 0.3 && fall < 1 && <g transform={`translate(${bx + shake} ${by + fall * 620}) rotate(${rot + fall * 35})`} opacity={1 - fall}>
        <g transform={`rotate(${-38 * pl} -270 0)`}>
          <rect x={-270} y={-64} width={540} height={128} rx={64} fill="#F1C59B" stroke={NBK} strokeWidth={6} />
          <rect x={-84} y={-52} width={168} height={104} rx={18} fill="#E3A673" stroke="#B9824F" strokeWidth={3} />
          {[-210, -170, -130, 130, 170, 210].map((dx) => [-24, 0, 24].map((dy) => <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={4} fill="#C98A58" />))}
        </g>
      </g>}
    </svg>
    {lk1 > 0 && pill('Un simple pansement ?', '#6b7280', lk1)}
    {lk2 > 0 && pill('Un danger ignoré, toujours là', AT_R, lk2)}
  </div>;
};
/* ═════════════ Illustrations « analyse des risques » ═════════════ */
/* la chaîne de valeur : du besoin du client à sa satisfaction, chaque étape scrutée */
const ProcFlow: React.FC<{y: number; at: number; nodes: [number, string, string, string][]; out?: number}> = ({y, at, nodes, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const o = atOut(t, out);
  const n = nodes.length, gap = 940 / n;
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, height: 330, zIndex: 9, opacity: o}}>
    <svg width={940} height={330} style={{position: 'absolute', left: 0, top: 0}}>
      {nodes.slice(1).map(([na], i) => {
        const q = prog(t, na - 0.3, na + 0.1, easeOut);
        const x1 = gap * (i + 0.5) + 62, x2 = x1 + (gap - 124) * q;
        return <g key={i}><line x1={x1} y1={92} x2={x2} y2={92} stroke={NBK} strokeWidth={7} strokeLinecap="round" />{q > 0.95 && <path d={`M ${x2 - 16} 78 L ${x2 + 2} 92 L ${x2 - 16} 106 Z`} fill={NBK} />}</g>;
      })}
    </svg>
    {nodes.map(([na, l, ic, c], i) => {
      const kk = Math.min(1.08, sp(t, na, 9, 11));
      return <div key={i} style={{position: 'absolute', left: gap * (i + 0.5) - 100, top: 20, width: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transform: `scale(${kk})`}}>
        <div style={{width: 144, height: 144, borderRadius: 72, background: c, border: `5px solid ${NBK}`, boxShadow: `6px 6px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={70} c="#fff" /></div>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: INK, textAlign: 'center', lineHeight: 1.1}}>{l}</div>
      </div>;
    })}
  </div>;
};
/* ═════════════ Illustration « le risque » ═════════════ */
/* probabilité ⊕ gravité = risque */
const RiskCombo: React.FC<{y: number; p: number; g: number; r: number; out?: number}> = ({y, p, g, r, out}) => {
  const t = useT();
  if (t < p || (out !== undefined && t > out + 0.3)) return null;
  const C: [number, string, string, string, string][] = [[p, 'Probabilité', "QU'UN ÉVÉNEMENT DANGEREUX SE PRODUISE", 'Dices', AT_B], [g, 'Gravité', "DE LA BLESSURE OU DE L'ATTEINTE", 'HeartCrack', AT_R]];
  const rk = t >= r ? Math.min(1.08, sp(t, r, 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out)}}>
    {C.map(([ca, l, s, ic, c], i) => {
      if (t < ca) return null;
      const k = eo3((t - ca) / 0.45);
      return <div key={i}>
        {i === 1 && <div style={{textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 64, color: INK, margin: '4px 0', opacity: k}}>&amp;</div>}
        <div style={{transform: `translateX(${(1 - k) * (i ? 900 : -900)}px)`, ...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, display: 'flex', alignItems: 'center', gap: 20, padding: '16px 24px'}}>
          <div style={{width: 96, height: 96, borderRadius: 48, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={52} c="#fff" /></div>
          <div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: INK, lineHeight: 1.05}}>{l}</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 1, color: c, marginTop: 4}}>{s}</div></div>
        </div>
      </div>;
    })}
    {rk > 0 && <div style={{display: 'flex', justifyContent: 'center', marginTop: 26, transform: `scale(${rk})`}}><span style={{...nb(AT_O, 7), padding: '14px 36px', fontFamily: sansFont, fontWeight: 900, fontSize: 56, color: '#fff', textShadow: `3px 3px 0 ${NBK}`, display: 'flex', alignItems: 'center', gap: 16}}><Ico n="Scale" size={60} c="#fff" />= LE RISQUE</span></div>}
  </div>;
};
/* fiche réflexe finale : les textes de référence vérifiés */
const AtFiche: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  if (t < at) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const pts: [string, string, string, string, string][] = [
    ['DUERP', "Évaluer les risques dans l'entreprise", 'Identifier, évaluer, hiérarchiser, définir, suivre', 'FileWarning', AT_R],
    ['PDP', 'Prévenir les risques de coactivité', 'Entreprise extérieure chez une entreprise utilisatrice', 'Handshake', AT_B],
    ['PPSPS', 'Organiser la prévention sur le chantier', 'BTP : chantiers soumis à coordination SPS', 'HardHat', AT_O],
    ['5 ACTIONS PDP', 'Risques, mesures, responsabilités', 'Coordination des interventions, consignes', 'ListChecks', AT_B],
    ['6 ÉLÉMENTS PPSPS', 'Méthodes, risques, mesures, équipements', "Consignes d'urgence, circulation et organisation", 'ShieldPlus', AT_O],
    ['VIGILANCE', 'Le DUERP est une appellation française', 'Vérifier la réglementation nationale applicable', 'Globe', AT_T],
    ['LA RÈGLE', 'Maîtriser les acronymes', 'Comprendre les documents et les outils de prévention', 'Target', NAVY],
  ];
  return <div style={{position: 'absolute', left: 50, top: 450, width: 980, zIndex: 20, transform: `scale(${k})`}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${NAVY}`, overflow: 'hidden'}}>
      <div style={{background: NAVY, padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: AT_Y}}>FICHE RÉFLEXE</div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff'}}>DUERP, PDP et PPSPS : l'essentiel</div></div>
        <Img src={staticFile(LOGO)} style={{height: 56, background: '#fff', borderRadius: 12, padding: 6}} />
      </div>
      {pts.map(([tag, l, ref, ic, c], i) => { const kk = prog(t, at + 0.3 + i * 0.12, at + 0.6 + i * 0.12, easeOut); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '9px 20px', borderTop: i ? `2px dashed #C9C3B3` : 'none', background: i === 6 ? '#FDF1E2' : 'transparent', opacity: kk, transform: `translateX(${(1 - kk) * 50}px)`}}>
        <div style={{width: 132, fontFamily: MONO, fontWeight: 800, fontSize: 13, color: c, letterSpacing: 0.5}}>{tag}</div>
        <div style={{width: 52, height: 52, borderRadius: 26, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={27} c="#fff" /></div>
        <div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: INK, lineHeight: 1.1}}>{l}</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 15, color: '#5d6675'}}>{ref}</div></div>
      </div>; })}
    </div>
  </div>;
};

/* ═════════════ « C'est quoi le QHSE ? » ═════════════ */
const QH_L: [string, string, string, string][] = [['Q', 'Qualité', 'BadgeCheck', AT_B], ['H', 'Hygiène', 'Droplets', AT_T], ['S', 'Sécurité', 'HardHat', AT_R], ['E', 'Environnement', 'Leaf', AT_G]];
/* le sigle en quatre tuiles qui tombent au rythme de la voix */
const QhseTiles: React.FC<{y: number; ats: number[]; out?: number}> = ({y, ats, out}) => {
  const t = useT();
  if (t < ats[0] - 0.4 || (out !== undefined && t > out + 0.3)) return null;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, display: 'flex', justifyContent: 'space-between', zIndex: 9, opacity: atOut(t, out)}}>
    {QH_L.map(([ch, w, ic, c], i) => {
      const k = t >= ats[i] ? Math.min(1.08, sp(t, ats[i], 9, 11)) : 0;
      const dy = t >= ats[i] ? 0 : -60;
      return <div key={i} style={{width: 222, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: k > 0 ? 1 : 0.25, transform: `translateY(${dy}px)`}}>
        <div style={{width: 200, height: 200, ...nb(k > 0 ? c : '#fff', 8), borderColor: NBK, transform: `scale(${k > 0 ? k : 0.9})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 140, color: k > 0 ? '#fff' : '#C9C3B3', textShadow: k > 0 ? `5px 5px 0 ${NBK}` : 'none'}}>{ch}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, opacity: k > 0 ? 1 : 0}}><Ico n={ic} size={30} c={c} /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK}}>{w}</span></div>
      </div>;
    })}
  </div>;
};
/* une lettre du sigle en héros : tuile géante + mot + rang */
const LetterHero: React.FC<{y: number; at: number; i: number; rank: string; out?: number}> = ({y, at, i, rank, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const [ch, w, ic, c] = QH_L[i];
  const u = t - at;
  const s1 = u < 0.18 ? lerp(2.2, 1, eo3(u / 0.18)) : 1 + 0.05 * Math.sin((u - 0.18) * 18) * Math.exp(-(u - 0.18) * 8);
  const wk = prog(t, at + 0.25, at + 0.6, easeOut);
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 640, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{position: 'absolute', left: 540 - 180, top: 20, width: 360, height: 360, transform: `scale(${s1})`, ...nb(c, 12), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 280, color: '#fff', textShadow: `8px 8px 0 ${NBK}`}}>{ch}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: wk, transform: `translateY(${(1 - wk) * 20}px)`}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: c}}>{rank}</div>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, marginTop: 6}}><Ico n={ic} size={64} c={c} /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 78, color: INK}}>{w}</span></div>
    </div>
  </div>;
};
/* carte d'exemple cochée ligne à ligne */
const CheckCard: React.FC<{y: number; at: number; title: string; c: string; ic: string; rows: [number, string, string][]; out?: number}> = ({y, at, title, c, ic, rows, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${c}`, overflow: 'hidden'}}>
      <div style={{background: c, color: '#fff', padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3}}><Ico n={ic} size={30} c="#fff" />{title}</div>
      {rows.map(([ra, l, ric], i) => {
        const kk = prog(t, ra, ra + 0.35, easeOut), ck = prog(t, ra + 0.3, ra + 0.7, easeOut);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '13px 22px', borderTop: i ? '2px dashed #C9C3B3' : 'none', opacity: Math.max(0.15, kk), transform: `translateX(${(1 - kk) * 30}px)`}}>
          <Ico n={ric} size={38} c={c} />
          <div style={{flex: 1, fontFamily: sansFont, fontWeight: 900, fontSize: 33, color: INK}}>{l}</div>
          <svg width={52} height={52}><rect x={4} y={4} width={44} height={44} rx={8} fill="#fff" stroke={NBK} strokeWidth={4} /><path d="M 12 27 L 22 37 L 40 14" fill="none" stroke={AT_G} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>
        </div>;
      })}
    </div>
  </div>;
};
/* console : une affirmation réductrice soulignée en rouge, puis l'erreur */
const ConsoleCard: React.FC<{y: number; at: number; file: string; segs: Seg[]; ux: number; uw: number; err: number; msg: string; status: string; out?: number}> = ({y, at, file, segs, ux, uw, err, msg, status, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const n = Math.floor(segLen(segs) * prog(t, at + 0.1, err - 0.1));
  const CH = 21, X0 = 22 + 44;
  const sq = prog(t, err, err + 0.35, easeOut);
  const tip = t >= err + 0.25 ? Math.min(1.05, sp(t, err + 0.25, 9, 12)) : 0;
  const wave = Array.from({length: Math.ceil((uw * CH) / 12) + 1}).map((_, i) => `${i === 0 ? 'M' : 'L'} ${i * 12} ${i % 2 ? 0 : 10}`).join(' ');
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{background: '#0D1117', border: `5px solid ${NBK}`, borderRadius: 20, boxShadow: `10px 10px 0 ${AT_R}`, overflow: 'hidden'}}>
      <div style={{height: 50, background: '#161B22', borderBottom: '2px solid #30363D', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
        {['#FF5F56', '#FFBD2E', '#27C93F'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
        <div style={{marginLeft: 14, fontFamily: MONO, fontWeight: 700, fontSize: 19, color: '#C9D1D9'}}>{file}</div>
      </div>
      <div style={{position: 'relative', height: 100, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: MONO, fontWeight: 700, fontSize: 35, whiteSpace: 'pre'}}>
        <span style={{width: 44, color: '#484F58', fontSize: 24}}>1</span><CodeLine segs={segs} n={n} />
        <svg width={uw * CH + 12} height={14} style={{position: 'absolute', left: X0 + ux * CH, top: 72, overflow: 'visible'}}><path d={wave} fill="none" stroke="#FF7B72" strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sq} /></svg>
      </div>
      <div style={{height: 44, background: sq > 0 ? '#3B1219' : '#161B22', borderTop: '2px solid #30363D', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontWeight: 800, fontSize: 19, color: '#FF7B72'}}>{sq > 0 ? status : ''}</div>
    </div>
    {tip > 0 && <div style={{position: 'absolute', left: 30, top: 214, transform: `scale(${tip})`, transformOrigin: '30% 0%', ...nb('#fff', 6), borderColor: NBK, boxShadow: `6px 6px 0 ${AT_R}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK, zIndex: 3}}><Ico n="CircleX" size={34} c={AT_R} />{msg}</div>}
  </div>;
};
/* chaque norme rattachée à sa lettre */
const NormMap: React.FC<{y: number; rows: [number, string, string, number][]; out?: number}> = ({y, rows, out}) => {
  const t = useT();
  if (t < rows[0][0] || (out !== undefined && t > out + 0.3)) return null;
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 9, opacity: atOut(t, out)}}>
    {rows.map(([ra, iso, dom, li], i) => {
      if (t < ra) return null;
      const k = eo3((t - ra) / 0.45), ak = prog(t, ra + 0.3, ra + 0.7, easeOut);
      const [ch, , , c] = QH_L[li];
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 0, marginBottom: 30, transform: `translateX(${(1 - k) * -700}px)`}}>
        <div style={{width: 420, ...nb('#fff', 6), borderColor: NBK, boxShadow: `7px 7px 0 ${NAVY}`, padding: '14px 20px'}}><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: NAVY}}>{iso}</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 2, color: '#5d6675'}}>{dom}</div></div>
        <svg width={200} height={60}><line x1={10} y1={30} x2={10 + 160 * ak} y2={30} stroke={NBK} strokeWidth={8} strokeLinecap="round" />{ak > 0.9 && <path d="M 166 14 L 192 30 L 166 46 Z" fill={NBK} />}</svg>
        <div style={{width: 150, height: 150, ...nb(c, 7), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 104, color: '#fff', textShadow: `4px 4px 0 ${NBK}`, transform: `scale(${Math.min(1.08, sp(t, ra + 0.6, 9, 11))})`}}>{ch}</div>
      </div>;
    })}
  </div>;
};
/* trois normes qui convergent en un système intégré */
const SmiMerge: React.FC<{y: number; at: number; join: number; out?: number}> = ({y, at, join, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const jn = prog(t, join, join + 0.7, easeInOut);
  const N: [string, string, number][] = [['ISO 9001', AT_B, -90], ['ISO 14001', AT_G, 30], ['ISO 45001', AT_R, 150]];
  const rk = t >= join + 0.5 ? Math.min(1.08, sp(t, join + 0.5, 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 700, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 0}}><circle cx={540} cy={340} r={250} fill="none" stroke={NBK} strokeWidth={8} strokeDasharray="20 14" opacity={0.25 + 0.5 * jn} transform={`rotate(${t * 20} 540 340)`} /></svg>
    {N.map(([l, c, a], i) => {
      const k = Math.min(1.06, sp(t, at + i * 0.2, 9, 12));
      const r = lerp(250, 150, jn), rad = (a * Math.PI) / 180;
      return <div key={i} style={{position: 'absolute', left: 540 + r * Math.cos(rad) - 115, top: 340 + r * Math.sin(rad) - 52, width: 230, height: 104, transform: `scale(${k})`, ...nb(c, 6), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff', textShadow: `2px 2px 0 ${NBK}`}}>{l}</div>;
    })}
    {rk > 0 && <div style={{position: 'absolute', left: 540 - 110, top: 340 - 110, width: 220, height: 220, borderRadius: 110, transform: `scale(${rk})`, background: AT_V, border: `7px solid ${NBK}`, boxShadow: `8px 8px 0 ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 2}}><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: '#fff', textShadow: `3px 3px 0 ${NBK}`}}>SMI</span><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 15, letterSpacing: 2, color: '#fff'}}>INTÉGRÉ</span></div>}
  </div>;
};
/* sondage final : la question posée au public */
const PollCard: React.FC<{y: number; at: number; q: string; opts: [number, number][]; cta: number; out?: number}> = ({y, at, q, opts, cta, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  const ck = t >= cta ? Math.min(1.08, sp(t, cta, 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${AT_O}`, padding: '22px 26px'}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: AT_O}}>SONDAGE</div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: INK, lineHeight: 1.15, margin: '6px 0 18px'}}>{q}</div>
      {opts.map(([oa, li], i) => { if (t < oa) return null; const kk = eo3((t - oa) / 0.4); const [ch, w, ic, c] = QH_L[li]; return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, transform: `translateX(${(1 - kk) * 60}px)`, opacity: kk, ...nb('#fff', 4), borderColor: NBK, boxShadow: `5px 5px 0 ${c}`, padding: '10px 16px'}}><div style={{width: 58, height: 58, borderRadius: 12, background: c, border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: '#fff'}}>{ch}</div><Ico n={ic} size={34} c={c} /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK}}>{w}</span></div>; })}
    </div>
    {ck > 0 && <div style={{marginTop: 26, display: 'flex', justifyContent: 'center', transform: `scale(${ck})`}}><span style={{...nb(AT_Y, 6), borderColor: NBK, padding: '10px 24px', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: NBK, display: 'flex', alignItems: 'center', gap: 12}}><Ico n="MessageCircle" size={36} c={NBK} />Répondez en commentaire</span></div>}
  </div>;
};

/* ═════════════ « Procédure vs instruction de travail » ═════════════ */
/* une feuille de document stylisée (en-tête coloré + lignes) */
const DocSheet: React.FC<{c: string; l: string; ic: string; lines: number; w?: number; k?: number}> = ({c, l, ic, lines, w = 300, k = 1}) => (
  <div style={{width: w, ...nb('#fff', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, overflow: 'hidden', transform: `scale(${k})`}}>
    <div style={{background: c, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10}}><Ico n={ic} size={34} c="#fff" /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff', textShadow: `2px 2px 0 ${NBK}`}}>{l}</span></div>
    <div style={{padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12}}>
      {Array.from({length: lines}).map((_, i) => <div key={i} style={{height: 12, borderRadius: 6, background: i % 3 === 0 ? `${c}55` : '#DDD7C8', width: `${[92, 78, 86, 64, 90, 72, 84, 58][i % 8]}%`}} />)}
    </div>
  </div>
);
/* deux documents d'un même système documentaire, puis leurs rôles opposés */
const DocDuel: React.FC<{y: number; at: number; b: number; sys: number; opp: number; out?: number}> = ({y, at, b, sys, opp, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const ka = Math.min(1.06, sp(t, at, 9, 12)), kb = t >= b ? Math.min(1.06, sp(t, b, 9, 12)) : 0;
  const fk = prog(t, sys, sys + 0.6, easeOut), ok = prog(t, opp, opp + 0.6, easeInOut);
  const dx = 40 * ok;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 640, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{position: 'absolute', left: 70, top: 20, width: 940, height: 520, border: `6px dashed ${NAVY}`, borderRadius: 30, opacity: fk, transform: `scale(${lerp(1.08, 1, fk)})`}} />
    {fk > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', justifyContent: 'center', opacity: fk}}><span style={{...nb(NAVY, 5), borderColor: NBK, padding: '6px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3, color: '#fff', display: 'flex', alignItems: 'center', gap: 10}}><Ico n="FolderOpen" size={26} c="#fff" />UN MÊME SYSTÈME DOCUMENTAIRE</span></div>}
    <div style={{position: 'absolute', left: 130 - dx, top: 90, transform: `rotate(${-3 - 3 * ok}deg)`}}><DocSheet c={AT_B} l="Procédure" ic="FileText" lines={7} w={330} k={ka} /></div>
    {kb > 0 && <div style={{position: 'absolute', left: 620 + dx, top: 90, transform: `rotate(${3 + 3 * ok}deg)`}}><DocSheet c={AT_O} l="Instruction" ic="ListChecks" lines={7} w={330} k={kb} /></div>}
    {ok > 0 && <>
      <svg width={1080} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M 480 300 L ${480 - 90 * ok} 300`} stroke={AT_B} strokeWidth={10} strokeLinecap="round" /><path d={`M ${470 - 90 * ok} 284 L ${446 - 90 * ok} 300 L ${470 - 90 * ok} 316 Z`} fill={AT_B} />
        <path d={`M 600 300 L ${600 + 90 * ok} 300`} stroke={AT_O} strokeWidth={10} strokeLinecap="round" /><path d={`M ${610 + 90 * ok} 284 L ${634 + 90 * ok} 300 L ${610 + 90 * ok} 316 Z`} fill={AT_O} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 260, opacity: ok}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: AT_B}}>ORGANISER</span>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: AT_O}}>EXÉCUTER</span>
      </div>
    </>}
  </div>;
};
/* instruction pas à pas : étapes numérotées reliées, puis verrou « ordre immuable » */
const SeqSteps: React.FC<{y: number; at: number; rows: [number, string, string, string, string][]; lock: number; out?: number}> = ({y, at, rows, lock, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12)), RH = 112;
  const cur = rows.reduce((a, r, i) => (t >= r[0] ? i : a), -1);
  const lk = t >= lock ? Math.min(1.08, sp(t, lock, 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${AT_O}`, overflow: 'hidden'}}>
      <div style={{background: AT_O, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3, color: '#fff'}}><Ico n="ListChecks" size={30} c="#fff" />INSTRUCTION · NETTOYAGE D'UNE MACHINE</div>
      <div style={{position: 'relative', padding: '10px 0'}}>
        <svg width={940} height={rows.length * RH} style={{position: 'absolute', left: 0, top: 10}}>
          <line x1={74} y1={RH / 2} x2={74} y2={RH / 2 + (rows.length - 1) * RH * (cur < 0 ? 0 : Math.min(1, (cur + prog(t, rows[cur][0], rows[cur][0] + 0.4)) / Math.max(1, rows.length - 1)) )} stroke={NBK} strokeWidth={6} />
        </svg>
        {rows.map(([ra, l, sub, ic, c], i) => {
          const kk = prog(t, ra, ra + 0.35, easeOut), on = i === cur && t < lock;
          return <div key={i} style={{position: 'relative', height: RH, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', opacity: Math.max(0.18, kk), transform: `translateX(${(1 - kk) * 40}px)`, background: on ? `${c}18` : 'transparent'}}>
            <div style={{width: 84, height: 84, borderRadius: 42, background: kk > 0.1 ? c : '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 0 6px ${AT_Y}` : 'none', flexShrink: 0}}><Ico n={ic} size={40} c={kk > 0.1 ? '#fff' : '#9a9384'} /></div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: c, width: 46}}>{String(i + 1).padStart(2, '0')}</div>
            <div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: INK, lineHeight: 1.05}}>{l}</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: '#5d6675'}}>{sub}</div></div>
          </div>;
        })}
      </div>
    </div>
    {lk > 0 && <div style={{position: 'absolute', right: -6, bottom: -40, transform: `scale(${lk}) rotate(-7deg)`, border: `6px solid ${AT_R}`, borderRadius: 14, padding: '6px 18px', background: '#fff', display: 'flex', alignItems: 'center', gap: 10, fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: AT_R}}><Ico n="Lock" size={36} c={AT_R} />ORDRE IMMUABLE</div>}
  </div>;
};
/* tableau comparatif : une frontière étanche entre les deux colonnes */
const CompareTable: React.FC<{y: number; at: number; wall: number; rows: [string, string, number, string, number, string][]; out?: number}> = ({y, at, wall, rows, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12)), wk = prog(t, wall, wall + 0.6, easeOut);
  const cell = (ta: number, l: string, c: string) => { const kk = prog(t, ta, ta + 0.35, easeOut); return <div style={{flex: 1, padding: '14px 16px', opacity: kk, transform: `translateY(${(1 - kk) * 14}px)`, fontFamily: sansFont, fontWeight: 900, fontSize: 30, lineHeight: 1.12, color: kk > 0.5 ? INK : '#9a9384', borderLeft: `5px solid ${c}`, background: `${c}10`}}>{l}</div>; };
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${NAVY}`, overflow: 'hidden', position: 'relative'}}>
      <div style={{display: 'flex', background: NAVY}}>
        <div style={{width: 190, padding: '14px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: '#C9D1D9'}}>CRITÈRE</div>
        <div style={{flex: 1, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}><Ico n="FileText" size={30} c="#8FC1FF" />Procédure</div>
        <div style={{flex: 1, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: '#fff'}}><Ico n="ListChecks" size={30} c="#FFC48A" />Instruction</div>
      </div>
      {rows.map(([crit, ic, ta, a, tb, b], i) => {
        const rk = prog(t, Math.min(ta, tb) - 0.6, Math.min(ta, tb) - 0.2, easeOut);
        return <div key={i} style={{display: 'flex', alignItems: 'stretch', borderTop: '3px solid #E2DCCB', minHeight: 132}}>
          <div style={{width: 190, padding: '14px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6, opacity: Math.max(0.25, rk)}}><Ico n={ic} size={34} c={NAVY} /><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: NAVY}}>{crit}</span></div>
          {cell(ta, a, AT_B)}{cell(tb, b, AT_O)}
        </div>;
      })}
      <div style={{position: 'absolute', left: 190 + (980 - 190) / 2 - 4, top: 0, width: 8, height: `${wk * 100}%`, background: AT_R}} />
    </div>
    {wk > 0.9 && <div style={{position: 'absolute', left: 190 + (980 - 190) / 2 - 130, bottom: -24, width: 260, display: 'flex', justifyContent: 'center', transform: `scale(${Math.min(1.08, sp(t, wall + 0.5, 9, 11))})`}}><span style={{...nb(AT_R, 5), borderColor: NBK, padding: '4px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 18, letterSpacing: 2, color: '#fff'}}>FRONTIÈRE ÉTANCHE</span></div>}
  </div>;
};
/* changement d'échelle : la procédure globale (plan d'usine) puis la loupe sur un poste */
const ZoomScale: React.FC<{y: number; at: number; macro: [number, string, string][]; zoom: number; relay: number; micro: [number, string, string][]; out?: number}> = ({y, at, macro, zoom, relay, micro, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12)), zk = prog(t, zoom, zoom + 0.7, easeInOut);
  const mk = t >= relay ? Math.min(1.04, sp(t, relay, 9, 12)) : 0;
  const zones = [[30, 70, 170, 90], [220, 70, 140, 90], [30, 180, 120, 80], [170, 180, 190, 80]];
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{transform: `scale(${k})`, transformOrigin: '50% 0%', ...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${AT_B}`, overflow: 'hidden'}}>
      <div style={{background: AT_B, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: '#fff'}}><Ico n="FileText" size={28} c="#fff" />PROCÉDURE GLOBALE · NETTOYAGE ET DÉSINFECTION</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 20px'}}>
        <svg width={390} height={280} style={{flexShrink: 0}}>
          <rect x={10} y={50} width={370} height={225} rx={14} fill="#F4F0E6" stroke={NBK} strokeWidth={5} />
          {zones.map(([x, yy, w, h], i) => { const zz = prog(t, macro[0][0] + i * 0.15, macro[0][0] + 0.4 + i * 0.15, easeOut); return <rect key={i} x={x} y={yy} width={w} height={h} rx={8} fill={i === 3 ? (zk > 0 ? AT_O : '#CFE0FA') : '#CFE0FA'} stroke={NBK} strokeWidth={3} opacity={zz} />; })}
          <path d="M 40 50 L 40 20 L 120 20 L 120 50" fill="none" stroke={NBK} strokeWidth={5} /><path d="M 140 50 L 140 30 L 200 30 L 200 50" fill="none" stroke={NBK} strokeWidth={5} />
          {zk > 0 && <circle cx={265} cy={220} r={30 + 30 * zk} fill="none" stroke={AT_O} strokeWidth={7} opacity={0.9} />}
        </svg>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 14}}>
          {macro.map(([ma, l, ic], i) => { if (t < ma) return null; const kk = Math.min(1.08, sp(t, ma, 9, 11)); return <div key={i} style={{transform: `scale(${kk})`, transformOrigin: '0% 50%', ...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${AT_B}`, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK}}><Ico n={ic} size={32} c={AT_B} />{l}</div>; })}
        </div>
      </div>
    </div>
    {zk > 0 && <svg width={960} height={90} style={{display: 'block'}}><path d={`M 330 0 L ${lerp(330, 480, zk)} 80`} stroke={AT_O} strokeWidth={8} strokeLinecap="round" strokeDasharray="14 12" /><circle cx={lerp(330, 480, zk)} cy={80} r={10} fill={AT_O} /></svg>}
    {mk > 0 && <div style={{transform: `scale(${mk})`, transformOrigin: '50% 0%', ...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${AT_O}`, overflow: 'hidden'}}>
      <div style={{background: AT_O, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: '#fff'}}><Ico n="ListChecks" size={28} c="#fff" />INSTRUCTION · LA CUVE À DÉSINFECTER<span style={{marginLeft: 'auto', background: '#fff', color: AT_O, borderRadius: 8, padding: '2px 10px', fontSize: 16}}>PREND LE RELAIS</span></div>
      <div style={{display: 'flex', justifyContent: 'space-around', padding: '20px 14px'}}>
        {micro.map(([ma, l, ic], i) => { const kk = t >= ma ? Math.min(1.08, sp(t, ma, 9, 11)) : 0; return <div key={i} style={{width: 270, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: kk > 0 ? 1 : 0.2}}>
          <div style={{width: 110, height: 110, borderRadius: 55, background: kk > 0 ? AT_O : '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${kk > 0 ? kk : 0.9})`}}><Ico n={ic} size={54} c={kk > 0 ? '#fff' : '#9a9384'} /></div>
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 29, color: INK, textAlign: 'center', lineHeight: 1.1}}>{l}</div>
        </div>; })}
      </div>
    </div>}
  </div>;
};
/* questions ouvertes : la carte reste sans réponse */
const QList: React.FC<{y: number; at: number; title: string; c: string; rows: [number, string][]; out?: number}> = ({y, at, title, c, rows, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${c}`, overflow: 'hidden'}}>
      <div style={{background: c, color: '#fff', padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3}}><Ico n="CircleHelp" size={30} c="#fff" />{title}</div>
      {rows.map(([ra, l], i) => {
        const kk = prog(t, ra, ra + 0.35, easeOut);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '16px 22px', borderTop: i ? '2px dashed #C9C3B3' : 'none', opacity: Math.max(0.12, kk), transform: `translateX(${(1 - kk) * 30}px)`}}>
          <div style={{width: 56, height: 56, borderRadius: 28, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff', flexShrink: 0}}>?</div>
          <div style={{flex: 1, fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK, lineHeight: 1.12}}>{l}</div>
        </div>;
      })}
    </div>
  </div>;
};


/* ═════════════ « Évaluer un risque : cotation et matrice » ═════════════ */
const ZC = (v: number) => (v <= 3 ? AT_G : v <= 7 ? AT_Y : v <= 11 ? AT_O : AT_R);
const ZL = (v: number) => (v <= 3 ? 'FAIBLE' : v <= 7 ? 'MODÉRÉ' : v <= 11 ? 'ÉLEVÉ' : 'CRITIQUE');
const ZI = (v: number) => (v <= 3 ? 0 : v <= 7 ? 1 : v <= 11 ? 2 : 3);
const ZONES: [string, string, string][] = [['FAIBLE', AT_G, '1 à 3'], ['MODÉRÉ', AT_Y, '4 à 7'], ['ÉLEVÉ', AT_O, '8 à 11'], ['CRITIQUE', AT_R, '12 à 16']];
/* un critère en héros : grande lettre + mot + définition */
const CritHero: React.FC<{y: number; at: number; ch: string; word: string; c: string; ic: string; sub: string; subAt: number; out?: number}> = ({y, at, ch, word, c, ic, sub, subAt, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const u = t - at;
  const s1 = u < 0.18 ? lerp(2.2, 1, eo3(u / 0.18)) : 1 + 0.05 * Math.sin((u - 0.18) * 18) * Math.exp(-(u - 0.18) * 8);
  const wk = prog(t, at + 0.25, at + 0.6, easeOut), sk = prog(t, subAt, subAt + 0.5, easeOut);
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, height: 420, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{position: 'absolute', left: 0, top: 10, width: 300, height: 300, transform: `scale(${s1})`, ...nb(c, 12), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 230, color: '#fff', textShadow: `8px 8px 0 ${NBK}`}}>{ch}</div>
    <div style={{position: 'absolute', left: 340, top: 40, right: 0, opacity: wk, transform: `translateX(${(1 - wk) * 40}px)`}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: c}}>CRITÈRE « {ch} »</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 4}}><Ico n={ic} size={58} c={c} /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 70, color: INK}}>{word}</span></div>
      <div style={{marginTop: 14, opacity: sk, fontFamily: sansFont, fontWeight: 800, fontSize: 31, lineHeight: 1.2, color: '#3b4250', borderLeft: `8px solid ${c}`, paddingLeft: 16}}>{sub}</div>
    </div>
  </div>;
};
/* deux cadrans : la probabilité à apprécier, la gravité qui part dans le rouge */
const Dial: React.FC<{cx: number; cy: number; a: number; title: string; c: string; lab: string; labAt: number; t: number}> = ({cx, cy, a, title, c, lab, labAt, t}) => {
  const R = 150, arc = (a0: number, a1: number) => { const p = (d: number) => [cx + R * Math.cos((d * Math.PI) / 180), cy - R * Math.sin((d * Math.PI) / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`; };
  const rad = (a * Math.PI) / 180;
  return <g>
    {[[180, 135, AT_G], [135, 90, AT_Y], [90, 45, AT_O], [45, 0, AT_R]].map(([a0, a1, cc], i) => <path key={i} d={arc(a0 as number, a1 as number)} fill="none" stroke={cc as string} strokeWidth={34} />)}
    <path d={arc(180, 0)} fill="none" stroke={NBK} strokeWidth={4} transform={`translate(0 0)`} opacity={0.5} />
    <line x1={cx} y1={cy} x2={cx + 128 * Math.cos(rad)} y2={cy - 128 * Math.sin(rad)} stroke={NBK} strokeWidth={10} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={18} fill={c} stroke={NBK} strokeWidth={5} />
    <text x={cx} y={cy + 62} textAnchor="middle" style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3}} fill={c}>{title}</text>
    {t >= labAt && <text x={cx} y={cy + 104} textAnchor="middle" style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34}} fill={INK} opacity={prog(t, labAt, labAt + 0.3)}>{lab}</text>}
  </g>;
};
const PGGauge: React.FC<{y: number; at: number; pAt: number; gAt: number; gHi: number; out?: number}> = ({y, at, pAt, gAt, gHi, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const pa = t < pAt ? 180 : 120 + 22 * Math.sin((t - pAt) * 2.6);
  const ga = t < gAt ? 180 : lerp(180, 100, prog(t, gAt, gAt + 0.8, easeOut)) - 85 * prog(t, gHi, gHi + 0.7, easeOut);
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, height: 420, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%', ...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${NAVY}`}}>
    <svg width={960} height={420}><Dial cx={250} cy={220} a={pa} title="PROBABILITÉ · P" c={AT_B} lab="À apprécier" labAt={pAt + 0.4} t={t} /><Dial cx={710} cy={220} a={ga} title="GRAVITÉ · G" c={AT_R} lab="Très graves" labAt={gHi} t={t} /></svg>
  </div>;
};
/* l'échelle de gravité, de la blessure au décès */
const SevLadder: React.FC<{y: number; at: number; steps: [number, string, string][]; out?: number}> = ({y, at, steps, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const n = steps.length, gap = 700 / (n - 1);
  const last = steps.reduce((a, s, i) => (t >= s[0] ? i : a), -1);
  const fill = last < 0 ? 0 : Math.min(1, (last + prog(t, steps[last][0], steps[last][0] + 0.4)) / (n - 1));
  const cols = [AT_G, AT_Y, AT_O, AT_R];
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, height: 330, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: AT_R, textAlign: 'center'}}>ÉCHELLE DE GRAVITÉ</div>
    <svg width={960} height={200} style={{position: 'absolute', left: 0, top: 40}}>
      <defs><linearGradient id="sevG" x1="0" x2="1"><stop offset="0" stopColor={AT_G} /><stop offset="0.5" stopColor={AT_O} /><stop offset="1" stopColor={AT_R} /></linearGradient></defs>
      <rect x={130} y={80} width={700} height={26} rx={13} fill="#E2DCCB" stroke={NBK} strokeWidth={4} />
      <rect x={130} y={80} width={700 * fill} height={26} rx={13} fill="url(#sevG)" stroke={NBK} strokeWidth={4} />
      <path d="M 832 66 L 866 93 L 832 120 Z" fill={fill > 0.98 ? AT_R : '#C9C3B3'} stroke={NBK} strokeWidth={4} />
    </svg>
    {steps.map(([sa, l, ic], i) => { const kk = t >= sa ? Math.min(1.1, sp(t, sa, 9, 11)) : 0; return <div key={i} style={{position: 'absolute', left: 130 + i * gap - 90, top: 60, width: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <div style={{width: 120, height: 120, borderRadius: 60, background: kk > 0 ? cols[i % 4] : '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${kk > 0 ? kk : 0.85})`, boxShadow: `5px 5px 0 ${NBK}`}}><Ico n={ic} size={58} c={kk > 0 ? '#fff' : '#9a9384'} /></div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: kk > 0 ? INK : '#B9B2A2', textAlign: 'center', lineHeight: 1.08}}>{l}</div>
    </div>; })}
  </div>;
};
/* deux règles graduées de 1 à 4 : probabilité et gravité */
const ScaleDuo: React.FC<{y: number; rows: [string, string, number, number, string, number, string][]; out?: number}> = ({y, rows, out}) => {
  const t = useT();
  if (t < rows[0][2] || (out !== undefined && t > out + 0.3)) return null;
  const cols = [AT_G, AT_Y, AT_O, AT_R];
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), display: 'flex', flexDirection: 'column', gap: 34}}>
    {rows.map(([title, c, na, la, lo, ha, hi], r) => {
      if (t < na) return null;
      const k = Math.min(1.03, sp(t, na, 9, 12));
      return <div key={r} style={{transform: `scale(${k})`, ...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${c}`, padding: '16px 26px 20px'}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: c}}>{title}</div>
        <div style={{position: 'relative', height: 200, marginTop: 8}}>
          <div style={{position: 'absolute', left: 130, right: 130, top: 52, height: 14, borderRadius: 7, background: 'linear-gradient(90deg,#14A35A,#F6C700,#F28C28,#D7263D)', border: `3px solid ${NBK}`, transform: `scaleX(${prog(t, na, na + 0.8, easeOut)})`, transformOrigin: '0% 50%'}} />
          {[0, 1, 2, 3].map((i) => { const kk = t >= na + 0.12 * i ? Math.min(1.1, sp(t, na + 0.12 * i, 9, 11)) : 0; return <div key={i} style={{position: 'absolute', left: 130 + i * 216 - 60, top: 0, width: 120, height: 120, display: 'flex', justifyContent: 'center'}}><div style={{width: 110, height: 110, borderRadius: 55, background: cols[i], border: `5px solid ${NBK}`, transform: `scale(${kk})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 62, color: '#fff', textShadow: `3px 3px 0 ${NBK}`}}>{i + 1}</div></div>; })}
          {t >= la && <div style={{position: 'absolute', left: 0, top: 130, width: 260, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 31, color: INK, opacity: prog(t, la, la + 0.3)}}>{lo}</div>}
          {t >= ha && <div style={{position: 'absolute', right: 0, top: 130, width: 260, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 31, color: INK, opacity: prog(t, ha, ha + 0.3)}}>{hi}</div>}
        </div>
      </div>;
    })}
  </div>;
};
/* le calcul animé : P × G = R, compteur et jauge sur 16 */
const ScoreCalc: React.FC<{y: number; at: number; title: string; ic: string; p: [number, number, string, number]; g: [number, number, string, number]; mul: number; res: number; max: number; zone?: number; out?: number}> = ({y, at, title, ic, p, g, mul, res, max, zone, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12)), R = p[1] * g[1];
  const tile = (ta: number, v: number, lab: string, la: number, c: string, L: string) => { const kk = t >= ta ? Math.min(1.1, sp(t, ta, 9, 11)) : 0; return <div style={{width: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: c}}>{L}</div>
    <div style={{width: 150, height: 150, ...nb(kk > 0 ? c : '#fff', 7), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 104, color: '#fff', textShadow: `4px 4px 0 ${NBK}`, transform: `scale(${kk > 0 ? kk : 0.9})`}}>{kk > 0 ? v : ''}</div>
    <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK, opacity: prog(t, la, la + 0.3)}}>{lab}</div>
  </div>; };
  const mk = prog(t, mul, mul + 0.3), rk = t >= res ? Math.min(1.12, sp(t, res, 9, 10)) : 0;
  const cnt = Math.round(R * prog(t, res - 0.5, res, easeOut));
  const gk = prog(t, max, max + 0.9, easeOut);
  const zk = zone !== undefined ? (t >= zone ? Math.min(1.1, sp(t, zone, 9, 11)) : 0) : 0;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${NAVY}`, overflow: 'hidden'}}>
      <div style={{background: NAVY, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3, color: '#fff'}}><Ico n={ic} size={30} c="#fff" />{title}</div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '22px 10px 6px'}}>
        {tile(p[0], p[1], p[2], p[3], AT_B, 'PROBABILITÉ')}
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 90, color: INK, opacity: mk, transform: `scale(${lerp(1.8, 1, mk)})`}}>×</div>
        {tile(g[0], g[1], g[2], g[3], AT_R, 'GRAVITÉ')}
      </div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '8px 10px 18px', minHeight: 150}}>
        {t >= res - 0.5 && <><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 80, color: INK}}>R =</span>
        <div style={{width: 160, height: 140, ...nb(ZC(R), 8), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 110, color: '#fff', textShadow: `5px 5px 0 ${NBK}`, transform: `scale(${Math.max(rk, 0.7)})`}}>{cnt}</div></>}
        {zk > 0 && <span style={{transform: `scale(${zk}) rotate(-6deg)`, border: `6px solid ${ZC(R) === AT_Y ? '#B88A00' : ZC(R)}`, color: ZC(R) === AT_Y ? '#B88A00' : ZC(R), borderRadius: 12, padding: '4px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: 44, background: '#fff'}}>{ZL(R)}</span>}
      </div>
      {gk > 0 && <div style={{padding: '0 26px 22px'}}>
        <div style={{position: 'relative', height: 34, borderRadius: 17, border: `4px solid ${NBK}`, background: '#EEE9DC', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(R / 16) * 100 * gk}%`, background: ZC(R)}} /></div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 800, fontSize: 21, color: '#5d6675', marginTop: 6}}><span>{R} SUR UN MAXIMUM DE 16</span><span>16</span></div>
      </div>}
    </div>
  </div>;
};
/* grille de classification : score ▸ niveau ▸ priorité, avec la règle de 1 à 16 */
const ClassGrid: React.FC<{y: number; at: number; rows: [number, string, string, string, string][]; mark?: [number, number, string]; out?: number}> = ({y, at, rows, mark, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const seg = [[1, 3], [4, 7], [8, 11], [12, 16]];
  const W = 900, cw = W / 16;
  const mk = mark && t >= mark[0] ? Math.min(1.08, sp(t, mark[0], 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{position: 'relative', height: 150, marginLeft: 30}}>
      {Array.from({length: 16}).map((_, i) => { const v = i + 1, zi = ZI(v), za = rows[zi][0], zk = prog(t, za + (v - seg[zi][0]) * 0.06, za + 0.25 + (v - seg[zi][0]) * 0.06, easeOut); return <div key={i} style={{position: 'absolute', left: i * cw, top: 60, width: cw - 4, height: 62, borderRadius: 8, background: zk > 0 ? ZC(v) : '#fff', border: `3px solid ${NBK}`, transform: `scaleY(${lerp(0.6, 1, zk)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: zk > 0.5 ? '#fff' : '#9a9384', textShadow: zk > 0.5 ? `2px 2px 0 ${NBK}` : 'none'}}>{v}</div>; })}
      {mark && mk > 0 && <div style={{position: 'absolute', left: (mark[1] - 1) * cw + cw / 2 - 110, top: -10, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${mk})`}}><span style={{...nb(NBK, 4), padding: '3px 12px', fontFamily: MONO, fontWeight: 800, fontSize: 17, color: '#fff', whiteSpace: 'nowrap'}}>{mark[2]}</span><svg width={30} height={22}><path d="M 3 0 L 15 20 L 27 0 Z" fill={NBK} /></svg></div>}
    </div>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${NAVY}`, overflow: 'hidden'}}>
      <div style={{display: 'flex', background: NAVY, fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: '#C9D1D9'}}><div style={{width: 210, padding: '12px 18px'}}>SCORE</div><div style={{width: 250, padding: '12px 18px'}}>NIVEAU</div><div style={{flex: 1, padding: '12px 18px'}}>PRIORITÉ D'ACTION</div></div>
      {rows.map(([ra, range, lvl, prio, ic], i) => { const kk = prog(t, ra, ra + 0.4, easeOut), c = ZONES[i][1]; const on = t >= ra && (i === rows.length - 1 || t < rows[i + 1][0]); return <div key={i} style={{display: 'flex', alignItems: 'center', borderTop: '3px solid #E2DCCB', minHeight: 118, opacity: Math.max(0.15, kk), background: on ? `${c}22` : 'transparent'}}>
        <div style={{width: 210, padding: '0 18px'}}><span style={{...nb(c, 4), borderColor: NBK, padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: c === AT_Y ? NBK : '#fff', whiteSpace: 'nowrap'}}>{range}</span></div>
        <div style={{width: 250, padding: '0 18px', fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: INK}}>{lvl}</div>
        <div style={{flex: 1, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: sansFont, fontWeight: 800, fontSize: 30, color: '#3b4250', transform: `translateX(${(1 - kk) * 30}px)`}}><Ico n={ic} size={36} c={c === AT_Y ? '#B88A00' : c} />{prio}</div>
      </div>; })}
    </div>
  </div>;
};
/* matrice de criticité 4 × 4 : P en lignes, G en colonnes, zones colorées, risques positionnés */
const RiskGrid: React.FC<{y: number; at: number; cells: number; zones: number[]; pAx: number; gAx: number; pins?: [number, number, number, string][]; q?: [number, number, number]; cs?: number; legend?: boolean; nums?: boolean; out?: number}> = ({y, at, cells, zones, pAx, gAx, pins = [], q, cs = 165, legend = true, nums = true, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const AX = 110, W = AX + 4 * cs, left = (1080 - W) / 2 - 20;
  const pk = prog(t, pAx, pAx + 0.5, easeOut), gk = prog(t, gAx, gAx + 0.5, easeOut);
  const cx = (gv: number) => AX + (gv - 1) * cs, cy = (pv: number) => (4 - pv) * cs;
  return <div style={{position: 'absolute', left, top: y, width: W + 40, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{position: 'relative', width: W, height: 4 * cs + 120}}>
      <div style={{position: 'absolute', left: -6, top: 0, width: 60, height: 4 * cs, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.max(0.35, pk)}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: AT_B, background: pk > 0.5 ? '#fff' : 'transparent', padding: '2px 10px', borderRadius: 8}}>PROBABILITÉ · P ▲</div></div>
      {[1, 2, 3, 4].map((pv) => <div key={`p${pv}`} style={{position: 'absolute', left: 54, top: cy(pv), width: 50, height: cs, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: AT_B}}>{pv}</div>)}
      {[1, 2, 3, 4].map((gv) => <div key={`g${gv}`} style={{position: 'absolute', left: cx(gv), top: 4 * cs + 8, width: cs, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: AT_R}}>{gv}</div>)}
      <div style={{position: 'absolute', left: AX, top: 4 * cs + 64, width: 4 * cs, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: AT_R, opacity: Math.max(0.35, gk)}}>GRAVITÉ · G ▶</div>
      {[1, 2, 3, 4].flatMap((pv) => [1, 2, 3, 4].map((gv) => {
        const v = pv * gv, d = (4 - pv) + (gv - 1);
        const ck = prog(t, cells + d * 0.12, cells + 0.3 + d * 0.12, easeOut);
        const za = zones[ZI(v)], zk = prog(t, za, za + 0.35, easeOut);
        const isQ = q && q[1] === pv && q[2] === gv, qk = isQ && t >= q[0] ? 1 + 0.08 * Math.sin((t - q[0]) * 8) : 0;
        const bg = isQ ? '#FFF3B0' : zk > 0 ? ZC(v) : '#fff';
        return <div key={`${pv}-${gv}`} style={{position: 'absolute', left: cx(gv) + 4, top: cy(pv) + 4, width: cs - 8, height: cs - 8, borderRadius: 14, background: bg, border: `4px solid ${NBK}`, opacity: ck, transform: `scale(${lerp(0.5, 1, ck) * (qk || 1)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: cs * 0.42, color: isQ ? NBK : zk > 0 ? (ZC(v) === AT_Y ? NBK : '#fff') : '#9a9384', textShadow: !isQ && zk > 0 && ZC(v) !== AT_Y ? `3px 3px 0 ${NBK}` : 'none', boxShadow: isQ && qk ? `0 0 0 8px ${AT_Y}` : 'none'}}>{isQ ? '?' : nums ? v : ''}</div>;
      }))}
      {pins.map(([pa, pv, gv, lab], i) => { if (t < pa) return null; const kk = Math.min(1.1, sp(t, pa, 9, 11)), ring = ((t - pa) * 1.2) % 1; return <div key={i} style={{position: 'absolute', left: cx(gv), top: cy(pv), width: cs, height: cs, zIndex: 3}}>
        <div style={{position: 'absolute', inset: -10 - ring * 20, borderRadius: 22, border: `5px solid ${NBK}`, opacity: 1 - ring}} />
        <div style={{position: 'absolute', left: cs / 2 - 130, top: -46, width: 260, display: 'flex', justifyContent: 'center', transform: `scale(${kk})`}}><span style={{...nb(NBK, 4), padding: '5px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 19, color: '#fff', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 8}}><Ico n="MapPin" size={22} c={AT_Y} />{lab}</span></div>
      </div>; })}
    </div>
    {legend && <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: 6}}>
      {ZONES.map(([l, c], i) => { const kk = t >= zones[i] ? Math.min(1.1, sp(t, zones[i], 9, 11)) : 0; return <span key={i} style={{transform: `scale(${kk})`, ...nb(c, 4), borderColor: NBK, padding: '6px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: c === AT_Y ? NBK : '#fff'}}>{l}</span>; })}
    </div>}
  </div>;
};
/* fiche d'évaluation remplie ligne à ligne, cotation animée, mesures, contrôle */
const EvalSheet: React.FC<{y: number; at: number; rows: [number, string, string, string][]; p: [number, number]; g: [number, number]; r: number; meas: [number, string, string][]; ctrl: number; resid: number; out?: number}> = ({y, at, rows, p, g, r, meas, ctrl, resid, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12)), R = p[1] * g[1];
  const chip = (ta: number, txt: string, c: string) => t >= ta && <span style={{transform: `scale(${Math.min(1.1, sp(t, ta, 9, 11))})`, ...nb(c, 4), borderColor: NBK, padding: '4px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: c === AT_Y ? NBK : '#fff', display: 'inline-block'}}>{txt}</span>;
  const cnt = Math.round(R * prog(t, r - 0.4, r, easeOut));
  const ck = prog(t, ctrl, ctrl + 0.5, easeOut);
  const row = (key: string, ic: string, a: number, body: React.ReactNode, i: number) => { const kk = prog(t, a, a + 0.35, easeOut); return <div key={i} style={{display: 'flex', alignItems: 'center', borderTop: i ? '2px dashed #C9C3B3' : 'none', minHeight: 84, opacity: Math.max(0.15, kk)}}>
    <div style={{width: 220, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: NAVY}}><Ico n={ic} size={30} c={NAVY} />{key}</div>
    <div style={{flex: 1, padding: '8px 18px', transform: `translateX(${(1 - kk) * 30}px)`}}>{body}</div>
  </div>; };
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${AT_G}`, overflow: 'hidden'}}>
      <div style={{background: AT_G, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3, color: '#fff'}}><Ico n="ClipboardList" size={30} c="#fff" />FICHE D'ÉVALUATION · NETTOYAGE INDUSTRIEL</div>
      {rows.map(([ra, key, val, ic], i) => row(key, ic, ra, <span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK}}>{val}</span>, i))}
      {row('CRITICITÉ', 'Calculator', p[0], <div style={{display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap'}}>{chip(p[0], `P = ${p[1]}`, AT_B)}{t >= g[0] && <span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36}}>×</span>}{chip(g[0], `G = ${g[1]}`, AT_R)}{t >= r - 0.4 && <><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 36}}>=</span><span style={{...nb(ZC(R), 5), borderColor: NBK, padding: '2px 18px', fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: ZC(R) === AT_Y ? NBK : '#fff', transform: `scale(${Math.min(1.12, sp(t, r, 9, 10))})`}}>{cnt}</span></>}</div>, rows.length)}
      {row('MESURES', 'ShieldCheck', meas[0][0], <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>{meas.map(([ma, l, ic], i) => t >= ma && <span key={i} style={{transform: `scale(${Math.min(1.1, sp(t, ma, 9, 11))})`, ...nb('#fff', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${AT_G}`, padding: '5px 12px', display: 'flex', alignItems: 'center', gap: 8, fontFamily: sansFont, fontWeight: 900, fontSize: 25, color: INK}}><Ico n={ic} size={26} c={AT_G} />{l}</span>)}</div>, rows.length + 1)}
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 22px', background: ck > 0 ? '#E8F6EE' : '#F4F0E6', borderTop: `4px solid ${NBK}`, opacity: Math.max(0.2, ck)}}>
        <svg width={56} height={56}><rect x={4} y={4} width={48} height={48} rx={10} fill="#fff" stroke={NBK} strokeWidth={4} /><path d="M 13 29 L 24 40 L 44 15" fill="none" stroke={AT_G} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>
        <div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK}}>Contrôle de l'efficacité</div>{t >= resid && <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: AT_G, opacity: prog(t, resid, resid + 0.3)}}>LE RISQUE RÉSIDUEL EST-IL MAÎTRISÉ ?</div>}</div>
      </div>
    </div>
  </div>;
};
/* identifier vs évaluer : deux cartes superposées */
type DuoSide = [number, string, string, string, string, [number, string, string][]];
const DuoCard: React.FC<{y: number; a: DuoSide; b: DuoSide; out?: number}> = ({y, a, b, out}) => {
  const t = useT();
  if (t < a[0] || (out !== undefined && t > out + 0.3)) return null;
  return <div style={{position: 'absolute', left: 70, top: y, width: 940, zIndex: 9, opacity: atOut(t, out), display: 'flex', flexDirection: 'column', gap: 34}}>
    {[a, b].map(([sa, title, sub, ic, c, chips], i) => { if (t < sa) return null; const k = eo3((t - sa) / 0.45); return <div key={i} style={{transform: `translateX(${(1 - k) * (i ? 900 : -900)}px)`, ...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${c}`, padding: '20px 24px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 96, height: 96, borderRadius: 48, background: c, border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={52} c="#fff" /></div>
        <div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: INK, lineHeight: 1.05}}>{title}</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: c, marginTop: 4}}>{sub}</div></div>
      </div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16}}>{chips.map(([ca, l, cic], j) => t >= ca && <span key={j} style={{transform: `scale(${Math.min(1.1, sp(t, ca, 9, 11))})`, ...nb(c, 4), borderColor: NBK, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 8, fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff'}}><Ico n={cic} size={28} c="#fff" />{l}</span>)}</div>
    </div>; })}
  </div>;
};
/* le défi final : P et G posés, le résultat reste à trouver */
const FinalCase: React.FC<{y: number; at: number; sit: number; p: [number, number]; g: [number, number]; q: number; out?: number}> = ({y, at, sit, p, g, q, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.03, sp(t, at, 9, 12));
  const tile = (ta: number, v: number, c: string, L: string) => { const kk = t >= ta ? Math.min(1.1, sp(t, ta, 9, 11)) : 0; return <div style={{display: 'flex', alignItems: 'center', gap: 10}}><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 56, color: c}}>{L} =</span><div style={{width: 110, height: 110, ...nb(kk > 0 ? c : '#fff', 6), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 76, color: '#fff', textShadow: `3px 3px 0 ${NBK}`, transform: `scale(${kk > 0 ? kk : 0.9})`}}>{kk > 0 ? v : ''}</div></div>; };
  const qk = t >= q ? 1 + 0.1 * Math.sin((t - q) * 7) : 0;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${AT_R}`, overflow: 'hidden'}}>
      <div style={{background: AT_R, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 21, letterSpacing: 3, color: '#fff'}}><Ico n="Cog" size={30} c="#fff" />LE DÉFI · SCÉNARIO INDUSTRIEL</div>
      <div style={{padding: '16px 24px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: INK, opacity: prog(t, sit, sit + 0.4)}}>Une machine aux pièces mobiles non protégées</div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, padding: '6px 10px 20px'}}>
        {tile(p[0], p[1], AT_B, 'P')}{tile(g[0], g[1], AT_R, 'G')}
        {qk > 0 && <div style={{display: 'flex', alignItems: 'center', gap: 10}}><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 56, color: INK}}>R =</span><div style={{width: 110, height: 110, ...nb(AT_Y, 6), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 80, color: NBK, transform: `scale(${qk})`}}>?</div></div>}
      </div>
    </div>
  </div>;
};

/* ═════════════ « AT, AT bénin, AT grave » ═════════════ */
const SEV: [string, string, string][] = [['AT', NAVY, 'ACCIDENT DU TRAVAIL'], ['AT bénin', AT_G, 'CONSÉQUENCES LÉGÈRES'], ['AT grave', AT_R, 'CONSÉQUENCES IMPORTANTES']];
/* les trois termes qui tombent en badges */
const TermTrio: React.FC<{y: number; ats: number[]; out?: number}> = ({y, ats, out}) => {
  const t = useT();
  if (t < ats[0] - 0.3 || (out !== undefined && t > out + 0.3)) return null;
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, display: 'flex', justifyContent: 'space-between', zIndex: 9, opacity: atOut(t, out)}}>
    {SEV.map(([l, c, s], i) => {
      const k = t >= ats[i] ? Math.min(1.08, sp(t, ats[i], 9, 11)) : 0;
      return <div key={i} style={{width: 310, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: k > 0 ? 1 : 0.2, transform: `translateY(${k > 0 ? 0 : -50}px)`}}>
        <div style={{width: 300, height: 190, ...nb(k > 0 ? c : '#fff', 8), borderColor: NBK, transform: `scale(${k > 0 ? k : 0.9})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: l.length > 2 ? 62 : 110, color: k > 0 ? '#fff' : '#C9C3B3', textShadow: k > 0 ? `4px 4px 0 ${NBK}` : 'none', textAlign: 'center', lineHeight: 1}}>{l}</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 1, color: c, textAlign: 'center', opacity: k > 0 ? 1 : 0}}>{s}</div>
      </div>;
    })}
  </div>;
};
/* la définition qui s'assemble : blocs + signe plus, puis le résultat */
const DefBuild: React.FC<{y: number; at: number; parts: [number, string, string, string][]; res: [number, string]; out?: number}> = ({y, at, parts, res, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const rk = t >= res[0] ? Math.min(1.08, sp(t, res[0], 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: NAVY, textAlign: 'center', marginBottom: 14, opacity: prog(t, at, at + 0.3)}}>LA DÉFINITION, PIÈCE PAR PIÈCE</div>
    {parts.map(([pa, l, ic, c], i) => {
      const k = eo3((t - pa) / 0.4);
      if (t < pa) return <div key={i} style={{height: i ? 140 : 96}} />;
      return <div key={i}>
        {i > 0 && <div style={{textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 46, color: INK, lineHeight: '44px', opacity: k}}>+</div>}
        <div style={{transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px)`, ...nb('#fff', 6), borderColor: NBK, boxShadow: `7px 7px 0 ${c}`, display: 'flex', alignItems: 'center', gap: 18, padding: '12px 22px'}}>
          <div style={{width: 70, height: 70, borderRadius: 35, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={38} c="#fff" /></div>
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 40, color: INK}}>{l}</div>
        </div>
      </div>;
    })}
    {rk > 0 && <div style={{display: 'flex', justifyContent: 'center', marginTop: 24, transform: `scale(${rk})`}}><span style={{...nb(NAVY, 7), padding: '14px 34px', fontFamily: sansFont, fontWeight: 900, fontSize: 50, color: '#fff', textShadow: `3px 3px 0 ${NBK}`, display: 'flex', alignItems: 'center', gap: 16}}><Ico n="Equal" size={52} c={AT_Y} />{res[1]}</span></div>}
  </div>;
};
/* grille d'exemples : une tuile par situation, au mot près */
const CaseGrid: React.FC<{y: number; at: number; title: string; c: string; ic: string; cols: number; items: [number, string, string, string][]; out?: number}> = ({y, at, title, c, ic, cols, items, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k0 = Math.min(1.03, sp(t, at, 9, 12));
  const gap = 22, w = (960 - gap * (cols - 1)) / cols, h = cols > 2 ? 250 : 270;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{...nb(c, 6), borderColor: NBK, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#fff', transform: `scale(${k0})`, marginBottom: 22}}><Ico n={ic} size={32} c="#fff" />{title}</div>
    <div style={{display: 'flex', flexWrap: 'wrap', gap}}>
      {items.map(([ia, l, s, iic], i) => {
        const on = t >= ia, k = on ? Math.min(1.08, sp(t, ia, 9, 11)) : 0;
        const wob = on ? Math.sin((t - ia) * 22) * 8 * Math.exp(-(t - ia) * 5) : 0;
        return <div key={i} style={{width: w, height: h, ...nb(on ? '#fff' : '#F1EEE6', 7), borderColor: on ? NBK : '#C9C3B3', boxShadow: on ? `7px 7px 0 ${c}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '0 12px', transform: `scale(${on ? k : 0.94})`, position: 'relative'}}>
          <div style={{position: 'absolute', left: 12, top: 10, width: 40, height: 40, borderRadius: 20, background: on ? c : '#C9C3B3', color: '#fff', fontFamily: MONO, fontWeight: 800, fontSize: 21, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${NBK}`}}>{i + 1}</div>
          <div style={{transform: `rotate(${wob}deg)`, opacity: on ? 1 : 0.25}}><Ico n={iic} size={cols > 2 ? 70 : 84} c={on ? c : '#9a9486'} /></div>
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: cols > 2 ? 30 : 36, color: INK, textAlign: 'center', lineHeight: 1.05, opacity: on ? 1 : 0}}>{l}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: cols > 2 ? 15 : 18, color: '#5d6675', textAlign: 'center', opacity: on ? 1 : 0}}>{s}</div>
        </div>;
      })}
    </div>
  </div>;
};
/* jauge de gravité animée : l'aiguille se pose de « bénin » à « grave » */
const SevMeter: React.FC<{y: number; at: number; title: string; lv: [number, number, string][]; out?: number}> = ({y, at, title, lv, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k0 = Math.min(1.03, sp(t, at, 9, 12));
  let v = 0, lab = '', la = at;
  lv.forEach(([a, x, l], i) => { if (t >= a) { const prev = i ? lv[i - 1][1] : 0; v = lerp(prev, x, eo3((t - a) / 0.9)); lab = l; la = a; } });
  const bx = 60, bw = 840, nx = bx + bw * v;
  const ZC2 = [AT_G, AT_Y, AT_O, AT_R];
  const lk = prog(t, la + 0.5, la + 0.9, easeOut);
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k0})`}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${NAVY}`, padding: '18px 0 22px'}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: NAVY, textAlign: 'center'}}>{title}</div>
      <svg width={960} height={250}>
        {ZC2.map((c, i) => <rect key={i} x={bx + (bw / 4) * i} y={110} width={bw / 4} height={50} fill={c} stroke={NBK} strokeWidth={4} />)}
        {Array.from({length: 9}).map((_, i) => <line key={i} x1={bx + (bw / 8) * i} y1={164} x2={bx + (bw / 8) * i} y2={180} stroke={NBK} strokeWidth={3} />)}
        <text x={bx} y={214} fontFamily={MONO} fontWeight={800} fontSize={22} fill={AT_G}>BÉNIN</text>
        <text x={bx + bw} y={214} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={22} fill={AT_R}>GRAVE</text>
        <g transform={`translate(${nx} 0)`}>
          <path d="M 0 104 L -20 64 L 20 64 Z" fill={NBK} />
          <rect x={-4} y={100} width={8} height={66} fill={NBK} />
        </g>
      </svg>
      <div style={{height: 64, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: lk, transform: `translateY(${(1 - lk) * 16}px)`}}>{lab && <span style={{...nb(v > 0.74 ? AT_R : v > 0.5 ? AT_O : v > 0.25 ? AT_Y : AT_G, 5), padding: '8px 24px', fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: v > 0.25 && v <= 0.5 ? INK : '#fff'}}>{lab}</span>}</div>
    </div>
  </div>;
};
/* l'iceberg : la blessure légère en surface, le problème de prévention dessous */
const Iceberg: React.FC<{y: number; at: number; tip: [number, string]; deep: [number, string]; note: [number, string]; out?: number}> = ({y, at, tip, deep, note, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const wk = prog(t, at, at + 0.5, easeOut);
  const tk = prog(t, tip[0], tip[0] + 0.5, easeOut), dk = prog(t, deep[0], deep[0] + 1.0, easeOut), nk = t >= note[0] ? Math.min(1.08, sp(t, note[0], 9, 11)) : 0;
  const bob = Math.sin(t * 1.6) * 5;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, height: 760, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={960} height={760} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={250} width={960 * wk} height={510} rx={18} fill="#CFE3F7" />
      <path d={`M 0 ${250 + bob * 0.4} Q 120 ${238 + bob} 240 ${250} T 480 ${250} T 720 ${250} T 960 ${250}`} fill="none" stroke={AT_B} strokeWidth={6} opacity={wk} />
      <g transform={`translate(0 ${bob})`}>
        <path d="M 400 250 L 470 130 L 520 175 L 560 250 Z" fill="#fff" stroke={NBK} strokeWidth={5} opacity={tk} />
        <path d="M 400 254 L 560 254 L 760 420 L 700 640 L 300 700 L 190 470 Z" fill={NAVY} fillOpacity={0.85 * dk} stroke={NBK} strokeWidth={5} strokeOpacity={dk} />
      </g>
    </svg>
    <div style={{position: 'absolute', left: 560, top: 110, opacity: tk, transform: `translateX(${(1 - tk) * 40}px)`}}><span style={{...nb(AT_G, 5), padding: '8px 20px', fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: '#fff', display: 'inline-flex', gap: 10, alignItems: 'center', whiteSpace: 'nowrap'}}><Ico n="Bandage" size={34} c="#fff" />{tip[1]}</span></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', opacity: dk}}><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: '#fff', textShadow: `3px 3px 0 ${NBK}`}}>{deep[1]}</span></div>
    {nk > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', transform: `scale(${nk})`}}><span style={{...nb(AT_R, 6), padding: '10px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: '#fff', display: 'inline-flex', gap: 12, alignItems: 'center'}}><Ico n="Search" size={36} c="#fff" />{note[1]}</span></div>}
  </div>;
};
/* tableau des trois termes : signification, exemple, niveau de gravité */
const TriCompare: React.FC<{y: number; at: number; rows: [number, string, string, string, string, number][]; sweep: number; out?: number}> = ({y, at, rows, sweep, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k0 = Math.min(1.03, sp(t, at, 9, 12));
  const sk = prog(t, sweep, sweep + 1.2, easeOut);
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k0})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${NAVY}`, overflow: 'hidden'}}>
      <div style={{display: 'flex', background: NAVY, color: '#fff', fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, padding: '12px 0'}}>
        <div style={{width: 240, paddingLeft: 20}}>TERME</div><div style={{width: 360}}>SIGNIFICATION</div><div style={{flex: 1}}>EXEMPLE</div>
      </div>
      {rows.map(([ra, term, sig, ex, c, lv], i) => {
        const kk = prog(t, ra, ra + 0.45, easeOut);
        return <div key={i} style={{display: 'flex', alignItems: 'center', minHeight: 170, borderTop: '3px solid #111', opacity: Math.max(0.12, kk), transform: `translateX(${(1 - kk) * 60}px)`, background: kk > 0.5 ? `${c}14` : '#fff'}}>
          <div style={{width: 240, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10}}>
            <span style={{...nb(c, 5), padding: '6px 14px', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: '#fff', alignSelf: 'flex-start'}}>{term}</span>
            <div style={{display: 'flex', gap: 6}}>{[1, 2, 3].map((d) => <div key={d} style={{width: 34, height: 16, borderRadius: 8, border: `3px solid ${NBK}`, background: d <= lv && kk > 0.6 ? c : '#fff'}} />)}</div>
          </div>
          <div style={{width: 360, fontFamily: sansFont, fontWeight: 900, fontSize: 31, color: INK, lineHeight: 1.12, paddingRight: 14}}>{sig}</div>
          <div style={{flex: 1, fontFamily: sansFont, fontWeight: 700, fontSize: 28, color: '#3b4351', lineHeight: 1.15, paddingRight: 16}}>{ex}</div>
        </div>;
      })}
    </div>
    {sk > 0 && <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 14, opacity: sk}}>
      <div style={{flex: 1, height: 26, borderRadius: 13, border: `4px solid ${NBK}`, background: `linear-gradient(90deg, ${AT_G}, ${AT_Y}, ${AT_O}, ${AT_R})`, clipPath: `inset(0 ${(1 - sk) * 100}% 0 0)`}} />
      <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: INK}}>NIVEAUX DE GRAVITÉ</span>
    </div>}
  </div>;
};
/* les huit actions : deux phases, quatre tuiles chacune */
const ActionTrack: React.FC<{y: number; at: number; phases: [number, string, string][]; steps: [number, string, string][]; out?: number}> = ({y, at, phases, steps, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 9, opacity: atOut(t, out)}}>
    {phases.map(([pa, pl, pc], r) => {
      const pk = t >= pa ? Math.min(1.05, sp(t, pa, 9, 12)) : 0;
      return <div key={r} style={{marginBottom: 26}}>
        <div style={{display: 'inline-flex', ...nb(pk > 0 ? pc : '#fff', 5), borderColor: pk > 0 ? NBK : '#C9C3B3', padding: '6px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: pk > 0 ? '#fff' : '#C9C3B3', marginBottom: 14}}>{pl}</div>
        <div style={{display: 'flex', gap: 20}}>
          {steps.slice(r * 4, r * 4 + 4).map(([sa, sl, sic], i) => {
            const n = r * 4 + i + 1, on = t >= sa, k = on ? Math.min(1.08, sp(t, sa, 9, 11)) : 0;
            return <div key={i} style={{width: 210, height: 250, ...nb(on ? '#fff' : '#F1EEE6', 6), borderColor: on ? NBK : '#C9C3B3', boxShadow: on ? `6px 6px 0 ${pc}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '0 10px', transform: `scale(${on ? k : 0.95})`, position: 'relative'}}>
              <div style={{position: 'absolute', left: 10, top: 10, width: 42, height: 42, borderRadius: 21, background: on ? pc : '#C9C3B3', border: `3px solid ${NBK}`, color: '#fff', fontFamily: MONO, fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
              <div style={{opacity: on ? 1 : 0.25}}><Ico n={sic} size={64} c={on ? pc : '#9a9486'} /></div>
              <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: INK, textAlign: 'center', lineHeight: 1.08, opacity: on ? 1 : 0}}>{sl}</div>
            </div>;
          })}
        </div>
      </div>;
    })}
  </div>;
};
/* citation mot à mot, mots-clés surlignés */
const QuoteCard: React.FC<{y: number; at: number; words: [number, string][]; hl: string[]; out?: number}> = ({y, at, words, hl, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k0 = Math.min(1.03, sp(t, at, 9, 12));
  return <div style={{position: 'absolute', left: 80, top: y, width: 920, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k0})`}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `10px 10px 0 ${AT_B}`, padding: '70px 46px 40px', position: 'relative'}}>
      <div style={{position: 'absolute', left: 30, top: -30, fontFamily: 'Georgia, serif', fontWeight: 900, fontSize: 170, color: AT_B, lineHeight: 1}}>“</div>
      <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 52, color: INK, lineHeight: 1.3}}>
        {words.map(([wa, w], i) => {
          const o = prog(t, wa, wa + 0.25), h = hl.includes(w.replace(/[^\p{L}]/gu, '').toLowerCase()) ? prog(t, wa + 0.2, wa + 0.6, easeOut) : 0;
          return <span key={i} style={{opacity: Math.max(0.12, o), background: h ? `linear-gradient(transparent 55%, ${AT_Y} 55%)` : 'none', backgroundSize: `${h * 100}% 100%`, backgroundRepeat: 'no-repeat'}}>{w} </span>;
        })}
      </div>
    </div>
  </div>;
};
/* drapeau du Burkina Faso dessiné : deux bandes, étoile jaune */
const BfFlag: React.FC<{w: number}> = ({w}) => {
  const h = w * 2 / 3, cx = w / 2, cy = h / 2, R = h * 0.2;
  const pts = Array.from({length: 10}).map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.4 : R; return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; }).join(' ');
  return <svg width={w} height={h} style={{border: `4px solid ${NBK}`, borderRadius: 8, display: 'block'}}><rect width={w} height={h / 2} fill="#EF2B2D" /><rect y={h / 2} width={w} height={h / 2} fill="#009E49" /><polygon points={pts} fill="#FCD116" /></svg>;
};
/* l'exemple national : ce qui se vérifie, coché ligne à ligne */
const CountryCard: React.FC<{y: number; at: number; title: string; sub: string; rows: [number, string, string][]; out?: number}> = ({y, at, title, sub, rows, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12));
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 7), borderColor: NBK, boxShadow: `9px 9px 0 ${AT_T}`, overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 24px', background: '#F4F1E8', borderBottom: `4px solid ${NBK}`}}>
        <BfFlag w={150} />
        <div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 52, color: INK, lineHeight: 1}}>{title}</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 2, color: AT_T, marginTop: 8}}>{sub}</div></div>
      </div>
      {rows.map(([ra, l, ric], i) => {
        const kk = prog(t, ra, ra + 0.35, easeOut), ck = prog(t, ra + 0.3, ra + 0.7, easeOut);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 24px', borderTop: i ? '2px dashed #C9C3B3' : 'none', opacity: Math.max(0.15, kk), transform: `translateX(${(1 - kk) * 30}px)`}}>
          <Ico n={ric} size={38} c={AT_T} />
          <div style={{flex: 1, fontFamily: sansFont, fontWeight: 900, fontSize: 33, color: INK}}>{l}</div>
          <svg width={52} height={52}><rect x={4} y={4} width={44} height={44} rx={8} fill="#fff" stroke={NBK} strokeWidth={4} /><path d="M 12 27 L 22 37 L 40 14" fill="none" stroke={AT_G} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>
        </div>;
      })}
    </div>
  </div>;
};
/* la question finale : trois notions côte à côte, la réponse reste ouverte */
const TriQuestion: React.FC<{y: number; at: number; items: [number, string, string, string][]; out?: number}> = ({y, at, items, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const qk = Math.min(1.08, sp(t, at, 8, 10));
  const pulse = 1 + 0.06 * Math.sin(t * 5);
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{display: 'flex', justifyContent: 'center', marginBottom: 20}}><div style={{width: 170, height: 170, borderRadius: 85, ...nb(AT_Y, 8), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 130, color: INK, transform: `scale(${qk * pulse})`}}>?</div></div>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      {items.map(([ia, l, ic, c], i) => {
        const on = t >= ia, k = on ? Math.min(1.08, sp(t, ia, 9, 11)) : 0;
        return <React.Fragment key={i}>
          {i > 0 && <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: on ? INK : '#C9C3B3'}}>≠</div>}
          <div style={{width: 250, height: 290, flexShrink: 0, ...nb(on ? '#fff' : '#F1EEE6', 7), borderColor: on ? NBK : '#C9C3B3', boxShadow: on ? `7px 7px 0 ${c}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '0 12px', transform: `scale(${on ? k : 0.94})`}}>
            <div style={{opacity: on ? 1 : 0.2}}><Ico n={ic} size={78} c={on ? c : '#9a9486'} /></div>
            <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.05, opacity: on ? 1 : 0}}>{l}</div>
          </div>
        </React.Fragment>;
      })}
    </div>
  </div>;
};
/* ═════════════ « Documents du Manager QHSE » — chaque document cité s'anime ═════════════ */
/* rail de documents : la fiche entre en pivotant, s'anime selon sa nature, puis file se ranger dans le classeur (ou la pyramide) */
type DocE = {at: number; t: string; k: string; ic: string; sub?: string; m?: number[]; ml?: string[]; r?: string[]; tier?: number};
const cl01 = (v: number) => Math.max(0, Math.min(1, v));
const DxTick: React.FC<{q: number; s?: number; c?: string}> = ({q, s = 44, c = AT_G}) => <svg width={s} height={s} viewBox="0 0 52 52" style={{display: 'block', flexShrink: 0}}><rect x={4} y={4} width={44} height={44} rx={9} fill="#fff" stroke={NBK} strokeWidth={4} /><path d="M 12 27 L 22 37 L 40 14" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl01(q)} /></svg>;
const DxLn: React.FC<{x: number; y: number; w: number; q: number; c?: string; h?: number}> = ({x, y, w, q, c = '#DDD7C8', h = 12}) => <div style={{position: 'absolute', left: x, top: y, width: w * cl01(q), height: h, borderRadius: h / 2, background: c}} />;
const DxAb: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; s?: number; r?: number; z?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, s = 1, r = 0, z, style, children}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: cl01(o), transform: `scale(${s}) rotate(${r}deg)`, zIndex: z, ...style}}>{children}</div>;
const DxTag: React.FC<{x: number; y: number; l: string; c: string; q: number; fs?: number; ic?: string; dark?: boolean}> = ({x, y, l, c, q, fs = 18, ic, dark}) => q <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `scale(${Math.min(1.06, q)})`, transformOrigin: '0 50%', display: 'flex', alignItems: 'center', gap: 8, background: dark ? NBK : c, border: `3px solid ${NBK}`, borderRadius: 8, padding: '4px 12px', fontFamily: MONO, fontWeight: 800, fontSize: fs, letterSpacing: 2, color: '#fff', whiteSpace: 'nowrap', boxShadow: `4px 4px 0 ${NBK}`}}>{ic && <Ico n={ic} size={fs + 6} c="#fff" />}{l}</div>;
const DxBadge: React.FC<{x: number; y: number; n: string; s: number; c: string; q?: number; bg?: string; label?: string; lc?: string}> = ({x, y, n, s, c, q = 1, bg = '#fff', label, lc}) => q <= 0 ? null : <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${Math.min(1.1, q)})`}}>
  <div style={{width: s, height: s, borderRadius: s / 2, background: bg, border: `4px solid ${NBK}`, boxShadow: `4px 4px 0 ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><Ico n={n} size={s * 0.5} c={bg === '#fff' ? c : '#fff'} /></div>
  {label && <div style={{marginTop: 6, fontFamily: sansFont, fontWeight: 900, fontSize: 19, color: lc || INK, textAlign: 'center', lineHeight: 1.05, width: s + 90}}>{label}</div>}
</div>;
const DxStamp: React.FC<{x: number; y: number; l: string; c: string; at: number; t: number; fs?: number; rot?: number}> = ({x, y, l, c, at, t, fs = 40, rot = -10}) => {
  if (t < at) return null;
  const q = prog(t, at, at + 0.2, easeIn);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${lerp(2.3, 1, q)})`, opacity: Math.min(1, q * 1.5), border: `7px double ${c}`, borderRadius: 12, padding: '4px 16px', fontFamily: sansFont, fontWeight: 900, fontSize: fs, letterSpacing: 2, color: c, background: 'rgba(255,255,255,0.82)', whiteSpace: 'nowrap', zIndex: 5}}>{l}</div>;
};
const DX_STAMP: Record<string, [string, number]> = {sign: ['VALIDÉE', 2.6], proof: ['PREUVE', 1.7], permit: ['AUTORISÉ', 2.0], scale: ['CONFORME', 2.2], recall: ['RAPPEL', 1.6], chain: ['TRACÉ', 2.2], permit2: ['AUTORISÉS', 2.3]};
/* corps animé de chaque document : 800 × 380 */
const DocBody: React.FC<{e: DocE; c: string}> = ({e, c}) => {
  const t = useT();
  const s0 = e.at + 0.35, m = e.m || [], ml = e.ml || [], r = e.r || [];
  const P = (a: number, d = 0.45) => prog(t, a, a + d, easeOut);
  const K = (a: number) => (t < a ? 0 : Math.min(1.08, sp(t, a, 9, 11)));
  const mm = (i: number, d: number) => (m[i] !== undefined ? m[i] : s0 + d);
  const st = DX_STAMP[e.k];
  const stamp = st ? <DxStamp x={640} y={300} l={st[0]} c={e.k === 'recall' ? AT_R : AT_G} at={e.at + st[1]} t={t} /> : null;
  const loop = (period: number) => ((t - s0) % period + period) % period / period;
  let body: React.ReactNode = null;
  switch (e.k) {
    case 'sign': {
      body = <>
        <DxTag x={0} y={0} l="ENGAGEMENTS" c={c} q={K(mm(0, 0.2))} ic="Flag" />
        {[760, 700, 740, 610, 720, 520].map((w, i) => <DxLn key={i} x={0} y={66 + i * 30} w={w} q={P(s0 + 0.2 + i * 0.22, 0.5)} c={i === 0 ? `${c}66` : '#DDD7C8'} />)}
        <svg width={420} height={130} style={{position: 'absolute', left: 30, top: 250}}>
          <path d="M 10 80 C 40 10, 70 110, 100 55 S 150 20, 175 70 S 235 95, 262 42 S 330 60, 360 78" fill="none" stroke={NBK} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(mm(1, 1.4), 0.9)} />
          <line x1={0} y1={100} x2={400} y2={100} stroke="#9a9486" strokeWidth={3} strokeDasharray="8 6" />
          <text x={0} y={124} fontFamily={MONO} fontWeight={800} fontSize={17} fill={c} opacity={P(mm(1, 1.4))}>LA DIRECTION</text>
        </svg>
        <DxAb x={340} y={244} o={P(mm(1, 1.4))} r={-20 + 20 * P(mm(1, 1.4), 0.9)} style={{transform: `translate(${300 * P(mm(1, 1.4), 0.9)}px, ${-10 * Math.sin(P(mm(1, 1.4), 0.9) * 12)}px)`}}><Ico n="PenLine" size={54} c={NBK} /></DxAb>
      </>;
      break;
    }
    case 'book': {
      const o = P(s0, 0.7), f = loop(1.4);
      body = <>
        <div style={{position: 'absolute', left: 400, top: 20, width: 360 * o, height: 300, background: '#FFFDF6', border: `4px solid ${NBK}`, borderLeft: 'none', borderRadius: '0 14px 14px 0', overflow: 'hidden'}}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <DxLn key={i} x={26} y={30 + i * 36} w={280 - (i % 3) * 50} q={P(s0 + 0.6 + i * 0.12)} />)}</div>
        <div style={{position: 'absolute', left: 400 - 360 * o, top: 20, width: 360 * o, height: 300, background: '#FFFDF6', border: `4px solid ${NBK}`, borderRight: 'none', borderRadius: '14px 0 0 14px', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 26, top: 24, fontFamily: MONO, fontWeight: 800, fontSize: 18, color: c, letterSpacing: 2, opacity: P(s0 + 0.5)}}>SOMMAIRE</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 26, top: 70 + i * 44, display: 'flex', alignItems: 'center', gap: 10, opacity: P(s0 + 0.7 + i * 0.15)}}><div style={{width: 26, height: 26, borderRadius: 13, background: [AT_B, AT_R, AT_V, AT_G, AT_O][i], border: `3px solid ${NBK}`}} /><div style={{width: 200 - i * 18, height: 12, borderRadius: 6, background: '#DDD7C8'}} /></div>)}
        </div>
        {o > 0.95 && <div style={{position: 'absolute', left: 400, top: 20, width: 340, height: 300, transformOrigin: '0 50%', transform: `perspective(1200px) rotateY(${-180 * f}deg)`, background: f < 0.5 ? '#FFF6E0' : '#F1EEE6', border: `4px solid ${NBK}`, borderRadius: 12, opacity: t > s0 + 1.2 ? 0.95 : 0}} />}
        <div style={{position: 'absolute', left: 394, top: 14, width: 12, height: 312, background: NBK, borderRadius: 6}} />
        <DxTag x={240} y={340} l="ORGANISATION GLOBALE DU SYSTÈME" c={c} q={K(s0 + 1.0)} fs={16} />
      </>;
      break;
    }
    case 'map': {
      const rows: [string, number, string][] = [['MANAGEMENT', 3, AT_B], ['RÉALISATION', 4, c], ['SUPPORT', 3, AT_T]];
      const dot = loop(1.6);
      body = <>{rows.map(([l, n, rc], i) => {
        const q = P(s0 + i * 0.35, 0.5);
        return <div key={i} style={{position: 'absolute', left: 0, top: i * 124, width: 800, height: 104, opacity: q, transform: `translateX(${(1 - q) * -60}px)`}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 170, height: 104, background: rc, border: `4px solid ${NBK}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 16, color: '#fff', letterSpacing: 1}}>{l}</div>
          {Array.from({length: n}).map((_, j) => { const w = (600 - (n - 1) * 14) / n, kk = K(s0 + 0.3 + i * 0.35 + j * 0.12); return <div key={j} style={{position: 'absolute', left: 190 + j * (w + 14), top: 14, width: w, height: 76, background: '#fff', border: `4px solid ${NBK}`, borderRadius: i === 1 ? 0 : 12, clipPath: i === 1 ? 'polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%, 12% 50%)' : undefined, transform: `scale(${kk})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: '50%', height: 12, borderRadius: 6, background: `${rc}88`}} /></div>; })}
          {i === 1 && t > s0 + 1.2 && <div style={{position: 'absolute', left: 190 + dot * 590, top: 40, width: 24, height: 24, borderRadius: 12, background: AT_Y, border: `3px solid ${NBK}`}} />}
        </div>;
      })}</>;
      break;
    }
    case 'fields': {
      body = <>{ml.map((l, i) => {
        const a = mm(i, 0.5 + i * 0.6), q = K(a), w = P(a + 0.1, 0.8);
        return <div key={i} style={{position: 'absolute', left: 0, top: 10 + i * (ml.length > 2 ? 118 : 150), width: 800, height: 98, ...nb(q > 0 ? '#fff' : '#F5F3EC', 5), borderColor: q > 0 ? NBK : '#C9C3B3', boxShadow: q > 0 ? `6px 6px 0 ${c}` : 'none', display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', transform: `scale(${q > 0 ? Math.min(1.04, q) : 0.97})`}}>
          <div style={{width: 64, height: 64, borderRadius: 32, background: q > 0 ? c : '#C9C3B3', border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={r[i] || 'PenLine'} size={34} c="#fff" /></div>
          <div style={{width: 250, fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: q > 0 ? INK : '#B8B2A3'}}>{l}</div>
          <div style={{flex: 1, height: 44, borderBottom: `3px dashed #9a9486`, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: 14, width: `${w * 92}%`, height: 14, borderRadius: 7, background: `${c}77`}} />{w > 0 && w < 1 && <div style={{position: 'absolute', left: `${w * 92}%`, top: 4, width: 4, height: 34, background: NBK}} />}</div>
          <DxTick q={P(a + 0.8, 0.35)} />
        </div>;
      })}</>;
      break;
    }
    case 'flow': {
      const nodes: [number, number, string][] = [[40, 150, 'oval'], [220, 150, 'rect'], [400, 150, 'diamond'], [580, 60, 'rect'], [580, 240, 'rect'], [740, 150, 'oval']];
      const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]];
      const tok = loop(2.4);
      body = <>
        <svg width={800} height={340} style={{position: 'absolute', left: 0, top: 0}}>
          {edges.map(([a, b], i) => { const [x1, y1] = nodes[a], [x2, y2] = nodes[b]; return <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={NBK} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 0.3 + i * 0.18, 0.4)} />; })}
          {t > s0 + 1.6 && (() => { const seg = Math.floor(tok * 3), u = tok * 3 - seg; const path = [[0, 1], [1, 2], [2, 3], [3, 5]][Math.min(3, seg + (seg >= 2 ? 1 : 0))] || [0, 1]; const [x1, y1] = nodes[path[0]], [x2, y2] = nodes[path[1]]; return <circle cx={lerp(x1, x2, u)} cy={lerp(y1, y2, u)} r={13} fill={AT_Y} stroke={NBK} strokeWidth={3} />; })()}
        </svg>
        {nodes.map(([x, y, sh], i) => { const q = K(s0 + i * 0.18); const w = sh === 'oval' ? 90 : sh === 'diamond' ? 96 : 130, h = sh === 'diamond' ? 96 : 66; return <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, background: sh === 'diamond' ? AT_Y : i === 0 || i === 5 ? c : '#fff', border: `4px solid ${NBK}`, borderRadius: sh === 'oval' ? 40 : 10, transform: `scale(${q}) rotate(${sh === 'diamond' ? 45 : 0}deg)`, boxShadow: `4px 4px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{sh === 'rect' && <div style={{width: 70, height: 10, borderRadius: 5, background: `${c}88`}} />}</div>; })}
        {m[0] !== undefined && <DxTag x={190} y={330} l="LES MODALITÉS D'ORGANISATION" c={c} q={K(m[0])} fs={16} />}
      </>;
      break;
    }
    case 'steps': {
      const n = 5, a0 = mm(0, 0.4);
      const cur = Math.min(n - 1, Math.max(0, Math.floor((t - a0) / 0.42)));
      body = <>{Array.from({length: n}).map((_, i) => { const a = a0 + i * 0.42, q = P(s0 + i * 0.12); return <div key={i} style={{position: 'absolute', left: 60, top: 6 + i * 70, width: 700, height: 58, display: 'flex', alignItems: 'center', gap: 16, opacity: q, transform: `translateX(${(1 - q) * 40}px)`}}>
          <div style={{width: 50, height: 50, borderRadius: 25, background: t >= a ? c : '#fff', border: `4px solid ${NBK}`, color: t >= a ? '#fff' : INK, fontFamily: MONO, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
          <div style={{flex: 1, height: 14, borderRadius: 7, background: t >= a ? `${c}66` : '#DDD7C8'}} />
          <DxTick q={P(a + 0.15, 0.3)} s={46} />
        </div>; })}
        {t >= a0 && <DxAb x={0} y={10 + cur * 70}><Ico n="Pointer" size={46} c={NBK} /></DxAb>}
      </>;
      break;
    }
    case 'proof': {
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 440, height: 360, ...nb('#FFFDF6', 5), borderColor: NBK}}>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 24, top: 24 + i * 58, display: 'flex', alignItems: 'center', gap: 14}}><DxTick q={P(s0 + 0.2 + i * 0.22, 0.3)} s={40} /><div style={{width: 300 - (i % 2) * 70, height: 12, borderRadius: 6, background: '#DDD7C8'}} /></div>)}
          <svg width={300} height={60} style={{position: 'absolute', left: 120, top: 300}}><path d="M 5 40 C 30 5, 50 55, 80 25 S 130 15, 150 40 S 200 50, 230 20" fill="none" stroke={NBK} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 1.2, 0.5)} /></svg>
        </div>
        <DxAb x={520} y={30} o={P(s0 + 0.4)} s={1 + 0.05 * Math.sin((t - s0) * 3)}><Ico n="Search" size={150} c={c} /></DxAb>
        <DxTag x={480} y={200} l="LORS D'UN AUDIT" c={c} q={K(s0 + 0.8)} fs={18} ic="ClipboardCheck" />
      </>;
      break;
    }
    case 'gantt': {
      const cols: [string, number][] = [['ACTION', 0], ['RESPONSABLE', mm(1, 1.2)], ['DÉLAI', mm(0, 0.8)]];
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 46, display: 'flex', gap: 10}}>{cols.map(([l, a], i) => { const hl = a > 0 && t >= a && t < a + 1.6; return <div key={i} style={{width: [300, 200, 270][i], background: hl ? AT_Y : c, border: `3px solid ${NBK}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 17, color: hl ? NBK : '#fff', transform: `scale(${hl ? 1.06 : 1})`}}>{l}</div>; })}</div>
        {[0, 1, 2, 3].map((i) => { const q = P(s0 + 0.2 + i * 0.2); const bw = P(s0 + 0.5 + i * 0.2, 0.7); const x0 = [0, 40, 90, 150][i], w = [120, 150, 110, 100][i]; return <div key={i} style={{position: 'absolute', left: 0, top: 64 + i * 72, width: 800, height: 60, display: 'flex', gap: 10, opacity: q}}>
          <div style={{width: 300, display: 'flex', alignItems: 'center', gap: 10}}><div style={{width: 30, height: 30, borderRadius: 6, background: `${c}`, border: `3px solid ${NBK}`, color: '#fff', fontFamily: MONO, fontWeight: 800, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div><div style={{width: 230 - i * 20, height: 12, borderRadius: 6, background: '#DDD7C8'}} /></div>
          <div style={{width: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 48, height: 48, borderRadius: 24, background: ['#FFD9B3', '#C9E4FF', '#D7F5E3', '#F3D1F4'][i], border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${K(mm(1, 1.2) + i * 0.1)})`}}><Ico n="UserRound" size={30} c={NBK} /></div></div>
          <div style={{width: 270, position: 'relative', borderLeft: `2px dashed #C9C3B3`}}><div style={{position: 'absolute', left: x0, top: 16, width: w * bw, height: 28, borderRadius: 8, background: c, border: `3px solid ${NBK}`}} />{t >= mm(0, 0.8) + 0.2 && <div style={{position: 'absolute', left: x0 + w - 6, top: 6, width: 4, height: 48, background: AT_R, opacity: P(mm(0, 0.8) + 0.2 + i * 0.1)}} />}</div>
        </div>; })}
      </>;
      break;
    }
    case 'risk': {
      const rows = r.length ? r : ['Flame', 'Zap', 'Footprints', 'Volume2'];
      const lv = [AT_R, AT_O, AT_Y, AT_G];
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 44, display: 'flex', gap: 10}}>{[['DANGER', 140], ['SITUATION', 360], ['RECENSER', 130], ['ÉVALUER', 130]].map(([l, w], i) => { const hl = (i === 2 && t >= mm(0, 0.6) && t < mm(0, 0.6) + 1.2) || (i === 3 && t >= mm(1, 1.2) && t < mm(1, 1.2) + 1.4); return <div key={i} style={{width: w as number, background: hl ? AT_Y : c, border: `3px solid ${NBK}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 16, color: hl ? NBK : '#fff'}}>{l}</div>; })}</div>
        {rows.map((ic, i) => { const q = P(s0 + 0.15 + i * 0.18); return <div key={i} style={{position: 'absolute', left: 0, top: 58 + i * 76, width: 800, height: 64, display: 'flex', gap: 10, alignItems: 'center', opacity: q, transform: `translateY(${(1 - q) * 20}px)`}}>
          <div style={{width: 140, display: 'flex', justifyContent: 'center'}}><div style={{width: 56, height: 56, borderRadius: 12, background: '#fff', border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={34} c={c} /></div></div>
          <div style={{width: 360}}><div style={{width: 300 - i * 30, height: 12, borderRadius: 6, background: '#DDD7C8'}} /></div>
          <div style={{width: 130, display: 'flex', justifyContent: 'center'}}><DxTick q={P(mm(0, 0.6) + i * 0.15, 0.3)} s={42} /></div>
          <div style={{width: 130, display: 'flex', justifyContent: 'center'}}><div style={{width: 40, height: 40, borderRadius: 20, background: lv[(i * 3 + 1) % 4], border: `3px solid ${NBK}`, transform: `scale(${K(mm(1, 1.2) + i * 0.18)})`}} /></div>
        </div>; })}
      </>;
      break;
    }
    case 'matrix': {
      const zc = (a: number, b: number) => { const v = (a + 1) * (b + 1); return v <= 3 ? AT_G : v <= 7 ? AT_Y : v <= 11 ? AT_O : AT_R; };
      const pins: [number, number, number][] = [[3, 3, 1], [2, 1, 2], [0, 1, 3]];
      const hq = P(mm(0, 1.4), 0.8);
      body = <>
        <div style={{position: 'absolute', left: 40, top: 0, width: 360, height: 360}}>
          {Array.from({length: 16}).map((_, k) => { const a = k % 4, b = 3 - Math.floor(k / 4); const q = K(s0 + (a + (3 - b)) * 0.09); return <div key={k} style={{position: 'absolute', left: a * 88, top: (3 - b) * 88, width: 82, height: 82, background: zc(a, b), border: `3px solid ${NBK}`, borderRadius: 8, transform: `scale(${q})`}} />; })}
          {pins.map(([a, b, n], i) => { const q = K(s0 + 1.0 + i * 0.25); const tx = lerp(a * 88 + 41, 470, hq), ty = lerp((3 - b) * 88 + 41, 50 + (n - 1) * 100, hq); return <div key={i} style={{position: 'absolute', left: tx - 26, top: ty - 26, width: 52, height: 52, borderRadius: 26, background: '#fff', border: `4px solid ${NBK}`, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q})`, boxShadow: `3px 3px 0 ${NBK}`}}>{n}</div>; })}
        </div>
        {hq > 0 && [0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 560, top: 30 + i * 100, width: 230, height: 40, borderRadius: 8, background: [AT_R, AT_O, AT_Y][i], border: `3px solid ${NBK}`, opacity: hq, transform: `scaleX(${hq})`, transformOrigin: '0 50%'}} />)}
        <DxTag x={520} y={330} l="HIÉRARCHISER" c={c} q={K(mm(0, 1.4))} ic="ListOrdered" />
      </>;
      break;
    }
    case 'coact': {
      const j = P(s0 + 0.2, 1.0);
      body = <>
        <svg width={800} height={340} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={lerp(160, 300, j)} cy={170} r={150} fill={`${c}33`} stroke={NBK} strokeWidth={5} />
          <circle cx={lerp(640, 500, j)} cy={170} r={150} fill={`${AT_B}33`} stroke={NBK} strokeWidth={5} />
        </svg>
        <DxAb x={lerp(90, 220, j)} y={130} w={160} style={{textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: INK}}><Ico n="Factory" size={44} c={c} /><div>Votre site</div></DxAb>
        <DxAb x={lerp(560, 430, j)} y={130} w={160} style={{textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: INK}}><Ico n="Truck" size={44} c={AT_B} /><div>Entreprises extérieures</div></DxAb>
        <DxBadge x={400} y={110} n="Handshake" s={86} c={c} q={K(mm(0, 1.3))} />
        <DxTag x={300} y={300} l="COACTIVITÉ" c={AT_O} q={K(mm(0, 1.3) + 0.2)} fs={20} />
      </>;
      break;
    }
    case 'permit': {
      const fire = e.ic === 'Flame';
      const fl = 1 + 0.08 * Math.sin((t - s0) * 16);
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 470, height: 360, ...nb('#FFFDF6', 5), borderColor: NBK}}>
          <div style={{position: 'absolute', left: 20, top: 18, fontFamily: MONO, fontWeight: 800, fontSize: 18, letterSpacing: 2, color: c}}>{fire ? 'PERMIS DE FEU' : 'PERMIS DE TRAVAIL'}</div>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 20, top: 66 + i * 52, display: 'flex', alignItems: 'center', gap: 12}}><DxTick q={P(s0 + 0.3 + i * 0.2, 0.3)} s={38} /><div style={{width: 300 - i * 40, height: 12, borderRadius: 6, background: '#DDD7C8'}} /></div>)}
          <svg width={260} height={60} style={{position: 'absolute', left: 190, top: 284}}><path d="M 5 40 C 30 5, 50 55, 80 25 S 130 15, 150 40 S 200 50, 240 20" fill="none" stroke={NBK} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 1.1, 0.5)} /></svg>
        </div>
        <DxBadge x={650} y={110} n={fire ? 'Flame' : 'HardHat'} s={150} c={fire ? AT_R : c} bg={fire ? AT_R : '#fff'} q={K(s0 + 0.2) * (fire ? fl : 1)} />
        {fire && <DxBadge x={650} y={290} n="FireExtinguisher" s={90} c={AT_R} q={K(s0 + 0.8)} />}
        {fire && m[0] !== undefined && <DxTag x={510} y={210} l="INCENDIE" c={AT_R} q={K(m[0])} ic="TriangleAlert" />}
        {!fire && <DxTag x={520} y={240} l="OPÉRATIONS CRITIQUES" c={c} q={K(s0 + 0.9)} fs={16} />}
      </>;
      break;
    }
    case 'permit2': {
      body = <>{[['PERMIS DE FOUILLE', 'Shovel', e.at + 0.2], ['TRAVAIL EN HAUTEUR', 'ArrowUpFromLine', mm(0, 0.8)]].map(([l, ic, a], i) => { const q = K(a as number); return <div key={i} style={{position: 'absolute', left: i * 410, top: 10, width: 380, height: 330, ...nb('#FFFDF6', 5), borderColor: NBK, boxShadow: `7px 7px 0 ${c}`, transform: `scale(${q}) rotate(${(i ? 3 : -3)}deg)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 18, color: c, letterSpacing: 2}}>{l as string}</div>
        <div style={{position: 'absolute', left: 140, top: 60}}><Ico n={ic as string} size={100} c={c} /></div>
        {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: 30, top: 186 + k * 44, display: 'flex', alignItems: 'center', gap: 10}}><DxTick q={P((a as number) + 0.3 + k * 0.15, 0.3)} s={34} /><div style={{width: 220 - k * 40, height: 10, borderRadius: 5, background: '#DDD7C8'}} /></div>)}
      </div>; })}</>;
      break;
    }
    case 'ledger': {
      const ic = e.ic;
      body = <>
        <div style={{position: 'absolute', left: 20, top: 0, width: 760, height: 360, ...nb('#FFFDF6', 5), borderColor: NBK, backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 51px, #E4DFD2 51px 54px)'}}>
          <div style={{position: 'absolute', left: 90, top: 0, bottom: 0, width: 3, background: `${AT_R}88`}} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const a = s0 + 0.15 + i * 0.3, w = P(a, 0.45); return <div key={i} style={{position: 'absolute', left: 18, top: 10 + i * 54, width: 720, height: 40, display: 'flex', alignItems: 'center', gap: 22, opacity: w > 0 ? 1 : 0}}>
            <div style={{width: 52, height: 36, borderRadius: 6, background: c, border: `3px solid ${NBK}`, color: '#fff', fontFamily: MONO, fontWeight: 800, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{String(i + 1).padStart(2, '0')}</div>
            <Ico n={ic} size={30} c={c} />
            <div style={{width: (420 - (i % 3) * 70) * w, height: 12, borderRadius: 6, background: '#BDB6A6'}} />
            <div style={{marginLeft: 'auto'}}><DxTick q={P(a + 0.35, 0.25)} s={36} /></div>
          </div>; })}
        </div>
        <DxAb x={30 + 400 * P(s0 + 0.15, 1.8)} y={-20 + 54 * Math.min(5, Math.floor((t - s0 - 0.15) / 0.3))} o={t < s0 + 2.2 ? 1 : 1 - P(s0 + 2.2)}><Ico n="PenLine" size={46} c={NBK} /></DxAb>
      </>;
      break;
    }
    case 'investigate': {
      const a1 = mm(0, 0.8), a2 = mm(1, 1.8), sw = loop(1.8);
      const causes = [60, 170, 280];
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          {causes.map((y, i) => <path key={i} d={`M 600 170 L 430 ${y}`} stroke={NBK} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 0.4 + i * 0.15)} />)}
          {[[60, 0], [280, 2]].map(([y, i]) => <path key={i} d={`M 330 ${y} L 230 ${y}`} stroke={AT_R} strokeWidth={5} strokeDasharray="10 8" opacity={P(a1 + i * 0.2)} />)}
        </svg>
        <DxAb x={600} y={130} w={190} h={80} s={K(s0)} style={{...nb(AT_R, 5), borderColor: NBK, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8}}><Ico n="Zap" size={30} c="#fff" />Accident</DxAb>
        {causes.map((y, i) => <DxAb key={i} x={330} y={y - 30} w={100} h={60} s={K(s0 + 0.5 + i * 0.15)} style={{...nb('#fff', 4), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 18}}>CAUSE</DxAb>)}
        {[[60, 0], [280, 2]].map(([y, i]) => <DxAb key={i} x={80} y={y - 34} w={150} h={68} s={K(a1 + i * 0.2)} style={{...nb('#FFE3E3', 4), borderColor: AT_R, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 16, color: AT_R, textAlign: 'center'}}>CAUSE PROFONDE</DxAb>)}
        {[[60, 0], [280, 2]].map(([y, i]) => <DxBadge key={`s${i}`} x={40} y={y} n="ShieldCheck" s={64} c={AT_G} bg={AT_G} q={K(a2 + i * 0.25)} />)}
        {t < a2 + 0.5 && <DxAb x={200 + 380 * Math.abs(Math.sin(sw * Math.PI))} y={110 + 60 * Math.sin(sw * Math.PI * 2)} o={P(s0 + 0.6)}><Ico n="Search" size={80} c={c} /></DxAb>}
        {m[1] !== undefined && <DxTag x={140} y={326} l="MESURES CORRECTIVES" c={AT_G} q={K(a2 + 0.3)} fs={16} />}
      </>;
      break;
    }
    case 'evac': {
      const pth = 'M 110 290 L 110 190 L 380 190 L 380 80 L 700 80';
      const run = P(s0 + 0.8, 2.6);
      const pt = run < 0.25 ? [110, lerp(290, 190, run / 0.25)] : run < 0.6 ? [lerp(110, 380, (run - 0.25) / 0.35), 190] : run < 0.75 ? [380, lerp(190, 80, (run - 0.6) / 0.15)] : [lerp(380, 700, (run - 0.75) / 0.25), 80];
      const blink = Math.sin((t - s0) * 12) > 0;
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 360, background: '#F4F7FB', border: `5px solid ${NBK}`, borderRadius: 14}}>
          {[[0, 120, 250, 5], [250, 0, 5, 140], [500, 140, 5, 220], [250, 240, 300, 5]].map(([x, y, w, h], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, background: NBK, opacity: P(s0 + i * 0.1)}} />)}
        </div>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d={pth} fill="none" stroke={AT_G} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 0.3, 0.9)} opacity={0.8} />
          {run > 0 && <circle cx={pt[0]} cy={pt[1]} r={18} fill="#fff" stroke={NBK} strokeWidth={4} />}</svg>
        <DxAb x={700} y={40} w={92} h={84} s={K(s0 + 0.6)} style={{background: AT_G, border: `4px solid ${NBK}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="DoorOpen" size={52} c="#fff" /></DxAb>
        <DxAb x={40} y={20} o={P(s0 + 0.2) * (blink ? 1 : 0.35)}><Ico n="Siren" size={60} c={AT_R} /></DxAb>
        <DxTag x={540} y={300} l="ÉVACUATION" c={AT_G} q={K(mm(0, 0.9))} ic="Footprints" />
      </>;
      break;
    }
    case 'twocol': {
      const rows = r.length ? r : ['HardHat', 'Glasses', 'Hand', 'Footprints'];
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 46, display: 'flex', gap: 10}}>{['', ...ml].map((l, i) => { const a = i ? mm(i - 1, 0.6 + i * 0.8) : 0, hl = i > 0 && t >= a && t < a + 1.4; return <div key={i} style={{width: i ? 300 : 170, background: i ? (hl ? AT_Y : c) : 'transparent', border: i ? `3px solid ${NBK}` : 'none', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 17, color: hl ? NBK : '#fff', letterSpacing: 1, transform: `scale(${hl ? 1.06 : 1})`}}>{l.toUpperCase()}</div>; })}</div>
        {rows.map((ic, i) => { const q = P(s0 + 0.1 + i * 0.15); return <div key={i} style={{position: 'absolute', left: 0, top: 60 + i * 74, width: 800, height: 64, display: 'flex', gap: 10, alignItems: 'center', opacity: q}}>
          <div style={{width: 170, display: 'flex', justifyContent: 'center'}}><div style={{width: 60, height: 60, borderRadius: 30, background: '#fff', border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={36} c={c} /></div></div>
          {ml.map((_, j) => { const a = mm(j, 0.6 + (j + 1) * 0.8) + i * 0.14; return <div key={j} style={{width: 300, display: 'flex', justifyContent: 'center'}}>{j === 0 ? <DxTick q={P(a, 0.3)} s={44} /> : <div style={{transform: `rotate(${360 * P(a, 0.6)}deg) scale(${K(a)})`}}><Ico n={ic === 'Thermometer' || ic === 'Eye' || ic === 'Ruler' || ic === 'Scale' ? 'CalendarClock' : 'RefreshCw'} size={42} c={c} /></div>}</div>; })}
        </div>; })}
      </>;
      break;
    }
    case 'checks': {
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 420, height: 360, ...nb('#FFFDF6', 5), borderColor: NBK}}>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 20, top: 22 + i * 64, display: 'flex', alignItems: 'center', gap: 14}}><DxTick q={P(s0 + 0.2 + i * 0.2, 0.3)} s={44} /><div style={{width: 260 - (i % 2) * 60, height: 12, borderRadius: 6, background: '#DDD7C8'}} /></div>)}
        </div>
        {[0, 1, 2, 3].map((i) => { const u = ((t - s0 - 0.6 - i * 0.35) % 1.4 + 1.4) % 1.4 / 1.4; return t > s0 + 0.6 + i * 0.35 ? <div key={i} style={{position: 'absolute', left: 470 + i * 40, top: lerp(280, 40, u), width: 40, height: 30, borderRadius: 6, background: c, border: `3px solid ${NBK}`, opacity: 1 - u * 0.6}} /> : null; })}
        <DxBadge x={680} y={90} n="Database" s={120} c={c} q={K(s0 + 0.4)} />
        <DxTag x={470} y={300} l="DONNÉES REMONTÉES" c={c} q={K(s0 + 0.9)} fs={16} ic="ArrowUp" />
      </>;
      break;
    }
    case 'nc': {
      const a1 = mm(0, 1.0), mv = (t - s0) * 140;
      body = <>
        <div style={{position: 'absolute', left: 0, top: 220, width: 800, height: 30, background: '#5d6675', border: `4px solid ${NBK}`, borderRadius: 15, backgroundImage: 'repeating-linear-gradient(90deg, #5d6675 0 30px, #79828f 30px 60px)', backgroundPositionX: -mv}} />
        {[0, 1, 2, 3, 4].map((i) => { const bad = i === 2; const x = ((i * 170 + mv) % 850) - 50; const stop = bad && t >= a1 - 0.4; const xb = stop ? 360 : x; return <div key={i} style={{position: 'absolute', left: xb, top: 140, width: 84, height: 84, background: bad && t >= a1 - 0.4 ? AT_R : '#E0B97A', border: `4px solid ${NBK}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${bad && t >= a1 - 0.4 ? 1.15 : 1})`}}>{bad && t >= a1 - 0.4 ? <Ico n="CircleX" size={50} c="#fff" /> : <Ico n="Package" size={44} c={NBK} />}</div>; })}
        <DxTag x={310} y={40} l="ÉCART" c={AT_R} q={K(a1)} fs={26} ic="Flag" />
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d="M 402 140 C 402 100, 600 100, 640 60" fill="none" stroke={AT_R} strokeWidth={4} strokeDasharray="8 6" opacity={P(a1 + 0.3)} /></svg>
        <DxAb x={620} y={0} w={170} h={120} s={K(a1 + 0.5)} style={{...nb('#fff', 4), borderColor: NBK, boxShadow: `5px 5px 0 ${AT_R}`, padding: 12}}><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 14, color: AT_R}}>FICHE NC</div>{[0, 1, 2].map((k) => <div key={k} style={{marginTop: 10, width: 120 - k * 20, height: 9, borderRadius: 5, background: '#DDD7C8'}} />)}</DxAb>
        <DxTag x={220} y={300} l="DÛMENT DOCUMENTÉ" c={c} q={K(a1 + 0.9)} fs={16} />
      </>;
      break;
    }
    case 'audit': {
      const sw = loop(2.2);
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 520, height: 360, ...nb('#FFFDF6', 5), borderColor: NBK}}>
          {[0, 1, 2, 3, 4].map((i) => { const a = s0 + 0.3 + i * 0.3; const res = [AT_G, AT_G, AT_O, AT_G, AT_R][i]; return <div key={i} style={{position: 'absolute', left: 22, top: 22 + i * 64, display: 'flex', alignItems: 'center', gap: 16, width: 470}}><div style={{width: 300 - (i % 2) * 70, height: 12, borderRadius: 6, background: '#DDD7C8'}} /><div style={{marginLeft: 'auto', width: 40, height: 40, borderRadius: 20, background: res, border: `3px solid ${NBK}`, transform: `scale(${K(a)})`}} /></div>; })}
        </div>
        <DxAb x={60 + 340 * sw} y={40 + 200 * Math.abs(Math.sin(sw * Math.PI * 1.5))} o={P(s0 + 0.2)}><Ico n="Search" size={90} c={c} /></DxAb>
        <DxBadge x={680} y={120} n="FileSearch" s={130} c={c} q={K(s0 + 0.5)} />
        <DxTag x={560} y={260} l="CONSTATS" c={c} q={K(s0 + 1.2)} fs={18} />
        <DxTag x={560} y={310} l="CONCLUSIONS" c={NBK} dark q={K(s0 + 1.6)} fs={18} />
      </>;
      break;
    }
    case 'capa': {
      const steps: [string, string, string][] = [['NON-CONFORMITÉ', 'CircleAlert', AT_R], ['ACTION', 'Wrench', AT_O], ['TRAITÉE', 'CircleCheck', AT_G]];
      const sp2 = P(s0 + 1.2, 1.0);
      body = <>
        {steps.map(([l, ic, sc], i) => <DxBadge key={i} x={130 + i * 270} y={120} n={ic} s={140} c={sc} bg={sc} q={K(s0 + i * 0.4)} label={l} lc={sc} />)}
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 1].map((i) => <path key={i} d={`M ${210 + i * 270} 120 L ${320 + i * 270} 120`} stroke={NBK} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 0.3 + i * 0.4)} />)}
          <path d="M 670 240 C 640 340, 160 340, 130 240" fill="none" stroke={c} strokeWidth={7} strokeDasharray="14 10" pathLength={1} strokeDashoffset={1 - sp2} />
          {sp2 >= 1 && <path d="M 116 256 L 130 236 L 146 258" fill="none" stroke={c} strokeWidth={7} />}
        </svg>
        <DxTag x={250} y={316} l="AMÉLIORATION CONTINUE" c={c} q={K(s0 + 2.0)} fs={16} ic="RefreshCw" />
      </>;
      break;
    }
    case 'bubble': {
      const st2: [string, number][] = [['ENREGISTRÉE', s0 + 1.0], ['SUIVIE', mm(0, 1.6)], ['CLÔTURÉE', mm(0, 1.6) + 0.8]];
      body = <>
        <DxBadge x={90} y={120} n="UserRound" s={130} c={c} q={K(s0)} label="Le client" />
        <DxAb x={200} y={20} w={300} h={130} s={K(s0 + 0.3)} style={{...nb('#fff', 5), borderColor: NBK, boxShadow: `6px 6px 0 ${AT_O}`, borderBottomLeftRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Ico n="MessageSquareWarning" size={60} c={AT_O} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 60, color: AT_O}}>!</div></DxAb>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d="M 360 160 C 400 240, 480 250, 530 250" fill="none" stroke={NBK} strokeWidth={5} strokeDasharray="10 8" opacity={P(s0 + 0.8)} /></svg>
        {st2.map(([l, a], i) => <DxTag key={i} x={540} y={60 + i * 90} l={l} c={[AT_O, AT_B, AT_G][i]} q={K(a)} fs={20} ic={['Inbox', 'Eye', 'CircleCheck'][i]} />)}
      </>;
      break;
    }
    case 'radar': {
      const ang = (t - s0) * 200;
      const blips: [number, number, string, string, number][] = [[-60, 120, 'Package', 'PRODUIT', mm(0, 1.0)], [30, 100, 'Workflow', 'PROCESSUS', mm(1, 1.8)]];
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          <defs><radialGradient id="dxr" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={`${c}33`} /><stop offset="100%" stopColor={`${c}08`} /></radialGradient></defs>
          {[160, 110, 60].map((rr, i) => <circle key={i} cx={400} cy={180} r={rr * P(s0 + i * 0.1)} fill={i === 0 ? 'url(#dxr)' : 'none'} stroke={c} strokeWidth={3} />)}
          <path d={`M 400 180 L ${400 + 160 * Math.cos(ang * Math.PI / 180)} ${180 + 160 * Math.sin(ang * Math.PI / 180)}`} stroke={c} strokeWidth={5} opacity={P(s0 + 0.3)} />
          <path d={`M 400 180 L ${400 + 160 * Math.cos(ang * Math.PI / 180)} ${180 + 160 * Math.sin(ang * Math.PI / 180)} A 160 160 0 0 0 ${400 + 160 * Math.cos((ang - 40) * Math.PI / 180)} ${180 + 160 * Math.sin((ang - 40) * Math.PI / 180)} Z`} fill={`${c}44`} opacity={P(s0 + 0.3)} />
        </svg>
        <DxBadge x={400} y={180} n="Eye" s={70} c={c} bg={c} q={K(s0)} />
        {blips.map(([dx, rr, ic, l, a], i) => { const x = 400 + rr * Math.cos(dx * Math.PI / 180) * (i ? 1 : -1), y = 180 + rr * Math.sin(dx * Math.PI / 180); return <React.Fragment key={i}><DxBadge x={i ? 640 : 160} y={y + 20} n={ic} s={90} c={c} q={K(a)} label={l} lc={c} />{t >= a && <div style={{position: 'absolute', left: x - 12, top: y - 12, width: 24, height: 24, borderRadius: 12, background: AT_Y, border: `3px solid ${NBK}`}} />}</React.Fragment>; })}
      </>;
      break;
    }
    case 'gauges': {
      const ws = [0.72, 0.45, 0.86];
      body = <>
        {[0, 1, 2].map((i) => { const a = s0 + i * 0.25, q = K(a), v = ws[i] * P(a + 0.2, 1.0) + 0.03 * Math.sin((t - a) * 3 + i); const ang = -180 + 180 * v; return <div key={i} style={{position: 'absolute', left: i * 270, top: 0, width: 250, height: 170, transform: `scale(${q})`}}>
          <svg width={250} height={160}><path d="M 25 140 A 100 100 0 0 1 225 140" fill="none" stroke="#E4DFD2" strokeWidth={26} /><path d="M 25 140 A 100 100 0 0 1 225 140" fill="none" stroke={[AT_G, AT_O, AT_B][i]} strokeWidth={26} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} /><line x1={125} y1={140} x2={125 + 82 * Math.cos(ang * Math.PI / 180)} y2={140 + 82 * Math.sin(ang * Math.PI / 180)} stroke={NBK} strokeWidth={7} strokeLinecap="round" /><circle cx={125} cy={140} r={12} fill={NBK} /></svg>
        </div>; })}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const h = [60, 90, 70, 110, 100, 130, 120, 150][i] * P(s0 + 0.8 + i * 0.08, 0.5); return <div key={i} style={{position: 'absolute', left: 40 + i * 64, top: 350 - h, width: 44, height: h, background: i === 7 ? AT_G : `${c}`, border: `3px solid ${NBK}`, borderRadius: '6px 6px 0 0'}} />; })}
        <DxTag x={560} y={230} l="INDICATEURS" c={c} q={K(mm(0, 1.3))} fs={18} ic="TrendingUp" />
        <DxTag x={560} y={290} l="PERFORMANCE" c={AT_G} q={K(mm(0, 1.3) + 0.3)} fs={18} />
      </>;
      break;
    }
    case 'aspects': {
      const cols: [string, string[], number, string][] = [['ACTIVITÉS', ['Factory', 'Truck', 'Flame'], s0, AT_B], ['ASPECTS', ['Wind', 'Droplets', 'Trash2'], mm(0, 1.0), AT_O], ['IMPACTS', ['CloudFog', 'Fish', 'TreePine'], mm(1, 1.6), AT_R]];
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>{[0, 1, 2].map((i) => [0, 1].map((j) => <path key={`${i}${j}`} d={`M ${130 + j * 270} ${90 + i * 92} L ${250 + j * 270} ${90 + i * 92}`} stroke={NBK} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(cols[j + 1][2] + i * 0.12, 0.35)} />))}</svg>
        {cols.map(([l, ics, a, cc], j) => <React.Fragment key={j}><DxTag x={j * 270 + 20} y={0} l={l} c={cc} q={K(a)} fs={17} />{ics.map((ic, i) => <DxBadge key={i} x={j * 270 + 90} y={90 + i * 92} n={ic} s={76} c={cc} q={K(a + 0.1 + i * 0.12)} />)}</React.Fragment>)}
      </>;
      break;
    }
    case 'bins': {
      const bins: [string, string][] = [[AT_B, 'FileText'], [AT_Y, 'Package'], [AT_G, 'Leaf'], ['#5d6675', 'Trash2']];
      const a1 = mm(0, 1.0), a2 = mm(1, 1.6);
      body = <>
        {bins.map(([bc, ic], i) => <div key={i} style={{position: 'absolute', left: 30 + i * 140, top: 200, width: 120, height: 150, background: bc, border: `5px solid ${NBK}`, borderRadius: '6px 6px 18px 18px', transform: `scale(${K(s0 + i * 0.12)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 66, height: 66, borderRadius: 33, background: '#fff', border: `3px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={38} c={NBK} /></div></div>)}
        {bins.map(([bc, ic], i) => { const u = prog(t, a1 - 0.4 + i * 0.22, a1 + 0.3 + i * 0.22, easeIn); return u > 0 && u < 1 ? <DxAb key={`f${i}`} x={(1 - u) * 300 + u * (60 + i * 140)} y={-20 + u * 200} r={u * 220}><Ico n={ic} size={50} c={bc === AT_Y ? '#B88A00' : bc} /></DxAb> : null; })}
        <DxAb x={lerp(600, 820, prog(t, a2 + 1.0, a2 + 2.4, easeIn))} y={180} s={K(a2)}><Ico n="Truck" size={150} c={c} /></DxAb>
        <DxTag x={20} y={150} l="TRI" c={c} q={K(a1)} fs={18} ic="Recycle" />
        <DxTag x={590} y={330} l="ÉLIMINATION" c={NBK} dark q={K(a2)} fs={16} />
      </>;
      break;
    }
    case 'chain': {
      const nodes = r.length ? r : ['Trash2', 'Truck', 'Factory', 'FileCheck'];
      const lk = P(s0 + 0.4, 1.4);
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>{[0, 1, 2].map((i) => { const q = cl01(lk * 3 - i); return <g key={i} opacity={q > 0 ? 1 : 0}>{[0, 1, 2].map((k) => <rect key={k} x={140 + i * 200 + k * 42} y={k % 2 ? 128 : 118} width={56} height={k % 2 ? 24 : 44} rx={k % 2 ? 12 : 22} fill="none" stroke={c} strokeWidth={8} opacity={cl01(q * 3 - k)} />)}</g>; })}</svg>
        {nodes.map((ic, i) => <DxBadge key={i} x={90 + i * 205} y={140} n={ic} s={104} c={c} q={K(s0 + i * 0.25)} />)}
        <DxTag x={260} y={240} l="TRAÇABILITÉ" c={c} q={K(mm(0, 1.6))} fs={20} ic="Lock" />
        {m[1] !== undefined && <DxStamp x={300} y={345} l="NON NÉGOCIABLE" c={AT_R} at={m[1]} t={t} fs={30} rot={-4} />}
      </>;
      break;
    }
    case 'spill': {
      const sp1 = P(mm(0, 1.0), 1.0), ring = P(mm(0, 1.0) + 0.8, 0.9);
      body = <>
        <DxAb x={70} y={60} r={-75 * P(mm(0, 1.0) - 0.3, 0.5)} style={{transformOrigin: '50% 100%'}}><div style={{width: 120, height: 160, background: '#5d6675', border: `5px solid ${NBK}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Biohazard" size={60} c={AT_Y} /></div></DxAb>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          <ellipse cx={360} cy={260} rx={260 * sp1} ry={70 * sp1} fill="#3B2F2F" opacity={0.75} />
          <ellipse cx={360} cy={260} rx={lerp(380, 280, ring)} ry={lerp(110, 84, ring)} fill="none" stroke={AT_Y} strokeWidth={16} strokeDasharray="30 12" opacity={ring} />
        </svg>
        <DxTag x={540} y={40} l="DÉVERSEMENT" c={AT_R} q={K(mm(0, 1.0))} fs={18} ic="Droplets" />
        <DxTag x={540} y={100} l="POLLUTION" c={AT_R} q={K(mm(1, 1.8))} fs={18} ic="CloudFog" />
        <DxTag x={540} y={160} l="RÉPONSE PRÊTE" c={AT_G} q={K(mm(0, 1.0) + 1.4)} fs={18} ic="ShieldCheck" />
      </>;
      break;
    }
    case 'meters': {
      const mt: [string, string, string, number][] = [['EAU', 'Droplets', AT_B, mm(0, 0.6)], ['ÉNERGIE', 'Zap', AT_Y, mm(1, 1.0)], ['MATIÈRES PREMIÈRES', 'Boxes', '#9C6B3A', mm(2, 1.4)]];
      body = <>{mt.map(([l, ic, mc, a], i) => { const q = K(a), lev = (0.45 + 0.2 * i) * P(a + 0.1, 1.0) + 0.05 * Math.sin((t - a) * 2.5 + i); return <div key={i} style={{position: 'absolute', left: i * 270, top: 0, width: 250, height: 360, transform: `scale(${q})`}}>
        <div style={{position: 'absolute', left: 60, top: 30, width: 130, height: 240, border: `5px solid ${NBK}`, borderRadius: 18, background: '#fff', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${lev * 100}%`, background: mc}} />{[1, 2, 3].map((k) => <div key={k} style={{position: 'absolute', left: 0, width: 26, top: k * 60, height: 3, background: NBK}} />)}</div>
        <div style={{position: 'absolute', left: 95, top: 0}}><Ico n={ic} size={60} c={mc === AT_Y ? '#B88A00' : mc} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 286, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 17, color: INK}}>{l}</div>
      </div>; })}</>;
      break;
    }
    case 'umbrella': {
      const op = P(s0 + 0.2, 0.8);
      const items = ['Trash2', 'Droplets', 'Leaf', 'Gauge', 'FileText'];
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M ${400 - 330 * op} 150 Q 400 ${150 - 160 * op} ${400 + 330 * op} 150 Q ${400 + 250 * op} 128 ${400 + 165 * op} 150 Q ${400 + 85 * op} 128 400 150 Q ${400 - 85 * op} 128 ${400 - 165 * op} 150 Q ${400 - 250 * op} 128 ${400 - 330 * op} 150 Z`} fill={c} stroke={NBK} strokeWidth={5} />
          <path d="M 400 150 L 400 300 Q 400 330 375 330" fill="none" stroke={NBK} strokeWidth={8} strokeLinecap="round" />
          {Array.from({length: 10}).map((_, i) => { const u = ((t - s0 + i * 0.27) % 1.0); const x = 40 + i * 80, yy = lerp(-20, 130, u); return t > s0 + 0.6 ? <g key={i} opacity={0.85}><text x={x} y={yy} fontFamily={MONO} fontWeight={800} fontSize={24} fill={AT_B}>§</text></g> : null; })}
        </svg>
        {items.map((ic, i) => <DxBadge key={i} x={170 + i * 115} y={262} n={ic} s={70} c={c} q={K(s0 + 0.5 + i * 0.12)} />)}
        <DxTag x={20} y={316} l="EXIGENCES LÉGALES APPLICABLES" c={AT_B} q={K(mm(0, 1.6))} fs={16} ic="Landmark" />
      </>;
      break;
    }
    case 'calendar': {
      const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      const on = [1, 4, 6, 9, 11];
      body = <>{months.map((mo, i) => { const q = K(s0 + i * 0.06), hit = on.includes(i) && t >= s0 + 0.9 + on.indexOf(i) * 0.22; return <div key={i} style={{position: 'absolute', left: (i % 6) * 132, top: Math.floor(i / 6) * 172, width: 118, height: 156, background: hit ? c : '#fff', border: `4px solid ${NBK}`, borderRadius: 12, boxShadow: `4px 4px 0 ${NBK}`, transform: `scale(${q})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, paddingTop: 12}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: hit ? '#fff' : INK}}>{mo}</div>
        {hit && <div style={{transform: `scale(${K(s0 + 0.9 + on.indexOf(i) * 0.22)})`}}><Ico n={e.ic} size={56} c="#fff" /></div>}
      </div>; })}</>;
      break;
    }
    case 'meeting': {
      const n = e.ic === 'Presentation' ? 5 : 6;
      body = <>
        <div style={{position: 'absolute', left: 120, top: 80, width: 300, height: 190, borderRadius: 95, background: '#C8A27A', border: `5px solid ${NBK}`, transform: `scale(${K(s0)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={e.ic} size={70} c="#fff" /></div>
        {Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return <DxBadge key={i} x={270 + 200 * Math.cos(a)} y={175 + 140 * Math.sin(a)} n="UserRound" s={64} c={c} bg={['#FFD9B3', '#C9E4FF', '#D7F5E3', '#F3D1F4', '#FFF2B3', '#E0E0E0'][i]} q={K(s0 + 0.2 + i * 0.12)} />; })}
        <div style={{position: 'absolute', left: 540, top: 10, width: 250, height: 330, ...nb('#FFFDF6', 5), borderColor: NBK, transform: `scale(${K(s0 + 0.7)})`}}>
          <div style={{position: 'absolute', left: 16, top: 14, fontFamily: MONO, fontWeight: 800, fontSize: 15, color: c}}>{e.ic === 'Presentation' ? 'DÉCISIONS' : 'COMPTE RENDU'}</div>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 16, top: 54 + i * 66, display: 'flex', alignItems: 'center', gap: 10}}><DxTick q={P(s0 + 1.0 + i * 0.25, 0.3)} s={36} /><div style={{width: 150 - i * 20, height: 10, borderRadius: 5, background: '#DDD7C8'}} /></div>)}
        </div>
      </>;
      break;
    }
    case 'target': {
      body = <>{[0, 1, 2, 3].map((i) => { const a = s0 + 0.2 + i * 0.25, w = [0.9, 0.7, 1.0, 0.55][i] * P(a + 0.2, 0.9); return <div key={i} style={{position: 'absolute', left: 0, top: 10 + i * 86, width: 800, height: 70, display: 'flex', alignItems: 'center', gap: 16, opacity: P(a)}}>
        <div style={{width: 46, height: 46, borderRadius: 23, background: c, border: `3px solid ${NBK}`, color: '#fff', fontFamily: MONO, fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        <div style={{width: 180, height: 12, borderRadius: 6, background: '#DDD7C8'}} />
        <div style={{flex: 1, height: 34, borderRadius: 17, border: `3px solid ${NBK}`, background: '#fff', position: 'relative', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${w * 100}%`, background: w >= 0.99 ? AT_G : c}} /></div>
        <div style={{transform: `scale(${w >= 0.99 ? K(a + 1.1) : 1})`, opacity: w >= 0.99 ? 1 : 0.35}}><Ico n="Target" size={52} c={w >= 0.99 ? AT_G : '#9a9486'} /></div>
      </div>; })}</>;
      break;
    }
    case 'loop': {
      const rot = (t - s0) * 90, climb = P(s0 + 0.3, 2.4);
      const wx = lerp(120, 560, climb), wy = lerp(250, 110, climb);
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d="M 40 340 L 760 120 L 760 340 Z" fill={`${c}22`} stroke={NBK} strokeWidth={5} /></svg>
        <div style={{position: 'absolute', left: wx - 90, top: wy - 90, width: 180, height: 180, borderRadius: 90, border: `6px solid ${NBK}`, background: '#fff', transform: `rotate(${rot}deg) scale(${K(s0)})`, overflow: 'hidden'}}>
          {[['P', AT_B], ['D', AT_G], ['C', AT_O], ['A', AT_R]].map(([l, qc], i) => <div key={i} style={{position: 'absolute', left: i % 2 ? 87 : 0, top: i < 2 ? 0 : 87, width: 87, height: 87, background: qc, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: '#fff'}}>{['P', 'D', 'A', 'C'][i]}</div>)}
        </div>
        <div style={{position: 'absolute', left: wx - 70, top: wy + 80, width: 60, height: 34, background: AT_Y, border: `4px solid ${NBK}`, clipPath: 'polygon(0 100%, 100% 100%, 100% 0)', transform: 'rotate(-17deg)'}} />
        <DxTag x={40} y={20} l="FAIRE ÉVOLUER LE SYSTÈME" c={c} q={K(s0 + 0.8)} fs={16} ic="TrendingUp" />
      </>;
      break;
    }
    case 'scale': {
      const tilt = -14 * (1 - P(s0 + 1.0, 1.0)) * (t > s0 + 0.4 ? 1 : 0) + (t < s0 + 0.4 ? -14 : 0);
      body = <>
        <div style={{position: 'absolute', left: 392, top: 70, width: 16, height: 240, background: NBK, borderRadius: 8}} />
        <div style={{position: 'absolute', left: 300, top: 300, width: 200, height: 26, background: NBK, borderRadius: 13}} />
        <div style={{position: 'absolute', left: 100, top: 60, width: 600, height: 300, transform: `rotate(${tilt}deg)`, transformOrigin: '50% 10%'}}>
          <div style={{position: 'absolute', left: 0, top: 20, width: 600, height: 12, background: NBK, borderRadius: 6}} />
          {[['Landmark', 'EXIGENCES', AT_B], ['Factory', 'PRATIQUES', c]].map(([ic, l, sc], i) => <div key={i} style={{position: 'absolute', left: i ? 440 : 0, top: 30, width: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `rotate(${-tilt}deg)`}}><div style={{width: 3, height: 60, background: NBK}} /><div style={{width: 150, height: 110, borderRadius: '0 0 75px 75px', background: '#fff', border: `5px solid ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic as string} size={44} c={sc as string} /><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 14}}>{l}</div></div></div>)}
        </div>
      </>;
      break;
    }
    case 'haccp': {
      const xs = [70, 230, 390, 550, 710];
      const ccp = [1, 3];
      const bl = Math.sin((t - s0) * 10) > 0;
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d="M 70 170 L 710 170" stroke={NBK} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 0.2, 1.0)} /></svg>
        {xs.map((x, i) => ccp.includes(i) ? <div key={i} style={{position: 'absolute', left: x - 50, top: 120, width: 100, height: 100, background: t > s0 + 1.2 && bl ? AT_R : '#fff', border: `5px solid ${NBK}`, transform: `rotate(45deg) scale(${K(s0 + i * 0.2)})`}} /> : <DxBadge key={i} x={x} y={170} n={['Wheat', '', 'CookingPot', '', 'Package'][i]} s={96} c={c} q={K(s0 + i * 0.2)} />)}
        {ccp.map((i) => <DxTag key={i} x={xs[i] - 40} y={250} l="CCP" c={AT_R} q={K(s0 + 1.2)} fs={22} />)}
        <DxTag x={240} y={20} l="LE CŒUR DU RÉACTEUR" c={c} q={K(s0 + 1.6)} fs={16} ic="Atom" />
      </>;
      break;
    }
    case 'prp': {
      const lay: [string, string][] = [['PRP', '#9C6B3A'], ['PRP', '#B88550'], ['PRP', '#D4A574']];
      body = <>
        {lay.map(([l, lc], i) => { const q = prog(t, s0 + i * 0.3, s0 + i * 0.3 + 0.4, easeOut); return <div key={i} style={{position: 'absolute', left: 80 + i * 30, top: 300 - i * 70 - (1 - q) * 200, width: 640 - i * 60, height: 62, background: lc, border: `5px solid ${NBK}`, borderRadius: 10, opacity: q, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>{[0, 1, 2, 3].map((k) => <div key={k} style={{width: 90 - i * 10, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.5)'}} />)}</div>; })}
        <DxAb x={300} y={0} s={K(s0 + 1.2)} style={{...nb(AT_T, 5), borderColor: NBK, padding: '10px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: '#fff', display: 'flex', alignItems: 'center', gap: 10}}><Ico n="ShieldCheck" size={36} c="#fff" />HACCP</DxAb>
        <DxTag x={20} y={110} l="LES FONDATIONS" c={NBK} dark q={K(s0 + 0.9)} fs={16} ic="Layers" />
      </>;
      break;
    }
    case 'clean': {
      const sw = P(s0 + 0.4, 1.6), ds = mm(0, 1.6);
      body = <>
        <div style={{position: 'absolute', left: 0, top: 60, width: 800, height: 260, background: '#EEF2F6', border: `5px solid ${NBK}`, borderRadius: 14, overflow: 'hidden'}}>
          {[[90, 60], [260, 140], [420, 50], [560, 150], [680, 70]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 80, height: 60, borderRadius: '50% 40% 60% 45%', background: '#8D6E63', opacity: (x as number) / 800 < sw ? 0 : 0.8}} />)}
          {[[120, 40], [300, 170], [480, 90], [640, 180]].map(([x, y], i) => t > ds + i * 0.15 ? <div key={i} style={{position: 'absolute', left: x, top: y, transform: `scale(${K(ds + i * 0.15)}) rotate(${(t - ds) * 90}deg)`}}><Ico n="Sparkles" size={44} c={AT_T} /></div> : null)}
        </div>
        <DxAb x={sw * 720 - 40} y={0} r={-20}><Ico n="SprayCan" size={90} c={c} /></DxAb>
        <DxTag x={20} y={6} l="NETTOYAGE" c={c} q={K(s0 + 0.2)} fs={16} />
        <DxTag x={560} y={330} l="DÉSINFECTION" c={AT_T} q={K(ds)} fs={16} ic="Sparkles" />
      </>;
      break;
    }
    case 'thermo': {
      const lev = 0.55 + 0.08 * Math.sin((t - s0) * 2.2) * P(s0 + 1.0);
      const lv = lev * P(s0 + 0.2, 1.0);
      body = <>
        <div style={{position: 'absolute', left: 70, top: 0, width: 70, height: 290, border: `6px solid ${NBK}`, borderRadius: 35, background: '#fff', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${lv * 100}%`, background: AT_R}} /><div style={{position: 'absolute', left: 0, right: 0, top: '34%', height: '28%', background: `${AT_G}44`, borderTop: `3px dashed ${AT_G}`, borderBottom: `3px dashed ${AT_G}`}} /></div>
        <div style={{position: 'absolute', left: 50, top: 260, width: 110, height: 110, borderRadius: 55, background: AT_R, border: `6px solid ${NBK}`}} />
        <div style={{position: 'absolute', left: 260, top: 0, width: 520, height: 360, ...nb('#FFFDF6', 5), borderColor: NBK}}>
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: MONO, fontWeight: 800, fontSize: 16, color: c}}>RELEVÉS</div>
          <svg width={480} height={130} style={{position: 'absolute', left: 20, top: 46}}><rect x={0} y={34} width={480} height={50} fill={`${AT_G}22`} /><path d="M 0 60 L 60 52 L 120 66 L 180 56 L 240 70 L 300 50 L 360 62 L 420 55 L 480 60" fill="none" stroke={AT_R} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - P(s0 + 0.4, 1.6)} /></svg>
          {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 20, top: 200 + i * 50, display: 'flex', alignItems: 'center', gap: 12}}><DxTick q={P(s0 + 1.0 + i * 0.3, 0.3)} s={38} /><div style={{width: 300 - i * 40, height: 10, borderRadius: 5, background: '#DDD7C8'}} /></div>)}
        </div>
      </>;
      break;
    }
    case 'recall': {
      const nd = ['Factory', 'Warehouse', 'Store', 'UserRound'];
      const fw = P(s0, 1.1), back = P(e.at + 1.7, 1.4);
      const x = lerp(90, 690, fw * (1 - back));
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d="M 90 140 L 710 140" stroke={NBK} strokeWidth={6} strokeDasharray="14 10" />{back > 0 && <path d={`M 690 230 L ${690 - 600 * back} 230`} stroke={AT_R} strokeWidth={9} strokeLinecap="round" />}{back > 0.98 && <path d="M 110 214 L 86 230 L 110 246" fill="none" stroke={AT_R} strokeWidth={9} strokeLinecap="round" />}</svg>
        {nd.map((ic, i) => <DxBadge key={i} x={90 + i * 200} y={140} n={ic} s={96} c={c} q={K(s0 + i * 0.15)} />)}
        <DxAb x={x - 30} y={60} r={back > 0 ? -8 : 0}><div style={{width: 60, height: 54, background: back > 0 ? AT_R : '#E0B97A', border: `4px solid ${NBK}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Package" size={34} c={back > 0 ? '#fff' : NBK} /></div></DxAb>
        <DxTag x={250} y={260} l="RETRAIT ET RAPPEL" c={AT_R} q={K(e.at + 1.7)} fs={18} ic="Undo2" />
      </>;
      break;
    }
    case 'shield': {
      const f = P(s0, 1.0);
      body = <>
        <svg width={800} height={360} style={{position: 'absolute', left: 0, top: 0}}><path d="M 400 10 L 560 60 L 560 190 C 560 280, 480 330, 400 350 C 320 330, 240 280, 240 190 L 240 60 Z" fill={`${c}22`} stroke={c} strokeWidth={10} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - f} /></svg>
        <DxBadge x={400} y={170} n="HardHat" s={140} c={c} bg={c} q={K(s0 + 0.6)} />
        <DxTag x={20} y={60} l="SÉCURITÉ" c={c} q={K(mm(0, 1.4))} fs={20} ic="ShieldCheck" />
        <DxTag x={590} y={200} l="SANTÉ" c={AT_G} q={K(mm(1, 1.8))} fs={20} ic="HeartPulse" />
      </>;
      break;
    }
    case 'site': {
      const zones: [number, number, number, number, string, string, string][] = [[20, 20, 240, 150, 'Home', 'BASE VIE', AT_B], [300, 20, 220, 150, 'Construction', 'GRUE', AT_O], [560, 20, 220, 150, 'Boxes', 'STOCKAGE', '#9C6B3A'], [20, 210, 500, 140, 'Building2', 'OUVRAGE', c], [560, 210, 220, 140, 'DoorOpen', 'ACCÈS', AT_G]];
      body = <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 360, background: '#F4F7FB', border: `5px dashed ${NBK}`, borderRadius: 14, backgroundImage: 'linear-gradient(#E1E7EF 2px, transparent 2px), linear-gradient(90deg, #E1E7EF 2px, transparent 2px)', backgroundSize: '40px 40px'}} />
        {zones.map(([x, y, w, h, ic, l, zc], i) => { const q = K(s0 + 0.2 + i * 0.25); return <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, background: `${zc}33`, border: `4px solid ${zc}`, borderRadius: 10, transform: `scale(${q})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}><Ico n={ic} size={48} c={zc} /><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 15, color: INK}}>{l}</div></div>; })}
      </>;
      break;
    }
    case 'traffic': {
      const u = loop(2.6);
      const tx = u < 0.5 ? lerp(-40, 700, u * 2) : 700, ty = u < 0.5 ? 92 : lerp(92, 330, (u - 0.5) * 2);
      body = <>
        <div style={{position: 'absolute', left: 0, top: 60, width: 800, height: 70, background: '#5d6675', border: `4px solid ${NBK}`}}><div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 6, backgroundImage: 'repeating-linear-gradient(90deg, #fff 0 30px, transparent 30px 60px)', opacity: P(s0 + 0.2)}} /></div>
        <div style={{position: 'absolute', left: 660, top: 60, width: 70, height: 300, background: '#5d6675', border: `4px solid ${NBK}`}} />
        <div style={{position: 'absolute', left: 0, top: 150, width: 620, height: 40, background: AT_G, border: `4px solid ${NBK}`, opacity: P(s0 + 0.6), display: 'flex', alignItems: 'center', gap: 60, paddingLeft: 30}}>{[0, 1, 2, 3, 4].map((k) => <Ico key={k} n="Footprints" size={26} c="#fff" />)}</div>
        <DxAb x={tx - 40} y={ty - 50} r={u < 0.5 ? 0 : 90}><Ico n="Truck" size={80} c={AT_Y} /></DxAb>
        <DxTag x={20} y={220} l="VOIE PIÉTONS" c={AT_G} q={K(s0 + 0.8)} fs={16} ic="Footprints" />
        <DxTag x={20} y={0} l="VOIE ENGINS" c={NBK} dark q={K(s0 + 0.4)} fs={16} ic="Truck" />
        {[[300, 270], [480, 270]].map(([x, y], i) => <DxAb key={i} x={x} y={y} s={K(s0 + 1.0 + i * 0.2)}><Ico n="TrafficCone" size={64} c={AT_O} /></DxAb>)}
      </>;
      break;
    }
    default: body = null;
  }
  return <>{body}{stamp}</>;
};
/* la fiche document plein format */
const DocSheetHero: React.FC<{e: DocE; c: string; n: number}> = ({e, c, n}) => {
  const t = useT();
  const len = e.t.length;
  const fs = len > 44 ? 27 : len > 32 ? 31 : len > 22 ? 36 : 44;
  const nch = Math.floor(len * prog(t, e.at + 0.12, e.at + 0.12 + Math.min(0.9, len * 0.022)));
  return <div style={{width: 860, height: 590, background: '#fff', border: `5px solid ${NBK}`, borderRadius: 18, boxShadow: `12px 12px 0 ${c}`, position: 'relative', overflow: 'hidden'}}>
    <div style={{height: 130, background: c, borderBottom: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', position: 'relative'}}>
      <div style={{width: 84, height: 84, borderRadius: 18, background: '#fff', border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `rotate(${-8 * (1 - prog(t, e.at, e.at + 0.5, easeOut))}deg)`}}><Ico n={e.ic} size={50} c={c} /></div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: fs, color: '#fff', lineHeight: 1.05, textShadow: `3px 3px 0 ${NBK}`}}>{e.t.slice(0, nch)}<span style={{opacity: 0}}>{e.t.slice(nch)}</span></div>
        {e.sub && <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 800, fontSize: e.sub.length > 44 ? 13 : 16, letterSpacing: 1.5, color: '#FFF6D6', opacity: prog(t, e.at + 0.5, e.at + 0.9)}}>{e.sub}</div>}
      </div>
      <div style={{position: 'absolute', right: 0, top: 0, width: 54, height: 54, background: 'linear-gradient(225deg, #F1EEE6 50%, rgba(0,0,0,0.25) 50%)', borderLeft: `4px solid ${NBK}`, borderBottom: `4px solid ${NBK}`, borderBottomLeftRadius: 10}} />
      <div style={{position: 'absolute', right: 62, top: 12, fontFamily: MONO, fontWeight: 800, fontSize: 15, color: '#fff', background: NBK, borderRadius: 6, padding: '2px 8px'}}>DOC {String(n).padStart(2, '0')}</div>
    </div>
    <div style={{position: 'absolute', left: 30, top: 170, width: 800, height: 380}}><DocBody e={e} c={c} /></div>
  </div>;
};
type DxShelf = 'binder' | 'pyramid';
const DocRail: React.FC<{a: number; b: number; fam: string; c: string; ic: string; docs: DocE[]; shelf?: DxShelf; tiers?: string[]; slots?: number; chips?: [number, string][]; dim?: [number, number][]; counter?: boolean}> = ({a, b, fam, c, ic, docs, shelf = 'binder', tiers = [], slots, chips = [], dim = [], counter}) => {
  const t = useT();
  if (t < a || t > b + 0.3) return null;
  const n = docs.length, N = slots ?? n;
  const fileAt = (i: number) => (i < n - 1 ? docs[i + 1].at : Math.min(b - 0.45, Math.max(b - 1.0, docs[i].at + 1.6)));
  const filed = (i: number) => t >= fileAt(i) + 0.5;
  let cur = -1;
  docs.forEach((d, i) => { if (t >= d.at) cur = i; });
  const dimK = dim.reduce((v, [d0, d1]) => Math.max(v, prog(t, d0, d0 + 0.3) * (1 - prog(t, d1 - 0.3, d1))), 0);
  // places du classeur
  const sw = Math.min(88, (900 - 10 * (N - 1)) / N), sx0 = 540 - (N * sw + (N - 1) * 10) / 2;
  const PYX = 450, PYY = 1124, PH = 50;
  const slotXY = (i: number): [number, number] => {
    if (shelf === 'pyramid') { const tr = docs[i].tier ?? 0; return tr === 9 ? [930, 1236] : [PYX, PYY + tr * (PH + 6) + PH / 2]; }
    return [sx0 + i * (sw + 10) + sw / 2, 1240];
  };
  const hero = (i: number) => {
    const d = docs[i];
    const k = Math.min(1.03, sp(t, d.at, 9, 12));
    const q = prog(t, fileAt(i), fileAt(i) + 0.55, easeIn);
    if (q >= 1) return null;
    const [tx, ty] = slotXY(i);
    const dx = (tx - 540) * q, dy = (ty - 810) * q;
    const tf = q > 0
      ? `translate(${dx}px, ${dy}px) scale(${lerp(1, 0.08, q)}) rotate(${-14 * q}deg)`
      : `perspective(1800px) translate(${(1 - k) * 420}px, ${(1 - k) * 60}px) rotateY(${(1 - k) * -70}deg) rotate(${(1 - k) * 8}deg)`;
    return <div key={i} style={{position: 'absolute', left: 110, top: 515, width: 860, height: 590, zIndex: q > 0 ? 11 : 12, transform: tf, transformOrigin: '50% 50%', opacity: (1 - prog(q, 0.75, 1)) * (1 - 0.88 * dimK)}}><DocSheetHero e={d} c={c} n={i + 1} /></div>;
  };
  const chip = chips.reduce<[number, string] | null>((v, x) => (t >= x[0] ? x : v), null);
  const famK = Math.min(1.04, sp(t, a, 9, 12));
  const nFiled = docs.filter((_, i) => filed(i)).length;
  return <>
    <div style={{position: 'absolute', left: 60, top: 440, width: 960, height: 56, zIndex: 13, display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${famK})`, transformOrigin: '0 50%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, ...nb(c, 5), borderColor: NBK, padding: '6px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: '#fff'}}><Ico n={ic} size={28} c="#fff" />{fam}</div>
      {chip && <div key={chip[0]} style={{...nb('#FFF6D6', 4), borderColor: NBK, boxShadow: `4px 4px 0 ${c}`, padding: '6px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 16, letterSpacing: 1.5, color: INK, transform: `translateX(${(1 - prog(t, chip[0], chip[0] + 0.35, easeOut)) * 60}px)`, opacity: prog(t, chip[0], chip[0] + 0.25)}}>{chip[1]}</div>}
    </div>
    {cur < 0 && <div style={{position: 'absolute', left: 190, top: 560, width: 700, zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, transform: `scale(${famK})`, opacity: 1 - dimK * 0.88}}>
      <div style={{width: 230, height: 230, borderRadius: 40, background: c, border: `6px solid ${NBK}`, boxShadow: `10px 10px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${Math.sin((t - a) * 2) * 4}deg)`}}><Ico n="FolderOpen" size={140} c="#fff" /></div>
      <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 48, color: INK, textAlign: 'center', lineHeight: 1.05}}>{fam.length <= 4 ? fam : fam.charAt(0) + fam.slice(1).toLowerCase()}</div>
    </div>}
    {docs.map((_, i) => (i <= cur ? hero(i) : null))}
    {shelf === 'binder' && <div style={{position: 'absolute', left: 60, top: 1128, width: 960, height: 196, zIndex: 9, ...nb('#2B3445', 6), borderColor: NBK, boxShadow: `8px 8px 0 ${c}`, opacity: prog(t, a + 0.2, a + 0.6)}}>
      <div style={{position: 'absolute', left: 18, top: 8, fontFamily: MONO, fontWeight: 800, fontSize: 15, letterSpacing: 2, color: '#C9D2DF', display: 'flex', alignItems: 'center', gap: 8}}><Ico n="Archive" size={20} c="#C9D2DF" />CLASSEUR · {fam}</div>
      {counter && <div style={{position: 'absolute', right: 18, top: 4, fontFamily: sansFont, fontWeight: 900, fontSize: 24, color: AT_Y}}>{nFiled} / {N}</div>}
    </div>}
    {shelf === 'binder' && Array.from({length: N}).map((_, i) => {
      const d = docs[i]; const isF = d && filed(i); const isC = i === cur && !isF;
      const pk = isF ? Math.min(1.12, sp(t, fileAt(i) + 0.5, 10, 10)) : 1;
      const [x] = slotXY(i);
      return <div key={i} style={{position: 'absolute', left: x - sw / 2, top: 1166, width: sw, height: 140, zIndex: 10, borderRadius: 10, background: isF ? c : 'rgba(255,255,255,0.06)', border: isF ? `4px solid ${NBK}` : `3px dashed ${isC ? AT_Y : '#5d6675'}`, boxShadow: isF ? `inset -8px 0 0 rgba(0,0,0,0.18)` : isC ? `0 0 ${10 + 6 * Math.sin(t * 6)}px ${AT_Y}` : 'none', transform: `scale(${pk})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', boxSizing: 'border-box', opacity: prog(t, a + 0.3 + i * 0.04, a + 0.6 + i * 0.04)}}>
        <div style={{width: 22, height: 22, borderRadius: 11, background: isF ? '#fff' : 'transparent', border: `3px solid ${isF ? NBK : '#5d6675'}`}} />
        {isF && d && <Ico n={d.ic} size={Math.min(40, sw - 30)} c="#fff" />}
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 16, color: isF ? '#fff' : '#7B8494'}}>{String(i + 1).padStart(2, '0')}</div>
      </div>;
    })}
    {shelf === 'pyramid' && <>
      {tiers.map((l, j) => {
        const ids = docs.map((d, i) => [d, i] as const).filter(([d]) => d.tier === j);
        const nf = ids.filter(([, i]) => filed(i)).length, any = ids.some(([, i]) => i === cur && !filed(i));
        const fl = ids.length ? nf / ids.length : 0;
        const wt = 250 + j * 160, wb = wt + 160, y = PYY + j * (PH + 6);
        return <div key={j} style={{position: 'absolute', left: PYX - wb / 2, top: y, width: wb, height: PH, zIndex: 10, opacity: prog(t, a + 0.2 + j * 0.12, a + 0.5 + j * 0.12)}}>
          <div style={{position: 'absolute', inset: 0, clipPath: `polygon(${(wb - wt) / 2}px 0, ${(wb + wt) / 2}px 0, 100% 100%, 0 100%)`, background: NBK}} />
          <div style={{position: 'absolute', inset: 4, clipPath: `polygon(${(wb - wt) / 2 - 2}px 0, ${(wb + wt) / 2 - 6}px 0, 100% 100%, 0 100%)`, background: `linear-gradient(90deg, ${c} ${fl * 100}%, ${any ? '#FFF6D6' : '#E9E5DA'} ${fl * 100}%)`}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: j === 0 ? 17 : 19, color: fl > 0.5 ? '#fff' : INK, textShadow: fl > 0.5 ? `1px 1px 0 ${NBK}` : 'none', whiteSpace: 'nowrap'}}>{l}</div>
        </div>;
      })}
      {docs.some((d) => d.tier === 9) && (() => { const i = docs.findIndex((d) => d.tier === 9); const on = filed(i), isC = i === cur && !on; return <div style={{position: 'absolute', left: 870, top: PYY, width: 120, height: tiers.length * (PH + 6) - 6, zIndex: 10, borderRadius: 12, background: on ? c : isC ? '#FFF6D6' : '#E9E5DA', border: `4px solid ${NBK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: prog(t, a + 0.6, a + 0.9), transform: `scale(${on ? Math.min(1.08, sp(t, fileAt(i) + 0.5, 10, 10)) : 1})`}}><Ico n={docs[i].ic} size={36} c={on ? '#fff' : INK} /><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 13, textAlign: 'center', color: on ? '#fff' : INK, lineHeight: 1.15}}>PLAN<br />D'ACTION</div></div>; })()}
      <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: PYY - 20, zIndex: 9, pointerEvents: 'none'}}>
        <path d={`M 160 10 L 160 ${tiers.length * (PH + 6) + 10}`} stroke={c} strokeWidth={5} strokeDasharray="8 6" opacity={prog(t, a + 0.4, a + 0.8)} />
        <path d={`M 148 ${tiers.length * (PH + 6) - 4} L 160 ${tiers.length * (PH + 6) + 14} L 172 ${tiers.length * (PH + 6) - 4}`} fill="none" stroke={c} strokeWidth={5} opacity={prog(t, a + 0.4, a + 0.8)} />
      </svg>
    </>}
  </>;
};
/* sept capacités en cercle autour d'un document */
const LifeSeven: React.FC<{at: number; nodes: [number, string, string][]; crux: number; out?: number}> = ({at, nodes, crux, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const cx = 540, cy = 905, R = 285;
  let cur = -1; nodes.forEach(([a], i) => { if (t >= a) cur = i; });
  const ang = (i: number) => -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
  const pa = cur < 0 ? ang(0) : lerp(cur > 0 ? ang(cur - 1) : ang(0), ang(cur), prog(t, nodes[cur][0], nodes[cur][0] + 0.6, easeInOut));
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 9, opacity: atOut(t, out)}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#C9C3B3" strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" />
      {cur >= 0 && <path d={(() => { const a0 = ang(0), a1 = pa; const large = a1 - a0 > Math.PI ? 1 : 0; return `M ${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} A ${R} ${R} 0 ${large} 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)}`; })()} fill="none" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />}
    </svg>
    <div style={{position: 'absolute', left: cx - 95, top: cy - 120, width: 190, height: 240, ...nb('#fff', 6), borderColor: NBK, boxShadow: `9px 9px 0 ${NAVY}`, transform: `scale(${Math.min(1.04, sp(t, at, 9, 12))}) rotate(${Math.sin((t - at) * 1.5) * 3}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 20, gap: 12}}>
      <Ico n="FileText" size={70} c={NAVY} />
      {[0, 1, 2, 3].map((k) => <div key={k} style={{width: 130 - k * 18, height: 10, borderRadius: 5, background: '#DDD7C8'}} />)}
      <div style={{position: 'absolute', bottom: -18, fontFamily: MONO, fontWeight: 800, fontSize: 15, background: NAVY, color: '#fff', borderRadius: 6, padding: '2px 10px'}}>LE DOCUMENT</div>
    </div>
    {nodes.map(([a, l, ic], i) => {
      const on = t >= a, k = on ? Math.min(1.1, sp(t, a, 9, 11)) : 0.0;
      const x = cx + R * Math.cos(ang(i)), y = cy + R * Math.sin(ang(i));
      const isC = i === cur;
      const below = Math.sin(ang(i)) > 0.3;
      return <div key={i} style={{position: 'absolute', left: x - 75, top: y - 64, width: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: on ? 1 : 0.35, transform: `scale(${on ? k : 0.85})`}}>
        <div style={{width: 128, height: 128, borderRadius: 64, background: on ? (i === 4 ? AT_R : NAVY) : '#fff', border: `5px solid ${NBK}`, boxShadow: isC ? `0 0 0 8px ${AT_Y}` : `5px 5px 0 ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
          <Ico n={ic} size={58} c={on ? '#fff' : '#9a9486'} />
          <div style={{position: 'absolute', left: -8, top: -8, width: 44, height: 44, borderRadius: 22, background: AT_Y, border: `4px solid ${NBK}`, fontFamily: MONO, fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        </div>
        <div style={{position: below ? 'relative' : 'absolute', top: below ? 8 : -60 - (l.length > 18 ? 30 : 0), width: 230, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 25, color: INK, lineHeight: 1.08, opacity: on ? 1 : 0, background: 'rgba(250,247,240,0.9)', borderRadius: 8, padding: '2px 4px'}}>{l}</div>
        {i === 4 && t >= crux && <div style={{position: 'absolute', top: below ? 200 : 150, whiteSpace: 'nowrap', ...nb(AT_R, 4), borderColor: NBK, padding: '4px 12px', fontFamily: MONO, fontWeight: 800, fontSize: 16, color: '#fff', transform: `scale(${Math.min(1.08, sp(t, crux, 10, 10))}) rotate(-4deg)`}}>LE PLUS CRUCIAL</div>}
      </div>;
    })}
  </div>;
};
/* les cinq familles : quatre colonnes et le fronton du pilotage */
const FamTemple: React.FC<{at: number; spine: number; cols: [number, string, string, string][]; roof: [number, string, string, string]; out?: number}> = ({at, spine, cols, roof, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const base = prog(t, at, at + 0.6, easeOut);
  const rk = prog(t, roof[0], roof[0] + 0.5, easeIn);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 9, opacity: atOut(t, out)}}>
    <div style={{position: 'absolute', left: 540 - 450 * base, top: 1230, width: 900 * base, height: 56, background: '#D9D2C1', border: `5px solid ${NBK}`, borderRadius: 8}} />
    <div style={{position: 'absolute', left: 540 - 420 * base, top: 1196, width: 840 * base, height: 40, background: '#E9E3D3', border: `5px solid ${NBK}`, borderRadius: 6}} />
    {cols.map(([a, l, ic, c], i) => {
      const h = 520 * prog(t, a, a + 0.7, easeOut);
      return <div key={i} style={{position: 'absolute', left: 150 + i * 200, top: 1196 - h, width: 180, height: h, background: '#fff', border: h > 0 ? `5px solid ${NBK}` : 'none', borderBottom: 'none', boxShadow: `inset -14px 0 0 ${c}33`, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 20, gap: 14, boxSizing: 'border-box'}}>
        <div style={{width: 86, height: 86, borderRadius: 43, background: c, border: `4px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={ic} size={46} c="#fff" /></div>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 21, color: INK, textAlign: 'center', lineHeight: 1.08, padding: '0 4px', overflowWrap: 'anywhere'}}>{l}</div>
        {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{width: 8, height: 40, background: `${c}55`, borderRadius: 4, flexShrink: 0}} />)}
      </div>;
    })}
    {t >= roof[0] && <div style={{position: 'absolute', left: 110, top: lerp(300, 540, rk), width: 860, height: 150, opacity: Math.min(1, rk * 2)}}>
      <div style={{position: 'absolute', inset: 0, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', background: NBK}} />
      <div style={{position: 'absolute', left: 10, top: 6, right: 10, bottom: 5, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', background: roof[3]}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, fontFamily: sansFont, fontWeight: 900, fontSize: 36, color: '#fff', textShadow: `2px 2px 0 ${NBK}`}}><Ico n={roof[2]} size={36} c="#fff" />{roof[1]}</div>
    </div>}
    {t >= spine && <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', opacity: prog(t, spine, spine + 0.3) * (1 - prog(t, roof[0] - 0.3, roof[0]))}}><div style={{...nb(NAVY, 5), borderColor: NBK, padding: '8px 22px', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#fff', transform: `scale(${Math.min(1.06, sp(t, spine, 9, 12))})`}}>LA COLONNE VERTÉBRALE DU DISPOSITIF</div></div>}
  </div>;
};
/* engrenages : la maîtrise documentaire, moteur du pilotage */
const GearDuo: React.FC<{y: number; at: number; out?: number}> = ({y, at, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12)), r = (t - at) * 70;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 420, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`}}>
    <div style={{position: 'absolute', left: 220, top: 30, transform: `rotate(${r}deg)`}}><Ico n="Cog" size={300} c={AT_B} /></div>
    <div style={{position: 'absolute', left: 520, top: 120, transform: `rotate(${-r * 1.4 + 12}deg)`}}><Ico n="Cog" size={230} c={AT_O} /></div>
    <div style={{position: 'absolute', left: 318, top: 128, width: 104, height: 104, borderRadius: 20, background: '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="FileText" size={58} c={AT_B} /></div>
    <div style={{position: 'absolute', left: 588, top: 188, width: 94, height: 94, borderRadius: 47, background: '#fff', border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n="Gauge" size={52} c={AT_O} /></div>
  </div>;
};
/* éventail des documents principaux */
const DocFan: React.FC<{y: number; at: number; cards: [number, string, string, string][]; out?: number}> = ({y, at, cards, out}) => {
  const t = useT();
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const n = cards.length;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 520, zIndex: 9, opacity: atOut(t, out)}}>
    {cards.map(([a, l, ic, c], i) => {
      const k = t >= a ? Math.min(1.05, sp(t, a, 9, 11)) : 0;
      const rot = (i - (n - 1) / 2) * 11 * k, dx = (i - (n - 1) / 2) * 150 * k;
      return <div key={i} style={{position: 'absolute', left: 540 - 120 + dx, top: 60 + Math.abs(i - (n - 1) / 2) * 26 * k, transform: `rotate(${rot}deg) scale(${k})`, transformOrigin: '50% 120%'}}><DocSheet c={c} l={l} ic={ic} lines={6} w={240} /></div>;
    })}
  </div>;
};
/* ═════════════ « DUERP, PDP et PPSPS » — effets propres à la capsule (2D) ═════════════ */
const nxR = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const nxIn = (t: number, at: number, out?: number) => t >= at && (out === undefined || t <= out + 0.3);
/* 1 — tornade de lettres : les lettres éparpillées se rassemblent en tuiles d'acronyme */
const AcroStorm: React.FC<{y: number; rows: [number, string, string][]; out?: number; tw?: number}> = ({y, rows, out, tw = 150}) => {
  const t = useT();
  if (!nxIn(t, rows[0][0] - 0.05, out)) return null;
  return <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: rows.length * (tw + 50), zIndex: 9, opacity: atOut(t, out)}}>
    {rows.map(([ra, w, c], r) => {
      const n = w.length, gap = 14, x0 = 540 - (n * tw + (n - 1) * gap) / 2, ty = r * (tw + 50);
      return w.split('').map((ch, i) => {
        const a = ra + i * 0.08, q = sp(t, a, 7, 11);
        if (t < a) return null;
        const sx = nxR(r * 13 + i) * 900 - 60, sy = -380 + nxR(r * 13 + i, 2) * 900 - ty, sr = (nxR(r * 13 + i, 3) - 0.5) * 540;
        const x = lerp(sx, x0 + i * (tw + gap), q), yy = lerp(sy, ty, q);
        const glow = cl(1 - prog(t, a + 0.35, a + 1.1)) * (q > 0.9 ? 1 : 0);
        return <div key={`${r}-${i}`} style={{position: 'absolute', left: x, top: yy, width: tw, height: tw * 1.12, ...nb(c, 7), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: tw * 0.66, color: '#fff', transform: `rotate(${sr * (1 - Math.min(1, q))}deg) scale(${0.4 + 0.6 * Math.min(1.08, q)})`, boxShadow: `7px 7px 0 ${NBK}, 0 0 ${46 * glow}px ${18 * glow}px ${c}88`}}>{ch}</div>;
      });
    })}
  </div>;
};
/* 2 — décodeur d'acronyme : chaque mot prononcé allume sa lettre */
const AcroDecode: React.FC<{y: number; at: number; acro: string; c: string; words: [number, string, number, number][]; out?: number; label?: string}> = ({y, at, acro, c, words, out, label = 'DÉCODAGE'}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const k = Math.min(1.05, sp(t, at, 9, 12));
  const n = acro.length, tw = 128, gap = 16, x0 = (1000 - (n * tw + (n - 1) * gap)) / 2;
  const lit = (i: number) => words.filter((w) => w[2] === i && t >= w[0]).length > 0;
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{display: 'flex', justifyContent: 'center', marginBottom: 14}}><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 4, color: c, background: '#fff', border: `3px solid ${NBK}`, borderRadius: 10, padding: '4px 14px'}}>{label} · {acro}</span></div>
    <div style={{position: 'relative', height: tw * 1.1 + 20}}>
      {acro.split('').map((ch, i) => {
        const on = lit(i), fl = on ? prog(t, words.find((w) => w[2] === i)![0], words.find((w) => w[2] === i)![0] + 0.4, easeOut) : 0;
        return <div key={i} style={{position: 'absolute', left: x0 + i * (tw + gap), top: 0, width: tw, height: tw * 1.1, ...nb(on ? c : '#fff', 6), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 82, color: on ? '#fff' : INK, transform: `perspective(600px) rotateY(${(1 - fl) * (on ? 180 : 0)}deg)`}}>{ch}</div>;
      })}
    </div>
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px 16px', padding: '0 10px'}}>
      {words.map(([wa, w, , hi], i) => {
        if (t < wa) return null;
        const q = Math.min(1.06, sp(t, wa, 10, 12));
        return <div key={i} style={{...nb('#fff', 5), borderColor: NBK, padding: '8px 18px', fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: INK, transform: `translateY(${(1 - Math.min(1, q)) * 50}px) scale(${q})`}}>
          {w.slice(0, hi)}<span style={{color: c, fontSize: 54, textDecoration: `underline 6px ${c}`}}>{w[hi]}</span>{w.slice(hi + 1)}
        </div>;
      })}
    </div>
  </div>;
};
/* 3 — radar sur une vraie photo : les dangers se révèlent au passage du faisceau */
const SiteRadar: React.FC<{y: number; at: number; src: string; c: string; pins: [number, string, string, number, number][]; tag: string; out?: number; h?: number}> = ({y, at, src, c, pins, tag, out, h = 640}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const q = sp(t, at, 9, 12), ang = (t - at) * 150;
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, height: h, zIndex: 8, opacity: atOut(t, out), transform: `scale(${0.86 + 0.14 * Math.min(1, q)}) rotate(${(1 - Math.min(1, q)) * -3}deg)`}}>
    <div style={{position: 'absolute', inset: 0, ...nb('#000', 9), borderColor: NBK, overflow: 'hidden'}}>
      <Img src={PH(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 + (t - at) * 0.01})`, filter: 'saturate(0.8) brightness(0.72)'}} />
      <div style={{position: 'absolute', left: '50%', top: '50%', width: 1400, height: 1400, marginLeft: -700, marginTop: -700, borderRadius: '50%', background: `conic-gradient(from ${ang}deg, ${c}00 0deg, ${c}00 300deg, ${c}66 355deg, ${c}cc 360deg)`, mixBlendMode: 'screen'}} />
      {[160, 300, 440].map((r) => <div key={r} style={{position: 'absolute', left: 490 - r, top: h / 2 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `2px solid ${c}88`}} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2, height: 2, background: `${c}55`}} /><div style={{position: 'absolute', top: 0, bottom: 0, left: 490, width: 2, background: `${c}55`}} />
    </div>
    <div style={{position: 'absolute', left: 18, top: 18, zIndex: 2}}><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: '#fff', background: c, border: `3px solid ${NBK}`, borderRadius: 8, padding: '5px 12px'}}>{tag}</span></div>
    {pins.map(([pa, l, ic, px, py], i) => {
      if (t < pa) return null;
      const pk = Math.min(1.1, sp(t, pa, 10, 10)), pr = ((t - pa) * 1.2) % 1;
      const right = px > 0.6;
      return <div key={i} style={{position: 'absolute', left: px * 980, top: py * h, zIndex: 3}}>
        <div style={{position: 'absolute', left: -60 * pr - 14, top: -60 * pr - 14, width: 28 + 120 * pr, height: 28 + 120 * pr, borderRadius: '50%', border: `4px solid ${AT_R}`, opacity: 1 - pr}} />
        <div style={{position: 'absolute', left: -16, top: -16, width: 32, height: 32, borderRadius: 16, background: AT_R, border: `4px solid #fff`, transform: `scale(${pk})`}} />
        <div style={{position: 'absolute', top: -30, [right ? 'right' : 'left']: 30, ...nb('#fff', 5), borderColor: NBK, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap', transform: `scale(${pk})`, transformOrigin: right ? '100% 50%' : '0 50%'}}><Ico n={ic} size={34} c={AT_R} /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: INK}}>{l}</span></div>
      </div>;
    })}
  </div>;
};
/* 4 — coactivité : deux entreprises se rapprochent, la zone d'interférence s'allume, le bouclier PDP se pose */
const CoactVenn: React.FC<{y: number; at: number; join: number; shield: number; a: string; b: string; zone: string; c: string; out?: number}> = ({y, at, join, shield, a, b, zone, c, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const qa = Math.min(1, sp(t, at, 9, 12)), j = sp(t, join, 7, 12);
  const R = 210, ca = lerp(230, 380, j), cb = lerp(770, 620, j), cy = 300;
  const pulse = t > join + 0.3 && t < shield ? 0.55 + 0.45 * Math.sin((t - join) * 9) : 0.9;
  const sk = t >= shield ? sp(t, shield, 8, 9) : 0, sy = lerp(-420, 0, Math.min(1, sk));
  const shock = t >= shield + 0.25 ? prog(t, shield + 0.25, shield + 1.0, easeOut) : 0;
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: 640, zIndex: 8, opacity: atOut(t, out) * qa}}>
    <svg width={1000} height={640} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id="nxcvA"><circle cx={ca} cy={cy} r={R} /></clipPath>
        <pattern id="nxcvH" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={22} height={22} fill={AT_R} /><rect width={10} height={22} fill="#fff" opacity={0.35} /></pattern></defs>
      <circle cx={ca} cy={cy} r={R} fill={`${AT_B}22`} stroke={NBK} strokeWidth={6} />
      <circle cx={cb} cy={cy} r={R} fill={`${AT_O}22`} stroke={NBK} strokeWidth={6} />
      {j > 0.2 && <circle cx={cb} cy={cy} r={R} fill="url(#nxcvH)" clipPath="url(#nxcvA)" opacity={pulse * cl((j - 0.2) * 2)} />}
      {shock > 0 && <circle cx={500} cy={cy} r={120 + 300 * shock} fill="none" stroke={c} strokeWidth={10 * (1 - shock)} opacity={1 - shock} />}
    </svg>
    <div style={{position: 'absolute', left: ca - 170, top: cy - 70, width: 200, textAlign: 'center'}}><Ico n="Factory" size={64} c={AT_B} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: INK, lineHeight: 1.05}}>{a}</div></div>
    <div style={{position: 'absolute', left: cb - 30, top: cy - 70, width: 200, textAlign: 'center'}}><Ico n="Truck" size={64} c={AT_O} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 27, color: INK, lineHeight: 1.05}}>{b}</div></div>
    {j > 0.5 && t < shield + 0.2 && <div style={{position: 'absolute', left: 500, top: cy + R - 10, transform: 'translateX(-50%)', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#fff', background: AT_R, border: `3px solid ${NBK}`, borderRadius: 10, padding: '6px 16px', whiteSpace: 'nowrap', opacity: cl((j - 0.5) * 3)}}>{zone}</div>}
    {sk > 0 && <div style={{position: 'absolute', left: 500 - 95, top: cy - 120 + sy, width: 190, height: 230}}>
      <svg width={190} height={230} viewBox="0 0 190 230"><path d="M 95 8 L 178 40 L 178 112 C 178 168 140 204 95 222 C 50 204 12 168 12 112 L 12 40 Z" fill={c} stroke={NBK} strokeWidth={8} /><path d="M 95 26 L 160 52 L 160 112 C 160 156 132 186 95 202" fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} /></svg>
      <div style={{position: 'absolute', left: 0, top: 70, width: 190, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 56, color: '#fff'}}>PDP</div>
    </div>}
  </div>;
};
/* 5 — bord de toiture : la chute de hauteur, puis le garde-corps qui se dresse et le balisage qui se déroule */
const HeightGuard: React.FC<{y: number; at: number; rail: number; tape: number; out?: number; labels?: [string, string, string]}> = ({y, at, rail, tape, out, labels = ['CHUTE DE HAUTEUR', 'PROTECTION COLLECTIVE', 'BALISAGE DE LA ZONE']}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const q = Math.min(1, sp(t, at, 9, 12));
  const rk = prog(t, rail, rail + 1.0, easeOut), tk = prog(t, tape, tape + 1.2, easeInOut);
  const danger = t < rail + 0.4 ? 0.5 + 0.5 * Math.sin((t - at) * 8) : 0;
  const posts = [140, 230, 320, 410, 500, 590, 680];
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: 640, zIndex: 8, opacity: atOut(t, out) * q, transform: `translateY(${(1 - q) * 60}px)`}}>
    <svg width={1000} height={640} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={4} y={4} width={992} height={632} rx={22} fill="#EAF3FF" stroke={NBK} strokeWidth={6} />
      <rect x={60} y={300} width={640} height={320} fill="#D9D2C2" stroke={NBK} strokeWidth={6} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((cc) => <rect key={`${r}${cc}`} x={100 + cc * 150} y={340 + r * 90} width={90} height={56} fill="#9EC5FF" stroke={NBK} strokeWidth={4} />))}
      <polygon points="40,300 720,300 700,272 60,272" fill="#8C5A3C" stroke={NBK} strokeWidth={6} />
      <rect x={4} y={600} width={992} height={36} fill="#B9B2A2" />
      {danger > 0 && <path d="M 700 270 Q 820 330 840 590" fill="none" stroke={AT_R} strokeWidth={9} strokeDasharray="18 14" opacity={danger} />}
      {posts.map((px, i) => { const h = 92 * cl(rk * 1.4 - i * 0.06); return <rect key={px} x={px - 6} y={272 - h} width={12} height={h} fill={AT_Y} stroke={NBK} strokeWidth={3} />; })}
      <line x1={134} y1={186} x2={134 + 552 * cl(rk * 1.3 - 0.3)} y2={186} stroke={AT_Y} strokeWidth={12} strokeLinecap="round" />
      <line x1={134} y1={186} x2={134 + 552 * cl(rk * 1.3 - 0.3)} y2={186} stroke={NBK} strokeWidth={3} />
      <line x1={134} y1={230} x2={134 + 552 * cl(rk * 1.3 - 0.45)} y2={230} stroke={AT_Y} strokeWidth={9} strokeLinecap="round" />
      <defs><pattern id="nxTape" width={40} height={24} patternUnits="userSpaceOnUse"><rect width={20} height={24} fill={AT_R} /><rect x={20} width={20} height={24} fill="#fff" /></pattern></defs>
      <rect x={720} y={560} width={260 * tk} height={24} fill="url(#nxTape)" stroke={NBK} strokeWidth={3} />
      {tk > 0.3 && <g transform={`translate(${740 + 200 * tk}, 506) scale(${cl((tk - 0.3) * 3)})`}><polygon points="0,90 28,0 56,90" fill={AT_O} stroke={NBK} strokeWidth={4} /><rect x={10} y={40} width={36} height={12} fill="#fff" /></g>}
    </svg>
    <div style={{position: 'absolute', left: 560, top: 140, width: 90, height: 140}}>
      <svg width={90} height={140} viewBox="0 0 90 140"><circle cx={45} cy={26} r={18} fill="#6B4A32" stroke={NBK} strokeWidth={4} /><path d="M 22 20 Q 45 -6 68 20 Z" fill={AT_Y} stroke={NBK} strokeWidth={4} /><rect x={24} y={46} width={42} height={50} rx={10} fill={AT_O} stroke={NBK} strokeWidth={4} /><rect x={28} y={94} width={14} height={40} fill="#2F3B52" stroke={NBK} strokeWidth={3} /><rect x={48} y={94} width={14} height={40} fill="#2F3B52" stroke={NBK} strokeWidth={3} /></svg>
    </div>
    {danger > 0 && <div style={{position: 'absolute', right: 26, top: 120, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#fff', background: AT_R, border: `3px solid ${NBK}`, borderRadius: 10, padding: '6px 14px', transform: `scale(${0.95 + 0.05 * danger})`}}>{labels[0]}</div>}
    {rk > 0.6 && <div style={{position: 'absolute', left: 120, top: 60, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#fff', background: AT_G, border: `3px solid ${NBK}`, borderRadius: 10, padding: '6px 14px', transform: `scale(${Math.min(1.05, sp(t, rail + 0.6, 10, 11))})`}}>✓ {labels[1]}</div>}
    {tk > 0.5 && <div style={{position: 'absolute', right: 26, top: 440, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: INK, background: '#fff', border: `3px solid ${NBK}`, borderRadius: 10, padding: '6px 12px', transform: `scale(${Math.min(1.05, sp(t, tape + 0.6, 10, 11))})`}}>{labels[2]}</div>}
  </div>;
};
/* 6 — ruche à six alvéoles autour du document central */
const HexSix: React.FC<{y: number; at: number; center: string; c: string; items: [number, string, string][]; out?: number}> = ({y, at, center, c, items, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const ck = Math.min(1.08, sp(t, at, 9, 11)), cx = 500, cy = 390, R = 300;
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: 790, zIndex: 8, opacity: atOut(t, out)}}>
    <svg width={1000} height={790} style={{position: 'absolute', left: 0, top: 0}}>
      {items.map(([ia], i) => { const an = (-90 + i * 60) * Math.PI / 180, k = prog(t, ia - 0.1, ia + 0.4, easeOut); return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(an) * R * k} y2={cy + Math.sin(an) * R * k} stroke={c} strokeWidth={8} strokeDasharray="4 12" strokeLinecap="round" />; })}
    </svg>
    <div style={{position: 'absolute', left: cx - 120, top: cy - 120, width: 240, height: 240, ...nb(c, 8), borderRadius: 120, borderColor: NBK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${ck})`}}><Ico n="ShieldPlus" size={70} c="#fff" /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 50, color: '#fff'}}>{center}</div></div>
    {items.map(([ia, l, ic], i) => {
      if (t < ia) return null;
      const an = (-90 + i * 60) * Math.PI / 180, k = Math.min(1.08, sp(t, ia, 10, 11));
      const x = cx + Math.cos(an) * R, yy = cy + Math.sin(an) * R;
      return <div key={i} style={{position: 'absolute', left: x - 135, top: yy - 118, width: 270, height: 236, transform: `scale(${k}) rotate(${(1 - Math.min(1, k)) * 60}deg)`}}>
        <div style={{position: 'absolute', inset: 0, background: NBK, clipPath: 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)'}} />
        <div style={{position: 'absolute', inset: 7, background: '#fff', clipPath: 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '0 34px', textAlign: 'center'}}>
          <Ico n={ic} size={50} c={c} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 23, color: INK, lineHeight: 1.05}}>{l}</div>
        </div>
      </div>;
    })}
  </div>;
};
/* 7 — tableau à volets (type tableau des départs) : chaque cellule défile puis se fige */
const NX_CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÉ';
const FlapBoard: React.FC<{y: number; at: number; head: string[]; rows: [number, string[], string, string][]; out?: number}> = ({y, at, head, rows, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const k = Math.min(1.04, sp(t, at, 9, 12)), W = [320, 300, 340];
  const cell = (s: string, a: number, fs: number, c: string) => <span style={{fontFamily: MONO, fontWeight: 800, fontSize: fs, color: c, letterSpacing: 1}}>{s.split('').map((ch, j) => {
    const st = a + 0.25 + j * 0.05; if (t < a) return ' ';
    if (t >= st || ch === ' ') return ch;
    return NX_CH[Math.floor(nxR(j + Math.floor(t * 24), 5) * NX_CH.length)];
  }).join('')}</span>;
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#1B2233', 8), borderColor: NBK, overflow: 'hidden', padding: 14}}>
      <div style={{display: 'flex', padding: '6px 0 14px'}}>{head.map((h, i) => <div key={i} style={{width: W[i], paddingLeft: 18, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: AT_Y}}>{h}</div>)}</div>
      {rows.map(([ra, cells, ic, c], i) => {
        const fk = prog(t, ra, ra + 0.4, easeOut);
        return <div key={i} style={{display: 'flex', alignItems: 'center', height: 150, marginTop: 10, borderRadius: 12, background: t >= ra ? '#26304A' : '#20283C', transform: `perspective(900px) rotateX(${(1 - fk) * -90}deg)`, transformOrigin: '50% 0%', borderLeft: `12px solid ${t >= ra ? c : '#20283C'}`}}>
          {cells.map((s, j) => <div key={j} style={{width: W[j] - (j === 0 ? 12 : 0), paddingLeft: 18, display: 'flex', alignItems: 'center', gap: 14}}>
            {j === 0 && t >= ra && <Ico n={ic} size={46} c={c} />}
            {cell(s, ra + j * 0.25, j === 0 ? 46 : 38, j === 0 ? '#fff' : '#E8EEF8')}
          </div>)}
        </div>;
      })}
    </div>
  </div>;
};
/* 8 — lingots d'or : les trois impératifs à retenir */
const GoldBars: React.FC<{y: number; items: [number, string, string][]; out?: number}> = ({y, items, out}) => {
  const t = useT();
  if (!nxIn(t, items[0][0], out)) return null;
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, zIndex: 9, opacity: atOut(t, out)}}>
    {items.map(([ia, ttl, txt], i) => {
      if (t < ia) return null;
      const q = sp(t, ia, 8, 9), sh = prog(t, ia + 0.4, ia + 1.4, easeInOut);
      return <div key={i} style={{position: 'relative', height: 210, marginBottom: 26, transform: `translateY(${(1 - Math.min(1, q)) * -500}px)`, opacity: cl(q * 2)}}>
        <div style={{position: 'absolute', inset: 0, clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0 100%)', background: NBK}} />
        <div style={{position: 'absolute', left: 6, right: 6, top: 6, bottom: 6, clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0 100%)', background: 'linear-gradient(180deg, #FFE38A 0%, #F2B705 45%, #C98A00 100%)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 26, padding: '0 70px'}}>
          <div style={{position: 'absolute', top: -40, bottom: -40, width: 120, left: `${-20 + sh * 120}%`, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)', transform: 'skewX(-20deg)'}} />
          <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 62, color: '#5A3B00', textShadow: '0 2px 0 rgba(255,255,255,0.6), 0 -2px 0 rgba(0,0,0,0.25)', minWidth: 230}}>{ttl}</div>
          <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 32, color: '#3D2800', lineHeight: 1.12}}>{txt}</div>
        </div>
      </div>;
    })}
  </div>;
};
/* 9 — juridiction : du drapeau français au globe, l'épingle se plante au Burkina Faso */
const FrFlag: React.FC<{w: number}> = ({w}) => <svg width={w} height={w * 2 / 3} style={{border: `4px solid ${NBK}`, borderRadius: 8, display: 'block'}}><rect width={w / 3} height={w} fill="#0055A4" /><rect x={w / 3} width={w / 3} height={w} fill="#fff" /><rect x={2 * w / 3} width={w / 3} height={w} fill="#EF4135" /></svg>;
const JurisMap: React.FC<{y: number; at: number; globe: number; pin: number; stamp: number; out?: number}> = ({y, at, globe, pin, stamp, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const fk = Math.min(1.06, sp(t, at, 9, 11)), gk = t >= globe ? Math.min(1.06, sp(t, globe, 9, 11)) : 0;
  const arc = prog(t, globe + 0.3, pin, easeInOut), pk = t >= pin ? sp(t, pin, 9, 8) : 0;
  const ph = (t - at) * 0.9, R = 190, gx = 720, gy = 330;
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: 720, zIndex: 8, opacity: atOut(t, out)}}>
    <div style={{position: 'absolute', left: 20, top: 150, width: 330, ...nb('#fff', 7), borderColor: NBK, padding: 22, transform: `scale(${fk}) rotate(${(1 - Math.min(1, fk)) * -10}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <FrFlag w={170} /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.08}}>Appellations réglementaires françaises</div>
    </div>
    <svg width={1000} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M 350 280 Q 520 40 ${gx - 20} ${gy - 40}`} fill="none" stroke={AT_B} strokeWidth={7} strokeDasharray="16 12" pathLength={1} style={{strokeDasharray: `${arc} 1`}} />
      {gk > 0 && <g transform={`translate(${gx}, ${gy}) scale(${gk})`}>
        <circle r={R} fill="#9EC5FF" stroke={NBK} strokeWidth={7} />
        {[0, 1, 2, 3, 4, 5].map((i) => { const rx = Math.abs(Math.cos(ph + i * Math.PI / 6)) * R; return <ellipse key={i} rx={rx} ry={R} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} />; })}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((v) => <line key={v} x1={-Math.sqrt(1 - v * v) * R} y1={v * R} x2={Math.sqrt(1 - v * v) * R} y2={v * R} stroke="#fff" strokeWidth={3} opacity={0.7} />)}
        <path d="M -40 -80 C 10 -100 70 -70 80 -20 C 90 30 50 50 40 110 C 20 140 -10 120 -20 80 C -30 40 -90 20 -90 -20 C -90 -60 -70 -70 -40 -80 Z" fill={AT_G} stroke={NBK} strokeWidth={5} opacity={0.9} />
      </g>}
    </svg>
    {pk > 0 && <div style={{position: 'absolute', left: gx - 20, top: gy - 70 + (1 - Math.min(1, pk)) * -260}}>
      <svg width={40} height={60}><path d="M 20 58 C 20 58 2 30 2 20 A 18 18 0 0 1 38 20 C 38 30 20 58 20 58 Z" fill={AT_R} stroke={NBK} strokeWidth={4} /><circle cx={20} cy={20} r={7} fill="#fff" /></svg>
    </div>}
    {pk > 0.6 && <div style={{position: 'absolute', left: gx - 150, top: gy + R + 30, width: 300, display: 'flex', alignItems: 'center', gap: 12, ...nb('#fff', 5), borderColor: NBK, padding: '8px 14px', transform: `scale(${Math.min(1.05, sp(t, pin + 0.3, 10, 11))})`}}><BfFlag w={66} /><span style={{fontFamily: sansFont, fontWeight: 900, fontSize: 28, color: INK, lineHeight: 1.05}}>Burkina Faso ou ailleurs</span></div>}
    {t >= stamp && <Stamp2 x={500} y={730} at={stamp} l="VÉRIFIER LA LOI LOCALE" c={AT_R} fs={44} />}
  </div>;
};
/* 10 — escalier des capacités : chaque marche monte quand elle est citée */
const StairFive: React.FC<{y: number; at: number; c: string; steps: [number, string, string, string][]; out?: number}> = ({y, at, c, steps, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const n = steps.length, W = 186, gap = 8;
  const cur = steps.filter((s) => t >= s[0]).length - 1;
  const mk = cur >= 0 ? sp(t, steps[cur][0], 9, 10) : 0;
  const prevX = cur > 0 ? (cur - 1) * (W + gap) : 0, mx = lerp(prevX, cur * (W + gap), Math.min(1, mk));
  const hh = (i: number) => 220 + i * 95;
  const hop = Math.sin(Math.min(1, mk) * Math.PI) * 90;
  return <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: 820, zIndex: 8, opacity: atOut(t, out)}}>
    {steps.map(([sa, l, ic, sub], i) => {
      const k = t >= sa ? Math.min(1, sp(t, sa, 9, 12)) : 0, h = hh(i);
      return <div key={i} style={{position: 'absolute', left: i * (W + gap), top: 820 - h * Math.max(0.12, k), width: W, height: h * Math.max(0.12, k), ...nb(k > 0 ? c : '#EEE9DD', 6), borderColor: k > 0 ? NBK : '#C9C3B3', boxShadow: k > 0 ? `6px 6px 0 ${NBK}` : 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 18, gap: 8}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, color: k > 0 ? '#FFE9A8' : '#B5AE9E'}}>0{i + 1}</div>
        {k > 0.5 && <><Ico n={ic} size={50} c="#fff" /><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 25, color: '#fff', textAlign: 'center', lineHeight: 1.05, padding: '0 6px'}}>{l}</div><div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 18, color: '#fff', opacity: 0.9, textAlign: 'center', lineHeight: 1.1, padding: '0 10px'}}>{sub}</div></>}
      </div>;
    })}
    {cur >= 0 && <div style={{position: 'absolute', left: mx + W / 2 - 40, top: 820 - hh(cur) - 92 - hop}}>
      <svg width={80} height={92} viewBox="0 0 80 92"><path d="M 12 38 Q 40 -2 68 38 Z" fill={AT_Y} stroke={NBK} strokeWidth={5} /><rect x={6} y={36} width={68} height={10} rx={5} fill={AT_Y} stroke={NBK} strokeWidth={4} /><circle cx={40} cy={62} r={20} fill="#6B4A32" stroke={NBK} strokeWidth={4} /></svg>
    </div>}
  </div>;
};
/* 11 — bouclier qui s'assemble bande par bande : les actions clés du plan de prévention */
const ShieldBands: React.FC<{y: number; at: number; c: string; title: string; bands: [number, string, string, string][]; out?: number}> = ({y, at, c, title, bands, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const n = bands.length, H = 760, W = 760, bh = (H - 120 - 120) / n;
  const ok = t >= bands[n - 1][0] + 0.6 ? prog(t, bands[n - 1][0] + 0.6, bands[n - 1][0] + 1.2, easeOut) : 0;
  const clip = 'path("M 380 0 L 750 110 L 750 380 C 750 560 590 690 380 760 C 170 690 10 560 10 380 L 10 110 Z")';
  return <div style={{position: 'absolute', left: 160, top: y, width: W, height: H, zIndex: 8, opacity: atOut(t, out)}}>
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}><path d="M 380 0 L 750 110 L 750 380 C 750 560 590 690 380 760 C 170 690 10 560 10 380 L 10 110 Z" fill="#F4F1E8" stroke="#C9C3B3" strokeWidth={6} strokeDasharray="18 12" /></svg>
    <div style={{position: 'absolute', inset: 0, clipPath: clip}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 120, background: c, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 14, fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: '#fff', opacity: prog(t, at, at + 0.4)}}>{title}</div>
      {bands.map(([ba, l, ic, sub], i) => {
        const k = t >= ba ? sp(t, ba, 9, 12) : 0, dir = i % 2 ? 1 : -1;
        return <div key={i} style={{position: 'absolute', left: 0, top: 120 + i * bh, width: W, height: bh, background: i % 2 ? '#fff' : `${c}1F`, borderTop: `5px solid ${NBK}`, transform: `translateX(${(1 - Math.min(1, k)) * dir * W}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
          <Ico n={ic} size={44} c={c} /><div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 34, color: INK, lineHeight: 1}}>{l}</div><div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 20, color: '#4A5263', marginTop: 3}}>{sub}</div></div>
        </div>;
      })}
      <div style={{position: 'absolute', left: 0, top: H - 120, width: W, height: 120, background: c, borderTop: `5px solid ${NBK}`, display: 'flex', justifyContent: 'center', paddingTop: 14, opacity: cl(ok * 2)}}><Ico n="ShieldCheck" size={56} c="#fff" /></div>
    </div>
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}><path d="M 380 0 L 750 110 L 750 380 C 750 560 590 690 380 760 C 170 690 10 560 10 380 L 10 110 Z" fill="none" stroke={NBK} strokeWidth={10} opacity={cl(ok * 1.2 + 0.25)} />{ok > 0 && <path d="M 380 0 L 750 110 L 750 380 C 750 560 590 690 380 760 C 170 690 10 560 10 380 L 10 110 Z" fill="none" stroke={AT_Y} strokeWidth={14} pathLength={1} strokeDasharray={`${ok} 1`} />}</svg>
  </div>;
};
/* 12 — barre de recherche : la question se tape, puis s'ouvre en appel au commentaire */
const SearchAsk: React.FC<{y: number; at: number; q: string; typeEnd: number; open: number; out?: number}> = ({y, at, q, typeEnd, open, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const k = Math.min(1.05, sp(t, at, 9, 12)), n = Math.round(q.length * prog(t, at + 0.2, typeEnd)), caret = Math.floor(t * 3) % 2 === 0;
  const ok = t >= open ? Math.min(1.05, sp(t, open, 9, 11)) : 0;
  return <div style={{position: 'absolute', left: 60, top: y, width: 960, zIndex: 9, opacity: atOut(t, out), transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
    <div style={{...nb('#fff', 8), borderColor: NBK, borderRadius: 60, display: 'flex', alignItems: 'center', gap: 18, padding: '22px 30px'}}>
      <Ico n="Search" size={50} c={AT_B} />
      <div style={{flex: 1, fontFamily: sansFont, fontWeight: 800, fontSize: 38, color: INK, lineHeight: 1.15}}>{q.slice(0, n)}<span style={{opacity: caret && t < open ? 1 : 0, color: AT_B}}>|</span></div>
    </div>
    {ok > 0 && <div style={{marginTop: 34, display: 'flex', justifyContent: 'center'}}>
      <div style={{...nb(AT_Y, 8), borderColor: NBK, padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${ok}) rotate(${(1 - Math.min(1, ok)) * 8}deg)`}}>
        <Ico n="MessageCircle" size={64} c={INK} /><div><div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 44, color: INK, lineHeight: 1}}>Votre réponse</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: INK, marginTop: 8}}>EN COMMENTAIRE</div></div>
      </div>
    </div>}
  </div>;
};
/* 13 — fiche-document en héros : entre en pivotant en 3D, puis reste au centre */
const DocHero: React.FC<{y: number; at: number; e: DocE; c: string; n: number; out?: number}> = ({y, at, e, c, n, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const q = sp(t, at, 8, 12), ry = (1 - Math.min(1, q)) * -95;
  return <div style={{position: 'absolute', left: 110, top: y, zIndex: 8, opacity: atOut(t, out) * cl(q * 2), transform: `perspective(1400px) rotateY(${ry}deg) scale(${0.8 + 0.2 * Math.min(1.04, q)})`, transformOrigin: '0% 50%'}}><DocSheetHero e={e} c={c} n={n} /></div>;
};
/* 14 — deux couloirs d'activité qui se croisent : l'intervention extérieure et l'activité habituelle */
const TwoLanes: React.FC<{y: number; at: number; a: [number, string, string, string]; b: [number, string, string, string]; cross: number; shield: number; out?: number}> = ({y, at, a, b, cross, shield, out}) => {
  const t = useT();
  if (!nxIn(t, at, out)) return null;
  const lane = ([la, l, ic, c]: [number, string, string, string], i: number) => {
    const k = t >= la ? Math.min(1, sp(t, la, 9, 12)) : 0, run = t >= la ? ((t - la) * 0.18) % 1 : 0;
    const x = i === 0 ? lerp(40, 760, run) : lerp(760, 40, run);
    return <div key={i} style={{position: 'absolute', left: 0, top: i * 230, width: 980, height: 190, ...nb(k > 0 ? '#fff' : '#F1EEE6', 6), borderColor: k > 0 ? NBK : '#C9C3B3', opacity: Math.max(0.3, k), overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 46, background: k > 0 ? c : '#DDD7C8', display: 'flex', alignItems: 'center', paddingLeft: 18, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#fff'}}>{l}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 118, height: 6, background: `repeating-linear-gradient(90deg, ${c}66 0 30px, transparent 30px 50px)`}} />
      {k > 0 && <div style={{position: 'absolute', left: x, top: 62, width: 120, height: 110, ...nb(c, 5), borderColor: NBK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={64} c="#fff" /></div>}
    </div>;
  };
  const ck = t >= cross ? prog(t, cross, cross + 0.5, easeOut) : 0, fl = t >= cross && t < shield ? 0.5 + 0.5 * Math.sin((t - cross) * 10) : 0;
  const sk = t >= shield ? Math.min(1.08, sp(t, shield, 9, 9)) : 0;
  return <div style={{position: 'absolute', left: 50, top: y, width: 980, height: 420, zIndex: 8, opacity: atOut(t, out)}}>
    {lane(a, 0)}{lane(b, 1)}
    {ck > 0 && <div style={{position: 'absolute', left: 490 - 210 * ck, top: 196 - 26, width: 420 * ck, height: 52, background: AT_R, border: `4px solid ${NBK}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', boxShadow: `0 0 ${30 * fl}px ${10 * fl}px ${AT_R}99`}}>INTERVENTION CROISÉE</div>}
    {sk > 0 && <div style={{position: 'absolute', left: 840, top: 196 - 85, width: 140, height: 170, transform: `scale(${sk})`}}><svg width={140} height={170} viewBox="0 0 190 230"><path d="M 95 8 L 178 40 L 178 112 C 178 168 140 204 95 222 C 50 204 12 168 12 112 L 12 40 Z" fill={AT_B} stroke={NBK} strokeWidth={9} /></svg><div style={{position: 'absolute', left: 0, top: 52, width: 140, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 42, color: '#fff'}}>PDP</div></div>}
  </div>;
};

export const _dz = [AcroStorm, AcroDecode, SiteRadar, CoactVenn, HeightGuard, HexSix, FlapBoard, GoldBars, JurisMap, StairFive, ShieldBands, SearchAsk, DocHero, TwoLanes, DocRail, LifeSeven, FamTemple, GearDuo, DocFan, Confusion, Presence, VennExpo, FormulaHero, RiskMatrix, ExampleCard, BugCard, HierLadder, PlasterFX, CodeChip, RiskCombo, ProcFlow, CodeCard, StepOrbit, QhseTiles, LetterHero, ConsoleCard, NormMap, SmiMerge, PollCard, CheckCard, WordByWord, DocDuel, SeqSteps, CompareTable, ZoomScale, QList, CritHero, PGGauge, SevLadder, ScaleDuo, ScoreCalc, ClassGrid, RiskGrid, EvalSheet, DuoCard, FinalCase, TermTrio, DefBuild, CaseGrid, SevMeter, Iceberg, TriCompare, ActionTrack, QuoteCard, CountryCard, TriQuestion];
const DpIntro: React.FC = () => {
  const t = useT();
  return <>
    <Floaters icons={['FileWarning', 'Handshake', 'HardHat', 'ShieldCheck', 'ClipboardList', 'Construction']} a={0.24} b={21.8} c={NAVY} />
    {t < 7.0 && <>
      <VerbCard x={150} y={460} w={780} at={0.3} c={NAVY} ic="FileText" l="Les acronymes du QHSE" sub="DANS LES DOCUMENTS DE PRÉVENTION" />
      <PopChip x={540} y={740} at={3.16} l="Reviennent régulièrement" c={AT_O} ic="Repeat" fs={32} />
      <AtActor id="A01" x={540} y={1330} w={380} h={380} at={1.0} c={NAVY} label="Sur le terrain" />
    </>}
    {t >= 6.9 && t < 14.04 && <>
      <PopChip x={540} y={500} at={7.0} l="Trois particulièrement importants" c={NAVY} ic="Star" fs={32} />
      <AcroStorm y={640} rows={[[9.68, 'DUERP', AT_R], [10.96, 'PDP', AT_B], [12.24, 'PPSPS', AT_O]]} out={13.8} tw={138} />
    </>}
    {t >= 14.04 && t < 18.2 && <>
      <QList y={480} at={14.04} title="DEUX QUESTIONS" c={NAVY} rows={[[14.4, 'Que signifient-ils exactement ?'], [16.12, 'À quoi servent-ils sur le terrain ?']]} />
      <AtActor id="A12" x={540} y={1330} w={380} h={380} at={14.6} c={NAVY} label="Concrètement" />
    </>}
    {t >= 18.2 && <>
      <VerbCard x={150} y={460} w={780} at={18.3} c={NAVY} ic="GraduationCap" l="Comprendre, c'est la base" sub="POUR MAÎTRISER LES OUTILS DE PRÉVENTION" />
      {t >= 19.2 && <Stamp2 x={540} y={820} at={19.36} l="LA BASE" c={AT_R} fs={72} />}
      <AtActor id="A04" x={540} y={1330} w={420} h={300} at={18.8} c={NAVY} label="Le préventeur" />
    </>}
  </>;
};
const DpDuerp: React.FC = () => {
  const t = useT();
  return <>
    <Floaters icons={['FileWarning', 'Search', 'Gauge', 'ListOrdered', 'ShieldCheck', 'TrendingUp']} a={23.0} b={92.2} c={AT_R} />
    <AcroDecode y={480} at={23.1} acro="DUERP" c={AT_R} words={[[25.24, 'Document', 0, 0], [25.72, 'Unique', 1, 0], [25.96, "d'Évaluation", 2, 2], [26.6, 'des Risques', 3, 4], [26.96, 'Professionnels', 4, 0]]} out={28.6} />
    <DocHero y={500} at={28.9} c={AT_R} n={1} out={36.3} e={{at: 28.9, t: 'DUERP', k: 'risk', ic: 'FileWarning', sub: 'RECENSER ET ÉVALUER TOUS LES RISQUES', m: [29.84, 30.52]}} />
    {t >= 31.0 && t < 36.4 && <PopChip x={540} y={1200} at={31.52} l="De façon exhaustive" c={AT_R} ic="ScanSearch" fs={32} out={36.2} />}
    {t >= 36.4 && t < 44.7 && <>
      <PopChip x={540} y={500} at={36.6} l="Un objectif clair et rigoureux" c={AT_R} ic="Target" fs={32} />
      <ProcFlow y={640} at={37.0} nodes={[[39.12, 'Identifier les risques', 'Search', AT_R], [40.64, 'Définir les actions', 'ListChecks', AT_O], [42.36, 'Protéger la santé', 'HeartPulse', AT_G], [43.28, 'et la sécurité', 'ShieldCheck', AT_B]]} />
      <AtActor id="A05" x={540} y={1330} w={420} h={360} at={37.4} c={AT_R} label="Les travailleurs" />
    </>}
    {t >= 44.7 && t < 48.6 && <>
      <VerbCard x={150} y={460} w={780} at={44.8} c={AT_R} ic="Flag" l="Le point de départ" sub="DE TOUTE DÉMARCHE DE PRÉVENTION" />
      {t >= 47.3 && <Stamp2 x={540} y={800} at={47.44} l="EN INTERNE" c={AT_R} fs={66} />}
      <AtActor id="B02" x={540} y={1330} w={420} h={400} at={45.4} c={AT_R} label="L'entreprise" />
    </>}
    {t >= 48.6 && t < 70.6 && <>
      {t < 54.4 && t >= 52.0 && <Stamp2 x={540} y={500} at={52.16} l="5 AXES" c={AT_R} fs={60} />}
      <StairFive y={560} at={48.7} c={AT_R} steps={[[54.52, 'Identifier', 'Search', 'les dangers des postes'], [58.08, 'Évaluer', 'Gauge', 'les risques associés'], [60.56, 'Hiérarchiser', 'ListOrdered', 'selon leur importance'], [64.04, 'Définir', 'ShieldCheck', 'des mesures adaptées'], [67.96, 'Suivre', 'TrendingUp', 'les actions dans le temps']]} out={70.4} />
    </>}
    {t >= 70.6 && <>
      <PopChip x={540} y={490} at={70.7} l="Une application très concrète" c={AT_R} ic="Factory" fs={30} out={92.0} />
      <SiteRadar y={570} at={72.7} src="siglesqse-gen/agroalimentaire.jpg" c={AT_R} tag="USINE AGROALIMENTAIRE · REPÉRAGE" pins={[[82.08, 'Brûlure (vapeur)', 'Flame', 0.12, 0.2], [83.88, 'Chute (sol mouillé)', 'Footprints', 0.55, 0.84], [85.44, 'Coupure (machine)', 'Scissors', 0.86, 0.42], [87.08, 'Produits chimiques', 'FlaskConical', 0.12, 0.62]]} out={92.0} h={600} />
      {t >= 89.9 && <Stamp2 x={540} y={1290} at={90.12} l="CARTOGRAPHIÉ" c={AT_R} fs={56} out={92.0} />}
    </>}
  </>;
};
const DpPdp: React.FC = () => {
  const t = useT();
  return <>
    <Floaters icons={['Handshake', 'Truck', 'Factory', 'Users', 'Network', 'ClipboardList']} a={93.4} b={157.0} c={AT_B} />
    <AcroDecode y={480} at={93.5} acro="PDP" c={AT_B} words={[[94.68, 'Plan', 0, 0], [94.9, 'de', 1, 0], [95.1, 'Prévention', 2, 0]]} out={98.9} />
    {t >= 96.1 && t < 99.0 && <PopChip x={540} y={1100} at={96.56} l="Contrairement au DUERP" c={AT_B} ic="ArrowLeftRight" fs={32} out={98.9} />}
    <CoactVenn y={500} at={99.2} join={110.12} shield={116.44} a="Entreprise utilisatrice" b="Entreprise extérieure" zone="INTERFÉRENCE" c={AT_B} out={118.9} />
    {t >= 104.2 && t < 110.0 && <PopChip x={540} y={1210} at={104.28} l="Un objectif très spécifique" c={AT_B} ic="Target" fs={30} out={109.9} />}
    {t >= 110.9 && t < 119.0 && <>
      <PopChip x={230} y={1210} at={111.2} l="Activités" c={AT_R} ic="Activity" fs={28} out={118.9} />
      <PopChip x={540} y={1210} at={112.0} l="Installations" c={AT_R} ic="Factory" fs={28} out={118.9} />
      <PopChip x={850} y={1210} at={112.96} l="Équipements" c={AT_R} ic="Wrench" fs={28} out={118.9} />
      {t >= 117.4 && <Stamp2 x={540} y={1330} at={117.6} l="LA COACTIVITÉ" c={AT_B} fs={54} out={118.9} />}
    </>}
    {t >= 119.0 && t < 140.1 && <ShieldBands y={490} at={119.1} c={AT_B} title="5 ACTIONS CLÉS" bands={[[123.76, 'Identifier', 'Search', 'les risques liés à la coactivité'], [126.48, 'Définir', 'ShieldCheck', 'des mesures communes'], [129.24, 'Répartir', 'Users', 'les responsabilités'], [132.88, 'Coordonner', 'Network', 'les interventions'], [135.44, 'Préciser', 'ClipboardList', 'les consignes strictes']]} out={140.0} />}
    {t >= 140.1 && t < 147.1 && <>
      <Photo src="amdec-gen/pompe-maintenance.jpg" x={60} y={480} w={960} h={600} at={140.2} c={AT_B} tag="SCÉNARIO · MAINTENANCE" />
      <PopChip x={300} y={1180} at={142.72} l="Entreprise extérieure" c={AT_O} ic="Truck" fs={30} />
      <PopChip x={780} y={1180} at={145.92} l="Chaudière" c={AT_R} ic="Flame" fs={30} />
    </>}
    {t >= 147.1 && <TwoLanes y={540} at={147.16} a={[147.2, 'ENTREPRISE EXTÉRIEURE · MAINTENANCE', 'Wrench', AT_O]} b={[147.84, "SALARIÉS DE L'USINE · ACTIVITÉ HABITUELLE", 'Users', AT_B]} cross={149.84} shield={153.04} out={157.0} />}
    {t >= 150.7 && t < 153.0 && <AtAudit x={540} y={1180} at={150.8} out={152.9} cls="PLAN DE PRÉVENTION ABSENT" clause={AUDIT_CLAUSE} />}
  </>;
};
const DpPpsps: React.FC = () => {
  const t = useT();
  return <>
    <Floaters icons={['HardHat', 'Construction', 'TrafficCone', 'Siren', 'Glasses', 'ShieldPlus']} a={158.2} b={220.7} c={AT_O} />
    <AcroDecode y={480} at={158.3} acro="PPSPS" c={AT_O} words={[[160.88, 'Plan', 0, 0], [161.24, 'Particulier', 1, 0], [161.76, 'de Sécurité', 2, 3], [162.52, 'et de Protection', 3, 6], [163.16, 'de la Santé', 4, 6]]} out={168.1} />
    {t >= 164.0 && t < 168.2 && <PopChip x={540} y={1180} at={167.28} l="Le secteur du BTP" c={AT_O} ic="Construction" fs={34} out={168.1} />}
    {t >= 168.2 && t < 173.5 && <>
      <VerbCard x={150} y={460} w={780} at={168.3} c={AT_O} ic="Construction" l="Chantiers soumis à coordination" sub="SÉCURITÉ ET PROTECTION DE LA SANTÉ" />
      <Photo src="epi/chantier.jpg" x={90} y={730} w={900} h={560} at={168.9} c={AT_O} tag="CHANTIER DE CONSTRUCTION" />
    </>}
    <DocHero y={500} at={173.6} c={AT_O} n={3} out={187.0} e={{at: 173.6, t: 'PPSPS', k: 'shield', ic: 'ShieldPlus', sub: "LES DISPOSITIONS PRÉVUES PAR L'ENTREPRISE INTERVENANTE", m: [175.72, 179.6]}} />
    {t >= 181.0 && t < 187.1 && <Stamp2 x={540} y={1240} at={182.24} l="DÉCLINAISON OPÉRATIONNELLE" c={AT_O} fs={44} out={187.0} />}
    {t >= 187.1 && t < 205.8 && <>
      <HexSix y={490} at={187.2} center="PPSPS" c={AT_O} items={[[192.4, 'Méthodes de travail', 'HardHat'], [194.72, 'Risques des activités', 'TriangleAlert'], [196.72, 'Mesures de prévention', 'ShieldCheck'], [198.64, 'Équipements de protection', 'Glasses'], [201.68, "Consignes d'urgence", 'Siren'], [203.12, 'Circulation et organisation', 'TrafficCone']]} out={205.7} />
      {t >= 190.1 && <Stamp2 x={540} y={1340} at={190.32} l="6 ÉLÉMENTS MAJEURS" c={AT_O} fs={48} out={205.7} />}
    </>}
    {t >= 205.8 && <>
      <PopChip x={540} y={490} at={205.9} l="Travaux de toiture" c={AT_O} ic="House" fs={32} out={220.6} />
      <HeightGuard y={580} at={206.2} rail={214.36} tape={216.96} out={220.6} />
      {t >= 215.8 && <PopChip x={300} y={1300} at={215.92} l="Chutes de hauteur" c={AT_R} ic="ArrowDown" fs={28} out={220.6} />}
      {t >= 216.9 && <PopChip x={780} y={1300} at={216.96} l="Chutes d'objets" c={AT_R} ic="Hammer" fs={28} out={220.6} />}
    </>}
  </>;
};
const DpComp: React.FC = () => {
  const t = useT();
  return <>
    <Floaters icons={['Scale', 'FileWarning', 'Handshake', 'HardHat', 'Trophy', 'Gem']} a={221.9} b={278.3} c={AT_V} />
    {t < 231.9 && <AtQuiz at={222.0} go={223.4} ans={230.6} out={231.7} q="Quel document encadre la coactivité avec une entreprise extérieure ?" opts={[['A', 'Le DUERP'], ['B', 'Le plan de prévention'], ['C', 'Le PPSPS']]} ok="B" refl="Le plan de prévention" />}
    {t >= 231.9 && t < 256.9 && <>
      <FlapBoard y={490} at={231.92} head={['DOC', 'DOMAINE', 'OBJECTIF']} rows={[[232.56, ['DUERP', 'Interne', 'Évaluer'], 'FileWarning', AT_R], [241.6, ['PDP', 'Externe', 'Coactivité'], 'Handshake', AT_B], [247.6, ['PPSPS', 'BTP', 'Sécurité'], 'HardHat', AT_O]]} out={256.8} />
      <PopChip x={540} y={1180} at={234.92} l="Les risques dans l'entreprise" c={AT_R} ic="Factory" fs={30} out={241.4} />
      <PopChip x={540} y={1180} at={242.68} l="Les entreprises extérieures" c={AT_B} ic="Truck" fs={30} out={247.4} />
      <PopChip x={540} y={1180} at={250.6} l="Les chantiers de BTP concernés" c={AT_O} ic="Construction" fs={30} out={256.8} />
    </>}
    {t >= 256.9 && t < 264.2 && <>
      <Stamp2 x={540} y={500} at={257.4} l="À RETENIR ABSOLUMENT" c={AT_V} fs={46} />
      <AtAsk y={620} at={259.1} out={264.0} q="Montrez-moi le plan de prévention de la dernière intervention extérieure." clause={ASK_CLAUSE} />
      <AtActor id="A14" x={540} y={1330} w={400} h={360} at={259.6} c={AT_V} label="L'auditeur" />
    </>}
    {t >= 264.2 && <>
      <PopChip x={540} y={490} at={264.3} l="En résumé" c={AT_V} ic="ListChecks" fs={32} out={278.2} />
      <GoldBars y={580} items={[[265.36, 'DUERP', "Évaluer les risques professionnels dans l'entreprise"], [269.16, 'PDP', "Prévenir les risques liés à l'intervention d'entreprises extérieures"], [273.56, 'PPSPS', 'Organiser la prévention sur certains chantiers de construction']]} out={278.2} />
    </>}
  </>;
};
const DpLaw: React.FC = () => {
  return <>
    <Floaters icons={['Globe', 'Scale', 'Landmark', 'MapPin', 'Gavel', 'BookOpen']} a={279.5} b={298.4} c={AT_T} />
    <PopChip x={540} y={480} at={279.6} l="Point de vigilance réglementaire" c={AT_T} ic="TriangleAlert" fs={30} out={298.3} />
    <JurisMap y={560} at={281.9} globe={286.04} pin={290.64} stamp={294.12} out={298.3} />
  </>;
};
const DpEnd: React.FC = () => {
  const t = useT();
  return <>
    <Floaters icons={['FileWarning', 'Handshake', 'HardHat', 'BookOpen', 'Search', 'MessageCircle']} a={299.6} b={OUTRO_AT} c={NAVY} />
    {t < 306.1 && <>
      <Blueprint x={80} y={520} w={920} h={420} at={299.6} label="CALQUE · CITATION · MOT À MOT" />
      <QuoteCard y={520} at={299.6} hl={['acronymes,', 'comprendre', 'documents', 'prévention.']} words={[[298.6, 'En'], [298.75, 'fin'], [298.9, 'de'], [299.0, 'compte,'], [299.28, 'en'], [299.48, 'QHSE,'], [300.2, 'maîtriser'], [300.72, 'les'], [300.8, 'acronymes,'], [301.4, "c'est"], [301.6, 'aussi'], [301.76, 'apprendre'], [302.16, 'à'], [302.32, 'véritablement'], [303.04, 'comprendre'], [303.52, 'les'], [303.68, 'documents'], [304.08, 'et'], [304.2, 'les'], [304.32, 'outils'], [304.6, 'de'], [304.68, 'prévention.']]} out={306.0} />
    </>}
    {t >= 306.1 && t < 313.1 && <>
      <SearchAsk y={520} at={306.2} q="Quelle est la différence entre un plan de prévention et un PPSPS ?" typeEnd={311.9} open={312.1} out={313.0} />
      <AtActor id="A09" x={540} y={1330} w={400} h={360} at={306.8} c={NAVY} label="À vous" />
    </>}
    <AtFiche at={313.1} />
  </>;
};
const AUDIT_CLAUSE = 'Code du travail · art. R4512-6';
const ASK_CLAUSE = 'Code du travail · art. R4512-7';
/* bandeaux de référence : textes vérifiés sur code.travail.gouv.fr, l'INRS et l'OPPBTP ; normes ISO déjà citées dans les capsules précédentes */
type AtRef = [string, string, string];
const AT_BANDS: [number, number, AtRef[]][] = [
  [2.9, 21.8, [['ISO 45001', 'ISO 45001:2018, § 6.1.2.1', 'Identification des dangers']]],
  [23.1, 92.2, [['CODE DU TRAVAIL', 'Code du travail, art. R4121-1', "Document unique d'évaluation des risques"], ['ISO 45001', 'ISO 45001:2018, § 6.1.2.2', 'Évaluation des risques pour la SST']]],
  [93.5, 157.0, [['CODE DU TRAVAIL', 'Code du travail, art. R4512-6', 'Analyse commune des risques d\'interférence'], ['CODE DU TRAVAIL', 'Code du travail, art. R4512-7', 'Plan de prévention écrit']]],
  [158.3, 220.7, [['CODE DU TRAVAIL', 'Code du travail, art. L4532-9', 'PPSPS établi avant le début des travaux'], ['ISO 45001', 'ISO 45001:2018, § 8.1.2', 'Élimination des dangers et réduction des risques']]],
  [222.0, 278.3, [['CODE DU TRAVAIL', 'Code du travail, art. R4512-6', 'Plan de prévention'], ['CODE DU TRAVAIL', 'Code du travail, art. L4532-9', 'Plan particulier de sécurité']]],
  [279.6, 298.3, [['ISO 45001', 'ISO 45001:2018, § 6.1.3', 'Exigences légales et autres exigences']]],
  [299.7, 312.9, [['ISO 45001', 'ISO 45001:2018, § 7.5', 'Informations documentées']]],
];
const AT_PROOF: Record<number, string> = {23.1: 'DUERP à jour', 93.5: 'Plan de prévention écrit', 158.3: 'PPSPS remis avant les travaux', 279.6: 'Veille réglementaire nationale'};
const AT_TAGC: Record<string, string> = {'ISO 45001': '#FFB37A', 'ISO 9001': '#9EC5FF', 'ISO 14001': '#9BE3C4', 'CODE DU TRAVAIL': '#E0C3FC'};
const AtBands: React.FC = () => {
  const t = useT();
  const b = AT_BANDS.find(([a, e]) => t >= a && t < e);
  if (!b) return null;
  const [a, e, refs] = b;
  const LH = 46, GAP = 6, BOT = 1612, n = refs.length;
  const o = 1 - prog(t, e - 0.25, e);
  const pf = AT_PROOF[a], pk = pf ? eo3((t - a - 0.6) / 0.4) : 0;
  return <>{pf && <div style={{position: 'absolute', right: 30, top: BOT - n * (LH + GAP) - 44, zIndex: 72, opacity: o * pk, transform: `translateY(${(1 - pk) * 20}px)`, display: 'flex', alignItems: 'center', gap: 8, background: '#FFF6D6', border: `3px solid ${NBK}`, borderRadius: 10, padding: '4px 12px', boxShadow: `4px 4px 0 ${AT_G}`, fontFamily: sansFont, fontWeight: 800, fontSize: 18, color: INK}}><Ico n="FolderCheck" size={24} c={AT_G} /><span style={{fontFamily: MONO, fontSize: 13, color: AT_G, letterSpacing: 1}}>PREUVE À GARDER</span>{pf}</div>}{refs.map(([tag, src, sub], i) => {
    const k = eo3((t - a - i * 0.18) / 0.5);
    const sweep = prog(t, a + 0.4 + i * 0.18, a + 1.3 + i * 0.18, easeInOut);
    const top = BOT - (n - i) * (LH + GAP);
    return <div key={i} style={{position: 'absolute', left: 30 - (1 - k) * 1100, top, width: 1020, height: LH, zIndex: 72, opacity: o, display: 'flex', alignItems: 'stretch', filter: 'drop-shadow(4px 4px 0 rgba(0,0,0,0.35))'}}>
      <div style={{width: 22, flexShrink: 0, background: TP_STRIPES(8), borderRadius: '9px 0 0 9px', border: `3px solid ${NBK}`, borderRight: 'none'}} />
      <div style={{flex: 1, minWidth: 0, background: NAVY, border: `3px solid ${NBK}`, borderLeft: 'none', borderRadius: '0 10px 10px 0', padding: '0 14px 0 12px', display: 'flex', alignItems: 'center', gap: 12, position: 'relative', overflow: 'hidden'}}>
        <div style={{flexShrink: 0, background: AT_TAGC[tag], border: `2px solid ${NBK}`, borderRadius: 4, padding: '2px 8px', fontFamily: MONO, fontWeight: 800, fontSize: 15, letterSpacing: 2, color: NBK}}>{tag}</div>
        <div style={{flexShrink: 0, fontFamily: sansFont, fontWeight: 700, fontSize: 17, color: '#E6ECF7', whiteSpace: 'nowrap'}}>{src}</div>
        <div style={{minWidth: 0, fontFamily: sansFont, fontWeight: 900, fontSize: 18, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{sub}</div>
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 80, left: -100 + sweep * 1200, background: 'linear-gradient(90deg, rgba(255,217,102,0), rgba(255,217,102,0.45), rgba(255,217,102,0))', transform: 'skewX(-20deg)'}} />
      </div>
    </div>;
  })}</>;
};
const W0: React.FC = () => (
  <Out end={21.9}>
    <Heads h={[[2.0, ["Les acronymes", "du QHSE"], [1]], [7.0, ["Trois", "incontournables"], [1]], [14.04, ["Que", "signifient-ils ?"], [1]], [18.2, ["La base", "de la prévention"], [1]]]} />
    <Ph a={2.0} b={21.95}><DpIntro /></Ph>
  </Out>
);
const W1: React.FC = () => (
  <Out end={92.3}>
    <Heads h={[[23.1, ["Le Document", "unique"], [1]], [28.9, ["Recenser", "et évaluer"], [1]], [36.48, ["Un objectif", "rigoureux"], [1]], [44.72, ["Le point", "de départ"], [1]], [48.64, ["Cinq axes", "précis"], [1]], [70.64, ["Une usine", "agroalimentaire"], [1]]]} />
    <Ph a={23.0} b={92.35}><DpDuerp /></Ph>
  </Out>
);
const W2: React.FC = () => (
  <Out end={157.1}>
    <Heads h={[[93.5, ["Le plan", "de prévention"], [1]], [99.2, ["Deux", "entreprises"], [1]], [110.12, ["Gérer", "l'interférence"], [1]], [119.04, ["Cinq actions", "clés"], [1]], [140.16, ["Un", "scénario"], [1]], [147.16, ["Une intervention", "croisée"], [1]]]} />
    <Ph a={93.4} b={157.15}><DpPdp /></Ph>
  </Out>
);
const W3: React.FC = () => (
  <Out end={220.8}>
    <Heads h={[[158.3, ["Le", "PPSPS"], [1]], [168.24, ["Les chantiers", "coordonnés"], [1]], [173.52, ["Son", "objectif"], [1]], [187.12, ["Six éléments", "majeurs"], [1]], [205.81, ["Des travaux", "de toiture"], [1]]]} />
    <Ph a={158.2} b={220.85}><DpPpsps /></Ph>
  </Out>
);
const W4: React.FC = () => (
  <Out end={278.4}>
    <Heads h={[[222.0, ["Mini", "quiz"], [1]], [231.92, ["La", "comparaison"], [1]], [256.92, ["À retenir", "absolument"], [1]], [264.24, ["En", "résumé"], [1]]]} />
    <Ph a={221.9} b={278.45}><DpComp /></Ph>
  </Out>
);
const W5: React.FC = () => (
  <Out end={298.5}>
    <Heads h={[[279.6, ["Vigilance", "réglementaire"], [1]], [286.04, ["Au Burkina Faso", "ou ailleurs"], [1]], [292.44, ["L'exigence", "absolue"], [1]]]} />
    <Ph a={279.5} b={298.55}><DpLaw /></Ph>
  </Out>
);
const W6: React.FC = () => (
  <Out end={OUTRO_AT}>
    <Heads h={[[299.6, ["Maîtriser", "les acronymes"], [1]], [306.16, ["Votre", "question"], [1]], [313.1, ["Fiche", "réflexe"], [1]]]} />
    <Ph a={299.6} b={OUTRO_AT}><DpEnd /></Ph>
  </Out>
);

/* ═════════════ Police de la vidéo : Cambria (repli Caladea embarqué) ═════════════ */
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Regular.ttf'), weight: '400'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Bold.ttf'), weight: '700'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Italic.ttf'), weight: '400', style: 'italic'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-BoldItalic.ttf'), weight: '700', style: 'italic'});
const CAMBRIA_CSS = ".cambria, .cambria * { font-family: Cambria, 'Caladea', Georgia, serif !important; }";

/* ═════════════ Couverture : orbite 3D des notions SWOT + titre en lettres-photos animées ═════════════ */
const COVER_SIG: [string, string, string][] = [['P', 'Plan', '#1F5BD8'], ['D', 'Do', '#D7263D'], ['C', 'Check', '#F5B400'], ['A', 'Act', '#14A35A']];
const KOrbitSig: React.FC<{cx: number; cy: number; at: number}> = ({cx, cy, at}) => {
  const t = useT();
  const app = Math.min(1, sp(t, at, 7, 12));
  const els = COVER_SIG.map(([n, l, c], i) => { const th = (i / COVER_SIG.length) * Math.PI * 2 + t * 0.85; return {n, l, c, x: Math.sin(th) * 410 * app, z: Math.cos(th)}; }).sort((u, v) => u.z - v.z);
  return <>{els.map(({n, l, c, x, z}) => { const sc = 0.6 + 0.4 * ((z + 1) / 2); return <div key={`${n}${l}`} style={{position: 'absolute', left: cx + x, top: cy + z * 130, transform: `translate(-50%, -50%) scale(${sc})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.35 + 0.65 * ((z + 1) / 2), zIndex: Math.round(z * 10) + 20, filter: z < -0.3 ? 'blur(1.5px)' : undefined}}><div style={{minWidth: 120, height: 120, padding: '0 14px', borderRadius: 22, background: c, border: `5px solid ${NBK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `6px 6px 0 ${NBK}`, fontFamily: sansFont, fontWeight: 900, fontSize: n.length > 3 ? 40 : 64, color: c === SwY ? NBK : '#fff', boxSizing: 'border-box', whiteSpace: 'nowrap'}}>{n}</div><div style={{...nb('#fff', 4), borderColor: NBK, padding: '3px 12px', fontFamily: sansFont, fontWeight: 900, fontSize: 22, color: INK, whiteSpace: 'nowrap'}}>{l}</div></div>; })}</>;
};
/* Couverture « triptyque éditorial » : trois panneaux photo en biais qui se dévoilent l'un après l'autre (masque en
   oblique, léger travelling), filets blancs, numéros et légendes en capitales, filet or qui souligne. */
const KTriptych: React.FC<{y: number; h: number}> = ({y, h}) => {
  const t = useT();
  const P: [string, string, string][] = [[IMG.p_usine, '01', 'ÉVALUER'], [IMG.p_form, '02', 'COORDONNER'], [IMG.p_entre, '03', 'PROTÉGER']];
  const W = 980, x0 = 50, sk = 70, gap = 14, pw = (W + sk * 2 - gap * 2) / 3;
  return (
    <div style={{position: 'absolute', left: x0, top: y, width: W, height: h, zIndex: 30}}>
      {P.map(([src, n, l], i) => {
        const a = 0.05 + i * 0.18;
        const k = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - a) / 0.6)), 3);
        const L = i * (pw + gap) - sk, R = L + pw;
        const poly = `polygon(${L + sk}px 0, ${R + sk}px 0, ${R - sk}px ${h}px, ${L - sk}px ${h}px)`;
        return (
          <div key={n} style={{position: 'absolute', inset: 0, clipPath: poly, opacity: k}}>
            <div style={{position: 'absolute', inset: 0, clipPath: `inset(${(1 - k) * 100}% 0 0 0)`}}>
              <Img src={PH(src)} style={{position: 'absolute', left: L - sk, top: 0, width: pw + sk * 2, height: h, objectFit: 'cover', transform: `scale(${1.18 - 0.08 * k + t * 0.02}) translateX(${(i - 1) * -10 * t}px)`}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,18,32,0) 45%, rgba(11,18,32,0.78))'}} />
            </div>
            <div style={{position: 'absolute', left: Math.max(30, L + sk * 0.2 + 26), bottom: 26, color: '#fff', opacity: Math.min(1, Math.max(0, (t - a - 0.35) / 0.3))}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: '#F5B400'}}>{n}</div>
              <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, letterSpacing: 2}}>{l}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, bottom: -18, height: 8, borderRadius: 4, background: '#F5B400', width: W * Math.min(1, Math.max(0, (t - 0.5) / 0.8))}} />
    </div>
  );
};
const KCover: React.FC = () => {
  const t = useT();
  const out = prog(t, 2.0, 2.7, easeIn);
  if (out >= 1) return null;
  return (
    <AbsoluteFill style={{zIndex: 60, background: PAPER_CREME, opacity: 1 - out}}>
      <PaperGoldBg />
      <Abs x={0} y={40} w={1080} style={{display: 'flex', justifyContent: 'center'}}><div style={{background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 10px 30px rgba(0,0,0,0.14)'}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div></Abs>
      <Abs x={0} y={180} w={1080} style={{display: 'flex', justifyContent: 'center'}}><div style={{...nb(SwN, 6), borderColor: NBK, padding: '12px 30px', ...CAP, fontSize: 36, color: '#fff'}}>ÉVALUER · COORDONNER · PROTÉGER</div></Abs>
      <KTriptych y={300} h={540} />
      <Abs x={0} y={870} w={1080} style={{display: 'flex', justifyContent: 'center', whiteSpace: 'nowrap', zIndex: 40}}><PhotoLetterAnim ch="DUERP · PDP" src={IMG.p_usine} size={112} ls={3} seed={8} /></Abs>
      <Abs x={0} y={1060} w={1080} style={{display: 'flex', justifyContent: 'center', whiteSpace: 'nowrap', zIndex: 40}}><PhotoLetterAnim ch="ET PPSPS" src={IMG.p_form} size={140} ls={5} seed={13} /></Abs>
      <Abs x={60} y={1400} w={960} h={120} style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `7px 7px 0 ${BURG}`, overflow: 'hidden', zIndex: 40}}>
        <Tube x={30} y={34} w={900} h={24} />
        {SECT.map((x, k) => <div key={k} style={{position: 'absolute', left: 80 + k * (800 / (SECT.length - 1)) - 18, top: 28, width: 36, height: 36, borderRadius: 9, background: x.c, border: '4px solid #fff', boxSizing: 'border-box'}} />)}
        <div style={{position: 'absolute', left: 80 + 0.5 * (800 / (SECT.length - 1)) - 28, top: 36}}><Capsule w={56} c={NAVY} /></div>
        {SECT.map((x, k) => <div key={`l${k}`} style={{position: 'absolute', left: 80 + k * (800 / (SECT.length - 1)) - 62, width: 124, top: 74, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 15, color: x.c}}>{x.g}</div>)}
      </Abs>
    </AbsoluteFill>
  );
};

/* ═════════════ Montage, bruitage ═════════════ */
const TK = 3.4;
const rep = (a: number, n: number, d: number, s0: string, v: number): Sfx[] => Array.from({length: n}, (_, k) => ({at: a + k * d, s: s0, v, dur: 0.6}));
const trans = (x: {at: number}): Sfx[] => [{at: x.at, s: 'gyro-carillon', v: 0.42, dur: 1.9}, {at: x.at, s: 'sfx/whoosh', v: 0.3}, {at: x.at + 0.45 / TK, s: 'soft-whoosh', v: 0.45, dur: 1}, {at: x.at + 0.95 / TK, s: 'sfx/thud', v: 0.4}, {at: x.at + 1.6 / TK, s: 'sfx/pop', v: 0.2}];
const searchCues = (at: number, len: number, foundAt: number, clickAt: number): Sfx[] => [...rep(at + 0.3, Math.round(len / 2), 0.05, 'sfx/click', 0.1), {at: foundAt, s: 'validation', v: 0.3}, {at: clickAt, s: 'sfx/click', v: 0.5}, {at: clickAt + 0.15, s: 'soft-whoosh', v: 0.5, dur: 1}, {at: clickAt + 0.85, s: 'sfx/thud', v: 0.35}];
const pops = (ts: number[], v = 0.18): Sfx[] => ts.map((at) => ({at, s: 'sfx/pop', v}));
const CUES: Sfx[] = [
  {at: 0.05, s: 'sfx/pop', v: 0.35}, {at: 0.1, s: 'sfx/rise', v: 0.25, dur: 1.8}, ...rep(0.2, 3, 0.18, 'sfx/swish', 0.12),
  ...SECT.filter((x) => x.k !== 'none').flatMap(trans), {at: ALLDONE, s: 'validation', v: 0.3},
  ...STATIONS.map((r) => ({at: r.at + 0.15, s: 'sfx/bell', v: 0.1})),
  ...[19.36, 47.44, 52.16, 90.12, 117.6, 182.24, 190.32, 257.4].map((at) => ({at, s: 'tampon', v: 0.32})),
  ...[0.3, 1.0, 14.6, 18.3, 18.8, 23.1, 28.9, 37.0, 37.4, 44.8, 45.4, 48.7, 72.7, 93.5, 99.2, 119.1, 147.16, 158.3, 168.3, 173.6, 187.2, 206.2, 222.0, 231.92, 259.1, 259.6, 281.9, 299.6, 306.2, 306.8].map((at) => ({at, s: 'sfx/swish', v: 0.18})),
  ...pops([3.16, 7.0, 31.52, 36.6, 70.7, 96.56, 104.28, 111.2, 112.0, 112.96, 142.72, 145.92, 167.28, 205.9, 215.92, 216.96, 234.92, 242.68, 250.6, 264.3, 279.6], 0.15),
  ...[].map((at) => ({at, s: 'sfx/thud', v: 0.3})),
  ...[7.0, 14.04, 18.2, 23.1, 28.9, 36.48, 44.72, 48.64, 70.64, 93.5, 99.2, 110.12, 119.04, 140.16, 147.16, 158.3, 168.24, 173.52, 187.12, 205.81, 222.0, 231.92, 256.92, 264.24, 279.6, 286.04, 292.44, 306.16, 313.1].map((at) => ({at: at - 0.05, s: 'sfx/whoosh', v: 0.16})),
  ...[7.0, 14.04, 18.2, 23.1, 28.9, 36.48, 44.72, 48.64, 70.64, 93.5, 99.2, 110.12, 119.04, 140.16, 147.16, 158.3, 168.24, 173.52, 187.12, 205.81, 222.0, 231.92, 256.92, 264.24, 279.6, 286.04, 292.44, 306.16, 313.1].map((at) => ({at, s: 'gyro-tinte', v: 0.24, dur: 1.0})),
  ...[28.9, 173.6].map((at) => ({at: at - 0.05, s: 'soft-whoosh', v: 0.26, dur: 1})),
  ...[28.9, 173.6].map((at) => ({at: at + 0.42, s: 'sfx/pop', v: 0.18})),
  ...[].map((at) => ({at, s: 'sfx/click', v: 0.2})),
  ...[].map((at) => ({at, s: 'tampon', v: 0.28})),
  ...[].map((at) => ({at, s: 'sfx/click', v: 0.14})),
  ...[9.98, 10.06, 10.14, 10.22, 10.3, 11.26, 11.34, 11.42, 12.54, 12.62, 12.7, 12.78, 12.86, 25.24, 25.72, 25.96, 26.6, 26.96, 94.68, 94.9, 95.1, 160.88, 161.24, 161.76, 162.52, 163.16, 54.52, 58.08, 60.56, 64.04, 67.96, 82.08, 83.88, 85.44, 87.08, 192.4, 194.72, 196.72, 198.64, 201.68, 203.12, 290.9].map((at) => ({at, s: 'sfx/pop', v: 0.2})),
  ...[232.56, 232.63, 232.7, 232.77, 232.84, 232.91, 232.98, 233.05, 233.12, 233.19, 241.6, 241.67, 241.74, 241.81, 241.88, 241.95, 242.02, 242.09, 242.16, 242.23, 247.6, 247.67, 247.74, 247.81, 247.88, 247.95, 248.02, 248.09, 248.16, 248.23, 306.4, 306.68, 306.96, 307.24, 307.52, 307.8, 308.08, 308.36, 308.64, 308.92, 309.2, 309.48, 309.76, 310.04, 310.32, 310.6, 310.88, 311.16, 311.44, 214.4, 214.52, 214.64, 214.76, 214.88, 215.0, 215.12].map((at) => ({at, s: 'sfx/click', v: 0.16})),
  ...[110.4, 149.9, 265.7, 269.5, 273.9].map((at) => ({at, s: 'sfx/thud', v: 0.32})),
  ...[123.76, 126.48, 129.24, 132.88, 135.44, 216.96, 286.04].map((at) => ({at, s: 'soft-whoosh', v: 0.22, dur: 1})),
  ...[266.3, 270.1, 274.5].map((at) => ({at, s: 'gyro-tinte', v: 0.2, dur: 1.0})),
  ...[294.12, 116.74, 153.3].map((at) => ({at, s: 'tampon', v: 0.32})),
  {at: 72.8, s: 'sfx/rise', v: 0.18, dur: 1.6}, {at: 9.5, s: 'sfx/rise', v: 0.2, dur: 1.6},
  ...rep(223.4, 3, 1.0, 'sfx/click', 0.22), {at: 230.6, s: 'validation', v: 0.3}, {at: 312.1, s: 'validation', v: 0.25}, {at: 313.1, s: 'validation', v: 0.3},
  {at: OUTRO_AT + 0.2, s: 'signature-marque', v: 0.6, dur: 3.2},
];
const TRANS: Record<string, React.FC<{i: number}>> = {gyro: Gyro, loupe: Loupe, tube: Pneumatique, store: Store};
const SCN: [React.FC, number, number][] = [[W0, 2.0, 21.9], [W1, 23.0, 92.3], [W2, 93.4, 157.1], [W3, 158.2, 220.8], [W4, 221.9, 278.4], [W5, 279.5, 298.5], [W6, 299.6, OUTRO_AT]];
export const DuerpPdpPpspsMetro: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: PAPER_CREME}}>
    <style>{CAMBRIA_CSS}</style>
    <PaperGoldBg />
    <SwInk />
    <SwCam>{SCN.map(([C, a, b], k) => <Gate key={k} from={a} to={b}><C /></Gate>)}</SwCam>
    <SwVignette />
    <SwLeak />
    <SwShock />
    <SwSpot />
    <SwSpeed />
    <SwBlob />
    <SwHolo />
    <SwFlash />
    <SwGlitch />
    <SwSlam />
    <DpRing />
    {SECT.map((x, i) => { const C = TRANS[x.k]; return C ? <Gate key={x.n + i} from={x.at} to={x.at + 3.7 / TK}><TimeWarp.Provider value={{at: x.at, k: TK}}><C i={i} /></TimeWarp.Provider></Gate> : null; })}
    <Gate from={2.8} to={OUTRO_AT}><Metro /></Gate>
    <Gate from={0} to={OUTRO_AT}><Header /></Gate>
    <Gate from={0} to={2.8}><KCover /></Gate>
    <Gate from={ALLDONE} to={OUTRO_AT + 0.3}><JCrtOff at={ALLDONE + 0.05} /></Gate>
    <Gate from={OUTRO_AT} to={9999}><AbsoluteFill style={{zIndex: 81}}><Outro at={OUTRO_AT} logo={LOGO} /></AbsoluteFill></Gate>
    <AbsoluteFill style={{zIndex: 99}}><AtBands /><AtPdca /></AbsoluteFill>
    <AbsoluteFill style={{zIndex: 100}}><Gate from={0.05} to={OUTRO_AT - 0.1}><NeoCaptions captions={captions} /></Gate></AbsoluteFill>
    <SwBlinds />
    <BeaconFX times={[7.0, 14.04, 18.2, 23.1, 28.9, 36.48, 44.72, 48.64, 70.64, 93.5, 99.2, 110.12, 119.04, 140.16, 147.16, 158.3, 168.24, 173.52, 187.12, 205.81, 222.0, 231.92, 256.92, 264.24, 279.6, 286.04, 292.44, 306.16, 313.1]} />
    <TapeFX events={[[22.4, 'barrier'], [92.8, 'ribbon'], [157.6, 'barrier'], [221.3, 'ribbon'], [278.9, 'barrier'], [299.0, 'ribbon']]} zones={[]} refs={[]} />
    <SwNeon />
    <SwLaser />
    <SwSonar />
    <SwChecker />
    <SwProgress />
    <AbsoluteFill style={{zIndex: 120}}><SwHazardFrame /></AbsoluteFill>
    <Audio src={staticFile('voix-duerp-pdp-ppsps-origine.m4a')} trimAfter={s(OUTRO_AT)} />
    <SoundDesign cues={CUES} />
  </AbsoluteFill>
);

export const _u2 = [PkSign, PkRule, PkRunner, PkDates, PkCount, PkNeq, PK_RED, PK_BLUE, PK_YEL, PK_GRN, SwSparkle, SwFlare, SwDust, SwConfetti, SwFireflies, SwShatter, SwGrain, SwRipple, wn, Avatar, Ring3D, SlamTag, Arrow, slamK, CAP, STAGE, SCAN, RING_ISO, Drum, Marked, Announce, MBadge, RailSteps, StairSteps, ZigSteps, QBubble, Grid15, RameWipe, Forklift, ICO, MC, ACR, lin, hexMix, cl, GyroFlash, Hot, Photo, Pill2, Ph, TChip, Row3, SlamCard, ZInk, ZTicker, ZAxis, ZDef, CI, CD, METH, JCirText, JMirror, JNewton, JFuse, JShock, JTree, JAccordion, JRing, JButterfly, JAmdec, JHazop, JHourglass, JRewind, JFlipArrow, JBoard, JYarn, JPrint, JFault, JGears, JYinYang, JConstellation, CONST, ESiren, ECompass, ENeonExit, EFloorPlan, EBlackout, EVestDrop, EQueue, EDoor, ESonar, ERadio, EHub, EConfusion, EDice, ETape, EChess, EFunnel, ETally, EGavel, EBaton, EFiretruck, EGauge, EDomino, ECycle, EMonths, EChecklist, ESpiral, EFeather, EOdometer, ECrack, ENail, ETarget, EUnity, ExitRunner, AssemblyIcon, Vest, CG, CR, CY, CO, LGearsTol, JCrtOff, LEar, LBook, LSeal, LEngrave, LBinders, LGap, L25, LPuppet, LOrg, LOrbit, LLaw, LPlane, LSlide, LSwiss, LBalance, LBattery, LTri, LRoutine, LNine, LPlant, LSign, LSayDo, LSteps, LKnit, LDaily, LAnchor, LDistill, LJuggle, LIceberg, LTrophy, LJenga, LToggle, LWeak, LY, LN, LR, LG, LB, VForce, VAcro, VFour, VWheel, VGauge, VPillars, VMirror, VMorph, VStairs, VSkills, VIoT, VBlueprint, YRoad, YHouse, YEngine, YDust, YCubes, YCompass, YBingo, YBricks, YWave, YRadar, YFlatline, YReactor, YDials, YFlatpack, YVault, YCurtain, YLights, YMagnify, YCert, YTriad, YToolbox, YDeming, YMagic, ToolArt, yGearPath, YB, YN, YT, YO, YR, YG, YY, ITangle, ITrilemma, IVenn, ISilos, IClone, IPile, IGasworks, IColumns, IConveyor, IGlobe, IShield, IWeld, IBeforeAfter, ISafe, IHelix, IOverlay, IAlign, ITable, ISpine, IPrism, ITrampoline, IBroadcast, IPodium, IOpenQ, QSE3, IQ, IS, IE, IN, IO, QXray, QSilhouette, qBody, QCrowd, QDesk, QSign, QTissues, QGear, QEquation, QLineup, QPullback, QMonolith, QSectors, QKeys, QWorkstation, QRotate, QLift, QHoist, QPuzzle, QGesture, QR, QN, QB, QG, QO, QY, Center, SW_BORDER, SwHazardFrame, SW_PTS, SW_C, SW_HEAT, SW_STRAT, SW4C, SwChip, SwGhost, PXU, wX, wY, swArcArrow, swLoupe, SW_PATH, SwMorph, SwTrace, SwWhipWordInner, SwWhipWord, SwBand, DP_B, DP_R, DP_Y, DP_G, DP_O, DP_V, DP_T, cl1, eo3, DP_FILM, DrawWord, Fold, Stamp2, DpStrike, Trace, ArcGauge, FilmStrip, DpRing, AC_C, NumList, PopChip, Acronym, Gear, Crossed, Medal, TO_GOLD, PicFX, PhotoScan, PhotoLoupe, Polaroids, PhotoCompare, PhotoRadar, PhotoTilt, PhotoShatter, PhotoWall, PhotoRing, PhotoDeck, ToolBanner, NerveNet, WeakChain, VerbCard, Bridge, InspCal, Scale2, DataFlow, Cycle3, Pyramid, Compartments, StepTrack, VarOrbit, Absorb, LoopN, OrBadge, lerpC, ST_TOOLS, ToolGrid14, Floaters, Counter, Boussole, TimeArrow, BMC_B, BmcCanvas, RadarSweep, FiveForces, Bullseye, Quad, ClusterMap, ValueChain, CheckList, LetterCards, Grid9, CoinFlow, SevenS, PhaseBar, BeaconSweep, BeaconFX, SwotGrid, LetterTiles, BigWord, ST_FILM, StIntro, StFond, StEnv, StCroiss, StAvant, StPort, StDecide, StEnd, TP_R, TP_STRIPES, NormRef, RibbonSweep, BarrierLift, TapeZone, TapeCross, TapeFX, KTriptych, SW_IMPACT, SW_SCENE, SW_GYRO, swDecay, SW_SLAM, SW_SPARK, SwColorImg, SwRays, SwScramble];

export const _u = [Kin, Brut, T, TitleBlock, Win, GLASS, Check, Card, Num, GlassCard, IcoLab, Mono, sectIdx, Blinds, Deep, LoupeSweep, PneuDeliver, Shine, YEL, Board, random, PhotoLetter, Watermark, Captions, Pill, Strike, Count, handFont, TEAL, GOLD, Tile, BURG, NAVY, VIO, Stamp, StationBanner, NIGHT, BLUE, Shot, Chip, SECTX, Dust, Row, Strk, arcP, ACC, fmt, ORANGE, IMG, easeIn, Barred, Flap];

// Chapitres pour les déclinaisons TikTok / YouTube (components/FormatWrappers).
export const FMT_SECT = SECT.map((x) => ({at: x.at, n: x.n, title: x.title, c: x.c}));
export const FMT_OUTRO = OUTRO_AT;
