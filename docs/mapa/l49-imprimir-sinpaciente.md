# Lote 49 — «Imprimir» imprime, y las imágenes sin paciente viven en un solo lugar

Mapa de la tanda del **2026-12-23**. Dos partes independientes: la **A** cierra `L47-a`
—«Imprimir» abría el mismo PDF que «Descargar»— y la **B** saca las imágenes sin paciente de la
pantalla del estudio y las deja en un único grupo de la biblioteca.

Los mapas no guardan números de línea a propósito: se busca por nombre de función.

---

## PARTE A · «Imprimir» abre el diálogo de impresión

### 1. Lo que había, medido antes de tocar

El botón «🖨️ Imprimir» **no imprimía**: llamaba a `docPdfBajar` y bajaba el archivo, igual que
«⬇️ Descargar». Medido con el espía sobre el constructor de jsPDF: `window.print` **cero**
llamadas y `doc.save('documento_cve_2026-12-22.pdf')` **una**. El renglón de `CLAUDE.md` que lo
declaraba —`L47-a`— decía exactamente eso, y la premisa del pedido («hoy baja el mismo PDF») era
cierta.

### 2. El dueño único y sus cinco piezas

| nombre | qué es |
|---|---|
| `docImprimir()` | arma el PDF con `docOpsAPdf`, lo deja en un `blob:` y manda a imprimir |
| `docImprimirConfirma()` | **el único** que dice si este navegador puede confirmar la apertura |
| `docImpCartel(dudoso)` | el cartel corto de salida, con su botón «⬇️ Descargar el PDF» |
| `docImpCartelCerrar()` | lo saca; lo llama `docEstado` en cada repintado |
| `docImprimirLimpiar()` | suelta el iframe y revoca la URL del blob; lo llama `docCerrar` |

**La maquetación no se toca**: el papel sale de `docOpsAPdf(def, maq)`, la **misma** lista de
operaciones que dibuja la hoja de pantalla y que usa «Descargar». Medido A/B con un paciente
cargado: constancia **1 hoja / 11 operaciones**, cve **3 / 148**, ete **3 / 196**, burbujas
**3 / 150** — idénticas antes y después, con paciente y sin paciente.

### 3. Cómo se imprime, y por qué así

Un **iframe oculto** (`data-doc-imp`) con el `blob:` del PDF; en su `onload`, `w.focus()` y
`w.print()`. Sin librerías nuevas y sin nada de internet: jsPDF ya está cargado.

- ⚠️ **NO se usa `autoPrint()`**. Esa vía mete la acción de apertura **dentro** del PDF, y en
  Chrome se suma a la del iframe: **dos diálogos para un documento**. Lo fija la mutación **M08**.
- ⚠️ **El iframe se destruye y el blob se revoca** al cerrar la hoja (`docCerrar`) y antes de cada
  impresión nueva. Sin eso queda un PDF entero vivo en memoria por cada vez que se aprieta.
- ⚠️ **Hay un reloj de 8 s**: si el iframe no carga, el botón deja de decir «Abriendo…» y sale el
  cartel con la salida. Sin él, el botón se queda prometiendo algo que no va a pasar (**M10**).

### 4. El nombre que el diálogo sugiere

`doc.setProperties({ title: docNombreArchivo(def).replace(/\.pdf$/, '') })` — sale del **título
del documento** y **nunca** de `D`. Ni el nombre ni el documento del paciente entran ahí: un PDF
guardado desde el diálogo se ve en una lista de descargas y se manda por correo con ese nombre.
La mutación **M09** es esa fuga, y la mata TC-1240 (A7).

### 5. El navegador de Apple: qué se puede afirmar y qué no

`docImprimirConfirma()` contesta `false` cuando `navigator.vendor` empieza con `Apple`. En esa
rama la app **no dice que se imprimió**: deja el cartel «Si no se abrió el diálogo de impresión,
descargá el PDF…» con el botón de bajar. En el resto dice «Se abrió el diálogo de impresión:
N hojas.».

