# Lote 30 — la tricúspide a la par de la mitral, y las cuatro válvulas con su tabla CALCULADOS

Armado sobre el cierre del lote 30. **No guarda números de línea a propósito**: la línea cambia
en cada edición, el nombre de la función no.

Cubre: las siete filas nuevas de la tricúspide, el diámetro del anillo mitral, las tablas
CALCULADOS de la tricúspide y de la pulmonar, lo que quedó **afuera** y por qué, el muestreo de
TC-551, y el inventario de bandas de plausibilidad del visor que la TAREA 6 pidió reportar.

---

## 1 · Las siete filas nuevas de la tricúspide (TAREA 2)

**Los siete campos del informe YA existían** y la unidad de cada uno se verificó leyendo su
`label` en el formulario, que es la condición de **P13-e** — escribir un número en un campo
clínico con la unidad equivocada es el peor error posible.

| fila | clave en `_dop` | campo del informe | etiqueta de la app | unidad | «Medir» | decimales |
|---|---|---|---|---|---|---|
| Onda E tricuspídea | `tri.ondaE` | `dt_onda_e` | «Onda E tricuspídea (cm/s)» | cm/s | `vel` | 1 |
| Onda A tricuspídea | `tri.ondaA` | `dt_onda_a` | «Onda A tricuspídea (cm/s)» | cm/s | `vel` | 1 |
| e′ anular lateral tricuspídeo | `tri.ePrimaLat` | `dt_eprime_lat` | «e' anular lateral tricuspídeo (cm/s)» | cm/s | `vel` | 1 |
| VTI IT | `tri.vtiIt` | `it_vti` | «VTI IT (cm)» | cm | `vti` | 1 |
| Valiasing IT | `tri.vmaxAlias` | `it_pisa_val` | «Valiasing IT (cm/s)» | cm/s | **no** | **0** |
| Radio PISA IT | `tri.pisa` | `it_pisa_r` | «Radio PISA IT (mm)» | mm | **no** | 1 |
| Vena contracta | `tri.vc` | `it_vc` | «Vena contracta (mm)» | mm | **no** | 1 |

**Los cinco dueños que hay que tocar para agregar una fila al cajón**, y ninguno más:
`_dopNuevo` (el estado), `_DOP_ROT` (el rótulo), `_DOP_HERR` (qué herramienta la mide),
`_DOP_VEL_CMS` (si el campo del informe guarda cm/s) y `_MED_APP_DECL` (el par con su campo).
La fila en sí se emite en `_dopFilas`, rama `md === 'tri'`.

⚠️ **TRES VAN SIN «Medir» Y CON SU ✕, exactamente como sus hermanas mitrales.** El Radio PISA y
la Vena contracta son **distancias sobre 2D** y esa herramienta no alimenta este cajón; la
velocidad de aliasing es la de **Nyquist**, que el ecógrafo publica en su escala de color — un
entero que se **lee** de la pantalla del equipo, no un pico que se marca. Es la decisión del
lote 28 (TAREA 11) aplicada a la válvula de al lado. **Y las tres SALEN TAMBIÉN de `_DOP_HERR`**:
un destino armable sin botón que lo arme es un camino que nadie puede recorrer pero que sigue
existiendo.

⚠️ **`tri.ondaE` NO SE ENLAZA A `et_e_vmax`, AUNQUE SEAN EL MISMO DATO.** La app los mantiene
espejados con `etOndaESync`, y el dueño es `dt_onda_e` — el que vive en el bloque de Doppler
tricuspídeo, el que `dopTricEstado` lee y el que gradúa. Enlazar la fila al espejo haría que el
círculo escriba en la copia.

⚠️ **`tri.vmaxAlias` APUNTA A `it_pisa_val` Y NO A `pisa_val`**: ese último es el de la MITRAL,
al que ya apunta `mit.vmaxAlias`. Son dos velocidades de aliasing distintas, una por válvula, y
cruzarlas mandaría el número de un jet al campo del otro. Lo mide TC-1170 **(A4)** por su valor,
no por su existencia.

### Un decimal en las tres velocidades, y por qué

