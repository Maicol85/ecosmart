/*
 * SONDA B DEL LOTE 48 — las tres salidas del cartel, el fallo de guardado, las imagenes
 * y el efecto de la normalizacion en los importadores. Pacientes FICTICIOS.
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
  out.ARBOL = { idx: typeof window._guardFichaIdx, hay: typeof window._guardHayCambios };

  const fijar = (id, v) => { const e = document.getElementById(id); if (e) { e.value = v; try { e.dispatchEvent(new Event('input', {bubbles:true})); } catch (x) {} } };
  const soloForm = async () => { window._ettEditandoId = null; try { limpiarCampos(true); } catch (e) {} await esp(260); };
  const base0 = async () => { try { await CeiboStore.setLocal([]); } catch (e) {} await soloForm(); };
  const nF = () => getInformes().length;
  /* ⚠️ LOS TIMERS DE UN GUARDADO NO PUEDEN SOBREVIVIR AL SIGUIENTE, y es el defecto que esta
     sonda tuvo primero: sembrar resuelve por el callback a los ~300 ms, pero sus timers
     seguian vivos y a los 480 ms clickeaban el cartel del guardado SIGUIENTE -- con resp null, o
     sea «Cancelar»--. Resultado: las tres salidas daban una ficha, ok false y cero toasts, que se
     lee igual que «el boton no hace nada». Se cancelan al resolver. */
  const guardar = (resp) => new Promise(resolve => {
    let listo = false; const tms = [];
    const fin = (ok, via) => { if (!listo) { listo = true; tms.forEach(clearTimeout);
      resolve({ ok: ok === true, via: via }); } };
    try { guardarInforme(ok => fin(ok, 'callback')); } catch (e) { resolve({ ok:false, error:String(e) }); return; }
    tms.push(setTimeout(() => {
      const cf = document.getElementById('rev-confirm'); if (cf) cf.click();
      tms.push(setTimeout(() => {
        const nv = document.querySelector('[data-guard-dup]');
        if (nv) { const b = nv.querySelector(resp === 'sobre' ? '[data-gd-sobre]'
                 : resp === 'nuevo' ? '[data-gd-nuevo]' : '[data-gd-cancel]');
                  if (b) b.click(); else fin(false, 'sin boton'); }
        /* red de seguridad: si el callback no llega, el caso lo DICE en via en vez de colgarse */
        tms.push(setTimeout(() => fin(false, 'timeout'), 3000));
      }, 240));
    }, 240));
  });
  const sembrar = async (n, c, f) => {
    await soloForm(); fijar('nombre', n); fijar('ci', c); fijar('fecha', f);
    window.valvSevConfirmada = true; return guardar(null);
  };

  /* ══ (1) LAS TRES SALIDAS, cada una sobre su propia base ══════════════════════════ */
  const tres = {};
  for (const r of ['sobre', 'nuevo', 'cancel']) {
    await base0();
    await sembrar('Paciente Prueba Siete', '77777777', '2026-08-08');
    const antes = getInformes().map(i => ({ id:i.id, eid:i.estudioId, uuid:i.uuid }));
    const _atAntes = window._ettEditandoId; const _nAntes = getInformes().length;
    toasts.length = 0;
    const g = await guardar(r);
    await esp(400);
    const desp = getInformes().map(i => ({ id:i.id, eid:i.estudioId, uuid:i.uuid }));
    tres[r] = { nAntes: _nAntes, atAntes: _atAntes, via: g.via, toasts: toasts.slice(),
      n: desp.length, ok: g.ok,
      mismoId:   desp.length ? desp.some(x => x.id === antes[0].id) : false,
      mismoEid:  desp.length ? desp.some(x => x.eid === antes[0].eid) : false,
      mismoUuid: desp.length ? desp.some(x => x.uuid === antes[0].uuid) : false,
      atado: window._ettEditandoId === (desp.length ? desp.find(x=>x.id===window._ettEditandoId) || null : null) ? 'en la base' : 'fuera',
      atadoEsNuevo: (r === 'nuevo') ? (window._ettEditandoId !== antes[0].id) : null };
  }
  out.tresSalidas = tres;

  /* ══ (2) GUARDAR TRES VECES Y REESCRIBIR LAS TRES: una sola ficha ═════════════════ */
  await base0();
  await sembrar('Paciente Prueba Ocho', '88888888', '2026-08-09');
  const t3 = { n0: nF() };
  await guardar('sobre'); t3.n1 = nF();
  await guardar('sobre'); t3.n2 = nF();
  out.tresReescrituras = t3;

  /* ══ (3) REESCRIBIR CONSERVA LAS IMAGENES (el uuid que las cuelga) ════════════════ */
  await base0();
  await sembrar('Paciente Prueba Nueve', '99999999', '2026-08-10');
  const f0 = getInformes()[0];
  const img = { uuidAntes: f0.uuid };
  await guardar('sobre');
  const f1 = getInformes()[0];
  img.uuidDespues = f1 ? f1.uuid : null;
  img.conserva = img.uuidAntes === img.uuidDespues;
  img.n = nF();
  out.imagenes = img;

  /* ══ (4) SI EL GUARDADO FALLA, LA MARCA DE CAMBIOS SE CONSERVA ════════════════════ */
  await base0();
  await soloForm();
  fijar('nombre', 'Paciente Prueba Diez'); fijar('ci', '10101010'); fijar('fecha', '2026-08-11');
  fijar('siv', '12');
  window.valvSevConfirmada = true;
  const fallo = { sucioAntes: _guardHayCambios() };
  const setO = CeiboStore.setLocal;
  CeiboStore.setLocal = () => Promise.resolve(false);   // el guardado dice que NO quedo
  const gf = await guardar(null);
  CeiboStore.setLocal = setO;
  fallo.ok = gf.ok;
  fallo.sucioDespues = _guardHayCambios();
  fallo.atado = window._ettEditandoId || null;
  fallo.nFichas = nF();
  out.falloGuardado = fallo;

  /* ══ (5) ESTUDIO ABIERTO DESDE GUARDADOS SIGUE FUNCIONANDO ════════════════════════ */
  await base0();
  await sembrar('Paciente Prueba Once', '11011011', '2026-08-12');
  fijar('siv', '13');
  await guardar('sobre');
  const fid = getInformes()[0].id;
  await soloForm();
  const ab = { formVacio: !((document.getElementById('nombre')||{}).value) };
  try { editarInforme(fid); } catch (e) { ab.err = String(e); }
  await esp(260);
  const eok = document.getElementById('edit-ok'); ab.hayBoton = !!eok; if (eok) eok.click();
  await esp(900);
  ab.nombre = (document.getElementById('nombre')||{}).value;
  ab.siv    = (document.getElementById('siv')||{}).value;
  ab.atado  = window._ettEditandoId === fid;
  out.abrirGuardado = ab;

  /* ══ (6) EL ATADO SE SUELTA AL CARGAR OTRO PACIENTE ═══════════════════════════════ */
  await base0();
  await sembrar('Paciente Prueba Doce', '12121212', '2026-08-13');
  const idA = getInformes()[0].id;
  const otro = { atadoA: window._ettEditandoId === idA };
  /* el medico escribe otro paciente encima, sin «Nuevo estudio» */
  fijar('nombre', 'Paciente Prueba Trece'); fijar('ci', '13131313');
  otro.atadoAntesDeGuardar = window._ettEditandoId;
  const gg = await guardar(null);
  otro.carteles = !!document.querySelector('[data-guard-dup]');
  otro.n = nF();
  otro.fichaAIntacta = !!getInformes().find(i => i.id === idA && i.ci === '12121212');
  otro.atadoTrasGuardar = window._ettEditandoId;
  otro.ok = gg.ok;
  out.otroPaciente = otro;

  /* ══ (7) CORREGIRLE UNA TILDE AL NOMBRE NO ES OTRO PACIENTE (sin documento) ═══════ */
  await base0();
  await soloForm();
  fijar('nombre', 'Maria Jose Prueba'); fijar('ci', ''); fijar('fecha', '2026-08-14');
  window.valvSevConfirmada = true;
  await guardar(null);
  const til = { n0: nF(), idA: getInformes()[0].id };
  fijar('nombre', 'María José Prueba');
  const gt = await guardar('sobre');
  til.n1 = nF(); til.mismoId = getInformes()[0].id === til.idA;
  til.nombreFinal = getInformes()[0].nombre;
  out.tilde = til;

  /* ══ (8) EFECTO DE LA NORMALIZACION EN LOS IMPORTADORES ═══════════════════════════ */
  const base = [{ nombre:'Ana Pérez', ci:'', fecha_estudio:'2026-01-01', id:1 },
                { nombre:'Juan Gomez', ci:'111', fecha_estudio:'2026-02-02', id:2 }];
  const m = _dupIndice(base);
  out.importadores = {
    sinTilde:  _dupBuscar(m, { nombre:'Ana Perez',  ci:'',    fecha_estudio:'2026-01-01' }),
    dosEsp:    _dupBuscar(m, { nombre:'Ana  Pérez', ci:'',    fecha_estudio:'2026-01-01' }),
    homonimo:  _dupBuscar(m, { nombre:'Juan Gómez', ci:'222', fecha_estudio:'2026-02-02' }),
    mismoDoc:  _dupBuscar(m, { nombre:'J G',        ci:'111', fecha_estudio:'2026-02-02' }),
    otraFecha: _dupBuscar(m, { nombre:'Ana Perez',  ci:'',    fecha_estudio:'2026-03-03' })
  };

  try { await CeiboStore.setLocal([]); } catch (e) {}
  window.toast = tsO;
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
