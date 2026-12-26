/* LOTE 52 — segunda sonda: los botones CON tabla, y el circulo de un area con valor. */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (e, d) => {
    if (e) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
    s.end(d);
  });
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
  const toasts = []; const tr = window.toast; window.toast = m => { toasts.push(String(m)); };
  const avisos = []; const ar = window.avisoProp; window.avisoProp = (a, c) => { avisos.push(a + ' :: ' + c); return Promise.resolve(true); };
  try { imgVaciar(); } catch (e) {}
  try { imgSlots[0] = { dataURL: PX }; imgSlots[1] = { dataURL: PX }; imgRender(); } catch (e) {}
  /* La tabla GUARDADA con el estudio: es lo que `_simpFilasTabla` lee cuando no hay sesion. */
  try {
    document.getElementById('simpson_manual').value = JSON.stringify({
      vistas: [{ k:'a4c', vfd:120.4, vfs:50.2, vey:70.2, fevi:58.3 }],
      biplano: { vfd:118.1, vfs:49.0, vey:69.1, fevi:58.5 } });
  } catch (e) { o.semErr = String(e && e.message || e); }
  await esp(200);
  try {
    medFijaAbrirIdx(0); await esp(900);
    if (!window._medOn) { medToggle(); await esp(250); }
    medHerramienta('simpson'); await esp(600);
    const uni = document.getElementById('cine-simp-uni');
    o.filas = uni ? uni.querySelectorAll('table tbody tr').length : -1;
    o.bots = uni ? Array.from(uni.querySelectorAll('button')).map(x => x.id).filter(Boolean).join('|') : '';
    o.rot = (document.getElementById('cine-simp-pdf-u') || {}).textContent || '(no esta)';
    o.tip = (document.getElementById('cine-simp-pdf-u') || {}).title || '';
    o.rotLimpiar = (document.getElementById('cine-simp-limpiar-u') || {}).textContent || '';
    o.diceGuardada = uni ? ((uni.textContent || '').indexOf('guardada con el estudio') >= 0) : false;
    /* el boton que queda, con el estudio SIN guardar: suma un slot y no abre ningun cartel */
    const s0 = imgSlots.filter(x => x && x.dataURL).length;
    toasts.length = 0; avisos.length = 0;
    document.getElementById('cine-simp-pdf-u').click();
    await esp(1600);
    o.slotsAntes = s0; o.slotsDespues = imgSlots.filter(x => x && x.dataURL).length;
    o.toastGuardar = toasts.join(' // ');
    o.avisosGuardar = avisos.join(' // ') || '(ninguno)';
  } catch (e) { o.err4 = String(e && e.message || e); }
  /* ── el circulo de un area CON valor y el caso solo-app ─────────────────────────────── */
  try {
    medHerramienta('area'); await esp(300);
    document.getElementById('cine-est-area-ai').click(); await esp(300);
    /* valor medido a mano por la puerta del propio visor */
    if (typeof _medAreaValPoner === 'function') _medAreaValPoner('ai', 18.4);
    else if (typeof _medAreaVal !== 'undefined') { /* nada */ }
    await esp(60); _medEstado(); await esp(250);
    let c = document.querySelector('#cine-med-barra [data-med-circ="area.ai"]');
    o.aiConValor = c ? (c.getAttribute('aria-pressed') === 'true' ? 'VERDE' : 'ROJO') : 'SIN CIRCULO';
    o.aiFilaTxt = c ? (c.closest('tr') || {}).textContent : '';
    /* caso solo-app: el campo del informe cargado y la fila vacia */
    const el = document.getElementById('ai_area');
    if (el) { el.value = '21.5'; el.dispatchEvent(new Event('input', { bubbles:true })); }
    await esp(300); _medEstado(); await esp(250);
    c = document.querySelector('#cine-med-barra [data-med-circ="area.ai"]');
    o.soloAppColor = c ? (c.getAttribute('aria-pressed') === 'true' ? 'VERDE' : 'ROJO') : 'SIN CIRCULO';
    o.soloAppNota = c ? ((c.closest('tr') || {}).textContent || '').indexOf('en la app') >= 0 : false;
    toasts.length = 0;
    if (c) c.click(); await esp(400);
    o.toqueVerde = toasts.join(' // ');
    o.campoTrasToque = (document.getElementById('ai_area') || {}).value;
  } catch (e) { o.err5 = String(e && e.message || e); }
  window.toast = tr; window.avisoProp = ar;
  try { cineDescartar(); } catch (e) {}
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close();
