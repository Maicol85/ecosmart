# Mapa — El consentimiento sin paciente, el clic afuera y el botón «Descargar» (lote 47, 2026-12-22)

Armado sobre el cierre del lote 47. **Sin números de línea a propósito**: la línea cambia en cada
edición, el nombre de la función no.

Tres cosas del botón «Documentos» del Informe. La arquitectura del módulo —una lista de bloques,
**un** maquetador y **tres** emisores— no se tocó: está en
`docs/mapa/pant30-documentos-protesis.md` y sigue vigente. Lo de la hoja de pantalla y del editor
de modelos, en `docs/mapa/pant31-hoja-ppt.md` y `docs/mapa/pant33-editor-hoja-blancos.md`.

---

## 1 · El informe SIN paciente: el consentimiento sale como formulario en blanco

### La regla es UNA, y es la que la app ya tenía

`docSinPaciente(D)` → **no hay paciente si no hay nombre NI documento**, que es exactamente lo que
`guardarInforme` decide con `!nombre && !ci`, leído a través de `D.pac` y `D.docn` —los dos campos
que `docDatos` saca de `#nombre` y de `#ci`—. **No se escribió un segundo predicado**: con dos, el
día que uno cambie el consentimiento y el guardado opinarían distinto sobre el mismo estudio.
Lo fija **TC-1232 (A6)**, con los cuatro casos: vacío, sólo nombre, sólo documento y blancos.

### Y no se pregunta por el TIPO de documento

Las rayas entran donde entra la **fecha de firma**, que son tres piezas y las tres las llevan
**sólo los consentimientos**:

| Pieza | Dónde se dibuja | Qué sale sin paciente |
|---|---|---|
| bloque `pacid` | `docMaquetar` (papel) y `docHojaHTML` (pantalla) | la ciudad **se mantiene**, la fecha pasa a `__/__/____` |
| fila «Fecha» de `tfirmas` | `tablaFirmas` (papel) y `docHojaHTML` (pantalla) | **las dos** celdas —la del paciente y la del médico— |
| `{{dia}} {{mes}} {{anio}}` | `docSust`, al armar los bloques | «a los `___` días del mes de `______` de `____`» |

La **constancia** fecha con `ciudadfecha` y con `{{fecha}}`, y **ninguno de los dos se tocó**, así
que sale igual que siempre **sin una rama propia**. Medido en Chrome con el informe en blanco: la
constancia publica **2** fechas de hoy antes y después, y cada consentimiento pasa de **3 a 0**.
El control que lo fija es **TC-1232 (A5)**.

### Los dueños

| Constante o función | Qué es |
|---|---|
| `docSinPaciente(D)` | el único predicado. Nombre **o** documento |
| `docFechaTxt(D)` | el único dueño de «qué fecha lleva un consentimiento». Lo consultan los **cuatro** lugares donde la fecha de firma se dibuja |
| `docPacTxt(D)` / `docDocnTxt(D)` | el nombre y el documento, con la raya **larga** sólo sin paciente |
| `DOC_RAYA_FECHA` | `__/__/____` |
| `DOC_RAYA_PAC` / `DOC_RAYA_CI` | 24 y 14 guiones bajos |
| `DOC_RAYA_DMA` | las tres rayas de la frase de firma, con el largo que la orden escribe |

### ⚠️ Cuatro cosas que hay que respetar al tocar esto

1. **Con paciente, todo sale exactamente como antes, y está medido A/B**: los cuatro documentos dan
   el **mismo** conteo de operaciones de dibujo —constancia 11, cve 148, ete 196, burb 150—, las
   mismas hojas, las mismas tres fechas de hoy y **cero** rayas. La raya larga sólo aparece cuando
   `docSinPaciente` dice que sí; con paciente cargado y un campo vacío queda el `'____'` de siempre.
2. **La cantidad de HOJAS no cambia**, y es la condición que de verdad importaba: el consentimiento
   de burbujas cerraba su última hoja de texto con **5,3 mm** de aire (`P30-b`), así que una raya
   más larga que el dato podía empujarlo a una hoja nueva. Medido: **3 → 3** en los tres, y **1 → 1**
   en la constancia. Lo fija **TC-1232 (B3)**.
3. **Las rayas no desbordan**, medido con `getTextWidth` de jsPDF sobre el papel: la línea del
   `pacid` suma **99,75 mm** a la izquierda y **27,78** a la derecha en un ancho útil de **182**, o
   sea **54,47 mm libres**; en la tabla de firmas, la columna mide **60,67 mm** y las rayas **47,5**
   y **33,32**. En pantalla, a 390 px, ni el `pacid` ni la tabla se salen de la hoja blanca.
4. **`hasOwnProperty` y no `!== undefined`** en el reemplazo de `DOC_RAYA_DMA`: la llave sale de
   `[a-z]+`, así que un `{{constructor}}` en el texto de un modelo propio emparejaría con la cadena
   de prototipos y devolvería una función.

