/* TAREA 2 - mide el aviso arriba, la puerta al tocar la imagen y la vuelta a la herramienta.
   Imagenes SINTETICAS: ninguna region viene de un archivo del paciente. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const avOrig = window.avisoProp; const dichos = [];
  window.avisoProp = (t, x) => { dichos.push(String(t) + ' / ' + String(x)); };
  const mmOrig = window._medCalPedirMm;
  try {
    const mkJpeg = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 500;
      const g = c.getContext('2d'); g.fillStyle = '#223'; g.fillRect(0,0,600,500);
      const bin = atob(c.toDataURL('image/jpeg').split(',')[1]);
      const u = new Uint8Array(bin.length);
      for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i); return u; };
    const jpeg = mkJpeg();
    /* region 2D MEDIBLE: los dos ejes en cm */
    const reg2d = { tipo:1, x0:20, y0:20, x1:580, y1:480, ux:3, uy:3, dx:0.05, dy:0.05,
                    rx0:20, ry0:20, rvx:0, rvy:0 };
    /* region de DOPPLER espectral: eje X en segundos, eje Y en cm/s. No es medible en 2D. */
    const regDop = { tipo:2, x0:20, y0:20, x1:580, y1:480, ux:4, uy:7, dx:0.004, dy:-0.9425,
                     rx0:20, ry0:250, rvx:0, rvy:0 };
    const mkLoop = (nom, regs) => ({ nombre:nom, cuadros:6,
      d: { frags:new Array(6).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:regs } });
    const cv = () => document.getElementById('cine-med');
    const ac = (x,y) => { const c = cv(), r = c.getBoundingClientRect();
      return { clientX: r.left + x*(r.width/c.width), clientY: r.top + y*(r.height/c.height) }; };
    const clic = (x,y) => cv().dispatchEvent(new MouseEvent('click',
      Object.assign({bubbles:true}, ac(x,y))));
    const arrastrar = async pts => { const c = cv();
      c.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++)
        c.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles:true }));
      await esperar(130); };
    const tri = (cx,yb,wi,wd,h) => { const p=[], ya=yb-h;
      const n1=Math.ceil(Math.hypot(wi,h)/10), n2=Math.ceil(Math.hypot(wd,h)/10);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(cx-wi+wi*i/n1), y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n2;i++) p.push({x:Math.round(cx+wd*i/n2), y:Math.round(ya+(yb-ya)*i/n2)});
      return p; };
    const aviso = () => { const e = document.getElementById('cine-cal-aviso');
      return e ? { hay:!!e, vis: getComputedStyle(e).display !== 'none', txt: e.textContent } : null; };

    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    localStorage.setItem('cfg-guardar-imagenes','0');
    localStorage.setItem('ett_deformacion','1');

    /* ══ ESCENA A — imagen con region de Doppler y NINGUNA medible en 2D ══ */
    /* region declarada pero SIN unidad fisica: no es medible en 2D ni es un trazo de tiempo,
       asi que falta la escala y la calibracion a mano sirve de verdad. */
    const regSinUni = { tipo:1, x0:0, y0:0, x1:60, y1:40, ux:0, uy:0, dx:0, dy:0,
                        rx0:20, ry0:20, rvx:0, rvy:0 };
    _cineAbrir([ mkLoop('sinuni.dcm', [regSinUni]) ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);
    R.regs = _medRegs().length;
    R.medibles = _medRegs().filter(_dcmImgRegionMedible).length;
    R.noEntroSoloACalibrar = _medCalibrando === false;
    medHerramienta('strain');
    await esperar(180);
    R.herrPuesta = _medHerr;
    R.avisoConStrain = aviso();
    R.faltaDist = !!_medCalFalta('strain');
    /* se TOCA la imagen para medir */
    await arrastrar(tri(300,440,100,100,300));
    await esperar(170);
    R.trasTocar = { herr:_medHerr, calibrando:_medCalibrando === true,
                    volver:_medHerrVolver, pendiente: !!(_strain && _strain.pendiente) };
    R.avisoTrasTocar = aviso();
    /* y se calibra: dos clics y los milimetros */
    window._medCalPedirMm = () => Promise.resolve(20);
    clic(100,100); await esperar(120);
    clic(300,100); await esperar(400);
    R.trasCalibrar = { herr:_medHerr, calib: !!_medCalib,
                       mmPorPx: _medCalib ? +_medCalib.mmPorPx.toFixed(4) : null,
                       calibrando:_medCalibrando === true, volver:_medHerrVolver };
    R.avisoTrasCalibrar = aviso();
    R.sesionStrainViva = !!_strain;
    /* y ahora SI se puede trazar con la herramienta devuelta */
    await arrastrar(tri(300,440,100,100,300));
    await esperar(170);
    R.trazaDespues = !!(_strain && _strain.pendiente);
    R.motivoTraza = dichos.slice(-2).join(' || ').slice(0,220);
    /* y con el dedo DENTRO de una region de Doppler la puerta NO interrumpe: ahi calibrar no
       sirve, y el rechazo explicado de la region es la respuesta correcta. */
    cineCerrar(); await esperar(150);
    _cineAbrir([ mkLoop('dop.dcm', [regDop]) ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);
    medHerramienta('strain'); await esperar(170);
    dichos.length = 0;
    await arrastrar(tri(300,440,100,100,300));
    await esperar(170);
    R.dopNoInterrumpe = { herr:_medHerr, calibrando:_medCalibrando === true,
                          motivo: dichos.slice(-1).join('').slice(0,120) };

    /* ══ ESCENA B — CONTROL NEGATIVO: imagen 2D con escala del archivo ══ */
    cineCerrar(); await esperar(150);
    _cineAbrir([ mkLoop('2d.dcm', [reg2d]) ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);
    medHerramienta('strain'); await esperar(170);
    R.ctrlAviso = aviso();
    R.ctrlFalta = !!_medCalFalta('strain');
    await arrastrar(tri(300,440,100,100,300));
    await esperar(170);
    R.ctrl = { herr:_medHerr, calibrando:_medCalibrando === true,
               pendiente: !!(_strain && _strain.pendiente), volver:_medHerrVolver };

    /* ══ ESCENA C — recalibrar una imagen YA calibrada no trae el aviso ══ */
    medRecalibrar(); await esperar(170);
    R.recalAviso = aviso();
    R.recalCalibrando = _medCalibrando === true;
    /* se sale de la calibracion sin fijar nada */
    _medCalibrando = false; _medEstado(); await esperar(120);

    /* ══ ESCENA D — la velocidad: el modo de calibrar apagado y la imagen sin escala ══ */
    cineCerrar(); await esperar(150);
    _cineAbrir([ mkLoop('2dsolo.dcm', [reg2d]) ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);
    medHerramienta('vel'); await esperar(170);
    R.velEntraSola = _medCalibrandoVel === true;
    _medCalibrandoVel = false; _medCalVelP0 = null; _medEstado(); await esperar(120);
    R.velAviso = aviso();
    clic(300,200); await esperar(200);
    R.velTrasTocar = { herr:_medHerr, calibrandoVel:_medCalibrandoVel === true,
                       volver:_medHerrVolver };
    R.velEscalaFalta = _medEscalaVelFalta();
    /* y con un Doppler espectral SIN escala de velocidad la puerta SI abre */
    cineCerrar(); await esperar(150);
    const regDopSinVel = { tipo:2, x0:20, y0:20, x1:580, y1:480, ux:4, uy:4, dx:0.004, dy:0.004,
                           rx0:20, ry0:250, rvx:0, rvy:0 };
    _cineAbrir([ mkLoop('dopsinvel.dcm', [regDopSinVel]) ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);
    medHerramienta('vel'); await esperar(170);
    R.velDopEntraSola = _medCalibrandoVel === true;
    _medCalibrandoVel = false; _medCalVelP0 = null; _medEstado(); await esperar(120);
    R.velDopPuerta = _medCalPuerta('vel') === true;
    R.velDopCalibrando = _medCalibrandoVel === true;

    /* ══ ESCENA E — el eje del TIEMPO no se calibra a mano: no hay a donde pasar ══
       Se vuelve a la imagen 2D, que NO declara el eje del tiempo: la de arriba si lo declara. */
    cineCerrar(); await esperar(150);
    _cineAbrir([ mkLoop('2dsolo2.dcm', [reg2d]) ]);
    await esperar(260);
    if (!_medOn) medToggle();
    await esperar(140);
    medHerramienta('tiempo'); await esperar(170);
    const FT = _medCalFalta('tiempo');
    R.tiempoFalta = !!FT;
    R.tiempoSinAccion = !!(FT && !FT.accion);
    R.tiempoCorto = FT && FT.corto;
    R.tiempoAviso = aviso();
    R.tiempoPuertaFalsa = _medCalPuerta('tiempo') === false;
    R.tiempoNoCambia = _medHerr === 'tiempo';

    cineCerrar(); await esperar(140);
  } catch (e) { R.err.push(String(e && e.message || e).slice(0,300)); }
  finally { window.alert = alertOrig; window.avisoProp = avOrig;
            if (mmOrig) window._medCalPedirMm = mmOrig; }
  return R;
})()
