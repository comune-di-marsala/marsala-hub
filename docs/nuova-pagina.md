# Fare una nuova pagina

## 1. Crea il file e la scheda

1. Crea `pagine/<nome>.html` partendo da una pagina simile (per una pagina semplice, `partecipazione.html`).
2. Aggiungi la scheda in `pagine/municipium.json`: titolo, `indirizzo` (la chiave nell'elenco `LINK`, oppure vuoto finché non c'è), descrizione (al massimo 200 caratteri), argomento e, se serve, un'alternativa. La costruzione si ferma se una pagina non ha la scheda.
3. Se altre pagine devono collegarla, aggiungi il suo indirizzo all'elenco `LINK` di `strumenti/costruisci.py` e nelle pagine scrivi `@LINK:<nome>@`.

## 2. Lo scheletro

```html
<div id="mrs-pagina" data-pagina="<nome>">
@KIT@
<nav class="mrs-indice" aria-label="Indice della pagina">
<p class="mrs-etichetta">In questa pagina</p>
<ul>
  <li><a href="#xx-cerca">Titolo della prima sezione</a></li>
</ul>
</nav>

<h2 class="mrs-h2" id="xx-cerca">Titolo della prima sezione</h2>
<div class="mrs-box">
  <label class="mrs-label" for="xx-input">Che cosa cerchi?</label>
  <input class="mrs-input" id="xx-input" type="search" aria-controls="xx-risultati">
  <ul class="mrs-elenco" id="xx-risultati" hidden></ul>
  <p class="mrs-stato" id="xx-stato" role="status" aria-live="polite"></p>
</div>

<p class="mrs-fonti">Fonti: …</p>
</div>

<script>
/* Marsala Hub · pagina «<titolo>» · kit MRS @VERSIONE@. Per aggiornare i dati cambia solo il blocco DATI DA AGGIORNARE. */
(function(){
"use strict";
/* ===================== DATI DA AGGIORNARE ===================== */
var VOCI = [];
/* ===================== LOGICA ===================== */
var $ = function(id){ return document.getElementById(id); };
@FONTI_COMUNI@
var F = MRS.fonti(FONTI);
MRS.ricerca({input:$('xx-input'), elenco:$('xx-risultati'), stato:$('xx-stato'),
  cerca:function(q){ /* … */ return []; }, scegli:function(v){ /* … */ }});
F.collega();   /* collega i nomi delle fonti nella riga .mrs-fonti */
})();
</script>
```

Sostituisci `xx-` con un prefisso di due lettere che nessun'altra pagina usa.

## 3. Le regole

- Prima la funzione, poi le spiegazioni: in cima c'è lo strumento (ricerca, mappa, filtri), sotto il resto.
- Niente descrizione nell'HTML: va nel campo di Municipium.
- Solo classi e funzioni del kit ([kit-mrs.md](kit-mrs.md)); i colori solo con `var(--mrs-*)`.
- Ogni mappa con `MRS.mappa`, così ha «La mia posizione» e l'avviso uguali alle altre.
- Testi, date, orari, importi e telefoni come in [design-system.md](design-system.md#come-si-scrive).
- In fondo le fonti, senza «Aggiornato il», collegate con `MRS.fonti` e il registro comune (`@FONTI_COMUNI@` diventa la lista `FONTI` di `comuni/fonti.js`). Una fonte nuova si aggiunge al registro, non nella pagina.

## 4. Prima di consegnarla

```bash
python3 strumenti/costruisci.py <nome>
npm test -- <nome>
```

- Le prove devono uscire tutte «OK» a 1280 e 390 px.
- Apri la foto della pagina (la cartella è scritta in fondo alle prove) e guardala davvero, da computer e da telefono.
- Aggiungi la pagina al Marsala Hub (`SERVIZI`, con `p:1` finché è in prova), a [pagine.md](pagine.md) e al documento Google «Marsala Hub».
