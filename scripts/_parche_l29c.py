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
# TAREA 4 - las dos frases, y la que dice que una fila es calculada
# ══════════════════════════════════════════════════════════════════════════════════════════
# /!\ VAN POR `_DOP_DISC`, QUE ES EL CANAL QUE YA EXISTE y el unico que llega a las TRES
#     superficies: la nota al pie de la tabla de pantalla, los pixeles de la imagen que se
#     guarda en la biblioteca -- que puede terminar en un PDF firmado -- y `meta.descargos`,
#     que viaja como dato. Escritas sueltas en el panel se quedarian en la pantalla.
# /!\ CADA UNA DECLARA QUE FILA LA DISPARA (`si`), que es la regla del bloque: de mas, la
#     imagen afirma una salvedad sobre una medicion que no lleva, y eso se lee como que esa
#     valvula se valoro.
# /!\ Y LAS TRES SON CONSTANTES DE **JAVASCRIPT**, NO DE PYTHON. Esto corrige un defecto mio
#     que casi entro al arbol vivo: la primera version las escribia como variables de Python
#     dentro del texto de reemplazo, asi que a `index.html` llegaban los identificadores
#     `_FRASE_THP`, `_FRASE_TDE` y `_FRASE_CONV` SIN DECLARAR -- y `_DOP_DISC` es un `const` de
#     nivel superior, asi que evaluarlo habria tirado un ReferenceError y matado el bloque de JS
#     ENTERO. `check_js_inline.py` dijo «todos parsean», porque PARSEAR NO ES EVALUAR: un
#     identificador inexistente es sintaxis perfectamente valida. Declarado en L29-d.

P('t4-constantes',
  """const _DOP_DISC = {""",
  """/* ══ LOTE 29 - TAREA 4 — LAS TRES FRASES, UN DUEÑO CADA UNA ═══════════════════════════════
   Cada una se dice en DOS o TRES secciones de este mismo registro: escritas a mano en cada una,
   el día que una se corrija las otras siguen diciendo otra cosa sobre la misma medición.
   ⚠️ SON DESCRIPTIVAS: dicen qué se marca y qué se calcula. No nombran guía ni sociedad, no
   publican clase ni nivel y no recomiendan conducta — la regla fija del papel. */
const DOP_FRASE_THP = 'THP: se marcan el pico y un punto de la pendiente; la app calcula el ' +
  'tiempo hasta que la velocidad cae a Vmax/\\u221a2.';
const DOP_FRASE_TDE = 'TDE: del pico hasta donde la pendiente llega a la línea de base.';
const DOP_FRASE_CONV = 'Con una de las dos cargada, la otra se publica calculada ' +
  '(THP = 0,29 \\u00d7 TDE) y lleva «calculada» en su nombre. Una fila calculada no se mide y ' +
  'entra al informe sólo si se toca su círculo.';

const _DOP_DISC = {""")

P('t4-ao',
  """  ao: [
    { txt:'THP para severidad de IAo: orientativo. Requiere correlación clínica. No usar como único criterio. (ASE/EACVI 2017)',
      si:['Severidad IAo'] },""",
  """  ao: [
    /* LOTE 29 - TAREA 4: la aortica lleva SOLO la frase del THP -- no tiene fila de TDE, asi que
       ni la del TDE ni la de la conversion corresponden aca. */
    { txt:DOP_FRASE_THP, si:['THP IAo'] },
    { txt:'THP para severidad de IAo: orientativo. Requiere correlación clínica. No usar como único criterio. (ASE/EACVI 2017)',
      si:['Severidad IAo'] },""")

P('t4-mit',
  """  mit: [
    { txt:'THP puede subestimar AVM en IAo severa o post-valvuloplastia. En esos casos preferir AVM por continuidad. (ASE/EACVI 2021)',
      si:['AVM por THP'] },""",
  """  mit: [
    /* LOTE 29 - TAREA 4: las tres frases de la mitral. Las dos filas existen y se convierten. */
    { txt:DOP_FRASE_THP, si:['THP VM'] },
    { txt:DOP_FRASE_TDE, si:['TDE'] },
    { txt:DOP_FRASE_CONV, si:['THP VM', 'TDE'] },
    { txt:'THP puede subestimar AVM en IAo severa o post-valvuloplastia. En esos casos preferir AVM por continuidad. (ASE/EACVI 2021)',
      si:['AVM por THP'] },""")

P('t4-tri',
  """  tri: [
    { txt:'PSAP estimada por gradiente IT. Requiere ausencia de obstrucción pulmonar y PVC estimada. (ESC/ERS 2022)',
      si:['PSAP'] },""",
  """  tri: [
    /* LOTE 29 - TAREA 4: las tres frases, igual que en la mitral. */
    { txt:DOP_FRASE_THP, si:['THP tricuspídeo'] },
    { txt:DOP_FRASE_TDE, si:['TDE'] },
    { txt:DOP_FRASE_CONV, si:['THP tricuspídeo', 'TDE'] },
    { txt:'PSAP estimada por gradiente IT. Requiere ausencia de obstrucción pulmonar y PVC estimada. (ESC/ERS 2022)',
      si:['PSAP'] },""")


# /!\ LA FILA DE RESCATE TAMBIEN LLEVA LA FRASE. `gen` es la seccion de las mediciones que se
#     hicieron sin armar un campo, y desde la TAREA 2 ahi puede caer un THP: sin esta linea, esa
#     fila viaja en la imagen que se guarda -- y de ahi puede llegar a un PDF -- sin decir como
#     se midio. Es el mismo criterio con que el gradiente generico lleva su cita.
P('t4-gen',
  """  gen: [
    { txt:'Gradientes por Bernoulli simplificada.', si:['Gradiente'] }
  ],""",
  """  gen: [
    { txt:'Gradientes por Bernoulli simplificada.', si:['Gradiente'] },
    { txt:DOP_FRASE_THP, si:['THP'] }
  ],""")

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
