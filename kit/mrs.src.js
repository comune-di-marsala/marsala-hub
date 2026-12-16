/* ==========================================================================
   MRS kit v@VERSIONE@ — funzioni comuni delle pagine di servizio della Città di Marsala
   Si incolla, dentro <script>, subito dopo lo <style> del kit. Espone window.MRS:
     MRS.oggi()                  data di oggi (ora italiana) come "AAAA-MM-GG"
     MRS.data(d, opzioni)        data scritta per esteso: "19 novembre 2026" ({giorno:true} aggiunge "giovedì")
     MRS.numero(n, decimali)     numero all'italiana: 11.800 · 8700 · 243,5 (— se manca)
     MRS.esc(s)                  testo sicuro da inserire nell'HTML
     MRS.norm(s)                 testo per le ricerche: minuscolo, senza accenti né punteggiatura
     MRS.conTel(testo)           rende cliccabili i numeri di telefono dentro un testo
     MRS.premi(pulsanti, scelto) imposta aria-pressed su un gruppo di chip
     MRS.euro(n)                 importo come lo vuole il design system: € 480.000 · € 16,75 milioni
     MRS.ora(x)                  orario come lo vuole il design system: "06.35" o 395 minuti → "6:35"
     MRS.copia(testo)            copia un testo negli appunti; ritorna una Promise con true o false
     MRS.colore(nome)            valore di una variabile del kit, per esempio MRS.colore("blu")
     MRS.distanza(a, b)          metri in linea d'aria tra due punti [lat, lon]; MRS.distanzaTesto(m) → "350 m", "1,2 km"
     MRS.ricerca(opzioni)        ricerca con elenco di risultati da scegliere (vie, contrade, luoghi), uguale in tutte le pagine
     MRS.chips(box, voci, scelto, su)          gruppo di chip a scelta singola (filtri)
     MRS.tabella(box, colonne, righe, ordine)  tabella ordinabile toccando il titolo di una colonna
     MRS.cifre(box, voci)        riquadri con un numero chiave
     MRS.fonti(registro)         collega i nomi delle fonti ai loro indirizzi nei testi della pagina
     MRS.mappa(canvas, opzioni)  mappa OpenStreetMap (Leaflet) con segnaposti, linee e «La mia posizione»
     MRS.posizione(ctx, opzioni) «La mia posizione» (acceso / spento) su una mappa Leaflet già fatta
     MRS.pulsanteMappa(ctx, o)   pulsante in alto a destra sulla mappa, nello stile del kit
     MRS.pin(opzioni)            icona del segnaposto (cerchio pieno con numero o lettera)
     MRS.osm(lat, lon, zoom)     link alla stessa posizione su openstreetmap.org
     MRS.NOTA_MAPPA              l'avviso che il kit scrive sotto ogni mappa
     MRS.usaPosizione(b, o)      pulsante «Usa la mia posizione» fuori dalla mappa (per esempio sotto una ricerca)
     MRS.ore(testo)              orari per le righe .mrs-orari: ogni fascia oraria resta intera
   E, da solo, al caricamento della pagina:
     - toglie gli elementi con data-fino passato e mostra quelli con data-dal arrivato
     - fa funzionare i pulsanti "mostra / nascondi" (data-apri, data-chiudi, aria-controls)
     - fa funzionare i pulsanti che aprono una mappa chiusa (data-mappa-apri)
     - fa funzionare i pulsanti "Copia il testo" (data-copia="id del testo", data-copia-stato="id del messaggio")
   ========================================================================== */
