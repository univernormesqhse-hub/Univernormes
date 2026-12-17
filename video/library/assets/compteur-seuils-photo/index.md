---
name: Compteurs de seuils sur photo — deux tuiles photo dont les chiffres montent au mot (400 heures « sur » 12 mois), « OU », puis tuile rouge hachurée qui claque
section: assets
slug: compteur-seuils-photo
description: `PpSeuil` affiche un seuil réglementaire au rythme de la voix. Deux tuiles photo assombries : le premier chiffre compte de 0 à 400 avec « HEURES », puis le second de 0 à 12 avec « MOIS », une pastille « sur » les relie ; un bloc « OU » tombe, puis une tuile rouge à hachures défilantes « Travaux dangereux » avec un panneau qui oscille. Même capsule : `PpZero` (le piège du zéro accident : panneau « 0 ACCIDENT » en surface, situations dangereuses qui s'allument sous la ligne d'eau), `PpCycle` (trois photos rondes reliées par des arcs, moyeu « en continu ») et `PpLaw` (carte Code du travail à onglets d'articles).
quand: Toute capsule qui cite un seuil ou une condition réglementaire (heures, effectif, durée, quantité) ou qui oppose un indicateur affiché à la réalité cachée. Garder la bordure barrière, le métro et les bandeaux.
component: src/planPreventionApresMetro/PlanPreventionApresMetro.tsx
demo: Demo-CompteurSeuilsPhoto
tags: [seuil, compteur, chiffre, réglementation, Code du travail, plan de prévention, photo, calé sur la voix, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Pp`) :
- `<PpSeuil y h400 m12 ou dg />` : temps de chaque apparition (secondes de la voix) ; photos et valeurs dans le composant.
- `<PpZero y at under hz={[…]} lab />`, `<PpCycle y ats hub items />`, `<PpLaw y at arts rows />`.

## Notes
- Contenu entre y 470 et y 1290 ; `push={0}` sur la fenêtre caméra pour ne pas toucher les bords.
- N'afficher que des seuils vérifiés dans le texte officiel.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
