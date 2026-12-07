/* Lote 26 - TAREA 0: el estado de HOY de las tareas 1, 2 y 3. SOLO LEE (salvo el clic real del
   circulo, que es lo que la TAREA 1 manda ejercer). */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const padre = id => { const n = g(id); return (n && n.parentElement) ? n.parentElement.id : null; };
  /* las filas de una tabla visible cuyo texto empareja */
  const filasDe = (sel, re) => { const o = [];
    document.querySelectorAll(sel).forEach(t => { if (!vis(t)) return;
      Array.prototype.forEach.call(t.querySelectorAll('tbody tr'), tr => {
        const r0 = lim(txt(tr)); if (!re || re.test(r0)) o.push(r0.slice(0, 60)); }); });
    return o; };
  const barraDe = pfx => lim(txt(g(pfx + 'cine-med-barra')));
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
    const aseg = (pfx, h) => { try { const V = (pfx === pA) ? _vistaA : _vistaB;
      _vCon(V, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const trazarEn = async (pfx, pts) => {
      const cv = g(pfx + 'cine-med'); if (!cv) return false;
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

    /* ══ la escena: Simpson de una ventana, volumen AI de DOS, y un area de AD trazada ══ */
    aseg(pA, 'simpson'); await esp(260);
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
    await esp(180);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(190);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(300);
    aseg(pA, 'aivol'); await esp(280);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(180);
    await trazarEn(pA, tri(175, 200)); _vCon(_vistaA, () => medAivConfirmar()); await esp(260);
    try { _vCon(_vistaA, () => medAivVentana('a2c')); } catch (e) {}
    await esp(180);
    await trazarEn(pA, tri(150, 180)); _vCon(_vistaA, () => medAivConfirmar()); await esp(300);
    aseg(pA, 'area'); await esp(260);
    try { _vCon(_vistaA, () => medAreaEstructura('ad')); } catch (e) {}
    await esp(180);
    await trazarEn(pA, tri(130, 150)); await esp(300);
    try { _simpUniPintar(); _aivUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);
    R.escena = { trazoA4C: !!_aivUbicar('a4c'), trazoA2C: !!_aivUbicar('a2c'),
      simpNombres: (_vistaA.simp && _vistaA.simp.nombres) || null,
      areasTrazadas: (_medAreas || []).map(a => (a && a.est) + ':' + (a && a.cm2 != null ? a.cm2.toFixed(2) : '-')) };

    /* ══ TAREA 2 - LA MATRIZ: que se ve con cada herramienta, con UNA vista ══════════════ */
    const medirMatriz = async (pfx) => {
      const o = {};
      for (const h of ['dist','area','aivol','simpson']) {
        aseg(pfx, h); await esp(380);
        try { _simpUniPintar(); _aivUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
        await esp(300);
        const b = barraDe(pfx);
        o[h] = {
          panelSimpson: vis(g('cine-simp-uni')),
          biplano: vis(g('cine-biplano')),
          panelAI: vis(g('cine-aiv-uni')),
          filaSimpA: vis(g(pA + 'cine-simp-fila')),
          filaAivA: vis(g(pA + 'cine-aiv-fila')),
          filaSimpB: _vistaB ? vis(g(_vistaB.pfx + 'cine-simp-fila')) : null,
          filaAivB: _vistaB ? vis(g(_vistaB.pfx + 'cine-aiv-fila')) : null,
          tablaAreasEnBarra: /rea de A|rea VD/.test(b),
          filasVolAI: filasDe('#cine-aiv-uni table', /Vol AI|Biplano/),
          filasSimp: filasDe('#cine-simp-uni table', /FEVI|VFD/)
        };
      }
      return o;
    };
    R.matriz1v = await medirMatriz(pA);

    /* ══ TAREA 1 - EL CIRCULO DEL AREA DE LA AI, CON CLIC REAL ══════════════════════════ */
    aseg(pA, 'area'); await esp(380);
    R.t1 = {
      aporte: (typeof _aivAreaDeA4C === 'function') ? _aivAreaDeA4C() : null,
      valDeCirculo: (typeof _medCircValDe === 'function') ? _medCircValDe('area.ai') : 'SIN_FUNCION',
      estado: (function () { try { return _medCircEstado('area.ai', _medCircValDe('area.ai')); }
        catch (e) { return 'ERR:' + e.message; } })(),
      filaVisible: filasDe('#cine-ov table.med-tabla', /de AI/),
      campoAntes: (function () { const e = g('ai_area'); return e ? e.value : null; })(),
      ariaAntes: (function () { const b = document.querySelector('[data-med-circ="area.ai"]');
        return b ? b.getAttribute('aria-pressed') : 'SIN_BOTON'; })()
    };
    /* el GESTO REAL: clic sobre el circulo */
    const cAI = document.querySelector('[data-med-circ="area.ai"]');
    if (cAI) { cAI.click(); await esp(520); }
    R.t1.trasClic = {
      campo: (function () { const e = g('ai_area'); return e ? e.value : null; })(),
      aria: (function () { const b = document.querySelector('[data-med-circ="area.ai"]');
        return b ? b.getAttribute('aria-pressed') : 'SIN_BOTON'; })(),
      /* el cartel o el toast que salio */
      avisos: Array.prototype.map.call(document.querySelectorAll('.toast, [data-borr-conf], #cine-aviso'),
        n => lim(txt(n)).slice(0, 180)).filter(s => s.length)
    };
    /* el voto de la IM: el cociente jet/AI y el grado, antes y despues */
    R.t1.im = { grado: (function () { const e = g('im_grado'); return e ? e.value : null; })(),
      aiArea: (function () { const e = g('ai_area'); return e ? e.value : null; })() };

    /* ══ DOS VISTAS: la matriz otra vez, y la TAREA 3 ════════════════════════════════════ */
    const UU = 'estudio-l26t0';
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const reg = { id:'c-l26t0', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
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
    if (_vistaB) {
      const pB = _vistaB.pfx;
      R.unicaConDos = (typeof _medResVistaUnica === 'function') ? !!_medResVistaUnica() : null;
      R.anchoVentana = window.innerWidth;
      R.matriz2v = await medirMatriz(pA);
      /* TAREA 3: con dos vistas y la herramienta Area en las DOS, donde sale la fila del area */
      aseg(pA, 'area'); aseg(pB, 'area'); await esp(460);
      try { _simpUniPintar(); _aivUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
      await esp(360);
      const bA = barraDe(pA), bB = barraDe(pB);
      const quienTieneA4C = (function () { const u = _aivUbicar('a4c');
        return u && u.V ? (u.V.pfx === pA ? 'A' : 'B') : null; })();
      R.t3 = {
        quienTieneA4C: quienTieneA4C,
        filaAreaAI_enA: /rea de AI/.test(bA), filaAreaAI_enB: /rea de AI/.test(bB),
        textoMismoTrazo_enA: /El mismo trazo/.test(bA), textoMismoTrazo_enB: /El mismo trazo/.test(bB),
        frasesMismoTrazo: (function () { let n = 0;
          document.querySelectorAll('[id$="cine-med-barra"]').forEach(b2 => {
            if (/El mismo trazo/.test(lim(txt(b2)))) n++; }); return n; })(),
        valorEnA: (function () { const m = bA.match(/rea de AI\s*([0-9.,]+)/); return m ? m[1] : null; })(),
        valorEnB: (function () { const m = bB.match(/rea de AI\s*([0-9.,]+)/); return m ? m[1] : null; })()
      };
    }
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 400); R.PILA = String(e && e.stack || '').slice(0, 400); }
  return R;
})()
