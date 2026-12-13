# Mapa · lote 39 — el cartel de llegada, la retención del puente, «Descartar» y la bandeja

Sello del árbol en que se escribió: **`v20261213-0257`**. Sin números de línea a propósito: la
línea cambia en cada edición, el nombre de la función no.

Cubre lo que la tanda del 13/12/2026 movió sobre el aviso de llegada de CeiboLink, a partir de los
cuatro defectos que el médico midió en el hospital con un **VINNO 6** real y el puente **1.5.7**.

| lo que hay que tocar | dónde está |
|---|---|
| cuándo se abre el cartel de llegada | `clnkRevisarImagenes` |
| qué sale del grupo antes de contar | `_clnkSacarRetenidas` y `_clnkSacarEspera` |
| los botones por forma del envío | `_clnkPreguntarQue` |
| el texto, con su singular y su plural | `_clnkAvisoTexto` y `_clnkRepesTexto` |
| «Descartar» | el tercer botón de `_clnkPreguntarQue` y `clnkDescartar` |
| la bandeja de lo pendiente | `_clnkEspera` y sus cinco dueños |
| el número de la burbuja | `clnkBurbujaBandeja` |
| cuándo el sondeo pide el inventario | `_clnkSondear` |

---

## 1 · El cartel de llegada SIEMPRE se abre

**Decisión del médico del 13/12, punto 1.** Hasta el lote 38 un envío de **cero nuevas** no abría
cartel: lo suprimía el lote 35 y el lote 36 le había agregado una excepción para el destino
`descartada`. Las dos se retiraron, con su lápida en `clnkRevisarImagenes`.

El motivo por el que la supresión existía era que el cartel **no sabía decir** «0 nuevas y 4
repetidas» con botones que sirvieran — su primer botón quedaba apagado y el médico leía una
promesa muerta. Hoy los dice, así que taparle la pantalla ya no es el precio de no mentirle.

⚠️ **Y la excepción del lote 36 queda ABSORBIDA, no revertida:** su razón era que los botones para
tomar una descartada viven **dentro** del cartel, así que suprimirlo perdía la capacidad. Con el
cartel abriéndose siempre, esa capacidad está para los **cuatro** destinos.

**Lo que se retiró con ella**, las dos con lápida y verificado que no quedaba una sola referencia:
- **`_clnkNotaPoner`** — escribía el renglón «Llegaron N … ninguna nueva» en `cfg-clnk-llego`. Su
  único llamador era la supresión. **El nodo y sus dos dueños** —`_clnkNotaEscribir` y
  `_clnkNotaBorrar`— **siguen**: el segundo lo llama `clnkRevisarImagenes` al entrar el cartel y el
  primero lo repone `clnkRender`.
- **`_clnkHayDescartada`** — el predicado de la excepción del lote 36.

**El único silencio que queda** es el del punto 4, y pasa más arriba: ver § 2.

---

## 2 · Lo que el médico ya tomó y el puente todavía RETIENE (punto 4)

**El defecto (caso b del reporte, medido a las 00:53 del 13/12):** después de aceptar las imágenes
al estudio actual, CeiboLink **las sigue reteniendo** hasta que el estudio se guarde —es la
decisión 5 de ECO-CONECTOR: confirmar es lo único que borra allá, y sólo cuando la imagen quedó
escrita en disco—. EcoSmart las volvía a ver en el sondeo siguiente, las anunciaba de nuevo y el
cartel decía «0 nuevas — ya las tenías en un estudio». La app avisaba de un envío que nunca existió.

⚠️ **EL CONJUNTO ES `_clnkPorConfirmar` Y NO LA MARCA `estudio` DEL REGISTRO DE VISTAS**, y esa
distinción es el centro de la pieza:

| | quién lo llena | quién lo vacía | cuánto vive |
|---|---|---|---|
| marca `estudio` de `ett_clnk_vistas` | `dstAlActual` | nadie (tope de 4.000 por fecha) | para siempre, en disco |
| **`_clnkPorConfirmar`** | `dstAlActual` | `clnkConfirmarPersistidas` al guardar; `imgVaciar` con «Nuevo estudio» | la ventana de retención |

