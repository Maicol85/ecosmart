/* Lote 25 — los rotulos de la tricuspide que `_dopFilas('tri')` emite HOY en las tres escenas,
   para adaptar TC-262 con el texto MEDIDO. El vocabulario del colapso es '>50' / '<50', que es
   el que `pmadEstimar` compara: con cualquier otro cae en la rama de 15 mmHg. */
(function () {
  const R = {};
  try {
    const S = (id, v) => { const e = document.getElementById(id); if (!e) return 0;
      e.value = v; e.dispatchEvent(new Event('input', { bubbles: true }));
      e.dispatchEvent(new Event('change', { bubbles: true })); return 1; };
    const leer = () => _dopFilas('tri').map(f => String(f[0]).split(' · ')[0]);
    const der = () => { const d = _dopDerivados();
      return { padPsap: d.padPsap, fuente: d.padPsapFuente, psap: d.psap }; };
    const E = _dopEstado();
    E.tri.ondaSTdi = 12; E.tri.trivTdi = 55; E.tri.vmaxIt = 3.5;
    E.tri.vtiDiastVt = 40; E.tri.gradMedioVt = 5; E.tri.thpVt = 210;
    E.tri.vmaxEt = 1.5;
    S('pmad', ''); S('vci_diam', ''); S('vci_col', '');
    E.tri.vciDiam = null; E.tri.vciCol = null;
    R.a_sinNada = { rot: leer(), der: der() };
    E.tri.vciDiam = 15; E.tri.vciCol = '>50';
    R.b_vciNormalColapsa = { rot: leer(), der: der() };
    E.tri.vciDiam = 25; E.tri.vciCol = '<50';
    R.c_vciDilatadaSinColapso = { rot: leer(), der: der() };
    S('pmad', '8');
    R.d_pmadDeLaApp = { rot: leer(), der: der() };
    /* y el PmAD del INFORME con los mismos insumos, para el punto 4 */
    R.informe = (function () { try { const e = pmadEstimar(25, '<50');
      return e ? { pmad: e.pmad, interp: e.interp, fila: e.fila } : null; } catch (x) { return 'ERR'; } })();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 240); }
  return R;
})()
