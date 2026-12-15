#!/usr/bin/env node
/**
 * _probe_l41.mjs — Lote 41: los dos visores de imágenes, medido en Chrome real.
 *
 *   node scripts/_probe_l41.mjs [ruta/index.html]
 *
 * QUÉ MIDE, punto por punto del pedido:
 *   1 · una imagen importada del pendrive con destino «Imágenes guardadas» aparece DENTRO de la
 *       galería, con su marca «sin estudio», y se abre en el MISMO visor, con la franja gris y
 *       con «Asignar a un estudio» en lugar de «Ir al estudio».
 *   2 · «Medir» abre el visor de medición EN EL MISMO LUGAR —sin saltar al estudio— para una
 *       imagen sin estudio y para una de un estudio guardado; «Capturar» deja la captura en
 *       «Imágenes guardadas» sin estudio y NO toca el estudio abierto; los círculos que escriben
 *       al informe quedan apagados.
 *   3 · Agrandar → Medir vuelve al tamaño normal.
 *   4 · Importar y Exportar visibles sin «Elegir imágenes».
 *   5 · los triángulos en los DOS visores, con sus extremos apagados, y las flechas del teclado
 *       moviendo CUADROS y no imágenes.
 *   6 · el botón PDF del visor de la biblioteca, con la miniatura acompañando.
 *   7 · las miniaturas de la biblioteca, sin cambios.
 *   9 · una imagen sin estudio no entra al censo del estudio, ni al Excel, ni al PDF.
 *
 * ⚠️ NO TOCA NINGUN ARCHIVO DEL MEDICO: siembra todo en la página (IndexedDB del perfil
 * efímero de Playwright) y las imágenes son cuadrados dibujados con canvas.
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

/* ⚠️ EL AVISO LEGAL DE ARRANQUE SE CIERRA ANTES DE MEDIR NADA. `#modalAvisoEco` es `fixed` con
   z-index por encima de 400, asi que `_cineCapaEncima()` lo ve y el oyente de las flechas del
   visor le cede el paso — o sea que con el abierto las flechas del teclado NO mueven cuadros, en
   los dos arboles. Sin cerrarlo, el caso del teclado mediria ese aviso y no la navegacion. */
await pg.evaluate("try { if (typeof cerrarAvisoEco === 'function') cerrarAvisoEco(); } catch (e) {}");
await pg.waitForTimeout(400);

const R = {};
const arbol = await pg.evaluate('({ nuevo: typeof window.igImgVisorAbrirBandeja === "function" })');
console.log('árbol con el lote 41:', arbol.nuevo ? 'SÍ' : 'NO (es la línea base)');

/* ── siembra: un estudio guardado con 42 imágenes, y el formulario con esas mismas 42 ──────── */
R.siembra = await pg.evaluate(`(async () => {
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120;
  const g = cv.getContext('2d');
  const uno = (n, col) => { g.fillStyle = col; g.fillRect(0,0,160,120);
    g.fillStyle = '#fff'; g.font = '28px sans-serif'; g.fillText(String(n), 12, 70);
    return cv.toDataURL('image/jpeg', 0.7); };
  const uuid = 'f1e2d3c4-0000-4000-8000-000000000041';
  const imgs = [];
  for (let i = 0; i < 42; i++) imgs.push({ dataURL: uno(i + 1, i % 2 ? '#1f4e79' : '#7a1f3d'),
                                           calidad: 'media', origen: 'estudio' });
  /* el estudio guardado */
  const inf = { id: 'L41-' + Date.now(), uuid: uuid, nombre: 'PRUEBA LOTE 41',
                ci: '9.999.999-9', fecha_estudio: '2026-12-10', fecha_guardado: '2026-12-10T10:00:00.000Z' };
  await saveInformesChunked([inf]);
  if (typeof CeiboImg !== 'undefined' && CeiboImg.agregar) await CeiboImg.agregar(uuid, imgs);
  /* y el formulario abierto con las mismas 42, que es la BIBLIOTECA del estudio */
  try { imgSlots.length = 0; imgs.forEach(s => imgSlots.push({ dataURL: s.dataURL, calidad: 'media', origen: 'estudio' })); } catch (e) {}
  try { if (typeof imgRender === 'function') imgRender(); } catch (e) {}
  return { uuid: uuid, id: inf.id, slots: imgSlots.length };
})()`);

