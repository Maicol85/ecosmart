# Mapa — el panel «Orientación según hallazgos» en pantalla (lote 31, 2026-12-09)

Lote de **presentación**. Cero contenido clínico: ni un texto de causas, ni una fuente citada, ni
un corte, ni un umbral, ni una banda. Lo que cambia es **quién queda arriba** cuando se abre una
nota ⓘ, y **de qué tamaño** se puede ver el panel.

Línea base `c48d3d9` (sello `v20261209-0317`, md5 `ef184780`, 204.613 líneas).
Cierre: sello `v20261209-0751`, md5 `de9b7154`, 204.743 líneas.

Lo declarado va en `docs/PENDIENTES.md` → **L31-a** a **L31-d**. El catálogo de filas, sus fuentes
y la regla de activación siguen en `docs/mapa/l16-vista-cajon-marcas-orientacion.md`: **este lote
no los tocó**.

---

## 1 · Dónde vive el panel, y dónde se dibuja su nota

| pieza | quién es | dónde |
|---|---|---|
| el cuadradito que lo abre | `#ori-btn`, 12 px visibles con área táctil de 26 px | pegado al borde de abajo del botón «Evidencia» |
| quién decide si existe | `oriSync`, que pregunta a `oriFilas()` | sin filas el botón va `hidden` |
| el panel | `[data-ori-cajon]`, **creado al abrir y destruido al cerrar** | `appendChild(document.body)`, `position: fixed` |
| su contenido | `oriRender`, por nodos (`createElement` + `textContent`) | `.ori-cuerpo` |
| el ⓘ de cada fila | un `button.vinfo-btn.vinfo-btn-44` con `data-vinfo="ori-<clave>"` | primera celda de la fila |
| el cuerpo de ese ⓘ | `_oriGloboInfo(k)`, que devuelve **un nodo** y lee `ORI_FUENTES` | — |
| la nota | `#vinfo-card`, la tarjeta **compartida** de los 141 globos de la app | marcado estático, colgada del `body` |
| dónde se coloca | `_vInfoColocar`: centrada en el botón, acotada al hueco del lado elegido | — |

**La nota NO cuelga del panel, y eso importa**: el cajón lleva `overflow: hidden`, así que una
tarjeta que viviera adentro quedaría recortada y **ningún `z-index` la salvaría`. Colgada del
`body` el único factor es el apilado.

---

## 2 · Por qué la nota quedaba detrás — la causa, medida

**Era un EMPATE de `z-index`, y nada más.**

| nodo | `z-index` | cuándo entra al DOM |
|---|---|---|
| `#vinfo-card` | **320** (antes) | marcado estático, al cargar la página |
| `[data-ori-cajon]` | **320** | `appendChild(document.body)` al abrir el panel |

Con el mismo `z-index` gana **el que viene después en el DOM**, y el panel se crea al abrirse: o
sea siempre después. La nota quedaba detrás de su propio panel.

Medido en Chrome con el gesto real (tocar el ⓘ), antes de tocar una línea:

| ancho | solape de la nota sobre el panel | puntos de la nota que reciben el toque |
|---|---|---|
| 1440 px | 61,1 % | **3 de 9** (sólo la franja de 148 px que asomaba a la izquierda) |
| 756 px | 97,9 % | **0 de 9** |
| 390 px | 95,7 % | **0 de 9** |

⚠️ **NO ERA RECORTE NI POSICIÓN.** En los tres anchos la nota **sí cabía** entera dentro de la
ventana (sin desborde por ningún borde) y **sin scroll interno**. Y el `overflow: hidden` del cajón
no la tocaba, porque la nota cuelga del `body`. Era sólo apilado.

⚠️ **Y ERA PEOR DE LO REPORTADO**: el reporte describe la franja que asoma, que es lo que se ve en
escritorio; en ancho medio y en celular la nota estaba tapada **por completo**. Declarado en
**L31-d**.

### El control negativo del diagnóstico

La misma sonda, sobre el ⓘ del **panel de Evidencia** (`#indic-overlay`, `z-index: 300`): **9 de 9
puntos**. Mismo motor de nota, mismo tipo de panel flotante, y ahí nunca estuvo tapada — los 300
contra 320 le daban 20 de ventaja a la tarjeta. Sin ese contraste, la sonda estaría diciendo sí a
todo.

