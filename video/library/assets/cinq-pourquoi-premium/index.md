---
name: Capsule « La méthode des 5 pourquoi » (59 s) — motion design premium sur fond crème, escalier des pourquoi, pompe en volume (pièce modifiée, symptôme, éclaté jusqu'à la cause), « 5 » monumental, grille de contrôle, iceberg symptôme / cause profonde
section: assets
slug: cinq-pourquoi-premium
description: "Capsule construite sur la voix fournie selon un « prompt maître » de direction artistique. Identité bleu nuit #0E2A5C, jaune #F2B705, blanc, gris technique, sur le fond crème #F3EEE6 d'une vidéo de référence. Typographie Jost épaisse ; titres qui entrent en resserrant leur espacement de lettres (0,3 em → valeur finale en 60 images, composant `Track`). Cadres en retrait, lumière douce et vignettage (`Light`), trame technique en parallaxe (`Grid`), poussées de caméra (`Push`). Révélations par masque (`Rise`), apparitions à l'échelle avec dépassement (`Pop`), surlignage qui s'étire (`Mark`), tracés progressifs (`Draw`). Enveloppe de scène à transitions variées (`Scene` : fondu, traversée en zoom, coupe, iris, glissé avec flou de mouvement, montée par masque) et volet bleu nuit (`Wipe`). Accroche : photo d'atelier poussée lentement, étiquette « PROBLÈME » en parallaxe, question mot à mot, la photo passe au second plan (flou + teinte) pour la carte titre « LES 5 POURQUOI ». Explication : escalier de cinq marches « POURQUOI ? » gravi par une flèche jusqu'au médaillon « L'ORIGINE ». Séquence en volume de 18 s (`PompeModif3D.tsx`, modèle `testPompe3D` passé en décor crème) : montage pièce par pièce, remplacement de la garniture par une pièce modifiée jaune, orbite, mise en marche avec flux qui se teinte (symptôme), vue éclatée verticale avec repère « CAUSE PROFONDE », cartes à pictogrammes dessinés, remontée. Exigences : « 5 » monumental à ombre longue, « règle absolue » barrée. Audit : chaîne 1 → 5 prolongée en pointillés, grille de contrôle cochée devant une photo floutée. Méthode : iceberg dans un cadre, plongée de caméra sous la ligne de flottaison, titre final avec loupe. Panneau bas blanc regroupant ligne de métro et bandeaux de références ; sous-titres à mot-clé souligné jaune."
quand: Capsule de méthode (analyse des causes, résolution de problèmes, amélioration continue), toute vidéo « premium » sur fond clair en bleu nuit et jaune, passage du symptôme à la cause (iceberg), démarche en étapes qui s'élève (escalier), pièce modifiée ou défaillante à montrer en volume.
component: src/cinqPourquoiPremium/CinqPourquoiPremium.tsx
demo: Demo-CinqPourquoiPremium
tags: [5 pourquoi, 5 why, analyse des causes, cause racine, cause profonde, iceberg, escalier, action corrective, maîtrise documentaire, gestion des modifications, ISO 9001, ISO 45001, ISO 22000, amélioration continue, motion design, fond crème, bleu nuit, jaune, Jost, letter-spacing, mask reveal, parallaxe, flou de profondeur, transitions, 3D, three.js, vue éclatée, pompe, voix fournie]
---

## Utilisation
- **Temps de la voix** : `useS() = useT() - P` (P = 0,5 s) ; `o(v)` convertit un temps de voix en temps vidéo (décor, bruitages).
- **Scènes** : chaque scène est une `Scene a b tin tout` (entrée et sortie : `fade`, `zoom`, `cut`, `iris`, `slide`, `rise`). Le volet bleu nuit `Wipe at` couvre une coupe franche.
- **Volume** : `Q` (`PompeModif3D.tsx`) regroupe les temps du montage pièce par pièce, puis :
  - `push`, `swapOut`, `swapIn` : approche et remplacement de la garniture ;
  - `orbit`, `run`, `contam`, `stop` : orbite, marche, teinte du flux ;
  - `up`, `exp`, `back`, `endBack` : vue éclatée et remontée.
- **Étiquettes** : `Label` (pastille reliée à la pièce) et `Tag` (repère de statut en capitales).
- **Briques 2D réutilisables** : `Track`, `Rise`, `Pop`, `Mark`, `Draw`, `Grid`, `Push`, `Kicker`, `Big`, pictogrammes `IcoWarn`, `IcoDoc`, `IcoGear`, `IcoTarget`.
- **Storyboard** : `livraisons/cinq-pourquoi-premium-storyboard.md`.
- **Rendu** : plage du volume avec `--concurrency=3` (règle 8), le reste en voies séparées.
