---
name: Le permis de dépôtage — capsule métro 2D (5 min 50), musique de fond retirée, camion-citerne, cuve qui déborde, raccord qui fuit, mélange qui explose, règle des trois sources, sans particules
section: assets
slug: permis-depotage
description: Capsule verticale 1080 × 1920 sur une voix d'origine dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée. Habillage papier + ligne de métro à 12 stations, transitions gyrophare + carillon, rubalise, sans particules ni musique. Briques - `DqDepot` (camion-citerne qui arrive, flexible qui se raccorde, liquide qui circule, cuve qui se remplit), `DqOverflow` (cuve qui dépasse la ligne MAX, alarme, coulures, flaque), `DqLeak` (bride boulonnée, joint fatigué, boulon desserré, gouttes qui s'accélèrent), `DqReact` (produit versé sur un reste incompatible, bulles, manomètre, explosion, nuage toxique), `DqDomino` (cinq défaillances qui s'allument puis tombent en chaîne), `DqVs` (« formulaire » contre « outil »), `DqSeven` (sept sections numérotées), `DqButton` (bouton DÉMARRER pressé), `DqArch` (clé de voûte qui tombe), `DqThree` (trois sources reliées à un verdict feu vert / STOP), `DqPilot` (cerveau en pilote automatique), `DqShield` (paperasse qui devient bouclier), `DqPermit` (permis qui se remplit), `DqRules` (cinq règles), `DqBig`.
quand: Capsule sur le dépôtage, le déchargement de citernes, le transfert de liquides ou de gaz, les permis de travail, les produits incompatibles, la double / triple vérification, le facteur humain et la routine ; toute chaîne de défaillances.
component: src/permisDepotageMetro/PermisDepotageMetro.tsx
demo: Demo-PermisDepotageMetro
tags: [dépôtage, citerne, cuve, transfert, permis de travail, débordement, fuite, réaction chimique, incompatibilité, trois sources, routine, facteur humain, séparation de sources, sans musique, sans particules, métro, gyrophare, 2D]
---

## Utilisation
Composition `PermisDepotageMetro`. `DqDepot` : {y, at, hose, flow: [a, b], fill?: [a, b, de, à], c?, out?}. `DqOverflow` : {y, at, rise: [a, b], spill, floor}. `DqLeak` : {y, at, wobble, loose, leak, fast, big}. `DqReact` : {y, at, pour, rest, boil, press, boom, gas}. `DqDomino` : `items` = [libellé, icône, instant], `fall`. `DqThree` : `items` = [libellé, icône, instant], `ok`, `diff`, `stop`. Seuls les chiffres prononcés sont affichés (40 ans, cinq, 5 à 10 minutes, 7 étapes, 100 %, 3, 5 règles).