(function(){
'use strict';
var MRS = window.MRS = window.MRS || {};
MRS.versione = '@VERSIONE@';

var LEAFLET = {js:'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', jsSri:'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=',
               css:'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', cssSri:'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='};
var CENTRO_MARSALA = [37.7985, 12.4365];
var BLU = '@BLU@';   /* usato solo se la variabile del kit non si legge */

function radice(){ return document.getElementById('mrs-pagina'); }

MRS.oggi = function(){
  try { return new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date()); }
  catch(e){ var d = new Date(), m = String(d.getMonth()+1), g = String(d.getDate());
    return d.getFullYear() + '-' + (m.length < 2 ? '0' + m : m) + '-' + (g.length < 2 ? '0' + g : g); }
};
/* Date come le vuole il design system .italia: giorno e anno in cifre, mese in lettere */
MRS.data = function(d, opz){
  opz = opz || {};
  var x = (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) ? new Date(d + 'T12:00:00') : new Date(d);
  if (isNaN(x)) return String(d == null ? '' : d);
  var f = {day:'numeric', month:'long', year:'numeric', timeZone:'Europe/Rome'};
  if (opz.giorno) f.weekday = 'long';
  if (opz.anno === false) delete f.year;
  try { return new Intl.DateTimeFormat('it-IT', f).format(x); } catch(e){ return x.toLocaleDateString(); }
};
/* Numeri all'italiana: punto delle migliaia da 10.000 in su, virgola per i decimali */
MRS.numero = function(n, decimali){
  if (n == null || n === '' || isNaN(n)) return '—';
  var o = {minimumGroupingDigits:2};
  if (decimali != null){ o.minimumFractionDigits = decimali; o.maximumFractionDigits = decimali; }
  try { return new Intl.NumberFormat('it-IT', o).format(n); } catch(e){ return String(n); }
};
MRS.esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
MRS.norm = function(s){
  s = String(s == null ? '' : s).toLowerCase();
  try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch(e){}
  return s.replace(/[^a-z0-9]+/g, ' ').trim();
};
var RE_TEL = /\b(0\d{2,3} ?\d{5,7}|3\d{2} ?\d{6,7}|800 ?\d{3} ?\d{3})\b/g;
/* i numeri di telefono si scrivono con il prefisso, come vuole il design system: +39 0923 993111 (i numeri verdi 800 senza) */
MRS.conTel = function(t){ return MRS.esc(t).replace(RE_TEL, function(m, g, i, s){ var gia = s.slice(Math.max(0, i - 4), i) === '+39 ', verde = m.indexOf('800') === 0; return '<a href="tel:' + (verde ? '' : '+39') + m.replace(/ /g, '') + '" style="white-space:nowrap">' + (verde || gia ? '' : '+39 ') + m + '</a>'; }); };
MRS.premi = function(pulsanti, scelto){
  Array.prototype.forEach.call(pulsanti, function(b){ var on = (typeof scelto === 'function') ? scelto(b) : b === scelto; b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
};
MRS.osm = function(lat, lon, zoom){ return 'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lon + '#map=' + (zoom || 16) + '/' + lat + '/' + lon; };
MRS.colore = function(nome){
  var r = radice(), v = '';
  try { if (r) v = getComputedStyle(r).getPropertyValue('--mrs-' + nome).trim(); } catch(e){}
  return v || (nome === 'blu' ? BLU : '');
};
/* Importi: € prima della cifra; da un milione in su, in milioni con due decimali */
MRS.euro = function(n){
  if (n == null || n === '' || isNaN(n)) return '—';
  var a = Math.abs(Number(n)), s = Number(n) < 0 ? '−' : '';
  return s + '€ ' + (a >= 1e6 ? MRS.numero(a / 1e6, 2) + ' milioni' : MRS.numero(Math.round(a)));
};
/* Orari: ore senza zero davanti e due punti ("8:30"); accetta "08.30", "8:30" o i minuti dalla mezzanotte */
MRS.ora = function(x){
  var h, m;
  if (typeof x === 'number'){ h = Math.floor(x / 60); m = x % 60; }
  else { var p = String(x == null ? '' : x).trim().split(/[.:]/); if (p.length < 2 || isNaN(p[0])) return String(x == null ? '' : x); h = +p[0]; m = +p[1]; }
  return h + ':' + (m < 10 ? '0' : '') + m;
};
/* Distanze in linea d'aria */
MRS.distanza = function(a, b){
  var k = Math.cos((a[0] + b[0]) / 2 * Math.PI / 180);
  return Math.sqrt(Math.pow((b[0] - a[0]) * 111320, 2) + Math.pow((b[1] - a[1]) * 111320 * k, 2));
};
MRS.distanzaTesto = function(m){ return m < 1000 ? MRS.numero(Math.max(10, Math.round(m / 10) * 10)) + ' m' : MRS.numero(m / 1000, 1) + ' km'; };

/* ---------- Ricerca con elenco di risultati da scegliere ----------
   o.input (campo), o.elenco (ul.mrs-elenco), o.stato (p.mrs-stato), o.cerca(testo) → [{testo, nota, valore, esatto}],
   o.scegli(valore, voce, daTastiera), o.min (lettere minime, 2), o.max (risultati mostrati, 8),
   o.nessuno (frase quando non trova niente), o.suNessuno(testo), o.suCambio() (il testo è cambiato).
   Uguale in tutte le pagine: l'elenco compare mentre si scrive; Invio sceglie il primo risultato;
   freccia giù entra nell'elenco, Esc lo chiude; se un solo risultato è esattamente il testo scritto, si sceglie da solo. */
MRS.ricerca = function(o){
  var min = o.min || 2, max = o.max || 8, trovati = [], timer = null, scelto = '';
  o.elenco.setAttribute('aria-label', o.etichetta || 'Risultati della ricerca');
  function chiudi(){ o.elenco.hidden = true; o.elenco.innerHTML = ''; trovati = []; }
  function scegli(i, daTastiera){
    var v = trovati[i]; if (!v) return;
    scelto = v.testo; o.input.value = v.testo; chiudi(); o.stato.textContent = '';
    o.scegli(v.valore, v, !!daTastiera);
  }
  function aggiorna(){
    var q = o.input.value;
    if (q === scelto) return;
    scelto = '';
    if (o.suCambio) o.suCambio(q);
    if (MRS.norm(q).length < min){ chiudi(); o.stato.textContent = ''; return; }
    trovati = o.cerca(q) || [];
    if (!trovati.length){ chiudi(); o.stato.textContent = o.nessuno != null ? o.nessuno : 'Nessun risultato: controlla come hai scritto o prova con meno lettere.'; if (o.suNessuno) o.suNessuno(q); return; }
    var esatti = []; trovati.forEach(function(v, i){ if (v.esatto) esatti.push(i); });
    if (esatti.length === 1){ scegli(esatti[0], false); return; }
    o.elenco.innerHTML = trovati.slice(0, max).map(function(v, i){
      return '<li><button type="button" class="mrs-riga-btn" data-i="' + i + '"><span class="mrs-forte">' + MRS.esc(v.testo) + '</span>' + (v.nota ? '<span class="mrs-tenue"> · ' + MRS.esc(v.nota) + '</span>' : '') + '</button></li>';
    }).join('');
    o.elenco.hidden = false;
    o.stato.textContent = trovati.length === 1 ? '1 risultato: toccalo per sceglierlo.' : trovati.length > max ? trovati.length + ' risultati: ne vedi ' + max + ', aggiungi qualche lettera.' : trovati.length + ' risultati: scegli quello giusto.';
  }
  o.input.setAttribute('autocomplete', 'off');
  o.input.addEventListener('input', function(){ clearTimeout(timer); timer = setTimeout(aggiorna, 150); });
  o.input.addEventListener('keydown', function(e){
    var b = o.elenco.querySelectorAll('button');
    if (e.key === 'Enter'){ e.preventDefault(); clearTimeout(timer); aggiorna(); if (trovati.length) scegli(0, true); }
    else if (e.key === 'ArrowDown' && b.length){ e.preventDefault(); b[0].focus(); }
    else if (e.key === 'Escape'){ chiudi(); }
  });
  o.elenco.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('button[data-i]') : null; if (b) scegli(+b.getAttribute('data-i'), e.detail === 0); });
  o.elenco.addEventListener('keydown', function(e){
    var b = Array.prototype.slice.call(o.elenco.querySelectorAll('button')), n = b.indexOf(document.activeElement); if (n < 0) return;
    if (e.key === 'ArrowDown'){ e.preventDefault(); (b[n + 1] || b[n]).focus(); }
    else if (e.key === 'ArrowUp'){ e.preventDefault(); if (n === 0) o.input.focus(); else b[n - 1].focus(); }
    else if (e.key === 'Escape'){ e.preventDefault(); chiudi(); o.input.focus(); }
  });
  return {aggiorna:aggiorna, chiudi:chiudi, imposta:function(testo){ scelto = testo; o.input.value = testo; chiudi(); o.stato.textContent = ''; }};
};

/* ---------- Filtri, tabelle e numeri chiave ---------- */
/* Gruppo di chip a scelta singola: voci = [{v: valore, t: testo, n: numero}], su(valore) alla scelta */
MRS.chips = function(box, voci, scelto, su){
  box.innerHTML = voci.map(function(x){ return '<button type="button" class="mrs-chip" aria-pressed="' + (x.v === scelto ? 'true' : 'false') + '" data-v="' + MRS.esc(x.v) + '">' + MRS.esc(x.t) + (x.n != null ? ' <small>' + MRS.numero(x.n) + '</small>' : '') + '</button>'; }).join('');
  box.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('.mrs-chip') : null; if (!b || !box.contains(b)) return; MRS.premi(box.querySelectorAll('.mrs-chip'), b); su(b.getAttribute('data-v')); });
};
/* Tabella ordinabile dentro un .mrs-tabella: colonne = [{k: indice o chiave, t: titolo, dx: numero a destra, f: formato(valore, riga)}],
   ordine = {k, giu}. Ritorna {righe(nuove)} per ridisegnarla con altre righe (filtri). */