- **Verificado en Chrome**, y no por el texto de la app: con CDP, después de apretar «Imprimir»
  aparecen los *targets* `iframe blob:…`, el visor de PDF de Chrome y **`page chrome://print/`**.
  **Control negativo** sobre el árbol base: **cero** targets nuevos y el archivo bajado.
- **Verificado en WebKit de Apple** —el motor de Safari, por Playwright, **no Safari**—:
  `vendor: "Apple Computer, Inc."`, `docImprimirConfirma()` → `false`, el cartel `dudoso` con su
  texto y su botón, `save: null`, `print: 0`.
- ⚠️ **LO QUE NO SE PUDO PROBAR: Safari de verdad.** No hay forma de manejarlo desde acá. Lo que
  se sabe es que el motor es el mismo y que en él la rama de Apple hace lo que dice. **Queda para
  que lo mire el médico en su Mac**, y por eso la salida existe: aunque el diálogo no se abra, el
  documento se obtiene igual con un botón que está a la vista.

### 6. «Descargar» no se tocó

Sigue bajando el PDF directo, con el mismo nombre de archivo y sin abrir ninguna ventana. Lo
fijan TC-1240 (A9) y TC-1234, que se adaptó: ahora afirma que **«Descargar» es el único que
baja**.

---

## PARTE B · Las imágenes sin paciente, en un solo lugar

### 7. Lo que había, medido antes de tocar

Un solo almacén —los registros `clnkb_*` de la bandeja— pintado en **DOS** pantallas:

- la pantalla **Imágenes** del estudio abierto, bloque `#clnkb-sec` «🖼 Imágenes sin estudio»:
  visible, «(2 envíos · 5 archivos)», dos filas, **«📎 Asignar a un estudio» y «Borrar» por
  tanda**, cinco miniaturas — y **seguía ahí después de «Nuevo estudio»**;
- **Guardados → Imágenes guardadas**, bloque `#ig-bandeja` «🗂 Sin estudio»: el mismo conteo, las
  mismas dos filas, los mismos botones, las mismas miniaturas; y además las mismas imágenes como
  celdas de la galería, **partidas en dos grupos de mes** por fecha de recepción.

⚠️ **Y los dos bloques ofrecían EXACTAMENTE las mismas acciones**, así que el de la pantalla del
estudio no era parte necesaria del flujo en vivo: sacarlo no pierde nada. Medido además que
escribir en la bandeja **no toca el estudio abierto** (`imgSlots` 0 → 0).

El panel lateral quedaba **debajo**: `aside` en y=719 con el bloque ocupando y=328..705 a todo el
ancho.

### 8. Lo que quedó

| pieza | qué pasó |
|---|---|
| `#clnkb-sec` (pantalla Imágenes) | **retirado del marcado**; queda su lápida |
| `#ig-bandeja` (Guardados) | **retirado del marcado**; queda su lápida |
| `clnkbRender()` | lápida: `return 0` — sus siete llamadores siguen andando |
| `igBandejaRender()` | lápida: `return 0` — sus ocho llamadores siguen andando |
| `_clnkbBarra` · `_igBandMiniaturas` | retiradas: eran la barra «Elegir archivos / Todas / Ninguna» y la fila de miniaturas por tanda |
| `clnkbVer` (fija) | rutea al visor de la galería (`igImgVisorAbrirBandeja`) |
| `_clnkbVerFija` · `CLNKB_MEDIR_MSG` | **se quedan**: ver § 12 |
| `clnkbRepintarTodo()` | el **dueño único** de «la bandeja cambió, repintá» |

### 9. Un solo grupo, arriba de todo (punto 2)

En `igImgPintar`: los envíos se ordenan del más nuevo al más viejo (`_bandOrd`) y **todas** sus
imágenes caen en un grupo propio, `IG_GRUPO_SINPAC` = **«Sin paciente asignado»**, numeradas
**1..N en continuidad** (`it.n = mostradasBand`) sin reempezar en cada envío.

