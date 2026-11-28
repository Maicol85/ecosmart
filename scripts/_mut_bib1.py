#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_bib1.py - barrido de MUTACIONES DIRIGIDAS del lote BIB-1 (2026-11-28).

El lote corrige UNA causa raiz con DOS capas, asi que las mutaciones atacan las dos:
  CAPA 1 - el indice de cada ficha lo escribe la lista completa, una vez, antes de cualquier
           reparto en grupos, y `tarjeta` lo LEE de la ficha en vez de recibirlo de su `map`.
  CAPA 2 - al enganchar, si el id del nodo no coincide con el de la ficha resuelta, la tarjeta
           queda SIN manejadores y lo dice en la consola.

Cada mutacion revierte una de las dos -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_bib1.py              # todas
  python3 scripts/_mut_bib1.py --solo 1,2   # algunas
  python3 scripts/_mut_bib1.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA: si el
suite no arranca, stdout queda vacio y TODAS saldrian «sobrevivio», indistinguible de «no hay
cobertura». LAS ANCLAS SE VERIFICAN ANTES DE CORRER.

TRES NO REVIERTEN NADA: LA APLICAN DE MAS. Existen porque las condiciones que las matan son
CONTROLES NEGATIVOS -que ninguna tarjeta quede MUDA, que las dos fijas lleven el boton del PDF y
ningun cineloop, y que con SOLO cineloops las miniaturas sigan abriendo lo suyo-, y un control
negativo que ninguna mutacion puede romper no prueba nada.

MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) - `viejo` tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # ══ CAPA 1 · EL DUENIO UNICO DEL INDICE ══
 ('01 revierte el defecto exacto: `tarjeta` vuelve a recibir el indice de su propio map', 'TC-1080',
  "  const tarjeta = (f) => {\n    const i = f._i;",
  "  const tarjeta = (f, i) => {"),
 ('02 el mismo, medido desde la X y el PDF', 'TC-1081',
  "      const grilla = fs => '<div style=\"display:flex;gap:10px;flex-wrap:wrap;\">' +\n        fs.map(tarjeta).join('') + '</div>';",
  "      const grilla = fs => '<div style=\"display:flex;gap:10px;flex-wrap:wrap;\">' +\n        fs.map(function (f, i) { return tarjeta(Object.assign({}, f, { _i: i })); }).join('') + '</div>';"),
 ('03 el indice se escribe POR GRUPO en vez de sobre la lista completa', 'TC-1084',
  "  fichas.forEach((f, k) => { f._i = k; });",
  "  (function () { const es = f => f && (f.clase === 'cine' || f.clase === 'cinepend');\n    fichas.filter(f => !es(f)).forEach((f, k) => { f._i = k; });\n    fichas.filter(es).forEach((f, k) => { f._i = k; }); })();"),
 ('04 el indice no se escribe: la tarjeta sale con undefined', 'TC-1080',
  "  fichas.forEach((f, k) => { f._i = k; });",
  "  void fichas;"),
 ('05 el indice se corre en uno: un desplazamiento chico abre la de al lado', 'TC-1082',
  "  fichas.forEach((f, k) => { f._i = k; });",
  "  fichas.forEach((f, k) => { f._i = (k + 1) % Math.max(1, fichas.length); });"),
 # ** REAPUNTADA: la primera version dejaba sin numero a los `cinepend`, y ninguno de los cinco
 # casos tiene un cineloop adjuntado sin guardar en su escena -- o sea una mutacion EQUIVALENTE,
 # que no cambia nada observable. Hoy deja sin numero a los cineloops GUARDADOS, que es lo que
 # TC-1083 abre por su miniatura: su tarjeta queda muda y no se abren los 20 cuadros.
 ('06 el indice no se escribe para los cineloops: su tarjeta queda muda', 'TC-1083',
  "  fichas.forEach((f, k) => { f._i = k; });",
  "  fichas.forEach((f, k) => { if (f.clase !== 'cine') f._i = k; });"),

 # ══ CAPA 2 · LA GUARDA DEL ENGANCHE (las tres se aplican DE MAS) ══
 ('07 DE MAS: la guarda se da vuelta y deja muda a TODA tarjeta con id', 'TC-1084',
  "    if (idNodo && String(f.id || '') !== idNodo) {",
  "    if (idNodo && String(f.id || '') === idNodo) {"),
 ('08 DE MAS: la guarda compara contra el indice en vez del id, asi que corta siempre', 'TC-1080',
  "    const idNodo = card.getAttribute('data-cine-id') || '';",
  "    const idNodo = card.getAttribute('data-strip-i') || '';"),
 # ** REEMPLAZA a una primera version que quitaba el `idNodo &&` de la guarda, y SOBREVIVIO
 # porque es EQUIVALENTE: el marcado emite `data-cine-id` si y solo si `f.id` -- es un ternario
 # sobre `f.id` en la misma linea del div -- asi que una ficha sin id produce `idNodo` vacio Y
 # `String(f.id||'')` vacio, y la comparacion da falso por los dos lados. El `idNodo &&` es
 # redundante HOY y queda como defensa para el dia que una tarjeta se emita sin el atributo
 # teniendo id. Declarado en BIB1-c.
 # Hoy la mutacion ataca la CLAVE en la que el indice se guarda, que es lo que une las dos lineas
 # del arreglo: si el dueno escribe en una y `tarjeta` lee la otra, todas las tarjetas quedan
 # mudas y la X no pide borrar nada.
 ('09 el dueno escribe el indice en otra clave que la que `tarjeta` lee', 'TC-1081',
  "  fichas.forEach((f, k) => { f._i = k; });",
  "  fichas.forEach((f, k) => { f._idx = k; });"),

 # ══ LA OTRA FORMA DE RESOLVER LA FICHA, que es la que alguien escribiria y que vuelve a
 #    romperse con dos grupos: la POSICION EN EL DOM. Con el reparto, el DOM va [fijas, cines] y
 #    `fichas` esta intercalado, asi que las dos listas se desfasan.
 # ** Y REEMPLAZA a una primera version que mutaba `esCine` para que NINGUNA ficha cayera en el
 # grupo de cineloops: eso deja UN solo grupo, y con un solo grupo el defecto no existe -- o sea
 # equivalente. Que el arreglo sea inmune al reparto es justamente lo que vino a conseguir.
 ('10 la ficha se resuelve por la POSICION EN EL DOM en vez de por su data-strip-i', 'TC-1080',
  "    const f = fichas[parseInt(card.getAttribute('data-strip-i'), 10)];",
  "    const f = fichas[[].indexOf.call(cont.querySelectorAll('[data-strip-i]'), card)];"),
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

    orig = os.path.join(RAIZ, '.mut_bib1_orig.html')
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
