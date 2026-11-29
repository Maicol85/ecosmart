# Fichas de los casos del LOTE 17 — TC-1097 a TC-1101

Archivo propio porque **`tests-punteros-tandas.md` está en 36,4 KB**, o sea **por encima** del
techo de ~35 KB que `CLAUDE.md` fija, y `tests-fichas.md` en 34,6: agregarle un puntero a un
archivo que ya cruzó el techo es exactamente lo que esa regla viene a evitar. El enlace a estas
fichas vive en la tabla de `ecosmart/CLAUDE.md`, que es donde se busca.

Los cinco **caen 0/5 contra `c7a87a2`** con el mismo archivo de casos y sólo el `index.html`
distinto, y **ninguno por excepción**: todo acceso va por una guarda y los diagnósticos nombran
condiciones o el denominador declarado.

---

## TC-1097 — TAREA 1a: el trazado guarda su cuadro y el pintor lo filtra

**Escena.** Dos cineloops (`A4C-fix`, `A2C-fix`) de ocho cuadros, región 2D isotrópica. Se traza
el par de la primera ventana con el ratón, se cambia de imagen con `cineLoop(1)` —que dispara el
`MutationObserver` de `#cine-cual`, o sea el camino real— y se traza la segunda.

| bloque | qué fija |
|---|---|
| (A1) | **DENOMINADOR**: el contorno confirmado **sí** se dibuja sobre su propia imagen (tinta > 500) |
| (A2) | cada trazado guarda su `loop` y su `cuadro` |
| (B1) | al cambiar de imagen **no** se dibuja (tinta 0) |
| (B2) | y el dueño único lo dice: `_medTrazoAqui(P.d) === false` |
| (B3) | **los resultados no se movieron**: esconder un dibujo no cambia un cálculo |
| (C1) | la ventana de **esta** imagen sí se dibuja |
| (C2) | la tabla publica las dos ventanas y el biplano |
| (C3) | y volviendo, el contorno de la segunda tampoco se dibuja — el arreglo es **simétrico** |
| (D1) | la leyenda ya no promete que se siguen dibujando en cualquier imagen |

**Cae contra la base** por (A2), (B1) y (B2).

---

## TC-1098 — TAREA 1b y 1c: el dueño único de la ranura, y no pisar una fase hecha

**Escena.** El A2C completo en su ranura; el A4C declarado en la otra, en el segundo cineloop, con
**sólo su diástole**; y después el gesto que lo rompía: volver a mirar el A2C con el botón de
ventana del panel.

| bloque | qué fija |
|---|---|
| (B1) | **DENOMINADOR**: el par del A2C quedó completo |
| (C1) (C2) | **DENOMINADOR**: el A4C con la diástole y sin la sístole, y la fase en `'s'` |
| (D1) | el puntero quedó en la ranura **del A2C**, cualquiera sea su número |
| (D2) | y **la fase se recalculó** para esa ranura: con el par completo, no es la sístole |
| (E1) | la sístole del A2C quedó **intacta** |
| (E2) | y el A2C conserva su FEVI: la medición no se corrompió |
| (E3) | la app lo **explica** en vez de no hacer nada |
| (E4) | y la otra ventana no se tocó |
| (F1) (F2) (F3) | «Rehacer» **sí** reemplaza, y sin tocar la otra fase |
| (G1) (G2) | el dueño único, probado **directo** con los dos estados de ranura |

⚠️ **SE MIDE POR VENTANA Y NO POR ÍNDICE DE RANURA**, y la primera versión de este caso lo hacía
al revés y **se contaminaba a sí misma**: el bloque que probaba `_simpIrARanura` directo estaba
**arriba**, movía el puntero, y el A2C terminaba declarado en la ranura 1 mientras las condiciones
medían la 0 —vacía—. Hoy el helper `dk(k)` busca la ranura por `nombres.indexOf(k)` y el bloque
(G) va **al final**.

**Cae contra la base** por su denominador declarado: `_simpIrARanura` no existe allá.

---

## TC-1099 — TAREA 2: el Simpson en el panel de la derecha

