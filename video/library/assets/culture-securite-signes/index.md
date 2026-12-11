---
name: Culture sécurité — œil du manager qui se ferme, pile de dangers non signalés, pyramide du message, chaîne du silence, décisions barrées, voyants rouges, récapitulatif numéroté
section: assets
slug: culture-securite-signes
description: Habillage premium sur fond studio blanc pour parler de culture sécurité. `QsWatch` montre l'œil du manager : quand la paupière se ferme, les EPI du travailleur s'effacent un à un. `QsStack` empile des « dangers non signalés » qui oscillent, puis s'effondrent en « drame réel ». `QsPyramid` fait descendre un message de la direction jusqu'aux équipes. `QsChain` déroule une chaîne de conséquences maillon par maillon. `QsDecisions` barre d'une croix rouge chaque décision prise sans la sécurité. `QsLights` fait clignoter des voyants rouges sur un tableau de bord sombre. `QsQuote` affiche une citation qui s'allume mot à mot avec surlignage. `QsList` allume cinq signes numérotés au fil de la voix.
quand: Capsules culture sécurité, leadership, signaux faibles, remontée des presque-accidents, culture juste, exemplarité, sécurité dans les décisions. Garder la bordure barrière, le métro et les bandeaux.
component: src/signesCultureFaibleMetro/SignesCultureFaibleMetro.tsx
demo: Demo-CultureSecuriteSignes
tags: [culture sécurité, signaux faibles, presque-accident, exemplarité, culture juste, leadership, décisions, iso 45001, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Qs`) : copier le bloc « éléments propres » de `src/signesCultureFaibleMetro/SignesCultureFaibleMetro.tsx`, puis par exemple :
- `<QsWatch y at close />` (l'œil se ferme à `close`)
- `<QsStack y at n boom />`, `<QsPyramid y at drop />`
- `<QsChain y items={[[t, libellé, icône, couleur]]} />`, `<QsDecisions y items={[[t, tCroix, titre, sous-titre, icône]]} />`
- `<QsQuote y at parts={[[t, mot, surligné]]} />`, `<QsList y ats={[t1, …, t5]} />`, `<QsLights y at red />`

## Notes
- Aucun chiffre inventé.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
