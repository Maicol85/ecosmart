#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_lote14.py - barrido de MUTACIONES DIRIGIDAS del lote 14 (2026-11-28).

Cuatro tareas, y las mutaciones atacan las cuatro:
  TAREA 1 - el flujo del Strain VI: el cineloop abierto, los botones neutros, la lista filtrada,
            el contorno por cuadro y las tres salidas de correccion.
  TAREA 2 - la calibracion: el aviso arriba, el salto a la herramienta de calibrar y la vuelta.
  TAREA 3 - UN solo «Guardar en biblioteca» y UN solo «Limpiar» para los dos cajones.
  TAREA 4 - una linea de instruccion por paso, con el detalle en el globo.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_lote14.py              # todas
  python3 scripts/_mut_lote14.py --solo 1,2   # algunas
  python3 scripts/_mut_lote14.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA: si el
suite no arranca, stdout queda vacio y TODAS saldrian «sobrevivio», indistinguible de «no hay
cobertura». LAS ANCLAS SE VERIFICAN ANTES DE CORRER.

LAS QUE NO REVIERTEN NADA LA APLICAN DE MAS: existen porque las condiciones que las matan son
CONTROLES NEGATIVOS, y un control negativo que ninguna mutacion puede romper no prueba nada.

MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) - el texto viejo tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # == TAREA 1 ==
 ('01 el cineloop abierto deja de contar: vuelve a pedirse la lista', 'TC-1085',
  "  _strain = { vista:null, loopListo:_strainLoopAbiertoOK(), fase:'d',",
  "  _strain = { vista:null, loopListo:false, fase:'d',"),
 ('02 DE MAS: una imagen fija abierta tambien cuenta como cineloop elegido', 'TC-1085',
  "    return !!(L && (L.cuadros | 0) > 1);",
  "    return !!L;"),
 ('03 los botones de ventana vuelven a nacer en btn-primary', 'TC-1085',
  "      return '<button type=\"button\" class=\"btn btn-ghost\" ' +\n        'data-str-vista=\"' + V.k + '\" title=\"' + E(V.rot) + '\" ' +",
  "      return '<button type=\"button\" class=\"btn ' + (hecha ? 'btn-ghost' : 'btn-primary') + '\" ' +\n        'data-str-vista=\"' + V.k + '\" title=\"' + E(V.rot) + '\" ' +"),
 ('04 la lista vuelve a dejar pasar los cuadros sueltos y las tablas', 'TC-1085',
  "    if (typeof _vEsFija === 'function' && _vEsFija(r)) return;   // TAREA 1c",
  "    if (r && r.tipo === 'fija') return;   // TAREA 1c"),
 ('05 la lista vuelve a dejar pasar una imagen fija ABIERTA en el visor', 'TC-1085',
  "    if ((L.cuadros | 0) <= 1) return;        // una imagen fija abierta no es un cineloop",
  "    void L;"),
 ('06 el contorno vuelve a dibujarse en cualquier cuadro', 'TC-1085',
  "      if (_ambas || _medTrazoAqui(_strain.pares.d)) dibujarTr(_strain.pares.d, COL.d, 'Diástole');\n      if (_ambas || _medTrazoAqui(_strain.pares.s)) dibujarTr(_strain.pares.s, COL.s, 'Sístole');",
  "      dibujarTr(_strain.pares.d, COL.d, 'Diástole');\n      dibujarTr(_strain.pares.s, COL.s, 'Sístole');"),
 ('07 DE MAS: el filtro por cuadro se aplica tambien con el par completo', 'TC-1085',
  "      const _ambas = !!(_strain.pares.d && _strain.pares.s);",
  "      const _ambas = false;"),
 ('08 el trazado del strain deja de guardar su cuadro', 'TC-1085',
  "    loop: _cineDatos ? (_cineDatos.i | 0) : null,\n    cuadro: _cineDatos ? (_cineDatos.cuadro | 0) : null\n  };",
  "    loop: null, cuadro: null\n  };"),
 ('09 «Quitar esta vista» se lleva TODAS las ventanas', 'TC-1085',
  "    P.d = null; P.s = null;\n    /* Si la que se quita es la que se estaba trazando",
  "    Object.keys(_strain.vistas).forEach(function (kk) { _strain.vistas[kk].d = null; _strain.vistas[kk].s = null; });\n    /* Si la que se quita es la que se estaba trazando"),
 ('10 «Empezar de nuevo» vuelve a ser el reseteo COMPLETO', 'TC-1085',
  "  _on(sxr, medStrainEmpezarDeNuevo);",
  "  _on(sxr, medStrainReiniciar);"),
 ('11 «Rehacer este trazado» se lleva tambien el par confirmado', 'TC-1085',
  "  _strain.pendiente = null;\n  _strain.pts3 = []; _strain.ctrl = []; _strain.arrastrando = null;\n  _medPintar(); _medEstado();\n}\nwindow.medStrainRehacerTrazado",
  "  _strain.pendiente = null; _strain.pares.d = null; _strain.pares.s = null;\n  _strain.pts3 = []; _strain.ctrl = []; _strain.arrastrando = null;\n  _medPintar(); _medEstado();\n}\nwindow.medStrainRehacerTrazado"),
 ('12 la lista deja de ofrecer «Volver al trazado»', 'TC-1085',
  "    const _hayVuelta = !!(_strain.vista || listas0.length ||\n                          _strain.sinVista.d || _strain.sinVista.s);",
  "    const _hayVuelta = false;"),
 ('13 el paso de trazado deja de ofrecer «Elegir otro cineloop»', 'TC-1085',
  "  const otro = b('cine-str-otro', 'btn-ghost', '\\u2039 Elegir otro cineloop', 'margin-left:6px;');",
  "  const otro = '';"),

 # == TAREA 2 ==
 ('14 el aviso de arriba no se muestra nunca', 'TC-1086',
  "  const txt = F ? (F.corto || '') : '';",
  "  const txt = '';"),
 ('15 el aviso se esconde justo mientras se calibra', 'TC-1086',
  "  el.textContent = txt ? '\u26a0\ufe0f ' + txt : '';\n  el.style.display = txt ? '' : 'none';",
  "  const _cal = _medCalibrando || _medCalibrandoVel;\n  el.textContent = (txt && !_cal) ? '\u26a0\ufe0f ' + txt : '';\n  el.style.display = (txt && !_cal) ? '' : 'none';"),
 ('16 tocar la imagen ya no pasa a calibrar: la puerta del arrastre se va', 'TC-1086',
  "  const _pPuerta = _medPuntoCanvas(ev);\n  if (_medCalPuerta(_medHerr, _pPuerta)) return;",
  "  void ev;"),
 ('17 calibrada la escala, no se vuelve a la herramienta elegida', 'TC-1086',
  "function _medCalVolver() {\n  const h = _medHerrVolver;",
  "function _medCalVolver() {\n  const h = null;\n  void _medHerrVolver;"),
 ('18 DE MAS: la puerta se abre tambien dentro de un trazo Doppler, donde calibrar no sirve', 'TC-1086',
  "        if (rr && !_dcmImgRegionMedible(rr)) return false;",
  "        void rr;"),
 ('19 DE MAS: la puerta de velocidad ignora al dueno unico y se abre sobre una imagen 2D', 'TC-1086',
  "    if (F.accion === 'vel' && typeof _medEscalaVelFalta === 'function' && !_medEscalaVelFalta())\n      return false;",
  "    void 0;"),
 ('20 DE MAS: el aviso nombra una guia y su folio', 'TC-1086',
  "      corto: 'Antes de medir, calibrá la escala: trazá una distancia conocida y escribí sus milímetros.',",
  "      corto: 'Antes de medir, calibrá la escala (ASE 2015, Tabla 4, folio 12).',"),
 # ** REAPUNTADA: la primera version insertaba accion '2d' ANTES de corto, y el literal ya
 # trae accion null mas abajo -- en JS la ULTIMA clave repetida gana, asi que era EQUIVALENTE y
 # sobrevivio sin probar nada. Hoy cambia el valor que de verdad se lee.
 ('21 el eje del tiempo pasa a ofrecer una calibracion que no existe', 'TC-1086',
  "               'Se mide sobre un Doppler espectral o un modo M del ecógrafo, que sí la traen.'],\n        accion: null",
  "               'Se mide sobre un Doppler espectral o un modo M del ecógrafo, que sí la traen.'],\n        accion: '2d'"),

 # == TAREA 3 ==
 ('22 vuelven los DOS «Guardar» y los DOS «Limpiar», uno por cajon', 'TC-1087',
  "  if (!_medBotonesEnDop()) h += _medAccionesHTML('d2', null, F.length);",
  "  h += _medAccionesHTML('d2', null, F.length);"),
 ('22b con el Doppler escondido NO se emite ninguna fila: ni ahi ni en el 2D', 'TC-1087',
  "  if (!_medBotonesEnDop()) h += _medAccionesHTML('d2', null, F.length);",
  "  if (false) h += _medAccionesHTML('d2', null, F.length);"),
 ('23 el gesto unico guarda SOLO la ficha Doppler: la tabla 2D se pierde', 'TC-1087',
  "  try { if (_d2HayValores()) { algo = true; await d2GuardarBiblioteca(); } } catch (e) {}",
  "  void 0;"),
 ('24 el gesto unico guarda SOLO la ficha 2D: la tabla Doppler se pierde', 'TC-1087',
  "  try { if (_dopHayValores()) { algo = true; await dopGuardarBiblioteca(); } } catch (e) {}",
  "  void 0;"),
 ('25 «Limpiar» borra un solo cajon', 'TC-1087',
  "      try { _dopLimpiar(); } catch (e) {}\n      try { _d2Limpiar(); } catch (e) {}",
  "      try { _dopLimpiar(); } catch (e) {}"),
 ('26 «Limpiar» deja de preguntar y borra de una', 'TC-1087',
  "  return preguntaProp('¿Borrar todo lo medido en esta imagen?',",
  "  if (1) { try { _dopLimpiar(); } catch (e) {} try { _d2Limpiar(); } catch (e) {} return; }\n  return preguntaProp('¿Borrar todo lo medido en esta imagen?',"),
 ('27 DE MAS: el globo deja de deduplicar y repite las notas de los dos cajones', 'TC-1087',
  "    if (!k || vistos[k]) return;\n    vistos[k] = 1; out.push(k);",
  "    if (!k) return;\n    vistos[k] = 1; out.push(k);"),
 ('28 el globo vuelve a decir que estas mediciones NO se guardan', 'TC-1087',
  "  const d = [_D2_DISC_BASE, 'Estos valores no son campos del informe y no viajan con el estudio: ' +",
  "  const d = [_D2_DISC_BASE, 'Estas mediciones NO se guardan: viven sólo mientras la pestaña está abierta. ' +"),
 ('29 la confirmacion deja de nombrar lo que se borra', 'TC-1087',
  "    ['Se borra ' + q.join(', ') + '.',",
  "    ['Se borra todo.',"),

 # == TAREA 4 ==
 ('30 el panel del Strain VI vuelve a imprimir los dos recuadros del momento del ciclo', 'TC-1088',
  "      _medInfoBoton('str-metodo', 'Strain del VI — notas de método', _STR_NOTAS) + '<br>' +",
  "      '<div>Momento correcto para diastole: inicio del QRS, mayor volumen.</div>' +"),
 ('31 el globo del Strain VI se queda sin el momento del ciclo', 'TC-1088',
  "  'Momento correcto para la diástole: buscá el inicio del QRS en el ECG, o cuando la válvula '",
  "  'Trazá en diástole. '"),
 ('32 el globo del Strain VI se queda sin la advertencia del orden', 'TC-1088',
  "  'El orden del trazado importa: los rótulos de pared suponen que se marcó de un anillo mitral, '",
  "  'Se traza de un anillo al otro. '"),
 ('33 DE MAS: el descargo del Strain VI tambien se va al globo y deja de verse', 'TC-1088',
  "      _STR_DISCLAIMER +\n      '</div>';",
  "      '</div>';"),
 ('34 el LARS vuelve a imprimir su guia del ciclo en la columna', 'TC-1088',
  "      '<b>📍 ' + P.tit + '</b>' +\n      '<div style=\"font-size:10px;color:var(--text2);margin-top:3px;\">' +\n        'Mantené apretado y recorré la pared; al soltar se cierra solo. ' +",
  "      '<b>📍 ' + P.tit + '</b><div>Buscá el <b>inicio del QRS</b> en el ECG.</div>' +\n      '<div style=\"font-size:10px;color:var(--text2);margin-top:3px;\">' +\n        'Mantené apretado y recorré la pared; al soltar se cierra solo. ' +"),
 ('35 el globo del LARS se queda sin las guias del ciclo que la columna dejo de imprimir', 'TC-1088',
  "  'Momento de la AI mínima: el inicio del QRS en el electrocardiograma, o cuando la aurícula '",
  "  'La AI mínima se busca a ojo. '"),
 ('36 el strain del VD vuelve a imprimir su guia del ciclo en la columna', 'TC-1088',
  "        'Mantené apretado y recorré la pared libre, del anillo tricuspídeo lateral al ápex. ' +",
  "        'Buscá el <b>inicio del QRS</b> en el ECG. Mantené apretado y recorré la pared libre. ' +"),
 ('37 DE MAS: el aviso de no incluir el septo tambien se va al globo', 'TC-1088',
  "    'del VD</b>. <b style=\"color:#fbbf24;\">No incluyas el septo interventricular.</b> ' +",
  "    'del VD</b>. ' +"),
 ('38 el globo del VD se queda sin la guia del ciclo', 'TC-1088',
  "  'Momento de la diástole: el inicio del QRS en el electrocardiograma, o cuando el VD se ve más '",
  "  'La diástole se busca a ojo. '"),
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

    orig = os.path.join(RAIZ, '.mut_bib1_orig.html')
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
