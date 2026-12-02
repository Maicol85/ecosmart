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
    /* fevi_met: la opcion nueva */
    R.feviMetOpc = g('fevi_met') ? Array.prototype.map.call(g('fevi_met').options, o => o.value) : null;

    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const UU = 'estudio-l22t1';
    const reg = { id:'c-l22t1', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    const lsO = CeiboCine.listar, inO = CeiboCine.indice, ldO = window._cineLoopDeDisco, imO = CeiboImg.leer;
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140);
    await imgRestaurar(UU);
    await esp(200);
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(280);
    /* la vista B por la puerta real */
    const pr = vistaBAbrir();
    await esp(640);
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(860); }
    try { await pr; } catch (e) {}
    await esp(420);
    /* ancho de escritorio a mano: el arnes de la sonda no tiene __t */
    try { const c = g('cine-paneles');
      if (c) { c.style.setProperty('flex-direction','row','important');
        Array.prototype.forEach.call(c.children, x => x.style.setProperty('display','flex','important')); } } catch (e) {}
    try { _vSlotSync(); } catch (e) {}
    await esp(400);
    R.dosVistas = !!_vistaB;
    const pB = _vistaB ? _vistaB.pfx : 'b-';
    R.dosColumnas = vis(g(pA + 'cine-col')) && vis(g(pB + 'cine-col'));
    if (!_vistaB) { R.ABORTA = 'sin vista B'; return R; }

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

    aseg(pA, 'simpson'); await esp(220);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(240);
    aseg(pB, 'simpson'); await esp(220);
    await trazarEn(pB, tri(140, 185)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pB, tri(100, 165)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(300);
    try { _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(380);

    const F = _simpFilasVivas();
    R.filas = F.map(f => ({ rot:f.rot, k:f.k||null, pfx:f.pfx===''?'(A)':f.pfx, mono:f.mono,
      vfd:+f.m.vfd.toFixed(1), vfs:+f.m.vfs.toFixed(1), fevi:+f.m.fevi.toFixed(1) }));
    R.nFilas = F.length;
    R.hayBiplano = F.some(f => !f.mono);

    /* === la duplicacion: cuantas tablas y cuantas veces el valor del biplano === */
    const bip = F.filter(f => !f.mono)[0];
    if (bip) {
      const pat = bip.m.fevi.toFixed(1);
      let hojas = 0;
      document.querySelectorAll('#cine-ov div,#cine-ov td,#cine-ov span').forEach(d => {
        if (!vis(d)) return; if (d.children.length) return;
        if (String(d.textContent||'').indexOf(pat) >= 0) hojas++; });
      R.hojasConBiplano = hojas;
    }
    let nt = 0; document.querySelectorAll('#cine-ov table').forEach(t => { if (vis(t)) nt++; });
    R.tablasVisibles = nt;
    R.espejos = document.querySelectorAll('[data-med-res-esp]').length;
    R.simpUniPadre = (g('cine-simp-uni') && g('cine-simp-uni').parentElement) ? g('cine-simp-uni').parentElement.id : null;
    R.bipPadre = (g('cine-biplano') && g('cine-biplano').parentElement) ? g('cine-biplano').parentElement.id : null;

    /* === la fila por vista: cada panel con la SUYA === */
    const fA = g(pA + 'cine-simp-fila'), fB = g(pB + 'cine-simp-fila');
    R.filaA = { existe:!!fA, enSuSlot: !!(fA && fA.parentElement && fA.parentElement.id === pA+'cine-der-slot'),
                txt: txt(fA).replace(/\s+/g,' ').trim().slice(0,120),
                circ: fA ? Array.prototype.map.call(fA.querySelectorAll('[data-simp-circ]'), b=>b.getAttribute('data-simp-circ')) : [] };
    R.filaB = { existe:!!fB, enSuSlot: !!(fB && fB.parentElement && fB.parentElement.id === pB+'cine-der-slot'),
                txt: txt(fB).replace(/\s+/g,' ').trim().slice(0,120),
                circ: fB ? Array.prototype.map.call(fB.querySelectorAll('[data-simp-circ]'), b=>b.getAttribute('data-simp-circ')) : [] };
    /* ninguna de las dos filas nombra la ventana de la otra */
    R.filaANoDiceLaOtra = !!(fA && txt(fA).indexOf('A2C') < 0);
    R.filaBNoDiceLaOtra = !!(fB && txt(fB).indexOf('A4C') < 0);

    /* === los circulos: tres en la tabla del medio, uno por panel === */
    const enUni = Array.prototype.map.call(g('cine-simp-uni').querySelectorAll('[data-simp-circ]'), b=>b.getAttribute('data-simp-circ'));
    R.circUni = enUni;
    R.circTotales = document.querySelectorAll('#cine-ov [data-simp-circ]').length;
    const col = c => { const sp = c ? c.querySelector('span') : null;
      return sp ? getComputedStyle(sp).backgroundColor : null; };
    const circDe = (cont, k) => cont ? cont.querySelector('[data-simp-circ="'+k+'"]') : null;
    R.coloresAntes = { a4cUni: col(circDe(g('cine-simp-uni'),'a4c')),
                       a2cUni: col(circDe(g('cine-simp-uni'),'a2c')),
                       biUni:  col(circDe(g('cine-simp-uni'),'bi')),
                       filaA:  col(fA ? fA.querySelector('[data-simp-circ]') : null) };

    /* === marcar el BIPLANO: los tres campos y el metodo === */
    R.appAntes = { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value,
                   fevi:(g('fevi')||{}).value, met:(g('fevi_met')||{}).value,
                   volLat:(g('vol_lat')||{}).value, vauto:(g('vauto-vol-lat')||{}).value };
    circDe(g('cine-simp-uni'),'bi').click();
    await esp(520);
    R.appTrasBi = { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value,
                    fevi:(g('fevi')||{}).value, met:(g('fevi_met')||{}).value,
                    volLat:(g('vol_lat')||{}).value, vauto:(g('vauto-vol-lat')||{}).value };
    R.coloresTrasBi = { a4cUni: col(circDe(g('cine-simp-uni'),'a4c')),
                        a2cUni: col(circDe(g('cine-simp-uni'),'a2c')),
                        biUni:  col(circDe(g('cine-simp-uni'),'bi')),
                        filaA:  col(g(pA+'cine-simp-fila') ? g(pA+'cine-simp-fila').querySelector('[data-simp-circ]') : null),
                        filaB:  col(g(pB+'cine-simp-fila') ? g(pB+'cine-simp-fila').querySelector('[data-simp-circ]') : null) };
    R.presBi = { a4c: circDe(g('cine-simp-uni'),'a4c') ? circDe(g('cine-simp-uni'),'a4c').getAttribute('aria-pressed') : null,
                 a2c: circDe(g('cine-simp-uni'),'a2c') ? circDe(g('cine-simp-uni'),'a2c').getAttribute('aria-pressed') : null,
                 bi:  circDe(g('cine-simp-uni'),'bi')  ? circDe(g('cine-simp-uni'),'bi').getAttribute('aria-pressed')  : null };

    /* === marcar la A4C desde el PANEL DE SU VISTA: exclusividad y sincronia === */
    const bA = g(pA+'cine-simp-fila') ? g(pA+'cine-simp-fila').querySelector('[data-simp-circ]') : null;
    R.hayCircEnPanelA = !!bA;
    if (bA) {
      /* la app ya tiene la terna del biplano: tocar la A4C PREGUNTA */
      const pOrig = window.preguntaProp;
      let preguntado = null;
      window.preguntaProp = (t, ps) => { preguntado = String(t) + ' || ' + (ps||[]).join(' | '); return Promise.resolve(true); };
      bA.click();
      await esp(620);
      window.preguntaProp = pOrig;
      R.preguntoAlSustituir = preguntado;
      R.appTrasA4C = { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value,
                       fevi:(g('fevi')||{}).value, met:(g('fevi_met')||{}).value };
      R.presA4C = { a4c: circDe(g('cine-simp-uni'),'a4c') ? circDe(g('cine-simp-uni'),'a4c').getAttribute('aria-pressed') : null,
                    a2c: circDe(g('cine-simp-uni'),'a2c') ? circDe(g('cine-simp-uni'),'a2c').getAttribute('aria-pressed') : null,
                    bi:  circDe(g('cine-simp-uni'),'bi')  ? circDe(g('cine-simp-uni'),'bi').getAttribute('aria-pressed')  : null };
      const bA2 = g(pA+'cine-simp-fila') ? g(pA+'cine-simp-fila').querySelector('[data-simp-circ]') : null;
      R.panelAYTablaCoinciden = !!(bA2 && circDe(g('cine-simp-uni'),'a4c') &&
        bA2.getAttribute('aria-pressed') === circDe(g('cine-simp-uni'),'a4c').getAttribute('aria-pressed'));
    }

    /* === tocar el VERDE: saca los tres y deja el metodo === */
    const bV = circDe(g('cine-simp-uni'),'a4c');
    if (bV && bV.getAttribute('aria-pressed') === 'true') {
      bV.click();
      await esp(520);
      R.appTrasBorrar = { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value,
                          fevi:(g('fevi')||{}).value, met:(g('fevi_met')||{}).value };
      R.filaSigueEnElVisor = !!(_simpFilasVivas().filter(f=>f.mono && f.k==='a4c')[0]);
    }

    /* === los textos que salieron === */
    const tUni = txt(g('cine-simp-uni'));
    R.sinMonoplanarCartel = tUni.indexOf('Es monoplanar') < 0;
    R.sinIntegrarBoton = !g('cine-biplano-integ') && !g('cine-simp-integ-u');
    R.sinPregBiplano = txt(g('cine-ov')).indexOf('Integrás la FEVI biplano') < 0;
    R.colsTabla = g('cine-simp-uni') && g('cine-simp-uni').querySelector('thead tr')
      ? g('cine-simp-uni').querySelectorAll('thead th').length : null;
    try { CeiboCine.listar = lsO; CeiboCine.indice = inO; window._cineLoopDeDisco = ldO; CeiboImg.leer = imO; } catch (e) {}
    try { const c = g('cine-paneles'); if (c) { c.style.removeProperty('flex-direction');
      Array.prototype.forEach.call(c.children, x => x.style.removeProperty('display')); } } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(200);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e && e.stack || '').slice(0, 500); }
  return R;
})()
