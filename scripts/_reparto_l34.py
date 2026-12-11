#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Reparto del diff en codigo / comentario / blanco.

⚠️ LLEVA EL ESTADO DEL COMENTARIO DE BLOQUE DEL **ARCHIVO**, no del diff suelto: un bloque de
comentario que ya estaba abierto antes de la primera linea agregada hace que sus renglones de
continuacion -los que no arrancan con asterisco- se cuenten como CODIGO. El lote 29 tuvo que
medir esto dos veces por esa razon exacta.
"""
import io, subprocess, sys, re
RUTA = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html'
BASE = sys.argv[1] if len(sys.argv) > 1 else 'HEAD'

# 1 - el estado del comentario de bloque, linea por linea, sobre el ARCHIVO entero
txt = io.open(RUTA, encoding='utf-8').read().split('\n')
dentro = False
estado = []          # estado AL EMPEZAR cada linea
for l in txt:
    estado.append(dentro)
    i = 0
    while i < len(l):
        if not dentro:
            if l.startswith('/*', i): dentro = True; i += 2; continue
            if l.startswith('//', i): break
            i += 1
        else:
            if l.startswith('*/', i): dentro = False; i += 2; continue
            i += 1

# 2 - las lineas AGREGADAS, con su numero en el archivo nuevo
d = subprocess.run(['git', 'diff', '-U0', BASE, '--', 'index.html'],
                   capture_output=True, text=True,
                   cwd='/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart').stdout
cod = com = bla = 0
n = 0
for ln in d.split('\n'):
    m = re.match(r'^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@', ln)
    if m:
        n = int(m.group(1)); continue
    if ln.startswith('+++') or ln.startswith('---'): continue
    if ln.startswith('+'):
        cuerpo = ln[1:]
        s = cuerpo.strip()
        abierto = estado[n-1] if 0 < n <= len(estado) else False
        if not s: bla += 1
        elif abierto or s.startswith('/*') or s.startswith('*') or s.startswith('//'): com += 1
        else: cod += 1
        n += 1
    elif ln.startswith('-') or ln.startswith(' '):
        pass
num = subprocess.run(['git', 'diff', '--numstat', BASE, '--', 'index.html'],
                     capture_output=True, text=True,
                     cwd='/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart').stdout.split()
print('numstat: +%s / -%s' % (num[0], num[1]))
print('reparto de las %d agregadas:  codigo %d   comentario %d   blanco %d   (suma %d)'
      % (cod + com + bla, cod, com, bla, cod + com + bla))
print('cierra exacto con numstat:', str(cod + com + bla) == num[0])
