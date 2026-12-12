# -*- coding: utf-8 -*-
"""Barrido de mutaciones del lote 36 (la excepcion por destino).

Reglas de esta casa que este motor implementa:
  * NUNCA sobre el archivo vivo: trabaja en una copia (worktree aparte).
  * Cada ancla se verifica UNICA **antes** de correr una sola mutacion: un ancla que no
    empareja sobrevive siempre, y eso se lee igual que «no hay cobertura».
  * Escribe con flush + fsync, RELEE el archivo y compara el md5 contra el del mutante, y
    comprueba que el ancla YA NO ESTE. Si algo de eso falla, el veredicto es NO CORRIO.
  * Exige `RESULTADO` en la salida antes de puntuar.
"""
import io, os, sys, hashlib, subprocess, shutil

RAIZ = sys.argv[1]
IDX  = os.path.join(RAIZ, 'index.html')
CASOS = 'TC-1189,TC-964,TC-1185,TC-1020,TC-1028'

ORIG = io.open(IDX, encoding='utf-8').read()
MD5_ORIG = hashlib.md5(ORIG.encode('utf-8')).hexdigest()

COND = "  if (!forzar && !g.idsNuevos.length && !_clnkHayDescartada(g)) {"
HELP = """function _clnkHayDescartada(g) {
  var d = g && g.repesDonde;
  return !!(d && d.descartada);
}"""

MUT = [
 ('M1 REVIERTE: saca la excepcion por destino (la conducta exacta del lote 35)',
  COND, "  if (!forzar && !g.idsNuevos.length) {"),
 ('M2 DE MAS: el ayudante dice siempre SI, asi que la supresion nunca aplica',
  HELP, "function _clnkHayDescartada(g) {\n  var d = g && g.repesDonde;\n  return true;\n}"),
 ('M3 DE MAS: el ayudante cuenta tambien la bandeja, que no es una decision',
  HELP, "function _clnkHayDescartada(g) {\n  var d = g && g.repesDonde;\n  return !!(d && (d.descartada || d.bandeja));\n}"),
 ('M4 CLAVE EQUIVOCADA: el ayudante lee «guardado» en vez de «descartada»',
  HELP, "function _clnkHayDescartada(g) {\n  var d = g && g.repesDonde;\n  return !!(d && d.guardado);\n}"),
 ('M5 DE MAS: exige que TODAS sean descartadas, asi que el envio mezclado se suprime',
  HELP, "function _clnkHayDescartada(g) {\n  var d = g && g.repesDonde;\n  return !!(d && d.descartada && Object.keys(d).length === 1);\n}"),
 ('M6 SACA LA GUARDA DEL CAMINO FORZADO: «Ver lo que espera» deja de abrir el cartel',
  COND, "  if (!g.idsNuevos.length && !_clnkHayDescartada(g)) {"),
]

# ── GUARDIAN: las anclas, UNICAS, antes de correr nada ──────────────────────────────────
print('== anclas ==')
mal = False
for nom, anc, _ in MUT:
    n = ORIG.count(anc)
    print('  %-70s empareja %d' % (nom.split(':')[0], n))
    if n != 1: mal = True
if mal:
    print('ABORTA: hay un ancla que no empareja exactamente una vez')
    sys.exit(1)

res = []
for nom, anc, rep in MUT:
    s = ORIG.replace(anc, rep)
    md5m = hashlib.md5(s.encode('utf-8')).hexdigest()
    f = io.open(IDX, 'w', encoding='utf-8'); f.write(s); f.flush(); os.fsync(f.fileno()); f.close()
    leido = io.open(IDX, encoding='utf-8').read()
    md5l = hashlib.md5(leido.encode('utf-8')).hexdigest()
    if md5l != md5m or anc in leido:
        res.append((nom, 'NO CORRIO', 'el mutante no quedo escrito (md5 %s vs %s, ancla presente=%s)'
                    % (md5l[:8], md5m[:8], anc in leido)))
        continue
    p = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', CASOS],
                       cwd=RAIZ, capture_output=True, text=True)
    sal = p.stdout + p.stderr
    io.open(os.path.join(os.path.dirname(RAIZ), '_sal_' + nom.split(' ')[0] + '.txt'),
            'w', encoding='utf-8').write(sal)
    if 'RESULTADO' not in sal:
        res.append((nom, 'NO CORRIO', 'la suite no imprimio RESULTADO'))
        continue
    rojos = [l.strip() for l in sal.split('\n') if l.strip().startswith('TC-') and '✗' in l]
    ids = sorted(set(l.split()[0] for l in rojos))
    res.append((nom, 'MUERTA' if ids else 'SOBREVIVIO', ', '.join(ids) or '(ningun rojo)'))

# ── Se restaura el archivo y se verifica ───────────────────────────────────────────────
f = io.open(IDX, 'w', encoding='utf-8'); f.write(ORIG); f.flush(); os.fsync(f.fileno()); f.close()
fin = hashlib.md5(io.open(IDX, encoding='utf-8').read().encode('utf-8')).hexdigest()
print('\n== veredictos ==')
for nom, v, d in res: print('  %-9s %-72s %s' % (v, nom, d))
m = sum(1 for _, v, _ in res if v == 'MUERTA')
print('\n  %d/%d MUERTAS' % (m, len(res)))
print('  md5 del arbol de mutacion restaurado: %s (original %s) -> %s'
      % (fin[:8], MD5_ORIG[:8], 'OK' if fin == MD5_ORIG else 'MAL'))