Colgar la supresión de la marca haría que un reenvío del ecógrafo **tres meses después**, que es
una llegada de verdad, no avisara nunca. Lo fija el **control negativo (C) de TC-1195**: la misma
marca puesta, la lista de retención vacía, y el cartel **sí** se abre.

**Los tres dueños:** `_clnkRetenidasLista` (lee la lista con `typeof`), `_clnkEstaRetenida` (el
predicado) y `_clnkSacarRetenidas` (recorta `g.ids` y `g.imagenes`, y deja `g.idsRetenidas`).

⚠️ **EL RECORTE PASA UNA SOLA VEZ**, en `clnkRevisarImagenes` y antes de `_clnkTipos`: así la
decisión no hay que repetirla en cada contador —`_clnkTipos`, `_clnkRepartir`, `_clnkNuevas`,
`_clnkLlegaronAhora`, el texto y los tres botones leen esas dos listas—. Y **los grupos que quedan
vacíos se caen**, que es lo que hace que un envío entero de retención no produzca cartel, ni
burbuja, ni nota.

⚠️ **`_clnkEnPuente` SE ARMA DE LOS GRUPOS CRUDOS Y ANTES DEL RECORTE**, para quedar idéntico a
como estaba: lo que el puente tiene ahora ya no «acaba de llegar», retenido o no.

**Decisión del médico del 13/12, pregunta 1 de tres:** el cartel cuenta **sólo lo accionable**. Con
2 nuevas y 3 retenidas dice «Llegaron 2 imágenes: 2 nuevas» y las 3 no se cuentan ni se nombran. La
alternativa —contar las 5 y llamar repetidas a las 3— le diría que el ecógrafo reenvió algo que
nunca se fue, que es el ruido que el reporte pide sacar.

⚠️ **EN MEMORIA**, igual que `_clnkAvisadas` y `_clnkDescartadas`: al recargar con el estudio sin
guardar, esas imágenes vuelven a ofrecerse **como repetidas**, que es honesto y es lo que el
registro persistido sabe.

---

## 3 · Los botones, por forma del envío (punto 1)

Los arma `_clnkPreguntarQue`, y el reparto es **por posición** en `clnkAvisoAbrir`, así que el
arreglo se construye en orden y el de descartar va siempre último.

| forma | botones |
|---|---|
| **todas nuevas** | no pasa por este cartel: `_clnkAvisoArmarAcciones` va directo a `dstPreguntar`, que es «lo clásico» |
| **mezcla** | «✅ Agregar sólo las nuevas (X)» · «📥 Agregar todas (N)» · «👁 Vista previa» · «🗑 Descartar» |
| **todas repetidas** | «📥 Agregar igual (Y)» · «👁 Vista previa» · «🗑 Descartar» |

⚠️ **CON CERO NUEVAS EL BOTÓN DE NUEVAS NO SE DIBUJA**, que es la orden textual: *«SIN botón de
«nuevas» (no apagado: que no exista)»*. Eso **revierte la decisión 2.3 de P12**, y conviene decir
por qué sin tratarla de error: esa decisión nació de un defecto real —el botón decía «Agregar sólo
las nuevas» a secas y el médico lo apretaba sin pasar nada— y su arreglo fue el `(0)` más el
apagado con su motivo. Lo que cambió es que con el cartel abriéndose siempre, «cero nuevas» pasa de
ser la rareza a la que se llegaba sólo por «Ver lo que espera» a ser **uno de los tres envíos
normales**, y un botón muerto en un cartel de todos los días es peor que uno que no está. El «por
qué» no se pierde: lo dice el **texto** del cartel.

⚠️ **Y LA REGLA DEL LOTE 37 SIGUE ENTERA, por construcción:** ningún botón se ve activo estando
inactivo, porque el que no puede actuar **no se dibuja** y no hay un estado que pueda quedar
desincronizado. `_clnkAvBotonApagar` —el dueño único del lote 37— no se retira: lo siguen usando el
cartel de la tanda y la reposición de una pregunta anidada.

**«Vista previa» entra al cartel 1, que no la tenía.** Hacía falta: con cero nuevas la única forma
de ver **qué** son esas repetidas era agregarlas. Usa el **mismo** predicado de visibilidad que el
bloque F de `dstPreguntar` —`clnkFmtDe(i).ver === 'no'`— y no una segunda derivación. Su `volver`
es `_clnkAvisoGuardar()`, llamado **en el clic** y no antes.

