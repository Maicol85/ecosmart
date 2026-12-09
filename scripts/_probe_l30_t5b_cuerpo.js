/* Lote 30 - TAREA 5: se puede medir el chorro de forma DETERMINISTA? Pausar + forzar un cuadro
   en una fase donde el chorro esta abierto. SIN UN DATO DE NINGUN PACIENTE. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const EL = id => document.getElementById(id);
  const pon = (id, v) => { const e = EL(id); if (!e) return 'NO ' + id;
    e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true })); return e.value; };
  try {
    R.alcanzable = {
      pintarCuadro: typeof _oaiPintarCuadro,
      pintarEnWindow: typeof window._oaiPintarCuadro,
      jetS: typeof _oaiJetS,
      chorroD: typeof _oaiChorroD,
      pausar: typeof oaiEsqPausar, seguir: typeof oaiEsqSeguir
    };
    try { showTab('ete'); } catch (e) {}
    { const s = EL('ete-seccion-oai');
      if (s && getComputedStyle(s).display === 'none') s.style.display = 'block'; }
    pon('oai_morfologia', 'ala'); pon('oai_ostium_diam', '22');
    pon('oai_profundidad', '37'); pon('oai_vel_vac', '24');
    pon('oai_sec', 'severo'); pon('oai_trombo', 'si'); pon('im_grado', '4');
    if (typeof oaiEsqSync === 'function') oaiEsqSync();
    await esp(300);
    R.jetSPorFase = [0, 0.05, 0.1, 0.2, 0.3, 0.34, 0.4, 0.6, 0.9]
      .map(p => [p, (typeof _oaiJetS === 'function') ? Number(_oaiJetS(p).toFixed(4)) : 'SINFN']);

    /* la pausa aguanta un oaiEsqSync? */
    try { oaiEsqPausar(); } catch (e) { R.errPausar = String(e.message); }
    await esp(120);
    R.trasPausar = { d: String((EL('oai-mr') || {}).getAttribute ? (EL('oai-mr').getAttribute('d') || '') : 'NONODO').slice(0, 20) };
    pon('im_grado', '1'); if (typeof oaiEsqSync === 'function') oaiEsqSync();
    await esp(200);
    R.trasSyncPausado = { d: String(EL('oai-mr') ? (EL('oai-mr').getAttribute('d') || '') : 'NONODO').slice(0, 20) };
    await esp(400);
    R.masTarde = { d: String(EL('oai-mr') ? (EL('oai-mr').getAttribute('d') || '') : 'NONODO').slice(0, 20) };

    /* forzar un cuadro en fase 0.2 para los tres grados */
    const dEn = (gr) => {
      pon('im_grado', String(gr));
      if (typeof oaiEsqSync === 'function') oaiEsqSync();
      if (typeof _oaiPintarCuadro === 'function') _oaiPintarCuadro(0.2, 0, false);
      const e = EL('oai-mr');
      return e ? String(e.getAttribute('d') || '') : 'NONODO';
    };
    R.forzado = { g4: dEn(4).slice(0, 30), g1: dEn(1).slice(0, 30), g0: dEn(0).slice(0, 30) };
    /* y repetido, para ver si es estable */
    R.forzado2 = { g4: dEn(4).slice(0, 30), g1: dEn(1).slice(0, 30), g0: dEn(0).slice(0, 30) };
    try { oaiEsqSeguir(); } catch (e) {}
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
