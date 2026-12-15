/*
 * SONDA DEL LOTE 43 · PUNTO A (segunda mitad) — EL VIAJE AL DISCO Y LA VUELTA.
 *
 * El punto A del pedido sospecha que «el camino real (o el de apertura del visor) saltea un
 * tramo». El de importacion no lo saltea —lo mide `_probe_l43a.mjs`—; el de APERTURA DESDE EL
 * DISCO si: `_cineRegistro` no guarda `geVista` ni `geAba`, y `_cineDesdeRegistro` arma un `d`
 * sin esos dos campos. Esta sonda lo mide en Chrome real:
 *   importar por el <input> de verdad → guardar → cerrar → reabrir por `cineAbrirGuardado`
 *   (que es lo que llama el toque en la tarjeta de «Archivos del estudio») → leer la etiqueta.
 *
 * ⚠️ LOS ARCHIVOS DE MUESTRA SE LEEN Y NADA MAS.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE  = process.env.ECO_FILE || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const LOOPS = process.env.ECO_LOOPS || '/Users/maicoldossantos/Desktop/Imagenes Anahi/2026-12-14/Loops';
const CASO  = process.argv[2] || '20261214-3_13_2Dcolor_QCEASP0O.dcm';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);

const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try {
      const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || nom;
      const p = join(raiz, rel);
      if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': extname(p) === '.html' ? 'text/html; charset=utf-8' : 'application/octet-stream' })
        .end(await readFile(p));
    } catch { try { if (!rq.headersSent) rq.writeHead(404); rq.end('no'); } catch {} }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});

const nav = await _pw.chromium.launch({ channel: 'chrome' });
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
pg.on('pageerror', e => console.log('  !! pageerror: ' + e.message));
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2800);

console.log('arbol: ' + (await pg.evaluate('typeof _dcmGeAbanicoPlan === "function" ? "con abanico" : "linea base"')));

/* El estudio necesita un uuid para que el cineloop se pueda guardar: es lo que pide
   `_cinePuedeGuardar`. El toggle viene encendido de fabrica. */
await pg.evaluate(`(() => {
  _imgUuidActual = '11111111-2222-4333-8444-555555555555';
  try { showTab('imagenes'); } catch (e) {}
})()`);
await pg.waitForTimeout(400);

const inp = await pg.$('#dcmimg-file-input');
await inp.setInputFiles(join(LOOPS, CASO));
for (let i = 0; i < 160; i++) {
  if (await pg.evaluate('!!(window._cineDatos && _cineDatos.loops && _cineDatos.loops.length)')) break;
  await pg.waitForTimeout(500);
}

const antes = await pg.evaluate(`(() => {
  const L = _cineDatos.loops[_cineDatos.i | 0], d = L.d;
  const cv = document.getElementById('cine-cv');
  return { geVista: String(d.geVista || ''), aba: !!d.geAba, cols: d.cols, filas: d.filas,
           lienzo: cv ? [cv.width, cv.height] : null,
           etiqueta: String((document.getElementById('cine-cual') || {}).textContent || '').slice(0, 110),
           ayudaDiceReconstruida: /NO es la imagen original/.test(String((document.getElementById('cine-ayuda') || {}).textContent || '')),
           ayudaDiceCalibrar: /hay que calibrar/.test(String((document.getElementById('cine-ayuda') || {}).textContent || '')) };
})()`);
console.log('ANTES de guardar (recien importado):');
console.log('  ' + JSON.stringify(antes));

/* Se guarda con el boton de siempre y se reabre con la MISMA funcion que llama el toque en la
   tarjeta de «Archivos del estudio» (`cineAbrirGuardado`). */
const viaje = await pg.evaluate(`(async () => {
  const ok = await cineGuardarActual();
  if (!ok) return { guardo: false };
  const ids = [];
  try { const rs = await CeiboCine.listar ? await CeiboCine.listar('11111111-2222-4333-8444-555555555555') : []; (rs||[]).forEach(r => ids.push(r.id)); } catch (e) {}
  return { guardo: true, ids: ids };
})()`);
console.log('guardado: ' + JSON.stringify(viaje));

if (viaje.guardo && viaje.ids && viaje.ids.length) {
  await pg.evaluate(`(() => { try { cineDescartar(); } catch (e) {} })()`);
  await pg.waitForTimeout(500);
  await pg.evaluate(`cineAbrirGuardado(${JSON.stringify(viaje.ids[0])})`);
  await pg.waitForTimeout(2500);
  const dsp = await pg.evaluate(`(() => {
    const D = window._cineDatos;
    if (!D || !D.loops || !D.loops.length) return { abierto: false };
    const L = D.loops[D.i | 0], d = L.d;
    const cv = document.getElementById('cine-cv');
    const ay = String((document.getElementById('cine-ayuda') || {}).textContent || '');
    return { abierto: true, geVista: String(d.geVista || '(no viene)'), aba: !!d.geAba,
             cols: d.cols, filas: d.filas, lienzo: cv ? [cv.width, cv.height] : null,
             etiqueta: String((document.getElementById('cine-cual') || {}).textContent || '').slice(0, 110),
             ayudaDiceReconstruida: /NO es la imagen original/.test(ay),
             ayudaDiceCalibrar: /hay que calibrar/.test(ay),
             ayudaDiceRecomprime: /recomprime a JPEG/.test(ay) };
  })()`);
  console.log('DESPUES de reabrir desde el disco:');
  console.log('  ' + JSON.stringify(dsp));
}
await nav.close(); srv.close(); process.exit(0);
