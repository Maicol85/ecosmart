#!/usr/bin/env node
/**
 * _probe_l16_t0.mjs - TAREA 0 del lote 16: reproduce D1, D2 y D3 y los mide.
 *     node scripts/_probe_l16_t0.mjs <ruta-absoluta/index.html>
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
      const cuerpo = await readFile(p);
      rq.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}).end(cuerpo);
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
});
const CUERPO = await readFile(new URL('./_probe_l16_t0_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome', headless:true });
const ctx = await nav.newContext({ viewport: { width: 1440, height: 900 } });
const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,170)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1900);
await pg.evaluate(() => { try { const o = document.getElementById('login-overlay'); if (o) o.style.display='none'; } catch(e){} });
const OUT = {};
try {
  await pg.evaluate(CUERPO);
  OUT.censoIdsAlAbrir = await pg.evaluate('__L16T0.censoIds()');
  OUT.D1_unaVista     = await pg.evaluate('__L16T0.d1Una()');
  OUT.D1_dosVistas    = await pg.evaluate('__L16T0.d1Dos(false)');
  OUT.D1_dosForzadaB  = await pg.evaluate('__L16T0.d1Dos(true)');
  /* controles: (conTiempo, calibrar, fila) */
  OUT.D1_ctrlSinCalibrar = await pg.evaluate("__L16T0.d1Control(true,false,'ao.vmax')");
  OUT.D1_ctrlCalibrada   = await pg.evaluate("__L16T0.d1Control(true,true,'ao.vmax')");
  OUT.D1_ctrlSinTiempo   = await pg.evaluate("__L16T0.d1Control(false,true,'ao.vtiAo')");
  OUT.D2_reproducir   = await pg.evaluate('__L16T0.d2()');
  OUT.D2b_calibracion = await pg.evaluate('__L16T0.d2Calib()');
  OUT.D2c_dosVistas   = await pg.evaluate('__L16T0.d2DosVistas()');
  OUT.D3_areaVD       = await pg.evaluate('__L16T0.d3()');
  OUT.errsPagina = errs;
} catch (e) { OUT.fatal = String(e && e.message || e); OUT.errsPagina = errs; }
console.log(JSON.stringify(OUT, null, 1));
await nav.close(); srv.close(); process.exit(0);
