# El dueño único de la cadena de PISA, y las filas calculadas de mitral y tricúspide (lote 32)

Mapa de la tanda del **2026-12-10**. Armado sobre el cierre del lote 32 y **sin números de línea a
propósito**: la línea cambia en cada edición, el nombre de la función no.

Si lo que hay que tocar es **el EROA, el Vol-R o la FR por PISA** —en cualquiera de las cinco
superficies donde se publican—, **las filas calculadas de la mitral o de la tricúspide del visor**,
o **la banda de plausibilidad del THP o de las ondas tricuspídeas del cajón**, es acá.

Lo de al lado: `docs/mapa/l30-tricuspide-calculados.md` (las filas y los dos cocientes que el lote
30 agregó), `docs/mapa/l28-tablas-por-boton.md` (cuándo se ve cada tabla del visor),
`docs/mapa/valvulas.md` (los cortes y las bandas de severidad).

---

## 1 · `_pisaCadena` — el dueño único

Vive pegado a su hermano `_vsTsviCalc`, que es el dueño del volumen sistólico del TSVI. Es **pura**:
recibe números, devuelve números y **no toca un solo nodo del documento**, que es lo que la vuelve
usable desde el visor —que mide antes de que el formulario esté cargado—.

```
_pisaCadena({ rMm | rCm, valiasCms, vmaxCms, vtiCm, eroaCm2, volrMl, vsMl, frDenom })
  → { eroaMm2, eroaCm2, volrMl, frPct }
```

| entrada | qué es | quién la pasa |
|---|---|---|
| `rMm` | radio del hemisferio, en **milímetros** | las cuatro válvulas |
| `rCm` | el mismo radio en **centímetros** | sólo `cxPisa`, que es la unidad de su campo |
| `valiasCms` | velocidad de aliasing, **cm/s** (Doppler color) | las cinco |
| `vmaxCms` | Vmax del jet **ya en cm/s** | las cinco, convirtiendo con `CMS_POR_MS` |
| `vtiCm` | VTI del jet de regurgitación, cm | las cinco |
| `eroaCm2` | **sobreescribe** el EROA con el que se encadena el Vol-R | el que encadena desde el redondeado |
| `volrMl` | **sobreescribe** el Vol-R con el que se encadena la FR | `calcIM_ESC` y `calcIA_ESC` |
| `vsMl` | volumen sistólico del TSVI, mL | `calcIM_ESC`, `calcIA_ESC` y el visor |
| `frDenom` | `'mas-vs'` (mitral) o `'vs'` (aórtica) — **obligatorio** | los dos que publican FR |

### Tres cosas que el dueño NO decide, y conviene no «arreglarlas»

1. **El REDONDEO.** Las cinco copias no encadenan igual: cuatro derivan el Vol-R del EROA **ya
   redondeado a un decimal** y `cxPisa` del crudo. Por eso existen `eroaCm2` y `volrMl` como
   sobreescritura. Un dueño que redondeara por su cuenta movería números publicados.
2. **El DENOMINADOR de la FR.** `frDenom` no tiene valor por omisión: sin él devuelve
   `frPct: null`. En la mitral el denominador es `volR + vsv` y en la aórtica `vsv` solo, porque
   `vsv` ocupa un rol distinto en cada válvula (ASE 2017, Zoghbi folio 311). El comentario de
   `calcIA_ESC` ya declaraba que un dueño único de **esa** cuenta sería el error, y de ahí salió un
   defecto real: la mitral copiada a la aórtica. La omisión no elige un lado.
3. **El INFINITO pasa, y el `NaN` también — pero sólo por las tres entradas de sobreescritura.**
   `cr()` (las entradas primarias) rechaza `NaN`, el vacío y el ausente; `crn()` (`eroaCm2`,
   `volrMl` y `vsMl`) rechaza sólo el vacío y el ausente. La diferencia **cerraba un camino que
   lanzaba**: por esas tres entradas el llamador le pasa una cadena que él mismo produjo con
   `.toFixed()`, y esa cadena puede ser `'NaN'`. Ver **L32-g**.
4. **El INFINITO pasa.** `cr()` rechaza sólo `NaN`, el vacío y el ausente. Medido en el árbol
   anterior: con el Ø y el VTI del TSVI en 1e200 el `vsv` sale «Infinity» y la FR mitral publica
   «0%». Filtrarlo acá habría tirado un `TypeError` sobre `.toFixed` y se habría llevado la función
   entera.

