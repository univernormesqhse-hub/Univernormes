---
name: Tableau comparatif photo calé sur la voix — deux colonnes à en-tête photo, critères numérotés qui s'allument, cellules qui se remplissent au moment où la voix les dit
section: assets
slug: tableau-comparatif-photo
description: `IaTable` compare deux démarches (ici inspection et audit) sur fond studio blanc. Deux en-têtes photo avec icône, puis des lignes de critères numérotés (« 1 / 5 Objectif »…) : le critère s'allume quand la voix l'annonce, puis la cellule de gauche et celle de droite se remplissent chacune au moment exact où la voix les décrit, avec un liseré de couleur ; la ligne courante est mise en avant.
quand: Toute capsule « A ou B : quelle différence ? » (audit / inspection, danger / risque, procédure / instruction…), ou un comparatif en plusieurs critères. Garder la bordure barrière, le métro et les bandeaux.
component: src/inspectionAuditEnvMetro/InspectionAuditEnvMetro.tsx
demo: Demo-TableauComparatifPhoto
tags: [comparatif, différences, tableau, audit, inspection, photo, calé sur la voix, métro]
---

## Utilisation
Composant interne à la capsule (préfixe `Ia`) :
- `<IaTable y at rows={[[tCritère, 'Objectif', tGauche, 'texte gauche', tDroite, 'texte droite'], …]} />`
- les photos et titres des deux en-têtes sont dans le composant (à adapter par capsule).

## Notes
- Cinq lignes au maximum entre y 470 et y 1290 ; éviter la poussée de caméra (`push={0}`) pour ne pas toucher les bords.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
