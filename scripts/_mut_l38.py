#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones del lote 38 (L37-e y L37-l).

QUE HACE. Por cada mutacion: la aplica sobre una COPIA del arbol en un worktree aparte
--nunca sobre el archivo vivo--, corre los casos que le tocan y espera que alguno se
ponga ROJO. Una mutacion que sobrevive es un hueco de cobertura.

EL MOTOR ES EL DEL LOTE 37, que a su vez es el del 34, con sus tres guardas:
  1 - se escribe con flush + fsync y se RELEE comparando md5 contra el del mutante.
  2 - se verifica que la mutacion quedo en lo que se midio (dos formas: ancla ausente
      para las reversiones, reemplazo presente para las que insertan).
  3 - las anclas se verifican UNICAS antes de correr una sola mutacion.
Si algo de eso falla, el veredicto es NO CORRIO y no «sobrevivio».

DOS DE LAS CUATRO NO REVIERTEN NADA: vaciar los dos cajones por TODAS las puertas, y
dejar que el valor guardado le gane al dibujo que el medico tiene a la vista. Esa es la
mitad que un barrido de solo reversiones no mide.

    L38_WT=<worktree> L38_SAL=<dir> python3 -u scripts/_mut_l38.py
    ... M3            # solo algunas
"""
import hashlib
import io
import os
import re
import subprocess
import sys

REPO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart'
VIVO = os.path.join(REPO, 'index.html')
WT = os.environ.get('L38_WT', '')
SAL = os.environ.get('L38_SAL', '/tmp')


def md5(b):
    return hashlib.md5(b).hexdigest()


# (id, titulo, [(ancla, reemplazo), ...], [casos])
MUT = [
    ('M1', "L37-e: vuelve el vaciado de los dos cajones por la puerta 'bib' -- la decision P13-b del lote 13 (REVIERTE)",
     [("     si es el MISMO cineloop, y cerrar la vista B. */\n}\nwindow._cineSoltarAlAbrir",
       "     si es el MISMO cineloop, y cerrar la vista B. */\n"
       "  if (puerta === 'bib') {\n"
       "    try { if (typeof _dopLimpiar === 'function') _dopLimpiar(); } catch (e) {}\n"
       "    try { if (typeof _d2Limpiar === 'function') _d2Limpiar(); } catch (e) {}\n"
       "  }\n}\nwindow._cineSoltarAlAbrir")],
     ['TC-1024', 'TC-1191']),

    ('M2', 'L37-e DE MAS: se vacian los dos cajones por TODAS las puertas, la importacion incluida (NO revierte)',
     [("     si es el MISMO cineloop, y cerrar la vista B. */\n}\nwindow._cineSoltarAlAbrir",
       "     si es el MISMO cineloop, y cerrar la vista B. */\n"
       "  try { if (typeof _dopLimpiar === 'function') _dopLimpiar(); } catch (e) {}\n"
       "  try { if (typeof _d2Limpiar === 'function') _d2Limpiar(); } catch (e) {}\n"
       "}\nwindow._cineSoltarAlAbrir")],
     ['TC-249', 'TC-1191']),

    ('M3', 'L37-l: el dueno del area deja de consultar el almacen de A3 -- la fila vuelve a vivir en la columna de su vista (REVIERTE)',
     [("  try { const g = _medAreaVal[String(est)];\n"
       "        if (g != null && isFinite(g)) return Number(g); } catch (e) {}",
       "  try { const g = undefined;\n"
       "        if (g != null && isFinite(g)) return Number(g); } catch (e) {}")],
     ['TC-1144', 'TC-1191']),

    ('M5', 'L37-e DE MAS, otra vez pero contra los OTROS dos casos que el lote 13 nombro: TC-251 y TC-256 (NO revierte)',
     [("     si es el MISMO cineloop, y cerrar la vista B. */\n}\nwindow._cineSoltarAlAbrir",
       "     si es el MISMO cineloop, y cerrar la vista B. */\n"
       "  try { if (typeof _dopLimpiar === 'function') _dopLimpiar(); } catch (e) {}\n"
       "  try { if (typeof _d2Limpiar === 'function') _d2Limpiar(); } catch (e) {}\n"
       "}\nwindow._cineSoltarAlAbrir")],
     ['TC-251', 'TC-256']),

    ('M4', 'A3 DE MAS: el valor GUARDADO le gana al dibujo que el medico tiene a la vista (NO revierte)',
     [("  if (v != null) return v;", "  if (false) return v;")],
     ['TC-1191']),
]



def anclas_unicas(src):
    """Las anclas se verifican UNICAS antes de correr una sola mutacion."""
    mal = []
    for mid, tit, pares, casos in MUT:
        for anc, _ in pares:
            n = src.count(anc)
            if n != 1:
                mal.append((mid, n, anc.strip().split('\n')[0][:70]))
    return mal


def main():
    pedidas = [a for a in sys.argv[1:] if re.match(r'^M\d+$', a)]
    src = io.open(VIVO, encoding='utf-8').read()
    md5_vivo = md5(src.encode('utf-8'))
    print('arbol vivo: md5 %s, %d lineas' % (md5_vivo, src.count('\n') + 1))

    mal = anclas_unicas(src)
    if mal:
        print('\nABORTA: anclas que no emparejan EXACTAMENTE una vez:')
        for mid, n, frag in mal:
            print('   %s: %d apariciones -> %s' % (mid, n, frag))
        return 2
    print('las %d anclas emparejan exactamente una vez cada una.\n' % sum(len(p) for _, _, p, _ in MUT))

    if not WT or not os.path.isdir(WT):
        print('ABORTA: falta L38_WT (worktree de trabajo)')
        return 2
    destino = os.path.join(WT, 'index.html')

    res = []
    for mid, tit, pares, casos in MUT:
        if pedidas and mid not in pedidas:
            continue
        mut = src
        for anc, rep in pares:
            mut = mut.replace(anc, rep, 1)
        if mut == src:
            res.append((mid, 'NO CORRIO', 'la mutacion no cambio nada'))
            print('%-5s NO CORRIO  (sin cambio)  %s' % (mid, tit))
            continue
        esperado = md5(mut.encode('utf-8'))
        with io.open(destino, 'w', encoding='utf-8') as f:
            f.write(mut)
            f.flush()
            os.fsync(f.fileno())
        leido = io.open(destino, 'rb').read()
        if md5(leido) != esperado:
            res.append((mid, 'NO CORRIO', 'el mutante no quedo escrito'))
            print('%-5s NO CORRIO  (md5 del mutante no coincide)' % mid)
            continue
        txt = leido.decode('utf-8')
        # LA GUARDA EXISTE PARA CAZAR "la mutacion no se aplico", y tiene DOS formas segun el
        # tipo de mutacion. Una REVERSION hace desaparecer su ancla, asi que ahi se puede exigir
        # su ausencia. Una mutacion que INSERTA conserva el texto original dentro de su propio
        # reemplazo --es legitimo-- y exigir la ausencia del ancla la declaraba NO CORRIO sin que
        # nada estuviera mal: le paso a M7 y a M10 en la primera pasada. Para esas se exige que
        # el REEMPLAZO COMPLETO este presente, que es la misma garantia por el otro lado.
        falla = ''
        for anc, rep in pares:
            if rep not in txt:
                falla = 'el reemplazo no quedo en lo que se midio'
                break
            if anc not in rep and anc in txt:
                falla = 'el ancla sigue en lo que se midio'
                break
        if falla:
            res.append((mid, 'NO CORRIO', falla))
            print('%-5s NO CORRIO  (%s)' % (mid, falla))
            continue

        rojos, salidas = [], []
        for tc in casos:
            p = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', tc],
                               cwd=WT, capture_output=True, text=True, timeout=900)
            out = p.stdout + p.stderr
            salidas.append(out)
            if 'RESULTADO' not in out:
                rojos.append((tc, 'NO CORRIO'))
            elif ' CON FALLAS' in out:
                rojos.append((tc, 'ROJO'))
            else:
                rojos.append((tc, 'verde'))
        with io.open(os.path.join(SAL, '_sal_l38_%s.txt' % mid), 'w', encoding='utf-8') as f:
            f.write('\n\n'.join(salidas))
        if any(e == 'NO CORRIO' for _, e in rojos):
            v = 'NO CORRIO'
        elif any(e == 'ROJO' for _, e in rojos):
            v = 'MUERTA'
        else:
            v = 'SOBREVIVIO'
        res.append((mid, v, ' '.join('%s=%s' % x for x in rojos)))
        print('%-5s %-11s %s   [%s]' % (mid, v, tit, ' '.join('%s=%s' % x for x in rojos)))

    # el archivo vivo no se toco: se verifica
    final = md5(io.open(VIVO, 'rb').read())
    print('\narbol vivo al terminar: md5 %s  (%s)' %
          (final, 'INTACTO' if final == md5_vivo else 'CAMBIO -- revisar'))
    muertas = sum(1 for _, v, _ in res if v == 'MUERTA')
    print('%d/%d muertas' % (muertas, len(res)))
    for mid, v, d in res:
        if v != 'MUERTA':
            print('   %s %s: %s' % (mid, v, d))
    return 0 if muertas == len(res) else 1


if __name__ == '__main__':
    sys.exit(main())
