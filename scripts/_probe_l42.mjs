#!/usr/bin/env node
/**
 * _probe_l42.mjs — Lote 42, PARTE A: los tres ajustes del visor, medidos en Chrome real.
 *
 *   node scripts/_probe_l42.mjs [ruta/index.html]
 *
 * QUE MIDE, punto por punto del pedido:
 *   A1 · la lista de navegacion de Guardados LLEVA los cineloops, en el orden en que se ven en
 *        la galeria; el visor de cineloop trae los MISMOS triangulos y la MISMA lista; se va y
 *        se vuelve sin salir y sin perder el lugar; y las flechas del teclado siguen moviendo
 *        CUADROS y no imagenes.
 *   A2 · una imagen sin estudio se ELIGE en la galeria, se pasa al estudio abierto, a uno
 *        guardado y se elimina; «Asignar» del visor pregunta el alcance; lo asignado SE MUEVE y
 *        no queda duplicado; y no se escribe en el estudio de otro paciente sin confirmacion.
 *   A3 · el area de cada triangulo son 32 px en los dos visores, con «Medir» prendido y apagado.
 *   control · las miniaturas, el censo del estudio, el Excel y la grilla del PDF, quietos.
 *
 * ⚠️ NO TOCA NINGUN ARCHIVO DEL MEDICO: siembra todo en la pagina (IndexedDB del perfil efimero
 * de Playwright) y las imagenes son cuadrados dibujados con canvas. Las tres fijas sin estudio
 * entran por la PUERTA REAL del pendrive (`dstDesdePendrive` + el boton del cartel de destino);
 * el cineloop sin estudio se siembra en el mismo almacen y con la misma forma que `dstABandeja`
 * escribe, porque armar uno de verdad necesitaria un DICOM multicuadro.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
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

const nav = await _pw.chromium.launch({ channel: 'chrome' });
const pg = await (await nav.newContext({ viewport: { width: 1480, height: 1000 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2600);
/* El aviso legal de arranque, cerrado antes de medir nada: es `fixed` con z-index > 400, asi que
   `_cineCapaEncima()` lo ve y el oyente de las flechas del visor le cede el paso. */
await pg.evaluate("try { if (typeof cerrarAvisoEco === 'function') cerrarAvisoEco(); } catch (e) {}");
await pg.waitForTimeout(400);

const R = {};
/* El detector de que son DOS arboles: `_igGalPosLoop` no existe en la linea base. */
R._arbol = await pg.evaluate('({ nuevo: typeof window._igGalPosLoop === "function" })');
console.log('árbol con el lote 42:', R._arbol.nuevo ? 'SÍ' : 'NO (es la línea base)');

/* ══ SIEMBRA ════════════════════════════════════════════════════════════════════════════════
   Un estudio guardado con 4 fijas y 2 cineloops, mas un SEGUNDO estudio guardado —el destino de
   «a un estudio guardado»— que es el control de «no se escribe en el estudio de otro paciente». */
