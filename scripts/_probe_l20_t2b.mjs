#!/usr/bin/env node
/**
 * _probe_l17_t0.mjs — LOTE 20: tira, memoria y pantalla completa real.
 *
 * Reproduce los defectos del Simpson ANTES de tocar una linea y levanta el inventario S2, que
 * es del que depende la SALVAGUARDA de la TAREA 3.
 *
 * El camino es el REAL: el visor se abre con _cineAbrir, la medicion con el boton, los trazados
 * son mousedown/mousemove/mouseup sobre el canvas y el cambio de imagen es cineLoop(1), que
 * dispara el MutationObserver de #cine-cual. Lo unico sustituido es el ALMACEN del DICOM.
 *
 *   node scripts/_probe_l17_t0.mjs <ruta-absoluta/index.html>
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2];
if (!FILE) { console.error('falta la ruta ABSOLUTA del index.html'); process.exit(2); }
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css' };
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try { const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/,'') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}).end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
});
const CUERPO = await readFile(new URL('./_probe_l20_t2b_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome', args:['--js-flags=--expose-gc'] });
const ctx = await nav.newContext({ viewport:{ width:1500, height:940 } });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push('PAGINA: ' + e.message));
pg.on('console', m => { if (m.type() === 'error') errs.push('CONSOLA: ' + m.text().slice(0,180)); });
await pg.bringToFront();
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(2200);
/* La sesion: sin esto el overlay de login tapa el documento entero y todo mide 0x0 */
await pg.evaluate(() => { try { const o = document.getElementById('login-overlay');
  if (o) { o.style.display = 'none'; } } catch (e) {} });
await pg.waitForTimeout(260);
let r;
try { r = await pg.evaluate(CUERPO); } catch (e) { r = { err: ['EVALUATE: ' + e.message] }; }
r.erroresPagina = errs;
console.log(JSON.stringify(r, null, 1));
await nav.close(); srv.close();
