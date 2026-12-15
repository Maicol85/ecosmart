# Lote 43 — el visor CHICO de un cineloop, la etiqueta del abanico en el disco, el guardia de
# version y el aviso de cambio de dia

Mapa de la tanda del **2026-12-15** (lote 43), sobre el arbol sellado `v20261215-1920`.
Linea base: `7f78bbd`, el cierre de la **PARTE B del lote 42**.

> Los mapas no guardan numeros de linea a proposito: la linea cambia en cada edicion, el nombre
> de la funcion no. Se busca con `grep -n "nombre" index.html`.

---

## 0. Que vino a arreglar, y cual era la causa REAL

El medico reporto tres cosas sobre el sitio publicado (`ecosmart.ceibomed.com`):

1. **«El abanico no se aplica»** — importaba el loop del GE por «Archivos del estudio» y el visor
   lo mostraba RECTANGULAR, con el cartel «Vista sin forma de abanico», en el mismo archivo que
   la Parte B del lote 42 habia medido con error **0 px**.
2. **«Un loop se abre directo en el visor grande de medir, sin los triangulos a mano.»**
3. **«Con los triangulos se traba en la ultima imagen de un dia.»**

**La causa de (1) NO era el camino de importacion, y se midio antes de tocar nada.** Las tres
mediciones que la fijan:

| que se midio | resultado |
|---|---|
| `curl` del sitio publicado | **14.961.097 bytes**, md5 `722d7336`, sello `v20261215-1304`: el lote 42 **esta publicado** |
| el camino real en Chrome contra el sitio, con `setInputFiles` sobre el `<input>` de verdad | abanico **651x552**, etiqueta «Vista de abanico reconstruida e interpolada», 9 cuadros |
| el mismo camino contra `ad73473` (lote 41) | **«Vista sin forma de abanico»**, `geAba:null`, lienzo **548x123** — el sintoma, palabra por palabra |

O sea: **la pestaña del medico estaba corriendo el lote 41.** Su pie decia `v20261214-2257`, que
es el sello de `ad73473`. No hay service worker ni appcache en esta app (**cero** apariciones);
GitHub Pages sirve con `cache-control: max-age=600` y ETag, asi que una pestaña abierta de antes
se queda con el HTML viejo hasta que alguien recarga.

⚠️ **PERO BUSCANDO ESO APARECIO UN DEFECTO DE VERDAD, en el camino de APERTURA —que es el que el
medico sospechaba—:** `_cineRegistro` **no guardaba la geometria**, asi que un abanico **guardado
y reabierto** desde «Archivos del estudio» volvia **sin una sola advertencia**. Medido antes:
etiqueta solo con el nombre, y los tres renglones del texto del visor en `false`
—«reconstruida», «calibrar» y «recomprime»—. Eso **no** es cache: pasa en el arbol de hoy.

**Y (3) NO SE REPRODUJO**: ver el § 4.

---

## 1. (B) El nivel CHICO del visor de cineloop

**Decision del medico, textual:** «al tocar un loop se abre CHICO, como las imagenes fijas: el
video se ve y se reproduce en esa misma ventana, con los triangulos de ir y venir (32 px, ya
existentes) y sus controles de reproduccion. El visor grande se abre recien cuando toco Medir.»

### 1.1 El estado es una CLASE, y se DERIVA

- **`cine-chico`**, en `#cine-ov`, al lado de las otras tres: `cine-min` (modo minimo),
  `cine-max` (tamanio grande) y `cine-fs` (pantalla completa del sistema).
- **Nadie la escribe a mano.** La pone `_vModoSync` en una linea:
  `const chico = !midiendo && _cineChicoPide()`. De ahi salen las dos mitades del pedido sin un
  segundo booleano: «el grande sale recien al tocar Medir» es `midiendo => NO hay chico`, y «al
  salir de medir vuelve al chico» es `!midiendo => chico otra vez`.
- **«En el mismo lugar de la lista» es por construccion**: medir no toca `_cineNav`, que es quien
  sabe en que posicion esta parado el visor.

### 1.2 `_cineChicoPide()` — quien lo pide, y quien NO

```
_cineNav && _cineNav.tipo === 'galeria'
```

⚠️ **La condicion es el TIPO y no `sinEstudio`**, y es a proposito: el «📏 Medir» de una imagen
sin estudio (lote 41) abre con `{tipo:'guardados', sinEstudio:true}`, y **ese gesto tiene que
abrir GRANDE** — el medico pidio medir, no mirar. Lo fija el control negativo (D) de TC-1217.

**Alcance declarado:** hoy el chico es **solo** para el cineloop tocado en la galeria de
«Imagenes guardadas». Un cineloop abierto desde la biblioteca de un estudio, desde la vista
previa o desde el pendrive sigue abriendo como siempre (**L43-c**).

### 1.3 Las tres reglas de la hoja, y por que son tres

