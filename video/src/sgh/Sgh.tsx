import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, prog, useT} from '../anim';
import {sansFont} from '../theme';
import {SoundDesign, Sfx} from '../prevention2/Cine';
import {s} from '../theme';
import {Cadre, Ecriture, Effaceur, Entourage, MAIN, useMesure} from '../dicotb/DicoTableauBlanc';
import {Dessin, TB} from '../tableaublanc/TableauBlanc';
import {AvecCouverture, DUREE_COUVERTURE} from '../tableaublanc/Couverture';
import {DonneesCapsule, Fin, Temps} from '../tableaublanc/CapsuleVoix';
import {CHEMINS} from './chemins';

/**
 * « Les 9 pictogrammes de danger » (version complète, 9 min).
 * Couverture : les 9 pictogrammes en grand.
 * Tableau : la main dessine les 9 pictogrammes (grille 3 × 3) avant toute explication, puis entoure SGH01.
 * Ensuite, un temps par idée de la voix (pictogramme, scénario, bons réflexes) ; conclusion : la main redessine
 * les 9 pictogrammes au moment où la voix les cite.
 */
const DOS = 'sgh';
const T0 = 0.3; // début du tableau
const T1 = 15.7; // fin du tableau
const NOMS = ['SGH01', 'SGH02', 'SGH03', 'SGH04', 'SGH05', 'SGH06', 'SGH07', 'SGH08', 'SGH09'];
const TAILLE = 290;
const XS = [55, 395, 735];
const YS = [430, 820, 1210];

const Etiquette: React.FC<{texte: string; at: number; cx: number; y: number}> = ({texte, at, cx, y}) => {
  const w = useMesure(40)(texte);
  return <Ecriture lignes={[texte]} at={at} lps={22} taille={40} y={y} x={cx - w / 2} couleur="#C62828" />;
};

type Plan = {titre: string; dessins: number[]; entourage?: number; bas?: [string, number][]; duree: number};

/** Tableau des 9 pictogrammes : la main les dessine un à un (grille 3 × 3) avec leur code, sans signification. */
export const Tableau9Pictos: React.FC<{plan: Plan}> = ({plan}) => (
  <AbsoluteFill style={{background: TB.fond}}>
    <Ecriture lignes={[plan.titre]} at={0.05} lps={26} taille={54} y={300} />
    {NOMS.map((nom, i) => {
      const nn = String(i + 1).padStart(2, '0');
      const ch = CHEMINS[nn];
      const x = XS[i % 3];
      const y = YS[Math.floor(i / 3)];
      const at = plan.dessins[i];
      return (
        <React.Fragment key={i}>
          {ch && <Dessin id={`${DOS}p${i}`} trait={`${DOS}/${nn}-trait.png`} couleur={`${DOS}/${nn}-couleur.png`} chemin={ch} at={at} duree={0.75} couleurA={at + 0.8} x={x} y={y} largeur={TAILLE} main={MAIN} />}
          <Etiquette texte={nom} at={at + 0.82} cx={x + TAILLE / 2} y={y + TAILLE + 4} />
        </React.Fragment>
      );
    })}
    {plan.entourage !== undefined && <Entourage at={plan.entourage} duree={0.5} cx={XS[0] + TAILLE / 2} cy={YS[0] + TAILLE / 2 + 20} rx={TAILLE / 2 + 26} ry={TAILLE / 2 + 44} />}
    {(plan.bas ?? []).map(([l, at], k) => <Ecriture key={k} lignes={[l]} at={at} lps={26} taille={46} y={1580 + k * 64} />)}
    <Effaceur at={plan.duree - 0.34} />
  </AbsoluteFill>
);

