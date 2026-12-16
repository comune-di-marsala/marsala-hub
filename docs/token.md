# Token del design system

<!-- File generato da strumenti/costruisci.py a partire da sistema/sistema.py: non modificarlo a mano. -->

Kit MRS 2.3 · template istituzionale 1.2 · 23 novembre 2026. Sul web ogni token si usa come variabile `--mrs-<nome>` (per esempio `var(--mrs-blu)`); nel template PowerPoint i colori con uno slot stanno nel tema del file.

## Colori

| Token | Valore | Nome | Dove | Slot PowerPoint | Uso |
|---|---|---|---|---|---|
| `blu` | `#00529E` | Blu del sito | web | — | Solo sul web. È il blu della testata di comune.marsala.tp.it: link, pulsanti pieni, chip attive, icone, filetto sotto i titoli di sezione, segnaposti delle mappe. Su bianco 7,8:1, su blu-velatura 7,0:1; testo bianco sopra 7,8:1. |
| `blu-scuro` | `#00396E` | Blu del sito, scuro | web | — | Solo sul web. È il blu della barra alta, dei pulsanti e delle chip del sito: titoli, numeri chiave, intestazioni di tabella, stato «sopra» e «premuto» di link e pulsanti. Su bianco 11,6:1, su blu-velatura 10,5:1; testo bianco sopra 11,6:1. |
| `blu-velatura` | `#EEF4FB` | Blu del sito, velatura | web | — | Solo sul web: fondo di box, indici, dettagli, codici e righe su cui si passa. Ci si scrive con testo, grigio, blu, blu-scuro, verde e rosso-lilibeo (tutti sopra 5:1). |
| `blu-istituzionale` | `#1E2A5E` | Blu istituzionale | documenti, slide, grafiche | `dk2` | Documenti, slide e grafiche: titoli, numeri chiave, intestazioni di tabella, riquadri messaggio. Sul web non si usa per l'interfaccia: lì vale blu-scuro. Testo bianco sopra: 13,6:1. Su bianco 13,6:1, su velatura 11,9:1. |
| `blu-stemma` | `#3F4FA0` | Blu stemma | documenti, slide, grafiche | `accent1` | Documenti, slide e grafiche: occhielli, icone, barre dei grafici, link nei documenti. Sul web non si usa per l'interfaccia: lì vale blu. Su bianco 7,4:1, su velatura 6,5:1; testo bianco sopra 7,4:1. |
| `azzurro-scudo` | `#949DCB` | Azzurro scudo | documenti, slide, grafiche | `accent3` | Documenti, slide e grafiche: solo filetti e bordi decorativi, e seconda serie nei grafici con l'etichetta scritta accanto. Mai per testo su fondo chiaro (2,6:1); come testo va solo su blu-istituzionale (5,1:1). |
| `velatura` | `#EEF0F8` | Velatura | documenti, slide, grafiche | `lt2` | Documenti, slide e grafiche: fondo di riquadri e righe alterne delle tabelle. Sul web il fondo è blu-velatura. Ci si scrive sopra con testo, grigio, blu-stemma, blu-istituzionale, verde e rosso-lilibeo (tutti sopra 4,5:1). |
| `rosso-lilibeo` | `#B23A26` | Rosso Lilibeo | dappertutto | `accent6` | Dati critici (al massimo due per slide), errori, «cosa non fare». Sempre insieme a una parola o a un segno, mai da solo. Su bianco 6,0:1, su velatura 5,2:1, su rosso-velatura 5,2:1. |
| `testo` | `#23262F` | Testo | dappertutto | `dk1` | Testo corrente su bianco (15,1:1), velatura, verde-velatura, ambra-velatura e rosso-velatura (tutti sopra 13:1). |
| `grigio` | `#5E6472` | Grigio | dappertutto | `accent2` | Didascalie, fonti, note, piè di pagina, etichette; bordo dei campi e delle chip (i controlli vogliono 3:1). Su bianco 5,9:1, su velatura 5,2:1. |
| `linee` | `#D6D9E3` | Linee | dappertutto | — | Divisori, griglie e bordi di schede e riquadri: solo decorativi (1,4:1 su bianco). Il bordo di un controllo è grigio. |
| `bianco` | `#FFFFFF` | Bianco | dappertutto | `lt1` | Fondo della pagina e delle schede; testo sui blu pieni, su verde, ambra e rosso-lilibeo. |
| `verde` | `#1F6F6A` | Verde | dappertutto | `accent4` | Esito positivo: «va bene», «scelto», «stanotte», «cosa fare». Sempre con una parola o un segno. Su bianco 5,9:1, su verde-velatura 5,1:1; testo bianco sopra 5,9:1. |
| `verde-scuro` | `#17575C` | Verde scuro | web | — | Solo lo stato «sopra» dei pulsanti verdi sul web. Testo bianco sopra: 8,2:1. |
| `verde-velatura` | `#E6F1F0` | Verde, velatura | dappertutto | — | Fondo degli avvisi con la risposta («Cosa esporre», «la sede più vicina») e della riga di oggi. |
| `ambra` | `#995C00` | Ambra | dappertutto | `accent5` | Attenzione, regole da rispettare, corse scolastiche. È l'arancio 8 del design system .italia. Su bianco 5,4:1, su ambra-velatura 4,9:1; testo bianco sopra 5,4:1. |
| `ambra-velatura` | `#FBF3E2` | Ambra, velatura | dappertutto | — | Fondo degli avvisi di attenzione. |
| `rosso-velatura` | `#FBECE9` | Rosso, velatura | dappertutto | — | Fondo dei messaggi di errore e delle schede «cosa non fare». |
| `fuoco` | `#000000` | Fuoco | web | — | Anello del fuoco da tastiera sul web: 3 px neri più 3 px bianchi all'esterno, come nel sito (Bootstrap Italia). Si vede su ogni fondo. |
| `tricolore-verde` | `#008C45` | Tricolore, verde | slide (solo il filetto) | — | Solo il filetto tricolore in copertina e in chiusura. Mai per testo o stati. |
| `tricolore-bianco` | `#F4F5F0` | Tricolore, bianco | slide (solo il filetto) | — | Solo il filetto tricolore, con un bordo sottile in linee. |
| `tricolore-rosso` | `#CD212A` | Tricolore, rosso | slide (solo il filetto) | — | Solo il filetto tricolore. Il rosso dei dati critici è rosso-lilibeo. |

