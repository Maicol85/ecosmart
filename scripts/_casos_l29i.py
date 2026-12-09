#!/usr/bin/env python3
"""Lote 29 - lo que el BARRIDO destapo. MISMO GUARDIAN.

Cuatro sobrevivientes, y dijeron tres cosas distintas:

  03 y 04 son EQUIVALENTES EN EL RESULTADO y no en el MENSAJE, y eso es cobertura que falta.
  Las guardas de -el segundo punto mas abajo que el pico- y -mas tarde en el tiempo- son
  matematicamente REDUNDANTES con la de la pendiente: con tb > ta, b < a es lo mismo que m > 0,
  y con tb <= ta la pendiente sale negativa o infinita. O sea que sacarlas no deja pasar ningun
  numero malo -- lo que cambia es el MOTIVO que el medico lee: en vez de -el segundo punto tiene
  que estar MAS ABAJO que el pico- recibe -los dos puntos no definen una pendiente de bajada-,
  que no le dice que hacer. Por eso existen las tres, y por eso el caso tiene que exigir el
  mensaje y no solo el rechazo.

  18 es EQUIVALENTE de verdad: f[4] queda MUERTO en una fila derivada, porque la rama de f[12]
  del pintor reemplaza la celda de acciones ENTERA. Lo que garantiza que una fila derivada no
  ofrezca -Medir- es f[12], y eso ya lo mata la mutacion 19. La mutacion se reapunta a f[4] de la
  fila MEDIDA, donde si tiene efecto.

  32 es un HUECO REAL de mi condicion: (D1) buscaba la palabra -pendiente- y la frase de la
  CONVERSION no la trae, asi que la mutacion que le saca su disparador pasaba sin que nada se
  pusiera rojo. Hoy se busca tambien su constante.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []

# ── TC-1160 (A4) y (A5): el MOTIVO, que es lo que las dos guardas aportan ──────────────────
R.append(('1160-A4',
  """    ex.push(['(A4) el segundo punto NO mas abajo que el pico: no devuelve numero y dice por que',
      mAb.ok === false && mArr.ok === false &&
      String(mAb.motivo || '').length > 10 && mAb.thp === undefined,
      'igual=' + mAb.ok + ' arriba=' + mArr.ok + ' motivo=' + String(mAb.motivo || '').slice(0, 60)]);""",
  """    /* /!\\ ESTA GUARDA ES REDUNDANTE EN EL RESULTADO Y NO EN EL MENSAJE, y el barrido lo destapo:
       con tb > ta, -b < a- es lo mismo que -m > 0-, asi que sacarla no deja pasar ningun numero
       malo. Lo que cambia es el MOTIVO: el medico recibe -los dos puntos no definen una pendiente
       de bajada- en vez de -el segundo punto tiene que estar MAS ABAJO que el pico-, que es lo
       unico que le dice que hacer. Por eso la condicion exige el MENSAJE. */
    ex.push(['(A4) el segundo punto NO mas abajo que el pico: no devuelve numero, y el motivo le dice DONDE poner el segundo punto',
      mAb.ok === false && mArr.ok === false &&
      String(mAb.motivo || '').indexOf('MÁS ABAJO') >= 0 &&
      String(mArr.motivo || '').indexOf('MÁS ABAJO') >= 0 &&
      String(mAb.motivo || '').indexOf('base') > 0 && mAb.thp === undefined,
      'igual=' + mAb.ok + ' arriba=' + mArr.ok + ' motivo=' + String(mAb.motivo || '').slice(0, 80)]);"""))

R.append(('1160-A5',
  """    ex.push(['(A5) el segundo punto NO mas tarde en el tiempo: tampoco',
      mT.ok === false && mT0.ok === false && String(mT.motivo || '').length > 10,
      'antes=' + mT.ok + ' mismo=' + mT0.ok + ' motivo=' + String(mT.motivo || '').slice(0, 60)]);""",
  """    /* la misma redundancia, y el mismo motivo para exigir el MENSAJE: ver la nota de (A4) */
    ex.push(['(A5) el segundo punto NO mas tarde en el tiempo: tampoco, y el motivo nombra el tiempo',
      mT.ok === false && mT0.ok === false &&
      String(mT.motivo || '').indexOf('MÁS TARDE') >= 0 &&
      String(mT0.motivo || '').indexOf('MÁS TARDE') >= 0 &&
      String(mT.motivo || '').indexOf('derecha') > 0,
      'antes=' + mT.ok + ' mismo=' + mT0.ok + ' motivo=' + String(mT.motivo || '').slice(0, 80)]);"""))

# ── TC-1166 (D1): la frase de la CONVERSION no trae la palabra -pendiente- ─────────────────
R.append(('1166-D1',
  """      ex.push(['(D1) con la mitral sin THP ni TDE la imagen NO lleva esas frases',
        m0 === 'mit' && sin.filter(t => t.indexOf('pendiente') >= 0).length === 0,
        'n=' + sin.filter(t => t.indexOf('pendiente') >= 0).length + ' total=' + sin.length]);""",
  """      /* /!\\ LA FRASE DE LA CONVERSION NO TRAE LA PALABRA -pendiente-, y el barrido lo destapo:
         la primera version de esta condicion buscaba solo esa palabra, asi que la mutacion que le
         saca el disparador a la frase de la conversion pasaba sin que nada se pusiera rojo. Se
         busca tambien su constante, que es lo que la distingue. */
      const sinP = sin.filter(t => t.indexOf('pendiente') >= 0).length;
      const sinC = sin.filter(t => t.indexOf('0,29') >= 0).length;
      const sinB = sin.filter(t => t.indexOf('línea de base') >= 0).length;
      ex.push(['(D1) con la mitral sin THP ni TDE la imagen NO lleva NINGUNA de las tres frases',
        m0 === 'mit' && sinP === 0 && sinC === 0 && sinB === 0,
        'pendiente=' + sinP + ' conv=' + sinC + ' base=' + sinB + ' total=' + sin.length]);"""))


def main():
    s = io.open(P, encoding='utf-8').read()
    fallo = False
    for nombre, viejo, nuevo in R:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ABORTA: "%s" aparece %d veces\n' % (nombre, n))
            fallo = True
            continue
        if '`' in nuevo:
            sys.stderr.write('GUARDIAN: acento grave en "%s"\n' % nombre)
            fallo = True
            continue
        s = s.replace(viejo, nuevo, 1)
    if fallo:
        sys.stderr.write('NADA SE ESCRIBIO.\n')
        return 1
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d correccion(es)' % len(R))
    return 0


sys.exit(main())