---

## 4 · El texto: singular, plural y los dos destinos

Lo arma `_clnkAvisoTexto`, con el conteo por tipo de `dstCuenta` («2 imágenes y 1 cineloop»), y la
parte de las repetidas sale de `_clnkRepesTexto`.

**Tres mapas y no uno:**

| mapa | para qué |
|---|---|
| `CLNK_VISTA_TXT` | el plural: «ya las tenías en un estudio» |
| `CLNK_VISTA_TXT_1` | el singular: «ya la tenías en un estudio» |
| `CLNK_VISTA_LUGAR` | el **lugar** suelto, para enumerar: «en un estudio», «descartada» / «descartadas» |

⚠️ **EL TEXTO DE DOS DESTINOS ESTABA ROTO, medido y no leído.** `_clnkRepesTexto` armaba «ya las
tenías: » y después le sacaba el prefijo a cada frase con `.replace(/^ya (las|estaban) /, '')`, que
sobre «ya las tenías en un estudio» deja **«tenías en un estudio»** — o sea
**«ya las tenías: 1 tenías en un estudio y 1 habías descartado»**. Se arregla con el mapa de
lugares en vez de recortar la frase: recortar una frase con una expresión regular para reusarla en
otra oración es la receta de esto.

⚠️ **`descartada` NO ES UN LUGAR**, así que su entrada es un adjetivo con su propio singular, y el
encabezado de la enumeración pasa de «ya las tenías» a **«ya estaban»** por eso: «ya las tenías: 1
descartada» no se puede leer.

Las tres formas, medidas en Chrome real:
- «Llegaron 5 imágenes: 2 nuevas y 3 que ya las tenías en un estudio guardado.»
- «Llegaron 3 imágenes: 2 nuevas y 1 que ya la tenías en un estudio.»
- «Llegaron 3 imágenes: 1 nueva y 2 que ya estaban: 1 en un estudio y 1 descartada.»
- «Llegaron 4 imágenes: 0 nuevas — ya las tenías en un estudio guardado.»

---

## 5 · «Descartar» descarta de verdad (punto 3, caso c)

**El defecto, de la tabla de L37-g:** con `nN === 0` el botón **no llamaba al puente** —cerraba el
cartel y sacaba un toast «Nada cambió: lo que estaba esperando en CeiboLink sigue esperando», por
la decisión «13-B (1e)»—. El médico apretaba un botón que dice «Descartar», no se descartaba nada,
y el cartel volvía.

**Decisión del médico del 13/12, pregunta 3 de tres**, que revierte «13-B (1e)»: descarta siempre.
Lo que la decisión anterior protegía no se pierde: lo que está en un estudio, en un guardado o en
la bandeja ya está a salvo en disco, y la copia del puente es la de más.

⚠️ **NO HIZO FALTA NINGUNA OPERACIÓN NUEVA DEL PUENTE.** `DELETE /v1/imagenes/<id>` ya existía y
`_clnkBorrarEnPuente` ya lo usaba: borra, olvida el id de `_clnkAvisadas` **sólo si borró de
verdad**, y lo anota como `descartada` en el registro persistido. El segundo cartel
(`dstPreguntar`) ya llamaba a `clnkDescartar`.

⚠️ **BORRA PARA TODOS LOS NAVEGADORES VINCULADOS** (`VARIOS_CLIENTES` del contrato), así que la
confirmación propia de `clnkDescartar` —con «NO SE PUEDEN RECUPERAR»— **no se toca**: es la única
barrera y el médico la lee antes de que salga un solo DELETE.

⚠️ **EL ALCANCE SON LOS IDS DE ESTE CARTEL** (`g.ids.slice()`): lo que espera en la bandeja no se
toca, que es lo que el punto 3 prohíbe con todas las letras. Se cumple **por construcción**, porque
el grupo del cartel automático ya viene sin lo de la bandeja (§ 6). Lo mide **TC-1196 (B1)**.

**«No reaparece ni con recarga»**: después de un borrado bueno la imagen no está en el puente, y la
marca `descartada` vive en `localStorage`. Lo mide **TC-1196 (A2)** y **(A3)**.

---

## 6 · La bandeja de lo pendiente (punto 5, caso d)

