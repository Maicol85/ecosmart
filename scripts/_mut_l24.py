#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l24.py - barrido de MUTACIONES DIRIGIDAS del LOTE 24 (2026-12-05).

Cuatro grupos de cambio con codigo, y las mutaciones atacan los cuatro:
  TAREA 1 - el tacho que elimina, la equis chica que saca del PDF, la pastilla y el area tactil.
  TAREA 2 - un solo boton «Visor abierto» a la vez, y la equis que descarta de verdad.
  TAREA 3 - el aviso del cine que llego con un solo cuadro.
  TAREA 4 - el eje mas CORTO del volumen biplano de la auricula.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l24.py              # todas
  python3 scripts/_mut_l24.py --solo 1,2   # algunas
  python3 scripts/_mut_l24.py --anclas     # SOLO verifica que las anclas emparejen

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
# `.mut_l24_orig.html` suelto, no la lectura. Un comentario no es una guarda.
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
        '    cd /ruta/al/worktree && python3 scripts/_mut_l24.py\n\n'
        '  (`--anclas` si esta permitido aca: solo LEE, no escribe nada.)\n')
    sys.exit(2)

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

MUT = [
 # == TAREA 1 - el tacho, la equis chica y el area tactil ======================================
 ('01 el tacho vuelve a ser la equis roja: dos controles con el mismo dibujo', 'TC-1134',
  """        + '<button type="button" class="img-bib-del" title="Eliminar" onclick="imgBorrarBib(event,'+idx+')">🗑</button>'""",
  """        + '<button type="button" class="img-bib-del" title="Eliminar" onclick="imgBorrarBib(event,'+idx+')">✕</button>'"""),
 ('02 el tacho pierde su z-index: la barra de calidad lo tapa otra vez', 'TC-1134',
  """  .img-bib-del { right: 6px; z-index: 3; width: 22px; height: 22px; border-radius: 50%;""",
  """  .img-bib-del { right: 6px; width: 22px; height: 22px; border-radius: 50%;"""),
 ('03 el tacho recupera el piso tactil global: vuelve a medir 44 y a solaparse con la pastilla', 'TC-1134',
  """  .img-bib-pdf, .img-bib-del { min-height: 0; min-width: 0; position: absolute; top: 6px; }""",
  """  .img-bib-pdf, .img-bib-del { position: absolute; top: 6px; }"""),
 ('04 la pastilla vuelve a su rotulo largo: 80 px de ancho en la celda angosta', 'TC-1134',
  """' title="Sale en el PDF. Tocá para sacarla; no se borra."' +
              ' style="border:1px solid var(--green);background:var(--green);color:#06130c;">✓ PDF</button>'""",
  """' title="Sale en el PDF. Tocá para sacarla; no se borra."' +
              ' style="border:1px solid var(--green);background:var(--green);color:#06130c;font-size:10px;padding:3px 8px;">✓ EN EL PDF</button>'"""),
 ('05 la equis de la grilla del PDF vuelve a ser roja como el tacho', 'TC-1134',
  """    x.className = 'img-pdf-x';""",
  """    x.className = 'img-pdf-x';
    x.style.background = 'var(--red)';"""),
 ('06 el titulo de la equis de arriba deja de decir que la imagen queda en la biblioteca', 'TC-1134',
  """    x.title = 'Sólo la saca del PDF. Queda en la biblioteca.';""",
  """    x.title = 'Sacar del PDF';"""),
 # ⚠️ LA 07 ESTABA MAL ESCRITA Y EL BARRIDO LO DIJO: colgaba un oyente del PROPIO boton, en fase
 # de burbuja, y el oyente DELEGADO de `_imgPdfCablear` corre en CAPTURA y hace
 # `stopPropagation()`, asi que ese oyente no podia dispararse NUNCA -- una mutacion que no
 # cambia la conducta no prueba nada --. Hoy ataca el manejador delegado, que es por donde el
 # clic del medico entra de verdad.
 ('07 DE MAS: la equis de arriba pasa a preguntar, como si borrara', 'TC-1134',
  """    const i = parseInt(b.getAttribute('data-pdf-quitar'), 10);
    if (isFinite(i) && typeof infMinQuitarCaptura === 'function') infMinQuitarCaptura(i);""",
  """    const i = parseInt(b.getAttribute('data-pdf-quitar'), 10);
    try { borrConfirmar('x', ['x'], 'x'); } catch (e) {}
    if (isFinite(i) && typeof infMinQuitarCaptura === 'function') infMinQuitarCaptura(i);"""),

 # == TAREA 2 - un solo boton y la equis que descarta ==========================================
 ('08 el flotante vuelve a mostrarse con el renglon a la vista: los dos a la vez', 'TC-1135',
  """  const verFijo = !!n && !renglon;""",
  """  const verFijo = !!n;"""),
 ('09 la condicion pasa a ser «existe» y no «esta en pantalla»', 'TC-1135',
  """    const ah = window.innerHeight || 0, an = window.innerWidth || 0;
    return r.bottom > 0 && r.top < ah && r.right > 0 && r.left < an;""",
  """    return true;"""),
 ('10 la equis del flotante no se crea: no hay forma de descartar', 'TC-1135',
  """  if (n && !renglon && !fx) {""",
  """  if (false && n && !renglon && !fx) {"""),
 ('11 la equis del renglon no se crea', 'TC-1135',
  """      let x = sl.querySelector('[data-cine-desc]');
      if (!x) {""",
  """      let x = sl.querySelector('[data-cine-desc]');
      if (false && !x) {"""),
 ('12 la equis descarta SIN preguntar aunque haya mediciones', 'TC-1135',
  """  if (!medido) { cineDescartar(); return Promise.resolve(true); }""",
  """  if (true) { cineDescartar(); return Promise.resolve(true); }"""),
 ('13 la equis pregunta SIEMPRE, tambien sin nada medido', 'TC-1135',
  """    medido = _vTodas().some(V => _vCon(V, () => {
      try { return !!_medHayDibujo(); } catch (e) { return true; }
    }));""",
  """    medido = true;"""),
 ('14 cancelar la pregunta descarta igual', 'TC-1135',
  """  return pedir.then(si => { if (si) cineDescartar(); return !!si; });""",
  """  return pedir.then(si => { cineDescartar(); return !!si; });"""),
 ('15 el renglon se dibuja DESPUES del flotante: el orden que rompe el arreglo', 'TC-1135',
  """  const renglon = _cineRenglonALaVista();""",
  """  const renglon = false;"""),
 # ⚠️ ESTA MUTACION LA MATA TC-1135 Y NO TC-1109, y lo dijo el barrido: la condicion que
 # exige que la equis sea HERMANA y no hija es (C2) de TC-1135, el caso de ESTA tanda. TC-1109
 # es el de la tanda 22 y mide cual de los dos botones se ve, no de quien es hija la equis.
 ('16 DE MAS: la equis de descarte se vuelve hija del boton -marcado invalido-', 'TC-1135',
  """    document.body.appendChild(fx);""",
  """    (document.getElementById('cine-volver-fijo') || document.body).appendChild(fx);"""),

 # == TAREA 3 - el aviso del cine de un cuadro ================================================
 ('17 el aviso se activa tambien con una imagen fija: deja de mirar el tipo', 'TC-1136',
  """  if (String(fila.tipo || '') !== 'video') return null;""",
  """  if (false) return null;"""),
 ('18 el aviso se activa con cualquier cantidad de cuadros', 'TC-1136',
  """  if (Number(fila.cuadros) !== 1) return null;""",
  """  if (Number(fila.cuadros) > 3) return null;"""),
 ('19 se cae la compuerta por version: contra un puente 1.4.0 el aviso sale igual', 'TC-1136',
  """  if (typeof clnkEs15 === 'function' && !clnkEs15()) return null;""",
  """  if (false) return null;"""),
 ('20 el cartel ofrece convertirlo, como si hubiera algo que pedirle al puente', 'TC-1136',
  """  var bots = [{ txt: est ? '← Volver' : 'Cerrar', fn: function () {""",
  """  var bots = [{ txt: '🔄 Convertir para ver', fn: function () {} },
              { txt: est ? '← Volver' : 'Cerrar', fn: function () {"""),
 ('21 el texto del aviso deja de ser el que decidio el medico', 'TC-1136',
  """var CLNK_CINE_1CUADRO = 'Llegó un solo cuadro del cine. Revisá el ecógrafo.';""",
  """var CLNK_CINE_1CUADRO = 'Este cine tiene un solo cuadro.';"""),
 ('22 la celda deja de decirlo en su pie', 'TC-1136',
  """        cel.pie.textContent = '1 cuadro · revisá el ecógrafo';""",
  """        cel.pie.textContent = dstMB(it.bytes || 0);"""),
 ('23 DE MAS: la celda BLOQUEA la vista previa de un cuadro que si se ve', 'TC-1136',
  """        cel.c.setAttribute('data-clnk-cine-1cuadro', '1');
      }""",
  """        cel.c.setAttribute('data-clnk-cine-1cuadro', '1');
        continue;
      }"""),

 # == TAREA 4 - el eje mas corto de la auricula ===============================================
 ('24 la auricula vuelve a tomar el eje MAS LARGO', 'TC-1105',
  """  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, Math.min(a.t.Lcm, b.t.Lcm));""",
  """  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, Math.max(a.t.Lcm, b.t.Lcm));"""),
 ('25 la auricula toma el eje de la PRIMERA ventana y no el mas corto', 'TC-1101',
  """  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, Math.min(a.t.Lcm, b.t.Lcm));""",
  """  const ml = _simpVolumenML(a.t.diamCm, b.t.diamCm, b.t.Lcm);"""),
 ('26 DE MAS: el VENTRICULO se unifica con la auricula y pasa al mas corto', 'TC-1105',
  """    const Lcm = bi ? Math.max(c1.Lcm, c2.Lcm) : c1.Lcm;""",
  """    const Lcm = bi ? Math.min(c1.Lcm, c2.Lcm) : c1.Lcm;"""),
 ('27 la nota del globo vuelve a decir el eje mas largo', 'TC-1105',
  """  'Con las dos ventanas, el eje largo que se usa es el más CORTO de los dos (Tabla 11).',""",
  """  'Criterio de la aplicación: con las dos ventanas, el eje largo que se usa es el más largo de los dos.',"""),
 ('28 DE MAS: la nota publica el folio, que en esta app no va a la pantalla', 'TC-1105',
  """  'Con las dos ventanas, el eje largo que se usa es el más CORTO de los dos (Tabla 11).',""",
  """  'Con las dos ventanas, el eje largo que se usa es el más CORTO de los dos (Tabla 11, folio 27).',"""),

 # == TAREA 6 - NO LLEVA MUTACION, Y SE DECLARA ===============================================
 # El arreglo de TC-249 esta en el ARCHIVO DE CASOS y no en index.html -- repone tres
 # precondiciones de su escena --, asi que una mutacion del producto no puede probarlo: no hay
 # ninguna linea de index.html que revertir. Lo que lo mide es la comparacion directa, que ya
 # esta hecha: con el denominador viejo el caso daba 0/1 con sus tres condiciones y con el nuevo
 # da 1/1 en tres corridas seguidas. Queda dicho en vez de inventar una mutacion equivalente.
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

    orig = os.path.join(RAIZ, '.mut_l24_orig.html')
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
