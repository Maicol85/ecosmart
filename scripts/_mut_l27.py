#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l27.py - barrido de MUTACIONES DIRIGIDAS del LOTE 27 (2026-12-07).

Dos tareas con codigo y una de medicion, y las mutaciones atacan las tres:
  TAREA 1 - la PmAD y la PSAP del visor se calculan con la VCI DEL VISOR; «provisoria» y la
            nota «en la app: X» dicen cuando ese numero no es el del informe.
  TAREA 2 - el pie de la herramienta Area no nombra la A4C donde la vista es A2C.
  TAREA 3 - los dos cocientes del visor coinciden con el campo de la app (cierra L26-g).

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l27.py              # todas
  python3 scripts/_mut_l27.py --solo 1,2   # algunas
  python3 scripts/_mut_l27.py --anclas     # SOLO verifica que las anclas emparejen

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
        '    cd /ruta/al/worktree && python3 scripts/_mut_l27.py\n\n')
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
 # == TAREA 1 - LA PmAD Y LA PSAP DEL VISOR SALEN DE LA VCI DEL VISOR ========================
 ('01 vuelve el orden viejo -el informe primero-: es el defecto que el medico reporto', 'TC-1148',
  """    if (eVis && eVis.pmad != null) { R.padPsap = eVis.pmad; R.padPsapFuente = 'visor'; }
    else if (R.padPsapApp != null) { R.padPsap = R.padPsapApp; R.padPsapFuente = 'app'; }""",
  """    if (R.padPsapApp != null) { R.padPsap = R.padPsapApp; R.padPsapFuente = 'app'; }
    else if (eVis && eVis.pmad != null) { R.padPsap = eVis.pmad; R.padPsapFuente = 'visor'; }"""),
 ('02 el respaldo del informe se va: sin VCI en el visor el cajon se queda sin PSAP', 'TC-1148',
  """    else if (R.padPsapApp != null) { R.padPsap = R.padPsapApp; R.padPsapFuente = 'app'; }""",
  """    else if (false) { R.padPsap = R.padPsapApp; R.padPsapFuente = 'app'; }"""),
 ('03 el colapso vuelve a leerse de la copia del visor y no del campo de la app', 'TC-1148',
  """      ? pmadEstimar(T.vciDiam, (typeof _dopVciCol === 'function') ? _dopVciCol() : null) : null;
    if (eVis && eVis.pmad != null)""",
  """      ? pmadEstimar(T.vciDiam, T.vciCol || null) : null;
    if (eVis && eVis.pmad != null)"""),
 ('04 -provisoria- se apaga: el rotulo deja de decir que ese no es el numero del informe', 'TC-1148',
  """    R.padPsapProv = (R.padPsapFuente === 'visor' && R.padPsapApp !== R.padPsap);""",
  """    R.padPsapProv = false;"""),
 ('05 -provisoria- vuelve a depender de la FUENTE: sale aunque coincida con el informe', 'TC-1140',
  """    R.padPsapProv = (R.padPsapFuente === 'visor' && R.padPsapApp !== R.padPsap);""",
  """    R.padPsapProv = (R.padPsapFuente === 'visor');"""),
 ('06 la nota se apaga: la PmAD del informe se pierde de la pantalla', 'TC-1148',
  """    R.padPsapDifiere = (R.padPsapApp != null && R.padPsap != null && R.padPsapApp !== R.padPsap);""",
  """    R.padPsapDifiere = false;"""),
 ('07 la nota sale SIEMPRE -la aplica DE MAS: avisa aunque los dos lados coincidan', 'TC-1148',
  """    R.padPsapDifiere = (R.padPsapApp != null && R.padPsap != null && R.padPsapApp !== R.padPsap);""",
  """    R.padPsapDifiere = (R.padPsapApp != null);"""),
 ('08 la nota de la PSAP publica la PmAD del informe en vez de su PSAP', 'TC-1148',
  """        (D.psapDifiere && D.psapApp != null) ? String(Math.round(D.psapApp)) : null);""",
  """        (D.psapDifiere && D.padPsapApp != null) ? String(Math.round(D.padPsapApp)) : null);"""),
 ('09 la PSAP se compara SIN redondear: avisa sobre dos numeros que la pantalla muestra iguales', 'TC-1148',
  """    R.psapDifiere = (R.psapApp != null && R.psap != null &&
                     Math.round(R.psapApp) !== Math.round(R.psap));""",
  """    R.psapDifiere = (R.psapApp != null && R.psap != null && R.psapApp !== R.psap);"""),
 ('10 el pintor deja de mirar f[10]: la nota explicita no se dibuja', 'TC-1148',
  """        const nota = (f[10] != null && f[10] !== '')
          ? ((typeof _medCircNotaHTML === 'function') ? _medCircNotaHTML(f[10]) : '')
          : ((_cir && (f[3] != null || f[1] != null)) ? _medCircNota(_cir, f[1]) : '');""",
  """        const nota = (_cir && (f[3] != null || f[1] != null)) ? _medCircNota(_cir, f[1]) : '';"""),
 ('11 la nota se escribe a mano en vez de pasar por su dueno unico de formato', 'TC-1148',
  """function _medCircNotaHTML(txt) {
  if (!txt) return '';""",
  """function _medCircNotaHTML(txt) {
  if (!txt) return '';
  if (String(txt).length < 99) return '<div>app ' + escHtml(txt) + '</div>';"""),
 ('12 los dos emisores ponen la nota en f[9]: dibujaria un circulo donde no puede haberlo', 'TC-1148',
  """  const Ln = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 0, null, null, null, nota || null]); };
  const Rn = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 1, null, null, null, nota || null]); };""",
  """  const Ln = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 0, null, null, nota || null]); };
  const Rn = (rot, val, uni, campo, armable, src, nota) => { F.push([rot, val, uni, campo, armable, src || null, 1, null, null, nota || null]); };"""),
 ('13 la fila de la PmAD pierde su nota: la del informe se dice en una sola de las dos', 'TC-1148',
  """        (D.padPsapDifiere && D.padPsapApp != null) ? String(D.padPsapApp) : null);""",
  """        null);"""),
 ('14 la PmAD del informe se lee de psap_calc y no de pmad: la nota dice otro numero', 'TC-1148',
  """    const dApp = (typeof v === 'function') ? v('pmad') : null;
    R.padPsapApp = (dApp != null && isFinite(dApp)) ? Number(dApp) : null;""",
  """    const dApp = (typeof v === 'function') ? v('psap_calc') : null;
    R.padPsapApp = (dApp != null && isFinite(dApp)) ? Number(dApp) : null;"""),
 ('15 la PSAP del visor deja de ser la suma de SU PmAD y usa la del informe', 'TC-1148',
  """  R.psap = (R.gradIt != null && R.padPsap != null && R.padPsap > 0) ? (R.gradIt + R.padPsap) : null;""",
  """  R.psap = (R.gradIt != null && R.padPsapApp != null && R.padPsapApp > 0) ? (R.gradIt + R.padPsapApp) : null;"""),

 # == DECISION DEL MEDICO (07/12/2026, punto 1): LA NOTA DICE SOLO EL NUMERO =================
 ('27 la nota de la PmAD lleva el nombre de su medida adentro, que es lo que el medico descarto', 'TC-1148',
  """        (D.padPsapDifiere && D.padPsapApp != null) ? String(D.padPsapApp) : null);""",
  """        (D.padPsapDifiere && D.padPsapApp != null) ? ('PmAD ' + String(D.padPsapApp)) : null);"""),
 ('28 la nota de la PSAP lleva su rotulo adentro', 'TC-1148',
  """        (D.psapDifiere && D.psapApp != null) ? String(Math.round(D.psapApp)) : null);""",
  """        (D.psapDifiere && D.psapApp != null) ? ('PSAP ' + String(Math.round(D.psapApp))) : null);"""),
 ('29 el dueno del formato le agrega una unidad: TODAS las notas del visor dejan de ser un numero', 'TC-1148',
  """  return '<div style="font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;">' +
    'en la app: ' + escHtml(txt) + '</div>';""",
  """  return '<div style="font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;">' +
    'en la app: ' + escHtml(txt) + ' mmHg</div>';"""),

 # == TAREA 2 - EL PIE DE LA HERRAMIENTA AREA ================================================
 ('16 el dueno de la ventana contesta siempre null: la oracion vuelve a salir en una A2C', 'TC-1149',
  """  const ks = Object.keys(us);
  return (ks.length === 1) ? ks[0] : null;""",
  """  const ks = Object.keys(us);
  return (ks.length === 99) ? ks[0] : null;"""),
 ('17 el dueno lee _aiv.vent a secas: el valor por omision declara una A4C que nadie eligio', 'TC-1149',
  """    const A = _aiv;
    if (A && A.trazos) _SIMP_VISTAS.forEach(x => { if (A.trazos[x.k]) us[x.k] = 1; });""",
  """    const A = _aiv;
    if (A && A.vent) us[A.vent] = 1;"""),
 ('18 el dueno devuelve el PRIMERO del conjunto: con las dos declaradas afirma una', 'TC-1149',
  """  const ks = Object.keys(us);
  return (ks.length === 1) ? ks[0] : null;""",
  """  const ks = Object.keys(us);
  return ks.length ? ks[0] : null;"""),
 ('19 el pie vuelve al texto fijo: nombra la A4C en cualquier ventana', 'TC-1149',
  """      (((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) === 'a2c'
        ? '' : 'Las dos aurículas se miden en la misma imagen, en A4C. ') +""",
  """      'Las dos aurículas se miden en la misma imagen, en A4C. ' +"""),
 ('20 la condicion del pie se invierte: la oracion sale SOLO en la A2C', 'TC-1149',
  """      (((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) === 'a2c'
        ? '' : 'Las dos aurículas se miden en la misma imagen, en A4C. ') +""",
  """      (((typeof _medVentDeVista === 'function') ? _medVentDeVista() : null) === 'a4c'
        ? '' : 'Las dos aurículas se miden en la misma imagen, en A4C. ') +"""),
 ('21 el pie pierde el resto del texto -la aplica DE MAS: se lleva lo del circulo', 'TC-1149',
  """      'Medir no escribe nada en el ' +
      'informe: el círculo de cada fila es el que lo carga.' +""",
  """      '' +"""),
 ('22 el dueno ignora las ranuras del Simpson: la ventana declarada no se ve', 'TC-1149',
  """    const S = _simp;
    if (S && S.nombres) S.nombres.forEach(k => { if (k) us[k] = 1; });""",
  """    const S = _simp;
    if (S && S.nombres && false) S.nombres.forEach(k => { if (k) us[k] = 1; });"""),

 # == TAREA 3 - LOS DOS COCIENTES COINCIDEN CON EL CAMPO DE LA APP (L26-g) ===================
 ('23 el E/A del visor se invierte: A sobre E en vez de E sobre A', 'TC-1150',
  """  R.ea = (M.ondaE > 0 && M.ondaA > 0) ? (M.ondaE / M.ondaA) : null;""",
  """  R.ea = (M.ondaE > 0 && M.ondaA > 0) ? (M.ondaA / M.ondaE) : null;"""),
 ('24 el e- promedio del visor toma el septal y no el promedio de los dos', 'TC-1150',
  """  R.eprom = eps.length ? eps.reduce((s, x) => s + x[1], 0) / eps.length : null;""",
  """  R.eprom = eps.length ? eps[0][1] : null;"""),
 ('25 el visor publica el E/e- con un decimal de mas: deja de coincidir con la celda de la app', 'TC-1150',
  """      Rc("E/e' (" + cual + ')', n(D.ee, 1), '', null, false, ['mit.ondaE','mit.ePrimaSept','mit.ePrimaLat']);""",
  """      Rc("E/e' (" + cual + ')', n(D.ee, 2), '', null, false, ['mit.ondaE','mit.ePrimaSept','mit.ePrimaLat']);"""),
 ('26 el visor deja de declarar CUAL anillo uso: el cociente no se puede auditar', 'TC-1150',
  """  R.epromCual = eps.length === 2 ? 'prom' : (eps.length === 1 ? eps[0][0] : null);""",
  """  R.epromCual = 'prom';"""),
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
