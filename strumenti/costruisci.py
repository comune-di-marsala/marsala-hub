# -*- coding: utf-8 -*-
"""Genera le pagine pronte da incollare in Municipium (cartella dist/), il kit MRS (dist/kit/),
la scheda dei campi di Municipium (dist/MUNICIPIUM.md) e la tabella dei token (docs/token.md).

uso:  python3 strumenti/costruisci.py            tutte le pagine
      python3 strumenti/costruisci.py rifiuti    solo le pagine che contengono «rifiuti» nel nome del file

Ogni pagina in pagine/ è il corpo da incollare con dei segnaposti che qui si sostituiscono:
  @KIT@               stile e funzioni del kit, subito dopo l'apertura di <div id="mrs-pagina">
  @FONTI_COMUNI@      il registro delle fonti condiviso (comuni/fonti.js), per MRS.fonti()
  @LINK:nome@         l'indirizzo di un'altra pagina del sito (elenco LINK qui sotto): uno solo, uguale dappertutto
  @VERSIONE@ @DATA_TESTO@ @DATA_ISO@   versione del kit e data di generazione
  @CAMPIONI@ @CAMPIONI_TUTTI@ @FILE:nome@ @SPORTELLO@ @BASE@ @FILE_JSON@ @VERSIONE_TEMPLATE@   (media kit e guida del kit)
"""
import json, os, re, sys
QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.dirname(QUI)
sys.path.insert(0, os.path.join(RADICE, "sistema"))
import sistema as S

KIT = os.path.join(RADICE, "kit")
PAGINE = os.path.join(RADICE, "pagine")
DIST = os.path.join(RADICE, "dist")

