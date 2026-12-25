# Coût de la non-qualité — modèle épuré — prompts des illustrations

Voix : 4 min 18. La vidéo suit le modèle épuré : fond blanc, police Cambria, bordure barrière, logo et PDCA, roues de Deming, iris de Deming à chaque partie. Elle reprend tous les éléments des anciennes vidéos (ligne de métro, bandeaux ISO, sous-titres à mot-clé, mots-chocs, sur le terrain, fiche réflexe, mini-quiz).

Elle suit aussi les six séquences pédagogiques :

| Séquence | Dans cette capsule |
|---|---|
| Accroche | une ligne d'embouteillage de jus en marche : des bouteilles défectueuses tombent dans le bac de rebut, l'argent s'échappe, puis l'iceberg des pertes cachées |
| Explication | les quatre familles de coûts (prévention, évaluation, défaillance interne, défaillance externe) |
| Schéma | le parcours d'un produit défectueux : détecté avant la livraison (défaillance interne) ou découvert chez le client (défaillance externe) ; puis le diagramme de Pareto |
| Exigences | les services à associer et les critères des données (fiables, sans double comptage), les règles de calcul |
| Terrain | l'usine de jus et ses sources de pertes repérées sur la photo, puis le cas pratique de la machine mal réglée |
| Audit | la grille des huit preuves à rechercher, qui se coche ligne par ligne |
| Méthode | les sept étapes du calcul, démontrées une par une, avec le calcul 450 000 + 200 000 + 150 000 = 800 000 FCFA |

Les quatre familles de coûts ont chacune leur couleur, reprise dans leur insigne et leurs cartes :

| Famille | Couleur | Symbole |
|---|---|---|
| Coûts de prévention | vert émeraude | bouclier |
| Coûts d'évaluation | bleu roi | loupe |
| Coûts de défaillance interne | orange vif | engrenage fissuré dans une usine |
| Coûts de défaillance externe | rouge carmin | camion de livraison et flèche de retour |

Envoyez chaque image avec le nom de fichier indiqué. Je la mets à la place prévue. Tant qu'une image manque, la vidéo utilise une image déjà en stock.

