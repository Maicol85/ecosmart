/* Cuerpo de _probe_l17_t0b.mjs — S1(b): que estado compartido se pisa.
   Archivo aparte: los acentos graves son codigo y no cierran ningun template. */
(async () => {
  const o = { err: [], sec: {} };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = (n, c) => ({ nombre:n, cuadros:(c||1), d:{ frags:[jpg], cols:600, filas:500,
    msCuadro:40, regiones:[R2D, RDOP] } });

  const trazarEn = async (pfx, pts) => {
    const cv = document.getElementById(pfx + 'cine-med');
    if (!cv) { o.err.push('sin canvas ' + pfx); return false; }
    const ac = (x, y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({ bubbles:true }, ac(pts[0].x, pts[0].y))));
    for (let i = 1; i < pts.length; i++)
      cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({ bubbles:true }, ac(pts[i].x, pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles:true }));
    const z = pts[pts.length-1];
    cv.dispatchEvent(new MouseEvent('click', Object.assign({ bubbles:true }, ac(z.x, z.y))));
    await esp(140);
    return true;
  };
  const tri = (cx, yb, W, H) => {
    const p = [], paso = 12, x0 = cx - W/2, x1 = cx + W/2, ya = yb - H;
    const n1 = Math.ceil(Math.hypot(W/2, H) / paso);
    for (let i = 0; i <= n1; i++) p.push({ x: x0 + (cx-x0)*i/n1, y: yb + (ya-yb)*i/n1 });
    for (let i = 1; i <= n1; i++) p.push({ x: cx + (x1-cx)*i/n1, y: ya + (yb-ya)*i/n1 });
    return p.map(q => ({ x: Math.round(q.x), y: Math.round(q.y) }));
  };
  const CX = 300, YB = 235, H = 200;
  const W = { d4:200, s4:120, d2:180, s2:126 };
  const listoDe = pfx => document.querySelector('[data-simp-listo][data-simp-pfx="' + pfx + '"]');
  const btnVent = k => document.querySelector('[data-simpuni-vista="' + k + '"]');

  const foto = () => {
    const una = V => { const S = V && V.simp; if (!S) return null;
      return { vista:S.vista, fase:S.fase, nombres:S.nombres.slice(),
        pares:S.pares.map(P => ({ d:!!P.d, s:!!P.s, dL:P.d?P.d.Lcm:null, sL:P.s?P.s.Lcm:null })) }; };
    let filas = null, parc = null;
    try { filas = _simpFilasVivas().map(f => f.rot + '|' + f.m.fevi.toFixed(1)); } catch (e) { filas = 'ERR'; }
    try { parc = _simpFilasParciales().map(f => f.rot); } catch (e) { parc = 'ERR'; }
    return { A: una(_vistaA), B: una(_vistaB), simpSel: (typeof _simpSel !== 'undefined') ? _simpSel : 'sin',
             filas: filas, parciales: parc };
  };

  const arrancar = async (nLoops) => {
    try { if (typeof __t === 'object' && __t && __t.limpiar) __t.limpiar(); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { const sv = (id, v) => { const e = $(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } }; sv('peso','70'); sv('talla','170'); } catch (e) {}
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    const ls = []; for (let i = 0; i < nLoops; i++) ls.push(mk(i ? 'L' + i : 'L0', 8));
    try { _cineAbrir(ls); } catch (e) { o.err.push('abrir: ' + e.message); return false; }
    await esp(480);
    try { if (!_vistaA.medOn) $('cine-medir').click(); } catch (e) {}
    await esp(340);
    try { if (typeof __t === 'object' && __t && __t.herr) __t.herr('cine-med-simp');
          else medHerramienta('simpson'); } catch (e) {}
    await esp(300);
    return true;
  };
  const cerrar = async () => { try { cineCerrar(); } catch (e) {} await esp(300); };

  /* ══ SECUENCIA 1 — el A2C PRIMERO (el orden que el medico reporto) ════════════════════════ */
  if (await arrancar(2)) {
    try { btnVent('a2c').click(); } catch (e) { o.err.push('s1 btn a2c: ' + e.message); }
    await esp(240);
    o.sec.s1_trasElegirA2C = foto();
    await trazarEn('', tri(CX, YB, W.d2, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
    await trazarEn('', tri(CX, YB, W.s2, H)); try { listoDe('').click(); } catch (e) {} await esp(200);
    o.sec.s1_a2cCompleto = foto();
    try { cineLoop(1); } catch (e) {} await esp(480);
    try { btnVent('a4c').click(); } catch (e) { o.err.push('s1 btn a4c: ' + e.message); }
    await esp(240);
    o.sec.s1_trasElegirA4C = foto();
    await trazarEn('', tri(CX, YB, W.d4, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
    await trazarEn('', tri(CX, YB, W.s4, H)); try { listoDe('').click(); } catch (e) {} await esp(220);
    o.sec.s1_FIN = foto();
  }
  await cerrar();

  /* ══ SECUENCIA 2 — volver a mirar la ventana ya hecha a mitad del segundo par ═════════════
     Es el gesto que `medSimpsonUniVentana` atiende MOVIENDO `vista` SIN recalcular `fase`. */
  if (await arrancar(2)) {
    await trazarEn('', tri(CX, YB, W.d4, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
    await trazarEn('', tri(CX, YB, W.s4, H)); try { listoDe('').click(); } catch (e) {} await esp(200);
    o.sec.s2_a4cCompleto = foto();
    try { cineLoop(1); } catch (e) {} await esp(480);
    try { btnVent('a2c').click(); } catch (e) {} await esp(240);
    await trazarEn('', tri(CX, YB, W.d2, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
    o.sec.s2_a2cDiastole = foto();
    /* El medico vuelve a mirar el A4C */
    try { btnVent('a4c').click(); } catch (e) {} await esp(240);
    o.sec.s2_volvioAlA4C = foto();
    /* Y traza, creyendo que sigue en el A2C */
    await trazarEn('', tri(CX, YB, W.s2, H)); try { listoDe('').click(); } catch (e) {} await esp(220);
    o.sec.s2_FIN = foto();
  }
  await cerrar();

  /* ══ SECUENCIA 3 — DOS VISTAS, una ventana en cada una ════════════════════════════════════ */
  if (await arrancar(2)) {
    await trazarEn('', tri(CX, YB, W.d4, H)); try { listoDe('').click(); } catch (e) {} await esp(180);
    await trazarEn('', tri(CX, YB, W.s4, H)); try { listoDe('').click(); } catch (e) {} await esp(200);
    o.sec.s3_a4cEnA = foto();
    let abrioB = false;
    try { if (typeof vistaBAbrir === 'function') { vistaBAbrir(); abrioB = true; } } catch (e) { o.err.push('vistaB: ' + e.message); }
    await esp(620);
    o.sec.s3_abrioB = abrioB;
    /* El selector de cineloop de la vista B: se elige el segundo archivo */
    try {
      const li = document.querySelectorAll('[data-vpick-i]');
      o.sec.s3_pickN = li.length;
      if (li.length > 1) li[1].click(); else if (li.length) li[0].click();
    } catch (e) { o.err.push('pick: ' + e.message); }
    await esp(680);
    o.sec.s3_trasPick = { hayB: !!_vistaB, pfxB: _vistaB ? _vistaB.pfx : null };
    if (_vistaB) {
      try { _vCon(_vistaB, () => { if (!_vistaB.medOn) { const b = document.getElementById(_vistaB.pfx + 'cine-medir'); if (b) b.click(); } }); } catch (e) {}
      await esp(320);
      try { _vCon(_vistaB, () => medHerramienta('simpson')); } catch (e) { o.err.push('herrB: ' + e.message); }
      await esp(300);
      o.sec.s3_simpsonEnB = foto();
      const pfxB = _vistaB.pfx;
      await trazarEn(pfxB, tri(CX, YB, W.d2, H));
      try { listoDe(pfxB).click(); } catch (e) { o.err.push('listoB d: ' + e.message); }
      await esp(200);
      o.sec.s3_b_diastole = foto();
      await trazarEn(pfxB, tri(CX, YB, W.s2, H));
      try { listoDe(pfxB).click(); } catch (e) {} await esp(240);
      o.sec.s3_FIN = foto();
    }
  }

  return o;
})()
