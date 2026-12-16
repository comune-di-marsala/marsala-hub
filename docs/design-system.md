# Il design system «Città di Marsala»

Il design system è l'insieme di regole, colori, caratteri e componenti con cui il Comune di Marsala prepara i suoi materiali: le pagine di servizio su Municipium, i documenti, le slide e le grafiche. Serve a far sì che una pagina degli autobus, una delibera presentata in slide e il logo per un evento patrocinato sembrino fatti dalla stessa amministrazione, e che siano tutti leggibili e accessibili.

Segue le [Linee guida di design per i siti internet e i servizi digitali della PA](https://docs.italia.it/italia/design/lg-design-servizi-web/) di AgID e il [design system .italia](https://designers.italia.it/design-system/) del Dipartimento per la trasformazione digitale.

## Dove si trova

| Parte | Dove | Che cosa contiene |
|---|---|---|
| Valori (token) | [`sistema/sistema.py`](../sistema/sistema.py) | Unica fonte di colori, spazi, misure, caratteri e stili di testo. La tabella completa è in [token.md](token.md), generata da questo file. |
| Kit MRS (web) | [`kit/`](../kit) | Lo stile (`mrs.src.css`) e le funzioni (`mrs.src.js`) delle pagine su Municipium. Vedi [kit-mrs.md](kit-mrs.md). |
| Guida del kit | [`pagine/kit-guida-di-stile.html`](../pagine/kit-guida-di-stile.html) | Pagina con tutti i componenti dal vivo, da usare come catalogo. |
| Template PowerPoint | fuori da questo repository | Template istituzionale 1.2 per slide e presentazioni. Non è qui perché contiene lo stemma; i suoi colori sono quelli di `sistema/sistema.py`. |

Se due di queste parti dicono cose diverse, vale `sistema/sistema.py` e va corretta l'altra.

## I principi

1. **Le pagine sembrano parte del sito.** Stanno dentro comune.marsala.tp.it, accanto al titolo e alla descrizione di Municipium: usano i blu, i caratteri e la larghezza della colonna del sito.
2. **Ogni colore ha un compito.** Un colore dice sempre la stessa cosa in tutte le pagine (verde = va bene o scelto, ambra = attenzione, rosso = errore o divieto) e non dice mai qualcosa da solo: accanto c'è sempre una parola o un segno.
3. **Si legge da tutti.** Contrasto almeno 4,5:1 per il testo, niente sotto i 14 px, tutto ciò che si tocca alto almeno 44 px, tutto raggiungibile da tastiera (WCAG 2.1 livello AA).
4. **La prima frase dice che cosa si può fare.** Si scrive semplice, con il tu e la forma attiva.
5. **Ogni dato ha la sua fonte**, scritta e collegata in fondo alla pagina o accanto al dato.

## Colori

I colori sono di due famiglie di blu, che non si mescolano, più un gruppo di colori comuni e di stato.

**Sul web: i blu del sito.** Sono quelli del tema di comune.marsala.tp.it, così le pagine non stonano con la testata e i menu.

| Token | Valore | Compito |
|---|---|---|
| `blu` | `#00529E` | Ciò che si tocca o guida l'occhio: link, pulsanti pieni, chip attive, icone, il filetto sotto i titoli, i segnaposti delle mappe |
| `blu-scuro` | `#00396E` | Ciò che sta fermo: titoli, numeri chiave, intestazioni di tabella; lo stato «sopra» e «premuto» di link e pulsanti |
| `blu-velatura` | `#EEF4FB` | Fondo di box, indici e dettagli |

**Nei documenti, nelle slide e nelle grafiche: i blu dello stemma.** Sul web compaiono solo come campioni nella guida del kit.

| Token | Valore | Compito |
|---|---|---|
| `blu-istituzionale` | `#1E2A5E` | Titoli, numeri chiave, intestazioni, riquadri messaggio |
| `blu-stemma` | `#3F4FA0` | Occhielli, icone, barre dei grafici, link nei documenti |
| `azzurro-scudo` | `#949DCB` | Solo filetti e bordi decorativi: mai testo su fondo chiaro |
| `velatura` | `#EEF0F8` | Fondo di riquadri e righe alterne |

**Dappertutto.**

| Token | Valore | Compito |
|---|---|---|
| `testo` | `#23262F` | Testo corrente |
| `grigio` | `#5E6472` | Note, fonti, didascalie; bordo di campi e chip |
| `linee` | `#D6D9E3` | Divisori e bordi di schede: solo decorativo, mai bordo di un controllo |
| `bianco` | `#FFFFFF` | Fondo della pagina e delle schede |
| `verde` · `verde-velatura` | `#1F6F6A` · `#E6F1F0` | Va bene, scelto, «cosa fare»; fondo degli avvisi con la risposta |
| `ambra` · `ambra-velatura` | `#995C00` · `#FBF3E2` | Attenzione, regole da rispettare; fondo degli avvisi di attenzione |
| `rosso-lilibeo` · `rosso-velatura` | `#B23A26` · `#FBECE9` | Errori, divieti, dati critici; fondo dei messaggi di errore |

Regole:

- Sul web i colori si scrivono solo con le variabili del kit (`var(--mrs-blu)`), mai a mano. L'unica eccezione è il colore proprio di un dato (una linea di autobus, un tipo di rifiuto), che si passa con `--c`; se sopra c'è testo bianco, il contrasto deve essere almeno 4,5:1.
- Nelle slide il rosso Lilibeo si usa al massimo per due dati per slide.
- Il tricolore (`#008C45`, `#F4F5F0`, `#CD212A`) serve solo per il filetto in copertina e in chiusura delle slide.
- I valori di contrasto di ogni colore sono nella colonna «Uso» di [token.md](token.md).

## Caratteri

| Dove | Carattere | Misure |
|---|---|---|
| Web | Titillium Web (il sito lo carica già: nessun servizio esterno) | Testo 18/28 px, 16/24 sul telefono; titolo di sezione 24/32; note 14/20. Mai sotto i 14 px. Pesi: 400 testo, 600 ciò che si tocca, 700 titoli e numeri. |
| Web, codici | Roboto Mono | Solo per codici da copiare: colori, codice fiscale, codice catastale |
| Slide e documenti, titoli e numeri | Georgia (mai in grassetto) | Titolo di slide 28 pt, copertina 40 pt |
| Slide e documenti, testi | Arial | Testo delle slide 15–18 pt, mai sotto i 12; fonti 10 pt, il minimo |

Nelle slide si usano caratteri che ogni PC ha già, così il file si apre uguale dappertutto.

## Spazi e misure

- Spazi in multipli di 4 px (4, 8, 12, 16, 24, 32, 40, 48), la scala di .italia.
- Angoli: 4 px su pulsanti, campi, schede e avvisi; 22 px (pillola) su chip e tag; angoli vivi nelle slide.
- Altezza minima di ciò che si tocca: 44 px.
- Larghezza: le pagine usano tutta la colonna del sito, compresi paragrafi, elenchi e fonti, allineati al titolo e alla descrizione di Municipium.
- Un'ombra sola, e solo sulla mappa (segnaposti, «sei qui», pulsanti sopra la mappa).

## Componenti

I componenti del kit sono descritti in [kit-mrs.md](kit-mrs.md) e si vedono dal vivo nella guida del kit. I più usati:

- **Indice** «In questa pagina» in cima alle pagine lunghe.
- **Box** azzurro chiaro che ospita lo strumento principale di una sezione (ricerca, filtri).
- **Ricerca** con elenco di risultati: compare mentre si scrive, Invio sceglie il primo, Esc chiude. È uguale in tutte le pagine.
- **Chip** per i filtri a scelta singola, **schede** e **riquadri con un numero chiave**, **tabelle ordinabili**.
- **Avvisi** blu, verdi, ambra e rossi, con un titolo breve.
- **Mappa** OpenStreetMap con «La mia posizione» e lo stesso avviso sotto ogni mappa.
- **Fonti** in fondo alla pagina, con i nomi collegati.

## Mappe e posizione

- Le mappe usano OpenStreetMap con Leaflet 1.9.4, caricati dalla pagina solo quando la mappa serve.
- Ogni mappa ha **«La mia posizione»** in alto a destra: è spenta finché non la si tocca, si accende e si spegne con lo stesso pulsante e, da accesa, dice che cosa c'è vicino (la fermata, il parcometro, il centro di raccolta, lo sportello…).
- Sotto ogni mappa c'è lo stesso avviso, scritto dal kit: *«La mappa è di OpenStreetMap: quando si apre, il browser si collega ai suoi server. «La mia posizione» si accende solo se la tocchi: la posizione resta sul tuo dispositivo, il Comune non la riceve e non la conserva.»*
- Fuori dalla mappa (per esempio sotto la ricerca della via nella pagina dei rifiuti) si usa **«Usa la mia posizione»**, con la stessa icona, gli stessi messaggi e lo stesso avviso.
- La posizione non esce mai dal dispositivo: le pagine non la mandano a nessun server. OpenStreetMap vede solo quale zona della mappa viene mostrata, come quando si sposta la mappa a mano.

## Come si scrive

- Si dà del tu, con la forma attiva: «Scarica», «Chiedi online», «Scrivi la tua via».
- La descrizione della pagina non sta nell'HTML: va nel campo «Descrizione» di Municipium (vedi [pubblicare-su-municipium.md](pubblicare-su-municipium.md)).
- «Città di Marsala» nei materiali istituzionali, «il Comune» nel testo corrente. L'aeroporto è sempre «Aeroporto Vincenzo Florio».
- Date: «23 novembre 2026». Orari: «8:30–13:00», senza zeri davanti. Numeri: punto delle migliaia da 10.000 in su («80.065», ma «7088»), virgola per i decimali. Importi: «€ 1,20», «€ 16,75 milioni». Telefoni: «+39 0923 993111», cliccabili.
- Le sigle si sciolgono la prima volta.
- In fondo alla pagina ci sono le fonti, senza «Aggiornato il». Una data resta solo dove serve a leggere i dati («Dati letti il…», «in vigore dal…»).
- Niente emoji, punti esclamativi o testo giustificato.
- Le pagine del Comune restano neutrali: niente riferimenti al mandato o alla giunta in carica, perché la pagina deve valere anche dopo.

## Accessibilità

- Contrasto del testo almeno 4,5:1; bordi dei controlli almeno 3:1 (per questo i bordi di campi e chip sono grigi e non color linee).
- Tutto ciò che si tocca è un `<button>` o un `<a>` alto almeno 44 px.
- `aria-pressed` per chip e interruttori, `aria-expanded` per mostra/nascondi, `aria-live="polite"` per i messaggi che cambiano, `aria-sort` nelle tabelle ordinabili.
- Il fuoco da tastiera è lo stesso anello del sito: 3 px neri con un contorno bianco, visibile su ogni fondo.
- Le pagine si provano a 390 px (telefono) e a 1280 px (computer): niente scorrimento orizzontale e nessun testo che esce dal suo riquadro. Le prove automatiche sono descritte in [sviluppo.md](sviluppo.md).

## Web e slide: le corrispondenze

| Sul web (kit MRS) | Nelle slide e nei documenti |
|---|---|
| Blu del sito: `blu`, `blu-scuro`, `blu-velatura` | Blu dello stemma: `blu-stemma`, `blu-istituzionale`, `velatura` |
| Titillium Web | Georgia per titoli e numeri, Arial per i testi |
| `mrs-h2` con il filetto blu | Titolo della slide in blu istituzionale |
| `mrs-cifra` nei riquadri con un numero chiave | Numero chiave in Georgia 40 pt |
| `mrs-avviso` | Riquadro messaggio, bianco su blu istituzionale |
| `mrs-fonti` in fondo alla pagina | Campo «Fonte» su ogni slide con dati |
| Angoli da 4 px | Angoli vivi |

## Quando cambia qualcosa

1. Un colore, una misura o uno stile di testo si cambia **prima** in `sistema/sistema.py`.
2. Si rigenerano le pagine con `python3 strumenti/costruisci.py` e si fanno le prove con `npm test`.
3. Se il cambio riguarda le slide, si aggiorna anche il tema del template PowerPoint.
4. Si aumenta `VERSIONE_KIT` (o `VERSIONE_TEMPLATE`) in `sistema/sistema.py`, si scrive la modifica in testa a `kit/mrs.src.css` e in [CHANGELOG.md](../CHANGELOG.md).
5. Si reincollano su Municipium le pagine cambiate.
