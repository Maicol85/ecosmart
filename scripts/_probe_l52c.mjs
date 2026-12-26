/* LOTE 52 — tercera sonda: el caso `solo-app` de un area (fila VACIA, campo CARGADO) y el toque
   del circulo de la tabla vacia de Simpson. */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (e, d) => { if (e) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' }); s.end(d); });
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;
const b = await chromium.launch({ channel: 'chrome' });
const pg = await b.newPage();
await pg.setViewportSize({ width: 1440, height: 900 });
await pg.goto(`http://127.0.0.1:${port}/index.html`);
await pg.evaluate(() => { try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {} });
await pg.reload();
await pg.waitForFunction(() => typeof window.generarInforme === 'function', null, { timeout: 60000 });
const R = await pg.evaluate(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJOAv7FW7gkAAAAAElFTkSuQmCC';
  const o = { arbol: String(window._cineAbrir || '').indexOf('_pasoDeLista') >= 0 ? 'VIVO' : 'BASE' };
  const toasts = []; const tr = window.toast; window.toast = m => toasts.push(String(m));
  try { imgVaciar(); } catch (e) {}
  try { imgSlots[0] = { dataURL: PX }; imgRender(); } catch (e) {}
  /* El campo del informe CARGADO antes de abrir el visor. */
  try { const el = document.getElementById('ai_area'); el.value = '21.5';
        el.dispatchEvent(new Event('input', { bubbles:true })); } catch (e) {}
  await esp(300);
  try {
    medFijaAbrirIdx(0); await esp(900);
    if (!window._medOn) { medToggle(); await esp(250); }
    medHerramienta('area'); await esp(300);
    document.getElementById('cine-est-area-ai').click(); await esp(350);
    const c = document.querySelector('#cine-med-barra [data-med-circ="area.ai"]');
    o.hayCirc = !!c;
    o.color = c ? (c.getAttribute('aria-pressed') === 'true' ? 'VERDE' : 'ROJO') : '-';
    o.tip = c ? (c.getAttribute('title') || '').slice(0, 90) : '';
    o.filaTxt = c ? ((c.closest('tr') || {}).textContent || '') : '';
    o.notaEsBoton = c ? !!((c.closest('tr') || {}).querySelector('[data-med-appfila]')) : false;
    toasts.length = 0;
    if (c) c.click(); await esp(500);
    o.toqueToast = toasts.join(' // ');
    o.campoDespues = (document.getElementById('ai_area') || {}).value;
  } catch (e) { o.errA = String(e && e.message || e); }
  /* El circulo de la tabla vacia de Simpson: tocarlo contesta y no escribe. */
  try {
    const f0 = (document.getElementById('fevi') || {}).value;
    medHerramienta('simpson'); await esp(500);
    const cs = document.querySelector('#cine-simp-uni [data-simp-circ]');
    toasts.length = 0;
    if (cs) cs.click(); await esp(450);
    o.simpToque = toasts.join(' // ');
    o.feviAntes = f0; o.feviDespues = (document.getElementById('fevi') || {}).value;
    o.vdfvi = (document.getElementById('vdfvi') || {}).value;
  } catch (e) { o.errB = String(e && e.message || e); }
  window.toast = tr;
  try { cineDescartar(); } catch (e) {}
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close();
