/*
 * SONDA DEL LOTE 43 · PUNTO A — el abanico POR EL CAMINO REAL.
 *
 * La sonda del lote 42 (`_probe_l42b.mjs`) llamaba `_dcmImgLeer` y `_dcmCrudoAFrags` A MANO.
 * Esta NO: pone los archivos en el <input type=file> de verdad («Archivos del estudio»),
 * deja que la app importe sola y despues mide lo que quedo — el descriptor del loop abierto,
 * la etiqueta del visor y el TAMAÑO REAL del lienzo y del cuadro dibujado.
 *
 * Y mide las dos cosas en la MISMA pagina: el camino real y la llamada directa sobre los
 * MISMOS bytes, para que la diferencia —si la hay— sea del camino y no del archivo.
 *
 * ⚠️ LOS ARCHIVOS DE MUESTRA SE LEEN Y NADA MAS. No se copian al repo, no se mueven, no se
 * escriben. Se le pasan al <input> por `setInputFiles` desde su ruta original.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE  = process.env.ECO_FILE || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const LOOPS = process.env.ECO_LOOPS || '/Users/maicoldossantos/Desktop/Imagenes Anahi/2026-12-14/Loops';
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
const ctx = await nav.newContext({ viewport: { width: 1400, height: 950 } });
const pg = await ctx.newPage();
pg.on('pageerror', e => console.log('  !! pageerror: ' + e.message));
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
/* ECO_URL apunta la sonda al sitio PUBLICADO en vez de al arbol local: es la unica forma de
   medir lo que el navegador del medico recibe de verdad. Sin ella, el servidor local de arriba. */
const URL0 = process.env.ECO_URL || ('http://127.0.0.1:' + port + '/' + nom);
await pg.goto(URL0, { waitUntil: 'load', timeout: 180000 });
console.log('abierto: ' + URL0);
console.log('sello del pie: ' + await pg.evaluate("(() => { const e = document.getElementById('eco-build-sello'); return e ? e.textContent : '(sin pie)'; })()").catch(() => '?'));
await pg.waitForTimeout(2800);

const base = await pg.evaluate('({ b: typeof window._dcmClasificar === "function" && typeof _dcmGeAbanicoPlan === "function" })')
  .catch(() => ({ b: false }));
console.log('arbol con el abanico (lote 42 B): ' + (base.b ? 'SI' : 'NO (linea base)'));
console.log('');

/* Deja la app sin nada abierto antes de cada archivo. */
async function limpiar() {
  await pg.evaluate(`(() => {
    try { if (typeof cineDescartar === 'function') cineDescartar(); } catch (e) {}
    try { const o = document.getElementById('cine-ov'); if (o) o.style.display = 'none'; } catch (e) {}
    try { window.__l43 = null; } catch (e) {}
  })()`);
}

