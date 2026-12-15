#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones de la PARTE B del lote 42 (el abanico de los loops 2D del GE).

Corre en un WORKTREE APARTE y NUNCA sobre el arbol vivo. Antes de aplicar una sola mutacion
verifica que las anclas emparejan EXACTAMENTE UNA VEZ: un ancla que empareja dos veces muta algo
que nadie leyo.

Las que dicen DE_MAS no revierten nada: aplican el arreglo de mas. Existen porque un control
negativo que ninguna mutacion puede romper no esta probando nada.
"""
import io, os, re, subprocess, sys, hashlib

WT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-501/s/952943885710/scratchpad/wt42b'
IDX = os.path.join(WT, 'index.html')
SUITE = os.path.join(WT, 'scripts', 'test_clinico.mjs')

MUT = [
 ('01 la profundidad util = rango[1] crudo y no la resta', 'TC-1211',
  "  const util = (g.rango[1] - g.rango[0]) * 1000;        /* mm utiles */",
  "  const util = g.rango[1] * 1000;"),
 ('02 CurvedSurface tambien se rearma', 'TC-1211',
  "  if (!g || g.sup !== 'FlatSurface' || !g.rango || !g.vert || !g.ang) return null;",
  "  if (!g || !g.rango || !g.vert || !g.ang) return null;"),
 ('03 el semiangulo es el angulo entero', 'TC-1211',
  "  const semi = g.ang / 2;",
  "  const semi = g.ang;"),
 ('04 el radio interior arranca en cero', 'TC-1211',
  "  const R0 = off / paso, R1 = R0 + ns;",
  "  const R0 = 0, R1 = ns;"),
 ('05 sin el tope de tamanio de salida', 'TC-1211',
  "  if (!(w > 16) || !(h > 16) || w > 4096 || h > 4096) return null;",
  "  if (false) return null;"),
 ('06 sin la guarda del bloque chico', 'TC-1211',
  "  if (ns < 16 || nl < 8) return null;",
  "  if (false) return null;"),
 ('07 el alfa no se escribe fuera del sector', 'TC-1212',
  "      out[k + 3] = 255;\n      const dx = pxx - cx;",
  "      const dx = pxx - cx;"),
 ('08 el remapeo no recorta por radio', 'TC-1212',
  "      if (r < R0 || r > R1) continue;",
  "      if (false) continue;"),
 ('09 el remapeo no recorta por angulo', 'TC-1212',
  "      if (th < -semi || th > semi) continue;",
  "      if (false) continue;"),
 ('10 los ejes del bloque invertidos', 'TC-1212',
  "      const o0 = base + j0 * cols + i0, o1 = o0 + cols;",
  "      const o0 = base + i0 * cols + j0, o1 = o0 + cols;"),
 ('11 la inversion de MONOCHROME1 se ignora', 'TC-1212',
  "      if (inv) v = 255 - v;\n      v = v < 0 ? 0 : (v > 255 ? 255 : v);",
  "      v = v < 0 ? 0 : (v > 255 ? 255 : v);"),
 ('12 el texto con abanico no dice que no es la original', 'TC-1213',
  "      'comprimir. Lo que se ve acá NO es la imagen original del equipo: es una vista ' +",
  "      'comprimir. Lo que se ve aca es la imagen del equipo: es una vista ' +"),
 ('13 el texto con abanico no dice que hay que calibrar', 'TC-1213',
  "      'no aplica a estos cuadros, así que para medir hay que calibrar.';",
  "      'se puede usar para medir sin mas.';"),
 ('14 con abanico sale el texto del lote 40', 'TC-1213',
  "  const A = d && d.geAba;\n  if (A) {",
  "  const A = null;\n  if (A) {"),
 ('15 DE_MAS: el plan se arma tambien sin geometria', 'TC-1211',
  "  const g = dato && dato.geo;",
  "  const g = (dato && dato.geo) || { sup: 'FlatSurface', rango: [0.0008, 0.1408], vert: [0, -0.007146, 0, 3], ang: 1.2217304763960308 };"),
 ('16 DE_MAS: el texto sin abanico tambien dice reconstruida', 'TC-1213',
  "  return etiq + ': los cuadros salen del grupo privado del fabricante, que los guarda ' +",
  "  return etiq + ': vista reconstruida. Los cuadros salen del grupo privado del fabricante, que los guarda ' +"),
]

def sh(*a, **k):
    return subprocess.run(a, capture_output=True, text=True, cwd=WT, **k)

def md5(p):
    return hashlib.md5(io.open(p, 'rb').read()).hexdigest()[:8]

def main():
    base = io.open(IDX, encoding='utf-8').read()
    m0 = md5(IDX)
    # 1) las anclas, UNA sola vez cada una
    print('── anclas (tienen que emparejar exactamente una vez)')
    malas = 0
    for (nom, caso, viejo, nuevo) in MUT:
        c = base.count(viejo)
        print('  %-52s %s' % (nom[:52], 'x%d %s' % (c, 'OK' if c == 1 else '⚠ MAL')))
        if c != 1: malas += 1
    if malas:
        print('\n%d anclas mal: no se aplica ninguna mutacion.' % malas); return 1
    print('\n── barrido (md5 base %s)\n' % m0)
    vivas = []
    for i, (nom, caso, viejo, nuevo) in enumerate(MUT, 1):
        io.open(IDX, 'w', encoding='utf-8').write(base.replace(viejo, nuevo, 1))
        r = sh('node', 'scripts/test_clinico.mjs', '--solo', caso)
        out = r.stdout + r.stderr
        if 'RESULTADO' not in out:
            v = 'NO CORRIO'
        else:
            v = 'MUERTA' if ('✗' in out) else 'SOBREVIVIO'
        print('  %-52s %-10s (%s)' % (nom[:52], v, caso))
        if v != 'MUERTA': vivas.append((nom, caso, v))
        io.open(IDX, 'w', encoding='utf-8').write(base)
        assert md5(IDX) == m0, 'el archivo no volvio a su estado'
    print('\n── RESULTADO: %d/%d muertas' % (len(MUT) - len(vivas), len(MUT)))
    for v in vivas: print('   VIVA:', v)
    return 0 if not vivas else 2

sys.exit(main())
