# Moteur « whiteboard premium » UNIVERSNORMES QHSE

Modèle de « Identifier ou évaluer les risques ? » (`src/identwb`), réutilisable pour toute capsule tableau blanc.

- `Premium.tsx` : palette `C`, main unique (`FileMain` + `MainUnique`), écriture au feutre (`planifier`, `Ecrit` :
  Permanent Marker pour titres et `*mots-clés*`, Kalam pour le texte), tracés SVG (`Trace`), gomme (`Effaceur`),
  couverture courte (`CouverturePremium`), habillage (`Signature`, `Texture`).
- `CapsulePremium.tsx` : capsule complète à partir des données `DonneesCapsule` d'une capsule tableau blanc
  (titre, lignes, illustration NN par temps) + options (voix ralentie, facteur `r`, durée de couverture).
  La vitesse d'écriture et la durée du tracé s'adaptent à chaque temps ; un temps trop court reste sans illustration.

## Vidéos
| Vidéo | Composition | Voix | Sortie |
|---|---|---|---|
| Identifier ou évaluer | `IdentWhiteboard` (`src/identwb`) | 90 % | `out/UNIVERSNORMES_WHITEBOARD.mp4` |
| C'est quoi le QHSE ? | `QhseWhiteboard` (`src/qhsewb`) | 88 % | `out/UNIVERSNORMES_WHITEBOARD_QHSE.mp4` |

## Nouvelle vidéo au même modèle
1. Voix ralentie : `ffmpeg -i public/<dossier>/voix.m4a -af atempo=0.88 -c:a aac -b:a 192k public/<dossier>/voix-88.m4a`
2. Copier `src/qhsewb/QhseWb.tsx`, pointer vers les données de la capsule et la voix, déclarer la composition dans `Root.tsx`.
3. Rendu : `npm run render:<nom>` (puis loudnorm -14 LUFS comme pour les autres capsules).
