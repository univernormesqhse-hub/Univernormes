---
name: Normes en photos — frise verticale des éditions (année + photo + note), lignes à photo pour normes, clauses et étapes, roue PDCA en quatre quadrants photo
section: assets
slug: frise-normes-photo
description: Éléments photo réalistes pour expliquer une norme sur fond studio blanc. `IqVersions` dresse une frise verticale des éditions : chaque année entre quand la voix la cite, avec une photo et une note, et la dernière citée est mise en avant. `IqRows` empile des lignes à photo (normes, clauses, étapes, processus) qui s'allument tour à tour avec un liseré de couleur. `IqPdca` construit la roue PDCA en quatre quadrants photo (Planifier, Faire, Vérifier, Agir) avec une flèche circulaire qui tourne au centre. Se combine avec les photos « cinéma » (`OxCine`, `OxDepth`, `OxPrints`, `OxSlices`, `OxBridge`) et `PhotoCompare`.
quand: Capsules sur une norme ISO (versions, structure, clauses, mise en œuvre, certification) ou toute liste d'étapes à illustrer de photos. Garder la bordure barrière, le métro et les bandeaux.
component: src/normeIso9001EssentielMetro/NormeIso9001EssentielMetro.tsx
demo: Demo-FriseNormesPhoto
tags: [iso 9001, versions, frise, clauses, pdca, certification, photo, réaliste, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Iq`), photos prises dans `public/` (table `OX`) :
- `<IqVersions y rows={[[t, 'année', note, photo]]} out? />` (les lignes s'affichent dans l'ordre donné)
- `<IqRows y h fs? rows={[[t, titre, sous-titre, photo, couleur]]} out? />`
- `<IqPdca y ats={[tP, tD, tC, tA]} srcs={[photoP, photoD, photoC, photoA]} />`

## Notes
- N'afficher que les années et chiffres cités par la voix, et les vérifier.
- Rester dans la zone x 90 à 990 : la caméra `CamWin` agrandit légèrement le cadre.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
