/* TAREA 2 - el boton visible, el modo solo video, la vuelta al estado y la franja. Solo MIDE. */
(() => {
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const mkJpeg = (col, w, h) => {
    const c = document.createElement('canvas'); c.width = w || 600; c.height = h || 500;
    const g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
    const b64 = c.toDataURL('image/jpeg').split(',')[1];
    const bin = atob(b64); const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  };
  const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
  const rid = id => rc(document.getElementById(id));
  const ct = (c, f) => { try { return Math.round(_medContraste(_medLumDe(c).L, _medLumDe(f).L) * 100) / 100; } catch (e) { return null; } };
  window.__L15 = {
    prep: async (ancho, alto) => {
      const R = { err: [] };
      try {
        const jpeg = mkJpeg('#00ff00', ancho || 1016, alto || 708);
        const reg2d = { tipo: 1, x0: 0, y0: 0, x1: (ancho || 1016) - 1, y1: (alto || 708) - 1,
                        ux: 3, uy: 3, dx: 0.05, dy: 0.05, rx0: 0, ry0: 0, rvx: 0, rvy: 0 };
        const d = { frags: new Array(12).fill(jpeg), cols: ancho || 1016, filas: alto || 708,
                    msCuadro: 40, regiones: [reg2d] };
        try { limpiarCampos(true); } catch (e) {}
        localStorage.setItem('cfg-guardar-imagenes', '0');
        _cineAbrir([{ nombre: 'solo.dcm', cuadros: 12, d }]);
        await esperar(420);
        /* ── 2.1 · el boton de pantalla completa ── */
        const b = document.getElementById('cine-fs');
        const sp = b && b.firstElementChild;
        R.fsHaySpan = !!(sp && sp.tagName === 'SPAN');
        R.fsHaySvg = !!(sp && sp.querySelector('svg'));
        R.fsClase = b ? b.className : null;
        R.fsTitle = b ? b.title : null;
        R.fsAria = b ? b.getAttribute('aria-label') : null;
        R.fsRect = rc(b);
        R.fsSpanRect = rc(sp);
        if (sp) { const g = getComputedStyle(sp);
          R.fsSpanFondo = g.backgroundColor; R.fsSpanColor = g.color; R.fsSpanBorde = g.borderTopColor;
          R.fsContrasteGlifo = ct(g.color, 'rgb(27,86,184)'); }
        /* ── 2.2 · el boton del modo solo video, DEBAJO ── */
        const bs = document.getElementById('cine-solo');
        const sps = bs && bs.firstElementChild;
        R.soloHayBoton = !!bs;
        R.soloHaySvg = !!(sps && sps.querySelector('svg'));
        R.soloSpanFondo = sps ? getComputedStyle(sps).backgroundColor : null;
        R.soloTitle = bs ? bs.title : null;
        R.soloAria = bs ? bs.getAttribute('aria-label') : null;
        R.soloRect = rc(bs);
        R.soloDebajoDeFs = !!(R.fsRect && R.soloRect && R.soloRect.y >= R.fsRect.y + R.fsRect.h - 2);
        R.nBotRacimo = document.querySelectorAll('#cine-imgtr button').length;
        R.botones44 = Array.prototype.map.call(document.querySelectorAll('#cine-imgtr button'), x => rc(x).h);
      } catch (e) { R.err.push('prep: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── el estado ANTES de entrar: lo medido, lo calibrado, el cuadro y la columna ── */
    sembrar: async () => {
      const R = {};
      try {
        if (!_medOn) medToggle();
        await esperar(180);
        medHerramienta('dist');
        await esperar(120);
        const c = document.getElementById('cine-med');
        const pt = (ix, iy) => { const r = c.getBoundingClientRect();
          return { clientX: r.left + ix * (r.width / c.width), clientY: r.top + iy * (r.height / c.height), bubbles: true }; };
        c.dispatchEvent(new MouseEvent('click', pt(100, 100)));
        await esperar(140);
        c.dispatchEvent(new MouseEvent('click', pt(300, 100)));
        await esperar(260);
        _vCon(_vistaA, function () { cineIr(5); });
        await esperar(300);
      } catch (e) { R.err = String(e && e.message || e); }
      return Object.assign(R, window.__L15.estado());
    },
    estado: () => {
      const V = _vistaA, D = V && V.datos;
      return {
        nLineas: (typeof _medLineas !== 'undefined' && _medLineas) ? _medLineas.length : 'SIN ACCESO',
        nAreas: (typeof _medAreas !== 'undefined' && _medAreas) ? _medAreas.length : 'SIN ACCESO',
        cm2: (typeof _medAreas !== 'undefined' && _medAreas && _medAreas.length) ? _medAreas[_medAreas.length-1].cm2 : null,
        mmLinea: (typeof _medLineas !== 'undefined' && _medLineas && _medLineas.length) ? _medLineas[_medLineas.length - 1].mm : null,
        calib: (typeof _medCalib !== 'undefined' && _medCalib) ? _medCalib.mmPorPx : null,
        cuadro: D ? D.cuadro : null,
        medOn: !!_medOn,
        sinColumna: document.getElementById('cine-ov').classList.contains('cine-sinpanel'),
        herr: (typeof _medHerr !== 'undefined') ? _medHerr : null,
        padreRecorte: (document.getElementById('cine-recorte') || {}).parentNode
          ? document.getElementById('cine-recorte').parentNode.id || '(sin id)' : null,
        rRecorte: rid('cine-recorte'), rCv: rid('cine-cv')
      };
    },
    entrar: async () => {
      const r = cineSoloEntrar();
      await esperar(500);
      return { devolvio: r, activo: cineSoloActivo() };
    },
    medirSolo: () => {
      const R = {};
      const capa = document.querySelector('[data-cine-solo]');
      R.hayCapa = !!capa;
      if (!capa) return R;
      R.capaPadre = capa.parentNode === document.body ? 'body' : (capa.parentNode.id || '(otro)');
      R.capaRect = rc(capa);
      R.capaFondo = getComputedStyle(capa).backgroundColor;
      R.vp = { w: window.innerWidth, h: window.innerHeight };
      /* el video: sin deformar y lo mas grande posible dentro de su zona */
      const cv = document.getElementById('cine-cv'), env = document.getElementById('cine-recorte');
      R.rCv = rc(cv); R.rEnv = rc(env);
      R.pxCanvas = cv ? { w: cv.width, h: cv.height } : null;
      if (cv && R.rCv) {
        const propOrig = cv.width / cv.height, propVista = R.rCv.w / R.rCv.h;
        R.deforma = Math.abs(propOrig - propVista) > 0.01;
        R.propOrig = Math.round(propOrig * 10000) / 10000;
        R.propVista = Math.round(propVista * 10000) / 10000;
      }
      R.zonaRect = rc(capa.querySelector('.cine-solo-img'));
      R.imghCapa = getComputedStyle(capa).getPropertyValue('--cine-imgh');
      /* los controles, y NINGUNO MAS */
      const ctrl = capa.querySelector('.cine-solo-ctrl');
      R.ctrlRect = rc(ctrl);
      R.nBotonesCtrl = ctrl ? ctrl.querySelectorAll('button').length : null;
      R.nRange = ctrl ? ctrl.querySelectorAll('input[type=range]').length : null;
      R.titulosCtrl = ctrl ? Array.prototype.map.call(ctrl.querySelectorAll('button'), b => b.title) : null;
      R.nBotonesCapa = capa.querySelectorAll('button').length;
      R.nBotonesVisibles = Array.prototype.filter.call(capa.querySelectorAll('button'),
        b => getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().height > 0).length;
      R.titulosVisibles = Array.prototype.filter.call(capa.querySelectorAll('button'),
        b => getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().height > 0)
        .map(b => b.title);
      R.nRangeVisibles = Array.prototype.filter.call(capa.querySelectorAll('input'),
        b => getComputedStyle(b).display !== 'none').length;
      /* los ids que la capa AGREGA son cero: los 13 que tiene adentro viajaron con el
         envoltorio `cine-recorte`, que es un nodo del visor y vuelve a su lugar al salir */
      R.idsPropios = Array.prototype.filter.call(capa.querySelectorAll('[id]'),
        n => !document.getElementById('cine-recorte').contains(n)).map(n => n.id);
      R.nControlesConId = capa.querySelectorAll('[id]').length;
      R.nInputsConId = capa.querySelectorAll('input[id],select[id],textarea[id]').length;
      R.numTxt = (capa.querySelector('.cine-solo-num') || {}).textContent;
      R.numColor = ctrl ? getComputedStyle(capa.querySelector('.cine-solo-num')).color : null;
      R.numTam = ctrl ? getComputedStyle(capa.querySelector('.cine-solo-num')).fontSize : null;
      R.ctrlFondo = ctrl ? getComputedStyle(ctrl).backgroundColor : null;
      R.contrasteNum = ct(R.numColor, 'rgb(8,10,14)');
      R.altosBoton = ctrl ? Array.prototype.map.call(capa.querySelectorAll('button'), b => rc(b).h) : null;
      /* lo que NO tiene que verse */
      R.medVisible = (() => { const m = document.getElementById('cine-med');
        return m ? getComputedStyle(m).display !== 'none' : null; })();
      R.racimosVisibles = Array.prototype.filter.call(capa.querySelectorAll('.cine-imgbtns'),
        n => getComputedStyle(n).display !== 'none').length;
      R.hayColumna = !!capa.querySelector('[id$="cine-med-barra"],[id$="cine-der-slot"]');
      R.hayCapturar = !!capa.querySelector('[id$="cine-med-cap"]');
      R.salirRect = rc(capa.querySelector('.cine-solo-salir'));
      R.salirOpac = getComputedStyle(capa.querySelector('.cine-solo-salir')).opacity;
      R.ocultos = capa.classList.contains('cine-solo-ocultos');
      R.fsActiva = cineFsActiva();
      return R;
    },
    esperarOcultos: async () => {
      await esperar(3400);
      const capa = document.querySelector('[data-cine-solo]');
      if (!capa) return { err: 'sin capa' };
      const ctrl = capa.querySelector('.cine-solo-ctrl');
      const sal = capa.querySelector('.cine-solo-salir');
      const r = { ocultos: capa.classList.contains('cine-solo-ocultos'),
                  opacCtrl: getComputedStyle(ctrl).opacity,
                  eventosCtrl: getComputedStyle(ctrl).pointerEvents,
                  opacSalir: getComputedStyle(sal).opacity,
                  salirVisible: getComputedStyle(sal).display !== 'none' && +getComputedStyle(sal).opacity > 0 };
      capa.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
      await esperar(120);
      r.trasMover = !capa.classList.contains('cine-solo-ocultos');
      return r;
    },
    salir: async () => { const r = cineSoloSalir(); await esperar(420); return { devolvio: r, activo: cineSoloActivo() }; },
    numColorNormal: () => { const n = document.getElementById('cine-num');
      return n ? getComputedStyle(n).color : null; },
    /* el denominador de 2.3: una medicion y una calibracion que de verdad existan. Se siembran
       en el estado, que es donde el visor las guarda, y se repinta por su dueño. */
    sembrarMedido: () => {
      try {
        _medLineas.push({ ax: 100, ay: 100, bx: 400, by: 100, mm: 42.5 });
        _medAreas.push({ pts: [{x:10,y:10},{x:90,y:10},{x:90,y:90}], cm2: 3.21, est: 'ai' });
        _medCalib = { mmPorPx: 0.1234, mmRef: 37 };
        _medPintar();
        return { nLineas: _medLineas.length, nAreas: _medAreas.length, calib: _medCalib.mmPorPx,
                 mm: _medLineas[_medLineas.length-1].mm };
      } catch (e) { return { err: String(e && e.message || e) }; }
    },
    /* 2.5 · sin API de pantalla completa de elemento */
    sinApi: async () => {
      const ov = document.getElementById('cine-ov');
      const g1 = ov.requestFullscreen, g2 = ov.webkitRequestFullscreen;
      ov.requestFullscreen = null; ov.webkitRequestFullscreen = null;
      const antes = ov.classList.contains('cine-max');
      cineFsToggle();
      await esperar(300);
      const r = { maxAntes: antes, maxDespues: ov.classList.contains('cine-max'),
                  fsActiva: cineFsActiva(), title: (document.getElementById('cine-fs') || {}).title };
      cineFsToggle(); await esperar(200);
      ov.requestFullscreen = g1; ov.webkitRequestFullscreen = g2;
      return r;
    }
  };
  return { listo: true };
})()