- ⚠️ **El grupo sale del ordenamiento por mes y se pone primero a mano**: no tiene mes del cual
  colgarse, y dentro del `sort` se iba al final porque su clave no está en `mesOrden`.
- ⚠️ **Nace abierto** (`_igSinPacPlegado`), al revés que los meses: el bloque que reemplaza
  mostraba las miniaturas siempre, así que dejarlo plegado escondería lo que hoy está a la vista.
  Si el médico lo pliega, se queda plegado hasta que vuelva a entrar a la vista
  (`igVistaCambiar` lo repone).
- ⚠️ **No suman a `totalImgs` ni a `mostradas`**, y el pie las sigue contando aparte
  («· 5 sin estudio»): `n` identifica una imagen guardada en el visor y en el PPT, y correrlo
  cambiaría el número de **todas** las del médico. Es la regla que dejó escrita el lote 41.

### 10. Un solo mecanismo para elegir y borrar (punto 3)

El del panel: **«Elegir imágenes»**. Lo que se retiró son los botones por tanda. En la barra de lo
elegido quedan «🗑 Eliminar», los dos de asignar y «📤 Exportar».

⚠️ **«Asignar a un estudio» NO es un botón nuevo: son los dos que ya estaban, con otro rótulo.**
Cuando **todo** lo elegido es sin paciente (`_sinPac`), dicen «📎 Asignar al estudio abierto» y
«🗂 Asignar a un estudio guardado», porque eso es lo que hacen: una imagen sin paciente **se
mueve**, no se copia —decisión del médico del 2026-12-15, y la ejecutan `igSelAlAbierto` /
`igSelAGuardado` desde el lote 42—. Con la selección mezclada, «Copia» sigue siendo la palabra
correcta para la otra mitad. **Un tercer botón habría sido un segundo cableado para el mismo
gesto**, que es lo que el lote 46 vino a limpiar con «Borrar».

### 11. El visor de una imagen sin paciente (punto 5)

Título **«Imagen sin paciente asignado»**; botones «🗂 Asignar a un estudio», «📏 Medir»
**habilitado**, **«🗑 Borrar esta imagen»** (`#ig-imgv-del`, nuevo) y «✕ Cerrar». «Ir al estudio»
y «Adjuntar a…» siguen escondidos. El renglón «Para medir, asignala a un estudio» **no existe en
este visor**.

El borrado llama a `clnkbBorrarUna(id, 'img', k)` —el **mismo** dueño que tenía el botón del
lightbox retirado—, así que **la pregunta de confirmación y el toast son los que ya había**, que
es lo que el pedido manda conservar. El visor **se cierra antes** de repintar: la imagen que está
mirando deja de existir. Y el repintado va por `clnkbRepintarTodo()`, su dueño único.

⚠️ **El botón se muestra SÓLO en la rama de la imagen sin paciente** y la rama de una imagen con
estudio lo esconde: una imagen de un estudio no se borra desde acá.

### 12. `_clnkbVerFija` se iba a retirar y el censo lo salvó

Tiene **dos llamadores vivos** que no son la bandeja: `clnkPrevAbrir`, la vista previa de
CeiboLink, por sus dos caminos —el archivo común y el DICOM—, los dos con el primer parámetro
**vacío**, que es lo que apaga las acciones del envío. Se borró, la vista previa quedó rota y se
repuso **textual** desde `git show HEAD:index.html`.

⚠️ **El censo va ANTES de borrar, no después.** Y el renglón «Para medir, asignala a un estudio»
se queda **sólo en ese camino**, donde sigue siendo cierto: una imagen de la vista previa todavía
no está guardada en ningún lado.

### 13. Lo que NO se pudo hacer: medir sin estudio (punto 6)

