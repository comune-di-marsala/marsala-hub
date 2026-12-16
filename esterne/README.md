# Kiosk e pagine esterne

Versioni delle pagine del progetto per siti che non sono Municipium, come il totem DigiKiosk del Municipio. Non hanno contenuti propri: si generano dalle pagine di `dist/` a ogni `python3 strumenti/costruisci.py`, quindi quando cambia la pagina di partenza cambiano anche loro. Il file pronto è in `dist/esterne/`: non si modifica a mano.

| File pronto | Pagina di partenza | Dove va |
|---|---|---|
| `dist/esterne/digikiosk-uffici-municipio.html` | `uffici-municipio.html` (Dove sono gli uffici del Municipio, [comune.marsala.tp.it/it/page/municipio](https://www.comune.marsala.tp.it/it/page/municipio)) | Totem DigiKiosk del Municipio (WordPress/Elementor) |

## Che cosa si modifica dove

| Voglio cambiare… | File |
|---|---|
| Un ufficio, un orario, un testo | la pagina di partenza in `pagine/`, come sempre: il kiosk segue |
| Colori, misure e adattamenti del totem | `esterne/digikiosk/digikiosk.css` |
| Come si monta la pagina esterna (modo totem, scorrimento, formato) | `strumenti/esterne.py` |
| Una pagina esterna nuova | elenco `ESTERNE` in `strumenti/esterne.py` |

Dopo ogni modifica: `python3 strumenti/costruisci.py`, poi `npm run prova:esterne` e `npm test`.

## DigiKiosk: Dove sono gli uffici del Municipio

È la stessa pagina di Municipium, con queste differenze:

- **Colori del totem.** Amaranto `#650b0c` al posto del blu del sito, caratteri di sistema al posto di Titillium Web, misure più grandi per il tocco. È l'eccezione alla regola «le pagine sembrano parte del sito», perché qui il sito è il totem.
- **Indipendente dal tema del totem.** Controllato sul sito il 14 dicembre 2026 (pagina «mappa-uffici»):
  - la pagina ha il suo fondo amaranto, lo stesso del totem (`#5b0909`), così i testi chiari restano leggibili anche in una sezione o in un'anteprima con un altro fondo;
  - margini di 24 px ai lati (14 px sotto i 760 px): prima titoli, orologio, schede e pianta toccavano i bordi dello schermo;
  - titoli, pulsanti ed elenchi usano il carattere della pagina: il tema dava «Encode Sans» ai titoli e «Work Sans» a pulsanti ed elenchi, più una spaziatura tra le lettere a tutto il testo.
- **Testi sul fondo amaranto leggibili.** Titoli («Quando», «Cosa puoi fare qui», «Telefono»), elenchi, note, fonti, l'etichetta in alto e «Torna all'inizio» erano grigi o scuri sull'amaranto (contrasto 1,2–2,2:1). Ora sono bianchi o rosa chiaro (almeno 4,5:1). Il piano scelto ha un bordo bianco, perché il suo fondo era uguale a quello della pagina. Dentro schede e riquadri chiari i colori non cambiano.
- **Sempre in modo totem**, senza `?totem=1`: punto «Sei qui», niente link che portano fuori, ritorno all'inizio dopo 90 secondi senza tocchi.
- **Intestazione fissa del totem.** A ogni cambio di vista la pagina si allinea sotto l'intestazione fissa, misurata sulla pagina (141 px sul sito il 14 dicembre 2026; prima era fissata a 118 px e il titolo poteva finirci sotto); in fondo resta spazio per la barra inferiore.
- **Formato.** Stile e script sono scritti in base64 e aggiunti dallo script, perché l'editor di WordPress altera `<style>` e `<script>` incollati. Se lo stile c'è già, per esempio con la pagina incollata due volte, lo sostituisce. Si incolla tutto il file al posto del codice che c'è ora, non accanto: con due copie nella stessa pagina la seconda non funziona.
- Se JavaScript non è attivo compare l'avviso «Per visualizzare la mappa interattiva è necessario che JavaScript sia attivo».

## Le prove

`npm run prova:esterne` apre ogni pagina esterna dentro un finto totem: fondo amaranto, intestazione fissa di 141 px, barra in basso e le regole del tema del totem che arrivano alla pagina (lette sul sito il 14 dicembre 2026). La prova si fa a 1080×1920 (totem), a 1024×768 e con un fondo bianco intorno, per l'inizio, una scheda, l'elenco degli uffici, un ufficio in un'altra sede, due porte (una in fondo all'elenco) e il primo piano. Controlla:

- che non ci siano errori JavaScript;
- che ogni testo visibile abbia contrasto almeno 4,5:1 con il suo fondo (3:1 per i testi grandi);
- che titoli, pulsanti ed elenchi abbiano il carattere della pagina e che non ci sia spaziatura in più tra le lettere;
- che nessun testo tocchi i bordi dello schermo (almeno 8 px);
- che dopo un cambio di vista il titolo non resti sotto l'intestazione fissa.

Le foto vanno nella cartella temporanea indicata alla fine (si cambia con `CARTELLA_FOTO`). Se la pagina di partenza cambia in un punto che `strumenti/esterne.py` sostituisce, la costruzione si ferma e dice quale: va aggiornato lo strumento.

I nomi del personale non vanno nelle pagine esterne, come in tutte le altre.