---

## 3 · El arreglo: `#vinfo-card` sube a 325 (TAREA 2)

Un número, en el `style` del marcado de `#vinfo-card`, con la lápida del 320 al lado.

**Sube la NOTA y no baja el PANEL, y es una medición y no un gusto:**
- entre **321 y 329 no hay un solo `z-index`** en el archivo, así que el único par de apilado que
  cambia es (nota, panel de orientación) — justo el defecto;
- **bajar el panel** lo habría metido por debajo de `#ig-nota-ov` (**319**), que es un velo de
  **pantalla completa**;
- la nota sigue por debajo de `#vmod-card` (**330**) y de los modales con velo (**390** y arriba):
  esas relaciones no se mueven.

**Verificado**: 9/9 puntos en los tres anchos, nota entera dentro de la ventana, sin scroll interno
y con el texto de la fuente completo. Y las **otras** notas no se mueven un píxel: la de Evidencia
mide `{l:288, t:394, w:460, h:216}` y gana 9/9 **en los dos árboles** — lo único que cambia es su
`z`, de 320 a 325.

**Los otros tres requisitos de la TAREA 2 ya se cumplían**, y se midió antes de agregar nada:
- el segundo toque al mismo ⓘ cierra la nota y **deja** el panel;
- tocar afuera cierra las dos cosas;
- el área táctil del ⓘ es **44×44** y el toque en su centro le llega al globo, **también en
  celular** (medido con `hasTouch` e `isMobile`).

### El censo de la TAREA 1c

Con todas las pestañas y secciones abiertas y los dos paneles flotantes abiertos, de los **141**
globos ⓘ que existen:

| contenedor flotante que los aloja | `z-index` | globos | ¿defecto? |
|---|---|---|---|
| ninguno | — | **138** | no: su nota no compite con nada |
| `[data-ori-cajon]` | 320 | 2 (los de las filas sembradas) | **sí** — el de este lote |
| `#indic-overlay` | 300 | 1 | no, y verificado: 9/9 |

**Ninguna otra nota de la app tiene este defecto hoy.** El único riesgo latente es `#vmod-card`
(330), que hoy no tiene un solo `[data-vinfo]` adentro: **L31-a**.

---

## 4 · El botón para agrandar (TAREA 3)

**Mismo patrón que el panel de Evidencia, a propósito.** Tres funciones y **un solo dueño** del
estado: el atributo `data-ori-max` del propio cajón.

| pieza | quién |
|---|---|
| lee el estado | `oriMaxEstado()` |
| lo escribe, con el glifo, el `aria-pressed`, el `aria-label` y el `title` **juntos** | `oriMaxPoner(on)` |
| el gesto | `oriMaxTog()`, que además deja el foco en el botón |
| el botón | un `button.btn.btn-ghost.ori-agrandar`, **sin `id`**, creado en `oriAbrir` antes de la ✕ |
| el tamaño agrandado | `[data-ori-cajon][data-ori-max="1"]`, `inset: 12px` con `!important` |

**Por qué `oriMaxPoner` es el único que escribe el atributo**: con dos lados escribiéndolo, el
panel podría quedar agrandado con el botón diciendo «Agrandar», o sea un lector de pantalla
anunciando lo contrario de lo que pasó. Es la misma razón que `indicMaxPoner` ya declara.

**Los glifos son `⤢` y `⤡`**, los mismos que el visor y Evidencia ya usan, por `textContent` y no
por `innerHTML`: es un carácter, y esta casa no abre una ruta de marcado para escribirlo.

**Sin `id` y por su CLASE**: el cajón se crea y se destruye en cada apertura, así que un `id` suelto
entraría al censo de controles del estudio por existir. Y la clase es **la misma marca** que el CSS
usa para esconderlo en el celular — una sola marca y no dos.

Medido con el gesto real a 1440 px: **980×693 → 1416×876** (gana 436 px de ancho y 183 de alto), el
mismo botón restaura **exacto** a 980×693, el cuerpo conserva su `overflow: auto` y el documento no
gana un píxel de scroll.