**Frenado y declarado, no disimulado.** Está en `docs/PENDIENTES.md` → **L49-a**, con sus cuatro
salidas. El resumen: las mediciones **no se persisten en ninguna parte** —viven en el estado de
módulo de cada vista (`_medLineas`, `_medAreas`, `_medVels`, `_medVtis`, `_medTiempos` sobre
`_V`)— y lo único que sobrevive es el valor que se manda a un campo del informe, que es un campo
del estudio y una columna del Excel. Guardarla «con la imagen» pide una clave nueva en el registro
`clnkb_*` —que es barata— **y otra en la casilla de imagen del estudio al asignarla**, que es
**cambiar el formato con el que se guardan los estudios**: lo que este mismo lote tiene prohibido.
Lo demás del lote se hizo igual.

### 14. Los casos

| caso | qué fija |
|---|---|
| **TC-1240** | «Imprimir» imprime y no baja: el iframe con su blob, la impresión contada de verdad, el título sin datos del paciente, las mismas hojas, con y sin paciente, y «Descargar» bajando |
| **TC-1241** | la salida cuando el diálogo no se puede abrir: el cartel lo dice, ofrece «Descargar el PDF», la hoja **no** queda dada por entregada, y en WebKit no se afirma que se imprimió |
| **TC-1242** | la pantalla Imágenes del estudio sin el bloque, antes y después de «Nuevo estudio»; lo que llega no toca el estudio; «Desde imágenes guardadas» sigue |
| **TC-1243** | el grupo único arriba de todo, abierto, mezclado y numerado 1..5; sin botones por tanda; el panel al costado y con sus acciones |
| **TC-1244** | el visor: título, los cuatro botones, Medir habilitado, sin el renglón retirado, el borrado con su pregunta, y `clnkbVer` llevando acá |

| **TC-1245** | las flechas y las teclas `←` `→` del visor sin paciente (ver § 16-18) |

**Los seis caen contra la línea base por condición medida**, no por su guarda. TC-1240 por 7,
TC-1241 por 7, TC-1242 por 4, TC-1243 por 6, TC-1244 por 7 y TC-1245 por 8.

### 15. Tres trampas que esta tanda pagó

1. **Un caso que maneja un cartel propio POR GESTO tiene que desarmar el puente del runner.**
   `propPuenteOn` —armado por omisión en el reset— reemplaza `preguntaProp` por una que llama al
   `confirm` nativo, y el `confirm` mudo del runner devuelve **false**: el cartel **no se dibuja
   nunca**. El síntoma era «cartel=false» con el oyente pidiéndolo (`pedidos=1`), y fuera de la
   batería el mismo árbol lo mostraba perfecto. Se cierra con `__t.propPuenteOff()` al entrar y
   `__t.propPuenteOn()` en el `finally`. Un **denominador** —(B0) de TC-1244, que abre un cartel
   de prueba— separa «no salió» de «no se pidió».
2. **El modo «Elegir imágenes» que un caso deja prendido le cambia el escenario al siguiente**:
   con el modo prendido, tocar una celda la **elige** en vez de abrir el visor. TC-1243 lo apaga
   en su `finally` y TC-1244 lo apaga antes de abrir.
3. **Una condición sin otro grupo en la lista no puede medir «arriba de todo»**: con sólo el grupo
   sin paciente, queda primero haga lo que haga el reordenamiento, y la mutación que lo manda al
   final **sobrevivía**. TC-1243 siembra un estudio ficticio con una imagen para tener ese
   denominador.

---

## AGREGADO · Las flechas del visor de una imagen sin paciente

### 16. Lo que el médico reportó, y por qué eran DOS cosas

«En el visor de una imagen bajada del pendrive no puedo pasar a la siguiente con la flecha: tengo
que cerrar y volver a entrar.» Medido, el reporte se parte en dos y **sólo una mitad era la que él
veía**:

