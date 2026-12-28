# SncTikTok — publicité TikTok du suivi des non-conformités — textes de publication

Fichier livré : `snc-tiktok-hd.mp4`, vertical 1080 × 1920, 30 images/s, 450 images (15 s). Il suit à la lettre le prompt fourni : fond #0B1F3A, police Inter Bold, palette #0B1F3A / #22C55E / #EF4444 / #F59E0B / blanc, quatre séquences.

Aucune voix n'a été fournie pour cette vidéo. Les sous-titres mot à mot suivent donc un texte de narration écrit pour l'animation : une voix off peut le lire tel quel plus tard.

Aucune image n'a été générée : les icônes sont dessinées en code. Elles sont génériques : un tableur, une bulle de messagerie, une enveloppe, une feuille. Aucun logo de marque n'est reproduit, seuls les mots « Excel » et « WhatsApp » apparaissent.

**Les quatre séquences**

| Images | Ce qu'on voit |
|---|---|
| 0 – 90 | Les icônes tableur, messagerie, e-mail et papier tombent avec spring() et rebond, à 8 images d'écart, et la caméra tremble à chaque impact. « Tes non-conformités sont perdues dans Excel et WhatsApp ? » s'écrit mot par mot. *Ajouts :* une notification reste sans réponse (« Tu as traité la non-conformité ? »), une cellule du tableur passe au rouge. |
| 90 – 210 | « Sans suivi, voici ce qui arrive : », puis trois cartes glissent depuis la droite, à 8 images d'écart : « Actions jamais suivies », « Retards jamais détectés », « Aucune preuve que ça marche ». Le badge rouge « EN RETARD » pulse, l'aiguille de l'horloge tourne. |
| 210 – 390 | Transition glitch, puis le téléphone avec l'interface SNC :<br>• « NC-2026-0001 » est tapé à la machine ;<br>• les étapes Déclaration > Affectation > Actions > Causes > Vérification > Clôture s'allument puis se cochent ;<br>• le badge « EN COURS » orange devient « EFFICACE » vert, avec une coche tracée et un halo ;<br>• le tableau de bord apparaît : compteurs, jauge du taux de clôture, camembert des statuts, histogramme de gravité. |
| 390 – 450 | Le logo UNIVERSNORMES (`public/logo.png`), puis « Centralisé. Automatisé. Traçable. » mot par mot. « Lien en bio » apparaît avec une flèche qui se trace et rebondit. *Ajout :* « WhatsApp · UNIVERSNORMES », sans numéro. |

**Données du tableau de bord :** elles sont marquées « DONNÉES D'EXEMPLE » et restent cohérentes entre elles :
- 12 ouvertes, dont 3 en retard ;
- 41 clôturées, soit 53 au total ;
- taux de clôture de 77 % ;
- gravité : 30 mineures, 18 majeures, 5 critiques.

À remplacer par tes vrais chiffres avant publication.

**Zones de sécurité :** tout le contenu tient entre y = 150 et y = 1570. Les sous-titres se terminent 20 px au-dessus de la zone basse de 350 px.

**Sons :** aucune musique. Le dossier `public/audio/snc/` contient les trois emplacements demandés :
- `musique.m4a` est silencieux, avec `MUSIQUE_VOLUME = 0` dans le code ;
- `whoosh.wav` sonne à chaque changement de séquence ;
- `ding.wav` sonne quand le badge passe à « EFFICACE » et sur « Lien en bio ».

S'y ajoutent des bruitages discrets du projet (chute, glissement, tic des étapes, frappe) et la signature sonore UNIVERSNORMES à la fin.

**Commande de rendu**
```
npx remotion render src/index.ts SncTikTok out/snc-tiktok.mp4 --codec=h264 --image-format=png --crf=10 --color-space=bt709 --gl=swiftshader
```

## Titre
Tes non-conformités sont perdues dans Excel et WhatsApp ? Centralisé, automatisé, traçable

## Description
Fiches papier, tableurs, e-mails, messages… quand les non-conformités sont dispersées, les actions ne sont jamais suivies, les retards ne sont jamais détectés et il n'y a aucune preuve que les actions marchent. Avec SNC, chaque non-conformité a son identifiant et suit son circuit complet : déclaration, affectation, actions, causes, vérification, clôture, jusqu'à une efficacité vérifiée. Tout se pilote en un coup d'œil sur le tableau de bord. Lien en bio.

## Mots-clés
non-conformités, suivi des non-conformités, actions correctives, efficacité des actions, tableau de bord qualité, QHSE, qualité, amélioration continue, ISO 9001, traçabilité, UNIVERSNORMES

## TikTok et Facebook
**Légende**
Tes non-conformités se perdent entre Excel, WhatsApp et le papier ? 📂❌ Avec SNC : un identifiant, un circuit, une efficacité vérifiée ✅ Lien en bio 👆

**Hashtags**
#QHSE #Qualité #NonConformité #ISO9001 #AméliorationContinue #UNIVERSNORMES
