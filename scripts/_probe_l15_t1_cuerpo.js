/* TAREA 1 - 1.2 el gradiente calculado sigue completando el texto, y 1.3 el rotulo arriba. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const set = (id, v) => { const e = document.getElementById(id); if (!e) { R.err.push('sin id ' + id); return; }
    e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
  const sel = (id, v) => { const e = document.getElementById(id); if (!e) { R.err.push('sin id ' + id); return; }
    e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); };
  const rect = id => { const e = document.getElementById(id); if (!e) return null;
    const r = e.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
  try {
    try { limpiarCampos(true); } catch (e) {}
    await esperar(160);

    /* ── 1.2 · despierta por la CIV y el gradiente CALCULADO completa el texto ── */
    sel('tdf_civ_residual', 'si');
    set('vp_vmax', '3');                       /* calcVP escribe vp_gmax = 36 */
    await esperar(450);
    R.vpGmaxCalc = (document.getElementById('vp_gmax') || {}).value;
    R.gradPropVacio = (document.getElementById('tdf_grad_tsvd') || {}).value === '';
    const c1 = tdfConclusion();
    R.despierta = !!c1;
    R.txt36 = c1 ? c1.txt : null;
    R.usaCalculado = !!(c1 && /36/.test(c1.txt));

    /* ── el propio PISA al calculado cuando esta cargado ── */
    set('tdf_grad_tsvd', '70');
    await esperar(300);
    const c2 = tdfConclusion();
    R.txt70 = c2 ? c2.txt : null;
    R.usaPropio = !!(c2 && /70/.test(c2.txt));
    R.avisaDiscrepancia = !!(c2 && /difiere|discrepa|dos gradientes|transvalvular/i.test(c2.txt));

    /* ── 1.3 · el rotulo queda ARRIBA del texto ── */
    try { showTab('congenitas'); } catch (e) {
      const b = Array.prototype.find.call(document.querySelectorAll('.tab-btn,[onclick*="congenitas"]'),
        x => /cong/i.test(x.textContent || ''));
      if (b) b.click();
    }
    await esperar(260);
    try { const h = document.querySelector('#sacc-cc-tdf .lab-acc-hdr, #sacc-cc-tdf [role="button"]');
      if (h && !document.getElementById('tdf-fila').offsetParent) h.click(); } catch (e) {}
    try { secToggle('sacc-cc-tdf'); } catch (e) {}
    await esperar(260);
    const card = document.getElementById('sacc-cc-tdf');
    if (card && !card.classList.contains('open')) { try { secToggle('sacc-cc-tdf'); } catch (e) {} }
    await esperar(300);
    R.fila = rect('tdf-fila');
    const fil = document.querySelector('#sacc-cc-tdf .tdf-concl-row');
    R.hayClase = !!fil;
    if (fil) {
      const lbl = fil.querySelector('.calc-lbl'), val = fil.querySelector('.calc-val');
      const rl = lbl.getBoundingClientRect(), rv = val.getBoundingClientRect();
      R.dirFlex = getComputedStyle(fil).flexDirection;
      R.alignFlex = getComputedStyle(fil).alignItems;
      R.textAlignVal = getComputedStyle(val).textAlign;
      R.rotulo = { x: Math.round(rl.left), y: Math.round(rl.top), w: Math.round(rl.width), h: Math.round(rl.height) };
      R.valor  = { x: Math.round(rv.left), y: Math.round(rv.top), w: Math.round(rv.width), h: Math.round(rv.height) };
      /* el rotulo esta ARRIBA: su borde de abajo no pasa del borde de arriba del valor */
      R.rotuloArriba = (rl.bottom <= rv.top + 0.6);
      /* y el valor NO empieza a la altura del medio del rotulo */
      R.seCruzan = !(rl.bottom <= rv.top + 0.6 || rv.bottom <= rl.top + 0.6);
      R.valorRenglones = Math.round(rv.height / parseFloat(getComputedStyle(val).lineHeight || '16'));
      R.valorTxt = (val.textContent || '').slice(0, 90);
      R.anchoCol = Math.round((document.getElementById('tdf-concl-col') || { getBoundingClientRect: () => ({ width: 0 }) }).getBoundingClientRect().width);
    }
  } catch (e) { R.err.push('fatal: ' + String(e && e.message || e)); }
  window.alert = alertOrig;
  return R;
})()
