# Pubblicare una pagina su Municipium

Le pagine non si pubblicano da questo repository: il file pronto si incolla nella pagina di Municipium, il sistema con cui è fatto comune.marsala.tp.it.

## 1. Prepara il file

```bash
python3 strumenti/costruisci.py      # rigenera dist/, dist/MUNICIPIUM.md e docs/token.md
npm test                             # prova le pagine a 1280 e 390 px
```

Il file da incollare è `dist/<nome>.html`. Non va modificato a mano: ogni modifica si fa in `pagine/`, `kit/`, `comuni/` o `sistema/` e poi si rigenera.

## 2. Compila i campi di Municipium

Per ogni pagina, `dist/MUNICIPIUM.md` riporta che cosa scrivere:

- **Titolo**: quello della scheda.
- **Descrizione**: la frase che Municipium mostra sotto il titolo e usa come anteprima quando la pagina si condivide. Non sta nell'HTML: va scritta solo qui.
- **Argomento**: uno di quelli dell'elenco ufficiale del sito (comune.marsala.tp.it/it/topics). «Rifiuti», «Dati aperti», «Partecipazione» e «Viabilità» non esistono: le schede indicano quelli giusti e un'alternativa.

## 3. Incolla l'HTML

1. Apri `dist/<nome>.html` con un editor di testo, seleziona tutto e copia.
2. Nella pagina di Municipium incolla il testo nel contenuto, in modalità HTML (codice sorgente), sostituendo tutto quello che c'era.
3. Salva.

Il file contiene già stile e funzioni del kit: non servono altri file. Le pagine più grandi (il trasporto pubblico supera i 400 KB, perché contiene orari e percorsi) vanno incollate intere: se l'editor le taglia, la pagina non funziona.

## 4. Controlla la pagina

- Le pagine in anteprima si aprono aggiungendo `?force_preview=true` all'indirizzo.
- Aprila dal telefono e dal computer: la mappa deve caricarsi e «La mia posizione» deve chiedere il permesso al primo tocco.
- Prova la ricerca con un nome noto (una via, una contrada, una pratica).
- Nel trasporto pubblico controlla che i bus in tempo reale compaiano.

## 5. Dopo la pubblicazione

- Se la pagina era in prova nel Marsala Hub, cambia il suo servizio da «in prova» a pubblico (`p` da 1 a 0 in `SERVIZI` di `pagine/marsala-hub.html`), rigenera e reincolla anche il Hub.
- Se l'indirizzo della pagina è nuovo o è cambiato, aggiornalo nell'elenco `LINK` di `strumenti/costruisci.py`: tutte le pagine che la collegano si aggiornano alla prossima costruzione (e vanno reincollate).
- Aggiorna lo stato della pagina nel documento Google «Marsala Hub», con quello che manca o va verificato.

## Quando reincollare tutte le pagine

Il kit è copiato dentro ogni pagina. Se cambia il kit (`kit/` o `sistema/sistema.py`), cambiano tutte le pagine: vanno reincollate tutte, altrimenti sul sito convivono versioni diverse. La versione del kit di una pagina pubblicata si legge dalla console del browser con `MRS.versione`.
