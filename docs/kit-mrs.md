# Il kit MRS

Il kit MRS è la parte web del design system: un foglio di stile e uno script che ogni pagina porta con sé dentro l'HTML incollato su Municipium. Non dipende da file esterni né da Bootstrap Italia: tutto è agganciato a `#mrs-pagina`, così lo stile del sito non lo scavalca e il kit non tocca il resto del sito.

- Sorgenti: [`kit/mrs.src.css`](../kit/mrs.src.css) e [`kit/mrs.src.js`](../kit/mrs.src.js)
- Versione pronta: `dist/kit/mrs.css` e `dist/kit/mrs.js` (generati da `strumenti/costruisci.py`)
- Catalogo dal vivo: la pagina [`kit-guida-di-stile.html`](../pagine/kit-guida-di-stile.html)
- Versione attuale: 2.3 (vedi [CHANGELOG.md](../CHANGELOG.md))

## Com'è fatta una pagina

Il sorgente di una pagina in `pagine/` è il corpo da incollare, con dei segnaposti che la costruzione sostituisce (vedi [sviluppo.md](sviluppo.md)):

```html
<div id="mrs-pagina" data-pagina="nome">
@KIT@                                   <!-- qui arrivano <style> e <script> del kit -->

<nav class="mrs-indice" aria-label="Indice della pagina">
  <p class="mrs-etichetta">In questa pagina</p>
  <ul><li><a href="#xx-sezione">Titolo della sezione</a></li></ul>
</nav>

<h2 class="mrs-h2" id="xx-sezione">Titolo della sezione</h2>
<div class="mrs-box">…lo strumento della sezione (ricerca, filtri)…</div>
<p class="mrs-p">Testo.</p>

<p class="mrs-fonti">Fonti: …</p>
</div>

<script>
/* dati della pagina in testa, commentati; poi il codice che li usa */
</script>
```

Regole:

- Niente `mrs-lead` né altra descrizione in cima: la descrizione va nel campo «Descrizione» di Municipium. La costruzione si ferma se la trova.
- Gli `id` hanno un prefisso di pagina (`sp-` sosta, `rd-` rifiuti, `pa-` partecipazione…), perché più pagine possono finire nella stessa anteprima.
- Si usano solo classi e funzioni del kit. Niente colori o stili nuovi, nemmeno presi da altri servizi.
- `data-larghezza="piena"` sul contenitore resta valido per le pagine fatte prima della 2.3; dalla 2.3 tutte le pagine usano già tutta la colonna.

## Variabili

Tutti i valori stanno in variabili `--mrs-*`, generate da `sistema/sistema.py` (tabella completa in [token.md](token.md)):

- colori: `--mrs-blu`, `--mrs-blu-scuro`, `--mrs-blu-velatura`, `--mrs-testo`, `--mrs-grigio`, `--mrs-linee`, `--mrs-bianco`, `--mrs-verde`, `--mrs-verde-scuro`, `--mrs-verde-velatura`, `--mrs-ambra`, `--mrs-ambra-velatura`, `--mrs-rosso-lilibeo`, `--mrs-rosso-velatura`, `--mrs-fuoco`; i blu dello stemma (`--mrs-blu-istituzionale`, `--mrs-blu-stemma`, `--mrs-azzurro-scudo`, `--mrs-velatura`) solo per campioni e grafiche;
- spazi: `--mrs-spazio-4` … `--mrs-spazio-48`;
- misure: `--mrs-tocco` (44 px), `--mrs-raggio` (4 px), `--mrs-pillola` (22 px), `--mrs-prosa` e `--mrs-pagina` (100%), `--mrs-ancora` (spazio per la barra fissa del sito quando si salta a un `#id`);
- caratteri: `--mrs-carattere`, `--mrs-carattere-codice`.

I nomi della versione 1 (`--mrs-ardesia`, `--mrs-bordo`, `--mrs-inchiostro`, `--mrs-info`…) restano validi e puntano ai nuovi.

## Classi

**Testi e struttura**

| Classe | A che cosa serve |
|---|---|
| `mrs-indice` (`--livelli`) | Indice «In questa pagina»; con `--livelli` una voce per riga |
| `mrs-h2`, `mrs-h3`, `mrs-h4` | Titolo di sezione (blu scuro con il filetto blu), sottotitolo, titoletto con la barra a sinistra |
| `mrs-p`, `mrs-lista`, `mrs-nuda` | Paragrafo, elenco puntato, elenco senza punti |
| `mrs-lista--si`, `mrs-lista--no` | Elenchi «cosa fare» e «cosa non fare», con il segno ✓ o ✕ |
| `mrs-passi`, `mrs-passo-titolo` | Elenco numerato di passi |
| `mrs-etichetta`, `mrs-sovra` | Occhiello maiuscolo (al massimo tre parole) |
| `mrs-evidenza` | Frase in evidenza, 20 px in blu scuro |
| `mrs-nota`, `mrs-tenue`, `mrs-piccolo` | Nota in grigio 14 px; testo in grigio; testo a 14 px |
| `mrs-forte`, `mrs-titoletto` | Testo in grassetto; titoletto dentro una scheda |
| `mrs-codice`, `mrs-num` | Codice da copiare in Roboto Mono; cifre tabellari |
| `mrs-a-capo` | Va a capo anche dentro parole lunghe (indirizzi, email) |
| `mrs-link-quieto` | Link che prende il colore del testo intorno |
| `mrs-fonti` | Riga delle fonti in fondo alla pagina |
| `mrs-vis-nascosto` | Testo solo per i lettori di schermo |

