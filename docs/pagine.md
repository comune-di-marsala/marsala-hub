# Le pagine

Quindici pagine: sei servizi, la pagina che li raccoglie (Marsala Hub), la guida del kit e sette pagine di servizio per il riordino del sito (pubblicate il 16 dicembre 2026, con alcuni dati ancora da completare: vedi [in fondo](#pagine-di-servizio-del-riordino)). Titolo, descrizione e argomento da scrivere su Municipium sono in [`pagine/municipium.json`](../pagine/municipium.json) e, dopo la costruzione, in `dist/MUNICIPIUM.md`. Gli indirizzi delle pagine sul sito sono nell'elenco `LINK` di [`strumenti/costruisci.py`](../strumenti/costruisci.py).

Qui ci sono solo le pagine già pubblicate sul sito, più la guida del kit. L'elenco con gli indirizzi è nel [README](../README.md#le-pagine).

In ogni pagina i dati da aggiornare stanno all'inizio dello script, nel blocco `DATI DA AGGIORNARE`: per cambiare un orario, un indirizzo o un numero si tocca solo quel blocco.

| File | Titolo su Municipium | Indirizzo sul sito | Strumenti del kit |
|---|---|---|---|
| `trasporto-pubblico.html` | Servizio comunale di trasporto pubblico locale | [comune.marsala.tp.it/it/page/413680](https://www.comune.marsala.tp.it/it/page/413680) | widget proprio con `MRS.posizione` |
| `rifiuti.html` | Calendario Raccolta Rifiuti | [comune.marsala.tp.it/it/page/414618](https://www.comune.marsala.tp.it/it/page/414618) | ricerca, mappa, «Usa la mia posizione» |
| `spazzamento.html` | Divieti di sosta per pulizia notturna delle strade | [comune.marsala.tp.it/it/page/414399](https://www.comune.marsala.tp.it/it/page/414399) | ricerca, mappe, chip, «Usa la mia posizione» |
| `dove-si-fa.html` | Dove si fa? Uffici, sportelli e spazi del Comune | [comune.marsala.tp.it/it/page/414905](https://www.comune.marsala.tp.it/it/page/414905) | mappa |
| `uffici-municipio.html` | Dove sono gli uffici del Municipio | [comune.marsala.tp.it/it/page/municipio](https://www.comune.marsala.tp.it/it/page/municipio) | griglia, elenchi, avvisi, `MRS.ora` |
| `partecipazione.html` | Partecipazione: incontri e spazi di confronto | [comune.marsala.tp.it/it/page/partecipazione-incontri-e-spazi-di-confronto](https://www.comune.marsala.tp.it/it/page/partecipazione-incontri-e-spazi-di-confronto) | mappa, chip, tabella, cifre |
| `marsala-hub.html` | Marsala Hub: i servizi della città in un solo posto | [comune.marsala.tp.it/it/page/marsala-hub](https://www.comune.marsala.tp.it/it/page/marsala-hub) | fonti |
| `kit-guida-di-stile.html` | Kit pagine | non pubblicata (pagina interna) | tutti |
| `bandi.html` | Bandi, avvisi e concorsi aperti | [comune.marsala.tp.it/it/page/bandi-comune-di-marsala](https://www.comune.marsala.tp.it/it/page/bandi-comune-di-marsala) | chip, avvisi, elenchi · da completare |
| `albo-fornitori.html` | Albo fornitori | [comune.marsala.tp.it/it/page/albo-fornitori](https://www.comune.marsala.tp.it/it/page/albo-fornitori) | passi, schede · da completare |
| `disinfestazione.html` | Disinfestazione e derattizzazione | [comune.marsala.tp.it/it/page/disinfestazione-e-derattizzazione](https://www.comune.marsala.tp.it/it/page/disinfestazione-e-derattizzazione) | avvisi, elenchi · da completare |
| `ncc.html` | Taxi e noleggio con conducente (NCC) | [comune.marsala.tp.it/it/page/taxi-e-noleggio-con-conducente-ncc](https://www.comune.marsala.tp.it/it/page/taxi-e-noleggio-con-conducente-ncc) | avviso temporaneo, passi · da completare |
| `imu.html` | IMU | [comune.marsala.tp.it/it/page/imu](https://www.comune.marsala.tp.it/it/page/imu) | avvisi, tabella, orari · da completare |
| `tari.html` | TARI | [comune.marsala.tp.it/it/page/tari](https://www.comune.marsala.tp.it/it/page/tari) | passi, schede, orari · da completare |
| `carta-identita.html` | Carta d'identità | [comune.marsala.tp.it/it/page/carta-d-identita](https://www.comune.marsala.tp.it/it/page/carta-d-identita) | avviso temporaneo, cifre, schede · da completare |

Le pagine in anteprima si aprono aggiungendo `?force_preview=true` all'indirizzo.

## Servizio comunale di trasporto pubblico locale

**Sul sito:** [comune.marsala.tp.it/it/page/413680](https://www.comune.marsala.tp.it/it/page/413680)

Linee, fermate e orari degli autobus urbani, con la posizione dei bus in tempo reale.

- **In cima**, il widget «Autobus in tempo reale e orari»: mappa con i bus, ricerca di fermate, vie e linee, partenze di ogni fermata, orari di ogni linea. Sulla mappa ci sono anche stazioni ferroviarie, fermate dei pullman, porto (aliscafi Liberty Lines per le Egadi) e Aeroporto Vincenzo Florio, con le coincidenze con gli autobus comunali. «La mia posizione» sceglie la fermata più vicina.
- **Sotto**, gli orari statici delle linee (restano per chi non ha JavaScript), le coincidenze con treni, pullman e aliscafi, biglietti e abbonamenti.
- **Dati**: `TPLRT_DATI` è una riga generata dagli orari GTFS del Comune con lo strumento del progetto TPL (`build_sito.py`, fuori da questo repository); `TPLRT_FEED` è l'indirizzo del tempo reale (API Gateway verso i feed GTFS-Realtime di Divitech). Gli aliscafi sono stati aggiunti a mano nella pagina: se i dati si rigenerano con `build_sito.py`, vanno aggiunti anche lì.
- **Treni**: orario Trenitalia in vigore dal 13 dicembre 2026, valido fino al 12 giugno 2027 (`servizi.fs.fino`). In ogni stazione del territorio (Marsala, Terrenove, Petrosino-Strasatti, Spagnuola, Mozia-Birgi) c'è l'orario di partenza, al capolinea quello di arrivo: il widget usa un solo orario per fermata. Il cambio è stato fatto a mano nella riga `TPLRT_DATI`: se i dati si rigenerano con `build_sito.py`, vanno aggiornati anche lì, con la stessa regola sugli orari.
- **Navette delle feste**: `TPLRT_NAVETTE`, scritte a mano dalla notizia del Comune del 18 dicembre 2026 (non vengono da `build_sito.py`). `aggiungiNavette` le unisce ai dati fino al giorno `fino`, poi spariscono da sole. Divitech non assegna loro una corsa: negli orari della navetta, un bus senza corsa sul suo percorso (o vicino al capolinea, per i presepi) si mostra come quella navetta.
- Il widget si disegna in uno Shadow DOM: lo stile del kit per mappe e pulsanti gli arriva con il segnaposto `@KIT_CSS_MAPPA@`.
- In fondo, «Più dettagli su Cruscotto Italia»: spostamenti per lavoro (censimento 2021), veicoli e incidenti, punti di ricarica.

## Calendario Raccolta Rifiuti

**Sul sito:** [comune.marsala.tp.it/it/page/414618](https://www.comune.marsala.tp.it/it/page/414618)

Si scrive la via o la contrada, oppure si usa «Usa la mia posizione», e la pagina dice la zona, che cosa esporre stasera e i giorni di raccolta.

- Calendari in vigore dal 26 ottobre 2026 (`CASE`, `ATTIVITA`, `VIE`); le vie con calendari diversi per tratto fanno scegliere il tratto in base al numero civico.
- «Usa la mia posizione» usa i punti delle vie in `comuni/punti_vie.js` (generati da uno strumento che non è nel repository: vedi [sviluppo.md](sviluppo.md#i-dati-comuni)).
- Ingombranti, centri di raccolta con mappa e orari (`CENTRI`), pannolini e pannoloni (la richiesta si fa all'URP, comunicazione del 22/12/2026; gli orari dell'URP devono essere uguali a quelli di «Dove si fa?»), segnalazione dei rifiuti abbandonati.
- In fondo, «Più dettagli su Cruscotto Italia»: raccolta differenziata e rifiuti per abitante (ISPRA) nella sezione Territorio, e rimando agli Indicatori di Marsala (pagina non ancora pubblicata).

## Divieti di sosta per pulizia notturna delle strade

**Sul sito:** [comune.marsala.tp.it/it/page/414399](https://www.comune.marsala.tp.it/it/page/414399)

Si scrive la via, oppure si usa «Usa la mia posizione», e la pagina dice in quali notti passa la spazzatrice e in che orario c'è il divieto di sosta. In cima, il riquadro «Stanotte» con il numero di vie e gli orari della notte in corso (fino alle 7 del mattino vale ancora la notte prima).

- Vie e orari in `NOTTI`, una riga per notte, scritti come nel calendario («00.00 - 06.00»); la pagina li mostra come «0:00–6:00».
- Il disegno delle vie in `GEO`, una geometria per via (la stessa in tutte le notti). VIA LINCOLN e STRADA MERCATO ORTOFRUTTA non sono disegnate: restano nell'elenco.
- Le vie di ogni notte, in elenco e su una mappa che si apre a richiesta; «La mia posizione» sulla mappa dice se si è a meno di 60 metri da una via con il divieto quella notte, «Usa la mia posizione» sotto la ricerca sceglie la via con il divieto più vicina (entro 80 metri).

## Dove si fa? Uffici, sportelli e spazi del Comune

**Sul sito:** [comune.marsala.tp.it/it/page/414905](https://www.comune.marsala.tp.it/it/page/414905)

Si cerca una pratica e la pagina dice se si fa da casa (con SPID o CIE) o a quale sportello andare, con orari e autobus.

- Sportelli e sedi in `SEDI_FISICHE`, orari dei singoli servizi nelle costanti in testa (per esempio `OAU`, `OTR`, `OPR`).
- Lo sportello più vicino alla propria contrada; mappa con «La mia posizione».
- Il riquadro «Cosa manca vicino a te?» chiede di segnalare i servizi che mancano con una segnalazione su Municipium, categoria «Altro» (link `@LINK:segnalazione@` e app Municipium). Prima aspettava una consultazione sul Portale di democrazia partecipata (`PARTECIPA_URL`, tolto il 14 dicembre 2026).
- **Servizi sociali.** Due sedi tra gli «altri luoghi»: `sappusi` (via Giovanni Falcone 5: Segretariato sociale e Alloggi popolari) e `tutelaminori` (Largo Venerabile Padre Elia 2: Tutela minori, Assegno di inclusione e Spazio Neutro). Sedi, orari (`SM`, `SP`), telefoni e pratiche vengono dall'elenco inviato dai Servizi sociali il 7 dicembre 2026 (`ver:"elenco"`). Le posizioni sulla mappa sono approssimate (nessuno dei due civici è nell'ANNCSU), accettate dall'Assessorato il 9 dicembre 2026. Per l'autobus, le fermate più vicine con le linee, calcolate in linea d'aria dalle fermate dei dati GTFS del Comune (dettagli e distanze nel commento sopra le sedi).
- **Polizia Locale.** Sede `polizialocale` (Comando, via Ernesto Del Giudice 16/18) tra gli «altri luoghi», con `giorni:null` finché il Comando non dà l'orario di ricevimento. Posizione sul civico 14 dell'ANNCSU, accettata dall'Assessorato (9 dicembre 2026); fermate più vicine calcolate come per i Servizi sociali.
- **Servizio idrico** all'Ex Tribunale: orario del front office (`OSI`) dal cartello; nel commento sopra `OSI` ci sono anche protocollo e personale tecnico.
- **Condono edilizio** è una voce a sé (`condono`), al SUE con le stesse fasce prenotabili: il condono è di competenza del SUE, non dell'abusivismo (comunicazione del 16/12/2026). «Abusivismo edilizio» (`abusivismo`) resta all'Urbanistica e rimanda al SUE per il condono.
- **Cambio di residenza** (`residenza-altro-comune`) e **cambio di indirizzo** (`cambio-indirizzo`): di persona solo nella sede centrale, all'Anagrafe del Municipio, non nelle delegazioni (comunicazione del 22/12/2026). Le altre pratiche dell'Anagrafe restano anche nelle delegazioni (`ANAG`).
- Telefoni: solo i numeri confermati. Dove manca un numero confermato, si dà il centralino 0923 993111 (indicazione dell'Assessorato, 14 dicembre 2026; il numero diretto dell'Anagrafe è stato tolto il 22 dicembre 2026); lo stesso in «Dove sono gli uffici del Municipio», dove una scheda senza telefono mostra il centralino.
- Gli orari delle due sedi dei Servizi sociali devono essere uguali a quelli delle voci `sociali` e `tutelaminori` di `uffici-municipio.html` e del registro degli uffici.
- Nel testo i giorni si scrivono come negli orari degli sportelli («lun, mer, ven», «mar e gio»); nelle righe degli orari restano con l'iniziale maiuscola.
- Per gli uffici del Municipio c'è il link «da quale porta», che apre la pagina «Dove sono gli uffici del Municipio» già sull'ufficio giusto. La scheda del Municipio ha anche il pulsante «Dove sono gli uffici: porte e piani». Quale ufficio aprire per ogni nome lo dice `PORTA`. Gli uffici che nella pianta non hanno ancora una posizione non hanno il link.
- Gli orari degli uffici del Municipio (`OA`, `OAU`, `OTR`, `OPR`, `OURP`, `OEL`) e quello di SUE e SUAP (`OSU`) devono essere uguali a quelli di `uffici-municipio.html` e del registro degli uffici. Se uno cambia, vanno cambiati tutti e tre.

## Dove sono gli uffici del Municipio

**Sul sito:** [comune.marsala.tp.it/it/page/municipio](https://www.comune.marsala.tp.it/it/page/municipio)

Si tocca quello che si deve fare e la pagina dice a quale porta del cortile andare, a che piano, se l'ufficio è aperto adesso e come telefonare. C'è anche la pianta dei due piani, con le porte e le stanze che si possono toccare.

- Gli uffici sono in `UFFICI`, i pulsanti della schermata iniziale in `BISOGNI`, la pianta in `PALAZZO`. Tutto è nel blocco `DATI DA AGGIORNARE`. La base dei dati è il registro degli uffici tenuto dall'Assessorato, che non è in questo repository perché contiene note di lavoro.
- Nelle schede di un ufficio o di una porta (`scheda`, `gruppo`), sopra i 760 px la pianta del piano terra sta a destra delle informazioni (`affianca`, classi `tt-scheda`). Le due piante del primo piano restano sotto, una accanto all'altra.
- **Porte su Via Garibaldi.** L'Ingresso 1 (Notifiche e Stato civile) e l'Anagrafe (`A`) hanno la porta sulla facciata (`v` = 1 in `porte`). Per queste porte il percorso va dal portone lungo la strada, senza la freccia che entra nell'androne, e «Come arrivarci» dice che non si entra dal cortile.
- **Totem del cortile.** Si apre la stessa pagina con `?totem=1`. La pagina diventa più grande e mostra il punto «Sei qui» (`TOTEM_PUNTO`, con la frase `SEI_QUI`). Sulla pagina web lo stesso punto compare nella pianta del piano terra come «Totem». Non mostra i link che portano fuori dalla pagina e dopo 90 secondi senza tocchi torna all'inizio.
- **Link diretti.** `?ufficio=<id>`, `?zona=<zona>` e `?ingresso=<porta>` aprono subito la scheda. Li usa «Dove si fa?».
- **Uffici in un'altra sede o senza posizione** (SUE, SUAP e Acquedotto all'Ex Tribunale, le due sedi dei Servizi sociali, Polizia Locale in via Ernesto Del Giudice). Nella scheda c'è il rimando alla pratica in «Dove si fa?» (campo `dsf`), che sul totem non compare.
- Con la tastiera i numeri e le zone della pianta si raggiungono con Tab e si aprono con Invio. Il titolo che riceve il focus a ogni cambio di vista resta con il bordo blu, anche se il CSS del sito colora il bordo degli elementi con il focus.
- **Totem installato** (9 dicembre 2026) nel cortile, accanto alla portineria. Orari degli uffici e posizioni delle porte confermati dall'Assessorato lo stesso giorno.
- **Stampe.** Cartelli A4 delle porte, mappa A3 e piante SVG/PNG si rifanno dai dati della pagina con `npm run build` e `npm run stampe` (`strumenti/stampe.js`), dopo ogni cambio di uffici, orari o pianta.
- I nomi del personale non vanno nella pagina né nelle stampe. Lo script scrive mappa, cartelli e piante in `materiali/municipio/`, che resta fuori dal repository: i file da stampare non si pubblicano qui.
- **Versione per il totem DigiKiosk** (WordPress del totem, colori amaranto): `dist/esterne/digikiosk-uffici-municipio.html`, generata dalla pagina a ogni costruzione. Va reincollata sul totem quando cambiano gli uffici o il kit. Vedi [esterne/README.md](../esterne/README.md).

## Partecipazione: incontri e spazi di confronto

**Sul sito:** [comune.marsala.tp.it/it/page/partecipazione-incontri-e-spazi-di-confronto](https://www.comune.marsala.tp.it/it/page/partecipazione-incontri-e-spazi-di-confronto)

Dove e quando si tengono gli incontri pubblici, quali spazi di partecipazione sono aperti sul portale di democrazia partecipata e come partecipare.

- Incontri in `INCONTRI`, spazi in `SPAZI`, numeri del portale in `NUMERI`: si aggiornano dopo ogni incontro.

## Marsala Hub

**Sul sito:** [comune.marsala.tp.it/it/page/marsala-hub](https://www.comune.marsala.tp.it/it/page/marsala-hub)

La pagina che raccoglie i servizi: si sceglie il servizio e si va alla sua pagina.

- In cima c'è subito la ricerca («Che cosa ti serve?», `hub-cerca`), che fa da banner: titolo e descrizione della pagina li mostra già Municipium sopra, quindi la pagina non li ripete. Sotto, le schede dei servizi; poi «Come funziona» in tre righe e «Dati da riusare».
- Nel riquadro «Dati da riusare» c'è anche la scheda di Marsala su Cruscotto Italia; «Vai al portale dei dati aperti» porta alla home del portale.
- Servizi in `SERVIZI`. «Dove sono gli uffici del Municipio» (`E2`) è nel gruppo «Sportelli e pratiche», vicino a «Dove si fa?» (`E1`). Dal 14 dicembre 2026 tutti e due sono confermati (`p:0`): li vedono tutti e il link non aggiunge `?force_preview=true`, quindi su Municipium le due pagine devono essere pubblicate. I servizi ancora in prova non si vedono: compaiono scrivendo la parola segreta (`PAROLA_SEGRETA`) nella ricerca o aggiungendola all'indirizzo dopo `#`, e per loro il Hub aggiunge da solo `?force_preview=true`. Quando una pagina viene pubblicata, il suo servizio passa da «in prova» a pubblico (campo `p` da 1 a 0).

## Kit pagine (guida di stile)

**Sul sito:** non è pubblicata.

Il catalogo del kit per chi prepara le pagine: com'è fatta una pagina, colori, caratteri, componenti dal vivo, mappe, funzioni `MRS`, corrispondenze tra web e slide, controlli prima di pubblicare. È una pagina interna.

## Pagine di servizio del riordino

Sette pagine del riordino del sito, scritte il 16 dicembre 2026 dalle fonti ufficiali (notizie e avvisi del sito del Comune, Portale Appalti, Dipartimento delle Finanze, Ministero dell'Interno). Non sono pagine del Marsala Hub.

Indirizzi sul sito:

- Bandi, avvisi e concorsi aperti: [comune.marsala.tp.it/it/page/bandi-comune-di-marsala](https://www.comune.marsala.tp.it/it/page/bandi-comune-di-marsala)
- Albo fornitori: [comune.marsala.tp.it/it/page/albo-fornitori](https://www.comune.marsala.tp.it/it/page/albo-fornitori)
- Disinfestazione e derattizzazione: [comune.marsala.tp.it/it/page/disinfestazione-e-derattizzazione](https://www.comune.marsala.tp.it/it/page/disinfestazione-e-derattizzazione)
- Taxi e noleggio con conducente (NCC): [comune.marsala.tp.it/it/page/taxi-e-noleggio-con-conducente-ncc](https://www.comune.marsala.tp.it/it/page/taxi-e-noleggio-con-conducente-ncc)
- IMU: [comune.marsala.tp.it/it/page/imu](https://www.comune.marsala.tp.it/it/page/imu)
- TARI: [comune.marsala.tp.it/it/page/tari](https://www.comune.marsala.tp.it/it/page/tari)
- Carta d'identità: [comune.marsala.tp.it/it/page/carta-d-identita](https://www.comune.marsala.tp.it/it/page/carta-d-identita)

- **Sono pubblicate.** Caricate su Municipium il 16 dicembre 2026 (la 414416 aggiornata, le altre sei nuove, id 415141-415146) e pubblicate lo stesso giorno. Impostazioni come le altre pagine del kit: Full Screen acceso, Abilita Social e data di pubblicazione spenti, Tipo «Codice sorgente», un argomento, descrizione breve da `municipium.json`. Se si cambia l'HTML, va ricaricato dal `dist/` nello stesso campo.
- **Dati ancora da completare, nascosti.** Dove manca un dato c'è un riquadro «Da acquisire» con l'ufficio a cui chiederlo: per la pubblicazione è nascosto (`data-bozza hidden`) e nelle pagine con lo script `BOZZA = false`. Per rivederli in pagina basta togliere `hidden` o mettere `BOZZA = true` in una copia di prova. `dist/MUNICIPIUM.md` dice per ogni pagina quanti dati mancano. Quando un dato arriva: scriverlo nella pagina e togliere il suo riquadro.
- **Rimandano, non ripetono.** Orari e sedi degli uffici vengono da «Dove si fa?» e «Dove sono gli uffici del Municipio» e ci rimandano; la raccolta dei rifiuti dalla TARI rimanda al Calendario; i bandi per nuove licenze taxi e NCC e gli avvisi per imprese rimandano alla pagina dei bandi.
- **Bandi, avvisi e concorsi aperti** (`bandi.html`): la pagina 414416 (indirizzo pubblico `page/bandi-comune-di-marsala`, linkato anche nel footer del sito, colonna Trasparenza) è riscritta da capo. Un avviso è una riga in `BANDI` (gruppo, titolo, per chi, scadenza, link alla domanda e all'avviso); quando scade passa da solo in «Chiusi ed esiti». In alto c'è il riquadro del bando per 45 giovani NEET, che si spegne da solo dopo il 31 dicembre 2026.
- **Disinfestazione e derattizzazione**: un intervento è una riga in `INTERVENTI`; il giorno dopo passa tra quelli già fatti.
- **IMU**: la prossima scadenza (16 giugno o 16 dicembre) la calcola la pagina. Per il 2026 il Dipartimento delle Finanze non ha un prospetto delle aliquote di Marsala (controllato il 16 dicembre 2026): la pagina dice che valgono quelle del 2025 (delibera n. 312 del 17 dicembre 2024) e chiede all'Ufficio Tributi la tabella completa e la conferma.
- **Taxi e NCC** e **Carta d'identità** hanno avvisi temporanei con `data-dal` e `data-fino` (rinnovo entro il 31 gennaio 2027; carta d'identità cartacea valida fino al 31 gennaio 2027).
- **Carta d'identità**: «Dove si fa?» indica la prenotazione sull'Agenda CIE del Ministero, «Dove sono gli uffici del Municipio» la prenotazione sul sito del Comune o il centralino. La pagina usa l'Agenda CIE e chiede di verificare con l'Ufficio Carte d'identità; poi le tre pagine vanno allineate.

