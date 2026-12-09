# Lote 28 — las tablas del visor, parejas entre herramientas

Armado sobre el cierre del lote 28. **No guarda números de línea a propósito**: la línea cambia
en cada edición, el nombre de la función no.

Cubre: la regla de visibilidad de los dos cajones, el colapso de la VCI en su tabla, la fila
única de la herramienta Área, el auto-armado de los grupos de una sola fila, la ✕ única, el FAC
del VD, la letra chica de las aurículas, el aviso de la AD en una A2C, la velocidad de aliasing y
la frase de la tabla del Simpson.

---

## 1 · Cada tabla vive sólo en su botón (TAREA 2)

**La pregunta es UNA y es la del botón.** Dos dueños, uno por cajón:

| cajón | nodo | se ve cuando | lo decide |
|---|---|---|---|
| Doppler | `#dop-cajon` | el grupo «Doppler / M» está abierto en **alguna** vista | `_dopVisible` → `_dopGrupoAbiertoEnAlguna` |
| 2D (distancias) | `#d2-cajon` | la herramienta **Distancia** está activa en **alguna** vista | `_d2Visible` → `_d2HerrEnAlguna` |

⚠️ **«ALGUNA VISTA» Y NO «LA ACTIVA»**, que es de antes de este lote y no se tocó: `_medHerr` y
`_medGrupo` resuelven contra `_V`, que fuera de un manejador envuelto en `_vBind` es **siempre**
`_vistaA`. Con la A en Distancia y la B en Área, el cajón 2D **se ve** — y lo mide TC-1151 (D1).

⚠️ **LÁPIDA DE P13 (1g).** Las dos funciones tenían un respaldo **por VALORES**
(`_dopHayValores()` / `_d2HayValores()`), puesto el 22/11 con esta orden: «la tabla de medidas
queda fija junto a su visor: no se esconde mientras se mide». La orden del 08/12 es la contraria.
Lo que ese respaldo producía, medido antes de tocar (`scripts/_probe_l28_t2_cuerpo.js`):

- `Distancia → VCI` dejaba a la vista las **ocho filas de la tricúspide**, porque `tri.vciDiam` es
  un **alias** de `vci_diam` y medir el diámetro de la cava ponía `_dopHayValores()` en verdadero;
- `Área`, `Volumen AI` y `Simpson` dejaban pegada la **tabla de Aorta** (siete filas) o la de VCI;
- `Velocidad → Pulmonar` traía abajo la fila **«VCI»** del cajón 2D.

**ESCONDER NO ES LIMPIAR**: `_dop` y `_d2` son estado de módulo, así que al volver al botón la
tabla reaparece con sus datos. Lo mide TC-1151 (C1) y (C1b).

**Consecuencia declarada (L28-b):** la fila única «Guardar en biblioteca» / «Limpiar» vive DENTRO
de uno de los dos cajones, así que con Área, Volumen AI, Simpson o Deformación ya no se ve.

---

## 2 · El colapso de la VCI, en la tabla de la VCI (TAREA 3)

**Tres dueños y un solo lugar:**

| pieza | dueño | dónde vive |
|---|---|---|
| el VALOR | `_dopVciCol()` / `_dopVciColPoner(v)` | el campo `vci_col` del informe (desde el lote 26) |
| el MARCADO | `_dopVciColHTML()` | al lado del dueño del valor, **no** dentro del pintor de un cajón |
| el GESTO | `_dopVciColClic(v)` | lo llama el oyente delegado de `_d2Observar` |

Se pinta **sólo** con `_d2Estado().modo === 'vci'`, o sea en `Distancia → VCI`, al lado del
diámetro. **La marca conserva su nombre `data-dop-vcicol`** aunque hoy viva en el cajón 2D: los
dueños del dato se llaman `_dopVciCol*` y renombrarla obligaría a adaptar tres casos maduros para
cero ganancia.

⚠️ **`data-dop-vcicol` SALIÓ de la lista del oyente del cajón Doppler, con su lápida.** Dejar la
rama ahí sería un manejador para un botón que ese contenedor ya no contiene — lo que `data-dop-pvc`
dejó declarado al retirarse en el lote 25.

