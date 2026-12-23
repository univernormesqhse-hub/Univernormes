---
name: Modèle épuré — habillage réutilisable (police Caladea, bordure barrière, logo + PDCA, roues de Deming, iris de Deming, couverture en biais)
section: assets
slug: modele-epure-habillage
description: "Module partagé `src/epModel/EpModel.tsx` qui pose le modèle UNIVERSNORMES récent sur n'importe quel montage : `CAMBRIA_CSS` + `className=\"cambria\"` imposent la police Cambria / Caladea à tout le texte (même aux composants qui fixent une autre police), `HazardFrame` la bordure barrière jaune et noire, `ModelHeader` le logo centré et le panneau PDCA (étapes à des temps donnés, pulsation au changement), `EpCorners` les deux roues de Deming qui tournent dans les coins, `DemingTransition` l'iris de Deming (numéro + titre de partie, numéro vide = logo, bruitages inclus), `CoverWipe` la couverture effacée en biais de 0,55 à 1,15 s. Exemple complet : un ancien montage (`src/guideiso`) repris tel quel dans un `<Sequence from={-décalage}>`, fond blanc à la place de son décor, titres décalés sous l'en-tête."
quand: Quand on demande d'appliquer « mon modèle récent » (fond, police, habillage, transitions) à une capsule déjà montée, ou pour démarrer une nouvelle capsule dans ce style.
component: src/epModel/EpModel.tsx
demo: Demo-ModeleEpure
tags: [modèle épuré, habillage, Caladea, Cambria, bordure barrière, PDCA, roues de Deming, iris de Deming, couverture, réutilisation de montage]
---

## Utilisation
```tsx
<AbsoluteFill className="cambria" style={{background: '#fff', fontFamily: SERIF}}>
  <style>{CAMBRIA_CSS}</style>
  <Sequence from={-Math.round(D * 30)} layout="none"><AncienMontage /></Sequence>
  <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={fin} /></AbsoluteFill>
  <ModelHeader pdca={[[0, 0], [t2, 1], [t3, 2]]} logoAt={0} pdcaAt={2} outroAt={fin} />
  <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={[[t, '02', 'ISO 9001', '', 1], [fin, '', '', '', -1]]} /></AbsoluteFill>
  <CoverWipe>{/* contenu de la couverture */}</CoverWipe>
  <HazardFrame />
</AbsoluteFill>
```
La voix d'origine se cale avec `<Sequence from={30}><Audio src=… trimBefore={début * 30} /></Sequence>` (voix juste après la couverture).