Es la **decisión del médico del 06/12** (lote 25, TAREA 5) aplicada a la válvula de al lado, con
el mismo motivo medido: lo que el círculo escribe es **lo que la fila MUESTRA**, así que con cero
decimales un redondeo puede cruzar un corte del E/A. `dopTricEstado` publica el E/A con dos
decimales y lo gradúa `dtDiastEstado`.

⚠️ **CONSECUENCIA DECLARADA**: `dt_onda_e` y `dt_onda_a` tienen `step="1"` en el formulario, así
que un valor con decimal queda fuera del paso del *spinner*. No rompe nada —el campo lo acepta,
`dopTricEstado` lo lee con `parseFloat` y no hay ningún `submit` que valide— y el campo mitral
`onda_e` no declara `step`, o sea que allá la cuestión no existía.

### El orden de las filas

`f[6]` —la columna— **no decide nada en pantalla desde MEDIR-3**: hay UNA sola tabla y el orden
es el de **emisión**. Las tres del llenado van arriba, como en la mitral; las cuatro de la
cuantificación de la IT van **después de la PSAP y antes de la estenosis**, lo que agrupa las
siete filas de la insuficiencia tricuspídea en un solo tramo.

---

## 2 · El diámetro del anillo mitral (TAREA 3)

`mit.diamAnillo` → **`diam_mit`**, etiqueta «Ø anillo mitral (mm)», banda `diam_mit:[10,60]` mm
en `DCM_RANGO`. Va **AL FINAL** de las tablas de la mitral: las cuatro filas que la siguen en la
emisión son `calc`, así que `_dopFilasPantalla` las filtra y ésta queda siendo la última que el
médico ve — medido, no supuesto (TC-1171 **(A2)** y **(A2b)**).

**ES LA ENTRADA DEL CÁLCULO POR CONTINUIDAD de la insuficiencia mitral.** `calcContIM` lo lee con
`vPlaus('diam_mit')` y de ahí sale el área del anillo, el **volumen mitral por latido**
(`vm_lat`), el **Vol-R** (`vr_cont`) y la **FR** (`im_fr_cont`). Medido con el gesto real: con el
anillo en 31,4 mm cargado al informe por el círculo y el VTI mitral de entrada en 13 cm,
`vm_lat` publica **100,7 mL**, que es exactamente π·(31,4/20)²·13.

⚠️ **NO ALIMENTA LA EROA POR CONTINUIDAD**, y conviene no confundirlas: esa es
`Vol-R ÷ im_itv` —el VTI del **chorro** por CW—, que es otro campo. Lo dice `calcContIM` en su
propio comentario, donde está escrito por qué la EROA no se calcula con el anillo.

⚠️ **VA SIN «Medir», Y ES LO QUE LA ORDEN PIDIÓ REPORTAR**: es una distancia sobre 2D y el cajón
de Distancia **no tiene grupo mitral** —`_D2_GRUPOS_DATO` son `vi`, `vd`, `ao`, `ai` y `vci`—,
así que no hay botón que la mida y crear uno sería una pantalla nueva. Queda como `mit.pisa` y
`mit.vc`: el número se toca, se escribe a mano, y tiene su ✕ y su círculo. **L30-c.**

---

## 3 · Las tablas CALCULADOS (TAREA 4)

**Dos mecanismos, y los dos hacen falta:**

| pieza | dueño | para qué |
|---|---|---|
| la tabla **debajo de la imagen** | `_dopCalcFilas(md, D)` → `_dopCalcHTML()` → `#cine-calc` | lo que el médico ve |
| las filas marcadas **`calc`** | `Lc` / `Rc` en `_dopFilas` | que el valor **viaje** en la imagen que se guarda en la biblioteca y en su `meta` |

⚠️ **LOS DOS, NO UNO.** Es la lección que MEDIR-5 dejó escrita: `_dopFilas` no alimenta sólo la
tabla de pantalla, también `_dopSeccionesGuardado` —la imagen que puede terminar en un PDF
firmado— y `_dopMetaGuardado`. Sacar un calculado de ahí le quita contenido clínico a un
artefacto que circula solo. La marca `calc` es lo único que lo esconde de la tabla, por el filtro
de `_dopFilasPantalla`.

