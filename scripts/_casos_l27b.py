#!/usr/bin/env python3
"""Lote 27 - parche de TC-1148: el cartel propio se aprieta POR GESTO, con el puente desarmado.

GUARDIAN igual que _casos_l27.py (L26-h): nada entra al cuerpo de un caso sin pasar por aca.
"""
import io, sys
P = 'scripts/test_clinico.mjs'
PARCHES = []

# (1) desarmar el puente antes del gesto y rearmarlo al salir
PARCHES.append((
"""      let cartel = null;
      const c0 = cir();
      if (c0) {
        c0.click(); await __t.l25Esp(360);""",
"""      /* (!) EL PUENTE DEL ARNES TRADUCE preguntaProp A window.confirm, QUE POR OMISION DEVUELVE
         FALSE -el lado que no destruye-, asi que con el puente armado el clic abre la pregunta y
         nadie la contesta: medido, el informe se quedaba en 10 mm y las cuatro condiciones de
         este bloque salian rojas sobre un producto correcto. Se desarma para apretar el boton DE
         VERDAD -lo que ya hacen TC-980, TC-990, TC-991 y TC-992- y se rearma en el finally. */
      try { __t.propPuenteOff(); } catch (e) {}
      let cartel = null;
      const c0 = cir();
      if (c0) {
        c0.click(); await __t.l25Esp(360);"""))

PARCHES.append((
"""    } catch (e) { ex.push(['sin excepciones', false, String(e && e.message || e).slice(0, 150)]); }
    finally { window.toast = tOrig; try { cineCerrar(); } catch (e) {} }
    return { extra: ex };
  })();
`);

caso('TC-1149',""",
"""    } catch (e) { ex.push(['sin excepciones', false, String(e && e.message || e).slice(0, 150)]); }
    finally { window.toast = tOrig;
      /* se rearma pase lo que pase: un caso que lo deje desarmado le cuelga el lote a los que
         siguen, que es el modo de falla que el puente existe para cerrar. */
      try { __t.propPuenteOn(); } catch (e) {}
      try { cineCerrar(); } catch (e) {} }
    return { extra: ex };
  })();
`);

caso('TC-1149',"""))

# (2) la nota del puente nombra a TC-1148 entre los que lo desarman
PARCHES.append((
"""       ** LOS SEIS CASOS QUE MANEJAN ESTOS TRES CARTELES POR GESTO lo desarman con propPuenteOff():
          TC-1017 y TC-1021 --los que miden que los carteles propios EXISTEN y que los nativos ya no
          se llaman-- y TC-980, TC-990, TC-991 y TC-992, que aprietan su boton de verdad.""",
"""       ** LOS SIETE CASOS QUE MANEJAN ESTOS TRES CARTELES POR GESTO lo desarman con propPuenteOff():
          TC-1017 y TC-1021 --los que miden que los carteles propios EXISTEN y que los nativos ya no
          se llaman--, TC-980, TC-990, TC-991 y TC-992, que aprietan su boton de verdad, y, desde el
          lote 27, TC-1148, que aprieta el -Si, sustituir- de la pregunta del circulo de la VCI."""))


def guardia(nom, txt):
    mal = []
    if chr(96) in txt: mal.append('ACENTO GRAVE')
    if chr(92) in txt: mal.append('BARRA INVERTIDA')
    if mal:
        print('ABORTA - ' + nom + ': ' + ', '.join(mal)); return False
    return True

ok = True
for i, (a, b) in enumerate(PARCHES):
    # el parche 1 ancla en texto que SI lleva acentos graves (el cierre del caso): se exceptua
    # el chequeo del VIEJO, que no se escribe; el NUEVO es el unico que entra al archivo.
    if i != 1 and not guardia('viejo %d' % i, a): ok = False
    if i == 1:
        nb = b.replace(chr(96), '')
        if not guardia('nuevo %d' % i, nb): ok = False
    elif not guardia('nuevo %d' % i, b): ok = False
if not ok: sys.exit('GUARDIAN: no se escribio nada.')

s = io.open(P, encoding='utf-8').read()
for i, (a, b) in enumerate(PARCHES):
    if a not in s: sys.exit('PARCHE %d: texto viejo no encontrado. Nada escrito.' % i)
    if s.count(a) != 1: sys.exit('PARCHE %d: aparece %d veces. Nada escrito.' % (i, s.count(a)))
    s = s.replace(a, b, 1)
io.open(P, 'w', encoding='utf-8').write(s)
print('%d parches escritos' % len(PARCHES))
