# Conformité de jure et conformité de facto — modèle épuré — prompts des illustrations

Voix : 6 min 25. La vidéo suit le modèle épuré : fond blanc, police Cambria, bordure barrière, logo et PDCA, roues de Deming, iris de Deming à chaque partie. Elle reprend tous les éléments des anciennes vidéos (ligne de métro, bandeaux ISO, sous-titres à mot-clé, mots-chocs, sur le terrain, fiche réflexe, mini-quiz).

Elle suit aussi les six séquences pédagogiques demandées :

| Séquence | Dans cette capsule |
|---|---|
| Accroche | une machine en marche, l'énergie présente, un opérateur qui intervient sans consignation, à côté d'un dossier « conforme » |
| Explication | sens latin de « de jure » et « de facto », schéma « du papier au terrain » |
| Exigences | grille des quatre sources d'exigences (réglementaires, normatives, contractuelles, internes) |
| Terrain | reconstitution de la maintenance sans consignation et des trois situations (agroalimentaire, BTP, évacuation) |
| Audit | grille de contrôle « exigence / preuve documentaire / constat terrain / écart » qui se remplit |
| Méthode | les trois étapes de la vérification croisée, démontrées une par une |

Les deux notions ont chacune leur couleur, reprise dans leur insigne, leurs cartes et la grille de contrôle :

| Notion | Couleur | Symbole |
|---|---|---|
| Conformité de jure (sur le papier) | bleu roi | parchemin et balance de la justice |
| Conformité de facto (sur le terrain) | orange vif | casque de chantier sur un engrenage |

Envoyez chaque image avec le nom de fichier indiqué. Je la mets à la place prévue. Tant qu'une image manque, la vidéo utilise une image déjà en stock.

**Déjà en stock, inutile de les refaire :**
- Personnages : auditrice (tailleur bleu roi), inspecteur (gilet jaune fluo), responsable QHSE, chargé QHSE.
- Objets : classeurs, procédures, archives, rapports, certificat, signature, loupe, jumelles, calendrier, chronomètre, cible, harnais, recueil réglementaire avec balance, norme ISO, fiche d'inspection, rapport d'audit.
- Photos : audit documentaire, entretien d'audit, visite des installations.

Les ★ sont les images les plus importantes, à faire en premier. Il y en a 15 sur 19. Les autres embellissent la vidéo.

---

## Les 4 styles communs (à coller au début du prompt)

**S1 — Personnage détouré**
> Photo réaliste en pied d'une personne africaine, debout, de trois quarts, regard vers l'objectif, sourire professionnel, isolée sur un fond blanc pur uniforme, éclairage studio doux, petite ombre douce au sol, tenue propre et conforme, format vertical 2:3 (1024 × 1536), aucun texte, aucun logo, aucun filigrane.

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
| ★ `operateur-maintenance.png` | l'accroche (0:18), la consignation (2:13), la grille de contrôle | homme d'environ 35 ans, bleu de travail bleu marine, casque de chantier blanc, gants de travail, clé à molette dans une main, caisse à outils métallique rouge dans l'autre, chaussures de sécurité |

## 2. Les 2 insignes (S2)

Ils servent de logo à chaque notion : titres de partie, cartes, colonnes de la grille.

| Fichier | Prompt (après S2) |
|---|---|
| ★ `insigne-de-jure.png` | émail bleu roi bordé d'argent, au centre un parchemin enroulé argenté en relief et une petite balance de la justice argentée |
| ★ `insigne-de-facto.png` | émail orange vif bordé d'argent, au centre un casque de chantier argenté en relief posé sur un engrenage argenté |

## 3. Accroche et partie 01 — La conformité de jure (0:00 – 1:42)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `dossier-conforme.png` (S3) | « une documentation parfaitement structurée » (0:10), « sur le plan documentaire » (1:28) | classeur à levier bleu roi ouvert, documents bien rangés avec intercalaires de couleur, sur la première page une grande coche verte imprimée, un tampon encreur posé à côté, aucun texte lisible |
| `fiche-verification-epi.png` (S3) | « fiches de vérification des équipements de protection individuelle » (1:16) | porte-bloc avec une fiche cochée sans texte lisible, posé contre un casque de chantier blanc, une paire de gants et des lunettes de protection |
| ★ `photo-maintenance-sans-consignation.jpg` (S4) | l'accroche « sur le terrain » (0:18), « voilà le véritable problème » (2:27) | technicien de maintenance en bleu de travail, les bras engagés dans une machine industrielle dont le carter est ouvert, le voyant vert de marche de la machine est allumé, à côté le sectionneur rouge et jaune est sans cadenas, atelier industriel, ambiance réaliste |

