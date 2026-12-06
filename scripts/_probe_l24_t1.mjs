#!/usr/bin/env node
/* _probe_l24_t1.mjs — LOTE 24 · TAREA 1a: reproducir la ✕ de la grilla de Imagenes. SOLO LEE. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const CUERPO = process.argv[3] || new URL('./_probe_l24_t1_cuerpo.js', import.meta.url).pathname;
const ANCHO = parseInt(process.argv[4] || '1190', 10);
const COARSE = process.argv[5] === 'coarse';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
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
const ctx = await nav.newContext(Object.assign({ viewport: { width: ANCHO, height: 940 } },
  COARSE ? { hasTouch: true, isMobile: false } : {}));
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 120000 });
await pg.waitForTimeout(2600);
const cuerpo = await readFile(CUERPO, 'utf8');
let out;
try { out = await pg.evaluate(cuerpo); } catch (e) { out = { ERROR: String(e && e.message || e).slice(0, 400) }; }
/* ── el CLIC REAL, con el raton de Playwright y no con un evento sintetico ── */
let clic = { nota: 'sin coordenadas' };
try {
  const c = out && out.clicEn;
  if (c && c.x) {
    await pg.mouse.click(c.x, c.y);
    await pg.waitForTimeout(700);
    clic = await pg.evaluate(() => {
      const ov = document.querySelector('[data-borr-conf]');
      const cine = document.getElementById('cine-ov');
      const vis = n => { try { return !!n && getComputedStyle(n).display !== 'none'; } catch (e) { return false; } };
      return {
        cartelBorrar: vis(ov),
        cartelTexto: ov ? (ov.textContent || '').slice(0, 90) : null,
        cineExiste: !!cine,
        visorAbierto: vis(cine),
        cineOculto: (typeof _cineOculto !== 'undefined') ? !!_cineOculto : 'no existe',
        noPdf0: !!(imgSlots && imgSlots[0] && imgSlots[0].noPdf),
        slots: (imgSlots || []).filter(s => s && s.dataURL).length,
        toast: (document.getElementById('toast') || {}).textContent || null
      };
    });
  }
} catch (e) { clic = { ERROR: String(e && e.message || e).slice(0, 200) }; }
console.log(JSON.stringify({ ancho: ANCHO, coarse: COARSE, errs, out, clic }, null, 2));
await nav.close(); srv.close();
process.exit(0);
