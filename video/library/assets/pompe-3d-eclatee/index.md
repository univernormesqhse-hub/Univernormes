---
name: Séquence 3D « objet technique » — la pompe industrielle construite en three.js, montée pièce par pièce, mise en marche avec flux, redressée et éclatée à la verticale, puis remontée ; étiquettes 2D reliées aux pièces par projection de la caméra
section: assets
slug: pompe-3d-eclatee
description: "Séquence 3D validée par l'utilisateur (« exactement comme celui-ci ») : modèle de toute séquence 3D des capsules. Scène `ThreeCanvas` 1080 × 1920 : tonalité neutre, ombres douces PCF, reflets métal par `RoomEnvironment` + `PMREMGenerator` ; décor d'atelier (sol béton à dalles en texture procédurale, marquage au sol jaune et noir, cônes, mur cylindrique dégradé) ; lumière principale avec ombres + ciel/sol + contre-jour. Objet modélisé en primitives (`CylX`, `CylY`, `Box`, `BoltsX`, tores, cônes) avec matériaux peinture bleue vernie, gris moteur, acier, bronze, jaune carter, caoutchouc. `PARTS` : chaque pièce a son temps d'arrivée (`at`), sa direction d'arrivée (`from`, rebond `back`), son écart dans la vue éclatée (`ex`, `exz`), un point d'ancrage d'étiquette et un côté. Caméra en orbite pilotée par le temps (`camAt` : rayon, azimut, élévation, cible) appliquée dans le canevas (`CameraRig`) et recopiée hors canevas (`useProj`) pour projeter les ancrages 3D en pixels : `Label` = pastille + trait + point, bornée au cadre. Phases : montage (compteur « pièce n / 9 »), mise en marche (rotation de l'arbre, de l'accouplement et de la roue, flèches de flux en cônes émissifs d'aspiration et de refoulement), redressement à 90° (le format vertical est rempli) et éclatement le long de l'axe, remontée. Sous-titre phrase + mot-clé, bordure barrière, logo, bruitages discrets. Rendu : environ 6 min pour 15 s (450 images, `--concurrency=3`)."
quand: Dès qu'une capsule présente un équipement, une machine, un outil ou un dispositif (pompe, scie, extincteur, vanne, armoire électrique, échafaudage, EPI…) — séquence 3D de 15 à 60 s dans la partie « schéma » : montage, fonctionnement, vue éclatée, étiquettes.
component: src/testPompe3D/TestPompe3D.tsx
demo: Demo-TestPompe3D
tags: [3D, three.js, vue éclatée, montage pièce par pièce, étiquettes reliées, caméra en orbite, pompe, machine, schéma technique, atelier, ombres, reflets métal]
---

## Utilisation
Partir de `src/testPompe3D/TestPompe3D.tsx` : remplacer `PARTS` par les pièces de l'objet du sujet (coordonnées dans le repère de l'objet, axe X, socle à y = 0), régler les temps (`T_RUN`, `T_UP`, `T_EXP`, `T_BACK`, `T_END`) sur la voix, puis les clés de caméra dans `camAt`.
Dans une capsule : rendre la scène à l'intérieur d'une `Sequence` ou d'une scène `Sc`, en passant le temps de la voix à la place de `frame / 30`.
Étiquettes : `toWorld(t, ancrage, ex, exz)` puis `useProj(t)` donnent la position à l'écran ; `<Label x y side o>`.
Rendu : `--concurrency=3` ; compter environ 25 s de calcul par seconde de 3D.
