# Lote 25 — las tablas en la columna de su vista, el Área sin tabla vacía, el tacho del volumen
# de la AI, la PmAD de la VCI y el número que se muestra

Sello **`v20261206-1107`**, md5 **`bab67263`**, **203.006** líneas. Línea base **`6e23abc`**, el
cierre del lote 24. Cinco tareas con código y dos reportes previos.

**El diff son 544 líneas agregadas y 117 quitadas**, medido con `git diff --numstat` contra
`6e23abc` sobre el árbol ya sellado, de las que **254 son código de verdad**, 284 comentario y 6
en blanco — las 544 cierran exacto, y el filtro lleva el estado del comentario de bloque.
**Los nueve patrones en CERO**, contados sobre las líneas agregadas y no de memoria: `innerHTML`,
`eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>`.
El único `id="` que el diff muestra es `eco-build-sello`, que **ya existía** y reaparece porque el
sello cambió. **Semgrep queda en su línea base exacta de 126 WARNING / 0 ERROR.**

---

## 1 · TAREA 1 — las dos tablas viven en la columna de SU vista

### Los dos dueños nuevos

| función | qué contesta | quién la consulta |
|---|---|---|
| `_medResVistaUnica()` | «¿hay **una sola** vista a la vista? ¿cuál?» | `_medResMudar`, `_simpFilaVistaSync`, `_aivFilaVistaSync` |
| `_medResMudar(id)` | mueve ese nodo a la ranura de la vista única, o lo devuelve al nivel del modal | los tres pintores |

⚠️ **LA PREGUNTA ES «SE VE», NO «EXISTE».** `_vTodas()` devuelve las vistas **montadas**, y a
1190 px la aplicación muestra **una por vez** aunque las dos estén montadas: el corte de dos
vistas es **1369 px**, medido barriendo la ventana. Preguntar por la existencia dejaría las dos
tablas al nivel del modal justo en el ancho del médico.

⚠️ **Y SE MIDE POR `offsetParent` DEL PANEL, no por un `style.display`.** El panel de una vista se
puede esconder por su propio estilo, por la clase `cine-sinpanel` de su columna o por el corte de
ancho; mirar un solo estilo deja los otros dos afuera. Es la misma razón por la que
`clnkPanelALaVista` mide la caja del nodo.

### El filtro por vista, y el defecto 1c

`_simpTablaHTML(soloPfx)` y `_aivTablaHTML(soloPfx)` reciben el prefijo de la vista y **filtran**
sus filas monoplanares por `f.pfx`. Con `soloPfx` en `null` devuelven la tabla entera, que es lo
que la integrada del medio necesita.

⚠️ **EL DEFECTO QUE EL MÉDICO REPORTÓ TENÍA UNA SEGUNDA PUERTA, Y LA PRIMERA NO LO REPRODUCÍA.**
«La vista de la izquierda declarada A2C mostraba las filas de la A4C» no se reproduce abriendo dos
vistas: ahí cada una tiene su prefijo y el filtro acierta. Se reproduce por
**`medSimpsonSegundaVista()`** — las **dos ventanas declaradas dentro de UNA sola vista—, donde el
código tomaba `filter(...)[0]`, o sea la **primera**, sin mirar cuál ventana era. Con la A2C
declarada primero, la fila que salía era la de la A4C.

### Lo medido

| ancho | columna | tabla | desborde |
|---|---|---|---|
| 1190 px (una vista) | **380 px** | entra con sus cuatro botones | **0** |
| 390 px (celular) | **328 px** | entra | **0** |

**No hubo que apretar la tipografía ni sacar una columna**, que es lo que el punto 1e manda medir
antes de diseñar: con 380 px la tabla entra como está.

⚠️ **LA PRIMERA MEDICIÓN DIO 558 px Y ERA FALSA**: forzaba `flex-direction:row !important` para
ver las dos vistas, y eso reparte el ancho de otra forma. La medición limpia, sin forzar nada,
da 380 y 328.

### El punto 1g, conservado

El valor del biplano **aparece dos veces** —en la tabla de su vista y en la integrada del medio— y
eso **no se tocó**: son dos superficies que publican el mismo número del mismo dueño, y el punto
1g lo pide expresamente.

---

## 2 · TAREA 2 — la herramienta Área no muestra una tabla vacía de entrada

Una sola línea decide: `if (v2 == null) return;` dentro del `forEach` de `_MED_EST_AREA`. Sin
ella el pintor emitía **las cuatro** filas con un `—` en su celda.

