/* Cuerpo de _probe_l17_t2.mjs — LOTE 17 TAREA 2: el Simpson en el panel de la derecha.
   Archivo aparte: los acentos graves son codigo. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = (n, c) => ({ nombre:n, cuadros:(c||1), d:{ frags:[jpg], cols:600, filas:500,
    msCuadro:40, regiones:[R2D, RDOP] } });
  const trazarEn = async (pfx, pts) => {
    const cv = document.getElementById(pfx + 'cine-med'); if (!cv) return false;
    const ac = (x, y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({ bubbles:true }, ac(pts[0].x, pts[0].y))));
    for (let i = 1; i < pts.length; i++)
      cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({ bubbles:true }, ac(pts[i].x, pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles:true }));
    const z = pts[pts.length-1];
    cv.dispatchEvent(new MouseEvent('click', Object.assign({ bubbles:true }, ac(z.x, z.y))));
    await esp(150); return true;
  };
  const tri = (cx, yb, W, H) => {
    const p = [], paso = 12, x0 = cx - W/2, x1 = cx + W/2, ya = yb - H;
    const n1 = Math.ceil(Math.hypot(W/2, H) / paso);
    for (let i = 0; i <= n1; i++) p.push({ x: x0 + (cx-x0)*i/n1, y: yb + (ya-yb)*i/n1 });
    for (let i = 1; i <= n1; i++) p.push({ x: cx + (x1-cx)*i/n1, y: ya + (yb-ya)*i/n1 });
    return p.map(q => ({ x: Math.round(q.x), y: Math.round(q.y) }));
  };
  const CX = 300, YB = 235, H = 200;
  const listoDe = pfx => document.querySelector('[data-simp-listo][data-simp-pfx="' + pfx + '"]');
  const padreDe = id => { const n = $(id); return n && n.parentElement ? (n.parentElement.id || n.parentElement.className) : null; };
  const caja = el => { if (!el) return null; const r = el.getBoundingClientRect();
    return { x:Math.round(r.x), y:Math.round(r.y), w:Math.round(r.width), h:Math.round(r.height) }; };

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';

  try { const sv = (id, v) => { const e = $(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input', { bubbles:true })); } }; sv('peso','70'); sv('talla','170'); } catch (e) {}
  try { cfgToggleGuardarImagenes(true); } catch (e) {}
  o.censoAntes = document.querySelectorAll('input[id], select[id], textarea[id]').length;

  try { _cineAbrir([mk('A4C-fix', 8), mk('A2C-fix', 8)]); } catch (e) { o.err.push('abrir: ' + e.message); return o; }
  await esp(500);
  try { if (!_vistaA.medOn) $('cine-medir').click(); } catch (e) {}
  await esp(360);
  try { if (typeof __t === 'object' && __t && __t.herr) __t.herr('cine-med-simp'); else medHerramienta('simpson'); } catch (e) {}
  await esp(340);

  /* ── (A) DONDE VIVE CADA PIEZA ── */
  o.a = {
    simpUniPadre: padreDe('cine-simp-uni'),
    biplanoPadre: padreDe('cine-biplano'),
    calcPadre: padreDe('cine-calc'),
    /* El selector de ventana: cuantos hay y en que contenedor */
    selectores: Array.from(document.querySelectorAll('[data-simpuni-vista]')).map(b => {
      const cont = b.closest('[id]');
      return { k: b.getAttribute('data-simpuni-vista'), rot: (b.textContent||'').trim(),
               cont: cont ? cont.id : null, caja: caja(b) };
    }),
    /* Y que NO queden en el panel de abajo */
    selEnPanelAbajo: $('cine-simp-uni') ? $('cine-simp-uni').querySelectorAll('[data-simpuni-vista]').length : -1,
    /* El orden dentro del panel guia: selector ANTES de los pasos */
    ordenPanel: (function () {
      try {
        const b = $('cine-med-barra'); if (!b) return 'sin panel';
        const t = b.innerHTML;
        const iSel = t.indexOf('data-simpuni-vista');
        const iPaso = t.indexOf('data-simp-paso');
        const iListo = t.indexOf('data-simp-listo');
        return { iSel: iSel, iPaso: iPaso, iListo: iListo,
                 selPrimero: (iSel > -1 && iPaso > -1 && iSel < iPaso),
                 pasosAntesDeListo: (iPaso > -1 && iListo > -1 && iPaso < iListo) };
      } catch (e) { return 'ERR ' + e.message; }
    })(),
    claseEnPanel: (function () { const n = $('cine-simp-uni');
      return n ? n.classList.contains('cine-simp-enpanel') : null; })()
  };

  /* ── (B) EL SELECTOR FUNCIONA CON EL OYENTE DELEGADO ── */
  const vent = () => { try { const d = _simpDestino();
    return d ? _vCon(d.V, () => _simpNombre(d.i)) : null; } catch (e) { return 'ERR'; } };
  o.b = { antes: vent() };
  try { document.querySelector('[data-simpuni-vista="a2c"]').click(); } catch (e) { o.err.push('clic a2c: ' + e.message); }
  await esp(260);
  o.b.trasA2C = vent();
  try { document.querySelector('[data-simpuni-vista="a4c"]').click(); } catch (e) {}
  await esp(240);
  o.b.trasA4C = vent();

  /* ── (C) EL PANEL SE ARMA EN LA COLUMNA MIENTRAS SE MIDE ── */
  await trazarEn('', tri(CX, YB, 200, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
  o.c = { trasDiastole: { simpUniPadre: padreDe('cine-simp-uni'), visible: !!($('cine-simp-uni') && $('cine-simp-uni').style.display !== 'none'),
                          tieneParcial: ($('cine-simp-uni')||{}).textContent ? $('cine-simp-uni').textContent.indexOf('parcial') > -1 : null } };
  await trazarEn('', tri(CX, YB, 120, H)); try { listoDe('').click(); } catch (e) {} await esp(220);
  try { cineLoop(1); } catch (e) {} await esp(500);
  try { document.querySelector('[data-simpuni-vista="a2c"]').click(); } catch (e) {} await esp(240);
  await trazarEn('', tri(CX, YB, 180, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
  await trazarEn('', tri(CX, YB, 126, H)); try { listoDe('').click(); } catch (e) {} await esp(260);
  const uni = $('cine-simp-uni'), bip = $('cine-biplano');
  o.c.fin = {
    simpUniPadre: padreDe('cine-simp-uni'), biplanoPadre: padreDe('cine-biplano'),
    uniCaja: caja(uni), bipCaja: caja(bip), colCaja: caja($('cine-der-slot')),
    /* La tabla: una fila por ventana + biplano */
    filas: (function () { try { return _simpFilasVivas().map(f => f.rot + '|' + f.m.fevi.toFixed(1)); } catch (e) { return 'ERR'; } })(),
    /* Los cuatro botones y el globo, DEBAJO de la tabla y dentro del panel */
    botones: uni ? Array.from(uni.querySelectorAll('button')).map(b => ({
      id: b.id || null, rot: (b.textContent||'').trim().slice(0,26), h: Math.round(b.getBoundingClientRect().height) })) : null,
    globo: uni ? uni.querySelectorAll('[data-vinfo]').length : null,
    /* El orden: tabla antes que los botones */
    tablaAntesDeBotones: (function () { try { const t = uni.innerHTML;
      const iT = t.indexOf('<table'), iB = t.indexOf('cine-simp-reset-u');
      return (iT > -1 && iB > -1 && iT < iB); } catch (e) { return 'ERR'; } })()
  };

  /* ── (D) ACCESIBILIDAD: 44 px y foco ── */
  o.d = (function () {
    const todos = Array.from(document.querySelectorAll(
      '#cine-med-barra button, #cine-simp-uni button, #cine-biplano button'));
    const chicos = todos.filter(b => { const r = b.getBoundingClientRect();
      return r.height > 0 && r.height < 30; }).map(b => ({ rot:(b.textContent||'').trim().slice(0,20), h:Math.round(b.getBoundingClientRect().height) }));
    /* El area tactil real de los del selector, que se ven chicos a proposito */
    const sel = Array.from(document.querySelectorAll('[data-simpuni-vista]'));
    const area = sel.map(b => { try {
      const cs = getComputedStyle(b, '::after');
      return { rot:(b.textContent||'').trim(), visible: Math.round(b.getBoundingClientRect().height),
               after: cs.content, afterH: cs.height, afterIns: cs.inset }; } catch (e) { return 'ERR'; } });
    return { nBotones: todos.length, chicos: chicos, selArea: area,
             enfocables: todos.filter(b => b.tabIndex >= 0 || b.tagName === 'BUTTON').length };
  })();

  /* ── (E) «Nuevo estudio» lo deja vacio ── */
  try { cineCerrar(); } catch (e) {} await esp(300);
  try { limpiarCampos(); } catch (e) { o.err.push('limpiar: ' + e.message); }
  await esp(420);
  o.e = {
    simpsonManual: ($('simpson_manual')||{}).value || '',
    filas: (function () { try { return _simpFilasTabla().length; } catch (e) { return 'ERR'; } })(),
    uniVisible: !!($('cine-simp-uni') && $('cine-simp-uni').style.display !== 'none'),
    uniTexto: ($('cine-simp-uni')||{}).textContent || '',
    censoDespues: document.querySelectorAll('input[id], select[id], textarea[id]').length
  };
  return o;
})()
