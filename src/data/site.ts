export const SITE = {
  name: 'Foglio Pratico',
  tagline: 'Formule di Excel e Fogli Google, spiegate in italiano.',
  url: 'https://foglio-pratico.pages.dev',
  description:
    'Formule di Excel e Fogli Google spiegate in italiano: sintassi, esempi con risultato, errori tipici e differenze tra i due programmi.',
  locale: 'it_IT',
} as const;

export const NAV = [
  { href: '/formule/', label: 'Formule' },
  { href: '/guide/errori-comuni-excel/', label: 'Errori comuni' },
  { href: '/chi-siamo/', label: 'Chi siamo' },
  { href: '/contatti/', label: 'Contatti' },
] as const;

export const CATEGORIE = [
  {
    slug: 'ricerca-e-testo',
    nome: 'Ricerca e testo',
    descrizione: 'Trovare un valore in una tabella o dentro una stringa di testo.',
  },
  {
    slug: 'condizioni-e-logica',
    nome: 'Condizioni e logica',
    descrizione: 'Scegliere un risultato in base a un controllo, e gestire gli errori.',
  },
  {
    slug: 'date-e-ore',
    nome: 'Date e ore',
    descrizione: 'Lavorare con giorni, mesi e ore senza perdere il formato.',
  },
  {
    slug: 'matematica-e-arrotondamento',
    nome: 'Matematica e arrotondamento',
    descrizione: 'Sommare, fare la media e decidere quanti decimali tenere.',
  },
  {
    slug: 'testi',
    nome: 'Testi',
    descrizione: 'Unire, tagliare e pulire testi dentro le celle.',
  },
  {
    slug: 'tabelle-e-riferimenti',
    nome: 'Tabelle e riferimenti',
    descrizione: 'Puntare alla cella giusta quando i dati si spostano.',
  },
] as const;

export type CategoriaSlug = (typeof CATEGORIE)[number]['slug'];
