(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const txt = n => (n ? String(n.textContent || '') : '');
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    sv('peso','70'); sv('talla','170');
    await esp(140);
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    const cv = g(pA + 'cine-med');
    const trazar = async (pts) => {
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(180);
    };
    const tri = (W, H) => { const p=[],cx=300,yb=235,x0=cx-W/2,x1=cx+W/2,ya=yb-H,paso=12;
      const n1=Math.ceil(Math.hypot(W/2,H)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };

    /* ── 1) EL SIMPSON CON UNA SOLA VISTA: la fila de su ventana, y SU CIRCULO ── */
    if (_medHerr !== 'simpson') medHerramienta('simpson');
    await esp(240);
    await trazar(tri(160, 190)); medSimpsonConfirmar(); await esp(300);
    await trazar(tri(120, 150)); medSimpsonConfirmar(); await esp(360);
    try { _simpUniPintar(); } catch (e) {}
    await esp(300);
    const FV = (typeof _simpFilasVivas === 'function') ? _simpFilasVivas() : [];
    R.simpUnaVista = {
      filas: FV.map(f => ({ rot: f.rot, k: f.k || null, mono: !!f.mono,
        parcial: !!f.parcial, fevi: (f.m && f.m.fevi != null) ? +f.m.fevi.toFixed(1) : null })),
      circTabla: g('cine-simp-uni')
        ? Array.prototype.map.call(g('cine-simp-uni').querySelectorAll('[data-simp-circ]'),
            b => b.getAttribute('data-simp-circ')) : null,
      filaPanel: txt(g(pA + 'cine-simp-fila')).replace(/\s+/g,' ').trim().slice(0, 110),
      circPanel: g(pA + 'cine-simp-fila')
        ? g(pA + 'cine-simp-fila').querySelectorAll('[data-simp-circ]').length : null
    };

    /* ── 2) MUT 01: con UNO solo de los tres campos coincidiendo, el circulo NO puede ser verde ── */
    const fila = FV.filter(f => f.mono)[0];
    R.mut01 = { hay: !!fila };
    if (fila) {
      const m = fila.m;
      sv('vdfvi',''); sv('vsfvi',''); sv('fevi','');
      await esp(200);
      R.mut01.vacio = (typeof _simpCircEstado === 'function') ? _simpCircEstado(m) : null;
      /* SOLO la FEVI, con los dos volumenes vacios */
      sv('fevi', String(Math.round(m.fevi)));
      await esp(220);
      R.mut01.soloFevi = { est: _simpCircEstado(m),
        campos: { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value, fevi:(g('fevi')||{}).value } };
      /* SOLO la FEVI, con los dos volumenes CARGADOS CON OTROS numeros */
      sv('vdfvi', String((m.vfd + 40).toFixed(1))); sv('vsfvi', String((m.vfs + 30).toFixed(1)));
      await esp(220);
      R.mut01.soloFeviOtrosVol = { est: _simpCircEstado(m),
        campos: { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value, fevi:(g('fevi')||{}).value } };
      try { _simpUniPintar(); } catch (e) {}
      await esp(260);
      const b = g('cine-simp-uni')
        ? g('cine-simp-uni').querySelector('[data-simp-circ="' + (fila.k || '') + '"]') : null;
      R.mut01.pressed = b ? b.getAttribute('aria-pressed') : null;
      sv('vdfvi',''); sv('vsfvi',''); sv('fevi','');
      await esp(160);
    }

    /* ── 3) MUT 20: el par de la fila del FAC ── */
    R.mut20 = {
      areaFac: (typeof _medAppCampo === 'function') ? (_medAppCampo('area.fac') || null) : 'SIN FUNCION',
      estadoConParNulo: (typeof _medCircEstado === 'function') ? _medCircEstado('area.fac', 41) : null,
      vdFacExiste: !!g('vd_fac')
    };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
