// UNIVERSNORMES — moteur de carrousel.
// Usage : node carrousels/gabarit/build.mjs carrousels/contenu/<slug>.json
// Produit dans carrousels/livraisons/<slug>/ : slide-01.png … (2160 × 2700, rendu 2x du format 1080 × 1350), <slug>.pdf (LinkedIn), <slug>.html (aperçu).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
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

// ── Icônes (tracés Lucide, licence ISC) ──
const ico = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  arrow: ico('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 2.4),
  check: ico('<path d="M20 6 9 17l-5-5"/>', 2.8),
  x: ico('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 2.4),
  ok: ico('<path d="M20 6 9 17l-5-5"/>', 2.6),
  bulb: ico('<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>'),
  bookmark: ico('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>'),
  comment: ico('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
  share: ico('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'),
  phone: ico('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
};

// ── Texte : échappement + typographie française ──
// **mot** → italique vert (titres) / gras vert (texte) · ==mot== → surligné · __mot__ → gras
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<em>$1</em>')
  .replace(/==(.+?)==/g, '<mark>$1</mark>')
  .replace(/__(.+?)__/g, '<b>$1</b>')
  .replace(/'/g, '’')
  .replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/\n/g, '<br>');
// Texte courant justifié : césures conditionnelles françaises (les titres ne sont jamais coupés).
const fmtp = (s) => fmt(hyphenateSync(String(s ?? ''), { minWordLength: 7 }));

const assets = relative(OUT, resolve(HERE, 'assets'));
const css = relative(OUT, resolve(HERE, 'carrousel.css'));
const img = (p) => p.startsWith('/') ? p : relative(OUT, resolve(ROOT, p));
const N = data.slides.length;
const serie = esc(data.serie || '');

// Orbite continue : une grande ellipse inclinée qui traverse tout le carrousel (rappel de l'emblème).
const W = N * 1080;
// Orbite continue : deux fils ondulés qui courent d'une slide à l'autre, dans les marges
// (bande haute sous l'en-tête, bande basse au-dessus du pied) pour ne jamais croiser le texte.
const wave = (y0, amp, period, phase) => { let d = `M0 ${y0}`; for (let x = 0; x <= W; x += 20) d += ` L${x} ${(y0 + amp * Math.sin((x / period) * 2 * Math.PI + phase)).toFixed(1)}`; return d; };
const orbitSvg = `<svg class="orbit" width="${W}" height="1350" viewBox="0 0 ${W} 1350">
  <path class="o2" d="${wave(158, 14, 2600, 0)}"/>
  <path class="o1" d="${wave(1200, 22, 3240, 1.2)}"/>
  <path class="o2" d="${wave(1214, 16, 2160, 2.4)}"/>
</svg>`;
const orbit = (i) => orbitSvg.replace('class="orbit"', `class="orbit" style="left:${-i * 1080}px"`);
const globe = `<svg class="globe" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96"/>
  ${[30, 60, 84].map(rx => `<ellipse cx="100" cy="100" rx="${rx}" ry="96"/>`).join('')}<line x1="100" y1="4" x2="100" y2="196"/>
  ${[-60, -30, 0, 30, 60].map(y => { const r = Math.sqrt(96 * 96 - y * y); return `<line x1="${100 - r}" y1="${100 + y}" x2="${100 + r}" y2="${100 + y}"/>`; }).join('')}</svg>`;

function chrome(i, dark) {
  const last = i === N - 1;
  return `
  <div class="head"><div class="brand"><img src="${assets}/${dark ? 'embleme-blanc' : 'embleme'}.png" alt="">UNIVERSNORMES</div><div class="serie">${serie}</div></div>
  <div class="foot"><div class="track"><b style="width:${((i + 1) / N) * 100}%"></b></div>
    <div class="pn">${String(i + 1).padStart(2, '0')}<em>/ ${String(N).padStart(2, '0')}</em>${last ? '' : `<span class="next">${I.arrow}</span>`}</div></div>`;
}
const chip = (s) => s.norme ? `<div class="chip"><span class="a">${esc(s.norme[0])}</span><span class="b">${fmt(s.norme[1] || '')}</span></div>` : '';
const label = (s) => s.label ? `<div class="label">${esc(s.label)}</div>` : '';

// Chaque rendu renvoie : fond par défaut, html du contenu, décor (globe) éventuel.
let pointCount = 0;
const R = {
  cover: (s) => ({ fond: 'photo', html: `
    ${s.photo ? `<div class="ph" style="background-image:url('${img(s.photo)}');background-position:${s.cadrage || 'center'}"></div>` : ''}<div class="veil"></div>
    <div class="body">${s.kicker ? `<span class="kicker"><i></i>${esc(s.kicker)}</span>` : ''}<h1>${fmt(s.titre)}</h1>${s.sous_titre ? `<p class="lead">${fmtp(s.sous_titre)}</p>` : ''}</div>` }),
  statement: (s) => ({ fond: 'ivoire', globe: true, html: `
    <div class="body statement">${label(s)}<h2>${fmt(s.titre)}</h2>${s.texte ? `<p class="lead">${fmtp(s.texte)}</p>` : ''}<div class="rule"></div>${chip(s)}</div>` }),
  point: (s) => ({ fond: (pointCount++ % 2) ? 'ivoire' : 'blanc', html: `
    <div class="body point">
      ${s.photo ? `<div class="pic" style="background-image:url('${img(s.photo)}');background-position:${s.cadrage || 'center'}"><span class="num">${esc(s.num)}</span></div>` : `<div class="bignum">${esc(s.num)}</div>`}
      <h2>${fmt(s.titre)}</h2><p>${fmtp(s.texte)}</p>
      ${s.conseil ? `<div class="tip"><span class="ic">${I.bulb}</span><div><span class="k">${esc(s.conseil_label || 'À faire')}</span><p>${fmtp(s.conseil)}</p></div></div>` : ''}${chip(s)}</div>` }),
  stat: (s) => ({ fond: 'nuit', globe: true, html: `
    <div class="body stat">${label(s)}<div class="fig">${esc(s.chiffre)}${s.unite ? `<small>${esc(s.unite)}</small>` : ''}</div><h2>${fmt(s.titre)}</h2>${s.texte ? `<p class="lead">${fmtp(s.texte)}</p>` : ''}${s.source ? `<div class="src">Source · ${esc(s.source)}</div>` : ''}</div>` }),
  compare: (s) => ({ fond: 'ivoire', html: `
    <div class="body compare">${label(s)}<h2>${fmt(s.titre)}</h2>
    <div class="cols"><div class="col bad"><div class="t">${esc(s.gauche.titre)}</div><ul>${s.gauche.items.map(x => `<li>${I.x}<span>${fmt(x)}</span></li>`).join('')}</ul></div>
    <div class="col good"><div class="t">${esc(s.droite.titre)}</div><ul>${s.droite.items.map(x => `<li>${I.ok}<span>${fmt(x)}</span></li>`).join('')}</ul></div></div></div>` }),
  checklist: (s) => ({ fond: 'ivoire', html: `
    <div class="body checklist">${label(s)}<h2>${fmt(s.titre)}</h2>
    <ul class="checks">${s.items.map(x => { const [a, b] = Array.isArray(x) ? x : [x]; return `<li><span class="c">${I.check}</span><span class="tx">${fmt(a)}</span>${b ? `<span class="ref">${esc(b)}</span>` : ''}</li>`; }).join('')}</ul></div>` }),
  quote: (s, dark) => ({ fond: 'blanc', globe: true, html: `
    <div class="body quote"><div class="qm">“</div><blockquote>${fmt(s.citation)}</blockquote><div class="who"><img src="${assets}/${dark ? 'embleme-blanc' : 'embleme'}.png" alt="">${esc(s.auteur)}</div></div>` }),
  cta: (s) => ({ fond: 'nuit', globe: true, html: `
    <div class="body cta"><img class="logo" src="${assets}/logo-blanc.png" alt="UNIVERSNORMES"><h2>${fmt(s.titre)}</h2>${s.texte ? `<p class="lead">${fmtp(s.texte)}</p>` : ''}
    ${s.bouton ? `<div class="btn">${I.phone}${esc(s.bouton)}</div>` : ''}${s.contact ? `<div class="contact">${esc(s.contact)}</div>` : ''}
    <div class="actions"><div>${I.bookmark}Enregistrer</div><div>${I.comment}Commenter</div><div>${I.share}Partager</div></div></div>` }),
};

const slides = data.slides.map((s, i) => {
  const r = R[s.type];
  if (!r) throw new Error(`Type de slide inconnu : ${s.type} (slide ${i + 1})`);
  const dark = ['nuit', 'photo'].includes(s.fond) || (!s.fond && ['cover', 'stat', 'cta'].includes(s.type));
  const o = r(s, dark);
  const fond = s.fond || o.fond;
  const isDark = fond === 'nuit' || fond === 'photo';
  return `<section class="slide ${fond} ${s.type}"><div class="grain"></div>${o.globe ? globe : ''}${o.html}${orbit(i)}${chrome(i, isDark)}</section>`;
}).join('\n');

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(data.titre || slug)}</title>
<link rel="stylesheet" href="${css}"></head><body>${slides}</body></html>`;
const htmlPath = resolve(OUT, `${slug}.html`);
writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
await page.goto('file://' + htmlPath);
await page.evaluate(() => document.fonts.ready);
const els = await page.$$('.slide');
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: resolve(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`) });
await page.pdf({ path: resolve(OUT, `${slug}.pdf`), width: '1080px', height: '1350px', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`✓ ${els.length} slides → ${relative(process.cwd(), OUT)}`);
