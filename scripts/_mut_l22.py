#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l22.py - barrido de MUTACIONES DIRIGIDAS del LOTE 22 (2026-12-02).

Cuatro grupos de cambio con codigo, y las mutaciones atacan los cuatro:
  TAREA 1 - el Simpson LEAN: una fila por vista, la tabla en el medio, tres circulos de terna.
  TAREA 2 - el volumen de la AI con el mismo patron, tres claves a un unico campo.
  TAREA 3 - los 33 pares que el medico declaro, las cuatro areas y el VTI mitral en dos filas.
  TAREA 5 - la barra de reproducir de una fija, el aviso de la ✕ de arriba y el 🎞 del cineloop.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l22.py              # todas
  python3 scripts/_mut_l22.py --solo 1,2   # algunas
  python3 scripts/_mut_l22.py --anclas     # SOLO verifica que las anclas emparejen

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
# `.mut_l22_orig.html` suelto, no la lectura. Un comentario no es una guarda.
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
        '    cd /ruta/al/worktree && python3 scripts/_mut_l22.py\n\n'
        '  (`--anclas` si esta permitido aca: solo LEE, no escribe nada.)\n')
    sys.exit(2)

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

MUT = [
 # ══ TAREA 1 — el Simpson LEAN ═══════════════════════════════════════════════════════════════
 ('01 el circulo se pone VERDE con que coincida UNO de los tres campos, no los tres', 'TC-1119',
  "  if (iguales === hay) return { ok:true,  caso:'igual',   difieren:[] };",
  "  if (iguales > 0) return { ok:true,  caso:'igual',   difieren:[] };"),
 ('02 la FEVI se compara con UN decimal y no con el que se escribe: el verde no se alcanza', 'TC-1119',
  "  { id:'fevi',  k:'fevi', dec:0, rot:'FEVI' }",
  "  { id:'fevi',  k:'fevi', dec:1, rot:'FEVI' }"),
 ('03 el panel de cada vista se queda con la PRIMERA fila y no con la suya', 'TC-1119',
  "      const f = F.filter(x => x && x.mono && x.pfx === pfx)[0];\n      if (f) {\n        html = '<div style=\"font-size:10.5px;line-height:1.5;\">' +",
  "      const f = F.filter(x => x && x.mono)[0];\n      if (f) {\n        html = '<div style=\"font-size:10.5px;line-height:1.5;\">' +"),
 ('04 el escritor deja de llevar los dos volumenes: vuelve a escribir solo la FEVI', 'TC-1119',
  "  if (O.vfd != null || O.vfs != null) {",
  "  if (false) {"),
 ('05 el metodo es siempre «Simpson biplano», que es lo que la PARADA del lote 17 evitaba', 'TC-1119',
  "  const _met = O.met || 'Simpson biplano';",
  "  const _met = 'Simpson biplano';"),
 ('06 DE MAS: tocar el verde tambien borra el metodo, que la orden manda dejar', 'TC-1119',
  "      el.value = '';\n      el.dispatchEvent(new Event('input', { bubbles:true }));\n      el.dispatchEvent(new Event('change', { bubbles:true }));\n      n++;\n    });",
  "      el.value = '';\n      el.dispatchEvent(new Event('input', { bubbles:true }));\n      el.dispatchEvent(new Event('change', { bubbles:true }));\n      n++;\n    });\n    try { const _mm = document.getElementById('fevi_met');\n      if (_mm) { _mm.value = 'Simpson biplano'; _mm.dispatchEvent(new Event('change', { bubbles:true })); } } catch (x) {}"),
 ('07 vuelve el espejo del lote 19: la tabla se dibuja dos veces', 'TC-1119',
  "    quitar(id + '-espm');\n    const vistas = (typeof _vTodas === 'function') ? _vTodas() : [];\n    vistas.forEach(V => { quitar(((V && V.pfx) ? V.pfx : '') + id + '-esp'); });",
  "    const n0 = document.getElementById(id);\n    const vistas = (typeof _vTodas === 'function') ? _vTodas() : [];\n    vistas.forEach(V => {\n      const pfx = ((V && V.pfx) ? V.pfx : '');\n      const slot = document.getElementById(pfx + 'cine-der-slot');\n      if (!n0 || !slot || slot === n0.parentElement) { quitar(pfx + id + '-esp'); return; }\n      let e = document.getElementById(pfx + id + '-esp');\n      if (!e) { e = document.createElement('div'); e.id = pfx + id + '-esp';\n        e.setAttribute('data-med-res-esp', id); }\n      if (e.parentElement !== slot) slot.appendChild(e);\n      e.innerHTML = '';\n      const cl = n0.cloneNode(true);\n      try { cl.removeAttribute('id');\n        Array.prototype.forEach.call(cl.querySelectorAll('[id]'), x => x.removeAttribute('id')); } catch (x) {}\n      while (cl.firstChild) e.appendChild(cl.firstChild);\n    });"),
 ('08 DE MAS: la columna del volumen eyectivo gana su propio circulo', 'TC-1119',
  "      cel(num(f.m.vey), !f.mono) + (hayBsa ? cel(ix(f.m.vey), !f.mono) : '') +\n      cel(num(f.m.fevi), !f.mono) +\n      '<td style=\"padding:2px 6px;white-space:nowrap;\">' +",
  "      cel(num(f.m.vey), !f.mono) + (hayBsa ? cel(ix(f.m.vey), !f.mono) : '') +\n      '<td style=\"padding:2px 6px;\">' + (f.guardada ? '' : _simpCircHTML('vey', f.m, false)) + '</td>' +\n      cel(num(f.m.fevi), !f.mono) +\n      '<td style=\"padding:2px 6px;white-space:nowrap;\">' +"),
 # ══ TAREA 2 — el volumen de la AI ════════════════════════════════════════════════════════════
 ('09 el circulo vuelve a ir SOLO en la fila del biplano', 'TC-1120',
  "    const circ = (typeof _medCircHTML === 'function') ? _medCircHTML(ck, f.ml) : '';",
  "    const circ = (!f.mono && typeof _medCircHTML === 'function') ? _medCircHTML(ck, f.ml) : '';"),
 ('10 la clave de la A4C apunta a otro campo del informe', 'TC-1120',
  "  'aiv.a4c': 'ai_vol',      // la monoplanar de la apical de cuatro camaras",
  "  'aiv.a4c': 'ai_area',     // MUTADA"),
 # REAPUNTADA AL CERRAR EL LOTE. La primera version atacaba la NOTA chica y no el CIRCULO, asi que
 # no hacia lo que su rotulo decia y SOBREVIVIO siendo EQUIVALENTE: `_medCircNota` devuelve la cadena
 # vacia salvo que el campo del informe tenga valor, y en la escena no lo tiene. Peor: medir por que
 # sobrevivia destapo que el guardia atacado era un DEFECTO MIO -la fila de una sola ventana se
 # quedaba sin circulo, contra el «mismo patron que Simpson» de la orden-, asi que la conducta se
 # corrigio y la mutacion se da vuelta: hoy REVIERTE el arreglo y le saca el circulo al parcial.
 ('11 la fila de una sola ventana vuelve a quedarse SIN circulo en la tabla', 'TC-1120',
  "    const circ = (typeof _medCircHTML === 'function') ? _medCircHTML(ck, f.ml) : '';\n    const nota = (typeof _medCircNota === 'function') ? _medCircNota(ck, f.ml) : '';",
  "    const circ = (!it && typeof _medCircHTML === 'function') ? _medCircHTML(ck, f.ml) : '';\n    const nota = (!it && typeof _medCircNota === 'function') ? _medCircNota(ck, f.ml) : '';"),
 ('11b y la de su PANEL tambien, con lo que las dos superficies dejan de coincidir', 'TC-1120',
  "            _medCircHTML('aiv.' + (f.k || ''), f.ml) +",
  "            (it ? '' : _medCircHTML('aiv.' + (f.k || ''), f.ml)) +"),
 ('12 la pregunta de sustitucion vuelve a nombrar la FILA y no el CAMPO', 'TC-1120',
  "function _medCircRotApp(campo) {\n  if (String(campo).slice(0, 4) === 'aiv.') return 'Volumen AI';",
  "function _medCircRotApp(campo) {\n  if (false) return 'Volumen AI';"),
 # ══ TAREA 3 — los pares declarados ══════════════════════════════════════════════════════════
 ('13 el mapa pierde las dos distancias de la aorta', 'TC-1121',
  "  'ao.cayado':'diam_cayado',          // Diam cayado (mm) <-> mm\n  'ao.descend':'diam_ao_toracica',    // Diam Ao toracica descendente (mm) <-> mm",
  "  // MUTADA: las dos de la aorta, fuera"),
 ('14 DE MAS: la Vmax ET gana par, con el visor en m/s y el campo en cm/s', 'TC-1121',
  "  'tri.ondaS':'s_prime',              // S' tricuspideo (cm/s) <-> cm/s",
  "  'tri.ondaS':'s_prime', 'tri.vmaxEt':'et_e_vmax',   // MUTADA"),
 ('15 el mapa declarado se consulta PRIMERO y le roba el campo a una fuente vieja', 'TC-1121',
  "  try { if (_MED_APP_DECL[campo]) return _MED_APP_DECL[campo]; } catch (e) {}\n  return null;\n}",
  "  return null;\n}"),
 ('16 los pares declarados dejan de CEBARSE desde la app', 'TC-1121',
  "    try { for (const k in _MED_APP_DECL) if (_MED_APP_DECL[k]) o[k] = _MED_APP_DECL[k]; } catch (e) {}\n    return o;",
  "    return o;"),
 ('17 los campos nuevos quedan fuera del censo que repinta el circulo', 'TC-1121',
  "    try { sumar(_MED_APP_DECL); } catch (e) {}",
  "    try { void _MED_APP_DECL; } catch (e) {}"),
 ('18 las areas pasan a `f[3]`: ganan tres botones cableados a un prefijo sin oyente', 'TC-1122',
  "      fil.push([S.nom, v2 == null ? null : v2.toFixed(2), 'cm²', null, false, null, null,\n                'medida', null, 'area.' + S.m]);",
  "      fil.push([S.nom, v2 == null ? null : v2.toFixed(2), 'cm²', 'area.' + S.m, false, null, null,\n                'medida']);"),
 ('19 el circulo de un area se dibuja sin area trazada: el verde que BORRA el campo', 'TC-1122',
  "        ((_cir && (f[3] != null || f[1] != null)) ? _medCircHTML(_cir, f[1]) : '') + esc(f[0]) + '</td>' +",
  "        (_cir ? _medCircHTML(_cir, f[1]) : '') + esc(f[0]) + '</td>' +"),
 # REAPUNTADA AL CERRAR EL LOTE: la primera version le ponia `f[9]` a la fila del FAC y nada mas, y
 # SOBREVIVIO siendo EQUIVALENTE -medido: `_medAppCampo('area.fac')` devuelve null, asi que
 # `_medCircEstado` devuelve null y el circulo NO se dibuja-. Para que haga lo que su rotulo dice
 # tiene que declarar tambien el PAR, que es lo que esta version hace.
 # VA EN UNA SOLA MUTACION Y NO EN DOS, y lo dijo el barrido: partida, cada mitad es EQUIVALENTE
 # -el par declarado sin que la fila lo consuma no dibuja nada, y la fila con `f[9]` sin par declarado
 # tampoco, porque `_medAppCampo('area.fac')` devuelve null y `_medCircEstado` corta ahi-. El circulo
 # del FAC necesita las DOS cosas, asi que la mutacion las aplica juntas.
 ('20 DE MAS: la fila del FAC gana circulo, reusando el par de la fila de arriba', 'TC-1122',
  "    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada']);",
  "    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada', null, 'area.ai']);"),
 ('21 el valor de un area deja de filtrar por su estructura: las cuatro leen la ultima', 'TC-1122',
  "      (_medAreas || []).forEach(a2 => { if (a2 && a2.est === k && a2.cm2 != null) v = a2.cm2; });",
  "      (_medAreas || []).forEach(a2 => { if (a2 && a2.cm2 != null) v = a2.cm2; });"),
 ('22 las dos filas del VTI mitral apuntan al MISMO campo', 'TC-1123',
  "  'mit.vtiVm':'itv_mitral',           // VTI mitral de entrada - Doppler pulsado (cm) <-> cm",
  "  'mit.vtiVm':'em_vtimit',            // MUTADA"),
 ('23 el gradiente medio mitral vuelve a colgar del VTI PULSADO', 'TC-1123',
  "const _DOP_VTI_GRADMEDIO = { 'ao.vtiAo':'ao.gradMedio', 'mit.vtiVmCw':'mit.gradMedioVm',",
  "const _DOP_VTI_GRADMEDIO = { 'ao.vtiAo':'ao.gradMedio', 'mit.vtiVm':'mit.gradMedioVm',"),
 ('24 el AVM por continuidad vuelve a dividir por el VTI pulsado', 'TC-1123',
  "    ? _avaContinuidad(A.diam, A.vtiTsvi, M.vtiVmCw) : null;",
  "    ? _avaContinuidad(A.diam, A.vtiTsvi, M.vtiVm) : null;"),
 # ══ TAREA 4 — remedir ═══════════════════════════════════════════════════════════════════════
 ('25 la nota chica «en la app» deja de emitirse', 'TC-1124',
  "  return '<div style=\"font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;\">' +\n    'en la app: ' + escHtml(e.app.toFixed(1)) + '</div>';",
  "  return '';"),
 ('26 una medicion nueva sobre un campo cargado deja de PREGUNTAR: pisa sin avisar', 'TC-1124',
  "  return (app === vis)\n    ? { ok: true,  app: app, vis: vis, caso: 'igual' }\n    : { ok: false, app: app, vis: vis, caso: 'difiere' };",
  "  return (app === vis)\n    ? { ok: true,  app: app, vis: vis, caso: 'igual' }\n    : { ok: false, app: app, vis: vis, caso: 'cargar' };"),
 # ══ TAREA 5 — imagenes y videos ═════════════════════════════════════════════════════════════
 ('27 la barra se esconde por la MARCA de fija y no por el conteo de cuadros', 'TC-1125',
  "  const _unCuadro = !(L.cuadros > 1);",
  "  const _unCuadro = !!(V && V.esFija);"),
 ('28 DE MAS: tambien se esconden las flechas de CINELOOP, que son la unica forma de pasar de fija', 'TC-1125',
  "  ['cine-play', 'cine-slider', 'cine-num', 'cine-fprev', 'cine-fnext'].forEach(function (id) {",
  "  ['cine-play', 'cine-slider', 'cine-num', 'cine-fprev', 'cine-fnext', 'cine-prev', 'cine-next'].forEach(function (id) {"),
 ('29 la ✕ de arriba vuelve a sacar del PDF en silencio', 'TC-1126',
  "  if (typeof toast === 'function')\n    toast('🗂 1 imagen fuera del PDF — sigue en la biblioteca, abajo. Para eliminarla, usá su ✕ de ahí.');",
  "  void 0;"),
 ('30 la celda del cineloop deja de decir por que no tiene estrella', 'TC-1126',
  "                ' · La estrella de interés es de las imágenes fijas: un cineloop no la lleva.';",
  "                '';"),
 # ══ EL GATE DE LA TERNA — el hueco que el barrido destapo al cerrar el lote ══════════════════
 ('32 el camino de «difiere» vuelve a guardar SOLO la FEVI: los dos volumenes se pisan sin preguntar', 'TC-1119',
  "  const g = _simpPisarTernaOK(e, m, met);",
  "  const g = _simpPisarFEVIOK(m.fevi, met);"),
 ('33 el circulo se pone verde con DOS de los tres, que es el mismo agujero por el otro lado', 'TC-1119',
  "  if (iguales === hay) return { ok:true,  caso:'igual',   difieren:[] };",
  "  if (iguales >= hay - 1) return { ok:true,  caso:'igual',   difieren:[] };"),
 ('34 DE MAS: la pregunta de la terna sale TAMBIEN con los tres campos vacios', 'TC-1119',
  "  if (!e || !e.difieren || !e.difieren.length) return true;",
  "  if (!e) return true;"),
 ('31 DE MAS: el cineloop gana la estrella, que se guardaria en un slot que no existe', 'TC-1126',
  "      igSelAdornar(b, it);\n      grid.appendChild(b);\n      if (io) io.observe(b); else igImgPintarMiniatura(b);\n      return;",
  "      igImgAdornar(b, it);\n      grid.appendChild(b);\n      if (io) io.observe(b); else igImgPintarMiniatura(b);\n      return;"),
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

    orig = os.path.join(RAIZ, '.mut_l22_orig.html')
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
