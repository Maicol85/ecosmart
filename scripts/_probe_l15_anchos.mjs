#!/usr/bin/env node
/** _probe_l15_anchos.mjs - los tres anchos de la TAREA 4. Solo MIDE. */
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
const CUERPO = await readFile(new URL('./_probe_l15_anchos_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome' });
const OUT = {};
for (const [w,h] of [[1440,900],[900,800],[390,844]]) {
  for (const tema of ['noche','dia']) {
    const ctx = await nav.newContext({ viewport:{ width:w, height:h } });
    const pg = await ctx.newPage();
    const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,140)));
    const cons = []; pg.on('console', m => { if (m.type()==='error') cons.push(String(m.text()).slice(0,140)); });
    await pg.addInitScript(`try { localStorage.setItem('ett_theme', ${JSON.stringify(tema==='dia'?'light':'dark')}); } catch (e) {}`);
    await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
    await pg.waitForTimeout(1700);
    await pg.evaluate(() => { try { const o = document.getElementById('login-overlay'); if (o) o.style.display='none'; } catch (e) {}
      try { if (typeof loadTheme === 'function') loadTheme(); } catch (e) {} });
    const temaReal = await pg.evaluate(`document.documentElement.classList.contains('light-mode') || document.body.classList.contains('light-mode') ? 'dia' : 'noche'`);
    let r; try { r = await pg.evaluate(CUERPO); } catch (e) { r = { err:['evaluate: ' + String(e.message).slice(0,200)] }; }
    OUT[`${w}x${h}/${tema}`] = { ...r, temaReal, errsPagina: errs, errsConsola: cons };
    await ctx.close();
  }
}
await nav.close(); srv.close();
console.log(JSON.stringify(OUT, null, 1));
process.exit(0);
