# -*- coding: utf-8 -*-
"""LOTE 32 - barrido de mutaciones dirigidas.

REGLAS DE ESTA CASA, aplicadas aca:
  - corre en un WORKTREE y NUNCA sobre el arbol vivo; el md5 del vivo se compara antes y despues;
  - las ANCLAS se verifican ANTES de correr una sola mutacion: un ancla que no empareja
    sobrevive siempre y se lee igual que "no hay cobertura";
  - una mutacion no se puntua si la salida no trae RESULTADO: ahi el veredicto es NO CORRIO.

Uso:  python3 scripts/_mut_l32.py [--solo N]
"""
import hashlib, os, re, shutil, subprocess, sys

VIVO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart'
WT   = '/tmp/l32_mut'
CASOS = ['TC-1178', 'TC-1179', 'TC-1180', 'TC-1181']

def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]

# (nro, tarea, que hace, archivo, viejo, nuevo, casos que deberian caer)
MUT = [
 # ── TAREA 2: el dueno unico de la cadena ──
 (1, 'T2', 'el EROA pierde el cuadrado del radio',
  'index.html', '    R.eroaMm2 = 2 * Math.PI * rCm ** 2 * va / vmax * 100;',
  '    R.eroaMm2 = 2 * Math.PI * rCm * va / vmax * 100;', ['TC-1178', 'TC-1179', 'TC-1180']),
 (2, 'T2', 'el EROA en cm2 se MULTIPLICA por 100 en vez de dividirse',
  'index.html', '    R.eroaCm2 = R.eroaMm2 / 100;', '    R.eroaCm2 = R.eroaMm2 * 100;',
  ['TC-1178', 'TC-1179', 'TC-1180']),
 (3, 'T2', 'el radio en mm no se divide por 10: la unidad se pierde',
  'index.html', "    ? cr(o.rCm) : (rMm === null ? null : rMm / 10);",
  "    ? cr(o.rCm) : (rMm === null ? null : rMm);", ['TC-1178', 'TC-1179', 'TC-1180']),
 (4, 'T2', 'DE MAS: frDenom gana un valor por omision, que es lo que el dueno NO puede decidir',
  'index.html', "  if (vr !== null && vs !== null && (o.frDenom === 'mas-vs' || o.frDenom === 'vs')) {\n    R.frPct = vr / (o.frDenom === 'vs' ? vs : (vr + vs)) * 100;",
  "  if (vr !== null && vs !== null) {\n    R.frPct = vr / (o.frDenom === 'vs' ? vs : (vr + vs)) * 100;",
  ['TC-1178']),
 (5, 'T2', 'DE MAS: el dueno FILTRA el infinito, que es lo que tiraba un TypeError sobre .toFixed',
  'index.html', '    return Number.isNaN(n) ? null : n;', '    return isFinite(n) ? n : null;',
  ['TC-1178']),
 (6, 'T2', 'DE MAS: el dueno deja de ser puro y escribe un campo del formulario',
  'index.html', '  const R = { eroaMm2: null, eroaCm2: null, volrMl: null, frPct: null };',
  "  const R = { eroaMm2: null, eroaCm2: null, volrMl: null, frPct: null };\n  try { document.getElementById('pisa_r').value = String(o.rMm || ''); } catch (e) {}",
  ['TC-1178']),
 (7, 'T2', 'la FR mitral pasa a usar el denominador AORTICO -- la mitral copiada a la aortica, al reves',
  'index.html', "        const fr = _pisaCadena({ volrMl: PF(volR), vsMl: PF(vsv), frDenom: 'mas-vs' }).frPct.toFixed(0);",
  "        const fr = _pisaCadena({ volrMl: PF(volR), vsMl: PF(vsv), frDenom: 'vs' }).frPct.toFixed(0);",
  ['TC-1178', 'TC-1179']),
 (8, 'T2', 'el Vol-R del exportador de Excel deriva del EROA SIN redondear',
  'index.html', '                           if (iitv) volr = _pisaCadena({ eroaCm2: Number(eroa.toFixed(1))/100,',
  '                           if (iitv) volr = _pisaCadena({ eroaCm2: eroa/100,', ['TC-1178']),
 (9, 'T2', 'el EROA mitral de la pantalla pierde la conversion de la Vmax a cm/s',
  'index.html', '    const eroa = _pisaCadena({ rMm: pisaR, valiasCms: pisaVal, vmaxCms: vmaxIMcms }).eroaMm2.toFixed(1);',
  '    const eroa = _pisaCadena({ rMm: pisaR, valiasCms: pisaVal, vmaxCms: vmaxIM }).eroaMm2.toFixed(1);',
  ['TC-1178', 'TC-1179']),
 # ── TAREA 3: las filas calculadas del visor ──
 (10, 'T3', 'el Vol-R mitral del visor deriva del EROA SIN redondear: el visor y el informe se separan',
  'index.html', '        const _vIm = _pisaCadena({ eroaCm2: Number(_eIm.toFixed(1)) / 100,',
  '        const _vIm = _pisaCadena({ eroaCm2: _eIm / 100,', ['TC-1179']),
 (11, 'T3', 'la FR del visor deriva del Vol-R y del VSV SIN redondear',
  'index.html', "            const _fr = _pisaCadena({ volrMl: Number(_vIm.toFixed(1)),\n                                      vsMl: Number(_vs.toFixed(1)),",
  "            const _fr = _pisaCadena({ volrMl: _vIm,\n                                      vsMl: _vs,", ['TC-1179']),
 (12, 'T3', 'la Vmax del visor NO se convierte a cm/s antes de entrar a la cuenta',
  'index.html', '      const cms = x => (x > 0) ? (x * CMS_POR_MS) : null;',
  '      const cms = x => (x > 0) ? x : null;', ['TC-1179', 'TC-1180']),
 (13, 'T3', 'la FR se dibuja sin exigir el volumen sistolico del TSVI',
  'index.html', '          if (_vs != null && isFinite(_vs) && _vs > 0) {',
  '          if (true) {', ['TC-1179']),
 (14, 'T3', 'la fila del EROA mitral dice cm2 en vez de mm2',
  'index.html', "    add('EROA por PISA', n(D.eroaIm, 1), 'mm²', '2π × radio PISA² × Valiasing ÷ Vmax IM');",
  "    add('EROA por PISA', n(D.eroaIm, 1), 'cm²', '2π × radio PISA² × Valiasing ÷ Vmax IM');",
  ['TC-1179']),
 (15, 'T3', 'la fila de la FR deja de decir que su denominador sale del TSVI de la aortica',
  'index.html', "        'Vol-R ÷ (Vol-R + vol. sistólico del TSVI), con el Diam TSVI y el VTI TSVI de la aórtica');",
  "        'Vol-R ÷ (Vol-R + vol. sistólico del TSVI)');", ['TC-1179']),
 (16, 'T3', 'DE MAS: la tricuspide gana una fila de fraccion regurgitante, que ninguna fuente respalda',
  'index.html', "    add('Vol. regurgitante', n(D.volrIt, 1), 'mL', 'EROA × VTI IT');",
  "    add('Vol. regurgitante', n(D.volrIt, 1), 'mL', 'EROA × VTI IT');\n    add('Fracción regurgitante', n(D.volrIt, 0), '%', 'inventada');",
  ['TC-1180']),
 (17, 'T3', 'el Vol-R mitral se dibuja sin exigir el VTI del jet',
  'index.html', "        const _vIm = _pisaCadena({ eroaCm2: Number(_eIm.toFixed(1)) / 100,\n                                   vtiCm: (M.vtiIm > 0 ? M.vtiIm : null) }).volrMl;",
  "        const _vIm = _pisaCadena({ eroaCm2: Number(_eIm.toFixed(1)) / 100,\n                                   vtiCm: (M.vtiIm > 0 ? M.vtiIm : 1) }).volrMl;",
  ['TC-1179']),
 # ── TAREA 5: los cuatro cables ──
 (18, 'T5', 'revierte el cable: el THP mitral vuelve a quedarse sin banda',
  'index.html', "  'mit.pht':'thp',              // dueño: EM_BANDA_PLAUS.thp", "  'mit.phtX':'thp',              // dueño: EM_BANDA_PLAUS.thp", ['TC-1181']),
 (19, 'T5', 'revierte el respaldo: _dopBanda deja de consultar los duenos que no estan en las dos tablas',
  'index.html', '    const otra = _DOP_BANDA_OTRA[k];\n    if (otra) { const b = otra(); if (b) return b; }',
  '', ['TC-1181']),
 (20, 'T5', 'DE MAS: el THP mitral toma la banda del PHT AORTICO, que es la objecion que la nota documenta',
  'index.html', "  'mit.pht':'thp',              // dueño: EM_BANDA_PLAUS.thp", "  'mit.pht':'ia_pht',              // dueño: EM_BANDA_PLAUS.thp", ['TC-1181']),
 (21, 'T5', 'DE MAS: el THP tricuspideo toma el par del dueno MITRAL en vez del suyo',
  'index.html', "  'tri.thpVt':'et_thp',         // dueño: ET_CRIT.thp.banda", "  'tri.thpVt':'thp',         // dueño: ET_CRIT.thp.banda", ['TC-1181']),
 (22, 'T5', 'DE MAS: el TDE mitral toma el 40-500 de la funcion diastolica, que la orden prohibe',
  'index.html', "  'tri.ondaA':'dt_onda_a'       //", "  'mit.tde':'tde',\n  'tri.ondaA':'dt_onda_a'       //", ['TC-1181']),
 (23, 'T5', 'DE MAS: el techo de la onda E mitral se sube a 300, que es el numero que la orden proponia',
  'index.html', '  onda_e:[10,250], onda_a:[5,250],', '  onda_e:[10,300], onda_a:[5,250],', ['TC-1181']),
 (24, 'T5', 'las ondas tricuspideas apuntan a los campos MITRALES en vez de a los suyos',
  'index.html', "  'tri.ondaE':'dt_onda_e',      //", "  'tri.ondaE':'onda_e',      //", ['TC-1181']),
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
        shutil.rmtree(WT, ignore_errors=True)
    r = subprocess.run(['git', 'worktree', 'add', '-f', '--detach', WT, 'HEAD'],
                       cwd=VIVO, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit('no pude crear el worktree:\n' + r.stderr)

    base = {}
    for f in sorted(set(m[3] for m in MUT)):
        base[f] = open(os.path.join(WT, f), encoding='utf-8', newline='').read()

    # ── las anclas, ANTES de correr una sola mutacion ──
    malas = []
    for (n, t, q, f, v, nv, cs) in MUT:
        c = base[f].count(v)
        if c != 1:
            malas.append('%2d %s empareja %d veces: %r' % (n, t, c, v[:90]))
    if malas:
        print('\nABORTA: anclas que no emparejan exactamente una vez:')
        for m in malas:
            print('  ' + m)
        sys.exit(1)
    print('las %d anclas emparejan exactamente una vez\n' % len(MUT))

    res = []
    for (n, t, q, f, v, nv, cs) in MUT:
        if solo is not None and n != solo:
            continue
        open(os.path.join(WT, f), 'w', encoding='utf-8', newline='').write(base[f].replace(v, nv))
        salidas, caidos, nocorrio = [], [], False
        for c in cs:
            try:
                r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', c],
                                   cwd=WT, capture_output=True, text=True, timeout=900)
                out = r.stdout + r.stderr
            except subprocess.TimeoutExpired:
                out = ''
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
        open(os.path.join(WT, f), 'w', encoding='utf-8', newline='').write(base[f])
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
