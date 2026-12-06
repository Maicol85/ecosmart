# Fichas de los casos del LOTE 24 — TC-1134 a TC-1136

Los tres caen **0/3** contra `8dc59fc` con el mismo archivo de casos y sólo el `index.html`
distinto. Cada uno declara su denominador y su control negativo.

---

## TC-1134 · el tacho de la biblioteca

**Qué fija.** Que el control que **elimina** una imagen de la biblioteca sea un **tacho
alcanzable**, que tocarlo abra el cartel y **no** el visor, que la pastilla y el tacho no se
solapen a ningún ancho de celda, y que la ✕ de la grilla del PDF sea chica, no roja y sólo saque
del PDF sin preguntar.

| bloque | qué mide |
|---|---|
| (0a) | **DENOMINADOR**: ocho celdas, el tacho con su `title` y su glifo 🗑, la pastilla en «✓ PDF» |
| (0b) | **DENOMINADOR**: la barra del selector de calidad **sigue** superponiéndose al tacho — es lo que hace que este caso pueda fallar |
| (A1) | el toque en el centro del tacho lo recibe **el tacho**, y no la barra ni la pastilla |
| (A2) | y lo que lo sostiene es su `z-index` |
| (B1) | tocar ahí **pregunta**, y con «cancelar» no borra nada |
| (B2) | y **no abre el visor** — el defecto que el médico reportó |
| (C1) | a 90, 120 y 180 px de celda: **cero** solapes y el tacho alcanzable en las ocho |
| (D1) | la de arriba sigue siendo una ✕, es chica, su fondo **no** es el rojo del tacho y su título dice que sólo la saca del PDF |
| (D2) | tocarla saca **una** del PDF, deja las ocho en la biblioteca y **no** pregunta |
| (E1) | **CONTROL NEGATIVO**: tocar la **imagen** de la celda **sí** abre el visor |

⚠️ **Siembra por el nombre pelado** (`imgSlots`, un `let` de nivel de script) y hace
`scrollIntoView` antes de cada `elementFromPoint`: sin eso la celda queda bajo el pliegue y
devuelve `null`, que se lee igual que «el control no está».

---

## TC-1135 · los dos botones «Visor abierto» y la ✕ que descarta

| bloque | qué mide |
|---|---|
| (A1) | **DENOMINADOR**: «Cerrar» **oculta** y conserva la sesión — por lo que hacía falta un descarte accesible |
| (B1) | en la pestaña del informe el renglón no está a la vista y manda el flotante |
| (B2) | con el renglón **a la vista** el flotante **no** se muestra: nunca los dos a la vez |
| (B3) | y si el renglón se va de la pantalla el flotante **vuelve**, por el oyente de desplazamiento |
| (C1) | el renglón trae su ✕ con el nombre accesible «Cerrar visor» |
| (C2) | el flotante trae la suya, pegada a su izquierda y **sin solaparlo ni un píxel** |
| (D1) | con mediciones hechas, la ✕ **pregunta** con un cartel propio que dice que se descartan |
| (D2) | y con «cancelar» no descarta nada |
| (E1) | con «sí» **descarta**: se sueltan los píxeles y no queda ningún botón |
| (F1) | **CONTROL NEGATIVO**: sin nada medido la ✕ **no pregunta** y descarta directo |

⚠️ **Trae el renglón a la pantalla antes de medir**: la ventana del arnés mide **756×469** y el
renglón cae bajo el pliegue. Es la lección de TC-244.

---

## TC-1136 · el cine que llegó con un cuadro

| bloque | qué mide |
|---|---|
| DENOM | la lista trae un cine de **un** cuadro, una **fija** normal y un cine de **tres** |
| (A1) | la regla se activa con el cine de un cuadro |
| (A2) | **CONTROL NEGATIVO**: una fija normal con un cuadro **no** activa nada |
| (A3) | **CONTROL NEGATIVO**: un cine de tres cuadros tampoco |
| (A4) | **CONTROL NEGATIVO**: el otro cartel —el del cine que no se reproduce— no se activa acá |
| (B1) a (B5) | abrirlo saca el cartel, con el título, el texto **palabra por palabra**, **sin** botón de convertir y **sin** abrir un visor con un cuadro quieto |
| (C1) | una sola celda queda marcada y su **pie** lo dice |
| (C2) | y **no** bloquea la vista previa: ese cuadro se ve |
| (D1) (D2) | con un puente **1.4.0** la regla no se activa y abrirlo no saca ningún cartel nuevo |

⚠️ **No llama a `clnkAvisoCuerpo()` para medir**: esa función hace `cu.textContent = ''` cada vez
que se la llama, así que medir con ella **borra** la tira que se quiere medir. Se lee el nodo
`clnkav-cuerpo` directo.
