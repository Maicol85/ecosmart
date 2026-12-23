# Lote 48 — guardar sin duplicar

Mapa del lote 48 (2026-12-22). Línea base `98709a3`, el cierre del lote 47.
Sello **`v20261222-2242`**, md5 **`79efa5d4`**, **210.221** líneas.

Se abre a demanda. **No guarda números de línea a propósito**: la línea cambia en cada edición, el
nombre de la función no.

---

## 1. El problema, medido antes de tocar nada

Las tres cosas que el médico reportó, reproducidas en Chrome real con pacientes ficticios
(`scripts/_probe_l48.mjs`, que sirve para los dos árboles):

| escenario | antes | después |
|---|---|---|
| **(a)** estudio nuevo con paciente → Guardar ×3 | **1 → 2 → 3 fichas** | **1 → 1 → 1** |
| **(b)** abrir desde Guardados → Sobreescribir → Guardar ×2 | 1 → **2 → 3**, con el atado en `null` justo después de contestar | 1 → **1 → 1**, con el atado conservado |
| **(c)** guardar y apretar «Nuevo estudio» | el cartel sale (`display:flex`) | no sale; vuelve a salir al tocar un campo |
| **(d)** paciente distinto, misma fecha | 2 fichas, sin cartel | igual: 2 fichas, sin cartel |
| **(e)** mismo paciente, otra fecha | 2 fichas, sin ningún aviso | 2 fichas **y el aviso** |

⚠️ **Y DOS DE ESOS RENGLONES SE MIDIERON DOS VECES, porque la primera pasada tenía el denominador
mal y daba la respuesta «correcta» por el motivo equivocado.** (c) daba `hayCambios=false` tras
tocar un campo —la sonda escribía en **`vi_ddvi`, un id que no existe en este archivo**, así que no
tocaba nada—; y (d)/(e) daban una sola ficha porque la sonda **vaciaba la base** entre los dos
guardados. Es la lección del denominador que `CLAUDE.md` ya tiene escrita, pagada por tercera vez:
**comprobar que el campo existe y que el evento llegó antes de creerle a la respuesta.**

---

## 2. El atado: `window._ettEditandoId` (punto 1)

**No hay mecanismo nuevo.** `window._ettEditandoId` es el que la app tiene desde siempre para «el
estudio abierto corresponde a esta ficha»; lo escriben `editarInforme` (desde Guardados) y
`cargarEstudioPorId` (desde el QR). Lo que el lote 48 agrega es que **los tres caminos de guardado
también lo escriban**, que es lo único que faltaba — antes los dos botones del cartel lo ponían en
`null`, y de ahí salía el «se olvida» del reporte (b).

Se escribe **dentro del callback y sólo con `_ok` verdadero**. Si el guardado falló, la ficha no
existe y atar el estudio a ella dejaría el próximo «Reescribir» apuntando a un id que no está en la
base: lo mide **TC-1238 (D3)** y lo mata **M04**.

**Se suelta** en tres sitios, y los tres ya son los que el pedido nombra:
- **«Nuevo estudio»** → `limpiarCampos` ya lo ponía en `null` desde antes de este lote;
- **abrir otro estudio** → `editarInforme` / `cargarEstudioPorId` lo reasignan;
- **cargar otro paciente** → `_guardAtadoIdx`, abajo.

---

## 3. `_guardAtadoIdx` — la guarda más importante del lote

Devuelve el índice de la ficha atada, o `-1`, y **suelta** `_ettEditandoId` en dos casos:

1. **La ficha ya no está** (se borró desde Guardados con el estudio en pantalla). Sin esto el cartel
   se abre para ofrecer reescribir algo que no existe y «Reescribir» se cae a insertar — o sea
   duplica en silencio justo por el camino que el médico eligió para no duplicar. Lo mide
   **TC-1235 (F)** con la base vacía, que es el escenario que de verdad lo distingue, y lo mata
   **M14**.
2. **Ya no es el mismo paciente.** Es lo que el pedido llama «se desata al cargar otro paciente».
   Sin ella, abrir el estudio de A, escribir encima los datos de B y apretar «Reescribir»
   **reemplaza la ficha de A con los datos de B conservando su id y su uuid** — A desaparece de la
   base y sus imágenes, que cuelgan del uuid, pasan a pertenecer al registro de B. No es
   hipotético: es textualmente el fallo que `limpiarCampos` documenta haber reproducido y que
   «destruyó un paciente de prueba». Hasta este lote la única defensa era que `guardarInforme`
   apagaba el atado en los dos botones del cartel; el punto 1 pide lo contrario, así que la defensa
   tiene que vivir **en el consumidor** y no en un listener: así cubre cualquier camino que cambie
   el paciente, no sólo los que despachan un evento. Lo mide **TC-1236 (C)**.

