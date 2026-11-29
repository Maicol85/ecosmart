/* Cuerpo de _probe_l17_t0c.mjs — S1(b) en LIMPIO, con la pagina recien cargada.
   Archivo aparte: los acentos graves son codigo. */
(async () => {
  const o = { err: [] };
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
    await esp(150);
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
  const listoDe = pfx => document.querySelector('[data-simp-listo][data-simp-pfx="' + pfx + '"]');
  const btnVent = k => document.querySelector('[data-simpuni-vista="' + k + '"]');
  /* Cada ancho da un VFD distinto, asi se puede decir QUE contorno aterrizo en que casillero. */
  const ANCHO = { a2cD:180, a2cS:126, a4cD:200, a4cS:120 };
  const foto = et => {
    const S = _vistaA && _vistaA.simp;
    let filas = null, parc = null;
    try { filas = _simpFilasVivas().map(f => f.rot + ' VFD=' + f.m.vfd.toFixed(1) + ' VFS=' + f.m.vfs.toFixed(1) + ' FEVI=' + f.m.fevi.toFixed(1)); } catch (e) { filas = 'ERR'; }
    try { parc = _simpFilasParciales().map(f => f.rot + ' VFD=' + f.m.vfd.toFixed(1)); } catch (e) { parc = 'ERR'; }
    return { et: et, vista: S ? S.vista : null, fase: S ? S.fase : null,
             nombres: S ? S.nombres.slice() : null,
             pares: S ? S.pares.map(P => ({ d: P.d ? +P.d.diamCm[0].toFixed(3) : null,
                                            s: P.s ? +P.s.diamCm[0].toFixed(3) : null })) : null,
             simpSel: (typeof _simpSel !== 'undefined') ? _simpSel : 'sin',
             filas: filas, parciales: parc };
  };

  try { const sv = (id, v) => { const e = $(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input', { bubbles:true })); } }; sv('peso','70'); sv('talla','170'); } catch (e) {}
  try { cfgToggleGuardarImagenes(true); } catch (e) {}
  try { _cineAbrir([mk('A2C-fix', 8), mk('A4C-fix', 8)]); } catch (e) { o.err.push('abrir: ' + e.message); return o; }
  await esp(500);
  try { if (!_vistaA.medOn) $('cine-medir').click(); } catch (e) {}
  await esp(360);
  try { if (typeof __t === 'object' && __t && __t.herr) __t.herr('cine-med-simp');
        else medHerramienta('simpson'); } catch (e) {}
  await esp(320);
  o.p0 = foto('recien abierto');

  /* 1 — el A2C completo */
  try { btnVent('a2c').click(); } catch (e) { o.err.push('a2c: ' + e.message); }
  await esp(240);
  await trazarEn('', tri(CX, YB, ANCHO.a2cD, H)); try { listoDe('').click(); } catch (e) {} await esp(190);
  await trazarEn('', tri(CX, YB, ANCHO.a2cS, H)); try { listoDe('').click(); } catch (e) {} await esp(210);
  o.p1 = foto('A2C completo');

  /* 2 — se pasa al A4C en el otro cineloop y se traza su DIASTOLE */
  try { cineLoop(1); } catch (e) {} await esp(500);
  try { btnVent('a4c').click(); } catch (e) {} await esp(240);
  await trazarEn('', tri(CX, YB, ANCHO.a4cD, H)); try { listoDe('').click(); } catch (e) {} await esp(200);
  o.p2 = foto('A4C diastole hecha — falta su sistole');

  /* 3 — EL GESTO QUE LO ROMPE: el medico vuelve a mirar el A2C que ya hizo */
  try { btnVent('a2c').click(); } catch (e) {} await esp(250);
  o.p3 = foto('volvio a mirar el A2C — fase quedo en s sobre la ranura del A2C');

  /* 4 — y traza la sistole del A4C creyendo que sigue ahi */
  await trazarEn('', tri(CX, YB, ANCHO.a4cS, H)); try { listoDe('').click(); } catch (e) {} await esp(240);
  o.p4 = foto('FIN — donde aterrizo la sistole del A4C');
  o.anchos = ANCHO;
  o.tablaTieneParcial = (typeof _simpTablaHTML === 'function')
    ? (_simpTablaHTML().indexOf('parcial') > -1) : null;
  return o;
})()
