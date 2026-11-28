/* El camino del medico, con los DICOM reales del pendrive. Solo MIDE.
   Nada del paciente sale de aca: se publican nombres de ARCHIVO del ecografo, cuadros y
   que abre cada miniatura. */
(async (ARG) => {
  const R = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  try {
    try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {}
    const toasts = [];
    window.toast = m => toasts.push(String(m).slice(0, 110));
    window.confirm = () => true; window.alert = m => toasts.push('ALERT ' + String(m).slice(0, 140));
    try { localStorage.setItem(EE_DEF_KEY, '1'); } catch (e) {}
    localStorage.setItem('cfg-guardar-imagenes', '1');

    /* ── estudio guardado ── */
    if (typeof imgVaciar === 'function') imgVaciar();
    if (typeof limpiarCampos === 'function') limpiarCampos(true);
    const poner = (id, v) => { const e = document.getElementById(id); if (!e) return false;
      e.value = v; e.dispatchEvent(new Event('input', { bubbles:true }));
      e.dispatchEvent(new Event('change', { bubbles:true })); return true; };
    poner('nombre', 'BIB-PD'); poner('ci', '8080808-0'); poner('edad', '55');
    window._ettEditandoId = null;
    const antes = new Set(getInformes().map(i => i.estudioId));
    await new Promise(res => { try { guardarInforme(() => res(1)); } catch (e) { res(0); }
      const cf = document.getElementById('rev-confirm'); if (cf) cf.click();
      setTimeout(() => res(0), 5000); });
    await esp(400);
    const inf = getInformes().find(i => !antes.has(i.estudioId));
    if (!inf) { R.err.push('no se pudo guardar el estudio'); return R; }
    await imgRestaurar(inf.uuid);
    await esp(300);

    /* ── importar los DICOM del pendrive por la puerta de la app ── */
    imgSlots.length = 0; for (let k = 0; k < 8; k++) imgSlots.push(null);
    imgSlotCount = 8;
    const files = [];
    for (let k = 0; k < ARG.n; k++) {
      const r = await fetch('/pd/' + k);
      const ab = await r.arrayBuffer();
      files.push(new File([new Uint8Array(ab)], ARG.nombres[k]));
    }
    R.bajados = files.length;
    for (const f of files) { await dcmImgImportar([f]); try { cineCerrar(); } catch (e) {} await esp(120); }
    await esp(400);
    /* ⚠️ SIN ESTO LA TIRA DIBUJA SOLO LOS CINELOOPS Y EL DEFECTO NO APARECE. La regla de P9 (1.6)
       es que la tira muestra lo que NO tiene casilla, y una fija DICOM importada SI ocupa casilla,
       asi que queda deduplicada por su `_dcmId`. Para que haya fijas EN LA TIRA -que es lo que el
       medico tenia: una captura y un Doppler sin casilla- se les saca el slot, que es uno de los
       dos caminos que cineStripRender declara («las fijas de un slot que el medico borro»).
       Se borra el slot y NO el original de disco: imgRemove hace exactamente eso. */
    R.slotsAntes = imgSlots.filter(s => s && s.dataURL).length;
    for (let k = imgSlots.length - 1; k >= 0; k--) {
      const s = imgSlots[k];
      if (s && s.dataURL && s._dcmId && !s.videoId) { try { imgRemove(null, k); } catch (e) {} }
    }
    await esp(300);
    R.slotsDespues = imgSlots.filter(s => s && s.dataURL).length;
    /* se guarda el estudio otra vez: asi los cineloops de la cola bajan a disco */
    await imgPersistir(inf.uuid);
    await esp(600);
    if (typeof _cinePendientesPersistir === 'function') { try { await _cinePendientesPersistir(inf.uuid); } catch (e) {} }
    await esp(600);
    const recs = await CeiboCine.listar(inf.uuid);
    R.enDisco = recs.length;
    R.ordenDisco = recs.map(r => (r.nombre || '?') + '/' + r.cuadros + 'c/' + (r.tipo || '')).join(' , ');

    /* ── la biblioteca, como la ve el medico ── */
    await esp(250);
    try { showTab('imagenes'); } catch (e) {}
    await esp(350);
    await cineStripRender();
    await esp(600);
    const cont = document.getElementById('cine-strip');
    if (!cont || !cont.innerHTML) { R.err.push('la tira no se pinto: denominador vacio'); return R; }
    const cards = [...cont.querySelectorAll('[data-strip-i]')];
    R.nCards = cards.length;
    const vistos = {}; let dup = 0;
    cards.forEach(c => { const k = c.getAttribute('data-strip-i'); if (vistos[k]) dup++; vistos[k] = 1; });
    R.indicesDuplicados = dup;
    /* el ROTULO de cada tarjeta y su id propio */
    R.miniaturas = cards.map(c => ({
      seccion: (function (n) { while (n && n !== cont) { n = n.previousElementSibling || n.parentElement;
        if (n && /IM.GENES FIJAS|CINELOOPS/i.test((n.textContent || '').slice(0, 30))) return (n.textContent || '').trim().slice(0, 20); }
        return '?'; })(c.parentElement),
      i: c.getAttribute('data-strip-i'),
      id: (c.getAttribute('data-cine-id') || '').slice(0, 8),
      rot: (c.querySelector('b') ? c.querySelector('b').textContent : '').trim()
    }));
    /* ── QUE ABRE CADA UNA ──
       ⚠️ SE COMPARA POR NOMBRE DE ARCHIVO Y NO POR ID, y es lo que corrige un falso positivo de
       la primera version de esta sonda: la via `memoria` -_cineAbrir con el original que ya esta
       en memoria- no recibe un id, recibe el loop, asi que publicar su id era imposible y las dos
       fijas salian «MAL» sobre un arbol donde abrian bien. El nombre lo tienen las cuatro vias. */
    const nomDe = {}; recs.forEach(r => { nomDe[r.id] = String(r.nombre || ''); });
    const limpio = s => String(s || '').replace(/ *\u00b7 *imagen fija/, '').trim();
    const ab = [];
    const o = { c:window.cineAbrirGuardado, f:window.medFijaAbrirGuardada, d:window._docVer,
                a:window._cineAbrir, s:window.medImagenAbrir, v:window.videoAbrir };
    window.cineAbrirGuardado = id => ab.push({ via:'cineDisco', id });
    window.medFijaAbrirGuardada = id => ab.push({ via:'fijaDisco', id });
    window._docVer = id => ab.push({ via:'doc', id });
    window._cineAbrir = ls => ab.push({ via:'memoria', id:(ls && ls[0] && ls[0].nombre) || '?',
                                        cuadros:(ls && ls[0] && ls[0].cuadros) || 0 });
    window.medImagenAbrir = i => ab.push({ via:'slot', id:'idx' + i });
    window.videoAbrir = i => ab.push({ via:'video', id:'idx' + i });
    try {
      for (let k = 0; k < cards.length; k++) {
        ab.length = 0;
        const b = cards[k].querySelector('.cine-abrir');
        if (b) { b.click(); await esp(80); }
        const propio = cards[k].getAttribute('data-cine-id') || '';
        const a0 = ab.length ? ab[0] : null;
        /* lo que la tarjeta DICE que es, y lo que se ABRIO, los dos resueltos al nombre */
        const esperado = limpio(nomDe[propio]);
        const abierto = a0 ? limpio(a0.via === 'memoria' ? a0.id : nomDe[String(a0.id)]) : '';
        R.miniaturas[k].abrio = a0 ? (a0.via + ':' + (abierto || String(a0.id).slice(0, 8)) +
          (a0.cuadros ? '/' + a0.cuadros + 'c' : '')) : 'NADA';
        R.miniaturas[k].esperaba = esperado;
        R.miniaturas[k].coincide = !!(esperado && abierto && esperado === abierto);
      }
    } finally {
      window.cineAbrirGuardado = o.c; window.medFijaAbrirGuardada = o.f; window._docVer = o.d;
      window._cineAbrir = o.a; window.medImagenAbrir = o.s; window.videoAbrir = o.v;
    }
    R.correctas = R.miniaturas.filter(m => m.coincide).length;
    R.equivocadas = R.miniaturas.filter(m => !m.coincide).length;

    /* ── LA ✕ Y EL 📄 RECIBEN LA MISMA FICHA: cual archivo tocarian? ──
       Esto es MAS grave que lo reportado y la orden no lo nombra: con la ficha equivocada, la ✕
       pide borrar OTRO archivo del dispositivo y el 📄 manda OTRO al informe firmado. Se mide
       SIN ejecutar el borrado: se intercepta la funcion que decide. */
    const pedidos = [];
    const oB = window._bibBorrar, oP = window._bibAlSlot;
    window._bibBorrar = f => pedidos.push({ k:'borrar', id:(f && f.id) || '?', nom:limpio(nomDe[(f && f.id) || '']) });
    window._bibAlSlot = id => pedidos.push({ k:'alPdf', id:id || '?', nom:limpio(nomDe[id || '']) });
    try {
      for (let k = 0; k < cards.length; k++) {
        pedidos.length = 0;
        const bx = cards[k].querySelector('.cine-borrar');
        if (bx) { bx.click(); await esp(70); }
        const p0 = pedidos.length ? pedidos[0] : null;
        R.miniaturas[k].laXpide = p0 ? p0.nom : 'NADA';
        R.miniaturas[k].laXok = !!(p0 && p0.nom && p0.nom === R.miniaturas[k].esperaba);
        pedidos.length = 0;
        const bp = cards[k].querySelector('.cine-alpdf');
        if (bp) { bp.click(); await esp(70);
          const q0 = pedidos.length ? pedidos[0] : null;
          R.miniaturas[k].elPdfPide = q0 ? q0.nom : 'NADA';
          R.miniaturas[k].elPdfOk = !!(q0 && q0.nom && q0.nom === R.miniaturas[k].esperaba);
        } else { R.miniaturas[k].elPdfPide = 'sin boton'; }
      }
    } finally { window._bibBorrar = oB; window._bibAlSlot = oP; }
    R.xCorrectas = R.miniaturas.filter(m => m.laXok).length;
    R.xEquivocadas = R.miniaturas.filter(m => m.laXpide !== 'NADA' && !m.laXok).length;

    /* ── EL CINELOOP CORRECTO, ABIERTO A MANO: reproduce? se traza? ── */
    const loops = recs.filter(r => r.cuadros > 1);
    R.hayLoops = loops.length;
    R.porLoop = [];
    for (const LP of loops) {
      await cineAbrirGuardado(LP.id);
      await esp(1000);
      const V = _vistaA;
      const F = {};
      F.nombre = limpio(LP.nombre).slice(0, 10);
      F.cuadros = LP.cuadros;
      const num = document.getElementById('cine-num');
      F.contador = num ? num.textContent : '';
      const play = document.getElementById('cine-play');
      if (play) play.click(); await esp(700);
      F.timer = !!(V.datos && V.datos.timer);
      F.contadorTrasPlay = num ? num.textContent : '';
      F.reproduce = F.contadorTrasPlay !== F.contador;
      if (play) play.click(); await esp(250);
      /* medir */
      const bm = document.getElementById('cine-medir'); if (bm) bm.click();
      await esp(400);
      F.medOn = !!V.medOn;
      try { medHerramienta('strain'); } catch (e) {}
      await esp(250);
      F.herr = String(V.medHerr);
      F.calibrando = !!V.medCalibrando;
      const rg = (V.datos.loops[V.datos.i].d.regiones || []);
      F.regs = rg.length;
      F.regsMedibles = rg.filter(_dcmImgRegionMedible).length;
      try { if (typeof medStrainElegirVista === 'function') await medStrainElegirVista('a4c'); } catch (e) {}
      await esp(300);
      const cvm = _medEl('cine-med'); const bb = cvm.getBoundingClientRect();
      const cx = Math.round(bb.left + bb.width / 2), cy = Math.round(bb.top + bb.height / 2);
      const dd = (t, x, y) => cvm.dispatchEvent(new MouseEvent(t, { bubbles:true, cancelable:true,
        clientX:x, clientY:y, buttons: t === 'mouseup' ? 0 : 1, button:0 }));
      toasts.length = 0;
      dd('mousedown', cx - 50, cy - 40);
      for (let k = 1; k <= 16; k++) dd('mousemove', cx - 50 + k * 6, cy - 40 + k * 5);
      F.ptsTrazando = V.medTrazo ? V.medTrazo.length : 0;
      dd('mouseup', cx + 46, cy + 40);
      await esp(350);
      F.trazoCerrado = !!(V.strain && V.strain.pendiente);
      F.mensajes = toasts.join(' | ').slice(0, 160);
      R.porLoop.push(F);
      cineCerrar(); await esp(250);
    }
  } catch (e) { R.err.push('EXC ' + String(e && e.message || e).slice(0, 300)); }
  return R;
})
