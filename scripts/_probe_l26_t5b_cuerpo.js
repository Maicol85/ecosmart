/* Lote 26 - TAREA 5 (b): las filas CALCULADAS del visor contra el valor que la app publica con
   las MISMAS entradas. SOLO LEE. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  const num = id => { const e = g(id); if (!e) return null;
    const x = parseFloat(String(e.value || '').replace(',', '.')); return isFinite(x) ? x : null; };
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
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    /* LAS MISMAS entradas en el visor y en el informe */
    const INS = { vmaxIt:3.5, vmaxEt:1.6, vmaxIp:2.4, diamTsvi:21.0, vtiTsvi:22.0, vtiAo:95.0,
                  ondaE:86.0, ePrimaSept:6.0, ePrimaLat:8.0, fc:72, vciDiam:20 };
    try { const E = _dopEstado();
      E.tri.vmaxIt = INS.vmaxIt; E.tri.vmaxEt = INS.vmaxEt; E.tri.vciDiam = INS.vciDiam;
      E.pul.vmaxIp = INS.vmaxIp;
      E.ao.diam = INS.diamTsvi; E.ao.vtiTsvi = INS.vtiTsvi; E.ao.vtiAo = INS.vtiAo;
      E.mit.ondaE = INS.ondaE; E.mit.ePrimaSept = INS.ePrimaSept; E.mit.ePrimaLat = INS.ePrimaLat; E.mit.ondaA = 54; E.mit.pht = 130;
    } catch (e) {}
    sv('vmax_it', String(INS.vmaxIt)); sv('et_e_vmax', String(INS.vmaxEt*100));
    sv('ip_vmax', String(INS.vmaxIp));
    sv('ea_dtsvi', String(INS.diamTsvi)); sv('ea_vtitsvi', String(INS.vtiTsvi));
    sv('ea_vtiao', String(INS.vtiAo)); sv('itv_tsvi', String(INS.vtiTsvi)); sv('itv_ao', String(INS.vtiAo));
    sv('ondae', String(INS.ondaE)); sv('eprima_sept', String(INS.ePrimaSept));
    sv('eprima_lat', String(INS.ePrimaLat)); sv('ondaa','54'); sv('thp','130');
    sv('ao_fc', String(INS.fc)); sv('vci_diam', String(INS.vciDiam));
    await esp(400);
    /* el colapso por el gesto del visor (TAREA 4) */
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
    await esp(300);
    if (_dopVciCol() !== '>50') { const b = Array.prototype.filter.call(
      document.querySelectorAll('[data-dop-vcicol]'), x => x.getAttribute('data-dop-vcicol') === '>50')[0];
      if (b) { b.click(); await esp(460); } }
    /* los recalculadores de la app, por si el `oninput` del campo no los dispara */
    ['calcEADetalle','calcDiastol','calcEM','calcPSAP','calcPmAD'].forEach(function (f) {
      try { if (typeof window[f] === 'function') window[f](); } catch (e) {} });
    await esp(520);
    const D = (function () { try { return _dopDerivados(); } catch (e) { return { ERR: e.message }; } })();
    const r = (x, d) => (x == null || !isFinite(x)) ? null : Number(Number(x).toFixed(d));
    /* cada fila: el derivado del visor, el valor que la app publica, y de quien sale cada uno */
    R.calc = [
      { fila:'Gradiente max AD-VD (IT)', visor:r(D.gradIt,2), app:r(4*INS.vmaxIt*INS.vmaxIt,2),
        campoApp:vv('grad_it_calc'), dueno:'4V2 escrito en linea en los DOS lados' },
      { fila:'Gradiente max ET',  visor:r(D.gradEt,2), app:r(4*INS.vmaxEt*INS.vmaxEt,2), dueno:'4V2' },
      { fila:'Gradiente max IP',  visor:r(D.gradIp,2), app:r(4*INS.vmaxIp*INS.vmaxIp,2), dueno:'4V2' },
      { fila:'PmAD (VCI)', visor:r(D.padPsap,1), app:num('pmad'), dueno:'pmadEstimar (unico)' },
      { fila:'PSAP',  visor:r(D.psap,0), app:num('psap_calc'), dueno:'gradIt + PmAD / calcPSAP' },
      { fila:'Vol sistolico TSVI', visor:r(D.vs,2),
        app:r((typeof _hemoVSEco==='function')?_hemoVSEco(INS.diamTsvi,INS.vtiTsvi):null,2),
        dueno:'_hemoVSEco (unico)' },
      { fila:'Gasto cardiaco', visor:r(D.gc,2),
        app:r((typeof _hemoGCEco==='function')?_hemoGCEco(INS.diamTsvi,INS.vtiTsvi,INS.fc):null,2),
        dueno:'_hemoGCEco (unico)' },
      { fila:'DVI (VTI TSVI / VTI VAo)', visor:r(D.dvi,3), app:r(INS.vtiTsvi/INS.vtiAo,3),
        campoApp:vv('dvi_calc'), dueno:'escrito EN LINEA en calcEADetalle (declarado, sin dueno)' },
      /* el AVA por continuidad: el campo de la app lo escribe `calcEADetalle` con `toFixed(2)` */
      { fila:'AVA por continuidad', visor:r(D.ava,2), app:r(parseFloat(vv('ava_cont')),2),
        dueno:'_avaContinuidad (unico, los DOS lo llaman)' },
      /* el E/e promedio: el visor lo deriva y la app lo publica en un <span> */
      { fila:'E/e promedio', visor:r(D.ee,2),
        app:r(parseFloat(String((g('ee-val')||{}).textContent||'').replace(',','.')),2),
        dueno:'cociente E / e-prima promediado; el visor declara cual uso' },
      { fila:'E/A', visor:r(D.ea,2), app:r(parseFloat(String((g('ea-val')||{}).textContent||'').replace(',','.')),2),
        dueno:'cociente E/A' },
      /* la AVM por PHT y la AVA indexada: se comparan contra su DUENO, que es lo que la orden
         pide -«comparar el valor del visor con el que da la app con las mismas entradas»- porque
         el valor de la app sale del mismo dueno y no de un campo propio. */
      { fila:'AVM por PHT', visor:r(D.avmPht,2),
        app:r((typeof _avmPorPHT==='function')?_avmPorPHT(130):null,2), dueno:'_avmPorPHT (unico)' },
      { fila:'AVA indexada', visor:r(D.avai,3),
        app:r((D.ava!=null&&D.bsa>0)?(D.ava/D.bsa):null,3), dueno:'AVA / getBSA (unico)' }
    ];
    /* el FAC del VD: la funcion del visor contra la de la app, con las MISMAS areas */
    sv('vd_area_d','30'); sv('vd_area_s','18'); await esp(320);
    R.fac = { visor:(function(){ const f=_medFacVD(30,18); return f?r(f.fac,2):null; })(),
      app:vv('vd_fac'), cuentaDirecta:r((30-18)/30*100,2),
      dueno:'_medFacVD (visor) y calcVD (app) comparten la DEFINICION, no el codigo -declarado-' };
    /* las claves que `_dopDerivados` publica, para que el censo tenga denominador */
    R.clavesDerivadas = Object.keys(D).filter(k => D[k] != null && typeof D[k] !== 'object').sort();
    R.todasLasClaves = Object.keys(D).sort();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.PILA = String(e && e.stack||'').slice(0,300); }
  return R;
})()
