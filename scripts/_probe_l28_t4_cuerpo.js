/* Lote 28 - TAREAS 4, 5, 6, 7, 9, 11 y 12, con gestos reales. Sin un dato de ningun paciente. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(160);
    _cineAbrir([mk('IMG-x')]); await esp(500);
    const P = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(P + 'cine-medir').click();
    await esp(320);
    try { _vCon(_vistaA, () => { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; }); } catch (e) {}

    const toc = async (id) => { const b = g(P + id); if (b) b.click(); await esp(300); return !!b; };
    const barra = () => g(P + 'cine-med-barra');
    const filaDe = (nom) => { const b = barra(); if (!b) return null; let o = null;
      b.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
        if (String(tr.textContent || '').indexOf(nom) >= 0) o = tr; });
      return o; };
    const leerFila = (nom) => { const tr = filaDe(nom); if (!tr) return null;
      return { txt: lim(tr.textContent),
        circ: tr.querySelectorAll('[data-med-circ]').length,
        corr: tr.querySelectorAll('[data-areas-corr]').length,
        borrar: tr.querySelectorAll('[data-areas-borrar]').length,
        medir: Array.prototype.filter.call(tr.querySelectorAll('button'),
          x => /Medir/.test(x.textContent || '')).length }; };
    const pie = () => { const b = barra(); if (!b) return null; let o = null;
      b.querySelectorAll('div').forEach(d => { const t = lim(d.textContent);
        if (t.indexOf('Medir no escribe nada') >= 0) o = t; });
      return o; };
    const avisoAD = () => { const b = barra(); if (!b) return null; let o = null;
      b.querySelectorAll('div').forEach(d => { const t = lim(d.textContent);
        if (t.indexOf('no se ve en una apical de dos') >= 0) o = t; });
      return o; };
    const midiendo = () => { const b = barra(); if (!b) return null; let o = null;
      b.querySelectorAll('div').forEach(d => { const t = lim(d.textContent);
        if (t.indexOf('Midiendo para') === 0) o = t; });
      return o; };
    const trazar = async (W, H) => { const cv = g(P + 'cine-med'); if (!cv) return false;
      const ac = (x, y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
      const cx = 300, yb = 235, x0 = cx - W/2, x1 = cx + W/2, ya = yb - H, pts = [];
      const n1 = Math.ceil(Math.hypot(W/2, H) / 12);
      for (let i = 0; i <= n1; i++) pts.push({ x: Math.round(x0 + (cx-x0)*i/n1), y: Math.round(yb + (ya-yb)*i/n1) });
      for (let i = 1; i <= n1; i++) pts.push({ x: Math.round(cx + (x1-cx)*i/n1), y: Math.round(ya + (yb-ya)*i/n1) });
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({ bubbles:true }, ac(pts[0].x, pts[0].y))));
      for (let i = 1; i < pts.length; i++)
        cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({ bubbles:true }, ac(pts[i].x, pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles:true }));
      await esp(360); return true; };

    /* ══ TAREA 5: el auto-armado de los grupos de UNA fila ══ */
    await toc('cine-med-dist');
    const dest = async (m) => { for (let i = 0; i < 3; i++) {
        let a = null; try { a = _d2Estado().modo; } catch (e) {}
        if (a === m) break; await toc('cine-est-' + m); }
      let d = null; try { d = _d2Estado().destino; } catch (e) {}
      return d; };
    R.t5 = { vci: await dest('vci'), ai: await dest('ai'), ao: await dest('ao'),
             vi: await dest('vi') };
    await dest('vci');
    R.t5_midiendo = (function () { const c = g('d2-cajon'); if (!c) return null; let o = null;
      c.querySelectorAll('div').forEach(d => { const t = lim(d.textContent);
        if (t.indexOf('Midiendo para') === 0) o = t; }); return o; })();

    /* ══ TAREA 4: la fila aparece al tocar el boton, sin medir ══ */
    await toc('cine-med-area');
    R.t4_sinElegir = { ai: leerFila('Área de AI'), nFilas: (function () {
      const b = barra(); return b ? b.querySelectorAll('table.med-tabla tbody tr').length : -1; })() };
    await toc('cine-est-area-ai');
    R.t4_aiElegida = leerFila('Área de AI');
    R.t4_midiendo = midiendo();
    R.t4_pieAI = pie();
    /* y nada mas aparece: la de AD no */
    R.t4_adNoEsta = !filaDe('Área de AD');
    /* ══ y con el contorno REAL ══ */
    await trazar(150, 190);
    R.t4_trasTrazar = leerFila('Área de AI');
    R.t4_valor = (function () { try { return _medAreaDeEst('ai'); } catch (e) { return 'ERR'; } })();

    /* ══ TAREA 9: la oracion de las auriculas solo con AI o AD ══ */
    await toc('cine-est-area-vdd');
    R.t9_vdd = { pie: pie(), fila: !!filaDe('Área VD telediastólica') };
    await toc('cine-est-area-ad');
    R.t9_ad = { pie: pie() };

    /* ══ TAREA 7: el FAC con las dos areas del VD ══ */
    await toc('cine-est-area-vdd'); await trazar(160, 200);
    R.t7_unaSola = !filaDe('FAC VD');
    await toc('cine-est-area-vds'); await trazar(120, 150);
    R.t7_dos = leerFila('FAC VD');
    R.t7_fac = (function () { try {
      const d = _medAreaDeEst('vdd'), s2 = _medAreaDeEst('vds');
      const f = _medFacVD(d, s2); return f ? f.fac.toFixed(0) : null; } catch (e) { return 'ERR'; } })();

    /* ══ TAREA 12: el aviso de la AD en una vista declarada A2C ══ */
    try { _vCon(_vistaA, () => { _simpIniciar(); _simp.nombres[0] = 'a2c'; }); } catch (e) {}
    await toc('cine-med-area');
    await toc('cine-est-area-ad');
    R.t12_a2cAD = { aviso: avisoAD(), pie: pie(),
      vent: (function () { try { return _medVentDeVista(); } catch (e) { return 'ERR'; } })() };
    await toc('cine-est-area-ai');
    R.t12_a2cAI = { aviso: avisoAD(), pie: pie() };
    try { _vCon(_vistaA, () => { _simp.nombres[0] = 'a4c'; }); } catch (e) {}
    await toc('cine-med-area'); await toc('cine-est-area-ad');
    R.t12_a4cAD = { aviso: avisoAD(), pie: pie() };

    /* ══ TAREA 6: ningun tacho en una fila del visor ══ */
    R.t6 = { tachos: document.querySelectorAll('#cine-ov [data-aiv-borrar]').length,
             glifos: (function () { let n = 0;
               document.querySelectorAll('#cine-ov [data-aiv-borrar]').forEach(b => {
                 if (String(b.textContent || '').indexOf('✕') >= 0) n++; }); return n; })() };

    /* ══ TAREA 11: la fila de Vmax aliasing sin «Medir» ══ */
    R.t11 = (function () { try {
      const F = _dopFilas('mit').filter(f => String(f[3]) === 'mit.vmaxAlias')[0];
      return { armable: F ? F[4] : 'SIN FILA', campo: F ? F[3] : null,
               enHerr: (typeof _DOP_HERR === 'object') ? (_DOP_HERR['mit.vmaxAlias'] || null) : 'ERR',
               pisa: (_dopFilas('mit').filter(f => String(f[3]) === 'mit.pisa')[0] || [])[4],
               vc: (_dopFilas('mit').filter(f => String(f[3]) === 'mit.vc')[0] || [])[4] };
    } catch (e) { return { ERR: String(e.message) }; } })();
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
