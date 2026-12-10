export type Guida = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  sommario: string;
  data: string;
};

export const guide: Guida[] = [
  {
    slug: 'errori-comuni-excel',
    title: '10 errori di Excel e come risolverli',
    h1: '10 errori di Excel che bloccano il lavoro',
    description:
      'I dieci errori più frequenti in Excel e Fogli Google: #N/D, #RIF!, #VALORE!, #DIV/0!, riferimenti assoluti, separatori e celle unite. Con la soluzione.',
    sommario:
      'Dai messaggi di errore più comuni ai problemi che non danno errore ma falsano i numeri: cosa guardare, in che ordine, e come sistemarlo.',
    data: '2026-12-10',
  },
];
