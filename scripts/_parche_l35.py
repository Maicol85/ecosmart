# -*- coding: utf-8 -*-
"""LOTE 35 - el parche de index.html, con guardian.

Cada ancla tiene que emparejar EXACTAMENTE una vez; si alguna no, no se escribe
NADA. Es la trampa que el lote 33 pago con una linea que aparecia dos veces.
Uso:  python3 scripts/_parche_l35.py [--check]
"""
import io, sys, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCH = os.path.join(RAIZ, 'index.html')

# ---------------------------------------------------------------- (1) el marcado de la nota
A1 = '          <div id="cfg-clnk-acciones" style="display:none;gap:8px;flex-wrap:wrap;margin:0 0 9px;">'
N1 = '''          <!-- ══ LOTE 35 · (b) · LA NOTA DE «LLEGARON N, NINGUNA NUEVA» ══════════
               Con CERO nuevas el cartel no se abre --no hay nada que decidir-- asi que lo que
               llego se dice aca. Es un ESTADO y no el recuerdo de una escritura: el reparto corre
               con Configuracion CERRADA, que es como el medico trabaja, asi que `clnkRender` lo
               REPONE en cada repintado por `_clnkNotaEscribir`.
               ⚠️ VIVE APARTE de `cfg-clnk-estado` --que `clnkLeerEstado` reescribe entero en cada
               lectura-- y de `cfg-clnk-vmsg` --que `_clnkVmsgLimpiar` vacia al abrir el panel--:
               en cualquiera de los dos la nota desapareceria sin que nadie la lea.
               ESTATICO en el marcado, como el interruptor y «Actualizar». -->
          <div id="cfg-clnk-llego" style="display:none;font-size:11px;color:var(--text2);
               line-height:1.55;margin:0 0 9px;"></div>
'''

# ---------------------------------------------------------------- (2) el estado y su dueno unico
A2 = 'var _clnkAvisoGrupo = null;'
N2 = '''/* ══ LOTE 35 · (b) · «LLEGARON N, NINGUNA NUEVA»: LA NOTA DEL PANEL ═════════════════
   EL DEFECTO: con el reparto en CERO nuevas --todo lo que llego ya estaba en un estudio, en un
   estudio guardado, en «Imagenes sin estudio» o descartado-- el cartel se abria igual, con su
   primer boton apagado y nada que decidir. Taparle la pantalla al medico para decirle que no hay
   nada que hacer es lo que reporto.
   Lo que llego se dice en el panel de Configuracion y nada mas: NO levanta la burbuja y NO
   escribe un toast, porque no hay ninguna decision esperando. La burbuja es para lo que SI
   espera una decision --eso es la pieza (d)--.
   ⚠️ ES UN ESTADO Y NO UNA ESCRITURA, por el mismo motivo que el aviso del corte del lote 34: el
   reparto ocurre con Configuracion CERRADA, asi que escribir el nodo una sola vez no alcanza
   --el medico no lo esta mirando--. `clnkRender` lo repone en cada repintado.
   ⚠️ EN MEMORIA, igual que `_clnkAvisadas` y `_clnkDescartadas` y por el mismo motivo: en disco,
   el medico leeria el lunes lo que llego el mes pasado.
   ⚠️ Y LLEVA LA HORA. Sin ella la nota no envejece: a los diez minutos sigue diciendo
   «llegaron 4» sin que se sepa cuando. Es la misma leccion que la fecha del aviso del prompt 7.
   ⚠️ LA CUENTA NO SE DERIVA DE NUEVO: sale del MISMO `_clnkRepartir` y de los mismos
   `dstCuenta` y `_clnkRepesTexto` que el cartel, asi que el panel y el cartel no pueden decir
   numeros distintos sobre el mismo envio. */
var _clnkNota = null;

function _clnkNotaPoner(g, nom) {
  var n = (g.ids || []).length;
  var cu = _clnkCuando(g.primero);
  var rp = _clnkRepesTexto(g);
  _clnkNota = { n: n,
    txt: 'Llegaron ' + dstCuenta(n, g.nFijas, g.nLoops, g.nInformes, g.nNoVer) +
         ' del equipo ' + String(nom || 'el ecógrafo') + (cu ? ' ' + cu : '') +
         ': ninguna nueva' + (rp ? ' — ' + rp : '') + '.' };
  _clnkNotaEscribir();
  return true;
}
window._clnkNotaPoner = _clnkNotaPoner;

/* El dueno UNICO de ese renglon. Lo llaman el reparto --cuando no hay ninguna nueva-- y
   `clnkRender`, que es el que lo repone cuando el medico abre el panel.
   ⚠️ POR `textContent` Y NUNCA POR `innerHTML`: el nombre del equipo es el APODO, que lo
   escribe una persona. El contrato avisa que el conector lo valida pero no lo escapa, y validar
   no es escapar. */
function _clnkNotaEscribir() {
  var n = document.getElementById('cfg-clnk-llego');
  if (!n) return false;
  if (!_clnkNota) { n.textContent = ''; n.style.display = 'none'; return false; }
  n.textContent = _clnkNota.txt;
  n.style.display = '';
  return true;
}
window._clnkNotaEscribir = _clnkNotaEscribir;

function _clnkNotaBorrar() { _clnkNota = null; return _clnkNotaEscribir(); }
window._clnkNotaBorrar = _clnkNotaBorrar;

var _clnkAvisoGrupo = null;'''

