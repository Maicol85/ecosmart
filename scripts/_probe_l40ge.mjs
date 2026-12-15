#!/usr/bin/env node
/**
 * _probe_l40ge.mjs — Lote 40: qué dice EcoSmart de cada DICOM que entra, medido en Chrome real.
 *
 *   node scripts/_probe_l40ge.mjs [ruta/index.html]
 *
 * QUÉ MIDE. Clasifica, EN LA PÁGINA y con el lector de verdad, los archivos de muestra del GE
 * Vivid iq, e imprime la tabla que el médico pidió: archivo, clase, cuadros y velocidad medida.
 * Con tres cineloops además IMPORTA de verdad —`dcmImgImportar`— y comprueba que el visor quede
 * abierto, con el número de cuadros correcto y con la etiqueta a la vista.
 *
 * ⚠️ LOS ARCHIVOS DE MUESTRA SE LEEN Y NADA MÁS: no se copian, no se mueven y no se escriben.
 * El único archivo que este script crea es el SINTÉTICO del caso «no pude leerlo», y lo escribe
 * en su propio directorio temporal.
 *
 * ⚠️ UN ARCHIVO POR LLAMADA. Pasar los nueve de una vez son ~60 MB de base64 dentro de una sola
 * expresión de CDP; la casa ya pagó esa lección con 26.
 */
import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { tmpdir } from 'node:os';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const MUESTRAS = process.env.ECO_MUESTRAS ||
  '/Users/maicoldossantos/Desktop/Imagenes Anahi/2026-12-14';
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

/* ── el archivo SINTÉTICO del caso «parece un loop y no pude leerlo» ───────────────────────
   Se parte de un cineloop real y se le cambia UN número: el contador de cuadros (7FE1,1037).
   Con 47 → 48 la geometría deja de cerrar —548×192×48 ≠ 4.945.152— y el veredicto tiene que ser
   «duda», no «reproducir 48 cuadros de los cuales el último es basura». Es exactamente el modo
   de falla que la comprobación existe para atajar. */
async function sintetico(origen) {
  const b = await readFile(origen);
  // (7FE1,1037) UL len=4 → la etiqueta en bytes little endian, con su VR
  const pat = Buffer.from([0xE1, 0x7F, 0x37, 0x10, 0x55, 0x4C, 0x04, 0x00]);
  const i = b.indexOf(pat);
  if (i < 0) throw new Error('no se encontró (7FE1,1037) en el archivo de partida');
  const antes = b.readUInt32LE(i + 8);
  const copia = Buffer.from(b);
  copia.writeUInt32LE(antes + 1, i + 8);
  const dir = await mkdtemp(join(tmpdir(), 'l40-'));
  const p = join(dir, 'LOOP_ROTO_SINTETICO.dcm');
  await writeFile(p, copia);
  return { p, antes, ahora: antes + 1 };
}

const nav = await _pw.chromium.launch({ channel: 'chrome' });
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2600);

const arbol = await pg.evaluate('({ nuevo: typeof window._dcmGeVeredicto === "function" })');
console.log('árbol con el lote 40:', arbol.nuevo ? 'SÍ' : 'NO (es la línea base)');

/* Clasifica un archivo con el lector de verdad, sin tocar el formulario. */
async function clasificar(ruta) {
  const b64 = (await readFile(ruta)).toString('base64');
  const nombre = ruta.split('/').pop();
  return await pg.evaluate(`(async () => {
    const bin = atob(${JSON.stringify(b64)});
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const R = { nombre: ${JSON.stringify(nombre)}, bytes: u.length };
    let d = null;
    try { d = _dcmImgLeer(u.buffer); } catch (e) { R.error = String(e && e.message); return R; }
    R.ts = d.ts; R.equipo = [d.fabricante, d.modelo].filter(Boolean).join(' ');
    R.tipoImagen = d.tipoImagen || '';
    R.lossyStd = String(d.lossy || '');
    R.movies = (d.ge || []).map(m => m.nombre + ':' + (m.datos || []).map(x => x.tipo + '×' + x.n).join(','));
    if (d.geDuda) { R.clase = 'no-se-sabe'; R.motivo = d.geDuda; }
    else if (d.geEspectro) { R.clase = 'espectro-quieta'; }
    else if (d.crudo && d.geVista) {
      R.clase = 'loop-privado';
      R.cuadros = d.nFrames; R.w = d.cols; R.h = d.filas;
      R.cierra = (d.cols * d.filas * d.nFrames) === d.crudo.bytes;
      R.ms = d.msCuadro || 0; R.msFuente = d.msFuente || '';
      R.etiqueta = d.geVista; R.regiones = (d.regiones || []).length;
    } else if (d.rechazo) { R.clase = 'formato-no-abre'; R.motivo = d.rechazo; }
    else { R.clase = 'quieta'; R.cuadros = Math.max(d.nFrames, d.offsets || 0); }
    try {
      /* El MISMO orden que las cuatro puertas de verdad: primero se convierten los pixeles
         crudos y recien despues se clasifica. Sin esto, un cineloop del grupo privado llega a
         _dcmClasificar con cero fragmentos y sale como rechazo -- que es un defecto de la
         sonda y no de la app, y costo una vuelta.
         OJO: este comentario vive DENTRO de un template literal, asi que no lleva acentos
         graves. Es la trampa que CLAUDE.md tiene escrita, pagada una vez mas. */
      if (d.crudo) { const cr = await _dcmCrudoAFrags(d, { nombre: R.nombre, origen: 'sonda' });
                     R.convirtio = !!(cr && cr.ok); R.convErr = (cr && cr.err) || ''; }
      const cl = _dcmClasificar(d, R.nombre);
      R.nota = cl.nota || '';
      R.salida = cl.loop ? 'loop' : (cl.fija ? 'fija' : 'rechazo');
    } catch (e) { R.salida = 'ERR ' + (e && e.message); }
    return R;
  })()`);
}

