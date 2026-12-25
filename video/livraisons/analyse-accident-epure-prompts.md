# Analyse d'un accident du travail — modèle épuré — prompts des illustrations

Voix : 4 min 02. La vidéo suit le modèle épuré : fond blanc, police Cambria, bordure barrière, logo et PDCA, roues de Deming, iris de Deming à chaque partie. Elle reprend tous les éléments des anciennes vidéos (ligne de métro, bandeaux ISO, sous-titres à mot-clé, mots-chocs, sur le terrain, fiche réflexe, mini-quiz).

Elle suit aussi les six séquences pédagogiques :

| Séquence | Dans cette capsule |
|---|---|
| Accroche | un opérateur qui marche dans l'atelier glisse sur une flaque d'huile et chute ; « qui a commis l'erreur ? » est barré par « comment ? » |
| Explication | la chronologie avant / pendant / après, puis la distinction fait, cause et conséquence |
| Schéma | les 5 Pourquoi qui descendent, le diagramme d'Ishikawa qui se construit, l'arbre des causes |
| Exigences | sécuriser la situation (victime, secours, balisage de la zone), recueillir les faits rapidement et sans orienter les témoins, la hiérarchie des mesures de prévention |
| Terrain | reconstitution de la glissade dans l'atelier de maintenance avec ses repères, puis le cas pratique du sol toujours humide |
| Audit | la grille des huit preuves à rechercher, cochée ligne par ligne |
| Méthode | les sept étapes, démontrées une par une, jusqu'au tableau de suivi des actions |

Les trois notions à ne pas confondre ont chacune leur couleur, reprise dans leur insigne et leurs cartes :

| Notion | Couleur | Symbole |
|---|---|---|
| Le fait | bleu roi | œil au-dessus d'une feuille |
| La cause | orange vif | arbre et ses racines |
| La conséquence | rouge carmin | pansement en croix |

Envoyez chaque image avec le nom de fichier indiqué. Je la mets à la place prévue. Tant qu'une image manque, la vidéo utilise une image déjà en stock.

**Déjà en stock, inutile de les refaire :**
- Personnages : opérateur de maintenance (bleu de travail, caisse à outils), auditrice, responsable QHSE.
- Objets : cône de chantier, fuite d'huile, bac de rétention, kit antipollution, caniveau, mégaphone, organigramme, calendrier, dominos, caisse à outils, procédures, classeurs, loupe, clé, rapports, tampon de non-conformité.

Les ★ sont les images les plus importantes, à faire en premier. Il y en a 12 sur 15. Les autres embellissent la vidéo.

---

## Les 4 styles communs (à coller au début du prompt)

**S1 — Personnage détouré**
> Photo réaliste en pied d'une personne africaine, isolée sur un fond blanc pur uniforme, éclairage studio doux, petite ombre douce au sol, tenue propre et conforme, format vertical 2:3 (1024 × 1536), aucun texte, aucun logo, aucun filigrane.

**S2 — Insigne**
> Insigne rond émaillé en relief, style pin's métallique 3D haut de gamme, seul au centre sur un fond blanc pur uniforme, vue de face légèrement inclinée, reflets métalliques nets, petite ombre douce, format carré 1:1 (1024 × 1024), aucun texte, aucune lettre, aucun chiffre, aucun logo.

**S3 — Objet détouré**
> Objet réaliste en rendu 3D de qualité photo produit, seul au centre, isolé sur un fond blanc pur uniforme, vue de trois quarts légèrement plongeante, éclairage studio doux, petite ombre douce sous l'objet, couleurs franches et propres, format carré 1:1 (1024 × 1024), aucun texte, aucun logo, aucun filigrane.

**S4 — Photo de scène**
> Photo réaliste de reportage professionnel en Afrique de l'Ouest, lumière naturelle, couleurs vives et propres, personnes africaines en tenue de travail, profondeur de champ légère, format horizontal 3:2 (1536 × 1024), aucun texte lisible, aucun logo, aucun filigrane.

---

## 1. Personnage (S1)

| Fichier | Où dans la vidéo | Prompt (après S1) |
|---|---|---|
| ★ `operateur-marche.png` | l'accroche : il marche puis glisse sur la flaque d'huile (0:00) | homme d'environ 35 ans en bleu de travail bleu marine et chaussures de sécurité, sans casque, vu de profil gauche, en train de marcher d'un pas normal, les bras légèrement balancés, regard droit devant |

## 2. Les 3 insignes (S2)