### Nomi della versione 1 (restano validi nel kit)

| Nome v1 | Punta a |
|---|---|
| `--mrs-blu-bg` | `--mrs-blu-velatura` |
| `--mrs-info` | `--mrs-blu` |
| `--mrs-info-bg` | `--mrs-blu-velatura` |
| `--mrs-inchiostro` | `--mrs-testo` |
| `--mrs-ardesia` | `--mrs-grigio` |
| `--mrs-bordo` | `--mrs-linee` |
| `--mrs-riga` | `--mrs-linee` |
| `--mrs-fondo` | `--mrs-blu-velatura` |
| `--mrs-rosso` | `--mrs-rosso-lilibeo` |
| `--mrs-verde-bg` | `--mrs-verde-velatura` |
| `--mrs-ambra-bg` | `--mrs-ambra-velatura` |
| `--mrs-rosso-bg` | `--mrs-rosso-velatura` |

## Spazi

| Token | Valore | Uso |
|---|---|---|
| `spazio-4` | `4px` | Tra un'icona o un pallino e il suo testo; passo base del ritmo verticale (.italia spacing.xxs). |
| `spazio-8` | `8px` | Tra chip, pulsanti e tag vicini; tra un titolo e il suo testo (.italia spacing.xs). |
| `spazio-12` | `12px` | Interno di righe e celle; è il mezzo passo che serve ai componenti compatti del kit. |
| `spazio-16` | `16px` | Interno di box, schede e avvisi; distanza tra blocchi dello stesso gruppo (.italia spacing.s). |
| `spazio-24` | `24px` | Sopra un sottotitolo; tra gruppi di contenuto (.italia spacing.m). |
| `spazio-32` | `32px` | .italia spacing.l: tra parti diverse di una sezione. |
| `spazio-40` | `40px` | Sopra un titolo di sezione; in fondo alla pagina (.italia spacing.xl). |
| `spazio-48` | `48px` | Altezza dei campi di testo e delle tendine (.italia spacing.xxl). |
| `slide-spazio` | `28.8px` | 0,30 pollici: distanza tra riquadri e colonne nelle slide 16:9 (13,33 × 7,5 pollici). |
| `slide-margine` | `57.6px` | 0,60 pollici: margine delle slide su tutti i lati. |

## Raggi

| Token | Valore | Uso |
|---|---|---|
| `raggio-0` | `0px` | Documenti e slide: angoli vivi, sempre. |
| `raggio` | `4px` | Web: pulsanti, campi, schede, box, avvisi, tabelle (come Bootstrap Italia). |
| `pillola` | `22px` | Web: chip, tag e pulsanti telefono. È la metà di tocco (44 px). |

## Dimensioni