MRS.tabella = function(box, colonne, righe, ordine){
  var st = {k:ordine ? ordine.k : null, giu:!!(ordine && ordine.giu)}, E = MRS.esc;
  function disegna(){
    var r = righe.slice();
    if (st.k != null) r.sort(function(a, b){
      var x = a[st.k], y = b[st.k];
      if (x == null || x === '') return 1; if (y == null || y === '') return -1;
      var c = (typeof x === 'number' && typeof y === 'number') ? x - y : String(x).localeCompare(String(y), 'it', {numeric:true});
      return st.giu ? -c : c; });
    box.innerHTML = '<table><thead><tr>' + colonne.map(function(c){
      var s = String(st.k) === String(c.k) ? (st.giu ? 'descending' : 'ascending') : 'none';
      return '<th scope="col"' + (c.dx ? ' class="mrs-dx"' : '') + ' aria-sort="' + s + '"><button type="button" class="mrs-ordina" data-k="' + E(c.k) + '">' + E(c.t) + (s === 'none' ? '' : (st.giu ? ' ▼' : ' ▲')) + '</button></th>'; }).join('') +
      '</tr></thead><tbody>' + (r.length ? r.map(function(x){ return '<tr>' + colonne.map(function(c){ return '<td' + (c.dx ? ' class="mrs-dx mrs-num"' : '') + '>' + (c.f ? c.f(x[c.k], x) : E(x[c.k] == null || x[c.k] === '' ? '—' : x[c.k])) + '</td>'; }).join('') + '</tr>'; }).join('')
        : '<tr><td colspan="' + colonne.length + '" class="mrs-nessuno">Nessuna riga con questi filtri.</td></tr>') + '</tbody></table>';
  }
  box.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.mrs-ordina') : null; if (!b) return;
    var k = b.getAttribute('data-k'); k = isNaN(+k) ? k : +k;
    st.giu = String(st.k) === String(k) ? !st.giu : false; st.k = k; disegna();
    var n = box.querySelector('.mrs-ordina[data-k="' + k + '"]'); if (n) n.focus();
  });
  disegna();
  return {righe:function(n){ righe = n; disegna(); }};
};
/* Riquadri con un numero chiave: voci = [{t: etichetta, v: valore già scritto, n: nota}] dentro un .mrs-griglia */
MRS.cifre = function(box, voci){
  box.innerHTML = voci.map(function(x){ return '<div class="mrs-tile mrs-tile--blu"><span class="mrs-etichetta">' + MRS.esc(x.t) + '</span><p class="mrs-cifra mrs-num">' + MRS.esc(x.v) + '</p>' + (x.n ? '<p class="mrs-nota">' + MRS.esc(x.n) + '</p>' : '') + '</div>'; }).join('');
};
/* Fonti: registro = [[nome come compare nei testi, indirizzo], …]. Ritorna
   {html(testo)}: testo semplice → HTML con i nomi collegati, e {collega()}: collega i nomi nelle righe .mrs-fonti e negli elementi con data-fonti.
   Ogni indirizzo compare una volta sola per testo; i collegamenti scritti a mano restano come sono. */
