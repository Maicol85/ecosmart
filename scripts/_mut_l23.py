# -*- coding: utf-8 -*-
"""Barrido de mutaciones dirigidas del LOTE 23 — los dos bloques de §Q1, el panel de §Q2,
los cuatro «?» y la compuerta de version.

NUNCA sobre el arbol vivo: todo corre en un worktree, y el md5 del vivo se compara antes y
despues. Cada mutacion declara SU caso, y las anclas se verifican ANTES de correr -lo que
PANT-20 pago con siete anclas que no aplicaban-.

  python3 scripts/_mut_l23.py --anclas    # solo verifica que cada ancla aparezca UNA vez
  python3 scripts/_mut_l23.py             # el barrido entero
"""
import io, os, re, subprocess, sys, hashlib, shutil

VIVO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart'
WT   = '/tmp/l23mut'

# (id, caso, de, a, que revierte)
MUT = [
 # ── TAREA 1 · LOS DOS BLOQUES ─────────────────────────────────────────────────────────────
 ('01','TC-1127', "  if (!clnkEs15()) return 0;\n  var l = clnkDirsOrden",
                  "  if (!clnkEs15()) return 0;\n  if (1) return 0;\n  var l = clnkDirsOrden",
  'la tarjeta no dibuja ningun bloque: queda como antes de la tanda'),
 ('02','TC-1127', "  var de = (x.destino && typeof x.destino === 'object') ? x.destino : null;",
                  "  var de = null;",
  'un solo bloque: el del destino no se dibuja'),
 ('03','TC-1127', "    ['Puerta de enlace', eco.puerta == null ? '' : String(eco.puerta),",
                  "    ['Puerta de enlace', '',",
  'el bloque del ecografo pierde la puerta de enlace'),
 ('04','TC-1127', "    l.push(String(f[0]) + ': ' + String(f[1]));\n  });\n  return l.join('\\n');",
                  "    l.push(String(f[1]));\n  });\n  return l.join(' ');",
  'el copiado del bloque sale en UN renglon y sin rotulos'),
 ('05','TC-1127', "    b.setAttribute('data-clnk-copiar-rot', titulo);",
                  "    b.setAttribute('data-clnk-copiar-rot-x', titulo);",
  'el boton no declara el rotulo: el toast volcaria los tres renglones'),
 ('06','TC-1127', "      _clnkAviso(cn, String(eco.nota), 'var(--text2)');",
                  "      cn.innerHTML = String(eco.nota);",
  'la nota del puente entra por innerHTML: su marcado se EJECUTA'),
 # ── TAREA 1 · «ecografo» NULL ─────────────────────────────────────────────────────────────
 ('07','TC-1128', "  var eco = (x.ecografo && typeof x.ecografo === 'object') ? x.ecografo : null;",
                  "  var eco = (x.ecografo && typeof x.ecografo === 'object') ? x.ecografo : {};",
  'con «ecografo» en null el bloque se dibuja igual, vacio'),
 ('08','TC-1128', "    cp.setAttribute('data-clnk-bloque', 'sin-ecografo');\n    cont.appendChild(cp);\n    _clnkAviso(cp, por, 'var(--text2)');",
                  "    cp.setAttribute('data-clnk-bloque', 'sin-ecografo');\n    cont.appendChild(cp);",
  'el bloque falta y la tarjeta NO dice por que'),
 ('09','TC-1128', "    } else if (x.mascara == null || x.mascara === '') {",
                  "    } else if (false) {",
  'el motivo de la mascara que falta no se distingue: sale el generico'),
 # ── TAREA 1 · VARIAS DIRECCIONES Y EL ENLACE ──────────────────────────────────────────────
 ('10','TC-1129', "  l.forEach(function (x) {\n    var sec = _clnkNodo('div', 'margin-top:8px;min-width:0;');",
                  "  l.slice(0, 1).forEach(function (x) {\n    var sec = _clnkNodo('div', 'margin-top:8px;min-width:0;');",
  'con dos direcciones se dibuja SOLO la primera: la pagina elige por el medico'),
 ('11','TC-1129', "  if (rotuloTipo) {\n    enc.appendChild(_clnkNodo('span',",
                  "  if (false) {\n    enc.appendChild(_clnkNodo('span',",
  'los bloques no dicen de que direccion son: se pierde «la del cable»'),
 ('12','TC-1129', "  var apagada = (x.enlace === false) ||",
                  "  var apagada = (x.enlace !== true) ||",
  '«enlace» en null tambien apaga: no se pudo averiguar se lee como un «no»'),
 ('13','TC-1129', "  var apagada = (x.enlace === false) ||\n                String(x.direccion || '').indexOf('169.254.') === 0;",
                  "  var apagada = String(x.direccion || '').indexOf('169.254.') === 0;",
  '«enlace» en false ya no apaga la direccion'),
 ('14','TC-1129', "      'Para la dirección ' + String(x.direccion || '') + (rot ? ' (' + rot + ')' : '')));",
                  "      'Para la dirección ' + String(x.direccion || '')));",
  'la seccion de cada direccion no dice si es el cable o el Wi-Fi'),
 # ── TAREA 2 · EL PANEL Y LOS TRES ESTADOS ─────────────────────────────────────────────────
 ('15','TC-1130', "  no_se_sabe:  ['?',  '--text2', 'var(--text2)',          'no se pudo medir']",
                  "  no_se_sabe:  ['\\u2717',  '--red', 'var(--red, #c0392b)',  'no se pudo medir']",
  '«no_se_sabe» se dibuja como la cruz roja: manda a arreglar algo que puede estar perfecto'),
 ('16','TC-1130', "  var t = CLNK_CQ_ESTADOS[k] || CLNK_CQ_ESTADOS.no_se_sabe;",
                  "  var t = CLNK_CQ_ESTADOS[k] || CLNK_CQ_ESTADOS.no;",
  'un estado que el contrato no declara se dibuja como una FALLA'),
 ('17','TC-1130', "    if (e === 'si') c.si++;\n    else if (e === 'no') c.no++;\n    else c.nose++;",
                  "    if (e === 'si') c.si++;\n    else c.no++;",
  'el «no_se_sabe» se cuenta como falla en el conteo del panel'),
 ('18','TC-1130', "    if (qh.length) {",
                  "    if (1) {",
  'la lista de «que hacer» se dibuja tambien vacia'),
 ('19','TC-1130', "    if (trabado && String(p.clave || '') === trabado) {",
                  "    if (false) {",
  'el paso trabado no se destaca'),
 ('20','TC-1130', "  if (res) {\n    var cr = _clnkNodo('div', 'margin-bottom:8px;');",
                  "  if (false) {\n    var cr = _clnkNodo('div', 'margin-bottom:8px;');",
  'el resumen del puente no se dibuja'),
 ('21','TC-1130', "  var pasos = Array.isArray(d && d.pasos) ? d.pasos : [];\n  /* El `resumen` del puente",
                  "  var pasos = (Array.isArray(d && d.pasos) ? d.pasos : []).slice().sort(function (a, b) {\n    return String(a && a.clave) < String(b && b.clave) ? -1 : 1; });\n  /* El `resumen` del puente",
  'los pasos se reordenan y pierden el orden en que hay que arreglarlos'),
 ('22','TC-1130', "      fila.appendChild(_clnkNodo('div', 'font-size:10.5px;color:var(--text2);line-height:1.5;' +\n        'margin:2px 0 0 21px;', det));",
                  "      var _d = document.createElement('div'); _d.innerHTML = det; fila.appendChild(_d);",
  'el detalle del puente entra por innerHTML: su marcado se EJECUTA'),
 ('23','TC-1130', "      qh.forEach(function (t) { ul.appendChild(_clnkNodo('li', '', String(t))); });",
                  "      qh.forEach(function (t) { var li = document.createElement('li'); li.innerHTML = String(t); ul.appendChild(li); });",
  'las vinetas del puente entran por innerHTML'),
 # ── TAREA 2 · CERO PEDIDOS AUTOMATICOS Y LOS FALLOS ───────────────────────────────────────
 ('24','TC-1131', "  var bq = document.getElementById('cfg-clnk-comprob-fila');",
                  "  try { if (clnkEs15()) clnkComprobar(); } catch (e) {}\n  var bq = document.getElementById('cfg-clnk-comprob-fila');",
  'el panel se pide SOLO, en cada repintado: trafico que el medico no pidio'),
 ('25','TC-1131', "    if (pintar && clnkEs15()) {\n      var fb = _clnkNodo('div', 'margin-top:7px;');",
                  "    if (false) {\n      var fb = _clnkNodo('div', 'margin-top:7px;');",
  'el boton de comprobar no esta en el cartel de «no responde»'),
 ('26','TC-1131', "    msg = 'No se pudo comprobar. ' + String(r.msg || '');",
                  "    msg = 'Error.';",
  'el fallo de red sale con un mensaje criptico, sin nombrar las dos causas'),
 ('27','TC-1131', "    msg = 'No se pudo comprobar: falta vincular este navegador con CeiboLink. Es el paso de ' +\n          'arriba, «Vincular este navegador».';",
                  "    msg = 'No se pudo comprobar.';",
  'el 401 no dice que falta vincular, que es UNO de los seis pasos'),
 # ── TAREA 3 · LOS CUATRO «?» ──────────────────────────────────────────────────────────────
 ('28','TC-1133', "  'clnk-puerta': {\n    ancho: 380,",
                  "  'clnk-puerta-x': {\n    ancho: 380,",
  'el globo de la puerta de enlace sale del registro: su tarjeta queda vacia'),
 ('29','TC-1133', "  if (etiqueta) b.setAttribute('aria-label', String(etiqueta));",
                  "  if (etiqueta) { b.setAttribute('aria-label', String(etiqueta)); b.title = String(etiqueta); }",
  'los globos llevan `title`: un segundo cartel compitiendo con su tarjeta'),
 ('30','TC-1133', "    mkAyuda(urg);\n    mk(urg, idPrim, 'permitir', 'Permitir', 'btn-primary');",
                  "    mk(urg, idPrim, 'permitir', 'Permitir', 'btn-primary');\n    mkAyuda(urg);",
  'el «?» de la cuarentena va DESPUES de «Permitir», o sea despues de la respuesta'),
 ('31','TC-1133', "  var mkAyuda = function (dest) {\n    if (!clnkEs15()) return;",
                  "  var mkAyuda = function (dest) {\n    if (1) return;",
  'el «?» de la cuarentena no se dibuja en ninguna de las dos ramas'),
 ('32','TC-1133', "  b.className = 'vinfo-btn vinfo-btn-44';",
                  "  b.className = 'vinfo-btn';",
  'los globos pierden su area tactil de 44 px'),
 ('33','TC-1133', "      ['Puerta de enlace', eco.puerta == null ? '' : String(eco.puerta),\n       'clnk-puerta', 'Para qué sirve la puerta de enlace']",
                  "      ['Puerta de enlace', eco.puerta == null ? '' : String(eco.puerta)]",
  'la puerta de enlace se queda sin su «?»'),
 # ── TAREA 4 · LA COMPUERTA DE VERSION ─────────────────────────────────────────────────────
 ('34','TC-1132', "function clnkEs15() { return _clnkVerNum >= 105; }",
                  "function clnkEs15() { return true; }",
  'la compuerta se abre siempre: contra un puente 1.4.0 se dibuja todo lo nuevo'),
 ('35','TC-1132', "  return a * 100 + (isFinite(b) && b > 0 ? b : 0);",
                  "  return a;",
  'el comparador mira solo el numero mayor: 1.4 y 1.5 dan lo mismo'),
 ('36','TC-1127', "function clnkEs15() { return _clnkVerNum >= 105; }",
                  "function clnkEs15() { return String(_clnkVerNum) === '105.0'; }",
  'la compuerta compara una cadena: el puente 1.5.1 queda afuera'),
 ('37','TC-1132', "  _clnkVerNum = clnkVerNum(d.version);",
                  "  _clnkVerNum = 105;",
  'el numero no se lee del puente: se da por hecho que es 1.5'),
 ('38','TC-1132', "  if (!clnkEs15()) {\n    cont.textContent = '';\n    _clnkAviso(cont, 'Esta comprobación la trae una versión más nueva de CeiboLink.',",
                  "  if (false) {\n    cont.textContent = '';\n    _clnkAviso(cont, 'Esta comprobación la trae una versión más nueva de CeiboLink.',",
  'con un puente 1.4.0 se pide la ruta nueva igual y se come un 404'),
 # ── TAREA 2 · EL CONTRASTE DEL SIMBOLO, QUE LA SONDA DE DOS MOTORES DESTAPO ────────────────
 ('40','TC-1130', "  return [t[0], _clnkCqColor(t[1], t[2]), t[3]];",
                  "  return [t[0], t[2], t[3]];",
  'el color NO se deriva: en tema claro el ✓ verde queda en 3,44:1'),
 ('41','TC-1133', "    'Cuántas veces hay que escribir el código', !vin]].forEach(function (p) {",
                  "    'Cuántas veces hay que escribir el código', true]].forEach(function (p) {",
  'el «?» del codigo no sigue a su bloque: queda escondido en 0x0 al vincular'),
 ('39','TC-1132', "    var va = clnkEs15() && p[3];\n    if (va && !hay) sl.appendChild(_clnkGlobo(p[1], p[2]));",
                  "    var va = true;\n    if (va && !hay) sl.appendChild(_clnkGlobo(p[1], p[2]));",
  'los dos «?» de ranura se dibujan tambien contra un puente 1.4.0'),
]

