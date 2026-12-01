/* LOTE 20 (al retomar) - POR QUE TC-249 no ve las mediciones SUELTAS del cajon Doppler.
   Se reproduce el bloque 12ter en limpio y se mira si el valor entra y si el panel lo dibuja. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  try { const lo = g('login-overlay'); if (lo) lo.style.display = 'none'; } catch (e) {}
  const jpg = new Uint8Array([255,216,255,217]);
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:0, x1:600, y1:500, tipo:2 };
  const mk = () => ({ nombre:'esp.dcm', cuadros:1,
    d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:[RDOP] } });
  try {
    _cineAbrir([mk()], 'bib');
    await esp(420);
    if (!_medOn) medToggle();
    await esp(200);
    o.grupoAlAbrir = (typeof _medGrupoAbierto === 'function') ? _medGrupoAbierto() : _medGrupo;
    if (typeof medGrupoToggle === 'function') medGrupoToggle('dop');
    await esp(200);
    o.hayVisor = (typeof _dopHayVisor === 'function') ? _dopHayVisor() : null;
    o.oculto = (typeof _cineOculto !== 'undefined') ? _cineOculto : 'NO EXISTE';
    _dopLimpiar(); await esp(160);
    o.modoAntes = _dop ? _dop.modo : 'NO HAY _dop';
    if (_dop && _dop.modo !== 'ao') dopModo('ao');
    await esp(160);
    o.modoTrasAo = _dop ? _dop.modo : null;
    /* el puente de dialogos del arnes no esta aca, asi que se sustituyen LOS DOS */
    const pR = window.prompt, pp = window.pedirProp;
    window.prompt = () => '1.1';
    if (typeof pedirProp === 'function') window.pedirProp = () => Promise.resolve('1.1');
    dopCorregir('ao.vmax'); await esp(320);
    o.aoVmax = (_dop && _dop.ao) ? _dop.ao.vmax : null;
    window.prompt = () => '0.6';
    if (typeof pedirProp === 'function') window.pedirProp = () => Promise.resolve('0.6');
    dopCorregir('gen.vel'); await esp(360);
    o.genVel = (_dop && _dop.gen) ? _dop.gen.vel : null;
    window.prompt = pR; if (pp) window.pedirProp = pp;
    const c = g('dop-cajon');
    o.cajonExiste = !!c;
    o.cajonVisible = !!(c && c.style.display !== 'none');
    o.cajonPadre = c && c.parentElement ? (c.parentElement.id || c.parentElement.tagName) : null;
    o.diceSinAsignar = !!(c && (c.textContent||'').indexOf('sin asignar') > -1);
    o.textoCajon = c ? (c.textContent||'').replace(/\s+/g,' ').trim().slice(0,420) : null;
    /* cuantos cajones hay en el documento: si hay dos, la referencia vieja puede ser la muerta */
    o.nCajones = document.querySelectorAll('#dop-cajon').length;
    o.nCajonesTodos = document.querySelectorAll('[id$="dop-cajon"]').length;

    /* ===== LA PREGUNTA QUE DECIDE SI HAY UN DEFECTO: con el visor OCULTO, una medicion nueva
       llega al cajon cuando se vuelve? Si al volver el cajon muestra datos VIEJOS, es un defecto
       del producto: la TAREA 1 promete que volver deja todo donde estaba. ===== */
    cineOcultar(); await esp(400);
    o.trasOcultar_oculto = _cineOculto;
    window.prompt = () => '2.4';
    if (typeof pedirProp === 'function') window.pedirProp = () => Promise.resolve('2.4');
    dopCorregir('ao.vmax'); await esp(400);
    o.conOculto_aoVmax = (_dop && _dop.ao) ? _dop.ao.vmax : null;
    const cO = g('dop-cajon');
    o.conOculto_cajonDice24 = !!(cO && (cO.textContent||'').indexOf('2.40') > -1);
    cineVolver(); await esp(500);
    const cV = g('dop-cajon');
    o.trasVolver_cajonDice24 = !!(cV && (cV.textContent||'').indexOf('2.40') > -1);
    o.trasVolver_diceSinAsignar = !!(cV && (cV.textContent||'').indexOf('sin asignar') > -1);
    o.trasVolver_texto = cV ? (cV.textContent||'').replace(/\s+/g,' ').trim().slice(0,320) : null;
    window.prompt = pR;
  } catch (e) { o.err.push(String(e && e.message || e)); }
  return o;
})()