/* ── PUNTO 9 · el censo del estudio ANTES de abrir nada ────────────────────────────────────
   ⚠️ SE MIDE CON LOS DOS VISORES CERRADOS, y de eso depende que la cifra signifique algo: el
   visor de cineloop CREA dos controles con id al abrirse —cine-cap-etiq y cine-slider— y ese +2
   es preexistente y esta declarado en CLAUDE.md. Comparar un arbol con el visor abierto contra
   otro con el visor cerrado da una diferencia que no es de este lote. */
R.p9_ini = await pg.evaluate(`(() => ({
  controles: document.querySelectorAll('input[id], select[id], textarea[id]').length,
  inputs: document.querySelectorAll('input[id]').length,
  selects: document.querySelectorAll('select[id]').length,
  areas: document.querySelectorAll('textarea[id]').length,
  excel: (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1,
  globos: (typeof VINFO !== 'undefined') ? Object.keys(VINFO).length : -1,
  pdfGrid: document.querySelectorAll('#img-pdf-grid > div[data-idx]').length
}))()`);

/* ── PUNTO 5 · las FLECHAS DEL TECLADO siguen moviendo CUADROS y no imagenes ───────────────
   Se arma un loop SINTETICO de tres cuadros —tres JPEG dibujados con canvas— y se abre por la
   misma puerta de siempre. La condicion es doble: la flecha mueve el cuadro Y no mueve la imagen. */
R.p5_teclado = await pg.evaluate(`(async () => {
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
  _cineAbrir([{ nombre: 'Loop sintetico de tres cuadros', cuadros: 3,
                d: { frags: frags, cols: 160, filas: 120, msCuadro: 100,
                     fabricante: '', modelo: '', regiones: [] } }], 'bib');
  await new Promise(r => setTimeout(r, 1500));
  const antes = { cuadro: _cineDatos ? _cineDatos.cuadro : -1,
                  i: _cineDatos ? _cineDatos.i : -1,
                  nav: window._cineNav ? window._cineNav.i : null,
                  ml: (() => { const e = document.getElementById('cine-imgml');
                               return !!(e && e.style.display !== 'none'); })() };
  /* el foco se suelta: el oyente de las flechas respeta un INPUT enfocado —el deslizador es un
     input[type=range]— y eso NO es de este lote, pero sin soltarlo el caso mediria esa guarda
     en vez de la navegacion por cuadros. */
  const foco = document.activeElement ? (document.activeElement.tagName || '') : '';
  try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
  return { antes: antes, foco: foco, cuadros: _cineDatos ? _cineDatos.loops[0].cuadros : -1,
           capa: (typeof _cineCapaEncima === 'function') ? _cineCapaEncima() : null,
           encima: Array.prototype.slice.call(document.body.children)
             .filter(n => { if (!n || n.id === 'cine-ov' || n.nodeType !== 1) return false;
               const c = getComputedStyle(n);
               return c.position === 'fixed' && c.display !== 'none' &&
                      parseInt(c.zIndex, 10) > 400 && c.pointerEvents !== 'none'; })
             .map(n => n.id || n.className || n.tagName) };
})()`);
await pg.keyboard.press('ArrowRight');
await pg.waitForTimeout(700);
R.p5_teclado.trasDerecha = await pg.evaluate(`({ cuadro: _cineDatos ? _cineDatos.cuadro : -1,
   i: _cineDatos ? _cineDatos.i : -1, nombre: (_cineDatos && _cineDatos.loops[_cineDatos.i]) ? _cineDatos.loops[_cineDatos.i].nombre : '' })`);
await pg.keyboard.press('ArrowLeft');
await pg.waitForTimeout(700);
R.p5_teclado.trasIzquierda = await pg.evaluate(`({ cuadro: _cineDatos ? _cineDatos.cuadro : -1 })`);
await pg.evaluate(`(() => { try { cineDescartar(); } catch (e) {} })()`);
await pg.waitForTimeout(400);

/* ── PUNTO 1 · el pendrive y el destino «Imágenes guardadas» ───────────────────────────────── */
await pg.evaluate(`(async () => {
  const cv = document.createElement('canvas'); cv.width = 200; cv.height = 150;
  const g = cv.getContext('2d');
  const arch = [];
  for (let i = 0; i < 3; i++) {
    g.fillStyle = ['#0b7', '#b70', '#70b'][i]; g.fillRect(0,0,200,150);
    g.fillStyle = '#fff'; g.font = '30px sans-serif'; g.fillText('SE' + (i+1), 20, 90);
    const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.8));
    arch.push(new File([b], 'pendrive-' + (i+1) + '.jpg', { type: 'image/jpeg' }));
  }
  window.__l41arch = arch;
  dstDesdePendrive(arch);
})()`);
await pg.waitForTimeout(900);
R.p1_cartel = await pg.evaluate(`(() => {
  const ov = document.getElementById('clnkav-ov');
  const bs = [1,2,3,4,5].map(k => { const b = document.getElementById('clnkav-b' + k);
    return (b && b.style.display !== 'none') ? b.textContent.trim() : ''; }).filter(Boolean);
  return { abierto: !!(ov && ov.style.display !== 'none'), botones: bs };
})()`);
await pg.evaluate(`(() => { const b = document.getElementById('clnkav-b3'); if (b) b.click(); })()`);
await pg.waitForTimeout(2200);