async function porElCaminoReal(ruta) {
  await limpiar();
  /* (1) EL CAMINO REAL: la pestaña Imagenes, y los archivos puestos en el <input> de verdad. */
  await pg.evaluate(`(() => { try { showTab('imagenes'); } catch (e) {} })()`);
  await pg.waitForTimeout(400);
  const inp = await pg.$('#dcmimg-file-input');
  if (!inp) return { error: 'no existe #dcmimg-file-input' };
  await inp.setInputFiles(ruta);
  /* Se espera a que el visor de cineloop este abierto con cuadros, o a que pasen 60 s. */
  for (let i = 0; i < 120; i++) {
    const listo = await pg.evaluate(`(() => {
      try { return !!(window._cineDatos && _cineDatos.loops && _cineDatos.loops.length); } catch (e) { return false; }
    })()`);
    if (listo) break;
    await pg.waitForTimeout(500);
  }
  return await pg.evaluate(`(() => {
    const R = {};
    const D = window._cineDatos;
    if (!D || !D.loops || !D.loops.length) { R.abierto = false; return R; }
    R.abierto = true;
    const L = D.loops[D.i | 0];
    const d = L && L.d;
    R.nombre = String((L && L.nombre) || '');
    R.cuadros = d ? (d.nFrames | 0) : 0;
    R.geVista = d ? String(d.geVista || '') : '(sin d)';
    R.geAba = (d && d.geAba) ? { w: d.geAba.w, h: d.geAba.h, gr: +d.geAba.gradosSector.toFixed(1),
                                 prof: +d.geAba.profMM.toFixed(1) } : null;
    R.dcols = d ? (d.cols | 0) : 0; R.dfilas = d ? (d.filas | 0) : 0;
    R.regiones = d && d.regiones ? d.regiones.length : -1;
    R.geDuda = d ? String(d.geDuda || '') : '';
    /* La geometria tal como la leyo el camino real. */
    const dat = ((d && d.ge || []).map(m => (m.datos || []).filter(x => x.tipo === '2D' && x.n > 1))
                 .reduce((a, b) => a.concat(b), []))[0] || null;
    R.geo = dat && dat.geo ? { sup: dat.geo.sup,
                               ang: dat.geo.ang ? +(dat.geo.ang * 180 / Math.PI).toFixed(3) : 0,
                               rango: dat.geo.rango ? dat.geo.rango.map(x => +(x * 1000).toFixed(2)) : null,
                               vert: dat.geo.vert ? +(dat.geo.vert[1] * 1000).toFixed(4) : null,
                               wh: [dat.w, dat.h] } : null;
    R.geEnD = !!(d && d.ge);
    /* Lo que el VISOR dibuja: el lienzo y la etiqueta en pantalla. */
    const cv = document.getElementById('cine-cv') || document.querySelector('#cine-ov canvas');
    R.lienzo = cv ? [cv.width, cv.height] : null;
    const et = document.getElementById('cine-cual');
    R.etiqueta = et ? String(et.textContent || '').slice(0, 120) : '(sin #cine-cual)';
    const ay = document.getElementById('cine-ayuda');
    R.ayuda = ay ? String(ay.textContent || '').slice(0, 160) : '';
    /* Y el cuadro 0 de verdad: su tamaño natural y sus cuatro esquinas. */
    R.frag0 = (d && d.frags && d.frags.length) ? d.frags[0].length : 0;
    return R;
  })()`);
}

async function porLlamadaDirecta(ruta) {
  const b64 = (await readFile(ruta)).toString('base64');
  return await pg.evaluate(`(() => {
    const bin = atob(${JSON.stringify(b64)});
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    let d = null;
    try { d = _dcmImgLeer(u.buffer); } catch (e) { return { error: String(e && e.message) }; }
    const dat = ((d.ge || []).map(m => (m.datos || []).filter(x => x.tipo === '2D' && x.n > 1))
                 .reduce((a, b) => a.concat(b), []))[0] || null;
    return { geVista: String(d.geVista || ''),
             geAba: d.geAba ? { w: d.geAba.w, h: d.geAba.h, gr: +d.geAba.gradosSector.toFixed(1),
                                prof: +d.geAba.profMM.toFixed(1) } : null,
             geDuda: String(d.geDuda || ''),
             geo: dat && dat.geo ? { sup: dat.geo.sup,
                                     ang: dat.geo.ang ? +(dat.geo.ang * 180 / Math.PI).toFixed(3) : 0,
                                     rango: dat.geo.rango ? dat.geo.rango.map(x => +(x * 1000).toFixed(2)) : null,
                                     vert: dat.geo.vert ? +(dat.geo.vert[1] * 1000).toFixed(4) : null,
                                     wh: [dat.w, dat.h] } : null };
  })()`);
}

const casos = process.argv.slice(2);
for (const c of casos) {
  const ruta = c.startsWith('/') ? c : join(LOOPS, c);
  console.log('══ ' + c);
  const dir = await porLlamadaDirecta(ruta);
  console.log('  DIRECTO (como la sonda del lote 42): ' + JSON.stringify(dir).replace(/\n\s*/g, ' '));
  const real = await porElCaminoReal(ruta);
  console.log('  CAMINO REAL (<input> de la app)    : ' + JSON.stringify(real).replace(/\n\s*/g, ' '));
  console.log('');
}
await nav.close(); srv.close(); process.exit(0);
