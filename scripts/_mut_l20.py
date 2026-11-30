#!/usr/bin/env python3
"""Barrido de mutaciones dirigidas del LOTE 20.

Cada mutacion ataca UNA decision y declara el caso que tiene que ponerse rojo. Al menos dos por
grupo, y las que no revierten nada la aplican DE MAS: ahi lo que mata la mutacion es un CONTROL
NEGATIVO, y un control que ninguna mutacion puede romper no prueba nada.

/!\\ SOLO EN WORKTREE Y NUNCA SOBRE EL ARBOL VIVO. La guarda compara el md5 del vivo antes y
despues y aborta si no coincide; y las anclas se verifican ANTES de correr una sola mutacion
—emparejando exactamente una vez—, que es lo que PANT-20 pago con siete anclas que no aplicaban.

  python3 scripts/_mut_l20.py --anclas          # solo verifica que las 26 anclas emparejen
  python3 scripts/_mut_l20.py <worktree>        # el barrido completo
"""
import hashlib, io, os, re, subprocess, sys, time

VIVO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html'
G = chr(96)

# (id, caso que tiene que morir, ancla, reemplazo, que ataca)
MUT = [
 # ── GRUPO 1: ocultar no destruye (TAREA 1) ─────────────────────────────────────────────────
 ('01','TC-1107',
  "  _cineOculto = true;\n  ov.style.display = 'none';",
  "  ov.style.display = 'none';\n  _cineOculto = true;",
  'la bandera se levanta DESPUES de esconder, asi que el observador apaga la medicion'),
 ('02','TC-1107',
  "new MutationObserver(() => { if (ov.style.display === 'none' && !_cineOculto) _vCon(V, medCerrarVisor); })",
  "new MutationObserver(() => { if (ov.style.display === 'none') _vCon(V, medCerrarVisor); })",
  'el observador deja de preguntar por la bandera: volver a destruir el estado al ocultar'),
 ('03','TC-1107',
  "  _vTodas().forEach(V => _vCon(V, _cineDetener));\n  /* Y se corta cualquier medicion de recorte en vuelo",
  "  /* Y se corta cualquier medicion de recorte en vuelo",
  'ocultar no pausa la reproduccion'),
 ('04','TC-1107',
  "  if (!_vistaA.datos && !(_vistaB && _vistaB.datos)) { cineDescartar(); return; }",
  "  if (!_vistaA.datos && !(_vistaB && _vistaB.datos)) { return; }",
  'sin datos no se descarta: los dos botones quedan apuntando a un visor vacio'),
 # ── GRUPO 2: el toque afuera (TAREA 1) ─────────────────────────────────────────────────────
 ('05','TC-1107',
  "        desdeElFondo = (ev.target === ov);",
  "        desdeElFondo = true;",
  'el toque afuera oculta aun sin empezar en el fondo'),
 ('06','TC-1107',
  "        if (Math.abs(ev.clientX - x0) > 10 || Math.abs(ev.clientY - y0) > 10) return;",
  "        if (false) return;",
  'un arrastre que empieza y termina en el fondo oculta igual'),
 ('07','TC-1107',
  "        if (ev.target !== ov) return;\n        if (Math.abs(ev.clientX - x0) > 10",
  "        if (false) return;\n        if (Math.abs(ev.clientX - x0) > 10",
  'el gesto que TERMINA sobre el modal oculta igual'),
 ('08','TC-1107',
  "      ov.addEventListener('pointercancel', function () { desdeElFondo = false; });",
  "      ov.addEventListener('pointercancel', function () { desdeElFondo = true; });",
  'un gesto cancelado deja la marca puesta para el siguiente'),
 # ── GRUPO 3: el descarte libera (TAREA 1, privacidad) ──────────────────────────────────────
 ('09','TC-1108',
  "  if (typeof cineDescartar === 'function') { try { cineDescartar(); } catch (e) {} }\n  /* ⚠️ Y LA COLA DE CINELOOPS PENDIENTES",
  "  /* ⚠️ Y LA COLA DE CINELOOPS PENDIENTES",
  'limpiarCampos deja de descartar: la fuga entre pacientes por la puerta de «Nuevo estudio»'),
 ('10','TC-1108',
  "  if (typeof cineDescartar === 'function') { try { cineDescartar(); } catch (e) {} }\n  /* Y la sesi\u00f3n de asociaciones libres",
  "  /* Y la sesi\u00f3n de asociaciones libres",
  'cerrar sesion deja de descartar por su cuenta'),
 ('11','TC-1108',
  "  _vTodas().forEach(V => {\n    V.datos = null;\n    V.esFija = false;",
  "  _vTodas().forEach(V => {\n    V.esFija = false;",
  'el descarte no suelta los fragmentos del archivo del paciente'),
 # /!\ LA 12 BORRA LA LINEA EN VEZ DE ENVOLVERLA, Y EL BARRIDO EXPLICO POR QUE. Con
 # `if (false) medCerrarVisor()` la CONDUCTA no cambia -el MutationObserver del style de cine-ov
 # apaga la medicion igual cuando el display se reescribe, asi que las dos cosas son redundantes en
 # el camino que TC-1108 recorre- y la mencion sigue en el texto de la funcion, asi que la condicion
 # estructural (E1) tampoco la ve. Medido: sobrevivia por las dos puertas a la vez.
 # Lo que la llamada explicita protege es el camino en que el observador NO puede ayudar, y eso no
 # se puede provocar desde el arnes. Lo que SI se puede medir es que la llamada este, y es lo que
 # (E1) fija: por eso la mutacion la BORRA.
 ('12','TC-1108',
  "    try { medCerrarVisor(); } catch (e) { console.error('descartar/medCerrarVisor ' + V.pfx, e); }\n",
  "",
  'el descarte deja de apagar la medicion por su cuenta y pasa a depender del observador'),
 ('13','TC-1108',
  "    try { _medSoltarSesiones(); } catch (e) { console.error('descartar/sesiones ' + V.pfx, e); }",
  "    try { if (false) _medSoltarSesiones(); } catch (e) {}",
  'el descarte no suelta las cuatro sesiones de medicion'),
 ('14','TC-1108',
  "        if (c && c.getContext) c.getContext('2d').clearRect(0, 0, c.width, c.height);",
  "        if (c && c.getContext && false) c.getContext('2d').clearRect(0, 0, c.width, c.height);",
  'el descarte deja el ultimo cuadro dibujado en los canvas'),
 ('15','TC-1108',
  "  try { _cineClaveAbierta = ''; } catch (e) {}",
  "  try { } catch (e) {}",
  'la clave del ultimo video sobrevive al cambio de estudio'),
 # ── GRUPO 4: los dos accesos (TAREA 2) ─────────────────────────────────────────────────────
 ('16','TC-1109',
  "function cineVistasOcultas() {\n  if (!_cineOculto) return 0;",
  "function cineVistasOcultas() {\n  if (false) return 0;",
  'el boton fijo aparece SIN sesion oculta'),
 ('17','TC-1109',
  "    f.classList.toggle('cine-volver-on', !!n);",
  "    f.classList.toggle('cine-volver-on', true);",
  'el boton fijo no se esconde al volver ni al descartar'),
 # /!\ LA 18 ATACA LAS DOS LLAMADAS, Y EL BARRIDO MOSTRO POR QUE. `cineStripRender` llama a
 # `cineVolverSync` en DOS lugares: al final de la rama con archivos y dentro de la rama de «sin
 # archivos, pero hay sesion oculta». TC-1109 corre sobre un estudio SIN archivos, asi que quitar
 # solo la del final es EQUIVALENTE en su escena: la otra rellena el slot igual y el caso pasa.
 # Lo que esta mutacion ataca es la decision -«el dueño del slot es cineVolverSync y la tira lo
 # llama»- y para eso tiene que quitar las dos.
 ('18','TC-1109',
  "    try { if (typeof cineVolverSync === 'function') cineVolverSync(); } catch (e) {}\n    return;",
  "    return;",
  'la tira deja de rellenar su slot en la rama sin archivos: el boton de la tarjeta no aparece'),
 # /!\ LAPIDA DE LA 18b, RETIRADA Y DECLARADA. Atacaba la llamada a `cineVolverSync` del FINAL de
 # `cineStripRender`, o sea la de la rama CON archivos. TC-1109 corre sobre un estudio sin archivos
 # -la tira cae en la rama de «sin fichas, pero hay sesion oculta»- asi que esa mutacion es
 # EQUIVALENTE en su escena: el slot se rellena por la otra puerta y el caso pasa. Medido:
 # SOBREVIVIO en 5 s. Cubrirla pediria montar una ficha en la tira, que exige un registro en disco
 # o la cola de cineloops pendientes -un `let` de nivel de script que no se puede escribir desde el
 # cuerpo de un caso-. Queda declarado en PENDIENTES -> L20-i: esa segunda llamada no tiene
 # cobertura propia, y es la misma linea conceptual que la 18 si mata.

 ('19','TC-1109',
  "      let abajo = 16;\n      try { const b = document.getElementById('clnk-burbuja');",
  "      let abajo = 16;\n      try { const b = null;",
  'el boton fijo deja de apilarse sobre la burbuja de CeiboLink y se solapan'),
 ('20','TC-1109',
  "    #cine-volver-fijo, #img-visor-slot { display: none !important; }",
  "    #cine-volver-fijo, #img-visor-slot { opacity: 1; }",
  'el boton fijo sale al imprimir'),
 ('21','TC-1109',
  "      ? ('<div style=\"display:flex;align-items:flex-start;gap:8px;\">' +\n           '<div style=\"flex:1;min-width:0;font-size:12px;color:var(--text2);font-weight:600;\">' +\n             '\U0001f39e️ Archivos del estudio</div>' +\n           '<span id=\"img-visor-slot\" style=\"flex:0 0 auto;\"></span>' +\n         '</div>')",
  "      ? ''",
  'sin archivos la tarjeta no emite su slot: el boton no existe donde el pedido lo pone'),
 # ── GRUPO 5: la pantalla completa desde la barra (TAREA 3) ────────────────────────────────
 ('22','TC-1110',
  "    { const hf = ov.querySelector('#cine-hdr-cine-fs'); if (hf) hf.onclick = cineFsToggle; }",
  "    { const hf = ov.querySelector('#cine-hdr-cine-fs'); if (hf) hf.onclick = cineMaxToggle; }",
  'el boton de la barra deja de usar el mismo mecanismo que el de la imagen'),
 ('23','TC-1110',
  "            '<button type=\"button\" class=\"btn btn-ghost\" id=\"cine-hdr-cine-fs\" ' +\n              'style=\"padding:5px 12px;font-size:12px;\">Pantalla completa</button>' +\n          '</span>' +",
  "          '</span>' +\n            '<button type=\"button\" class=\"btn btn-ghost\" id=\"cine-hdr-cine-fs\" ' +\n              'style=\"padding:5px 12px;font-size:12px;\">Pantalla completa</button>' +",
  'el boton sale del grupo de «+ Vista» y «Cerrar»'),
 ('24','TC-1110',
  "    else cineMaxToggle();\n  } catch (e) { try { cineMaxToggle(); } catch (e2) {} }",
  "    else { return; }\n  } catch (e) { }",
  'sin la API el boton no hace nada en vez de caer a toda la ventana'),
 ('25','TC-1110',
  "  ov.classList.remove('cine-fs');\n  ov.classList.remove('cine-fs-ocultos');\n  /* Las DOS vistas se detienen",
  "  /* Las DOS vistas se detienen",
  'el visor oculto queda marcado como a pantalla completa y vuelve asi'),
 # ── GRUPO 6: los textos del strain (TAREA 4) ─────────────────────────────────────────────
 ('26','TC-1111',
  "    tit:'Trazado 3 — AI justo antes de contraerse',",
  "    tit:'Trazado 3 — apertura mitral',",
  'vuelve el rotulo que confundia: la apertura mitral es el momento del tamanio MAXIMO'),
 ('27','TC-1111',
  "      (P.cuando ? '<div style=\"font-size:10.5px;color:var(--text);margin-top:3px;line-height:1.55;\">' +\n        E(P.cuando) + '</div>' : '') +",
  "",
  'el panel deja de decir que cuadro buscar'),
 ('28','TC-1111',
  "        'Buscá ese cuadro con la barra o con las flechas ← →, trazá el contorno de la AI de nuevo ' +\n        'y apretá «Confirmar ' + E(P.rot) + '». ' +",
  "",
  'el panel deja de decir COMO hacerlo'),
 ('29','TC-1111',
  "_LARS_PASOS.forEach(P => {\n  if (P.cuando) _LARS_NOTAS.push(P.rot + ': ' + P.cuando);\n});",
  "_LARS_PASOS.forEach(P => { if (false) _LARS_NOTAS.push(P.rot); });",
  'el globo deja de leer el momento del dueño unico'),
 ('30','TC-1111',
  "      ? '<div style=\"font-size:10px;color:#f87171;margin-top:5px;line-height:1.5;\"><b>⚠️ Los tres perímetros no están en el orden esperado</b> '",
  "      ? '<div style=\"font-size:10px;color:#f87171;margin-top:5px;line-height:1.5;\"><b>⚠️ Revisar</b> '",
  'el aviso de orden esperado deja de nombrar la regla'),
 ('31','TC-1111',
  "  'El fin de la diástole y el comienzo de la contracción auricular se definen por el perfil del '\n  + 'flujo de la válvula mitral; las ondas R y P del electrocardiograma sólo sirven como '\n  + 'estimación aproximada (Badano 2018).',",
  "  'El fin de la diastole se define por el electrocardiograma.',",
  'el globo deja de citar la fuente y el criterio del flujo mitral'),
 ('32','TC-1111',
  "      + 'electrocardiograma cae hacia el final de la onda T, que sólo orienta.' },",
  "      + 'electrocardiograma cae hacia el final de la onda T (Badano 2018, folio 593).' },",
  'el panel nombra una guia y un folio, que esta casa deja para el globo y para FUENTES.md'),
]