### Los cinco llamadores

| llamador | qué pasa | precisión que publica |
|---|---|---|
| `cxPisa` (cardio-oncología) | `rCm`, y el Vol-R desde el `eroaCm2` **crudo** | 0 decimales |
| `calcIM_ESC` (pantalla de la IM) | `rMm`; Vol-R desde el EROA redondeado; FR con `'mas-vs'` | 1 / 1 / 0 |
| `calcIA_ESC` (pantalla de la IAo) | `rMm`; Vol-R desde el redondeado; FR con `'vs'` | 1 / 1 / 0 |
| `calcIT_ESC` (pantalla de la IT) | `rMm`; Vol-R desde el redondeado; **sin FR** | 1 / 1 |
| `_labExcelRow` (exportador) | `rMm`; Vol-R desde el redondeado | la columna redondea a 1 |

---

## 2 · Las filas calculadas del visor

Los números se derivan en **`_dopDerivados`** —`R.eroaIm`, `R.volrIm`, `R.frIm`, `R.vsTsviPisa`,
`R.eroaIt`, `R.volrIt`— y se **rotulan** en `_dopCalcFilas`. Ninguna fórmula se escribe en el
pintor, que es la regla que esa función ya declara.

**Mitral, tres filas**: `EROA por PISA` (mm²), `Vol. regurgitante` (mL) y `Fracción regurgitante`
(%). **Tricúspide, dos**: EROA y Vol-R, **sin FR** (ver § 4).

### El encadenamiento es el del informe, no uno propio

De eso depende que las dos pantallas publiquen el mismo número sobre el mismo paciente: el Vol-R
sale del EROA **ya redondeado a un decimal** y la FR del Vol-R y del VSV **ya redondeados**, con
`toFixed` intermedios. Medido con radio 9 mm, Valiasing 40 cm/s, Vmax 5 m/s y VTI 150 cm: el visor
publica **40,7 mm² / 61,1 mL / 47 %** y `calcIM_ESC` publica los mismos tres.

### Dónde viven los insumos, y qué dice cada fila

- La **mitral** los tiene todos en su acordeón: `mit.pisa`, `mit.vmaxAlias`, `mit.vmaxIm`,
  `mit.vtiIm`.
- El **denominador de la FR** sale del acordeón **aórtico** —`ao.diam` y `ao.vtiTsvi`, con el dueño
  `_vsTsviCalc`—, igual que el «AVM por continuidad». **La fila lo dice**: un porcentaje que
  depende de dos campos de otra válvula del cajón se lee como autónomo si no se declara.
- La **tricúspide** los tiene todos en el suyo: `tri.pisa`, `tri.vmaxAlias`, `tri.vmaxIt`,
  `tri.vtiIt`.

### Las Vmax se convierten en el borde

El cociente `Valiasing / Vmax` es adimensional, así que las dos tienen que estar en la misma
unidad. El visor guarda `mit.vmaxIm` y `tri.vmaxIt` en **m/s** —la unidad de sus campos del
informe, `im_vmax` y `vmax_it`— y los dos Valiasing en **cm/s** —son Doppler color, `pisa_val` e
`it_pisa_val`—. El factor sale de `CMS_POR_MS`. Sin la conversión el EROA sale **cien veces** más
grande, y lo ataja TC-1180 (B2).

### Una fila que no tiene con qué calcularse NO se dibuja

Es la regla que la tabla ya seguía: un guion al lado de una unidad se lee como «medido y dio cero».
Y como las tres están **encadenadas**, una cadena a medias dibuja lo que tiene: con el PISA solo el
EROA, con el VTI del jet también el Vol-R, y con el TSVI la FR.

---

## 3 · Los cuatro cables de plausibilidad

`_DOP_BANDA_DE` pasa de **12 a 16** entradas. ⚠️ **Y el 13 que este repo publicaba era falso**: contadas sobre el archivo, en `93d8b7b` eran **12** —`ao.vmax`, `ao.vtiTsvi`, `ao.diam`, `ao.pht`, `mit.ondaE`, `mit.ondaA`, `mit.ePrimaSept`, `mit.ePrimaLat`, `tri.vmaxIt`, `pul.diamTsvd`, `pul.vtiPul` y `pul.vmaxEp`—, y **no entra un solo número nuevo**: entran cuatro
cables a dueños que la app ya tenía.

