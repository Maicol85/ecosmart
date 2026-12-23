/* ══════════════════════════════════════════════════════════════════════════════════════════════
   LOTE 49 · PARTE B — LA VERIFICACION QUE LA ORDEN PIDE Y QUE NO ENTRA EN LOS CASOS
   ══════════════════════════════════════════════════════════════════════════════════════════════
   Cuatro cosas, con imagenes FICTICIAS -un PNG de 2x2 generado aca- y nunca con imagenes reales:
     (1) «Desde imagenes guardadas» sigue trayendo una suelta a un estudio.
     (2) El panel lateral: elegir, eliminar -con su pregunta- y asignar.
     (3) El flujo del ecografo simulado: las dos salidas hacen lo que dicen y nada mas.
     (4) Las imagenes de un estudio guardado: identicas -cantidad, orden y lo medido-.
   Corre contra el arbol vivo y contra uno base, para poder comparar.
   ⚠️ NO TOCA EL CONECTOR: la llegada se simula escribiendo en la bandeja con `clnkbGuardar`,
   que es el mismo dueño al que el conector le escribe.
   ══════════════════════════════════════════════════════════════════════════════════════════════ */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';

const ROOT = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (e, d) => {
    if (e) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
    s.end(d);
  });
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;
const b = await chromium.launch({ channel: 'chrome' });
const pg = await b.newPage();
await pg.goto(`http://127.0.0.1:${port}/index.html`);
await pg.evaluate(() => { try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {} });
await pg.reload();
await pg.waitForFunction(() => typeof window.generarInforme === 'function', null, { timeout: 60000 });

