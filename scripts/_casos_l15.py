#!/usr/bin/env python3
# Inserta casos nuevos en scripts/test_clinico.mjs con un guardian de acentos graves.
# Un acento grave de mas dentro de MI PROPIO comentario cierra el template antes de tiempo y
# lo que queda a veces es JS VALIDO: node --check pasa y el caso se registra con fn mal.
# Por eso se CUENTAN: el cuerpo de un caso lleva EXACTAMENTE dos, el que abre y el que cierra.
import io, sys, subprocess
DEST = 'scripts/test_clinico.mjs'
ANCLA = "\n\n\n\n\ntry {"

def main(rutas):
    s = io.open(DEST, encoding='utf-8').read()
    if s.count(ANCLA) != 1:
        print('FALLO: el ancla de la cola del runner no aparece exactamente una vez'); sys.exit(1)
    bloques = []
    for r in rutas:
        t = io.open(r, encoding='utf-8').read()
        g = t.count(chr(96))
        if g != 2:
            print('ABORTA: %s tiene %d acentos graves y tienen que ser 2' % (r, g)); sys.exit(1)
        if 'caso(' not in t:
            print('ABORTA: %s no declara ningun caso' % r); sys.exit(1)
        bloques.append(t.rstrip('\n'))
    s = s.replace(ANCLA, '\n' + '\n'.join(bloques) + ANCLA)
    io.open(DEST, 'w', encoding='utf-8').write(s)
    r = subprocess.run(['node', '--check', DEST], capture_output=True, text=True)
    if r.returncode != 0:
        print('ABORTA: el archivo no parsea tras insertar'); print(r.stderr[:800]); sys.exit(1)
    print('OK: insertados %d caso(s)' % len(bloques))

if __name__ == '__main__':
    main(sys.argv[1:])
