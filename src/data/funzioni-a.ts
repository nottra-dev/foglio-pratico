import type { Funzione } from './tipi';

export const funzioniA: Funzione[] = [
  {
    slug: 'somma',
    nome: 'SOMMA',
    nomeInglese: 'SUM',
    categoria: 'matematica-e-arrotondamento',
    sintassi: '=SOMMA(num1; [num2]; …)',
    sintassiInglese: '=SUM(number1; [number2]; …)',
    inBreve: 'Somma i numeri di un intervallo.',
    aCosaServe: [
      'SOMMA aggiunge i numeri contenuti in una o più celle. È la formula che si usa per il totale di una colonna: spese, ore, pezzi venduti.',
      'Puoi passarle un intervallo intero, oppure singole celle separate da punto e virgola. Le celle vuote e i testi vengono ignorati.',
    ],
    argomenti: [
      { nome: 'num1', obbligatorio: true, descrizione: 'Il primo numero, la prima cella o il primo intervallo da sommare.' },
      { nome: 'num2', obbligatorio: false, descrizione: 'Altri numeri, celle o intervalli. Ne puoi aggiungere fino a 255.' },
    ],
    esempio: {
      titolo: 'Totale delle spese del mese',
      guida: 'Hai l’elenco delle spese mensili nella colonna B. Vuoi il totale nella cella B7.',
      tabella: {
        didascalia: 'Spese di marzo, intervallo A1:B6',
        intestazioni: ['Riga', 'Voce', 'Importo'],
        righe: [
          ['1', 'Voce', 'Importo'],
          ['2', 'Affitto', '650,00'],
          ['3', 'Spesa', '212,40'],
          ['4', 'Luce', '48,90'],
          ['5', 'Internet', '27,50'],
          ['6', 'Treno', '19,80'],
        ],
      },
      passi: [
        'Scrivi le voci in A2:A6 e gli importi in B2:B6.',
        'Metti il cursore in B7.',
        'Digita =SOMMA(B2:B6) e premi Invio.',
      ],
      formula: '=SOMMA(B2:B6)',
      risultato: '958,60',
      lettura: '650 + 212,40 + 48,90 + 27,50 + 19,80 = 958,60. Se lasci una riga vuota in mezzo, SOMMA la salta senza errore.',
    },
    secondoEsempio: {
      formula: '=SOMMA(B2:B3; B5)',
      risultato: '890,90',
      nota: 'Somma solo le celle indicate: 650 + 212,40 + 27,50. La sintassi a elenco serve quando le celle non sono una accanto all’altra.',
    },
    errori: [
      {
        errore: 'Il totale è più basso del previsto',
        causa: 'Alcuni importi sono testo, non numeri: di solito arrivano da un CSV o hanno l’apostrofo davanti. Sono allineati a sinistra e SOMMA li ignora. Controlla con =VAL.NUMERO(B2): restituisce FALSO se la cella è testo.',
      },
      {
        errore: 'Excel segnala un riferimento circolare e il risultato è 0',
        causa: 'La formula è dentro l’intervallo che somma, per esempio =SOMMA(B2:B7) scritta in B7. Sposta la formula in una cella fuori dall’intervallo.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: nome SOMMA, argomenti separati da punto e virgola.',
      inglese: 'In Excel inglese: SUM, con la virgola tra gli argomenti. È lo stesso calcolo, cambia solo il nome.',
      google: 'In Fogli Google: SUM. Il separatore dipende dalla lingua del foglio: con impostazione italiana restano i punti e virgola.',
    },
    casiUso: [
      'Totale delle spese o degli incassi del mese.',
      'Ore lavorate in una settimana.',
      'Somma di più colonne, per esempio =SOMMA(B2:B10; D2:D10).',
    ],
    collegate: ['somma.se', 'media'],
    title: 'SOMMA (SUM) in Excel e Fogli Google: sintassi ed esempi',
    description:
      'Come usare SOMMA in Excel e Fogli Google: sintassi, esempio con risultato, errori tipici e differenza con SUM e con i separatori italiani.',
  },
  {
    slug: 'somma.se',
    nome: 'SOMMA.SE',
    nomeInglese: 'SUMIF',
    categoria: 'matematica-e-arrotondamento',
    sintassi: '=SOMMA.SE(intervallo; criteri; [intervallo_somma])',
    sintassiInglese: '=SUMIF(range; criteria; [sum_range])',
    inBreve: 'Somma solo le righe che rispettano un criterio.',
    aCosaServe: [
      'SOMMA.SE somma i valori di una colonna, ma solo per le righe che corrispondono a un criterio. Per esempio: il totale delle vendite del reparto Nord.',
      'Il criterio si scrive tra virgolette quando contiene un operatore, come ">500". Il confronto non distingue maiuscole e minuscole.',
    ],
    argomenti: [
      { nome: 'intervallo', obbligatorio: true, descrizione: 'Le celle da controllare, per esempio i nomi dei reparti in A2:A6.' },
      { nome: 'criteri', obbligatorio: true, descrizione: 'La condizione: un testo, un numero, o un operatore più un valore, come ">500".' },
      { nome: 'intervallo_somma', obbligatorio: false, descrizione: 'Le celle da sommare, in B2:B6. Se lo ometti, SOMMA.SE somma l’intervallo dei criteri.' },
    ],
    esempio: {
      titolo: 'Vendite del reparto Nord',
      guida: 'La colonna A contiene il reparto, la colonna B l’importo. Vuoi solo il totale del Nord.',
      tabella: {
        didascalia: 'Vendite per reparto, intervallo A2:B6',
        intestazioni: ['Riga', 'Reparto', 'Importo'],
        righe: [
          ['2', 'Nord', '1.200,00'],
          ['3', 'Sud', '800,00'],
          ['4', 'Nord', '950,00'],
          ['5', 'Est', '400,00'],
          ['6', 'Nord', '300,00'],
        ],
      },
      passi: [
        'Scrivi i reparti in A2:A6 e gli importi in B2:B6.',
        'Clicca la cella dove vuoi il totale, per esempio D2.',
        'Scrivi =SOMMA.SE(A2:A6;"Nord";B2:B6).',
      ],
      formula: '=SOMMA.SE(A2:A6;"Nord";B2:B6)',
      risultato: '2.450,00',
      lettura: 'Excel somma solo le righe 2, 4 e 6: 1.200 + 950 + 300 = 2.450. Le righe Sud ed Est restano fuori.',
    },
    secondoEsempio: {
      formula: '=SOMMA.SE(B2:B6;">500")',
      risultato: '2.150,00',
      nota: 'Senza il terzo argomento, Excel controlla e somma la stessa colonna B. Risultato: 1.200 + 950 = 2.150.',
    },
    errori: [
      {
        errore: 'Il risultato è sbagliato anche se i numeri sembrano giusti',
        causa: 'L’intervallo dei criteri e l’intervallo da sommare hanno dimensioni diverse. Excel non dà errore e sposta la somma. I due intervalli devono avere lo stesso numero di righe e colonne.',
      },
      {
        errore: 'La formula restituisce 0',
        causa: 'Il criterio con operatore è scritto senza virgolette, per esempio =SOMMA.SE(B2:B6;>500). Il criterio va scritto come testo: ">500". Controlla anche spazi nascosti nei nomi: usa ANNULLA.SPAZI.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: SOMMA.SE, con il punto tra le due parole.',
      inglese: 'In Excel inglese: SUMIF, con gli argomenti separati da virgola.',
      google: 'In Fogli Google: SUMIF. Il nome è sempre in inglese e il separatore segue la lingua del foglio.',
    },
    casiUso: [
      'Totale fatturato per cliente.',
      'Totale spese di una categoria.',
      'Somma degli importi sopra una soglia, come ">1000".',
    ],
    collegate: ['somma.piu.se', 'conta.se'],
    title: 'SOMMA.SE (SUMIF): sommare con una condizione',
    description:
      'SOMMA.SE in Excel e Fogli Google: sintassi, esempio con tabella e risultato, criteri con operatori e i due errori che falsano il totale.',
  },
  {
    slug: 'somma.piu.se',
    nome: 'SOMMA.PIÙ.SE',
    nomeInglese: 'SUMIFS',
    categoria: 'matematica-e-arrotondamento',
    sintassi: '=SOMMA.PIÙ.SE(intervallo_somma; intervallo_criteri1; criterio1; [intervallo_criteri2; criterio2]; …)',
    sintassiInglese: '=SUMIFS(sum_range; criteria_range1; criteria1; [criteria_range2; criteria2]; …)',
    inBreve: 'Somma le righe che rispettano più condizioni insieme.',
    aCosaServe: [
      'SOMMA.PIÙ.SE somma solo le righe che soddisfano tutte le condizioni che indichi. Per esempio: vendite del Nord nel mese di gennaio.',
      'Le condizioni si valutano in contemporanea: la riga entra nel totale solo se le rispetta tutte.',
    ],
    argomenti: [
      { nome: 'intervallo_somma', obbligatorio: true, descrizione: 'Le celle da sommare. Attenzione: viene per primo, non per ultimo.' },
      { nome: 'intervallo_criteri1', obbligatorio: true, descrizione: 'Le celle del primo controllo, per esempio i reparti.' },
      { nome: 'criterio1', obbligatorio: true, descrizione: 'La prima condizione, come "Nord".' },
      { nome: 'intervallo_criteri2; criterio2', obbligatorio: false, descrizione: 'Altre coppie di intervallo e condizione, fino a 127.' },
    ],
    esempio: {
      titolo: 'Vendite del Nord a gennaio',
      guida: 'Due colonne di condizioni (reparto e mese) e una di importi.',
      tabella: {
        didascalia: 'Vendite per reparto e mese, intervallo A2:C6',
        intestazioni: ['Riga', 'Reparto', 'Mese', 'Importo'],
        righe: [
          ['2', 'Nord', 'Gen', '1.200,00'],
          ['3', 'Sud', 'Gen', '800,00'],
          ['4', 'Nord', 'Feb', '950,00'],
          ['5', 'Nord', 'Gen', '300,00'],
          ['6', 'Sud', 'Feb', '700,00'],
        ],
      },
      passi: [
        'Scrivi reparto, mese e importo in A2:C6.',
        'Clicca la cella del risultato, per esempio E2.',
        'Scrivi la formula con l’intervallo degli importi per primo: =SOMMA.PIÙ.SE(C2:C6;A2:A6;"Nord";B2:B6;"Gen").',
      ],
      formula: '=SOMMA.PIÙ.SE(C2:C6;A2:A6;"Nord";B2:B6;"Gen")',
      risultato: '1.500,00',
      lettura: 'Entrano solo le righe 2 e 5, che sono Nord e Gen: 1.200 + 300 = 1.500. La riga 4 è Nord ma è di febbraio, quindi resta fuori.',
    },
    errori: [
      {
        errore: 'Excel restituisce #VALORE!',
        causa: 'Hai copiato l’ordine di SOMMA.SE, mettendo l’intervallo da sommare alla fine. In SOMMA.PIÙ.SE l’intervallo da sommare è il primo argomento.',
      },
      {
        errore: 'Excel restituisce #VALORE! con intervalli giusti',
        causa: 'Gli intervalli hanno dimensioni diverse: per esempio C2:C6 contro A2:A7. Tutti gli intervalli devono avere lo stesso numero di righe.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: SOMMA.PIÙ.SE, con l’accento sulla Ù.',
      inglese: 'In Excel inglese: SUMIFS. Il nome è al plurale: SUMIF è una condizione, SUMIFS è più condizioni.',
      google: 'In Fogli Google: SUMIFS. Accetta anche le formule ARRAYFORMULA, ma la struttura degli argomenti non cambia.',
    },
    casiUso: [
      'Vendite per reparto e per mese.',
      'Spese di una categoria in un intervallo di date.',
      'Ore di un dipendente in un certo progetto.',
    ],
    collegate: ['somma.se', 'conta.piu.se'],
    title: 'SOMMA.PIÙ.SE (SUMIFS): sommare con più condizioni',
    description:
      'SOMMA.PIÙ.SE in Excel e Fogli Google: ordine degli argomenti, esempio con risultato, differenza con SOMMA.SE e gli errori #VALORE! più comuni.',
  },
  {
    slug: 'conta.se',
    nome: 'CONTA.SE',
    nomeInglese: 'COUNTIF',
    categoria: 'tabelle-e-riferimenti',
    sintassi: '=CONTA.SE(intervallo; criteri)',
    sintassiInglese: '=COUNTIF(range; criteria)',
    inBreve: 'Conta quante celle rispettano un criterio.',
    aCosaServe: [
      'CONTA.SE conta le celle che corrispondono a una condizione: quante fatture sono da pagare, quante righe sono del Nord, quante celle contengono una parola.',
      'Il criterio può essere un testo, un numero, un confronto come ">10" oppure un carattere jolly.',
    ],
    argomenti: [
      { nome: 'intervallo', obbligatorio: true, descrizione: 'Le celle da contare, per esempio B2:B6.' },
      { nome: 'criteri', obbligatorio: true, descrizione: 'La condizione: "Pagato", 12, ">10", oppure "Ro*".' },
    ],
    esempio: {
      titolo: 'Quante fatture sono pagate',
      guida: 'La colonna B contiene lo stato di ogni fattura.',
      tabella: {
        didascalia: 'Stato fatture, intervallo A2:B6',
        intestazioni: ['Riga', 'Cliente', 'Stato'],
        righe: [
          ['2', 'Rossi', 'Pagato'],
          ['3', 'Bianchi', 'Da pagare'],
          ['4', 'Verdi', 'Pagato'],
          ['5', 'Neri', 'Pagato'],
          ['6', 'Gialli', 'Da pagare'],
        ],
      },
      passi: [
        'Scrivi clienti e stati in A2:B6.',
        'Clicca la cella del risultato, per esempio D2.',
        'Scrivi =CONTA.SE(B2:B6;"Pagato").',
      ],
      formula: '=CONTA.SE(B2:B6;"Pagato")',
      risultato: '3',
      lettura: 'Le righe 2, 4 e 5 hanno lo stato Pagato: il risultato è 3. Il testo tra virgolette non distingue maiuscole e minuscole: "pagato" dà lo stesso risultato.',
    },
    secondoEsempio: {
      formula: '=CONTA.SE(B2:B6;"<>Pagato")',
      risultato: '2',
      nota: 'L’operatore <> conta le celle che non corrispondono. Conta anche le celle vuote: qui non ci sono, quindi il risultato è 2.',
    },
    errori: [
      {
        errore: 'Il conteggio è 0 anche se il testo si vede',
        causa: 'Il criterio è un numero scritto come testo, oppure ha spazi in più. Prova a pulire la colonna con ANNULLA.SPAZI e verifica con =VAL.NUMERO.',
      },
      {
        errore: 'Il conteggio è più alto del previsto',
        causa: 'Hai usato un carattere jolly senza accorgertene: * sta per qualsiasi sequenza di caratteri. =CONTA.SE(A2:A6;"Ro*") conta anche Rossi e Rossi Srl.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: CONTA.SE, con il punto tra le due parole.',
      inglese: 'In Excel inglese: COUNTIF.',
      google: 'In Fogli Google: COUNTIF. Supporta gli stessi caratteri jolly di Excel, * e ?.',
    },
    casiUso: [
      'Numero di fatture ancora da pagare.',
      'Quante righe contengono una certa città.',
      'Quante celle superano una soglia.',
    ],
    collegate: ['conta.piu.se', 'somma.se'],
    title: 'CONTA.SE (COUNTIF): contare con una condizione',
    description:
      'CONTA.SE in Excel e Fogli Google: sintassi, esempio con risultato, criteri con operatori e caratteri jolly, errori tipici di conteggio.',
  },
  {
    slug: 'conta.piu.se',
    nome: 'CONTA.PIÙ.SE',
    nomeInglese: 'COUNTIFS',
    categoria: 'tabelle-e-riferimenti',
    sintassi: '=CONTA.PIÙ.SE(intervallo1; criterio1; [intervallo2; criterio2]; …)',
    sintassiInglese: '=COUNTIFS(criteria_range1; criteria1; [criteria_range2; criteria2]; …)',
    inBreve: 'Conta le righe che rispettano più criteri.',
    aCosaServe: [
      'CONTA.PIÙ.SE conta le righe che soddisfano tutte le condizioni insieme. Per esempio quante fatture del cliente Rossi sono ancora da pagare.',
      'Gli argomenti vanno a coppie: prima l’intervallo, poi il criterio. Tutti gli intervalli devono avere la stessa dimensione.',
    ],
    argomenti: [
      { nome: 'intervallo1', obbligatorio: true, descrizione: 'Le celle del primo controllo, per esempio i nomi dei clienti.' },
      { nome: 'criterio1', obbligatorio: true, descrizione: 'La prima condizione, come "Rossi".' },
      { nome: 'intervallo2; criterio2', obbligatorio: false, descrizione: 'Altre coppie, fino a 127.' },
    ],
    esempio: {
      titolo: 'Fatture del cliente Rossi da pagare',
      guida: 'Due colonne di condizioni: cliente e stato.',
      tabella: {
        didascalia: 'Fatture, intervallo A2:B6',
        intestazioni: ['Riga', 'Cliente', 'Stato'],
        righe: [
          ['2', 'Rossi', 'Da pagare'],
          ['3', 'Bianchi', 'Pagato'],
          ['4', 'Rossi', 'Pagato'],
          ['5', 'Rossi', 'Da pagare'],
          ['6', 'Verdi', 'Da pagare'],
        ],
      },
      passi: [
        'Scrivi cliente e stato in A2:B6.',
        'Clicca la cella del risultato.',
        'Scrivi =CONTA.PIÙ.SE(A2:A6;"Rossi";B2:B6;"Da pagare").',
      ],
      formula: '=CONTA.PIÙ.SE(A2:A6;"Rossi";B2:B6;"Da pagare")',
      risultato: '2',
      lettura: 'Le righe 2 e 5 sono di Rossi e da pagare: risultato 2. La riga 4 è di Rossi ma pagata, quindi non entra.',
    },
    errori: [
      {
        errore: 'Excel restituisce #VALORE!',
        causa: 'Gli intervalli non hanno la stessa dimensione. Controlla che siano tutti della stessa altezza, per esempio A2:A6 e B2:B6.',
      },
      {
        errore: 'Il criterio preso da un’altra cella non funziona',
        causa: 'Hai scritto ">"&D1 oppure hai messo solo la cella. Per un numero maggiore di D1 serve la forma ">"&D1, con la e commerciale fuori dalle virgolette.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: CONTA.PIÙ.SE, con l’accento sulla Ù.',
      inglese: 'In Excel inglese: COUNTIFS.',
      google: 'In Fogli Google: COUNTIFS, con la stessa sequenza di coppie.',
    },
    casiUso: [
      'Fatture aperte per cliente.',
      'Presenze di un dipendente in un mese.',
      'Righe con due condizioni: città e categoria.',
    ],
    collegate: ['conta.se', 'somma.piu.se'],
    title: 'CONTA.PIÙ.SE (COUNTIFS): contare con più condizioni',
    description:
      'CONTA.PIÙ.SE in Excel e Fogli Google: coppie intervallo-criterio, esempio con risultato, errori #VALORE! e differenza con CONTA.SE.',
  },
  {
    slug: 'media',
    nome: 'MEDIA',
    nomeInglese: 'AVERAGE',
    categoria: 'matematica-e-arrotondamento',
    sintassi: '=MEDIA(num1; [num2]; …)',
    sintassiInglese: '=AVERAGE(number1; [number2]; …)',
    inBreve: 'Fa la media aritmetica dei numeri.',
    aCosaServe: [
      'MEDIA somma i numeri e divide per quanti sono. Restituisce la media aritmetica di un intervallo.',
      'Le celle vuote non contano: non vengono trattate come zero. Se un intervallo non contiene nessun numero, la formula restituisce #DIV/0!.',
    ],
    argomenti: [
      { nome: 'num1', obbligatorio: true, descrizione: 'Il primo numero, cella o intervallo.' },
      { nome: 'num2', obbligatorio: false, descrizione: 'Altri numeri o intervalli, fino a 255.' },
    ],
    esempio: {
      titolo: 'Ore lavorate in media a settimana',
      guida: 'Cinque giorni, l’ultimo con mezza giornata di permesso.',
      tabella: {
        didascalia: 'Ore lavorate, intervallo A2:B6',
        intestazioni: ['Riga', 'Giorno', 'Ore'],
        righe: [
          ['2', 'Lunedì', '7,5'],
          ['3', 'Martedì', '8'],
          ['4', 'Mercoledì', '6'],
          ['5', 'Giovedì', '8,5'],
          ['6', 'Venerdì', '4'],
        ],
      },
      passi: [
        'Scrivi i giorni in A2:A6 e le ore in B2:B6.',
        'Clicca la cella del risultato.',
        'Scrivi =MEDIA(B2:B6).',
      ],
      formula: '=MEDIA(B2:B6)',
      risultato: '6,8',
      lettura: 'La somma è 34 e le celle con numeri sono 5: 34 / 5 = 6,8. Se B7 fosse vuota non cambierebbe nulla; se B7 contenesse 0, la media scenderebbe.',
    },
    errori: [
      {
        errore: 'La media è più alta di quanto ti aspettavi',
        causa: 'Le celle vuote non vengono contate. Se due dipendenti non hanno ore registrate, la media si calcola solo sugli altri. Se vuoi contare anche le celle vuote come zero, dividi la somma per il numero di righe: =SOMMA(B2:B6)/5.',
      },
      {
        errore: 'Excel restituisce #DIV/0!',
        causa: 'Nell’intervallo non c’è nessun numero: solo testi o celle vuote. Controlla che gli importi non siano testo e usa =VAL.NUMERO per verificare.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: MEDIA.',
      inglese: 'In Excel inglese: AVERAGE. Non si chiama MEDIA, quindi le formule copiate da un foglio inglese non funzionano.',
      google: 'In Fogli Google: AVERAGE. Esiste anche AVERAGEA, che conta come zero anche testo e celle vuote.',
    },
    casiUso: [
      'Media delle ore lavorate.',
      'Prezzo medio di vendita.',
      'Voto medio di una classe.',
    ],
    collegate: ['somma', 'arrotonda'],
    title: 'MEDIA (AVERAGE) in Excel: come si calcola e cosa ignora',
    description:
      'MEDIA in Excel e Fogli Google: sintassi, esempio con risultato, come tratta celle vuote e testi, errore #DIV/0! e differenza con AVERAGE.',
  },
  {
    slug: 'se',
    nome: 'SE',
    nomeInglese: 'IF',
    categoria: 'condizioni-e-logica',
    sintassi: '=SE(test; se_vero; [se_falso])',
    sintassiInglese: '=IF(logical_test; value_if_true; [value_if_false])',
    inBreve: 'Sceglie tra due risultati in base a un controllo.',
    aCosaServe: [
      'SE controlla una condizione e restituisce un valore se è vera, un altro se è falsa. È la formula base per gli avvisi: obiettivo raggiunto o no, scadenza superata o no.',
      'La condizione deve poter dare VERO o FALSO. Il confronto si scrive con =, <>, >, <, >=, <=.',
    ],
    argomenti: [
      { nome: 'test', obbligatorio: true, descrizione: 'La condizione da verificare, per esempio B2>=40.' },
      { nome: 'se_vero', obbligatorio: true, descrizione: 'Cosa restituire se la condizione è vera. Il testo va tra virgolette.' },
      { nome: 'se_falso', obbligatorio: false, descrizione: 'Cosa restituire se è falsa. Se lo ometti, Excel restituisce FALSO.' },
    ],
    esempio: {
      titolo: 'Obiettivo di 40 ore raggiunto?',
      guida: 'La colonna B contiene le ore. Vuoi un avviso nella colonna C.',
      tabella: {
        didascalia: 'Ore per dipendente, intervallo A2:B4',
        intestazioni: ['Riga', 'Dipendente', 'Ore'],
        righe: [
          ['2', 'Anna', '42'],
          ['3', 'Bruno', '38'],
          ['4', 'Carla', '40'],
        ],
      },
      passi: [
        'Scrivi i nomi in A2:A4 e le ore in B2:B4.',
        'Clicca C2 e scrivi =SE(B2>=40;"Obiettivo raggiunto";"Sotto obiettivo").',
        'Trascina il quadratino in basso a destra di C2 fino a C4.',
      ],
      formula: '=SE(B2>=40;"Obiettivo raggiunto";"Sotto obiettivo")',
      risultato: 'Obiettivo raggiunto',
      lettura: '42 è maggiore o uguale a 40, quindi la condizione è vera. In C3 compare "Sotto obiettivo" e in C4 "Obiettivo raggiunto": anche 40 esatto è sufficiente con >=.',
    },
    errori: [
      {
        errore: 'Excel mostra #NOME?',
        causa: 'Il testo del risultato è senza virgolette, per esempio =SE(B2>=40;Sì;No). Excel cerca una funzione chiamata Sì. Le scritte vanno sempre tra virgolette.',
      },
      {
        errore: 'La formula restituisce FALSO invece di una scritta',
        causa: 'Hai omesso il terzo argomento: =SE(B2>=40;"Ok"). In quel caso Excel restituisce FALSO quando la condizione non è rispettata. Aggiungi sempre il se_falso, anche solo come "".',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: SE, con due lettere e separatori punto e virgola.',
      inglese: 'In Excel inglese: IF, con la virgola tra gli argomenti.',
      google: 'In Fogli Google: IF. Il testo si mette tra virgolette come in Excel; verifica le virgolette doppie dritte, non quelle tipografiche.',
    },
    casiUso: [
      'Segnare le fatture scadute.',
      'Assegnare un giudizio a un punteggio.',
      'Mostrare "da ordinare" quando la giacenza scende sotto 5.',
    ],
    collegate: ['piu.se', 'se.errore'],
    title: 'SE (IF) in Excel: sintassi, esempi e errori comuni',
    description:
      'Come usare SE in Excel e Fogli Google: condizione, valore se vero e se falso, esempio con tabella, errori con virgolette e FALSO.',
  },
  {
    slug: 'se.errore',
    nome: 'SE.ERRORE',
    nomeInglese: 'IFERROR',
    categoria: 'condizioni-e-logica',
    sintassi: '=SE.ERRORE(valore; valore_se_errore)',
    sintassiInglese: '=IFERROR(value; value_if_error)',
    inBreve: 'Sostituisce un errore con un valore leggibile.',
    aCosaServe: [
      'SE.ERRORE restituisce il risultato della formula, oppure un valore alternativo se la formula dà un errore: #N/D, #DIV/0!, #VALORE! o #RIF!.',
      'Si usa quando un errore è normale, per esempio un codice non presente in elenco, e vuoi una scritta al posto del messaggio di Excel.',
    ],
    argomenti: [
      { nome: 'valore', obbligatorio: true, descrizione: 'La formula o la cella da controllare.' },
      { nome: 'valore_se_errore', obbligatorio: true, descrizione: 'Cosa restituire in caso di errore: 0, "", "non trovato".' },
    ],
    esempio: {
      titolo: 'Percentuale di resi senza dividere per zero',
      guida: 'Quando i pezzi venduti sono zero, la divisione dà #DIV/0!.',
      tabella: {
        didascalia: 'Resi e vendite, intervallo A2:C4',
        intestazioni: ['Riga', 'Prodotto', 'Venduti', 'Resi'],
        righe: [
          ['2', 'Maglia', '200', '4'],
          ['3', 'Cappello', '50', '1'],
          ['4', 'Sciarpa', '0', '0'],
        ],
      },
      passi: [
        'Scrivi i dati in A2:C4.',
        'Clicca D2 e scrivi la divisione protetta: =SE.ERRORE(C2/B2;0).',
        'Formatta D2:D4 come percentuale.',
      ],
      formula: '=SE.ERRORE(C2/B2;0)',
      risultato: '2%',
      lettura: 'In D2 il calcolo è 4/200 = 0,02, cioè 2%. In D4 la divisione per zero darebbe errore: la formula mostra 0.',
    },
    errori: [
      {
        errore: 'SE.ERRORE nasconde un errore vero',
        causa: 'La formula contiene un riferimento sbagliato e restituisce #RIF!, ma SE.ERRORE lo copre. Controlla la formula senza SE.ERRORE prima di aggiungerlo.',
      },
      {
        errore: 'Le somme ignorano le celle con il risultato alternativo',
        causa: 'Con valore_se_errore "" la cella contiene testo vuoto: SOMMA la ignora, ma CONTA.VALORI la conta. Se conti righe, usa 0 come valore alternativo.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: SE.ERRORE. Nelle versioni molto vecchie, precedenti al 2007, non esiste e serve =SE(VAL.ERRORE(...);...).',
      inglese: 'In Excel inglese: IFERROR.',
      google: 'In Fogli Google: IFERROR, con gli stessi due argomenti.',
    },
    casiUso: [
      'CERCA.VERT che non trova il codice.',
      'Divisioni dove il divisore può essere zero.',
      'Report da stampare senza celle di errore.',
    ],
    collegate: ['cerca.vert', 'se'],
    title: 'SE.ERRORE (IFERROR): sostituire gli errori di Excel',
    description:
      'SE.ERRORE in Excel e Fogli Google: sintassi, esempio con #DIV/0! sostituito da 0, due errori comuni e differenza con IFERROR.',
  },
  {
    slug: 'cerca.vert',
    nome: 'CERCA.VERT',
    nomeInglese: 'VLOOKUP',
    categoria: 'ricerca-e-testo',
    sintassi: '=CERCA.VERT(valore; matrice_tabella; indice; [intervallo])',
    sintassiInglese: '=VLOOKUP(lookup_value; table_array; col_index_num; [range_lookup])',
    inBreve: 'Cerca un codice in una tabella e restituisce un dato della riga.',
    aCosaServe: [
      'CERCA.VERT cerca un valore nella prima colonna di una tabella e restituisce il valore della stessa riga in un’altra colonna. Per esempio: dal codice articolo al prezzo.',
      'La ricerca va sempre da sinistra verso destra: il valore cercato deve stare nella prima colonna dell’intervallo. Con FALSO come ultimo argomento la corrispondenza deve essere esatta.',
    ],
    argomenti: [
      { nome: 'valore', obbligatorio: true, descrizione: 'Il valore da cercare, come "A300".' },
      { nome: 'matrice_tabella', obbligatorio: true, descrizione: 'L’intervallo della tabella, con il codice nella prima colonna.' },
      { nome: 'indice', obbligatorio: true, descrizione: 'Il numero di colonna da restituire, contato dall’inizio dell’intervallo: 3 = terza colonna.' },
      { nome: 'intervallo', obbligatorio: false, descrizione: 'FALSO per una corrispondenza esatta, VERO per una approssimativa su tabella ordinata. Metti sempre FALSO.' },
    ],
    esempio: {
      titolo: 'Dal codice articolo al prezzo',
      guida: 'Hai un listino in A2:C5 e cerchi il prezzo del codice A300.',
      tabella: {
        didascalia: 'Listino, intervallo A2:C5',
        intestazioni: ['Riga', 'Codice', 'Prodotto', 'Prezzo'],
        righe: [
          ['2', 'A100', 'Maglia', '24,90'],
          ['3', 'A200', 'Pantaloni', '39,90'],
          ['4', 'A300', 'Giacca', '89,00'],
          ['5', 'A400', 'Sciarpa', '15,50'],
        ],
      },
      passi: [
        'Scrivi il listino in A1:C5, con le intestazioni.',
        'Clicca la cella del risultato.',
        'Scrivi =CERCA.VERT("A300";A2:C5;3;FALSO).',
      ],
      formula: '=CERCA.VERT("A300";A2:C5;3;FALSO)',
      risultato: '89,00',
      lettura: 'Excel trova A300 nella riga 4, conta tre colonne dall’inizio dell’intervallo (Codice, Prodotto, Prezzo) e restituisce 89,00. Il valore cercato deve essere nella prima colonna.',
    },
    errori: [
      {
        errore: 'Excel restituisce #N/D',
        causa: 'Il valore non esiste nella prima colonna, oppure esiste con spazi in più o come numero invece che come testo. Metti la ricerca tra SE.ERRORE e pulisci i dati con ANNULLA.SPAZI.',
      },
      {
        errore: 'La formula restituisce il valore sbagliato, senza errori',
        causa: 'Hai dimenticato FALSO o hai scritto VERO. Con VERO Excel cerca il valore più vicino e presume che la prima colonna sia in ordine crescente: su un listino disordinato il risultato cambia. Usa sempre FALSO.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: CERCA.VERT, con il punto tra le due parole.',
      inglese: 'In Excel inglese: VLOOKUP. V sta per vertical: cerca in verticale, per colonna.',
      google: 'In Fogli Google: VLOOKUP. Esiste anche CERCA.X, che è più flessibile e va preferito quando disponibile.',
    },
    casiUso: [
      'Prezzo dal codice articolo.',
      'Nome del cliente dalla partita IVA.',
      'Compilare un ordine leggendo il listino.',
    ],
    collegate: ['cerca.x', 'indice'],
    title: 'CERCA.VERT (VLOOKUP): sintassi, esempi e #N/D',
    description:
      'CERCA.VERT in Excel e Fogli Google: come funziona, indice di colonna, FALSO obbligatorio, esempio con risultato e i due errori più frequenti.',
  },
  {
    slug: 'cerca.x',
    nome: 'CERCA.X',
    nomeInglese: 'XLOOKUP',
    categoria: 'ricerca-e-testo',
    sintassi: '=CERCA.X(valore; matrice_ricerca; matrice_restituita; [se_non_trovato]; [modalità_corrispondenza]; [modalità_ricerca])',
    sintassiInglese: '=XLOOKUP(lookup_value; lookup_array; return_array; [if_not_found]; [match_mode]; [search_mode])',
    inBreve: 'Cerca in qualsiasi direzione e restituisce un valore o un errore personalizzato.',
    aCosaServe: [
      'CERCA.X cerca un valore in una colonna e restituisce il valore corrispondente in un’altra colonna, senza il vincolo della prima colonna a sinistra.',
      'Il quarto argomento sostituisce SE.ERRORE: scrivi lì il valore da mostrare quando la corrispondenza non esiste. La corrispondenza esatta è quella predefinita, quindi non serve FALSO.',
    ],
    argomenti: [
      { nome: 'valore', obbligatorio: true, descrizione: 'Il valore da cercare.' },
      { nome: 'matrice_ricerca', obbligatorio: true, descrizione: 'L’intervallo in cui cercare, come A2:A5.' },
      { nome: 'matrice_restituita', obbligatorio: true, descrizione: 'L’intervallo da cui prendere il risultato, come C2:C5.' },
      { nome: 'se_non_trovato', obbligatorio: false, descrizione: 'Cosa restituire se la ricerca non trova nulla, come "non trovato".' },
      { nome: 'modalità_corrispondenza', obbligatorio: false, descrizione: '0 corrispondenza esatta (predefinita), -1 esatta o minore, 1 esatta o maggiore, 2 con caratteri jolly.' },
      { nome: 'modalità_ricerca', obbligatorio: false, descrizione: '1 dal primo all’ultimo (predefinita), -1 dall’ultimo al primo, 2 e -2 ricerca binaria.' },
    ],
    esempio: {
      titolo: 'Giacenza dal codice articolo',
      guida: 'CERCA.X legge la colonna dei codici e restituisce la giacenza, con un messaggio se il codice non c’è.',
      tabella: {
        didascalia: 'Giacenze, intervallo A2:C5',
        intestazioni: ['Riga', 'Codice', 'Articolo', 'Giacenza'],
        righe: [
          ['2', 'A100', 'Maglia', '12'],
          ['3', 'A200', 'Pantaloni', '0'],
          ['4', 'A300', 'Giacca', '7'],
          ['5', 'A400', 'Sciarpa', '25'],
        ],
      },
      passi: [
        'Scrivi i dati in A2:C5.',
        'Clicca la cella del risultato.',
        'Scrivi =CERCA.X("A300";A2:A5;C2:C5;"non trovato").',
      ],
      formula: '=CERCA.X("A300";A2:A5;C2:C5;"non trovato")',
      risultato: '7',
      lettura: 'La ricerca trova A300 nella terza riga dell’intervallo e restituisce la terza cella di C2:C5, cioè 7. Se scrivi "A900", la formula restituisce "non trovato" invece di #N/D.',
    },
    errori: [
      {
        errore: 'Excel restituisce #NOME?',
        causa: 'CERCA.X non esiste in Excel 2019 e nelle versioni precedenti: serve Excel 2021 o Microsoft 365. Chi apre il file con una versione vecchia vede #NOME?.',
      },
      {
        errore: 'Excel restituisce #VALORE!',
        causa: 'La matrice di ricerca e quella restituita hanno dimensioni diverse: per esempio A2:A5 e C2:C10. Devono avere lo stesso numero di righe.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: CERCA.X. Disponibile da Excel 2021 e in Microsoft 365.',
      inglese: 'In Excel inglese: XLOOKUP. Non ha bisogno di contare le colonne: prendi l’intervallo che vuoi.',
      google: 'In Fogli Google: XLOOKUP, disponibile in tutti i fogli. Se lavori a quattro mani con Excel 2019, resta su INDICE e CONFRONTA.',
    },
    casiUso: [
      'Prezzo o giacenza dal codice, anche con colonne non ordinate.',
      'Ricerca all’indietro, da destra verso sinistra.',
      'Ultimo movimento di un cliente: modalità di ricerca -1.',
    ],
    collegate: ['cerca.vert', 'confronta'],
    title: 'CERCA.X (XLOOKUP) in Excel e Fogli Google: guida pratica',
    description:
      'CERCA.X: sintassi, esempio con risultato, valore se non trovato, differenza con CERCA.VERT e disponibilità per versione di Excel.',
  },
  {
    slug: 'indice',
    nome: 'INDICE',
    nomeInglese: 'INDEX',
    categoria: 'tabelle-e-riferimenti',
    sintassi: '=INDICE(matrice; riga; [colonna])',
    sintassiInglese: '=INDEX(array; row_num; [column_num])',
    inBreve: 'Restituisce il valore di una cella indicata per riga e colonna.',
    aCosaServe: [
      'INDICE prende un intervallo e restituisce la cella che si trova in una certa posizione: terza riga, seconda colonna.',
      'Da solo è poco utile. Diventa potente con CONFRONTA: CONFRONTA trova la posizione, INDICE prende il valore. Insieme sostituiscono CERCA.VERT e funzionano in entrambe le direzioni.',
    ],
    argomenti: [
      { nome: 'matrice', obbligatorio: true, descrizione: 'L’intervallo da leggere, come C2:C5 oppure A2:C5.' },
      { nome: 'riga', obbligatorio: true, descrizione: 'La posizione della riga dentro l’intervallo, contata da 1 e non dal numero di riga del foglio.' },
      { nome: 'colonna', obbligatorio: false, descrizione: 'La posizione della colonna dentro l’intervallo. Serve solo se l’intervallo ha più colonne.' },
    ],
    esempio: {
      titolo: 'Terzo prezzo del listino',
      guida: 'Un intervallo di una sola colonna: basta la posizione di riga.',
      tabella: {
        didascalia: 'Listino, intervallo A2:C5',
        intestazioni: ['Riga', 'Codice', 'Prodotto', 'Prezzo'],
        righe: [
          ['2', 'A100', 'Maglia', '24,90'],
          ['3', 'A200', 'Pantaloni', '39,90'],
          ['4', 'A300', 'Giacca', '89,00'],
          ['5', 'A400', 'Sciarpa', '15,50'],
        ],
      },
      passi: [
        'Scrivi il listino in A1:C5.',
        'Clicca la cella del risultato.',
        'Scrivi =INDICE(C2:C5;3).',
      ],
      formula: '=INDICE(C2:C5;3)',
      risultato: '89,00',
      lettura: 'Il terzo valore dell’intervallo C2:C5 è quello della riga 4 del foglio: 89,00. La posizione 1 è C2, non la riga 1 del foglio.',
    },
    secondoEsempio: {
      formula: '=INDICE(A2:C5;2;2)',
      risultato: 'Pantaloni',
      nota: 'Con un intervallo di più colonne servono due posizioni: seconda riga, seconda colonna. La cella cercata è B3.',
    },
    errori: [
      {
        errore: 'Excel restituisce il valore di un’altra riga',
        causa: 'Hai contato le righe a partire dalla riga 1 del foglio. INDICE conta dall’inizio dell’intervallo: se l’intervallo è C2:C5, la posizione 1 è C2.',
      },
      {
        errore: 'Excel restituisce #RIF!',
        causa: 'La posizione richiesta è più grande dell’intervallo: per esempio =INDICE(C2:C5;6). Controlla quante righe contiene l’intervallo o usa CONFRONTA per non contarle a mano.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: INDICE.',
      inglese: 'In Excel inglese: INDEX. Con MATCH si scrive INDEX(MATCH).',
      google: 'In Fogli Google: INDEX, con lo stesso comportamento per riga e colonna.',
    },
    casiUso: [
      'Estrarre un valore da una tabella per posizione.',
      'Sostituire CERCA.VERT quando la colonna da leggere sta a sinistra.',
      'Prendere l’ultimo valore di una colonna con CONTA.VALORI.',
    ],
    collegate: ['confronta', 'cerca.vert'],
    title: 'INDICE (INDEX): prendere un valore per posizione',
    description:
      'INDICE in Excel e Fogli Google: sintassi con riga e colonna, esempio con risultato, uso con CONFRONTA e errori di posizione e #RIF!.',
  },
  {
    slug: 'confronta',
    nome: 'CONFRONTA',
    nomeInglese: 'MATCH',
    categoria: 'ricerca-e-testo',
    sintassi: '=CONFRONTA(valore; matrice; [tipo_corrispondenza])',
    sintassiInglese: '=MATCH(lookup_value; lookup_array; [match_type])',
    inBreve: 'Restituisce la posizione di un valore in un elenco.',
    aCosaServe: [
      'CONFRONTA cerca un valore in un intervallo e restituisce la sua posizione: 1 per la prima cella, 2 per la seconda. Non restituisce il valore, ma dove si trova.',
      'Con tipo 0 la corrispondenza è esatta, ed è il caso che serve quasi sempre. Con 0 il valore può essere in qualsiasi ordine.',
    ],
    argomenti: [
      { nome: 'valore', obbligatorio: true, descrizione: 'Il valore da cercare, come "A300".' },
      { nome: 'matrice', obbligatorio: true, descrizione: 'Un intervallo di una sola riga o di una sola colonna.' },
      { nome: 'tipo_corrispondenza', obbligatorio: false, descrizione: '0 per corrispondenza esatta. 1 e -1 richiedono un elenco ordinato.' },
    ],
    esempio: {
      titolo: 'In che posizione sta il codice A300',
      guida: 'Il risultato è la posizione, non il prezzo.',
      tabella: {
        didascalia: 'Listino, intervallo A2:C5',
        intestazioni: ['Riga', 'Codice', 'Prodotto', 'Prezzo'],
        righe: [
          ['2', 'A100', 'Maglia', '24,90'],
          ['3', 'A200', 'Pantaloni', '39,90'],
          ['4', 'A300', 'Giacca', '89,00'],
          ['5', 'A400', 'Sciarpa', '15,50'],
        ],
      },
      passi: [
        'Scrivi i codici in A2:A5.',
        'Clicca la cella del risultato.',
        'Scrivi =CONFRONTA("A300";A2:A5;0).',
      ],
      formula: '=CONFRONTA("A300";A2:A5;0)',
      risultato: '3',
      lettura: 'A300 è il terzo valore dell’intervallo, quindi la formula restituisce 3. Per avere il prezzo, combinala con INDICE: =INDICE(C2:C5;CONFRONTA("A300";A2:A5;0)) restituisce 89,00.',
    },
    errori: [
      {
        errore: 'Excel restituisce #N/D',
        causa: 'Il valore non esiste, oppure esiste come testo con spazi in più o come numero. Con tipo 0 il confronto deve essere identico. Prova con ANNULLA.SPAZI o cerca una parte del testo con "*".',
      },
      {
        errore: 'Il risultato cambia da un giorno all’altro',
        causa: 'Hai usato 1 al posto di 0. Con 1 CONFRONTA presume l’elenco in ordine crescente e restituisce l’ultima posizione minore o uguale al valore: su un elenco non ordinato il risultato non è affidabile.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: CONFRONTA.',
      inglese: 'In Excel inglese: MATCH. La coppia INDEX + MATCH è la più comune nei fogli inglesi.',
      google: 'In Fogli Google: MATCH, con gli stessi tre argomenti e lo stesso tipo 0.',
    },
    casiUso: [
      'Trovare la riga di un codice in una tabella lunga.',
      'Numerare le occorrenze di un valore.',
      'Combinata con INDICE, leggere una colonna a sinistra.',
    ],
    collegate: ['indice', 'cerca.x'],
    title: 'CONFRONTA (MATCH): trovare la posizione di un valore',
    description:
      'CONFRONTA in Excel e Fogli Google: sintassi, tipo 0, esempio con posizione 3, uso con INDICE e gli errori che rendono il risultato inaffidabile.',
  },
];
