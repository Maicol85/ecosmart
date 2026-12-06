/* Lote 25 — la siembra de las capturas, UN PASO POR FUNCION.
   /!\ LA PRIMERA VERSION CORRIA TODO Y DEVOLVIA LA LISTA DE SELECTORES, y el motor capturaba AL
   FINAL: las tres capturas del mismo nodo salian IDENTICAS -147.183 bytes las tres- porque
   mostraban el ESTADO FINAL, y el cartel del tacho ya estaba cerrado. Con un paso por funcion el
   motor captura ENTRE MEDIO, que es la unica forma de fotografiar un momento.
   SIN UN DATO DE NINGUN PACIENTE: lo unico que se carga son numeros de medicion. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false;
    try { if (getComputedStyle(n).display === 'none') return false; } catch (e) {}
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const lim = s => { let o = '', sp = false; const t = String(s == null ? '' : s);
    for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i);
      if (c === 32 || c === 9 || c === 10 || c === 13) { if (o) sp = true; }
      else { if (sp) { o += ' '; sp = false; } o += t[i]; } }
    return o; };
  const jpg = new Uint8Array([255, 216, 255, 217]);
  const REG = [{ ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 500, tipo: 1 }];
  const mk = n => ({ nombre: n, cuadros: 8,
    d: { frags: Array(8).fill(jpg), cols: 600, filas: 500, msCuadro: 40, regiones: REG } });
  const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true })); } };
  const S = {};   /* el estado que los pasos comparten */

  const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
  const trazar = async pts => {
    const cv = g(S.pfx + 'cine-med'); if (!cv) return false;
    const ac = (x, y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({ bubbles: true }, ac(pts[0].x, pts[0].y))));
    for (let i = 1; i < pts.length; i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({ bubbles: true }, ac(pts[i].x, pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    await esp(170); return true; };
  const tri = (Wd, Ht) => { const p = [], cx = 300, yb = 235, x0 = cx - Wd / 2, x1 = cx + Wd / 2, ya = yb - Ht, paso = 12;
    const n1 = Math.ceil(Math.hypot(Wd / 2, Ht) / paso);
    for (let i = 0; i <= n1; i++) p.push({ x: Math.round(x0 + (cx - x0) * i / n1), y: Math.round(yb + (ya - yb) * i / n1) });
    for (let i = 1; i <= n1; i++) p.push({ x: Math.round(cx + (x1 - cx) * i / n1), y: Math.round(ya + (yb - ya) * i / n1) });
    return p; };

  window.__l25caps = {
    /* 0 — abrir el visor con la medicion prendida */
    async preparar() {
      try { limpiarCampos(true); } catch (e) {}
      try { imgVaciar(); } catch (e) {}
      try { cineCerrar(); } catch (e) {}
      await esp(260);
      try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
      sv('peso', '70'); sv('talla', '170');
      await esp(140);
      _cineAbrir([mk('L25-demo')]);
      await esp(460);
      S.pfx = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
      if (!_medOn) g(S.pfx + 'cine-medir').click();
      await esp(320);
      return { pfx: S.pfx, medOn: !!_medOn, col: '#' + S.pfx + 'cine-col' };
    },
    /* (a) TAREA 1 — la tabla del Simpson EN la columna, con UNA vista */
    async a_simpson() {
      aseg('simpson'); await esp(260);
      await trazar(tri(150, 190)); try { _vCon(_vistaA, () => medSimpsonConfirmar()); } catch (e) {}
      await esp(200);
      await trazar(tri(110, 170)); try { _vCon(_vistaA, () => medSimpsonConfirmar()); } catch (e) {}
      await esp(300);
      try { _simpUniPintar(); _vSlotSync(); } catch (e) {}
      await esp(460);
      const col = g(S.pfx + 'cine-col'), uni = g('cine-simp-uni');
      const t = uni ? uni.querySelector('table') : null;
      return { tablaEnColumna: !!(uni && col && col.contains(uni)),
               anchoCol: col ? Math.round(col.getBoundingClientRect().width) : 0,
               filaSueltaAlLado: !!g(S.pfx + 'cine-simp-fila'),
               desborde: t ? (t.scrollWidth - t.clientWidth) : null,
               sel: '#' + S.pfx + 'cine-col' };
    },
    /* (b1) TAREA 2 — el Area SIN medir: cero filas */
    async b1_areaSin() {
      aseg('area'); await esp(340);
      return { filasArea: document.querySelectorAll('#cine-ov [data-med-circ^="area."]').length,
               subBotones: ['ai', 'ad', 'vdd', 'vds'].filter(m => vis(g(S.pfx + 'cine-est-area-' + m))).length,
               sel: '#' + S.pfx + 'cine-col' };
    },
    /* (b2) TAREA 2 — tres areas medidas y la FAC sola */
    async b2_areaCon() {
      const en = async (est, Wd, Ht) => { try { _vCon(_vistaA, () => medAreaEstructura(est)); } catch (e) {}
        await esp(180); await trazar(tri(Wd, Ht)); await esp(320); };
      await en('ai', 150, 190); await en('vdd', 170, 210); await en('vds', 120, 150);
      try { _medEstado(); } catch (e) {}
      await esp(420);
      const pie = lim((g(S.pfx + 'cine-med-barra') || {}).textContent || '');
      return { filasArea: document.querySelectorAll('#cine-ov [data-med-circ^="area."]').length,
               fac: pie.indexOf('FAC VD') >= 0,
               circFac: document.querySelectorAll('#cine-ov [data-med-circ="area.fac"]').length,
               sel: '#' + S.pfx + 'cine-col' };
    },
    /* (c1) TAREA 3 — un tacho por ventana y NINGUNO en el biplano */
    async c1_tachos() {
      aseg('aivol'); await esp(320);
      const en = async (v, Wd, Ht) => { try { _vCon(_vistaA, () => medAivVentana(v)); } catch (e) {}
        await esp(180); await trazar(tri(Wd, Ht));
        try { _vCon(_vistaA, () => medAivConfirmar()); } catch (e) {}
        await esp(320); };
      await en('a4c', 150, 190); await en('a2c', 140, 180);
      try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
      await esp(460);
      return { tachos: document.querySelectorAll('[data-aiv-borrar]').length,
               enBiplano: !!document.querySelector('[data-aiv-borrar="bi"]'),
               sel: '#cine-aiv-uni' };
    },
    /* (c2) TAREA 3 — el cartel PROPIO del tacho, abierto de verdad */
    async c2_cartel() {
      const b = document.querySelector('[data-aiv-borrar="a4c"]');
      if (!b) return { abierto: false, diag: 'no hay tacho de la a4c' };
      b.click(); await esp(800);
      const ov = document.querySelector('[data-borr-conf]');
      return { abierto: vis(ov), texto: lim((ov || {}).textContent || '').slice(0, 190),
               sel: '[data-borr-conf]' };
    },
    /* (d) TAREA 4 — la fila de la PSAP con su PmAD provisoria */
    async d1_psap() {
      try { const ov = document.querySelector('[data-borr-conf]');
        if (ov) { const c = ov.querySelector('button'); if (c) c.click(); } } catch (e) {}
      await esp(460);
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = 15; E.tri.vciCol = '>50'; } catch (e) {}
      sv('pmad', '');
      aseg('vel'); await esp(240);
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      await esp(420);
      const caj = g(S.pfx + 'cine-dop-slot') || g('cine-dop-slot') || g('dop-cajon');
      let psap = null, pmadF = null;
      try { const rs = _dopFilas('tri').map(f => String(f[0]));
        psap = rs.filter(x => x.indexOf('PSAP (') === 0)[0] || null;
        pmadF = rs.filter(x => x.indexOf('PmAD (VCI)') === 0)[0] || null; } catch (e) {}
      return { psap: psap, pmadFila: pmadF,
               sinSelectorPvc: document.querySelectorAll('[data-dop-pvc]').length === 0,
               sel: caj ? ('#' + caj.id) : null };
    }
  };
  return { listo: true, pasos: Object.keys(window.__l25caps) };
})()
