#!/usr/bin/env python3
"""LOTE 32 - TAREA 2: el dueno unico de la cadena de PISA (EROA, Vol-R y FR).
Guardian: md5 del archivo vivo + cada ancla tiene que emparejar EXACTAMENTE una vez.
No escribe nada si una sola ancla falla."""
import hashlib, sys, io

P = 'index.html'
MD5_ESPERADO = 'de9b7154'
s = io.open(P, encoding='utf-8', newline='').read()
md5 = hashlib.md5(s.encode('utf-8')).hexdigest()[:8]
if md5 != MD5_ESPERADO:
    sys.exit('ABORTA: md5 del vivo es %s y se esperaba %s' % (md5, MD5_ESPERADO))

DUENO = '''window._vsTsviCalc = _vsTsviCalc;

/* ══ LOTE 32 - TAREA 2 — EL DUEÑO ÚNICO DE LA CADENA DE PISA ══════════════════════
   La ecuación del EROA por PISA estaba escrita CINCO veces —`cxPisa`, `calcIM_ESC`,
   `calcIA_ESC`, `calcIT_ESC` y el exportador de Excel— y las cinco leían del DOM. Esta recibe
   números y devuelve números: no toca un solo nodo, así que la puede llamar el visor, que mide
   antes de que el formulario exista.

   ⚠️ NO CAMBIA UN SOLO RESULTADO, Y ESO ES LO QUE LA HACE POSIBLE. Las cinco copias no
   encadenan igual —cuatro derivan el Vol-R del EROA YA REDONDEADO a un decimal y `cxPisa` del
   crudo—, así que el redondeo NO se decide acá: cada llamador pasa el `eroaCm2` con el que
   encadena hoy. Lo mismo con el Vol-R y el VSV de la FR. Un dueño de la ARITMÉTICA, no del
   redondeo.

   ⚠️ `frDenom` ES OBLIGATORIO Y NO TIENE VALOR POR OMISIÓN, y es lo único que vuelve seguro
   tener la FR acá. El denominador lo decide la válvula regurgitante y NO es el mismo: en la
   MITRAL es `volR + vsv` —`vsv` es el flujo anterógrado, así que el SV mitral es la suma— y en
   la AÓRTICA es `vsv` solo —la válvula regurgitante ES la aórtica, y la ASE 2017 (Zoghbi,
   folio 311) define «RF = RVol/SV_RegValv»—. El comentario de `calcIA_ESC` lo dice con todas
   las letras: «las dos expresiones se ven idénticas y dicen cosas distintas… un dueño único de
   esta cuenta sería el error, no el arreglo», y de ahí salió un defecto real —la mitral
   copiada a la aórtica—. Sin `frDenom` esta función devuelve `frPct: null`: la omisión no
   elige un lado, deja la fila sin dibujar.

   ⚠️ SOLO SE RECHAZA `NaN`, EL VACÍO Y EL AUSENTE — el infinito PASA, a propósito. Hoy
   ninguna de las cinco copias lo filtra, y sus llamadores tienen guardas propias que dependen
   de recibirlo: medido en el árbol anterior, con el Ø y el VTI del TSVI en 1e200 el `vsv` sale
   «Infinity» y la FR mitral publica «0%». Filtrarlo acá habría tirado un TypeError sobre
   `.toFixed` y se habría llevado la función entera. */
function _pisaCadena(o) {
  o = o || {};
  /* Solo NaN, vacío y ausente dan `null`. ±Infinity sigue siendo un número: ver la nota. */
  const cr = x => {
    if (x === null || x === undefined || x === '') return null;
    const n = Number(x);
    return Number.isNaN(n) ? null : n;
  };
  const R = { eroaMm2: null, eroaCm2: null, volrMl: null, frPct: null };
  /* El radio entra en milímetros (`rMm`, los cuatro de las válvulas) o en centímetros (`rCm`,
     que es la unidad del campo de la calculadora de cardio-oncología). Uno de los dos. */
  const rMm = cr(o.rMm);
  const rCm = (o.rCm !== null && o.rCm !== undefined && o.rCm !== '')
    ? cr(o.rCm) : (rMm === null ? null : rMm / 10);
  const va = cr(o.valiasCms), vmax = cr(o.vmaxCms);
  if (rCm !== null && va !== null && vmax !== null) {
    R.eroaMm2 = 2 * Math.PI * rCm ** 2 * va / vmax * 100;
    R.eroaCm2 = R.eroaMm2 / 100;
  }
  const eCm2 = (o.eroaCm2 !== null && o.eroaCm2 !== undefined && o.eroaCm2 !== '')
    ? cr(o.eroaCm2) : R.eroaCm2;
  const vti = cr(o.vtiCm);
  if (eCm2 !== null && vti !== null) R.volrMl = eCm2 * vti;
  const vr = (o.volrMl !== null && o.volrMl !== undefined && o.volrMl !== '')
    ? cr(o.volrMl) : R.volrMl;
  const vs = cr(o.vsMl);
  if (vr !== null && vs !== null && (o.frDenom === 'mas-vs' || o.frDenom === 'vs')) {
    R.frPct = vr / (o.frDenom === 'vs' ? vs : (vr + vs)) * 100;
  }
  return R;
}
window._pisaCadena = _pisaCadena;
'''

