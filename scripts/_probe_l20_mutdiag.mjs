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
const cuerpo = await readFile(new URL('./_probe_l20_mutdiag_cuerpo.js', import.meta.url), 'utf8');
const r = await pg.evaluate(cuerpo);
await nav.close(); srv.close();
console.log(JSON.stringify({ motor: MOTOR, r, errs }, null, 1));
process.exit(0);