### Lo que se mantiene

El **logo**, la **institución**, la **ciudad** y los **datos del médico**. Ninguno sale de `pac` ni
de `docn`, así que esta regla no los toca; y si el médico los sacó de Configuración no salen, que es
decisión suya y ya era así.

---

## 2 · El clic en la zona oscura de al lado cierra la hoja

### Qué estaba roto, y por qué no se veía en el código

El marcado de `#doc-ov` decía «EL CLIC AFUERA CIERRA» desde PANT-31 y traía
`onclick="if(event.target===this)docCerrarPreguntando();"`. **Ese manejador no se disparaba nunca**:
`#doc-ov` es una columna flex que `.doc-bar` y `.doc-hoja-wrap` llenan entera, así que el punto que
queda al costado de la hoja pertenece al **envoltorio** y no al overlay. Medido en Chrome a 1440 px:
hoja en `x = 323..1117`, envoltorio en `x = 0..1440`, y `document.elementFromPoint(162, 481)`
devuelve **`doc-hoja-wrap`**; el clic ahí dejaba la hoja abierta. De ahí sale «se cierran hoy solo
con el botón Cerrar» del reporte del médico.

### El arreglo

**Un solo dueño**, `docFondoHoja(t)`, que pregunta por la **clase** `doc-hoja-wrap`; la condición
del `onclick` se amplía con él. Un segundo manejador sobre el envoltorio habría sido el mismo
defecto de **dos cableados** que el lote 46 vino a cerrar.

⚠️ **`event.target===this` SE CONSERVA LITERAL EN EL ATRIBUTO.** Esa cadena exacta es lo que hace
que `enhanceClickables` **saltee** este div («overlay: clic-afuera-para-cerrar, no es botón»); sin
ella, el div se volvería un `role="button"` con `tabindex=0` encima de un diálogo.

⚠️ **Se pregunta por la clase y no por un `id` nuevo**, que además evita tener que pasarlo por los
41 barridos destructivos por sufijo y prefijo de id del archivo.

### Lo que NO cambió

- **La hoja y todo lo de adentro** quedan afuera por construcción: ahí el `target` es `#doc-hoja` o
  uno de sus hijos editables, nunca el envoltorio. Lo fija **TC-1233 (C1)**, que es el control que
  separa «el fondo cierra» de «cualquier clic cierra».
- **Con correcciones a mano sin entregar, PREGUNTA**: sigue llamando a `docCerrarPreguntando`, que
  consulta `docSinEntregar()` y abre `#doc-conf` con el foco en «Seguir editando». La ✕ y Escape
  cierran directo, como antes.
- **El editor de modelos de Configuración sigue sin cerrarse al tocar afuera** (PANT-33 B2): ahí el
  médico está escribiendo el texto de su institución y un clic al costado no puede costarle el
  trabajo. `docCerrarPreguntando` sale temprano en modo `modelo`. Declarado en **L47-b**.
- **El menú del botón «Documentos» YA cerraba** al tocar afuera —lo hace un oyente de documento que
  mira `closest('.doc-menu-wrap')`—, medido antes de tocar nada.

---

## 3 · El botón «Descargar», y qué hace «Imprimir» de verdad

### Lo que se midió antes de escribir una línea

**«🖨️ Imprimir» no imprime: BAJA EL PDF.** Medido en Chrome con el espía sobre el constructor de
jsPDF: `window.print` **cero** llamadas, `doc.save('documento_cve_2026-12-22.pdf')` **una**.

### Cuál de las dos opciones se hizo, y por qué

**La primera: el PDF se genera directo, sin ventana de impresión y sin librería nueva.** jsPDF **ya
está cargado** —por CDN con su hash SRI, como las otras cinco librerías— y `docOpsAPdf` arma el
documento desde la **misma** lista de operaciones que dibuja la hoja de pantalla, así que la
maquetación no se mueve un milímetro. No hace falta nada más, ni un cartel de «Guardar como PDF».
Lo fija **TC-1234 (B4)**: `window.print` en cero.

### Los dueños

| Función | Qué es |
|---|---|
| `docPdfBajar(nombrar, rotulo)` | el **único emisor**. Maqueta, baja, prende `entregado` y escribe el renglón de estado |
| `docNombreArchivo(def)` | el nombre del archivo, del **título** del documento |
| `docImprimir()` | `docPdfBajar` con el nombre de siempre, `documento_<clave>_<fecha>.pdf` |
| `docDescargar()` | `docPdfBajar` con `docNombreArchivo` |

⚠️ **UN SOLO EMISOR PARA LOS DOS BOTONES.** Lo único que cambia es el nombre del archivo y el
rótulo del estado; con dos copias de esas seis líneas, el día que el maquetador cambie una queda
vieja. Lo fija **TC-1234 (C2)**.

