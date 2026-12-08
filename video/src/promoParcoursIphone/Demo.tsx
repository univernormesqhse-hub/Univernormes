/**
 * Démo « promo parcours iPhone » — minutage calqué sur la référence (25,2 s de motion, 120 BPM),
 * contenu adapté à UNIVERSNORMES (audit QHSE au lieu du voyage). Sert de gabarit : changer les textes, photos et instants.
 * Copier avec kit.tsx dans video/src/<sujet>/ et déclarer la composition (1080 × 1920, 30 i/s, DEMO_FRAMES).
 */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {
  BlurExit, BookingScreen, BoardingPass, C, Checklist, Confetti, ConfirmScreen, DestinationSlide, FlightPath, FONT, LetterRise, LockScreen,
  LogoEnd, LoopFade, Overline, PeachBg, PhonePose, PhotoScatter, ProfileScreen, RedCurtain, RedPillWord, ReelsScreen, StampSlam, ZoomToPhone,
  enterPose, exitPose, lerp, ramp, shake, useT,
} from './kit';

export const DEMO_FRAMES = Math.round(25.3 * 30);
const LOGO = 'promo/logo.png';
const P = {usine: 'promo/hse-machine.jpg', raff: 'promo/raffinerie.jpg', mine: 'promo/mine-terrain.jpg', reunion: 'promo/audit-reunion.jpg', form: 'promo/formation-incendie.jpg', part: 'promo/participants.jpg'};
const NOTIFS = [
  {at: 0.17, app: 'UNIVERSNORMES', title: 'Ton audit ISO 45001 commence dans 2 h', icon: LOGO},
  {at: 0.5, app: 'UNIVERSNORMES', title: 'Check-list prête · 12 exigences', icon: LOGO},
  {at: 1.0, app: 'UNIVERSNORMES', title: 'Ton rapport d\'audit t\'attend', icon: LOGO},
];
const Lock: React.FC<{scale?: number}> = ({scale = 1}) => <LockScreen src={P.raff} date="jeudi 12 mars" time="12:35" notifs={NOTIFS} scale={scale} />;

/* bruitages calés sur la grille (pop = apparition, whoosh = transition, click = tap, thud = tampon, ding = validation) */
const SFX: [number, string, number][] = [
  [0.17, 'pop', 0.4], [0.5, 'pop', 0.4], [1.0, 'pop', 0.4], [1.62, 'whoosh', 0.5], [2.55, 'whoosh', 0.5], [2.65, 'pop', 0.3],
  [3.77, 'whoosh', 0.5], [4.87, 'pop', 0.5], [6.0, 'whoosh', 0.6], [7.5, 'whoosh', 0.5], [8.84, 'whoosh', 0.5], [10.02, 'swish', 0.6],
  [10.9, 'pop', 0.4], [13.37, 'click', 0.6], [13.94, 'thud', 0.8], [15.27, 'ding', 0.3], [15.67, 'ding', 0.3], [16.07, 'ding', 0.3], [16.32, 'ding', 0.4],
  [16.77, 'whoosh', 0.5], [17.37, 'click', 0.4], [17.87, 'ding', 0.4], [18.22, 'whoosh', 0.5], [18.67, 'swish', 0.4], [20.02, 'whoosh', 0.5],
  [20.97, 'click', 0.6], [21.52, 'whoosh', 0.4], [21.87, 'rise', 0.4], [22.67, 'pop', 0.5], [24.47, 'whoosh', 0.4],
];

