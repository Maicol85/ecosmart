#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Agrega a TC-1182 el bloque (C): la SEGUNDA ruta de fondo, /v1/equipos por
   clnkAvisarEquipoNuevo, que es la otra rama del sondeo y la que corre PRIMERO."""
import io, sys, subprocess, tempfile, os, hashlib
RUTA = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/scripts/test_clinico.mjs'
src = io.open(RUTA, encoding='utf-8').read()
BT = chr(96)

ANCLA = """      ex.push(['DENOMINADOR del control: el 503 de verdad llego por la ruta de fondo',
        (rutas.imagenes || 0) >= 1, JSON.stringify(rutas)]);
      return { extra: ex };
"""
REEMP = """      ex.push(['DENOMINADOR del control: el 503 de verdad llego por la ruta de fondo',
        (rutas.imagenes || 0) >= 1, JSON.stringify(rutas)]);

      /* ====== (C) LA OTRA RUTA DE FONDO: /v1/equipos, por clnkAvisarEquipoNuevo ==========
         _clnkSondear la llama ANTES que la de las imagenes -hasta que el medico decida, lo de un
         equipo nuevo esta en cuarentena y no sale en la lista-, asi que con un equipo esperando
         y CERO imagenes el 401 lo ve esta ruta y ninguna otra. Es el mismo ayudante, y sin este
         bloque el cableado de esa rama no tendria cobertura. */
      window._clnkCorteAvisado = false;
      await ctl({ reset: true, equipos: 2, imagenes: [] });
      const vinc3 = await __t.ec5Vincular(F);
      showTab('informe');
      await esp(300);
      ex.push(['DENOMINADOR de (C): vinculado, Config escondida y UN equipo esperando decision',
        vinc3 === true && clnkPanelALaVista() === false, 'vinc=' + vinc3]);
      await ctl({ tokenInvalido: true });
      limpiarCont();
      await turnos(10);
      const luzC = luz();
      ex.push(['(C1) el 401 por /v1/equipos tambien avisa el corte, con Config cerrada',
        toasts.length === 1 && toasts[0].indexOf('no reconoce este navegador') > -1,
        JSON.stringify(toasts)]);
      ex.push(['(C2) con el token borrado y la luz en Sin vincular',
        clnkVinculado() === false && luzC.indexOf('Sin vincular') > -1, luzC]);
      ex.push(['(C3) DETECTOR: fue la ruta de los EQUIPOS -se pidio /v1/equipos y CERO /v1/imagenes-, y no una lectura del panel',
        (rutas.equipos || 0) >= 1 && !rutas.imagenes && !rutas.conexion && !rutas.ajustes,
        JSON.stringify(rutas)]);
      return { extra: ex };
"""
if src.count(ANCLA) != 1:
    print('ABORTA: el ancla empareja %d veces.' % src.count(ANCLA)); sys.exit(1)
if BT in REEMP:
    print('ABORTA: acento grave en el reemplazo.'); sys.exit(1)
nuevo = src.replace(ANCLA, REEMP, 1)
tmp = tempfile.mkdtemp(); pc = os.path.join(tmp, 'test_clinico.mjs')
io.open(pc, 'w', encoding='utf-8').write(nuevo)
r = subprocess.run(['node', '--check', pc], capture_output=True, text=True)
if r.returncode != 0:
    print('ABORTA: node --check en ROJO.'); print(r.stderr[:900]); sys.exit(1)
print('node --check sobre la copia: OK')
io.open(RUTA, 'w', encoding='utf-8').write(nuevo)
print('md5 despues: %s' % hashlib.md5(nuevo.encode()).hexdigest()[:8])
