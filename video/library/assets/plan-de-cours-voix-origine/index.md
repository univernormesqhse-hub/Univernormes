---
name: Plan de cours « Au programme » avec la voix d'origine — juste après la couverture, les annonces de parties de la narratrice sont remontées en sommaire, sans clonage de voix
section: assets
slug: plan-de-cours-voix-origine
description: "Après la couverture, `PpPlanScene` affiche « AU PROGRAMME · 5 PARTIES ». Les cinq cartes numérotées s'allument une à une, pendant que la narratrice annonce chaque partie : ce sont ses propres phrases, découpées dans la vidéo source et remontées dans une nouvelle piste voix. Une partie annoncée passe ensuite à la coche verte. Le contenu démarre ensuite sur une rubalise. Toute la capsule est décalée de P secondes : `shift.py` décale tous les temps décimaux du fichier de scènes, chaînes exclues, et `fix.py` décale les sous-titres. Le même dossier contient aussi `PpVenn` (coactivité), `PpLaw` (Code du travail et fiches d'articles), `PpCount` (compteur 400 h / 12 mois) et `PpZero` (piège du zéro accident, avec ses dangers sous la ligne de flottaison)."
quand: Quand on veut un sommaire parlé après la couverture, sans réenregistrer ni cloner la voix, et que la voix source annonce déjà ses parties.
component: src/planPreventionApresMetro/PlanPreventionApresMetro.tsx
demo: Demo-PlanDeCoursVoixOrigine
tags: [plan de cours, sommaire, au programme, voix d'origine, montage audio, couverture, coactivité, plan de prévention, métro]
---

## Recette
1. Repérer dans `words.json` et `sil.txt` les phrases d'annonce de chaque partie.
2. Construire la piste voix : silence de la couverture (2,6 s), puis chaque extrait avec un fondu de 40 ms et 0,75 s de pause, puis 0,35 s, puis la piste d'origine complète. Noter le décalage P.
3. Dans `fix.py`, placer les mots du plan aux temps du montage et décaler tous les autres mots de P.
4. Écrire les scènes dans les temps d'origine, avec des décimales pour tous les temps et des entiers ou fractions pour le reste, puis lancer `shift.py`.
5. Dans `gen.py`, poser `O = lambda x: round(x + P, 2)` pour GY, HEADS, STATIONS et CUES.

## Notes
- Aucun clonage, aucune synthèse : la voix reste à 100 % celle de la source.
- Bruitages : `SFX_GAIN = 0.25`.
