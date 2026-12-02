(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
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
    sv('peso','70'); sv('talla','170');
    await esp(140);
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const UU = 'estudio-l22t2';
    const reg = { id:'c-l22t2', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    const lsO = CeiboCine.listar, inO = CeiboCine.indice, ldO = window._cineLoopDeDisco, imO = CeiboImg.leer;
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140); await imgRestaurar(UU); await esp(200);
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(280);
    const pr = vistaBAbrir(); await esp(640);
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(860); }
    try { await pr; } catch (e) {}
    await esp(400);
    try { const c = g('cine-paneles');
      if (c) { c.style.setProperty('flex-direction','row','important');
        Array.prototype.forEach.call(c.children, x => x.style.setProperty('display','flex','important')); } } catch (e) {}
    try { _vSlotSync(); } catch (e) {}
    await esp(380);
    R.dosVistas = !!_vistaB;
    if (!_vistaB) { R.ABORTA='sin B'; return R; }
    const pB = _vistaB.pfx;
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
    const tri = (W, H) => { const p=[],cx=300,yb=235,x0=cx-W/2,x1=cx+W/2,ya=yb-H,paso=12;
      const n1=Math.ceil(Math.hypot(W/2,H)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };

    /* === la AI en la vista A: UNA ventana -> parcial, SIN circulo === */
    aseg(pA, 'aivol'); await esp(240);
    await trazarEn(pA, tri(150, 180)); _vCon(_vistaA, () => medAivConfirmar()); await esp(320);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(300);
    R.unaVentana = { filas:_aivFilas().map(f=>({rot:f.rot,k:f.k||null,parcial:!!f.parcial,ml:+f.ml.toFixed(1)})),
      circ: Array.prototype.map.call(document.querySelectorAll('#cine-ov [data-med-circ^="aiv."]'), b=>b.getAttribute('data-med-circ')),
      filaPanelA: txt(g(pA+'cine-aiv-fila')).replace(/\s+/g,' ').trim().slice(0,90) };

    /* === la otra ventana en la vista B -> biplano y tres circulos === */
    aseg(pB, 'aivol'); await esp(240);
    /* la ventana de la B tiene que ser la OTRA */
    _vCon(_vistaB, () => { try { medAivVentana('a2c'); } catch (e) {} });
    await esp(220);
    await trazarEn(pB, tri(130, 170)); _vCon(_vistaB, () => medAivConfirmar()); await esp(320);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(360);
    const F = _aivFilas();
    R.filas = F.map(f=>({rot:f.rot,k:f.k||null,pfx:f.pfx===''?'(A)':f.pfx,mono:f.mono,parcial:!!f.parcial,ml:+f.ml.toFixed(1)}));
    R.circUni = Array.prototype.map.call(
      g('cine-aiv-uni').querySelectorAll('[data-med-circ^="aiv."]'), b=>b.getAttribute('data-med-circ'));
    R.circTotales = document.querySelectorAll('#cine-ov [data-med-circ^="aiv."]').length;
    R.aivUniPadre = (g('cine-aiv-uni') && g('cine-aiv-uni').parentElement) ? g('cine-aiv-uni').parentElement.id : null;
    R.espejos = document.querySelectorAll('[data-med-res-esp]').length;
    let nt = 0; document.querySelectorAll('#cine-ov table').forEach(t => { if (vis(t)) nt++; });
    R.tablasVisibles = nt;
    const fA = g(pA+'cine-aiv-fila'), fB = g(pB+'cine-aiv-fila');
    R.filaA = { txt: txt(fA).replace(/\s+/g,' ').trim().slice(0,90),
      circ: fA ? Array.prototype.map.call(fA.querySelectorAll('[data-med-circ]'), b=>b.getAttribute('data-med-circ')) : [] };
    R.filaB = { txt: txt(fB).replace(/\s+/g,' ').trim().slice(0,90),
      circ: fB ? Array.prototype.map.call(fB.querySelectorAll('[data-med-circ]'), b=>b.getAttribute('data-med-circ')) : [] };
    /* el indexado NO lleva circulo: se cuenta cuantas celdas de la tabla tienen uno */
    R.circEnTabla = g('cine-aiv-uni') ? g('cine-aiv-uni').querySelectorAll('tbody [data-med-circ]').length : null;
    R.filasEnTabla = g('cine-aiv-uni') ? g('cine-aiv-uni').querySelectorAll('tbody tr').length : null;

    const col = c => { const sp = c ? c.querySelector('span') : null;
      return sp ? getComputedStyle(sp).backgroundColor : null; };
    const cd = (cont, k) => cont ? cont.querySelector('[data-med-circ="'+k+'"]') : null;
    R.aivVolAntes = (g('ai_vol')||{}).value;
    R.coloresAntes = { a4c:col(cd(g('cine-aiv-uni'),'aiv.a4c')), a2c:col(cd(g('cine-aiv-uni'),'aiv.a2c')), bi:col(cd(g('cine-aiv-uni'),'aiv.bi')) };

    /* marcar el BIPLANO */
    cd(g('cine-aiv-uni'),'aiv.bi').click(); await esp(520);
    R.trasBi = { aiVol:(g('ai_vol')||{}).value, idx:(g('ai-idx')||{}).value,
      pres:{ a4c:(cd(g('cine-aiv-uni'),'aiv.a4c')||{}).getAttribute ? cd(g('cine-aiv-uni'),'aiv.a4c').getAttribute('aria-pressed') : null,
             a2c:cd(g('cine-aiv-uni'),'aiv.a2c') ? cd(g('cine-aiv-uni'),'aiv.a2c').getAttribute('aria-pressed') : null,
             bi: cd(g('cine-aiv-uni'),'aiv.bi')  ? cd(g('cine-aiv-uni'),'aiv.bi').getAttribute('aria-pressed')  : null } };

    /* marcar la A4C desde el panel de SU vista: pregunta, y la exclusividad se da vuelta */
    const bA = fA ? g(pA+'cine-aiv-fila').querySelector('[data-med-circ]') : null;
    R.hayCircEnPanelA = !!bA;
    if (bA) {
      const pOrig = window.preguntaProp; let preg = null;
      window.preguntaProp = (t, ps) => { preg = String(t) + ' || ' + (ps||[]).join(' | '); return Promise.resolve(true); };
      bA.click(); await esp(620);
      window.preguntaProp = pOrig;
      R.pregunto = preg;
      R.trasA4C = { aiVol:(g('ai_vol')||{}).value,
        pres:{ a4c:cd(g('cine-aiv-uni'),'aiv.a4c') ? cd(g('cine-aiv-uni'),'aiv.a4c').getAttribute('aria-pressed') : null,
               a2c:cd(g('cine-aiv-uni'),'aiv.a2c') ? cd(g('cine-aiv-uni'),'aiv.a2c').getAttribute('aria-pressed') : null,
               bi: cd(g('cine-aiv-uni'),'aiv.bi')  ? cd(g('cine-aiv-uni'),'aiv.bi').getAttribute('aria-pressed')  : null } };
      const bA2 = g(pA+'cine-aiv-fila') ? g(pA+'cine-aiv-fila').querySelector('[data-med-circ]') : null;
      R.panelYTablaCoinciden = !!(bA2 && cd(g('cine-aiv-uni'),'aiv.a4c') &&
        bA2.getAttribute('aria-pressed') === cd(g('cine-aiv-uni'),'aiv.a4c').getAttribute('aria-pressed'));
    }
    /* tocar el verde saca el valor */
    const bV = cd(g('cine-aiv-uni'),'aiv.a4c');
    if (bV && bV.getAttribute('aria-pressed') === 'true') { bV.click(); await esp(500);
      R.trasBorrar = { aiVol:(g('ai_vol')||{}).value, filaSigue: _aivFilas().some(f=>f.k==='a4c') }; }
    try { CeiboCine.listar = lsO; CeiboCine.indice = inO; window._cineLoopDeDisco = ldO; CeiboImg.leer = imO; } catch (e) {}
    try { const c = g('cine-paneles'); if (c) { c.style.removeProperty('flex-direction');
      Array.prototype.forEach.call(c.children, x => x.style.removeProperty('display')); } } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(200);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e && e.stack || '').slice(0, 500); }
  return R;
})()
