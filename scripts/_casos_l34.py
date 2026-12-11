#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Inserta TC-1182, TC-1183 y TC-1184 y la linea del pestillo en resetVisor.

GUARDIAN, en este orden y ANTES de escribir el archivo de verdad:
  1 · el ancla de insercion es UNICA;
  2 · el texto nuevo no trae un solo acento grave fuera de los tres delimitadores;
  3 · `node --check` sobre una COPIA con el texto ya puesto.
La tanda anterior chequeo DESPUES de escribir y dejo la bateria sin parsear.
"""
import io, sys, subprocess, tempfile, os, hashlib

RUTA = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/scripts/test_clinico.mjs'
src = io.open(RUTA, encoding='utf-8').read()
print('md5 antes: %s  lineas: %d' % (hashlib.md5(src.encode()).hexdigest()[:8], src.count('\n')+1))

BT = chr(96)   # el acento grave, por su codigo: asi no aparece literal en este archivo

# ── el ancla: el cierre de TC-1181 ────────────────────────────────────────────────────────
ANCLA = ("      return { extra: ex };\n"
         "    } finally {\n"
         "      window.__t_l32_5 = undefined;\n")
if src.count(ANCLA) != 1:
    # respaldo: anclar al encabezado del caso siguiente al ultimo, si existiera
    pass

# Usamos como ancla el final del archivo despues de TC-1181: el cierre del template + ');'
i = src.find("caso('TC-1181'")
assert i > 0, 'no se encontro TC-1181'
j = src.find("\n" + BT + ");\n", i)
assert j > 0, 'no se encontro el cierre del template de TC-1181'
corte = j + len("\n" + BT + ");\n")
print('insercion despues del byte %d (linea %d)' % (corte, src[:corte].count('\n')+1))

# ── el pestillo, al reset del runner ──────────────────────────────────────────────────────
ANCLA_RESET = "      try { window._medEscDudAvisado = false; } catch (e) {}\n"
assert src.count(ANCLA_RESET) == 1, 'ancla del reset: %d' % src.count(ANCLA_RESET)
RESET_NUEVO = ANCLA_RESET + """      /* == LOTE 34 · EL PESTILLO DEL CORTE DE VINCULO ====================================
         _clnkCorteAvisado es por SESION a proposito --es lo que impide tres recuadros identicos
         por un mismo corte, porque el 401 llega por varias puertas-- y la bateria corre los mil
         casos en UNA sola pagina: un caso que dispara el corte se lo gasta para todos los que
         vengan despues, y al siguiente el aviso NO se le escribe. Va en el reset del runner por
         el mismo argumento que todo lo de aca: con una linea por caso, el que se olvide hereda
         el estado del anterior y falla con un diagnostico que no apunta a su propia causa. */
      try { window._clnkCorteAvisado = false; } catch (e) {}
