// Prova le pagine di dist/esterne/ dentro un finto totem DigiKiosk: fondo amaranto, intestazione fissa in alto, barra
// fissa in basso e le regole del tema WordPress che arrivano alla pagina (lette sul sito il 14/12/2026). Per ogni vista,
// a 1080×1920 (totem) e 1024×768, e anche con un fondo bianco intorno, controlla:
//  - errori JavaScript;
//  - contrasto di ogni testo visibile con il suo fondo (almeno 4,5:1; 3:1 per i testi grandi);
//  - caratteri: titoli, pulsanti ed elenchi con il carattere della pagina, non quello del tema;
//  - niente attaccato ai bordi dello schermo (almeno 8 px);
//  - dopo un cambio di vista il titolo non resta sotto l'intestazione fissa.
// Esce con codice 1 se trova un problema.
// uso: node strumenti/prova_esterne.js [parte del nome]      Variabili: PLAYWRIGHT, CHROME, CARTELLA_FOTO (come prova.js)
const path = require('path'), fs = require('fs'), os = require('os');
const RADICE = path.resolve(__dirname, '..');
const MODULI = path.join(RADICE, 'node_modules');
const { chromium } = require(process.env.PLAYWRIGHT || (fs.existsSync(path.join(MODULI, 'playwright')) ? path.join(MODULI, 'playwright') : 'playwright'));
const FOTO = process.env.CARTELLA_FOTO || path.join(os.tmpdir(), 'prova-pagine');
const DIR = path.join(RADICE, 'dist', 'esterne');
const TESTATA = 141;   /* altezza dell'intestazione fissa del totem (sito DigiKiosk, 14/12/2026) */
/* regole del tema «blogbyte» del totem che toccano la pagina (style.css, letto il 14/12/2026) */
const TEMA = `body{letter-spacing:.0333em;font-family:"Work Sans",sans-serif;margin:0}
h1,h2,h3,h4,h5,h6{font-family:'Encode Sans',sans-serif;margin:0 0 1.6rem;clear:both}
h2{color:#fff} p{margin:0 0 1.6rem}
ul,ol{font-family:"Work Sans",sans-serif;margin:0 0 3rem 3rem}
input,textarea,button{font-family:'Encode Sans',sans-serif;line-height:1}
button{appearance:none;background:#0070e0;color:#fff;border:1px solid #0070e0;border-radius:4px}
button:hover,button:focus{color:#fff;background-color:#000;border-color:#000}
.testata{position:fixed;top:0;left:0;right:0;height:${TESTATA}px;background:#fff;border-radius:0 0 30px 30px;z-index:9}
.barra{position:fixed;bottom:0;left:0;right:0;height:176px;background:#fff;border-radius:30px 30px 0 0;z-index:9}`;
/* viste da provare: [nome, testi dei pulsanti da toccare in ordine] */
const VISTE = {
  'digikiosk-uffici-municipio.html': [
    ['inizio', []], ['ufficio', ["Carta d'identità"]], ['tutti', ['Tutti gli uffici']], ['altra-sede', ['Tutti gli uffici', 'Polizia Locale – Ufficio rilascio permessi']],
    ['porta', ['Notifiche e Stato civile']], ['porta-in-basso', ['Economato']], ['primo-piano', ['Primo piano']],
  ],
};
const CASI = [['totem', 1080, 1920, '#5b0909'], ['schermo', 1024, 768, '#5b0909'], ['fondo-bianco', 1080, 1920, '#ffffff']];
const filtro = process.argv[2] || '';
(async () => {
  const browser = await chromium.launch(Object.assign({ args: ['--no-sandbox'] }, process.env.CHROME ? { executablePath: process.env.CHROME } : {}));
  let problemi = 0;
  fs.mkdirSync(FOTO, { recursive: true });
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.html') && x.includes(filtro))) {
    const html = fs.readFileSync(path.join(DIR, f), 'utf8');
    for (const [caso, w, h, fondo] of CASI) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } });
      await ctx.route('**/*', (r) => r.request().url().startsWith('https://totem.test/')
        ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${TEMA}</style></head><body style="background:${fondo}"><div class="testata"></div><div id="page" style="padding-top:135px">${html}<p></p></div><div class="barra"></div></body></html>` })
        : r.fulfill({ status: 404, body: '' }));
      for (const [nome, tocchi] of (VISTE[f] || [['inizio', []]])) {
        const p = await ctx.newPage(), errori = [];
        p.on('pageerror', (e) => errori.push(e.message));
        await p.goto('https://totem.test/'); await p.waitForTimeout(400);
        for (const t of tocchi) {
          const b = p.locator('#mrs-pagina button, #mrs-pagina [role=button]').filter({ hasText: t }).first();
          await b.scrollIntoViewIfNeeded(); await b.click(); await p.waitForTimeout(350);
        }
        const esito = await p.evaluate(({ TESTATA, cambio }) => {
          const rgb = (c) => { const m = c.match(/[\d.]+/g); return m ? m.slice(0, 4).map(Number) : null; };
          const lum = (c) => { const a = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
          const contrasto = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
          const fondoDi = (el) => { for (let a = el; a; a = a.parentElement) { const c = rgb(getComputedStyle(a).backgroundColor); if (c && (c.length < 4 || c[3] > 0.5)) return c; } return [255, 255, 255]; };
          const radice = document.getElementById('mrs-pagina'), carattere = getComputedStyle(radice).fontFamily, vw = innerWidth;
          const out = [], visti = new Set(), w = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT);
          let n;
          while ((n = w.nextNode())) {
            const el = n.parentElement; if (!n.textContent.trim() || visti.has(el) || el.closest('svg')) continue; visti.add(el);
            const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
            if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('.mrs-vis-nascosto')) continue;
            const px = parseFloat(cs.fontSize), grande = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700);
            const k = contrasto(rgb(cs.color), fondoDi(el));
            if (k < (grande ? 3 : 4.5)) out.push('contrasto ' + k.toFixed(2) + ':1 «' + n.textContent.trim().slice(0, 30) + '»');
            if (cs.fontFamily !== carattere) out.push('carattere ' + cs.fontFamily.slice(0, 20) + ' in «' + n.textContent.trim().slice(0, 25) + '»');
            if (r.left < 8 || r.right > vw - 8) out.push('al bordo «' + n.textContent.trim().slice(0, 25) + '» ' + Math.round(r.left) + '–' + Math.round(r.right));
          }
          if (getComputedStyle(radice).letterSpacing !== 'normal') out.push('spaziatura delle lettere ' + getComputedStyle(radice).letterSpacing);
          if (cambio) { const t = document.activeElement && radice.contains(document.activeElement) ? document.activeElement : radice.querySelector('h2'); const top = t.getBoundingClientRect().top; if (top < TESTATA) out.push('titolo sotto l\'intestazione (' + Math.round(top) + ' px)'); }
          return [...new Set(out)];
        }, { TESTATA, cambio: tocchi.length > 0 });
        await p.screenshot({ path: path.join(FOTO, f.replace('.html', '') + '-' + caso + '-' + nome + '.png'), fullPage: caso !== 'schermo' });
        const ok = !errori.length && !esito.length;
        if (!ok) problemi++;
        console.log((ok ? 'OK  ' : 'NO  ') + f + ' · ' + caso + ' · ' + nome + (errori.length ? ' · errori: ' + errori.join(' | ') : '') + (esito.length ? ' · ' + esito.slice(0, 6).join(' ; ') + (esito.length > 6 ? ' … (' + esito.length + ')' : '') : ''));
        await p.close();
      }
      await ctx.close();
    }
  }
  await browser.close();
  console.log(problemi ? problemi + ' viste con problemi' : 'Tutte le prove sono a posto. Foto in ' + FOTO);
  process.exit(problemi ? 1 : 0);
})();
