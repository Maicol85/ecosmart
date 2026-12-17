/* Sonda de la PARTE 4 · puntos 5 y 6 del lote 44 — la escala que una captura hereda.
   Datos FICTICIOS: imágenes generadas con canvas. */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ARCH = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const DIR = path.dirname(ARCH);
const srv = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split('?')[0]);
  if (f === '/') f = '/' + path.basename(ARCH);
  try { const b = fs.readFileSync(path.join(DIR, f));
        r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(b); }
  catch (e) { r.writeHead(404); r.end('no'); }
});
await new Promise(res => srv.listen(0, '127.0.0.1', res));
const PORT = srv.address().port;
const br = await chromium.launch({ channel: 'chrome' });
const pg = await br.newPage();
pg.on('pageerror', e => console.log('  [pageerror]', String(e).slice(0, 200)));
await pg.addInitScript(() => { try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {} });
await pg.goto('http://127.0.0.1:' + PORT + '/' + path.basename(ARCH), { waitUntil: 'load' });
await pg.waitForTimeout(2500);

const R = await pg.evaluate(async () => {
  const out = { toasts: [] };
  window.toast = m => out.toasts.push(String(m));
  window.avisoProp = async () => true;
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  function jpg(t, w, h) {
    const cv = document.createElement('canvas'); cv.width = w || 600; cv.height = h || 400;
    const g = cv.getContext('2d'); g.fillStyle = '#123'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#fff'; g.font = '30px sans-serif'; g.fillText(String(t), 20, 60);
    return cv.toDataURL('image/jpeg', 0.92);
  }
  function blobDe(u) { const i = u.indexOf(','); const b = atob(u.slice(i + 1));
    const a = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) a[k] = b.charCodeAt(k);
    return new Blob([a], { type: 'image/jpeg' }); }

  out.piezas = { escDeOrigen: typeof window._capturaEscalaDeOrigen,
                 heredAplicar: typeof window._medEscHeredAplicar };

  await imgCompressLoad(blobDe(jpg('ORIGEN FICTICIO')), 0, 'estudio');

  // ── (A) ORIGEN CALIBRADO A MANO → la captura hereda ────────────────────────
  await medImagenAbrir(0); await esperar(900);
  medToggle && medToggle(); await esperar(400);
  out.a_calibrandoOrigen = !!_medCalibrando;
  _medCalib = { mmPorPx: 0.5, mmRef: 100 }; _medCalibrando = false;
  out.a_anchoOrigen = (_cineDatos && _cineDatos.loops[_cineDatos.i].d.cols) | 0;
  out.a_fraseOrigen = _medCalFrase();
  cineCapturar(); await esperar(1500);
  out.a_slots = imgSlots.length;
  out.a_hered = JSON.stringify(imgSlots[1] && imgSlots[1]._medEscHered || null);

  // abrir la captura y encender la medición
  try { cineCerrarTodo && cineCerrarTodo(); } catch (e) {}
  await esperar(400);
  await medImagenAbrir(1); await esperar(900);
  out.a_anchoCap = (_cineDatos && _cineDatos.loops[_cineDatos.i].d.cols) | 0;
  out.a_loopTrae = !!(_cineDatos && _cineDatos.loops[_cineDatos.i].escHered);
  medToggle && medToggle(); await esperar(500);
  out.a_calibEnCap = JSON.stringify(_medCalib);
  out.a_calibrandoEnCap = !!_medCalibrando;
  out.a_fraseEnCap = _medCalFrase();
  out.a_escalaEn = JSON.stringify(_medEscalaEn({ x: 50, y: 50 }));

  // ── (punto 6) MEDIR ENCIMA DE LA CAPTURA NO FALLA ──────────────────────────
  try {
    _medHerr = 'dist';
    _medPuntos = [{ x: 100, y: 100 }, { x: 300, y: 100 }];
    const e2 = _medEscalaEn({ x: 100, y: 100 });
    out.p6_mm = e2.ok ? (200 * e2.mmPorPx) : ('NO: ' + e2.motivo);
    out.p6_err = '';
  } catch (e) { out.p6_err = String(e); }
  // y capturar OTRA VEZ, encima de la captura
  const antes = imgSlots.length;
  cineCapturar(); await esperar(1500);
  out.p6_capSobreCap = antes + '->' + imgSlots.length;
  out.p6_herChain = JSON.stringify(imgSlots[2] && imgSlots[2]._medEscHered || null);

  // ── (B) CONTROL NEGATIVO: origen SIN escala y SIN calibrar ─────────────────
  try { cineCerrarTodo && cineCerrarTodo(); } catch (e) {}
  await esperar(400);
  await imgCompressLoad(blobDe(jpg('SIN ESCALA')), 9, 'estudio');
  const iSin = imgSlots.findIndex((s, i) => s && i >= 3);
  out.b_idx = iSin;
  await medImagenAbrir(iSin); await esperar(900);
  medToggle && medToggle(); await esperar(400);
  out.b_calibrando = !!_medCalibrando;
  _medCalibrando = false;   // salir del modo calibrar sin calibrar
  cineCapturar(); await esperar(1500);
  out.b_hered = JSON.stringify(imgSlots[iSin + 1] && imgSlots[iSin + 1]._medEscHered || null);
  try { cineCerrarTodo && cineCerrarTodo(); } catch (e) {}
  await esperar(300);
  await medImagenAbrir(iSin + 1); await esperar(900);
  medToggle && medToggle(); await esperar(400);
  out.b_calibrandoEnCap = !!_medCalibrando;
  out.b_calibEnCap = JSON.stringify(_medCalib);
  return out;
});
console.log(JSON.stringify(R, null, 1));
await br.close(); srv.close(); process.exit(0);