/* la galería, repintada */
await pg.evaluate(`(async () => {
  try { showTab('guardados'); } catch (e) {}
  try { if (typeof renderInformesGuardados === 'function') renderInformesGuardados(); } catch (e) {}
  try { igVistaCambiar('img'); } catch (e) {}
  try { igImgInvalidar(); } catch (e) {}
  try { if (typeof igImgIndiceCargar === 'function') await igImgIndiceCargar(); } catch (e) {}
  try { if (typeof renderInformesGuardados === 'function') renderInformesGuardados(); } catch (e) {}
})()`);
await pg.waitForTimeout(1200);
/* se abren todos los meses */
await pg.evaluate(`(() => {
  document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
    gp.classList.remove('cerrado');
    try { igImgMesesAbiertos.add(gp.dataset.mes); } catch (e) {}
    try { igImgLlenarMes(gp); } catch (e) {}
  });
})()`);
await pg.waitForTimeout(500);

R.p1_galeria = await pg.evaluate(`(() => {
  const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
  const band = th.filter(b => b.dataset.igBand);
  const marcas = band.map(b => { const e = b.querySelector('.ig-img-eq'); return e ? e.textContent : ''; });
  const pie = document.getElementById('ig-img-contador');
  return { celdas: th.length, sinEstudio: band.length,
           marca: Array.from(new Set(marcas)).join('|'),
           pie: pie ? pie.textContent : '',
           bandeja: !!(document.getElementById('ig-bandeja') &&
                       document.getElementById('ig-bandeja').style.display !== 'none') };
})()`);

/* se abre la primera sin estudio */
R.p1_visor = await pg.evaluate(`(async () => {
  const b = document.querySelector('#ig-img-lista .ig-img-th[data-ig-band]');
  if (!b) return { abierto: false };
  igImgThClic(b);
  await new Promise(r => setTimeout(r, 900));
  const v = id => { const e = document.getElementById(id); return !!(e && e.style.display !== 'none'); };
  const ov = document.getElementById('ig-imgv-ov');
  const im = document.getElementById('ig-imgv-img');
  return { abierto: !!(ov && ov.classList.contains('open')),
           titulo: (document.getElementById('ig-imgv-tit') || {}).textContent || '',
           franja: (document.getElementById('ig-imgv-info') || {}).textContent || '',
           conImagen: !!(im && (im.getAttribute('src') || '').slice(0, 11) === 'data:image/'),
           ir: v('ig-imgv-ir'), asignar: v('ig-imgv-asig'), adjuntar: v('ig-imgv-adj'),
           estrella: v('ig-imgv-star'), medir: v('ig-imgv-medir'), agrandar: v('ig-imgv-grande'),
           ant: v('ig-imgv-ant'), sig: v('ig-imgv-sig') };
})()`);

/* el cartel azul del respaldo de «Ir al estudio» */
R.p1_azul = await pg.evaluate(`(() => {
  const ir = document.getElementById('ig-imgv-ir');
  if (ir) ir.click();
  const az = document.getElementById('ig-imgv-az');
  return { visible: !!(az && az.style.display !== 'none'), txt: az ? az.textContent.slice(0, 60) : '' };
})()`);

/* ── PUNTO 5 · los triángulos en Guardados ─────────────────────────────────────────────────── */
R.p5_guardados = await pg.evaluate(`(async () => {
  const a = document.getElementById('ig-imgv-ant'), b = document.getElementById('ig-imgv-sig');
  const F = () => ({ pos: (typeof _igVisorPos === 'function') ? _igVisorPos() : -1,
                     n: (typeof _igGalOrden !== 'undefined' ? _igGalOrden.length : -1),
                     antOff: a ? a.getAttribute('aria-disabled') : '?',
                     sigOff: b ? b.getAttribute('aria-disabled') : '?',
                     tit: (document.getElementById('ig-imgv-tit') || {}).textContent || '' });
  const ini = F();
  if (b) b.click(); await new Promise(r => setTimeout(r, 700));
  const tras1 = F();
  if (a) a.click(); await new Promise(r => setTimeout(r, 700));
  const vuelta = F();
  /* al principio de la lista */
  let guardia = 0;
  while (guardia++ < 80 && a && a.getAttribute('aria-disabled') !== 'true') {
    a.click(); await new Promise(r => setTimeout(r, 160));
  }
  const tope = F();
  return { ini, tras1, vuelta, tope };
})()`);

