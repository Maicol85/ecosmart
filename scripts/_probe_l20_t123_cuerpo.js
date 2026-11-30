/* Cuerpo de _probe_l20_t123.mjs - LOTE 20, TAREAS 1, 2 y 3.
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
  /* /!\ `offsetParent` ES NULL EN UN `position:fixed`, y eso dio un denominador vacio en la
     TAREA 0: el overlay del visor medía «invisible» SIEMPRE. Se pregunta por el display
     computado y por la caja. */
  const vis = n => { try { if (!n) return false;
    const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch(e){ return false; } };
  const clicEn = async (pfx, x, y) => { const cv = document.getElementById(pfx + 'cine-med');
    if (!cv) return false; const r = cv.getBoundingClientRect();
    cv.dispatchEvent(new MouseEvent('click', { bubbles:true,
      clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }));
    await esp(90); return true; };
  const foto = () => ({
    ovVis: vis($('cine-ov')),
    herr: (typeof _medHerr !== 'undefined') ? _medHerr : null,
    grupo: (typeof _medGrupo !== 'undefined') ? _medGrupo : null,
    medOn: (typeof _medOn !== 'undefined') ? _medOn : null,
    lineas: (typeof _medLineas !== 'undefined' && _medLineas) ? _medLineas.length : null,
    calib: (typeof _medCalib !== 'undefined' && _medCalib) ? _medCalib.mmPorPx : null,
    calibVel: (typeof _medCalibVel !== 'undefined' && _medCalibVel) ? _medCalibVel.cmsPorPx : null,
    cuadroA: (_vistaA.datos ? _vistaA.datos.cuadro : null),
    cuadroB: (_vistaB && _vistaB.datos ? _vistaB.datos.cuadro : null),
    datosA: !!_vistaA.datos, datosB: !!(_vistaB && _vistaB.datos),
    calibB: (_vistaB && _vistaB.medCalib) ? _vistaB.medCalib.mmPorPx : null,
    lineasB: (_vistaB && _vistaB.medLineas) ? _vistaB.medLineas.length : null,
    simp: !!_vistaA.simp, strain: !!_vistaA.strain, lars: !!_vistaA.lars, aiv: !!_vistaA.aiv,
    vistas: (typeof _vTodas === 'function') ? _vTodas().length : null,
    oculto: (typeof _cineOculto !== 'undefined') ? _cineOculto : null,
    ocultasN: (typeof cineVistasOcultas === 'function') ? cineVistasOcultas() : null,
    botFijo: vis($('cine-volver-fijo')),
    botFijoTxt: ($('cine-volver-fijo') ? ($('cine-volver-fijo').textContent||'').trim() : ''),
    botFijoLbl: ($('cine-volver-fijo') ? ($('cine-volver-fijo').getAttribute('aria-label')||'') : ''),
    botTira: (function(){ const sl=$('img-visor-slot'); const b=sl&&sl.querySelector('button');
      return b ? { vis: vis(b), txt:(b.textContent||'').trim() } : null; })(),
    dopFilas: (function(){ const c=$('dop-cajon'); if(!c) return null;
      return c.querySelectorAll('tr').length; })()
  });

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';

  /* ══ ESCENA: dos vistas, cada una con su calibracion, su regla y su cuadro ════════════════ */
  try { _cineAbrir([mk('L1.dcm', 8), mk('L2.dcm', 6)], 'bib'); } catch (e) { o.err.push('abrir: '+e.message); }
  await esp(420);
  o.abrioA = vis($('cine-ov'));
  try { $('cine-medir').click(); } catch (e) { o.err.push('medir: '+e.message); }
  await esp(200);
  try { cineIr(3); } catch (e) {}
  await esp(150);
  try { medHerramienta('dist'); } catch (e) {}
  await clicEn('', 60, 60); await clicEn('', 160, 60);
  try { _medCalib = { mmPorPx: 0.1234, origen:'mano' }; _medCalibVel = { cmsPorPx: 0.5, y0:420, origen:'mano' }; } catch(e){}
  /* La segunda vista. /!\ NO POR EL BOTON «+ Vista»: ese abre el SELECTOR de cineloop, que es
     una capa `data-cine-capa` con `inset:0` y capa por encima de 400, y sin un estudio guardado
     que listar se queda abierta -medido: la primera version de esta sonda daba `hayB:false` y, lo
     peor, esa capa dejaba a `_cineCapaEncima()` en true, asi que el toque afuera cedia el paso y
     el bloque siguiente media «no oculta» sobre un mecanismo que funciona-. Se monta por el mismo
     camino que los casos del suite. */
  try {
    const cont = $('cine-paneles');
    const VB = _vNueva('b-','B'); _vMontarPanel(cont,'b-'); _vistaB = VB; _vCablear(VB);
    VB.datos = { loops: [mk('L2.dcm', 6)], i:0, cuadro:0, timer:null };
    _vActivarMedicion(VB);
  } catch (e) { o.err.push('addB: '+e.message); }
  await esp(420);
  o.hayB = !!_vistaB;
  if (_vistaB) { try { _vCon(_vistaB, function () {
      if (!_medOn) medToggle();
      _medCalib = { mmPorPx: 0.5678, origen:'mano' };
      _medLineas.push({ a:{x:10,y:10}, b:{x:40,y:10}, mm: 30, n: 1 });
      if (_vistaB.datos) _vistaB.datos.cuadro = 2;
    }); } catch (e) { o.err.push('vistaB: '+e.message); } }
  await esp(200);
  /* Y una sesion de Simpson, para que el descarte tenga algo que soltar. */
  try { if (typeof _simpIniciar === 'function') _simpIniciar(); } catch (e) {}
  await esp(80);
  o.antes = foto();

  /* ══ TAREA 1 - A) OCULTAR POR EL BOTON «Cerrar» ════════════════════════════════════════════ */
  try { $('cine-cerrar').click(); } catch (e) { o.err.push('cerrar: '+e.message); }
  await esp(420);
  o.ocultado = foto();

  /* ══ TAREA 2 - VOLVER POR EL BOTON FIJO ═══════════════════════════════════════════════════ */
  try { const f = $('cine-volver-fijo'); if (f) f.click(); else o.err.push('sin boton fijo'); } catch (e) { o.err.push('volver: '+e.message); }
  await esp(420);
  o.vuelto = foto();

  /* ══ TAREA 1 - B) TOCAR AFUERA ════════════════════════════════════════════════════════════ */
  /* DENOMINADOR: sin capas abiertas encima. La guarda del toque afuera cede a cualquier capa que
     cubra la pantalla, asi que una olvidada haria medir «no oculta» sobre un mecanismo sano. */
  try { document.querySelectorAll('[data-cine-capa]').forEach(n => { if (n.parentNode) n.parentNode.removeChild(n); }); } catch (e) {}
  o.afueraDenom = { capas: document.querySelectorAll('[data-cine-capa]').length,
                    capaEncima: (typeof _cineCapaEncima === 'function') ? _cineCapaEncima() : 'sinFn' };
  const tocar = (x0,y0,x1,y1,objetivo) => {
    const ov = $('cine-ov');
    const t = objetivo || ov;
    t.dispatchEvent(new PointerEvent('pointerdown', { bubbles:true, clientX:x0, clientY:y0 }));
    ov.dispatchEvent(new PointerEvent('pointerup',  { bubbles:true, clientX:x1, clientY:y1 }));
  };
  /* (b1) toque limpio sobre el fondo: oculta */
  tocar(6, 6, 6, 6);
  await esp(300);
  o.afueraLimpio = { oculto: (typeof _cineOculto !== 'undefined') ? _cineOculto : null, ovVis: vis($('cine-ov')) };
  try { cineVolver(); } catch (e) {}
  await esp(300);
  /* (b2) arrastre que empieza en el fondo y termina en el fondo: NO oculta */
  tocar(6, 6, 400, 500);
  await esp(300);
  o.afueraArrastre = { oculto: _cineOculto, ovVis: vis($('cine-ov')) };
  /* (b3) el gesto empieza DENTRO (sobre el canvas) y termina afuera: NO oculta */
  const cv = $('cine-med');
  if (cv) { tocar(0,0,6,6, cv); }
  await esp(300);
  o.afueraDesdeAdentro = { oculto: _cineOculto, ovVis: vis($('cine-ov')),
                           denom: !!cv };
  /* (b4) un toque limpio sobre el MODAL: no oculta */
  const md = $('cine-modal');
  if (md) { md.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:400,clientY:300}));
            md.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:400,clientY:300})); }
  await esp(260);
  o.afueraEnElModal = { oculto: _cineOculto, ovVis: vis($('cine-ov')) };

  /* ══ TAREA 3 - PANTALLA COMPLETA DESDE LA BARRA ═══════════════════════════════════════════ */
  o.t3 = (function () {
    const enc = document.querySelector('#cine-modal > div:first-child');
    const hf = $('cine-hdr-cine-fs');
    const r = {
      existe: !!hf, visible: vis(hf),
      enElGrupo: !!(hf && hf.closest('.cine-grp-vista')),
      txt: hf ? (hf.textContent||'').trim() : '',
      titulo: hf ? (hf.getAttribute('title')||'') : '',
      aria: hf ? (hf.getAttribute('aria-pressed')||'') : '',
      alto: hf ? Math.round(hf.getBoundingClientRect().height) : 0,
      ancho: hf ? Math.round(hf.getBoundingClientRect().width) : 0,
      enBarrido: (function(){ try { return Array.prototype.some.call(
        document.querySelectorAll('#cine-ov [id$="cine-fs"]'), b => b === hf); } catch(e){ return 'ERR'; } })(),
      lineasBarra: (function(){ if(!enc) return null; const ys=new Set();
        enc.querySelectorAll('button').forEach(b=>{ if(vis(b)) ys.add(Math.round(b.getBoundingClientRect().top)); });
        return ys.size; })(),
      botonesEnc: enc ? Array.prototype.filter.call(enc.querySelectorAll('button'), vis)
        .map(b => ({ id:b.id||'', txt:(b.textContent||'').trim().slice(0,30) })) : null,
      apiRequest: !!($('cine-ov')||{}).requestFullscreen,
      apiWebkit: !!($('cine-ov')||{}).webkitRequestFullscreen,
      mismoDueno: (function(){ try { const hf2=$('cine-hdr-cine-fs');
        return !!(hf2 && hf2.onclick === cineFsToggle); } catch(e){ return 'ERR'; } })()
    };
    return r;
  })();
  /* Caida a ventana completa: se apaga la API y se aprieta el boton. */
  o.t3caida = await (async function () {
    const ov = $('cine-ov');
    const rq = ov.requestFullscreen, wk = ov.webkitRequestFullscreen;
    try {
      ov.requestFullscreen = null; ov.webkitRequestFullscreen = null;
      const antesMax = ov.classList.contains('cine-max');
      $('cine-hdr-cine-fs').click();
      await esp(300);
      const desp = { max: ov.classList.contains('cine-max'), fs: cineFsActiva() };
      /* Se devuelve al estado anterior. */
      if (desp.max !== antesMax) { cineMaxToggle(); await esp(200); }
      return { antesMax: antesMax, trasElClic: desp };
    } finally { ov.requestFullscreen = rq; ov.webkitRequestFullscreen = wk; }
  })();
  /* Ocultar con la clase de pantalla completa puesta: se la tiene que sacar. */
  o.t3ocultar = await (async function () {
    const ov = $('cine-ov');
    ov.classList.add('cine-fs');
    cineOcultar();
    await esp(300);
    const r1 = { fsClase: ov.classList.contains('cine-fs'), oculto: _cineOculto };
    cineVolver();
    await esp(300);
    return { trasOcultar: r1, trasVolver: { fsClase: ov.classList.contains('cine-fs') } };
  })();

  /* ══ TAREA 1 - C) PRIVACIDAD: «Nuevo estudio» libera TODO ═════════════════════════════════ */
  /* Primero se oculta, que es el escenario nuevo y el peligroso. */
  cineOcultar(); await esp(300);
  o.antesDeNuevoEstudio = foto();
  try { limpiarCampos(true); } catch (e) { o.err.push('limpiar: '+e.message); }
  await esp(500);
  o.trasNuevoEstudio = foto();
  o.trasNuevoEstudio.epoca = (typeof _estEpoca === 'function') ? _estEpoca() : null;
  o.trasNuevoEstudio.claveAbierta = (typeof _cineClaveAbierta !== 'undefined') ? _cineClaveAbierta : null;
  /* Y los canvas: cero tinta. */
  o.trasNuevoEstudio.tinta = (function(){ try { let t=0;
    ['cine-cv','cine-med'].forEach(sfx=>{ const c=document.getElementById(sfx);
      if (c && c.width) { const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        for (let i=3;i<d.length;i+=4) if (d[i]>8) t++; } });
    return t; } catch(e){ return 'ERR'; } })();

  /* ══ D) CERRAR SESION libera por su cuenta ════════════════════════════════════════════════ */
  try { _cineAbrir([mk('L3.dcm', 5)], 'bib'); } catch (e) {}
  await esp(380);
  cineOcultar(); await esp(260);
  o.antesDeCerrarSesion = { datosA: !!_vistaA.datos, ocultasN: cineVistasOcultas() };
  try { cerrarSesionReal(); } catch (e) { o.err.push('cerrarSesionReal: '+e.message); }
  await esp(420);
  o.trasCerrarSesion = { datosA: !!_vistaA.datos, oculto: _cineOculto,
    ocultasN: cineVistasOcultas(), botFijo: vis($('cine-volver-fijo')) };
  return o;
})()
