# Mapa · lote 35 — la nota de «ninguna nueva» y la burbuja del aviso pospuesto

Armado sobre el sello **`v20261211-1641`** (lote 35). **Sin números de línea a propósito**: la
línea cambia en cada edición, el nombre de la función no.

Las dos piezas que el médico pidió el 11/12, y nada más:

* **(b)** con el reparto en **cero nuevas** el cartel no se abre: lo que llegó se dice en una
  **nota del panel de Configuración**, y el renglón de que «las repetidas se descartan» se retira
  cuando el botón que lo haría está apagado;
* **(d) pieza 1** el aviso que queda **bloqueado por otra pregunta en pantalla** —el visor que
  abre la importación incluido— deja de postergarse **en silencio**: levanta la **burbuja** del
  rincón, y el cartel **entra solo** en cuanto el bloqueante se libera.

Los puntos **(a)** y **(c)** de la misma investigación **NO se hicieron**: quedan declarados en
`docs/PENDIENTES.md` → **L35-g**, para la versión del puente que traiga la ruta «tomar».

---

## 1 · (b) · Quién decide que el cartel no se abre

Un solo lugar: **`clnkRevisarImagenes`**, en el camino de siempre, entre el marcado de
`_clnkAvisadas` y la puesta de `_clnkAvisoGrupo`.

```
_clnkRepartir(g)                     ← el MISMO reparto que usa el cartel
  ↓  sin ninguna nueva y sin `forzar`
_clnkNotaPoner(g, nombre del equipo) → escribe el estado y pinta el renglón
return false                         ← y no se abre nada
```

**Las tres cosas que ese orden decide, y ninguna es de estilo:**

1. **va DESPUÉS de marcar `_clnkAvisadas`** — sin eso el turno siguiente vuelve a entrar cada
   cuatro segundos;
2. **va ANTES de poner `_clnkAvisoGrupo`** — con el grupo puesto y el cartel cerrado, el próximo
   sondeo entra por la rama de **ACTUALIZAR** un cartel que no existe y el médico **no vuelve a
   ver un aviso nuevo en toda la sesión**. Es el defecto que `clnkAvisoCerrar` ya tenía escrito en
   su comentario, y lo mide **TC-1185 (A8)**;
3. **sólo en el camino automático** — con `forzar` el médico apretó «Ver lo que espera», así que
   el cartel es lo que pidió: sale con su primer botón apagado y su motivo en el título, que es lo
   que **P12 · 2.3** construyó y lo que **TC-1020** sigue midiendo.

⚠️ **El reparto no se deriva de nuevo.** `_clnkRepartir` es puro sobre `g.ids` y el registro
`ett_clnk_vistas`, así que llamarlo dos veces no cambia nada — y la cuenta que publica el panel
sale de ese reparto y de los mismos `dstCuenta` y `_clnkRepesTexto` que el cartel. Con una segunda
derivación, el panel y el cartel podrían decir números distintos del mismo envío.

## 1b · LOTE 36 · La EXCEPCIÓN POR DESTINO: una descartada que vuelve SÍ abre el cartel

**Decisión de Maicol del 12/12, la salida 1 de las tres que `docs/PENDIENTES.md` → L35-k dejó
planteadas**, y **la encontró la suite completa del lote 35**, no la lectura: TC-964 pasó de verde
a rojo con la supresión del § 1 puesta.

La condición de arriba gana un tercer término:

```
!forzar  &&  !g.idsNuevos.length  &&  !_clnkHayDescartada(g)
                                       └─ el ayudante nuevo, tres líneas
```

```js
function _clnkHayDescartada(g) {
  var d = g && g.repesDonde;
  return !!(d && d.descartada);
}
```

**POR QUÉ `descartada` Y NO LAS OTRAS TRES CLAVES de `CLNK_VISTA_TXT`.** Una imagen que ya está en
un estudio, en un estudio guardado o en «Imágenes sin estudio» no tiene **nada que decidir**, y
abrir el cartel para decirlo es exactamente el defecto que el médico reportó. Pero una descartada
que vuelve es **la única repetida que puede ser un pedido deliberado** —«la descarté por error,
mandámela de nuevo»— y los tres botones que permiten tomarla **viven DENTRO del cartel**: con la
supresión puesta, la capacidad no se mudaba de lugar, **se perdía**. Con Configuración cerrada —que
es como el médico trabaja— no veía nada, y el turno siguiente del sondeo **no vuelve a entrar**,
porque el grupo ya quedó marcado en `_clnkAvisadas`.

