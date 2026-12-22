# Modifiche

Le versioni sono quelle del kit MRS (`VERSIONE_KIT` in `sistema/sistema.py`). Il kit è copiato dentro ogni pagina: quando cambia, tutte le pagine vanno reincollate su Municipium.

## Pagine · 22 dicembre 2026

- **«Dove si fa?»**: cambio di residenza e cambio di indirizzo si fanno di persona solo nella sede centrale (Anagrafe del Municipio), non nelle delegazioni. Tolto il numero diretto dell'Anagrafe dai contatti e dalla scheda del Municipio: resta il centralino.
- **Calendario dei rifiuti**: la raccolta in più per pannolini e pannoloni si chiede solo all'URP, non più anche all'Anagrafe e nelle delegazioni.

## Pagine · 20 dicembre 2026

- **Trasporto pubblico**: navette gratuite delle feste (Stadio – centro e presepi viventi di Gravano e Ciavolo) nella mappa, negli orari e nell'indice, con il riconoscimento in tempo reale dei bus che le fanno. Dopo il 6 gennaio 2027 spariscono da sole.

## Pagine · 18 dicembre 2026

- **Divieti di sosta per la pulizia delle strade**: in via Francesco Struppa il divieto è dalle 00.00 alle 06.00 (prima 22.00 – 07.00), martedì e venerdì.

## Pagine · 16 dicembre 2026

- **«Dove si fa?»**: il condono edilizio diventa una voce a sé, allo Sportello unico per l'edilizia (SUE), che ne ha la competenza; «Abusivismo edilizio» resta all'Urbanistica e rimanda al SUE. La ricerca trova il SUE anche con «condono» e «sanatoria».
- **Marsala Hub**: la scheda di «Dove si fa?» conta 69 pratiche (erano 68).

## 2.3.0 · 16 dicembre 2026 · prima versione pubblica

- Il repository diventa pubblico: codice con licenza EUPL-1.2 (`LICENSE`), documentazione con licenza CC BY 4.0 (`LICENSES/`), scheda `publiccode.yml` per il catalogo del software a riuso di Developers Italia, regole per contribuire in `CONTRIBUTING.md`.
- **15 pagine**, tutte già pubblicate sul sito del Comune tranne la guida del kit: Marsala Hub, trasporto pubblico, calendario dei rifiuti, divieti di sosta per la pulizia delle strade, «Dove si fa?», uffici del Municipio, partecipazione e le sette pagine di servizio del riordino del sito (bandi e avvisi, albo fornitori, disinfestazione, taxi e NCC, IMU, TARI, carta d'identità).
- **Kiosk e pagine esterne**: la pagina degli uffici del Municipio anche per il totem DigiKiosk del cortile, costruita dalla stessa pagina (`esterne/`, prova con `npm run prova:esterne`).
- **Kit MRS 2.3** e design system «Città di Marsala», con le prove automatiche a 1280 e 390 px.
- Il repository pubblico contiene solo i sorgenti delle pagine pubblicate: le altre entrano quando vengono pubblicate. Non contiene le pagine già costruite (`dist/`, si creano con `python3 strumenti/costruisci.py`), il registro e i file da stampare del Municipio, il template PowerPoint e gli script usati una volta sola.

## Kit 2.3 · 23 novembre 2026

- «La mia posizione» su tutte le mappe, accesa e spenta con lo stesso pulsante, con lo stesso avviso sotto ogni mappa (`MRS.NOTA_MAPPA`).
- Pulsanti sopra la mappa (`MRS.pulsanteMappa`), punto «sei qui», `MRS.posizione` per le mappe fatte fuori dal kit, `MRS.usaPosizione` per «Usa la mia posizione» fuori dalla mappa.
- Funzioni comuni per ricerca, filtri, tabelle ordinabili, numeri chiave e fonti (`MRS.ricerca`, `MRS.chips`, `MRS.tabella`, `MRS.cifre`, `MRS.fonti`); `MRS.ore` e `.mrs-orari` per gli orari per giorno.
- Classi di testo `mrs-tenue`, `mrs-piccolo`, `mrs-a-capo`, `mrs-titoletto`.
- Le pagine usano tutta la colonna del sito, compresi paragrafi, elenchi e fonti (`--mrs-pagina` e `--mrs-prosa` al 100%; prima 860 px e circa 75 caratteri per riga).
- Il kit neutralizza dentro `#mrs-pagina` le regole del sito che spostavano elenchi e chip, ingrandivano il testo nei riquadri e mettevano un riquadro nero o arancione intorno a titoli e widget dopo un clic.

## Kit 2.2 · template 1.2 · 23 novembre 2026

- Sul web i blu tornano quelli del sito (`blu` `#00529E`, `blu-scuro` `#00396E`, `blu-velatura` `#EEF4FB`); i blu dello stemma restano per documenti, slide e grafiche.
- Template 1.2: corrette le frasi sui colori del sito; i colori del template non cambiano.

## Kit 2.1 · 22 novembre 2026

- Dalla 1.1 arrivano `data-larghezza="piena"` sul contenitore e la griglia `mrs-griglia--piena`; nelle intestazioni ordinabili la freccia la scrive lo script della pagina.

## Kit 2.0 · template 1.1 · 22 novembre 2026

- Nasce il design system «Città di Marsala»: kit, pagina Media kit e template PowerPoint allineati su un'unica fonte di valori, secondo le linee guida AgID e il design system .italia.

## Kit 1.0 e 1.1 · novembre 2026

- Prime pagine di servizio con il kit: trasporto pubblico, rifiuti, «Dove si fa?» e le pagine del Marsala Hub.
