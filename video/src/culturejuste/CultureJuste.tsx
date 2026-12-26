import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {s as sec, sansFont} from '../theme';
import {PHRASES} from './captions';
import {Carte, Epure, Icone, K, Ligne, Partie, Photo, Pilule, Pop, Riche, SERIF, Scene, app, ombre, useT} from './Epure';

/**
 * « La culture juste en sécurité » — mise en page reproduite de la vidéo de référence « Analyse d'un accident du
 * travail » (épuré HD). Voix : public/culturejuste/voix.mp3 (ElevenLabs, fournie). Textes : narration seule.
 * Références ISO 45001:2018 citées par titre de chapitre (aucune exigence inventée).
 */
const FIN = 179.85;
const SORTIE = 3.2;
export const CULTUREJUSTE_FRAMES = sec(FIN + SORTIE);

const col: React.CSSProperties = {display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30};
const rang: React.CSSProperties = {display: 'flex', justifyContent: 'center', gap: 28};
const Fleche: React.FC<{at: number; t: number; h?: number}> = ({at, t, h = 60}) => (
  <div style={{width: 6, height: h * app(t, at, 0.3), background: K.navy, borderRadius: 3, position: 'relative'}}>
    <div style={{position: 'absolute', left: -11, bottom: -14, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `18px solid ${K.navy}`, opacity: app(t, at + 0.2, 0.1)}} />
  </div>
);
const Bloc: React.FC<{at: number; c: string; titre: string; txt?: string; icone: string; t: number; barre?: number}> = ({at, c, titre, txt, icone, t, barre}) => (
  <Pop at={at} style={{width: 900, background: '#fff', borderRadius: 22, boxShadow: ombre, borderLeft: `14px solid ${c}`, padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 22, position: 'relative'}}>
    <Icone nom={icone} taille={84} />
    <div style={{flex: 1}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: c, lineHeight: 1.1}}>{titre}</div>
      {txt && <div style={{fontFamily: sansFont, fontWeight: 600, fontSize: 26, color: K.texte, marginTop: 6, lineHeight: 1.25}}>{txt}</div>}
    </div>
    {barre !== undefined && <div style={{position: 'absolute', left: 20, right: 20, top: '50%', height: 7, background: K.rouge, borderRadius: 4, transformOrigin: 'left', transform: `rotate(-3deg) scaleX(${app(t, barre, 0.35)})`}} />}
  </Pop>
);

const ISO_102 = '§ 10.2 Événements indésirables, non-conformités et actions correctives';
const ISO_51 = '§ 5.1 Leadership et engagement';
const ISO_54 = '§ 5.4 Consultation et participation des travailleurs';
const ISO_72 = '§ 7.2 Compétences';
const ISO_74 = '§ 7.4 Communication';
const ISO_92 = '§ 9.2 Audit interne';
const ISO_103 = '§ 10.3 Amélioration continue';

