/* Lote 25 — (1e) el ancho REAL de la columna, SIN forzar nada, y (1c) la segunda puerta del
   defecto: las DOS ventanas declaradas dentro de UNA vista (`medSimpsonSegundaVista`), donde las
   dos filas comparten el mismo prefijo y el filtro de la columna toma la PRIMERA. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const txt = n => (n ? String(n.textContent || '') : '');
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const W = n => { const e = (typeof n === 'string') ? g(n) : n; if (!e) return null;
    const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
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

    aseg(pA, 'simpson'); await esp(260);
    /* (1e) el ancho SIN TOCAR NADA, con la herramienta que de verdad usa la columna */
    R.unaVista = { col: W(pA + 'cine-col'), slot: W(pA + 'cine-der-slot'),
                   modal: W('cine-modal'), lienzo: W(pA + 'cine-lienzo'),
                   paneles: W('cine-paneles'),
                   flexDir: (function () { const c = g('cine-paneles');
                     return c ? getComputedStyle(c).flexDirection : null; })(),
                   colVisible: vis(g(pA + 'cine-col')) };

    /* (1c) SEGUNDA PUERTA: las dos ventanas dentro de UNA vista */
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a2c')); } catch (e) {}
    await esp(200);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(260);
    /* la segunda ventana, en la MISMA vista */
    try { _vCon(_vistaA, () => medSimpsonSegundaVista()); } catch (e) {}
    await esp(260);
    R.trasSegundaVista = { nombres: (_vistaA.simp && _vistaA.simp.nombres) || null,
                           vista: (_vistaA.simp && _vistaA.simp.vista) };
    await trazarEn(pA, tri(140, 185)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pA, tri(100, 165)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(340);
    try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);

    const Fv = _simpFilasVivas();
    R.dosVentanasUnaVista = {
      nombres: (_vistaA.simp && _vistaA.simp.nombres) || null,
      filas: Fv.map(f => ({ rot:f.rot, k:f.k||null, pfx:(f.pfx===''?'(A)':f.pfx), mono:f.mono,
                            fevi:+f.m.fevi.toFixed(1) })),
      /* LA MITAD QUE IMPORTA: la columna muestra UNA sola de las dos, la PRIMERA */
      filaEnColumna: lim(txt(g(pA + 'cine-simp-fila'))).slice(0, 120),
      /* y cuantas filas monoplanares hay de esta vista */
      monosDeEstaVista: Fv.filter(f => f.mono && f.pfx === pA).length
    };
    /* el mismo recuento para la AI */
    aseg(pA, 'aivol'); await esp(300);
    R.aivUnaVista = { slot: W(pA + 'cine-der-slot'), aivUniVisible: vis(g('cine-aiv-uni')) };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