/* Importa de verdad y mira el visor. */
async function reproducir(ruta) {
  const b64 = (await readFile(ruta)).toString('base64');
  const nombre = ruta.split('/').pop();
  return await pg.evaluate(`(async () => {
    const esp = ms => new Promise(r => setTimeout(r, ms));
    const bin = atob(${JSON.stringify(b64)});
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const R = { nombre: ${JSON.stringify(nombre)} };
    const alertOrig = window.alert; const dichos = [];
    window.alert = m => { dichos.push(String(m)); };
    try {
      try { if (typeof cineDescartar === 'function') cineDescartar(); } catch (e) {}
      await dcmImgImportar([new File([u], ${JSON.stringify(nombre)})]);
      await esp(1400);
      const ov = document.getElementById('cine-ov');
      R.visorAbierto = !!(ov && ov.style.display !== 'none' && ov.offsetWidth > 0);
      const num = document.getElementById('cine-num');
      R.contador = num ? num.textContent.trim() : '';
      const cual = document.getElementById('cine-cual');
      R.rotulo = cual ? cual.textContent.trim() : '';
      R.etiquetaALaVista = R.rotulo.indexOf('sin forma de abanico') > -1;
      const ay = document.getElementById('cine-ayuda');
      R.ayuda = ay ? ay.textContent.trim() : '';
      R.diceRecomprime = R.ayuda.indexOf('recomprimen a JPEG') > -1;
      /* El cuadro se dibuja en un CANVAS (cine-cv), no en un <img>: lo que se mide es el
         tamanio en el que quedo dibujado, que es el del cuadro del grupo privado. */
      const cv = document.getElementById('cine-cv');
      R.imgW = cv ? (cv.width || 0) : 0;
      R.imgH = cv ? (cv.height || 0) : 0;
      R.avisos = dichos.slice(0, 2);
    } finally { window.alert = alertOrig; }
    return R;
  })()`);
}

const L = n => join(MUESTRAS, n);
const LOTES = [
  ['LOOP  ', L('Loops/20261214-1_01_2D_QCEABNO0.dcm')],
  ['LOOP  ', L('Loops/20261214-1_14_2D_QCEADDOQ.dcm')],
  ['LOOP  ', L('Loops/20261214-3_13_2Dcolor_QCEASP0O.dcm')],
  ['QUIETA', L('2D/20261214-1_02_2D_QCEABS02.dcm')],
  ['QUIETA', L('2D/20261214-1_03_2D_QCEABT04.dcm')],
  ['QUIETA', L('2D/20261214-1_04_2D_QCEAC086.dcm')],
  ['PW    ', L('Doppler pulsado/20261214-1_13_PW_QCEAD7GO.dcm')],
  ['PW-mf ', L('Doppler pulsado/20261214-1_17_PW_QCEADSP0.dcm')],
  ['MODO M', L('Modo M/20261214-1_06_ModoM_QCEAC60A.dcm')]
];

console.log('\n══ CLASIFICACIÓN, archivo por archivo ══');
const filas = [];
for (const [et, ruta] of LOTES) {
  let r; try { r = await clasificar(ruta); } catch (e) { r = { nombre: ruta.split('/').pop(), error: String(e.message) }; }
  filas.push([et, r]);
  const vel = r.ms ? (1000 / r.ms).toFixed(1) + ' c/s (' + r.ms.toFixed(2) + ' ms, ' + r.msFuente + ')' : '—';
  console.log('[' + et + '] ' + r.nombre.padEnd(34).slice(0, 34) +
    ' clase=' + String(r.clase).padEnd(16) +
    ' cuadros=' + String(r.cuadros == null ? '-' : r.cuadros).padEnd(4) +
    (r.w ? (r.w + '×' + r.h + ' cierra=' + r.cierra + ' ') : '') +
    'vel=' + vel + ' salida=' + r.salida);
  if (r.movies && r.movies.length) console.log('        movies: ' + r.movies.join('  |  '));
  if (r.motivo) console.log('        motivo: ' + r.motivo);
  if (r.nota) console.log('        nota:   ' + r.nota);
}

const S = await sintetico(L('Loops/20261214-1_01_2D_QCEABNO0.dcm'));
console.log('\n══ ARCHIVO SINTÉTICO: el contador de cuadros pasa de ' + S.antes + ' a ' + S.ahora + ' ══');
const rs = await clasificar(S.p);
console.log('[ROTO ] ' + rs.nombre + '  clase=' + rs.clase + '  salida=' + rs.salida);
console.log('        motivo: ' + (rs.motivo || '—'));
console.log('        nota:   ' + (rs.nota || '—'));

console.log('\n══ REPRODUCCIÓN DE VERDAD (importa y mira el visor) ══');
for (const n of ['Loops/20261214-1_01_2D_QCEABNO0.dcm',
                 'Loops/20261214-1_14_2D_QCEADDOQ.dcm',
                 'Loops/20261214-3_13_2Dcolor_QCEASP0O.dcm']) {
  let r; try { r = await reproducir(L(n)); } catch (e) { r = { nombre: n, error: String(e.message) }; }
  console.log('· ' + r.nombre + '\n    visor=' + r.visorAbierto + ' contador=«' + r.contador +
              '» cuadro=' + r.imgW + '×' + r.imgH +
              ' etiquetaALaVista=' + r.etiquetaALaVista + ' diceRecomprime=' + r.diceRecomprime);
  console.log('    rótulo: ' + r.rotulo);
  if (r.error) console.log('    ERROR: ' + r.error);
}

await nav.close(); srv.close();
process.exit(0);
