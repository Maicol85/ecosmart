# Los DOS visores de imágenes — lote 41 (2026-12-14)

Mapa de lo que la tanda del lote 41 movió en **el visor de «Imágenes guardadas»** y en **el visor
de la biblioteca del estudio** (la ventana «Cineloop»). Armado sobre el árbol sellado
`v20261214-2257`; **sin números de línea a propósito** — la línea cambia en cada edición, el
nombre de la función no.

---

## 1 · Las imágenes «sin estudio», dentro de la galería (punto 1)

Hasta este lote las imágenes de la bandeja 🗂 **Sin estudio** vivían **sólo** en el cajón de
arriba de Guardados: la galería de «Imágenes guardadas» no las mostraba, y la única forma de
mirar una era el lightbox de `clnkbVer`, que no es el visor de esta pantalla.

| pieza | quién |
|---|---|
| el índice de la bandeja | `_igBandIndice`, cargado por `igImgIndiceCargar` **en la misma lectura** que `_igImgIndice` y `_igLoopIndice` |
| lo invalida | `igImgInvalidar`, junto con los otros dos |
| las celdas de un envío | `_igBandItems(x)` — una por fija y una por cineloop, con `idx: -2` |
| el origen en palabras | `igBandOrigenTxt(origen)` — **el dueño único** |
| el empuje a los grupos de mes | `igImgPintar`, después del recorrido de los estudios |
| el orden cronológico de los meses | `mesOrden`, un `Map` de rótulo → `AAAA-MM` |
| la celda | la rama `if (it.band)` de `igImgLlenarMes`, **antes** de la del cineloop |
| el ruteo del toque | la rama `if (bId)` de `igImgThClic`, **antes** del modo elegir |

⚠️ **`idx: -2` Y NO `-1`.** El `-1` ya significa «cineloop de un estudio» en esta misma grilla
desde ECO-CONECTOR-4. Dos cosas distintas con el mismo número es cómo una de las dos termina
abriendo a la otra.

⚠️ **LA RAMA DE LA BANDEJA VA ARRIBA DE LA DEL CINELOOP**, en las dos funciones. Un cineloop de
la bandeja tiene `loop: true` igual que el de un estudio: con la otra rama primero se pintaría
como si tuviera estudio y el toque lo abriría por `cineAbrirGuardado`, que busca por `uuid`.

⚠️ **NO LAS FILTRA NINGÚN FILTRO DE ESTUDIO**, y es por construcción: el buscador, las dos fechas,
el antecedente y los siete avanzados filtran **estudios**, y éstas no son de ninguno. Lo que sí
las filtra es el tipo —la columna «Mostrar»—: una fija pasa «Todas» e «Imágenes», un cineloop pasa
«Todas» y «Videos», y **ninguno pasa «⭐ De interés»**, por lo mismo que un cineloop de un estudio:
la estrella se guarda por slot con `CeiboImg.marcar(uuid, idx, …)` y esto no tiene slot.

⚠️ **NO SUMAN A `mostradas` NI A `totalImgs`.** `n` es el número que identifica a una imagen
guardada en el visor y en el PPT; correrlo cambiaría el número de **todas** las imágenes del
médico. El pie las dice aparte: «Mostrando 42 de 42 imágenes · 3 sin estudio».

⚠️ **EL CAJÓN «Sin estudio» DE ARRIBA NO SE TOCÓ**, que es la orden. Hoy es redundante con la
galería para **mirar**, y no lo es para **actuar**: el modo elegir de la bandeja, «Asignar» y
«Borrar» por envío, y el borrado de a varios viven sólo ahí. Queda declarado en **L41-f**.

### El visor, en modo «sin estudio»

`igImgVisorAbrirBandeja(idEnvio, k)` abre el **mismo** `#ig-imgv-ov`, con `_igVisor` llevando
`band` y `bandK`. Lo que cambia lo decide **la rama `if (_igVisor.band)` de `igImgVisorExtender`**,
que es la tercera salida temprana de esa función —las otras dos son el modo tapa y el video—:

