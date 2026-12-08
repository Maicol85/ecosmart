/* Lote 28 - TAREA 3: el colapso de la VCI vive en la tabla de la VCI, con el gesto REAL. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170');
    sv('vci_diam','20'); sv('vmax_it','3.5');
    await esp(240);
    _cineAbrir([mk('IMG-x')]); await esp(500);
    const P = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(P + 'cine-medir').click();
    await esp(320);
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; } catch (e) {}

    const sel = (id) => { const c = g(id); return c ? c.querySelectorAll('[data-dop-vcicol]').length : -1; };
    const nota = () => { const c = g('dop-cajon'); if (!c) return null; let o = null;
      c.querySelectorAll('div').forEach(d => { const t = lim(d.textContent);
        if (t.indexOf('colapso de la VCI') >= 0 && t.indexOf('Distancia') >= 0) o = t; });
      return o; };
    const fila = (pat) => { let o = null;
      document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
        if (String(tr.textContent || '').indexOf(pat) >= 0) o = lim(tr.textContent); });
      return o; };
    const toc = async (id) => { const b = g(P + id); if (b) b.click(); await esp(300); return !!b; };
    /* /!\ `d2Modo` y `dopModo` son TOGGLES: tocar la estructura ABIERTA la cierra. Se ASEGURA el
       modo en vez de apretar a ciegas, que es la trampa que esta casa ya tiene escrita. */
    const asegDop = async (m) => { for (let i = 0; i < 3; i++) {
      let a = null; try { a = _dopEstado().modo; } catch (e) {}
      if (a === m) return true; await toc('cine-est-' + m); } return false; };
    const asegD2 = async (m) => { for (let i = 0; i < 3; i++) {
      let a = null; try { a = _d2Estado().modo; } catch (e) {}
      if (a === m) return true; await toc('cine-est-' + m); } return false; };
    const leer = () => ({ selDop: sel('dop-cajon'), sel2D: sel('d2-cajon'),
      nota: nota(), vciCol: (function(){ try { return _dopVciCol(); } catch(e){ return 'ERR'; } })(),
      pmadApp: (g('pmad') || {}).value, psapApp: (g('psap_calc') || {}).value,
      filaPmad: fila('PmAD (VCI'), filaPsap: fila('PSAP (PmAD') });

    /* (1) Doppler -> Tricuspide con Velocidad: NO hay selector, SI hay nota y resultado */
    await toc('cine-med-vel'); await asegDop('tri');
    R.a_velTri = leer();
    /* (2) Tiempo sobre la tricuspide: tampoco */
    await toc('cine-med-t');
    R.b_tiempoTri = leer();
    /* (3) Distancia -> VCI: ahi SI esta */
    await toc('cine-med-dist'); await asegD2('vci');
    R.c_distVci = leer();
    /* (4) Distancia -> Aorta: no esta */
    await asegD2('ao');
    R.d_distAo = leer();
    /* (5) GESTO REAL: el clic sobre «< 50 %» en la tabla de la VCI */
    await asegD2('vci');
    const b50 = document.querySelector('#d2-cajon [data-dop-vcicol="<50"]');
    R.hayBoton = !!b50;
    if (b50) { b50.click(); await esp(520); }
    R.e_trasClic = leer();
    /* (6) y la nota de la tabla de tricuspide lo dice */
    await toc('cine-med-vel'); await asegDop('tri');
    R.f_notaTras = leer();
    /* (7) tocarlo otra vez lo QUITA */
    await toc('cine-med-dist'); await asegD2('vci');
    const b50b = document.querySelector('#d2-cajon [data-dop-vcicol="<50"]');
    if (b50b) { b50b.click(); await esp(520); }
    R.g_trasQuitar = leer();
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
