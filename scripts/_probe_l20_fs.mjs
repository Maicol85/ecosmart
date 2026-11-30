#!/usr/bin/env node
/**
 * _probe_l20_fs.mjs — LOTE 20, TAREA 3: la pantalla completa REAL, con clics de Playwright.
 *
 * ⚠️ `requestFullscreen` EXIGE UN GESTO DE USUARIO Y LA VENTANA AL FRENTE, y es la leccion que el
 * lote 15 dejo escrita: con `bringToFront()` Chrome la concede y sin el la rechaza con «not
 * granted», cuyo sintoma es identico a «la API no existe» -el boton cae al tamanio grande por su
 * propio respaldo-. Y un `.click()` del DOM NO es un gesto de usuario: los clics tienen que salir
 * de Playwright. Por eso esta sonda tiene pasos desde Node en vez de un cuerpo de pagina.
 *
 *   node scripts/_probe_l20_fs.mjs <ruta-absoluta/index.html> [chromium|webkit]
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
const nav = MOTOR === 'webkit'
  ? await _pw.webkit.launch()
  : await _pw.chromium.launch({ channel:'chrome' });
const ctx = await nav.newContext({ viewport:{ width:1400, height:900 } });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push('PAGINA: ' + e.message));
pg.on('console', m => { if (m.type() === 'error') errs.push('CONSOLA: ' + m.text().slice(0,180)); });
await pg.bringToFront();
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(2300);
await pg.evaluate(() => { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; });
await pg.waitForTimeout(260);
const SEMBRAR = await readFile(new URL('./_probe_l20_fs_sembrar.js', import.meta.url), 'utf8');
const LEER    = await readFile(new URL('./_probe_l20_fs_leer.js', import.meta.url), 'utf8');
const o = { motor: MOTOR };
try {
  o.sembrado = await pg.evaluate(SEMBRAR);
  await pg.waitForTimeout(500);
  o.antes = await pg.evaluate(LEER);
  /* GESTO REAL: el boton de la barra de arriba. */
  await pg.click('#cine-hdr-cine-fs');
  await pg.waitForTimeout(900);
  o.trasEntrar = await pg.evaluate(LEER);
  /* Medir en pantalla completa: dos clics reales sobre el canvas de medicion. */
  o.medir = await pg.evaluate(() => { try { medHerramienta('dist');
    return { herr: _medHerr, lineas: _medLineas.length }; } catch (e) { return 'ERR ' + e.message; } });
  { const bb = await pg.locator('#cine-med').boundingBox();
    if (bb) { await pg.mouse.click(bb.x + 60, bb.y + 60); await pg.waitForTimeout(150);
              await pg.mouse.click(bb.x + 200, bb.y + 60); await pg.waitForTimeout(260); } }
  o.medirDesp = await pg.evaluate(() => { try { return { lineas: _medLineas.length,
    ultima: _medLineas.length ? Math.round((_medLineas[_medLineas.length-1].mm||0)*10)/10 : null };
    } catch (e) { return 'ERR ' + e.message; } });
  /* Calibrar: el cuadro de los milimetros tiene que montarse DENTRO del elemento en pantalla
     completa, que es lo que el lote 15 arreglo. */
  o.calibrar = await pg.evaluate(async () => {
    try {
      const pr = _medCalPedirMm();
      await new Promise(r => setTimeout(r, 300));
      const c = document.querySelector('[data-med-calmm]');
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement || null;
      const r = { hayCuadro: !!c, dentro: !!(c && fsEl && fsEl.contains(c)),
        bajoElCentro: (function(){ const e = document.elementFromPoint(
          Math.round(innerWidth/2), Math.round(innerHeight/2)); return e ? (e.id || e.tagName) : 'nada'; })(),
        campoVis: (function(){ const i = c && c.querySelector('input');
          if (!i) return false; const b = i.getBoundingClientRect(); return b.width > 0 && b.height > 0; })() };
      document.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
      await new Promise(r2 => setTimeout(r2, 300));
      try { await pr; } catch (e) {}
      r.cerrado = !document.querySelector('[data-med-calmm]');
      r.siguePantallaCompleta = cineFsActiva();
      return r;
    } catch (e) { return 'ERR ' + e.message; }
  });
  /* Esc sale de la pantalla completa, por el camino nativo. */
  await pg.keyboard.press('Escape');
  await pg.waitForTimeout(900);
  o.trasEscape = await pg.evaluate(LEER);
  /* Vuelve a entrar y se oculta el visor: tiene que salir de la pantalla completa. */
  await pg.click('#cine-hdr-cine-fs');
  await pg.waitForTimeout(900);
  o.entroOtraVez = await pg.evaluate(LEER);
  await pg.click('#cine-cerrar-todo');
  await pg.waitForTimeout(900);
  o.trasOcultarEnFs = await pg.evaluate(LEER);
  /* Y al volver abre en tamanio normal. */
  await pg.click('#cine-volver-fijo');
  await pg.waitForTimeout(700);
  o.trasVolver = await pg.evaluate(LEER);
  /* El boton sale de la pantalla completa cuando ya esta en ella. */
  await pg.click('#cine-hdr-cine-fs');
  await pg.waitForTimeout(900);
  const a = await pg.evaluate(LEER);
  await pg.click('#cine-hdr-cine-fs');
  await pg.waitForTimeout(900);
  o.botonSale = { entro: a.fsActiva, salio: (await pg.evaluate(LEER)).fsActiva };
} catch (e) { o.err = String(e.message).slice(0, 300); }
o.erroresPagina = errs;
console.log(JSON.stringify(o, null, 1));
await nav.close(); srv.close();
