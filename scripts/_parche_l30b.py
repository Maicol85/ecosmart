#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 3: la fila del diametro del anillo mitral. Parche con guardian.

/!\ TODO LO QUE ENTRA AL ARCHIVO PASA POR ACA (regla L26-h). El guardian aborta ANTES de
    escribir si un ancla no aparece exactamente una vez.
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
# 1 · EL ESTADO
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-estado',
  """    mit: { ondaE:null, ondaA:null, ePrimaSept:null, ePrimaLat:null, vmaxIm:null,
           vtiVm:null, vtiVmCw:null, vtiIm:null, gradMedioVm:null, pht:null,
           triv:null, tde:null, vmaxAlias:null, pisa:null, vc:null },""",
  """    /* ══ LOTE 30 - TAREA 3 — EL DIAMETRO DEL ANILLO MITRAL ═════════════════════════════
       `diamAnillo` -> `diam_mit`, cuya etiqueta en el formulario es «Ø anillo mitral (mm)» y su
       banda en `DCM_RANGO` es [10,60] mm. Es LA ENTRADA del calculo por continuidad de la
       insuficiencia mitral: `calcContIM` lo lee con `vPlaus('diam_mit')` y de ahi sale el area
       del anillo, el volumen mitral por latido, el Vol-R y la FR por continuidad.
       ⚠️ NO ALIMENTA LA EROA POR CONTINUIDAD, y conviene no confundirlas: esa es
       `Vol-R / im_itv` -- el VTI del CHORRO por CW --, que es otro campo. Lo dice `calcContIM`
       en su propio comentario, donde esta escrito por que la EROA no se calcula con el anillo.
       ⚠️ Y VA SIN «Medir» PORQUE NO HAY BOTON QUE LO MIDA: es una DISTANCIA sobre 2D y el cajon
       de Distancia no tiene grupo mitral -- `_D2_GRUPOS_DATO` son vi, vd, ao, ai y vci --, asi
       que crear uno seria una pantalla nueva y la orden lo prohibe expresamente. Queda como
       `mit.pisa` y `mit.vc`: el numero se toca y se escribe a mano, con su ✕. Declarado en
       L30-c. */
    mit: { ondaE:null, ondaA:null, ePrimaSept:null, ePrimaLat:null, vmaxIm:null,
           vtiVm:null, vtiVmCw:null, vtiIm:null, gradMedioVm:null, pht:null,
           triv:null, tde:null, vmaxAlias:null, pisa:null, vc:null, diamAnillo:null },""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 2 · EL ROTULO — el de la app, palabra por palabra
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-rot',
  """  'tri.pisa':'Radio PISA IT', 'tri.vmaxAlias':'Valiasing IT'
};""",
  """  'tri.pisa':'Radio PISA IT', 'tri.vmaxAlias':'Valiasing IT',
  /* ══ LOTE 30 - TAREA 3 — EL ROTULO ES EL DE LA APP, CON SU Ø ════════════════════════════
     La etiqueta del campo dice «Ø anillo mitral (mm)»; la unidad la publica la columna de la
     fila, asi que el rotulo es el nombre sin ella. El simbolo se conserva porque es el que el
     medico ve en el formulario, y dos nombres para la misma medicion es como termina cargando
     una cosa en el campo de la otra. */
  'mit.diamAnillo':'Ø anillo mitral'
};""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 3 · EL PAR CON SU CAMPO DEL INFORME
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-par',
  """  'tri.vmaxAlias':'it_pisa_val'       // Valiasing IT (cm/s) <-> cm/s
});""",
  """  'tri.vmaxAlias':'it_pisa_val',      // Valiasing IT (cm/s) <-> cm/s
  /* ══ LOTE 30 - TAREA 3 — EL ANILLO MITRAL ═════════════════════════════════════════════════
     /!\\ LA UNIDAD SE VERIFICO LEYENDO EL `label`: «Ø anillo mitral (mm)», y la fila publica mm.
     /!\\ Y SU BANDA **SI** SE RESUELVE, a diferencia de las siete de la tricuspide, y no es una
     inconsistencia: `_medAppCampo` consulta PRIMERO `_DOP_BANDA_DE` y este par entra por la
     cuarta fuente, que no da banda. La banda de `diam_mit` -- [10,60] mm en `DCM_RANGO` -- la
     aplica la app en su propio campo por `vPlaus`, no el cajon. Nada se le agrega a
     `_DOP_BANDA_DE` en este lote: las bandas de plausibilidad estan FUERA por orden expresa. */
  'mit.diamAnillo':'diam_mit'         // Ø anillo mitral (mm) <-> mm
});""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 4 · LA FILA, AL FINAL DE LAS TABLAS DE LA MITRAL
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t3-fila',
  """    R(_DOP_ROT['mit.pisa'], n(M.pisa, 1), 'mm',   'mit.pisa',  false);
    R(_DOP_ROT['mit.vc'],   n(M.vc, 1),   'mm',   'mit.vc',    false);""",
  """    R(_DOP_ROT['mit.pisa'], n(M.pisa, 1), 'mm',   'mit.pisa',  false);
    R(_DOP_ROT['mit.vc'],   n(M.vc, 1),   'mm',   'mit.vc',    false);
    /* ══ LOTE 30 - TAREA 3 — EL ANILLO MITRAL, AL FINAL DE LA TABLA ═══════════════════════
       Va ULTIMA de las filas de pantalla, que es la orden literal («AL FINAL de las tablas de
       la mitral»). Las cuatro que la siguen en la emision son `calc`, asi que `_dopFilasPantalla`
       las filtra y esta queda siendo la ultima que el medico ve.
       ⚠️ SIN «Medir» Y CON UN DECIMAL, como el Radio PISA y la Vena contracta de arriba: es una
       distancia sobre 2D y el cajon de Distancia no tiene grupo mitral que la mida. El numero se
       toca y se escribe a mano, con su ✕ y con su circulo.
       ⚠️ EL CUADRO DE ESCRITURA A MANO PUBLICA SU BANDA, y la de este campo NO sale de
       `_dopBanda` -- que devuelve null, porque el par entra por `_MED_APP_DECL` -- sino de la
       app, que la aplica en `diam_mit` con `vPlaus`. O sea: el visor acepta cualquier numero y la
       app lo marca al recibirlo. Es la conducta de las otras cuarenta filas del cajon sin banda,
       no una excepcion de esta; queda declarado en L30-f con lo que haria falta para cerrarlo. */
    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 1), 'mm', 'mit.diamAnillo', false);""")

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