### Tricúspide — E/A y E/e′

Los dos salen de **`dopTricEstado(src)`**, el dueño **puro** de la app: su lector interno es
`src ? src[id] : (document.getElementById(id) || {}).value`, así que el visor le pasa lo que midió
y recibe los dos cocientes **sin reescribir una sola fórmula**.

⚠️ **ES EL ÚNICO PAR DE COCIENTES DE LAS CUATRO VÁLVULAS EN ESA SITUACIÓN.** Los **mitrales**
viven *inline* en TRES funciones que leen del DOM —`calcDiastolBSE2024`, `diastCeldasBasicas` y
`calcDiastolASE2016`—, que es la deuda que **L26-g** ya declara.

⚠️ **Y VIENEN CON LAS BANDAS DEL DUEÑO DE REGALO**, que es la mejor parte: esa función exige la
onda E y la onda A entre **10 y 200 cm/s** y la e′ entre **1 y 20**, y devuelve `null` para el
cociente cuyos DOS insumos no estén dentro — «media relación es un número que parece medido y no
lo es», dice su comentario. **No son bandas nuevas de este lote**: son las que la app ya aplica a
esos mismos tres campos. Lo mide TC-1172 **(E1)** y **(E2)**.

Medido: E/A **1,59** y E/e′ **7,7** en el visor, idénticos a `dt_ea` y `dt_ee_prime` del informe.

### Pulmonar — PAPm y PAPd

La **misma suma** que hace `calcIP` para el informe —«PAP media = 4 × Vmax-IP² + PmAD» y «PAP
diastólica = 4 × Vmax-TD² + PmAD»—, **compuesta** de dos dueños que ya existen en el bloque:
`_medGradMmHg` para el `4v²` y **`padPsap`** para la presión auricular derecha. Es exactamente lo
que `R.psap` ya hace con el gradiente de la IT.

⚠️ **`padPsap` ES EL MISMO DUEÑO DEL QUE SALE LA PSAP DE LA TRICÚSPIDE**, así que las tres
presiones de este cajón **no pueden discrepar** sobre la presión de la aurícula derecha del mismo
paciente.

⚠️ **EL GRADIENTE DE LA TELEDIASTÓLICA NO EXISTÍA** y entra con su propio nombre (`R.gradIpTd`):
hasta este lote la fila de `pul.vmaxIpTd` era la única velocidad del cajón sin su gradiente al
lado, porque nadie lo consumía.

**Sin VCI se publica el GRADIENTE solo**, y el rótulo lo dice —«(sin PmAD)», la palabra que
`calcIP` ya usa—. Medido: 19 y 10 en las dos superficies. **Con la VCI del visor** se suma: 34 y
25, con «provisoria». **Con la VCI cargada al informe por su círculo**: 34 y 25 en las dos, y la
palabra desaparece.

⚠️ **«provisoria» VA EN LAS DOS SUPERFICIES, Y ESTE DEFECTO LO ENCONTRÓ LA MEDICIÓN Y NO LA
LECTURA.** Las dos filas `calc` la llevaban y la tabla no: con la VCI medida en el visor y el
campo `pmad` del informe VACÍO, el médico leía «PAPm 34 mmHg · 4v² + PmAD 15» mientras el informe
publicaba «19 mmHg (sin PmAD)» — **quince mmHg de diferencia sobre el mismo paciente, callados**.
Es el mismo arreglo que el lote 27 hizo para la PSAP, y por el mismo motivo: la palabra significa
«el número que se muestra no es el que tiene el informe».

### Las dos presiones van en la columna DERECHA (`Rc`), y es del canvas

Desde MEDIR-3 `f[6]` no decide nada en pantalla, **pero la imagen que se guarda en la biblioteca
sigue repartiendo por columna** y su alto sale de la más larga. La pulmonar ya tenía seis filas a
la izquierda contra tres a la derecha; dos presiones más a la izquierda la dejaban en **ocho
contra tres**. A la derecha queda en **seis contra cinco**. Es el criterio que la mitral ya aplica
a sus dos cocientes: un derivado compuesto no es una velocidad ni un gradiente.

