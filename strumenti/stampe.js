// Stampe del Municipio, fatte con gli stessi dati della pagina «Dove sono gli uffici del Municipio» (dist/uffici-municipio.html):
//   cartelli-ingressi-A4.pdf  un cartello A4 orizzontale per ogni porta (1, 2, 3, 5, 6, 7, 8, 9, 10, Anagrafe)
//   mappa-uffici-A3.pdf       la mappa A3 orizzontale con le due piante e tutti gli uffici con gli orari
//   pianta-piano-terra.svg/.png, pianta-primo-piano.svg/.png  le piante da sole, come sulla pagina web
// uso: npm run build && node strumenti/stampe.js [cartella]      (cartella predefinita: materiali/municipio)
// Quando cambiano uffici, orari o pianta nella pagina: ricostruire (npm run build), rilanciare questo script e ristampare.
// Variabili (facoltative), come in prova.js: PLAYWRIGHT (cartella del pacchetto), CHROME (eseguibile), FONTS (cartella @fontsource).
const path = require('path'), fs = require('fs');
const RADICE = path.resolve(__dirname, '..');
const MODULI = path.join(RADICE, 'node_modules');
const { chromium } = require(process.env.PLAYWRIGHT || (fs.existsSync(path.join(MODULI, 'playwright')) ? path.join(MODULI, 'playwright') : 'playwright'));
const FONTS = process.env.FONTS || path.join(MODULI, '@fontsource');
const DEST = path.resolve(process.argv[2] || path.join(RADICE, 'materiali', 'municipio'));
const CENTRALINO = '0923 993111';

// La pagina tiene dati e funzioni dentro una funzione chiusa: per le stampe li rendiamo leggibili solo in questa copia
let pagina = fs.readFileSync(path.join(RADICE, 'dist', 'uffici-municipio.html'), 'utf8');
const FINE = /\}\)\(\);\s*\}\)\(\);\s*<\/script>\s*$/;
if (!FINE.test(pagina)) { console.error('Non trovo la fine dello script in dist/uffici-municipio.html: la pagina è cambiata, aggiorna strumenti/stampe.js'); process.exit(1); }
pagina = pagina.replace(FINE, '})();\nwindow.__stampe={UFFICI:UFFICI,PALAZZO:PALAZZO,PIANI:PIANI,ORDINE_PORTE:ORDINE_PORTE,SEI_QUI:SEI_QUI,pianta:pianta,nomeIngresso:nomeIngresso,esterna:esterna};\n})();\n</script>');

const face = (w) => `@font-face{font-family:"Titillium Web";src:url("https://font.test/titillium-web/titillium-web-latin-${w}-normal.woff2") format("woff2");font-weight:${w}}`;
const FACCE = face(400) + face(600) + face(700);
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// "lun-ven 8.30-13; mar,gio 15.30-17" -> "lun–ven 8.30–13 · mar e gio 15.30–17"
function giorni(g) { const a = g.split(',').map((x) => x.replace('-', '–')); return a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; }
function orario(s) {
  if (!s) return '';
  return s.split(';').map((p) => { const m = p.trim().match(/^([a-z,\-]+)\s+(.+)$/); return m ? giorni(m[1]) + ' ' + m[2].replace(/(\d)-(\d)/g, '$1–$2') : p.trim(); }).join(' · ');
}
// in HTML ogni parte dell'orario resta su una riga
const orarioHtml = (s) => orario(s).split(' · ').map((x) => '<span class="nw">' + esc(x) + '</span>').join(' · ');
const stanza = (s) => s ? ' <span class="stanza">· stanz' + (/–/.test(s) ? 'e ' : 'a ') + esc(s) + '</span>' : '';

