# Fichas de TC-1240 a TC-1244 — lote 49 (2026-12-23)

Cinco casos: dos de la **PARTE A** («Imprimir» imprime de verdad) y tres de la **PARTE B** (las
imágenes sin paciente, en un solo lugar). Mapa de la tanda:
`docs/mapa/l49-imprimir-sinpaciente.md`.

Los cinco **caen contra la línea base por condición medida**, no por su guarda: TC-1240 por 7,
TC-1241 por 7, TC-1242 por 4, TC-1243 por 6 y TC-1244 por 7.

---

## TC-1240 — «Imprimir» manda el documento al diálogo y NO baja un PDF

**Qué fija.** Que el botón imprima, con el mismo papel y sin datos del paciente en el nombre.

| bloque | qué mide |
|---|---|
| (A1) | el botón «🖨️ Imprimir» existe y está a la vista |
| (A2) | el estado dice «Abriendo el diálogo de impresión…» o ya «Se abrió…» |
| (A3) | queda un `iframe[data-doc-imp]` **oculto** con una URL `blob:` |
| (A4) | **no se bajó ningún archivo**: `doc.save` cero veces |
| (A4b) | **la impresión se llamó de verdad**, contada en el `contentWindow` del iframe |
| (A5) | `window.print` de la página **no** se tocó |
| (A6) | el papel es el de `docOpsAPdf`: mismas hojas que «Descargar» |
| (A7) | el título del PDF sale del **título del documento**, sin nombre ni documento del paciente |
| (A8) | la hoja queda dada por entregada |
| (A9) | **«Descargar» sigue bajando** el PDF directo |
| (A10) | cerrar la hoja suelta el iframe y revoca el blob |
| (B1-B2) | lo mismo **sin paciente**: imprime igual y la fecha sigue en blanco (lote 47) |
| (C1) | las hojas y las operaciones: constancia **1/11**, cve **3/148**, ete **3/196**, burbujas **3/150** |
| (C2) | **no** usa `autoPrint()` y sí el `contentWindow` del iframe |
| (C3) | el reloj de 8 s y `docImpCartel` existen en la fuente |

⚠️ **(A2) acepta las DOS frases a propósito.** El iframe puede cargar en menos de 260 ms, así que
exigir «Abriendo…» ponía el caso rojo sobre un árbol correcto.

⚠️ **(A4b) NO lee el texto del estado**, y por eso existe: sacar `w.print()` deja el estado diciendo
«Se abrió el diálogo» igual. La llamada se cuenta definiendo un `contentWindow` falso sobre el nodo
`[data-doc-imp]` desde un `MutationObserver` —microtarea, o sea **antes** del evento de carga—.
Sin esa condición, la mutación **M02** sobrevivía.

---

## TC-1241 — cuando el diálogo NO se puede abrir, lo dice y ofrece bajar el PDF

**Qué fija.** La salida: el documento nunca queda inalcanzable.

| bloque | qué mide |
|---|---|
| (A1) | DENOMINADOR: no hay cartel de salida antes de forzar nada |
| (A2) | DENOMINADOR: con la hoja editada, `docSinEntregar()` dice que **falta** entregarla |
| (B1) | con `doc.output` tirando, **no hay excepción**: el botón no se rompe |
| (B2) | sale el cartel y **dice** que no se pudo abrir |
| (B3) | y ofrece **«⬇️ Descargar el PDF»** |
| (B4) | no queda iframe y no se bajó nada por ese camino |
| (B5) | la hoja **NO** queda dada por entregada |
| (B6) | el botón del cartel **baja el documento de verdad** |
| (B7) | el cartel se va solo al repintarse el estado |
| (C1-C3) | `docImprimirConfirma()` existe, da `true` en Chrome, y decide **por el motor** (`vendor` / `Apple` en la fuente) |

⚠️ **(A2) es el denominador que faltaba.** `docSinEntregar()` exige `st.editado`, así que sobre una
hoja intacta es `false` **en los dos árboles** y (B5) pasaba sin medir nada. El caso edita un
párrafo `p.doc-p[contenteditable]` antes, que es la misma receta de TC-797.

---

## TC-1242 — la pantalla Imágenes del estudio no muestra imágenes sin paciente

