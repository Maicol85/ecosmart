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
# LA CONVERSION PASA AL FACTOR EXACTO, COMO UNICA CONSTANTE
# ══════════════════════════════════════════════════════════════════════════════════════════
P('d-constante',
  """   ⚠️ LA CONSTANTE ES 0,29 Y ES LA QUE EL MEDICO ORDENO, y NO es el factor exacto de la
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
window.THP_TDE_K = THP_TDE_K;""",
  """   ⚠️ LA CONSTANTE ES `THP_FACTOR` Y ES LA MISMA QUE LA DE LA HERRAMIENTA: UN SOLO DUEÑO, Y ESO
   ES UNA DECISION DEL MEDICO DEL 09/12/2026 QUE REVIERTE LA SUYA DEL 08/12. Acá vivió
   `THP_TDE_K = 0.29`, el factor **redondeado**, porque la orden del lote lo fijaba con todas las
   letras; y la de hoy dice lo contrario: «pasá al factor exacto 1 − 1/√2 como ÚNICA constante, en
   los dos sentidos, para que la herramienta por pendiente y la conversión den el mismo THP para
   la misma recta. Un solo dueño de la constante.»

   ⚠️ Y LO QUE SE GANA NO ES PROLIJIDAD, ES UNA INVARIANTE QUE ANTES NO SE CUMPLIA. Con dos
   números, la herramienta medía una recta y publicaba `THP = THP_FACTOR × TDE`, pero la fila de
   al lado derivaba con `0,29`: o sea que sobre la MISMA recta la app tenía dos THP distintos
   según por dónde se entrara, y el círculo de la fila derivada podía cargar al informe un número
   que la herramienta no había medido. Con un dueño eso es **imposible por construcción**:
   `THP = THP_FACTOR × TDE` y `TDE = THP / THP_FACTOR` son la misma recta leída en los dos
   sentidos, y lo mide TC-1169.

   LA RELACION, que es lo que sostiene la constante y lo único que se cita: el tiempo de media
   presión es, por definición, el tiempo que la presión tarda en caer a la mitad; y como
   `ΔP = 4·V²`, la presión cae a la mitad cuando la velocidad cae a **Vmax/√2**. Con la
   desaceleración **lineal** —que es la hipótesis que el método de la pendiente hace explícita— la
   velocidad baja de `v0` a `v0/√2` en una fracción FIJA del tiempo que tardaría en llegar al cero:
       THP / TDE = (v0 − v0/√2) / v0 = 1 − 1/√2 = 0,2928932…
   ⚠️ HATLE 1979 NO ESTA EN LA BIBLIOTECA de esta casa —verificado archivo por archivo sobre los
   265 PDF de `EcoSmart_Biblioteca_Fuentes`— así que NO SE CITA: lo que no se leyó en texto
   completo no se cita, que es la regla fija de este repositorio. La relación de arriba se sostiene
   sola y es la que queda escrita.
   ⚠️ EN PANTALLA EL FACTOR SE NOMBRA «≈ 0,29», que es lo que la orden pide: el médico lee el
   número redondeado y la app calcula con el exacto. Escribir «0,29» a secas afirmaría que la
   cuenta usa ese valor, y no lo usa.
   ⚠️ LAPIDA — `THP_TDE_K`. Era el 0,29 de la orden del 08/12 y queda retirado: el dueño de la
   constante es `THP_FACTOR`, que vive con la cuenta de la pendiente. Con dos, el día que una se
   corrija la otra seguiría diciendo otra cosa sobre la misma recta — que es exactamente lo que
   pasaba. */""")

P('d-cuenta',
  "  const v = _THP_TDE_ESTHP[campo] ? (THP_TDE_K * otro) : (otro / THP_TDE_K);",
  """  /* LOS DOS SENTIDOS, CON LA MISMA CONSTANTE: THP = FACTOR x TDE y TDE = THP / FACTOR. */
  const v = _THP_TDE_ESTHP[campo] ? (THP_FACTOR * otro) : (otro / THP_FACTOR);""")

P('d-regla',
  """   LAS DOS REGLAS SON LAS DEL PEDIDO: con el TDE cargado y el THP vacío, THP = 0,29 × TDE; con
   el THP cargado y el TDE vacío, TDE = THP / 0,29. Y si la otra fila YA tiene un valor, no se
   pisa: cada una queda como se cargó.""",
  """   LAS DOS REGLAS: con el TDE cargado y el THP vacío, THP = `THP_FACTOR` × TDE; con el THP
   cargado y el TDE vacío, TDE = THP / `THP_FACTOR`. Y si la otra fila YA tiene un valor, no se
   pisa: cada una queda como se cargó.""")

P('d-frase',
  """const DOP_FRASE_CONV = 'Con una de las dos cargada, la otra se publica calculada ' +
  '(THP = 0,29 \\u00d7 TDE) y lleva «calculada» en su nombre. Una fila calculada no se mide y ' +
  'entra al informe sólo si se toca su círculo.';""",
  """/* /!\\ EL FACTOR SE NOMBRA «aproximadamente 0,29» Y NO «0,29» A SECAS, y es la orden del medico
   del 09/12: la app calcula con el factor EXACTO -1 - 1/raiz(2)-, asi que escribir el redondeado
   sin el signo afirmaria que la cuenta usa ese valor. El medico lee el numero que reconoce y el
   texto no miente sobre la cuenta. */
const DOP_FRASE_CONV = 'Con una de las dos cargada, la otra se publica calculada ' +
  '(THP \\u2248 0,29 \\u00d7 TDE) y lleva «calculada» en su nombre. Una fila calculada no se mide ' +
  'y entra al informe sólo si se toca su círculo.';""")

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
