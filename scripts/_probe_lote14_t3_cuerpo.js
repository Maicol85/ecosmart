/* TAREA 3 - mide que hay UN «Guardar en biblioteca» y UN «Limpiar» para los dos cajones, que las
   dos fichas se siguen creando y que el globo unico no se contradice. Datos SINTETICOS. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const pregOrig = window.preguntaProp;
  const toastOrig = window.toast; const dichos = [];
  window.toast = t => { dichos.push(String(t)); };
  const bibOrig = window._bibGuardarJpeg;
  const guardadas = [];
  window._bibGuardarJpeg = async (bytes, cols, filas, nombre, poster, meta) => {
    guardadas.push({ nombre: String(nombre), bytes: bytes ? bytes.length : 0, meta: !!meta });
    return { ok:true, id:'fake-' + guardadas.length };
  };
  try {
    const mkJpeg = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 500;
      const g = c.getContext('2d'); g.fillStyle = '#223'; g.fillRect(0,0,600,500);
      const bin = atob(c.toDataURL('image/jpeg').split(',')[1]);
      const u = new Uint8Array(bin.length);
      for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i); return u; };
    const jpeg = mkJpeg();
    const reg2d = { tipo:1, x0:20, y0:20, x1:580, y1:480, ux:3, uy:3, dx:0.05, dy:0.05,
                    rx0:20, ry0:20, rvx:0, rvy:0 };
    const mkLoop = nom => ({ nombre:nom, cuadros:6,
      d: { frags:new Array(6).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:[reg2d] } });
    const botones = sel => Array.prototype.slice.call(document.querySelectorAll(sel));
    const cuenta = () => ({
      limpiar: botones('#cine-ov [data-dop-acc="limpiar"], #cine-ov [data-d2-acc="limpiar"]').length,
      guardar: botones('#cine-ov [data-dop-acc="guardar"], #cine-ov [data-d2-acc="guardar"]').length,
      globos: botones('#dop-cajon [data-med-info], #d2-cajon [data-med-info]')
                .map(b => b.getAttribute('data-med-info')).join(',')
    });

    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    localStorage.setItem('cfg-guardar-imagenes','0');

    _cineAbrir([ mkLoop('2d.dcm') ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);

    /* ── sin nada medido ── */
    medHerramienta('vel'); dopModo('ao'); await esperar(240);
    R.vacio = cuenta();
    R.dopVisible = _dopVisible();
    R.d2Visible = _d2Visible();

    /* ── se cargan valores en LOS DOS cajones, a mano por sus dueños ── */
    _dopEstado().ao.diam = 22;
    _dopEstado().ao.vmax = 3.4;
    _d2Poner('vi.ddvi', 48);
    _d2Poner('ai.ap', 38);
    _dopRender(); _d2Render(); await esperar(220);
    R.hayDop = _dopHayValores();
    R.hayD2 = _d2HayValores();
    R.conDatos = cuenta();
    R.secciones = _medSeccionesTodas().join(' | ');

    /* ── UN gesto guarda LAS DOS fichas ── */
    guardadas.length = 0; dichos.length = 0;
    await medGuardarMedidas();
    await esperar(600);
    R.fichas = guardadas.map(x => x.nombre).join(' || ');
    R.nFichas = guardadas.length;
    R.fichaDop = guardadas.some(x => /^Doppler/.test(x.nombre));
    R.fichaD2 = guardadas.some(x => /^2D/.test(x.nombre));
    R.metaDop = guardadas.filter(x => /^Doppler/.test(x.nombre)).map(x => x.meta).join(',');

    /* ── el globo UNICO y sus textos ── */
    const g = botones('#dop-cajon [data-med-info], #d2-cajon [data-med-info]');
    R.nGlobos = g.length;
    R.claveGlobo = g.length ? g[0].getAttribute('data-med-info') : null;
    const txts = (_MED_INFO[R.claveGlobo] || {}).txts || [];
    R.nTxts = txts.length;
    R.globoDiceGuardar = txts.some(t => /Guardar en biblioteca/.test(t));
    R.globoDiceLimpiar = txts.some(t => /Limpiar/.test(t));
    R.globoSinContradiccion = !txts.some(t => /Estas mediciones NO se guardan/.test(t));
    R.globoDiceCampos = txts.some(t => /no son campos del informe/.test(t));
    R.globoSinRepetidos = txts.length === new Set(txts.map(String)).size;
    R.globoNombraLosDos = txts.some(t => /Doppler y 2D juntos/.test(t));

    /* ── UN «Limpiar» borra los DOS cajones, y PREGUNTA antes ── */
    let preg = null;
    window.preguntaProp = (t, cuerpo) => { preg = String(t) + ' // ' + [].concat(cuerpo).join(' ');
                                           return Promise.resolve(false); };
    await medLimpiarMedidasConfirmar(); await esperar(200);
    R.pregunta = preg;
    R.preguntaNombra = !!preg && /Aorta|AI|VI/i.test(preg);
    R.noBorroAlCancelar = _dopHayValores() && _d2HayValores();
    window.preguntaProp = () => Promise.resolve(true);
    await medLimpiarMedidasConfirmar(); await esperar(260);
    R.trasLimpiar = { dop:_dopHayValores(), d2:_d2HayValores() };

    /* ── con el cajon Doppler escondido, la fila la emite el 2D ── */
    _dopLimpiar(); _d2Poner('vi.ddvi', 48);
    medHerramienta('dist'); _medGrupo = '2d';
    _dopRender(); _d2Render(); await esperar(240);
    R.dopVis2 = _dopVisible();
    R.cuentaConDopEscondido = cuenta();

    cineCerrar(); await esperar(150);
  } catch (e) { R.err.push(String(e && e.message || e).slice(0,300)); }
  finally { window.alert = alertOrig; window.preguntaProp = pregOrig;
            window.toast = toastOrig; window._bibGuardarJpeg = bibOrig; }
  return R;
})()
