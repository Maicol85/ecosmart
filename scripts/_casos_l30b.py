#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - adaptacion de TC-1121: los pares declarados pasan de 34 a 41.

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


P('tc1121-a1',
  """      ex.push(['(A1) los campos de los 34 pares declarados EXISTEN en el formulario, el TDE tricuspideo incluido',
        Object.keys(_MED_APP_DECL).length === 34 && faltan.length === 0 &&
        _MED_APP_DECL['tri.tde'] === 'dt_tde',
        'n=' + Object.keys(_MED_APP_DECL).length + ' faltan=' + (faltan.join(',') || 'ninguno') +
        ' triTde=' + String(_MED_APP_DECL['tri.tde'])]);""",
  """      /* ADAPTADO 2026-12-09 (LOTE 30, TAREA 2): los pares pasan de 34 a 41 con las SIETE filas
         nuevas de la tricuspide, cuyos campos del informe ya existian todos. Es consecuencia
         autorizada, y la condicion queda MAS FUERTE que antes: se exigen los siete pares nuevos
         POR NOMBRE y con su campo, no solo el conteo, asi que tambien se rompe si uno se pierde
         o cambia de campo. La unidad de cada uno se verifico leyendo la etiqueta de su campo
         -- la condicion de P13-e -- y lo mide TC-1170 (B1).
         /!\\ tri.vmaxAlias TIENE QUE APUNTAR A it_pisa_val Y NO A pisa_val: ese ultimo es el de
         la MITRAL, al que ya apunta mit.vmaxAlias. Son dos velocidades de aliasing distintas,
         una por valvula, y cruzarlas mandaria el numero de un jet al campo del otro -- asi que
         el par se exige por su VALOR y no solo por su existencia. */
      const _l30Pares = { 'tri.ondaE':'dt_onda_e', 'tri.ondaA':'dt_onda_a',
        'tri.ePrimaLat':'dt_eprime_lat', 'tri.vtiIt':'it_vti', 'tri.vc':'it_vc',
        'tri.pisa':'it_pisa_r', 'tri.vmaxAlias':'it_pisa_val' };
      const _l30Mal = Object.keys(_l30Pares).filter(k => _MED_APP_DECL[k] !== _l30Pares[k]);
      ex.push(['(A1) los campos de los 41 pares declarados EXISTEN en el formulario, el TDE tricuspideo y las siete filas nuevas de la tricuspide incluidos',
        Object.keys(_MED_APP_DECL).length === 41 && faltan.length === 0 &&
        _MED_APP_DECL['tri.tde'] === 'dt_tde' && _l30Mal.length === 0 &&
        _MED_APP_DECL['mit.vmaxAlias'] === 'pisa_val',
        'n=' + Object.keys(_MED_APP_DECL).length + ' faltan=' + (faltan.join(',') || 'ninguno') +
        ' triTde=' + String(_MED_APP_DECL['tri.tde']) +
        ' l30mal=' + (_l30Mal.join(',') || 'ninguno') +
        ' mitAlias=' + String(_MED_APP_DECL['mit.vmaxAlias'])]);""")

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
