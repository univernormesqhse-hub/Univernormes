# Carrousels UNIVERSNORMES

Gabarit sobre, dans l'esprit d'un document imprimé de cabinet, pour LinkedIn, Instagram et Facebook (format 4:5).

- **Police unique :** Cambria. Si elle n'est pas installée sur la machine, le build utilise Caladea, son équivalent libre aux mêmes métriques, qui se trouve dans `gabarit/fonts/`. Pour utiliser la vraie Cambria, copiez `cambria.ttc` (C:\Windows\Fonts) dans `gabarit/fonts/`, ou installez-la sur la machine de build.
- **Texte courant justifié**, avec une césure française automatique (paquet `hyphen`), pour des lignes régulières sans espaces irréguliers. Les titres ne sont jamais coupés.
- **Fonds en aplat :** blanc, papier (#F6F3EC) et marine (#0A2669). Pas de dégradé ni de lueur : seulement des filets fins et la couleur du logo.
- **Photos :** uniquement de vraies photos (équipe, missions, sites clients avec autorisation). Aucune image générée.

Installation, une seule fois :

```bash
cd carrousels && npm install
```

## Produire un carrousel

```bash
node carrousels/gabarit/build.mjs carrousels/contenu/<slug>.json
```

Les fichiers sont créés dans `carrousels/livraisons/<slug>/` :
- `slide-01.png` … : pour Instagram et Facebook, rendu en 2160 × 2700 (2x) pour une netteté maximale ;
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
| `cta` | Appel à l'action final | `titre`, `texte`, `coordonnees` (`[["WhatsApp", "+226 …"]]`) |

Options communes :
- `fond` : `"blanc"`, `"papier"` ou `"marine"`. Ce champ est facultatif, car chaque type a déjà un fond par défaut.
- `photo` et `cadrage` : sur `cover` et `point`, par exemple `"../brochure/assets/photos/source/securite-briefing.jpg"` avec `"50% 35%"`.
- `norme` : `["ISO 45001 · §5.4", "Intitulé"]` affiche une étiquette de référence normative.

Mise en forme du texte :
- `**mot**` met le mot en gras ;
- `_mot_` le met en italique.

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
