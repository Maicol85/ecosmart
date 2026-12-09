#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 29 - TAREA 3: las filas THP y TDE por valvula, y la conversion. Parche con guardian.

/!\ TODO LO QUE ENTRA AL ARCHIVO PASA POR ACA, y es la regla que L26-h dejo escrita: los
    parches de una linea incluidos. El guardian aborta ANTES de escribir si un ancla no
    aparece exactamente una vez o si el texto nuevo trae un acento grave -- la trampa que esta
    casa pago cuarenta y ocho tandas seguidas.
"""
import io, os, sys

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
RUTA = os.path.normpath(RUTA)

with io.open(RUTA, encoding='utf-8') as fh:
    S = fh.read()

ORIG = S
PARCHES = []          # (nombre, ancla, nuevo)


def P(nombre, ancla, nuevo):
    PARCHES.append((nombre, ancla, nuevo))



# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (1) - los dos rotulos nuevos y el DUENO UNICO de la conversion
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-rot-conv',
  """  'tri.ondaS':"Onda S' tricuspídeo", 'tri.trivTdi':'TRIV (TDI)',
  'tri.vtiVt':'VTI diastólico tricuspídeo', 'tri.gradMedioVt':'Gradiente medio ET',
  'tri.thpVt':'THP tricuspídeo', 'tri.vciDiam':'Diam VCI'
};
""",
  """  'tri.ondaS':"Onda S' tricuspídeo", 'tri.trivTdi':'TRIV (TDI)',
  'tri.vtiVt':'VTI diastólico tricuspídeo', 'tri.gradMedioVt':'Gradiente medio ET',
  'tri.thpVt':'THP tricuspídeo', 'tri.vciDiam':'Diam VCI',
  /* ══ LOTE 29 - TAREA 3 — EL TDE TRICUSPIDEO Y EL THP SIN DESTINO ═══════════════════════════
     El rótulo del TDE tricuspídeo es «TDE», el MISMO que el mitral: la app los llama igual en
     las dos válvulas y lo que los distingue es la tabla en la que está la fila. Es exactamente
     lo que ya pasa con «Vena contracta», que aparece dos veces por el mismo motivo.
     ⚠️ SU CAMPO EN LA APP ES `dt_tde`, VERIFICADO LEYENDO SU `label` EN EL FORMULARIO —«TDE
     tricuspídeo (ms)»— y no deducido del nombre: es la condición que P13-e puso para enlazar una
     fila, porque escribir un número en un campo clínico con la unidad equivocada es el peor
     error posible. Los dos están en ms.
     Y `gen.thp` es la fila de rescate: un THP medido sin destino armado cae ahí en vez de
     perderse, igual que las otras cinco genéricas. */
  'tri.tde':'TDE', 'gen.thp':'THP'
};

/* ══ LOTE 29 - TAREA 3 — LA CONVERSION ENTRE EL THP Y EL TDE: UN SOLO DUEÑO ═══════════════════

   LAS DOS REGLAS SON LAS DEL PEDIDO: con el TDE cargado y el THP vacío, THP = 0,29 × TDE; con
   el THP cargado y el TDE vacío, TDE = THP / 0,29. Y si la otra fila YA tiene un valor, no se
   pisa: cada una queda como se cargó.

   ⚠️ SE DERIVA AL PINTAR Y NO SE GUARDA, y es la regla que `_dopDerivados` ya declara con todas
   las letras: «ninguno se guarda: se recalculan al pintar. Un derivado almacenado es el campo
   auto que se calcula una vez y se queda viejo». Acá eso no es teórico: con el valor escrito en
   el estado, borrar el THP dejaría un TDE derivado de un número que ya no existe, y nada diría
   que quedó huérfano. Derivado al pintar, «no se pisa» sale solo —se deriva únicamente cuando
   el propio está vacío— y el valor desaparece con su fuente.

   ⚠️ Y UN DERIVADO NO ALIMENTA NINGUN CALCULO DEL VISOR NI DEL INFORME. `_dopDerivados` lee el
   ESTADO (`M.pht`), así que un THP derivado del TDE NO entra al AVM por THP ni a la severidad de
   IAo, y no toca ningún campo de la app: el único camino al informe es que el médico apriete su
   círculo. Es la PARADA del lote 17 y el L22-l, aplicados acá. En particular, un TDE derivado de
   un THP no se carga solo en la función diastólica, que es lo que el pedido pide con esas
   palabras.

   ⚠️ LA CONSTANTE ES 0,29 Y ES LA QUE EL MEDICO ORDENO, y NO es el factor exacto de la
   herramienta de pendiente —que es `THP_FACTOR`, 1 − 1/√2 = 0,2929…—. Son DOS números con dos
   dueños a propósito y no un descuido: la relación es geométrica (la velocidad de media presión
   es Vmax/√2, así que sobre una pendiente lineal el THP es una fracción fija del TDE) y 0,29 es
   ese factor redondeado, que es el que la literatura usa y el que el pedido fija. Unificarlos
   movería un número clínico sin que nadie lo haya decidido. La diferencia está medida y
   declarada en L29-c: con TDE 300 ms, 0,29 da 87 ms y 0,2929 da 88.
   ⚠️ HATLE 1979 NO ESTA EN LA BIBLIOTECA de esta casa —verificado archivo por archivo sobre los
   265 PDF de `EcoSmart_Biblioteca_Fuentes`— así que NO SE CITA: lo que no se leyó en texto
   completo no se cita, que es la regla fija de este repositorio. Lo que queda escrito es la
   relación geométrica, que se sostiene sola. */
