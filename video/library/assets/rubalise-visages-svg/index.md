---
name: Rubalise qui se déroule + gyrophare dôme bleu + visages casqués SVG — transitions en ruban de chantier rouge et blanc, gyrophare fixe sous la barre du haut à faisceau diagonal, 4 profils face au risque
section: assets
slug: rubalise-visages-svg
description: `Rubalise` dessine en SVG un rouleau de rubalise rouge et blanc (cylindre à rayures qui tournent, flasque, mandrin en carton, ombre portée) qui traverse l'écran le long d'une diagonale et déroule le ruban derrière lui ; le ruban se soulève puis s'efface. `RubaliseFX` en fait une grande transition de chapitre, `RubaliseWipes` une version fine et rapide pour les changements de scène. `BlueBeacon` fait descendre un gyrophare à dôme bleu sous la barre du haut uniquement pendant les transitions, avec un faisceau bleu diagonal et des balayages rotatifs. `FvFace` affiche le portrait photo d'un profil (`public/visages-risques/<profil>.jpg`) en médaillon à anneau lumineux, avec des lunettes de protection superposables ; `FvCover` est la couverture premium sur fond clair et sert dans `FvId`, `FvGrid`, `FvSplit`, `FvTable` et `FvOrbit`.
quand: Les capsules sur les comportements, la culture sécurité ou les profils de travailleurs, ou toute capsule où l'on veut des transitions « chantier » (rubalise) et un gyrophare d'alerte permanent. Garder la bordure barrière, le métro et les bandeaux.
component: src/quatreVisagesRisquesMetro/QuatreVisagesRisquesMetro.tsx
demo: Demo-RubaliseVisagesSvg
tags: [rubalise, ruban de chantier, transition, gyrophare, faisceau, visages, profils, comportement, SVG, semi-réaliste, métro]
---

## Utilisation
- `<RubaliseFX times={[t1, t2]} />` : grande rubalise diagonale de chapitre, dont le sens alterne.
- `<RubaliseWipes ts={[…]} />` : rubalise fine (W 130, R0 70, durée 0,6 s), qui démarre 0,55 s avant chaque temps.
- `<BlueBeacon times={[…]} />` : le dôme n'apparaît qu'autour de chaque temps de transition.
- `<FvCover />` : couverture plein cadre dès la 1re image, qui sort sous une rubalise à 2 s.
- `<FvFace kind="negateur" cx cy s at focus goggles />`, `<FvGrid … />`, `<FvId n kind name sub at />`.

## Notes
- Le dôme est découpé (`overflow: hidden`) pour paraître suspendu sous la barre du haut (y = 284, hauteur visible 40 px). Il ne gêne pas les titres.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
