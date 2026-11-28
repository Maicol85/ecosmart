# Fichas de los casos TC-1085 a TC-1088 — lote 14 (2026-11-28)

Uno por tarea. Los cuatro caen contra el commit anterior **por condición y no por excepción**: cada
acceso a lo que la tanda estrena va por un resolvedor con guarda o está declarado como denominador,
que es la lección de TC-827.

---

## TC-1085 — TAREA 1: el flujo del Strain VI

**Escena.** Un cineloop sintético de **seis** cuadros, con una región 2D medible declarada. Nada
viene de un archivo del paciente.

| bloque | qué fija |
|---|---|
| (A1) (A2) (A3) | el cineloop abierto cuenta como elegido, el panel abre **directo en el trazado** y el selector de ventana está a la vista |
| (B1) (B2) (B3) | los tres botones nacen **neutros**; elegida una ventana, el acento queda en **una** |
| (C1) | «‹ Elegir otro cineloop» está en el paso de trazado |
| (D1) (D2) (D3) (D4) | el trazado guarda su cuadro; con **una** fase medida no se dibuja en otro cuadro; con **las dos** se dibujan juntas; `_medTrazoAqui` responde en sus cuatro casos |
| (E0) (E1) (E2) | denominador de dos ventanas y cuatro territorios; «Quitar» por ventana; quitar la A4C deja la A2C intacta y el SGL en dos territorios |
| (F0) (F1) | «Empezar de nuevo» reinicia **sólo** la ventana en curso |
| (G1) | «Rehacer este trazado» borra **sólo** lo pendiente |
| (H1) | desde la lista se vuelve sin elegir y sin perder lo confirmado |
| (I1) (I2) | la lista trae el cineloop real y **ningún** cuadro suelto, tabla ni fija — con el control de la fija **abierta** |

⚠️ **(D2) SE MIDE POR PÍXELES Y NO POR GEOMETRÍA**: se cuentan los píxeles con tinta del canvas de
medición. Un contorno que no se dibuja no mueve un solo punto de la estructura, así que comparar
listas de trazos no lo vería — es la lección de PANT-13.

---

## TC-1086 — TAREA 2: la calibración

**Escena.** Cinco imágenes sintéticas: una con una región **sin unidad física** (falta la escala y
calibrar a mano sirve), una **2D medible** (control negativo), una de **Doppler** con su eje de
velocidad, una de Doppler **sin** escala de velocidad y una 2D **sin** eje de tiempo.

| bloque | qué fija |
|---|---|
| (A1) (A2) | el aviso es hermano de la celda de «Etiqueta:» y va **después** de ella; es un `span` **sin ningún control** |
| (A3) (A4) | con la escala ausente se **ve**, en una línea corta, y **describe**: ni guía, ni folio, ni tabla, ni clase |
| (B1) (B2) (B3) | tocar la imagen pasa a Distancia en modo calibrar, anota a cuál volver, **no** consume el gesto como medición, y el aviso **sigue** a la vista |
| (C1) (C2) (C3) (C4) | calibrada la escala vuelve **sola** a la herramienta elegida, el aviso desaparece, la sesión de strain sigue viva y ahora **sí** traza |
| (D1) | con la escala descartada a mano el aviso **vuelve**, porque de verdad falta |
| (E1) (E2) | CONTROL: con la escala del archivo no hay aviso, no hay salto y se traza; y «Recalibrar» ahí no trae el aviso |
| (F1) | CONTROL: con el dedo **dentro** de un trazo Doppler no se manda a calibrar y queda el rechazo explicado |
| (G1) (G2) | CONTROL: sobre una imagen 2D la puerta **no** abre la calibración de velocidad; sobre un Doppler sin escala **sí** |
| (H1) | con el eje del tiempo ausente lo **dice** y no cambia de herramienta |

⚠️ **LA BÚSQUEDA DE LAS SIGLAS VA SENSIBLE A MAYÚSCULAS.** Con la bandera `i`, **«ESC» empareja
dentro de «escala» y de «escribí»**, y la condición daba un rojo falso sobre un texto que no nombra
ninguna guía.

---

## TC-1087 — TAREA 3: un solo «Guardar» y un solo «Limpiar»

**Escena.** Un cineloop 2D medible, con valores sembrados en **los dos** cajones por sus dueños
—`_dopEstado().ao` y `_d2Poner`— y `_bibGuardarJpeg` sustituido para registrar qué fichas se piden
sin escribir en disco.

| bloque | qué fija |
|---|---|
| (A1) | con el cajón vacío: **un** «Limpiar», **un** globo y **ningún** «Guardar» |
| (B0) (B1) (B2) | con los dos cajones cargados sigue habiendo **uno** de cada uno, y la lista nombra las estructuras de los dos |
| (C1) (C2) | un gesto deja **las dos** fichas, con el nombre de siempre y la meta del Doppler |
| (D1) (D2) (D3) | el globo es **uno**, declara qué se guarda y qué hace «Limpiar», **sin repetidos**, y **no se contradice** |
| (E1) (E2) (E3) | «Limpiar» pregunta nombrando lo que se borra, al cancelar no borra nada, y aceptando borra **los dos** |
| (F1) | con el Doppler escondido la fila la emite el 2D, y sigue habiendo **una** |

---

## TC-1088 — TAREA 4: menos texto en la columna

| bloque | qué fija |
|---|---|
| (A1) a (A6) | el Strain VI tiene su globo; los dos «Momento correcto» y la advertencia del orden **no** están en la columna y **sí** en el globo con sus mismas palabras; queda una línea de instrucción; `_STR_MOMENTO` **retirada** |
| (A7) | CONTROL: el **descargo de método** no se mudó y sigue junto al resultado |
| (B1) a (B4) | el LARS deja una línea, sus **tres** guías del ciclo están en el globo, el paso y la instrucción siguen a la vista, y el campo `guia` se retiró |
| (C1) (C2) (C3) | ídem el VD, con el CONTROL de que **«No incluyas el septo» NO se mudó** |
| (D1) | en la columna no hay nombre de guía, folio, tabla ni clase |

⚠️ **(A7) NECESITA UN PAR CONFIRMADO**: el descargo se emite junto al **resultado**, así que sin
trazar las dos fases la condición mediría un panel que no publica ninguno — un denominador vacío.
