/* TAREA 4 - el boton, el cajon, la tabla, la activacion y que NO toca nada. Solo MIDE. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const set = (id, v) => { const e = document.getElementById(id); if (!e) { R.err.push('sin id ' + id); return; }
    e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
  const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
  const rid = id => rc(document.getElementById(id));
  const censo = () => {
    const ids = Array.prototype.map.call(document.querySelectorAll('input[id],select[id],textarea[id]'), n => n.id);
    return { n: ids.length, hash: ids.join('|').length };
  };
  const btn = () => document.getElementById('ori-btn');
  try {
    try { showTab('informe'); } catch (e) {}
    await esperar(200);
    try { limpiarCampos(true); } catch (e) {}
    await esperar(300);

    /* ── 4.1 · sin nada que orientar el boton NO EXISTE ── */
    R.vacio_filas = oriFilas().length;
    R.vacio_hidden = btn() ? btn().hidden : null;
    R.vacio_rect = rid('ori-btn');
    R.rIndicAntes = rid('indic-btn');
    R.rFrasesAntes = rid('frases-btn');
    R.rCuadAntes = rid('cuad-btn');
    R.censoAntes = censo();

    /* ── una fila: IM moderada ── */
    const im = document.getElementById('im_grado');
    if (im) { im.value = '2'; im.dispatchEvent(new Event('change', { bubbles: true })); }
    oriSync(); await esperar(200);
    R.una_filas = oriFilas().length;
    R.una_claves = oriFilas().map(f => f.e.clave);
    R.una_hidden = btn().hidden;
    R.una_rect = rid('ori-btn');
    R.una_title = btn().title;
    R.una_aria = btn().getAttribute('aria-label');
    /* 4.1 · al aparecer NO mueve ningun otro elemento */
    R.rIndicUna = rid('indic-btn');
    R.rFrasesUna = rid('frases-btn');
    R.rCuadUna = rid('cuad-btn');
    R.noMovio = JSON.stringify([R.rIndicAntes, R.rFrasesAntes, R.rCuadAntes]) ===
                JSON.stringify([R.rIndicUna, R.rFrasesUna, R.rCuadUna]);
    /* centrado debajo de Evidencia */
    if (R.una_rect && R.rIndicUna) {
      R.centrado = Math.abs((R.una_rect.x + R.una_rect.w / 2) - (R.rIndicUna.x + R.rIndicUna.w / 2));
      R.debajo = R.una_rect.y - (R.rIndicUna.y + R.rIndicUna.h);
    }
    /* area tactil */
    const cs = btn() ? getComputedStyle(btn(), '::after') : null;
    R.areaTactil = cs ? { w: cs.width, h: cs.height } : null;
    R.verSe = btn() ? { w: R.una_rect.w, h: R.una_rect.h } : null;
    R.bordeColor = btn() ? getComputedStyle(btn()).borderTopColor : null;
    R.textoDelBoton = btn() ? (btn().textContent || '') : null;

    /* ── 4.3 · la IP LEVE no activa nada ── */
    const ip = document.getElementById('ip_grado');
    if (ip) { ip.value = 'Leve'; ip.dispatchEvent(new Event('change', { bubbles: true })); }
    oriSync(); await esperar(140);
    R.ipLeve_filas = oriFilas().length;
    R.ipLeve_claves = oriFilas().map(f => f.e.clave);

    /* ── mas hallazgos: FEVI reducida con VI dilatado, hipertrofia, IA y IT ── */
    set('sexo', 'M'); set('peso', '80'); set('talla', '175');
    set('fevi', '35'); set('ddfvi', '68'); set('siv', '14'); set('ppvi', '14');
    const ia = document.getElementById('ia_grado'); if (ia) { ia.value = '4'; ia.dispatchEvent(new Event('change', { bubbles: true })); }
    const it = document.getElementById('it_grado'); if (it) { it.value = '2'; it.dispatchEvent(new Event('change', { bubbles: true })); }
    set('tapse', '12');
    try { calcVI(); } catch (e) { R.err.push('calcVI: ' + e.message); }
    oriSync(); await esperar(260);
    R.varias_filas = oriFilas().length;
    R.varias_claves = oriFilas().map(f => f.e.clave);
    R.varias_datos = oriFilas().map(f => f.dato);
    R.geom = (typeof _oriGeom === 'function') ? _oriGeom() : null;
    R.masaDueno = (typeof _viMasaDevereux === 'function') ? _viMasaDevereux(68, 14, 14) : null;

    /* ── las tres filas que la escena anterior no activa ── */
    /* diastolica: el GRADO lo calcula su dueño; aca se prueba la ACTIVACION de la fila */
    window._diastResult = { clave: 'g2', texto: null, algoritmo: 'ase2025', ritmo: 'sinusal' };
    oriSync(); await esperar(140);
    R.diast_g2 = oriFilas().filter(f => f.e.clave === 'diast').map(f => f.dato);
    window._diastResult = { clave: 'normal' };
    oriSync(); await esperar(120);
    R.diast_normal = oriFilas().filter(f => f.e.clave === 'diast').length;
    window._diastResult = { clave: 'incompleto' };
    oriSync(); await esperar(120);
    R.diast_incompleto = oriFilas().filter(f => f.e.clave === 'diast').length;
    window._diastResult = { clave: 'elevada' };
    oriSync(); await esperar(120);
    R.diast_elevada = oriFilas().filter(f => f.e.clave === 'diast').map(f => f.dato);
    /* strain */
    set('sgl_gls', '-12');
    oriSync(); await esperar(180);
    R.sgl_filas = oriFilas().filter(f => f.e.clave === 'sgl').map(f => f.dato);
    set('sgl_gls', '-22');
    oriSync(); await esperar(180);
    R.sgl_normal = oriFilas().filter(f => f.e.clave === 'sgl').length;
    set('sgl_gls', '-12');
    /* estenosis aortica */
    set('vmax_ao', '4.5'); set('gmedio_ao', '52');
    try { if (typeof calcEADetalle === 'function') calcEADetalle(); } catch (e) {}
    oriSync(); await esperar(260);
    R.ea_filas = oriFilas().filter(f => f.e.clave === 'ea').map(f => f.dato);
    R.eaGrado = (typeof eaGradoCalculado === 'function') ? JSON.stringify(eaGradoCalculado()).slice(0,160) : null;
    R.todas = oriFilas().map(f => f.e.clave);

    /* ── 4.2 · el cajon ── */
    btn().click();
    await esperar(300);
    const cj = document.querySelector('[data-ori-cajon]');
    R.cajonAbrio = !!cj;
    if (cj) {
      R.cajonRect = rc(cj);
      R.cajonRole = cj.getAttribute('role');
      R.cajonAriaModal = cj.getAttribute('aria-modal');
      R.hayVelo = !!document.querySelector('[data-ori-cajon] ~ div[style*="inset"]');
      R.nTablas = cj.querySelectorAll('table').length;
      R.nGrupos = cj.querySelectorAll('.ori-grupo').length;
      R.grupos = Array.prototype.map.call(cj.querySelectorAll('.ori-grupo'), n => n.textContent);
      R.encabezados = Array.prototype.map.call(cj.querySelectorAll('thead th'), n => n.textContent);
      R.nFilasTabla = cj.querySelectorAll('tbody tr').length;
      R.nColumnas = cj.querySelectorAll('thead tr')[0] ? cj.querySelectorAll('thead tr')[0].children.length : null;
      R.nPastillas = cj.querySelectorAll('.ori-dato').length;
      R.pastillaColor = cj.querySelector('.ori-dato') ? getComputedStyle(cj.querySelector('.ori-dato')).color : null;
      R.nGlobos = cj.querySelectorAll('[data-vinfo]').length;
      R.clavesGlobo = Array.prototype.map.call(cj.querySelectorAll('[data-vinfo]'), n => n.getAttribute('data-vinfo'));
      R.globosEnRegistro = R.clavesGlobo.map(k => !!(typeof VINFO !== 'undefined' && VINFO[k]));
      R.pie = (cj.querySelector('.ori-pie') || {}).textContent;
      R.idsDelCajon = Array.prototype.map.call(cj.querySelectorAll('[id]'), n => n.id);
      R.inputsConIdCajon = cj.querySelectorAll('input[id],select[id],textarea[id]').length;
      /* 4.4 · ningun texto con conducta ni tratamiento */
      const txt = cj.textContent || '';
      R.largoTxt = txt.length;
      const PROH = ['indicad', 'se recomienda', 'tratamiento', 'Clase I', 'Clase II', 'nivel de evidencia',
                    'cirugía está', 'anticoagul', 'debe iniciar', 'conducta'];
      R.prohibidos = PROH.filter(p => txt.toLowerCase().indexOf(p.toLowerCase()) >= 0);
      /* nombres de guia en pantalla: NO van fuera del globo */
      const GUIAS = ['ESC', 'AHA', 'ACC', 'ASE', 'EACVI', 'folio', 'hoja '];
      R.guiasEnPantalla = GUIAS.filter(g => txt.indexOf(g) >= 0);
    }
    /* 4.5 · no escribe nada */
    R.censoDespues = censo();
    R.censoIgual = JSON.stringify(R.censoAntes) === JSON.stringify(R.censoDespues);
    /* 4.2 · se puede seguir escribiendo en el informe con el cajon abierto */
    const ta = document.getElementById('informe_texto');
    if (ta) { ta.focus(); ta.value = 'prueba de tipeo'; ta.dispatchEvent(new Event('input', { bubbles: true }));
      R.informeEnfocado = document.activeElement === ta; R.informeValor = ta.value; }
    R.cajonSigue = !!document.querySelector('[data-ori-cajon]');
    /* el globo de una fila abre */
    const g1 = document.querySelector('[data-ori-cajon] [data-vinfo]');
    if (g1) { g1.click(); await esperar(240);
      const card = document.getElementById('vinfo-card');
      R.globoAbrio = !!(card && getComputedStyle(card).display !== 'none');
      R.globoTxt = card ? (card.textContent || '').slice(0, 220) : null;
      try { vInfoCerrar(); } catch (e) {} await esperar(120); }
    /* Esc cierra */
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await esperar(240);
    R.trasEsc = !!document.querySelector('[data-ori-cajon]');
    /* y vuelve a abrir, y cierra con la X */
    btn().click(); await esperar(240);
    const x = document.querySelector('[data-ori-cajon] .ori-cab button');
    if (x) { x.click(); await esperar(200); }
    R.trasX = !!document.querySelector('[data-ori-cajon]');
    /* y tocando afuera */
    btn().click(); await esperar(240);
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await esperar(240);
    R.trasAfuera = !!document.querySelector('[data-ori-cajon]');
    /* ── 4.5 · «Nuevo estudio» deja el boton sin existir ── */
    try { limpiarCampos(true); } catch (e) {}
    oriSync(); await esperar(240);
    R.trasNuevo_filas = oriFilas().length;
    R.trasNuevo_hidden = btn().hidden;
    R.trasNuevo_cajon = !!document.querySelector('[data-ori-cajon]');
    R.oriEnEspejos = (typeof ESPEJOS_VIVOS === 'function') ? ESPEJOS_VIVOS().indexOf('oriSync') >= 0 : null;
  } catch (e) { R.err.push('fatal: ' + String(e && e.message || e)); }
  window.alert = alertOrig;
  return R;
})()
