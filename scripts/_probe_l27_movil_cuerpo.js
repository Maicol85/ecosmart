/* Lote 27 - la medicion de MOVIL: que nada de lo que esta tanda toca desborde a 390 px. */
(() => {
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const R = {};
  try {
    const de = document.documentElement;
    R.documento = { ancho: de.clientWidth, scrollW: de.scrollWidth,
      desborde: Math.max(0, de.scrollWidth - de.clientWidth) };
    const t = document.querySelector('#cine-ov table.med-tabla');
    R.tabla = t ? { w: Math.round(t.getBoundingClientRect().width),
      scrollW: t.scrollWidth, desborde: Math.max(0, t.scrollWidth - Math.round(t.getBoundingClientRect().width)) } : null;
    /* las dos filas de esta tanda, y su nota: que la celda no recorte el texto en silencio */
    const filas = [];
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      const s = lim(txt(tr));
      if (s.indexOf('PSAP') !== 0 && s.indexOf('PmAD') !== 0 && s.indexOf('Diam VCI') !== 0) return;
      const celdas = [];
      tr.querySelectorAll('td').forEach(td => {
        const r = td.getBoundingClientRect();
        celdas.push({ w: Math.round(r.width), scrollW: td.scrollWidth,
          recorte: Math.max(0, td.scrollWidth - Math.round(r.width)), txt: lim(txt(td)).slice(0, 40) });
      });
      let nota = null;
      tr.querySelectorAll('div').forEach(x => { const q = lim(txt(x));
        if (q.indexOf('en la app:') === 0) {
          const r2 = x.getBoundingClientRect();
          nota = { txt: q, w: Math.round(r2.width), scrollW: x.scrollWidth,
            recorte: Math.max(0, x.scrollWidth - Math.round(r2.width)),
            dentro: r2.left >= -1 && r2.right <= de.clientWidth + 1 }; }
      });
      filas.push({ rot: celdas.length ? celdas[0].txt : '', celdas: celdas, nota: nota,
        alto: Math.round(tr.getBoundingClientRect().height) });
    });
    R.filas = filas;
    R.notasRecortadas = filas.filter(f => f.nota && f.nota.recorte > 0).length;
    R.notasFuera = filas.filter(f => f.nota && !f.nota.dentro).length;
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 200); }
  return R;
})()
