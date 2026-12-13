#!/usr/bin/env node
/**
 * _probe_l38.mjs — Lote 38 (L37-e): en Chrome real, abrir UN archivo por la puerta de la
 * biblioteca conserva los dos cajones de medidas, y la CALIBRACION no viaja.
 *
 *   node scripts/_probe_l38.mjs [ruta/index.html]
 *
 * Se corre sobre los DOS arboles para el A/B: contra el cierre del lote 37 las dos tablas
 * salen vacias, que es la decision P13-b que el medico dio vuelta el 12/12.
 * No usa el conector falso: el camino que se mide es el del visor, no el de CeiboLink.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try { const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/,'') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}).end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
});
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ viewport:{width:1400,height:950} });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0,200)));
await pg.goto('http://127.0.0.1:'+port+'/'+nom, { waitUntil:'load', timeout:180000 });
await pg.waitForTimeout(2800);

let n = 0, mal = 0;
const q = (t, ok, det) => { n++; if (!ok) mal++;
  console.log((ok ? '  ok  ' : '  MAL ') + t + (det !== undefined ? '   [' + JSON.stringify(det) + ']' : '')); };

const R = await pg.evaluate(`(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const jpg = new Uint8Array([255,216,255,217]);
  const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
  const mk = (nm,c) => ({ nombre:nm, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
  /* El detector de arbol busca la marca L37-e en el cuerpo de la funcion que cambio: el almacen
     de A3 ya existia en el lote 37, asi que preguntarle a _medAreaValPoner no distingue. */
  const O = { arbolNuevo: (function () { try {
    return String(_cineSoltarAlAbrir).indexOf('L37-e') >= 0; } catch (e) { return 'ERR'; } })() };
  const foto = () => {
    const o = {};
    try { const E = _dopEstado(); o.vmax = E.ao.vmax; o.diam = E.ao.diam; } catch (e) { o.vmax='ERR'; }
    try { o.ddvi = _d2Estado().vi.ddvi; } catch (e) { o.ddvi='ERR'; }
    try { o.calib = _vistaA.medCalib; } catch (e) { o.calib='ERR'; }
    /* lo que el MEDICO ve: cuantas filas con valor trae la tabla del cajon 2D */
    try { let k = 0;
      document.querySelectorAll('#cine-ov table tbody tr').forEach(tr => {
        const t = (tr.textContent || '').replace(/[\\s\\u00a0]+/g, ' ').trim();
        if (/48|4,2|4\\.2|21/.test(t)) k++; });
      o.filasConValor = k; } catch (e) { o.filasConValor = 'ERR'; }
    return o;
  };
  try {
    _cineAbrir([mk('L38-uno.dcm', 6)], 'bib');
    await esp(900);
    O.visorAbrio = !!_cineDatos;
    try { if (!_medOn) medToggle(); } catch (e) {}
    await esp(300);
    /* /!\ EL DENOMINADOR DE «lo VE»: la tabla del cajon Doppler solo se dibuja con la medicion
       prendida Y el grupo Doppler abierto -- desde el lote 28, cada tabla vive en su boton. Sin
       esto la sonda contaba filas sobre un contenedor que no se dibuja, que da cero y se lee
       igual que «el valor se perdio». Es la trampa del denominador que esta casa tiene escrita. */
    try { if (typeof _medGrupoAbierto === 'function' && _medGrupoAbierto() !== 'dop') medGrupoToggle('dop'); } catch (e) {}
    await esp(300);
    try { if (typeof medHerramienta === 'function') medHerramienta('vel'); } catch (e) {}
    await esp(300);
    try { const E = _dopEstado(); if (E.modo !== 'ao') dopModo('ao'); } catch (e) {}
    await esp(300);
    try { _dopEstado().ao.vmax = 4.2; _dopEstado().ao.diam = 21; } catch (e) {}
    try { _d2Estado().vi.ddvi = 48; } catch (e) {}
    try { _vistaA.medCalib = 0.4321; } catch (e) {}
    try { if (typeof _dopRender === 'function') _dopRender(); } catch (e) {}
    try { if (typeof _d2Render === 'function') _d2Render(); } catch (e) {}
    await esp(420);
    O.antes = foto();
    /* EL GESTO REAL DE LA PUERTA: la misma llamada que hacen la vista previa, la biblioteca del
       estudio y «Imagenes guardadas» -- las tres pasan 'bib'. */
    _cineAbrir([mk('L38-dos.dcm', 6)], 'bib');
    await esp(900);
    O.despues = foto();
    /* CONTROL NEGATIVO: el camino de la IMPORTACION, que SIEMPRE acumulo */
    try { _dopEstado().ao.vmax = 3.3; } catch (e) {}
    await esp(200);
    _cineAbrir([mk('L38-tres.dcm', 6)]);
    await esp(900);
    O.trasImportacion = foto();
    try { if (typeof cineSoltarTodo === 'function') cineSoltarTodo(); else cineDescartar(); } catch (e) {}
  } catch (e) { O.err = String(e && e.message || e).slice(0,200); }
  return O;
})()`);

console.log('\n== L37-e · abrir UN archivo por la puerta de la biblioteca ==');
console.log('   arbol: ' + (R.arbolNuevo === true ? 'NUEVO (trae L37-e)' : 'ANTERIOR (vacia por la puerta bib)'));
console.log('   antes          : ' + JSON.stringify(R.antes));
console.log('   despues (bib)  : ' + JSON.stringify(R.despues));
console.log('   tras importar  : ' + JSON.stringify(R.trasImportacion));
q('sin excepciones', !R.err, R.err);
q('DENOMINADOR: el visor abrio', R.visorAbrio === true, R.visorAbrio);
q('DENOMINADOR: habia valores en los dos cajones y una calibracion a mano',
  R.antes && R.antes.vmax === 4.2 && R.antes.diam === 21 && R.antes.ddvi === 48 && R.antes.calib === 0.4321, R.antes);
q('el cajon Doppler CONSERVA la Vmax y el diametro', R.despues && R.despues.vmax === 4.2 && R.despues.diam === 21, R.despues);
q('el cajon 2D CONSERVA el DDVI', R.despues && R.despues.ddvi === 48, R.despues);
q('y el medico lo VE: la tabla sigue trayendo filas con valor', R.despues && R.despues.filasConValor > 0, R.despues);
q('CONTROL: la CALIBRACION a mano NO viaja', R.despues && R.despues.calib !== 0.4321, R.despues && R.despues.calib);
q('CONTROL: la importacion sigue acumulando', R.trasImportacion && R.trasImportacion.vmax === 3.3, R.trasImportacion);
console.log('\nerrores de pagina: ' + (errs.length ? JSON.stringify(errs.slice(0,4)) : 'ninguno'));
console.log('RESULTADO: ' + (n - mal) + '/' + n + (mal ? '  <-- ' + mal + ' MAL' : '  todo ok'));
await nav.close(); srv.close(); process.exit(0);
