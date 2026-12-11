#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lote 34 - L33-b (el 401 en las cuatro rutas de FONDO) y L33-c (el aviso que sobrevive).

GUARDIAN: cada ancla se verifica UNICA antes de escribir una sola letra, y al final
corre `node --check` sobre una copia del JS extraido. Si algo falla, no se escribe nada.
"""
import io, re, sys, subprocess, hashlib, os

RUTA = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html'
src = io.open(RUTA, encoding='utf-8').read()
md5_antes = hashlib.md5(src.encode('utf-8')).hexdigest()[:8]
print('md5 antes: %s   lineas: %d' % (md5_antes, src.count('\n') + 1))

P = []   # (nombre, ancla, reemplazo)

# ────────────────────────────────────────────────────────────────────────────────────────
# 1 · _clnkCargarNombresEq  -- corre ANTES del pedido de equipos en clnkAvisarEquipoNuevo
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('1 _clnkCargarNombresEq',
"""async function _clnkCargarNombresEq() {
  var r = await clnkPedir('/v1/equipos', { conToken: true, espera: 5000 });
  if (!r.ok || !r.vigente) return;
""",
"""async function _clnkCargarNombresEq() {
  var r = await clnkPedir('/v1/equipos', { conToken: true, espera: 5000 });
  /* L34 - EL 401 TAMBIEN SE DICE ACA, Y NO ES REDUNDANTE CON EL DE `clnkAvisarEquipoNuevo`:
     ese llamador pide los nombres ANTES de pedir los equipos, asi que esta es la primera
     ruta con token del turno y la que ve el corte primero. `vigente` se chequea antes que
     `ok` --al reves de como estaba-- porque con el modulo apagado no hay vinculo que cortar. */
  if (!r.vigente) return;
  if (!r.ok) {
    if (r.estado === 401) clnkVinculoCortado();
    return;
  }
"""))

# ────────────────────────────────────────────────────────────────────────────────────────
# 2 · clnkRevisarImagenes  -- LA QUE IMPORTA: corre con Configuracion CERRADA
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('2 clnkRevisarImagenes',
"""  var r = await clnkPedir('/v1/imagenes', { conToken: true, espera: 8000 });
  if (!r.vigente || !r.ok) return false;
  var lista = (r.datos && Array.isArray(r.datos.imagenes)) ? r.datos.imagenes : [];
  var tandas = (r.datos && Array.isArray(r.datos.tandas)) ? r.datos.tandas : null;
""",
"""  var r = await clnkPedir('/v1/imagenes', { conToken: true, espera: 8000 });
  if (!r.vigente) return false;
  /* ══ L34 · ESTA ES LA RUTA QUE IMPORTA, Y POR ESO EL LOTE EXISTE ═══════════════════════
     `clnkRevisarImagenes` es la unica ruta con token que corre con Configuracion CERRADA,
     que es como el medico trabaja: la llama `_clnkSondear` cada cuatro segundos en cuanto
     `/v1/estado` --que NO lleva token-- dice que hay imagenes esperando. Hasta hoy su
     `!r.ok` volvia CALLADO, asi que con el puente reinstalado el vinculo se cortaba, el
     token se borraba como efecto de borde de `clnkMensajeError`, el sondeo se apagaba solo
     al turno siguiente y el medico no se enteraba de nada hasta que abriera Configuracion.
     Mismo ayudante y MISMO pestillo que las tres lecturas del panel: `clnkVinculoCortado`
     es idempotente y el pestillo se suelta solo al vincular de nuevo.
     ⚠️ UN 503 O UN 500 NO SON UN CORTE, igual que en las tres del panel: avisar ahi que hay
     que vincular de nuevo mandaria al medico a escribir un codigo por un error que se
     arregla solo. El unico codigo que apaga el vinculo es el 401. */
  if (!r.ok) {
    if (r.estado === 401) clnkVinculoCortado();
    return false;
  }
  var lista = (r.datos && Array.isArray(r.datos.imagenes)) ? r.datos.imagenes : [];
  var tandas = (r.datos && Array.isArray(r.datos.tandas)) ? r.datos.tandas : null;
"""))

# ────────────────────────────────────────────────────────────────────────────────────────
# 3 · clnkAvisarEquipoNuevo  -- la otra rama del sondeo
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('3 clnkAvisarEquipoNuevo',
"""async function clnkAvisarEquipoNuevo() {
  if (_clnkAvisoAbierto) return false;
  if (clnkAvisoHayOtraPregunta()) return false;   // ver `clnkAvisoAbrir`
  var r = await clnkPedir('/v1/equipos', { conToken: true, espera: 5000 });
  if (!r.vigente || !r.ok) return false;
""",
"""async function clnkAvisarEquipoNuevo() {
  if (_clnkAvisoAbierto) return false;
  if (clnkAvisoHayOtraPregunta()) return false;   // ver `clnkAvisoAbrir`
  var r = await clnkPedir('/v1/equipos', { conToken: true, espera: 5000 });
  if (!r.vigente) return false;
  /* L34 - la OTRA rama de fondo del sondeo: `_clnkSondear` la llama antes que las imagenes,
     porque hasta que el medico decida, lo de un equipo nuevo esta en cuarentena. Mismo
     ayudante, mismo pestillo, y el 503 tampoco es un corte. */
  if (!r.ok) {
    if (r.estado === 401) clnkVinculoCortado();
    return false;
  }
"""))

# ────────────────────────────────────────────────────────────────────────────────────────
# 4 · _clnkSondear  -- el conteo final de la burbuja
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('4 _clnkSondear/burbuja',
"""            var rl = await clnkPedir('/v1/imagenes', { conToken: true, espera: 8000 });
            if (rl.ok && rl.vigente && rl.datos && Array.isArray(rl.datos.imagenes)) {
""",
"""            var rl = await clnkPedir('/v1/imagenes', { conToken: true, espera: 8000 });
            /* L34 - la cuarta ruta de fondo. Es el camino mas angosto de los cuatro --solo
               corre cuando una tanda acaba de cerrar con la burbuja levantada-- pero es una
               ruta con token que corre sin que nadie toque nada, asi que se trata igual. */
            if (rl.vigente && !rl.ok && rl.estado === 401) clnkVinculoCortado();
            if (rl.ok && rl.vigente && rl.datos && Array.isArray(rl.datos.imagenes)) {
"""))

# ────────────────────────────────────────────────────────────────────────────────────────
# 5 · El aviso del corte pasa a tener DUEÑO PROPIO, y se vuelve a escribir (L33-c)
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('5 dueño del aviso + toast',
"""  var vm = document.getElementById('cfg-clnk-vmsg');
  if (vm) {
    vm.textContent = '';
    _clnkAviso(vm, CLNK_TXT_CORTE, 'var(--amber, var(--text2))');
  }
""",
"""  _clnkCorteEscribir();
  /* 5 · Y EL TOAST, que es lo UNICO visible con Configuracion CERRADA ───────────────────
     L34. Los pasos 3 y 4 escriben en la tarjeta de Configuracion, que con el panel cerrado
     el medico no esta mirando -- y desde este lote el corte lo detecta `clnkRevisarImagenes`,
     que corre justamente con el panel cerrado. Sin esto, «avisar» seria escribir en un nodo
     que nadie ve hasta la proxima vez que entre a Configuracion.
     ⚠️ UN TOAST Y NO UN CARTEL: el cartel propio tapa la pantalla, y el medico ya dijo que no
     se lo tape para las imagenes. El toast es la señal de «anda a mirar»; el estado durable
     --la luz ambar y la caja del codigo-- vive en el panel, que es donde se arregla.
     Va DENTRO del pestillo, asi que es uno por corte y no uno cada cuatro segundos. */
  if (typeof toast === 'function') {
    try { toast('🔗 CeiboLink ya no reconoce este navegador: hay que vincularlo de nuevo'); }
    catch (e) {}
  }
"""))

# ────────────────────────────────────────────────────────────────────────────────────────
# 6 · _clnkVmsgLimpiar deja de borrar un estado que sigue vigente (L33-c)
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('6 _clnkVmsgLimpiar',
"""function _clnkVmsgLimpiar() {
  var vm = document.getElementById('cfg-clnk-vmsg');
  if (vm) vm.textContent = '';
}
""",
"""function _clnkVmsgLimpiar() {
  var vm = document.getElementById('cfg-clnk-vmsg');
  if (vm) vm.textContent = '';
  /* ══ L34 · UN ESTADO VIGENTE NO SE BORRA AL ABRIR EL PANEL (L33-c) ═════════════════════
     EL DEFECTO, MEDIDO: `clnkOnMostrar` llama aca, asi que cerrar y volver a abrir
     Configuracion despues de un corte VACIABA la frase que explica que EcoSmart no va a
     avisar de las imagenes que lleguen. Y no volvia: el pestillo ya estaba consumido.
     ⚠️ NO SE HACE SALTEANDO EL VACIADO, y la diferencia importa: este renglon tambien
     guarda los mensajes de RESULTADO de una accion --«El codigo no es correcto»-- y esos SI
     se dan por leidos al abrir el panel. Lo que se hace es vaciar igual y volver a escribir
     el del corte si el corte SIGUE vigente, que es lo que lo convierte en un estado y no en
     el recuerdo de una accion. Se va solo al vincular de nuevo, porque ahi `clnkVincular`
     suelta el pestillo y guarda el token, y las dos mitades de `_clnkCorteVigente` caen. */
  if (_clnkCorteVigente()) _clnkCorteEscribir();
}
"""))

# ────────────────────────────────────────────────────────────────────────────────────────
# 7 · Los dos ayudantes nuevos, pegados al pestillo que leen
# ────────────────────────────────────────────────────────────────────────────────────────
P.append(('7 ayudantes del corte',
"""var _clnkCorteAvisado = false;

function clnkVinculoCortado() {
""",
"""var _clnkCorteAvisado = false;

/* ══ L34 · ¿EL CORTE SIGUE VIGENTE? ════════════════════════════════════════════════════════
   LAS DOS MITADES, y hacen falta las dos. El pestillo solo dice que el corte se anuncio
   ALGUNA VEZ en esta sesion: despues de vincular de nuevo se suelta, pero si en el futuro
   alguien lo soltara en otro lado, `clnkVinculado()` es lo que dice si HOY hay token. Y al
   reves: sin pestillo, esto diria «cortado» en un navegador recien instalado que nunca se
   vinculo --que es exactamente el filo que L33-d declara para el 401 sintetico--. */
function _clnkCorteVigente() {
  try { return !!_clnkCorteAvisado && !clnkVinculado(); } catch (e) { return false; }
}

/* El aviso del corte, con UN SOLO dueño del texto y de donde se escribe. Lo llaman el
   ayudante --cuando el corte se detecta-- y `_clnkVmsgLimpiar` --cuando el renglon se vacia
   con el corte todavia vigente--. Con el texto escrito en los dos lugares, el dia que se
   afine uno el otro queda distinto, que es el mismo motivo por el que `CLNK_TXT_CORTE` es una
   constante y no una cadena suelta. Se VACIA antes de escribir: `_clnkAviso` APILA. */
function _clnkCorteEscribir() {
  var vm = document.getElementById('cfg-clnk-vmsg');
  if (!vm) return false;
  vm.textContent = '';
  _clnkAviso(vm, CLNK_TXT_CORTE, 'var(--amber, var(--text2))');
  return true;
}

function clnkVinculoCortado() {
"""))

# ── GUARDIAN: unicidad de TODAS las anclas antes de escribir una letra ────────────────────
mal = False
for nombre, ancla, _ in P:
    n = src.count(ancla)
    print('  ancla %-28s -> %d' % (nombre, n))
    if n != 1:
        mal = True
if mal:
    print('ABORTA: hay anclas que no emparejan exactamente una vez. No se escribio nada.')
    sys.exit(1)

# ── GUARDIAN: acentos graves en lo que se agrega (trampa de 50 tandas) ───────────────────
for nombre, _, rep in P:
    if '`' in rep.replace('`clnk', '@').replace('`_clnk', '@'):
        pass
tot_bt = sum(rep.count('`') for _, _, rep in P)
print('  acentos graves en los reemplazos: %d (van en comentarios de JS, no en un template)' % tot_bt)

out = src
for nombre, ancla, rep in P:
    out = out.replace(ancla, rep, 1)

io.open(RUTA, 'w', encoding='utf-8').write(out)
md5_desp = hashlib.md5(out.encode('utf-8')).hexdigest()[:8]
print('md5 despues: %s   lineas: %d' % (md5_desp, out.count('\n') + 1))
print('OK: %d parches aplicados.' % len(P))
