# Danger, risque et dommage — modèle épuré — prompts des illustrations

Voix : 3 min 41. La vidéo suit le modèle épuré : fond blanc, police Cambria, bordure barrière, logo et PDCA, roues de Deming, iris de Deming à chaque partie. Elle reprend tous les éléments des anciennes vidéos (ligne de métro, bandeaux de références, sous-titres à mot-clé, mots-chocs, sur le terrain, fiche réflexe, mini-quiz).

Elle suit aussi les six séquences pédagogiques :

| Séquence | Dans cette capsule |
|---|---|
| Accroche | une scie circulaire qui tourne à pleine vitesse, puis les trois mots qui claquent ; la chaîne qui s'effondre : mauvaise compréhension → mauvaise évaluation → mesures inadaptées |
| Explication | le danger, le risque et le dommage définis un par un, chacun avec ses exemples |
| Schéma | la formule probabilité × gravité, les trois facteurs qui font varier le risque, puis la chaîne danger → risque → dommage |
| Exigences | la hiérarchie des mesures de prévention, de la suppression du danger aux EPI en complément |
| Terrain | l'opérateur près de la machine à lame en rotation, décomposé en danger, risque et dommage ; la situation dangereuse qui dure des mois |
| Audit | les trois vérifications de l'auditeur, cochées une par une, puis l'erreur « pas d'accident = pas de risque » |
| Méthode | les quatre étapes du professionnel QHSE : identifier, analyser l'exposition, évaluer, définir les mesures |

Les trois notions ont chacune leur couleur, reprise dans leur insigne et leurs cartes :

| Notion | Couleur | Symbole |
|---|---|---|
| Danger | rouge carmin | triangle d'avertissement |
| Risque | orange vif | jauge à aiguille |
| Dommage | violet | pansement en croix |

Envoyez chaque image avec le nom de fichier indiqué. Je la mets à la place prévue. Tant qu'une image manque, la vidéo utilise une image déjà en stock.

**Déjà en stock, inutile de les refaire :**
- Personnages : opérateur de maintenance, responsable QHSE, auditrice.
- Objets : machine industrielle, armoire électrique, panneau « sol glissant », harnais, trousse de secours, pièces défectueuses, fuite d'huile, cadenas de consignation, équipements de protection (casque, gants, lunettes, masque), tableau d'évaluation coloré, calendrier, loupe, bouclier.
- Photos : audit sur le terrain, consignation, sol humide (provisoires pour certaines scènes).

Les ★ sont les images les plus importantes, à faire en premier. Il y en a 9 sur 14. Les autres embellissent la vidéo.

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

Ils servent de logo aux trois notions dès la première seconde, puis reviennent dans chaque partie, la fiche réflexe et la couverture.

| Fichier | Prompt (après S2) |
|---|---|
| ★ `insigne-danger.png` | émail rouge carmin bordé d'argent, au centre un triangle d'avertissement argenté en relief avec un point d'exclamation |
| ★ `insigne-risque.png` | émail orange vif bordé d'argent, au centre une jauge argentée en demi-cercle en relief avec une aiguille pointée vers la droite |
| ★ `insigne-dommage.png` | émail violet profond bordé d'argent, au centre un pansement argenté en relief posé en croix |

## 2. Les objets (S3)

| Fichier | Où dans la vidéo | Prompt (après S3) |
|---|---|---|
| ★ `scie-circulaire.png` | l'accroche (0:00), puis « une machine équipée d'une lame en rotation » (1:37) | scie circulaire d'atelier sur table en acier gris et jaune, grande lame dentée en acier brillant qui dépasse de la table, carter de protection transparent relevé au-dessus de la lame, bouton d'arrêt d'urgence rouge sur le côté |
| ★ `bidon-toxique.png` | « un produit chimique toxique » (0:43) | bidon en plastique blanc de produit chimique avec bouchon rouge, étiquette portant un pictogramme de danger losange rouge à tête de mort noire, sans aucun texte lisible |
| `echafaudage.png` | « un travail effectué en hauteur » (0:49) | petit échafaudage roulant en aluminium à deux niveaux, plancher en bois, garde-corps et roues à frein |
| `des.png` | « la probabilité qu'un événement dangereux survienne » (0:59) | deux dés blancs à points noirs en train de rouler, légère ombre portée |
| `main-pansee.png` | « une blessure » (1:27) | main d'adulte à la peau foncée avec un bandage blanc propre enroulé autour de la paume, posée à plat, sans sang |
| `gant-brule.png` | « une brûlure » (1:30) | gant de travail en cuir beige roussi et noirci sur le bout des doigts, légère fumée grise |
| ★ `garde-corps.png` | « la mise en place de protections collectives » (2:42) | tronçon de garde-corps industriel modulaire jaune vif avec plinthe, deux poteaux fixés au sol |

## 3. Les photos de scène (S4)

| Fichier | Où dans la vidéo | Prompt (après S4) |
|---|---|---|
| ★ `photo-evaluation-terrain.jpg` | « pourquoi est-il indispensable de les distinguer sur le terrain ? » (0:29) | une responsable QHSE en gilet jaune et un chef d'équipe en casque bleu observent un poste de travail dans un atelier, elle tient un porte-bloc avec une grille colorée, une machine en arrière-plan |
| ★ `photo-operateur-lame.jpg` | l'exemple concret (1:37) ; repères « danger », « risque » et « dommage » posés sur la photo | un opérateur en combinaison bleue, lunettes et gants découpe une planche sur une scie circulaire d'atelier ; la lame dentée en rotation est bien visible au centre, ses mains sont à une vingtaine de centimètres de la lame, carter transparent au-dessus, copeaux qui volent |
| `photo-poste-securise.jpg` | « ces mesures peuvent notamment comprendre » (2:37) | le même atelier sécurisé : la scie circulaire avec son carter fermé, un marquage jaune et noir au sol autour de la machine, un garde-corps jaune, une affiche de consignes aux pictogrammes (sans texte lisible), un opérateur équipé |
| ★ `photo-situation-dangereuse.jpg` | « une situation dangereuse peut persister pendant des mois sans provoquer d'accident » (3:12) | allée d'atelier encombrée : un câble électrique traverse le sol, des palettes débordent sur le passage, un carter de machine a été retiré et posé contre le mur, de la poussière sur tout, des ouvriers passent à côté sans y prêter attention |

La conclusion, la grille d'audit et la fiche réflexe réutilisent les images ci-dessus et celles du stock.

---

Total : 14 images (3 insignes, 7 objets, 4 photos). Avec les ★ seulement (9), la vidéo est déjà complète ; les autres remplacent des images provisoires.
