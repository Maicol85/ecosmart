#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l17.py - barrido de MUTACIONES DIRIGIDAS del LOTE 17 (2026-11-29).

Cuatro grupos de cambio, y las mutaciones atacan los cuatro:
  TAREA 1a - el trazado del Simpson guarda su cineloop y su cuadro, y el pintor lo filtra.
  TAREA 1b - `_simpIrARanura` es el dueno unico de «ir a la ranura i con su fase».
  TAREA 1c - una fase ya confirmada no se pisa en silencio.
  TAREA 2  - el Simpson vive en el panel de la derecha, con el selector arriba.
  TAREA 3  - PARADA: las filas del VI NO llevan circulo (controles NEGATIVOS, aplicados DE MAS).
  TAREA 4  - el volumen de la AI: almacen por ventana, biplano, circulo solo en el biplano.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l17.py              # todas
  python3 scripts/_mut_l17.py --solo 1,2   # algunas
  python3 scripts/_mut_l17.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA
-- la trampa que esta casa documenta y que esta tanda volvio a pagar: una corrida con Chrome
huerfanos tarda minutos y se lee igual que un cuelgue.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

# == LA GUARDA QUE IMPIDE CORRERLO SOBRE EL ARBOL VIVO ========================================
# El encabezado DECIA «se corre en un worktree, nunca sobre el arbol vivo» y nada lo IMPEDIA:
# muta el arbol desde el que se lo invoca, porque RAIZ sale de la ruta del propio script. Esta
# tanda lo pago -- se corrio desde el vivo, se lo interrumpio a mitad y el vivo quedo con una
# mutacion aplicada; lo delato un `git status` que mostraba index.html modificado y un
# `.mut_l17_orig.html` suelto, no la lectura. Un comentario no es una guarda.
# La distincion es exacta y no necesita git: en el arbol PRINCIPAL `.git` es un DIRECTORIO y en
# un worktree es un ARCHIVO con una linea `gitdir:`. Falla CERRADO: ante cualquier duda, aborta.
def _es_worktree(raiz):
    g = os.path.join(raiz, '.git')
    return os.path.isfile(g)

if not _es_worktree(RAIZ) and '--anclas' not in sys.argv:
    sys.stderr.write(
        '\n  ABORTA: esto muta index.html y RAIZ es el ARBOL PRINCIPAL, no un worktree.\n'
        '  ' + RAIZ + '\n\n'
        '  Correlo asi:\n'
        '    git worktree add --detach /ruta/al/worktree <commit>\n'
        '    cd /ruta/al/worktree && python3 scripts/_mut_l17.py\n\n'
        '  (`--anclas` si esta permitido aca: solo LEE, no escribe nada.)\n')
    sys.exit(2)

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