**Contenitori**

| Classe | A che cosa serve |
|---|---|
| `mrs-box` | Box azzurro chiaro che ospita ricerca e filtri |
| `mrs-griglia` (`--due`, `--stretta`, `--piena`) | Griglia di schede che va a capo da sola |
| `mrs-card` (`--blu`, `--verde`, `--ambra`, `--rosso`, `--linea`), `mrs-card-testa` | Scheda, con il bordo sinistro colorato se serve; testata della scheda |
| `mrs-tile` (`--blu`), `mrs-cifra` (`--critica`) | Riquadro con un numero chiave |
| `mrs-avviso` (`--blu`, `--info`, `--verde`, `--rosso`), `mrs-avviso-titolo` | Avviso; senza variante è ambra (attenzione) |
| `mrs-riga`, `mrs-riga-chiave`, `mrs-riga-corpo`, `mrs-riga-coda`, `mrs-riga--oggi` | Riga di un elenco: etichetta a sinistra, testo, coda a destra; la riga di oggi in verde chiaro |
| `mrs-riga-apri`, `mrs-dettaglio`, `mrs-corpo` | Riga che si apre e il suo dettaglio |
| `mrs-fondo`, `mrs-separa`, `mrs-blocco` | Fondo azzurro, separatore con filetto, elemento a blocco |

**Controlli**

| Classe | A che cosa serve |
|---|---|
| `mrs-btn` (`--secondario`, `--verde`, `--testo`, `--piccolo`), `mrs-azioni` | Pulsanti e la loro fila |
| `mrs-chip`, `mrs-chips` | Chip dei filtri, con `aria-pressed` |
| `mrs-tag` (`--info`, `--verde`, `--ambra`), `mrs-tags` | Etichette non cliccabili |
| `mrs-label`, `mrs-input`, `mrs-select` | Etichetta e campi |
| `mrs-elenco`, `mrs-riga-btn`, `mrs-stato` | Elenco dei risultati della ricerca, riga cliccabile, messaggio di stato |

**Tabelle, orari e contatti**

| Classe | A che cosa serve |
|---|---|
| `mrs-tabella`, `mrs-ordina`, `mrs-dx`, `mrs-nessuno` | Tabella che scorre da sola sul telefono, intestazione ordinabile, numeri a destra, riga «nessun risultato» |
| `mrs-td--fondo`, `mrs-td--verde` | Celle evidenziate |
| `mrs-ora` (`--info`, `--verde`, `--ambra`) | Orario a pastiglia (per esempio le partenze degli autobus) |
| `mrs-orari`, `mrs-ore` | Elenco di orari per giorno, con le fasce orarie che non si spezzano |
| `mrs-contatti`, `mrs-contatto`, `mrs-tel` | Contatti in griglia, telefono cliccabile |
| `mrs-badge` (`--grande`), `mrs-sigla` (`--info`, `--verde`, `--ambra`), `mrs-pallino` | Numero di linea colorato, sigla, pallino colorato (colore con `--c`) |

**Mappe e media kit**

| Classe | A che cosa serve |
|---|---|
| `mrs-mappa`, `mrs-mappa-canvas` (`--alta`), `mrs-mappa-nota`, `mrs-legenda` | Riquadro della mappa, area della mappa, nota sotto la mappa, legenda |
| `mrs-mappa-btn`, `mrs-mappa-sugg`, `mrs-pin` (`--punto`, `--quadrato`), `mrs-io` | Pulsanti sopra la mappa, messaggi brevi, segnaposti, punto «sei qui» (li scrive lo script) |
| `mrs-campioni`, `mrs-campione`, `mrs-figura` (`--bianco`) | Campioni di colore e figure del media kit |

## Funzioni (`window.MRS`)

