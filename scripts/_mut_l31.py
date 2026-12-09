# -*- coding: utf-8 -*-
"""LOTE 31 - barrido de mutaciones dirigidas.

REGLAS DE ESTA CASA, aplicadas aca:
  - corre en un WORKTREE y NUNCA sobre el arbol vivo; el md5 del vivo se compara antes y despues;
  - las 15 ANCLAS se verifican ANTES de correr una sola mutacion: un ancla que no empareja
    sobrevive siempre y se lee igual que "no hay cobertura";
  - una mutacion no se puntua si la salida no trae RESULTADO: ahi el veredicto es NO CORRIO, que
    es lo que el scorer de esta casa reporto como siete falsos "sobrevivio" una vez.

Uso:  python3 scripts/_mut_l31.py [--solo N]
"""
import hashlib, os, re, shutil, subprocess, sys

VIVO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart'
WT   = '/tmp/l31_mut'
CASOS = ['TC-1175', 'TC-1176', 'TC-1177']

def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]

# (nro, tarea, que hace, archivo, viejo, nuevo, casos que deberian caer)
MUT = [
 (1, 'T2', 'revierte el arreglo: la nota vuelve a empatar el z-index del panel',
  'index.html', 'position:fixed;z-index:325;', 'position:fixed;z-index:320;', ['TC-1175']),
 (2, 'T2', 'DE MAS: la nota queda por DEBAJO del panel (319 contra 320)',
  'index.html', 'position:fixed;z-index:325;', 'position:fixed;z-index:319;', ['TC-1175']),
 (3, 'T2', 'DE MAS: el panel sube por encima de la nota (326 contra 325)',
  'index.html', '    position: fixed; z-index: 320; right: 16px; top: 76px;',
  '    position: fixed; z-index: 326; right: 16px; top: 76px;', ['TC-1175']),
 (4, 'T3', 'el cajon se inserta sin que el dueno unico escriba el estado de arranque',
  'index.html', '  oriMaxPoner(false);\n  oriRender();', '  oriRender();', ['TC-1176']),
 (5, 'T3', 'oriMaxPoner deja de escribir el aria-pressed',
  'index.html', "  const et = on ? 'Volver al tama\\u00f1o normal del panel' : 'Agrandar el panel';\n  b.setAttribute('aria-pressed', on ? 'true' : 'false');",
  "  const et = on ? 'Volver al tama\\u00f1o normal del panel' : 'Agrandar el panel';", ['TC-1176']),
 (6, 'T3', 'el glifo no cambia con el estado',
  'index.html', "  b.textContent = on ? '\\u2921' : '\\u2922';", "  b.textContent = '\\u2922';", ['TC-1176']),
 (7, 'T3', 'la etiqueta accesible no cambia con el estado',
  'index.html', "  const et = on ? 'Volver al tama\\u00f1o normal del panel' : 'Agrandar el panel';",
  "  const et = 'Agrandar el panel';", ['TC-1176']),
 (8, 'T3', 'el CSS del agrandado no libera el tope de alto',
  'index.html', '    width: auto !important; max-width: none !important; max-height: none !important;',
  '    width: auto !important; max-width: none !important;', ['TC-1176']),
 (9, 'T3', 'DE MAS: el boton se oculta en CUALQUIER ancho, no solo en el celular',
  'index.html', '  @media (max-width: 560px) { [data-ori-cajon] .ori-agrandar { display: none !important; } }',
  '  [data-ori-cajon] .ori-agrandar { display: none !important; }', ['TC-1176']),
 (10, 'T3', 'DE MAS: el boton lleva un id, que es lo que lo metia al censo de controles',
  'index.html', "  bm.type = 'button'; bm.className = 'btn btn-ghost ori-agrandar';",
  "  bm.type = 'button'; bm.className = 'btn btn-ghost ori-agrandar'; bm.id = 'ori-max';", ['TC-1176']),
 (11, 'T3', 'DE MAS: el boton se pone DESPUES de la cruz',
  'index.html', '  cab.appendChild(h4); cab.appendChild(bm); cab.appendChild(x);',
  '  cab.appendChild(h4); cab.appendChild(x); cab.appendChild(bm);', ['TC-1176']),
 (12, 'T3', 'revierte la escalera: el Escape deja de preguntar si hay una nota abierta',
  'index.html', '    if (ev.__oriNotaViva) return;\n    if (oriMaxEstado()) { oriMaxPoner(false); return; }',
  '    if (oriMaxEstado()) { oriMaxPoner(false); return; }', ['TC-1177']),
 (13, 'T3', 'el Escape CIERRA en vez de restaurar cuando el panel esta agrandado',
  'index.html', '    if (oriMaxEstado()) { oriMaxPoner(false); return; }\n    oriCerrar();',
  '    oriCerrar();', ['TC-1177']),
 (14, 'T3', 'el observador se registra en BURBUJA, asi que mira DESPUES de que la nota se cerro',
  'index.html', "  document.addEventListener('keydown', _oriNotaViva, true);",
  "  document.addEventListener('keydown', _oriNotaViva, false);", ['TC-1177']),
 (15, 'T3', 'el observador de captura NO se retira al cerrar el panel',
  'index.html', "  if (_oriNotaViva) { try { document.removeEventListener('keydown', _oriNotaViva, true); } catch (e) {} _oriNotaViva = null; }",
  "  if (_oriNotaViva) { _oriNotaViva = null; }", ['TC-1177']),
]

