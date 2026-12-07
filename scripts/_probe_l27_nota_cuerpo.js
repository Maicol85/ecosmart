/* Lote 27 - decision del medico (07/12, punto 1): la nota de la fila dice SOLO el numero, igual
   que las otras filas del visor. Esto VERIFICA, no cambia nada: barre TODAS las notas del visor
   -- no solo las dos nuevas -- y exige que ninguna traiga el nombre de su medida adentro. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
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
    await esp(280);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('IT-fix')]); await esp(440);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) { const b = g(pA + 'cine-medir'); if (b) b.click(); }
    await esp(320);
    try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
    await esp(240);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
    await esp(300);
    /* la escena del medico: informe 10 mm, visor 22 mm, colapso <50 */
    sv('vmax_it','3.5'); sv('vci_diam','10'); sv('vci_col','<50');
    await esp(340);
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = 22; } catch (e) {}
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(380);
    /* BARRIDO de TODAS las notas del visor, con su fila */
    const notas = [];
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      const td = tr.querySelector('td');
      const rot = td ? lim(txt(td)) : '';
      tr.querySelectorAll('div').forEach(x => {
        const t = lim(txt(x));
        if (t.indexOf('en la app:') !== 0) return;
        /* el contenido DESPUES del prefijo: tiene que ser un numero y nada mas */
        const resto = t.slice('en la app:'.length).trim();
        let soloNum = true;
        for (let i = 0; i < resto.length; i++) {
          const c = resto.charCodeAt(i);
          /* digitos, punto, coma, signo menos y el separador de la lista del Simpson */
          if (!((c >= 48 && c <= 57) || c === 46 || c === 44 || c === 45 ||
                c === 32 || c === 183 || c === 0xB7)) { soloNum = false; break; }
        }
        notas.push({ fila: rot.slice(0, 34), nota: t, resto: resto, soloNumero: soloNum });
      });
    });
    R.notas = notas;
    R.conRotuloAdentro = notas.filter(n => !n.soloNumero).map(n => n.fila + ' -> ' + n.nota);
    /* las DOS que la decision nombra, con su texto exacto */
    const de = re => (notas.filter(n => re.test(n.fila))[0] || null);
    const nP = de(/^PSAP/), nM = de(/^PmAD/), nV = de(/^Diam VCI/);
    R.psap = nP ? nP.nota : null;
    R.pmad = nM ? nM.nota : null;
    R.vci  = nV ? nV.nota : null;
    R.exactas = (R.psap === 'en la app: 57' && R.pmad === 'en la app: 8');
    R.informe = { pmad: vv('pmad'), psap: vv('psap_calc'), vci: vv('vci_diam') };
    /* el dueno del formato: un solo lugar donde dice «en la app: » */
    R.duenoUnico = (function () {
      try { return typeof window._medCircNotaHTML === 'function' &&
        String(_medCircNotaHTML('9')) === '<div style="font-size:9px;color:var(--text2);' +
          'font-weight:400;white-space:nowrap;">en la app: 9</div>'; } catch (e) { return 'ERR'; }
    })();
    /* CONTROL NEGATIVO: con la misma VCI en los dos lados no hay NINGUNA nota */
    sv('vci_diam','22.0'); await esp(340);
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(360);
    let n2 = 0;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      tr.querySelectorAll('div').forEach(x => {
        if (lim(txt(x)).indexOf('en la app:') === 0) n2++; }); });
    R.controlNeg = { notasConMismaVCI: n2, informe: { pmad: vv('pmad'), psap: vv('psap_calc') } };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
