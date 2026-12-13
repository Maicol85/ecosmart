#!/usr/bin/env node
/**
 * _probe_l39.mjs — Lote 39: el cartel de llegada SIEMPRE se abre, con sus botones por forma; lo
 * retenido por el puente no se re-anuncia; «Descartar» descarta de verdad; y la burbuja es la
 * bandeja de lo pendiente.
 *
 *   node scripts/_probe_l39.mjs [ruta/index.html]
 *
 * Se corre sobre los DOS arboles para el A/B: contra `fb0084f` (cierre del lote 38) los envios
 * de cero nuevas NO abren cartel --es la supresion del lote 35-- y lo retenido se re-anuncia.
 *
 * Usa el conector falso de la bateria, que es la MISMA via con la que se midieron los lotes 34 a
 * 36: un servidor de verdad en loopback, el pedido sale por la red y el motor aplica sus reglas.
 * NO hay un solo dato de ningun paciente: los ids son sinteticos y los archivos no se bajan.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { servirConectorFalso } from './_conector_falso.mjs';

const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };

const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try {
      const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || nom;
      const p = join(raiz, rel);
      if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }).end(await readFile(p));
    } catch {
      /* /!\ `headersSent` NO ES UN LUJO: con el arbol base servido desde una carpeta que tiene
         SOLO index.html, cualquier pedido suelto (el favicon) cae aca con la cabecera ya escrita y
         el `writeHead` tiraba ERR_HTTP_HEADERS_SENT, matando el proceso entero antes de medir. */
      try { if (!rq.headersSent) rq.writeHead(404); rq.end('no'); } catch {}
    }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});

const F = await servirConectorFalso();
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ viewport: { width: 1400, height: 950 } });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String((e && e.message) || e).slice(0, 220)));
/* `servirConectorFalso` devuelve `port` y no `base`: la base se arma aca, igual que la bateria. */
await pg.addInitScript('window.__CLNK_FAKE = ' + JSON.stringify({
  base: 'http://127.0.0.1:' + F.port,
  cerrado: 'http://127.0.0.1:' + F.puertoCerrado,
  codigo: F.codigo }) + ';');
/* /!\ EL DENOMINADOR QUE LA PRIMERA CORRIDA PAGO: sin esto la app arranca con #login-overlay
   puesto, clnkAvisoHayOtraPregunta() devuelve 'login-overlay' y NINGUN cartel se abre nunca --la
   primera pasada dio 10/33 con los 23 fallos por esa unica causa, y la burbuja POSPUESTA aparecia
   hasta en la escena que no debia tener ninguna--. Se abre por el camino de la app, que es mirar
   sessionStorage, y no escondiendo el nodo a mano. */
