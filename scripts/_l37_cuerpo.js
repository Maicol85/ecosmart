/* Cuerpo de la sonda del lote 37. Se inyecta con pg.evaluate y define window.__L37.
   Sin acentos graves: la trampa de cincuenta tandas, pagada tres veces en este mismo lote. */
(function () {
  var esp = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var L = {};
  L.toasts = [];
  L.base = '';

  L.ctrl = async function (b) {
    var r = await window.__l37fetch(L.base + '/_control',
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    return r.json();
  };
  L.reset = function () { L.toasts = []; };

  L.cfgAbierta = function () {
    var n = document.getElementById('cfg-clnk-luz');
    return n ? (n.offsetParent !== null) : null;
  };
  L.cerrarCfg = async function () { try { showTab('informe'); } catch (e) {} await esp(300); };
  L.abrirCfg = async function () {
    try { showTab('config'); if (window.cfgOnShow) cfgOnShow(); } catch (e) {}
    await esp(900);
  };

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

  /* ── el estado del VISOR, que es lo que casi todas las escenas de este lote miran ── */
  L.visor = function () {
    var ov = document.getElementById('cine-ov');
    var vis = !!(ov && getComputedStyle(ov).display !== 'none' && ov.getBoundingClientRect().height > 0);
    var sl = document.getElementById('img-visor-slot');
    return {
      existe: !!ov,
      aLaVista: vis,
      oculto: (function () { try { return !!_cineOculto; } catch (e) { return 'ERR'; } })(),
      datos: (function () { try { return !!_vistaA.datos; } catch (e) { return 'ERR'; } })(),
      ocultas: (function () { try { return cineVistasOcultas(); } catch (e) { return 'ERR'; } })(),
      cartelito: (function () { var f = document.getElementById('cine-volver-fijo');
        return !!(f && f.classList.contains('cine-volver-on')); })(),
      renglon: !!(sl && sl.querySelector('button')),
      /* clnkAvisoHayOtraPregunta devuelve el id del bloqueante o cadena vacia: es LA
         respuesta de A4, y se pregunta al dueño en vez de derivarla de nuevo. */
      bloqueante: (function () { try { return clnkAvisoHayOtraPregunta(); } catch (e) { return 'ERR'; } })()
    };
  };

  /* ── el estado del CARTEL de CeiboLink y, sobre todo, de su primer boton ── */
  L.cartel = function () {
    var ov = document.getElementById('clnkav-ov');
    var abierto = !!(ov && getComputedStyle(ov).display !== 'none');
    var b1 = document.getElementById('clnkav-b1');
    var b2 = document.getElementById('clnkav-b2');
    var cs = b1 ? getComputedStyle(b1) : null;
    return {
      abierto: abierto,
      marcaAbierto: (function () { try { return !!_clnkAvisoAbierto; } catch (e) { return 'ERR'; } })(),
      titulo: (function () { var t = document.getElementById('clnkav-title');
        return t ? String(t.textContent || '').trim() : '(sin nodo)'; })(),
      texto: (function () { var t = document.getElementById('clnkav-txt');
        return t ? String(t.textContent || '').replace(/\s+/g, ' ').trim() : '(sin nodo)'; })(),
      cuerpo: (function () { var c = document.getElementById('clnkav-cuerpo');
        return (c && c.style.display !== 'none') ? String(c.textContent || '').replace(/\s+/g, ' ').trim() : ''; })(),
      b1: b1 ? {
        txt: String(b1.textContent || '').trim(),
        visible: cs.display !== 'none',
        disabled: !!b1.disabled,
        off: b1.classList.contains('clnk-av-off'),
        ariaDis: b1.getAttribute('aria-disabled'),
        title: b1.getAttribute('title') || '',
        opacidad: cs.opacity,
        /* LA PREGUNTA DE B2/B3: hay una funcion detras de este boton? Un boton visible,
           habilitado y SIN funcion es exactamente «azul y al tocarlo no hace nada». */
        hayFn: (function () { try { return typeof _clnkAvisoAccion.b1 === 'function'; } catch (e) { return 'ERR'; } })()
      } : null,
      b2: b2 ? { txt: String(b2.textContent || '').trim(), disabled: !!b2.disabled,
                 off: b2.classList.contains('clnk-av-off') } : null,
      burbuja: (function () { var b = document.getElementById('clnk-burbuja');
        return b ? { aLaVista: getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().height > 0,
                     txt: String(b.textContent || '').replace(/\s+/g, ' ').trim() } : null; })(),
      nota: (function () { var n = document.getElementById('cfg-clnk-llego');
        return n ? String(n.textContent || '').replace(/\s+/g, ' ').trim() : '(sin nodo)'; })()
    };
  };

  /* Un clic de verdad sobre el primer boton del cartel: va por el oyente delegado del
     documento, que es el camino real, y no llamando a la funcion a mano. */
  L.clicB1 = async function () {
    var b = document.getElementById('clnkav-b1');
    if (!b) return 'sin boton';
    b.click();
    await esp(700);
    return 'ok';
  };

  /* Un turno del sondeo, por el camino real. */
  L.sondear = async function (ms) {
    try { await _clnkSondear(); } catch (e) {}
    await esp(ms || 600);
  };

  /* El cineloop de prueba, el mismo molde que usan los casos del visor: un JPEG minimo por
     cuadro y una region 2D, para que el visor lo acepte sin leer un DICOM de verdad. */
  L.loopFalso = function (nombre, cuadros) {
    var jpg = new Uint8Array([255, 216, 255, 217]);
    var n = cuadros || 6;
    var frags = [];
    for (var i = 0; i < n; i++) frags.push(jpg);
    return { nombre: nombre, cuadros: n,
             d: { frags: frags, cols: 600, filas: 500, msCuadro: 40,
                  regiones: [{ ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 500, tipo: 1 }] } };
  };

  /* ── A1: ADJUNTAR POR EL CAMINO REAL DE CeiboLink ─────────────────────────
     clnkAdjuntarAlEstudio es la puerta que el boton del cartel usa: baja el archivo del
     conector, lo clasifica y llega a dcmImgImportar(..., 'ceibolink'), que es donde vive la
     compuerta de A1. No se simula ni se llama a un ayudante inventado. */
  L.adjuntar = async function (ids) {
    var antes = L.visor();
    var err = '';
    try { await clnkAdjuntarAlEstudio(ids); } catch (e) { err = String(e && e.message || e); }
    await esp(2600);
    var v = L.visor();
    return { err: err, antesALaVista: antes.aLaVista, aLaVista: v.aLaVista,
             datos: v.datos, oculto: v.oculto, cartelito: v.cartelito,
             /* el cineloop TIENE que haber entrado igual: lo que A1 saca es la ventana, no el
                guardado. La cola de pendientes es donde queda hasta que se guarde el estudio. */
             enCola: (function () { try { return _cineHayPendientes(); } catch (e) { return 'ERR'; } })(),
             toasts: L.toasts.slice() };
  };

  /* CONTROL NEGATIVO de A1: el MISMO archivo, entrando como del pendrive. Se bajan los bytes
     del conector con el fetch crudo y se arma un File, que es exactamente lo que el <input>
     de elegir archivos entrega. Asi la unica diferencia entre las dos mediciones es el ORIGEN. */
  L.adjuntarPendrive = async function (id) {
    /* Se baja por `clnkPedir` con `bytes:true`, que es el MISMO camino que usa la vista previa
       de CeiboLink (y el unico que pasa el CORS del conector: un fetch crudo con el header del
       token dispara un preflight que el falso no responde). */
    var r = await clnkPedir('/v1/imagenes/' + encodeURIComponent(id) + '/archivo',
                            { conToken: true, bytes: true, espera: 30000 });
    if (!r || !r.ok || !r.datos) return { err: 'no se pudo bajar: ' + (r ? r.estado : 'sin r') };
    var buf = (r.datos.buffer ? r.datos.buffer : r.datos);
    var f = new File([buf], 'pendrive.dcm', { type: 'application/dicom' });
    var antes = L.visor();
    var err = '';
    try { await dcmImgImportar([f]); } catch (e) { err = String(e && e.message || e); }
    await esp(2600);
    var v = L.visor();
    return { err: err, bytes: (buf.byteLength || buf.length || 0), antesALaVista: antes.aLaVista,
             aLaVista: v.aLaVista, datos: v.datos, toasts: L.toasts.slice() };
  };

  /* Abre el visor por el camino explicito, que es el que A1 NO toca. */
  L.abrirVisor = async function () {
    try { _cineAbrir([L.loopFalso('explicito.dcm', 6)], 'bib'); } catch (e) { return String(e); }
    await esp(600);
    return L.visor();
  };

  L.minimizar = async function () {
    var b = document.getElementById('cine-minimizar');
    if (!b) return 'sin boton';
    b.click();
    await esp(500);
    try { showTab('informe'); } catch (e) {}
    await esp(200);
    try { cineVolverSync(); } catch (e) {}
    await esp(200);
    return L.visor();
  };

  window.__L37 = L;
  return 'listo';
})();