⚠️ **LOS SUB-BOTONES QUEDAN, y es lo que distingue este cambio de «sacar la tabla».** AI / AD /
VD diást. / VD sist. son los que eligen **a qué estructura va el próximo contorno**: sacarlos
dejaría el gesto sin destino. Lo que se va es la fila que promete un valor que nadie midió.

⚠️ **EL CÍRCULO SIGUE EN LAS CUATRO y por eso el `f[9]` no cambia**: una fila que existe es una
fila **medida**, y su círculo nace **ROJO** porque todavía no está en el informe.

**El FAC se calcula solo y NO lleva círculo**: la aplicación lo deriva de las dos áreas del VD, así
que un círculo ahí ofrecería cargar al informe un número que el informe ya calcula.

**Medido**: 0 filas sin medir, los 4 sub-botones intactos, 1 fila por área con su círculo rojo, el
FAC con `circFac` en **0**, y al cambiar de herramienta las áreas **se conservan** sin que aparezca
una fila de otra herramienta.

---

## 3 · TAREA 3 — el tacho por fila, y el área del mismo trazo

### 3a · el tacho

`medAivBorrarFila(k)` es el dueño del borrado de **una** ventana del volumen de la AI. Vive al lado
del contorno que borra y **pregunta siempre**, con el cartel **propio** —el mismo molde que el
tacho de la biblioteca del lote 24— y nunca un `confirm` del navegador.

⚠️ **PREGUNTA SIEMPRE, NO SÓLO CUANDO ESTÁ EN EL INFORME, y es una decisión.** Lo que cambia con
el informe es **lo que la pregunta dice**: con el volumen cargado agrega «Ese volumen está cargado
en el informe: también sale de ahí», y nombra la otra ventana para decir que no se toca.

⚠️ **EL TACHO SÓLO SE DIBUJA EN LAS FILAS MONOPLANARES** (`f.mono`): el **biplano no tiene
contorno propio** —sale de las dos ventanas— así que un tacho ahí no tendría qué borrar.

⚠️ **BORRA EL CAMPO PRIMERO Y EL CONTORNO DESPUÉS.** Al revés, `medAivRehacer` repinta y el
círculo recalcula su estado contra un campo que todavía tiene el valor: el médico vería un verde
sobre una medición que ya no existe.

**Reusa `med-fbot`**, que ya trae el área táctil de 44 px medida con su `::after` absoluto, así que
la fila sigue midiendo lo mismo y dos filas seguidas no se encimAN. El oyente es **delegado** por
`data-aiv-borrar`: esa tabla se repinta entera en cada gesto.

**«Rehacer» no se tocó**: actúa sobre la ventana **activa** y no saca nada del informe.

### 3b · el área del mismo trazo — SE IMPLEMENTÓ, y el reporte previo está en `FUENTES.md`

`_aivAreaCm2(t)` **delega en `_medAreaCm2`**, el dueño único del área de la aplicación, que cierra
el polígono. Con el área reimplementada, el día que ese dueño cambie el visor publicaría otro
número para el mismo contorno.

⚠️ **`_medTrazo` RECHAZA el trazado si `mmPorPx` y `mmPorPxY` difieren** —«píxeles no cuadrados»—
así que acá no hay forma de que la escala vertical sea otra.

**`_aivAreaDeA4C()`** es el que elige **de qué ventana** sale: la **A4C**, que es la que Lang 2015
indica para el área auricular. **No escribe el campo sola**: lo ofrece por el **círculo**, que es
la decisión del médico —la respuesta a la pregunta que el pedido dejó abierta—.

**Medido**: el área del trazo da **43,71 cm²**, **idéntica** a la que devuelve el dueño único;
`ai_area` queda **vacío** y el círculo nace **rojo**.

---

## 4 · TAREA 4 — la PmAD del visor sale del dueño del informe

### El selector que se retiró

`dopPVC` era el manejador del selector **5 / 10 / 15** y lo único que escribía `E.tri.pvc`. Se
retira entero, con su lápida y con su entrada en la lista de atributos del oyente delegado —
dejarla apuntando a una función retirada sería un `ReferenceError` esperando el día que alguien
reponga un botón.

⚠️ **EL CAMPO `tri.pvc` SE CONSERVA EN `_dopNuevo` Y NADIE LO LEE, a propósito**: está en los
registros que el médico ya tiene guardados, y quitarlo del estado haría que un registro viejo se
leyera distinto.

### El orden de precedencia, y por qué

