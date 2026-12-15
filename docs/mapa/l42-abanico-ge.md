# Mapa · lote 42 PARTE B — el abanico de los loops 2D del GE Vivid iq

Armado sobre el sello de la Parte B. **Sin números de línea a propósito**.

---

## 1 · Dónde está la geometría, y por qué NO se lee por clave ni por posición

La lista de `(7FE1,1026)` de cada **dato** de cada **movie** es un diccionario clave/valor:
`(7FE1,1048)` es la clave y el valor viene en el elemento siguiente, con el tipo que le toque.

⚠️ **LA CLAVE NO ES UN IDENTIFICADOR: es un contador global del archivo.** Medido sobre los 60
loops: `FlatSurface` aparece con la clave **273** en un archivo, **274** en otro y **291** en un
tercero, y toda la lista acompaña. Leer por número de clave da basura en casi todos —la clave 426
devuelve la profundidad en uno y el **frame rate** en otro—, y eso fue lo primero que esta parte
tuvo que resolver.

⚠️ **Y TAMPOCO SE LEE POR POSICIÓN.** El molde es de **169 ítems** con la superficie en la
posición 8, pero un archivo trae **170** y los dos datos `CF` traen **150** y **155**.

**Se lee POR ELEMENTO Y LONGITUD**, y cada firma se verificó **única en los 60**:

| dato | elemento | forma | ejemplo real (QCEABNO0) | unicidad |
|---|---|---|---|---|
| tipo de superficie | `(7FE1,1057)` LT | `FlatSurface` \| `CurvedSurface` | `FlatSurface` | **1 de 1 en 60/60** |
| rango radial, en metros | `(7FE1,1077)` FD | 16 bytes = 2 doubles | `[0.0008, 0.1408]` | **1 de 1 en 60/60** |
| posición del vértice, en metros | `(7FE1,1087)` FD | 32 bytes = 4 doubles | `[0, -0.007146, 0, 3]` | **1 de 1 en 60/60** |
| muestras y líneas | `(7FE1,1086)` SL | 16 bytes = `[ns, nl, 0, 2]` | `[548, 192, 0, 2]` | **1 de 1 en 60/60** |
| ángulo, en radianes | `(7FE1,1052)` FD | 8 bytes | `1.2217304763960308` | **42 candidatos** |
| ángulo, en grados | `(7FE1,1051)` FL | 4 bytes | `70.0` | **87 candidatos** |

⚠️ **EL ÁNGULO NO TIENE FIRMA PROPIA, y se resuelve por COMPROBACIÓN CRUZADA**: el único radián
que tiene un grado que le corresponda dentro de 0,05. Eso da **exactamente uno en los 60**. El
único otro par que cruzaba era **0,0 rad con 0,0 grados**, que el rango de un sector real excluye
(`GE_ANG_MIN` 0,17 a `GE_ANG_MAX` 2,10 rad, o sea 10° a 120°).
⚠️ **El lector de Python con el que se investigó acertaba el ángulo POR ACCIDENTE**, quedándose con
el último candidato. `_dcmGeGeo` no.

**Lo que el grupo privado trae y NO se decodificó**: `(7FE1,1077)` de 80 bytes (10 doubles, todos
`-0.0784313725` — probablemente una tabla de ganancia) y de 2048 bytes (256 doubles de 0 a 1, una
curva de transferencia), más el `TraceMovie` del lote 40 y el dato `CF` del color.

---

## 2 · Qué es cada eje, y cómo se midió

⚠️ **EL EJE X DEL BLOQUE ES LA PROFUNDIDAD Y EL Y ES EL ÁNGULO**, y se midió en vez de suponerlo
—al revés, el abanico saldría girado 90°—:

- el perfil de brillo medio **por columna** cae de **124 a 55** con el índice → **atenuación**, o
  sea 548 **muestras a lo largo del haz**;
- el perfil **por fila** es **simétrico con los extremos bajos** (61 → 97 → 64) → **apodización
  lateral**, o sea 192 **líneas de barrido**.

Y la cuenta cierra exacto: `548 × 192 × 47 = 4.945.152` bytes, que es el tamaño del bloque.

---

## 3 · El plan, y la corrección que la comprobación impuso

`_dcmGeAbanicoPlan(dato)` trabaja en **unidades de muestra radial** (una muestra = un píxel de
salida) y devuelve `{w, h, cx, ay, R0, R1, semi, ns, nl, gradosSector, profMM, apexMM}`, o `null`.