const R = await pg.evaluate(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  /* ⚠️ `imgSlots` NO es una propiedad de window -- es de nivel de script-: con `window.imgSlots`
     la cuenta da CERO siempre y «no entro al estudio» se ve igual que «entro». */
  const _slots = () => { try { return imgSlots.filter(x => x && x.dataURL).length; } catch (e) { return -1; } };
  const PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJOAv7FW7gkAAAAAElFTkSuQmCC';
  /* ⚠️ EL DETECTOR NO PUEDE SER `IG_GRUPO_SINPAC`: es un const de nivel de script y NO una
     propiedad de window -- la trampa que este repositorio ya tiene escrita-. Se mira la fuente. */
  const o = { arbol: String(window.igImgVisorExtender || '').indexOf('ig-imgv-del') >= 0 ? 'VIVO' : 'BASE' };
  const A = 'clnkb_PC_A', B = 'clnkb_PC_B';
  const sembrar = async () => {
    await clnkbGuardar({ id: A, origen: 'pendrive', equipo: 'Del pendrive',
      recibida: '2026-12-01T10:00:00.000Z', ts: '2026-12-01T10:00:00.000Z',
      imgs: [{ dataURL: PX, thumb: PX, clnkId: '' }, { dataURL: PX, thumb: PX, clnkId: '' },
             { dataURL: PX, thumb: PX, clnkId: '' }], loops: [] });
    await clnkbGuardar({ id: B, origen: 'ecografo', equipo: 'Equipo de prueba',
      recibida: '2026-11-20T09:00:00.000Z', ts: '2026-11-20T09:00:00.000Z',
      imgs: [{ dataURL: PX, thumb: PX, clnkId: '' }, { dataURL: PX, thumb: PX, clnkId: '' }], loops: [] });
    try { igImgInvalidar(); } catch (e) {}
  };
  const limpiar = async () => {
    try { await clnkbBorrar(A); } catch (e) {} try { await clnkbBorrar(B); } catch (e) {}
    try { igImgInvalidar(); } catch (e) {}
  };
  const entrarGuardados = async () => {
    const fb = document.getElementById('floatBtnGuardados'); if (fb) fb.click();
    try { if (typeof igImgCablear === 'function') igImgCablear(); } catch (e) {}
    try { renderInformesGuardados(); } catch (e) {}
    await esp(320);
    const bvi = document.getElementById('ig-vista-img'); if (bvi) bvi.click();
    await esp(600);
  };
  await limpiar();

  /* ══ (1) «DESDE IMAGENES GUARDADAS» ══════════════════════════════════════════════════════
     No es un dialogo: lleva a Guardados, pone la vista de imagenes, prende el modo elegir y
     deja el aviso. Se mide ESO, que es lo que el medico ve. */
  await sembrar(); await esp(250);
  o.p1 = { boton: !!document.getElementById('img-desde-guardadas'), dueno: typeof window.imgDesdeGuardadas };
  try { imgDesdeGuardadas(); } catch (e) { o.p1.err = String(e && e.message); }
  await esp(800);
  o.p1.enGuardados = !!document.querySelector('#tab-guardados.active, #guardados.active') ||
                     (getComputedStyle(document.getElementById('ig-img-lista') || document.body).display !== 'none');
  o.p1.vistaImg = (function () { const e = document.getElementById('ig-img-lista');
    return !!e && getComputedStyle(e).display !== 'none'; })();
  o.p1.modoElegir = !!(document.getElementById('ig-elegir-on') || {}).checked;
  o.p1.aviso = String((document.getElementById('ig-sel-res') || {}).textContent || '').slice(0, 90);
  o.p1.celdasSueltas = document.querySelectorAll('#ig-img-lista .ig-img-th[data-ig-band]').length;
  /* Y se trae UNA de verdad al estudio abierto, que es para lo que existe el boton. */
  const _c1 = document.querySelector('#ig-img-lista .ig-img-th[data-ig-band]');
  if (_c1) _c1.click();
  await esp(300);
  const _nAntes = ((await clnkbListar()).filter(x => String(x.id) === A)[0] || {}).n || 0;
  const _sl0 = _slots();
  try { await igSelAlAbierto(); } catch (e) { o.p1.errTraer = String(e && e.message); }
  await esp(2600);
  o.p1.traer = { enBandejaAntes: _nAntes,
                 enBandejaDespues: ((await clnkbListar()).filter(x => String(x.id) === A)[0] || {}).n || 0,
                 slotsAntes: _sl0,
                 slotsDespues: _slots() };
  try { imgSlots.length = 0; } catch (e) {}
  await limpiar(); await esp(200);

  /* ══ (2) EL PANEL LATERAL: ELEGIR, ELIMINAR Y ASIGNAR ════════════════════════════════════ */
  await sembrar(); await esp(300);
  await entrarGuardados();
  const on = document.getElementById('ig-elegir-on');
  o.p2 = { interruptor: !!on };
  if (on && !on.checked) { on.click(); await esp(400); }
  const celdas = () => [].slice.call(document.querySelectorAll('#ig-img-lista .ig-img-th[data-ig-band]'));
  o.p2.celdas = celdas().length;
  const c0 = celdas()[0] || null;
  if (c0) c0.click();
  await esp(350);
  o.p2.elegidas = (window._igSelLista ? window._igSelLista().length : -1);
  o.p2.contador = String((document.getElementById('ig-sel-cnt') || {}).textContent || '');
  const barra = document.querySelector('[data-ig-sel-barra]');
  o.p2.botones = barra ? [].slice.call(barra.querySelectorAll('button')).map(x => String(x.textContent || '').trim()) : [];
  o.p2.hayAsignar = o.p2.botones.filter(t => t.indexOf('Asignar') >= 0).length;
  /* Eliminar, con su pregunta. */
  const bEl = barra ? [].slice.call(barra.querySelectorAll('button'))
                        .filter(x => String(x.textContent || '').indexOf('Eliminar') >= 0)[0] : null;
  const antes = ((await clnkbListar()).filter(x => String(x.id) === A)[0] || {}).n || 0;
  if (bEl) bEl.click();
  let cart = null;
  for (let i = 0; i < 25 && !cart; i++) { await esp(100); cart = document.querySelector('[data-borr-conf]'); }
  o.p2.pregunta = !!cart;
  o.p2.preguntaTxt = cart ? String(cart.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120) : '-';
  if (cart) { const si = cart.querySelector('.btn-danger'); if (si) si.click(); }
  for (let i = 0; i < 25 && document.querySelector('[data-borr-conf]'); i++) await esp(100);
  await esp(600);
  const despues = ((await clnkbListar()).filter(x => String(x.id) === A)[0] || {}).n || 0;
  o.p2.antes = antes; o.p2.despues = despues;
  try { window._igSelLista && (await (async () => {})()); } catch (e) {}

  /* ══ (3) EL FLUJO DEL ECOGRAFO, SIMULADO ════════════════════════════════════════════════
     (a) «a la biblioteca»: queda en la bandeja y NO toca el estudio abierto.
     (b) «asignar a un estudio»: la imagen SALE de la bandeja y entra al estudio, y nada mas. */
  await limpiar(); try { imgSlots.length = 0; } catch (e) {} await esp(250);
  const slots0 = _slots();
  await sembrar(); await esp(500);
  o.p3 = { aLaBiblioteca: {
    slotsAntes: slots0,
    slotsDespues: _slots(),
    enBandeja: (await clnkbListar()).filter(x => String(x.id) === A || String(x.id) === B).length } };
  await entrarGuardados();
  const _on3 = document.getElementById('ig-elegir-on');
  if (_on3 && !_on3.checked) { _on3.click(); await esp(400); }
  const _c3 = document.querySelector('#ig-img-lista .ig-img-th[data-ig-band]');
  if (_c3) _c3.click();
  await esp(300);
  const nA = ((await clnkbListar()).filter(x => String(x.id) === A)[0] || {}).n || 0;
  const nB = ((await clnkbListar()).filter(x => String(x.id) === B)[0] || {}).n || 0;
  try { await igSelAlAbierto(); } catch (e) { o.p3.errAsig = String(e && e.message); }
  await esp(2600);
  o.p3.asignar = { A_antes: nA, A_despues: ((await clnkbListar()).filter(x => String(x.id) === A)[0] || {}).n || 0,
                   B_antes: nB, B_despues: ((await clnkbListar()).filter(x => String(x.id) === B)[0] || {}).n || 0,
                   slots: _slots(),
                   aviso: String((document.getElementById('ig-sel-res') || {}).textContent || '').slice(0, 90) };
  try { imgSlots.length = 0; } catch (e) {}
  await limpiar(); await esp(200);

  /* ══ (4) LAS IMAGENES DE UN ESTUDIO GUARDADO ════════════════════════════════════════════
     Se guarda un estudio FICTICIO con dos imagenes y se lista lo que la galeria publica de el:
     cuantas, en que orden y con que nota. Se compara con el otro arbol. */
  o.p4 = {};
  try {
    const _set = (id, v) => { const e = document.getElementById(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); } };
    _set('nombre', 'PRUEBA LOTE49'); _set('ci', '99999999'); _set('fecha', '2026-12-23');
    try { imgSlots.length = 0; } catch (e) {}
    imgSlots.push({ dataURL: PX, thumb: PX, nota: 'uno', calidad: 'media' });
    imgSlots.push({ dataURL: PX, thumb: PX, nota: 'dos', calidad: 'media' });
    window._ettEditandoId = null;
    const antesIds = new Set((getInformes() || []).map(i => i.estudioId));
    await new Promise(res => {
      try { guardarInforme(() => res(1)); } catch (e) { res(0); }
      const cf = document.getElementById('rev-confirm'); if (cf) cf.click();
      setTimeout(() => { try { const gd = document.querySelector('[data-guard-dup]');
        if (gd) { const b = gd.querySelector('[data-gd-nuevo]'); if (b) b.click(); } } catch (e) {} }, 60);
      setTimeout(() => res(0), 6000);
    });
    await esp(900);
    const nuevo = (getInformes() || []).filter(i => !antesIds.has(i.estudioId))[0] || null;
    o.p4.guardado = !!nuevo;
    try { igImgInvalidar(); } catch (e) {}
    await entrarGuardados();
    const uuid = nuevo ? (nuevo.uuid || '') : '';
    o.p4.uuid = uuid ? 'si' : 'no';
    for (let i = 0; i < 20 && !document.querySelectorAll('#ig-img-lista .ig-img-th').length; i++) await esp(150);
    o.p4.celdasTotales = document.querySelectorAll('#ig-img-lista .ig-img-th').length;
    const cel = [].slice.call(document.querySelectorAll('#ig-img-lista .ig-img-th'))
      .filter(c => String(c.getAttribute('data-ig-uuid') || '') !== '');
    o.p4.celdas = cel.length;
    o.p4.orden = cel.map(c => c.getAttribute('data-ig-idx')).join(',');
    o.p4.notas = cel.map(c => String(c.getAttribute('title') || '').replace(/\s+/g, ' ').trim().slice(0, 24)).join(' | ');
    o.p4.grupos = [].slice.call(document.querySelectorAll('#ig-img-lista .ig-mes'))
      .map(m => String(m.textContent || '').replace(/\s+/g, ' ').trim()).join(' || ');
    if (nuevo && typeof borrarInforme === 'function') { try { await borrarInforme(nuevo.estudioId); } catch (e) {} }
    else if (nuevo) { try { const l = (getInformes() || []).filter(i => i.estudioId !== nuevo.estudioId);
      localStorage.setItem('ett_informes', JSON.stringify(l)); } catch (e) {} }
  } catch (e) { o.p4.err = String(e && e.message); }
  try { imgSlots.length = 0; } catch (e) {}

  await limpiar();
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close();