MUT = [
 # ══ TAREA 1a — el trazado guarda su cuadro y el pintor lo filtra ═════════════════════════
 ('01 el trazado deja de guardar el CUADRO: el filtro falla abierto y vuelve a dibujar', 'TC-1097',
  "                      cuadro: _cineDatos ? (_cineDatos.cuadro | 0) : null };\n  return null;\n}\n\nfunction medSimpsonConfirmar()",
  "                      cuadro: null };\n  return null;\n}\n\nfunction medSimpsonConfirmar()"),
 ('02 el trazado guarda el LOOP fijo en 0: reclama ser de la primera imagen', 'TC-1097',
  "                      loop: _cineDatos ? (_cineDatos.i | 0) : null,\n                      cuadro: _cineDatos ? (_cineDatos.cuadro | 0) : null };\n  return null;\n}",
  "                      loop: 0,\n                      cuadro: _cineDatos ? (_cineDatos.cuadro | 0) : null };\n  return null;\n}"),
 ('03 el pintor del Simpson deja de filtrar por cuadro', 'TC-1097',
  "    const tr = _trPend || _trConf;\n    if (tr && _medTrazoAqui(tr)) {",
  "    const tr = _trPend || _trConf;\n    if (tr) {"),
 ('04 la leyenda del cambio de imagen vuelve a prometer que se siguen dibujando', 'TC-1097',
  "        'Cambiaste de imagen. Lo confirmado sigue contando; cada trazado se dibuja sólo sobre ' +\n        'la imagen y el cuadro donde se hizo.</div>'",
  "        'Cambiaste de imagen y los trazados confirmados siguen ahi.</div>'"),

 # ══ TAREA 1b — el dueno unico de la ranura ═══════════════════════════════════════════════
 ('05 `_simpIrARanura` deja de recalcular la fase', 'TC-1098',
  "function _simpIrARanura(i) {\n  if (!_simp || (i !== 0 && i !== 1)) return;\n  _simp.vista = i;\n  const P = _simp.pares[i];",
  "function _simpIrARanura(i) {\n  if (!_simp || (i !== 0 && i !== 1)) return;\n  _simp.vista = i;\n  if (true) return;\n  const P = _simp.pares[i];"),
 ('06 `medSimpsonUniVentana` vuelve a mover el puntero PELADO (el defecto S1b)', 'TC-1098',
  "  if (u) { _vCon(u.V, () => { if (_simp) { _simpIrARanura(u.i); _simp.pendiente = null; } _medPintar(); _medEstado(); }); }",
  "  if (u) { _vCon(u.V, () => { if (_simp) { _simp.vista = u.i; _simp.pendiente = null; } _medPintar(); _medEstado(); }); }"),
 ('07 `_simpIrARanura` calcula la fase AL REVES', 'TC-1098',
  "  _simp.fase = (P && P.d && !P.s) ? 's' : 'd';\n}\nwindow._simpIrARanura",
  "  _simp.fase = (P && P.d && !P.s) ? 'd' : 's';\n}\nwindow._simpIrARanura"),
 ('08 `_simpIrARanura` lee los pares de la ranura EQUIVOCADA', 'TC-1098',
  "  _simp.vista = i;\n  const P = _simp.pares[i];\n  /* La MISMA expresion",
  "  _simp.vista = i;\n  const P = _simp.pares[i ? 0 : 1];\n  /* La MISMA expresion"),

 # ══ TAREA 1c — una fase confirmada no se pisa ════════════════════════════════════════════
 ('09 se retira la guarda: volver a trazar pisa la fase confirmada', 'TC-1098',
  "  if (_simp.pares[_simp.vista][_simp.fase]) {\n    const _rotF = (_simp.fase === 'd') ? 'la diástole' : 'la sístole';",
  "  if (false) {\n    const _rotF = (_simp.fase === 'd') ? 'la diástole' : 'la sístole';"),
 ('10 la guarda mira la fase CONTRARIA, asi que no frena la que se va a escribir', 'TC-1098',
  "  if (_simp.pares[_simp.vista][_simp.fase]) {\n    const _rotF",
  "  if (_simp.pares[_simp.vista][_simp.fase === 'd' ? 's' : 'd']) {\n    const _rotF"),

 # ══ TAREA 2 — el Simpson al panel de la derecha ══════════════════════════════════════════
 ('11 la tabla del Simpson deja de mudarse a la columna', 'TC-1099',
  "  mudar('cine-simp-uni', dueno(_esSimp), null, _esSimp);\n  mudar('cine-biplano',  dueno(_esSimp), null, _esSimp);",
  "  mudar('cine-biplano',  dueno(_esSimp), null, _esSimp);"),
 ('12 el resultado deja de mudarse a la columna', 'TC-1099',
  "  mudar('cine-biplano',  dueno(_esSimp), null, _esSimp);\n  /* LOTE 17 - TAREA 4",
  "  /* LOTE 17 - TAREA 4"),
 ('13 el selector de ventana vuelve al panel de ABAJO y sale del de arriba', 'TC-1099',
  "  const selVent = (typeof _simpUniSelector === 'function') ? _simpUniSelector() : '';",
  "  const selVent = '';"),
 ('14 DE MAS: el selector se dibuja en los DOS lugares a la vez', 'TC-1099',
  "  const html = _simpUniCabecera() + _simpUniTexto() + _simpTablaHTML() + _simpUniBotones();",
  "  const html = _simpUniCabecera() + _simpUniTexto() + _simpTablaHTML() + _simpUniSelector() + _simpUniBotones();"),
 ('15 el oyente delegado del selector se retira: el boton no hace nada', 'TC-1099',
  "    const t = ev.target && ev.target.closest ? ev.target.closest('[data-simpuni-vista]') : null;\n    if (!t) return;",
  "    const t = null;\n    if (!t) return;"),
 ('16 la clase que le da el ancho de la columna no se pone', 'TC-1099',
  "      n.classList[dentro ? 'add' : 'remove']('cine-simp-enpanel');",
  "      n.classList.remove('cine-simp-enpanel');"),
 ('17 «Nuevo estudio» deja de repintar el panel del Simpson', 'TC-1099',
  "  if (typeof _simpUniPintar === 'function') { try { _simpUniPintar(); } catch (e) {} }\n  if (typeof _vBiplanoPintar === 'function') { try { _vBiplanoPintar(); } catch (e) {} }",
  "  if (false) { try { _simpUniPintar(); } catch (e) {} }\n  if (false) { try { _vBiplanoPintar(); } catch (e) {} }"),

 # ══ TAREA 3 — PARADA: controles NEGATIVOS, aplicados DE MAS ══════════════════════════════
 ('18 DE MAS: se empareja la FEVI monoplanar con el campo del informe', 'TC-1100',
  "const _AIV_APP_DE = Object.assign(Object.create(null), { 'aiv.bi': 'ai_vol' });",
  "const _AIV_APP_DE = Object.assign(Object.create(null), { 'aiv.bi': 'ai_vol', 'vi.fevi': 'fevi', 'vi.vfd': 'vdfvi' });"),
 ('19 DE MAS: la tabla del Simpson dibuja un circulo en su fila', 'TC-1100',
  "      '<td style=\"padding:2px 6px;' + (f.mono ? '' : 'font-weight:700;') + '\">' + f.rot + '</td>' +\n      cel(num(f.m.vfd), !f.mono)",
  "      '<td style=\"padding:2px 6px;' + (f.mono ? '' : 'font-weight:700;') + '\">' + f.rot +\n        ((typeof _medCircHTML === 'function') ? _medCircHTML('aiv.bi', f.m.vfd) : '') + '</td>' +\n      cel(num(f.m.vfd), !f.mono)"),
 ('20 el aviso de que un monoplanar no se integra se retira', 'TC-1100',
  "  if (!bi)\n    t += '<b>Es monoplanar.</b> <b>No se integra al informe</b> ni va al PDF. ';",
  "  if (false)\n    t += '<b>Es monoplanar.</b> <b>No se integra al informe</b> ni va al PDF. ';"),

 # ══ TAREA 4 — el volumen de la AI ════════════════════════════════════════════════════════
 ('21 el biplano usa el eje de la PRIMERA ventana y no el mas largo', 'TC-1101',
  "  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, Math.max(a.t.Lcm, b.t.Lcm));",
  "  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, a.t.Lcm);"),
 ('22 el biplano PROMEDIA los dos monoplanares en vez de cruzar los diametros', 'TC-1101',
  "  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, Math.max(a.t.Lcm, b.t.Lcm));\n  if (!(isFinite(ml) && ml > 0)) return null;",
  "  const ml = (_aivVolMono(a.t) + _aivVolMono(b.t)) / 2;\n  if (!(isFinite(ml) && ml > 0)) return null;"),
 ('23 DE MAS: el circulo se dibuja tambien en las filas monoplanares', 'TC-1101',
  "    const circ = (!f.mono && typeof _medCircHTML === 'function')\n      ? _medCircHTML('aiv.bi', f.ml) : '';",
  "    const circ = (typeof _medCircHTML === 'function')\n      ? _medCircHTML('aiv.bi', f.ml) : '';"),
 ('24 el circulo de la AI apunta al campo del AREA y no al del volumen', 'TC-1101',
  "{ 'aiv.bi': 'ai_vol' });",
  "{ 'aiv.bi': 'ai_area' });"),
 ('25 el contorno de la AI deja de guardar su cuadro: se dibuja sobre la otra imagen', 'TC-1101',
  "                     cuadro: _cineDatos ? (_cineDatos.cuadro | 0) : null };\n  return null;\n}\n\nfunction medAivConfirmar()",
  "                     cuadro: null };\n  return null;\n}\n\nfunction medAivConfirmar()"),
 ('26 con una sola ventana la fila deja de marcarse PARCIAL', 'TC-1101',
  "  else out.forEach(f => { f.parcial = true; });",
  "  else out.forEach(f => { f.parcial = false; });"),
 ('27 la clasificacion deja de salir del dueno de la app y usa un corte propio', 'TC-1101',
  "  const clas = (B && hayBsa && typeof aiVolClasificar === 'function')\n    ? aiVolClasificar((B.ml / bsa).toFixed(1)) : null;",
  "  const clas = (B && hayBsa) ? { clave:'normal', col:'var(--text)' } : null;"),
 ('28 las notas pierden la frase de la orejuela y de las venas pulmonares', 'TC-1101',
  "  'Al trazar el borde, las confluencias de las venas pulmonares y la orejuela izquierda ' +\n  'quedan AFUERA del contorno.',",
  "  'Al trazar el borde se recorre el contorno auricular completo.',"),
 ('29 DE MAS: el globo publica el folio, que va en docs y no en la app', 'TC-1101',
  "  'Fuente: Lang y cols., J Am Soc Echocardiogr 2015.'",
  "  'Fuente: Lang y cols., J Am Soc Echocardiogr 2015;28:1-39, folio 25.'"),
 ('30 el almacen de la AI vuelve a indexarse por RANURA, con puntero y fase', 'TC-1101',
  "  _aiv = { vent: _SIMP_VISTAS[0].k, trazos: Object.create(null),\n           pendiente: null, avisoCuadro: false, avisoImagen: false };",
  "  _aiv = { vent: _SIMP_VISTAS[0].k, vista: 0, fase: 'd', trazos: Object.create(null),\n           pendiente: null, avisoCuadro: false, avisoImagen: false };"),
 ('31 el boton de la AI se registra DESPUES de Simpson y no entre Area y Simpson', 'TC-1101',
  "  { h:'aivol',   g:'2d',  id:'cine-med-aiv',  rot:'Volumen AI',\n    tip:'Volumen de la aurícula izquierda por método de discos. UN contorno por ventana apical, en el cuadro de mayor tamaño auricular.' },\n  { h:'simpson', g:'2d',  id:'cine-med-simp', rot:'Simpson',",
  "  { h:'simpson', g:'2d',  id:'cine-med-simp', rot:'Simpson',"),
 ('32 «Rehacer» una ventana se lleva tambien la otra', 'TC-1101',
  "  _aiv.trazos[q] = null;\n  _aiv.pendiente = null;\n  _aiv.vent = q;",
  "  _SIMP_VISTAS.forEach(x => { _aiv.trazos[x.k] = null; });\n  _aiv.pendiente = null;\n  _aiv.vent = q;"),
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

    orig = os.path.join(RAIZ, '.mut_l17_orig.html')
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
