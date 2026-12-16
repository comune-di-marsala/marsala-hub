# -*- coding: utf-8 -*-
"""Kiosk e pagine esterne: versioni delle pagine del progetto per siti che non sono Municipium.

Si generano da dist/ a ogni `npm run build` (costruisci.py chiama genera() alla fine), così restano allineate
ai contenuti della pagina di partenza: non si modificano a mano. Il risultato va in dist/esterne/.

DigiKiosk (totem touchscreen su WordPress/Elementor): stessa pagina, con
  - lo stile del kit e della pagina più l'adattamento esterne/digikiosk/digikiosk.css (colori amaranto del totem,
    caratteri di sistema, isolamento dal tema, spazio per l'intestazione fissa e la barra in basso);
  - stile e script scritti in base64 e aggiunti dallo script, perché l'editor di WordPress altera <style> e <script>;
    se lo stile c'è già (pagina incollata due volte) lo sostituisce invece di aggiungerne un altro;
  - sempre in modo totem (TOTEM=true) e, a ogni cambio di vista, la pagina allineata sotto l'intestazione fissa
    del totem invece che in cima alla finestra. L'altezza dell'intestazione si misura sulla pagina (141 px sul sito
    il 14/12/2026), con almeno 118 px.
"""
import base64, os, re

QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.dirname(QUI)
DIST = os.path.join(RADICE, "dist")

def _leggi(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

def _scrivi(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        f.write(t)

def _b64(t):
    return base64.b64encode(t.encode("utf-8")).decode("ascii")

def _sostituisci(t, vecchio, nuovo, volte, cosa):
    n = t.count(vecchio)
    if n != volte:
        raise SystemExit("esterne: %s, trovato %d volte invece di %d. La pagina di partenza è cambiata: aggiorna strumenti/esterne.py" % (cosa, n, volte))
    return t.replace(vecchio, nuovo)

def parti(html):
    """Divide una pagina di dist/ in: riga di apertura, stili, script, corpo (tutto il resto, nell'ordine)."""
    righe = html.split("\n")
    stili, script, corpo, blocco, dentro = [], [], [], [], None
    for r in righe[1:]:
        if dentro:
            if r == "</" + dentro + ">":
                (stili if dentro == "style" else script).append("\n".join(blocco)); dentro, blocco = None, []
            else:
                blocco.append(r)
        elif r in ("<style>", "<script>"):
            dentro = r[1:-1]
        else:
            corpo.append(r)
    if dentro:
        raise SystemExit("esterne: blocco <%s> non chiuso" % dentro)
    return righe[0], stili, script, "\n".join(corpo).strip("\n")

ALLINEA = """function margineTestata(){
 var m=118,x=[window.innerWidth*0.1,window.innerWidth*0.5,window.innerWidth*0.9];
 for(var i=0;i<x.length;i++){
  for(var e=document.elementFromPoint(x[i],1);e&&e!==document.body&&e!==document.documentElement;e=e.parentElement){
   var p=getComputedStyle(e).position;
   if(p==="fixed"||p==="sticky"){var b=e.getBoundingClientRect().bottom;if(b>0&&b<window.innerHeight/2)m=Math.max(m,Math.ceil(b)+12);break}
  }
 }
 return m;
}
function allineaSottoTestata(){
 var rect=radice.getBoundingClientRect();
 var margine=margineTestata();
 if(rect.top<margine){
  var destinazione=Math.max(0,window.pageYOffset+rect.top-margine);
  window.scrollTo({top:destinazione,behavior:"instant"});
 }
}
"""
SCROLL = 'var r=radice.getBoundingClientRect();if(r.top<0)radice.scrollIntoView({block:"start"})'

def digikiosk_uffici_municipio():
    apertura, stili, script, corpo = parti(_leggi(os.path.join(DIST, "uffici-municipio.html")))
    if len(stili) != 2 or len(script) != 2:
        raise SystemExit("esterne: uffici-municipio.html ha %d stili e %d script (attesi 2 e 2)" % (len(stili), len(script)))
    css = stili[0] + "\n" + stili[1] + "\n\n\n" + _leggi(os.path.join(RADICE, "esterne", "digikiosk", "digikiosk.css")).rstrip("\n") + "\n"
    js_kit, js = script[0] + "\n", script[1] + "\n"
    js = _sostituisci(js, 'var TOTEM=/[?&]totem=1/.test(location.search)||location.hash==="#totem";', "var TOTEM=true;", 1, "modo totem")
    js = _sostituisci(js, SCROLL + ";", "allineaSottoTestata();", 2, "allineamento dopo il cambio di vista")
    js = _sostituisci(js, "else{" + SCROLL + "}", "else{allineaSottoTestata()}", 1, "allineamento al ritorno all'inizio")
    js = _sostituisci(js, "\nfunction mostra(v){", "\n" + ALLINEA + "function mostra(v){", 1, "posto della funzione di allineamento")
    corpo = _sostituisci(corpo, '<div id="tt-vista" aria-live="polite"></div>',
        '<div id="tt-vista" aria-live="polite"><p class="mrs-avviso mrs-avviso--info">Per visualizzare la mappa interattiva è necessario che JavaScript sia attivo.</p></div>', 1, "riquadro della vista")
    if not corpo.endswith("</div>"):
        raise SystemExit("esterne: il corpo di uffici-municipio.html non finisce con </div>")
    stile = ('(function(){var bytes=Uint8Array.from(atob("' + _b64(css) + '"),function(c){return c.charCodeAt(0)});'
             'var style=document.getElementById("mrs-digikiosk-style");if(!style){style=document.createElement("style");style.id="mrs-digikiosk-style";document.head.appendChild(style)}'
             'style.textContent=new TextDecoder("utf-8").decode(bytes)})();')
    def esegui(t):
        return ('(function(){var el=document.createElement("script");el.textContent=new TextDecoder("utf-8").decode(Uint8Array.from(atob("'
                + _b64(t) + '"),function(c){return c.charCodeAt(0)}));document.body.appendChild(el)})();')
    return "\n".join([apertura, "<script>", stile, "</script>", "", "<script>", esegui(js_kit), "</script>", "", "", "", "",
                      corpo, "", "<script>", esegui(js), "</script>", ""])

# nome del file in dist/esterne/ · pagina di partenza in dist/ · funzione che la genera
ESTERNE = [
    ("digikiosk-uffici-municipio.html", "uffici-municipio.html", digikiosk_uffici_municipio),
]

def genera(filtro=""):
    for nome, origine, fai in ESTERNE:
        if filtro and filtro not in origine and filtro not in nome:
            continue
        t = fai()
        _scrivi(os.path.join(DIST, "esterne", nome), t)
        print("%-32s %7d byte" % ("esterne/" + nome, len(t.encode("utf-8"))))

if __name__ == "__main__":
    import sys
    genera(sys.argv[1] if len(sys.argv) > 1 else "")