/* ── PUNTO 3 + 2 · Agrandar → Medir, sobre la imagen SIN ESTUDIO ───────────────────────────── */
R.p3 = await pg.evaluate(`(async () => {
  /* se vuelve a abrir una sin estudio */
  const bth = document.querySelector('#ig-img-lista .ig-img-th[data-ig-band]');
  if (bth) igImgThClic(bth);
  await new Promise(r => setTimeout(r, 800));
  const md = () => document.querySelector('#ig-imgv-ov .ig-img-md');
  const g = document.getElementById('ig-imgv-grande');
  if (g) g.click();
  const grandeAntes = !!(md() && md().classList.contains('grande'));
  const bm = document.getElementById('ig-imgv-medir');
  if (bm) bm.click();
  await new Promise(r => setTimeout(r, 1500));
  const ov = document.getElementById('ig-imgv-ov');
  const cine = document.getElementById('cine-ov');
  return { grandeAntes: grandeAntes,
           grandeDespues: !!(md() && md().classList.contains('grande')),
           visorGuardadosAbierto: !!(ov && ov.classList.contains('open')),
           visorMedicion: !!(cine && cine.style.display !== 'none'),
           enDetalleDelEstudio: !!(document.getElementById('ig-detalle-view') &&
                                   document.getElementById('ig-detalle-view').style.display !== 'none'),
           sinEstudio: (typeof _medAjeno === 'function') ? _medAjeno() : null };
})()`);

/* los círculos, apagados */
R.p2_circulos = await pg.evaluate(`(() => {
  /* se elige un campo que _medAppCampo SI reconoce, que es la condicion para que haya
     circulo: sin eso la funcion devuelve vacio y el caso pasaria sobre la nada. */
  const cand = [];
  try { for (const k in _DOP_BANDA_DE) { cand.push(k); if (cand.length > 3) break; } } catch (e) {}
  try { if (!cand.length) for (const k in _D2_BANDA_DE) { cand.push(k); if (cand.length > 3) break; } } catch (e) {}
  const campo = cand[0] || 'ddvi';
  const h = (typeof _medCircHTML === 'function') ? _medCircHTML(campo, 48) : '';
  /* y el gris: es lo que distingue el apagado del circulo rojo o verde de siempre */
  return { campo: campo, par: (typeof _medAppCampo === 'function') ? _medAppCampo(campo) : null,
           hay: !!h, apagado: h.indexOf('aria-disabled="true"') > -1,
           motivo: h.indexOf('no se carga en ning') > -1,
           gris: h.indexOf('var(--text2)') > -1 };
})()`);

/* ── PUNTO 2 · capturar desde el visor de medición de una imagen SIN ESTUDIO ───────────────── */
R.p2_captura = await pg.evaluate(`(async () => {
  const antesB = (await clnkbListar()).reduce((a, x) => a + (x.n || 0), 0);
  const antesSlots = imgSlots.length;
  let bibAntes = 0;
  try { bibAntes = (await CeiboCine.listar(_imgUuidActual || '')).length; } catch (e) { bibAntes = -1; }
  if (typeof medCapturar === 'function') medCapturar();
  await new Promise(r => setTimeout(r, 2200));
  const despB = (await clnkbListar()).reduce((a, x) => a + (x.n || 0), 0);
  return { bandejaAntes: antesB, bandejaDespues: despB,
           slotsAntes: antesSlots, slotsDespues: imgSlots.length };
})()`);

