/* Lote 25 — TAREA 2. La tabla vacia de entrada se va; una fila por area medida con su circulo;
   la FAC sola y sin circulo; las areas se conservan al cambiar de herramienta y NO se muestran
   filas de otra herramienta. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  /* las filas de la tabla del AREA: la que el panel guia dibuja con el prefijo `areas` */
  const filasArea = () => { const o = [];
    document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => {
      if (!vis(t)) return;
      const enc = lim(txt(t.querySelector('thead')));
      Array.prototype.forEach.call(t.querySelectorAll('tbody tr'), tr => {
        const r0 = lim(txt(tr));
        if (/[Áá]rea|FAC/.test(r0)) o.push(r0.slice(0, 60)); });
    });
    return o; };
  const circulosArea = () => Array.prototype.map.call(
    document.querySelectorAll('[data-med-circ^="area."]'),
    b => ({ k: b.getAttribute('data-med-circ'), ap: b.getAttribute('aria-pressed') }));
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
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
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

    /* (A) SIN MEDIR NADA: cero filas y cero tabla. Y los sub-botones QUEDAN. */
    aseg('area'); await esp(340);
    R.sinMedir = {
      herr: _medHerr,
      filas: filasArea(),
      /* los cuatro sub-botones de estructura, que la orden manda conservar */
      subBotones: Array.prototype.map.call(
        document.querySelectorAll('[id^="' + pA + 'cine-est-area-"]'), b => lim(txt(b))),
      circulos: circulosArea().length,
      /* y los volumenes del A4C: lo que 1d saco */
      simpUniVisible: vis(g('cine-simp-uni')), aivUniVisible: vis(g('cine-aiv-uni'))
    };

    /* (B) UNA area medida: UNA fila con su circulo ROJO */
    try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(200);
    await trazar(tri(170, 200)); await esp(300);
    R.unaArea = { filas: filasArea(), circulos: circulosArea(),
                  nAreas: (_medAreas || []).length };

    /* (C) la segunda: DOS filas */
    try { _vCon(_vistaA, () => medAreaEstructura('ad')); } catch (e) {}
    await esp(200);
    await trazar(tri(130, 160)); await esp(300);
    R.dosAreas = { filas: filasArea(), circulos: circulosArea() };

    /* (D) la FAC: sale sola con las DOS areas del VD, y SIN circulo */
    R.facSinUna = { filas: filasArea().filter(f => /FAC/.test(f)) };
    try { _vCon(_vistaA, () => medAreaEstructura(_MED_EST_VD_D)); } catch (e) {}
    await esp(200);
    await trazar(tri(150, 190)); await esp(260);
    R.facConUna = { filas: filasArea().filter(f => /FAC/.test(f)) };
    try { _vCon(_vistaA, () => medAreaEstructura(_MED_EST_VD_S)); } catch (e) {}
    await esp(200);
    await trazar(tri(110, 150)); await esp(320);
    R.facConDos = { filas: filasArea().filter(f => /FAC/.test(f)),
      /* el circulo NO puede estar en la FAC: la app la calcula sola */
      circFac: (function () { let n = 0;
        document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
          if (/FAC/.test(txt(tr)) && tr.querySelector('[data-med-circ]')) n++; });
        return n; })(),
      todas: filasArea(), circulos: circulosArea() };

    /* (E) al cambiar de herramienta: las areas se CONSERVAN y no se ve ninguna fila de area */
    aseg('dist'); await esp(360);
    R.conDistancia = { herr: _medHerr, filasArea: filasArea(),
      nAreasEnMemoria: (_medAreas || []).length,
      simpUniVisible: vis(g('cine-simp-uni')), aivUniVisible: vis(g('cine-aiv-uni')) };
    aseg('vti'); await esp(340);
    R.conVti = { filasArea: filasArea(), nAreasEnMemoria: (_medAreas || []).length };
    aseg('area'); await esp(360);
    R.vuelveArea = { filas: filasArea(), circulos: circulosArea(),
                     nAreasEnMemoria: (_medAreas || []).length };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
