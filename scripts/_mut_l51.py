#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l51.py - barrido de MUTACIONES DIRIGIDAS del lote 51 (2026-12-25).

La aorta en el informe: normal en UNA frase y sin diametros; dilatada nombrando SOLO el
segmento afectado con su valor. El dueno unico es `aoPapel`.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l51.py              # todas
  python3 scripts/_mut_l51.py --solo 1,2   # algunas
  python3 scripts/_mut_l51.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA: si el
suite no arranca, stdout queda vacio y TODAS saldrian «sobrevivio», indistinguible de «no hay
cobertura». LAS ANCLAS SE VERIFICAN ANTES DE CORRER.

LAS QUE NO REVIERTEN NADA LA APLICAN DE MAS: existen porque las condiciones que las matan son
CONTROLES NEGATIVOS, y un control negativo que ninguna mutacion puede romper no prueba nada.

MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) - el texto viejo tiene que aparecer EXACTAMENTE una vez.
MUT = [
 ('la frase de normalidad vuelve a listar los diametros', 'TC-1252',
  "const AO_PAPEL_NORMAL     = 'Aorta de calibre normal.';",
  "const AO_PAPEL_NORMAL     = 'Aorta de calibre normal (listado).';"),
 ('la frase narrativa de normalidad cambia', 'TC-1252',
  "const AO_PAPEL_NORMAL_NAR = 'La aorta es de calibre normal.';",
  "const AO_PAPEL_NORMAL_NAR = 'La aorta toracica es de calibre normal.';"),
 ('el narrativo publica la frase conciso en vez de la suya', 'TC-1252',
  '  return { dil: [], txt: AO_PAPEL_NORMAL, nar: AO_PAPEL_NORMAL_NAR };',
  '  return { dil: [], txt: AO_PAPEL_NORMAL, nar: AO_PAPEL_NORMAL };'),
 ('el sujeto de la raiz pasa a ser generico', 'TC-1253',
  "  ao_sin:           Object.freeze({ suj:'Ra\\u00edz de aorta',              art:'la ', parte:'porci\\u00f3n sinusal' }),",
  "  ao_sin:           Object.freeze({ suj:'Aorta',              art:'la ', parte:'porci\\u00f3n sinusal' }),"),
 ('la raiz deja de nombrar la porcion sinusal', 'TC-1253',
  "art:'la ', parte:'porci\\u00f3n sinusal' }),",
  "art:'la ' }),"),
 ('la union sinotubular toma el sujeto de la raiz', 'TC-1253',
  "  ao_st:            Object.freeze({ suj:'Uni\\u00f3n sinotubular',          art:'la ' }),",
  "  ao_st:            Object.freeze({ suj:'Ra\\u00edz de aorta',          art:'la ' }),"),
 ('la ascendente toma el sujeto de la raiz', 'TC-1253',
  "  ao_tub:           Object.freeze({ suj:'Aorta ascendente',           art:'la ' }),",
  "  ao_tub:           Object.freeze({ suj:'Ra\\u00edz de aorta',           art:'la ' }),"),
 ('el cayado pierde su articulo masculino', 'TC-1254',
  "  diam_cayado:      Object.freeze({ suj:'Cayado a\\u00f3rtico',             art:'el ' }),",
  "  diam_cayado:      Object.freeze({ suj:'Cayado a\\u00f3rtico',             art:'la ' }),"),
 ('la descendente cambia de rotulo', 'TC-1253',
  "  diam_ao_toracica: Object.freeze({ suj:'Aorta tor\\u00e1cica descendente', art:'la ' })",
  "  diam_ao_toracica: Object.freeze({ suj:'Ao tor\\u00e1cica descendente', art:'la ' })"),
 ('el adjetivo se escribe a mano y la Figura 5 pierde su frase', 'TC-1253',
  "  return d.suj + ' ' + aoSegDicho(m.sg) + ' (' +",
  "  return d.suj + ' ' + 'dilatada' + ' (' +"),
 ('el narrativo escribe el adjetivo a mano', 'TC-1254',
  "         aoSegDicho(m.sg) +\n         (d.parte ? ', con un di\\u00e1metro a nivel de los ' + m.sg.med + ' de ' : ', de ') +",
  "         'dilatada' +\n         (d.parte ? ', con un di\\u00e1metro a nivel de los ' + m.sg.med + ' de ' : ', de ') +"),
 ('el narrativo deja de nombrar el sitio de la raiz', 'TC-1254',
  "(d.parte ? ', con un di\\u00e1metro a nivel de los ' + m.sg.med + ' de ' : ', de ') +",
  "(d.parte ? ', de ' : ', de ') +"),
 ('el narrativo no baja la inicial del sujeto', 'TC-1254',
  "  return d.art + d.suj.charAt(0).toLowerCase() + d.suj.slice(1) + ' se encuentra ' +",
  "  return d.art + d.suj + ' se encuentra ' +"),
 ('el narrativo no arranca en mayuscula', 'TC-1254',
  '             nar: nar.charAt(0).toUpperCase() + nar.slice(1) };',
  '             nar: nar };'),
 ('el narrativo encadena con punto en vez de punto y coma', 'TC-1254',
  "    const nar = dil.map(aoSegFraseNar).filter(Boolean).join('; ') + '.';",
  "    const nar = dil.map(aoSegFraseNar).filter(Boolean).join('. ') + '.';"),
 # OJO: la primera version de esta mutacion era INERTE y sobrevivio por eso, no por falta de
 # cobertura: sacaba la guarda m.porIda de _aoPapelIda, y aoSegsMedidos ya pone `ida` en NULL
 # cuando el indice no voto, asi que el resultado era identico. Una mutacion que no muta se lee
 # igual que «no hay cobertura». Esta version CALCULA el indice de mas.
 ('el indice se nombra SIEMPRE, no solo cuando vota (de mas)', 'TC-1255',
  'function _aoPapelIda(m) {\n  return (m && m.porIda && m.ida != null',
  'function _aoPapelIda(m) {\n  if (m && !m.porIda && m.sg) { m = { sg: m.sg, val: m.val, porIda: true, ida: aoSegIda(m.sg, m.val) }; }\n  return (m && m.porIda && m.ida != null'),
 ('el indice NUNCA se nombra', 'TC-1255',
  "    ? ', \\u00edndice de dimensi\\u00f3n a\\u00f3rtica ' + aoIdaTxt(m.ida) + ' mm/m\\u00b2' : '';",
  "    ? '' : '';"),
 ('el indice del narrativo NUNCA se nombra', 'TC-1255',
  "    ? ' e \\u00edndice de dimensi\\u00f3n a\\u00f3rtica ' + aoIdaTxt(m.ida) + ' mm/m\\u00b2' : '';",
  "    ? '' : '';"),
 ('el indice pierde su decimal', 'TC-1255',
  "    ? ', \\u00edndice de dimensi\\u00f3n a\\u00f3rtica ' + aoIdaTxt(m.ida) + ' mm/m\\u00b2' : '';",
  "    ? ', \\u00edndice de dimensi\\u00f3n a\\u00f3rtica ' + Math.round(m.ida) + ' mm/m\\u00b2' : '';"),
 ('con un segmento dilatado el papel vuelve a listar los normales (de mas)', 'TC-1253',
  "             txt: dil.map(aoSegFrase).filter(Boolean).join('. ') + '.',",
  "             txt: dil.map(aoSegFrase).filter(Boolean).join('. ') + '.' + ' ' + med.filter(function(x){ return !x.dil && !x.fuera && !x.sinSexo; }).map(function(x){ return x.sg.lblC + ' ' + x.val + ' mm'; }).join(', ') + ' de calibre normal.',"),
 ('solo se nombra el PRIMER segmento dilatado', 'TC-1254',
  '    return { dil: dil,\n             txt: dil.map(aoSegFrase)',
  '    return { dil: dil.slice(0, 1),\n             txt: dil.slice(0, 1).map(aoSegFrase)'),
 ('un segmento SIN CLASIFICAR deja afirmar normalidad (el grave)', 'TC-1256',
  '  if (med.some(function (x) { return x.fuera || x.sinSexo; })) return { dil: [], txt: null, nar: null };',
  '  if (false) return { dil: [], txt: null, nar: null };'),
 ('solo el FUERA de rango bloquea, el sin sexo no', 'TC-1256',
  '  if (med.some(function (x) { return x.fuera || x.sinSexo; }))',
  '  if (med.some(function (x) { return x.fuera; }))'),
 ('solo el SIN SEXO bloquea, el fuera de rango no', 'TC-1256',
  '  if (med.some(function (x) { return x.fuera || x.sinSexo; }))',
  '  if (med.some(function (x) { return x.sinSexo; }))'),
 ('sin un solo segmento medido se afirma normalidad', 'TC-1256',
  '  if (!med.length) return null;',
  '  if (!med.length) return { dil: [], txt: AO_PAPEL_NORMAL, nar: AO_PAPEL_NORMAL_NAR };'),
 ('el sin clasificar vuelve a publicar el diametro pelado', 'TC-1256',
  'return { dil: [], txt: null, nar: null };',
  "return { dil: [], txt: 'Aorta: ' + med.filter(function(x){ return x.fuera || x.sinSexo; }).map(function(x){ return x.sg.lblC + ' ' + x.val + ' mm'; }).join(', ') + '.', nar: null };"),
 ('el emisor pierde el fenotipo de la bicuspide cuando la aorta calla', 'TC-1256',
  "    } else if (_aoFeno) {\n      inf.push(_aoFeno.replace(/^\\s+/, ''));\n    }",
  '    }'),
 ('el emisor deja de pegar el fenotipo a la frase de la aorta', 'TC-1256',
  '      inf.push(estiloPick(_aoP.txt, _aoP.txt, _aoP.nar) + _aoFeno);',
  '      inf.push(estiloPick(_aoP.txt, _aoP.txt, _aoP.nar));'),
 ('el EN SUMA emite por TODOS los medidos y no solo por los dilatados', 'TC-1253',
  '    if (_aoP && _aoP.dil.length) {',
  '    if (_aoP) { _aoP.dil = aoSegsMedidos();'),
 ('CORTE: el de la raiz en la mujer baja a 34', 'TC-1253',
  'const AO_DIL_MM = Object.freeze({ M: 40, F: 36 });',
  'const AO_DIL_MM = Object.freeze({ M: 40, F: 34 });'),
 ('CORTE: el del indice sube a 24', 'TC-1255',
  'const AO_IDA_MAX = 22;',
  'const AO_IDA_MAX = 24;'),
 ('CORTE: el operador de la Figura 5 pasa a incluir el valor', 'TC-1253',
  '  return sg && sg.incRef ? (x >= r) : (x > r);',
  '  return (x >= r);'),
 ('CORTE: el del cayado y el de la descendente se mueven', 'TC-1253',
  'const AO_REF = Object.freeze({ sin: 40, st: 38, tub: 40, cay: 40, desc: 35 });',
  'const AO_REF = Object.freeze({ sin: 40, st: 38, tub: 40, cay: 42, desc: 37 });'), # El mapa se consume POR SEGMENTO: sacarle una entrada deja a ese segmento sin sujeto, y con la
 # guarda del punto solo el informe no lo nombra en vez de publicar «.».
 ('la aorta ascendente pierde su entrada en AO_PAPEL_SEG', 'TC-1253',
  "  ao_tub:           Object.freeze({ suj:'Aorta ascendente',           art:'la ' }),",
  "  ao_tubX:          Object.freeze({ suj:'Aorta ascendente',           art:'la ' }),"),
 # Y el sujeto se lee del mapa y no se arma de `sg.lblC`: con la clave rota, ninguno se nombra.
 ('aoSegFrase busca el sujeto con una clave que no existe', 'TC-1253',
  "function aoSegFrase(m) {\n  if (!m || !m.sg) return null;\n  const d = AO_PAPEL_SEG[m.sg.k];",
  "function aoSegFrase(m) {\n  if (!m || !m.sg) return null;\n  const d = AO_PAPEL_SEG['nada'];"),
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
    print('\n  MUTACIONES DEL LOTE 51 — %d\n  md5 del arbol: %s\n' % (len(MUT), base[:8]))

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

    orig = os.path.join(RAIZ, '.mut_l51_orig.html')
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