⚠️ **`entregado` se prende en los dos.** Es el estado que mira `docSinEntregar`, así que bajar el
documento y después tocar afuera cierra **sin preguntar** —ya no hay nada que perder—. Sin esto,
«Descargar» dejaría la hoja preguntando por un trabajo ya entregado. Lo fija **TC-1234 (B5)**.

### El nombre del archivo

Sale del **título** y **nunca de `D`**: ni el nombre ni el documento del paciente entran ahí. Un PDF
se baja a la carpeta de descargas, se ve en una lista y se manda por correo con ese nombre, así que
el nombre del archivo es una superficie más. Medido con un paciente cargado:

| Documento | Nombre |
|---|---|
| constancia | `Constancia.pdf` |
| cve | `Consentimiento informado - cardioversión eléctrica.pdf` |
| ete | `Consentimiento informado - ETE con sedación.pdf` |
| burb | `Consentimiento informado - test de burbujas.pdf` |

El guion largo pasa a guion y se sacan los caracteres que un sistema de archivos no acepta
(`/ \ : * ? " < > |` y los de control); los acentos se conservan. Tope de 80 caracteres y, sin
título, `Documento.pdf`.

### El botón

`#doc-descargar`, en `#doc-acc-informe` y **pegado a «Imprimir»**, que es donde la orden lo pide.
Es un `<button>` y **no** un control de formulario, así que no entra al censo de campos del estudio
ni a las 457 columnas del Excel; su id no termina en `-aviso`, `-badge`, `-arrow` ni `-ref-fuente` y
no arranca con ninguno de los nueve prefijos que `limpiarCampos` barre, verificado uno por uno
contra los **41** barridos. No va en `#doc-acc-modelo`: la vista previa del editor no es un
documento para entregar.

⚠️ **LOS DOS BOTONES BAJAN EL MISMO PDF Y SÓLO CAMBIA EL NOMBRE.** «Imprimir» no se tocó —ni su
nombre de archivo ni su rótulo— porque cambiar lo que hace un botón que el médico usa todos los días
es decisión suya. Declarado en **L47-a**.

---

## 4 · Los arneses

| Arnés | Qué mide |
|---|---|
| `scripts/_probe_l47doc.mjs` | las tres cosas, antes y después: las fechas de hoy por documento con y sin paciente, el elemento que recibe el clic al costado de la hoja, el menú, y qué hacen «Imprimir» y «Descargar». Corre sobre `_p30cdp.mjs` |
| `scripts/_mut_l47.py` | el barrido de **17** mutaciones dirigidas, en worktree y nunca sobre el vivo, con el md5 del vivo medido antes y después |

### ⚠️ Cuatro trampas que este lote pagó

1. **El overlay de login tapa la página entera.** La primera pasada de la sonda midió el clic al
   costado de la hoja y `elementFromPoint` devolvió **`login-overlay`** en ese punto: la medición
   salía sobre un denominador vacío, que se lee igual que «está todo bien». Se esconde con
   `style.display='none'`, que es lo que `test_clinico.mjs` ya documenta.
2. **Una línea justificada es un `tw` y NO tiene `o.s`:** sus palabras viven en `o.ws`. Contando
   sólo `o.s`, el papel salía **corto** —la frase de la constancia no aparecía— y el conteo de
   fechas de hoy daba 1 en vez de 2.
3. **El espía de `save` va sobre el CONSTRUCTOR y no sobre el prototipo.** Con
   `jsPDF.prototype.save` parcheado, la primera sonda contó **cero** llamadas con el papel
   armándose igual. Y es obligatorio: sin el espía, cada corrida de la batería baja tres PDF de
   verdad.
4. **`o.s` puede ser un NÚMERO** —el pie «Página n de m» lo emite así—, y `o.s.indexOf` revienta.
   Se pasa por `String()`.

### ⚠️ Y dos reglas de escritura que volvieron a cobrarse

- **Un acento grave en MI comentario dentro del cuerpo de un caso cierra el template literal.** Lo
  volví a escribir —cuatro, en `` `docSinPaciente(D)` ``, `` `typeof` ``, `` `guardarInforme` `` y
  `` `!nombre && !ci` ``— y el único que lo caza es `node --check`: el error apunta a la línea del
  `caso(`, decenas de líneas antes del culpable. **La regla es correr
  `scripts/_guardia_backticks.py` y `node --check` ANTES de la primera corrida.**
- **Un caso que llama pelada a una función nueva cae por EXCEPCIÓN contra el árbol anterior**, sin
  medir una sola condición —que se lee igual que «cae por su guarda»—. Las primeras versiones de
  TC-1232 y TC-1234 caían con `ReferenceError: docSinPaciente is not defined` y
  `docNombreArchivo is not defined`. Se consulta por `typeof` y lo que el caso mide es el **papel**.