- **En el árbol publicado** (lote 48) esa imagen abría el lightbox **`clnkb-ver`**, que dice
  «Del pendrive · imagen 1 de 3» y tiene exactamente estos cinco botones: «📎 Asignar este envío a
  un estudio», «🗑 Borrar esta imagen», «🗑 Borrar el envío», «📏 Medir» y «Cerrar». **Cero botones
  de anterior/siguiente.** O sea que cerrar y volver a entrar era, literalmente, la única forma.
  Y por el otro camino tampoco: en ese árbol las celdas de la galería viven en grupos de mes que
  nacen **cerrados**, así que el visor que sí navega no estaba a mano —medido: **0** celdas
  `[data-ig-band]` a la vista—.
- **Los TRIÁNGULOS del visor de la galería ya andaban** en el árbol de este lote, y lo cierra el
  **punto 5**, que manda esa imagen a ese visor. Medido con dos envíos (3 + 2): tocando «siguiente»
  se recorre `A/0 → A/1 → A/2 → B/0 → B/1`, **cruzando los dos envíos**, y de vuelta con
  «anterior»; en los extremos el triángulo queda `aria-disabled="true"`, no abre nada y **el visor
  sigue abierto**.
- **Lo que seguía faltando, y es lo que este agregado arregla: las TECLAS.** En el visor de
  imágenes `←` y `→` **no hacían nada**, ni para una imagen sin paciente ni para una de un estudio.
  No había ningún manejador: el único `keydown` de `igImgVisorCablear` atendía **sólo** `Escape`.

### 17. Cómo quedó

Las dos teclas entran por **`igVisorIr`**, el dueño único que ya tenían los triángulos, dentro del
**mismo** oyente de `keydown` que atiende Escape. Con un camino propio, el día que cambie qué es «la
imagen siguiente» uno de los dos quedaría abriendo otra cosa — y `igVisorIr` es además el que
guarda la nota tipeada antes de moverse, el que devuelve el tamaño al normal, el que **no da la
vuelta** en los extremos y el que salta al visor de cineloop cuando la entrada siguiente es un loop.

Cuatro guardas, y ninguna es decorativa:

| guarda | por qué |
|---|---|
| sólo con `#ig-imgv-ov` abierto | si no, la tecla actuaría con el visor cerrado |
| no con el foco en `TEXTAREA`, `INPUT`, `SELECT` o editable | la **nota** del visor es un `textarea`: ahí la flecha mueve el cursor, y robársela haría que escribir una nota saltara de imagen |
| no con `#cine-ov` visible | ahí `←` y `→` son «cuadro anterior / siguiente», otro dueño (`cineCuadro`): una tecla no puede significar dos cosas |
| `preventDefault()` | sin él la página de atrás se desplaza con la misma tecla |

Y se ignoran con Ctrl, Cmd o Alt, que son atajos del navegador.

### 18. El caso: TC-1245

Fija las tres cosas que el pedido nombra —que las flechas y las teclas pasen a la siguiente y a la
anterior **del grupo**, y que al llegar al final **no se rompa nada**— con dos controles.

⚠️ **CON UNA IMAGEN SIN PACIENTE LA NOTA NI SIQUIERA SE VE** (`#ig-imgv-nota-box` sale con
`display:none`), así que la trampa de robarle la tecla a un campo no aplica en ese visor: el control
del foco se mide donde **sí** aplica, sobre una imagen **de un estudio**.
⚠️ **Y ESA NOTA SÓLO APARECE CON LA IMAGEN MARCADA «de interés»**: `igImgVisorExtender` la esconde
si no lo está. El caso la marca con el botón de verdad —y **la vuelve a marcar** después de navegar,
porque la imagen siguiente no está marcada y la nota se esconde otra vez; sin eso el foco no entra y
el control sale rojo sobre un árbol correcto—.
⚠️ **A qué imagen se llega se mide ENVOLVIENDO `igImgVisorAbrirBandeja`** (y `igImgVisorAbrir` para
la de un estudio), que son declaraciones de nivel superior y a las que `_igGalIr` llama por su
nombre pelado. `_igVisor` no sirve de sonda —es un `let` de nivel de script— y el visor **no publica
ningún «1 de 5»** que se pueda leer.