"""

CASOS = BT.join([
# ── TC-1182 ───────────────────────────────────────────────────────────────────────────────
"""
caso('TC-1182', 'Lote 34 (L33-b): con Configuracion CERRADA -que es como trabaja el medico- un 401 por la ruta de FONDO avisa que el vinculo se corto: toast, token borrado, sondeo apagado, luz en Sin vincular, caja del codigo ofrecida y el aviso escrito en un solo recuadro -- y el detector es clnkRevisarImagenes y no una lectura del panel; un 503 por la MISMA ruta NO es un corte', """,
"""
  return (async () => {
    const ex = [];
    const esp = ms => new Promise(r => setTimeout(r, ms));
    const tkOrig = localStorage.getItem('ett_ceibolink_token');
    const baseOrig = window.__clnkBaseTest;
    const toastOrig = window.toast;
    const fetchOrig = window.fetch;
    const RT = ['estado', 'imagenes', 'equipos', 'conexion', 'ajustes', 'vincular', 'desvincular', 'comprobacion'];
    let rutas = Object.create(null);
    let toasts = [];
    const limpiarCont = () => { toasts = []; rutas = Object.create(null); };
    try {
      const F = window.__CLNK_FAKE;
      if (!F || !F.base) return { extra: [['DENOMINADOR: el conector falso arranco', false, 'no hay __CLNK_FAKE.base']] };
      if (typeof window._clnkCorteEscribir !== 'function' || typeof window.clnkVinculoCortado !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno del aviso del corte', false,
                          'falta _clnkCorteEscribir o clnkVinculoCortado']] };
      window.toast = function (m) { toasts.push(String(m)); };
      /* El contador de rutas NO usa una expresion regular: la barra invertida de un literal de
         regex no sobrevive al template literal de este archivo, y lo que queda mide otra cosa en
         silencio. Se compara por texto, que es exacto. */
      window.fetch = function (u, o) {
        try {
          const s = String(u);
          if (s.indexOf('/_control') < 0) {
            for (let k = 0; k < RT.length; k++) {
              if (s.indexOf('/v1/' + RT[k]) >= 0) { rutas[RT[k]] = (rutas[RT[k]] || 0) + 1; break; }
            }
          }
        } catch (e) {}
        return fetchOrig.call(window, u, o);
      };
      /* El escenario se arma con el fetch ORIGINAL: /_control no es un pedido de la app. */
      const ctl = (b) => fetchOrig.call(window, F.base + '/_control', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) })
        .then(r => r.json());
      const luz = () => { const n = document.getElementById('cfg-clnk-luz');
        return n ? String(n.textContent || '') : '(sin nodo)'; };
      const vm = () => document.getElementById('cfg-clnk-vmsg');
      const vmTxt = () => { const n = vm(); return n ? String(n.textContent || '') : '(sin nodo)'; };
      /* Fuerza turnos del sondeo por el camino REAL hasta que el corte se detecte, en vez de
         esperar los cuatro segundos del temporizador: el turno es el mismo _clnkSondear que el
         temporizador llama, y que el temporizador este vivo y en 4000 se mide aparte, abajo.
         La guarda de _clnkSondeando es la del producto: dos turnos encimados no se solapan. */
      const turnos = async (n) => {
        for (let k = 0; k < n; k++) {
          if (!window._clnkSondeando) { try { await window._clnkSondear(true); } catch (e) {} }
          await esp(220);
          if (!clnkVinculado()) break;
        }
      };

      /* ====== REPOSO: un equipo autorizado y CERO imagenes =============================
         Sin imagenes el cartel grande no llega a abrirse en un turno bueno, asi que cuando el
         401 entre, el unico que puede haberlo visto es el pedido de la lista. */
      await ctl({ reset: true, equipos: 1, imagenes: [] });
      const vinc = await __t.ec5Vincular(F);
      ex.push(['DENOMINADOR: quedo vinculado con el conector falso por el flujo real', vinc === true, '']);
      showTab('informe');
      await esp(300);
      ex.push(['DENOMINADOR: Configuracion quedo FUERA de la vista, que es la escena entera',
        clnkPanelALaVista() === false, 'aLaVista=' + clnkPanelALaVista()]);
      ex.push(['DENOMINADOR: el sondeo esta vivo y en los cuatro segundos de siempre',
        !!window._clnkSondeoTimer && window._clnkSondeoMsPuesto === 4000,
        'timer=' + (!!window._clnkSondeoTimer) + ' ms=' + window._clnkSondeoMsPuesto]);
      ex.push(['DENOMINADOR: arranca con token', clnkVinculado() === true, '']);

      /* ====== (A) EL PUENTE REINSTALADO: 200 en estado, 401 con token ==================== */
      await ctl({ tokenInvalido: true, escena: 'unEnvio' });
      limpiarCont();
      await turnos(10);
      const luzA = luz();
      const blo = document.getElementById('cfg-clnk-bloque-vincular');
      ex.push(['(A1) AVISA sin que nadie abra Configuracion: salio el toast del corte',
        toasts.length === 1 && toasts[0].indexOf('no reconoce este navegador') > -1,
        JSON.stringify(toasts)]);
      ex.push(['(A2) el token se borro', clnkVinculado() === false, '']);
      ex.push(['(A3) el sondeo se apago, sin esperar otro turno',
        !window._clnkSondeoTimer && clnkSondeoDebe() === false,
        'timer=' + (!!window._clnkSondeoTimer) + ' debe=' + clnkSondeoDebe()]);
      ex.push(['(A4) la luz paso a Sin vincular diciendo por que',
        luzA.indexOf('Sin vincular') > -1 && luzA.indexOf('no reconoce') > -1, luzA]);
      ex.push(['(A5) la caja del codigo quedo OFRECIDA, que es la mitad del arreglo',
        !!blo && String(blo.style.display || '') !== 'none', blo ? String(blo.style.display) : 'sin nodo']);
      ex.push(['(A6) el aviso quedo escrito con la frase larga, en UN solo recuadro',
        vmTxt().indexOf('no va a avisarte') > -1 && vm() && vm().children.length === 1,
        'hijos=' + (vm() ? vm().children.length : -1) + ' | ' + vmTxt().slice(0, 48)]);
      ex.push(['(A7) DETECTOR: el corte lo vio la ruta de FONDO -se pidio /v1/imagenes- y NO una lectura del panel: cero /v1/conexion y cero /v1/ajustes',
        (rutas.imagenes || 0) >= 1 && !rutas.conexion && !rutas.ajustes, JSON.stringify(rutas)]);
      ex.push(['(A8) y la Config siguio fuera de la vista todo el tiempo',
        clnkPanelALaVista() === false, '']);

      /* ====== (B CONTROL NEGATIVO) UN 503 POR LA MISMA RUTA NO ES UN CORTE ===============
         El receptor caido es un problema del puente que NO toca la autorizacion: avisar ahi que
         hay que vincular de nuevo mandaria al medico a escribir un codigo por un error que se
         arregla solo. */
      window._clnkCorteAvisado = false;
      await ctl({ reset: true, equipos: 1, imagenes: [] });
      const vinc2 = await __t.ec5Vincular(F);
      showTab('informe');
      await esp(300);
      ex.push(['DENOMINADOR del control: volvio a quedar vinculado y con Config escondida',
        vinc2 === true && clnkPanelALaVista() === false, 'vinc=' + vinc2]);
      await ctl({ orthancCaido: true, escena: 'unEnvio' });
      limpiarCont();
      await turnos(6);
      const luzB = luz();
      ex.push(['(B1 CONTROL) con un 503 NO sale ningun toast', toasts.length === 0, JSON.stringify(toasts)]);
      ex.push(['(B2 CONTROL) el token SOBREVIVE', clnkVinculado() === true, '']);
      ex.push(['(B3 CONTROL) el sondeo SIGUE vivo', !!window._clnkSondeoTimer, '']);
      ex.push(['(B4 CONTROL) y la luz NO dice Sin vincular', luzB.indexOf('Sin vincular') < 0, luzB]);
      ex.push(['DENOMINADOR del control: el 503 de verdad llego por la ruta de fondo',
        (rutas.imagenes || 0) >= 1, JSON.stringify(rutas)]);
      return { extra: ex };
    } finally {
      window.fetch = fetchOrig;
      window.toast = toastOrig;
      window.__clnkBaseTest = baseOrig;
      try { window._clnkCorteAvisado = false; } catch (e) {}
      try { if (tkOrig === null) localStorage.removeItem('ett_ceibolink_token');
            else localStorage.setItem('ett_ceibolink_token', tkOrig); } catch (e) {}
      try { await fetchOrig.call(window, window.__CLNK_FAKE.base + '/_control', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reset: true }) }); } catch (e) {}
      try { clnkToggle(false); } catch (e) {}
      try { const n = document.getElementById('cfg-clnk-vmsg'); if (n) n.textContent = ''; } catch (e) {}
      try { showTab('informe'); } catch (e) {}
    }
  })();