**DE DÓNDE SALE `repesDonde`.** De `_clnkRepartir`, el mismo reparto del § 1: recorre `g.ids`,
pregunta `_clnkVistaDe(id)` al registro `ett_clnk_vistas` y cuenta por destino. Así que el cartel,
la nota del panel y esta excepción **leen el mismo reparto** y no pueden discrepar sobre el mismo
envío. Es `Object.create(null)`, así que la clave no puede caer en una propiedad heredada.

**QUIÉN ESCRIBE `descartada` EN EL REGISTRO.** `clnkDescartar`, con
`_clnkVistasMarcar([id], 'descartada')` — es el **único** sitio del archivo que escribe esa clave
(los otros cuatro escriben `estudio`, `guardado` o `bandeja`). Por eso TC-964, que descarta con el
gesto real y después hace que el ecógrafo las mande de vuelta, cae justo en esta excepción.

**ALCANZA CON UNA.** Con un envío mezclado —dos de un guardado y una descartada— el cartel sale.
Lo contrario dejaría esa decisión **escondida detrás de las otras dos**. Lo mide
**TC-1189 (C1)**, y la mutación que exige que *todas* sean descartadas cae **sólo** por esa
condición.

**LO QUE NO CAMBIA, que es la mitad que no se podía romper.** Con el cartel abierto por esta
excepción, el texto y los tres botones son **los que ya existían**:

| pieza | qué muestra | quién lo decide |
|---|---|---|
| texto | «Llegaron 4 imágenes: 0 nuevas — ya las habías descartado.» | `_clnkAvisoTexto`, rama `nYaEstaban > 0` |
| botón 1 | «Agregar sólo las nuevas (0)», **apagado**, con su motivo en el `title` | `_clnkPreguntarQue`, rama `!nN` |
| botón 2 | «Agregar todas igual (4)», **vivo** — la puerta para tomarlas | `_clnkPreguntarQue` |
| renglón | **retirado** — el gesto que prometía no se puede hacer | la regla `nR && nN` del § 3 |

Y **la nota del panel se va** al abrirse el cartel (`_clnkNotaBorrar`): lo que decía ya lo está
diciendo el cartel. Lo mide **TC-1189 (A5)**.

⚠️ **LO QUE ESTA EXCEPCIÓN NO HACE.** No levanta la burbuja para las otras tres claves —esa era la
salida 3 de L35-k y **nadie la pidió**—, así que con Configuración cerrada la nota del § 2 sigue
siendo la única señal en `estudio`, `guardado` y `bandeja`. Eso es el punto (b) tal como la orden lo
pidió: en esas tres no hay ninguna decisión esperando.

## 2 · (b) · La nota es un ESTADO, no una escritura

| pieza | qué es |
|---|---|
| `_clnkNota` | el estado, **en memoria**: `{ n, txt }` o `null` |
| `_clnkNotaPoner(g, nom)` | lo arma con el reparto y lo escribe |
| `_clnkNotaEscribir()` | **el dueño único** del renglón; idempotente |
| `_clnkNotaBorrar()` | lo apaga |
| `#cfg-clnk-llego` | el nodo, estático en el marcado, arriba de «Ver lo que espera» |

**Por qué un estado y no una escritura:** el reparto corre con **Configuración CERRADA**, que es
como el médico trabaja. Escribir el nodo una vez no alcanza porque nadie lo está mirando, así que
**`clnkRender` lo repone en cada repintado**. Es la misma lección que el aviso del corte del lote
34 (**L33-c**), y lo mide **TC-1185 (B1)**, que borra el nodo a mano y pide que el repintado lo
devuelva.

**Dónde NO podía vivir, y está medido:**

* **`cfg-clnk-estado`** — `clnkLeerEstado` lo reescribe entero en cada lectura;
* **`cfg-clnk-vmsg`** — `_clnkVmsgLimpiar` lo vacía **al abrir el panel**, que es justo cuando el
  médico iría a leer la nota.

