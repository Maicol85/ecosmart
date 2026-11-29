#!/usr/bin/env node
/**
 * _probe_l15_t3.mjs - TAREA 3: las capas del visor se ven en PANTALLA COMPLETA REAL.
 * Pide la pantalla completa con un CLIC REAL y la mide por ESTRUCTURA y por PIXELES.
 *     node scripts/_probe_l15_t3.mjs <ruta-absoluta/index.html>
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
const CUERPO = await readFile(new URL('./_probe_l15_t3_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome', headless:false });
const ctx = await nav.newContext({ viewport: null });
const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1800);
await pg.evaluate(() => { try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {} });
const OUT = { errsPagina: errs };
/* el pixel central de la pantalla: el fixture es VERDE PURO, asi que verde = la capa no se pinta */
const pix = async () => {
  const png = await pg.screenshot();
  const b64 = png.toString('base64');
  const r = await pg.evaluate(`(async () => {
    const img = new Image();
    await new Promise(r => { img.onload = r; img.onerror = r; img.src = 'data:image/png;base64,' + ` + JSON.stringify(b64) + `; });
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const p = (x,y) => { const d = g.getImageData(x,y,1,1).data; return d[0]+','+d[1]+','+d[2]; };
    return { w: img.width, h: img.height,
             centro: p(Math.round(img.width/2), Math.round(img.height/2)),
             arriba: p(Math.round(img.width/2), Math.round(img.height/2) - 120) };
  })()`);
  return r;
};
try {
  await pg.evaluate(CUERPO);
  OUT.prep = await pg.evaluate('__L15.prep(true)');
  await pg.bringToFront();
  const pfs = await pg.evaluate(`(() => { const s = document.getElementById('cine-fs'); if (!s) return null;
    const r = s.getBoundingClientRect(); return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) }; })()`);
  if (pfs) await pg.mouse.click(pfs.x, pfs.y);
  await pg.waitForTimeout(900);
  OUT.fs = await pg.evaluate('__L15.medirFs()');
  OUT.pixSinCuadro = await pix();
  /* dos clics reales sobre el canvas: abre el cuadro de los milimetros */
  const p1 = await pg.evaluate('__L15.puntoCanvas(120,120)');
  const p2 = await pg.evaluate('__L15.puntoCanvas(420,120)');
  await pg.mouse.click(p1.x, p1.y); await pg.waitForTimeout(260);
  await pg.mouse.click(p2.x, p2.y); await pg.waitForTimeout(600);
  OUT.censoDentro = await pg.evaluate('__L15.censoMontaje()');
  OUT.pixConCuadro = await pix();
  OUT.escribio = await pg.evaluate('__L15.escribirMm("12.5")');
  OUT.capaEncima = await pg.evaluate('__L15.capaEncima()');
  /* Escape con el cuadro abierto en pantalla completa: tiene que cerrar EL CUADRO y dejar el
     visor en pantalla completa */
  await pg.keyboard.press('Escape');
  await pg.waitForTimeout(500);
  OUT.trasEsc = await pg.evaluate(`(() => ({
    cuadro: !!document.querySelector('[data-med-calmm]'),
    fsSigue: (typeof cineFsActiva === 'function') ? cineFsActiva() : null,
    visorAbierto: (document.getElementById('cine-ov') || {}).style ? document.getElementById('cine-ov').style.display !== 'none' : null
  }))()`);
  OUT.otros = await pg.evaluate('__L15.abrirOtros()');
  /* ── 3.2 · el navegador SALE de pantalla completa con el cuadro abierto ── */
  await pg.evaluate('document.exitFullscreen && document.exitFullscreen()');
  await pg.waitForTimeout(800);
  OUT.censoFuera = await pg.evaluate('__L15.censoMontaje()');
  OUT.pixFuera = await pix();
  OUT.estadoFuera = await pg.evaluate('__L15.escribirMm("12.5")');
  /* ── 3.1 segundo parrafo · se VUELVE a entrar con el cuadro abierto: el mecanismo lo atiende
       `cineFsSync`, y se mide llamandolo, porque el boton queda DEBAJO del velo del cuadro ── */
  OUT.vuelta = await pg.evaluate(`(async () => {
    const ov = document.getElementById('cine-ov');
    const cap = document.querySelector('[data-med-calmm]');
    const r = { antes: cap ? (cap.parentNode === document.body ? 'body' : cap.parentNode.id) : null };
    /* se finge que el navegador entro a pantalla completa: el destino lo decide la API, asi que
       se la sustituye para medir el MECANISMO sin depender de un gesto que el velo tapa */
    const orig = Object.getOwnPropertyDescriptor(Document.prototype, 'fullscreenElement');
    Object.defineProperty(document, 'fullscreenElement', { get: () => ov, configurable: true });
    const n = _cineCapasReubicar();
    r.movidas = n;
    r.despues = cap ? (cap.parentNode === document.body ? 'body' : cap.parentNode.id) : null;
    r.focoRepuesto = document.activeElement === document.querySelector('[data-med-calmm="inp"]');
    r.valorIntacto = (document.querySelector('[data-med-calmm="inp"]') || {}).value;
    delete document.fullscreenElement;
    return r; })()`);
} catch (e) { OUT.fatal = String(e && e.message || e).slice(0, 400); }
await ctx.close(); await nav.close(); srv.close();
console.log(JSON.stringify(OUT, null, 1));
process.exit(0);
