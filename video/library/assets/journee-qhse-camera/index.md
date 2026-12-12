---
name: Journée QHSE « top 1 » — caméra (travelling + micro-zooms), lumière et soleil de la journée, horloge murale, GPS du QHSE, carnet de bord, rayons X, balance à trois plateaux, pages qui tournent et tampon encreur, tableau magnétique, contre-champ, chantier en parallaxe
section: assets
slug: journee-qhse-camera
description: Boîte à outils « premium top 1 » sur fond studio blanc. `CamWin` remplace `IxWin` et ajoute un léger travelling avant, un panoramique et des micro-zooms calés sur les mots forts (`punch`). `DayLight` teinte l'ambiance et fait traverser un soleil diffus du matin au soir. `HdClock` est une horloge murale chromée dont les aiguilles tournent vers l'heure dite. `JrMap` est un plan d'usine vu de dessus où le repère « QHSE » voyage de zone en zone en laissant une trace. `JrAgenda` est un carnet à spirale dont chaque créneau s'écrit puis se coche. `JrXray` balaie une machine semi-réaliste d'une bande « rayons X » qui révèle câble abîmé et angle mort. `JrTri` est une balance à trois plateaux qui oscille puis se stabilise. `JrDocs` tourne les pages d'un classeur puis écrase un tampon encreur à l'encre irrégulière. `JrBoard` colle des post-it aimantés avec ombre et rebond. `JrBubble` tape une bulle de dialogue pour un contre-champ entre deux acteurs. `PxSite` est un chantier en trois plans de parallaxe (immeubles, grue, barrières). `JrBomb` et `JrDesk` sont des objets semi-réalistes (bombe à mèche, bureau du cliché).
quand: Capsules métier, journée type, chronologie, inspection, documentation, sensibilisation, audits ; toute capsule qui doit viser le plus haut niveau de motion design. Garder la bordure barrière, le métro et les bandeaux.
component: src/quotidienQhseMetro/QuotidienQhseMetro.tsx
demo: Demo-JourneeQhseCamera
tags: [journée, métier qhse, horloge, caméra, parallaxe, rayons x, gps, carnet, tampon, tableau, contre-champ, semi-réaliste, métro]
---

## Utilisation
Composants internes à la capsule (préfixes `Jr`, `Hd`, `Px`, plus `CamWin` et `DayLight`), un `id` unique par instance SVG :
- `<CamWin a b punch={[t1, t2]} push={0.03}>…</CamWin>`, `<DayLight tint="rgba(…)" />`
- `<HdClock cx cy r at keys={[[t, 7.5], [t2, 9]]} id="…" />`, `<JrMap y s at path={[[t, zone], …]} id="…" />`
- `<JrAgenda y at title rows={[[t, '9 h', libellé, icône, tCoche?]]} />`, `<JrXray y at scan={[t0, t1]} marks={[[t, x, y, libellé]]} id="…" />`
- `<JrTri y at pans={[[t, libellé, icône, couleur]]} />`, `<JrDocs y at pages={[[t, titre, icône]]} stamp={t} label="…" />`
- `<JrBoard y at notes={[[t, libellé, icône, couleur, x, y, rotation]]} />`, `<JrBubble x y w at side text c />`, `<PxSite y at h id />`

## Notes
- Heures affichées tirées de la voix (7 h 30, 9 h, 11 h, 13 h, 15 h, 17 h).
- Pour les images de contrôle et le rendu, un point d'entrée temporaire n'enregistrant que la composition évite le manque de mémoire.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
