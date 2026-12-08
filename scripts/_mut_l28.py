#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l28.py - barrido de MUTACIONES DIRIGIDAS del LOTE 28 (2026-12-08).

Las tablas del visor, parejas entre herramientas. Las mutaciones atacan las nueve tareas con
codigo:
  TAREA 2  - cada tabla vive solo en su boton.
  TAREA 3  - el colapso de la VCI se muda a la tabla de la VCI.
  TAREA 4  - la fila unica tambien en la herramienta Area.
  TAREA 5  - un boton con una sola medida posible queda armado al tocarlo.
  TAREA 6  - una sola ✕ por fila en todo el visor.
  TAREA 7  - el FAC del VD, calculado y solo con las dos areas.
  TAREA 9  - la letra chica de las auriculas, solo en sus dos filas.
  TAREA 10 - la tabla del Simpson dice que vive con el estudio.
  TAREA 11 - la velocidad de aliasing no se mide.
  TAREA 12 - el aviso de la AD en una vista A2C.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l28.py              # todas
  python3 scripts/_mut_l28.py --solo 1,2   # algunas
  python3 scripts/_mut_l28.py --anclas     # SOLO verifica que las anclas emparejen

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
        '    cd /ruta/al/worktree && python3 scripts/_mut_l28.py\n\n')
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
 # == TAREA 2 - CADA TABLA VIVE SOLO EN SU BOTON =============================================
 ('01 vuelve el respaldo por VALORES del cajon Doppler: el defecto 1 del medico', 'TC-1151',
  """function _dopVisible() {
  if (!_dopHayVisor()) return false;
  return _dopGrupoAbiertoEnAlguna();
}""",
  """function _dopVisible() {
  if (!_dopHayVisor()) return false;
  if (_dopGrupoAbiertoEnAlguna()) return true;
  try { return (typeof _dopHayValores === 'function') ? _dopHayValores() : false; } catch (e) { return false; }
}"""),
 ('02 vuelve el respaldo por VALORES del cajon 2D: los defectos 2 y 4', 'TC-1151',
  """function _d2Visible() {
  if (typeof _dopHayVisor !== 'function' || !_dopHayVisor()) return false;
  return _d2HerrEnAlguna();
}""",
  """function _d2Visible() {
  if (typeof _dopHayVisor !== 'function' || !_dopHayVisor()) return false;
  if (_d2HerrEnAlguna()) return true;
  try { return _d2HayValores(); } catch (e) { return false; }
}"""),
 ('03 DE MAS: el cajon 2D se esconde tambien con Distancia activa', 'TC-1151',
  """function _d2Visible() {
  if (typeof _dopHayVisor !== 'function' || !_dopHayVisor()) return false;
  return _d2HerrEnAlguna();
}""",
  """function _d2Visible() {
  if (typeof _dopHayVisor !== 'function' || !_dopHayVisor()) return false;
  return false;
}"""),
 ('04 la pregunta pasa a ser por la vista ACTIVA y no por alguna', 'TC-1151',
  """function _d2HerrEnAlguna() {
  try {
    if (typeof _vTodas === 'function') return _vTodas().some(V => V && V.medHerr === 'dist');""",
  """function _d2HerrEnAlguna() {
  try {
    if (typeof _vTodas === 'function') return _medHerr === 'dist';"""),

 # == TAREA 3 - EL COLAPSO DE LA VCI, EN LA TABLA DE LA VCI ===================================
 ('05 el selector vuelve a pintarse en el cajon Doppler: queda un segundo origen', 'TC-1152',
  """    const _vcCol = (typeof _dopVciCol === 'function') ? _dopVciCol() : null;
    h += '<div style="margin-bottom:9px;font-size:10.5px;color:var(--text2);line-height:1.4;">' +""",
  """    const _vcCol = (typeof _dopVciCol === 'function') ? _dopVciCol() : null;
    h += _dopVciColHTML();
    h += '<div style="margin-bottom:9px;font-size:10.5px;color:var(--text2);line-height:1.4;">' +"""),
 ('06 el selector deja de pintarse en la tabla de la VCI: no queda en ningun lado', 'TC-1152',
  """  if (E.modo === 'vci' && typeof _dopVciColHTML === 'function') {
    try { h += _dopVciColHTML(); } catch (e) {}
  }""",
  """  if (false && typeof _dopVciColHTML === 'function') {
    try { h += _dopVciColHTML(); } catch (e) {}
  }"""),
 ('07 la nota de la tricuspide no dice con que colapso salio', 'TC-1152',
  """      (_vcCol
        ? 'PmAD estimada con colapso de la VCI <b>' + (_vcCol === '>50' ? '&gt; 50 %' : '&lt; 50 %') + '</b>.'
        : 'Falta el colapso de la VCI para estimar la PmAD.') +""",
  """      (_vcCol
        ? 'PmAD estimada con el colapso de la VCI.'
        : 'Falta el colapso de la VCI para estimar la PmAD.') +"""),
 ('08 el gesto deja de escribir el campo de la app: el selector vuelve a ser decorativo', 'TC-1152',
  """  const r = (typeof _dopVciColPoner === 'function') ? _dopVciColPoner(nuevo) : { ok: false, motivo: 'error' };
  if (typeof toast === 'function') {
    if (!r.ok && r.motivo === 'novisualiza')""",
  """  const r = { ok: true, val: nuevo };
  if (typeof toast === 'function') {
    if (!r.ok && r.motivo === 'novisualiza')"""),
 ('09 el vocabulario del selector cambia: la PmAD del visor y la del informe se separan', 'TC-1152',
  """    [['>50', '> 50 %'], ['<50', '< 50 %']].map(o =>
      '<button type="button" class="btn ' + (act === o[0] ? 'btn-primary' : 'btn-ghost') +""",
  """    [['>50%', '> 50 %'], ['<50%', '< 50 %']].map(o =>
      '<button type="button" class="btn ' + (act === o[0] ? 'btn-primary' : 'btn-ghost') +"""),

 # == TAREA 4 - LA FILA UNICA EN LA HERRAMIENTA AREA =========================================
 ('10 `f[11]` se apaga: la fila vacia vuelve a llevar circulo VERDE que borra el campo', 'TC-1153',
  """                'cm²', 'area.' + S.m, false, null, 0, 'medida', null, 'area.' + S.m, null, true]);""",
  """                'cm²', 'area.' + S.m, false, null, 0, 'medida', null, 'area.' + S.m, null, false]);"""),
 ('11 la fila vuelve a aparecer SOLO con valor: el defecto que el medico reporto', 'TC-1153',
  """      if (v2 == null && (_medAreaEst !== S.m ||
          ((typeof _medAreaEnAlgunaVista === 'function') && _medAreaEnAlgunaVista(S.m)))) return;
      /* La estructura ELEGIDA tiene fila en ESTA vista: de eso cuelga el aviso de abajo. */
      if (_medAreaEst === S.m) _areaElegidaAqui = true;""",
  """      if (v2 == null) return;"""),
 ('12 la fila pierde su campo propio: vuelve a ser calculada, sin numero que tocar ni ✕', 'TC-1153',
  """                'cm²', 'area.' + S.m, false, null, 0, 'medida', null, 'area.' + S.m, null, true]);""",
  """                'cm²', null, false, null, 0, 'medida', null, 'area.' + S.m, null, true]);"""),
 ('13 la escritura a mano se queda sin banda: un 999 entra como area', 'TC-1153',
  """  if (!isFinite(v) || v <= 0 || (b && (v < b[0] || v > b[1]))) {""",
  """  if (!isFinite(v) || v <= 0) {"""),
 ('14 la ✕ deja de preguntar y borra directo', 'TC-1153',
  """  return preguntaProp('¿Borrar ' + nom + '?',
    ['Se borra el contorno de esta estructura y su valor de ' + Number(v).toFixed(2) + ' cm².',
     'El campo del informe NO se toca.'], 'Borrar')
    .then(function (si) {
      if (!si) return;
      _medAreaBorrarEst(m);
    });""",
  """  _medAreaBorrarEst(m);
  return Promise.resolve(true);"""),
 ('15 la escritura a mano ESCRIBE el campo del informe: salta el circulo y su pregunta', 'TC-1153',
  """  _medAreas.push(_medSello({ pts: [], cm2: v, est: m, manual: true,
                             loop: null, cuadro: null }));""",
  """  _medAreas.push(_medSello({ pts: [], cm2: v, est: m, manual: true,
                             loop: null, cuadro: null }));
  try { _medAppEscribir('area.' + m, v, 2); } catch (e) {}"""),

 # == TAREA 4 (ajuste del medico del 08/12) - LA FILA VACIA Y SU AVISO ======================
 ('32 vuelve la fila VACIA a la otra vista: invita a pisar un dato que ya existe', 'TC-1144',
  """      if (v2 == null && (_medAreaEst !== S.m ||
          ((typeof _medAreaEnAlgunaVista === 'function') && _medAreaEnAlgunaVista(S.m)))) return;""",
  """      if (v2 == null && _medAreaEst !== S.m) return;"""),
 ('33 el aviso «Midiendo para» vuelve a salir en las dos columnas', 'TC-1144',
  """      ((_medAreaEst && _areaElegidaAqui)""",
  """      ((_medAreaEst || _areaElegidaAqui)"""),

 # == TAREA 5 - EL AUTO-ARMADO ===============================================================
 ('16 `d2Modo` vuelve a soltar el destino siempre: nada se auto-arma', 'TC-1154',
  """  E.destino = (E.modo == null) ? null : _d2UnicaFilaDe(E.modo);""",
  """  E.destino = null;"""),
 ('17 DE MAS: el auto-armado toma la PRIMERA fila aunque el grupo tenga varias', 'TC-1154',
  """    const L = _D2_FILAS_DE[m];
    return (L && L.length === 1) ? L[0] : null;""",
  """    const L = _D2_FILAS_DE[m];
    return (L && L.length) ? L[0] : null;"""),
 ('18 la herramienta Area deja de avisar para que estructura mide', 'TC-1154',
  """      ((_medAreaEst && _areaElegidaAqui)
        ? '<div style="margin-top:6px;font-size:11px;color:var(--accent2);">Midiendo para <b>' +
          escHtml(_medAreaNom(_medAreaEst)) + '</b> — el próximo contorno cae ahí.</div>'
        : '') +""",
  """      ('') +"""),

 # == TAREA 6 - UNA SOLA ✕ ===================================================================
 ('19 vuelve el tacho 🗑 en la fila del volumen de la AI', 'TC-1155',
  """        ' style="padding:0 5px;font-size:10px;">✕</button>'""",
  """        ' style="color:#f05454;">🗑</button>'"""),
 ('20 la ✕ del volumen de la AI pierde la clase de las otras tablas', 'TC-1155',
  """      ? '<button type="button" class="btn btn-ghost med-fbot" data-aiv-borrar="' + escHtml(f.k || '') + '"' +""",
  """      ? '<button type="button" class="med-fbot" data-aiv-borrar="' + escHtml(f.k || '') + '"' +"""),

 # == TAREA 7 - EL FAC DEL VD ================================================================
 ('21 `_medFacVD` acepta una sola area: con la sistolica vacia da 100 %', 'TC-1156',
  """  if (areaD == null || areaS == null || areaD === '' || areaS === '') return null;""",
  """  if (areaD == null || areaD === '') return null;"""),
 ('22 la fila del FAC gana circulo: ofrece cargar un campo que la app calcula sola', 'TC-1156',
  """    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada']);""",
  """    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada', null, 'area.vdd']);"""),

 # == TAREAS 9 y 12 - LA LETRA CHICA Y EL AVISO DE LA AD =====================================
 ('23 la oracion de las auriculas vuelve a salir con cualquier estructura', 'TC-1157',
  """      (((_medAreaEst === 'ai' || _medAreaEst === 'ad') &&
        ((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) !== 'a2c')
        ? 'Las dos aurículas se miden en la misma imagen, en A4C. ' : '') +""",
  """      ((((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) !== 'a2c')
        ? 'Las dos aurículas se miden en la misma imagen, en A4C. ' : '') +"""),
 ('24 el recuadro del aviso de la AD se va: queda L27-h abierto', 'TC-1157',
  """      ((_medAreaEst === 'ad' &&
        ((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) === 'a2c')""",
  """      ((false &&
        ((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) === 'a2c')"""),
 ('25 DE MAS: el toast del aviso sale tambien con la AI, donde seria falso', 'TC-1157',
  """    if (_medAreaEst === 'ad' && typeof _medVentDeVista === 'function' &&
        _medVentDeVista() === 'a2c' && typeof toast === 'function')""",
  """    if ((_medAreaEst === 'ad' || _medAreaEst === 'ai') && typeof _medVentDeVista === 'function' &&
        _medVentDeVista() === 'a2c' && typeof toast === 'function')"""),
 ('26 DE MAS: el toast pierde la condicion de la ventana y sale en cualquier vista', 'TC-1157',
  """    if (_medAreaEst === 'ad' && typeof _medVentDeVista === 'function' &&
        _medVentDeVista() === 'a2c' && typeof toast === 'function')""",
  """    if (_medAreaEst === 'ad' && typeof _medVentDeVista === 'function' &&
        typeof toast === 'function')"""),

 # == TAREA 10 - LA TABLA DEL SIMPSON ========================================================
 ('27 la frase pierde «Limpiar»: el medico no sabe como se borra', 'TC-1159',
  """        ? '<b>Tabla guardada con el estudio:</b> queda al cerrar el visor y se reabre con el ' +
          'estudio. «Limpiar» la borra. '""",
  """        ? '<b>Tabla guardada con el estudio:</b> queda al cerrar el visor y se reabre con el ' +
          'estudio. '"""),
 ('28 la frase vuelve a ser el titular pelado: no dice que sobrevive al cierre', 'TC-1159',
  """        ? '<b>Tabla guardada con el estudio:</b> queda al cerrar el visor y se reabre con el ' +
          'estudio. «Limpiar» la borra. '""",
  """        ? '<b>Tabla guardada con el estudio.</b> '"""),

 # == TAREA 11 - LA VELOCIDAD DE ALIASING ====================================================
 ('29 la fila de aliasing vuelve a ofrecer «Medir»', 'TC-1158',
  """    R(_DOP_ROT['mit.vmaxAlias'], n(M.vmaxAlias, 0), 'cm/s', 'mit.vmaxAlias', false);""",
  """    R(_DOP_ROT['mit.vmaxAlias'], n(M.vmaxAlias, 0), 'cm/s', 'mit.vmaxAlias', true);"""),
 ('30 `mit.vmaxAlias` vuelve al mapa de herramientas: el destino se puede armar', 'TC-1158',
  """  'mit.triv':'tiempo', 'mit.tde':'tiempo',
  'tri.ondaS':'vel', 'tri.trivTdi':'tiempo', 'tri.vtiVt':'vti', 'tri.thpVt':'tiempo'""",
  """  'mit.triv':'tiempo', 'mit.tde':'tiempo', 'mit.vmaxAlias':'vel',
  'tri.ondaS':'vel', 'tri.trivTdi':'tiempo', 'tri.vtiVt':'vti', 'tri.thpVt':'tiempo'"""),
 ('31 DE MAS: el Radio de PISA tambien pierde su ✕ y su numero', 'TC-1158',
  """    R(_DOP_ROT['mit.pisa'], n(M.pisa, 1), 'mm',   'mit.pisa',  false);""",
  """    R(_DOP_ROT['mit.pisa'], n(M.pisa, 1), 'mm',   'mit.pisa',  true);"""),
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

    orig = os.path.join(RAIZ, '.mut_l27_orig.html')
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
