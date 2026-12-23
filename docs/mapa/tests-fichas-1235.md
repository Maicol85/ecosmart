# Fichas de los casos TC-1235 a TC-1239 — lote 48

Los cinco casos del **lote 48** (guardar sin duplicar, 2026-12-22). El mapa de la tanda está en
`docs/mapa/l48-guardar-sin-duplicar.md`. Línea base `98709a3`; sello `v20261222-2242`, md5
`79efa5d4`.

> ⚠️ **Estas fichas salieron a archivo propio y no a `tests-fichas.md`, y es por lo de siempre:**
> `tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2 KB**, los dos en el
> techo o por encima. Medido con `wc -c` **antes** de escribir, que es la regla. **Ninguno de los
> dos se tocó.** El puntero vive en la tabla de `CLAUDE.md`, que es donde se busca.

---

## Lo que los cinco tienen en común

- **Entran por `guardarInforme` DE VERDAD**, con su card de severidades y su cartel, y **tocan los
  botones** en vez de llamar a las funciones por dentro: lo que el médico reportó es que los
  botones no alcanzaban para no duplicar, así que llamar a la función mediría otra cosa — es lo que
  el lote 45 pagó con «Borrar» y su segundo cableado.
- **Pacientes ficticios**, con nombres y documentos inventados. El repositorio es público.
- **Vacían la base al entrar y restauran los informes que había al salir.** Es obligatorio: la
  pregunta nueva depende de lo que ya hay guardado, así que un estudio que sobrevive de otro caso
  cambia el escenario y el caso mide otra cosa.
- **Cierran en su `finally` todo cartel que hayan abierto** —`[data-guard-dup]` y
  `#guard-otrafecha`— y reponen `window._ettEditandoId`. Un cartel que queda abierto se lo lleva
  puesto el helper `guardar()` del preludio y los 19 casos que siguen en el lote: es la trampa de
  TC-955 con el panel de Evidencia.
- **Las guardas piden sólo lo PREEXISTENTE.** Pedir en la guarda el dueño del lote 48 haría que el
  caso saliera temprano contra la línea base, o sea que caería por su guarda y no por una conducta
  medida — y un caso así no prueba que el arreglo haga algo. Los dueños nuevos se consultan por
  `typeof` dentro de cada condición.
- **Cancelan sus timers al resolver.** Si sobreviven, clickean el cartel del guardado **siguiente**:
  la primera versión de la sonda lo pagó con tres salidas dando una ficha y cero toasts.

---

## TC-1235 — el atado y las tres salidas del cartel

| bloque | qué mide |
|---|---|
| **(A1)** | DENOMINADOR: el primer guardado dejó UNA ficha |
| **(A2)** | el estudio queda **atado** a esa ficha — antes del lote 48 quedaba en `null` |
| **(B1)** | al volver a guardar se abre la pregunta, y es **UNA SOLA** |
| **(B2)** | con las tres salidas: `data-gd-sobre`, `data-gd-nuevo`, `data-gd-cancel` |
| **(B3)** | y los rótulos son los que el médico pidió, en orden |
| **(C1)** | «Cancelar» deja la base como estaba **y conserva el atado** |
| **(D1)** | «Reescribir» deja una sola ficha y conserva `id`, `estudioId` y `uuid` |
| **(D2)** | y el estudio sigue atado a ella |
| **(E1)** | «Guardar como segundo estudio» deja dos fichas y conserva la original |
| **(E2)** | y el atado pasa a la ficha **nueva** |
| **(F1)** | DENOMINADOR: la base quedó vacía con el atado apuntando a la ficha borrada |
| **(F2)** | el atado inválido se suelta y el estudio se guarda como ficha nueva, sin caerse |

**Contra la línea base cae por (A2), (B1), (B2), (B3), (C1), (D1), (D2) y (E2)** — `atado=null`,
`abierto=false`, `rotulos=[]`, y `(D1)` con **n=3** y los tres identificadores cambiados.

⚠️ **(F) SE MIDIÓ DOS VECES.** La primera versión borraba sólo la ficha atada y dejaba la otra del
mismo paciente y fecha: el atado inválido se soltaba —correcto— y entonces la **rama de la clave**
encontraba la otra y abría el cartel, así que el caso esperaba una ficha nueva y veía `ok=false,
n=1→1`. La conducta era correcta y la condición medía mal. El escenario que de verdad distingue es
**la base vacía**: ahí `informes[0]` no existe y, sin la verificación, el guardado se cae al
nombrar una ficha que no está.