R.siembra = await pg.evaluate(`(async () => {
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120;
  const g = cv.getContext('2d');
  const uno = (t, col) => { g.fillStyle = col; g.fillRect(0,0,160,120);
    g.fillStyle = '#fff'; g.font = '26px sans-serif'; g.fillText(String(t), 10, 70);
    return cv.toDataURL('image/jpeg', 0.7); };
  const uuid = 'a2b2c2d2-0000-4000-8000-000000000042';
  const uuid2 = 'a2b2c2d2-0000-4000-8000-000000000142';
  const imgs = [];
  for (let i = 0; i < 4; i++) imgs.push({ dataURL: uno('E' + (i+1), i % 2 ? '#1f4e79' : '#7a1f3d'),
                                          calidad: 'media', origen: 'estudio' });
  const inf = { id: 'L42-A-' + Date.now(), uuid: uuid, nombre: 'PRUEBA LOTE 42',
                ci: '9.999.999-9', fecha_estudio: '2026-12-10',
                fecha_guardado: '2026-12-10T10:00:00.000Z' };
  const inf2 = { id: 'L42-B-' + Date.now(), uuid: uuid2, nombre: 'OTRO PACIENTE 42',
                 ci: '1.111.111-1', fecha_estudio: '2026-12-11',
                 fecha_guardado: '2026-12-11T10:00:00.000Z' };
  await saveInformesChunked([inf, inf2]);
  await CeiboImg.agregar(uuid, imgs);
  /* dos cineloops del PRIMER estudio, con la misma forma que el almacen usa */
  const px = uno('L', '#204');
  const bin = atob(px.slice(px.indexOf(',') + 1));
  const J = new Uint8Array(bin.length);
  for (let k = 0; k < bin.length; k++) J[k] = bin.charCodeAt(k);
  for (let c = 0; c < 2; c++) {
    const NC = 3, total = J.length * NC;
    const datos = new Uint8Array(total), offs = new Int32Array(NC);
    for (let i = 0; i < NC; i++) { offs[i] = i * J.length; datos.set(J, i * J.length); }
    await CeiboCine.guardar({ id: 'cine_l42_' + c, uuid: uuid, nombre: 'loop' + c + '.dcm',
      cuadros: NC, tipo: 'loop', ms: 40, cols: 160, filas: 120, regiones: [], poster: px,
      datos: datos, offs: offs, bytes: total, ts: new Date().toISOString() });
  }
  /* el formulario abierto con las 4 fijas, que es la BIBLIOTECA del estudio */
  try { imgSlots.length = 0; imgs.forEach(s => imgSlots.push({ dataURL: s.dataURL, calidad: 'media', origen: 'estudio' })); } catch (e) {}
  try { if (typeof imgRender === 'function') imgRender(); } catch (e) {}
  try { _imgUuidActual = uuid; } catch (e) {}
  return { uuid, uuid2, slots: imgSlots.length };
})()`);

/* ── el censo del estudio, con los DOS visores cerrados ───────────────────────────────────── */
const censo = `(() => ({
  controles: document.querySelectorAll('input[id], select[id], textarea[id]').length,
  inputs: document.querySelectorAll('input[id]').length,
  selects: document.querySelectorAll('select[id]').length,
  areas: document.querySelectorAll('textarea[id]').length,
  excel: (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1,
  globos: (typeof VINFO !== 'undefined') ? Object.keys(VINFO).length : -1,
  pdfGrid: document.querySelectorAll('#img-pdf-grid > div[data-idx]').length,
  pastillas: document.querySelectorAll('#img-grid .img-pdf-x, #img-grid [data-img-pdf]').length
}))()`;
R.censo_ini = await pg.evaluate(censo);

/* ══ A1 (C1) · CONTROL — las flechas del teclado mueven CUADROS y no imagenes ════════════════ */
R.a1_teclado = await pg.evaluate(`(async () => {
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120;
  const g = cv.getContext('2d');
  const frags = [];
  for (let i = 0; i < 3; i++) {
    g.fillStyle = ['#246', '#462', '#624'][i]; g.fillRect(0, 0, 160, 120);
    const u = cv.toDataURL('image/jpeg', 0.7);
    const bin = atob(u.slice(u.indexOf(',') + 1));
    const a = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) a[k] = bin.charCodeAt(k);
    frags.push(a);
  }
  _cineAbrir([{ nombre: 'Loop de tres cuadros', cuadros: 3,
                d: { frags: frags, cols: 160, filas: 120, msCuadro: 100,
                     fabricante: '', modelo: '', regiones: [] } }], 'bib');
  await new Promise(r => setTimeout(r, 1400));
  try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
  return { cuadro0: _cineDatos ? _cineDatos.cuadro : -1,
           capa: (typeof _cineCapaEncima === 'function') ? _cineCapaEncima() : null };
})()`);
await pg.keyboard.press('ArrowRight');
await pg.waitForTimeout(600);
R.a1_teclado.tras = await pg.evaluate(`({ cuadro: _cineDatos ? _cineDatos.cuadro : -1 })`);
await pg.evaluate(`(() => { try { cineDescartar(); } catch (e) {} })()`);
await pg.waitForTimeout(400);

