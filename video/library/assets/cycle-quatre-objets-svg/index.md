---
name: Cycle aux quatre objets semi-réalistes SVG — anneau qui se trace, médaillons loupe / porte-documents / mégaphone / manomètre qui s'allument au mot, jeton lumineux qui boucle
section: assets
slug: cycle-quatre-objets-svg
description: `PvCycle` dessine un cycle en 4 étapes sur un anneau : chaque étape est un médaillon contenant un objet semi-réaliste en SVG (loupe chromée, porte-documents en bois dont les cases se cochent, mégaphone dont les ondes partent, manomètre dont l'aiguille passe du rouge au vert). Les médaillons s'allument au mot, un jeton lumineux avance d'une étape à l'autre, l'arc bleu se remplit, le moyeu central affiche l'étape (avec badge « CRUCIALE » possible) puis tourne en continu « démarche perpétuelle ». Même capsule : `PvHelmet` (casque de chantier qui tombe et brille) et `PvShield` (bouclier chromé à coche embossée, ruban « GARANTIR » qui claque).
quand: Toute démarche cyclique en 4 temps (identifier / planifier / former / suivre, PDCA, amélioration continue), ou un mot-clé à « sceller » (bouclier + ruban). Garder la bordure barrière, le métro et les bandeaux.
component: src/preventeurSanteSecuriteMetro/PreventeurSanteSecuriteMetro.tsx
demo: Demo-CycleQuatreObjetsSvg
tags: [cycle, boucle, 4 étapes, SVG, semi-réaliste, loupe, manomètre, mégaphone, casque, bouclier, calé sur la voix, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Pv`, dégradés `MqDefs` + `PvDefs`) :
- `<PvCycle y at ats={[t1, t2, t3, t4]} loop steps={[[titre, sous-titre, icône, couleur], …]} extra={[t, 'CRUCIALE']} />`
- `<PvHelmet cx cy at s />`, `<PvShield cx cy at word text s />`.

## Notes
- Lumière en haut à gauche, contours fins teintés, reflets spéculaires (skill `illustration-semi-realiste-svg`).
- `push={0}` sur la fenêtre caméra du cycle.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
