/* Lote 25 — (1f) los dos textos, en sus DOS estados, y (1e) el ancho a 390 sin desbordar. */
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
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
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
    const guia = pfx => lim(txt(g(pfx + 'cine-med-barra')));

    /* UNA vista: el texto no puede decir "mas abajo" */
    aseg(pA, 'simpson'); await esp(240);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(190);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(320);
    try { _simpUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(380);
    const gA = guia(pA);
    R.unaVista = { vistaUnica: !!_medResVistaUnica(),
      simpson: (function () { const i = gA.indexOf('Par completo'); return i < 0 ? null : gA.slice(i, i + 130); })(),
      diceMasAbajo: /m[áa]s abajo/i.test(gA) };
    aseg(pA, 'aivol'); await esp(260);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(180);
    await trazarEn(pA, tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(360);
    const gA2 = guia(pA);
    R.unaVistaAI = { ai: (function () { const i = gA2.indexOf('ya está medida');
        return i < 0 ? null : gA2.slice(Math.max(0, i - 24), i + 86); })(),
      diceMasAbajo: /m[áa]s abajo/i.test(gA2) };
    /* (1e) el ancho a este ancho de ventana, con el desborde del documento y del modal */
    R.anchos = { ventana: window.innerWidth,
      col: (function () { const e = g(pA + 'cine-col'); if (!e) return null;
        const r = e.getBoundingClientRect(); return { w: Math.round(r.width), x: Math.round(r.left), der: Math.round(r.right) }; })(),
      modal: (function () { const e = g('cine-modal'); if (!e) return null;
        const r = e.getBoundingClientRect();
        return { w: Math.round(r.width), sx: e.scrollWidth - e.clientWidth }; })(),
      docX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ovX: (function () { const e = g('cine-ov'); return e ? e.scrollWidth - e.clientWidth : null; })(),
      panelesX: (function () { const e = g('cine-paneles'); return e ? e.scrollWidth - e.clientWidth : null; })(),
      /* lo que de verdad importa: la tabla y sus celdas */
      tablaX: (function () { let m = 0, rec = 0;
        document.querySelectorAll('#cine-aiv-uni table,#cine-simp-uni table').forEach(t => {
          if (!vis(t)) return; const d = t.scrollWidth - t.clientWidth; if (d > m) m = d;
          t.querySelectorAll('td,th').forEach(c => { if (c.scrollWidth - c.clientWidth > 1) rec++; }); });
        return { desborde: m, celdas: rec }; })() };

    /* DOS vistas: ahi SI dice "mas abajo" */
    const UU = 'estudio-l251f';
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const reg = { id:'c-l251f', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140);
    await imgRestaurar(UU); await esp(200);
    const pr = vistaBAbrir(); await esp(640);
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(860); }
    try { await pr; } catch (e) {}
    await esp(460);
    if (!_vistaB) { R.ABORTA = 'sin vista B'; return R; }
    const pB = _vistaB.pfx;
    aseg(pA, 'simpson'); await esp(240);
    aseg(pB, 'simpson'); await esp(240);
    await trazarEn(pB, tri(140, 185)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(190);
    await trazarEn(pB, tri(100, 165)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(320);
    try { _simpUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);
    const gA3 = guia(pA), gB3 = guia(pB);
    R.dosVistas = { vistaUnica: !!_medResVistaUnica(),
      A: (function () { const i = gA3.indexOf('Par completo'); return i < 0 ? null : gA3.slice(i, i + 130); })(),
      B: (function () { const i = gB3.indexOf('Par completo'); return i < 0 ? null : gB3.slice(i, i + 130); })(),
      diceMasAbajoA: /m[áa]s abajo/i.test(gA3), diceMasAbajoB: /m[áa]s abajo/i.test(gB3) };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
