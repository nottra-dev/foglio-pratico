import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const DIST = path.resolve('dist');
const PORTA = 4321;
const BASE = `http://127.0.0.1:${PORTA}`;

const tipi = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', BASE);
    const percorso = decodeURIComponent(url.pathname);
    let file = path.join(DIST, percorso);
    if (percorso.endsWith('/')) file = path.join(file, 'index.html');
    const info = await stat(file).catch(() => null);
    if (!info || !info.isFile()) {
      const conIndice = path.join(DIST, percorso, 'index.html');
      const indice = await stat(conIndice).catch(() => null);
      if (!indice || !indice.isFile()) throw new Error('non è un file');
      file = conIndice;
    }
    const dati = await readFile(file);
    res.writeHead(200, { 'content-type': tipi[path.extname(file)] ?? 'application/octet-stream' });
    res.end(dati);
  } catch {
    try {
      const dati = await readFile(path.join(DIST, '404.html'));
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
      res.end(dati);
    } catch {
      res.writeHead(404);
      res.end('non trovato');
    }
  }
});

await new Promise((resolve) => server.listen(PORTA, '127.0.0.1', resolve));

const pagine = [
  { nome: 'home', path: '/', larghezza: true },
  { nome: 'hub', path: '/formule/', larghezza: true },
  { nome: 'funzione-somma', path: '/formule/somma/', larghezza: true },
  { nome: 'funzione-cerca-vert', path: '/formule/cerca.vert/', larghezza: true },
  { nome: 'funzione-concat', path: '/formule/concat/', larghezza: true },
  { nome: 'guida', path: '/guide/errori-comuni-excel/', larghezza: true },
  { nome: 'chi-siamo', path: '/chi-siamo/' },
  { nome: 'privacy', path: '/privacy/' },
  { nome: 'cookie', path: '/cookie/' },
  { nome: 'contatti', path: '/contatti/' },
  { nome: 'accessibilita', path: '/accessibilita/' },
  { nome: '404', path: '/pagina-che-non-esiste/' },
];

const browser = await chromium.launch();
const violazioni = [];
const layout = [];
const erroriConsole = [];

await mkdir('screenshots', { recursive: true });

for (const larghezza of [390, 1440]) {
  const context = await browser.newContext({
    viewport: { width: larghezza, height: 900 },
    permissions: ['clipboard-read', 'clipboard-write'],
  });

  for (const pagina of pagine) {
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error' && pagina.nome !== '404') erroriConsole.push(`${pagina.path} (${larghezza}): ${msg.text()}`);
    });
    page.on('pageerror', (err) => erroriConsole.push(`${pagina.path} (${larghezza}): ${err.message}`));

    const risposta = await page.goto(BASE + pagina.path, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    if (!risposta || (risposta.status() !== 200 && pagina.nome !== '404')) {
      layout.push(`${pagina.path}: stato HTTP ${risposta?.status()}`);
    }

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();

    for (const v of axe.violations) {
      violazioni.push({
        pagina: `${pagina.path} @${larghezza}`,
        regola: v.id,
        impatto: v.impact,
        nodi: v.nodes.length,
        aiuto: v.help,
      });
    }

    const misure = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflow = doc.scrollWidth - doc.clientWidth;
      const tagliati = [];
      for (const el of document.querySelectorAll('h1, h2, h3, p, a, td, th, li, figcaption')) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0) continue;
        if (rect.right > doc.clientWidth + 1 && getComputedStyle(el).position !== 'fixed') {
          tagliati.push((el.textContent ?? '').trim().slice(0, 40));
        }
      }
      return { overflow, tagliati: tagliati.slice(0, 5) };
    });

    if (misure.overflow > 0) layout.push(`${pagina.path} @${larghezza}: overflow orizzontale di ${misure.overflow}px`);
    if (misure.tagliati.length) layout.push(`${pagina.path} @${larghezza}: testo oltre il bordo -> ${misure.tagliati.join(' | ')}`);

    if (pagina.larghezza && larghezza === 390) {
      await page.screenshot({ path: `screenshots/${pagina.nome}-390.png`, fullPage: true });
    }
    if (pagina.larghezza && larghezza === 1440) {
      await page.screenshot({ path: `screenshots/${pagina.nome}-1440.png`, fullPage: true });
    }

    await page.close();
  }

  await context.close();
}

