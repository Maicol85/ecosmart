#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l16.py - barrido de MUTACIONES DIRIGIDAS del lote 16 (2026-11-29).

Tres grupos de cambio, y las mutaciones atacan los tres:
  TAREA 1 - «Medir» en una fila pregunta y arma contra la vista DEL CAJON.
  TAREA 2 - al reproducir se esconden las marcas (D2) y un area se dibuja solo en su cuadro (D3).
  TAREA 3 - las siete filas nuevas de la orientacion y su regla de activacion.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l16.py              # todas
  python3 scripts/_mut_l16.py --solo 1,2   # algunas
  python3 scripts/_mut_l16.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) - el texto viejo tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # == TAREA 1 - la vista del cajon =============================================
 ('01 la pregunta y el armado vuelven a resolverse contra la vista ACTIVA', 'TC-1093',
  "  if (_medArmarEnCajon('cine-dop-slot', h)) return;",
  "  try { if (typeof _medCalCartel === 'function' && _medCalCartel(h)) return; } catch (e) {}\n"
  "  try { if (typeof medHerramienta === 'function') medHerramienta(h); } catch (e) {}"),
 ('02 el dueno pregunta por el CAJON y no por el envoltorio que se muda', 'TC-1093',
  "  if (_medArmarEnCajon('cine-dop-slot', h)) return;",
  "  if (_medArmarEnCajon('dop-cajon', h)) return;"),
 ('03 el dueno devuelve siempre la vista activa', 'TC-1093',
  "    return mejor || _V;\n  } catch (e) { return _V; }\n}\nwindow._medVistaDelCajon",
  "    return _V;\n  } catch (e) { return _V; }\n}\nwindow._medVistaDelCajon"),
 ('04 el prefijo se elige por el PRIMERO que empareja y no por el mas largo', 'TC-1093',
  "      if (pf.length > largo) { largo = pf.length; mejor = V; }",
  "      if (mejor === null) { largo = pf.length; mejor = V; }"),
 ('05 el armado sale del _vCon y se queda en el ambiente', 'TC-1093',
  "      try { if (typeof medHerramienta === 'function') medHerramienta(h); } catch (e) {}\n"
  "      try { if (typeof _medEstado === 'function') _medEstado(); } catch (e) {}\n"
  "      return false;\n    });",
  "      return false;\n    });\n"
  "    try { if (typeof medHerramienta === 'function') medHerramienta(h); } catch (e) {}"),
 ('06 el aviso de arriba deja de ponerse al dia con el cartel en pantalla', 'TC-1093',
  "        try { if (typeof _medCalAvisoSync === 'function') _medCalAvisoSync(); } catch (e) {}\n        return true;",
  "        return true;"),
 ('07 DE MAS: el cartel sale aunque la escala este puesta', 'TC-1093',
  "function _medCalCartel(h) {\n  const F = _medCalFalta(h);\n  if (!F) return false;",
  "function _medCalCartel(h) {\n  const F = _medCalFalta(h) || { eje:'vel', corto:'x', txts:['Esta imagen no trae la escala de velocidad, x'], accion:'vel' };\n  if (!F) return false;"),

 # == TAREA 2 (D2) - al reproducir se esconden las marcas ======================
 ('08 el pintor vuelve a dibujar todo con el video en marcha', 'TC-1094',
  "  if (!_medMarcaVisible(null)) {\n    _lineaCero();\n"
  "    _medLineas.forEach(l => { if (l && l.calibracion) dibujar(l, '#fbbf24'); });\n    return;\n  }",
  "  if (false) { return; }"),
 ('09 el dueno deja de mirar el temporizador de la vista', 'TC-1094',
  "function _medVideoCorriendo(V) {\n  try { const W = V || _V; return !!(W && W.datos && W.datos.timer); } catch (e) { return false; }",
  "function _medVideoCorriendo(V) {\n  try { const W = V || _V; return !!(W && W.datos && false); } catch (e) { return false; }"),
 ('10 el dueno mira un temporizador GLOBAL y no el de su vista', 'TC-1094',
  "  try { const W = V || _V; return !!(W && W.datos && W.datos.timer); } catch (e) { return false; }",
  "  try { return _vTodas().some(x => !!(x && x.datos && x.datos.timer)); } catch (e) { return false; }"),
 ('11 la linea de CALIBRACION tambien se esconde al reproducir', 'TC-1094',
  "    _medLineas.forEach(l => { if (l && l.calibracion) dibujar(l, '#fbbf24'); });\n    return;",
  "    return;"),
 ('12 DE MAS: con el video quieto tampoco se dibuja nada', 'TC-1094',
  "function _medMarcaVisible(M) {\n  if (_medVideoCorriendo()) return false;\n  return _medTrazoAqui(M);",
  "function _medMarcaVisible(M) {\n  if (_medVideoCorriendo()) return false;\n  return false && _medTrazoAqui(M);"),
 ('13 el repintado inmediato al dar PLAY se retira', 'TC-1094',
  "  try { if (_medOn && _cineDatos) _medPintar(); } catch (e) {}\n}\n\n/* Captura el cuadro que se está viendo",
  "}\n\n/* Captura el cuadro que se está viendo"),

 # == TAREA 2 (D3) - un area se dibuja solo en su cuadro ======================
 ('14 el area deja de guardar el cuadro en que se trazo', 'TC-1095',
  "  _medAreas.push(_medSello({ pts, cm2: _medAreaCm2(pts, v.esc), est: _medAreaEst || null,\n"
  "                             loop: (_cineDatos ? (_cineDatos.i | 0) : null),\n"
  "                             cuadro: (_cineDatos ? (_cineDatos.cuadro | 0) : null) }));",
  "  _medAreas.push(_medSello({ pts, cm2: _medAreaCm2(pts, v.esc), est: _medAreaEst || null }));"),
 ('15 el pintor deja de filtrar las areas por su cuadro', 'TC-1095',
  "  _medAreas.filter(_medMarcaVisible).forEach(a => contorno(a, true, '#22d36a'));",
  "  _medAreas.forEach(a => contorno(a, true, '#22d36a'));"),
 ('16 el area guarda el cuadro pero el pintor compara el LOOP y nada mas', 'TC-1095',
  "  return T.loop === (_cineDatos.i | 0) && T.cuadro === (_cineDatos.cuadro | 0);",
  "  return T.loop === (_cineDatos.i | 0);"),
 ('17 DE MAS: una marca SIN cuadro deja de dibujarse -- falla hacia esconder', 'TC-1095',
  "  if (T.cuadro == null || !_cineDatos) return true;",
  "  if (T.cuadro == null || !_cineDatos) return false;"),
 ('18 DE MAS: las dos areas del VD se dibujan juntas como el strain', 'TC-1095',
  "  _medAreas.filter(_medMarcaVisible).forEach(a => contorno(a, true, '#22d36a'));",
  "  const _dosVD = _medAreas.filter(a => a && (a.est === 'vdd' || a.est === 'vds')).length === 2;\n"
  "  _medAreas.filter(a => _dosVD || _medMarcaVisible(a)).forEach(a => contorno(a, true, '#22d36a'));"),

 # == TAREA 3 - las siete filas nuevas ========================================
 ('19 la estenosis mitral sale del catalogo', 'TC-1096',
  "    grupo: 'Válvulas — causas de la lesión', clave: 'em',",
  "    grupo: 'Válvulas — causas de la lesión', clave: 'em-NO',"),
 ('20 el centinela de la estenosis deja de descartar el valor vacio', 'TC-1096',
  "const ORI_ESTEN_VACIO = Object.freeze(['', 'sin', 'Sin estenosis', 'Sin insuficiencia']);",
  "const ORI_ESTEN_VACIO = Object.freeze(['']);"),
 ('21 la insuficiencia pulmonar activa tambien con grado LEVE', 'TC-1096',
  "      if (g !== 'Moderada' && g !== 'Severa') return null;",
  "      if (g !== 'Moderada' && g !== 'Severa' && g !== 'Leve') return null;"),
 ('22 los trastornos sectoriales activan con los segmentos NORMALES', 'TC-1096',
  "        if (peor < 1) return null;",
  "        if (peor < 0) return null;"),
 ('23 la auricula izquierda activa aunque el volumen indexado sea normal', 'TC-1096',
  "          if (b && b.clave !== 'normal')\n            return 'volumen indexado ' + idx.toFixed(1) + ' ml/m² · ' + String(b.clave);",
  "          if (b)\n            return 'volumen indexado ' + idx.toFixed(1) + ' ml/m² · ' + String(b.clave);"),
 ('24 la auricula derecha activa aunque el area sea normal', 'TC-1096',
  "        if (!g || g === 'normal') return null;\n        return 'área ' + n + ' cm² · dilatación ' + String(g);",
  "        if (!g) return null;\n        return 'área ' + n + ' cm² · dilatación ' + String(g);"),
 ('25 la fila de la estenosis pulmonar pierde su globo registrado', 'TC-1096',
  "  'ori-ep':          { tit: 'De d\\u00f3nde sale esta orientaci\\u00f3n', ancho: 380,\n"
  "                       dyn: function () { return _oriGloboInfo('stenos'); } },\n"
  "  'ori-ip':",
  "  'ori-ip':"),
 ('26 la fila de los sectoriales apunta a una fuente que no existe', 'TC-1096',
  "    eco: 'El segmento alterado y su grado, el territorio coronario que le corresponde, el movimiento del septum y su secuencia, el strain longitudinal por segmento y su mapa por territorios, el espesor parietal del segmento y la función global.',\n    f: 'camaras'",
  "    eco: 'El segmento alterado y su grado, el territorio coronario que le corresponde, el movimiento del septum y su secuencia, el strain longitudinal por segmento y su mapa por territorios, el espesor parietal del segmento y la función global.',\n    f: 'no-existe'"),
 ('27 DE MAS: una fila nueva nombra su guia en el texto que el medico lee', 'TC-1096',
  "    causas: 'Casi siempre congénita: la válvula estenótica puede ser trivalva",
  "    causas: 'Según la guía ASE 2009, casi siempre congénita: la válvula estenótica puede ser trivalva"),
 ('28 DE MAS: una fila nueva publica una conducta', 'TC-1096',
  "    preg: 'Ritmo y antigüedad de la fibrilación auricular · práctica deportiva de resistencia",
  "    preg: 'Está indicada la anticoagulación · ritmo y antigüedad de la fibrilación auricular · práctica deportiva de resistencia"),
 ('29 el cajon gana un control con id adentro', 'TC-1096',
  "    pas.className = 'ori-dato'; pas.textContent = f.dato;",
  "    pas.className = 'ori-dato'; pas.textContent = f.dato;\n      const _x = document.createElement('input'); _x.id = 'ori-mut-' + f.e.clave; td1.appendChild(_x);"),
 ('30 el pie del cajon cambia de palabras', 'TC-1096',
  "  pie.textContent = 'No constituye recomendación terapéutica. No forma parte del informe ni del PDF.';",
  "  pie.textContent = 'No constituye recomendacion terapeutica.';"),
]

def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo, 1), 1

def main():
    args = sys.argv[1:]
    solo = None
    if '--solo' in args:
        solo = set(int(x) for x in args[args.index('--solo') + 1].split(','))
    base = md5(IDX)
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

    orig = os.path.join(RAIZ, '.mut_l16_orig.html')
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
            m = re.search(r'RESULTADO: (\d+)/(\d+)', sal)
            ok, tot = (int(m.group(1)), int(m.group(2))) if m else (1, 1)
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