/* ══ la bandeja: tres fijas por la PUERTA REAL del pendrive ══════════════════════════════════ */
await pg.evaluate(`(async () => {
  const cv = document.createElement('canvas'); cv.width = 200; cv.height = 150;
  const g = cv.getContext('2d');
  const arch = [];
  for (let i = 0; i < 5; i++) {
    g.fillStyle = ['#0b7', '#b70', '#70b', '#07b', '#b07'][i]; g.fillRect(0,0,200,150);
    g.fillStyle = '#fff'; g.font = '30px sans-serif'; g.fillText('SE' + (i+1), 20, 90);
    const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.8));
    arch.push(new File([b], 'pendrive-' + (i+1) + '.jpg', { type: 'image/jpeg' }));
  }
  dstDesdePendrive(arch);
})()`);
await pg.waitForTimeout(1000);
await pg.evaluate(`(() => { const b = document.getElementById('clnkav-b3'); if (b) b.click(); })()`);
await pg.waitForTimeout(2200);

/* y un CINELOOP en ese MISMO envio, que es el caso de la colision de `bandK` */
R.bandeja = await pg.evaluate(`(async () => {
  const l = await clnkbListar();
  if (!l.length) return { envios: 0 };
  const id = l[0].id;
  const reg = await clnkbLeer(id);
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120;
  const g = cv.getContext('2d'); g.fillStyle = '#037'; g.fillRect(0,0,160,120);
  const px = cv.toDataURL('image/jpeg', 0.7);
  const bin = atob(px.slice(px.indexOf(',') + 1));
  const J = new Uint8Array(bin.length);
  for (let k = 0; k < bin.length; k++) J[k] = bin.charCodeAt(k);
  const NC = 3, total = J.length * NC;
  const datos = new Uint8Array(total), offs = new Int32Array(NC);
  for (let i = 0; i < NC; i++) { offs[i] = i * J.length; datos.set(J, i * J.length); }
  reg.loops = [{ nombre: 'sinestudio.dcm', cuadros: NC, ms: 40, cols: 160, filas: 120,
                 poster: px, datos: datos, offs: offs, bytes: total, clnkId: '' }];
  await clnkbGuardar(reg);
  return { envios: l.length, id: id, imgs: (reg.imgs||[]).length, loops: reg.loops.length };
})()`);

/* ── la galeria, repintada y con los meses abiertos ───────────────────────────────────────── */
const pintar = `(async () => {
  try { showTab('guardados'); } catch (e) {}
  try { igVistaCambiar('img'); } catch (e) {}
  try { igImgInvalidar(); } catch (e) {}
  try { if (typeof igImgIndiceCargar === 'function') await igImgIndiceCargar(); } catch (e) {}
  try { if (typeof renderInformesGuardados === 'function') renderInformesGuardados(); } catch (e) {}
  await new Promise(r => setTimeout(r, 700));
  document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
    gp.classList.remove('cerrado');
    try { igImgMesesAbiertos.add(gp.dataset.mes); } catch (e) {}
    try { igImgLlenarMes(gp); } catch (e) {}
  });
  return true;
})()`;
await pg.evaluate(pintar);
await pg.waitForTimeout(900);

/* ══ A1 (A) · la lista de navegacion lleva los cineloops, en el orden de la galeria ══════════ */
R.a1_lista = await pg.evaluate(`(() => {
  const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
  const celdas = th.map(b => b.dataset.igBand
    ? ('B:' + (b.dataset.igBandClase === 'loop' ? 'loop' : 'img') + ':' + b.dataset.igBandK)
    : (b.dataset.igCine ? ('C:' + b.dataset.igCine) : ('I:' + b.dataset.igIdx)));
  const L = (typeof _igGalOrden !== 'undefined' && _igGalOrden) ? _igGalOrden : [];
  const lista = L.map(t => t.band
    ? ('B:' + (t.loop ? 'loop' : 'img') + ':' + t.bandK)
    : (t.loop ? ('C:' + t.cineId) : ('I:' + t.idx)));
  return { celdas: celdas.length, enCeldas: celdas.join(','),
           lista: lista.length, enLista: lista.join(','),
           mismoOrden: celdas.join(',') === lista.join(','),
           loopsEnLista: L.filter(t => t.loop).length };
})()`);