# (ancla, reemplazo)
CAMBIOS = [
    # 0) el dueno, pegado a su hermano `_vsTsviCalc`
    ('window._vsTsviCalc = _vsTsviCalc;\n', DUENO),
    # 1) cxPisa  (radio en cm, Vol-R desde el EROA CRUDO)
    ('''  const vmaxCms = vmax * CMS_POR_MS;
  const eroCm2 = (2 * Math.PI * r * r * va) / vmaxCms;   // cm²
  const eroMm2 = eroCm2 * 100;
''',
     '''  const vmaxCms = vmax * CMS_POR_MS;
  /* ⚠️ LOTE 32 - TAREA 2 — LA CUENTA SE FUE A `_pisaCadena`, QUE ES SU DUEÑO ÚNICO. Acá el
     radio viene en CENTÍMETROS —es la unidad del campo de esta calculadora, al contrario de las
     cuatro válvulas, que lo tienen en milímetros— así que se pasa por `rCm`.
     ⚠️ Y SU Vol-R ENCADENA DESDE EL EROA CRUDO, no desde el redondeado como las otras cuatro:
     eso no se tocó, se pasa el `eroaCm2` que el dueño devuelve sin redondear. La agrupación de
     la multiplicación cambió —`2π·r²·va/vmax·100` en vez de `(2π·r·r·va)/vmax`— y eso mueve
     el último bit: medido sobre 9.198.000 combinaciones, el error relativo máximo es 6,5e-16 y
     los dos números que esta función MUESTRA —EROA y Vol-R, los dos a cero decimales— cambian
     en CERO casos. */
  const _cxP = _pisaCadena({ rCm: r, valiasCms: va, vmaxCms: vmaxCms, vtiCm: vti });
  const eroCm2 = _cxP.eroaCm2;
  const eroMm2 = _cxP.eroaMm2;
'''),
    ('''    else vrEl.textContent = (eroCm2 * vti).toFixed(0) + ' ml';
''',
     '''    else vrEl.textContent = _cxP.volrMl.toFixed(0) + ' ml';
'''),
    # 2) calcIM_ESC
    ('''    const eroa = (2*Math.PI*(pisaR/10)**2*pisaVal/vmaxIMcms*100).toFixed(1);
''',
     '''    const eroa = _pisaCadena({ rMm: pisaR, valiasCms: pisaVal, vmaxCms: vmaxIMcms }).eroaMm2.toFixed(1);
'''),
    ('''      const volR = (PF(eroa)/100*itvIM).toFixed(1);
''',
     '''      /* El `eroaCm2` se pasa YA REDONDEADO, que es el encadenamiento de esta fila y no una
         decision del dueno: ver su nota. */
      const volR = _pisaCadena({ eroaCm2: PF(eroa)/100, vtiCm: itvIM }).volrMl.toFixed(1);
'''),
    ('''        const fr = (PF(volR)/(PF(volR)+PF(vsv))*100).toFixed(0);
''',
     '''        /* `mas-vs`: en la MITRAL la valvula regurgitante es la mitral y `vsv` es el flujo
           ANTEROGRADO, asi que el SV mitral es `volR + vsv`. La aortica usa `vs`. */
        const fr = _pisaCadena({ volrMl: PF(volR), vsMl: PF(vsv), frDenom: 'mas-vs' }).frPct.toFixed(0);
'''),
    # 3) calcIA_ESC
    ('''    const eroa = (2*Math.PI*(pisaR/10)**2*pisaVal/vmaxCWcms*100).toFixed(1);
    /* ⚠️ LAS TRES FILAS DEL PISA ESTÁN ENCADENADAS''',
     '''    const eroa = _pisaCadena({ rMm: pisaR, valiasCms: pisaVal, vmaxCms: vmaxCWcms }).eroaMm2.toFixed(1);
    /* ⚠️ LAS TRES FILAS DEL PISA ESTÁN ENCADENADAS'''),
    ('''      const volR = (PF(eroa)/100*vtiIA).toFixed(1);
''',
     '''      const volR = _pisaCadena({ eroaCm2: PF(eroa)/100, vtiCm: vtiIA }).volrMl.toFixed(1);
'''),
    ('''      const frNum = PF(volR)/vsv*100;
''',
     '''      /* `vs`: acá la válvula regurgitante ES la aórtica, así que el denominador es el VSV solo.
         Con un `vsv` infinito el dueño devuelve `null` en vez del `0` de antes, y las cuatro
         lecturas de abajo salen igual: `Number.isFinite(null)` es `false`, que es el mismo lado
         al que caían el `frOk` —por `Number.isFinite(vsv)`— y el mensaje. Medido en el A/B. */
      const frNum = _pisaCadena({ volrMl: PF(volR), vsMl: vsv, frDenom: 'vs' }).frPct;
'''),
    # 4) calcIT_ESC
    ('''    eroa = (2*Math.PI*(pisaR/10)**2*pisaVal/vmaxCWcms*100).toFixed(1);
''',
     '''    eroa = _pisaCadena({ rMm: pisaR, valiasCms: pisaVal, vmaxCms: vmaxCWcms }).eroaMm2.toFixed(1);
'''),
    ('''      volR = (PF(eroa)/100*vtiIT).toFixed(1);
''',
     '''      volR = _pisaCadena({ eroaCm2: PF(eroa)/100, vtiCm: vtiIT }).volrMl.toFixed(1);
'''),
    # 5) exportador de Excel
    ('''  if (pr && pv && ivmax) { eroa = 2*Math.PI*Math.pow(pr/10,2)*pv/(ivmax*CMS_POR_MS)*100;
                           if (iitv) volr = Number(eroa.toFixed(1))/100*iitv; }
''',
     '''  /* LOTE 32 - TAREA 2: la cuenta se fue a `_pisaCadena`. `Math.pow(x,2)` y `x**2` dan el MISMO
     double —verificado bit a bit sobre 3.766.800 combinaciones— así que esta columna no se
     mueve, y el Vol-R sigue derivando del EROA redondeado a un decimal. */
  if (pr && pv && ivmax) { eroa = _pisaCadena({ rMm: pr, valiasCms: pv,
                                                vmaxCms: ivmax*CMS_POR_MS }).eroaMm2;
                           if (iitv) volr = _pisaCadena({ eroaCm2: Number(eroa.toFixed(1))/100,
                                                          vtiCm: iitv }).volrMl; }
'''),
]

for i, (a, b) in enumerate(CAMBIOS):
    n = s.count(a)
    if n != 1:
        sys.exit('ABORTA: ancla %d empareja %d veces (tiene que ser 1):\n%r' % (i, n, a[:120]))

for a, b in CAMBIOS:
    s = s.replace(a, b, 1)

io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('OK: %d anclas aplicadas' % len(CAMBIOS))