# ---------------------------------------------------------------- (3) la supresion del cartel
A3 = """  var g = grupos[0];
  _clnkNuevas(g);                         // TANDA EQ · A5 · ANTES de marcar
  g.ids.forEach(function (id) { _clnkAvisadas[id] = true; });
  _clnkAvisoGrupo = g;
  _clnkAvisoArmarAcciones(g);
  return true;"""
N3 = """  var g = grupos[0];
  _clnkNuevas(g);                         // TANDA EQ · A5 · ANTES de marcar
  g.ids.forEach(function (id) { _clnkAvisadas[id] = true; });
  /* ══ LOTE 35 · (b) · CON CERO NUEVAS NO SE ABRE EL CARTEL ═════════════════════
     El reparto es el MISMO `_clnkRepartir` que usa `_clnkAvisoArmarAcciones` --es puro sobre
     `g.ids` y el registro de vistas, asi que llamarlo dos veces no cambia nada-- y la cuenta que
     el panel publica sale de ese reparto y no de una segunda derivacion.
     ⚠️ VA DESPUES DE MARCAR `_clnkAvisadas` Y ANTES DE PONER `_clnkAvisoGrupo`, y las dos cosas
     importan: sin lo primero el turno siguiente volveria a entrar cada cuatro segundos, y con lo
     segundo quedaria un grupo puesto SIN cartel en pantalla --el proximo sondeo creeria que hay
     un aviso que ACTUALIZAR y el medico no veria ningun aviso nuevo en toda la sesion, que es el
     defecto que `clnkAvisoCerrar` ya tiene escrito--.
     ⚠️ SOLO EN EL CAMINO AUTOMATICO: con `forzar` el medico APRETO «Ver lo que espera», asi que
     el cartel es lo que pidio --con su primer boton apagado y su motivo en el titulo--. */
  _clnkRepartir(g);
  if (!forzar && !g.idsNuevos.length) {
    _clnkNotaPoner(g, _clnkNombreEq[g.equipo] || g.equipo || 'el ecógrafo');
    return false;
  }
  /* Y con un cartel de verdad en pantalla la nota se va: lo que decia ya esta dicho ahi. */
  _clnkNotaBorrar();
  /* ══ LOTE 35 · (d) · EL CARTEL ENTRO: LA BURBUJA DEL AVISO POSPUESTO SE VA ═══════════
     SOLO la pospuesta. La que el medico levanto cerrando el cartel la saca su propio clic --es
     lo que «no se reabre sola» quiere decir-- y a este punto no se llega con ella puesta, porque
     `_clnkSondear` vuelve antes. */
  if (_clnkBur && _clnkBur.pospuesta) { try { clnkBurbujaOcultar(); } catch (e) {} }
  _clnkAvisoGrupo = g;
  _clnkAvisoArmarAcciones(g);
  return true;"""

# ---------------------------------------------------------------- (4) el renglon de las repetidas
A4 = '  if (ok && nR) {'
N4 = '''  /* ══ LOTE 35 · (b) · EL RENGLON SE RETIRA CUANDO EL BOTON QUE LO HARIA ESTA APAGADO ════
     `nN` en cero es exactamente la condicion con la que doce lineas mas abajo se apaga el primer
     boton. Con el boton apagado, «Si elegis «solo las nuevas», las 4 repetidas se descartan»
     describe un gesto que el medico NO PUEDE hacer: es una promesa sobre un boton muerto.
     ⚠️ Y LA CONDICION ES `nN` Y NO EL CAMINO: a este cartel con cero nuevas se llega solo por
     `forzar` --el medico apretando «Ver lo que espera»--, pero atar el renglon a eso lo dejaria
     saliendo el dia que otro camino abra el cartel con el boton apagado. Se mira el boton. */
  if (ok && nR && nN) {'''