**Lo que queda en la tabla de la tricúspide:** el resultado —`PmAD (VCI)` y `PSAP (PmAD X)`— y una
**nota** de una línea: «PmAD estimada con colapso de la VCI < 50 %. Se elige en Distancia → VCI,
junto al diámetro», o «Falta el colapso de la VCI para estimar la PmAD» cuando no hay. ⚠️ **La
nota NO va en el rótulo de la fila**: «PmAD (VCI)» lo leen tres casos maduros por su texto exacto,
y la celda del nombre es el 46 % de una tabla de 380 px.

**Medido:** cero botones en las CUATRO herramientas del grupo Doppler —Velocidad, VTI, Tiempo y
FC—, dos en `Distancia → VCI`, cero en `Distancia → Aorta`; el clic escribe `vci_col` y el informe
recalcula PmAD 8 y PSAP 57 (VCI 20 mm, <50, gradiente 49); y tocar la misma opción otra vez lo
quita de los dos lados.

---

## 3 · La fila única de la herramienta Área (TAREA 4)

Las cuatro filas —`_MED_EST_AREA`: AI, AD, VD diást., VD sist.— pasan a tener **campo propio**:

```
[nom, valor, 'cm²', 'area.<m>', false, null, 0, 'medida', null, 'area.<m>', null, true]
   f0    f1     f2        f3       f4    f5  f6     f7      f8       f9      f10   f11
```

- **`f[3] = 'area.<m>'`** → de ahí salen el **número que se toca** (`data-areas-corr`) y la **✕**
  (`data-areas-borrar`), que `_medTablaHTML` dibuja a partir de ese campo.
- **`f[4] = false`** → **no llevan «Medir»**: el gesto queda armado al tocar la estructura
  (TAREA 5), así que un «Medir» ahí repetiría una decisión ya tomada. Conservan su etiqueta
  «medida» en la celda de acciones, que es la que MEDIR-3 les puso para no llamarlas «calculada».
- **`f[11] = true` — NUEVO: «esta fila no se puede cebar desde la app».** Sin él, una fila con
  campo y **sin valor** caería en `solo-app`, que es **VERDE** y cuyo toque **BORRA** el campo del
  informe: el médico vería un verde al lado de un guion y el primer toque le sacaría el área. Es
  la guarda que el lote 22 escribió para `f[9]`, ahora para una fila que **sí** tiene `f[3]`.

**La fila aparece al TOCAR su botón**, sin esperar a medir:
`if (v2 == null && _medAreaEst !== S.m) return;`. ⚠️ **Esto NO repone la tabla vacía que el lote
25 sacó**, y la diferencia es el denominador: ese lote quitaba las **cuatro** con un guion cada
una; lo que entra hoy es **UNA**, la de la estructura elegida. Las que ya tienen valor siguen
saliendo siempre.

**Los dueños del gesto de una fila de Área** (al lado de `medAreaEstructura`):

| función | qué hace |
|---|---|
| `medAreaCorregir(campo)` | pide el valor con `pedirProp` —el cuadro propio, nunca un `prompt` nativo— con la banda de `_labRango` en el texto |
| `_medAreaCorregirAplicar(m, txt, b)` | valida y empuja `{pts: [], cm2, est, manual:true}` a `_medAreas` |
| `medAreaBorrarFila(campo)` | la ✕: **pregunta** con `preguntaProp` y después llama al borrado |
| `_medAreaBorrarEst(m, callado)` | el borrado en sí, sin preguntar: lo usan la ✕ y la escritura a mano |

⚠️ **`pts` va como lista VACÍA y no como `null`**: el pintor hace `if (!a.pts.length) return;`, así
que con `null` tiraría un `TypeError` en medio del dibujo de la imagen. Con la lista vacía no se
dibuja ningún contorno, que es lo correcto — ese número no tiene uno.

⚠️ **LA BANDA NO ES NUEVA**: sale de `_labRango`, el dueño que la app ya usa para esos cuatro
campos (`ai_area` y `ad_area` 3-60 cm², `vd_area_d` 3-60, `vd_area_s` 1-50).

⚠️ **LA ✕ DE ÁREA PREGUNTA y las de los dos cajones no.** No es una incoherencia: acá lo que se va
puede ser un **contorno** trazado a mano, que es irreversible, y es la misma decisión que el lote
25 tomó para el volumen de la AI. En los cajones se borra un número.

**Y nada escribe el informe**: el valor a mano entra en `_medAreas`, la misma lista del contorno
trazado, con su círculo **ROJO**. El único camino al informe sigue siendo el círculo, con su
pregunta — la PARADA del lote 17 y el **L22-l**.

