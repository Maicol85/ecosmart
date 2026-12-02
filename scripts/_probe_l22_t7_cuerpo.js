/* Lote 22 — la verificacion que la TAREA 1 pide por escrito:
   (5) que el informe y el PDF sigan tomando la FEVI correcta con mono y con bi;
   (2) como queda la pantalla en tamanio normal, en pantalla completa y en una vista chica. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const txt = n => (n ? String(n.textContent || '') : '');
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true }));
      e.dispatchEvent(new Event('change', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(280);
    sv('peso','70'); sv('talla','170');
    sv('nombre','Paciente de prueba'); sv('edad','60'); sv('sexo','Masculino');
    await esp(160);
    _cineAbrir([mk('A4C-fix')]);
    await esp(430);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    const cv = g(pA + 'cine-med');
    const trazar = async (pts) => {
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true})); await esp(180);
    };
    const tri = (W, H) => { const p=[],cx=300,yb=235,x0=cx-W/2,x1=cx+W/2,ya=yb-H,paso=12;
      const n1=Math.ceil(Math.hypot(W/2,H)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };
    if (_medHerr !== 'simpson') medHerramienta('simpson');
    await esp(240);
    await trazar(tri(160, 190)); medSimpsonConfirmar(); await esp(300);
    await trazar(tri(120, 150)); medSimpsonConfirmar(); await esp(360);
    /* la SEGUNDA ventana, dentro de la MISMA vista: alcanza para tener biplano sin abrir la vista B */
    try { medSimpsonSegundaVista(); } catch (e) {}
    await esp(320);
    await trazar(tri(150, 180)); medSimpsonConfirmar(); await esp(300);
    await trazar(tri(110, 140)); medSimpsonConfirmar(); await esp(360);
    try { _simpUniPintar(); _simpFilaVistaSync(); } catch (e) {}
    await esp(320);

    /* ── (2) LA PANTALLA: tamanio normal, pantalla completa y angosta ── */
    const foto = () => {
      const ov = g('cine-ov'), uni = g('cine-simp-uni'), fil = g(pA + 'cine-simp-fila');
      let nt = 0; document.querySelectorAll('#cine-ov table').forEach(t => { if (vis(t)) nt++; });
      return {
        ancho: window.innerWidth,
        clases: ov ? String(ov.className || '').trim() : null,
        tablaPadre: (uni && uni.parentElement) ? (uni.parentElement.id || uni.parentElement.tagName) : null,
        tablaVisible: vis(uni), tablasVisibles: nt,
        tablaCaja: uni ? [Math.round(uni.getBoundingClientRect().width), Math.round(uni.getBoundingClientRect().height)] : null,
        filaVisible: vis(fil),
        filaCaja: fil ? [Math.round(fil.getBoundingClientRect().width), Math.round(fil.getBoundingClientRect().height)] : null,
        circTabla: uni ? uni.querySelectorAll('[data-simp-circ]').length : 0,
        circFila: fil ? fil.querySelectorAll('[data-simp-circ]').length : 0,
        espejos: document.querySelectorAll('[data-med-res-esp]').length,
        scrollX: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    };
    R.normal = foto();
    try { const ov = g('cine-ov'); if (ov) ov.classList.add('cine-max'); } catch (e) {}
    try { cineFsSync(); _vSlotSync(); _simpFilaVistaSync(); } catch (e) {}
    await esp(380);
    R.maximizado = foto();
    try { const ov = g('cine-ov'); if (ov) ov.classList.remove('cine-max'); } catch (e) {}
    try { cineFsSync(); _vSlotSync(); _simpFilaVistaSync(); } catch (e) {}
    await esp(320);
    R.vuelta = foto();

    /* ── (5) EL PAPEL: con el MONOPLANO y con el BIPLANO ── */
    const F = _simpFilasVivas();
    const mono = F.filter(x => x.mono)[0], bi = F.filter(x => !x.mono)[0];
    R.filas = F.map(f => ({ rot:f.rot, mono:!!f.mono,
      fevi: (f.m && f.m.fevi != null) ? +f.m.fevi.toFixed(1) : null }));
    const papel = async (etq) => {
      let inf = '', pdfN = null, pdfT = '';
      try { generarInforme(); } catch (e) {}
      inf = String((g('informe_texto') || {}).value || '');
      try {
        const J = window.jspdf && window.jspdf.jsPDF;
        if (J) {
          const txs = [];
          const P = J.prototype, to = P.text;
          P.text = function (t) { try { txs.push(String(t)); } catch (x) {} return to.apply(this, arguments); };
          try { await generarPDFReal({}); } catch (e) {}
          await esp(400);
          P.text = to;
          pdfN = txs.length; pdfT = txs.join(' ⏐ ');
        }
      } catch (e) {}
      const re = /FEVI[^.\n]{0,40}/g; const hit = inf.match(re);
      return { etq: etq,
        met: String((g('fevi_met') || {}).value || ''),
        campos: { vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value, fevi:(g('fevi')||{}).value },
        infFEVI: hit ? hit.slice(0, 3) : [],
        pdfOps: pdfN,
        pdfFEVI: (pdfT.match(/FEVI[^⏐]{0,34}/g) || []).slice(0, 3),
        pdfMet: pdfT.indexOf('Simpson monoplano') >= 0 ? 'monoplano'
              : (pdfT.indexOf('Simpson biplano') >= 0 ? 'biplano' : 'no lo nombra') };
    };
    /* el BIPLANO */
    if (bi) {
      const bb = g('cine-simp-uni').querySelector('[data-simp-circ="bi"]');
      if (bb) { bb.click(); await esp(620); }
      R.papelBi = await papel('biplano');
      R.papelBi.filaFevi = bi.m ? +bi.m.fevi.toFixed(1) : null;
    }
    /* el MONOPLANO: se contesta SI a la pregunta */
    if (mono) {
      const po = window.preguntaProp;
      window.preguntaProp = () => Promise.resolve(true);
      const bm = g('cine-simp-uni').querySelector('[data-simp-circ="' + (mono.k||'') + '"]');
      if (bm) { bm.click(); await esp(680); }
      window.preguntaProp = po;
      R.papelMono = await papel('monoplano');
      R.papelMono.filaFevi = mono.m ? +mono.m.fevi.toFixed(1) : null;
    }
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 320); }
  return R;
})()