const T2 = 444.3; // tableau de conclusion
const T3 = 475.2;
const PLAN_INTRO: Plan = {titre: 'Les *9 pictogrammes* de danger', dessins: NOMS.map((_, i) => 1.1 + i * 1.22), entourage: 12.6 - T0, duree: T1 - T0};
const PLAN_FIN: Plan = {titre: 'Conclusion : les *9 pictogrammes*', dessins: [451.6, 453.3, 454.3, 455.9, 457.4, 459.0, 460.6, 463.2, 464.5].map((a) => a - T2), duree: T3 - T2,
  bas: [['9 symboles · 9 *familles* de danger', 466.6 - T2], ['1 objectif : *prévenir* et *protéger*', 470.0 - T2]]};

const D: DonneesCapsule = {
  dossier: DOS, rubrique: 'Pictogrammes de danger', chemins: CHEMINS, rapide: true,
  couverture: {modele: 'pictos', lignes: ['Les *9 pictogrammes*', 'de danger'], accroche: 'Comprendre le danger, c’est déjà prévenir', badge: 'Les bons réflexes QHSE',
    images: NOMS.map((_, i) => `${DOS}/${String(i + 1).padStart(2, '0')}-couleur.png`), mots: NOMS},
  finAt: 535.2, fin: 538.6,
  temps: [
    // SGH01
    {at: 15.8, fin: 21.9, titre: 'SGH01 · La *bombe*', lignes: ['risque', 'd’*explosion*'], image: '01'},
    {at: 22.0, fin: 28.8, titre: 'Choc, friction, *chaleur*', lignes: ['certains produits', 'peuvent *exploser*'], image: '11'},
    {at: 28.9, fin: 35.8, titre: 'Où le *trouve*-t-on ?', lignes: ['explosifs, autoréactifs,', '*peroxydes* organiques'], image: '12'},
    {at: 35.9, fin: 40.6, titre: 'Danger très *élevé*', lignes: ['produits mal manipulés', 'ou mal *stockés*'], image: '13'},
    {at: 40.7, fin: 51.6, titre: 'Le réflexe *QHSE*', lignes: ['ni choc, ni friction, ni chaleur', 'respecter le *stockage*'], image: '14'},
    {at: 51.7, fin: 55.5, titre: 'Prudence *maximale*', lignes: ['avec ce *pictogramme*'], image: '15'},
    // SGH02
    {at: 55.6, fin: 60.4, titre: 'SGH02 · La *flamme*', lignes: ['produit', '*inflammable*'], image: '02'},
    {at: 60.5, fin: 65.8, titre: 'S’enflamme *facilement*', lignes: ['au contact d’une', 'source d’*énergie*'], image: '16'},
    {at: 65.9, fin: 73.0, titre: 'Essence, acétone, *aérosols*', lignes: ['solvants, alcool', 'à *brûler*'], image: '17'},
    {at: 73.1, fin: 79.3, titre: 'Pas que les *liquides*', lignes: ['certains *gaz* et *solides*', 'aussi'], image: '18'},
    {at: 79.4, fin: 82.8, titre: 'Une *étincelle* suffit', lignes: ['pour un *incendie*'], image: '19'},
    {at: 82.9, fin: 93.7, titre: 'Le réflexe *QHSE*', lignes: ['loin des flammes · ne pas fumer', 'refermer · *ventiler*'], image: '20'},
    {at: 93.8, fin: 97.8, titre: 'Pensez *incendie* !', lignes: ['dès que vous voyez', 'ce *symbole*'], image: '21'},
    // SGH03
    {at: 97.9, fin: 100.7, titre: 'SGH03 · Flamme sur *cercle*', lignes: [], image: '03'},
    {at: 100.8, fin: 105.5, titre: 'Ne pas *confondre*', lignes: ['inflammable', '≠ *comburant*'], image: '10'},
    {at: 105.6, fin: 111.3, titre: 'Produit *comburant*', lignes: ['provoque ou *intensifie*', 'un incendie'], image: '22'},
    {at: 111.4, fin: 115.5, titre: 'Il nourrit la *combustion*', lignes: ['sans forcément brûler', '*lui-même*'], image: '23'},
    {at: 115.6, fin: 121.2, titre: 'Oxygène, *nitrates*', lignes: ['peroxydes', '*concentrés*'], image: '24'},
    {at: 121.3, fin: 126.4, titre: 'Un feu *soudain*', lignes: ['beaucoup plus', '*intense*'], image: '25'},
    {at: 126.5, fin: 133.3, titre: 'Le réflexe *QHSE*', lignes: ['loin du papier, du bois,', 'des huiles, des *chiffons*'], image: '26'},
    {at: 133.4, fin: 138.2, titre: 'Un incendie plus *dangereux*', lignes: ['pas forcément combustible,', 'mais il *aggrave* le feu'], image: '27'},
    // SGH04
    {at: 138.3, fin: 144.5, titre: 'SGH04 · *Bouteille de gaz*', lignes: ['gaz sous', '*pression*'], image: '04'},
    {at: 144.6, fin: 151.7, titre: 'Comprimé, *liquéfié*…', lignes: ['dissous ou', '*réfrigéré*'], image: '28'},
    {at: 151.8, fin: 159.1, titre: 'Chauffée, elle *explose*', lignes: ['et le gaz réfrigéré', '*brûle* par le froid'], image: '29'},
    {at: 159.2, fin: 165.3, titre: 'Oxygène, azote, *acétylène*', lignes: ['dioxyde de *carbone*'], image: '30'},
    {at: 165.4, fin: 174.9, titre: 'Le réflexe *QHSE*', lignes: ['arrimer · loin de la chaleur ·', '*chariot* · vérifier l’état'], image: '31'},
    {at: 175.0, fin: 183.9, titre: 'Pas un simple *récipient*', lignes: ['un équipement à manipuler', 'avec *rigueur*'], image: '32'},
    // SGH05
    {at: 184.0, fin: 191.3, titre: 'SGH05 · La *corrosion*', lignes: ['un liquide qui attaque', 'la main et le *métal*'], image: '05'},
    {at: 191.4, fin: 198.3, titre: 'Brûlures *graves*', lignes: ['peau, yeux,', 'métaux *rongés*'], image: '33'},
    {at: 198.4, fin: 204.0, titre: 'Acides et *bases*', lignes: ['acide sulfurique,', '*soude* caustique'], image: '34'},
    {at: 204.1, fin: 210.1, titre: 'Une *projection*…', lignes: ['sur la peau ou les yeux :', 'conséquences très *graves*'], image: '35'},
    {at: 210.2, fin: 218.8, titre: 'Le réflexe *QHSE*', lignes: ['gants, lunettes ou visière ·', 'jamais de *mélange*'], image: '36'},
    {at: 218.9, fin: 232.5, titre: 'En cas de *projection*', lignes: ['rincer à l’eau · suivre la *FDS* ·', 'appeler les secours'], image: '37'},
    // SGH06
    {at: 232.6, fin: 239.7, titre: 'SGH06 · *Tête de mort*', lignes: ['toxicité aiguë', '*élevée*'], image: '06'},
    {at: 239.8, fin: 248.3, titre: 'Une *faible* quantité…', lignes: ['intoxication grave,', 'voire *mortelle*'], image: '38'},
    {at: 248.4, fin: 254.0, titre: 'Bouche, nez, *peau*', lignes: ['trois voies', 'd’*exposition*'], image: '39'},
    {at: 254.1, fin: 258.6, titre: 'Pesticides, *cyanures*', lignes: ['*méthanol*'], image: '40'},
    {at: 258.7, fin: 270.4, titre: 'Aucune *improvisation*', lignes: ['EPI prescrits · ne pas manger,', 'boire ni *fumer*'], image: '41'},
    {at: 270.5, fin: 281.6, titre: 'Exposition *suspectée* ?', lignes: ['alerter les secours ·', 'suivre la *FDS*'], image: '42'},
    // SGH07
    {at: 281.7, fin: 288.1, titre: 'SGH07 · *Point d’exclamation*', lignes: [], image: '07'},
    {at: 288.2, fin: 297.9, titre: 'Nocif ou *irritant*', lignes: ['peau, yeux,', 'voies *respiratoires*'], image: '43'},
    {at: 298.0, fin: 303.9, titre: 'Allergies, *vertiges*', lignes: ['ou *somnolence*'], image: '44'},
    {at: 304.0, fin: 309.0, titre: 'Détergents, *colles*', lignes: ['solvants, produits', 'd’*entretien*'], image: '45'},
    {at: 309.1, fin: 317.3, titre: '*Moins* dangereux…', lignes: ['ne veut pas dire', 'sans *risque*'], image: '46'},
    {at: 317.4, fin: 325.7, titre: 'Le réflexe *QHSE*', lignes: ['ventiler · éviter le contact ·', 'se laver les *mains*'], image: '47'},
    {at: 325.8, fin: 331.3, titre: 'Ne jamais *banaliser*', lignes: ['un pictogramme', 'moins *impressionnant*'], image: '07'},
    // SGH08
    {at: 331.4, fin: 338.9, titre: 'SGH08 · Danger *santé*', lignes: ['silhouette avec', 'une *étoile*'], image: '08'},
    {at: 339.0, fin: 343.9, titre: 'Effets à *long terme*', lignes: ['dangers graves', 'pour la *santé*'], image: '48'},
    {at: 344.0, fin: 351.9, titre: 'Cancer, *fertilité*, fœtus', lignes: ['lésions graves', 'd’*organes*'], image: '49'},
    {at: 352.0, fin: 359.1, titre: 'Les *poumons* en danger', lignes: ['mortel s’il pénètre', 'les voies *respiratoires*'], image: '50'},
    {at: 359.2, fin: 365.5, titre: 'Solvants, *benzène*', lignes: ['*formaldéhyde*'], image: '51'},
    {at: 365.6, fin: 371.1, titre: 'Un danger *invisible*', lignes: ['des conséquences', 'des années plus *tard*'], image: '52'},
    {at: 371.2, fin: 383.6, titre: 'Le réflexe *QHSE*', lignes: ['réduire à la source · ventiler ·', 'protection *respiratoire*'], image: '53'},
    {at: 383.7, fin: 388.5, titre: 'Pas de symptôme…', lignes: ['ne veut pas dire', 'pas de *danger*'], image: '08'},
    // SGH09
    {at: 388.6, fin: 395.7, titre: 'SGH09 · *Environnement*', lignes: ['l’arbre et le', 'poisson *mort*'], image: '09'},
    {at: 395.8, fin: 410.6, titre: 'Toxique pour la vie *aquatique*', lignes: ['poissons, algues…', 'des effets qui *persistent*'], image: '54'},
    {at: 410.7, fin: 417.8, titre: 'Pesticides, *pétrole*', lignes: ['substances dangereuses', 'pour les *écosystèmes*'], image: '55'},
    {at: 417.9, fin: 424.2, titre: 'Le réflexe *QHSE*', lignes: ['jamais dans les égouts,', 'les rivières ou le *sol*'], image: '56'},
    {at: 424.3, fin: 432.9, titre: 'En cas de *fuite*', lignes: ['sécuriser · contenir ·', 'procédure *déversement*'], image: '57'},
    {at: 433.0, fin: 437.9, titre: 'Les *déchets*', lignes: ['collectés et éliminés', 'selon les *règles*'], image: '58'},
    {at: 438.0, fin: 444.2, titre: 'Protéger aussi la *nature*', lignes: ['pas seulement', 'les *travailleurs*'], image: '59'},
    // Conclusion (après le tableau récapitulatif)
    {at: 475.3, fin: 480.3, titre: 'Le pictogramme ne suffit *pas*', lignes: ['à lui *seul*'], image: '60'},
    {at: 480.4, fin: 490.6, titre: 'Lire l’*étiquette*', lignes: ['mentions de danger, conseils', 'de prudence, *EPI*'], image: '61'},
    {at: 490.7, fin: 495.4, titre: 'La *FDS*', lignes: ['fiche de données', 'de *sécurité*'], image: '62'},
    {at: 495.5, fin: 502.8, titre: 'Connaître puis *appliquer*', lignes: ['la prévention commence', 'par la *connaissance*'], image: '63'},
    {at: 502.9, fin: 512.1, titre: '*3 questions*', lignes: ['quel danger ? quelle exposition ?', 'quelle *protection* ?'], image: '64'},
    {at: 512.2, fin: 518.4, titre: 'Mal *identifié*…', lignes: ['un produit chimique devient', 'un risque *majeur*'], image: '65'},
    {at: 518.5, fin: 525.7, titre: 'Lire · comprendre · *appliquer*', lignes: ['je me *protège*'], image: '66'},
    {at: 525.8, fin: 535.0, titre: 'L’affaire de *tous*', lignes: ['comprendre · maîtriser ·', '*protéger* les vies'], image: '67'},
  ],
};

