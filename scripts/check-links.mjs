import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';

const DIST = 'dist';
const SITE = 'https://foglio-pratico.pages.dev';

async function htmlFiles(dir) {
  const voci = await readdir(dir, { withFileTypes: true });
  const risultati = [];
  for (const voce of voci) {
    const completo = path.join(dir, voce.name);
    if (voce.isDirectory()) risultati.push(...(await htmlFiles(completo)));
    else if (voce.name.endsWith('.html')) risultati.push(completo);
  }
  return risultati;
}

const esiste = async (filePath) => {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
};

const pagine = await htmlFiles(DIST);
const problemi = [];
const erroriSeo = [];

const idsPerPagina = new Map();
for (const pagina of pagine) {
  const html = await readFile(pagina, 'utf8');
  idsPerPagina.set(pagina, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const pagina of pagine) {
  const html = await readFile(pagina, 'utf8');
  const relativo = '/' + path.relative(DIST, pagina).replace(/index\.html$/, '').replace(/\\/g, '/');

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('data:')
    )
      continue;

    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (id && !idsPerPagina.get(pagina).has(id)) {
        problemi.push(`${relativo} -> ancora interna mancante ${href}`);
      }
      continue;
    }

    const [percorso, ancora] = href.split('#');
    let fileDestinazione;
    if (percorso.startsWith('/')) {
      fileDestinazione = path.join(DIST, percorso.replace(/\/$/, ''), percorso === '/' ? '' : '');
      if (percorso === '/') fileDestinazione = path.join(DIST, 'index.html');
      else if (percorso.endsWith('/')) fileDestinazione = path.join(fileDestinazione, 'index.html');
      else if (!path.extname(percorso)) fileDestinazione = path.join(fileDestinazione, 'index.html');
    } else {
      fileDestinazione = path.resolve(path.dirname(pagina), percorso);
      if (percorso.endsWith('/')) fileDestinazione = path.join(fileDestinazione, 'index.html');
    }

    if (!(await esiste(fileDestinazione))) {
      problemi.push(`${relativo} -> link rotto ${href}`);
      continue;
    }

    if (ancora) {
      const targetKey = [...idsPerPagina.keys()].find(
        (k) => k === fileDestinazione || k.replace(/index\.html$/, '') === fileDestinazione.replace(/index\.html$/, '')
      );
      if (targetKey && !idsPerPagina.get(targetKey).has(ancora)) {
        problemi.push(`${relativo} -> ancora mancante ${href}`);
      }
    }
  }

  // Controlli SEO on-page
  const titolo = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const descrizione = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const h1 = [...html.matchAll(/<h1[\s>]/g)].length;

  if (!titolo) erroriSeo.push(`${relativo}: title mancante`);
  else if (titolo.length > 65) erroriSeo.push(`${relativo}: title di ${titolo.length} caratteri`);
  if (!descrizione) erroriSeo.push(`${relativo}: description mancante`);
  else if (descrizione.length < 110 || descrizione.length > 165)
    erroriSeo.push(`${relativo}: description di ${descrizione.length} caratteri`);
  if (h1 !== 1) erroriSeo.push(`${relativo}: ${h1} elementi h1`);
  if (!html.includes('<link rel="canonical"')) erroriSeo.push(`${relativo}: canonical mancante`);
  if (!html.includes('property="og:title"')) erroriSeo.push(`${relativo}: og:title mancante`);
  if (!html.includes('application/ld+json')) erroriSeo.push(`${relativo}: JSON-LD mancante`);
}

// Sitemap e robots
for (const file of ['sitemap-index.xml', 'robots.txt', 'rss.xml', 'favicon.svg']) {
  if (!(await esiste(path.join(DIST, file)))) problemi.push(`file mancante: ${file}`);
}

const pagineAttese = ['index.html', 'formule/index.html', 'chi-siamo/index.html', 'privacy/index.html', 'cookie/index.html', 'contatti/index.html', 'accessibilita/index.html', '404.html', 'guide/errori-comuni-excel/index.html'];
for (const atteso of pagineAttese) {
  if (!(await esiste(path.join(DIST, atteso)))) problemi.push(`pagina mancante: ${atteso}`);
}

console.log(`Pagine HTML controllate: ${pagine.length}`);

if (erroriSeo.length) {
  console.log('\nProblemi SEO:');
  for (const e of erroriSeo) console.log(' - ' + e);
}

if (problemi.length) {
  console.log('\nLink e file:');
  for (const p of problemi) console.log(' - ' + p);
  console.log('\nControllo fallito.');
  process.exit(1);
}

if (erroriSeo.length) {
  console.log('\nControllo SEO fallito.');
  process.exit(1);
}

console.log('Nessun link interno rotto. SEO on-page a posto.');
