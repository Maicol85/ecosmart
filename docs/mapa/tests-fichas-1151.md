# Fichas de los casos TC-1151 a TC-1159 (lote 28)

Archivo propio porque `docs/mapa/tests-punteros-tandas.md` pesa **36.353 B** y ya cruzó el techo
de ~35 KB — hace nueve tandas que lo dice. El enlace a estas fichas vive en la tabla de
`CLAUDE.md`, que es donde se busca.

El mapa de lo que cada TAREA cambió está en `docs/mapa/l28-tablas-por-boton.md`.

---

## TC-1151 — TAREA 2 · cada tabla vive sólo en su botón

**Escena.** Visor abierto con una imagen, medición prendida. La VCI se mide con el **GESTO REAL**:
Distancia → estructura VCI → «Medir» en su fila → **dos clics** sobre el lienzo. Después el seno de
Valsalva, en OTRA estructura, por el mismo camino.

**Condiciones.** `(A1)` Distancia → VCI: el cajón 2D con UNA fila y el Doppler escondido, cero
filas de la tricúspide · `(A1b)` y la fila publica el valor que el gesto midió · `(A2)` `(A3)`
`(A4)` con Área, Volumen AI y Simpson **ningún** cajón queda pegado · `(A5)` Velocidad → Pulmonar:
el Doppler a la vista y **cero** filas VCI · `(C1)` `(C1b)` al volver al botón los datos siguen
ahí, intactos · `(D1)` con la A en Distancia y la B en Área el cajón 2D **se ve** (la regla es
«alguna vista») · `(D2)` con las dos en Área ninguno.

**Controles negativos.** `(B1)` Velocidad → Tricúspide **SÍ** muestra su tabla · `(B2)`
Distancia → Aorta muestra sus filas y ninguna VCI.

**A/B contra `570613a`:** cae por **ocho** condiciones, con `dop=true tri=4` y `vci=1` — los
cuatro defectos del médico, textuales.

---

## TC-1152 — TAREA 3 · el colapso de la VCI en su tabla

**Escena.** VCI 20 mm y Vmax IT 3,5 m/s (gradiente 49 exacto). Se recorren las **cuatro**
herramientas del grupo Doppler en un bucle.

**Condiciones.** `(A1)` cero botones de colapso con Velocidad, VTI, Tiempo y FC · `(A2)` la tabla
de la tricúspide dice **dónde** se elige · `(A3)` los dos botones en la tabla de la VCI y cero en
la del Doppler · `(B1)` el **clic real** escribe `vci_col` · `(B2)` el informe recalcula PmAD 8 y
PSAP 57 · `(B3)` la tabla de la tricúspide conserva el resultado con la nota del colapso usado ·
`(C2)` un solo dueño del marcado y uno del gesto.

**Controles negativos.** `(A4)` Distancia → Aorta sin ningún botón · `(C1)` tocar la misma opción
otra vez lo quita del informe **y** del visor, y la nota vuelve a «Falta el colapso».

**A/B:** cae con `enDop=2` y `clic=NO EXISTE el selector…`.

---

## TC-1153 — TAREA 4 · la fila única de Área

**Escena.** Herramienta Área. Se mide con el gesto real y se escribe a mano con el **cartel propio**
de la app (`window.prompt` por el puente del arnés).

**Condiciones.** `(A1)` la fila aparece al tocar el botón, con su guion · `(A2)` **SIN círculo**
mientras esté vacía — un verde al lado de un guion borraría el campo · `(A3)` sin Medir, sin ✕, y
el guion **sí** se toca · `(B1)` el cuadro nombra la fila y publica la banda 3-60 cm² · `(B2)`
«18,40» con **coma** entra como 18.40 y aparecen el círculo y la ✕ · `(B3)` el campo del informe
sigue **vacío** · `(D1)` la ✕ pregunta nombrando la estructura y su valor · `(D2)` con SÍ borra y
la fila vuelve al guion.

**Controles negativos.** `(A4)` la fila de AD **no** aparece sola · `(C1)` un valor fuera de banda
(999) **no** se guarda y la pantalla dice por qué · `(D1)` con NO no borra nada.

**A/B:** cae por **ocho** condiciones, todas con `SIN FILA` o `pedido=null`. ⚠️ Caía por
**excepción** en la primera versión —`filaDe(...).querySelector(...)` sobre una fila que el árbol
viejo no dibuja— y se guardó: una excepción no dice QUÉ falló.

---

## TC-1154 — TAREA 5 · el auto-armado

