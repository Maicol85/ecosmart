#!/usr/bin/env python3
"""Lote 29 - la conversion pasa al factor EXACTO. Adaptacion de los casos. MISMO GUARDIAN.

Decision del medico del 09/12/2026, que revierte la suya del 08/12: una UNICA constante
-el factor exacto 1 - 1/raiz(2)- en los DOS sentidos, para que la herramienta por pendiente y
la conversion den el MISMO THP para la misma recta.

NINGUNA condicion se afloja. Lo que cambia es de donde sale el esperado: los casos dejan de
escribir 0,29 a mano y le preguntan al DUENO -window.THP_FACTOR-, asi que miden la RELACION y no
un numero copiado. El VALOR del factor lo pin TC-1160 (A1), que lo compara contra
0.2928932188134524 con 1e-12 de tolerancia, y ahora tambien TC-1169. Y TRES condiciones quedan
MAS FUERTES: el denominador de TC-1163 exige que el segundo dueno YA NO EXISTA, TC-1166 exige el
signo de aproximado en la frase, y TC-1167 (B1) pasa de -son dos- a -es una-.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []


def Q(nombre, viejo, nuevo):
    R.append((nombre, viejo, nuevo))


# ── TC-1163 ────────────────────────────────────────────────────────────────────────────────
Q('1163-titulo',
  "caso('TC-1163', 'Lote 29 (TAREA 3): el THP y el TDE mitrales se completan entre si -- medir el THP publica el TDE calculado (THP/0,29), medir el TDE publica el THP calculado (0,29xTDE), escribir a mano cualquiera de las dos hace lo mismo, con las DOS cargadas ninguna se pisa y cada una queda como se cargo, y un derivado NO alimenta el AVM por THP ni escribe ningun campo del informe', `",
  "caso('TC-1163', 'Lote 29 (TAREA 3): el THP y el TDE mitrales se completan entre si con la MISMA constante -- medir el THP publica el TDE calculado (THP / FACTOR), medir el TDE publica el THP calculado (FACTOR x TDE), escribir a mano cualquiera de las dos hace lo mismo, con las DOS cargadas ninguna se pisa y cada una queda como se cargo, y un derivado NO alimenta el AVM por THP ni escribe ningun campo del informe', `")

Q('1163-denom',
  """      const K = window.THP_TDE_K;
      ex.push(['DENOMINADOR: la constante de la conversion es 0,29 y tiene un solo dueno',
        K === 0.29, 'THP_TDE_K=' + K]);""",
  """      /* /!\\ DECISION DEL MEDICO DEL 09/12/2026, QUE REVIERTE LA DEL 08/12: la conversion usa el
         factor EXACTO y es la MISMA constante que la herramienta de pendiente -- un solo dueno.
         El denominario queda MAS FUERTE que el anterior: ademas de que el dueno exista, se exige
         que el SEGUNDO -THP_TDE_K, el 0,29 de la orden vieja- YA NO EXISTA, que es lo que hace
         imposible por construccion que la app tenga dos THP para la misma recta. */
      const K = window.THP_FACTOR;
      ex.push(['DENOMINADOR: la conversion usa el factor EXACTO, el MISMO de la herramienta, y el segundo dueno ya no existe',
        Math.abs(K - 0.2928932188134524) < 1e-12 && typeof window.THP_TDE_K === 'undefined',
        'THP_FACTOR=' + K + ' THP_TDE_K=' + String(window.THP_TDE_K)]);""")

Q('1163-A2',
  """      const tdeEsp = String(Math.round(Number(E1.pht) / 0.29));
      ex.push(['(A2) y la fila del TDE publica el THP dividido 0,29, CALCULADO, con su marca y sin Medir ni ✕',""",
  """      const tdeEsp = String(Math.round(Number(E1.pht) / K));
      ex.push(['(A2) y la fila del TDE publica el THP dividido el FACTOR, CALCULADO, con su marca y sin Medir ni ✕',""")

Q('1163-B2',
  """      const thpEsp = String(Math.round(0.29 * Number(E2.tde)));
      ex.push(['(B2) y la fila del THP publica 0,29 por el TDE, CALCULADO, con su marca y sin Medir',""",
  """      const thpEsp = String(Math.round(K * Number(E2.tde)));
      ex.push(['(B2) y la fila del THP publica el FACTOR por el TDE, CALCULADO, con su marca y sin Medir',""")

Q('1163-C1',
  """      ex.push(['(C1) escribir el TDE a mano publica el THP calculado: 240 -> 70 ms',
        cerca(Number(E3.tde), 240, 1e-9) && E3.pht == null &&
        !!fT3 && fT3.rot.indexOf('calculada') > 0 && fT3.txt.indexOf('70') > 0,""",
  """      ex.push(['(C1) escribir el TDE a mano publica el THP calculado: 240 -> 70 ms',
        cerca(Number(E3.tde), 240, 1e-9) && E3.pht == null &&
        !!fT3 && fT3.rot.indexOf('calculada') > 0 &&
        fT3.txt.indexOf(String(Math.round(K * 240))) > 0,""")

Q('1163-C2',
  """      ex.push(['(C2) y escribir el THP a mano publica el TDE calculado: 87 -> 300 ms',
        cerca(Number(E4.pht), 87, 1e-9) && E4.tde == null &&
        !!fD4 && fD4.rot.indexOf('calculada') > 0 && fD4.txt.indexOf('300') > 0,""",
  """      /* /!\\ CON EL FACTOR EXACTO ESTE NUMERO CAMBIA, Y ES EL UNICO DE LOS DOS QUE CAMBIA: con el
         0,29 de la orden vieja, 87 daba 300 ms; con el exacto da 297. El esperado sale del dueno
         y no de un literal, asi que la condicion mide la RELACION. El del paso (C1) no se mueve:
         240 da 70 con los dos factores, que es justo por que el borde importa y el promedio no. */
      ex.push(['(C2) y escribir el THP a mano publica el TDE calculado: 87 -> 297 ms con el factor exacto',
        cerca(Number(E4.pht), 87, 1e-9) && E4.tde == null &&
        !!fD4 && fD4.rot.indexOf('calculada') > 0 &&
        fD4.txt.indexOf(String(Math.round(87 / K))) > 0 &&
        String(Math.round(87 / K)) === '297',""")

Q('1163-D2',
  """      ex.push(['(D2) y 95 no es 0,29 x 250 ni 250 es 95/0,29: o sea que NO se convirtieron',
        Math.abs(95 - 0.29 * 250) > 15 && Math.abs(250 - 95 / 0.29) > 60,
        '0,29x250=' + (0.29 * 250) + ' 95/0,29=' + (95 / 0.29)]);""",
  """      ex.push(['(D2) y 95 no es el FACTOR por 250 ni 250 es 95 sobre el FACTOR: o sea que NO se convirtieron',
        Math.abs(95 - K * 250) > 15 && Math.abs(250 - 95 / K) > 60,
        'Fx250=' + (K * 250) + ' 95/F=' + (95 / K)]);""")

# ── TC-1164 ────────────────────────────────────────────────────────────────────────────────
Q('1164-B2',
  """      const thpTEsp = String(Math.round(0.29 * Number(E1.tde)));""",
  """      const thpTEsp = String(Math.round(window.THP_FACTOR * Number(E1.tde)));""")

Q('1164-B2txt',
  """      ex.push(['(B2) y el THP tricuspideo sale CALCULADO -0,29 por el TDE-, sin Medir y con su marca',""",
  """      ex.push(['(B2) y el THP tricuspideo sale CALCULADO -el FACTOR por el TDE-, sin Medir y con su marca',""")

Q('1164-C1',
  """      const tdeC1 = (E2.thpVt == null) ? 'x' : String(Math.round(Number(E2.thpVt) / 0.29));""",
  """      const tdeC1 = (E2.thpVt == null) ? 'x' : String(Math.round(Number(E2.thpVt) / window.THP_FACTOR));""")

# ── TC-1165 ────────────────────────────────────────────────────────────────────────────────
Q('1165-nota',
  """      /* el THP se SIEMBRA en 88 -- sin medir-- asi que aca el derivado SI es exacto: 88/0,29 = 303 */""",
  """      /* el THP se SIEMBRA en 88 -- sin medir-- asi que aca el derivado SI es exacto: con el factor
         EXACTO, 88 / (1 - 1/raiz(2)) = 300,45 -> 300. Con el 0,29 de la orden vieja daba 303. */""")

Q('1165-B3',
  """      ex.push(['(B3) y el dato adjunto publica el TDE con su valor en ms',
        String(vals['TDE'] || '').indexOf('303') === 0, 'TDE=' + vals['TDE']]);""",
  """      const tdeEsp165 = String(Math.round(88 / window.THP_FACTOR));
      ex.push(['(B3) y el dato adjunto publica el TDE con su valor en ms',
        String(vals['TDE'] || '').indexOf(tdeEsp165) === 0 && tdeEsp165 === '300',
        'TDE=' + vals['TDE'] + ' buscado=' + tdeEsp165]);""")

Q('1165-C2',
  """      ex.push(['(C2) y solo al tocarlo carga los 303 ms',
        String((g('tde') || {}).value || '') === '303', 'tde=' + String((g('tde') || {}).value || '')]);""",
  """      ex.push(['(C2) y solo al tocarlo carga ese numero en el campo',
        String((g('tde') || {}).value || '') === tdeEsp165,
        'tde=' + String((g('tde') || {}).value || '') + ' buscado=' + tdeEsp165]);""")

# ── TC-1166: el signo de aproximado ────────────────────────────────────────────────────────
Q('1166-A3',
  """      ex.push(['(A3) y la de la conversion, que nombra la constante y dice que no va al informe solo',
        hay(TM, '0,29') === 1 && hay(TM, 'círculo') === 1 && hay(TT, '0,29') === 1,
        'mit029=' + hay(TM, '0,29') + ' triC=' + hay(TT, '0,29')]);""",
  """      /* /!\\ EL FACTOR SE NOMBRA CON EL SIGNO DE APROXIMADO, y es la orden del medico del 09/12:
         la app calcula con el factor EXACTO, asi que un «= 0,29» a secas afirmaria que la cuenta
         usa el redondeado. La condicion exige el signo, no solo el numero. */
      ex.push(['(A3) y la de la conversion, que nombra la constante con el signo de APROXIMADO y dice que no va al informe solo',
        hay(TM, '0,29') === 1 && hay(TM, 'círculo') === 1 && hay(TT, '0,29') === 1 &&
        hay(TM, '\\u2248 0,29') === 1 && hay(TT, '\\u2248 0,29') === 1 &&
        hay(TM, '= 0,29') === 0 && hay(TT, '= 0,29') === 0,
        'mit029=' + hay(TM, '0,29') + ' triC=' + hay(TT, '0,29') +
        ' aprox=' + hay(TM, '\\u2248 0,29') + ' igual=' + hay(TM, '= 0,29')]);""")

# ── TC-1167 (B1): de -son dos- a -es una- ──────────────────────────────────────────────────
Q('1167-B1',
  """      ex.push(['(B1) CONTROL: la constante de la conversion (0,29) y el factor de la pendiente (0,2929) son DOS, cada uno con su dueno',
        window.THP_TDE_K === 0.29 &&
        Math.abs(window.THP_FACTOR - 0.2928932188134524) < 1e-12 &&
        window.THP_TDE_K !== window.THP_FACTOR,
        'K=' + window.THP_TDE_K + ' FACTOR=' + window.THP_FACTOR]);""",
  """      /* /!\\ CONDICION INVERTIDA POR LA DECISION DEL MEDICO DEL 09/12/2026, que revierte la del
         08/12. Decia que la constante de la conversion (0,29) y el factor de la pendiente eran DOS
         numeros con dos duenos; hoy es UNO solo, en los dos sentidos. Y queda MAS FUERTE: no
         alcanza con que el factor valga lo que tiene que valer, se exige que el segundo dueno
         HAYA DESAPARECIDO -- con el vivo, la app volveria a tener dos THP para la misma recta. */
      ex.push(['(B1) CONTROL: la constante es UNA SOLA -el factor exacto- y el segundo dueno ya no existe',
        Math.abs(window.THP_FACTOR - 0.2928932188134524) < 1e-12 &&
        typeof window.THP_TDE_K === 'undefined' &&
        window.THP_FACTOR !== 0.29,
        'FACTOR=' + window.THP_FACTOR + ' K=' + String(window.THP_TDE_K)]);""")


def main():
    s = io.open(P, encoding='utf-8').read()
    fallo = False
    for nombre, viejo, nuevo in R:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ABORTA: "%s" aparece %d veces\n' % (nombre, n))
            fallo = True
            continue
        if '`' in nuevo and not nombre.endswith('titulo'):
            sys.stderr.write('GUARDIAN: acento grave en "%s"\n' % nombre)
            fallo = True
            continue
        s = s.replace(viejo, nuevo, 1)
    if fallo:
        sys.stderr.write('NADA SE ESCRIBIO.\n')
        return 1
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d adaptacion(es)' % len(R))
    return 0


sys.exit(main())
