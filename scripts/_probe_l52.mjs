/* ══════════════════════════════════════════════════════════════════════════════════════════════
   LOTE 52 — LA SONDA DE LAS CUATRO REGLAS, CON IMAGENES FICTICIAS
   ══════════════════════════════════════════════════════════════════════════════════════════════
   Imagenes sinteticas (un PNG de 2x2 generado aca), nunca reales. Corre contra el arbol vivo y
   contra uno base para poder comparar; el detector de que son dos arboles mira la FUENTE de una
   funcion y no una variable, que es la trampa ya escrita en este repositorio.
   ══════════════════════════════════════════════════════════════════════════════════════════════ */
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

  /* ── FIXTURE: dos imagenes fijas en la grilla del estudio ───────────────────────────── */
  try { imgVaciar(); } catch (e) {}
  try {
    imgSlots[0] = { dataURL: PX, nombre: 'ficticia 1' };
    imgSlots[1] = { dataURL: PX, nombre: 'ficticia 2' };
    if (typeof imgRender === 'function') imgRender();
  } catch (e) { o.fixErr = String(e && e.message || e); }
  await esp(300);

  /* ── (1) MEDIR QUEDA PRENDIDO AL CAMBIAR DE IMAGEN ─────────────────────────────────── */
  try {
    medFijaAbrirIdx(0); await esp(900);
    o.abrio = !!document.getElementById('cine-ov');
    o.navAlAbrir = window._cineNav ? JSON.stringify(window._cineNav) : 'null';
    o.modoAlAbrir = !!window._medOn;                       // modo minimo: falso
    if (!window._medOn) { medToggle(); await esp(250); }
    medHerramienta('area'); await esp(250);
    o.antesOn = !!window._medOn; o.antesHerr = String(window._medHerr);
    const bs = document.getElementById('cine-imgsig');
    o.hayTriangulo = !!bs && bs.style.display !== 'none';
    o.triDis = bs ? bs.getAttribute('aria-disabled') : '?';
    if (bs) bs.click();
    await esp(1100);
    o.navDespues = window._cineNav ? JSON.stringify(window._cineNav) : 'null';
    o.despuesOn = !!window._medOn;
    o.despuesHerr = String(window._medHerr);
    o.despuesGrupo = String(window._medGrupo);
    o.botonDice = (document.getElementById('cine-medir') || {}).textContent || '';
    o.minimo = !!(document.getElementById('cine-ov') || {}).classList
      && document.getElementById('cine-ov').classList.contains('cine-min');
    o.herrPintada = Array.from(document.querySelectorAll('#cine-side .cine-selbtn'))
      .filter(x => /background:\s*var\(--/.test(x.getAttribute('style') || '')).map(x => x.textContent).join('|');
    o.trazoPend = window._medTrazo == null && (window._medPuntos || []).length === 0;
    /* Apagar a mano */
    const bm = document.getElementById('cine-medir'); if (bm) bm.click();
    await esp(300);
    o.trasApagar = !!window._medOn;
    if (!window._medOn) { medToggle(); await esp(200); }
    /* Volver atras con el otro triangulo */
    medHerramienta('dist'); await esp(200);
    const ba = document.getElementById('cine-imgant');
    if (ba) ba.click(); await esp(1100);
    o.volverOn = !!window._medOn; o.volverHerr = String(window._medHerr);
  } catch (e) { o.err1 = String(e && e.message || e); }

  /* ── (2) LAS CUATRO AREAS CON CIRCULO SIN VALOR ────────────────────────────────────── */
  try {
    if (!window._medOn) { medToggle(); await esp(200); }
    medHerramienta('area'); await esp(300);
    const res = {};
    for (const m of ['ai', 'ad', 'vdd', 'vds']) {
      const bq = document.getElementById('cine-est-area-' + m);
      if (!bq) { res[m] = 'sin boton'; continue; }
      bq.click(); await esp(320);
      const c = document.querySelector('#cine-med-barra [data-med-circ="area.' + m + '"]');
      const fila = Array.from(document.querySelectorAll('#cine-med-barra tr'))
        .filter(tr => (tr.textContent || '').indexOf('—') >= 0 && tr.querySelector('[data-med-circ^="area."]'));
      res[m] = c ? ('circ ' + (c.getAttribute('aria-pressed') === 'true' ? 'VERDE' : 'ROJO')) : 'SIN CIRCULO';
      if (c) res[m + '_tip'] = (c.getAttribute('title') || '').slice(0, 60);
      bq.click(); await esp(200);   // soltar la estructura
    }
    o.areas = res;
  } catch (e) { o.err2 = String(e && e.message || e); }

  /* ── (3) LA TABLA DE SIMPSON VACIA ─────────────────────────────────────────────────── */
  try {
    medHerramienta('simpson'); await esp(500);
    const uni = document.getElementById('cine-simp-uni');
    o.simpVisible = !!uni && uni.style.display !== 'none';
    o.simpTablas = uni ? uni.querySelectorAll('table').length : -1;
    o.simpFilas = uni ? uni.querySelectorAll('table tbody tr').length : -1;
    o.simpCab = uni ? Array.from(uni.querySelectorAll('table thead th')).map(t => t.textContent.trim()).filter(Boolean).join(' | ') : '';
    o.simpGuiones = uni ? (uni.querySelectorAll('table tbody td').length
      ? Array.from(uni.querySelectorAll('table tbody td')).map(t => t.textContent.trim()).join(',') : '') : '';
    const cs = uni ? uni.querySelector('[data-simp-circ]') : null;
    o.simpCirc = cs ? (cs.getAttribute('aria-pressed') === 'true' ? 'VERDE' : 'ROJO') : 'SIN CIRCULO';
    o.simpCircTip = cs ? (cs.getAttribute('title') || '').slice(0, 70) : '';
    o.simpPie = uni ? ((uni.textContent || '').indexOf('Trazá la diástole') >= 0) : false;
    /* (4) los botones */
    o.btnBib = document.querySelectorAll('#cine-ov #cine-simp-bib-u').length;
    o.btnPdf = document.querySelectorAll('#cine-ov #cine-simp-pdf-u').length;
    o.btnLimpiar = document.querySelectorAll('#cine-ov #cine-simp-limpiar-u').length;
    o.rotPdf = (document.getElementById('cine-simp-pdf-u') || {}).textContent || '(no esta)';
  } catch (e) { o.err3 = String(e && e.message || e); }

  try { cineDescartar(); } catch (e) {}
  try { imgVaciar(); } catch (e) {}
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close();