/* ══ A1 (B) · del visor de imagenes a un CINELOOP con el triangulo, y de vuelta ══════════════ */
R.a1_salto = await pg.evaluate(`(async () => {
  const L = (typeof _igGalOrden !== 'undefined' && _igGalOrden) ? _igGalOrden : [];
  /* la posicion de la PRIMERA fija de estudio que tenga un cineloop inmediatamente despues */
  let p = -1;
  for (let i = 0; i + 1 < L.length; i++) if (!L[i].loop && L[i+1].loop) { p = i; break; }
  if (p < 0) return { ok: false, motivo: 'la escena no tiene una fija seguida de un cineloop', L: L.length };
  const t = L[p];
  if (t.band) igImgVisorAbrirBandeja(t.band, t.bandK); else igImgVisorAbrir(t.uuid, t.idx, t.n, false);
  await new Promise(r => setTimeout(r, 900));
  const ov = document.getElementById('ig-imgv-ov');
  const sig = document.getElementById('ig-imgv-sig');
  const abierto = !!(ov && ov.classList.contains('open'));
  const sigVisible = !!(sig && sig.style.display !== 'none');
  if (sig) sig.click();
  await new Promise(r => setTimeout(r, 1800));
  const cov = document.getElementById('cine-ov');
  const ml = document.getElementById('cine-imgml');
  const mr = document.getElementById('cine-imgmr');
  const pdfb = document.getElementById('cine-pdfb');
  const ant = document.getElementById('cine-imgant');
  const res = {
    ok: true, p: p,
    visorImgAbierto: abierto, sigVisible: sigVisible,
    cineAbierto: !!(cov && cov.style.display !== 'none'),
    visorImgCerrado: !(ov && ov.classList.contains('open')),
    triangulosEnCine: !!(ml && ml.style.display !== 'none' && mr && mr.style.display !== 'none'),
    pdfEnCine: !!(pdfb && pdfb.style.display !== 'none'),
    navTipo: window._cineNav ? String(window._cineNav.tipo) : '',
    navPos: window._cineNav ? (window._cineNav.i | 0) : -1,
    rotuloAnt: ant ? String(ant.title || '') : '',
    listaCine: (typeof _cineNavLista === 'function') ? _cineNavLista().length : -1
  };
  /* y de vuelta, con el triangulo de ATRAS del visor de cineloop */
  if (ant) ant.click();
  await new Promise(r => setTimeout(r, 1800));
  res.vueltaVisorImg = !!(ov && ov.classList.contains('open'));
  res.vueltaCineCerrado = !!(cov && cov.style.display === 'none');
  res.vueltaMismaPos = (typeof _igVisorPos === 'function') ? _igVisorPos() : -99;
  res.vueltaEsperada = p;
  return res;
})()`);
await pg.evaluate(`(() => { try { igImgVisorCerrar(); } catch(e){} try { cineDescartar(); } catch (e) {} })()`);
await pg.waitForTimeout(400);

