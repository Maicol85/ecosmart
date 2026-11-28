/* TAREA 1 - mide el flujo del Strain VI: el cineloop abierto, los botones neutros, la lista
   filtrada, el contorno por cuadro y las tres salidas de correccion. Imagenes SINTETICAS. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const pregOrig = window.preguntaProp; window.preguntaProp = () => Promise.resolve(true);
  try {
    const mkJpeg = () => {
      const c = document.createElement('canvas'); c.width = 600; c.height = 500;
      const g = c.getContext('2d'); g.fillStyle = '#223'; g.fillRect(0,0,600,500);
      const b64 = c.toDataURL('image/jpeg').split(',')[1];
      const bin = atob(b64); const u = new Uint8Array(bin.length);
      for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i);
      return u;
    };
    const jpeg = mkJpeg();
    const DX = 0.05;
    const reg2d = { tipo:1, x0:20, y0:20, x1:580, y1:480, ux:3, uy:3, dx:DX, dy:DX,
                    rx0:20, ry0:20, rvx:0, rvy:0 };
    const mkLoop = (nom, n) => ({ nombre:nom, cuadros:n||4,
      d: { frags:new Array(n||4).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:[reg2d] } });
    const barra = () => document.getElementById('cine-med-barra').innerHTML;
    const cv = () => document.getElementById('cine-med');
    const ac = (x,y) => { const c = cv(), r = c.getBoundingClientRect();
      return { clientX: r.left + x*(r.width/c.width), clientY: r.top + y*(r.height/c.height) }; };
    const trazar = async pts => { const c = cv();
      c.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++)
        c.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles:true }));
      await esperar(120); };
    const tri = (cx,yb,wi,wd,h) => { const p=[], ya=yb-h;
      const n1=Math.ceil(Math.hypot(wi,h)/10), n2=Math.ceil(Math.hypot(wd,h)/10);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(cx-wi+wi*i/n1), y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n2;i++) p.push({x:Math.round(cx+wd*i/n2), y:Math.round(ya+(yb-ya)*i/n2)});
      return p; };

    const strV = k => { _strain.loopListo = true; medStrainElegirVista(k); };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    localStorage.setItem('cfg-guardar-imagenes','0');
    localStorage.setItem('ett_deformacion','1');

    /* ── 1a · con UN cineloop abierto no se pide la lista ── */
    _cineAbrir([ mkLoop('4C.dcm', 6) ]);
    await esperar(240);
    if (!_medOn) medToggle();
    await esperar(130);
    medHerramienta('strain'); medStrainReiniciar();
    await esperar(180);
    R.loopAbiertoOK = _strainLoopAbiertoOK();
    R.loopListoSolo = _strain.loopListo === true;
    R.pasoDirecto = _strainPaso();
    R.noPideLista = !/Elegí el cineloop/.test(barra());
    R.ofreceVentana = /Ventana:/.test(barra());

    /* ── 1b · los tres botones de ventana nacen neutros ── */
    const bots = () => Array.prototype.slice.call(
      document.querySelectorAll('#cine-med-barra [data-str-vista]'));
    R.nBotVista = bots().length;
    R.ningunoPrimary = bots().every(b => b.className.indexOf('btn-primary') < 0);
    R.ningunoConAcento = bots().every(b => (b.getAttribute('style')||'').indexOf('var(--accent)') < 0);

    /* ── 1f · «Elegir otro cineloop» en el paso de trazado ── */
    R.hayOtroEnTrazado = !!document.getElementById('cine-str-otro');
    R.hayCambiarVista = !!document.getElementById('cine-str-cambiar');

    /* ── 1d · el trazado guarda su cuadro, y cada contorno se dibuja en el suyo ── */
    const nPix = () => { const c = document.getElementById('cine-med');
      const g = c.getContext('2d'); const d = g.getImageData(0,0,c.width,c.height).data;
      let n=0; for (let i=3;i<d.length;i+=4) if (d[i] > 10) n++; return n; };
    strV('a4c'); await esperar(140);
    R.vistaElegida = _strain.vista === 'a4c';
    R.unAcento = bots().filter(b => (b.getAttribute('style')||'').indexOf('var(--accent)') >= 0).length;
    await trazar(tri(300,440,100,100,300)); medStrainConfirmar(); await esperar(140);
    R.dGuardaCuadro = !!(_strain.vistas.a4c.d && _strain.vistas.a4c.d.cuadro != null);
    R.cuadroD = _strain.vistas.a4c.d && _strain.vistas.a4c.d.cuadro;
    R.tintaMismoCuadro = nPix();
    /* se pasa de cuadro: el contorno de la diastole deja de dibujarse */
    await cineIr(3); await esperar(200);
    R.ocultarTrasCuadro = _strain.ocultar === true;
    _strain.ocultar = false; _medPintar();
    R.tintaOtroCuadro = nPix();
    R.soloEnSuCuadro = R.tintaMismoCuadro > 0 && R.tintaOtroCuadro === 0;
    /* con las DOS fases medidas, los dos se dibujan juntos aunque el cuadro sea otro */
    await cineIr(0); await esperar(200);
    await trazar(tri(300,440,70,78,250)); medStrainConfirmar(); await esperar(160);
    R.parCompleto = !!(_strain.vistas.a4c.d && _strain.vistas.a4c.s);
    await cineIr(4); await esperar(200); _strain.ocultar = false; _medPintar(); await esperar(60);
    R.tintaParCompleto = nPix();
    R.ambasJuntasConPar = R.tintaParCompleto > 0;

    /* ── 1e · «Quitar esta vista» ── */
    R.hayQuitar = !!document.querySelector('#cine-med-barra [data-str-quitar="a4c"]');
    /* se agrega una segunda ventana para probar que quitar una no toca la otra */
    await cineIr(0); await esperar(180); strV('a2c'); await esperar(150);
    await trazar(tri(300,440,96,96,296)); medStrainConfirmar(); await esperar(120);
    await trazar(tri(300,440,68,76,246)); medStrainConfirmar(); await esperar(170);
    R.dosVentanas = !!(_strain.vistas.a4c.d && _strain.vistas.a2c.d);
    const R2 = _strainCalcular();
    R.terrAntes = R2 && R2.terr.length;
    await medStrainQuitarVista('a4c'); await esperar(180);
    R.a4cQuitada = !_strain.vistas.a4c.d && !_strain.vistas.a4c.s;
    R.a2cIntacta = !!(_strain.vistas.a2c.d && _strain.vistas.a2c.s);
    const R3 = _strainCalcular();
    R.terrDespues = R3 && R3.terr.length;

    /* ── 1e · «Empezar de nuevo» toca SOLO la ventana en curso ── */
    strV('a4c'); await esperar(140);
    await trazar(tri(300,440,100,100,300)); medStrainConfirmar(); await esperar(150);
    R.a4cDeVuelta = !!_strain.vistas.a4c.d;
    await medStrainEmpezarDeNuevo(); await esperar(170);
    R.resetSoloA4C = !_strain.vistas.a4c.d && !!(_strain.vistas.a2c.d && _strain.vistas.a2c.s);
    const R4 = _strainCalcular();
    R.terrTrasReset = R4 && R4.terr.length;

    /* ── 1e · «Rehacer este trazado» ── */
    await trazar(tri(300,440,100,100,300)); await esperar(130);
    R.hayPendiente = !!_strain.pendiente;
    R.hayRehacer = !!document.getElementById('cine-str-rehacer');
    medStrainRehacerTrazado(); await esperar(130);
    R.pendienteBorrada = !_strain.pendiente;
    R.a2cSigueTrasRehacer = !!(_strain.vistas.a2c.d && _strain.vistas.a2c.s);

    /* ── 1f · «Volver al trazado» desde la lista ── */
    medStrainOtroLoop(); await esperar(170);
    R.enLista = _strainPaso() === 'loop';
    R.hayVolver = !!document.getElementById('cine-str-volver');
    const bv = document.getElementById('cine-str-volver');
    if (bv) bv.click();
    await esperar(170);
    R.volvio = _strainPaso() === 'trazar';
    R.a2cSigueTrasVolver = !!(_strain.vistas.a2c.d && _strain.vistas.a2c.s);

    /* ── 1c · la lista solo trae cineloops reales ── */
    medStrainOtroLoop(); await esperar(150);
    _strainRecs = [
      { id:'r1', tipo:'loop', nombre:'LOOP-REAL.dcm', cuadros:120, bytes:9000 },
      { id:'r2', tipo:'loop', nombre:'Cuadro 110 de 161', cuadros:1, bytes:800 },
      { id:'r3', tipo:'doc',  nombre:'Doppler — Aórtica', cuadros:1, bytes:700 },
      { id:'r4', tipo:'fija', nombre:'fija.dcm', cuadros:1, bytes:600 }
    ];
    _medEstado(); await esperar(170);
    const ops = _strainLoopsDisponibles();
    R.nombresLista = ops.map(o => o.nombre).join(' | ');
    R.soloCineloops = ops.every(o => (o.cuadros|0) > 1);
    R.traeElReal = ops.some(o => o.nombre === 'LOOP-REAL.dcm');
    R.sinCuadroSuelto = !ops.some(o => /Cuadro 110/.test(o.nombre));
    R.sinTabla = !ops.some(o => /Doppler/.test(o.nombre));
    R.sinFija = !ops.some(o => /fija\.dcm/.test(o.nombre));
    /* control negativo: una imagen fija ABIERTA tampoco entra */
    _cineDatos.loops.push({ nombre:'abierta-fija.dcm', cuadros:1,
      d:{ frags:[jpeg], cols:600, filas:500, msCuadro:40, regiones:[reg2d] } });
    R.sinFijaAbierta = !_strainLoopsDisponibles().some(o => /abierta-fija/.test(o.nombre));

    cineCerrar(); await esperar(140);
  } catch (e) { R.err.push(String(e && e.message || e).slice(0,300)); }
  finally { window.alert = alertOrig; window.preguntaProp = pregOrig; }
  return R;
})()