| control | en modo sin estudio | por qué |
|---|---|---|
| la franja gris `#ig-imgv-info` | «Sin estudio» + el origen, si se sabe | no hay paciente ni fecha de estudio que mostrar |
| `#ig-imgv-ir` «Ir al estudio» | **escondido** | no hay estudio |
| `#ig-imgv-asig` «Asignar a un estudio» | **visible** | es el reemplazo que el pedido pide, y llama a `clnkbAsignarPreguntar` — el **mismo** dueño del renglón de la bandeja |
| `#ig-imgv-adj` «Adjuntar a…» | escondido | arma `{uuid, idx}` para `igSelAlAbierto`, que lee `CeiboImg` por uuid |
| `#ig-imgv-star` y su nota | escondidos | se guardan por slot y no hay slot |
| `#ig-imgv-medir` | **visible** | el punto 2 lo pide con todas las letras |
| `#ig-imgv-grande` | visible | mirar no depende de tener estudio |

⚠️ **ESTO REVIERTE LA DECISIÓN EC4-d**, y lo hace **por orden expresa del médico**. Aquélla decía
que a este visor NO se le enhebraba un modo y mandaba la fija de la bandeja al lightbox de
`_docVer`. El pedido de este lote dice «se abren en el MISMO visor».

⚠️ **EL ORIGEN SÓLO DICE LO QUE LA APP SABE.** Medido sobre el archivo: `origen` toma
**exactamente dos** valores —`'pendrive'` (lo pone `dstDesdePendrive`) y `'ceibolink'` (lo pone
`clnkRevisarImagenes`)— más el vacío de un registro viejo y el `'medicion'` de una captura.
**«desde una carpeta» no tiene valor propio**: el mismo `<input>` del pendrive acepta una carpeta
y se guarda como `'pendrive'`, así que decirlo sería afirmar un origen que el registro no
distingue. Sin origen conocido la franja dice **sólo** «Sin estudio».

⚠️ **Y SI SE LLEGA IGUAL A «Ir al estudio», SE DICE.** El botón está escondido en ese modo, así
que ese camino es el respaldo —por teclado, por un repintado a medias, por una puerta futura—: sale
el cartel azul `#ig-imgv-az`, que dice qué pasó y qué se puede hacer en su lugar. Antes de este
lote esa rama salía por `_igVisor.id == null` y **no pasaba nada**.

---

## 2 · «Medir» mide ahí mismo (punto 2)

`igImgVisorMedir` **ya no saltea al estudio**. Hasta este lote cerraba el visor, abría el detalle
del informe y dejaba un `toast` con instrucciones: el botón que dice «Medir» no medía, pedía que
el médico fuera a medir a otro lado.

**Cómo consigue la escala**, en este orden:

1. **imagen de un estudio guardado** → se lee el slot con `igImgBlobs(uuid)`; si trae `_dcmId`, se
   lee el **original DICOM** con `CeiboCine.leer` y se arma con `_cineDesdeRegistro`. Es
   exactamente lo que `medFijaClic` hace dentro del estudio, por el mismo par de dueños; lo único
   que cambia es que acá el estudio no está abierto, así que `_medFijas` —que es memoria de la
   sesión— no lo tiene y hay que leerlo del disco.
2. **sin original, o imagen de la bandeja** → `_medLoopDeDataURL(url, nombre)`, que arma un «loop»
   de un cuadro con `regiones: []`. Con cero regiones `_medAutoCalibrar` abre el modo calibrar,
   que es la decisión de Maicol del 2026-09-22 y el respaldo que la tira del estudio ya usa.
   Una imagen de la bandeja **siempre** va por acá: `dstABandeja` guarda el JPEG y no el DICOM.

`_medLoopDeDataURL` es **el constructor único** de ese «loop» de un cuadro: era el cuerpo de
`medImagenAbrir` y salió a su propio nombre porque ahora lo usan las dos puertas. Devuelve
`{loop, motivo}` y **no avisa solo**: los dos llamadores le hablan distinto al médico.

### Adónde escribe lo que se hace ahí — DECISIÓN DEL MÉDICO (2026-12-14)

**No se toca ningún estudio.** Se preguntó antes de escribir una línea, porque
`_capturaALaBiblioteca` escribe en el estudio **abierto** —su biblioteca de archivos, y si no
entra, en `imgSlots`, que sale en el PDF— y los círculos escriben en los **campos** del formulario
abierto: midiendo desde Guardados la imagen de un estudio guardado, el abierto puede ser el de
**otro paciente**.

