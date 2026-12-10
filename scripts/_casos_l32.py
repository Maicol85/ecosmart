#!/usr/bin/env python3
"""LOTE 32: inserta los cuatro casos nuevos (TC-1178 a TC-1181) y adapta TC-1170 (A7).
Guardian: cada ancla empareja EXACTAMENTE una vez, y el archivo tiene que PARSEAR despues.
No escribe nada si una sola ancla falla."""
import sys, io, subprocess, os

P = 'scripts/test_clinico.mjs'
NUEVOS = os.environ.get('CASOS',
    '/private/tmp/claude-501/-Users-maicoldossantos--claude-spares-spare-ds5TSE/'
    'ecb0bee2-a176-4609-8243-61b587751740/scratchpad/casos_l32.txt')
s = io.open(P, encoding='utf-8', newline='').read()
nuevos = io.open(NUEVOS, encoding='utf-8', newline='').read()

# ── guardian de acentos graves: el cuerpo de un caso es un template literal, asi que un solo
#    backtick de mas cierra la cadena y el archivo deja de parsear decenas de lineas ANTES.
n_bt = nuevos.count('`')
if n_bt != 8:
    sys.exit('ABORTA: los casos nuevos traen %d acentos graves y tienen que ser 8 (dos por caso)' % n_bt)

for tc in ['TC-1178', 'TC-1179', 'TC-1180', 'TC-1181']:
    if ("caso('" + tc + "'") in s:
        sys.exit('ABORTA: %s ya existe en la bateria' % tc)

A_INS = '`);\n\n\n\n\n\n\n\n\ntry {\n  const s = await servir(); servidor = s.srv;'
if s.count(A_INS) != 1:
    sys.exit('ABORTA: el ancla de insercion empareja %d veces' % s.count(A_INS))

# ── TC-1170 (A7): la adaptacion. Dos de las siete GANARON banda en la TAREA 5, asi que la
#    condicion no puede seguir pidiendo que las siete no tengan ninguna. Queda MAS fuerte: las
#    dos que la ganaron tienen que traer EXACTAMENTE el par de su dueno y las otras cinco
#    ninguna.
A_1170 = """  ex.push(['(A7) CONTROL NEGATIVO: a ninguna de las siete se le invento una banda en el visor',
    NUEVAS.every(k => _dopBanda(k) === null),
    NUEVAS.map(k => k + '=' + JSON.stringify(_dopBanda(k))).join(' ')]);
"""
B_1170 = """  /* (!) ADAPTADO EN EL LOTE 32 (TAREA 5), Y NO AFLOJADO. Esta condicion pedia que las SIETE
     filas siguieran sin banda, y dos de ellas -- la onda E y la onda A tricuspideas -- la
     GANARON: el visor las cablea a CHM_RANGO.dt_onda_e y dt_onda_a, que son los duenos que la
     app ya tenia para esos dos campos. No entro un numero nuevo, entro un cable. Asi que la
     condicion ahora mide las DOS cosas: que las dos que la ganaron traigan EXACTAMENTE el par
     de su dueno -- si el visor tuviera su propio numero se pondria roja -- y que a las otras
     CINCO siga sin inventarseles ninguna. */
  const _conBanda = ['tri.ondaE', 'tri.ondaA'];
  const _sinBanda = NUEVAS.filter(k => _conBanda.indexOf(k) < 0);
  const _parDe = { 'tri.ondaE': 'dt_onda_e', 'tri.ondaA': 'dt_onda_a' };
  ex.push(['(A7) CONTROL NEGATIVO: a las CINCO que no tienen dueno sigue sin inventarseles una banda, y las DOS que lo tienen traen EXACTAMENTE su par',
    _sinBanda.every(k => _dopBanda(k) === null) &&
    _conBanda.every(k => typeof CHM_RANGO !== 'undefined' && _dopBanda(k) !== null &&
      JSON.stringify(_dopBanda(k)) === JSON.stringify(CHM_RANGO[_parDe[k]])),
    NUEVAS.map(k => k + '=' + JSON.stringify(_dopBanda(k))).join(' ')]);
"""
if s.count(A_1170) != 1:
    sys.exit('ABORTA: el ancla de TC-1170 (A7) empareja %d veces' % s.count(A_1170))

s = s.replace(A_1170, B_1170, 1)
s = s.replace(A_INS, '`);\n\n' + nuevos.rstrip('\n') + '\n\n\ntry {\n  const s = await servir(); servidor = s.srv;', 1)

io.open(P, 'w', encoding='utf-8', newline='').write(s)
r = subprocess.run(['node', '--check', P], capture_output=True, text=True)
if r.returncode != 0:
    sys.exit('ABORTA: el archivo NO parsea tras insertar:\n' + r.stderr[:900])
print('OK: cuatro casos insertados y TC-1170 (A7) adaptado; node --check pasa')