**Déjà en stock, inutile de les refaire :**
- Personnages : auditrice (tailleur bleu roi), responsable QHSE.
- Objets : classeurs, procédures, archives, rapports, certificat, diplôme, loupe, calendrier, clé, cible, courbe en hausse, tampon de non-conformité.
- Photo : usine agroalimentaire (provisoire pour l'usine de jus).

Les ★ sont les images les plus importantes, à faire en premier. Il y en a 16 sur 19. Les autres embellissent la vidéo.

---

## Les 3 styles communs (à coller au début du prompt)

**S2 — Insigne**
> Insigne rond émaillé en relief, style pin's métallique 3D haut de gamme, seul au centre sur un fond blanc pur uniforme, vue de face légèrement inclinée, reflets métalliques nets, petite ombre douce, format carré 1:1 (1024 × 1024), aucun texte, aucune lettre, aucun chiffre, aucun logo.

**S3 — Objet détouré**
> Objet réaliste en rendu 3D de qualité photo produit, seul au centre, isolé sur un fond blanc pur uniforme, vue de trois quarts légèrement plongeante, éclairage studio doux, petite ombre douce sous l'objet, couleurs franches et propres, format carré 1:1 (1024 × 1024), aucun texte, aucun logo, aucun filigrane.

**S4 — Photo de scène**
> Photo réaliste de reportage professionnel en Afrique de l'Ouest, lumière naturelle, couleurs vives et propres, personnes africaines en tenue de travail, profondeur de champ légère, format horizontal 3:2 (1536 × 1024), aucun texte lisible, aucun logo, aucun filigrane.

---

## 1. Les 4 insignes (S2)

Ils servent de logo à chaque famille de coûts : cartes, schéma du parcours du produit, fiche réflexe.

| Fichier | Prompt (après S2) |
|---|---|
| ★ `insigne-prevention.png` | émail vert émeraude bordé d'argent, au centre un bouclier argenté en relief portant une petite coche |
| ★ `insigne-evaluation.png` | émail bleu roi bordé d'argent, au centre une loupe argentée en relief posée sur une petite coche |
| ★ `insigne-defaillance-interne.png` | émail orange vif bordé d'argent, au centre la silhouette argentée d'un toit d'usine en dents de scie avec un engrenage argenté fissuré devant |
| ★ `insigne-defaillance-externe.png` | émail rouge carmin bordé d'argent, au centre un petit camion de livraison argenté en relief et une flèche argentée courbe de retour au-dessus |

## 2. Accroche et partie 01 — Comprendre les coûts (0:00 – 1:14)

| Fichier | Où dans la vidéo | Prompt (après S3) |
|---|---|---|
| ★ `bouteille-jus.png` | la ligne d'embouteillage de l'accroche (0:00), le parcours du produit (0:54) | bouteille de jus de fruit en plastique transparent de 50 cl, jus orange vif, bouchon vissé vert, étiquette unie orange et verte sans aucun texte, debout, vue de face légèrement de côté |
| ★ `bouteille-defectueuse.png` | les bouteilles rejetées (0:02), le produit défectueux du schéma (0:54) | même bouteille de jus orange mais défectueuse : paroi enfoncée, étiquette décollée et de travers, bouchon mal vissé de biais, quelques gouttes de jus qui coulent sur le côté |
| ★ `bac-rebuts.png` | « les rebuts de production » (0:12, 0:59, 1:53) | grand bac de rebut en plastique rouge rempli de bouteilles de jus abîmées et de bouchons, une bouteille posée de travers sur le bord |
| ★ `liasse-billets.png` | l'argent qui s'échappe (0:06), le calcul (1:52) | petite pile de billets de banque génériques aux tons verts et bleus, sans aucun portrait ni texte lisible, tenus par un élastique, avec quelques pièces dorées et argentées éparpillées devant |
| ★ `camion-livraison.png` | « avant / après la livraison » (0:57 – 1:07) | petit camion de livraison blanc à caisse fermée, vue de trois quarts avant, cabine vert foncé, sans texte ni logo |
| ★ `carton-retour.png` | « les retours, les remboursements » (1:09) | carton d'expédition ouvert contenant des bouteilles de jus, une grande flèche courbe rouge de retour imprimée sur le côté du carton, aucun texte |

## 3. Partie 02 — Identifier, collecter, calculer (1:14 – 2:23)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `photo-usine-jus.jpg` (S4) | « prenons une usine de fabrication de jus » (1:18) ; repères sur la photo | ligne d'embouteillage de jus de fruits dans une usine propre : convoyeur en inox chargé de bouteilles de jus orange, une remplisseuse à gauche, deux opératrices en blouse blanche, charlotte et gants bleus qui surveillent la ligne, l'une retire une bouteille abîmée du convoyeur, des cartons d'emballage empilés au fond |
| ★ `machine-remplissage.png` (S3) | « des erreurs de dosage » (1:25), le cas pratique (3:54) | remplisseuse industrielle compacte en inox avec quatre becs de remplissage au-dessus d'un petit convoyeur, un écran de commande sans texte lisible sur le côté |
| `emballage-defectueux.png` (S3) | « des emballages défectueux » (1:24), le diagramme de Pareto (2:30) | carton d'emballage de six bouteilles de jus écrasé et déchiré sur un coin, une bouteille couchée qui dépasse, film plastique déchiré |
| `boite-petri.png` (S3) | « produits rejetés après contrôle microbiologique » (1:21) | boîte de Petri en verre avec une gélose rouge et quelques colonies blanches, posée à côté d'un tube à essai rempli de jus orange dans un portoir |
| ★ `tableau-couts.png` (S3) | « collecter les données financières » (1:33), « calculer les coûts » (1:47) | porte-bloc avec un tableau de coûts imprimé en colonnes de chiffres flous non lisibles et un petit graphique en barres, posé à côté d'un stylo et d'une calculatrice |
| ★ `calculatrice.png` (S3) | « mais comment le calculer ? » (0:26), le calcul (1:47), « recalculé » (3:02) | calculatrice de bureau grise et blanche à grandes touches, écran vert éteint sans chiffres, légèrement inclinée |
| ★ `photo-analyse-couts.jpg` (S4) | « travailler avec les services concernés » (1:36) | réunion dans une salle de réunion lumineuse : cinq professionnels africains autour d'une table, un ordinateur portable ouvert affichant un graphique en barres flou, des tableaux imprimés et une calculatrice sur la table, l'un montre un graphique du doigt, ambiance sérieuse et collaborative |

## 4. Parties 03 à 05 — Analyser, agir, auditer, cas pratique (2:23 – 4:18)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| `factures-justificatifs.png` (S3) | « les factures et justificatifs comptables » (3:17) | petite pile de factures et de reçus agrafés, sans texte lisible, avec un trombone et un tampon encreur à côté |
| ★ `photo-reglage-machine.jpg` (S4) | le cas pratique « un mauvais réglage des machines » (3:54) | technicien de maintenance africain en bleu de travail et charlotte qui règle à la clé un bec de remplissage d'une remplisseuse en inox sur une ligne de jus, gros plan sur ses mains et l'outil, une bouteille mal remplie au premier plan sur le convoyeur |

La conclusion réutilise les images ci-dessus et celles du stock.

---

Total : 19 images (4 insignes, 12 objets, 3 photos). Avec les ★ seulement (16), la vidéo est déjà complète ; les autres remplacent des pictogrammes par du réel.
