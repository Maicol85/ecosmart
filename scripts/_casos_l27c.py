#!/usr/bin/env python3
"""Lote 27 - el TITULO de TC-1140 quedo falso con la TAREA 1 y se corrige. Mismo guardian."""
import io, sys
P = 'scripts/test_clinico.mjs'
VIEJO = ("sin insumos no hay PSAP, con la VCI del visor la marca PROVISORIA, el informe manda "
         "cuando lo tiene y la PSAP del visor es IGUAL a la del informe")
NUEVO = ("sin insumos no hay PSAP, con la VCI del visor la marca PROVISORIA, con otra VCI en el "
         "formulario manda la DEL VISOR y la del informe queda dicha abajo, y con la misma VCI en "
         "los dos lados la PSAP del visor es IGUAL a la del informe")
for n, t in (('viejo', VIEJO), ('nuevo', NUEVO)):
    if chr(96) in t or chr(92) in t: sys.exit('GUARDIAN ' + n)
s = io.open(P, encoding='utf-8').read()
if s.count(VIEJO) != 1: sys.exit('aparece %d veces. Nada escrito.' % s.count(VIEJO))
io.open(P, 'w', encoding='utf-8').write(s.replace(VIEJO, NUEVO, 1))
print('titulo corregido')
