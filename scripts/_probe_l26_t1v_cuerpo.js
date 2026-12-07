/* Lote 26 - TAREA 1, verificacion: las CUATRO areas siguen andando, el FAC, las sueltas, y el
   voto de la IM no se mueve solo. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const filasArea = () => { const o = [];
    document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => { if (!vis(t)) return;
      Array.prototype.forEach.call(t.querySelectorAll('tbody tr'), tr => {
        const r0 = lim(txt(tr)); if (/rea|FAC/.test(r0)) o.push(r0.slice(0, 48)); }); });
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
    sv('peso','70'); sv('talla','170');
    /* UNA INSUFICIENCIA MITRAL SEMBRADA: es el denominador del voto jet/AI */
    sv('im_jet_area','7.5'); await esp(200);
    R.imAntesDeAbrir = { grado: (g('im_grado')||{}).value, aiArea: (g('ai_area')||{}).value };
    _cineAbrir([mk('A4C-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    R.imAlAbrirVisor = { grado: (g('im_grado')||{}).value, aiArea: (g('ai_area')||{}).value };
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const trazarEn = async pts => {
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
    aseg('area'); await esp(300);
    /* las CUATRO con el gesto de Area, mas UNA suelta sin estructura */
    const trazos = [['ai',170,190],['ad',130,150],['vdd',150,175],['vds',120,140]];
    for (const t of trazos) {
      try { _vCon(_vistaA, () => medAreaEstructura(t[0])); } catch (e) {}
      await esp(170);
      await trazarEn(tri(t[1], t[2])); await esp(240);
    }
    R.cuatro = { filas: filasArea(),
      valores: trazos.map(t => t[0] + ':' + String(_medAreaDeEst(t[0]))),
      circulos: ['ai','ad','vdd','vds'].map(k => {
        const b = document.querySelector('[data-med-circ="area.' + k + '"]');
        return k + ':' + (b ? b.getAttribute('aria-pressed') : 'SIN'); }),
      facFila: filasArea().filter(f => /FAC/.test(f)) };
    /* los CUATRO circulos, con el gesto real */
    for (const k of ['ai','ad','vdd','vds']) {
      const b = document.querySelector('[data-med-circ="area.' + k + '"]');
      if (b) { b.click(); await esp(420); }
    }
    R.trasCuatroClics = {
      campos: { ai_area:(g('ai_area')||{}).value, ad_area:(g('ad_area')||{}).value,
                vd_area_d:(g('vd_area_d')||{}).value, vd_area_s:(g('vd_area_s')||{}).value },
      circulos: ['ai','ad','vdd','vds'].map(k => {
        const b = document.querySelector('[data-med-circ="area.' + k + '"]');
        return k + ':' + (b ? b.getAttribute('aria-pressed') : 'SIN'); }),
      imGrado: (g('im_grado')||{}).value };
    /* un contorno SIN estructura: la cuenta de sueltas sigue */
    try { _vCon(_vistaA, () => medAreaEstructura(null)); } catch (e) {}
    await esp(160);
    await trazarEn(tri(90, 110)); await esp(320);
    const b2 = lim(txt(g(pA + 'cine-med-barra')));
    R.sueltas = { texto: (function () { const m = b2.match(/Hay (\d+) contorno/); return m ? m[1] : null; })(),
      estEnMemoria: (_medAreas || []).map(a => String(a && a.est)) };
    /* el aporte NO pisa el area trazada a mano: se mide el volumen y la fila sigue con la trazada */
    aseg('aivol'); await esp(280);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(tri(185, 215)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    aseg('area'); await esp(340);
    R.noPisa = { aporte: _aivAreaDeA4C(), publicado: _medAreaDeEst('ai'),
      fila: filasArea().filter(f => /de AI/.test(f)) };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
