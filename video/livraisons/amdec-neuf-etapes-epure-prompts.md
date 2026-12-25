# AMDEC en neuf étapes — modèle épuré — prompts des illustrations

Voix : 3 min 39. La vidéo suit le modèle épuré : fond blanc, police Cambria, bordure barrière, logo et PDCA, roues de Deming, iris de Deming à chaque partie. Elle reprend tous les éléments des anciennes vidéos (ligne de métro, bandeaux ISO, sous-titres à mot-clé, mots-chocs, sur le terrain, fiche réflexe, mini-quiz).

Elle suit aussi les six séquences pédagogiques :

| Séquence | Dans cette capsule |
|---|---|
| Accroche | une pompe industrielle en marche qui tombe en panne (vibrations, étincelles, fuite), puis les quatre conséquences d'une défaillance |
| Explication | le sigle AMDEC qui se déplie lettre par lettre, le mode de défaillance défini puis illustré (fuite, perte de débit, surchauffe, moteur) |
| Schéma | la pompe en vue éclatée (moteur, roulement, garniture, circuits), puis la chaîne cause → mode de défaillance → effets |
| Exigences | les moyens de maîtrise (prévention, détection, protection) et les trois critères de criticité, avec les précautions sur l'indice de priorité |
| Terrain | la pompe dans l'usine, puis le cas pratique des fuites répétées à la garniture mécanique |
| Audit | la grille des huit preuves à rechercher, cochée ligne par ligne |
| Méthode | les neuf étapes, démontrées une par une |

Les trois critères de criticité ont chacun leur couleur, reprise dans leur insigne et leurs cartes :

| Critère | Couleur | Symbole |
|---|---|---|
| Gravité | rouge carmin | triangle d'avertissement |
| Occurrence | orange vif | horloge et flèche circulaire |
| Détectabilité | bleu roi | loupe sur une onde de signal |

Envoyez chaque image avec le nom de fichier indiqué. Je la mets à la place prévue. Tant qu'une image manque, la vidéo utilise une image déjà en stock.

**Déjà en stock, inutile de les refaire :**
- Personnages : responsable QHSE, auditrice, opérateur de maintenance.
- Objets : fuite d'huile, bac de rétention, panneau « sol glissant », pièces défectueuses, chaîne de production, clé, loupe, calendrier, cible, organigramme, courbe en hausse, tableau de bord.
- Photo : maintenance d'une pompe (provisoire).

Les ★ sont les images les plus importantes, à faire en premier. Il y en a 13 sur 16. Les autres embellissent la vidéo.

---

## Les 3 styles communs (à coller au début du prompt)

**S2 — Insigne**
> Insigne rond émaillé en relief, style pin's métallique 3D haut de gamme, seul au centre sur un fond blanc pur uniforme, vue de face légèrement inclinée, reflets métalliques nets, petite ombre douce, format carré 1:1 (1024 × 1024), aucun texte, aucune lettre, aucun chiffre, aucun logo.

**S3 — Objet détouré**
> Objet réaliste en rendu 3D de qualité photo produit, seul au centre, isolé sur un fond blanc pur uniforme, vue de trois quarts légèrement plongeante, éclairage studio doux, petite ombre douce sous l'objet, couleurs franches et propres, format carré 1:1 (1024 × 1024), aucun texte, aucun logo, aucun filigrane.

**S4 — Photo de scène**
> Photo réaliste de reportage professionnel en Afrique de l'Ouest, lumière naturelle, couleurs vives et propres, personnes africaines en tenue de travail, profondeur de champ légère, format horizontal 3:2 (1536 × 1024), aucun texte lisible, aucun logo, aucun filigrane.

---

## 1. Les 3 insignes (S2)

Ils servent de logo aux trois critères de criticité (1:50) et reviennent dans la grille d'audit et la fiche réflexe.

| Fichier | Prompt (après S2) |
|---|---|
| ★ `insigne-gravite.png` | émail rouge carmin bordé d'argent, au centre un triangle d'avertissement argenté en relief avec un point d'exclamation |
| ★ `insigne-occurrence.png` | émail orange vif bordé d'argent, au centre une petite horloge argentée en relief entourée d'une flèche circulaire argentée |
| ★ `insigne-detectabilite.png` | émail bleu roi bordé d'argent, au centre une loupe argentée en relief posée sur une onde de signal argentée |

