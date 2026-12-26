#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l53.py - barrido de MUTACIONES DIRIGIDAS del lote 53 (2026-12-26).

Dos reglas: la tabla de Simpson en TRES bloques con un circulo por dato -VFD con la diastole,
VFS con la sistole, FEVI solo con las dos-, y tocar otra miniatura de la tira como la flecha.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

MUT = [
 # ══ PUNTO 1 — LOS TRES BLOQUES ═══════════════════════════════════════════════════════════
 ('la tabla vuelve a UN solo bloque: el reparto en tres se deshace', 'TC-1261',
  "  { k:'vfs',  tit:'Sístole',   c1:'VFS mL',   c2:'VFS mL/m²' },\n",
  ""),
 ('el bloque de la FEVI publica un indexado en vez del por ciento', 'TC-1261',
  "  { k:'fevi', tit:'FEVI',      c1:'VEyec mL', c2:'FEVI %'    }",
  "  { k:'fevi', tit:'FEVI',      c1:'VEyec mL', c2:'VEyec mL/m²' }"),
 ('la columna indexada NO se apaga sin superficie corporal', 'TC-1261',
  "        escHtml((gr.b.k === 'fevi' || hayBsa) ? gr.b.c2 : '') + '</th>' +",
  "        escHtml(gr.b.c2) + '</th>' +"),
 ('la segunda columna de un bloque de volumen muestra la FEVI', 'TC-1261',
  "  const _v2 = (k, m) => k === 'fevi' ? num(m.fevi)\n                      : (hayBsa ? ix(k === 'vfd' ? m.vfd : m.vfs) : '');",
  "  const _v2 = (k, m) => num(m.fevi);"),
 ('DE MAS: el parcial de la diastole entra en LOS TRES bloques', 'TC-1264',
  "    if (b.k === 'vfd') pd.forEach(f => filas.push(_p(f)));\n    if (b.k === 'vfs') ps.forEach(f => filas.push(_p(f)));",
  "    pd.forEach(f => filas.push(_p(f)));\n    ps.forEach(f => filas.push(_p(f)));"),
 ('el parcial de la diastole deja de entrar en su bloque', 'TC-1262',
  "    if (b.k === 'vfd') pd.forEach(f => filas.push(_p(f)));",
  ""),
 ('el parcial de la sistole deja de entrar en su bloque', 'TC-1263',
  "    if (b.k === 'vfs') ps.forEach(f => filas.push(_p(f)));",
  ""),
 # ⚠ VA CONTRA TC-1261 Y NO CONTRA TC-1263: en la escena del parcial `P.d` ya es falso, asi que
 # sacar la guarda ahi no muta NADA --medido, sobrevivio--. El daño se ve con el par COMPLETO: el
 # bloque de la sistole gana una fila parcial de mas y un CUARTO circulo.
 ('`_simpVfsParcial` exige que la diastole NO este, como el de la diastole', 'TC-1261',
  "  if (!P || !P.s || P.d) return null;\n  const vfs = _simpVolumenML(P.s.diamCm, P.s.diamCm, P.s.Lcm);",
  "  if (!P || !P.s) return null;\n  const vfs = _simpVolumenML(P.s.diamCm, P.s.diamCm, P.s.Lcm);"),
 # ⚠ ESTA REEMPLAZA A «mide el contorno de la DIASTOLE», que era INERTE: con la guarda puesta
 # `P.d` es siempre nulo cuando la funcion devuelve algo, asi que el ternario nunca tomaba la otra
 # rama. Lo que se muta ahora es el NOMBRE del dato que publica.
 ('`_simpVfsParcial` publica el volumen bajo la clave del VFD', 'TC-1263',
  "  return (isFinite(vfs) && vfs > 0) ? { vfs: vfs } : null;",
  "  return (isFinite(vfs) && vfs > 0) ? { vfd: vfs } : null;"),
 ('el parcial de la sistole no publica su clave de ventana', 'TC-1263',
  "      out.push({ rot: W ? W.rot : (rotVista + (i ? ' · 2' : '')), m: m, k: nk || null,\n                 pfx: (V && V.pfx != null) ? V.pfx : null });\n    });\n  };\n  try { _ag(_vistaA, 'Vista A'); _ag(_vistaB, 'Vista B'); } catch (e) {}\n  return out;\n}\nwindow._simpFilasParcSis = _simpFilasParcSis;",
  "      out.push({ rot: W ? W.rot : (rotVista + (i ? ' · 2' : '')), m: m,\n                 pfx: (V && V.pfx != null) ? V.pfx : null });\n    });\n  };\n  try { _ag(_vistaA, 'Vista A'); _ag(_vistaB, 'Vista B'); } catch (e) {}\n  return out;\n}\nwindow._simpFilasParcSis = _simpFilasParcSis;"),
 ('el parcial de la diastole no publica su clave de ventana', 'TC-1262',
  "      out.push({ rot: W ? W.rot : (rotVista + (i ? ' · 2' : '')), m: m, k: nk || null,\n                 pfx: (V && V.pfx != null) ? V.pfx : null });\n    });\n  };\n  try { _ag(_vistaA, 'Vista A'); _ag(_vistaB, 'Vista B'); } catch (e) {}\n  return out;\n}\nwindow._simpFilasParciales = _simpFilasParciales;",
  "      out.push({ rot: W ? W.rot : (rotVista + (i ? ' · 2' : '')), m: m,\n                 pfx: (V && V.pfx != null) ? V.pfx : null });\n    });\n  };\n  try { _ag(_vistaA, 'Vista A'); _ag(_vistaB, 'Vista B'); } catch (e) {}\n  return out;\n}\nwindow._simpFilasParciales = _simpFilasParciales;"),
 ('`_simpFilaDe` compara la clave con === y no como cadena', 'TC-1262',
  "      if (f.mono && String(f.k == null ? '' : f.k) === String(clave == null ? '' : clave)) return f;",
  "      if (f.mono && f.k === clave) return f;"),
 # ══ PUNTO 1 — LOS TRES CIRCULOS ══════════════════════════════════════════════════════════
 ('`_simpCircEstado` ignora el grupo: vuelve a mirar los tres campos', 'TC-1262',
  "  const _CS = grupo ? _SIMP_CIRC_CAMPOS.filter(c => c.k === grupo) : _SIMP_CIRC_CAMPOS;\n  if (!_CS.length) return null;",
  "  const _CS = _SIMP_CIRC_CAMPOS;\n  if (!_CS.length) return null;"),
 ('el boton deja de declarar su dato', 'TC-1262',
  "    'data-simp-grp=\"' + escHtml(grupo || '') + '\" ' +",
  "    'data-simp-grp=\"\" ' +"),
 ('el oyente delegado deja de leer el dato del boton', 'TC-1262',
  "      b.getAttribute('data-simp-grp') || '');",
  "      '');"),
 ('`_simpEscribirFEVI` ignora `campos` y vuelve a escribir los tres', 'TC-1262',
  "  const _qu = Array.isArray(O.campos) ? O.campos : ['fevi', 'vfd', 'vfs'];",
  "  const _qu = ['fevi', 'vfd', 'vfs'];"),
 ('`_simpEscribirFEVI` escribe el METODO aunque no escriba la FEVI', 'TC-1262',
  "  if (_haceFevi) {\n    const met = document.getElementById('fevi_met');\n    if (met) { met.value = _met; met.dispatchEvent(new Event('change', { bubbles:true })); }\n  }",
  "  {\n    const met = document.getElementById('fevi_met');\n    if (met) { met.value = _met; met.dispatchEvent(new Event('change', { bubbles:true })); }\n  }"),
 # ⚠ VAN CONTRA TC-1264 Y NO CONTRA TC-1262: la escena de TC-1262 tiene SOLO la diastole, asi que
 # el VFS que el circulo le pasa al escritor viene vacio y escribirlo «de mas» no se ve --medido,
 # sobrevivieron las dos--. El daño se ve con el par COMPLETO y un campo ya cargado.
 ('`_simpEscribirFEVI` escribe los volumenes sin mirar `campos`', 'TC-1264',
  "      if (_qu.indexOf(par[2]) < 0) return;",
  ""),
 ('el verde saca los TRES campos y no solo el suyo', 'TC-1264',
  "    _CS.forEach(c => {\n      const el = document.getElementById(c.id);\n      if (!el) return;\n      el.value = '';",
  "    _SIMP_CIRC_CAMPOS.forEach(c => {\n      const el = document.getElementById(c.id);\n      if (!el) return;\n      el.value = '';"),
 ('DE MAS: la marca de «integrada» se pone con cualquier dato', 'TC-1264',
  "    if (ok && (!grupo || grupo === 'fevi')) {",
  "    if (ok) {"),
 ('DE MAS: el circulo de la FEVI aparece con una sola fase', 'TC-1264',
  "    if (b.k === 'vfd') pd.forEach(f => filas.push(_p(f)));\n    if (b.k === 'vfs') ps.forEach(f => filas.push(_p(f)));\n    return { b: b, filas: filas };",
  "    if (b.k === 'vfd' || b.k === 'fevi') pd.forEach(f => filas.push(_p(f)));\n    if (b.k === 'vfs') ps.forEach(f => filas.push(_p(f)));\n    return { b: b, filas: filas };"),
 ('una fila GUARDADA vuelve a llevar circulo', 'TC-1260',
  "        (f.guardada ? ''\n          : ((typeof _simpCircHTML === 'function')",
  "        (false ? ''\n          : ((typeof _simpCircHTML === 'function')"),
 # ══ EL PIE Y LA IMAGEN ═══════════════════════════════════════════════════════════════════
 ('el pie vuelve a decir que un parcial no se integra al informe', 'TC-1262',
  "          'así que todavía no hay FEVI. El volumen medido <b>sí</b> se puede cargar al informe ' +\n          'con su círculo; un parcial <b>no se guarda con el estudio</b> ni va al PDF. '",
  "          'así que todavía no hay FEVI. Un parcial <b>no se integra al informe</b> ni va al PDF. '"),
 ('la imagen de la biblioteca vuelve a salir sin los bloques', 'TC-1261',
  "    if (gr.b.k === 'fevi' || _hayB) g.fillText(gr.b.c2, col[2], y);",
  "    if (false) g.fillText(gr.b.c2, col[2], y);"),
 ('la imagen deja de publicar la superficie corporal usada', 'TC-1261',
  "  if (_hayB) g.fillText('Indexado por la superficie corporal del estudio: ' + _bsa.toFixed(2) + ' m².', 24, 78);",
  ""),
 # ══ PUNTO 2 — LA MINIATURA ═══════════════════════════════════════════════════════════════
 ('la celda de la grilla deja de marcar el paso', 'TC-1265',
  "  medFijaAbrirIdx(idx, true);\n}",
  "  medFijaAbrirIdx(idx);\n}"),
 ('la otra puerta de la grilla deja de marcar el paso', 'TC-1265',
  "              { tipo: 'estudio', i: idx, paso: !!paso });",
  "              { tipo: 'estudio', i: idx, paso: false });"),
 ('la tira deja de reenviar el paso a la fija guardada', 'TC-1265',
  "  _cineAbrir([l], 'bib', paso ? { paso: true } : undefined);",
  "  _cineAbrir([l], 'bib');"),
 ('DE MAS: la miniatura PRENDE la medicion aunque estuviera apagada', 'TC-1265',
  "  if (_pasoDeLista) _vTodas().forEach(V => _vCon(V, () => { if (_medOn) _medSoltarHerr(); }));",
  "  if (_pasoDeLista) _vTodas().forEach(V => _vCon(V, () => { if (_medOn) _medSoltarHerr(); else medToggle(); }));"),
 ('el paso de la miniatura conserva la HERRAMIENTA elegida', 'TC-1265',
  "function _medSoltarHerr() {\n  _medHerr = '';",
  "function _medSoltarHerr() {\n  _medHerr = _medHerr;"),
]

