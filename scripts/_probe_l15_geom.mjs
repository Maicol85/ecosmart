/* LOTE 15 — sonda de geometria de la fila de acciones del Informe. Solo lectura.
   Mide donde quedan «Documentos», «Evidencia» y «Cuadros» y quien es el ultimo de la fila,
   que es lo que TC-795 y TC-938 afirman. El cuerpo va en un archivo aparte: un acento grave
   dentro de un template literal es la trampa que esta casa ya pago cuarenta y una veces. */
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const chromium = _pw.chromium;
import { readFileSync } from 'fs';
const cuerpo = readFileSync(new URL('./_probe_l15_geom_cuerpo.js', import.meta.url), 'utf8');
const br = await chromium.launch({ channel: 'chrome' });
const pg = await br.newPage({ viewport: { width: 1440, height: 900 } });
await pg.goto('file://' + process.argv[2]);
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; });
await pg.evaluate(() => { try { showTab('informe'); } catch (e) {} });
await pg.waitForTimeout(600);
console.log(JSON.stringify(await pg.evaluate(cuerpo), null, 1));
await br.close();
