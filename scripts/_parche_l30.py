#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 2: las siete filas nuevas de la tricuspide. Parche con guardian.

/!\ TODO LO QUE ENTRA AL ARCHIVO PASA POR ACA, y es la regla que L26-h dejo escrita: los
    parches de una linea incluidos. El guardian aborta ANTES de escribir si un ancla no
    aparece exactamente una vez.

/!\ ACA **NO** SE CHEQUEA EL ACENTO GRAVE: el destino es `index.html`, donde un acento grave
    dentro de un comentario de JS es inofensivo y es el estilo de la casa. La trampa de las
    cuarenta y nueve tandas es el acento grave dentro del CUERPO DE UN CASO de
    `test_clinico.mjs`, que es un template literal; ese lo chequea el insertador de casos.
"""
import io, os, sys

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
RUTA = os.path.normpath(RUTA)

with io.open(RUTA, encoding='utf-8') as fh:
    S = fh.read()

ORIG = S
PARCHES = []


def P(nombre, ancla, nuevo):
    PARCHES.append((nombre, ancla, nuevo))


# ══════════════════════════════════════════════════════════════════════════════════════════
# 1 · EL ESTADO — siete claves nuevas en `tri`
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-estado',
  """           /* LOTE 29 - TAREA 3: el TDE tricuspideo, cuyo campo en la app es `dt_tde`. */
           tde:null,
           vciDiam:null, vciCol:null },""",
  """           /* LOTE 29 - TAREA 3: el TDE tricuspideo, cuyo campo en la app es `dt_tde`. */
           tde:null,
           /* ══ LOTE 30 - TAREA 2 — SIETE CAMPOS NUEVOS, ESPEJO DE LOS DE LA MITRAL ═════════
              La tricuspide quedaba mucho mas pobre que la mitral en el visor aunque el informe
              tiene casi los MISMOS campos. Los siete existen en el formulario y su etiqueta se
              verifico leyendo su `label`, que es la condicion de P13-e -- escribir un numero en
              un campo clinico con la unidad equivocada es el peor error posible:
                · `ondaE`      -> `dt_onda_e`      «Onda E tricuspidea (cm/s)»
                · `ondaA`      -> `dt_onda_a`      «Onda A tricuspidea (cm/s)»
                · `ePrimaLat`  -> `dt_eprime_lat`  «e' anular lateral tricuspideo (cm/s)»
                · `vtiIt`      -> `it_vti`         «VTI IT (cm)»
                · `vc`         -> `it_vc`          «Vena contracta (mm)»
                · `pisa`       -> `it_pisa_r`      «Radio PISA IT (mm)»
                · `vmaxAlias`  -> `it_pisa_val`    «Valiasing IT (cm/s)»
              ⚠️ LOS TRES PRIMEROS SON LOS INSUMOS DEL E/A Y DEL E/e' TRICUSPIDEOS, que tienen
              un dueño PURO en esta app -- `dopTricEstado(src)`, que acepta los valores
              inyectados -- asi que el visor puede pedirle los dos cocientes sin reescribir una
              sola formula. Es el unico par de cocientes de las cuatro valvulas que esta en esa
              situacion: los mitrales viven inline en TRES funciones que leen del DOM.
              ⚠️ `ondaE` NO ES `et_e_vmax`, AUNQUE SEAN EL MISMO DATO: la app los mantiene
              espejados con `etOndaESync`, y el dueño es `dt_onda_e` -- el que vive en el bloque
              de Doppler tricuspideo, el que `dopTricEstado` lee y el que gradua. Enlazar la fila
              al espejo haria que el circulo escriba en la copia. */
           ondaE:null, ondaA:null, ePrimaLat:null,
           vtiIt:null, vc:null, pisa:null, vmaxAlias:null,
           vciDiam:null, vciCol:null },""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 2 · LA CONVERSION A cm/s EN EL BORDE — solo las tres que se MIDEN
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-velcms',
  """  'mit.vmaxAlias':1, 'tri.ondaS':1 };""",
  """  'mit.vmaxAlias':1, 'tri.ondaS':1,
  /* ══ LOTE 30 - TAREA 2 — LAS TRES QUE SE MIDEN CON LA HERRAMIENTA DE VELOCIDAD ═══════════
     La herramienta entrega SIEMPRE m/s y los tres campos del informe guardan cm/s, igual que
     sus hermanos mitrales. La conversion va en este borde porque es el unico por donde entra
     un numero medido.
     ⚠️ `tri.vmaxAlias` NO ENTRA, y no es un olvido: no es armable -- la velocidad de aliasing
     la publica el ecografo en su escala de color y se escribe a mano, que es la decision del
     lote 28 para su hermana mitral -- asi que nunca pasa por `_dopCapturar`. Una entrada aca
     seria una linea que ningun camino puede recorrer. (`mit.vmaxAlias` conserva la suya porque
     ya estaba cuando esa fila SI era armable: ver su lapida en `_DOP_HERR`.) */
  'tri.ondaE':1, 'tri.ondaA':1, 'tri.ePrimaLat':1 };""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 3 · QUE HERRAMIENTA MIDE CADA UNA
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-herr',
  """  /* LOTE 29 - TAREA 3: el TDE tricuspideo es un INTERVALO, igual que su hermano mitral. */
  'tri.tde':'tiempo'
};""",
  """  /* LOTE 29 - TAREA 3: el TDE tricuspideo es un INTERVALO, igual que su hermano mitral. */
  'tri.tde':'tiempo',
  /* ══ LOTE 30 - TAREA 2 — CUATRO ARMABLES DE LAS SIETE NUEVAS ══════════════════════════════
     Las tres ondas del llenado son VELOCIDADES y el VTI del jet de IT se traza con la
     herramienta VTI, igual que su hermano mitral `mit.vtiIm`.
     ⚠️ Y TRES NO ENTRAN A PROPOSITO, con el mismo criterio con el que no entran sus hermanas
     mitrales: `tri.pisa` y `tri.vc` son DISTANCIAS sobre la imagen 2D y esa herramienta no
     alimenta este cajon, y `tri.vmaxAlias` es la velocidad de Nyquist que el equipo publica en
     su escala de color -- un entero que se LEE de la pantalla del ecografo, no un pico que se
     marca. Las tres se escriben tocando su numero, con su ✕. Es la decision del lote 28
     (TAREA 11) aplicada a la valvula de al lado. */
  'tri.ondaE':'vel', 'tri.ondaA':'vel', 'tri.ePrimaLat':'vel', 'tri.vtiIt':'vti'
};""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 4 · LOS ROTULOS — los de la app, palabra por palabra
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-rot',
  """  'tri.tde':'TDE', 'gen.thp':'THP'
};""",
  """  'tri.tde':'TDE', 'gen.thp':'THP',
  /* ══ LOTE 30 - TAREA 2 — LOS SIETE ROTULOS NUEVOS, LEIDOS DEL `label` DE SU CAMPO ═════════
     Los tres del llenado CONSERVAN la palabra que los distingue, y eso no contradice al TDE del
     lote 29: ahi la app llama IGUAL a las dos filas -- «TDE (ms)» y «TDE tricuspideo (ms)» se
     abrevian las dos a «TDE» y lo que las separa es la tabla -- mientras que aca la app SI las
     distingue en su propio rotulo («Onda E (cm/s)» contra «Onda E tricuspidea (cm/s)»), y la
     regla de la casa es que el rotulo es el de la app, palabra por palabra. Es el mismo criterio
     con que `tri.ondaS`, `tri.vtiVt` y `tri.thpVt` llevan la suya.
     Los cuatro de la insuficiencia salen tal cual de sus etiquetas: «VTI IT (cm)», «Vena
     contracta (mm)» -- que la app llama igual en las tres valvulas, y por eso aparece tres veces
     en este mapa --, «Radio PISA IT (mm)» y «Valiasing IT (cm/s)». */
  'tri.ondaE':'Onda E tricuspídea', 'tri.ondaA':'Onda A tricuspídea',
  'tri.ePrimaLat':"e' anular lateral tricuspídeo",
  'tri.vtiIt':'VTI IT', 'tri.vc':'Vena contracta',
  'tri.pisa':'Radio PISA IT', 'tri.vmaxAlias':'Valiasing IT'
};""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 5 · EL PAR DE CADA FILA CON SU CAMPO DEL INFORME
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-pares',
  """  'area.vds':'vd_area_s'              // Area VD telesistolica (cm2) <-> cm2
});""",
  """  'area.vds':'vd_area_s',             // Area VD telesistolica (cm2) <-> cm2
  /* ══ LOTE 30 - TAREA 2 — LOS SIETE PARES DE LA TRICUSPIDE ════════════════════════════════
     /!\\ LA UNIDAD DE CADA UNO SE VERIFICO LEYENDO EL `label` DEL CAMPO EN EL FORMULARIO, no se
     dedujo del nombre: es la condicion de P13-e. Los siete coinciden con la unidad que publica
     su fila, asi que los siete circulos pueden quedar VERDES.
     /!\\ Y NO SE TOCA NINGUNA BANDA, que es lo que esta lista ya declara arriba: las filas del
     cajon Doppler siguen sin banda. `dt_onda_e` y `dt_onda_a` SI tienen una en `CHM_RANGO`
     -- [5,200] cm/s -- y prestarsela cumpliria la regla de la casa, pero las bandas de
     plausibilidad estan FUERA de este lote por orden expresa; queda reportado en L30-f para que
     lo decida el medico.
     /!\\ `tri.vmaxAlias` -> `it_pisa_val` Y NO `pisa_val`: ese es el de la MITRAL, al que ya
     apunta `mit.vmaxAlias`. Son dos velocidades de aliasing distintas, una por valvula, y
     cruzarlas mandaria el numero de un jet al campo del otro. */
  'tri.ondaE':'dt_onda_e',            // Onda E tricuspidea (cm/s) <-> cm/s
  'tri.ondaA':'dt_onda_a',            // Onda A tricuspidea (cm/s) <-> cm/s
  'tri.ePrimaLat':'dt_eprime_lat',    // e' anular lateral tricuspideo (cm/s) <-> cm/s
  'tri.vtiIt':'it_vti',               // VTI IT (cm) <-> cm
  'tri.vc':'it_vc',                   // Vena contracta IT (mm) <-> mm
  'tri.pisa':'it_pisa_r',             // Radio PISA IT (mm) <-> mm
  'tri.vmaxAlias':'it_pisa_val'       // Valiasing IT (cm/s) <-> cm/s
});""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 6 · LAS FILAS — tres del llenado arriba, cuatro de la insuficiencia con las suyas
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-filas-llenado',
  """    L(_DOP_ROT['tri.ondaS'],   n(T.ondaS, 1),   'cm/s', 'tri.ondaS',   true);""",
  """    /* ══ LOTE 30 - TAREA 2 — EL LLENADO DEL VD, ESPEJO DEL ORDEN DE LA MITRAL ═══════════
       La mitral abre su tabla con Onda E, Onda A y las dos e'; la tricuspide tiene UNA sola e'
       -- la lateral -- asi que son tres filas y no cuatro, y no hay promedio que publicar ni
       ambiguedad sobre cual se uso.
       ⚠️ UN DECIMAL EN LAS TRES, QUE ES LA DECISION DEL MEDICO DEL 06/12 (lote 25, TAREA 5)
       APLICADA A LA VALVULA DE AL LADO, y el motivo es el mismo medido: lo que el circulo
       escribe es lo que la fila MUESTRA, asi que con cero decimales un redondeo puede cruzar un
       corte del E/A. El riesgo es identico aca -- `dopTricEstado` publica el E/A con dos
       decimales y lo gradua `dtDiastEstado` --. Sus hermanas mitrales llevan uno por esto mismo.
       ⚠️ CONSECUENCIA DECLARADA: `dt_onda_e` y `dt_onda_a` tienen `step="1"` en el formulario,
       asi que un valor con decimal queda fuera del paso del `spinner`. No rompe nada -- el campo
       lo acepta, `dopTricEstado` lo lee con `parseFloat` y no hay ningun `submit` que valide --
       y el campo mitral `onda_e` no declara `step`, o sea que alla la cuestion no existia. */
    L(_DOP_ROT['tri.ondaE'],     n(T.ondaE, 1),     'cm/s', 'tri.ondaE',     true);
    L(_DOP_ROT['tri.ondaA'],     n(T.ondaA, 1),     'cm/s', 'tri.ondaA',     true);
    L(_DOP_ROT['tri.ePrimaLat'], n(T.ePrimaLat, 1), 'cm/s', 'tri.ePrimaLat', true);
    L(_DOP_ROT['tri.ondaS'],   n(T.ondaS, 1),   'cm/s', 'tri.ondaS',   true);""")

