# Come funziona il progetto

## La costruzione

`python3 strumenti/costruisci.py` legge i sorgenti e scrive:

| Esce | Da dove |
|---|---|
| `dist/<nome>.html` | `pagine/<nome>.html` con i segnaposti sostituiti |
| `dist/kit/mrs.css`, `dist/kit/mrs.js` | `kit/mrs.src.css` e `kit/mrs.src.js`, con le variabili da `sistema/sistema.py` |
| `dist/MUNICIPIUM.md` | `pagine/municipium.json` (titolo, descrizione, argomento, indirizzo) |
| `dist/esterne/<nome>.html` | le pagine appena costruite, con gli adattamenti di `esterne/` ([`strumenti/esterne.py`](../strumenti/esterne.py)) |
| `docs/token.md` | `sistema/sistema.py` |

Con un argomento costruisce solo le pagine che lo contengono nel nome: `python3 strumenti/costruisci.py rifiuti`. In quel caso `MUNICIPIUM.md` e `token.md` non si rigenerano.

Serve solo Python 3 con la libreria standard.

### I segnaposti

| Segnaposto | Diventa |
|---|---|
| `@KIT@` | `<style>` e `<script>` del kit, subito dopo l'apertura di `#mrs-pagina` |
| `@LINK:nome@` | l'indirizzo di un'altra pagina, dall'elenco `LINK` di `costruisci.py` |
| `@FONTI_COMUNI@` | il registro delle fonti comuni (`comuni/fonti.js`), per `MRS.fonti()` |
| `@PUNTI_VIE@` | i punti delle vie (`comuni/punti_vie.js`), per «Usa la mia posizione» nei rifiuti |
| `@KIT_CSS_MAPPA@` | le regole del kit per mappe e pulsanti, come stringa JavaScript: servono al widget degli autobus, che si disegna in uno Shadow DOM dove lo stile della pagina non arriva |
| `@VERSIONE@`, `@VERSIONE_TEMPLATE@`, `@DATA_TESTO@`, `@DATA_ISO@` | versione del kit e del template, data della versione |
| `@CAMPIONI@`, `@CAMPIONI_TUTTI@`, `@FILE:nome@`, `@BASE@`, `@FILE_JSON@`, `@SPORTELLO@` | campioni di colore e file del media kit e della guida |

La costruzione si ferma se resta un segnaposto non sostituito, se una pagina contiene un `mrs-lead` (la descrizione va su Municipium) o se una pagina non ha la sua scheda in `municipium.json`.

### I dati comuni

- `comuni/fonti.js`: nomi delle fonti e loro indirizzi, uguali in tutte le pagine.
- `comuni/punti_vie.js`: punti noti di 426 vie e contrade dell'elenco dei rifiuti. Sono ricavati da numeri civici (ANNCSU), fermate degli autobus e zone dell'Anagrafe; lo strumento che li rigenera usa pagine non ancora pubblicate e per questo non è nel repository.

## Le prove

```bash
npm install                    # una volta: Playwright, Leaflet 1.9.4, il carattere Titillium Web
npx playwright install chromium
npm test                       # tutte le pagine a 1280 e 390 px
npm test -- rifiuti 1512 390   # una pagina, alle larghezze scelte
```

[`strumenti/prova.js`](../strumenti/prova.js) apre ogni pagina dentro una finta pagina del sito (testata, titolo, descrizione e le regole del CSS del sito in [`strumenti/sito-municipium.css`](../strumenti/sito-municipium.css)), senza rete: Leaflet e il carattere arrivano da `node_modules`, la mappa usa tasselli finti. Per ogni pagina e larghezza controlla:

- che non ci siano errori JavaScript;
- che niente esca dallo schermo e che la pagina non scorra in orizzontale;
- che nessun testo esca dal suo riquadro;
- che nessun testo sia sotto i 14 px;
- che pulsanti, chip e link dell'indice siano alti almeno 36 px (44 per il design system: il controllo segnala quelli chiaramente troppo bassi);
- che sotto ogni mappa ci sia un solo avviso;
- che «La mia posizione» si accenda (punto sulla mappa, messaggio) e si spenga.

Stampa una riga «OK» o «NO» per pagina e larghezza ed esce con codice 1 se qualcosa non va. Le foto delle pagine e il file `esito.json` vanno nella cartella temporanea indicata alla fine (si cambia con `CARTELLA_FOTO`). Con `--json` stampa l'esito completo.

Il tempo reale degli autobus nella prova non è raggiungibile: quella richiesta fallisce sempre e non conta come errore.

Variabili facoltative: `CHROME` (per usare un Chrome installato invece del Chromium di Playwright), `PLAYWRIGHT`, `FONTS`, `LEAFLET`.

Le pagine esterne hanno una prova a parte, `npm run prova:esterne` ([`strumenti/prova_esterne.js`](../strumenti/prova_esterne.js)): le apre in un finto totem e controlla errori JavaScript e contrasto di ogni testo con il suo fondo. Vedi [esterne/README.md](../esterne/README.md#le-prove).

## Convenzioni

- Testi, nomi di file, variabili e commenti in italiano.
- Sorgenti in UTF-8 con fine riga LF (vedi `.editorconfig`).
- `dist/` non è nel repository: si crea con `python3 strumenti/costruisci.py` e non si modifica a mano.
- Gli script che servono per una modifica sola non entrano nel repository: entra la modifica che hanno fatto.
- Ogni modifica al kit si scrive in testa a `kit/mrs.src.css` e in `CHANGELOG.md`.
