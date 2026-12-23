/*
 * SONDA DEL LOTE 48 — guardar sin duplicar.
 * Reproduce a), b) y c) del pedido y mide. Sirve para los DOS arboles: el base y el vivo.
 * Pacientes FICTICIOS. (Sin acentos graves en todo el archivo: el cuerpo viaja en un template.)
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
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2600);

const R = await pg.evaluate(`(async () => {
  const out = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const toasts = []; const tsO = window.toast; window.toast = m => { toasts.push(String(m)); };

  /* detector de que son dos arboles */
  out.ARBOL = { guardFichaIdx: typeof window._guardFichaIdx,
                guardAtadoIdx: typeof window._guardAtadoIdx,
                guardHayCambios: typeof window._guardHayCambios,
                dupNom:     typeof window._dupNombreNorm };

  const fijar = (id, v) => { const e = document.getElementById(id); if (e) { e.value = v; try { e.dispatchEvent(new Event('input', {bubbles:true})); } catch (x) {} } };
  const soloForm = async () => {
    window._ettEditandoId = null;
    try { limpiarCampos(true); } catch (e) {}
    await esp(260);
  };
  const limpiarBase = async () => {
    try { await CeiboStore.setLocal([]); } catch (e) {}
    await soloForm();
  };
  const nFichas = () => getInformes().length;
  const fichas  = () => getInformes().map(i => ({ id:i.id, eid:i.estudioId, uuid:i.uuid,
                                                   nom:i.nombre, ci:i.ci, f:i.fecha_estudio }));
  /* Guarda de verdad. Confirma la card de severidades si sale, y ANOTA si quedo
     algun cartel abierto esperando un clic -- eso es el defecto o la pregunta nueva. */
  const cartelesVistos = [];
  const guardar = (resp) => new Promise(resolve => {
    let listo = false;
    const fin = ok => { if (!listo) { listo = true; resolve({ ok: ok === true }); } };
    try { guardarInforme(fin); } catch (e) { resolve({ ok:false, error:String(e) }); return; }
    setTimeout(() => {
      const cf = document.getElementById('rev-confirm'); if (cf) cf.click();
      setTimeout(() => {
        /* el cartel viejo de sobreescribir */
        const so = document.getElementById('save-overwrite');
        const sn = document.getElementById('save-new');
        /* el cartel nuevo, si existe */
        const nv = document.querySelector('[data-guard-dup]');
        cartelesVistos.push(nv ? ('nuevo:' + nv.getAttribute('data-guard-dup')) : (so ? 'viejo' : 'ninguno'));
        if (nv) {
          const b = nv.querySelector(resp === 'sobre' ? '[data-gd-sobre]'
                   : resp === 'nuevo' ? '[data-gd-nuevo]' : '[data-gd-cancel]');
          if (b) b.click(); else fin(false);
        } else if (so && resp) {
          (resp === 'sobre' ? so : resp === 'nuevo' ? sn : document.getElementById('save-cancel')).click();
        }
        setTimeout(() => fin(false), 1400);
      }, 240);
    }, 240);
  });

  /* ══ (a) TRES GUARDADOS SEGUIDOS, ESTUDIO NUEVO ══════════════════════════════════ */
  await limpiarBase();
  fijar('nombre', 'Paciente Prueba Uno'); fijar('ci', '11111111'); fijar('fecha', '2026-03-10');
  window.valvSevConfirmada = false;
  const a = {};
  a.g1 = await guardar(null); a.n1 = nFichas();
  a.g2 = await guardar(null); a.n2 = nFichas();
  a.g3 = await guardar(null); a.n3 = nFichas();
  a.fichas = fichas();
  a.atado = window._ettEditandoId || null;
  a.carteles = cartelesVistos.slice(); cartelesVistos.length = 0;
  out.a = a;

  /* ══ (b) ABRIR DESDE GUARDADOS, SOBREESCRIBIR, GUARDAR DOS VECES MAS ═════════════ */
  await limpiarBase();
  fijar('nombre', 'Paciente Prueba Dos'); fijar('ci', '22222222'); fijar('fecha', '2026-04-20');
  window.valvSevConfirmada = true;
  const b = {};
  b.g0 = await guardar(null); b.n0 = nFichas();
  const laFicha = getInformes()[0];
  b.idOrig = laFicha ? laFicha.id : null; b.eidOrig = laFicha ? laFicha.estudioId : null;
  b.uuidOrig = laFicha ? laFicha.uuid : null;
  /* reabrir como lo hace el medico desde Guardados */
  try { editarInforme(b.idOrig); } catch (e) { b.errAbrir = String(e); }
  await esp(260);
  const _eok = document.getElementById('edit-ok');
  b.hayBotonAbrir = !!_eok;
  if (_eok) _eok.click();
  await esp(900);
  b.atadoTrasAbrir = window._ettEditandoId || null;
  b.g1 = await guardar('sobre'); b.n1 = nFichas();
  b.atadoTrasSobre = window._ettEditandoId || null;
  b.g2 = await guardar(null);   b.n2 = nFichas();
  b.g3 = await guardar(null);   b.n3 = nFichas();
  b.fichas = fichas();
  b.carteles = cartelesVistos.slice(); cartelesVistos.length = 0;
  out.b = b;

  /* ══ (c) GUARDAR Y «NUEVO ESTUDIO» ENSEGUIDA ═════════════════════════════════════ */
  await limpiarBase();
  fijar('nombre', 'Paciente Prueba Tres'); fijar('ci', '33333333'); fijar('fecha', '2026-05-05');
  window.valvSevConfirmada = true;
  const c = {};
  c.g = await guardar(null); c.n = nFichas();
  c.haySinGuardar = (typeof _hayAlgoSinGuardar === 'function') ? _hayAlgoSinGuardar() : 'no existe';
  c.hayCambios = (typeof _guardHayCambios === 'function') ? _guardHayCambios() : 'no existe';
  c.carteles = cartelesVistos.slice(); cartelesVistos.length = 0;
  /* el modal de verdad: nuevoEstudio decide si lo abre */
  try { nuevoEstudio(); } catch (e) { c.err = String(e); }
  await esp(260);
  const mne = document.getElementById('modal-nuevo-estudio');
  c.cartelAbierto = !!(mne && mne.style.display === 'flex');
  c.displayCartel = mne ? String(mne.style.display) : 'sin modal';
  c.textoCartel = (document.getElementById('ne-modal-title') || {}).textContent || '';
  try { _neCerrar(); } catch (e) {}
  /* y con un campo tocado DESPUES de guardar, tiene que preguntar igual */
  /* ⚠️ EL DENOMINADOR: la primera version tocaba 'vi_ddvi', QUE NO EXISTE en este archivo, y la
     condicion daba false sin que nada estuviera roto. Se comprueba que el campo exista y que el
     evento haya llegado antes de creerle a la respuesta. */
  c.campoExiste = !!document.getElementById('siv');
  fijar('siv', '11'); await esp(140);
  c.campoValor = (document.getElementById('siv') || {}).value;
  c.haySinGuardarTrasTocar = (typeof _hayAlgoSinGuardar === 'function') ? _hayAlgoSinGuardar() : 'no existe';
  c.hayCambiosTrasTocar = (typeof _guardHayCambios === 'function') ? _guardHayCambios() : 'no existe';
  try { nuevoEstudio(); } catch (e) { c.err2 = String(e); }
  await esp(260);
  const mne2 = document.getElementById('modal-nuevo-estudio');
  c.cartelTrasTocar = !!(mne2 && mne2.style.display === 'flex');
  try { _neCerrar(); } catch (e) {}
  out.c = c;

  /* ══ (d) PACIENTE DISTINTO, MISMA FECHA: no tiene que preguntar ══════════════════ */
  await limpiarBase();
  fijar('nombre', 'Paciente Prueba Cuatro'); fijar('ci', '44444444'); fijar('fecha', '2026-06-01');
  window.valvSevConfirmada = true;
  const d = {};
  d.g1 = await guardar(null); d.n1 = nFichas();
  await soloForm();
  fijar('nombre', 'Paciente Prueba Cinco'); fijar('ci', '55555555'); fijar('fecha', '2026-06-01');
  window.valvSevConfirmada = true;
  d.g2 = await guardar(null); d.n2 = nFichas();
  d.cartel = !!document.querySelector('[data-guard-dup]');
  d.carteles = cartelesVistos.slice(); cartelesVistos.length = 0;
  out.d = d;

  /* ══ (e) MISMO PACIENTE, OTRA FECHA: guarda y avisa ══════════════════════════════ */
  await limpiarBase();
  fijar('nombre', 'Paciente Prueba Seis'); fijar('ci', '66666666'); fijar('fecha', '2026-07-01');
  window.valvSevConfirmada = true;
  const e2 = {};
  e2.g1 = await guardar(null); e2.n1 = nFichas();
  await soloForm();
  fijar('nombre', 'Paciente Prueba Seis'); fijar('ci', '66666666'); fijar('fecha', '2026-09-15');
  window.valvSevConfirmada = true;
  toasts.length = 0;
  e2.g2 = await guardar(null); e2.n2 = nFichas();
  e2.toasts = toasts.slice();
  e2.avisoOtraFecha = (document.getElementById('guard-otrafecha') || {}).textContent || null;
  e2.carteles = cartelesVistos.slice(); cartelesVistos.length = 0;
  out.e = e2;

  /* ══ (f) LA NORMALIZACION DEL NOMBRE ═════════════════════════════════════════════ */
  const kk = (n, ci, f) => (typeof _dupKeys === 'function') ? _dupKeys({nombre:n, ci:ci, fecha_estudio:f}) : 'no existe';
  out.f = { conTilde: kk('Ana Pérez', '', '2026-01-01'),
            sinTilde: kk('Ana Perez', '', '2026-01-01'),
            dosEsp:   kk('Ana  Perez', '', '2026-01-01'),
            mayus:    kk('ANA PEREZ', '', '2026-01-01') };

  try { await CeiboStore.setLocal([]); } catch (e) {}
  window.toast = tsO;
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
