/* Lote 26 - TAREA 5: el censo de que filas con circulo muestran «en la app: X» cuando difieren,
   por familia. Se siembra en el informe un valor DISTINTO del que el visor tiene, que es la unica
   condicion en que esa linea corresponde. SOLO LEE. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  /* las filas VISIBLES que llevan circulo, con su texto y si traen la nota */
  const censo = () => { const o = [];
    document.querySelectorAll('#cine-ov table tbody tr').forEach(tr => {
      if (!vis(tr)) return;
      const cm = tr.querySelector('[data-med-circ]'), cs = tr.querySelector('[data-simp-circ]');
      if (!cm && !cs) return;
      const t = lim(txt(tr));
      o.push({ clave: cm ? cm.getAttribute('data-med-circ') : ('simp:' + cs.getAttribute('data-simp-circ')),
               fila: t.slice(0, 54), nota: /en la app:/.test(t),
               aria: (cm || cs).getAttribute('aria-pressed') });
    });
    return o; };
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
    _cineAbrir([mk('fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const asegG = gr => { try { _vCon(_vistaA, () => { if (_medGrupo !== gr) medGrupoToggle(gr); }); } catch (e) {} };
    const trazarEn = async pts => {
      const cv = g(pA + 'cine-med'); if (!cv) return false;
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

    /* ══ (1) EL CAJON DOPPLER: valores en el visor y OTROS en el informe ══ */
    asegG('dop'); await esp(240);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'mit') dopModo('mit'); }); } catch (e) {}
    await esp(280);
    try { const E = _dopEstado();
      E.mit.triv = 95; E.mit.tde = 210; E.mit.pht = 130; E.mit.vmaxIm = 5.2; } catch (e) {}
    sv('triv','80'); sv('tde','190'); sv('thp','110'); sv('im_vmax','4.8');
    await esp(240);
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(380);
    R.doppler = censo();
    /* ══ (2) EL CAJON 2D ══ */
    asegG('2d'); await esp(420);
    /* `d2Modo` es un TOGGLE, igual que `dopModo`: se ASEGURA el modo en vez de llamarlo a secas. */
    try { _vCon(_vistaA, () => { const E = _d2Estado(); if (E.modo !== 'vd') d2Modo('vd'); }); } catch (e) {}
    await esp(320);
    try { if (typeof _d2Poner === 'function') _vCon(_vistaA, () => {
      _d2Poner('vd.medio', 38.4); _d2Poner('vd.longit', 72.1); _d2Poner('ao.cayado', 29.3); }); } catch (e) {}
    sv('vd_mid','34'); sv('vd_long','68'); sv('diam_cayado','26');
    await esp(240);
    try { _vCon(_vistaA, () => _d2Render()); } catch (e) {}
    await esp(380);
    R.d2 = censo();
    /* ══ (3) LAS AREAS ══ */
    aseg('area'); await esp(260);
    try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(160);
    await trazarEn(tri(170, 190)); await esp(300);
    sv('ai_area','18.5'); await esp(300);
    try { _vCon(_vistaA, () => _medRender()); } catch (e) {}
    await esp(380);
    R.areas = censo();
    /* ══ (4) EL VOLUMEN DE LA AI ══ */
    aseg('aivol'); await esp(280);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    sv('ai_vol','52'); await esp(260);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(380);
    R.volAI = censo();
    /* ══ (5) EL SIMPSON ══ */
    aseg('simpson'); await esp(280);
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(180);
    await trazarEn(tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(300);
    sv('vdfvi','99'); sv('vsfvi','44'); sv('fevi','61'); await esp(300);
    try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);
    R.simpson = censo();
    R.simpsonEstado = (function () { try {
      const F = _simpFilasVivas();
      return F.map(f => ({ k: f.k, mono: !!f.mono,
        est: (function () { const e = _simpCircEstado(f.m); return e ? { caso: e.caso, difieren: e.difieren } : null; })() }));
    } catch (e) { return 'ERR:' + e.message; } })();
    /* ══ EL RESUMEN DEL CENSO ══ */
    const todas = [].concat(R.doppler, R.d2, R.areas, R.volAI, R.simpson);
    const porClave = {};
    todas.forEach(f => { if (!porClave[f.clave] || f.nota) porClave[f.clave] = f; });
    const L = Object.keys(porClave).map(k => porClave[k]);
    R.resumen = { total: L.length,
      conNota: L.filter(f => f.nota).map(f => f.clave),
      sinNota: L.filter(f => !f.nota).map(f => f.clave) };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.PILA = String(e && e.stack||'').slice(0,300); }
  return R;
})()
