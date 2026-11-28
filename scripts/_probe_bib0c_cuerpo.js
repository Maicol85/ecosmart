/* Las dos piezas que faltan: (i) el trazado sobre una imagen cuya unica region es ESPECTRAL
   -lo que el defecto 1 le abrio al medico-, y (ii) el play con la medicion activa. Solo MIDE. */
(async () => {
  const R = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  try {
    try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {}
    window.toast = m => { R.toasts = (R.toasts || []); R.toasts.push(String(m).slice(0, 110)); };
    window.confirm = () => true; window.alert = m => { R.alerts = (R.alerts || []); R.alerts.push(String(m).slice(0, 160)); };
    try { localStorage.setItem(EE_DEF_KEY, '1'); } catch (e) {}
    const jpg = (n) => {
      const cv = document.createElement('canvas'); cv.width = 240; cv.height = 180;
      const g = cv.getContext('2d'); g.fillStyle = '#123'; g.fillRect(0, 0, 240, 180);
      g.fillStyle = '#eee'; g.font = 'bold 40px sans-serif'; g.fillText(String(n), 20, 100);
      const du = cv.toDataURL('image/jpeg', 0.7); const bin = atob(du.split(',')[1]);
      const u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return u;
    };
    const mkLoop = (nom, nc, regs) => {
      const frags = []; for (let k = 0; k < nc; k++) frags.push(jpg(k));
      return { nombre: nom, cuadros: nc, d: { frags, cols: 240, filas: 180, msCuadro: 40,
        fabricante: '', modelo: '', regiones: regs } };
    };
    /* una region ESPECTRAL: eje X en TIEMPO (seg), eje Y en cm/s. Es lo que trae un Doppler. */
    const REGESP = { x0:0, y0:0, x1:240, y1:180, dx:0.004, dy:0.9, ux:4, uy:7,
                     rx0:0, ry0:90, rvx:0, rvy:0 };
    const REG2D  = { x0:0, y0:0, x1:240, y1:180, dx:0.02, dy:0.02,
                     ux:DCMIMG_UNI_CM, uy:DCMIMG_UNI_CM };
    const disparaEn = (nodo, tipo, x, y) => nodo.dispatchEvent(new MouseEvent(tipo,
      { bubbles:true, cancelable:true, clientX:x, clientY:y, buttons: tipo === 'mouseup' ? 0 : 1, button:0 }));

    /* ===== (i) TRAZAR SOBRE UNA IMAGEN CUYA UNICA REGION ES ESPECTRAL ===== */
    _cineAbrir([mkLoop('DOPPLER', 1, [REGESP])], 'bib');
    await esp(800);
    const V = _vistaA;
    R.espContador = (document.getElementById('cine-num') || {}).textContent || '';
    const bm = document.getElementById('cine-medir'); if (bm) bm.click();
    await esp(350);
    try { medHerramienta('strain'); } catch (e) {}
    await esp(250);
    R.espHerramienta = String(V.medHerr);
    R.espCalibrando = !!V.medCalibrando;
    R.espRegsMedibles = (V.datos.loops[V.datos.i].d.regiones || []).filter(_dcmImgRegionMedible).length;
    R.toasts = []; R.alerts = [];
    const cvm = _medEl('cine-med'); const b = cvm.getBoundingClientRect();
    const cx = Math.round(b.left + b.width / 2), cy = Math.round(b.top + b.height / 2);
    disparaEn(cvm, 'mousedown', cx - 40, cy - 30);
    for (let k = 1; k <= 12; k++) disparaEn(cvm, 'mousemove', cx - 40 + k * 6, cy - 30 + k * 4);
    R.espPts = V.medTrazo ? V.medTrazo.length : 0;
    disparaEn(cvm, 'mouseup', cx + 32, cy + 18);
    await esp(250);
    R.espAreasTrasSoltar = (V.medAreas || []).length;
    R.espMotivo = (R.toasts.concat(R.alerts)).join(' | ').slice(0, 300);
    cineCerrar(); await esp(300);

    /* ===== (ii) EL PLAY CON LA MEDICION ACTIVA, sobre un cineloop bueno ===== */
    _cineAbrir([mkLoop('BUENO', 20, [REG2D])], 'bib');
    await esp(800);
    const V2 = _vistaA;
    const bm2 = document.getElementById('cine-medir'); if (bm2) bm2.click();
    await esp(350);
    R.medOn2 = !!V2.medOn;
    const num = document.getElementById('cine-num');
    R.antes = num ? num.textContent : '';
    const play = document.getElementById('cine-play');
    R.playVisibleConMed = play ? (getComputedStyle(play).display !== 'none' && play.offsetWidth > 0) : false;
    if (play) play.click();
    await esp(600);
    R.timerConMed = !!(V2.datos && V2.datos.timer);
    R.despues = num ? num.textContent : '';
    R.avanzoConMed = R.despues !== R.antes;
    /* y el clic sobre la imagen MIENTRAS SE MIDE: no tiene que pausar ni trazar un punto */
    const rec = document.getElementById('cine-recorte');
    const b2 = rec.getBoundingClientRect();
    disparaEn(rec, 'click', Math.round(b2.left + b2.width / 2), Math.round(b2.top + b2.height / 2));
    await esp(250);
    R.timerTrasClicEnImagen = !!(V2.datos && V2.datos.timer);
    cineCerrar();
  } catch (e) { R.err.push('EXC ' + String(e && e.message || e).slice(0, 300)); }
  return R;
})()
