#!/usr/bin/env python3
"""Lote 27 - cierra los DOS huecos que el barrido destapo. Mismo guardian (L26-h).

Mutacion 09 (la PSAP comparada SIN redondear) sobrevivio porque la escena de TC-1148 usa una
Vmax IT de 3.5 m/s, que da un gradiente ENTERO (49) y una PSAP entera: ahi los dos lados
coinciden byte por byte y el redondeo no se nota. Hace falta una escena con decimales.

Mutacion 25 (el E/e- publicado con un decimal de mas) sobrevivio porque TC-1150 comparaba el
DERIVADO -D.ee.toFixed(1)- y no lo que la FILA publica. Hay que leer la fila.
"""
import io, sys
P = 'scripts/test_clinico.mjs'
PARCHES = []

# (1) TC-1148: una escena con decimales, donde el redondeo SI se nota
PARCHES.append((
"""      /* ══ (E) el campo pmad sigue de SOLO LECTURA y nada escribio la VCI sola ══ */
      ex.push(['(E1) el campo pmad del informe sigue de solo lectura',""",
"""      /* == EL HUECO QUE EL BARRIDO DESTAPO (mutacion 09) ==================================
         La escena de arriba usa Vmax IT 3.5 m/s, que da un gradiente ENTERO -49- y una PSAP
         entera, asi que los dos lados coinciden byte por byte y comparar SIN redondear da el
         mismo resultado que comparar redondeando. Con 3.17 m/s el gradiente es 40,1956 y la PSAP
         del visor 55,1956 mientras el informe escribe 55 con toFixed(0): si la comparacion no
         redondea, la fila avisa «en la app: 55» sobre un numero que la pantalla muestra como 55
         en los DOS lados. Esta escena es la que lo mide. */
      __t.set('vmax_it', '3.17');
      __t.set('vci_diam', '22.0');
      await __t.l25Esp(420);
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.17; E.tri.vciDiam = 22; } catch (e) {}
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await __t.l25Esp(380);
      const F5 = foto();
      ex.push(['DENOMINADOR: la PSAP del visor NO es entera y el informe la publica redondeada',
        F5.psapApp !== '' && (function () { try { const D = _dopDerivados();
          return D.psap != null && Math.abs(D.psap - Math.round(D.psap)) > 0.01; } catch (e) { return false; } })(),
        'visorCrudo=' + (function () { try { return _dopDerivados().psap; } catch (e) { return 'ERR'; } })() +
        ' informe=' + F5.psapApp]);
      ex.push(['(D2) con la MISMA VCI y una PSAP no entera, la fila NO avisa: los dos muestran lo mismo',
        F5.notaP === null && F5.notaM === null && F5.rotP === 'PSAP (PmAD 15)' &&
        F5.psap === parseFloat(F5.psapApp),
        'notaP=' + F5.notaP + ' notaM=' + F5.notaM + ' rotP=' + F5.rotP +
        ' visor=' + F5.psap + ' informe=' + F5.psapApp]);
      /* ══ (E) el campo pmad sigue de SOLO LECTURA y nada escribio la VCI sola ══ */
      ex.push(['(E1) el campo pmad del informe sigue de solo lectura',"""))

# (2) TC-1150: comparar lo que la FILA publica, no solo el derivado
PARCHES.append((
"""        let D = null; try { D = _dopDerivados(); } catch (e) {}
        return { visEA: (D && D.ea != null) ? D.ea.toFixed(2) : null,
          visEE: (D && D.ee != null) ? D.ee.toFixed(1) : null,
          cual: D ? D.epromCual : 'ERR',""",
"""        let D = null; try { D = _dopDerivados(); } catch (e) {}
        /* == EL HUECO QUE EL BARRIDO DESTAPO (mutacion 25) =================================
           Esto comparaba el DERIVADO -D.ee redondeado por el caso- contra la celda de la app, y
           asi un cambio en los decimales con que la FILA publica el cociente pasaba sin que nada
           se pusiera rojo. La fila de _dopFilas es la que alimenta la tabla guardada en la
           biblioteca y su meta, o sea lo que puede terminar en un PDF firmado: lo que hay que
           comparar es lo que ELLA publica. */
        const filaVal = re => { let o = null; try {
          _dopFilas('mit').forEach(f => { if (re.test(String(f[0]))) o = f[1]; }); } catch (e) {}
          return o; };
        return { visEA: (D && D.ea != null) ? D.ea.toFixed(2) : null,
          visEE: (D && D.ee != null) ? D.ee.toFixed(1) : null,
          filaEA: filaVal(/^E[/]A$/), filaEE: filaVal(/^E[/]e/),
          cual: D ? D.epromCual : 'ERR',"""))