```
R.padPsap = el campo `pmad` del informe,   si está cargado   → fuente 'app'
          = pmadEstimar(vciDiam, vciCol),  si no             → fuente 'visor'
          = null                                             → la fila NO se dibuja
R.psap    = R.gradIt + R.padPsap           (sólo si los dos existen)
```

**Es la decisión del médico**: el informe manda, y si falta, el visor la calcula con el **mismo**
`pmadEstimar` y los **mismos** valores —3 / 8 / 15 mmHg con el corte en **21 mm**
(`VCI_DIAM_DILATADA_MIN`)—. Así la PSAP del visor **no puede** discrepar de la del informe.

⚠️ **SIN INSUMOS NO INVENTA UNA PRESIÓN, y es más seguro que lo que había.** La PVC de fábrica de
10 hacía que la fila de PSAP saliera **siempre**, con una presión que nadie midió. Hoy, sin
diámetro de VCI y sin `pmad`, **la fila no se dibuja**.

### Lo medido, cuatro escenas

| escena | PmAD | fuente | PSAP | rótulo |
|---|---|---|---|---|
| sin VCI ni `pmad` | `null` | — | `null` | **la fila no se dibuja** |
| VCI 15 mm · colapsa >50 % | **3** | visor | 52 | `PSAP (PmAD 3 provisoria)` |
| VCI 25 mm · colapso <50 % | **15** | visor | 64 | `PSAP (PmAD 15 provisoria)` |
| `pmad` del formulario = 8 | **8** | app | 57 | `PSAP (PmAD 8)` |

Coincide con `pmadEstimar` celda por celda y `psap = 49 + PmAD` en las tres, con
`gradIt = 4 × 3,5² = 49`. **Y la PSAP del visor es IGUAL a la del informe**: 55 contra el `55` de
`psap_calc`, medido con los mismos insumos.

⚠️ **EL VOCABULARIO DEL COLAPSO SON DOS CADENAS, `'>50'` Y `'<50'`**, que es lo que `pmadEstimar`
compara: con cualquier otra forma cae en la rama de **15 mmHg** y la medición sale **plausible y
falsa**. La primera corrida de la sonda de esta tanda lo pagó sembrando `'si'`.

### La palabra «provisoria»

Cuando la PmAD la calcula el **visor**, el rótulo de la PSAP y la fila `PmAD (VCI)` llevan
« provisoria»; cuando sale del formulario, no. Es lo que permite auditar el número contra el papel.

### Dos defectos propios que la medición destapó

⚠️ **(1) `R.pmad` YA EXISTÍA DESDE MEDIR-5 Y ERA OTRA COSA.** Era el **objeto** que devuelve
`pmadEstimar`, leído por la fila `PmAD (VCI)` como `D.pmad.pmad`. Mi asignación de un **número**
quedaba sobrescrita por la línea de MEDIR-5 cincuenta líneas más abajo, y la fila imprimía
**`PSAP (PmAD [object Object])`**. Se renombró el mío a **`padPsap`**.

⚠️ **(2) HABÍA DOS PmAD EN EL MISMO VISOR.** La fila `PmAD (VCI)` publicaba la estimación del visor
mientras la PSAP usaba la del informe: dos números con el mismo nombre en la misma tabla. Hoy las
dos salen del **mismo** valor.

⚠️ **(3) Y UN DESCARGO AFIRMABA LO CONTRARIO DE LO CONSEGUIDO —lo destapó TC-250, no la lectura.**
Decía «La PVC de esta tabla **la elige el médico**; la del informe se estima desde la VCI.
**Pueden no coincidir**». Las dos mitades son falsas desde esta tanda. Hoy describe de dónde sale
la PmAD. **El primer descargo NO se toca**: cita la ESC/ERS 2022 y «PVC» es el término de esa
fuente.

### La meta del guardado

`_dopMetaGuardado` publica **`m.pmad` y `m.pmadFuente`** en vez del campo `tri.pvc`, que nadie
actualiza desde esta tanda: habría dicho «PVC 10» mientras la PSAP de la imagen salió con otra
presión. Un dato que contradice a la imagen del mismo registro es peor que no tenerlo.

---

## 5 · TAREA 5 — a la app pasa el número que el visor MUESTRA

### La causa, medida

`_medAppEscribir` escribía **`toFixed(1)` FIJO** mientras cada pintor publica sus propios
decimales: el panel guía de las áreas con `toFixed(2)` y la tabla del volumen de la AI con
`toFixed(1)`. Con el **TAP** —que su fila muestra con **cero** decimales— el visor mostraba **160**
y el campo recibía **159.6**, así que `_medCircEstado` comparaba 160 contra 159,6 y el círculo
quedaba **ROJO** sobre una medición que sí estaba cargada.

