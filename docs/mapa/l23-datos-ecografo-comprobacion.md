# Mapa — lote 23: la tarjeta «Datos para el ecógrafo», el panel «Comprobar la conexión» y los cuatro «?»

Los tres pedidos que faltaban del **contrato 1.5** de CeiboLink (§Q1, §Q2 y el pedido 4 del
handoff). El pedido 3 —el aviso del cine que no se puede reproducir— lo cerró el **lote 21**.

Está armado sobre el commit de cierre del lote 23 y **no guarda números de línea** a propósito:
la línea cambia en cada edición, el nombre de la función no.

**De dónde sale:** la prueba del **30/11/2026** en el hospital (Windows 11 de dominio, usuario sin
permisos de administrador, SonoScape E2 por cable directo). Configurar el cable llevó **una hora**
porque los números hay que saberlos de antemano, y cuando no llegaba nada el síntoma era siempre
el mismo —una lista vacía— sin forma de saber por qué.

---

## 1 · La compuerta de versión, y por qué hizo falta escribirla

| pieza | qué contesta |
|---|---|
| `clnkVerNum(v)` | convierte `'1.5.1'` en **105**. Falla a **0** con una versión vacía, nula o que no se entiende |
| `_clnkVerNum` | el número de la última versión que el conector informó. Lo escribe `clnkLeerEstado`, en la misma línea donde ya escribía `_clnkVersionVieja` |
| `clnkEs15()` | el **único** predicado de «el puente implementa la 1.5». Lo consultan las tres piezas de la tanda |

⚠️ **EN ESTA APP NO HABÍA NINGÚN COMPARADOR POR NÚMERO, medido antes de escribirlo.** Lo único
que había era **`_clnkVersionVieja`**, que compara el **prefijo `'1.0.'`**: contesta otra pregunta
—«es el conector 1.0, el que no tiene las dos rutas de la 1.1»— y no sirve para distinguir una 1.5
de una 1.4. El comparador por número menor **sí** existía, pero en el **conector falso** del arnés
(`scripts/_conector_falso.mjs`, la función `menor`), que es otro programa.

⚠️ **SE COMPARA EL NÚMERO MENOR Y NO LA CADENA**, por lo mismo que el falso: el contrato §7 dice
que `'1.5.0'` y `'1.5.1'` implementan los dos el contrato 1.5, y **ya hay dos puentes 1.5
publicados**. Con una comparación de texto, el **1.5.1** —que es el que el médico va a instalar—
quedaría afuera de todo lo que esta tanda agrega. Lo fija la mutación **36**.

⚠️ **`_clnkVersionVieja` NO SE DERIVA DE ACÁ, aunque la cuenta casi coincida.** `indexOf('1.0.')`
y `=== 100` difieren en un borde —la cadena `'1.0'` sin tercer componente— y cambiar la conducta de
un camino maduro, que leen el pintado de la conexión y la fila de cada equipo, para ahorrar tres
líneas no vale. **Son dos lectores de la versión con dos preguntas distintas**, y queda dicho que
son dos.

**FALLA CERRADO:** sin versión, con una que no se entiende o con el conector sin contestar, el
número queda en 0 y **nada nuevo se dibuja ni se pide**. Es la conducta de hoy.

⚠️ **EL NÚMERO SE CONSERVA CUANDO EL CONECTOR DEJA DE RESPONDER, y es a propósito**: la rama
`r.red` de `clnkLeerEstado` vuelve antes de leerlo, así que queda el de la última lectura que sí
contestó. De eso depende que el botón de comprobar **esté** en el cartel de «no responde», que es
justo donde el handoff lo pide.

---

## 2 · Los dos bloques de «Datos para el ecógrafo» (§Q1)

| función | qué hace |
|---|---|
| `clnkBloquesConexion(cont, dirs)` | el reparto: una sección por dirección, en el **mismo** orden que los chips (`clnkDirsOrden`) |
| `clnkBloquesDir(cont, x)` | los **dos** bloques de UNA dirección, o el primero y el motivo de por qué falta |
| `_clnkBloque(cont, titulo, rotuloTipo, filas, apagada, marca)` | el molde: título con su rótulo de tipo, botón de copiar, una fila por dato |
| `_clnkBloqueTexto(filas)` | el texto del portapapeles: **un renglón por dato, con su rótulo** |

**Las marcas del DOM:** `data-clnk-q1` (la sección entera), `data-clnk-q1-dir` (una por
dirección), `data-clnk-bloque` con los valores `ecografo`, `destino` y `sin-ecografo`, y
`data-clnk-bloque-apagada`.

