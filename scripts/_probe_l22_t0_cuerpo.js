(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const txtVis = n => (n && vis(n)) ? String(n.textContent || '') : '';
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = (n, c) => ({ nombre:n, cuadros:(c==null?8:c),
      d:{ frags:Array((c==null?8:c)).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170');
    await esp(120);

    /* ===== A. SIMPSON: el estado de HOY, con las dos vistas y el par completo en cada una ==== */
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const UU = 'estudio-l22t0';
    const reg = { id:'c-l22t0', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    const lsO = CeiboCine.listar, inO = CeiboCine.indice, ldO = window._cineLoopDeDisco, imO = CeiboImg.leer;
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140);
    await imgRestaurar(UU);
    await esp(200);
    _cineAbrir([mk('A4C-fix'), mk('A2C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(260);
    try { vistaBAbrir(); } catch (e) {}
    await esp(520);
    const pB = (_vistaB && _vistaB.pfx) ? _vistaB.pfx : 'b-';
    R.dosVistas = !!_vistaB;
    /* El contorno que _simpAceptar espera: media elipse de anillo a anillo. */
    const cont = (an, la) => { const p = []; const N = 40;
      for (let i = 0; i <= N; i++) { const t = Math.PI * i / N;
        p.push({ x: 300 + an/2 * Math.cos(t), y: 100 + la * Math.sin(t) }); }
      return p; };
    const trazar = (V, an, la) => _vCon(V, () => { const m = _simpAceptar(cont(an, la));
      if (m) return m; medSimpsonConfirmar(); return null; });
    _vCon(_vistaA, () => { medHerramienta('simpson'); });
    await esp(180);
    _vCon(_vistaA, () => { _simpAceptar(cont(170, 190)); medSimpsonConfirmar();
                           _simpAceptar(cont(130, 170)); medSimpsonConfirmar(); });
    _vCon(_vistaB, () => { medHerramienta('simpson'); });
    await esp(180);
    _vCon(_vistaB, () => { _simpAceptar(cont(150, 180)); medSimpsonConfirmar();
                           _simpAceptar(cont(110, 160)); medSimpsonConfirmar(); });
    await esp(420);
    try { _vBiplanoPintar(); } catch (e) {}
    await esp(240);
    const AB = (typeof _vBiplanoDatos === 'function') ? _vBiplanoDatos() : null;
    R.biplanoHay = !!AB;
    R.biplanoFevi = AB ? Number(AB.fevi.toFixed(1)) : null;
    R.filasVivas = (typeof _simpFilasVivas === 'function') ? _simpFilasVivas().map(f => f.rot) : null;
    /* Cuantas VECES aparece el valor del biplano en pantalla, y cuantas tablas se ven. */
    if (AB) {
      const pat = AB.fevi.toFixed(1);
      let n = 0;
      document.querySelectorAll('#cine-ov table').forEach(t => { if (vis(t) && String(t.textContent||'').indexOf(pat) >= 0) n++; });
      R.tablasConBiplano = n;
      let m = 0;
      document.querySelectorAll('#cine-ov div,#cine-ov td,#cine-ov span').forEach(d => {
        if (!vis(d)) return; if (d.children.length) return;
        if (String(d.textContent||'').indexOf(pat) >= 0) m++; });
      R.hojasConBiplano = m;
    }
    let nt = 0; document.querySelectorAll('#cine-ov table').forEach(t => { if (vis(t)) nt++; });
    R.tablasVisibles = nt;
    R.circSimpson = document.querySelectorAll('#cine-ov [data-med-circ^="simp"],#cine-ov [data-med-circ^="vi."]').length;
    R.circTodos = Array.prototype.map.call(document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));
    R.btnBiplanoInteg = !!g('cine-biplano-integ');
    R.btnBiplanoIntegVis = vis(g('cine-biplano-integ'));
    R.btnIntegU = !!g('cine-simp-integ-u');
    const tUni = txtVis(g('cine-simp-uni'));
    R.textoMonoplanar = tUni.indexOf('Es monoplanar') >= 0;
    R.cabeceraVFD = tUni.indexOf('VFD') >= 0 && tUni.indexOf('FEVI') >= 0;
    R.simpUniPadre = (g('cine-simp-uni') && g('cine-simp-uni').parentElement) ? g('cine-simp-uni').parentElement.id : null;
    R.bipPadre = (g('cine-biplano') && g('cine-biplano').parentElement) ? g('cine-biplano').parentElement.id : null;
    R.espejos = document.querySelectorAll('[data-med-res-esp]').length;
    /* Los campos de la app: el Simpson NO los escribe hoy, salvo la FEVI por el boton. */
    R.appVdfvi = (g('vdfvi')||{}).value || '';
    R.appVsfvi = (g('vsfvi')||{}).value || '';
    R.appFevi = (g('fevi')||{}).value || '';
    R.feviMetOpc = g('fevi_met') ? Array.prototype.map.call(g('fevi_met').options, o => o.value) : null;

    /* ===== B. VOLUMEN AI: cuantos circulos tiene hoy ===== */
    _vCon(_vistaA, () => { medHerramienta('aivol'); });
    await esp(200);
    _vCon(_vistaA, () => { _medTrazo && null; });
    R.aivCircHoy = document.querySelectorAll('#cine-ov [data-med-circ^="aiv."]').length;

    /* ===== C. TAREA 5b: la barra de reproducir con una imagen FIJA ===== */
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    _cineAbrir([mk('fija-1cuadro', 1)]);
    await esp(420);
    const p1 = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    R.fija_esFija = !!(_vistaA && _vistaA.esFija);
    R.fija_cuadros = (_vistaA && _vistaA.datos && _vistaA.datos.loops && _vistaA.datos.loops[0])
      ? (_vistaA.datos.loops[0].cuadros || (_vistaA.datos.loops[0].d && _vistaA.datos.loops[0].d.frags.length)) : null;
    R.fija_ctrlVisible = vis(g(p1 + 'cine-ctrl'));
    R.fija_playVisible = vis(g(p1 + 'cine-play'));
    R.fija_sliderVisible = vis(g(p1 + 'cine-slider'));
    R.fija_numTexto = txtVis(g(p1 + 'cine-num')).trim();
    R.fija_fprevVisible = vis(g(p1 + 'cine-fprev'));
    R.fija_prevLoopVisible = vis(g(p1 + 'cine-prev'));
    try { CeiboCine.listar = lsO; CeiboCine.indice = inO; window._cineLoopDeDisco = ldO; CeiboImg.leer = imO; } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(200);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e && e.stack || '').slice(0, 400); }
  return R;
})()
