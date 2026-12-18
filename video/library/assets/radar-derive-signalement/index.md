---
name: Radar « sous le radar », courbe de dérive de la norme, calendrier de la fuite d'huile, parcours du combattant contre signalement simple — capsule presque-accidents
section: assets
slug: radar-derive-signalement
description: "`PaRadar` est un radar vert semi-réaliste : un balayage tourne et des triangles de danger clignotent sans jamais être captés (« NON SIGNALÉS »). `PaDrift` trace une courbe rouge qui s'écarte de la ligne verte « la règle, la norme » au fil des répétitions sans conséquence (normalisation de la déviance). `PaWeeks` montre un calendrier « SEMAINE +n » qui avance pendant que la flaque d'huile grossit. `PaVs` oppose deux colonnes, PARCOURS DU COMBATTANT et SIMPLE ET RAPIDE, dont les lignes s'allument une à une. `PaFour` affiche 4 actions en grille 2 × 2. `PaCover` et `PaPlanScene` donnent la couverture claire et le plan de cours annoncé avec la voix d'origine."
quand: Pour les capsules sur le signalement, les presque-accidents, la culture juste, la banalisation du risque ou la simplification d'un processus. Garder la bordure barrière, le métro et les bandeaux.
component: src/presqueAccidentsIgnoresMetro/PresqueAccidentsIgnoresMetro.tsx
demo: Demo-RadarDeriveSignalement
tags: [presque-accident, signalement, radar, dérive, normalisation de la déviance, retour, simplicité, plan de cours, métro]
---

## Utilisation
- `<PaRadar y at />`
- `<PaDrift y at lab />`
- `<PaWeeks y at flips={[t1, t2]} />`
- `<PaVs y left={[[t, texte, icône], …]} right={[…]} />`
- `<PaFour y items={[[t, titre, sous-titre, icône, couleur], …]} />`

## Notes
- Contenu tenu dans x 90–990.
- Bruitages : `SFX_GAIN = 0.25`.
