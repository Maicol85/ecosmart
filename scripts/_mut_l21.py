#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones dirigidas del LOTE 21 — el cine que no se puede reproducir.

Cada mutacion declara SU caso: una mutacion que no se puede atribuir no prueba nada.

⚠️ CORRE EN UN WORKTREE Y **NUNCA** SOBRE EL ARBOL VIVO, y se comprueba el md5 del vivo antes y
   despues. Es la regla de esta casa desde que un barrido dejo el arbol real mutado.
⚠️ Y LAS ANCLAS SE VERIFICAN **ANTES** de correr una sola mutacion (--anclas): un ancla que no
   empareja da «x0», que se lee igual que «no hay cobertura» -- lo pago PANT-19 con siete.

   uso:  python3 scripts/_mut_l21.py --anclas
         python3 scripts/_mut_l21.py
"""
import io, os, re, subprocess, sys, hashlib

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WT = os.environ.get('MUT_WT', '/private/tmp/claude-501/-Users-maicoldossantos--claude-spares-spare-ekvREB/a2104e88-2703-49ab-ad33-f7496ae5c958/scratchpad/wt-mut')

# (id, caso, titulo, ancla, reemplazo)
MUT = [
 # ⚠️ LA 01 SE REAPUNTO, Y ESTA MEDIDO POR QUE. La primera version cambiaba la comparacion
 # estricta por una laxa (`se_puede_reproducir` a secas) y SOBREVIVIO: es EQUIVALENTE en todos
 # los escenarios que el contrato produce, porque contra un puente 1.4.0 tampoco viene `cuadros`
 # y la SEGUNDA guarda --`!isFinite(n)`-- devuelve null igual. Las dos guardas se cubren, que es
 # redundancia y no un hueco. Lo que si es observable es que la regla deje de mirar el campo:
 # ahi un cine que SI se reproduce saca el cartel.
 ('01', 'TC-1112', 'la regla deja de mirar se_puede_reproducir: un cine que SI se ve saca el cartel',
  "  if (fila.se_puede_reproducir !== false) return null;",
  "  if (false) return null;"),
 ('02', 'TC-1112', 'una imagen de UN cuadro tambien saca el cartel del cine',
  "  if (!isFinite(n) || n <= 1) return null;",
  "  if (!isFinite(n) || n < 1) return null;"),
 ('03', 'TC-1114', 'se promete un arreglo que el puente NO ofrece',
  "           arreglo: (fila.arreglo_disponible === true),",
  "           arreglo: (fila.arreglo_disponible !== false),"),
 ('04', 'TC-1114', 'el boton de convertir se dibuja siempre, haya arreglo o no',
  "  if (a.arreglo) {\n    bots.push({ txt: '\U0001F504 Convertir para ver', fn: function () {",
  "  if (true) {\n    bots.push({ txt: '\U0001F504 Convertir para ver', fn: function () {"),
 ('05', 'TC-1113', 'el camino de abrir una imagen vuelve a bajar el archivo entero para descubrirlo',
  "  if (clnkCineNoVa(fila)) {\n    return clnkCineCartel(id, nombre, fila, _clnkAvisoGuardar(), '');\n  }",
  "  if (false) {\n    return clnkCineCartel(id, nombre, fila, _clnkAvisoGuardar(), '');\n  }"),
 ('06', 'TC-1118', 'la celda de la tira vuelve a bajar el cine que no se puede reproducir',
  "      var AV = clnkCineNoVa(it);\n      if (AV) {",
  "      var AV = clnkCineNoVa(it);\n      if (false) {"),
 ('07', 'TC-1115', 'el boton no se apaga mientras convierte: se puede pedir dos veces',
  "  if (b) { b.disabled = true; b.textContent = 'Convirtiendo\u2026'; }",
  "  if (b) { b.textContent = 'Convirtiendo\u2026'; }"),
 ('08', 'TC-1115', 'el boton no dice que esta trabajando',
  "  if (b) { b.disabled = true; b.textContent = 'Convirtiendo\u2026'; }\n  var r = await clnkPedir(",
  "  if (b) { b.disabled = true; }\n  var r = await clnkPedir("),
 ('09', 'TC-1115', 'se pide la descarga de siempre, sin el parametro de §Q4',
  "                          '/archivo?reproducible=1',",
  "                          '/archivo',"),
 ('10', 'TC-1118', 'la PRIMERA puerta se ignora: un archivo sin convertir se toma por convertido',
  "  if (String(r.convertida || '') === 'no') {",
  "  if (false) {"),
 ('11', 'TC-1116', 'la SEGUNDA puerta se ignora: no se mira si el archivo sigue comprimido',
  "  if (d.rechazo) {\n    return volverAlCartel('\u274c Lo que lleg\u00f3 sigue comprimido en ' + d.rechazo + '.');\n  }",
  "  if (false) {\n    return volverAlCartel('\u274c Lo que lleg\u00f3 sigue comprimido en ' + d.rechazo + '.');\n  }"),
 ('12', 'TC-1116', 'al fallar NO se repone el cartel: el medico se queda sin poder reintentar',
  "  var volverAlCartel = function (msg) {\n    clnkCineCartel(id, nombre, fila, volver, msg);\n    return false;\n  };",
  "  var volverAlCartel = function (msg) {\n    return false;\n  };"),
 ('13', 'TC-1117', 'la conversion se dispara SOLA al pintar la celda de la tira',
  "        ponerBoton(cel, AV.arreglo ? '\u26a0 Ver por qu\u00e9' : '\u26a0 Ver por qu\u00e9',",
  "        if (AV.arreglo) clnkCineConvertir(it.id, String(it.id), it, null);\n        ponerBoton(cel, AV.arreglo ? '\u26a0 Ver por qu\u00e9' : '\u26a0 Ver por qu\u00e9',"),
 ('14', 'TC-1113', 'el cartel ya no dice cuanto va a pesar el convertido',
  "           _clnkCinePesos(a.bytes) + '). Otra opci\u00f3n: en el ec\u00f3grafo, cambi\u00e1 la calidad del cine ' +",
  "           'bastante' + '). Otra opci\u00f3n: en el ec\u00f3grafo, cambi\u00e1 la calidad del cine ' +"),
 ('15', 'TC-1118', 'clnkPedir deja de leer los dos encabezados de §Q4',
  "      try { _cv = String(r.headers.get('X-CeiboLink-Convertida') || ''); } catch (e) { _cv = ''; }",
  "      try { _cv = ''; } catch (e) { _cv = ''; }"),
 ('16', 'TC-1113', 'el formato se dice con el UID crudo en vez del nombre en criollo',
  "  if (nom && !esUid) return nom;",
  "  if (nom) return nom;"),
]

def md5(p):
    return hashlib.md5(io.open(p, 'rb').read()).hexdigest()

def anclas():
    s = io.open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
    mal = 0
    for i, c, t, a, r in MUT:
        n = s.count(a)
        print('  %s  x%d  %s' % (i, n, t[:68]))
        if n != 1:
            mal += 1
    print('')
    print('  %d de %d anclas emparejan exactamente una vez.' % (len(MUT) - mal, len(MUT)))
    return 1 if mal else 0

def correr():
    vivo = os.path.join(RAIZ, 'index.html')
    antes = md5(vivo)
    print('  md5 del arbol VIVO antes: %s' % antes[:8])
    subprocess.run(['rm', '-rf', WT], check=False)
    subprocess.run(['git', 'worktree', 'add', '--detach', WT, 'HEAD'], cwd=RAIZ,
                   check=True, capture_output=True)
    for f in ['test_clinico.mjs', '_conector_falso.mjs', '_dicom_falso.mjs']:
        subprocess.run(['cp', os.path.join(RAIZ, 'scripts', f),
                        os.path.join(WT, 'scripts', f)], check=True)
    subprocess.run(['cp', vivo, os.path.join(WT, 'index.html')], check=True)
    orig = io.open(os.path.join(WT, 'index.html'), encoding='utf-8').read()
    muertas, vivas, nocorrio = [], [], []
    for i, caso, tit, a, r in MUT:
        assert orig.count(a) == 1, 'ancla %s: %d' % (i, orig.count(a))
        io.open(os.path.join(WT, 'index.html'), 'w', encoding='utf-8').write(orig.replace(a, r))
        p = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                           cwd=WT, capture_output=True, text=True)
        sal = p.stdout + p.stderr
        if 'RESULTADO' not in sal:
            nocorrio.append((i, caso, tit)); est = 'NO CORRIO'
        elif '✗' in sal:
            muertas.append((i, caso, tit)); est = 'MUERTA'
        else:
            vivas.append((i, caso, tit)); est = 'SOBREVIVIO'
        print('  %s  %-9s %-11s %s' % (i, caso, est, tit[:62]))
        subprocess.run(['pkill', '-f', 'remote-debugging-port'], check=False,
                       capture_output=True)
    io.open(os.path.join(WT, 'index.html'), 'w', encoding='utf-8').write(orig)
    print('')
    print('  %d/%d MUERTAS   %d sobrevivio   %d no corrio' %
          (len(muertas), len(MUT), len(vivas), len(nocorrio)))
    for i, c, t in vivas: print('    SOBREVIVIO %s (%s) %s' % (i, c, t))
    for i, c, t in nocorrio: print('    NO CORRIO  %s (%s) %s' % (i, c, t))
    despues = md5(vivo)
    print('  md5 del arbol VIVO despues: %s  %s' %
          (despues[:8], 'IDENTICO' if antes == despues else '** CAMBIO **'))
    subprocess.run(['git', 'worktree', 'remove', '--force', WT], cwd=RAIZ,
                   check=False, capture_output=True)
    return 0 if (not vivas and not nocorrio and antes == despues) else 1

if __name__ == '__main__':
    sys.exit(anclas() if '--anclas' in sys.argv else correr())
