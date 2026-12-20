// UNIVERSNORMES — moteur de carrousel.
// Usage : node carrousels/gabarit/build.mjs carrousels/contenu/<slug>.json
// Produit dans carrousels/livraisons/<slug>/ : slide-01.png … (1080 × 1350), <slug>.pdf (LinkedIn), <slug>.html (aperçu).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const src = process.argv[2];
if (!src) { console.error('Usage : node build.mjs <contenu.json>'); process.exit(1); }
const data = JSON.parse(readFileSync(src, 'utf8'));
const slug = data.slug || basename(src, '.json');
const OUT = resolve(ROOT, 'livraisons', slug);
mkdirSync(OUT, { recursive: true });

// ── Icônes (tracés Lucide, licence ISC) ──
const ico = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  arrow: ico('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
  check: ico('<path d="M20 6 9 17l-5-5"/>'),
  x: ico('<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>'),
  ok: ico('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),
  bookmark: ico('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>'),
  comment: ico('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
  share: ico('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'),
  phone: ico('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
};

// ── Texte : échappement + mise en forme légère ──
// **mot** → vert de marque · ==mot== → surligné · __mot__ → gras
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<em class="hl">$1</em>')
  .replace(/==(.+?)==/g, '<mark>$1</mark>')
  .replace(/__(.+?)__/g, '<b>$1</b>')
  .replace(/ ([:;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f')
  .replace(/\n/g, '<br>');

const assets = relative(OUT, resolve(HERE, 'assets'));
const css = relative(OUT, resolve(HERE, 'carrousel.css'));
const arcs = `<svg class="arcs" viewBox="0 0 900 900">${[120, 200, 280, 360, 440].map(r => `<circle cx="450" cy="450" r="${r}"/>`).join('')}</svg>`;
const N = data.slides.length;
const serie = esc(data.serie || '');

function chrome(i, dark) {
  const prog = data.slides.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  const last = i === N - 1;
  return `
  <div class="head"><div class="brand"><img src="${assets}/${dark ? 'embleme-blanc' : 'embleme'}.png" alt="">UNIVERSNORMES</div><div class="serie">${serie}</div></div>
  <div class="foot"><div class="prog">${prog}</div>
    <div class="pn">${String(i + 1).padStart(2, '0')} <span>/ ${String(N).padStart(2, '0')}</span>${last ? '' : `<span class="swipe">${i === 0 ? 'Glissez' : 'Suite'} ${I.arrow}</span>`}</div></div>`;
}

const norm = (s) => s.norme ? `<div class="norm"><span class="a">${esc(s.norme[0])}</span><span class="b">${fmt(s.norme[1] || '')}</span></div>` : '';

const R = {
  cover: (s) => ({ cls: 'photo-slide cover', dark: true, html: `
    ${s.photo ? `<div class="ph" style="background-image:url('${s.photo.startsWith('/') ? s.photo : relative(OUT, resolve(ROOT, s.photo))}');background-position:${s.cadrage || 'center'}"></div><div class="veil"></div>` : arcs}
    <div class="body">${s.kicker ? `<span class="kicker">${esc(s.kicker)}</span>` : ''}<h1>${fmt(s.titre)}</h1>${s.sous_titre ? `<p class="lead">${fmt(s.sous_titre)}</p>` : ''}</div>` }),
  statement: (s) => ({ cls: s.fond || 'sand', html: `${arcs}
    <div class="body statement">${s.label ? `<div class="label">${esc(s.label)}</div>` : ''}<h2>${fmt(s.titre)}</h2>${s.texte ? `<p class="lead">${fmt(s.texte)}</p>` : ''}${norm(s)}</div>` }),
  point: (s) => ({ cls: s.fond || '', html: `
    <div class="body point"><div class="bignum">${esc(s.num)}</div><h2>${fmt(s.titre)}</h2><p>${fmt(s.texte)}</p>
    ${s.conseil ? `<div class="why"><span class="k">${esc(s.conseil_label || 'À faire')}</span><p>${fmt(s.conseil)}</p></div>` : ''}${norm(s)}</div>` }),
  stat: (s) => ({ cls: 'dark', dark: true, html: `${arcs}
    <div class="body stat">${s.label ? `<div class="label">${esc(s.label)}</div>` : ''}<div class="fig">${esc(s.chiffre)}${s.unite ? `<small>${esc(s.unite)}</small>` : ''}</div><h2>${fmt(s.titre)}</h2>${s.texte ? `<p class="lead">${fmt(s.texte)}</p>` : ''}${s.source ? `<div class="src">Source : ${esc(s.source)}</div>` : ''}</div>` }),
  compare: (s) => ({ cls: s.fond || '', html: `
    <div class="body compare">${s.label ? `<div class="label">${esc(s.label)}</div>` : ''}<h2>${fmt(s.titre)}</h2>
    <div class="cols"><div class="col bad"><div class="t">${I.x}${esc(s.gauche.titre)}</div><ul>${s.gauche.items.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div>
    <div class="col good"><div class="t">${I.ok}${esc(s.droite.titre)}</div><ul>${s.droite.items.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div></div></div>` }),
  checklist: (s) => ({ cls: s.fond || 'sand', html: `
    <div class="body checklist">${s.label ? `<div class="label">${esc(s.label)}</div>` : ''}<h2>${fmt(s.titre)}</h2>
    <ul class="checks">${s.items.map(x => { const [a, b] = Array.isArray(x) ? x : [x]; return `<li><span class="c">${I.check}</span><div>${fmt(a)}${b ? `<small>${fmt(b)}</small>` : ''}</div></li>`; }).join('')}</ul></div>` }),
  quote: (s) => ({ cls: s.fond || '', html: `${arcs}
    <div class="body quote"><div class="qm">“</div><blockquote>${fmt(s.citation)}</blockquote><div class="who">${esc(s.auteur)}</div></div>` }),
  cta: (s) => ({ cls: 'dark', dark: true, html: `${arcs}
    <div class="body cta"><img class="logo" src="${assets}/logo-blanc.png" alt="UNIVERSNORMES"><h2>${fmt(s.titre)}</h2>${s.texte ? `<p class="lead">${fmt(s.texte)}</p>` : ''}
    ${s.bouton ? `<div class="btn">${I.phone}${esc(s.bouton)}</div>` : ''}${s.contact ? `<div class="contact">${esc(s.contact)}</div>` : ''}
    <div class="actions"><div>${I.bookmark}Enregistrer</div><div>${I.comment}Commenter</div><div>${I.share}Partager</div></div></div>` }),
};

const slides = data.slides.map((s, i) => {
  const r = R[s.type];
  if (!r) throw new Error(`Type de slide inconnu : ${s.type} (slide ${i + 1})`);
  const o = r(s);
  return `<section class="slide ${o.cls} ${s.type}">${o.html}${chrome(i, !!o.dark)}</section>`;
}).join('\n');

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(data.titre || slug)}</title>
<link rel="stylesheet" href="${css}"></head><body>${slides}</body></html>`;
const htmlPath = resolve(OUT, `${slug}.html`);
writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
await page.goto('file://' + htmlPath);
await page.evaluate(() => document.fonts.ready);
const els = await page.$$('.slide');
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: resolve(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`) });
await page.pdf({ path: resolve(OUT, `${slug}.pdf`), width: '1080px', height: '1350px', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`✓ ${els.length} slides → ${relative(process.cwd(), OUT)}`);