**Contra la línea base cae por ocho condiciones**, y una de ellas lo aísla: **(C1)**, donde la nota
**sí** se ve y la tecla **no** navega — la prueba de que el teclado no hacía nada, independiente del
cambio de agrupación.

---

## 19. Los ocho casos que el lote puso en rojo y hubo que adaptar

La pasada completa los destapó: afirmaban, con otras palabras, la conducta que la PARTE B
retira. **Los ocho estaban VERDES contra la línea base** (medido en el worktree `wt49b`), así que
el rojo era de este lote y no una regresión ajena.

| caso | qué afirmaba | dónde se mide ahora |
|---|---|---|
| TC-850 | la sección `#clnkb-sec` de la pestaña Imágenes con su cantidad, sus miniaturas y su «Borrar» | que esa sección **ya no existe** (más fuerte que contar cero campos), y el grupo «Sin paciente asignado» de Guardados |
| TC-859 | el bloque «Sin estudio» diciendo que es un cineloop, con su peso y su botón de asignar | el `title` de la celda del cineloop y el mecanismo del panel |
| TC-867 | la fila de miniaturas del envío y el lightbox `clnkb-ver` | las celdas de la galería y el visor `#ig-imgv-ov` |
| TC-868 | el botón «Borrar» **por tanda** con su confirmación | elegir en el panel y «🗑 Eliminar», con el cartel que dice «NO SE PUEDE DESHACER» |
| TC-871 | el apodo hostil en `#ig-bandeja-lista` y en `clnkb-ver` | el `title` de la celda y la franja del visor de la galería |
| TC-976 | la tarea F: miniaturas en la pestaña Imágenes y el visor con «Borrar el envío» | la galería, y el visor **sin** «Borrar el envío» —la acción que se lleva cinco imágenes no está a un clic de la que se lleva una— |
| TC-990 | el modo elegir **de la bandeja** (`clnkbElegirModo`, `[data-clnkb-sel]`) | el del panel: `#ig-elegir-on`, `#ig-sel-todas`, `#ig-sel-ninguna` y `igSelEliminar` |
| TC-1207 | el primer par «fija seguida de cineloop» de la lista de navegación | el par **del estudio**: con el grupo sin paciente arriba de todo, el primer par pasó a ser el del envío, cuyo `uuid` es vacío |

⚠️ **Y CUATRO DE LAS ADAPTACIONES PAGARON LA MISMA TRAMPA, que queda escrita acá**: **cada toque
sobre una celda REPINTA la galería**, así que una lista de celdas sacada antes queda con nodos
viejos y el segundo clic cae en la nada. Medido en TC-850: «celdas=2 elegidas=1», con el envío
quedándose con una imagen adentro —o sea sin irse de la galería— y el caso rojo sobre un árbol
correcto. Se eligen **de a una**, volviendo a buscar la celda cada vez.
⚠️ **Y DOS MÁS PAGARON QUE CANCELAR NO LIMPIA LA SELECCIÓN**: volver a tocar las mismas celdas las
**desmarca** y el botón «Eliminar» desaparece. Se desmarca todo con «☐ Ninguna» antes de reintentar.
⚠️ **Y TC-990 MEDÍA EL CENSO DEL ESTUDIO DESDE OTRA PANTALLA**: pintar «Imágenes guardadas» crea su
propio `#ig-elegir-on`, así que el censo cambia por mirar la pantalla y no por el modo elegir. Hoy
el censo se toma **con la pantalla ya pintada** y, aparte, se mide que lo único que esa pantalla
agrega lleve prefijo `ig-`, que es lo que lo deja fuera del censo del estudio por `_noEsDelEstudio`.