| bloque | qué fija |
|---|---|
| (A1) (A2) | la tabla y el resultado viven en `cine-der-slot` |
| (A3) | con la clase que les da el ancho de la columna |
| (B1) (B2) | **dos** botones de ventana, los dos en `cine-med-barra` |
| (B3) | **cero** quedan en el panel de abajo |
| (B4) | el orden es **ventana → pasos → Listo** |
| (B5) | los dos se tocan en **44 px** |
| (C1) | el oyente **delegado** funciona: el clic mueve la ventana |
| (D1) (D2) | la tabla se arma en ese panel, con su parcial y sin él |
| (D3) | los cuatro botones del pedido, debajo de la tabla |
| (D4) | y la tabla **antes** que los botones |
| (D5) | con el globo de notas de método adentro |
| (E1) | el ancla de los calculados no se rompió |
| (F1) (F2) | «Nuevo estudio» lo deja **escondido y vacío** |

**Cae contra la base** por (A1), (A2) y (A3).

---

## TC-1100 — TAREA 3: la PARADA, con el inventario que la dispara

| bloque | qué fija |
|---|---|
| (A1) | los cuatro campos del VI existen y son **genéricos** |
| (A2) | `fevi_met` ofrece «Simpson biplano» y **ninguna** opción monoplanar |
| (A3) | **ningún** control del formulario nombra una ventana apical |
| (B1) | ninguna clave del Simpson tiene campo emparejado |
| (B2) | y el círculo se declara **inexistente** para ellas |
| (C1) | **DENOMINADOR**: la tabla tiene su fila monoplanar |
| (C2) | la tabla del Simpson no dibuja **ningún** círculo |
| (C3) | y el aviso sigue diciendo que un monoplanar no se integra |
| (C4) | **medir no escribió** la FEVI del informe |

**Es el caso de una PARADA**, así que sus condiciones afirman que el círculo **no** está y que el
aviso **sigue**. Las mutaciones que lo matan son **controles negativos**, aplicados de más.

---

## TC-1101 — TAREA 4: el volumen de la aurícula izquierda

| bloque | qué fija |
|---|---|
| (A1) | la herramienta registrada **entre** `area` y `simpson` |
| (A2) | y su botón sale entre los otros dos en la barra |
| (A3) | elegirlo enciende la herramienta y crea su almacén |
| (A4) | el almacén se indexa **por ventana**: sin `fase` y sin `vista` |
| (B1) | una ventana da **una** fila, monoplanar y **parcial** |
| (B2) | el biplano todavía no existe |
| (B3) | la tabla vive en la ranura de la columna |
| (B4) | **cero** círculos: el monoplanar no tiene campo propio |
| (C1) (C2) | **DENOMINADOR** y el filtro por imagen |
| (C3) (C4) | con las dos, tres filas y el biplano, ninguna parcial |
| (C5a) | **DENOMINADOR**: los ejes largos de las dos ventanas son **DISTINTOS** |
| (C5) | el biplano usa el **eje más largo** y los dos diámetros |
| (C5b) | y **no** el de la primera ventana, que acá daría otro número |
| (C6) | cada contorno guarda su cineloop y su cuadro, y son **distintos** |
| (D1) (D2) | **un** solo círculo, el del biplano, y su campo es `ai_vol` |
| (D3) | **DENOMINADOR**: medir no escribió nada en la app |
| (D4) (D5) | tocarlo carga, y tocarlo otra vez **borra** |
| (E1) | la clasificación es la de `aiVolClasificar`, sobre el **indexado** |
| (F1) a (F4) | el globo, sus frases y **sin folio** |
| (F5) | y la guía **no** se nombra en la pantalla |
| (G1) | «Rehacer» una ventana deja la otra intacta |
| (H1) | la tabla no agrega **ningún** control con id |
| (H2) (H3) | el censo no se movió y «Nuevo estudio» la deja vacía |

**Cae contra la base** por su denominador declarado: el módulo no existe allá.

⚠️ **(C5a) Y (C5b) NACIERON DE UNA MUTACIÓN QUE SOBREVIVIÓ, Y LA ESCENA HUBO QUE CAMBIARLA.** La
primera versión trazaba las dos ventanas con el **mismo alto**, así que la mutación que le hace
tomar al biplano el eje de la **primera** ventana en vez del **más largo** era **equivalente**
—`Math.max(L, L) === L`— y pasaba en verde sobre un arreglo que no estaba probado. Hoy el A4C mide
**130** de alto y el A2C **160**, con el A4C **más corto a propósito** porque `_aivVolBi` lo toma
como su primera ventana: así el número que da el eje de la primera **difiere** del que da el más
largo, y (C5b) lo exige. **La lección: un `Math.max` sobre dos valores iguales no prueba que sea un
`Math.max`.**
