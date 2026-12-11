# El corte de vínculo en las rutas de FONDO (lote 34, 2026-12-11)

Mapa de **quién avisa que CeiboLink dejó de reconocer este navegador**, cuándo y por dónde.
Complementa `docs/mapa/ceibolink-panel.md`, que tiene el panel entero; acá está sólo lo que el
lote 34 movió. Armado sobre el cierre del lote 34 y **sin números de línea** a propósito: la línea
cambia en cada edición, el nombre de la función no.

---

## 1 · El censo: cuáles de las 21 rutas con token corren SIN que nadie toque nada

`clnkPedir` manda el token sólo cuando el llamador pide `conToken: true`, y eso pasa en **21**
lugares. El reparto —resuelto resolviendo la función que encierra cada llamada **y** los llamadores
de cada función, no de memoria— es:

| corre | cuántas | cuáles |
|---|---|---|
| **en FONDO**, con Config cerrada | **4** | `clnkRevisarImagenes` (`/v1/imagenes`) · `clnkAvisarEquipoNuevo` (`/v1/equipos`) · `_clnkCargarNombresEq` (`/v1/equipos`) · el `/v1/imagenes` de `_clnkSondear` para el conteo final de la burbuja |
| por un **gesto** del médico | 17 | `clnkDesvincular`, `clnkComprobar`, `clnkAccionEquipo` (×4), `clnkGuardarAjustes`, `_clnkTandaGrupo`, `clnkCineConvertir`, `_clnkPrevBajar`, `clnkVistaPrevia`, `clnkConfirmarPersistidas`, `_clnkBorrarEnPuente`, el `traer()` de `clnkItems`, y las **tres lecturas del panel** (`clnkLeerConexion`, `clnkLeerEquipos`, `clnkLeerAjustes`) |

⚠️ **LAS TRES LECTURAS DEL PANEL NO SON DE FONDO, y es la clave de todo el lote.** Las dispara
`clnkLeerEstado`, al que el sondeo llega por `clnkRefrescar` — y `clnkRefrescar` tiene dos guardas
puestas: la **tarjeta a la vista** (`clnkPanelALaVista`, que mide la caja del nodo) y el agrupado de
400 ms. Con Configuración **cerrada** la primera dice no y **no sale un solo pedido**. Medido en el
A/B de reposo: con Config cerrada son **15 pedidos/min** y los quince son `/v1/estado`; con Config
abierta son **75**, repartidos 30 estado + 15 conexión + 15 equipos + 15 ajustes.

O sea que el lote 33 le puso dueño al corte **justo en las tres rutas que el médico no está mirando
cuando trabaja**.

## 2 · Los cuatro cableados, y cuál es el que importa

Las cuatro llaman a `clnkVinculoCortado()` **sólo con `r.estado === 401`**, después de chequear
`r.vigente` y nunca antes. El 503 y el 500 son problemas del puente que **no tocan la
autorización**: avisar ahí mandaría al médico a escribir un código por un error que se arregla solo.
El 404 ya salía antes en `clnkLeerConexion` —conector 1.0, se esconde y se calla—.

- **`clnkRevisarImagenes`** es **la que importa**: la llama `_clnkSondear` cada cuatro segundos en
  cuanto `/v1/estado` —que no lleva token— dice que hay imágenes esperando. Hasta el lote 34 su
  `!r.ok` volvía callado. **Cubierta por TC-1182 (A).**
- **`clnkAvisarEquipoNuevo`** es la otra rama, y `_clnkSondear` la llama **antes**: hasta que el
  médico decida, lo de un equipo nuevo está en cuarentena y no sale en la lista.
  **Cubierta por TC-1182 (C).**
- **`_clnkCargarNombresEq`** quedó cableada pero **no puede ser el PRIMER pedido con token de un
  camino de fondo**: sus tres llamadores son `clnkRevisarImagenes` —que ya pidió su propia lista— y
  `clnkTandaVistaPrevia` y `clnkVistaPrevia`, que son **gestos**; `clnkAvisarEquipoNuevo` **no la
  llama**. Lo que su cableado sí cubre es la **ventana entre los dos pedidos del mismo turno**.
  **Sin cobertura** → **L34-a**, donde está además el error que la primera versión de este mapa y
  del comentario tenían.
  ⚠️ Y su guarda pasó de `if (!r.ok || r.vigente)` a chequear **`vigente` primero**: con el módulo
  apagado no hay vínculo que cortar.
