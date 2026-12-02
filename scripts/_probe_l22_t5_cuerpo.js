(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = (n, c) => ({ nombre:n, cuadros:(c==null?8:c),
      d:{ frags:Array((c==null?8:c)).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    /* un JPEG decodificable de verdad: 22 bytes no lo son (la leccion de ECO-CONECTOR-4) */
    const cv0 = document.createElement('canvas'); cv0.width = 24; cv0.height = 18;
    const cx0 = cv0.getContext('2d'); cx0.fillStyle = '#4a7'; cx0.fillRect(0,0,24,18);
    const DURL = cv0.toDataURL('image/jpeg', 0.7);
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);

    /* ═════ (b) LA BARRA DE REPRODUCIR CON UNA IMAGEN FIJA ═════ */
    /* 1 cuadro por `_cineAbrir` */
    _cineAbrir([mk('fija-1c', 1)]);
    await esp(420);
    const p1 = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    R.b_unCuadro = {
      cuadros: (_vistaA && _vistaA.datos && _vistaA.datos.loops[0]) ? _vistaA.datos.loops[0].cuadros : null,
      esFija: !!(_vistaA && _vistaA.esFija),
      ctrl: vis(g(p1+'cine-ctrl')), play: vis(g(p1+'cine-play')),
      slider: vis(g(p1+'cine-slider')), num: String((g(p1+'cine-num')||{}).textContent||'').trim(),
      fprev: vis(g(p1+'cine-fprev')), fnext: vis(g(p1+'cine-fnext')),
      prevLoop: vis(g(p1+'cine-prev')), nextLoop: vis(g(p1+'cine-next'))
    };
    /* y con la MARCA de fija puesta, que es el camino de una imagen de la biblioteca */
    try { if (_vistaA) _vistaA.esFija = true; if (typeof _medEstado === 'function') _medEstado();
          if (typeof cineIr === 'function') cineIr(0); } catch (e) {}
    await esp(300);
    R.b_marcadaFija = {
      esFija: !!(_vistaA && _vistaA.esFija),
      ctrl: vis(g(p1+'cine-ctrl')), play: vis(g(p1+'cine-play')), slider: vis(g(p1+'cine-slider'))
    };
    /* control positivo: un cineloop de 8 cuadros SI la muestra */
    try { cineCerrar(); } catch (e) {}
    await esp(240);
    _cineAbrir([mk('cine-8c', 8)]);
    await esp(420);
    const p2 = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    R.b_cineloop = { cuadros:(_vistaA && _vistaA.datos && _vistaA.datos.loops[0]) ? _vistaA.datos.loops[0].cuadros : null,
      ctrl: vis(g(p2+'cine-ctrl')), play: vis(g(p2+'cine-play')), slider: vis(g(p2+'cine-slider')),
      num: String((g(p2+'cine-num')||{}).textContent||'').trim() };
    try { cineCerrar(); } catch (e) {}
    await esp(240);
    /* control: DOS imagenes fijas -> las flechas de CINELOOP tienen que quedar */
    _cineAbrir([mk('fija-a', 1), mk('fija-b', 1)]);
    await esp(420);
    const p3 = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    R.b_dosFijas = { loops: (_vistaA && _vistaA.datos) ? _vistaA.datos.loops.length : null,
      play: vis(g(p3+'cine-play')), slider: vis(g(p3+'cine-slider')),
      fprev: vis(g(p3+'cine-fprev')),
      prevLoop: vis(g(p3+'cine-prev')), nextLoop: vis(g(p3+'cine-next')),
      ctrl: vis(g(p3+'cine-ctrl')) };
    /* y al pasar a la segunda fija sigue igual */
    try { _vCon(_vistaA, () => cineLoop(1)); } catch (e) {}
    await esp(420);
    R.b_trasPasar = { i:(_vistaA && _vistaA.datos) ? _vistaA.datos.i : null,
      play: vis(g(p3+'cine-play')), prevLoop: vis(g(p3+'cine-prev')) };
    try { cineCerrar(); } catch (e) {}
    await esp(240);

    /* ═════ (a) LA ✕ ROJA DE UNA IMAGEN FIJA DE LA BIBLIOTECA ═════ */
    showTab && (function(){ try { showTab('imagenes'); } catch (e) {} })();
    await esp(200);
    /* dos imagenes fijas: una EN el PDF y otra fuera */
    imgSlots[0] = { dataURL: DURL, origen:'estudio' };
    imgSlots[1] = { dataURL: DURL, origen:'ceibolink', noPdf: true };
    try { imgRender(); } catch (e) {}
    await esp(320);
    R.a_antes = { slots: imgSlots.filter(x => x && x.dataURL).length,
      celdasBib: document.querySelectorAll('#img-grid > div[data-idx]').length,
      celdasPdf: document.querySelectorAll('#img-pdf-grid > div[data-idx]').length };
    /* las ✕ que hay, y a que llaman */
    const xs = Array.prototype.map.call(
      document.querySelectorAll('#img-grid button[title], #img-pdf-grid button[title]'),
      b => ({ titulo:b.getAttribute('title'),
              oc: String(b.getAttribute('onclick')||'').slice(0,42),
              grid: b.closest('#img-pdf-grid') ? 'pdf' : (b.closest('#img-grid') ? 'bib' : '?'),
              txt: String(b.textContent||'').trim().slice(0,3),
              visible: vis(b) }));
    R.a_botones = xs.filter(x => x.txt === '✕');
    /* se aprieta la ✕ de la biblioteca del slot 0 y se contesta SI */
    /* la ✕ de ARRIBA: saca del PDF y AVISA */
    const tO = window.toast; let avisos = [];
    window.toast = m => { avisos.push(String(m)); };
    const xPdf = Array.prototype.filter.call(
      document.querySelectorAll('#img-pdf-grid button'), b => String(b.textContent||'').trim() === '✕')[0];
    R.a_hayXpdf = !!xPdf;
    if (xPdf) { xPdf.click(); await esp(520); }
    window.toast = tO;
    R.a_avisoArriba = avisos.join(' ~ ');
    R.a_trasXpdf = { slots: imgSlots.filter(x=>x&&x.dataURL).length,
      enPdf: imgSlots.filter(x => x && x.dataURL && !x.noPdf).length,
      celdasPdf: document.querySelectorAll('#img-pdf-grid > div[data-idx]').length,
      celdasBib: document.querySelectorAll('#img-grid > div[data-idx]').length };
    /* se repone para la parte de la biblioteca */
    imgSlots[0] = { dataURL: DURL, origen:'estudio' };
    imgSlots[1] = { dataURL: DURL, origen:'ceibolink', noPdf: true };
    try { imgRender(); } catch (e) {}
    await esp(260);
    const bcO = window.borrConfirmar;
    let cartel = null;
    window.borrConfirmar = (t, ps) => { cartel = String(t) + ' || ' + (ps||[]).join(' | '); return Promise.resolve(true); };
    const xBib = Array.prototype.filter.call(
      document.querySelectorAll('#img-grid button'), b => String(b.textContent||'').trim() === '✕')[0];
    R.a_hayXbib = !!xBib;
    if (xBib) { xBib.click(); await esp(700); }
    window.borrConfirmar = bcO;
    R.a_cartel = cartel;
    R.a_despues = { slots: imgSlots.filter(x => x && x.dataURL).length,
      celdasBib: document.querySelectorAll('#img-grid > div[data-idx]').length,
      slot0: imgSlots[0] ? 'sigue' : 'null' };
    /* y con el modo MEDICION encendido, que es el caso que MEDIR-5 (C4) arreglo */
    imgSlots[0] = { dataURL: DURL, origen:'estudio' };
    try { imgRender(); } catch (e) {}
    await esp(260);
    try { if (typeof medFijaToggle === 'function') medFijaToggle(true); } catch (e) {}
    await esp(200);
    R.a_medOn = !!(typeof _medFijaOn !== 'undefined' ? _medFijaOn : null);
    let cartel2 = null;
    window.borrConfirmar = (t, ps) => { cartel2 = String(t); return Promise.resolve(true); };
    const xBib2 = Array.prototype.filter.call(
      document.querySelectorAll('#img-grid button'), b => String(b.textContent||'').trim() === '✕')[0];
    if (xBib2) { xBib2.click(); await esp(700); }
    window.borrConfirmar = bcO;
    R.a_conMedicion = { cartel:cartel2, slots: imgSlots.filter(x => x && x.dataURL).length };
    try { if (typeof medFijaToggle === 'function') medFijaToggle(false); } catch (e) {}

    /* ═════ (c) LA GALERIA DE GUARDADOS: estrella e icono en un VIDEO y en un CINELOOP ═════ */
    const UU = 'estudio-l22t5';
    const infs = [{ id: 1, uuid: UU, nombre:'Paciente de prueba', fecha_estudio:'2026-12-02',
                    documento:'0', edad:'50', sexo:'M' }];
    const slots = [{ dataURL: DURL, origen:'estudio' },
                   { dataURL: DURL, origen:'estudio', videoId:'v-l22t5' }];
    const cines = [{ id:'c-l22t5', uuid:UU, nombre:'loop-de-prueba', cuadros:102, bytes:7000000,
                     tipo:'loop', poster:DURL }];
    const giO = window.getInformes, ciO = CeiboImg.indice, clO = CeiboCine.indice;
    window.getInformes = () => infs;
    CeiboImg.indice = async () => [{ uuid:UU, slots: slots.map(x=>({ video:!!x.videoId,
      esquema:false, star:false, nota:'' })) }];
    CeiboImg.leer = async () => slots;
    CeiboCine.indice = async () => cines;
    try { showTab('guardados'); } catch (e) {}
    await esp(300);
    try { igVistaCambiar('img'); } catch (e) {}
    await esp(900);
    /* el mes nace plegado: se abre, que es donde las miniaturas se construyen */
    try { document.querySelectorAll('.ig-mes').forEach(h => h.click()); } catch (e) {}
    await esp(700);
    R.c_grupos = document.querySelectorAll('.ig-mes-grupo').length;
    R.c_pie = String((document.getElementById('ig-img-contador')||{}).textContent||'').trim();
    const cels = Array.prototype.map.call(document.querySelectorAll('.ig-img-th'), b => {
      const rb = b.getBoundingClientRect();
      const hijos = Array.prototype.map.call(b.children, h => {
        const r = h.getBoundingClientRect();
        return { cls: h.className, txt: String(h.textContent||'').trim().slice(0,12),
                 dx: Math.round(r.left - rb.left), dy: Math.round(r.top - rb.top),
                 w: Math.round(r.width), h: Math.round(r.height) };
      });
      return { cine: b.dataset.igCine || '', video: b.dataset.igVideo || '',
               idx: b.dataset.igIdx == null ? '' : b.dataset.igIdx,
               star: b.querySelectorAll('.ig-img-st').length,
               hijos: hijos };
    });
    R.c_celdas = cels;
    R.c_nCeldas = cels.length;
    try { window.getInformes = giO; CeiboImg.indice = ciO; CeiboCine.indice = clO; } catch (e) {}
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e && e.stack || '').slice(0, 500); }
  return R;
})()
