---
name: Moteur QHSE à 8 cylindres — moteur semi-réaliste qui s'allume cylindre par cylindre, clé de contact, route du cap, marbre gravé, GPS, lettres SMART, balance des écarts, ligne qui devient boucle infinie, racines, polaroïd du diagnostic
section: assets
slug: moteur-8-cylindres-qhse
description: Boîte à outils « premium » sur fond studio blanc, avec la caméra `CamWin` et la lumière `DayLight` de la journée QHSE. `EnEngine` est un bloc moteur semi-réaliste à 8 cylindres dont chaque piston s'allume au moment où la voix annonce l'étape (`EN_LIT_ALL`). `EnKey` tourne une clé de contact chromée. `EnRoad` trace une route en S avec jalons de phases. `EnMarble` grave une phrase dans une plaque de marbre. `EnGps` déroule un itinéraire sur un écran GPS. `EnSmart` retourne des tuiles de lettres (une lettre peut rester vide si la voix ne la cite pas). `EnBalance` est une balance dorée « espéré / réalité » qui penche et fait apparaître l'écart. `EnLoop` transforme une ligne droite en boucle infinie. `EnRoots` fait pousser les racines d'un problème jusqu'à la cause profonde. `EnPolaroid` sort une photo panoramique d'un appareil instantané.
quand: Capsules sur une méthode en étapes, un système de management, le PDCA, la mise en place d'une norme ; toute capsule « premium » qui compte des étapes. Garder la bordure barrière, le métro et les bandeaux.
component: src/huitEtapesQhseMetro/HuitEtapesQhseMetro.tsx
demo: Demo-MoteurHuitCylindres
tags: [étapes, système de management, moteur, pdca, smart, balance, boucle infinie, causes profondes, gps, caméra, semi-réaliste, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `En`), un `id` unique par instance SVG :
- `<EnEngine x y s at lit={[t1, …, t8]} run idle id="…" />`, `<EnKey cx cy at turn id="…" />`
- `<EnRoad y at stops={[[t, libellé, sous-titre, couleur]]} />`, `<EnMarble y at carve text="…" />`, `<EnGps y at id="…" />`
- `<EnSmart y at keys={[[lettre, mot, t | null, couleur]]} />`, `<EnBalance y at l={[t, libellé, couleur]} r={[…]} gap={t} />`
- `<EnLoop y at bend id="…" />`, `<EnRoots y at dig root id="…" />`, `<EnPolaroid y at id="…" />`

## Notes
- Les instants d'allumage des cylindres sont tirés de la voix (annonce de chaque étape).
- Pour les images de contrôle et le rendu, un point d'entrée temporaire n'enregistrant que la composition évite le manque de mémoire.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
