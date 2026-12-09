#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 30 - TAREA 4: las tablas CALCULADOS de la tricuspide y de la pulmonar.

/!\ TODO LO QUE ENTRA AL ARCHIVO PASA POR ACA (regla L26-h). El guardian aborta ANTES de
    escribir si un ancla no aparece exactamente una vez.
"""
import io, os, sys

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
RUTA = os.path.normpath(RUTA)

with io.open(RUTA, encoding='utf-8') as fh:
    S = fh.read()

ORIG = S
PARCHES = []


def P(nombre, ancla, nuevo):
    PARCHES.append((nombre, ancla, nuevo))


# ══════════════════════════════════════════════════════════════════════════════════════════
# 1 · LOS DERIVADOS — cada uno le pregunta al dueño que la app YA tiene
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t4-deriv-tri',
  """  R.gradEt = G(T.vmaxEt);

  /* ── PULMONAR ─────────────────────────────────────────────────────────────────────────── */
  R.gradIp = G(P.vmaxIp);
  R.gradEp = G(P.vmaxEp);""",
  """  R.gradEt = G(T.vmaxEt);
  /* ══ LOTE 30 - TAREA 4 — EL E/A Y EL E/e' TRICUSPIDEOS, AL DUEÑO PURO DE LA APP ═══════════
     `dopTricEstado(src)` acepta los valores INYECTADOS -- su lector interno es
     `src ? src[id] : (document.getElementById(id) || {}).value` -- asi que el visor le puede
     pasar lo que midio y recibir los DOS cocientes sin reescribir una sola formula. Es el unico
     par de cocientes de las cuatro valvulas que esta en esa situacion: los MITRALES viven inline
     en tres funciones que leen del DOM (`calcDiastolBSE2024`, `diastCeldasBasicas` y
     `calcDiastolASE2016`), que es la deuda que L26-g ya declara.
     ⚠️ Y VIENEN CON LAS BANDAS DEL DUEÑO DE REGALO, que es la mejor parte: esa funcion exige la
     onda E y la onda A entre 10 y 200 cm/s y la e' entre 1 y 20, y devuelve `null` para el
     cociente cuyos DOS insumos no esten dentro -- «media relacion es un numero que parece medido
     y no lo es», dice su comentario. Asi que la tabla de abajo no puede publicar un cociente
     fabricado con un valor imposible, y eso no es una banda nueva de este lote: es la que la app
     ya aplica a esos mismos tres campos.
     ⚠️ SE LLAMA CON GUARDA `typeof` porque vive en OTRO bloque `<script>`, igual que
     `pmadEstimar` y `_avaContinuidad`: un `ReferenceError` aca se llevaria puesto el cajon
     entero. Falla hacia `null`, o sea hacia «no se publica el cociente». */
  R.triEa = null; R.triEep = null;
  try {
    if (typeof dopTricEstado === 'function') {
      const _rt = dopTricEstado({ dt_onda_e: T.ondaE, dt_onda_a: T.ondaA,
                                  dt_eprime_lat: T.ePrimaLat });
      if (_rt) { R.triEa = _rt.ea; R.triEep = _rt.eep; }
    }
  } catch (e) { R.triEa = null; R.triEep = null; }

  /* ── PULMONAR ─────────────────────────────────────────────────────────────────────────── */
  R.gradIp = G(P.vmaxIp);
  R.gradEp = G(P.vmaxEp);
  /* ══ LOTE 30 - TAREA 4 — LA PAP MEDIA Y LA DIASTOLICA POR LA INSUFICIENCIA PULMONAR ═══════
     Las dos son la MISMA suma que hace `calcIP` para el informe -- «PAP media = 4 x Vmax-IP² +
     PmAD» y «PAP diastolica = 4 x Vmax-TD² + PmAD» -- y aca se COMPONE de dos dueños que ya
     existen en este bloque: `_medGradMmHg` para el `4v²` y `padPsap` para la presion auricular
     derecha. No se escribe una tercera formula, que es exactamente lo que `R.psap` ya hace con
     el gradiente de la IT: «es la MISMA suma que hace `calcPSAP`».
     ⚠️ EL GRADIENTE DE LA TELEDIASTOLICA NO EXISTIA y entra con su propio nombre: hasta hoy la
     fila de `pul.vmaxIpTd` era la unica velocidad del cajon sin su gradiente al lado, porque
     nadie lo consumia. Sale del MISMO `G`, asi que no hay un segundo `4v²`.
     ⚠️ SIN PmAD SE PUBLICA EL GRADIENTE SOLO, que es la regla de la orden y la que `calcIP` ya
     aplica con su rama «(sin PmAD)»: la presion pulmonar sin el termino auricular es el
     gradiente, no una presion -- y el rotulo lo dice. El que decide es `padPsap`, el MISMO dueño
     del que sale la PSAP de la tricuspide, asi que las tres presiones de este cajon no pueden
     discrepar sobre la presion de la auricula derecha del mismo paciente. */
  R.gradIpTd = G(P.vmaxIpTd);
  const _pad = (R.padPsap != null && R.padPsap > 0) ? R.padPsap : null;
  R.papm = (R.gradIp   != null) ? (R.gradIp   + (_pad || 0)) : null;
  R.papd = (R.gradIpTd != null) ? (R.gradIpTd + (_pad || 0)) : null;
  R.papConPad = (_pad != null);""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 2 · LAS FILAS `calc` — para que los calculados VIAJEN en la imagen guardada
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t4-filas-tri',
  """    if (D.padPsap != null)
      Rn('PmAD (VCI)' + (D.padPsapProv ? ' provisoria' : ''),
        String(D.padPsap), 'mmHg', null, false, ['tri.vciDiam'],
        (D.padPsapDifiere && D.padPsapApp != null) ? String(D.padPsapApp) : null);""",
  """    if (D.padPsap != null)
      Rn('PmAD (VCI)' + (D.padPsapProv ? ' provisoria' : ''),
        String(D.padPsap), 'mmHg', null, false, ['tri.vciDiam'],
        (D.padPsapDifiere && D.padPsapApp != null) ? String(D.padPsapApp) : null);
    /* ══ LOTE 30 - TAREA 4 — LOS DOS COCIENTES, MARCADOS `calc` ════════════════════════════
       Se emiten acá ADEMAS de en `_dopCalcFilas`, y es la leccion que MEDIR-5 dejo escrita con
       todas las letras: esta funcion no alimenta solo la tabla de pantalla, tambien
       `_dopSeccionesGuardado` -- la IMAGEN que se guarda en la biblioteca y que puede terminar
       en un PDF firmado -- y `_dopMetaGuardado`. Sacarlos de aca le quitaria los cocientes a un
       artefacto que circula solo, que es una perdida de contenido clinico. La marca `calc` es lo
       unico que los esconde de la tabla, por el filtro de `_dopFilasPantalla`.
       ⚠️ EL E/e' DECLARA SU ANILLO EN EL ROTULO AUNQUE HAYA UNO SOLO: la tricuspide tiene
       unicamente la e' lateral, asi que no hay ambiguedad para el medico que conoce la app --
       pero el artefacto que circula solo no la tiene, y es la misma razon por la que el AVAi
       lleva su BSA adentro del rotulo. */
    if (D.triEa  != null) Rc('E/A tricuspídeo',  n(D.triEa, 2),  '', null, false, ['tri.ondaE','tri.ondaA']);
    if (D.triEep != null) Rc("E/e' tricuspídeo (lateral)", n(D.triEep, 1), '', null, false, ['tri.ondaE','tri.ePrimaLat']);""")