/* ── PUNTO 5 y 6 · el visor de la BIBLIOTECA del estudio ───────────────────────────────────── */
R.p56 = await pg.evaluate(`(async () => {
  try { if (typeof cineDescartar === 'function') cineDescartar(); } catch (e) {}
  try { showTab('imagenes'); } catch (e) {}
  await new Promise(r => setTimeout(r, 400));
  if (typeof medFijaAbrirIdx !== 'function') return { sinFuncion: true };
  medFijaAbrirIdx(10);
  await new Promise(r => setTimeout(r, 1800));
  const q = id => document.getElementById(id);
  const vis = e => !!(e && e.style.display !== 'none');
  const F = () => ({ nav: window._cineNav ? window._cineNav.i : null,
                     ml: vis(q('cine-imgml')), mr: vis(q('cine-imgmr')),
                     antOff: q('cine-imgant') ? q('cine-imgant').getAttribute('aria-disabled') : '?',
                     sigOff: q('cine-imgsig') ? q('cine-imgsig').getAttribute('aria-disabled') : '?',
                     pdfVis: vis(q('cine-pdfb')),
                     pdfOn: q('cine-pdfb') ? q('cine-pdfb').getAttribute('aria-pressed') : '?',
                     lista: (typeof _cineNavLista === 'function') ? _cineNavLista().length : -1 });
  const ini = F();
  q('cine-imgsig').click(); await new Promise(r => setTimeout(r, 1200));
  const sig = F();
  q('cine-imgant').click(); await new Promise(r => setTimeout(r, 1200));
  const volvio = F();
  /* el botón PDF: sacar y reponer, mirando la miniatura */
  const mini = () => { const b = document.querySelector('#img-grid [data-img-pdf="' + (window._cineNav||{}).i + '"]');
                       return b ? b.getAttribute('aria-pressed') : '?'; };
  const pdf0 = { btn: F().pdfOn, mini: mini() };
  q('cine-pdfb').click(); await new Promise(r => setTimeout(r, 500));
  const pdf1 = { btn: F().pdfOn, mini: mini() };
  q('cine-pdfb').click(); await new Promise(r => setTimeout(r, 500));
  const pdf2 = { btn: F().pdfOn, mini: mini() };
  /* el modo MEDIR prendido: los triángulos siguen */
  try { if (typeof _vModoToggle === 'function') _vModoToggle(); } catch (e) {}
  await new Promise(r => setTimeout(r, 600));
  const conMedir = F();
  const medOn = (typeof _medOn !== 'undefined') ? !!_medOn : null;
  return { ini, sig, volvio, pdf0, pdf1, pdf2, conMedir, medOn };
})()`);

/* ── PUNTO 7 · las miniaturas de la biblioteca, sin cambios ────────────────────────────────── */
R.p7 = await pg.evaluate(`(() => {
  const celdas = Array.from(document.querySelectorAll('#img-grid > div[data-idx]'));
  const c0 = celdas[0];
  return { celdas: celdas.length,
           pdf: document.querySelectorAll('#img-grid .img-bib-pdf').length,
           tacho: document.querySelectorAll('#img-grid .img-bib-del').length,
           calidad: document.querySelectorAll('#img-grid input[type=radio]').length,
           rot0: c0 ? (c0.querySelector('.img-bib-pdf') || {}).textContent : '' };
})()`);

/* ── PUNTO 4 · Importar y Exportar sin «Elegir imágenes» ───────────────────────────────────── */
R.p4 = await pg.evaluate(`(async () => {
  try { showTab('guardados'); } catch (e) {}
  try { igElegirModo(false); } catch (e) {}
  try { igVistaCambiar('img'); } catch (e) {}
  await new Promise(r => setTimeout(r, 700));
  const bs = Array.from(document.querySelectorAll('#ig-img-side-ppt button'))
    .filter(b => b.offsetParent !== null).map(b => b.textContent.trim());
  const imp = bs.filter(t => t.indexOf('Importar') > -1);
  const exp = Array.from(document.querySelectorAll('#ig-img-side-ppt button'))
    .filter(b => b.textContent.indexOf('Exportar') > -1);
  const chk = document.getElementById('ig-elegir-on');
  return { elegirPrendido: !!(chk && chk.checked),
           importar: imp.length, importarActivo: imp.length ? true : false,
           exportar: exp.length,
           exportarApagado: exp.length ? exp[0].getAttribute('aria-disabled') : '?',
           rotulos: bs };
})()`);

/* ── PUNTO 9 · el censo del estudio, el Excel y el PDF ─────────────────────────────────────── */
R.p9 = await pg.evaluate(`(() => ({
  controles: document.querySelectorAll('input[id], select[id], textarea[id]').length,
  inputs: document.querySelectorAll('input[id]').length,
  selects: document.querySelectorAll('select[id]').length,
  areas: document.querySelectorAll('textarea[id]').length,
  excel: (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1,
  globos: (typeof VINFO !== 'undefined') ? Object.keys(VINFO).length : -1
}))()`);

console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close();