MRS.fonti = function(registro){
  var URL = {}, nomi = registro.map(function(f){ URL[f[0]] = f[1]; return f[0]; }).sort(function(a, b){ return b.length - a.length; });
  var RE = new RegExp('(' + nomi.map(function(n){ return n.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }).join('|') + ')(?![A-Za-zÀ-ÿ])', 'g');
  function html(testo, visti){
    var t = String(testo == null ? '' : testo), out = '', i = 0, m; visti = visti || {}; RE.lastIndex = 0;
    while ((m = RE.exec(t))){
      var prima = m.index ? t.charAt(m.index - 1) : '', u = URL[m[1]];
      if (/[A-Za-zÀ-ÿ]/.test(prima) || visti[u]) continue;
      visti[u] = 1; out += MRS.esc(t.slice(i, m.index)) + '<a href="' + MRS.esc(u) + '">' + MRS.esc(m[1]) + '</a>'; i = m.index + m[1].length;
    }
    return out + MRS.esc(t.slice(i));
  }
  function collega(){
    var r = radice(); if (!r) return;
    Array.prototype.forEach.call(r.querySelectorAll('.mrs-fonti, [data-fonti]'), function(el){
      var visti = {}, nodi = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), n;
      Array.prototype.forEach.call(el.querySelectorAll('a[href]'), function(a){ visti[a.getAttribute('href')] = 1; });
      while ((n = w.nextNode())) if (!n.parentNode.closest || !n.parentNode.closest('a')) nodi.push(n);
      nodi.forEach(function(n){
        var h = html(n.nodeValue, visti); if (h.indexOf('<a ') < 0) return;
        var s = document.createElement('span'), f = document.createDocumentFragment(); s.innerHTML = h;
        while (s.firstChild) f.appendChild(s.firstChild); n.parentNode.replaceChild(f, n);
      });
    });
  }
  return {html:html, collega:collega};
};

MRS.copia = function(testo){
  testo = String(testo == null ? '' : testo);
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(testo).then(function(){ return true; }, function(){ return false; });
  return new Promise(function(ok){
    var a = document.createElement('textarea'), fatto = false;
    a.value = testo; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.top = '0'; a.style.left = '-9999px';
    document.body.appendChild(a); a.select();
    try { fatto = document.execCommand('copy'); } catch(e){}
    document.body.removeChild(a); ok(fatto);
  });
};

/* ---------- Leaflet, caricato una volta sola e solo quando serve ---------- */
MRS.leaflet = function(){
  if (window.L && window.L.map) return Promise.resolve(window.L);
  if (MRS._leaflet) return MRS._leaflet;
  MRS._leaflet = new Promise(function(ok, ko){
    if (!document.querySelector('link[href="' + LEAFLET.css + '"]')){
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = LEAFLET.css; l.integrity = LEAFLET.cssSri; l.crossOrigin = '';
      document.head.appendChild(l);
    }
    var s = document.createElement('script'); s.src = LEAFLET.js; s.integrity = LEAFLET.jsSri; s.crossOrigin = '';
    s.onload = function(){ window.L ? ok(window.L) : ko(new Error('Leaflet non disponibile')); };
    s.onerror = function(){ ko(new Error('Leaflet non caricato')); };
    document.head.appendChild(s);
  });
  return MRS._leaflet;
};

/* Segnaposto: MRS.pin({colore:'#00529E', testo:'1', classe:'', titolo:''}). Senza colore usa il blu del sito. */
MRS.pin = function(o){
  o = o || {};
  var piccolo = !!o.punto, n = piccolo ? 16 : 32;
  return window.L.divIcon({className:'', iconSize:[n, n], iconAnchor:[n/2, n/2], popupAnchor:[0, -n/2 - 2],
    html:'<div class="mrs-pin' + (piccolo ? ' mrs-pin--punto' : '') + (o.classe ? ' ' + o.classe : '') + '"' + (o.colore ? ' style="--c:' + MRS.esc(o.colore) + '"' : '') + (o.titolo ? ' title="' + MRS.esc(o.titolo) + '"' : '') + '>' + MRS.esc(o.testo || '') + '</div>'});
};