### El dueño único

**`_medDecDe(campo)`** contesta «¿con cuántos decimales se publica esta clave?», en **un solo
lugar**, y lo consultan **el pintor, el círculo, el texto del globo y el escritor**:

1. **`_MED_DEC_FIJOS`** por prefijo, para las dos familias que no salen de un armador de filas:
   `'area.'` → **2** y `'aiv.'` → **1**.
2. Si no, **lo DERIVA de la propia fila**, contando los decimales de su muestra `f[1]` en
   `_dopFilas`, `_dopFilasSueltas` y `_d2Filas`.
3. Sin fila que consultar, **1**, que es lo de siempre.

⚠️ **UNA FILA VACÍA NO DECIDE LOS DECIMALES, y es por construcción de los armadores.** El riesgo
era real y se descartó leyendo el mecanismo exacto: si una fila sin medir llevara el `—` en `f[1]`,
`String('—').split('.')` daría longitud 1 y `_dec` devolvería **0**, así que el texto del globo
publicaría un valor del informe **redondeado a entero** —«En el informe: 16» sobre un campo que dice
15,96—, que es justo la clase de defecto que esta tanda persigue. **No pasa**: los **tres** armadores
del cajón Doppler usan `(x == null || !isFinite(x)) ? null : Number(x).toFixed(d)` y el del 2D
`_d2Valor(c) == null ? null : …`, así que una fila sin valor lleva **`null`** —el `—` lo pone el
**pintor** al dibujar la celda, no el armador— y `_dec` lo descarta en su **primera** línea, con lo
que `_buscar` sigue a la siguiente. Y los **derivados** del 2D van **sin campo** (`f[3]` y `f[9]` en
`null`), así que `_buscar` no los empareja aunque publiquen `toFixed(0)`.

⚠️ **SE DERIVA Y NO SE ESCRIBE UNA TABLA DE QUINCE ENTRADAS**: con una tabla a mano, el día que una
fila cambie de formato la tabla queda vieja y el círculo vuelve a quedar rojo sobre un número
cargado. Derivándolo de la muestra, **lo que la celda muestra y lo que se escribe no pueden
separarse**.

### El censo: 57 filas con valor

⚠️ **MI PRIMER CENSO DIJO «CERO FILAS DE CERO DECIMALES» Y ERA FALSO: ESTABA MEDIDO SOBRE UN
DENOMINADOR INCOMPLETO.** Con **todos** los campos de los dos cajones sembrados son **57** filas
con valor: **8 de cero decimales**, **42 de uno** y **7 de dos**. La afirmación del commit de la
TAREA 5 (`7fa499c`) queda **corregida acá**.

**Las ocho de cero decimales, todas con par en el informe:**

| fila | rótulo | par | qué es |
|---|---|---|---|
| `ao.pht` | THP (ms) | `ia_pht` | tiempo |
| `mit.pht` | THP mitral (ms) — EM | `thp` | tiempo |
| `mit.triv` | TRIV (ms) | `triv` | tiempo |
| `mit.tde` | TDE (ms) | `tde` | tiempo |
| `tri.trivTdi` | TRIV por Doppler tisular (ms) | `dt_triv` | tiempo |
| `tri.thpVt` | THP tricuspídeo (ms) | `et_thp` | tiempo |
| `pul.tap` | **TAP (ms)** | `tvia` | tiempo — **el caso del médico** |
| `mit.vmaxAlias` | Valiasing PISA (cm/s) | `pisa_val` | velocidad |

**Las ocho quedan con la regla general, y el motivo es por fila:**

- **Siete son tiempos en milisegundos**, donde el entero **es** la forma correcta y la que todo
  ecógrafo publica. Y **el TAP es el caso del médico**: él pidió que pase **160**, no 159,6.
- **La octava es la única que entra a un cálculo clínico posterior**, el EROA por PISA
  (`2πr²·Valias/Vmax`), y está **medido**: medio cm/s de redondeo mueve el EROA **1,07 a 1,32 %** y
  **no cruza** ninguno de los dos cortes de la insuficiencia mitral (0,20 y 0,40 cm²) en las cuatro
  escenas probadas. Se queda igual porque la velocidad de Nyquist se lee de la escala de color del
  ecógrafo **como un entero** y el campo lo tipea el médico así.

### La Onda E y la Onda A

