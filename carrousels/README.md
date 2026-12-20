# Carrousels UNIVERSNORMES

Gabarit de marque pour les carrousels LinkedIn, Instagram et Facebook (1080 × 1350, format 4:5).
Il reprend la charte de la brochure : logo, marine #0A2669, vert #00A078, polices Manrope, Source Sans 3 et IBM Plex Sans.

## Produire un carrousel

```bash
node carrousels/gabarit/build.mjs carrousels/contenu/<slug>.json
```

Les fichiers sont créés dans `carrousels/livraisons/<slug>/` :
- `slide-01.png` … : pour Instagram et Facebook ;
- `<slug>.pdf` : document LinkedIn, à publier comme « document » ;
- `<slug>.html` : aperçu.

## Les 8 types de slides

| Type | Usage | Champs |
|---|---|---|
| `cover` | Accroche (photo + voile marine) | `kicker`, `titre`, `sous_titre`, `photo`, `cadrage` |
| `statement` | Constat, problème, contexte | `label`, `titre`, `texte`, `norme` |
| `point` | Idée numérotée (01, 02…) | `num`, `titre`, `texte`, `conseil`, `conseil_label`, `norme` |
| `stat` | Chiffre clé sourcé | `label`, `chiffre`, `unite`, `titre`, `texte`, `source` |
| `compare` | Avant / après, erreur / bonne pratique | `titre`, `gauche{titre,items}`, `droite{titre,items}` |
| `checklist` | Liste à cocher | `titre`, `items` (texte ou `[texte, détail]`) |
| `quote` | Citation | `citation`, `auteur` |
| `cta` | Appel à l'action final | `titre`, `texte`, `bouton`, `contact` |

Options communes :
- `fond` : `""` pour un fond blanc, `"sand"` pour un fond sable.
- `norme` : `["ISO 45001 · §5.4", "Intitulé"]` affiche une étiquette de référence normative.

Mise en forme du texte :
- `**mot**` met le mot en vert de marque ;
- `==mot==` le surligne ;
- `__mot__` le met en gras.

## Brief à fournir pour chaque carrousel

```
Sujet / angle :
Objectif (notoriété, leads, vente…) :
Cible :
Réseau + format :
Nb de slides :
CTA final :
Sources / chiffres (avec référence) :
Mon point de vue / anecdote terrain :
Photo souhaitée (dans brochure/assets/photos/source/ ou fournie) :
```

Exemple complet : `contenu/exemple-audit-iso-45001.json`.
