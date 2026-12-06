#!/usr/bin/env node
/* _probe_l24_caps.mjs — LOTE 24: las capturas REALES en Chrome que la orden pide. SOLO LEE.
   La grilla de Imagenes a 90, 120 y 180 px de celda, y el renglon «Visor abierto» con su ✕.
   Sin un dato de ningun paciente: los nombres son sembrados y la imagen es un canvas. */
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const OUT = process.env.OUT || '/tmp';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
await mkdir(OUT, { recursive: true });
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try {
      const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }).end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ viewport: { width: 1190, height: 940 }, deviceScaleFactor: 2 });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 120000 });
await pg.waitForTimeout(2600);

const sembrar = `(() => {
  try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {}
  try { showTab('imagenes'); } catch (e) {}
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 48;
  const cx = cv.getContext('2d'); cx.fillStyle = '#2a4a6a'; cx.fillRect(0, 0, 64, 48);
  cx.fillStyle = '#7fb3e0'; cx.beginPath(); cx.arc(32, 24, 13, 0, 6.3); cx.fill();
  const jpg = cv.toDataURL('image/jpeg', 0.7);
  imgSlotCount = 8;
  for (let i = 0; i < 8; i++) imgSlots[i] = { dataURL: jpg, ampliada: false, calidad: 'media', noPdf: i >= 5 };
  imgSlots.length = 8;
  try { imgRender(); } catch (e) {}
  try { imgPdfRender(); } catch (e) {}
  const g = document.getElementById('img-grid');
  return { celdas: g ? g.children.length : 0 };
})()`;
const r = { errs, semilla: await pg.evaluate(sembrar) };

for (const w of [90, 120, 180]) {
  r['celda' + w] = await pg.evaluate((ww) => {
    const g = document.getElementById('img-grid');
    if (g) g.style.gridTemplateColumns = 'repeat(auto-fill,' + ww + 'px)';
    const c = g && g.children[0];
    if (c) c.scrollIntoView({ block: 'center' });
    return { celdas: g ? g.children.length : 0, ancho: c ? Math.round(c.getBoundingClientRect().width) : 0 };
  }, w);
  await pg.waitForTimeout(300);
  const g = await pg.$('#img-grid');
  if (g) await g.screenshot({ path: OUT + '/l24_grilla_' + w + 'px.png' });
}
await pg.evaluate(() => { const g = document.getElementById('img-grid'); if (g) g.style.gridTemplateColumns = ''; try { imgRender(); } catch (e) {} });

/* ── el renglon «Visor abierto» con su ✕ ── */
r.visor = await pg.evaluate(() => {
  /* La MISMA siembra que TC-1135: el visor quiere la forma {nombre, cuadros, d:{frags,...}}. */
  const jpg = new Uint8Array([255, 216, 255, 217]);
  const REG = [{ ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 500, tipo: 1 }];
  const mk = (n, c) => ({ nombre: n, cuadros: (c || 1),
    d: { frags: Array.from({ length: (c || 1) }, () => jpg), cols: 600, filas: 500, msCuadro: 40, regiones: REG } });
  try { _cineAbrir([mk('L24.dcm', 8)], 'bib'); } catch (e) {}
  try { cineCerrar(); } catch (e) {}
  /* ATENCION: el renglon vive en la tira de la biblioteca, que la pinta `cineStripRender`:
     sin llamarla, `#img-visor-slot` NO EXISTE y el boton del renglon no tiene donde vivir. */
  try { cineStripRender(); } catch (e) {}
  const vis = n => { try { return !!n && n.offsetParent !== null; } catch (e) { return false; } };
  const sl = document.getElementById('cine-volver-slot');
  const f = document.getElementById('cine-volver-fijo');
  const xs = [].slice.call(document.querySelectorAll('[data-cine-desc]'));
  if (sl) sl.scrollIntoView({ block: 'center' });
  const host = document.getElementById('img-visor-slot');
  return { renglonVisible: vis(sl), flotanteVisible: vis(f), equis: xs.length,
           aria: xs.map(n => n.getAttribute('aria-label')),
           ocultas: (typeof cineVistasOcultas === 'function') ? cineVistasOcultas() : '?',
           cineOculto: (typeof _cineOculto !== 'undefined') ? _cineOculto : '?',
           datos: (typeof _vistaA !== 'undefined') ? !!_vistaA.datos : '?',
           slotExiste: !!sl, hostExiste: !!host,
           hostDisp: host ? getComputedStyle(host).display : 'NO',
           slotDisp: sl ? getComputedStyle(sl).display : 'NO',
           pestania: (document.querySelector('.tab-section.active') || {}).id || '?' };
});
await pg.waitForTimeout(700);
/* la tira es asincrona: se sincroniza DESPUES de que pinte */
const v2 = await pg.evaluate(() => {
  try { cineVolverSync(); } catch (e) {}
  const vis = n => { try { return !!n && n.offsetParent !== null; } catch (e) { return false; } };
  const sl = document.getElementById('img-visor-slot');
  const b = sl ? sl.querySelector('button') : null;
  if (b) b.scrollIntoView({ block: 'center' });
  const xs = [].slice.call(document.querySelectorAll('[data-cine-desc]'));
  return { hostExiste: !!sl, boton: !!b, visible: vis(b), equis: xs.length,
           aria: xs.map(n => n.getAttribute('aria-label')),
           rotulo: b ? (b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) : null };
});
r.visorFinal = v2;
await pg.waitForTimeout(300);
const sl = await pg.$('#img-visor-slot');
if (sl) await sl.screenshot({ path: OUT + '/l24_visor_renglon.png' });
const fl = await pg.$('#cine-volver-fijo');
if (fl) { try { await fl.screenshot({ path: OUT + '/l24_visor_flotante.png' }); } catch (e) {} }
console.log(JSON.stringify(r, null, 1));
await nav.close(); srv.close();
process.exit(0);