# ---------------------------------------------------------------- (5) clnkRender repone la nota
A5 = "  _clnkDisp(ba, vin ? 'flex' : 'none');"
N5 = """  _clnkDisp(ba, vin ? 'flex' : 'none');
  /* LOTE 35 · (b) · LA NOTA DE «ninguna nueva» SE REPONE EN CADA REPINTADO. El reparto corre con
     Configuracion cerrada, asi que el nodo tiene que decir lo mismo cuando el medico la abra: es
     un estado y no el recuerdo de una escritura. Idempotente --sin nota, vacia y esconde--. */
  _clnkNotaEscribir();"""

# ---------------------------------------------------------------- (6) apagado: se limpia la nota
A6 = """    var vm = document.getElementById('cfg-clnk-vmsg');
    if (vm) vm.textContent = '';
    _clnkEsconderDependientes();"""
N6 = """    var vm = document.getElementById('cfg-clnk-vmsg');
    if (vm) vm.textContent = '';
    /* Y LA NOTA DE «ninguna nueva», por el mismo motivo escrito que la luz: con el modulo
       apagado no hay nada que decir, y volver a Avanzado repondria una lectura vieja. */
    _clnkNotaBorrar();
    _clnkEsconderDependientes();"""

# ---------------------------------------------------------------- (7) la burbuja pospuesta
A7 = 'window.clnkBurbujaOcultar = clnkBurbujaOcultar;'
N7 = '''window.clnkBurbujaOcultar = clnkBurbujaOcultar;

/* ══ LOTE 35 · (d) pieza 1 · LA BURBUJA DE UN AVISO POSPUESTO ════════════════════
   EL DEFECTO: con una pregunta en pantalla --el «¿guardas antes de cerrar?», el visor que abre la
   importacion, el selector de estudio-- el aviso se postergaba EN SILENCIO. El medico que estaba
   midiendo una imagen no se enteraba de que el ecografo habia mandado otra cosa.
   La burbuja es la senial que se ve con el rabillo del ojo y no interrumpe: es exactamente el
   caso para el que se construyo.
   ⚠️ LA LISTA DE BLOQUEANTES NO SE TOCA. El «¿guardas antes de cerrar?» es legitimo y el visor
   tambien: lo que cambia es que postergar deje de ser callado.
   ⚠️ ES UNA BURBUJA DISTINTA DE LA QUE EL MEDICO LEVANTA CERRANDO EL CARTEL, aunque se dibuje
   igual. Esa dice «no me tapes la pantalla», y por eso `_clnkSondear` no vuelve a abrir el
   cartel mientras este puesta. Esta dice «no te lo pude mostrar», asi que el cartel SI tiene que
   entrar solo en cuanto el bloqueante se libere. La marca es lo unico que las distingue.
   ⚠️ LA MARCA SE REPONE EN CADA TURNO porque `clnkBurbuja` REEMPLAZA `_clnkBur` por un objeto
   nuevo: ponerla una vez y confiar en que sobrevive es lo que la dejaria muda.
   ⚠️ EL NUMERO ES `imagenes_pendientes`, que es el mismo que el panel publica, y NO se paga un
   pedido con token para afinarlo: mientras el bloqueante este abierto eso serian quince pedidos
   por minuto por algo que el medico no puede ver. La imprecision conocida es que ese numero suma
   TODOS los equipos autorizados y el cartel ofrece un grupo por vez --queda declarada--. */
function _clnkBurPospuesta(n) {
  clnkBurbuja(n, true);
  if (_clnkBur) _clnkBur.pospuesta = true;
  return true;
}
window._clnkBurPospuesta = _clnkBurPospuesta;'''

# ---------------------------------------------------------------- (8) el clic con el bloqueante puesto
A8 = """    if (!ok && typeof toast === 'function') {
      toast('ℹ CeiboLink ya no tiene esas imágenes esperando');
    }"""
N8 = """    if (!ok && typeof toast === 'function') {
      toast('ℹ CeiboLink ya no tiene esas imágenes esperando');
    }"""

A8b = """  var cerrada = !!(_clnkBur && _clnkBur.cerrada);
  clnkBurbujaOcultar();"""
