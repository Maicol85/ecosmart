#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l52.py - barrido de MUTACIONES DIRIGIDAS del lote 52 (2026-12-26).

Cuatro reglas: la medicion queda prendida al pasar de imagen y sin herramienta elegida; las
cuatro areas con circulo desde el principio; la tabla de Simpson visible y vacia desde que se
toca la herramienta; y un solo «Guardar en biblioteca».

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l52.py              # todas
  python3 scripts/_mut_l52.py --solo 1,2   # algunas
  python3 scripts/_mut_l52.py --anclas     # SOLO verifica que las anclas emparejen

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
 # ── TAREA 1 — la medicion queda prendida al cambiar de imagen ────────────────────────────
 ('el paso vuelve a APAGAR la medicion, como antes del lote', 'TC-1257',
  "  if (_pasoDeLista) _vTodas().forEach(V => _vCon(V, () => { if (_medOn) _medSoltarHerr(); }));\n  else _vTodas().forEach(V => _vCon(V, () => { if (_medOn) medToggle(); }));",
  "  _vTodas().forEach(V => _vCon(V, () => { if (_medOn) medToggle(); }));"),
 ('el paso conserva la medicion pero NO suelta la herramienta', 'TC-1257',
  "function _medSoltarHerr() {\n  _medHerr = '';",
  "function _medSoltarHerr() {\n  _medHerr = 'dist';"),
 ('`medFijaAbrirIdx` deja de marcar el paso en el nav', 'TC-1257',
  "  _cineAbrir([fija], 'bib', { tipo: 'estudio', i: idx, paso: !!paso });",
  "  _cineAbrir([fija], 'bib', { tipo: 'estudio', i: idx, paso: false });"),
 # La MISMA linea, en la otra puerta de la grilla: `medImagenAbrir` es la que corre cuando el
 # slot no tiene original DICOM, que es el caso del fixture. La de `medFijaAbrirIdx` es su gemela
 # y queda declarada en L52-h: para pisarla hace falta un fixture con fija DICOM.
 ('`medImagenAbrir` deja de marcar el paso en el nav', 'TC-1257',
  "              { tipo: 'estudio', i: idx, paso: !!paso });",
  "              { tipo: 'estudio', i: idx, paso: false });"),
 ('`_cineNavIr` deja de decir que es un paso', 'TC-1257',
  "    if (typeof medFijaAbrirIdx === 'function') return !!medFijaAbrirIdx(lista[n], true);",
  "    if (typeof medFijaAbrirIdx === 'function') return !!medFijaAbrirIdx(lista[n]);"),
 ('DE MAS: el paso suelta tambien el GRUPO y esconde los cajones', 'TC-1257',
  "  _medHerr = '';\n  _medTrazo = null; _medPuntos = [];\n  _medHerrVolver = null;\n}",
  "  _medHerr = '';\n  _medGrupo = null;\n  _medTrazo = null; _medPuntos = [];\n  _medHerrVolver = null;\n}"),
 ('DE MAS: abrir un archivo desde la tira tambien conserva la medicion', 'TC-1257',
  "  const _pasoDeLista = !!(nav && nav.paso);",
  "  const _pasoDeLista = true;"),
 ('sin herramienta el clic deja de calibrar', 'TC-1257',
  "  if (!_medHerr) return _medCalibrando ? _medClic : null;",
  "  if (!_medHerr) return null;"),
 # ── TAREA 2 — las cuatro areas con circulo desde el principio ────────────────────────────
 ('`f[11]` vuelve a VERDADERO: las areas sin valor pierden su circulo', 'TC-1258',
  "'cm\u00b2', 'area.' + S.m, false, null, 0, 'medida', null, 'area.' + S.m, null, false]);",
  "'cm\u00b2', 'area.' + S.m, false, null, 0, 'medida', null, 'area.' + S.m, null, true]);"),
 ('DE MAS: el FAC del VD gana un par y dibuja circulo', 'TC-1258',
  "    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada']);",
  "    if (F) fil.push(['FAC VD (%)', F.fac.toFixed(0), '%', null, false, null, null, 'calculada', null, 'area.ai']);"),
 ('el globo del circulo vuelve a prometer que borra', 'TC-1258',
  "    ? ('En el informe: ' + e.app.toFixed(_dt) + '. Para cambiarlo o sacarlo, edit\u00e1 ese campo en el informe.')",
  "    ? ('En el informe: ' + e.app.toFixed(_dt) + '. Toc\u00e1 para BORRARLO del informe (el n\u00famero queda ac\u00e1).')"),
 ('DE MAS: el verde vuelve a BORRAR el campo del informe (revierte L44-c)', 'TC-1258',
  "  if (e.ok) {\n    _medCircRefrescar();\n    const _dv = e.app.toFixed(",
  "  if (e.ok) {\n    try { const _el0 = document.getElementById(_medAppCampo(campo));\n      if (_el0) { _el0.value = ''; _el0.dispatchEvent(new Event('input', { bubbles:true })); } } catch (x) {}\n    _medCircRefrescar();\n    const _dv = e.app.toFixed("),
 # ── TAREA 3 — la tabla de Simpson vacia, con su circulo rojo ─────────────────────────────
 ('el estado de la terna vuelve a devolver `null` sin par completo', 'TC-1259',
  "    if (vis == null) return { ok:false, caso:'vacio', difieren:[] };",
  "    if (vis == null) return null;"),
 ('la tabla vacia no se dibuja: vuelve el hueco', 'TC-1259',
  "  const vacia = (!filas.length && !parc.length);\n  if (vacia && soloPfx != null) return '';",
  "  const vacia = false;\n  if (!filas.length && !parc.length) return '';"),
 ('DE MAS: la tabla vacia se dibuja tambien en la columna de cada vista', 'TC-1259',
  "  if (vacia && soloPfx != null) return '';",
  "  if (false) return '';"),
 ('el pie pierde la frase que dice que llena la tabla', 'TC-1259',
  "      (vacia\n        ? 'Traz\u00e1 la di\u00e1stole y confirm\u00e1 con <b>\u00abListo\u00bb</b>: aparece el VFD. Al confirmar la ' +\n          's\u00edstole aparecen el VFS, el volumen de eyecci\u00f3n y la FEVI. '\n        : '') +",
  "      ('') +"),
 ('DE MAS: un parcial gana circulo y se podria integrar', 'TC-1259',
  "        '<td style=\"padding:2px 6px;\"></td>' +\n      '</tr>').join('');",
  "        '<td style=\"padding:2px 6px;\">' + ((typeof _simpCircHTML === 'function') ? _simpCircHTML('', f.m, false) : '') + '</td>' +\n      '</tr>').join('');"),
 # ── TAREA 4 — un solo «Guardar en biblioteca» ────────────────────────────────────────────
 ('vuelve el boton que exige el estudio guardado', 'TC-1260',
  "      (hayTabla ? b('cine-simp-limpiar-u', 'btn-ghost', '\U0001f5d1\ufe0f Limpiar',",
  "      (hayTabla ? b('cine-simp-bib-u', 'btn-ghost', '\U0001f4be Guardar en biblioteca', 'Guarda la tabla como archivo del estudio. NO sale en el PDF.') : '') +\n      (hayTabla ? b('cine-simp-limpiar-u', 'btn-ghost', '\U0001f5d1\ufe0f Limpiar',"),
 ('el boton que queda vuelve a llamarse «Incluir en PDF»', 'TC-1260',
  "b('cine-simp-pdf-u', 'btn-ghost', '\U0001f4be Guardar en biblioteca', 'Guarda la tabla como imagen entre las im\u00e1genes del estudio. Funciona con el estudio sin guardar.')",
  "b('cine-simp-pdf-u', 'btn-ghost', '\U0001f4c4 Incluir en PDF', 'Agrega la tabla como imagen a las del estudio, que son las que salen en el PDF.')"),
 ('DE MAS: el boton que queda se cablea al guardado que exige el estudio guardado', 'TC-1260',
  "      if (a === 'cine-simp-pdf-u')     { medSimpsonTablaPDF();                   return; }",
  "      if (a === 'cine-simp-pdf-u')     { medSimpsonTablaBiblioteca();            return; }"),
]


def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo, 1), 1

def main():
    base = md5(IDX)
    args = sys.argv[1:]
    solo = None
    if '--solo' in args:
        solo = set(int(x) for x in args[args.index('--solo') + 1].split(','))
    print('\n  MUTACIONES DEL LOTE 52 — %d\n  md5 del arbol: %s\n' % (len(MUT), base[:8]))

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

    orig = os.path.join(RAIZ, '.mut_l52_orig.html')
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
            mm = re.search(r'RESULTADO: (\d+)/(\d+)', sal)
            ok, tot = (int(mm.group(1)), int(mm.group(2))) if mm else (1, 1)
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
