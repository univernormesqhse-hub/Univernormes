---
name: Vue éclatée animée d'un objet en SVG semi-réaliste (démontage, pièces nommées, remontage)
section: assets
slug: vue-eclatee-extincteur
description: "Un extincteur mobile sur roues, dessiné pièce par pièce en SVG semi-réaliste (dégradés de matière, ombres, reflets), se démonte sur fond de studio sombre éclairé par un spot. Chaque pièce a son décalage et sa rotation en vue éclatée, avec un ordre de démontage décalé. Les pièces flottent doucement, des vis et rondelles s'échappent, une étiquette jaune nomme chaque pièce, puis tout se remonte dans l'ordre inverse avec un clic par pièce. Équivalent gratuit, en code, d'une vue éclatée générée par IA."
quand: Quand on veut montrer de quoi est fait un équipement (extincteur, harnais, ARI, moteur, vanne, EPI) en quelques secondes, façon publicité produit.
component: src/extincteurEclate/ExtincteurEclate.tsx
demo: Demo-VueEclateeExtincteur
tags: [vue éclatée, démontage, produit, extincteur, SVG semi-réaliste, studio sombre, pièces, étiquettes]
---

## Recette
- `PARTS` : pour chaque pièce, `dx`, `dy`, `r` en vue éclatée et `k` (ordre). `explodeK(t, k)` donne l'avancement 0 → 1 → 0.
- Chaque pièce est un `<g>` enveloppé dans `<Moving>` (translation, rotation, léger flottement).
- `TAGS` : point d'ancrage sur la pièce éclatée, position de l'étiquette, côté et instant d'apparition.
- Bruitages : souffle au démontage, tic à chaque étiquette, clic à chaque pièce qui se reverrouille, `SFX_GAIN = 0.25` ; signature de marque à la fin.