def leggi(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

def scrivi(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        f.write(t)

SITO = "https://www.comune.marsala.tp.it/it/"
# Indirizzi delle pagine del sito usati nei collegamenti tra pagine: si cambiano solo qui.
# Le pagine ancora in anteprima su Municipium rispondono a questi indirizzi appena vengono pubblicate.
LINK = {
    "trasporto-pubblico": SITO + "page/413680",
    "rifiuti": SITO + "page/414618",
    "spazzamento": SITO + "page/414399",
    "sosta": SITO + "page/414858",
    "dove-si-fa": SITO + "page/414905",
    "uffici-municipio": SITO + "page/municipio",
    "contrade": SITO + "page/servizi-e-contrade",
    "mappa-della-citta": SITO + "page/marsala-digital-twin",
    "media-kit": SITO + "page/media-kit",
    "marsala-in-chiaro": SITO + "page/marsala-in-chiaro",
    "indicatori": SITO + "page/indicatori",
    "dati-aperti": SITO + "page/dati-aperti",
    "partecipazione": SITO + "page/partecipazione-incontri-e-spazi-di-confronto",
    # pagine di servizio del riordino: pubblicate su Municipium il 16/12/2026 (id 414416 e 415141-415146)
    "bandi": SITO + "page/414416",
    "albo-fornitori": SITO + "page/albo-fornitori",
    "disinfestazione": SITO + "page/disinfestazione-e-derattizzazione",
    "ncc": SITO + "page/taxi-e-noleggio-con-conducente-ncc",
    "imu": SITO + "page/imu",
    "tari": SITO + "page/tari",
    "carta-identita": SITO + "page/carta-d-identita",
    "orari-gtfs": SITO + "page/orari-del-trasporto-pubblico-locale",
    "segnalazione": SITO + "new-issue",
    "prenotazioni": SITO + "book",
    "uffici": SITO + "page/uffici",
    "luoghi": SITO + "point-of-interests",
    "portale-dati": "https://opendata.comune.marsala.tp.it/it/",
    "portale-partecipazione": "https://democraziapartecipata.comune.marsala.tp.it/",
}

IDENTITA = ["blu-istituzionale", "blu-stemma", "azzurro-scudo", "velatura", "rosso-lilibeo", "testo", "grigio", "linee", "bianco"]
WEB = ["blu", "blu-scuro", "blu-velatura"]
COMUNI = ["testo", "grigio", "linee", "bianco"]
STEMMA = ["blu-istituzionale", "blu-stemma", "azzurro-scudo", "velatura"]
STATO = ["verde", "verde-scuro", "verde-velatura", "ambra", "ambra-velatura", "rosso-velatura"]
SPAZI_KIT = ["spazio-4", "spazio-8", "spazio-12", "spazio-16", "spazio-24", "spazio-32", "spazio-40", "spazio-48"]

def radice(ds=False):
    """Blocco delle variabili del kit. ds=True: i valori puntano ai token del design system."""
    def c(n):
        return "var(--%s)" % n if ds else S.colore(n)
    def v(n, val):
        return "var(--%s)" % n if ds else val
    spazi = dict((n, val) for n, val, _ in S.SPAZI)
    dim = dict((n, val) for n, val, _ in S.DIMENSIONI)
    r = []
    r.append("  /* Blu del sito: gli stessi del tema di comune.marsala.tp.it, così la pagina sembra parte del sito */")
    r.append("  " + "".join("--mrs-%s:%s;" % (n, c(n)) for n in WEB))
    r.append("  /* Testo, grigi e fondo: gli stessi del template istituzionale e del media kit */")
    r.append("  " + "".join("--mrs-%s:%s;" % (n, c(n)) for n in COMUNI))
    r.append("  /* Colori di stato: verde = va bene / scelto, ambra = attenzione, rosso Lilibeo = errore o divieto */")
    r.append("  " + "".join("--mrs-%s:%s;" % (n, c(n)) for n in ["rosso-lilibeo"] + STATO))
    r.append("  /* Blu dello stemma: solo per grafiche e campioni (slide, documenti), mai per l'interfaccia della pagina */")
    r.append("  " + "".join("--mrs-%s:%s;" % (n, c(n)) for n in STEMMA))
    r.append("  /* Fuoco da tastiera: lo stesso anello del sito */")
    r.append("  --mrs-fuoco:%s;" % c("fuoco"))
    r.append("  /* Nomi della versione 1: restano validi e puntano ai colori qui sopra (--mrs-blu e --mrs-blu-scuro sono i blu del sito) */")
    al = ["--mrs-%s:var(--mrs-%s);" % (a, t) for a, t in S.ALIAS_KIT]
    r.append("  " + "".join(al[:5]))
    r.append("  " + "".join(al[5:10]))
    r.append("  " + "".join(al[10:]))
    r.append("  /* Spazi: multipli di 4 px, la scala del design system .italia */")
    r.append("  " + "".join("--mrs-%s:%s;" % (n, v(n, spazi[n])) for n in SPAZI_KIT))
    r.append("  --mrs-raggio:%s;--mrs-raggio-s:%s;--mrs-pillola:%s;" % (v("raggio", "4px"), v("raggio", "4px"), v("pillola", "22px")))
    r.append("  --mrs-tocco:%s;          /* altezza minima di ciò che si tocca */" % v("tocco", dim["tocco"]))
    r.append("  --mrs-ancora:%s;        /* spazio per la barra fissa del sito quando si salta a un #id */" % ("0px" if ds else dim["ancora"]))
    r.append("  --mrs-prosa:%s;          /* larghezza massima dei paragrafi: tutta la colonna */" % v("prosa", dim["prosa"]))
    r.append("  --mrs-pagina:%s;        /* larghezza massima della pagina */" % v("pagina", dim["pagina"]))
    r.append("  /* Caratteri: quelli che il sito carica già (design system .italia), nessun servizio esterno */")
    r.append("  --mrs-carattere:%s;" % ("var(--font-web)" if ds else S.FAMIGLIE["web"].replace(", ", ",")))
    r.append("  --mrs-carattere-codice:%s;" % ("var(--font-codice)" if ds else S.FAMIGLIE["codice"].replace(", ", ",")))
    return "\n".join(r)

def kit_css(ds=False):
    t = leggi(os.path.join(KIT, "mrs.src.css")).replace("@VERSIONE@", S.VERSIONE_KIT).replace("@RADICE@", radice(ds))
    assert "@" not in t.replace("@media", "").replace("@keyframes", ""), "segnaposto non sostituito nel CSS"
    return t

def kit_js():
    return leggi(os.path.join(KIT, "mrs.src.js")).replace("@VERSIONE@", S.VERSIONE_KIT).replace("@BLU@", S.colore("blu"))

# --- campioni di colore ---
RUOLO_BREVE = {
    "blu": "Link, pulsanti, chip attive, icone, filetti",
    "blu-scuro": "Titoli, numeri, intestazioni; «sopra» e «premuto»",
    "blu-velatura": "Fondo di box, indici e dettagli",
    "blu-istituzionale": "Titoli, numeri, intestazioni, riquadri messaggio",
    "blu-stemma": "Occhielli, icone, barre dei grafici",
    "azzurro-scudo": "Solo filetti e bordi decorativi",
    "velatura": "Fondo dei riquadri, righe alterne",
    "rosso-lilibeo": "Dati critici, errori, divieti",
    "testo": "Testo corrente",
    "grigio": "Didascalie, fonti, note",
    "linee": "Divisori e griglie",
    "bianco": "Fondo della pagina e delle schede",
    "verde": "Va bene, scelto, cosa fare",
    "verde-scuro": "Pulsante verde, stato «sopra»",
    "verde-velatura": "Fondo degli avvisi con la risposta",
    "ambra": "Attenzione, regole da rispettare",
    "ambra-velatura": "Fondo degli avvisi di attenzione",
    "rosso-velatura": "Fondo dei messaggi di errore",
}
NOME = dict((n, nome) for n, h, nome, *_ in S.COLORI)

def campione(n, variabile=False):
    h = S.colore(n)
    extra = '<span class="mrs-codice">--mrs-%s</span><br>' % n if variabile else ""
    return ('<li class="mrs-campione" style="--c:%s"><i></i><span><strong>%s</strong>%s<span class="mrs-codice">%s</span><br>%s</span></li>'
            % (h, NOME[n], extra, h, RUOLO_BREVE[n]))

BASE = "https://marsala-api.cloud.municipiumapp.it/s3/3885/allegati/"
FILE = {
    "patrocinio-verticale": "patrocinio-citta-di-marsala-verticale.png",
    "patrocinio-verticale-bianco": "patrocinio-citta-di-marsala-verticale-bianco.png",
    "patrocinio-orizzontale": "patrocinio-citta-di-marsala-orizzontale.png",
    "patrocinio-orizzontale-bianco": "patrocinio-citta-di-marsala-orizzontale-bianco.png",
    "stemma": "stemma-citta-di-marsala.png",
    "stemma-web": "stemma-citta-di-marsala-web.png",
    "zip": "media-kit-citta-di-marsala.zip",
    "anteprima-verticale": "anteprima-patrocinio-verticale.png",
    "anteprima-orizzontale": "anteprima-patrocinio-orizzontale.png",
    "anteprima-stemma": "anteprima-stemma.png",
}
SPORTELLO = "https://sportellotelematico.comune.marsala.tp.it/procedure%3As_italia%3Apatrocinio%3Bdomanda"

def file_json():
    righe = ['  "%s": "%s"' % (k, v) for k, v in FILE.items()]
    return "{\n" + ",\n".join(righe) + "\n}"

def kit_css_mappa():
    """Le regole del kit per mappe, pulsanti sopra la mappa, «sei qui», messaggi e avviso, senza #mrs-pagina:
    servono al widget degli autobus, che si disegna in uno Shadow DOM dove lo stile del kit non arriva.
    Le variabili --mrs-* invece arrivano (si ereditano da #mrs-pagina). Escono già pronte per una stringa JS."""
    righe = []
    for r in kit_css().splitlines():
        if r.startswith("#mrs-pagina :focus-visible") or r.startswith("#mrs-pagina [tabindex"):
            righe.append(r)
        elif re.search(r"mrs-mappa-(canvas|nota|sugg|btn|attesa|vuota)|mrs-io\b|mrs-cerca|\.leaflet-", r) and not r.startswith(" "):
            righe.append(r)
    css = "\n".join(righe).replace("#mrs-pagina ", "")
    return json.dumps(css, ensure_ascii=False)[1:-1].replace("</", "<\\/")

def blocco_kit():
    return "<style>\n" + kit_css() + "</style>\n<script>\n" + kit_js() + "</script>\n"

def pagina(nome):
    t = leggi(os.path.join(PAGINE, nome))
    t = t.replace("@KIT@", blocco_kit())
    if "@KIT_CSS_MAPPA@" in t:
        t = t.replace("@KIT_CSS_MAPPA@", kit_css_mappa())
    if "@PUNTI_VIE@" in t:
        t = t.replace("@PUNTI_VIE@", leggi(os.path.join(RADICE, "comuni", "punti_vie.js")).strip())
    if "@FONTI_COMUNI@" in t:
        t = t.replace("@FONTI_COMUNI@", leggi(os.path.join(RADICE, "comuni", "fonti.js")).strip())
    t = re.sub(r"@LINK:([a-z-]+)@", lambda m: LINK[m.group(1)], t)
    t = t.replace("@CAMPIONI@", "\n".join(campione(n) for n in IDENTITA[:8]))
    t = t.replace("@CAMPIONI_TUTTI@", "\n".join(campione(n, True) for n in WEB + COMUNI + ["rosso-lilibeo", "rosso-velatura", "verde", "verde-velatura", "ambra", "ambra-velatura"]))
    for k, v in FILE.items():
        t = t.replace("@FILE:%s@" % k, BASE + v)
    t = t.replace("@SPORTELLO@", SPORTELLO).replace("@BASE@", BASE).replace("@FILE_JSON@", file_json())
    t = t.replace("@VERSIONE_TEMPLATE@", S.VERSIONE_TEMPLATE).replace("@VERSIONE@", S.VERSIONE_KIT)
    t = t.replace("@DATA_ISO@", S.DATA_ISO).replace("@DATA_TESTO@", S.DATA_TESTO)
    # (i dati degli autobus, una riga generata, contengono percorsi codificati che somigliano a segnaposto: non contano)
    resto = re.findall(r"@[A-Z_]+(?::[a-z-]+)?@", re.sub(r"^var TPLRT_DATI = .*$", "", t, flags=re.M))
    assert not resto, "%s: segnaposto rimasti: %s" % (nome, resto[:5])
    # la descrizione iniziale non sta nell'HTML: si scrive nel campo «Descrizione» della pagina su Municipium (municipium.json)
    assert 'class="mrs-lead"' not in t, "%s: la descrizione va su Municipium, non nell'HTML" % nome
    return t

def scheda_municipium():
    """dist/MUNICIPIUM.md: per ogni pagina titolo, indirizzo, descrizione e argomento da impostare su Municipium."""
    import json
    dati = json.loads(leggi(os.path.join(PAGINE, "municipium.json")))
    r = ["# Da impostare su Municipium", "",
         "Per ogni pagina: titolo, descrizione (il campo che Municipium mostra prima dell'HTML e usa come anteprima nelle condivisioni)",
         "e argomento. L'HTML da incollare è il file con lo stesso nome in questa cartella.", ""]
    for nome in sorted(dati):
        d = dati[nome]
        assert os.path.exists(os.path.join(PAGINE, nome)), "municipium.json: %s non esiste in pagine/" % nome
        assert d["descrizione"] and len(d["descrizione"]) <= 200, "%s: descrizione mancante o più lunga di 200 caratteri" % nome
        r += ["## " + d["titolo"], "",
              "- File: `%s`" % nome,
              "- Indirizzo: " + (LINK[d["indirizzo"]] if d.get("indirizzo") else "da decidere alla pubblicazione"),
              "- Descrizione: " + d["descrizione"],
              "- Argomento: " + d["argomento"] + (" (in alternativa: %s)" % d["alternativa"] if d.get("alternativa") else "")]
        # pagine con dati da completare: riquadri «Da acquisire» (data-bozza, nascosti con hidden) e BOZZA
        t = leggi(os.path.join(PAGINE, nome))
        fuori = re.sub(r"<script>.*?</script>", "", t, flags=re.S)
        n = fuori.count("data-bozza") + t.count('acq:"') + t.count('DA_ACQUISIRE = "')
        if "var BOZZA = true" in t or "data-bozza>" in t:
            r += ["- **Bozza**: %d dati da acquisire o verificare (riquadri ambra «Da acquisire» visibili). Prima di pubblicare: completarli, oppure nascondere i riquadri (`data-bozza hidden`) e mettere `BOZZA = false`." % n]
        elif n:
            r += ["- **Da completare**: %d dati da acquisire o verificare (riquadri «Da acquisire» nascosti in pagina). Quando un dato arriva: scriverlo e togliere il riquadro." % n]
        r += [""]
    mancanti = [n for n in os.listdir(PAGINE) if n.endswith(".html") and n not in dati]
    assert not mancanti, "pagine senza scheda in municipium.json: %s" % mancanti
    return "\n".join(r)

def md(t):
    return str(t).replace("|", "\\|")

def documento_token():
    """docs/token.md: tutti i valori del design system, letti da sistema/sistema.py (non si scrive a mano)."""
    def dove(n):
        if n in WEB: return "web"
        if n in STEMMA: return "documenti, slide, grafiche"
        if n.startswith("tricolore"): return "slide (solo il filetto)"
        if n == "fuoco": return "web"
        if n == "verde-scuro": return "web"
        return "dappertutto"
    r = ["# Token del design system", "",
         "<!-- File generato da strumenti/costruisci.py a partire da sistema/sistema.py: non modificarlo a mano. -->", "",
         "Kit MRS %s · template istituzionale %s · %s. Sul web ogni token si usa come variabile `--mrs-<nome>` (per esempio `var(--mrs-blu)`); "
         "nel template PowerPoint i colori con uno slot stanno nel tema del file." % (S.VERSIONE_KIT, S.VERSIONE_TEMPLATE, S.DATA_TESTO), "",
         "## Colori", "", "| Token | Valore | Nome | Dove | Slot PowerPoint | Uso |", "|---|---|---|---|---|---|"]
    for n, h, nome, uso, slot in S.COLORI:
        r.append("| `%s` | `%s` | %s | %s | %s | %s |" % (n, h, md(nome), dove(n), "—" if slot in ("none", "custom") else "`%s`" % slot, md(uso)))
    r += ["", "### Nomi della versione 1 (restano validi nel kit)", "", "| Nome v1 | Punta a |", "|---|---|"]
    r += ["| `--mrs-%s` | `--mrs-%s` |" % (a, t) for a, t in S.ALIAS_KIT]
    for titolo, righe in (("Spazi", S.SPAZI), ("Raggi", S.RAGGI), ("Dimensioni", S.DIMENSIONI), ("Ombre", S.OMBRE)):
        r += ["", "## " + titolo, "", "| Token | Valore | Uso |", "|---|---|---|"]
        r += ["| `%s` | `%s` | %s |" % (n, md(v), md(u)) for n, v, u in righe]
    r += ["", "## Caratteri", "", "| Famiglia | Valore |", "|---|---|"]
    r += ["| `%s` | `%s` |" % (k, v) for k, v in S.FAMIGLIE.items()]
    for gruppo, fam, stili in S.TIPI:
        r += ["", "### " + gruppo, "", "| Stile | Misura | Interlinea | Peso | Uso |", "|---|---|---|---|---|"]
        for t in stili:
            r.append("| `%s` | %s | %s | %s | %s |" % (t["name"], t["fontSize"], t["lineHeight"], t["fontWeight"], md(t["usage"])))
    return "\n".join(r) + "\n"

if __name__ == "__main__":
    filtro = sys.argv[1] if len(sys.argv) > 1 else ""
    scrivi(os.path.join(DIST, "kit", "mrs.css"), kit_css())
    scrivi(os.path.join(DIST, "kit", "mrs.js"), kit_js())
    for n in sorted(os.listdir(PAGINE)):
        if not n.endswith(".html") or filtro not in n:
            continue
        t = pagina(n)
        scrivi(os.path.join(DIST, n), t)
        print("%-32s %7d byte" % (n, len(t.encode("utf-8"))))
    # kiosk e pagine esterne: si rifanno dalle pagine appena generate (strumenti/esterne.py)
    import esterne
    esterne.genera(filtro)
    if not filtro:
        scrivi(os.path.join(DIST, "MUNICIPIUM.md"), scheda_municipium())
        scrivi(os.path.join(RADICE, "docs", "token.md"), documento_token())