⚠️ **LOS BLOQUES VAN POR DIRECCIÓN Y NO UNA VEZ, y eso lo decide el contrato**: `ecografo` y
`destino` viven **dentro** de cada elemento de `direcciones`. Con dos direcciones son dos pares de
bloques, cada uno con su rótulo, y el médico elige. §Q1 y el handoff lo dicen con todas las letras:
el puente **no puede** saber cuál de dos cables va al ecógrafo, y «equivocarse le hace perder una
tarde al médico». Una página que eligiera por él acertaría a veces, y un acierto y un error se
leen igual.

⚠️ **LA FILA DE CHIPS DE ARRIBA NO SE TOCA.** Sigue publicando el puerto, el nombre y todas las
direcciones con su rótulo, su alias del menú DICOM y su «Copiar». Lo de abajo se **agrega**: los
chips son el inventario de la computadora —y hay cuatro casos de la batería que los miden— y los
bloques son la instrucción de qué escribir en cada menú.

⚠️ **DOS CAPAS QUE FALLAN HACIA NO DIBUJAR:** `clnkEs15()` **más** la comparación estricta de sus
campos. Contra un puente 1.4.0 ni el predicado da verdadero ni los campos vienen. Con una sola
capa, un puente que informara mal su versión dibujaría bloques vacíos.

### Cuándo el primer bloque no está, y qué se dice

§Q1 declara **tres** casos en que `ecografo` viene `null`, y los tres tienen el mismo motivo: no se
puede calcular, y «una sugerencia de otra calle no se distingue de una buena mirándola». Así que
**no se dibuja Y SE DICE POR QUÉ**: un bloque que falta sin explicación manda al médico a buscar el
número en otra parte.

Los **dos** que esta página puede distinguir sola:

| caso | cómo lo sabe | qué dice |
|---|---|---|
| una `169.254.x.x` | por el prefijo de la dirección, como ya lo hace la fila de chips | «se la asignó sola la computadora y puede cambiar en el próximo arranque» |
| sin máscara | el campo `mascara` viene en `null` | «sin ella no se sabe qué direcciones quedan del mismo lado» |

El **tercero** de §Q1 —una calle sin lugar para dos máquinas— **no se puede derivar sin la máscara
en la mano**, así que cae en el texto general y no se afirma de más.

⚠️ **`destino` SÍ VA EN ESOS CASOS**, que es lo que el contrato dice textualmente: no depende de la
máscara. El segundo bloque contesta «adónde manda», y eso se sabe siempre.

### El botón de copiar

Reusa **`data-clnk-copiar`** y su manejador delegado, que es el único que esta app tiene para
copiar —con sus dos vías y su aviso cuando las dos fallan—. Lo único nuevo es
**`data-clnk-copiar-rot`**: ese manejador mete el **valor copiado** en el toast, y un bloque de
tres renglones ahí adentro es un toast de tres renglones. Con el rótulo puesto el toast dice qué se
copió; **sin él, los cuatro usos de antes de esta tanda siguen igual**.

El texto lo arma la **misma lista de filas** que se dibuja, así que lo copiado y lo que el médico
ve en pantalla **no pueden divergir**.

### El rótulo y el apagado

El rótulo (`cable` / `Wi-Fi`) sale de **`clnkDirRotulo`**, el dueño que ya existía, y va **en el
título** del bloque y no en una nota al pie: con dos pares de bloques, «cuál es el del cable» es lo
primero que el médico necesita leer.

⚠️ **`enlace` TIENE TRES ESTADOS Y SÓLO UNO APAGA**, el mismo criterio que las tres líneas de los
chips: `false` apaga, **`null` NO apaga nada** —no se pudo averiguar no es un «no»— y contra un
puente que no informa el campo tampoco. **Apagada pero legible y copiable**: se baja el contraste y
**no** se esconde ni se deshabilita el botón, porque una dirección sin enlace puede ser la buena con
el cable todavía sin enchufar.

⚠️ **LOS TRES CAMPOS NUEVOS ENTRAN A LA FIRMA ANTI-REPINTADO** (`firmaCx`), y sin eso los dos
bloques se quedarían con lo de antes: esta sección no se repinta si la firma no cambió, así que un
cambio que **sólo** toque `ecografo` —el técnico le fija una dirección al cable y la sugerencia pasa
a existir— no se vería hasta el próximo cambio de otro campo.

---

## 3 · El panel «Comprobar la conexión» (§Q2)

| función | qué hace |
|---|---|
| `clnkComprobar()` | pide la ruta. **Sólo desde un botón**: no hay un solo llamador automático |
| `clnkCqPintar(cont, d)` | dibuja. Recibe los datos ya leídos, así que se puede medir sin red |
| `clnkCqEstado(e)` | el símbolo, el color y cómo se lee en palabras |
| `clnkCqConteo(pasos)` | los **tres** grupos por separado |
| `CLNK_CQ_ESTADOS` | la tabla de los tres estados |

