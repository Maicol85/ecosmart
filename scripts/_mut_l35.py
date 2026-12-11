#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones del lote 35 -- las dos piezas: (b) la nota en vez del cartel y
(d) la burbuja del aviso pospuesto.

NUNCA toca el index.html vivo: escribe en el worktree de mutacion y compara el md5 del vivo
antes y despues. Las CATORCE anclas se verifican UNICAS antes de correr una sola mutacion --
un ancla que no empareja SOBREVIVE siempre, y eso se lee igual que «no hay cobertura».
CUATRO de las catorce no revierten nada: aplican el arreglo DE MAS, que es la mitad que un
barrido solo de reversiones no mide.
"""
import io, os, sys, hashlib, subprocess, re

VIVO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html'
WT   = os.environ.get('L35_WT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wt-mut')
DEST = os.path.join(WT, 'index.html')

base = io.open(VIVO, encoding='utf-8').read()
md5_vivo_antes = hashlib.md5(base.encode()).hexdigest()
print('md5 del VIVO antes del barrido: %s' % md5_vivo_antes[:8])

M = []   # (nombre, ancla, reemplazo, casos, que se espera)

SUPR = """  _clnkRepartir(g);
  if (!forzar && !g.idsNuevos.length) {
    _clnkNotaPoner(g, _clnkNombreEq[g.equipo] || g.equipo || 'el ec\u00f3grafo');
    return false;
  }"""

# 1 - revierte la supresion: el cartel vuelve a abrirse con cero nuevas
M.append(('M1 revierte la supresion del cartel', SUPR, '  _clnkRepartir(g);',
 ['TC-1185'], 'TC-1185 ROJO (A1 y A8)'))

# 2 - el cartel no se abre PERO la nota no se escribe: el silencio total
M.append(('M2 suprime el cartel y no escribe la nota',
"""    _clnkNotaPoner(g, _clnkNombreEq[g.equipo] || g.equipo || 'el ec\u00f3grafo');
    return false;""",
"""    return false;""",
 ['TC-1185'], 'TC-1185 ROJO (A2 a A5 y B1)'))

# 3 - la nota deja de ser un ESTADO: se escribe una vez y el repintado la pierde
M.append(('M3 la nota deja de ser un estado',
"""     un estado y no el recuerdo de una escritura. Idempotente --sin nota, vacia y esconde--. */
  _clnkNotaEscribir();""",
"""     un estado y no el recuerdo de una escritura. Idempotente --sin nota, vacia y esconde--. */""",
 ['TC-1185'], 'TC-1185 ROJO (B1)'))

# 4 - DE MAS: la supresion tambien en el camino forzado, o sea el medico apretando el boton
M.append(('M4 DE MAS: suprime tambien con forzar',
'  if (!forzar && !g.idsNuevos.length) {', '  if (!g.idsNuevos.length) {',
 ['TC-1186', 'TC-1020'], 'los DOS ROJOS (el cartel no abre)'))

# 5 - el grupo queda colgado con el cartel cerrado
M.append(('M5 deja _clnkAvisoGrupo colgado', SUPR,
"""  _clnkRepartir(g);
  if (!forzar && !g.idsNuevos.length) {
    _clnkNotaPoner(g, _clnkNombreEq[g.equipo] || g.equipo || 'el ec\u00f3grafo');
    _clnkAvisoGrupo = g;
    return false;
  }""",
 ['TC-1185'], 'TC-1185 ROJO (A8)'))

# 6 - revierte el renglon: vuelve a salir con el boton apagado
M.append(('M6 revierte el renglon de las repetidas',
'  if (ok && nR && nN) {', '  if (ok && nR) {',
 ['TC-1186'], 'TC-1186 ROJO (A1)'))

# 7 - DE MAS: el renglon invertido, sale SOLO cuando el boton esta apagado
M.append(('M7 DE MAS: el renglon invertido',
'  if (ok && nR && nN) {', '  if (ok && nR && !nN) {',
 ['TC-1186'], 'TC-1186 ROJO (B1 CONTROL)'))

# 8 - postergar vuelve a ser callado
M.append(('M8 postergar vuelve a ser callado',
'      if (!_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) { _clnkBurPospuesta(_pend); return; }',
'      if (!_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) { return; }',
 ['TC-1187'], 'TC-1187 ROJO (B2 a B6)'))

# 9 - la burbuja se levanta pero SIN marca: el cartel no vuelve a entrar nunca
M.append(('M9 la burbuja pospuesta sin su marca',
'  if (_clnkBur) _clnkBur.pospuesta = true;', '  if (false) _clnkBur.pospuesta = true;',
 ['TC-1187', 'TC-1188'], 'los DOS ROJOS (B4 / denominador y A1)'))

# 10 - la guarda del sondeo vuelve a ser ciega
M.append(('M10 la guarda del sondeo vuelve a ser ciega',
'    if (_clnkBur && !_clnkBur.pospuesta) return;', '    if (_clnkBur) return;',
 ['TC-1188'], 'TC-1188 ROJO (A1)'))

# 11 - DE MAS: la guarda se saca entera y la burbuja del medico deja de proteger
M.append(('M11 DE MAS: la guarda se saca entera',
'    if (_clnkBur && !_clnkBur.pospuesta) return;', '    if (false) return;',
 ['TC-1188'], 'TC-1188 ROJO (B1 CONTROL)'))

# 12 - la burbuja no se oculta cuando el cartel entra: las dos cosas a la vez
M.append(('M12 la burbuja no se va con el cartel abierto',
'  if (_clnkBur && _clnkBur.pospuesta) { try { clnkBurbujaOcultar(); } catch (e) {} }',
'  if (false) { try { clnkBurbujaOcultar(); } catch (e) {} }',
 ['TC-1188'], 'TC-1188 ROJO (A2)'))

# 13 - el clic sin el chequeo del bloqueante: vuelve la mentira
M.append(('M13 el clic sin el chequeo del bloqueante',
'  if (cerrada && !_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) {',
'  if (false && cerrada && !_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) {',
 ['TC-1188'], 'TC-1188 ROJO (C1 a C3)'))

# 14 - la burbuja pospuesta no se va cuando ya no hay nada esperando
M.append(('M14 la burbuja pospuesta no se limpia',
'    if (_clnkBur && _clnkBur.pospuesta && !_pend) {', '    if (false) {',
 ['TC-1187'], 'TC-1187 ROJO (D1)'))

# ── GUARDIAN: las catorce anclas, UNICAS, antes de correr una sola mutacion ─────────────────
mal = False
for nom, a, _, _, _ in M:
    aa = a if isinstance(a, list) else [a]
    for k, x in enumerate(aa):
        n = base.count(x)
        et = nom + ('' if len(aa) == 1 else ' [par %d]' % (k + 1))
        print('  ancla %-58s -> %d' % (et, n))
        if n != 1: mal = True
if mal:
    print('ABORTA: anclas que no emparejan exactamente una vez. No se corrio ninguna mutacion.')
    sys.exit(1)

if not os.path.isdir(WT):
    print('ABORTA: no existe el worktree de mutacion %s' % WT); sys.exit(1)

res = []
for nom, a, r, casos, esperado in M:
    aa = a if isinstance(a, list) else [a]
    rr = r if isinstance(r, list) else [r]
    mut = base
    for x, y in zip(aa, rr):
        mut = mut.replace(x, y, 1)
    assert mut != base
    # ---------------------------------------------------------------------------------------
    # SE ESCRIBE CON fsync Y SE VERIFICA LEYENDO DE VUELTA, y no es paranoia: la segunda pasada
    # de este barrido publico TRES «SOBREVIVIO» que eran FALSOS -- M3 y M4 habian MUERTO en la
    # primera, y a mano mueren -- con la bateria midiendo un arbol SIN la mutacion. Un
    # io.open(...).write(...) de 14,7 MB sin cerrar depende de que el recolector cierre el
    # archivo a tiempo. Un «sobrevivio» que en realidad midio el arbol sano se lee igual que
    # «no hay cobertura», que es el peor error que este barrido puede cometer.
    # ---------------------------------------------------------------------------------------
    with io.open(DEST, 'w', encoding='utf-8') as f:
        f.write(mut)
        f.flush()
        os.fsync(f.fileno())
    leido = io.open(DEST, encoding='utf-8').read()
    if hashlib.md5(leido.encode()).hexdigest() != hashlib.md5(mut.encode()).hexdigest():
        res.append((nom, 'NO CORRIO', esperado, 'el mutante no quedo escrito en el disco'))
        print('  %-52s NO CORRIO  (el mutante no quedo escrito)' % nom)
        continue
    p = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', ','.join(casos)],
                       cwd=WT, capture_output=True, text=True, timeout=900)
    sal = p.stdout + p.stderr
    # La salida cruda de cada mutacion se guarda, para poder releerla sin re-correr.
    io.open(os.path.join(os.path.dirname(DEST), '_sal_' + nom.split()[0] + '.txt'),
            'w', encoding='utf-8').write(sal)
    # Y se verifica que la bateria midio el arbol MUTADO y no otro: con la mutacion puesta, la
    # cadena del ancla ya no esta, asi que el conteo tiene que ser cero.
    if leido.count(a if isinstance(a, str) else a[0]) != 0:
        res.append((nom, 'NO CORRIO', esperado, 'el ancla sigue en el archivo que se midio'))
        print('  %-52s NO CORRIO  (el ancla sigue puesta)' % nom)
        continue
    if 'RESULTADO' not in sal:
        res.append((nom, 'NO CORRIO', esperado, sal[-300:]))
        print('  %-52s NO CORRIO' % nom)
        continue
    rojos = sorted(set(re.findall(r'(TC-\d+)[^\n]*✗', sal)))
    verdes = sorted(set(re.findall(r'(TC-\d+)[^\n]*✓', sal)))
    muerta = len(rojos) > 0
    res.append((nom, 'MUERTA' if muerta else 'SOBREVIVIO', esperado, 'rojos=' + ','.join(rojos) + ' verdes=' + ','.join(verdes)))
    print('  %-52s %-11s  rojos=%s  verdes=%s' % (nom, 'MUERTA' if muerta else 'SOBREVIVIO',
          ','.join(rojos) or '-', ','.join(verdes) or '-'))

# restaura el worktree y verifica que el VIVO no se movio
with io.open(DEST, 'w', encoding='utf-8') as f:
    f.write(base); f.flush(); os.fsync(f.fileno())
md5_vivo_desp = hashlib.md5(io.open(VIVO, encoding='utf-8').read().encode()).hexdigest()
print('\nmd5 del VIVO despues del barrido: %s   %s' %
      (md5_vivo_desp[:8], 'IDENTICO' if md5_vivo_desp == md5_vivo_antes else '*** CAMBIO ***'))
muertas = sum(1 for x in res if x[1] == 'MUERTA')
print('BARRIDO  %d/%d muertas   (sobrevivientes: %d, no corrieron: %d)' %
      (muertas, len(res), sum(1 for x in res if x[1] == 'SOBREVIVIO'),
       sum(1 for x in res if x[1] == 'NO CORRIO')))
for nom, v, esp, det in res:
    if v != 'MUERTA':
        print('  !! %s -> %s   (se esperaba %s)   %s' % (nom, v, esp, det))
sys.exit(0 if muertas == len(res) and md5_vivo_desp == md5_vivo_antes else 1)