```css
#cine-ov.cine-chico:not(.cine-max):not(.cine-fs) { --cine-imgh: min(70vh, 390px); }
#cine-ov.cine-chico:not(.cine-max):not(.cine-fs) > #cine-modal { max-width: 520px !important; }
#cine-ov.cine-chico:not(.cine-max):not(.cine-fs) [id$="cine-col"] { display: none !important; }
```

- **Los 520 px y el tope de alto salen de MEDIR el visor chico de una fija**, que es el patron que
  el pedido nombra: `.ig-img-md` mide **492x531** con su imagen en **460x345**.
- **El `!important` del ancho es obligatorio**: el tope de `#cine-modal` vive en un estilo **EN
  LINEA** (`max-width:1500px`), y una regla de hoja no le gana a uno en linea sin el.
- **Manda el ANCHO y no el alto.** La primera version ponia `min(40vh, 345px)` copiando el alto de
  la fija, y medido daba **250 px** de imagen en una ventana baja contra los 460 de la fija: el
  alto en vh encoge con la ventana y el ancho del modal no. Hoy el tope de alto es holgado
  (`min(70vh, 390px)`) y quien decide es el modal.
- **Se esconde `[id$="cine-col"]` y NO su ranura.** La ranura del cajon (`cine-der-slot`) vive
  **dentro** de la columna, asi que esconderla no devuelve un pixel. Y **`cine-col` es un id
  prefijado por vista**, no una clase: `.cine-col` no empareja con nada.
- **El `:not(.cine-max):not(.cine-fs)` es explicito**: con la misma especificidad ganaria la
  ultima regla del archivo, y eso no se deja librado al orden. Lo mide TC-1217 (C5b), que compara
  el `--cine-imgh` vigente maximizado contra el del chico.

### 1.4 Lo que NO se reencaja, y por que

⚠️ **ESTE LOTE ESCRIBIO UN `_vReencajar()` AL CAMBIAR DE NIVEL Y DESPUES LO RETIRO**, porque esta
medido que no hacia nada: no hubo forma de matar la mutacion que lo quitaba.

- la caja de la imagen se encaja con **formulas** —el envoltorio lleva
  `calc(var(--cine-imgh) * proporcion)` y `max-height: var(--cine-imgh)` en linea—, asi que se
  resuelve sola al cambiar la clase;
- lo unico que `_vReencajar` escribe en **pixeles** es la capa de marcas (`_medPintar` la calza
  contra la caja del canvas), y en la **unica** transicion que existe hoy —entrar y salir de
  medicion— esa capa la repinta `medToggle`/`_medEstado`, que es lo que mueve `midiendo` en
  primer lugar. Medido: `cine-med` vuelve del grande con su ancho en linea **ya recalzado**, con
  el renglon y sin el.

**Si alguien agrega un camino que cambie el chico sin tocar la medicion, ESE camino tiene que
reencajar: aca no hay red.** Lo vigila TC-1217 (C3c).

---

## 2. (A) La etiqueta del abanico VIAJA al disco

`_cineRegistro(uuid, loop, poster, idFijo)` guarda hoy dos claves mas:

| clave | que lleva |
|---|---|
| `geVista` | la etiqueta: «Vista de abanico reconstruida e interpolada», «Vista sin forma de abanico» o vacia |
| `geAba` | **cuatro numeros**: `ns`, `nl`, `gradosSector`, `profMM` |

`_cineDesdeRegistro(r)` las repone **solo si estan**, que es lo que deja a un registro viejo sin
etiqueta en vez de inventarle una (controles (D) de TC-1215).

⚠️ **NO se guarda el plan del remapeo entero**, y es una decision: el plan trae las tablas de
coordenadas con las que se rearma, que pesan y que **ya no hacen falta** —los cuadros guardados
estan rearmados—. Lo que el texto del visor necesita son esos cuatro numeros. Lo fija la mutacion
que guarda el plan completo.

⚠️ **Y NO PROMETE ESCALA**: `d.regiones` sigue vacio en los dos caminos. La escala es el proximo
lote; el visor sigue pidiendo calibrar a mano.

**Un cineloop guardado ANTES de este lote vuelve sin etiqueta y no hay migracion posible**: el
registro no tiene de donde sacarla —el DICOM original ya no esta—. Queda en **L43-b**.

---

## 3. (A) El guardia de version vuelve a preguntar

Hasta este lote `ecoChequearVersion()` se disparaba **una sola vez**, en el `DOMContentLoaded`:
una pestaña abierta de ayer no se enteraba nunca de que habia una version nueva. Eso es lo que
dejo al medico trabajando sobre el lote 41 sin saberlo.

- **`ecoVersionRechequear()`** es el dueño unico del reintento. Tres guardas, en este orden: no
  pide si el aviso **ya esta puesto** (`#eco-ver-banner` visible), no pide si paso menos de
  `ECO_VER_VENTANA_MS` (**10 min**) desde el ultimo, y recien entonces llama a
  `ecoChequearVersion()`.
- **Dos disparadores**: `visibilitychange` —solo cuando la pestaña vuelve al frente— y un
  `setInterval` de `ECO_VER_CADA_MS` (**30 min**).
