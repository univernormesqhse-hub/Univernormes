---
name: Arêtes de poisson animées (Ishikawa) + suivi des 5M
section: assets
slug: arretes-poisson-ishikawa
description: "`IkFish` trace la colonne vertébrale d'un diagramme d'Ishikawa, allume la tête « PROBLÈME (effet) » avec un halo rouge qui pulse, puis branche les arêtes une à une (au-dessus / en dessous), chacune avec son étiquette colorée. `IkMTrack` affiche cinq pastilles M1 à M5 : la piste en cours s'allume dans sa couleur, les précédentes sont cochées. Pratique pour un exposé d'analyse des causes (5M, 6M, 8M)."
quand: Quand la voix explique Ishikawa, les 5M ou une analyse des causes, ou toute famille de causes qui se branche sur un problème.
component: src/ishikawaEpureMetro/IshikawaEpureMetro.tsx
demo: Demo-ArretesPoissonIshikawa
tags: [Ishikawa, arêtes de poisson, 5M, 8M, cause et effet, analyse des causes, diagramme]
---

## Utilisation
`<IkFish y={500} at={t0} head={t1} bones={[[t, 'Matière', couleur], …]} />` ; `bones={[]}` pour ne montrer que la colonne et la tête.
`<IkMTrack y={1190} at={t0} cur={0} />` (0 = M1 … 4 = M5).
