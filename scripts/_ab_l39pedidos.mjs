#!/usr/bin/env node
/**
 * _ab_l39pedidos.mjs — Lote 39: la cadencia de pedidos CON UNA BURBUJA PUESTA, A/B.
 *
 *   node scripts/_ab_l39pedidos.mjs [ruta/index.html]
 *
 * EL RIESGO QUE MIDE: retirar la mordaza de `_clnkSondear` deja el `await clnkRevisarImagenes()`
 * corriendo en cada turno mientras hay una burbuja, y `/v1/imagenes` lleva token y trae el
 * inventario entero. La guarda `_pend > _clnkEsperaN()` tiene que dejar la cadencia igual.
 * Se cuenta con `performance.getEntriesByType('resource')`, o sea lo que de veras salio por la red.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { servirConectorFalso } from './_conector_falso.mjs';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const VENTANA = Number(process.env.VENTANA_MS || 62000);
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try {
      const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || nom;
      const p = join(raiz, rel);
      if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': extname(p) === '.html' ? 'text/html; charset=utf-8' : 'application/octet-stream' })
        .end(await readFile(p));
    } catch { try { if (!rq.headersSent) rq.writeHead(404); rq.end('no'); } catch {} }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});
const F = await servirConectorFalso();
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.addInitScript('window.__CLNK_FAKE = ' + JSON.stringify({ base: 'http://127.0.0.1:' + F.port, codigo: F.codigo }) + ';');
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2800);

const prep = await pg.evaluate(`(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const FK = window.__CLNK_FAKE;
  const O = { arbolNuevo: typeof window._clnkEsperaN === 'function' };
  window.__clnkBaseTest = FK.base;
  localStorage.removeItem('ett_ceibolink_token');
  cfgSetMode('avanzado'); clnkToggle(true);
  showTab('config'); if (window.cfgOnShow) cfgOnShow();
  await esp(520);
  const inp = document.getElementById('cfg-clnk-codigo');
  if (inp) { inp.value = String(FK.codigo); clnkCodigoInput(inp); }
  await clnkVincular();
  await esp(420);
  O.vinculado = (localStorage.getItem('ett_ceibolink_token') || '').length === 64;
  const T = Date.now(), t0 = T - 9 * 60000, iso = ms => new Date(ms).toISOString();
  const EQ = { id:'eq_l39c', estado:'autorizado', aet:'VINNO6', ip:'169.254.11.9',
               nombre_para_mostrar:'VINNO 6', apodo:'Vinno', imagenes:3, ultimo_envio: iso(t0) };
  const im = (id, dt) => ({ id:id, equipo:'eq_l39c', recibida: iso(t0 + dt), bytes:570,
                            tipo:'imagen', modalidad:'US', vista:null, origen:'dicom',
                            formato:'dicom', se_puede_ver:true });
  const o = {}; ['p1','p2','p3'].forEach(k => { o[k] = { d:'guardado', t:T }; });
  localStorage.setItem('ett_clnk_vistas', JSON.stringify(o));
  window._clnkVistas = null;
  await fetch(FK.base + '/_control', { method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ reset:true, equipos:[EQ], imagenes:[im('p1',0), im('p2',4000), im('p3',8000)] }) });
  showTab('informe');
  await esp(300);
  /* Se levanta la burbuja por el camino del medico: el cartel entra y se cierra con la equis. */
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(900);
  O.cartelAbrio = !!window._clnkAvisoAbierto;
  try { clnkAvisoCerrar(true); } catch (e) {}
  await esp(320);
  const b = document.getElementById('clnk-burbuja');
  O.burbuja = !!(b && getComputedStyle(b).display !== 'none');
  O.bandeja = (typeof window._clnkEsperaN === 'function') ? _clnkEsperaN() : 'n/d';
  O.panelFuera = (clnkPanelALaVista() === false);
  try { performance.clearResourceTimings(); } catch (e) {}
  return O;
})()`);

console.log('arbol: ' + FILE);
console.log('  tiene la bandeja del lote 39: ' + prep.arbolNuevo + ' · vinculado: ' + prep.vinculado +
            ' · el cartel abrio: ' + prep.cartelAbrio + ' · burbuja puesta: ' + prep.burbuja +
            ' · bandeja: ' + prep.bandeja + ' · Config fuera de la vista: ' + prep.panelFuera);
console.log('  contando ' + (VENTANA / 1000) + ' s ...');
await pg.waitForTimeout(VENTANA);
const C = await pg.evaluate(`(() => {
  const base = window.__CLNK_FAKE.base;
  const c = { estado:0, imagenes:0, conexion:0, equipos:0, ajustes:0, otros:0 };
  performance.getEntriesByType('resource').forEach(e => {
    const u = String(e.name || '');
    if (u.indexOf(base) !== 0) return;
    if (u.indexOf('/v1/estado') > -1) c.estado++;
    else if (u.indexOf('/v1/imagenes') > -1) c.imagenes++;
    else if (u.indexOf('/v1/conexion') > -1) c.conexion++;
    else if (u.indexOf('/v1/equipos') > -1) c.equipos++;
    else if (u.indexOf('/v1/ajustes') > -1) c.ajustes++;
    else c.otros++;
  });
  const b = document.getElementById('clnk-burbuja');
  c.burbujaAlFinal = !!(b && getComputedStyle(b).display !== 'none');
  c.cartelAlFinal = !!window._clnkAvisoAbierto;
  return c;
})()`);
const min = VENTANA / 60000;
console.log('  pedidos en la ventana: ' + JSON.stringify(C));
console.log('  por minuto: estado ' + (C.estado / min).toFixed(1) + ' · imagenes ' + (C.imagenes / min).toFixed(1));
console.log('RESULTADO: imagenes/min = ' + (C.imagenes / min).toFixed(1));
await nav.close(); srv.close(); try { F.srv.close(); } catch {}
process.exit(0);
