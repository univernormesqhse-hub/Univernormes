# UNIVERSNORMES QHSE — « Identifier ou évaluer les risques ? » (whiteboard)

Vidéo finale : `out/UNIVERSNORMES_WHITEBOARD.mp4` (1080 × 1920, 30 i/s, 62,5 s, H.264 + AAC, -14 LUFS).

## Sources
- Code : `src/identwb/IdentWb.tsx` (composition Remotion `IdentWhiteboard`, déclarée dans `src/Root.tsx`).
- Narration d'origine : `public/voix-off-identification.m4a` (transcription horodatée : `src/ident/captions.ts`).
- Illustration de l'exemple (atelier, 5 dangers) : `public/responsablehse/07-couleur.png` + tracé `src/responsablehse/07-chemin.json`.
- Logo officiel : `public/promo/logo.png` ; musique : `public/musique-promo.m4a` ; bruitages : `prevention2/Cine` (stylo, soft-whoosh).

## Structure (temps de la voix, + 2 s d'ouverture)
| Séquence | Voix | Contenu |
|---|---|---|
| Ouverture | — | logo, « Identifier ≠ Évaluer », UNIVERSNORMES QHSE |
| A | 0–5,55 s | Identifier ou évaluer ? loupe ≠ balance |
| B | 5,55–11,7 s | Identifier = repérer dangers / situations → dommage |
| C | 11,7–26,6 s | Exemple : atelier dessiné, 5 dangers entourés et numérotés |
| D | 26,6–35,3 s | Évaluer = hiérarchiser : niveaux 12, 8, 9, 16, 6 /16, machine priorité n°1 |
| E | 35,3–43,6 s | Machine : probabilité 4 × gravité 4 = criticité 16/16, matrice 4 × 4 |
| F | 43,6–52,4 s | Résumé : 1 Identifier / 2 Évaluer |
| G | 52,4–55,6 s | Règle d'or : on identifie d'abord, puis on évalue |
| Conclusion | 55,6–60,4 s | logo, slogan, services |

## Modifier et régénérer
- Textes, couleurs (`C`), instants : directement dans `IdentWb.tsx` (chaque élément a un `at` en secondes, temps local à la séquence).
- `Trace` dessine un chemin SVG (stroke-dashoffset) avec la main qui suit la pointe ; `Ecrit` écrit un texte à la main
  (`*mot*` = couleur d'accent) ; `Effaceur` termine chaque séquence.
- Aperçu : `npx remotion studio` ; rendu : `npm run render:identwb`.
