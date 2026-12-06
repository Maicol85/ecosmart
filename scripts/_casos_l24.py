#!/usr/bin/env python3
# _casos_l24.py -- inserta los casos del LOTE 24 en scripts/test_clinico.mjs.
# GUARDIAN: cuenta los acentos graves del cuerpo y ABORTA si trae alguno. Un acento grave
# dentro de un comentario mio cierra el template antes de tiempo, y lo que queda a veces es
# JS VALIDO -- entonces node --check pasa y el caso queda registrado con el cuerpo roto.
import sys, re
BT = chr(96)
RUNNER = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1133'"

def insertar(cid, titulo, cuerpo_path):
    cuerpo = open(cuerpo_path).read()
    if BT in cuerpo:
        sys.exit('ABORTA: el cuerpo de %s trae %d acento(s) grave(s).' % (cid, cuerpo.count(BT)))
    s = open(RUNNER).read()
    if ("caso('%s'" % cid) in s:
        print('  %s ya estaba: no se toca' % cid); return
    b0 = s.count(BT)
    # el punto de insercion: el cierre del ULTIMO caso del archivo, ANTES de la cola del runner.
    i = s.rindex(ANCLA)
    j = s.index('\n' + BT + ');', i) + len('\n' + BT + ');')
    bloque = "\n\ncaso('%s', '%s', %s\n%s%s);\n" % (cid, titulo.replace("'", "\\'"), BT, cuerpo, BT)
    s = s[:j] + bloque + s[j:]
    assert s.count(BT) == b0 + 2, 'la cuenta de acentos graves no cierra'
    assert s.index('const s = await servir()') > s.rindex("caso('%s'" % cid), 'la cola del runner quedo ANTES del caso'
    open(RUNNER, 'w').write(s)
    print('  %s insertado' % cid)

if __name__ == '__main__':
    insertar(sys.argv[1], sys.argv[2], sys.argv[3])
