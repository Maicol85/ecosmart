/* Lote 26 - TAREA 3: con dos vistas, la fila del area de la AI y su texto salen SOLO en la
   columna de la vista donde se trazo (la A4C). Con una vista, siguen saliendo. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const barra = pfx => lim(txt(g(pfx + 'cine-med-barra')));
  const valAI = b => { const m = b.match(/rea de AI\s*([0-9]+[.,][0-9]+)/); return m ? m[1] : null; };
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
    const aseg = (V, h) => { try { _vCon(V, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const trazarEn = async (pfx, pts) => {
      const cv = g(pfx + 'cine-med'); if (!cv) return false;
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(170); return true;
    };
    const tri = (Wd, Ht) => { const p=[],cx=300,yb=235,x0=cx-Wd/2,x1=cx+Wd/2,ya=yb-Ht,paso=12;
      const n1=Math.ceil(Math.hypot(Wd/2,Ht)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };

    /* ══ UNA VISTA: el trazo A4C en la vista A ══ */
    aseg(_vistaA, 'aivol'); await esp(280);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(170);
    await trazarEn(pA, tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(320);
    const bA0 = barra(pA);
    R.unaVista = { textoMismoTrazo: /El mismo trazo/.test(bA0) };
    aseg(_vistaA, 'area'); await esp(340);
    const bA1 = barra(pA);
    R.unaVista.filaAreaAI = /rea de AI/.test(bA1);
    R.unaVista.valor = valAI(bA1);
    R.unaVista.aporte = _aivAreaDeA4C();
    R.unaVista.porElDueno = _medAreaDeEst('ai', pA);

    /* ══ DOS VISTAS ══ */
    const UU = 'estudio-l26t3';
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const reg = { id:'c-l26t3', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140);
    await imgRestaurar(UU); await esp(200);
    const pr = vistaBAbrir(); await esp(640);
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(860); }
    try { await pr; } catch (e) {}
    await esp(460);
    R.dosVistas = !!_vistaB;
    if (!_vistaB) { R.ABORTA = 'sin vista B'; return R; }
    const pB = _vistaB.pfx;
    /* la A2C se traza en la vista B: asi cada vista tiene UNA ventana */
    aseg(_vistaB, 'aivol'); await esp(280);
    try { _vCon(_vistaB, () => medAivVentana('a2c')); } catch (e) {}
    await esp(170);
    await trazarEn(pB, tri(150, 180)); _vCon(_vistaB, () => medAivConfirmar()); await esp(320);
    try { _aivUniPintar(); _vSlotSync(); } catch (e) {}
    await esp(380);
    R.quienTieneA4C = (function () { const u = _aivUbicar('a4c');
      return u && u.V ? (u.V.pfx === pA ? 'A' : 'B') : null; })();
    R.quienTieneA2C = (function () { const u = _aivUbicar('a2c');
      return u && u.V ? (u.V.pfx === pA ? 'A' : 'B') : null; })();
    /* las DOS en Volumen AI: el texto sale solo en la columna del trazo A4C */
    aseg(_vistaA, 'aivol'); aseg(_vistaB, 'aivol'); await esp(460);
    R.textoAivol = { enA: /El mismo trazo/.test(barra(pA)), enB: /El mismo trazo/.test(barra(pB)),
      cuantas: (function () { let n = 0;
        document.querySelectorAll('[id$="cine-med-barra"]').forEach(b2 => {
          if (/El mismo trazo/.test(lim(txt(b2)))) n++; }); return n; })() };
    /* las DOS en Area: la fila sale solo en la columna del trazo A4C */
    aseg(_vistaA, 'area'); aseg(_vistaB, 'area'); await esp(460);
    const bA = barra(pA), bB = barra(pB);
    R.filaArea = { enA: /rea de AI/.test(bA), enB: /rea de AI/.test(bB),
      valorA: valAI(bA), valorB: valAI(bB),
      duenoConA: _medAreaDeEst('ai', pA), duenoConB: _medAreaDeEst('ai', pB),
      duenoSinPfx: _medAreaDeEst('ai') };
    /* el CIRCULO sigue encontrando el valor desde donde se toque */
    R.circulo = { botones: document.querySelectorAll('[data-med-circ="area.ai"]').length,
      valDe: _medCircValDe('area.ai'),
      caso: (function () { try { return _medCircEstado('area.ai', _medCircValDe('area.ai')).caso; }
        catch (e) { return 'ERR'; } })() };
    const cb = document.querySelector('[data-med-circ="area.ai"]');
    if (cb) { cb.click(); await esp(460); }
    R.trasClic = { campo: (g('ai_area')||{}).value,
      aria: (function () { const b = document.querySelector('[data-med-circ="area.ai"]');
        return b ? b.getAttribute('aria-pressed') : 'SIN'; })() };
    /* CONTROL NEGATIVO: un area trazada A MANO en la vista B SI sale en la columna de la B */
    try { _vCon(_vistaB, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(180);
    await trazarEn(pB, tri(120, 140)); await esp(400);
    const bB2 = barra(pB), bA2 = barra(pA);
    R.controlNeg = { enB: /rea de AI/.test(bB2), valorB: valAI(bB2),
      enA: /rea de AI/.test(bA2), valorA: valAI(bA2) };
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.PILA = String(e && e.stack||'').slice(0,300); }
  return R;
})()
