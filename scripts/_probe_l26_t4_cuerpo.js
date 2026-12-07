/* Lote 26 - TAREA 4: la matriz (diametro de VCI en el informe si/no) x (colapso >50 / <50 / sin
   dato), con la PmAD y la PSAP del visor y del informe, y el GESTO REAL sobre el selector. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  const barra = pfx => lim(txt(g(pfx + 'cine-med-barra')));
  /* la fila de PSAP del visor, con su rotulo */
  const filaPSAP = () => { let o = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      const t = lim(txt(tr)); if (/^PSAP/.test(t)) o = t.slice(0, 60); });
    return o; };
  const filaPmAD = () => { let o = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      const t = lim(txt(tr)); if (/^PmAD/.test(t)) o = t.slice(0, 60); });
    return o; };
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
    _cineAbrir([mk('IT-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    /* el cajon Doppler, modo tricuspide. `dopModo` es un TOGGLE: se ASEGURA el modo. */
    try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
    await esp(220);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
    await esp(300);
    /* la Vmax IT: 3.5 m/s da gradiente 49 mmHg exacto */
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; } catch (e) {}
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(320);
    R.selectorVisible = !!document.querySelector('[data-dop-vcicol]');
    R.botones = Array.prototype.map.call(document.querySelectorAll('[data-dop-vcicol]'),
      b => b.getAttribute('data-dop-vcicol') + ':' + (b.className.indexOf('btn-primary') >= 0 ? 'ON' : 'off'));
    /* ══ EL GESTO REAL: tocar el selector con la VCI YA CARGADA EN EL INFORME ══ */
    sv('vci_diam','20');
    /* la MISMA Vmax IT en el informe: sin ella `calcPSAP` no tiene gradiente y las dos PSAP no
       se pueden comparar -el visor la mide y el informe la tipea-. */
    sv('vmax_it','3.5'); await esp(300);
    R.premisa = { antes: { vci_col: vv('vci_col'), pmad: vv('pmad'), psap_calc: vv('psap_calc'),
                           filaPSAP: filaPSAP(), filaPmAD: filaPmAD() } };
    const tocar = async (which) => {
      const b = Array.prototype.filter.call(document.querySelectorAll('[data-dop-vcicol]'),
        x => x.getAttribute('data-dop-vcicol') === which)[0];
      if (!b) return false;
      b.click(); await esp(520); return true;
    };
    const foto = () => ({ vci_col: vv('vci_col'), pmad: vv('pmad'), psap_calc: vv('psap_calc'),
      padPsapVisor: (function () { try { return _dopDerivados().padPsap; } catch (e) { return 'ERR'; } })(),
      fuente: (function () { try { return _dopDerivados().padPsapFuente; } catch (e) { return 'ERR'; } })(),
      psapVisor: (function () { try { return _dopDerivados().psap; } catch (e) { return 'ERR'; } })(),
      gradIt: (function () { try { return _dopDerivados().gradIt; } catch (e) { return 'ERR'; } })(),
      filaPSAP: filaPSAP(), filaPmAD: filaPmAD(),
      selector: Array.prototype.map.call(document.querySelectorAll('[data-dop-vcicol]'),
        b => b.getAttribute('data-dop-vcicol') + ':' + (b.className.indexOf('btn-primary') >= 0 ? 'ON' : 'off')) });
    /* TRES veces, como la captura (c) pide */
    await tocar('>50'); R.g1 = foto();
    await tocar('<50'); R.g2 = foto();
    await tocar('<50'); R.g3 = foto();   /* el mismo otra vez: lo QUITA */
    /* ══ LA MATRIZ: diametro en el informe SI / NO x colapso >50 / <50 / sin dato ══ */
    const celda = async (diamApp, col) => {
      /* el colapso se pone por el GESTO del visor, que es lo que esta tarea cambia */
      const act = _dopVciCol();
      if (act !== col) {
        if (act != null) await tocar(act);        /* apagar el que esta */
        if (col != null) await tocar(col);
      }
      if (diamApp) { sv('vci_diam','20'); } else { sv('vci_diam',''); }
      await esp(420);
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await esp(300);
      const f = foto();
      return { vci_col: f.vci_col, pmadApp: f.pmad, psapApp: f.psap_calc,
               pmadVisor: f.padPsapVisor, fuente: f.fuente, psapVisor: f.psapVisor,
               rotuloPSAP: f.filaPSAP, rotuloPmAD: f.filaPmAD };
    };
    R.matriz = {};
    for (const d of [true, false]) {
      for (const c of ['>50', '<50', null]) {
        /* el diametro del VISOR: en la fila de abajo se siembra para que exista el camino
           «provisoria» del lote 25 (punto d de la orden) */
        try { const E = _dopEstado(); E.tri.vciDiam = d ? null : 20; } catch (e) {}
        R.matriz[(d ? 'informe' : 'solovisor') + '|' + String(c)] = await celda(d, c);
      }
    }
    /* el campo `pmad` sigue de SOLO LECTURA (punto f) */
    R.pmadSoloLectura = (function () { const e = g('pmad');
      return e ? { readOnly: !!e.readOnly, disabled: !!e.disabled, tag: e.tagName } : null; })();
    /* CONTROL NEGATIVO: con «(no se visualiza VCI)» marcada el gesto NO escribe */
    sv('vci_diam','20'); await esp(200);
    if (_dopVciCol() == null) await tocar('>50');
    const antesNoVis = { vci_col: vv('vci_col') };
    try { vciNoVisGesto(); } catch (e) {}
    await esp(360);
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(260);
    const okTocar = await tocar('<50');
    /* /!\ LA ASERCION ES «NO QUEDO EN <50» Y NO «QUEDO VACIO»: la propia casilla vacia el campo
       y lo guarda en `dataset.vciprev`, asi que un vacio no distingue el efecto del gesto del
       efecto de la casilla. */
    R.noVisualiza = { antes: antesNoVis, pudoTocar: okTocar,
      disabled: (function () { const e = g('vci_col'); return e ? !!e.disabled : null; })(),
      despues: vv('vci_col') };
    try { vciNoVisGesto(); } catch (e) {}
    await esp(300);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.PILA = String(e && e.stack||'').slice(0,300); }
  return R;
})()