const SCENES: Scene[] = [
  {
    at: 0, fin: 6.4, pdca: 'C', station: 0, rubrique: 'ACCROCHE · UNE ERREUR', sur: 'SANTÉ ET SÉCURITÉ AU TRAVAIL', titre: 'La culture *juste* en sécurité', iso: [ISO_102, ISO_51],
    contenu: (t) => (
      <div style={{...col, paddingTop: 0}}>
        <Pop at={0.3}><Icone nom="balance" taille={230} /></Pop>
        <Pop at={2.3} style={{background: '#fff', borderRadius: 24, boxShadow: ombre, padding: '28px 40px', textAlign: 'center', border: `3px solid ${K.navy}`}}>
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 52, color: K.navy, lineHeight: 1.15}}>
            <Riche txt="Faut-il *sanctionner* chaque erreur ?" t={t} at={2.3} />
          </div>
        </Pop>
      </div>
    ),
  },
  {
    at: 6.4, fin: 11.96, pdca: 'C', station: 0, rubrique: 'ACCROCHE · UNE SANCTION', titre: 'Une consigne *non respectée*', iso: [ISO_102, ISO_51],
    contenu: (t) => (
      <div style={{...col, paddingTop: 40}}>
        <div style={{width: 900}}><Photo src="causerie/manager.jpg" at={6.5} t={t} h={460} tag="SANCTION IMMÉDIATE" tagAt={10.1} /></div>
        <div style={rang}>
          <Carte at={7.6} icone="sens-interdit" label="Consigne non respectée" n={1} t={t} />
          <Carte at={9.4} icone="juge" label="Sanction immédiate" n={2} t={t} />
        </div>
      </div>
    ),
  },
  {
    at: 11.96, fin: 19.52, pdca: 'C', station: 0, rubrique: 'ACCROCHE · LE SILENCE', titre: 'Quelques *jours plus tard*', iso: [ISO_102, ISO_51],
    contenu: (t) => (
      <div style={{...col, paddingTop: 40}}>
        <div style={{width: 900}}><Photo src="ident/flaque.jpg" at={12.1} t={t} h={440} tag="SITUATION DANGEREUSE" tagAt={14.8} /></div>
        <div style={rang}>
          <Carte at={13.6} icone="yeux" label="Il observe" n={1} t={t} couleur={K.orange} />
          <Carte at={16.4} icone="bulle" label="Ne signale rien" n={2} t={t} coche={17.0} croix />
        </div>
        <Pilule at={17.8} txt="par peur des conséquences" icone="anxieux" t={t} />
      </div>
    ),
  },
  {
    at: 19.52, fin: 28.36, pdca: 'C', station: 0, rubrique: 'ACCROCHE · LE RISQUE', titre: 'Une sanction *mal maîtrisée*', iso: [ISO_102, ISO_51],
    contenu: (t) => (
      <div style={{...col, gap: 18, paddingTop: 60}}>
        <Bloc at={19.8} c={K.rouge} icone="juge" titre="Sanction mal maîtrisée" t={t} />
        <Fleche at={21.0} t={t} />
        <Bloc at={21.4} c={K.orange} icone="bulle" titre="Peur de signaler" t={t} />
        <Fleche at={22.4} t={t} />
        <Bloc at={22.8} c={K.navy} icone="chaine-cassee" titre="Prévention fragilisée" t={t} />
        <div style={{marginTop: 26}}><Pilule at={25.8} txt="En management QHSE" couleur={K.vert} icone="bouclier" t={t} /></div>
      </div>
    ),
  },
  {
    at: 28.36, fin: 39.4, pdca: 'P', station: 1, etape: 1, tag: 'ÉTAPE 1', rubrique: '01 PRINCIPE · LA CULTURE JUSTE', titre: 'Un principe *essentiel*', preuve: 'Politique SST', iso: [ISO_51, ISO_54],
    contenu: (t) => (
      <div style={{...col, gap: 34, paddingTop: 30}}>
        <Pilule at={31.7} txt="Responsabiliser les travailleurs" couleur={K.vert} icone="equipe" t={t} />
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 40, color: K.navy, opacity: app(t, 33.4)}}>tout en distinguant :</div>
        <Bloc at={33.6} c={K.vert} icone="pensif" titre="L'erreur humaine" t={t} />
        <Bloc at={35.5} c={K.orange} icone="danger" titre="Les comportements à risque" t={t} />
        <Bloc at={36.9} c={K.rouge} icone="sens-interdit" titre="Les violations délibérées des règles" t={t} />
      </div>
    ),
  },
  {
    at: 39.4, fin: 49.28, pdca: 'P', station: 2, etape: 1, tag: 'ÉTAPE 1', rubrique: '01 PRINCIPE · POURQUOI DISTINGUER', titre: 'Pourquoi cette *distinction* ?', preuve: 'Politique SST', iso: [ISO_51, ISO_54],
    contenu: (t) => (
      <div style={{...col, gap: 40, paddingTop: 50}}>
        <div style={rang}>
          <Carte at={42.2} icone="pensif" label="Erreur" couleur={K.vert} t={t} w={280} />
          <Carte at={42.6} icone="danger" label="Risque" couleur={K.orange} t={t} w={280} />
          <Carte at={43.0} icone="sens-interdit" label="Violation" couleur={K.rouge} t={t} w={280} />
        </div>
        <Pop at={43.8} style={{fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: K.navy, textAlign: 'center', lineHeight: 1.2}}>
          <Riche txt="Pas le même *mécanisme*" t={t} at={43.8} />
        </Pop>
        <Pilule at={46.0} txt="La même réponse automatique" barre={47.9} icone="repeter" t={t} />
      </div>
    ),
  },
  {
    at: 49.28, fin: 61.92, pdca: 'C', station: 3, etape: 2, tag: 'ÉTAPE 2', rubrique: '02 CAS PRATIQUE · LA CONSIGNATION', titre: 'Un exemple *industriel*', preuve: 'Fiche de consignation', iso: [ISO_102, ISO_72],
    contenu: (t) => (
      <div style={{...col, paddingTop: 20}}>
        <div style={{width: 900}}><Photo src="induction/technicien-hse.jpg" at={51.4} t={t} h={470} tag="ÉTAPE DE CONSIGNATION OUBLIÉE" tagAt={55.0} /></div>
        <Pilule at={57.0} txt="Conclure à une faute individuelle" icone="juge" barre={58.6} t={t} />
      </div>
    ),
  },
  {
    at: 61.92, fin: 84.8, pdca: 'C', station: 3, etape: 2, tag: 'ÉTAPE 2', rubrique: '02 CAS PRATIQUE · COMPRENDRE', titre: 'Ce qui s’est *réellement passé*', preuve: 'Analyse de l’événement', iso: [ISO_102, ISO_72],
    contenu: (t) => (
      <div style={{paddingTop: 20, width: 940, margin: '0 auto'}}>
        <Ligne at={64.8} n={1} icone="livres" txt="Connaissait-il la procédure ?" t={t} badge="?" couleur={K.bleu} />
        <Ligne at={67.6} n={2} icone="diplome" txt="Avait-il reçu une formation adaptée ?" t={t} badge="?" couleur={K.bleu} />
        <Ligne at={70.5} n={3} icone="cadenas" txt="Les dispositifs de consignation étaient-ils disponibles ?" t={t} badge="?" couleur={K.bleu} />
        <Ligne at={74.7} n={4} icone="chrono" txt="Une pression pour remettre l’équipement en production ?" t={t} badge="?" couleur={K.bleu} />
        <Ligne at={80.2} n={5} icone="engrenage" txt="La procédure était-elle applicable en conditions réelles ?" t={t} badge="?" couleur={K.bleu} />
      </div>
    ),
  },
  {
    at: 84.8, fin: 97.6, pdca: 'C', station: 4, etape: 3, tag: 'ÉTAPE 3', rubrique: '03 CAUSES · L’ANALYSE', titre: 'Des causes *organisationnelles*', preuve: 'Analyse des causes', iso: [ISO_102, ISO_72],
    contenu: (t) => (
      <div style={{...col, gap: 24, paddingTop: 20}}>
        <div style={rang}>
          <Carte at={87.0} icone="clipboard" label="Procédure inadaptée" t={t} w={280} couleur={K.orange} />
          <Carte at={88.6} icone="diplome" label="Défaut de formation" t={t} w={280} couleur={K.orange} />
          <Carte at={90.9} icone="route" label="Raccourcis encouragés" t={t} w={280} couleur={K.orange} />
        </div>
        <Fleche at={92.6} t={t} h={50} />
        <Bloc at={92.9} c={K.rouge} icone="juge" titre="Sanctionner uniquement le technicien" t={t} />
        <Pop at={95.5} style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: K.navy, textAlign: 'center'}}>
          <Riche txt="ne *corrigera pas* le problème" t={t} at={95.5} />
        </Pop>
      </div>
    ),
  },
  {
    at: 97.6, fin: 113.36, pdca: 'A', station: 4, etape: 4, tag: 'ÉTAPE 4', rubrique: '04 VIOLATION · EN REVANCHE', titre: 'Un contournement *volontaire*', preuve: 'Décision motivée', iso: [ISO_102, ISO_51],
    contenu: (t) => (
      <div style={{paddingTop: 10, width: 940, margin: '0 auto'}}>
        <Ligne at={99.7} n={1} icone="sens-interdit" txt="Contourne volontairement une règle essentielle" t={t} badge="✓" couleur={K.rouge} />
        <Ligne at={102.3} n={2} icone="cerveau" txt="Connaît les risques" t={t} badge="✓" couleur={K.rouge} />
        <Ligne at={104.0} n={3} icone="boite-outils" txt="Dispose des moyens nécessaires" t={t} badge="✓" couleur={K.rouge} />
        <Ligne at={106.1} n={4} icone="porte" txt="Agit délibérément hors du cadre autorisé" t={t} badge="✓" couleur={K.rouge} />
        <div style={{textAlign: 'center', marginTop: 26}}>
          <Pilule at={109.9} txt="Réponse managériale appropriée" couleur={K.navy} icone="balance" t={t} />
        </div>
      </div>
    ),
  },
  {
    at: 113.36, fin: 124.6, pdca: 'D', station: 5, etape: 5, tag: 'ÉTAPE 5', rubrique: '05 ÉQUITÉ · LA CULTURE JUSTE', titre: 'Pas l’absence de *sanction*', preuve: 'Décision motivée', iso: [ISO_51, ISO_102],
    contenu: (t) => (
      <div style={{...col, gap: 34, paddingTop: 30}}>
        <Pilule at={114.4} txt="Absence de sanction" icone="croix" barre={116.9} t={t} />
        <Pop at={118.2}><Icone nom="balance" taille={190} /></Pop>
        <Pop at={119.0} style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: K.navy, textAlign: 'center', lineHeight: 1.2}}>
          Des décisions fondées sur une <br />
          <Riche txt="*analyse équitable*" t={t} at={119.6} />
        </Pop>
        <div style={rang}>
          <Carte at={122.3} icone="loupe" label="des faits" couleur={K.vert} t={t} w={300} />
          <Carte at={123.2} icone="equipe" label="des responsabilités" couleur={K.vert} t={t} w={300} />
        </div>
      </div>
    ),
  },
  {
    at: 124.6, fin: 140.8, pdca: 'D', station: 5, etape: 6, tag: 'ÉTAPE 6', rubrique: '06 METTRE EN PLACE · SIGNALER', titre: 'Encourager le *signalement*', preuve: 'Fiches de signalement', iso: ['§ 5.1 Leadership et engagement (protection contre les représailles)', ISO_74],
    contenu: (t) => (
      <div style={{...col, gap: 30, paddingTop: 10}}>
        <div style={{width: 900}}><Photo src="verites/telephone.jpg" at={124.8} t={t} h={300} tag="SIGNALER" tagAt={128.0} couleur={K.vert} /></div>
        <div style={rang}>
          <Carte at={128.8} icone="pensif" label="Erreurs" n={1} t={t} couleur={K.vert} w={280} coche={129.3} />
          <Carte at={129.9} icone="collision" label="Presque-accidents" n={2} t={t} couleur={K.vert} w={280} coche={130.4} />
          <Carte at={131.1} icone="danger" label="Situations dangereuses" n={3} t={t} couleur={K.vert} w={280} coche={131.6} />
        </div>
        <Pilule at={133.3} txt="Protéger la remontée de bonne foi" couleur={K.bleu} icone="bouclier" t={t} taille={28} />
        <Pilule at={136.1} txt="Traiter les comportements dangereux avec cohérence" couleur={K.navy} icone="balance" t={t} taille={25} />
      </div>
    ),
  },
  {
    at: 140.8, fin: 158.4, pdca: 'C', station: 6, etape: 7, tag: 'ÉTAPE 7', rubrique: '07 AUDIT HSE · À EXAMINER', titre: 'Lors d’un *audit HSE*', preuve: 'Rapport d’audit', iso: [ISO_92, ISO_102],
    contenu: (t) => (
      <div style={{paddingTop: 0, width: 940, margin: '0 auto'}}>
        <Ligne at={144.6} n={1} icone="memo" txt="Les mécanismes de déclaration" t={t} badge="VU ✓" badgeAt={145.4} />
        <Ligne at={146.5} n={2} icone="dossier" txt="Le traitement des incidents" t={t} badge="VU ✓" badgeAt={147.2} />
        <Ligne at={148.2} n={3} icone="enveloppe" txt="Les retours faits aux travailleurs" t={t} badge="VU ✓" badgeAt={149.0} />
        <Ligne at={150.2} n={4} icone="balance" txt="La cohérence des décisions managériales" t={t} badge="VU ✓" badgeAt={151.4} />
        <Pop at={152.9} style={{marginTop: 18, background: K.navy, borderRadius: 22, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 22, boxShadow: ombre}}>
          <Icone nom="megaphone" taille={86} />
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: '#fff', lineHeight: 1.2}}>
            Les personnes <span style={{color: K.jaune, fontStyle: 'italic'}}>osent-elles</span> parler des difficultés du terrain ?
          </div>
        </Pop>
      </div>
    ),
  },
  {
    at: 158.4, fin: 174.12, pdca: 'A', station: 7, rubrique: 'À RETENIR · DEUX ORGANISATIONS', sur: 'RETENONS-LE', titre: 'Coupables ou *causes* ?', preuve: 'Plan d’action', iso: [ISO_103, ISO_51],
    contenu: (t) => (
      <div style={{...col, gap: 40, paddingTop: 60}}>
        <Bloc at={159.9} c={K.rouge} icone="detective" titre="Chercher uniquement des coupables" txt="risque de masquer les causes réelles des accidents" t={t} />
        <Bloc at={165.5} c={K.vert} icone="pousse" titre="Analyser, apprendre, responsabiliser" txt="les faits, ses erreurs, ses équipes équitablement : une prévention plus solide" t={t} />
      </div>
    ),
  },
  {
    at: 174.12, fin: FIN + 0.1, pdca: 'A', station: 7, rubrique: 'À RETENIR · LA CONFIANCE', sur: 'EN MATIÈRE DE SÉCURITÉ', titre: 'Confiance et *responsabilité*', preuve: 'Plan d’action', iso: [ISO_103, ISO_51],
    contenu: (t) => (
      <div style={{...col}}>
        <Pop at={174.4} style={{background: '#fff', borderRadius: 28, boxShadow: ombre, padding: '44px 48px', textAlign: 'center', border: `4px solid ${K.vert}`}}>
          <Icone nom="poignee" taille={150} />
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 50, color: K.navy, lineHeight: 1.2, marginTop: 16}}>
            La confiance n’exclut pas la responsabilité :<br />
            <Riche txt="elle permet de l’exercer avec *discernement*" t={t} at={177.7} />
          </div>
        </Pop>
      </div>
    ),
  },
];

