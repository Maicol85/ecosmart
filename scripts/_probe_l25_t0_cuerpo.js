/* TAREA 0 del lote 25 — el estado de HOY. SOLO LEE. Nada de esto escribe un campo del informe.
   Mide: (1e) el ancho real de la columna con una y con dos vistas; (1c) de quien es cada fila;
   (T2) la tabla vacia del Area y que se ve con otra herramienta; (T4) el selector de PVC;
   (T5) cada fila con decimales, lo que MUESTRA contra lo que GUARDA. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const txt = n => (n ? String(n.textContent || '') : '');
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const W = n => { const e = g(n); if (!e) return null; const r = e.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) }; };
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
    await esp(140);

    /* ── la app: la funcion de la PmAD y su corte, para el reporte de la TAREA 4 ───────── */
    R.app = {
      pmadEstimar: typeof pmadEstimar === 'function',
      corteVCI: (typeof VCI_DIAM_DILATADA_MIN !== 'undefined') ? VCI_DIAM_DILATADA_MIN : null,
      /* los cuatro valores que la app asigna, por si la orden los supone distintos */
      v: (typeof pmadEstimar === 'function')
        ? [[20,'>50'],[20,'<50'],[25,'>50'],[25,'<50']].map(p => {
            const r2 = pmadEstimar(p[0], p[1]); return (r2 ? r2.pmad : null); })
        : null,
      pvcCampoReadonly: !!(g('hemo_pvc') && g('hemo_pvc').readOnly),
      aiAreaRot: (function () { const e = g('ai_area');
        const l = e && e.closest('.fg') ? e.closest('.fg').querySelector('label') : null;
        return l ? lim(txt(l)) : null; })()
    };

    /* ── UNA SOLA VISTA ────────────────────────────────────────────────────────────────── */
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);

    const aseg = (pfx, h) => { try { _vCon(_vTodas().filter(V => V.pfx === pfx)[0] || _V,
      () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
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

    /* (1e) EL ANCHO REAL, con una vista, ANTES de disenar nada */
    R.unaVista = {
      col: W(pA + 'cine-col'), slot: W(pA + 'cine-der-slot'),
      modal: W('cine-modal'), lienzo: W(pA + 'cine-lienzo'),
      colVisible: vis(g(pA + 'cine-col'))
    };

    /* (T2) LA TABLA DEL AREA: cuantas filas ANTES de medir una sola area */
    aseg(pA, 'area'); await esp(320);
    const tablaAreas = (function () {
      const ts = [];
      document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => { if (vis(t)) ts.push(t); });
      return ts;
    })();
    R.areaSinMedir = {
      tablas: tablaAreas.length,
      filas: tablaAreas.map(t => Array.prototype.map.call(t.querySelectorAll('tbody tr'),
        tr => lim(txt(tr)).slice(0, 72))),
      /* y el panel de Simpson con la herramienta Area: `_SIMP_UNI_HERRS.area = 1` */
      simpUniVisible: vis(g('cine-simp-uni')),
      aivUniVisible: vis(g('cine-aiv-uni')),
      simpUniTxt: lim(txt(g('cine-simp-uni'))).slice(0, 90)
    };

    /* una area medida, para ver la fila y su circulo */
    try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
    await esp(200);
    await trazarEn(pA, tri(170, 200));
    await esp(260);
    R.areaUnaMedida = {
      nAreas: (_medAreas || []).length,
      filas: (function () { const o = [];
        document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => { if (!vis(t)) return;
          Array.prototype.forEach.call(t.querySelectorAll('tbody tr'), tr => o.push(lim(txt(tr)).slice(0,72))); });
        return o; })()
    };

    /* (T2) y lo que SIGUE VISIBLE al cambiar de herramienta */
    aseg(pA, 'dist'); await esp(340);
    R.trasCambiarHerr = {
      herr: _medHerr,
      simpUniVisible: vis(g('cine-simp-uni')),
      aivUniVisible: vis(g('cine-aiv-uni')),
      d2Visible: vis(g('d2-cajon')),
      /* el area de la AI que la orden dice que "sigue apareciendo" */
      areaAIenPantalla: (function () { let n = 0;
        document.querySelectorAll('#cine-ov td,#cine-ov div,#cine-ov span').forEach(d => {
          if (!vis(d) || d.children.length) return;
          if (/[Áá]rea de AI|[Áá]rea AI/.test(txt(d))) n++; });
        return n; })(),
      textoPanel: lim(txt(g(pA + 'cine-med-barra'))).slice(0, 160)
    };

    /* (T5) LAS FILAS CON DECIMALES: lo que MUESTRA contra lo que el circulo GUARDA.
       Se recorren los DOS cajones por su dueño unico y se compara el texto de la celda del valor
       con `_medCircValDe`, que es de donde el circulo saca el numero que escribe. */
    const sembrarDop = () => {
      try {
        const E = _dopEstado();
        E.tri.vmaxIt = 3.17;  E.tri.vciDiam = 19.4;  E.tri.vciCol = '>50';
        E.ao.vmaxAo = 4.26;   E.ao.diam = 21.47;     E.ao.vtiTsvi = 22.43;  E.ao.vtiAo = 94.27;
        E.mit.ondaE = 86.4;   E.mit.ondaA = 54.3;    E.mit.vtiVmCw = 134.6;
        E.pul.vmaxEp = 1.14;  E.pul.diamTsvd = 18.63;
      } catch (e) {}
      try { const D = _d2Estado();
        D.vd.tapse = 15.96; D.vd.basal = 38.42; D.vi.ddvi = 49.63; D.ao.diam = 21.47;
      } catch (e) {}
    };
    sembrarDop();
    try { _dopRender(); _d2Render(); } catch (e) {}
    await esp(300);
    const decimales = [];
    const _revisar = (filas, etiq) => {
      (filas || []).forEach(f => {
        const campo = f[3] || f[9] || null;
        if (!campo) return;
        const mostrado = f[1];
        if (mostrado == null) return;
        let guardado = null;
        try { guardado = _medCircValDe(campo); } catch (e) { guardado = 'ERR'; }
        const par = (function () { try { return _medAppCampo(campo) || null; } catch (e) { return null; } })();
        const m = Number(mostrado), gu = Number(guardado);
        const difiere = (guardado != null && isFinite(m) && isFinite(gu) && Math.abs(m - gu) > 1e-9);
        decimales.push({ grupo: etiq, rot: String(f[0]).slice(0, 34), campo: campo,
          muestra: String(mostrado), guarda: (guardado == null ? null : gu), par: par,
          dec: (String(mostrado).split('.')[1] || '').length, difiere: difiere });
      });
    };
    try { ['ao','mit','tri','pul'].forEach(m => _revisar(_dopFilas(m), 'dop.' + m)); } catch (e) {}
    try { ['vi','vd','ao','ai','ad'].forEach(m => _revisar(_d2Filas(m), 'd2.' + m)); } catch (e) {}
    R.decimales = decimales;
    R.decimalesQueDifieren = decimales.filter(d => d.difiere);
    R.nDifieren = R.decimalesQueDifieren.length;

    /* (T4) EL SELECTOR DE PVC y la PSAP de hoy */
    try { _vCon(_vistaA, () => dopModo('tri')); } catch (e) {}
    await esp(300);
    R.pvc = {
      botones: Array.prototype.map.call(document.querySelectorAll('[data-dop-pvc]'),
        b => ({ v: b.getAttribute('data-dop-pvc'), txt: lim(txt(b)), act: /btn-primary/.test(b.className) })),
      vciColBotones: Array.prototype.map.call(document.querySelectorAll('[data-dop-vcicol]'),
        b => ({ v: b.getAttribute('data-dop-vcicol'), txt: lim(txt(b)), act: /btn-primary/.test(b.className) })),
      estadoPvc: (function () { try { return _dopEstado().tri.pvc; } catch (e) { return null; } })(),
      psapVisor: (function () { try { return _dopDerivados().psap; } catch (e) { return null; } })(),
      /* la PmAD que la app estimaria con los MISMOS insumos del visor */
      pmadDeLaApp: (function () { try { const E = _dopEstado();
        const r2 = pmadEstimar(E.tri.vciDiam, E.tri.vciCol); return r2 ? r2.pmad : null; } catch (e) { return null; } })(),
      /* y lo que el campo del informe tiene ahora */
      pmadCampo: (function () { try { return (typeof v === 'function') ? v('pmad') : null; } catch (e) { return null; } })(),
      filaPSAP: (function () { let s = null;
        document.querySelectorAll('#cine-ov td').forEach(d => { if (/PSAP/.test(txt(d))) s = lim(txt(d.parentElement)).slice(0,80); });
        return s; })()
    };

    /* (1f) LOS TEXTOS que dicen "mas abajo" */
    R.textosMasAbajo = (function () { const o = [];
      document.querySelectorAll('#cine-ov div,#cine-ov span,#cine-ov td').forEach(d => {
        if (d.children.length) return;
        const t = txt(d); if (/m[áa]s abajo/i.test(t)) o.push(lim(t).slice(0, 150)); });
      return o; })();

    /* ── DOS VISTAS ────────────────────────────────────────────────────────────────────── */
    const UU = 'estudio-l25t0';
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const reg = { id:'c-l25t0', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg];
    window._cineLoopDeDisco = async () => mk('A2C-fix');
    CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(140);
    await imgRestaurar(UU);
    await esp(200);
    const pr = vistaBAbrir();
    await esp(640);
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(860); }
    try { await pr; } catch (e) {}
    await esp(420);
    try { const c = g('cine-paneles');
      if (c) { c.style.setProperty('flex-direction','row','important');
        Array.prototype.forEach.call(c.children, x => x.style.setProperty('display','flex','important')); } } catch (e) {}
    try { _vSlotSync(); } catch (e) {}
    await esp(400);
    R.dosVistas = !!_vistaB;
    if (!_vistaB) { R.ABORTA = 'sin vista B'; return R; }
    const pB = _vistaB.pfx;

    /* (1e) EL ANCHO REAL con DOS vistas — el que de verdad acota el diseño */
    R.dosVistasAnchos = {
      colA: W(pA + 'cine-col'), colB: W(pB + 'cine-col'),
      slotA: W(pA + 'cine-der-slot'), slotB: W(pB + 'cine-der-slot'),
      modal: W('cine-modal'),
      /* y el ancho de la tabla del medio, que es la que se quiere mudar a la columna */
      tablaMedio: W('cine-simp-uni')
    };

    /* (1c) DE QUIEN ES CADA FILA. Se traza A4C en la vista A y A2C en la B, se DECLARA la
       ventana al reves de lo que la orden describe para ver si la fila sigue a la vista. */
    aseg(pA, 'simpson'); await esp(240);
    try { _vCon(_vistaA, () => medSimpsonUniVentana('a2c')); } catch (e) {}
    await esp(200);
    await trazarEn(pA, tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pA, tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(260);
    aseg(pB, 'simpson'); await esp(240);
    try { _vCon(_vistaB, () => medSimpsonUniVentana('a4c')); } catch (e) {}
    await esp(200);
    await trazarEn(pB, tri(140, 185)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(200);
    await trazarEn(pB, tri(100, 165)); _vCon(_vistaB, () => medSimpsonConfirmar()); await esp(320);
    try { _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(420);

    const Fv = _simpFilasVivas();
    R.filasSimpson = Fv.map(f => ({ rot:f.rot, k:f.k||null, pfx:(f.pfx===''?'(A)':f.pfx), mono:f.mono,
      fevi:+f.m.fevi.toFixed(1) }));
    R.ventanasDeclaradas = { A: (_vistaA.simp && _vistaA.simp.nombres) || null,
                             B: (_vistaB.simp && _vistaB.simp.nombres) || null };
    const fA = g(pA + 'cine-simp-fila'), fB = g(pB + 'cine-simp-fila');
    R.filaPorVista = {
      A: { existe: !!fA, txt: lim(txt(fA)).slice(0, 110) },
      B: { existe: !!fB, txt: lim(txt(fB)).slice(0, 110) }
    };
    /* el DENOMINADOR: cuantas tablas y cuantas veces el biplano */
    let nt = 0; document.querySelectorAll('#cine-ov table').forEach(t => { if (vis(t)) nt++; });
    R.tablasVisiblesDosVistas = nt;
    R.simpUniPadre = (g('cine-simp-uni') && g('cine-simp-uni').parentElement) ? g('cine-simp-uni').parentElement.id : null;
    R.bipPadre = (g('cine-biplano') && g('cine-biplano').parentElement) ? g('cine-biplano').parentElement.id : null;
    R.botonesEnTablaMedio = Array.prototype.map.call(
      document.querySelectorAll('#cine-simp-uni [data-simpu]'), b => lim(txt(b)).slice(0, 26));
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
