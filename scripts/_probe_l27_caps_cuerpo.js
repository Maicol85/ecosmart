/* Lote 27 - las TRES capturas que la orden pide, UN PASO POR FUNCION para que el motor capture
   ENTRE MEDIO y no el estado final -- es la leccion que el lote 25 pago con tres capturas
   identicas de 147.183 bytes. SIN UN DATO DE NINGUN PACIENTE: todo lo que se carga son numeros. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true })); } };
  const jpg = new Uint8Array([255, 216, 255, 217]);
  const REG = [{ fmt: 1, tipo: 1, ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 500 }];
  const mk = n => ({ nombre: n, cuadros: 8,
    d: { frags: Array(8).fill(jpg), cols: 600, filas: 500, msCuadro: 40, regiones: REG } });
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
  const filaTR = re => { let o = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      if (re.test(lim(txt(tr)))) o = tr; });
    return o; };
  const notaDe = tr => { if (!tr) return null; let n = null;
    tr.querySelectorAll('div').forEach(x => { const t = lim(txt(x));
      if (t.indexOf('en la app:') === 0) n = t; }); return n; };
  const tablaSel = () => {
    /* el selector de la TABLA del cajon, que es donde viven las tres filas */
    const t = document.querySelector('#cine-ov table.med-tabla');
    return t ? '#cine-ov table.med-tabla' : '#cine-ov';
  };
  const P = {};
  P.preparar = async () => {
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(280);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso', '70'); sv('talla', '170');
    await esp(140);
    _cineAbrir([mk('A4C-fix')]);
    await esp(460);
    pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) { const b = g(pA + 'cine-medir'); if (b) b.click(); }
    await esp(340);
    return { pfx: pA, medOn: !!_medOn };
  };
  /* ── (a) la VCI del visor DISTINTA de la del informe, antes de tocar el circulo ── */
  P.a_difiere = async () => {
    asegG('dop'); await esp(240);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
    await esp(300);
    sv('vmax_it', '3.5'); sv('vci_diam', '10'); sv('vci_col', '<50');
    await esp(320);
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = 22; } catch (e) {}
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(380);
    const tP = filaTR(/^PSAP/), tM = filaTR(/^PmAD/), tV = filaTR(/^Diam VCI/);
    let D = null; try { D = _dopDerivados(); } catch (e) {}
    return { sel: tablaSel(),
      visorPmAD: D ? D.padPsap : null, visorPSAP: D ? Math.round(D.psap) : null,
      appPmAD: vv('pmad'), appPSAP: vv('psap_calc'), appVCI: vv('vci_diam'),
      rotPSAP: tP ? lim(txt(tP.querySelector('td'))) : null, notaPSAP: notaDe(tP),
      rotPmAD: tM ? lim(txt(tM.querySelector('td'))) : null, notaPmAD: notaDe(tM),
      notaVCI: notaDe(tV) };
  };
  /* ── (b) despues de tocar el circulo de la VCI ── */
  P.b_trasCirculo = async () => {
    const cir = Array.prototype.filter.call(document.querySelectorAll('#cine-ov [data-med-circ]'),
      b => b.getAttribute('data-med-circ') === 'tri.vciDiam')[0] || null;
    let cartel = null;
    if (cir) {
      cir.click(); await esp(380);
      const ov = document.querySelector('[data-borr-conf]');
      cartel = ov ? lim(txt(ov)).slice(0, 120) : null;
      const si = ov ? Array.prototype.filter.call(ov.querySelectorAll('button'),
        b => /sustituir/i.test(String(b.textContent || '')))[0] : null;
      if (si) { si.click(); await esp(720); }
      else if (ov) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }
    const tP = filaTR(/^PSAP/), tM = filaTR(/^PmAD/), tV = filaTR(/^Diam VCI/);
    let D = null; try { D = _dopDerivados(); } catch (e) {}
    return { sel: tablaSel(), cartel: cartel,
      visorPmAD: D ? D.padPsap : null, visorPSAP: D ? Math.round(D.psap) : null,
      appPmAD: vv('pmad'), appPSAP: vv('psap_calc'), appVCI: vv('vci_diam'),
      rotPSAP: tP ? lim(txt(tP.querySelector('td'))) : null, notaPSAP: notaDe(tP),
      rotPmAD: tM ? lim(txt(tM.querySelector('td'))) : null, notaPmAD: notaDe(tM),
      notaVCI: notaDe(tV) };
  };
  /* ── (c) el texto de Area en una columna A2C ── */
  P.c_areaA2C = async () => {
    asegG('2d'); await esp(220);
    aseg('area'); await esp(260);
    try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(180);
    await trazar(tri(150, 190));
    await esp(320);
    _vCon(_vistaA, () => { try { _simpIniciar(); _simp.nombres[0] = 'a2c'; } catch (e) {} });
    aseg('area');
    try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
    await esp(420);
    const b = g(pA + 'cine-med-barra');
    let pie = null;
    if (b) b.querySelectorAll('div').forEach(x => { const t = lim(txt(x));
      if (t.indexOf('Medir no escribe nada en el informe') >= 0) pie = t; });
    const vent = (function () { try { return _vCon(_vistaA, () => _medVentDeVista()); } catch (e) { return 'ERR'; } })();
    return { sel: '#' + pA + 'cine-med-barra', ventana: vent, pie: pie,
      nombraA4C: String(pie || '').indexOf('A4C') >= 0 };
  };
  /* ── (c2) la MISMA columna declarada A4C, como control de que el texto sigue saliendo ── */
  P.c2_areaA4C = async () => {
    _vCon(_vistaA, () => { try { _simp.nombres[0] = 'a4c'; } catch (e) {} });
    aseg('area');
    try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
    await esp(400);
    const b = g(pA + 'cine-med-barra');
    let pie = null;
    if (b) b.querySelectorAll('div').forEach(x => { const t = lim(txt(x));
      if (t.indexOf('Medir no escribe nada en el informe') >= 0) pie = t; });
    const vent = (function () { try { return _vCon(_vistaA, () => _medVentDeVista()); } catch (e) { return 'ERR'; } })();
    return { sel: '#' + pA + 'cine-med-barra', ventana: vent, pie: pie,
      nombraA4C: String(pie || '').indexOf('A4C') >= 0 };
  };
  window.__l27caps = P;
  return { listo: true, pasos: Object.keys(P) };
})()
