/* TAREA 0.1 - la compuerta de Fallot: que la despierta hoy. Solo MIDE. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const set = (id, v) => { const e = document.getElementById(id); if (!e) { R.err.push('sin id ' + id); return; }
    e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
  const lim = () => { try { limpiarCampos(true); } catch (e) { R.err.push('limpiar: ' + e.message); } };
  const concl = () => { try { const c = tdfConclusion(); return c ? 'OBJETO' : 'null'; } catch (e) { return 'ERR ' + e.message; } };
  const secsFallot = () => {
    try {
      const n = [];
      IND_SECS.forEach(s => { try { const r = s.fn(); if (r) n.push(s.tit); } catch (e) {} });
      return n.filter(t => /fallot/i.test(t));
    } catch (e) { return ['ERR ' + e.message]; }
  };
  const tarjeta = () => {
    try {
      const d = document.getElementById('tdf_badge');
      return d ? { hay: true, txt: (d.textContent || '').trim().slice(0, 60), vis: d.offsetParent !== null } : { hay: false };
    } catch (e) { return { err: e.message }; }
  };
  try {
    /* ── escena A: SOLO la velocidad pulmonar del Doppler ── */
    lim(); await esperar(140);
    R.A_base = { concl: concl(), secs: secsFallot() };
    set('vp_vmax', '1'); await esperar(420);
    R.A_vpGmax = (document.getElementById('vp_gmax') || {}).value;
    R.A_concl = concl();
    R.A_secs = secsFallot();
    R.A_tarjeta = tarjeta();

    /* ── escena B: SOLO el gradiente pulmonar a mano ── */
    lim(); await esperar(140);
    set('vp_gmax', '36'); await esperar(300);
    R.B_concl = concl();
    R.B_secs = secsFallot();

    /* ── escena C: SOLO la IP de Valvulas ── */
    lim(); await esperar(140);
    const ipSel = document.getElementById('ip_grado');
    R.C_ipOpciones = ipSel ? Array.prototype.map.call(ipSel.options, o => o.value) : null;
    if (ipSel) { ipSel.value = (R.C_ipOpciones || []).find(v => /moderada/i.test(v)) || ''; ipSel.dispatchEvent(new Event('change', { bubbles: true })); }
    await esperar(300);
    R.C_concl = concl();
    R.C_secs = secsFallot();

    /* ── escena D: SOLO el diametro del TSVD de VD/AD (tdf_tsvd_ro es su espejo) ── */
    lim(); await esperar(140);
    set('tsvd_diametro', '28'); await esperar(400);
    R.D_tsvdRo = (document.getElementById('tdf_tsvd_ro') || {}).value;
    R.D_concl = concl();
    R.D_secs = secsFallot();

    /* ── escena E: SOLO la caida de la capacidad de ejercicio (campo PROPIO) ── */
    lim(); await esperar(140);
    const ej = document.getElementById('tdf_ejercicio');
    R.E_ejOpciones = ej ? Array.prototype.map.call(ej.options, o => o.value) : null;
    if (ej) { ej.value = (R.E_ejOpciones || []).find(v => v && /si|s.|caida|ca.da/i.test(v)) || (R.E_ejOpciones || [])[1] || ''; ej.dispatchEvent(new Event('change', { bubbles: true })); }
    R.E_ejValor = ej ? ej.value : null;
    await esperar(300);
    R.E_concl = concl();
    R.E_secs = secsFallot();

    /* ── escena F: la CIV residual (campo propio, control POSITIVO) ── */
    lim(); await esperar(140);
    const civ = document.getElementById('tdf_civ_residual');
    if (civ) { civ.value = 'si'; civ.dispatchEvent(new Event('change', { bubbles: true })); }
    await esperar(300);
    R.F_concl = concl();
    R.F_secs = secsFallot();

    /* ── escena G: SOLO el gradiente del TSVD propio (control POSITIVO) ── */
    lim(); await esperar(140);
    set('tdf_grad_tsvd', '45'); await esperar(300);
    R.G_concl = concl();
    R.G_secs = secsFallot();

    /* ── el censo de «Cavidades y funcion» y «Causas a considerar» ── */
    R.indSecsN = (typeof IND_SECS !== 'undefined') ? IND_SECS.length : null;
    R.hayCavidades = (typeof IND_SECS !== 'undefined') && IND_SECS.some(s => /cavidades/i.test(s.tit || ''));
    R.titulos = (typeof IND_SECS !== 'undefined') ? IND_SECS.map(s => s.tit) : null;
  } catch (e) { R.err.push('fatal: ' + String(e && e.message || e)); }
  window.alert = alertOrig;
  return R;
})()
