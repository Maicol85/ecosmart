#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l25.py - barrido de MUTACIONES DIRIGIDAS del LOTE 25 (2026-12-06).

Cinco tareas con codigo, y las mutaciones atacan las cinco:
  TAREA 1 - las tablas de Simpson y del volumen de la AI en la columna de su vista.
  TAREA 2 - la herramienta Area sin tabla vacia de entrada.
  TAREA 3 - el tacho por fila del volumen de la AI, y el area del mismo trazo.
  TAREA 4 - la PmAD del visor calculada con la VCI, por el dueno del informe.
  TAREA 5 - a la app pasa el numero que el visor MUESTRA.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l25.py              # todas
  python3 scripts/_mut_l25.py --solo 1,2   # algunas
  python3 scripts/_mut_l25.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

# La distincion no necesita git: en el arbol PRINCIPAL `.git` es un DIRECTORIO y en un worktree
# es un ARCHIVO con una linea `gitdir:`. Falla CERRADO.
def _es_worktree(raiz):
    return os.path.isfile(os.path.join(raiz, '.git'))

if not _es_worktree(RAIZ) and '--anclas' not in sys.argv:
    sys.stderr.write(
        '\n  ABORTA: esto muta index.html y RAIZ es el ARBOL PRINCIPAL, no un worktree.\n'
        '  ' + RAIZ + '\n\n'
        '  Correlo asi:\n'
        '    git worktree add --detach /ruta/al/worktree <commit>\n'
        '    cd /ruta/al/worktree && python3 scripts/_mut_l25.py\n\n')
    sys.exit(2)

TOPE = int(os.environ.get('TOPE', '420'))

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo), 1