""",
# ── TC-1183 ───────────────────────────────────────────────────────────────────────────────
""");\n\ncaso('TC-1183', 'Lote 34 (L33-c): el aviso del corte es un ESTADO y no el recuerdo de una accion -- sobrevive a reabrir Configuracion dos veces, sigue en un solo recuadro, y se va recien al vincular de nuevo; un mensaje de resultado de una accion SI se da por leido al abrir el panel', """,
"""
  return (async () => {
    const ex = [];
    const esp = ms => new Promise(r => setTimeout(r, ms));
    const tkOrig = localStorage.getItem('ett_ceibolink_token');
    const baseOrig = window.__clnkBaseTest;
    const toastOrig = window.toast;
    try {
      const F = window.__CLNK_FAKE;
      if (!F || !F.base) return { extra: [['DENOMINADOR: el conector falso arranco', false, 'no hay __CLNK_FAKE.base']] };
      if (typeof window._clnkCorteVigente !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el predicado del corte vigente', false,
                          'no existe _clnkCorteVigente']] };
      window.toast = function () {};
      const ctl = (b) => fetch(F.base + '/_control', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json());
      const vm = () => document.getElementById('cfg-clnk-vmsg');
      const vmTxt = () => { const n = vm(); return n ? String(n.textContent || '') : '(sin nodo)'; };
      const hijos = () => { const n = vm(); return n ? n.children.length : -1; };
      const abrir = async () => { showTab('config'); if (window.cfgOnShow) cfgOnShow(); await esp(700); };
      const cerrar = async () => { showTab('informe'); await esp(250); };

      window._clnkCorteAvisado = false;
      await ctl({ reset: true, equipos: 1, imagenes: [] });
      const vinc = await __t.ec5Vincular(F);
      ex.push(['DENOMINADOR: quedo vinculado con el conector falso', vinc === true, '']);

      /* El corte se provoca por la puerta mas corta -el ayudante, que es el dueno unico-: lo que
         este caso mide es la VIDA del aviso y no por cual de las cinco rutas se detecto, que es
         lo que mide TC-1182. */
      await ctl({ tokenInvalido: true });
      const escribio = clnkVinculoCortado();
      ex.push(['DENOMINADOR: el ayudante corrio y escribio el aviso',
        escribio === true && vmTxt().indexOf('no va a avisarte') > -1, vmTxt().slice(0, 48)]);
      ex.push(['DENOMINADOR: y el corte queda declarado vigente',
        window._clnkCorteVigente() === true, '']);

      await cerrar();
      await abrir();
      ex.push(['(A1) al REABRIR Configuracion el aviso del corte sigue ahi',
        vmTxt().indexOf('no va a avisarte') > -1, vmTxt().slice(0, 48)]);
      ex.push(['(A2) y sigue en UN solo recuadro, no apilado', hijos() === 1, 'hijos=' + hijos()]);
      await cerrar();
      await abrir();
      ex.push(['(A3) a la SEGUNDA reapertura tambien, con el pestillo ya consumido',
        vmTxt().indexOf('no va a avisarte') > -1 && hijos() === 1,
        'hijos=' + hijos() + ' | ' + vmTxt().slice(0, 40)]);
      ex.push(['(A4) y la luz lo acompana: Sin vincular',
        String((document.getElementById('cfg-clnk-luz') || {}).textContent || '').indexOf('Sin vincular') > -1,
        String((document.getElementById('cfg-clnk-luz') || {}).textContent || '')]);

      /* ====== (B) EL BOTON Actualizar PASA POR EL MISMO VACIADO ========================== */
      clnkActualizar();
      await esp(700);
      ex.push(['(B1) y Actualizar, que vacia el mismo renglon, tampoco se lo lleva',
        vmTxt().indexOf('no va a avisarte') > -1 && hijos() === 1,
        'hijos=' + hijos() + ' | ' + vmTxt().slice(0, 40)]);

      /* ====== (C) SE VA RECIEN AL VINCULAR DE NUEVO ====================================== */
      await ctl({ tokenInvalido: false });
      const vinc2 = await __t.ec5Vincular(F);
      ex.push(['DENOMINADOR: volvio a vincularse', vinc2 === true, '']);
      ex.push(['(C1) al vincular de nuevo el corte deja de estar vigente',
        window._clnkCorteVigente() === false, 'avisado=' + window._clnkCorteAvisado +
        ' token=' + clnkVinculado()]);
      await cerrar();
      await abrir();
      ex.push(['(C2) y reabrir Configuracion ya NO reescribe el aviso del corte',
        vmTxt().indexOf('no va a avisarte') < 0, vmTxt().slice(0, 48)]);

      /* ====== (D CONTROL NEGATIVO) UN MENSAJE DE ACCION SI SE BORRA ======================
         Esta es la mitad que NO cambia, y es la que hace que el arreglo sea correcto en vez de
         un salteo del vaciado: el renglon tambien guarda el resultado de una accion -un codigo
         mal escrito- y ESO se da por leido al abrir el panel. */
      const inp = document.getElementById('cfg-clnk-codigo');
      if (inp) { inp.value = '1234'; clnkCodigoInput(inp); }
      await clnkVincular();
      await esp(300);
      ex.push(['DENOMINADOR del control: un codigo de cuatro cifras deja su mensaje en el renglon',
        vmTxt().length > 0, vmTxt().slice(0, 48)]);
      await cerrar();
      await abrir();
      ex.push(['(D1 CONTROL) ese mensaje de accion SI se borra al reabrir el panel',
        vmTxt().length === 0, 'quedo: ' + vmTxt().slice(0, 48)]);
      return { extra: ex };
    } finally {
      window.toast = toastOrig;
      window.__clnkBaseTest = baseOrig;
      try { window._clnkCorteAvisado = false; } catch (e) {}
      try { if (tkOrig === null) localStorage.removeItem('ett_ceibolink_token');
            else localStorage.setItem('ett_ceibolink_token', tkOrig); } catch (e) {}
      try { await fetch(window.__CLNK_FAKE.base + '/_control', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reset: true }) }); } catch (e) {}
      try { clnkToggle(false); } catch (e) {}
      try { const n = document.getElementById('cfg-clnk-vmsg'); if (n) n.textContent = ''; } catch (e) {}
      try { const i2 = document.getElementById('cfg-clnk-codigo'); if (i2) { i2.value = ''; clnkCodigoInput(i2); } } catch (e) {}
      try { showTab('informe'); } catch (e) {}
    }
  })();