**Las marcas del DOM:** `data-clnk-comprob`, `data-clnk-comprob-conteo`,
`data-clnk-comprob-cerrar`, `data-clnk-comprob-btn="red"` (el del cartel), y por paso
`data-clnk-paso`, `data-clnk-paso-estado`, `data-clnk-paso-simbolo`, `data-clnk-paso-trabado` y
`data-clnk-paso-quehacer`.

### Los tres estados

| `estado` | símbolo | color | cómo se lee |
|---|---|---|---|
| `si` | ✓ | `--green` | «bien» |
| `no` | ✗ | `--red` | «falta» |
| `no_se_sabe` | **?** | `--text2` | «no se pudo medir» |

⚠️ **«no_se_sabe» NO SE DIBUJA COMO ✗, Y ES LA MITAD DEL VALOR DE ESTA RUTA.** Son **tres** estados
y el tercero significa «no se pudo medir». El handoff y el contrato lo subrayan los dos con el mismo
argumento medido: una cruz ahí manda al médico a arreglar algo que **puede estar perfecto** —los dos
casos reales de hoy son el firewall en Mac, donde no hay regla que consultar, y los intentos de
conexión vistos desde afuera del programa— y mostrarlo como ✓ le esconde justo el dato que falta.
Así que es un «?» gris, **se cuenta aparte** y **no entra en el conteo de fallas**. Lo fijan las
mutaciones **15**, **16** y **17**.

⚠️ **UN ESTADO QUE EL CONTRATO NO DECLARA SE DIBUJA COMO «no se pudo medir» Y NO COMO FALLA.** El
contrato declara tres, pero una versión futura puede agregar un cuarto, y el lado seguro es el que
no afirma. Es la misma forma con que `clnkFmtDe` trata un formato que no conoce.

⚠️ **EL COLOR NO ES LA ÚNICA SEÑAL**, que es la regla de esta casa y está escrita en `_clnkLuz`: el
símbolo cambia de **forma** y además lleva su `aria-label`.

### El conteo propio

`todo_bien` del puente es `true` **sólo** si los seis están en `si` —un `no_se_sabe` lo deja en
`false` a propósito, para que un panel verde signifique que se midió todo— y ese matiz se pierde si
sólo se dibuja el booleano. El panel dice los **tres** grupos: «4 de 6 bien · 1 falta · 1 no se
pudo medir».

### Los textos

⚠️ **SON DEL PUENTE Y SE MUESTRAN TAL CUAL**, con `textContent`. No se reescriben acá a propósito:
`detalle` y `que_hacer` los escribió quien **sabe qué se midió**, con los números de esta
computadora adentro. Y van por `textContent` **por seguridad y no por prolijidad**: ahí adentro
viajan nombres de equipo —el AET que el ecógrafo manda— y direcciones, o sea texto que esta app no
controla. Lo fijan las mutaciones **22** y **23**.

**`que_hacer` sólo cuando no está vacía**: una lista de «qué hacer» vacía debajo de un paso que está
bien es un renglón que dice que hay algo que hacer cuando no hay nada.

**El paso `trabado` queda destacado.** El contrato lo pide «mostrado abierto»; acá no hay nada que
plegar —los seis pasos se ven enteros— así que lo que se hace es destacarlo, que es lo que ese
pedido quiere decir en esta maqueta.

### Cero pedidos automáticos

⚠️ Esta ruta se pide **sólo** cuando el médico aprieta el botón: **no** cuelga del sondeo de cuatro
segundos ni de `clnkRefrescar`. Lo que el panel mide —los intentos de conexión, el puerto, el
firewall— no cambia cuatro veces por minuto, y una ruta con token pedida sola es tráfico que el
médico no pidió. Se mide **envolviendo `fetch`** y esperando nueve segundos, que son dos vueltas del
sondeo.

### Los dos botones, y por qué están donde están

**En la cabecera**, al lado de «Actualizar», que es estática y se mira siempre: la comprobación hace
falta justo cuando **nada** anda, que es el mismo argumento con que el «?» de la guía está en ese
renglón. **No depende del token**: la ruta lo lleva, pero el paso «vinculado» es **uno de los seis**
que esa ruta contesta, así que esconder el botón sin vincular sería esconder justo el panel que dice
que falta vincular. Lo que pasa sin token es un **401**, y el panel lo **dice**.

**En el cartel de «CeiboLink no responde»**, que es donde el handoff lo pide y donde más sentido
tiene: «no responde» es el síntoma que no dice nada.
⚠️ **Y SÍ SIRVE AUNQUE EL CONECTOR NO CONTESTE**, que a primera vista parece que no: el navegador da
el **mismo** error si el programa está apagado y si algo lo bloquea —lo dice `CLNK_MSG_RED`— y el
permiso de red local negado es el segundo caso.

