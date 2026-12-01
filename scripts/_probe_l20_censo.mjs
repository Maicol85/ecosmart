#!/usr/bin/env node
/**
 * _probe_l20_censo.mjs — LOTE 20: el censo de controles con id, con el visor CERRADO y ABIERTO.
 *   node scripts/_probe_l20_censo.mjs <ruta-absoluta/index.html> [chromium|webkit]
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2];
const MOTOR = process.argv[3] || 'chromium';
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
const nav = MOTOR === 'webkit' ? await _pw.webkit.launch()
                               : await _pw.chromium.launch({ channel:'chrome' });
const ctx = await nav.newContext({ viewport:{ width:1400, height:900 } });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push('PAGINA: ' + e.message));
pg.on('console', m => { if (m.type() === 'error') errs.push('CONSOLA: ' + m.text().slice(0,160)); });
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1800);
const cuerpo = await readFile(new URL('./_probe_l20_censo_cuerpo.js', import.meta.url), 'utf8');
const cerrado = await pg.evaluate(cuerpo);
/* el visor abierto: `_cineAbrir` con un fixture de dos cuadros, sin un dato de nadie */
const abierto = await pg.evaluate(async (c) => {
  /* El MISMO fixture que `_probe_l20_t123_cuerpo.js`: un jpg de cuatro bytes repetido, con el
     descriptor bajo `d` y la lista que `_cineAbrir` espera. Sin un dato de nadie: son bytes. */
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const mk = (n,k) => ({ nombre:n, cuadros:k,
    d:{ frags: Array.from({length:k}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:[R2D] } });
  try { _cineAbrir([mk('S1.dcm', 6), mk('S2.dcm', 4)], 'bib'); }
  catch (e) { return { ERR: String(e && e.message || e) }; }
  await new Promise(r => setTimeout(r, 900));
  const base = eval(c);
  /* y con la SESION OCULTA, que es el unico estado en que el boton fijo y su slot existen */
  let oculto = null;
  try { if (typeof cineOcultar === 'function') { cineOcultar(); await new Promise(r => setTimeout(r, 500)); oculto = eval(c); } }
  catch (e) { oculto = { ERR: String(e && e.message || e) }; }
  return { base, oculto };
}, cuerpo);
await nav.close(); srv.close();
console.log(JSON.stringify({ motor: MOTOR, cerrado, abierto, errs }, null, 1));
process.exit(0);