// Controllo di layout alle altre larghezze richieste: 360, 768 e 1024
for (const larghezza of [360, 768, 1024]) {
  const context = await browser.newContext({ viewport: { width: larghezza, height: 900 } });
  for (const pagina of pagine.filter((p) => p.larghezza)) {
    const page = await context.newPage();
    await page.goto(BASE + pagina.path, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const misure = await page.evaluate(() => {
      const doc = document.documentElement;
      const tagliati = [...document.querySelectorAll('h1, h2, h3, p, a, td, th, li')]
        .filter((el) => el.getBoundingClientRect().right > doc.clientWidth + 1)
        .map((el) => (el.textContent ?? '').trim().slice(0, 40));
      return { overflow: doc.scrollWidth - doc.clientWidth, tagliati: tagliati.slice(0, 5) };
    });
    if (misure.overflow > 0) layout.push(`${pagina.path} @${larghezza}: overflow orizzontale di ${misure.overflow}px`);
    if (misure.tagliati.length) layout.push(`${pagina.path} @${larghezza}: testo oltre il bordo -> ${misure.tagliati.join(' | ')}`);
    await page.close();
  }
  await context.close();
}

// Test del pulsante copia a 390 e a 1440
const risultatiCopia = [];
for (const larghezza of [390, 1440]) {
  const context = await browser.newContext({
    viewport: { width: larghezza, height: 900 },
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await context.newPage();
  await page.goto(BASE + '/formule/somma/', { waitUntil: 'load' });

  const blocco = page.locator('#esempio-somma').locator('..');
  const pulsante = blocco.getByRole('button', { name: 'Copia' });
  const visibile = await pulsante.isVisible();
  let testoAppunti = '';
  if (visibile) {
    await pulsante.click();
    testoAppunti = await page.evaluate(() => navigator.clipboard.readText());
  }
  const atteso = (await page.locator('#esempio-somma').innerText()).trim();
  risultatiCopia.push({
    larghezza,
    visibile,
    uguale: testoAppunti.trim() === atteso,
    ok: visibile && testoAppunti.trim() === atteso,
    copiato: testoAppunti.trim(),
  });

  // Copia anche dal blocco sintassi
  const bloccoSintassi = page.locator('#sintassi-somma').locator('..');
  await bloccoSintassi.getByRole('button', { name: 'Copia' }).click();
  const testo2 = await page.evaluate(() => navigator.clipboard.readText());
  const atteso2 = (await page.locator('#sintassi-somma').innerText()).trim();
  risultatiCopia.push({ larghezza, blocco: 'sintassi', copiato: testo2.trim(), atteso: atteso2, ok: testo2.trim() === atteso2 });

  await context.close();
}

await browser.close();
server.close();

console.log('=== Axe ===');
if (violazioni.length === 0) {
  console.log('Nessuna violazione axe.');
} else {
  for (const v of violazioni) console.log(`${v.pagina}: ${v.regola} (${v.impatto}) su ${v.nodi} nodi - ${v.aiuto}`);
}

console.log('\n=== Layout ===');
if (layout.length === 0) console.log('Nessun overflow o testo tagliato a 390 e 1440.');
else for (const l of layout) console.log(' - ' + l);

console.log('\n=== Pulsante copia ===');
for (const r of risultatiCopia) console.log(JSON.stringify(r));

console.log('\n=== Errori console ===');
if (erroriConsole.length === 0) console.log('Nessuno.');
else for (const e of erroriConsole) console.log(' - ' + e);

await writeFile('screenshots/rapporto.json', JSON.stringify({ violazioni, layout, risultatiCopia, erroriConsole }, null, 2));

if (violazioni.length || layout.length || erroriConsole.length || risultatiCopia.some((r) => r.ok === false)) {
  process.exit(1);
}
console.log('\nVerifica superata.');