def main():
    solo = None
    if '--solo' in sys.argv:
        solo = int(sys.argv[sys.argv.index('--solo') + 1])

    vivo_antes = md5(os.path.join(VIVO, 'index.html'))
    print('md5 del arbol VIVO antes del barrido:', vivo_antes)

    if os.path.isdir(WT):
        subprocess.run(['git', 'worktree', 'remove', '--force', WT], cwd=VIVO,
                       capture_output=True)
    subprocess.run(['git', 'worktree', 'add', '-f', WT, 'HEAD'], cwd=VIVO,
                   check=True, capture_output=True)
    # el archivo de casos del arbol vivo, que es el que trae los tres casos nuevos
    shutil.copy(os.path.join(VIVO, 'scripts/test_clinico.mjs'),
                os.path.join(WT, 'scripts/test_clinico.mjs'))
    base = {}
    for f in ('index.html',):
        base[f] = open(os.path.join(WT, f), encoding='utf-8').read()

    # ── LAS ANCLAS, VERIFICADAS ANTES DE CORRER UNA SOLA MUTACION ──
    print('\n--- verificacion de las 15 anclas ---')
    malas = []
    for (n, t, q, f, v, nv, cs) in MUT:
        c = base[f].count(v)
        ok = (c == 1)
        print('%2d %s  ancla x%d  %s  %s' % (n, t, c, 'OK ' if ok else 'MAL', q[:62]))
        if not ok:
            malas.append(n)
    if malas:
        print('\nANCLAS QUE NO EMPAREJAN UNA SOLA VEZ:', malas, '-- el barrido NO corre')
        sys.exit(1)
    print('las 15 anclas emparejan exactamente una vez\n')

    res = []
    for (n, t, q, f, v, nv, cs) in MUT:
        if solo is not None and n != solo:
            continue
        open(os.path.join(WT, f), 'w', encoding='utf-8').write(base[f].replace(v, nv))
        salidas, caidos, nocorrio = [], [], False
        for c in cs:
            r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', c],
                               cwd=WT, capture_output=True, text=True, timeout=900)
            out = r.stdout + r.stderr
            if 'RESULTADO' not in out:
                nocorrio = True
                salidas.append(c + ':SIN RESULTADO')
                continue
            m = re.search(r'RESULTADO:\s*(\d+)/(\d+)', out)
            paso = bool(m) and m.group(1) == m.group(2)
            if not paso:
                caidos.append(c)
            cond = re.findall(r'condicion: «([^»]+)»', out)
            salidas.append('%s:%s%s' % (c, 'PASA' if paso else 'CAE',
                                        (' [' + ' | '.join(cond[:3]) + ']') if cond else ''))
        open(os.path.join(WT, f), 'w', encoding='utf-8').write(base[f])
        ver = 'NO CORRIO' if nocorrio else ('MUERTA' if caidos else 'SOBREVIVIO')
        res.append((n, t, ver, q, salidas))
        print('%2d %s  %-10s %s' % (n, t, ver, q))
        for s in salidas:
            print('        ' + s)

    vivo_desp = md5(os.path.join(VIVO, 'index.html'))
    print('\nmd5 del arbol VIVO despues del barrido:', vivo_desp,
          '(identico)' if vivo_desp == vivo_antes else '*** CAMBIO ***')
    muertas = sum(1 for r in res if r[2] == 'MUERTA')
    print('RESUMEN: %d/%d muertas | %d sobrevivientes | %d no corrieron' % (
        muertas, len(res),
        sum(1 for r in res if r[2] == 'SOBREVIVIO'),
        sum(1 for r in res if r[2] == 'NO CORRIO')))
    for r in res:
        if r[2] != 'MUERTA':
            print('  !! %d %s: %s' % (r[0], r[2], r[3]))

if __name__ == '__main__':
    main()
