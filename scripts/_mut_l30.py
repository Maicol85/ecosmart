#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l30.py - barrido de MUTACIONES DIRIGIDAS del LOTE 30 (2026-12-09).

Las cuatro valvulas con su tabla CALCULADOS, y la tricuspide a la par de la mitral.
Las mutaciones atacan las cuatro tareas con codigo mas la del test:
  TAREA 2 - las siete filas nuevas de la tricuspide.
  TAREA 3 - el diametro del anillo mitral.
  TAREA 4 - las tablas CALCULADOS de la tricuspide y de la pulmonar.
  TAREA 5 - TC-551 no toco `index.html`, asi que no hay codigo nuevo que revertir: lo que se
            muta es el PRODUCTO que el caso vigila -- se congela el chorro, se congelan las
            valvas y se mata el dibujo del chorro --, para probar que el caso SIGUE detectando
            una animacion muerta despues de cambiarle el muestreo. Un arreglo de test que no se
            puede hacer fallar no esta probando nada.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l30.py              # todas
  python3 scripts/_mut_l30.py --solo 1,2   # algunas
  python3 scripts/_mut_l30.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')


def _es_worktree(raiz):
    return os.path.isfile(os.path.join(raiz, '.git'))


if not _es_worktree(RAIZ) and '--anclas' not in sys.argv:
    sys.stderr.write(
        '\n  ABORTA: esto muta index.html y RAIZ es el ARBOL PRINCIPAL, no un worktree.\n'
        '  ' + RAIZ + '\n\n'
        '  Correlo asi:\n'
        '    git worktree add --detach /ruta/al/worktree <commit>\n'
        '    cd /ruta/al/worktree && python3 scripts/_mut_l30.py\n\n')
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
 # ══ TAREA 2 - LAS SIETE FILAS DE LA TRICUSPIDE ═════════════════════════════════════════════
 ('01 la onda E tricuspidea sale de _DOP_VEL_CMS: entra en m/s donde el campo guarda cm/s',
  'TC-1170',
  "  'tri.ondaE':1, 'tri.ondaA':1, 'tri.ePrimaLat':1 };",
  "  'tri.ondaA':1, 'tri.ePrimaLat':1 };"),
 ('02 DE MAS: el VTI del jet de IT entra a _DOP_VEL_CMS y se multiplica por cien',
  'TC-1170',
  "  'tri.ondaE':1, 'tri.ondaA':1, 'tri.ePrimaLat':1 };",
  "  'tri.ondaE':1, 'tri.ondaA':1, 'tri.ePrimaLat':1, 'tri.vtiIt':1 };"),
 ('03 DE MAS: la velocidad de aliasing tricuspidea vuelve a ser armable con la herramienta de velocidad',
  'TC-1170',
  "  'tri.ondaE':'vel', 'tri.ondaA':'vel', 'tri.ePrimaLat':'vel', 'tri.vtiIt':'vti'",
  "  'tri.ondaE':'vel', 'tri.ondaA':'vel', 'tri.ePrimaLat':'vel', 'tri.vtiIt':'vti',\n  'tri.vmaxAlias':'vel'"),
 ('04 las tres velocidades del llenado dejan de ser armables: la fila pierde su Medir',
  'TC-1170',
  "    L(_DOP_ROT['tri.ondaE'],     n(T.ondaE, 1),     'cm/s', 'tri.ondaE',     true);",
  "    L(_DOP_ROT['tri.ondaE'],     n(T.ondaE, 1),     'cm/s', 'tri.ondaE',     false);"),
 ('05 el aliasing tricuspideo apunta al campo de la MITRAL: cruza las dos velocidades de Nyquist',
  'TC-1170',
  "  'tri.vmaxAlias':'it_pisa_val',      // Valiasing IT (cm/s) <-> cm/s",
  "  'tri.vmaxAlias':'pisa_val',         // MUTACION: el de la MITRAL"),
 ("06 la e' lateral tricuspidea apunta a e_lat, que es la e' de la MITRAL",
  'TC-1170',
  "  'tri.ePrimaLat':'dt_eprime_lat',    // e' anular lateral tricuspideo (cm/s) <-> cm/s",
  "  'tri.ePrimaLat':'e_lat',            // MUTACION: la de la MITRAL"),
 ('07 el aliasing pasa a UN decimal: el circulo escribe 41.0 donde la fila muestra 41',
  'TC-1170',
  "    R(_DOP_ROT['tri.vmaxAlias'], n(T.vmaxAlias, 0), 'cm/s', 'tri.vmaxAlias', false);",
  "    R(_DOP_ROT['tri.vmaxAlias'], n(T.vmaxAlias, 1), 'cm/s', 'tri.vmaxAlias', false);"),
 ('08 DE MAS: el Radio PISA tricuspideo gana un Medir que ninguna herramienta puede armar',
  'TC-1170',
  "    R(_DOP_ROT['tri.pisa'],      n(T.pisa, 1),      'mm',   'tri.pisa',      false);",
  "    R(_DOP_ROT['tri.pisa'],      n(T.pisa, 1),      'mm',   'tri.pisa',      true);"),
 ('09 la fila del VTI del jet de IT se retira: la tabla pierde una de las siete',
  'TC-1170',
  "    R(_DOP_ROT['tri.vtiIt'],     n(T.vtiIt, 1),     'cm',   'tri.vtiIt',     true);",
  "    /* MUTACION: la fila del VTI IT no se emite */"),
 ('10 la unidad de la vena contracta tricuspidea pasa a cm: el circulo manda cm a un campo en mm',
  'TC-1170',
  "    R(_DOP_ROT['tri.vc'],        n(T.vc, 1),        'mm',   'tri.vc',        false);",
  "    R(_DOP_ROT['tri.vc'],        n(T.vc, 1),        'cm',   'tri.vc',        false);"),

 # ══ TAREA 3 - EL DIAMETRO DEL ANILLO MITRAL ════════════════════════════════════════════════
 ('11 la fila del anillo mitral no se emite',
  'TC-1171',
  "    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 1), 'mm', 'mit.diamAnillo', false);",
  "    /* MUTACION: la fila del anillo no se emite */"),
 ('12 el anillo mitral apunta a diam_tsvi: el consumidor no enciende y el campo es otro',
  'TC-1171',
  "  'mit.diamAnillo':'diam_mit'         // Ø anillo mitral (mm) <-> mm",
  "  'mit.diamAnillo':'diam_tsvi'        // MUTACION: el del TSVI"),
 ('13 DE MAS: el anillo mitral gana un Medir, para algo que ningun boton de Distancia mide',
  'TC-1171',
  "    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 1), 'mm', 'mit.diamAnillo', false);",
  "    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 1), 'mm', 'mit.diamAnillo', true);"),
 ('14 el anillo deja de ser la ULTIMA: se emite antes del Radio PISA',
  'TC-1171',
  "    R(_DOP_ROT['mit.pisa'], n(M.pisa, 1), 'mm',   'mit.pisa',  false);",
  "    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 1), 'mm', 'mit.diamAnillo', false);\n"
  "    R(_DOP_ROT['mit.pisa'], n(M.pisa, 1), 'mm',   'mit.pisa',  false);"),
 ('15 el anillo pasa a CERO decimales: el circulo escribe 31 donde la fila mostraba 31.4',
  'TC-1171',
  "    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 1), 'mm', 'mit.diamAnillo', false);",
  "    R(_DOP_ROT['mit.diamAnillo'], n(M.diamAnillo, 0), 'mm', 'mit.diamAnillo', false);"),

 # ══ TAREA 4 - LAS TABLAS CALCULADOS ════════════════════════════════════════════════════════
 # (!) ESTA ES LA MUTACION QUE DE VERDAD IMPORTA DE LA TAREA 4: el cociente se calcula INLINE
 # en vez de pedirselo al dueño, con la MISMA aritmetica, asi que los numeros del caso comun
 # salen IDENTICOS -- lo unico que se pierde son las BANDAS que el dueño aplica, o sea que un
 # insumo imposible publicaria un cociente fabricado. Si sobrevive, la cobertura de este lote no
 # esta probando que se le pregunta al dueño: solo que la cuenta da.
 ('16 el E/A y el E/e-prima tricuspideos se calculan INLINE y pierden las bandas del dueño',
  'TC-1172',
  """      const _rt = dopTricEstado({ dt_onda_e: T.ondaE, dt_onda_a: T.ondaA,
                                  dt_eprime_lat: T.ePrimaLat });
      if (_rt) { R.triEa = _rt.ea; R.triEep = _rt.eep; }""",
  """      const _rt = { ea: (T.ondaE > 0 && T.ondaA > 0) ? Math.round(T.ondaE / T.ondaA * 100) / 100 : null,
                    eep: (T.ondaE > 0 && T.ePrimaLat > 0) ? Math.round(T.ondaE / T.ePrimaLat * 10) / 10 : null };
      if (_rt) { R.triEa = _rt.ea; R.triEep = _rt.eep; }"""),
 ('17 la rama de la TRICUSPIDE de _dopCalcFilas desaparece: la valvula se queda sin su tabla',
  'TC-1172',
  "    add('E/A tricuspídeo', n(D.triEa, 2), '', 'Onda E tricuspídea ÷ Onda A tricuspídea');",
  "    /* MUTACION: el E/A no entra a la tabla */"),
 ("18 el E/e-prima tricuspideo no entra a la tabla",
  'TC-1172',
  "    add(\"E/e' tricuspídeo\", n(D.triEep, 1), '',\n"
  "        \"Onda E tricuspídea ÷ e' anular lateral tricuspídeo\");",
  "    /* MUTACION: el E/e-prima no entra a la tabla */"),
 ('19 los dos cocientes tricuspideos dejan de marcarse calc: se duplican en la tabla de medidas',
  'TC-1172',
  "    if (D.triEa  != null) Rc('E/A tricuspídeo',  n(D.triEa, 2),  '', null, false, ['tri.ondaE','tri.ondaA']);",
  "    if (D.triEa  != null) R('E/A tricuspídeo',  n(D.triEa, 2),  '', null, false, ['tri.ondaE','tri.ondaA']);"),
 ('20 los dos cocientes tricuspideos dejan de emitirse: no viajan en la imagen guardada',
  'TC-1172',
  "    if (D.triEep != null) Rc(\"E/e' tricuspídeo (lateral)\", n(D.triEep, 1), '', null, false, ['tri.ondaE','tri.ePrimaLat']);",
  "    /* MUTACION: el E/e-prima no viaja en la imagen guardada */"),
 ('21 la PAPm suma la presion auricular SIEMPRE, con diez de fabrica cuando no hay VCI',
  'TC-1173',
  "  const _pad = (R.padPsap != null && R.padPsap > 0) ? R.padPsap : null;",
  "  const _pad = (R.padPsap != null && R.padPsap > 0) ? R.padPsap : 10;"),
 ('22 la PAPm NUNCA suma la presion: se queda siempre en el gradiente',
  'TC-1173',
  "  R.papm = (R.gradIp   != null) ? (R.gradIp   + (_pad || 0)) : null;",
  "  R.papm = (R.gradIp   != null) ? R.gradIp : null;"),
 ('23 la PAPd se calcula con la velocidad PROTO-diastolica: da lo mismo que la PAPm',
  'TC-1173',
  "  R.gradIpTd = G(P.vmaxIpTd);",
  "  R.gradIpTd = G(P.vmaxIp);"),
 ('24 la palabra provisoria se va de la tabla CALCULADOS: el defecto que la sonda encontro',
  'TC-1173',
  "    const _pmTxt = D.papConPad\n"
  "      ? (' + PmAD ' + D.padPsap + (D.padPsapProv ? ' provisoria' : ''))\n"
  "      : ' (falta la VCI para la PmAD)';",
  "    const _pmTxt = D.papConPad\n"
  "      ? (' + PmAD ' + D.padPsap)\n"
  "      : ' (falta la VCI para la PmAD)';"),
 ('25 DE MAS: provisoria SIEMPRE, incluso con los dos lados de acuerdo',
  'TC-1173',
  "    const _pmTxt = D.papConPad\n"
  "      ? (' + PmAD ' + D.padPsap + (D.padPsapProv ? ' provisoria' : ''))\n"
  "      : ' (falta la VCI para la PmAD)';",
  "    const _pmTxt = D.papConPad\n"
  "      ? (' + PmAD ' + D.padPsap + ' provisoria')\n"
  "      : ' (falta la VCI para la PmAD)';"),
 ('26 la rama de la PULMONAR de _dopCalcFilas pierde la PAPm',
  'TC-1173',
  "    add('PAPm', n(D.papm, 0), 'mmHg', '4 × Vmax proto-diast. IP²' + _pmTxt);",
  "    /* MUTACION: la PAPm no entra a la tabla */"),
 ('27 las dos presiones pulmonares dejan de marcarse calc: se duplican en la tabla de medidas',
  'TC-1173',
  "      Rc('PAPm ' + (D.papConPad ? '(PmAD ' + D.padPsap + (D.padPsapProv ? ' provisoria' : '') + ')' : '(sin PmAD)'),",
  "      R('PAPm ' + (D.papConPad ? '(PmAD ' + D.padPsap + (D.padPsapProv ? ' provisoria' : '') + ')' : '(sin PmAD)'),"),
 ('28 DE MAS: el volumen sistolico del VD se duplica en la tabla CALCULADOS de la pulmonar',
  'TC-1173',
  "    add('PAPd', n(D.papd, 0), 'mmHg', '4 × Vmax telediastólica IP²' + _pmTxt);",
  "    add('PAPd', n(D.papd, 0), 'mmHg', '4 × Vmax telediastólica IP²' + _pmTxt);\n"
  "    add('Vol. sistólico VD', n(D.volVd, 1), 'mL', 'área del TSVD × VTI');"),
 ('29 la tabla CALCULADOS pierde la frase de que no escribe ningun campo del informe',
  'TC-1172',
  "        'Son de <b>sólo ver</b>: se calculan con los dueños de la aplicación y <b>no se escriben ' +\n"
  "        'en ningún campo del informe</b>.</div>';",
  "        'Son de <b>sólo ver</b>.</div>';"),
 ('30 la AORTICA pierde su gasto cardiaco: la tabla que este lote NO tenia que tocar',
  'TC-1174',
  "    add('Gasto cardíaco', n(D.gc, 2), 'L/min',\n"
  "        D.fc ? ('Vol. sistólico × ' + n(D.fc, 0) + ' lpm') : '');",
  "    /* MUTACION: la aortica pierde una fila */"),

 # ══ TAREA 5 - EL CASO SIGUE DETECTANDO UNA ANIMACION MUERTA ════════════════════════════════
 ('31 el chorro de la orejuela se congela: su transform deja de seguir la fase',
  'TC-551',
  "    mr.setAttribute('transform', _oaiChorroTr(sj));",
  "    mr.setAttribute('transform', _oaiChorroTr(1));"),
 ('32 las valvas de la orejuela se congelan a media apertura',
  'TC-551',
  "  const vv = _oaiValvas(_oaiApertura(fa), g);",
  "  const vv = _oaiValvas(0.5, g);"),
 ('33 el chorro deja de dibujarse en cualquier grado: C3 no puede distinguir el 4 del 1',
  'TC-551',
  "    mr.setAttribute('d', (dj && sj > 0.02) ? dj : '');",
  "    mr.setAttribute('d', '');"),
 ('34 el contraste espontaneo se congela: las particulas no se mueven',
  'TC-551',
  "  if (sg && _oaiSecCache && !saltar) {",
  "  if (false && sg && _oaiSecCache && !saltar) {"),
]


def main():
    args = sys.argv[1:]
    solo = None
    for a in args:
        if a.startswith('--solo'):
            v = a.split('=')[-1] if '=' in a else (args[args.index(a) + 1] if len(args) > args.index(a) + 1 else '')
            solo = set(int(x) for x in re.findall(r'\d+', v))
    base = md5(IDX)
    print('\n  BARRIDO DE MUTACIONES - LOTE 30')
    print('  raiz: %s' % RAIZ)
    print('  md5 de index.html: %s   ·   %d mutaciones   ·   tope %ds\n' % (base[:8], len(MUT), TOPE))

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

    orig = os.path.join(RAIZ, '.mut_l30_orig.html')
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
            try:
                r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                                   cwd=RAIZ, capture_output=True, text=True, timeout=TOPE)
                sal = (r.stdout or '') + (r.stderr or '')
            except subprocess.TimeoutExpired as to:
                sal = ((to.stdout or b'').decode('utf-8', 'replace') if isinstance(to.stdout, bytes) else (to.stdout or '')) \
                    + '\n  CORTADA POR TIEMPO a los %ds\n' % TOPE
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