const THP_TDE_K = 0.29;
window.THP_TDE_K = THP_TDE_K;

/* Las cuatro filas que se convierten entre sí, y de cuál sale cada una. La aórtica NO está: su
   THP no tiene fila de TDE al lado, que es el pedido literal. */
const _THP_TDE_PAR = Object.freeze({
  'mit.pht':'mit.tde', 'mit.tde':'mit.pht',
  'tri.thpVt':'tri.tde', 'tri.tde':'tri.thpVt'
});
/* Cuál de las dos es el THP: decide en qué sentido va la cuenta. */
const _THP_TDE_ESTHP = Object.freeze({ 'mit.pht':true, 'tri.thpVt':true });

/* `null` quiere decir «esta clave no se convierte». Si no, `{ val, der, de }`: el valor que la
   fila tiene que publicar, si salió de la conversión, y el rótulo de la fila de la que salió. */
function _thpTdeDe(campo) {
  const par = _THP_TDE_PAR[campo];
  if (!par) return null;
  let propio = null, otro = null;
  try {
    const E = _dopEstado();
    const a = String(campo).split('.'), b = String(par).split('.');
    propio = (E[a[0]] && E[a[0]][a[1]] != null) ? Number(E[a[0]][a[1]]) : null;
    otro   = (E[b[0]] && E[b[0]][b[1]] != null) ? Number(E[b[0]][b[1]]) : null;
  } catch (e) { return null; }
  if (propio != null && isFinite(propio)) return { val: propio, der: false, de: null };
  if (otro == null || !isFinite(otro) || !(otro > 0)) return { val: null, der: false, de: null };
  const v = _THP_TDE_ESTHP[campo] ? (THP_TDE_K * otro) : (otro / THP_TDE_K);
  if (!isFinite(v) || !(v > 0)) return { val: null, der: false, de: null };
  return { val: v, der: true, de: _DOP_ROT[par] };
}
window._thpTdeDe = _thpTdeDe;
""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (2) - el estado: el TDE tricuspideo y el THP generico
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-estado-gen',
  """    gen: { vel:null, grad:null, tiempo:null, fc:null, vti:null },""",
  """    /* LOTE 29 - TAREA 3: `thp` es la fila de rescate del THP por pendiente -- un THP medido sin
       destino armado cae ahi en vez de perderse. Va tambien en `_DOP_SUELTAS`, y el assert de
       `_dopAssertSueltas` es el que no deja que una de las dos listas quede sin la otra. */
    gen: { vel:null, grad:null, tiempo:null, fc:null, vti:null, thp:null },""")

P('t3-estado-tri',
  """           vciDiam:null, vciCol:null },""",
  """           /* LOTE 29 - TAREA 3: el TDE tricuspideo, cuyo campo en la app es `dt_tde`. */
           tde:null,
           vciDiam:null, vciCol:null },""")

