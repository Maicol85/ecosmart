/* Lote 27 - TAREA 1 (punto f): la matriz completa.
   (VCI en el visor: si/no) x (VCI en el informe: no / igual / distinta) x (colapso >50 / <50 /
   sin dato), con la PmAD y la PSAP del visor, las del informe y lo que dice la fila abajo.
   Corre igual contra el arbol viejo y el nuevo: solo LEE y siembra. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  /* la fila entera, para poder leer la nota «en la app: X» que va DEBAJO del valor */
  const filaDe = re => { let o = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      const t = lim(txt(tr)); if (re.test(t)) o = tr; });
    return o; };
  const notaDe = tr => { if (!tr) return null;
    let n = null; tr.querySelectorAll('div').forEach(d => {
      const t = lim(txt(d)); if (t.indexOf('en la app:') === 0) n = t; });
    return n; };
  const rotDe = tr => { if (!tr) return null;
    const td = tr.querySelector('td'); return td ? lim(txt(td)) : null; };
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true }));
      e.dispatchEvent(new Event('change', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('IT-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
    await esp(220);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
    await esp(300);
    /* la Vmax IT en los DOS lados: 3.5 m/s da gradiente 49 mmHg exacto. Sin la del informe
       `calcPSAP` no tiene gradiente y las dos PSAP no se pueden comparar. */
    sv('vmax_it','3.5');
    R.denominador = { selector: !!document.querySelector('[data-dop-vcicol]'),
                      modo: (function(){ try { return _dopEstado().modo; } catch(e){ return 'ERR'; } })(),
                      medOn: !!_medOn };
    const celda = async (vciVisor, vciApp, col) => {
      sv('vci_diam', vciApp == null ? '' : String(vciApp));
      sv('vci_col', col == null ? '' : col);
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = vciVisor; } catch (e) {}
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await esp(300);
      let D = null; try { D = _dopDerivados(); } catch (e) { D = null; }
      const trP = filaDe(/^PSAP/), trM = filaDe(/^PmAD/);
      return {
        esc: 'visor=' + (vciVisor == null ? '—' : vciVisor) +
             ' app=' + (vciApp == null ? '—' : vciApp) + ' col=' + (col == null ? '—' : col),
        visorPmAD: D ? D.padPsap : 'ERR', visorFuente: D ? D.padPsapFuente : 'ERR',
        visorPSAP: D ? (D.psap == null ? null : Math.round(D.psap)) : 'ERR',
        appPmAD: vv('pmad') || null, appPSAP: vv('psap_calc') || null,
        rotPSAP: rotDe(trP), notaPSAP: notaDe(trP),
        rotPmAD: rotDe(trM), notaPmAD: notaDe(trM)
      };
    };
    const M = [];
    const COLS = ['>50', '<50', null];
    /* 1) sin VCI en el visor y sin VCI en el informe */
    for (const c of COLS) M.push(await celda(null, null, c));
    /* 2) sin VCI en el visor, con VCI en el informe */
    for (const c of COLS) M.push(await celda(null, 10, c));
    /* 3) VCI en el visor, sin VCI en el informe */
    for (const c of COLS) M.push(await celda(22, null, c));
    /* 4) VCI en el visor IGUAL a la del informe */
    for (const c of COLS) M.push(await celda(22, '22.0', c));
    /* 5) VCI en el visor DISTINTA de la del informe -- el caso del medico */
    for (const c of COLS) M.push(await celda(22, 10, c));
    R.matriz = M;
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
