/* Diagnostico: por que el clic del tacho no abre el cartel. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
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
    try { _vCon(_vistaA, () => { if (_medHerr !== 'aivol') medHerramienta('aivol'); }); } catch (e) {}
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
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(180);
    await trazar(tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(380);

    /* se instrumenta el camino entero */
    R.pre = { tacho: !!document.querySelector('[data-aiv-borrar]'),
              fn: typeof window.medAivBorrarFila,
              preg: typeof window.preguntaProp,
              ubic: !!_aivUbicar('a4c'),
              simpV: !!_SIMP_VISTAS.filter(x => x.k === 'a4c')[0] };
    let llamada = null, err = null;
    const orig = window.medAivBorrarFila;
    window.medAivBorrarFila = function (k) { llamada = k; try { return orig.apply(this, arguments); }
      catch (e) { err = String(e && e.message || e); } };
    /* y se escucha si el oyente delegado ve el clic */
    let visto = null;
    document.addEventListener('click', function (ev) {
      const t = ev.target && ev.target.closest ? ev.target.closest('[data-aiv-borrar]') : null;
      if (t) visto = t.getAttribute('data-aiv-borrar');
    }, true);
    const b = document.querySelector('[data-aiv-borrar="a4c"]');
    R.boton = b ? { enDoc: document.contains(b), vis: vis(b),
      padre: b.parentElement ? (b.parentElement.tagName + '#' + (b.parentElement.id||'')) : null,
      dentroDeBarra: !!b.closest('[id$="cine-med-barra"]'),
      dentroDeAiv: !!b.closest('#cine-aiv-uni'),
      pe: getComputedStyle(b).pointerEvents } : null;
    if (b) b.click();
    await esp(520);
    R.tras = { vioElClic: visto, llamoLaFuncion: llamada, error: err,
      cartel: (function () { const o = Array.prototype.filter.call(
        document.querySelectorAll('[data-borr-conf]'), vis); return o.length; })(),
      cartelCualquiera: document.querySelectorAll('[data-borr-conf]').length,
      trazo: !!_aivUbicar('a4c') };
    window.medAivBorrarFila = orig;
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
