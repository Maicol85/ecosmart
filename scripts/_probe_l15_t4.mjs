#!/usr/bin/env node
/**
 * _probe_lote14_t1.mjs - TAREA 4: causas a considerar. Solo MIDE.
 * El cuerpo vive aparte, por la leccion de los acentos graves.
 *     node scripts/_probe_bib0.mjs <ruta-absoluta/index.html>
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
const CUERPO = await readFile(new URL('./_probe_l15_t4_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome' });
const ctx = await nav.newContext({ viewport:{ width:1440, height:900 } });
const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1800);
await pg.evaluate(() => { try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {} });
let r;
try { r = await pg.evaluate(CUERPO); }
catch (e) { r = { err:['evaluate: ' + String(e && e.message || e).slice(0,500)] }; }
await ctx.close(); await nav.close(); srv.close();
console.log(JSON.stringify({ ...r, errsPagina: errs }, null, 1));
process.exit(0);