```
util = (rango[1] - rango[0]) · 1000      ← la RESTA
off  = -vertice[1] · 1000                 ← 7,146 mm del ápex a la profundidad 0
paso = util / ns                          ← 0,2555 mm por muestra
R0   = off / paso                         ← 27,97 muestras
R1   = R0 + ns                            ← 575,97
semi = ang / 2                            ← 35°
w    = 2 · R1 · sen(semi)                 ← 661
h    = R1 - R0 · cos(semi)                ← 553
```

⚠️ **QUE LA PROFUNDIDAD ÚTIL SEA LA RESTA Y NO `rango[1]` LO FIJÓ LA COMPROBACIÓN CONTRA LA IMAGEN
QUIETA DEL PROPIO EQUIPO, no una lectura.** Con `rango[1]` crudo el fondo del sector salía **4,4 px
largo**; con la resta sale **2,0 px corto, IDÉNTICO en las nueve geometrías planas** —nueve
profundidades, de 120,8 a 200,8 mm, y nueve escalas distintas—. Que el error sea **el mismo** en las
nueve es la prueba: es un offset de convención de borde, no un error de modelo, que variaría con la
profundidad. Y la resta da **exactamente** la profundidad declarada en los 52 datos planos.

⚠️ **`CurvedSurface` NO SE REARMA, y es medido.** Sus bordes laterales cierran igual de bien
(mediana 1,0 a 1,35 px), pero su radio exterior queda mal por **337 a 432 px**: ahí el rango arranca
en el **radio de curvatura del transductor** (38,5 a 47,2 mm) y el vértice vale otra cosa (−0,8 mm
contra −7,146). Siete datos de las muestras. **Se quedan en rectángulo, con la etiqueta del lote
40**: la orden es no estimar lo que no cierra.

---

## 4 · Lo que B2 midió, y cómo

Dos mediciones independientes, las dos contra el **abanico que el equipo dibujó** en la imagen
quieta de 1016×708 que el lote 40 descarta:

**(a) Los bordes, en píxeles.** Se decodifica la quieta (`sips` a BMP, sin dependencias), se
detecta por fila el primer píxel con señal desde afuera con una corrida mínima, y se compara con lo
que la geometría predice:

| geometría | prof | izq med/p90 | der med/p90 | arco med/p90 | fondo |
|---|---|---|---|---|---|
| Flat 70° 548×192 | 140,8 | 0,81 / 2,95 | 0,33 / 0,83 | 5,12 / 7,39 | **−2,0** |
| Flat 70° 548×192 | 120,8 | 1,09 / 1,86 | 0,32 / 0,85 | 7,22 / 11,77 | **−2,0** |
| Flat 70° 542×192 | 150,8 | 1,06 / 6,50 | 0,54 / 2,99 | 12,58 / 19,81 | **−2,0** |
| Flat 70° 548×192 | 180,8 | 1,15 / 12,23 | 0,45 / 1,42 | 3,29 / 15,58 | **−2,0** |
| Flat 70° 548×123 | 200,8 | 1,16 / 4,67 | 0,37 / 1,27 | 2,60 / 17,69 | **−2,0** |
| Flat 70° 548×192 | 160,8 | 0,30 / 5,42 | 0,94 / 9,07 | 2,99 / 10,63 | **−2,0** |
| Flat 70° 548×192 | 130,8 | 0,29 / 1,05 | 0,85 / 1,28 | 4,70 / 9,81 | **−2,0** |
| Flat 70° 546×192 | 170,8 | 1,11 / 10,76 | 0,38 / 1,79 | 2,27 / 9,47 | **−2,0** |
| **Curved 70° 548×126** | 80,0 | 1,12 / 1,73 | 0,33 / 0,93 | **22,55** | **+432,5** |

El arco varía porque se mide con la **señal**, que en el campo lejano cae por debajo del umbral
antes del borde; el fondo, que se mide con el recorte, es constante.

**(b) El perfil radial, que no depende del cuadro.** Se promedian los 47 cuadros rearmados y se
compara el brillo medio por banda de profundidad contra el de la quieta, sobre el mismo (r, θ):
**correlación 0,955 a 0,998** en cinco loops, con error medio 0,031 a 0,092 sobre 24 bandas. Una
banda corrida desalinearía la curva entera.

