/* TAREA 4 - mide que cada paso de Strain VI, LARS y Strain VD queda en una linea corta y que el
   detalle vive en el globo de su panel, sin perderse. Imagenes SINTETICAS. */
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
    const reg2d = { tipo:1, x0:20, y0:20, x1:580, y1:480, ux:3, uy:3, dx:0.05, dy:0.05,
                    rx0:20, ry0:20, rvx:0, rvy:0 };
    const mkLoop = nom => ({ nombre:nom, cuadros:6,
      d: { frags:new Array(6).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:[reg2d] } });
    const barra = () => document.getElementById('cine-med-barra').innerHTML;
    const texto = () => document.getElementById('cine-med-barra').textContent || '';
    const globo = k => { try { return ((_medPanelInfo(k) || {}).txts || []).join(' || '); }
                         catch (e) { return ''; } };

    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    localStorage.setItem('cfg-guardar-imagenes','0');
    localStorage.setItem('ett_deformacion','1');

    _cineAbrir([ mkLoop('a4c.dcm') ]);
    await esperar(270);
    if (!_medOn) medToggle();
    await esperar(150);

    /* ══ STRAIN VI ══ */
    medHerramienta('strain'); medStrainReiniciar(); await esperar(220);
    _strain.loopListo = true; medStrainElegirVista('a4c'); await esperar(200);
    R.str = {
      hayGlobo: !!document.querySelector('#cine-med-barra [data-med-info="str-metodo"]'),
      panelSinMomento: texto().indexOf('Momento correcto') < 0,
      panelSinQRS: texto().indexOf('inicio del QRS') < 0,
      panelSinOrden: texto().indexOf('El orden importa') < 0,
      globoConMomentoD: globo('str-metodo').indexOf('Momento correcto para la diástole') >= 0,
      globoConQRS: globo('str-metodo').indexOf('inicio del QRS') >= 0,
      globoConMayorVol: globo('str-metodo').indexOf('mayor volumen') >= 0,
      globoConOrden: globo('str-metodo').indexOf('orden del trazado importa') >= 0,
      globoConMomentoS: globo('str-metodo').indexOf('final de la onda T') >= 0,
      globoConMenorVol: globo('str-metodo').indexOf('menor volumen') >= 0,
      nTxts: (((window._medPanelInfo && _medPanelInfo('str-metodo')) || {}).txts || []).length,
      sigueElDescargo: texto().indexOf('dos contornos manuales') >= 0,
      sigueLaInstruccion: /Pausá en/.test(texto()) && /DIÁSTOLE/.test(texto()),
      momentoRetirado: (typeof window._STR_MOMENTO === 'undefined')
    };
    /* el largo del bloque de instruccion, en caracteres de texto visible */
    R.strLargo = (function () {
      const d = document.querySelector('#cine-med-barra');
      if (!d) return -1;
      const m = /Pausá en[\s\S]{0,400}/.exec(d.textContent || '');
      return m ? m[0].length : -1;
    })();

    /* ══ LARS ══ */
    medHerramienta('lars'); medLarsReiniciar(); await esperar(230);
    R.lars = {
      hayGlobo: !!document.querySelector('#cine-med-barra [data-med-info="lars-metodo"]'),
      panelSinQRS: texto().indexOf('inicio del QRS') < 0,
      panelSinExplica: texto().indexOf('mide la deformación de la pared de la aurícula') < 0,
      globoConQRS: globo('lars-metodo').indexOf('onda P') >= 0,
      globoConExplica: globo('lars-metodo').indexOf('contorno interno de la pared de la aurícula') >= 0,
      globoConFA: globo('lars-metodo').indexOf('fibrilación auricular') >= 0,
      sigueElPaso: /Trazado 1/.test(texto()),
      sigueLaInstruccion: /Mantené apretado/.test(texto()),
      sigueElContorno: /contorno interno de la AI/.test(texto())
    };

    /* ══ STRAIN VD ══ */
    medHerramienta('vd'); medVdReiniciar(); await esperar(230);
    R.vd = {
      hayGlobo: !!document.querySelector('#cine-med-barra [data-med-info="vd-metodo"]'),
      panelSinQRS: texto().indexOf('inicio del QRS') < 0,
      panelSinConsecuencia: texto().indexOf('strain global del VD') < 0,
      sigueElSepto: texto().indexOf('No incluyas el septo') >= 0,
      sigueElPaso: /VD en tamaño MÁXIMO/.test(texto()),
      globoConQRS: globo('vd-metodo').indexOf('inicio del QRS') >= 0,
      globoConConsecuencia: globo('vd-metodo').indexOf('strain global del ventrículo derecho') >= 0,
      sigueElDescargo: texto().indexOf('dos contornos manuales') >= 0
    };

    cineCerrar(); await esperar(150);
  } catch (e) { R.err.push(String(e && e.message || e).slice(0,300)); }
  finally { window.alert = alertOrig; }
  return R;
})()
