---
name: Capsule étrangère reprise en français dans le modèle épuré — blocs 3D de sigles, cubes de lettres qui se réordonnent, tableau comparatif qui se remplit, objets réels détourés
section: assets
slug: sigles-qhse-epure
description: "Reprise scène par scène d'une vidéo indonésienne (K3 / HSE / SHE / EHS) sur une voix française fournie, dans le modèle UNIVERSNORMES épuré (fond blanc, Cambria / Caladea, bordure barrière, logo + PDCA, roues de Deming, iris de Deming). Briques réutilisables : `Block` (bloc 3D en SVG — face, dessus, côté, texte italique gras, halo coloré), `HookBlocks` (4 blocs qui tombent un par un avec rebond et écrasement, mise en avant d'un bloc), `LetterCube` (lettre S / H / E en cube avec son objet au-dessus ; permutation en arc pour montrer un changement de priorité), `Obj` (objet réel détouré, repli automatique sur un pictogramme Fluent tant que l'image manque), `Disc`, `WideCard`, `Tile`, `Pill` / `PillAt`, `Ring` (anneau qui se trace), `Check`, `Ribbon` (bandeau rouge qui se déroule), `Tower` (immeuble SVG dont les fenêtres s'allument), `Skyline` (silhouette industrielle pâle), `Drips` (gouttes qui tombent d'une fissure), tableau comparatif 4 colonnes × 3 lignes qui se remplit cellule par cellule au mot puis rétrécit pour laisser converger les colonnes vers un écusson."
quand: Quand on demande de « reprendre exactement le même montage » d'une vidéo dans une autre langue avec une voix fournie ; pour toute capsule « plusieurs sigles / appellations comparées » avec tableau de synthèse.
component: src/siglesQhseEpure/SiglesQhseEpure.tsx
demo: Demo-SiglesQhseEpure
tags: [modèle épuré, sigles, SST, HSE, SHE, EHS, blocs 3D, tableau comparatif, cubes de lettres, objets réels, iris de Deming, voix fournie, ElevenLabs]
---

## Utilisation
Les scènes sont écrites en temps de la voix (`useS() = useT() - P`, P = 1,0 s après la couverture).
`<Block l="HSE" c={C_HSE} w={300} h={170} glow={0.6} />` — palettes `C_SST`, `C_HSE`, `C_SHE`, `C_EHS`, `C_H`.
`<HookBlocks base={0} at={[0.06, 1.12, 2.22, 3.33]} dim={d} focus={0} />` — chute au mot de chaque sigle.
`<LetterCube l="S" w={170} glow={g} />` — la permutation se fait en interpolant `x` avec un arc `Math.sin(sw * Math.PI)`.
`<Obj n="raffinerie" size={660} />` — ajouter le nom à `OBJ` quand l'image réelle arrive (`public/sigles-qhse-epure/objets/<nom>.png`), sinon repli `FB[nom]` dans `public/fluent/`.
Tableau : `COLS` (sigle, palette, ancre, 3 cellules `{t, at, ic}`) et `ROWS` (libellé, ancre, y, hauteur).
Correction ponctuelle de la voix : génération ElevenLabs de la même voix, puis greffe du seul mot fautif (fondus de 6 ms, gain ajusté), sans décaler le minutage.