**Qué dice**, armado de piezas que ya existían: `Llegaron 4 imágenes del equipo Vinno a las 16:30:
ninguna nueva — ya las tenías en un estudio guardado.`

* el número y los tipos, de `dstCuenta`;
* el nombre del equipo, de `_clnkNombreEq` —el apodo primero—, y entra por **`textContent`**:
  lo escribe una persona, y el contrato avisa que el conector lo valida pero **no lo escapa**;
* el «dónde estaban», de `_clnkRepesTexto`, el mismo que usa el cartel;
* **la hora**, de `_clnkCuando`. Sin ella la nota no envejece: a los diez minutos sigue diciendo
  «llegaron 4» sin que se sepa cuándo.

**En memoria y no en disco**, igual que `_clnkAvisadas` y `_clnkDescartadas` y por el mismo
motivo: en disco el médico leería el lunes lo que llegó el mes pasado. Y **se apaga** en dos
lugares: cuando un cartel de verdad se abre —lo que decía ya lo está diciendo el cartel— y cuando
el módulo se apaga, por el mismo motivo escrito que la luz.

⚠️ **No levanta la burbuja y no escribe un toast.** Con cero nuevas **no hay ninguna decisión
esperando**: la burbuja es para lo que sí espera una decisión, que es la pieza (d).

## 3 · (b) · El renglón de las repetidas

En `_clnkPreguntarQue`, la condición pasa de `ok && nR` a **`ok && nR && nN`**.

`nN` en cero es **exactamente** la condición con la que doce líneas más abajo se apaga el primer
botón. Con el botón apagado, «Si elegís «sólo las nuevas», las 4 repetidas se descartan de
CeiboLink» describe un gesto que el médico **no puede hacer**: es una promesa sobre un botón
muerto. Lo mide **TC-1186 (A1)**, y su control **(B1)** pide que con una nueva el renglón **siga
estando**, con su número.

⚠️ **La condición es `nN` y no el camino.** Hoy a este cartel con cero nuevas se llega sólo por
`forzar`, pero atar el renglón a eso lo dejaría saliendo el día que otro camino abra el cartel con
el botón apagado. Se mira el botón.

⚠️ **No se vacía el renglón entero**: el cuerpo sigue diciendo el equipo y la hora, que es lo que
sí corresponde. Lo mide **TC-1186 (A2)**.

---

## 4 · (d) · Las DOS burbujas, y qué las distingue

Se dibujan igual y significan lo contrario:

| burbuja | quién la levanta | qué dice | ¿vuelve el cartel solo? |
|---|---|---|---|
| **la del médico** | `clnkAvisoCerrar` con la ✕, el fondo o Escape | «no me tapes la pantalla» | **NO**, y es la mitad que importa |
| **la pospuesta** | `_clnkBurPospuesta`, desde `_clnkSondear` | «no te lo pude mostrar» | **SÍ**, en cuanto se libere el bloqueante |

La marca es **`_clnkBur.pospuesta`**, y es lo único que las separa.

⚠️ **La marca se repone en CADA turno**, porque `clnkBurbuja` **reemplaza** `_clnkBur` por un
objeto nuevo: ponerla una vez y confiar en que sobrevive la deja muda.

⚠️ **Y por eso una tanda nueva que llegue mientras el bloqueante está abierto la convierte en
burbuja de tanda** —`clnkBurbuja(T.n, false)` la pisa—, con lo que el cartel vuelve a necesitar el
clic del médico. Declarado en **L35-f**: no es una regresión (hoy no habría ninguna burbuja) y
preservar la marca ahí haría que la burbuja de la tanda reabriera el cartel sola, que es lo que
«no se reabre sola» prohíbe.

## 5 · (d) · Dónde se decide, y por qué ahí

En **`_clnkSondear`**, no dentro de `clnkRevisarImagenes`:

```
if (_clnkBur && !_clnkBur.pospuesta) return;        ← la del médico sigue tapando el camino
var _pend = d.imagenes_pendientes;
if (_clnkBur && _clnkBur.pospuesta && !_pend) { ocultar; return; }   ← se va sola
if (_pend > 0) {
  if (!_clnkAvisoAbierto && clnkAvisoHayOtraPregunta()) { _clnkBurPospuesta(_pend); return; }
  await clnkRevisarImagenes();
}
```