## 2. La pompe et ses composants (S3)

Ils composent la pompe de l'accroche (0:00) et sa vue éclatée (0:50) : chaque composant sort de la pompe et se range autour d'elle.

| Fichier | Prompt (après S3) |
|---|---|
| ★ `pompe-industrielle.png` | pompe centrifuge industrielle horizontale bleue accouplée à un moteur électrique gris sur un châssis en acier, tuyau d'aspiration à l'avant et tuyau de refoulement vers le haut avec brides boulonnées |
| ★ `moteur-electrique.png` | moteur électrique industriel gris à ailettes de refroidissement, arbre de sortie visible, boîte à bornes sur le dessus |
| ★ `roulement.png` | roulement à billes en acier brillant, une partie de la cage ouverte pour laisser voir les billes |
| ★ `garniture-mecanique.png` | garniture mécanique de pompe : deux bagues de friction polies (une en carbure, une en carbone), ressort et douille en inox, présentée légèrement éclatée |
| ★ `tuyauterie-vanne.png` | tronçon de tuyauterie industrielle en acier avec une bride boulonnée et une vanne papillon à poignée rouge |

## 3. Explication, effets et maîtrise (0:57 – 1:44)

| Fichier | Où dans la vidéo | Prompt (après S3) |
|---|---|---|
| `manometre.png` | « une perte de débit » (1:06) | manomètre industriel à cadran blanc et boîtier inox, aiguille noire, raccord fileté en laiton, sans aucun chiffre lisible |
| ★ `pistolet-graisse.png` | « une mauvaise lubrification » (1:28), « maintenance préventive » (2:13) | pompe à graisse manuelle rouge avec flexible et embout de graissage, une petite goutte de graisse au bout |
| ★ `capteur-vibration.png` | « détection » (1:41), « amélioration de la surveillance » (2:14) | capteur de vibration industriel cylindrique en inox vissé sur un petit bloc métallique, câble bleu, petit voyant vert |

## 4. Photos de scène (S4)

| Fichier | Où dans la vidéo | Prompt (après S4) |
|---|---|---|
| ★ `photo-pompe-usine.jpg` | « l'exemple d'une pompe industrielle utilisée pour transférer un liquide » (0:40) | dans une usine, une pompe centrifuge bleue raccordée à des tuyauteries en inox qui transfèrent un liquide entre deux cuves, un technicien en bleu de travail et casque blanc qui vérifie un manomètre à côté |
| `photo-equipe-amdec.jpg` | « son objectif » (0:26) | équipe pluridisciplinaire de quatre personnes (maintenance, production, qualité, HSE) autour d'une table, un grand écran affiche un tableau en colonnes flou sans texte lisible, une pièce de pompe démontée posée sur la table |
| `photo-maintenance-pompe.jpg` | « définir les actions » (2:09) | technicien de maintenance en bleu de travail et gants qui graisse le palier d'une pompe industrielle avec une pompe à graisse, un capteur de vibration fixé sur le palier |
| ★ `photo-fuite-garniture.jpg` | le cas pratique « une pompe présente régulièrement des fuites au niveau de sa garniture mécanique » (3:08) ; repères sur la photo | gros plan sur une pompe industrielle bleue dont la garniture mécanique, entre le corps de pompe et le palier, laisse s'échapper un filet de liquide qui goutte dans une flaque au sol, un technicien accroupi observe avec une lampe torche |

## 5. Audit (S3)

| Fichier | Où dans la vidéo | Prompt (après S3) |
|---|---|---|
| ★ `tableau-amdec.png` | « le tableau AMDEC » (2:42), la grille d'audit | porte-bloc avec un tableau imprimé en nombreuses colonnes, quelques cases colorées en rouge, orange et vert, sans aucun texte lisible, un stylo posé dessus |

La conclusion réutilise les images ci-dessus et celles du stock.

---

Total : 16 images (3 insignes, 9 objets, 4 photos). Avec les ★ seulement (13), la vidéo est déjà complète ; les autres remplacent des pictogrammes par du réel.