| campo del visor | par | dueño |
|---|---|---|
| `mit.pht` | [20, 600] ms | `EM_BANDA_PLAUS.thp` |
| `tri.thpVt` | [50, 400] ms | `ET_CRIT.thp.banda` |
| `tri.ondaE` | [5, 200] cm/s | `CHM_RANGO.dt_onda_e` |
| `tri.ondaA` | [5, 200] cm/s | `CHM_RANGO.dt_onda_a` |

Los dos primeros **no viven** en `DCM_RANGO` ni en `CHM_RANGO`, que son las dos tablas que
`_dopBanda` consultaba. Por eso gana un tercer respaldo, **`_DOP_BANDA_OTRA`**, que nombra uno por
uno los dos campos con su tabla, en vez de encadenar respaldos genéricos: así se lee de dónde sale
cada par sin adivinar el orden de caída. **La tabla se resuelve DENTRO de la función flecha**, para
que este `const` no dependa de que el otro bloque `<script>` ya haya evaluado —la zona muerta de un
`const` no da `undefined`: **lanza**—.

⚠️ **La conducta es BLOQUEAR, no avisar**: `_dopNormalizar` devuelve `null` fuera de banda y
`_dopCapturar` **no guarda** el valor y lo dice con un aviso que nombra el rango. Es la misma de
las otras trece.

⚠️ **El TDE queda SIN banda**, y es a propósito: el único par que podría prestarse es
`DCM_RANGO.tde` [40, 500], que es el de la **función diastólica**, y la orden lo prohíbe
expresamente. Los techos derivados de `THP_FACTOR` que se habían propuesto —2253 ms y 1946— no
pueden morder: un ciclo cardíaco a 40 lpm dura 1500 ms.

⚠️ **El motivo por el que `mit.pht` estaba excluido era el PISO y no el techo.** Su nota decía que
tomaría la banda del PHT **aórtico** —`ia_pht` [50, 1500]— y que una mitral normal tiene un THP de
30 a 60 ms. `EM_BANDA_PLAUS.thp` tiene piso **20**, «porque el llenado restrictivo acorta la bajada
de la E… y ahí el valor es real», así que la objeción desaparece.

---

## 4 · Por qué la tricúspide no tiene FR

**Ninguna función de esta app la calcula** —`calcIT_ESC` produce EROA y Vol-R y nada más—,
**`IT_CRIT` tiene tres claves y ninguna de FR** —`vc`, `eroa`, `volr`— y **la Tabla 14 de la ASE
2017 (Zoghbi, folio 350) no publica banda de FR para la IT**: sus filas son VCW, EROA, RVol,
densidad del chorro por CW, radio PISA y área del jet color. La pantalla del informe ya declara la
misma parada con dos casillas y no tres.

El día que haya criterio es **una línea**: el dueño ya tiene la aritmética y sólo hace falta decidir
el denominador y su fuente. Queda en `docs/PENDIENTES.md` → **L32-a**.

---

## 5 · Los casos

| caso | qué fija |
|---|---|
| **TC-1178** | el dueño es puro (censo de los 1138 controles, 0 cambios), acepta mm y cm, exige `frDenom`, deja pasar el infinito, y las cinco copias publican lo mismo |
| **TC-1179** | la cadena mitral con el gesto real: las filas aparecen de a una, los tres números son los del informe, la fila de la FR nombra el TSVI de la aórtica, y dibujar la tabla no escribe un campo |
| **TC-1180** | la tricúspide: dos filas y no tres, con el control negativo de que la **mitral** sí trae FR |
| **TC-1181** | los cuatro cables comparados contra el **dueño** y no contra un literal, los techos viejos intactos, el TDE sin banda, y el rechazo con el gesto real |
| **TC-1170 (A7)** | adaptado: las dos que ganaron banda traen el par de su dueño, las otras cinco siguen sin ninguna |

**Barrido de mutaciones**: `scripts/_mut_l32.py`, 24 dirigidas con sus anclas verificadas antes.
**Sonda del A/B de la TAREA 2**: `scripts/_probe_l32.mjs` + `scripts/_probe_l32_t2_cuerpo.js`.
**Sonda de verificación de las TAREAS 3 y 5**: `scripts/_probe_l32_t35_cuerpo.js`.
**Corredor de la suite**: `scripts/_lotes_l32.sh`, con los cinco defectos de L31-e cerrados.
