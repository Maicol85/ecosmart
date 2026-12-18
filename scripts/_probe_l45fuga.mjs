/*
 * TEST DE FUGA DEL LOTE 45 · PARTE 2(b) — el modo «sin datos».
 * Mide los casos del pedido ANTES de tocar nada, en Chrome real. Datos ficticios.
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
  const tsO = window.toast; const toasts = []; window.toast = t => { toasts.push(String(t)); };

  /* ── datos FICTICIOS, con marcadores raros para que no haya falsos negativos ── */
  const NOMBRE = 'ZZQXNOMBRE Ficticio';
  const DOC    = 'QX9988776';
  const NAC    = '1901-02-03';

  /* un JPEG con el nombre DENTRO de sus metadatos (comentario JFIF) y dibujado en los pixeles:
     es lo que un ecografo real hace, y es lo que el test tiene que encontrar si se filtra. */
  const mkJpeg = (txt) => { const c = document.createElement('canvas'); c.width = 320; c.height = 240;
    const g = c.getContext('2d'); g.fillStyle = '#123'; g.fillRect(0,0,320,240);
    g.fillStyle = '#fff'; g.font = '16px sans-serif'; g.fillText(txt, 8, 24);
    const bin = atob(c.toDataURL('image/jpeg', 0.8).split(',')[1]);
    const u = new Uint8Array(bin.length);
    for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i);
    /* se le mete un segmento COM (0xFFFE) con el nombre, justo despues del SOI */
    const com = NOMBRE + '|' + DOC;
    const n = com.length + 2;
    const cab = [0xFF,0xFE,(n>>8)&255,n&255];
    const extra = new Uint8Array(cab.length + com.length);
    extra.set(cab,0); for (let i=0;i<com.length;i++) extra[cab.length+i] = com.charCodeAt(i);
    const todo = new Uint8Array(u.length + extra.length);
    todo.set(u.subarray(0,2),0); todo.set(extra,2); todo.set(u.subarray(2), 2+extra.length);
    return todo; };

  const jpegSucio = mkJpeg(NOMBRE);
  const reg2d = { tipo:1, x0:10, y0:10, x1:310, y1:230, ux:3, uy:3, dx:0.05, dy:0.05,
                  rx0:10, ry0:10, rvx:0, rvy:0 };

  /* ── el estudio ficticio, guardado ── */
  try { limpiarCampos(); } catch (e) {}
  await esp(200);
  const set = (id, v) => { const el = document.getElementById(id);
    if (el) { el.value = v; el.dispatchEvent(new Event('input', { bubbles:true })); } };
  set('nombre', NOMBRE); set('ci', DOC); set('fecha_nac', NAC);
  set('fecha_estudio', '2026-12-17');
  /* dos medidas, que SI tienen que viajar */
  set('ddfvi', '52'); set('dsfvi', '34');
  /* y un campo de texto libre que NO es medida y NO tiene que viajar */
  set('medico_solicitante', NOMBRE);
  await esp(400);
  out.camposPuestos = { nombre: (document.getElementById('nombre')||{}).value,
                        ci: (document.getElementById('ci')||{}).value,
                        ddfvi: (document.getElementById('ddfvi')||{}).value };

  /* la imagen fija, con nota y cineClave envenenadas */
  const du = 'data:image/jpeg;base64,' + btoa(String.fromCharCode.apply(null, jpegSucio));
  try { imgSlots[0] = { dataURL: du, ampliada: false, calidad: 'media', origen: 'estudio',
                        star: true, nota: NOMBRE + ' ' + DOC, noPdf: false,
                        cineClave: NOMBRE + '_IM0001.dcm' }; } catch (e) { out.errSlot = String(e); }
  await esp(200);
  /* guardarInforme lleva CALLBACK y puede pedir confirmar la tarjeta de severidades: es como
     lo hace la bateria (su ayudante guardar), no con await a secas. */
  await new Promise(res => {
    let listo = false; const fin = () => { if (!listo) { listo = true; res(); } };
    try { guardarInforme(fin); } catch (e) { out.errGuardar = String(e && e.message || e); fin(); return; }
    setTimeout(() => { const cf = document.getElementById('rev-confirm'); if (cf) cf.click(); }, 120);
    setTimeout(fin, 4000);
  });
  await esp(1200);
  const infs = getInformes();
  const inf = infs.filter(i => i && i.nombre === NOMBRE)[0] || infs[infs.length-1];
  out.guardado = { hay: !!inf, uuid: inf ? inf.uuid : null, nombre: inf ? inf.nombre : null,
                   ci: inf ? inf.ci : null,
                   campos_ddfvi: (inf && inf.campos) ? inf.campos.ddfvi : null,
                   campos_solic: (inf && inf.campos) ? inf.campos.medico_solicitante : null };
  if (!inf) { window.toast = tsO; return out; }

  /* un cineloop guardado, con el NOMBRE en su propio campo nombre */
  let cineId = null;
  try {
    const loop = { nombre: NOMBRE + '_LOOP.dcm', cuadros: 3,
      d: { frags:[jpegSucio,jpegSucio,jpegSucio], cols:320, filas:240, msCuadro:40, regiones:[reg2d] } };
    const rec = _cineRegistro(inf.uuid, loop, du);
    const w = await CeiboCine.guardar(rec);
    if (w && w.ok !== false) cineId = rec.id;
  } catch (e) { out.errCine = String(e && e.message || e); }
  out.cineId = cineId;

  /* ── la seleccion: la imagen fija y el cineloop ── */
  _igSel = [{ uuid: inf.uuid, idx: 0 }];
  if (cineId) _igSel.push({ uuid: inf.uuid, cineId: cineId });
  igImgInvalidar && igImgInvalidar();
  await esp(300);

  /* ── se intercepta la BAJADA del archivo, para leerlo sin tocar el disco ── */
  let capturado = null;
  const creaOrig = URL.createObjectURL;
  URL.createObjectURL = function (b) { capturado = b; return 'blob:fake'; };
  const clickOrig = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {};

  /* ── MODO «SIN DATOS»: se elige el radio seguro (viene marcado) y se exporta ── */
  const pExp = igSelExportar();
  await esp(700);
  const ovv = document.getElementById('clnkav-ov');
  out.modal = { hay: !!ovv && ovv.style.display !== 'none',
                ops: Array.prototype.slice.call(document.querySelectorAll('[data-igexp-op]')).map(e => e.getAttribute('data-igexp-op')),
                marcado: (function(){ const r = document.querySelector('[data-igexp-radio]:checked');
                                      return r ? r.value : null; })(),
                quemado: (function(){ const q = document.querySelector('[data-igexp-quemado]');
                                      return q ? q.textContent.trim() : null; })() };
  /* el boton «Exportar» del aviso */
  const bts = Array.prototype.slice.call(document.querySelectorAll('#clnkav-ov button'));
  const bExp = bts.filter(b => /Exportar/.test(b.textContent||''))[0] || null;
  out.modal.botones = bts.map(b => (b.textContent||'').trim());
  if (bExp) bExp.click();
  const ok = await pExp;
  await esp(600);
  out.exportado = ok;
  out.toasts = toasts.slice();

  let texto = '';
  if (capturado) { try { texto = await capturado.text(); } catch (e) { texto = ''; } }
  out.bytes = texto.length;

  /* ══ LA BUSQUEDA: en TODO el archivo, y ademas dentro de los datos de imagen ══ */
  const buscar = (hay, agujas) => { const o = {};
    agujas.forEach(ag => { o[ag] = (hay.split(ag).length - 1); }); return o; };
  out.fuga_texto = buscar(texto, [NOMBRE, DOC, NAC, 'ZZQXNOMBRE', 'QX9988']);
  /* y DENTRO de cada dataURL / de los bytes del cine, decodificando base64 */
  let crudo = '';
  try {
    const j = JSON.parse(texto);
    const trozos = [];
    (j.estudios || []).forEach(e => { trozos.push(JSON.stringify(e)); });
    Object.keys(j.medios || {}).forEach(k => {
      const b = j.medios[k] || {};
      (b.img || []).forEach(s2 => { const i = String(s2.dataURL||'').indexOf(',');
        if (i > 0) { try { trozos.push(atob(String(s2.dataURL).slice(i+1))); } catch (e) {} } });
      (b.cine || []).forEach(r2 => { try { trozos.push(atob(String(r2.datos||''))); } catch (e) {}
        if (r2.poster) { const i = String(r2.poster).indexOf(',');
          if (i > 0) { try { trozos.push(atob(String(r2.poster).slice(i+1))); } catch (e) {} } } });
    });
    crudo = trozos.join('\u0000');
    out.estructura = { nivel: j.nivel, sinDatos: j.sinDatos === true,
                       estudios: (j.estudios||[]).length,
                       clavesFicha: (j.estudios||[]).map(e => Object.keys(e).sort().join(',')),
                       nombreFicha: (j.estudios||[]).map(e => e.nombre),
                       ciFicha: (j.estudios||[]).map(e => e.ci),
                       camposFicha: (j.estudios||[]).map(e => Object.keys(e.campos||{}).sort()),
                       clavesImg: Object.keys(j.medios||{}).map(k => ((j.medios[k].img||[])[0] ? Object.keys((j.medios[k].img||[])[0]).sort().join(',') : '-')),
                       clavesCine: Object.keys(j.medios||{}).map(k => ((j.medios[k].cine||[])[0] ? Object.keys((j.medios[k].cine||[])[0]).sort().join(',') : '-')),
                       regiones: Object.keys(j.medios||{}).map(k => (((j.medios[k].cine||[])[0]||{}).regiones||[]).length) };
  } catch (e) { out.errParse = String(e && e.message || e); }
  out.fuga_dentro_de_imagen = buscar(crudo, [NOMBRE, DOC, 'ZZQXNOMBRE', 'QX9988']);
  out.crudoBytes = crudo.length;

  /* ── y el modo «CON los datos»: control POSITIVO, tiene que encontrarlo ── */
  capturado = null; toasts.length = 0;
  const pExp2 = igSelExportar();
  await esp(700);
  const rCon = document.querySelector('[data-igexp-radio="con"]');
  if (rCon) { rCon.checked = true; rCon.dispatchEvent(new Event('change', { bubbles:true })); }
  await esp(120);
  const bts2 = Array.prototype.slice.call(document.querySelectorAll('#clnkav-ov button'));
  const bExp2 = bts2.filter(b => /Exportar/.test(b.textContent||''))[0] || null;
  if (bExp2) bExp2.click();
  await pExp2;
  await esp(600);
  let texto2 = '';
  if (capturado) { try { texto2 = await capturado.text(); } catch (e) {} }
  out.control_con_datos = buscar(texto2, [NOMBRE, DOC]);
  out.control_bytes = texto2.length;

  URL.createObjectURL = creaOrig;
  HTMLAnchorElement.prototype.click = clickOrig;

  /* ══ RE-IMPORTACION del archivo «sin datos»: escala y medidas ══════════════════════════ */
  try {
    const f = new File([texto], 'sin_datos.json', { type: 'application/json' });
    const uuidViejo = inf.uuid;
    /* se borra el estudio de origen para que la importacion no sea un duplicado */
    const resto = getInformes().filter(i => i && i.uuid !== uuidViejo);
    localStorage.setItem('ecosmart_informes', JSON.stringify(resto));
    try { await CeiboImg.quitar(uuidViejo); } catch (e) {}
    try { if (cineId) await CeiboCine.borrar(cineId); } catch (e) {}
    renderInformesGuardados && renderInformesGuardados();
    await esp(300);
    out.reimp_base = getInformes().filter(i => i && i.uuid === uuidViejo).length;
    await importarInformesJSON(f);
    await esp(900);
    const mi = document.getElementById('modal-import');
    out.reimp_modal = !!(mi && mi.classList.contains('show'));
    out.reimp_info = (document.getElementById('imp-info')||{}).textContent || '';
    const rd = document.querySelector('input[name=\"imp-dup\"][value=\"todos\"]');
    if (rd) rd.checked = true;
    await importEjecutar();
    await esp(1600);
    const tras = getInformes();
    const nuevo = tras.filter(i => i && i.nombre === 'Estudio 1')[0] || null;
    out.reimp = { hay: !!nuevo, nombre: nuevo ? nuevo.nombre : null, ci: nuevo ? nuevo.ci : null,
                  uuid: nuevo ? nuevo.uuid : null,
                  ddfvi: (nuevo && nuevo.campos) ? nuevo.campos.ddfvi : null,
                  dsfvi: (nuevo && nuevo.campos) ? nuevo.campos.dsfvi : null,
                  fecha: nuevo ? nuevo.fecha_estudio : null };
    if (nuevo) {
      /* OJO: CeiboImg.leer devuelve el ARREGLO, no un objeto con imgs. */
      let im = null; try { im = await CeiboImg.leer(nuevo.uuid); } catch (e) {}
      out.reimp_img = { n: Array.isArray(im) ? im.length : 0,
                        claves: (Array.isArray(im) && im[0]) ? Object.keys(im[0]).sort().join(',') : '-',
                        pesoDU: (Array.isArray(im) && im[0]) ? String(im[0].dataURL||'').length : 0 };
      let cl = []; try { cl = await CeiboCine.listar(nuevo.uuid); } catch (e) { cl = []; }
      out.reimp_cine = { n: cl.length };
      if (cl.length) {
        let rr = null; try { rr = await CeiboCine.leer(cl[0].id); } catch (e) {}
        out.reimp_escala = rr ? { regiones: (rr.regiones||[]).length,
            medible: (typeof _dcmImgRegionMedible === 'function')
                     ? (rr.regiones||[]).filter(_dcmImgRegionMedible).length : 'n/d',
            cuadros: rr.cuadros, cols: rr.cols, filas: rr.filas,
            nombre: rr.nombre === undefined ? '<<SIN NOMBRE>>' : rr.nombre } : null;
      }
    }
  } catch (e) { out.errReimp = String(e && e.message || e); }

  window.toast = tsO;
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
