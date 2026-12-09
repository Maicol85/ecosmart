/* Lote 30 - TAREA 5: por que C3 de TC-551 cae con 600 ms de muestreo y no con 420.
   Reproduce el montaje del caso y evalua las SUB-condiciones de C3 una por una, a los dos
   tiempos. SIN UN DATO DE NINGUN PACIENTE. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const EL = id => document.getElementById(id);
  const pon = (id, v) => { const e = EL(id); if (!e) return 'NO ' + id;
    e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true })); return e.value; };
  const sub = () => {
    const d = (EL('oai-mr') || {}).getAttribute ? EL('oai-mr').getAttribute('d') : null;
    return {
      gradoCampo: (EL('im_grado') || {}).value,
      emRegurg: (typeof _emRegurgGrado === 'function') ? _emRegurgGrado('im_grado') : 'SINFN',
      dActual: d == null ? 'NULL' : (d === '' ? 'VACIO' : d.slice(0, 24))
    };
  };
  const c3 = () => {
    try {
      if (typeof _emRegurgGrado !== 'function') return { ok: false, por: 'sin _emRegurgGrado' };
      const g = _emRegurgGrado('im_grado');
      if (g !== 4) return { ok: false, por: 'emRegurg=' + g, campo: (EL('im_grado') || {}).value };
      const d4 = EL('oai-mr').getAttribute('d');
      pon('im_grado', '1'); oaiEsqSync();
      const d1 = EL('oai-mr').getAttribute('d');
      pon('im_grado', '0'); oaiEsqSync();
      const d0 = EL('oai-mr').getAttribute('d');
      pon('im_grado', '4'); oaiEsqSync();
      return { ok: !!d4 && !!d1 && d4 !== d1 && d0 === '' && !EL('oai_im_grado'),
               d4: !!d4, d1: !!d1, distintos: d4 !== d1, d0vacio: d0 === '',
               sinCampo: !EL('oai_im_grado') };
    } catch (e) { return { ok: false, por: 'EXC ' + e.message }; }
  };
  try {
    try { showTab('ete'); } catch (e) {}
    { const s = EL('ete-seccion-oai');
      if (s && getComputedStyle(s).display === 'none') s.style.display = 'block'; }
    pon('oai_morfologia', 'ala'); pon('oai_ostium_diam', '22');
    pon('oai_profundidad', '37'); pon('oai_vel_vac', '24');
    pon('oai_sec', 'severo'); pon('oai_trombo', 'si'); pon('im_grado', '4');
    if (typeof oaiEsqSync === 'function') oaiEsqSync();
    await esp(250);
    R.t250 = sub();
    await esp(420);
    R.t670 = sub();
    R.c3_a670 = c3();
    /* y ahora el otro camino: volver a montar y esperar 600 */
    pon('im_grado', '4'); if (typeof oaiEsqSync === 'function') oaiEsqSync();
    await esp(250);
    R.b250 = sub();
    for (let i = 0; i < 5; i++) { await esp(120); }
    R.b850 = sub();
    R.c3_a850 = c3();
    /* y a 1500 ms, para ver si el campo se recupera o se pierde */
    pon('im_grado', '4'); if (typeof oaiEsqSync === 'function') oaiEsqSync();
    await esp(1500);
    R.c1500 = sub();
    R.c3_a1500 = c3();
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
