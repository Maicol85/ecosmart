#!/usr/bin/env node
/** A/B del COSTO EN REPOSO: pedidos por minuto con Config cerrada y con Config abierta,
 *  en los DOS arboles, con ventana de 60 s (quince turnos exactos de 4 s).
 *  La ventana de 60 s es multiplo del turno a proposito: con una ventana que no lo es, el
 *  minuto extrapolado salta entre 14,6 y 18,3 segun donde caiga -- lo pago el lote 33. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { servirConectorFalso } from '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/scripts/_conector_falso.mjs';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const AQUI = dirname(new URL(import.meta.url).pathname);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };
const PROY = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const cuerpo = await readFile(join(AQUI, '_l34_cuerpo.js'), 'utf8');

async function medir(FILE, etiqueta) {
  const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
  const { srv, port } = await new Promise(res => {
    const s = createServer(async (req, rq) => {
      /* ⚠️ EL ARCHIVO SE LEE **ANTES** DE MANDAR LAS CABECERAS. Con `writeHead(...).end(await
         readFile(p))` el `writeHead` corre primero y, si el `readFile` falla, el `catch` intenta
         mandar un 404 sobre una respuesta ya empezada: `ERR_HTTP_HEADERS_SENT`, que mata el
         proceso entero. Lo pago la primera corrida de este A/B, porque el arbol BASE vive en el
         scratchpad y sus archivos de al lado no estan ahi. */
      const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/,'') || nom;
      let buf = null, p = join(raiz, rel);
      if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      try { buf = await readFile(p); } catch { buf = null; }
      /* Respaldo al directorio real del proyecto: el arbol base es una COPIA suelta, y sin esto
         le faltarian los archivos de al lado que la pagina pide. */
      if (buf === null) { try { buf = await readFile(join(PROY, rel)); } catch { buf = null; } }
      if (buf === null) { rq.writeHead(404).end('no'); return; }
      rq.writeHead(200,{'Content-Type':MIME[extname(rel)]||'application/octet-stream'}).end(buf);
    });
    s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
  });
  const F = await servirConectorFalso({ origenes: 'http://127.0.0.1:' + port });
  const nav = await _pw.chromium.launch({ channel: 'chrome' });
  const pg = await (await nav.newContext({ viewport:{width:1280,height:900} })).newPage();
  await pg.addInitScript(`
    window.__l34fetch = window.fetch.bind(window);
    window.__l34rutas = Object.create(null);
    window.__l34tot = 0;
    window.fetch = function (u, o) {
      try { var s = String(u);
        if (s.indexOf('/_control') < 0) {
          var m = s.match(/\\/(v1\\/[a-z]+)/); var k = m ? m[1] : 'otro';
          window.__l34rutas[k] = (window.__l34rutas[k] || 0) + 1; window.__l34tot++;
        }
      } catch (e) {}
      return window.__l34fetch(u, o);
    };
  `);
  await pg.goto('http://127.0.0.1:'+port+'/'+nom, { waitUntil:'load', timeout:180000 });
  await pg.waitForTimeout(2800);
  await pg.evaluate(cuerpo);
  const EV = async (js) => pg.evaluate('(async()=>{ ' + js + ' })()');
  const det = await pg.evaluate("typeof window._clnkCorteEscribir");
  const prep = await EV(`return await window.__L34.prep(${JSON.stringify('http://127.0.0.1:'+F.port)}, ${JSON.stringify(F.codigo)});`);
  /* REPOSO: sin imagenes esperando y sin equipos por decidir. Con imagenes pendientes el
     sondeo agrega un `/v1/imagenes` por turno y el numero deja de ser el de reposo. */
  await EV(`return await window.__L34.ctrl({ reset: true, equipos: 1, imagenes: [] });`);
  const vent = async (abierta) => {
    if (abierta) await EV('return await window.__L34.abrirCfg();');
    else await EV('return await window.__L34.cerrarCfg();');
    await pg.waitForTimeout(1200);
    await pg.evaluate("(function(){ window.__l34tot = 0; Object.keys(window.__l34rutas).forEach(function(k){ delete window.__l34rutas[k]; }); return 1; })()");
    const t0 = Date.now();
    await pg.waitForTimeout(60000);
    const ms = Date.now() - t0;
    const tot = await pg.evaluate("window.__l34tot");
    const rut = await pg.evaluate("JSON.stringify(window.__l34rutas)");
    return { tot, porMin: +(tot * 60000 / ms).toFixed(1), ms, rut };
  };
  const cerrada = await vent(false);
  const abierta = await vent(true);
  await nav.close(); srv.close(); await new Promise(r => F.srv.close(r));
  return { etiqueta, detector: det, vinculado: prep.vinculado, cerrada, abierta };
}

const S = AQUI;
const r1 = await medir(S + '/index.base.html', 'BASE (1b7f5f7)');
const r2 = await medir('/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html', 'VIVO (lote 34)');
for (const r of [r1, r2]) {
  console.log('\n== ' + r.etiqueta + '  (typeof _clnkCorteEscribir = ' + r.detector + ', vinculado=' + r.vinculado + ')');
  console.log('   Config CERRADA : ' + r.cerrada.tot + ' en ' + r.cerrada.ms + ' ms  ->  ' + r.cerrada.porMin + ' /min   ' + r.cerrada.rut);
  console.log('   Config ABIERTA : ' + r.abierta.tot + ' en ' + r.abierta.ms + ' ms  ->  ' + r.abierta.porMin + ' /min   ' + r.abierta.rut);
}
const ok = r1.detector === 'undefined' && r2.detector === 'function' &&
           r1.cerrada.porMin === r2.cerrada.porMin && r1.abierta.porMin === r2.abierta.porMin;
console.log('\nRESULTADO  ' + (ok ? 'IDENTICOS en los dos arboles' : 'DIFIEREN') +
            '   (detector base=' + r1.detector + ' vivo=' + r2.detector + ')');
process.exit(ok ? 0 : 1);
