/**
 * Version longue (≈ 2 min) de la promo « parcours iPhone » : 4 actes (Repère → Planifie → Audite → Certifie),
 * accroche et fin de marque, 120 BPM. Reprend kit.tsx (25 s d'origine) et ajoute les 17 effets de kit2.tsx.
 * Contenu adapté à UNIVERSNORMES ; tous les libellés sont des exemples à remplacer.
 */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {
  BlurExit, BoardingPass, BookingScreen, C, Checklist, Confetti, ConfirmScreen, DestinationSlide, FlightPath, FONT, LetterRise, LockScreen, LogoEnd,
  LoopFade, Overline, PeachBg, PhonePose, PhotoScatter, ProfileScreen, RedCurtain, RedPillWord, ReelsScreen, StampSlam, ZoomToPhone,
  enterPose, exitPose, ramp, shake, useT,
} from './kit';
import {CalendarDrop, CardFlipGrid, CertificateSeal, ChatThread, DocsToFolder, DynamicIsland, FlipCountdown, KanbanMove, MapRoute, MedalFlip, PhoneWall, ProgressRing, ScanSweep, SlotDigit, SplitCompare, SwipeDeck, TrioFlow} from './kit2';

export const LONG_FRAMES = Math.round(119.4 * 30);
const LOGO = 'promo/logo.png';
const P = {usine: 'promo/hse-machine.jpg', raff: 'promo/raffinerie.jpg', mine: 'promo/mine-terrain.jpg', reunion: 'promo/audit-reunion.jpg', form: 'promo/formation-incendie.jpg', part: 'promo/participants.jpg', consig: 'promo/formation-consignation.jpg'};
const NOTIFS = [
  {at: 0.17, app: 'UNIVERSNORMES', title: 'Ton audit ISO 45001 commence dans 2 h', icon: LOGO},
  {at: 0.5, app: 'UNIVERSNORMES', title: 'Check-list prête · 12 exigences', icon: LOGO},
  {at: 1.0, app: 'UNIVERSNORMES', title: 'Ton rapport d\'audit t\'attend', icon: LOGO},
];
const Lock: React.FC<{scale?: number}> = ({scale = 1}) => <LockScreen src={P.raff} date="jeudi 12 mars" time="12:35" notifs={NOTIFS} scale={scale} />;
const Title: React.FC<{text: string; at: number; out: number; y?: number; size?: number; over?: string}> = ({text, at, out, y = 300, size = 190, over}) => {
  const t = useT();
  if (t < at - 0.05 || t > out + 0.5) return null;
  return <div style={{position: 'absolute', inset: 0, zIndex: 25}}><BlurExit at={out}>
    {over && <Overline text={over} at={at} y={y - 50} />}
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center'}}><LetterRise text={text} at={at + 0.05} size={size} dot stagger={size > 150 ? 0.055 : 0.04} /></div>
  </BlurExit></div>;
};
const Sfx: [number, string, number][] = [];
const add = (s: string, v: number, ...ats: number[]) => ats.forEach((a) => Sfx.push([a, s, v]));
add('pop', 0.4, 0.17, 0.5, 1.0, 4.6, 8.02, 10.85, 24.4, 24.65, 24.9, 37.52, 40.37, 41.9, 43.0, 44.1, 45.2, 45.9, 48.9, 61.0, 81.2, 82.8, 92.4, 98.1, 112.4);
add('whoosh', 0.5, 1.5, 3.5, 4.4, 7.5, 9.8, 12.95, 18.0, 19.92, 21.92, 24.0, 29.0, 33.5, 40.78, 41.2, 47.9, 52.95, 58.0, 61.6, 63.0, 68.6, 75.0, 81.0, 85.5, 89.5, 91.9, 97.9, 101.5, 103.5, 105.55, 107.5, 111.6, 118.4);
add('swish', 0.5, 14.0, 15.5, 17.0, 34.02, 53.4, 53.9, 54.4, 54.9, 76.0, 76.6, 77.2, 78.0, 78.6, 79.2);
add('click', 0.5, 5.0, 5.3, 5.6, 5.9, 37.37, 58.75, 59.5, 60.25, 63.4, 69.4, 69.85, 70.3, 70.75, 71.2, 71.65, 90.37, 106.47);
add('thud', 0.8, 37.94, 94.6);
add('ding', 0.35, 39.27, 39.67, 40.07, 40.32, 46.6, 55.4, 65.0, 66.2, 67.4, 82.8, 87.1, 90.87);
add('rise', 0.4, 25.3, 30.0, 61.0, 81.2, 99.6, 111.6);

