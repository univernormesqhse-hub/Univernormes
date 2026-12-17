---
name: Couteau suisse semi-réaliste SVG — les lames inox se déplient une à une au rythme de la voix, chaque lame porte un rôle
section: assets
slug: couteau-suisse-roles-svg
description: `MqKnife` dessine en SVG (méthode illustration semi-réaliste : dégradés de matière, ombre portée floue, reflets) un couteau suisse à manche rouge et écusson ; quatre lames inox (lame, scie, tournevis, lime) se déplient avec un ressort au moment où la voix cite chaque rôle, et une étiquette numérotée s'affiche au bout de chaque lame (la courante en couleur). Même capsule : `MqPlane` (avion de ligne en dégradés, nuages en parallaxe, traînées), `MqLever` (levier en bois sur pivot acier : la boule « contraintes » fait pencher, la caisse « QHSE » renverse le levier), `MqSwot` (grille SWOT qui s'allume et loupe chromée qui glisse d'un quadrant à l'autre).
quand: Toute capsule qui énumère des rôles, des compétences ou des outils (« un vrai couteau suisse »), qui oppose contrainte et levier, ou qui présente une analyse SWOT. Garder la bordure barrière, le métro et les bandeaux.
component: src/managerQhseRolesMetro/ManagerQhseRolesMetro.tsx
demo: Demo-CouteauSuisseRolesSvg
tags: [couteau suisse, rôles, SVG, semi-réaliste, levier, SWOT, loupe, avion, calé sur la voix, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Mq`, dégradés `MqDefs`) :
- `<MqKnife cy at ats={[t1, t2, t3, t4]} items={[[libellé, icône, couleur], …]} />`
- `<MqLever y at ball crate lc />`, `<MqSwot y at sub q ats />`, `<MqPlane y h at label />`.

## Notes
- Lumière en haut à gauche, contours fins teintés, reflets spéculaires (skill `illustration-semi-realiste-svg`).
- Voix seule : piste séparée de la musique (`voc.wav`, filtre passe-haut 70 Hz), jamais le WAV de transcription.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
