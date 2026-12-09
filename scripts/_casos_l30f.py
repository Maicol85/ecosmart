#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 5 (segunda mitad): C3 de TC-551 se mide en una FASE FIJA.

Es el MISMO defecto que C1 y C2: muestreaba una animacion periodica una sola vez. Lo destapo
el cambio de C1, que corrio la fase en la que C3 cae.

/!\ EL GUARDIAN CHEQUEA EL ACENTO GRAVE (template literal del caso).
"""
import io, os, sys, subprocess

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'test_clinico.mjs')
RUTA = os.path.normpath(RUTA)
S = io.open(RUTA, encoding='utf-8').read()
ORIG = S
PARCHES = []
def P(n, a, u): PARCHES.append((n, a, u))

P('tc551-c3',
  """  /* El chorro sale de Valvulas y NO de un campo propio. */
  ex.push(['(C3) el chorro lee el grado de Valvulas por _emRegurgGrado y no por un campo propio de la orejuela',
    (function(){ if (!F('_emRegurgGrado')) return false;
      if (_emRegurgGrado('im_grado') !== 4) return false;
      const d4 = (EL('oai-mr') || {}).getAttribute ? EL('oai-mr').getAttribute('d') : '';
      pon('im_grado', '1'); if (F('oaiEsqSync')) oaiEsqSync();
      const d1 = (EL('oai-mr') || {}).getAttribute ? EL('oai-mr').getAttribute('d') : '';
      pon('im_grado', '0'); if (F('oaiEsqSync')) oaiEsqSync();
      const d0 = (EL('oai-mr') || {}).getAttribute ? EL('oai-mr').getAttribute('d') : '';
      pon('im_grado', '4'); if (F('oaiEsqSync')) oaiEsqSync();
      return !!d4 && !!d1 && d4 !== d1 && d0 === '' &&
             !document.getElementById('oai_im_grado'); })(),
    'el grado 4, el 1 y el 0 dan tres chorros distintos, y no hay campo oai_im_grado']);""",
  """  /* El chorro sale de Valvulas y NO de un campo propio. */
  /* ══ LOTE 30 - TAREA 5 — C3 SE MIDE EN UNA FASE FIJA, Y ERA EL MISMO DEFECTO QUE C1 ═══════
     /!\\ LO DESTAPO EL ARREGLO DE C1 Y NO LA LECTURA. Esta condicion leia el atributo d de
     oai-mr tres veces, una por grado, en el momento en que le tocaba correr -- y ese atributo
     se VACIA solo durante parte del latido: _oaiPintarCuadro escribe la cadena vacia cuando
     _oaiJetS(fase) <= 0,02, o sea en la diastole del chorro. Medido: a los 250 ms el atributo
     estaba VACIO, a los 670 y a los 850 tenia la curva, y a los 1500 estaba vacio otra vez. Asi
     que !!d4 era verdadero o falso segun en que fase caia la lectura: otra condicion
     intermitente, dormida detras de la de C1 porque las dos corrian a tiempos fijos.
     /!\\ LA SOLUCION NO ES MUESTREAR MAS, ES MEDIR DONDE EL CHORRO ESTA ABIERTO. Se pausa la
     animacion y se fuerza un cuadro en la fase 0,2, donde _oaiJetS vale 1 -- verificado sobre la
     curva real: 0 en la fase 0, 0,5 en 0,05, y 1 de 0,1 a 0,34 --. Medido dos veces seguidas,
     los tres valores salen IDENTICOS, asi que la condicion deja de depender del azar.
     /!\\ Y QUEDA MAS FUERTE QUE ANTES: compara los chorros en su MAXIMA extension, que es donde
     la geometria de cada grado se distingue de verdad; con la lectura al azar, dos grados
     distintos podian dar la misma curva si la fase los achicaba a los dos. Se agrega ademas que
     la fase elegida tiene el chorro abierto, asi que si alguien mueve la curva de _oaiJetS este
     caso lo dice en vez de volverse mudo.
     /!\\ SE RETOMA LA ANIMACION ANTES DE SEGUIR, porque (D1) exige que este CORRIENDO: pide que
     se ofrezca «Pausar» y no «Seguir». */
  const _oaiDEnFase = (gr) => {
    pon('im_grado', String(gr));
    if (F('oaiEsqSync')) oaiEsqSync();
    if (typeof _oaiPintarCuadro === 'function') _oaiPintarCuadro(0.2, 0, false);
    const e = EL('oai-mr');
    return e ? String(e.getAttribute('d') || '') : null;
  };
  if (F('oaiEsqPausar')) oaiEsqPausar();
  await esperar(140);
  const _c3jet = (typeof _oaiJetS === 'function') ? _oaiJetS(0.2) : null;
  const _c3d4 = _oaiDEnFase(4), _c3d1 = _oaiDEnFase(1), _c3d0 = _oaiDEnFase(0);
  pon('im_grado', '4');
  if (F('oaiEsqSync')) oaiEsqSync();
  if (F('oaiEsqSeguir')) oaiEsqSeguir();
  await esperar(160);
  ex.push(['(C3) el chorro lee el grado de Valvulas por _emRegurgGrado y no por un campo propio de la orejuela -- medido en la fase 0,2, con el chorro abierto',
    !!F('_emRegurgGrado') && _emRegurgGrado('im_grado') === 4 &&
    typeof _oaiPintarCuadro === 'function' &&
    _c3jet !== null && _c3jet > 0.98 &&
    !!_c3d4 && !!_c3d1 && _c3d4 !== _c3d1 && _c3d0 === '' &&
    !document.getElementById('oai_im_grado'),
    'jetS(0,2)=' + _c3jet + ' · g4=' + String(_c3d4).slice(0, 26) +
    ' · g1=' + String(_c3d1).slice(0, 26) + ' · g0=' + (_c3d0 === '' ? 'VACIO' : String(_c3d0).slice(0, 26)) +
    ' · sin campo oai_im_grado ' + !document.getElementById('oai_im_grado')]);""")

ESCRIBIR = ('--check' not in sys.argv)
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n)); fallo = True; continue
    if '`' in nuevo:
        print('ABORTA · "%s" trae un ACENTO GRAVE.' % nombre); fallo = True; continue
    S = S.replace(ancla, nuevo, 1)
if fallo:
    print('NADA SE ESCRIBIO.'); sys.exit(1)
if ESCRIBIR:
    io.open(RUTA, 'w', encoding='utf-8').write(S)
    r = subprocess.run(['node', '--check', RUTA], capture_output=True, text=True)
    if r.returncode != 0:
        print('OJO · node --check FALLO:'); print(r.stderr[:900]); sys.exit(2)
    print('OK · %d parches · %d -> %d bytes · node --check PASA' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez' % len(PARCHES))