⚠️ **Y DE PASO DEJA INTACTO EL DENOMINADOR DE TC-262**, que exige `der > izq > 0` en la pulmonar
de su segunda pasada —el único estado que separa «el alto sale de la más larga» de «el alto sale
de la izquierda»—. Con `Lc` ese caso salía rojo con izq=3 der=3 sobre un producto correcto, y
aflojarlo habría sido cambiarle la escena a la condición que lo prueba.

### Lo que NO está en estas tablas, y por qué

| no está | motivo |
|---|---|
| **gradiente VD-AD** y **PSAP** (tricúspide) | **decisión del médico del 09/12**: ya son FILAS de la tabla de arriba. La de la PSAP lleva el canal de nota `f[10]` que el lote 27 construyó para decir «en la app: X», que esta tabla no tiene; y su rótulo exacto lo leen cuatro casos maduros (TC-250, TC-908, TC-1140, TC-1148) **dentro** de la tabla. Duplicarlas se le ofreció y lo descartó |
| **volumen sistólico del VD** (pulmonar) | la MISMA decisión aplicada a la válvula de al lado: ya es la fila «Vol Eyectivo VD», con el mismo dueño (`_vsTsviCalc`, por `R.volVd`) y el mismo número. **L30-d** |
| **EROA, Vol-R y FR** — por PISA y por continuidad, mitral y tricúspide | **no hay un solo dueño puro.** Ver § 4 |

---

## 4 · Por qué la EROA, el Vol-R y la FR quedaron afuera (L30-a y L30-b)

La orden del lote lo dice: «si un dueño necesario no existe, NO lo inventes: omití ese calculado
y reportalo». **No existe.**

| valor | dónde vive la fórmula | por qué no se puede llamar desde el visor |
|---|---|---|
| **EROA por PISA** | **cuatro copias inline**: `calcIM_ESC`, `calcIA_ESC`, `calcIT_ESC` y `cxPisa`, **más una quinta en el exportador de Excel** | las cuatro leen del DOM con `v()` / `vPlaus()` y escriben a un `<span>`: no aceptan argumentos |
| **Vol-R y FR por PISA** | inline en `calcIM_ESC`, encadenadas a la EROA, escribiendo `volr-val` / `freg-val` | ídem |
| **Vol-R y FR por continuidad (IM)** | inline en `calcContIM` | ídem. El volumen mitral se escribe entero ahí y **no** pasa por `_vsTsviCalc`, que es su equivalente numérico |
| **EROA por continuidad (IM)** | `calcContIM`, y es `Vol-R ÷ im_itv` | necesita el Vol-R, que no tiene dueño |
| **FR de la IT** | **no la calcula ninguna función de esta app** | `calcIT_ESC` produce `eroa` y `volR` y nada más |

⚠️ **LOS TRES INSUMOS DE LA EROA TRICUSPÍDEA YA ESTÁN EN EL VISOR desde este lote**
—`tri.pisa`, `tri.vmaxAlias` y `tri.vmaxIt`, que son exactamente los que `calcIT_ESC` usa—, así
que lo único que falta es el **dueño**. Extraer uno es tocar código de cálculo clínico, que por
SEGURIDAD se reporta y se espera.

⚠️ **Y HAY UN PRECEDENTE QUE NO SE SIGUIÓ A PROPÓSITO**: `R.dvi` se calcula *inline* en
`_dopDerivados` con su motivo declarado («el DVI no tiene dueño»). La orden de ESTE lote es más
explícita que ese precedente, así que se omite en vez de agregar una sexta copia de la ecuación
de PISA.

---

## 5 · TC-551 deja de ser intermitente (TAREA 5) — sólo el test

`index.html` **no se toca**.

