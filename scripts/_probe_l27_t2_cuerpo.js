/* Lote 27 - TAREA 2: el pie de la herramienta Area DICE LA VERDAD en cada columna.
   Las tres situaciones que la orden pide: A4C sola, A2C sola y dos vistas. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('A4C-x'), mk('A2C-x')]); await esp(460);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    /* la herramienta Area, y un area trazada para que la tabla y su pie se dibujen */
    const areaEn = (V) => _vCon(V, () => {
      try { if (_medHerr !== 'area') medHerramienta('area'); } catch (e) {}
      try { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; } catch (e) {}
      /* un contorno cerrado de la AI, por el almacen que la tabla lee */
      try {
        const pts = [{x:10,y:10},{x:90,y:10},{x:90,y:90},{x:10,y:90}];
        _medAreas.push(_medSello({ est:'ai', pts: pts, cm2: 20.25,
          clave: (typeof _medCuadroClave !== 'undefined') ? _medCuadroClave : null }));
      } catch (e) {}
    });
    const pieDe = (pfx) => {
      /* el pie vive en el panel guia de la medicion de ESA vista */
      const b = g(pfx + 'cine-med-barra');
      if (!b) return null;
      let o = null;
      b.querySelectorAll('div').forEach(d => { const t = lim(txt(d));
        if (t.indexOf('Medir no escribe nada en el informe') >= 0) o = t; });
      return o; };
    const vent = (V) => _vCon(V, () => {
      try { return (typeof _medVentDeVista === 'function') ? _medVentDeVista() : 'NOFN'; }
      catch (e) { return 'ERR'; } });
    /* ── (1) UNA sola vista, SIN ventana declarada: el texto de siempre ── */
    areaEn(_vistaA);
    try { _vCon(_vistaA, () => _medEstado()); } catch (e) { R.errRender = String(e.message); }
    await esp(400);
    R.denominador = { barraA: !!g(pA + 'cine-med-barra'),
                      pieExiste: !!pieDe(pA), areas: (function(){ try { return _vCon(_vistaA, () => _medAreas.length); } catch(e){ return 'ERR'; } })() };
    R.s1_sinDeclarar = { vent: vent(_vistaA), pie: pieDe(pA) };
    /* ── (2) la MISMA vista declarada A4C por el Simpson ── */
    _vCon(_vistaA, () => { try { _simpIniciar(); _simp.nombres[0] = 'a4c'; } catch (e) {} });
    try { _vCon(_vistaA, () => { if (_medHerr !== 'area') medHerramienta('area'); _medEstado(); }); } catch (e) {}
    await esp(380);
    R.s2_a4c = { vent: vent(_vistaA), pie: pieDe(pA) };
    /* ── (3) la MISMA vista declarada A2C ── */
    _vCon(_vistaA, () => { try { _simp.nombres[0] = 'a2c'; } catch (e) {} });
    try { _vCon(_vistaA, () => { if (_medHerr !== 'area') medHerramienta('area'); _medEstado(); }); } catch (e) {}
    await esp(380);
    R.s3_a2c = { vent: vent(_vistaA), pie: pieDe(pA) };
    /* ── (4) las DOS ventanas declaradas en la misma vista: no se puede afirmar ── */
    _vCon(_vistaA, () => { try { _simp.nombres[0] = 'a4c'; _simp.nombres[1] = 'a2c'; } catch (e) {} });
    try { _vCon(_vistaA, () => { if (_medHerr !== 'area') medHerramienta('area'); _medEstado(); }); } catch (e) {}
    await esp(380);
    R.s4_ambas = { vent: vent(_vistaA), pie: pieDe(pA) };
    /* ── (5) DOS VISTAS: la A declara A4C, la B declara A2C. Cada columna su texto ── */
    _vCon(_vistaA, () => { try { _simp.nombres[0] = 'a4c'; _simp.nombres[1] = null; } catch (e) {} });
    /* la vista B se abre por `vistaBAbrir`, que es lo que el boton «+ Vista» llama */
    try { if (!_vistaB && typeof vistaBAbrir === 'function') vistaBAbrir(); } catch (e) { R.errB = String(e.message); }
    await esp(620);
    /* y si el boton exige un segundo archivo elegido, se monta como lo hacen los casos maduros */
    try { if (!_vistaB && typeof _vNueva === 'function') {
      const cont = document.getElementById('cine-vistas') || document.getElementById('cine-ov');
      const VB = _vNueva('b-', 'B'); _vMontarPanel(cont, 'b-'); _vistaB = VB; _vCablear(VB);
      VB.datos = _vistaA.datos; _vActivarMedicion(VB);
    } } catch (e) { R.errB2 = String(e.message); }
    await esp(520);
    R.hayB = !!_vistaB;
    if (_vistaB) {
      const pB = _vistaB.pfx || '';
      _vCon(_vistaB, () => { try { if (!_medOn) { const m = g(pB + 'cine-medir'); if (m) m.click(); } } catch (e) {} });
      await esp(300);
      areaEn(_vistaB);
      _vCon(_vistaB, () => { try { _simpIniciar(); _simp.nombres[0] = 'a2c'; } catch (e) {} });
      try { _vCon(_vistaB, () => { if (_medHerr !== 'area') medHerramienta('area'); _medEstado(); }); } catch (e) {}
      try { _vCon(_vistaA, () => { if (_medHerr !== 'area') medHerramienta('area'); _medEstado(); }); } catch (e) {}
      await esp(460);
      R.s5_dosVistas = { A: { vent: vent(_vistaA), pie: pieDe(pA) },
                         B: { vent: vent(_vistaB), pie: pieDe(pB) } };
    }
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