---

## TC-1236 — una ficha, el paciente distinto y el desatado

| bloque | qué mide |
|---|---|
| **(A1)** | DENOMINADOR: los tres guardados terminaron |
| **(A2)** | el 2º y el 3º preguntaron; el 1º no, porque todavía no había nada |
| **(A3)** | con «Reescribir» queda **UNA** ficha — antes del lote 48 quedaban **tres** |
| **(B1)** | un paciente **distinto** con la misma fecha no pregunta y se guarda aparte |
| **(C1)** | DENOMINADOR: la ficha del primero quedó guardada y atada |
| **(C2)** | con otro paciente en pantalla **no** se ofrece reescribir la ficha del primero |
| **(C3)** | y la ficha del primero queda **intacta** (nombre y documento) |
| **(C4)** | el atado pasó a la ficha nueva |
| **(D1)/(D2)/(D3)** | corregir una tilde no suelta el atado: una ficha, la misma, con el nombre nuevo |
| **(D4)/(D5)** | corregir el nombre **y la fecha** a la vez sigue siendo el mismo estudio |
| **(E1)/(E2)** | **sin atado**, la pregunta la dispara el mismo paciente con la misma fecha |

**Contra la línea base cae por (A2), (A3), (B1), (C1), (C4), (D1) y (D2)** — con `n=1,2,3`, que es
el defecto del reporte (a) medido por condición.

⚠️ **(A2) SE MIDIÓ DOS VECES, por una carrera del propio caso.** La lista de carteles se llenaba
dentro del timer, y cuando no sale cartel el callback de `guardarInforme` llega en ~300 ms y
**cancela los timers**: un guardado que no preguntó no dejaba entrada, la lista de tres daba dos
elementos y la condición fallaba por el denominador. Ahora cada guardado **anota `false` al
arrancar** y lo sube a `true` al ver el cartel.

⚠️ **(D bis) —los bloques (D4) y (D5)— EXISTE PORQUE EL BARRIDO LO PIDIÓ.** M13 —la guarda
comparando cadenas en vez de identidad— **sobrevivió** a la primera pasada: mientras la fecha no se
toca, la rama de la clave encuentra la ficha igual y tapa el defecto. Con la fecha también
corregida, la clave no coincide con nada y lo único que impide duplicar es el atado.

⚠️ **(E) TAMBIÉN LO PIDIÓ EL BARRIDO.** M06 sobrevivió porque **ninguna condición tocaba la rama de
la clave**: con el atado puesto, la primera mitad de `_guardFichaIdx` contesta siempre y la segunda
no corre nunca. (E) es el camino del médico que guarda, aprieta «Nuevo estudio» y vuelve a cargar al
mismo paciente con la misma fecha.

---

## TC-1237 — el aviso de otra fecha

| bloque | qué mide |
|---|---|
| **(A1)** | cuenta los estudios del mismo paciente en otras fechas y publica la última |
| **(A2)** | y **no** cuenta al homónimo con otro documento |
| **(A3)** | CONTROL: la ficha de la **misma** fecha no se cuenta — ahí rige el punto 2 |
| **(A4)** | CONTROL NEGATIVO: un paciente sin fichas previas no dispara el aviso |
| **(B1)** | DENOMINADOR: las dos fichas del mismo paciente quedaron guardadas |
| **(B2)** | sale el aviso, dice cuántas y la fecha de la última en dd/mm/aaaa |
| **(B3)** | y **no bloquea**: un solo botón, y no es un `[role=dialog]` |
| **(C1)** | CONTROL por el camino del médico: un paciente nuevo se guarda **sin** aviso |

**Contra la línea base cae por (A1) a (A4) con `r="NO EXISTE"`, y por (B2) con el texto vacío y
(B3) sin aviso** — las cuatro primeras por el wrapper `OTRAS`, que consulta por `typeof` y deja que
la condición mida lo que mide en vez de salir temprano.

---

## TC-1238 — la marca de cambios

