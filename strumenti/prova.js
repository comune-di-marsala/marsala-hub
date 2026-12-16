// Prova le pagine di dist/ dentro un finto sito Municipium: errori, larghezza, testi piccoli,
// pulsanti bassi, «La mia posizione» acceso e spento su ogni mappa (posizione finta in piazza della Repubblica).
// uso: node strumenti/prova.js [parte del nome] [larghezze...] [--json]
//      npm test                      tutte le pagine a 1280 e 390 px
//      npm test -- rifiuti 1512 390  solo le pagine con «rifiuti» nel nome, a 1512 e 390 px
// Esce con codice 1 se una pagina ha un problema. Le foto delle pagine e esito.json vanno in CARTELLA_FOTO.
// Variabili (facoltative): PLAYWRIGHT (cartella del pacchetto), CHROME (eseguibile: se manca usa il Chromium di Playwright),
// FONTS (cartella @fontsource), LEAFLET (cartella leaflet/dist), CARTELLA_FOTO.
const path = require('path'), fs = require('fs'), os = require('os');
// il CSS del sito del Comune (Bootstrap Italia): le pagine si provano come le vede il sito
const CSS_SITO = fs.readFileSync(path.join(__dirname, 'sito-municipium.css'), 'utf8');
const RADICE = path.join(__dirname, '..');
const MODULI = path.join(RADICE, 'node_modules');
const { chromium } = require(process.env.PLAYWRIGHT || (fs.existsSync(path.join(MODULI, 'playwright')) ? path.join(MODULI, 'playwright') : 'playwright'));
const FONTS = process.env.FONTS || path.join(MODULI, '@fontsource');
const LEAFLET = process.env.LEAFLET || path.join(MODULI, 'leaflet', 'dist');
const FOTO = process.env.CARTELLA_FOTO || path.join(os.tmpdir(), 'prova-pagine');
const SCHEDE = JSON.parse(fs.readFileSync(path.join(RADICE, 'pagine', 'municipium.json'), 'utf8'));
const face = (pkg, file, w, st) => `@font-face{font-family:"Titillium Web";src:url("https://font.test/${pkg}/${file}") format("woff2");font-weight:${w};font-style:${st || 'normal'}}`;
const SITO = (titolo, descrizione, corpo) => `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titolo}</title><style>
${face('titillium-web', 'titillium-web-latin-400-normal.woff2', 400)}${face('titillium-web', 'titillium-web-latin-600-normal.woff2', 600)}${face('titillium-web', 'titillium-web-latin-700-normal.woff2', 700)}
body{margin:0;font-family:"Titillium Web",Geneva,Tahoma,sans-serif;font-size:16px;line-height:1.5;color:#1a1a1a;background:#fff}
.testa{background:#00529e;color:#fff;padding:20px 24px;font-size:24px;font-weight:700}.slim{background:#00396e;height:32px}
main{max-width:1078px;margin:0 auto;padding:24px}h1{font-size:32px;line-height:1.25;font-weight:700;color:#1a1a1a;margin:16px 0 8px}
.desc{font-size:18px;line-height:28px;margin:0 0 24px}
${CSS_SITO}
</style></head><body><div class="slim"></div><div class="testa">Città di Marsala</div><main><h1>${titolo}</h1><p class="desc">${descrizione}</p>
${corpo}
</main></body></html>`;