⚠️ **LA QUIETA NO ES NINGUNO DE LOS CUADROS DEL LOOP**, y eso se midió: la correlación de contenido
con los 47 va de 0,15 a 0,29, con un máximo suave en los cuadros 18-25 (la fase del ciclo). Por eso
el perfil **angular** sale disperso (0,29 a 0,86): depende de dónde esté la anatomía. **El eje
angular lo prueban los bordes laterales**, que cierran sub-píxel en las nueve geometrías.

---

## 5 · Dónde entra en el código

| pieza | qué hace |
|---|---|
| `_dcmGeGeo(dv, u8, o, fin, base, impl)` | lee la geometría del **mismo** `(base|0x26)` que `_dcmGeDim`, en la misma pasada |
| `_dcmGeAbanicoPlan(dato)` | decide y calcula; `null` deja todo como el lote 40 |
| `_dcmGeAbanicoPintar(out, px, base, cols, P, inv)` | el remapeo bilineal, (r, θ) → (muestra, línea) |
| `_dcmGePreparar` | cuelga `d.geAba` y cambia `d.geVista` |
| `_dcmCrudoAFrags` | una **rama**: con plan pinta el abanico, sin plan el bucle de siempre |

⚠️ **EL BLOQUE `else` NO SE REINDENTÓ, Y ES DELIBERADO.** Las ~40 líneas del bucle de siempre quedan
a su sangría original dentro del `else`. Reindentarlas habría hecho que el diff de esta parte
mostrara 40 líneas tocadas en vez de dos, y un diff ilegible es lo que impide revisar lo que de
verdad cambió. La sangría es cosmética; el diff mínimo no.

## 5b · La tabla del pedido, con los tres loops que nombra

| loop | cuadros | prof mm | izq med/p90 | der med/p90 | fondo | perfil radial | veredicto |
|---|---|---|---|---|---|---|---|
| `1_01_2D_QCEABNO0` | 47 | 140,8 | 0,81 / 2,95 | 0,33 / 0,83 | −2,0 | **0,964** | **ABANICO** |
| `1_14_2D_QCEADDOQ` | 53 | 140,8 | 1,07 / 2,22 | 0,33 / 0,86 | −2,0 | **0,940** | **ABANICO** |
| `3_13_2Dcolor_QCEASP0O` | 9 | 200,8 | 1,16 / 4,67 | 0,37 / 1,27 | −2,0 | **0,955** | **ABANICO** |
| `1_28_2D_QCEAGMHM` | 55 | 120,8 | 1,09 / 1,86 | 0,32 / 0,85 | −2,0 | — | **ABANICO** |
| `2_11_2D_QCEAL20K` | 45 | 180,8 | 1,15 / 12,23 | 0,45 / 1,42 | −2,0 | — | **ABANICO** |
| `7_07_2D_QCEC2AOC` | 58 | 170,8 | 1,11 / 10,76 | 0,38 / 1,79 | −2,0 | — | **ABANICO** |
| `6_01_2D_QCEBNEO0` | 36 | 80,0 | 1,12 / 1,73 | 0,33 / 0,93 | **+432,5** | — | **rectángulo** |

Y en Chrome real, con el archivo de verdad: el borde lateral del cuadro **rearmado** cae en el píxel
**82** y la geometría predice **82,0** — **error 0,0 px**; en el de 200,8 mm, 83 contra 82,5.
| `_cineGeAyuda(d, etiq)` | el dueño único de los **dos** textos del visor |

⚠️ **CON ABANICO, `d.cols` Y `d.filas` SE REESCRIBEN DESPUÉS DEL BUCLE**, no antes: el bucle los
necesita con el tamaño del **rectángulo** para leer `px`, y `_cineCargarLoop` los lee después con el
del **abanico** para dimensionar el lienzo. `porCuadro` y los dos topes de memoria se calculan con
los del rectángulo, que es lo correcto: son los bytes que hay que leer.

⚠️ **EL ALFA SE ESCRIBE TAMBIÉN FUERA DEL SECTOR.** Un píxel con alfa 0 se vería **transparente**
sobre lo que hubiera debajo del lienzo en vez de negro, o sea el sector con el fondo de la página
adentro. Lo fija (D1) de TC-1212.

⚠️ **Y NO SE PROMETE ESCALA**: `d.regiones` sigue vacío. Las del archivo describen la quieta de
1016×708 que se descartó, y aplicarlas a un cuadro rearmado daría una calibración **plausible y
equivocada**, que es el peor modo de falla de esta app. El texto lo dice y el visor pide calibrar.