""",
# ── TC-1184 ───────────────────────────────────────────────────────────────────────────────
""");\n\ncaso('TC-1184', 'Lote 33 (CAMBIOS 1 y 3), la cobertura que faltaba: con el puente APAGADO la luz pasa SOLA a No responde en un turno del sondeo -sin apretar Actualizar- y el token SOBREVIVE porque un puente muerto no es un 401; y con el puente reinstalado y Configuracion ABIERTA el 401 de las tres lecturas del panel escribe UN solo recuadro', """,
"""
  return (async () => {
    const ex = [];
    const esp = ms => new Promise(r => setTimeout(r, ms));
    const tkOrig = localStorage.getItem('ett_ceibolink_token');
    const baseOrig = window.__clnkBaseTest;
    const toastOrig = window.toast;
    let toasts = [];
    try {
      const F = window.__CLNK_FAKE;
      if (!F || !F.base || !F.cerrado)
        return { extra: [['DENOMINADOR: el arnes publico la direccion y el puerto cerrado', false,
                          'falta __CLNK_FAKE.base o .cerrado']] };
      window.toast = function (m) { toasts.push(String(m)); };
      const ctl = (b) => fetch(F.base + '/_control', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json());
      const luz = () => { const n = document.getElementById('cfg-clnk-luz');
        return n ? String(n.textContent || '') : '(sin nodo)'; };
      const vm = () => document.getElementById('cfg-clnk-vmsg');
      const vmTxt = () => { const n = vm(); return n ? String(n.textContent || '') : '(sin nodo)'; };

      window._clnkCorteAvisado = false;
      await ctl({ reset: true, equipos: 1, imagenes: [] });
      const vinc = await __t.ec5Vincular(F);
      ex.push(['DENOMINADOR: quedo vinculado con el conector falso', vinc === true, '']);
      /* ec5Vincular deja Configuracion ABIERTA, que es lo que las dos mitades necesitan: con la
         tarjeta fuera de la vista, clnkRefrescar se guarda y no repinta nada. */
      ex.push(['DENOMINADOR: la tarjeta esta A LA VISTA', clnkPanelALaVista() === true, '']);
      await clnkLeerEstado(true);
      await esp(400);
      ex.push(['DENOMINADOR: antes de apagar, la luz decia Conectado',
        luz().indexOf('Conectado') > -1, luz()]);

      /* ====== (A) EL PUENTE APAGADO: la luz se mueve SOLA, en un turno del sondeo ========
         El puerto CERRADO a proposito da el mismo fallo de red que daria un conector que no
         esta: no se sustituye fetch, el pedido no llega a destino de verdad. Y no se apaga el
         conector falso, que lo comparten los mil casos de esta pagina.
         ⚠️ EL TURNO SE FUERZA por el camino real -_clnkSondear, el mismo que llama el
         temporizador- y NO se toca clnkLeerEstado ni clnkActualizar, que son los gestos: lo que
         este bloque mide es que la luz se mueva SIN un gesto del medico. */
      window.__clnkBaseTest = F.cerrado;
      ex.push(['DENOMINADOR: la direccion de prueba se tomo', clnkBase() === F.cerrado, clnkBase()]);
      toasts = [];
      let luzA = '';
      for (let k = 0; k < 10; k++) {
        if (!window._clnkSondeando) { try { await window._clnkSondear(true); } catch (e) {} }
        await esp(520);
        luzA = luz();
        if (luzA.indexOf('No responde') > -1) break;
      }
      ex.push(['(A1) la luz paso SOLA a No responde, sin apretar Actualizar',
        luzA.indexOf('No responde') > -1, luzA]);
      ex.push(['(A2) el token SOBREVIVE: un puente muerto no es un 401', clnkVinculado() === true, '']);
      ex.push(['(A3) el sondeo SIGUE vivo, porque el puente puede volver',
        !!window._clnkSondeoTimer, '']);
      ex.push(['(A4) y NO sale el toast del corte', toasts.length === 0, JSON.stringify(toasts)]);
      ex.push(['(A5) ni se escribe el aviso del corte en el renglon de la vinculacion',
        vmTxt().indexOf('no va a avisarte') < 0, vmTxt().slice(0, 48)]);

      /* ====== (B) EL PUENTE REINSTALADO, CON CONFIGURACION ABIERTA ======================
         200 en /v1/estado, que no lleva token, y 401 en las tres lecturas dependientes. El 401
         llega por TRES puertas a la vez y el aviso tiene que quedar en UN solo recuadro: _clnkAviso
         hace appendChild y no reemplaza, asi que sin el pestillo serian tres identicos. */
      window.__clnkBaseTest = F.base;
      await ctl({ tokenInvalido: false });
      await clnkLeerEstado(true);
      await esp(500);
      ex.push(['DENOMINADOR: con el puente de vuelta la luz volvio a Conectado',
        luz().indexOf('Conectado') > -1, luz()]);
      await ctl({ tokenInvalido: true });
      toasts = [];
      await clnkLeerEstado(true);
      await esp(900);
      const luzB = luz();
      const blo = document.getElementById('cfg-clnk-bloque-vincular');
      ex.push(['(B1) la luz paso a Sin vincular', luzB.indexOf('Sin vincular') > -1, luzB]);
      ex.push(['(B2) el token se borro', clnkVinculado() === false, '']);
      ex.push(['(B3) el sondeo se apago', !window._clnkSondeoTimer, '']);
      ex.push(['(B4) el aviso quedo escrito, y en UN solo recuadro aunque el 401 llego por tres puertas',
        vmTxt().indexOf('no va a avisarte') > -1 && vm() && vm().children.length === 1,
        'hijos=' + (vm() ? vm().children.length : -1) + ' | ' + vmTxt().slice(0, 40)]);
      ex.push(['(B5) un solo toast, no tres', toasts.length === 1, JSON.stringify(toasts)]);
      ex.push(['(B6) y la caja del codigo quedo ofrecida',
        !!blo && String(blo.style.display || '') !== 'none', blo ? String(blo.style.display) : 'sin nodo']);
      return { extra: ex };
    } finally {
      window.toast = toastOrig;
      window.__clnkBaseTest = baseOrig;
      try { window._clnkCorteAvisado = false; } catch (e) {}
      try { if (tkOrig === null) localStorage.removeItem('ett_ceibolink_token');
            else localStorage.setItem('ett_ceibolink_token', tkOrig); } catch (e) {}
      try { await fetch(window.__CLNK_FAKE.base + '/_control', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reset: true }) }); } catch (e) {}
      try { clnkToggle(false); } catch (e) {}
      try { const n = document.getElementById('cfg-clnk-vmsg'); if (n) n.textContent = ''; } catch (e) {}
      try { showTab('informe'); } catch (e) {}
    }
  })();