| bloque | qué mide |
|---|---|
| (A1) | DENOMINADOR: se sembraron dos envíos ficticios en la bandeja |
| (B1) | `#clnkb-sec` **no está** |
| (B2) | `imgSlots` del estudio abierto **no cambió** |
| (B3) | ninguna de las imágenes sembradas se dibuja en esa pantalla |
| (C1) | **después de «Nuevo estudio» sigue limpia** |
| (C2) | y las imágenes sembradas **no se borraron**: siguen en la biblioteca |
| (D1) | `#img-desde-guardadas` y `imgDesdeGuardadas` siguen ahí |
| (D2) | los dos pintores retirados devuelven **0** sin romper a sus quince llamadores |

⚠️ **El caso toca el BOTÓN de la pestaña, no `showTab`.** `showTab` hace
`event.target.classList.add('active')` sobre el `window.event` global: llamarla justo después de un
callback de IndexedDB la deja leyendo el evento del `IDBRequest`, cuyo `target.classList` es
`undefined`, y el caso muere con un `TypeError` **dentro de la app**. Es una fragilidad
preexistente de `showTab` que sólo muerde a quien la llama por código.
⚠️ **Y no hay `.tab-btn` para «guardados»**: el caso cae en `#floatBtnGuardados`.

---

## TC-1243 — un solo grupo arriba de todo, y el panel al costado

| bloque | qué mide |
|---|---|
| (A1) | DENOMINADOR: la galería se pintó y hay **más de un grupo** |
| (A2) | hay **UN** grupo «Sin paciente asignado» y está **primero** |
| (A3) | nace **abierto** |
| (A4) | las **cinco** de los **dos** envíos, mezcladas en el mismo grupo |
| (A5) | numeradas **1,2,3,4,5** en continuidad |
| (A6) | el pie las sigue contando **aparte** («5 sin estudio») |
| (B1) | `#ig-bandeja` **no está** |
| (B2) | cero botones «Borrar» / «Asignar» **por tanda** |
| (B3) | ni la barra «Elegir archivos / Todas / Ninguna» |
| (B4) | el panel sí tiene el suyo: «Elegir imágenes» |
| (B5) | DENOMINADOR: con el modo prendido, una imagen sin paciente **se puede elegir** |
| (B6) | el panel ofrece **eliminar** lo elegido |
| (B7) | y **asignarlo** a un estudio: los dos botones que bajaron de cada fila |
| (C1) | el panel empieza a la **misma altura** que la grilla y a su derecha |

⚠️ **(A1) SIEMBRA UN ESTUDIO FICTICIO CON UNA IMAGEN, y es lo que hace medible «arriba de todo».**
Sin otro grupo en la lista, el grupo sin paciente queda primero haga lo que haga el reordenamiento:
medido, la mutación que lo manda al final **sobrevivía**. El estudio se borra en el `finally`.
⚠️ **(B3) excluye los botones `[data-ig-imgf]`** —el filtro «Mostrar», que se llama «Todas»,
«Imágenes», «Videos» y «De interés» y es de esa pantalla desde antes—: la primera versión los
contaba y salía roja sobre un árbol correcto.
⚠️ **El `finally` apaga el modo «Elegir imágenes»**: dejarlo prendido le cambia el escenario al
caso que sigue, porque con el modo prendido tocar una celda la **elige** en vez de abrir el visor.

---

## TC-1244 — el visor de una imagen sin paciente

| bloque | qué mide |
|---|---|
| (A0) | DENOMINADOR: la imagen tiene su celda en la galería |
| (A1) | DENOMINADOR: el visor se abrió sobre ella |
| (A2) | el título dice **«Imagen sin paciente asignado»** |
| (A3) | están los cuatro botones: asignar, medir, **borrar esta imagen** y cerrar |
| (A4) | **«Medir» está habilitado** |
| (A5) | «Ir al estudio» y «Adjuntar a…» siguen escondidos |
| (A6) | en ninguna parte se lee «Para medir, asignala a un estudio» |
| (A7) | los triángulos recorren el grupo |
| (A8) | `clnkbVer` —la puerta vieja— abre **este** visor y no el lightbox con «Medir» apagado |
| (B0) | DENOMINADOR: con el visor abierto, el cartel propio **se puede abrir** |
| (B1) | «Borrar esta imagen» saca **la pregunta que ya tenía**, con «NO SE PUEDE RECUPERAR» |
| (B2) | al confirmar se va **una sola** imagen del envío (3 → 2) |
| (B4) | y la galería se repinta: queda **una celda menos** |
| (B3) | el visor se cierra |
| (C1) | CONTROL: el botón se muestra **sólo** en la rama sin paciente, y la otra lo esconde |