def leer(p):
    return io.open(p, encoding='utf-8').read()

def anclas():
    s = leer(os.path.join(VIVO, 'index.html'))
    mal = 0
    for mid, caso, de, a, _ in MUT:
        n = s.count(de)
        if n != 1:
            print('  ANCLA %s (%s): x%d' % (mid, caso, n)); mal += 1
    print('anclas mal: %d de %d' % (mal, len(MUT)))
    return mal == 0

def main():
    md5_antes = hashlib.md5(leer(os.path.join(VIVO,'index.html')).encode('utf-8')).hexdigest()
    if not anclas():
        print('PARADO: hay anclas que no emparejan exactamente una vez'); sys.exit(1)
    if os.path.isdir(WT):
        subprocess.run(['git','worktree','remove','--force',WT], cwd=VIVO,
                       capture_output=True)
        shutil.rmtree(WT, ignore_errors=True)
    subprocess.run(['git','worktree','add','--detach',WT,'HEAD'], cwd=VIVO, check=True,
                   capture_output=True)
    for f in ('index.html','scripts/test_clinico.mjs','scripts/_conector_falso.mjs'):
        shutil.copy(os.path.join(VIVO,f), os.path.join(WT,f))
    base = leer(os.path.join(WT,'index.html'))
    muertas = nocorrio = sobrevivio = 0
    for mid, caso, de, a, que in MUT:
        s = base.replace(de, a, 1)
        assert s != base, mid
        io.open(os.path.join(WT,'index.html'),'w',encoding='utf-8').write(s)
        r = subprocess.run(['node','scripts/test_clinico.mjs','--solo',caso],
                           cwd=WT, capture_output=True, text=True, timeout=900)
        out = r.stdout
        if 'RESULTADO' not in out:
            print('  %s  %-8s NO CORRIO   %s' % (mid, caso, que)); nocorrio += 1
        elif '✗' in out and ('CON FALLAS' in out):
            print('  %s  %-8s muerta      %s' % (mid, caso, que)); muertas += 1
        else:
            print('  %s  %-8s SOBREVIVIO  %s' % (mid, caso, que)); sobrevivio += 1
        # matar los Chrome huerfanos: sin esto cada corrida tarda minutos mas que la anterior
        subprocess.run(['pkill','-f','remote-debugging-port'], capture_output=True)
    io.open(os.path.join(WT,'index.html'),'w',encoding='utf-8').write(base)
    md5_despues = hashlib.md5(leer(os.path.join(VIVO,'index.html')).encode('utf-8')).hexdigest()
    print('\nmuertas %d / sobrevivio %d / no corrio %d  (de %d)' %
          (muertas, sobrevivio, nocorrio, len(MUT)))
    print('md5 del arbol VIVO antes  : ' + md5_antes)
    print('md5 del arbol VIVO despues: ' + md5_despues +
          ('  IDENTICO' if md5_antes == md5_despues else '  ** CAMBIO **'))

if __name__ == '__main__':
    if '--anclas' in sys.argv:
        sys.exit(0 if anclas() else 1)
    main()
