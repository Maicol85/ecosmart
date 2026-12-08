#!/usr/bin/env python3
"""Lote 28 - TAREA 2: TC-1140 abria el cajon Doppler por VALORES y no por el boton.

Lo destapo correr el caso: su bloque de la tricuspide sembraba `_dop.modo = 'tri'` y llamaba a
`_dopRender()` con la herramienta en 'aivol', o sea con el grupo 2D abierto. Hasta el lote 27 el
cajon se dibujaba igual porque `_dopHayValores()` lo sostenia; desde la TAREA 2 la visibilidad es
del BOTON, asi que hay que abrir el grupo Doppler -- que es lo que el medico hace.
NINGUNA condicion se afloja: lo que cambia es el gesto que lleva a la pantalla que el caso mide.
"""
import io, sys
P = 'scripts/test_clinico.mjs'
VIEJO = """      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      try { _dopRender(); } catch (e) {}
      await esp(360);
      ex.push(['DENOMINADOR: el cajon de la tricuspide se dibuja',"""
NUEVO = """      /* ADAPTADO EN EL LOTE 28 (TAREA 2): la herramienta pasa a una del grupo Doppler ANTES de
         abrir la tricuspide. Este bloque venia de 'aivol' -- grupo 2D -- y hasta el lote 27 el
         cajon se dibujaba igual porque lo sostenia el respaldo por VALORES. Desde la TAREA 2 cada
         tabla vive solo en su boton, asi que sin este gesto el cajon no se dibuja y el
         denominador del caso tiene razon en salir rojo. */
      __t.l25Herr(pA, 'vel');
      await esp(320);
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      try { _dopRender(); } catch (e) {}
      await esp(360);
      ex.push(['DENOMINADOR: el cajon de la tricuspide se dibuja',"""
s = io.open(P, encoding='utf-8').read()
for mal in ('`', '\\'):
    if mal in NUEVO:
        sys.stderr.write('GUARDIAN: caracter prohibido -- no se escribe nada\n'); sys.exit(1)
n = s.count(VIEJO)
if n != 1:
    sys.stderr.write('ANCLA x%d -- no se escribe nada\n' % n); sys.exit(1)
io.open(P, 'w', encoding='utf-8').write(s.replace(VIEJO, NUEVO))
print('OK')
