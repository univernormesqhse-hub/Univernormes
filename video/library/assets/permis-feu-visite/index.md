---
name: Capsule « Le permis de feu » (45 s) — modèle premium sur fond crème, triptyque photo au mot, fiche de permis qui se remplit, poste d'oxycoupage en volume (montage, zone préparée au mot, découpe surveillée, éclaté, visite des lieux), contrôle « signé sans visite », étapes visite → mesures → signature
section: assets
slug: permis-feu-visite
description: "Capsule construite sur la voix fournie, dans le modèle premium de « Les 5 pourquoi » (bleu nuit #0E2A5C, jaune #F2B705, blanc, rouge #C8322B pour le danger, fond crème #F3EEE6, Jost, `Track`, `Rise`, `Pop`, `Mark`, `Draw`, `Grid`, `Scene`, `Wipe`). Accroche : trois photos en colonnes révélées au mot par masque, pastilles à pictogrammes dessinés (étincelles, chaleur), « RISQUE D'INCENDIE » en marqueur rouge ; les photos se floutent sous un panneau bleu nuit qui porte le titre. Explication : RÉFLÉCHIR → AVANT → AGIR. Exigences : fiche « PERMIS DE FEU » dont les lignes (où, quand, par qui, moyens de prévention) s'écrivent et se cochent au mot. Séquence en volume de 15 s (`PosteFeu3D.tsx`, modèle `testPompe3D` en décor crème) : poste d'oxycoupage monté pièce par pièce (chariot, bouteilles O2 et acétylène, chaîne, détendeurs à aiguilles, clapets, flexibles, chalumeau), zone à risque en pointillés rouges, cartons qui sortent, bâche ignifugée qui tombe, extincteur posé, personne de surveillance, découpe (flamme, gerbe de 80 étincelles balistiques, coupe rougeoyante puis fumée), vue éclatée verticale avec petites pièces agrandies, remontée, personne responsable qui fait le tour de la zone et coches sur chaque mesure vue. Audit : permis signé au bureau, fiche de contrôle « Signature » cochée / « Visite des lieux » barrée, photo du terrain barrée, tampon « QU'UN PAPIER ». Méthode : photo de visite, « UN BON PERMIS commence par une visite. », pastilles d'étapes. Panneau bas avec ligne de métro et bandeaux de références (Code du travail R. 4227-28, R. 4512-2, R. 4512-6 ; ISO 45001)."
quand: Capsule sur un permis de travail (permis de feu, travaux par points chauds, permis de pénétrer, consignation), un document qui n'a de valeur qu'après une visite de terrain, la préparation d'une zone de travail, l'intervention d'entreprises extérieures ; tout poste de soudage ou d'oxycoupage à montrer en volume.
component: src/permisFeuVisite/PermisFeuVisite.tsx
demo: Demo-PermisFeuVisite
tags: [permis de feu, points chauds, soudage, oxycoupage, chalumeau, prévention incendie, extincteur, surveillance, bâche ignifugée, visite des lieux, inspection commune, plan de prévention, entreprise extérieure, ISO 45001, Code du travail, motion design, fond crème, bleu nuit, jaune, Jost, letter-spacing, mask reveal, flou de profondeur, transitions, 3D, three.js, vue éclatée, étincelles, personnages, voix fournie]
---

## Utilisation
- **Temps de la voix** : `useS() = useT() - P` (P = 0,5 s) ; `o(v)` convertit un temps de voix en temps vidéo (décor, bruitages).
- **Scènes** : `Scene a b tin tout` (`fade`, `zoom`, `cut`, `iris`, `slide`, `rise`) ; volet bleu nuit `Wipe at` entre le document et le volume.
- **Volume** : `Q` (`PosteFeu3D.tsx`) regroupe les temps :
  - montage : `chariot`, `o2`, `ac`, `chaine`, `detendeurs`, `clapets`, `flexibles`, `chalumeau` ;
  - zone : `wide`, `ring`, `retirer`, `proteger`, `ext`, `watch` ;
  - découpe : `fire`, `off` ;
  - visite : `resp`, `up`, `exp`, `back`, `endBack`, `walk`, `orbitEnd`.
- **Caméra** : `camAt(t)` enchaîne montage, plan large en dérive, approche de la découpe, vue éclatée, retour et orbite.
- **Personnages** : figures à capsules avec poses (debout, chalumeau, porte-bloc) et marche ; réutilisables pour toute scène de terrain en volume. Elles peuvent être remplacées par des clips réels détourés (fond vert) plaqués au même endroit.
- **Étiquettes** : `Label` (pastille reliée à la pièce) et `Tag` (repère de statut en capitales).
- **Storyboard** : `livraisons/permis-feu-visite-storyboard.md`.
- **Rendu** : `--concurrency=3` sur la plage du volume (règle 8), le reste en voies séparées.
