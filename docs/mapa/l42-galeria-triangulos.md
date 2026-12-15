# Mapa · lote 42 PARTE A — la lista de la galería, las imágenes sin estudio en «Elegir» y los triángulos de 32 px

Armado sobre el sello `v20261215-1212` (md5 `7e5a29da`). **Sin números de línea a propósito**: la
línea cambia en cada edición, el nombre de la función no.

---

## 1 · La lista de navegación de Guardados, y por qué es UNA sola

`_igGalOrden` es la lista plana de la galería de «Imágenes guardadas»: la escribe `igImgPintar` en
el **mismo** recorrido con el que arma los grupos de mes, así que su orden **es** el orden en que se
ven las celdas, por construcción y no por una segunda ordenación que pueda divergir. Cada entrada
lleva `{uuid, idx, n, band, bandK, loop, cineId}`.

**Desde el lote 42 lleva también los cineloops** (antes los salteaba con un `if (it.loop) return`).
Eso obliga a que la navegación sepa abrir **dos** visores distintos:

| la entrada es… | la abre | el visor |
|---|---|---|
| fija de un estudio | `igImgVisorAbrir(uuid, idx, n, false)` | `#ig-imgv-ov` |
| fija sin estudio | `igImgVisorAbrirBandeja(band, bandK)` | `#ig-imgv-ov`, en modo «sin estudio» |
| cineloop de un estudio | `cineAbrirGuardado(cineId, nav)` | `#cine-ov` |
| cineloop sin estudio | `clnkbVer(band, 'loop', bandK, nav)` | `#cine-ov` |

### `_igGalIr(n)` es el dueño único del salto

Las **dos** superficies que mueven la lista delegan en él: `igVisorIr(d)` —los triángulos del visor
de Guardados— y `_cineNavIr(d)` —los del visor de cineloop—. Sin ese dueño habría dos
implementaciones del mismo salto, y la que se olvide de cerrar el otro visor deja los dos abiertos.
`_igGalIr` cierra el que no corresponde **antes** de abrir (`igImgVisorCerrar` o `cineDescartar`) y
devuelve `false` si la entrada no se puede abrir, en vez de dejar la pantalla en blanco.

Ayudantes: `_igGalLargo()` (el largo, para los extremos) y `_igGalPosLoop(cineId, band, bandK)` (la
posición de un cineloop, que es lo que `igImgThClic` necesita para que tocar su celda entre a la
lista en el lugar correcto y no en el 0).

### El contexto viaja como ARGUMENTO, no como variable previa

`_cineAbrir(loops, puerta, nav)` lo recibe como **tercer argumento**. No puede ser una variable que
el llamador escriba antes de llamar, porque `_cineAbrir` **suelta** el estado de la apertura
anterior: una asignación previa se perdería. Las doce puertas que llaman con dos argumentos lo dejan
en `null`, o sea **sin triángulos**, que es la conducta de siempre.

`_cineNavLista()` tiene dos ramas: con `tipo === 'estudio'` devuelve los índices de `imgSlots` con
`dataURL` y sin `videoId` (la biblioteca del estudio); con `tipo === 'galeria'` devuelve
`0..._igGalLargo()-1`. `_cineNavSync` cambia los rótulos a «Anterior/Siguiente de la lista» en modo
galería. **El botón PDF queda oculto ahí**, y es por construcción: `slot` sólo se busca con
`tipo === 'estudio'`, porque en la galería no hay PDF al que agregar.

⚠️ **La nav de galería lleva `sinEstudio: true`.** Eso extiende al visor de cineloop la decisión del
médico del 14/12 —medir desde Guardados no escribe en ningún estudio— y **cambia la conducta del
lote 41**, donde esa ruta sí escribía en el estudio abierto. Declarado en **L42-c**.

### En los extremos no hay vuelta al principio

El botón se **apaga**, en la opacidad y en `aria-disabled`. `cineLoop` —la navegación por **cuadro**
dentro de un loop— sí da la vuelta: son dos navegaciones distintas y el pedido pide cosas distintas
de cada una. **Las flechas del teclado siguen moviendo sólo los cuadros**: el lote no agrega un solo
`keydown`.

---

## 2 · Las imágenes sin estudio en «Elegir imágenes»

### La clave es de TRES partes

`_igSelPos(uuid, idx, cineId, band, bandClase, bandK)`: una entrada sin estudio se identifica por
**envío + clase + índice**, las tres. Con dos partes, la imagen 0 y el cineloop 0 del mismo envío
serían la misma entrada; con el envío solo, todo un envío sería una. `igSelToggle` arma la entrada
con `band`/`bandClase`/`bandK` y **sin** `uuid`/`idx`, que es lo que la distingue de una de estudio
en los cinco consumidores.

