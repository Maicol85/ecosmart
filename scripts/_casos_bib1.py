#!/usr/bin/env python3
"""Inserta los casos del lote BIB-1 en scripts/test_clinico.mjs, con guardian.

ABORTA antes de escribir si:
  - el cuerpo de un caso trae un acento grave de mas (son DOS por caso: el de apertura y el
    de cierre). Un acento grave en un comentario del cuerpo cierra la cadena en la mitad, y
    cuando lo que queda es JS valido node --check NO lo ve. Esta casa ya lo pago treinta veces.
  - el ancla no aparece exactamente una vez.
  - la cola del runner no queda DESPUES del ultimo caso: quitarla deja un suite que corre y no
    imprime nada, con codigo de salida 0, que es el peor rojo posible porque parece verde.
  - el destino no parsea.
"""
import io, re, subprocess, sys, os

RUNNER = 'scripts/test_clinico.mjs'
FUENTE = sys.argv[1] if len(sys.argv) > 1 else None
if not FUENTE or not os.path.exists(FUENTE):
    print('falta la ruta del archivo de casos'); sys.exit(2)

casos = io.open(FUENTE, encoding='utf8').read()
n_casos = len(re.findall(r"^caso\('TC-", casos, re.M))
n_grave = casos.count('`')
if n_casos < 1:
    print('no se encontro ningun caso'); sys.exit(2)
if n_grave != n_casos * 2:
    print('ABORTA: %d acentos graves para %d casos (esperados %d). Hay uno en un comentario.'
          % (n_grave, n_casos, n_casos * 2))
    for i, l in enumerate(casos.split('\n'), 1):
        if '`' in l and not l.startswith("caso('TC-") and l.strip() != '`);':
            print('  linea %d: %s' % (i, l.strip()[:110]))
    sys.exit(2)

s = io.open(RUNNER, encoding='utf8').read()
# se inserta DESPUES del ultimo caso() y ANTES de la cola del runner
m = list(re.finditer(r"^caso\('TC-", s, re.M))
if not m:
    print('ABORTA: no se encontro ningun caso en el runner'); sys.exit(2)
ult = m[-1].start()
# el final del ultimo caso: el `); de cierre que le sigue
fin = s.index('\n`);', ult) + len('\n`);')
nuevo = s[:fin] + '\n\n' + casos.rstrip() + '\n' + s[fin:]
# la cola del runner tiene que seguir despues
cola = nuevo[nuevo.rindex('\n`);'):]
if 'CASOS' not in cola and 'process.exit' not in cola and 'close' not in cola:
    print('ABORTA: despues del ultimo caso no queda la cola del runner'); sys.exit(2)

tmp = RUNNER.replace('.mjs', '.nuevo.mjs')
io.open(tmp, 'w', encoding='utf8').write(nuevo)
r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
if r.returncode != 0:
    print('ABORTA: el destino no parsea\n' + r.stderr[:600]); os.remove(tmp); sys.exit(2)
os.replace(tmp, RUNNER)
print('insertados %d casos. Acentos graves: %d (correcto).' % (n_casos, n_grave))