/* ══ A3 · el area de los triangulos, con «Medir» apagado y prendido ══════════════════════════ */
R.a3 = await pg.evaluate(`(async () => {
  const med = (e) => { if (!e) return null; const r = e.getBoundingClientRect();
                       return { w: Math.round(r.width), h: Math.round(r.height) }; };
  const L = (typeof _igGalOrden !== 'undefined' && _igGalOrden) ? _igGalOrden : [];
  let p = -1; for (let i = 0; i < L.length; i++) if (!L[i].loop) { p = i; break; }
  const t = L[p];
  if (t.band) igImgVisorAbrirBandeja(t.band, t.bandK); else igImgVisorAbrir(t.uuid, t.idx, t.n, false);
  await new Promise(r => setTimeout(r, 900));
  const gAnt = med(document.getElementById('ig-imgv-ant'));
  const gSig = med(document.getElementById('ig-imgv-sig'));
  igImgVisorCerrar();
  await new Promise(r => setTimeout(r, 300));
  /* y el visor de cineloop: se abre una imagen de la biblioteca del estudio */
  if (typeof medFijaAbrirIdx === 'function') medFijaAbrirIdx(0);
  await new Promise(r => setTimeout(r, 1800));
  const cAnt = med(document.getElementById('cine-imgant'));
  const cSig = med(document.getElementById('cine-imgsig'));
  const cPdf = med(document.getElementById('cine-pdfb'));
  /* «Medir» prendido: el boton de la barra */
  let medOn = false;
  try { const b = document.getElementById('cine-medir'); if (b) { b.click(); medOn = true; } } catch (e) {}
  await new Promise(r => setTimeout(r, 700));
  const cAntMed = med(document.getElementById('cine-imgant'));
  const visMed = (() => { const e = document.getElementById('cine-imgml');
                          return !!(e && e.style.display !== 'none'); })();
  return { galAnt: gAnt, galSig: gSig, cineAnt: cAnt, cineSig: cSig, cinePdf: cPdf,
           medPrendido: medOn, cineAntConMedir: cAntMed, visibleConMedir: visMed };
})()`);
await pg.evaluate(`(() => { try { cineDescartar(); } catch (e) {} })()`);
await pg.waitForTimeout(400);
await pg.evaluate(pintar);
await pg.waitForTimeout(900);

/* ── el censo del estudio DESPUES de A1 y A3, antes de que A2 escriba en ningun estudio ─────
   ⚠️ SE TOMA ACA Y NO AL FINAL, y es la diferencia entre un control que prueba algo y uno que
   mide el propio test: lo que A2 hace es MOVER imagenes a un estudio, asi que despues de A2 el
   formulario tiene mas slots y el censo crece por eso. Al final se toma igual, con el conteo de
   slots al lado para que la diferencia quede explicada y no parezca de este lote. */
R.censo_med = await pg.evaluate(censo);

/* ══ A2 (A) · una celda sin estudio SE ELIGE ════════════════════════════════════════════════ */
R.a2_elegir = await pg.evaluate(`(async () => {
  try { igElegirModo(true); } catch (e) {}
  await new Promise(r => setTimeout(r, 400));
  document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
    gp.classList.remove('cerrado');
    try { igImgMesesAbiertos.add(gp.dataset.mes); } catch (e) {}
    try { igImgLlenarMes(gp); } catch (e) {}
  });
  await new Promise(r => setTimeout(r, 300));
  const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
  const band = th.filter(b => b.dataset.igBand && b.dataset.igBandClase !== 'loop');
  if (!band.length) return { ok: false, motivo: 'no hay celdas sin estudio', celdas: th.length };
  const antes = (typeof window._igSelLista === 'function') ? window._igSelLista().length : -1;
  igImgThClic(band[0]);
  await new Promise(r => setTimeout(r, 600));
  const sel = (typeof window._igSelLista === 'function') ? window._igSelLista() : [];
  /* la tilde en la celda, despues del repintado */
  document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
    gp.classList.remove('cerrado');
    try { igImgLlenarMes(gp); } catch (e) {}
  });
  const th2 = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
  const b2 = th2.filter(b => b.dataset.igBand && b.dataset.igBandClase !== 'loop')[0];
  const cuenta = (typeof igSelCuenta === 'function') ? igSelCuenta() : null;
  return { ok: true, celdasSinEstudio: band.length, antes: antes, elegidas: sel.length,
           tieneBand: !!(sel[0] && sel[0].band), bandClase: sel[0] ? String(sel[0].bandClase||'') : '',
           conTilde: !!(b2 && b2.classList.contains('sel')),
           cuentaTxt: cuenta ? cuenta.txt : '', cuentaSinEst: cuenta ? (cuenta.sinEst|0) : -1,
           res: (document.getElementById('ig-sel-res') || {}).textContent || '' };
})()`);