⚠️ **ESTE CASO DESARMA EL PUENTE DEL RUNNER (`__t.propPuenteOff()`), y sin eso es imposible.**
`propPuenteOn` —armado por omisión en el reset— reemplaza `preguntaProp` por una que llama al
`confirm` **nativo**, y el `confirm` mudo del runner devuelve **false**: el cartel **no se dibuja
nunca**. El síntoma era «cartel=false» con el oyente pidiéndolo (`pedidos=1`), y el mismo árbol
mostraba el cartel perfecto fuera de la batería. Se repone en el `finally`.
⚠️ **(B0) existe para separar «no salió el cartel» de «el botón no lo pidió»**: las dos causas se
veían iguales.
⚠️ **El caso apaga el modo «Elegir imágenes» antes de tocar la celda**, por lo mismo que TC-1243 lo
apaga en su `finally`.
⚠️ **(C1) se mide EN LA FUENTE y se declara por qué**: la rama de una imagen con estudio la decide
`igImgVisorExtender` leyendo `_igVisor`, que es un `let` de nivel de script y **no** una propiedad
de `window` —escribir `window._igVisor` crea otra cosa, y la primera versión de esta condición lo
hacía y salía roja sobre un árbol correcto—.
⚠️ **(B4) es la que mata la mutación del repintado**: sin ella, dejar `clnkbRepintarTodo` inerte
sobrevivía, con la base en dos y la pantalla mostrando tres.

---

## TC-1245 — las flechas y las teclas del visor sin paciente (agregado del lote 49)

| bloque | qué mide |
|---|---|
| (A1) | DENOMINADOR: el grupo tiene las **cinco** de los dos envíos y el visor abrió sobre la primera |
| (A2) | los dos triángulos a la vista, y «anterior» **apagado** en la primera |
| (A3) | tocando «siguiente» se recorre el grupo entero, **cruzando los dos envíos** |
| (A4) | en el final el triángulo queda apagado, no abre otra imagen y el visor **sigue abierto** |
| (B1) | CONTROL: en el final, la tecla `→` **tampoco** hace nada y el visor sigue abierto |
| (B2) | la tecla `←` vuelve a la imagen **anterior** del grupo |
| (B3) | y la tecla `→` pasa a la **siguiente** |
| (B4) | con una imagen sin paciente la **nota está oculta**: ahí no hay campo al que robarle la flecha |
| (C1) | DENOMINADOR: con una imagen **de un estudio** la nota sí se ve, y sin el foco adentro `→` navega |
| (C2) | CONTROL: con el **foco** en esa nota, la flecha mueve el cursor y **no** navega |

⚠️ **(C1) y (C2) siembran un estudio ficticio con DOS imágenes** y abren la primera por su dueño
`igImgVisorAbrir`, sin depender de que la grilla haya pintado su celda. El estudio se borra en el
`finally`.
⚠️ **Y MARCAN LA IMAGEN «de interés» ANTES DE MEDIR, dos veces**: la nota sólo se ve con la imagen
marcada, y navegar con la tecla pasa a una que **no** lo está, así que vuelve a esconderse. Medido:
sin el segundo marcado, el foco no entra y (C2) sale rojo sobre un árbol correcto.
⚠️ **A qué imagen se llega se mide envolviendo `igImgVisorAbrirBandeja` / `igImgVisorAbrir`**, no
leyendo `_igVisor` —un `let` de nivel de script, no una propiedad de `window`—.

**Contra la línea base cae por OCHO condiciones**, y **(C1)** es la que aísla el defecto del teclado:
ahí la nota **sí** se ve y la tecla **no** navega, sin que intervenga el cambio de agrupación.

---

## Los casos que el lote 49 adaptó

Además de los seis de arriba, la pasada completa destapó **diez** casos que afirmaban la conducta
que la PARTE B retira. **Ocho se adaptaron** —`TC-850`, `TC-859`, `TC-867`, `TC-868`, `TC-871`,
`TC-976`, `TC-990` y `TC-1207`— y dos —`TC-869` y `TC-870`— pasaban aislados y eran colateral de
lote. Qué afirmaba cada uno y dónde se mide hoy está en `docs/mapa/l49-imprimir-sinpaciente.md`
§ 19, con las tres trampas que seis de las ocho adaptaciones pagaron.

Dos casos más se habían adaptado antes, con la PARTE A: **TC-797** —que esperaba un retardo fijo
tras `docImprimir` y ahora espera a que el documento se entregue— y **TC-1234**, que ahora afirma
que **«Descargar» es el único que baja el archivo**.
