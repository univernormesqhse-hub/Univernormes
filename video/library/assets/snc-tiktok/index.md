---
name: Publicité TikTok « SncTikTok » (15 s, 450 images) réalisée à la lettre depuis un prompt — icônes qui tombent avec spring() et rebond, phrase mot par mot, cartes qui glissent à 8 images d'écart, badge « EN RETARD » qui pulse, glitch, téléphone avec identifiant tapé, étapes, badge orange → vert « EFFICACE », tableau de bord animé, logo et « Lien en bio »
section: assets
slug: snc-tiktok
description: "Composition autonome (sans le kit des capsules) en 1080 × 1920, 30 fps, 450 images, fond #0B1F3A, police Inter Bold (public/fonts/inter, licence OFL), palette #0B1F3A / #22C55E / #EF4444 / #F59E0B / blanc, zones de sécurité TikTok (contenu entre y = 150 et y = 1570). Briques réutilisables : `Words` (phrase mot par mot, chaque mot à son image avec spring()), icônes génériques dessinées (`IcoTableur` avec cellule qui passe au rouge, `IcoMessage`, `IcoMail`, `IcoPapier` — aucun logo de marque), chute avec spring() + écrasement et tremblement à chaque atterrissage, cartes qui glissent depuis la droite à 8 images d'écart avec pastille d'icône (liste, horloge qui tourne, loupe), badge rouge qui pulse, `Glitch` (bandes colorées et secousse), maquette de téléphone avec barre d'application, `Typed` (machine à écrire avec curseur), stepper vertical (étape active orange, puis coche tracée, trait de liaison qui se remplit), badge orange → vert avec `DrawCheck` et halo, `Dashboard` (compteurs qui défilent, jauge en demi-cercle, camembert qui se dessine, histogramme qui monte, étiquette « données d'exemple »), carte de fin (logo sur carte blanche, slogan mot par mot, « Lien en bio » avec flèche qui se trace et rebondit), sous-titres mot à mot avec mot courant sur fond vert. Sons : emplacements public/audio/snc (musique au volume 0, whoosh, ding) + bruitages du projet."
quand: Publicité courte (10–20 s) d'un outil ou d'une offre QHSE au format TikTok sur fond sombre, ou dès qu'il faut une maquette d'application qui se remplit (identifiant tapé, étapes, validation, tableau de bord) ou une accroche « tout est en vrac » avec icônes qui tombent.
component: src/sncTikTok/SncTikTok.tsx
demo: Demo-SncTikTok
tags: [TikTok, publicité, fond sombre, Inter, spring, rebond, mot par mot, cartes décalées, badge pulsé, glitch, téléphone, machine à écrire, stepper, tableau de bord, jauge, camembert, histogramme, non-conformités, zones de sécurité]
---

## Utilisation
Tout est écrit en images (`useCurrentFrame()`), sans décalage de couverture.
Mot par mot : `<Words fs={76} w={[['Tes', 6], ['perdues', 28, RED]]} />` (texte, image d'apparition, couleur facultative).
Étapes : `ST0` (première étape), `STP` (images par étape) ; le badge devient « EFFICACE » à `OK`, le tableau de bord monte à `DASH`.
Données du tableau de bord : à remplacer par les vraies valeurs (l'étiquette « données d'exemple » reste tant qu'elles ne sont pas réelles).
