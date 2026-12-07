/* Lote 26 - la medicion de MOVIL: la columna, la tabla, el desborde del documento y los nodos
   que este lote toca, todos DENTRO de la pantalla. SOLO LEE. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const caja = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { x: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height),
             fuera: Math.round(Math.max(0, r.right - window.innerWidth)) }; };
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [
      { fmt:1, tipo:1, ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:200 },
      { fmt:2, tipo:1, ux:4, uy:3, dx:0.004, dy:-0.03, x0:0, y0:210, x1:600, y1:360 }
    ];
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(280);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([{ nombre:'fix', cuadros:1,
      d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } }]);
    await esp(460);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(340);
    const aseg = h => { try { _vCon(_vistaA, () => { if (_medHerr !== h) medHerramienta(h); }); } catch (e) {} };
    R.ancho = window.innerWidth;
    R.col = caja(g(pA + 'cine-col'));
    /* la herramienta Distancia con su texto del modo M */
    aseg('dist'); await esp(420);
    const b = lim(txt(g(pA + 'cine-med-barra')));
    R.dist = { diceModoM: b.indexOf('En modo M, la distancia cuenta') >= 0,
      barra: caja(g(pA + 'cine-med-barra')) };
    /* un area medida y su fila */
    aseg('aivol'); await esp(300);
    try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
    await esp(180);
    const cv = g(pA + 'cine-med');
    if (cv) { const ac = (x,y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
      const p=[],cx=300,yb=150,W=150,H=90,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
      for (let i=0;i<=12;i++) p.push({x:Math.round(x0+(cx-x0)*i/12),y:Math.round(yb+(ya-yb)*i/12)});
      for (let i=1;i<=12;i++) p.push({x:Math.round(cx+(x1-cx)*i/12),y:Math.round(ya+(yb-ya)*i/12)});
      cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(p[0].x,p[0].y))));
      for (let i=1;i<p.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(p[i].x,p[i].y))));
      document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
      await esp(200);
      try { _vCon(_vistaA, () => medAivConfirmar()); } catch (e) {}
      await esp(320);
    }
    aseg('area'); await esp(460);
    const bA = lim(txt(g(pA + 'cine-med-barra')));
    R.area = { filaAreaAI: bA.indexOf('rea de AI') >= 0,
      circulo: (function () { const x = document.querySelector('[data-med-circ="area.ai"]');
        return x ? caja(x) : null; })(),
      tabla: (function () { let o = null;
        document.querySelectorAll('#cine-ov table.med-tabla').forEach(t => { if (vis(t)) o = caja(t); });
        return o; })() };
    /* el desborde del DOCUMENTO */
    R.desborde = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
    /* los nodos que este lote toca, DENTRO de la pantalla */
    const IDS = [pA + 'cine-col', pA + 'cine-med-barra', pA + 'cine-panel', pA + 'cine-der-slot'];
    R.dentro = IDS.map(id => { const n = g(id); const c = caja(n);
      return { id: id, existe: !!n, fuera: c ? c.fuera : null }; });
    R.fueraDePantalla = R.dentro.filter(x => x.fuera != null && x.fuera > 0).length;
    /* y la celda recortada que el lote 25 declaro PREEXISTENTE: se mide igual para compararla */
    R.celdasRecortadas = (function () { const o = [];
      document.querySelectorAll('#cine-ov table.med-tabla td').forEach(td => {
        if (!vis(td)) return;
        if (td.scrollWidth > td.clientWidth + 1)
          o.push(lim(txt(td)).slice(0, 18) + ' (' + td.clientWidth + 'px, falta ' +
                 (td.scrollWidth - td.clientWidth) + ')');
      });
      return o; })();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