| pieza | quién |
|---|---|
| la marca | `_cineNav.sinEstudio`, que pone `igImgVisorMedir` al abrir |
| la pregunta | `_medAjeno()` |
| el motivo, en una frase | `_medAjenoMotivo()` — **el dueño único**, lo leen el globo y el aviso |
| la captura | la salida temprana de `_capturaALaBiblioteca` → `_capturaASinEstudio` |
| el círculo apagado | `_medCircAjenoHTML(campo, rot)`, que usan `_medCircHTML` **y** `_simpCircHTML` |
| la guarda dura | `medCircTocar` **y** `medSimpCircTocar`, los dos escritores |

⚠️ **LA MARCA VIVE DENTRO DE `_cineNav`, NO EN UNA VARIABLE PROPIA**, y de eso depende que no se
quede pegada: `_cineAbrir` reescribe `_cineNav` en **cada** apertura, así que abrir cualquier otra
cosa la suelta por construcción. Y `cineDescartar` la pone en `null` — **eso lo encontró el
control negativo de TC-1204 y no la lectura**: descartar la sesión no abre nada, así que la marca
sobrevivía al visor que la puso. Hoy no hacía daño; se arregló igual, porque es exactamente la
clase de bandera que `_clnkPorConfirmar`, `data-pop-mano` y `V.esFija` ya pagaron en este archivo.

⚠️ **LA GUARDA DURA VA ARRIBA DE TODO EN LOS DOS ESCRITORES**, y no sólo en el dibujo: el dibujo
decide cómo se ve y la guarda decide qué se escribe. Con la guarda sólo en `_medCircHTML`, un
círculo pintado **antes** de abrir desde Guardados seguiría escribiendo.

⚠️ **EL CÍRCULO SE APAGA, NO DESAPARECE** —decisión del médico—, y conserva `data-med-circ`, o sea
que el clic **llega**: con `disabled` el botón no emitiría evento y el médico tocaría el único
control que puede explicarle el bloqueo sin que pase nada. Es la misma razón por la que
`_anahiBoton` usa `aria-disabled`.

⚠️ **`_capturaASinEstudio` ESCRIBE EN LA MISMA BASE Y CON LA MISMA FORMA QUE `dstABandeja`**: un
registro con su `id` de prefijo `clnkb_`, su `recibida` y un `imgs` de una entrada con su
`dataURL` y su `thumb`. No hay un segundo almacén ni un segundo formato, así que la galería y el
cajón la ven sin una línea más. Su `origen: 'medicion'` **no** es uno de los dos que
`igBandOrigenTxt` conoce, y es a propósito: la hizo la app, no vino del pendrive ni del ecógrafo.

---

## 3 · «Agrandar» es sólo para mirar (punto 3)

Al tocar «📏 Medir» el visor de Guardados se **cierra** —el de medición es otro modal— y
`igImgVisorCerrar` ya llamaba a `igImgVisorGrande(false)` desde que existe. Al **cambiar de
imagen** con un triángulo lo hace `igVisorIr`, explícitamente.

---

## 4 · «Importar» y «Exportar» siempre visibles (punto 4)

El bloque «Datos» vivía **dentro** de `igSelSidePintar`, **después de su salida temprana**: con el
modo elegir apagado esa función hacía `return` y los dos botones **no se dibujaban**. Para
importar un pendrive había que prender un modo que no tiene nada que ver con importar.

Salió a **`_igDatosSidePintar(cont)`** y la llaman las **dos** salidas.

- **Importar**: siempre activo. Llama a `mediosPick(true)` — la **misma** pregunta de destino.
- **Exportar**: siempre visible; activo sólo con imágenes elegidas. Apagado lleva
  `aria-disabled`, opacidad y **la ayuda corta** debajo (`#ig-datos-ayuda-exp`).
- **«Para Anahí»** queda como estaba, pegado a Exportar.

⚠️ **LA AYUDA TIENE UN SOLO DUEÑO** (`AY_EXP`) y la leen las **tres** superficies: el globo del
botón, el renglón de abajo y el aviso del toque.

