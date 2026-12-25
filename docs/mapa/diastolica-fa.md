# Mapa — la FIBRILACIÓN AURICULAR de la función diastólica

> **Archivo nuevo por PARTICIÓN (2026-10-17, tanda Q).** Este bloque vivía en
> `docs/mapa/diastolica.md`, que estaba en **35,2 KB** —ya cruzado el techo de 35 KB desde el
> 2026-10-12— y que esta tanda tenía que tocar para dejarle el puntero de su tarjeta ⓘ. Se sacó
> la sección entera, **sin reescribir una línea**: el corte es por ZONA (el ritmo), que es la
> única forma de partir sin reescribir — y una partición que reescribe deja de ser una partición.
> El mapa de origen volvió a **≈30 KB**.

## La FIBRILACIÓN AURICULAR — un algoritmo por guía (2026-10-12)

`diast_ritmo = fa` manda **antes** que la guía. El despachador llama a `diastFAEvaluar(algo)`, que
devuelve el dueño de esa guía, y `diastFAPintar` escribe el cuadro y `window._diastResult`. La
ventana 🧭 tiene su **propia rama de FA al principio de `diastAlgoRender`**, que lee el MISMO
dueño: para la FA las dos superficies no pueden separarse, en las tres guías.

Los tres dueños tienen la forma de `diastASE2025Evaluar`: **leen el DOM y no escriben nada**, y
devuelven `cls`, `badgeTxt`, `ventanaTit`, `ventanaDet`, `texto`, `textoSuma` y las `filas`.

| Guía | Función | Fuente |
|---|---|---|
| ASE 2025 | `diastFAEvaluarASE2025` | Figura 8, folio 563 |
| BSE 2024 | `diastFAEvaluarBSE2024` | Figura 19, pág. 39 |
| ASE/EACVI 2016 | `diastFAEvaluarASE2016` | sección E, folio 295 |

### Entradas
`_diastFADatos()` las lee una vez: `onda_e`, `e_sep`, `e_lat`, `vmax_it`, `psap_calc`, `tde`,
`triv`, `lars`, `venp_sd`, `fevi`, `ao_fc` y el **IMC por `getIMC()`** (de `peso` y `talla`).
**Ningún campo nuevo en esa tanda**; desde el 2026-10-12 el Excel está en **435 columnas**.

### Los cortes, por guía

| Parámetro | ASE 2025 (Fig. 8) | BSE 2024 (Fig. 19) | ASE 2016 (folio 295) |
|---|---|---|---|
| Onda E | **≥ 100 cm/s** | **≥ 100 cm/s** | — |
| E/e' | **septal > 11** | **septal > 11** | **≥ 11**, sitio sin especificar |
| IT | **> 2,8 m/s** | **> 2,8 m/s** | **> 2,8 m/s** |
| PSAP | **> 35 mmHg**, alternativa de la IT | **no existe** | — |
| TDE | **≤ 160 ms** | **≤ 160 ms** | **≤ 160 ms**, sólo con FEVI deprimida |
| TRIV | — | — | **≤ 65 ms** |
| LARS (paso 2) | **< 18 %** | **< 16 %** | — |
| S/D venoso (paso 2) | **< 1** | **< 1** | — |
| IMC (paso 2) | **> 30 kg/m²** | **> 30 kg/m²** | — |

### Las reglas, que NO son la misma

- **ASE 2025** — paso 1: ≥3 positivos → elevada · 0 ó 1 → normal · 2 → paso 2. Paso 2: ≥2 de 3 →
  elevada · 0 con los **tres evaluados** → normal · 1 solo, o sin los tres → **indeterminada**.
- **BSE 2024** — paso 1: ≥3 **positivos** → elevada · ≥3 **negativos** → normal · si no → paso 2.
  Paso 2: ≥2 positivos → elevada · ≥2 negativos → normal · si no → **indeterminada**.
- **ASE/EACVI 2016** — **no hay regla**: se muestran los parámetros con su estado y se dice que la
  guía no los combina. **No hay veredicto y no hay frase.**

⚠️ **CON PARÁMETROS SIN MEDIR, LA ASE 2025 SÓLO CONCLUYE LO ROBUSTO.** Su figura cuenta «of
above» sobre los cuatro y no dice qué hacer con los que faltan: a la letra, un formulario vacío
tiene «none of above» y saldría **normal**. Así que la app afirma normalidad sólo si, aun con
todos los faltantes positivos, el conteo siguiera en 0 ó 1; y presión elevada con 3 positivos,
que ningún faltante deshace. Lo demás es `FA — Datos insuficientes`, con el motivo. **La BSE no
necesita esa guarda**: cuenta negativos explícitamente.

### Los cinco desenlaces, y su frase
`_diastFAElevada` · `_diastFANormal` · `_diastFAIndet` · `_diastFANoConcluye` (sólo ASE 2025) ·
`_diastFASinRegla` (sólo ASE 2016). El `badgeTxt` lleva la guía entre paréntesis y el
`ventanaTit` es el mismo texto **sin** ese sufijo: si los dos se escriben distinto, deja de poder
comprobarse que el cuadro y la ventana dicen lo mismo comparando sus textos.

