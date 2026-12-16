# -*- coding: utf-8 -*-
"""Sistema di design della Città di Marsala — UNICA FONTE dei valori.
Da qui strumenti/costruisci.py genera il blocco delle variabili del kit MRS (dist/kit/mrs.css e ogni pagina),
i campioni di colore della guida del kit e la tabella docs/token.md.
Gli stessi valori sono nel tema del template PowerPoint istituzionale, che non è in questo repository:
se cambi un valore qui, va cambiato anche lì (vedi docs/design-system.md, «Quando cambia qualcosa»)."""

VERSIONE_KIT = "2.3"
VERSIONE_TEMPLATE = "1.2"
DATA_ISO = "2026-11-23"
DATA_TESTO = "23 novembre 2026"
MESE_TESTO = "Novembre 2026"

# nome, hex, nome leggibile, uso, slot nel tema PowerPoint.
# Due famiglie di blu: sul sito quelli del tema di comune.marsala.tp.it (blu, blu-scuro, blu-velatura),
# nei documenti, nelle slide e nelle grafiche quelli dello stemma. Tutti gli altri colori valgono dappertutto.
COLORI = [
    ("blu", "#00529E", "Blu del sito",
     "Solo sul web. È il blu della testata di comune.marsala.tp.it: link, pulsanti pieni, chip attive, icone, filetto sotto i titoli di sezione, segnaposti delle mappe. Su bianco 7,8:1, su blu-velatura 7,0:1; testo bianco sopra 7,8:1.", "none"),
    ("blu-scuro", "#00396E", "Blu del sito, scuro",
     "Solo sul web. È il blu della barra alta, dei pulsanti e delle chip del sito: titoli, numeri chiave, intestazioni di tabella, stato «sopra» e «premuto» di link e pulsanti. Su bianco 11,6:1, su blu-velatura 10,5:1; testo bianco sopra 11,6:1.", "none"),
    ("blu-velatura", "#EEF4FB", "Blu del sito, velatura",
     "Solo sul web: fondo di box, indici, dettagli, codici e righe su cui si passa. Ci si scrive con testo, grigio, blu, blu-scuro, verde e rosso-lilibeo (tutti sopra 5:1).", "none"),
    ("blu-istituzionale", "#1E2A5E", "Blu istituzionale",
     "Documenti, slide e grafiche: titoli, numeri chiave, intestazioni di tabella, riquadri messaggio. Sul web non si usa per l'interfaccia: lì vale blu-scuro. Testo bianco sopra: 13,6:1. Su bianco 13,6:1, su velatura 11,9:1.", "dk2"),
    ("blu-stemma", "#3F4FA0", "Blu stemma",
     "Documenti, slide e grafiche: occhielli, icone, barre dei grafici, link nei documenti. Sul web non si usa per l'interfaccia: lì vale blu. Su bianco 7,4:1, su velatura 6,5:1; testo bianco sopra 7,4:1.", "accent1"),
    ("azzurro-scudo", "#949DCB", "Azzurro scudo",
     "Documenti, slide e grafiche: solo filetti e bordi decorativi, e seconda serie nei grafici con l'etichetta scritta accanto. Mai per testo su fondo chiaro (2,6:1); come testo va solo su blu-istituzionale (5,1:1).", "accent3"),
    ("velatura", "#EEF0F8", "Velatura",
     "Documenti, slide e grafiche: fondo di riquadri e righe alterne delle tabelle. Sul web il fondo è blu-velatura. Ci si scrive sopra con testo, grigio, blu-stemma, blu-istituzionale, verde e rosso-lilibeo (tutti sopra 4,5:1).", "lt2"),
    ("rosso-lilibeo", "#B23A26", "Rosso Lilibeo",
     "Dati critici (al massimo due per slide), errori, «cosa non fare». Sempre insieme a una parola o a un segno, mai da solo. Su bianco 6,0:1, su velatura 5,2:1, su rosso-velatura 5,2:1.", "accent6"),
    ("testo", "#23262F", "Testo",
     "Testo corrente su bianco (15,1:1), velatura, verde-velatura, ambra-velatura e rosso-velatura (tutti sopra 13:1).", "dk1"),
    ("grigio", "#5E6472", "Grigio",
     "Didascalie, fonti, note, piè di pagina, etichette; bordo dei campi e delle chip (i controlli vogliono 3:1). Su bianco 5,9:1, su velatura 5,2:1.", "accent2"),
    ("linee", "#D6D9E3", "Linee",
     "Divisori, griglie e bordi di schede e riquadri: solo decorativi (1,4:1 su bianco). Il bordo di un controllo è grigio.", "custom"),
    ("bianco", "#FFFFFF", "Bianco",
     "Fondo della pagina e delle schede; testo sui blu pieni, su verde, ambra e rosso-lilibeo.", "lt1"),
    ("verde", "#1F6F6A", "Verde",
     "Esito positivo: «va bene», «scelto», «stanotte», «cosa fare». Sempre con una parola o un segno. Su bianco 5,9:1, su verde-velatura 5,1:1; testo bianco sopra 5,9:1.", "accent4"),
    ("verde-scuro", "#17575C", "Verde scuro",
     "Solo lo stato «sopra» dei pulsanti verdi sul web. Testo bianco sopra: 8,2:1.", "none"),
    ("verde-velatura", "#E6F1F0", "Verde, velatura",
     "Fondo degli avvisi con la risposta («Cosa esporre», «la sede più vicina») e della riga di oggi.", "custom"),
    ("ambra", "#995C00", "Ambra",
     "Attenzione, regole da rispettare, corse scolastiche. È l'arancio 8 del design system .italia. Su bianco 5,4:1, su ambra-velatura 4,9:1; testo bianco sopra 5,4:1.", "accent5"),
    ("ambra-velatura", "#FBF3E2", "Ambra, velatura",
     "Fondo degli avvisi di attenzione.", "custom"),
    ("rosso-velatura", "#FBECE9", "Rosso, velatura",
     "Fondo dei messaggi di errore e delle schede «cosa non fare».", "custom"),
    ("fuoco", "#000000", "Fuoco",
     "Anello del fuoco da tastiera sul web: 3 px neri più 3 px bianchi all'esterno, come nel sito (Bootstrap Italia). Si vede su ogni fondo.", "none"),
    ("tricolore-verde", "#008C45", "Tricolore, verde",
     "Solo il filetto tricolore in copertina e in chiusura. Mai per testo o stati.", "custom"),
    ("tricolore-bianco", "#F4F5F0", "Tricolore, bianco",
     "Solo il filetto tricolore, con un bordo sottile in linee.", "custom"),
    ("tricolore-rosso", "#CD212A", "Tricolore, rosso",
     "Solo il filetto tricolore. Il rosso dei dati critici è rosso-lilibeo.", "custom"),
]

