# Vœux 2027 — motion design vertical

Composition Remotion `Voeux2027` : 1080 × 1920 (9:16), 30 images/s, 1965 images (1 min 05,5).
Tout est dessiné en code (SVG, canvas, CSS). Deux polices de maison de luxe, enregistrées depuis Google Fonts dans `public/voeux-2027/fonts/`, si bien que le rendu ne dépend d'aucun téléchargement :
- Bodoni Moda, une Didone à fort contraste, pour les titres, le millésime et les chiffres, avec de l'italique doré sur les mots forts ;
- Jost, une géométrique de la famille Futura, pour le texte et les capitales très espacées (logo, BONNE ANNÉE).

La voix d'origine est `public/voix-voeux-2027.mp3`. Elle démarre à 6,9 s, juste après le compte à rebours. Il n'y a pas de musique, seulement des bruitages discrets de `public/sfx/`.

## Fichiers

- `Voeux2027.tsx` : la composition, avec une `<Sequence>` par scène et des fondus enchaînés de 0,9 s.
- `fx.tsx` : le ciel étoilé, les feux d'artifice, les particules 2026 → 2027, les confettis et la poussière de lumière.

Tout est calculé à partir du temps, donc chaque image se rend seule.

## Scènes (temps vidéo)

| Scène | Début | Fin | Contenu |
|---|---|---|---|
| 1 | 0,0 | 4,5 | Compte à rebours 5-4-3-2-1, anneau doré, onde de choc, « Dans quelques secondes : 2027 » |
| 2 | 4,5 | 7,8 | Particules dorées qui forment 2026, explosion et flash, puis 2027 qui se reforme avec un second flash |
| 3 | 7,8 | 14,4 | BONNE ANNÉE, « Une année qui se termine… », « Et en QHSE, on sait que rien ne se fait par hasard. » |
| 3 bis | 14,4 | 26,5 | « Cette année encore, nous avons parlé de » : constellation des sujets, ISO 9001 / ISO 14001 version 2026 |
| 4 | 26,5 | 35,05 | « Une idée est revenue sans cesse », « documents » barré, « comportements » en or, quatre pastilles |
| 5 | 35,05 | 37,85 | « Pour 2027, voici nos vœux » sur un casque de chantier, confettis dorés |
| 6 | 37,85 | 52,05 | Quatre vœux (numéro en contour, icône tracée, titre or, phrase, points de progression) |
| 7 | 52,05 | 58,95 | Remerciements, puis « Que 2027 soit une année de progrès durable ! », grand final |
| 8 | 58,95 | 65,5 | BONNE ANNÉE 2027, UNIVERSNORMES, QHSE, slogan |

## Relancer le rendu

Depuis le dossier `video/` :

```bash
npx remotion render src/index.ts Voeux2027 livraisons/voeux-2027-hd.mp4 \
  --codec=h264 --color-space=bt709 --image-format=png --crf=10 --concurrency=3
```

## Images de contrôle (une par scène)

```bash
for f in 36 170 330 620 960 1110 1220 1370 1510 1620 1740 1950; do
  npx remotion still src/index.ts Voeux2027 out/voeux-2027-$f.png --frame=$f
done
```

## Prévisualiser

```bash
npx remotion studio src/index.ts
```

Puis choisir `Voeux2027` dans la liste.
