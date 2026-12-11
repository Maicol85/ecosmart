/* Cuerpo de la sonda del lote 34. Se inyecta con pg.evaluate y define window.__L34.
   Sin acentos graves: la trampa de cincuenta tandas. */
(function () {
  var esp = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var L = {};
  L.toasts = [];
  L.rutas = Object.create(null);
  L.base = '';

  L.ctrl = async function (b) {
    var r = await window.__l34fetch(L.base + '/_control',
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    return r.json();
  };
  L.reset = function () { L.toasts = []; L.rutas = Object.create(null); };
  L.rutasDe = function () {
    var o = {}; Object.keys(L.rutas).forEach(function (k) { o[k] = L.rutas[k]; }); return o;
  };
  /* Config a la vista: `offsetParent` es null para todo lo que esta en un `display:none`,
     que es como la app esconde una pestana. Es la misma pregunta que se hace `clnkRefrescar`. */
  L.cfgAbierta = function () {
    var n = document.getElementById('cfg-clnk-luz');
    return n ? (n.offsetParent !== null) : null;
  };
  L.luz = function () {
    var n = document.getElementById('cfg-clnk-luz');
    return n ? String(n.textContent || '').replace(/\s+/g, ' ').trim() : '(sin nodo)';
  };
  L.vmsg = function () {
    var n = document.getElementById('cfg-clnk-vmsg');
    return n ? String(n.textContent || '').replace(/\s+/g, ' ').trim() : '(sin nodo)';
  };
  /* ⚠️ SE MIRA EL `display` QUE ESCRIBE `clnkRender`, NO LA VISIBILIDAD CALCULADA, y la
     diferencia es toda la escena C: con Configuracion CERRADA todo el panel esta en
     `display:none`, asi que la visibilidad calculada daria false SIEMPRE y no distinguiria
     «la app ofrece el codigo» de «el panel no esta a la vista». */
  L.cajaCodigo = function () {
    var n = document.getElementById('cfg-clnk-bloque-vincular');
    if (!n) return '(sin nodo)';
    return String(n.style.display || '') !== 'none';
  };
  L.estado = function () {
    return {
      token: (function () { try { return !!clnkVinculado(); } catch (e) { return 'ERR'; } })(),
      sondeoDebe: (function () { try { return !!clnkSondeoDebe(); } catch (e) { return 'ERR'; } })(),
      timerVivo: (function () { try { return !!window.clnkSondeoSync && !!_clnkSondeoTimer; } catch (e) { return 'ERR'; } })(),
      luz: L.luz(), vmsg: L.vmsg(), caja: L.cajaCodigo(), cfg: L.cfgAbierta(),
      toasts: L.toasts.slice(), rutas: L.rutasDe(),
      corteVigente: (function () { try { return !!_clnkCorteVigente(); } catch (e) { return 'SIN-AYUDANTE'; } })(),
      hayAyudante: (typeof window._clnkCorteEscribir === 'function')
    };
  };

  L.cerrarCfg = async function () {
    try { showTab('informe'); } catch (e) {}
    await esp(300);
  };
  L.abrirCfg = async function () {
    try { showTab('config'); if (window.cfgOnShow) cfgOnShow(); } catch (e) {}
    await esp(900);
  };

  /* Vincula por el flujo REAL: el token es de EcoSmart, asi que vinculado:true del falso
     no alcanza -- lo pago la primera corrida de la sonda de ECO-CONECTOR-5. */
  L.vincular = async function (codigo) {
    await L.abrirCfg();
    var cod = document.getElementById('cfg-clnk-codigo');
    if (!cod) return false;
    cod.value = codigo;
    cod.dispatchEvent(new Event('input', { bubbles: true }));
    await clnkVincular();
    await esp(1200);
    return !!clnkVinculado();
  };

  L.prep = async function (basePuerto, codigo) {
    L.base = basePuerto;
    try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {}
    try { if (typeof cerrarAvisoEco === 'function') cerrarAvisoEco(); } catch (e) {}
    var lo = document.getElementById('login-overlay'); if (lo) lo.style.display = 'none';
    window.__clnkBaseTest = basePuerto;
    window.alert = function () {};
    window.confirm = function () { return true; };
    window.toast = function (m) { L.toasts.push(String(m)); };
    try { localStorage.setItem('ett_view_mode', 'avanzado'); if (typeof applyViewMode === 'function') applyViewMode(); } catch (e) {}
    try { localStorage.removeItem('ett_ceibolink_token'); clnkToggle(true); } catch (e) {}
    await L.ctrl({ reset: true, equipos: 1, imagenes: [] });
    var ok = await L.vincular(codigo);
    await L.cerrarCfg();
    L.reset();
    return { vinculado: ok, cfgAbierta: L.cfgAbierta() };
  };

  L.relink = async function (codigo) {
    await L.ctrl({ tokenInvalido: false, orthancCaido: false, imagenes: [] });
    var ok = await L.vincular(codigo);
    await L.cerrarCfg();
    L.reset();
    return ok;
  };

  window.__L34 = L;
  return 'listo';
})();
