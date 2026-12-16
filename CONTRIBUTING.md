# Contribuire a Marsala Hub

Grazie per l'aiuto. Questo repository contiene le pagine di servizio che il Comune di Marsala pubblica sul suo sito: ogni correzione arriva ai cittadini che le usano.

## Segnalare un errore

Un orario sbagliato, un link che non funziona, un testo poco chiaro, una pagina che non si legge bene sul telefono: apri una **issue** con

- la pagina (il nome o l'indirizzo sul sito);
- che cosa c'è scritto e che cosa dovrebbe esserci;
- se puoi, la fonte del dato corretto (un atto, un avviso, una pagina ufficiale).

Se non usi GitHub, scrivi all'URP: [urp@comune.marsala.tp.it](mailto:urp@comune.marsala.tp.it).

**Non è il posto per i problemi in città** (rifiuti abbandonati, buche, illuminazione): per quelli c'è la [segnalazione su Municipium](https://www.comune.marsala.tp.it/it/new-issue), anche dall'app.

**Non scrivere dati personali** nelle issue: nomi, indirizzi privati, targhe, numeri di pratica.

## Proporre una modifica

1. Fai un fork e lavora su un ramo.
2. Modifica i sorgenti in `pagine/`, `kit/`, `sistema/` o `docs/`. La cartella `dist/` non è nel repository: si crea con `python3 strumenti/costruisci.py`.
3. Rigenera e prova:
   ```bash
   python3 strumenti/costruisci.py
   npm test
   ```
4. Apri una pull request che spiega che cosa cambia e perché, con la fonte dei dati nuovi.

Le regole che la revisione controlla:

- **Dati con fonte.** Ogni numero, orario o indirizzo viene da una fonte ufficiale, collegata in fondo alla pagina. Un dato che manca non si inventa: si scrive che manca e a quale ufficio chiederlo.
- **Niente dati personali.** Segnalazioni e simili solo come numeri per zona, categoria e periodo.
- **Solo il kit.** Classi e funzioni del kit MRS, colori solo con `var(--mrs-*)`: niente colori o stili nuovi nelle singole pagine.
- **Accessibilità.** Contrasto almeno 4,5:1, niente testo sotto i 14 px, comandi alti almeno 44 px, tutto raggiungibile da tastiera; le prove a 390 e 1280 px devono passare.
- **Scrittura.** Si scrive con il tu, frasi brevi, date come «23 novembre 2026», orari come «8:30–13:00», telefoni come «+39 0923 993111».

Il dettaglio è in [docs/design-system.md](docs/design-system.md), [docs/kit-mrs.md](docs/kit-mrs.md) e [docs/sviluppo.md](docs/sviluppo.md).

## Dopo l'approvazione

Le pagine sul sito le pubblica solo il Comune: una modifica accettata qui arriva ai cittadini quando la pagina viene reincollata su Municipium.

## Licenza dei contributi

Proponendo una modifica accetti che il codice sia rilasciato con la licenza [EUPL-1.2](LICENSE) e la documentazione con la licenza [CC BY 4.0](LICENSES/CC-BY-4.0.txt), come il resto del repository.
