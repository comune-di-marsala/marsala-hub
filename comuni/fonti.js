/* Registro delle fonti delle pagine del Marsala Hub: nome della fonte, così come compare nei testi → indirizzo.
   Unico per tutte le pagine: per aggiungere o correggere un collegamento basta cambiarlo qui e rigenerare le pagine.
   Gli indirizzi delle banche dati dello Stato sono quelli che Cruscotto Italia (AgID) indica come fonte ufficiale (letti il 21/11/2026).
   Si usa con MRS.fonti(FONTI) del kit. */
var SITO = 'https://www.comune.marsala.tp.it/it/';
var F_DATI = '@LINK:portale-dati@', F_PART = '@LINK:portale-partecipazione@';
var F_TPL = 'https://palermohub.opendatasicilia.it/marsala_tpl.html', F_PUN = 'https://www.piattaformaunicanazionale.it/idr';
var F_PNRR = 'https://italiadomani.gov.it/it/strumenti/dati-e-trasparenza.html', F_BDAP = 'https://bdap-opendata.rgs.mef.gov.it';
var F_FISCO = 'https://www.finanze.gov.it/it/statistiche-fiscali/DichiarazioniFiscali-/';
var FONTI = [
  /* Comune di Marsala: pagine e uffici */
  ['«Dove si fa?»', '@LINK:dove-si-fa@'],
  ['«Sosta a pagamento (strisce blu)»', '@LINK:sosta@'],
  ['pagina del calendario dei rifiuti', '@LINK:rifiuti@'],
  ['Polizia Municipale', SITO + 'unita_organizzative/comando-vigili-urbani'],
  ['Servizio di trasporto pubblico locale', SITO + 'unita_organizzative/servizio-di-trasporto-pubblico-locale-sma'],
  ['Servizi di igiene urbana', SITO + 'unita_organizzative/servizi-di-igiene-urbana'],
  ['URP', SITO + 'unita_organizzative/urp-ufficio-relazioni-con-il-pubblico'],
  ['Anagrafe', SITO + 'unita_organizzative/anagrafe'],
  ['sezione Uffici', '@LINK:uffici@'],
  ['sezione Luoghi', '@LINK:luoghi@'], ['sezione «Luoghi»', '@LINK:luoghi@'],
  ['GTFS', '@LINK:orari-gtfs@'],
  ['dati aperti dell\'Anagrafe', F_DATI], ['open data dell\'Anagrafe', F_DATI], ['Portale open data', F_DATI],
  ['Portale dei dati aperti', F_DATI], ['portale dei dati aperti', F_DATI],
  ['Portale di democrazia partecipata', F_PART], ['portale di democrazia partecipata', F_PART],
  /* chi rilegge e riordina i dati pubblici */
  ['Cruscotto Italia', 'https://cruscotto-italia.dati.gov.it/comune.html?istat=081011'],
  ['Primo Cittadino', 'https://www.primocittadino.it/sicilia/trapani/marsala'],
  ['Open Data Sicilia', F_TPL], ['Marsala TPL', F_TPL],
  ['openpolis/geojson-italy', 'https://github.com/openpolis/geojson-italy'],
  ['OpenStreetMap', 'https://www.openstreetmap.org/copyright'],
  /* banche dati dello Stato e della Regione */
  ['ISTAT, basi territoriali', 'https://www.istat.it/notizia/basi-territoriali-e-variabili-censuarie/'],
  ['ISTAT', 'https://www.istat.it'],
  ['ANNCSU', 'https://anncsu.open.agenziaentrate.gov.it/'],
  ['Ministero della Salute, elenco delle farmacie', 'https://www.dati.salute.gov.it/it/dataset/farmacie'],
  ['Ministero della Salute, elenco delle parafarmacie', 'https://www.dati.salute.gov.it/it/dataset/parafarmacie'],
  ['Ministero della Salute', 'https://www.dati.salute.gov.it/'],
  ['Ministero della Cultura', 'https://dati.beniculturali.it/sparql'],
  ['Ministero dell\'Istruzione', 'https://dati.istruzione.it'],
  ['Piattaforma Unica Nazionale', F_PUN], ['GSE', F_PUN],
  ['MIMIT', 'https://www.mimit.gov.it/it/open-data/elenco-dataset/carburanti-prezzi-praticati-e-anagrafica-degli-impianti'],
  ['Italia Domani', F_PNRR], ['ReGiS', F_PNRR],
  ['BDAP-MOP', F_BDAP], ['BDAP', F_BDAP],
  ['ANAC', 'https://dati.anticorruzione.it/opendata'],
  ['SIOPE', 'https://www.siope.it'],
  ['ISPRA', 'https://www.isprambiente.gov.it'],
  ['AGCOM', 'https://geo.agcom.it/reportistica/'],
  ['ACI', 'https://lod.aci.it'],
  ['Ministero dell\'Economia', F_FISCO], ['MEF', F_FISCO],
  ['RUNTS', 'https://servizi.lavoro.gov.it/runts/it-it/Lista-enti'],
  ['OMI', 'https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/omi/banche-dati/quotazioni-immobiliari'],
  ['SITR', 'https://www.sitr.regione.sicilia.it/']
];