- **el `/v1/imagenes` de `_clnkSondear`** sí puede serlo —en ese turno el único pedido anterior es
  `/v1/estado`, sin token— pero su escena pide una tanda cerrada con la burbuja levantada:
  **sin cobertura** → **L34-b**.

## 3 · El toast: la única señal visible con Configuración cerrada

El ayudante gana un **paso 5**: un `toast`, **dentro del pestillo**, o sea uno por corte y no uno
cada cuatro segundos. Sin él, «avisar» sería escribir en un nodo que nadie ve hasta la próxima vez
que el médico entre a Configuración — y desde este lote el corte lo detecta justamente la ruta que
corre con el panel cerrado.

**Un toast y no un cartel propio**: el cartel tapa la pantalla y el médico ya dijo que no se la
tape. El toast es la señal de «andá a mirar»; el estado durable —la luz ámbar, la caja del código y
el aviso con la frase larga— vive en el panel, que es donde se arregla. Declarado en **L34-d**.

## 4 · El aviso del corte pasa a ser un ESTADO (L33-c)

Dos ayudantes nuevos, pegados al pestillo que leen:

- **`_clnkCorteVigente()`** — `!!_clnkCorteAvisado && !clnkVinculado()`. **Las dos mitades hacen
  falta**: el pestillo solo dice que el corte se anunció *alguna vez* en esta sesión, y
  `clnkVinculado()` dice si **hoy** hay token. Sin el pestillo, esto diría «cortado» en un navegador
  recién instalado que nunca se vinculó.
- **`_clnkCorteEscribir()`** — el **único dueño** del texto y de dónde se escribe. Lo llaman el
  ayudante (cuando el corte se detecta) y `_clnkVmsgLimpiar` (cuando el renglón se vacía con el
  corte todavía vigente). Vacía antes de escribir, porque `_clnkAviso` **apila**.

⚠️ **NO SE ARREGLA SALTEANDO EL VACIADO, y la diferencia es todo el arreglo.** `cfg-clnk-vmsg`
también guarda los mensajes de **resultado de una acción** —«El código no es correcto»— y ésos **sí**
se dan por leídos al abrir el panel, que es para lo que ese renglón está. Lo que `_clnkVmsgLimpiar`
hace es **vaciar igual y volver a escribir** el del corte si el corte sigue vigente. Se va solo al
vincular de nuevo, porque ahí `clnkVincular` suelta el pestillo **y** guarda el token, y las dos
mitades de `_clnkCorteVigente` caen a la vez.
Lo mide **TC-1183**, con su control negativo (D1): un código de cuatro cifras deja su mensaje, y
**ése** desaparece al reabrir.

⚠️ **Y `clnkActualizar` PASA POR EL MISMO VACIADO**, así que el aviso del corte tampoco se lo lleva
el botón «🔄 Actualizar» — lo fija TC-1183 (B1).

## 5 · El pestillo atraviesa los casos de la batería

`_clnkCorteAvisado` es por **sesión** a propósito: es lo que impide tres recuadros idénticos por un
mismo corte, porque el 401 llega por varias puertas y `_clnkAviso` hace `appendChild`. Pero la
batería corre los mil casos en **una sola página**, así que un caso que dispara el corte **se lo
gasta para todos los que vengan después**, y al siguiente el aviso no se le escribe.

Por eso se reponen **en el reset del runner** (`resetVisor`), y no en cada caso: con una línea por
caso, el que se olvide hereda el estado del anterior y falla con un diagnóstico que no apunta a su
propia causa. Es el mismo argumento que `ett_clnk_vistas`, `_medEscDudAvisado` y los overlays de
`borrConfirmar`.

## 6 · Lo que este lote NO tocó

- **la cadencia de cuatro segundos**, ni ninguna de las tres condiciones de `clnkSondeoDebe()`;
- **cero pedidos nuevos**: el A/B de reposo da **15 y 75 por minuto, idénticos** en los dos árboles,
  con `typeof _clnkCorteEscribir` como detector de que son dos;
- **`clnkMensajeError`**, que sigue borrando el token como efecto de borde → **L34-e**;
- **cero cortes clínicos, cero umbrales, cero fórmulas, cero bandas, cero campos guardados, cero
  columnas de Excel y cero ids nuevos.**

## 7 · Los casos

