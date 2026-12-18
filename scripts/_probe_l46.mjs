/*
 * SONDA DEL LOTE 46 — los dos cableados de «Borrar» (L45-j) y el boton duplicado (L45-i).
 * Mide en Chrome real, con datos ficticios. Sirve para los DOS arboles: el base y el vivo.
 * (Sin acentos graves en todo el archivo: el cuerpo viaja en un template literal.)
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
  const tsO = window.toast; const toasts = []; window.toast = m => { toasts.push(String(m)); };
  try { localStorage.setItem('cfg-guardar-imagenes','0'); } catch (e) {}

  /* ── detector de que son dos arboles ─────────────────────────────────────── */
  out.ARBOL = { vCablear: typeof _vCablear, medBorrarTodo: typeof medBorrarTodo,
                medBarraCablear: typeof _medBarraCablear };

  const CAMPOS = ['vi.ddvi','vi.dsvi','vi.siv','vi.pp','vi.ao'];
  const mkJpeg = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 500;
    const g = c.getContext('2d'); g.fillStyle = '#223'; g.fillRect(0,0,600,500);
    const bin = atob(c.toDataURL('image/jpeg').split(',')[1]);
    const u = new Uint8Array(bin.length);
    for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i); return u; };
  const reg2d = { tipo:1, x0:20, y0:20, x1:580, y1:480, ux:3, uy:3, dx:0.05, dy:0.05,
                  rx0:20, ry0:20, rvx:0, rvy:0 };
  const jpeg = mkJpeg();
  const loop = () => ({ nombre:'2d.dcm', cuadros:6,
    d: { frags:new Array(6).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:[reg2d] } });

  _cineAbrir([loop()]); await esp(360);
  if (!_medOn) medToggle(); await esp(220);

  const filaDe = campo => {
    const F = (typeof _d2Filas === 'function') ? _d2Filas('vi') : [];
    const f = (F || []).filter(x => x && x[3] === campo)[0] || null;
    return f ? f[1] : undefined;
  };
  const tabla = () => { const o = {}; CAMPOS.forEach(c => { o[c] = filaDe(c); }); return o; };
  const nLineas = () => (_medLineas || []).filter(l => !l.calibracion).length;
  const btn = () => _medEl('cine-med-borrar');

  /* ══ (A) EL NODO: se reemplaza alguna vez despues de _vCablear? ══════════════
     Se marca el nodo y se espia cada asignacion de onclick. Si la marca sobrevive a
     todos los caminos, el nodo es EL MISMO y cablearlo una vez alcanza. */
  const n0 = btn();
  out.A_hayNodo = !!n0;
  if (n0) {
    n0.__l46marca = 'VIVA';
    let valor = n0.onclick, asig = 0;
    out.A_onclickAlEmpezar = typeof valor;
    Object.defineProperty(n0, 'onclick', {
      get() { return valor; }, set(v) { asig++; valor = v; }, configurable: true
    });
    const paso = async (nombre, fn) => {
      const a0 = asig;
      try { await fn(); } catch (e) {}
      await esp(140);
      const n = btn();
      out.A_pasos = out.A_pasos || [];
      out.A_pasos.push({ paso: nombre, mismoNodo: n === n0, marca: n ? (n.__l46marca || '<<SE FUE>>') : '<<NO ESTA>>',
                         reasignaciones: asig - a0, onclick: n ? typeof n.onclick : 'n/d' });
    };
    await paso('_medEstado() directo', () => _medEstado());
    await paso('cambiar de herramienta (dist)', () => medHerramienta('dist'));
    await paso('cambiar de herramienta (vel)',  () => medHerramienta('vel'));
    await paso('cambiar de herramienta (area)', () => medHerramienta('area'));
    await paso('volver a dist',                 () => medHerramienta('dist'));
    await paso('abrir grupo 2d',  () => medGrupoToggle('2d'));
    await paso('abrir grupo dop', () => medGrupoToggle('dop'));
    await paso('maximizar',   () => { try { cineMaxToggle(); } catch (e) { try { _vMaxSync(); } catch (e2) {} } });
    await paso('desmaximizar', () => { try { cineMaxToggle(); } catch (e) { try { _vMaxSync(); } catch (e2) {} } });
    await paso('salir de medicion', () => medToggle());
    await paso('volver a medicion', () => medToggle());
    out.A_totalReasignaciones = asig;
  }

  /* ══ (B) CONDUCTA en el cajon 2D: un toque en el BOTON REAL ═════════════════ */
  try { medGrupoToggle('2d'); } catch (e) {}
  await esp(160);
  if (!_medOn) { medToggle(); await esp(200); }
  try { medHerramienta('dist'); } catch (e) {}
  await esp(160);
  const mm = { 'vi.ddvi':48.0, 'vi.dsvi':32.0, 'vi.siv':10.0, 'vi.pp':9.0, 'vi.ao':30.0 };
  for (const c of CAMPOS) {
    _d2Estado().destino = c;
    _medLineas.push(_medSello({ ax:100, ay:100 + CAMPOS.indexOf(c)*40, bx:300, by:100 + CAMPOS.indexOf(c)*40, mm: mm[c] }));
    _d2Capturar(mm[c]);
    await esp(60);
  }
  await esp(200);
  out.B_antes = { tabla: tabla(), nLineas: nLineas() };
  /* el BOTON REAL, un solo toque */
  const b1 = btn();
  out.B_botonVisible = !!b1 && b1.style.display !== 'none';
  if (b1) b1.click();
  await esp(260);
  out.B_trasUnToque = { tabla: tabla(), nLineas: nLineas() };

  /* ══ (C) CONDUCTA en el cajon Doppler ═══════════════════════════════════════ */
  try { medBorrar(); } catch (e) {}
  try { _d2Limpiar(); } catch (e) {}
  await esp(140);
  try { medGrupoToggle('dop'); } catch (e) {}
  await esp(200);
  out.C_dopVisible = (typeof _dopVisible === 'function') ? _dopVisible() : 'n/d';
  const dopAntes = () => { try { return JSON.stringify(_dopEstado().vals || {}); } catch (e) { return 'n/d'; } };
  try { medHerramienta('dist'); } catch (e) {}
  await esp(140);
  _medLineas.push(_medSello({ ax:100, ay:300, bx:300, by:300, mm: 21 }));
  await esp(120);
  out.C_antes = { nLineas: nLineas(), vals: dopAntes() };
  const b2 = btn();
  if (b2) b2.click();
  await esp(260);
  out.C_trasUnToque = { nLineas: nLineas(), vals: dopAntes() };

  /* ══ (D) VISTA B: por el MISMO camino que vistaBAbrir usa antes del picker ═══
     vistaBAbrir hace _vNueva + _vMontarPanel + _vCablear y DESPUES abre el picker,
     que pide un estudio guardado y un clic sobre una miniatura. Se monta la vista por
     ese mismo camino y se mide la CONDUCTA del boton de la segunda vista. */
  out.D = { montada: false };
  try {
    const cont = document.getElementById('cine-paneles');
    if (cont && typeof _vNueva === 'function' && typeof _vMontarPanel === 'function') {
      const libre = (typeof _vistaA !== 'undefined' && _vistaA && _vistaA.pfx === 'b-') ? { p:'', r:'A' } : { p:'b-', r:'B' };
      const VB = _vNueva(libre.p, libre.r);
      _vMontarPanel(cont, libre.p);
      _vistaB = VB;
      _vCablear(VB);
      await esp(300);
      out.D.montada = true;
      out.D.pfxB = libre.p;
      const nb = document.getElementById(libre.p + 'cine-med-borrar');
      out.D.hayBotonB = !!nb;
      out.D.onclickB = nb ? typeof nb.onclick : 'n/d';
      if (nb) {
        nb.__l46marcaB = 'VIVA_B';
        /* un repintado de la barra con la vista B activa */
        try { _vCon(VB, () => { try { _medEstado(); } catch (e) {} }); } catch (e) {}
        await esp(200);
        const nb2 = document.getElementById(libre.p + 'cine-med-borrar');
        out.D.mismoNodoB = nb2 === nb;
        out.D.marcaB = nb2 ? (nb2.__l46marcaB || '<<SE FUE>>') : '<<NO ESTA>>';
        out.D.onclickB2 = nb2 ? typeof nb2.onclick : 'n/d';
        /* CONDUCTA: se mide en la vista B, con una linea puesta en SU coleccion */
        try { _vCon(VB, () => { _medLineas.push(_medSello({ ax:90, ay:90, bx:290, by:90, mm: 33 })); }); } catch (e) {}
        await esp(160);
        out.D.nLineasB_antes = (() => { let n = -1; try { _vCon(VB, () => { n = (_medLineas||[]).filter(l => !l.calibracion).length; }); } catch (e) {} return n; })();
        nb2.click();
        await esp(280);
        out.D.nLineasB_tras = (() => { let n = -1; try { _vCon(VB, () => { n = (_medLineas||[]).filter(l => !l.calibracion).length; }); } catch (e) {} return n; })();
      }
    }
  } catch (e) { out.D.err = String(e && e.message || e); }
  try { if (typeof vistaBCerrar === 'function') vistaBCerrar(); } catch (e) {}
  await esp(240);
  try { cineCerrar(); } catch (e) {}
  await esp(300);

  /* ══ (E) «Para <nombre>»: cuantos, en los TRES estados ══════════════════════ */
  const selAntes = (typeof _igSel !== 'undefined') ? _igSel.slice() : [];
  const elegirAntes = (typeof _igElegir !== 'undefined') ? _igElegir : false;
  const cuenta = c => ({
    anahi: [...c.querySelectorAll('.anahi-btn')].length,
    botones: [...c.querySelectorAll('button')].map(b => (b.textContent||'').trim()),
  });
  const medirEstado = async (nombre, elegir, sel) => {
    try { igElegirModo(elegir); } catch (e) {}
    await esp(280);
    try { _igSel = sel; } catch (e) {}
    const c = document.createElement('div'); document.body.appendChild(c);
    try { igSelSidePintar(c); } catch (e) {}
    await esp(120);
    const r = cuenta(c);
    const iAn = r.botones.findIndex(t => t.indexOf('Para ') >= 0);
    const iEx = r.botones.findIndex((t, k) => k !== iAn && t.indexOf('Exportar') >= 0);
    c.remove();
    out.E = out.E || [];
    out.E.push({ estado: nombre, anahi: r.anahi, iAn: iAn, iEx: iEx,
                 junto: iAn >= 0 && iEx >= 0 && Math.abs(iAn - iEx) === 1,
                 botones: r.botones.join(' / ') });
  };
  await medirEstado('modo APAGADO', false, []);
  await medirEstado('modo prendido, NADA elegido', true, []);
  await medirEstado('modo prendido, ALGO elegido', true, [{ uuid:'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee', idx:0 }]);
  try { _igSel = selAntes; } catch (e) {}
  try { igElegirModo(elegirAntes); } catch (e) {}

  /* == (F) LA GUARDA: si el nodo apareciera SIN cablear, _medEstado lo repone? ==
     Control POSITIVO de la linea que queda en _medEstado. Se simula el hueco que
     L45-j temia: un camino de montaje que no pase por _vCablear. */
  out.F = { intentado: false };
  try {
    _cineAbrir([loop()]); await esp(360);
    if (!_medOn) { medToggle(); await esp(220); }
    const nf = btn();
    if (nf) {
      out.F.intentado = true;
      out.F.antes = typeof nf.onclick;
      nf.onclick = null;
      out.F.trasVaciar = typeof nf.onclick;
      try { _medEstado(); } catch (e) {}
      await esp(200);
      out.F.trasMedEstado = typeof btn().onclick;
      /* y borra de verdad? */
      try { medHerramienta('dist'); } catch (e) {}
      await esp(140);
      _medLineas.push(_medSello({ ax:100, ay:120, bx:300, by:120, mm: 25 }));
      await esp(120);
      out.F.nAntes = nLineas();
      btn().click();
      await esp(260);
      out.F.nTras = nLineas();
    }
    try { cineCerrar(); } catch (e) {}
    await esp(200);
  } catch (e) { out.F.err = String(e && e.message || e); }

  window.toast = tsO;
  out.toasts = toasts.slice(-6);
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
