#!/usr/bin/env python3
"""Lote 28: TC-1153 y TC-1154 caian contra la base por EXCEPCION y no por condicion.

Esta casa exige que un caso caiga por CONDICION: una excepcion no dice QUE fallo. Los dos
accesos que tiraban son `filaDe(...).querySelector(...)` sobre una fila que el arbol viejo no
dibuja, y `_d2UnicaFilaDe`, que ahi no existe. Se guardan los dos.
"""
import io, sys
P = 'scripts/test_clinico.mjs'
PARCHES = []

PARCHES.append((
"""      let pedido = null;
      window.prompt = (m, ini) => { pedido = String(m || '') + ' | ini=' + String(ini); return '18,40'; };
      const bc = filaDe('Área de AI').querySelector('[data-areas-corr]');
      ex.push(['DENOMINADOR: el guion es un boton', !!bc, 'hay=' + !!bc]);""",
"""      let pedido = null;
      window.prompt = (m, ini) => { pedido = String(m || '') + ' | ini=' + String(ini); return '18,40'; };
      /* /!\\ GUARDADO: sin fila no se puede buscar el boton. Contra un arbol que no dibuja la fila
         vacia esto tiraba un TypeError, y una excepcion no dice QUE fallo. */
      const trAI = filaDe('Área de AI');
      const bc = trAI ? trAI.querySelector('[data-areas-corr]') : null;
      ex.push(['DENOMINADOR: el guion es un boton', !!bc, 'fila=' + !!trAI + ' boton=' + !!bc]);"""))

PARCHES.append((
"""      const bc2 = filaDe('Área de AI').querySelector('[data-areas-corr]');
      if (bc2) { bc2.click(); await __t.l25Esp(520); }""",
"""      const trAI2 = filaDe('Área de AI');
      const bc2 = trAI2 ? trAI2.querySelector('[data-areas-corr]') : null;
      if (bc2) { bc2.click(); await __t.l25Esp(520); }"""))

PARCHES.append((
"""      const bx = filaDe('Área de AI').querySelector('[data-areas-borrar]');
      ex.push(['DENOMINADOR: la fila tiene su ✕', !!bx, 'hay=' + !!bx]);""",
"""      const trAI3 = filaDe('Área de AI');
      const bx = trAI3 ? trAI3.querySelector('[data-areas-borrar]') : null;
      ex.push(['DENOMINADOR: la fila tiene su ✕', !!bx, 'fila=' + !!trAI3 + ' boton=' + !!bx]);"""))

PARCHES.append((
"""      const bx2 = filaDe('Área de AI').querySelector('[data-areas-borrar]');
      if (bx2) { bx2.click(); await __t.l25Esp(560); }""",
"""      const trAI4 = filaDe('Área de AI');
      const bx2 = trAI4 ? trAI4.querySelector('[data-areas-borrar]') : null;
      if (bx2) { bx2.click(); await __t.l25Esp(560); }"""))

PARCHES.append((
"""      ex.push(['(B2) y la lista sale del dueno de las filas, no de una lista a mano',
        typeof window._d2UnicaFilaDe === 'function' &&
        _d2UnicaFilaDe('vci') === 'vci.vci' && _d2UnicaFilaDe('ai') === 'ai.dap' &&
        _d2UnicaFilaDe('ao') === null && _d2UnicaFilaDe('vd') === null,
        'vci=' + _d2UnicaFilaDe('vci') + ' ao=' + _d2UnicaFilaDe('ao')]);""",
"""      /* /!\\ GUARDADO: contra un arbol que no tiene el dueno, llamarlo tira un ReferenceError y
         una excepcion no dice QUE fallo. */
      const _u = (m) => { try { return _d2UnicaFilaDe(m); } catch (e) { return 'NO EXISTE'; } };
      ex.push(['(B2) y la lista sale del dueno de las filas, no de una lista a mano',
        typeof window._d2UnicaFilaDe === 'function' &&
        _u('vci') === 'vci.vci' && _u('ai') === 'ai.dap' &&
        _u('ao') === null && _u('vd') === null,
        'vci=' + _u('vci') + ' ao=' + _u('ao')]);"""))

s = io.open(P, encoding='utf-8').read()
for viejo, nuevo in PARCHES:
    for mal in ('`',):
        if mal in nuevo:
            sys.stderr.write('GUARDIAN: acento grave -- no se escribe nada\n'); sys.exit(1)
for viejo, nuevo in PARCHES:
    n = s.count(viejo)
    if n != 1:
        sys.stderr.write('ANCLA x%d -- no se escribe nada:\n%s\n' % (n, viejo[:120])); sys.exit(1)
    s = s.replace(viejo, nuevo)
io.open(P, 'w', encoding='utf-8').write(s)
print('OK: %d parches' % len(PARCHES))
