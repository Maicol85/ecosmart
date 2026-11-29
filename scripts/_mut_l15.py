#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l15.py - barrido de MUTACIONES DIRIGIDAS del lote 15 (2026-11-29).

Cuatro tareas, y las mutaciones atacan las cuatro:
  TAREA 1 - la Fallot reparada se despierta solo con sus campos propios, y el rotulo arriba.
  TAREA 2 - el boton de pantalla completa visible, el modo solo video y la franja en su renglon.
  TAREA 3 - el punto de montaje unico de las capas del visor y la guarda de Escape.
  TAREA 4 - el cuadradito de orientacion, su cajon y su regla de activacion.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l15.py              # todas
  python3 scripts/_mut_l15.py --solo 1,2   # algunas
  python3 scripts/_mut_l15.py --anclas     # SOLO verifica que las anclas emparejen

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
 # ══ TAREA 1 ══
 ('01 la compuerta vuelve al gradiente CALCULADO: la Vmax pulmonar despierta Fallot', 'TC-1089',
  "  const hayDato = !!(civ === 'si' || civG != null || func || gradProp != null ||",
  "  const hayDato = !!(civ === 'si' || civG != null || func || gradT != null ||"),
 ('02 la caida de la capacidad de ejercicio deja de despertarla', 'TC-1089',
  "                     ejerc === 'si' || ejerc === 'no' ||\n",
  ""),
 ('03 DE MAS: la IP de Valvulas vuelve a despertarla', 'TC-1089',
  "                     ep === 'si' || sint === 'si' || sint === 'no' ||",
  "                     ep === 'si' || sint === 'si' || sint === 'no' || ip ||"),
 ('04 DE MAS: el espejo del Ø TSVD despierta la seccion', 'TC-1089',
  "                     vtdvdi != null || vtsvdi != null);",
  "                     vtdvdi != null || vtsvdi != null || _tdfNv('tsvd_diametro') != null);"),
 ('05 el rotulo de la conclusion vuelve a quedar a la altura del texto', 'TC-1089',
  "  #sacc-cc-tdf .tdf-concl-row { flex-direction:column; align-items:stretch; gap:3px; }",
  "  #sacc-cc-tdf .tdf-concl-row { gap:3px; }"),
 ('06 el valor de la conclusion vuelve a alinearse a la derecha', 'TC-1089',
  "  #sacc-cc-tdf .tdf-concl-row > .calc-val { text-align:left; line-height:1.45; }",
  "  #sacc-cc-tdf .tdf-concl-row > .calc-val { line-height:1.45; }"),

 # ══ TAREA 2 ══
 ('07 cineFsSync vuelve a borrar el span del boton con su innerHTML', 'TC-1090',
  "    _cineIcoFs(b, on ? 'contraer' : 'expandir');",
  "    b.innerHTML = on ? '&#9986;' : '&#9974;';"),
 ('08 el boton de pantalla completa pierde su clase de color propio', 'TC-1090',
  "                ibtn('cine-fs', '', 'Pantalla completa', 'cine-b-fs') +",
  "                ibtn('cine-fs', '', 'Pantalla completa', '') +"),
 ('09 el fondo del boton vuelve al negro de sus hermanos', 'TC-1090',
  "    background: rgba(27,86,184,.94); border-color: rgba(255,255,255,.92); color: #fff;",
  "    background: rgba(0,0,0,.6); border-color: rgba(255,255,255,.38); color: #fff;"),
 ('10 el boton del modo solo video deja de emitirse', 'TC-1090',
  "                ibtn('cine-solo', '', 'Solo el video, a pantalla entera', 'cine-b-solo') +",
  "                '' +"),
 ('11 el modo solo video deja el canvas de medicion a la vista', 'TC-1090',
  "  [data-cine-solo] [id$=\"cine-med\"],",
  "  [data-cine-solo] [id$=\"cine-med-NO\"],"),
 ('12 el modo solo video deja los racimos de botoncitos a la vista', 'TC-1090',
  "  [data-cine-solo] .cine-imgbtns,",
  "  [data-cine-solo] .cine-imgbtns-NO,"),
 ('13 salir del modo NO devuelve el envoltorio de la imagen a su lugar', 'TC-1090',
  "  try { S.padre.insertBefore(S.env, S.sig || null); } catch (e) {",
  "  try { void S.padre; } catch (e) {"),
 ('14 DE MAS: salir del modo tambien reinicia la medicion', 'TC-1090',
  "  try { _vCon(S.V, function () { _cineRecorteAplicar(S.V); }); } catch (e) {}",
  "  try { _vCon(S.V, function () { medReset(); _cineRecorteAplicar(S.V); }); } catch (e) {}"),
 ('15 la fila de reproducir vuelve a flotar sobre la imagen', 'TC-1090',
  "    position: relative; z-index: 6; margin: 0; padding: 4px 8px;\n    background: rgba(8,10,14,.92); border-radius: 8px;",
  "    position: absolute; left: 0; right: 0; bottom: 0; z-index: 6; margin: 0; padding: 4px 8px;\n    background: rgba(8,10,14,.92);"),
 ('16 el contador pierde su color claro en pantalla completa', 'TC-1090',
  "  #cine-ov.cine-fs [id$=\"cine-num\"] { color: #eaf0ff; }",
  "  #cine-ov.cine-fs [id$=\"cine-num\"] { color: #2b3242; }"),
 ('17 el color de siempre del contador deja de aplicarse en tamanio Normal', 'TC-1090',
  "  #cine-ov [id$=\"cine-num\"] { color: var(--text2); }",
  "  #cine-ov [id$=\"cine-num-NO\"] { color: var(--text2); }"),
 ('18 sin API, el boton de pantalla completa deja de caer al tamanio grande', 'TC-1090',
  "    else cineMaxToggle();\n  } catch (e) { try { cineMaxToggle(); } catch (e2) {} }",
  "    else return;\n  } catch (e) { return; }"),

 ('40 cerrar el visor deja la capa del modo solo video en pantalla', 'TC-1090',
  "  try { if (typeof cineSoloActivo === 'function' && cineSoloActivo()) cineSoloSalir(); } catch (e) {}\n  /* Las DOS vistas se detienen, cada una en su contexto. */",
  "  /* Las DOS vistas se detienen, cada una en su contexto. */"),

 # ══ TAREA 3 ══
 ('19 el destino vuelve a ser SIEMPRE el body', 'TC-1091',
  "    if (fs && fs.appendChild) return fs;",
  "    if (false) return fs;"),
 ('20 la pregunta propia vuelve a montarse en el body', 'TC-1091',
  "      _cineCapaMontar(ov);\n      try { bNo.focus(); } catch (e) {}",
  "      document.body.appendChild(ov);\n      try { bNo.focus(); } catch (e) {}"),
 ('21 el globo ⓘ del panel de medicion vuelve al body', 'TC-1091',
  "  fila.appendChild(ok); caja.appendChild(fila);\n  ov.appendChild(caja); _cineCapaMontar(ov);",
  "  fila.appendChild(ok); caja.appendChild(fila);\n  ov.appendChild(caja); document.body.appendChild(ov);"),
 ('22 las capas dejan de reubicarse al cambiar la pantalla completa', 'TC-1091',
  "  try { _cineCapasReubicar(); } catch (e) {}",
  "  try { void 0; } catch (e) {}"),
 # /!\ LA 23 MUERE CONTRA LA SONDA Y NO CONTRA EL CASO, y esta medido: en el arnes del suite el