MUT = [
 # == TAREA 1 - las tablas en la columna de SU vista =========================================
 ('01 el dueno de la vista unica devuelve siempre null: la tabla nunca va a la columna', 'TC-1137',
  """    return (vs.length === 1) ? vs[0] : null;""",
  """    return null;"""),
 ('02 la mudanza no mueve el nodo al slot: queda al nivel del modal', 'TC-1137',
  """        if (n.parentElement !== slot) slot.appendChild(n);""",
  """        if (false) slot.appendChild(n);"""),
 # /!\ 03 y 04 REAPUNTADAS: el filtro SOLO corre con DOS vistas -con una, `unica` es verdadero y
 # la tabla entera va a la columna sin filtrar-, y la ventana del arnes mide 756 px. El caso que
 # tiene las dos vistas montadas es TC-1102, cuyas (A3) «cada vista tiene su propia fila» y (A4)
 # «ninguna nombra la ventana de la otra» son exactamente este invariante. Declaradas a TC-1137
 # sobrevivian sobre cobertura QUE YA EXISTE.
 ('03 la tabla del Simpson pierde el filtro por vista: cada columna muestra las DOS', 'TC-1102',
  """    try { if (!unica) html = _simpTablaHTML(pfx); } catch (e) { html = ''; }""",
  """    try { if (!unica) html = _simpTablaHTML(null); } catch (e) { html = ''; }"""),
 ('04 la del volumen de la AI toma la PRIMERA fila en vez de filtrar: el defecto 1c', 'TC-1102',
  """  if (soloPfx != null) filas = filas.filter(function (f) { return f && f.mono && f.pfx === soloPfx; });
  if (!filas.length) return '';""",
  """  if (soloPfx != null) filas = filas.filter(function (f) { return f && f.mono; }).slice(0, 1);
  if (!filas.length) return '';"""),
 ('05 DE MAS: el Area vuelve a mostrar el cuadro de ventana del Simpson', 'TC-257',
  """_SIMP_UNI_HERRS.simpson = 1;""",
  """_SIMP_UNI_HERRS.simpson = 1; _SIMP_UNI_HERRS.area = 1;"""),
 # /!\ 06 REAPUNTADA por el mismo motivo: esa rama corre cuando NO hay vista unica -con dos
 # vistas o con la columna escondida-, y TC-1137 usa UNA. TC-1102 monta las dos y ademas esconde
 # la columna en su bloque (C), que es el otro caso en que el nodo vuelve al nivel del modal.
 ('06 el respaldo del nivel del modal inserta al FINAL y no antes del pie', 'TC-1102',
  """    if (modal && pie && pie.parentElement === modal && n.parentElement !== modal)""",
  """    if (modal && false && n.parentElement !== modal)"""),
 # == TAREA 2 - el Area sin tabla vacia ======================================================
 ('07 la fila del area se emite sin medir: vuelven las CUATRO vacias', 'TC-1138',
  """      if (v2 == null) return;""",
  """      if (false) return;"""),
 # /!\ 08 REESCRITA: era EQUIVALENTE. El armador hace `_cir = calc ? (f[9] || null) : f[3]` y
 # despues `_medCircEstado(_cir, ...)`, que consulta el par en la app: con 'area.fac' -que no
 # esta en ningun mapa- devuelve null y el circulo NO se dibuja, asi que la mutacion no cambiaba
 # nada observable. Con 'area.ai', que SI tiene par (ai_area), el FAC gana un circulo que
 # FUNCIONA, que es justo el defecto que (C3) protege: la app lo calcula sola.
 ('08 DE MAS: la fila del FAC gana el circulo de un par REAL', 'TC-1138',
  """    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada']);""",
  """    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada', null, 'area.ai']);"""),
 ('09 los sub-botones de estructura del Area se retiran', 'TC-1138',
  """        f3 += _medSideBtn(_V.pfx + 'cine-est-area-' + S.m, S.rot, _medAreaEst === S.m,""",
  """        f3 += ''; if (0) _medSideBtn(_V.pfx + 'cine-est-area-' + S.m, S.rot, _medAreaEst === S.m,"""),
 ('10 la fila del area pierde su clave de circulo', 'TC-1138',
  """                'cm\u00b2', null, false, null, null, 'medida', null, 'area.' + S.m]);""",
  """                'cm\u00b2', null, false, null, null, 'medida']);"""),
 # == TAREA 3 - el tacho por fila y el area del mismo trazo ==================================
 ('11 el oyente del tacho no llama al borrado', 'TC-1139',
  """      if (t.hasAttribute('data-aiv-borrar')) { medAivBorrarFila(t.getAttribute('data-aiv-borrar')); return; }""",
  """      if (t.hasAttribute('data-aiv-borrar')) { return; }"""),
 ('12 DE MAS: el tacho se dibuja TAMBIEN en la fila del biplano', 'TC-1139',
  """    const tacho = f.mono""",
  """    const tacho = true"""),
 ('13 el borrado NO pregunta: borra directo', 'TC-1139',
  """      if (typeof preguntaProp === 'function')
        ok = await preguntaProp('\u00bfBorrar la medida de la ' + W.rot + '?', lineas,""",
  """      if (false)
        ok = await preguntaProp('\u00bfBorrar la medida de la ' + W.rot + '?', lineas,"""),
 ('14 el area del trazo se reimplementa en vez de delegar en el dueno del area', 'TC-1139',
  """  const a = _medAreaCm2(t.pts, { mmPorPx: mm, mmPorPxY: mm });""",
  """  let a = 0; for (let i = 0; i < t.pts.length - 1; i++) { a += Math.abs(t.pts[i].x * t.pts[i+1].y - t.pts[i+1].x * t.pts[i].y); } a = a / 2 * mm * mm / 100;"""),
 ('15 DE MAS: el area del trazo escribe el campo del informe sola', 'TC-1139',
  """function _aivAreaDeA4C() {""",
  """function _aivAreaDeA4C() { try { const _u = _aivUbicar('a4c'); const _a = _u ? _aivAreaCm2(_u.t) : null; if (_a != null) { const _e = document.getElementById('ai_area'); if (_e) { _e.value = _a.toFixed(2); _e.dispatchEvent(new Event('input', { bubbles: true })); } } } catch (x) {}"""),
 # == TAREA 4 - la PmAD del visor por el dueno del informe ===================================
 ('16 el visor IGNORA la PmAD del formulario y siempre la estima', 'TC-1140',
  """    if (dApp != null && isFinite(dApp)) { R.padPsap = Number(dApp); R.padPsapFuente = 'app'; }""",
  """    if (false) { R.padPsap = Number(dApp); R.padPsapFuente = 'app'; }"""),
 ('17 sin insumos la PmAD cae a 10, como la PVC de fabrica que se retiro', 'TC-1140',
  """  R.psap = (R.gradIt != null && R.padPsap != null && R.padPsap > 0) ? (R.gradIt + R.padPsap) : null;""",
  """  if (R.padPsap == null) { R.padPsap = 10; R.padPsapFuente = 'visor'; }
  R.psap = (R.gradIt != null && R.padPsap != null && R.padPsap > 0) ? (R.gradIt + R.padPsap) : null;"""),
 ('18 la PSAP se calcula con 10 fijo y no con la PmAD', 'TC-1140',
  """  R.psap = (R.gradIt != null && R.padPsap != null && R.padPsap > 0) ? (R.gradIt + R.padPsap) : null;
""",
  """  R.psap = (R.gradIt != null) ? (R.gradIt + 10) : null;
"""),
 ('19 la fila no marca PROVISORIA la PmAD que calculo el visor', 'TC-1140',
  """      L('PSAP (PmAD ' + D.padPsap + (D.padPsapFuente === 'visor' ? ' provisoria' : '') + ')',""",
  """      L('PSAP (PmAD ' + D.padPsap + ')',"""),
 ('20 la meta del guardado publica el campo tri.pvc muerto en vez de la PmAD', 'TC-250',
  """    if (_D && _D.padPsap != null) { m.pmad = _D.padPsap; m.pmadFuente = _D.padPsapFuente; }""",
  """    if (_D) { m.pvc = 10; }"""),
 ('21 el visor reimplementa la estimacion en vez de llamar al dueno del informe', 'TC-1140',
  """      const e = pmadEstimar(T.vciDiam, T.vciCol);""",
  """      const e = { pmad: (T.vciDiam != null && T.vciDiam > 21) ? 12 : 5 };"""),
 # == TAREA 5 - a la app pasa el numero que el visor MUESTRA =================================
 ('22 los decimales fijos pierden las filas de area: el circulo compara 18.4 contra 18.40', 'TC-1122',
  """const _MED_DEC_FIJOS = Object.freeze({ 'area.': 2, 'aiv.': 1 });""",
  """const _MED_DEC_FIJOS = Object.freeze({ 'aiv.': 1 });"""),
 ('23 el escritor vuelve a toFixed(1) fijo: el THP en ms recibe 210.0', 'TC-1121',
  """    el.value = Number(v).toFixed((dec == null) ? 1 : dec);""",
  """    el.value = Number(v).toFixed(1);"""),
 ('24 el circulo compara SIN redondear: el TAP de 160 queda rojo', 'TC-1141',
  """    const p = Math.pow(10, _d); return Math.round(Number(x) * p) / p; };""",
  """    return Number(x); };"""),
 ('25 la Onda E vuelve a CERO decimales y el campo deja de coincidir', 'TC-1141',
  """    L('Onda E',     n(M.ondaE, 1),        'cm/s', 'mit.ondaE', true);""",
  """    L('Onda E',     n(M.ondaE, 0),        'cm/s', 'mit.ondaE', true);"""),
 ('26 el dueno de los decimales devuelve siempre 1 y deja de derivar de la fila', 'TC-1141',
  """  /* Sin fila que consultar se mantiene lo de siempre: un decimal. */
  return 1;
}""",
  """  return 1;
}
function _medDecDeMuerta() { return 1;
}"""),
]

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

    orig = os.path.join(RAIZ, '.mut_l25_orig.html')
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
            # /!\ TOPE POR MUTACION, la leccion que la tanda EQ pago con hora y media clavada en
            # su lote 18: un `await` sobre una promesa que solo un clic resuelve NO pone el caso
            # en rojo, CUELGA la corrida -- y un `node` que no imprime nada es indistinguible de
            # uno lento. Sin tope, una sola mutacion deja el barrido parado para siempre.
            try:
                r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                                   cwd=RAIZ, capture_output=True, text=True, timeout=TOPE)
                sal = (r.stdout or '') + (r.stderr or '')
            except subprocess.TimeoutExpired as to:
                sal = ((to.stdout or b'').decode('utf-8', 'replace') if isinstance(to.stdout, bytes) else (to.stdout or '')) \
                    + '\n  /!\\ CORTADA POR TIEMPO a los %ds\n' % TOPE
            shutil.copy2(orig, IDX)
            subprocess.run(['pkill', '-f', 'remote-debugging-port'], capture_output=True)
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
        subprocess.run(['pkill', '-f', 'remote-debugging-port'], capture_output=True)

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