**(C1) y (C2)** tomaban DOS fotos del dibujo de la orejuela separadas 420 ms y exigían que las
dos hubieran cambiado. La animación es periódica, así que si la fase devolvía el chorro al mismo
`transform` —o si `requestAnimationFrame` se atrasaba con la máquina cargada— el caso salía rojo
sobre un producto que se porta bien. Hoy toma **SEIS muestras cada 120 ms** y pregunta si **no
todas valen lo mismo**: la condición no se afloja —un dibujo congelado da las seis idénticas y
sigue cayendo— y queda más fuerte, con cinco intervalos en vez de uno.

**Y eso destapó (C3), que dormía detrás.** Leía el atributo `d` de `#oai-mr` tres veces, una por
grado, en el momento que le tocaba correr — y ese atributo **se vacía solo** durante parte del
latido: `_oaiPintarCuadro` escribe la cadena vacía cuando `_oaiJetS(fase) <= 0,02`. Medido con
sonda propia: a los 250 ms VACÍO, a los 670 y 850 con la curva, a los 1500 vacío otra vez.

**La solución no es muestrear más: es medir donde el chorro está abierto.** Se pausa la animación
(`oaiEsqPausar`), se fuerza un cuadro en la **fase 0,2** —donde `_oaiJetS` vale 1, verificado
sobre la curva real: 0 en la fase 0, 0,5 en 0,05 y 1 de 0,1 a 0,34—, se leen los tres grados y se
**retoma** la animación, porque **(D1)** exige que esté corriendo. Medido dos veces seguidas, los
tres valores salen idénticos.

Queda **más fuerte**: compara los chorros en su **máxima extensión**, que es donde la geometría de
cada grado se distingue de verdad, y agrega que la fase elegida tiene el chorro abierto, así que
si alguien mueve la curva de `_oaiJetS` el caso lo dice en vez de volverse mudo.

---

## 6 · Las bandas de plausibilidad del visor (TAREA 6 — solo lectura, nada implementado)

Las bandas del cajón Doppler salen **sólo** de `_DOP_BANDA_DE` (13 entradas), resueltas por
`_dopBanda` contra `DCM_RANGO` y después `CHM_RANGO`. **Lo que no está en ese mapa no tiene
banda**, y la conducta fuera de banda es: no se guarda y se dice por qué, con el rango
(`_dopNormalizar` + `_dopFueraDeBanda`). El cajón 2D tiene además `_D2_BANDA_FIJA`, una banda
genérica de orden de magnitud para las distancias sin contrapartida en la app.

| magnitud del visor | banda hoy | de qué campo la toma |
|---|---|---|
| `ao.vmax` | [0,5 – 8] m/s | `vmax_ao` |
| `pul.vmaxEp` | [0,2 – 8] m/s | `vp_vmax` |
| `ao.diam` | [5 – 45] mm | `diam_tsvi` |
| `pul.diamTsvd` | [5 – 50] mm | `tsvd_diametro` |
| `ao.vtiTsvi` | [2 – 60] cm | `itv_tsvi` |
| `pul.vtiPul` | [2 – 60] cm | `vti_tsvd` |
| `mit.ondaE` / `ondaA` | [10 – 250] / [5 – 250] cm/s | `onda_e` / `onda_a` |
| `mit.ePrimaSept` / `ePrimaLat` | [1 – 30] / [1 – 35] cm/s | `e_sep` / `e_lat` |
| `tri.vmaxIt` | [0,5 – 8] m/s | `vmax_it` |
| **`ao.pht`** (THP IAo) | **[50 – 1500] ms** | `ia_pht` |
| **`mit.pht`** (THP VM) | **sin banda** | excluida a propósito y **medido**: la de `ia_pht` rechaza una mitral normal (30–60 ms) |
| **`tri.thpVt`** | **sin banda** | — |
| **`mit.tde`, `tri.tde`** | **sin banda** | — |
| `mit.triv`, `tri.trivTdi`, `pul.tap` | sin banda en el visor | — |
| `pul.vmaxIp`, `pul.vmaxIpTd` | sin banda | **M3-b**: los homólogos `ip_vmax` / `ip_vtd` no tienen rango |
| las SIETE de la tricúspide de este lote | **sin banda** | el par entra por `_MED_APP_DECL`, que no da banda |

**Lo único con fuente en la app, sin inventar un número** (y **no implementado** — lo decide el
médico, **L30-f**):

