/* Los tres anchos: el boton no mueve nada, el cajon entra y nada se recorta. Solo MIDE. */
(async () => {
  const R = { err: [] };
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const alertOrig = window.alert; window.alert = () => {};
  const set = (id, v) => { const e = document.getElementById(id); if (!e) return;
    e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
  const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
  const rid = id => rc(document.getElementById(id));
  const recortados = (raiz) => {
    const out = [];
    Array.prototype.forEach.call((raiz || document).querySelectorAll('*'), n => {
      if (!n.offsetParent && n !== document.body) return;
      const cs = getComputedStyle(n);
      if (cs.overflow === 'auto' || cs.overflowX === 'auto' || cs.overflow === 'scroll') return;
      if (n.scrollWidth > n.clientWidth + 1 && n.clientWidth > 0 && (n.textContent || '').trim()) out.push(
        (n.id || n.className || n.tagName) + ' ' + n.scrollWidth + '>' + n.clientWidth);
    });
    return out.slice(0, 8);
  };
  try {
    try { showTab('informe'); } catch (e) {}
    await esperar(200);
    try { limpiarCampos(true); } catch (e) {}
    await esperar(250);
    R.vp = { w: window.innerWidth, h: window.innerHeight };
    /* ── el boton no existe y nada se movio ── */
    R.sinFilas = oriFilas().length;
    R.btnOculto = document.getElementById('ori-btn').hidden;
    const antes = ['frases-btn', 'indic-btn', 'cuad-btn', 'informe_texto'].map(rid);
    /* ── con filas ── */
    set('sexo', 'M'); set('peso', '80'); set('talla', '175');
    set('fevi', '35'); set('ddfvi', '68'); set('siv', '14'); set('ppvi', '14');
    set('sgl_gls', '-12'); set('tapse', '12');
    ['im_grado', 'ia_grado', 'it_grado'].forEach(id => { const e = document.getElementById(id);
      if (e) { e.value = '4'; e.dispatchEvent(new Event('change', { bubbles: true })); } });
    set('vmax_ao', '4.5'); set('gmedio_ao', '52');
    try { calcVI(); } catch (e) {}
    try { if (typeof calcEADetalle === 'function') calcEADetalle(); } catch (e) {}
    window._diastResult = { clave: 'g2' };
    oriSync(); await esperar(320);
    R.conFilas = oriFilas().length;
    R.btnVisible = !document.getElementById('ori-btn').hidden;
    R.btnRect = rid('ori-btn');
    const desp = ['frases-btn', 'indic-btn', 'cuad-btn', 'informe_texto'].map(rid);
    R.noMovio = JSON.stringify(antes) === JSON.stringify(desp);
    R.movidos = JSON.stringify(antes) === JSON.stringify(desp) ? [] : [antes, desp];
    const bi = rid('indic-btn');
    R.centrado = (R.btnRect && bi) ? Math.abs((R.btnRect.x + R.btnRect.w / 2) - (bi.x + bi.w / 2)) : null;
    R.dentroDePantalla = !!(R.btnRect && R.btnRect.x >= 0 && R.btnRect.y >= 0 &&
      R.btnRect.x + R.btnRect.w <= window.innerWidth && R.btnRect.y + R.btnRect.h <= window.innerHeight);
    /* ── el cajon ── */
    document.getElementById('ori-btn').click();
    await esperar(360);
    const cj = document.querySelector('[data-ori-cajon]');
    R.cajonAbrio = !!cj;
    if (cj) {
      R.cajonRect = rc(cj);
      R.cajonDentro = (R.cajonRect.x >= 0 && R.cajonRect.y >= 0 &&
        R.cajonRect.x + R.cajonRect.w <= window.innerWidth + 1 &&
        R.cajonRect.y + R.cajonRect.h <= window.innerHeight + 1);
      R.nFilas = cj.querySelectorAll('tbody tr').length;
      R.recortadosCajon = recortados(cj);
      const env = cj.querySelector('.ori-tabla-env');
      R.envDesplaza = env ? Math.max(0, env.scrollWidth - env.clientWidth) : null;
      R.docDesplazaH = Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);
      R.minAltoBoton = Math.min.apply(null, Array.prototype.map.call(cj.querySelectorAll('button'),
        b => Math.round(b.getBoundingClientRect().height)));
    }
    R.recortadosDoc = recortados(document.getElementById('tab-informe') || document.body);
    try { oriCerrar(); } catch (e) {}
  } catch (e) { R.err.push('fatal: ' + String(e && e.message || e)); }
  window.alert = alertOrig;
  return R;
})()
