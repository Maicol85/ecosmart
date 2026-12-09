#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l29.py - barrido de MUTACIONES DIRIGIDAS del LOTE 29 (2026-12-09).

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

  python3 scripts/_mut_l29.py              # todas
  python3 scripts/_mut_l29.py --solo 1,2   # algunas
  python3 scripts/_mut_l29.py --anclas     # SOLO verifica que las anclas emparejen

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
        '    cd /ruta/al/worktree && python3 scripts/_mut_l29.py\n\n')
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
 # == TAREA 2 - LA CUENTA Y SUS GUARDAS ======================================================
 ('01 el factor de la pendiente pasa a 1: el THP se vuelve el TDE', 'TC-1160',
  "const THP_FACTOR = 1 - 1 / Math.SQRT2;      // 0,29289322… — exacto, no redondeado",
  "const THP_FACTOR = 1;                       // MUTACION"),
 ('02 el THP se publica SIN el factor, o sea el TDE crudo', 'TC-1160',
  "  const thp = THP_FACTOR * tde;",
  "  const thp = tde;"),
 ('03 se saca la guarda de -el segundo punto mas abajo que el pico-', 'TC-1160',
  """  if (!(b < a))
    return { ok:false, motivo:'El segundo punto tiene que estar MÁS ABAJO que el pico: sobre la bajada de la curva, ' +
                              'más cerca de la línea de base.' };""",
  "  if (false) return { ok:false, motivo:'MUTACION' };"),
 ('04 se saca la guarda de -el segundo punto mas tarde en el tiempo-', 'TC-1160',
  "  if (!(tb > ta))\n    return { ok:false, motivo:'El segundo punto tiene que estar MÁS TARDE que el pico, o sea a su derecha en el tiempo.' };",
  "  if (false) return { ok:false, motivo:'MUTACION' };"),
 ('05 se saca la guarda del pico sobre la linea de base', 'TC-1160',
  """  if (!(a > 0))
    return { ok:false, motivo:'El primer punto tiene que ser el PICO de la velocidad, y ahí la velocidad dio cero: ' +
                              'cae sobre la línea de base.' };""",
  "  if (false) return { ok:false, motivo:'MUTACION' };"),
 ('06 la pendiente se calcula al reves (v1 - v0)', 'TC-1160',
  "  const m = (a - b) / (tb - ta);",
  "  const m = (b - a) / (tb - ta);"),
 # == TAREA 2 - EL GESTO REAL ================================================================
 ('07 las dos velocidades se leen SIN modulo: la otra orientacion deja de andar', 'TC-1161',
  "  const v0 = Math.abs(_vtiVelCmsEn(r, a.y));\n  const v1 = Math.abs(_vtiVelCmsEn(r, p.y));",
  "  const v0 = _vtiVelCmsEn(r, a.y);\n  const v1 = _vtiVelCmsEn(r, p.y);"),
 ('08 el tiempo del segundo punto pierde el SIGNO: un clic a la izquierda pasa como valido', 'TC-1161',
  "  const t1 = _dcmImgMsEntre(r, a.x, p.x) * ((p.x >= a.x) ? 1 : -1);",
  "  const t1 = _dcmImgMsEntre(r, a.x, p.x);"),
 ('09 la medicion se guarda SIN la marca thp: queda como un intervalo cualquiera', 'TC-1161',
  "                     thp:q.thp, tde:q.tde, v0:v0, v1:v1,",
  "                     thp:null, tde:q.tde, v0:v0, v1:v1,"),
 ('10 el manejador del clic no rutea la herramienta THP', 'TC-1161',
  "  if (_medHerr === 'thp') return _medThpClic;",
  "  if (false) return _medThpClic;"),
 ('11 medHerramienta no acepta -thp- y cae al defecto', 'TC-1161',
  "              /* LOTE 29 - TAREA 2 */ h === 'thp') ? h : 'dist';",
  "              false) ? h : 'dist';"),
 ('12 DE MAS: se guarda tambien cuando la cuenta rechazo el gesto', 'TC-1161',
  """  if (!q.ok) {
    avisoProp('No se puede calcular el THP acá', q.motivo);
    _medPintar(); return;
  }""",
  """  if (!q.ok) {
    avisoProp('No se puede calcular el THP acá', q.motivo);
  }"""),
 ('13 la medicion no guarda la fila del cero: el dibujo pierde su prolongacion', 'TC-1161',
  "                     y0: _medCalibVel ? _medCalibVel.y0 : _dcmImgBaseY(r),",
  "                     y0: null,"),
 # == TAREA 3 - LA CONVERSION ================================================================
 # /!\ LA 14 SE REAPUNTO: la decision del medico del 09/12 retiro `THP_TDE_K`, asi que su ancla
 # ya no existe. Hoy la mutacion es la que de verdad importa: REINTRODUCIR el factor redondeado
 # en la conversion, o sea volver a las DOS constantes -- que es exactamente el estado que esa
 # decision vino a cerrar, y lo que hacia que la app tuviera dos THP para la misma recta.
 ('14 vuelven las DOS constantes: la conversion usa 0,29 y la herramienta el exacto', 'TC-1169',
  "  const v = _THP_TDE_ESTHP[campo] ? (THP_FACTOR * otro) : (otro / THP_FACTOR);",
  "  const v = _THP_TDE_ESTHP[campo] ? (0.29 * otro) : (otro / 0.29);"),
 ('15 la direccion de la conversion se da vuelta', 'TC-1163',
  "const _THP_TDE_ESTHP = Object.freeze({ 'mit.pht':true, 'tri.thpVt':true });",
  "const _THP_TDE_ESTHP = Object.freeze({ 'mit.tde':true, 'tri.tde':true });"),
 ('16 DE MAS: se deriva aunque la fila YA tenga su valor -se pisa-', 'TC-1163',
  "  if (propio != null && isFinite(propio)) return { val: propio, der: false, de: null };",
  "  if (false) return { val: propio, der: false, de: null };"),
 ('17 el circulo deja de preguntarle al dueno de la conversion', 'TC-1163',
  "  try { if (typeof _thpTdeDe === 'function') {\n    const q = _thpTdeDe(campo); if (q) return q.val; } } catch (e) {}",
  "  try { if (false) {\n    const q = _thpTdeDe(campo); if (q) return q.val; } } catch (e) {}"),
 # /!\ LA 18 ESTABA MAL DECLARADA Y EL BARRIDO LO DEMOSTRO: poner `f[4]` en verdadero en una
 # fila DERIVADA no se ve, porque la rama de `f[12]` del pintor reemplaza la celda de acciones
 # ENTERA -- `f[4]` queda MUERTO ahi. Lo que garantiza que una fila derivada no ofrezca «Medir»
 # es `f[12]`, y eso lo mata la mutacion 19. Reapuntada a `f[4]` de la fila MEDIDA, donde si
 # tiene efecto: ahi es lo que dibuja su «Medir».
 ('18 la fila MEDIDA pierde su «Medir»: f[4] donde si tiene efecto', 'TC-1163',
  "    if (!q.der) { L(rot, n(q.val, 0), 'ms', campo, true); return; }",
  "    if (!q.der) { L(rot, n(q.val, 0), 'ms', campo, false); return; }"),
 ('19 DE MAS: la fila derivada conserva la ✕ y pierde su frase', 'TC-1163',
  """    if (!calc && f[12]) {
      acc = '<span style="font-size:9.5px;color:var(--text2);">' + esc(f[12]) + '</span>';
    } else if (calc) {""",
  """    if (false) {
      acc = '';
    } else if (calc) {"""),
 ('20 la fila derivada pierde la marca del ROTULO: la imagen guardada no la distingue', 'TC-1165',
  "    F.push([rot + ' \\u00b7 calculada', n(q.val, 0), 'ms', campo, false",
  "    F.push([rot, n(q.val, 0), 'ms', campo, false"),
 ('21 la fila derivada pierde la cursiva', 'TC-1165',
  "         ((calc || f[12]) ? 'font-style:italic;' : '') + '\">' +",
  "         (calc ? 'font-style:italic;' : '') + '\">' +"),
 ('22 DE MAS: la fila con su PROPIO valor tambien sale marcada como calculada', 'TC-1163',
  "    if (!q.der) { L(rot, n(q.val, 0), 'ms', campo, true); return; }",
  "    if (false) { L(rot, n(q.val, 0), 'ms', campo, true); return; }"),
 # == TAREA 3 - LAS FILAS Y SUS DESTINOS =====================================================
 ('23 el THP aortico vuelve a medirse con la herramienta Tiempo', 'TC-1162',
  "  'ao.vmax':'vel', 'ao.vtiAo':'vti', 'ao.vtiTsvi':'vti', 'ao.pht':'thp',",
  "  'ao.vmax':'vel', 'ao.vtiAo':'vti', 'ao.vtiTsvi':'vti', 'ao.pht':'tiempo',"),
 ('24 el THP mitral vuelve a medirse con la herramienta Tiempo', 'TC-1162',
  "'mit.vtiIm':'vti', 'mit.pht':'thp',",
  "'mit.vtiIm':'vti', 'mit.pht':'tiempo',"),
 ('25 el par del TDE tricuspideo apunta al campo del THP', 'TC-1164',
  "  'tri.tde':'dt_tde',                 // TDE tricuspideo (ms) <-> ms",
  "  'tri.tde':'et_thp',                 // MUTACION"),
 ('26 la fila del TDE tricuspideo no se emite', 'TC-1164',
  "    Lk('tri.thpVt');\n    Lk('tri.tde');",
  "    Lk('tri.thpVt');"),
 ('27 la medicion de THP cae en la fila generica y no en el destino armado', 'TC-1168',
  "    const ok = dest && _DOP_HERR[dest] === 'thp' && poner(dest, d.ms);",
  "    const ok = false;"),
 # == TAREA 4 - LOS TEXTOS ===================================================================
 ('28 se saca la frase del THP de la mitral', 'TC-1166',
  "    { txt:DOP_FRASE_THP, si:['THP VM'] },",
  ""),
 ('29 se saca la frase del TDE de la mitral', 'TC-1166',
  "    { txt:DOP_FRASE_TDE, si:['TDE'] },\n    { txt:DOP_FRASE_CONV, si:['THP VM', 'TDE'] },",
  "    { txt:DOP_FRASE_CONV, si:['THP VM', 'TDE'] },"),
 ('30 se saca la frase de la conversion de la mitral', 'TC-1166',
  "    { txt:DOP_FRASE_CONV, si:['THP VM', 'TDE'] },",
  ""),
 ('31 DE MAS: la aortica tambien lleva la frase del TDE, que no tiene', 'TC-1166',
  "    { txt:DOP_FRASE_THP, si:['THP IAo'] },",
  "    { txt:DOP_FRASE_THP, si:['THP IAo'] },\n    { txt:DOP_FRASE_TDE, si:['THP IAo'] },"),
 ('32 DE MAS: la frase de la conversion sale SIEMPRE, sin su disparador', 'TC-1166',
  "    { txt:DOP_FRASE_CONV, si:['THP VM', 'TDE'] },",
  "    { txt:DOP_FRASE_CONV, si:['Vmax IM', 'THP VM', 'TDE'] },"),
 ('33 el panel del visor no tiene rama para la herramienta THP', 'TC-1166',
  "  } else if (_medHerr === 'thp') {",
  "  } else if (false) {"),
 # == TAREA 1 (la respuesta, fijada en el codigo) y TAREA 5 (los consumidores) ===============
 ('34 la linea de cero se lee como fila ABSOLUTA: el defecto que P10 corrigio', 'TC-1160',
  "function _dcmImgBaseY(r) {\n  return (r && isFinite(r.y0) ? r.y0 : 0) + (r ? r.ry0 : 0);\n}",
  "function _dcmImgBaseY(r) {\n  return (r ? r.ry0 : 0);\n}"),
 ('35 la velocidad deja de medirse respecto de la linea de cero', 'TC-1160',
  "function _dcmImgVelocidadEn(r, y) {\n  return (r.rvy || 0) + (y - _dcmImgBaseY(r)) * r.dy;\n}",
  "function _dcmImgVelocidadEn(r, y) {\n  return (r.rvy || 0) + y * r.dy;\n}"),
 ('36 el AVM por THP pasa de 220 a 200', 'TC-1167',
  "  const a = 220 / t;",
  "  const a = 200 / t;"),
 ('37 el corte de 500 ms de la severidad de IAo del visor pasa a 400', 'TC-1167',
  "  if (p > 500) return { txt:'Leve', cls:'green' };",
  "  if (p > 400) return { txt:'Leve', cls:'green' };"),
 ('38 el corte de 190 ms de la estenosis tricuspidea pasa a 150', 'TC-1167',
  "  thp:    Object.freeze({ signif: 190,",
  "  thp:    Object.freeze({ signif: 150,"),
 # == LA DECISION DEL MEDICO DEL 09/12: UNA SOLA CONSTANTE, EL FACTOR EXACTO ==================
 ('39 el UNICO dueno pasa a ser el factor REDONDEADO', 'TC-1160',
  "const THP_FACTOR = 1 - 1 / Math.SQRT2;      // 0,29289322… — exacto, no redondeado",
  "const THP_FACTOR = 0.29;                    // MUTACION"),
 ('40 la conversion usa 0,29 SOLO en un sentido: la ida y vuelta deja de cerrar', 'TC-1169',
  "  const v = _THP_TDE_ESTHP[campo] ? (THP_FACTOR * otro) : (otro / THP_FACTOR);",
  "  const v = _THP_TDE_ESTHP[campo] ? (THP_FACTOR * otro) : (otro / 0.29);"),
 ('41 y al reves: 0,29 solo en el otro sentido', 'TC-1169',
  "  const v = _THP_TDE_ESTHP[campo] ? (THP_FACTOR * otro) : (otro / THP_FACTOR);",
  "  const v = _THP_TDE_ESTHP[campo] ? (0.29 * otro) : (otro / THP_FACTOR);"),
 ('42 la frase dice «= 0,29» en vez de «aprox 0,29»: afirma que la cuenta usa el redondeado', 'TC-1166',
  "  '(THP \\u2248 0,29 \\u00d7 TDE) y lleva «calculada» en su nombre. Una fila calculada no se mide ' +",
  "  '(THP = 0,29 \\u00d7 TDE) y lleva «calculada» en su nombre. Una fila calculada no se mide ' +"),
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

    orig = os.path.join(RAIZ, '.mut_l29_orig.html')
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
