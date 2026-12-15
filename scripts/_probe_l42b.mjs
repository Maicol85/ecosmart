/*
 * SONDA DE LA PARTE B DEL LOTE 42 — el abanico de los loops 2D del GE Vivid iq.
 *
 * Mide, en Chrome real y con los archivos de muestra REALES, que:
 *   (1) un 2D `FlatSurface` se rearma: `geAba` con su plan, los frags del tamaño del abanico,
 *       y el cuadro dibujado con las CUATRO ESQUINAS negras y el centro con señal;
 *   (2) el borde lateral del cuadro rearmado cae donde la geometría dice, medido en píxeles;
 *   (3) la etiqueta dice que es reconstruida e interpolada, y el texto del visor dice que NO es
 *       la imagen original, que se recomprime y que para medir hay que calibrar;
 *   (4) CONTROL NEGATIVO: un `CurvedSurface` NO se rearma y conserva la etiqueta del lote 40;
 *   (5) CONTROL: un espectro sigue saliendo como quieta.
 *
 * ⚠️ LOS ARCHIVOS DE MUESTRA SE LEEN Y NADA MÁS. No se copian, no se mueven, no se escriben.
 * ⚠️ UN ARCHIVO POR LLAMADA: pasarlos juntos son decenas de MB en una sola expresión de CDP.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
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
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2600);

const arbol = await pg.evaluate('({ b: typeof window._dcmGeAbanicoPlan === "function" })');
console.log('árbol con la PARTE B:', arbol.b ? 'SÍ' : 'NO (es la línea base)');
console.log('');

async function medir(ruta) {
  const b64 = (await readFile(ruta)).toString('base64');
  const nombre = ruta.split('/').pop();
  return await pg.evaluate(`(async () => {
    const bin = atob(${JSON.stringify(b64)});
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const R = { nombre: ${JSON.stringify(nombre)} };
    let d = null;
    try { d = _dcmImgLeer(u.buffer); } catch (e) { R.error = String(e && e.message); return R; }
    const dat = ((d.ge || []).map(m => (m.datos || []).filter(x => x.tipo === '2D' && x.n > 1))
                 .reduce((a, b) => a.concat(b), []))[0] || null;
    R.sup = dat && dat.geo ? dat.geo.sup : '';
    R.ang = dat && dat.geo && dat.geo.ang ? +(dat.geo.ang * 180 / Math.PI).toFixed(3) : 0;
    R.rango = dat && dat.geo && dat.geo.rango ? dat.geo.rango.map(x => +(x * 1000).toFixed(2)) : null;
    R.vert = dat && dat.geo && dat.geo.vert ? +(dat.geo.vert[1] * 1000).toFixed(4) : null;
    R.dims = dat ? [dat.w, dat.h] : null;
    R.espectro = !!d.geEspectro; R.duda = d.geDuda || '';
    R.aba = d.geAba ? { w: d.geAba.w, h: d.geAba.h, R0: +d.geAba.R0.toFixed(2),
                        R1: +d.geAba.R1.toFixed(2), semi: +d.geAba.semi.toFixed(5),
                        prof: +d.geAba.profMM.toFixed(1), gr: +d.geAba.gradosSector.toFixed(1) } : null;
    R.etiqueta = d.geVista || '';
    R.ayuda = (typeof _cineGeAyuda === 'function' && R.etiqueta) ? _cineGeAyuda(d, R.etiqueta) : '';
    if (!d.crudo) { R.clase = R.espectro ? 'espectro' : (R.duda ? 'duda' : 'quieta'); return R; }
    const cr = await _dcmCrudoAFrags(d, { nombre: R.nombre, origen: 'sonda' });
    R.convirtio = !!(cr && cr.ok); R.cuadros = d.nFrames;
    R.fragW = d.cols; R.fragH = d.filas; R.regiones = (d.regiones || []).length;
    /* El cuadro 0, dibujado de verdad, y medido POR PIXELES. */
    if (d.frags && d.frags.length) {
      const bl = new Blob([d.frags[0]], { type: 'image/jpeg' });
      const url = URL.createObjectURL(bl);
      const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
      const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const W = c.width, H = c.height;
      R.imgW = W; R.imgH = H;
      const dd = x.getImageData(0, 0, W, H).data;
      const g = (px, py) => dd[(py * W + px) * 4];
      const caja = (x0, y0, w, h) => { let s = 0, n = 0;
        for (let yy = y0; yy < y0 + h; yy++) for (let xx = x0; xx < x0 + w; xx++) { s += g(xx, yy); n++; }
        return n ? s / n : 0; };
      const k = Math.max(6, Math.round(Math.min(W, H) * 0.06));
      R.esq = [caja(0, H - k, k, k), caja(W - k, H - k, k, k), caja(0, 0, k, k), caja(W - k, 0, k, k)]
                .map(v => +v.toFixed(1));
      R.centro = +caja(((W / 2) | 0) - k, ((H / 2) | 0) - k, 2 * k, 2 * k).toFixed(1);
      /* El borde lateral a media altura: el primer pixel con señal desde afuera, contra el que
         la geometria predice. En un rectangulo la fila entera tiene señal y da 0. */
      if (d.geAba) {
        const A = d.geAba, py = Math.round(A.h * 0.6), dy = py - A.ay;
        const pred = A.cx - dy * Math.tan(A.semi);
        let vis = -1;
        for (let xx = 0; xx < W; xx++) { if (g(xx, py) > 8 && g(xx + 1, py) > 8 && g(xx + 2, py) > 8) { vis = xx; break; } }
        R.bordeIzq = { pred: +pred.toFixed(1), medido: vis, err: vis < 0 ? null : +(vis - pred).toFixed(1) };
      }
      URL.revokeObjectURL(url);
    }
    R.clase = 'loop' + (d.geAba ? '-abanico' : '-rectangulo');
    return R;
  })()`);
}

const casos = process.argv.slice(3);
for (const c of casos) {
  const r = await medir(join(LOOPS, c));
  console.log('── ' + c);
  console.log(JSON.stringify(r, null, 1).replace(/\n\s*/g, ' ').slice(0, 1600));
  console.log('');
}
await nav.close(); srv.close(); process.exit(0);
