/* Sintomas 2 y 4: el cineloop no reproduce y no se traza el contorno. Solo MIDE.
   Imagenes SINTETICAS. */
(async () => {
  const R = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  try {
    try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {}
    window.toast = () => {}; window.confirm = () => true; window.alert = () => {};
    /* ** SIN ESTA CLAVE medHerramienta('strain') CAE A 'dist' y la medicion es un denominador
       vacio: _medDefOn() exige el modulo Deformacion prendido. Es la trampa que CLAUDE.md
       declara y la que esta sonda pago en su primera corrida. */
    try { localStorage.setItem(EE_DEF_KEY, '1'); } catch (e) { R.err.push('EE_DEF_KEY'); }
    const jpg = (n) => {
      const cv = document.createElement('canvas'); cv.width = 240; cv.height = 180;
      const g = cv.getContext('2d');
      g.fillStyle = '#123'; g.fillRect(0, 0, 240, 180);
      g.fillStyle = '#eee'; g.font = 'bold 40px sans-serif'; g.fillText(String(n), 20, 100);
      const du = cv.toDataURL('image/jpeg', 0.7);
      const bin = atob(du.split(',')[1]); const u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return u;
    };
    /* -- un loop EN MEMORIA de 20 cuadros, abierto por la puerta directa (sin la tira) -- */
    const frags = []; for (let k = 0; k < 20; k++) frags.push(jpg(k));
    /* ** UNA REGION 2D MEDIBLE, y no es un adorno: sin NINGUNA region, _medAutoCalibrar prende
       el modo calibrar y _medAreaDown sale sin trazar -o sea un denominador vacio que se lee
       igual que «no se puede trazar»-. Un cineloop del ecografo SIEMPRE trae su region. */
    const REG2D = { x0:0, y0:0, x1:240, y1:180, dx:0.02, dy:0.02,
                    ux: DCMIMG_UNI_CM, uy: DCMIMG_UNI_CM };
    const loop = { nombre: 'DIAG-LOOP', cuadros: 20,
      d: { frags, cols: 240, filas: 180, msCuadro: 40, fabricante: '', modelo: '',
           regiones: [REG2D] } };
    _cineAbrir([loop], 'bib');
    await esp(900);
    const V = (typeof _vistaA !== 'undefined') ? _vistaA : null;
    R.abrio = !!document.getElementById('cine-ov');
    R.cuadrosEnVisor = V && V.datos ? V.datos.loops[V.datos.i].cuadros : 0;
    const num = document.getElementById('cine-num');
    R.contadorInicial = num ? num.textContent : 'SIN NODO';

    /* ===== B · REPRODUCIR ===== */
    const play = document.getElementById('cine-play');
    R.hayPlay = !!play;
    R.playVisible = play ? (getComputedStyle(play).display !== 'none' && play.offsetWidth > 0) : false;
    R.timerAntes = !!(V && V.datos && V.datos.timer);
    if (play) play.click();
    await esp(500);
    R.timerDespues = !!(V && V.datos && V.datos.timer);
    R.contadorTrasPlay = num ? num.textContent : '';
    await esp(500);
    R.contadorMasTarde = num ? num.textContent : '';
    R.avanzo = R.contadorTrasPlay !== R.contadorInicial || R.contadorMasTarde !== R.contadorTrasPlay;
    /* pausar */
    if (play) play.click();
    await esp(250);
    R.timerTrasPausa = !!(V && V.datos && V.datos.timer);

    /* ===== Y AHORA: cineAbrirGuardado con el id de una FIJA (lo que el defecto 1 produce) ===== */
    /* se mide aparte, para saber si «abre pero no reproduce» sale de ahi */
    const frag1 = [jpg('F')];
    const loopFija = { nombre: 'DIAG-FIJA', cuadros: 1,
      d: { frags: frag1, cols: 240, filas: 180, msCuadro: 0, fabricante: '', modelo: '', regiones: [] } };
    cineCerrar(); await esp(300);
    _cineAbrir([loopFija], 'bib');
    await esp(700);
    const num2 = document.getElementById('cine-num');
    R.fijaContador = num2 ? num2.textContent : '';
    const V2 = (typeof _vistaA !== 'undefined') ? _vistaA : null;
    const play2 = document.getElementById('cine-play');
    if (play2) play2.click();
    await esp(400);
    R.fijaTimer = !!(V2 && V2.datos && V2.datos.timer);
    R.fijaContadorTrasPlay = num2 ? num2.textContent : '';
    cineCerrar(); await esp(300);

    /* ===== C · TRAZAR UN CONTORNO ===== */
    _cineAbrir([loop], 'bib');
    await esp(900);
    const V3 = (typeof _vistaA !== 'undefined') ? _vistaA : null;
    /* prender la medicion */
    const bm = document.getElementById('cine-medir');
    R.hayBotonMedir = !!bm;
    if (bm) bm.click();
    await esp(400);
    R.medOn = !!(V3 && V3.medOn);
    /* el canvas de trazos y lo que hay ENCIMA del centro de la imagen */
    const rec = document.getElementById('cine-recorte');
    const cv = document.getElementById('cine-cv');
    const cvm = document.getElementById('cine-med');
    R.hayRecorte = !!rec; R.hayCanvas = !!cv; R.hayCanvasMed = !!cvm;
    if (rec) {
      const b = rec.getBoundingClientRect();
      R.recorteCaja = Math.round(b.width) + 'x' + Math.round(b.height);
      const cx = Math.round(b.left + b.width / 2), cy = Math.round(b.top + b.height / 2);
      const en = document.elementFromPoint(cx, cy);
      R.enElCentro = en ? (en.id || en.tagName + '.' + (en.className || '').toString().slice(0, 40)) : 'NADA';
      R.cadenaEncima = [];
      let n = en; for (let k = 0; k < 5 && n; k++) {
        R.cadenaEncima.push((n.id || n.tagName) + (n.className ? '.' + String(n.className).slice(0, 30) : ''));
        n = n.parentElement;
      }
      /* elegir la herramienta de CONTORNO: strain del VI */
      try { medHerramienta('strain'); } catch (e) { R.err.push('medHerramienta: ' + String(e && e.message || e).slice(0, 60)); }
      await esp(300);
      R.herramienta = (typeof _medHerr !== 'undefined') ? String(_medHerr) : (V3 ? String(V3.medHerr) : '?');
      /* cuantos puntos se registran al arrastrar */
      /* ** EL ACUMULADOR ES `medTrazo`, un accesor sobre la vista, y los oyentes del canvas son
         onmousedown/onmousemove -eventos de MOUSE-. La primera corrida de esta sonda disparo
         PointerEvent y leyo V.medArea.pend: midio -1 sobre un producto que funciona. */
      const pts = () => { try { return (V3 && V3.medTrazo) ? V3.medTrazo.length : 0; } catch (e) { return -1; } };
      R.ptsAntes = pts();
      /* el estado del strain, que es lo que decide si el arrastre dibuja o mueve un punto */
      R.strainEstado = (function () { try {
        const S = V3 && V3.strain;
        if (!S) return 'SIN _strain';
        return JSON.stringify({ modo:S.modo, vista:S.vista, fase:S.fase, paso:S.paso,
          eligiendoVista:S.eligiendoVista, ctrl:(S.ctrl||[]).length,
          claves:Object.keys(S).slice(0,14) });
      } catch (e) { return 'ERR ' + String(e && e.message || e).slice(0,60); } })();
      R.medAreaDownHay = (typeof _medAreaDown === 'function');
      /* ** EL MODO CALIBRAR BLOQUEA EL ARRASTRE, y es lo que hizo que la primera corrida de esta
         sonda midiera 0 puntos sobre un producto que funciona. */
      R.calibrando = (function () { try { return !!(V3 && V3.medCalibrando); } catch (e) { return '?'; } })();
      R.regiones = (function () { try { const D = V3 && V3.datos;
        const L = D && D.loops[D.i]; return L ? (L.d.regiones || []).length : -1; } catch (e) { return -2; } })();
      R.regionesMedibles = (function () { try { const D = V3 && V3.datos;
        const L = D && D.loops[D.i];
        return L ? (L.d.regiones || []).filter(_dcmImgRegionMedible).length : -1; } catch (e) { return -2; } })();
      /* el nodo que lleva los oyentes y si estan puestos */
      R.oyPuestos = (function () { try { const c = _medEl('cine-med');
        return 'down=' + (typeof c.onmousedown) + ' move=' + (typeof c.onmousemove) +
               ' disp=' + getComputedStyle(c).display; } catch (e) { return 'ERR'; } })();
      /* _medPuntoCanvas con un evento sintetico */
      R.puntoOK = (function () { try {
        const c = _medEl('cine-med'); const b = c.getBoundingClientRect();
        const pp = _medPuntoCanvas({ clientX: b.left + b.width/2, clientY: b.top + b.height/2 });
        return pp ? Math.round(pp.x) + ',' + Math.round(pp.y) : 'NULL';
      } catch (e) { return 'ERR ' + String(e && e.message || e).slice(0,60); } })();
      /* arrastre sintetico sobre el envoltorio, con pointer events */
      const dispara = (tipo, x, y) => {
        const ev = new MouseEvent(tipo, { bubbles: true, cancelable: true, clientX: x, clientY: y,
          buttons: tipo === 'mouseup' ? 0 : 1, button: 0 });
        (cvm || rec).dispatchEvent(ev);
      };
      const x0 = cx - 40, y0 = cy - 30;
      dispara('mousedown', x0, y0);
      for (let k = 1; k <= 12; k++) dispara('mousemove', x0 + k * 6, y0 + k * 4);
      R.ptsEnArrastre = pts();
      dispara('mouseup', x0 + 72, y0 + 48);
      await esp(200);
      R.ptsTrasSoltar = pts();
      /* ===== y el camino REAL del strain: elegir la vista A4C y despues trazar ===== */
      try {
        R.hayElegirVista = (typeof medStrainElegirVista === 'function');
        if (R.hayElegirVista) { await medStrainElegirVista('a4c'); await esp(300); }
        R.strainTrasElegir = (function () { try { const S = V3 && V3.strain;
          return S ? JSON.stringify({ modo:S.modo, vista:S.vista, fase:S.fase, eligiendoVista:S.eligiendoVista }) : 'SIN';
        } catch (e) { return 'ERR'; } })();
        dispara('mousedown', cx - 40, cy - 30);
        for (let k = 1; k <= 12; k++) dispara('mousemove', cx - 40 + k * 6, cy - 30 + k * 4);
        R.ptsArrastre2 = pts();
        dispara('mouseup', cx + 32, cy + 18);
        await esp(200);
        R.ptsTrasSoltar2 = pts();
      } catch (e) { R.err.push('camino real: ' + String(e && e.message || e).slice(0, 120)); }
      R.trazoEnEstado = (function () {
        try { return JSON.stringify(Object.keys(V3 || {}).filter(k => /med|simp|strain/i.test(k))); }
        catch (e) { return '?'; }
      })();
      /* el canvas de medicion: tiene oyente propio? */
      R.medCvCaja = cvm ? Math.round(cvm.getBoundingClientRect().width) + 'x' + Math.round(cvm.getBoundingClientRect().height) : '';
      R.oyentesRecorte = (function () { try { return typeof getEventListeners === 'function' ? 'si' : 'no-devtools'; } catch (e) { return '?'; } })();
    }
    /* el racimo de botones del grupo H: tapa la imagen? */
    R.racimos = [...document.querySelectorAll('.cine-imgbtns, .cine-imgbtns-br, .cine-imgbtns-bl, .cine-imgbtns-tr')]
      .map(e => { const b = e.getBoundingClientRect();
        return (e.className || '') + ':' + Math.round(b.width) + 'x' + Math.round(b.height); });
    cineCerrar();
  } catch (e) { R.err.push('EXC ' + String(e && e.message || e).slice(0, 300)); }
  return R;
})()
