import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';

const DIST = path.resolve('dist');
const PORTA = 4322;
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
    let info = await stat(file).catch(() => null);
    if (!info || !info.isFile()) {
      file = path.join(DIST, percorso, 'index.html');
      info = await stat(file).catch(() => null);
      if (!info || !info.isFile()) throw new Error('assente');
    }
    const dati = await readFile(file);
    res.writeHead(200, { 'content-type': tipi[path.extname(file)] ?? 'application/octet-stream' });
    res.end(dati);
  } catch {
    res.writeHead(404);
    res.end('non trovato');
  }
});

await new Promise((resolve) => server.listen(PORTA, '127.0.0.1', resolve));

const browser = await chromium.launch({
  args: ['--remote-debugging-port=9333', '--no-sandbox'],
});
const porta = 9333;

const pagine = ['/', '/formule/', '/formule/somma/', '/formule/cerca.vert/', '/guide/errori-comuni-excel/'];
const rapporti = [];
await mkdir('screenshots', { recursive: true });

for (const pagina of pagine) {
  const risultato = await lighthouse(BASE + pagina, {
    port: porta,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
  });

  const categorie = risultato.lhr.categories;
  const punteggi = {
    pagina,
    performance: Math.round((categorie.performance?.score ?? 0) * 100),
    accessibilita: Math.round((categorie.accessibility?.score ?? 0) * 100),
    'best-practices': Math.round((categorie['best-practices']?.score ?? 0) * 100),
    seo: Math.round((categorie.seo?.score ?? 0) * 100),
    lcp: risultato.lhr.audits['largest-contentful-paint']?.displayValue,
    cls: risultato.lhr.audits['cumulative-layout-shift']?.displayValue,
    totalBytes: risultato.lhr.audits['total-byte-weight']?.displayValue,
  };
  rapporti.push(punteggi);

  const ispezioni = risultato.lhr.categories.performance?.auditRefs
    .map((ref) => risultato.lhr.audits[ref.id])
    .filter((audit) => audit && audit.score !== null && audit.score < 1)
    .map((audit) => `${audit.id}: ${audit.score} ${audit.displayValue ?? ''}`.trim());
  console.log(JSON.stringify(punteggi));
  if (ispezioni?.length) console.log('  da migliorare:', ispezioni.slice(0, 8).join(' | '));
}

await writeFile('screenshots/lighthouse.json', JSON.stringify(rapporti, null, 2));

await browser.close();
server.close();

const sottoSoglia = rapporti.filter(
  (r) => r.performance < 90 || r.accessibilita < 100 || r['best-practices'] < 100 || r.seo < 100
);
if (sottoSoglia.length) {
  console.log('Punteggi sotto il bersaglio su ' + sottoSoglia.length + ' pagine.');
  process.exit(1);
}
console.log('Lighthouse: tutti i punteggi richiesti raggiunti.');
