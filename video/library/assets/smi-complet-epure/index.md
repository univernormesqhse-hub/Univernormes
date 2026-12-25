---
name: Capsule longue « système de management intégré » dans le modèle épuré — trois domaines colorés + SMI, maison aux trois pièces, cabanes cloisonnées, engrenages, temple à trois piliers, 5 étapes numérotées, roue PDCA, structure commune ISO, tableau de bord de voiture
section: assets
slug: smi-complet-epure
description: "Capsule de 10 min 41 montée sur une voix fournie (10 min 13), avec les techniques de « méthodes risques épuré » et de « fonctions QHSE » (copies adaptées de `kit.tsx` et `old.tsx`). Un domaine = une couleur et un insigne (`DOM`, `Insigne`, `DmLabel` : qualité bleu, santé-sécurité orange, environnement vert, SMI bleu marine et or ; insigne dessiné en SVG tant que l'image manque). Briques de la capsule : `PartHero` (grand numéro rempli de photo + « PARTIE n » + titre + cartes clés), `StepHead` (numéro d'étape rempli de photo + « ÉTAPE n / 5 » + titre), `PopI` / `Row` (éléments qui poppent dans une rangée flex sans décaler la mise en page), `RevealLine`, `CheckPill`, `IsoCard` (tuile ISO 9001 / 14001 / 45001 avec insigne), convergence de trois insignes vers l'insigne SMI, liens tracés entre trois tuiles vers un nœud central, flèches d'une photo vers trois conséquences, roadmap de 5 pastilles, nœud « ACTION » à 4 rayons (responsabilités, ressources, délais, indicateurs), grille de 7 processus harmonisables cochés, roue PDCA dont chaque quart s'allume au mot prononcé, tableau de la structure commune (chapitres 4 à 10 cochés dans trois colonnes, lignes intégrables en or), exigences propres à chaque norme, sondage « Et vous ? » à deux choix. Éléments repris : métro 7 stations, bandeaux ISO + preuve à garder, sous-titres à mot-clé, barre de progression, caméra, fuites de lumière, néon, mots-chocs, sur le terrain, fiche réflexe « Mettre en place un SMI », mini-quiz, extinction cathodique. Images : 35 illustrations réelles fournies (`public/smi-complet-epure/`), repli automatique sur le stock (`HAVE`, `STOCK`, `FB`)."
quand: Capsule longue sur un système de management, une démarche en étapes, l'intégration QSE / QHSE, la comparaison de normes ISO ; dès qu'il faut une couleur et un insigne par domaine et des en-têtes de partie et d'étape numérotés.
component: src/smiCompletEpure/SmiCompletEpure.tsx
demo: Demo-SmiCompletEpure
tags: [modèle épuré, SMI, système de management intégré, QSE, ISO 9001, ISO 14001, ISO 45001, structure commune, PDCA, étapes, insignes, iris de Deming, voix fournie]
---

## Utilisation
Les scènes sont écrites en temps de la voix (`useS() = useT() - P`, P = 1,0 s après la couverture).
`DOM.q / DOM.s / DOM.e / DOM.smi` donnent couleur, couleur foncée, teinte claire, nom, insigne, pictogramme de repli et numéro de norme.
`<PartHero num="02" a={229.45} b={237.9} title="Comment mettre en place un SMI ?" hl={{Comment: SC}} c={SC} photo="scene-services" keys={[['…', 234.7, 'compas']]} />` ouvre une partie.
`<StepHead n={3} at={299.8} title="La planification" hl={{planification: GOLD}} c={GOLD} photo="photo-planification" />` ouvre une étape.
Images fournies : les déposer dans `public/smi-complet-epure/{personnages,insignes,objets,photos}/` puis ajouter leur nom à `HAVE` (`kit.tsx`).
Bruitages : relancer le script de génération de `cues.ts` après avoir modifié des temps d'apparition.
