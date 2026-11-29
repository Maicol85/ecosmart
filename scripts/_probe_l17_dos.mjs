#!/usr/bin/env node
/**
 * _probe_l17_dos.mjs — LOTE 17 en DOS MOTORES, cuatro anchos y los dos temas REALES.
 *
 * El tema de esta app NO es prefers-color-scheme: es la clase `light-mode` que pone `loadTheme()`
 * leyendo `localStorage.ett_theme`. Se siembra la clave, se llama a esa funcion y la sonda
 * DEVUELVE que tema quedo puesto — es lo que impide informar «dos temas» habiendo medido dos
 * veces el mismo (la leccion de PANT-34).
 *
 * WebKit de Playwright NO es Safari, y se declara.
 *
 *   node scripts/_probe_l17_dos.mjs <ruta-absoluta/index.html>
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
const CUERPO = await readFile(new URL('./_probe_l17_dos_cuerpo.js', import.meta.url), 'utf8');
const ANCHOS = (process.env.L17_ANCHOS || '1500,1280,1000,390').split(',').map(x=>parseInt(x,10));
const TEMAS  = (process.env.L17_TEMAS  || 'noche,dia').split(',');
const _MOT = { chrome: () => _pw.chromium.launch({ channel:'chrome' }), webkit: () => _pw.webkit.launch() };
const MOTORES = (process.env.L17_MOTORES || 'chrome,webkit').split(',').map(n => ({ n, lanzar:_MOT[n] }));
const salida = [];
for (const M of MOTORES) {
  const nav = await M.lanzar();
  for (const w of ANCHOS) for (const tema of TEMAS) {
    const ctx = await nav.newContext({ viewport:{ width:w, height:900 } });
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('pageerror', e => errs.push('PAGINA: ' + e.message));
    pg.on('console', m => { if (m.type() === 'error') errs.push('CONSOLA: ' + m.text().slice(0,160)); });
    await pg.addInitScript(t => { try { localStorage.setItem('ett_theme', t); } catch (e) {} },
                           tema === 'dia' ? 'light' : 'dark');
    await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
    await pg.waitForTimeout(2200);
    await pg.evaluate(() => { try { if (typeof loadTheme === 'function') loadTheme(); } catch (e) {}
      try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {} });
    await pg.waitForTimeout(300);
    let r;
    try { r = await pg.evaluate(CUERPO); } catch (e) { r = { err:['EVALUATE: ' + e.message] }; }
    r.motor = M.n; r.anchoPedido = w; r.temaPedido = tema; r.erroresPagina = errs;
    salida.push(r);
    await ctx.close();
  }
  await nav.close();
}
srv.close();
console.log(JSON.stringify(salida, null, 1));