⚠️ **EL AVISO DEL TOQUE VA TAMBIÉN POR `toast`, Y LO DESTAPÓ TC-1206 (B3)**: `#ig-sel-res` lo
pinta `igSelSidePintar` **dentro** de su rama del modo elegir, así que con el modo apagado —que es
justo cuando este botón está apagado— ese nodo **no existe** y el mensaje no tenía dónde salir.

---

## 5 · Los triángulos, en los dos visores (punto 5)

### En el visor de la biblioteca del estudio

| pieza | quién |
|---|---|
| de qué lista salió la imagen | `_cineNav`, **tercer argumento** de `_cineAbrir(loops, puerta, nav)` |
| la lista | `_cineNavLista()` — los índices de `imgSlots` con `dataURL` y sin `videoId` |
| si se ven y cuál está apagado | `_cineNavSync()` — **el dueño único**, con el botón PDF |
| el movimiento | `_cineNavIr(d)` → `medFijaAbrirIdx(idx)` |
| la puerta única de apertura | `medFijaAbrirIdx(idx)`, la cola que `medFijaClic` tenía adentro |
| los enganches del sync | `_cineCargarLoop` (los dos caminos en que la imagen cambia) y `_vAccionesSync` (montar y quitar un panel) |
| el marcado | `cine-imgml` / `cine-imgmr`, con `cine-imgant` / `cine-imgsig` |

⚠️ **ES «todas las del estudio, estén o no en el PDF»** por construcción: `imgSlots` **es** la
biblioteca y `#img-pdf-grid` es un **subconjunto** suyo —el que no tiene `noPdf`—, así que
recorrer `imgSlots` ya cumple sin mirar esa marca. Lo mide TC-1205 (A3) con una imagen fuera del
PDF adentro de la lista.

⚠️ **LOS VIDEOS QUEDAN AFUERA**: un MP4 no se abre en este visor —`medFijaClic` lo rechaza con su
motivo, porque no trae escala—, así que un triángulo que llevara a uno prometería lo que el método
no hace.

⚠️ **EL ARGUMENTO VA EN `_cineAbrir` Y NO EN UNA VARIABLE QUE EL LLAMADOR ESCRIBA ANTES**: esa
función **suelta** el estado de la apertura anterior, así que una marca puesta de afuera se
perdería o —peor— sobreviviría a una apertura que no la puso. Las doce puertas que llaman con dos
argumentos lo dejan en `null`, o sea **sin triángulos**, que es la conducta de siempre.

⚠️ **CON DOS VISTAS ABIERTAS NO SE DIBUJAN**, y es una decisión declarada: con dos imágenes lado a
lado «la imagen anterior de la lista» no dice cuál de las dos se mueve. Queda en **L41-b**.

⚠️ **EL GLIFO ES UN TRIÁNGULO LLENO (◀ ▶) Y NO EL CHEVRON (‹ ›) DE LAS FLECHAS DE CUADRO**, que
viven en el racimo de abajo a la derecha: son dos navegaciones distintas y con el mismo dibujo no
se distinguirían.

⚠️ **NO LLEVAN `_vRepetirCuadro`**: mantener apretado pasa **cuadros** de seguido, que es barato;
pasar **imágenes** de seguido reabriría el visor decenas de veces.

### En el visor de Guardados

| pieza | quién |
|---|---|
| la lista plana, en el orden en que se pinta | `_igGalOrden`, que escribe `igImgPintar` |
| en qué posición está lo abierto | `_igVisorPos()` |
| si se ven y cuál está apagado | `igVisorNavSync()` |
| el movimiento | `igVisorIr(d)` |
| el marcado | `#ig-imgv-ant` / `#ig-imgv-sig`, clase `.ig-img-nav` |

⚠️ **`_igGalOrden` NO LLEVA LOS CINELOOPS**, y es una decisión declarada: este visor no los
muestra —los abre `cineAbrirGuardado`, que es **otro** visor—, así que un triángulo que cayera en
uno sacaría al médico de la pantalla en la que está navegando, sin forma de volver a la lista. Y
es la lectura que la propia app sostiene: su pie los cuenta aparte. Queda en **L41-d**.