(async () => {
  const arg = process.argv.slice(2), json = arg.includes('--json');
  const [filtro = '', ...larg] = arg.filter(a => a !== '--json');
  fs.mkdirSync(FOTO, { recursive: true });
  const browser = await chromium.launch(Object.assign({ args: ['--no-sandbox'] }, process.env.CHROME ? { executablePath: process.env.CHROME } : {}));
  const esiti = [];
  for (const nome of Object.keys(SCHEDE).sort().filter(n => n.includes(filtro))) {
    const s = SCHEDE[nome], corpo = fs.readFileSync(path.join(RADICE, 'dist', nome), 'utf8');
    const html = SITO(s.titolo, s.descrizione, corpo);
    for (const w of (larg.length ? larg : ['1280', '390']).map(Number)) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, geolocation: { latitude: 37.79905, longitude: 12.43425, accuracy: 30 }, permissions: ['geolocation'] });
      const page = await ctx.newPage(), errori = [];
      page.on('pageerror', e => errori.push('ERRORE ' + e.message));
      // il tempo reale degli autobus (API Gateway) nella prova non si raggiunge: quel 404 è atteso
      page.on('console', m => { const u = (m.location && m.location().url) || ''; if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text()) && !/execute-api\./.test(u)) errori.push('console: ' + m.text()); });
      await page.route('**/*', route => {
        const u = route.request().url();
        if (u.startsWith('https://prova.test/')) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
        if (u.startsWith('https://font.test/')) { const [pkg, f] = u.replace('https://font.test/', '').split('/'); return route.fulfill({ contentType: 'font/woff2', body: fs.readFileSync(path.join(FONTS, pkg, 'files', f)), headers: { 'access-control-allow-origin': '*' } }); }
        if (u.includes('unpkg.com/leaflet@1.9.4/dist/leaflet.js')) return route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(LEAFLET + '/leaflet.js'), headers: { 'access-control-allow-origin': '*' } });
        if (u.includes('unpkg.com/leaflet@1.9.4/dist/leaflet.css')) return route.fulfill({ contentType: 'text/css', body: fs.readFileSync(LEAFLET + '/leaflet.css'), headers: { 'access-control-allow-origin': '*' } });
        if (u.includes('tile.openstreetmap.org') || /\.(png|jpe?g|svg)(\?|$)/.test(u)) return route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8Dwn4EIAEVnAv8eXcbUAAAAAElFTkSuQmCC', 'base64') });
        return route.fulfill({ status: 404, body: '' });
      });
      await page.goto('https://prova.test/', { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(600);
      const info = await page.evaluate(() => {
        const r = document.getElementById('mrs-pagina'), cw = document.documentElement.clientWidth;
        // anche dentro gli Shadow DOM (il widget degli autobus si disegna in uno Shadow DOM)
        const ombre = [...r.querySelectorAll('*')].filter(e => e.shadowRoot).map(e => e.shadowRoot);
        const tutti = sel => [...r.querySelectorAll(sel)].concat(...ombre.map(o => [...o.querySelectorAll(sel)]));
        const fuori = e => e.closest('.leaflet-container,.mrs-vis-nascosto,style,script,[hidden]');
        // nei disegni SVG con viewBox il testo si ingrandisce con il disegno: conta la misura disegnata
        const misura = e => { const f = parseFloat(getComputedStyle(e).fontSize), s = e.closest('svg[viewBox]'); if (!s || !s.viewBox.baseVal.width) return f; return f * s.getBoundingClientRect().width / s.viewBox.baseVal.width; };
        const sborda = tutti('*').filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > cw + 1 && !e.closest('.mrs-tabella,.mrs-mappa-canvas,.k-codice,.mrs-vis-nascosto'); }).slice(0, 6).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right));
        const piccoli = tutti('*').filter(e => e.children.length === 0 && e.textContent.trim() && !fuori(e) && e.tagName !== 'SUP' && e.getBoundingClientRect().width > 0 && misura(e) < 14).slice(0, 6).map(e => e.tagName + '.' + (typeof e.className === 'string' ? e.className : '') + ' "' + e.textContent.trim().slice(0, 20) + '" ' + Math.round(misura(e) * 10) / 10 + 'px');
        const bassi = tutti('a.mrs-btn,button:not(.leaflet-control-zoom-in):not(.leaflet-control-zoom-out),a.mrs-tel,a.mrs-contatto,.mrs-indice a,.mrs-chip').filter(e => { const b = e.getBoundingClientRect(); return b.height > 0 && b.height < 36 && !e.closest('.mrs-tabella'); }).slice(0, 6).map(e => (e.className || e.tagName) + ' "' + e.textContent.trim().slice(0, 20) + '" ' + Math.round(e.getBoundingClientRect().height));
        const mappe = tutti('.mrs-mappa-canvas').map(c => ({ id: c.id, chiusa: !!c.closest('[hidden]'), avvisi: (c.closest('.mrs-mappa') || c.parentNode).querySelectorAll('[data-mrs-nota-mappa]').length }));
        // testo che esce dal suo riquadro (per esempio un orario più largo della scheda): contenuto più largo del box
        const trabocca = tutti('*').filter(e => { if (e.closest('.leaflet-container,.mrs-tabella,.mrs-vis-nascosto,.k-codice,svg') || !e.clientWidth) return false; const s = getComputedStyle(e); if (s.display === 'inline' || s.overflowX !== 'visible') return false; return e.scrollWidth > e.clientWidth + 1 && [...e.children].some(f => f.getBoundingClientRect().right > e.getBoundingClientRect().right + 1 || f.scrollWidth > f.clientWidth + 1) || (e.children.length === 0 && e.scrollWidth > e.clientWidth + 1); }).filter((e, i, a) => !a.some(x => x !== e && e.contains(x))).slice(0, 6).map(e => e.tagName + '.' + (typeof e.className === 'string' ? e.className : '') + ' «' + (e.textContent || '').trim().slice(0, 30) + '» ' + e.scrollWidth + '>' + e.clientWidth);
        return { trabocca, versione: window.MRS && MRS.versione, font: getComputedStyle(r).fontFamily.slice(0, 16), scroll: document.documentElement.scrollWidth, cw, sborda, piccoli, bassi, mappe, lead: !!r.querySelector('.mrs-lead') };
      });
      // «La mia posizione»: acceso, messaggio, spento
      info.posizione = [];
      await page.evaluate(() => { window.__trova = id => document.getElementById(id) || [...document.querySelectorAll('*')].map(e => e.shadowRoot).filter(Boolean).map(s => s.getElementById(id)).find(Boolean); });
      for (const m of info.mappe) {
        const id = m.id;
        // una mappa chiusa (si apre con un pulsante, data-mappa-apri) non è ancora costruita: non c'è niente da provare
        if (m.chiusa) { info.posizione.push(id + ': mappa chiusa, si apre con un pulsante'); continue; }
        await page.evaluate(id => __trova(id).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(500);
        const btn = await page.$(`#${id} .mrs-mappa-btn[title^="Mostra dove sei"]`);
        if (!btn) { info.posizione.push(id + ': pulsante assente'); continue; }
        await btn.click(); await page.waitForTimeout(900);
        const acceso = await page.evaluate(id => { const c = __trova(id); const b = c.querySelector('.mrs-mappa-btn[title^="Mostra dove sei"]'); const msg = c.querySelector('p.mrs-mappa-sugg[role=status]') || c.parentNode.querySelector('p.mrs-mappa-sugg[role=status]'); return b.getAttribute('aria-pressed') + ' | punto: ' + !!c.querySelector('.mrs-io') + ' | «' + (msg ? msg.textContent : '') + '»'; }, id);
        await page.screenshot({ path: `${FOTO}/${nome.replace('.html', '')}-${w}-${id}-posizione.png` });
        await btn.click(); await page.waitForTimeout(300);
        const spento = await page.evaluate(id => { const c = __trova(id); return c.querySelector('.mrs-mappa-btn[title^="Mostra dove sei"]').getAttribute('aria-pressed') + ' | punto: ' + !!c.querySelector('.mrs-io'); }, id);
        info.posizione.push(`${id}: acceso ${acceso} → spento ${spento}`);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `${FOTO}/${nome.replace('.html', '')}-${w}.png`, fullPage: true });
      esiti.push({ pagina: nome, w, ...info, errori: errori.slice(0, 6) });
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(FOTO, 'esito.json'), JSON.stringify(esiti, null, 1));
  // una riga per pagina e larghezza; codice di uscita 1 se qualcosa non va
  let ko = 0;
  for (const x of esiti) {
    const p = [];
    for (const k of ['trabocca', 'sborda', 'piccoli', 'bassi', 'errori']) if (x[k] && x[k].length) p.push(k + ': ' + x[k].join(', '));
    if (x.scroll > x.cw) p.push('scorre in orizzontale (' + x.scroll + ' px su ' + x.cw + ')');
    if (x.lead) p.push('c\'è un mrs-lead: la descrizione va su Municipium');
    for (const m of x.mappe) if (m.avvisi !== 1) p.push(m.id + ': ' + m.avvisi + ' avvisi sotto la mappa');
    for (const q of x.posizione) if (!/mappa chiusa/.test(q) && (!/acceso true \| punto: true/.test(q) || !/spento false \| punto: false/.test(q))) p.push('posizione ' + q);
    if (p.length) ko++;
    if (!json) console.log((p.length ? 'NO ' : 'OK ') + x.pagina.padEnd(28) + String(x.w).padStart(5) + ' px' + (p.length ? '\n     ' + p.join('\n     ') : ''));
  }
  if (json) console.log(JSON.stringify(esiti, null, 1));
  else console.log((ko ? ko + ' prove con problemi' : 'Tutte le prove sono a posto') + ' (' + esiti.length + ' prove). Foto e esito.json in ' + FOTO);
  process.exitCode = ko ? 1 : 0;
})();