| caso | qué fija |
|---|---|
| **TC-1182** | (A) Config **cerrada** + 401 por `/v1/imagenes`: toast, token borrado, sondeo apagado, luz «Sin vincular», caja del código ofrecida, aviso en **un** recuadro, y el **detector** probado por las rutas (cero `/v1/conexion`, cero `/v1/ajustes`) · (B CONTROL) un **503** por la misma ruta **no** es un corte, con el denominador de que el 503 llegó · (C) el 401 por `/v1/equipos`, con cero `/v1/imagenes` |
| **TC-1183** | el aviso sobrevive a **dos** reaperturas de Config y a «Actualizar», sigue en un recuadro, se va recién al vincular de nuevo · (D CONTROL) un mensaje de **acción** sí se borra al reabrir |
| **TC-1184** | puente **apagado**: la luz pasa **sola** a «No responde» en un turno, el token **sobrevive**, el sondeo sigue vivo, sin toast · puente **reinstalado** con Config **abierta**: «Sin vincular», token borrado, sondeo apagado y **un** recuadro y **un** toast aunque el 401 llegue por tres puertas |

**A/B contra `1b2f5f7`**: los tres caen, y por **condiciones medidas** y no por su guarda de
denominador — TC-1182 por cuatro (sin toast, luz «Conectado v1.4.0», caja en `display:none`, y el
renglón mostrando todavía el «quedó vinculado» viejo, que es el retorno silencioso exacto),
TC-1183 por cinco (`hijos=0`: el aviso desaparecía al reabrir) y TC-1184 por una (el toast).

⚠️ **LAS GUARDAS DE TC-1182 Y TC-1183 SE ABLANDARON A PROPÓSITO, y es una lección de método.** La
primera versión pedía los ayudantes del lote 34 en el denominador, así que contra el árbol anterior
los dos caían con «este árbol es viejo» — que no discrimina **nada**. Hoy piden sólo
`clnkVinculoCortado`, que existe en los dos árboles.

## 8 · Trampas que este lote pagó

- **Un servidor estático con `writeHead(...).end(await readFile(p))` mata el proceso.** El
  `writeHead` corre **primero** y, si el `readFile` falla, el `catch` intenta un 404 sobre una
  respuesta ya empezada: `ERR_HTTP_HEADERS_SENT`. Se lee el archivo **antes** de mandar cabeceras.
  Lo pagó la primera corrida del A/B, porque el árbol base vive en el scratchpad y sus archivos de
  al lado no están ahí.
- **`pg.evaluate` con una cadena no admite un `return` pelado**: «Illegal return statement». Va
  envuelto en un IIFE.
- **El ancla del mutante que revierte el CAMBIO 3 empareja DOS veces**: la línea del 401 es idéntica
  en las tres lecturas del panel. Va como **tres pares** con contexto propio. Un ancla que empareja
  de más no es un ancla, y una mutación con un ancla que no empareja **sobrevive siempre**, que se
  lee igual que «no hay cobertura».
- **El `BT.join` de un insertador de casos agrega un acento grave en cada frontera**: el guardián
  contó **8** donde debían ser 6 y paró antes de escribir. Y el cierre de un caso es
  `` ` `` + `);`, no `` ` `` + `");`.
- ⚠️ **UN BARRIDO QUE ESCRIBE EL MUTANTE SIN `fsync` PUBLICA «SOBREVIVIÓ» SOBRE EL ÁRBOL SANO.**
  `io.open(...).write(...)` sin cerrar deja un archivo de 14,7 MB a merced de cuándo el recolector
  lo cierre, y la batería puede arrancar antes del volcado. La segunda pasada de este lote publicó
  **tres** falsos sobrevivientes —dos de ellos habían muerto en la primera—, y lo que los destapó
  fue **no creerle al barrido**: se aplicó una mutación a mano, se comprobó que estuviera en el
  archivo y el caso salió rojo. **Un «sobrevivió» falso se lee igual que «no hay cobertura»**, que
  es el peor error posible acá. El barrido escribe con `flush` + `fsync`, **relee y compara md5**, y
  comprueba que el ancla ya no esté; si algo falla, el veredicto es `NO CORRIÓ`.
- **Un mutante equivalente no es un hueco de cobertura, pero hay que demostrarlo.** Saltear el
  vaciado sobrevive porque `_clnkCorteEscribir` —el dueño único— limpia él mismo antes de escribir,
  así que la mutación mueve **dónde** se limpia y no el resultado: TC-1183 pasa entero con ella
  puesta, **contando los hijos del renglón**. Es el dueño único haciendo que un camino de más no se
  note.
