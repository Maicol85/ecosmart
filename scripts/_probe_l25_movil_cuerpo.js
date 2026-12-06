/* Lote 25 — el desplazamiento horizontal en movil, con la tabla en la columna y con tres areas.
   /!\ La columna midio 427 px en una ventana de 390, asi que hay que medir si el DOCUMENTO
   desplaza o si lo que desplaza es un envoltorio propio -que es la forma correcta-. */
(() => {
  const g = id => document.getElementById(id);
  const R = {};
  try {
    const d = document.documentElement, b = document.body;
    R.ventana = { w: window.innerWidth, h: window.innerHeight };
    R.documento = { scrollW: d.scrollWidth, clientW: d.clientWidth, desborde: d.scrollWidth - d.clientWidth };
    R.cuerpo = { scrollW: b.scrollWidth, clientW: b.clientWidth, desborde: b.scrollWidth - b.clientWidth };
    const pfx = (typeof _vistaA !== 'undefined' && _vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    const nodos = ['cine-ov', 'cine-modal', 'cine-paneles', pfx + 'cine-panel', pfx + 'cine-col',
                   pfx + 'cine-lienzo', 'cine-simp-uni', 'cine-aiv-uni', pfx + 'cine-dop-slot'];
    R.nodos = {};
    nodos.forEach(id => { const n = g(id); if (!n) { R.nodos[id] = null; return; }
      const r = n.getBoundingClientRect();
      R.nodos[id] = { w: Math.round(r.width), izq: Math.round(r.left), der: Math.round(r.right),
                      scrollW: n.scrollWidth, clientW: n.clientWidth,
                      desborde: n.scrollWidth - n.clientWidth,
                      fueraDePantalla: Math.round(r.right) > window.innerWidth + 1 }; });
    /* las tablas: si desbordan DENTRO de su envoltorio esta bien; el documento no debe */
    R.tablas = [];
    document.querySelectorAll('#cine-ov table').forEach(t => {
      const r = t.getBoundingClientRect(); if (r.width <= 0) return;
      R.tablas.push({ w: Math.round(r.width), desborde: t.scrollWidth - t.clientWidth,
                      celdasRecortadas: Array.prototype.filter.call(t.querySelectorAll('td,th'),
                        c => c.scrollWidth - c.clientWidth > 1).length,
                      cuales: Array.prototype.filter.call(t.querySelectorAll('td,th'),
                        c => c.scrollWidth - c.clientWidth > 1).map(c => ({
                          txt: String(c.textContent || '').slice(0, 40),
                          w: Math.round(c.getBoundingClientRect().width),
                          falta: c.scrollWidth - c.clientWidth })) }); });
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 200); }
  return R;
})()
