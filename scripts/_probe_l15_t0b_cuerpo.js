/* TAREA 0.2 y 0.4 - el visor en pantalla completa real. Define window.__L15 y MIDE. */
(() => {
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const mkJpeg = (col) => {
    const c = document.createElement('canvas'); c.width = 600; c.height = 500;
    const g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 600, 500);
    const b64 = c.toDataURL('image/jpeg').split(',')[1];
    const bin = atob(b64); const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  };
  const rect = id => { const e = document.getElementById(id); if (!e) return null;
    const r = e.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
  const col = (id, prop) => { const e = document.getElementById(id); if (!e) return null;
    return getComputedStyle(e)[prop]; };
  window.__L15 = {
    prep: async (sinEscala) => {
      const R = { err: [] };
      try {
        const jpeg = mkJpeg('#00ff00');
        const reg2d = { tipo: 1, x0: 20, y0: 20, x1: 580, y1: 480, ux: 3, uy: 3, dx: 0.05, dy: 0.05,
                        rx0: 20, ry0: 20, rvx: 0, rvy: 0 };
        const d = { frags: new Array(8).fill(jpeg), cols: 600, filas: 500, msCuadro: 40,
                    regiones: sinEscala ? [] : [reg2d] };
        try { limpiarCampos(true); } catch (e) {}
        localStorage.setItem('cfg-guardar-imagenes', '0');
        _cineAbrir([{ nombre: 'fs.dcm', cuadros: 8, d }]);
        await esperar(300);
        if (!_medOn) medToggle();
        await esperar(160);
        medHerramienta('dist');
        await esperar(160);
        R.medOn = !!_medOn;
        R.colVisible = !document.getElementById('cine-ov').classList.contains('cine-sinpanel');
        R.hayBotonFs = !!document.getElementById('cine-fs');
        R.fsBtnRect = rect('cine-fs');
        const sp = document.querySelector('#cine-fs > span');
        R.fsSpanColor = sp ? getComputedStyle(sp).color : null;
        R.fsSpanFondo = sp ? getComputedStyle(sp).backgroundColor : null;
        R.fsSpanBorde = sp ? getComputedStyle(sp).borderColor : null;
        R.fsSpanRect = sp ? (() => { const r = sp.getBoundingClientRect();
          return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; })() : null;
        R.quienRecibeElClic = (() => { const b = document.getElementById('cine-fs'); if (!b) return null;
          const r = b.getBoundingClientRect();
          const e = document.elementFromPoint(Math.round(r.left + r.width/2), Math.round(r.top + r.height/2));
          return e ? (e.id || e.tagName + '.' + (e.className || '')).slice(0,60) : '(nada)'; })();
        R.fsBtnTitle = (document.getElementById('cine-fs') || {}).title;
        R.fsBtnHTML = (document.getElementById('cine-fs') || {}).innerHTML;
        R.nBotRacimoTR = document.querySelectorAll('#cine-imgtr button').length;
      } catch (e) { R.err.push('prep: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── 0.4 · la barra de reproducir en pantalla completa con la columna visible ── */
    medirFs: () => {
      const R = { err: [] };
      try {
        const ov = document.getElementById('cine-ov');
        R.fsActiva = (typeof cineFsActiva === 'function') ? cineFsActiva() : null;
        R.claseFs = ov ? ov.classList.contains('cine-fs') : null;
        R.fsElemId = document.fullscreenElement ? (document.fullscreenElement.id || '(sin id)') : null;
        R.rRecorte = rect('cine-recorte');
        R.rCanvas = rect('cine-cv');
        R.rBarra = rect('cine-med-barra');
        R.rCtrl = rect('cine-ctrl');
        R.rNum = rect('cine-num');
        R.rPanel = rect('cine-panel');
        R.rColDer = rect('cine-der-slot');
        /* cuanto del borde de abajo de la imagen tapa cada franja */
        const img = R.rCanvas || R.rRecorte;
        const tapa = r => (r && img) ? Math.max(0, (img.y + img.h) - r.y) : null;
        R.tapaCtrl = tapa(R.rCtrl);
        R.tapaBarra = tapa(R.rBarra);
        R.anchoCtrlVsImg = (R.rCtrl && img) ? (R.rCtrl.w - img.w) : null;
        /* contraste del contador contra el fondo de su franja */
        R.numTxt = (document.getElementById('cine-num') || {}).textContent;
        R.numColor = col('cine-num', 'color');
        R.ctrlFondo = col('cine-ctrl', 'backgroundColor');
        try {
          const ct = (c, f) => Math.round(_medContraste(_medLumDe(c).L, _medLumDe(f).L) * 100) / 100;
          /* la franja es rgba(8,10,14,.72) SOBRE la imagen: se compone contra tres fondos */
          const comp = (a, b, al) => 'rgb(' + Math.round(a[0]*al + b[0]*(1-al)) + ',' +
            Math.round(a[1]*al + b[1]*(1-al)) + ',' + Math.round(a[2]*al + b[2]*(1-al)) + ')';
          const fr = [8,10,14];
          R.contrasteSobreNegro = ct(R.numColor, comp(fr, [0,0,0], 0.72));
          R.contrasteSobreGris  = ct(R.numColor, comp(fr, [128,128,128], 0.72));
          R.contrasteSobreBlanco= ct(R.numColor, comp(fr, [255,255,255], 0.72));
          R.fondoCompuestoBlanco = comp(fr, [255,255,255], 0.72);
        } catch (e) { R.err.push('contraste: ' + e.message); }
        /* el renglon propio: cuanto aire queda entre el borde de abajo de la imagen y el panel */
        R.aireDebajoImg = (R.rPanel && (R.rCanvas || R.rRecorte))
          ? (R.rPanel.y + R.rPanel.h) - ((R.rCanvas || R.rRecorte).y + (R.rCanvas || R.rRecorte).h) : null;
        R.altoViewport = window.innerHeight; R.anchoViewport = window.innerWidth;
        R.imgh = getComputedStyle(document.getElementById('cine-ov')).getPropertyValue('--cine-imgh');
        R.ocultos = ov ? ov.classList.contains('cine-fs-ocultos') : null;
      } catch (e) { R.err.push('medirFs: ' + String(e && e.message || e)); }
      return R;
    },
    /* ── 0.2 · el censo de los cuadros que se montan FUERA de #cine-ov ── */
    censoMontaje: () => {
      const R = { err: [], cuadros: {} };
      try {
        const ov = document.getElementById('cine-ov');
        const fsEl = document.fullscreenElement || null;
        const ver = (sel, nom) => {
          const n = document.querySelector(sel);
          R.cuadros[nom] = n ? {
            existe: true,
            padre: n.parentNode === document.body ? 'body' : (n.parentNode && n.parentNode.id) || '(otro)',
            dentroDelOv: !!(ov && ov.contains(n)),
            dentroDelFs: !!(fsEl && fsEl.contains(n)),
            rect: (() => { const r = n.getBoundingClientRect();
              return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; })()
          } : { existe: false };
        };
        ver('[data-med-calmm]', 'calmm');
        ver('[data-med-aviso]', 'aviso');
        ver('#med-info-ov', 'info');
        ver('[data-vpicker]', 'vpicker');
        ver('[data-med-calvel]', 'calvel');
        R.fsElemId = fsEl ? (fsEl.id || '(sin id)') : null;
      } catch (e) { R.err.push('censo: ' + String(e && e.message || e)); }
      return R;
    },
    dosVistas: async () => {
      try { vistaBAbrir(); } catch (e) { return { err: String(e && e.message || e) }; }
      await esperar(500);
      return { ok: true, clase2v: document.getElementById('cine-paneles').classList.contains('cine-2v') };
    },
    sinColumna: async () => {
      try { cinePanelToggle(); } catch (e) { return { err: String(e && e.message || e) }; }
      await esperar(300);
      return { ok: true, sinpanel: document.getElementById('cine-ov').classList.contains('cine-sinpanel') };
    },
    /* para que node pueda clickear el canvas en coordenadas de pantalla */
    puntoCanvas: (ix, iy) => {
      const c = document.getElementById('cine-med');
      if (!c) return null;
      const r = c.getBoundingClientRect();
      return { x: Math.round(r.left + ix * (r.width / c.width)), y: Math.round(r.top + iy * (r.height / c.height)) };
    },
    estadoMed: () => ({
      calibrando: !!window._medCalibrando,
      herr: (typeof _medHerr !== 'undefined') ? _medHerr : null,
      nPuntos: (typeof _medPuntos !== 'undefined' && _medPuntos) ? _medPuntos.length : 'SIN ACCESO',
      calib: (typeof _medCalib !== 'undefined' && _medCalib) ? { mmPorPx: _medCalib.mmPorPx, mmRef: _medCalib.mmRef } : null
    })
  };
  return { listo: true };
})()
