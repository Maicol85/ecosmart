// Capturas reales en Chrome del sistema: la grilla de Imagenes a 90, 120 y 180 px de celda, y
// el boton «Visor abierto» con su equis. Sin un dato de ningun paciente.
import { chromium } from 'playwright';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { cuerpo } = require('./_probe_l24_caps_cuerpo.js');
const OUT = process.env.OUT || '/tmp';
const b = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-size=1280,980'] });
const pg = await b.newPage({ viewport: { width: 1190, height: 900 } });
await pg.goto('file://' + process.cwd() + '/index.html');
await pg.waitForTimeout(2500);
await pg.evaluate(() => { try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {} });
await pg.evaluate(() => { try { showTab('imagenes'); } catch (e) {} });
await pg.waitForTimeout(400);
const r = {};
for (const cel of [90, 120, 180]) {
  r['celda' + cel] = await cuerpo(pg, cel);
  await pg.waitForTimeout(250);
  const g = await pg.$('#img-grid');
  if (g) await g.screenshot({ path: OUT + '/l24_grilla_' + cel + '.png' });
}
// El renglon del visor con sus dos botones y su equis.
r.visor = await pg.evaluate(() => {
  try { showTab('imagenes'); } catch (e) {}
  const fr = { ancho: 320, alto: 240, cuadros: 3, frags: [new Uint8Array([1])], nombre: 'cineloop sembrado' };
  try { _cineAbrir(fr, 'sembrado'); } catch (e) {}
  try { cineOcultar(); } catch (e) {}
  try { cineVolverSync(); } catch (e) {}
  const n = document.getElementById('cine-volver-slot');
  const f = document.getElementById('cine-volver-fijo');
  const x = document.querySelector('[data-cine-desc]');
  return {
    renglon: !!n && n.offsetParent !== null,
    flotante: !!f && f.offsetParent !== null,
    equis: !!x, equisAria: x ? x.getAttribute('aria-label') : ''
  };
});
await pg.waitForTimeout(300);
const reng = await pg.$('#cine-volver-slot');
if (reng) { await reng.scrollIntoViewIfNeeded(); await pg.waitForTimeout(200); await reng.screenshot({ path: OUT + '/l24_visor_renglon.png' }); }
const flo = await pg.$('#cine-volver-fijo');
if (flo) await flo.screenshot({ path: OUT + '/l24_visor_flotante.png' });
console.log(JSON.stringify(r, null, 1));
await b.close();
