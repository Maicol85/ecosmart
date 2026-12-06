/* Lote 25 — TAREA 5. Ninguna fila con decimales muestra distinto de lo que el circulo escribe, y
   tocar un circulo rojo lo deja VERDE. Se recorren TODAS las filas de los dos cajones mas las
   cuatro areas y las tres de la AI. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v2) => { const e = g(id); if (e) { e.value = v2;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('A4C-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);

    /* valores con DOS decimales a proposito: es donde el defecto se ve */
    try {
      const E = _dopEstado();
      E.tri.vmaxIt = 3.17; E.tri.vciDiam = 19.43; E.tri.vciCol = '>50';
      E.ao.vmaxAo = 4.26; E.ao.diam = 21.47; E.ao.vtiTsvi = 22.43; E.ao.vtiAo = 94.27;
      E.mit.ondaE = 86.47; E.mit.ondaA = 54.33; E.mit.vtiVmCw = 134.68;
      E.pul.vmaxEp = 1.14; E.pul.diamTsvd = 18.63;
    } catch (e) {}
    try { const D = _d2Estado();
      D.vd.tapse = 15.96; D.vd.basal = 38.42; D.vi.ddvi = 49.63; D.ao.diam = 21.47;
      D.ai.diam = 37.48; D.ad.area = 17.26;
    } catch (e) {}
    try { _dopRender(); _d2Render(); } catch (e) {}
    await esp(340);

    /* el censo: lo que la fila MUESTRA contra lo que el circulo ESCRIBE */
    const censo = [];
    const _rev = (filas, etiq) => {
      (filas || []).forEach(f => {
        const campo = f[3] || f[9] || null;
        if (!campo || f[1] == null) return;
        let crudo = null, dec = null;
        try { crudo = _medCircValDe(campo); } catch (e) { crudo = 'ERR'; }
        try { dec = _medDecDe(campo); } catch (e) { dec = 'ERR'; }
        const e0 = (function () { try { return _medCircEstado(campo, crudo); } catch (x) { return null; } })();
        const m = Number(f[1]);
        /* `e0.vis` es lo que `medCircTocar` escribe al informe */
        const esc = e0 ? e0.vis : null;
        censo.push({ g: etiq, rot: String(f[0]).slice(0, 30), campo: campo,
          muestra: String(f[1]), dec: dec, escribe: esc,
          difiere: (esc != null && isFinite(m) && Math.abs(m - esc) > 1e-9) });
      });
    };
    try { _DOP_VALVULAS.forEach(V => _rev(_dopFilas(V.m), 'dop.' + V.m)); } catch (e) {}
    try { _rev(_dopFilasSueltas(), 'dop.sueltas'); } catch (e) {}
    try { Object.keys(_D2_FILAS_DE).forEach(m => _rev(_d2Filas(m), 'd2.' + m)); } catch (e) {}
    R.cajones = { n: censo.length, difieren: censo.filter(c => c.difiere),
                  nDifieren: censo.filter(c => c.difiere).length,
                  muestra: censo.slice(0, 4) };

    /* las cuatro AREAS */
    try { _vCon(_vistaA, () => { if (_medHerr !== 'area') medHerramienta('area'); }); } catch (e) {}
    await esp(300);
    const trazar = async pts => {
      const cv = g(pA + 'cine-med'); if (!cv) return false;
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(180); return true;
    };
    const tri = (Wd, Ht) => { const p=[],cx=300,yb=235,x0=cx-Wd/2,x1=cx+Wd/2,ya=yb-Ht,paso=12;
      const n1=Math.ceil(Math.hypot(Wd/2,Ht)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };
    try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(180);
    await trazar(tri(170, 200)); await esp(300);
    R.area = (function () {
      const celda = (function () { let s0 = null;
        document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
          if (/de AI/.test(txt(tr))) s0 = lim(txt(tr)); }); return s0; })();
      let crudo = null; try { crudo = _medCircValDe('area.ai'); } catch (e) {}
      const e0 = _medCircEstado('area.ai', crudo);
      return { celda: celda, dec: _medDecDe('area.ai'), crudo: crudo,
               escribe: e0 ? e0.vis : null };
    })();
    /* el GESTO REAL: tocar el circulo rojo y ver que queda VERDE */
    const cb = document.querySelector('[data-med-circ="area.ai"]');
    R.gestoArea = { antes: cb ? cb.getAttribute('aria-pressed') : null };
    if (cb) { cb.click(); await esp(520); }
    R.gestoArea.campo = (function () { const e = g('ai_area'); return e ? e.value : null; })();
    R.gestoArea.despues = (function () { const b = document.querySelector('[data-med-circ="area.ai"]');
      return b ? b.getAttribute('aria-pressed') : null; })();
    R.gestoArea.celda = (function () { let s0 = null;
      document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
        if (/de AI/.test(txt(tr))) s0 = lim(txt(tr)); }); return s0; })();

    /* el GESTO REAL sobre una fila de DOS decimales del cajon: Vmax IT */
    try { _vCon(_vistaA, () => { if (_medHerr !== 'vel') medHerramienta('vel'); }); } catch (e) {}
    await esp(260);
    try { _vCon(_vistaA, () => dopModo('tri')); } catch (e) {}
    await esp(320);
    const cv2 = document.querySelector('[data-med-circ="tri.vmaxIt"]');
    R.gestoVmaxIt = { antes: cv2 ? cv2.getAttribute('aria-pressed') : null };
    if (cv2) { cv2.click(); await esp(520); }
    R.gestoVmaxIt.campo = (function () { const e = g('vmax_it'); return e ? e.value : null; })();
    R.gestoVmaxIt.despues = (function () { const b = document.querySelector('[data-med-circ="tri.vmaxIt"]');
      return b ? b.getAttribute('aria-pressed') : null; })();

    /* y una de UN decimal: Diam TSVI, que mostraba 21.5 y guardaba 21.47 */
    try { _vCon(_vistaA, () => dopModo('ao')); } catch (e) {}
    await esp(320);
    const cd = document.querySelector('[data-med-circ="ao.diam"]');
    R.gestoDiamTSVI = { antes: cd ? cd.getAttribute('aria-pressed') : null,
      celda: (function () { let s0 = null;
        document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
          if (/Diam TSVI/.test(txt(tr))) s0 = lim(txt(tr)); }); return s0; })() };
    if (cd) { cd.click(); await esp(540); }
    R.gestoDiamTSVI.campo = (function () { const e = g('diam_tsvi'); return e ? e.value : null; })();
    R.gestoDiamTSVI.despues = (function () { const b = document.querySelector('[data-med-circ="ao.diam"]');
      return b ? b.getAttribute('aria-pressed') : null; })();
    R.gestoDiamTSVI.celdaDespues = (function () { let s0 = null;
      document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
        if (/Diam TSVI/.test(txt(tr))) s0 = lim(txt(tr)); }); return s0; })();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
