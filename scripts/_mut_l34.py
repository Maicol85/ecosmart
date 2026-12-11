#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones del lote 34.

NUNCA toca el index.html vivo: escribe en el worktree de mutacion y compara el md5 del vivo
antes y despues. Las DIEZ anclas se verifican UNICAS antes de correr una sola mutacion -- un
ancla que no empareja SOBREVIVE siempre, y eso se lee igual que «no hay cobertura».
"""
import io, os, sys, hashlib, subprocess, re

VIVO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html'
# El worktree de mutacion. Por omision al lado de este archivo; se puede apuntar con
# L34_WT, que es lo que hace falta cuando este script vive en scripts/ y el worktree no.
WT   = os.environ.get('L34_WT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wt-mut')
DEST = os.path.join(WT, 'index.html')

base = io.open(VIVO, encoding='utf-8').read()
md5_vivo_antes = hashlib.md5(base.encode()).hexdigest()
print('md5 del VIVO antes del barrido: %s' % md5_vivo_antes[:8])

M = []   # (nombre, ancla, reemplazo, casos, que se espera)

# 1 ─ revierte el cableado del 401 en clnkRevisarImagenes (la ruta que importa)
M.append(('M1 revierte el 401 de clnkRevisarImagenes',
"""  if (!r.ok) {
    if (r.estado === 401) clnkVinculoCortado();
    return false;
  }
  var lista = (r.datos && Array.isArray(r.datos.imagenes)) ? r.datos.imagenes : [];""",
"""  if (!r.ok) {
    return false;
  }
  var lista = (r.datos && Array.isArray(r.datos.imagenes)) ? r.datos.imagenes : [];""",
 ['TC-1182'], 'TC-1182 ROJO (bloque A)'))

# 2 ─ revierte el cableado del 401 en clnkAvisarEquipoNuevo (la otra rama de fondo)
M.append(('M2 revierte el 401 de clnkAvisarEquipoNuevo',
"""     ayudante, mismo pestillo, y el 503 tampoco es un corte. */
  if (!r.ok) {
    if (r.estado === 401) clnkVinculoCortado();
    return false;
  }""",
"""     ayudante, mismo pestillo, y el 503 tampoco es un corte. */
  if (!r.ok) {
    return false;
  }""",
 ['TC-1182'], 'TC-1182 ROJO (bloque C)'))

# 3 ─ saca el toast: el aviso vuelve a ser invisible con Config cerrada
M.append(('M3 saca el toast',
"""  if (typeof toast === 'function') {
    try { toast('🔗 CeiboLink ya no reconoce este navegador: hay que vincularlo de nuevo'); }
    catch (e) {}
  }""",
"""  if (false) {
    try { toast('x'); } catch (e) {}
  }""",
 ['TC-1182', 'TC-1184'], 'los DOS ROJOS (A1 y B5)'))

# 4 ─ revierte L33-c: el aviso se vuelve a borrar al reabrir el panel
M.append(('M4 revierte la reescritura de _clnkVmsgLimpiar',
"""  if (_clnkCorteVigente()) _clnkCorteEscribir();
}""",
"""  if (false) _clnkCorteEscribir();
}""",
 ['TC-1183'], 'TC-1183 ROJO (A1, A2, A3, B1)'))

# 5 ─ DE MAS: un 503 tambien se trata como corte (manda a vincular por un error que se arregla solo)
M.append(('M5 de mas: el 503 tambien cuenta como corte',
"""  if (!r.ok) {
    if (r.estado === 401) clnkVinculoCortado();
    return false;
  }
  var lista = (r.datos""",
"""  if (!r.ok) {
    clnkVinculoCortado();
    return false;
  }
  var lista = (r.datos""",
 ['TC-1182'], 'TC-1182 ROJO (bloque B, el control negativo)'))

# 6 ─ DE MAS: el predicado ignora el token y mira solo el pestillo
M.append(('M6 de mas: _clnkCorteVigente ignora el token',
"""  try { return !!_clnkCorteAvisado && !clnkVinculado(); } catch (e) { return false; }""",
"""  try { return !!_clnkCorteAvisado; } catch (e) { return false; }""",
 ['TC-1183'], 'TC-1183 ROJO (C1 y C2)'))

# 7 ─ DE MAS: se saltea el vaciado en vez de reescribir -> el mensaje de ACCION tambien sobrevive
M.append(('M7 de mas: saltea el vaciado en vez de reescribir',
"""function _clnkVmsgLimpiar() {
  var vm = document.getElementById('cfg-clnk-vmsg');
  if (vm) vm.textContent = '';""",
"""function _clnkVmsgLimpiar() {
  var vm = document.getElementById('cfg-clnk-vmsg');
  if (vm && !_clnkCorteVigente()) vm.textContent = '';""",
 ['TC-1183'], 'TC-1183 ROJO (D1, el control negativo)'))

# 8 ─ revierte el CAMBIO 1 del lote 33: el refresco vuelve DEBAJO de la salida por fallo
M.append(('M8 revierte el CAMBIO 1 (refresco debajo del fallo)',
"""    try { clnkRefrescar(); } catch (e) {}
    if (!r.ok || r.red) return;        // el sondeo calla y reintenta; la tarjeta ya se refresco""",
"""    if (!r.ok || r.red) return;        // MUTANTE: el refresco vuelve a quedar abajo
    try { clnkRefrescar(); } catch (e) {}""",
 ['TC-1184'], 'TC-1184 ROJO (A1)'))

# 9 ─ revierte el CAMBIO 3 del lote 33: las TRES lecturas del panel vuelven a callar.
#     Van como TRES pares: la linea es la misma en las tres, asi que un ancla sola empareja de
#     mas -- y un ancla que empareja dos veces no es un ancla.
M9A = ("""    if (r.estado === 401) clnkVinculoCortado();
    if (det) { det.style.display = 'none'; try { det.open = false; } catch (e) {} }
    return;
  }""",
"""    if (det) { det.style.display = 'none'; try { det.open = false; } catch (e) {} }
    return;
  }""")
M9B = ("""    if (r.estado === 401) clnkVinculoCortado();
    if (det) { det.style.display = 'none'; try { det.open = false; } catch (e) {} }
    cont.textContent = '';""",
"""    if (det) { det.style.display = 'none'; try { det.open = false; } catch (e) {} }
    cont.textContent = '';""")
M9C = ("""    if (r.estado === 401) clnkVinculoCortado();
    det.style.display = 'none';""",
"""    det.style.display = 'none';""")
M.append(('M9 revierte el CAMBIO 3 (las tres del panel callan)',
 [M9A[0], M9B[0], M9C[0]], [M9A[1], M9B[1], M9C[1]],
 ['TC-1184'], 'TC-1184 ROJO (B)'))

# 10 ─ saca el pestillo: el 401 llega por tres puertas y el aviso se apila
M.append(('M10 saca el pestillo del corte',
"""  if (_clnkCorteAvisado) return false;
  _clnkCorteAvisado = true;""",
"""  _clnkCorteAvisado = true;""",
 ['TC-1184'], 'TC-1184 ROJO (B4 y/o B5)'))

# ── GUARDIAN: las diez anclas, UNICAS, antes de correr una sola mutacion ─────────────────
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
