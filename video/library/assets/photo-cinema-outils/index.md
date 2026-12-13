---
name: Photos « cinéma » pour capsules photo réalistes — numéro d'outil rempli de photo, mise au point flou → net, profondeur 2,5D, tirages sur la table, tranches en parallaxe, échelle des 5 pourquoi, passerelle à pilote
section: assets
slug: photo-cinema-outils
description: Boîte à outils photo réaliste sur fond studio blanc, pensée pour les capsules « beaucoup d'images et de photos ». `OxCine` affiche une photo du projet avec une mise au point qui se fait (flou → net), un Ken Burns lent, un vignettage, un reflet qui balaie et un bandeau bas (numéro, titre, sous-titre). `OxDepth` simule une profondeur 2,5D : arrière-plan flou qui glisse dans un sens, sujet net au centre qui glisse dans l'autre. `OxPrints` pose des tirages photo sur la table (chute, rebond, ombre douce, légende manuscrite). `OxHead` présente un outil avec un grand numéro rempli de photo et son titre. `OxSlices` fait monter trois tranches verticales de photos en parallaxe. `OxWhy` descend l'échelle des « Pourquoi ? » jusqu'au tampon « cause racine ». `OxBridge` relie deux photos par une flèche qui se dessine, avec une pastille « pilote désigné ». Combine avec `PhotoCompare`, `PhotoLoupe`, `PhotoRing`, `PhotoWall` et `PicFX`.
quand: Capsules listes d'outils, de méthodes ou d'étapes quand on veut un rendu très photographique ; toute capsule « ultra réaliste » sans images générées pour l'occasion. Garder la bordure barrière, le métro et les bandeaux.
component: src/outilsEssentielsQhseMetro/OutilsEssentielsQhseMetro.tsx
demo: Demo-PhotoCinemaOutils
tags: [photo, réaliste, mise au point, parallaxe, profondeur, tirages, ken burns, outils qhse, 5 pourquoi, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Ox`), photos prises dans `public/` (table `OX`) :
- `<OxCine src x y w h at out? kb? label? sub? n? c? gray? />`, `<OxDepth src x y w h at out? label? c? />`
- `<OxPrints y items={[[src, légende, t]]} />`, `<OxHead n at name sub? src c />`
- `<OxSlices y h items={[[src, libellé, t, couleur]]} />`, `<OxWhy x y ats={[t1…t5]} root={t} />`
- `<OxBridge y h a={[src, libellé, t]} b={[src, libellé, t]} draw={[t0, t1]} pilot={[t, 'PILOTE DÉSIGNÉ']} />`

## Notes
- Rester dans la zone de contenu (x 90 à 990) : la caméra `CamWin` agrandit légèrement le cadre.
- Pour les images de contrôle et le rendu, un point d'entrée temporaire n'enregistrant que la composition évite le manque de mémoire.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