/* ══ A2 (B) · pasarla al ESTUDIO ABIERTO: se MUEVE y no queda duplicada ══════════════════════ */
R.a2_alAbierto = await pg.evaluate(`(async () => {
  const sel = (typeof window._igSelLista === 'function') ? window._igSelLista() : [];
  if (!sel.length || !sel[0].band) return { ok: false, motivo: 'no hay nada sin estudio elegido' };
  const l0 = await clnkbListar();
  const n0 = l0.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  const slots0 = imgSlots.filter(s => s && s.dataURL).length;
  await igSelAlAbierto();
  await new Promise(r => setTimeout(r, 2600));
  const l1 = await clnkbListar();
  const n1 = l1.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  return { ok: true, bandejaAntes: n0, bandejaDespues: n1,
           slotsAntes: slots0, slotsDespues: imgSlots.filter(s => s && s.dataURL).length,
           elegidasDespues: (typeof window._igSelLista === 'function') ? window._igSelLista().length : -1,
           res: (document.getElementById('ig-sel-res') || {}).textContent || '' };
})()`);
await pg.evaluate(pintar);
await pg.waitForTimeout(900);

/* ══ A2 (C) · pasarla a un ESTUDIO GUARDADO, con su confirmacion que lo nombra ═══════════════ */
R.a2_aGuardado = await pg.evaluate(`(async () => {
  try { igElegirModo(true); } catch (e) {}
  await new Promise(r => setTimeout(r, 300));
  document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
    gp.classList.remove('cerrado'); try { igImgLlenarMes(gp); } catch (e) {} });
  await new Promise(r => setTimeout(r, 300));
  const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
  const band = th.filter(b => b.dataset.igBand && b.dataset.igBandClase !== 'loop');
  if (!band.length) return { ok: false, motivo: 'no quedan fijas sin estudio' };
  igImgThClic(band[0]);
  await new Promise(r => setTimeout(r, 500));
  /* se pisan los dos carteles para LEER lo que dicen y contestar que SI */
  window.__l42textos = [];
  const _pp = window.preguntaProp;
  window.preguntaProp = function (t, cuerpo, ok, cls) {
    window.__l42textos.push({ titulo: String(t), cuerpo: (cuerpo||[]).map(String) });
    return Promise.resolve(true);
  };
  const _de = window.dstElegirEstudio;
  window.dstElegirEstudio = function (cb) {
    const todos = getInformes();
    const otro = todos.filter(i => i && i.uuid === '${R.siembra.uuid2}')[0];
    window.__l42destino = otro ? String(otro.nombre) : '';
    return cb(otro);
  };
  const antes2 = (await CeiboImg.leer ? null : null);
  const l0 = await clnkbListar();
  const n0 = l0.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  await igSelAGuardado();
  await new Promise(r => setTimeout(r, 2600));
  window.preguntaProp = _pp; window.dstElegirEstudio = _de;
  const l1 = await clnkbListar();
  const n1 = l1.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  /* cuantas imagenes tiene cada estudio DESPUES */
  const ix = await CeiboImg.indice();
  const cuantas = (u) => { const r = (ix||[]).filter(x => x && x.uuid === u)[0];
                           return r ? (r.slots||[]).length : -1; };
  return { ok: true, bandejaAntes: n0, bandejaDespues: n1,
           destino: window.__l42destino || '',
           textos: window.__l42textos,
           imgsDestino: cuantas('${R.siembra.uuid2}'),
           imgsOrigen: cuantas('${R.siembra.uuid}'),
           res: (document.getElementById('ig-sel-res') || {}).textContent || '' };
})()`);
await pg.evaluate(pintar);
await pg.waitForTimeout(900);

/* ══ A2 (D) · ELIMINAR una sin estudio elegida ═══════════════════════════════════════════════ */
R.a2_eliminar = await pg.evaluate(`(async () => {
  try { igElegirModo(true); } catch (e) {}
  await new Promise(r => setTimeout(r, 300));
  document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
    gp.classList.remove('cerrado'); try { igImgLlenarMes(gp); } catch (e) {} });
  await new Promise(r => setTimeout(r, 300));
  const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
  const band = th.filter(b => b.dataset.igBand);
  if (!band.length) return { ok: false, motivo: 'no quedan celdas sin estudio' };
  igImgThClic(band[0]);
  await new Promise(r => setTimeout(r, 500));
  window.__l42borr = null;
  const _bc = window.borrConfirmar;
  window.borrConfirmar = function (t, cuerpo) {
    window.__l42borr = { titulo: String(t), cuerpo: (cuerpo||[]).map(String) };
    return Promise.resolve(true);
  };
  const l0 = await clnkbListar();
  const n0 = l0.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  const r = await igSelEliminar();
  await new Promise(r2 => setTimeout(r2, 2000));
  window.borrConfirmar = _bc;
  const l1 = await clnkbListar();
  const n1 = l1.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  return { ok: true, cartel: window.__l42borr, borradas: r,
           bandejaAntes: n0, bandejaDespues: n1 };
})()`);

