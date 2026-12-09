#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - adaptacion de TC-262 por las siete filas nuevas de la tricuspide.

/!\ EL GUARDIAN CHEQUEA EL ACENTO GRAVE, y aca SI hace falta: el destino es
    `scripts/test_clinico.mjs`, donde el cuerpo de cada caso es un TEMPLATE LITERAL. Un acento
    grave -aunque este dentro de un comentario- cierra la cadena y el archivo deja de parsear
    con un SyntaxError que apunta decenas de lineas ANTES del culpable. Es la trampa que esta
    casa pago cuarenta y nueve tandas seguidas.
"""
import io, os, sys, subprocess

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'test_clinico.mjs')
RUTA = os.path.normpath(RUTA)

with io.open(RUTA, encoding='utf-8') as fh:
    S = fh.read()

ORIG = S
PARCHES = []


def P(nombre, ancla, nuevo):
    PARCHES.append((nombre, ancla, nuevo))


# ══════════════════════════════════════════════════════════════════════════════════════════
# TC-262 — el inventario exhaustivo de filas gana las SIETE de la tricuspide.
#   NO se afloja ninguna condicion: la lista sigue siendo exhaustiva por los DOS lados, asi que
#   se pone roja tanto si una de las siete desaparece como si aparece otra que nadie declaro.
#   Lo que cambia es QUE filas se declaran, que es exactamente lo que este caso mide.
# ══════════════════════════════════════════════════════════════════════════════════════════
P('tc262-tri',
  """        tri: ["Onda S' tricuspídeo",'TRIV (TDI)','Vmax IT','G. Máx AD-VD',
              'VTI diastólico tricuspídeo','Gradiente medio ET','THP tricuspídeo','TDE',
              'Vmax ET','Grad Máx ET','Diam VCI'],""",
  """        /* ADAPTADO 2026-12-09 (LOTE 30, TAREA 2): SIETE filas nuevas, y el orden de la lista
           es el de EMISION -- las tres del llenado arriba, como en la mitral, y las cuatro de la
           cuantificacion de la IT junto a las otras filas de IT, despues de la PSAP. La tabla no
           pierde ni duplica nada: las once que ya estaban siguen, con su mismo rotulo.
           Los rotulos de las tres primeras CONSERVAN la palabra que los distingue porque la app
           los distingue en su propio label -- «Onda E (cm/s)» contra «Onda E tricuspidea (cm/s)»
           --, que es lo contrario del TDE, donde la app llama igual a las dos filas. */
        tri: ['Onda E tricuspídea','Onda A tricuspídea',"e' anular lateral tricuspídeo",
              "Onda S' tricuspídeo",'TRIV (TDI)','Vmax IT','G. Máx AD-VD',
              'VTI IT','Valiasing IT','Radio PISA IT','Vena contracta',
              'VTI diastólico tricuspídeo','Gradiente medio ET','THP tricuspídeo','TDE',
              'Vmax ET','Grad Máx ET','Diam VCI'],""")

ESCRIBIR = ('--check' not in sys.argv)
# ── guardian ──────────────────────────────────────────────────────────────────────────────
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
    if '`' in nuevo:
        print('ABORTA · "%s" trae un ACENTO GRAVE: cerraria el template literal del caso.' % nombre)
        fallo = True
        continue
    S = S.replace(ancla, nuevo, 1)

if fallo:
    print('NADA SE ESCRIBIO.')
    sys.exit(1)

if ESCRIBIR:
    with io.open(RUTA, 'w', encoding='utf-8') as fh:
        fh.write(S)
    # /!\ PARSEAR NO ES EVALUAR, pero un `node --check` aca si caza el acento grave suelto, que
    #     es el modo de falla que de verdad ocurre en este archivo.
    r = subprocess.run(['node', '--check', RUTA], capture_output=True, text=True)
    if r.returncode != 0:
        print('OJO · node --check FALLO tras escribir:')
        print(r.stderr[:900])
        sys.exit(2)
    print('OK · %d parches · %d -> %d bytes · node --check PASA' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez' % len(PARCHES))