P('t3-sueltas',
  """const _DOP_SUELTAS = [['Velocidad', 'vel', 2, 'm/s'], ['Gradiente', 'grad', 1, 'mmHg'],
  ['Tiempo', 'tiempo', 0, 'ms'], ['FC', 'fc', 0, 'lpm'], ['VTI', 'vti', 1, 'cm']];""",
  """const _DOP_SUELTAS = [['Velocidad', 'vel', 2, 'm/s'], ['Gradiente', 'grad', 1, 'mmHg'],
  ['Tiempo', 'tiempo', 0, 'ms'], ['FC', 'fc', 0, 'lpm'], ['VTI', 'vti', 1, 'cm'],
  /* LOTE 29 - TAREA 3: con UN decimal y no con cero. Es la medicion cruda de la pendiente, sin
     campo en la app y sin circulo, asi que no tiene con que coincidir: lo que se gana mostrando
     el decimal es poder contrastarla con el rotulo del dibujo, que publica el mismo numero. */
  ['THP', 'thp', 1, 'ms']];""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (3) - que herramienta mide cada fila
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-herr-ao',
  """  'ao.vmax':'vel', 'ao.vtiAo':'vti', 'ao.vtiTsvi':'vti', 'ao.pht':'tiempo',""",
  """  /* ══ LOTE 29 - TAREA 3 — LOS TRES THP PASAN A LA HERRAMIENTA «THP», NO A «Tiempo» ══════════
     Es el cambio que todo este lote viene a hacer: un THP no es el intervalo entre dos clics.
     Los TDE se quedan en «Tiempo», que es lo que SI son. */
  'ao.vmax':'vel', 'ao.vtiAo':'vti', 'ao.vtiTsvi':'vti', 'ao.pht':'thp',""")

P('t3-herr-mit',
  """  'mit.vmaxIm':'vel', 'mit.vtiVm':'vti', 'mit.vtiVmCw':'vti', 'mit.vtiIm':'vti', 'mit.pht':'tiempo',""",
  """  'mit.vmaxIm':'vel', 'mit.vtiVm':'vti', 'mit.vtiVmCw':'vti', 'mit.vtiIm':'vti', 'mit.pht':'thp',""")

P('t3-herr-tri',
  """  'tri.ondaS':'vel', 'tri.trivTdi':'tiempo', 'tri.vtiVt':'vti', 'tri.thpVt':'tiempo'
};""",
  """  'tri.ondaS':'vel', 'tri.trivTdi':'tiempo', 'tri.vtiVt':'vti', 'tri.thpVt':'thp',
  /* LOTE 29 - TAREA 3: el TDE tricuspideo es un INTERVALO, igual que su hermano mitral. */
  'tri.tde':'tiempo'
};""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (4) - el par con el campo del informe
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-par-app',
  """  'tri.thpVt':'et_thp',               // THP tricuspideo (ms) <-> ms""",
  """  'tri.thpVt':'et_thp',               // THP tricuspideo (ms) <-> ms
  /* /!\\ LOTE 29 - TAREA 3 - LA UNIDAD SE VERIFICO LEYENDO EL `label` DEL CAMPO, no se dedujo del
     nombre: `dt_tde` se rotula «TDE tricuspideo (ms)» en el bloque de Doppler tricuspideo y la
     fila del visor publica ms. Es la condicion de P13-e.
     /!\\ Y ESE CAMPO NO ENTRA EN NINGUN CALCULO NI EN NINGUNA SUPERFICIE FIRMADA, lo dice su
     propio comentario en el formulario: se carga, se guarda, su `oninput` repinta su fila del
     cuadro de referencias y nada mas. En particular NO entra en la clasificacion diastolica. Asi
     que el circulo de esta fila carga un dato de pantalla, no un voto. */
  'tri.tde':'dt_tde',                 // TDE tricuspideo (ms) <-> ms""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (5) - el emisor de las cuatro filas que se convierten
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-emisor',
  """  const Ln = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 0, null, null, null, nota || null]); };
  const Rn = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 1, null, null, null, nota || null]); };""",
  """  const Ln = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 0, null, null, null, nota || null]); };
  const Rn = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 1, null, null, null, nota || null]); };
  /* ══ LOTE 29 - TAREA 3 — LAS CUATRO FILAS QUE SE CONVIERTEN ENTRE SI ════════════════════════
     Emite la fila de un THP o de un TDE preguntándole al dueño único de la conversión. Tres
     formas posibles y una sola decisión:
       · con su propio valor → la fila de siempre, con «Medir», ✕, círculo y número tocable;
       · vacía y sin la otra → la fila de siempre, vacía, con el guion tocable;
       · vacía y con la otra cargada → el valor DERIVADO, sin «Medir» y sin ✕, con su marca.
     ⚠️ LA MARCA VA EN DOS CANALES Y NO EN UNO, y el motivo está medido: `_medSecCanvas` —el
     renderizador de la imagen que se guarda en la biblioteca y que puede terminar en un PDF
     firmado— dibuja `f[0]`, `f[1]` y `f[2]`, y NO la celda de acciones. Con la marca sólo en la
     celda, esa imagen mostraría un valor derivado idéntico a uno medido: «un número sin su
     reparo», que es lo que este archivo persigue desde la nota del NT-proBNP. Así que el RÓTULO
     lleva «· calculada» —el mismo separador con que viaja la marca de origen, y por el mismo
     canal— y la celda de acciones lleva la frase completa, que es donde hay lugar para leerla.
     ⚠️ Y EL RÓTULO SE MARCA ANTES DEL BARRIDO DE ORIGEN de abajo, que es inofensivo: una fila
     derivada no tiene origen —nadie la midió ni la escribió— así que `_dopSufOrigen` devuelve
     vacío y no se encadenan dos sufijos. Verificado.
     ⚠️ CONSERVA `f[3]`, Y ESO ES LO QUE EVITA UN CALLEJON SIN SALIDA. Sin campo la fila sería
     «calculada» del todo: ni círculo propio ni número tocable, y para medir el TDE de verdad
     habría que borrar antes el THP. Con el campo puesto, tocar el número abre la escritura a
     mano —que es lo que la primera línea de la TAREA 3 pide para todas las filas— y el círculo
     carga al informe, que es lo que la regla de conversión pide para una fila calculada. Lo
     único que se le saca es «Medir», que es la orden literal, y la ✕, que no tendría qué borrar:
     el valor derivado no está guardado en ninguna parte. */
  const Lk = campo => {
    const q = (typeof _thpTdeDe === 'function') ? _thpTdeDe(campo) : null;
    const rot = _DOP_ROT[campo];
    if (!q || q.val == null) { L(rot, null, 'ms', campo, true); return; }
    if (!q.der) { L(rot, n(q.val, 0), 'ms', campo, true); return; }
    F.push([rot + ' \\u00b7 calculada', n(q.val, 0), 'ms', campo, false, null, 0,
            null, null, null, null, null, 'calculada del ' + q.de]);
  };""")

P('t3-fila-mit',
  """    L('THP VM',     n(M.pht, 0),          'ms',   'mit.pht',   true);
    L(_DOP_ROT['mit.triv'], n(M.triv, 0), 'ms',   'mit.triv',  true);
    L(_DOP_ROT['mit.tde'],  n(M.tde, 0),  'ms',   'mit.tde',   true);""",
  """    /* ══ LOTE 29 - TAREA 3 — EL THP Y EL TDE MITRALES SE COMPLETAN ENTRE SI ═══════════════
       Las dos siguen siendo las mismas dos filas, con el mismo rótulo y el mismo campo. Lo que
       cambia es que cada una publica la conversión de la otra cuando está vacía, y que el THP
       se mide ahora con la herramienta THP y el TDE con la de Tiempo. El TRIV queda intacto en
       el medio: es un intervalo y no se convierte con nada. */
    Lk('mit.pht');
    L(_DOP_ROT['mit.triv'], n(M.triv, 0), 'ms',   'mit.triv',  true);
    Lk('mit.tde');""")

P('t3-fila-tri',
  """    L(_DOP_ROT['tri.thpVt'],       n(T.thpVt, 0),       'ms',   'tri.thpVt',       true);""",
  """    /* ══ LOTE 29 - TAREA 3 — EL THP TRICUSPIDEO Y SU TDE, QUE NO EXISTIA ══════════════════
       La fila del TDE tricuspídeo es nueva en el visor y su campo en la app ya existía
       (`dt_tde`). Las dos se completan entre sí con la misma regla que las mitrales. */
    Lk('tri.thpVt');
    Lk('tri.tde');""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (6) - el pintor: una fila derivada no ofrece «Medir» ni ✕
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-pintor-acc',
  """    let acc = '';
    if (calc) {""",
  """    let acc = '';
    /* ══ LOTE 29 - TAREA 3 — UNA FILA DERIVADA DICE DE QUE SALIO, Y NO OFRECE «Medir» NI ✕ ════
       `f[12]` es la frase. Va ANTES de la rama de `calc` y no dentro: una fila derivada SI tiene
       campo —de ahí salen su círculo y su número tocable— así que `calc` es falso para ella, y
       metida adentro la rama no se alcanzaría nunca. Y no se le ofrece la ✕ porque el valor
       derivado no está guardado en ninguna parte: no hay nada que borrar. */
    if (!calc && f[12]) {
      acc = '<span style="font-size:9.5px;color:var(--text2);">' + esc(f[12]) + '</span>';
    } else if (calc) {""")