# nomi della v1 del kit che restano validi: alias -> token
ALIAS_KIT = [
    ("blu-bg", "blu-velatura"),
    ("info", "blu"), ("info-bg", "blu-velatura"),
    ("inchiostro", "testo"), ("ardesia", "grigio"), ("bordo", "linee"), ("riga", "linee"), ("fondo", "blu-velatura"),
    ("rosso", "rosso-lilibeo"), ("verde-bg", "verde-velatura"), ("ambra-bg", "ambra-velatura"), ("rosso-bg", "rosso-velatura"),
]

SPAZI = [
    ("spazio-4", "4px", "Tra un'icona o un pallino e il suo testo; passo base del ritmo verticale (.italia spacing.xxs)."),
    ("spazio-8", "8px", "Tra chip, pulsanti e tag vicini; tra un titolo e il suo testo (.italia spacing.xs)."),
    ("spazio-12", "12px", "Interno di righe e celle; è il mezzo passo che serve ai componenti compatti del kit."),
    ("spazio-16", "16px", "Interno di box, schede e avvisi; distanza tra blocchi dello stesso gruppo (.italia spacing.s)."),
    ("spazio-24", "24px", "Sopra un sottotitolo; tra gruppi di contenuto (.italia spacing.m)."),
    ("spazio-32", "32px", ".italia spacing.l: tra parti diverse di una sezione."),
    ("spazio-40", "40px", "Sopra un titolo di sezione; in fondo alla pagina (.italia spacing.xl)."),
    ("spazio-48", "48px", "Altezza dei campi di testo e delle tendine (.italia spacing.xxl)."),
    ("slide-spazio", "28.8px", "0,30 pollici: distanza tra riquadri e colonne nelle slide 16:9 (13,33 × 7,5 pollici)."),
    ("slide-margine", "57.6px", "0,60 pollici: margine delle slide su tutti i lati."),
]

