/* TAREA 0 - PRE-CHEQUEO del lote 16. Define window.__L16T0 y MIDE D1, D2 y D3. */
(() => {
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const mkJpeg = (col) => {
    const c = document.createElement('canvas'); c.width = 600; c.height = 500;
    const g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 600, 500);
    const b64 = c.toDataURL('image/jpeg').split(',')[1];
    const bin = atob(b64); const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  };
  /* una region 2D medible: los dos ejes en cm */
  const reg2D = { tipo: 1, x0: 20, y0: 20, x1: 580, y1: 480, ux: 3, uy: 3, dx: 0.05, dy: 0.05,
                  rx0: 20, ry0: 20, rvx: 0, rvy: 0 };
  /* una region espectral SIN escala de velocidad: el eje del tiempo SI y el vertical SIN UNIDAD
     (0 = none en (0018,6024)). Con `uy` en CM seria un MODO M y ahi `_medVelBloqueadaM` bloquea
     la herramienta Velocidad a proposito -el eje vertical es distancia-, asi que el fixture no
     reproduciria el caso del medico: el suyo es un Doppler espectral cuya escala el archivo no
     declara, que es lo que lo obliga a calibrar a mano. */
  const regDopSinVel = { tipo: 2, x0: 10, y0: 30, x1: 590, y1: 470, ux: 4, uy: 0,
                         dx: 0.002, dy: 0.05, rx0: 10, ry0: 200, rvx: 0, rvy: 0 };
  /* una region espectral CON escala de velocidad declarada */
  const regDopConVel = { tipo: 2, x0: 10, y0: 30, x1: 590, y1: 470, ux: 4, uy: 7,
                         dx: 0.002, dy: -0.9425, rx0: 10, ry0: 200, rvx: 0, rvy: 0 };
  const mkLoop = (nombre, regiones, n) => {
    const jpeg = mkJpeg('#204060');
    return { nombre: nombre, cuadros: (n || 8),
             d: { frags: new Array(n || 8).fill(jpeg), cols: 600, filas: 500, msCuadro: 40,
                  regiones: regiones } };
  };
  const limpio = () => {
    try { limpiarCampos(true); } catch (e) {}
    try { localStorage.setItem('cfg-guardar-imagenes', '0'); } catch (e) {}
  };
  /* el estado que `_medCalFalta` LEE, visto desde cada vista */
  const verEstado = () => {
    const una = V => {
      try {
        return {
          rot: V.rot, pfx: V.pfx,
          calibVel: !!V.medCalibVel,
          nRegs: (V.datos && V.datos.loops[V.datos.i] && V.datos.loops[V.datos.i].d.regiones || []).length,
          regsVel: ((V.datos && V.datos.loops[V.datos.i] && V.datos.loops[V.datos.i].d.regiones) || [])
                     .filter(_dcmImgRegionVelocidad).length,
          regsTiempo: ((V.datos && V.datos.loops[V.datos.i] && V.datos.loops[V.datos.i].d.regiones) || [])
                     .filter(_dcmImgRegionTiempo).length,
          herr: V.medHerr, nombre: (V.datos && V.datos.loops[V.datos.i] || {}).nombre || null
        };
      } catch (e) { return { err: String(e && e.message || e) }; }
    };
    return { activa: _V.rot, vistas: _vTodas().map(una) };
  };
  const cartelAbierto = () => {
    const ov = document.getElementById('med-cal-ov');
    if (!ov) return null;
    const t = document.getElementById('med-cal-tit');
    const ps = Array.from(ov.querySelectorAll('p')).map(p => p.textContent);
    return { tit: t ? t.textContent : null, primerParrafo: ps[0] || null,
             hayCalibrarAhora: !!document.getElementById('med-cal-ahora') };
  };
  const cerrarCartel = () => { const ov = document.getElementById('med-cal-ov');
    if (ov) { const ok = document.getElementById('med-cal-ok'); if (ok) ok.click(); }
    return !document.getElementById('med-cal-ov'); };

  window.__L16T0 = {
    /* ── D1 · escena 1: UNA vista, Doppler sin escala, calibrada a mano ── */
    d1Una: async () => {
      const R = { err: [] };
      try {
        limpio();
        _cineAbrir([mkLoop('dop.dcm', [regDopSinVel])]);
        await esperar(320);
        if (!_medOn) medToggle();
        await esperar(140);
        R.antesDeCalibrar = { falta: !!_medCalFalta('vel'), eje: (_medCalFalta('vel') || {}).eje };
        /* calibracion manual de velocidad por el MISMO calculo que `_medVelClic` */
        _medCalibVel = _medCalVelDos(300, 0, 200, 100);
        await esperar(60);
        R.calibVel = _medCalibVel ? { cmsPorPx: _medCalibVel.cmsPorPx, y0: _medCalibVel.y0 } : null;
        R.estado = verEstado();
        R.faltaVelTrasCalibrar = !!_medCalFalta('vel');
        R.faltaVtiTrasCalibrar = !!_medCalFalta('vti');
        R.ejeVti = (_medCalFalta('vti') || {}).eje || null;
        /* el gesto real: «Medir» en la fila de Vmax VAo */
        dopArmar('ao.vmax');
        await esperar(220);
        R.cartelVmax = cartelAbierto();
        R.cerro = cerrarCartel();
        R.herrTrasArmar = _medHerr;
        R.destinoTrasArmar = (_dopEstado() || {}).destino || null;
      } catch (e) { R.err.push('d1Una: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── D1 · escena 2: DOS vistas, A = 2D sin velocidad, B = Doppler calibrada ── */
    d1Dos: async (forzarB) => {
      const R = { err: [] };
      try {
        limpio();
        _cineAbrir([mkLoop('dosd.dcm', [reg2D])]);
        await esperar(320);
        if (!_medOn) medToggle();
        await esperar(140);
        /* ⚠️ LA ESCENA SE DECLARA Y NO SE HEREDA: la vista A es un 2D y el medico mide
           DISTANCIAS ahi. Sin esta linea, A se quedaba con la herramienta 'vel' que le dejo la
           escena anterior -las dos vistas viven en la MISMA pagina- y entonces las dos eran
           dueñas posibles del cajon Doppler: el desempate caia en la activa y la medicion decia
           que el arreglo no andaba sobre una escena que no era la del medico. */
        medHerramienta('dist');
        await esperar(140);
        /* la vista B, con el Doppler */
        /* la B se monta con el mismo cableado real que usa `vistaBAbrir`, sin su selector:
           ese selector pide un estudio GUARDADO y la sonda no lo tiene (P11-f). */
        const cont = document.getElementById('cine-paneles');
        const VB = _vNueva('b-', 'B');
        _vMontarPanel(cont, 'b-');
        _vistaB = VB; _vCablear(VB);
        _vCon(VB, () => { VB.datos = { loops: [ mkLoop('dopB.dcm', [regDopSinVel]) ], i: 0, cuadro: 0, timer: null }; });
        _vActivarMedicion(VB);
        await esperar(300);
        R.hayB = !!_vistaB;
        if (_vistaB) {
          _vCon(_vistaB, () => { if (!_medOn) medToggle(); });
          await esperar(160);
          /* la herramienta de velocidad, elegida en la B */
          _vCon(_vistaB, () => { medHerramienta('vel'); });
          await esperar(120);
          /* calibrada A MANO en la B */
          _vCon(_vistaB, () => { _medCalibVel = _medCalVelDos(300, 0, 200, 100); });
          await esperar(80);
        }
        if (forzarB && _vistaB) _V = _vistaB;
        /* DENOMINADOR: el cajon Doppler tiene que estar DIBUJADO y en la ranura de la B.
           `_vSlotSync` corre dentro de `_dopRender`, asi que se lo llama antes de medir. */
        try { _dopRender(); } catch (e) { R.err.push('dopRender: ' + e.message); }
        await esperar(200);
        R.panelesVisibles = _vTodas().map(V => {
          const el = document.getElementById((V.pfx || '') + 'cine-panel');
          return V.rot + '=' + (el ? (el.offsetParent !== null) : 'sin-panel');
        }).join(' ');
        R.gruposDeVista = _vTodas().map(V => V.rot + '=' + V.medGrupo).join(' ');
        /* el nodo que `_vSlotSync` MUDA es el envoltorio `cine-dop-slot`, no `#dop-cajon` */
        R.ranuraAntesDeArmar = (() => { const c = document.getElementById('cine-dop-slot');
          return c && c.parentElement ? (c.parentElement.id || '(sin id)') : null; })();
        R.padreDelCajon = (() => { const c = document.getElementById('dop-cajon');
          return c && c.parentElement ? (c.parentElement.id || '(sin id)') : null; })();
        R.vistaDelCajon = (typeof _medVistaDelCajon === 'function')
          ? (_medVistaDelCajon('cine-dop-slot') || {}).rot : '(no existe)';
        R.estado = verEstado();
        R.faltaSegunAmbiente = !!_medCalFalta('vel');
        R.faltaEnB = _vistaB ? !!_vCon(_vistaB, () => _medCalFalta('vel')) : null;
        R.faltaEnA = !!_vCon(_vistaA, () => _medCalFalta('vel'));
        dopArmar('ao.vmax');
        await esperar(220);
        R.cartelVmax = cartelAbierto();
        R.cerro = cerrarCartel();
        R.herrA = _vistaA.medHerr;
        R.herrB = _vistaB ? _vistaB.medHerr : null;
        R.destinoTrasArmar = (_dopEstado() || {}).destino || null;
        R.ranuraTrasArmar = (() => { const c = document.getElementById('cine-dop-slot');
          return c && c.parentElement ? (c.parentElement.id || '(sin id)') : null; })();
        R.ranuraDelCajon = (() => { const c = document.getElementById('dop-cajon');
          return c && c.parentElement ? (c.parentElement.id || '(sin id)') : null; })();
      } catch (e) { R.err.push('d1Dos: ' + String(e && e.message || e)); }
      if (_vistaB) _V = _vistaA;
      return R;
    },
    /* ── D1 · CONTROLES: cuando de verdad falta la escala, el cartel SI sale ── */
    d1Control: async (conTiempo, calibrar, herrFila) => {
      const R = { err: [] };
      try {
        limpio();
        if (_vistaB) { try { vistaBCerrar(); } catch (e) {} }
        _cineAbrir([mkLoop('ctrlA.dcm', [reg2D])]);
        await esperar(320);
        if (!_medOn) medToggle();
        await esperar(140);
        medHerramienta('dist');
        await esperar(140);
        const cont = document.getElementById('cine-paneles');
        const VB = _vNueva('b-', 'B');
        _vMontarPanel(cont, 'b-');
        _vistaB = VB; _vCablear(VB);
        const regB = conTiempo ? regDopSinVel
          : { tipo: 2, x0: 10, y0: 30, x1: 590, y1: 470, ux: 0, uy: 0,
              dx: 0.002, dy: 0.05, rx0: 10, ry0: 200, rvx: 0, rvy: 0 };
        _vCon(VB, () => { VB.datos = { loops: [ mkLoop('ctrlB.dcm', [regB]) ], i: 0, cuadro: 0, timer: null }; });
        _vActivarMedicion(VB);
        await esperar(280);
        _vCon(VB, () => { if (!_medOn) medToggle(); medHerramienta('vel'); });
        await esperar(160);
        if (calibrar) { _vCon(VB, () => { _medCalibVel = _medCalVelDos(300, 0, 200, 100); }); await esperar(80); }
        try { _dopRender(); } catch (e) {}
        await esperar(200);
        R.ranura = (() => { const c = document.getElementById('cine-dop-slot');
          return c && c.parentElement ? (c.parentElement.id || '(sin id)') : null; })();
        R.vistaDelCajon = (_medVistaDelCajon('cine-dop-slot') || {}).rot;
        R.calibVelB = !!VB.medCalibVel;
        dopArmar(herrFila);
        await esperar(240);
        R.cartel = cartelAbierto();
        R.cerro = cerrarCartel();
        R.destino = (_dopEstado() || {}).destino || null;
        R.herrB = VB.medHerr;
        /* el aviso de arriba, por vista */
        R.avisoA = (() => { const e = document.getElementById('cine-cal-nota');
          return e ? { txt: e.textContent, visible: e.style.display !== 'none' } : null; })();
        R.avisoB = (() => { const e = document.getElementById('b-cine-cal-nota');
          return e ? { txt: e.textContent, visible: e.style.display !== 'none' } : null; })();
      } catch (e) { R.err.push('d1Control: ' + String(e && e.message || e)); }
      if (_vistaB) _V = _vistaA;
      return R;
    },
    /* ── D2 · las marcas quedan dibujadas al reproducir ── */
    d2: async () => {
      const R = { err: [] };
      try {
        limpio();
        _cineAbrir([mkLoop('play.dcm', [reg2D], 12)]);
        await esperar(340);
        if (!_medOn) medToggle();
        await esperar(140);
        medHerramienta('dist');
        await esperar(120);
        /* una distancia en el cuadro 0, por el camino real del arrastre de dos clics */
        const cv = _medEl('cine-med');
        R.cuadroInicial = _cineDatos.cuadro;
        _medLineas.push(_medSello({ ax: 100, ay: 100, bx: 300, by: 100, mm: 100.0 }));
        _medPintar();
        R.tintaCuadro0 = __L16T0.tinta();
        R.nLineas0 = _medLineas.length;
        /* ARRANCA la reproduccion */
        cineToggle();
        await esperar(300);
        R.corriendo = !!(_V.datos && _V.datos.timer);
        R.cuadroEnMarcha = _cineDatos.cuadro;
        R.tintaEnMarcha = __L16T0.tinta();
        R.nLineasEnMarcha = _medLineas.length;
        R.pendiente = !!_V.medCuadroPend;
        /* PAUSA */
        cineToggle();
        await esperar(260);
        R.corriendoTrasPausa = !!(_V.datos && _V.datos.timer);
        R.cuadroTrasPausa = _cineDatos.cuadro;
        R.tintaTrasPausa = __L16T0.tinta();
        R.nLineasTrasPausa = _medLineas.length;
        /* y volviendo a su cuadro */
        await cineIr(R.cuadroInicial);
        await esperar(220);
        R.tintaDeVueltaEnSuCuadro = __L16T0.tinta();
        R.nLineasDeVuelta = _medLineas.length;
      } catch (e) { R.err.push('d2: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── D2b · la LINEA DE CALIBRACION se queda visible al reproducir (supuesto declarado) ── */
    d2Calib: async () => {
      const R = { err: [] };
      try {
        limpio();
        if (_vistaB) { try { vistaBCerrar(); } catch (e) {} }
        /* sin regiones: ahi la escala la pone el medico a mano y queda una linea de calibracion */
        _cineAbrir([mkLoop('cal.dcm', [], 12)]);
        await esperar(340);
        if (!_medOn) medToggle();
        await esperar(160);
        medHerramienta('dist');
        await esperar(120);
        /* la regla de calibracion y una distancia medida, las dos en el cuadro 0 */
        _medLineas.push(_medSello({ ax: 60, ay: 60, bx: 60, by: 460, mm: 50.0, calibracion: true }));
        _medCalib = { mmPorPx: 50 / 400 };
        _medLineas.push(_medSello({ ax: 120, ay: 300, bx: 420, by: 300, mm: 37.5 }));
        _medPintar();
        R.quieto = __L16T0.rotulos();
        cineToggle();
        await esperar(300);
        R.corriendo = !!(_V.datos && _V.datos.timer);
        R.cuadroEnMarcha = _cineDatos.cuadro;
        R.enMarcha = __L16T0.rotulos();
        R.tintaEnMarcha = __L16T0.tinta();
        cineToggle();
        await esperar(260);
        await cineIr(0);
        await esperar(220);
        R.trasPausaEnSuCuadro = __L16T0.rotulos();
      } catch (e) { R.err.push('d2Calib: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── D2c · dos vistas: la que corre esconde, la quieta muestra ── */
    d2DosVistas: async () => {
      const R = { err: [] };
      try {
        limpio();
        if (_vistaB) { try { vistaBCerrar(); } catch (e) {} }
        _cineAbrir([mkLoop('corre.dcm', [reg2D], 12)]);
        await esperar(340);
        if (!_medOn) medToggle();
        await esperar(140);
        medHerramienta('dist');
        await esperar(120);
        _medLineas.push(_medSello({ ax: 100, ay: 100, bx: 300, by: 100, mm: 100.0 }));
        const cont = document.getElementById('cine-paneles');
        const VB = _vNueva('b-', 'B');
        _vMontarPanel(cont, 'b-');
        _vistaB = VB; _vCablear(VB);
        _vCon(VB, () => { VB.datos = { loops: [ mkLoop('quieta.dcm', [reg2D], 12) ], i: 0, cuadro: 0, timer: null }; });
        _vActivarMedicion(VB);
        await esperar(300);
        _vCon(VB, () => { if (!_medOn) medToggle(); medHerramienta('dist');
                          _medLineas.push(_medSello({ ax: 140, ay: 320, bx: 440, by: 320, mm: 55.5 })); });
        await esperar(200);
        /* arranca SOLO la A */
        _vCon(_vistaA, () => { cineToggle(); });
        await esperar(300);
        R.corriendoA = _medVideoCorriendo(_vistaA);
        R.corriendoB = _medVideoCorriendo(_vistaB);
        R.rotulosA = _vCon(_vistaA, () => __L16T0.rotulos());
        R.rotulosB = _vCon(_vistaB, () => __L16T0.rotulos());
        _vCon(_vistaA, () => { cineToggle(); });
        await esperar(260);
        R.corriendoATrasPausa = _medVideoCorriendo(_vistaA);
      } catch (e) { R.err.push('d2DosVistas: ' + String(e && e.message || e)); }
      if (_vistaB) _V = _vistaA;
      return R;
    },
    /* ── D3 · el area del VD: la diastole sigue dibujada en la sistole ── */
    d3: async () => {
      const R = { err: [] };
      try {
        limpio();
        _cineAbrir([mkLoop('vd.dcm', [reg2D], 12)]);
        await esperar(340);
        if (!_medOn) medToggle();
        await esperar(140);
        medHerramienta('area');
        await esperar(120);
        R.estructuras = _MED_EST_AREA.map(x => x.m + '=' + x.rot);
        /* ⚠️ EL AREA SE TRAZA POR SU CAMINO REAL -`_medTrazo` + `_medAreaUp`-, que es el mismo que
           usa la suite: empujarla a mano con `_medAreas.push` saltea justo la linea que guarda el
           cuadro, asi que la medicion diria que el arreglo no anda. */
        const trazarArea = (est, x0, y0a, lado) => {
          _medAreaEst = est;
          const pts = [];
          for (let i = 0; i <= 12; i++) pts.push({ x: x0 + lado * Math.cos(i / 12 * 6.2832),
                                                   y: y0a + lado * Math.sin(i / 12 * 6.2832) });
          _medTrazo = pts;
          _medAreaUp();
        };
        /* la diastole en el cuadro 0 */
        trazarArea(_MED_EST_VD_D, 300, 250, 90);
        R.areaTieneCuadro = Object.keys(_medAreas[0]).indexOf('cuadro') >= 0;
        R.clavesDelArea = Object.keys(_medAreas[0]).join(',');
        R.rotuloDibujadoCuadro0 = __L16T0.rotulos();
        /* a la sistole: otro cuadro */
        await cineIr(5);
        await esperar(260);
        R.cuadroAhora = _cineDatos.cuadro;
        R.nAreasEnSistole = _medAreas.length;
        R.rotuloDibujadoEnSistole = __L16T0.rotulos();
        /* y se traza la sistole, en el cuadro 5 */
        trazarArea(_MED_EST_VD_S, 300, 250, 70);
        R.nAreasConLasDos = _medAreas.length;
        R.cm2 = _medAreas.map(a => (a.cm2 || 0).toFixed(2) + '/' + a.est + '@' + a.cuadro).join(' ');
        R.rotulosConLasDos = __L16T0.rotulos();
        /* de vuelta al cuadro de la diastole: tiene que reaparecer ELLA y no la sistole */
        await cineIr(0);
        await esperar(260);
        R.rotulosDeVueltaEnDiastole = __L16T0.rotulos();
        R.nAreasDeVuelta = _medAreas.length;
        R.fac = (() => { try { return _medFacVD(20, 12); } catch (e) { return null; } })();
      } catch (e) { R.err.push('d3: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── herramientas de medicion del dibujo ── */
    tinta: () => {
      try {
        const cv = _medEl('cine-med'); if (!cv) return null;
        const g = cv.getContext('2d');
        const d = g.getImageData(0, 0, cv.width, cv.height).data;
        let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 10) n++;
        return n;
      } catch (e) { return null; }
    },
    /* los rotulos que `_medPintar` escribe, interceptando fillText */
    rotulos: () => {
      try {
        const cv = _medEl('cine-med'); if (!cv) return null;
        const g = cv.getContext('2d');
        const orig = g.fillText.bind(g); const vistos = [];
        g.fillText = function (t) { vistos.push(String(t)); return orig.apply(g, arguments); };
        try { _medPintar(); } finally { g.fillText = orig; }
        return vistos;
      } catch (e) { return ['ERR ' + String(e && e.message || e)]; }
    },
    /* el censo de controles con id del documento */
    censoIds: () => document.querySelectorAll('input[id],select[id],textarea[id]').length
  };
})();
