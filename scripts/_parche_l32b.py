#!/usr/bin/env python3
"""LOTE 32 - TAREA 3: las filas de EROA / Vol-R / FR en la tabla de CALCULADOS del visor.
Guardian: cada ancla empareja EXACTAMENTE una vez. No escribe si una sola falla."""
import sys, io
P='index.html'
s=io.open(P,encoding='utf-8',newline='').read()

A1='''  /* ── PULMONAR ─────────────────────────────────────────────────────────────────────────── */
  R.gradIp = G(P.vmaxIp);'''
B1='''  /* ══ LOTE 32 - TAREA 3 — EL EROA, EL Vol-R Y LA FR POR PISA, AL DUEÑO ÚNICO ══════════
     `_pisaCadena` es el dueño que la TAREA 2 extrajo de las cinco copias: el visor le pasa lo
     que midió y recibe los tres números sin reescribir una sola fórmula. Es el mismo patrón que
     el lote 30 usó con `dopTricEstado`.

     ⚠️ EL ENCADENAMIENTO ES EL DEL INFORME, NO UNO PROPIO, y de eso depende que las dos
     pantallas publiquen el MISMO número sobre el mismo paciente. `calcIM_ESC` deriva el Vol-R
     del EROA **ya redondeado a un decimal** y la FR del Vol-R y del VSV **ya redondeados**, así
     que acá se hace igual, con `toFixed` intermedios. Derivar del crudo daría un Vol-R que
     difiere del de la fila de al lado en el mismo estudio —es el defecto que el exportador de
     Excel ya pagó y que su propio comentario documenta.

     ⚠️ LAS Vmax SE CONVIERTEN A cm/s ANTES DE ENTRAR, y no es opcional: el cociente
     `Valiasing / Vmax` es adimensional y las dos tienen que estar en la MISMA unidad. El visor
     guarda `mit.vmaxIm` y `tri.vmaxIt` en m/s —la unidad de sus campos del informe, `im_vmax` y
     `vmax_it`— y los dos Valiasing en cm/s —son Doppler COLOR, `pisa_val` e `it_pisa_val`—.
     El factor sale de `CMS_POR_MS` y no de un literal retipeado.

     ⚠️ LA FR TRICUSPÍDEA **NO** SE CALCULA, Y NO ES UN OLVIDO. Ninguna función de esta app la
     calcula —`calcIT_ESC` produce EROA y Vol-R y nada más, e `IT_CRIT` tiene tres claves sin
     FR— y la Tabla 14 de la ASE 2017 (folio 350) no publica banda de FR para la IT: sus filas
     son VCW, EROA, RVol, densidad del chorro por CW, radio PISA y área del jet color. Inventar
     la cuenta o la banda es lo que esta casa no hace sola. Declarado en L32-a.

     ⚠️ Y LA FR MITRAL SE ALIMENTA DEL TSVI DEL ACORDEÓN AÓRTICO, que es donde esos dos campos
     ya viven —`ao.diam` y `ao.vtiTsvi`—. Es exactamente lo que el «AVM por continuidad» ya
     hace, con el mismo dueño (`_vsTsviCalc`) y la misma advertencia en la fila: un porcentaje
     que depende de dos campos de otra válvula del cajón se lee como autónomo si no lo dice.

     Las llamadas van con guarda `typeof` porque las dos funciones viven en OTRO bloque
     `<script>`, igual que `pmadEstimar` y `_avaContinuidad`: un `ReferenceError` acá se
     llevaría el cajón entero. Falla hacia `null`, o sea hacia «la fila no se dibuja». */
  R.eroaIm = null; R.volrIm = null; R.frIm = null; R.vsTsviPisa = null;
  R.eroaIt = null; R.volrIt = null;
  try {
    if (typeof _pisaCadena === 'function' && typeof CMS_POR_MS !== 'undefined') {
      const cms = x => (x > 0) ? (x * CMS_POR_MS) : null;
      /* --- MITRAL --- */
      const _eIm = _pisaCadena({ rMm: (M.pisa > 0 ? M.pisa : null),
                                 valiasCms: (M.vmaxAlias > 0 ? M.vmaxAlias : null),
                                 vmaxCms: cms(M.vmaxIm) }).eroaMm2;
      if (_eIm != null && isFinite(_eIm)) {
        R.eroaIm = _eIm;
        const _vIm = _pisaCadena({ eroaCm2: Number(_eIm.toFixed(1)) / 100,
                                   vtiCm: (M.vtiIm > 0 ? M.vtiIm : null) }).volrMl;
        if (_vIm != null && isFinite(_vIm)) {
          R.volrIm = _vIm;
          const _vs = (typeof _vsTsviCalc === 'function') ? _vsTsviCalc(A.diam, A.vtiTsvi) : null;
          if (_vs != null && isFinite(_vs) && _vs > 0) {
            R.vsTsviPisa = _vs;
            const _fr = _pisaCadena({ volrMl: Number(_vIm.toFixed(1)),
                                      vsMl: Number(_vs.toFixed(1)),
                                      frDenom: 'mas-vs' }).frPct;
            if (_fr != null && isFinite(_fr)) R.frIm = _fr;
          }
        }
      }
      /* --- TRICÚSPIDE (sin FR: ver la nota) --- */
      const _eIt = _pisaCadena({ rMm: (T.pisa > 0 ? T.pisa : null),
                                 valiasCms: (T.vmaxAlias > 0 ? T.vmaxAlias : null),
                                 vmaxCms: cms(T.vmaxIt) }).eroaMm2;
      if (_eIt != null && isFinite(_eIt)) {
        R.eroaIt = _eIt;
        const _vIt = _pisaCadena({ eroaCm2: Number(_eIt.toFixed(1)) / 100,
                                   vtiCm: (T.vtiIt > 0 ? T.vtiIt : null) }).volrMl;
        if (_vIt != null && isFinite(_vIt)) R.volrIt = _vIt;
      }
    }
  } catch (e) {
    R.eroaIm = null; R.volrIm = null; R.frIm = null; R.vsTsviPisa = null;
    R.eroaIt = null; R.volrIt = null;
  }

''' + A1