| Funzione | Che cosa fa |
|---|---|
| `MRS.oggi()` | Data di oggi, ora italiana, come `AAAA-MM-GG` |
| `MRS.data(d, {giorno:true})` | Data per esteso: «19 novembre 2026», con il giorno se richiesto |
| `MRS.numero(n, decimali)` | Numero all'italiana: 11.800 · 8700 · 243,5 |
| `MRS.euro(n)` | Importo: € 480.000 · € 16,75 milioni |
| `MRS.ora(x)` | Orario: «06.35» o 395 minuti → «6:35» |
| `MRS.ore(testo)` | Testo di orari per `.mrs-orari`, con le fasce che non si spezzano |
| `MRS.esc(s)`, `MRS.norm(s)` | Testo sicuro per l'HTML; testo normalizzato per le ricerche |
| `MRS.conTel(testo)` | Rende cliccabili i numeri di telefono in un testo |
| `MRS.premi(pulsanti, scelto)` | Imposta `aria-pressed` su un gruppo di chip |
| `MRS.copia(testo)` | Copia negli appunti |
| `MRS.colore(nome)` | Valore di una variabile del kit, per esempio `MRS.colore("blu")` |
| `MRS.distanza(a, b)`, `MRS.distanzaTesto(m)` | Metri in linea d'aria tra due punti; «350 m», «1,2 km» |
| `MRS.ricerca(opzioni)` | Ricerca con elenco di risultati, uguale in tutte le pagine |
| `MRS.chips(box, voci, scelto, su)` | Gruppo di chip a scelta singola |
| `MRS.tabella(box, colonne, righe, ordine)` | Tabella ordinabile; ritorna `{righe(nuove)}` per i filtri |
| `MRS.cifre(box, voci)` | Riquadri con un numero chiave |
| `MRS.fonti(registro)` | Collega i nomi delle fonti ai loro indirizzi (registro comune in `comuni/fonti.js`) |
| `MRS.mappa(canvas, opzioni)` | Mappa OpenStreetMap con segnaposti, linee, «La mia posizione» e l'avviso sotto |
| `MRS.posizione(ctx, opzioni)` | «La mia posizione» su una mappa Leaflet già fatta (la usa il widget degli autobus) |
| `MRS.pulsanteMappa(ctx, o)` | Pulsante in alto a destra sulla mappa |
| `MRS.pin(opzioni)`, `MRS.osm(lat, lon, zoom)` | Icona del segnaposto; link alla stessa posizione su openstreetmap.org |
| `MRS.usaPosizione(pulsante, opzioni)` | «Usa la mia posizione» fuori dalla mappa |
| `MRS.NOTA_MAPPA`, `MRS.NOTA_POSIZIONE` | I testi degli avvisi su mappa e posizione |

Le opzioni di ogni funzione sono spiegate nei commenti di [`kit/mrs.src.js`](../kit/mrs.src.js), subito sopra la funzione.

### La ricerca

```js
MRS.ricerca({
  input: $('xx-input'), elenco: $('xx-risultati'), stato: $('xx-stato'),
  cerca: function(testo){ return [{testo:'Via Roma', nota:'Centro storico', valore:'via-roma', esatto:false}]; },
  scegli: function(valore, voce, daTastiera){ /* mostra il risultato */ }
});
```

### La mappa

```js
var m = MRS.mappa('xx-mappa-canvas', {
  punti: [{lat:37.7984, lon:12.4347, nome:'Municipio', html:'<p>Via Garibaldi 2</p>'}],
  // alla prima posizione trovata: un messaggio e i punti da inquadrare
  suPosizione: function(ctx, punto, accuratezza, lontano){
    return {messaggio: 'Sportello più vicino: …', inquadra: [punto, [37.7984, 12.4347]]};
  },
  suPosizioneSpenta: function(ctx){ /* quando la posizione si spegne */ },
  pronto: function(ctx){ /* la mappa è pronta: ctx.L, ctx.mappa, ctx.strato */ }
});
```

Con `posizione:false` la mappa non ha «La mia posizione» e l'avviso sotto cambia di conseguenza.

## Che cosa fa da solo, al caricamento

- Toglie gli elementi con `data-fino` passato e mostra quelli con `data-dal` arrivato (date `AAAA-MM-GG`, estremi inclusi): così un avviso stagionale compare e sparisce senza toccare la pagina.
- Fa funzionare i pulsanti «mostra / nascondi» (`data-apri`, `data-chiudi`, `aria-controls`).
- Fa funzionare i pulsanti che aprono una mappa chiusa (`data-mappa-apri`).
- Fa funzionare i pulsanti «Copia il testo» (`data-copia`, `data-copia-stato`).

## Il CSS del sito

Le pagine vivono dentro il tema Bootstrap Italia del sito, che cambia rientri degli elenchi, misure dei paragrafi, colore delle etichette e anello del fuoco. Dalla 2.3 il kit neutralizza queste regole dentro `#mrs-pagina`. Le prove (`npm test`) caricano le pagine con una copia di quelle regole ([`strumenti/sito-municipium.css`](../strumenti/sito-municipium.css)), così un problema che si vedrebbe sul sito si vede anche in prova.