## 4. Partie 02 — La conformité de facto : le schéma de consignation (1:42 – 2:49)

Ces objets composent le schéma technique animé : l'énergie part de l'armoire, traverse le sectionneur, puis le cadenas et le vérificateur, et arrive à la machine.

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `armoire-electrique.png` (S3) | « toutes les sources d'énergie » (2:19) | armoire électrique industrielle grise fermée, deux voyants vert et rouge, poignée de porte noire, un pictogramme triangulaire jaune avec un éclair noir sur la porte |
| ★ `sectionneur.png` (S3) | « isolé toutes les sources d'énergie » (2:19) | interrupteur-sectionneur rotatif industriel, grosse poignée rouge sur plastron jaune, boîtier gris fixé au mur, vue de face légèrement de côté |
| ★ `cadenas-consignation.png` (S3) | « procédé au verrouillage » (2:21) | cadenas de consignation rouge à anse isolante, accroché à un moraillon multiple en acier, une étiquette de consignation rouge et blanche sans texte attachée par un lien |
| ★ `verificateur-absence-tension.png` (S3) | « vérifié l'absence effective d'énergie » (2:23) | vérificateur d'absence de tension bipolaire jaune et noir, deux pointes de touche reliées par un câble, petits voyants sur le boîtier |
| ★ `machine-industrielle.png` (S3) | la machine du schéma (2:13) | machine-outil industrielle verte et grise, carter de protection ouvert laissant voir des engrenages et une courroie, voyant de marche vert allumé |
| ★ `photo-consignation.jpg` (S4) | la bonne pratique, méthode étape 2 (4:41) | technicien en bleu de travail et gants isolants qui pose un cadenas rouge et une étiquette sur un sectionneur rotatif, gros plan sur les mains, atelier en arrière-plan flou |

## 5. Partie 03 — Trois situations révélatrices (2:49 – 4:10)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `photo-nettoyage-agro.jpg` (S4) | 1re situation, agroalimentaire (3:13) | opérateur en blouse blanche, charlotte, masque et bottes blanches qui rince en hâte une cuve en inox au jet d'eau, de la mousse de nettoyage encore visible sur une partie de la cuve, atelier agroalimentaire carrelé |
| `chariot-nettoyage.png` (S3) | « le programme de nettoyage et de désinfection » (3:16) | centrale de nettoyage mobile en inox avec enrouleur de tuyau, lance moussante et deux bidons de produit, sans texte |
| ★ `photo-btp-sans-harnais.jpg` (S4) | 2e situation, BTP (3:31) | ouvrier en casque et gilet qui travaille debout au bord d'un toit en construction, à plusieurs mètres du sol, sans harnais ni garde-corps, ciel clair, chantier en contrebas |
| ★ `photo-evacuation.jpg` (S4) | 3e situation, évacuation (3:44) | couloir d'usine éclairé par un gyrophare rouge d'alarme, plusieurs travailleurs en tenue de travail qui hésitent et regardent dans des directions différentes, un panneau vert d'issue de secours au fond du couloir |
| `issue-secours.png` (S3) | « les issues de secours » (3:53) | panneau lumineux d'évacuation vert avec le pictogramme blanc d'une personne qui court vers une porte et une flèche, sans aucun texte |
| `alarme-incendie.png` (S3) | « le déclenchement de l'alerte » (3:56) | déclencheur manuel d'alarme incendie rouge fixé au mur, membrane blanche au centre, sans texte |

## 6. Partie 04 — La méthode et l'audit (4:10 – 5:24)

| Fichier | Où dans la vidéo | Prompt |
|---|---|---|
| ★ `photo-audit-terrain.jpg` (S4) | étape 2 « vérifier la réalité sur le terrain » (4:39) | responsable QHSE en gilet haute visibilité et casque blanc, porte-bloc à la main, qui interroge un opérateur en bleu de travail devant une machine, l'opérateur montre du doigt un sectionneur cadenassé, atelier industriel |

La conclusion réutilise les images ci-dessus et celles du stock.

---

Total : 19 images (1 personnage, 2 insignes, 10 objets, 6 photos). Avec les ★ seulement (15), la vidéo est déjà complète ; les autres remplacent des pictogrammes par du réel.
