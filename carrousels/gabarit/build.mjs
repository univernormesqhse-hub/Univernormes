// UNIVERSNORMES — moteur de carrousel.
// Usage : node carrousels/gabarit/build.mjs carrousels/contenu/<slug>.json
// Produit dans carrousels/livraisons/<slug>/ : slide-01.png … (2160 × 2700, rendu 2x du format 1080 × 1350),
// <slug>.pdf (document LinkedIn) et <slug>.html (aperçu).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { hyphenateSync } = require('hyphen/fr');

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const src = process.argv[2];
if (!src) { console.error('Usage : node build.mjs <contenu.json>'); process.exit(1); }
const data = JSON.parse(readFileSync(src, 'utf8'));
const slug = data.slug || basename(src, '.json');
const OUT = resolve(ROOT, 'livraisons', slug);
mkdirSync(OUT, { recursive: true });

// ── Texte ──
// Typographie française : apostrophe courbe, espaces fines insécables avant « ; : ! ? » et dans les guillemets.
// **mot** → gras · _mot_ → italique. Le texte courant reçoit des césures conditionnelles (justification propre).
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const typo = (s) => s.replace(/'/g, '’')
  .replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/(\d) (\d)/g, '$1\u00a0$2').replace(/§ /g, '§\u00a0');
const inline = (s) => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])_(.+?)_(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>').replace(/\n/g, '<br>');
const titre = (s) => inline(typo(esc(s)));                              // titres : jamais de césure
const texte = (s) => inline(typo(esc(hyphenateSync(String(s ?? ''), { minWordLength: 7 })))); // texte justifié

const assets = relative(OUT, resolve(HERE, 'assets'));
const css = relative(OUT, resolve(HERE, 'carrousel.css'));
const img = (p) => p.startsWith('/') ? p : relative(OUT, resolve(ROOT, p));
const N = data.slides.length;
const serie = esc(data.serie || '');

function chrome(i, dark) {
  const last = i === N - 1;
  return `
  <div class="head"><img src="${assets}/${dark ? 'logo-blanc' : 'logo'}.png" alt="UNIVERSNORMES"><div class="serie">${serie}</div></div>
  <div class="foot"><div class="pn">${i + 1} <span>/ ${N}</span></div><div>${last ? 'UNIVERSNORMES' : '<span class="nx">Suite →</span>'}</div></div>`;
}
const ref = (s) => s.norme ? `<div class="ref"><span class="a">${titre(s.norme[0])}</span><span class="b">${titre(s.norme[1] || '')}</span></div>` : '';
const label = (s) => s.label ? `<div class="label">${titre(s.label)}</div>` : '';
const para = (s, cls = '') => s ? `<p class="just ${cls}">${texte(s)}</p>` : '';

let pointCount = 0;
const R = {
  cover: (s) => ({ fond: 'marine', extra: s.photo ? 'has-photo' : '', html: `
    ${s.photo ? `<div class="ph" style="background-image:url('${img(s.photo)}');background-position:${s.cadrage || 'center'}"></div>` : ''}
    <div class="body">${s.kicker ? `<div class="kick">${titre(s.kicker)}</div>` : ''}<h1>${titre(s.titre)}</h1><div class="filet"></div>${para(s.sous_titre, 'lead')}</div>` }),
  statement: (s) => ({ fond: 'papier', html: `
    <div class="body statement">${label(s)}<h2>${titre(s.titre)}</h2><div class="filet"></div>${para(s.texte, 'lead')}${ref(s)}</div>` }),
  point: (s) => ({ fond: (pointCount++ % 2) ? 'papier' : 'blanc', html: `
    <div class="body point">
      <div class="num"><b>${esc(s.num)}</b><span></span></div>
      ${s.photo ? `<div class="pic" style="background-image:url('${img(s.photo)}');background-position:${s.cadrage || 'center'}"></div>` : ''}
      <h2>${titre(s.titre)}</h2>${para(s.texte)}
      ${s.conseil ? `<div class="tip"><span class="k">${titre(s.conseil_label || 'À faire')}</span>${para(s.conseil)}</div>` : ''}${ref(s)}</div>` }),
  stat: (s) => ({ fond: 'marine', html: `
    <div class="body stat">${label(s)}<div class="fig">${esc(s.chiffre)}${s.unite ? `<small>${titre(s.unite)}</small>` : ''}</div><h2>${titre(s.titre)}</h2>${para(s.texte, 'lead')}${s.source ? `<div class="src">Source : ${titre(s.source)}</div>` : ''}</div>` }),
  compare: (s) => ({ fond: 'blanc', html: `
    <div class="body compare">${label(s)}<h2>${titre(s.titre)}</h2>
    <div class="cols"><div class="col bad"><div class="t">${titre(s.gauche.titre)}</div><ul>${s.gauche.items.map(x => `<li>${titre(x)}</li>`).join('')}</ul></div>
    <div class="col good"><div class="t">${titre(s.droite.titre)}</div><ul>${s.droite.items.map(x => `<li>${titre(x)}</li>`).join('')}</ul></div></div></div>` }),
  checklist: (s) => ({ fond: 'papier', html: `
    <div class="body checklist">${label(s)}<h2>${titre(s.titre)}</h2>
    <ul class="checks">${s.items.map(x => { const [a, b] = Array.isArray(x) ? x : [x]; return `<li><span class="box">✓</span><span class="tx">${titre(a)}</span>${b ? `<span class="r">${titre(b)}</span>` : ''}</li>`; }).join('')}</ul></div>` }),
  quote: (s) => ({ fond: 'blanc', html: `
    <div class="body quote"><blockquote>${titre(s.citation)}</blockquote><div class="who">${titre(s.auteur)}</div></div>` }),
  cta: (s) => ({ fond: 'marine', html: `
    <div class="body cta"><img class="logo" src="${assets}/logo-blanc.png" alt="UNIVERSNORMES"><h2>${titre(s.titre)}</h2>${para(s.texte, 'lead')}
    ${s.coordonnees ? `<dl class="coord">${s.coordonnees.map(([k, v]) => `<dt>${titre(k)}</dt><dd>${titre(v)}</dd>`).join('')}</dl>` : ''}</div>` }),
};

const slides = data.slides.map((s, i) => {
  const r = R[s.type];
  if (!r) throw new Error(`Type de slide inconnu : ${s.type} (slide ${i + 1})`);
  const o = r(s);
  const fond = s.fond || o.fond;
  return `<section class="slide ${fond} ${s.type} ${o.extra || ''}">${o.html}${chrome(i, fond === 'marine')}</section>`;
}).join('\n');

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(data.titre || slug)}</title>
<link rel="stylesheet" href="${css}"></head><body>${slides}</body></html>`;
const htmlPath = resolve(OUT, `${slug}.html`);
writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
await page.goto('file://' + htmlPath);
await page.evaluate(() => document.fonts.ready);
// Contrôle : aucun texte ne doit déborder de sa zone.
const over = await page.$$eval('.slide', (els) => els.map((el, i) => { const b = el.querySelector('.body'); return b && b.scrollHeight > b.clientHeight + 2 ? i + 1 : null; }).filter(Boolean));
if (over.length) console.warn(`⚠ Texte trop long sur la/les slide(s) : ${over.join(', ')}`);
const els = await page.$$('.slide');
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: resolve(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`) });
await page.pdf({ path: resolve(OUT, `${slug}.pdf`), width: '1080px', height: '1350px', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`✓ ${els.length} slides → ${relative(process.cwd(), OUT)}`);
