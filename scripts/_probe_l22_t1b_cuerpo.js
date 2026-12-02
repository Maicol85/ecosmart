(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const txt = n => (n ? String(n.textContent || '') : '');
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
    _cineAbrir([mk('A4C-fix')]);
    await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(280);
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    const trazarEn = async pts => {
      const cv = g(pA + 'cine-med'); if (!cv) return false;
      const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
      for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(170); return true;
    };
    const tri = (W, H) => { const p=[],cx=300,yb=235,x0=cx-W/2,x1=cx+W/2,ya=yb-H,paso=12;
      const n1=Math.ceil(Math.hypot(W/2,H)/paso);
      for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
      for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
      return p; };

    /* ===== PUNTO 6 — UNA SOLA VISTA ===== */
    aseg('simpson'); await esp(220);
    /* solo la diastole: PARCIAL, sin biplano */
    await trazarEn(tri(150, 190)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(260);
    try { _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(300);
    R.p6_parcial = { filas:_simpFilasVivas().length, parciales:_simpFilasParciales().length,
      circ: document.querySelectorAll('#cine-ov [data-simp-circ]').length,
      filaPanel: txt(g(pA+'cine-simp-fila')).replace(/\s+/g,' ').trim().slice(0,90) };
    /* la sistole: ya hay fila, y NO hay biplano con una sola ventana */
    await trazarEn(tri(110, 170)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(300);
    try { _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(320);
    const F1 = _simpFilasVivas();
    R.p6_unaVista = { nFilas:F1.length, rots:F1.map(f=>f.rot), hayBiplano:F1.some(f=>!f.mono),
      circ: Array.prototype.map.call(document.querySelectorAll('#cine-ov [data-simp-circ]'), b=>b.getAttribute('data-simp-circ')),
      bipPanelVisible: !!(g('cine-biplano') && g('cine-biplano').style.display !== 'none' && String(g('cine-biplano').innerHTML||'').trim()),
      filaPanel: txt(g(pA+'cine-simp-fila')).replace(/\s+/g,' ').trim().slice(0,90) };

    /* ===== PUNTO 4 — EL INFORME Y EL PDF CON MONOPLANO ===== */
    const bA4 = document.querySelector('#cine-simp-uni [data-simp-circ="a4c"]');
    R.p4_circA4Cexiste = !!bA4;
    if (bA4) { bA4.click(); await esp(520); }
    R.p4_mono = { fevi:(g('fevi')||{}).value, met:(g('fevi_met')||{}).value,
                  vdfvi:(g('vdfvi')||{}).value, vsfvi:(g('vsfvi')||{}).value };
    try { if (typeof generarInforme === 'function') generarInforme();
          else if (typeof regenerarInforme === 'function') regenerarInforme(); } catch (e) { R.p4_errInf = String(e&&e.message||e).slice(0,120); }
    await esp(420);
    const inf1 = String((g('informe_texto')||{}).value || '');
    R.p4_infMono = { largo:inf1.length,
      diceMono: inf1.indexOf('Simpson monoplano') >= 0,
      diceBi: inf1.indexOf('Simpson biplano') >= 0,
      tramo: (function(){ const i=inf1.indexOf('FEVI'); return i<0?'':inf1.slice(Math.max(0,i-40),i+90).replace(/\s+/g,' '); })() };

    /* ===== PUNTO 7 — REMEDIR: la fila se actualiza y no se acumula ===== */
    _vCon(_vistaA, () => { if (typeof medSimpsonRehacer === 'function') medSimpsonRehacer('d'); });
    await esp(300);
    aseg('simpson'); await esp(200);
    await trazarEn(tri(170, 200)); _vCon(_vistaA, () => medSimpsonConfirmar()); await esp(320);
    try { _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
    await esp(340);
    const F2 = _simpFilasVivas();
    R.p7 = { nFilas:F2.length, rots:F2.map(f=>f.rot),
      vfdNuevo: F2[0] ? +F2[0].m.vfd.toFixed(1) : null,
      vfdViejo: R.p6_unaVista ? null : null,
      circ: document.querySelectorAll('#cine-ov [data-simp-circ]').length,
      filasEnTabla: g('cine-simp-uni') ? g('cine-simp-uni').querySelectorAll('tbody tr').length : null };
    /* el numero nuevo es ROJO y la nota dice lo que hay en la app (TAREA 4) */
    const b2 = document.querySelector('#cine-simp-uni [data-simp-circ="a4c"]');
    R.p7_rojoTrasRemedir = b2 ? b2.getAttribute('aria-pressed') : null;
    R.p7_appIntacta = { fevi:(g('fevi')||{}).value, vdfvi:(g('vdfvi')||{}).value };
    R.p7_tipDiceApp = b2 ? (String(b2.getAttribute('title')||'').indexOf('El informe tiene') >= 0) : null;

    /* ===== PUNTO 4b — EL PDF: que la FEVI y el metodo lleguen ===== */
    try {
      const jq = window.jspdf && window.jspdf.jsPDF;
      if (jq) {
        const textos = [];
        const Orig = jq;
        window.jspdf.jsPDF = function (...a) {
          const d = new Orig(...a);
          const t0 = d.text.bind(d);
          d.text = function (s2, x, y, o) { try { textos.push(String(s2)); } catch (e) {} return t0(s2, x, y, o); };
          d.save = function () {};
          return d;
        };
        window.jspdf.jsPDF.API = Orig.API;
        if (typeof generarPDFReal === 'function') { await generarPDFReal(); await esp(900); }
        window.jspdf.jsPDF = Orig;
        const todo = textos.join(' || ');
        R.p4_pdf = { nTextos:textos.length,
          diceMono: todo.indexOf('Simpson monoplano') >= 0,
          diceBi: todo.indexOf('Simpson biplano') >= 0 };
      } else R.p4_pdf = 'NO HAY jsPDF';
    } catch (e) { R.p4_pdf = 'ERR ' + String(e&&e.message||e).slice(0,140); }
    try { cineCerrar(); } catch (e) {}
    await esp(200);
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); R.STACK = String(e && e.stack || '').slice(0, 500); }
  return R;
})()
