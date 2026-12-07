/* Lote 26 - TAREA 2: la MATRIZ de que se ve con cada una de las cuatro herramientas 2D, con UNA
   vista y con DOS. La escena trae biplano real -ventanas distintas en cada vista- que es lo que
   hace aparecer la tabla integrada del Simpson. SOLO LEE. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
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
    const aseg = (V, h) => { try { _vCon(V, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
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
    /* la foto de una herramienta: que nodos de resultado se ven */
    const foto = (pB) => ({
      panelSimpson: vis(g('cine-simp-uni')),
      biplano: vis(g('cine-biplano')),
      panelAI: vis(g('cine-aiv-uni')),
      filaSimpA: vis(g(pA + 'cine-simp-fila')),
      filaAivA: vis(g(pA + 'cine-aiv-fila')),
      filaSimpB: pB == null ? null : vis(g(pB + 'cine-simp-fila')),
      filaAivB: pB == null ? null : vis(g(pB + 'cine-aiv-fila')),
      tablaAreas: /rea de A|rea VD/.test(lim(txt(g(pA + 'cine-med-barra'))))
    });
    const matriz = async (pB) => { const o = {};
      for (const h of ['dist','area','aivol','simpson']) {
        aseg(_vistaA, h); if (pB != null) aseg(_vistaB, h);
        await esp(360);
        try { _simpUniPintar(); _aivUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
        await esp(280);
        o[h] = foto(pB);
      }
      return o; };

    /* ══ UNA VISTA: Simpson de una ventana + volumen AI de dos + un area ══ */
    aseg(_vistaA, 'simpson'); await esp(260);
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(180);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(300);
    aseg(_vistaA, 'aivol'); await esp(260);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(pA, tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(250);
    try { _vCon(_vistaA, () => medAivVentana('a2c')); } catch (e) {}
    await esp(170);
    await trazarEn(pA, tri(150, 180)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    aseg(_vistaA, 'area'); await esp(240);
    try { _vCon(_vistaA, () => medAreaEstructura('ad')); } catch (e) {}
    await esp(160);
    await trazarEn(pA, tri(130, 150)); await esp(280);
    R.unaVista = await matriz(null);

    /* ══ DOS VISTAS, con BIPLANO real: A en A4C y B en A2C ══ */
    const UU = 'estudio-l26t2';
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const reg = { id:'c-l26t2', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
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
    R.dosVistas = !!_vistaB;
    if (!_vistaB) { R.ABORTA = 'sin vista B'; return R; }
    const pB = _vistaB.pfx;
    R.unicaConDos = (typeof _medResVistaUnica === 'function') ? !!_medResVistaUnica() : null;
    /* la vista A se rehace con UNA ventana (A4C) y la B con la A2C: eso da biplano */
    try { _vCon(_vistaA, () => medSimpsonReiniciar()); } catch (e) {}
    await esp(240);
    aseg(_vistaA, 'simpson'); await esp(200);
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(180);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(240);
    aseg(_vistaB, 'simpson'); await esp(240);
    try { _vCon(_vistaB, () => medSimpsonUniVentana('a2c')); } catch (e) {}
    await esp(170);
    await trazarEn(pB, tri(140, 185)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(180);
    await trazarEn(pB, tri(100, 165)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(320);
    /* y el volumen de la AI: A4C en la vista A, A2C en la vista B */
    aseg(_vistaB, 'aivol'); await esp(260);
    try { _vCon(_vistaB, () => medAivVentana('a2c')); } catch (e) {}
    await esp(170);
    await trazarEn(pB, tri(155, 185)); _vCon(_vistaB, () => medAivConfirmar()); await esp(300);
    try { _vBiplanoPintar(); _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(460);
    R.hayBiplano = (function () { try { return !!_vBiplanoDatos(); } catch (e) { return null; } })();
    R.dosVistasMatriz = await matriz(pB);
    /* y la mezcla que la decision hace visible: A en Simpson, B en Distancia */
    aseg(_vistaA, 'simpson'); aseg(_vistaB, 'dist'); await esp(420);
    try { _vBiplanoPintar(); _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(320);
    R.mezcla = foto(pB);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.PILA = String(e && e.stack || '').slice(0, 300); }
  return R;
})()
