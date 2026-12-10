import type { CategoriaSlug } from './site';

export type Argomento = {
  nome: string;
  obbligatorio: boolean;
  descrizione: string;
};

export type Tabella = {
  didascalia: string;
  intestazioni: string[];
  righe: string[][];
};

export type Esempio = {
  titolo: string;
  guida: string;
  tabella: Tabella;
  passi: string[];
  formula: string;
  risultato: string;
  lettura: string;
};

export type Errore = {
  errore: string;
  causa: string;
};

export type Funzione = {
  slug: string;
  nome: string;
  nomeInglese: string;
  categoria: CategoriaSlug;
  sintassi: string;
  sintassiInglese: string;
  inBreve: string;
  aCosaServe: string[];
  argomenti: Argomento[];
  esempio: Esempio;
  secondoEsempio?: { formula: string; risultato: string; nota: string };
  errori: Errore[];
  differenze: {
    italiano: string;
    inglese: string;
    google: string;
  };
  casiUso: string[];
  collegate: string[];
  title: string;
  description: string;
};
