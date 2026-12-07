/* Lote 27 - TAREA 1 (punto d): al tocar el circulo de la VCI, el informe recibe el diametro,
   recalcula su PmAD y la fila deja de avisar: visor e informe coinciden. GESTO REAL. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  const filaDe = re => { let o = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      if (re.test(lim(txt(tr)))) o = tr; });
    return o; };
  const notaDe = tr => { if (!tr) return null; let n = null;
    tr.querySelectorAll('div').forEach(d => { const t = lim(txt(d));
      if (t.indexOf('en la app:') === 0) n = t; }); return n; };
  const rotDe = tr => { if (!tr) return null; const td = tr.querySelector('td'); return td ? lim(txt(td)) : null; };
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
    const foto = () => { let D = null; try { D = _dopDerivados(); } catch (e) {}
      const trP = filaDe(/^PSAP/), trM = filaDe(/^PmAD/), trV = filaDe(/^Diam VCI/);
      return { vciApp: vv('vci_diam'), colApp: vv('vci_col'), pmadApp: vv('pmad'), psapApp: vv('psap_calc'),
        visorPmAD: D ? D.padPsap : 'ERR', fuente: D ? D.padPsapFuente : 'ERR',
        prov: D ? D.padPsapProv : 'ERR', difiere: D ? D.padPsapDifiere : 'ERR',
        visorPSAP: D ? (D.psap == null ? null : Math.round(D.psap)) : 'ERR',
        rotPSAP: rotDe(trP), notaPSAP: notaDe(trP),
        rotPmAD: rotDe(trM), notaPmAD: notaDe(trM),
        notaVCI: notaDe(trV),
        circVCI: (function(){ try { const e = _medCircEstado('tri.vciDiam', _medCircValDe('tri.vciDiam'));
          return e ? e.caso + '/' + (e.ok ? 'verde' : 'rojo') : null; } catch(x){ return 'ERR'; } })() }; };
    /* el escenario del medico */
    sv('vmax_it','3.5'); sv('vci_diam','10'); sv('vci_col','<50'); await esp(320);
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = 22; } catch (e) {}
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(340);
    R.antes = foto();
    /* DENOMINADOR: la fila de la VCI tiene que traer su circulo o no hay gesto que hacer */
    const cir = () => Array.prototype.filter.call(document.querySelectorAll('#cine-ov [data-med-circ]'),
      b => b.getAttribute('data-med-circ') === 'tri.vciDiam')[0] || null;
    R.denominador = { circuloVCI: !!cir(), filaPSAP: !!filaDe(/^PSAP/), filaPmAD: !!filaDe(/^PmAD/) };
    /* ══ EL GESTO REAL ══ el caso 'difiere' pregunta con el cartel propio `data-borr-conf` */
    const c = cir(); if (c) { c.click(); await esp(420);
      const ov = document.querySelector('[data-borr-conf]');
      R.cartel = ov ? lim(txt(ov)).slice(0, 200) : null;
      const si = ov ? Array.prototype.filter.call(ov.querySelectorAll('button'),
        b => /sustituir/i.test(String(b.textContent || '')))[0] : null;
      if (si) { si.click(); await esp(700); }
      else if (ov) document.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
    }
    R.despues = foto();
    /* CONTROL NEGATIVO: volver a poner una VCI distinta en el informe hace volver el aviso */
    sv('vci_diam','10'); await esp(320);
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(320);
    R.controlNeg = foto();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