**Sólo `_diastFAElevada` escribe `texto` y `textoSuma`**, y los dos son la misma frase:

> «Disfunción diastólica con presión de llenado elevada (con FA).»

Los otros cuatro los dejan vacíos, y `diastFAPintar` marca `faSinFrase: true` para apagar el
respaldo de `generarInforme` —«Función diastólica no valorada por datos insuficientes.»—, que
también es una frase de función diastólica. **En FA el informe firmado no escribe nada salvo con
presión elevada** (decisión de Maicol, 2026-10-12).

### El aviso de frecuencia cardíaca
`diastFcAvisoSync` es su único dueño, pinta `#diast-fc-aviso` y **sólo con BSE + FA**: la Figura 8
de la ASE no pone ningún límite. Dos tramos, porque la Figura 19 dice dos cosas distintas:
**> 120 lpm** «no se recomienda» (su pie) y **100 a 120** «pide < 100 lpm» (su encabezado).
**No cambia ningún veredicto.** Lleva las **dos columnas**: el oyente de documento que ya repinta
la ventana (con `RECALC_MODULOS`) y `limpiarCampos`.

### Trampas propias de esta zona

- ⚠️ **EL S/D VENOSO PULMONAR CAMBIA DE CORTE SEGÚN EL RITMO, Y VOTA EN LOS DOS.** En sinusal el
  corte es ≤0,67 y en FA **< 1**: es el mismo campo con dos cortes, leídos por `venpSdEstado` con
  `'le067'` y con `'lt1'`. Hasta el 2026-10-12 el de sinusal estaba declarado **no evaluable**,
  porque el `<select>` sólo ofrecía «<1 / >1»; desde que tiene las tres opciones, el tramo del
  medio es lo que separa un corte del otro.
- ⚠️ **UNA IT DE 2,80 ES POSITIVA EN SINUSAL Y NEGATIVA EN FA.** La Figura 3 la escribe con `≥` y
  las Figuras 8 y 19 con `>`. Las dos cosas son correctas y por eso las ramas **no comparten
  constantes**. Lo mismo con el E/e'.
- ⚠️ **EL IMC DE 30,00 EXACTO DEPENDE DE LA TALLA, POR PUNTO FLOTANTE.** El corte es `> 30` y un
  30 exacto es negativo —verificado con talla 100 y peso 30—, pero `(170/100)**2` vale
  `2.8899999999999997`, así que **86,7 kg con 170 cm da 30.000000000000004 y cruza el corte**. No
  se tocó `getIMC`, que es el dueño único y lo comparten `calcBSA`, el encabezado del PDF y el PPM
  mitral. Al fijar un caso de borde del IMC, usar talla 100 (el peso en kilos **es** el IMC).
- ⚠️ **EL LARS TIENE DOS CORTES Y NO ES UN DESCUIDO**: 18 % en la ASE y 16 % en la BSE, que lo baja
  porque en FA no hay contracción auricular (pág. 40). Un 17 % da indeterminada por una guía y
  normal por la otra sobre el **mismo** paciente.
- ⚠️ **`calcDiastolASE2025` CONSERVA SU GUARDA DE FA** aunque el despachador ya decida el ritmo:
  cubre a quien la llame directamente, y hay casos de la suite que lo hacen.

---

---

## La FRASE DEL PAPEL en FA — un solo dueño (lote 50, 2026-12-25)

⚠️ **ESTO REVIERTE LA DECISIÓN DEL 2026-10-12 QUE ESTE MISMO MAPA PUBLICA ARRIBA.** Donde dice
«**Sólo `_diastFAElevada` escribe `texto` y `textoSuma`**» y «**En FA el informe firmado no escribe
nada salvo con presión elevada**», hoy es al revés: **en FA el informe SIEMPRE describe el patrón**
y le agrega lo que la guía elegida afirme. El párrafo de arriba se deja como estaba porque es el
registro de lo que esa tanda decidió; lo que manda es esta sección.

### El dueño

`_diastFAFrase(R, afirm)` es el **único** que escribe `texto` y `textoSuma` en fibrilación
auricular, y los **cinco** desenlaces lo llaman. El patrón vive en una sola constante,
`DIAST_FA_MONOFASICO` —`'Patrón de llenado diastólico monofásico'`, sin el punto final, que lo pone
la frase—. Con cinco copias, el día que cambie una palabra quedan cuatro viejas; **lo fija la
mutación M26** del barrido (escribir la frase a mano en un desenlace).

| `afirm` | Qué escribe el cuerpo del informe | Quién lo llama |
|---|---|---|
| `'elevada'` | «Patrón de llenado diastólico monofásico. Disfunción diastólica con presión de llenado elevada.» | `_diastFAElevada` |
| `'normal'` | «Patrón de llenado diastólico monofásico. Presión de llenado del VI normal.» | `_diastFANormal` |
| `'sugestivos'` | «Patrón de llenado diastólico monofásico, con parámetros sugestivos de presión de llenado elevada.» | `_diastFASinRegla`, con su segundo argumento en `true` |
| `null` | «Patrón de llenado diastólico monofásico.» | `_diastFAIndet`, `_diastFANoConcluye` y `_diastFASinRegla` sin ningún positivo |

