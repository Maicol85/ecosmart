#!/usr/bin/env node
/* _probe_l27_caps.mjs — LOTE 27: las capturas REALES en Chrome que la orden pide, a 1190 px y en
   movil. SOLO LEE el archivo; la siembra vive en su cuerpo aparte para que los acentos graves
   sean codigo llano. SIN UN DATO DE NINGUN PACIENTE: los numeros son sembrados.

     ANCHO=1190 ALTO=940 OUT=/ruta node scripts/_probe_l27_caps.mjs            */
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
/* /!\ LA RUTA SALE DEL ENTORNO Y NO ES UNA CONSTANTE ABSOLUTA: con la ruta del arbol vivo fija,
   correr la sonda DESDE un worktree mide dos veces el MISMO archivo y los numeros salen identicos
   -- que es lo que la prueba querria afirmar. Es la trampa que PANT-37 pago con su sonda de dos
   arboles. Con FILE puesto, mide el que se le diga. */
const FILE = process.env.FILE || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const OUT = process.env.OUT || '/tmp/l27caps';
const ANCHO = parseInt(process.env.ANCHO || '1190', 10);
const ALTO = parseInt(process.env.ALTO || '940', 10);
const SUF = process.env.SUF || (ANCHO + 'px');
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
const ctx = await nav.newContext({ viewport: { width: ANCHO, height: ALTO }, deviceScaleFactor: 2 });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 120000 });
await pg.waitForTimeout(2600);
await pg.evaluate(() => { try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {} });
await pg.waitForTimeout(200);

const cuerpo = await readFile(process.env.CUERPO || (raiz + '/scripts/_probe_l27_caps_cuerpo.js'), 'utf8');
const reg = await pg.evaluate(cuerpo);

/* /!\ UN PASO, UNA CAPTURA, Y EN ESE ORDEN. La primera version corria toda la siembra y
   capturaba al final: las tres capturas del mismo nodo salian IDENTICAS -147.183 bytes las
   tres- porque mostraban el estado final, y el cartel del tacho ya estaba cerrado. */
/* (!) LOS PASOS SON CONFIGURABLES, y es lo que deja medir el MOVIL en el estado que importa:
   CUERPO2 corre AL FINAL, asi que con el paso del circulo incluido mide una tabla que ya no
   tiene ninguna nota -- o sea sobre el caso que no hace falta medir. */
const PASOS = (process.env.PASOS || 'preparar,a_difiere,b_trasCirculo,c_areaA2C,c2_areaA4C').split(',');
const r = { registro: reg, pasos: {} };
for (const nom of PASOS) {
  let res;
  try { res = await pg.evaluate(n => window.__l27caps[n](), nom); }
  catch (e) { r.pasos[nom] = { ERROR: String(e && e.message || e).slice(0, 140) }; continue; }
  await pg.waitForTimeout(260);
  r.pasos[nom] = res;
  if (nom === 'preparar' || !res || !res.sel) continue;
  try {
    const el = await pg.$(res.sel);
    if (el) { await el.screenshot({ path: OUT + '/l27_' + nom + '_' + SUF + '.png', timeout: 15000 });
              r.pasos[nom].captura = 1; }
    else r.pasos[nom].captura = 'no existe ' + res.sel;
  } catch (e) { r.pasos[nom].captura = String(e && e.message || e).slice(0, 80); }
}
/* y la medicion final de desplazamiento, con el cuerpo que la orden pide para el movil */
if (process.env.CUERPO2) {
  try { r.movil = await pg.evaluate(await readFile(process.env.CUERPO2, 'utf8')); }
  catch (e) { r.movil = { ERROR: String(e && e.message || e).slice(0, 140) }; }
}
console.log(JSON.stringify({ ancho: ANCHO, alto: ALTO, out: OUT, errs, r }, null, 1));
await nav.close(); srv.close(); process.exit(0);