RAGGI = [
    ("raggio-0", "0px", "Documenti e slide: angoli vivi, sempre."),
    ("raggio", "4px", "Web: pulsanti, campi, schede, box, avvisi, tabelle (come Bootstrap Italia)."),
    ("pillola", "22px", "Web: chip, tag e pulsanti telefono. È la metà di tocco (44 px)."),
]

DIMENSIONI = [
    ("tocco", "44px", "Altezza minima di tutto ciò che si tocca sul web."),
    ("prosa", "100%", "Larghezza massima dei paragrafi: tutta la colonna, come la descrizione di Municipium sopra la pagina."),
    ("pagina", "100%", "Larghezza del contenuto di una pagina di servizio: tutta la colonna del sito, come il titolo e la descrizione di Municipium sopra."),
    ("ancora", "120px", "Spazio lasciato alla barra fissa del sito quando si salta a un #id."),
]

OMBRE = [
    ("anello-fuoco", "0 0 0 3px #000000", "Fuoco da tastiera sul web, con un contorno bianco di 3 px all'esterno."),
    ("ombra-segnaposto", "0 3px 8px rgba(0,0,0,0.3)", "Solo sulla mappa: segnaposti, punto «sei qui» e pulsanti sopra la mappa. Nessun'altra ombra, né sul web né nelle slide."),
]

FAMIGLIE = {
    "web": '"Titillium Web", Geneva, Tahoma, sans-serif',
    "codice": '"Roboto Mono", ui-monospace, Menlo, Consolas, monospace',
    "titoli": 'Georgia, "Times New Roman", serif',
    "testi": 'Arial, Helvetica, sans-serif',
}

def pt(n):
    return "%spx" % (("%.2f" % (n * 96 / 72)).rstrip("0").rstrip("."))