/** Rappel permanent du pictogramme en cours, en haut à droite, pendant toute sa partie. */
const PictoCoin: React.FC<{n: number}> = ({n}) => {
  const t = useT();
  const p = easeInOut(prog(t, 0.6, 1.1));
  const nn = String(n).padStart(2, '0');
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', right: 56, top: 96, display: 'flex', alignItems: 'center', gap: 18, opacity: p, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: 'right center'}}>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 46, color: '#C62828'}}>{NOMS[n - 1]}</div>
        <div style={{width: 176, height: 176, background: '#fff', borderRadius: 18, boxShadow: '0 4px 14px rgba(0,0,0,0.18)', padding: 6}}>
          <Img src={staticFile(`${DOS}/${nn}-couleur.png`)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Parties : du premier temps « SGHnn · … » jusqu'au début de la partie suivante (ou du tableau de conclusion). */
const PARTIES = NOMS.map((nom, i) => {
  const debut = D.temps.find((t) => t.titre.startsWith(nom))!.at;
  const suiv = i < 8 ? D.temps.find((t) => t.titre.startsWith(NOMS[i + 1]))!.at : T2;
  return {n: i + 1, debut, fin: suiv};
});

export const SGH_FRAMES = s(D.fin + DUREE_COUVERTURE);

export const SghTB: React.FC = () => {
  const sfx: Sfx[] = [
    ...[T0, T2, ...D.temps.map((t) => t.at), D.finAt].map((at) => ({at: at + 0.05, s: 'stylo', v: 0.18})),
    ...[T1, T3, ...D.temps.slice(0, -1).map((t) => t.fin)].map((at) => ({at: at - 0.34, s: 'soft-whoosh', v: 0.14})),
  ];
  return (
    <AvecCouverture couverture={D.couverture} cadre={<Cadre />}>
      <Sequence from={s(T0)} durationInFrames={s(T1 - T0)} layout="none">
        <Tableau9Pictos plan={PLAN_INTRO} />
      </Sequence>
      <Sequence from={s(T2)} durationInFrames={s(T3 - T2)} layout="none">
        <Tableau9Pictos plan={PLAN_FIN} />
      </Sequence>
      {D.temps.map((t, k) => (
        <Sequence key={k} from={s(t.at)} durationInFrames={s(t.fin - t.at)} layout="none">
          <Temps i={k} t={t} d={D} n={D.temps.length} dernier={k === D.temps.length - 1} />
        </Sequence>
      ))}
      {PARTIES.map((p) => (
        <Sequence key={`coin${p.n}`} from={s(p.debut)} durationInFrames={s(p.fin - p.debut)} layout="none">
          <PictoCoin n={p.n} />
        </Sequence>
      ))}
      <Sequence from={s(D.finAt)} durationInFrames={s(D.fin - D.finAt)} layout="none">
        <Fin d={D} />
      </Sequence>
      <Audio src={staticFile(`${DOS}/voix.m4a`)} />
      <SoundDesign cues={sfx} />
    </AvecCouverture>
  );
};