#     `activeElement` SOBREVIVE a la mudanza del nodo, asi que la reposicion del foco no se puede
#     observar desde ahi -el caso pasa igual-. En Playwright, mover el contenedor de un campo
#     enfocado deja `activeElement` en BODY, y con esta mutacion aplicada
#     `scripts/_probe_l15_t3.mjs` publica `focoRepuesto: false` contra el `true` del arbol sano.
#     Se declara en PENDIENTES; la cobertura existe, en la sonda.
 ('23 la reubicacion deja de reponer el foco', 'TC-1091',
  "  if (n && foco && foco !== document.body && destino.contains(foco)) {\n    try { foco.focus(); } catch (e) {}\n  }",
  "  void foco;"),
 ('24 la guarda de Escape vuelve a mirar SOLO los hijos del body', 'TC-1091',
  "    const hijos = Array.prototype.slice.call(document.body.children)\n      .concat(Array.prototype.slice.call(document.querySelectorAll('[data-cine-capa]')));",
  "    const hijos = Array.prototype.slice.call(document.body.children);"),
 ('25 la capa deja de llevar su marca propia', 'TC-1091',
  "  try { ov.setAttribute('data-cine-capa', '1'); } catch (e) {}",
  "  try { void ov; } catch (e) {}"),

 # ══ TAREA 4 ══
 ('26 el cuadradito vuelve a ocupar flujo y mueve la fila de acciones', 'TC-1092',
  "    position: absolute; left: 50%; top: 100%; transform: translateX(-50%);\n    width: 12px; height: 12px;",
  "    position: static; margin-left: 6px;\n    width: 12px; height: 12px;"),
 ('27 el cuadradito existe aunque no haya una sola fila', 'TC-1092',
  "  if (!n) {\n    b.hidden = true;",
  "  if (!n) {\n    b.hidden = false;"),
 ('28 el cuadradito deja de decir cuantas filas tiene', 'TC-1092',
  "  const t = 'Orientación según hallazgos — ' + n + (n === 1 ? ' hallazgo' : ' hallazgos');",
  "  const t = 'Orientación según hallazgos';"),
 ('29 el area tactil del cuadradito baja de 26 px', 'TC-1092',
  "    width: 26px; height: 26px; transform: translate(-50%, -50%); }",
  "    width: 12px; height: 12px; transform: translate(-50%, -50%); }"),
 ('30 DE MAS: la IP leve activa una fila PROPIA', 'TC-1092',
  "function oriFilas() {\n  const out = [];",
  "function oriFilas() {\n  const out = [];\n  try { if (/leve/i.test(String(sv('ip_grado') || '')))\n    out.push({ e: { grupo: 'Válvulas — causas de la lesión', clave: 'ip', hall: 'Insuficiencia pulmonar',\n      causas: 'x', preg: 'x', eco: 'x', f: 'zoghbi' }, dato: 'insuficiencia pulmonar leve' }); } catch (e) {}"),
 ('31 DE MAS: la diastolica incompleta vuelve a activar su fila', 'TC-1092',
  "        return ACT[k] || null;",
  "        return ACT[k] || k;"),
 ('32 el cajon vuelve a ser modal y se come el teclado del informe', 'TC-1092',
  "  cj.setAttribute('aria-label', 'Orientación según hallazgos');\n  cj.className = 'ori-abierto';",
  "  cj.setAttribute('aria-label', 'Orientación según hallazgos');\n  cj.setAttribute('aria-modal', 'true');\n  cj.className = 'ori-abierto';"),
 ('33 el pie fijo del cajon desaparece', 'TC-1092',
  "  pie.textContent = 'No constituye recomendación terapéutica. No forma parte del informe ni del PDF.';",
  "  pie.textContent = '';"),
 ('34 el ⓘ de cada fila deja de emitirse', 'TC-1092',
  "      td1.appendChild(bi);\n      tr.appendChild(td1);",
  "      void bi;\n      tr.appendChild(td1);"),
 ('35 el globo de la fila vuelve a devolver una cadena y no un nodo', 'TC-1092',
  "  if (!c) { p('Sin fuente registrada para esta fila.', 'margin:0;'); return box; }",
  "  if (!c) { p('Sin fuente registrada para esta fila.', 'margin:0;'); return box; }\n  return 'cadena';"),
 ('36 el cajon pierde una de sus cuatro columnas', 'TC-1092',
  "    ['Hallazgo', 'Causas a considerar', 'Qué preguntar o buscar', 'Qué aporta el eco'].forEach(function (h) {",
  "    ['Hallazgo', 'Causas a considerar', 'Qué preguntar o buscar'].forEach(function (h) {"),
 ('37 DE MAS: el cajon publica la conducta de cada fila', 'TC-1092',
  "  pie.className = 'ori-pie';",
  "  pie.className = 'ori-pie';\n  cuerpo.setAttribute('data-x', 'Clase I: tratamiento indicado');\n  const _x = document.createElement('p'); _x.textContent = 'Clase I - tratamiento indicado.'; cj.appendChild(_x);"),
 ('38 oriSync sale del registro de espejos vivos', 'TC-1092',
  "  return ['ccPuertaSync', 'oriSync',",
  "  return ['ccPuertaSync',"),
 ('39 la masa del VI deja de tener un dueño unico', 'TC-1092',
  "  const m = 0.8 * (1.04 * ((d / 10 + s / 10 + p / 10) ** 3 - (d / 10) ** 3)) + 0.6;",
  "  const m = 0.9 * (1.04 * ((d / 10 + s / 10 + p / 10) ** 3 - (d / 10) ** 3)) + 0.6;"),
 # Las dos que cierran lo que la banda destapo: una por cada arreglo de producto.
 ('41 oriSync vuelve a ser el PRIMERO del embudo, delante de ccPuertaSync', 'TC-700',
  "  return ['ccPuertaSync', 'oriSync',",
  "  return ['oriSync', 'ccPuertaSync',"),
 ('42 el resultado de la diastolica vuelve a sobrevivir a Nuevo estudio', 'TC-1092',
  "  try { window._diastResult = null; } catch (e) {}",
  "  try { void 0; } catch (e) {}"),
]

def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo), 1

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