P('t3-pintor-cursiva',
  """    return '<tr style="border-bottom:1px solid var(--border);' + marcado +
         (calc ? 'font-style:italic;' : '') + '">' +""",
  """    return '<tr style="border-bottom:1px solid var(--border);' + marcado +
         /* LOTE 29 - TAREA 3: una fila DERIVADA tambien va en cursiva, que es lo que en esta
            tabla significa «esto no se midio acá» -- es la mitad visual de «que se vea cual fila
            es la medida y cual la calculada». La otra mitad son su rotulo y su celda. */
         ((calc || f[12]) ? 'font-style:italic;' : '') + '">' +""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 3 (7) - el circulo pregunta al MISMO dueno que dibuja la fila
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-circ-val',
  """  try { if (typeof _d2Valor === 'function' && _medAppCampo(campo)) {
    const v = _d2Valor(campo); if (v != null) return v; } } catch (e) {}""",
  """  /* ══ LOTE 29 - TAREA 3 — EL THP Y EL TDE PUEDEN ESTAR DERIVADOS UNO DEL OTRO ══════════════
     ⚠️ ESTO ES LA LECCION DE LA TAREA 1 DEL LOTE 26, APLICADA ANTES DE PAGARLA. Ahí el pintor
     completaba el área de la AI con el trazo del volumen y el círculo la buscaba sólo en
     `_medAreas`: la fila mostraba un número que su círculo no podía cargar nunca, y el médico
     veía el cartel «el informe no tiene Área de AI» sobre un valor a la vista. Acá pasaría
     exactamente lo mismo con un TDE derivado del THP, porque el valor NO está en el estado.
     El pintor y el círculo preguntan al MISMO dueño. */
  try { if (typeof _thpTdeDe === 'function') {
    const q = _thpTdeDe(campo); if (q) return q.val; } } catch (e) {}
  try { if (typeof _d2Valor === 'function' && _medAppCampo(campo)) {
    const v = _d2Valor(campo); if (v != null) return v; } } catch (e) {}""")

ESCRIBIR = ('--check' not in sys.argv)
# ── guardian ──────────────────────────────────────────────────────────────────────────────
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
    # /!\ ACA **NO** SE CHEQUEA EL ACENTO GRAVE, y es a proposito: el destino es `index.html`,
    #     donde un acento grave dentro de un comentario de JS es inofensivo y es el estilo de la
    #     casa -- el archivo esta lleno de identificadores citados asi. La trampa de las cuarenta
    #     y ocho tandas es el acento grave dentro del CUERPO DE UN CASO de `test_clinico.mjs`,
    #     que es un template literal: ese lo chequea el insertador de casos y `check_backticks.py`.
    #     Lo que protege a este parche es el conteo de anclas de arriba y el chequeo de que los
    #     bloques de JS inline sigan parseando, que corre despues de escribir.
    S = S.replace(ancla, nuevo, 1)

if fallo:
    print('NADA SE ESCRIBIO.')
    sys.exit(1)

if ESCRIBIR:
    with io.open(RUTA, 'w', encoding='utf-8') as fh:
        fh.write(S)
    print('OK · %d parches · %d -> %d bytes' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez · %d -> %d bytes' %
          (len(PARCHES), len(ORIG), len(S)))
