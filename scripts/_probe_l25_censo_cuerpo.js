/* Lote 25 — el censo: controles con id, campos del estudio y columnas del Excel. */
(function () {
  const R = {};
  try {
    R.controles = document.querySelectorAll('[id]').length;
    R.inputs = document.querySelectorAll('input[id]').length;
    R.selects = document.querySelectorAll('select[id]').length;
    R.textareas = document.querySelectorAll('textarea[id]').length;
    R.labXls = (typeof LAB_XLS_MAP === 'object') ? Object.keys(LAB_XLS_MAP).length : null;
    R.globos = (typeof VINFO === 'object') ? Object.keys(VINFO).length : null;
    /* el detector de que son dos arboles distintos */
    R.esNuevo = { medDecDe: typeof window._medDecDe === 'function',
                  medResVistaUnica: typeof window._medResVistaUnica === 'function',
                  aivAreaCm2: typeof window._aivAreaCm2 === 'function',
                  medAivBorrarFila: typeof window.medAivBorrarFila === 'function',
                  dopPVC: typeof window.dopPVC };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 200); }
  return R;
})()
