/* Lote 25 — el censo COMPLETO de filas de cero decimales, sembrando TODOS los campos de los dos
   cajones y no solo unos pocos. Es lo que la TAREA 5 manda mirar: una fila de cero decimales que
   alimente un calculo clinico posterior. */
(function () {
  const R = {};
  try {
    /* se siembra TODO con dos decimales, para que ninguna fila quede sin valor */
    const sembrar = o => { Object.keys(o).forEach(g => {
      Object.keys(o[g]).forEach(k => { try { o[g][k] = o[g][k]; } catch (e) {} }); }); };
    const E = _dopEstado();
    ['ao','mit','tri','pul'].forEach(g => {
      if (!E[g]) return;
      Object.keys(E[g]).forEach(k => {
        if (k === 'pvc' || k === 'vciCol' || k === 'morf' || k === 'origen') return;
        const v = E[g][k];
        if (v === null || typeof v === 'number') E[g][k] = 12.37;
      });
    });
    E.tri.vciCol = '>50';
    const D = _d2Estado();
    Object.keys(D).forEach(g => {
      if (!D[g] || typeof D[g] !== 'object') return;
      Object.keys(D[g]).forEach(k => {
        const v = D[g][k];
        if (v === null || typeof v === 'number') D[g][k] = 12.37;
      });
    });
    const cero = [], todas = [];
    const rev = (filas, et) => (filas || []).forEach(f => {
      const campo = f[3] || f[9] || null;
      if (!campo || f[1] == null) return;
      const dec = _medDecDe(campo);
      const par = _medAppCampo(campo);
      todas.push({ g: et, rot: String(f[0]).slice(0, 26), campo: campo, dec: dec,
                   muestra: String(f[1]), par: par });
      if (dec === 0) cero.push({ g: et, rot: String(f[0]).slice(0, 26), campo: campo,
                                 muestra: String(f[1]), par: par });
    });
    try { _DOP_VALVULAS.forEach(V => rev(_dopFilas(V.m), 'dop.' + V.m)); } catch (e) {}
    try { rev(_dopFilasSueltas(), 'dop.sueltas'); } catch (e) {}
    try { Object.keys(_D2_FILAS_DE).forEach(m => rev(_d2Filas(m), 'd2.' + m)); } catch (e) {}
    R.nTodas = todas.length;
    R.cero = cero;
    R.nCero = cero.length;
    /* y de las de cero decimales, cuales tienen par en el informe: esas son las que importan */
    R.ceroConPar = cero.filter(c => !!c.par);
    R.porDec = {};
    todas.forEach(t => { R.porDec[t.dec] = (R.porDec[t.dec] || 0) + 1; });
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 220); }
  return R;
})()
