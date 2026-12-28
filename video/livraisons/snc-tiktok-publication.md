# SncTikTok — publicité TikTok du SNC QHSE — textes de publication

Fichier livré : `snc-tiktok-hd.mp4`, vertical 1080 × 1920, 30 images/s, 45 s, calé sur la voix off fournie (41 s, 28 décembre). Il remplace la première version muette de 15 s : avec la voix, la durée suit la voix au lieu des 450 images.

Le style du prompt est conservé :
- fond #0B1F3A ;
- police Inter Bold ;
- couleurs #0B1F3A / #22C55E / #EF4444 / #F59E0B / blanc ;
- quatre séquences ;
- les grands titres utilisent le composant `TitrePrincipal` fourni : mot par mot, avec « Excel » et « WhatsApp » en rouge.

Aucune image n'a été générée : les icônes sont dessinées en code et restent génériques (aucun logo de marque reproduit).

**Ce qu'on voit, phrase par phrase**

| Ce que dit la voix | Ce qu'on voit |
|---|---|
| SNC QHSE. | « SNC QHSE » mot par mot, « Suivi des non-conformités » |
| Ne subissez plus vos non-conformités. Maîtrisez-les. | des fiches « NC » rouges tombent en vrac, puis se rangent en ligne, passent au vert et se cochent ; « Maîtrisez-les. » en vert |
| Non-conformités perdues dans Excel, e-mail et WhatsApp. | les icônes tableur, e-mail, messagerie et papier tombent au mot près, avec spring(), rebond et tremblement ; une notification reste sans réponse, une cellule du tableur passe au rouge |
| Action décidée mais jamais suivie. Et aucune certitude que le problème est réellement réglé. | les trois cartes glissent depuis la droite à 8 images d'écart ; la carte dont parle la voix s'allume ; le badge « EN RETARD » pulse |
| Avec le SNC d'UNIVERSNORMES QHSE, tout est centralisé. | transition glitch, le téléphone monte ; les quatre icônes de l'accroche convergent dans l'appli : « Tout est centralisé » |
| Déclaration en quelques clics. | « NC-2026-0001 » est tapé à la machine, deux tapotements, l'étape Déclaration s'allume |
| Responsable et échéance affectés. | les cases Responsable et Échéance se remplissent en vert, l'étape Affectation s'allume |
| Rappel automatique, analyse des causes, vérification de l'efficacité avant clôture. | une notification « Rappel automatique » descend ; les étapes Actions, Causes et Vérification s'allument une à une ; le badge orange devient « EFFICACE » vert avec une coche tracée ; Clôture se coche |
| Le tout suivi sur un tableau de bord. | le tableau de bord monte : compteurs, jauge du taux de clôture, camembert des statuts, histogramme de gravité |
| SNC QHSE, centralisé, automatisé, traçable. UNIVERSNORMES QHSE, des normes aujourd'hui, un avenir durable demain. | logo, « SNC QHSE », « Centralisé. Automatisé. Traçable. » au mot près, « Lien en bio » avec une flèche, le slogan mot par mot, WhatsApp · UNIVERSNORMES |

**Données du tableau de bord :** elles sont marquées « DONNÉES D'EXEMPLE » et cohérentes entre elles :
- 12 ouvertes, dont 3 en retard ;
- 41 clôturées, 77 % de taux de clôture ;
- gravité : 30 mineures, 18 majeures, 5 critiques.

À remplacer par tes vrais chiffres avant publication.

**Zones de sécurité :** le contenu tient entre y = 150 et y = 1570. Les sous-titres mot à mot, mot courant surligné en vert, se terminent au-dessus des 350 px du bas.

**Sons :** la voix d'origine, aucune musique, des bruitages discrets. Dans `public/audio/snc/` :
- `musique.m4a` est silencieux, réglé à `MUSIQUE_VOLUME = 0` ;
- `whoosh.wav` marque les changements de séquence ;
- `ding.wav` sonne sur « EFFICACE » et « Lien en bio ».

La signature sonore UNIVERSNORMES clôt la vidéo.

**Commande de rendu**
```
npx remotion render src/index.ts SncTikTok out/snc-tiktok.mp4 --codec=h264 --image-format=png --crf=10 --color-space=bt709 --gl=swiftshader
```

## Titre
Ne subissez plus vos non-conformités : SNC QHSE, centralisé, automatisé, traçable

## Description
Non-conformités perdues dans Excel, e-mail et WhatsApp. Action décidée mais jamais suivie. Et aucune certitude que le problème est réellement réglé.

Avec le SNC d'UNIVERSNORMES QHSE, tout est centralisé :
- déclaration en quelques clics ;
- responsable et échéance affectés ;
- rappel automatique ;
- analyse des causes ;
- vérification de l'efficacité avant clôture.

Le tout suivi sur un tableau de bord.

SNC QHSE : centralisé, automatisé, traçable. UNIVERSNORMES QHSE, des normes aujourd'hui, un avenir durable demain. Lien en bio.

## Mots-clés
non-conformités, suivi des non-conformités, SNC, actions correctives, efficacité des actions, analyse des causes, tableau de bord qualité, QHSE, qualité, amélioration continue, ISO 9001, traçabilité, UNIVERSNORMES

## TikTok et Facebook
**Légende**
Tes non-conformités se perdent entre Excel, e-mail et WhatsApp ? 📂❌ Avec SNC QHSE : déclaration en quelques clics, rappels automatiques, efficacité vérifiée ✅ Lien en bio 👆

**Hashtags**
#QHSE #Qualité #NonConformité #ISO9001 #AméliorationContinue #UNIVERSNORMES