| bloque | qué mide |
|---|---|
| **(A1)** | DENOMINADOR: con el formulario cargado y sin guardar, **hay** cambios |
| **(A2)** | DENOMINADOR: el guardado terminó bien |
| **(A3)** | el predicado viejo **sigue** diciendo que hay algo — y por eso no alcanzaba |
| **(A4)** | pero la marca de cambios quedó limpia |
| **(A5)** | y «Nuevo estudio» abre el estudio nuevo **directo**, sin cartel |
| **(B1)** | DENOMINADOR: guardado y limpio |
| **(B2)** | DENOMINADOR: **el campo que se toca existe** |
| **(B3)** | editar un solo campo vuelve a prender la marca |
| **(B4)** | y el cartel vuelve a salir: por acá no se puede perder trabajo |
| **(C1)** | CONTROL NEGATIVO: tocar un campo con prefijo `cfg-` **no** cuenta |
| **(D1)** | DENOMINADOR: había cambios y el guardado dijo que no quedó persistido |
| **(D2)** | la marca **se conserva** tras un guardado fallido |
| **(D3)** | y el estudio no queda atado a una ficha que no existe |
| **(E1)/(E2)** | «Nuevo estudio» se lleva la marca con el estudio |
| **(F1)/(F2)** | tocar **sólo** las imágenes cuenta como cambio |

**Contra la línea base cae por (A1), (A4), (A5), (B1), (B3), (C1), (D1) y (D2)** — y **(A5) con
`cartel=true`**, que es el defecto (c) del reporte medido por condición.

⚠️ **(B2) ES UNA CONDICIÓN DE DENOMINADOR Y NO DECORA.** La primera versión del caso tocaba
`vi_ddvi`, **un id que no existe en este archivo**: la marca no se prendía, la condición daba
`false` y se leía igual que «el arreglo no funciona». Se comprueba que el campo existe y que el
valor llegó.

⚠️ **(E) y (F) LAS PIDIÓ EL BARRIDO.** M24 y M25 sobrevivieron porque en los otros escenarios la
marca de los campos contesta primero: con el formulario cargado, «sólo imágenes» nunca se ejercita,
y con el formulario vacío `_hayAlgoSinGuardar` sale por su propia condición antes de llegar a la
marca.

⚠️ **(D) ENVUELVE `CeiboStore.setLocal` Y LO REPONE EN EL `finally`.** Si se escapa, los casos que
siguen en el lote guardan sobre un store que miente y salen rojos por un motivo que no es el suyo.

---

## TC-1239 — la normalización, con un solo dueño

| bloque | qué mide |
|---|---|
| **(A1)** | las cinco formas del mismo nombre normalizan a una sola |
| **(A2)** | CONTROL NEGATIVO: dos nombres distintos **no** normalizan igual |
| **(A3)** | el documento sigue siendo la forma compacta sin puntos, guiones ni espacios |
| **(B1)** | la clave de nombre es la misma con tilde, sin tilde y con dos espacios |
| **(B3)** | y la clave de **documento** sale del mismo dueño: con puntos da la misma que sin ellos |
| **(B2)** | CONTROL: la clave lleva la **fecha** adentro |
| **(C1)** | un nombre que difiere sólo en la tilde o en los espacios resuelve al que ya está |
| **(C2)** | **la regla del documento no se movió**: dos homónimos siguen siendo dos pacientes |
| **(C3)** | y con el mismo documento resuelve aunque el nombre no se parezca |
| **(C4)** | CONTROL NEGATIVO: otra fecha y otro paciente siguen sin resolver a nada |
| **(D1)** | el predicado sin fecha usa la misma regla |
| **(D2)** | CONTROL NEGATIVO: la raya `—` que guarda el informe **no** es un dato |

**Contra la línea base cae por (A1), (A2), (A3), (B1), (C1), (D1) y (D2)** — y **(B1) muestra las
tres claves distintas** (`ana pérez`, `ana perez`, `ana  perez`), que es la normalización vieja
medida por condición. **(B3) la pidió el barrido**: M30 —el documento sin normalizar en la clave—
sobrevivía porque ninguna condición usaba un documento con puntos.

⚠️ **LA GUARDA DE ESTE CASO PIDE SÓLO LO PREEXISTENTE** —las claves de duplicado, su índice y su
buscador—, así que contra la línea base cae por lo que mide. Los dueños nuevos pasan por los
wrappers `NN`, `DN` y `MPf`.

⚠️ **Y UNO DE ESOS WRAPPERS SE ESCRIBIÓ RECURSIVO POR UN REEMPLAZO GLOBAL**, y el caso salió con
`RangeError: Maximum call stack size exceeded` en vez de un rojo legible: al redirigir los usos a
`hayC()` en TC-1238, el reemplazo tocó también la propia definición del wrapper. **Un wrapper no se
redirige con un reemplazo global sobre el bloque que lo define.**