PARCHES.append((
"""      ex.push(['(A1) E/A y E/e- del visor COINCIDEN con el campo de la app: 1.59 y 12.3',
        c1.visEA === c1.appEA && c1.visEE === c1.appEE && c1.visEA === '1.59' && c1.visEE === '12.3',
        'visor ' + c1.visEA + '/' + c1.visEE + ' app ' + c1.appEA + '/' + c1.appEE]);""",
"""      ex.push(['(A1) E/A y E/e- del visor COINCIDEN con el campo de la app: 1.59 y 12.3',
        c1.visEA === c1.appEA && c1.visEE === c1.appEE && c1.visEA === '1.59' && c1.visEE === '12.3',
        'visor ' + c1.visEA + '/' + c1.visEE + ' app ' + c1.appEA + '/' + c1.appEE]);
      ex.push(['(A1b) y lo que PUBLICA cada fila del cajon es ese mismo numero, no solo el derivado',
        c1.filaEA === c1.appEA && c1.filaEE === c1.appEE,
        'fila ' + c1.filaEA + '/' + c1.filaEE + ' app ' + c1.appEA + '/' + c1.appEE]);"""))

PARCHES.append((
"""      ex.push(['(A4) y con numeros que no dan redondo tambien: 1.53 y 12.2',
        c4.visEA === c4.appEA && c4.visEE === c4.appEE && c4.visEA === '1.53' && c4.visEE === '12.2',
        'visor ' + c4.visEA + '/' + c4.visEE + ' app ' + c4.appEA + '/' + c4.appEE]);""",
"""      ex.push(['(A4) y con numeros que no dan redondo tambien: 1.53 y 12.2',
        c4.visEA === c4.appEA && c4.visEE === c4.appEE && c4.visEA === '1.53' && c4.visEE === '12.2',
        'visor ' + c4.visEA + '/' + c4.visEE + ' app ' + c4.appEA + '/' + c4.appEE]);
      ex.push(['(A4b) y ahi tambien lo que la fila publica es el numero de la app',
        c4.filaEA === c4.appEA && c4.filaEE === c4.appEE,
        'fila ' + c4.filaEA + '/' + c4.filaEE + ' app ' + c4.appEA + '/' + c4.appEE]);"""))


def guardia(nom, txt):
    mal = []
    if chr(96) in txt: mal.append('ACENTO GRAVE')
    if chr(92) in txt: mal.append('BARRA INVERTIDA')
    if mal:
        print('ABORTA - ' + nom + ': ' + ', '.join(mal))
        for i, l in enumerate(txt.split(chr(10)), 1):
            if chr(96) in l or chr(92) in l: print('   linea %d: %s' % (i, l[:110]))
        return False
    return True

ok = True
for i, (a, b) in enumerate(PARCHES):
    if not guardia('viejo %d' % i, a): ok = False
    if not guardia('nuevo %d' % i, b): ok = False
if not ok: sys.exit('GUARDIAN: no se escribio nada.')

s = io.open(P, encoding='utf-8').read()
for i, (a, b) in enumerate(PARCHES):
    if a not in s: sys.exit('PARCHE %d: texto viejo no encontrado. Nada escrito.' % i)
    if s.count(a) != 1: sys.exit('PARCHE %d: aparece %d veces. Nada escrito.' % (i, s.count(a)))
    s = s.replace(a, b, 1)
io.open(P, 'w', encoding='utf-8').write(s)
print('%d parches escritos' % len(PARCHES))