/* ---------- Pulsanti sulla mappa e «La mia posizione» ---------- */
MRS.ICONA_POSIZIONE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm8.94 3A9 9 0 0 0 13 3.06V1h-2v2.06A9 9 0 0 0 3.06 11H1v2h2.06A9 9 0 0 0 11 20.94V23h2v-2.06A9 9 0 0 0 20.94 13H23v-2h-2.06zM12 19a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"/></svg>';
/* L'avviso sotto ogni mappa: lo stesso in tutte le pagine */
MRS.NOTA_MAPPA = 'La mappa è di OpenStreetMap: quando si apre, il browser si collega ai suoi server. «La mia posizione» si accende solo se la tocchi: la posizione resta sul tuo dispositivo, il Comune non la riceve e non la conserva.';
MRS.NOTA_MAPPA_SENZA_POSIZIONE = 'La mappa è di OpenStreetMap: quando si apre, il browser si collega ai suoi server.';
/* Pulsante in alto a destra sulla mappa. o: {id, icona, testo, titolo, premuto (true/false: pulsante acceso/spento), azione(pulsante)} */
MRS.pulsanteMappa = function(ctx, o){
  var L = ctx.L, b = L.DomUtil.create('button', 'mrs-mappa-btn');
  b.type = 'button'; if (o.id) b.id = o.id; if (o.titolo) b.title = o.titolo;
  b.innerHTML = (o.icona || '') + '<span>' + MRS.esc(o.testo) + '</span>';
  if (o.premuto != null) b.setAttribute('aria-pressed', o.premuto ? 'true' : 'false');
  L.DomEvent.disableClickPropagation(b); L.DomEvent.disableScrollPropagation(b);
  L.DomEvent.on(b, 'click', function(e){ L.DomEvent.preventDefault(e); o.azione(b); });
  new (L.Control.extend({options:{position:o.dove || 'topright'}, onAdd:function(){ return b; }}))().addTo(ctx.mappa);
  return b;
};
/* «La mia posizione» su una mappa Leaflet: ctx = {L, mappa}. Il pulsante accende e spegne; da acceso il punto segue chi cammina.
   o.avvisa(testo): dove scrivere i messaggi brevi; o.suPosizione(punto, accuratezza, lontano) alla prima posizione:
   può ritornare un testo da mostrare o {messaggio, inquadra:[[lat, lon], …], centra:false}; o.suSpenta() quando si spegne.
   La posizione non esce dal dispositivo: nessuna chiamata di rete. */
MRS.posizione = function(ctx, o){
  o = o || {};
  var L = ctx.L, mappa = ctx.mappa, watch = null, io = null, cerchio = null, primo = true, ctl = {acceso:false, punto:null};
  var avvisa = o.avvisa || function(){};
  var b = MRS.pulsanteMappa(ctx, {id:o.id, icona:MRS.ICONA_POSIZIONE, testo:'La mia posizione', premuto:false,
    titolo:'Mostra dove sei sulla mappa. Tocca di nuovo per spegnere', azione:function(){ if (ctl.acceso) ctl.spegni(true); else ctl.accendi(); }});
  ctl.pulsante = b;
  function togli(){ if (io){ mappa.removeLayer(io); io = null; } if (cerchio){ mappa.removeLayer(cerchio); cerchio = null; } }
  ctl.spegni = function(conAvviso){
    if (watch != null && navigator.geolocation) navigator.geolocation.clearWatch(watch);
    watch = null; togli(); ctl.acceso = false; ctl.punto = null;
    b.setAttribute('aria-pressed', 'false'); b.removeAttribute('aria-busy');
    if (conAvviso) avvisa('Posizione spenta');
    if (o.suSpenta) o.suSpenta();
  };
  ctl.accendi = function(){
    if (!navigator.geolocation || !window.isSecureContext){ avvisa('Questo browser non permette di usare la posizione'); return; }
    ctl.acceso = true; primo = true;
    b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-busy', 'true');
    avvisa('Cerco la tua posizione…');
    watch = navigator.geolocation.watchPosition(function(p){
      if (!ctl.acceso) return;
      b.removeAttribute('aria-busy');
      var qui = [p.coords.latitude, p.coords.longitude], acc = Math.round(p.coords.accuracy || 0), blu = MRS.colore('blu') || BLU;
      ctl.punto = qui; ctl.accuratezza = acc;
      if (!io){
        cerchio = L.circle(qui, {radius:0, color:blu, weight:1, opacity:.5, fillColor:blu, fillOpacity:.08, interactive:false}).addTo(mappa);
        io = L.marker(qui, {icon:L.divIcon({className:'', html:'<div class="mrs-io" title="Sei qui"></div>', iconSize:[20, 20], iconAnchor:[10, 10]}), zIndexOffset:900, keyboard:false, interactive:false}).addTo(mappa);
      }
      io.setLatLng(qui); cerchio.setLatLng(qui).setRadius(acc > 1500 ? 0 : acc);
      if (!primo) return;
      primo = false;
      var lontano = MRS.distanza(qui, CENTRO_MARSALA) > 40000, r = o.suPosizione ? o.suPosizione(qui, acc, lontano) : null;
      if (typeof r === 'string') r = {messaggio:r};
      r = r || {};
      if (lontano){ avvisa(r.messaggio || 'Sei lontano da Marsala: la mappa resta sulla città'); return; }
      if (r.centra !== false){
        var tutto = cerchio.getBounds(); (r.inquadra || []).forEach(function(x){ tutto.extend(x); });
        mappa.fitBounds(tutto.pad(0.2), {maxZoom:17, padding:[40, 40]});
      }
      avvisa(r.messaggio || ('Sei qui' + (acc > 150 ? ': posizione approssimativa, circa ' + MRS.distanzaTesto(acc) : '')));
    }, function(e){
      if (!ctl.acceso || (e.code === 3 && ctl.punto)) return;
      ctl.spegni(false);
      avvisa(e.code === 1 ? 'Permesso di usare la posizione negato: puoi cambiarlo nelle impostazioni del browser' : e.code === 3 ? 'Posizione non trovata in tempo: riprova' : 'Posizione non disponibile');
    }, {enableHighAccuracy:true, timeout:15000, maximumAge:10000});
  };
  return ctl;
};