* **el número lo tiene ESTE turno**: `/v1/estado` ya lo trajo y **no lleva token**, así que la
  burbuja **no cuesta un pedido**. Dentro de `clnkRevisarImagenes` la guarda devuelve **antes** de
  pedir la lista, así que ahí no se sabe cuántas son. Lo mide **TC-1187 (B7)**: cero pedidos a
  `/v1/imagenes` en el turno bloqueado;
* **la guarda de `clnkRevisarImagenes` se conserva**: protege a sus otros tres llamadores, que son
  gestos del médico;
* **la burbuja pospuesta se va sola** si lo que esperaba dejó de estar —el médico pudo descartarlo
  desde el panel—. Lo mide **TC-1187 (D1)**.

⚠️ **La imprecisión declarada:** `imagenes_pendientes` suma **todos** los equipos autorizados y el
cartel ofrece **un grupo por vez**, así que con dos equipos esperando la burbuja puede decir más de
lo que el cartel va a ofrecer. Afinarlo costaría un pedido con token **por turno** mientras el
bloqueante esté abierto —quince por minuto por algo que el médico no puede ver—. Declarado en
**L35-c**.

⚠️ **La lista de bloqueantes NO se tocó.** `CLNK_AV_BLOQUEANTES` sigue con sus seis
—`modal-nuevo-estudio`, `doc-ov`, `modal-def-pwd`, `login-overlay`, `cine-ov` y `dst-elegir-ov`—:
el «¿guardás antes de cerrar?» es legítimo y el visor también. Lo que cambió es que postergar deje
de ser callado, y lo fija **TC-1187 (C1)**.

## 6 · (d) · Cuándo se va la burbuja pospuesta

**Sólo la pospuesta**, y en `clnkRevisarImagenes`, justo antes de armar el cartel. No en
`clnkAvisoAbrir` —que sería el dueño «natural»— y eso es una decisión medida: `clnkAvisarEquipoNuevo`
llega **antes** que las imágenes en el turno del sondeo, así que un cartel de equipo nuevo le
borraría al médico la burbuja que levantó cerrando el cartel, que es su única puerta a los
archivos.

## 7 · (d) · El clic con el bloqueante todavía puesto

`clnkBurbujaAbrir` guarda el número **antes** de ocultar —`clnkBurbujaOcultar` borra `_clnkBur`— y,
si hay un bloqueante en pantalla, **repone la burbuja** y dice lo que `clnkVerLoQueEspera` ya dice
en ese caso: «Cerrá primero la pregunta que está en pantalla y volvé a tocar».

Sin eso, el clic apagaba la burbuja y el toast decía **«CeiboLink ya no tiene esas imágenes
esperando»**, que es **falso**. Vale para las **dos** burbujas: la del médico tenía la misma
mentira y es el mismo arreglo. Lo mide **TC-1188 (C1 a C3)**.

---

## 8 · Lo que este lote NO toca

* **cero cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**;
* **cero campos guardados nuevos** y las **457** columnas del Excel quietas **por construcción**:
  el diff no trae un solo `<input>`, `<select>` ni `<textarea>`;
* **un solo id nuevo**, `cfg-clnk-llego` —un `div`, no un control—, con prefijo `cfg-` (fuera del
  censo del estudio y del Excel por las dos listas) y verificado contra los **35** barridos
  destructivos por sufijo o prefijo: no cae en ninguno;
* **cero pedidos nuevos** y la cadencia del sondeo intacta;
* **el informe, el EN SUMA, el PDF, el PPT y el Laboratorio**: no se escribe en ninguno.

## 9 · Los casos

| caso | qué fija |
|---|---|
| **TC-1185** | (b) cero nuevas → sin cartel, con nota, el grupo no colgado, la nota repuesta; control con una nueva |
| **TC-1186** | (b) el renglón retirado con el botón apagado; control con el botón vivo |
| **TC-1187** | (d) bloqueado → burbuja marcada, sin pedido con token, y se va sola; control sin bloqueante; la lista intacta |
| **TC-1188** | (d) liberado → el cartel entra solo; control con la burbuja del médico; el clic con el bloqueante puesto |
| **TC-1189** | **lote 36** · la excepción por destino: con `descartada` el cartel SÍ se abre (A), con el botón 1 apagado y el 2 vivo; **controles negativos** con un guardado (B1), la mezcla que sí abre (C1) y dos destinos que no son `descartada` (D1) |

