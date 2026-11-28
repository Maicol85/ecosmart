#!/usr/bin/env node
/**
 * _probe_bibpd.mjs - el camino del medico con archivos REALES del pendrive. Solo MIDE y solo LEE.
 * Los archivos NO se copian: se sirven por el servidor local de la sonda y la pagina los baja
 * con fetch, igual que el arnes de la suite los pasa por CDP.
 *     node scripts/_probe_bibpd.mjs <ruta-absoluta/index.html>
 */
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, extname, dirname, basename } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2];
if (!FILE) { console.error('falta la ruta ABSOLUTA del index.html'); process.exit(2); }
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const PD = process.env.ECO_PENDRIVE || '/Volumes/DISK_IMG';

/* ── los archivos del pendrive, elegidos por TAMANIO: los mas chicos de cada clase ── */
async function hojas(dir, prof) {
  if (prof > 5) return [];
  let ns = []; try { ns = await readdir(dir, { withFileTypes:true }); } catch { return []; }
  const r = [];
  for (const n of ns) { if (n.name.startsWith('.')) continue;
    const p = join(dir, n.name);
    if (n.isDirectory()) r.push(...await hojas(p, prof + 1)); else r.push(p); }
  return r;
}
const todos = await hojas(join(PD, 'GEMS_IMG'), 0);
const conTam = [];
for (const p of todos) { try { conTam.push({ p, n:(await stat(p)).size }); } catch {} }
conTam.sort((a, b) => a.n - b.n);
/* ⚠️ SE EXIGE QUE EL ARCHIVO DECLARE SUS REGIONES DE ULTRASONIDO -(0018,6011)-, Y NO ES UN
   ADORNO: medido sobre los 335 DICOM del pendrive, 21 de los 22 multicuadro las traen y el
   UNICO que no es Q9JGACOI, que es justo el que una eleccion por tamanio agarra primero. Sin
   regiones, _medAutoCalibrar prende el modo calibrar y el arrastre no registra un punto: la
   primera corrida de esta sonda midio «no se puede trazar» sobre un producto que si traza.
   Tambien se prefiere, cuando esta, el multicuadro que el medico nombro en su reporte. */
const TAG6011 = Buffer.from([0x18, 0x00, 0x11, 0x60]);
const PREF = (process.env.ECO_PD_PREF || 'Q9JG9U02').split(',').filter(Boolean);
const elegidos = { multi:[], fijas:[] };
const conReg = { multi:[], fijas:[] };
for (const { p, n } of conTam) {
  let b; try { b = await readFile(p); } catch { continue; }
  if (b.slice(128,132).toString('ascii') !== 'DICM') continue;
  if (b.indexOf(TAG6011) < 0) continue;                       // sin regiones: no sirve de fixture
  const esMulti = b.indexOf(Buffer.from('1.2.840.10008.5.1.4.1.1.3.1')) > -1;
  (esMulti ? conReg.multi : conReg.fijas).push({ p, n, b });
}
/* el preferido primero, si esta */
for (const nom of PREF) {
  const i = conReg.multi.findIndex(x => basename(x.p) === nom);
  if (i > 0) conReg.multi.unshift(conReg.multi.splice(i, 1)[0]);
}
elegidos.multi = conReg.multi.slice(0, 2);
elegidos.fijas = conReg.fijas.slice(0, 2);
/* El ORDEN DE IMPORTACION se mezcla a proposito: fija, cine, fija, cine, fija, cine - que es
   como un estudio de verdad sale del ecografo. El defecto no depende de este orden, porque el de
   `listar` es el de la clave primaria y es independiente, pero asi la escena se parece a la real. */
const LISTA = [];
for (let i = 0; i < 2; i++) { if (elegidos.fijas[i]) LISTA.push(elegidos.fijas[i]);
                              if (elegidos.multi[i]) LISTA.push(elegidos.multi[i]); }
if (!LISTA.length) { console.log(JSON.stringify({ err:['no se encontraron DICOM en ' + PD] })); process.exit(0); }

const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css' };
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try {
      const u = decodeURIComponent(req.url.split('?')[0]);
      const m = u.match(/^\/pd\/(\d+)$/);
      if (m) { const it = LISTA[+m[1]];
        if (!it) { rq.writeHead(404).end('no'); return; }
        rq.writeHead(200, { 'Content-Type':'application/octet-stream' }).end(it.b); return; }
      const rel = u.replace(/^\/+/,'') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}).end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
});
const CUERPO = await readFile(new URL('./_probe_bibpd_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome' });
const ctx = await nav.newContext({ viewport:{ width:1440, height:900 } });
const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1800);
let r;
/* ** EL ARGUMENTO SE EMBUTE EN EL TEXTO Y NO SE PASA COMO SEGUNDO PARAMETRO: `evaluate` con un
   STRING lo evalua como EXPRESION y DESCARTA el argumento, asi que ARG llegaba undefined y la
   sonda devolvia vacio en los dos lados. Esta casa ya lo pago antes. */
const ARG = JSON.stringify({ n: LISTA.length, nombres: LISTA.map(x => basename(x.p)) });
try { r = await pg.evaluate('(' + CUERPO + ')(' + ARG + ')'); }
catch (e) { r = { err:['evaluate: ' + String(e && e.message || e).slice(0,600)] }; }
await ctx.close(); await nav.close(); srv.close();
console.log(JSON.stringify({ pendrive:{ ruta:PD, archivos:todos.length,
  importados: LISTA.map(x => basename(x.p) + ' (' + Math.round(x.n/1024) + ' KB)') },
  ...r, errsPagina: errs }, null, 1));
process.exit(0);