**El defecto, medido en L37-k:** con una burbuja puesta, una tanda nueva **no producía ningún
aviso** y el contador quedaba con el número de la anterior —la burbuja decía «Llegaron 3 archivos»
mientras el conector tenía 2 esperando—. La causa era la salida temprana de `_clnkSondear` con
`_clnkBur` puesto, que el lote 35 dejó a propósito para que «no se reabra sola».

**Decisión del médico del 13/12, pregunta 2 de tres:** la burbuja cuenta **la bandeja de la app** y
no el `imagenes_pendientes` del estado, que suma todos los equipos e incluye la cuarentena. La
bandeja es, por definición, **exactamente lo que el cartel va a ofrecer al tocarla**.

⚠️ **Y CONVERGE A TODO LO QUE ESPERA**, que es lo que hace que «la bandeja» no sea menos que «lo que
el puente tiene»: con la mordaza retirada, cualquier llegada abre su cartel, y lo que el médico
cierre sin decidir cae ahí. Ya no queda nada esperando en silencio que la bandeja no sepa.

**El estado y sus cinco dueños**, en memoria, al lado de `_clnkAvisadas`:

| | qué hace |
|---|---|
| `_clnkEsperaPoner(ids)` | entra lo que se cerró sin decidir |
| `_clnkEsperaSacar(ids)` | sale lo decidido. **Su dueño es `_clnkVistasMarcar`** |
| `_clnkEsperaPodar(vivos)` | queda sólo lo que el puente todavía tiene |
| `_clnkEsperaN()` / `_clnkEsperaIds()` | el número y la lista |
| `_clnkEsperaVaciar()` | el reset |

⚠️ **`_clnkVistasMarcar` ES EL DUEÑO DE «DECIDIDA»**, y no cada camino por su cuenta: es la única
función del archivo donde se anota un destino, y la llaman los **cuatro** caminos que deciden algo
—`dstAlActual`, el estudio guardado, `dstABandeja` y `_clnkBorrarEnPuente`—. Colgar el vaciado de
ahí es lo que hace que el contador no pueda quedar viejo el día que se agregue un quinto destino.
Lo miden los **dos controles negativos de TC-1197 (G1) y (G2)**.

### 6.1 · El eje `conBandeja`, que es aparte de `forzar`

`clnkRevisarImagenes(forzar, conBandeja)`:

| quién llama | `forzar` | `conBandeja` | qué ofrece el cartel |
|---|---|---|---|
| el sondeo automático | no | no | **sólo lo nuevo**: se le resta la bandeja (punto 5.2) |
| `clnkTandaCerrar` | sí | no | sólo lo nuevo |
| el clic en la burbuja | sí | **sí** | lo de la bandeja adentro |
| «Ver lo que espera» de Configuración | sí | **sí** | lo mismo, por la **misma** función (punto 6) |

`forzar` significa otra cosa —«ignorá lo ya avisado y rearmá el cartel abierto»— y por eso hacen
falta dos ejes y no uno.

### 6.2 · El sondeo

- Se retiró `if (_clnkBur && !_clnkBur.pospuesta) return;`, con su lápida.
- Las **dos ramas de la tanda** pasan a mirar la **marca** `_clnkTandaCerradaPorMedico` y ya no
  «hay una burbuja»: esa marca es «el médico cerró el cartel de ESTA tanda», que es lo que «no se
  reabre sola» quiere decir. `_clnkBur` era un proxy de eso y con la bandeja acumulando dejó de
  serlo.
- En la rama de la tanda que **acaba de cerrar con la marca puesta**, los ids del último grupo
  entran a la bandeja aprovechando la **misma** respuesta con que se calcula `nFin`: es el único
  camino donde el médico cerró un cartel que no tenía lista.
- La bandeja **se vacía** si el estado dice que no hay nada pendiente, que es el camino barato
  —`/v1/estado` no lleva token—.

⚠️ **LA GUARDA DE COSTO: `if (_pend > _clnkEsperaN())`.** Retirar la mordaza dejaba
`clnkRevisarImagenes` —que pide `/v1/imagenes` **con token y con el inventario entero**— corriendo
en cada turno de cuatro segundos mientras hubiera una burbuja. La bandeja es siempre un subconjunto
de lo pendiente, así que la igualdad significa «lo que el puente tiene es exactamente lo que ya está
en la burbuja». Medido A/B con una ventana de 62 s y Configuración cerrada:

