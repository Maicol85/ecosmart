#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Cierra los DOS sobrevivientes del barrido, que eran huecos de MI cobertura y no codigo flojo.

 M6 -_clnkCorteVigente mirando solo el pestillo- sobrevive porque en las escenas que TC-1183
 recorre las dos mitades caen juntas: clnkVincular suelta el pestillo Y guarda el token. La mitad
 del token es DEFENSIVA, y se mide como lo que es: su contrato.

 M7 -saltear el vaciado en vez de reescribir- sobrevive porque el mensaje de accion del control
 (D) se mide DESPUES de vincular de nuevo, cuando el corte ya no esta vigente. El escenario que
 los distingue es un mensaje de accion EN EL RENGLON MIENTRAS el corte sigue vigente: ahi
 reescribir deja UN hijo y saltear deja DOS.
"""
import io, sys, subprocess, tempfile, os, hashlib
RUTA = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/scripts/test_clinico.mjs'
src = io.open(RUTA, encoding='utf-8').read()
BT = chr(96)

ANCLA = "      /* ====== (C) SE VA RECIEN AL VINCULAR DE NUEVO ====================================== */\n"
REEMP = """      /* ====== (E) LAS DOS MITADES DEL PREDICADO, Y EL VACIADO QUE NO SE SALTEA =========
         Los dos bloques salieron del barrido de mutaciones: sin ellos, dos mutantes que aplican
         el arreglo DE MAS sobreviven, porque en las escenas de arriba las dos mitades de
         _clnkCorteVigente caen juntas -clnkVincular suelta el pestillo Y guarda el token- y el
         mensaje de accion del control (D) se mide cuando el corte ya no esta vigente. */

      /* (E1) La mitad del token del predicado es DEFENSIVA y se mide como su contrato: con un
         token puesto, el pestillo solo NO alcanza para declarar el corte vigente. Sin esto, un
         predicado que mirara nada mas que el pestillo diria «cortado» en un navegador que acaba
         de vincularse por otro camino. */
      const avSave = window._clnkCorteAvisado;
      const tkSave = localStorage.getItem('ett_ceibolink_token');
      try {
        window._clnkCorteAvisado = true;
        ex.push(['(E1) con el pestillo puesto pero CON token, el corte NO esta vigente: el predicado pide las dos mitades',
          clnkVinculado() === true && cv() === false, 'token=' + clnkVinculado() + ' cv=' + cv()]);
        localStorage.removeItem('ett_ceibolink_token');
        ex.push(['(E1 CONTROL) y sacando el token, con el mismo pestillo, SI esta vigente',
          cv() === true, 'cv=' + cv()]);
      } finally {
        window._clnkCorteAvisado = avSave;
        if (tkSave === null) localStorage.removeItem('ett_ceibolink_token');
        else localStorage.setItem('ett_ceibolink_token', tkSave);
      }

      /* (E2) Un mensaje de ACCION en el renglon MIENTRAS el corte sigue vigente. Es el escenario
         que distingue reescribir de saltear: un intento de vincular con un codigo equivocado deja
         su propio error ahi -y eso es correcto, es la respuesta a lo que el medico apreto-, pero al
         reabrir el panel ese error ya se dio por leido y lo que tiene que quedar es el estado, en
         UN solo recuadro. Salteando el vaciado quedarian los DOS, uno debajo del otro. */
      await abrir();
      const inpE = document.getElementById('cfg-clnk-codigo');
      if (inpE) { inpE.value = '999999'; clnkCodigoInput(inpE); }
      await clnkVincular();
      await esp(400);
      ex.push(['DENOMINADOR de (E2): el intento fallido dejo SU mensaje y se llevo el del corte',
        vmTxt().length > 0 && vmTxt().indexOf('no va a avisarte') < 0 && hijos() === 1,
        'hijos=' + hijos() + ' | ' + vmTxt().slice(0, 44)]);
      ex.push(['DENOMINADOR de (E2): y el corte sigue vigente', cv() === true, 'cv=' + cv()]);
      await cerrar();
      await abrir();
      ex.push(['(E2) al reabrir queda UN solo recuadro, y es el del corte: el renglon se vacia y se reescribe, no se saltea',
        hijos() === 1 && vmTxt().indexOf('no va a avisarte') > -1,
        'hijos=' + hijos() + ' | ' + vmTxt().slice(0, 44)]);

      /* ====== (C) SE VA RECIEN AL VINCULAR DE NUEVO ====================================== */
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
