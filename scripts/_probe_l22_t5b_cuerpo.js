(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  try {
    const cv0 = document.createElement('canvas'); cv0.width = 24; cv0.height = 18;
    const cx0 = cv0.getContext('2d'); cx0.fillStyle = '#4a7'; cx0.fillRect(0,0,24,18);
    const DURL = cv0.toDataURL('image/jpeg', 0.7);
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    await esp(220);
    try { showTab('imagenes'); } catch (e) {}
    await esp(220);
    imgSlots[0] = { dataURL: DURL, origen:'estudio' };
    imgSlots[1] = { dataURL: DURL, origen:'estudio' };
    imgSlots[2] = { dataURL: DURL, origen:'estudio' };
    let errRender = null;
    try { imgRender(); } catch (e) { errRender = String(e && e.message || e).slice(0,160); }
    await esp(300);
    R.render1 = { err:errRender, slots: imgSlots.filter(x=>x&&x.dataURL).length,
      bib: document.querySelectorAll('#img-grid > div[data-idx]').length,
      pdf: document.querySelectorAll('#img-pdf-grid > div[data-idx]').length,
      cuenta: String((g('img-cuenta')||{}).textContent||'').trim().slice(0,70) };
    /* === imgRemove PELADO: el modelo y la grilla === */
    let errRem = null;
    try { imgRemove(null, 1); } catch (e) { errRem = String(e && e.message || e).slice(0,160); }
    await esp(320);
    R.trasRemove = { err:errRem, slots: imgSlots.filter(x=>x&&x.dataURL).length,
      bib: document.querySelectorAll('#img-grid > div[data-idx]').length,
      idxs: Array.prototype.map.call(document.querySelectorAll('#img-grid > div[data-idx]'), d=>d.dataset.idx),
      cuenta: String((g('img-cuenta')||{}).textContent||'').trim().slice(0,70) };
    /* === la ✕ de verdad, por su onclick === */
    const bcO = window.borrConfirmar;
    window.borrConfirmar = () => Promise.resolve(true);
    const xs = Array.prototype.filter.call(document.querySelectorAll('#img-grid button'),
      b => String(b.textContent||'').trim() === '✕');
    R.nX = xs.length;
    R.xOnclick = xs.map(b => String(b.getAttribute('onclick')||''));
    if (xs[0]) {
      const antesIdx = Array.prototype.map.call(document.querySelectorAll('#img-grid > div[data-idx]'), d=>d.dataset.idx);
      xs[0].click();
      await esp(800);
      R.trasX = { antesIdx: antesIdx, slots: imgSlots.filter(x=>x&&x.dataURL).length,
        bib: document.querySelectorAll('#img-grid > div[data-idx]').length,
        idxs: Array.prototype.map.call(document.querySelectorAll('#img-grid > div[data-idx]'), d=>d.dataset.idx),
        cuenta: String((g('img-cuenta')||{}).textContent||'').trim().slice(0,70) };
    }
    window.borrConfirmar = bcO;
    /* === y cuantas celdas dibuja la grilla: todas, o solo las llenas? === */
    R.gridTotal = { hijos: g('img-grid') ? g('img-grid').children.length : null,
      conIdx: document.querySelectorAll('#img-grid > div[data-idx]').length,
      conImg: document.querySelectorAll('#img-grid > div[data-idx] img').length,
      textoVacias: Array.prototype.map.call(document.querySelectorAll('#img-grid > div[data-idx]'),
        d => String(d.textContent||'').replace(/\s+/g,' ').trim().slice(0,22)) };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e&&e.stack||'').slice(0,400); }
  return R;
})()
