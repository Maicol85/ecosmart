/* Lote 30 - TAREA 2: las siete filas nuevas de la tricuspide, con el GESTO REAL.
   Aprieta el boton de la herramienta y el de la estructura, arma el destino por `dopArmar` y
   mete la medicion por `_dopCapturar`, que es el unico borde por donde entra un numero medido --
   asi la conversion a cm/s y la banda se ejercitan de verdad y no se dan por buenas.
   SIN UN DATO DE NINGUN PACIENTE: los numeros son sembrados. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  try {
    const jpg = new Uint8Array([255, 216, 255, 217]);
    /* La region ESPECTRAL del lote 29: eje X en segundos (ux 4) y eje Y en cm/s (uy 7), con la
       fila del cero en y0 + ry0 = 250. Sin ella `_medCalFalta` frena a `dopArmar` para las
       herramientas de dos ejes -- velocidad, VTI y THP -- y lo medido cae en las filas de
       rescate, que es lo que la primera version de esta sonda midio sin darse cuenta. */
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
    try { _vCon(_vistaA, () => { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; }); } catch (e) {}

    /* ── abrir Doppler -> Tricuspide apretando los botones de verdad ── */
    const bV = g(P + 'cine-med-vel'); if (bV) bV.click(); else R.faltaVel = true;
    await esp(300);
    const bT = g(P + 'cine-est-tri'); if (bT) bT.click(); else R.faltaEstTri = true;
    await esp(320);
    R.modo = (function () { try { return _dopEstado().modo; } catch (e) { return 'ERR'; } })();

    /* ── (A) el inventario de la tabla: rotulo, unidad y que botones ofrece cada fila ── */
    const inventario = (id) => {
      const c = g(id); if (!c) return 'NONODO';
      const o = [];
      c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
        const tds = tr.querySelectorAll('td');
        if (tds.length < 3) return;
        const rot = lim(tds[0].textContent);
        if (!rot) return;
        o.push({
          rot: rot,
          val: lim(tds[1].textContent),
          medir: !!tr.querySelector('[data-dop-armar]'),
          equis: !!tr.querySelector('[data-dop-borrar]'),
          corr: !!tr.querySelector('[data-dop-corr]'),
          circ: !!tr.querySelector('[data-med-circ]')
        });
      });
      return o;
    };
    R.a_tabla = inventario('dop-cajon');
    R.a_rots = (R.a_tabla === 'NONODO') ? 'NONODO' : R.a_tabla.map(f => f.rot);

    /* ── (B) el par de cada fila nueva con su campo del informe ── */
    const NUEVAS = ['tri.ondaE', 'tri.ondaA', 'tri.ePrimaLat', 'tri.vtiIt',
                    'tri.vc', 'tri.pisa', 'tri.vmaxAlias'];
    R.b_pares = {};
    NUEVAS.forEach(k => {
      R.b_pares[k] = {
        campo: (function () { try { return _medAppCampo(k); } catch (e) { return 'ERR'; } })(),
        rot: (typeof _DOP_ROT !== 'undefined') ? _DOP_ROT[k] : 'ERR',
        herr: (typeof _DOP_HERR !== 'undefined') ? (_DOP_HERR[k] || null) : 'ERR',
        cms: (typeof _DOP_VEL_CMS !== 'undefined') ? (_DOP_VEL_CMS[k] || null) : 'ERR',
        banda: (function () { try { return _dopBanda(k); } catch (e) { return 'ERR'; } })(),
        existeEnEstado: (function () {
          try { return Object.prototype.hasOwnProperty.call(_dopEstado().tri, k.split('.')[1]); }
          catch (e) { return 'ERR'; }
        })()
      };
    });

    /* ── (C) MEDIR DE VERDAD: armar por `dopArmar` y capturar por el borde ── */
    /* La herramienta de velocidad entrega SIEMPRE m/s; el campo del informe guarda cm/s. */
    R.c_medido = {};
    const medir = (campo, tipo, dato) => {
      try { dopArmar(campo); } catch (e) { return { ERROR: String(e.message) }; }
      const dest = _dopEstado().destino;
      try { _dopCapturar(tipo, dato); } catch (e) { return { ERROR: String(e.message) }; }
      return { destinoArmado: dest, estado: _dopEstado().tri[campo.split('.')[1]] };
    };
    R.c_medido.ondaE = medir('tri.ondaE', 'vel', { ms: 0.86, mmHg: 2.96 });
    R.c_medido.ondaA = medir('tri.ondaA', 'vel', { ms: 0.54, mmHg: 1.17 });
    R.c_medido.ePrimaLat = medir('tri.ePrimaLat', 'vel', { ms: -0.112, mmHg: 0.05 });
    R.c_medido.vtiIt = medir('tri.vtiIt', 'vti', { cm: 118.4, gradMedio: 33.1 });
    await esp(280);

    /* ── (D) ESCRIBIR A MANO las tres que no se miden, por el mismo borde que el cuadro ── */
    R.d_mano = {};
    ['tri.pisa', 'tri.vc', 'tri.vmaxAlias'].forEach(k => {
      const antes = _dopEstado().tri[k.split('.')[1]];
      try { _dopCorregirAplicar(k, k === 'tri.vmaxAlias' ? '41' : (k === 'tri.pisa' ? '7,5' : '6,2')); }
      catch (e) { R.d_mano[k] = { ERROR: String(e.message) }; return; }
      R.d_mano[k] = { antes: antes, despues: _dopEstado().tri[k.split('.')[1]] };
    });
    await esp(280);
    R.d_tabla = inventario('dop-cajon');

    /* ── (E) EL CIRCULO: lo que carga al informe es lo que la fila MUESTRA ── */
    R.e_circulo = {};
    const fila = (rot) => (R.d_tabla || []).filter(f => f.rot.indexOf(rot) === 0)[0] || null;
    NUEVAS.forEach(k => {
      const id = (function () { try { return _medAppCampo(k); } catch (e) { return null; } })();
      const dec = (function () { try { return _medDecDe(k); } catch (e) { return 'ERR'; } })();
      const est = _dopEstado().tri[k.split('.')[1]];
      let escrito = null;
      try { _medAppEscribir(k, est, dec); escrito = id ? (g(id) || {}).value : null; } catch (e) { escrito = 'ERR'; }
      R.e_circulo[k] = { campo: id, dec: dec, estado: est, campoTras: escrito };
    });
    await esp(320);
    R.e_tabla = inventario('dop-cajon');
    /* El estado del circulo: verde = la fila y el campo publican el mismo numero.
       /!\ SE LEE DEL DOM RENDERIZADO Y NO LLAMANDO A `_medCircEstado(k)` A SECAS: el valor del
       visor es su SEGUNDO argumento -- la fila le pasa su `f[1]` -- asi que sin el la funcion
       contesta siempre «solo-app» y la sonda publicaria un circulo rojo sobre un producto
       correcto. Es la trampa que la primera version de esta sonda pago. */
    R.e_estados = {};
    NUEVAS.forEach(k => {
      let visTxt = null;
      try {
        const f = (R.e_tabla || []).filter(x => x.rot.indexOf(_DOP_ROT[k]) === 0)[0];
        visTxt = f ? f.val.replace(/[^0-9.,\-]/g, '') : null;
      } catch (e) {}
      try {
        R.e_estados[k] = { porFuncion: _medCircEstado(k, visTxt == null ? null : parseFloat(visTxt)),
                           visTxt: visTxt };
      } catch (e) { R.e_estados[k] = 'ERR'; }
    });
    /* Y el color de verdad, tal como el medico lo ve: el `aria-pressed` que `_medCircHTML` escribe. */
    R.e_dom = {};
    try {
      const c = g('dop-cajon');
      (c ? c.querySelectorAll('[data-med-circ]') : []).forEach(b => {
        const k = b.getAttribute('data-med-circ');
        if (NUEVAS.indexOf(k) > -1)
          R.e_dom[k] = { pressed: b.getAttribute('aria-pressed'), titulo: lim(b.getAttribute('title')) };
      });
    } catch (e) { R.e_dom = 'ERR'; }

    /* ── (F) LA ✕ BORRA SOLO SU FILA ── */
    const antesVc = _dopEstado().tri.vc, antesPisa = _dopEstado().tri.pisa;
    try { dopBorrar('tri.vc'); } catch (e) { R.f_err = String(e.message); }
    await esp(240);
    R.f_borrado = { vcAntes: antesVc, vcDespues: _dopEstado().tri.vc,
                    pisaAntes: antesPisa, pisaDespues: _dopEstado().tri.pisa };

    /* ── (G) CONTROL NEGATIVO: ninguna fila nueva sale en las otras tres valvulas ── */
    R.g_otras = {};
    for (const est of ['mit', 'ao', 'pul']) {
      const b = g(P + 'cine-est-' + est); if (b) b.click(); else { R.g_otras[est] = 'FALTABTN'; continue; }
      await esp(300);
      const t = inventario('dop-cajon');
      R.g_otras[est] = {
        modo: _dopEstado().modo,
        hayTricNueva: (t === 'NONODO') ? 'NONODO'
          : t.filter(f => /tricusp|VTI IT|Radio PISA IT|Valiasing IT/.test(f.rot)).map(f => f.rot)
      };
    }

    /* ── (H) la banda: nada se le invento a ninguna de las siete ── */
    R.h_bandas = NUEVAS.map(k => [k, R.b_pares[k].banda]);
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