Ils servent de logo aux trois notions à ne pas confondre (1:23) et reviennent dans la fiche réflexe.

| Fichier | Prompt (après S2) |
|---|---|
| ★ `insigne-fait.png` | émail bleu roi bordé d'argent, au centre un œil argenté en relief au-dessus d'une petite feuille argentée |
| ★ `insigne-cause.png` | émail orange vif bordé d'argent, au centre un petit arbre argenté en relief dont on voit les racines sous une ligne de sol |
| ★ `insigne-consequence.png` | émail rouge carmin bordé d'argent, au centre deux pansements argentés en relief croisés en X |

## 3. Accroche et partie 01 — Sécuriser et recueillir (0:00 – 0:59)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `trousse-secours.png` (S3) | « porter assistance à la victime » (0:30) | trousse de premiers secours rouge ouverte avec une croix blanche sur le rabat, bandes, compresses et pansements rangés à l'intérieur |
| `appel-secours.png` (S3) | « déclencher les secours » (0:32) | smartphone noir dont l'écran affiche un grand bouton d'appel rouge avec un combiné blanc, sans aucun texte ni chiffre |
| ★ `cones-balisage.png` (S3) | « sécuriser la zone afin d'éviter un sur-accident » (0:34), « présence d'un balisage » (1:17) | deux cônes de signalisation orange et blanc reliés par une chaîne de balisage rouge et blanche, posés au sol |
| ★ `photo-enquete-accident.jpg` (S4) | « l'équipe d'investigation » (0:43) | dans un atelier de maintenance, une responsable HSE en gilet haute visibilité prend une photo de la zone d'un accident avec un appareil photo, pendant qu'un collègue en casque blanc interroge un opérateur témoin qui montre l'endroit du doigt ; au sol une flaque d'huile entourée de cônes |
| ★ `appareil-photo.png` (S3) | « les photographies » (0:48) | appareil photo compact noir robuste de chantier, objectif sorti, dragonne, vue de trois quarts |

## 4. Partie 02 — Chronologie, faits, causes et conséquences (0:59 – 1:38)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `photo-glissade-huile.jpg` (S4) | l'exemple « un opérateur glisse sur une flaque d'huile et se blesse au bras » (1:08) ; repères sur la photo | atelier de maintenance industriel : un opérateur en bleu de travail assis au sol à côté d'une large flaque d'huile brillante, il se tient le bras avec une grimace de douleur, un collègue accourt pour l'aider ; en arrière-plan une machine dont une goutte d'huile s'écoule, pas de balisage autour de la flaque |
| ★ `panneau-sol-glissant.png` (S3) | « présence d'un balisage » (1:17), le cas pratique (3:22) | panneau chevalet jaune « sol glissant » avec le pictogramme noir d'une personne qui glisse, sans aucun texte |

## 5. Parties 03 à 06 — Causes, mesures, audit, cas pratique (1:38 – 4:02)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `rapport-accident.png` (S3) | « le rapport d'accident » (2:47), la grille d'audit | porte-bloc avec un formulaire de rapport d'accident sans texte lisible, une petite photo agrafée en haut à droite, un stylo posé dessus |
| `photo-reunion-analyse.jpg` (S4) | « rechercher les causes profondes » (1:39) | petite équipe de quatre personnes en tenue de travail et gilets autour d'un tableau blanc sur lequel est dessiné un diagramme en arête de poisson avec des post-it de couleur, sans texte lisible ; l'une montre une branche du diagramme |
| `photo-reparation-fuite.jpg` (S4) | « la réparation de la fuite, l'amélioration du dispositif de rétention » (2:19) | technicien de maintenance en bleu de travail et gants qui resserre un raccord hydraulique sur une machine, un bac de rétention jaune placé sous la machine, sol propre et sec |
| ★ `photo-sol-humide.jpg` (S4) | le cas pratique « une zone où le sol est régulièrement humide » (3:22) ; repères sur la photo | zone de lavage dans une usine : sol carrelé couvert de flaques d'eau, un tuyau qui goutte, une grille d'évacuation au sol bouchée, un ouvrier en bottes qui marche prudemment, un panneau jaune « sol glissant » posé sur le côté |

La conclusion réutilise les images ci-dessus et celles du stock.

---

Total : 15 images (1 personnage, 3 insignes, 6 objets, 5 photos). Avec les ★ seulement (12), la vidéo est déjà complète ; les autres remplacent des pictogrammes par du réel.
