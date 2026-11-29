#!/usr/bin/env node
/**
 * _probe_l15_t0b.mjs - TAREA 0.2 y 0.4: el visor en PANTALLA COMPLETA REAL. Solo MIDE.
 * El fullscreen se pide con un CLIC REAL de Playwright (hace falta gesto del usuario).
 *     node scripts/_probe_l15_t0b.mjs <ruta-absoluta/index.html>
 */
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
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
const CUERPO = await readFile(new URL('./_probe_l15_t0b_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome', headless:false, args:['--window-size=1440,980'] });
const ctx = await nav.newContext({ viewport: null });
const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1800);
await pg.evaluate(() => { try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {} });
const OUT = { errsPagina: errs };
try {
  await pg.evaluate(CUERPO);
  OUT.prep = await pg.evaluate('__L15.prep(true)');
  /* ── CLIC REAL en el boton de pantalla completa ── */
  const pfs = await pg.evaluate(`(() => { const s = document.getElementById('cine-fs'); if (!s) return null;
    const r = s.getBoundingClientRect(); return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) }; })()`);
  OUT.puntoFs = pfs;
  await pg.evaluate(`(() => { window.__fsMotivo = null;
    const ov = document.getElementById('cine-ov');
    const orig = ov.requestFullscreen;
    ov.requestFullscreen = function () { const r = orig.call(ov);
      if (r && r.catch) r.catch(e => { window.__fsMotivo = String(e && e.message || e).slice(0,200); });
      return r; };
    return true; })()`);
  try { await pg.bringToFront(); } catch (e) {}
  if (pfs) { try { await pg.mouse.click(pfs.x, pfs.y); } catch (e) { OUT.clickFsErr = String(e.message).slice(0,160); } }
  await pg.waitForTimeout(600);
  OUT.fsMotivo = await pg.evaluate('window.__fsMotivo');
  await pg.waitForTimeout(900);
  OUT.fs = await pg.evaluate('__L15.medirFs()');
  OUT.sinCol = await pg.evaluate('__L15.sinColumna()');
  OUT.fsSinCol = await pg.evaluate('__L15.medirFs()');
  await pg.evaluate('__L15.sinColumna()');
  OUT.dosV = await pg.evaluate('__L15.dosVistas()');
  OUT.fs2v = await pg.evaluate('__L15.medirFs()');
  /* ── dos clics reales sobre el canvas: dispara la calibracion de distancia ── */
  OUT.estadoAntes = await pg.evaluate('__L15.estadoMed()');
  const p1 = await pg.evaluate('__L15.puntoCanvas(120,120)');
  const p2 = await pg.evaluate('__L15.puntoCanvas(420,120)');
  if (p1 && p2) {
    await pg.mouse.click(p1.x, p1.y); await pg.waitForTimeout(260);
    OUT.estadoEntre = await pg.evaluate('__L15.estadoMed()');
    await pg.mouse.click(p2.x, p2.y); await pg.waitForTimeout(500);
  } else OUT.sinPunto = true;
  OUT.estadoDespues = await pg.evaluate('__L15.estadoMed()');
  OUT.censo = await pg.evaluate('__L15.censoMontaje()');
  /* ── la prueba por PIXELES: el fixture es verde puro; si el cuadro no se pinta el centro
       sigue verde ── */
  const png = await pg.screenshot();
  await writeFile('/tmp/_l15_fs.png', png);
  OUT.pixCentro = await pg.evaluate(`(() => {
    const c = document.createElement('canvas');
    return null; })()`);
  /* el pixel se lee en node, del PNG, con una decodificacion minima via el propio navegador */
  const b64 = png.toString('base64');
  OUT.pix = await pg.evaluate(`(async () => {
    const img = new Image();
    await new Promise(r => { img.onload = r; img.onerror = r; img.src = 'data:image/png;base64,' + ${JSON.stringify(b64)}; });
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const px = (x,y) => { const d = g.getImageData(x,y,1,1).data; return d[0]+','+d[1]+','+d[2]; };
    return { w: img.width, h: img.height,
             centro: px(Math.round(img.width/2), Math.round(img.height/2)),
             centroArriba: px(Math.round(img.width/2), Math.round(img.height/2) - 70),
             esquina: px(8, 8) };
  })()`);
} catch (e) { OUT.fatal = String(e && e.message || e).slice(0, 400); }
await ctx.close(); await nav.close(); srv.close();
console.log(JSON.stringify(OUT, null, 1));
process.exit(0);
