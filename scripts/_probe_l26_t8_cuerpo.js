/* Lote 26 - TAREA 8: el modo M mide SOLO la vertical. Region de modo M sintetica -con los mismos
   atributos que declara el estandar- mas una 2D y una de Doppler espectral, y el GESTO REAL. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    /* TRES regiones. Las unidades son las del estandar: cm = 3, seconds = 4, cm/sec = 7.
       - 2D arriba: los dos ejes en cm.
       - modo M en el medio: X = segundos, Y = cm. Spatial Format 2 = M-Mode.
       - Doppler espectral abajo: X = segundos, Y = cm/s. Spatial Format 3 = Spectral. */
    const REG = [
      { fmt:1, tipo:1, ux:3, uy:3, dx:0.05,  dy:0.05,  x0:0, y0:0,   x1:600, y1:200 },
      { fmt:2, tipo:1, ux:4, uy:3, dx:0.004, dy:0.03,  x0:0, y0:210, x1:600, y1:360 },
      { fmt:3, tipo:3, ux:4, uy:7, dx:0.004, dy:-1.25, x0:0, y0:370, x1:600, y1:500,
        rx0:0, ry0:60 }
    ];
    const mk = n => ({ nombre:n, cuadros:1,
      d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('MODOM-fix')]); await esp(460);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(320);

    /* ══ (0) EL PREDICADO, contra el estandar ══ */
    R.predicado = REG.map((r, i) => ({ i:i, fmt:r.fmt, ux:r.ux, uy:r.uy,
      modoM: _dcmImgRegionModoM(r),
      medible2D: _dcmImgRegionMedible(r),
      velocidad: _dcmImgRegionVelocidad(r),
      tiempo: _dcmImgRegionTiempo(r) }));
    /* un Spectral declarado con unidades de modo M: NO es modo M */
    R.spectralNoEsM = _dcmImgRegionModoM({ fmt:3, ux:4, uy:3, dx:0.004, dy:0.03 });
    /* y sin el atributo declarado, la firma de las unidades manda */
    R.sinFmtEsM = _dcmImgRegionModoM({ ux:4, uy:3, dx:0.004, dy:0.03 });

    /* ══ (1) LA ESCALA EN CADA ZONA ══ */
    const esc = (x, y) => { try { const e = _medEscalaEn({ x:x, y:y });
      return { ok:e.ok, soloVertical:!!e.soloVertical, mmPorPx:e.mmPorPx,
               mmPorPxY:e.mmPorPxY, fuente:e.fuente, motivo:(e.motivo||'').slice(0,90) };
      } catch (e) { return { ERR:e.message }; } };
    R.escalas = { en2D: esc(300, 100), enModoM: esc(300, 285), enDoppler: esc(300, 440) };

    /* ══ (2) EL GESTO REAL: la misma altura con 0, 50 y 200 px de corrimiento horizontal ══ */
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    aseg('dist'); await esp(320);
    const clicEn = (x, y) => { const cv = g(pA + 'cine-med'); if (!cv) return false;
      const rct = cv.getBoundingClientRect();
      const ev = new MouseEvent('click', { bubbles:true,
        clientX: rct.left + x*(rct.width/cv.width), clientY: rct.top + y*(rct.height/cv.height) });
      cv.dispatchEvent(ev); return true; };
    const medir = async (x1, y1, x2, y2) => {
      const n0 = (_medLineas || []).length;
      clicEn(x1, y1); await esp(220); clicEn(x2, y2); await esp(420);
      const L = (_medLineas || []); const l = L[L.length - 1];
      return { entro: L.length > n0, mm: (l && l.mm != null) ? Number(l.mm.toFixed(6)) : null,
               soloVertical: !!(l && l.soloVertical) };
    };
    /* el TAPSE: del anillo en su punto bajo al punto alto, 50 px de alto = 1.5 cm = 15 mm */
    R.mismoAlto = {};
    for (const dx of [0, 50, 200]) {
      try { _vCon(_vistaA, () => medBorrarTodas && medBorrarTodas()); } catch (e) {}
      try { if (_medLineas) _medLineas.length = 0; } catch (e) {}
      _medPuntos.length = 0;
      R.mismoAlto['dx' + dx] = await medir(200, 240, 200 + dx, 290);
    }
    R.mismoAltoIguales = (function () { const v = Object.keys(R.mismoAlto).map(k => R.mismoAlto[k].mm);
      return { valores:v, todosIguales: v.every(x => x != null && Math.abs(x - v[0]) < 1e-9) }; })();
    /* la cuenta esperada: 50 px x dy 0.03 cm = 1.5 cm = 15 mm */
    R.esperado = 50 * 0.03 * 10;

    /* ══ (3) EL DOPPLER ESPECTRAL SIGUE BLOQUEADO, con su cartel ══ */
    try { if (_medLineas) _medLineas.length = 0; } catch (e) {}
    _medPuntos.length = 0;
    let cartel = null;
    const avOrig = window.avisoProp;
    window.avisoProp = function (t, m) { cartel = { tit:String(t), msg:String(m).slice(0,170) }; };
    const dop = await medir(200, 420, 300, 460);
    R.doppler = { entro: dop.entro, cartel: cartel };
    /* ══ (4) EL CRUCE de dos zonas sigue bloqueado ══ */
    cartel = null; _medPuntos.length = 0;
    const cruce = await medir(200, 100, 200, 285);
    R.cruce = { entro: cruce.entro, cartel: cartel };
    /* ══ (5) EL AREA sobre modo M sigue bloqueada ══ */
    const pts = [];
    for (let k = 0; k < 14; k++) pts.push({ x: 250 + 20*Math.cos(k/14*6.283), y: 285 + 20*Math.sin(k/14*6.283) });
    R.areaEnModoM = (function () { try { const v = _medAreaValidar(pts);
      return { ok:v.ok, motivo:(v.motivo||'').slice(0,110) }; } catch (e) { return { ERR:e.message }; } })();
    window.avisoProp = avOrig;

    /* ══ (6) EL TEXTO DEL PANEL dice la verdad ══ */
    aseg('dist'); await esp(380);
    const b = lim(txt(g(pA + 'cine-med-barra')));
    R.texto = { diceModoM: /En modo M, la distancia cuenta s[oó]lo la separaci[oó]n vertical/.test(b),
      diceLaFraseFalsaVieja: /Las zonas de Doppler no se pueden medir/.test(b),
      diceDopplerEspectral: /zonas de Doppler espectral no se pueden medir/.test(b),
      fragmento: (function () { const i = b.indexOf('Escala'); return i < 0 ? b.slice(0,220) : b.slice(i, i+300); })() };

    /* ══ (7) EL RELEVAMIENTO del punto (c): que filas existen y cual tiene campo ══ */
    const QUIERE = [['TAPSE','vd.tapse'],['MAPSE',null],['E-septum (EPSS)',null],
      ['DDVI','vi.ddvi'],['DSVI','vi.dsvi'],['Septum diast.','vi.sivd'],['Septum sist.','vi.sivs'],
      ['Pared post. diast.','vi.ppd'],['Pared post. sist.','vi.pps'],
      ['Aorta senos','ao.sinusal'],['Aorta sinotubular','ao.sinotub'],['Aorta tubular','ao.tubular'],
      ['Aorta cayado','ao.cayado'],['Aorta descendente','ao.descend'],['Aorta abdominal','ao.abdominal'],
      ['AI (DAP)','ai.dap'],['VCI','vci.vci']];
    R.relevamiento = QUIERE.map(function (q) {
      const k = q[1];
      /* el nombre que la app le da a la fila; sin clave declarada, se busca por rotulo */
      let filaVisor = null, campo = null;
      if (k) { try { filaVisor = (typeof _D2_ROT !== 'undefined') ? (_D2_ROT[k] || null) : null; } catch (e) {}
               try { campo = _medAppCampo(k); } catch (e) {} }
      else { /* sin clave: se busca el rotulo en los dos registros de filas */
        try { filaVisor = Object.keys(_D2_ROT).filter(function (kk) {
          return new RegExp(q[0].split(' ')[0], 'i').test(_D2_ROT[kk]); }).join(',') || null; } catch (e) {}
      }
      return { medida:q[0], claveVisor:k, filaDelVisor:filaVisor, campoDeLaApp:campo };
    });
    /* ══ (8) LA HERRAMIENTA TIEMPO sobre el modo M: funciona hoy? (punto e, SOLO medir) ══ */
    try { if (_medLineas) _medLineas.length = 0; } catch (e) {}
    _medPuntos.length = 0;
    try { if (_medTiempos) _medTiempos.length = 0; } catch (e) {}
    aseg('tiempo'); await esp(340);
    cartel = null;
    window.avisoProp = function (t, m) { cartel = { tit:String(t), msg:String(m).slice(0,150) }; };
    clicEn(200, 285); await esp(220); clicEn(400, 285); await esp(420);
    window.avisoProp = avOrig;
    R.tiempoEnModoM = { entraron: (_medTiempos || []).length,
      ms: (function () { const T = _medTiempos || []; const t = T[T.length-1];
        return t && t.ms != null ? Number(t.ms.toFixed(3)) : null; })(),
      esperado: Number((200 * 0.004 * 1000).toFixed(3)), cartel: cartel };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.PILA = String(e && e.stack||'').slice(0,340); }
  return R;
})()