/* «Usa la mia posizione» fuori dalla mappa, per esempio sotto una ricerca: chiede la posizione una volta sola.
   b: il pulsante (button.mrs-btn); o.su(punto, accuratezza): che cosa fare con la posizione; o.avvisa(testo): dove scrivere i messaggi
   (di solito il p.mrs-stato della ricerca). Il kit mette nel pulsante l'icona e sotto l'avviso sulla posizione (MRS.NOTA_POSIZIONE),
   con gli stessi messaggi della mappa. La posizione non esce dal dispositivo: nessuna chiamata di rete. */
/* Orari scritti per le righe .mrs-orari: ogni fascia («7:00–13:00») resta intera, così il testo va a capo solo tra una fascia e l'altra */
MRS.ore = function(t){ return MRS.esc(t).replace(/\d{1,2}:\d{2}(?:–\d{1,2}:\d{2})?/g, '<span class="mrs-ore">$&</span>'); };
MRS.NOTA_POSIZIONE = 'La posizione si usa solo sul tuo dispositivo: il Comune non la riceve e non la conserva.';
MRS.usaPosizione = function(b, o){
  o = o || {};
  var avvisa = o.avvisa || function(){};
  if (!b.querySelector('svg')) b.insertAdjacentHTML('afterbegin', MRS.ICONA_POSIZIONE);
  var nota = document.createElement('p');
  nota.className = 'mrs-nota mrs-posizione-nota'; nota.textContent = MRS.NOTA_POSIZIONE;
  b.insertAdjacentElement('afterend', nota);
  b.addEventListener('click', function(){
    if (!navigator.geolocation || !window.isSecureContext){ avvisa('Questo browser non permette di usare la posizione'); return; }
    if (b.getAttribute('aria-busy') === 'true') return;
    b.setAttribute('aria-busy', 'true'); avvisa('Cerco la tua posizione…');
    navigator.geolocation.getCurrentPosition(function(p){
      b.removeAttribute('aria-busy');
      var qui = [p.coords.latitude, p.coords.longitude], acc = Math.round(p.coords.accuracy || 0);
      if (MRS.distanza(qui, CENTRO_MARSALA) > 40000){ avvisa('Sei lontano da Marsala: scrivi la via qui sopra'); return; }
      if (o.su) o.su(qui, acc);
    }, function(e){
      b.removeAttribute('aria-busy');
      avvisa(e.code === 1 ? 'Permesso di usare la posizione negato: puoi cambiarlo nelle impostazioni del browser' : e.code === 3 ? 'Posizione non trovata in tempo: riprova' : 'Posizione non disponibile');
    }, {enableHighAccuracy:true, timeout:15000, maximumAge:30000});
  });
  return b;
};

/* Mappa. canvas: l'elemento .mrs-mappa-canvas (o il suo id). Opzioni:
     centro:[lat,lon] zoom:13 maxZoom:19
     punti:[{lat,lon,nome,html,colore,testo,punto:true}]   segnaposti, con finestra (html) al tocco
     linee: GeoJSON (FeatureCollection) da disegnare; stile(feature) per il colore
     adatta:true   inquadra tutti i punti e le linee
     quando:'visibile' (predefinito: si carica quando scorre in vista) oppure 'subito'
     pronto(ctx)   chiamata quando la mappa è pronta: ctx = {L, mappa, marcatori, strato, puntoScelto(), avvisa(testo), posizione}
     posizione:false   senza «La mia posizione» (c'è su tutte le mappe, spento finché non lo si tocca)
     suPosizione(ctx, punto, accuratezza, lontano)   alla prima posizione: ritorna un messaggio o {messaggio, inquadra, centra}
     suPosizioneSpenta(ctx)   quando la si spegne
   Sotto la mappa il kit scrive sempre lo stesso avviso (MRS.NOTA_MAPPA).
   Ritorna {apri(), quando(f), mostra(i), ctx}: apri() forza il caricamento (per le mappe chiuse dietro un pulsante);
   quando(f) chiama f(ctx) appena la mappa è pronta; mostra(i) porta la pagina sulla mappa e sceglie il segnaposto i. */
