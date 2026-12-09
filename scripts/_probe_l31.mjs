#!/usr/bin/env node
/* _probe_l31.mjs - LOTE 31: sonda de diagnostico y de verificacion del panel de orientacion.
   SOLO LEE el archivo que se le indique; el cuerpo vive aparte para que los acentos graves sean
   codigo llano. SIN UN DATO DE NINGUN PACIENTE: los valores son sembrados.
     ANCHO=1440 ALTO=900 CUERPO=scripts/_probe_l31_t1_cuerpo.js PASOS=a,b node scripts/_probe_l31.mjs */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
/* La ruta sale del entorno: con una constante absoluta, correr la sonda DESDE un worktree mide
   dos veces el MISMO archivo y los numeros salen identicos -- la trampa que PANT-37 pago. */
const FILE = process.env.FILE || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const ANCHO = parseInt(process.env.ANCHO || '1440', 10);
const ALTO = parseInt(process.env.ALTO || '900', 10);
const MOVIL = process.env.MOVIL === '1';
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
const ctx = await nav.newContext(Object.assign(
  { viewport: { width: ANCHO, height: ALTO } },
  MOVIL ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}));
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 170)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 120000 });
await pg.waitForTimeout(2600);
await pg.evaluate(() => { try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {} });
await pg.waitForTimeout(200);
const cuerpo = await readFile(join(raiz, process.env.CUERPO || 'scripts/_probe_l31_t1_cuerpo.js'), 'utf8');
const reg = await pg.evaluate(cuerpo);
const PASOS = (process.env.PASOS || 'preparar,abrir,nota:0,cerrarTodo,censoZ').split(',');
const API = process.env.API || '__l31t1';
const r = { registro: reg, pasos: {} };
for (const p of PASOS) {
  const [fn, arg] = p.split(':');
  try { r.pasos[p] = await pg.evaluate(
    ([a, f, g]) => Promise.resolve(window[a][f](g === undefined ? undefined : Number(g))),
    [API, fn, arg]); }
  catch (e) { r.pasos[p] = { ERROR: String(e && e.message || e).slice(0, 200) }; }
  await pg.waitForTimeout(160);
}
console.log(JSON.stringify({ file: FILE, ancho: ANCHO, alto: ALTO, movil: MOVIL, errs, r }, null, 1));
await nav.close(); srv.close(); process.exit(0);