`igSelCuenta` devuelve además `sinEst` y `sinEstLoops` y las **nombra aparte** («1 imagen sin
estudio»); `igSelOrigenes` las excluye, porque no tienen un estudio de origen que nombrar.
`igSelAdornar` usa la clave de banda para la tilde, y la rama de la celda sin estudio de
`igImgLlenarMes` ahora la llama.

### Mover, no copiar

Una imagen de un estudio se **copia** a otro (sigue en el de origen). Una sin estudio se **MUEVE**:
`clnkbAsignar(id, inf, items)` recibe la lista de índices, la filtra y deduplica contra el registro
**recién leído** —no contra el que el llamador tenía— y al final quita **sólo esas** entradas con
`clnkbBorrarVarias(id, _it, {n, nLoops})` en vez de `clnkbBorrar(id)`. Si el envío queda vacío,
desaparece solo. `_igSelBandPorEnvio(lista)` es el dueño único del agrupado por envío, y
`_igSelBandLargos(id)` da los `esperados` que `clnkbBorrarVarias` necesita para no borrar de más.

Los tres destinos y lo que dicen:

| acción | las de estudio | las sin estudio |
|---|---|---|
| `igSelAlAbierto` | copia | **mueve**; el toast y `igSelRes` lo distinguen |
| `igSelAGuardado` | copia | **mueve**; la confirmación nombra el estudio, la fecha y la cuenta, y dice cuál se copia y cuál se mueve |
| `igSelEliminar` | borra del estudio | sale del envío; el «de quién» dice ««Sin estudio»» |
| `igSelExportar` | entra al sobre | **no entra**, y lo avisa (**L42-a**) |

`igSelAGuardado` con sólo imágenes sin estudio deja el «de» **vacío** en vez de decir «0 estudios», y
`igSelAlAbierto` tiene una rama `soloBand` con salida temprana.

### El alcance, en el visor

`igVisorAsignarAlcance(id, k)`: con **un** archivo en el envío va derecho al destino; con más, abre
«🖼 Sólo esta imagen» / «🗂 Todo el envío» / «Cancelar». «Sólo esta» llama a `clnkbAsignar` con la
lista de un índice, o sea **el mismo camino** que la elección múltiple.
`clnkbAsignarPreguntar(id, items)` cuenta sólo lo seleccionado.

---

## 3 · Los triángulos de 32 px

Dos reglas, una por visor: `.ig-img-nav` y `#cine-ov .cine-imgb.cine-b-nav`, las dos con `width`,
`height`, `min-width` y `min-height` en 32 px. **Ganan por especificidad** al piso táctil global
(`button,…{min-height:44px;min-width:44px}`, que es 0-0-1). El círculo visible sigue en 26 px, y el
botón PDF (`.cine-b-pdf`) y los demás de `.cine-imgb` se quedan en **44** — lo fija el control (C3)
de TC-1210.

**No se esconden al medir**, por decisión del médico, con el precio declarado en **L41-a / L42**: el
área de botón baja de 3.872 a 2.048 px², y esos píxeles a media altura de cada costado siguen sin
ser área de medición.

⚠️ **`check_mobile.js` no los ve**, y no es un olvido: nacen con `display:none` y el barrido no abre
los dos visores, así que la cifra de celular queda en su línea base de 38 ALTA.

---

## 4 · Las trampas que esta parte pagó

- **`showTab('guardados')` es parte de la escena.** Los oyentes del visor los cablea
  `igImgVisorCablear`, a esa la llama `igImgCablear`, y a esa la llama `showTab`. Sin esa línea el
  visor abre, pinta y **ningún botón responde**.
- **Un caso que mide geometría tiene que PINTAR primero.** TC-1210 salía rojo midiendo los
  triángulos sin haber pintado la galería: estaban en `display:none` y su caja daba **0×0**, o sea
  «no miden 32» sobre un CSS correcto. El denominador (B0) ahora exige que se **vean**.
- **Un acento grave dentro de un comentario propio, dentro del cuerpo de un caso, cierra el template
  literal** y el archivo deja de parsear con un `SyntaxError` que apunta a la apertura del caso. Se
  pagó **dos veces** en esta parte; lo único que lo caza es `node --check`.
- **Una guarda que sólo pide piezas nuevas hace que el caso caiga en la línea base por la guarda y
  no por conducta.** Las cuatro se reescribieron para pedir sólo piezas presentes en los dos
  árboles.
- **Un control negativo que depende del orden de las escenas no es un control.** El del teclado de
  TC-1207 caía también en la base por una espera fija de 1200 ms sobre un visor frío; pasó a esperar
  **por condición**.
- **Una mutación que sobrevive puede ser un hueco real.** La 07 —«el cineloop de un ESTUDIO abre sin
  la lista»— sobrevivió porque el caso llegaba a ese cineloop por el **triángulo** y nadie medía el
  toque sobre su propia celda. Se agregaron (CC2)/(CC3) y murió.