const PARTIES: Partie[] = [
  {at: 27.0, n: 1, titre: 'Le principe de la culture juste'},
  {at: 48.6, n: 2, titre: 'Analyser avant de juger'},
  {at: 112.8, n: 3, titre: 'Mettre en place la culture juste'},
  {at: 140.0, n: 4, titre: 'Ce que vérifie l’audit'},
];

const Sortie: React.FC = () => {
  const t = useT();
  const a = app(t, FIN, 0.6);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', zIndex: 20}}>
      <div style={{opacity: a, transform: `scale(${0.9 + 0.1 * a})`, textAlign: 'center', background: '#fff', borderRadius: 30, padding: '60px 70px', boxShadow: ombre}}>
        <Img src={staticFile('promo/logo.png')} style={{width: 520}} />
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: K.navy, marginTop: 30}}>
          Des normes aujourd’hui, <span style={{color: K.vert, fontStyle: 'italic'}}>un avenir durable demain</span>
        </div>
        <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: K.gris, marginTop: 24}}>FORMATIONS · AUDITS · ACCOMPAGNEMENT · CONSEIL</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX = [...SCENES.slice(1).map((s) => ({at: s.at, f: 'sfx2/soft-whoosh.wav', v: 0.22})), ...PARTIES.map((p) => ({at: p.at, f: 'sfx2/riser.wav', v: 0.16}))];

export const CultureJuste: React.FC = () => (
  <AbsoluteFill>
    <Epure scenes={SCENES} parties={PARTIES} phrases={PHRASES} sortie={<Sortie />} finAt={FIN} />
    <Audio src={staticFile('culturejuste/voix.mp3')} />
    <Audio src={staticFile('musique-promo.m4a')} loop volume={(f) => interpolate(f, [0, sec(FIN - 1), sec(FIN), CULTUREJUSTE_FRAMES], [0.045, 0.045, 0.14, 0], {extrapolateRight: 'clamp'})} />
    {SFX.map((x, i) => (
      <Sequence key={i} from={sec(x.at)} durationInFrames={sec(2)}>
        <Audio src={staticFile(x.f)} volume={x.v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
