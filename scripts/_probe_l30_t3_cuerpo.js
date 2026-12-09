/* Lote 30 - TAREA 3: la fila del anillo mitral, con el GESTO REAL.
   Aprieta el boton de la herramienta y el de la estructura, escribe el numero por el MISMO borde
   que el cuadro propio -- `_dopCorregirAplicar` -- y toca el circulo por `medCircTocar`, que es
   lo que carga el informe. SIN UN DATO DE NINGUN PACIENTE: los numeros son sembrados. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  try {
    const jpg = new Uint8Array([255, 216, 255, 217]);
    const REG = [{ fmt: 3, tipo: 3, ux: 4, uy: 7, dx: 0.003, dy: -2,
                   x0: 0, y0: 0, x1: 600, y1: 500, rx0: 0, ry0: 250, rvy: 0 }];
    const mk = n => ({ nombre: n, cuadros: 8,
      d: { frags: Array(8).fill(jpg), cols: 600, filas: 500, msCuadro: 40, regiones: REG } });
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    _cineAbrir([mk('IMG-x')]); await esp(500);
    const P = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(P + 'cine-medir').click();
    await esp(320);

    /* ── Doppler -> Mitral apretando los botones de verdad ── */
    const bV = g(P + 'cine-med-vel'); if (bV) bV.click(); else R.faltaVel = true;
    await esp(300);
    const bM = g(P + 'cine-est-mit'); if (bM) bM.click(); else R.faltaEstMit = true;
    await esp(320);
    R.modo = (function () { try { return _dopEstado().modo; } catch (e) { return 'ERR'; } })();

    const inventario = () => {
      const c = g('dop-cajon'); if (!c) return 'NONODO';
      const o = [];
      c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
        const tds = tr.querySelectorAll('td');
        if (tds.length < 3) return;
        const rot = lim(tds[0].textContent); if (!rot) return;
        o.push({ rot: rot, val: lim(tds[1].textContent),
                 medir: !!tr.querySelector('[data-dop-armar]'),
                 equis: !!tr.querySelector('[data-dop-borrar]'),
                 circ: !!tr.querySelector('[data-med-circ]') });
      });
      return o;
    };
    R.a_tabla = inventario();
    R.a_rots = (R.a_tabla === 'NONODO') ? 'NONODO' : R.a_tabla.map(f => f.rot);
    /* (A) la fila es LA ULTIMA de las de pantalla, que es la orden literal */
    R.a_ultima = (R.a_rots === 'NONODO') ? 'NONODO' : R.a_rots[R.a_rots.length - 1];
    /* y las filas de rescate no cuentan: la lista de arriba las trae detras de un separador */
    R.a_sueltasAlFinal = (function () {
      try { return _dopFilasSueltas().length; } catch (e) { return 'ERR'; }
    })();
    R.a_ultimaDeFilas = (function () {
      try { const F = _dopFilasPantalla('mit'); return String(F[F.length - 1][0]); }
      catch (e) { return 'ERR'; }
    })();

    /* (B) el par, el rotulo, la herramienta y la banda */
    R.b_par = {
      campo: (function () { try { return _medAppCampo('mit.diamAnillo'); } catch (e) { return 'ERR'; } })(),
      rot: (typeof _DOP_ROT !== 'undefined') ? _DOP_ROT['mit.diamAnillo'] : 'ERR',
      herr: (typeof _DOP_HERR !== 'undefined') ? (_DOP_HERR['mit.diamAnillo'] || null) : 'ERR',
      banda: (function () { try { return _dopBanda('mit.diamAnillo'); } catch (e) { return 'ERR'; } })(),
      existeEnEstado: (function () {
        try { return Object.prototype.hasOwnProperty.call(_dopEstado().mit, 'diamAnillo'); }
        catch (e) { return 'ERR'; }
      })(),
      campoDelInforme: !!g('diam_mit'),
      bandaDeLaApp: (function () { try { return _labRango('diam_mit'); } catch (e) { return 'ERR'; } })()
    };

    /* (C) ESCRIBIR A MANO por el mismo borde que el cuadro propio */
    try { _dopCorregirAplicar('mit.diamAnillo', '31,4'); } catch (e) { R.c_err = String(e.message); }
    await esp(280);
    R.c_estado = _dopEstado().mit.diamAnillo;
    R.c_fila = (inventario() || []).filter(f => f.rot.indexOf('Ø anillo mitral') === 0)[0] || null;

    /* (D) EL CIRCULO carga el informe, y es el UNICO camino */
    R.d_campoAntes = (g('diam_mit') || {}).value;
    try {
      const c = g('dop-cajon');
      const b = c ? c.querySelector('[data-med-circ="mit.diamAnillo"]') : null;
      if (!b) { R.d_sinBoton = true; } else { b.click(); }
    } catch (e) { R.d_err = String(e.message); }
    await esp(420);
    R.d_campoTras = (g('diam_mit') || {}).value;
    R.d_circ = (function () {
      try {
        const c = g('dop-cajon');
        const b = c ? c.querySelector('[data-med-circ="mit.diamAnillo"]') : null;
        return b ? { pressed: b.getAttribute('aria-pressed'), titulo: lim(b.getAttribute('title')) } : 'NOBOTON';
      } catch (e) { return 'ERR'; }
    })();

    /* (E) CONSUMIDOR: el campo alimenta `calcContIM`, o sea el Vol mitral por latido.
       Con el VTI mitral de entrada cargado, el volumen tiene que aparecer. */
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles: true })); } };
    sv('vtim', '13');
    await esp(420);
    R.e_volMitral = (g('vm_lat') || {}).value;
    /* y el esperado por el dueño de la app, sin reescribir la formula */
    R.e_esperado = (function () {
      try { return (Math.PI * ((31.4 / 20) ** 2) * 13).toFixed(1); } catch (e) { return 'ERR'; }
    })();

    /* (F) CONTROL NEGATIVO: la fila NO sale en las otras tres valvulas */
    R.f_otras = {};
    for (const est of ['tri', 'ao', 'pul']) {
      const b = g(P + 'cine-est-' + est); if (b) b.click(); else { R.f_otras[est] = 'FALTABTN'; continue; }
      await esp(300);
      const t = inventario();
      R.f_otras[est] = { modo: _dopEstado().modo,
        hayAnillo: (t === 'NONODO') ? 'NONODO' : t.filter(f => /anillo mitral/.test(f.rot)).map(f => f.rot) };
    }

    /* (G) y la ✕ la borra, sin tocar al Radio PISA */
    const bM2 = g(P + 'cine-est-mit'); if (bM2) bM2.click(); await esp(300);
    try { _dopCorregirAplicar('mit.pisa', '9,1'); } catch (e) {}
    await esp(200);
    const antesPisa = _dopEstado().mit.pisa;
    try { dopBorrar('mit.diamAnillo'); } catch (e) { R.g_err = String(e.message); }
    await esp(260);
    R.g_borrado = { anilloAntes: 31.4, anilloDespues: _dopEstado().mit.diamAnillo,
                    pisaAntes: antesPisa, pisaDespues: _dopEstado().mit.pisa };
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
