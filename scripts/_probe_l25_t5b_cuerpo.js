/* Lote 25 — TAREA 5, el riesgo que la orden manda reportar: las filas de CERO decimales escriben
   un entero, y la Onda E y la Onda A alimentan cocientes que votan la funcion diastolica. Se mide
   el impacto en E/A y en E/e' y si alguno cruza un corte. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const sv = (id, v2) => { const e = g(id); if (e) { e.value = v2;
    e.dispatchEvent(new Event('input', { bubbles:true })); } };
  try {
    try { limpiarCampos(true); } catch (e) {}
    await esp(260);
    sv('peso','70'); sv('talla','170'); await esp(140);
    /* las filas de CERO decimales de los dos cajones */
    R.cero = (function () { const o = [];
      try {
        const _rev = (filas, etiq) => (filas || []).forEach(f => {
          const campo = f[3] || f[9] || null;
          if (!campo || f[1] == null) return;
          const d = _medDecDe(campo);
          if (d === 0) o.push({ g: etiq, rot: String(f[0]).slice(0,28), campo: campo,
                                par: _medAppCampo(campo) });
        });
        const E = _dopEstado();
        E.ao.vmaxAo = 4.26; E.ao.diam = 21.47; E.ao.vtiTsvi = 22.43; E.ao.vtiAo = 94.27;
        E.mit.ondaE = 86.47; E.mit.ondaA = 54.33; E.mit.vtiVmCw = 134.68;
        E.tri.vmaxIt = 3.17; E.pul.vmaxEp = 1.14; E.pul.diamTsvd = 18.63;
        const D = _d2Estado();
        D.vd.tapse = 15.96; D.vd.basal = 38.42; D.vi.ddvi = 49.63;
        _DOP_VALVULAS.forEach(V => _rev(_dopFilas(V.m), 'dop.' + V.m));
        _rev(_dopFilasSueltas(), 'dop.sueltas');
        Object.keys(_D2_FILAS_DE).forEach(m => _rev(_d2Filas(m), 'd2.' + m));
      } catch (e) {}
      return o; })();

    /* el impacto: los dos cocientes con el crudo y con el entero */
    const medir = (e0, a0) => {
      sv('onda_e', String(e0)); sv('onda_a', String(a0));
      sv('e_sep', '8'); sv('e_lat', '11');
      return new Promise(r => setTimeout(() => {
        let ea = null, ee = null;
        try { if (typeof calcDiastol === 'function') calcDiastol(); } catch (x) {}
        try { const n = g('ea_ratio'); ea = n ? n.value : null; } catch (x) {}
        try { const n = g('ee_prom'); ee = n ? n.value : null; } catch (x) {}
        /* y la conclusion de la diastolica, que es lo que de verdad importa */
        let concl = null;
        try { concl = (_diastResult && _diastResult.clave) ? _diastResult.clave : null; } catch (x) {}
        let txt0 = null;
        try { txt0 = (_diastResult && _diastResult.titulo) ? String(_diastResult.titulo).slice(0,60) : null; } catch (x) {}
        r({ ea: ea, ee: ee, clave: concl, titulo: txt0,
            eaCalc: (a0 > 0) ? Number((e0 / a0).toFixed(4)) : null,
            eeCalc: Number((e0 / 9.5).toFixed(4)) });
      }, 460));
    };
    R.crudo  = await medir(86.47, 54.33);
    R.entero = await medir(86, 54);
    R.delta = { ea: (R.crudo.eaCalc != null && R.entero.eaCalc != null)
                  ? Number((R.entero.eaCalc - R.crudo.eaCalc).toFixed(4)) : null,
                ee: Number((R.entero.eeCalc - R.crudo.eeCalc).toFixed(4)),
                mismaClave: R.crudo.clave === R.entero.clave,
                mismoTitulo: R.crudo.titulo === R.entero.titulo };
    /* el peor caso: un cociente justo en un corte. E/A corta en 0,8 y en 2,0 */
    R.bordes = (function () {
      const o = [];
      /* con A fija en 50, que E/A = 0,8 pide E = 40; el redondeo mueve E hasta +-0,5 */
      [[40.4, 50], [40.0, 50], [39.6, 50], [100.4, 50], [99.6, 50]].forEach(p => {
        const crudo = p[0] / p[1], ent = Math.round(p[0]) / p[1];
        o.push({ e: p[0], a: p[1], eaCrudo: Number(crudo.toFixed(4)),
                 eaEntero: Number(ent.toFixed(4)),
                 cruza08: (crudo < 0.8) !== (ent < 0.8),
                 cruza20: (crudo > 2.0) !== (ent > 2.0) });
      });
      return o; })();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