MRS._mappe = {};
MRS.mappa = function(canvas, opz){
  opz = opz || {};
  var box = typeof canvas === 'string' ? document.getElementById(canvas) : canvas;
  if (!box) return null;
  var ctl = {ctx:null, apri:null, box:box}, avviata = false, attesaIO = null;
  if (box.id) MRS._mappe[box.id] = ctl;
  box.innerHTML = '<div class="mrs-mappa-attesa">Caricamento della mappa…</div>';
  /* l'avviso sotto la mappa, una volta sola: in fondo al riquadro .mrs-mappa, oppure subito dopo la mappa */
  (function(){
    var cont = box.closest ? box.closest('.mrs-mappa') : null, dove = cont || box.parentNode;
    if (!dove || dove.querySelector('[data-mrs-nota-mappa]')) return;
    var p = document.createElement('p'); p.className = 'mrs-mappa-nota'; p.setAttribute('data-mrs-nota-mappa', '');
    p.textContent = opz.posizione === false ? MRS.NOTA_MAPPA_SENZA_POSIZIONE : MRS.NOTA_MAPPA;
    if (cont) cont.appendChild(p); else box.parentNode.insertBefore(p, box.nextSibling);
  })();

  function fallimento(){
    var c = opz.centro || CENTRO_MARSALA;
    box.innerHTML = '<div class="mrs-mappa-vuota"><p>La mappa non è disponibile in questo momento. <a href="' + MRS.osm(c[0], c[1], opz.zoom || 14) + '" target="_blank" rel="noopener">Apri la zona su OpenStreetMap</a>.</p></div>';
  }
  function costruisci(L){
    box.innerHTML = '';
    var mappa = L.map(box, {center: opz.centro || CENTRO_MARSALA, zoom: opz.zoom || 13, scrollWheelZoom:false, touchZoom:true, dragging:true, tap:true,
                            bounceAtZoomLimits:false, zoomSnap:0.5, wheelPxPerZoomLevel:90, preferCanvas:true});
    mappa.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: opz.maxZoom || 19, referrerPolicy:'strict-origin-when-cross-origin',
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(mappa);
    /* rotellina e pinch del trackpad solo dopo un tocco sulla mappa: altrimenti bloccano lo scorrimento della pagina */
    var sugg = document.createElement('div'); sugg.className = 'mrs-mappa-sugg via'; sugg.setAttribute('aria-hidden', 'true'); box.appendChild(sugg);
    /* messaggi brevi (posizione e altro): la stessa nuvoletta, letta anche dai lettori di schermo */
    var msg = document.createElement('p'); msg.className = 'mrs-mappa-sugg via'; msg.setAttribute('role', 'status'); box.appendChild(msg);
    var timerMsg = null;
    function avvisa(t){ sugg.classList.add('via'); msg.textContent = t; msg.classList.remove('via'); clearTimeout(timerMsg); timerMsg = setTimeout(function(){ msg.classList.add('via'); }, 4500); }
    var rotella = false, timer = null;
    function suggerisci(t){ sugg.textContent = t; sugg.classList.remove('via'); clearTimeout(timer); timer = setTimeout(function(){ sugg.classList.add('via'); }, 1800); }
    function attiva(){ if (!rotella){ mappa.scrollWheelZoom.enable(); rotella = true; } sugg.classList.add('via'); }
    function disattiva(){ if (rotella){ mappa.scrollWheelZoom.disable(); rotella = false; } }
    mappa.on('click focus', attiva); mappa.on('mouseout blur', disattiva);
    box.addEventListener('wheel', function(e){
      if (rotella) return;
      if (e.ctrlKey){ e.preventDefault(); attiva(); return; }
      if (Math.abs(e.deltaY) > 2) suggerisci('Tocca la mappa per ingrandire con la rotellina');
    }, {passive:false, capture:true});

    var strato = L.featureGroup().addTo(mappa), marcatori = [], scelto = null;
    var ctx = {L:L, mappa:mappa, strato:strato, marcatori:marcatori, avvisa:avvisa};
    ctx.puntoScelto = function(i){
      marcatori.forEach(function(m, j){ var el = m.getElement && m.getElement(); var pin = el && el.querySelector('.mrs-pin'); if (pin) pin.classList.toggle('scelto', i === j); });
      scelto = i;
      if (i != null && marcatori[i]){ marcatori[i].openPopup(); mappa.panTo(marcatori[i].getLatLng()); }
    };
    (opz.punti || []).forEach(function(p, i){
      var m = L.marker([p.lat, p.lon], {icon: MRS.pin({colore:p.colore, testo:p.testo != null ? p.testo : (p.punto ? '' : String(i + 1)), punto:p.punto, titolo:p.nome}), keyboard:true, title:p.nome || ''});
      if (p.html || p.nome) m.bindPopup('<p><strong>' + MRS.esc(p.nome || '') + '</strong></p>' + (p.html || ''), {maxWidth:280});
      m.on('click', function(){ ctx.puntoScelto(i); });
      m.addTo(strato); marcatori.push(m);
    });
    if (opz.linee){
      var blu = MRS.colore('blu') || BLU;
      ctx.linee = L.geoJSON(opz.linee, {style: opz.stile || function(){ return {color:blu, weight:5, opacity:.85}; },
        onEachFeature: function(f, layer){ var n = f.properties && (f.properties.nome || f.properties.name); if (n) layer.bindTooltip(MRS.esc(n), {sticky:true}); if (opz.suLinea) layer.on('click', function(){ opz.suLinea(f, layer); }); }}).addTo(strato);
    }
    if (opz.adatta !== false && strato.getLayers().length){
      var b = strato.getBounds(); if (b.isValid()) mappa.fitBounds(b, {padding:[28, 28], maxZoom: opz.maxZoomAdatta || 16});
    }
    if (opz.posizione !== false) ctx.posizione = MRS.posizione(ctx, {avvisa:avvisa,
      suPosizione:opz.suPosizione ? function(p, a, l){ return opz.suPosizione(ctx, p, a, l); } : null,
      suSpenta:opz.suPosizioneSpenta ? function(){ opz.suPosizioneSpenta(ctx); } : null});
    ctl.ctx = ctx;
    if (opz.pronto) opz.pronto(ctx);
    return ctx;
  }
  function avvia(){
    if (avviata) return ctl._promessa;
    avviata = true;
    if (attesaIO){ attesaIO.disconnect(); attesaIO = null; }
    ctl._promessa = MRS.leaflet().then(costruisci).catch(function(e){ fallimento(); throw e; });
    return ctl._promessa;
  }
  ctl.apri = avvia;
  ctl.quando = function(f){ if (ctl.ctx){ f(ctl.ctx); return Promise.resolve(ctl.ctx); } return avvia().then(function(c){ f(c); return c; }); };
  ctl.mostra = function(i){ box.scrollIntoView({behavior:'smooth', block:'center'}); return ctl.quando(function(c){ c.puntoScelto(i); }); };
  if (opz.quando === 'subito') avvia();
  else if ('IntersectionObserver' in window){
    attesaIO = new IntersectionObserver(function(voci){ voci.forEach(function(v){ if (v.isIntersecting) avvia(); }); }, {rootMargin:'240px 0px'});
    attesaIO.observe(box);
  } else avvia();
  return ctl;
};