export const PromoParcoursIphoneLong: React.FC = () => {
  const t = useT(); const {fps} = useVideoConfig();
  const ex1 = exitPose(t, 4.4, 0.4, 'up');
  const en2 = enterPose(t, 9.85, 0.5, 'bottom', [-10, 6]), ex2 = exitPose(t, 12.95, 0.3, 'up');
  const ex3 = exitPose(t, 40.78, 0.4, 'down'), sh = shake(t, 37.94, 12);
  const en5 = enterPose(t, 41.2, 0.5, 'bottom', [-8, 2]), ex5 = exitPose(t, 52.95, 0.4, 'down');
  const en6 = enterPose(t, 105.55, 0.45, 'bottom', [-6, 0]), out6 = ramp(t, 107.0, 107.35);
  const sh2 = shake(t, 94.6, 10);
  return <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <PeachBg />

    {/* ═══ ACCROCHE (0 → 8 s) ═══ */}
    {t < 3.5 && <><Lock /><DynamicIsland at={1.5} out={3.0} icon={LOGO} label="UNIVERSNORMES · audit" value="Dans 2 h" /></>}
    {t >= 3.5 && t < 4.9 && <div style={{position: 'absolute', inset: 0, transform: `translate(${ex1.dx}px, ${ex1.dy}px) rotate(${ex1.rot}deg)`, filter: ex1.blur > 0.3 ? `blur(${ex1.blur}px)` : undefined}}>
      <ZoomToPhone at={3.5} dur={0.5} w={560} rot={[-3, 6]}><Lock scale={0.43} /></ZoomToPhone>
    </div>}
    {t >= 4.5 && t < 8.1 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={7.5}>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center'}}><LetterRise text="Ton audit" at={4.55} size={170} /></div>
      <div style={{position: 'absolute', top: 770, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 124, color: C.ink, whiteSpace: 'nowrap', opacity: ramp(t, 4.9, 5.1)}}>en <SlotDigit at={4.95} to={4} size={124} /> étapes<span style={{color: C.red}}>.</span></div>
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center'}}><RedPillWord text="1 seul partenaire" at={6.1} size={84} /></div>
    </BlurExit></div>}

    {/* ═══ ACTE 1 — REPÈRE (8 → 34 s) ═══ */}
    {t >= 7.95 && t < 10.4 && <><Title text="Repère" over="ÉTAPE 1" at={8.0} out={9.75} />
      <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 52, color: C.ink, opacity: ramp(t, 8.4, 8.7) * (1 - ramp(t, 9.75, 10.1))}}>Choisis ton périmètre.</div>
      <PhotoScatter at={8.02} converge={{at: 9.8, x: 540, y: 1250}} cards={[{src: P.usine, x: 190, y: 1100, w: 230, rot: -9}, {src: P.reunion, x: 430, y: 1240, w: 280, rot: 4}, {src: P.mine, x: 760, y: 1050, w: 200, rot: 8}, {src: P.raff, x: 890, y: 1260, w: 270, rot: -6}]} /></>}
    {t >= 9.85 && t < 13.3 && <PhonePose x={540 + en2.dx + ex2.dx} y={1100 + en2.dy + ex2.dy} w={560} rot={en2.rot + ex2.rot} blur={en2.blur + ex2.blur}>
      <ReelsScreen src={P.mine} heartAt={10.85} account="universnormes" comments={[[11.1, 'Awa', 'On s\'y met quand ?'], [11.35, 'Moussa', 'Le terrain parle']]} />
    </PhonePose>}
    {t >= 12.95 && t < 18.0 && <><Title text="Priorise" at={13.0} out={17.6} y={200} size={150} /><SwipeDeck at={13.05} y={1180} cards={[{src: P.usine, title: 'Usine', sub: 'Ligne 2 · machines', swipe: 14.0, dir: 1}, {src: P.raff, title: 'Raffinerie', sub: 'Unité de distillation', swipe: 15.5, dir: 1}, {src: P.consig, title: 'Magasin', sub: 'Stockage', swipe: 17.0, dir: -1}]} /></>}
    <DestinationSlide src={P.usine} a={18.0} b={19.75} idx={0} n={3} over="SITE 01" name="Usine" sub="Audit terrain · 3 jours" coords="ZONE A · ATELIER · LIGNE 2" />
    <DestinationSlide src={P.raff} a={19.92} b={21.75} idx={1} n={3} over="SITE 02" name="Raffinerie" sub="Risques majeurs · ATEX" coords="ZONE B · UNITÉ DE DISTILLATION" />
    <DestinationSlide src={P.mine} a={21.92} b={23.75} idx={2} n={3} over="SITE 03" name="Mine" sub="Coactivité · engins" coords="ZONE C · CARREAU DE MINE" />
    {t >= 23.95 && t < 29.4 && <><Title text="Ta tournée" at={24.0} out={28.85} y={260} size={130} /><MapRoute at={24.05} route={25.3} label="3 sites · 1 tournée" pins={[[220, 260, 'Usine'], [600, 430, 'Raffinerie'], [300, 640, 'Mine']]} /></>}
    {t >= 28.95 && t < 34.0 && <><Title text="Tout voir" at={29.0} out={33.5} y={260} size={130} /><div style={{opacity: 1 - ramp(t, 33.5, 33.9)}}><SplitCompare at={29.0} src={P.usine} sweep={29.8} left="Sans repérage" right="Avec repérage" pins={[[0.22, 0.3, 'Machine'], [0.68, 0.55, 'Allée'], [0.4, 0.82, 'Stockage']]} /></div></>}

    {/* ═══ ACTE 2 — PLANIFIE (34 → 62 s) ═══ */}
    {t >= 34.02 && t < 41.3 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh}px)`}}>
      <RedCurtain at={34.02} phone={{x: 260, y: 400, w: 560, h: 1165}} pill={{x: 120, y: 120, w: 840, h: 190}}>
        {t >= 34.5 && <PhonePose x={540 + ex3.dx} y={985 + ex3.dy} w={560} rot={2 + ex3.rot} blur={ex3.blur}>
          {t < 37.52 && <BookingScreen brand="UNIVERSNORMES" photos={[P.usine, P.reunion, P.part]} photoTimes={[0, 35.9, 36.7]} title="Audit ISO 45001 sur site" month="mars 2026" start={12} end={14} rangeAt={36.1} price="3 jours" unit="· sur site" cta="Planifier" tapAt={37.37} footer="universnormes" />}
          {t >= 37.52 && t < 39.12 && <ConfirmScreen at={37.52} title="Audit planifié." rows={[['Site', 'Usine · ligne 2'], ['Dates', '12 → 14 mars'], ['Norme', 'ISO 45001'], ['Statut', 'Confirmé']]} accentRow={3} />}
          {t >= 39.12 && <Checklist at={39.12} over="TON AUDIT" title="ISO 45001" items={[{at: 39.27, label: 'Exigences', sub: 'Chapitres 4 à 10', icon: '📋'}, {at: 39.67, label: 'Preuves', sub: 'Registres · enregistrements', icon: '🗂️'}, {at: 40.07, label: 'Entretiens', sub: 'Direction · terrain', icon: '🎙️'}, {at: 40.32, label: 'Rapport', sub: 'Écarts · plan d\'action', icon: '📈'}]} cta={{at: 40.37, text: '4/4 · tout est prêt'}} />}
        </PhonePose>}
      </RedCurtain>
      <StampSlam at={37.94} text="PLANIFIÉ" x={540} y={800} settle={{x: 560, y: 760, s: 0.55}} />
      <div style={{position: 'absolute', inset: 0, zIndex: 25}}><BlurExit at={40.78}>
        <Overline text="ÉTAPE 2" at={34.9} y={70} />
        <div style={{position: 'absolute', left: 120, top: 120, width: 840, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-2deg)'}}><LetterRise text="Planifie" at={34.95} size={140} color="#fff" dot dotColor="#fff" /></div>
      </BlurExit></div>
    </div>}
    <Confetti at={37.95} until={41.5} n={70} />
    {t >= 41.2 && t < 53.4 && <>
      <Title text="On en parle" at={41.25} out={47.8} y={200} size={120} />
      <Title text="C'est noté" at={48.05} out={52.9} y={200} size={120} />
      <PhonePose x={540 + en5.dx} y={1130 + en5.dy + ex5.dy} w={560} rot={en5.rot + ex5.rot} blur={en5.blur + ex5.blur}>
        {t < 48.0 ? <ChatThread title="UNIVERSNORMES" avatar={LOGO} msgs={[{at: 41.9, me: true, text: 'Bonjour, on veut auditer notre usine.'}, {at: 43.0, me: false, text: 'Avec plaisir ! On fixe une date ?'}, {at: 44.1, me: true, text: 'La semaine prochaine ?'}, {at: 45.2, me: false, text: 'Parfait. Voici le plan d\'audit.'}, {at: 45.9, me: false, file: 'Plan d\'audit.pdf'}]} />
          : <CalendarDrop at={48.0} drop={48.9} day={2} title="Ouverture de l'audit" hour="08:00 · Usine" days={['L', 'M', 'M', 'J', 'V']} />}
      </PhonePose>
    </>}
    {t >= 53.0 && t < 58.4 && <><Title text="Rassemble" at={53.05} out={57.8} y={220} size={140} /><div style={{opacity: 1 - ramp(t, 57.8, 58.2)}}><DocsToFolder at={53.0} docs={['Politique', 'DUERP', 'Registres', 'Procédures']} label="Documents demandés" /></div></>}
    {t >= 58.0 && t < 62.1 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={61.6}><FlipCountdown at={58.0} labels={['J-3', 'J-2', 'J-1', 'J-0']} final="C'est le jour" /></BlurExit></div>}

    {/* ═══ ACTE 3 — AUDITE (62 → 90 s) ═══ */}
    <Title text="Audite" over="ÉTAPE 3" at={62.0} out={89.5} y={300} size={170} />
    {t >= 63.0 && t < 68.9 && <div style={{opacity: 1 - ramp(t, 68.4, 68.8)}}><ScanSweep at={63.0} src={P.usine} marks={[[0.2, 0.25, true, 'Protections'], [0.6, 0.45, false, 'Balisage'], [0.3, 0.68, true, 'EPI'], [0.62, 0.86, true, 'Consignes']]} /></div>}
    {t >= 68.6 && t < 75.2 && <div style={{opacity: 1 - ramp(t, 74.7, 75.1)}}><CardFlipGrid at={68.6} step={0.45} items={[['Leadership', 'Conforme', true], ['Planification', 'Conforme', true], ['Support', 'Écart', false], ['Réalisation', 'Conforme', true], ['Évaluation', 'Conforme', true], ['Amélioration', 'Écart', false]]} /></div>}
    {t >= 75.0 && t < 81.2 && <div style={{opacity: 1 - ramp(t, 80.7, 81.1)}}><KanbanMove at={75.0} cols={['À faire', 'En cours', 'Fait']} cards={[{label: 'Corriger le balisage', moves: [76.0, 78.0]}, {label: 'Former au poste', moves: [76.6, 78.6]}, {label: 'Mettre à jour le DUERP', moves: [77.2, 79.2]}]} /></div>}
    {t >= 81.0 && t < 85.7 && <div style={{opacity: 1 - ramp(t, 85.2, 85.6)}}><ProgressRing at={81.2} label="Exigences vérifiées" done="Audit bouclé" /></div>}
    {t >= 85.5 && t < 89.9 && <div style={{opacity: 1 - ramp(t, 89.4, 89.8)}}><TrioFlow at={85.6} items={[['🔍', 'Écarts'], ['🛠️', 'Actions'], ['📁', 'Preuves']]} /></div>}

    {/* ═══ ACTE 4 — CERTIFIE (90 → 105,5 s) ═══ */}
    <Title text="Certifie" over="ÉTAPE 4" at={90.0} out={97.9} y={300} size={170} />
    {t >= 90.0 && t < 92.4 && (() => { const k = ramp(t, 90.02, 90.32), d = ramp(t, 91.9, 92.2, (x) => x * x); return <div style={{position: 'absolute', inset: 0, transform: `translate(${(1 - k) * 1000}px, ${d * 1100}px) rotate(${d * -8}deg)`, filter: (1 - k) * 12 + d * 12 > 0.3 ? `blur(${(1 - k) * 12 + d * 12}px)` : undefined}}>
      <BoardingPass x={540} y={1150} w={900} brand="UNIVERSNORMES" kind="ATTESTATION" code="ISO 45001" from="DIAG" to="CERT" fromCity="Diagnostic" toCity="Certification" fields={[['DATE', '12 MARS'], ['SITE', 'USINE'], ['STATUT', 'OK']]} scanAt={90.37} scanLabel="VÉRIFIÉ ✓" />
    </div>; })()}
    {t >= 92.3 && t < 98.3 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh2}px)`, opacity: 1 - ramp(t, 97.9, 98.25)}}><CertificateSeal at={92.4} title="Audit réalisé" lines={['ISO 45001', 'Usine · ligne 2', 'UNIVERSNORMES']} sealAt={94.6} sealText="VÉRIFIÉ" /></div>}
    {t >= 98.0 && t < 101.9 && <><Title text="Mission accomplie" at={98.05} out={101.4} y={300} size={100} /><div style={{opacity: 1 - ramp(t, 101.4, 101.8)}}><MedalFlip at={98.1} front="ISO 45001" back="Bravo" /></div></>}
    {t >= 101.5 && t < 105.9 && <div style={{position: 'absolute', inset: 0}}><BlurExit at={105.5}>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', lineHeight: 1.12}}>
        <div><LetterRise text="Ton prochain" at={101.55} size={112} stagger={0.035} /></div>
        <div style={{margin: '6px 0'}}><RedPillWord text="audit" at={101.67} size={112} /></div>
        <div><LetterRise text="t'attend" at={101.87} size={112} stagger={0.04} dot /></div>
      </div>
      <FlightPath at={101.62} dur={1.6} p0={[150, 1640]} c0={[420, 1180]} c1={[650, 1480]} p1={[930, 1000]} l0="DIAG" l1="CERT" />
    </BlurExit></div>}

    {/* ═══ FIN (105,5 → 119,4 s) ═══ */}
    {t >= 105.55 && t < 107.4 && <PhonePose x={540} y={1000 + en6.dy} w={560} rot={en6.rot} blur={en6.blur + out6 * 16} opacity={1 - out6}>
      <ProfileScreen handle="universnormes" logo={LOGO} name="UNIVERSNORMES" bio={['Qualité · Sécurité · Environnement', 'Audits, formations, accompagnement', 'Lien en bio']} stats={[['ISO', '9001'], ['ISO', '14001'], ['ISO', '45001']]} highlights={[[P.usine, 'Usine'], [P.raff, 'Raffinerie'], [P.mine, 'Mine'], [P.form, 'Formation']]} grid={[P.usine, P.raff, P.mine, P.reunion, P.form, P.part]} followAt={106.47} />
    </PhonePose>}
    {t >= 107.5 && t < 111.6 && <PhoneWall at={107.5} dur={4.0} center={4} screens={[
      <ReelsScreen key="r" src={P.mine} heartAt={108} account="universnormes" comments={[]} />,
      <ChatThread key="c" title="UNIVERSNORMES" avatar={LOGO} msgs={[{at: 0, me: true, text: 'On veut auditer notre usine.'}, {at: 0, me: false, text: 'Avec plaisir !'}]} />,
      <CalendarDrop key="k" at={0} drop={0} day={2} title="Ouverture de l'audit" hour="08:00" days={['L', 'M', 'M', 'J', 'V']} />,
      <Lock key="l" scale={0.43} />,
      <ProfileScreen key="p" handle="universnormes" logo={LOGO} name="UNIVERSNORMES" bio={['Qualité · Sécurité · Environnement']} stats={[['ISO', '9001'], ['ISO', '14001'], ['ISO', '45001']]} highlights={[[P.usine, 'Usine'], [P.raff, 'Raffinerie']]} grid={[P.usine, P.raff, P.mine, P.reunion, P.form, P.part]} followAt={0} />,
      <Checklist key="h" at={0} over="TON AUDIT" title="ISO 45001" items={[{at: 0, label: 'Exigences', sub: '', icon: '📋'}, {at: 0, label: 'Preuves', sub: '', icon: '🗂️'}, {at: 0, label: 'Rapport', sub: '', icon: '📈'}]} cta={{at: 0, text: '3/3 · tout est prêt'}} />,
      <ConfirmScreen key="f" at={0} title="Audit planifié." rows={[['Norme', 'ISO 45001'], ['Statut', 'Confirmé']]} accentRow={1} />,
      <BookingScreen key="b" brand="UNIVERSNORMES" photos={[P.usine]} photoTimes={[0]} title="Audit ISO 45001 sur site" month="mars 2026" start={12} end={14} rangeAt={0} price="3 jours" unit="· sur site" cta="Planifier" tapAt={999} footer="universnormes" />,
      <ReelsScreen key="r2" src={P.usine} heartAt={999} account="universnormes" comments={[]} />,
    ]} />}
    <LogoEnd at={111.6} logo={LOGO} name={['UNIVERSNORMES']} over="QUALITÉ · SÉCURITÉ · ENVIRONNEMENT" tagline="Vos normes, sur le terrain" pills={['ISO 9001', 'ISO 14001', 'ISO 45001']} contacts={['Lien en bio']} />
    <LoopFade at={118.4} dur={0.75}><Lock /></LoopFade>

    {Sfx.map(([at, s, v], i) => <Sequence key={i} from={Math.round(at * fps)} durationInFrames={Math.round(1.5 * fps)}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v} /></Sequence>)}
  </AbsoluteFill>;
};