(async () => {
  const browser = await chromium.launch(Object.assign({ args: ['--no-sandbox'] }, process.env.CHROME ? { executablePath: process.env.CHROME } : {}));
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('https://prova.test/')) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${FACCE}body{margin:0;font-family:"Titillium Web",sans-serif}</style></head><body><main style="max-width:1078px;margin:0 auto;padding:24px">${pagina}</main></body></html>` });
    if (u.startsWith('https://font.test/')) { const [pkg, f] = u.replace('https://font.test/', '').split('/'); return route.fulfill({ contentType: 'font/woff2', body: fs.readFileSync(path.join(FONTS, pkg, 'files', f)), headers: { 'access-control-allow-origin': '*' } }); }
    return route.fulfill({ status: 404, body: '' });
  });
  const page = await ctx.newPage();
  await page.goto('https://prova.test/'); await page.waitForTimeout(400);

  // Dalla pagina: dati, colori del kit e piante con gli stili scritti dentro l'SVG (così si stampano anche fuori dalla pagina)
  const D = await page.evaluate(() => {
    const S = window.__stampe, radice = document.getElementById('mrs-pagina'), cs0 = getComputedStyle(radice);
    const colori = {}; ['blu', 'blu-scuro', 'blu-velatura', 'verde', 'grigio', 'testo', 'linee', 'bianco'].forEach((k) => { colori[k] = cs0.getPropertyValue('--mrs-' + k).trim(); });
    function svg(markup, etichetta, carattere) {
      const box = document.createElement('div'); box.className = 'mrs-mappa'; box.style.width = '600px'; radice.appendChild(box); box.innerHTML = markup;
      const src = box.querySelector('svg'), out = src.cloneNode(true), a = [src, ...src.querySelectorAll('*')], b = [out, ...out.querySelectorAll('*')];
      const props = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-weight'];
      a.forEach((el, k) => {
        const t = b[k], cs = getComputedStyle(el);
        [...t.attributes].forEach((at) => { if (/^(class|role|tabindex|aria-|data-|style)/.test(at.name)) t.removeAttribute(at.name); });
        if (k === 0) return;
        props.forEach((p) => { let v = cs.getPropertyValue(p); if (!v) return; if (p === 'stroke-dasharray' && v === 'none') return;
          if ((p === 'fill' || p === 'stroke') && /rgba\([^)]*,\s*0\)/.test(v)) v = 'none'; t.setAttribute(p, v); });
        if (el.tagName === 'text' || el.tagName === 'tspan') { const ls = cs.getPropertyValue('letter-spacing'); if (ls && ls !== 'normal') t.setAttribute('letter-spacing', ls); t.setAttribute('font-family', carattere); }
      });
      out.setAttribute('role', 'img'); out.setAttribute('aria-label', etichetta);
      box.remove(); return out.outerHTML;
    }
    const PT = S.PIANI[0], PP = S.PIANI[1], STAMPA = '"Titillium Web", Arial, sans-serif', FILE = 'Arial, Helvetica, sans-serif';
    const dati = (u) => ({ cosa: u.cosa || [], id: u.id, nome: u.nome, stanza: u.stanza || '', orari: u.orari || '', tel: u.tel || '', prenota: u.prenota || '', dove: u.dove || '', note: u.note || '', indirizzo: u.indirizzo || '', zona: u.zona || '', ingresso: u.ingresso || '' });
    const porte = S.ORDINE_PORTE.map((id) => {
      const us = S.UFFICI.filter((u) => u.piano === PT && (u.ingresso === id || (id === '3' && u.id === 'elettorale')));
      const zs = [...new Set(us.map((u) => u.zona))], q = S.PALAZZO.porte[id];
      let m = S.pianta({ piano: PT, porta: id, evidenzia: zs.length === 1 ? zs[0] : '', titolo: 'Pianta del piano terra: sei qui, ' + S.nomeIngresso(id) });
      // «Sei qui»: un anello verde attorno al numero della porta
      const x = S.PALAZZO.x(q[0]), y = S.PALAZZO.y(q[1]);
      m = m.replace(/<\/svg>$/, '<circle class="tt-qui" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="15" style="fill:none;stroke:var(--mrs-verde);stroke-width:4"/></svg>');
      return { id, nome: S.nomeIngresso(id), dove: q[2], breve: q[3], esterna: S.esterna(id), uffici: us.map(dati), svg: svg(m, 'Pianta del piano terra: sei qui, ' + S.nomeIngresso(id), STAMPA) };
    });
    const tutte = (carattere) => ({
      pt: svg(S.pianta({ piano: PT, segni: true, titolo: 'Pianta del Municipio, piano terra' }), 'Pianta del Municipio, piano terra, con il totem informativo', carattere),
      pp: svg(S.pianta({ piano: PP, segni: true, titolo: 'Pianta del Municipio, primo piano' }), 'Pianta del Municipio, primo piano', carattere),
    });
    return {
      colori, porte, stampa: tutte(STAMPA), file: tutte(FILE),
      primo: S.UFFICI.filter((u) => u.piano === PP && u.zona).map((u) => Object.assign(dati(u), { segno: S.PALAZZO.stanzePP[u.zona] || '' })).sort((a, b) => (+a.segno || 99) - (+b.segno || 99)),
      altrove: S.UFFICI.filter((u) => u.sede === 'altrove').map(dati),
      senzaPosto: S.UFFICI.filter((u) => !u.zona && u.sede !== 'altrove').map(dati),
      urp: dati(S.UFFICI.find((u) => u.id === 'urp')), portineria: dati(S.UFFICI.find((u) => u.id === 'portineria')),
      ascensore: S.PALAZZO.doveAscensore, scala3: S.PALAZZO.porte['3'][2], seiQui: S.SEI_QUI,
    };
  });
  const C = D.colori;

  // ---------- Piante da sole (SVG e PNG), come sulla pagina web ----------
  const intesta = (s, w, h) => '<?xml version="1.0" encoding="UTF-8"?>\n' + s.replace('<svg ', `<svg width="${w}" height="${h}" `);
  const piante = [['pianta-piano-terra', intesta(D.file.pt, 870, 1260)], ['pianta-primo-piano', intesta(D.file.pp, 870, 1260)]];
  for (const [f, s] of piante) {
    fs.writeFileSync(path.join(DEST, f + '.svg'), s);
    const p2 = await ctx.newPage(); await p2.setViewportSize({ width: 1740, height: 2520 });
    await p2.setContent('<html><body style="margin:0;background:#fff"><img style="display:block;width:1740px;height:2520px" src="data:image/svg+xml;base64,' + Buffer.from(s).toString('base64') + '"></body></html>');
    await p2.waitForTimeout(300); await p2.screenshot({ path: path.join(DEST, f + '.png') }); await p2.close();
  }

  // ---------- Stile comune delle stampe: solo colori del kit MRS ----------
  const CSS = `${FACCE}
*{box-sizing:border-box}html,body{margin:0;padding:0}
body{font-family:"Titillium Web",Arial,sans-serif;color:${C.testo};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.num{font-variant-numeric:tabular-nums}
.pagina{position:relative;overflow:hidden;break-after:page;background:${C.bianco}}
.pagina:last-child{break-after:auto}
svg{display:block;width:100%;height:auto}
.piede{position:absolute;left:0;right:0;bottom:0;border-top:1px solid ${C.linee};color:${C.grigio}}
`;

  // ---------- Cartelli A4 (uno per porta) ----------
  const urpTel = D.urp.tel.split('·')[0].trim();
  const piedeA4 = `Centralino ${CENTRALINO} · URP Ingresso ${esc(D.urp.ingresso)}, ${esc(urpTel)} · Portineria Ingresso ${esc(D.portineria.ingresso)}, ${esc(orario(D.portineria.orari))}. Pianta schematica, non in scala.`;
  const riga = (u, piccola, cosa) => `<li${piccola ? ' class="piccola"' : ''}><p class="nome">${esc(u.nome)}${stanza(u.stanza)}</p>`
    + (u.orari ? `<p class="ore num">${orarioHtml(u.orari)}</p>` : `<p class="ore">Orario: chiedi all'URP o al centralino</p>`)
    + (u.tel ? `<p class="ore tel num">Tel. ${u.tel.split('·').map((x) => '<span class="nw">' + esc(x.trim()) + '</span>').join(' · ')}</p>` : '')
    + (u.dove ? `<p class="extra">${esc(u.dove)}</p>` : '')
    + (u.prenota ? `<p class="extra">${esc(u.prenota)}</p>` : '')
    + (cosa && u.cosa && u.cosa.length ? '<p class="cosa-t">Qui puoi chiedere</p><ul class="cosa">' + u.cosa.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') + '</li>';
  const a4 = D.porte.map((p) => {
    // con un solo ufficio il cartello dice anche che cosa si fa lì
    let corpo = '<ul class="uffici">' + p.uffici.map((u) => riga(u, false, p.uffici.length === 1 && p.id !== '3')).join('') + '</ul>';
    if (p.id === '3') corpo += `<p class="scala"><strong>Scala per il primo piano</strong> · se preferisci l'ascensore, è ${esc(D.ascensore)}</p><ul class="uffici">` + D.primo.map((u) => riga(u, true)).join('') + '</ul>';
    if (p.id === '10') corpo += '<p class="scala"><strong>Dalla portineria parte anche una scala per il primo piano</strong></p>';
    const altri = p.esterna
      ? 'Per gli altri uffici entra dal portone di Via Garibaldi: nel cortile, accanto alla portineria, c\'è il totem informativo con tutti gli uffici e gli orari.'
      : 'Per gli altri uffici usa il totem informativo nel cortile, accanto alla portineria (Ingresso 10), o chiedi all\'URP (Ingresso 6).';
    return `<section class="pagina a4" aria-label="${esc(p.nome)}">
<div class="lato"><div class="tondo${p.id.length > 1 ? ' due' : ''}"><span>${esc(p.id)}</span></div><p class="lato-t">${p.id === 'A' ? 'Ingresso<br>dell\'Anagrafe' : 'Ingresso'}</p></div>
<div class="corpo"><h1>${p.id === 'A' ? 'Anagrafe' : esc(p.nome)}</h1>${corpo}<p class="altri">${esc(altri).replace(/Ingresso (\d+)/g, 'Ingresso&nbsp;$1')}</p></div>
<div class="mappa">${p.svg}<p class="qui"><i></i>Sei qui: ${esc(p.nome)}${p.esterna ? '<span>' + esc(p.dove) + '</span>' : ''}</p></div>
<p class="piede">${piedeA4}</p></section>`;
  }).join('\n');
  const CSS_A4 = `@page{size:297mm 210mm;margin:0}
.a4{width:297mm;height:210mm;padding:10mm 10mm 0;display:grid;grid-template-columns:52mm 1fr 98mm;grid-template-rows:176mm;column-gap:9mm}
.a4 .lato{background:${C.blu};border-radius:3mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm;color:${C.bianco}}
.a4 .tondo{width:40mm;height:40mm;border-radius:50%;background:${C.bianco};color:${C.blu};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:92pt;line-height:1}
.a4 .tondo span{display:block;transform:translateY(-1.5mm)}.a4 .tondo.due{font-size:74pt}
.a4 .lato-t{margin:0;font-size:17pt;font-weight:700;line-height:1.35;text-align:center}
.a4 .corpo{--s:1;overflow:hidden;display:flex;flex-direction:column}
.a4 h1{margin:0 0 4mm;font-size:calc(34pt*var(--s));line-height:1.1;font-weight:700;color:${C['blu-scuro']}}
.a4 .uffici{list-style:none;margin:0;padding:0}
.a4 .uffici>li{padding:calc(2.2mm*var(--s)) 0;border-bottom:1px solid ${C.linee}}
.a4 .uffici>li:first-child{padding-top:0}
.a4 .nome{margin:0;font-size:calc(16.5pt*var(--s));line-height:1.2;font-weight:700}
.a4 .stanza{font-weight:400}
.a4 .ore{margin:1mm 0 0;font-size:calc(13pt*var(--s));line-height:1.25}
.a4 .ore.tel{margin-top:.5mm;color:${C.grigio}}
.nw{white-space:nowrap}
.a4 .cosa-t{margin:calc(4mm*var(--s)) 0 1mm;font-size:calc(11pt*var(--s));font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${C.grigio}}
.a4 .cosa{margin:0;padding-left:1.2em;font-size:calc(13pt*var(--s));line-height:1.35}
.a4 .cosa li{padding:0;border:0}
.a4 .uffici>li:last-child{border-bottom:0}
.a4 .extra{margin:1mm 0 0;font-size:calc(11pt*var(--s));line-height:1.25;color:${C.grigio}}
.a4 .piccola .nome{font-size:calc(13.5pt*var(--s))}.a4 .piccola .ore{font-size:calc(11.5pt*var(--s))}
.a4 .scala{margin:calc(4mm*var(--s)) 0 calc(1mm*var(--s));font-size:calc(13pt*var(--s));line-height:1.3;color:${C.grigio}}
.a4 .scala strong{color:${C['blu-scuro']};font-size:calc(15pt*var(--s))}
.a4 .altri{margin:auto 0 0;padding-top:4mm;font-size:12pt;line-height:1.3;color:${C.grigio}}
.a4 .mappa{display:flex;flex-direction:column;justify-content:center}
.a4 .mappa svg{max-height:150mm;width:auto;margin:0 auto}
.a4 .qui{margin:3mm 0 0;font-size:14pt;font-weight:700;line-height:1.25;color:${C['blu-scuro']};text-align:center}
.a4 .qui span{display:block;font-weight:400;font-size:12pt;color:${C.grigio}}
.a4 .qui i{display:inline-block;width:4.2mm;height:4.2mm;border:1.2mm solid ${C.verde};border-radius:50%;margin-right:2mm;vertical-align:-0.5mm}
.a4 .piede{left:10mm;right:10mm;bottom:6mm;padding-top:2.5mm;font-size:10pt;line-height:1.3}
`;

  // ---------- Mappa A3 ----------
  const gruppiPT = D.porte.map((p) => {
    let righe = p.uffici.map((u) => `<tr><td class="n">${esc(u.nome)}${stanza(u.stanza)}${u.dove ? '<span class="x"> · ' + esc(u.dove) + '</span>' : ''}${u.prenota ? '<span class="x"> · su appuntamento</span>' : ''}</td><td class="o num">${orarioHtml(u.orari) || '—'}</td></tr>`).join('');
    if (p.id === '3') righe += `<tr><td class="n blu" colspan="2">Scala per il primo piano</td></tr>`;
    if (p.id === '10') righe += `<tr><td class="n blu" colspan="2">Scala per il primo piano</td></tr>`;
    return `<tbody>${righe.replace('<tr>', '<tr><th rowspan="' + (p.uffici.length + (p.id === '3' || p.id === '10' ? 1 : 0)) + '"><span class="b">' + esc(p.id) + '</span></th>')}</tbody>`;
  }).join('');
  const gruppiPP = D.primo.map((u) => `<tbody><tr><th><span class="b q">${esc(u.segno)}</span></th><td class="n">${esc(u.nome)}${stanza(u.stanza)}</td><td class="o num">${esc(orario(u.orari))}</td></tr></tbody>`).join('');
  // altre sedi: indirizzo e telefono (gli orari sono sulla pagina «Dove si fa?» e sul totem)
  // stesse sede e telefono (per esempio i due uffici del Comando della Polizia Locale): una voce sola, con il nome comune
  const gruppi = [];
  D.altrove.forEach((u) => { const g = gruppi.find((x) => x.indirizzo === u.indirizzo && x.tel === u.tel); if (g) g.nomi.push(u.nome); else gruppi.push(Object.assign({}, u, { nomi: [u.nome] })); });
  gruppi.forEach((g) => { if (g.nomi.length > 1) { const pre = g.nomi.map((n) => n.split(' – ')[0]); g.nome = pre.every((x) => x === pre[0]) ? pre[0] : g.nomi.join(' e '); } });
  const fuori = gruppi.map((u) => `<li><strong>${esc(u.nome)}</strong><br>${esc(u.indirizzo)}${u.prenota ? ' · solo su appuntamento, da prenotare online' : ''}${u.tel ? ' · <span class="num tel">tel. ' + esc(u.tel.split('·')[0].trim()) + '</span>' : ''}</li>`).join('');
  const senza = D.senzaPosto.filter((u) => u.tel).map((u) => `<strong>${esc(u.nome)}:</strong> <span class="num">tel. ${esc(u.tel)}</span>.`).join(' ');
  const a3 = `<section class="pagina a3" aria-label="Dove sono gli uffici del Municipio">
<header><p class="sopra">Comune di Marsala · Municipio, Quartiere Spagnolo</p><h1>Dove sono gli uffici</h1>
<p class="sotto">Entra dal portone di Via Garibaldi: agli uffici si arriva dalle porte numerate sul cortile. Stato civile (Ingresso 1) e Anagrafe (A) hanno le porte su Via Garibaldi, ai lati del portone.</p></header>
<div class="sx">
 <div class="piante">
  <figure><figcaption>Piano terra</figcaption>${D.stampa.pt}</figure>
  <figure><figcaption>Primo piano</figcaption>${D.stampa.pp}</figure>
 </div>
 <ul class="legenda"><li><i class="totem"></i>Totem informativo</li><li><i class="tondo"></i>Ingressi del piano terra</li><li><i class="quadro"></i>Stanze del primo piano</li><li><i class="chiaro"></i>Uffici aperti al pubblico</li><li><i class="asc"></i>Ascensore</li></ul>
 <div class="note">
  <p><strong>Totem informativo:</strong> ${esc(D.seiQui.charAt(0).toLowerCase() + D.seiQui.slice(1))}.</p>
  <p><strong>Primo piano:</strong> si sale dalla scala dell'Ingresso 3, ${esc(D.scala3)}, o dalla scala della portineria (Ingresso 10). L'ascensore è ${esc(D.ascensore)}.${senza ? ' ' + senza : ''}</p>
 </div>
 <div class="altrove"><h2>Non sono in questo palazzo</h2><ul>${fuori}</ul></div>
</div>
<div class="dx">
 <h2>Piano terra · porte sul cortile e su Via Garibaldi <span>Orari al pubblico</span></h2>
 <table>${gruppiPT}</table>
 <h2>Primo piano · scala dell'Ingresso 3 o ascensore <span>Orari al pubblico</span></h2>
 <table>${gruppiPP}</table>
</div>
<p class="piede">Centralino ${CENTRALINO} · URP Ingresso ${esc(D.urp.ingresso)}, ${esc(urpTel)} · Portineria Ingresso ${esc(D.portineria.ingresso)}, ${esc(orario(D.portineria.orari))}. Orari e uffici possono cambiare: in caso di dubbio chiedi all'URP o alla portineria. Pianta schematica, non in scala.</p>
</section>`;
  const CSS_A3 = `@page{size:420mm 297mm;margin:0}
.a3{width:420mm;height:297mm;padding:12mm 12mm 22mm;display:grid;grid-template-columns:176mm 1fr;grid-template-rows:auto 1fr;column-gap:10mm;row-gap:6mm}
.a3 header{grid-column:1/3;background:${C.blu};color:${C.bianco};border-radius:3mm;padding:5mm 9mm 5.5mm}
.a3 .sopra{margin:0;font-size:11pt;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.a3 h1{margin:.5mm 0 1mm;font-size:30pt;line-height:1.1;font-weight:700}
.a3 .sotto{margin:0;font-size:14pt;line-height:1.3}
.a3 .sx{display:flex;flex-direction:column;gap:3.5mm;min-height:0}
.a3 .piante{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.a3 figure{margin:0;background:${C['blu-velatura']};border:1px solid ${C.linee};border-radius:2.5mm;padding:3mm 3mm 2mm}
.a3 figcaption{font-size:14pt;font-weight:700;color:${C['blu-scuro']};margin:0 0 1mm 1mm}
.a3 .legenda{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:1.5mm 4mm;font-size:10pt}
.a3 .legenda li{display:flex;align-items:center;gap:1.8mm}
.a3 .legenda i{display:inline-block;width:4.2mm;height:4.2mm;background:${C.blu}}
.a3 .legenda .tondo{border-radius:50%}.a3 .legenda .quadro{border-radius:1mm}
.a3 .legenda .totem{border-radius:50%;background:${C.verde}}
.a3 .legenda .chiaro{opacity:.3}
.a3 .legenda .asc{background:${C.bianco};border:.6mm solid ${C.blu};border-radius:.6mm;width:3.4mm;height:4.6mm}
.a3 .note p{margin:0 0 1.2mm;font-size:10.5pt;line-height:1.35}
.a3 .altrove{border-top:2px solid ${C.blu};padding-top:2.5mm}
.a3 .altrove h2{margin:0 0 1.5mm;font-size:11pt;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${C.grigio}}
.a3 .altrove ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr 1fr;gap:2mm 5mm}
.a3 .altrove li{font-size:9.5pt;line-height:1.28}
.a3 .tel{white-space:nowrap}
.a3 .dx{min-height:0;--s:1}
.a3 .dx h2{display:flex;justify-content:space-between;gap:4mm;margin:0 0 1mm;padding-bottom:1.2mm;border-bottom:2px solid ${C.blu};font-size:calc(11pt*var(--s));font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${C.grigio}}
.a3 .dx h2 span{flex:0 0 70mm}
.a3 .dx table+h2{margin-top:calc(4mm*var(--s))}
.a3 table{width:100%;border-collapse:collapse}
.a3 tbody{border-bottom:1px solid ${C.linee};break-inside:avoid}
.a3 th{width:10mm;vertical-align:top;padding:calc(.8mm*var(--s)) 0 0;text-align:left}
.a3 .b{display:inline-flex;align-items:center;justify-content:center;width:7mm;height:7mm;border-radius:50%;background:${C.blu};color:${C.bianco};font-size:11pt;font-weight:700}
.a3 .b.q{border-radius:1.2mm}
.a3 td{vertical-align:top;font-size:calc(11pt*var(--s));line-height:1.3;padding:calc(.5mm*var(--s)) 0}
.a3 tbody tr:first-child td{padding-top:calc(1.5mm*var(--s))}
.a3 td.porta{padding-top:calc(1.6mm*var(--s));font-size:calc(9.5pt*var(--s));color:${C.grigio}}
.a3 td.n{font-weight:700;padding-right:4mm}
.a3 td.n .stanza,.a3 td.n .x{font-weight:400}.a3 td.n .x{color:${C.grigio}}
.a3 td.blu{color:${C.blu}}
.a3 td.o{width:70mm;white-space:nowrap}
.a3 tbody tr:last-child td{padding-bottom:calc(1.5mm*var(--s))}
.a3 .piede{left:12mm;right:12mm;bottom:7mm;padding-top:2.5mm;font-size:10pt;line-height:1.3}
`;

  // ---------- Stampa in PDF: il testo si adatta al riquadro (mai sotto il 75%) ----------
  async function pdf(corpo, css, file, titolo, larg, alt) {
    const p = await ctx.newPage();
    await p.setViewportSize({ width: Math.round(larg / 25.4 * 96), height: Math.round(alt / 25.4 * 96) });
    await p.goto('https://prova.test/vuota');
    await p.setContent(`<!doctype html><html lang="it"><head><meta charset="utf-8"><title>${esc(titolo)}</title><style>${CSS}${css}</style></head><body>${corpo}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    const ridotti = await p.evaluate(() => {
      const out = [];
      // sui cartelli A4 il testo prima cresce finché c'è posto (fino a 1,5 volte), poi in ogni riquadro si riduce se non ci sta
      const troppo = (el) => el.scrollHeight > el.clientHeight + 3 || [...el.querySelectorAll('.altri')].some((a) => a.offsetTop < (a.previousElementSibling ? a.previousElementSibling.offsetTop + a.previousElementSibling.offsetHeight : 0));
      document.querySelectorAll('.corpo,.dx').forEach((el) => {
        let s = 1;
        if (el.classList.contains('corpo')) { while (s < 1.5) { el.style.setProperty('--s', s + 0.05); if (troppo(el)) { el.style.setProperty('--s', s); break; } s = Math.round((s + 0.05) * 100) / 100; } }
        while (troppo(el) && s > 0.75) { s = Math.round((s - 0.02) * 100) / 100; el.style.setProperty('--s', s); }
        const sec = el.closest('section');
        if (s !== 1) out.push((sec && sec.getAttribute('aria-label')) + ': testo al ' + Math.round(s * 100) + '%');
        if (troppo(el)) out.push((sec && sec.getAttribute('aria-label')) + ': NON CI STA');
      });
      const sx = document.querySelector('.a3 .sx'); if (sx && sx.scrollHeight > sx.clientHeight + 1) out.push('A3, colonna di sinistra: NON CI STA');
      return out;
    });
    await p.pdf({ path: path.join(DEST, file), preferCSSPageSize: true, printBackground: true });
    await p.close();
    return ridotti;
  }
  const r4 = await pdf(a4, CSS_A4, 'cartelli-ingressi-A4.pdf', 'Municipio di Marsala – Cartelli degli ingressi', 297, 210);
  const r3 = await pdf(a3, CSS_A3, 'mappa-uffici-A3.pdf', 'Municipio di Marsala – Dove sono gli uffici', 420, 297);
  [...r4, ...r3].forEach((t) => console.log('  ' + t));
  console.log('ok: ' + D.porte.length + ' cartelli A4, mappa A3 e piante in ' + path.relative(RADICE, DEST));
  await browser.close();
  if ([...r4, ...r3].some((t) => /NON CI STA/.test(t))) process.exit(1);
})();
