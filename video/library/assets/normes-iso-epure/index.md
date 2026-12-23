---
name: Capsule existante remontée dans le modèle épuré — tuiles ISO, cartes à barres, pile de papiers, triangle de synthèse
section: assets
slug: normes-iso-epure
description: "Reconstruction à l'identique d'une capsule déjà montée (« Le vrai rôle des grandes normes ISO ») dans le modèle UNIVERSNORMES récent : fond blanc uni, police Cambria / Caladea partout, bordure barrière, logo + panneau PDCA, roues de Deming dans les coins, transitions « Iris de Deming » (variante logo pour la fin). Briques réutilisables : `KTitle` (sur-titre vert + titre qui sort d'un masque mot par mot, mots verts ou gris, trait vert), `IsoTile` (tuile ISO 9001 / 14001 / 45001 avec reflet, passage du gris à la couleur), `BarCard` (carte à 4 barres qui poussent, tendance ↗ ou ↘, dernière barre colorée), `Sheet` (feuilles qui tombent en pile puis se répartissent en 3 piles), `PhotoCard` (photo réelle qui sort du flou, légende, pastille), `PillCaptions` (pastille marine, mot prononcé en vert, mots à venir atténués), triangle de synthèse qui se colore au mot."
quand: Quand on demande de garder le montage d'une vidéo déjà faite mais de lui appliquer le modèle récent (fond, police, habillage, transitions) ; pour toute capsule « 3 normes / 3 piliers » avec tuiles, graphiques à barres et synthèse en triangle.
component: src/normesIsoEpure/NormesIsoEpure.tsx
demo: Demo-NormesIsoEpure
tags: [modèle épuré, tuiles ISO, ISO 9001, ISO 14001, ISO 45001, graphiques à barres, triangle, pile de papiers, iris de Deming, Caladea, sous-titres pastille]
---

## Utilisation
Les scènes sont écrites en temps de la vidéo d'origine (`useS() = useT() - SH`) ; la sortie est décalée de `SH` (couverture puis voix).
`<KTitle at={t} k="ISO 9001 · MESURE" lines={[[['La', 0], ['satisfaction', 1], ['globale', 0]]]} />` (0 marine, 1 vert, 2 gris)
`<IsoTile n="14001" sub="Environnement" bg={GR} s={460} sheen={t} grey={1 - p} />`
`<BarCard at={t} x={90} y={820} l="Défauts" Icon={TriangleAlert} acc={NV2} vals={[1, 0.72, 0.5, 0.2]} />`
`<PhotoCard at={t} src="tirant/harnais-dos.jpg" x={90} y={640} w={900} h={590} label="…" />`
Transitions : `IRIS = [[o(ancre), '02', 'ISO 9001', '', quart], …, [o(fin), '', '', '', -1]]` — un numéro vide affiche le logo.