⚠️ **Se pregunta con `_dupMismoPaciente`, la regla de identidad de todo el archivo, y no con una
comparación de cadenas.** Corregirle una tilde o un espacio al nombre **no** es cargar otro
paciente: con `!==` pelado, cada corrección de ortografía soltaría el atado y el guardado siguiente
duplicaría la ficha. Lo mata **M13**.

⚠️ **Y M13 SOBREVIVIÓ A LA PRIMERA PASADA DEL BARRIDO, porque la rama de la clave la tapaba.**
Mientras la fecha no se toca, `_dupBuscarClave` encuentra la ficha igual y por fuera se ve lo
mismo: el atado se suelta, la clave lo repone. El escenario que las separa es **corregir el nombre
y la fecha a la vez** —ahí la clave ya no coincide con nada y lo único que impide duplicar es que
el atado haya sobrevivido—, y es la condición **(D bis)** que TC-1236 tuvo que ganar.

---

## 4. La pregunta única (punto 2)

`_guardFichaIdx(informes, inf)` decide si se abre, mirando **dos cosas en este orden**:

1. **el atado**, por `_guardAtadoIdx`;
2. **el mismo paciente con la misma fecha** ya guardado, por `_dupBuscarClave` — el dueño que los
   tres importadores ya usan, que lleva la fecha adentro, manda el documento y usa el nombre sólo
   cuando a una de las dos fichas le falta.

⚠️ **El orden no es caprichoso:** con el estudio atado a una ficha manda esa, aunque haya otra del
mismo paciente y fecha. El médico abrió ESA y es la que espera corregir; resolver por clave podría
devolver la otra —la base deja tener dos del mismo paciente y fecha, que es justamente lo que
«Guardar como segundo estudio» produce— y reescribiría la que no estaba mirando.

El cartel es **el de antes**, con una condición más ancha para abrirlo y un motivo más. Lleva
`data-guard-dup` con el valor `atado` o `fecha` según por qué salió, y sus tres botones llevan
`data-gd-sobre`, `data-gd-nuevo` y `data-gd-cancel`. **Marcas propias y no «el primer
`[role=dialog]` visible»**: con un cartel que otro camino dejó abierto, buscar por rol encuentra el
ajeno — es lo que la tanda EQ pagó con `data-borr-conf`.

| botón | qué hace |
|---|---|
| **Reescribir el que ya está** | conserva `id`, `estudioId` y `uuid` de la ficha original — es lo que no desconecta las imágenes. Lo miden **TC-1235 (D1)** y lo matan **M09** (uuid) y **M10** (estudioId). |
| **Guardar como segundo estudio** | ficha nueva, y el atado pasa a ella. **TC-1235 (E)**, **M03**, **M11**. |
| **Cancelar** | no cambia nada, el atado incluido. **TC-1235 (C1)**, **M08**. |

⚠️ **PREGUNTA AUNQUE NO HAYA CAMBIOS DESDE EL ÚLTIMO GUARDADO**, por decisión expresa del médico.
Es lo contrario de lo que el punto 4 decide para «Nuevo estudio», y es a propósito: allá la
pregunta protege de **perder** trabajo —sin trabajo nuevo no hay nada que perder y preguntar
entrena a cerrar sin leer—, y acá protege de **duplicar** una ficha, que pasa exactamente igual con
el formulario intacto. **Las dos reglas miran cosas distintas.**

**Sin paciente no aplica**, con el mismo predicado que ya decide «hay paciente» en esa función
(`nombre || ci`).

---

## 5. El aviso de otra fecha (punto 3)

`_guardOtrasFechas(informes, inf)` cuenta los estudios del **mismo paciente** en **otras** fechas y
publica la más reciente; `_guardAvisoOtraFecha(n, ultima)` lo dibuja.

- Se calcula **antes** de guardar: después, `nuevoInforme` ya está en la lista y se contaría a sí
  mismo. Lo mata **M18**.
- Reusa `_dupMismoPaciente`, así que **un homónimo con otro documento no se cuenta** — si no, el
  aviso le diría al médico que el paciente que tiene delante ya tiene estudios que son de otra
  persona. Lo mata **M17**.
- La fecha que publica es la del **estudio** y no la de guardado, en dd/mm/aaaa.
- **No bloquea ni pregunta**, y **no es un diálogo nativo**: la trampa de `CLAUDE.md` dice que
  ningún camino que un caso recorra abre uno, y éste corre justo después de un guardado con éxito,
  que es el camino que más casos de la batería recorren. Se destruye al cerrarlo —así no deja un id
  que los barridos de «Nuevo estudio» puedan alcanzar— y se va solo a los diez segundos.
