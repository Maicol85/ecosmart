#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 4: TC-262 gana los cuatro calculados nuevos, y su siembra los enciende.

/!\ EL GUARDIAN CHEQUEA EL ACENTO GRAVE: el destino es `scripts/test_clinico.mjs`, donde el
    cuerpo de cada caso es un TEMPLATE LITERAL.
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


# ── La siembra enciende los CUATRO calculados nuevos ────────────────────────────────────
#    Sin esto el inventario no los ve: son derivados y sus filas solo se emiten con sus
#    insumos cargados, asi que la lista los contaria como «faltan» o, peor, no los
#    contaria nunca y una perdida futura pasaria en verde.
P('tc262-siembra',
  """      Object.assign(E.tri, { vmaxIt:3, vmaxEt:1.5 });
      Object.assign(E.pul, { vmaxIp:2, vmaxEp:1.5, tap:100, vp:1.2, diamTsvd:25, vtiPul:18 });""",
  """      /* ADAPTADO 2026-12-09 (LOTE 30, TAREA 4): la siembra gana las TRES ondas del llenado
         tricuspideo y la Vmax TELEDIASTOLICA de la IP, porque los cuatro calculados nuevos son
         DERIVADOS y sus filas solo se emiten con sus insumos cargados. Sin esto el inventario no
         los ve, y una perdida futura pasaria en verde -- que es lo contrario de lo que este caso
         existe para hacer. Los numeros dan cocientes que no son redondos a proposito:
         80/50 = 1,6 y 80/10 = 8,0. */
      Object.assign(E.tri, { vmaxIt:3, vmaxEt:1.5, ondaE:80, ondaA:50, ePrimaLat:10 });
      Object.assign(E.pul, { vmaxIp:2, vmaxIpTd:1.5, vmaxEp:1.5, tap:100, vp:1.2,
                             diamTsvd:25, vtiPul:18 });""")

# ── El inventario de la TRICUSPIDE gana los dos cocientes ───────────────────────────────
P('tc262-tri-calc',
  """              'VTI diastólico tricuspídeo','Gradiente medio ET','THP tricuspídeo','TDE',
              'Vmax ET','Grad Máx ET','Diam VCI'],""",
  """              'VTI diastólico tricuspídeo','Gradiente medio ET','THP tricuspídeo','TDE',
              'Vmax ET','Grad Máx ET','Diam VCI',
              /* LOTE 30 - TAREA 4: los dos cocientes, que se emiten marcados calc -- o sea que
                 NO se dibujan en la tabla de pantalla pero SI viajan en la imagen que se guarda
                 en la biblioteca y en su meta, que es la leccion de MEDIR-5. El E/e' declara su
                 anillo en el rotulo aunque la tricuspide tenga uno solo: el artefacto que circula
                 solo no sabe cual es. */
              'E/A tricuspídeo',"E/e' tricuspídeo (lateral)"],""")

# ── El inventario de la PULMONAR gana las dos presiones ─────────────────────────────────
P('tc262-pul-calc',
  """        pul: ['Vmax proto-diast. IP','Grad Máx IP','Vmax telediastólica IP','Vmax pulmonar',
              'Grad Máx pulmonar','TAP','Diam TSVD','VTI Pulmonar (TSVD)','Vol Eyectivo VD']""",
  """        /* LOTE 30 - TAREA 4: las dos presiones pulmonares por la insuficiencia pulmonar, que
           tambien se emiten marcadas calc.
           /!\\ EL ROTULO DICE «(sin PmAD)» PORQUE ESTA ESCENA NO TIENE VCI, igual que la PSAP de
           la tricuspide, que por ese mismo motivo no esta en su lista. Es la forma del rotulo que
           corresponde a este estado, no un descuido: con la VCI cargada diria «(PmAD X)» y las
           cuatro escenas de _psapEsc, mas abajo, son las que ejercitan ese otro camino. */
        pul: ['Vmax proto-diast. IP','Grad Máx IP','Vmax telediastólica IP','Vmax pulmonar',
              'Grad Máx pulmonar','TAP','Diam TSVD','VTI Pulmonar (TSVD)','Vol Eyectivo VD',
              'PAPm (sin PmAD)','PAPd (sin PmAD)']""")

ESCRIBIR = ('--check' not in sys.argv)
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
    if '`' in nuevo:
        print('ABORTA · "%s" trae un ACENTO GRAVE.' % nombre)
        fallo = True
        continue
    S = S.replace(ancla, nuevo, 1)

if fallo:
    print('NADA SE ESCRIBIO.')
    sys.exit(1)

if ESCRIBIR:
    with io.open(RUTA, 'w', encoding='utf-8') as fh:
        fh.write(S)
    r = subprocess.run(['node', '--check', RUTA], capture_output=True, text=True)
    if r.returncode != 0:
        print('OJO · node --check FALLO tras escribir:')
        print(r.stderr[:900])
        sys.exit(2)
    print('OK · %d parches · %d -> %d bytes · node --check PASA' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez' % len(PARCHES))