**El EN SUMA no cambió**: el único desenlace que le escribe una línea sigue siendo la presión
elevada, con su «(con FA)». Ver **L50-c**.

### Qué respalda cada salida, con folio

- **El patrón monofásico es DESCRIPCIÓN y no criterio.** En FA no hay contracción auricular
  organizada, así que el llenado mitral no tiene onda A. Lo dicen las dos guías al abrir su
  sección de FA: la **ASE 2025, folio 563** («the absence of organized atrial contraction») y la
  **ASE/EACVI 2016, folio 295** («the absence of organized atrial activity»). No gradúa, no vota y
  no lleva cita en el papel, que describe.
- **`'elevada'` y `'normal'`** salen del algoritmo de la guía elegida y no de este dueño: la
  Figura 8 de la ASE 2025 (folio 563) y la Figura 19 de la BSE 2024 (pág. 40). La ASE 2025 lo
  habilita textual: *«the accuracy in differentiating between normal and elevated LV filling
  pressure was moderate (Figure 8)»*.
- **`'sugestivos'` es SÓLO de la ASE/EACVI 2016**, que no tiene algoritmo. Su **Key Point 1 del
  folio 295** dice *«Peak TR velocity > 2.8 m/sec is suggestive of elevated LAP»* y el **Key Point
  3** enumera las otras medidas *«that can be applied»*. Alcanza **un** parámetro evaluable
  positivo (`c.pos > 0`), y lo que se publica es la palabra de la guía —«sugestivos»— y **no** un
  veredicto de presión elevada: esta guía no combina sus parámetros en ninguna regla.

### Las tres respuestas a la pregunta del médico (verificadas en el PDF, 2026-12-25)

1. **¿Se puede informar un GRADO en FA? NO, en ninguna de las tres.** La Tabla 4 del folio 295
   gradúa con la **relación E/A mitral**, que en fibrilación auricular no existe —no hay onda A—, y
   la sección E no da ninguna regla de graduación. La Figura 8 de la ASE 2025 y la 19 de la BSE
   concluyen **presión de llenado**, no grado. Lo fija **TC-1248 (A8)**.
2. **¿«presión de llenado elevada» o «normal»? Depende de la guía.** La ASE 2025 y la BSE 2024
   **sí** distinguen las dos. La ASE/EACVI 2016 **sólo** habilita «sugestivo de elevada»: su
   sección E **no da ninguna regla para afirmar presión NORMAL** en FA, así que la app no la
   afirma. Lo fija **TC-1249 (A6)**.
3. **¿«monofásico con elementos de disfunción diastólica»? LA FUENTE NO USA ESA FRASE.** Lo que
   dice es que los parámetros son *suggestive of elevated LAP*, que es presión de llenado y no
   «elementos de disfunción diastólica». Se implementó **la palabra de la guía** y queda declarada
   la diferencia en **L50-b**, por si el médico prefiere la suya.

### Los cortes del médico contra lo que el PDF dice — UNO no coincide

| Lo que el pedido escribió | Lo que la ASE/EACVI 2016 imprime (folio 295) | |
|---|---|---|
| E/e' **septal** ≥ 11 | **«E/e′ ratio (≥11)»**, sin especificar el sitio | ⚠️ **NO coincide** |
| aceleración pico de la onda E ≥ 1.900 cm/s² | ídem | ✓ |
| TRIV ≤ 65 ms | ídem | ✓ |
| TD de la velocidad diastólica de la vena pulmonar ≤ 220 ms | ídem | ✓ |
| E/Vp ≥ 1,4 | ídem | ✓ |

⚠️ **EL «SEPTAL» ES DE OTRA GUÍA**: el E/e' septal **> 11** es la Figura 8 de la **ASE 2025**
(folio 563), y acá no se mezclan. La app usa el cociente que su propio cuadro muestra y **lo dice
en el rótulo de la fila**, que es lo que ya hacía antes de este lote.
⚠️ Y la guía agrega **dos** que el pedido no nombra: la **velocidad de la IT > 2,8 m/s** (Key
Point 1) y el **TDE mitral ≤ 160 ms con FEVI deprimida** (Key Point 2). Los dos ya estaban.
⚠️ **TRES de los siete siguen sin campo en esta app** —la aceleración de la onda E, el TD de la
onda D venosa y el E/Vp— y el lote **no agregó ninguno**: el punto 4 de la orden lo prohíbe. Se
dibujan en gris con el motivo en su propio rótulo y no entran en ningún conteo.

### Los casos

`TC-1247` (el punto 3a, las tres guías, la frase exacta) · `TC-1248` (elevada, normal e
indeterminada, y que nunca se publique un grado) · `TC-1249` (la ASE 2016 con y sin parámetro
positivo, y que nunca afirme normal) · `TC-1250` (el dueño único y el respaldo retirado). Las
fichas, en `docs/mapa/tests-fichas-1246.md`.