### El estado no se guarda — y acá es por construcción

`oriCerrar` **destruye** el cajón y `oriAbrir` lo crea de cero, así que el atributo nace ausente:
no hay variable de módulo que pueda sobrevivir a un camino de cierre nuevo, que es lo que el
precedente de Evidencia tuvo que apagar en las dos puertas. Lo único que `oriAbrir` hace es llamar a
`oriMaxPoner(false)` **después** del `appendChild` —antes, el `querySelector` no encontraría nada y
el botón nacería sin glifo—.

### En el celular no se muestra

`@media (max-width: 560px)`, el **mismo corte** que el botón de Evidencia, con la medición al lado:
a 390 px el panel ya mide 358 de 390 px, así que agrandarlo gana **ocho** px de ancho. Se esconde
por CSS y **queda en el DOM**: crear o no crear el botón según el ancho dejaría el panel a medias al
rotar el teléfono. Si Maicol lo quiere ahí, es sacar la media query — **L31-b**.

---

## 5 · La escalera de Escape: un Escape, un paso

| estado | qué hace un Escape |
|---|---|
| hay una nota ⓘ abierta | cierra **la nota** y nada más |
| sin nota, panel agrandado | lo devuelve a su **tamaño normal** |
| sin nota, panel normal | **cierra** el panel |

**Antes era un solo paso para todo**: medido en el árbol anterior, en escritorio y en celular, un
Escape con la nota abierta cerraba **las dos cosas**. El motor de `#vinfo-card` corta con
`stopPropagation`, que **no** detiene a otro oyente del **mismo nodo** y la **misma fase**, y el del
panel corría justo después.

**Cómo se resolvió sin tocar el motor de la nota**: un segundo oyente **en captura que SOLO ANOTA**
el evento (`ev.__oriNotaViva`), registrado al abrir el panel. No actúa, no cierra nada y **no corta
nada**. El que actúa sigue siendo el de burbuja, que lee la marca.

⚠️ **Por qué no se puede preguntar en burbuja**: ahí el oyente de la tarjeta ya corrió y la cerró,
así que «¿había una nota abierta?» ya no se puede contestar. El observador de captura mira **antes**.

⚠️ **Por qué el observador no corta**: la decisión ya declarada en ese código es que el cajón «no es
modal y no tiene que ganarle la tecla a un cuadro que se abrió después». Si el observador cortara en
captura, un modal que se abrió encima dejaría de recibir su Escape. Como sólo anota, el que actúa
sigue sin correr cuando algo de encima corta con `stopImmediatePropagation`.

⚠️ **Los DOS oyentes se retiran en `oriCerrar`**: un oyente de Escape que sobreviva al cierre del
panel le sigue anotando el evento a todo lo que corra después.

**Con una palabra se arreglaba a nivel global** (`stopImmediatePropagation` en el motor), y queda
declarado en **L31-c** con el motivo de no haberlo hecho: ese motor es el de los 141 globos.

---

## 6 · La verificación

**La matriz de la orden, 18 celdas en verde**: las dos secciones («Cavidades y función» y «Válvulas
— causas de la lesión») × tres anchos (1440, 756 y 390 px) × dos estados (normal y agrandado),
todas con la nota ganando **9/9** puntos, entera dentro de la ventana, sin scroll interno y con el
texto de la fuente completo. A 390 px el estado agrandado se midió forzándolo por `oriMaxPoner`,
que es el caso real de agrandar en escritorio y después achicar la ventana.

**La sonda** es `scripts/_probe_l31.mjs`, con los cuerpos aparte para que los acentos graves sean
código llano: `_probe_l31_t1_cuerpo.js` (el diagnóstico), `_probe_l31_censo_cuerpo.js` (el censo de
la 1c y su control negativo) y `_probe_l31_t3_cuerpo.js` (la matriz y el ciclo del botón). El ancho
se emula por `ANCHO`, que el arnés de la suite no expone —ahí vale ~756 px—.

**El barrido** es `scripts/_mut_l31.py`: **15/15 mutaciones dirigidas muertas**, con las 15 anclas
verificadas **antes** de correr, en un worktree y nunca sobre el árbol vivo, con el md5 del vivo
idéntico antes y después, y **cinco que no revierten nada: la aplican DE MÁS**.

