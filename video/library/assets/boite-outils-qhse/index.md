---
name: Boîte à outils QHSE — boîte qui s'ouvre en éventail, poste de travail rangé par la 5S, roue QQOQCCP, montagne de problèmes, barres 20/80, bouclier AMDEC, matrice SWOT
section: assets
slug: boite-outils-qhse
description: Habillage premium sur fond studio blanc pour présenter des outils qualité. `QtToolbox` ouvre une boîte à outils rouge d'où jaillissent huit étiquettes d'outils en éventail. `QtDesk` montre un poste en désordre, range les outils dans trois zones, fait s'envoler le superflu puis éclaire le poste. `QtFive` aligne les cinq S (japonais et français). `QtWheel7` allume les sept questions du QQOQCCP rayon par rayon. `QtMountain` empile une montagne de problèmes à côté d'une jauge de ressources qui se vide. `QtSplit` remplit deux barres 20 % / 80 %. `QtShield` trace un bouclier où rebondissent les défaillances. `QtSwot` ouvre les quatre cases d'une matrice SWOT. `QtLetters` fait monter des lettres-tuiles (Q, H, S, E).
quand: Capsules outils qualité, boîte à outils QHSE, 5S, QQOQCCP, Pareto, AMDEC, SWOT, choix de méthode. Garder la bordure barrière, le métro et les bandeaux.
component: src/outilQhseChoixMetro/OutilQhseChoixMetro.tsx
demo: Demo-BoiteOutilsQhse
tags: [outils qualité, boîte à outils, 5s, qqoqccp, ishikawa, pareto, amdec, swot, pdca, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Qt`) : copier le bloc « éléments propres » de `src/outilQhseChoixMetro/OutilQhseChoixMetro.tsx`, puis par exemple :
- `<QtToolbox cy at open />` (le couvercle s'ouvre à `open`)
- `<QtDesk y at tidy purge glow />` (rangement, superflu éliminé, poste éclairé)
- `<QtWheel7 cy at qs={[[t, libellé, icône, couleur]]} />`, `<QtSwot y ats={[t1, t2, t3, t4]} />`
- `<QtMountain y at res />`, `<QtSplit y a b />`, `<QtShield cy at hit />`

## Notes
- Les seuls chiffres affichés (20 % / 80 %) viennent de la voix ; le diagramme de Pareto reste sans valeurs.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