⚠️ **LA NOTA TIPEADA SE GUARDA ANTES DE MOVERSE**: el `blur` del textarea no dispara cuando se
cambia de imagen con un botón de la misma pantalla, que es la misma razón por la que
`igImgVisorCerrar` la guarda. Sin eso, escribir una nota y tocar el triángulo la perdía.

⚠️ **EN MODO TAPA NO SE NAVEGA**: es un paso de la exportación del PPT sobre **una** imagen
elegida, y pasar a otra dejaría el rectángulo negro de ésta sobre aquélla.

### En los dos: los extremos y el teclado

**En los extremos no hay vuelta al principio**: el botón se **apaga** —`aria-disabled` y opacidad,
nunca sólo el color— y la función devuelve `false`. `cineLoop`, que es la navegación por
**cineloop** de una importación, **sí** da la vuelta (`% D.loops.length`): son dos navegaciones
distintas y el pedido pide cosas distintas de cada una.

**Las flechas del teclado quedan SÓLO para los cuadros.** Este lote **no agrega un solo atajo de
teclado**: cero `keydown` en el diff. Lo mide TC-1205 (F1) y (F2).

⚠️ **EL PRECIO DE LOS TRIÁNGULOS, DECLARADO Y MEDIDO**: son 44×44 px de área de **botón** a media
altura de cada costado de la imagen, o sea 3.872 px² que mientras se mide **no** son área de
medición. P11 ya declaró el mismo precio para las cuatro esquinas; acá cae peor, porque el costado
a media altura sí lleva anatomía. La alternativa —sacarlos afuera de la imagen— es justo lo que el
pedido no quiere. Queda en **L41-a**.

---

## 6 · El botón «PDF» del visor de la biblioteca (punto 6)

`ibtn('cine-pdfb', …)`, en el racimo de arriba a la derecha (`cine-imgtr`), debajo de los de
tamaño, columna, pantalla completa y solo-video.

⚠️ **MISMO COMPORTAMIENTO Y MISMO ESTADO QUE LA PASTILLA DE LA MINIATURA**, y es literal: el
estado lo **lee** `_imgEnPdf` y lo **cambia** `imgTogglePdf`, los dos dueños que la celda ya usa.
No hay un segundo booleano que pueda discrepar, y por eso **la miniatura acompaña sola** —
`infMinQuitarCaptura` / `infMinReincluir` repintan la grilla—. Lo mide TC-1205 (C1) a (C3) en las
**dos** superficies a la vez.

⚠️ **SÓLO SE DIBUJA CON EL VISOR ABIERTO DESDE LA GRILLA DEL ESTUDIO**: sin `_cineNav` no hay slot
al que referirse, así que **en el visor de Guardados no aparece** —«ahí no hay PDF», que es el
pedido—. Lo decide `_cineNavSync`, su dueño único, y lo mide TC-1205 (E2).

⚠️ **LOS COLORES SON LOS DE LA PASTILLA**: verde con tilde cuando está en el PDF, y el negro
semitransparente con un `+` cuando no. El estado va además en el `title` y en el `aria-pressed`.

---

## 7 · Lo que NO se tocó (punto 7)

Los botones de las miniaturas —`＋ PDF`, el selector de calidad media/original y el tacho— quedan
**exactamente** como están, y está medido: TC-1205 y la sonda cuentan 42 pastillas, 42 tachos y
126 radios, idénticos en los dos árboles. El color azulado de algunas miniaturas es una prueba del
médico y **no se tocó**.

---

## 8 · Los ids nuevos, contra los barridos destructivos

| id | lo crea | contra los 26 `id$=` | contra los 9 `id^=` |
|---|---|---|---|
| `cine-imgml`, `cine-imgmr` | la plantilla, prefijado por vista | no cae | no cae |
| `cine-imgant`, `cine-imgsig` | `ibtn`, prefijado por vista | no cae | no cae |
| `cine-pdfb` | `ibtn`, prefijado por vista | no cae | no cae |
| `ig-imgv-ant`, `ig-imgv-sig` | el marcado | no cae | no cae |
| `ig-imgv-asig`, `ig-imgv-az` | el marcado | no cae (**`-az` no es `-aviso`**) | no cae |
| `ig-datos-ayuda-exp` | `_igDatosSidePintar` | no cae | no cae |

