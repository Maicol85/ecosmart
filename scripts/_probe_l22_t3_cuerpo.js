(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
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

    /* ===== 1. EL MAPA DECLARADO: los 30 pares, con su campo EXISTENTE y su unidad ===== */
    R.nDecl = Object.keys(_MED_APP_DECL).length;
    const faltan = [], resuelven = [];
    Object.keys(_MED_APP_DECL).forEach(k => {
      const id = _MED_APP_DECL[k];
      if (!g(id)) faltan.push(k + '->' + id);
      if (_medAppCampo(k) !== id) resuelven.push(k);
    });
    R.camposQueNoExisten = faltan;
    R.paresQueNoResuelven = resuelven;
    /* Ninguna de las tres fuentes viejas cambio de campo. */
    const pisados = [];
    [['_D2_BANDA_DE', typeof _D2_BANDA_DE !== 'undefined' ? _D2_BANDA_DE : null],
     ['_DOP_BANDA_DE', typeof _DOP_BANDA_DE !== 'undefined' ? _DOP_BANDA_DE : null],
     ['_AIV_APP_DE', _AIV_APP_DE]].forEach(par => {
      const t = par[1]; if (!t) return;
      for (const k in t) if (_medAppCampo(k) !== t[k]) pisados.push(par[0] + ':' + k);
    });
    R.fuentesViejasPisadas = pisados;
    /* La Vmax ET queda SIN par, declarada: unidades distintas. */
    R.vmaxEtSinPar = _medAppCampo('tri.vmaxEt') === null;
    /* El censo del oyente incluye los campos nuevos. */
    R.censoTieneDiamCayado = !!_medCircCampoApp('diam_cayado');
    R.censoTieneAiArea = !!_medCircCampoApp('ai_area');
    R.censoTieneEtThp = !!_medCircCampoApp('et_thp');

    /* ===== 2. CEBADO: el campo de la app llega a la fila ===== */
    sv('diam_cayado','28'); sv('vd_mid','33'); sv('thp','55'); sv('et_thp','210');
    sv('ip_vmax','2.4'); sv('ao_fc','72'); sv('em_vtimit','19'); sv('itv_mitral','21');
    await esp(160);
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(280);
    R.cebado = {
      cayado: _d2Valor('ao.cayado'), vdMedio: _d2Valor('vd.medio'),
      thp: _dopEstado().mit.pht, etThp: _dopEstado().tri.thpVt,
      ipVmax: _dopEstado().pul.vmaxIp, fc: _dopEstado().gen.fc,
      vtiVm: _dopEstado().mit.vtiVm, vtiVmCw: _dopEstado().mit.vtiVmCw
    };

    /* ===== 3. LOS CIRCULOS SE DIBUJAN: 2D y Doppler ===== */
    _vCon(_vistaA, () => { medHerramienta('dist'); d2Modo('ao'); });
    await esp(240);
    R.circ2dAo = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));
    _vCon(_vistaA, () => { d2Modo('vd'); });
    await esp(200);
    R.circ2dVd = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));
    _vCon(_vistaA, () => { medHerramienta('vel'); dopModo('mit'); });
    await esp(240);
    R.circMit = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));
    R.rotMit = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov .med-tabla tbody tr'), t => (t.children[0] ? String(t.children[0].textContent||'').trim() : ''));
    _vCon(_vistaA, () => { dopModo('tri'); });
    await esp(200);
    R.circTri = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));
    _vCon(_vistaA, () => { dopModo('pul'); });
    await esp(200);
    R.circPul = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));
    _vCon(_vistaA, () => { dopModo('ao'); });
    await esp(200);
    R.circAo = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'), b => b.getAttribute('data-med-circ'));

    /* ===== 4. LAS CUATRO AREAS: tabla, circulos, FAC sin circulo ===== */
    _vCon(_vistaA, () => { medHerramienta('area'); });
    await esp(260);
    R.areaTablaSinMedir = document.querySelectorAll('#cine-ov table.med-tabla').length;
    R.areaCircSinMedir = document.querySelectorAll('#cine-ov [data-med-circ^="area."]').length;
    /* Se siembran las cuatro areas por el camino real de `_medAreas` + el repintado. */
    _vCon(_vistaA, () => {
      _medAreas.push(_medSello({ pts:[{x:1,y:1}], cm2: 18.4, est:'ai' }));
      _medAreas.push(_medSello({ pts:[{x:1,y:1}], cm2: 15.2, est:'ad' }));
      _medAreas.push(_medSello({ pts:[{x:1,y:1}], cm2: 22.0, est:'vdd' }));
      _medAreas.push(_medSello({ pts:[{x:1,y:1}], cm2: 13.2, est:'vds' }));
      _medEstado();
    });
    await esp(280);
    R.areaCirc = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov [data-med-circ^="area."]'), b => b.getAttribute('data-med-circ'));
    R.areaFilas = Array.prototype.map.call(
      document.querySelectorAll('#cine-ov table.med-tabla tbody tr'),
      t => String(t.children[0] ? t.children[0].textContent : '').trim());
    R.areaValDe = { ai:_medCircValDe('area.ai'), ad:_medCircValDe('area.ad'),
                    vdd:_medCircValDe('area.vdd'), vds:_medCircValDe('area.vds') };
    /* El FAC se dibuja y NO lleva circulo. */
    R.facEnTabla = R.areaFilas.some(x => x.indexOf('FAC VD') >= 0);
    R.facSinCirculo = !R.areaCirc.some(x => x === 'area.fac');
    /* Las filas de area NO tienen boton de Medir ni ✕ ni numero editable. */
    R.areaBotones = document.querySelectorAll('#cine-ov [data-areas-armar],#cine-ov [data-areas-borrar],#cine-ov [data-areas-corr]').length;
    /* Tocar el circulo del area de la AI lo CARGA, y no toca los otros tres campos. */
    const antes = { ai:(g('ai_area')||{}).value, ad:(g('ad_area')||{}).value,
                    vdd:(g('vd_area_d')||{}).value, vds:(g('vd_area_s')||{}).value };
    await medCircTocar('area.ai', false);
    await esp(300);
    R.tocarAiCarga = { ai:(g('ai_area')||{}).value, ad:(g('ad_area')||{}).value,
                       vdd:(g('vd_area_d')||{}).value, vds:(g('vd_area_s')||{}).value, antes:antes };
    /* Y el circulo pasa a verde. */
    const bAi = document.querySelector('#cine-ov [data-med-circ="area.ai"]');
    R.aiVerde = bAi ? bAi.getAttribute('aria-pressed') : null;
    /* El FAC de la app NO se toco. */
    R.facAppIntacto = ((g('vd_fac')||{}).value || '');

    /* ===== 5. EL VTI MITRAL EN DOS FILAS, CADA UNA A SU CAMPO ===== */
    _vCon(_vistaA, () => { medHerramienta('vti'); dopModo('mit'); });
    await esp(240);
    _vCon(_vistaA, () => { _dopEstado().mit.vtiVm = 21.0; _dopEstado().mit.vtiVmCw = 19.0; _dopRender(); });
    await esp(200);
    sv('itv_mitral',''); sv('em_vtimit','');
    await esp(200);
    await medCircTocar('mit.vtiVm', false);
    await esp(260);
    await medCircTocar('mit.vtiVmCw', false);
    await esp(260);
    R.vtiDosCampos = { pulsado:(g('itv_mitral')||{}).value, cw:(g('em_vtimit')||{}).value };
    R.gradMedioDelCw = _DOP_VTI_GRADMEDIO['mit.vtiVmCw'] || null;
    R.gradMedioDelPulsado = _DOP_VTI_GRADMEDIO['mit.vtiVm'] || null;
    try { cineCerrar(); } catch (e) {}
    await esp(200);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e && e.stack || '').slice(0, 500); }
  return R;
})()
