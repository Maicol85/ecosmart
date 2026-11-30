/* Cuerpo de _probe_l20_t2b.mjs - LOTE 20: el boton de la tarjeta «Archivos del estudio», la
   pantalla completa REAL y el consumo de memoria con dos vistas ocultas.
   Archivo aparte: los acentos graves son codigo y no sobreviven a un template literal. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const vis = n => { try { if (!n) return false; const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch(e){ return false; } };
  /* Un cineloop de verdad: ruido pixel a pixel para que el JPEG no comprima, que es como pesa un
     cineloop del ecografo. Un color plano da 0,1 MB y «grande» no mediria nada -la leccion de
     ECO-CONECTOR-5-. */
  const unJpeg = (w, h) => new Promise(res => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); const d = x.createImageData(w, h);
    for (let i = 0; i < d.data.length; i += 4) {
      d.data[i] = (Math.random()*256)|0; d.data[i+1] = (Math.random()*256)|0;
      d.data[i+2] = (Math.random()*256)|0; d.data[i+3] = 255; }
    x.putImageData(d, 0, 0);
    c.toBlob(b => b.arrayBuffer().then(ab => res(new Uint8Array(ab))), 'image/jpeg', 0.92);
  });
  const R2D = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 };
  const heap = () => { try { return performance.memory ? Math.round(performance.memory.usedJSHeapSize/1048576*10)/10 : null; } catch(e){ return null; } };
  const gc = async () => { try { if (window.gc) { window.gc(); window.gc(); } } catch(e){} await esp(420); };

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';

  /* ══ (A) UN CINELOOP DE ~16 MB POR VISTA ══════════════════════════════════════════════════ */
  /* /!\ CADA CUADRO ES UN JPEG DISTINTO, y esto lo destapo la primera medicion: con el MISMO
     `Uint8Array` repetido 62 veces el arreglo no pesa 16 MB, pesa 270 KB -el retenido daba 0,2 MB
     y se leia igual que «no retiene nada»-. Es la misma clase de denominador vacio que
     ECO-CONECTOR-5 pago con un cineloop de color plano. */
  const cuadro = await unJpeg(640, 480);
  o.bytesPorCuadro = cuadro.length;
  const nC = Math.max(1, Math.round(16 * 1048576 / cuadro.length));
  const frags1 = []; for (let i=0;i<nC;i++) frags1.push(await unJpeg(640, 480));
  const frags2 = []; for (let i=0;i<nC;i++) frags2.push(await unJpeg(640, 480));
  let by1=0; frags1.forEach(f=>{by1+=f.length;});
  o.mbReal1 = Math.round(by1/1048576*10)/10;
  /* /!\ SE PASA UNA COPIA DEL ARREGLO, y esto arruino la segunda medicion: `frags: fr` es la
     MISMA referencia, asi que `frags1.length = 0` -puesto para soltar mi variable local- vaciaba
     tambien el arreglo del loop y el visor se quedaba sin un solo cuadro. El heap daba 28,8 MB
     de los tres lados y el costo salia CERO, o sea «conservar sale gratis» sobre un visor vacio.
     Los `Uint8Array` siguen siendo los mismos objetos: lo que se copia es el arreglo que los
     lista, que es lo unico que hay que desacoplar. */
  const mkG = (n, fr) => ({ nombre:n, cuadros:fr.length,
    d:{ frags: fr.slice(), cols:640, filas:480, msCuadro:40, regiones:[R2D] } });
  const mkGrande = n => mkG(n, n === 'G1.dcm' ? frags1 : frags2);
  o.cuadrosPorLoop = nC;
  o.mbPorLoop = Math.round(nC * cuadro.length / 1048576 * 10) / 10;

  /* /!\ LA BASE SE MIDE CON LOS FRAGMENTOS YA CREADOS Y LAS REFERENCIAS LOCALES SOLTADAS, que es
     la unica forma de que el delta signifique «lo que conservar cuesta». La primera version medio
     la base ANTES de crearlos, asi que los 31,8 MB entraban en los dos lados y el retenido daba
     0,3 MB -que se lee igual que «conservar sale gratis»-. */
  o.memConLosFragsEnMano = heap();
  try { _cineAbrir([mkGrande('G1.dcm')], 'bib'); } catch (e) { o.err.push('abrir: '+e.message); }
  await esp(520);
  try {
    const cont = $('cine-paneles');
    const VB = _vNueva('b-','B'); _vMontarPanel(cont,'b-'); _vistaB = VB; _vCablear(VB);
    VB.datos = { loops: [mkGrande('G2.dcm')], i:0, cuadro:0, timer:null };
    _vActivarMedicion(VB);
  } catch (e) { o.err.push('addB: '+e.message); }
  await esp(420);
  o.dosVistas = _vTodas().length;
  /* Las referencias locales se sueltan: si no, el heap las cuenta de los dos lados. */
  frags1.length = 0; frags2.length = 0;
  await gc();
  o.memConVisorAbierto = heap();
  cineOcultar();
  await esp(400);
  await gc();
  o.memConDosVistasOcultas = heap();
  o.ocultasN = cineVistasOcultas();
  /* Y lo que cuesta conservar: la diferencia contra el DESCARTE, que es la unica comparacion que
     contesta la pregunta del pedido. */
  cineDescartar(); await esp(400); await gc();
  o.memTrasDescartar = heap();
  o.costoDeConservarMB = (o.memConDosVistasOcultas != null && o.memTrasDescartar != null)
    ? Math.round((o.memConDosVistasOcultas - o.memTrasDescartar) * 10) / 10 : null;
  /* Y se vuelve a montar la escena para los bloques que siguen. */
  const fr3 = []; for (let i=0;i<nC;i++) fr3.push(await unJpeg(640, 480));
  try { _cineAbrir([mkG('G3.dcm', fr3)], 'bib'); } catch (e) { o.err.push('reabrir: '+e.message); }
  await esp(520);
  try {
    const cont = $('cine-paneles');
    const VB = _vNueva('b-','B'); _vMontarPanel(cont,'b-'); _vistaB = VB; _vCablear(VB);
    const fr4 = []; for (let i=0;i<nC;i++) fr4.push(await unJpeg(640, 480));
    VB.datos = { loops: [mkG('G4.dcm', fr4)], i:0, cuadro:0, timer:null };
    _vActivarMedicion(VB);
  } catch (e) { o.err.push('addB2: '+e.message); }
  await esp(420);
  cineOcultar(); await esp(360);

  /* ══ (B) EL BOTON DE LA TARJETA «Archivos del estudio» ════════════════════════════════════ */
  try { if (typeof showTab === 'function') showTab('imagenes'); } catch (e) { o.err.push('showTab: '+e.message); }
  await esp(320);
  try { if (typeof cineStripRender === 'function') await cineStripRender(); } catch (e) { o.err.push('strip: '+e.message); }
  await esp(360);
  o.tira = (function () {
    const sl = $('img-visor-slot');
    const b = sl && sl.querySelector('button');
    const r = { haySlot: !!sl, hayBoton: !!b };
    if (sl) { const rs = sl.getBoundingClientRect(); r.slotVis = vis(sl); r.slotX = Math.round(rs.left); }
    if (b) { const rb = b.getBoundingClientRect();
      r.txt = (b.textContent||'').trim(); r.vis = vis(b);
      r.alto = Math.round(rb.height); r.ancho = Math.round(rb.width);
      r.aria = b.getAttribute('aria-label') || '';
      /* Y a la DERECHA del titulo, que es donde el pedido lo quiere. */
      const tit = sl.parentNode ? sl.parentNode.firstElementChild : null;
      r.aLaDerechaDelTitulo = !!(tit && Math.round(rb.left) > Math.round(tit.getBoundingClientRect().left));
      r.dentroDeLaTarjeta = (function(){ const c = sl.closest('.card') || sl.parentNode.parentNode;
        if (!c) return null; const rc = c.getBoundingClientRect();
        return rb.right <= rc.right + 1; })();
      r.alcanzable = (function(){ const e = document.elementFromPoint(
        Math.round(rb.left + rb.width/2), Math.round(rb.top + rb.height/2));
        return !!(e && (e === b || b.contains(e))); })();
    }
    return r;
  })();
  /* Y al tocarlo se vuelve al visor con todo. */
  try { const b = $('img-visor-slot') && $('img-visor-slot').querySelector('button'); if (b) b.click(); } catch (e) {}
  await esp(420);
  o.trasTocarElDeLaTira = { ovVis: vis($('cine-ov')), oculto: _cineOculto,
    datosA: !!_vistaA.datos, datosB: !!(_vistaB && _vistaB.datos),
    slotVacio: (function(){ const sl=$('img-visor-slot'); return sl ? !sl.querySelector('button') : null; })() };

  /* ══ (C) EL BOTON FIJO EN TODAS LAS PESTAÑAS ══════════════════════════════════════════════ */
  cineOcultar(); await esp(360);
  o.enTodasLasPestanas = {};
  for (const t of ['informe','imagenes','guardados','config','refs']) {
    try { showTab(t); } catch (e) {}
    await esp(170);
    const f = $('cine-volver-fijo');
    const rb = f ? f.getBoundingClientRect() : null;
    o.enTodasLasPestanas[t] = { vis: vis(f),
      alcanzable: rb ? (function(){ const e = document.elementFromPoint(
        Math.round(rb.left + rb.width/2), Math.round(rb.top + rb.height/2));
        return !!(e && (e === f || f.contains(e))); })() : null,
      alto: rb ? Math.round(rb.height) : 0, ancho: rb ? Math.round(rb.width) : 0,
      x: rb ? Math.round(rb.left) : 0, y: rb ? Math.round(rb.top) : 0 };
  }
  /* Y que NO tapa un control de la app: que hay debajo de el si lo escondemos. */
  o.debajoDelBotonFijo = (function () {
    const f = $('cine-volver-fijo'); if (!f) return null;
    const rb = f.getBoundingClientRect();
    const prev = f.style.display; f.style.display = 'none';
    const e = document.elementFromPoint(Math.round(rb.left + rb.width/2), Math.round(rb.top + rb.height/2));
    f.style.display = prev;
    if (!e) return 'nada';
    const cl = e.closest ? e.closest('button, a, input, select, textarea, [onclick], [role=button]') : null;
    return { tag: e.tagName, id: e.id || '', cls: String(e.className||'').slice(0,34),
             esControl: !!cl, control: cl ? (cl.id || cl.tagName) : '' };
  })();
  /* Y que la burbuja de CeiboLink lo corre hacia arriba. */
  o.conBurbuja = (function () {
    const f = $('cine-volver-fijo'); if (!f) return null;
    const sinB = f.getBoundingClientRect().bottom;
    const b = document.createElement('button'); b.id = 'clnk-burbuja';
    b.textContent = 'Llegaron 3 archivos'; document.body.appendChild(b);
    cineVolverSync();
    const conB = f.getBoundingClientRect().bottom;
    const choca = (function(){ const rb=f.getBoundingClientRect(), rbb=b.getBoundingClientRect();
      return !(rb.bottom <= rbb.top || rb.top >= rbb.bottom || rb.right <= rbb.left || rb.left >= rbb.right); })();
    b.parentNode.removeChild(b); cineVolverSync();
    return { bottomSinBurbuja: Math.round(sinB), bottomConBurbuja: Math.round(conB),
             seSolapan: choca };
  })();

  /* ══ (D) PANTALLA COMPLETA REAL, por el boton de la barra ═════════════════════════════════ */
  cineVolver(); await esp(360);
  o.fsReal = await (async function () {
    const ov = $('cine-ov');
    const hf = $('cine-hdr-cine-fs');
    if (!hf) return 'sin boton';
    const r = {};
    hf.click();
    await esp(650);
    r.entro = { fsEl: !!document.fullscreenElement, activa: cineFsActiva(),
      clase: ov.classList.contains('cine-fs'),
      txt: (hf.textContent||'').trim(), aria: hf.getAttribute('aria-pressed'),
      /* Sin zona de afuera: el modal cubre el overlay entero. */
      bajoElBorde: (function(){ const e = document.elementFromPoint(3,3);
        return e ? (e.id || e.tagName) : 'nada'; })() };
    /* Medir y calibrar siguen funcionando: el cuadro de los milimetros se monta DENTRO. */
    r.medir = await (async function () {
      try {
        medHerramienta('dist');
        const cv = $('cine-med'); if (!cv) return 'sin canvas';
        const rc = cv.getBoundingClientRect();
        const cl = (x,y) => cv.dispatchEvent(new MouseEvent('click', { bubbles:true,
          clientX: rc.left + x*(rc.width/cv.width), clientY: rc.top + y*(rc.height/cv.height) }));
        const n0 = _medLineas.length;
        cl(80,80); await esp(110); cl(200,80); await esp(180);
        return { lineasAntes: n0, lineasDesp: _medLineas.length };
      } catch (e) { return 'ERR ' + e.message; }
    })();
    r.capaDentro = await (async function () {
      try {
        if (typeof _medCalPedirMm !== 'function') return 'sin fn';
        const pr = _medCalPedirMm(); await esp(240);
        const c = document.querySelector('[data-med-calmm]');
        const dentro = !!(c && document.fullscreenElement && document.fullscreenElement.contains(c));
        const px = (function(){ const e = document.elementFromPoint(
          Math.round(innerWidth/2), Math.round(innerHeight/2));
          return e ? (e.id || e.tagName) : 'nada'; })();
        /* Se cierra con Escape, que es la salida que ese cuadro declara. */
        document.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
        await esp(240);
        try { await pr; } catch (e) {}
        return { hayCuadro: !!c, dentroDeLaPantallaCompleta: dentro, bajoElCentro: px,
                 cerrado: !document.querySelector('[data-med-calmm]') };
      } catch (e) { return 'ERR ' + e.message; }
    })();
    /* Y el mismo boton sale. */
    hf.click();
    await esp(650);
    r.salio = { fsEl: !!document.fullscreenElement, activa: cineFsActiva(),
      clase: ov.classList.contains('cine-fs'), txt: (hf.textContent||'').trim(),
      aria: hf.getAttribute('aria-pressed') };
    return r;
  })();
  /* Y ocultar con pantalla completa REAL puesta sale de ella. */
  o.fsOcultar = await (async function () {
    const hf = $('cine-hdr-cine-fs'); if (!hf) return 'sin boton';
    hf.click(); await esp(650);
    const antes = { activa: cineFsActiva(), fsEl: !!document.fullscreenElement };
    cineOcultar(); await esp(700);
    const desp = { activa: cineFsActiva(), fsEl: !!document.fullscreenElement,
      clase: $('cine-ov').classList.contains('cine-fs'), oculto: _cineOculto };
    cineVolver(); await esp(360);
    return { antes, desp, trasVolver: { clase: $('cine-ov').classList.contains('cine-fs') } };
  })();
  /* Y Escape sale de la pantalla completa real. */
  o.fsEscape = await (async function () {
    const hf = $('cine-hdr-cine-fs'); if (!hf) return 'sin boton';
    hf.click(); await esp(650);
    const antes = cineFsActiva();
    try { const salir = document.exitFullscreen; if (salir) await salir.call(document); } catch (e) {}
    await esp(650);
    return { antes, desp: cineFsActiva(), clase: $('cine-ov').classList.contains('cine-fs') };
  })();
  return o;
})()
