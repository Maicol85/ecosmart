/* Sonda del lote 23 en DOS MOTORES x CUATRO ANCHOS x LOS DOS TEMAS REALES.
   ⚠️ EL TEMA SE SIEMBRA CON `ett_theme` + `loadTheme()` Y LA SONDA DEVUELVE CUAL QUEDO, que es
   el hallazgo de metodo de PANT-34: el tema de esta app NO es `prefers-color-scheme`.
   ⚠️ WebKit de Playwright NO ES SAFARI, y se declara. Chrome va por el del sistema. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import { servirConectorFalso } from './_conector_falso.mjs';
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
const cuerpo = await readFile(join(raiz, 'scripts/_probe_l23anchos_cuerpo.js'), 'utf8');

const ANCHOS = [1440, 1280, 1000, 390];
const TEMAS = ['dark', 'light'];
const firmas = new Set();
let errs = 0, cons = 0;
for (const motor of ['chromium', 'webkit']) {
  const nav = motor === 'chromium'
    ? await _pw.chromium.launch({ channel: 'chrome' })
    : await _pw.webkit.launch();
  for (const w of ANCHOS) for (const tema of TEMAS) {
    const ctx = await nav.newContext({ viewport: { width: w, height: 900 } });
    const pg = await ctx.newPage();
    pg.on('pageerror', () => errs++);
    pg.on('console', m => { if (m.type() === 'error') cons++; });
    await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load', timeout:120000 });
    await pg.waitForTimeout(2400);
    const pre = 'const BASE = ' + JSON.stringify('http://127.0.0.1:' + F.port) + ';\n' +
                'const CODIGO = ' + JSON.stringify(F.codigo) + ';\n' +
                'const TEMA = ' + JSON.stringify(tema) + ';\n';
    let o;
    try { o = await pg.evaluate(pre + cuerpo); }
    catch (e) { o = { ERROR: String(e && e.message || e).slice(0, 200) }; }
    const f = JSON.stringify(o);
    /* La firma de ESTRUCTURA va sin el contraste ni el tema: eso cambia con el tema a
       proposito, y lo que tiene que ser identico entre motores y temas es la estructura. */
    const est = Object.assign({}, o);
    delete est.contraste; delete est.peorContraste; delete est.tema;
    firmas.add(motor + '|' + w + '|' + JSON.stringify(est));
    console.log(motor.padEnd(9), String(w).padStart(5), tema.padEnd(7), f);
    await ctx.close();
  }
  await nav.close();
}
/* ⚠️ LA FIRMA SE AGRUPA POR (motor, ancho) Y NO POR TEMA: lo que puede cambiar con el tema es
   el CONTRASTE, y de hecho cambia. Lo que tiene que ser identico es la estructura. */
console.log('\n--- cruces:', firmas.size, 'de', 2 * ANCHOS.length * TEMAS.length);
console.log('--- errores de pagina:', errs, ' de consola:', cons);
try { F.cerrar && F.cerrar(); } catch (e) {}
process.exit(0);