# gruppi tipografici: (nome gruppo, chiave famiglia, [stili])
TIPI = [
    ("Web · Titillium Web", "web", [
        dict(name="web-lead", fontSize="20px", lineHeight="32px", fontWeight=400,
             sample="Qui trovi il logo per gli eventi patrocinati e le regole per usarlo.",
             usage="Il lead: una frase che dice cosa si può fare nella pagina. Sul telefono 18/28 px."),
        dict(name="web-titolo-sezione", fontSize="24px", lineHeight="32px", fontWeight=700,
             sample="Come chiedere il patrocinio",
             usage="h2 delle pagine di servizio, in blu-scuro con il filetto blu. Sul telefono 22/28 px."),
        dict(name="web-sottotitolo", fontSize="20px", lineHeight="28px", fontWeight=700,
             sample="Logo per il patrocinio, verticale", usage="h3."),
        dict(name="web-titoletto", fontSize="18px", lineHeight="24px", fontWeight=700,
             sample="Testi pronti per la stampa", usage="h4, con la barra blu a sinistra."),
        dict(name="web-testo", fontSize="18px", lineHeight="28px", fontWeight=400,
             sample="Il patrocinio è concesso con una delibera comunale: solo da quel momento puoi usare il logo.",
             usage="Testo corrente; sul telefono 16/24 px. Sul web largo quanto la colonna del sito."),
        dict(name="web-azione", fontSize="16px", lineHeight="24px", fontWeight=600,
             sample="Chiedi il patrocinio online", usage="Pulsanti, chip, link, etichette dei campi: sempre semigrassetto."),
        dict(name="web-numero", fontSize="28px", lineHeight="32px", fontWeight=700,
             sample="80.065", usage="Numeri chiave nelle tessere, in blu-scuro, cifre tabellari."),
        dict(name="web-nota", fontSize="14px", lineHeight="20px", fontWeight=400,
             sample="Fonti: Statuto della Città di Marsala, art. 3. Aggiornato il 22 novembre 2026.",
             usage="Note, fonti, didascalie, in grigio. Sul web niente testo sotto i 14 px."),
        dict(name="web-etichetta", fontSize="14px", lineHeight="16px", fontWeight=600, letterSpacing="0.04em",
             sample="IN QUESTA PAGINA", usage="Occhiello maiuscolo: al massimo tre parole, mai una frase."),
    ]),
    ("Web · Roboto Mono", "codice", [
        dict(name="web-codice", fontSize="14px", lineHeight="20px", fontWeight=400,
             sample="#00529E · 00139550818 · E974", usage="Codici da copiare: colori, codice fiscale, codice catastale."),
    ]),
    ("Documenti e slide · Georgia", "titoli", [
        dict(name="doc-numero-sezione", fontSize=pt(66), lineHeight=1.0, fontWeight=400,
             sample="01", usage="66 pt. Numero del capitolo nel divisore di sezione, in blu-stemma."),
        dict(name="doc-copertina", fontSize=pt(40), lineHeight=1.1, fontWeight=400,
             sample="Template istituzionale", usage="40 pt. Titolo di copertina, al massimo due righe, in blu-istituzionale."),
        dict(name="doc-numero", fontSize=pt(40), lineHeight=1.1, fontWeight=400,
             sample="€ 16,75 milioni", usage="40 pt. Numeri chiave; l'unità di misura accanto in 18 pt."),
        dict(name="doc-titolo-sezione", fontSize=pt(36), lineHeight=1.15, fontWeight=400,
             sample="Titolo della sezione", usage="36 pt. Titolo nel divisore di sezione."),
        dict(name="doc-titolo", fontSize=pt(28), lineHeight=1.15, fontWeight=400,
             sample="Le regole d'uso in sei punti", usage="28 pt. Titolo di ogni slide, in blu-istituzionale, una riga."),
    ]),
    ("Documenti e slide · Arial", "testi", [
        dict(name="doc-testo", fontSize=pt(16), lineHeight=1.35, fontWeight=400,
             sample="Al massimo 6 punti per slide e circa 15 parole per punto.",
             usage="16 pt (da 15 a 18). Testo delle slide; nei documenti a stampa 11 pt. Mai sotto i 12 pt in una slide."),
        dict(name="doc-messaggio", fontSize=pt(16), lineHeight=1.3, fontWeight=700,
             sample="Un riquadro messaggio per slide, al massimo: la frase da ricordare.",
             usage="16 pt grassetto, bianco su blu-istituzionale."),
        dict(name="doc-etichetta", fontSize=pt(13), lineHeight=1.3, fontWeight=400,
             sample="Che cosa misura il numero, in una o due righe.", usage="13 pt. Etichetta sotto un numero chiave; date della cronologia in grassetto."),
        dict(name="doc-occhiello", fontSize=pt(11), lineHeight=1.2, fontWeight=700, letterSpacing="0.09em",
             sample="OCCHIELLO DI SEZIONE", usage="11 pt grassetto, maiuscolo, spaziato 1 pt, in blu-stemma. Al massimo tre parole."),
        dict(name="doc-didascalia", fontSize=pt(11), lineHeight=1.3, fontWeight=400,
             sample="Descrizione della foto · Foto: Comune di Marsala", usage="11 pt, in grigio. Ogni foto ha didascalia e credito."),
        dict(name="doc-fonte", fontSize=pt(10), lineHeight=1.3, fontWeight=400,
             sample="Fonte: documento, ufficio, data", usage="10 pt, in grigio: è la misura più piccola ammessa."),
    ]),
]

def colore(nome):
    for n, h, *_ in COLORI:
        if n == nome:
            return h
    raise KeyError(nome)
