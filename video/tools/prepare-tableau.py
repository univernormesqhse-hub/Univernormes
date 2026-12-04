"""Prépare tous les dessins d'une capsule tableau blanc en une commande.

Usage : python3 -I tools/prepare-tableau.py <dossier public> <dossier src> [taille_case=8]
Exemple : python3 -I tools/prepare-tableau.py public/dicotb src/dicotb

Pour chaque image « NN-couleur.png » du dossier public :
- crée « NN-trait.png » avec lineart.py s'il n'existe pas déjà (une version au trait fournie par ChatGPT est prioritaire),
  et la remet à la taille exacte de l'image en couleurs si besoin ;
- calcule l'ordre de tracé dans « <src>/NN-chemin.json » avec trace-path.py ;
puis écrit « <src>/chemins.ts » qui importe tous les chemins disponibles (la composition n'affiche que ceux-là).
"""
import os
import re
import subprocess
import sys
from PIL import Image

pub, src = sys.argv[1], sys.argv[2]
case = sys.argv[3] if len(sys.argv) > 3 else '8'
outils = os.path.dirname(os.path.abspath(__file__))
os.makedirs(src, exist_ok=True)

numeros = sorted(m.group(1) for f in os.listdir(pub) if (m := re.match(r'(\d+)-couleur\.png$', f)))
for nn in numeros:
    couleur = os.path.join(pub, f'{nn}-couleur.png')
    trait = os.path.join(pub, f'{nn}-trait.png')
    if not os.path.exists(trait):
        subprocess.run([sys.executable, '-I', os.path.join(outils, 'lineart.py'), couleur, trait], check=True)
    elif Image.open(trait).mode != 'RGBA':
        # version au trait fournie (noir sur blanc, sans transparence) → noir sur transparent, à la taille de l'image en couleurs
        t = Image.open(trait).convert('L').resize(Image.open(couleur).size, Image.LANCZOS)
        out = Image.new('RGBA', t.size, (17, 17, 17, 0))
        out.putalpha(t.point(lambda v: 255 - v))
        out.save(trait)
    subprocess.run([sys.executable, '-I', os.path.join(outils, 'trace-path.py'), trait, os.path.join(src, f'{nn}-chemin.json'), case], check=True)

lignes = ["// Généré par tools/prepare-tableau.py : ne pas modifier à la main.", "import type {Chemin} from '../tableaublanc/TableauBlanc';"]
for nn in numeros:
    lignes.append(f"import c{nn} from './{nn}-chemin.json';")
lignes.append('export const CHEMINS: Record<string, Chemin> = {' + ', '.join(f"'{nn}': c{nn} as Chemin" for nn in numeros) + '};')
open(os.path.join(src, 'chemins.ts'), 'w').write('\n'.join(lignes) + '\n')
print('dessins prêts :', ', '.join(numeros) or 'aucun')