**Pasan de 0 a 1 decimal** por decisión del médico. Son velocidades en cm/s con par en el informe
(`ondae`, `ondaa`), y un decimal es lo que publican los dos campos.

### Lo medido

**`nDifieren` = 0 de 16**: ninguna fila de los dos cajones muestra distinto de lo que su círculo
escribe. Tocar un círculo rojo deja el campo con **el número mostrado** y el círculo **VERDE**.

---

## 6 · Los dos reportes previos

Viven en `docs/fuentes/FUENTES.md` → «El lote 25», con las fuentes leídas en el original inglés y
las reglas de folio comprobadas en el pie o el encabezado **impreso** de cada hoja.

---

## 6-ter · Lo verificado

**26/26 MUTACIONES DIRIGIDAS MUERTAS**, en un **worktree** y **nunca** sobre el vivo, con el md5
del vivo **idéntico** antes y después (`bab67263`), **cero sobrevivientes y cero que no
corrieran**, y las **26 anclas verificadas ANTES** de correr. El reparto cubre las cinco tareas con
**al menos dos cada una**: TC-1140 **5**, TC-1139 **5**, TC-1138 **4**, TC-1141 **3**, TC-1102
**3**, TC-1137 **2**, y una cada uno TC-257, TC-250, TC-1122 y TC-1121. **Cuatro no revierten nada:
la aplican DE MÁS**, porque las condiciones que las matan son **controles negativos**.

**SEIS CAPTURAS a 1190 px y las mismas seis a 390 px, con CERO errores de página en las dos** y
**sin un dato de ningún paciente**: lo único que se carga son números de medición. Los **seis md5
y los seis tamaños son distintos**, o sea seis momentos y no la misma imagen.

| captura | lo medido |
|---|---|
| **(a)** la tabla del Simpson **en** la columna | `tablaEnColumna` **true**, `anchoCol` **380**, `filaSueltaAlLado` **false**, desborde **0** |
| **(b1)** el Área sin medir | **0** filas, los **4** sub-botones |
| **(b2)** con tres áreas | **3** filas, la **FAC** presente, **0** círculos en ella |
| **(c1)** los tachos | **2**, y **ninguno** en el biplano |
| **(c2)** el cartel propio | abierto, con sus tres líneas y «La A2C no se toca» |
| **(d1)** la PSAP | `PSAP (PmAD 3 provisoria)` y `PmAD (VCI) provisoria`, con **0** selector de PVC |

**Y la captura (d1) cierra la cuenta a la vista**: `G. Máx AD-VD` **49,0** + PmAD **3** = PSAP
**52**, con `Vmax IT` 3,50 m/s —o sea 4 × 3,5² = 49— y el selector **«Colapso VCI»** en su lugar.

**EL MÓVIL, MEDIDO a 390 px**: **documento con desborde 0**, `cine-col` en **328 px**, los **nueve**
nodos **dentro** de la pantalla y la tabla de 302 px **sin desbordar**.
⚠️ **El «`anchoCol` 427» de una corrida anterior era un momento TRANSITORIO**, medido justo
después del trazado: el valor estable es **328**, el mismo de la TAREA 0.
⚠️ **Y LA ÚNICA CELDA RECORTADA —«49.0 mmHg», 60 px con 14 de falta— ES IDÉNTICA EN LOS DOS
ÁRBOLES**: misma celda, mismo ancho, misma falta contra `6e23abc`. **Preexistente.**
**Y el control reproduce la premisa**: contra la base, `tablaEnColumna` **false** y
`filaSueltaAlLado` **true** —justo lo que la TAREA 1 cambió— y `cine-col` mide **328 px en los
dos**, o sea que la tanda **no movió** el ancho de la columna.

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17**
bloques de JS inline parsean. **CELULAR: 38 hallazgos ALTA**, la línea base exacta —y los que
muestra son los `input.ind-chk` de los acordeones de Evidencia, que es el **M5-n** que decide el
médico—.

**UNA SOLA FUENTE DE VERDAD, verificada por conteo**: `pmadEstimar` tiene **una** definición y
cinco llamadores —la tabla de 3/8/15 existe **una vez**—; `_medAreaCm2` y `_medShoelacePx`, **una**
cada uno; y en el bloque del círculo y del escritor **no queda un solo `toFixed(1)` fijo** —las tres
apariciones son **comentarios**—.

---

## 6-quater · Los casos que esta tanda tuvo que ADAPTAR, y por qué

