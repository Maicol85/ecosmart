#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones del lote 39 (el cartel de llegada, la retencion, descartar y la bandeja).

QUE HACE. Por cada mutacion: la aplica sobre una COPIA del arbol en un worktree aparte
--nunca sobre el archivo vivo--, corre los casos que le tocan y espera que alguno se
ponga ROJO. Una mutacion que sobrevive es un hueco de cobertura.

EL MOTOR ES EL DEL LOTE 38, que a su vez es el del 37 y el del 34, con sus tres guardas:
  1 - se escribe con flush + fsync y se RELEE comparando md5 contra el del mutante.
  2 - se verifica que la mutacion quedo en lo que se midio (dos formas: ancla ausente
      para las reversiones, reemplazo presente para las que insertan).
  3 - las anclas se verifican UNICAS antes de correr una sola mutacion.
Si algo de eso falla, el veredicto es NO CORRIO y no «sobrevivio».

CINCO DE LAS CATORCE NO REVIERTEN NADA: la retencion colgada de la marca persistida, el
primer boton que no existe nunca, el camino automatico que no resta la bandeja, marcar un
destino sin sacar de la bandeja, y la guarda de costo apretada de mas. Esa es la mitad
que un barrido de solo reversiones no mide.

    L39_WT=<worktree> L39_SAL=<dir> python3 -u scripts/_mut_l39.py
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
WT = os.environ.get('L39_WT', '')
SAL = os.environ.get('L39_SAL', '/tmp')


def md5(b):
    return hashlib.md5(b).hexdigest()


