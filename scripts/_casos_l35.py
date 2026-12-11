# -*- coding: utf-8 -*-
"""LOTE 35 - inserta TC-1185 a TC-1188 en scripts/test_clinico.mjs, con guardian.

Guardas, EN ESTE ORDEN y antes de escribir una sola letra:
  1 - el trozo trae EXACTAMENTE 8 acentos graves (los cuatro pares de delimitador);
  2 - no trae ninguna barra invertida (en un template literal no sobrevive);
  3 - los cuatro TC- no existen todavia en el archivo;
  4 - `node --check` sobre una COPIA del archivo ya fusionado.
La cuarta es la unica que caza un acento grave de mas dentro de un comentario mio, que es lo
que el lote 34 pago chequeando DESPUES de escribir.
"""
import io, os, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCH = os.path.join(RAIZ, 'scripts', 'test_clinico.mjs')
TROZO = sys.argv[1] if len(sys.argv) > 1 else ''
ANCLA = "caso('TC-1184',"

def main():
    if not TROZO or not os.path.exists(TROZO):
        print('  falta el archivo del trozo'); return 2
    t = io.open(TROZO, encoding='utf-8').read()
    ag = t.count('`')
    print('  acentos graves en el trozo: %d (deben ser 8)' % ag)
    if ag != 8: print('  ABORTA'); return 2
    if '\\' in t: print('  ABORTA: el trozo trae una barra invertida'); return 2
    s = io.open(ARCH, encoding='utf-8').read()
    for tc in ('TC-1185', 'TC-1186', 'TC-1187', 'TC-1188'):
        if ("caso('" + tc + "'") in s:
            print('  ABORTA: %s ya esta en el archivo' % tc); return 3
    if s.count(ANCLA) != 1:
        print('  ABORTA: el ancla %s empareja %d veces' % (ANCLA, s.count(ANCLA))); return 2
    # El final del caso TC-1184: el primer cierre de template literal despues de su ancla.
    i = s.index(ANCLA)
    j = s.index('\n`);\n', i) + len('\n`);\n')
    nuevo = s[:j] + t + s[j:]
    fd, tmp = tempfile.mkstemp(suffix='.mjs')
    os.close(fd)
    with io.open(tmp, 'w', encoding='utf-8') as f:
        f.write(nuevo)
    r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
    if r.returncode != 0:
        print('  ABORTA: node --check sobre la copia fusionada dice:')
        print(r.stderr[:1200]); os.unlink(tmp); return 4
    os.unlink(tmp)
    with io.open(ARCH, 'w', encoding='utf-8') as f:
        f.write(nuevo)
    print('  insertado y parseando. Casos en el archivo: %d' % nuevo.count("caso('TC-"))
    return 0

sys.exit(main())