/* ══ A2 (E) · «Asignar a un estudio» del VISOR pregunta el alcance ═══════════════════════════ */
R.a2_alcance = await pg.evaluate(`(async () => {
  const l = await clnkbListar();
  if (!l.length) return { ok: false, motivo: 'ya no queda ningún envío', envios: 0 };
  const id = l[0].id;
  const reg = await clnkbLeer(id);
  const tot = (reg.imgs||[]).length + (reg.loops||[]).length;
  if (!(reg.imgs||[]).length) return { ok: false, motivo: 'el envío no tiene fijas', tot: tot };
  igImgVisorAbrirBandeja(id, 0);
  await new Promise(r => setTimeout(r, 900));
  const asig = document.getElementById('ig-imgv-asig');
  const visible = !!(asig && asig.style.display !== 'none');
  if (asig) asig.click();
  await new Promise(r => setTimeout(r, 1200));
  const ov = document.getElementById('clnkav-ov');
  const bs = [1,2,3,4,5].map(k => { const b = document.getElementById('clnkav-b' + k);
    return (b && b.style.display !== 'none') ? b.textContent.trim() : ''; }).filter(Boolean);
  const txt = (document.getElementById('clnkav-txt') || {}).textContent || '';
  const tit = (document.getElementById('clnkav-title') || {}).textContent || '';
  const res = { ok: true, totalEnvio: tot, asigVisible: visible,
                cartelAbierto: !!(ov && ov.style.display !== 'none'),
                titulo: String(tit), texto: String(txt), botones: bs };
  /* «Sólo esta imagen» → el cartel de destino, con la cuenta de UNA */
  const b1 = document.getElementById('clnkav-b1');
  if (b1) b1.click();
  await new Promise(r => setTimeout(r, 1000));
  res.destinoTitulo = (document.getElementById('clnkav-title') || {}).textContent || '';
  res.destinoTexto = (document.getElementById('clnkav-txt') || {}).textContent || '';
  res.destinoBotones = [1,2,3,4,5].map(k => { const b = document.getElementById('clnkav-b' + k);
    return (b && b.style.display !== 'none') ? b.textContent.trim() : ''; }).filter(Boolean);
  /* y «Al estudio actual»: mueve SOLO esa */
  const l0 = await clnkbListar();
  const n0 = l0.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  const sl0 = imgSlots.filter(s => s && s.dataURL).length;
  const d1 = document.getElementById('clnkav-b1');
  if (d1) d1.click();
  await new Promise(r => setTimeout(r, 2600));
  const l1 = await clnkbListar();
  const n1 = l1.reduce((a, x) => a + (x.n | 0) + (x.nLoops | 0), 0);
  res.bandejaAntes = n0; res.bandejaDespues = n1;
  res.slotsAntes = sl0; res.slotsDespues = imgSlots.filter(s => s && s.dataURL).length;
  return res;
})()`);
await pg.evaluate(`(() => { try { igImgVisorCerrar(); } catch(e){} try { clnkAvisoCerrar(); } catch(e){} })()`);
await pg.waitForTimeout(500);

/* ── el censo del estudio, al final, con los dos visores cerrados ─────────────────────────── */
R.censo_fin = await pg.evaluate(censo);
R.censo_fin.slotsConDato = await pg.evaluate("imgSlots.filter(s => s && s.dataURL).length");

console.log(JSON.stringify(R, null, 1));
await nav.close();
srv.close();
process.exit(0);
