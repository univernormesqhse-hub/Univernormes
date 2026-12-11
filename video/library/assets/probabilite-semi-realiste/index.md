---
name: Probabilité semi-réaliste — atelier d'usine en SVG (convoyeur, sol béton, flaque qui s'étend, panneau sol glissant), cadran chromé de 1 à 4, dés ivoire qui roulent, armoire électrique
section: assets
slug: probabilite-semi-realiste
description: Habillage premium au rendu semi-réaliste (SVG en couches, méthode du skill illustration-semi-realiste-svg) sur fond studio blanc. `HrFloor` dessine un atelier : mur à fenêtres, bande jaune et noire, convoyeur à rouleaux chromés avec cartons qui défilent, sol béton en perspective, flaque d'eau qui s'étend avec reflets et ondes, panneau « sol glissant » optionnel ; il se met à l'échelle (`w`) pour comparer deux situations. `HrGauge` est un cadran à lunette chromée, quatre zones de 1 à 4, aiguille rouge ombrée et reflet de verre, piloté par des images clés. `HrDie` fait rouler un dé ivoire puis le pose sur la bonne face. `HrPanel` montre une armoire électrique (porte vitrée, disjoncteurs, triangle ISO 7010 W012, étincelle). `HrScale` aligne une échelle de cotation de 1 à 4 avec un dé par niveau.
quand: Capsules évaluation des risques, probabilité, gravité, criticité, cotation, sol glissant, risque électrique, ou toute demande de rendu « réaliste » en restant en 2D. Garder la bordure barrière, le métro et les bandeaux.
component: src/probabiliteRisqueMetro/ProbabiliteRisqueMetro.tsx
demo: Demo-ProbabiliteSemiRealiste
tags: [probabilité, évaluation des risques, cotation, gravité, semi-réaliste, svg, usine, sol glissant, risque électrique, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Hr`, chaque instance demande un `id` unique pour ses dégradés) :
- `<HrFloor y at wet big sign id="…" />` (et `x`, `w` pour une version réduite)
- `<HrGauge cx cy r at keys={[[t, 0..1]]} label id="…" />`
- `<HrDie x y s n at id="…" />`, `<HrPanel x y at spark id="…" />`, `<HrScale y ats={[t1, t2, t3, t4]} />`

## Notes
- Échelle de 1 à 4 et notes des situations A et B tirées de la voix ; aucun chiffre ajouté.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