**Los casos** son **TC-1175** (la nota por encima y la matriz), **TC-1176** (el botón y su ciclo) y
**TC-1177** (la escalera de Escape), los tres con el gesto real, cada uno con su denominador
declarado y al menos un control negativo. A/B contra `c48d3d9` con el archivo de casos **final**:
los tres caen **por condición y cero por excepción** (5, 1 y 1 condiciones).

**La suite completa NO cerró en esta sesión** y queda declarada en **L31-e**: las dos pasadas se
colgaron con un `node` de más de dos horas y **cero Chrome vivos**, sin que el tope por lote
actuara, con la máquina entre 4 y 10 de carga por procesos ajenos. La primera llegó a 588 casos, la
segunda a 267. **Lo que sí se midió** son los **158 casos que tocan lo que este lote cambió**, en
serie y en grupos de 12 a 14: **156/158**, con los dos rojos explicados —**TC-900** es uno de los
28 conocidos y el elemento que encuentra encima es `cine-ov`, el visor; y **TC-1109** es un efecto
de lote **preexistente**, probado con A/B: el mismo grupo contra `c48d3d9` da 10/14 con él entre
sus rojos, y aislado pasa—. El corredor dirigido es `scripts/_sel_l31.sh`.

**Dos casos maduros adaptados y uno era un rojo legítimo**: **TC-1092** apretaba «el primer botón
del encabezado» para probar la ✕, y desde este lote el primero es el de agrandar — hoy pide la cruz
por su `aria-label`, o sea por lo que la identifica y no por su posición. Y **TC-1175** necesitó
barrer las capas **antes de cada medición** (el cartel de CeiboLink lo reabre su propio sondeo) y
acotar su denominador **a la ventana** (sin eso marcaba `ecoDrawer`, el cajón cerrado que vive en
`[-252, 0]`). **L31-f**.

---

## 7 · Las cuatro trampas que este lote pagó

**1 · El `#login-overlay` da 0/9 en todos los puntos y se lee como «la nota está tapada».** Es
`position: fixed` con `inset: 0` y `z-index: 2147483000`, así que mientras esté visible
`elementFromPoint` devuelve **el overlay** en los nueve puntos. La primera corrida de TC-1175 dio
0/9 en todo **con el control negativo cayendo también**, que es la firma de que el problema es del
caso; la segunda dio 9/9 con el mismo árbol. Los tres casos esconden el overlay antes de contar un
punto, y TC-1175 lleva además un **denominador que nombra la capa culpable** si quedara otra: una
capa ganando los nueve puntos y «la nota está tapada» se leen igual.

**2 · Dos IIFE seguidos sin punto y coma: el segundo se lee como una LLAMADA del primero.** El
cuerpo del censo nació con dos bloques y el error fue `(intermediate value)(...) is not a function`,
que no apunta a la línea del punto y coma que falta.

**3 · Un acento grave en MI comentario dentro de un caso.** El cuerpo del caso es un template
literal: el guardián del insertador contó **6** donde debían haber **4** y paró antes de escribir
nada. Era «el `oriCerrar` directo» en un comentario.

**4 · Cerrar el panel con un clic se lleva la nota puesta.** El control negativo de TC-1177 necesita
el panel cerrado **con su nota todavía abierta**, y cualquier clic fuera de la tarjeta la cierra —el
motor de la nota lo hace en captura—, así que un gesto sobre la ✕ dejaba la escena sin lo único que
hacía falta. Ese paso cierra el panel por su propia puerta y lo dice.

**Y un hueco de mi propia cobertura, que el barrido destapó.** La mutación 15 —el observador de
captura que **no** se retira— **sobrevivió** al primer barrido: mi control negativo probaba que el
observador «no marcó» el evento, y no marca porque **no hay nota abierta** que mirar. «Se retiró» y
«no tenía a quién mirar» se leen igual. Entra el **CONTROL NEGATIVO 2**, que deja la nota abierta y
cierra el panel: si el observador siguiera puesto, marcaría ese Escape. Re-corrida sobre el mismo
`index.html`: **muerta**.