**Condiciones.** `(A1)` Distancia → VCI queda armada en `vci.vci` sin tocar «Medir» · `(A2)` el
aviso «Midiendo para …» lo dice · `(A3)` Distancia → AI queda armada en `ai.dap` · `(B2)` la lista
sale de `_d2UnicaFilaDe`, o sea del dueño de las filas · `(C1)` la herramienta Área también avisa.

**Controles negativos.** `(B1)` Aorta y VI **no** se arman solas · `(C2)` cerrar el grupo suelta el
destino en vez de dejarlo armado a ciegas.

**A/B:** cae con `destino=null` y `vci=NO EXISTE` (el dueño no existe en el árbol viejo; guardado
para que caiga por condición).

---

## TC-1155 — TAREA 6 · una sola ✕

**Escena.** Las **dos** ventanas del volumen de la AI medidas con `__t.l25Aiv`, que es el gesto
real, **antes** de contar nada — el denominador que la primera medición de la sonda no tenía.

**Condiciones.** `(A1)` los dos controles son **✕** y no tachos · `(A2)` misma clase que la ✕ de
las otras tablas · `(A3)` sigue **preguntando** antes de borrar el contorno · `(B1)` la fila de
Área tiene su ✕ con el mismo glifo.

**Control negativo.** `(B2)` un barrido por **todas** las filas de **todas** las tablas del visor:
cero tachos. Y `(A3)` con NO el contorno queda.

**A/B:** cae con `["🗑","🗑"]` y `["med-fbot","med-fbot"]`.

---

## TC-1156 — TAREA 7 · el FAC del VD

**Escena.** Los dos contornos del VD trazados de verdad, el telesistólico **menor** que el
telediastólico — que es el denominador declarado.

**Condiciones.** `(A1)` con UNA sola área el FAC **no** se dibuja · `(A2)` con las dos aparece ·
`(A3)` es **calculada**: sin Medir, sin ✕ y sin círculo · `(A4)` el número es el de `_medFacVD`, la
cuenta que la app ya tiene.

**Control negativo.** `(B1)` al borrar una de las dos áreas con su ✕ el FAC desaparece.

⚠️ **Su A/B cae SÓLO por `(B1)`**, y es correcto: la TAREA 7 no cambió una línea de código, así que
lo único que el árbol viejo no puede hacer es borrar la fila — que depende de la ✕ de la TAREA 4.

---

## TC-1157 — TAREAS 9 y 12 · la letra chica y el aviso de la AD

**Condiciones.** `(A1)` con Área AI y con Área AD la oración de las aurículas sale · `(A2)` en las
dos fases del VD **no** · `(A3)` la frase de que «Medir no escribe nada» vale para las **cuatro** ·
`(B1)` elegir la AD en una A2C **avisa** en el momento (toast) y lo repite en el pie · `(B2)` y ahí
la oración de las aurículas no sale.

**Controles negativos.** `(C1)` con la **AI** en la misma A2C no avisa — la AI sí se ve ahí ·
`(C2)` con la vista declarada **A4C** la AD no avisa y la oración vuelve.

**A/B:** cae con el pie viejo completo en `vdd`/`vds` y con `toast=null | pie=null`.

---

## TC-1158 — TAREA 11 · la velocidad de aliasing

**Condiciones.** `(A1)` la fila no es armable · `(A2)` queda igual que el Radio de PISA y la Vena
contracta, que es el modelo · `(A3)` su destino salió de `_DOP_HERR` · `(B1)` en la pantalla cero
«Medir» y el número como botón · `(B2)` con valor aparece su ✕ y sigue sin Medir.

**Control negativo.** `(C1)` la **onda E**, que sí se mide, sigue siendo armable.

**A/B:** cae con `armable=true`, `herr=vel` y `Vmax aliasing—Medir`.

---

## TC-1159 — TAREA 10 · la tabla del Simpson

**Escena.** El Simpson medido con el gesto real (los dos contornos y sus dos confirmaciones), una
medida en el cajón 2D para comparar, y después **descartar** el visor y volver a abrirlo.

**Condiciones.** `(A1)` al reabrir, la frase dice que la tabla queda al cerrar el visor y que
«Limpiar» la borra · `(A2)` el botón «Limpiar» de ese panel sigue existiendo · `(B1)` tras
descartar, la tabla sigue en el campo del estudio · `(B2)` lo medido en el cajón 2D **no**
sobrevive.

**Denominador declarado.** Con la sesión viva el titular **no** sale, porque lo que se ve es la
tabla de la sesión: `_simpFilasTabla` cae a la persistida sólo sin sesiones vivas. Medirlo con la
sesión viva habría sido medir sobre el caso que no hace falta medir.

**A/B:** cae con `pie=Tabla guardada con el estudio. Indexado por la superficie corporal…`, o sea
el titular viejo **sin** la frase nueva.