P('t4-filas-pul',
  """    if (D.volVd != null) R('Vol Eyectivo VD', n(D.volVd, 1), 'mL', null, false, ['pul.diamTsvd','pul.vtiPul']);""",
  """    if (D.volVd != null) R('Vol Eyectivo VD', n(D.volVd, 1), 'mL', null, false, ['pul.diamTsvd','pul.vtiPul']);
    /* ══ LOTE 30 - TAREA 4 — LA PAP MEDIA Y LA DIASTOLICA, MARCADAS `calc` ═════════════════
       Mismo criterio que los dos cocientes tricuspideos: viajan en la imagen guardada y en su
       `meta`, y el filtro de `_dopFilasPantalla` las saca de la tabla porque viven debajo de la
       imagen. El rotulo publica la PmAD con la que salieron -- el documento declara el insumo que
       no viaja con el, que es la regla de este bloque -- o dice «sin PmAD» cuando no hay, que es
       la palabra que `calcIP` usa para el mismo caso. */
    if (D.papm != null)
      Lc('PAPm ' + (D.papConPad ? '(PmAD ' + D.padPsap + (D.padPsapProv ? ' provisoria' : '') + ')' : '(sin PmAD)'),
         n(D.papm, 0), 'mmHg', null, false, ['pul.vmaxIp']);
    if (D.papd != null)
      Lc('PAPd ' + (D.papConPad ? '(PmAD ' + D.padPsap + (D.padPsapProv ? ' provisoria' : '') + ')' : '(sin PmAD)'),
         n(D.papd, 0), 'mmHg', null, false, ['pul.vmaxIpTd']);""")

