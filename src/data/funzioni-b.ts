import type { Funzione } from './tipi';

export const funzioniB: Funzione[] = [
  {
    slug: 'piu.se',
    nome: 'PIÙ.SE',
    nomeInglese: 'IFS',
    categoria: 'condizioni-e-logica',
    sintassi: '=PIÙ.SE(test1; valore1; [test2; valore2]; …; [VERO; valore_predefinito])',
    sintassiInglese: '=IFS(test1; value1; [test2; value2]; …; [TRUE; default_value])',
    inBreve: 'Sceglie il primo risultato la cui condizione è vera.',
    aCosaServe: [
      'PIÙ.SE controlla più condizioni in sequenza e restituisce il valore della prima che risulta vera. Sostituisce le formule SE una dentro l’altra, che diventano illeggibili dopo due livelli.',
      'L’ordine conta: Excel si ferma al primo test vero. Metti per primo il caso più stretto e chiudi con VERO per il caso che resta.',
    ],
    argomenti: [
      { nome: 'test1', obbligatorio: true, descrizione: 'La prima condizione, per esempio B2>=90.' },
      { nome: 'valore1', obbligatorio: true, descrizione: 'Cosa restituire se il primo test è vero.' },
      { nome: 'test2; valore2', obbligatorio: false, descrizione: 'Altre coppie di condizione e risultato, fino a 127.' },
      { nome: 'VERO; valore_predefinito', obbligatorio: false, descrizione: 'L’ultimo test scritto come VERO: raccoglie tutti i casi non ancora gestiti.' },
    ],
    esempio: {
      titolo: 'Giudizio da un punteggio',
      guida: 'Quattro fasce: da 90 in su A, da 75 B, da 60 C, sotto 60 D.',
      tabella: {
        didascalia: 'Punteggi, intervallo A2:B5',
        intestazioni: ['Riga', 'Candidato', 'Punteggio'],
        righe: [
          ['2', 'Anna', '92'],
          ['3', 'Bruno', '74'],
          ['4', 'Carla', '58'],
          ['5', 'Dario', '45'],
        ],
      },
      passi: [
        'Scrivi i nomi in A2:A5 e i punteggi in B2:B5.',
        'Clicca C2.',
        'Scrivi la formula, dal caso più alto al più basso: =PIÙ.SE(B2>=90;"A";B2>=75;"B";B2>=60;"C";VERO;"D").',
        'Trascina la formula fino a C5.',
      ],
      formula: '=PIÙ.SE(B2>=90;"A";B2>=75;"B";B2>=60;"C";VERO;"D")',
      risultato: 'A',
      lettura: '92 soddisfa il primo test, quindi Excel si ferma e restituisce A. Per Carla, 58, tutti i test numerici sono falsi e scatta VERO: il risultato è D.',
    },
    errori: [
      {
        errore: 'Excel restituisce #N/D',
        causa: 'Nessun test è vero e manca la coppia finale VERO; valore. Per esempio un punteggio di 45 con i test che partono da 60. Chiudi sempre con VERO;"…".',
      },
      {
        errore: 'Il risultato è la fascia sbagliata',
        causa: 'I test non sono in ordine dal più stretto al più largo. Con B2>=60 scritto per primo, un punteggio di 92 restituisce C e non A, perché Excel si ferma al primo test vero.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: PIÙ.SE, con l’accento sulla Ù. Disponibile da Excel 2019 e in Microsoft 365.',
      inglese: 'In Excel inglese: IFS. Nelle versioni precedenti si usa SE annidato.',
      google: 'In Fogli Google: IFS, con la stessa logica del primo test vero.',
    },
    casiUso: [
      'Fasce di sconto in base al fatturato.',
      'Giudizi e voti in lettere.',
      'Scaglioni di spedizione in base al peso.',
    ],
    collegate: ['se', 'se.errore'],
    title: 'PIÙ.SE (IFS): più condizioni senza SE annidati',
    description:
      'PIÙ.SE in Excel e Fogli Google: sintassi, esempio con fasce di punteggio, ordine dei test, errore #N/D e differenza con SE.',
  },
  {
    slug: 'arrotonda',
    nome: 'ARROTONDA',
    nomeInglese: 'ROUND',
    categoria: 'matematica-e-arrotondamento',
    sintassi: '=ARROTONDA(num; num_cifre)',
    sintassiInglese: '=ROUND(number; num_digits)',
    inBreve: 'Arrotonda un numero a un numero di cifre deciso.',
    aCosaServe: [
      'ARROTONDA cambia il valore di un numero portandolo al numero di decimali che indichi. Serve quando il risultato entra in un calcolo o in una fattura e deve essere arrotondato davvero.',
      'Con num_cifre negativo arrotonda a decine, centinaia o migliaia: -1 alle decine, -2 alle centinaia.',
    ],
    argomenti: [
      { nome: 'num', obbligatorio: true, descrizione: 'Il numero o la formula da arrotondare.' },
      { nome: 'num_cifre', obbligatorio: true, descrizione: 'Quanti decimali tenere. 0 arrotonda all’intero, 2 ai centesimi, -2 alle centinaia.' },
    ],
    esempio: {
      titolo: 'Prezzi in fattura con due decimali',
      guida: 'I prezzi calcolati hanno troppi decimali: in fattura ne servono due.',
      tabella: {
        didascalia: 'Prezzi calcolati, intervallo A2:B3',
        intestazioni: ['Riga', 'Prodotto', 'Prezzo calcolato'],
        righe: [
          ['2', 'Maglia', '24,8671'],
          ['3', 'Pantaloni', '39,9449'],
        ],
      },
      passi: [
        'Scrivi i prezzi con tutti i decimali in B2:B3.',
        'Clicca C2.',
        'Scrivi =ARROTONDA(B2;2).',
      ],
      formula: '=ARROTONDA(B2;2)',
      risultato: '24,87',
      lettura: '24,8671 diventa 24,87 perché la terza cifra decimale, 7, è 5 o più. Per il secondo prezzo la formula dà 39,94.',
    },
    secondoEsempio: {
      formula: '=ARROTONDA(1234,5678;-2)',
      risultato: '1.200',
      nota: 'Con num_cifre negativo l’arrotondamento sale alle centinaia: 1234,5678 diventa 1.200. Il valore nel calcolo cambia, non solo quello che vedi.',
    },
    errori: [
      {
        errore: 'Il totale non torna anche se i numeri sembrano arrotondati',
        causa: 'Hai arrotondato solo la visualizzazione con il formato celle. Il numero sotto resta 24,8671 e la somma usa quello. Se serve il valore arrotondato, usa ARROTONDA nella formula.',
      },
      {
        errore: 'Il risultato è 1200 e non 1235',
        causa: 'num_cifre negativo non è un errore: -2 arrotonda alle centinaia, -1 alle decine. Controlla il secondo argomento prima di cercare problemi altrove.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: ARROTONDA, con una R sola dopo la O.',
      inglese: 'In Excel inglese: ROUND. Non confonderlo con ROUNDUP, che in italiano è ARROTONDA.PER.ECCESSO.',
      google: 'In Fogli Google: ROUND, con gli stessi due argomenti e gli stessi risultati.',
    },
    casiUso: [
      'Prezzi e imponibili in fattura.',
      'Medie da riportare con due decimali.',
      'Arrotondamento di ore a mezz’ora.',
    ],
    collegate: ['arrotonda.per.eccesso', 'media'],
    title: 'ARROTONDA (ROUND): arrotondare i numeri in Excel',
    description:
      'ARROTONDA in Excel e Fogli Google: sintassi, esempio con due decimali, cifre negative, differenza tra valore e formato e con ROUNDUP.',
  },
  {
    slug: 'arrotonda.per.eccesso',
    nome: 'ARROTONDA.PER.ECCESSO',
    nomeInglese: 'ROUNDUP',
    categoria: 'matematica-e-arrotondamento',
    sintassi: '=ARROTONDA.PER.ECCESSO(num; num_cifre)',
    sintassiInglese: '=ROUNDUP(number; num_digits)',
    inBreve: 'Arrotonda sempre verso l’alto.',
    aCosaServe: [
      'ARROTONDA.PER.ECCESSO porta un numero al valore superiore, anche quando la cifra da tagliare è piccola. 3,2 diventa 4. Serve per fatturare a blocchi interi: ore, scatole, corse.',
      'Con num_cifre 0 arrotonda all’intero. Con 1 tiene un decimale, sempre salendo.',
    ],
    argomenti: [
      { nome: 'num', obbligatorio: true, descrizione: 'Il numero da arrotondare.' },
      { nome: 'num_cifre', obbligatorio: true, descrizione: 'Quanti decimali tenere. 0 arrotonda all’intero superiore.' },
    ],
    esempio: {
      titolo: 'Ore da fatturare a blocchi interi',
      guida: 'Il contratto fattura ogni ora iniziata: 3,2 ore si fatturano come 4.',
      tabella: {
        didascalia: 'Ore lavorate, intervallo A2:B4',
        intestazioni: ['Riga', 'Cliente', 'Ore'],
        righe: [
          ['2', 'Rossi', '3,2'],
          ['3', 'Bianchi', '7,5'],
          ['4', 'Verdi', '12,1'],
        ],
      },
      passi: [
        'Scrivi i clienti in A2:A4 e le ore in B2:B4.',
        'Clicca C2.',
        'Scrivi =ARROTONDA.PER.ECCESSO(B2;0).',
      ],
      formula: '=ARROTONDA.PER.ECCESSO(B2;0)',
      risultato: '4',
      lettura: '3,2 sale a 4 anche se il decimale è solo 2. Per Bianchi il risultato è 8, per Verdi 13. Nessun valore scende mai.',
    },
    errori: [
      {
        errore: 'Hai arrotondato 7,5 a 7',
        causa: 'Hai usato ARROTONDA.PER.DIFETTO, che scende sempre, oppure il formato celle che mostra zero decimali. Controlla il nome della funzione nella barra della formula.',
      },
      {
        errore: 'Con numeri negativi il risultato sembra sbagliato',
        causa: 'Con i negativi l’arrotondamento per eccesso si allontana dallo zero: -2,3 diventa -3. Se vuoi il valore più vicino allo zero, usa ARROTONDA.PER.DIFETTO oppure TRONCA.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: ARROTONDA.PER.ECCESSO, scritto per esteso.',
      inglese: 'In Excel inglese: ROUNDUP.',
      google: 'In Fogli Google: ROUNDUP, con gli stessi argomenti. Esiste anche CEILING per arrotondare a un multiplo.',
    },
    casiUso: [
      'Ore o corse da fatturare a blocchi interi.',
      'Numero di scatole necessarie per spedire.',
      'Preventivi con prezzi che salgono al multiplo di 5.',
    ],
    collegate: ['arrotonda', 'somma'],
    title: 'ARROTONDA.PER.ECCESSO (ROUNDUP): arrotondare in su',
    description:
      'ARROTONDA.PER.ECCESSO in Excel e Fogli Google: sintassi, esempio con ore fatturate, comportamento sui numeri negativi e differenza con ARROTONDA.',
  },
  {
    slug: 'annulla.spazi',
    nome: 'ANNULLA.SPAZI',
    nomeInglese: 'TRIM',
    categoria: 'testi',
    sintassi: '=ANNULLA.SPAZI(testo)',
    sintassiInglese: '=TRIM(text)',
    inBreve: 'Toglie gli spazi in più da un testo.',
    aCosaServe: [
      'ANNULLA.SPAZI elimina gli spazi all’inizio e alla fine di un testo e riduce gli spazi doppi in mezzo a uno solo. È la prima cosa da fare quando CERCA.VERT o CONTA.SE non trovano valori che a occhio ci sono.',
      'Gli spazi in più arrivano spesso da copia e incolla, da esportazioni CSV o da chi digita senza guardare.',
    ],
    argomenti: [
      { nome: 'testo', obbligatorio: true, descrizione: 'Il testo o la cella da pulire.' },
    ],
    esempio: {
      titolo: 'Pulire nomi copiati da un CSV',
      guida: 'Due celle con spazi di troppo, un formato di nome e uno con spazio doppio in mezzo.',
      tabella: {
        didascalia: 'Nomi da pulire, intervallo A2:B3',
        intestazioni: ['Riga', 'Nome originale', 'Risultato di ANNULLA.SPAZI'],
        righe: [
          ['2', '"  Mario Rossi"', 'Mario Rossi'],
          ['3', '"Anna   Bianchi"', 'Anna Bianchi'],
        ],
      },
      passi: [
        'Metti i nomi in A2:A3, con gli spazi come sono.',
        'Clicca B2.',
        'Scrivi =ANNULLA.SPAZI(A2).',
      ],
      formula: '=ANNULLA.SPAZI(A2)',
      risultato: 'Mario Rossi',
      lettura: 'Due spazi iniziali spariscono. In B3 i tre spazi tra nome e cognome diventano uno. La lunghezza passa da 15 a 11 caratteri: controlla con LUNGHEZZA.',
    },
    errori: [
      {
        errore: 'Lo spazio non sparisce',
        causa: 'Non è uno spazio normale ma uno spazio unificatore, il carattere 160, tipico delle pagine web. ANNULLA.SPAZI non lo tocca: usa =SOSTITUISCI(A2;CARATT(160);" ") e poi ANNULLA.SPAZI.',
      },
      {
        errore: 'La formula dà errore su un numero',
        causa: 'ANNULLA.SPAZI lavora solo sul testo. Se la cella contiene un numero, Excel lo converte in testo e il risultato non si somma più. Sui numeri non serve.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: ANNULLA.SPAZI.',
      inglese: 'In Excel inglese: TRIM.',
      google: 'In Fogli Google: TRIM. Attenzione: in Fogli Google TRIM toglie anche gli spazi unificatori, quindi si comporta in modo più aggressivo di Excel.',
    },
    casiUso: [
      'Pulire un elenco clienti importato.',
      'Preparare i dati per CERCA.VERT.',
      'Togliere gli spazi dopo un copia e incolla.',
    ],
    collegate: ['concat', 'stringa.estrai'],
    title: 'ANNULLA.SPAZI (TRIM): togliere gli spazi in più',
    description:
      'ANNULLA.SPAZI in Excel e Fogli Google: sintassi, esempio con risultato, spazi unificatori, numeri convertiti in testo e uso prima di CERCA.VERT.',
  },
  {
    slug: 'concat',
    nome: 'CONCAT',
    nomeInglese: 'CONCAT',
    categoria: 'testi',
    sintassi: '=CONCAT(testo1; [testo2]; …)',
    sintassiInglese: '=CONCAT(text1; [text2]; …)',
    inBreve: 'Unisce più testi o intervalli in una cella.',
    aCosaServe: [
      'CONCAT unisce il contenuto di più celle in un’unica stringa. È la versione moderna di CONCATENA: accetta anche intervalli interi.',
      'Non aggiunge separatori da sola. Se vuoi uno spazio o una virgola, mettili come argomento tra virgolette: " ".',
    ],
    argomenti: [
      { nome: 'testo1', obbligatorio: true, descrizione: 'Il primo testo, cella o intervallo.' },
      { nome: 'testo2', obbligatorio: false, descrizione: 'Altri testi o intervalli, fino a 253.' },
    ],
    esempio: {
      titolo: 'Codice cliente composto',
      guida: 'Vuoi un codice unico che unisce iniziale del nome, cognome e numero.',
      tabella: {
        didascalia: 'Anagrafica, intervallo A2:C4',
        intestazioni: ['Riga', 'Nome', 'Cognome', 'Numero'],
        righe: [
          ['2', 'Mario', 'Rossi', '104'],
          ['3', 'Anna', 'Bianchi', '105'],
          ['4', 'Luca', 'Verdi', '106'],
        ],
      },
      passi: [
        'Scrivi nome, cognome e numero in A2:C4.',
        'Clicca D2.',
        'Scrivi =CONCAT(SINISTRA(A2;1);B2;C2).',
      ],
      formula: '=CONCAT(SINISTRA(A2;1);B2;C2)',
      risultato: 'MRossi104',
      lettura: 'SINISTRA prende la M, poi CONCAT attacca Rossi e 104. Senza il separatore il risultato è attaccato: è normale, CONCAT non mette spazi.',
    },
    secondoEsempio: {
      formula: '=CONCAT(A2;" ";B2)',
      risultato: 'Mario Rossi',
      nota: 'Lo spazio tra virgolette è un argomento come gli altri. Puoi ottenere lo stesso con l’operatore e commerciale: =A2&" "&B2.',
    },
    errori: [
      {
        errore: 'Il risultato è MarioRossi, senza spazio',
        causa: 'Manca l’argomento con lo spazio: " ". CONCAT non separa nulla da sola. Aggiungi " " tra le due celle o usa &" "&.',
      },
      {
        errore: 'Excel mostra #NOME? su file aperti da altri',
        causa: 'CONCAT esiste da Excel 2019 e in Microsoft 365. Chi usa Excel 2016 o precedente non la riconosce: in quel caso usa CONCATENA, che funziona in tutte le versioni.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: CONCAT, con lo stesso nome dell’inglese.',
      inglese: 'In Excel inglese: CONCAT, introdotta con Excel 2019 al posto di CONCATENATE.',
      google: 'In Fogli Google: CONCAT esiste ma accetta solo due argomenti e non gli intervalli. Per unire tre o più pezzi usa CONCATENATE, TEXTJOIN o l’operatore &.',
    },
    casiUso: [
      'Comporre un codice da più colonne.',
      'Unire nome e cognome in una sola cella.',
      'Preparare un testo per un’etichetta o una mail.',
    ],
    collegate: ['sinistra', 'annulla.spazi'],
    title: 'CONCAT: unire testi e celle in Excel e Fogli Google',
    description:
      'CONCAT in Excel e Fogli Google: sintassi, esempio con codice cliente, spazi tra gli argomenti, differenza con CONCATENA e limite dei due argomenti nei Fogli.',
  },
  {
    slug: 'sinistra',
    nome: 'SINISTRA',
    nomeInglese: 'LEFT',
    categoria: 'testi',
    sintassi: '=SINISTRA(testo; [num_caratteri])',
    sintassiInglese: '=LEFT(text; [num_chars])',
    inBreve: 'Prende i primi caratteri di un testo, partendo da sinistra.',
    aCosaServe: [
      'SINISTRA restituisce i primi caratteri di una cella. Serve per estrarre una sigla, un prefisso di codice o le prime due lettere di un nome.',
      'Conta anche spazi e trattini come caratteri. Se il testo è "IT-2024-001", i primi due caratteri sono "IT" e il terzo è il trattino.',
    ],
    argomenti: [
      { nome: 'testo', obbligatorio: true, descrizione: 'La cella o il testo da cui leggere.' },
      { nome: 'num_caratteri', obbligatorio: false, descrizione: 'Quanti caratteri prendere. Se lo ometti, Excel ne prende 1.' },
    ],
    esempio: {
      titolo: 'Codice paese da un codice articolo',
      guida: 'I codici hanno la forma IT-2024-001: le prime due lettere indicano il paese.',
      tabella: {
        didascalia: 'Codici articolo, intervallo A2:B4',
        intestazioni: ['Riga', 'Codice', 'Paese'],
        righe: [
          ['2', 'IT-2024-001', 'IT'],
          ['3', 'FR-2023-114', 'FR'],
          ['4', 'DE-2024-008', 'DE'],
        ],
      },
      passi: [
        'Scrivi i codici in A2:A4.',
        'Clicca B2.',
        'Scrivi =SINISTRA(A2;2).',
      ],
      formula: '=SINISTRA(A2;2)',
      risultato: 'IT',
      lettura: 'I primi due caratteri sono I e T. Se scrivi =SINISTRA(A2;5) ottieni "IT-20", perché il trattino conta come carattere.',
    },
    errori: [
      {
        errore: 'Il risultato ha una lettera sola',
        causa: 'Hai omesso num_caratteri: senza secondo argomento SINISTRA restituisce un solo carattere. Scrivi sempre il numero.',
      },
      {
        errore: 'Il risultato è vuoto o sbagliato',
        causa: 'Il testo ha uno o due spazi iniziali. SINISTRA li prende come caratteri. Pulisci prima con ANNULLA.SPAZI o usa la combinazione ANNULLA.SPAZI dentro SINISTRA.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: SINISTRA.',
      inglese: 'In Excel inglese: LEFT.',
      google: 'In Fogli Google: LEFT. Esiste anche LEFT con testo e numero, con lo stesso ordine di argomenti.',
    },
    casiUso: [
      'Estrarre la sigla del paese da un codice.',
      'Prendere l’iniziale del nome per comporre un codice.',
      'Tagliare un prefisso prima di una ricerca.',
    ],
    collegate: ['destra', 'stringa.estrai'],
    title: 'SINISTRA (LEFT): primi caratteri di un testo',
    description:
      'SINISTRA in Excel e Fogli Google: sintassi, esempio con codice paese, caratteri che contano, quando manca il secondo argomento e spazi iniziali.',
  },
  {
    slug: 'destra',
    nome: 'DESTRA',
    nomeInglese: 'RIGHT',
    categoria: 'testi',
    sintassi: '=DESTRA(testo; [num_caratteri])',
    sintassiInglese: '=RIGHT(text; [num_chars])',
    inBreve: 'Prende gli ultimi caratteri di un testo, partendo da destra.',
    aCosaServe: [
      'DESTRA restituisce gli ultimi caratteri di una cella. Serve per leggere la parte finale di un codice, un progressivo o un anno.',
      'Come SINISTRA conta tutti i caratteri, compresi spazi e trattini. Il conteggio parte dalla fine del testo.',
    ],
    argomenti: [
      { nome: 'testo', obbligatorio: true, descrizione: 'La cella o il testo da leggere.' },
      { nome: 'num_caratteri', obbligatorio: false, descrizione: 'Quanti caratteri prendere dalla fine. Se lo ometti, Excel ne prende 1.' },
    ],
    esempio: {
      titolo: 'Progressivo dalla fine del codice',
      guida: 'Il progressivo è sempre di tre cifre, in fondo al codice.',
      tabella: {
        didascalia: 'Codici articolo, intervallo A2:B4',
        intestazioni: ['Riga', 'Codice', 'Progressivo'],
        righe: [
          ['2', 'IT-2024-001', '001'],
          ['3', 'FR-2023-114', '114'],
          ['4', 'DE-2024-008', '008'],
        ],
      },
      passi: [
        'Scrivi i codici in A2:A4.',
        'Clicca B2.',
        'Scrivi =DESTRA(A2;3).',
      ],
      formula: '=DESTRA(A2;3)',
      risultato: '001',
      lettura: 'Gli ultimi tre caratteri sono 001. Il risultato è testo: se ti serve un numero, usa =DESTRA(A2;3)*1 oppure VALORE().',
    },
    errori: [
      {
        errore: 'Il risultato non si somma',
        causa: 'DESTRA restituisce sempre testo, anche se contiene solo cifre: per Excel il risultato è a sinistra e SOMMA lo ignora. Moltiplica per 1 o usa VALORE.',
      },
      {
        errore: 'Il numero di caratteri non basta più',
        causa: 'Hai contato i caratteri a mano. Quando un codice diventa più lungo di una cifra la formula si rompe. Usa una posizione calcolata: =DESTRA(A2;LUNGHEZZA(A2)-TROVA("-";A2;4)).',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: DESTRA.',
      inglese: 'In Excel inglese: RIGHT.',
      google: 'In Fogli Google: RIGHT, con gli stessi argomenti. Se il testo è numero, Fogli Google può restituire un numero: controlla il formato.',
    },
    casiUso: [
      'Leggere il progressivo di un codice.',
      'Prendere gli ultimi due caratteri di una targa o di un anno.',
      'Estrarre il numero da un riferimento come FATT-2024-88.',
    ],
    collegate: ['sinistra', 'stringa.estrai'],
    title: 'DESTRA (RIGHT): ultimi caratteri di un testo',
    description:
      'DESTRA in Excel e Fogli Google: sintassi, esempio con progressivo, testo che non si somma, calcolo dei caratteri e differenza con SINISTRA.',
  },
  {
    slug: 'stringa.estrai',
    nome: 'STRINGA.ESTRAI',
    nomeInglese: 'MID',
    categoria: 'testi',
    sintassi: '=STRINGA.ESTRAI(testo; inizio; num_caratteri)',
    sintassiInglese: '=MID(text; start_num; num_chars)',
    inBreve: 'Prende una parte di testo da una posizione scelta.',
    aCosaServe: [
      'STRINGA.ESTRAI legge un pezzo di testo partendo da una posizione che decidi tu. È la funzione giusta per il centro di un codice, dove SINISTRA e DESTRA non arrivano.',
      'La posizione del primo carattere è 1. Il terzo argomento dice quanti caratteri prendere da lì in avanti.',
    ],
    argomenti: [
      { nome: 'testo', obbligatorio: true, descrizione: 'La cella o il testo da leggere.' },
      { nome: 'inizio', obbligatorio: true, descrizione: 'La posizione del primo carattere da prendere, contando da 1.' },
      { nome: 'num_caratteri', obbligatorio: true, descrizione: 'Quanti caratteri prendere a partire da inizio.' },
    ],
    esempio: {
      titolo: 'Anno dal codice articolo',
      guida: 'Nel codice IT-2024-001 l’anno occupa i caratteri dalla posizione 4 alla 7.',
      tabella: {
        didascalia: 'Codici articolo, intervallo A2:B4',
        intestazioni: ['Riga', 'Codice', 'Anno'],
        righe: [
          ['2', 'IT-2024-001', '2024'],
          ['3', 'FR-2023-114', '2023'],
          ['4', 'DE-2024-008', '2024'],
        ],
      },
      passi: [
        'Scrivi i codici in A2:A4.',
        'Clicca B2.',
        'Scrivi =STRINGA.ESTRAI(A2;4;4).',
      ],
      formula: '=STRINGA.ESTRAI(A2;4;4)',
      risultato: '2024',
      lettura: 'Partendo dal quarto carattere (il primo 2) e prendendone quattro, si ottiene 2024. Il trattino in posizione 3 resta fuori.',
    },
    errori: [
      {
        errore: 'Il risultato è vuoto',
        causa: 'La posizione di inizio è più grande della lunghezza del testo. Controlla con LUNGHEZZA o calcola la posizione con TROVA invece di scriverla a mano.',
      },
      {
        errore: 'Il risultato è più corto del previsto, senza errori',
        causa: 'Hai chiesto più caratteri di quelli che restano: STRINGA.ESTRAI si ferma alla fine del testo e non segnala nulla. Verifica num_caratteri con LUNGHEZZA.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: STRINGA.ESTRAI, con il punto tra le due parole.',
      inglese: 'In Excel inglese: MID. MID sta per middle, il centro del testo.',
      google: 'In Fogli Google: MID. Funziona allo stesso modo, con gli stessi tre argomenti.',
    },
    casiUso: [
      'Prendere l’anno da un codice.',
      'Estrarre il nome utente da un indirizzo email.',
      'Leggere un numero di protocollo nel mezzo di un riferimento.',
    ],
    collegate: ['sinistra', 'destra'],
    title: 'STRINGA.ESTRAI (MID): estrarre una parte di testo',
    description:
      'STRINGA.ESTRAI in Excel e Fogli Google: sintassi con inizio e numero di caratteri, esempio con anno, risultati vuoti e differenza con MID.',
  },
  {
    slug: 'oggi',
    nome: 'OGGI',
    nomeInglese: 'TODAY',
    categoria: 'date-e-ore',
    sintassi: '=OGGI()',
    sintassiInglese: '=TODAY()',
    inBreve: 'Restituisce la data di oggi, aggiornata a ogni apertura del file.',
    aCosaServe: [
      'OGGI restituisce la data corrente, senza argomenti. Il valore si aggiorna quando riapri il file o quando Excel ricalcola.',
      'La cella va formattata come data, altrimenti vedi un numero come 45666: è il modo in cui Excel conta i giorni dal 1° gennaio 1900.',
    ],
    argomenti: [
      { nome: 'nessuno', obbligatorio: true, descrizione: 'OGGI non ha argomenti, ma servono le due parentesi: =OGGI().' },
    ],
    esempio: {
      titolo: 'Giorni alla scadenza di una fattura',
      guida: 'Confronti la scadenza con la data di oggi. Le date di esempio valgono per il 10 dicembre 2026.',
      tabella: {
        didascalia: 'Scadenze, intervallo A2:B3',
        intestazioni: ['Riga', 'Fattura', 'Scadenza'],
        righe: [
          ['2', 'Fattura 88', '05/12/2026'],
          ['3', 'Fattura 89', '20/12/2026'],
        ],
      },
      passi: [
        'Scrivi le scadenze in B2:B3 come date vere, non come testo.',
        'Clicca C2.',
        'Scrivi =B2-OGGI() per i giorni che mancano.',
      ],
      formula: '=B2-OGGI()',
      risultato: '-5',
      lettura: 'La scadenza del 5 dicembre è passata da 5 giorni rispetto al 10 dicembre 2026: il risultato è negativo. Per la seconda riga il risultato è 10.',
    },
    errori: [
      {
        errore: 'Nella cella compare un numero a cinque cifre',
        causa: 'Manca il formato data. Seleziona la cella e scegli Formato celle, Data. Il numero non è un errore: è il conteggio dei giorni.',
      },
      {
        errore: 'Excel mostra #####',
        causa: 'La colonna è troppo stretta per il formato data. Allarga la colonna o riduci il formato.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: OGGI, con le parentesi vuote.',
      inglese: 'In Excel inglese: TODAY.',
      google: 'In Fogli Google: TODAY. In Fogli Google il valore si aggiorna anche al ricaricamento della pagina, non solo alla riapertura del file.',
    },
    casiUso: [
      'Giorni mancanti a una scadenza.',
      'Data di stampa di un report.',
      'Calcolo dell’età o dell’anzianità.',
    ],
    collegate: ['fine.mese', 'se'],
    title: 'OGGI (TODAY): la data corrente in una cella',
    description:
      'OGGI in Excel e Fogli Google: sintassi, esempio con giorni alla scadenza, formato data, ##### e differenza tra valore e testo.',
  },
  {
    slug: 'fine.mese',
    nome: 'FINE.MESE',
    nomeInglese: 'EOMONTH',
    categoria: 'date-e-ore',
    sintassi: '=FINE.MESE(data_iniziale; mesi)',
    sintassiInglese: '=EOMONTH(start_date; months)',
    inBreve: 'Restituisce l’ultimo giorno del mese, spostato di N mesi.',
    aCosaServe: [
      'FINE.MESE trova l’ultimo giorno del mese di una data, oppure di un mese successivo o precedente. Con 0 resta nel mese della data.',
      'Serve per le scadenze di fine mese, per i totali mensili e per sapere quanti giorni ha un mese, compreso febbraio negli anni bisestili.',
    ],
    argomenti: [
      { nome: 'data_iniziale', obbligatorio: true, descrizione: 'Una data vera, per esempio DATA(2024;2;10) o un riferimento a una cella con data.' },
      { nome: 'mesi', obbligatorio: true, descrizione: 'Quanti mesi spostarsi. 0 = stesso mese, 1 = mese successivo, -1 = mese precedente.' },
    ],
    esempio: {
      titolo: 'Ultimo giorno del mese di fatturazione',
      guida: 'La fattura è del 10 febbraio 2024 e la scadenza è l’ultimo giorno del mese.',
      tabella: {
        didascalia: 'Fatture, intervallo A2:B3',
        intestazioni: ['Riga', 'Fattura', 'Data'],
        righe: [
          ['2', 'Fattura 88', '10/02/2024'],
          ['3', 'Fattura 89', '15/02/2024'],
        ],
      },
      passi: [
        'Scrivi le date in B2:B3 come date vere.',
        'Clicca C2.',
        'Scrivi =FINE.MESE(B2;0).',
      ],
      formula: '=FINE.MESE(B2;0)',
      risultato: '29/02/2024',
      lettura: 'Il 2024 è bisestile, quindi febbraio ha 29 giorni: l’ultimo giorno è il 29. Con =FINE.MESE(B2;1) ottieni il 31/03/2024.',
    },
    errori: [
      {
        errore: 'Excel restituisce #VALORE!',
        causa: 'La data è testo e non una data vera, per esempio "10.02.2024" incollata da un altro programma. Verifica con =VAL.DATA o =VAL.NUMERO(B2).',
      },
      {
        errore: 'Viene fuori un numero invece della data',
        causa: 'Manca il formato data sulla cella del risultato. FINE.MESE restituisce un numero di serie, come tutte le date in Excel.',
      },
    ],
    differenze: {
      italiano: 'In Excel italiano: FINE.MESE. In Excel 2003 e precedenti serviva l’Analisi ToolPak.',
      inglese: 'In Excel inglese: EOMONTH, abbreviazione di End Of Month.',
      google: 'In Fogli Google: EOMONTH. Con 0 restituisce l’ultimo giorno del mese della data indicata.',
    },
    casiUso: [
      'Scadenza a fine mese.',
      'Raggruppare i dati per mese.',
      'Sapere se un anno è bisestile: febbraio ha 29 giorni.',
    ],
    collegate: ['oggi', 'se'],
    title: 'FINE.MESE (EOMONTH): ultimo giorno del mese',
    description:
      'FINE.MESE in Excel e Fogli Google: sintassi, esempio con febbraio bisestile, mesi positivi e negativi, errore #VALORE! e formato data.',
  },
];
