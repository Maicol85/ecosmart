#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Ablanda las guardas de TC-1182 y TC-1183: la guarda pide solo lo del lote 33
   -clnkVinculoCortado, que existe en los DOS arboles- asi que contra el arbol base los casos
   caen por una CONDICION MEDIDA y no por «este arbol es viejo», que no discrimina nada."""
import io, sys, subprocess, tempfile, os, hashlib
RUTA = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/scripts/test_clinico.mjs'
src = io.open(RUTA, encoding='utf-8').read()
BT = chr(96)
P = []

P.append(('guarda de TC-1182',
"""      if (typeof window._clnkCorteEscribir !== 'function' || typeof window.clnkVinculoCortado !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno del aviso del corte', false,
                          'falta _clnkCorteEscribir o clnkVinculoCortado']] };
""",
"""      /* La guarda pide SOLO lo del lote 33 -el ayudante del corte-, que existe en los dos
         arboles: asi, contra el arbol anterior este caso cae por una CONDICION MEDIDA -no sale
         el toast, la luz no se mueve, el aviso no se escribe- y no por «este arbol es viejo»,
         que no discrimina nada. */
      if (typeof window.clnkVinculoCortado !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el ayudante del corte', false,
                          'no existe clnkVinculoCortado']] };
"""))

P.append(('guarda de TC-1183',
"""      if (typeof window._clnkCorteVigente !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el predicado del corte vigente', false,
                          'no existe _clnkCorteVigente']] };
""",
"""      /* Misma razon que en TC-1182: la guarda pide solo el ayudante del lote 33. Contra el
         arbol anterior lo que cae es (A1) -reabrir el panel se llevaba el aviso-, que es
         exactamente el defecto que L33-c describe. */
      if (typeof window.clnkVinculoCortado !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el ayudante del corte', false,
                          'no existe clnkVinculoCortado']] };
      /* El predicado es del lote 34: envuelto, para que su ausencia no lance sino que de null
         y la condicion que lo usa caiga sola. */
      const cv = () => (typeof window._clnkCorteVigente === 'function' ? window._clnkCorteVigente() : null);
"""))

P.append(('denominador de vigencia de TC-1183',
"""      ex.push(['DENOMINADOR: y el corte queda declarado vigente',
        window._clnkCorteVigente() === true, '']);
""",
"""      ex.push(['(A0) y el corte queda declarado vigente', cv() === true, 'cv=' + cv()]);
"""))

P.append(('C1 de TC-1183',
"""      ex.push(['(C1) al vincular de nuevo el corte deja de estar vigente',
        window._clnkCorteVigente() === false, 'avisado=' + window._clnkCorteAvisado +
        ' token=' + clnkVinculado()]);
""",
"""      ex.push(['(C1) al vincular de nuevo el corte deja de estar vigente',
        cv() === false, 'cv=' + cv() + ' avisado=' + window._clnkCorteAvisado +
        ' token=' + clnkVinculado()]);
"""))

mal = False
for nom, a, _ in P:
    n = src.count(a)
    print('  ancla %-34s -> %d' % (nom, n))
    if n != 1: mal = True
if mal:
    print('ABORTA: anclas que no emparejan una vez.'); sys.exit(1)
nuevo = src
for _, a, r in P:
    if BT in r: print('ABORTA: acento grave en un reemplazo.'); sys.exit(1)
    nuevo = nuevo.replace(a, r, 1)

tmp = tempfile.mkdtemp(); pc = os.path.join(tmp, 'test_clinico.mjs')
io.open(pc, 'w', encoding='utf-8').write(nuevo)
r = subprocess.run(['node', '--check', pc], capture_output=True, text=True)
if r.returncode != 0:
    print('ABORTA: node --check en ROJO.'); print(r.stderr[:900]); sys.exit(1)
print('node --check sobre la copia: OK')
io.open(RUTA, 'w', encoding='utf-8').write(nuevo)
print('md5 despues: %s' % hashlib.md5(nuevo.encode()).hexdigest()[:8])
