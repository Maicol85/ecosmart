/* Lote 25 — TAREA 1. (1a) una vista: la tabla EN la columna y CERO integrada abajo. (1b) dos
   vistas: la tabla de cada vista en su columna y UNA integrada. (1c) todas las filas de su vista.
   (1d) cada tabla con su herramienta. (1e) que entre sin desplazarse en horizontal. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const txt = n => (n ? String(n.textContent || '') : '');
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const W = n => { const e = (typeof n === 'string') ? g(n) : n; if (!e) return null;
    const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
  /* desborde propio de una tabla y recorte de celdas: es lo que 1e pide medir */
  const desborde = sel => { let max = 0, rec = 0;
    document.querySelectorAll(sel).forEach(t => { if (!vis(t)) return;
      const d = t.scrollWidth - t.clientWidth; if (d > max) max = d;
      t.querySelectorAll('td,th').forEach(c => { if (c.scrollWidth - c.clientWidth > 1) rec++; }); });
    return { desborde: max, celdasRecortadas: rec }; };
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
    sv('peso','70'); sv('talla','170');
    await esp(140);
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    const aseg = (pfx, h) => { try { _vCon(_vTodas().filter(V => V.pfx === pfx)[0] || _V,
      () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const trazarEn = async (pfx, pts) => {
      const cv = g(pfx + 'cine-med'); if (!cv) return false;
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(170); return true;
    };
    const tri = (Wd, Ht) => { const p=[],cx=300,yb=235,x0=cx-Wd/2,x1=cx+Wd/2,ya=yb-Ht,paso=12;
      const n1=Math.ceil(Math.hypot(Wd/2,Ht)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };

    /* ── (1a) UNA VISTA: Simpson ──────────────────────────────────────────────────────── */
    aseg(pA, 'simpson'); await esp(260);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(300);
    try { _simpUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);
    const sl = pA + 'cine-der-slot';
    R.unaVistaSimpson = {
      panelPadre: (g('cine-simp-uni') && g('cine-simp-uni').parentElement) ? g('cine-simp-uni').parentElement.id : null,
      enLaColumna: !!(g('cine-simp-uni') && g('cine-simp-uni').parentElement && g('cine-simp-uni').parentElement.id === sl),
      claseEnPanel: !!(g('cine-simp-uni') && g('cine-simp-uni').classList.contains('cine-simp-enpanel')),
      visible: vis(g('cine-simp-uni')),
      /* 1a: NO hay tabla integrada abajo -ningun hijo de cine-modal con una tabla de resultado- */
      filaSuelta: !!g(pA + 'cine-simp-fila'),
      /* los botones viajan con la tabla */
      botones: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni [data-simpu]'),
        b => ({ t: lim(txt(b)).slice(0,26), enColumna: !!b.closest('#' + sl) })),
      col: W(pA + 'cine-col'), slot: W(sl),
      tabla: desborde('#cine-simp-uni table'),
      filas: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni tbody tr'),
        tr => lim(txt(tr)).slice(0, 80)),
      circulos: document.querySelectorAll('#cine-simp-uni [data-med-circ],#cine-simp-uni [data-simp-circ]').length,
      /* 1f: el texto del panel guia */
      textoGuia: (function () { const t = lim(txt(g(pA + 'cine-med-barra')));
        const i = t.indexOf('Par completo'); return i < 0 ? null : t.slice(i, i + 110); })()
    };

    /* ── (1d) al cambiar de herramienta la tabla de Simpson se va y los datos quedan ──── */
    aseg(pA, 'area'); await esp(340);
    R.conArea = { simpUniVisible: vis(g('cine-simp-uni')), aivUniVisible: vis(g('cine-aiv-uni')),
                  /* y la tabla del Area, sin medir nada */
                  tablasMed: (function () { let n = 0;
                    document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => { if (vis(t)) n++; }); return n; })() };
    aseg(pA, 'simpson'); await esp(340);
    R.vuelveSimpson = { visible: vis(g('cine-simp-uni')),
      filas: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni tbody tr'),
        tr => lim(txt(tr)).slice(0, 60)) };

    /* ── (1a) UNA VISTA: volumen de la AI ─────────────────────────────────────────────── */
    aseg(pA, 'aivol'); await esp(300);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(200);
    await trazarEn(pA, tri(175, 200));
    _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(400);
    R.unaVistaAI = {
      enLaColumna: !!(g('cine-aiv-uni') && g('cine-aiv-uni').parentElement && g('cine-aiv-uni').parentElement.id === sl),
      visible: vis(g('cine-aiv-uni')),
      filaSuelta: !!g(pA + 'cine-aiv-fila'),
      tabla: desborde('#cine-aiv-uni table'),
      filas: Array.prototype.map.call(document.querySelectorAll('#cine-aiv-uni tbody tr'),
        tr => lim(txt(tr)).slice(0, 70)),
      circulos: document.querySelectorAll('#cine-aiv-uni [data-med-circ]').length,
      textoGuia: (function () { const t = lim(txt(g(pA + 'cine-med-barra')));
        const i = t.indexOf('ya está medida'); return i < 0 ? null : t.slice(Math.max(0,i-26), i + 80); })()
    };
    /* desborde del DOCUMENTO: lo que 1e prohibe */
    R.scrollDoc = { x: document.documentElement.scrollWidth - document.documentElement.clientWidth,
                    modalX: (function () { const m = g('cine-modal');
                      return m ? m.scrollWidth - m.clientWidth : null; })() };

    /* ── (1c) LA SEGUNDA PUERTA: dos ventanas en UNA vista, las DOS en su columna ─────── */
    aseg(pA, 'simpson'); await esp(260);
    try { _vCon(_vistaA, () => medSimpsonSegundaVista()); } catch (e) {}
    await esp(240);
    await trazarEn(pA, tri(140, 185)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pA, tri(100, 165)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(340);
    try { _simpUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);
    R.dosVentanasUnaVista = {
      nombres: (_vistaA.simp && _vistaA.simp.nombres) || null,
      filasEnColumna: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni tbody tr'),
        tr => lim(txt(tr)).slice(0, 60)),
      enLaColumna: !!(g('cine-simp-uni') && g('cine-simp-uni').parentElement && g('cine-simp-uni').parentElement.id === sl)
    };

    /* ── (1b) DOS VISTAS ─────────────────────────────────────────────────────────────── */
    const UU = 'estudio-l25t1';
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const reg = { id:'c-l25t1', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140);
    await imgRestaurar(UU);
    await esp(200);
    const pr = vistaBAbrir();
    await esp(640);
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(860); }
    try { await pr; } catch (e) {}
    await esp(460);
    R.dosVistas = !!_vistaB;
    if (!_vistaB) { R.ABORTA = 'sin vista B'; return R; }
    const pB = _vistaB.pfx;
    /* se rehace la vista A con UNA sola ventana para el caso normal */
    try { _vCon(_vistaA, () => medSimpsonReiniciar()); } catch (e) {}
    await esp(260);
    aseg(pA, 'simpson'); await esp(220);
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
    await esp(180);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(190);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(250);
    aseg(pB, 'simpson'); await esp(240);
    try { _vCon(_vistaB, () => medSimpsonUniVentana('a2c')); } catch (e) {}
    await esp(180);
    await trazarEn(pB, tri(140, 185)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(190);
    await trazarEn(pB, tri(100, 165)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(320);
    try { _vBiplanoPintar(); _simpUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(460);
    const slB = pB + 'cine-der-slot';
    R.dosVistasSimpson = {
      integradaPadre: (g('cine-simp-uni') && g('cine-simp-uni').parentElement) ? g('cine-simp-uni').parentElement.id : null,
      integradaAlMedio: !!(g('cine-simp-uni') && g('cine-simp-uni').parentElement && g('cine-simp-uni').parentElement.id === 'cine-modal'),
      claseEnPanel: !!(g('cine-simp-uni') && g('cine-simp-uni').classList.contains('cine-simp-enpanel')),
      /* UNA sola integrada */
      integradas: (function () { let n = 0;
        document.querySelectorAll('#cine-modal > div').forEach(d => {
          if (d.id === 'cine-simp-uni' && vis(d)) n++; }); return n; })(),
      filasIntegrada: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni tbody tr'),
        tr => lim(txt(tr)).slice(0, 48)),
      /* la tabla de una fila en CADA columna */
      colA: { existe: !!g(pA + 'cine-simp-fila'),
              enSuSlot: !!(g(pA+'cine-simp-fila') && g(pA+'cine-simp-fila').parentElement && g(pA+'cine-simp-fila').parentElement.id === sl),
              filas: Array.prototype.map.call(document.querySelectorAll('#' + pA + 'cine-simp-fila tbody tr'), tr => lim(txt(tr)).slice(0,42)),
              desb: desborde('#' + pA + 'cine-simp-fila table') },
      colB: { existe: !!g(pB + 'cine-simp-fila'),
              enSuSlot: !!(g(pB+'cine-simp-fila') && g(pB+'cine-simp-fila').parentElement && g(pB+'cine-simp-fila').parentElement.id === slB),
              filas: Array.prototype.map.call(document.querySelectorAll('#' + pB + 'cine-simp-fila tbody tr'), tr => lim(txt(tr)).slice(0,42)),
              desb: desborde('#' + pB + 'cine-simp-fila table') },
      anchoColA: W(pA + 'cine-col'), anchoColB: W(pB + 'cine-col'),
      /* los botones se quedan con la integrada */
      botonesEnIntegrada: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni [data-simpu]'), b => lim(txt(b)).slice(0,24)),
      botonesEnColumnas: document.querySelectorAll('#' + pA + 'cine-simp-fila [data-simpu],#' + pB + 'cine-simp-fila [data-simpu]').length,
      /* los circulos, sincronizados: el MISMO estado en las dos superficies */
      circIntegrada: Array.prototype.map.call(document.querySelectorAll('#cine-simp-uni [data-simp-circ]'),
        b => ({ k: b.getAttribute('data-simp-circ'), ap: b.getAttribute('aria-pressed') })),
      circColumnas: Array.prototype.map.call(
        document.querySelectorAll('#' + pA + 'cine-simp-fila [data-simp-circ],#' + pB + 'cine-simp-fila [data-simp-circ]'),
        b => ({ k: b.getAttribute('data-simp-circ'), ap: b.getAttribute('aria-pressed') })),
      textoGuiaA: (function () { const t = lim(txt(g(pA + 'cine-med-barra')));
        const i = t.indexOf('Par completo'); return i < 0 ? null : t.slice(i, i + 110); })(),
      scrollDoc: document.documentElement.scrollWidth - document.documentElement.clientWidth
    };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
