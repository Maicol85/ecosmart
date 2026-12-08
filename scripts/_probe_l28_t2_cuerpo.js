/* Lote 28 - TAREA 2: QUE TABLA SE VE CON CADA BOTON. Reproduce los cuatro defectos del medico
   ANTES de tocar nada. Los valores se siembran por los dueños de cada cajon -lo que el defecto
   decide es la VISIBILIDAD, no la medicion- y los botones de herramienta y estructura se
   APRIETAN de verdad, que es lo que la orden pone en juego. Sin un dato de ningun paciente. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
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
    _cineAbrir([mk('IMG-x')]); await esp(500);
    const P = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(P + 'cine-medir').click();
    await esp(320);
    try { _vCon(_vistaA, () => { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; }); } catch (e) {}

    /* ── siembra por los dueños: una distancia 2D de VCI, una de AORTA, y Doppler de tricuspide ── */
    try { _d2Poner('vci.vci', 10); } catch (e) { R.errVci = String(e.message); }
    try { _d2Poner('ao.sinusal', 34); } catch (e) { R.errAo = String(e.message); }
    try { _dopPoner('tri.vmaxIt', 3.5); } catch (e) { R.errTri = String(e.message); }
    try { _d2Poner('ai.dap', 22); } catch (e) { R.errDap = String(e.message); }
    await esp(220);
    R.sembrado = {
      vci: (function(){ try { return _d2Valor('vci.vci'); } catch(e){ return 'ERR'; } })(),
      aoSin: (function(){ try { return _d2Valor('ao.sinusal'); } catch(e){ return 'ERR'; } })(),
      dap: (function(){ try { return _d2Valor('ai.dap'); } catch(e){ return 'ERR'; } })(),
      vmaxIt: (function(){ try { return _dopEstado().tri.vmaxIt; } catch(e){ return 'ERR'; } })(),
      d2HayValores: (function(){ try { return _d2HayValores(); } catch(e){ return 'ERR'; } })(),
      dopHayValores: (function(){ try { return _dopHayValores(); } catch(e){ return 'ERR'; } })()
    };

    /* ── lector de estado: que cajon se ve y con que filas ── */
    const rots = (id) => { const c = g(id); if (!c) return null;
      const o = []; c.querySelectorAll('table.med-tabla tbody tr td:first-child').forEach(td => {
        const t = lim(td.textContent); if (t) o.push(t); });
      return o; };
    const vis = (id) => { const c = g(id); if (!c) return 'NONODO';
      return (c.style.display !== 'none' && c.offsetParent !== null) ? 'SI' : 'NO'; };
    const leer = () => ({
      herr: (function(){ try { return _vCon(_vistaA, () => _medHerr); } catch(e){ return 'ERR'; } })(),
      grupo: (function(){ try { return _vCon(_vistaA, () => _medGrupoAbierto()); } catch(e){ return 'ERR'; } })(),
      d2Modo: (function(){ try { return _d2Estado().modo; } catch(e){ return 'ERR'; } })(),
      dopModo: (function(){ try { return _dopEstado().modo; } catch(e){ return 'ERR'; } })(),
      d2Visible: (function(){ try { return _d2Visible(); } catch(e){ return 'ERR'; } })(),
      dopVisible: (function(){ try { return _dopVisible(); } catch(e){ return 'ERR'; } })(),
      cajon2D: vis('d2-cajon'), cajonDop: vis('dop-cajon'),
      filas2D: rots('d2-cajon'), filasDop: rots('dop-cajon'),
      colapsoBtns: (function(){ try { const c = g('dop-cajon');
        return c ? c.querySelectorAll('[data-dop-vcicol]').length : 'NONODO'; } catch(e){ return 'ERR'; } })()
    });
    /* aprieta el boton REAL de la herramienta, y el de la estructura cuando se pide */
    const tocar = async (idHerr, idEst) => {
      const b = g(P + idHerr); if (b) b.click(); else R['faltaBtn_' + idHerr] = true;
      await esp(300);
      if (idEst) { const e2 = g(P + idEst); if (e2) e2.click(); else R['faltaEst_' + idEst] = true; await esp(300); }
      return leer();
    };

    /* ── (1) Doppler -> Tricuspide: el estado de partida del medico ── */
    R.a_dopTri = await tocar('cine-med-vel', 'cine-est-tri');
    /* ── (2) y ahora Distancia -> VCI: que arrastra ── */
    R.b_distVci = await tocar('cine-med-dist', 'cine-est-vci');
    /* ── (3) Area: la tabla 2D queda pegada debajo? ── */
    R.c_area = await tocar('cine-med-area', null);
    /* ── (4) Volumen AI ── */
    R.d_aivol = await tocar('cine-med-aiv', null);
    /* ── (5) Simpson ── */
    R.e_simpson = await tocar('cine-med-simp', null);
    /* ── (6) Doppler -> Pulmonar con Velocidad: aparece la fila VCI abajo? ── */
    R.f_velPul = await tocar('cine-med-vel', 'cine-est-pul');
    /* ── (7) Tiempo sobre la tricuspide: salen los botones de colapso? ── */
    R.g_tiempoTri = await tocar('cine-med-t', 'cine-est-tri');
    /* ── (8) Distancia -> Aorta y de vuelta a Area: la de Aorta queda? ── */
    R.h_distAo = await tocar('cine-med-dist', 'cine-est-ao');
    R.i_areaTrasAo = await tocar('cine-med-area', null);
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
