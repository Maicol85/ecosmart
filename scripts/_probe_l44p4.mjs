/* Sonda A/B de la PARTE 4 del lote 44 — adónde va una captura del visor.
   Datos FICTICIOS: imágenes generadas con canvas, ningún archivo de paciente.
   Uso: node scripts/_probe_l44p4.mjs [ruta/al/index.html] */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ARCH = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const DIR = path.dirname(ARCH);
const srv = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split('?')[0]);
  if (f === '/') f = '/' + path.basename(ARCH);
  const p = path.join(DIR, f);
  try { const b = fs.readFileSync(p);
        r.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
        r.end(b); }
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
  const _t = window.toast;
  window.toast = function (m) { out.toasts.push(String(m)); };
  window.avisoProp = async function (t, x) { out.toasts.push('AVISO:' + t + '|' + x); return true; };

  // ── tres imágenes ficticias en la biblioteca ───────────────────────────────
  function jpg(txt, w, h) {
    const cv = document.createElement('canvas'); cv.width = w || 400; cv.height = h || 300;
    const g = cv.getContext('2d');
    g.fillStyle = '#123'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#fff'; g.font = '28px sans-serif'; g.fillText(String(txt), 20, 60);
    return cv.toDataURL('image/jpeg', 0.9);
  }
  function blobDe(url) {
    const i = url.indexOf(','); const b = atob(url.slice(i + 1));
    const a = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) a[k] = b.charCodeAt(k);
    return new Blob([a], { type: 'image/jpeg' });
  }
  out.piezas = { capturaSlotDestino: typeof window._capturaSlotDestino,
                 capturaALaBiblioteca: typeof window._capturaALaBiblioteca };

  for (let k = 0; k < 3; k++) {
    await imgCompressLoad(blobDe(jpg('FICTICIA ' + k)), k, 'estudio');
  }
  out.slotsIni = imgSlots.length;
  out.llenosIni = imgSlots.filter(s => s && s.dataURL).length;

  const resumen = () => (imgSlots || []).map((s, i) =>
    s ? (i + ':' + (s.origen || '?') + (s.noPdf ? ':fuera' : ':enPDF') + ':' + (s.calidad || '?')) : (i + ':vacio'));

  // ── abrir el slot 1 y capturar ─────────────────────────────────────────────
  const ab = await medImagenAbrir(1);
  await new Promise(r => setTimeout(r, 900));
  out.abrio = !!ab;
  out.navAlAbrir = JSON.stringify(_cineNav);

  let cinesAntes = 0;
  try { cinesAntes = (await CeiboCine.listar()).length; } catch (e) { cinesAntes = -1; }

  cineCapturar();
  await new Promise(r => setTimeout(r, 1400));
  out.trasCap1 = resumen();
  out.navTrasCap1 = JSON.stringify(_cineNav);
  out.listaTrasCap1 = JSON.stringify(_cineNavLista());

  cineCapturar();
  await new Promise(r => setTimeout(r, 1400));
  out.trasCap2 = resumen();
  out.lista2 = JSON.stringify(_cineNavLista());

  let cinesDespues = 0;
  try { cinesDespues = (await CeiboCine.listar()).length; } catch (e) { cinesDespues = -1; }
  out.cines = cinesAntes + '->' + cinesDespues;

  // ── el PDF: las capturas NO salen ──────────────────────────────────────────
  out.enPdf = (typeof infMinCapturas === 'function')
    ? JSON.stringify(infMinCapturas().map(x => x.i)) : 'n/d';

  // ── tocar «＋ PDF» de la captura la mete ───────────────────────────────────
  try { if (typeof imgTogglePdf === 'function') imgTogglePdf(null, 2); } catch (e) { out.togErr = String(e); }
  out.enPdfTrasTocar = (typeof infMinCapturas === 'function')
    ? JSON.stringify(infMinCapturas().map(x => x.i)) : 'n/d';

  // ── control: sin origen en la biblioteca, va al final ──────────────────────
  try { cineCerrarTodo && cineCerrarTodo(); } catch (e) {}
  await new Promise(r => setTimeout(r, 400));
  _cineNav = null;
  const url0 = jpg('SUELTA', 400, 300);
  const _r = await _medLoopDeDataURL(url0, 'suelta');
  if (_r.loop) { _cineAbrir([_r.loop], 'bib'); await new Promise(r => setTimeout(r, 800)); }
  out.navSuelta = JSON.stringify(_cineNav);
  cineCapturar();
  await new Promise(r => setTimeout(r, 1400));
  out.trasCapSuelta = resumen();

  window.toast = _t;
  return out;
});

console.log(JSON.stringify(R, null, 1));
await br.close();
srv.close();
process.exit(0);