export const PromoParcoursIphoneDemo: React.FC = () => {
  const t = useT(); const {fps} = useVideoConfig();
  /* téléphone de l'étape 1 (verrouillage) */
  const ex1 = exitPose(t, 2.52, 0.4, 'up');
  /* téléphone reels */
  const en2 = enterPose(t, 3.85, 0.5, 'bottom', [-10, 6]);
  const ex2 = exitPose(t, 5.95, 0.12, 'up');
  /* téléphone réservation / confirmation / liste : chute vers le bas à 16,8 s */
  const ex3 = exitPose(t, 16.78, 0.4, 'down');
  const sh = shake(t, 13.94, 12);
  /* téléphone profil */
  const en4 = enterPose(t, 20.05, 0.45, 'bottom', [-6, 0]);
  const out4 = ramp(t, 21.5, 21.85);
  return <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <PeachBg />

    {/* 0 → 2,5 s : écran de verrouillage plein cadre, notifications, recul en maquette */}
    {t < 1.62 && <Lock />}
    {t >= 1.62 && t < 2.95 && <div style={{position: 'absolute', inset: 0, transform: `translate(${ex1.dx}px, ${ex1.dy}px) rotate(${ex1.rot}deg)`, filter: ex1.blur > 0.3 ? `blur(${ex1.blur}px)` : undefined}}>
      <ZoomToPhone at={1.62} dur={0.5} w={560} rot={[-3, 6]}><Lock scale={0.43} /></ZoomToPhone>
    </div>}

    {/* 2,6 → 4,3 s : « — ÉTAPE 1 / Repère. » + cartes photo éparpillées, puis aspirées dans le téléphone */}
    {t >= 2.6 && t < 4.4 && <BlurExit at={3.77}>
      <Overline text="ÉTAPE 1" at={2.62} y={250} />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}><LetterRise text="Repère" at={2.67} size={190} dot /></div>
      <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 52, color: C.ink, opacity: ramp(t, 3.0, 3.3)}}>Choisis ton périmètre.</div>
    </BlurExit>}
    {t >= 2.6 && t < 4.4 && <PhotoScatter at={2.62} converge={{at: 3.8, x: 540, y: 1250}} cards={[
      {src: P.usine, x: 190, y: 1100, w: 230, rot: -9}, {src: P.reunion, x: 430, y: 1240, w: 280, rot: 4}, {src: P.mine, x: 760, y: 1050, w: 200, rot: 8}, {src: P.raff, x: 890, y: 1260, w: 270, rot: -6},
    ]} />}

    {/* 3,9 → 6 s : téléphone « reels » qui monte, cœur géant, commentaires */}
    {t >= 3.85 && t < 6.1 && <PhonePose x={540 + en2.dx + ex2.dx} y={1150 + en2.dy + ex2.dy} w={560} rot={en2.rot + ex2.rot} blur={en2.blur + ex2.blur}>
      <ReelsScreen src={P.mine} heartAt={4.87} account="universnormes" comments={[[5.1, 'Awa', 'On s\'y met quand ?'], [5.35, 'Moussa', 'Le terrain parle']]} />
    </PhonePose>}

    {/* 6 → 10 s : trois sites plein cadre (zoom-flou entre chaque) */}
    <DestinationSlide src={P.usine} a={6.0} b={7.5} idx={0} n={3} over="SITE 01" name="Usine" sub="Audit terrain · 3 jours" coords="ZONE A · ATELIER · LIGNE 2" />
    <DestinationSlide src={P.raff} a={7.67} b={8.84} idx={1} n={3} over="SITE 02" name="Raffinerie" sub="Risques majeurs · ATEX" coords="ZONE B · UNITÉ DE DISTILLATION" />
    <DestinationSlide src={P.mine} a={8.97} b={10.02} idx={2} n={3} over="SITE 03" name="Mine" sub="Coactivité · engins" coords="ZONE C · CARREAU DE MINE" />

    {/* 10 → 16,8 s : rideau rouge → téléphone + pilule « Planifie. », calendrier, tap, confirmation, tampon, liste */}
    {t >= 10.02 && t < 17.3 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh}px)`}}>
      <RedCurtain at={10.02} phone={{x: 260, y: 400, w: 560, h: 1165}} pill={{x: 120, y: 120, w: 840, h: 190}}>
        {t >= 10.5 && <PhonePose x={540 + ex3.dx} y={985 + ex3.dy} w={560} rot={2 + ex3.rot} blur={ex3.blur}>
          {t < 13.52 && <BookingScreen brand="UNIVERSNORMES" photos={[P.usine, P.reunion, P.part]} photoTimes={[0, 11.9, 12.7]} title="Audit ISO 45001 sur site" month="mars 2026" start={12} end={14} rangeAt={12.1} price="3 jours" unit="· sur site" cta="Planifier" tapAt={13.37} footer="universnormes" />}
          {t >= 13.52 && t < 15.12 && <ConfirmScreen at={13.52} title="Audit planifié." rows={[['Site', 'Usine · ligne 2'], ['Dates', '12 → 14 mars'], ['Norme', 'ISO 45001'], ['Statut', 'Confirmé']]} accentRow={3} />}
          {t >= 15.12 && <Checklist at={15.12} over="TON AUDIT" title="ISO 45001" items={[{at: 15.27, label: 'Exigences', sub: 'Chapitres 4 à 10', icon: '📋'}, {at: 15.67, label: 'Preuves', sub: 'Registres · enregistrements', icon: '🗂️'}, {at: 16.07, label: 'Entretiens', sub: 'Direction · terrain', icon: '🎙️'}, {at: 16.32, label: 'Rapport', sub: 'Écarts · plan d\'action', icon: '📈'}]} cta={{at: 16.37, text: '4/4 · tout est prêt'}} />}
        </PhonePose>}
      </RedCurtain>
      <div style={{position: 'absolute', inset: 0, zIndex: 25}}><BlurExit at={16.78}>
        <Overline text="ÉTAPE 2" at={10.9} y={70} />
        <div style={{position: 'absolute', left: 120, top: 120, width: 840, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-2deg)'}}>
          <LetterRise text="Planifie" at={10.95} size={140} color="#fff" dot dotColor="#fff" />
        </div>
      </BlurExit></div>
      <StampSlam at={13.94} text="PLANIFIÉ" x={540} y={800} settle={{x: 560, y: 760, s: 0.55}} />
    </div>}
    <Confetti at={13.95} until={18.4} n={70} />

    {/* 17 → 18,5 s : « — ÉTAPE 3 / Certifie. » + billet qui entre de la droite, QR scanné */}
    {t >= 17.0 && t < 18.7 && <BlurExit at={18.22}>
      <Overline text="ÉTAPE 3" at={17.02} y={250} />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}><LetterRise text="Certifie" at={17.05} size={190} dot /></div>
    </BlurExit>}
    {t >= 17.0 && t < 18.75 && (() => { const k = ramp(t, 17.02, 17.32), d = ramp(t, 18.25, 18.55, (x) => x * x); return <div style={{position: 'absolute', inset: 0, transform: `translate(${(1 - k) * 1000}px, ${d * 1100}px) rotate(${d * -8}deg)`, filter: (1 - k) * 12 + d * 12 > 0.3 ? `blur(${(1 - k) * 12 + d * 12}px)` : undefined}}>
      <BoardingPass x={540} y={1180} w={900} brand="UNIVERSNORMES" kind="ATTESTATION" code="ISO 45001" from="DIAG" to="CERT" fromCity="Diagnostic" toCity="Certification" fields={[['DATE', '12 MARS'], ['SITE', 'USINE'], ['STATUT', 'OK']]} scanAt={17.37} scanLabel="VÉRIFIÉ ✓" />
    </div>; })()}

    {/* 18,6 → 20 s : « Ton prochain audit t'attend. » + trajet en pointillés */}
    {t >= 18.55 && t < 20.4 && <BlurExit at={20.02}>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', lineHeight: 1.12}}>
        <div><LetterRise text="Ton prochain" at={18.55} size={112} stagger={0.035} /></div>
        <div style={{margin: '6px 0'}}><RedPillWord text="audit" at={18.67} size={112} /></div>
        <div><LetterRise text="t'attend" at={18.87} size={112} stagger={0.04} dot /></div>
      </div>
      <FlightPath at={18.62} dur={1.0} p0={[150, 1640]} c0={[420, 1180]} c1={[650, 1480]} p1={[930, 1000]} l0="DIAG" l1="CERT" />
    </BlurExit>}

    {/* 20 → 21,9 s : profil réseau social, « Suivre » tapé, cœurs */}
    {t >= 20.05 && t < 21.9 && <PhonePose x={540} y={1000 + en4.dy} w={560} rot={en4.rot} blur={en4.blur + out4 * 16} opacity={1 - out4}>
      <ProfileScreen handle="universnormes" logo={LOGO} name="UNIVERSNORMES" bio={['Qualité · Sécurité · Environnement', 'Audits, formations, accompagnement', 'Lien en bio']} stats={[['ISO', '9001'], ['ISO', '14001'], ['ISO', '45001']]} highlights={[[P.usine, 'Usine'], [P.raff, 'Raffinerie'], [P.mine, 'Mine'], [P.form, 'Formation']]} grid={[P.usine, P.raff, P.mine, P.reunion, P.form, P.part]} followAt={20.97} />
    </PhonePose>}

    {/* 21,9 → 24,4 s : cercle tracé, logo, nom, surtitre, devise, pilules, contact */}
    <LogoEnd at={21.87} logo={LOGO} name={['UNIVERSNORMES']} over="QUALITÉ · SÉCURITÉ · ENVIRONNEMENT" tagline="Vos normes, sur le terrain" pills={['ISO 9001', 'ISO 14001', 'ISO 45001']} contacts={['Lien en bio']} />

    {/* 24,5 → 25,2 s : fondu vers la première image (boucle parfaite) */}
    <LoopFade at={24.47} dur={0.75}><Lock /></LoopFade>

    {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.round(at * fps)} durationInFrames={Math.round(1.5 * fps)}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v} /></Sequence>)}
  </AbsoluteFill>;
};
export {lerp};