P('t2-filas-insuf',
  """    L(_DOP_ROT['tri.vtiVt'],       n(T.vtiVt, 1),       'cm',   'tri.vtiVt',       true);""",
  """    /* ══ LOTE 30 - TAREA 2 — LA CUANTIFICACION DE LA IT, JUNTO A LAS OTRAS FILAS DE IT ═══
       Van DESPUES de la PSAP y ANTES de la estenosis, que es lo que agrupa las siete filas de la
       insuficiencia tricuspidea -- Vmax IT, su gradiente, la PSAP y estas cuatro -- en un solo
       tramo de la tabla. Es el mismo agrupamiento semantico que la mitral tiene en su columna de
       la insuficiencia (Vmax IM, Grad Max IM, VTI IM, aliasing, Radio PISA, Vena contracta).
       ⚠️ `f[6]` -- LA COLUMNA -- NO DECIDE NADA DESDE MEDIR-3: hay UNA sola tabla y el orden es
       el de emision, asi que el `L` de estas cuatro no las manda a ninguna columna; se emiten con
       `L` para no mentir sobre un dato de la fila que `_dopMetaGuardado` sigue leyendo.
       ⚠️ TRES SIN «Medir» Y CON SU ✕, exactamente como sus hermanas mitrales: el Radio PISA y la
       Vena contracta son distancias sobre 2D y la velocidad de aliasing la da el equipo. El
       `armable` en falso es lo que las deja asi, y el que lo hace cumplir de verdad es que no
       esten en `_DOP_HERR`.
       ⚠️ LOS DECIMALES SON LOS DE SUS HERMANAS MITRALES, uno por uno: uno para el VTI, el radio y
       la vena contracta, y CERO para el aliasing -- «que es como la publica la escala de color del
       equipo», dice la fila mitral, y el campo del informe guarda un entero. */
    R(_DOP_ROT['tri.vtiIt'],     n(T.vtiIt, 1),     'cm',   'tri.vtiIt',     true);
    R(_DOP_ROT['tri.vmaxAlias'], n(T.vmaxAlias, 0), 'cm/s', 'tri.vmaxAlias', false);
    R(_DOP_ROT['tri.pisa'],      n(T.pisa, 1),      'mm',   'tri.pisa',      false);
    R(_DOP_ROT['tri.vc'],        n(T.vc, 1),        'mm',   'tri.vc',        false);
    L(_DOP_ROT['tri.vtiVt'],       n(T.vtiVt, 1),       'cm',   'tri.vtiVt',       true);""")

ESCRIBIR = ('--check' not in sys.argv)
# ── guardian ──────────────────────────────────────────────────────────────────────────────
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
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