**El cableado** va donde se cablean los controles del VTI, en `_medEstado`: `data-areas-corr` y
`data-areas-borrar` con `_on`, atados a SU vista. El panel guía se reescribe entero en cada
repintado, así que un oyente puesto sobre el botón se va con el nodo viejo.

---

## 4 · El auto-armado de un grupo de una sola fila (TAREA 5)

`_d2UnicaFilaDe(m)` → la clave de su única fila, o `null`. **La lista NO se escribe a mano**: sale
de `_D2_FILAS_DE`, el mismo dueño que arma las filas, así que un grupo que gane una segunda fila
deja de auto-armarse solo y uno que quede en una se auto-arma sin que nadie lo agregue a una
lista. Hoy son dos: `vci` → `vci.vci` y `ai` → `ai.dap`.

`d2Modo(m)` pone `E.destino = _d2UnicaFilaDe(E.modo)` (y `null` al cerrar el grupo).

⚠️ **SE ESCRIBE `E.destino` DIRECTO Y NO SE LLAMA A `d2Armar`**: esa función lleva la guía de
calibración (`_medArmarEnCajon`), y abrir ese cartel cada vez que el médico toca una estructura
sería un diálogo en medio de un gesto de selección. El «Medir» de los grupos de varias filas la
conserva.

**El aviso se mantiene** —`Midiendo para …` depende de `E.destino` y no de por dónde se armó— y la
herramienta **Área gana el suyo**: «Midiendo para Área de AI — el próximo contorno cae ahí», con
las mismas palabras que los dos cajones.

---

## 5 · Una sola ✕ (TAREA 6) y el FAC del VD (TAREA 7)

El control que borra una ventana del **volumen de la AI** era un tacho `🗑` rojo con otra clase;
hoy es una **✕** con `class="btn btn-ghost med-fbot"` y el mismo relleno y cuerpo de letra que las
otras dos tablas. **Conserva su pregunta**: lo que se va es un contorno. Los `🗑️` que quedan en el
archivo son botones **rotulados de otra acción** y están enumerados en **L28-d**.

El **FAC del VD** ya cumplía lo pedido y no cambió una línea: `_medFacVD(areaD, areaS)` devuelve
`null` sin una de las dos, así que la fila no se dibuja; sale con `f[7] = 'calculada'` y sin
`f[9]`, o sea sin Medir, sin ✕ y sin círculo. **No publica ningún corte clínico**, por pedido: la
app ya publica el suyo en la pestaña VD, con su banda y su cita.

---

## 6 · La letra chica de las aurículas (TAREA 9) y el aviso de la AD (TAREA 12)

El pie de la herramienta Área tiene tres piezas y cada una su condición:

| texto | sale cuando |
|---|---|
| recuadro ámbar «Esta vista está declarada **A2C**: la aurícula derecha no se ve…» | `_medAreaEst === 'ad'` **y** `_medVentDeVista() === 'a2c'` |
| «Las dos aurículas se miden en la misma imagen, en A4C. » | `_medAreaEst` es `'ai'` o `'ad'` **y** la ventana **no** es `'a2c'` |
| «Medir no escribe nada en el informe: el círculo de cada fila es el que lo carga.» | **siempre** |

El aviso de la AD tiene **dos superficies y una sola condición**: un **toast** en
`medAreaEstructura` —el momento del gesto, que es lo que la palabra «avisar» pide— y el recuadro
del pie, que lo repite mientras la estructura siga elegida. **Sale sólo con la AD**: la AI sí se ve
en una apical de dos cámaras. **FALLA HACIA EL SILENCIO**: con la ventana sin declarar,
`_medVentDeVista` no devuelve `'a2c'` y no se dibuja nada. Cierra **L27-h**.

---

## 7 · La velocidad de aliasing (TAREA 11)

`mit.vmaxAlias` pasa a `armable: false` y **sale de `_DOP_HERR`**, con su lápida. La velocidad de
Nyquist es un entero que el ecógrafo publica en la escala de color: marcar un pico del trazo
espectral habría dado un número plausible y de otra cosa. Queda como el **Radio de PISA** y la
**Vena contracta** —el número se toca y tiene su ✕— que es el modelo que la orden nombra. **No se
toca** su banda, su destino (`pisa_val`) ni sus cero decimales.

---

## 8 · La tabla del Simpson dice que vive con el estudio (TAREA 10)

**El mecanismo no se tocó.** Lo que entró es una oración en el pie de `_simpTablaHTML`:
«**Tabla guardada con el estudio:** queda al cerrar el visor y se reabre con el estudio.
«Limpiar» la borra.»