# ══════════════════════════════════════════════════════════════════════════════════════════
# 3 · LA TABLA CALCULADOS — las dos ramas nuevas
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t4-calcfilas',
  """    add('Gasto cardíaco', n(D.gc, 2), 'L/min',
        D.fc ? ('Vol. sistólico × ' + n(D.fc, 0) + ' lpm') : '');
  }
  return F;
}""",
  """    add('Gasto cardíaco', n(D.gc, 2), 'L/min',
        D.fc ? ('Vol. sistólico × ' + n(D.fc, 0) + ' lpm') : '');
  } else if (md === 'tri') {
    /* ══ LOTE 30 - TAREA 4 — LOS DOS COCIENTES DE LA TRICUSPIDE ════════════════════════════
       ⚠️ EL GRADIENTE VD-AD Y LA PSAP **NO** ESTAN ACA, Y ES UNA DECISION DEL MEDICO DEL
       09/12/2026. La orden del lote los listaba como contenido de esta tabla, y los dos ya son
       FILAS de la tabla de medidas de arriba -- «G. Máx AD-VD» y «PSAP (PmAD X)» --. Elegio
       dejarlas donde estan, y los dos motivos son medibles: la fila de la PSAP lleva el canal de
       nota `f[10]` que el lote 27 construyo para decir «en la app: X» cuando el informe tiene
       otro valor, que esta tabla no tiene; y su rotulo exacto lo leen cuatro casos maduros
       -- TC-250, TC-908, TC-1140 y TC-1148 -- dentro de la tabla. Duplicarlas en los dos lugares
       se le ofrecio y lo descarto: seria el mismo numero dos veces a 300 px de distancia.
       Asi que lo que entra es lo que NO existia en ninguna parte. */
    add('E/A tricuspídeo', n(D.triEa, 2), '', 'Onda E tricuspídea ÷ Onda A tricuspídea');
    add("E/e' tricuspídeo", n(D.triEep, 1), '',
        "Onda E tricuspídea ÷ e' anular lateral tricuspídeo");
  } else if (md === 'pul') {
    /* ══ LOTE 30 - TAREA 4 — LAS DOS PRESIONES PULMONARES POR LA IP ════════════════════════
       ⚠️ EL VOLUMEN SISTOLICO DEL VD **NO** ESTA ACA, por la MISMA decision del medico del
       09/12 aplicada a la valvula de al lado: ya es la fila «Vol Eyectivo VD» de la tabla de
       arriba, con el MISMO dueño (`_vsTsviCalc`, por `R.volVd`) y el mismo numero. La orden del
       lote lo listaba, y ponerlo tambien aca lo publicaria dos veces. Consecuencia declarada en
       L30-d: esta tabla aparece solo cuando hay una insuficiencia pulmonar medida, y midiendo
       nada mas el tracto de salida del VD no sale -- que es la regla «la tabla aparece SOLO
       cuando hay datos que la completen» aplicada a lo que esta tabla contiene.
       ⚠️ LA FORMULA DE LA COLUMNA DE LA DERECHA DICE EL TERMINO QUE FALTA cuando falta: sin VCI
       lo que se publica es el GRADIENTE y no una presion, y eso tiene que estar en las dos
       superficies -- el rotulo y la cuenta -- porque la columna del rotulo es la que viaja en la
       imagen guardada. */
    const _pmTxt = D.papConPad ? (' + PmAD ' + D.padPsap) : ' (falta la VCI para la PmAD)';
    add('PAPm', n(D.papm, 0), 'mmHg', '4 × Vmax proto-diast. IP²' + _pmTxt);
    add('PAPd', n(D.papd, 0), 'mmHg', '4 × Vmax telediastólica IP²' + _pmTxt);
  }
  return F;
}""")

ESCRIBIR = ('--check' not in sys.argv)
# ── guardian ──────────────────────────────────────────────────────────────────────────────
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
    S = S.replace(ancla, nuevo, 1)

if fallo:
    print('NADA SE ESCRIBIO.')
    sys.exit(1)

if ESCRIBIR:
    with io.open(RUTA, 'w', encoding='utf-8') as fh:
        fh.write(S)
    print('OK · %d parches · %d -> %d bytes' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez · %d -> %d bytes' %
          (len(PARCHES), len(ORIG), len(S)))
