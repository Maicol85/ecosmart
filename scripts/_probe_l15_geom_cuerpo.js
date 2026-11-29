(() => {
  const R = {};
  const b = document.getElementById('doc-btn');
  const ev = document.getElementById('indic-btn');
  R.docBtn = !!b; R.ev = !!ev;
  if (ev) {
    R.evParent = ev.parentElement ? (ev.parentElement.id || ev.parentElement.className || ev.parentElement.tagName) : null;
    const fila = ev.closest('div');
    R.filaId = fila ? (fila.id || fila.className) : null;
  }
  const fila = b ? b.parentElement : null;
  R.filaDoc = fila ? (fila.id || fila.className) : null;
  if (fila) {
    R.hijos = Array.from(fila.children).map(c => (c.id || c.className || c.tagName) + '@' + Math.round(c.getBoundingClientRect().right));
  }
  if (b) R.docRight = Math.round(b.getBoundingClientRect().right);
  if (ev) R.evRight = Math.round(ev.getBoundingClientRect().right);
  const w = ev ? ev.closest('.ori-wrap') : null;
  if (w) R.wrapRight = Math.round(w.getBoundingClientRect().right);
  if (ev) {
    const f = ev.closest('div');
    R.filaTag = f ? (f.tagName + '#' + (f.id || '(sin id)')) : null;
    R.botonesFila = f ? Array.prototype.slice.call(f.querySelectorAll('button'))
      .map(x => (x.id || '(sin id)') + (x.offsetParent ? '' : '(oculto)') + '@' + Math.round(x.getBoundingClientRect().right)) : null;
  }
  const hw = document.querySelector('.doc-hoja-wrap');
  if (hw) R.hojaWrapAlign = getComputedStyle(hw).alignItems;
  const cu = document.getElementById('cuad-btn');
  if (cu) R.cuadRight = Math.round(cu.getBoundingClientRect().right);
  return R;
})()
