---
name: promo-parcours-iphone
description: Crée une pub verticale courte (20–30 s, 9:16) au format « parcours client en 3 étapes sur iPhone ». Elle est tirée de l'analyse image par image d'une vidéo de référence, une pub d'agence de voyage. Le récit tient en trois verbes à point final rouge (« Rêve. / Réserve. / Pars. »), sur un fond pêche à taches floues, cadencé sur une musique à 120 BPM. Les plans s'enchaînent ainsi : écran de verrouillage et notifications, recul en maquette de téléphone, cartes photo éparpillées puis aspirées dans le téléphone, écran « reels » avec un cœur géant, destinations en plein cadre (lettres qui montent, barres de story, coordonnées), rideau rouge qui se rétracte en téléphone et en pilule de titre, calendrier et tap, confirmation et tampon géant, liste cochée, carte d'embarquement au QR scanné, trajet en pointillés, profil réseau social avec « Suivre », cercle tracé autour du logo, puis boucle parfaite vers la première image. Couvre aussi la version longue (2 à 3 min, 4 actes) avec 17 effets de la même famille : îlot dynamique, chiffre à rouleau, cartes à swiper, carte et tournée, avant / après, discussion, agenda, documents vers dossier, horloge à volets, balayage laser, cartes retournées, tableau d'actions, anneau, diplôme et sceau, médaille, mur de téléphones. Utiliser quand on demande « refais ces motions », « prolonge / rallonge la pub à 2 minutes », une pub « comme la vidéo Abnego / voyage / iPhone », une promo de parcours client (découvrir → réserver → profiter), une pub d'offre, de formation, d'audit ou de service en 3 étapes, ou une vidéo « motion design UI iPhone » pour UNIVERSNORMES.
---

# Pub « parcours client en 3 étapes sur iPhone »

Recette tirée de l'analyse de la référence (25,8 s, 720×1280 natif, 30 i/s) :
- image par image à 1, 6 et 15 images par seconde sur chaque transition ;
- couleurs relevées au pixel ;
- rythme mesuré sur l'enveloppe et les attaques du son.

La partie motion dure de 0,33 s à 25,6 s. Avant et après, le créateur parle face caméra : c'est un habillage du compte qui publie, pas la pub.

Un **kit Remotion complet** reproduit chaque motion : `references/kit.tsx`. Une **démo de contrôle** joue tout le minutage, adaptée à UNIVERSNORMES : `references/Demo.tsx`. Ne pas copier la marque, les textes ni les photos de la référence : en reprendre la mécanique.

## 1. Anatomie de la référence

### Rythme : tout est calé sur la musique

- **Son :** musique électro légère à **120 BPM**, attaques mesurées toutes les **0,5 s** (≈ 0,45 / 0,95 / 1,45…), sans voix off. Niveau moyen −29 dB, crête −15,5 dB. Une accentuation à 15,0 s, sur le tampon.
- **Coupes et entrées :** elles tombent sur un temps (0,5 s) ou une croche (0,25 s).
- **Durées :** un plan dure 1 à 2,5 s ; aucun plan ne dépasse 3 s.

### Minutage (secondes, vidéo de référence)

