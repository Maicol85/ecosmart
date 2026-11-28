/* Los TRES anchos de lo que el lote 14 cambio: el aviso de calibracion arriba, la fila unica de
   acciones, los botones del Strain VI y los globos de los tres paneles. Imagenes SINTETICAS. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  try {
    const mkJpeg = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 500;
      const g = c.getContext('2d'); g.fillStyle = '#223'; g.fillRect(0,0,600,500);
      const bin = atob(c.toDataURL('image/jpeg').split(',')[1]);
      const u = new Uint8Array(bin.length);
      for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i); return u; };
    const jpeg = mkJpeg();
    const regSinUni = { tipo:1, x0:0, y0:0, x1:60, y1:40, ux:0, uy:0, dx:0, dy:0,
                        rx0:20, ry0:20, rvx:0, rvy:0 };
    const mkLoop = (nom, regs) => ({ nombre:nom, cuadros:6,
      d: { frags:new Array(6).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:regs } });
    const caja = el => { if (!el) return null; const r = el.getBoundingClientRect();
      return { x:Math.round(r.left), y:Math.round(r.top), w:Math.round(r.width), h:Math.round(r.height) }; };
    const dentro = c => !!c && c.x >= -1 && c.y >= -1 &&
      c.x + c.w <= document.documentElement.clientWidth + 1;

    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    localStorage.setItem('cfg-guardar-imagenes','0');
    localStorage.setItem('ett_deformacion','1');
    try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {}

    _cineAbrir([ mkLoop('sinuni.dcm', [regSinUni]) ]);
    await esperar(300);
    if (!_medOn) medToggle();
    await esperar(170);
    medHerramienta('strain'); medStrainReiniciar(); await esperar(230);
    _strain.loopListo = true; medStrainElegirVista('a4c'); await esperar(200);

    /* ── el aviso de calibracion, arriba ── */
    const av = document.getElementById('cine-cal-nota');
    const et = document.getElementById('cine-cap-etiq');
    R.aviso = { caja: caja(av), visible: !!av && getComputedStyle(av).display !== 'none',
                dentro: dentro(caja(av)),
                alLadoDeEtiqueta: !!et && !!av &&
                  et.closest('.cine-etiq') && et.closest('.cine-etiq').nextElementSibling === av,
                largo: av ? (av.textContent || '').length : -1 };

    /* ── los botones del Strain VI, su alto y si entran ── */
    const bots = Array.prototype.slice.call(
      document.querySelectorAll('#cine-med-barra [data-str-vista], #cine-med-barra [data-str-quitar], ' +
        '#cine-str-otro, #cine-str-reset, #cine-str-cambiar'));
    R.botones = { n: bots.length,
      alturas: bots.map(b => Math.round(b.getBoundingClientRect().height)).join(','),
      todosDentro: bots.every(b => dentro(caja(b))) };
    R.globoStr = { hay: !!document.querySelector('#cine-med-barra [data-med-info="str-metodo"]'),
                   caja: caja(document.querySelector('#cine-med-barra [data-med-info="str-metodo"]')) };

    /* ── la fila unica de acciones, con los dos cajones cargados ── */
    medHerramienta('vel'); dopModo('ao'); await esperar(240);
    _dopEstado().ao.diam = 22; _dopEstado().ao.vmax = 3.4;
    _d2Poner('vi.ddvi', 48);
    _dopRender(); _d2Render(); await esperar(260);
    const li = document.querySelectorAll('#cine-ov [data-dop-acc="limpiar"], #cine-ov [data-d2-acc="limpiar"]');
    const gu = document.querySelectorAll('#cine-ov [data-dop-acc="guardar"], #cine-ov [data-d2-acc="guardar"]');
    const gi = document.querySelectorAll('#dop-cajon [data-med-info], #d2-cajon [data-med-info]');
    R.acciones = { limpiar: li.length, guardar: gu.length, globos: gi.length,
      cajaLimpiar: caja(li[0]), cajaGuardar: caja(gu[0]),
      dentro: (li.length === 1 && gu.length === 1) && dentro(caja(li[0])) && dentro(caja(gu[0])) };

    /* ── el documento no se desplaza de costado ── */
    R.scrollX = document.documentElement.scrollWidth - document.documentElement.clientWidth;

    /* ── los tres globos de deformacion ── */
    medHerramienta('lars'); medLarsReiniciar(); await esperar(230);
    R.globoLars = !!document.querySelector('#cine-med-barra [data-med-info="lars-metodo"]');
    medHerramienta('vd'); medVdReiniciar(); await esperar(230);
    R.globoVd = !!document.querySelector('#cine-med-barra [data-med-info="vd-metodo"]');

    /* ── ningun texto recortado en la columna de medicion ── */
    const col = document.getElementById('cine-med-barra');
    R.recortados = col ? Array.prototype.slice.call(col.querySelectorAll('*'))
      .filter(e => e.children.length === 0 && (e.textContent || '').trim() &&
                   e.scrollWidth > e.clientWidth + 2).length : -1;

    cineCerrar(); await esperar(170);
  } catch (e) { R.err.push(String(e && e.message || e).slice(0,300)); }
  finally { window.alert = alertOrig; }
  return R;
})()