/* ---------- Comportamenti comuni, al caricamento ---------- */
function avviaComuni(){
  var r = radice(); if (!r || r.getAttribute('data-mrs-avviato')) return;
  r.setAttribute('data-mrs-avviato', MRS.versione);
  /* Avvisi a tempo: data-dal / data-fino in formato AAAA-MM-GG, estremi inclusi */
  var oggi = MRS.oggi();
  Array.prototype.forEach.call(r.querySelectorAll('[data-fino],[data-dal]'), function(el){
    var dal = el.getAttribute('data-dal'), fino = el.getAttribute('data-fino');
    if ((fino && oggi > fino) || (dal && oggi < dal)) el.parentNode.removeChild(el);
    else el.hidden = false;
  });
  r.addEventListener('click', function(e){
    var c = e.target.closest ? e.target.closest('button[data-copia]') : null;
    /* Pulsanti «Copia il testo» */
    if (c && r.contains(c)){
      var da = document.getElementById(c.getAttribute('data-copia')); if (!da) return;
      var stato = document.getElementById(c.getAttribute('data-copia-stato') || '');
      MRS.copia(da.textContent.replace(/\s+/g, ' ').trim()).then(function(ok){
        if (stato) stato.textContent = ok ? 'Testo copiato.' : 'Non è stato possibile copiare: seleziona il testo e copialo a mano.';
      });
      return;
    }
    /* Pulsanti «Vedi sulla mappa»: data-mappa-punto = numero del segnaposto, data-mappa-canvas = id della mappa (se ce n'è più d'una) */
    var vm = e.target.closest ? e.target.closest('[data-mappa-punto]') : null;
    if (vm && r.contains(vm)){
      var idm = vm.getAttribute('data-mappa-canvas'), cm = idm ? MRS._mappe[idm] : MRS._mappe[Object.keys(MRS._mappe)[0]];
      if (cm){ e.preventDefault(); cm.mostra(+vm.getAttribute('data-mappa-punto')); }
      return;
    }
    /* Pulsanti mostra / nascondi e apertura delle mappe chiuse */
    var b = e.target.closest ? e.target.closest('button[data-apri],button[data-mappa-apri]') : null;
    if (!b || !r.contains(b)) return;
    var t = document.getElementById(b.getAttribute('aria-controls') || b.getAttribute('data-mappa-apri'));
    if (!t) return;
    var on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', on ? 'true' : 'false');
    t.hidden = !on;
    /* il testo del pulsante: data-apri (se manca, quello iniziale) e data-chiudi */
    var apri = b.getAttribute('data-apri'); if (!apri){ apri = b.textContent.trim(); b.setAttribute('data-apri', apri); }
    b.textContent = on ? (b.getAttribute('data-chiudi') || 'Nascondi') : apri;
    if (on){
      Array.prototype.forEach.call(t.querySelectorAll('.mrs-mappa-canvas'), function(c2){
        var m = MRS._mappe[c2.id]; if (!m) return;
        if (m.ctx) setTimeout(function(){ m.ctx.mappa.invalidateSize(); }, 50); else m.apri();
      });
    }
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avviaComuni); else avviaComuni();
})();
