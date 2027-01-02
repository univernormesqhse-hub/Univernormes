# Détourer une personne dans un clip et la poser dans une scène en volume

Méthode utilisée pour la capsule « Le permis de feu » (`src/permisFeuVisite/PosteFeu3D.tsx`, composant `Cutout`).

1. **Détourage** (sur le processeur, environ 1 min pour un clip de 5 s) :
   `npx -y hyperframes@latest remove-background clip.mp4 -o clip.mov --device=cpu`
   (ProRes 4444 avec transparence, modèle u2net_human_seg).
2. **Images** : `ffmpeg -i clip.mov seq/f%03d.png`
3. **Isoler la personne** : `python3 sprite.py seq iso 1 121 x0 y0 x1 y1 1 largest "ex0,ey0,ex1,ey1;…"`
   - le cadre `x0 y0 x1 y1` retire aussi les incrustations du clip (coins) ;
   - `largest` garde la plus grande silhouette ;
   - les rectangles effacent ce qui la touche (autre personne, tuyau, objet), en coordonnées du clip.
4. **Taille constante, pieds au sol** : `python3 norm.py iso spr 480 340 560 20`
   (hauteur de la personne en px, largeur et hauteur de l'image, marge sous les pieds ; `meta.json` donne l'échelle et le décalage par image).
5. Copier `spr/f*.webp` dans `public/<capsule>/persos/<nom>/`, puis déclarer la séquence dans `SP` (`W`, `H`, `ax`, `ay` = point des pieds, `k` = mètres par pixel).

**Pieds** : vérifier le bas de chaque silhouette avant de l'utiliser. Si le clip ne montre pas les pieds (cachés par un objet, coupés par le bord de l'image), les cacher dans la scène derrière un objet réel du décor (bac, pile de profilés, établi, palette), ou cadrer sous un bandeau. Jamais de jambe coupée net ni de chaussure floue à l'image.

Dépendances Python : numpy, scipy, Pillow.
