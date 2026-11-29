// Rend un SVG en PNG pour vérification visuelle.
// Usage : node rendre-svg.cjs <entree.svg> [sortie.png] [echelle=1]
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
(async () => {

const [entree, sortie = entree.replace(/\.svg$/i, '.png'), echelle = '1'] = process.argv.slice(2);
if (!entree) { console.error('Usage : node rendre-svg.cjs <entree.svg> [sortie.png] [echelle]'); process.exit(1); }
const svg = readFileSync(resolve(entree), 'utf8');
const vb = svg.match(/viewBox="([\d.\s-]+)"/);
const [, , w, h] = vb ? vb[1].trim().split(/\s+/).map(Number) : [0, 0, 1200, 800];
const navigateur = await chromium.launch();
const page = await navigateur.newPage({ viewport: { width: Math.ceil(w), height: Math.ceil(h) }, deviceScaleFactor: Number(echelle) });
await page.setContent(`<html><body style="margin:0">${svg.replace(/<svg /, `<svg style="display:block;width:${w}px;height:${h}px" `)}</body></html>`);
await page.screenshot({ path: resolve(sortie), omitBackground: true });
await navigateur.close();
console.log('PNG écrit :', resolve(sortie));
})();
