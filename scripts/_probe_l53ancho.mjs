/* LOTE 53 — SONDA DEL ANCHO (solo lectura). Mide la tabla de Simpson CON superficie corporal
   —que es cuando tiene nueve columnas— en el panel integrado y en la columna de una vista, a
   varios anchos de ventana. Imagenes FICTICIAS. */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (e, d) => {
    if (e) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
    s.end(d); });
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;
const b = await chromium.launch({ channel: 'chrome' });
const pg = await b.newPage();
const out = {};
for (const W of [1440, 1200, 1024, 820]) {
  await pg.setViewportSize({ width: W, height: 900 });
  await pg.goto(`http://127.0.0.1:${port}/index.html`);
  await pg.evaluate(() => { try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {} });
  await pg.reload();
  await pg.waitForFunction(() => typeof window.generarInforme === 'function', null, { timeout: 60000 });
  out['w' + W] = await pg.evaluate(async () => {
    const esp = ms => new Promise(r => setTimeout(r, ms));
    const set = (id, v) => { const e = document.getElementById(id); if (!e) return false;
      e.value = v; e.dispatchEvent(new Event('input', { bubbles:true }));
      e.dispatchEvent(new Event('change', { bubbles:true })); return true; };
    const o = {};
    set('peso', '72'); set('talla', '172');
    await esp(300);
    o.bsa = (typeof getBSA === 'function') ? getBSA() : null;
    try {
      const cv = document.createElement('canvas'); cv.width = 400; cv.height = 300;
      const c2 = cv.getContext('2d'); imgSlots.length = 0;
      for (let i = 0; i < 2; i++) { c2.fillStyle = ['#123', '#231'][i]; c2.fillRect(0, 0, 400, 300);
        imgSlots.push({ dataURL: cv.toDataURL('image/jpeg', 0.7), calidad:'media', origen:'estudio' }); }
      imgRender(); await esp(250);
      window.avisoProp = () => Promise.resolve(true);
      medFijaAbrirIdx(0); await esp(1200);
      if (!window._medOn) { medToggle(); await esp(300); }
      try { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; } catch (e) {}
      medHerramienta('simpson'); await esp(500);
      /* Un par COMPLETO, para que la tabla tenga su fila ancha de verdad */
      const mk = r => { const p = []; for (let k = 0; k < 24; k++) {
        const a = Math.PI * k / 23; p.push({ x: 200 + r * Math.cos(a), y: 150 + r * 1.6 * Math.sin(a) }); } return p; };
      _simpAceptar(mk(55)); await esp(150); medSimpsonConfirmar(); await esp(400);
      _simpAceptar(mk(38)); await esp(150); medSimpsonConfirmar(); await esp(500);
      const uni = document.getElementById('cine-simp-uni');
      const t = uni ? uni.querySelector('table') : null;
      o.filas = (window._simpFilasTabla ? _simpFilasTabla() : []).map(f => f.rot).join(',');
      o.panelW = uni ? uni.clientWidth : -1;
      o.tablaW = t ? Math.round(t.getBoundingClientRect().width) : -1;
      o.scrollW = t ? t.scrollWidth : -1;
      o.desborde = (t && uni) ? (t.scrollWidth - uni.clientWidth) : -1;
      o.cols = t ? Array.from(t.querySelectorAll('thead th')).map(x => x.textContent.trim() || '○').join(' | ') : '';
      o.colW = t ? Array.from(t.querySelectorAll('thead th')).map(x => Math.round(x.getBoundingClientRect().width)).join(',') : '';
      /* La celda mas angosta y si el texto de un th se envuelve */
      o.thAlto = t ? Array.from(t.querySelectorAll('thead th')).map(x => Math.round(x.getBoundingClientRect().height)).join(',') : '';
      /* El circulo: entra? */
      const c = uni ? uni.querySelector('[data-simp-circ]') : null;
      const rc = c ? c.getBoundingClientRect() : null;
      const ru = uni ? uni.getBoundingClientRect() : null;
      o.circDentro = (rc && ru) ? (rc.right <= ru.right + 0.5) : 'n/a';
      o.circRight = rc ? Math.round(rc.right) : -1;
      o.uniRight = ru ? Math.round(ru.right) : -1;
      /* Ahora en la COLUMNA de una vista: se abre la segunda vista */
      o.colVista = 'n/a';
      try {
        const add = document.getElementById('cine-add-b');
        if (add && add.style.display !== 'none') { add.click(); await esp(900); }
        const fa = document.getElementById('cine-simp-fila');
        const fb = document.getElementById('b-cine-simp-fila');
        o.colVista = 'A=' + (fa ? fa.clientWidth : -1) + ' B=' + (fb ? fb.clientWidth : -1);
        const ta = fa ? fa.querySelector('table') : null;
        o.colTablaW = ta ? ta.scrollWidth : -1;
        o.colDesborde = (ta && fa) ? (ta.scrollWidth - fa.clientWidth) : -1;
      } catch (e) { o.errCol = String(e && e.message || e); }
    } catch (e) { o.err = String(e && e.message || e); }
    try { cineDescartar(); } catch (e) {}
    return o;
  });
}
console.log(JSON.stringify(out, null, 1));
await b.close(); srv.close(); process.exit(0);