def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo, 1), 1

def main():
    base = md5(IDX)
    args = sys.argv[1:]
    solo = None
    if '--solo' in args:
        solo = set(int(x) for x in args[args.index('--solo') + 1].split(','))
    print('\n  MUTACIONES DEL LOTE 53 — %d\n  md5 del arbol: %s\n' % (len(MUT), base[:8]))
    if '--anclas' in args:
        malas = 0
        for i, (nombre, caso, viejo, nuevo) in enumerate(MUT, 1):
            with open(IDX, encoding='utf-8') as f:
                s = f.read()
            n = s.count(viejo)
            if n != 1:
                malas += 1
                print('  x%d  %02d %s' % (n, i, nombre))
            else:
                print('  ok  %02d %s  [%s]' % (i, nombre, caso))
        print('\n  anclas que NO emparejan exactamente una vez: %d de %d' % (malas, len(MUT)))
        sys.exit(1 if malas else 0)
    orig = os.path.join(RAIZ, '.mut_l53_orig.html')
    shutil.copy2(IDX, orig)
    muertas, vivas, nocorrio = [], [], []
    try:
        for i, (nombre, caso, viejo, nuevo) in enumerate(MUT, 1):
            if solo and i not in solo:
                continue
            s2, n = aplicar(viejo, nuevo)
            if s2 is None:
                nocorrio.append((i, nombre, 'el ancla aparece %d veces' % n))
                print('  %02d  NO CORRIO (ancla x%d)  %s' % (i, n, nombre))
                continue
            with open(IDX, 'w', encoding='utf-8') as f:
                f.write(s2)
            r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                               cwd=RAIZ, capture_output=True, text=True)
            sal = (r.stdout or '') + (r.stderr or '')
            shutil.copy2(orig, IDX)
            subprocess.run(['pkill', '-f', 'remote-debugging-port=0 --user-data'],
                           capture_output=True)
            if 'RESULTADO' not in sal:
                nocorrio.append((i, nombre, 'sin linea RESULTADO'))
                print('  %02d  NO CORRIO  %s' % (i, nombre))
                continue
            mm = re.search(r'RESULTADO: (\d+)/(\d+)', sal)
            ok, tot = (int(mm.group(1)), int(mm.group(2))) if mm else (1, 1)
            if ok < tot:
                muertas.append((i, nombre, caso))
                print('  %02d  MUERTA     %s  [%s]' % (i, nombre, caso))
            else:
                vivas.append((i, nombre, caso))
                print('  %02d  SOBREVIVIO %s  [%s]' % (i, nombre, caso))
    finally:
        shutil.copy2(orig, IDX)
        os.remove(orig)
        subprocess.run(['pkill', '-f', 'remote-debugging-port=0 --user-data'], capture_output=True)
    fin = md5(IDX)
    print('\n  md5 antes %s / despues %s  ->  %s'
          % (base[:8], fin[:8], 'IGUAL' if base == fin else 'DISTINTO (!!)'))
    print('  muertas %d  ·  sobrevivieron %d  ·  no corrieron %d'
          % (len(muertas), len(vivas), len(nocorrio)))
    for i, nombre, caso in vivas:
        print('    SOBREVIVIO  %02d %s  [%s]' % (i, nombre, caso))
    for i, nombre, motivo in nocorrio:
        print('    NO CORRIO   %02d %s  (%s)' % (i, nombre, motivo))
    sys.exit(1 if (vivas or nocorrio or base != fin) else 0)

main()
