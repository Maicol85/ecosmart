#!/usr/bin/env python3
"""Lote 27 - la DECISION DEL MEDICO del 07/12 (punto 1) pasa a ser una invariante con cobertura:
la nota de una fila dice SOLO el numero, sin el nombre de su medida adentro.

Verificado antes de escribir esto (scripts/_probe_l27_nota_cuerpo.js): el codigo YA estaba asi
-- «en la app: 8» y «en la app: 57», y las TRES notas del visor con solo numero--, asi que esto
NO cambia el producto: le pone la red que la decision necesita para no deshacerse.

GUARDIAN igual que los cinco anteriores (L26-h): ni un acento grave ni una barra invertida.
"""
import io, sys
P = 'scripts/test_clinico.mjs'
PARCHES = []

PARCHES.append((
"""      ex.push(['(A5) el texto -en la app- sale del dueno unico y no de una copia',
        typeof window._medCircNotaHTML === 'function' &&
        String(_medCircNotaHTML('9')).indexOf('en la app: 9') > 0,
        'hay=' + (typeof window._medCircNotaHTML)]);""",
"""      ex.push(['(A5) el texto -en la app- sale del dueno unico y no de una copia',
        typeof window._medCircNotaHTML === 'function' &&
        String(_medCircNotaHTML('9')).indexOf('en la app: 9') > 0,
        'hay=' + (typeof window._medCircNotaHTML)]);
      /* == DECISION DEL MEDICO (07/12/2026, punto 1) ======================================
         «La nota de la fila dice SOLO el numero, igual que las otras veinte filas del visor:
         en la app: 8 bajo la PmAD y en la app: 57 bajo la PSAP. Sin el nombre de la medida
         adentro, porque la fila ya lo dice.»
         Se mide como INVARIANTE y sobre TODAS las notas del visor, no solo sobre las dos de
         esta tanda: con una condicion por fila, la proxima nota que naciera con su rotulo
         adentro no pondria nada en rojo. Lo que se acepta despues del prefijo son digitos,
         punto, coma, signo menos, espacio y el separador medio que el Simpson usa para su
         lista de tres campos. */
      const notasTodas = [];
      document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
        const td0 = tr.querySelector('td');
        const rot0 = td0 ? __t.l25Lim(td0.textContent) : '';
        tr.querySelectorAll('div').forEach(x => {
          const t0 = __t.l25Lim(x.textContent);
          if (t0.indexOf('en la app:') !== 0) return;
          const resto = t0.slice(10).trim();
          let soloNum = resto.length > 0;
          for (let i = 0; i < resto.length; i++) {
            const c = resto.charCodeAt(i);
            if (!((c >= 48 && c <= 57) || c === 46 || c === 44 || c === 45 ||
                  c === 32 || c === 183)) { soloNum = false; break; }
          }
          notasTodas.push({ fila: rot0.slice(0, 34), nota: t0, ok: soloNum });
        });
      });
      const conRotulo = notasTodas.filter(n => !n.ok);
      ex.push(['DENOMINADOR: hay notas que contar en la tabla del visor', notasTodas.length >= 2,
        'n=' + notasTodas.length + ' ' + JSON.stringify(notasTodas.map(n => n.nota))]);
      ex.push(['(A6) NINGUNA nota del visor lleva el nombre de su medida adentro: solo el numero',
        notasTodas.length >= 2 && conRotulo.length === 0,
        'con rotulo adentro: ' + JSON.stringify(conRotulo.map(n => n.fila + ' -> ' + n.nota))]);"""))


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
print('%d parche escrito' % len(PARCHES))
