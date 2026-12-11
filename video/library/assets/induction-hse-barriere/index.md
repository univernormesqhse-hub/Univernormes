---
name: Induction HSE — sigle H·S·E, barrière d'accès qui s'abaisse, parcours des cinq objectifs, permis de travail coché, trois impacts numérotés
section: assets
slug: induction-hse-barriere
description: Habillage premium sur fond studio blanc pour un accueil sécurité. `IhHse` fait monter trois grandes lettres H, S et E (santé, sécurité, environnement), puis peut mettre l'une d'elles en avant et estomper les autres. `IhGate` abaisse une lisse rouge et blanche devant une zone d'activité, avec un feu qui clignote. `IhPath` est un parcours de cinq objectifs numérotés qui sert de fil rouge : l'objectif actif grossit et pulse. `IhPermit` coche une à une les connaissances requises avant un travail à chaud, puis appose un tampon « PERMIS ». `IhImpact` empile trois bénéfices numérotés.
quand: Capsules accueil sécurité, induction HSE, nouvel arrivant, sous-traitants et prestataires, travail à chaud, permis de travail, sensibilisation. Garder la bordure barrière, le métro et les bandeaux.
component: src/inductionHseMetro/InductionHseMetro.tsx
demo: Demo-InductionBarriere
tags: [induction, accueil, nouvel arrivant, sous-traitant, barrière, permis de travail, travail à chaud, sensibilisation, iso 45001, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Ih`) : copier le bloc « éléments propres » de `src/inductionHseMetro/InductionHseMetro.tsx`, puis par exemple :
- `<IhHse y ats={[t1, t2, t3]} focus={[2, t]} />` (met le E en avant à l'instant `t`)
- `<IhGate y at close={t} />` (la lisse s'abaisse à `t` et rebondit légèrement)
- `<IhPath y at cur />` (ou `seq` pour allumer les cinq pastilles en cascade)
- `<IhPermit x y at rows={[[t, libellé]]} stamp={t} />`, `<IhImpact y items={[[t, titre, sous-titre, icône, couleur]]} />`

## Notes
- Aucun chiffre inventé : les cinq objectifs et les trois impacts viennent de la voix.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