**Cinco casos nuevos** —TC-1137 a TC-1141, uno por tarea— y **TRECE adaptados**, ninguno
aflojado. ⚠️ **Los trece se contaron sobre el archivo y no de memoria**: TC-250, TC-257,
TC-262, TC-753, TC-891, TC-894, TC-897, TC-1099, TC-1101, TC-1102, TC-1119, TC-1121 y
TC-1122 —la primera versión de este renglón decía **nueve** y era falsa—.
Los cuatro últimos los destapó **la suite completa** y no la lectura, que es la razón por la que
esta casa la corre entera antes de cerrar.

| caso | qué afirmaba | por qué cambió | cómo quedó |
|---|---|---|---|
| **TC-250** | que la PSAP siguiera a una presión **elegida a dedo** | la TAREA 4 retiró el selector | **siete** condiciones invertidas; hoy exige que **sin insumos no se dibuje** |
| **TC-257** | el cuadro de ventana del Área | la TAREA 2 saca la tabla vacía | invertida y **fortalecida**: la botonera a la vista con sus **cuatro** botones |
| **TC-262** | el rótulo literal `'PSAP (PVC 10)'` | hoy el rótulo lleva **su presión adentro** | sale de la lista exhaustiva; lo que protegía pasa a **cuatro** condiciones con su control negativo |
| **TC-1099 / TC-1119** | dónde vivía cada tabla | la TAREA 1 las muda | reapuntadas a la ranura de la columna |
| **TC-1121 / TC-1122** | los decimales de dos filas | la TAREA 5 los deriva | reapuntadas al dueño único |
| **TC-1102** | «una fila por vista» para la AI | **no alcanzaba**: con el filtro roto sigue habiendo una por columna, sólo que es **la misma** | gana **(B1b)**, el equivalente de **(A4)** que el Simpson ya tenía |
| **TC-753** | que las tres últimas tandas de «Estado vigente» fueran **PANT-22/21/20** | la **mudanza** que llevaba diez tandas de atraso (**L22-m**) | hoy exige los **lotes 25/24/23** y, **de más**, que PANT-22 **haya salido** |
| **TC-891** | que la tabla del Área trajera **las cuatro** áreas más el FAC | la TAREA 2 ya no emite una fila sin medir | **tres** filas, y **de más**: que **no** aparezca una fila de una estructura sin medir |
| **TC-894** | los dos paneles **al nivel del modal**, con su tope de 780 px | la TAREA 1 los muda con **una** vista | **cuatro** condiciones invertidas; el tope se mide como **el mismo reparto en los dos**, sea el que sea |
| **TC-897** | el volumen de la AI **en el medio** | la misma | invertida, con `c2_mismaRanura` **sin tocar**, que es lo que protege que vivan juntos |

**EL A/B CON EL ARCHIVO DE CASOS FINAL: 16 de los 18 CAEN** contra `6e23abc`, con **43**
condiciones rojas y **CERO excepciones** —**tres** por denominador declarado (TC-1137, TC-1139 y
TC-1141, que anuncian que el árbol viejo no trae `_medResVistaUnica`, `medAivBorrarFila` ni
`_medDecDe`) y **cuarenta** por condiciones reales—.

⚠️ **LOS DOS QUE NO CAEN —TC-1099 y TC-1101— NO CAEN POR CONSTRUCCIÓN.** Sus condiciones le
**preguntan al dueño de la mudanza** (`_medResVistaUnica`) en vez de fijar un lugar, así que valen
en las **dos** disposiciones: con la guarda de `typeof` el árbol viejo devuelve `null`, la
condición espera `cine-modal`, y eso es justo lo que ese árbol hace. **Es correcto que no caigan**
—miden la **invariante**, que los dos paneles vivan en el MISMO lugar, y no la disposición— pero
**no son evidencia de la mudanza**: eso lo prueban **TC-1137** y **TC-1102**, que miden las dos
disposiciones con su control.
⚠️ **Y DOS COMENTARIOS MÍOS EN TC-1099 DECÍAN «falla por los dos lados» Y ESTÁ MEDIDO QUE ERA
FALSO.** Corregidos, con el puntero a los dos casos que sí lo prueban. Es el mismo error de método
que el renglón de los adaptados: **afirmar un resultado de A/B sin haberlo corrido**.

⚠️ **TC-1121 CAE POR DOS CONDICIONES Y SÓLO UNA VALE**: la **(D1)** es la del lote 25 —tocar el
círculo del THP tricuspídeo— y la **(C1)** es **preexistente**, falla idéntico en los dos árboles
(**L25-b**). La evidencia es la primera.