- Va **después** del toast de éxito y no en su lugar: lo primero que el médico tiene que leer es que
  su estudio quedó guardado. Y va en su propio cartelito porque `toast` reescribe un único elemento
  —lo documenta la trampa del PPT—, así que dos seguidos dejan ver sólo el último.

---

## 6. La marca de cambios (punto 4)

`_guardSucio` + `_guardHayCambios()`, y **`_hayAlgoSinGuardar` NO SE TOCA**.

El predicado viejo responde «¿hay algo en el formulario y en las imágenes?», no «¿hay algo **sin
guardar**?»: un estudio recién guardado tiene las dos cosas llenas, y de ahí salía el cartel que el
médico reportó. Lo miden **TC-1238 (A3)** —que registra que el predicado viejo sigue diciendo `true`
y por eso no alcanzaba— y **(A4)**.

⚠️ **No se toca porque lo miran además `beforeunload` —cerrar la pestaña, donde la app no puede
ofrecer «Guardar» porque el diálogo lo pone el navegador— y «Cerrar sesión», que no están en este
pedido.** Lo que el punto 4 pide es una **condición más** en `nuevoEstudio()`, y ahí va: las dos
tienen que decir que sí para que se pregunte.

- **Se prende** en el hook que ya existe: los listeners `input`/`change` en captura que
  `_autosaveInit` engancha para el autoguardado. Dos pares de listeners sobre el mismo evento son
  dos listas paralelas, y la segunda es la que se queda vieja. Lo mata **M23**.
- **Sólo cuentan los campos del estudio**: el listener alcanza todo el documento —la contraseña del
  login, los filtros, Config—, y el filtro es `_CAMPOS_FUERA_DEL_ESTUDIO`, la regex que esa
  pregunta ya tiene resuelta. Se consulta, no se copia. Lo miden **TC-1238 (C1)** y lo mata **M22**.
- **Las imágenes entran por `_imgEditado`**, que es el dueño de «el médico tocó las imágenes» y
  tiene once call sites; los cineloops encolados y lo de CeiboLink por confirmar, por sus listas.
  **TC-1238 (F)**, **M25**.
- **Se limpia al guardar con éxito y no antes**, en los tres caminos y desde dentro del callback: si
  el guardado falla la marca se conserva, que es lo único que evita que un fallo de cuota deje a
  «Nuevo estudio» borrando el estudio sin preguntar. **TC-1238 (D2)**, **M21**.
- **«Nuevo estudio» se la lleva con el estudio** (`limpiarCampos`), junto al atado: sin eso cruza de
  estudio a estudio y abrir uno guardado —que repone los campos con `.value`, sin despachar
  eventos— dejaría el aviso saliendo sobre un estudio que el médico no tocó. **TC-1238 (E)**,
  **M24**.
- **Falla cerrado**: ante un error contesta que sí hay cambios. Preguntar de más cuesta un clic.

**No se puede perder trabajo por acá**, que es lo único que importa del cambio: editar un solo
campo después de guardar vuelve a prender la marca y el cartel vuelve a salir. **TC-1238 (B)**,
**M20**.

---

## 7. La normalización de identidad, con un solo dueño

`_dupKeys` armaba las dos claves con la normalización escrita a mano adentro. El punto 2 necesita la
misma pregunta desde `guardarInforme`, así que la normalización salió a **dos funciones** y
`_dupKeys` las llama:

- **`_dupNombreNorm`** — quita diacríticos (`NFD` + rango combinante), colapsa espacios **incluido
  el no separable** —que llega pegado de un copiar y pegar y normalizaría distinto—, recorta y baja
  a minúsculas.
- **`_dupDocNorm`** — la forma compacta sin puntos, guiones ni espacios. **No se movió**: es lo que
  `_dupKeys` ya hacía, y lo mismo que `_buscaDoc` hace para el buscador (dos copias a propósito:
  `_buscaDoc` vive en el bloque de Referencias y desde acá no se la alcanza).
- **`_dupMismoPaciente`** — la misma regla **sin la fecha**, que es lo que el punto 3 necesita.

⚠️ **Y SE AFINÓ, que es lo que el pedido pide con esas palabras.** El nombre bajaba a minúsculas y
nada más: «Ana Perez», «Ana Pérez» y «Ana  Perez» eran **tres** claves distintas, medido antes de
tocar. Ahora son una.

⚠️ **ESO ALCANZA A LOS TRES IMPORTADORES, y es un cambio de conducta DECLARADO Y MEDIDO.** A/B
contra la línea base, con el detector de que son dos árboles:

| caso | base | vivo |
|---|---|---|
| nombre igual | 0 | 0 |
| **sin tilde** | **−1** | **0** |
| **con tilde** | **−1** | **2** |
| **espacio doble** | **−1** | **0** |
| **un espacio** | **−1** | **2** |
| sólo mayúsculas | 0 | 0 |
| **homónimo con otro documento** | **−1** | **−1** |
| mismo documento, otro nombre | 1 | 1 |
| otra fecha *(control negativo)* | −1 | −1 |
| otro paciente *(control negativo)* | −1 | −1 |

O sea: **sólo agrega** coincidencias, nunca quita. Un par que hoy se duplica puede pasar a
reconocerse como el mismo estudio; dos fichas que hoy se reconocen siguen reconociéndose. **Y la
regla del documento de `_dupBuscarClave` no se mueve**: dos homónimos con documentos distintos
siguen siendo dos pacientes aunque el nombre normalice igual.

⚠️ **NO TOCA NADA GUARDADO**: las claves se **derivan** en cada pasada y no se persisten, así que
ningún estudio en disco cambia de forma y el round-trip del backup queda intacto.

---

## 8. El helper `guardar()` de la batería

⚠️ **HUBO QUE BLINDARLO, y sin eso la batería entera se cuelga.** El cartel ahora puede salir
**aunque el estudio no se haya abierto desde Guardados**: basta otra ficha del mismo paciente y la
misma fecha en la base, y un caso que deje un estudio sin borrar le cambia el escenario al
siguiente. Sin el clic, `alTerminar` no corre, el `await` no vence nunca y el `node` se queda
quieto sin imprimir nada — que es la trampa que `CLAUDE.md` ya tiene escrita con `borrConfirmar` y
que costó una hora y media en la tanda EQ.

El helper clickea **«Guardar como segundo estudio»**, que es exactamente lo que hacía antes de este
lote: insertar una ficha nueva. Así **ningún caso cambia de escenario**.

⚠️ **Y las sondas y los casos de este lote cancelan sus timers al resolver.** La primera versión de
la sonda no lo hacía: `sembrar` resolvía por el callback a los ~300 ms y sus timers seguían vivos,
así que a los 480 ms clickeaban el cartel del guardado **siguiente** —con `resp` nulo, o sea
«Cancelar»—. Las tres salidas daban una ficha, `ok:false` y cero toasts, que se lee igual que «el
botón no hace nada».

⚠️ **Y la lista de carteles vistos se anota en FALSO al arrancar y se sube a verdadero al verlo.**
Anotarla dentro del timer dejaba la lista corta: sin cartel el callback llega antes y cancela los
timers, así que un guardado que no preguntó no dejaba ninguna entrada — tres guardados daban dos
elementos y la condición fallaba por el denominador, no por la conducta.

---

## 9. Los casos y las mutaciones

| caso | qué fija |
|---|---|
| **TC-1235** | el atado tras cualquier guardado, la pregunta única con sus tres salidas y sus rótulos, reescribir conservando id/estudioId/uuid, y el atado inválido que se suelta |
| **TC-1236** | tres guardados → una ficha, otro paciente con la misma fecha que no pregunta, el desatado al cargar otro paciente con la ficha del primero intacta, la tilde que no es otro paciente, y la pregunta sin atado |
| **TC-1237** | el aviso de otra fecha: el cálculo, el homónimo que no cuenta, el camino del médico y su control negativo |
| **TC-1238** | la marca de cambios: no preguntar tras guardar, volver a preguntar al editar, el filtro de los campos de Config, el fallo de guardado, la limpieza en «Nuevo estudio» y las imágenes |
| **TC-1239** | la normalización con su dueño único, las claves que salen de ahí, el efecto en los importadores y la regla del documento |

**30 mutaciones dirigidas, 30 muertas** (`scripts/_mut_l48.py`), en un worktree y nunca sobre el
árbol vivo, cuyo md5 quedó idéntico antes y después. **Cinco de las 30 no revierten nada: aplican
el arreglo DE MÁS** —preguntar con un paciente distinto (M07), la regla del documento rota (M29),
«Nuevo estudio» que deja de preguntar (M20), el atado escrito aunque el guardado falle (M04) y el
listener sin filtro (M22)—.

⚠️ **La primera pasada dejó SEIS supervivientes y los seis eran huecos de los casos, no del
código**: M06 (la rama de la clave nunca corría, porque con el atado puesto la primera mitad
contesta), M13 (ver § 3), M14 (faltaba el escenario de la ficha borrada), M24, M25 (faltaba tocar
sólo las imágenes) y M30 (faltaba una clave con un documento con puntos). Los seis se cerraron con
condiciones nuevas. **Un caso que no se puede hacer fallar no está probando nada.**

---

## 10. Las fichas

En `docs/mapa/tests-fichas-1235.md` (TC-1235 a TC-1239).
