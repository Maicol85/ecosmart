#!/usr/bin/env node
/** _probe_l16_t3.mjs - TAREA 3 del lote 16: las siete filas nuevas. */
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
const CUERPO = await readFile(new URL('./_probe_l16_t3_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome', headless:true });
const pg = await (await nav.newContext({ viewport:{width:1440,height:900} })).newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,170)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1900);
await pg.evaluate(() => { try { const o=document.getElementById('login-overlay'); if (o) o.style.display='none'; } catch(e){} });
const OUT = {};
try {
  await pg.evaluate(CUERPO);
  OUT.censo  = await pg.evaluate('__L16T3.censo()');
  OUT.vacio  = await pg.evaluate('__L16T3.vacio()');
  OUT.porFila = {};
  for (const q of ['em','et','ep','ip','ip-leve','sect','sect-normal','ai-dil','ai-normal','ai-area','ai-diam','ad-dil','ad-normal'])
    OUT.porFila[q] = await pg.evaluate("__L16T3.una('" + q + "')");
  OUT.cajon  = await pg.evaluate('__L16T3.cajon()');
  OUT.globos = await pg.evaluate('__L16T3.globos()');
  OUT.errsPagina = errs;
} catch (e) { OUT.fatal = String(e && e.message || e); OUT.errsPagina = errs; }
console.log(JSON.stringify(OUT, null, 1));
await nav.close(); srv.close(); process.exit(0);
