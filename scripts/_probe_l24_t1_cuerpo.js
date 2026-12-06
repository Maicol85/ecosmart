(() => {
  const R = {};
  try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {}
  try { showTab('imagenes'); } catch (e) { R.showTabErr = String(e && e.message).slice(0, 80); }
  /* ── un JPEG de verdad: uno de 22 bytes no se decodifica ── */
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 48;
  const cx = cv.getContext('2d'); cx.fillStyle = '#2a4a6a'; cx.fillRect(0, 0, 64, 48);
  const jpg = cv.toDataURL('image/jpeg', 0.7);
  /* ⚠️ POR EL NOMBRE PELADO: `imgSlots` es un `let` de nivel de script, asi que
     `window.imgSlots = []` crea otra propiedad y NO lo tapa. Es como siembra la bateria. */
  imgSlotCount = 8;
  for (let i = 0; i < 8; i++) imgSlots[i] = { dataURL: jpg, ampliada: false, calidad: 'media', noPdf: i >= 5 };
  imgSlots.length = 8;
  try { imgRender(); } catch (e) { R.renderErr = String(e && e.message).slice(0, 120); }
  const grid = document.getElementById('img-grid');
  R.celdas = grid ? grid.children.length : 0;
  R.gridColsReal = grid ? getComputedStyle(grid).gridTemplateColumns.split(' ')[0] : null;

  /* ⚠️ `elementFromPoint` SOLO VE EL VIEWPORT: sin esto la celda queda bajo el pliegue y
     devuelve `null`, que se lee igual que «el control no esta». Es la leccion de PANT-34. */
  const quien = (el, tacho, pastilla) => !el ? 'null'
    : el === tacho ? 'ES-EL-TACHO'
    : el === pastilla ? 'ES-LA-PASTILLA'
    : (el.querySelector && el.querySelector('input[name^="imgcal-"]')) ? 'BARRA-DE-CALIDAD'
    : (el.tagName + '|' + (el.getAttribute ? (el.getAttribute('title') || '').slice(0, 22) : ''));

  const medir = () => (grid ? [].slice.call(grid.children) : []).map((cell, i) => {
    cell.scrollIntoView({ block: 'center' });
    const rc = cell.getBoundingClientRect();
    const pas = cell.querySelector('[data-img-pdf]');
    const tac = cell.querySelector('.img-bib-del');
    const rp = pas ? pas.getBoundingClientRect() : null;
    const rt = tac ? tac.getBoundingClientRect() : null;
    let solape = 0, recibe = null, esq = null;
    if (rp && rt) solape = Math.max(0, Math.min(rp.right, rt.right) - Math.max(rp.left, rt.left));
    if (rt) {
      recibe = quien(document.elementFromPoint(Math.round(rt.left + rt.width / 2), Math.round(rt.top + rt.height / 2)), tac, pas);
      /* ⚠️ NO SE MIDEN LAS ESQUINAS DEL RECTANGULO: el tacho es un CIRCULO
         (`border-radius:50%`), y el recorte del borde redondeado deja sus cuatro esquinas fuera
         del hit-test por definicion --medido: devolvian la barra de calidad sobre un tacho que
         SI contesta en el centro--. Se miden los cuatro puntos cardinales a 4 px del borde, que
         son los que un dedo de verdad alcanza. */
      const d = 4;
      esq = [[rt.left + rt.width / 2, rt.top + d], [rt.left + rt.width / 2, rt.bottom - d],
             [rt.left + d, rt.top + rt.height / 2], [rt.right - d, rt.top + rt.height / 2]]
        .map(([x, y]) => quien(document.elementFromPoint(Math.round(x), Math.round(y)), tac, pas));
    }
    /* el AREA TACTIL real de cada uno: el rectangulo que de verdad contesta el toque, barrido
       en pasos de 1 px sobre la celda. Lo que se mide es el `::after`, no la caja declarada. */
    const barrido = (n) => {
      if (!n) return { w: 0, h: 0, x0: null, x1: null };
      const r = n.getBoundingClientRect();
      const cyp = Math.round(r.top + r.height / 2), cxp = Math.round(r.left + r.width / 2);
      let x0 = null, x1 = null, y0 = null, y1 = null;
      for (let x = Math.round(rc.left) - 2; x <= Math.round(rc.right) + 2; x++) {
        const e2 = document.elementFromPoint(x, cyp);
        if (e2 === n || (e2 && e2.parentElement === n)) { if (x0 === null) x0 = x; x1 = x; }
      }
      for (let y = Math.round(rc.top) - 2; y <= Math.round(rc.bottom) + 2; y++) {
        const e2 = document.elementFromPoint(cxp, y);
        if (e2 === n || (e2 && e2.parentElement === n)) { if (y0 === null) y0 = y; y1 = y; }
      }
      return { w: x0 !== null ? x1 - x0 + 1 : 0, h: y0 !== null ? y1 - y0 + 1 : 0,
               x0: x0 !== null ? Math.round(x0 - rc.left) : null, x1: x1 !== null ? Math.round(x1 - rc.left) : null };
    };
    const bT = barrido(tac), bP = barrido(pas);
    const solapeToque = (bT.x0 !== null && bP.x0 !== null)
      ? Math.max(0, Math.min(bT.x1, bP.x1) - Math.max(bT.x0, bP.x0) + 1) : 0;
    return {
      i, celdaW: Math.round(rc.width), celdaH: Math.round(rc.height),
      pastilla: rp ? { x: Math.round(rp.left - rc.left), w: Math.round(rp.width), h: Math.round(rp.height),
                       txt: (pas.textContent || '').trim(), fs: getComputedStyle(pas).fontSize } : null,
      tacho: rt ? { x: Math.round(rt.left - rc.left), w: Math.round(rt.width), h: Math.round(rt.height),
                    z: getComputedStyle(tac).zIndex, txt: (tac.textContent || '').trim(),
                    title: tac.getAttribute('title') } : null,
      solapeX: Math.round(solape), recibeElToque: recibe, esquinas: esq,
      toqueW: bT.w, toqueH: bT.h, toquePast: bP.w + 'x' + bP.h, solapeToque: solapeToque
    };
  });

  const resumir = m => ({
    celdaW: m[0] ? m[0].celdaW : null,
    solapados: m.filter(c => c.solapeX > 0).length,
    tachoAlcanzable: m.filter(c => c.recibeElToque === 'ES-EL-TACHO').length,
    esquinasOK: m.filter(c => (c.esquinas || []).every(q => q === 'ES-EL-TACHO')).length,
    ajeno: m.filter(c => (c.esquinas || []).some(q => q === 'BARRA-DE-CALIDAD' || q === 'ES-LA-PASTILLA')).length,
    toque: m[0] ? (m[0].toqueW + 'x' + m[0].toqueH) : null,
    toquePast: m[0] ? m[0].toquePast : null,
    solapeDeToque: m.filter(c => c.solapeToque > 0).length,
    ejemplo: m[0] || null
  });

  R.real = resumir(medir());
  R.porAnchoDeCelda = {};
  [90, 120, 180].forEach(w => {
    if (!grid) return;
    grid.style.gridTemplateColumns = 'repeat(auto-fill,' + w + 'px)';
    R.porAnchoDeCelda[w] = resumir(medir());
  });
  if (grid) { grid.style.gridTemplateColumns = ''; }
  try { imgRender(); } catch (e) {}

  /* ── con el modo medicion ENCENDIDO ── */
  R.medicion = {};
  try {
    if (typeof medFijaToggle === 'function') medFijaToggle();
    R.medicion.on = !!window._medFijaOn;
    R.medicion.recibeElToque = (medir()[0] || {}).recibeElToque;
    if (typeof medFijaToggle === 'function' && window._medFijaOn) medFijaToggle();
  } catch (e) { R.medicion.ERR = String(e && e.message).slice(0, 120); }
  try { imgRender(); } catch (e) {}

  /* ── la grilla del PDF: la equis chica y gris ── */
  const gp = document.getElementById('img-pdf-grid');
  R.pdfGrid = gp ? [].slice.call(gp.children).slice(0, 1).map(cell => {
    const x = cell.querySelector('[data-pdf-quitar]');
    if (!x) return null;
    cell.scrollIntoView({ block: 'center' });
    const r = x.getBoundingClientRect(), rc = cell.getBoundingClientRect(), cs = getComputedStyle(x);
    const el = document.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
    return { celdaW: Math.round(rc.width), w: Math.round(r.width), h: Math.round(r.height),
             z: cs.zIndex, bg: cs.backgroundColor, color: cs.color, clase: x.className,
             alcanzable: el === x, title: (x.getAttribute('title') || '') };
  })[0] : null;

  /* ── las coordenadas del clic real: el centro del TACHO de la celda 0 (esta EN EL PDF) ── */
  const c0 = grid && grid.children[0];
  const t0 = c0 ? c0.querySelector('.img-bib-del') : null;
  if (t0) {
    c0.scrollIntoView({ block: 'center' });
    const r = t0.getBoundingClientRect();
    R.clicEn = { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
  }
  return R;
})()