await pg.addInitScript("try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2800);

let n = 0, mal = 0;
const q = (t, ok, det) => {
  n++; if (!ok) mal++;
  console.log((ok ? '  ok  ' : '  MAL ') + t + (det !== undefined ? '   [' + JSON.stringify(det) + ']' : ''));
};

const R = await pg.evaluate(`(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const O = {};
  const FK = window.__CLNK_FAKE;
  O.hayFake = !!(FK && FK.base);
  if (!O.hayFake) return O;

  /* El detector de arbol: las dos piezas que este lote agrega. Contra el arbol anterior cae por
     CONDICIONES MEDIDAS y no por esto, que solo sirve para rotular la corrida. */
  O.arbolNuevo = (function () { try {
    return typeof window._clnkEsperaN === 'function' &&
           String(_clnkPreguntarQue).indexOf('Agregar igual') >= 0; } catch (e) { return 'ERR'; } })();

  const ctl = o => fetch(FK.base + '/_control', { method:'POST',
    headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(o) }).then(r => r.json());

  /* —— vinculacion por el flujo real, igual que los casos de la bateria —— */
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
  if (!O.vinculado) return O;

  /* —— ayudantes de lectura —— */
  const cartel = () => { const o = document.getElementById('clnkav-ov');
    return !!window._clnkAvisoAbierto && !!o && String(o.style.display || '') === 'flex'; };
  const txt = () => { const x = document.getElementById('clnkav-txt');
    return x ? String(x.textContent || '') : '(sin nodo)'; };
  const botTxt = k => { const b = document.getElementById('clnkav-' + k);
    return b ? String(b.textContent || '') : ''; };
  const botVive = k => { const b = document.getElementById('clnkav-' + k);
    if (!b) return false;
    if (b.disabled === true) return false;
    try { if (getComputedStyle(b).display === 'none') return false; } catch (e) {}
    const r = b.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const botones = () => ['b1','b2','b3','b4','b5'].map(botTxt).filter(x => x.length > 0);
  const burbuja = () => { const b = document.getElementById('clnk-burbuja');
    if (!b) return null;
    try { if (getComputedStyle(b).display === 'none') return null; } catch (e) {}
    const nn = b.querySelector('[data-clnk-bur-n]');
    return nn ? String(nn.textContent || '') : '?';
  };
  const nota = () => { const x = document.getElementById('cfg-clnk-llego');
    if (!x) return '';
    if (String(x.style.display || '') === 'none') return '';
    return String(x.textContent || '');
  };

  const T = Date.now();
  const t0 = T - 9 * 60000;
  const iso = ms => new Date(ms).toISOString();
  const EQ = { id:'eq_l39', estado:'autorizado', aet:'VINNO6', ip:'169.254.11.9',
               nombre_para_mostrar:'VINNO 6', apodo:'Vinno', imagenes:4, ultimo_envio: iso(t0) };
  const im = (id, dt) => ({ id:id, equipo:'eq_l39', recibida: iso(t0 + dt), bytes:570,
                            tipo:'imagen', modalidad:'US', vista:null, origen:'dicom',
                            formato:'dicom', se_puede_ver:true });

  const sembrar = vistas => {
    try { localStorage.setItem('ett_clnk_vistas', JSON.stringify(vistas || {})); } catch (e) {}
    try { window._clnkVistas = null; } catch (e) {}
    try { if (window._clnkAvisadas)
      Object.keys(_clnkAvisadas).forEach(k => { delete _clnkAvisadas[k]; }); } catch (e) {}
    try { if (window._clnkDescartadas)
      Object.keys(_clnkDescartadas).forEach(k => { delete _clnkDescartadas[k]; }); } catch (e) {}
    try { window._clnkEnPuente = Object.create(null); } catch (e) {}
    try { window._clnkTanda = null; window._clnkTandaCerradaPorMedico = false; } catch (e) {}
    try { clnkAvisoCerrar(); } catch (e) {}
    try { clnkBurbujaOcultar(); } catch (e) {}
    try { if (window._clnkNotaBorrar) _clnkNotaBorrar(); } catch (e) {}
    try { window._clnkAvisoGrupo = null; } catch (e) {}
    try { if (window._clnkEsperaVaciar) _clnkEsperaVaciar(); } catch (e) {}
    try { if (window._clnkPorConfirmar) _clnkPorConfirmar.length = 0; } catch (e) {}
  };
  const vis = (ids, d) => { const o = {}; ids.forEach(i => { o[i] = { d:d, t:T }; }); return o; };

  showTab('informe');
  await esp(300);
  O.panelFuera = (clnkPanelALaVista() === false);

  /* ================= (A) TODAS NUEVAS: el cartel de destino de siempre ================= */
  sembrar({});
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('a1',0), im('a2',7000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.A_cartel = cartel();
  O.A_txt = txt();
  O.A_bots = botones();

  /* ================= (B) MEZCLA: 2 nuevas y 3 en un estudio guardado ================= */
  sembrar(vis(['b3','b4','b5'], 'guardado'));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('b1',0), im('b2',3000), im('b3',6000),
              im('b4',9000), im('b5',12000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.B_cartel = cartel();
  O.B_txt = txt();
  O.B_bots = botones();
  O.B_b1vive = botVive('b1');

  /* ================= (C) TODAS REPETIDAS: el cartel SI se abre, sin boton de nuevas ======= */
  sembrar(vis(['c1','c2','c3','c4'], 'guardado'));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('c1',0), im('c2',4000), im('c3',8000),
              im('c4',12000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.C_cartel = cartel();
  O.C_txt = txt();
  O.C_bots = botones();
  O.C_b1 = botTxt('b1');
  O.C_b1vive = botVive('b1');
  O.C_hayNuevas = botones().some(x => x.indexOf('nuevas') > -1);
  O.C_burbuja = burbuja();
  O.C_nota = nota();

  /* ================= (D) TODAS RETENIDAS: ni cartel, ni burbuja, ni nota ================= */
  sembrar(vis(['d1','d2','d3'], 'estudio'));
  try { ['d1','d2','d3'].forEach(x => _clnkPorConfirmar.push(x)); } catch (e) {}
  O.D_retenidas = (function () { try { return _clnkPorConfirmar.length; } catch (e) { return 'ERR'; } })();
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('d1',0), im('d2',5000), im('d3',10000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.D_cartel = cartel();
  O.D_burbuja = burbuja();
  O.D_nota = nota();

  /* ===== (D2) MEZCLA CON RETENIDAS: el cartel cuenta SOLO lo accionable (decision 1) ===== */
  sembrar(vis(['e3','e4','e5'], 'estudio'));
  try { ['e3','e4','e5'].forEach(x => _clnkPorConfirmar.push(x)); } catch (e) {}
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('e1',0), im('e2',3000), im('e3',6000),
              im('e4',9000), im('e5',12000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.E_cartel = cartel();
  O.E_txt = txt();

  /* ================= (F) SINGULAR: 2 nuevas y UNA en un estudio ================= */
  sembrar(vis(['f3'], 'estudio'));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('f1',0), im('f2',4000), im('f3',8000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.F_txt = txt();

  /* ===== (G) DOS DESTINOS: el texto que la expresion regular rompia ===== */
  sembrar(Object.assign(vis(['g2'], 'estudio'), vis(['g3'], 'descartada')));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('g1',0), im('g2',4000), im('g3',8000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.G_txt = txt();

  /* ================= (H) LA BANDEJA: cerrar sin decidir acumula ================= */
  sembrar(vis(['h1','h2','h3'], 'guardado'));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('h1',0), im('h2',4000), im('h3',8000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.H_cartelPrimero = cartel();
  /* la equis: cerrar sin decidir */
  try { clnkAvisoCerrar(true); } catch (e) {}
  await esp(320);
  O.H_burbuja1 = burbuja();
  O.H_bandeja1 = (function () { try { return _clnkEsperaN(); } catch (e) { return 'ERR'; } })();

  /* llega una TANDA NUEVA con la burbuja puesta: cartel nuevo y SOLO lo nuevo */
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('h1',0), im('h2',4000), im('h3',8000),
              im('h9',60000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.H_cartel2 = cartel();
  O.H_txt2 = txt();
  O.H_burbuja2 = burbuja();

  /* y al cerrar ESE sin decidir, la bandeja ACUMULA */
  try { clnkAvisoCerrar(true); } catch (e) {}
  await esp(320);
  O.H_bandeja2 = (function () { try { return _clnkEsperaN(); } catch (e) { return 'ERR'; } })();
  O.H_burbuja3 = burbuja();

  /* ================= (I) DESCARTAR DE VERDAD con cero nuevas ================= */
  sembrar(vis(['i1','i2'], 'guardado'));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('i1',0), im('i2',5000)] });
  await esp(260);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.I_cartel = cartel();
  /* se contesta la confirmacion propia sin tocar el raton: se sustituye borrConfirmar */
  const bcOrig = window.borrConfirmar;
  window.borrConfirmar = async () => true;
  try { await clnkDescartar(['i1','i2']); } catch (e) { O.I_err = String(e).slice(0,120); }
  await esp(700);
  window.borrConfirmar = bcOrig;
  const rI = await fetch(FK.base + '/v1/imagenes', { headers:{ Authorization:'Bearer ' +
    (localStorage.getItem('ett_ceibolink_token') || '') } }).then(r => r.json()).catch(() => null);
  O.I_quedanEnPuente = rI && Array.isArray(rI.imagenes) ? rI.imagenes.length : 'ERR';

  /* ================= (J) VISOR ABIERTO + todas repetidas ================= */
  sembrar(vis(['j1','j2'], 'guardado'));
  await ctl({ reset:true, equipos:[EQ], imagenes:[im('j1',0), im('j2',5000)] });
  await esp(260);
  const jpg = new Uint8Array([255,216,255,217]);
  const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
  try { _cineAbrir([{ nombre:'L39.dcm', cuadros:4,
    d:{ frags:[jpg,jpg,jpg,jpg], cols:600, filas:500, msCuadro:40, regiones:REG } }], 'bib'); } catch (e) {}
  await esp(900);
  O.J_visorAbierto = (function () { try { return !!_cineDatos; } catch (e) { return 'ERR'; } })();
  O.J_bloqueante = (function () { try { return String(clnkAvisoHayOtraPregunta() || ''); } catch (e) { return 'ERR'; } })();
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.J_burbuja = burbuja();
  try { if (window.clnkBurbujaAbrir) await clnkBurbujaAbrir(); } catch (e) {}
  await esp(500);
  try { cineDescartar(); } catch (e) {}
  await esp(400);
  try { await window._clnkSondear(true); } catch (e) {}
  await esp(950);
  O.J_cartelTrasCerrarVisor = cartel();
  O.J_bots = botones();

  try { clnkAvisoCerrar(); clnkBurbujaOcultar(); } catch (e) {}
  return O;
})()`);

console.log('\n==== LOTE 39 · el cartel de llegada, la retencion, descartar y la bandeja ====');
console.log('arbol: ' + FILE);
console.log('detector de arbol (tiene las piezas del lote 39): ' + JSON.stringify(R.arbolNuevo));
console.log('');
q('DENOMINADOR: el conector falso arranco y quedo vinculado por el flujo real', R.vinculado === true, R.vinculado);
q('DENOMINADOR: Configuracion quedo FUERA de la vista, que es como trabaja el medico', R.panelFuera === true, R.panelFuera);
console.log('');
console.log('--- (A) todas nuevas ---');
q('(A1) el cartel se abre', R.A_cartel === true, R.A_cartel);
q('(A2) y es el de destino de siempre: «Adjuntar al estudio actual» primero', (R.A_bots[0] || '').indexOf('estudio actual') > -1, R.A_bots);
console.log('--- (B) mezcla: 2 nuevas y 3 en un guardado ---');
q('(B1) el cartel se abre', R.B_cartel === true, R.B_cartel);
q('(B2) el texto dice 2 nuevas y 3 que ya estaban', R.B_txt.indexOf('2 nuevas') > -1 && R.B_txt.indexOf('3 que ya las ten') > -1, R.B_txt);
q('(B3) cuatro botones: nuevas, todas, vista previa y descartar', R.B_bots.length === 4 &&
  (R.B_bots[0] || '').indexOf('sólo las nuevas (2)') > -1 &&
  (R.B_bots[1] || '').indexOf('Agregar todas (5)') > -1 &&
  (R.B_bots[2] || '').indexOf('Vista previa') > -1 &&
  (R.B_bots[3] || '').indexOf('Descartar') > -1, R.B_bots);
q('(B4) el de nuevas esta VIVO', R.B_b1vive === true, R.B_b1vive);
console.log('--- (C) todas repetidas ---');
q('(C1) el cartel SI se abre', R.C_cartel === true, R.C_cartel);
q('(C2) el texto dice 0 nuevas y de donde vienen', R.C_txt.indexOf('0 nuevas') > -1 && R.C_txt.indexOf('ya las ten') > -1, R.C_txt);
q('(C3) tres botones y el primero es «Agregar igual (4)»', R.C_bots.length === 3 && R.C_b1.indexOf('Agregar igual (4)') > -1, R.C_bots);
q('(C4) NO existe ningun boton de «nuevas»: no esta apagado, no esta', R.C_hayNuevas === false, R.C_bots);
q('(C5) y el de agregar esta VIVO', R.C_b1vive === true, R.C_b1vive);
q('(C6) no queda nota en el panel: lo que diria ya lo dice el cartel', R.C_nota === '', R.C_nota);
console.log('--- (D) todo retenido por el puente (punto 4) ---');
q('DENOMINADOR: tres ids quedaron en la lista de retencion', R.D_retenidas === 3, R.D_retenidas);
q('(D1) NO se abre ningun cartel', R.D_cartel === false, R.D_cartel);
q('(D2) NO aparece ninguna burbuja', R.D_burbuja === null, R.D_burbuja);
q('(D3) NO queda ninguna nota en el panel', R.D_nota === '', R.D_nota);
console.log('--- (E) mezcla con retenidas: se cuenta SOLO lo accionable ---');
q('(E1) el cartel se abre', R.E_cartel === true, R.E_cartel);
q('(E2) y cuenta DOS, no cinco: las tres retenidas no se nombran', R.E_txt.indexOf('2 ') > -1 && R.E_txt.indexOf('5 ') < 0 && R.E_txt.indexOf('ya las ten') < 0, R.E_txt);
console.log('--- (F) y (G) singular/plural ---');
q('(F1) con UNA repetida el texto dice «1 que ya la tenias», no «las»', R.F_txt.indexOf('1 que ya la ten') > -1, R.F_txt);
q('(G1) con DOS destinos enumera el lugar y no se come el verbo', R.G_txt.indexOf('ya estaban:') > -1 && R.G_txt.indexOf('tenías en un estudio y') < 0, R.G_txt);
console.log('--- (H) la bandeja (punto 5, caso d) ---');
q('(H1) el primer cartel se abrio', R.H_cartelPrimero === true, R.H_cartelPrimero);
q('(H2) cerrarlo sin decidir levanta la burbuja con 3', R.H_burbuja1 === '3' && R.H_bandeja1 === 3, [R.H_burbuja1, R.H_bandeja1]);
q('(H3) una tanda nueva con la burbuja puesta ABRE un cartel nuevo', R.H_cartel2 === true, R.H_cartel2);
q('(H4) y ese cartel trae SOLO lo nuevo: una, no cuatro', R.H_txt2.indexOf('1 imagen') > -1, R.H_txt2);
q('(H5) al cerrarlo, la bandeja ACUMULA: 3 + 1 = 4', R.H_bandeja2 === 4 && R.H_burbuja3 === '4', [R.H_bandeja2, R.H_burbuja3]);
console.log('--- (I) «Descartar» con cero nuevas (caso c) ---');
q('(I1) el cartel se abrio', R.I_cartel === true, R.I_cartel);
q('(I2) y «Descartar» BORRO en el puente: no queda ninguna', R.I_quedanEnPuente === 0, R.I_quedanEnPuente);
console.log('--- (J) visor abierto + todas repetidas (caso a) ---');
q('DENOMINADOR: el visor quedo abierto y es el bloqueante', R.J_visorAbierto === true && R.J_bloqueante.length > 0, [R.J_visorAbierto, R.J_bloqueante]);
q('(J1) con el visor abierto se posterga en una burbuja y no se pierde', R.J_burbuja !== null, R.J_burbuja);
q('(J2) cerrado el visor, el cartel entra solo', R.J_cartelTrasCerrarVisor === true, R.J_cartelTrasCerrarVisor);
q('(J3) y trae los botones de «todas repetidas», sin boton de nuevas', R.J_bots.length === 3 && !R.J_bots.some(x => x.indexOf('nuevas') > -1), R.J_bots);

console.log('\nerrores de pagina: ' + (errs.length ? JSON.stringify(errs.slice(0, 4)) : 'ninguno'));
console.log('RESULTADO: ' + (n - mal) + '/' + n + (mal ? '  (' + mal + ' MAL)' : '  ✓'));
await nav.close(); srv.close(); try { F.srv.close(); } catch {}
process.exit(0);
