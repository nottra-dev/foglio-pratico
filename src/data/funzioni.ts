import { funzioniA } from './funzioni-a';
import { funzioniB } from './funzioni-b';
import { CATEGORIE } from './site';
import type { Funzione } from './tipi';

export const funzioni: Funzione[] = [...funzioniA, ...funzioniB];

export const perSlug = new Map(funzioni.map((f) => [f.slug, f]));

export function trovaFunzione(slug: string): Funzione {
  const funzione = perSlug.get(slug);
  if (!funzione) throw new Error('Funzione non trovata: ' + slug);
  return funzione;
}

export const categorie = CATEGORIE.map((categoria) => ({
  ...categoria,
  funzioni: funzioni.filter((f) => f.categoria === categoria.slug),
}));

export const piuUsate = ['somma', 'se', 'cerca.vert', 'conta.se', 'somma.se', 'arrotonda'].map(trovaFunzione);

export type { Funzione };