def md5(p):
    return hashlib.md5(io.open(p,'rb').read()).hexdigest()[:8]

def anclas():
    s = io.open(VIVO, encoding='utf-8').read()
    mal = []
    for mid, caso, a, b, q in MUT:
        n = s.count(a)
        if n != 1: mal.append((mid, n, q))
    for mid, n, q in mal:
        print('  x%d  %s  %s' % (n, mid, q))
    print('  anclas: %d de %d emparejan exactamente una vez' % (len(MUT)-len(mal), len(MUT)))
    return 0 if not mal else 1

def barrido(wt):
    arch = os.path.join(wt, 'index.html')
    base = io.open(arch, encoding='utf-8').read()
    vivo0 = md5(VIVO)
    muertas, viven, nocorre = [], [], []
    for mid, caso, a, b, q in MUT:
        assert base.count(a) == 1, 'ancla ' + mid
        io.open(arch, 'w', encoding='utf-8').write(base.replace(a, b, 1))
        t0 = time.time()
        r = subprocess.run(['node', os.path.join(wt,'scripts','test_clinico.mjs'), '--solo', caso],
                           cwd=wt, capture_output=True, text=True, timeout=900)
        out = r.stdout + r.stderr
        seg = round(time.time()-t0)
        if 'RESULTADO' not in out:
            nocorre.append((mid, caso, q)); est = 'NO CORRIO'
        elif ('✗' in out) or re.search(r'RESULTADO: 0/', out):
            muertas.append((mid, caso, q)); est = 'MUERTA'
        else:
            viven.append((mid, caso, q)); est = 'SOBREVIVIO'
        print('  %s  %-9s %-11s %3ds  %s' % (mid, caso, est, seg, q))
        sys.stdout.flush()
        # /!\ LOS CHROME HUERFANOS SE MATAN DESPUES DE CADA MUTACION, y no solo al final. El arnes
        # deja su arbol de Chrome con el servidor escuchando al terminar y se van acumulando: PR9
        # midio cuatro minutos por mutacion donde una corrida aislada tarda diecisiete segundos. Y
        # acá costo algo peor que lentitud: con la maquina cargada, las mutaciones 01 y 02 salieron
        # «SOBREVIVIO» en 120 y 125 s, y corridas a mano con la maquina sola las dos MUEREN. Un
        # caso que pasa cuando deberia fallar no se puede distinguir de una cobertura que falta.
        subprocess.run(['pkill','-f','chrome.*--remote-debugging-port'], capture_output=True)
        time.sleep(1.2)
    io.open(arch, 'w', encoding='utf-8').write(base)
    subprocess.run(['pkill','-f','chrome.*--remote-debugging-port'], capture_output=True)
    vivo1 = md5(VIVO)
    print('')
    print('  md5 del arbol VIVO: antes %s  despues %s  %s' % (vivo0, vivo1,
          'IDENTICO' if vivo0 == vivo1 else 'CAMBIO - ABORTAR'))
    print('  %d muertas / %d sobrevivieron / %d no corrieron  de %d' %
          (len(muertas), len(viven), len(nocorre), len(MUT)))
    for t, lst in (('SOBREVIVIO', viven), ('NO CORRIO', nocorre)):
        for mid, caso, q in lst: print('    %s  %s  %s  %s' % (t, mid, caso, q))
    return 0 if (not viven and not nocorre and vivo0 == vivo1) else 1

if __name__ == '__main__':
    if '--anclas' in sys.argv: sys.exit(anclas())
    if len(sys.argv) < 2: print(__doc__); sys.exit(2)
    sys.exit(barrido(sys.argv[1]))