| Temps | Plan | Ce qui bouge |
|---|---|---|
| 0,33 | **Accroche : écran de verrouillage plein cadre** | Photo de plage. Date « jeudi 12 mars » et grande heure « 12:35 » en blanc. |
| 0,50 / 0,83 / 1,33 | **3 notifications** givrées | Chacune descend de −40 px avec un flou de 14 px qui se dissipe en 0,35 s. App + « maintenant ». Les messages racontent le voyage : vol dans 2 h, check-in, villa qui t'attend. |
| 1,95 → 2,45 | **Recul en maquette** | L'écran plein cadre rétrécit (≈ ×2,3 → ×1), la coque noire et l'îlot apparaissent, rotation −3° → +4°, ombre douce. Le fond pêche se découvre. |
| 2,45 → 2,85 | Respiration | Le téléphone flotte. |
| 2,85 → 3,10 | **Sortie du téléphone** | Il bascule (+18°) et file vers le haut-droite avec un flou de bougé. |
| 2,95 → 3,40 | **« — ÉTAPE 1 / Rêve. »** + cartes photo | Les lettres montent une à une depuis la ligne de base en pivotant (≈ 55 ms d'écart) ; le point rouge « pop » en dernier. Sous-titre « Choisis ton ailleurs. ». 4 à 5 cartes photo à bord blanc épais surgissent d'un point (échelle 0 → 1,08 → 1, rotation ±30° → ±8°), puis flottent. |
| 4,10 → 4,70 | **Mise au point de sortie + aspiration** | Le titre se floute (0 → 16 px), monte et s'efface. Les cartes convergent vers le bas-centre, rétrécissent et se floutent. Un téléphone monte du bas (flou de bougé, −12° → +5°). |
| 4,7 → 6,2 | **Écran « reels »** | Photo de montgolfières, icônes à droite. **Cœur géant** à 5,2 (pop + petits cœurs qui montent). Bulles de commentaires (« On part quand ? »). |
| 6,33 | **Coupe franche : destination 01** | Photo plein cadre qui zoome lentement. Barres de story en haut, ligne de coordonnées « — • MLE · 4,17° N · 73,51° E — ». « DESTINATION 01 » très espacé. Le nom (« Maldives ») monte lettre à lettre en blanc gras. Pilule blanche « 7 nuits · villa sur pilotis » qui pop. |
| 7,83 → 8,0 | **Zoom-flou** | La photo sortante zoome (×1,25) et se floute ; l'entrante arrive floue, désaturée, à ×1,12, puis se met au point. |
| 8,0 / 9,25 | Destinations 02 et 03 | Même mécanique. La barre de story active se remplit. |
| 10,35 → 10,68 | **Rideau rouge** | Un aplat rouge monte du bas et couvre l'écran. |
| 10,7 → 11,1 | **Rétraction** | L'aplat se rétracte en rectangle arrondi aux dimensions du téléphone ; une **pilule** se détache par le haut et devient le fond du titre. |
| 11,1 → 11,4 | **Révélation** | Le voile rouge s'efface sur l'écran du téléphone. « Réserve. » s'écrit en blanc dans la pilule rouge (inclinée −2°) ; surtitre « — ÉTAPE 2 ». |
| 11,4 → 13,6 | **Site de réservation** | Carrousel photo (fondus à 12,2 / 13,0 / 13,5). Titre « Villa sur pilotis, lagon privé. ». Calendrier « mars 2026 » dont la plage 12 → 19 se colorie jour après jour. Prix « 2 227 € /pers. », bouton rouge « Réserver → ». |
| 13,7 | **Tap** | Onde grise sur le bouton, enfoncement à 0,95. |
| 13,85 | **Confirmation** | Un rond rouge jaillit du bouton, grossit, vole en haut à gauche et devient une pastille ; la coche se dessine. « Réservation confirmée. » ; les lignes de détail montent une à une. |
| 14,27 → 15,4 | **Tampon géant « RÉSERVÉ »** | Il claque (échelle ×3,2 → 1 en 0,12 s, −12°, bordure rouge épaisse, mode multiplier). Secousse d'écran et éclaboussures rouges. Puis il se pose en petit sur la carte et pâlit. **Confettis** (rectangles rouges, noirs, pêche) de 14,3 à 18,7. |
| 15,45 → 16,7 | **Liste « TON VOYAGE / Maldives. »** | Lignes Vol / Villa / Transferts / Assurance, chacune avec icône et sous-ligne grise. Les coches rouges pop une à une (15,6 → 16,45). La barre de progression se remplit ; bouton « 4/4 · tout est prêt » à 16,65. |
| 17,05 → 17,45 | **Sortie** | Le titre se floute vers le haut ; le téléphone tombe vers le bas en flou. |
| 17,35 | **« — ÉTAPE 3 / Pars. »** + carte d'embarquement | Le titre monte lettre à lettre. La carte arrive de la droite en flou de bougé : en-tête rouge « ALIZÉ · CARTE D'EMBARQUEMENT · AL 207 », grand « CDG ✈ MLE », champs DATE / EMBARQ. / SIÈGE, ligne pointillée de découpe. **QR scanné** par un trait rouge, puis pastille cochée et « SCANNÉ ✓ ». |
| 18,6 | **Chute de la carte, nouveau titre** | La carte tombe vers le bas (flou). « Ton prochain » s'écrit lettre à lettre ; une **pilule rouge s'étire** (scaleX) puis « départ » monte dedans ; « t'attend. » suit. |
| 19,0 → 20,0 | **Trajet en pointillés** | Il part de « CDG » (point rouge, bas-gauche) et se trace en courbe jusqu'à « MLE » (haut-droite). Un avion dans une pastille blanche suit la tangente. |
| 20,35 → 20,9 | **Changement de plan** | Le titre se floute ; un téléphone monte du bas. |
| 20,9 → 21,85 | **Profil réseau social** | Avatar logo cerclé de rouge, compteurs, bio, bouton « Suivre » tapé à 21,3 → « Suivi(e) ✓ ». Puis les vignettes « à la une » (Maldives, Islande, Cappadoce, Visa) et une grille de photos ; des cœurs montent. |
| 21,85 → 22,2 | Effacement | Le téléphone se floute et s'efface sur place. |
| 22,2 → 22,95 | **Cercle tracé** | Il se trace dans le sens horaire depuis 12 h, avec un **point de tête** rouge ; le point continue ensuite d'orbiter lentement. |
| 23,0 → 24,1 | **Bloc de marque** | Le logo pop dans le cercle. Nom en capitales espacées sur 2 lignes. Surtitre rouge très espacé « CABINET D'ASSISTANCE VISA ». Devise en **serif italique** « Parcourez le monde avec nous ». **Pilules rouges** des destinations, légèrement inclinées en alternance (pop toutes les 0,1 s). Courriel et téléphone. |
| 24,8 → 25,55 | **Fondu en boucle** | Fondu enchaîné vers l'écran de verrouillage du début : la vidéo boucle sans couture. |

### Direction artistique (relevés au pixel)

| Élément | Règle |
|---|---|
| Fond | Pêche `#F9EBE6`, 3–4 **taches floues saumon** (`#F2B4A0`, `#F7CDBE`, dégradés radiaux, flou 30 px). Elles dérivent lentement (≈ 40 px, période 15 s), surtout dans les coins. |
| Accent | **Rouge `#E7432B`** (variante `#D23A26`), unique. Il porte le point final des titres, les pilules, les boutons, les coches, le tampon, le trajet, le rideau, les barres de progression. Rose pâle `#FBE0D4` pour les plages de calendrier. |
| Encre | Brun-noir chaud `#1E120E` (jamais un noir pur) ; gris `#8E8480` pour les sous-lignes. |
| Titres | Sans-serif géométrique **très grasse** (Montserrat 800), crénage serré (−0,02 em). **Toujours un point final rouge** (« Rêve. », « Pars. », « t'attend. »). Taille ≈ 17 % de la largeur. |
| Surtitres | « — ÉTAPE 1 » : capitales rouges, gras, **espacement ≈ 0,3 em**, tiret cadratin devant. |
| Devise | Serif **italique** (Caladea Italic), seule entorse au sans-serif, dans le bloc de marque. |
| Plein cadre | Photos très saturées (lagon turquoise, ciel orangé, vert vif). Titre blanc avec ombre douce, voile sombre en bas. Pilule blanche à texte encre. |
| Téléphone | iPhone noir, coins très ronds, îlot, ombre portée chaude et diffuse. Écrans d'interface blancs, cartes à ombre légère, boutons rouges très arrondis. |
| Mouvement | Entrées en **ressort court** (dépassement ≈ 1,08). Lettres qui **montent en pivotant** depuis la ligne de base. Sorties en **flou de mise au point** (flou + montée + fondu, 0,45 s). Flou de bougé sur les objets qui traversent le cadre. Rien ne reste immobile : flottement des cartes, zoom lent des photos, dérive du fond, orbite du point. |
| Transitions | Sept types seulement, voir le catalogue ci-dessous ; jamais de fondu au noir. |

### Catalogue des motions (composant du kit, réglage)

| Motion | Composant `kit.tsx` | Réglages relevés |
|---|---|---|
| Écran de verrouillage + notifications givrées | `LockScreen` | Verre dépoli (`backdropFilter: blur(22px)`), entrée −40 px + flou 14 → 0 en 0,35 s, une notification par temps. |
| Recul plein cadre → maquette | `ZoomToPhone` | 0,5 s, `easeOut`, rotation −3° → +4°/+6°. |
| Titre lettre à lettre + point rouge | `LetterRise` | Chaque lettre : y + 0,55 em → 0, rotation 22° → 0, échelle 0,55 → 1 (ressort), écart 55 ms. Le point pop juste après la dernière lettre. |
| Surtitre d'étape | `Overline` | Fondu et montée de 14 px en 0,35 s. |
| Sortie mise au point | `BlurExit` | 0,45 s, flou 0 → 16 px, y 0 → −30, échelle 1 → 0,95, `easeIn`. |
| Mot dans une pilule rouge | `RedPillWord` | La pilule s'étire de gauche à droite (scaleX en 0,25 s), inclinée −2°, puis les lettres blanches montent à +0,12 s. |
| Cartes photo éparpillées / aspirées | `PhotoScatter` | Pop décalé de 80 ms, bord blanc 9 px, rayon 26, flottement ±8 px / ±1,5°. Convergence en 0,45 s avec réduction ×0,5, flou et fondu. |
| Téléphone qui entre / sort | `PhonePose` + `enterPose` / `exitPose` | Entrée par le bas en 0,5 s (rotation −12° → +5°, flou 14 → 0). Sortie vers le haut (+18°, 0,4 s) ou vers le bas (chute). |
| Reels + cœur | `ReelsScreen` | Cœur : pop raide (ressort 220), disparition à +0,9 s ; 7 petits cœurs ondulent en montant ; bulles qui pop. |
| Destination plein cadre | `DestinationSlide` (+ `StoryBars`, `CoordLine`) | Entrée : flou 14 → 0, désaturation 0,4 → 1, ×1,12 → 1 en 0,28 s. Sortie : ×1,25 + flou 18 en 0,22 s. Nom à +0,3 s, pilule à +0,75 s. |
| Rideau rouge → téléphone + pilule | `RedCurtain` | Montée 0,25 s ; rétraction 0,3 → 0,75 s (rayon 0 → 70) ; pilule détachée 0,55 → 0,85 s ; voile effacé 0,75 → 1,05 s. |
| Site de réservation | `BookingScreen` + `TapRipple` | Plage du calendrier coloriée à raison de 70 ms par jour, bords pleins rouges. Tap : onde de 140 px, bouton à 0,95. |
| Confirmation | `ConfirmScreen` | Rond : naissance 0,2 s → vol 0,3 s → coche tracée 0,25 s. Lignes décalées de 70 ms. |
| Tampon géant | `StampSlam` + `shake` | Claque en 0,12 s (`easeIn`), secousse de 12 px pendant 0,18 s, 26 éclaboussures. Pose à +0,35 → +0,9 s (×0,55), pâlit à +1,0 s. |
| Confettis | `Confetti` | 60–70 rectangles (rouge, encre, pêche) qui tombent en tournant, en continu. |
| Liste cochée | `Checklist` | Coche en ressort raide (240), barre proportionnelle, bouton final qui pop. |
| Billet / carte d'embarquement | `BoardingPass` | Entrée de la droite (0,3 s, flou), scan du QR 0,5 s, pastille cochée en pop, chute finale vers le bas. |
| Trajet en pointillés | `FlightPath` | 46 points le long d'une courbe de Bézier, tracé en 1,0 s ; avion orienté selon la tangente. |
| Profil social | `ProfileScreen` | Tap « Suivre » → « Suivi(e) ✓ » à +0,15 s, cœurs qui montent. |
| Cercle tracé + bloc de marque | `LogoEnd` | Tracé 0,75 s depuis 12 h, point de tête puis orbite (4 s par tour), logo en pop à +0,8 s. Textes en cascade de 0,1 à 0,25 s. |
| Boucle | `LoopFade` | Fondu de 0,75 s vers la première image exacte. |
| Fond | `PeachBg` | Toujours présent derrière les plans d'interface. |

Règles d'or :
- un verbe d'étape par acte (3 actes) ;
- chaque acte montre **la preuve concrète** sur un écran (découvrir → réserver → partir) ;
- la marque n'apparaît qu'en filigrane jusqu'au bloc final ;
- la fin rejoint le début.

## 2. Adaptation UNIVERSNORMES

- **Les trois verbes.** Choisir trois impératifs courts avec un point rouge :
  - « Repère. / Planifie. / Certifie. » pour un audit ;
  - « Découvre. / Inscris-toi. / Applique. » pour une formation ;
  - « Diagnostique. / Corrige. / Progresse. » pour un accompagnement.
- **Les écrans.** Chaque objet de la référence a son équivalent métier :
  - destinations → sites ou thèmes (Usine, Raffinerie, Mine) ;
  - réservation → planification d'un audit ou d'une session ;
  - liste « ton voyage » → liste « ton audit » ;
  - carte d'embarquement → attestation, convocation ou billet de formation ;
  - « CDG ✈ MLE » → « DIAG ✈ CERT ».
- **Logo et photos.** Logo officiel `promo/logo.png` dans les notifications, le profil et le cercle final. Vraies photos de terrain de `video/public/` (pas de photo de voyage dans le dépôt).
- **Couleurs.** On peut garder le rouge de la référence pour l'énergie publicitaire, ou passer à la charte : accent vert `#22B573` ou marine `#082B66` à la place de `C.red`, fond `#F3F5F7` à la place de `C.bg`. Tout se change dans l'objet `C` du kit.
- **Règles de la maison qui priment sur la référence :**
  - ne jamais inventer de prix, de nombre d'abonnés, de taux ou de témoignage. Remplacer par des libellés neutres (« 3 jours · sur site », « ISO 9001 / 14001 / 45001 ») ou par les données fournies ;
  - masquer les numéros de téléphone ;
  - ne pas imiter le logo ni l'interface exacte d'Instagram : le kit dessine un profil générique ;
  - pas de « Claude » ni d'indice d'IA à l'écran.
- **Musique et confettis.** Ils font partie de la référence. Pour les capsules UNIVERSNORMES « sans musique, sans particules », retirer `Confetti` et la piste musicale et garder les bruitages (pop, whoosh, clic, tampon, ding) : la mécanique reste intacte.

## 3. Production dans ce dépôt

1. **Copier** `references/kit.tsx` et `references/Demo.tsx` dans `video/src/<sujet>/`. Déclarer la composition dans `video/src/Root.tsx` (1080 × 1920, 30 i/s, `DEMO_FRAMES`). La démo `PromoParcoursIphoneDemo` y est déjà déclarée et sert de point de départ.
2. **Grille de temps.** Garder le minutage de la démo (calé sur la référence décalée de −0,33 s). Une piste musicale à 120 BPM s'y cale directement. Avec un autre tempo, recalculer chaque instant avec `beat(n, offset)` : toutes les coupes doivent tomber sur un temps ou une croche.
3. **Remplacer les contenus**, tous en props :
   - textes ;
   - photos `staticFile` relatives à `video/public/` ;
   - notifications, jours de calendrier, lignes de la liste, champs du billet, libellés du trajet, profil, pilules finales.
4. **Son.**
   - Musique (si autorisée) normalisée à −14 LUFS.
   - Bruitages de `public/sfx/` (`pop`, `whoosh`, `swish`, `click`, `thud`, `ding`, `rise`), déjà placés dans la démo sur chaque mouvement.
5. **Contrôle visuel** avant rendu, par lots de 2 à 3 images fixes. Le bundler consomme beaucoup de mémoire : lancer avec `NODE_OPTIONS=--max-old-space-size=7000`. Vérifier :
   - qu'aucun titre n'est caché par la pilule ou le rideau (le titre doit être au-dessus, `zIndex` ≥ 25) ;
   - que la pilule de mot garde une forme de pilule ;
   - que le billet ne déborde pas ;
   - que la dernière image égale la première (boucle).
6. **Rendu** :
   ```
   NODE_OPTIONS=--max-old-space-size=7000 npx remotion render <Id> out/<slug>.mp4 --concurrency=2 --crf=20 --browser-executable=/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell
   ```
   Puis la déclinaison 16:9 avec `scripts/youtube-paysage.sh` si besoin.

## 4. Grille de conformité (à cocher avant livraison)

- [ ] Accroche plein cadre « écran de verrouillage » et 3 notifications, une par temps.
- [ ] Recul en maquette d'iPhone, puis sortie basculée avec flou de bougé.
- [ ] Trois actes « — ÉTAPE n / Verbe. », titres lettre à lettre et point rouge.
- [ ] Acte 1 : cartes photo éparpillées, aspirées dans un téléphone « reels » (cœur géant), puis 3 diapositives plein cadre (barres de story, coordonnées, nom lettre à lettre, pilule) reliées par des zoom-flous.
- [ ] Acte 2 : rideau rouge → téléphone + pilule de titre ; calendrier à plage ; tap ; confirmation par rond-pastille ; tampon géant avec secousse ; liste cochée et bouton « n/n ».
- [ ] Acte 3 : billet au QR scanné ; « Ton prochain [mot en pilule] t'attend. » et trajet en pointillés ; profil avec « Suivre » tapé.
- [ ] Fin : cercle tracé avec point de tête qui orbite, logo, nom, surtitre, devise en serif italique, pilules, contact, puis fondu en boucle.
- [ ] Fond pêche à taches qui dérivent ; un seul accent ; sorties en flou de mise au point ; aucun plan immobile ni de plus de 3 s.
- [ ] Coupes sur la grille de 0,25 s ; bruitage sur chaque mouvement ; −14 LUFS.
- [ ] Aucune donnée inventée ; téléphone masqué ; aucune interface ni logo de plateforme imité.

## 5. Version longue (2 à 3 min) : prolonger le format

`references/Long.tsx` est une démo de 119 s, déclarée `PromoParcoursIphoneLong` dans `video/src/Root.tsx`. Elle utilise `references/kit2.tsx`, qui ajoute 17 effets de la même famille.

### Méthode pour prolonger sans casser le style

1. **Garder la grammaire.**
   - Fond pêche, un seul accent, verbe + point rouge pour chaque acte.
   - Téléphone au centre, ressorts courts, sorties en flou, coupes sur la grille de 0,25 s.
   - Un plan dure 3 à 6 s, jamais plus.
2. **Passer de 3 à 4 ou 5 actes**, chacun d'environ 25 s. Exemple : Repère → Planifie → **Audite** → Certifie.
3. **Construire chaque acte** ainsi :
   - un titre ;
   - 4 à 5 plans de preuve, chacun montrant **un geste réel du parcours sur un écran** (choisir, échanger, recevoir, vérifier, valider) ;
   - une sortie en flou.
4. **Alterner les familles de plans** pour éviter la monotonie : écran de téléphone → plein cadre photo → objet graphique seul (carte, horloge, anneau, médaille) → téléphone.
5. **Ajouter une accroche** de 8 s (îlot dynamique, phrase-promesse avec chiffre à rouleau) et une **fin** de 14 s (profil, mur de téléphones qui récapitule toute la vidéo, cercle du logo, boucle).

### Minutage de la démo longue (secondes)

| Temps | Acte | Plans |
|---|---|---|
| 0–8 | Accroche | Écran de verrouillage + **îlot dynamique** « Dans 2 h » ; recul en maquette ; « Ton audit en **4** étapes. » avec **chiffre à rouleau** ; pilule « 1 seul partenaire ». |
| 8–34 | 1. Repère | Cartes photo aspirées → reels et cœur ; **pile de cartes à swiper** (« PRIORITAIRE ✓ » / « PLUS TARD ») ; 3 sites plein cadre ; **carte et tournée** (épingles qui tombent, pointillés) ; **comparateur avant / après** (gris « sans » → couleur « avec »). |
| 34–62 | 2. Planifie | Rideau rouge, réservation, tampon et liste (version 25 s) ; **fil de discussion** (bulles, « en train d'écrire », PDF qui se télécharge) ; **agenda** (l'événement tombe dans son créneau, la cloche sonne) ; **documents qui volent dans un dossier** ; **horloge à volets** J-3 → J-0 → « C'est le jour. ». |
| 62–90 | 3. Audite | **Balayage laser** sur une photo (points ✓ / !) ; **grille de cartes qui se retournent** (exigences : conforme / écart) ; **tableau d'actions** (À faire → En cours → Fait, main qui tire) ; **anneau de progression** → « Audit bouclé. » ; **chaîne de pilules** Écarts → Actions → Preuves. |
| 90–105 | 4. Certifie | Billet au QR scanné ; **diplôme qui se déroule**, signature tracée, **sceau de cire** qui s'écrase avec secousse ; **médaille** qui pivote et brille ; « Ton prochain audit t'attend. » + trajet. |
| 105–119,4 | Fin | Profil « Suivre » ; **mur de téléphones** (recul sur 9 écrans de la vidéo, puis plongée) ; cercle du logo ; fondu en boucle. |

### Catalogue `kit2.tsx`

| Effet | Composant | Ce qu'il raconte |
|---|---|---|
| Îlot dynamique | `DynamicIsland` | Une notification vivante, une urgence douce (« Dans 2 h »). |
| Chiffre à rouleau | `SlotDigit` | Un nombre-promesse (« 4 étapes »), à n'utiliser que pour une donnée réelle ou structurelle. |
| Pile à swiper | `SwipeDeck` | Choisir, prioriser, trier. |
| Carte et tournée | `MapRoute` | Plusieurs lieux, un itinéraire. |
| Comparateur avant / après | `SplitCompare` | La valeur ajoutée en un geste. |
| Fil de discussion | `ChatThread` | L'échange avec le client, un document envoyé. |
| Agenda | `CalendarDrop` | Une date bloquée, un rendez-vous. |
| Documents → dossier | `DocsToFolder` | Collecter des pièces. |
| Horloge à volets | `FlipCountdown` | L'attente, le jour J. |
| Balayage laser | `ScanSweep` | Inspecter, contrôler sur le terrain. |
| Cartes qui se retournent | `CardFlipGrid` | Le verdict exigence par exigence. |
| Tableau d'actions | `KanbanMove` | Le passage du constat à l'action. |
| Anneau de progression | `ProgressRing` | L'achèvement. |
| Chaîne de pilules | `TrioFlow` | Une logique en 3 maillons. |
| Diplôme et sceau | `CertificateSeal` | La reconnaissance officielle. |
| Médaille | `MedalFlip` | La réussite. |
| Mur de téléphones | `PhoneWall` | Le récapitulatif de tout le parcours avant la marque. |

Règle de fond : les verdicts (conforme / écart), les dates et les libellés de la démo sont des **exemples illustratifs** à remplacer. Ne jamais afficher de résultat chiffré, de score ou de taux qui ne vienne pas de l'utilisateur.

### Production de la version longue

1. Copier `kit.tsx`, `kit2.tsx` et `Long.tsx` dans `video/src/<sujet>/`.
2. Contrôler par lots de 2 ou 3 images fixes avec `NODE_OPTIONS=--max-old-space-size=7000`. Points de contrôle :
   - une ligne de titre ne doit jamais passer sur deux lignes : réduire la taille plutôt (`whiteSpace: 'nowrap'`) ;
   - un chiffre à rouleau doit s'arrêter net.
3. Rendre avec `--concurrency=2`.
4. Faire la version YouTube 16:9 :
   - la vidéo verticale au centre (hauteur 1024) ;
   - le papier `public/formats/papier-16x9.png` et la bordure barrière `public/formats/bordure-16x9.png` ;
   - le titre à gauche, la marque à droite.

   La chaîne ffmpeg type est dans le dépôt : `video/scripts/promo-parcours-youtube.sh`.

## 6. Kit 3 : catalogue des 100 motions iPhone, dans une capsule métro

`references/kit3.tsx` (copie dans `video/src/promoParcoursIphone/kit3.tsx`) ajoute une famille d'effets par catégorie du catalogue des 100 motions :

| Catégorie | Composants |
|---|---|
| Entrées et sorties | `dropPose` (n° 1, chute avec deux rebonds), `FaceIdUnlock` (n° 7), `HomeScreen` |
| Gestes | `GhostTap` (n° 13-14), `ToggleList` (n° 21), `RiskSlider` (n° 23), `KeyboardType` (n° 24) |
| Notifications | `Toast` succès / alerte critique (n° 31-32), `CountBadge` (n° 28) |
| Parcours | `PhoneFan` + `LetterScreen` (n° 48, écrans en éventail) |
| Transitions | `BrandWipe` (n° 61), `CircleReveal` (n° 60) |
| Caméra et profondeur | `PopOut` (n° 75), `Glint` (n° 76) |
| Données | `ActivityRings` (n° 82), `ScoreGauge` (n° 84, `hideValue` quand aucun chiffre n'est sourcé) |
| Appel à l'action | `PressButton` (n° 91-92), `MarkerSlogan` (n° 99, police Patrick Hand) |

Exemple complet sur le modèle à bordure barrière jaune et noire : `video/src/qhseIphoneMetro/QhseIphoneMetro.tsx` (« C'est quoi le QHSE ? »). Importer avec `import * as IP3 from '../promoParcoursIphone/kit3';` ; poser les écrans dans un téléphone de la zone de contenu (y 450 à 1340) et ne jamais afficher un chiffre que la voix ne donne pas.
