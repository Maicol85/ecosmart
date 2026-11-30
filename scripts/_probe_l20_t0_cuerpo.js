/* Cuerpo de _probe_l20_t0.mjs - LOTE 20 TAREA 0: que se destruye HOY al cerrar el visor, como
   funciona hoy la pantalla completa, y que hay fijo en cada rincon de la pantalla.
   Archivo aparte: los acentos graves son codigo y no sobreviven a un template literal. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:[R2D,RDOP] } });
  const vis = n => { try { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch(e){ return false; } };

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';

  /* ══ (C) QUE HAY FIJO EN CADA RINCON, antes de elegir donde va el boton flotante ══════════ */
  o.rincones = (function () {
    const W = innerWidth, H = innerHeight, m = 26;
    const pts = { ad:[W-m,m], ai:[m,m], bd:[W-m,H-m], bi:[m,H-m],
                  derMedio:[W-m,Math.round(H/2)], izqMedio:[m,Math.round(H/2)] };
    const r = {};
    Object.keys(pts).forEach(k => { const e = document.elementFromPoint(pts[k][0], pts[k][1]);
      r[k] = e ? (e.id || e.className || e.tagName) : 'nada'; });
    /* Y el censo de todo lo fijo/pegajoso del documento, con su rincon y su capa. */
    const fijos = [];
    Array.prototype.forEach.call(document.querySelectorAll('body *'), function (e) {
      try { const cs = getComputedStyle(e);
        if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
        const b = e.getBoundingClientRect(); if (!(b.width > 0 && b.height > 0)) return;
        fijos.push({ id: e.id || '', cls: String(e.className || '').slice(0,40),
          z: cs.zIndex, x: Math.round(b.left), y: Math.round(b.top),
          w: Math.round(b.width), h: Math.round(b.height) });
      } catch (x) {}
    });
    return { bajoElPunto: r, fijosVisibles: fijos.length, fijos: fijos.slice(0, 14) };
  })();

  /* ══ (A) QUE SE DESTRUYE AL CERRAR ════════════════════════════════════════════════════════ */
  try { _cineAbrir([mk('L1.dcm', 8), mk('L2.dcm', 6)], 'bib'); } catch (e) { o.err.push('abrir: ' + e.message); }
  await esp(420);
  o.abrio = vis($('cine-ov'));
  /* Medicion: la herramienta, una regla, calibracion manual y de velocidad, y el cuadro 3. */
  try { $('cine-medir').click(); } catch (e) { o.err.push('medir: ' + e.message); }
  await esp(200);
  try { cineIr(3); } catch (e) {}
  await esp(160);
  /* Una regla, por el camino real: dos clics sobre el canvas de medicion. */
  const clicEn = async (pfx, x, y) => { const cv = document.getElementById(pfx + 'cine-med');
    if (!cv) return false; const r = cv.getBoundingClientRect();
    cv.dispatchEvent(new MouseEvent('click', { bubbles:true,
      clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }));
    await esp(90); return true; };
  try { medHerramienta('dist'); } catch (e) {}
  await clicEn('', 60, 60); await clicEn('', 160, 60);
  await esp(140);
  /* Calibracion manual: se siembra el objeto por el accesor de la vista, que es lo que el
     camino real escribe -- el cuadro de los milimetros pide un valor y no es el punto de hoy. */
  try { _medCalib = { mmPorPx: 0.1234, origen: 'mano' }; } catch (e) { o.err.push('calib: ' + e.message); }
  try { _medCalibVel = { cmsPorPx: 0.5, y0: 420, origen: 'mano' }; } catch (e) {}
  const antes = {
    herr: (typeof _medHerr !== 'undefined') ? _medHerr : null,
    grupo: (typeof _medGrupo !== 'undefined') ? _medGrupo : null,
    medOn: (typeof _medOn !== 'undefined') ? _medOn : null,
    lineas: (typeof _medLineas !== 'undefined' && _medLineas) ? _medLineas.length : null,
    calib: (typeof _medCalib !== 'undefined' && _medCalib) ? _medCalib.mmPorPx : null,
    calibVel: (typeof _medCalibVel !== 'undefined' && _medCalibVel) ? _medCalibVel.cmsPorPx : null,
    cuadro: (_vistaA.datos ? _vistaA.datos.cuadro : null),
    datos: !!_vistaA.datos,
    loops: (_vistaA.datos ? _vistaA.datos.loops.length : null),
    simp: !!_vistaA.simp, strain: !!_vistaA.strain, lars: !!_vistaA.lars,
    porCuadro: (typeof _medPorCuadro !== 'undefined' && _medPorCuadro) ? Object.keys(_medPorCuadro).length : 0
  };
  o.antesDeCerrar = antes;

  /* Y se cierra por el boton real. */
  try { $('cine-cerrar').click(); } catch (e) { o.err.push('cerrar: ' + e.message); }
  await esp(400);
  o.despuesDeCerrar = {
    ovVisible: vis($('cine-ov')),
    herr: (typeof _medHerr !== 'undefined') ? _medHerr : null,
    grupo: (typeof _medGrupo !== 'undefined') ? _medGrupo : null,
    medOn: (typeof _medOn !== 'undefined') ? _medOn : null,
    lineas: (typeof _medLineas !== 'undefined' && _medLineas) ? _medLineas.length : null,
    calib: (typeof _medCalib !== 'undefined' && _medCalib) ? _medCalib.mmPorPx : null,
    calibVel: (typeof _medCalibVel !== 'undefined' && _medCalibVel) ? _medCalibVel.cmsPorPx : null,
    cuadro: (_vistaA.datos ? _vistaA.datos.cuadro : null),
    datos: !!_vistaA.datos,
    simp: !!_vistaA.simp, strain: !!_vistaA.strain, lars: !!_vistaA.lars,
    porCuadro: (typeof _medPorCuadro !== 'undefined' && _medPorCuadro) ? Object.keys(_medPorCuadro).length : 0,
    claveAbierta: (typeof _cineClaveAbierta !== 'undefined') ? !!_cineClaveAbierta : null
  };

  /* ══ (B) LA PANTALLA COMPLETA DE HOY: donde vive su boton y que llama ══════════════════════ */
  try { _cineAbrir([mk('L1.dcm', 8)], 'bib'); } catch (e) {}
  await esp(380);
  o.fsHoy = (function () {
    const r = { botonesFs: [], enElEncabezado: 0, enLaImagen: 0 };
    Array.prototype.forEach.call(document.querySelectorAll('#cine-ov [id$="cine-fs"]'), function (b) {
      const enc = !!b.closest('#cine-modal > div:first-child');
      const img = !!b.closest('[id$="cine-recorte"]');
      r.botonesFs.push({ id: b.id, visible: vis(b), enEncabezado: enc, enImagen: img,
        titulo: b.getAttribute('title') || '', cls: String(b.className||'').slice(0,30) });
      if (enc) r.enElEncabezado++; if (img) r.enLaImagen++;
    });
    r.hayFuncionToggle = (typeof cineFsToggle === 'function');
    r.hayFuncionActiva = (typeof cineFsActiva === 'function');
    r.apiRequest = !!(document.getElementById('cine-ov') || {}).requestFullscreen;
    r.apiWebkit = !!(document.getElementById('cine-ov') || {}).webkitRequestFullscreen;
    /* Los botones del encabezado que HAY hoy, en orden. */
    const enc = document.querySelector('#cine-modal > div:first-child');
    r.encabezado = enc ? Array.prototype.map.call(enc.querySelectorAll('button'),
      b => ({ id: b.id || '', txt: (b.textContent||'').trim().slice(0,22), vis: vis(b) })) : null;
    return r;
  })();

  /* ══ (D) EL TOQUE AFUERA: hoy no hace nada ════════════════════════════════════════════════ */
  try {
    const ov = $('cine-ov');
    ov.dispatchEvent(new PointerEvent('pointerdown', { bubbles:true, clientX: 6, clientY: 6 }));
    ov.dispatchEvent(new PointerEvent('pointerup',   { bubbles:true, clientX: 6, clientY: 6 }));
    ov.dispatchEvent(new MouseEvent('click', { bubbles:true, clientX: 6, clientY: 6 }));
  } catch (e) { o.err.push('afuera: ' + e.message); }
  await esp(260);
  o.tocarAfueraHoy = { ovSigueVisible: vis($('cine-ov')) };

  /* ══ (E) LOS CUATRO LLAMADORES DE DESCARTE: existen? ══════════════════════════════════════ */
  o.puertas = {
    limpiarCampos: (typeof limpiarCampos === 'function'),
    cerrarSesionReal: (typeof cerrarSesionReal === 'function'),
    editarInforme: (typeof editarInforme === 'function'),
    cargarEstudioPorId: (typeof cargarEstudioPorId === 'function'),
    epoca: (typeof _estEpoca === 'function') ? _estEpoca() : null
  };
  /* Y la privacidad de HOY: con el visor abierto se aprieta Nuevo estudio y se mira si los
     pixeles del paciente anterior sobreviven. */
  try { limpiarCampos(true); } catch (e) { o.err.push('limpiar: ' + e.message); }
  await esp(400);
  o.trasNuevoEstudio = {
    ovVisible: vis($('cine-ov')),
    datosVivos: !!_vistaA.datos,
    loops: (_vistaA.datos ? _vistaA.datos.loops.length : null),
    epoca: (typeof _estEpoca === 'function') ? _estEpoca() : null,
    simp: !!_vistaA.simp, strain: !!_vistaA.strain
  };

  /* ══ (F) EL TITULO DE LA TIRA, para saber donde entra el boton de la pestaña Imagenes ════ */
  o.tira = { hayPintor: (typeof cineStripRender === 'function'),
             contenedor: !!$('cine-strip') || !!document.querySelector('[id*="strip"]') };
  return o;
})()