- **`mit.tde` podría tomar `tde:[40,500]`** de `DCM_RANGO`. Es *exactamente* el mismo campo del
  informe (`tde`, «TDE (ms)») con el que ya está emparejado por `_MED_APP_DECL`, así que cumple la
  regla de la casa de prestar sólo donde la pregunta es idéntica.
- **`tri.ondaE` y `tri.ondaA` podrían tomar `dt_onda_e:[5,200]` y `dt_onda_a:[5,200]`** de
  `CHM_RANGO` — los campos a los que este lote las enlazó.

**Para `tri.tde` (`dt_tde`), `tri.thpVt` (`et_thp`) y `mit.pht` (`thp`) no hay nada que
prestar**: ninguno de esos tres campos tiene rango en `DCM_RANGO`, `CHM_RANGO` ni
`LAB_XLS_RANGO_PROPIO`. Proponer números sería un corte clínico nuevo.

---

## Los casos

| caso | qué fija |
|---|---|
| **TC-1170** | TAREA 2 — la matriz de las siete filas: herramienta × estructura × (medir / escribir a mano / ✕ / Limpiar / cambiar de botón y volver), la conversión a cm/s, el módulo, los siete pares, los decimales y los siete círculos verdes |
| **TC-1171** | TAREA 3 — el anillo mitral: la última fila, sin «Medir», con su ✕ y su círculo, y **el consumidor** (`vm_lat` = 100,7 mL) |
| **TC-1172** | TAREA 4 tricúspide — el E/A y el E/e′ al dueño puro, iguales a las dos celdas del informe, con las bandas del dueño |
| **TC-1173** | TAREA 4 pulmonar — la PAPm y la PAPd con y sin VCI, iguales a `calcIP`, «provisoria», y el caso que converge |
| **TC-1174** | TAREA 4 estructura — las CUATRO válvulas con su tabla, cada una sólo con datos, cero botones, y el **censo completo** del formulario sin un campo cambiado |

**Adaptados y ninguno aflojado:** **TC-262** (su inventario exhaustivo gana las ocho filas nuevas
y los cuatro calculados, y su **siembra** gana las tres ondas del llenado tricuspídeo y la Vmax
telediastólica de la IP — sin ellas los calculados son derivados que no se emiten y una pérdida
futura pasaría en verde) y **TC-1121** (los pares pasan de 34 a **42**, y ahora se exigen **por
nombre** con su campo, más que `mit.vmaxAlias` siga apuntando a `pisa_val`). Los dos quedan **más
fuertes**.

**El barrido:** `scripts/_mut_l30.py`, 34 mutaciones dirigidas, al menos dos por TAREA, con las
anclas verificadas antes y en un worktree. Las cuatro de la TAREA 5 no revierten código nuevo
—ese arreglo fue sólo del test— sino que **congelan el producto que el caso vigila**, para probar
que TC-551 sigue detectando una animación muerta después de cambiarle el muestreo.

---

## Lo que el lote 32 agregó a estas dos tablas

La **mitral** ganó tres filas —EROA por PISA, Vol. regurgitante y Fracción regurgitante— y la
**tricúspide** dos —EROA y Vol-R, **sin FR**—, todas desde el dueño único `_pisaCadena`, que el
lote 32 extrajo de las cinco copias que **L30-a** declaraba sin dueño. La parada de la FR
tricuspídea que **L30-b** dejó abierta sigue abierta por el mismo motivo —ninguna función de la
app la calcula y la Tabla 14 de la ASE 2017 (folio 350) no publica su banda— y pasó a
**L32-a**. El mapa de todo eso: `docs/mapa/l32-pisa-dueno-unico.md`.

El mismo lote cableó cuatro campos del cajón a bandas de plausibilidad que la app ya tenía
—`mit.pht`, `tri.thpVt`, `tri.ondaE` y `tri.ondaA`—, **sin un número nuevo**, así que la
condición (A7) de TC-1170 quedó adaptada: las dos que ganaron banda traen el par de su dueño y
las otras cinco siguen sin ninguna.