### El contenedor del resultado

`cfg-clnk-comprob` es **propio, estático y vacío**, y eso no es una preferencia de maquetado:
`cfg-clnk-estado` y `cfg-clnk-nums` **se vacían** en cada repintado, y el sondeo repinta cuatro
veces por minuto — el panel se habría borrado solo mientras el médico lo lee. Es la línea que
ECO-CONECTOR-1 pagó.

### Los tres fallos, cada uno con su mensaje

| qué pasó | qué dice |
|---|---|
| **404** | «este CeiboLink no tiene la comprobación. La trae una versión más nueva» |
| **401** | «falta vincular este navegador… Es el paso de arriba, «Vincular este navegador»» |
| la red | «No se pudo comprobar.» más el mensaje de las **dos causas** que esta app ya tiene |

---

## 4 · Los cuatro «?» de ayuda (pedido 4)

| clave | dónde vive | qué contesta |
|---|---|---|
| `clnk-ping` | junto al botón de comprobar, en la cabecera | el ping con error es **normal**; la prueba que vale es el «Verificar» del propio equipo |
| `clnk-codigo` | junto al campo de vinculación | se escribe **una vez** por computadora y por navegador |
| `clnk-cuarentena` | en la fila del equipo que espera decisión, **antes** de «Permitir» | **no es un error**: es una decisión que falta |
| `clnk-puerta` | dentro del bloque «La dirección del ecógrafo», en su fila | **no es una salida a internet**: la pide el equipo para dejar guardar |

Los cuatro textos salen del **mapa de problemas del conector** —sus puntos 5.8, 4.1, 7.1 y 6.1— y
están **reescritos en criollo y en descriptivo**, que es lo que esta casa manda: se dice qué pasa y
qué hacer, **sin nombrar una guía ni un documento**. Lo fija TC-1133 (a3).

Usan el mecanismo que la app ya tiene —`data-vinfo` + `vInfoClic`, con el helper **`_clnkGlobo`**—
así que heredan su tarjeta, su cierre con Escape, su foco y su área táctil de 44 px.

⚠️ **SIN `title`, y no es un olvido:** TC-500 (A3) exige que **ningún** globo de la app lo lleve,
porque la explicación vive en la tarjeta que el globo abre y un `title` encima pone un segundo
cartel compitiendo con ella. Lo que llevan es `aria-label`.

⚠️ **LOS DOS «?» DE RANURA SE CREAN O SE DESTRUYEN, NO SE ESCONDEN, y lo destapó un caso.** TC-535
exige que todos los globos con la clase `vinfo-btn-44` midan **44×44** y no tapen a ningún vecino, y
un globo con `display:none` heredado mide **0×0** — ese caso tiene razón, un área táctil de cero no
es un área táctil. La forma correcta es que la compuerta decida si el nodo **existe**, que además es
más fuerte: contra un puente 1.4.0 **no hay nada nuevo en el documento, ni escondido**. Las ranuras
son `cfg-clnk-ping-slot` y `cfg-clnk-codigo-slot`, y el llenado es **idempotente**.

⚠️ **EL DE LA CUARENTENA VA EN LAS DOS RAMAS DE `_clnkFilaGrupo`, por un ayudante y no copiado**, y
lo destapó la sonda y no la lectura: los botones de «Permitir» se dibujan en **dos** lugares de esa
función —con una sola dirección van en la línea de arriba, con varias en la línea de **su**
dirección— y el globo tiene que estar en los dos.

⚠️ **LOS CUATRO VAN DETRÁS DE LA COMPUERTA**, aunque el del código y el de la cuarentena sean texto
fijo que no necesita ninguna ruta. Es lo que la orden pide medir: con un puente 1.4.0 **nada** nuevo
en pantalla. Lo fija TC-1132 (a5) y la mutación **39**.

---

## 5 · Qué NO se tocó

- **Ningún corte clínico, umbral, fórmula de severidad ni banda.** Esta tanda mueve **qué se dibuja
  en la pantalla de Configuración** y nada más.
- **Cero campos del formulario y cero columnas de Excel** (457), **por construcción**: no entra un
  solo `<input>`, `<select>` ni `<textarea>`.
- **El informe, el EN SUMA, el PDF, el PPT y el Laboratorio**: esta tanda no escribe en ninguno.
- **El pedido 3 del handoff** (el cine que no se puede reproducir): lo cerró el lote 21.
- **`clnkPedir`** sigue siendo el **dueño único** de todo pedido al puente. La ruta nueva pasa por
  ahí, con su token, su tiempo de espera y su token de generación.
- **El conector del repositorio `ecosmart-conector`**: se leyó en **solo lectura**.
