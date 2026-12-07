/* Lote 26 - las capturas que la orden pide, UN PASO POR FUNCION para que el motor capture ENTRE
   MEDIO y no el estado final. SIN UN DATO DE NINGUN PACIENTE: todo lo que se carga son numeros. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true })); } };
  const jpg = new Uint8Array([255, 216, 255, 217]);
  const REG2D = [{ fmt: 1, tipo: 1, ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 500 }];
  const REGM = [
    { fmt: 1, tipo: 1, ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 200 },
    { fmt: 2, tipo: 1, ux: 4, uy: 3, dx: 0.004, dy: 0.03, x0: 0, y0: 210, x1: 600, y1: 360 },
    { fmt: 3, tipo: 3, ux: 4, uy: 7, dx: 0.004, dy: -1.25, x0: 0, y0: 370, x1: 600, y1: 500, rx0: 0, ry0: 60 }
  ];
  const mk = (n, rg, cu) => ({ nombre: n, cuadros: cu || 8,
    d: { frags: Array(cu || 8).fill(jpg), cols: 600, filas: 500, msCuadro: 40, regiones: rg } });
  let pA = '';
  const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
  const asegG = gr => { try { _vCon(_vistaA, () => { if (_medGrupo !== gr) medGrupoToggle(gr); }); } catch (e) {} };
  const trazar = async pts => { const cv = g(pA + 'cine-med'); if (!cv) return false;
    const ac = (x, y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({ bubbles: true }, ac(pts[0].x, pts[0].y))));
    for (let i = 1; i < pts.length; i++)
      cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({ bubbles: true }, ac(pts[i].x, pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    await esp(180); return true; };
  const tri = (W, H) => { const p = [], cx = 300, yb = 235, x0 = cx - W / 2, x1 = cx + W / 2, ya = yb - H, paso = 12;
    const n1 = Math.ceil(Math.hypot(W / 2, H) / paso);
    for (let i = 0; i <= n1; i++) p.push({ x: Math.round(x0 + (cx - x0) * i / n1), y: Math.round(yb + (ya - yb) * i / n1) });
    for (let i = 1; i <= n1; i++) p.push({ x: Math.round(cx + (x1 - cx) * i / n1), y: Math.round(ya + (yb - ya) * i / n1) });
    return p; };
  const clicEn = (x, y) => { const cv = g(pA + 'cine-med'); if (!cv) return false;
    const rc = cv.getBoundingClientRect();
    cv.dispatchEvent(new MouseEvent('click', { bubbles: true,
      clientX: rc.left + x * (rc.width / cv.width), clientY: rc.top + y * (rc.height / cv.height) }));
    return true; };
  const abrir = async (rg, cu) => {
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(280);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso', '70'); sv('talla', '170');
    await esp(140);
    _cineAbrir([mk('fix', rg, cu)]);
    await esp(460);
    pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    try { if (!_medOn) g(pA + 'cine-medir').click(); } catch (e) {}
    await esp(340);
    return !!(_medOn && g(pA + 'cine-med'));
  };

  window.__l26caps = {
    async preparar() { return { listo: await abrir(REG2D) }; },

    /* (a) el AREA con el volumen de la AI ya medido, UNA vista */
    async a1_areaUnaVista() {
      await abrir(REG2D);
      aseg('aivol'); await esp(300);
      try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
      await esp(180);
      await trazar(tri(175, 200));
      try { _vCon(_vistaA, () => medAivConfirmar()); } catch (e) {}
      await esp(320);
      aseg('area'); await esp(420);
      const b = lim(txt(g(pA + 'cine-med-barra')));
      return { sel: '#' + pA + 'cine-panel',
        filaAreaAI: b.indexOf('rea de AI') >= 0,
        aporte: (typeof _aivAreaDeA4C === 'function') ? Number(_aivAreaDeA4C().toFixed(2)) : null,
        circulos: document.querySelectorAll('[data-med-circ="area.ai"]').length,
        aria: (function () { const x = document.querySelector('[data-med-circ="area.ai"]');
          return x ? x.getAttribute('aria-pressed') : null; })(),
        campoAiArea: vv('ai_area'),
        /* la tabla del volumen de la AI NO se ve con Area elegida */
        panelAI: vis(g('cine-aiv-uni')), panelSimpson: vis(g('cine-simp-uni')) };
    },

    /* (b) el CIRCULO verde con el valor en el informe */
    async b1_circuloVerde() {
      const bt = document.querySelector('[data-med-circ="area.ai"]');
      if (bt) { bt.click(); await esp(540); }
      return { sel: '#' + pA + 'cine-panel',
        aria: (function () { const x = document.querySelector('[data-med-circ="area.ai"]');
          return x ? x.getAttribute('aria-pressed') : null; })(),
        campoAiArea: vv('ai_area') };
    },

    /* (c) la TRICUSPIDE con la VCI en el informe, cambiando el colapso TRES veces */
    async c1_colapso50mas() {
      await abrir(REG2D);
      asegG('dop'); await esp(260);
      try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      await esp(320);
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; } catch (e) {}
      sv('vmax_it', '3.5'); sv('vci_diam', '20');
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await esp(420);
      const b = Array.prototype.filter.call(document.querySelectorAll('[data-dop-vcicol]'),
        x => x.getAttribute('data-dop-vcicol') === '>50')[0];
      if (b) { b.click(); await esp(560); }
      const D = (function () { try { return _dopDerivados(); } catch (e) { return {}; } })();
      return { sel: '#' + pA + 'cine-panel', vci_col: vv('vci_col'), pmad: vv('pmad'),
        psapInforme: vv('psap_calc'), psapVisor: D.psap, fuente: D.padPsapFuente };
    },
    async c2_colapso50menos() {
      const b = Array.prototype.filter.call(document.querySelectorAll('[data-dop-vcicol]'),
        x => x.getAttribute('data-dop-vcicol') === '<50')[0];
      if (b) { b.click(); await esp(560); }
      const D = (function () { try { return _dopDerivados(); } catch (e) { return {}; } })();
      return { sel: '#' + pA + 'cine-panel', vci_col: vv('vci_col'), pmad: vv('pmad'),
        psapInforme: vv('psap_calc'), psapVisor: D.psap, fuente: D.padPsapFuente };
    },
    async c3_colapsoQuitado() {
      const b = Array.prototype.filter.call(document.querySelectorAll('[data-dop-vcicol]'),
        x => x.getAttribute('data-dop-vcicol') === '<50')[0];
      if (b) { b.click(); await esp(560); }
      const D = (function () { try { return _dopDerivados(); } catch (e) { return {}; } })();
      return { sel: '#' + pA + 'cine-panel', vci_col: vv('vci_col'), pmad: vv('pmad'),
        psapInforme: vv('psap_calc'), psapVisor: D.psap === undefined ? null : D.psap };
    },

    /* (d) una fila con «en la app: X» -- la del SIMPSON, que es la que esta tanda agrega */
    async d1_enLaApp() {
      await abrir(REG2D);
      aseg('simpson'); await esp(300);
      try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
      await esp(200);
      await trazar(tri(150, 190));
      try { _vCon(_vistaA, () => medSimpsonConfirmar()); } catch (e) {}
      await esp(220);
      await trazar(tri(110, 170));
      try { _vCon(_vistaA, () => medSimpsonConfirmar()); } catch (e) {}
      await esp(360);
      sv('vdfvi', '99'); sv('vsfvi', '44'); sv('fevi', '61');
      await esp(320);
      try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
      await esp(420);
      const t = lim(txt(g('cine-simp-uni')));
      return { sel: '#cine-simp-uni', dice: t.indexOf('en la app:') >= 0,
        frag: t.slice(0, 160) };
    },

    /* (e) una medida vertical en MODO M, con la regla dibujada vertical */
    async e1_modoM() {
      await abrir(REGM, 1);
      aseg('dist'); await esp(400);
      try { if (_medLineas) _medLineas.length = 0; } catch (e) {}
      try { _medPuntos.length = 0; } catch (e) {}
      /* los dos puntos con 120 px de corrimiento horizontal: la regla tiene que salir VERTICAL */
      clicEn(190, 240); await esp(240); clicEn(310, 292); await esp(520);
      const L = _medLineas || []; const l = L[L.length - 1];
      const b = lim(txt(g(pA + 'cine-med-barra')));
      return { sel: '#' + pA + 'cine-panel',
        mm: (l && l.mm != null) ? Number(l.mm.toFixed(3)) : null,
        soloVertical: !!(l && l.soloVertical),
        diceModoM: b.indexOf('En modo M, la distancia cuenta') >= 0,
        /* y la MISMA altura sin corrimiento da el mismo valor */
        mismoSinCorrer: await (async function () {
          try { if (_medLineas) _medLineas.length = 0; } catch (e) {}
          try { _medPuntos.length = 0; } catch (e) {}
          clicEn(190, 240); await esp(240); clicEn(190, 292); await esp(480);
          const L2 = _medLineas || []; const l2 = L2[L2.length - 1];
          return (l2 && l2.mm != null) ? Number(l2.mm.toFixed(3)) : null;
        })() };
    }
  };
  return { listo: true, pasos: Object.keys(window.__l26caps) };
})()