⚠️ **TC-894 ES LA CUARTA VEZ QUE ESOS DOS PANELES CAMBIAN DE LUGAR**: MEDIR-4b los sacó de la
columna, el lote 17 los devolvió, el lote 22 los dejó en el medio por el defecto del espejo, y el
lote 25 los muda **sólo cuando hay una vista**. Lo que el caso protege **no cambió ni una vez**:
que los dos vivan **juntos y con el mismo reparto**, para que un resultado del **estudio** no quede
colgado dentro de una vista. Esa condición —`a_mismaRanura`— es la única de ese bloque que **no se
tocó en ninguna de las cuatro**.

⚠️ **Y EL TOPE DE 780 px NO SE PODÍA SOSTENER EN LA COLUMNA**: era el ancho de la **franja
centrada del medio**, y la columna mide **380 px a 1190 y 328 a 390** —medido en la TAREA 0—, así
que un tope de 780 no acota nada. Pedirlo igual habría sido pedir que el producto declarara un
número que no hace nada, así que la condición mide lo que de verdad importa: que los **dos**
declaren lo mismo.

⚠️ **UNA CONDICIÓN MÍA ERA FALSA Y LA ENCONTRÓ LA SUITE, NO LA LECTURA**: TC-1141 **(A2)**
comparaba las ocho filas de cero decimales contra los pares del **informe** —`ia_pht`, `thp`—
cuando el censo guarda la clave del **visor** —`ao.pht`, `mit.pht`—. **Son las mismas ocho,
nombradas de las dos formas**, y el producto se portaba bien. Hoy la condición compara claves del
visor **y además** exige que cada una conserve **su** par declarado, con lo que quedó **más
fuerte** que la primera versión: se rompe tanto si aparece una fila de cero decimales que no
estaba como si una de estas pierde su par.

---

## 6-bis · Lo que el barrido de mutaciones destapó

El primer barrido dejó **cuatro sobrevivientes y una que no corrió**, y se repartieron en **tres
clases**. Es exactamente para esto que el barrido existe.

**UN HUECO REAL DE COBERTURA, cerrado con una condición nueva y sin aflojar la mutación.**
**TC-1102 (B1)** exigía «una fila por vista» para el volumen de la AI, y eso **no alcanza**: con el
filtro por vista roto —tomando la **primera** fila monoplanar en vez de la de su prefijo— **sigue
habiendo una fila por columna**, sólo que es **la misma** en las dos, así que (B1) pasaba en verde.
Nace **(B1b)**, el equivalente exacto de **(A4)** —que el Simpson ya tenía y la AI no—: cada fila
nombra **su** ventana y no la de la otra.

**TRES MAL DECLARADAS, y el motivo es el mismo para las tres**: el **filtro por vista sólo corre
con DOS vistas** —con una, `unica` es verdadero y la tabla entera va a la columna **sin filtrar**—
y la **ventana del arnés mide 756 px**, por debajo del corte de 1369. Declaradas a **TC-1137**, que
usa **una** vista, sobrevivían **sobre cobertura que ya existía**. Reapuntadas a **TC-1102**, que
monta las dos y además esconde la columna en su bloque (C) —el otro caso en que el nodo vuelve al
nivel del modal—, **mueren**.

**UNA EQUIVALENTE, y medirla enseñó cómo decide el armador.** La mutación que le daba círculo a la
fila del FAC usaba `'area.fac'`, y el armador hace `_cir = calc ? (f[9] || null) : f[3]` y después
`_medCircEstado(_cir, …)`, que consulta el **par en la app**: con una clave que **no está en ningún
mapa** devuelve `null` y **el círculo no se dibuja**, así que la mutación no cambiaba nada
observable. Reescrita con **`'area.ai'`**, que **sí** tiene par (`ai_area`), el FAC gana un círculo
que **funciona** —justo el defecto que (C3) protege— y **muere**.

**Y UNA QUE NO CORRIÓ POR UN ERROR DE SINTAXIS MÍO**: el ternario `f3 += (0 ? …` quedaba sin
cerrar, así que el bloque de JS no parseaba y el caso no imprimía la línea `RESULTADO`. ⚠️ **Y eso
el scorer lo reporta como «NO CORRIO» y no como «muerta»**, que es la guarda que esta casa tiene
escrita desde que un barrido reportó siete falsos.

---

## 7 · Las trampas que esta tanda pagó

