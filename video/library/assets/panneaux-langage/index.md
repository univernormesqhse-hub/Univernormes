---
name: Le langage des panneaux de sécurité — capsule métro 2D (5 min 35), musique de fond retirée, panneaux dessinés qui se tracent, grammaire formes et couleurs, sans particules
section: assets
slug: panneaux-langage
description: Capsule verticale 1080 × 1920 sur une voix d'origine dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée. Habillage papier + ligne de métro à 12 stations, transitions gyrophare + carillon, sans particules ni musique. Briques - `PkSign` (panneau dessiné interdiction / obligation / avertissement / sauvetage / incendie / SGH, contour qui se trace, barre d'interdiction animée, clignotement optionnel), `PkRule` (ligne de grammaire forme + couleur + sens), `PkRunner` (panneau de sortie vert avec bonhomme qui court), `PkDates` (frise d'années), `PkCount` (compteur prononcé), `PkNeq` (signe différent entre deux panneaux).
quand: Capsule sur la signalisation de sécurité, ISO 7010, pictogrammes SGH / CLP, formes et couleurs de sécurité, consignes visuelles, issues de secours ; toute explication « forme + couleur = sens ».
component: src/panneauxLangageMetro/PanneauxLangageMetro.tsx
demo: Demo-PanneauxLangageMetro
tags: [sécurité, signalisation, panneaux, pictogrammes, ISO 7010, SGH, CLP, interdiction, obligation, avertissement, sauvetage, incendie, séparation de sources, sans musique, sans particules, métro, gyrophare, 2D]
---

## Utilisation
Composition `PanneauxLangageMetro`. `PkSign` : {x, y, s, at, k: 'ban'|'must'|'warn'|'safe'|'fire'|'ghs', ic, l?, out?, flash?: [a, b]}. `PkRule` : {y, at, k, ic, l, sub, c}. `PkDates` : `items` = [année, libellé, instant]. `PkCount` : {y, at, n, pre, sub, c}. Seuls les années et chiffres prononcés sont affichés (1979, 1982, 1987, ISO 7010, 5 familles, plus de 79 pays).
