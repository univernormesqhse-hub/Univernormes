---
name: Fiche document « DOCUMENT n / 15 » avec classeur semi-réaliste et frise de progression — idéal pour les listes numérotées longues
section: assets
slug: fiche-document-classeur
description: "`DxDoc` présente un document d'une série numérotée. À gauche, un classeur coloré semi-réaliste qui oscille, avec dos, étiquette au numéro, anneau et ombre. À droite, le kicker « DOCUMENT n / 15 » (ou « DOCUMENTS 11 et 12 / 15 » via `n2`), le titre et un sous-titre. En bas, une frise de 15 cases : les documents déjà vus sont teintés et le document courant pulse. `DxCover` fait une couverture claire avec une étagère de 7 classeurs et une loupe, et `DxPlanScene` un plan de cours en 6 parties annoncé avec la voix d'origine. Le header métro gère 7 sections, car il se recalcule selon `SECT.length`."
quand: Pour toute capsule « N éléments » (documents, règles, étapes, outils) où l'on veut que le spectateur sache où il en est dans la liste.
component: src/quinzeDocumentsQhseMetro/QuinzeDocumentsQhseMetro.tsx
demo: Demo-FicheDocumentClasseur
tags: [document, classeur, liste numérotée, progression, frise, plan de cours, ISO 9001, ISO 14001, ISO 45001, métro]
---

## Utilisation
- `<DxDoc y at n={7} title="…" sub="…" c={couleur} />`, ou `n={11} n2={12}` pour deux documents.
- Placer les puces d'appui sous la fiche (y 860 à 1250).

## Notes
- Contenu tenu dans x 90–990.
- Bruitages : `SFX_GAIN = 0.25`.