| | `/v1/estado` por minuto | `/v1/imagenes` por minuto |
|---|---|---|
| `fb0084f`, mismo escenario | 14,5 | **14,5** |
| este lote | 14,5 | **0,0** |

⚠️ **Y NO SE PIERDE UNA LLEGADA CONTRA UN PUENTE 1.4**, que es el que el médico usa: una tanda nueva
entra por el **bloque A**, que corre más arriba. El caso raro —un puente 1.3.x donde una de la
bandeja se libera y entra otra en el **mismo** turno, con el total quieto— queda declarado en
`docs/PENDIENTES.md` → **L39-a**.

### 6.3 · La burbuja tiene tres modos y el número sale de un solo dueño

| modo | número | quién lo pone |
|---|---|---|
| «están llegando…» (`cerrada` en falso) | `T.n`, el conteo de la tanda del puente | el bloque A del sondeo |
| **bandeja** (`_clnkBur.bandeja`) | `_clnkEsperaN()` | **`clnkBurbujaBandeja`** |
| pospuesta (`_clnkBur.pospuesta`) | `imagenes_pendientes` | `_clnkBurPospuesta` |

⚠️ **CON LA BANDEJA VACÍA `clnkBurbujaBandeja` LA OCULTA**, que es lo que impide una burbuja en
cero: el día que el médico decida lo último, la puerta se va con el contenido.

⚠️ **LA POSPUESTA NO PASA A SER BANDEJA**, y la diferencia no es de prolijidad: la marca
`pospuesta` hace que el cartel entre **solo** en cuanto el bloqueante se libere, y ese camino es el
automático —que le **resta** la bandeja—, así que entraría un cartel sin lo que el médico acaba de
pedir ver. En `clnkBurbujaAbrir`, una burbuja de **bandeja** que no puede abrir se repone **como
bandeja** y el toast le dice que cierre la pregunta y vuelva a tocar.

---

## 7 · Los casos

| caso | qué fija |
|---|---|
| **TC-1194** | el cartel siempre abre y los botones por forma; el singular, el plural y los dos destinos |
| **TC-1195** | la retención: ni cartel, ni burbuja, ni nota; la mezcla cuenta sólo lo accionable; y el **control** de la marca persistida sin retención |
| **TC-1196** | «Descartar» con cero nuevas borra en el puente, queda en el registro persistido, no reaparece, y «sólo las nuevas» no toca la bandeja |
| **TC-1197** | la bandeja acumula, el contador es real, la tanda nueva abre cartel con sólo lo nuevo, con un cartel abierto espera, el clic en la burbuja y Configuración usan el mismo cartel, y los **dos controles** de que decidir saca de la bandeja |

**El barrido:** `scripts/_mut_l39.py`, catorce mutaciones, **cinco de ellas «de más»** —la retención
colgada de la marca persistida, el primer botón que no existe nunca, el camino automático que no
resta la bandeja, marcar un destino sin sacar de la bandeja, y la guarda de costo apretada de más—.

**Las sondas:** `scripts/_probe_l39.mjs` (los diez escenarios, 33/33 acá y 16/33 contra `fb0084f`) y
`scripts/_ab_l39pedidos.mjs` (la cadencia).

⚠️ **DOS TRAMPAS DE MÉTODO QUE ESTA TANDA PAGÓ:**
1. **Sin abrir la sesión, la app arranca con `#login-overlay`**, `clnkAvisoHayOtraPregunta()`
   devuelve `'login-overlay'` y **ningún cartel se abre nunca**. La primera pasada de la sonda dio
   **10/33 con los 23 fallos por esa única causa**, y hasta aparecía una burbuja *pospuesta* en la
   escena que no debía tener ninguna. Se abre por el camino de la app —`sessionStorage`— y no
   escondiendo el nodo a mano.
2. **Dos imágenes a 70 s y a 140 s del mismo equipo caen en la MISMA ventana de `clnkAgrupar`** (dos
   minutos), así que son **un** grupo y el cartel abierto **engorda** —que es la conducta correcta—.
   Para medir «la tanda nueva espera» hacen falta dos grupos, o sea más de dos minutos entre la
   última del cartel y la que llega. La primera versión de TC-1197 lo pagó.
