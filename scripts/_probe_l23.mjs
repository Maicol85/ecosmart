/* Sonda del lote 23 — la tarjeta «Datos para el ecografo» en dos bloques (§Q1), el panel
   «Comprobar la conexion» (§Q2) y los cuatro «?» de ayuda.
   Solo lectura sobre el repositorio: levanta el conector falso en loopback, sirve `index.html`
   desde un puerto al azar y apunta el modulo con `window.__clnkBaseTest`.
   El cuerpo vive en `_probe_l23_cuerpo.js` a proposito: asi los acentos graves son codigo. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import { servirConectorFalso } from './_conector_falso.mjs';
/* La MISMA ruta que las otras sondas de esta casa: playwright vive en `~/.pwtmp`. */
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css',
               '.json':'application/json' };
const { port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try { const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/,'') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' })
        .end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});
const F = await servirConectorFalso({ origenes: 'http://127.0.0.1:' + port });
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ viewport: { width: 1280, height: 900 } });
const pg = await ctx.newPage();
const errs = [], cons = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 170)));
pg.on('console', m => { if (m.type() === 'error') cons.push(m.text().slice(0, 170)); });
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 120000 });
await pg.waitForTimeout(2600);

const cuerpo = await readFile(join(dirname(FILE), 'scripts/_probe_l23_cuerpo.js'), 'utf8');
const pre = 'const BASE = ' + JSON.stringify('http://127.0.0.1:' + F.port) + ';\n' +
            'const CODIGO = ' + JSON.stringify(F.codigo) + ';\n';
let out;
try { out = await pg.evaluate(pre + cuerpo); }
catch (e) { out = { ERROR: String(e && e.message || e).slice(0, 400) }; }
console.log(JSON.stringify(out, null, 1));
console.log('\n--- errores de pagina:', errs.length, errs.slice(0, 6).join(' | '));
console.log('--- errores de consola:', cons.length, cons.slice(0, 6).join(' | '));
await nav.close(); try { F.cerrar && F.cerrar(); } catch (e) {}
process.exit(0);