A2='''    add('AVM por continuidad', n(D.avmCont, 2), 'cm²', 'con el Diam TSVI y el VTI TSVI de la aórtica');
'''
B2=A2 + '''    /* ══ LOTE 32 - TAREA 3 — LA CADENA DE PISA DE LA MITRAL ═════════════════════
       Las tres van en su orden de dependencia, que es el de la pantalla del informe: el Vol-R
       sale del EROA y la FR del Vol-R. Y como cada `add` descarta el `null`, una cadena a medias
       dibuja lo que tiene y nada más —la fila que falta no sale con un guion—.
       ⚠️ LA FILA DE LA FR DICE DE DÓNDE SALE SU DENOMINADOR, por la misma razón que la del AVM
       por continuidad: sus dos insumos se miden en la válvula AÓRTICA del cajón. */
    add('EROA por PISA', n(D.eroaIm, 1), 'mm²', '2π × radio PISA² × Valiasing ÷ Vmax IM');
    add('Vol. regurgitante', n(D.volrIm, 1), 'mL', 'EROA × VTI IM');
    add('Fracción regurgitante', n(D.frIm, 0), '%',
        'Vol-R ÷ (Vol-R + vol. sistólico del TSVI), con el Diam TSVI y el VTI TSVI de la aórtica');
'''

A3='''    add("E/e' tricuspídeo", n(D.triEep, 1), '',
        "Onda E tricuspídea ÷ e' anular lateral tricuspídeo");
'''
B3=A3 + '''    /* ══ LOTE 32 - TAREA 3 — LA CADENA DE PISA DE LA TRICÚSPIDE, SIN FR ══════════════
       ⚠️ SON DOS FILAS Y NO TRES, y es lo mismo que la pantalla del informe tiene: la columna 3
       de la insuficiencia tricuspídea lleva dos casillas, porque la fracción regurgitante de la
       IT no la calcula ninguna función de esta app y la Tabla 14 de la ASE 2017 (folio 350) no
       publica banda de FR para la IT. Ver la nota de `_dopDerivados` y L32-a. */
    add('EROA por PISA', n(D.eroaIt, 1), 'mm²', '2π × radio PISA IT² × Valiasing IT ÷ Vmax IT');
    add('Vol. regurgitante', n(D.volrIt, 1), 'mL', 'EROA × VTI IT');
'''

for i,(a,b) in enumerate([(A1,B1),(A2,B2),(A3,B3)]):
    n=s.count(a)
    if n!=1: sys.exit('ABORTA: ancla %d empareja %d veces:\n%r'%(i,n,a[:140]))
for a,b in [(A1,B1),(A2,B2),(A3,B3)]:
    s=s.replace(a,b,1)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('OK: 3 anclas aplicadas')
