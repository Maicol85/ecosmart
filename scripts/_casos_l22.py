#!/usr/bin/env python3
"""Inserta los casos del lote 22 en scripts/test_clinico.mjs, con guardian.

ABORTA ANTES DE ESCRIBIR si el bloque trae un acento grave de mas. Es la trampa que esta
casa paga desde cuarenta tandas: un acento grave dentro de MI PROPIO comentario cierra el
template literal del cuerpo y lo que queda a veces es JS VALIDO, asi que `node --check`
pasa y el caso se registra con un cuerpo que no es una cadena. Cada caso lleva EXACTAMENTE
dos: el que abre su cuerpo y el que lo cierra.

Y verifica que la COLA del runner siga despues del ultimo caso: insertar al final buscando
"el proximo caso(" se lleva puesto el try/catch que cierra Chrome, y el sintoma es un suite
que corre y NO IMPRIME NADA, con codigo de salida 0.
"""
import re, sys, pathlib

RUNNER = pathlib.Path('scripts/test_clinico.mjs')
BLOQUE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/dev/stdin')
ANCLA  = "caso('TC-1118'"

txt = BLOQUE.read_text()
n = txt.count('`')
casos = len(re.findall(r"^caso\('TC-\d+'", txt, re.M))
if casos == 0:
    sys.exit('ABORTA: el bloque no declara ningun caso')
if n != casos * 2:
    sys.exit('ABORTA: %d acentos graves para %d casos (se esperaban %d). '
             'Hay uno de mas dentro de un comentario.' % (n, casos, casos * 2))

src = RUNNER.read_text()
if ANCLA not in src:
    sys.exit('ABORTA: no aparece el ancla %s' % ANCLA)
if any(c in src for c in [x for x in re.findall(r"caso\('(TC-111[0-9])'", txt)]):
    pass
for cid in re.findall(r"caso\('(TC-\d+)'", txt):
    if "caso('%s'" % cid in src:
        sys.exit('ABORTA: %s ya existe en el runner' % cid)

# el ultimo caso del runner termina en la primera linea que sea exactamente "`);"
i = src.index(ANCLA)
m = re.compile(r'^`\);$', re.M).search(src, i)
if not m:
    sys.exit('ABORTA: no se encontro el cierre del ultimo caso')
corte = m.end()
cola = src[corte:]
if 'cdp.close()' not in cola or 'finally' not in cola:
    sys.exit('ABORTA: la cola del runner no esta despues del ancla — se la llevaria puesta')

nuevo = src[:corte] + '\n\n' + txt.strip() + '\n' + cola
RUNNER.write_text(nuevo)
print('insertados: %s' % ', '.join(re.findall(r"caso\('(TC-\d+)'", txt)))