Sale con `guardada && soloPfx == null`, o sea en la tabla **integrada** y sólo cuando lo que se ve
es la persistida. `_simpFilasTabla` cae a esa tabla **sólo si no hay sesiones vivas**, que es por
lo que el titular aparece al reabrir y no mientras se mide — y eso es lo que mide el denominador
de TC-1159.

**Por qué persiste:** no es estado del visor. Vive en el campo `simpson_manual` del **estudio**,
que `_simpPersistir` escribe —y no pisa lo guardado si no hay mediciones— y `_simpGuardado` lee.
Todo lo demás del visor es estado de módulo atado a la **imagen**. Ver **L28-e**.

---

## Los casos

| caso | qué fija |
|---|---|
| TC-1151 | TAREA 2 — la matriz herramienta × estructura × vista, con la VCI medida por el gesto real |
| TC-1152 | TAREA 3 — el colapso en su tabla, cero en las cuatro herramientas del grupo Doppler |
| TC-1153 | TAREA 4 — la fila que aparece, el círculo que no, la escritura a mano y la ✕ que pregunta |
| TC-1154 | TAREA 5 — el auto-armado, con Aorta y VI como control |
| TC-1155 | TAREA 6 — la ✕ del volumen de la AI y el barrido de tachos |
| TC-1156 | TAREA 7 — el FAC calculado, con las dos áreas y su control |
| TC-1157 | TAREAS 9 y 12 — la letra chica y el aviso de la AD |
| TC-1158 | TAREA 11 — la fila de aliasing sin «Medir» |
| TC-1159 | TAREA 10 — la frase del Simpson y por qué su tabla sobrevive |

**Adaptados y no aflojados — TRECE en total.** Cuatro por el colapso mudado (TAREA 3): TC-250,
TC-1140, TC-1145 y TC-1148; TC-1140 además necesitó el gesto de abrir el grupo Doppler, que es un
hallazgo de la TAREA 2. Y **nueve que destapó la suite completa**, con su motivo en **L28-k**:
TC-1023, TC-887 y TC-1141 (la revancha de P13-1g), TC-1121 y TC-908 (defectos **de los casos**
que el cambio destapó), TC-1122 y TC-891 (las filas de Área con campo propio) y TC-1151 y TC-1154
(míos, por la trampa del toggle).

⚠️ **TC-1144 NO se adaptó**, y es la prueba de que el ajuste del médico del 08/12 es el correcto:
con la fila vacía desapareciendo de la otra vista en cuanto alguna tiene valor, su condición (D1)
—la del lote 26— **vuelve a pasar tal como estaba escrita**.

**Y dos condiciones nuevas cierran los dos huecos que destaparon las mutaciones** (**L28-l**):
TC-1151 **(D1b)**, la escena inversa con la A en Área y la B en Distancia, y TC-1156 **(A5)**, que
llama a `_medFacVD` directo con `null`, `undefined` y la cadena vacía por los dos lados.

---

## ⚠️ LOTE 30 (2026-12-09) — LA REGLA DE «CADA TABLA EN SU BOTÓN» NO SE TOCÓ, Y LA TABLA CALCULADOS NO LA SIGUE

`_dopVisible` y `_d2Visible` quedan **idénticos**: la pregunta sigue siendo la del botón.

Lo que el lote 30 agrega vive en el **otro** nodo, `#cine-calc`, que es la tabla CALCULADOS de
debajo de la imagen — y ésa **no** se gobierna por botón de herramienta sino por la **válvula
abierta** y por tener datos que la completen (`_dopRender` la pinta antes de su `return`
temprano, para que la mini tabla de FC se vea también sin ninguna válvula). Las cuatro válvulas
pasan a tener la suya; el detalle está en `docs/mapa/l30-tricuspide-calculados.md` § 3.

⚠️ **Y EL `f[6]` DE UNA FILA SIGUE SIN LECTOR EN PANTALLA PERO NO EN EL CANVAS**, que es lo que
obligó a emitir las dos presiones pulmonares con `Rc` y no con `Lc`: la imagen que se guarda en la
biblioteca reparte por columna y su alto sale de la más larga. Con `Lc` la pulmonar quedaba en
ocho filas contra tres y **el denominador de TC-262 —`der > izq > 0`— salía rojo sobre un producto
correcto**. Ver su § 3.
