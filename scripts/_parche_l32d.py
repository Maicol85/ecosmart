#!/usr/bin/env python3
"""LOTE 32: cierra un filo que la lectura de MI PROPIO diff encontro (Nivel 1 de CLAUDE.md).

`_pisaCadena` trataba `NaN` como «ausente» en las TRES entradas de sobreescritura
-`eroaCm2`, `volrMl` y `vsMl`-, que es justamente por donde los llamadores le pasan una cadena
que ellos mismos acaban de producir con `.toFixed()`. Con `NaN` ahi la funcion devolvia `null` y
el `.toFixed()` del llamador LANZABA un TypeError, donde el arbol anterior publicaba «NaN» y
seguia. CHEQUEA ANTES DE ESCRIBIR."""
import sys, io, subprocess, tempfile, os
P='index.html'
s=io.open(P,encoding='utf-8',newline='').read()

A = """  /* Solo NaN, vacío y ausente dan `null`. ±Infinity sigue siendo un número: ver la nota. */
  const cr = x => {
    if (x === null || x === undefined || x === '') return null;
    const n = Number(x);
    return Number.isNaN(n) ? null : n;
  };
"""
B = """  /* Solo NaN, vacío y ausente dan `null`. ±Infinity sigue siendo un número: ver la nota. */
  const cr = x => {
    if (x === null || x === undefined || x === '') return null;
    const n = Number(x);
    return Number.isNaN(n) ? null : n;
  };
  /* ⚠️ LAS TRES ENTRADAS DE SOBREESCRITURA USAN `crn`, QUE DEJA PASAR `NaN`, Y ESTO CIERRA UN
     CAMINO QUE **LANZABA** DONDE EL ÁRBOL ANTERIOR NO LANZABA. Encontrado leyendo este mismo
     diff, no por una prueba.
     `eroaCm2`, `volrMl` y `vsMl` son por donde un llamador le pasa una cadena que ÉL MISMO
     acaba de producir con `.toFixed()`, y esa cadena puede ser `'NaN'`: con el radio en 1e200 y
     la Vmax en 1e307 el EROA sale `Infinity/Infinity` = `NaN`, `.toFixed(1)` da `'NaN'` y
     `PF('NaN')` da `NaN`. Con `cr` eso se leía como «ausente», la función devolvía `null` y el
     `.toFixed(1)` del llamador tiraba un **TypeError** que se habría llevado `calcIM_ESC` a la
     mitad, dejando la pantalla escrita por partes. El árbol anterior publicaba `'NaN'` y seguía.
     Con `crn` el `NaN` se propaga por la aritmética igual que antes y el llamador lo publica.
     Las entradas PRIMARIAS siguen con `cr` a propósito: las cinco copias las guardan tras un
     `if` que ya descarta el cero y el vacío, y ahi «no hay dato» es la respuesta correcta. */
  const crn = x => (x === null || x === undefined || x === '') ? null : Number(x);
"""
C = """  const eCm2 = (o.eroaCm2 !== null && o.eroaCm2 !== undefined && o.eroaCm2 !== '')
    ? cr(o.eroaCm2) : R.eroaCm2;
"""
D = """  const eCm2 = (o.eroaCm2 !== null && o.eroaCm2 !== undefined && o.eroaCm2 !== '')
    ? crn(o.eroaCm2) : R.eroaCm2;
"""
E = """  const vr = (o.volrMl !== null && o.volrMl !== undefined && o.volrMl !== '')
    ? cr(o.volrMl) : R.volrMl;
  const vs = cr(o.vsMl);
"""
F = """  const vr = (o.volrMl !== null && o.volrMl !== undefined && o.volrMl !== '')
    ? crn(o.volrMl) : R.volrMl;
  const vs = crn(o.vsMl);
"""
for i,(a,b) in enumerate([(A,B),(C,D),(E,F)]):
    n=s.count(a)
    if n!=1: sys.exit('ABORTA: ancla %d empareja %d veces'%(i,n))
for a,b in [(A,B),(C,D),(E,F)]:
    s=s.replace(a,b,1)

fd,tmp=tempfile.mkstemp(suffix='.html'); os.close(fd)
io.open(tmp,'w',encoding='utf-8',newline='').write(s)
io.open(P,'w',encoding='utf-8',newline='').write(s)
os.unlink(tmp)
r=subprocess.run(['python3','scripts/check_js_inline.py'],capture_output=True,text=True)
print(r.stdout.strip().splitlines()[-1] if r.stdout else r.stderr[:200])
print('OK: crn aplicado en las tres entradas de sobreescritura')