# (id, titulo, [(ancla, reemplazo), ...], [casos])
MUT = [
    ('M1', 'Punto 4: `_clnkSacarRetenidas` no saca nada -- lo retenido se re-anuncia (REVIERTE)',
     [("  g.idsRetenidas = ret;\n  if (ret.length) {",
       "  g.idsRetenidas = ret;\n  if (false) {")],
     ['TC-1195']),

    ('M2', 'Punto 4 DE MAS: la retencion se cuelga de la marca PERSISTIDA `estudio` en vez de la lista de por confirmar (NO revierte)',
     [("""function _clnkEstaRetenida(id) {
  var k = String(id == null ? '' : id);
  if (!k) return false;
  var l = _clnkRetenidasLista();
  for (var i = 0; i < l.length; i++) if (String(l[i]) === k) return true;
  return false;
}""",
       """function _clnkEstaRetenida(id) {
  var k = String(id == null ? '' : id);
  if (!k) return false;
  try { return _clnkVistaDe(k) === 'estudio'; } catch (e) { return false; }
}""")],
     ['TC-1195']),

    ('M3', 'Punto 1: vuelve la supresion de cero nuevas del lote 35 -- el cartel no se abre (REVIERTE)',
     [("\n  _clnkNotaBorrar();\n",
       "\n  if (!forzar && !g.idsNuevos.length) return false;\n  _clnkNotaBorrar();\n")],
     ['TC-1194', 'TC-1196']),

    ('M4', 'Punto 1: el primer boton existe SIEMPRE, apagado con su (0) -- la decision 2.3 de P12 (REVIERTE)',
     [("  if (nN > 0) {\n    bots.push({ txt: '✅ Agregar sólo las nuevas (' + nN + ')',",
       "  if (true) {\n    bots.push({ txt: '✅ Agregar sólo las nuevas (' + nN + ')',")],
     ['TC-1194']),

    ('M5', 'Punto 1 DE MAS: el primer boton NO existe nunca, ni con nuevas (NO revierte)',
     [("  if (nN > 0) {\n    bots.push({ txt: '✅ Agregar sólo las nuevas (' + nN + ')',",
       "  if (false) {\n    bots.push({ txt: '✅ Agregar sólo las nuevas (' + nN + ')',")],
     ['TC-1194']),

    ('M6', 'Punto 3: con cero nuevas «Descartar» no llama al puente -- la decision 13-B (1e) (REVIERTE)',
     [("        clnkDescartar(g.ids.slice());",
       "        if (!nN) { try { clnkAvisoCerrar(false); } catch (e) {} return; }\n"
       "        clnkDescartar(g.ids.slice());")],
     ['TC-1196']),

    ('M7', 'Punto 1: el texto de los destinos vuelve a recortar la frase con una expresion regular (REVIERTE)',
     [("""  if (ds.length === 1) {
    var n1 = Number(g.repesDonde[ds[0]]) || 0;
    return n1 === 1 ? (CLNK_VISTA_TXT_1[ds[0]] || 'ya la tenías')
                    : (CLNK_VISTA_TXT[ds[0]] || 'ya las tenías');
  }
  return 'ya estaban: ' + ds.map(function (d) {
    var nd = Number(g.repesDonde[d]) || 0;
    var lu = CLNK_VISTA_LUGAR[d] || { uno: String(d), varios: String(d) };
    return nd + ' ' + (nd === 1 ? lu.uno : lu.varios);
  }).join(' y ');""",
       """  if (ds.length === 1) return CLNK_VISTA_TXT[ds[0]] || 'ya las tenías';
  return 'ya las tenías: ' + ds.map(function (d) {
    return g.repesDonde[d] + ' ' + (CLNK_VISTA_TXT[d] || d).replace(/^ya (las|estaban) /, '');
  }).join(' y ');""")],
     ['TC-1194']),

    ('M8', 'Punto 5: vuelve la mordaza del sondeo con la burbuja puesta -- el caso d (REVIERTE)',
     [("    var _pendHay = (Number(d.imagenes_pendientes) || 0) > 0;",
       "    if (_clnkBur && !_clnkBur.pospuesta) return;\n"
       "    var _pendHay = (Number(d.imagenes_pendientes) || 0) > 0;")],
     ['TC-1197']),

    ('M9', 'Punto 5: cerrar sin decidir pinta el numero de ESTE cartel en vez de acumular en la bandeja (REVIERTE)',
     [("    try { _clnkEsperaPoner(_clnkAvisoGrupo.ids); clnkBurbujaBandeja(); } catch (e) {}",
       "    try { clnkBurbuja(_clnkAvisoGrupo.ids.length, true); } catch (e) {}")],
     ['TC-1197']),

    ('M10', 'Punto 5.2 DE MAS: el camino automatico NO le resta la bandeja al grupo (NO revierte)',
     [("  if (!conBandeja) todos = todos.map(_clnkSacarEspera);",
       "  if (false) todos = todos.map(_clnkSacarEspera);")],
     ['TC-1197']),

    ('M11', 'Punto 6: el clic en la burbuja abre el cartel SIN la bandeja adentro (REVIERTE)',
     [("    try { ok = await clnkRevisarImagenes(true, true); } catch (e) { ok = false; }",
       "    try { ok = await clnkRevisarImagenes(true); } catch (e) { ok = false; }")],
     ['TC-1197']),

    ('M12', 'Punto 5 DE MAS: marcar un destino NO saca el id de la bandeja -- el contador queda viejo (NO revierte)',
     [("  try { if (typeof _clnkEsperaSacar === 'function') _clnkEsperaSacar(ids); } catch (e) {}",
       "  try { if (false) _clnkEsperaSacar(ids); } catch (e) {}")],
     ['TC-1197']),

    ('M13', 'La guarda de costo apretada DE MAS: se traga las llegadas (NO revierte)',
     [("      if (_pend > _clnkEsperaN()) await clnkRevisarImagenes();",
       "      if (_pend > _clnkEsperaN() + 99) await clnkRevisarImagenes();")],
     ['TC-1194', 'TC-1197']),

    ('M14', 'Punto 6: «Ver lo que espera» de Configuracion abre el cartel SIN la bandeja (REVIERTE)',
     [("  try { abrio = await clnkRevisarImagenes(true, true); } catch (e) { abrio = false; }",
       "  try { abrio = await clnkRevisarImagenes(true); } catch (e) { abrio = false; }")],
     ['TC-1197']),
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
        print('ABORTA: falta L39_WT (worktree de trabajo)')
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
        with io.open(os.path.join(SAL, '_sal_l39_%s.txt' % mid), 'w', encoding='utf-8') as f:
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
