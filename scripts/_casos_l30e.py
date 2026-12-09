#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 5: TC-551 pasa a SEIS muestras cada 120 ms. Solo el test.

/!\ EL GUARDIAN CHEQUEA EL ACENTO GRAVE: el destino es `scripts/test_clinico.mjs`, donde el
    cuerpo de cada caso es un TEMPLATE LITERAL.
"""
import io, os, sys, subprocess

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'test_clinico.mjs')
RUTA = os.path.normpath(RUTA)

with io.open(RUTA, encoding='utf-8') as fh:
    S = fh.read()

ORIG = S
PARCHES = []


def P(nombre, ancla, nuevo):
    PARCHES.append((nombre, ancla, nuevo))


P('tc551-muestreo',
  """  const f1 = foto(); await esperar(420); const f2 = foto();
  ex.push(['(C1) con la seccion abierta, las valvas y el chorro se mueven solos',
    f1.lf1 !== f2.lf1 && f1.mrTr !== f2.mrTr,
    'valvas ' + (f1.lf1 !== f2.lf1) + ' · chorro ' + (f1.mrTr !== f2.mrTr)]);
  ex.push(['(C2) el contraste espontaneo tambien se mueve',
    !!f1.sec0 && !!f2.sec0 && f1.sec0 !== f2.sec0,
    (f1.sec0 || 'NO') + ' -> ' + (f2.sec0 || 'NO')]);""",
  """  /* ══ LOTE 30 - TAREA 5 — SEIS MUESTRAS CADA 120 ms, NO DOS SEPARADAS 420 ══════════════════
     /!\\ POR QUE ESTE CASO ERA INTERMITENTE, y esta medido de cinco formas en el cierre del lote
     29: paso en la suite de apertura, paso en la del primer cierre, FALLO en la segunda, paso
     1/1 aislado y paso en la re-corrida de su lote entero. La causa esta en esta linea: tomaba
     DOS fotos del dibujo separadas 420 ms y exigia que las dos hubieran cambiado. La animacion
     es periodica, asi que si la fase devuelve el chorro al MISMO transform -- o si
     requestAnimationFrame se atrasa con la maquina cargada y las dos fotos caen dentro del mismo
     cuadro -- el caso salia rojo sobre un producto que se porta bien. El diagnostico lo decia:
     «valvas true · chorro false».
     /!\\ Y LA CONDICION NO SE AFLOJA: sigue exigiendo que las valvas Y el chorro se muevan. Lo
     que cambia es el DENOMINADOR -- cinco intervalos en vez de uno --, asi que un dibujo
     CONGELADO devuelve las seis muestras identicas y el caso sigue cayendo, mientras que uno que
     se anima tiene cinco oportunidades de que la fase no vuelva al mismo punto. Es estrictamente
     mas fuerte en la mitad de «existe» (seis presencias en vez de dos) y equivalente en la de
     «se mueve».
     /!\\ C2 ENTRA EN EL MISMO ARREGLO porque comparte las dos fotos: tenia el defecto identico
     -- el contraste espontaneo es la misma animacion periodica -- y dejarlo con dos muestras
     habria movido la intermitencia de una condicion a la de al lado. */
  const tomas = [foto()];
  for (let _i = 0; _i < 5; _i++) { await esperar(120); tomas.push(foto()); }
  const f1 = tomas[0], f2 = tomas[tomas.length - 1];
  /* «se movio» = NO todas las muestras valen lo mismo. String normaliza el null, asi que un
     atributo ausente da 'null' en las seis y no cuenta como movimiento. */
  const _vario = (k) => { const v = tomas.map(t => String(t[k])); return v.some(x => x !== v[0]); };
  const _cuantos = (k) => { const v = tomas.map(t => String(t[k]));
    return v.filter((x, i) => i > 0 && x !== v[i - 1]).length; };
  ex.push(['(C1) con la seccion abierta, las valvas y el chorro se mueven solos -- seis muestras cada 120 ms',
    _vario('lf1') && _vario('mrTr'),
    'valvas ' + _vario('lf1') + ' (' + _cuantos('lf1') + '/5 cambios) · chorro ' +
      _vario('mrTr') + ' (' + _cuantos('mrTr') + '/5)']);
  ex.push(['(C2) el contraste espontaneo tambien se mueve -- seis muestras cada 120 ms',
    tomas.every(t => !!t.sec0) && _vario('sec0'),
    'presentes ' + tomas.filter(t => !!t.sec0).length + '/6 · ' + _cuantos('sec0') + '/5 cambios · ' +
      (f1.sec0 || 'NO') + ' -> ' + (f2.sec0 || 'NO')]);""")

ESCRIBIR = ('--check' not in sys.argv)
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
    if '`' in nuevo:
        print('ABORTA · "%s" trae un ACENTO GRAVE.' % nombre)
        fallo = True
        continue
    S = S.replace(ancla, nuevo, 1)

if fallo:
    print('NADA SE ESCRIBIO.')
    sys.exit(1)

if ESCRIBIR:
    with io.open(RUTA, 'w', encoding='utf-8') as fh:
        fh.write(S)
    r = subprocess.run(['node', '--check', RUTA], capture_output=True, text=True)
    if r.returncode != 0:
        print('OJO · node --check FALLO tras escribir:')
        print(r.stderr[:900])
        sys.exit(2)
    print('OK · %d parches · %d -> %d bytes · node --check PASA' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez' % len(PARCHES))