| Token | Valore | Uso |
|---|---|---|
| `tocco` | `44px` | Altezza minima di tutto ciò che si tocca sul web. |
| `prosa` | `100%` | Larghezza massima dei paragrafi: tutta la colonna, come la descrizione di Municipium sopra la pagina. |
| `pagina` | `100%` | Larghezza del contenuto di una pagina di servizio: tutta la colonna del sito, come il titolo e la descrizione di Municipium sopra. |
| `ancora` | `120px` | Spazio lasciato alla barra fissa del sito quando si salta a un #id. |

## Ombre

| Token | Valore | Uso |
|---|---|---|
| `anello-fuoco` | `0 0 0 3px #000000` | Fuoco da tastiera sul web, con un contorno bianco di 3 px all'esterno. |
| `ombra-segnaposto` | `0 3px 8px rgba(0,0,0,0.3)` | Solo sulla mappa: segnaposti, punto «sei qui» e pulsanti sopra la mappa. Nessun'altra ombra, né sul web né nelle slide. |

## Caratteri

| Famiglia | Valore |
|---|---|
| `web` | `"Titillium Web", Geneva, Tahoma, sans-serif` |
| `codice` | `"Roboto Mono", ui-monospace, Menlo, Consolas, monospace` |
| `titoli` | `Georgia, "Times New Roman", serif` |
| `testi` | `Arial, Helvetica, sans-serif` |

### Web · Titillium Web

| Stile | Misura | Interlinea | Peso | Uso |
|---|---|---|---|---|
| `web-lead` | 20px | 32px | 400 | Il lead: una frase che dice cosa si può fare nella pagina. Sul telefono 18/28 px. |
| `web-titolo-sezione` | 24px | 32px | 700 | h2 delle pagine di servizio, in blu-scuro con il filetto blu. Sul telefono 22/28 px. |
| `web-sottotitolo` | 20px | 28px | 700 | h3. |
| `web-titoletto` | 18px | 24px | 700 | h4, con la barra blu a sinistra. |
| `web-testo` | 18px | 28px | 400 | Testo corrente; sul telefono 16/24 px. Sul web largo quanto la colonna del sito. |
| `web-azione` | 16px | 24px | 600 | Pulsanti, chip, link, etichette dei campi: sempre semigrassetto. |
| `web-numero` | 28px | 32px | 700 | Numeri chiave nelle tessere, in blu-scuro, cifre tabellari. |
| `web-nota` | 14px | 20px | 400 | Note, fonti, didascalie, in grigio. Sul web niente testo sotto i 14 px. |
| `web-etichetta` | 14px | 16px | 600 | Occhiello maiuscolo: al massimo tre parole, mai una frase. |

### Web · Roboto Mono

| Stile | Misura | Interlinea | Peso | Uso |
|---|---|---|---|---|
| `web-codice` | 14px | 20px | 400 | Codici da copiare: colori, codice fiscale, codice catastale. |

### Documenti e slide · Georgia

| Stile | Misura | Interlinea | Peso | Uso |
|---|---|---|---|---|
| `doc-numero-sezione` | 88px | 1.0 | 400 | 66 pt. Numero del capitolo nel divisore di sezione, in blu-stemma. |
| `doc-copertina` | 53.33px | 1.1 | 400 | 40 pt. Titolo di copertina, al massimo due righe, in blu-istituzionale. |
| `doc-numero` | 53.33px | 1.1 | 400 | 40 pt. Numeri chiave; l'unità di misura accanto in 18 pt. |
| `doc-titolo-sezione` | 48px | 1.15 | 400 | 36 pt. Titolo nel divisore di sezione. |
| `doc-titolo` | 37.33px | 1.15 | 400 | 28 pt. Titolo di ogni slide, in blu-istituzionale, una riga. |

### Documenti e slide · Arial

| Stile | Misura | Interlinea | Peso | Uso |
|---|---|---|---|---|
| `doc-testo` | 21.33px | 1.35 | 400 | 16 pt (da 15 a 18). Testo delle slide; nei documenti a stampa 11 pt. Mai sotto i 12 pt in una slide. |
| `doc-messaggio` | 21.33px | 1.3 | 700 | 16 pt grassetto, bianco su blu-istituzionale. |
| `doc-etichetta` | 17.33px | 1.3 | 400 | 13 pt. Etichetta sotto un numero chiave; date della cronologia in grassetto. |
| `doc-occhiello` | 14.67px | 1.2 | 700 | 11 pt grassetto, maiuscolo, spaziato 1 pt, in blu-stemma. Al massimo tre parole. |
| `doc-didascalia` | 14.67px | 1.3 | 400 | 11 pt, in grigio. Ogni foto ha didascalia e credito. |
| `doc-fonte` | 13.33px | 1.3 | 400 | 10 pt, in grigio: è la misura più piccola ammessa. |
