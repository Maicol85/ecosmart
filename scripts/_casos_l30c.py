#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 3: TC-262 y TC-1121 ganan la fila y el par del anillo mitral.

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


# ── TC-262: la lista exhaustiva de la MITRAL gana su ultima fila ─────────────────────────
P('tc262-mit',
  """        mit: ['Onda E','Onda A',"e' septal","e' lateral","e' promedio",'THP VM','TRIV','TDE',
              'VTI VM pulsado','VTI VM CW','Grad Medio VM',
              'AVM por THP','AVM por continuidad','E/A',"E/e' (prom)",'Vmax IM','Grad Máx IM','VTI IM',
              'Vmax aliasing','Radio PISA','Vena contracta'],""",
  """        /* ADAPTADO 2026-12-09 (LOTE 30, TAREA 3): el diametro del anillo mitral entra AL
           FINAL, que es la orden literal. Es la entrada del calculo por continuidad de la
           insuficiencia mitral -- calcContIM lo lee con vPlaus('diam_mit') y de ahi sale el area
           del anillo, el volumen mitral por latido, el Vol-R y la FR --, y hasta hoy el visor no
           tenia por donde cargarlo. La lista sigue siendo exhaustiva por los DOS lados. */
        mit: ['Onda E','Onda A',"e' septal","e' lateral","e' promedio",'THP VM','TRIV','TDE',
              'VTI VM pulsado','VTI VM CW','Grad Medio VM',
              'AVM por THP','AVM por continuidad','E/A',"E/e' (prom)",'Vmax IM','Grad Máx IM','VTI IM',
              'Vmax aliasing','Radio PISA','Vena contracta','Ø anillo mitral'],""")

# ── TC-1121: los pares pasan de 41 a 42 ──────────────────────────────────────────────────
P('tc1121-anillo',
  """      const _l30Pares = { 'tri.ondaE':'dt_onda_e', 'tri.ondaA':'dt_onda_a',
        'tri.ePrimaLat':'dt_eprime_lat', 'tri.vtiIt':'it_vti', 'tri.vc':'it_vc',
        'tri.pisa':'it_pisa_r', 'tri.vmaxAlias':'it_pisa_val' };""",
  """      /* LOTE 30 - TAREA 3: el OCTAVO par del lote, el anillo mitral, cuya unidad tambien se
         verifico leyendo su label -- «Ø anillo mitral (mm)» -- y cuya fila publica mm. */
      const _l30Pares = { 'tri.ondaE':'dt_onda_e', 'tri.ondaA':'dt_onda_a',
        'tri.ePrimaLat':'dt_eprime_lat', 'tri.vtiIt':'it_vti', 'tri.vc':'it_vc',
        'tri.pisa':'it_pisa_r', 'tri.vmaxAlias':'it_pisa_val',
        'mit.diamAnillo':'diam_mit' };""")

P('tc1121-42',
  """      ex.push(['(A1) los campos de los 41 pares declarados EXISTEN en el formulario, el TDE tricuspideo y las siete filas nuevas de la tricuspide incluidos',
        Object.keys(_MED_APP_DECL).length === 41 && faltan.length === 0 &&""",
  """      ex.push(['(A1) los campos de los 42 pares declarados EXISTEN en el formulario, el TDE tricuspideo, las siete filas nuevas de la tricuspide y el anillo mitral incluidos',
        Object.keys(_MED_APP_DECL).length === 42 && faltan.length === 0 &&""")

P('tc1121-41txt',
  """        'n=' + Object.keys(_MED_APP_DECL).length + ' faltan=' + (faltan.join(',') || 'ninguno') +
        ' triTde=' + String(_MED_APP_DECL['tri.tde']) +
        ' l30mal=' + (_l30Mal.join(',') || 'ninguno') +
        ' mitAlias=' + String(_MED_APP_DECL['mit.vmaxAlias'])]);""",
  """        'n=' + Object.keys(_MED_APP_DECL).length + ' faltan=' + (faltan.join(',') || 'ninguno') +
        ' triTde=' + String(_MED_APP_DECL['tri.tde']) +
        ' l30mal=' + (_l30Mal.join(',') || 'ninguno') +
        ' mitAlias=' + String(_MED_APP_DECL['mit.vmaxAlias']) +
        ' anillo=' + String(_MED_APP_DECL['mit.diamAnillo'])]);""")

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