- `_ecoVerUltimo` se siembra en el `init()` con el chequeo de arranque, asi que volver al frente
  a los dos minutos **no** dispara un segundo pedido.

⚠️ **La DECISION de si una version es mas nueva no se toco**: sigue siendo `ecoVersionMasNueva`,
con su mismo criterio. Lo que cambia es **cuantas veces se pregunta**. Lo fija el bloque (D) de
TC-1216, que compara contra `ECO_BUILD_MS`.

---

## 4. (C) El cambio de dia en la galeria — lo que NO se reprodujo

**El pedido pedia primero reproducir y contar cual es la regla actual. La regla actual YA CRUZA
de dia**, medido en cuatro escenarios y en los **dos** arboles (el de hoy y `ad73473`):

```
00d115:0, 00d115:1, 00d114:0, 00d114:1, B:a:0, B:a:1, B:b:0, B:b:1, 00d011:0, 00d011:1, [apagado]
```

La caminata completa cruza **estudios**, cruza los envios **«Sin estudio»**, cruza **meses** y se
apaga sola en el ultimo. O sea que «se traba en la ultima de ese dia» **no se pudo reproducir**, y
el caso TC-1218 lo deja fijado por el lado contrario: su condicion **(D1)** —«no se traba»— pasa
**tambien contra la base**, que es la prueba de que el sintoma no existia ahi.

Dos cosas que conviene saber al leer esto:

- **Los grupos de la galeria son por MES** (`igMesLbl`), no por dia. Lo que el medico ve como «un
  dia» es un estudio dentro de un mes.
- **`_igGalOrden` lleva todo aunque los meses esten cerrados** (`celdas: 0` y la navegacion igual
  funciona), asi que los triangulos pueden pasar por imagenes que no estan dibujadas.

### 4.1 Lo que si faltaba: que el cambio de dia SE VEA

- **`#ig-imgv-dia`**, un renglon debajo de la franja de datos del visor chico de imagenes.
- **`_igVisorDiaSync(fecha)`** es su dueño unico: avisa **solo** si hay una fecha anterior y es
  **distinta**, y devuelve si hubo cambio. La fecha se guarda en `_igVisorDia`.
- Lo llaman las **dos** puertas: `igImgVisorAbrir` con `inf.fecha_estudio`, e
  `igImgVisorAbrirBandeja` leyendo `_igBandIndice` por `id` y usando `recibida || ts` recortado a
  10 caracteres —que es la unica fecha que tiene una imagen sin estudio—.
- **`igImgVisorCerrar` la suelta.** Sin eso, la proxima apertura avisaria un cambio de dia que
  nadie hizo. Lo fija TC-1218 **(F1)**, que reabre una de **otro** dia que la ultima vista: con
  la del mismo dia, la fecha pegada y la nueva coinciden y la condicion pasa con el arreglo
  puesto **y** sin el.

⚠️ **El aviso vive en `#ig-imgv-ov` y NO en el visor de cineloop**: cruzando a un cineloop con los
triangulos, el cambio de dia **no** se anuncia. Queda en **L43-d**.

⚠️ **RIESGO DECLARADO, que el propio pedido anticipaba: la lista YA mezcla pacientes.** La
galeria de «Imagenes guardadas» agrupa por mes, no por paciente, y la navegacion con triangulos
—la de antes de este lote— ya cruza de un estudio al siguiente, o sea **de un paciente a otro**.
Este lote **no lo introdujo y no lo cambio**: lo unico que agrega es que el salto de dia se vea.
Decidirlo es del medico; queda en **L43-e**.

---

## 5. Los cinco casos

| caso | que fija |
|---|---|
| **TC-1214** | (A) el camino **real** de importacion rearma el abanico: plan puesto, lienzo del tamanio del abanico, etiqueta a la vista y `regiones` en cero |
| **TC-1215** | (A) la etiqueta ida y vuelta al disco, con el control de un registro **viejo** y el del rectangulo del lote 40 |
| **TC-1216** | (A) el guardia vuelve a preguntar, con su ventana por los dos lados y callado con el aviso puesto |
| **TC-1217** | (B) el chico: clase, ancho, imagen no aplastada, triangulos de 32 px, reproduccion, el viaje a Medir y la vuelta, maximizar, y el control sin galeria |
| **TC-1218** | (C) la navegacion sigue cruzando de dia, el aviso sale **solo** al cruzar, y cerrar suelta la fecha |

Las fichas, con sus condiciones una por una, estan en `docs/mapa/tests-fichas-1214.md`.

⚠️ **TC-1214 NO cae contra `7f78bbd`, y esta declarado en su propio comentario**: en ese arbol el
camino real **ya** rearmaba el abanico —la causa era la pestaña vieja del medico—. Cae contra
**`ad73473`**, que es el arbol que el medico tenia: ahi da «Vista sin forma de abanico» y lienzo
537x192. Los otros cuatro caen contra `7f78bbd` por **condicion medida** y no por su guarda.
