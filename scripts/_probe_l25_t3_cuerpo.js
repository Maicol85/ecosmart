/* Lote 25 — TAREA 3. (3a) el tacho borra esa medida y la saca del informe, preguntando; los
   botones actuales quedan. (3b) el mismo trazo da el area, va a la fila del area de la AI y NO
   se escribe sola: el circulo nace rojo. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const filasAiv = () => Array.prototype.map.call(
    document.querySelectorAll('#cine-aiv-uni tbody tr'), tr => lim(txt(tr)).slice(0, 56));
  const filasArea = () => { const o = [];
    document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => { if (!vis(t)) return;
      Array.prototype.forEach.call(t.querySelectorAll('tbody tr'), tr => {
        const r0 = lim(txt(tr)); if (/[Áá]rea|FAC/.test(r0)) o.push(r0.slice(0, 56)); }); });
    return o; };
  /* el cartel propio: se busca por su rol y se contesta con el boton que diga el rotulo */
  /* /!\ `offsetParent` ES NULL PARA `position:fixed`, asi que `vis()` da FALSO sobre cualquier
     overlay fijo — y el cartel de `preguntaProp` lo es. La primera version de esta sonda lo pago:
     publicaba «no abrio» con el cartel abierto, el clic recibido y la funcion llamada. Para una
     capa fija la prueba es su caja mas su `display` computado. */
  const visFijo = n => { if (!n) return false;
    if (getComputedStyle(n).display === 'none') return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const contestar = async (si) => {
    await esp(260);
    /* LA MARCA ES `data-borr-conf` Y NO `role=dialog`: el propio `preguntaProp` lo declara, y es
       la trampa que la tanda EQ dejo escrita -con un cartel ajeno abierto, el primer dialogo
       visible es EL OTRO-. La primera version de esta sonda la pago: medio sobre un cartel que
       nunca encontro y publico «no abrio» sobre un producto que se porta bien. */
    const ovs = Array.prototype.filter.call(document.querySelectorAll('[data-borr-conf]'), visFijo);
    const ov = ovs[ovs.length - 1];
    if (!ov) return { abrio: false };
    const t0 = lim(txt(ov)).slice(0, 220);
    const bs = Array.prototype.map.call(ov.querySelectorAll('button'), b => lim(txt(b)));
    const b = Array.prototype.filter.call(ov.querySelectorAll('button'),
      x => si ? /borrar/i.test(txt(x)) : /cancelar/i.test(txt(x)))[0];
    if (b) { b.click(); await esp(320); }
    return { abrio: true, texto: t0, botones: bs, apreto: !!b };
  };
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
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('A4C-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const trazar = async pts => {
      const cv = g(pA + 'cine-med'); if (!cv) return false;
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(180); return true;
    };
    const tri = (Wd, Ht) => { const p=[],cx=300,yb=235,x0=cx-Wd/2,x1=cx+Wd/2,ya=yb-Ht,paso=12;
      const n1=Math.ceil(Math.hypot(Wd/2,Ht)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };

    /* las DOS ventanas de la AI, en una sola vista */
    aseg('aivol'); await esp(300);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(180);
    await trazar(tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(280);
    try { _vCon(_vistaA, () => medAivVentana('a2c')); } catch (e) {}
    await esp(180);
    await trazar(tri(150, 180)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(400);

    /* ── 3b: el area del MISMO trazo ──────────────────────────────────────────────────── */
    const u4 = _aivUbicar('a4c'), u2 = _aivUbicar('a2c');
    R.area = {
      a4c: (u4 ? _aivAreaCm2(u4.t) : null),
      a2c: (u2 ? _aivAreaCm2(u2.t) : null),
      /* el que se aporta es el de la A4C */
      aporta: _aivAreaDeA4C(),
      /* el MISMO dueño del area: se compara contra `_medAreaCm2` sobre los mismos puntos */
      porElDueno: (function () { if (!u4) return null;
        const mm = u4.t.cmPorPx * 10;
        return _medAreaCm2(u4.t.pts, { mmPorPx: mm, mmPorPxY: mm }); })(),
      /* la linea del panel lo DICE */
      lineaPanel: (function () { const t = lim(txt(g(pA + 'cine-med-barra')));
        const i = t.indexOf('El mismo trazo'); return i < 0 ? null : t.slice(i, i + 130); })(),
      /* y el campo del informe sigue VACIO: no se escribe sola */
      campoAiArea: (function () { const e = g('ai_area'); return e ? e.value : null; })()
    };
    /* la fila del area, con la herramienta Area, y su circulo ROJO */
    aseg('area'); await esp(360);
    R.filaArea = { filas: filasArea(),
      circ: Array.prototype.map.call(document.querySelectorAll('[data-med-circ="area.ai"]'),
        b => b.getAttribute('aria-pressed')),
      campoAiArea: (function () { const e = g('ai_area'); return e ? e.value : null; })() };
    /* el aporte NO pisa un area trazada a mano */
    try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(200);
    await trazar(tri(120, 140)); await esp(300);
    R.noPisa = { filas: filasArea().filter(f => /de AI/.test(f)),
      trazadaAMano: (function () { let v2 = null;
        (_medAreas || []).forEach(a => { if (a && a.est === 'ai' && a.cm2 != null) v2 = a.cm2; });
        return v2; })(),
      aporte: _aivAreaDeA4C() };

    /* ── 3a: el tacho ─────────────────────────────────────────────────────────────────── */
    aseg('aivol'); await esp(360);
    R.tacho = {
      /* uno por fila de ventana, y NINGUNO en la del biplano */
      botones: Array.prototype.map.call(document.querySelectorAll('[data-aiv-borrar]'),
        b => ({ k: b.getAttribute('data-aiv-borrar'), aria: b.getAttribute('aria-label'),
                caja: (function () { const r = b.getBoundingClientRect();
                  return Math.round(r.width) + 'x' + Math.round(r.height); })() })),
      filas: filasAiv(),
      enBiplano: (function () { let n = 0;
        document.querySelectorAll('#cine-aiv-uni tbody tr').forEach(tr => {
          if (/Biplano/.test(txt(tr)) && tr.querySelector('[data-aiv-borrar]')) n++; });
        return n; })(),
      /* los botones actuales quedan */
      listo: !!document.querySelector('[data-aiv-listo]'),
      rehacer: !!document.querySelector('[data-aiv-rehacer]'),
      vent: Array.prototype.map.call(document.querySelectorAll('[data-aiv-vent]'), b => lim(txt(b)))
    };
    /* se carga la A4C al informe por el circulo, y despues se borra con el tacho */
    const c4 = document.querySelector('[data-med-circ="aiv.a4c"]');
    if (c4) { c4.click(); await esp(420); }
    R.trasCargar = { campo: (function () { const e = g('ai_vol'); return e ? e.value : null; })(),
      circ: (function () { const b = document.querySelector('[data-med-circ="aiv.a4c"]');
        return b ? b.getAttribute('aria-pressed') : null; })() };
    /* CANCELAR no borra nada */
    const t4 = document.querySelector('[data-aiv-borrar="a4c"]');
    if (t4) t4.click();
    R.cancelar = await contestar(false);
    await esp(300);
    R.trasCancelar = { filas: filasAiv(),
      campo: (function () { const e = g('ai_vol'); return e ? e.value : null; })(),
      trazoA4C: !!_aivUbicar('a4c') };
    /* y aceptar SI borra las dos cosas */
    const t4b = document.querySelector('[data-aiv-borrar="a4c"]');
    if (t4b) t4b.click();
    R.aceptar = await contestar(true);
    await esp(420);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(300);
    R.trasBorrar = { filas: filasAiv(),
      campo: (function () { const e = g('ai_vol'); return e ? e.value : null; })(),
      trazoA4C: !!_aivUbicar('a4c'), trazoA2C: !!_aivUbicar('a2c') };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
