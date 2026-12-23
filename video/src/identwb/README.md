# UNIVERSNORMES QHSE — « Identifier ou évaluer les risques ? » (whiteboard)

Vidéo finale : `out/UNIVERSNORMES_WHITEBOARD.mp4` (1080 × 1920, 30 i/s, ≈ 66,6 s, H.264 + AAC, -14 LUFS).

## Sources
- Code : `src/identwb/IdentWb.tsx` (composition Remotion `IdentWhiteboard`, déclarée dans `src/Root.tsx`).
- Narration d'origine : `public/voix-off-identification.m4a`, ralentie à 90 % (timbre conservé) dans `public/identwb/voix-90.m4a` :
  `ffmpeg -i public/voix-off-identification.m4a -af atempo=0.9 -c:a aac -b:a 192k public/identwb/voix-90.m4a`
  (transcription horodatée de la voix d'origine : `src/ident/captions.ts` ; dans le code, `v(x)` convertit un instant d'origine).
- Polices manuscrites : `public/fonts/PermanentMarker.woff2` (titres, mots-clés) et `public/fonts/Kalam-Bold.woff2` (texte), licences Apache 2.0 / OFL.
- Illustration de l'exemple (atelier, 5 dangers) : `public/responsablehse/07-couleur.png` + tracé `src/responsablehse/07-chemin.json`.
- Logo officiel : `public/promo/logo.png` ; musique : `public/musique-promo.m4a` ; bruitages : `prevention2/Cine` (stylo, soft-whoosh).

## Structure (temps de la voix d'origine ; × 1/0,9 dans la vidéo ; couverture 0,9 s balayée au début de la voix)
| Séquence | Voix | Contenu |
|---|---|---|
| Couverture | 0–0,9 s | logo, « Identifier ≠ Évaluer », UNIVERSNORMES QHSE |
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
- Une seule main par séquence : `FileMain` met en file chaque tracé (`q.t`) et chaque texte (`q.e`) ; la main glisse
  d'un élément au suivant et sort du cadre pendant les pauses (`MainUnique`). Si une séquence déborde, le rendu s'arrête
  avec le message « la main déborde » : réduire le texte ou augmenter la vitesse (`vitesse`, en tailles de police / s).
- `Trace` dessine un chemin SVG (stroke-dashoffset) ; `Ecrit` affiche le texte lettre à lettre selon son plan
  (`*mot*` = mot-clé au feutre, couleur d'accent) ; `Effaceur` termine chaque séquence.
- Aperçu : `npx remotion studio` ; rendu : `npm run render:identwb`.