| trampa | síntoma | cómo se cerró |
|---|---|---|
| **El acento grave dentro de mis propios comentarios** | el cuerpo del caso deja de parsear, y a veces lo que queda es JS **válido** | `check_backticks.py` + un `assert` en el parche. **Cuadragésima quinta tanda seguida** |
| **La barra invertida de una expresión regular en un template** | `/\s+/g` llega como `/s+/g` y **reemplaza las eses**: «provi oria», «teledia tólica» | **no usar ninguna expresión regular**: `l25Lim`, un normalizador por `charCodeAt` |
| **`dopModo` y `d2Modo` son TOGGLES** | llamarlos sobre un cajón que ya está en ese modo lo **apaga**, y el selector que el bloque mide no se dibuja | se **asegura** el modo. La lección de MEDIR-5 |
| **`offsetParent` es `null` para `position:fixed`** | la sonda publicó «el cartel no abrió» con el cartel abierto y la función llamada | `getComputedStyle().display` + la caja |
| **El snapshot de `_dop` se toma DESPUÉS de la siembra** | el diámetro de VCI viajaba dentro de la foto y **sobrevivía al caso**: TC-1140 pasaba solo y salía rojo detrás de TC-250 | se suelta la siembra **antes** del snapshot |
| **`data-borr-conf` y no `role="dialog"`** | el cartel propio no se encuentra | la marca propia, la lección de la tanda EQ |
| **Un `nohup` lanzado dentro de una llamada que termina muere con ella** | el log del barrido quedó en **cero bytes** | se corre con el segundo plano del propio arnés |
| **NUEVA — Python buferea su salida cuando no escribe a un terminal** | el barrido corrió **diecinueve minutos sin imprimir una línea**, así que no había forma de saber cuántas mutaciones llevaba ni si una estaba colgada: se lee **igual** que un cuelgue | **`python3 -u`**, y el barrido gana **tope por mutación** (`TOPE`, 420 s) — sin él, una sola mutación que cuelgue un caso deja la pasada parada para siempre, que es la lección de la tanda EQ |
| **Matar el barrido con SIGTERM no corre su `finally`** | el **worktree** quedó con una mutación aplicada (md5 `350c7e4c` contra `bab67263`) y su respaldo ya borrado | se corta con **SIGINT**, que sí lanza `KeyboardInterrupt`, y se verifica el md5 del worktree después. **El árbol vivo nunca se tocó**, y la guarda de worktree del script es lo que lo garantiza |
| **El cajón necesita valores para dibujarse** | `_dopVisible()` en falso → 0 botones de colapso, denominador vacío | se siembra antes de medir |
| **`timeout` no existe en este bash** | una corrida de diagnóstico no imprime nada y se lee como un cuelgue | — |

---

## 8 · Lo que la tanda NO tocó

- **El informe, el EN SUMA, el PDF, el PPT y el Excel del Laboratorio**: cero campos guardados
  nuevos y las **457** columnas quietas **por construcción** —cero `<input>`, `<select>` y
  `<textarea>` nuevos—.
- **`pmadEstimar`, `VCI_DIAM_DILATADA_MIN`, `_medAreaCm2`, `_medShoelacePx`**: se **consultan**, no
  se reescriben.
- **El selector de colapso de la VCI**: queda, es el insumo de la PmAD.
- **El valor del biplano que aparece dos veces** (punto 1g).
- **Los sub-botones de estructura del Área** (punto 2).
- **«Rehacer»** del volumen de la AI.
- **El primer descargo de la tricúspide**, que cita la ESC/ERS 2022.

---

## ⚠️ Lo que el lote 38 dio vuelta: el área de la AI sale en LAS DOS columnas

La decisión de la **TAREA 3 del lote 26** —que la fila «Área de AI» viva en la columna de **su**
vista— quedó revertida el **2026-12-12** por decisión del médico (lote 38, **L37-l**): el valor de
un área pasó a vivir a nivel de **estudio** con el lote 37 (A3), así que `_medAreaDeEst` lo contesta
con cualquier prefijo y la fila sale en las **dos** columnas, con **el mismo número**.

Lo que **sigue** acotado por prefijo es el **aporte** del trazo del volumen de la AI, que es otra
cosa y tiene su propio parámetro (`pfxSoloAporte`): esa parte del lote 26 no se tocó.

**Cero líneas de `index.html`**: lo que cambió fue el caso. **TC-1144** `(D1)`/`(D2)` se adaptaron
—sin aflojarse: hoy exigen la fila en las dos columnas **y** que el número sea el mismo—.
Mapa: `docs/mapa/l37-visor-cierre-valores.md` § 3.7 · decisión: `docs/PENDIENTES.md` → **L37-l**.
