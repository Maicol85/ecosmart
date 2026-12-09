/* LOTE 31 TAREA 3 - el boton de agrandar, la escalera de Escape y la matriz
   seccion x ancho x estado. SOLO MIDE. Sin un dato de ningun paciente: los valores son sembrados. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const sel = (id, v) => { const e = document.getElementById(id); if (!e) return;
    e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); };
  const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width),
             h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom) }; };
  const clic = n => { if (!n) return false; ['mousedown','mouseup','click'].forEach(t => {
    try { n.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true })); } catch (e) {} });
    return true; };
  const esc = () => { try { document.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); } catch (e) {} };
  const cj = () => document.querySelector('[data-ori-cajon]');
  const bm = () => { const c = cj(); return c && c.querySelector('.ori-agrandar'); };
  const notaViva = () => { const c = document.getElementById('vinfo-card');
    return !!(c && getComputedStyle(c).display !== 'none'); };
  const escena = async () => {
    try { showTab('informe'); } catch (e) {}
    await esp(180);
    try { window._diastResult = { clave: 'g2', algoritmo: 'ase2025', ritmo: 'sinusal',
      texto: 'siembra', textoSuma: null, badge: '' }; } catch (e) {}
    try { limpiarCampos(true); } catch (e) {}
    await esp(240);
    try { window._diastResult = { clave: 'g2', algoritmo: 'ase2025', ritmo: 'sinusal',
      texto: 'siembra', textoSuma: null, badge: '' }; } catch (e) {}
    sel('im_grado', '2'); sel('ia_grado', '3');
    try { oriSync(); } catch (e) {}
    await esp(220);
    clic(document.getElementById('ori-btn'));
    await esp(280);
  };
  /* la nota del globo i y quien gana el toque en nueve puntos de ella */
  const medirNota = async (i) => {
    const gs = cj() ? cj().querySelectorAll('[data-vinfo]') : [];
    const g = gs[i]; if (!g) return { ERROR: 'sin globo ' + i };
    clic(g); await esp(320);
    const c = document.getElementById('vinfo-card');
    if (!notaViva()) return { ERROR: 'la nota no se abrio' };
    const rn = rc(c);
    const pts = [];
    [[0.5,0.5],[0.1,0.1],[0.9,0.1],[0.1,0.9],[0.9,0.9],[0.5,0.08],[0.5,0.92],[0.06,0.5],[0.94,0.5]]
      .forEach(([fx, fy]) => { const e = document.elementFromPoint(
        Math.round(rn.l + rn.w * fx), Math.round(rn.t + rn.h * fy));
        pts.push(e && e.closest('#vinfo-card') ? 1 : 0); });
    return { clave: g.getAttribute('data-vinfo'), nota: rn,
             grupo: (function () { let p = g.closest('.ori-tabla-env'); let n = p && p.previousElementSibling;
               return n && n.classList.contains('ori-grupo') ? n.textContent : '?'; })(),
             ganaNota: pts.reduce((a, b) => a + b, 0) + '/9',
             dentroDeVentana: rn.l >= 0 && rn.t >= 0 && rn.r <= innerWidth && rn.b <= innerHeight,
             scrollInterno: c.scrollHeight > c.clientHeight + 1,
             chars: (c.textContent || '').length,
             fuenteEntera: /Zoghbi|Lang|Pieske|Japp|Arbelo|Thomas|Mukherjee|Baumgartner/.test(c.textContent || '') };
  };
  window.__l31t3 = {
    /* el boton existe, su estado y su etiqueta */
    boton: async () => {
      await escena();
      const b = bm(), c = cj();
      if (!b) return { ERROR: 'sin boton de agrandar', panel: !!c };
      const cs = getComputedStyle(b);
      const rb = rc(b), rx = rc(c.querySelector('.ori-cab button:last-child'));
      const antes = { attr: c.getAttribute('data-ori-max'), estado: oriMaxEstado(),
        pressed: b.getAttribute('aria-pressed'), label: b.getAttribute('aria-label'),
        title: b.title, glifo: b.textContent, panel: rc(c) };
      return { visible: cs.display !== 'none', display: cs.display,
               juntoALaCruz: !!(rb && rx && rb.r <= rx.l + 2 && Math.abs(rb.t - rx.t) <= 12),
               sinId: !b.id, antes: antes, ventana: { w: innerWidth, h: innerHeight } };
    },
    /* el gesto real: agrandar, restaurar, y que el contenido se desplace */
    ciclo: async () => {
      await escena();
      const c = cj(), b = bm();
      if (!b) return { ERROR: 'sin boton' };
      const cu = () => c.querySelector('.ori-cuerpo');
      const normal = { panel: rc(c), attr: c.getAttribute('data-ori-max'),
        pressed: b.getAttribute('aria-pressed'), glifo: b.textContent,
        label: b.getAttribute('aria-label'),
        cuerpoScroll: cu().scrollHeight > cu().clientHeight + 1 };
      clic(b); await esp(320);
      const grande = { panel: rc(c), attr: c.getAttribute('data-ori-max'),
        pressed: b.getAttribute('aria-pressed'), glifo: b.textContent,
        label: b.getAttribute('aria-label'),
        cuerpoScroll: cu().scrollHeight > cu().clientHeight + 1,
        cuerpoOverflow: getComputedStyle(cu()).overflow,
        focoEnElBoton: document.activeElement === b,
        scrollDocumento: document.documentElement.scrollWidth - innerWidth };
      clic(b); await esp(320);
      const vuelta = { panel: rc(c), attr: c.getAttribute('data-ori-max'),
        pressed: b.getAttribute('aria-pressed'), glifo: b.textContent };
      return { normal, grande, vuelta,
               creceAncho: grande.panel.w - normal.panel.w,
               creceAlto: grande.panel.h - normal.panel.h,
               restauraIgual: JSON.stringify(normal.panel) === JSON.stringify(vuelta.panel),
               glifosDistintos: normal.glifo !== grande.glifo,
               etiquetasDistintas: normal.label !== grande.label };
    },
    /* LA ESCALERA: nota -> restaurar -> cerrar, un Escape por paso */
    escalera: async () => {
      await escena();
      const b = bm(); if (!b) return { ERROR: 'sin boton' };
      clic(b); await esp(300);
      const gs = cj().querySelectorAll('[data-vinfo]');
      clic(gs[0]); await esp(320);
      const p0 = { nota: notaViva(), grande: oriMaxEstado(), panel: !!cj() };
      esc(); await esp(260);
      const p1 = { nota: notaViva(), grande: oriMaxEstado(), panel: !!cj() };
      esc(); await esp(260);
      const p2 = { nota: notaViva(), grande: oriMaxEstado(), panel: !!cj() };
      esc(); await esp(260);
      const p3 = { nota: notaViva(), grande: oriMaxEstado(), panel: !!cj() };
      return { inicio: p0, tras1Escape: p1, tras2: p2, tras3: p3,
        veredicto: (p0.nota && p0.grande && p0.panel && !p1.nota && p1.grande && p1.panel
                    && !p2.nota && !p2.grande && p2.panel && !p3.panel)
          ? 'NOTA -> RESTAURA -> CIERRA, un paso por Escape' : 'no es la escalera' };
    },
    /* el estado NO se guarda: agrandar, cerrar, reabrir */
    noPersiste: async () => {
      await escena();
      const b = bm(); if (!b) return { ERROR: 'sin boton' };
      clic(b); await esp(300);
      const grande = oriMaxEstado();
      try { oriCerrar(); } catch (e) {}
      await esp(200);
      clic(document.getElementById('ori-btn')); await esp(300);
      const b2 = bm();
      const r = { agrandoAntesDeCerrar: grande, alReabrirGrande: oriMaxEstado(),
        attr: cj() ? cj().getAttribute('data-ori-max') : 'sin panel',
        glifo: b2 ? b2.textContent : null, pressed: b2 ? b2.getAttribute('aria-pressed') : null };
      try { oriCerrar(); } catch (e) {}
      return r;
    },
    /* la matriz: las DOS secciones x el estado, en el ancho que la sonda recibe */
    matriz: async () => {
      await escena();
      const b = bm();
      const out = { ancho: innerWidth, botonVisible: !!(b && getComputedStyle(b).display !== 'none') };
      const n = cj() ? cj().querySelectorAll('[data-vinfo]').length : 0;
      out.globos = n;
      /* NORMAL */
      out.normal = [];
      for (let i = 0; i < n; i++) { out.normal.push(await medirNota(i));
        try { vInfoCerrar(true); } catch (e) {} await esp(120); }
      /* AGRANDADO: si el boton esta escondido se fuerza por la API, que es el caso real de
         agrandar en escritorio y despues achicar la ventana */
      if (b && getComputedStyle(b).display !== 'none') { clic(b); }
      else { try { oriMaxPoner(true); } catch (e) {} out.forzadoPorAPI = true; }
      await esp(320);
      out.grandeAttr = cj().getAttribute('data-ori-max');
      out.panelGrande = rc(cj());
      out.grande = [];
      for (let i = 0; i < n; i++) { out.grande.push(await medirNota(i));
        try { vInfoCerrar(true); } catch (e) {} await esp(120); }
      try { vInfoCerrar(true); oriCerrar(); } catch (e) {}
      return out;
    }
  };
  return { listo: true };
})()
