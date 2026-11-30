/* Lectura del estado de la pantalla completa. Archivo aparte por los acentos graves. */
(() => {
  const ov = document.getElementById('cine-ov');
  const hf = document.getElementById('cine-hdr-cine-fs');
  const vis = n => { try { if (!n) return false; const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch(e){ return false; } };
  const e3 = document.elementFromPoint(3, 3);
  return {
    fsEl: !!(document.fullscreenElement || document.webkitFullscreenElement),
    fsActiva: (typeof cineFsActiva === 'function') ? cineFsActiva() : null,
    clase: !!(ov && ov.classList.contains('cine-fs')),
    maxClase: !!(ov && ov.classList.contains('cine-max')),
    ovVis: vis(ov),
    oculto: (typeof _cineOculto !== 'undefined') ? _cineOculto : null,
    botTxt: hf ? (hf.textContent||'').trim() : '',
    botAria: hf ? hf.getAttribute('aria-pressed') : '',
    botVis: vis(hf),
    bajoElBorde: e3 ? (e3.id || e3.className || e3.tagName) : 'nada',
    botFijo: vis(document.getElementById('cine-volver-fijo')),
    lineasA: (typeof _medLineas !== 'undefined' && _medLineas) ? _medLineas.length : null,
    datosA: !!_vistaA.datos, datosB: !!(_vistaB && _vistaB.datos)
  };
})()