**A/B contra `68c5c57`: los cuatro caen**, por condiciones medidas. **Barrido de 14 mutaciones
dirigidas**, cuatro de ellas aplicando el arreglo **de más**.

**Y el lote 36 (§ 1b) tiene su propio A/B contra `91fe37e`, el cierre de este lote: TC-1189 cae por
**ocho** condiciones y **TC-964 vuelve a verde sin que se le toque una línea**, que es lo que la
orden pedía.

⚠️ **TC-1028 (P13-B) sigue en verde y su título quedó engañoso**: dice «el cartel sale cuando
llegan SOLO repetidas», que desde este lote **ya no vale para el camino automático**. No se tocó
porque lo que ese caso mide es `_clnkAvisoTexto` —el texto, que sigue siendo el correcto para el
camino forzado— y no la salida del cartel. Declarado en **L35-b**.

---

## ⚠️ PUNTERO · EL LOTE 37 Y LA BURBUJA

**B3 (arreglado):** el aspecto apagado de un botón del cartel pasó a tener **un dueño único**
—`_clnkAvBotonApagar` / `_clnkAvBotonEncender` / `_clnkAvBotonApagado`— porque se escribía en cuatro
campos desde tres funciones y `_clnkAvisoGuardar` guardaba sólo uno. El síntoma medido: el botón
«Agregar sólo las nuevas (0)» volvía de una pregunta anidada **deshabilitado y pintado de azul**.
Ver `docs/mapa/l37-visor-cierre-valores.md` § 7 y **TC-1193**.

**B1 (sin cambios, por decisión del médico):** el cartel abierto no se actualiza cuando lo que llega
cae en **otra tanda**. La causa raíz y la propuesta, en `docs/PENDIENTES.md` → **L37-f**.

⚠️ **Y LA MEDICIÓN PARA EL LOTE 38 ESTÁ HECHA.** Con la burbuja puesta y una **segunda tanda**:
no se abre ningún cartel, la burbuja **no se actualiza** y su contador queda con el número de la
tanda que se cerró —porque `_clnkSondear` devuelve temprano con la burbuja puesta, que es lo que el
lote 35 decidió para que «no se reabra sola»—. El diseño que Maicol quiere para ese lote, con sus
cinco puntos y lo que habrá que tocar, en `docs/PENDIENTES.md` → **L37-k**.

---

## ⚠️ LO QUE EL LOTE 39 RETIRÓ DE ESTE MAPA (13/12/2026)

**La supresión de cero nuevas y su nota del panel YA NO EXISTEN.** Lo que este mapa describe en
§ 1 y § 1b es el registro de lo que los lotes 35 y 36 decidieron, y queda textual, pero el árbol
de hoy se porta distinto:

- **el cartel de llegada SIEMPRE se abre** (punto 1 del 13/12), así que la condición
  `!forzar && !g.idsNuevos.length && !_clnkHayDescartada(g)` se retiró con su lápida;
- **`_clnkNotaPoner` se retiró** —su único llamador era esa condición— y con ella el renglón
  «Llegaron N … ninguna nueva» del panel. El nodo `cfg-clnk-llego` y sus dos dueños
  `_clnkNotaEscribir` / `_clnkNotaBorrar` **siguen**;
- **`_clnkHayDescartada` se retiró** también: la excepción por destino del lote 36 queda
  **absorbida** y no revertida, porque con el cartel abriéndose siempre la capacidad de tomar una
  repetida está para los **cuatro** destinos y no sólo para `descartada`;
- **la mordaza del sondeo** (`if (_clnkBur && !_clnkBur.pospuesta) return;`) se retiró, y la
  burbuja pasó a ser **la bandeja de lo pendiente**.

**Dónde está todo eso hoy: `docs/mapa/l39-cartel-llegada-bandeja.md`.**

⚠️ **LA BURBUJA POSPUESTA SÍ SIGUE, y es la única de los tres modos que conserva su número de
`imagenes_pendientes`**: dice «no te lo pude mostrar» sobre algo que todavía no pasó por ningún
cartel, así que no está en la bandeja. El § 6.3 de ese mapa tiene la tabla de los tres modos.