N8b = """  var cerrada = !!(_clnkBur && _clnkBur.cerrada);
  /* ══ LOTE 35 · (d) · CON EL BLOQUEANTE TODAVIA EN PANTALLA, LA BURBUJA NO SE PIERDE ════
     El numero se guarda ANTES de ocultar, que es lo que la borra de `_clnkBur`. Sin esto el clic
     apagaba la burbuja y el toast decia «CeiboLink ya no tiene esas imagenes esperando», que es
     FALSO: lo que pasa es que el cartel no se abre encima de la pregunta que el medico esta
     contestando. Se repone con el mismo numero y se dice lo que `clnkVerLoQueEspera` ya dice en
     ese caso, que es el mismo gesto por otra puerta.
     ⚠️ VALE PARA LAS DOS BURBUJAS y no solo para la pospuesta: la del cartel cerrado por el
     medico tenia la misma mentira, y es el mismo arreglo. */
  var _nPrev = _clnkBur ? _clnkBur.n : 0;
  clnkBurbujaOcultar();
  if (cerrada && !_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) {
    _clnkBurPospuesta(_nPrev);
    if (typeof toast === 'function')
      toast('ℹ Cerrá primero la pregunta que está en pantalla y volvé a tocar');
    return false;
  }"""

# ---------------------------------------------------------------- (9) el sondeo
A9 = """    if (_clnkBur) return;
    if ((Number(d.imagenes_pendientes) || 0) > 0) await clnkRevisarImagenes();"""
N9 = """    /* ══ LOTE 35 · (d) pieza 1 · LA BURBUJA POSPUESTA **NO** TAPA EL CAMINO ═══════════
       La guarda de arriba sigue entera para la burbuja del medico --esa espera su clic--, pero la
       del aviso POSPUESTO significa lo contrario: el cartel no pudo entrar, y tiene que entrar en
       cuanto el bloqueante se libere. Sin esta distincion levantar la burbuja al postergar
       dejaria al cartel sin volver NUNCA por su cuenta, que es peor que el silencio. */
    if (_clnkBur && !_clnkBur.pospuesta) return;
    var _pend = Number(d.imagenes_pendientes) || 0;
    /* La burbuja pospuesta se va sola si lo que esperaba dejo de estar: el medico pudo
       descartarlo desde el panel mientras la pregunta estaba abierta. */
    if (_clnkBur && _clnkBur.pospuesta && !_pend) {
      try { clnkBurbujaOcultar(); } catch (e) {}
      return;
    }
    if (_pend > 0) {
      /* POSTERGAR DEJA DE SER CALLADO. Se mira ACA y no dentro de `clnkRevisarImagenes` porque el
         numero lo tiene ESTE turno: `/v1/estado` ya lo trajo y no lleva token, asi que la burbuja
         no cuesta un pedido. La guarda de la funcion se conserva --protege a sus otros tres
         llamadores, que son gestos del medico-- y con esto no se llega a ella bloqueado. */
      if (!_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) { _clnkBurPospuesta(_pend); return; }
      await clnkRevisarImagenes();
    }"""

CAMBIOS = [('1 marcado de la nota', A1, N1 + A1),
           ('2 estado y dueno unico', A2, N2),
           ('3 supresion del cartel', A3, N3),
           ('4 renglon de las repetidas', A4, N4),
           ('5 clnkRender repone', A5, N5),
           ('6 apagado limpia', A6, N6),
           ('7 burbuja pospuesta', A7, N7),
           ('8 clic con bloqueante', A8b, N8b),
           ('9 el sondeo', A9, N9)]

def main():
    s = io.open(ARCH, encoding='utf-8').read()
    mal = []
    for nom, a, _ in CAMBIOS:
        c = s.count(a)
        print('  %-28s ancla x%d' % (nom, c))
        if c != 1: mal.append('%s: %d' % (nom, c))
    if mal:
        print('\n  ABORTA sin escribir nada. Anclas que no emparejan una sola vez: ' + '; '.join(mal))
        return 2
    if '--check' in sys.argv:
        print('\n  las nueve anclas emparejan una sola vez. Nada escrito (--check).')
        return 0
    if 'cfg-clnk-llego' in s:
        print('\n  ABORTA: el parche YA esta aplicado (cfg-clnk-llego existe).')
        return 3
    for nom, a, n in CAMBIOS:
        s = s.replace(a, n, 1)
    with io.open(ARCH, 'w', encoding='utf-8') as f:
        f.write(s)
    print('\n  escrito.')
    return 0

sys.exit(main())
