---
name: Kit motion dynamique épuré — 18 techniques (mots qui claquent, décodage, lamelles, mise au point, carrousel 3D, odomètre, recherche, conversation, mot-photo, parcours caméra…)
section: assets
slug: kit-motion-dynamique
description: "Kit de techniques de montage très dynamiques, toutes pilotées par le temps de la voix, en style épuré (fond blanc, cartes à ombres douces). `TbSlam` fait claquer des mots depuis la profondeur (flou, secousse, surligneur), `TbDecode` décode un texte lettre par lettre, `TbSlices` fait coulisser une photo en lamelles, `TbFocus` fait la mise au point avec réticule et étiquette, `TbCarousel` est un carrousel 3D de photos qui tourne au mot (reflet au sol, légende de face), `TbOdo` un compteur à rouleaux, `TbSearch` une barre de recherche qui tape, trouve et s'ouvre en carte, `TbFlipGrid` des cartes face cachée, `TbChat` une conversation (bulles, « … » sans réponse), `TbWordPhoto` un mot géant rempli d'une photo qui s'échappe en carte, `TbPath` un parcours suivi par la caméra, `TbTimer` un chronomètre, `TbTicker` des bandeaux défilants, `TbSwipe` une pile de cartes balayées, `TbVersus` un comparatif qui s'affronte, `TbZoomThrough` un zoom à travers la scène, `TbMarker` un feutre, `TbBurst` un éclat de particules."
quand: Dès qu'une capsule doit être très rythmée — liste d'erreurs, comparaison avant / après, méthode en étapes, dialogue, chiffre clé, citation, conclusion émotionnelle.
component: src/toolboxDynamiqueMetro/ToolboxDynamiqueMetro.tsx
demo: Demo-KitMotionDynamique
tags: [dynamique, kinetic, décodage, lamelles, mise au point, carrousel 3D, odomètre, recherche, chat, parcours, chronomètre, swipe, épuré]
---

## Utilisation
`<TbSlam y={620} words={[['Perte', t1], ['de', t2], ['temps', t3, couleur]]} fs={96} />`
`<TbDecode y={600} at={t} text="UN TRUC QUI CLOCHE" pill={rouge} />`
`<TbSlices src="photo.jpg" x={90} y={720} w={900} h={480} at={t} label="…" sub="…" />`
`<TbFocus src="photo.jpg" … at={t} focus={tNet} px={1 / 2} py={3 / 5} tag="…" />`
`<TbCarousel y={560} at={t} steps={[t1, t2, …]} items={[[photo, légende], …]} />`
`<TbOdo x={540} y={590} at={t} value={1989} pad={4} />`
`<TbSearch y={580} at={t} query="…" results={[…]} found={1} foundAt={t} open={t} title="…" desc="…" />`
`<TbChat y={720} msgs={[['b', 'texte', t]]} pending={['a', t]} />`
`<TbPath y={560} nodes={[[libellé, icône, t], …]} />`
Dans les scènes, les décimales qui ne sont pas des temps s'écrivent en fraction (`px={1 / 2}`, `dur={6 / 5}`) pour que le décalage automatique des temps ne les modifie pas.
