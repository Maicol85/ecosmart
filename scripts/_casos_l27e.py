#!/usr/bin/env python3
"""Lote 27 - mi bloque nuevo de TC-1148 caia DESPUES del (D), que vacia el colapso: sin colapso
no hay PmAD y el DENOMINADOR lo atrapo -- visorCrudo=null. Se repone el colapso. Mismo guardian."""
import io, sys
P = 'scripts/test_clinico.mjs'
VIEJO = """      __t.set('vmax_it', '3.17');
      __t.set('vci_diam', '22.0');
      await __t.l25Esp(420);"""
NUEVO = """      /* (!) EL COLAPSO SE REPONE, y lo atrapo el DENOMINADOR: el bloque (D) de mas arriba lo
         deja en -sin dato- a proposito, y sin colapso pmadEstimar devuelve null, asi que esta
         escena medía sobre un cajon sin PmAD ni PSAP -- visorCrudo=null. */
      __t.l26VciCol('<50');
      __t.set('vmax_it', '3.17');
      __t.set('vci_diam', '22.0');
      await __t.l25Esp(420);"""
for n, t in (('viejo', VIEJO), ('nuevo', NUEVO)):
    if chr(96) in t or chr(92) in t: sys.exit('GUARDIAN ' + n)
s = io.open(P, encoding='utf-8').read()
if s.count(VIEJO) != 1: sys.exit('aparece %d veces. Nada escrito.' % s.count(VIEJO))
io.open(P, 'w', encoding='utf-8').write(s.replace(VIEJO, NUEVO, 1))
print('ok')