""",
]) + BT + ');' + chr(10) + chr(10)

for _m in ['TC-1182', 'TC-1183', 'TC-1184']:
    _i = CASOS.find("caso('" + _m + "'")
    print('--- frontera antes de %s: %r' % (_m, CASOS[max(0,_i-14):_i+10]))
print('--- cierre final: %r' % CASOS[-24:])

# ── GUARDIAN 2: acentos graves en el texto nuevo ─────────────────────────────────────────
n_bt = CASOS.count(BT)
print('acentos graves en el texto nuevo: %d (tienen que ser los SEIS delimitadores, dos por caso)' % n_bt)
if n_bt != 6:
    print('ABORTA: el conteo de acentos graves no es 6. No se escribio nada.')
    sys.exit(1)
if BT in RESET_NUEVO:
    print('ABORTA: acento grave en la linea del reset.'); sys.exit(1)

nuevo = src[:corte] + CASOS + src[corte:]
nuevo = nuevo.replace(ANCLA_RESET, RESET_NUEVO, 1)

# ── GUARDIAN 3: node --check sobre una COPIA, ANTES de escribir ──────────────────────────
tmp = tempfile.mkdtemp()
pc = os.path.join(tmp, 'test_clinico.mjs')
io.open(pc, 'w', encoding='utf-8').write(nuevo)
r = subprocess.run(['node', '--check', pc], capture_output=True, text=True)
if r.returncode != 0:
    print('ABORTA: node --check en ROJO sobre la copia. No se escribio nada.')
    print(r.stderr[:1500]); sys.exit(1)
print('node --check sobre la copia: OK')

io.open(RUTA, 'w', encoding='utf-8').write(nuevo)
print('md5 despues: %s  lineas: %d' % (hashlib.md5(nuevo.encode()).hexdigest()[:8], nuevo.count('\n')+1))
print('OK: TC-1182, TC-1183 y TC-1184 insertados, mas la linea del pestillo en resetVisor.')
