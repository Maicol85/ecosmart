/* Cuerpo de _probe_l17_t0.mjs — corre DENTRO del navegador.
 *
 * Vive en un archivo APARTE a proposito: metido en un template literal, un acento grave en un
 * comentario lo cierra antes de tiempo y cuando lo que queda es JS valido node --check NO lo ve.
 * Esta casa lo pago mas de cuarenta tandas seguidas.
 *
 * TAREA 0 del LOTE 17. Reproduce S1(a), S1(b) y levanta el inventario S2.
 */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);

  /* ── El fixture: dos regiones como un DICOM, isotropicas (el de MEDIR-4b) ── */
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = (n, c) => ({ nombre:n, cuadros:(c||1), d:{ frags:[jpg], cols:600, filas:500,
    msCuadro:40, regiones:[R2D, RDOP] } });

  try { if (typeof __t === 'object' && __t && __t.limpiar) __t.limpiar(); } catch (e) {}
  try { imgVaciar(); } catch (e) {}
  try { const sv = (id, v) => { const e = $(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input', { bubbles:true })); e.dispatchEvent(new Event('change', { bubbles:true })); } };
    sv('peso', '70'); sv('talla', '170'); } catch (e) { o.err.push('bsa: ' + e.message); }
  o.bsa = (typeof getBSA === 'function') ? getBSA() : null;

  /* ══ S2 — INVENTARIO DE CAMPOS, ANTES DE ABRIR EL VISOR ════════════════════════════════════
     Se mide con el formulario entero. Lo que decide la SALVAGUARDA de la TAREA 3 es si los
     campos del VI son especificos del A4C o genericos/biplanares. */
  o.s2 = (function () {
    const ficha = id => {
      const el = $(id);
      if (!el) return { id: id, existe: false };
      let rot = null;
      try {
        const fg = el.closest('.fg');
        const lb = fg ? fg.querySelector('label') : null;
        rot = lb ? (lb.textContent || '').trim().replace(/\s+/g, ' ') : null;
      } catch (e) {}
      return { id: id, existe: true, tipo: el.tagName.toLowerCase() + ':' + (el.type || ''),
               rot: rot, ph: el.getAttribute('placeholder') || null, valor: el.value || '' };
    };
    const vi = ['vdfvi', 'vsfvi', 'vol_lat', 'fevi', 'fevi_met'].map(ficha);
    const ai = ['ai_vol', 'ai_area', 'ai_diam'].map(ficha);
    /* ¿Existe algun campo con el nombre de una ventana apical en su id? Si lo hubiera, el
       monoplanar tendria donde escribirse. Se busca sobre TODOS los controles con id. */
    let porVentana = [];
    try {
      porVentana = Array.from(document.querySelectorAll('input[id], select[id], textarea[id]'))
        .map(e => e.id)
        .filter(id => /a4c|a2c|a3c|apical|monoplan|biplan/i.test(id));
    } catch (e) { porVentana = 'ERR'; }
    /* Las opciones del selector de metodo: de ahi sale que un monoplanar escrito en `fevi`
       saldria rotulado como biplano. */
    let metOpc = null;
    try { const m = $('fevi_met'); metOpc = m ? Array.from(m.options).map(x => x.value || x.text) : null; }
    catch (e) { metOpc = 'ERR'; }
    /* ¿Hay un indexado de volumen de AI como CAMPO, o se calcula? */
    let aiIdx = null;
    try {
      aiIdx = Array.from(document.querySelectorAll('[id]')).map(e => e.id)
        .filter(id => /^ai_/.test(id) || /ai.*idx/i.test(id));
    } catch (e) { aiIdx = 'ERR'; }
    /* El dueño de la clasificacion de la AI por volumen indexado, y su banda. */
    let aiDueno = null;
    try {
      aiDueno = { fn: (typeof aiVolClasificar === 'function'),
                  bandas: (typeof AI_VOL_BANDAS !== 'undefined')
                    ? AI_VOL_BANDAS.map(b => ({ clave: b.clave, hasta: b.hasta })) : null,
                  ej34: (typeof aiVolClasificar === 'function') ? (aiVolClasificar(34) || {}).clave : null,
                  ej36: (typeof aiVolClasificar === 'function') ? (aiVolClasificar(36) || {}).clave : null };
    } catch (e) { aiDueno = 'ERR ' + e.message; }
    /* El mapa visor<->app que el circulo usa, y si `ai_vol` / los volumenes del VI estan en el. */
    let mapa = null;
    try {
      mapa = { d2: (typeof _D2_BANDA_DE !== 'undefined') ? Object.keys(_D2_BANDA_DE).map(k => k + '->' + _D2_BANDA_DE[k]) : null,
               aiVolEnMapa: (typeof _medAppCampo === 'function') ? _medAppCampo('ai.vol') : 'sin fn',
               viVfdEnMapa: (typeof _medAppCampo === 'function') ? _medAppCampo('vi.vfd') : 'sin fn' };
    } catch (e) { mapa = 'ERR ' + e.message; }
    /* La banda de plausibilidad de `ai_vol`: la regla del circulo exige que el par herede una
       banda verificada. */
    let bandasApp = null;
    try {
      const de = k => {
        if (typeof DCM_RANGO !== 'undefined' && DCM_RANGO[k]) return 'DCM:' + JSON.stringify(DCM_RANGO[k]);
        if (typeof CHM_RANGO !== 'undefined' && CHM_RANGO[k]) return 'CHM:' + JSON.stringify(CHM_RANGO[k]);
        return null;
      };
      bandasApp = { ai_vol: de('ai_vol'), vdfvi: de('vdfvi'), vsfvi: de('vsfvi'),
                    vol_lat: de('vol_lat'), fevi: de('fevi') };
    } catch (e) { bandasApp = 'ERR ' + e.message; }
    return { vi: vi, ai: ai, idsPorVentana: porVentana, feviMetOpciones: metOpc,
             aiIds: aiIdx, aiDueno: aiDueno, mapaCirculo: mapa, bandasApp: bandasApp };
  })();

  /* El censo de controles con id, que la verificacion exige exacto antes y despues. */
  o.censo = (function () {
    try {
      return { conId: document.querySelectorAll('input[id], select[id], textarea[id]').length,
               inputs: document.querySelectorAll('input[id]').length,
               selects: document.querySelectorAll('select[id]').length,
               textareas: document.querySelectorAll('textarea[id]').length,
               nExcel: (typeof LAB_XLS_MAP === 'object' && LAB_XLS_MAP) ? Object.keys(LAB_XLS_MAP).length : null };
    } catch (e) { return 'ERR ' + e.message; }
  })();

  try { cfgToggleGuardarImagenes(true); } catch (e) {}
  await esp(120);

  /* ══ LA ESCENA: DOS CINELOOPS, PARA PODER CAMBIAR DE IMAGEN DE VERDAD ══════════════════════ */
  try { _cineAbrir([mk('A4C-fix', 8), mk('A2C-fix', 8)]); } catch (e) { o.err.push('abrir: ' + e.message); return o; }
  await esp(500);
  try { if (!_vistaA.medOn) $('cine-medir').click(); } catch (e) { o.err.push('medir: ' + e.message); }
  await esp(380);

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
  const CX = 300, YB = 235, H = 200, W4D = 200, W4S = 120, W2D = 180, W2S = 126;
  const listoDe = pfx => document.querySelector('[data-simp-listo][data-simp-pfx="' + pfx + '"]');

  /* La TINTA del canvas de medicion: es la unica forma de ver si un contorno se dibuja.
     Comparar estructura no ve un dibujo, que es la leccion de PANT-13. */
  const tinta = pfx => {
    try {
      const cv = document.getElementById(pfx + 'cine-med');
      if (!cv || !cv.width) return -1;
      const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 8) n++;
      return n;
    } catch (e) { return 'ERR ' + e.message; }
  };
  const estado = pfx => {
    try {
      const V = pfx ? _vistaB : _vistaA;
      const S = V && V.simp;
      if (!S) return null;
      return { vista: S.vista, fase: S.fase, ocultar: S.ocultar, nombres: S.nombres.slice(),
               pares: S.pares.map(P => ({ d: !!P.d, s: !!P.s,
                 dLoop: P.d ? P.d.loop : null, dCuadro: P.d ? P.d.cuadro : null,
                 dImagen: P.d ? P.d.imagen : null,
                 sImagen: P.s ? P.s.imagen : null })),
               pend: !!S.pendiente };
    } catch (e) { return 'ERR ' + e.message; }
  };
  const filas = () => {
    try {
      return { vivas: (typeof _simpFilasVivas === 'function') ? _simpFilasVivas().map(f => f.rot + '|' + f.m.fevi.toFixed(1)) : null,
               parciales: (typeof _simpFilasParciales === 'function') ? _simpFilasParciales().map(f => f.rot) : null };
    } catch (e) { return 'ERR ' + e.message; }
  };

  try { if (typeof __t === 'object' && __t && __t.herr) __t.herr('cine-med-simp');
        else medHerramienta('simpson'); } catch (e) { o.err.push('herr: ' + e.message); }
  await esp(320);
  o.alAbrir = { estado: estado(''), loopActual: _cineDatos ? _cineDatos.i : null,
                nLoops: _cineDatos ? _cineDatos.loops.length : null };

  /* ── Par 1 completo en el loop 0 (la ventana que _simpIniciar declaro) ── */
  await trazarEn('', tri(CX, YB, W4D, H));
  try { listoDe('').click(); } catch (e) { o.err.push('listo d: ' + e.message); }
  await esp(200);
  await trazarEn('', tri(CX, YB, W4S, H));
  try { listoDe('').click(); } catch (e) { o.err.push('listo s: ' + e.message); }
  await esp(220);
  o.par1 = { estado: estado(''), filas: filas(), tinta: tinta('') };

  /* ══ S1(a) — CAMBIO DE IMAGEN: SE DIBUJA EL CONTORNO DEL OTRO CINELOOP? ══════════════════
     `cineLoop(1)` mueve `_cineDatos.i`, `_cineCargarLoop` reescribe `#cine-cual` y el
     MutationObserver de ese nodo llama a `medCambioDeImagen`, que es el camino real. */
  try { cineLoop(1); } catch (e) { o.err.push('cineLoop: ' + e.message); }
  await esp(520);
  o.trasCambio = { loopActual: _cineDatos ? _cineDatos.i : null, estado: estado(''),
                   tinta: tinta(''), filas: filas(),
                   /* El contorno que el pintor esta mostrando, y de que loop es */
                   dibujando: (function () {
                     try {
                       const S = _vistaA.simp;
                       const tr = S.pendiente || ((!S.ocultar && S.pares[S.vista]) ? S.pares[S.vista][S.fase] : null);
                       return tr ? { loop: tr.loop == null ? 'SIN CUADRO' : tr.loop,
                                     cuadro: tr.cuadro == null ? 'SIN CUADRO' : tr.cuadro,
                                     imagen: tr.imagen } : null;
                     } catch (e) { return 'ERR ' + e.message; }
                   })() };

  /* Y ahora se elige la otra ventana, que es el gesto siguiente del medico */
  try { medSimpsonElegirVista('a2c'); } catch (e) { o.err.push('elegir a2c: ' + e.message); }
  await esp(260);
  o.trasElegir = { estado: estado(''), tinta: tinta(''), filas: filas() };

  /* ══ S1(b) — AL TERMINAR EL SEGUNDO PAR, LA PRIMERA FILA QUEDA PARCIAL? ══════════════════ */
  await trazarEn('', tri(CX, YB, W2D, H));
  try { listoDe('').click(); } catch (e) { o.err.push('listo d2: ' + e.message); }
  await esp(200);
  o.trasD2 = { estado: estado(''), filas: filas(), tinta: tinta('') };
  await trazarEn('', tri(CX, YB, W2S, H));
  try { listoDe('').click(); } catch (e) { o.err.push('listo s2: ' + e.message); }
  await esp(260);
  o.par2 = { estado: estado(''), filas: filas(), tinta: tinta(''),
             tablaHTML: (typeof _simpTablaHTML === 'function')
               ? (_simpTablaHTML().indexOf('parcial') > -1 ? 'TIENE PARCIAL' : 'sin parcial') : null };

  /* ══ S1(a) AL REVES — volver al loop 0 con el par 2 en curso ═════════════════════════════ */
  try { cineLoop(1); } catch (e) {}
  await esp(500);
  o.vuelta = { loopActual: _cineDatos ? _cineDatos.i : null, estado: estado(''), tinta: tinta(''),
               dibujando: (function () {
                 try {
                   const S = _vistaA.simp;
                   const tr = S.pendiente || ((!S.ocultar && S.pares[S.vista]) ? S.pares[S.vista][S.fase] : null);
                   return tr ? { loop: tr.loop == null ? 'SIN CUADRO' : tr.loop, imagen: tr.imagen } : null;
                 } catch (e) { return 'ERR ' + e.message; }
               })() };

  /* ══ CONTROL: el area del VD, que el LOTE 16 ya ato a su cuadro, para ver la diferencia ══ */
  o.control = { areasTienenCuadro: (function () {
                  try { return (_medAreas || []).map(a => a.cuadro == null ? 'SIN' : a.cuadro); }
                  catch (e) { return 'ERR'; } })(),
                simpTieneCuadro: (function () {
                  try { const S = _vistaA.simp;
                    return S.pares.map(P => [P.d ? (P.d.cuadro == null ? 'SIN CUADRO' : P.d.cuadro) : null,
                                             P.s ? (P.s.cuadro == null ? 'SIN CUADRO' : P.s.cuadro) : null]); }
                  catch (e) { return 'ERR'; } })() };

  /* ══ S1(c) — DONDE VIVE CADA PIEZA ══════════════════════════════════════════════════════ */
  o.s1c = (function () {
    const hay = n => { try { return typeof window[n] === 'function' || typeof eval(n) !== 'undefined'; } catch (e) { return false; } };
    const dondeBotones = (function () {
      try {
        const b = Array.from(document.querySelectorAll('button')).filter(x => {
          const t = (x.textContent || '').trim(); return t === 'A4C' || t === 'A2C'; });
        return b.map(x => { const p = x.closest('[id]'); return { rot: (x.textContent||'').trim(), padreId: p ? p.id : null }; });
      } catch (e) { return 'ERR'; }
    })();
    const cajaUni = $('cine-simp-uni');
    const cajaBip = $('cine-biplano');
    return { botonesVentana: dondeBotones,
             cineSimpUni: cajaUni ? { existe: true, padreId: cajaUni.parentElement ? cajaUni.parentElement.id : null } : { existe: false },
             cineBiplano: cajaBip ? { existe: true, padreId: cajaBip.parentElement ? cajaBip.parentElement.id : null } : { existe: false },
             panelDerechoId: (function () {
               try { const d = $('cine-der-slot'); return d ? { existe: true, hijos: Array.from(d.children).map(c => c.id || c.className) } : { existe: false }; }
               catch (e) { return 'ERR'; } })(),
             leyendaImagen: (txt => txt && txt.indexOf('Cambiaste de imagen') > -1)(($('cine-med-barra')||{}).textContent) };
  })();

  /* ══ S3 — EL PANEL DEL AREA DEL VD COMO MODELO ══════════════════════════════════════════ */
  o.s3 = (function () {
    try {
      const d2 = $('d2-cajon');
      return { d2Existe: !!d2,
               filasVD: (typeof _D2_FILAS_DE !== 'undefined' && _D2_FILAS_DE)
                 ? Object.keys(_D2_FILAS_DE) : null,
               ranuraDer: !!$('cine-der-slot'),
               dopSlot: !!$('cine-dop-slot') };
    } catch (e) { return 'ERR ' + e.message; }
  })();

  return o;
})()