⚠️ **NINGUNO ENTRA A `_CINE_COMPARTIDOS`, y es correcto**: los cinco del visor son **por vista** y
los emite la plantilla con su prefijo. Esa lista es para los ids del **modal**, y meter uno de
vista ahí haría que `_medEl` devolviera el de la vista A desde la B — el revés exacto del defecto
que el lote 37 pagó con `cine-minimizar`.

⚠️ **Y NINGUNO TERMINA EN `-aviso`**, que es el barrido de `limpiarCampos` que PANT-30 pagó con
`doc-aviso` y el lote 14 esquivó renombrando `cine-cal-nota`.

---

## 9 · Los casos

| caso | qué fija |
|---|---|
| **TC-1202** | punto 1: la celda en la galería con su marca, el pie que la cuenta aparte, el visor con su franja, «Asignar» en lugar de «Ir al estudio», los tres controles escondidos y el cartel azul |
| **TC-1203** | puntos 2 y 3: Medir no saltea, el visor de medición abre, el agrandado vuelve al normal, el círculo apagado con su motivo y en gris, y que tocarlo **no escribe** en el campo del informe |
| **TC-1204** | punto 2: la captura queda en «Imágenes guardadas» sin estudio y **no entra una sola imagen** al estudio abierto |
| **TC-1205** | puntos 5 y 6: la lista con la imagen fuera del PDF adentro, los dos extremos apagados sin vuelta, el botón PDF en las dos superficies, los triángulos con Medir prendido, el control de que **sin lista no se dibujan**, y las flechas del teclado moviendo cuadros |
| **TC-1206** | puntos 4 y 9: Importar y Exportar sin prender nada, la ayuda corta, y el censo, el Excel y la grilla del PDF **quietos** |

⚠️ **TRES TRAMPAS DE MÉTODO QUE ESTOS CASOS PAGARON**, y las tres están escritas adentro:

1. **`showTab('guardados')` es parte de la escena.** Los oyentes del visor los cablea
   `igImgVisorCablear`, a esa la llama `igImgCablear`, y a esa la llama `showTab` al entrar a
   Guardados. Sin esa línea el visor se abre, se pinta y **ningún botón responde**: TC-1203 salía
   con seis condiciones rojas midiendo los oyentes en vez de la conducta.
2. **`imgSlots` se vacía por longitud y no con `push` sobre lo que haya.** `imgVaciar` deja un
   arreglo de ranuras **vacías**, así que empujar al final deja la imagen en el índice 8 y no en
   el 0: TC-1205 moría con un `TypeError` que apuntaba al botón y no a su propia escena.
3. **`showTab` lee el evento AMBIENTE del navegador** para marcar la pestaña activa, y con un
   `await` en el medio ese ambiente puede traer uno cuyo `target` es el documento, que no tiene
   `classList`: TC-1206 moría con un `TypeError` **dentro** de `showTab`. Queda en **L41-e**.

Y una cuarta, que es de esta casa y se pagó **tres veces en esta tanda**: **un acento grave dentro
de MI comentario, dentro del cuerpo de un caso o de una sonda, cierra el template literal** y el
archivo deja de parsear con un error que apunta a la apertura. Lo único que lo caza es
`node --check`.

---

## 10 · La sonda

`scripts/_probe_l41.mjs` mide los nueve puntos de la verificación en Chrome real, con A/B contra
el árbol anterior: **siembra un estudio de 42 imágenes**, usa la **puerta real del pendrive**
(`dstDesdePendrive` + el botón «🖼 Adjuntar a imágenes guardadas» del cartel de destino) y deja
todo en el perfil efímero de Playwright — **no toca un solo archivo del médico**.

⚠️ **CIERRA `#modalAvisoEco` ANTES DE MEDIR NADA**: ese aviso es `fixed` con z-index por encima de
400, así que `_cineCapaEncima()` lo ve y el oyente de las flechas del visor le cede el paso. Con
el aviso abierto las flechas **no mueven cuadros en ninguno de los dos árboles**, y el caso del
teclado mediría ese aviso en vez de la navegación.
