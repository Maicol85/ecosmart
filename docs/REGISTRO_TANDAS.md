## Lote 48 — guardar sin duplicar (2026-12-22)

**Sello** `v20261222-2242` · **md5** `79efa5d4` · **210.221** líneas · línea base `98709a3`
(sello `v20261222-1925`, md5 `b9da7b39`, 209.887 líneas), el cierre del **lote 47**, que es a la vez
`origin/main`: **el lote 47 está pusheado** —lo que corrige lo que `CLAUDE.md` declaraba—.
⚠️ **Y EL LOTE 48 TAMBIÉN**: Maicol lo pusheó mientras se escribía la bitácora de cierre, verificado
commit por commit con `git merge-base --is-ancestor` y con el pie de `origin/main:index.html` en
`v20261222-2242`. Sin pushear queda sólo el commit que congela **L48-a**.

**LO QUE SE ENCONTRÓ, medido en Chrome antes de tocar nada** (`scripts/_probe_l48.mjs`, con
pacientes ficticios): (a) guardar tres veces un estudio nuevo dejaba **1 → 2 → 3** fichas del mismo
paciente con la misma fecha, y `_ettEditandoId` quedaba en `null`; (b) abrir desde Guardados,
«Sobreescribir» y guardar dos veces más dejaba **1 → 2 → 3**, con el atado en `null` **justo después
de contestar** el cartel —de ahí el «se olvida» del reporte—; (c) guardar y apretar «Nuevo estudio»
abría el cartel con `display:flex`, porque `_hayAlgoSinGuardar()` responde «¿hay algo en el
formulario y en las imágenes?» y un estudio recién guardado tiene las dos cosas llenas.

**(1) · EL ATADO REUSA `window._ettEditandoId`, que es el mecanismo que la app ya tenía** —lo
escriben `editarInforme` y `cargarEstudioPorId` desde siempre—. Lo único que el lote agrega es que
**los tres caminos de guardado también lo escriban**, dentro del callback y sólo con éxito: si el
guardado falló, la ficha no existe y atar el estudio a ella dejaría el próximo «Reescribir»
apuntando a un id que no está en la base.

**(2) · UNA SOLA PREGUNTA, Y SIEMPRE QUE YA EXISTA.** `_guardFichaIdx` mira dos cosas en orden: el
atado, y el mismo paciente con la misma fecha ya guardado —esto último por `_dupBuscarClave`, el
dueño que los tres importadores ya usan—. El cartel es **el de antes** con una condición más ancha
para abrirlo; lleva `data-guard-dup` y sus tres botones, `data-gd-sobre`, `data-gd-nuevo` y
`data-gd-cancel`, **marcas propias y no «el primer `[role=dialog]` visible»**. «Reescribir» conserva
`id`, `estudioId` y `uuid`; «Guardar como segundo estudio» crea una ficha nueva **y le pasa el
atado**; «Cancelar» no cambia nada, el atado incluido. Medido: 1 / 2 / 1 fichas respectivamente, con
los tres identificadores conservados en la primera.
⚠️ **EL ORDEN NO ES CAPRICHOSO:** con el estudio atado manda esa ficha aunque haya otra del mismo
paciente y fecha — resolver por clave podría devolver la otra, que es justamente lo que «Guardar como
segundo estudio» produce, y reescribiría la que el médico no estaba mirando.

**(3) · LA GUARDA QUE SUELTA EL ATADO AL CARGAR OTRO PACIENTE es lo más importante del lote.**
`_guardAtadoIdx` lo suelta si la ficha ya no está en la base y si **ya no es el mismo paciente**.
Sin ella, abrir el estudio de A, escribir encima los datos de B y apretar «Reescribir» **reemplaza
la ficha de A con los datos de B conservando su id y su uuid** — A desaparece y sus imágenes, que
cuelgan del uuid, pasan al registro de B. Es textualmente el fallo que `limpiarCampos` documenta
haber reproducido. Hasta hoy la única defensa era que `guardarInforme` apagaba el atado en los dos
botones del cartel; el punto 1 pide lo contrario, así que la defensa vive **en el consumidor** y no
en un listener: así cubre cualquier camino que cambie el paciente. Se pregunta con
`_dupMismoPaciente` y **no con una comparación de cadenas**: corregirle una tilde al nombre no es
cargar otro paciente.

**(4) · EL AVISO DE OTRA FECHA.** `_guardOtrasFechas` cuenta los estudios del mismo paciente en
otras fechas y publica la más reciente en dd/mm/aaaa; se calcula **antes** de insertar —después,
`nuevoInforme` se contaría a sí mismo— y reusa `_dupMismoPaciente`, así que **un homónimo con otro
documento no se cuenta**. No bloquea, no pregunta y **no es un diálogo nativo**: corre justo después
de un guardado con éxito, que es el camino que más casos de la batería recorren.

**(5) · LA MARCA DE CAMBIOS, Y `_hayAlgoSinGuardar` NO SE TOCA.** `_guardSucio` se cuelga del hook
que ya existe —los listeners `input`/`change` del autoguardado—, filtra por
`_CAMPOS_FUERA_DEL_ESTUDIO` para que un ajuste de Config no cuente, mira las imágenes por
`_imgEditado`, se limpia **al guardar con éxito** en los tres caminos y se va con el estudio en
«Nuevo estudio». El predicado viejo queda intacto porque lo miran además `beforeunload` y «Cerrar
sesión», que no están en el pedido (**L48-a**). **No se puede perder trabajo**: editar un solo campo
después de guardar vuelve a prender la marca y el cartel vuelve a salir.

**(6) · LA NORMALIZACIÓN, CON UN SOLO DUEÑO.** `_dupNombreNorm` y `_dupDocNorm` salieron de adentro
de `_dupKeys`, que ahora las llama, y el nombre pasa a ignorar tildes y espacios repetidos —antes
«Ana Perez», «Ana Pérez» y «Ana  Perez» eran **tres** claves—. Eso alcanza a los tres importadores,
y está **medido A/B**: **sólo agrega** coincidencias (cuatro casos pasan de `−1` a resolver), nunca
quita, los dos controles negativos siguen en `−1`, y **la regla del documento no se mueve**. Queda
declarado en **L48-b**: toca la deduplicación de la importación. **No toca nada guardado**: las
claves se derivan y no se persisten.

**LA COBERTURA: TC-1235 a TC-1239**, y los cinco caen contra la línea base **por condición medida y
ninguno por su guarda** —las guardas piden sólo lo preexistente y los dueños nuevos se consultan por
`typeof`—, con la conducta vieja registrada: `atado=null`, `n=1,2,3`, `cartel=true` tras guardar y
las tres claves distintas.
**EL BARRIDO: 30 mutaciones dirigidas, 30 MUERTAS**, en un worktree y nunca sobre el árbol vivo,
cuyo md5 quedó idéntico antes y después. **Cinco de las 30 no revierten nada: aplican el arreglo DE
MÁS.**
⚠️ **LA PRIMERA PASADA DEJÓ SEIS SUPERVIVIENTES Y LOS SEIS ERAN HUECOS DE LOS CASOS, no del
código**: la rama de la clave no se ejercitaba nunca —con el atado puesto, la primera mitad contesta
siempre—, faltaba el escenario de la ficha borrada, el de tocar sólo las imágenes y el de una clave
con un documento con puntos, y **M13 estaba TAPADA por el propio código** —mientras la fecha no se
toca, la clave encuentra la ficha igual y por fuera se ve lo mismo—. Los seis se cerraron con
condiciones nuevas; M13 la cierra corregir el nombre **y la fecha** a la vez.

⚠️ **HUBO QUE BLINDAR EL HELPER `guardar()` DE LA BATERÍA**, y sin eso se cuelga entera: el cartel
ahora puede salir aunque el estudio no venga de Guardados, y un caso que deje un estudio sin borrar
le cambia el escenario al siguiente. Clickea «Guardar como segundo estudio», que es exactamente lo
que ese helper hacía antes del lote 48.

**Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **17 bloques de JS inline parseando**:
las tres, la línea base exacta. **CERO ids nuevos en el marcado** —los tres `id="save-*"` del cartel
ya existían— y **UNO** que crea el JS, `guard-otrafecha`, verificado contra los **41** barridos
destructivos por sufijo y prefijo. **Cero `<input>`, `<select>` y `<textarea>`**, así que **cero
campos guardados nuevos** y las **457** columnas quietas por construcción.
**Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo que este
lote mueve es **cuántas fichas quedan al guardar**, **a qué ficha pertenece el estudio abierto**,
**qué pregunta la app** y **cuándo avisa que hay algo sin guardar**.

El mapa está en `docs/mapa/l48-guardar-sin-duplicar.md` y las fichas en
`docs/mapa/tests-fichas-1235.md`.

## Lote 47 — el consentimiento sin paciente, el clic afuera y el botón «Descargar» (2026-12-22)

**Sello** `v20261222-1925` · **md5** `b9da7b39` · **209.887** líneas · línea base `5b86e44`
(sello `v20261218-0809`, md5 `8d1ffc49`, 209.749 líneas), el cierre del **lote 46**, que es a la vez
`origin/main`: **el lote 46 está pusheado** —lo que corrige lo que `CLAUDE.md` declaraba—.
**Sin push: lo corre Maicol.**

Tres cosas del botón «Documentos» del Informe y nada más. **Ni una palabra del texto de los
consentimientos ni de la constancia**, y ni una medida de su maquetación.

**(1) · EL CONSENTIMIENTO SIN PACIENTE SALE COMO FORMULARIO EN BLANCO.** `docSinPaciente(D)` es el
**único** predicado y es el que la app ya tenía: `guardarInforme` decide «no hay paciente» con
`!nombre && !ci`, leído acá a través de `D.pac` y `D.docn`. Las rayas entran en las **tres** piezas
que llevan la fecha de firma —el `pacid`, las **dos** celdas «Fecha» de la tabla de firmas y la frase
«a los `___` días del mes de `______` de `____`»—, en sus **dos** superficies. Medido con el informe
en blanco: cada consentimiento pasa de **3 fechas de hoy a 0** en el papel y de 3 a 0 en la pantalla.
**La constancia no se tocó** —fecha con `ciudadfecha` y `{{fecha}}`— y sigue con sus 2, sin una rama
propia. Se mantienen el logo, la institución, la ciudad y los datos del médico.

**(2) · EL CLIC EN LA ZONA OSCURA DE AL LADO CIERRA LA HOJA.** El manejador que PANT-31 puso en
`#doc-ov` **no se disparaba nunca**: el overlay es una columna flex que `.doc-bar` y `.doc-hoja-wrap`
llenan entera. Medido a 1440 px: `elementFromPoint(162, 481)` devuelve **`doc-hoja-wrap`** y la hoja
se quedaba abierta. Lo cierra `docFondoHoja`, el único dueño, con el `event.target===this` conservado
**literal** —la cadena que hace que `enhanceClickables` saltee el div—. Con correcciones a mano
pregunta; el clic sobre la hoja no cierra; el editor de modelos sigue sin cerrarse afuera (PANT-33
B2, declarado en **L47-b**).

**(3) · EL BOTÓN «⬇️ Descargar».** ⚠️ Se midió que **«Imprimir» no imprime: baja el PDF**
(`window.print` cero, `doc.save` una). De las dos opciones se hizo la **primera**: el PDF directo,
sin ventana de impresión y sin librería nueva, porque jsPDF ya está cargado y `docOpsAPdf` arma el
documento de la misma lista de operaciones que la hoja. El nombre sale del **título** y nunca de `D`.
**Un solo emisor** (`docPdfBajar`) para los dos botones. Los dos bajan el mismo PDF: declarado en
**L47-a** con las dos salidas para que las decida el médico.

**Diff:** 159 agregadas / 21 quitadas, 67 de código —tres el sello—, 84 comentario, 8 en blanco.
**Un id nuevo**, `doc-descargar`. **Cero** campos guardados y **457** columnas quietas. Semgrep
126/0, sin huérfanos, 17 bloques parseando, celular 38 ALTA. **Cero cortes clínicos.**

**Cobertura:** TC-1232, TC-1233 y TC-1234, los tres cayendo contra la base por condición medida (13,
3 y 7). **Barrido:** 17 mutaciones, 17 muertas, en worktree y con el md5 del vivo intacto.

**Suite:** 1228/1242 sobre el árbol ya sellado, md5 idéntico antes y después y verificado lote por
lote; 63 lotes, ninguno cortado. **Los 14 rojos caen igual contra la línea base: cero rojos nuevos**,
medido —seis del pendrive (montado, pero con el primer archivo volviendo vacío), TC-1199 por su
denominador, TC-1013 el intermitente de lote, y seis conocidos—. TC-753 verde.

**Mapa:** `docs/mapa/l47-documentos-fecha-descargar.md` · **fichas:**
`docs/mapa/tests-fichas-1232.md` · **declarado:** `docs/PENDIENTES.md` → L47-a, L47-b, L47-c.

---

## Lote 46 — las dos limpiezas técnicas que el lote 45 dejó declaradas (2026-12-18)

**Sello** `v20261218-0809` · **md5** `8d1ffc49` · **209.749** líneas · línea base `83c308d`
(sello `v20261217-2350`, md5 `ea93c3e3`, 209.722 líneas), el cierre del **lote 45**, que es a la vez
`origin/main`: **el lote 45 está pusheado**. **Sin push: lo corre Maicol.**

El lote entero son **dos** cosas y nada más: **L45-j** y **L45-i**. Sin cambios de conducta visible
fuera de lo que esas dos entradas piden, sin campos guardados nuevos y sin cortes clínicos.

**(1) · «BORRAR» QUEDA CON UN SOLO DUEÑO DE CABLEADO (L45-j).** El de `_medEstado` se retiró y queda
el de `_vCablear`. **El censo que L45-j pedía está hecho y MEDIDO en Chrome, no deducido**
(`scripts/_probe_l46.mjs`): el nodo **nunca se reemplaza** —con una marca puesta en él, los **once**
caminos que repintan la barra lo devuelven idéntico con la marca viva, y lo mismo en la vista B—;
nace en `_vPanelHTML` una vez por vista y el repintado escribe en `cine-med-barra`, que es **otro**
nodo —`_medFijosSync` sólo le toca el `display`—; y `_vCablear` corre **una vez por vista**, la A al
construirse el overlay y la B en `vistaBAbrir`, que es el censo entero de los montajes. Las **siete**
reasignaciones que la línea retirada hacía escribían siempre lo mismo: **7 → 0**, con la conducta
idéntica —cajón 2D 5 líneas → 0 con las filas de vuelta al valor de la app, cajón Doppler 1 → 0,
vista B 1 → 0, las tres tocando el **botón real**—.
⚠️ **NO SE RETIRÓ A SECAS: QUEDÓ LA GUARDA QUE PIDE EL PUNTO 3.** Sólo actúa con el nodo **sin**
cablear, así que no puede pisar al dueño —dos escribientes del mismo atributo ya se pelearon una vez
en esta barra, que es por lo que `_medFijosSync` dejó de tocar «Medir»— y cubre el camino que un
censo se haya pasado por alto, que es el riesgo por el que L45-j no la retiró. Medido: en uso normal
**no se activa ni una vez**, y con el nodo vaciado a mano lo repone y el botón vuelve a borrar todo.
⚠️ **Y ESTE RENGLÓN CORRIGE LO QUE L45-j DECÍA: `_medFijosCablear` NO EXISTE.** Esa entrada nombraba
así al segundo cableado; el censo lo encontró dentro de **`_medEstado`**, y al primero dentro de
**`_vCablear`** y no de un `_vBarraCablear`, que tampoco existe. Los dos nombres eran de memoria.

**(2) · UN SOLO BOTÓN «Para <nombre>» EN LA COLUMNA (L45-i).** `igSelSidePintar` llama al pintor de
«Datos» en sus **dos** salidas, y en la de «modo prendido» la barra de lo elegido ya pintó el suyo
**sobre el mismo contenedor**. Se corrigió **la condición** y **no se retiró la llamada**, y la
diferencia está medida en los tres estados: **1 / 1 / 2 → 1 / 1 / 1**. Retirarla a secas deja la
columna **sin botón** en los otros dos estados —modo apagado, y modo prendido sin nada elegido—,
donde hoy hay uno y es el único.
⚠️ **Y EL QUE QUEDA ES EL DE LA BARRA, que es el que cumple la razón por la que el botón existe**
(MEDIR-2 8b: pegado a «Exportar», el gesto con el que se confunde). «Exportar» vive ahí y **sólo**
ahí desde que el lote 45 retiró el de esta sección —medido: con el modo apagado no hay **ningún**
«Exportar» en pantalla, L45-c—, así que el de «Datos» ya no tiene al lado el gesto con el que se
confunde y el de la barra sí. Es también lo que **TC-886 (b_colJunto)** mide.

**(3) · LA COBERTURA: TC-1230 y TC-1231, y los dos caen contra la base por CONDUCTA MEDIDA.**
TC-1230 por **(B1)** «reasignaciones=7» y **(B3)** «reasignaciones=4»; TC-1231 por **(A1)** «n=2».
Ninguno cae por su guarda: las dos piden sólo piezas preexistentes. TC-1230 **toca el botón real**,
que es la lección que el lote 45 pagó. TC-1231 lleva **dos controles negativos** —(B1) con el modo
apagado y (B2) sin nada elegido— que son lo que separa «corregí la condición» de «retiré la
llamada»: contra un árbol que hubiera sacado la llamada a secas, los dos darían **cero**.

**(4) · EL BARRIDO: 11 mutaciones, 11 MUERTAS**, en un worktree y **nunca** sobre el árbol vivo,
cuyo md5 quedó idéntico antes y después. **Cuatro de las once no revierten nada: aplican el arreglo
DE MÁS** —la guarda pisando siempre, el pintor que no pinta nunca, retirar el de la **barra** en vez
del de «Datos», y el botón con `disabled`—, porque un control negativo que ninguna mutación puede
romper no prueba nada.
⚠️ **DOS SOBREVIVIERON EN LA PRIMERA PASADA Y LAS DOS ERAN HUECOS DE MIS PROPIAS CONDICIONES, no
del código.** · La que cableaba la guarda a `medBorrarUna` pasaba por una **trampa de
instrumentación**: el espía definía una propiedad propia `onclick` sobre el nodo, que **sombrea** el
accessor del prototipo pero **no desregistra el manejador ya puesto**, así que el clic seguía
ejecutando el del dueño y lo que la guarda asignaba no llegaba nunca al evento —los bloques (C) y
(D) medían el manejador **viejo**—; hoy el espía se desarma antes de medir conducta (**L46-a**).
· La que le quita el cableado al **dueño** pasaba porque la guarda lo repone en el primer repintado:
un árbol sin esa línea se ve **idéntico** a uno sano desde afuera, que es justamente lo que hace de
la guarda una red y no un segundo escribiente, así que **lo único que distingue quién lo ató es
quién tiene la línea** y **(A2)** la mide sobre la **fuente** de `_vCablear` (**L46-b**).

**EL DIFF: 41 líneas agregadas y 14 quitadas**, medido con `git diff --numstat` contra `83c308d`
**sobre el árbol ya sellado**, de las que **5 son código de verdad** —las tres del sello, la guarda
y la condición—, 36 comentario y 0 en blanco; las 41 cierran exacto, y el filtro lleva el estado del
comentario de bloque del ARCHIVO y no del diff suelto.
**NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
`innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
`<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía** y
reaparece porque el sello cambió. Así que **CERO ids nuevos**, **cero campos guardados nuevos** y
las **457** columnas quietas **por construcción**, con lo que **ninguno de los barridos destructivos
por sufijo o prefijo de id del archivo aplica**.
**Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo que este
lote mueve es **cuántas veces se cablea un botón** y **cuántas veces se pinta otro**.

## Lote 45 — el vínculo línea ↔ fila, «Borrar» que borra todo, y las exportaciones con lista blanca (2026-12-17)

**Sello** `v20261217-2350` · **md5** `ea93c3e3` · **209.722** líneas · línea base `661be2e`
(sello `v20261217-1640`, md5 `98a8a820`, 209.079 líneas), el cierre del **lote 44**.
**Sin push: lo corre Maicol.** El formato del paquete está en `docs/FORMATO_PAQUETE_ANAHI.md`.

Dos partes: cerrar **L44-b** —el vínculo entre una línea dibujada y su fila de la tabla— y rehacer
las exportaciones. La PARTE 3 (el semáforo) no se tocó, por orden expresa.

**(1) · EL VÍNCULO SE ESTAMPA EN EL BORDE DE CAPTURA, NO EN EL SELLO.** Es la razón por la que
L44-b estaba frenado y es lo que lo destraba: cuando `_medSello` corre, la medición todavía no
existe para la tabla —el `poner` del borde puede **rechazarla** por banda—, así que atarla ahí
ataría mediciones que nunca entraron. `_medVincular(campo)` lo hace desde `_d2Capturar` y
`_dopCapturar`, toma la de **mayor `n`** y **sólo si todavía no tiene campo** —la guarda contra que
una escritura a mano ate una línea vieja—, y de paso **retira la anterior de ese campo**, que es el
punto 5. Los dos bordes atan por su cuenta: `_dopCapturar` tiene **cinco** ramas que anotan
(`atado`) y `_d2Capturar` una.
⚠️ **Y UNA PREMISA DEL PEDIDO RESULTÓ FALSA, medida antes de tocar nada** (`_probe_l45p1.mjs`
contra `661be2e`): el «cartel de reemplazo existente» del punto 5 **no existe** —`hayCartel:
false`—; re-medir dejaba **2 líneas para 1 fila** y ningún cartel. Lo que el punto pedía de verdad
—1 a 1— sí se hizo. **No se agregó un cartel**: el pedido no lo pide. Declarado en **L45-f**.

**(2) · «BORRAR» BORRA TODO, Y ES UNA DECISIÓN DEL MÉDICO QUE REVIERTE LA DE MEDIR-4a.**
`medBorrarTodo()` es la función nueva; `medBorrarUna` y `medBorrar` **quedan vivas y expuestas**,
la primera con su lápida. Medido: antes **cinco clics** para vaciar la imagen y la fila conservando
el número medido; hoy **un** clic, 5 → 0 líneas, las dos filas con valor en la app volviendo a
**50,0** y **30,0** con origen `app`, las tres sin valor vacías, los campos del informe **intactos**
y un segundo clic devolviendo `false`. El `title` del botón se cambió, que es donde vivía la
decisión vieja.

⚠️ **Y EL BOTÓN TENÍA DOS CABLEADOS: MI PRIMERA IMPLEMENTACIÓN CAMBIÓ UNO SOLO.** El de
`_vBarraCablear` se cablea una vez con los fijos de la ZONA 4; el de `_medFijosCablear` corre en
**cada** repintado de la barra y lo **pisa**. O sea que el botón **seguía borrando de a una**
mientras `medBorrarTodo()` daba verde al llamarla directo — medido con el caso tocando el botón:
cinco líneas puestas, un clic, quedaban **cuatro**. **Lo encontró el barrido de mutaciones y no la
lectura**: la que revertía el primer cableado **sobrevivió**, porque TC-1226 llamaba a la función en
vez de tocar el botón. Hoy el caso toca el botón —que es sobre lo que el punto 3 habla— y los dos
cableados apuntan al mismo dueño. El primero **no se retiró** y sobre él no hay mutación a
propósito: una que lo revierta sola no se puede matar, porque el segundo la tapa. **L45-j.**

**(3) · EL RENGLÓN «en la app: X» ES UN BOTÓN, Y NO LLEVA LOS 44 px.** `_medCircNotaHTML` recibe el
campo y, si `_medAppAFilaPosible`, pinta un `<button data-med-appfila>`; el gesto tiene un dueño
único, `_medAppAFilaClic`, que atienden las **dos** delegaciones. ⚠️ **Sin la clase `med-fbot`, a
propósito**: el botón del valor está pegado **arriba**, a 22 px, así que un `::after` de 44 px se
solaparía con él y el dedo cargaría el valor de la app cuando quiso corregir el medido. Medido:
**cero solape**, y lo fija **TC-1226 (C2)**. Declarado en **L45-b**.

**(4) · LAS EXPORTACIONES.** El menú de «Informes guardados» ofrece los **dos** niveles como ítems
propios —«Estudios con todos los campos» y «Estudios con campos + imágenes y videos»—; el
intermedio sale del menú pero la **importación sigue aceptando** archivos viejos de cualquier
nivel; `_bkPanelNivel` **sobrevive** como dueño del tope y `_bkBajar` es el dueño único de
generar+avisar. «Para Anahí» salió de ese menú. En «Imágenes guardadas» quedó **un** «Exportar»,
con un modal de dos opciones y **la segura marcada de entrada**, y los dos modos avisando que el
nombre puede venir quemado en el píxel.
⚠️ **LISTA BLANCA Y NO LISTA NEGRA, que el pedido exige con esas palabras, y hay dos vías de fuga
que no se ven como tales**: `nota` es **texto libre** que escribe el médico, y `cineClave` lleva el
**nombre del archivo** del ecógrafo, que en varios equipos es el del paciente. Con una lista negra
las dos habría que acordarse de sacarlas y el campo que alguien agregue el mes que viene viajaría
solo. La ficha anónima sale con **cinco** claves y sus `campos` filtrados por `_medCamposMedibles()`,
que se **deriva** de `_D2_BANDA_DE`, `_DOP_BANDA_DE`, `_AIV_APP_DE`, `_MED_APP_DECL` y
`_SIMP_CIRC_CAMPOS` — no se tipea.

**(5) · EL TEST DE FUGA ENCONTRÓ UNA FUGA DE VERDAD.** Primera pasada: **cero** apariciones en el
texto del archivo y **CINCO** al decodificar los píxeles —1 imagen fija, 3 cuadros y 1 póster—. El
nombre viajaba en un segmento `COM` del JPEG. Se agregó `_igBytesSinMetadatos`, que camina los
marcadores y tira `APPn` y `COM` **conservando el APP14 de Adobe** —sin él, un JPEG de cuatro
canales cambia de color— y los trozos de texto de un PNG, **sin tocar un bit de los datos
comprimidos**; lo que no sabe limpiar devuelve `null` y **no sale**. Segunda pasada: **CERO y
CERO**, con control positivo en modo «con los datos» dando **4 y 3**. Y se **vuelve a importar**:
el estudio entra como «Estudio 1», con sus medidas y el cineloop con sus **13 números de
`regiones`**, o sea **medible** sin recalibrar.

**(6) · LO QUE LA BATERÍA DESTAPÓ, Y UNO OBLIGÓ A TOCAR EL CÓDIGO.** **TC-1206 (B2/B4)** afirmaba
que «Exportar» se ve con el modo elegir apagado: es la decisión del punto 4 del lote 41, que este
pedido da vuelta. **TC-886** perdía **catorce** condiciones y **once no eran de lo que cambié a
propósito**: al retirar `#igio-exp-anahi` se fue el único `.anahi-btn` que vivía en el **marcado**,
así que `querySelector('.anahi-btn')` devolvía `null` y los bloques (a) y (c) medían sobre un
denominador vacío. El caso ahora **pinta la columna** antes de buscarlo. Y su (e) decía «las TRES
superficies leen el dueño único»: hoy son **dos**, medido —`ANAHI_NOMBRE` se lee en exactamente dos
lugares y `anahiBotonMenuSync` hoy sale siempre por su guarda—, con su lápida en `index.html`
(**L45-h**). ⚠️ **Y al medirlo apareció un duplicado PREEXISTENTE**, verificado en los **dos**
árboles: con el modo prendido y algo elegido, `_anahiBoton` se llama **dos veces** en la misma
columna. No es de este lote y no se tocó (**L45-i**).

**EL BARRIDO: 27 mutaciones, 27 MUERTAS**, con las anclas verificadas **únicas antes** de correr una
sola, en un worktree aparte y **nunca** sobre el árbol vivo, cuyo md5 quedó idéntico antes y después
de cada pasada. **Seis de las 27 no revierten nada: aplican el arreglo DE MÁS.**
⚠️ **Y DOS SOBREVIVIERON EN LAS DOS PRIMERAS PASADAS, LAS DOS POR HUECOS REALES.** La **17**
—pintar el renglón tocable aunque la app no tenga el valor— pasaba porque **(D1) no podía
romperse**: sin valor en la app tampoco hay texto que poner, así que `_medCircNotaHTML` sale en su
primera línea y ninguna mutación de la guarda cambia nada. El caso de verdad es el de una fila que
**sí** tiene valor y **no** tiene dónde devolverlo —las del volumen de la AI y las del Simpson
llevan círculo y campo del informe pero no son de ningún cajón—; con **(D2)** y **(D3)** murió. Y la
**11** —el cableado de «Borrar»— destapó el **defecto de código** de arriba: no era un hueco de
cobertura, era un arreglo a medio aplicar.

**EL DIFF**: **752 líneas agregadas y 109 quitadas** en `index.html`, medido con
`git diff --numstat` contra `661be2e` **sobre el árbol ya sellado**, de las que **438 son código de
verdad**, 287 comentario y 27 en blanco; las 752 cierran exacto, y el filtro lleva el estado del
comentario de bloque del **archivo** y no del diff suelto.
**NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
`innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
`<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que ya existía.
**CERO ids nuevos** y **UNO retirado**, `igio-exp-anahi` —lo que explica el censo de elementos con
id bajando de 3389 a 3388—. Así que **cero campos guardados nuevos** y las **457** columnas quietas
**por construcción**, medido en el navegador en los **dos** árboles: **812** `input[id]`, **297**
`select[id]`, **29** `textarea[id]`, **381** claves de `LAB_XLS_MAP` y **177** globos ⓘ, los cinco
**idénticos**.
**Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando** y
**celular 38 ALTA**: las cuatro, la línea base exacta.
**Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas.** Lo que este
lote mueve es **a qué fila pertenece una línea**, **qué borra un botón**, **qué se ofrece en un
menú** y **qué viaja en un archivo**.

**LA SUITE: 1210/1237**, medida sobre el árbol **ya sellado**, con el md5 de `index.html`
**idéntico** antes y después y verificado **lote por lote** por el corredor, que publicó «lotes con
el md5 cambiado: ninguno» y «lotes cortados: ninguno» sobre los **62** lotes. La pasada completa dio
**1208** y los **dos** que faltaban son TC-881 y TC-910, re-corridos en verde tras adaptarlos.
⚠️ **LOS 27 ROJOS, Y 17 NO PRUEBAN NADA.** · **Diecisiete del pendrive** —`TC-181` a `TC-197`—:
`/Volumes/DISK_IMG` **no está montado**, verificado al cerrar, así que su denominador está vacío.
· **`TC-1199`**, que también cae por su denominador —le falta la muestra del Doppler pulsado del
GE— y que **cae igual contra la línea base**. · Y **nueve conocidos**: `TC-376`, `TC-406`, `TC-574`
—three.js por CDN con SRI que no bajó: es red y no código (**L31-g**)—, `TC-706`, `TC-899`,
`TC-900`, `TC-957`, `TC-958` y `TC-1004`. **CERO rojos nuevos.**
⚠️ **Y LA BATERÍA COMPLETA DESTAPÓ DOS CASOS QUE NINGÚN GREP VEÍA, los dos afirmando la conducta
que el médico mandó cambiar.** **TC-881** (decisión 7d de ECO-CONECTOR-5) afirmaba que el cuadro de
exportar dice que el archivo trae imágenes de **pacientes** y que se baja como
«imagenes_elegidas» — era de cuando había **un** solo modo—. **TC-910** (MEDIR-6 A5) afirmaba que un
clic real del botón deja **tres** mediciones, que es la decisión de MEDIR-4a. Los dos adaptados con
su lápida, y TC-910 con una **resiembra** en el medio: sin ella los cuatro clics de `medBorrarUna`
corrían sobre una tabla vacía — un denominador en cero que se lee igual que «saca de a una».


## Lote 43 — el visor CHICO de un cineloop, la etiqueta del abanico en el disco, el guardia de versión y el aviso de cambio de día (2026-12-15)

**Sello** `v20261215-1920` · **md5** `5b872dce` · **208.397** líneas · línea base `7f78bbd`
(sello `v20261215-1304`, md5 `722d7336`, 208.163 líneas), la **PARTE B del lote 42**.
`origin/main` está en `7f78bbd`, así que lo publicado es la Parte B y queda sin pushear
`d2498d9` —sólo documentación— más lo de este lote. **Sin push: lo corre Maicol.**

Tres puntos del médico, probando en el hospital: el abanico que «no se aplica», el loop que abre
en el visor grande de medir, y los triángulos que «se traban» al final de un día.

**(A) · La causa NO era el camino de importación, y se midió antes de arreglar nada.** `curl` del
sitio da **14.961.097 bytes**, md5 `722d7336`, sello `v20261215-1304` —el lote 42 **está
publicado**—; el camino real en Chrome contra **el sitio**, con `setInputFiles` sobre el `<input>`
de verdad, rearma el abanico en **651×552**; y el síntoma se reproduce palabra por palabra contra
**`ad73473`** (lote 41): «Vista sin forma de abanico», `geAba:null`, lienzo **548×123**. **La
pestaña del médico corría el lote 41** —su pie decía `v20261214-2257`—. Sin service worker ni
appcache (**cero** apariciones); GitHub Pages sirve con `max-age=600` y ETag.
⚠️ **Pero apareció un defecto REAL en el camino de APERTURA**: `_cineRegistro` no guardaba la
geometría, así que un abanico **guardado y reabierto** volvía sin una sola advertencia —los tres
renglones del texto del visor en `false`—. Hoy viajan `geVista` y `geAba` con **cuatro números**, y
`_cineDesdeRegistro` las repone **sólo si están** (un registro viejo queda sin etiqueta en vez de
inventarle una). **Y el guardia de versión vuelve a preguntar**: `ecoVersionRechequear()`, ventana
de **10 min**, intervalo de **30**, callado con el aviso puesto, y con la **decisión**
(`ecoVersionMasNueva`) intacta.

**(B) · El nivel chico se DERIVA**, de `!midiendo && _cineChicoPide()`, y pide `_cineNav.tipo ===
'galeria'` —no `sinEstudio`, porque el «Medir» de una imagen sin estudio tiene que abrir grande—.
Medido en 1400×950: antes modal **1372×893** con lienzo **937×703**; hoy **520×587** con **486×365**,
contra los 492×531 y 460×345 de una fija. ⚠️ **Manda el ancho y no el alto** (la primera versión
daba 250 px de imagen en una ventana baja), el `!important` es obligatorio (el tope del modal está
**en línea**) y se esconde **`[id$="cine-col"]`** y no su ranura.
⚠️ **Y SE RETIRÓ UNA LÍNEA PROPIA**: el `_vReencajar()` al cambiar de nivel, que está medido que no
hacía nada —el envoltorio se encaja con fórmulas y la capa de marcas la repinta `medToggle`—. Quedó
su lápida y **(C3c)** de TC-1217.

**(C) · NO SE REPRODUJO.** La caminata completa ya cruza de día, de estudio, de envío «Sin estudio»
y de mes —los grupos son por **MES**—, y TC-1218 **(D1)** pasa **también contra la base**. Lo que
faltaba es que el cambio de día **se vea**: `#ig-imgv-dia`, con `_igVisorDiaSync` de dueño único,
desde las dos puertas, y soltándose al cerrar. ⚠️ **Riesgo declarado (L43-e): la galería YA mezcla
pacientes** y la navegación ya cruza entre ellos; este lote no lo introdujo ni lo cambió.

**El diff** son **240 líneas agregadas y 6 quitadas**, de las que **68 son código de verdad**, 156
comentario y 16 en blanco — las 240 cierran exacto, con el filtro llevando el estado del comentario
de bloque del archivo. **Nueve de los diez patrones en cero**; **un solo id nuevo**
(`ig-imgv-dia`), verificado contra los 41 barridos destructivos; cero campos guardados y las **457**
columnas quietas. **Semgrep 126 WARNING / 0 ERROR**, sin huérfanos nuevos, 17 bloques de JS inline
parseando y celular **38 ALTA**: las cuatro, la línea base exacta. **Y cero cortes clínicos, cero
umbrales y cero valores en milímetros nuevos.**

**La cobertura** son **TC-1214 a TC-1218**; cuatro caen contra `7f78bbd` por condición medida y
**TC-1214 cae contra `ad73473`** —declarado: contra la base no cae porque ahí el camino real ya
rearmaba—. **El barrido: 20/20 muertas**, cinco de ellas aplicando el arreglo **de más**. ⚠️ **Tres
sobrevivieron en la primera pasada**: dos eran huecos reales —el tope de alto maximizado y la fecha
pegada al cerrar, los dos cerrados con condiciones nuevas— y la tercera era la línea de más que se
retiró. **La suite: 1193/1220** sobre el árbol ya sellado, con el md5 idéntico lote por lote. Los 27 rojos son los 17 del pendrive —sin montar—, los nueve conocidos y **TC-1189**, que pasa aislado y cuyo lote volvió a dar **20/20** (total real **1194**, **L43-g**). El lote 25 se cortó en su cierre y se re-corrió: **20/20**.

Mapa: `docs/mapa/l43-chico-dias-sello.md` · fichas: `docs/mapa/tests-fichas-1214.md` · pendientes:
**L43-b** a **L43-f** y **L42-a**, que sigue abierto.

---

## Lote 42 · PARTE B — el abanico de los loops 2D del GE Vivid iq (2026-12-15)

**Sello** `v20261215-1304` · **md5** `722d7336` · **208.163** líneas · línea base `db407ab`
(sello `v20261215-1212`, md5 `7e5a29da`, 207.983 líneas), que es la Parte A de este mismo lote.
`origin/main` sigue en `ad73473` —el lote 41—, así que **las dos partes quedan sin pushear**.
**Sin push: lo corre Maicol.**

Cierra **L40-a**. Cinco puntos: B1 investigar (sólo lectura), B2 comprobar contra la verdad, B3
implementar si cierra, B4 la etiqueta, B5 parar si no están los datos. **Los datos estaban y la
comprobación cerró**, así que B5 no aplicó.

**B1** · La geometría está en la lista de `(7FE1,1026)` de cada dato. ⚠️ La clave `(7FE1,1048)` es
un **contador global del archivo** y no un identificador, y la lista **tampoco** es posicional
(169 ítems, uno trae 170, los `CF` 150 y 155). Se lee **por elemento y longitud**, con cada firma
verificada **única en los 60**: rango `(7FE1,1077)` FD[2], vértice `(7FE1,1087)` FD[4], superficie
`(7FE1,1057)` LT, dimensiones `(7FE1,1086)` SL[4]. ⚠️ El **ángulo no tiene firma propia** —42 y 87
candidatos— y se resuelve por **comprobación cruzada** radián × grado, que da **uno en los 60**.
**548 = muestras por línea (profundidad), 192 = líneas (ángulo)**, medido por dos perfiles con
firmas físicas distintas.

**B2** · La comprobación **corrigió el modelo**: la profundidad útil es la **resta** del rango. Con
`rango[1]` crudo el fondo salía 4,4 px largo; con la resta, **−2,0 px idéntico en las nueve
geometrías planas**. Bordes laterales con mediana de **0,29 a 1,16 px**, y perfil radial del
rearmado contra el abanico dibujado con **correlación 0,955 a 0,998** en cinco loops. ⚠️ La quieta
**no es ninguno de los cuadros** del loop (correlación de contenido 0,15 a 0,29), así que el eje
angular lo prueban los bordes y no el perfil.

**B3 y B4** · Se rearma **sólo `FlatSurface`**; `CurvedSurface` queda en rectángulo porque su radio
exterior erra por 337 a 432 px (**L42-d**). `_cineGeAyuda` es el dueño único de los **dos** textos:
el de abanico dice que **NO es la imagen original**, que es **reconstruida** e **interpolada**, y
los dos siguen diciendo que se recomprime y que para medir hay que calibrar. **No se promete
escala** y **no hay botones nuevos**.

**El diff** son **190 líneas agregadas y 10 quitadas**, de las que **116 son código de verdad**, 69
comentario y 5 en blanco — las 190 cierran exacto, con el filtro llevando el estado del comentario
de bloque del archivo. **Nueve de los diez patrones en cero**; **cero ids nuevos** y **cero
controles nuevos**; cero campos guardados y las **457** columnas quietas.
**Semgrep 126 WARNING / 0 ERROR**, sin huérfanos nuevos, 17 bloques de JS inline parseando y
celular **38 ALTA**: las cuatro, la línea base exacta. **Y cero cortes clínicos.**

**Cobertura**: **TC-1211** a **TC-1213**, que miden funciones puras con los valores medidos en los
archivos reales; el archivo de verdad lo mide `scripts/_probe_l42b.mjs`, que lo lee del disco.
**Barrido**: **16/16 muertas**, con las anclas únicas verificadas antes. Tres sobrevivieron en la
primera pasada **por huecos reales** —las dos guardas de tamaño se cubrían mutuamente y el objeto
`geo` siempre estaba presente—, y las cerraron (E5), (E6) y (E7).

**Batería**: **1195/1221**, 63 lotes, ninguno cortado y ninguno con el md5 cambiado. Los 26
rojos son los 17 del pendrive sin montar y los 9 conocidos: **cero nuevos**. La primera pasada
destapó `TC-1198` y `TC-1201`, que afirmaban la conducta del lote 40 que esta parte cambió a
propósito; se adaptaron dejándolos **más fuertes**, y la pasada entera se rehízo con ellos.

**Lo declarado**: **L42-d** (la convexa), **L42-e** (el dato `CF` del color sigue sin leerse),
**L42-f** (los 2,0 px constantes del fondo), **L42-g** (lo que queda sin decodificar del grupo
privado) y **L42-h** (la quieta no sirve para comprobar el contenido).
**Mapa**: `docs/mapa/l42-abanico-ge.md`.

---

## Lote 42 · PARTE A — los triángulos y las imágenes sin estudio de la galería (2026-12-15)

**Sello** `v20261215-1212` · **md5** `7e5a29da` · **207.983** líneas · línea base `ad73473`
(sello `v20261214-2257`, md5 `d6765a35`, 207.518 líneas), que es a la vez `origin/main` —medido con
`git fetch` al cerrar: el lote 41 **ya está publicado** y no había nada sin pushear—.
**Sin push: lo corre Maicol.**

Tres puntos, que cierran las tres declaraciones que el lote 41 dejó escaladas: **A1** cierra
**L41-d** (los triángulos saltean los cineloops), **A2** cierra **L41-c** (asignar de a una) y
**A3** cierra **L41-a** (el área de 44 px).

**El diff** son **531 líneas agregadas y 66 quitadas**, medido con `git diff --numstat` contra
`ad73473` **sobre el árbol ya sellado**, de las que **308 son código de verdad**, 217 comentario y
6 en blanco — las 531 cierran exacto, con el filtro llevando el estado del comentario de bloque
**del archivo**. ⚠️ Contado sobre el diff aislado daría **339**, 31 de más: la trampa que los lotes
29, 30, 32 y 33 ya pagaron con este mismo número.
**NUEVE de los diez patrones en CERO** sobre las líneas agregadas —`innerHTML`, `eval(`,
`new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`, `<textarea>`—; el
décimo, `id="`, aparece **una** vez y es `eco-build-sello`. **CERO ids nuevos**, ni en el marcado
ni creados por el JS, así que **ninguno de los 35 barridos destructivos aplica**; **cero campos
guardados nuevos** y las **457** columnas quietas.
**Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
y **celular 38 ALTA**: las cuatro, la línea base exacta.
**Y cero cortes clínicos, cero umbrales, cero fórmulas y cero bandas.**

**Cobertura**: **TC-1207** a **TC-1210**, los cuatro cayendo contra la línea base por **conducta
medida** —no por su guarda, que es como salieron al principio y hubo que reescribirlas—.
**Barrido**: **22/22 muertas**, con las anclas verificadas únicas antes de correr una sola, en un
worktree aparte. Cuatro de las 22 aplican el arreglo **de más** para que los controles negativos
tengan algo que las rompa. Una sobrevivió en la primera pasada y destapó un hueco real de
cobertura, que hoy fijan (CC2)/(CC3) de TC-1207.

**Lo declarado**: **L42-a** (exportar no incluye las sin estudio, y lo dice), **L42-b** (una
condición sin cobertura posible, y se dice por qué) y **L42-c** (medir desde Guardados ya no
escribe en un estudio tampoco por el visor de cineloop — cambia una conducta del lote 41).
**Mapa**: `docs/mapa/l42-galeria-triangulos.md`.

---

## Lote 17 — las ventanas del Simpson, su panel, y el volumen de la AI (2026-11-29)

**Sello** `v20261129-1248` · **md5** `2224da23` · **199.814** líneas · línea base `c7a87a2`
(sello `v20261129-0237`, md5 `89069c17`), que es a la vez `origin/main`.
**DIEZ commits** —contados con `git rev-list --count c7a87a2..HEAD` AL CERRAR, y el commit que
escribe este número entra en su propia cuenta—: uno por tarea, uno de cobertura, el del sello, el
de la documentación, el que cierra el hueco que el barrido destapó, el que arregla lo que la banda
destapó y el que escribe el resultado de la verificación. **Sin push: lo corre Maicol.**
⚠️ **Y ESTE RENGLÓN DECÍA «Siete», QUE ERA FALSO**: lo escribí al cerrar la documentación, cuando
todavía faltaban el commit que cierra el hueco del barrido y el de la verificación. El número se
cuenta con `git rev-list --count` AL CERRAR, no de memoria —es el mismo error que PANT-18 y
ECO-CONECTOR-2 pagaron con su propio conteo—.

Cuatro tareas, con la **3 PARADA por su propia salvaguarda**.

**El diff** son **763 líneas agregadas y 27 quitadas**, medido con `git diff --numstat` contra
`c7a87a2` **sobre el árbol ya sellado**, de las que **410 son código de verdad**, 334 comentario y
19 en blanco — las 763 cierran exacto, con el filtro llevando el estado del comentario de bloque.
**CERO** `eval(`, `new Function`, `fetch(`, `iframe`, `localStorage`, claves y contraseñas nuevos;
**CERO** `<input>`, `<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y
las **457** columnas quietas **por construcción**; y **DOS** `innerHTML`, los dos del pintor de la
tabla nueva: `c.innerHTML = ''` —la cadena vacía— y `c.innerHTML = html`, cuyo marcado sale de
constantes del archivo y de números, con los rótulos de `_SIMP_VISTAS` y lo que viene del círculo
ya escapado. **Semgrep queda en su línea base exacta de 126.**

**TRES ids nuevos y ninguno es un control:** `cine-aiv-uni` —el contenedor de la tabla, un `div`
sin un solo campo adentro— y `cine-med-aiv` / `b-cine-med-aiv`, el botón de la herramienta, que
emite y cablea `_MED_HERRS` con el prefijo de su vista. **Los tres verificados contra los 26
barridos por sufijo y los 9 por prefijo del archivo: ninguno cae en uno.**

**Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad:** lo que entra reusa
`_medAreaValidar`, `_simpEje`, `_simpDiametros`, `_simpVolumenML`, `getBSA()` y `aiVolClasificar`,
que son los dueños que la app ya tiene.

### Los dos defectos del Simpson, reproducidos antes de tocar una línea

**S1(a)** — el contorno de una ventana se dibujaba sobre la imagen de la otra. Medido: con el par
del A4C hecho y el cineloop cambiado, la tinta daba los **mismos 5134 píxeles** dibujando
`imagen: A4C-fix`. **Dos causas**: `medCambioDeImagen` pone `_simp.ocultar` en falso a propósito
—sin eso el biplano entre dos cineloops era inalcanzable— y el trazado **no guardaba `loop` ni
`cuadro`**, así que no había nada por lo que filtrar. Nació en **`26b52c8`** (P13 TAREA 1) sobre
**`25ca50d`**. Hoy: **5134 → 0**, con el denominador puesto y los resultados **idénticos**
(64,0 / 51,3 / 58,1).

**S1(b)** — el estado compartido que se pisa es **`fase`**, que es de la sesión y no de la ranura.
`medSimpsonUniVentana` —el botón que el médico de verdad usa— movía el puntero **sin recalcular la
fase**. Medido: la sístole del A4C aterrizaba en `pares[0].s` y pisaba la del A2C, que pasaba de
**FEVI 51,3 a 55,6**, dejando el A4C **parcial para siempre**. Nació en **`b773def`**. Hoy
**`_simpIrARanura`** es el dueño único y lo consumen los dos selectores, `_simpEnDestino` y
`medSimpsonSegundaVista`. **Los dos commits son anteriores al lote 16**, verificado con
`git merge-base`.

⚠️ **Y EL ARREGLO DESTAPÓ LA OTRA MITAD:** con la fase ya bien calculada, trazar sobre una ventana
**completa** pisaba su diástole en silencio y publicaba **FEVI −9,9 %**. `medSimpsonConfirmar`
frena esa escritura y explica que hay que tocar el paso, que es lo que el panel ya prometía.

### El Simpson al panel de la derecha

`cine-simp-uni` y `cine-biplano` se mudan a `cine-der-slot` por el **mismo** mecanismo, el mismo
dueño y la misma pegajosidad que los dos cajones; el selector de ventana sale del panel de abajo y
pasa **arriba** de los dos pasos, con su oyente **delegado**. La columna queda leyéndose
**Ventana → Diástole → Sístole → Listo → tabla → botones**.

**Dos cosas que la verificación destapó:** el ancla de `cine-calc` al nivel del modal **era**
`cine-simp-uni`, que ahora se muda —con el ancla adentro del panel `insertBefore` lanza, el `try`
se lo come y el bloque de calculados se queda en la columna **sin un síntoma**—; pasa a
`cine-pie`. Y después de **«Nuevo estudio»** el panel seguía **pintado** con la tabla del paciente
anterior: es la lección que `oriSync` dejó escrita en el lote 15, y los tres pintores se llaman al
final de `limpiarCampos`.

### La TAREA 3 quedó PARADA por su propia salvaguarda

Censo del formulario: **`vdfvi`**, **`vsfvi`**, **`vol_lat`** y **`fevi`** son los cuatro
**genéricos** —el último rotulado «FEVI (Simpson, %)» y con `fevi_met` ofreciendo sólo «Simpson
biplano», «Teicholz» y «Visual»— y **ningún** id del formulario nombra una ventana apical. Un
monoplanar escrito ahí sale en el informe firmado como si fuera el biplano. **Cero círculos
nuevos** para el VI y el aviso «No se integra al informe» **se conserva**, porque sigue siendo
verdadero. Declarado en **L17-e**.

### El volumen de la aurícula izquierda

Herramienta 2D nueva, **entre «Área» y «Simpson»**, con **un** contorno por ventana apical en el
cuadro de mayor tamaño auricular. **El almacén se indexa por VENTANA y no por ranura**: no hay
puntero ni fase que puedan apuntar mal, así que la clase de defecto de S1(b) **no es posible por
construcción**. Medido: A4C **213,666** · A2C **150,725** · Biplano **179,453**, con la
clasificación «Dilat. severa (>48)» sobre **98,7 mL/m²** y **un** círculo —el del biplano— que
escribe 179,5 en `ai_vol` y al tocarlo otra vez lo borra.

⚠️ **El almacén NO lleva `ocultar`**, y lo destapó la verificación: con el filtro por cuadro, la
bandera gana y hace daño —tras reproducir y pausar el contorno **no volvía ni sobre su propio
cuadro**—. Hoy: **6470 → 0 corriendo → 0 en otro cuadro → 6470 al volver al suyo**.

El globo ⓘ lleva siete notas leídas en la **hoja 25 / folio 25** de Lang 2015 —regla `folio = hoja`
comprobada en el pie impreso de las hojas 1, 11, 21 y 31—, citadas por **autor y año**, con el
folio en `docs/fuentes/FUENTES.md`.

### Cobertura y verificación

**Cinco casos nuevos, TC-1097 a TC-1101**, y **cuatro caen 0/4 contra `c7a87a2`** con el mismo
archivo de casos y sólo el `index.html` distinto, **ninguno por excepción**; **TC-1100 pasa en los
dos a propósito** —es el caso de una PARADA, o sea una guarda de regresión— y queda declarado en
**L17-g**.

⚠️ **LA BANDA DESTAPÓ UN DEFECTO DE PRODUCTO Y TRES ADAPTACIONES QUE EL CENSO NO VIO.** Su primera
pasada dio **444/453 con NUEVE rojos**, y **cuatro eran de la tanda**: medidos aislados en el árbol
vivo y aislados contra `c7a87a2` con el **mismo** archivo de casos, **TC-245, TC-894, TC-897 y
TC-906** fallan en el vivo y **pasan en la base**; TC-551 y TC-900 fallan igual en los dos y
TC-182, TC-903 y TC-1078 pasan corridos aislados.

**TC-245 era un DEFECTO REAL.** El aviso «trazado sin confirmar — los botones actúan ahí» vivía
dentro de `_simpUniSelector`, y la TAREA 2 mudó ese selector al panel de **cada** vista: la
advertencia sobre cuál vista actúan «Empezar de nuevo», «Guardar en biblioteca» y «Incluir en
PDF» quedó **arriba, a un panel de distancia de los botones de los que habla**. Hoy lo emite
`_simpUniBotones`, junto a ellos, con el texto **idéntico palabra por palabra**, reusando **`VP`**
—la misma pregunta dos líneas arriba— para que el botón de rescate y el aviso no discrepen.

**Y DOS TEXTOS QUE LA TAREA 2 VOLVIÓ FALSOS, reescritos para que sigan siendo CIERTOS**: el rótulo
de la ventana decía «se cambia **abajo**» y hoy el selector va **arriba** de los dos pasos; y la
línea del par completo decía «debajo de las dos vistas» y hoy dice «**junto a la tabla, en el
panel de medidas**», cierto en los dos repartos. **Ninguna prueba los vigilaba**: salieron del censo
de frases de ubicación del módulo.

**Tres casos adaptados**, con sus condiciones **INVERTIDAS**, el motivo escrito donde vive cada una
y ninguno aflojado: **TC-894** (los dos paneles en la columna, en la **misma** ranura, sin el tope
de 780 px —se mide la ranura y la clase, no el margen en línea—), **TC-897 (C2)** (el resultado en
la columna, pegado a la tabla) y **TC-906** (el ancla pasa a `cine-pie`, y la condición mide el
hermano **siguiente**, porque el bloque se inserta **antes** del ancla). **Los tres fallan por los
dos lados.**

**32/32 mutaciones dirigidas muertas**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo idéntico antes y después (`2224da23`), las 32 con su ancla verificada con `--anclas` **antes**
de correr, al menos dos por grupo y **nueve que no revierten nada: la aplican DE MÁS**, porque las
condiciones que las matan son **controles negativos**.
⚠️ **El primer barrido dejó UNA sobreviviente y era un hueco de ESCENA**: la **21** le hace tomar al
biplano de la AI el eje de la **primera** ventana y no el **más largo**, y los dos triángulos de
TC-1101 tenían el **mismo alto**, así que `Math.max(L, L) === L` y la mutación era **equivalente**.
Se cerró con alturas **distintas** (A4C 130, A2C 160 —el A4C más corto porque `_aivVolBi` lo toma
como primera ventana—) y **dos condiciones nuevas**, **(C5a)** el denominador que exige que los
ejes difieran y **(C5b)** que el biplano no sea el número del eje de la primera. **Sin aflojar
ninguna mutación.**
⚠️ **Y EL BARRIDO SE CORRIÓ UNA VEZ DESDE EL ÁRBOL VIVO POR DESCUIDO, Y QUEDÓ CERRADO CON UNA
GUARDA.** El encabezado del script **decía** «se corre en un worktree, nunca sobre el árbol vivo» y
nada lo **impedía**: muta el árbol desde el que se lo invoca, porque su raíz sale de la ruta del
propio script. Se lo interrumpió a mitad y el vivo quedó con una mutación aplicada; lo delató un
`git status` con `index.html` modificado y un `.mut_l17_orig.html` suelto, **no la lectura**. Se
restauró del commit —md5 verificado contra el blob— y `scripts/_mut_l17.py` ganó una guarda que
**aborta** si su raíz no es un worktree: la distinción es exacta y no necesita git, porque en el
árbol principal `.git` es un **directorio** y en un worktree es un **archivo**. Falla **cerrado**
y deja pasar `--anclas`, que sólo lee. **Un comentario no es una guarda.**

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17**
bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta, medido con la máquina
sola. **Censo de controles con id: 1138** con el visor cerrado y **1140** con el visor abierto,
**idéntico en los dos árboles** —el +2 es `cine-cap-etiq` y `cine-slider`, que el visor crea, y es
**preexistente**—.

**La banda relacionada: 447/453 en ONCE lotes**, los **453** casos cuyo cuerpo toca el visor, el
Simpson, las áreas, el cajón Doppler, la orientación, el círculo visor ↔ app, los campos del VI y
de la AI o `limpiarCampos`, seleccionados por el **patrón de su propio cuerpo** y no a ojo
(`scripts/_lotes_l17.sh`). Los demás **no se ejecutaron**. UNA sola pasada sobre el árbol sellado,
los **453 ejecutados**, md5 **idéntico** antes y después y el pendrive `DISK_IMG` con sus **343**
archivos. Los **SEIS** rojos están **todos en la línea base**: TC-182, TC-903 y TC-1078 pasan
**aislados** y TC-551, TC-900 y TC-1013 fallan **igual contra la base**. **Ningún rojo nuevo.**

**Chrome y WebKit coinciden en los DIECISÉIS cruces** (dos motores × 1500, 1280, 1000 y 390 px ×
los dos temas **reales**, devueltos por la sonda: ocho «noche» y ocho «día»), con **cero errores
de consola y de página en los dos** y **una sola firma estructural**: los tres bloques en
`cine-der-slot`, el selector con sus dos botones **en la barra** y cero en el panel de abajo,
**primero** el selector y después los pasos, los cuatro botones en **44 px**, el orden
`Área → Volumen AI → Simpson`, **cero** círculos en el Simpson y **UNO** en la AI —el del biplano,
`aiv.bi`—, un globo `aiv-metodo` que **no** nombra la guía ni publica folio, la fila de una sola
ventana **parcial**, la tinta en **0** tras el cambio de imagen en las dos herramientas, **cero**
textos recortados, **cero** botones fuera de la pantalla, **cero** desplazamiento horizontal, el
censo en 1138/1140, las **381** claves del Excel y los tres paneles **vacíos** tras «Nuevo
estudio».
⚠️ Los **dos únicos desvíos** están declarados y **ninguno es entre motores**: el padre del bloque
de calculados es `cine-calc-slot` a 1500 y 1280 y `cine-modal` a 1000 y 390 —el reparto por ancho
de MEDIR-6, idéntico en los dos motores—, y los **decimales** del volumen difieren por centésimas
entre anchos porque la sonda traza con el **ratón** y `getBoundingClientRect()` redondea al píxel
entero, que es lo que MEDIR-4b ya dejó escrito: entre Chrome y WebKit a 390 px la diferencia es de
**0,009 mL**. Y el único botón por debajo de 44 px es el **círculo**, que se ve de 22 y se toca en
44 por el `::after` de `.med-fbot`. **WebKit de Playwright no es Safari, y se declara.**

⚠️ **DOS LECCIONES DE MÉTODO.** **TC-1098 se contaminaba a sí mismo** —un bloque movía el puntero
antes de trazar, así que las condiciones medían una ranura vacía—: hoy se mide **por ventana**.
Y **el «cuelgue» de TC-1099 y TC-1101 eran CHROME HUÉRFANOS, no un defecto**: corridos de a uno en
un bucle, cada corrida deja su árbol de Chrome escuchando y la siguiente tarda minutos — y un
`node` que no imprime nada es indistinguible de uno lento. Bisectado hasta el final: con los
huérfanos muertos, **TC-1099 pasa byte por byte idéntico al original**.

---

## Lote 16 — la vista del cajón, las marcas por cuadro y las siete filas de orientación (2026-11-29)

**Sello** `v20261129-0237` · **md5** `89069c17` · **199.078** líneas · línea base `259dac1`
(sello `v20261129-0017`, md5 `3eb7d8e6`).
**Seis commits —uno por tarea, uno de cobertura, el del sello y la documentación, y el que
escribe el resultado de la verificación. Sin push: lo corre Maicol.**

Tres defectos que el médico reportó como «no pasaban antes» y siete filas que faltaban.

### Qué se midió antes de tocar nada

**Los tres defectos dan IDÉNTICO contra `0bdd9d8`: ninguno es regresión del lote 15.** Medido con
la misma sonda en los dos árboles, y el origen de cada uno por `git log -S`:

| defecto | nació en | tanda | «no pasaba antes» |
|---|---|---|---|
| D1 · el cartel de calibración sobre una imagen ya calibrada | `f8ece09` | MEDIR-5 (B9) | — |
| D2 · la marca queda dibujada al reproducir | `26b52c8` | **P13 TAREA 1 (1k)** | **SÍ** — contra `26b52c8^` la tinta en marcha daba **CERO** |
| D3 · la diástole del VD dibujada en la sístole | `bc6e53f` | MEDIR-5 (A8) | — |

**Cinco premisas de la orden se cayeron**: D1 no se reproduce con una sola vista; su defecto era
**doble** (el cartel **y** la herramienta armada en la vista equivocada); el nodo que se muda es
`cine-dop-slot` y no `dop-cajon`; las causas de la estenosis pulmonar están todas en el folio 19;
y el folio de la aurícula derecha es el **143**, no el 144 —y lo que dice no es lo que la orden
suponía—.

### Lo que se hizo

**TAREA 1.** `_medVistaDelCajon` es el dueño único de «qué vista se está midiendo» y **lee dónde
`_vSlotSync` puso el envoltorio** en vez de re-derivar la regla; `_medArmarEnCajon` resuelve la
pregunta y el armado en el **mismo** `_vCon`, y lo consumen los dos cajones. `_medCalCartel`
captura la vista y ata «Calibrar ahora» a ella. El aviso de arriba se pone al día en esa misma
vista aunque el armado se frene.

**TAREA 2.** `_medMarcaVisible` es el dueño único de «¿esta marca se ve en este cuadro y con el
video quieto?» y consume `_medVideoCorriendo`, que mira el temporizador de **su** vista. El área
guarda su `loop` y su `cuadro` y el pintor la filtra con el mismo predicado del strain y el LARS.
La línea del cero salió a un ayudante local con **una** definición y dos llamadores.

**TAREA 3.** `ORI_CAT` 9 → **16**, `ORI_FUENTES` 7 → **8**, globos `ori-*` 9 → **16**. Cada fila
le pregunta a un dueño que ya existe y **no define ningún corte**. Cada frase se leyó en la
biblioteca con el folio comprobado en el encabezado impreso de cada hoja.

### Lo medido

- **D1**: con la B calibrada el cartel no sale y el destino se arma (`ao.vmax`, `herrB:'vel'`);
  sin calibrar **sí** sale con «Calibrar ahora»; sin eje de tiempo sale el del tiempo **sin**
  botón. Una sola vista, sin cambio.
- **D2**: tinta **1576 → 0** con el video en marcha y la línea todavía en `_medLineas`; la
  calibración (`50.0 mm`) se queda y la medición (`37.5 mm`) no; al pausar vuelven las del cuadro.
  Dos vistas: la que corre esconde, la quieta muestra.
- **D3**: la diástole no se dibuja en el cuadro 5 y la sístole sí; al volver al 0 se da vuelta,
  con las **dos** áreas guardadas y el FAC en **40 %**.
- **TAREA 3**: cada fila aparece con su condición y **no** sin ella; el cajón con 7 filas, 2
  tablas, 4 columnas, 7 globos, **cero controles y cero ids** adentro y el pie palabra por
  palabra; «Nuevo estudio» lo deja inexistente.
- **Las nueve filas viejas: 9 de 9 idénticas** texto por texto, y ninguna fuente vieja cambió.
- **Censo de ids 1138 idéntico**; 812 `input[id]`, 297 `select[id]`, 29 `textarea[id]` y 381
  claves de `LAB_XLS_MAP` sin mover: **cero campos guardados nuevos**, **457 columnas quietas**.
- **Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17**
  bloques de JS inline parsean. **Celular 38 ALTA**, la línea base exacta.
- **Banda de verificación: 249/255** en seis lotes, los 255 ejecutados, md5 idéntico al abrir y al
  cerrar. Los **seis** rojos —TC-557, TC-601, TC-899, TC-900, TC-1013 y TC-1078— quedan
  caracterizados y **ninguno es de esta tanda**: cuatro fallan idéntico contra `259dac1` en su
  mismo lote y dos pasan aislados. **TC-601 no estaba en ninguna lista y queda declarado.**

### Cobertura

**TC-1093** (TAREA 1), **TC-1094** (D2), **TC-1095** (D3) y **TC-1096** (las siete filas), los
cuatro cayendo **0/4 contra `259dac1`** y **ninguno por excepción**. **TC-471** y **TC-500**
adaptados por el conteo de globos (166 → 173), los dos cayendo contra la base.
**30/30 mutaciones dirigidas muertas**, en un worktree y nunca sobre el vivo, con el md5 del
vivo idéntico antes y después (`89069c17`) y las 30 anclas verificadas ANTES de correr. Siete
no revierten nada: aplican la regla **de más**. La **13** sobrevivió al primer barrido y era
un **hueco real**: el caso medía a los 300 ms y a esa escala el pintor de `cineIr` ya tapa las
marcas igual, así que lo que faltaba era medir que se esconden **en el acto**. Se cerró con la
condición **(D0)** de TC-1094 —que lee la **tinta** y no los rótulos, porque el lector de
rótulos repinta y taparía la diferencia— y la mutación **muere**.

Lo declarado, en `docs/PENDIENTES.md` → **L16-a** a **L16-h**; el mapa, en
`docs/mapa/l16-vista-cajon-marcas-orientacion.md`; las fichas, en
`docs/mapa/tests-fichas-1093.md`; las fuentes con sus folios literales, en
`docs/fuentes/FUENTES.md` → «El lote 16»; los pasos manuales, en
`docs/GUIA_PRUEBA_LOTE_POST_PR13.md` → **L16-1** a **L16-4**.

---

## Lote 15 — Fallot con sus campos propios, el visor en pantalla completa y «Causas a considerar» (2026-11-29)

**Sello** `v20261129-0017` · **md5** `3eb7d8e6` · **198.727** líneas · línea base `0bdd9d8`
(sello `v20261128-1550`, md5 `c4b55dec`).
**Siete commits —uno por tarea, uno de cierre de la TAREA 3, el que cierra lo que la banda
destapó y el de documentación. Sin push: lo corre Maicol.**

Cuatro cosas que salieron de probar el sitio y de una demo de diseño aprobada.

| lo reportado | qué se midió | qué se hizo |
|---|---|---|
| la Fallot reparada se despierta con datos que no son suyos | **confirmado, y por DOS puertas**: con sólo `vp_vmax = 1 m/s`, `calcVP()` escribe `vp_gmax = 4` y la sección devuelve objeto con las dos secciones de Evidencia; y el mismo campo se escribe a mano | la compuerta pasa de `gradT` a `gradProp` en su dueño único, y entra `tdf_ejercicio`, que faltaba |
| el Ø del TSVD también la despierta | **FALSO**: `tdf_tsvd_ro` es un espejo de solo lectura y nunca estuvo en `hayDato` —con 28 mm cargados la sección sigue en `null`— | nada que sacar; declarado en `L15-a` |
| el rótulo «Conclusión» se pisa con el texto | confirmado a 1440 px, con la columna en 320 px | el molde **medido** que el FOP ya tiene: rótulo arriba, valor a la izquierda, en una clase propia |
| el cuadradito de pantalla completa es casi imperceptible | **confirmado, y la causa era una línea**: `cineFsSync` hacía `b.innerHTML = glifo` y le borraba el `<span>` donde vive su círculo, su borde y su color — medido, `rgb(0,0,0)` sin halo | el icono se **dibuja** dentro del span, con color propio azul y contraste 6,84:1. Y el glifo de salir era una **tijera** (U+2702) |
| falta un modo «solo video» | — | nace, mudando el envoltorio de la imagen a una capa negra: cuatro controles, ocultado a los 3 s, Esc, espacio y flechas, y al salir no se pierde nada |
| la barra de reproducir tapa el borde inferior de la imagen | **FALSO**: tapaba **cero** píxeles y quedaba en los 71 px de aire de abajo. Lo que sí: franja de ancho completo y contador en **3,27:1** sobre zona clara | la franja ocupa su propio renglón y el contador va en un claro fijo: **17,5:1** |
| en pantalla completa el cuadro «Escala de la imagen» se abre invisible | **confirmado de dos formas**: `fullscreenElement.contains(cuadro)` en falso y el píxel central de la pantalla **seguía siendo el verde del fixture** con el cuadro abierto | un punto de montaje único, `_cineCapaMontar`, para las **diez** capas del visor, con reubicación en los dos sentidos |
| falta un botón de orientación por hallazgos | — | el cuadradito debajo de Evidencia y su cajón, con **nueve** filas verificadas en la biblioteca y siete declaradas sin fuente |

**Y un efecto de la propia TAREA 3, encontrado y cerrado en la misma tanda**: `_cineCapaEncima`
recorría sólo los hijos del body, así que con una capa montada dentro del elemento en pantalla
completa devolvía **falso** y el oyente de Escape del visor se comía el Escape del cuadro.

**Lo verificado.** TC-1089 a TC-1092, uno por tarea, los cuatro cayendo **0/4** contra el sello
anterior —TC-1089 por condiciones reales, los otros tres por su denominador declarado—.
**39 de 40 mutaciones dirigidas mueren contra su caso y la restante contra la sonda**, en un worktree y nunca sobre el vivo, con el md5 del vivo idéntico antes y después. Los seis cruces de los tres anchos por los dos temas reales: **cero** textos recortados,
**cero** errores de consola y de página, y el cuadradito **sin mover un solo elemento**.

**Lo declarado**, en `docs/PENDIENTES.md` → **L15-a** a **L15-h**: las dos premisas falsas, el área
táctil de 26 px, la combinación de pantalla completa que el velo hace inalcanzable, el modo con
dos vistas que el arnés no puede montar, el clic que pausa, **las siete filas sin fuente**, la
pantalla completa que el suite no puede pedir y el tamaño del contador.

El mapa, en `docs/mapa/l15-fallot-visor-orientacion.md`; las fichas, en
`docs/mapa/tests-fichas-1089.md`; las fuentes con sus siete reglas de folio, en
`docs/fuentes/FUENTES.md`; los pasos manuales, en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md`.

## Lote 14 — el flujo del Strain VI, la calibración, un solo «Guardar» y menos texto (2026-11-28)

**Sello** `v20261128-1550` · **md5** `c4b55dec` · **197.653** líneas · línea base `9dc1c9b`.
**Seis commits —uno por tarea, el de cierre y el que corrige el conteo—. Sin push: lo corre Maicol.**

Lo que el médico vio probando el sitio publicado, y qué se hizo con cada cosa.

| lo reportado | qué se midió | qué se hizo |
|---|---|---|
| con un cineloop abierto, Strain VI pide elegirlo de una lista | confirmado | el abierto **ES** el elegido, si tiene más de un cuadro |
| la lista mezcla cuadros sueltos y tablas guardadas | confirmado: el filtro sólo descartaba el tipo `'fija'`, y una tabla se guarda con tipo `'doc'` | el predicado pasa a ser `_vEsFija`, que descarta **todo registro de un solo cuadro** |
| los botones A4C/A2C/A3C se ven encendidos sin elegir ninguno | confirmado: iban en `btn-primary` mientras la ventana **no** estaba hecha | nacen neutros; el acento es de la ventana en curso |
| al medir la sístole ya se ve el contorno de la diástole | confirmado | cada contorno en **su** cuadro mientras falta una fase; los dos juntos con el par completo |
| «Empezar de nuevo» tira todo, incluso el bull's eye | confirmado | reinicia **sólo** la ventana en curso, y entran «Rehacer este trazado» y «Quitar» por ventana |
| al agregar otra vista no hay forma de volver | confirmado | «‹ Elegir otro cineloop» en el paso de trazado y «‹ Volver al trazado» en la lista |
| demasiado texto en la columna | confirmado | una línea por paso en los tres paneles; el detalle al globo ⓘ |
| el cartel de calibración ocupa lugar en la columna | confirmado | sube a una línea corta al lado de «Etiqueta:» |
| DOS «Guardar en biblioteca» que confunden, y los ⓘ se contradicen | confirmado: el del 2D decía «NO se guardan» al lado de su propio botón que las guarda | UNO de cada uno para los dos cajones, y un solo ⓘ sin contradicción |

### Lo que cambió el diseño al medirlo

- **`_medEscalaEn` no usa la calibración manual dentro de una región declarada no medible.** Así
  que la puerta de calibración se acotó al punto tocado: sin eso mandaba a calibrar y el trazo se
  rechazaba igual — dos gestos para el mismo «no se puede».
- **`_medEscalaVelFalta` es el dueño único de «corresponde ofrecer calibrar la velocidad»**, y la
  puerta tuvo que pasar por él: sin eso reintroducía un defecto cerrado —abrir la calibración de
  una escala de **velocidad** sobre una imagen **2D**—.
- **Las guías del momento del ciclo del LARS y del VD no estaban en sus globos**: se agregaron al
  mudarlas, porque la mudanza no puede perder nada.
- **`CeiboCine.listar` devuelve en orden de clave primaria —un uuid—**, así que con dos fichas
  nuevas «la primera nueva» es una lotería: TC-251 pasó a buscar la suya por nombre.

### Verificación

**Cobertura:** TC-1085 a TC-1088, uno por tarea, los cuatro cayendo contra el commit anterior por
condición y no por excepción. **ONCE casos adaptados y ninguno aflojado**, nueve con condiciones
**INVERTIDAS**: TC-199, TC-200, TC-207 (TAREA 1), TC-889, TC-251 (TAREA 3), TC-204, TC-205, TC-1077
(TAREA 4).

**39 mutaciones dirigidas**, al menos dos por tarea, seis de ellas aplicando la regla **DE MÁS**
—porque las condiciones que las matan son controles negativos—. En un worktree y nunca sobre el
árbol vivo.

**El diff** son **617** líneas agregadas y **146** quitadas en `index.html`, de las que **305** son
código de verdad, 290 comentario y 22 en blanco. **CERO** `innerHTML`, `eval(` y `new Function`
nuevos, **CERO** claves, **CERO** `<input>`, `<select>` y `<textarea>` nuevos —cero campos
guardados nuevos y las **457** columnas quietas por construcción— y **UN** id nuevo en el marcado,
`cine-cal-nota`, que es un `span` y no un control. **Y cero cortes clínicos, cero umbrales y cero
fórmulas.**

### Verificación

**La suite completa NO se corrió, por orden expresa.** Se corrió la **banda relacionada** —el visor,
la biblioteca, la medición, el SGL y la banda del pendrive entera—, seleccionada por el **patrón del
propio cuerpo** de cada caso y no a ojo: **186/194, con los 194 ejecutados en CINCO lotes**, ningún
lote cortado por tiempo y el md5 de `index.html` **idéntico** al abrir y al cerrar (`c4b55dec`).

**Los OCHO rojos quedan caracterizados y ninguno es de este lote**: **TC-1000**, **TC-244**,
**TC-551**, **TC-791**, **TC-899** y **TC-900** son los que la orden declara; **TC-1007** y
**TC-1013** no estaban en ninguna lista y se midieron de las dos formas que esta casa manda, con el
mismo archivo de casos y sólo el `index.html` distinto: **TC-1007** pasa **2/2** aislado y su lote 4
contra `9dc1c9b` sale **rojo igual** —sensibilidad de lote preexistente—, y **TC-1013** pasa **3/3**
aislado y es **intermitente en los DOS árboles** —el grupo de cinco que lo rompe da rojo y verde en
la base y verde y rojo en el vivo, dos corridas de cada lado—. **Ninguno de este lote.**

**CINCO casos más adaptados, los cinco que destapó la banda**: TC-208, TC-236, TC-257, TC-264 y
TC-1021 → **L14-g**. **Los nueve —los cuatro nuevos y los cinco— caen 0/9 contra `9dc1c9b`.**

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17**
bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta.
**TRES anchos** (1440×900, 900×800, 390×844) de lo que cambió: el aviso visible, dentro de la
pantalla y al lado de «Etiqueta:» en los tres; **SEIS** botones de **44 px exactos**; **UN**
«Limpiar», **UN** «Guardar en biblioteca» y **UN** globo; cero textos recortados y cero errores de
consola y de página. El control contra `9dc1c9b` reproduce las premisas —el aviso no existe, cinco
botones, **DOS** «Limpiar» y **DOS** «Guardar»— y el desplazamiento de 30 px a 900 px es
**preexistente**, idéntico en los dos árboles.

Lo declarado, en **L14-a** a **L14-i**.

## Lote BIB-1 — el índice de la miniatura de la biblioteca: cada una abría otro archivo (2026-11-28)

**Sello** `v20261128-1227` · **md5** `72f3013e` · **197.182** líneas · línea base `0c59a41`.
**Sin push: lo corre Maicol.**

**UNA sola causa raíz y cuatro síntomas.** Regresión de **`cdfc823`** —la TAREA 2 de la tanda
**P13**, del 22/11/2026—, **no del lote post-PR13**. La hipótesis (d) de la orden, confirmada por
bisección.

### Qué pasaba, y qué se midió

| lo reportado | lo medido, con cuatro DICOM reales del pendrive |
|---|---|
| la miniatura de «161 cuadros» abre una imagen fija, «1/1» | **confirmado**: abre `memoria:Q9JGCAJM/1c` |
| la de otro cineloop abre un cineloop que no reproduce | **confirmado**: abre el cineloop **equivocado**; y un registro de **un** cuadro dice «1/1» y no avanza |
| «todas las imágenes que toco abajo abren otra cosa» | **confirmado**: **3 de 4** miniaturas, y **2 índices `data-strip-i` duplicados** |
| no se puede trazar el contorno del strain | **consecuencia**: sobre regiones **espectrales** el contorno se dibuja y al soltar se descarta |
| *(no reportado, y más grave)* | **la ✕ pedía borrar OTRO archivo del dispositivo: 2 de 4**, y el 📄 mandaba otro al informe |

### La causa, en una línea

`data-strip-i` **es**, por contrato, la posición en `fichas`, y el manejador resuelve
`fichas[parseInt(...)]`. Hasta P13 la tira se dibujaba de **una** grilla —`fichas.map(tarjeta)`— y
el índice que el `map` pasaba era justamente ése. La TAREA 2 de P13 la partió en **dos grupos** y
cada uno pasó a `fs.map(tarjeta)`: **`Array.map` numera dentro de su propio arreglo**, así que los
dos arrancan en 0 y el número dejó de significar lo que su contrato dice.

⚠️ **Y CUÁL SE ABRE ES OTRA LOTERÍA EN CADA ESTUDIO**: `CeiboCine.listar` devuelve en orden de
**clave primaria** —un uuid—, así que las fijas y los cineloops vuelven **intercalados**.

⚠️ **POR QUÉ VIVIÓ SEIS DÍAS.** Sólo se ve si la tira dibuja algo que **no** sea un cineloop, y por
la regla de **P9 (1.6)** la tira muestra lo que **no tiene casilla**: una fija importada **sí** la
tiene. Hace falta una **captura**, un original cuyo slot se borró, o un documento. Medido: con tres
cineloops y nada más, **3 de 3 correctas**; agregando dos fijas sin casilla, **1 de 4**.

### La bisección, limpia

| árbol | índices duplicados | miniaturas que abren la suya |
|---|---|---|
| `c047112` — P12, **antes** de P13 | **0** | **4 de 4** |
| `cdfc823` — **P13 TAREA 2** | 2 | 1 de 4 |
| `d3e08ed` — antes del lote post-PR13 | 2 | 1 de 4 |
| `0c59a41` — HEAD | 2 | 1 de 4 |
| **este lote** | **0** | **4 de 4** |

⚠️ **Y LA PRIMERA COMPARACIÓN TENÍA UN FALSO POSITIVO PROPIO**: comparaba contra el **id**, y la vía
`memoria` —`_cineAbrir` con el original que ya está en memoria— no recibe un id sino el loop, así
que las dos fijas salían «MAL» en un árbol donde abrían **bien**. Hoy se compara por **nombre de
archivo**, que las cuatro vías tienen.

### El arreglo — dos capas

**Capa 1 · el número tiene un solo dueño.** `fichas.forEach((f, k) => { f._i = k; })`, una vez,
**antes** de cualquier reparto, y `tarjeta` lo **LEE** de la ficha. ⚠️ **No recibe el índice**: con
un segundo parámetro, `fs.map(tarjeta)` se lo pasaría otra vez numerado dentro del grupo.

**Capa 2 · la ficha resuelta tiene que SER la que la tarjeta dice ser.** Si el id del nodo no
coincide, la tarjeta queda **sin manejadores** y lo dice en la consola. ⚠️ **Es la mitad que
importa**: abrir, borrar o mandar al PDF el archivo equivocado **no tiene síntoma propio** —la
miniatura se ve, el clic responde y lo que aparece es una ecografía del mismo paciente—.

### Los otros tres síntomas no tienen causa propia, y está medido

Sobre el archivo **correcto**: `Q9JGBP12` (41 cuadros) pasa de `1 / 41` a `9 / 41` y `Q9JG9U02`
(161) de `1 / 161` a `36 / 161`; pausa; y **también reproduce con la medición activa**. Y se traza:
`regsMedibles 1`, `calibrando false`, 17 puntos y el trazado **pendiente**.

- **«no reproduce»** sale de un registro de **un** cuadro: el visor dice «1 / 1» y el contador no se
  mueve aunque el temporizador arranque.
- **«no se traza»** sale de que lo abierto era una fija de **Doppler**: ahí el eje horizontal es
  tiempo y no hay strain que medir. ⚠️ **Y no dice por qué** → **BIB1-b**, declarado y no tocado.

### Dos trampas de medición que esta tanda pagó

⚠️ **`medHerramienta('strain')` CAE A `'dist'`** sin el módulo Deformación prendido: la primera
corrida midió «no se puede trazar» con la herramienta **de distancia** puesta.

⚠️ **UNA IMAGEN SIN NINGUNA REGIÓN PRENDE EL MODO CALIBRAR**, y ahí el arrastre no registra un
punto. Censado sobre los **335 DICOM** del pendrive: **21 de los 22 multicuadro** declaran sus
regiones, y el único que **no** es `Q9JGACOI` — justo el que una elección por tamaño agarra primero.

Y una tercera, del arnés: **`pg.evaluate` con un STRING descarta el argumento**, así que la sonda
devolvía vacío en los dos lados.

### El diff

**45 líneas agregadas y 1 quitada** en `index.html`, medido con `git diff --numstat` contra
`0c59a41`, de las que **8 son código de verdad**, 34 comentario y 4 en blanco.

**CERO** `innerHTML`, `eval(`, `new Function`, claves, `fetch`, `iframe` y `localStorage` nuevos.
**CERO** `<input>`, `<select>` y `<textarea>` nuevos y **CERO ids nuevos** —no hay un solo `id="` en
las líneas agregadas—, así que **cero campos guardados nuevos** y las **457** columnas quietas **por
construcción**. **Semgrep 126 WARNING / 0 ERROR**, la línea base exacta.

### Cobertura

**CINCO casos nuevos, TC-1080 a TC-1084**, y los cinco **caen 0/5 contra `0c59a41`** con el mismo
archivo de casos y sólo el `index.html` distinto, **por condición y ninguno por excepción**. Uno
abre **cada tipo** de miniatura —fija DICOM, cineloop, documento—, uno mide la **✕ y el 📄**, uno la
**reproducción**, uno el **trazado** y uno **tres órdenes de llegada**. **Ningún caso existente hubo
que adaptar.**

**10/10 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después y las diez anclas verificadas **ANTES** de correr: seis a la capa
1, **tres a la capa 2 aplicadas DE MÁS** —porque las condiciones que las matan son controles
negativos— y una a la otra forma de resolver la ficha, por su posición en el DOM.
⚠️ **TRES SE REAPUNTARON POR EQUIVALENTES, las tres medidas** → **BIB1-c**.

### Verificación

**La suite completa NO se corrió, por orden expresa.** Se corrió la **banda relacionada** —el visor,
la biblioteca, la medición y la banda del pendrive entera—, seleccionada por el **patrón del propio
cuerpo** de cada caso: **183/189, con los 189 ejecutados en CINCO lotes y el md5 idéntico al abrir y al cerrar**.

⚠️ **EL PENDRIVE ESTABA MONTADO, así que TC-181 a TC-197 se corrieron y son cobertura** — es lo que
**L13-h** dejó pendiente, y **BIB1-a** lo cierra.

**Semgrep 126 / 0**, la línea base. **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA, la línea base exacta**.
**TRES anchos** de lo que cambió.

Lo declarado, en **BIB1-a** a **BIB1-e**; el mapa, en `docs/mapa/bib1-indice-miniaturas.md`; las
fichas, en `docs/mapa/tests-fichas-1080.md`; la guía manual gana su **paso 0** en
`docs/GUIA_PRUEBA_LOTE_POST_PR13.md`; las sondas, en `scripts/_probe_bib0.mjs`, `_probe_bib0b.mjs`,
`_probe_bib0c.mjs` y `_probe_bibpd.mjs`; el barrido, en `scripts/_mut_bib1.py`; el corredor de
lotes, en `scripts/_lotes_bib1.sh`; el insertador de casos con su guardián, en
`scripts/_casos_bib1.py`.


## Lote post-PR13 — ocho grupos: la captura del mapa, el copiado, los textos, el trazado, la vista, el LARS y el VD, la tabla del SGL y la pantalla completa (2026-11-28)

**Sello** `v20261128-0316` · **md5** `c1c7de77` · **197.138** líneas · línea base `d3e08ed`.
**Sin push: lo corre Maicol.**

**Ocho grupos independientes, A a H, un commit cada uno. Los ocho se hicieron; el G era verificar.**

| grupo | qué pasó |
|---|---|
| **A** · la captura del mapa | las dos líneas del aviso quemado se **miden dentro del dibujante** y se parten en los renglones que entran. Antes, a 640 px la primera medía **850 px contra un canvas de 640**: 105 px cortados a cada lado |
| **B** · el copiado a Pages | el tamaño pasa a **píxeles**. Medido con `textutil` —el motor de Cocoa que Pages usa—: `11pt` da `\fs29` = **14,5 pt** y `11px` da `\fs22` = **11,0**. **Se aparta de la letra de la orden**, que pedía puntos |
| **C** · los textos | la casilla del NT-proBNP deja de publicar un rango y dice el límite del laboratorio, con globo que cita **Lyon 2022**; salen las **tres frases** de AF-4 y AF-5 de las notas del Simpson |
| **D** · retroceder al trazar | `medRetroIndice` en `_medAreaMove`, el único recolector de puntos: alcanza a las **seis** herramientas de arrastre a la vez. Se mira **antes** de decimar |
| **E** · «‹ Cambiar vista» | con su salida sin elegir y su pregunta. **No pierde nada por construcción**: mueve el puntero, no el contenido |
| **F** · LARS y VD | se corrige la **contradicción** del trazado del VD, el **doble signo**, las dos citas pasan al globo, cada trazo se dibuja **sólo en su cuadro** y se explica la pre-contracción |
| **G** · la flecha del SGL | **verificado y sin cambios**: ya estaba como lo acordado desde PR9 |
| **H** · pantalla completa | `requestFullscreen`, con el estado leído del **navegador** y no de una bandera propia, controles que se esconden a los 3 s, pausa al tocar y barra espaciadora |

**El diff son 683 líneas agregadas y 51 quitadas** en `index.html`, medido con
`git diff --numstat` contra `d3e08ed` **sobre el árbol ya sellado**, de las que **343 son código de
verdad**, 312 comentario y 28 en blanco — las 683 cierran exacto, con el filtro llevando el estado
del comentario de bloque.

Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y **UN** solo
`innerHTML` nuevo: `b.innerHTML = on ? '&#9986;' : '&#9974;'`, **dos entidades literales** y ni un
dato de nadie — **Semgrep queda en su línea base exacta de 126**.

**CERO `<input>`, `<select>` y `<textarea>` nuevos**: el único `<input` que el diff muestra es la
**misma** casilla `hfaicos_bnp`, cuya línea reaparece porque se le cambió la ayuda **dentro** de su
`<label>`. Medido en los dos árboles con la misma sonda y con el detector de que son dos: **812**
`input[id]`, **297** `select[id]`, **29** `textarea[id]` y **381** claves de `LAB_XLS_MAP`, los
cuatro **idénticos**, o sea **cero campos guardados nuevos** y las **457** columnas quietas.

**TRES ids nuevos** —`cine-fs` y `cine-ctrl`, prefijados por vista, y `cine-fs-senial`, que se crea
al vuelo—, más los dos botones `cine-str-cambiar` y `cine-str-seguir`. **Ninguno de los cinco cae
en ninguno de los barridos destructivos de «Nuevo estudio»**, verificado uno por uno: ninguno
termina en `-aviso`, `-badge`, `-arrow` ni `-ref-fuente`, y ninguno arranca con los nueve prefijos
que `limpiarCampos` barre.

**UN globo nuevo**: `VINFO` pasa de **156 a 157**, por `hfaicos-bnp`.

**NINGÚN CORTE CLÍNICO SE MOVIÓ**, y los dos que la orden mandaba revisar quedaron **verificados
con folio y sin tocar**: el del strain de pared libre del VD en **−20 %** (ASE 2025 de corazón
derecho, Tabla 1, hoja 5, folio 145) y el del reservorio de la AI en **18 %** (Thomas 2025, hoja
23, folio 1007, donde el comité lo respalda). **La premisa de que el 18 % era de otro contexto no
se reprodujo.**

**Cobertura: TC-1072 a TC-1079**, uno por grupo, los ocho cayendo **0/8 contra `d3e08ed`** con el
mismo archivo de casos y sólo el `index.html` distinto, **por condiciones y ninguno por
excepción**. **Siete casos adaptados**, tres de ellos **INVERTIDOS** (TC-1064, TC-204 y TC-205) y
cuatro de conteo de inventario (TC-471, TC-500, TC-502 y TC-535).

**38/38 mutaciones dirigidas muertas**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo idéntico antes y después y las 38 anclas verificadas **antes** de correr. Hicieron falta
**cuatro pasadas**: **seis huecos reales** de cobertura, **tres mal escritas** y **dos
equivalentes**, las dos declaradas con su medición.

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **CELULAR: 38 ALTA**, la línea base
exacta, medido con la máquina sola. **17 de 17** bloques de JS inline parsean.

⚠️ **EL PENDRIVE `DISK_IMG` NO ESTABA MONTADO**, así que los **diecisiete** casos que dependen de
él —TC-181 a TC-197— **no prueban nada en esta corrida y no son cobertura**. Ninguno de los ocho
grupos toca ese camino. Declarado en **L13-h**.

Lo declarado, en **L13-a** a **L13-i**; el mapa, en `docs/mapa/lote13-post-pr13.md`; el informe, en
`docs/INFORME_LOTE_POST_PR13.md`; la guía manual, en
`docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (ocho pasos, uno por grupo); las sondas, en
`scripts/_probe_lote13.mjs` con sus cuerpos aparte; el barrido, en `scripts/_mut_lote13.py`; el
corredor de lotes, en `scripts/_lotes_lote13.sh`; el insertador de casos con su guardián, en
`scripts/_casos_lote13.py`.

## PR13 — el mapa de strain por territorios del visor: la leyenda y los seis sectores (2026-11-25)

**Sello** `v20261125-0728` · **md5** `a1b7f9a3` · **196.460** líneas · línea base `e4ee124`.
**Sin push: lo corre Maicol.**

**Cuatro tareas: la 0 es de solo lectura, la 3 VERIFICA sin cambiar nada.**

| tarea | qué pasó |
|---|---|
| **0** · el inventario | **solo lectura**: de dónde salen los seis valores, cómo pintaba, quién consume los anillos, por qué se cortaba el texto y los límites reales de los ocho tramos |
| **1** · la leyenda | de ocho rótulos en el centro de cada cuadro a **NUEVE en las líneas de unión**, de −20 a +20 con `≤` y `≥` en los extremos, y el texto explicativo **entero** en hasta dos renglones |
| **2** · el dibujo | de **tres anillos por pared** a **SEIS sectores**, uno por pared, del disco al borde, con el nombre y el número **dentro** del sector y el color de texto con contraste **≥ 4,5:1** en los nueve tramos |
| **3** · la fórmula | **verificada por el camino real y NO cambiada**: 100→80 da −20,0 %, 100→120 da +20,0 %, es un cociente, y el SGL es el promedio de los seis |
| **4** · cobertura | TC-1068 a TC-1071 (**40 condiciones**), TC-201 adaptado con **tres condiciones retiradas**, y **21/21 mutaciones muertas** |

**El diff son 294 líneas agregadas y 168 quitadas**, de las que **179 son código de verdad**, 104
comentario y 11 en blanco, con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO**
`<input>`, `<select>` y `<textarea>` nuevos y **CERO ids nuevos**. **Cero campos guardados nuevos**
y las **457** columnas quietas **por construcción**.

**Lo que NO se tocó, y es medible:** `STRAIN_PAL`, `strainTramoDe`, la pestaña SGL entera, el
cálculo del SGL del pie, la fórmula por pared, PR10 y PR11. **Cero cortes clínicos, cero umbrales
y cero fórmulas de severidad.**

**Las tres cosas que la medición desmintió:**

1. **El texto de la leyenda no se cortaba por el ancho de la pantalla.** El canvas dibuja en
   unidades de `S` y el CSS lo escala, así que los tres anchos dan el mismo dibujo; el renglón se
   dibujaba en **una** línea y a 300 px medía **347,5 px** — **23,8 px cortados a cada lado**,
   siempre.
2. **Los límites de la escala se midieron antes de rotularlos.** `strainTramoDe` acota: −20,01,
   −25 y −30,1 caen en el **tramo 1** y +20, +20,01 y +30,1 en el **8**, con −30,1 compartiendo
   `#6A1B9A` con −16.
3. **La regla de color de texto de la pestaña existe y no alcanzaba en uno.** Ocho de los nueve
   tramos salen con el color que la pestaña declara; el `#5C8CE0` daba **3,34** y se endurece a
   **5,72**. Antes el dibujo usaba `#111827` **fijo** en los nueve, con **tres** por debajo de
   4,5:1 y **1,89** sobre el violeta intenso.

**Lo diferido:** el valor por segmento (los 16), hasta que haya seguimiento automático de puntos.
Partir la marca en tercios da el mismo valor en los tres. Decisión de Maicol del 25/11/2026 →
**PR13-a**.

**La verificación.** La suite completa **no** se corrió, por orden expresa: se corrió la **banda del
visor y del SGL** —**285** casos por el patrón del propio cuerpo de cada caso—, con **280/285**, los
285 ejecutados y el md5 idéntico al abrir y al cerrar. Los **cinco** rojos son exactamente los que
la orden declara: cuatro pasan **aislados** y **TC-900 falla también aislado y falla igual contra
`e4ee124`**, o sea **preexistente**. **Semgrep 126 / 0 ERROR**, **sin huérfanos nuevos**, **17/17**
bloques de JS y **celular 38 ALTA** — las cuatro, la línea base exacta.

**Dónde está todo:** el mapa en `docs/mapa/pr13-mapa-sgl-visor.md`; las fichas en
`docs/mapa/tests-fichas-1068.md`; el informe en `docs/INFORME_SGL_VISOR_PR13.md`; la guía manual en
`docs/GUIA_PRUEBA_PR13.md`; el barrido en `scripts/_mut_pr13.py`; el corredor de lotes en
`scripts/_lotes_pr13.sh`; el insertador de casos con su guardián en `scripts/_casos_pr13.py`; las
sondas en `scripts/_probe_pr13_0.mjs`, `scripts/_probe_pr13.mjs` y `scripts/_probe_pr13dom.mjs`,
cada una con su cuerpo aparte.

## PR12 — el tamaño del texto copiado, el corte de RWT, el rango de NT-proBNP y la paleta del visor (2026-11-25)

**Sello** `v20261125-0132` · **md5** `b556f081` · **196.334** líneas · línea base `2830208`.
**Sin push: lo corre Maicol.**

**Seis tareas: cuatro escriben código y dos son de SOLO LECTURA.**

| tarea | qué pasó |
|---|---|
| **1** · el tamaño de letra al pegar en Pages y Word | el HTML copiado llevaba `font-size:11pt` **sólo en el `<div>` envoltorio**; hoy lo lleva **en línea en cada bloque**, con `CW_PT` / `CW_FS` / `_cwB` de dueño único, y **sin tipografía fija** |
| **2** · el corte de RWT «≥ 0,42» | **NO SE CAMBIÓ UNA LÍNEA**: ya estaba así en las cinco superficies. Medido, no supuesto |
| **3** · el rango de NT-proBNP 375–600 | ayuda en la casilla **`hfaicos_bnp`** del HFA-ICOS —la única de NT-proBNP sin número—, con el chip `CRITERIO DE ECOSMART` |
| **4** · AF-2, AF-4 y AF-5 | **solo lectura**: los tres siguen vivos en la app y los tres tienen decisión tomada el 16/11 que nunca se aplicó |
| **5** · la paleta del mapa de SGL del visor | pasa de una rampa de intensidad propia a los **ocho tramos de `STRAIN_PAL`**, leídos del mismo dueño que la pestaña SGL |
| **6** · los segmentos del SGL del visor | **solo lectura**: `docs/INFORME_SGL_VISOR_PR12.md` |

**El diff son 97 líneas agregadas y 40 quitadas**, de las que **66 son código de verdad** y 31
comentario, con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** `<input>`,
`<select>` y `<textarea>` nuevos, **CERO** ids nuevos y **CERO** globos nuevos —128 claves y 131
botones, idénticos en los dos árboles—. **Cero campos guardados nuevos** y las **457** columnas
quietas: 805 `input[id]`, 293 `select[id]` y 18 `textarea[id]` en los dos.

**Cobertura: TC-1064 a TC-1067**, y **TC-201 adaptado** con su denominador y su condición de color
**INVERTIDOS**, el gris derivado del dueño, cuatro condiciones que pasaron de medir el color a
medir el **número** y una condición **nueva** por tramo. **Cuatro de los cinco caen contra
`2830208`**; **TC-1065 pasa en los dos a propósito** —la TAREA 2 no cambió nada— y se declara en
`PENDIENTES.md` → **PR12-b**.

**21/21 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`b556f081`) y las 21 anclas verificadas **ANTES** de correr. Al
menos dos por grupo, y **cinco no revierten nada: la aplican DE MÁS**, porque las condiciones que
las matan son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ UNA SOBREVIVIENTE Y ERA UN HUECO REAL.** La mutación 10 —atribuirle a
Pieske 2019 el operador inclusivo— pasaba porque la condición buscaba «> 0,42» en el texto del
panel **entero**, y esa tabla tiene **DOS** filas con ese corte: cambiarle el operador a una seguía
encontrándolo en la otra. Es el mismo agujero que PANT-22 y PR6 pagaron midiendo sobre el join de
varias notas. Hoy se mide **dentro de cada fila** y se exige que **las dos** conserven su operador
y su fuente; la mutación muere.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo** de las zonas que la orden nombra —el copiado, los Cuadros, el visor, el SGL, el strain del
visor, la geometría del VI, el criterio humoral y el censo de globos—: los **281** casos cuyo
cuerpo toca alguna de ellas, seleccionados por el **patrón de su propio cuerpo** y no a ojo
(`scripts/_lotes_pr12.sh`). Los demás **no se ejecutaron**, y se declara.
**276/281 en SIETE lotes**, con los **281 ejecutados** y el md5 de `index.html` **idéntico** al
abrir y al cerrar (`b556f081`).
Los **CINCO** rojos son los **mismos cinco de la línea base**, medida **sobre `2830208` sin tocar
nada** antes de escribir una línea —**272/277** allá—, o sea **preexistentes por construcción**:
**TC-182**, **TC-857**, **TC-899** y **TC-1044** pasan **1/1 corridos aislados** —sensibilidad de
lote—, y **TC-900 falla también aislado (0/1)**, así que es un rojo preexistente de HEAD y no de
lote. **Ninguno es de esta tanda** y ninguno se tocó.
⚠️ **Y LA PASADA DIO 275/281 CON UN SEXTO ROJO QUE ERA MÍO, consecuencia autorizada de la TAREA 1**:
**TC-1053** —el caso de PR8 del copiado con formato— buscaba el literal `<b>` y `<u>` **sin
atributos**, y la TAREA 1 les puso el tamaño en línea, así que contaba **cero** negritas sobre un
HTML que sí las trae. Quedó **adaptado y más fuerte**: cuenta por **etiqueta**, con atributos o sin
ellos, y busca el DOPPLER, el INFORME y el EN SUMA armando el fragmento con **`_cwB`**, el mismo
dueño que los emite, así que ya no depende de cómo esté escrito el estilo. **Su lote, el 6, se
rehizo entero con el archivo de casos final: 44/45**, con TC-1044 como único rojo y el md5 del
árbol idéntico al abrir y al cerrar. No se rehizo la pasada completa y se declara con su motivo:
**`index.html` no cambió** y lo único que se movió fue el archivo de casos — el mismo criterio con
que la 3A, el prompt 4, P9, P10, PR6 y PR7 no rehicieron la suya.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta,
medido con la máquina sola y de a una medición por vez.
⚠️ **LO QUE NO SE PUDO VERIFICAR, Y ES LO QUE EL MÉDICO TIENE QUE PROBAR: EL PEGADO REAL EN PAGES Y
EN WORD.** Esta pasada no abre ninguno de los dos. Lo que se mide es el **contenido del
portapapeles**; los cuatro primeros pasos de `docs/GUIA_PRUEBA_PR12.md` son exactamente eso.
→ **PR12-a**

**Lo declarado**, en `PENDIENTES.md` → **PR12-a** a **PR12-g**; el **mapa**, en
`docs/mapa/pr12-copiado-rwt-paleta.md`; las **fichas**, en `docs/mapa/tests-fichas-1064.md`; el
**informe de la TAREA 6**, en `docs/INFORME_SGL_VISOR_PR12.md`; la **guía manual**, en
`docs/GUIA_PRUEBA_PR12.md` (14 pasos, los cuatro primeros sólo verificables a mano en Pages y
Word); el **barrido**, en `scripts/_mut_pr12.py`; el **corredor de lotes**, en
`scripts/_lotes_pr12.sh`; el **insertador de casos con su guardián**, en `scripts/_casos_pr12.py`.

⚠️ **TRES TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios** en el cuerpo de un caso, por **trigésima séptima** tanda seguida: lo cazó
`check_backticks.py`, que señaló el archivo y la línea donde `node --check` sólo decía «missing )
after argument list» apuntando al `caso(`. (2) **La barra invertida no sobrevive al template
literal**: escribí `/\s/g` con UNA barra en dos regex de TC-201 y el cuerpo evaluado quedaba con
`/s/g`, o sea reemplazando las eses; el resto del archivo las escribe con DOS. (3) **Un acceso
pelado se lleva el caso entero**: mi propia adaptación de TC-201 cayó por `ReferenceError` contra
el árbol anterior en vez de por condición, que es la lección de TC-827, y se cerró con un resolver
con guarda.

## PR9 — la tabla de cálculos, el PDF «Tipo Word», los recuadros y el ingreso del SGL (2026-11-24/25)

**Sello** `v20261124-2316` · **md5** `a5ce3ab2` · **196.277** líneas · línea base `1932582`, que
es a la vez `origin/main`. **Sin push.**

**Commits:** `a4bda4f` (TAREA 1: la tabla en una línea por celda) · `f251c47` (TAREAS 2 y 3: el
cuerpo único del PDF «Tipo Word» y el recuadro que pisaba) · `47c0faf` (TAREA 4: el valor
imposible del SGL, el cartel de FEVI/SGL y el redondeo) · `a230baf` (cobertura: TC-1058 a
TC-1063, el insertador y el barrido de 26 mutaciones) · `a0488f6` (el sello y la documentación) · `edbc421` (la verificación: las dos mutaciones que
sobrevivieron, los dieciséis lotes y el corredor que dejaba Chrome huérfanos) · el de cierre,
que ajusta el conteo de commits y se cuenta a sí mismo. **SIETE en total.**

⚠️ **LAS TAREAS 2 Y 3 SALIERON EN UN SOLO COMMIT**, y se declara: las dos estaban ya aplicadas
sobre el mismo archivo cuando se midieron juntas, y partirlas habría exigido rehacer el A/B del
papel dos veces sobre árboles intermedios. **La verificación sí es por tarea.**

**Qué hizo.**

**La tabla «Cálculos de strain»** pasa de **660 × 377 px a 429 × 100**, y título + encabezado +
las tres filas de **350 a 85 px**. Una línea por celda —nombre corto, valor o una raya, y los tres
iconos al final de la misma línea—; los rangos de segmentos al globo; la lista de lo que falta
**fuera del cuerpo**, en el `title` y en el `aria-label` del icono apagado; la frase de
introducción a un globo nuevo (`sc-caja`, el registro va a 156 entradas); los iconos en **SVG de
14 × 14 con `currentColor`**, sin emoji ni imagen, con el toque en 44 px por un `::after`.
El icono apagado **deja de llevar `disabled`** —un botón `disabled` no emite eventos de mouse y su
`title` no se vería— y su clic **dice** el motivo.

**El PDF «Tipo Word»** tenía **cuatro cuerpos de letra a la vez** —8,56 la narrativa, 9,1 los
datos, 9,2 el EN SUMA y 9,63 los títulos—: hoy **10 pt para todo el cuerpo**, títulos en negrita al
mismo tamaño, ficha/firma/pie en 8 pt uniformes, puestos con `setFontSize` directo para que el
ajuste A4 no pueda bajarlos de los 9 pt que la orden fija como piso. **Los renglones en blanco
irregulares se van**: la separación entre líneas de datos es siempre 4,9 mm y la de entre secciones
siempre 6,9. El estudio largo baja de **tres hojas a dos**, sin título huérfano y con un único
cuerpo por hoja.

**El recuadro de nota del PDF** no era más alto de lo que el PDF calcula —el alto medido y el
dibujado salen de la misma cuenta, con texto corto, largo, muy largo y con el ancho recortado—:
lo que estaba mal es que la **línea de base** de lo que sigue caía **exactamente** en su borde
inferior, así que sus mayúsculas lo pisaban **2,44 mm**, siempre lo mismo. Se cierra con
`_SEP(H) = H × 0,78`, usado al medir **y** al dibujar, en los **nueve** estilos.

**El ingreso del SGL** gana su regla —dos cifras enteras, con signo y un decimal—, cerrada por el
filtro en vivo de la casilla, la validación al confirmar y la limpieza al restaurar. **El cartel
de FEVI/SGL** dice de dónde sale cada mitad y el resultado se borra al cambiar la FEVI
(`scRender` entra a `ESPEJOS_VIVOS`). **El redondeo** era asimétrico —`Math.round` lleva el medio
hacia +∞, así que el strain negativo se redondeaba siempre hacia cero— y se corrige en un solo
lugar, `_scRed`, redondeando el valor absoluto y reponiendo el signo.

**Cobertura.** TC-1058 a TC-1063, los seis cayendo **0/6** contra `1932582`; cinco casos
adaptados —TC-1057, TC-471, TC-500, TC-502 y TC-535—, y los once cayendo **0/11** contra la base
con el archivo de casos final. **26/26 mutaciones dirigidas muertas**, con dos huecos reales
cerrados en el segundo barrido: el control del estilo clásico era demasiado débil y la escena del
traspaso de «Usar como SGL global» no caía en un medio exacto.

**Verificación.** Lotes de riesgo: **691/697 en dieciséis lotes**, con los 697 ejecutados y el md5
idéntico al abrir y al cerrar. Los seis rojos son TC-376 y TC-406, los dos de siempre; TC-551,
TC-1000 y TC-1039, los tres de sensibilidad de lote que la orden declara; y TC-490, **preexistente
y caracterizado** (1 de 3 aislado en el árbol vivo, 3 de 3 rojo contra la base). Semgrep **126/0**,
sin huérfanos nuevos, 17 de 17 bloques de JS inline parsean, celular **38 ALTA**.

**Lo declarado:** `PR9-a` (la razón que PR8 escribió para `vinfo-btn-44` era falsa, y el barrido
del celular no ve nada de lo que pinta `scRender`), `PR9-b` (el anexo del PDF sigue en color y con
su propio cuerpo: reportado, no rediseñado), `PR9-c` (la regla acepta dos decimales y redondea al
primero), `PR9-d` (el valor imposible se limpia al restaurar y no en disco), `PR9-e` (el estudio
largo de la verificación no agota el caso peor), `PR9-f` (la firma y el pie quedan en su tamaño) y
`PR9-g` (TC-490 preexistente, y el corredor de lotes que dejaba Chrome huérfanos).

**Mapa:** `docs/mapa/pr9-tabla-pdf-sgl.md` · **Fichas:** `docs/mapa/tests-fichas-1058.md` ·
**Guía manual:** `docs/GUIA_PRUEBA_PR9.md` (18 pasos) · **Corredor de lotes:**
`scripts/_lotes_pr9.sh`.

## PR8 — los cuadros, el copiado con formato, el PDF Tipo Word, el SGL y la tabla de cálculos (2026-11-24)

**Sello** `v20261124-1851` · **md5** `358a030a` · **195.994** líneas · línea base `d6f8326`.
⚠️ **Es el SEGUNDO sello**: el primero, `v20261124-1642` / `87cbbdfd` / 195.987, es el del árbol con
el que corrió el primer barrido de mutaciones; después entró el arreglo de una línea de los ítems
del EN SUMA del estilo «Tipo Word», que salían en negrita cursiva heredada del rótulo.
**Sin push.**

**Commits:** `3811262` (TAREAS 1 a 4: los cuadros, el copiado, el PDF Tipo Word, el SGL y la
tabla) · el de cobertura (TC-1051 a TC-1057, el barrido de 46 mutaciones, las dos sondas y el
corredor de lotes) · el de cierre (`CLAUDE.md`, `PENDIENTES.md`, el mapa, las fichas, la guía
manual y este registro).

⚠️ **LAS CUATRO TAREAS DE CÓDIGO SALIERON EN UN SOLO COMMIT**, y se declara: la TAREA 2.4 —el PDF
Tipo Word— consume el texto que la 2.2 reorganiza y los ítems del EN SUMA que la 2.3 define, y la
TAREA 4 lee los números que la 3 escribe, así que partirlas dejaba commits intermedios con el papel
llamando a funciones que todavía no existían. **La verificación sí es por tarea.**

**La TAREA 5 —borrar `docs/PAUSA_MEDIR-2.md`— se hizo primero y sin commit**: el archivo **no
estaba versionado**, así que se borró del disco. → **PR8-i**

**Qué hizo.**

**Los cuadros.** El interruptor del resumen de válvulas pasa a ser un **botón de icono** de 44 × 44,
sin texto, sin `id` —se alcanza por `data-cuad-rv`— y con el texto de la casilla vieja convertido en
su explicación al pasar el mouse; al tocarlo las tres cajas aparecen **en el momento** en la vista
previa, debajo de un título a todo el ancho que fuerza el corte de fila, y **no entran** al orden,
al arrastre, a la cruz ni a los quitados porque no llevan `data-cuad-id`. «Restablecer» lo apaga y
se las lleva. **El arrastre se rehizo**: se agarra desde cualquier parte del cuadro, con umbral de
6 px o espera de 220 ms, marca el destino con un contorno y al soltar los dos cuadros **se
intercambian**; el asa ⠿ queda como indicador y como la única vía táctil vertical.
**La causa del cuadro que quedaba gris**: la captura del puntero vivía en el asa y el `insertBefore`
del gesto la soltaba, así que el `pointerup` no llegaba nunca.

**El copiado y el papel.** Los dos botones copian **HTML y texto plano en el mismo copiado**, con
tres vías y el texto llano como última red. El texto de los datos arranca cada renglón en
mayúscula, omite los renglones que son un **mensaje**, le pone su unidad a la **PAP media**, junta
**THP - TDE - TRIV - área** en una línea con corte por largo, reparte el **ventrículo izquierdo en
tres grupos** y **deja de publicar el THP dos veces**. El noveno estilo de PDF se rehace: monocromo,
sin cajas, con la **ficha del paciente en pocos renglones**, el logo sólo si está cargado, los datos
numéricos **idénticos al texto copiado** y el EN SUMA con su **viñeta dibujada**.

**El SGL.** Los diecisiete segmentos arrancan en el **tramo 1, violeta y sin números**; el ciclo
termina en gris y vuelve al violeta; el guion sale **sólo** con el botón de números; un valor sin
signo es negativo y con un `+` explícito se conserva positivo; borrar el número vuelve al violeta;
con el botón apagado un segmento con número **avisa y no cambia**; y la migración manda el 0 viejo
al tramo 1.

**La tabla «Cálculos de strain».** Caja chica de consulta entre el bull's eye y los patrones, de
cuatro columnas por tres filas: promedios de 17 y de 16, por nivel, por territorio —con el reparto
de Contractilidad— y dos fórmulas (apical sparing relativo y FEVI/SGL). Cada celda exige todos sus
segmentos, dice qué le falta, borra su resultado cuando cambia un número que usó, y las dos celdas
de promedio global pueden **escribir el campo de SGL** previo aviso. **Nada de la tabla llega al
informe, al PDF ni a los copiados.**

**Qué dejó pendiente.** **PR8-a** (el punto de aviso del botón «Cuadros» no se prende por el
resumen) · **PR8-b** (el ancho pertenece a la posición) · **PR8-c** (en táctil el arrastre vertical
sigue saliendo del asa) · **PR8-d** (el corte de la línea mitral no llega a disparar) · **PR8-e**
(la celda «PAP media» del cuadro del PDF sigue sin unidad) · **PR8-f** (la viñeta en el HTML y en el
papel, no en el texto llano) · **PR8-g** (un estudio viejo todo en «Normal» ahora entra al PDF con
su bull's eye) · **PR8-h** (la altura de la tabla la fijan los botones) · **PR8-i** (el archivo
borrado) · **PR8-j** (con «Tipo Word» la vista previa muestra el resumen y el papel no).

## PR7 — la paleta propia del strain, el ingreso de datos numéricos y el PDF de los dos bull's eye (2026-11-23/24)

**Sello** `v20261123-2232` · **md5** `d6e31de8` · **195.032** líneas · línea base `f6d51f8`.
**Sin push.**

**Commits:** `a96f532` (TAREAS 1, 2 y 3: la paleta, el ingreso numérico y el PDF) · el de
cobertura (TC-1042 a TC-1050, el barrido de 36 mutaciones y el corredor de lotes) · el de cierre
(TAREA 4: el sello, `PENDIENTES.md`, `CLAUDE.md`, el mapa, las fichas y la guía manual).

⚠️ **LAS TRES TAREAS DE CÓDIGO SALIERON EN UN SOLO COMMIT**, y se declara: la TAREA 3 —el PDF—
consume el renderer con números que la TAREA 2 agrega, y el renderer es el mismo que dibuja la
pantalla, así que partirlas dejaba un commit intermedio con el papel llamando a una función de dos
argumentos que todavía no existía. **La verificación sí es por tarea.**

**Qué hizo.** La paleta del bull's eye de strain pasa a ser **propia de esta aplicación**: de
violeta a azul, **ocho tramos de cinco puntos entre −20 y +20** más un noveno estado que no es un
tramo, **SIN DATO**. Un valor en un borde cae en el tramo de **su derecha** y los extremos los pone
un **acote y no un rechazo**. La pestaña SGL gana el botón **«Ingresar datos numéricos»**
—interruptor en memoria, apagado de fábrica, con su globo—: apagado, un toque cicla los nueve
estados y borra el número; encendido, un toque abre una casilla **sin `id`** que acepta coma o
punto, el menos común y el tipográfico, con el **signo negativo por omisión** y el positivo con un
`+` explícito. El número y el color de cada segmento **se guardan con el estudio** y un estudio con
los **cinco estados viejos abre sin error y sin números inventados**. En el **PDF**, la tabla de
colores queda arriba a la derecha de cada bull's eye y el texto de cada uno va a la derecha de su
dibujo y **debajo de su tabla**, con su título, **una oración de motilidad por renglón** y el
**SGL global en renglón propio**; **«Arterias posiblemente involucradas» sigue sólo en pantalla**.
Y salen de los textos del usuario las **tres menciones** de la marca del ecógrafo que la pestaña
SGL hacía sobre su escala.

**Qué dejó pendiente.** **PR7-a** (el mapa de SGL **calculado por territorios del visor**: no se
tocó, por orden expresa, y queda con sus colores de hoy y las tres salidas posibles),
**PR7-b** (las dos disposiciones del texto del PDF que la orden describe no pueden ser ciertas a la
vez), **PR7-c** (el tramo 8 no lo usa ningún patrón de ejemplo), **PR7-d** (`C.N1` no existía),
**PR7-e** (el globo de los patrones conserva la cita de Phelan con su equipo, y es correcto),
**PR7-f** (el 0 del modelo viejo va a sin dato, con su precio declarado), **PR7-g** (el PPT quedó
con una barra y no estaba en la orden) y **PR7-h** (el interruptor no se apaga con «Nuevo
estudio»).

**Verificación.** La suite completa **no** se corrió, por orden expresa. Los **lotes de riesgo** de
SGL, contractilidad, PDF, informe, guardado de estudios y Configuración —los **665** casos
seleccionados por el patrón de su propio cuerpo— dieron **659/665**, con los 665 ejecutados, ningún
lote cortado y el md5 del árbol idéntico al abrir y al cerrar. Los seis rojos quedan caracterizados:
TC-376 y TC-406 (los de siempre), TC-551 (el intermitente de COR-f) y TC-1000, TC-1039 y TC-1050
(sensibilidad de lote, los tres pasan aislados). **Semgrep 126/0**, sin huérfanos nuevos, 17/17
bloques de JS parsean y celular **38 ALTA**, todo en su línea base exacta.

**Lo que la medición destapó y la lectura no.** `sglSyncGLS` se perdió en el reemplazo del bloque
—la pestaña tiraba su error y el bull's eye **no se dibujaba**—; `C.N1`, el respaldo de color de
los patrones, **no existe** en ese objeto; y el primer barrido dejó **tres** sobrevivientes: una
mutación **equivalente** y **dos huecos reales** —que las tres claves entren al estudio que
`guardarInforme` guarda de verdad, y que el bull's eye del papel **estampe** los números—.

---

## PR6 — mover los cuadros, el resumen de válvulas, el texto «tipo Word», el noveno estilo de PDF y los cuatro contenidos de la Evidencia (2026-11-23)

**Sello** `v20261123-2054` · **md5** `21cbbbf6` · **194.566** líneas · línea base `8618cd9`.
**Sin push.**

**Commits:** `cf6e48a` (TAREA 2, el interruptor del resumen de válvulas) · `cfd814d` (TAREA 3, el
texto «tipo Word» y los dos botones de copiar) · `33bf3fd` (TAREA 4, el noveno estilo de PDF) ·
`506f937` (TAREA 5, los cuatro contenidos de la Evidencia y la frase retirada del papel) ·
`356392e` (cobertura: TC-1035 a TC-1041) · el de cierre (TAREA 6: el sello, `PENDIENTES.md`,
`CLAUDE.md`, el mapa, las fichas y las fuentes).

**Qué hizo.** La tarjeta de Cuadros gana un **interruptor «Incluir resumen de válvulas»** —apagado
de fábrica, sólo en memoria— que reusa las tres secciones de válvula que la tanda CUADROS había
retirado del papel, y **dos botones de copiar**: uno con los datos numéricos del estudio y otro con
el informe y su EN SUMA. Esos datos los arma `cuadTexto()`, el **texto «tipo Word»**, que toma sus
valores del **índice de `cuadDefs()`** —sin una segunda derivación— y de ahí sale también el
**noveno estilo de PDF**, «Tipo Word», que reemplaza los doce cuadros por ese texto con los títulos
en negrita y subrayados. Y la Evidencia de estenosis aórtica gana **cuatro notas** con su guía, su
hoja y su folio, mientras la frase «Revisar el diámetro del tracto de salida y el trazado de las
integrales velocidad-tiempo.» **sale** del informe, del EN SUMA y del PDF.

**La TAREA 1 ya estaba hecha** —el arrastre de los cuadros existía desde CUADROS— y se paró como la
orden manda; lo que se agregó es **TC-1041**, que fija la mitad que ninguno de los cuatro casos
previos medía: que el orden nuevo llega al PDF.

**Qué dejó pendiente.** **PR6-a** (la TAREA 1 ya hecha, y el botón que la orden llama «Original de
fábrica» y dice «Restablecer»), **PR6-b** (el interruptor fuera de «Restablecer» y del punto de
aviso), **PR6-c** (el resumen repite lo que las líneas de válvula publican), **PR6-d** (lo que el
texto no publica, y la redundancia de las dos capas de exclusión), **PR6-e** (los quince campos que
entraron por completitud, y la PAP media sin unidad), **PR6-f** (la última red del portapapeles sin
cobertura automática), **PR6-g** (la ESC/EACTS 2021 ausente de la biblioteca y la ASE 2009 sin citar),
**PR6-h** (TC-161 y su denominador) y **PR6-i** (la mudanza de «Estado vigente»).

**Y cerró, por decisión de Maicol del 23/11:** **PR5-a**, **PR5-b** y **PR5-d**. **PR5-c** queda
abierta sin cambios: la graduación por Z **no se implementa**, y es una decisión tomada en contra.

---

## P10 — la escala de velocidad de un Doppler espectral (2026-11-21)

**Sello** `v20261121-2349` · **md5** `7edbbe06` · **191.470** líneas · línea base `13af3de`.
**Sin push.**

**Commits:** `cdbcbed` (bloque 1, la causa — no toca `index.html`) · `7a4c759` (bloque 2, la
lectura corregida y el chequeo de coherencia) · `5bdf125` (bloques 4 y 5, la calibración sin
prompt nativo y de dónde salió la escala) · `1dc80a5` (cobertura) · `0dfdb2d` (sello).

**Qué hizo.** `_dcmImgVelocidadEn` leía `ReferencePixelY0` (0018,6022) como una fila absoluta de
la imagen; el estándar dice que es un desplazamiento relativo a `RegionLocationMinY0` (0018,601A).
Eso metía un offset constante de `y0 · dy` cm/s en **toda** velocidad del visor —de 22,8 a 292,1
cm/s en el pendrive, mediana 110,1— y con él la Vmax, los dos gradientes y el VTI. Corregido con
`_dcmImgBaseY`, el dueño único de la fila del cero. Más: el chequeo de coherencia que avisa cuando
el cero cae fuera del recuadro, la calibración manual con cuadro propio y selector de unidad, y la
marca de procedencia de la escala en cada fila.

**Qué dejó pendiente.** **P10-b** (la calibración no se guarda con el estudio: hace falta un campo
nuevo, tres opciones con su costo), **P10-c** (la guarda de duración del trazo, corte clínico
nuevo, heredado de P8-a), **P10-d** (un trazo rechazado deja la fila vieja a la vista) y **P10-a**
(falta el `.dcm` del VINNO para confirmar el número exacto del caso).

**Línea base.** Suite **1006/1016** en 19 lotes en una sola pasada sobre el árbol sellado, con
los 1016 ejecutados, md5 idéntico y el pendrive verificado 21 veces; el lote 17 rehecho con el
archivo de casos final da **54/55**, o sea un estado real de **1009/1016** con siete rojos:
TC-182, TC-376, TC-406, TC-551, TC-706, TC-889 y TC-899, los siete declarados y ninguno nuevo.
Semgrep 126/0, sin huérfanos nuevos, celular 38 ALTA.

**Qué cerró.** **P8-a**.


## Tanda P9 — el modelo de imágenes del médico, guardar/reabrir/exportar, los duplicados y la pantalla (2026-11-22)

**Sello** `v20261121-2158` · **md5** `d6a7d8dd` · **191.068** líneas · línea base `bada886`
(cierre de la tanda EQ) · **sin push**. Cuatro commits, uno por tarea: `82a1d89`, `a081ac6`,
`7714f16`, `83c80cb`.

**Qué se hizo.** **T1** · el modelo del médico: arriba «Imágenes que van al PDF» (grilla nueva,
que ES la lista de las miniaturas del Informe) y abajo la biblioteca con todo; la ✕ de arriba sólo
saca del PDF y la de abajo elimina con cartel **propio** y se lleva lo que cuelga de la casilla; lo
que el médico pone **a mano** nace también en el PDF; el renglón cuenta fijas y cines por separado;
y la tira deja de repetir lo que ya tiene casilla, que es lo que hacía que una tabla de medidas
apareciera **tres** veces. **T2** · el defecto grave: el repoblado de la reimpresión copiaba tres
campos y tiraba `noPdf`, `_srcKey`, `videoId` y `esquema` — **un solo defecto explicaba los tres
síntomas** (4 imágenes en vez de 2, la marca que volvía, y el reenvío que duplicaba). **T3** · un
registro persistido de lo que ya entró (`ett_clnk_vistas`, sólo ids), los cineloops deduplicados por
contenido en la cola y en el disco, el cartel con las tres opciones y el texto corto. **T4** · la
galería que se caía al marcar todo (**57 repintados**, no la memoria de los videos), la tilde del
cineloop, el panel que se pone al día tras un gesto, «cable directo» y «tipo no determinado», y la
auditoría de memoria.

**Lo medido contra la línea base, que es lo que prueba el defecto grave:** envolviendo `addImage` y
contando **sólo las imágenes del caso**, el PDF de un estudio guardado emite **4 de 4** en
`bada886` y **2 de 4** hoy.

**Dos reportes NO SE REPRODUJERON y se declaran**: los cineloops que desaparecen al guardar y
reabrir (**P9-a**) y la burbuja que no aparece la primera vez (**P9-b**, cuyo caso pasa también
contra la base). Lo que sí se encontró en el primero —el camino silencioso de un cineloop que no se
pudo escribir— quedó cerrado.

**Cobertura.** TC-992 a TC-1003 nuevos (doce); once caen contra `bada886` y TC-1001 pasa en los dos
a propósito. **Ocho adaptados**, con quince condiciones invertidas: TC-234, TC-242, TC-185, TC-247,
TC-978, TC-980, TC-988 y TC-791/TC-899 (lote). El reset del runner limpia el registro de P9, el
cartel propio y la pestaña Config: cinco casos de CeiboLink lo pagaron.

**Línea base al cierre: suite 1004/1011**, los 1011 ejecutados en diecinueve lotes, en UNA sola
pasada sobre el árbol sellado, md5 idéntico antes y después, pendrive verificado veintiuna veces y
ningún lote cortado. La pasada dio 1002 con nueve rojos; **dos eran míos y son consecuencia
autorizada** —TC-985, invertido por el punto 4.3, y TC-978, que fijaba el número de cines y ese
número depende de la cola de lo adjuntado sin guardar— y su lote, el 18, se rehizo entero: 55/55.
Los siete que quedan son los cinco conocidos más TC-706 y TC-889, preexistentes y **verdes
aislados**.

**Seguridad.** Semgrep **126 WARNING / 0 ERROR** (línea base exacta), sin huérfanos nuevos, celular
**38 ALTA** (línea base exacta), 17/17 bloques de JS inline parsean, **cero** `eval`/`new Function`,
**un** `innerHTML` y es la cadena vacía, **cero** controles nuevos → cero campos guardados y las
**457** columnas quietas.

**Pendiente para Maicol:** el `git push`, y las decisiones de **P9-a** a **P9-g** —entre ellas las
cuatro propuestas de memoria de `docs/AUDITORIA_MEMORIA_P9.md`—.

---

## Tanda EQ — los equipos de CeiboLink, el panel que no se redibuja y el borrado de a varios (2026-11-21)

**Sello** `v20261121-1813` · **md5** `7b8c4739` · **190.371** líneas · línea base `77196c5`
(cierre de la PARTE 1 de P8) · **sin push**. (El `v20261121-1600`/`68ec4373` es el primer sello,
el de la pasada que se colgó en el lote 18; **EQ-i** cuenta por qué se reselló dos veces.)

**Qué se hizo.** Tres partes, cinco commits. **A** · un renglón por equipo agrupando por `aet`,
con una línea por dirección y su tipo de conexión deducido; la pregunta del «¿es el mismo equipo
con otra dirección?»; separar, unir y olvidar por dirección; el cartel de imágenes que no salía; y
el segundo cartel contando las nuevas. **B** · el sondeo que dejó de redibujar el panel, de **40
mutaciones por turno a cero**, con el apodo que ya se puede escribir y los campos de Ajustes que no
se pisan — **sin tocar la cadencia**. **C** · borrado de a varios en la bandeja y en los estudios,
con una confirmación **propia** y en una sola transacción.

**Dos premisas del reporte resultaron falsas**: el cartel no dependía de que el número aumentara
—lo bloqueaba un equipo pendiente ya avisado, lo que **ata** ese defecto al del duplicado— y «no se
puede escribir el apodo» y «la pestañada» eran **el mismo** defecto.

**El puente no se tocó y ningún punto lo necesitaba** (EQ-a): todo lo que hacía falta ya viaja en
el contrato. Lo único que podría agregar algún día es la **máscara de red**, y no se pide.

**Cobertura.** TC-985 a TC-991 nuevos, los siete cayendo 0/7 contra la base —TC-987 por sus
condiciones reales—; TC-850 (D) adaptado y más fuerte. **P8-c, P8-d y P8-f cerrados.**

**Línea base al cierre: suite 994/999**, los 999 ejecutados en diecinueve lotes, en UNA sola
pasada sobre el árbol sellado `v20261121-1813`, con el md5 idéntico antes y después, el pendrive
verificado veintiuna veces y ningún lote cortado por tiempo. Los cinco rojos son los **cinco
conocidos** —TC-182, TC-376, TC-406, TC-551 y TC-903—: **ninguno nuevo**.

**Verificación.** Semgrep 126/0, sin huérfanos nuevos, 17/17 bloques de JS inline, celular 38 ALTA,
cero `innerHTML`/`eval`/`new Function` nuevos, cero campos guardados nuevos y Excel en 457.

⚠️ **LA PASADA COMPLETA SE COLGÓ EN EL LOTE 18 Y LA CAUSA ERA NUESTRA** (**EQ-i**): TC-990 hacía
`await` sobre la promesa de `borrConfirmar`, que **sólo** un clic resuelve, así que no encontrar el
botón —porque `dlg[0]` era un cartel que dejó abierto otro caso del lote— **congelaba la suite** en
vez de dar un rojo. Cerrado en tres piezas: el overlay lleva `data-borr-conf`, la espera va acotada
a nueve segundos con Escape al vencer, y el caso gana un denominador que **nombra** el cartel
ajeno. **Verificado por mutación**: con el cartel que nunca se agrega al documento, el caso cierra
en **15 s** con `0/1` en vez de colgar. Y el corredor gana **tope por lote**
(`scripts/_lotes_eq_1419.sh`, con `LOTE_DESDE`/`LOTE_HASTA`).

**Lo declarado:** `docs/PENDIENTES.md` → **EQ-a** a **EQ-i**. El mapa, en
`docs/mapa/eq-equipos-panel-borrado.md`; la guía manual con el VINNO, en `docs/GUIA_PRUEBA_EQ.md`.

## PROMPT 7 — la burbuja del cartel terminado, el silencio, los botones, los nombres del ecógrafo, «Sin estudio» y el mensaje de medir (2026-11-21)

**OCHO commits de código, uno por tarea A a H, más éste de documentación.** `e122e31` (**A**: la
burbuja del cartel terminado, con sus dos guardas contra los «dos carteles contradictorios»;
TC-971) · `a8ad565` (**B**: el sondeo ocioso de 15 s a 4 s, con su costo medido; TC-972, TC-961
adaptado) · `5f28f35` (**C**: la ventana de silencio propia con su pestillo, que revierte por orden
del médico la regla del prompt 6; TC-973, TC-970 y TC-845 adaptados) · `9569ab7` (**D**: el aspecto
apagado por clase, el alcance, los cinco botones del cartel abierto y `_clnkTandaEnPantalla`;
TC-974, TC-961 con dos condiciones invertidas) · `c4e5aa0` (**E**: los tres alias y la frase del
SCP; TC-975) · `675aad1` (**F**: las miniaturas de «Imágenes sin estudio» y el borrado de a una;
TC-976) · `7079d9d` (**G**: el mensaje de medir una fija; TC-977) · `a05f00e` (**H**: los seis
intermitentes, estabilizados en el arnés y no en el producto) · **éste** (**I**: la documentación,
que no toca `index.html`).

Línea base: **`2a1bc79`**, el cierre de P6-j y P6-k — sello `v20261120-1207`, md5 `555ee5c0`,
**187.983** líneas, **13.597.295** bytes, los tres **verificados al abrir** con `git show`, `wc -l`,
`wc -c` y `md5`, más el sello del pie: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres
cifras**, por quincuagésima tercera vez seguida.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

Sello al cierre: **`v20261121-0308`**, md5 **`cf41995d`**, **188.426** líneas. El árbol se **reselló**
—de `v20261121-0202`— porque la primera pasada completa destapó una **regresión real de la tarea
B**: con el sondeo a cuatro segundos, la lectura de fondo se comía el mensaje del reinicio del
receptor. Declarada y cerrada en **P7-0**, con su commit `96fe58e`.

**Línea base al cierre: suite 979/985** en dieciocho lotes, los 985 ejecutados, md5 idéntico antes
y después (`cf41995d`), pendrive verificado veinte veces con sus 343 archivos y las tres
bibliotecas de la CDN en los dieciocho lotes. Seis rojos: los cinco conocidos y **TC-847**, que era
mío y pasaba aislado; adaptado y su **lote 15 rehecho entero: 55/55**, sin tocar `index.html`. El
estado real es **980/985 con los cinco conocidos**.

**Lo que dejó pendiente:** **P7-b** (el número de la burbuja se queda viejo si siguen llegando
archivos), **P7-c** (el título del cartel abierto sigue diciendo «imágenes»), **P7-d** (los filtros
heredados de «Desde imágenes guardadas», **sólo revisado y reportado** por orden expresa), **P7-e**
(la vista previa pierde el contador al volver), **P7-l** (borrar de a una no existe para un cineloop
desde la pantalla) y **P7-m** (el área táctil de los acordeones de Evidencia, que es el M5-n).
**Lo que cerró:** **P6-l**, los seis intermitentes, con su causa medida y el arreglo en el arnés.

**La decisión de fondo, declarada en P7-a:** la app ahora tiene una ventana de silencio **propia**
de veinte segundos que convive con los dos minutos del puente. Revierte una regla escrita del
prompt 6, por orden expresa del médico, y lo que **no** cambia es que el puente sigue guardando los
archivos su plazo entero.

## PROMPT 6 — la tanda, la burbuja, los formatos del buzón y los datos del ecógrafo (2026-11-20)

**OCHO commits.** `236326a` (**bloque 0**: la línea base medida en Chrome, con la causa del punto D
reproducida con el gesto del médico; no toca una línea de `index.html`) · `daffb65` (**bloque A**:
el cartel con la primera imagen, el conector falso llevado a 1.4 con su compuerta por versión;
TC-961, TC-839 adaptado) · `0f25613` (**bloque B**: la burbuja; TC-962) · `fdaa85c` (**bloques C y
D**: las cuatro clases, el nombre en criollo, la cuarentena, las repetidas y la tarjeta al día;
TC-963 y TC-964) · `3e5d1fe` (**bloques E y F**: el ruteo por formato, el reproductor partido,
`CeiboVideo.agregar`, la tarjeta de los que no se ven; TC-965 y TC-966) · `7f60e93` (**bloques G, H
e I**: las direcciones con su rótulo, la carpeta compartida, `bytes_aviso` y los nombres donde el
médico decide; TC-967 a TC-969) · `2876c5f` (**bloque J**: la regla vieja del lote; TC-970) ·
`f5e4859` (**bloque K**: la guía manual, el **sellado** y la sonda de dos motores) · **éste** (la
documentación, que no toca `index.html`).

Línea base: **`7873930`**, el cierre del prompt 5 y a la vez `origin/main` — sello
`v20261119-1634`, md5 `6ff0372e`, **186.658** líneas, **13.514.126** bytes, los tres **verificados
al abrir** con `git show`, `wc -l`, `wc -c` y `md5`, más el sello del pie: el renglón de tamaño de
`CLAUDE.md` estaba **bien en las tres cifras**, por quincuagésima segunda vez seguida.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**LOS ONCE BLOQUES DE LA ORDEN SE HICIERON, A a K.** Nada quedó sin empezar.

**LA CAUSA DEL PUNTO D ERAN DOS COSAS INDEPENDIENTES, y la hipótesis de la orden explicaba la
mitad.** Reproducido con el gesto del médico en Chrome real: `_clnkAvisadas` no se vaciaba al
descartar —el puente deriva el `id` del **contenido**, así que el mismo archivo re-enviado vuelve
con el mismo id— **y** el sondeo nunca refrescaba la tarjeta. Con la lista vaciada a mano y sin
tocar nada más el aviso volvía; con la tarjeta, no. Arreglar sólo la primera habría dejado el
segundo síntoma intacto.

**Y `dstLeer` YA FUNCIONABA, lo que cambió qué había que hacer en el bloque E:** clasifica por los
**bytes** con `_firmaArchivo`, así que un JPG ya entraba como imagen y un MP4 como video. Lo roto
eran `_clnkPrevMini` y `clnkPrevAbrir`, que llamaban a `_dcmImgLeer` **sin preguntar** — y esa
función lanza, textuales, los dos mensajes que el médico vio.

**Lo que la medición corrigió de la orden:** la frase de la cuarentena de §P8 era **inalcanzable**
contándola por lote —la cuarentena es por equipo y un lote es por equipo, así que `en_cuarentena`
de un grupo visible es siempre cero— y se cuenta sobre **todas** las tandas; «avisar siempre» en el
bloque D no podía ser vaciar la lista entera, porque esa lista es la que evita que un aviso cerrado
con la ✕ vuelva cada quince segundos; y el bloque J necesitaba **código nuevo** y no sólo
respaldos: la regla vieja de §P8 es esperar a que `lote_cierra` pase, y la app avisaba en el acto.

**Cuatro defectos propios que la medición destapó y la lectura no:** el cartel volvía solo un turno
después del cierre de la tanda; la burbuja tapaba **tres** botones a 1000 px; un cineloop DICOM
perdía su marca 🎬 cuando el icono salió sólo del formato; y una cabecera `ftyp` de 32 bytes no es
un video —`_firmaArchivo` la reconoce, pero `_videoPoster` no saca un cuadro de algo sin un solo
fotograma—.

**Cobertura: TC-961 a TC-970**, uno por bloque, los diez cayendo contra el árbol anterior de su
propio bloque. **UN caso adaptado:** TC-839 (la versión del escenario, que ahora se **lee** en vez
de escribirse) — los 26 casos de CeiboLink quedaron en verde sin tocarlos.

**La sonda de dos motores:** 32 cruces —Chrome del sistema y WebKit × 1440, 1280, 1000 y 390 px ×
los dos temas **reales** × movimiento normal y **reducido**— con **cero errores de consola y de
página** y **una sola combinación de valores**, con dos diferencias declaradas: las animaciones se
paran con movimiento reducido dejando el dibujo **visible**, y la burbuja mide 46 px en Chrome y 47
en WebKit.

**El arnés:** `scripts/_conector_falso.mjs` pasa a hablar el contrato **1.4** con una compuerta por
versión, dieciséis escenas nuevas y un **MP4 real de 1.491 bytes** generado con ffmpeg y embutido
como texto. El corredor de lotes es `scripts/_lotes_p6.sh` y la guía manual
`docs/GUIA_PRUEBA_P6.md`, en catorce pasos —QUINCE desde el cierre de P6-j—.

**El cierre de P6-j y P6-k (2026-11-20), cuatro commits.** Sello **`v20261120-1207`**, md5
**`555ee5c0`**, **187.983** líneas; línea base `ad38d37`. **P6-j**: la guarda del **disparo** del
rebote de `clnkRefrescar` gana **`document.hidden`** —una línea de código y nueve de comentario—,
así que con la pestaña del navegador tapada no sale ni un pedido: medido con
`scripts/_probe_p6_845.mjs`, de **cuatro a CERO**, con `clnkPanelALaVista()` todavía en `true` ahí
—esa función **no se tocó**—. **P6-k**: el conector falso gana **`unaSuelta4`** y el bloque D de
TC-964 deja de gastarle el aviso a TC-970; `index.html` no se toca.
**TC-845, TC-964 y TC-970 pasan 1/1 aislados** y **TC-961 a TC-970 da 10/10**. **Suite 966/978** en
dieciocho lotes, UNA pasada, md5 idéntico antes y después, con los dos arreglados en verde;
**Semgrep 126/0**, **celular 38 ALTA**, sin huérfanos nuevos y **17/17** de JS inline —las cuatro la
línea base—.
⚠️ De los doce rojos, **TC-753 tenía razón** —la pasada corrió antes de escribir la
documentación— y **SEIS son intermitentes del entorno que NO son de estos arreglos**: en un
worktree sobre `ad38d37`, con el mismo archivo de casos, fallan **6 de 6**, y corridos solos
**0/1 los seis**. Declarados en **P6-l** y **P6-m**, sin aflojar una condición.

**Qué NO se tocó, con su motivo:** once cosas en `docs/PENDIENTES.md` → **P6-a** a **P6-k**. Las
que necesitan decisión de Maicol: si con dos equipos mandando a la vez se deben ofrecer las dos
tandas (**P6-a**), si un MP4 debe entrar también a «Imágenes guardadas» (**P6-b**), y si una
dirección cuyo medio no se pudo averiguar debe decirlo (**P6-e**).

**La verificación de cierre, con la máquina sola y una medición por vez:** suite **971/978** en los
dieciocho lotes, en UNA sola pasada sobre el árbol sellado, con los 978 ejecutados, el md5 de
`index.html` idéntico antes y después (`0a1b2c03`) y el pendrive `DISK_IMG` verificado veinte veces.
**Semgrep 126 WARNING / 0 ERROR**, **celular 38 ALTA**, **sin huérfanos nuevos** y **17 de 17**
bloques de JS inline parsean — las cuatro, la línea base exacta.

⚠️ **DOS ROJOS SON MÍOS Y QUEDAN ABIERTOS, declarados y no tapados**, además de los cinco que esta
casa ya declara conocidos (TC-182, TC-376, TC-406, TC-551, TC-903): **TC-845** es un **defecto real
de esta tanda** —con la pestaña del navegador oculta salen cuatro pedidos, por el rebote de 400 ms
que el bloque D arma en cada turno; la compuerta del sondeo funciona y el temporizador sigue
apagado, así que es una ronda y no un sondeo— y **no se arregló en esta pasada**, por la regla del
prompt de informar antes de tocar código nuevo (**P6-j**, con el arreglo de una línea escrito).
**TC-970** es **sensibilidad de lote del arnés y no de la app**: pasa 3 de 3 aislado y se lo gasta
TC-964, del mismo lote, usando la escena `unaSuelta` antes (**P6-k**).

**El mapa:** `docs/mapa/p6-tanda-burbuja-formatos.md`.

## MEDIR-4a — las dos vistas alineadas, el cierre por vista, el resultado abajo, la casilla de Anahí retirada y «+ Vista» con imágenes fijas (2026-11-15)

**SEIS commits.** `23b3aab` (bloques **A y B**: la plantilla única de barra, `vistaCerrarUna`, el
prefijo libre, `_vSlotSync`, el resultado abajo y centrado, la columna de 340 px con su corte;
TC-892 a TC-894 y las dos primeras sondas) · `9ff072f` (bloque **E**: la tabla vuelve a tres
columnas; ocho casos adaptados) · `b859911` (bloque **C**: las fijas en «+ Vista», la
deduplicación, la marca y la cuarta capa del Simpson; TC-895 y su sonda) · `c7f1ed0` (el
**sellado** y el renglón de tamaño) · uno con los **dos casos que la batería destapó** (TC-257 y
TC-888) · **éste** (la documentación, que no toca `index.html`).

Línea base: **`e7a1f3e`**, el cierre del bloque 0 de MEDIR-4, cuyo `index.html` es **idéntico** al
de MEDIR-3 — sello `v20261114-2057`, md5 `6545b13e`, **182.292** líneas, **13.163.769** bytes, los
tres **verificados al abrir** con `git show`, `wc -l`, `wc -c` y `md5`, más el sello del pie: el
renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras**, por cuadragésima segunda vez
seguida.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**CUATRO bloques cerrados —A, B, E y C—, cada uno en su commit y con su verificación parcial. El
bloque D NO SE EMPEZÓ**, que es lo que la orden manda («lo primero que cae es D»): no hay una línea
de código suya en el árbol. Lo que queda por hacer, con lo que ya está listo para reusarse, está en
**M4a-f**.

**Lo que la medición corrigió de la orden y del inventario:** `_dop` y `_d2` **no** son estado por
vista sino de **módulo**, y es a propósito —la ecuación de continuidad necesita insumos de dos
planos, que con dos vistas son dos pantallas—, así que la tabla **no se partió** y se **muda** a la
columna de la vista activa, con la marca de origen por fila que ya existía (**M4a-c**); y el corte
de ancho es **1369 px y no 1368**, porque a 1368 la imagen mide 299. El bloque **B no necesitó
código propio**, declarado antes de commitear. Y el Simpson se bloquea por una **marca de la
vista** y no por el conteo de cuadros, porque **siete** casos del suite trazan Simpson sobre
fixtures de un cuadro (**M4a-d**).

**Verificación:** **suite 896/903** al cierre en diecisiete lotes, los **903 ejecutados y cero
salteados**, md5 idéntico antes y después, pendrive verificado diecinueve veces, con los **tres**
rojos de siempre —TC-376, TC-390, TC-406— más **cuatro de sensibilidad de lote, los cuatro verdes
aislados**: TC-551, TC-557, TC-562 y TC-706;
**3/3 mutaciones dirigidas muertas** sobre el árbol sellado, en un worktree y con el md5 del vivo
idéntico antes y después; **Chrome y WebKit idénticos en los dieciséis cruces** con cero errores de
consola y de página; Semgrep **126/0** (la línea base), **sin huérfanos nuevos**, celular **59 y 67
con 18 ALTA** (la línea base), **17 de 19** bloques de JS inline parseando, Excel en **457**
columnas y **cero** campos guardados nuevos.
⚠️ **LA PRIMERA PASADA DE LA BATERÍA NO SE INFORMA, Y FUE UN ERROR MÍO**: edité
`scripts/test_clinico.mjs` **mientras corría** —la trampa que este repositorio documenta y que
MEDIR-2 ya pagó— así que los lotes de antes y los de después usaron archivos distintos. Dio
894/903 y sirvió de diagnóstico: destapó **TC-257** y **TC-888**, los dos míos. La cifra que se
informa sale de la pasada **limpia**, con el archivo de casos final.

**Lo declarado:** `docs/PENDIENTES.md` → **M4a-a** a **M4a-h**. El mapa, en
`docs/mapa/medir4a-vistas-cierre.md`; las fichas, en `docs/mapa/tests-fichas-892.md`; la guía
manual, en `docs/GUIA_PRUEBA_MEDIR4A.md`.

---

## ECO-CONECTOR-5 — ver lo que espera, diálogos propios, vista previa y elegir en la galería (2026-11-13)

**DIEZ commits.** `c69ba63` (1, el conector falso con nueve escenas y la sonda de línea base; no
toca `index.html`) · `974f024` (2 a 6, las cinco tareas de código, con el **sellado**) · `e9fc1af`
(7, los diez casos, los ocho adaptados y el barrido de 56 mutaciones) · `14b3e07` (8, los siete
huecos que el barrido destapó y el **resellado**) · `2a1f29c` (9, TC-847 adaptado, las dos sondas de
medición y el **resellado definitivo**) · **éste** (10, la documentación, que no toca `index.html`).

Línea base: **`5a9f0ca`**, el cierre de ECO-CONECTOR-4, sello `v20261112-1639`, md5 `6f25d43d`,
**179.130** líneas, **verificado al abrir** con `git status`, `git log -1`, `wc -l`, `wc -c` y
`md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras** y no había ningún
archivo **rastreado** modificado —los diecinueve `??` son demos y notas preexistentes—.
**Suite de la línea base: 876/879**, los 879 ejecutados en dieciséis lotes, md5 idéntico antes y
después (`6f25d43d`), pendrive `DISK_IMG` verificado **dieciocho** veces, con los **tres** rojos de
siempre: **TC-376, TC-390, TC-406**.
⚠️ **ESO CORRIGE LA HIPÓTESIS DE LA ORDEN**, que esperaba **873/879 con seis rojos**: los tres
intermitentes que nombra —TC-182, TC-551 y TC-850— salieron **verdes**, y TC-764 no apareció.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Las cinco tareas de código, en un commit**, por la misma razón que ECO-CONECTOR-4 juntó las suyas:
las cinco tocan el MISMO modal y las MISMAS tres funciones de sumidero, así que partirlas dejaría
commits intermedios que no arrancan.

**Lo que se midió y corrigió la orden:** `navigator.deviceMemory` existe y da 32, **pero el techo
que decide si la pestaña se cae es el del montón de JavaScript** (4192 MB acá); el tope del backup
son **460 MB y no 512**; `CeiboImg` no tenía **ningún** método para quitar un slot; la galería **ya**
tenía un modo elegir —el del PPT— cuyo marcado se reusa; `clnkAccionEquipo` **ya** repintaba el
panel; y de la razón crudo→guardado hay **dos** mediciones (÷4,1 y ÷6,48) de las que se toma la
peor.

**Verificación:** **suite 884/889** al cierre en diecisiete lotes, los 889 ejecutados, md5 idéntico
antes y después, pendrive verificado diecinueve veces, con los tres rojos de siempre más los dos
intermitentes que la orden declara —los dos pasan aislados—; **56/56 mutaciones dirigidas muertas** sobre el árbol
sellado con el md5 del vivo idéntico antes y después, Semgrep **126/0** (la línea base), **sin
huérfanos nuevos**, celular **59 y 67 con 18 ALTA** (la línea base), censo del Excel y de los campos
**idéntico en los dos árboles** con su detector de que son dos, y las tres pruebas de memoria que la
orden pide.

**Lo declarado:** `docs/PENDIENTES.md` → **EC5-a** a **EC5-l**. **EC5-k** es la medición que falta
del lado del conector —por qué CeiboLink cuenta ~368 MB para 33 MB del ecógrafo—, que esta tanda no
podía hacer porque la orden prohíbe tocar `ecosmart-conector`.

## ECO-CONECTOR-4 — confirmar solo lo que entró, archivos pesados, ver antes de asignar (2026-11-12)

**CINCO commits.** `57d54e7` (1, el conector falso con el grupo mixto y las pesadas; no toca
`index.html`) · `4b7592b` (2, las cuatro decisiones de código, con el **sellado**) · `b992f8f`
(3, los diez casos, TC-861 adaptado, el barrido y las dos sondas) · `15a5a09` (4, el defecto
real que el barrido destapó, tres huecos y el **resellado**) · **éste** (5, la documentación, que
no toca `index.html`).

Línea base: **`12d27ce`**, el cierre de ECO-CONECTOR-3, sello `v20261112-1355`, md5 `e262aa4d`,
**178.520** líneas, **verificado al abrir** con `git status`, `git log -1`, `wc -l`, `wc -c` y
`md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras** y no había ningún
archivo **rastreado** modificado —los `??` son demos y notas preexistentes—.
**Suite de la línea base: 863/869**, medida en un **worktree sobre `12d27ce`**, los 869
ejecutados, md5 idéntico antes y después, pendrive `DISK_IMG` verificado **dieciocho** veces, con
los tres rojos de siempre (**TC-376, TC-390, TC-406**) más tres intermitentes (**TC-182, TC-551,
TC-850**).
⚠️ **La primera corrida de esa línea base no valió, y fue un error mío**: la lancé sobre el árbol
vivo y seguí editando `index.html`. La guarda de md5 del arnés lo dijo. Una línea base se mide
sobre un árbol **quieto**.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Qué cerró.** El médico probó ECO-CONECTOR-3 con CeiboLink **real** y encontró cuatro cosas:
1. **GRAVE** — un DICOM sin comprimir de 351,9 MB que EcoSmart **rechazó** se le confirmó igual al
   conector, que lo borró. La hipótesis de la orden era correcta **para un sumidero de los tres**:
   `dstAGuardado` y `dstABandeja` ya confirmaban bien; el roto era `dstAlActual`, el único que
   delega en `mediosImportar`, que no devolvía veredicto.
2. El tope de 192 MB pasa de **rechazo** a **pregunta**, con un tope duro de 768 MB.
3. «Sin estudio» muestra **miniaturas** y las abre en un visor; antes sólo se podía asignar o
   borrar a ciegas.
4. Los **cineloops** de un estudio guardado se ven en «Imágenes guardadas» y en «Videos».

**Qué dejó.** **TC-862 a TC-871** (diez casos nuevos, 0/10 contra la línea base **por su
denominador** y ninguno por excepción) y **TC-861 (G) adaptado con su condición invertida**.
**40/40 mutaciones dirigidas muertas**, cero sobrevivientes, md5 del árbol vivo idéntico.
El barrido destapó **un defecto real**: `_noD` no bajaba `ok` a false, así que el desmarcado de un
cineloop que no se pudo guardar no desmarcaba. **Semgrep 126/0**, sin huérfanos nuevos, Excel 381
claves y 959 campos **idénticos a la línea base**, celular **59/67 con 18 ALTA**.
**Memoria**: el archivo del médico al tamaño de verdad —1016×708 en color por 171 cuadros, 351,9
MB— convierte en **1,6 s** con un **pico de 622,5 MB**; la lista de la bandeja pesa **97 veces
menos** que los registros y el índice de la galería **193 veces menos** que los cineloops en disco.

Lo declarado, en `docs/PENDIENTES.md` → **EC4-a** a **EC4-j**, con **EC3-f CERRADO**; el mapa, en
`docs/mapa/ec4-confirmar-pesados.md`; la guía manual, en `docs/GUIA_PRUEBA_EC4.md`.

---

## ECO-CONECTOR-3 — el destino único de las imágenes (2026-11-12)

**CUATRO commits.** `4069171` (1, el conector falso aprende DICOM sin comprimir; no toca
`index.html`) · `3ec04c0` (2, las cinco tareas de código, con el **sellado**) · `5d9b0ea` (3, los
diez casos, los dos adaptados y el defecto que destaparon, con el **resellado**) · **éste** (4, la
documentación, que no toca `index.html`).
Línea base: **`bff56dc`**, el cierre de ECO-CONECTOR-2, sello `v20261112-0158`, md5 `ec482b6d`,
**177.121** líneas, **verificado al abrir** con `git status`, `git log -1`, `wc -l`, `wc -c` y
`md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras** y no había ningún
archivo **rastreado** modificado —los `??` son demos y notas preexistentes—. **Suite de la línea
base: 856/859**, los 859 ejecutados, md5 idéntico, pendrive verificado **dieciocho** veces, con los
tres rojos de siempre (**TC-376, TC-390, TC-406**): la hipótesis de la orden se reprodujo exacta.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

### Qué hizo

ECO-CONECTOR-2 dejó el aviso, adjuntar al estudio abierto, la bandeja y la regla de paciente. El
médico lo probó con CeiboLink de verdad y salieron siete huecos de uso, todos confirmados leyendo el
código. Esta tanda los cierra y unifica la lógica:

1. **Una sola pregunta de destino**, con cuatro botones, para las **dos** entradas: el aviso de
   CeiboLink y «Importar imágenes y videos» de Guardados. Un componente, cuatro salidas, tres
   sumideros, ninguno escrito dos veces. La importación desde la pestaña Imágenes de un estudio
   abierto sigue yendo directo.
2. **El aviso cuenta por tipo**, se **actualiza** en el mismo cartel con más imágenes del mismo
   envío dentro de la ventana de dos minutos, y se **posterga** también con el visor de cineloop o
   el selector de estudio abiertos.
3. **Adjuntar a un estudio guardado** existe: un selector con los mismos meses y el mismo orden que
   Guardados, con buscador por nombre o documento. No pisa ningún dato del paciente, no se lleva los
   esquemas, agrega al final y respeta el orden que `indice()` acuerda.
4. **El cineloop se guarda entero y automático** con el estudio, sin ningún botón por imagen. La
   tira «archivos del estudio» muestra lo adjuntado que todavía no está en disco, con su peso y
   marcado «sin guardar», y se reabre desde ahí.
5. **La confirmación a CeiboLink** se arregla: un estudio con **sólo** un cineloop también confirma
   —el hueco del return temprano—, y no se confirma si alguna escritura falló.
6. **La bandeja guarda el cineloop entero** y no el primer cuadro, está **visible en Guardados** en
   un bloque «Sin estudio» con su peso, y cada envío se puede **asignar** a un estudio.
7. **El DICOM sin comprimir entra**: Explicit e Implicit VR Little Endian, 8 y 16 bits, monocromo y
   color, fija y multicuadro, por el mismo camino que el comprimido.

**Nada de esto cambia el papel**: ni el informe, ni el EN SUMA, ni el PDF, ni el PPT, ni el Excel.

### Lo que la orden suponía y no era

- **El botón de guardar del visor EXISTE**: la orden decía que el médico sólo ve «guardar
  mediciones». Está en `cine-guardar` y la regla `#cine-ov.cine-min [id$="cine-guardar"]` lo oculta
  en el **modo mínimo**, que es el modo en el que el visor **siempre** abre. Queda inofensivo:
  guardar ya no depende de él. Declarado en **EC3-e**.
- **Un estudio guardado viejo SIEMPRE tiene uuid**: `_sanearIds` lo asigna de forma perezosa en el
  borde del store, por donde pasan todas las lecturas, y fuerza una escritura cuando lo hace. No
  hubo que inventar nada; el camino sin uuid queda cubierto como borde y **lo dice**.
- **`CeiboImg.leer(uuid)` devuelve el ARRAY de imágenes y no el registro**, y no trae los esquemas.
  Tres de mis casos medían sobre `0/0` por eso.
- **`_uuidValido` no exige la forma de un uuid**: pide de 8 a 64 caracteres de `[A-Za-z0-9-]`.
- **La bandeja no podía ir a `ceibomed_cine`**: `CeiboCine.recolectar` borra todo registro cuyo uuid
  no sea de un estudio vivo. Medido sobre el archivo, y es lo que decidió la decisión 7.

### Qué quedó afuera, a propósito

**Los commits 2 a 6 de la orden fueron a UNO**, por las dependencias entre las piezas: la pregunta
llama a los tres sumideros, dos de ellos comparten el lector y el escritor, la confirmación depende
de lo que escriban, la tira muestra la cola que el cineloop alimenta, y el DICOM sin comprimir entra
por el clasificador que los tres usan. Separarlas dejaba commits que no corren.

Lo demás, en `docs/PENDIENTES.md` → **EC3-a** a **EC3-j**: el MP4/MOV a un estudio guardado, el
viaje de vuelta del estudio a la bandeja (estructural, con su medición), el tope por envío, la
bandeja fuera del respaldo, el botón del visor, el tope de 192 MB, la BE, la carpeta vigilada, los
demás comprimidos y lo que no se pudo cubrir.

### Dónde está todo

`docs/mapa/ec3-destino-unico.md` (mapa **nuevo**) · `docs/mapa/tests-fichas-852.md` (las fichas de
los diez) · `docs/GUIA_PRUEBA_EC3.md` (la guía manual, **14** pasos) · `docs/PENDIENTES.md` →
**EC3-a** a **EC3-j**.

---

## ECO-CONECTOR-1 — el panel de CeiboLink reemplaza al de Orthanc (2026-11-11)

**CINCO commits.** `b756c6b` (1, retira el panel de Orthanc entero) · `1462e3f` (2, la capa de
comunicación) · `32a0fad` (3, la tarjeta de CeiboLink) · `16ea42c` (4, el conector falso y los diez
casos, con el **sellado**) · **éste** (5, la documentación, que no toca `index.html`).
Sello **`v20261111-2208`**, md5 **`60ed9c1c`**. Línea base: **`e9fb2d0`**, el cierre de PANT-37,
sello `v20261111-1450`, md5 `3f5893e7`, **verificado al abrir** con `git status`, `git log -1`,
`wc -l`, `wc -c` y `md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras**,
por trigésima cuarta vez seguida, y no había ningún archivo **rastreado** modificado —los `??` son
demos y notas preexistentes de tandas anteriores—.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

### Qué hizo

Retira el panel «Conexión por red (DICOM)» completo —que hablaba con un Orthanc que el médico
tenía que instalar y configurar a mano, y que nunca le funcionó— y pone en su lugar la tarjeta de
**CeiboLink**: el programa local que recibe las imágenes del ecógrafo por DICOM y las entrega a
EcoSmart por un canal de loopback. Orthanc sigue existiendo pero **adentro** de CeiboLink, y el
médico no lo ve.

Las nueve partes de la tarjeta: el interruptor, el estado con su luz, la vinculación de seis
dígitos, «Desvincular EcoSmart», los datos para configurar el ecógrafo, la lista de equipos con su
apodo editable y sus tres decisiones, los dos ajustes, la ayuda de las tres vías y el botón de
descarga deshabilitado. Más la capa de comunicación única y el conector falso de las pruebas.

**Nada de esto llega al papel**: no escribe un campo, no guarda nada, y no toca el informe, el
EN SUMA, el PDF, el PPT ni el Excel.

### Qué quedó afuera, a propósito

Es ECO-CONECTOR-2: el aviso de imágenes con sus tres botones, el sondeo en segundo plano, adjuntar
desde Guardados y la regla de estudio sin paciente. La carga manual de DICOM desde pendrive **no se
tocó**.

### Qué quedó declarado

**EC1-a** a **EC1-j** en `docs/PENDIENTES.md`: dos textos provisorios (dónde ve el médico el
código, y las tres vías de conexión), tres decisiones del médico (el estado que mira el token local
y no el del conector, el token que no caduca, y el ayudante que se solapa con la capa), los seis
ayudantes sin consumidor que ninguna herramienta avisa, lo que no se construyó, el alcance de lo
verificado —ni el conector real ni el ecógrafo real entraron—, el enganche de repintado sin
reemplazo, y el aviso de Semgrep que es un falso positivo.

### Casos

**844 → 849.** Seis casos de Orthanc decididos uno por uno y **ninguno borrado en silencio**:
TC-220, TC-221, TC-222, TC-230 y TC-231 **retirados** con su motivo y su sucesor escritos en el
lugar donde vivían; **TC-223 reescrito conservando su número**. Diez nuevos, **TC-832 a TC-841**.
**TC-161 adaptado.**

### Lo medido

- **Suite 845/849** en dieciséis lotes, una sola pasada sobre el árbol sellado, 849 ejecutados,
  md5 idéntico antes y después, pendrive verificado dieciocho veces. Rojos: **TC-376, TC-390 y
  TC-406** —tres de los cuatro de siempre, porque **TC-223 pasó a verde**— más **TC-753**, que
  tenía razón y se corrigió en el commit de documentación.
- **Los diez nuevos caen 0/10 contra `e9fb2d0`** y **ninguno por excepción**.
- **3/3 mutaciones muertas**, en worktree y nunca sobre el vivo.
- **Semgrep 126/0** —un aviso sobre 125, falso positivo, identificado por diff de hallazgos—,
  **sin huérfanos nuevos**, **17 bloques de JS inline y todos parsean**, **celular 59 a 360 px y 67
  a 390 con 18 ALTA en cada ancho**: la línea base exacta.
- **Excel en 457 columnas y cero campos guardados nuevos.**

### Las trampas que esta tanda pagó

1. **El script de lotes derivado de PANT-37 corría con un `cd` relativo**, y lanzado desde fuera de
   `scripts/` apuntaba a otro directorio: **0 de 844 casos ejecutados con código de salida 0**, que
   se lee igual que «todo bien». El contador del arnés lo dijo; sin él, la línea base habría sido
   un número inventado.
2. **`--ok` y `--bad` no existen como variables de CSS en esta app** (son `--green` y `--red`). Es
   la trampa que POP-B pagó con `--amber` y PANT-13 con `--card`.
3. **Siete acentos graves dentro de mis propios comentarios** en los cuerpos de los casos, más dos
   en TC-841 y tres en TC-223. Decimonovena tanda seguida.
4. **Esconder los bloques dependientes borraba el marcado estático de «Ajustes»**, y se vio **en el
   lote y no aislado**: el caso que reventaba no era el que lo causaba.
5. **Dos lápidas mías traían los literales que TC-832 vigila.** Una búsqueda sobre el archivo no
   distingue un comentario de una lectura.
6. **Los diez casos caían por `ReferenceError` contra el árbol anterior**, nueve veces el mismo, y
   eso deja las condiciones de abajo en falso sin haber medido nada.
7. **Mi propio medidor de acentos graves no los veía**: contaba los que hay entre la apertura y el
   primer cierre, y un acento de más mueve el cierre. Se cuenta sobre el trozo entero del caso.
8. **El control del conector falso aplicaba el reinicio del escenario en una rama alternativa**,
   así que un pedido con dos claves juntas ignoraba la segunda en silencio.

## PANT-37 — el «What if» de la estenosis aórtica (2026-11-11)

**SEIS commits.** `5e14dc9` (1, el inventario de solo lectura) · `04ab12b` (2, el botón, la
situación y el globo) · `762be82` (3, el panel, el cálculo, la tabla, las gráficas y el dibujo) ·
`819d077` (4, el área que se abre) · `8f05a53` (5, los siete casos nuevos, las tres adaptaciones,
el barrido de 41 mutaciones y el **resellado**) · **éste** (6, la documentación, que no toca
`index.html`).
Sello **`v20261111-1450`**, md5 **`3f5893e7`**. Línea base: **`f1412a2`**, el cierre de PANT-36, sello
`v20261111-0442`, md5 `44207a10`, **verificado al abrir** con `HEAD` = `origin/main` y con
`wc -l`, `wc -c` y `md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las cuatro
cifras**, por trigésima tercera vez seguida.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**
**Ningún commit incluyó un archivo de `docs/3d`**, verificado con `git status --short` y
`git diff --cached --name-only` antes de cada uno: las diecisiete demos del médico siguen sin
rastrear, sin tocar y sin mover. La rama `respaldo-pant32` no se tocó.

**Qué hace.** La tarjeta de **estenosis aórtica de la vista 2D** gana un botón **«What if»** con
su ⓘ, que se pinta de **azul** cuando la estenosis es **discordante** y abre un panel flotante que
simula qué pasaría si el flujo aumentara. Lo que mueve es **el dibujo 2D y su propio panel**: no
escribe un campo, no guarda nada y no toca el informe, el PDF, el PPT ni el Excel.

**Cuatro hipótesis de la orden resultaron FALSAS**, las cuatro medidas en el inventario del commit
1 y ninguna «arreglada» inventando: el dibujo 2D **no tiene aorta ni chorro aórtico anterógrado**
—sus tres chorros son de regurgitación y debajo del velo aórtico lo dibujado es la aurícula
izquierda—; **no tiene frecuencia del paciente** (`S.dur` nace en 2,6 s y nadie la escribe);
**no hay ningún panel arrastrable** en la app que sirviera de patrón; y **«siempre visible» es
cierto dentro de su tarjeta**, que sólo existe con la pastilla prendida o con veredicto protésico.

**Y una PRECISIÓN que ordenó toda la tanda:** la tarjeta que la demo aprobada refleja es el `<li>`
de la columna «Estenosis» de la **vista 2D**, no una tarjeta del formulario de Válvulas.

**Ningún corte se retipea.** La situación la decide `eaGradoCalculado()`, que ya devuelve `gVel`,
`gGrad` y `gAva`; los cortes de las gráficas y de las dos líneas de lectura salen de
`EA_BANDAS.gmedSevMin`, de la banda `moderada` de `EA_BANDAS.vmax` y de `AVA_SEVERA_MAX`.
⚠️ **El gradiente puede ser `null` estando cargado**, así que la condición va con `!== 'severa'`:
con `=== 'moderada'` una estenosis de 0,8 cm² y gradiente de 12 mmHg —el bajo flujo más claro que
hay— se leería como **concordante**.

**La simulación entra entre `v2dEstado()` y `S`, nunca dentro de `v2dEstado()`**, que alimenta
también las tarjetas y la tabla de cavidades. Y **lo que entra son razones y no valores
absolutos**, lo que da una propiedad medible: con el panel abierto y nada movido las dos razones
valen 1 y el **dibujo es idéntico al real**, verificado por el atributo `d` de sus dos trazos a
una fase fija.

**Medido con el área fija:** al duplicar el volumen sistólico el flujo se duplica **exacto**, el
gradiente se **cuadruplica** exacto y la Vmax se **duplica** exacta, con el área, el área indexada
y el DVI sin moverse. **La frecuencia no entra en el flujo** —el flujo es el de la eyección— pero
sí mueve el latido del dibujo y la línea de lectura, la única que pasa a L/min.

**La ley del área que se abre es una función PURA expuesta**, `wiAreaEn(a0, m, q0, q)`, y se
**prueba sola** con el par publicado de la guía europea de eco de estrés: área 0,79 → 1,22 cm² con
flujo 183 → 370 mL/s implica una pendiente de **0,2299** cm² por cada 100 mL/s y un área proyectada
a 250 mL/s de **0,9441 → 0,94 cm²**, que es el número que la orden pide. La misma función
reproduce el par de origen (0,79 en 183 y 1,22 en 370) y sus dos topes (0,15 y 2,50).

**El tope del volumen sistólico son VDF − 2 mL**, el margen mínimo para que el ventrículo del
dibujo no se cierre a un punto; medido con VDF 120, el deslizador topa en 118 y en 98 % en modo
FEVI, y el volumen simulado nunca pasa del VDF.

**Lo que NO hace, medido.** Cero campos guardados nuevos, Excel en **457** columnas, los cinco
controles del panel fuera de las **dos** listas del censo (prefijo `wi-` con guión medio), ningún
id terminado en `-aviso` ni en `-badge`, y el informe y el EN SUMA **idénticos** con el panel
abierto y simulando al máximo con el área que se abre encendida. Con el panel abierto, las
tarjetas, la tabla de cavidades, los ocho campos y los siete valores de `eaGradoCalculado()`,
idénticos.

**Las tres restituciones** —la ✕, «Volver a lo medido» y «Nuevo estudio»— devuelven el dibujo
real, las tres por el mismo camino (`v2dWhatIf(null)`), colgadas de `v2dCerrar`, que es el embudo
de las cuatro puertas de la vista 2D.

**Cobertura: TC-825 a TC-831**, los siete cayendo contra `f1412a2` por **74 condiciones y CERO
por excepción** — lo que costó reescribir **todos** los accesos con ayudantes con guarda y
centinelas de **forma vacía**, porque un `null` se vuelve a desreferenciar dos líneas más abajo.
Medido en un worktree con el **mismo** archivo de casos y sólo el `index.html` distinto: **10/10
en el árbol vivo y 1/10 en el anterior**, y el único que pasa en los dos es **TC-502**, que es
una adaptación de un caso viejo y no un caso de esta tanda.
⚠️ **Y ESO SE VERIFICÓ AL FINAL, CON EL ARCHIVO DE CASOS FINAL, Y TC-827 TODAVÍA CAÍA POR
EXCEPCIÓN**: un solo acceso se había quedado afuera de los ayudantes —el del deslizador de
volumen, leído pelado para sacarle su mínimo y su máximo— y contra el árbol anterior ese
deslizador no existe, así que el `TypeError` cortaba **antes de medir nada** y el caso declaraba
**cero** condiciones. **No lo encontró el censo sino la corrida contra la línea base**, que es
para lo que está. Hoy va por `NN` y por `SET`, y el caso cae por sus condiciones.
⚠️ **Y al arreglarlo, el acento grave dentro de mi propio comentario, otra vez** —la
decimoctava tanda seguida—, y con la agravante que PANT-31 dejó escrita: lo que quedaba era JS
**válido**, así que `node --check` **pasó**. Lo cazó `check_backticks.py`.
**Tres casos adaptados**: **TC-471** y **TC-500**, los dos contadores del registro de globos
(142 → **143** por `wi-aplica`), los dos con la clave exigida por nombre para que sacarla los
vuelva a poner en rojo; y **TC-502**, que salía **verde aislado y rojo en su lote** porque su
censo contaba los `[data-vinfo]` de toda la página y el globo nuevo entraba o no según si un caso
anterior había dejado abierta la vista 2D. Hoy saltea los que viven dentro de `#v2d-ov`.

**Barrido: 41/41 mutaciones dirigidas muertas** en **5,9 min**, cero sobrevivientes y cero que no aplicaran,, en un worktree y **nunca** sobre el vivo, con las
**41 anclas verificadas antes** de correr y el md5 del árbol vivo idéntico antes y después.
⚠️ **El barrido se frenaba solo y la causa eran los CHROME ZOMBIES**: iba a cuatro minutos por
mutación y creciendo, cuando una corrida aislada del mismo caso tarda **22 segundos**. Es la
trampa de `cdp.mjs` que este repo ya documenta. El arnés barre los perfiles de prueba después de
cada mutación.

⚠️ **EL CRUCE DE DOS MOTORES ENCONTRÓ UN DEFECTO REAL Y HUBO QUE RESELLAR.** A **1000 px** —y
sólo ahí— el panel nacía con su borde derecho 16 px fuera de la ventana, el acote lo corría esos
16 px hacia la izquierda y le **tapaba al dibujo 6 px de ancho por 336 de alto, 2016 px²**, que
es lo único que la orden prohíbe. Reproducible en Chrome y en WebKit y en los dos temas, con los
rectángulos medidos. El acote ahora **angosta** el panel al hueco que le queda a su derecha antes
de intentar correrlo: correrlo para que entre en la pantalla y taparle el dibujo son las dos
cosas prohibidas a la vez, y la única salida que cumple las dos es que el panel mida menos.
Todo lo que se midió después corrió sobre el árbol resellado.

**Línea base al cierre: suite 836/844**, en **dieciséis** lotes cubriendo los **844 casos
distintos** —cero duplicados—, en UNA sola pasada sobre el árbol sellado, con los **844
ejecutados**, el md5 de `index.html` idéntico antes y después (`3f5893e7`) y el pendrive
`DISK_IMG` verificado **dieciocho** veces. Los rojos son **TC-223, TC-376, TC-390 y TC-406**,
los cuatro de siempre; **TC-358, TC-551 y TC-557**, los tres intermitentes declarados; y
**TC-233**, que no está en ninguna lista y quedó caracterizado en **P37-j** —código byte por
byte idéntico al de PANT-36, pendrive montado, los diecisiete casos del pendrive verdes, 3/3
aislado, y **1 rojo de 4 en el árbol nuevo contra 0 de 4 en el anterior**, con el único rojo
corrido con la máquina cargada—. **Ningún rojo nuevo atribuible a la tanda**, y los siete
casos nuevos y los tres adaptados **en verde**.
⚠️ **Es la SEGUNDA pasada limpia.** La primera dio 838/844, pero el archivo de casos cambió
después —los tres accesos pelados de TC-827 y la tarjeta de TC-826—, y esta casa no informa un
número de una pasada hecha con un archivo anterior. **Y las dos no tienen los mismos rojos**,
que es lo que hay que mirar y no el total.
**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta; sin huérfanos nuevos; Excel **457**;
celular **59 a 360 px y 67 a 390, con 18 ALTA en cada ancho**, la línea base exacta.

**Lo declarado**, en `docs/PENDIENTES.md` → **P37-a** a **P37-j**; el mapa, en
`docs/mapa/pant37-what-if.md`; el inventario, en `docs/INVENTARIO_P37.md`; las fichas, en
`docs/mapa/tests-fichas-825.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT37.md` (**10** pasos).

---

## PANT-36 — «Asociaciones y síndromes» y los quince resúmenes de congénitas (2026-11-11)

**ONCE commits.** `b05f7f0` (1, el inventario de solo lectura) · `d9bbae8` (2, la entrada y la tabla de
los nueve síndromes) · `b34d885` (3, la tabla de las trece asociaciones) · `f099200` (4, los cinco
resúmenes más frecuentes) · `73ee519` (5, cinco más) · `b084216` (6, cuatro más) · `e450d33` (7, el
de Marfan) · `a6785d4` (8, los cuatro casos nuevos y las adaptaciones) · `f41fe2d` (9, el sello) ·
`4d7567c` (10, las tres adaptaciones que destapó la corrida completa) · **éste** (11, la
documentación).
Sello **`v20261111-0442`**, md5 **`44207a10`**. Línea base: **`f9b5812`**, el cierre de PANT-34, sello
`v20261111-0030`, md5 `2ed17cab`, **verificado al abrir** con `HEAD` = `origin/main` y con `wc -l`,
`wc -c` y `md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras**, por
trigésima segunda vez seguida.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**
**Ningún commit incluyó un archivo de `docs/3d`**, verificado con `git status --short` y
`git diff --cached --name-only` antes de cada uno: las diecisiete demos del médico siguen sin
rastrear, sin tocar y sin mover. La rama `respaldo-pant32` no se tocó.

**Qué hace.** Dos cosas, y ninguna llega al papel. **(A)** Referencias → Cardiopatía congénita gana
una **tercera entrada**, «🔗 Asociaciones y síndromes», debajo de «Anomalías coronarias», con dos
tablas: **nueve síndromes con cardiopatía** y **trece asociaciones entre cardiopatías sin
síndrome**. **(B)** La primera entrada de ese panel, `ref-congenitas`, gana **quince resúmenes por
patología** debajo de los cuatro renglones que ya tenía, que quedan intactos.

**«Pestaña» quiere decir ENTRADA, y la hipótesis de la orden es falsa en su letra.** Referencias
tiene **nueve** subpestañas (`REF_SUB_ORDEN`) y «Cardiopatía congénita» **es una de ellas**; lo que
vive debajo de «Anomalías coronarias» es otra **entrada** del mismo panel. Es el vocabulario que
PANT-25 fijó cuando metió `coronarias` dentro de `congenitas`. Medido en la TAREA 0.

**El texto no se retipea.** Las dos tablas salen de `scripts/_gen_p36tablas.py` y los quince
resúmenes de `scripts/_gen_p36resumenes.py`, donde la especificación del médico y la fuente de
cada viñeta viven **una sola vez**; de ahí salen el marcado **y** el documento de control, así que
no pueden divergir. `scripts/_probe_p36asoc.mjs` compara **celda por celda, carácter por
carácter**, el DOM contra esa especificación: **cero diferencias** en los dos rótulos, los ocho
encabezados, las 22 filas y las 101 celdas, con las 22 primeras celdas en `font-weight` 700.

**La entrada no agrega un campo ni una columna, por construcción.** Lo que entra son `div`,
`table`, `tr`, `td` y `th`: **cero** `input`, `select` y `textarea`, que es lo que el censo del
estudio recorre. Medido: **1010** campos y **457** columnas de Excel, idénticos. Y **ningún id
termina en `-aviso`** —`limpiarCampos` barre `[id$="-aviso"]` y les escribe `textContent` vacío,
que es lo que PANT-30 pagó con el botón de su aviso—: el único id nuevo de toda la tanda es
**`ref-asoc`**.

**El celular va por el patrón MEDIDO de PANT-25 en `ref-tumores`**: un envoltorio
`overflow-x:auto` con la tabla en `min-width` (900 y 700 px). Medido a 390 px con la subpestaña
activa: los envoltorios desplazan **572** y **372** px **dentro de sí mismos** y el documento
**0**. A 768 px, **194** y 0; a 1000 px, **122** y 0; a 1280 y 1440 px, ninguna lo necesita.

⚠️ **LA PRIMERA CORRIDA DE ESA SONDA MIDIÓ SOBRE UN DENOMINADOR VACÍO.** Referencias muestra **un**
panel a la vez y el arnés abría la pestaña pero no la **subpestaña**, así que la entrada no tenía
geometría y el desplazamiento del envoltorio daba **0 en los cinco anchos** — que se lee igual que
«no desborda». Hoy la sonda llama a `refSubTab('congenitas')` en cada medición.

**El molde de los resúmenes es el MEDIDO**, no uno inventado: título de 12 px en 700 y `--accent2`
con 6 px de margen abajo, cuerpo de 12 px con interlineado 1,8 y viñetas `• <b>Rótulo:</b> texto`,
**sin línea de fuente** —que es el estilo del sector, declarado en `P29-a · 2`—. **El techo es 849
caracteres y 7 viñetas**, el del resumen más largo de `ref-miocard` (la amiloidosis).
⚠️ **CINCO resúmenes se escribieron pasados del techo y se acortaron SIN perder un solo número
medido**: Marfan 1.124, TGA 955, CoAo 907, CVPA 904 y Eisenmenger 890. Lo que salió fueron
palabras; las cifras quedaron todas. El más largo hoy es Marfan con **848** de 849.

**Las fuentes, leídas EN IMAGEN a 200 ppp o más.** Catorce resúmenes salen de la **ACC/AHA 2025**
(hojas 35, 40, 43, 45, 47, 52, 53, 54, 55, 57, 60, 69, 77, 78, 84, 88 y 94; folios e149 a e208) y
**uno solo** —Marfan/EHAT— de la **ESC 2020 inglesa** (hojas 43 y 44, folios 605 y 606).
⚠️ **Y LA IMAGEN CAMBIÓ UN NÚMERO**: el texto extraído de la ESC devuelve **«(2030%)»** donde la
hoja imprime **«(20–30%)»** — el guion del rango se pierde en la extracción. Es exactamente la
razón por la que la orden exige leer los números en imagen.

**A/B del papel contra `f9b5812`, con el PDF y el PPT generados de verdad: 121 escenas, 148.572
claves y 55.297 celdas de Excel, con CERO diferencias de superficie firmada Y de pantalla.** Su
cero de pantalla es un **control negativo declarado**: ese arnés no abre Referencias, ni su
subpestaña de congénitas, ni la entrada nueva, ni la ficha de congénitas. Lo que prueba la tanda
son `_probe_p36asoc.mjs`, `_probe_p36res.mjs`, `_probe_p36fichas.mjs`, `_probe_p36dos.mjs` y
TC-821 a TC-824.
⚠️ **Y LA PRIMERA CORRIDA DE ESE A/B SE PERDIÓ POR UN DESCUIDO PROPIO**: el arnés portado traía
el camino de salida de PANT-33 **escrito a mano** en su valor por omisión, así que los dos lados
escribían en una carpeta que ya no existe y reventaban con `ENOENT` **después** de medir las 121
escenas. Se volvió a correr pasándole `--out`.

**42/42 MUTACIONES DIRIGIDAS MUERTAS** en **1,5 min**, en un worktree y **nunca** sobre el vivo,
con el md5 del árbol vivo **idéntico** antes y después y las **42 anclas verificadas con
`--anclas` ANTES** de correr. Cada mutación declara su caso: TC-821 **7**, TC-822 **21**,
TC-823 **12**, TC-824 **2**. **Ninguna sobrevivió al primer barrido.**
⚠️ **Dos anclas no aplicaban en la primera verificación y las dos eran mías**: la línea del cuerpo
de un resumen es **idéntica en los quince** —es el molde—, así que sola aparece veintiuna veces;
hoy el ancla lleva su título adelante. Y los comentarios del barrido se escribieron con `/* */`,
que **en un archivo de Python no es un comentario**: es la misma trampa que PANT-20 pagó, y la
cazó el `SyntaxError` de la primera corrida de `--anclas`.

**NINGUNA OTRA FICHA DE REFERENCIAS SE MOVIÓ, y está medido carácter por carácter contra
`f9b5812`** con `scripts/_probe_p36fichas.mjs`, que abre **las cuarenta y una entradas** con su
subpestaña activa —sin eso, `evRefPintar` no pinta las de los paneles que no se abren y la
comparación se haría sobre texto vacío—: las entradas pasan de **40 a 41**, la nueva es
`ref-asoc`, **ninguna se perdió**, y **39 de las 40 son idénticas carácter por carácter**. La
única que cambia es `ref-congenitas`, de **287 a 11.878** caracteres, que es justo la que la parte
B amplía. **El clon del globo ⓘ `otr-rac` sigue en 478 caracteres y su texto es idéntico**, porque
lo nuevo vive en una entrada **hermana**. Ninguna entrada quedó con denominador vacío.

**CHROME Y WEBKIT COINCIDEN EN LOS VEINTE CRUCES** (dos motores × 1440, 1280, 1000, 768 y 390 px
× dos temas **reales**, puestos por `ett_theme` + `loadTheme()` y con el tema devuelto por la
sonda: **diez «día» y diez «noche»**, nunca el mismo dos veces), con **UNA sola combinación de
valores**: el panel con sus tres entradas en el orden
`ref-congenitas, ref-coronarias, ref-asoc`, la entrada abierta con **dos** tablas de **10 y 14**
filas y **5 y 3** columnas, sus **dos** envoltorios desplazando **572/372** px a 390, **194/0** a
768, **122/0** a 1000 y **0/0** a 1280 y 1440, **cero** celdas en negro, **cero** controles,
**cero** cursivas, la ficha de congénitas con sus **31** hijos y sus **15** resúmenes con un
máximo de **848** caracteres y **7** viñetas, **cero** fuera del molde, **cero** invisibles,
**cero** textos recortados, **cero** desplazamiento horizontal de la página y **CERO errores de
consola y de página en los dos motores**.
**UNA SOLA FIRMA DE VALORES EN LOS VEINTE**, contada sobre veinte magnitudes a la vez, con el
tema pedido igual al puesto en los veinte y el desplazamiento idéntico motor contra motor en cada
ancho.
⚠️ **LA ÚNICA DIFERENCIA ENTRE MOTORES ERA DE SERIALIZACIÓN, Y LA PRIMERA CORRIDA LA LEYÓ COMO UNA
DIFERENCIA DE LA APP**: el mismo interlineado de 1,8 sobre 12 px se computa **«21.6px» en Chrome
y «21.599998px» en WebKit**, así que una comparación de **cadena** daba los quince resúmenes
«fuera del molde» en WebKit y ninguno en Chrome. Se midió antes de creerle: los dos motores dan
el mismo número. Hoy la sonda compara el **número** con tolerancia.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

**Cobertura: TC-821 a TC-824**, los cuatro cayendo contra `f9b5812` por **31 condiciones y
NINGUNA por excepción**, con **CINCO** casos adaptados, cada uno con su motivo escrito al lado:
**TC-502** (A2, A4 y B1), **TC-509** (F3), **TC-761** (A3 y A5), **TC-763** (C0) y **TC-817**
(F1 y F2).
⚠️ **LOS TRES ÚLTIMOS LOS DESTAPÓ LA CORRIDA COMPLETA, NO EL CENSO.** Cuentan las mismas entradas
de Referencias con otros nombres de variable, así que el censo que hice buscando `REF_SUBTAB` y
`_refIndiceArmar` no los encontró: los encontró la suite entera, con ocho rojos de los que tres
eran míos. Es el modo de falla que este archivo ya documenta una decena de veces. De paso, **dos
de ellos traían el rótulo desactualizado desde PANT-28** —decían «CUARENTA Y TRES» y «CUARENTA Y
UNA» mientras la condición ya exigía 40 y 38—, y se corrigió también el rótulo.
**Los cinco adaptados caen 0/5 contra `f9b5812`** con el mismo archivo de casos y sólo el
`index.html` distinto, que es lo que confirma que siguen discriminando.
⚠️ **LA PRIMERA VERSIÓN DE TC-822 CAÍA POR EXCEPCIÓN Y NO POR SUS CONDICIONES**: contra el árbol
anterior la entrada no existe, y un acceso pelado —`filas(0)[0].querySelectorAll(...)`— tira
`TypeError` **antes** de medir nada. Un caso que revienta no prueba que discrimine. Hoy todo
acceso va por un ayudante con guarda y el caso cae por **doce** condiciones.
⚠️ **Y LA LISTA DE CASOS SE CONTÓ CON EL PATRÓN COMPLETO DEL ID**: la suite tiene **822** casos
`TC-<número>` **más quince `TC-GR-nn`**, o sea **837** distintos. Contar sólo los numéricos
—que es lo que un `TC-\\d+` hace— deja **quince casos sin ejecutar** y el total parece cerrar.

**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **Celular: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base
exacta, medida con la máquina sola. **17 de 19 bloques de JS inline parsean**, idéntico a la línea
base. **Excel 457** y **1010 campos**, los dos idénticos.

**Línea base al cierre: suite 830/837**, en **DIECISÉIS** lotes cubriendo los **837 casos
distintos** —contados nombre por nombre con el patrón **completo** del id, **cero duplicados**—,
en UNA sola pasada sobre el árbol sellado, con los **837 ejecutados**, el md5 de `index.html`
**idéntico** antes y después (`44207a10`) y el pendrive `DISK_IMG` verificado **dieciocho** veces:
al abrir, en cada uno de los dieciséis lotes y al cerrar. Los rojos son **TC-223, TC-376, TC-390 y
TC-406**, los cuatro de siempre, más **TC-358, TC-551 y TC-557**, los tres intermitentes que la
orden declara. **Ningún rojo nuevo.**
⚠️ **Y LA PRIMERA PASADA DIO 829/837 CON TRES ROJOS MÁS, LOS TRES MÍOS**: TC-761, TC-763 y
TC-817. Están adaptados y la cifra de arriba sale de la pasada **LIMPIA**, con el archivo de casos
final: una tanda no puede informar un número de una pasada hecha con un archivo de casos
anterior.
⚠️ **LOS TRES INTERMITENTES SE CARACTERIZARON COMO MANDA ESTA CASA, Y LOS TRES PASAN SOLOS**:
corrido **cada uno por su cuenta**, TC-358, TC-551 y TC-557 dan **1/1**; corridos **los tres
juntos**, tres veces, dan **2/3, 3/3 y 3/3**. O sea que son sensibles al lote y no a esta tanda,
que es exactamente lo que su propia declaración describe.

**Lo declarado, en `P36-a` a `P36-e`**; el mapa, en
`docs/mapa/pant36-asociaciones-resumenes.md`; el inventario, en `docs/INVENTARIO_P36.md`; la
trazabilidad de las **96** viñetas, en `docs/CONTROL_CONGENITAS_P36.md` (**62** leídas en imagen y 34 en texto); las
fichas, en `docs/mapa/tests-fichas-821.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT36.md`
(**10** pasos).

## PANT-34 — las nueve vistas de angiografía con su rótulo, el selector de arteria y el esquema de anomalías coronarias (2026-11-11)

**Commits:** `b6ebf0a` (1, el inventario de solo lectura) · `7ec5bf4` (2, las nueve vistas, el
título fijo y el rótulo) · `08dd6db` (3, el selector de arteria) · `ebd5b4b` (4, el esquema de
Referencias) · `11557e4` (5, la medición de la captura) · `d7439ac` (6, ocho casos nuevos, tres
adaptados y el barrido) · `f9b6a44` (7a, el sello) · **éste** (7b, la documentación).
Sello **`v20261111-0030`**, md5 **`2ed17cab`**. Línea base: **`31399ad`**, el cierre de PANT-33, sello
`v20261110-2022`, md5 `b3259e74`, **verificado al abrir** con `HEAD` = `origin/main` y con
`wc -l`, `wc -c` y `md5`: el renglón de tamaño de `CLAUDE.md` estaba **bien en las tres cifras**,
por trigésima primera vez seguida.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**
**Ningún commit incluyó un archivo de `docs/3d`**, verificado con `git status --short` y
`git diff --cached --name-only` antes de cada uno: las diecisiete demos del médico siguen sin
rastrear, sin tocar y sin mover.

**Qué hace.** Tres cosas, y ninguna llega al papel: la lista de vistas de angiografía del 3D de
Contractilidad pasa de **seis a nueve**, el botón deja de cambiar de título y la vista elegida se
dice con un **rótulo dentro del cuadro**; la primera fila del panel gana un segundo desplegable,
**«Arteria»**, que dibuja sólo la izquierda o sólo la derecha; y en Referencias la ficha de
anomalías coronarias deja de ser cuatro viñetas y pasa a ser **un texto corrido con casillas
dentro de las frases** que dibujan un esquema al costado.

**Las nueve vistas, con el giro interno.** `LV3D_CORO_VISTAS` pasa a ser el **dueño único del
nombre**: de esa tabla salen el texto de los nueve botones y el rótulo del cuadro, así que la
lista y el dibujo no pueden nombrar la misma vista de dos formas —lo fija TC-813 (A4)—. Tres
vistas son nuevas —AP caudal, Lateral y OAD recta— y **cinco de las seis viejas cambiaron de
ángulo** a pedido del médico. **La convención resultó suficiente y no hubo que adaptar nada**: el
vector de cámara es `d = [sin(a)·cos(b), sin(b), cos(a)·cos(b)]`, así que «de frente» es `a:0`,
«lateral izquierda de 90°» es `a:90` —base válida, sin degenerar— y «sin angulación» es `b:0`.
**Ni un grado se escribe en pantalla.**

**El título del botón ya no cambia** —hasta PANT-33 pasaba a decir «Vista: OAD caudal»— y lo que
dice cuál está puesta son la **tilde** de la lista y el **rótulo** del cuadro, en el rincón
**derecho** de abajo, a la misma altura que la brújula y del lado opuesto. Medido antes de
escribirlo: ese rincón tenía **cero** píxeles con tinta contra los 904 del de la brújula. El
rótulo va después del bucle de polígonos, **no entra en `polis`** y no cambia un solo movimiento
del 3D; lleva **halo** para leerse en los dos temas y en modo angiografía —413 píxeles de tinta en
el claro, 410 en el oscuro y 213 que no son el fondo en angiografía—.

**El selector de arteria lee el dueño que la dominancia YA resolvió.** El criterio es el campo `g`
de cada definición: la derecha es `g === 'CD'` y la izquierda es todo lo demás. Con una segunda
lista de reparto, el día que la dominancia mueva una rama el selector y el dibujo dirían cosas
distintas. **Se filtra la definición y no el dibujo**, que es lo que hace que lo que no se dibuja
desaparezca completo —el trazo, su letra y su tramo gris—. Medido en las nueve combinaciones de
dominancia por lado: con dominancia derecha 20 / 12 / 8 arterias y `CD,Cx,D,DA,DP,MO,PL` /
`Cx,D,DA,MO` / `CD,DP,PL`; codominante 19 / 13 / 6, con la PL del lado izquierdo; izquierda
19 / 17 / 2. Los segmentos dibujados caen de **1.298 a 748 y a 550**.

**Los dos desplegables en la misma fila, con `flex:1 1 0` y no con una base en píxeles.** La
columna mide **150 px** a 1440 y a 1000, así que con una base de 96 px los dos botones se irían a
líneas distintas justo en el ancho de escritorio, que es donde la orden los quiere juntos.
Medido en cinco anchos: 73 / 73 / 73 / 336 / 147 px, los dos de 44 px de alto, cero texto
recortado y cero desplazamiento horizontal. **El panel sigue teniendo TRES filas.**

⚠️ **DOS HIPÓTESIS DE LA ORDEN RESULTARON FALSAS, y las dos cambiaron el diseño de la parte B.**
La primera: **el globo ⓘ `otr-rac` clona los dos primeros hijos de la ficha**, los que no llevan
`data-ref-solo`, así que reemplazar «el contenido actual» la habría cambiado — y la orden manda
dejarla idéntica carácter por carácter. Lo que se reemplazó es el **cuerpo propio**, los hijos 3 y
4 de PANT-29, y el esquema entra con la misma marca: el clon sigue dando **478 = 478** caracteres.
La segunda: **`position:sticky` no puede funcionar ahí**, porque la `.card` que envuelve la ficha
es `overflow:hidden` en los dos ejes y se vuelve el antecesor de desplazamiento más cercano. El
cuadro va estático al costado. Las dos quedan en **P34-a** y **P34-b**.

**El esquema, por construcción y no por cuidado.** Los textos son los que el médico aprobó y se
**generaron** desde la especificación con un script, no se retipearon. El motor dibuja con
`createElementNS` y **no con `innerHTML`** —así no entra un `innerHTML` nuevo al archivo— con
splines Catmull-Rom convertidas a Bézier que pasan por los puntos dados. **Las dieciocho casillas
van SIN `id`**, y eso es lo que las deja fuera de los tres mecanismos del censo: `limpiarCampos`
recorre `input[id]` y les escribe el `checked` guardado, así que una casilla con `id` se
destildaría sola en «Nuevo estudio» **dejando el dibujo puesto sin su casilla**. El cuadro se
oculta **con una clase** y no con `hidden`, que es la lección de PANT-30.

⚠️ **EL COLOR VA POR UNA REGLA DE CSS Y NO COMO `var()` EN UN ATRIBUTO**, que es la trampa que
POP-B pagó con `--amber` y PANT-13 con `--card`: ahí es inválido en tiempo de cómputo y cae en el
negro heredado. Por una regla sí resuelve **y además sigue al tema solo**. Medido en los cinco
esquemas y en los dos temas: **cero** trazos y **cero** rellenos en negro, con **dos paletas
distintas**, **cero** rótulos fuera del lienzo de 400 × 360 y **cero** rótulos encimados.

**La parte D es sólo medición, y el comportamiento de la captura no se tocó.** Medido sobre el PNG
de verdad: el rótulo **sale** en la captura —641 píxeles de tinta con una vista y cero sin ella—,
la captura **respeta** el selector —tres PNG distintos, y volver a «Todas» devuelve el mismo
hash—, no tapa nada —la banda del pie da 3.930 idénticos en las seis escenas— y es legible —paleta
fija blanca, escala 2—. No es un defecto: queda declarado en **P34-d**.

**Cobertura.** **TC-813 a TC-820**, los ocho cayendo **0/8** contra `31399ad` por **64
condiciones y NINGUNA por excepción** —los accesores llevan guarda a propósito, porque contra el
árbol anterior no existen ni las tres vistas nuevas, ni el selector, ni el motor del esquema—.
**CUATRO casos adaptados**: TC-779 —(B2) y (B3) cambian de sujeto, y lo que ese caso sigue
vigilando, los dos primeros hijos y el globo, queda intacto—; TC-783 —seis a NUEVE vistas y siete
a OCHO botones—; TC-784, con su **(B2) INVERTIDA**; y **TC-780**, que la corrida completa destapó y
el censo no: fijaba las cinco cifras de las viñetas de PANT-29 contra su fila de control, y dos de
ellas ya no se publican —el «hasta el 1 %» y los «35 años»— porque el texto aprobado dice **0,7 %**
y **menores de 40 años**, que tienen su propia fila verificada en PANT-28 (C2 y C9). Su lista pasó
de cinco a **diez** cifras trazadas y su testigo negativo, al intervalo de confianza de esa misma
fila, que la app no publica.

**44/44 MUTACIONES DIRIGIDAS MUERTAS**, en worktree y **nunca** sobre el vivo, con el md5 del vivo
idéntico antes y después y las 44 anclas verificadas **antes** de correr.
⚠️ **Tardó 57,5 min, por encima del tope de 30 que la orden fija, y el motivo está medido**: son
**44** anclas en vez de las ~30 pedidas, varias declaran dos o tres casos, y los casos nuevos
crecieron al cerrar los cuatro sobrevivientes. El primer barrido —43 anclas— tardó 15,7 min.
⚠️ **LOS CUATRO SOBREVIVIENTES ERAN DE MI LADO, NO DE LA APP**: el rótulo sin restituir el
contexto, que **nada** veía porque el ciclo de prender y apagar de TC-783 no elige vista; el rótulo
de la aorta al centro, **equivalente** para la condición de solapes porque ahí tampoco se encima
con los senos; el tema claro perdiendo **una** de sus nueve variables, que «las dos listas son
distintas» no podía ver; y el pie con `display:none`, que `textContent` no distingue — el agujero
que TC-779 ya documenta. Y una **quinta** mutación se agregó después: el oyente de las casillas sin
cablear, porque las condiciones llamaban al dibujo a mano y no lo ejercitaban.
⚠️ **Y LA RESTITUCIÓN DEL CONTEXTO NO SE PUEDE MEDIR POR IDEMPOTENCIA**, que fue el primer intento
y la mutación también lo sobrevivió: **la fuga es estable**. Una vez que el `textAlign` queda
puesto, todos los cuadros dibujan la brújula igual de corrida, así que dos repintados seguidos dan
el mismo píxel. Lo que discrimina es el **estado del contexto después de pintar**.

**A/B contra `31399ad`, con el PDF y el PPT generados de verdad en las 121 escenas: CERO
diferencias de superficie firmada Y de pantalla**, sobre **148.572 claves** y **55.297 celdas de
Excel**, con **Excel 457** en los dos árboles y el juego de claves de campos **idéntico en las
121**. Su cero de pantalla es un **control negativo declarado**.
**Con «Coronarias» apagado el 3D es IDÉNTICO a HEAD píxel a píxel** (`1c7500fc`), y con
«Coronarias» prendido sin tocar vista ni selector **también** (`16dedac`).
**Chrome y WebKit coinciden en los VEINTE cruces**, con una sola combinación de valores. La única
diferencia entre motores es de **métrica de fuente**: la zona táctil de la casilla del **título**
mide **24,00 px en Chrome y 23,31 en WebKit** —0,69 px corta—, con las de las frases en 25,00 y
24,31. Declarado en **P34-b**.
**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **Celular 59
hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta. **17 bloques de
JS inline parsean.**
⚠️ **UN HALLAZGO DE MÉTODO QUE ALCANZA A LAS TANDAS ANTERIORES: el tema de esta app no es
`prefers-color-scheme`**, sino la clase `light-mode` que `loadTheme()` pone leyendo
`localStorage.ett_theme`. Dos sondas de esta tanda midieron **dos veces el tema oscuro** antes de
que lo cazara, y **los cruces de «dos temas» de las sondas de dos motores de PANT-30 a PANT-33
tienen el mismo defecto**. La sonda nueva siembra la clave, llama a `loadTheme()` y devuelve qué
tema quedó puesto.
⚠️ **Y UNA COSA QUE HICE MAL**: la primera medición del celular corrió **en paralelo** con los dos
motores, que es la lección (7) de la orden. Dio la misma cifra, pero la que se informa es la de la
corrida limpia.

**Línea base al cierre: suite 827/833**, en **DIECISÉIS** lotes cubriendo los **833 casos
distintos** —contados nombre por nombre, **cero duplicados**—, en UNA sola pasada sobre el árbol
sellado, con los **833 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`2ed17cab`) y el pendrive `DISK_IMG` verificado **dieciocho** veces: al abrir, en cada uno de los
dieciséis lotes y al cerrar. Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de
siempre, más **TC-358 y TC-557**, los dos intermitentes declarados, que pasan **3 de 3 corridos
aislados** —y corridos de a dos fallan 2 de 3, que es exactamente la sensibilidad que su propia
declaración describe—. **Ningún rojo nuevo.**
⚠️ **Y LA PRIMERA PASADA DIO 824/833 CON TRES ROJOS MÁS, Y DOS DE ELLOS ERAN MÍOS**: TC-551 —el
tercer intermitente declarado, que en la pasada limpia salió verde—, **TC-753** —que tenía razón:
`CLAUDE.md` seguía publicando el sello de PANT-33 mientras el pie ya traía el nuevo— y **TC-780**,
la adaptación que el censo no vio y la corrida completa sí. Los dos están corregidos y la cifra de
arriba sale de la pasada **LIMPIA**, con el archivo de casos final: una tanda no puede informar un
número de una pasada hecha con un archivo de casos anterior.

**Dónde está todo:** `docs/mapa/pant34-vistas-selector-esquema.md` (**mapa NUEVO**, 16,6 KB),
`docs/INVENTARIO_P34.md` (el inventario de la TAREA 0 y la tabla de la captura),
`docs/mapa/tests-fichas-813.md` (**archivo propio**, 13,3 KB), **tres mapas con un puntero cada
uno** —medidos ANTES de escribirlo: `pant29-coronarias-3d.md` 16,9 KB,
`referencias-subpestanas.md` 32,1 y `tests-punteros-tandas.md` 18,7—,
`docs/GUIA_PRUEBA_PANT34.md` (la guía manual en **12** pasos) y `docs/PENDIENTES.md` →
**P34-a** a **P34-e**.
**Ningún commit incluyó un archivo de `docs/3d`**, verificado commit por commit.

---

## PANT-33 — el editor sobre la hoja, los dos documentos en blanco y el encabezado (2026-11-10)

**Commits:** `ed13682` (1, el inventario de solo lectura) · `257c8de` (2, el encabezado: el
nombre desde el centro de trabajo y el logo a la derecha) · `114a4b4` (3, Configuración mínima,
con el código de lo que sale SACADO) · `528d289` (4, el editor SOBRE LA HOJA) · `e936a22` (5, los
dos documentos en blanco) · `f3c6f4f` (6, seis casos nuevos, cuatro adaptados, dos retirados y el
barrido de 41 mutaciones) · `fd4b89e` (7a, el sello) · **éste** (7b, la documentación). **OCHO**
commits, contados con `git log 6cccf59..HEAD` al cerrar, y el commit que escribe este número entra
en la cuenta.
Sello **`v20261110-2022`**, md5 **`b3259e74`**. Línea base: **`6cccf59`**, el cierre de PANT-32,
sello `v20261110-1736`, md5 `4979b4ff`, verificado al abrir con `HEAD` = `origin/main`.
⚠️ **Los hashes de los commits de PANT-32 que `CLAUDE.md` citaba eran los de ANTES del rebase**:
esa tanda se reescribió antes del push para sacar 17 demos de `docs/3d`, así que los de su
sección no existen en `origin/main`. Se corrigieron en el commit de documentación de esta tanda.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Qué hace.** El médico probó PANT-32 en la app y pidió otra cosa: Configuración → Documentos
queda **mínima** —el interruptor y la lista— y se edita **DIRECTO SOBRE LA HOJA**, a pantalla
completa, sin panel al costado ni cajones por sección. Hay **seis** documentos fijos: los cuatro
incluidos y dos **en blanco**. Y el encabezado toma el **centro de trabajo** del médico, con el
logo **a la derecha**.

**El encabezado, con las dos hipótesis confirmadas.** `docDatos()` resolvía la institución por
`sv('med-centro')` → `centro_nombre_activo` → `'CeiboMed'`, y **ninguno de los tres es el centro
de trabajo**, que vive en `ett_centro_principal`. Medido con GREMEDA cargado: devolvía
**«CeiboMed»** con el modo institucional apagado —otra institución, que es peor que la raya— y
cadena vacía con el modo encendido, que es de donde salía la raya. Hoy delega en
`hdrCentroNombre()`, el dueño único que pinta el botón 🏥 de la cabecera. Sin dato va una **línea
gris** que **no se imprime**, por `::before` sobre el elemento vacío. El logo vuelve a
**x 178 mm** y el círculo a **189** de una hoja de 210 —medido antes en **x 21**—, y en pantalla
lo que lo mueve es el **orden del DOM** sobre la misma grilla `18mm 1fr 18mm`.

**El editor es la MISMA hoja del Informe, en el mismo overlay, con dos modos** (`_docModo`). Con
un editor paralelo hay dos maquetas y el día que un bloque cambie de aspecto el editor muestra una
cosa y el papel otra. **El cuerpo es UNA sola zona editable** —es lo que hace posible borrar todo
y rehacerlo de cero— y las partes fijas se ven en su lugar sin poder tocarse: medido, **cero**
partes fijas editables y **dos** editables en total. **El modelo que se guarda tiene la MISMA
forma que en PANT-32**, así que el almacén, su validador, la derivación del original y la regla de
oro siguen siendo los mismos: el único camino nuevo es la conversión modelo ⇄ un solo texto.

⚠️ **Y ESA CONVERSIÓN TIENE QUE DEVOLVER LA MISMA FORMA, no sólo la misma tinta**, porque
`docmodIgualAlOriginal` compara los cuerpos: con el cuerpo en una «pregunta» en vez de seis, abrir
un incluido y guardarlo sin cambiar nada lo dejaría marcado como editado para siempre. Lo destapó
el barrido de mutaciones y lo fija TC-810.

**La convención `## ` es NUEVA, contra lo que la orden suponía.** Medido en la TAREA 0:
`docmodTextoABloques('## Titulo\nCuerpo.')` devolvía **un solo bloque `p`**.

**Los dos documentos en blanco son dos claves FIJAS** (`DOCMOD_BLANCOS`) y no dos «propios»: la
lista y el menú tienen **seis** filas siempre. Son vírgenes —encabezado, fecha, cuerpo y, si se
pide, firma— y **la firma nunca queda sola**: el último bloque del cuerpo viaja con ella en el
grupo `firmas`, que es el que `altoGrupo` mide antes de abrirlo. Medido en **trece** largos
distintos.

**A5 · el almacén de PANT-32 se conserva.** `DOCMOD_VER` **no se subió** y la raíz `blanco` es
**opcional**: exigirla habría descartado el almacén entero, o sea lo que el médico ya editó de los
cuatro incluidos. Los documentos propios que hubiera en disco **no se listan y no se borran**; en
el árbol real había cero.

**Cobertura.** **TC-807 a TC-812**, los seis cayendo contra `6cccf59` —TC-807 por **catorce**
condiciones y sin una excepción—, con **TC-801, TC-802, TC-803 y TC-804 adaptados** y **TC-805 y
TC-806 retirados** con su motivo en el lugar donde vivían. **41/41 mutaciones dirigidas muertas**
en 1,9 min, en una copia del árbol y nunca sobre el vivo. El primer barrido dejó **cuatro**
sobrevivientes: dos **huecos reales** —el nombre corregido que no llegaba al papel, y la forma del
modelo—, uno que sobrevivía por la **escena** y uno por cómo estaba **escrita** la condición.

**Y tres defectos propios que destaparon los casos y la lectura no**: `cfgDocsVis` sin rama para
los documentos en blanco —el interruptor se movía y el documento seguía en el menú—, el pegado que
colapsaba los saltos de línea porque `docSan` se come el U+000A, y el contenedor `cfg-docs-ed` del
editor viejo que había quedado vacío en el marcado.

**Dónde está todo:** el mapa en `docs/mapa/pant33-editor-hoja-blancos.md`, el inventario en
`docs/INVENTARIO_P33.md`, el manual del médico en `docs/DOCUMENTOS_P33.md`, las fichas de los
casos en `docs/mapa/tests-fichas-807.md`, la guía manual en `docs/GUIA_PRUEBA_PANT33.md` (48
pasos) y lo declarado en `docs/PENDIENTES.md` → **P33-a**, **P33-b** y **P33-c**.

## PANT-32 — el cajón de Documentos en Configuración (2026-11-10)

**Commits:** `ee9e730` (1, el inventario de solo lectura) · `5fe16f7` (2, el almacén de modelos y
los cuatro incluidos) · `5993dfd` (3, la sección de Configuración, el interruptor y el menú
pintado) · `0b2358e` (4, el editor con su vista previa) · `e38d341` (5, la impresión de los
propios) · `c1bdf57` (6, exportar e importar) · `10ea71c` (7, los seis casos y el barrido de
mutaciones) · `633158f` (8a, el sello) · `6cccf59` (8b, la documentación). **NUEVE** commits,
contados con `git log 8967e5f..HEAD` al cerrar, y el commit que escribe este número entra en la
cuenta.
⚠️ **CORREGIDO EN PANT-33:** los dos últimos hashes decían `d1f2e4e` y `834da87`, que son los de
ANTES del rebase: esta tanda se reescribió antes del push para sacar 17 demos de `docs/3d`, y los
que quedaron en `origin/main` son `10ea71c` y `633158f`. Los otros seis **sí** existen, verificado
con `git log`.
Sello **`v20261110-1736`**, md5 **`4979b4ff`**. Línea base: `8967e5f`, el cierre de PANT-31,
sello `v20261110-1327`, md5 `fcb65077`, verificado al abrir con `HEAD` = `origin/main`.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Qué hace.** Configuración gana una sección **📄 Documentos** donde el médico cambia el texto de
los cuatro documentos que vienen con la app, los oculta del menú del Informe, agrega hasta **dos**
documentos propios —una constancia o un consentimiento—, y exporta e importa todos los modelos.
Los modelos guardan **sólo textos y opciones**, en `localStorage`, y jamás datos de pacientes.

**La regla de oro (A3) se cumple por construcción y no por cuidado.** Un documento incluido **sin
editar** no pasa por el armador: `docmodDef` devuelve el objeto de `DOC_DEFS` **tal cual** —el
mismo, no una copia—, así que su PDF y su imagen son los de PANT-31 por **identidad**. Medido:
**1/13**, **3/150**, **3/198** y **3/152** hojas y operaciones, y `def === DOC_DEFS[clave]` en los
cuatro. Y «sin editar» se decide **comparando** contra el original, no con una bandera.

**Tres hipótesis de la orden resultaron falsas o incompletas**, las tres medidas en la TAREA 0: el
botón «Documentos» **no tenía** forma de ocultarse ni de deshabilitarse; `def.hojas` declara
1/2/2/2 y las hojas reales son 1/3/3/3 (nadie lee el campo); y la declaración y las firmas **ya**
viajaban juntas por su `grupo`, así que D4 no necesitó mecanismo nuevo.

**Tres defectos propios que la verificación destapó y la lectura no:** los tres oyentes del editor
se registraban en **cada** repintado, así que «Volver al texto original» preguntaba **dos** veces;
la comparación que decide si un incluido está editado vivía **sólo** en el botón «Guardar», así
que un `ed` idéntico al original llegado de un archivo **importado** dejaba al documento fuera de
la regla de oro; y la siembra del médico de las sondas usaba `eco_medicos`, que no existe —la clave
es `ett_medicos`—, error **heredado de la sonda de PANT-31**.

**Cobertura:** **TC-801** a **TC-806**, los seis cayendo contra `8967e5f`, con **51/51** mutaciones
dirigidas muertas en 2,8 min, en worktree y nunca sobre el vivo, con el md5 del vivo idéntico antes
y después. **Diecisiete** casos existentes corridos antes de escribir nada y los diecisiete pasan
**sin adaptación**. El primer barrido dejó **siete** sobrevivientes: **cuatro huecos reales**
cerrados con condiciones nuevas, **dos mutaciones mal dirigidas** y **una** que el texto de prueba
no ejercitaba.

**Dónde está todo:** `docs/mapa/pant32-modelos-documentos.md` (mapa nuevo),
`docs/INVENTARIO_P32.md`, `docs/DOCUMENTOS_P32.md` (el manual del médico),
`docs/mapa/tests-fichas-801.md` (las fichas, archivo propio),
`docs/GUIA_PRUEBA_PANT32.md` (**67** pasos), `docs/PENDIENTES.md` → **P32-a**, **P32-b** y
**P32-c**, y punteros en `pant30-documentos-protesis.md`, `pant31-hoja-ppt.md` y
`tests-punteros-tandas.md` — que esta tanda **partió** antes de escribirle el puntero, de 33,9 KB
a 14,4, sacando las secciones de PANT-14 hacia atrás a `tests-punteros-viejos.md`.

## PANT-29 — Referencias más breve y las arterias coronarias en el 3D de Contractilidad (2026-11-10)

**Commits:** `e92c9a9` (1, inventario) · `8dc6a3e` (2, los dos resúmenes de miocardiopatías) ·
`5f35b0d` (3, la ficha de coronarias ampliada) · `922dc44` (4, las tarjetas y el bloque de
arterias) · `a9450a3` (5, el botón «Coronarias» y su panel) · `445370a` (6, cobertura, mutaciones
y el primer sello) · `640dd90` (7, la condición que destapó la mutación 01) · `47e287f` (8,
documentación) · `8ca98a4` (9, las dos condiciones que cierran los sobrevivientes del barrido y
el sello definitivo) · `c4809b3` (10, el intercambio a 1000 px que destaparon los dos motores) ·
`1323118` (11, el sello en los documentos, que TC-753 destapó) · `112200e` (12, las dos sondas
de la verificación final) · **éste** (13, los números de cierre). **TRECE** commits, contados con
`git log 88f9cb8..HEAD` al cerrar, y el commit que escribe este número entra en la cuenta.

**Verificación.** **Suite 794/801** en quince lotes, en UNA sola pasada sobre el árbol sellado,
con el pendrive `DISK_IMG` verificado **diecisiete** veces —al abrir, en cada uno de los quince
lotes y al cerrar— y el md5 de `index.html` **idéntico** antes y después (`6aa22c01`), con
**801 de 801** casos ejecutados. Rojos: **TC-223**, **TC-376**, **TC-390** y **TC-406**, los
cuatro de siempre; **TC-551** y **TC-557**, los dos intermitentes declarados; y **TC-753**, que
fue mío y tenía razón —el chequeo de arranque que LIMPIEZA-1 dejó justamente para eso— y quedó en
verde al corregir el documento. **36/36 mutaciones dirigidas muertas**, en worktree y nunca sobre
el vivo, con el md5 del árbol vivo idéntico antes y después. **A/B del papel: cero diferencias**,
medido dos veces. **Chrome y WebKit coinciden en los dieciséis cruces**, con cero errores de
consola y de página. Semgrep **124/0**, Excel **457**, sin huérfanos nuevos, celular **59 y 67
con 18 ALTA** —la línea base exacta—.
Sello **`v20261110-0034`**, md5 **`6aa22c01`**.

**Qué hizo.** Las **tres fichas grandes** de PANT-28 —corazón de atleta, Chagas y el detalle de
anomalías coronarias— se **quitaron** con su reparto, por decisión del médico: sumaban 83.067
caracteres de `textContent` contra los 2.702 de `ref-miocard` entera. En su lugar, **dos
resúmenes breves** dentro de `ref-miocard`, con el molde medido del sector y por debajo de su
techo de 849 caracteres, y **cuatro viñetas** dentro de `ref-coronarias` con tipos, frecuencia,
riesgo y cirugía. El reparto vuelve de 43 a **40** entradas y el índice del buscador de 41 a
**38**, sin un solo cambio en el buscador.

En **Contractilidad**, las dos tarjetas grises se achican —relleno a `7px 9px` y, con el 3D
abierto, anchos de **220** y **150 px** con el 3D como columna flexible, que le da 104 px más—,
la tarjeta de hallazgos gana el bloque «**Arterias posiblemente involucradas**» con sus cinco
formas de texto, y el 3D gana el botón «**Coronarias**» con las arterias del paciente, el tronco
de la aorta, las siete letras y un panel de tres filas: vistas de angiografía, dominancia,
transparencia y letras.

**Lo que no cambió.** El papel es **idéntico**: 125 escenas, 153.484 claves y 57.125 celdas de
Excel, con el PDF y el PPT generados de verdad, **cero diferencias** de superficie firmada y cero
de pantalla, medido dos veces. Cero campos guardados nuevos, Excel en **457**, cero claves de
`localStorage`, y el globo `otr-rac` en los mismos 478 caracteres por el clon y 494 en pantalla.
Con «Coronarias» apagado el canvas da el **mismo hash y los mismos 52.322 bytes** que HEAD.

**Lo que se paró.** Los **commits 6 y 7** —la lectura en imagen y los resúmenes de las
diecinueve cardiopatías congénitas de la app— quedaron afuera por capacidad, que es la prioridad
que la propia orden fija. En `docs/PENDIENTES.md` → **P29-a** (seis cosas, entre ellas por qué
los resúmenes no llevan cita, el color de las arterias, la captura al PDF y los dos vasos cuyos
puntos no caen en los segmentos de su dueño), **P29-b** (los ángulos de las vistas y qué quedó
sin fuente) y **P29-c** (la cuenta real de la suite).

**Dónde está todo.** `docs/INVENTARIO_PANT29.md`, `docs/RESUMENES_P29.md`,
`docs/mapa/pant29-coronarias-3d.md`, `docs/mapa/tests-punteros-pant29.md` y
`docs/GUIA_PRUEBA_PANT29.md`. Cobertura: **TC-778** a **TC-783** reescritos y **TC-784** a
**TC-786** nuevos, con **TC-502**, **TC-509**, **TC-761**, **TC-763**, **TC-563** y **TC-490**
adaptados.

---

## PANT-28 — Referencias: las anomalías coronarias, el corazón de atleta y la miocardiopatía chagásica (2026-11-09)

**Commits:** `e4ede19` (1, inventario) · `0b18be1` (2, la lectura de las fuentes) · `3e29ad0` (3,
coronarias 1 a 4) · `a497d91` (4, coronarias 5 a 7) · `aa06241` (5, el trombo aórtico) ·
`de80ae1` (6, el corazón de atleta) · `6ab0a12` (7, la miocardiopatía chagásica) · `51bab69` (8,
cobertura, documentación y el sello) · **éste** (9, los tres casos que la corrida completa
destapó). **NUEVE** commits, contados con `git log 36b7bb0..HEAD` al cerrar.

**Qué hizo.** Referencias gana **tres fichas**: la de **detalle de anomalías coronarias**
(`ref-racong`), hermana de la que ya existía y dentro del panel «Cardiopatía congénita», con
siete bloques numerados; y las de **corazón de atleta** (`ref-atleta`) y **miocardiopatía
chagásica** (`ref-chagas`), pegadas a `ref-miocard` dentro de «Otros hallazgos», con seis y siete
bloques. El reparto pasa de **40 a 43** entradas y el índice del buscador de **38 a 41**. Y la
oración del folio 4698 sobre el **trombo protésico grande** se agrega a la **prótesis aórtica
mecánica**, donde la pregunta ya estaba acotada por `esMec`.

**Lo que no cambió.** El papel es **idéntico**: 125 escenas, 153.484 claves y 57.125 celdas de
Excel, con el PDF y el PPT generados de verdad, **cero diferencias**. Cero campos guardados
nuevos, Excel en **457**, ningún id existente cambiado, y las fichas `ref-coronarias` y
`ref-miocard` idénticas carácter por carácter, con el globo `otr-rac` en los mismos 478
caracteres.

**Lo que se paró.** En `docs/PENDIENTES.md` → **P28-a** (seis cosas, entre ellas por qué la ficha
nueva no va dentro de la vieja y las tres fuentes que no se leyeron), **P28-b** (lo que sigue sin
contenido y qué documento falta) y **P28-c** (la cuenta real de la suite).

**Dónde está todo.** `docs/INVENTARIO_REFERENCIAS_P28.md`, `docs/CONTROL_CORONARIAS_P28.md`,
`docs/CONTROL_ATLETA_P28.md`, `docs/CONTROL_CHAGAS_P28.md` y `docs/GUIA_PRUEBA_PANT28.md`.
Cobertura: **TC-778** a **TC-783**, con **TC-502**, **TC-509** y **TC-761** adaptados.

---

## PANT-26 — las protesis aorticas, la mitral y el 3D de congenitas (2026-11-09)

**OCHO commits** —contados con `git log 3476036..HEAD` AL CERRAR, y el commit que escribe
este numero entra en la cuenta—. Sello **`v20261109-1705`**, md5 **`e2ebb637`**. El commit 7
sella y el 8 **no vuelve a sellar**, porque no toca `index.html`: asi el arbol que la suite, el
barrido, el A/B, los dos motores y el celular midieron es exactamente el que queda commiteado. Al empezar, `origin/main` =
`HEAD` = **3476036**, el cierre de PANT-27 ya publicado, con el sello `v20261109-1203`, el md5
`a14c45a0` y el pendrive `DISK_IMG` montado: los tres coincidian con lo que `CLAUDE.md` y este
registro publicaban. **El push lo corre Maicol: esta tanda tenia orden expresa de NO pushear.**

- **Commit 1 — el inventario**, `docs/INVENTARIO_PANT26.md`, de SOLO LECTURA: md5 de
  `index.html` identico antes y despues (`a14c45a0`). Mide el motor del veredicto aortico y
  `eaProtEOAz`, la escena del medico con el texto exacto de cada superficie, un censo
  COMBINATORIO de **64** escenas de la aortica, los seis caminos de «normofuncionante», la
  mitral fila por fila, la pulmonar, el desajuste, la capsula que no se repinta y las tres
  mediciones del 3D.
- **Commit 2 — la capsula (D8)**: se define `vModTrasElegir`, que faltaba desde PANT-19 —dos
  llamadas guardadas con `typeof`, cero definiciones—, y repinta SOLO la aortica.
- **Commit 3 — el motor (D2 y D7)**: `eaProtEOAz` acepta la TAVI preguntandole a
  `valvEsProtesis`, con la misma funcion, los mismos cortes y el mismo dueño; y el desajuste
  gana la condicion de la nota al pie de la Tabla 7, leida en imagen.
- **Commit 4 — las frases del papel (D1 y D3)**: `EA_PROT_POSIBLE_SD` con sus tres formas, y el
  desajuste entra en la guarda de «normofuncionante».
- **Commit 5 — la mitral y las declaraciones (D5, D4, D2, D6, D7)**: las cinco filas pierden su
  conclusion y conservan valor y escala, y entran las CUATRO declaraciones de criterio propio.
- **Commit 6 — el 3D de congenitas**: el globo `cc-3d` con el texto aprobado y la linea de abajo
  sin «todavia».
- **Commit 7 — cobertura y documentacion**: TC-769 a TC-777, cinco casos adaptados, el mapa, las
  fichas, la guia de prueba, este bloque, **P26-a** y el sello.
- **Commit 8 — el denominador de la sonda de dos motores**: el bloque de la pulmonar dejaba la
  aortica sin protesis, asi que el boton del globo del desajuste quedaba sin caja y la tarjeta
  no abria: los 16 cruces median «abierto: false». No toca `index.html`.

**LAS NUEVE HIPOTESIS DE LA ORDEN SOBRE LA APP SE REPRODUJERON**, y el inventario las midio antes
de tocar: la frase vieja sale solo en la aortica, la TAVI con desajuste sale
«normofuncionante», la TAVI nunca compara su area contra el modelo, la mitral publica un
veredicto por fila que el conteo excluye, y `vModTrasElegir` no existe.

**LA QUE NO: la suite no tiene 783 casos, tiene 768.** Contados nombre por nombre, de `TC-001` a
`TC-768`, cero huecos y cero duplicados. Los TC libres arrancaban en **TC-769**. Declarado en
**P26-a § 1**.

**Y la Evidencia de la protesis aortica YA razona las causas** ante un resultado «posible»:
devuelve `causas` con **cinco** entradas y `causasNota`, con el hiperflujo y el desajuste
marcandose solos. El commit 4 (c) **no cambio nada**.

**LO QUE EL PAPEL CAMBIA, y nada mas.** Censo combinatorio de 64 escenas: cambian **24** —12 TAVI
y 12 quirurgicas, las que la decision D1 toca— y las otras **40** quedan identicas. En la bateria
de 26 escenas, **tres** cambian por D1, **una** por D2 —la que con el modelo pasa a
«significativa» y por eso deja de publicar el desajuste— y la de X1 por D3. **Cero diferencias**
de papel en los commits 2, 5 y 6.

**Verificacion:** 38/38 mutaciones dirigidas muertas —una retirada declarada por equivalente—,
los nueve casos nuevos y los cinco adaptados cayendo contra el arbol anterior por **47
condiciones y cero excepciones**, Semgrep **124/0**, Excel **457**, sin huerfanos nuevos, cero
`innerHTML`, `eval(` y `new Function` nuevos y cero claves. El diff son **244 lineas agregadas y
30 quitadas**, de las que **205** no son comentario.

**Lo declarado:** `docs/PENDIENTES.md` → **P26-a**, con las ocho cosas que se pararon o se
encontraron de mas. **Cerrados:** de **PRO-c** los puntos 1 a 7, y de **PRO-d** los puntos 1 y 3.
**PRO-b sigue abierto** como informacion.

**Donde esta todo:** `docs/mapa/pant26-protesis-aortica-mitral.md` (mapa NUEVO, 13,5 KB),
`docs/INVENTARIO_PANT26.md`, las fichas en `docs/mapa/tests-fichas-769.md` (archivo propio) y
`docs/GUIA_PRUEBA_PANT26.md`.

---

## PANT-27 — los catorce textos de la Evidencia que el medico aprobo (2026-11-09)

**CINCO commits.** Sello **`v20261109-1203`**, md5 **`a14c45a0`**. Al empezar, `origin/main` =
**116ac5e** (el cierre de PANT-25, ya publicado) y `HEAD` = **ddcf42d**, con los cuatro commits
LOCALES de documentacion de AUD-PROT y el md5 de `index.html` en `f2587ad8`, el que dejo
PANT-25: la diferencia es solo esa, como la orden preveia. **El push lo corre Maicol: esta
tanda tenia orden expresa de NO pushear.**

- **Commit 1 — el inventario**, `docs/INVENTARIO_TEXTOS_P27.md`, de SOLO LECTURA: md5 de
  `index.html` identico antes y despues. Para cada uno de los catorce textos, su ubicacion con
  lineas, su texto completo sin recortar, como esta escrito y como se muestra, en que condicion
  aparece, si vive en otro lugar y los casos que lo afirman, buscados por los literales exactos.
- **Commit 2 — las SIETE notas de la estenosis mitral** (`EM_NOTAS`), reescritas en afirmativo.
- **Commit 3 — Fontan, el globo de la calculadora de TAVI y el reverso aortico**: la entrada
  `fon.ev.sangrado`, el ultimo parrafo de `VINFO['tavi-calc']` y el bloque del reverso
  diastolico de la ficha `ref-ia`.
- **Commit 4 — la cirugia ante el trombo protesico grande**, leida EN IMAGEN a 300 ppp en la
  hoja 64 de la ESC/EACTS 2025 final, con el folio **4698** comprobado en la cabecera impresa.
- **Commit 5 — cobertura y documentacion**: TC-765 a TC-768, TC-328 y TC-516 adaptados, el
  mapa, la guia de prueba, este bloque y **P27-a**.

**TRES PREMISAS DE LA ORDEN NO SE REPRODUJERON, y el inventario las encontro antes de tocar.**

1. **T10 a T13 no estan en una nota de la Evidencia**: viven en la ficha de Referencias
   `ref-ia`. Dos de los cuatro literales que la orden da para encontrarlos **no existen** en la
   nota de Evidencia y aparecen **una sola vez en todo el archivo**, las dos ahi; la cita
   completa de Lancellotti que el texto nuevo pide tambien; y la primera oracion que la orden
   manda dejar identica termina en punto solo ahi.
2. **T14 solo es especifico de protesis mecanica en UNO de sus tres lugares visibles**: la nota
   del ramal `tipo === 'mec'` de la seccion mitral. La pregunta aortica y la tricuspide no
   estan acotadas por tipo, asi que quedaron **PARADAS** y declaradas en **P27-a**.
3. **T2 son DOS notas** con el mismo comienzo, una por etiologia. La orden solo aprueba la de
   etiologia **no reumatica**, que es la unica que se toco.

**NINGUN CALCULO, CORTE, REGLA DE COMBINACION NI CONDICION DE PANTALLA SE MOVIO.** Cero campos
guardados nuevos, Excel en **457** columnas con las mismas claves, ningun id cambiado, y las
claves de cita de cada entrada intactas. **EL PAPEL ES IDENTICO A HEAD** en las tres sondas y en
el A/B: informe en los tres estilos, EN SUMA, PDF y PPT, cero diferencias.

**Verificado con el gesto real en los DOS arboles**, con denominador declarado en cada pieza:
las nueve notas de la estenosis mitral con el detalle plegado abierto por su summary, la fila de
Fontan contestada en los dos sentidos por sus propios botones, el globo abierto por su boton de
44x44 con la tarjeta visible, y la ficha `ref-ia` pintada por `evRefPintar`. **40/40 mutaciones
dirigidas muertas**, en worktree y nunca sobre el vivo, con el md5 del arbol vivo identico antes
y despues.

⚠️ **EL PRIMER BARRIDO DEJO DOS SOBREVIVIENTES Y LOS DOS ERAN HUECOS REALES.** Vaciarle los
`refs` a una nota la deja sin corchete y **ninguna condicion lo miraba**; y escribir el 8 del
score a mano deja en verde a la condicion que compara el texto con la constante, **porque la
constante tambien vale 8**. `EM_CRIT_2025` esta congelado, asi que no se puede mover para verlo
por la conducta: la condicion nueva lee el **cuerpo de `EM_NOTAS`** y exige que el valor se
interpole y no este escrito a mano. Nacieron **(D5)** y **(D6)** de TC-765.

**Casos nuevos:** TC-765 a TC-768, los cuatro con denominador y control negativo, y los cuatro
caen contra `ddcf42d` por **25 condiciones** y ninguna por excepcion.
**Casos adaptados, con el motivo escrito:** **TC-328** (dos condiciones: afirmaban T7 por sus
literales exactos) y **TC-516** (la condicion (h1): afirmaba T10 por el suyo). Los dos ganan
ademas la AUSENCIA del literal viejo, asi que pueden fallar por los dos lados, y los dos caen
contra `ddcf42d`.

**Donde esta todo:** `docs/mapa/pant27-textos-evidencia.md` (**mapa NUEVO**),
`docs/INVENTARIO_TEXTOS_P27.md`, `docs/GUIA_PRUEBA_PANT27.md`, `docs/PENDIENTES.md` →
**P27-a** con lo parado y lo cerrado, y las sondas `_probe_pant27em.mjs`,
`_probe_pant27f9ia.mjs` y `_probe_pant27tromb.mjs`, mas el barrido `_mut_pant27.py`.

---
## AUD-PROT — auditoria de SOLO LECTURA de la logica de las protesis valvulares (2026-11-09)

**Cuatro commits y `index.html` NO cambia**: md5 **`f2587ad83be4d12f8a59fa9a0bb27a23`** al abrir y
al cerrar los cuatro, sobre el arbol sellado **`v20261108-0123`** que dejo PANT-25. **No genera
sello**: la linea base sigue siendo la de PANT-25. Al empezar, `origin/main` = `HEAD` =
**116ac5e**, el cierre de PANT-25, ya publicado. **El push lo corre Maicol: esta tanda tenia
orden expresa de NO pushear.**

- **Commit 1 — el inventario.** `docs/AUDITORIA_PROTESIS.md` seccion 1, medido con la sonda nueva
  `scripts/_probe_audprot_inv.mjs`: por posicion protesica, donde vive la logica, que parametros
  lee y de que lado del flujo los pone, los cortes LITERALES, la regla de combinacion, los estados
  y el texto de cada superficie; y el catalogo de modelos contado celda por celda.
- **Commit 2 — las 25 escenas.** `scripts/_probe_audprot_escenas.mjs`, con el gesto real: el
  select, los campos con sus eventos, la pestania Valvulas, los cuatro acordeones, el boton de
  estilo y la tarjeta «Modelo y tamanio» con su buscador y su boton «Elegir».
- **Commit 3 — el contraste.** CINCO hojas de la ASE 2024 releidas EN IMAGEN a 300 ppp con la
  regla de folio comprobada en el encabezado impreso (la hoja 18 imprime «Zoghbi et al 19»):
  hojas 18, 19, 26, 32 y 35. Tabla de 18 filas: **coincide en 9**, criterio propio de la
  aplicacion en 6, difiere en 1 y no medible en 1.
- **Commit 4 — la documentacion**, este bloque y **PRO-a** a **PRO-d**.

**LA PREMISA CENTRAL DE LA ORDEN NO SE REPRODUJO.** El medico supone que el «sin datos
suficientes» es de todas las protesis: es **solo de la aortica**. La mitral, la tricuspide y la
pulmonar **no escriben nada en el papel** cuando no concluyen —sus tres bloques son
`if (veredicto positivo) { … }` sin `else`—. Medido en nueve escenas.

**LA SEGUNDA HIPOTESIS TAMPOCO.** De los **108** modelos de los cinco catalogos, **28 no sirven**
para comparar el area efectiva en desviaciones estandar: **26** sin area impresa y **2** con area
y sin un solo desvio. El reparto por catalogo: A4 46 de 49, TAVI 9 de 9, A5 15 de 30, A9 8 de 8 y
A7 **2 de 12**. La lista completa, en **PRO-b**.

**Y LA TERCERA:** el motor aortico **no distingue biologica de mecanica**, solo TAVI contra el
resto, asi que las posiciones (A) y (A2) de la orden son la misma.

**DOS HALLAZGOS QUE LA MEDICION DESTAPO Y LA LECTURA NO.**
- **Una TAVI con desajuste SEVERO sale «normofuncionante» en el papel** (escena X1): el cuerpo
  dice «… tipo TAVI normofuncionante (DVI 0.40).» y el renglon siguiente «Desajuste
  protesico-paciente aortico severo (AEO indexada 0.44 cm²/m²).»; el EN SUMA remata con «TAVI
  normofuncionante.» y «PPM aortico severo.». La guarda recorre `P.niveles` y **el PPM no es una
  de sus seis claves**.
- **La capsula de pantalla no se repinta al elegir el modelo** (escena X4): dice «Posible» con el
  informe ya diciendo «significativa», y su plegable sigue publicando que no hay modelo cargado.
  Llamar `calcEADetalle()` a mano la pone de acuerdo. La causa, censada: `vModElegir` llama a
  **`vModTrasElegir`, que no existe en el archivo** —dos llamadas guardadas, cero definiciones—.

**TRES DENOMINADORES VACIOS CAZADOS ANTES DE CREERLE A LA SONDA**: las cuatro secciones de
Valvulas nacen cerradas y sin ellas el componente del modelo no abre; `toggleEteSeccion` prefija
`ete-seccion-` al id que recibe, asi que hay que pasarle la clave corta; y con TAVI el catalogo es
`PROT_CAT_TAVI`, asi que un modelo de la A4 no aparece en el buscador.

**LO QUE LA HOJA 19 AGREGA Y LA LECTURA PREVIA NO DECIA:** la nota al pie de la Tabla 7 exige que
el area medida este **dentro de 1 DE de la del modelo** para hablar de desajuste, y la aplicacion
publica el PPM sin esa condicion.

**Verificacion:** `git status` limpio, md5 identico en los cuatro commits, y TC-753 con los casos
que leen los documentos editados. **No se cambio ni un corte, ni un texto clinico, ni el papel.**

## PANT-23 — la Evidencia, tanda 2 de 2: el orden de los bloques y el cajon de todos los globos (2026-11-07)

**Commits**: el inventario de medicion (no cambia un byte de lo que mide); el ORDEN; los GLOBOS;
y la cobertura con la documentacion, en dos. Sello **`v20261107-1627`**, md5 **`224fd6ae`**. Al empezar,
`origin/main` = `HEAD` = **4c1af7d**, el cierre de LIMPIEZA-1, ya publicado, con `index.html` en
md5 `52f7573b` y el pendrive `DISK_IMG` montado. **El push lo corre Maicol: esta tanda tenia
orden expresa de NO pushear.**

⚠️ **POR VIGESIMA VEZ SEGUIDA EL RENGLON DE TAMANO QUE SE ENCONTRO ESTABA BIEN**, y se verifico de
las dos formas que esta casa manda: `git show 4c1af7d:index.html` da **168.667** lineas,
**12.264.443** bytes y el md5 **`52f7573b`**, los tres identicos a lo que decia.

- **EL CASO DEL MEDICO, REPRODUCIDO Y MEDIDO (commit 1).** Con el gesto real, sobre las 45
  secciones de `IND_SECS` y en cuatro anchos: **DIECISIETE** secciones tenian el recuadro «Con lo
  contestado» ARRIBA de las preguntas —las que PANT-17b convirtio por una orden equivocada— y
  **105 de los 473** globos de nota abrian su texto DENTRO de la fila, en diecisiete secciones. En
  Hemodinamica la fila pasaba de **43 a 637 px de alto** con el texto en una tira de **56 px**.
- ⚠️ **UNA PRECISION DE LA PREMISA:** el **ancho** de la fila NO cambiaba —764 px antes y
  despues, en los cuatro anchos—. Lo que se estiraba era el **alto**. Queda en **P23-a**.
- **EL MODELO es la estenosis aortica**, la UNICA de las 45 que devuelve `molde`: su cuerpo lo
  pinta `_indMoldeHTMLSec` y su orden es grilla con los datos y las preguntas, el recuadro de la
  recomendacion, el «Ver detalle» y la bibliografia al final.
- **EL ORDEN SE CORRIGE EN UN SOLO LUGAR (commit 2).** `_indSecHTMLCuerpo` emitia `adapt` en dos
  puntos segun la opcion `ordenProt` de PANT-21; se retira el de arriba y el de abajo pierde la
  compuerta. **No hay un segundo emisor**: con dos lugares y una condicion el recuadro podria
  salir dos veces y sus corchetes numerarse dos veces. Las 17 pasan al orden del modelo, las 4 de
  protesis no se mueven y las **25 sin recuadro no reciben ninguno**, con su texto identico byte
  por byte.
- **NINGUN TEXTO CAMBIA, Y ESTA CONTADO**: el censo de `textContent` de las 45 secciones con todos
  sus `details` abiertos da **28 identicas byte por byte y 17 permutaciones puras** —el mismo
  multiconjunto de caracteres y el mismo largo—, **502.468 caracteres antes y 502.468 despues**.
- **CERO RENUMERACION DE CITAS, y esta medido POR QUE**: de los **401** corchetes del panel,
  **CERO** viven en el recuadro «Con lo contestado». `_indAdaptHTML` escribe sus referencias como
  TEXTO y no llama a `_indRefMarca`, asi que mover el recuadro no puede cambiar el orden de
  primera aparicion de nada. Los corchetes de las 45 son identicos uno por uno.
- **EL MECANISMO DEL GLOBO NO ERA DE CODIGO, ERA UNA COMPUERTA DE CSS (commit 3).**
  `_indInfoHTML` emite el mismo `<details>` para los 473 y tiene **un solo lugar de llamada**. Lo
  que decidia si su texto flotaba eran DOS reglas acotadas a `[data-ind-preg="1"]`, de TGA-4, cuyo
  propio comentario declaraba el alcance. Se les quita la acotacion: **473 de 473 en posicion
  absoluta, CERO filas que crecen, CERO que cambian de ancho y CERO que se salen del panel**, en
  1440, 1000, 768 y 390 px y en los dos temas.
- ⚠️ **UNA GRILLA NO PODIA ALOJAR EL CAJON DE 600 px.** La de las secciones compactas con datos
  clinicos se parte en dos columnas por el ancho de la VENTANA y no del PANEL, asi que sus filas
  miden **373 px** con el panel en 820 —medido a 1200, 1440 y 1920— y el cajon se dibujaba FUERA
  del panel en **15 de los 16** globos de la Fallot reparada - insuficiencia pulmonar. Se le acota
  el `max-width` a **360 px** dentro de esa misma media query: el mismo `max-width` que el modelo
  ya trae, aplicado a una columna mas angosta. Queda en **P23-a**.
- **LO QUE NO SE TOCO**: las dos reglas de `.ind-ctrl-btn` tambien acotadas a
  `[data-ind-preg="1"]` —ahi la acotacion es una correccion medida de PANT-2— y los **143** globos
  de fuera del panel, **120** de los cuales ya abren una tarjeta flotante (**P23-b**).

**Lo que el commit 4 dejo:**

- **TRES casos nuevos**, TC-754 a TC-756, con sus denominadores y sus controles negativos.
  **Caen contra `4c1af7d` por DIEZ condiciones y NINGUNA por excepcion**, verificado en un
  worktree alternando solo `index.html` con el mismo archivo de casos.
- **UN caso viejo adaptado, e INVERTIDO**: **TC-747 (F1)**, el control negativo de PANT-21, que
  afirmaba que en una seccion sin `ordenProt` el recuadro sigue ARRIBA. Es el dia que esa
  condicion anunciaba: hoy exige lo contrario y puede fallar por los dos lados. Su (F1b) pasa de
  control negativo a DENOMINADOR, porque es lo que garantiza que (F1) mide la otra familia.
- **CUATRO cosas que el barrido destapo**, y las cuatro eran cobertura que faltaba o una mutacion
  equivalente: mover la recomendacion del MODELO arriba de su cuerpo pasaba en verde (nacio
  **(C3)** de TC-754); darle el molde de preguntas a las 25 secciones que no lo piden tambien
  (nacio **(G1)**); el `z-index` del cajon solo se nota en una seccion de PREGUNTAS, porque alli
  los botones de respuesta llevan `position:relative` (nacio **(E3)** de TC-755); y el
  `aria-expanded` se leia DESPUES de cerrar, cuando `_indInfoSync` ya lo habia puesto en false
  (nacio **(B6b)**). **Y una quinta era EQUIVALENTE, medido**: poner el `const ordenProt` en true
  no cambia un nodo, porque tras el commit 2 ese const se usa en un solo lugar —`_causasH`— y las
  unicas secciones con causas son las de protesis, que ya lo traen en true. Se reemplazo por una
  observable.
- **NINGUN mapa nuevo y ningun puntero**: la orden de esta tanda dice «nada mas» y lo que escribe
  es el inventario, el registro, una linea del Estado vigente, el sello, el renglon de tamano, los
  dos items de `docs/PENDIENTES.md` y la guia de prueba.

**La verificacion de cierre:**

| que | resultado |
|---|---|
| **suite completa** | **771 de 771** casos ejecutados en **15 lotes** —catorce de 55 y uno de 1—, en UNA sola pasada sobre el arbol sellado, con el pendrive `DISK_IMG` verificado **17 veces** y el md5 de `index.html` **identico** antes y despues (`224fd6ae`). **764 verdes y 7 rojos.** De los siete, CUATRO son los de siempre -TC-223, TC-376, TC-390 y TC-406-, DOS son intermitentes declarados -TC-358 y TC-557, los dos verdes corridos aislados, igual que TC-551- y el septimo era MIO: **TC-753**, que escribia a mano el sello, el md5 y el renglon de tamano de PANT-22, asi que se ponia rojo en la primera tanda que volviera a sellar. Esta adaptado -el sello ahora se LEE del pie de index.html- y pasa 1/1 corrido aislado. **Ningun rojo nuevo**, y los tres casos nuevos en verde. La linea base al cerrar es **765/771**, y esa cifra sale de la pasada completa mas la corrida aislada del caso adaptado, no de una segunda pasada completa. |
| **mutaciones** | **32/32 muertas**, en worktree y nunca sobre el vivo, md5 del arbol vivo identico antes y despues (`901cbd71`), con las 32 anclas verificadas ANTES de correr |
| **los tres casos nuevos** | caen contra `4c1af7d` por **10 condiciones** y **ninguna** por excepcion |
| **A/B del papel** | **114 escenas, 139.976 claves y 52.098 celdas de Excel: CERO diferencias de superficie firmada**, con el PDF y el PPT generados de verdad. Las **23** de pantalla son el control positivo y las 23 caen en `_evTexto`, las 23 con el mismo multiconjunto de caracteres y el mismo largo |
| **Chrome y WebKit** | **coinciden en los OCHO cruces** -dos motores x 1440, 1000, 768 y 390 px x dos temas-: panel **820 / 820 / 744 / 366** px, **CERO** desplazamiento horizontal, **CERO** solapes, **60** textos recortados -los MISMOS 60 que HEAD da en los ocho cruces- y **CERO errores de consola y de pagina** en los dos motores. Y en el barrido de los **473** globos, WebKit da lo mismo que Chrome a 1440 y a 390: 473 absolutas, cero filas que crecen, cero que se salen del panel, cero que no cierran y cero malos, con el control negativo cayendo en los dos. WebKit de Playwright no es Safari, y se declara; Chrome va por el del sistema con `channel: 'chrome'` |
| **Semgrep** | **124 WARNING / 0 ERROR**, la linea base |
| **huerfanos** | sin huerfanos nuevos |
| **Excel** | **457** columnas con las mismas claves |
| **campos guardados** | **ninguno nuevo**; ningun id cambio |
| **bloques de JS inline** | **17 de 19** parsean, identico al arbol anterior |
| **celular** | **59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la linea base exacta. **No empeoro.** |
| **el diff** | **72 lineas agregadas y 22 quitadas**, de las que **SIETE** no son comentario —tres selectores de CSS, un `if` y las tres del sello—, con **cero** `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contrasenias |

---

## LIMPIEZA-1 — archivar lo cerrado de PENDIENTES.md y el historial de tandas de CLAUDE.md (2026-11-08)

**Commits**: el inventario de medicion; el reparto de `docs/PENDIENTES.md`; el de `CLAUDE.md`;
y la cobertura con la documentacion. **No toca `index.html`** —md5 **52f7573b**, el mismo antes
y al final— y **no genera sello**: la linea base sigue siendo la de PANT-22,
**v20261107-1137**. Al empezar, `origin/main` = `HEAD` = **0b0af04**, el cierre de PANT-22, ya
publicado. **El push lo corre Maicol: esta tanda tenia orden expresa de NO pushear.**

- **EL PROBLEMA, MEDIDO**: `CLAUDE.md` y `docs/PENDIENTES.md` sumaban **1.887.757 bytes, unos
  472.000 tokens**, y Code los carga a los dos al arrancar. Hoy suman **1.035.182 bytes, unos
  259.000**: **−45 %**, sin perder un byte de texto. (Los dos numeros son del arbol CERRADO, o
  sea con lo que el commit 4 agrega: el reparto solo dejaba 146.166 y 884.694.)

| archivo | antes | despues | delta |
|---|---:|---:|---|
| `CLAUDE.md` | 880.308 B / 10.627 lineas | **146.634 B / 1.493** | **−83,3 %** |
| `docs/PENDIENTES.md` | 1.007.449 B / 15.373 | **888.548 B / 13.657** | **−11,8 %** |
| `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` | — | 739.025 B / 9.233 | nuevo |
| `docs/archivo/PENDIENTES_CERRADOS.md` | — | 142.436 B / 2.396 | nuevo |

- **EL HALLAZGO DEL COMMIT 1: ninguna herramienta lee estos archivos.** Cero lecturas reales de
  un `.md` en `scripts/`, cero `readdir` o `glob` sobre `docs/`, cero hooks, y
  `docs/REGISTRO_TANDAS.md` no lo nombra ni un archivo. Las 20 menciones de `CLAUDE.md` y las 8
  de `PENDIENTES` en `scripts/` son **prosa en comentarios**. `sellar_version.py` **no** toca
  `CLAUDE.md`: el chequeo «el sello coincide con CLAUDE.md» es **manual**.
- **LO QUE SI OBLIGA SON LOS PUNTEROS DE PROSA**: `index.html` nombra `PENDIENTES` **242** veces
  y `CLAUDE.md` **58** en sus comentarios. De ahi la regla del reparto: **un id vive en UNO de
  los dos archivos, nunca en los dos** — 856 ids distintos = 781 abiertos + 75 cerrados, cero en
  los dos.
- **LA REGLA DE ORO SE CUMPLIO**: todo lo que se movio se movio **textual y en su orden
  original**. Lo unico que esta tanda escribio va entre `<!-- L1:INDICE -->` y
  `<!-- /L1:INDICE -->`, para poder excluirlo de la comparacion.
- ⚠️ **UN DEFECTO DE MI PROPIO PARSER, ENCONTRADO MIDIENDO Y NO LEYENDO**: el rango de un bloque
  de nivel 2 se cortaba en su **primer hijo de nivel 3**, asi que `P3-m`, `P3-r` y `D-r` salian
  truncados y sus hijos quedaban huerfanos. El modelo se rehizo: el extent de un nivel 2 llega
  hasta el proximo encabezado de nivel 1 o 2, **hijos incluidos**.
- ⚠️ **Y EL GUARDIAN DE ACENTOS GRAVES CAZO UNO ADENTRO DEL CUERPO DEL CASO NUEVO**, que habria
  cerrado el template literal antes de tiempo. Lo previno **contar** los acentos graves del
  bloque y exigir el numero exacto —dos, el que abre y el que cierra—, no `node --check`.
- **PREMISA QUE NO SE REPRODUCE**: que `docs/PENDIENTES.md` sea mayormente historia cerrada. Con
  el criterio de la orden lo archivable es el **12,3 %**; sus 41 secciones se titulan «lo
  declarado y NO tocado» y **423 bloques de nivel 2 (593.100 B) no llevan una sola marca de
  cierre**, asi que por la regla de oro quedan. Queda en **L1-a** para el medico.
- **Un caso nuevo**, **TC-753**, y **DOS cosas declaradas**: **L1-a** y **L1-b**.

**La verificacion de cierre:**

| que | resultado |
|---|---|
| **reconstruccion** | tomando del manifiesto cada rango de su destino y excluyendo las lineas delimitadas, los dos originales se rearman con el md5 EXACTO: `CLAUDE.md` **493be3f4…** y `docs/PENDIENTES.md` **68effc8a…**, los mismos de `git show 8da375b:` |
| **control negativo** | con UN byte cambiado la comprobacion cae en los dos |
| **particion** | 4 rangos en `CLAUDE.md` y 158 en `docs/PENDIENTES.md`, sin un hueco ni un solape, y ningun destino con una linea de mas |
| **ids** | 856 distintos = 781 + 75, **cero** en los dos archivos, cero perdidos, cero inventados |
| **decisiones del medico** | P18-b, P18-d, P20-a a P20-c, P21-a a P21-c, P22-a y P22-b, las diez en `docs/PENDIENTES.md` |
| **el sello** | el renglon de tamano y el sello **v20261107-1137** siguen en «Que es EcoSmart», y el pie de `index.html` sigue diciendo lo mismo: el chequeo manual da igual que antes |
| **TC-753** | cae contra `8da375b` por **10 condiciones** y **ninguna** por excepcion |
| **casos de control** | TC-533, TC-502, TC-535, TC-471 y TC-322: **5/5 antes y 5/5 despues** |
| **md5 de `index.html`** | `52f7573bcc005697ac9947eac356e151`, sin cambio |

---

## PANT-22 — la Evidencia, tanda 1 de 2: un sector avanzado no incluido no abre su seccion, y los textos que comparaban fuentes (2026-11-07)

**Commits**: el inventario y el censo de textos; UN ayudante y las TRES secciones que el medico
reporto; las DIEZ restantes; las SIETE cadenas de Hemodinamica y de la protesis mitral; las
VEINTIDOS del resto; las TRES de Referencias que el censo no vio; y la cobertura con la
documentacion. Sello **v20261107-1137**, md5 **52f7573b**. Al empezar, `origin/main` = `HEAD` = **e727fe2**, el cierre de PANT-21, ya publicado.
**El push lo corre Maicol: esta tanda tenia orden expresa de NO pushear.**

- **LO QUE EL MEDICO REPORTO SE REPRODUJO CON EL GESTO REAL**: con un TAPSE bajo y un E/e-prima
  elevado y **sin incluir ningun sector avanzado en el informe**, el panel abria igual las secciones
  «Constriccion pericardica — diagnostico», «Perfil hemodinamico — presiones y resistencias
  estimadas por eco» y «Amiloidosis cardiaca — algoritmo diagnostico». Hoy no abre **ninguna** de
  las trece, y con el sector incluido su seccion sale **identica** a HEAD.

- **UN SOLO MECANISMO EN UN SOLO LUGAR**: `_indSectorIncluido(av)`, que vive justo antes de
  `IND_SECS`, se consulta en **`indicRender`** —el unico punto de armado, censado— y se declara con
  la propiedad **`av`** de la entrada, el mismo patron con que `amiloSecs` declara `soloHoja` y
  `omitir`. **TRECE** entradas la tienen; las **treinta y dos** que no son de un sector avanzado no
  se tocan.
  ⚠️ **LEE EL MISMO INTERRUPTOR QUE LEE EL INFORME Y NO UNA COPIA DEL CRITERIO**: `amiloIntegrado`,
  el dueno unico. Con un predicado propio, el dia que ese interruptor cambie el panel y el informe
  discreparian sobre el mismo sector. Y la llamada va **pelada, sin `typeof`**: si no existiera,
  tira `ReferenceError`, lo caza el try/catch de `indicRender` y la seccion no se pinta —el mismo
  fail-closed que `amiloEnInforme` aplica a `omitir`—.

- **LA AMILOIDOSIS SON DOS CLAVES Y EL ETE CINCO**, asi que `av` acepta una lista y alcanza con
  **UNA**. Lo fijan TC-748 (D1) y (D2): con una sola el ayudante dice si, y **la otra sola sigue en
  NO**, que es lo que prueba que no es un alias.

- **P22-b QUEDA VACIO, Y ES UNA MEDICION**: los **dieciseis** sectores comparten **UN** interruptor,
  asi que no hubo ninguno que parar por falta de criterio. **`wilk` y `teer` no tienen seccion de
  Evidencia** y eso no es una parada: TC-748 (F3) se pone rojo el dia que la ganen.

- **EL DATO SIGUE SINCRONIZADO, QUE ES LA MITAD DEL PEDIDO**, medido por el gesto real **y** por una
  siembra muda, y tambien **despues** de armar el panel: el perfil hemodinamico sigue calculando su
  indice cardiaco, la constriccion sigue recibiendo el dato y el HFA-PEFF sigue puntuando, con el
  sector **sin integrar** en las tres.

- ⚠️ **EL PANEL NO NECESITO UN MECANISMO DE REPINTADO, Y SE MIDIO POR QUE**: es un overlay
  `position:fixed` con `z-index:300` y el boton «Integrar al informe» de un sector queda **tapado**
  por el —`document.elementFromPoint` devuelve `indic-overlay`—, asi que para incluir o sacar hay
  que cerrar el panel y al reabrirlo se rearma. El punto 2c se cumple **por construccion** y **no se
  agrego nada**. Con el panel sin secciones se muestra el mensaje que la app **ya tenia**: cero
  frases nuevas.

- **VEINTINUEVE CADENAS REESCRITAS**, cada fuente por lo que **ella** dice, en su propia oracion y
  con su hoja y su folio intactos: siete en Hemodinamica y en la protesis mitral, veintidos en el
  resto de la Evidencia y en Referencias, mas el encabezado de la tabla de `critMCH`.
  ⚠️ **NINGUN NUMERO, HOJA, FOLIO, TABLA NI CLASE SE PERDIO**, contado **valor por valor** contra
  HEAD en las diez secciones medidas y en Referencias. **El unico valor que sale es el «1,1 cm²/m²»**
  del ejemplo de la protesis mitral, que vivia dentro de la oracion comparativa → **P22-a**, y lo
  fija TC-751 (C3).

- ⚠️ **EL CENSO NO SE HACE POR GREP, Y ESTA MEDIDO**: los mismos patrones devuelven **469** lineas y
  casi todas son comentarios. El filtro que sirve cuenta comillas y se queda con lo que esta
  **dentro de una cadena literal** —**89** al abrir la tanda, **46** al cerrarla— y se confirma en
  el **DOM abierto** con los globos de cada fila desplegados, de 3.906 a 18.947 caracteres por
  seccion y 75.136 en Referencias.
  **CONTROL POSITIVO** en los dos commits: las **seis** cadenas viejas, inyectadas, se detectan las
  seis. **CONTROL NEGATIVO**: la valvula tricuspide y la reparabilidad mitral dan cero en los **dos**
  arboles.
  ⚠️ **LAS DOS FORMAS QUE QUEDAN NO CAEN BAJO LA REGLA**: son «el folio impreso coincide con la hoja
  del PDF», que es la **regla de folio** de una fuente y no una comparacion con otra.
  ⚠️ **Y «no gradua» TIENE USOS LEGITIMOS** en las secciones de valvula, donde el sujeto es un
  gradiente o una tabla: vive en `PROH_TRAMO` y no en `PROH`.

- ⚠️ **TRES DENOMINADORES VACIOS, CORREGIDOS ANTES DE CREERLE A LA MEDICION**: la sonda sembraba
  `tdf_ip_rf` y `esub_grad_medio`, que no existen, y abria la pestania `'referencias'`, que es
  **`'refs'`**: con los tres mal, dos secciones y Referencias **entera** median sobre **cero**
  caracteres. Y un **rojo falso** de TC-751 (E4): `evRefPintar` pinta las fichas **solo al abrir su
  subpestania**, asi que el DOM de Referencias daba 88.054 caracteres con cero apariciones de lo que
  esa condicion vigila — se mide en el **registro** `EV_REG`, con su propio denominador.

- **DOS COSAS PARADAS, en P22-a**: la **tabla** de siete filas de `critMCH`, comparativa **por
  diseno** —se le cambio el encabezado y las filas no se tocaron—, y la entrada de bibliografia
  **`escGuchCiv`**, cuyo aviso de que el criterio de la app diverge de su fuente no se puede
  reescribir sin declarar ese criterio como propio, que es una decision clinica.

- **CINCO CASOS NUEVOS, TC-748 a TC-752**, con sus denominadores y sus controles negativos, y los
  cinco **caen contra `e727fe2` por condiciones y NINGUNO por excepcion**.
  ⚠️ **EL HELPER `__t.avInc` ES IDEMPOTENTE PORQUE `amiloIntegrar` ES UN TOGGLE**: llamarlo sobre un
  sector ya integrado lo **RETIRA**. Lo pago TC-752, cuya escena dejaba hemodinamica **afuera**
  —`integrar=1 · integrado=false`— porque el bloque (D6b) de TC-537, del mismo lote, ya la habia
  integrado; y retirar **no borra el textarea**, asi que su texto seguia ahi en 736 caracteres y el
  sintoma no se parecia a la causa. Las **cinco** llamadas pasan por el helper, y **(D6b) recibio la
  misma guarda**: hoy es mas fuerte, porque ya no depende del estado que le deje el caso anterior.
  ⚠️ **NI UNA EXPRESION REGULAR EN LOS CASOS NUEVOS, y se midio por que**: el cuerpo de un caso es un
  template literal, asi que `/\s+/g` llega como `/s+/g` y **reemplaza las «s» por espacios**:
  «Estenosis aortica» pasaba a «E teno i aortica» y **ningun titulo emparejaba**. Los dos
  normalizadores recorren `charCodeAt`.
  ⚠️ **Y EL ACENTO GRAVE DENTRO DE MI PROPIO COMENTARIO**, por decimosexta tanda seguida, en el
  cuerpo de un caso. Lo cazo `node --check`.

- **DIECISIETE BLOQUES DE CASOS VIEJOS ADAPTADOS** —cinco de ellos destapados por la corrida
  completa y no por el censo: TC-520, TC-553 y TC-554 ganan su `avInc` con una condicion de
  denominador, y TC-532 (C8)(D8) y TC-545 (C6) quedan **INVERTIDAS**—: **TC-533** (los
  conteos de `IND_SECS`, con **(D3) INVERTIDA**, que es el dia que esa condicion anunciaba),
  **TC-534**, **TC-535**, **TC-537** —(D6b) con la guarda de idempotencia—, **TC-544**, **TC-510**,
  **TC-349** y **TC-610** (**(D2) INVERTIDA**), y **TC-669 a TC-673** (el filtro en (D0) y **(D2)
  INVERTIDA** en los cinco).

- **35/35 MUTACIONES DIRIGIDAS MUERTAS**, en worktree y **nunca** sobre el vivo, con el md5 del
  arbol vivo **identico** antes y despues. La **36 se retiro declarada** (P22-a).
  ⚠️ **EL PRIMER BARRIDO DEJO TRECE SOBREVIVIENTES Y SE REPARTIERON EN TRES CLASES**: **siete huecos
  reales**, con siete condiciones nuevas; **dos equivalentes a nivel de seccion** —la condicion
  miraba la seccion entera y la mutacion movia una oracion: hoy miden **dentro** de la oracion—; y
  **cuatro mal escritas o mal dirigidas**.
  ⚠️ **Y LAS ANCLAS SE VERIFICAN ANTES DE CORRER EL BARRIDO** (`--anclas`): el worktree habia quedado
  en HEAD y las treinta y cinco daban **x0**, que se lee igual que «no hay cobertura». Se rehizo con
  `git worktree add --detach` sobre el commit exacto.

- **A/B contra `e727fe2`, con el PDF y el PPT generados de verdad: 114 escenas, 23.256 claves,
  52.098 celdas de Excel y CERO diferencias de superficie firmada** —informe en los tres estilos, EN
  SUMA, las **457** columnas clave por clave, los **1.010** campos, el Laboratorio, el PDF en sus
  seis plantillas y el PPT con sus 25 textos—. **Las 61 diferencias de pantalla son el control
  positivo**, y las 61 caen en claves del panel de Evidencia.

- **Linea base al cierre: suite 761/767**, en CATORCE lotes cubriendo los **767 casos distintos**
  —contados nombre por nombre, cero duplicados—, en UNA sola pasada sobre el arbol sellado, con el
  pendrive `DISK_IMG` verificado al abrir, en los catorce lotes y al cerrar (dieciseis
  verificaciones) y el md5 **identico** antes y despues (`52f7573b`). Los rojos son **TC-223,
  TC-376, TC-390 y TC-406**, los cuatro de siempre, mas **TC-551 y TC-557**, los dos
  intermitentes declarados. **Ningun rojo nuevo.**
  ⚠️ **LOS DOS CARACTERIZADOS CON CUATRO CORRIDAS DE CADA LADO**: TC-551 pasa 2 de 2 aislado
  (`COR-f`) y TC-557 da 2 rojos de 4 en el arbol nuevo y 1 de 4 contra `e727fe2`, con la misma
  firma `00000 44x44` de `elementFromPoint` fuera del viewport (`TGA-h`).
  ⚠️ **Y LA PRIMERA CORRIDA DIO 756/767 CON CINCO ROJOS MAS, LOS CINCO MIOS**: TC-520, TC-532,
  TC-545, TC-553 y TC-554, los cinco adaptados. **Los cinco pasan 5/5 contra `e727fe2`** con el
  mismo archivo de casos, asi que eran consecuencia autorizada y no una regresion.

- **CHROME Y WEBKIT COINCIDEN EN LOS DIECISEIS CRUCES** (dos motores x 1440, 1000, 768 y 390 px x
  dos temas), con **UNA sola combinacion de valores en los dieciseis**: cero secciones de sector
  avanzado sin incluir ninguno, el mensaje que la app ya tenia, UNA con la constriccion incluida,
  cero formas prohibidas en las tres secciones, cero desplazamiento horizontal, cero textos
  recortados y **CERO errores de consola y de pagina en los dos motores**. El panel mide
  820 / 820 / 744 / 366 px.
  ⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

- **Semgrep 124 WARNING / 0 ERROR**, la linea base, sin un aviso nuevo. **Sin huerfanos nuevos.**
  **Cero campos guardados nuevos**, **Excel 457** con las mismas claves y **ningun id cambio**.
  **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la linea base exacta.

- **Donde esta todo**: `docs/mapa/pant22-evidencia-sectores.md` (**mapa NUEVO**),
  `docs/INVENTARIO_EVIDENCIA_P22.md` (el inventario de solo lectura del commit 1), las fichas de los
  cinco casos en `docs/mapa/tests-fichas-748.md` (**archivo propio**, porque `tests-fichas.md` esta
  en 34,2 KB), **cuatro mapas con un puntero cada uno** —medidos ANTES de escribir—,
  `docs/fuentes/FUENTES.md` → «La tanda PANT-22» con las veintinueve cadenas y su tabla «Cambios de
  evidencia», `docs/GUIA_PRUEBA_PANT22.md` → la guia manual en **18** pasos, y
  `docs/PENDIENTES.md` → **P22-a** (tres textos y la mutacion retirada) y **P22-b** (vacio a
  proposito), con las **tres premisas que no se reprodujeron** y el intermitente preexistente de
  TC-533 (E0).

## PANT-21 — la protesis valvular, parte 5 de 5: la EVIDENCIA de protesis, una seccion por valvula (2026-11-07)

**Commits**: el inventario y la lectura de las cinco guias; el orden de la seccion como opcion y
la mitral como primer uso; la seccion de la protesis AORTICA; el bloque de causas de la MITRAL
—con el 4a PARADO—; la seccion de la TRICUSPIDE; la de la PULMONAR; y la cobertura con la
documentacion. Sello **v20261107-0025**.

- **Lo leido, todo EN IMAGEN y con el folio comprobado en el pie o la cabecera impresos**: la
  **Recommendation Table 17 entera** de la ESC/EACTS 2025 (hoja 66, folio 4700) a 300 ppp en dos
  tramos —trece filas, seis grupos, **no dividida por valvula**— y su **Figura 20** (hoja 65, folio
  4699); las filas de protesis de la **ACC/AHA 2020** (hojas 79, 81 y 83; folios e150, e152 y
  e154); la **Figura 13** y la **Tabla 5** de la ASE 2024 (hoja 18, folio 19), su parrafo de
  obstruccion (hoja 9, folio 10) y sus causas de estenosis mitral (hoja 24, folio 25); los
  conductos de ventriculo derecho a arteria pulmonar de la **ACC/AHA 2025 de congenitas** (hoja 75,
  folio e189) y de la **ESC 2020 de congenitas INGLESA** (hoja 60, folio 622).

- **Lo que cambio**: `IND_SECS` pasa de **42 a 45**. Tres secciones nuevas —**Protesis aortica**,
  **Protesis tricuspide** y **Protesis pulmonar**— mas la mitral, que ya existia y gana el orden
  nuevo y su bloque de causas. La rama de protesis de `_indEA` deja de publicar la tarjeta «esta
  seccion no aplica» y devuelve `null`. `IND_GUIA_LBL` gana `vhd25` y `vhd20`.

- **El mecanismo**: una opcion por seccion, **`ordenProt`**, que pone el orden que el medico fijo
  —preguntas, «Con lo contestado», causas, «Ver detalle» plegado, bibliografia— e implica el molde
  de preguntas. Y **un solo ayudante de causas**, `_indCausas` + `_indCausasHTML`, parametrizado por
  valvula, cuyo `decide(clave)` devuelve tres estados: la rama que el algoritmo seniala (✅), la
  hermana medida y descartada (—) y la no decidible (❓).

- **TRES PREMISAS QUE NO SE REPRODUJERON**: (1) a la seccion mitral **no le faltaba ninguna** fila
  de la Tabla 17 —ya tenia las doce que alcanzan a esa posicion, con su clase—, asi que el 4a se
  **paro**; (2) el archivo de la ESC 2020 de congenitas que el nombre sugiere esta en **espaniol**
  y la edicion inglesa es otra; (3) la ASE 2024 **no da causas del gradiente alto para la
  tricuspide ni para la pulmonar**, asi que esas dos secciones no llevan bloque y lo **dicen**.

- **Lo que NO cambio**: cero campos guardados nuevos, Excel en **457** columnas, ningun id, y el
  **papel identico** —A/B con el PDF y el PPT generados de verdad: **cero diferencias de superficie
  firmada en las 108 escenas comparables y 22.032 claves**, con 96 de pantalla en tres claves del
  panel como control positivo—.

- **La verificacion**: suite **756/762** en catorce lotes y una sola pasada, con el pendrive
  verificado dieciseis veces y el md5 identico antes y despues; **38/38 mutaciones dirigidas
  muertas**; Chrome y WebKit coincidiendo en los **dieciseis** cruces con cero scroll y cero
  errores; Semgrep **124 / 0**; celular **59 y 67 con 18 ALTA**, la linea base exacta.

## PANT-20 — la protesis valvular, parte 4 de 5: el catalogo en la MITRAL, la TRICUSPIDE y la PULMONAR (2026-11-06)

**DOCE commits** -contados con `git log 694e9e3..HEAD` al cerrar, y el que escribe este numero
entra en la cuenta-, y los **siete de codigo se hicieron enteros**. El inventario de solo lectura; el
catalogo pulmonar (A7); el tricuspide (A9 y A8); el componente en la mitral, en la tricuspide y en
la pulmonar; las dos tablas de obstruccion en Referencias; y la cobertura con la documentacion.

- **Lo leido**: CINCO hojas de la ASE 2024 **en imagen a 300 ppp**, con la regla de folio = hoja+1
  comprobada en el **pie** impreso de las pares y en el **encabezado** de las impares. Tabla 15
  (hoja 32, folio 33), Tabla 19 (hoja 35, folio 36), Tablas A7 y A8 (hoja 61, folio 62) y Tabla A9
  (hoja 62, folio 63). Dos tablas de datos: **A7** con 12 modelos, 26 filas y 82 celdas, y **A9**
  con 8 modelos, 28 tamanos y 196 celdas (190 con dato y 6 impresas «NA»).
- **El hallazgo que obligo a extender la forma del dato: la A7 no tiene UNA forma de celda sino
  CUATRO.** Conviven media mas-menos DE, MEDIANA CON RANGO INTERCUARTILICO, valor unico y LIMITE
  SUPERIOR, y su propia nota al pie declara solo las dos primeras. La celda gano un TERCER elemento
  opcional con el TEXTO IMPRESO, que se carga solo cuando lo impreso no es «valor» ni
  «valor mas-menos desvio» y que la pantalla publica tal cual: asi no se pierde ni se inventa nada.
  Medido: 9 celdas de limite y 56 con texto impreso. De un limite NO sale ni una diferencia en
  desviaciones ni una EOA indexada. → **P20-a**.
- **Seis premisas del indice que no se reprodujeron**, todas medidas: la A8 no es «modelo x tamano»
  sino «referencia x situacion» y dos de sus tres columnas numericas estan en «NR»; la A9 esta
  TRANSPUESTA y trae ademas la EOA indexada de la propia serie; el tamano de la A7 no es siempre un
  numero; la Tabla 7 efectivamente no da cortes de EOA indexada para esas dos valvulas; y —la mas
  importante— **la aplicacion NO gradua la protesis tricuspide ni pulmonar con cortes de valvula
  nativa**: usa VT_PROT_T19 y VP_PROT_T15, que coinciden FILA POR FILA con lo leido en imagen. Lo
  que si faltaba es que esas dos tablas no tenian ficha en Referencias.
- **Donde va el boton en cada valvula, y por que.** En la TRICUSPIDE y la PULMONAR va en la MISMA
  fila del select, como en la aortica: su fila es un flex con UN solo hijo y deja 774 px libres a
  1440, 358 a 1000 y 286 a 768. En la MITRAL va en una FILA PROPIA debajo —la decision 5 del medico
  y la opcion (a) que P19-e dejo medida—, porque su fila es un grid de tres con el ancho acotado al
  boton «Insuficiencia». **TC-522 sigue verde POR CONSTRUCCION**: la fila nueva es HERMANA, y la
  grilla de tres conserva sus tres hijos y su ancho exacto en los cuatro anchos.
- **Un dueno unico para el PPM mitral.** La regla vivia DENTRO de `vmProtEOA`, que lee del DOM, asi
  que el componente no podia usarla sin copiarla. Se extrajo `_vmPpmClasificar`, con la misma forma
  que la aortica, sin mover una sola salida: su guarda NO exige «mayor que cero», al reves que
  aquella, porque agregarla cambiaria el resultado de un area de cero.
- **La decision 6 del medico, aplicada**: sin cortes publicados para la tricuspide ni la pulmonar,
  la «EOA indexada predicha» sale SOLO como numero, y el IMC deja de publicarse donde no elige
  ninguna rama de cortes.
- **La velocidad de E se convierte UNA vez.** La A9 la imprime en m/sec y el campo esta en cm/s. El
  medido lleva `fac:100`. Medido con Carbomedics Standard 31 (1,4 +- 0,19 m/s = 140 +- 19 cm/s):
  140 da +0.0 DE, 178 da +2.0, 121 da -1.0 y 102 da -2.0.
- **Un defecto de texto del componente de PANT-19, corregido**: sin area en la tabla la linea de
  abajo decia «falta el peso y la talla para indexar», o sea afirmaba que faltaba un dato del
  paciente que SI estaba cargado. Lo destapo la A5 y alcanza igual a la A4. → **P20-d**.
- **DOCE campos guardados nuevos y DOCE columnas de Excel**, 445 -> 457, con las 445 anteriores
  iguales y CERO encabezados con «EOA» o «AEO» (P19-g). Censo de campos 1004 -> 1016.
- **Dos fichas nuevas en Referencias**: la sub-pestana de protesicas pasa de CINCO a SIETE. Van
  DENTRO del contenedor, asi que REF_SUBTAB no se toca. **La primera version las dejo afuera y lo
  cazo la medicion, no la lectura.**
- **La verificacion de cierre.** **40/40 mutaciones dirigidas muertas** en worktree y nunca sobre
  el vivo, con el md5 del vivo identico antes y despues; el primer barrido dejo tres
  sobrevivientes y fueron **un hueco real** -de ahi nacio (D4), que ata la publicacion del PPM
  mitral a su dueno-, **una mal dirigida** -la mata (B3b) de TC-731, de PANT-19- y **una mal
  escrita**. Los seis casos nuevos **caen contra 694e9e3 por 52 condiciones y NINGUNA por
  excepcion**. A/B de **104 escenas**: las 2.808 diferencias son el **inventario** -doce campos,
  doce columnas y tres conteos- y **cero** de informe, EN SUMA, PDF, PPT ni Laboratorio.
  **Semgrep 124/0**, sin huerfanos nuevos. **Dieciseis cruces** en dos motores con **una** sola
  diferencia entre ellos, de 3 px de ancho de boton. **Celular 59 y 67 con 18 ALTA**, la linea
  base exacta.

- **Lo que quedo declarado**: la A8 cargada y sin consumidor (**P20-b**); la pulmonar comparando
  tres de sus cinco columnas, porque no hay campo de AT ni de area de la protesis pulmonar
  (**P20-c**); y la Tabla A6 afuera (**P20-e**).

## PANT-19 — la protesis valvular, partes 2 y 3 de 5: el catalogo de modelos y tamanos (2026-11-06)

**Ocho commits**, y el **commit 7 —el componente en la MITRAL— se paro y se reporta**. El
inventario de solo lectura; el catalogo aortico quirurgico; el de TAVI; el componente «Modelo y
tamano» en la aortica; la EOA frente a la del modelo en la tarjeta de severidad; el catalogo
mitral; y la cobertura con la documentacion.

- **Lo leido**: las ONCE hojas del apendice de la ASE 2024 **en imagen a 300 ppp**, con la regla
  de folio = hoja + 1 **comprobada en el encabezado impreso de cada una**, no deducida de dos.
  Tres tablas de datos: **A4** con 49 modelos, 211 tamanos y 523 celdas; **TAVI** (A1, A2 y A3)
  con 9 modelos, 29 tamanos y 78 celdas; **A5** con 30 modelos, 122 tamanos y 391 celdas. Las
  **once** filas de control del indice coinciden una por una.
- **Como se lee el simbolo mas-menos, que el PDF codifica como el caracter «6»: por GEOMETRIA.**
  El glifo mide 6,6 pt y un digito 4,4, asi que el exceso de ancho sobre lo esperado delata al
  simbolo. Lee bien «11 +- 6» —donde el seis es un desvio de verdad— y «21.46», que es «21.4 +-»
  pegado. 12 de 12 celdas de control contra la imagen.
- **Cinco premisas del indice que NO se reprodujeron, todas de estructura y ninguna de celdas**
  (P19-a): la Tabla A4 **no tiene subtitulos de seccion por tipo** —el unico indicio es una
  cursiva por fila que a veces es un descriptor de construccion y a veces un nombre comercial—;
  son 51 bloques y no «unos 45»; el tamano no es un numero sino TEXTO (hay nueve rangos y cuatro
  tallas S/M/L/XL); la A3 **si** imprime un tamano, «All»; y en A1 y A2 ningun modelo tiene los
  siete tamanos.
- **El tipo NO se adivina**: se asigna solo a los descriptores que nombran el mecanismo o el
  tejido, y los diez modelos sin descriptor —mas «Homograft valves» y «Sutureless»— quedan SIN
  DATO y se ofrecen bajo cualquier morfologia de protesis, que es el lado seguro.
- **El componente es UNO solo, parametrizado por posicion**: el dia que entren la tricuspide y la
  pulmonar se agrega una entrada al registro `VMOD_POS`. La card es unica y cuelga del body, y a
  900 px o menos es una hoja fija abajo. **La lista de sugerencias no se abre sola Y ADEMAS va en
  flujo**: flotando tapaba «No se el modelo: ver todos y elegir», medido antes y despues.
- **El papel cambia en UN solo lugar, y es el autorizado**: con una protesis quirurgica del
  catalogo cuya EOA tiene desvio, la desviacion del area respecto de la del modelo entra como eje
  independiente del flujo JUNTO al DVI. ⚠️ **Con el TSVI de 21 mm los dos se mueven juntos y la
  EOA no aporta nada** —los dos salen del cociente de los dos VTI—: lo que los separa es el
  DIAMETRO del TSVI, y con 16 mm el DVI se queda normal mientras el area cae dos desvios por
  debajo. Es la unica familia de escenas donde la tarjeta cambia de resultado, y un A/B que no la
  incluya da cero sin probar nada.
- **CUATRO campos guardados nuevos y CUATRO columnas de Excel** (441 -> 445), todos de la aortica
  y todos con guion BAJO. Recorren las siete listas, y el repintado va en TRES columnas —los dos
  registros de embudo y el final de `limpiarCampos`—: la tercera la cazo la sonda, porque los
  campos si los vacia el barrido generico pero el rotulo del boton no.
- **Lo que se paro y se reporta**: el componente en la MITRAL (P19-e), porque su fila de
  morfologia es un grid de tres con el ancho acotado al boton «Insuficiencia» que TC-522 vigila;
  y la Tabla A6 (P19-d), porque la morfologia mitral no tiene ninguna opcion de implante
  transcateter y su eje no es modelo x tamano. **Los datos mitrales SI quedaron cargados.**
- **Cerrado el mismo dia que se abrio**: P19-c —el PPM mitral SI usa los cortes mitrales de la
  Tabla 7—.
- **La columna del Excel se llama «AVA de referencia aortica» y no «AEO», y lo decidio un caso
  existente**: la condicion «(F) el Excel sigue en 441 columnas y NINGUN encabezado cambio de
  nombre» exige que ningun encabezado contenga «EOA» ni «AEO». Es ademas la sigla con la que el
  propio Excel ya nombra el area valvular aortica en la columna de al lado. El **id del campo no
  cambio**. → **P19-g**.
- **Cobertura**: **siete casos nuevos** (TC-729 a TC-735) que caen contra la linea base por
  **60 condiciones y NINGUNA por excepcion**, y **43/43 mutaciones dirigidas muertas** en
  worktree, con el md5 del arbol vivo identico antes y despues.
  ⚠️ **LAS 135 CONDICIONES ESTABAN ESCRITAS CON EL CONTRATO EQUIVOCADO**, que es la leccion que
  PANT-14b dejo escrita: el runner evalua `[descripcion, BOOLEANO, diagnostico]` y estaban
  `[descripcion, valor, esperado, diagnostico]`, asi que una con un valor truthy pasaba en verde
  SIN comparar nada y una con 0, false o cadena vacia fallaba teniendo el valor correcto. La
  conversion va en UN solo lugar por caso y se probo con su control positivo, su control negativo
  y el caso del cero en los dos sentidos.
  ⚠️ **Y EL PRIMER BARRIDO DEJO DOCE SOBREVIVIENTES Y SIETE ANCLAS QUE NO APLICARON, en CINCO
  clases distintas**: cinco huecos reales —con cinco condiciones nuevas—, dos frenos que tapaban
  a la mutacion —el Escape general de la app cierra la card igual, y el foco ya estaba puesto—,
  dos pares de guardas redundantes que se tapan mutuamente, una mal dirigida —apuntaba al
  borrador de la tarjeta y no al dueno que llega al estudio— y dos mal escritas. Esta todo en
  `docs/mapa/pant19-catalogo-protesis.md` § 7.
- ⚠️ **Y DOS CASOS EXISTENTES OBLIGARON A CAMBIAR LA APP, NO EL CASO**: TC-676 (D2) y TC-700
  (A5)(A6) fijan que `ccPuertaSync` va PRIMERO en los dos registros de embudo -enciende
  interruptores que los pintores LEEN-, y la primera version puso `vModSyncTodos` delante. Hoy va
  DESPUES de `ccPuertaSync` y de `vciNoVisSync`. Mas ONCE conteos de columnas del Excel adaptados
  -441 -> 445 y el mapa 365 -> 369-, ninguno encontrado por el censo porque estan escritos con
  otras palabras, y TC-483, cuya condicion de la media query media el DOCUMENTO ENTERO y lo que
  vigila es la vista 2D.
- **Linea base al cierre: suite 745/750**, en CATORCE lotes cubriendo los 750 casos distintos
  -750 de 750 ejecutados-, en UNA sola pasada sobre el arbol sellado, con el pendrive `DISK_IMG`
  verificado al abrir, en los catorce lotes y al cerrar, y el md5 de `index.html` IDENTICO antes
  y despues (`298cc61d`). Los rojos son TC-223, TC-376, TC-390 y TC-406, los cuatro de siempre,
  mas TC-557, el intermitente que `TGA-h` declara: corrido aislado pasa 3 de 3. **Ningun rojo
  nuevo.** Semgrep **124 WARNING / 0 ERROR**. Sin huerfanos nuevos. Celular **59 a 360 px y 67 a
  390, con 18 ALTA en cada ancho**: la linea base exacta.
- **A/B final: 92 escenas comparables y NINGUNA clave de informe, EN SUMA, PDF, PPT ni
  Laboratorio difiere.** Las cinco que cambian son el inventario del formulario -los cuatro
  campos y las cuatro columnas, vacios en las 92-. Y **CHROME Y WEBKIT COINCIDEN EN LOS DIECISEIS
  CRUCES**, con dos diferencias de metrica de fuente.
- **Donde esta todo**: `docs/mapa/pant19-catalogo-protesis.md` (**mapa NUEVO**),
  `docs/INVENTARIO_CATALOGO_PROTESIS_P19.md`, las tres transcripciones celda por celda
  (`docs/TRANSCRIPCION_A4_P19.md`, `docs/TRANSCRIPCION_TAVI_P19.md`,
  `docs/TRANSCRIPCION_MITRAL_P19.md`), las fichas de los siete casos en
  `docs/mapa/tests-fichas-729.md` (archivo propio), los punteros en
  `docs/mapa/protesis-valvular.md` y `docs/mapa/tests-punteros-tandas.md`,
  `docs/fuentes/FUENTES.md` → «La tanda PANT-19»,
  `docs/GUIA_PRUEBA_PANT19.md` → la guia manual en **26** pasos, y `docs/PENDIENTES.md` →
  **SIETE** cosas declaradas (**P19-a** a **P19-g**).

## PANT-18 — la protesis aortica, parte 1 de 5: el tiempo de eyeccion, el AT/ET, la TAVI graduada y el desajuste (2026-11-06)

**Nueve commits.** El inventario de solo lectura; el tiempo de eyeccion y el AT/ET; la nota del AT
reescrita contra la hoja impresa; el bloque de Referencias; la tarjeta de severidad resumida; la
TAVI graduada con cortes absolutos; el desajuste que no se escribe con una estenosis significativa;
el estado visual del boton «Severidad»; y la cobertura con la documentacion.

- **Lo medido**: la Tabla 5 y la Figura 13 leidas EN IMAGEN a 300 ppp en la hoja 18, con el folio
  **19 comprobado en el pie impreso**. Las seis premisas del medico se reprodujeron con el gesto
  real. El texto visible de la tarjeta de severidad baja de **772 a 345** caracteres con una
  protesis mecanica y de **841 a 193** con una TAVI; la seccion de la valvula aortica, de **723 a
  697 px** a 1440 y de **884 a 858** a 1000.
- **Dos premisas que NO se reprodujeron, las dos a favor de hacer menos**: el AT **ya** tenia sus
  tres tramos desde la Fase 2, y **ya existia** un campo de tiempo de eyeccion reutilizable
  (`tango_te`, en Doppler), asi que no se agrego ningun campo guardado ni ninguna columna de Excel.
- **El papel cambia en los DOS lugares autorizados y en ninguno mas**: la TAVI emite la misma
  frase de severidad que las demas protesis aorticas, y con «sugiere estenosis protesica
  significativa» el informe y el EN SUMA dejan de escribir la frase del desajuste. A/B contra HEAD
  con el PDF y el PPT generados de verdad: las escenas de control —«posible», «sin criterios»,
  «falta un dato», la valvula nativa y el estudio ajeno— dan **cero**.
- **Cobertura**: seis casos nuevos (TC-723 a TC-728) que caen contra HEAD por **57 condiciones y
  ninguna por excepcion**, **34/34 mutaciones dirigidas muertas** y cuatro casos viejos adaptados
  —TC-288, TC-290, TC-291 y TC-303—, los cuatro el dia que ellos mismos anunciaban.
- **Donde esta**: `docs/mapa/pant18-protesis-aortica.md`, `docs/INVENTARIO_PROTESIS_AORTICA_P18.md`,
  `docs/mapa/tests-fichas-723.md`, `docs/fuentes/FUENTES.md` y `docs/PENDIENTES.md` (P18-a a P18-g).

## PANT-17b — la transparencia del 3D, la Evidencia que se arma con lo contestado y el control de las diez secciones (2026-11-06)

**Seis commits.** La transparencia del corazon maestro (el material de malla de alambre pasa a un
sombreado de silueta con alfa por pixel); el inventario del formato y el control de las diez
secciones, de solo lectura; el formato nuevo de la Evidencia de congenitas en diecisiete
secciones, con un solo emisor; y el control, que agrego ocho recomendaciones leidas en imagen y
dos preguntas nuevas.

- **Lo medido**: el centro de una estructura sin color deja ver del **95,1 % al 100 %** de lo que
  se ve con esa estructura oculta, contra **2,9 % a 80,9 %** con la malla anterior, en 40
  mediciones por tema y por motor. El contenido visible de la Evidencia del ductus con 10 Si y 3
  No baja de **2.582 a 2.145 px** a 1440 y de **4.838 a 3.827** a 390.
- **Cobertura**: TC-720, TC-721 y TC-722 nuevos; **24/24** mutaciones dirigidas muertas; trece
  casos viejos adaptados.
- **Papel**: CERO diferencias de superficie firmada.
- **Donde esta**: `docs/mapa/pant17b-transparencia-evidencia.md`,
  `docs/INVENTARIO_EVIDENCIA_P17B.md`, `docs/CONTROL_EVIDENCIA_P17B.md`,
  `docs/GUIA_PRUEBA_PANT17B.md`, `docs/PENDIENTES.md` → P17b-a a P17b-f.

# EcoSmart — registro de tandas


## PANT-17 — la Evidencia de congénitas, la ventana aortopulmonar y el color al tocar (2026-11-06)

**Trece commits**, contados con `git log 040d89e..HEAD` al cerrar, el que escribe este número incluido. Al empezar, `HEAD` =
**`040d89e`** (cierre de PANT-14c), md5 `276361e9`.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| commit | qué hizo |
|---|---|
| `5bb5951` (1) | el renombre a «ACC/AHA 2026» **se PARA**: el título oficial dice 2025 y sólo la revista dice 2026 → `P17-e` |
| `f3f578c` (2) | inventario y plan de la Evidencia de congénitas (**solo lectura**, md5 idéntico) |
| `ddbcf28` (3) | el cuestionario del ductus (13) y el de la coartación (13, cinco pre-respondibles) |
| `f968f0b` (4) | la Fallot reparada gana una **segunda** sección —VD y arritmias— y la estenosis pulmonar una tercera columna |
| `713012a` (5) | la conclusión de la bicúspide (11) y la MCH obstructiva (13); `_indMCHSCD` y la aorta ascendente de la VAB **intactas** |
| `04b4ee2` (6) | **la ventana aortopulmonar**: sección nueva de seis preguntas, SIN clase ni nivel, desde una serie de casos |
| `8943a59` (7) | **el color al tocar** una estructura del corazón maestro |
| `4dbe85d` (8) | el control de las diez secciones (**solo lectura**); la mitad que exige leer queda en `P17-c` |
| `ee62781` (9a) | los seis casos nuevos, TC-714 a TC-719 — se commitean apenas parsean |
| `55ed587` (9b) | los seis caen contra el árbol anterior por **56 condiciones y CERO excepciones** |
| `abed600` (9c) | **20 de 20 mutaciones dirigidas muertas**, en worktree y con guarda de md5 |
| `25874a1` (9d) | cobertura y documentación |
| éste (9e) | corrige el número de commits: son **trece**, contados al final |

**La regla central: nada clínico salió de la memoria.** Todo lo que la tanda escribe se leyó en
imagen a 190 ppp o más, con el folio comprobado en el pie impreso. Las seis reglas de folio y
las transcripciones están en `docs/fuentes/FUENTES.md` → «La tanda PANT-17».

**Tres cosas que el índice daba por buenas y la hoja impresa desmintió:** el superíndice de la
fila 1 de la Tabla 69 de la ESC 2024 son **dos** referencias y no una; las filas de su Tabla 68
llevan **de dos a siete** superíndices, no uno; y la Tabla 20 de la ESC 2023 tiene una **séptima
fila** que el índice omite.

**Lo que NO se escribió, y por qué:** la TAVI sobre bicúspide de la ESC/EACTS 2025 (el PDF de la
biblioteca es la versión adelantada: su pie imprime «36» y no 4670), el valor normal del Tei del
ventrículo izquierdo (ninguna fuente lo publica) y el conducto del VD a la pulmonar (el selector
de la aplicación no tiene ese valor). En `P17-a`.

**Dónde está todo:** `docs/mapa/pant17-evidencia-congenitas.md` (mapa NUEVO),
`docs/INVENTARIO_RENOMBRE_ACCAHA.md`, `docs/INVENTARIO_EVIDENCIA_P17.md`,
`docs/INVENTARIO_COLOR_AL_TOCAR_P17.md`, `docs/CONTROL_EVIDENCIA_P17.md`,
`docs/GUIA_PRUEBA_PANT17.md` (26 pasos) y `docs/PENDIENTES.md` → **P17-a** a **P17-e**.


## PANT-14 — el esquema negro, el botón del PDF, la transposición y las siete lesiones (2026-11-05)

**Nueve commits**, los ocho de la orden y el de cierre. Sello **`v20261105-1004`**.
Al empezar, `origin/main` = `HEAD` = **`dc65d2f`** (cierre de PANT-13), sello `v20261105-0008`,
md5 `00825a73`. **El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| commit | qué hizo |
|---|---|
| `cb3b08b` (1) | el esquema de circulación ya no sale con las cajas negras: `cmSchPal` resuelve los colores al dibujar, con respaldo por tema; redibuja al cambiar de tema y de ancho; la letra de la válvula dorada pasa a tinta fija |
| `9da2ba3` (2) | «Incluir en el PDF» de punta a punta: **funciona, y no se cambió una línea** |
| `5033a47` (3) | las reglas de la transposición pasan a ser las del 3D de la pestaña; la obstrucción subaórtica se dibuja; **el dibujo viejo NO se retira** |
| `c76e161` (4) | el inventario de las siete pestañas, y el Fallot y la coartación conectados |
| `0c664af` (5) | la estenosis pulmonar y las dos estenosis aórticas |
| `b5c8c2f` (6) | el defecto AV, Ebstein y Fontan, y las reglas de conjunto |
| `a336661` (7) | la verificación de conjunto: 92 escenas, el A/B del PDF de cuatro estudios |
| `b131e64` (8a) | cobertura: seis casos nuevos, TC-693 a TC-698 |
| `aca82a3` (8b) | los seis en verde: tres defectos propios que la corrida destapó |
| **éste** (8c) | documentación, mapa, pendientes y sello |

### Lo que cerró

- **El esquema negro, con su causa en una línea**: `--card` no existe en esta aplicación, así que
  un `fill="var(--card)"` de atributo cae en el negro heredado. 53 elementos negros por cruce en
  los 16 cruces, contraste 1,32 → **0 negros y 5,93**. El esquema del PDF estaba igual de roto.
- **Un segundo defecto del esquema, preexistente**: la rama del switch auricular reasigna un
  objeto declarado `const` y **abortaba el dibujo entero**.
- **Las reglas de la transposición**: estaban equivocadas en cuatro de las cinco variantes.
  160 escenas, **0 diferencias sin obstrucción** (HEAD tenía 23).
- **Las siete lesiones conectadas**: Fallot, coartación, estenosis pulmonar, las dos aórticas,
  defecto AV, Ebstein y Fontan. 92 de 92 escenas iguales a «Explorar».
- **La única base con su orden de prioridad**, medida en los diez pares.
- **La línea que se contradecía**: decía «todas dibujadas» al lado de «no se dibujan juntas».

### Lo que NO se hizo, y por qué

- **El dibujo de la transposición no se retiró** (3e): la equivalencia del **esquema de
  circulación** no cierra — son dos dibujos distintos, con tamaños de letra, rótulos y sentidos de
  flecha diferentes, 0 de 25 escenas iguales. → `P13-c` y `P14-d`.
- **Cuatro casillas del dibujo** que ninguna pestaña puede encender → `P14-b`.

### Los denominadores

Suite, Semgrep **124 WARNING / 0 ERROR**, Excel **441** columnas, censo de campos **994 y 1010**
según la escena, **sin huérfanos nuevos**, celular **59 a 360 px y 67 a 390 con 18 ALTA** en cada
ancho —idéntico a HEAD—, **34 de 34** mutaciones dirigidas muertas con md5 idéntico antes y
después, y **cero campos guardados nuevos y cero columnas de Excel**.

---
> **Un solo archivo, un bloque por tanda, para que otra herramienta lo lea.** Cada bloque trae el
> nombre de la tanda, su fecha, los códigos y títulos de sus commits, tres líneas de qué cambió y
> lo que quedó pendiente. Creado por la tanda **CONG-2A** (punto 5b).
>
> ⚠️ **NADA DE LO QUE HAY ACÁ SE INVENTÓ.** Los códigos, los títulos y las fechas salen de
> `git log`; el «qué cambió» y los pendientes, de las secciones de «Estado vigente» de
> `CLAUDE.md` y de `docs/PENDIENTES.md`. Lo que esas dos fuentes no dicen, acá no está.
> ⚠️ **Y NO REEMPLAZA A `CLAUDE.md`:** la bitácora de cada tanda —qué se midió, qué premisa
> resultó falsa, qué trampa se pagó— sigue en «Estado vigente» y en `docs/HISTORIAL_CLAUDE.md`.
> Esto es el índice.
>
> **Cómo se agrega un bloque:** al cerrar una tanda, se copia el molde de abajo con sus commits
> tal como los imprime `git log --format="%h|%ad|%s" --date=short --reverse`, y se escriben las
> tres líneas y los pendientes. El archivo va en orden cronológico, el más nuevo al final.

---

### Segunda mitad — commits 6 a 10 (2026-11-03)

| commit | qué |
|---|---|
| `ca412db` 6 | **MCA**: dos columnas de criterios del eco, tres de categorías, conclusión a la derecha, cuatro globos. La zona no ecocardiográfica a todo el ancho **por medición** |
| `7db905a` 7 | **Fallot**: tres globos y conclusión a la derecha. La disposición en tres columnas **PARADA**; el recuadro que se contradecía, retirado |
| `6bb3e71` 8a | **Estenosis subaórtica**: los **DOS** cortes rotulados medio y pico, cada uno con guía, hoja, folio y condición |
| `11ccfe7` 8b | **Estenosis supravalvular**: ídem, con la salvedad de que la guía no publica recuadro propio |
| `27aa986` 9 | **Arritmia ventricular**: primera sección, «Limpiar», tarjeta, valor nuevo «Parada cardíaca recuperada», espejo condicional de MCH |
| `ae9d1b4` 9b | **El arreglo estructural**: la mudanza rompía las dos sub-pestañas y MCA cerraba un div de más |
| `9691de6` 10 | **PSAP, PmAP y PDAP** en 25 rótulos de pantalla |
| `6dff25f` 10b | los tres rótulos que el censo de origen no encontró y sí el caso |
| — 11 | cobertura y documentación |

**Lo que se midió:** A/B por commit contra el árbol anterior, **cero** diferencias de superficie
firmada en los commits 6, 7, 8a, 8b y 10, y en el 9 la **única** diferencia es la descripción del
valor nuevo. **33/33 mutaciones muertas.** Cinco casos nuevos, **TC-628 a TC-632**.

**Lo que quedó parado:** la disposición en tres columnas de Fallot (**P3-i**), y ocho cosas más
en `docs/PENDIENTES.md` → **P3-i** a **P3-p**.

## PANT-3 — los botones CIA y CIV, el esquema de la TGA, el corazón maestro, MCH, MCA, Fallot, las dos estenosis aórticas, la arritmia ventricular y los rótulos de presión (2026-11-02 y 03)

**Veinticinco commits** —los once de la orden, hechos enteros, más los de cobertura, los de
cierre y los de documentación—. Las horas de cada uno salen de `git log`, no de una estimación. Línea base al abrir:
`origin/main` = `HEAD` = **`efce508`**, sello `v20261102-2051`, md5 `8af4c80b`, pendrive
`DISK_IMG` montado. Al cerrar: sello **`v20261103-0256`**, md5 **`0422963d`**.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| commit | qué | estado |
|---|---|---|
| `5504f6d` | **1** — los botones CIA y CIV marcan la lesión y la llevan al informe | cerrado y verificado |
| `bc363f6` | **2** — los rótulos del esquema de la TGA y su ⓘ sin el cartel | cerrado y verificado |
| `eeb3ccf` | **3** — el censo de los carteles de «revisión pendiente» y lo que se retiró | cerrado y verificado |
| `75b555f` | **4** — el botón «3D» del corazón maestro, fase 1 | cerrado y verificado |
| `15098a5` | **5** — la pantalla de MCH en tres columnas | cerrado y verificado |
| `ca412db` | **6** — la pantalla de MCA | cerrado y verificado |
| `7db905a` | **7** — la pantalla de Fallot | cerrado; su disposición en tres columnas, PARADA → P3-i |
| `6bb3e71` · `11ccfe7` | **8a** y **8b** — estenosis subaórtica y supravalvular aórtica | cerrado y verificado |
| `27aa986` · `ae9d1b4` | **9** y **9b** — el módulo compartido de arritmia ventricular, y el arreglo estructural | cerrado y verificado |
| `9691de6` · `6dff25f` | **10** y **10b** — los rótulos PSAP, PmAP y PDAP | cerrado; una fila PARADA → P3-q |
| `69bda9e` · `71a340d` · `db0564d` · `6bb1732` · `7fe47b5` · `e97cd34` | **11** — cobertura y documentación, en cinco tramos | cerrado |
| `cfe6079` | **4b** — el pie del corazón maestro es dueño de su `display` | cerrado y verificado |
| `a0d6f8d` | **12** — el rótulo del TEP que se decía dos veces, y los once rojos de la corrida completa | cerrado y verificado |
| `901748a` | **13** — la sonda de dos motores medía sobre dos denominadores de cero | cerrado y verificado |
| `be55fa0` | **14** — la condición que pedía más que la orden, y el paso 43 de la guía | cerrado y verificado |

**Lo que más pesó, en una línea cada uno:**
- el botón «CIA» no significaba nada y `showTab` lo desmarcaba al cambiar de pantalla, porque
  barre `.active` de todo `.tab-btn`; hoy es un dato del estudio que viaja con él;
- los rótulos del esquema: **61 cruces desnudos y 14 rótulos pisados → 0 y 0**;
- el censo de «revisión pendiente» encontró **una sola** frase visible, y se reescribió en vez de
  borrarse porque su mitad informativa evita un error;
- el corazón maestro **no dibuja nada nuevo**: presta el recuadro que ya existía;
- la pantalla de MCH pasa de **1287 a 939 px** a 1440, con el censo de ids intacto;
- el commit 9 **cortó el documento por el medio** —se llevó el cierre de `#tab-congenitas` y la
  apertura de `#tab-congenitas2`—, y lo gritó la propia app por consola; hoy el módulo se extrae
  por **balance de etiquetas** y el defecto lo fija **TC-631 (H)**;
- la fila del TEP se leía **«PSAP  PSAP 45 mmHg»**: es la única parada del commit 10, y la
  encontró **TC-519 (O6)**, un caso de otra tanda.

**Cuatro fuentes leídas en imagen**, con su regla de folio comprobada en el pie impreso: ESC 2022
(Zeppenfeld), hoja 66 → folio 4062; AHA/ACC 2024 (Ommen), hojas 9 → e1247 y 29 → e1267; más las
cuatro hojas de los cortes de la obstrucción subaórtica.

**Al cierre:** suite **641/647**, con **647 de 647 ejecutados** en doce lotes y en una sola pasada;
rojos **TC-223, TC-376, TC-390, TC-406** y los dos intermitentes declarados **TC-551** y
**TC-557**, ninguno nuevo. **33/33 mutaciones dirigidas muertas.** **Campos guardados 1002 →
1004**, los dos autorizados. **Excel 441** columnas con las mismas claves. **Semgrep 124 WARNING /
0 ERROR.** **Celular 59 a 360 px y 68 a 390, con 17 ALTA.** **Dieciséis cruces de dos motores sin
una diferencia entre ellos.** `index.html` **11,09 MB / 155.230 líneas**; el diff son **1.219
líneas agregadas y 221 quitadas** contra `efce508`.

**Declarado y no arreglado:** `docs/PENDIENTES.md` → **P3-a** a **P3-s**, con **P3-h** y **P3-q**
cerrados. Guía de prueba manual en **43** pasos en `docs/GUIA_PRUEBA_PANT3.md`.

## TANDA NOCTURNA, Parte A — «A» · 2026-10-30

- `427aa06` A1: el esquema de la orejuela al lado de los campos, y los dos rotulos que se pisaban
- `6b589b6` A2: el esquema se mueve con el latido, y el cuadro que el medico elige gana
- `42c4ccb` A3: el globo de «Orejuela izquierda» se reescribe con otro enfoque
- `b9f824d` A4: borrar un estudio se lleva tambien sus videos y sus cineloops (cierra IMG-a)
- `08dd2e9` A3-b: la tarjeta de un globo deja de poder ser mas alta que la pantalla
- `4e47037` A5: TC-551, las catorce mutaciones, la documentacion y el sello de la Parte A

**Qué cambió.** El esquema de la orejuela pasó a estar al lado de los campos y dejó de pisar sus
propios rótulos; gana el cuadro que el médico elige y se anima con el latido. Borrar un estudio
recoge además sus videos y sus cineloops, que no tenían recolector. Y una tarjeta de ⓘ ya no
puede ser más alta que la pantalla.

**Pendiente.** `NOC-A-a` a `NOC-A-h` — entre ellos, el chorro de insuficiencia es central siempre
porque el velo afectado no existe en la app, y dos fuentes que la orden nombraba y no están en la
biblioteca.

---

## TANDA NOCTURNA, Parte B — «B» · 2026-10-30

- `9e70ba6` B1: el TRIV del VD tambien en las referencias de VD/AD, como dato de referencia
- `779902a` B2: el indice de tamanio aortico se calcula solo, y el iDA se publica con un decimal
- `9d422ca` B3: la aortopatia hereditaria publica el sindrome, el diametro y «dilatada», y nada mas
- `9c479cc` B5: TC-552, las catorce mutaciones, la documentacion y el sello de la Parte B

**Qué cambió.** El índice de tamaño aórtico se calcula solo y sólo se publica en Turner. El
informe firmado de una aortopatía hereditaria dejó de llevar la recomendación con su clase, su
nivel, su tabla y su folio: de cinco escenas que publicaban una clase a cero en diez.

**Pendiente.** `NOC-B-a` a `NOC-B-g`. El commit **B4 no se hizo**: son dos cambios clínicos sobre
el papel firmado —cortes nuevos por sexo para la unión sinotubular y la ascendente— y empezarlo
sin poder cerrarlo habría dejado un cambio clínico a medias.

---

## TANDA CORRECCIONES — «COR» · 2026-10-30

- `1853085` COR-1: el informe de la orejuela publica las medidas y ningun veredicto de aptitud
- `48461eb` COR-2: un solo corte de 75 ms para el TRIV, y la frase de elementos a favor de HTP en tres formas
- `03e8919` COR-3: la grilla de VD/AD en tres columnas de seis, simetrica y sin huecos
- `b9493e8` COR-4: la raiz cargada en AI/VI se VE en la pantalla de Marfan, y Turner dice que le falta
- `37f2bf2` COR-5: «Incluir en el PDF» funciona siempre, es un interruptor y es independiente de Config
- `67c6f7d` COR-6: el esquema de la orejuela portado de la demo, sin reinterpretar
- `ac5d1b4` COR-7: TC-553, las veinticuatro mutaciones, la documentacion y el sello

**Qué cambió.** El informe firmado dejó de declarar a un paciente «no apto para cierre
percutáneo». El TRIV quedó con un corte único de 75 ms y un dueño único de la frase de elementos
a favor de hipertensión pulmonar. Y «Incluir en el PDF» de la orejuela, que no incluía nada
—cero imágenes con Config prendido y apagado—, pasa a poner el esquema como slot.

**Pendiente.** `COR-a` a `COR-g`. Dos frases de conducta quedan reportadas y sin tocar, y el
cuadro de referencias de VD/AD no se reordenó.

---

## TANDA AJUSTES-1 — «AJ1» · 2026-10-30

- `612dd82` AJ1-1: la orejuela sin recomendaciones ni ruido
- `05569e8` AJ1-2: el PDF sin repetir la orejuela, y la VAB con su resumen al costado
- `cc6e0fd` AJ1-3: el EN SUMA nombra la valvula aortica bicuspide
- `3f6e436` AJ1-4: la frase del gradiente, con su fuente leida en imagen
- `ed321eb` AJ1-5: la fila de miniaturas de lo que va al PDF
- `ad0067f` AJ1-6: TC-554, las catorce mutaciones, la documentacion y el sello

**Qué cambió.** Con una bicúspide cargada y nada más, el EN SUMA decía «Estudio sin alteraciones
estructurales ni funcionales significativas»: hoy la nombra. El PDF dejó de repetir la orejuela y
la fila de miniaturas muestra lo que va al papel, con su ✕ para quitarlo.

**Pendiente.** `AJ1-a` a `AJ1-g`. El orden de los diagramas en la fila se paró: reordenarlos
exige inventar y persistir un orden, o sea un campo guardado nuevo.

---

## TANDA AORTA-2 — «AO2» · 2026-10-30

- `13a7e58` AO2-1: los otros segmentos de la Figura 5 — la union sinotubular y la aorta ascendente por sexo
- `fa7c865` AO2-2: la bicuspide y la coartacion — el EN SUMA, los tres textos de pantalla y los umbrales
- `2e61d47` AO2-3: la Evidencia de la bicuspide con la Tabla 68 y sus nueve factores en tres estados
- `5cc2a36` AO2-4: TC-555, las catorce mutaciones, los trece casos adaptados y la documentacion

**Qué cambió.** Una unión sinotubular de 34 mm en una mujer salía «Aorta torácica de calibre
normal» en el informe firmado: hoy los dos segmentos se gradúan por sexo con los valores de la
Figura 5. Las seis casillas de factores de riesgo de la bicúspide salieron de la pantalla y sus
nueve factores pasaron a tres estados en la Evidencia.

**Pendiente.** `AO2-a` a `AO2-g`. La línea integrada del EN SUMA de la coartación y
`coaConclusion().txt` siguen publicando clase y folio.

---

## TANDA D2 — «D2» · 2026-10-30

- `1866fd2` D2-1: la calculadora no clasifica sin farmaco elegido
- `f973566` D2-2: las seis columnas de la Tabla 4 — anti-VEGF, BCR-ABL, mieloma y RAF/MEK
- `1c03919` D2-3: las tablas A y C de HFA-ICOS se dibujan desde el dueno que clasifica (D-c)
- `8c198a8` D2-4: el monitoreo de inmunoterapia y de anti-VEGF (D-g)
- `420a67b` D2-5: TC-556, las quince mutaciones, los catorce casos adaptados y la documentacion

**Qué cambió.** Con el selector de fármaco vacío la calculadora de riesgo cardiovascular
clasificaba igual, y el informe firmado publicaba «riesgo alto» sobre un paciente sin tratamiento
elegido. Las seis columnas de la Tabla 4 entraron enteras y las tablas A y C dejaron de
contradecir al dueño que clasifica.

**Pendiente.** `D2-a` a `D2-g`. La tabla B no se tocó: agrupar fármacos en bandas no tiene
equivalente en la Tabla 4.

---

## TANDA AJUSTES-2 — «AJ2» · 2026-10-30 y 31

- `ed6ab4d` AJ2-1: la coartacion en el papel, sin recomendaciones y sin guias
- `3e40fbb` AJ2-2: todo diagrama incluido se guarda con el estudio y aparece en Guardados
- `8376605` AJ2-3: la orejuela que «a veces queda y a veces no» en el PDF — determinista
- `26e7dd3` AJ2-4: el ⓘ de la fila de miniaturas y «Manga de viento» sin riesgo
- `93cc85c` AJ2-5: el ⓘ del TRIV en VD/AD y en el Doppler tricuspide
- `aff0b87` AJ2-6: el barrido del papel — las DOS conductas que quedaban
- `07ffe05` AJ2-7: TC-557, las dieciocho mutaciones, los siete casos adaptados y la documentacion

**Qué cambió.** El informe firmado de una coartación mandaba a medir el gradiente pico-pico
invasivo y citaba la guía con su figura y su folio: hoy describe. Con Config prendido y cuatro
diagramas incluidos, el estudio guardado quedaba con cero imágenes y cero esquemas. Y el barrido
de las cuatro superficies encontró cinco menciones de conducta, de las que se retiraron dos.

**Pendiente.** `AJ2-a` a `AJ2-g`. `congenitas-otros.md` quedó a 500 bytes del techo y la
coartación vive ahí.

---

## TANDA IMÁGENES-3 — «IMG3» · 2026-10-31

- `f6e3197` IMG3-1: el visor de «Imagenes guardadas» reproduce el video en bucle y se agranda
- `69c9bff` IMG3-2: el PPT con video — el cuadro fijo, el aviso de 100 MB y el de privacidad
- `92ba745` IMG3-3: el motor de tercios de las hojas de diagramas del PDF
- `d172624` IMG3-4: la linea de texto de cada diagrama
- `822a261` IMG3-5: la CIA debajo de su texto (R-4) y las capturas al final (R-5)
- `197df0d` IMG3-6: la comparacion con la demo aprobada y la cobertura de la Parte B
- `6c8dc0f` IMG3-7: la capsula de la coartacion en la app, sin guia ni conducta
- `2ea773e` IMG3-8: las dos citas que quedaban en el papel
- `0eecc32` IMG3-9: el PPT de congenitas sin guia, sin clase y sin conducta
- `c5dc409` IMG3-10: cobertura y documentacion de toda la tanda; la PARTE D declarada y no hecha

**Qué cambió.** El estudio de prueba del médico pasa de cinco hojas de PDF a tres y sus diagramas
de cinco hojas a una, con un motor de tercios declarativo que no corta ningún dibujo por
construcción. El visor reproduce el video en bucle. Y el PPT de congénitas poda la guía, la clase
y la conducta, con una regla de todo o nada.

**Pendiente.** `IMG3-a` a `IMG3-j`. La **PARTE D** —el diagrama 3D de la transposición— no se
hizo: su inventario sí, y decidió que sólo dos de los seis escenarios de la demo eran alcanzables
con los datos que la app tenía.

---

## TANDA TGA — «TGA» · 2026-10-31

- `b85f3ea` TGA-1: la cirugia realizada y el valor de anatomia d-TGA
- `0c1337d` TGA-2: el diagrama 3D de la transposicion, portado de la demo aprobada
- `7f6540b` TGA-3: la cirugia realizada en el informe y en el EN SUMA
- `61f6968` TGA-4: cobertura, documentacion, la PARTE B parada y el experimento del bucle

**Qué cambió.** El diagrama 3D de la transposición entró portado de la demo aprobada, con
three.js r128 cargada sólo al abrir la sección y con su hash SRI verificado por dos caminos. Se
agregó UN campo guardado —la cirugía realizada— y un valor nuevo de anatomía, d-TGA. La
comparación con la demo dio 20 de 20 escenarios alcanzables idénticos.

**Pendiente.** `TGA-a` a `TGA-h`. Jatene y Rastelli quedaron parados porque el informe firmado
afirmaba que el ventrículo derecho es el sistémico. La **PARTE B** —retirar del PPT la
recomendación de desfibrilador de la miocardiopatía hipertrófica— se paró porque su fuente no
estaba en la Evidencia.

---

## TANDA TGA-2 — «T2» · 2026-10-31

- `5d0d942` T2-1: Jatene y Rastelli habilitados, con el papel describiendo y no interpretando
- `1f60647` T2-2: la Evidencia de la transposicion, con sus preguntas en tres estados
- `4018b24` T2-3: la Evidencia de la comunicacion interauricular, con sus nueve preguntas
- `d902f59` T2-4: la Evidencia de la comunicacion interventricular, con sus siete preguntas
- `d6ddb02` T2-5: la Tabla 23 de la ESC 2023 entra en la Evidencia; la poda del PPT sigue PARADA
- `7fde2ff` T2-6: cobertura, documentacion, el sello y lo que quedo PARADO
- `8d37a65` T2-6b: el recuento de preguntas del panel era 26 y son 38

**Qué cambió.** Jatene y Rastelli se publican: la decisión del médico lo resolvió por el lado del
texto —con esas dos cirugías el papel describe y no interpreta— y no del campo. Cuatro secciones
del panel de Evidencia pasaron a preguntar, con 38 preguntas de tres estados. La comparación con
la demo pasó de 20 a 30 de 30.

**Pendiente.** `TGA2-a` a `TGA2-h`. Tres campos quedan parados porque su redacción nombra el
ventrículo o la válvula sistémico. La **Parte C** se hizo a medias: la AHA/ACC 2020 que el PPT
cita no está en la biblioteca.

---

## TANDA AJUSTES-3 — «AJ3» · 2026-10-31

- `bcc333b` AJ3-1: el bucle del video entra en los DOS caminos de PPT
- `37fe3ab` AJ3-2: los botones de respuesta de la Evidencia, a 44 px tambien con mouse
- `d851260` AJ3-3: la clausula de la IT sistemica de la TGA vuelve, en el ⓘ de su seccion
- `eaea958` AJ3-4: la miocardiopatia hipertrofica del PPT describe, y la AHA/ACC 2024 entra en la Evidencia
- `ddb3fa5` AJ3-5: se parten los dos mapas que estaban al techo
- `bae00b8` AJ3-6: cobertura, documentacion, el sello y lo que quedo PARADO

**Qué cambió.** El bucle del video entró en los dos caminos de PPT, con validación estricta y
falla cerrada: si una diapositiva no valida, ninguna se escribe. Los botones de respuesta del
panel pasaron a 44 px también con mouse, lo que cerró cinco solapes reales. Y la línea de la
miocardiopatía hipertrófica del PPT describe, con la AHA/ACC 2024 leída en imagen cargada en la
Evidencia.

**Pendiente.** `AJ3-a` a `AJ3-g`. La etiqueta «AHA/ACC 2020» seguía en el informe, el EN SUMA y
el PDF, y el cuerpo que el PPT proyecta seguía nombrando guías.

---

## TANDA CONG-2A — «CONG-2A» · 2026-10-31 y 2026-11-01

- `655ffc2` CONG-2A-1: la morfologia aortica es el quinto origen de la seccion de la VAB
- `1f8d30b` CONG-2A-2: la pantalla de la TGA, campos a la izquierda y dibujo a la derecha
- `30714c9` CONG-2A-3: el 3D dentro de su recuadro, corazon normal por defecto y las comunicaciones de sus pestanas
- `ce1a6a6` CONG-2A-4: los cuatro dibujos de los criterios TEER, a la derecha de su campo
- `4894cee` CONG-2A-5a: el papel de la miocardiopatia hipertrofica describe, sin guias ni conducta
- `07b695c` CONG-2A-5b: las dos reglas fijas en CLAUDE.md y el registro de tandas
- CONG-2A-6: cobertura, documentacion, el sello y lo que quedo PARADO

**Qué cambió.** La matriz de «desmarcar» barrió los 105 selectores con opción vacía de las
diecinueve secciones de congénitas y encontró uno solo que sobrevive, en la válvula bicúspide, con
su causa en la morfología aórtica de Válvulas. La pantalla de la TGA quedó con los campos a la
izquierda y el dibujo a la derecha, el 3D dentro de su recuadro y con el corazón normal por
omisión, y los cuatro dibujos de los criterios TEER pasaron a la derecha de su campo. Y el papel
de la miocardiopatía hipertrófica dejó de nombrar guías, clases y la recomendación del
desfibrilador.

**Pendiente.** Ver el bloque de esta tanda en `docs/PENDIENTES.md`.

---

## TANDA POP-A — «POP-A» · 2026-11-01

- `162aa9d` POP-A-1: las tres columnas independientes del posoperatorio y sus rotulos
- `49864a0` POP-A-2: un solo campo «Elegir farmaco» y el azul de metileno
- `3561bf9` POP-A-3: asistencia, monitoreo en columnas y los datos hemodinamicos
- `67038f5` POP-A-4: cirugias combinables, valvulas operadas y drenajes
- `d1bd8ad` POP-A-5: una sola tarjeta «Eco y POCUS», con el derrame pericardico por su dueno
- `bc1ad49` POP-A-6: la disposicion de abajo, con el dibujo identico a HEAD
- POP-A-7: cobertura, documentacion, el sello y lo que quedo PARADO

**Qué cambió.** La pestaña de posoperatorio pasó de una pila de seis tarjetas —2096 px a 1440 px
y 2857 a 1000, medido— a **tres columnas independientes**, cada una su propio contenedor flex, con
el corte sobre la ventana en 900 px. El monitoreo dejó de ser un acordeón y es una tarjeta fija
con el Swan en tres columnas agrupadas y el PiCCO en dos. Las once casillas de fármacos pasaron a
**un panel absoluto** que se abre desde un botón único y no empuja nada, con el **azul de
metileno** como fármaco nuevo: sin unidad, sin fórmula por peso, fuera del patrón y fuera del
dibujo. «Tipo de cirugía» pasó a **cuatro casillas combinables** con el estudio viejo que se lee y
no se reescribe, más las cuatro válvulas operadas con su tipo tomado de Válvulas y los tres
drenajes. El eco y el POCUS quedaron en una sola tarjeta, el derrame pericárdico ganó una segunda
puerta a su dueño, y abajo el dibujo quedó a media pantalla con las características y la
conclusión a su derecha.

**El dibujo del esquema no se tocó**, y está verificado nodo por nodo contra `47ff639`: 77 nodos,
firma del SVG idéntica, `viewBox` idéntico. Eso es la tanda POP-B.

**Dieciocho campos guardados nuevos**, todos de la lista autorizada, y **Excel 441 → 441**.

**Pendiente.** Ver el bloque de esta tanda en `docs/PENDIENTES.md` → **PA-a** a **PA-i**.

---

## POP-B — arreglos de POP-A y la primera mitad del dibujo del posoperatorio (2026-11-01)

- `dbdc5bf` POP-B-1: el boton «Integrar al informe» del posoperatorio ya dice por que no puede
- `a7662ba` POP-B-2: el tipo de una valvula operada son SOLO las protesis, y el papel no dice una nativa
- `423eb8a` POP-B-3: el conteo de farmacos cuenta las filas, no las casillas mas la asistencia
- `1469c7b` POP-B-4: Pleura y pulmon a ancho completo, y el eco con el VD al lado
- `7bd3e14` POP-B-5: el inventario del dibujo, los textos sin superponerse y el derrame pleural dibujado
- `5b43c4a` POP-B-6: el puente, la malla de la aorta y los tres drenajes
- `a0850ca` POP-B-7: las cuatro valvulas operadas con su tipo y su latido
- POP-B-8: cobertura, documentacion, el sello y lo que quedo PARADO

**Qué cambió.** El botón «Integrar al informe» del posoperatorio **conserva el `title` que dice
por qué no puede integrar** —`_amiloAvisoPintar` se lo borraba 220 ms después, en los ocho árboles
medidos—. El tipo de una válvula operada ofrece **sólo las prótesis** que su dueño tiene, con una
morfología nativa queda en «elegir tipo» y lo **avisa** nombrándola, y el **papel ya no describe
la cirugía con una morfología nativa**. El contador de fármacos cuenta **las filas** y no las
casillas más la asistencia. «Pleura y pulmón» salió a una tarjeta de **ancho completo** debajo de
las tres columnas y la ecocardiografía quedó al lado del ventrículo derecho: la columna más alta
bajó de **1228 a 647 px**.

**Y el dibujo ganó cuatro capas.** El derrame pleural pasó de una elipse igual para los tres
grados a un **nivel de líquido** que sube con el grado, recortado con la misma ruta que dibuja el
pulmón. Entraron el **puente aortocoronario**, la **malla del injerto de aorta**, los **tres
drenajes** y las **cuatro válvulas operadas** con su tipo —mecánica, biológica o anillo punteado
sin tipo— latiendo con la **frecuencia cargada**, la aórtica y la pulmonar en sístole y la mitral
y la tricúspide en diástole. Y los **tres textos que se superponían** dejaron de hacerlo: cero
superposiciones y cero textos fuera del lienzo en treinta escenas.

**Ningún campo guardado nuevo, ningún id cambiado y Excel en 441 columnas.** El papel sólo se
mueve donde la orden lo autoriza: una válvula operada con morfología nativa pasa de
«tricúspide — Mixomatosa» a «tricúspide — sin tipo consignado».

**Pendiente.** Ver el bloque de esta tanda en `docs/PENDIENTES.md` → **POPB-a** a **POPB-g**.

---

## MARFAN-1 — la tarjeta de criterios con el artículo original (2026-11-01)

**Siete commits.** `8d95df3` (1, el score del Box 2 y los diecinueve campos) · `31ee701` (2, las
siete reglas del Box 1) · `b032969` (3, el papel describe los rasgos) · `7d39fb9` (4, la pantalla
y el globo de «Conducta aórtica») · `b98ae7a` (5, un globo por rasgo) · `aeeae9e` (6, la figura
que se transforma) · el de cobertura y documentación.

Al empezar, `origin/main` = `HEAD` = **`27a917d`**, el cierre de POP-B, ya publicado, con sello
`v20261101-0834` y md5 `b6e61443`. **El push lo corre Maicol.**

**Qué hizo:** corrigió la tarjeta de criterios de Marfan con el artículo original (Loeys 2010),
leído en imagen; convirtió sus rasgos en diecinueve campos del estudio; implementó las siete
reglas del Box 1 sólo en pantalla; hizo que el papel describa los rasgos sin la regla; reordenó
la pantalla; agregó veintiún globos con la definición del artículo; y portó la figura que se
transforma desde la demo del médico.

**Qué dejó pendiente:** `MF1-a` a `MF1-h` en `docs/PENDIENTES.md` — el Z que no es campo
guardado, las reglas 3 y 6 con el formulario vacío, las otras cinco categorías del artículo, el
lado del neumotórax, lo que la figura todavía no tiene, la Evidencia de aortopatías, los dos
mapas al techo y la segunda mitad del caveat.

**Dónde está todo:** `docs/mapa/marfan1-ghent.md` (mapa nuevo, 11,1 KB) y
`docs/mapa/tests-fichas-586.md` (fichas, archivo propio).

---

## MARFAN-2 — la pantalla de Marfan, su tarjeta y el Z de la raíz (2026-11-02)

**Cinco commits.** `23212e2` (1, la sección en columnas) · `b626253` (2, la tarjeta en una sola
pantalla) · `92b1cda` (3, la conclusión sin indicaciones) · `0d2217d` (4, el Z) · el de cobertura
y documentación. Al empezar, `origin/main` = `HEAD` = **`40fb624`**, el cierre de MARFAN-1, ya
publicado, con md5 de `index.html` **`05086dab`** y el pendrive `DISK_IMG` montado.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Qué hizo:**
1. La sección en dos columnas —síndrome y factores a la izquierda, los dos diámetros a la
   derecha— y el texto largo de la guía al globo de la sección.
2. La tarjeta de criterios **de 1307 px con 538 de scroll interno a 826 sin ninguno**, en tres
   bandas con la figura a la derecha; los globos **de veintiuno a cuatro**, con el glifo estándar
   de la app, sin perder una sola de las diecinueve definiciones; los selectores sin texto
   cortado y el puntaje de la **opción elegida**; las reglas en una línea.
3. La conclusión en **cuatro filas ordenadas** y la pastilla diciendo si **cumple** o **no cumple**
   los criterios en vez de indicar una cirugía — ampliación de la regla fija: la pantalla tampoco
   da indicaciones.
4. El **Z de la raíz** como campo guardado que viaja con el estudio, con las reglas 1, 2, 3 y 7
   leyéndolo también sobre un estudio archivado.

**Qué PARÓ y por qué:** el **Z calculado**, porque el artículo de Devereux 2012 **no está en la
biblioteca** —censado por contenido sobre los 245 PDF, con control positivo—, y porque lo que el
Loeys cita para ese método es su referencia 13 (Roman 1989), que tampoco está. Y la **nota del
Laboratorio**, que quedó vencida pero está fuera del alcance de la orden.

**Qué dejó pendiente:** `MF2-a` a `MF2-h` en `docs/PENDIENTES.md`.

**Dónde está todo:** `docs/mapa/marfan2-pantalla-z.md` (mapa nuevo, 12,4 KB) y
`docs/mapa/tests-fichas-591.md` (fichas, archivo propio).

---

## POP-C — el posoperatorio terminado, Marfan y el dibujo al PDF · 2026-11-02

**Commits** (`git log --format="%h|%ad|%s" --date=short --reverse`):

```
4593686|2026-11-01|POP-C-1: el selector del tipo de valvula operada sigue a Valvulas
afdd4da|2026-11-01|POP-C-2: la linea de Marfan dice solo lo positivo, y el Z de la raiz se calcula
7356d94|2026-11-01|POP-C-3: la hemodinamica del posoperatorio con el consenso de shock
20b164a|2026-11-01|POP-C-4: integrar con cualquier dato, y los tres avisos que salian sin color
e14e17a|2026-11-01|POP-C-5: las valvulas del dibujo son las de la demo v9, con su latido
e2a794b|2026-11-01|POP-C-6: los chorros de insuficiencia, sincronizados con su valvula
3093691|2026-11-01|POP-C-7: los cateteres del Swan y del PiCCO en el dibujo
8f50dc6|2026-11-01|POP-C-8: las cavidades siguen al dato medido, y el anillo del derrame al tamano
4fe6947|2026-11-01|POP-C-9: los trazados de TAPSE y de E/A dentro de las cavidades
1e3514e|2026-11-01|POP-C-10: el esquema del posoperatorio entra al PDF
```
(más el commit 11, de cobertura y documentación.)

**Qué hizo:**
1. **El selector del tipo de válvula operada** sigue a Válvulas: el sentido Válvulas →
   posoperatorio **no funcionaba en ninguna de las cuatro** —ni al poner la prótesis, ni al
   cambiarla, ni al sacarla— porque `popCxVSync` tenía un solo llamador, `popSync`, que el
   barrido de espejos excluye a propósito.
2. **La línea de Marfan** escribe sólo lo positivo, y **el Z de la raíz se calcula** con la
   ecuación de Devereux 2012, leída en imagen: cierra **MF2-a**. El manual siempre gana, el
   calculado no se guarda y no llega al papel.
3. **La hemodinámica del posoperatorio** con el consenso de la SAC 2024: el corte de bajo gasto
   pasa a estricto —sólo en el posoperatorio, declarando la divergencia con Hemodinámica—, la
   precarga muestra su valor sin banda ni veredicto, el pericardio lista sus signos y los dos
   rótulos nombran de dónde vienen el patrón y los cortes del VD.
4. **«Integrar al informe» con cualquier dato** (cierra **POPB-a**) y los **tres avisos globales**
   que salían sin color (cierra **POPB-h**): el anillo del botón **no se dibujaba en absoluto**.
5. **El dibujo**: las válvulas de la demo v9 con su apertura rotatoria, los chorros de
   insuficiencia sincronizados con la fase contraria a su válvula, los catéteres del Swan y del
   PiCCO, las cavidades siguiendo al dato medido, el anillo del derrame creciendo con el tamaño
   (cierra **POPB-d**) y los trazados de TAPSE y de E/A.
6. **El esquema entra al PDF** con su casilla, su epígrafe fijo y su fila en el registro de
   diagramas (cierra **POPB-e**).

**Qué PARÓ y por qué:** el **corte de 21 mm del pericardio**, porque no existe —`DPT_VCI_PLETORA_MM`
ya vale 20 y los únicos 21 mm son de la probabilidad de HTP, que es otra guía y otro módulo—.

**Qué dejó pendiente:** `POPC-a` a `POPC-j` en `docs/PENDIENTES.md`.

**Dónde está todo:** `docs/mapa/popc-posoperatorio-marfan.md` (mapa nuevo, 17,2 KB) y
`docs/mapa/tests-fichas-595.md` (fichas, archivo propio).

---

## TANDA TGA-3 (2026-11-01) — la conclusión a la izquierda, el papel sin conductas y el esquema de circulación

**Commits:** `d2261f4` (1) · `d2cb912` (2) · `91ae620` (3) · `1c9eb6d` (4) · `60aebc3` (5) · el de
cobertura y documentación. Al empezar, `origin/main` = `HEAD` = **`96b7ff0`**, el cierre de POP-C,
ya publicado, con md5 de `index.html` **`747b6597`** y sello `v20261101-2008`. **El push lo corre
el médico: esta tanda tenía orden expresa de NO pushear.**

**Qué hizo:**

1. **La conclusión de la TGA pasa a la columna izquierda** (pedido del médico), al hueco que la
   maqueta de CONG-2A dejaba vacío bajo los campos: medido, **368 px de alto por 549 de ancho a
   1440 px** y 475 × 358 a 1000. Su contenido **no cambia** —214 caracteres en los dos árboles— y
   `#tga-fila` sigue con **dos** hijos, así que la maqueta de 900 px no se mueve.
2. **La conducta de la TGA sale del papel.** Medido en HEAD con la sección integrada:
   «seguimiento anual» salía **una** vez en el informe en cada uno de los **tres** estilos, **tres**
   veces en cada una de las **seis** plantillas del PDF y **una** en el PPT; y la rama de la
   insuficiencia tricuspídea llevaba **«(ESC 2020)»** al informe firmado. Censo de once marcadores
   por las once superficies: **381 → 0**. `tgaConclusion` gana la salida `papel`, derivada de la
   **misma** lista de partes, así que las dos salidas no pueden divergir.
3. **El esquema de circulación de la sangre**, dentro del recuadro del 3D y al lado del 3D: cuatro
   cavidades, pulmones arriba, cuerpo abajo, las dos válvulas y las comunicaciones en naranja,
   **sin selector** —lee los mismos dueños que el 3D— y **solo lectura**.
4. **Las tres cirugías** (switch auricular, Jatene, Rastelli) con su **control clínico hecho antes
   de dibujar** contra `TGA3D_CIRC`, que es de la app y no la prosa de la demo. Los seis
   recorridos **coinciden**, así que ninguno quedó parado.
5. **La TGA corregida**, el **ⓘ** del esquema y dos detalles que pidió la verificación: la rama
   `descriptivo` también devuelve `papel` —y eso **cierra una regresión del commit 2**, que había
   dejado la diapositiva de Jatene y Rastelli sin su fila de conclusión— y la tipografía mínima
   del SVG sube de 11 a 12 en el `viewBox`.

**Qué NO se movió:** ni un corte, ni un umbral, ni una clase, ni un folio. **Cero campos guardados
nuevos**, Excel en **441** columnas con las mismas claves, censo de campos idéntico, Semgrep **124
WARNING / 0 ERROR** y celular **59 / 68 con 17 ALTA**, la línea base exacta.

**Qué se declaró con su medición en vez de decidirlo:** el corte de la maqueta en **1200 px** y no
en 900 —al lado, a 1000 px el 3D quedaría en **126 px**, inservible—; el `resumen` que ya no lee
ninguna superficie; el esquema fuera del PDF; la diapositiva del PPT sin condición en la suite; la
conducta que sigue en la **pantalla** porque la orden lo pide por los dos lados; y las dos
conductas que la Evidencia no respalda.

**Qué dejó pendiente:** `T3-a` a `T3-g` en `docs/PENDIENTES.md`.

**Dónde está todo:** `docs/mapa/tga3-esquema-circulacion.md` (mapa nuevo, 16,7 KB) y
`docs/mapa/tests-fichas-601.md` (fichas, archivo propio).

---

## VAL-PPT (2026-11-02) — las opciones de plastia, TEER y TAVI, los retoques y el PPT

**Commits.** DOCE. `9da2a0e` (1) · `7f25750` (2) · `76a458a` (3) · `84e5196` (4) · `71d76a6`
(5a) · `1aa31be` (6) · `84f1941` (7) · `a0e8dd6` (8) · `2073e3e`, `aa43ecc`, `67a71b9` y
`7bd0b6a`, los cuatro de cobertura y documentación.
Sello **`v20261102-0107`**, md5 de `index.html` **`738944d2`**.
Al empezar, `origin/main` = `HEAD` = **`5ae3959`**, el cierre de TGA-3, ya publicado, con md5
**`7ff2a3f2`** y el pendrive `DISK_IMG` montado. **El push lo corre Maicol.**

**Qué hizo.**
1. Cuatro opciones nuevas —plastia y TEER en la mitral y en la tricúspide— como **valores** de
   los campos de morfología que ya existían, en sus **tres listas paralelas**, y el selector del
   posoperatorio ampliado a TAVI, plastia y TEER por construcción.
2. Los tres globos de Válvulas con lo que la fuente dice de cada tipo **y lo que no define**.
   Ningún corte nuevo.
3. El papel describe los tipos nuevos, y el EN SUMA deja de negar una mitral intervenida que es
   el único hallazgo.
4. Los tres símbolos del dibujo del posoperatorio, portados de la demo v9.
5. Las tres etiquetas del TEER salen del papel y se quedan en la pantalla.
6. El rótulo de la miocardiopatía hipertrófica pasa a 2024, verificado en imagen.
7. La disposición del PPT elige la de mayor área sin deformar, y el número pasa a ser opcional.
8. La diapositiva inicial, la final y el diseño de fondo elegible.

**Qué se paró y se reportó.** El commit 5b entero (cuatro conductas de la TGA sin respaldo en la
Evidencia), el 6a (su premisa no se reproduce), el Laboratorio y «TAVI de cambio».

**Cobertura.** Cuatro casos nuevos, TC-605 a TC-608, que caen contra HEAD por **46 condiciones y
ninguna por excepción**. **24/24 mutaciones dirigidas muertas.** **Diecisiete casos viejos
adaptados**, los diecisiete destapados por la corrida completa: nueve en el 9b (TC-13, TC-289,
TC-470, TC-471, TC-472, TC-474, TC-500, TC-502, TC-535) y ocho en el 9d —los cuatro del TEER
(TC-74, TC-86, TC-92, TC-GR-07), que exigían el veredicto en la hoja del PDF, y los cuatro del
posoperatorio (TC-580, TC-583, TC-585, TC-595)—. De ahí nacieron la condición **(E9c)** —ninguna
pieza de plastia, TAVI ni TEER encendida sobre una prótesis mecánica— y la **mutación 23** que
la mata.

**La excepción de `CLAUDE.md` que dejó de ser cierta.** Decía que las tres etiquetas del TEER
«llegan a la hoja del PDF … y se quedan». El commit 5a las sacó del papel por orden expresa de
Maicol; la primera mitad de la regla —no se tocan, siguen en la pantalla— se conserva, y la
segunda se corrigió con la medición al lado.

**Línea base al cierre.** Suite **617/623** en doce lotes, 623 de 623 ejecutados, md5 de
`index.html` idéntico antes y después (`738944d2`), pendrive verificado en las catorce
oportunidades. Rojos: TC-223, TC-376, TC-390 y TC-406 (los cuatro de siempre) más TC-182 y
TC-551 (intermitentes declarados, verdes aislados). Semgrep 124 WARNING / 0 ERROR. Excel 441
columnas. Cero campos guardados nuevos. Celular 59 / 68 con 17 ALTA. `index.html` 10,91 MB /
153.139 líneas, sello `v20261102-0107`.

**Lo que queda para el médico.** Abrir en PowerPoint los tres `.pptx` de
`~/Desktop/ceibo-ppt-valppt/` (**VP-f**) y correr el `git push`, que esta tanda tenía prohibido.
→ `docs/PENDIENTES.md` **VP-a** a **VP-j**.

**Cobertura.** TC-605 a TC-608, que caen contra HEAD por **46 condiciones y ninguna excepción**;
**23/23 mutaciones dirigidas muertas**; tres condiciones nacidas del barrido.

**Dónde está todo.** `docs/mapa/valppt-opciones-ppt.md` · `docs/mapa/tests-fichas-605.md` ·
`docs/fuentes/FUENTES.md` → «La tanda VAL-PPT» · `docs/GUIA_PRUEBA_VALPPT.md`.

---

## CORR-EVID — las correcciones de VAL-PPT y la ACC/AHA 2025 en la Evidencia (2026-11-02)

**Commits:** `b49ea1e` (1) · `696fa5f` (2) · `b617556` (4 y 5) · `c1c3f7b` (6 y 7) · el de
cobertura y documentación. Al empezar, `origin/main` = `HEAD` = **`91dd547`**, el cierre de
VAL-PPT, ya publicado, con md5 de `index.html` **`738944d2`** y sello `v20261102-0107`.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Lo que hizo.**
- **Commit 1** — el EN SUMA nombra siempre la válvula reparada, con su insuficiencia en la misma
  línea y sin repetirla aparte. Dueño único `valvRepSuma`; la pasada de VAL-PPT-3 se retira.
- **Commit 2** — PARADO tras medirlo: el dato SÍ llega al dibujo y los cuatro símbolos son
  distintos. La comparación sobre el **SVG que renderiza la app** contra la demo v9 da **8 de 8
  iguales**. Lo que falta es la casilla de válvula operada, que es una decisión de diseño.
- **Commit 3** — PARADO tras medirlo: la fila del conteo **ya decía 2024**. Lo que el médico ve es
  la tarjeta de criterios, que es otra superficie.
- **Commits 4 y 5** — el molde de «una pregunta, una guía» (`IND_GUIA_LBL`, `_indPregNota`,
  `acc2025achd`) y la Evidencia de la transposición con las **dos** guías: 18 + 12 + 12 + 8
  preguntas.
- **Commits 6 y 7** — la Evidencia de la comunicación interauricular y de la interventricular, 14
  preguntas cada una, con tres notas de tramo y dos diferencias de clase declaradas.
- **Commit 8** — PARADO: de las cuatro conductas de la pantalla de la TGA, dos quedan respaldadas,
  una parcialmente y una no.

**Lo que dejó declarado:** `CE-a` a `CE-g` en `docs/PENDIENTES.md`.

---

## TGA-4 — el PDF de la transposición, el panel compacto y la conclusión descriptiva (2026-11-02)

**Commits:** `8294072` (1) · `ca110fa` (2) · `4873668` (3) · `30adbbe` (4) · `38df3b4` (5) · el de
cobertura y documentación. Al empezar, `origin/main` = `HEAD` = **`7f7d5ec`**, el cierre de
CORR-EVID, ya publicado, con md5 de `index.html` **`16cf562a`** y sello `v20261102-1206`.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Lo que hizo.**
- **Commit 1** — tres retoques del papel firmado: el prefijo «Segun la guia: » sale del recuadro
  de las **nueve** hojas de congénitas que lo emitían (la plantilla es compartida); la cláusula
  «complicación esperable en la ccTGA» sale del bloqueo auriculoventricular, porque esa rama la
  recorren tres anatomías y en dos nombraba otra; y la caja «Tricúspide / PSAP» del PDF nombra la
  **válvula** pulmonar cuando hay datos, con el mismo arreglo que el bloque ya le había hecho a
  la **vena** pulmonar.
- **Commit 2** — el esquema de circulación entra al PDF **al lado del 3D y con el mismo botón**.
  Pre-rasterización con el patrón del posoperatorio; el motor de tercios no se toca. Cierra la
  mitad de PDF de **T3-c**. Dos defectos los encontró la propia medición: el esquema de la vista
  de **referencia** se rasterizaba, y generar el PPT y enseguida el PDF **perdía** el esquema.
- **Commit 3** — el panel de Evidencia de la transposición, compacto: una línea por pregunta con
  tres estados «Sí | No | ?», etiqueta corta de guía, el detalle en el ⓘ debajo de la fila,
  contador, lista de lo contestado que sí, la frase del pie **una** vez, dos columnas por ancho de
  **panel** con su botón, y cuatro grupos sólo en el switch auricular. La causa de los 104 px por
  pregunta no era la prosa —ya estaba plegada— sino que los dos botones se apilaban en 60 px.
- **Commit 4** — la conclusión de **pantalla** de la transposición pasa a descriptiva; cierra
  **T3-e**, **T3-f**, **VP-a** y **CE-d**. Y el corte de **50 mmHg** se buscó en las dos guías
  completas y se **PARÓ**: existe para la estenosis subaórtica en la ACC/AHA (pico ≥50, texto de
  apoyo sin clase) y la ESC 2020 lo **bajó** a media ≥40; en el capítulo de la transposición no
  hay ningún número.
- **Commit 5** — la CIA y la CIV con el mismo molde compacto. La bicúspide, que comparte el molde,
  **no se movió**: medido.

**Lo que dejó declarado:** `T4-a` a `T4-h` en `docs/PENDIENTES.md`, incluida la decisión del
médico sobre los símbolos de las válvulas del posoperatorio, que se quedan como están.

---

## PANT-2 (2026-11-02) — el color del esquema en el PDF, el ⓘ del panel, las dos columnas y las frases de la TGA

**Seis commits de los trece que la orden pide.** Base: `d3f42b0` (cierre de TGA-4), sello
`v20261102-1645`, md5 `c96543c6`. **El push lo corre el médico: esta tanda tenía orden expresa de
NO pushear.**

| commit | qué |
|---|---|
| `b335dbf` | **corrección A** — el esquema de circulación del PDF sale con sus colores y la línea dice el escenario una sola vez |
| `b87a299` | **corrección B** — el ⓘ de una pregunta se cierra al tocar fuera, con Escape y al abrir otro |
| `26999d4` | **corrección C** — las Evidencias de más de 6 preguntas, en dos columnas y con filas compactas |
| `cba0a47` | **corrección D** — el informe de la transposición se adapta a lo cargado y escribe menos |
| `b511f1c` | **commit 1** — inventario de las congénitas, auditoría de sincronías y las dos copias de la guía (SOLO LECTURA) |
| (este) | **commit 9** — cobertura, documentación y la línea base al cierre |

**Lo que NO se hizo:** los commits **2 a 8** (MCH, el botón «3D» del corazón maestro, MCA, Fallot,
las dos estenosis aórticas, la arritmia ventricular y los rótulos de las presiones pulmonares).
**Ninguno se empezó** y ninguna línea de la aplicación se tocó por ellos; la orden prohíbe dejar
una pantalla a medias. Ver `docs/PENDIENTES.md` → **P2-a** y `docs/CONTINUACION_PANT2.md`.

### Lo que cerró, en una línea cada uno

- **A** — el esquema del PDF tenía las seis cajas con una fracción de casi negros de **1,000** y
  moda RGB(4,4,4): el marcado se rasteriza fuera del documento, donde `var(--bg)` no resuelve y
  `fill` cae en negro. Peor distancia moda-vs-pantalla **419,7 → 6,6**; contraste del texto
  **1,02 → 14,5-17,3 : 1**. El censo destapó que el esquema del **posoperatorio** también salía
  mal (113 `var()`), y el mismo arreglo lo cubre.
- **B** — la nota de una pregunta no se cerraba hasta tocar el mismo ⓘ otra vez y se podían abrir
  varias a la vez. Hoy se cierra al tocar fuera, con Escape —dejando el panel abierto— y al abrir
  otra, con `aria-expanded` siguiendo al estado.
- **C** — el panel ponía los datos del estudio a la izquierda y las preguntas a la derecha, o sea
  las preguntas en media pantalla. Hoy los datos van arriba y las preguntas debajo, en dos
  columnas: el alto baja un **32 a 36 %** maximizado y un 7 % a 390 px.
- **D** — el informe decía «Función del ventrículo derecho sistémico con disfunción moderada» y el
  EN SUMA «función del VD sistémico no consignada» con el dato vacío. Hoy nombra el hallazgo
  directo y no menciona lo que no está cargado.
- **1** — 19 secciones, 272 campos, 35 espejos, 53 frases; cinco casos de tipo 2 reportados sin
  unir; y las dos copias de la ACC/AHA 2025 **son la misma versión publicada**.

### Cobertura

**TC-619 a TC-622**, que caen contra HEAD por **29 condiciones y ninguna por excepción**.
**19/19 mutaciones dirigidas muertas**, en worktree y con md5 del árbol vivo idéntico.
**Cuatro casos adaptados**: TC-293, TC-451, TC-615 y TC-616.

---

## PANT-4 — las dos estenosis aórticas, «Task Force» fuera del papel, los textos contra su fuente, la Evidencia de aortopatías y los estadios (2026-11-03)

**Línea base al abrir:** `origin/main` = `HEAD` = **`1e4b70c`**, sello `v20261103-0256`, md5 de
`index.html` **`0422963d`**, 11,09 MB / 155.230 líneas, pendrive `DISK_IMG` montado.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| commit | qué |
|---|---|
| `da890c6` + `ff5de8c` | **1b/1c/1d** — la alineación por `subgrid`, el papel descriptivo de las dos estenosis y la conclusión de pantalla sin conducta |
| `f7e6cb2` | **1e** — la Evidencia de las dos lesiones, leída en imagen en cuatro hojas |
| `2716cdd` | **2** — «Task Force 2010» fuera del papel de la miocardiopatía arritmogénica |
| `c676ba4` | **3** — los tres textos de pantalla contra su fuente |
| `b21ad0a` | **5** — la cita de aorta reconciliada y la insuficiencia aórtica con aorta dilatada |
| `ff8c56d` | **6** — el estadio de la AHA/ACC 2020 en las dos válvulas aórticas |
| `997ed1e` + el de cierre | **7** — cobertura y documentación |

**El commit 4 no tocó una línea de la app, y es una medición la que lo para.** La premisa de
**P3-j** es falsa —PANT-3 dejó MCA **más baja**, no más alta, en los cuatro anchos y en los dos
denominadores— y la de **4b** tampoco se cumple: Fallot tiene **cinco** filas de campos y **un**
solo título de grupo. Las dos están en `docs/PENDIENTES.md` → **P4-b** y **P4-a**.

**Lo que cerró:** **P3-m** (la frase de la resonancia, con su cita) y **P3-r** (TC-502 devuelve el
estilo de informe).

**Verificación:** 27/27 mutaciones dirigidas muertas en una sola pasada; A/B por commit con PDF y
PPT generados de verdad; seis casos nuevos (TC-633 a TC-638) que caen contra HEAD por **116
condiciones y cero excepciones**; siete casos viejos adaptados.

**Dónde está todo:** `docs/mapa/pant4-estenosis-evidencia.md` (**mapa nuevo**),
`docs/fuentes/FUENTES.md` → «La tanda PANT-4», `docs/GUIA_PRUEBA_PANT4.md` (20 pasos) y
`docs/PENDIENTES.md` → **P4-a** a **P4-i**.

---

## PANT-5 — el dibujo de sobrecarga del VD, el Forrester y cinco pantallas (2026-11-03)

**Los NUEVE commits de código se hicieron enteros**, en el orden que la orden fija.

| commit | qué |
|---|---|
| `4c2fc62` | **1** — el dibujo de sobrecarga del VD en Hemodinámica, portado de la demo aprobada |
| `cd5a720` | **2** — el Forrester a la derecha de los datos, y el mensaje de lo que falta una vez |
| `e60bdcc` | **3** — la conclusión de las dos estenosis aórticas, descriptiva y sin guía |
| `6068a1c` | **4** — el derrame pericárdico y el taponamiento en cuatro columnas por tema |
| `92a7bd7` | **5** — la CIA y la CIV lado a lado, y el diagrama de bordes más chico |
| `c39635d` | **6** — la longitud de los velos mitrales, un dato con dos puertas |
| `ff77df1` | **7** — la Fallot reparada en tres columnas por tema |
| `9d65244` | **8** — constricción vs restricción, los cuatro campos de a dos |
| `b6f3a76` | **9** — los estadios de la AHA/ACC 2020 de las cuatro válvulas que faltaban |
| `bae95f6` … el de cierre | **10** — cobertura y documentación |

**Lo que cerró:** **P4-a** (la disposición de Fallot, que estaba parada por falta de grupos: esta
orden los trae), **P4-d** (la atribución a la edición AHA/ACC 2020, retirada de la pantalla) y
**P4-f** (los estadios de las cuatro válvulas).

**Lo que paró, con su medición:** la disposición en tres columnas de la mitral del ETE —exige
fundir tres acordeones con sus dos casillas de inclusión (**P5-e**)—; la profundidad de
coaptación, que es un duplicado **ambiguo** y el censo de la propia app ya lo declara (**P5-f**);
la tercera aparición del mensaje del Forrester, cuyo texto **llega al papel** (**P5-b**); y el
texto cortado de la tabla del dibujo, que **no se pudo reproducir** (**P5-i**).

**Tres premisas no se confirmaron:** la (iii) del commit 6 es **parcialmente falsa** —la etiología
y el Carpentier **ya sincronizan** en los dos sentidos y el mecanismo no tiene par (**P5-g**)—; la
(iv) no se reproduce sobre una tabla poblada; y el desplazamiento horizontal de 30 px a 899 y
900 px es **preexistente**, medido idéntico en HEAD (**P5-j**).

**Las cuatro tablas de estadios se leyeron EN IMAGEN a 200 ppp**, con su folio **comprobado en el
pie impreso de cada hoja** —regla folio = e(hoja + 71), comprobada en las cuatro y no sólo en dos
como hasta ahora—: Tabla 16 (hoja 42, e113), 17 (50, e121), 18 (57, e128) y 20 (61, e132).

**Verificación:** 30/30 mutaciones dirigidas muertas en worktree, con el md5 idéntico antes y
después; A/B por commit con PDF y PPT generados de verdad; cinco casos nuevos (TC-639 a TC-643)
que caen contra HEAD por **86 condiciones y cero excepciones**; la geometría del dibujo del VD
comparada contra la demo en **10 de 10 escenarios**.

**Línea base al cierre:** **suite 652/658**, en doce lotes cubriendo los **658 casos distintos**
(658 de 658 ejecutados), con el pendrive `DISK_IMG` verificado al abrir, en los doce lotes y al
cerrar, y el md5 de `index.html` idéntico antes y después (**`98d60651`**). Rojos: **TC-223,
TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-182 y TC-551**, los dos intermitentes
declarados; **ningún rojo nuevo**. La corrida dio 650/658 con **TC-628** y **TC-635**, los dos
míos y los dos adaptados —TC-635 **invertida**, y es el día que ese caso anunciaba—. **Semgrep
124 WARNING / 0 ERROR**, **Excel 441** columnas, **censo 1004** sin un campo guardado nuevo,
celular **58 a 360 px y 66 a 390 con 17 ALTA** (la línea base exacta), y **Chrome y WebKit
idénticos en los dieciséis cruces** con cero errores de consola. El **A/B final de 25 escenas**
da **UNA** diferencia de superficie firmada, la autorizada del commit 6. Sello
**`v20261103-1546`**, **11,22 MB / 156.792 líneas**, diff **1.164 / 152** contra `dbfc0c3`.
**Son DIECISIETE commits**: los nueve de código más ocho de cobertura y documentación.
**El push lo corre Maicol.**

**Dónde está todo:** `docs/mapa/pant5-pantallas-vd.md` (**mapa nuevo**, 14,0 KB),
`docs/fuentes/FUENTES.md` → «La tanda PANT-5» con las cuatro tablas transcritas,
`docs/GUIA_PRUEBA_PANT5.md` y `docs/PENDIENTES.md` → **P5-a** a **P5-j**.

## PANT-6 (2026-11-03 y 04) — la pantalla de CIA y CIV, el dibujo del VD, el molde de la Evidencia, la mitral del ETE y los criterios TEER

**Commits:** `f75d1cc` (1 · CIA y CIV) · `69d7e9b` (2 · el dibujo del VD) · `a238240` (3 · el molde
de la estenosis mitral) · `47b82fb` (4 · la mitral del ETE en una sección) · `36e05f6` (5 · los
criterios TEER) · `9ac2aa9` (6 · el Forrester y los dos rótulos) · `ffa1b0c` · `1b16530` ·
`9a311a6` · `460121e` (7a-7d · el molde en las otras cinco válvulas) · `3a8bf04` y los de
cobertura y documentación. Al empezar, `origin/main` = `HEAD` = **`c42d9e3`**, el cierre de
PANT-5, con md5 `98d60651`. **El push lo corre Maicol.**

**Qué cerró, en una línea cada cosa:**
- **La pantalla de CIA y CIV se rehizo entera.** Los botones ya **no** deciden la maqueta: la CIA
  siempre a la izquierda, la CIV siempre a la derecha, todos los campos habilitados, y el botón
  decide **sólo** si la lesión entra al informe. Es la decisión del médico, que midió que la
  lógica anterior no tenía sentido.
- **El dibujo del VD pasó de 110 px a 520 y su letra de 2,6 px a 12,26.** Cierra **P5-c**, y el
  dibujo no se tocó: lo que cambió es su ancho y la maqueta de la sección.
- **El molde de las secciones de válvula**, en **seis**: franja ámbar con la categoría y el
  estadio, tarjetas de datos, preguntas por tema en dos columnas y la tabla al pie.
- **La pregunta de síntomas de la estenosis mitral existe con CUALQUIER etiología.** Era el
  defecto que el médico reportó: con «Calcificada» no había ninguna, porque vivía dentro del
  bloque de la comisurotomía.
- **La morfología y las mediciones de la mitral son UNA sección de tres columnas**, con alias para
  el nombre viejo. El dibujo **no** se fundió.
- **Los dos tipos de IM del TEER se ven los dos, siempre.**
- **La frase de dato faltante del Forrester salió del papel** por sus dos caminos restantes, y se
  quedó en la pantalla. Cierra **P5-b**.
- **Los dos rótulos de la profundidad de coaptación se distinguen** —«reparación» y «TEER»— sin
  tocar un id ni un rótulo del Excel ni del papel. Cierra la mitad de **P5-f**.

**Lo que se PARÓ y se reportó, con su medición:** la Evidencia de la **válvula pulmonar** y de la
**prótesis mitral** (P6-a, con el motivo de cada una y **TC-649 (F1)** como guardián); la letra del
dibujo del VD entre 900 y ~1180 px (P6-b); la **franja rosa** de los criterios TEER, que **no se
reproduce como defecto** —tiene 50 caracteres de texto y el «paréntesis» es su borde de 3 px—
(P6-c); `vdscRotulos()`, que **no existe** (P6-d); y la sincronización de los dos campos de
coaptación, que cambiaría el criterio c4 del TEER (P6-f).

**Las fuentes:** las **CINCO tablas de estadios** de la AHA/ACC 2020 leídas **en imagen** a
220-230 ppp, con el folio comprobado en el **pie impreso** de cada hoja: Tabla 13 (hoja 20,
**e91**), 15 (34, **e105**), 16 (42, **e113**), 17 (50, **e121**), 18 (57, **e128**) y 20 (61,
**e132**). **Ningún umbral, ningún corte y ninguna clase se movió.** Las dos guías discrepan —sólo
la AHA/ACC enumera los síntomas— y **la diferencia se muestra y no se resuelve**, que es la regla.

**Verificación:** **32/32 mutaciones dirigidas muertas en UNA sola pasada**, en worktree y nunca
sobre el vivo, con el md5 idéntico antes y después; **seis casos nuevos (TC-644 a TC-649)** que
caen contra HEAD por **81 condiciones y cero excepciones**; **once casos viejos adaptados**; A/B
final contra HEAD con PDF y PPT generados de verdad; Chrome y WebKit en los dieciséis cruces.
⚠️ **Quince mutaciones sobrevivieron al primer barrido y me dijeron dos cosas distintas:** nueve
eran **huecos reales** —el caso miraba el dato, la visibilidad o el registro, y no la maqueta, la
emisión ni el enganche— y nacieron **(A2)**, **(A3)**, **(A3b)**, **(B1b)**, **(A4b)**, **(E5)**,
**(C2)** y el bloque **(H)**; **tres estaban mal escritas** y no inyectaban nada. Y una décima
sobrevivió al segundo barrido **sobre un denominador vacío**: el control de las dos secciones
paradas las llamaba en una escena donde las dos devuelven `null`.

**Línea base al cierre:** **suite 656/664**, en doce lotes cubriendo los **664 casos distintos**
(**664 de 664 ejecutados**), con el pendrive `DISK_IMG` verificado al abrir, en los doce lotes y al
cerrar, y el md5 de `index.html` idéntico antes y después (**`bb6adf41`**). Rojos: **TC-223,
TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-551**, el intermitente declarado, más
**TC-99, TC-100 y TC-490**, los tres caracterizados como intermitentes y **ninguno de esta tanda**
—TC-99 y TC-100 pasan aislados y con su lote repetido (56/56), y TC-490 da **2 rojas de 4 contra
HEAD**, 3 de 4 sin adaptar y 3 de 4 adaptado—. **Ningún rojo nuevo.**
⚠️ **Mi primera medición de TC-490 dijo que era mío, y era UNA corrida de cada lado.** Un
intermitente no se caracteriza con una corrida.
**Semgrep 124 WARNING / 0 ERROR**, **Excel 441** columnas con las mismas claves, **censo 1004** sin
un campo guardado nuevo, **sin huérfanos nuevos**, celular **58 a 360 px y 66 a 390 con 17 ALTA**
(la línea base exacta), y **Chrome y WebKit idénticos en los dieciséis cruces** sin una sola
diferencia entre motores. El **A/B final de 64 escenas** da **SEIS** diferencias de superficie
firmada, las seis de la frase del Forrester que el commit 6a autoriza, con 62 escenas en cero.
Sello **`v20261103-2018`**, **11,30 MB / 157.812 líneas**, diff **1.447 / 427** contra `c42d9e3`.
**Son DIECISÉIS commits**, contados con `git log c42d9e3..HEAD` al cerrar: los **diez** de código
más **seis** de cobertura y documentación, de `3a8bf04` en adelante.
**El push lo corre Maicol.**

**Dónde está todo:** `docs/mapa/pant6-pantallas-molde.md` (**mapa nuevo**, 17,4 KB),
`docs/mapa/tests-fichas-644.md` (archivo propio), `docs/fuentes/FUENTES.md` → «La tanda PANT-6»
con las cinco tablas transcritas columna por columna y los seis folios comprobados en el pie
impreso, `docs/GUIA_PRUEBA_PANT6.md` (43 pasos) y `docs/PENDIENTES.md` → **P6-a** a **P6-h**.
`congenitas-otros.md` y `valvulas.md` no se tocaron.

---

## Tanda PANT-7 — el dibujo del VD, los bordes de la CIA, los globos y cuatro pantallas (2026-11-03 y 04)

**Línea base al abrir:** `origin/main` = `HEAD` = **`437834d`**, el cierre de PANT-6, ya
publicado, sello `v20261103-2018`, md5 `bb6adf41`, 157.812 líneas.
**Sello al cerrar:** **`v20261104-0136`**, md5 **`77a4558a`**, **11,35 MB / 158.439 líneas**.
Diff **746 / 119** contra `437834d`, de las que **707** no son comentario.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

### Commits

```
92dcd8d|2026-11-03|PANT7-1: el dibujo de sobrecarga del VD al tamanio del esquema valvular 2D
f401134|2026-11-04|PANT7-2: los bordes de la CIA DENTRO del diagrama del PDF, y su miniatura
cfcae6d|2026-11-04|PANT7-3: los dos globos que no abrian, el del Tei, el del signo 60/60 y la barra del tiempo de aceleracion
803d755|2026-11-04|PANT7-4: la franja del TEER legible, «no determinable» fuera del papel y PAPs a PSAP
ab2aa3d|2026-11-04|PANT7-5: el score de Wilkins en una columna con su conclusion al lado, y un dato con dos puertas
8dace64|2026-11-04|PANT7-6: la conclusion de la orejuela al lado del dibujo, y el cuadro de notas PARADO
1e11c07|2026-11-04|PANT7-7: la aorta del ETE en dos columnas con su conclusion al lado, y el cuadro de notas PARADO
0693eca|2026-11-04|PANT7-8: la VAB en cuatro columnas de campos con el resumen metido arriba
e7e643e|2026-11-04|PANT7-10b: la letra unica de los carteles ⓘ. El 10a NO se hizo
42c1d37|2026-11-04|PANT7-4b: la franja del tipo de IM del TEER se reescribe al mostrarse
```

Más el commit de cobertura y documentación. **Son ONCE commits**, contados con
`git log 437834d..HEAD` al cerrar; el commit 9 (Marfan) **no tocó una línea**, porque la pantalla
ya estaba como la orden la describe.

### Qué cambió

**El dibujo de sobrecarga del VD pasó a medir lo mismo que el esquema valvular 2D** —220 × 300 px
a 1440 y a 1000— con la misma letra y rótulos de una sola línea, y el hueco entre los campos y la
lista de criterios bajó de 104 px a 10; la geometría contra la demo aprobada sale idéntica en los
diez escenarios. **Los cinco valores de borde de la CIA se imprimen DENTRO de su sector** del
diagrama del PDF, medidos por píxeles (28/15/16/19/38 → 74/58/76/77/84), con la línea de corrido
retirada y la velocidad del jet entrando **sólo** cuando el párrafo de la CIA no se emite; y
`INF_MIN_DIAG` ganó su séptima entrada, sin un campo guardado nuevo. **Dos globos ⓘ que no abrían
abren** —el ancla pasó a ser el botón que se clickeó y no el primero del documento—, entran los de
**índice de Tei** y **signo 60/60** con sus fichas `FUN-VD-009` y `FUN-VD-010`, la barra del
tiempo de aceleración pasó de dos tramos a **cuatro** y el signo 60/60 se pinta en ámbar por
debajo de 60 ms, **sólo visual**. **La franja del TEER se lee en el tema claro** (contraste 1,66 →
5,66) y **se reescribe al mostrarse**, que eran dos causas independientes; «no determinable» salió
del papel por sus dos líneas autorizadas y el rótulo **«PAPs» pasó a «PSAP»** en los cuatro
emisores. **Cuatro pantallas reordenadas** —Wilkins en una columna con su conclusión al lado, la
orejuela con la conclusión al lado del dibujo, la aorta del ETE en dos columnas y la VAB en
**cuatro**—, y **el score de Wilkins dejó de estar duplicado**: un dato, dos puertas, colgado del
**gesto** del médico y no de un barrido. **Y ningún cartel ⓘ se declara su propia letra**: el de la
orejuela era el único de los 122 y traía 2.537 de sus 3.110 caracteres un punto más grandes.

**Ningún corte, umbral, clase, nivel ni rótulo de grado se movió**, y **ningún id, campo guardado
ni columna de Excel** tampoco.

### Verificación

**Línea base al cierre:** **suite 665/670**, en doce lotes cubriendo los **670 casos distintos**
(**670 de 670**), en UNA sola pasada sobre el árbol sellado y commiteado, con el pendrive
`DISK_IMG` verificado al abrir, en los doce lotes y al cerrar, y el md5 de `index.html` **idéntico**
antes y después (**`77a4558a`**). Rojos: **TC-223, TC-376, TC-390 y TC-406**, los cuatro de
siempre, más **TC-551**, el intermitente que `COR-f` declara —pasa 3 de 3 aislado y falla en su
lote por **(C3)**, la condición del chorro de la orejuela—. **Ningún rojo nuevo.**
⚠️ **La primera corrida dio 661/670 con CINCO rojos míos** —TC-645, TC-492, TC-494, TC-651 y la
condición (A1) de TC-551—, todos adaptados; **y DOS corridas se descartaron por envenenadas**: una
porque el arnés de fondo y los lotes de primer plano escribieron en el mismo log con **dos Chrome a
la vez** —el síntoma fue un lote informando 54/54 donde su rango tiene 56—, y otra porque el
archivo de casos cambió al adaptar TC-551.
**Semgrep 124 WARNING / 0 ERROR**, **Excel 441** columnas con las mismas claves clave por clave en
las 66 escenas, **censo 1004** con cero campos guardados nuevos y cero perdidos, **sin huérfanos
nuevos**, **ningún id de campo cambió**, celular **58 a 360 px y 66 a 390 con 17 ALTA** (la línea
base exacta), **A/B final de 66 escenas con 31 diferencias de superficie firmada en siete escenas,
las 31 autorizadas y cero en las otras 59**, y **Chrome y WebKit con sólo CUATRO diferencias entre
motores, las cuatro de 4 px de alto a 390 px**.
**35/35 mutaciones dirigidas muertas**, con el md5 idéntico antes y después.
**El push lo corre Maicol.**

### Pendientes

**P7-a** (el punto 10a: las referencias del tronco de la arteria pulmonar, sus ramas y el tracto
de salida del VD — **no hecho**, con lo ya leído y verificado transcrito en FUENTES.md),
**P7-b** (el commit 11: el molde de Evidencia de la válvula pulmonar y de la prótesis mitral —
**no hecho**, mismos motivos que `P6-a`), **P7-c** (la profundidad de coaptación: falta conseguir
Tamburino 2010; copiar el valor convertiría un criterio **sin dato** del TEER en **no cumplido**),
**P7-d** (los dos cuadros de notas: son campos del médico que llegan al informe — la pregunta es
si hay que **moverlos**), **P7-e** (`.mAviso` ilegible en el tema claro, 56 elementos),
**P7-f** (el perfil hemodinámico y la clasificación HTP escriben su propia frase de dato faltante
al papel), **P7-g** (las otras tres frases de «no determinable»), **P7-h** (el paso de guardar y
reabrir la miniatura de la CIA, que queda en la guía manual), **P7-i** (cuatro mapas al techo) y
**P7-j** (la letra del dibujo del VD por debajo de 12 px, por decisión del médico) y **P7-k**
(el primer botón de `vd-triv` y de `pul-balik` mide 0 × 0 en los DOS árboles: un denominador que
ninguna sonda abre, no un hallazgo — y corrige una frase del mensaje del commit 3).

**Cierra** `P6-b` (por decisión del médico), `P6-c` (**la medición de PANT-6 estaba en el tema
equivocado**) y `P6-d` (**`vdscRotulos()` nunca existió**). `P6-f` sigue abierto y pasa a `P7-c`.

**Dónde está todo:** `docs/mapa/pant7-vd-cia-globos.md` (**mapa nuevo**, 30,4 KB) con
`docs/mapa/pant7-medicion-cierre.md` (5,3 KB) partido **antes** de cruzar el techo,
`docs/mapa/tests-fichas-650.md` (archivo propio), nueve mapas con un puntero cada uno,
`docs/mapa/tests-punteros-octubre.md` (**partido** de `tests-punteros-tandas.md`, que cruzó el
techo), `docs/fuentes/FUENTES.md` → «La tanda PANT-7» con los cuatro documentos en sus ocho ubicaciones,
cada folio comprobado en el pie impreso, `docs/GUIA_PRUEBA_PANT7.md` (22 pasos) y `docs/PENDIENTES.md` →
**P7-a** a **P7-k**.

---

## PANT-8 — la pantalla de TAVI, las referencias del VD y el molde de la pulmonar (2026-11-04)

Sobre `afed3e8` (cierre de PANT-7, ya publicado, md5 `77a4558a`, sello `v20261104-0136`).
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| commit | fecha | qué |
|---|---|---|
| `81bca7d` | 2026-11-04 | PANT8-1: los dos botones de TAVI, uno en cada esquina y pintados enteros |
| `7430079` | 2026-11-04 | PANT8-2: el panel Post-TAVI en tres columnas |
| `c7911ae` | 2026-11-04 | PANT8-3: la sincronia de TAVI con Aorta / AI, un dato y dos puertas |
| `3023f36` | 2026-11-04 | PANT8-4: el globo de la calcificacion de la valvula aortica |
| `d683dce` | 2026-11-04 | PANT8-5: Referencias del tronco y las ramas de la AP y de los tres TSVD |
| `3947d72` | 2026-11-04 | PANT8-6: el molde de Evidencia en la estenosis pulmonar. La protesis mitral se PARA |
| `d98349f` | 2026-11-04 | PANT8-7: tres inventarios de solo lectura para los proximos reDisenios |

**Qué cambió, en tres líneas.** Los dos botones de TAVI pasan a las dos esquinas, pintados enteros
con una clase propia que `showTab` no barre, y dejan de medir 0 × 0 en el teléfono; el panel
Post-TAVI se reordena en tres columnas desde 900 px y el sizing pre-TAVI queda sincronizado con
Aorta / AI en los dos sentidos, con el estudio como dueño; y entran el globo de la calcificación,
las referencias del tronco y las ramas de la arteria pulmonar y de los tres tractos de salida, y
el molde de Evidencia en la estenosis pulmonar.

**Lo que se paró y se reportó:** el estado de los botones no sobrevive a guardar y reabrir
(**P8-a**); la morfología de TAVI y la de Válvulas no comparten un solo valor (**P8-d**); la
prótesis mitral sigue sin molde, ahora con dos motivos medidos (**P8-e**); y la app tiene un campo
de tracto de salida donde la guía publica tres (**P8-f**).

**Cierra:** **P7-a** (las referencias del VD y de la AP) y la mitad de **P7-b** / **P6-a** (el
molde de la válvula pulmonar).

---

### PANT-9 — las siete pantallas de congénitas en tres columnas, y el valve-in-valve de TAVI (2026-11-04)

| commit | fecha | título |
|---|---|---|
| `5eef69c` | 2026-11-04 | PANT9-1: la circulacion de Fontan en tres columnas con la conclusion a la derecha |
| `015c110` | 2026-11-04 | PANT9-2: el sindrome de Eisenmenger en tres columnas con la franja roja arriba |
| `f2a5b52` | 2026-11-04 | PANT9-3: la anomalia de Ebstein en tres columnas, con el parrafo y la caja roja en su globo |
| `e6922e9` | 2026-11-04 | PANT9-4: el defecto del septo auriculoventricular en tres columnas |
| `9028d2c` | 2026-11-04 | PANT9-5: la conexion venosa pulmonar anomala parcial en tres columnas |
| `2064875` | 2026-11-04 | PANT9-6: el ductus arterioso permeable en tres columnas |
| `2ef07bf` | 2026-11-04 | PANT9-7: la ventana aortopulmonar en tres columnas, con su parrafo en el globo |
| `a42b063` | 2026-11-04 | PANT9-8: la opcion de valve-in-valve en TAVI y la sincronia de morfologia |
| `7894c91` | 2026-11-04 | PANT9-9: el inventario de SOLO LECTURA de la Evidencia de las congenitas |
| + el de cobertura y documentación | 2026-11-04 | PANT9-10 |

**Qué cambió.** Siete pantallas de cardiopatías congénitas —Fontan, Eisenmenger, Ebstein, defecto
del septo auriculoventricular, conexión venosa pulmonar anómala parcial, ductus y ventana
aortopulmonar— pasan a **tres columnas de campos por tema** con la **conclusión en una tarjeta gris
de 360 px a la derecha** desde los 1.260 px de ventana, con la conclusión debajo entre 900 y 1.259
y todo apilado por debajo de 900. **Diecisiete textos** explicativos pasaron de la pantalla a su
globo ⓘ, palabra por palabra, y el registro de globos pasa de 123 a 140 entradas. El selector de
morfología de TAVI gana **una** opción, «Prótesis biológica previa (valve-in-valve)», y se
sincroniza con la morfología de Válvulas en dos parejas, con el sentido Válvulas → TAVI
**condicional** al módulo en uso por el filtro del Laboratorio.

**Lo que NO cambió.** Ningún campo, ningún id, ningún valor existente, ningún cálculo, ningún corte
y ninguna conclusión. Cero campos guardados nuevos (censo 1004), Excel en 441 columnas con las
mismas claves, y el papel **idéntico** a HEAD en las 30 escenas del A/B salvo las dos que la
sincronía de morfología de TAVI autoriza, con su ejemplo.

**Lo que quedó pendiente.** `docs/PENDIENTES.md` → **P9-a** a **P9-h**: los diecisiete textos
movidos sin respaldo anotado y el que lleva una conducta; las seis pantallas que siguen sin
Evidencia; el borrado que no puede vaciar `va_morf`; el filtro «Con TAVI» del Laboratorio; el alto
que sube por debajo del corte; las columnas desparejas de Ebstein; el globo del título fuera del
encabezado del acordeón; y lo que sigue.

---

## PANT-10 — los textos de congénitas contra las hojas, y la Evidencia de cinco lesiones (2026-11-04)

| commit | fecha | qué |
|---|---|---|
| `2f87731` | 2026-11-04 | PANT10-1: los diecisiete textos de congenitas contra las hojas de las guias |
| `d87b4a5` | 2026-11-04 | PANT10-2: la Evidencia del defecto del septo auriculoventricular |
| `f49ccc3` | 2026-11-04 | PANT10-3: la Evidencia de la anomalia de Ebstein |
| `c05a29c` | 2026-11-04 | PANT10-4: la Evidencia de la circulacion de Fontan |
| `742f493` | 2026-11-04 | PANT10-5: la Evidencia de la conexion venosa pulmonar anomala parcial |
| `955053c` | 2026-11-04 | PANT10-6: la Evidencia del sindrome de Eisenmenger |
| `808d89a` | 2026-11-04 | PANT10-7: cobertura y documentacion de la tanda |
| `38ba80f` | 2026-11-04 | PANT10-8: el segundo hallazgo de papel y las dos redacciones de la franja |
| `968df75` | 2026-11-04 | PANT10-9: la geometria del panel y los dos pasos que faltaban en la guia |
| — | 2026-11-04 | PANT10-10: el conteo de commits al cerrar |

**Qué cambió.** Los **diecisiete** textos que PANT-9 había movido al globo ⓘ se corrigieron
contra la hoja que cada uno invoca, leída en imagen a 200-220 ppp y con el folio comprobado en el
pie impreso; lo que **ninguna** de las 248 fuentes de la biblioteca respalda se retiró del globo y
quedó literal en `docs/PENDIENTES.md` → P10-a. Y **cinco lesiones de congénitas que no tenían
Evidencia ahora la tienen**: defecto del septo auriculoventricular (13 preguntas), anomalía de
Ebstein (12), circulación de Fontan (14), conexión venosa pulmonar anómala parcial (9) y síndrome
de Eisenmenger (14), con el molde de `_indCIA` sin reescribirlo y las diferencias entre guías
mostradas sin resolver. `IND_SECS` pasa de **35 a 40**. **El papel no se movió en ninguno de los
seis commits**, y no hay campos guardados nuevos ni columnas de Excel nuevas.

**Qué quedó pendiente.** `P10-a` a `P10-e`. Lo primero: **la segunda copia de la frase del índice
de Celermajer que `ebsConclusion` publica y que SÍ llega al informe firmado**, medida superficie
por superficie y **no tocada**, porque la orden manda parar y reportar. Después, la ventana
aortopulmonar sin Evidencia —ninguna guía de la biblioteca la trata—, los cortes del DSAV que no
son los de ninguna de las dos guías, y las Evidencias existentes del ductus, la coartación y la
miocardiopatía hipertrófica obstructiva, que tienen cero preguntas.

---

## Tanda PANT-11 — el papel de Ebstein y Eisenmenger, la VCI no visualizada, el eco pulmonar por lado y las masas en Otros (2026-11-04)

| commit | fecha | título |
|---|---|---|
| `3bd2d05` | 2026-11-04 | PANT11-1: el papel de Ebstein y de Eisenmenger lleva solo lo medido |
| `785d83b` | 2026-11-04 | PANT11-2: TDE y TRIV del Doppler mitral intercambian de lugar |
| `cb10ce2` | 2026-11-04 | PANT11-3: la casilla «(no se visualiza VCI)» en VD / AD |
| `e3fa328` | 2026-11-04 | PANT11-4: la profundidad de coaptacion, un dato con dos puertas |
| `476d4f0` | 2026-11-04 | PANT11-5: la ecografia pulmonar gana el derrame por lado y el lado de la consolidacion |
| `45f18b7` | 2026-11-04 | PANT11-6: la ecografia pulmonar y el posoperatorio, sincronizados con guarda |
| `df248c0` | 2026-11-04 | PANT11-7: el dibujo de la ecografia pulmonar y la disposicion de su seccion |
| `c1576e8` | 2026-11-04 | PANT11-8: «Masas» se muda a la pestania Otros y «Pericardio y masas» pasa a «Pericardio» |
| `ff3ede8` | 2026-11-04 | PANT11-9a: la tabla de diagnosticos diferenciales de las masas, con sus fuentes |
| `ffe716f` | 2026-11-04 | PANT11-9b: el globo de endocarditis en la fila de la vegetacion |
| `9edc0fe` | 2026-11-04 | PANT11-10: la ficha de Referencias de tumores cardiacos |
| `682ffdb` | 2026-11-04 | PANT11-11: la ficha de Referencias de fuentes emboligenas |
| `a26b03c` | 2026-11-04 | PANT11-8b: la seccion de masas era HERMANA de variantes y estaba ANIDADA |
| — | 2026-11-04 | PANT11-12: cobertura y documentacion de la tanda |

**Qué cambió.** Cierra **P10-a**: `ebsConclusion` y `eisenEstado` publican ahora una salida
`papel` descriptiva, armada de las **mismas piezas** que la pantalla, así que el informe firmado
de una anomalía de Ebstein deja de llevar el κ de 0,39, el apellido Celermajer, la resonancia, la
serie neonatal, el nombre de la guía y la conducta —todo eso sigue en el globo y en la
Evidencia—, y las alertas de síncope y de hemoptisis del síndrome de Eisenmenger se retiran
enteras, con la mortalidad materna corregida a **30 a 50 %** contra la hoja 95, folio e209. En el
Doppler mitral el **TDE y el TRIV intercambian de lugar**, clases y marcado juntos. La pestaña
VD / AD gana la casilla **«(no se visualiza VCI)»**, que vacía y guarda los dos campos de la cava
para que sus ~25 consumidores degraden a «sin dato» por construcción. Las **dos** profundidades de
coaptación —la del ETE y la de los criterios TEER— pasan a ser **un dato con dos puertas**. La
ecografía pulmonar gana el **derrame por lado** y el **lado de la consolidación**, con los dos
campos legados derivados, la sincronía con el posoperatorio **con su guarda** y el **dibujo del
pulmón** de solo lectura, portado de la demo aprobada. Y **«Masas» se muda a la pestaña Otros**,
con una tabla de diagnósticos diferenciales de siete filas con sus fuentes, un globo de
endocarditis, y **dos fichas de Referencias nuevas** —tumores cardíacos y fuentes embolígenas—.

**Campos guardados nuevos: CUATRO**, los autorizados:
`vci_no_vis`, `pua_derrame_der`, `pua_derrame_izq` y `pua_consol_lado`. `VINFO` pasa de **140 a
142** entradas y las fichas de Referencias de **36 a 38**. **Cero columnas de Excel nuevas.**

**Qué quedó pendiente.** `P11-a` a `P11-h`. Lo que la tanda paró y reportó: la columna de Excel
que la premisa daba por existente y **no existe** para ningún campo del pulmón (P11-c); los pares
del pulmón que **no** se sincronizan, con el motivo de cada uno (P11-d); lo que el dibujo no
muestra (P11-e); la opción «pannus» en `masa_dx` (P11-f); y el botón «Ver referencia» de los dos
globos nuevos, que no tiene destino exacto hoy (P11-g). El commit **8b** corrige un defecto propio
de la tanda: un `</div>` de menos dejaba la sección de masas anidada dentro de «Variantes
anatómicas», con el DOM balanceado y sin síntoma visible.
**Suite al cierre: 689/694** en trece lotes, una sola pasada sobre el árbol sellado, con los
cuatro rojos de siempre más el intermitente **TC-557** y **ningún rojo nuevo**. **44/44
mutaciones dirigidas muertas.** Semgrep **124 WARNING / 0 ERROR**. Excel **441** columnas con las
mismas claves. Censo de campos **1004 → 1008**.

Cierra **P10-a**, **P6-f**, **P5-f** y **P6-h**; el último porque
`docs/mapa/mitral-dibujo-estatico.md` cruzó el techo de ~35 KB al recibir el puntero de esta
tanda y se partió a `docs/mapa/mitral-teer-criterios.md`, con cero líneas perdidas.

---

## PANT-12 — el corazón maestro, parte 1 (2026-11-04)

**Seis commits** —contados con `git log` al cerrar—, para los siete puntos de la orden: el 2 no cambia una línea. Al empezar, `origin/main` = `HEAD` = `9c5ab8f`, el cierre de PANT-11, ya
publicado, con md5 `a78bd6ce`, sello `v20261104-1554` y el pendrive `DISK_IMG` montado.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| # | Commit | Qué hizo |
|---|---|---|
| 1 | `96a90bc` | Inventario de solo lectura del corazón maestro, y el defecto del reloj **medido** |
| 2 | — | **No cambia una línea**: el defecto no se reproduce, y está medido con su control positivo |
| 3 | `83e33f6` | La casilla «Vena cava superior izquierda persistente» |
| 4 | `0a4cca5` | El motor modular y las dieciséis lesiones |
| 5 | `928c860` | Los controles, la tabla lateral, el globo y los dos modos |
| 6 | `185a173` | «Según el estudio»: las comunicaciones y las conexiones |
| 7 | éste | Cobertura y documentación |

**Lo que dejó:** un módulo 3D con motor, lienzo y estado propios abajo de las congénitas, con dos
modos; la transposición conserva su propio diagrama; un campo guardado nuevo (el autorizado); y
los textos del globo verificados hoja por hoja contra las guías.

**Lo que NO hizo:** la parte 2 —«Según el estudio» para las siete lesiones que el motor ya
dibuja pero la pestaña todavía no cablea—, declarada en `docs/PENDIENTES.md` → **P12-c**.

## PANT-13 — «Explorar», la transposición dentro del corazón maestro, Masas y el pulmón (2026-11-04 y 05)

**Nueve commits** —contados con `git log` al cerrar, y el que escribe este número entra en la
cuenta—, para los ocho puntos de la orden: el 8 se partió en dos, cobertura y documentación. Al
empezar, `origin/main` = `HEAD` = `866482f`, el cierre de PANT-12, ya publicado, con md5
`f27f4705` y sello `v20261104-1942`.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

| # | Commit | Qué hizo |
|---|---|---|
| 1 | `0398efe` | El lienzo que sigue al ancho de su recuadro, las tildes y el campo de frecuencia |
| 2 | `2b35ac7` | El rediseño de «Explorar» en tres zonas y el esquema de circulación |
| 3 | `9e9fd3f` | «Incluir en el PDF» del corazón maestro, **sólo** en «Según el estudio» |
| 4 | `a2e2f93` | La transposición de grandes arterias como **sexta anatomía de base** |
| 5 | `e9d227a` | La tabla de Masas cerrada y los textos neutros, con la **regla nueva** en `CLAUDE.md` |
| 6 | `19309ba` | El broncograma aéreo en **puntitos** y el botón del PDF del diagrama del pulmón |
| 7 | `997567f` | Las variantes anatómicas en una grilla compacta |
| 8a | `ffb762a` | Cobertura: siete casos nuevos, TC-686 a TC-692 |
| 8b | éste | Documentación |

**Lo que dejó:** un «Explorar» en tres zonas con sus combinaciones por sigla y su esquema de
circulación al lado; la transposición dibujándose dentro del módulo **llamando a la función que su
pestaña ya usa**; dos diagramas nuevos en el registro del PDF (`cm3d` y `puldib`); la tabla de
Masas cerrada por omisión; el broncograma en puntos; las variantes en grilla; **un** campo
guardado nuevo (`pul_dib_pdf`, el único de los dos autorizados que se usó); y una **regla fija
nueva** en `CLAUDE.md` —«Ningún texto habla mal de las guías»— con su censo medido en el navegador.

**Lo que NO hizo:** retirar el dibujo de la transposición de su pestaña. La equivalencia dio **46
diferencias sobre 160**, todas de una sola causa medida —las reglas de compatibilidad de la demo
son más estrictas que las del 3D de hoy—, así que la condición que la orden pone no se cumplió.
Declarado en `docs/PENDIENTES.md` → **P13-c**, con la decisión que le toca al médico.

---

## PANT-14b — el estado del corazón maestro, «un dato una sola puerta», el PDF, el retiro de la transposición y el túnel violeta (2026-11-05)

**Línea base al abrir:** `origin/main` = `HEAD` = `4ebeee4`, el cierre de PANT-14, ya publicado,
con sello `v20261105-1004` y md5 `ae21bc42`. Pendrive `DISK_IMG` montado.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

**Los ocho puntos de código se hicieron enteros.** Ningún campo guardado nuevo, ninguna columna de
Excel, censo de campos idéntico.

| commit | qué |
|---|---|
| 1 | el módulo **deriva** su estado de las pestañas en vivo, con `cm3dDerivar` como dueño único; `cm3dReset` lo deja sin estado con «Nuevo estudio»; el botón y el panel viven sólo dentro de las congénitas, con la misma regla de acceso que la pestaña |
| 2 | **un dato, una sola puerta**: el interruptor de presencia de una sección se enciende solo con su dato identificatorio, y el dibujo y el informe leen el MISMO predicado de `_CC_SECS` |
| 3 | el PDF lleva **un solo** bloque de dibujo, y el esquema de circulación sólo con su botón abierto |
| 4 | el esquema de la transposición del módulo sale de `tgaEsqCuerpo`, el **dueño único** de la pestaña |
| 5 | el **retiro** del recuadro de dibujo de la pestaña de la transposición, con «Ver en 3D» en su lugar |
| 6 | el **túnel** del switch auricular en violeta, con su leyenda condicional y sus dos rótulos |
| 7 | el **anillo** de la obstrucción subaórtica, por debajo del origen de la aorta y con prioridad de render |
| 8a-c | cobertura y documentación |

**Lo más grande que cerró:** el módulo arrancaba con el estudio viejo y en dos escenarios la línea
decía «Sin lesiones cargadas que dibujar» al lado de un dibujo de cuatro y de siete objetos del
paciente anterior. La causa, en dos líneas: `cm3dEstudioSync` salía temprano con el panel cerrado y
`cm3dSync` repinta sin derivar.

**Las premisas que NO se reprodujeron**, y las tres las explicaba el estado viejo: la coartación
«nativa» **sí** se dibuja; la velocidad pulmonar de 3,5 sin nivel no dibuja y es lo correcto; y el
médico **no** veía el anillo de la obstrucción subaórtica —0 a 4 píxeles sobre 45.000—.

**Lo que paró:** nada de los ocho puntos. Lo declarado son **diez** cosas en
`docs/PENDIENTES.md` (**P14b-a** a **P14b-j**), más el **cierre de P13-c**.

**El barrido de mutaciones: 37 de 37 muertas**, en worktree y nunca sobre el árbol vivo, con el
md5 idéntico antes y después, cada mutación declarando su caso. ⚠️ **Su primera pasada dio 21 de
38**, y los diecisiete sobrevivientes dieron **once condiciones nuevas** —TC-699 (B0), (B4)
reescrita, (H4), (I4) y (K1); TC-700 (C1b), (D1b), (D1d) y (B1c); TC-702 (A2b), (D3) y (B3b); y
TC-703 (D1b)—, **una redundancia retirada** —`cm3dReset` cerraba el panel que `limpiarCampos`, su
único llamador, ya cerraba 433 líneas antes: la tercera copia de la misma acción— y **tres
equivalencias declaradas**, con la 24 retirada y escrita en **P14b-j**.

**Verificación:** suite **713/719** en catorce lotes de 55 sobre el árbol **resellado**, 719 de
719 ejecutados y el pendrive verificado dieciséis veces, con los cuatro rojos de siempre más
TC-551 y TC-557, los dos intermitentes declarados; **37/37 mutaciones dirigidas muertas**; Semgrep
124 WARNING / 0 ERROR; Excel 441 con las mismas claves y sólo dos a cuatro **celdas** distintas en
las siete escenas autorizadas; censo 1010 con el mismo juego; sin huérfanos nuevos; los 15 bloques
de JS inline parseando; celular idéntico a HEAD (59 y 67 hallazgos con 18 ALTA); A/B de 64 escenas
y 12.852 claves con **56 diferencias de papel en SIETE escenas, las autorizadas** y las otras 57 en
cero, `vacio` y `ajeno` incluidas; y Chrome y WebKit coincidiendo en los dieciséis cruces, con dos
diferencias de motor y las dos de métrica de fuente.
⚠️ **Una corrida de la suite se envenó por DOS procesos sobre el mismo log** —el `nohup … &`
desde la herramienta de shell no sobrevive al envoltorio y el relanzamiento convivió con el
primero, que seguía vivo—: se cortaron por PID exacto, se verificó que el árbol vivo no se había
tocado y se rehizo de una sola pasada. Lo delata el **conteo de cabeceras de lote**.

**Dónde está todo:** `docs/mapa/p14b-estado-puerta-tunel.md` (mapa nuevo),
`docs/INVENTARIO_UN_DATO_UNA_PUERTA_P14B.md`, `docs/GUIA_PRUEBA_PANT14B.md`,
`docs/fuentes/FUENTES.md` → «La tanda PANT-14b», y los seis casos nuevos TC-699 a TC-704.

---

## PANT-14c — el PDF del corazón maestro, el diagrama del posoperatorio y los colores del 3D (2026-11-05/06)

**Al abrir:** `origin/main` = `HEAD` = `741d0cc`, el cierre de PANT-14b, ya publicado, con el sello
`v20261105-1629`, md5 de `index.html` `f6eb884f` y el pendrive `DISK_IMG` montado. El push lo corre
Maicol: esta tanda tenía orden expresa de **no** pushear.

**Lo que el médico reportó, con capturas, probando PANT-14b en Safari** — y qué pasó con cada cosa:

| # | lo reportado | qué se midió | qué se hizo |
|---|---|---|---|
| 1 | el PDF imprime el corazón angosto y chico | **reproducido**: se estampaba cuadrado (`p.ar \|\| 1`) un lienzo de 1230 × 420 y se capturaba el lienzo entero, con el corazón en el 16,8 % del ancho | commit 1: recorte al contenido + `ar` propio. El corazón pasa de **11,9 a 31,4 mm** de ancho |
| 2 | con ◫ abierto el PDF no incluyó el esquema | **reproducido en el orden que usó**: botón primero, ◫ después. `cmSchSet` no rasterizaba | commit 1d: `cmSchSet` rasteriza al abrir |
| 3 | falta una explicación en texto | — | commit 1c: `cmPapelTexto` con sus cuatro partes, todas de registros que la app ya tiene |
| 4 | el esquema del posoperatorio sale solo y vacío, con el botón encendido tras «Nuevo estudio» | **reproducido las dos mitades**: `pop_esq_pdf` es `hidden` y `limpiarCampos` no lo alcanzaba; y con la casilla encendida y cero datos el PDF emitía la hoja | commit 2 |
| 5 | los dos rótulos del túnel se superponen; con dos túneles hay que distinguirlos | **reproducido**: `Túnel cavas × Túnel venas pulm. = 62 × 10 px` en 4 de 30 escenas | commit 3a: dos violetas medidos y una regla general de rótulos |
| 6 | el anillo de la obstrucción se ve raro | estaba en el plano XY, de frente a la cámara | commit 3d: acostado, transversal al eje de la aorta |
| 7 | en el Jatene no se entienden los anillos ni el punto naranja | las suturas usaban **el mismo toro** que la obstrucción | commit 3e: bandas con trama de malla, sin reusar el toro |
| 8 | violeta también para el Rastelli; cava izquierda celeste; parches verdes | — | commit 3a, 3c y 3f |
| 9 | un título con las siglas de lo que se dibuja | — | commit 4a |
| 10 | la pestaña de transposición quedó con un hueco | — | commit 5 |
| 11 | las secciones de congénitas quedan abiertas al volver | — | commit 6 |

**Los siete commits** —contados con `git log 741d0cc..HEAD` al cerrar; el commit 7 entra en la
cuenta—:

| # | commit | qué cambió |
|---|---|---|
| 1 | `1bdba41` | el PDF del corazón maestro: imagen recortada con su proporción, el esquema que faltaba y el texto que describe lo dibujado |
| 2 | `17228e6` | el esquema del posoperatorio deja de salir solo — «Nuevo estudio» lo apaga y sin datos no se emite |
| 3 | `4b2e7e5` | el 3D y el esquema: dos violetas, el anillo acostado, las suturas en malla, los parches verdes, la cava celeste y la leyenda por entradas |
| 4 | `2b882c7` | el título de lo que se dibuja, y los dos textos chicos que repetían lo que el dibujo ya muestra |
| 5 | `142ce0a` | la pestaña de transposición sin su botón propio y sin hueco — los once campos en cuatro grupos |
| 6 | `360c81e` | las secciones de congénitas, siempre cerradas al entrar |
| 7 | éste | cobertura y documentación |

**Lo que el commit 7 dejó:**

- **Nueve casos nuevos**, TC-705 a TC-713, uno o dos por commit, con sus denominadores y sus
  controles negativos. **Caen contra `741d0cc` por 99 condiciones y NINGUNA por excepción.**
- **Siete casos viejos adaptados**, cada uno con el motivo escrito: TC-573, TC-601, TC-697,
  TC-699, TC-702, TC-703 y TC-704. **Seis de los siete son el día que ellos mismos anunciaban**, y
  once de sus condiciones quedaron **invertidas**, no borradas.
- **Un mapa nuevo**, `docs/mapa/pant14c-pdf-colores.md`, y las fichas en
  `docs/mapa/tests-fichas-705.md` (archivo propio).
- ⚠️ **`docs/mapa/tests-punteros-tandas.md` cruzó el techo y se partió**: estaba en 31.438 B y el
  bloque de esta tanda lo llevó a **36.653**. Las tandas PANT-8 a PANT-14c salieron a
  `docs/mapa/tests-punteros-noviembre.md` (16,6 KB) y el mapa volvió a **20,7 KB**, con **cero
  líneas perdidas** verificadas una por una. **Es otra vez la regla aplicada DESPUÉS de cruzar:
  hay que medir el archivo MÁS lo que se le va a escribir.**
- **NUEVE cosas declaradas** en `docs/PENDIENTES.md`: **P14c-a** a **P14c-i**, la última con lo
  que la tanda deja para las que siguen.

**La verificación de cierre:**

| qué | resultado |
|---|---|
| **suite completa** | **728 de 728** casos ejecutados en **14 lotes**, md5 idéntico antes y después, pendrive verificado **16 veces**. Once rojos, **siete conocidos**: la línea base al cerrar es **721/728** |
| **los cuatro rojos míos** | TC-514 (F5)(F6), TC-685 (F0)(F1b), TC-686 (A2)(A3) y TC-689 (H0) — adaptados, **once condiciones invertidas**, y sus dos lotes repetidos dan **55/55** |
| **mutaciones** | **46/46 muertas**, en worktree, md5 idéntico antes y después |
| **los nueve casos nuevos** | caen contra `741d0cc` por **99 condiciones** y **ninguna** por excepción |
| **Semgrep** | **124 WARNING / 0 ERROR**, la línea base |
| **huérfanos** | sin huérfanos nuevos |
| **Excel** | **441** columnas con las mismas claves |
| **campos guardados** | **ninguno nuevo**; ningún id cambió |
| **bloques de JS inline** | **17 de 19** parsean, idéntico al árbol anterior |
| **el diff** | **882 líneas agregadas y 140 quitadas**, **792** no comentario, **cero** `innerHTML`, `eval(` y `new Function` nuevos, cero claves |

⚠️ **Y la corrida completa corrigió un error de la propia documentación de la tanda**: `P14c-b`
afirmaba que ninguna condición de la suite sostenía que una sección con un dato del paciente se
abriera sola, y **TC-514 (F6) lo afirmaba con todas las letras**. Corregido.

## PANT-24 — cierre de textos de protesis y de la Evidencia, y el tamanio tactil del circulo-i (2026-11-08)

**Commits**: el inventario con las premisas (no cambia un byte de la app); la TAVI
normofuncionante; el AT/ET; la cita `escGuchCiv` con el corte de 10 mm; la zona de toque del ⓘ; y
la cobertura con la documentacion. Al empezar, `origin/main` = `HEAD` = **`a40073f`**, el cierre
de PANT-23, ya publicado, con `index.html` en md5 `224fd6ae`, **168.717** lineas, sello
`v20261107-1627`, y el pendrive `DISK_IMG` montado. **El push lo corre Maicol: esta tanda tenia
orden expresa de NO pushear.**

⚠️ **POR VIGESIMOPRIMERA VEZ SEGUIDA EL RENGLON DE TAMANIO QUE SE ENCONTRO ESTABA BIEN**, y se
verifico de las dos formas que esta casa manda: el sello del pie (`#eco-build-sello`, linea
165852) coincide con el de `CLAUDE.md`, y `wc -l` y `md5` sobre el archivo vivo dan **168.717**
lineas, **12.268.984** bytes y **`224fd6ae`**, los tres identicos a lo que decia.

- **LAS TRES PREMISAS SE REPRODUJERON, y DOS en un lugar distinto del que la orden describe
  (commit 1).** La frase de la TAVI es textual y es la del estilo **NARRATIVO**. El **1.67** del
  AT/ET **no** sale en la fila —`_eaAtEtVal` ya tenia su guarda y la fila muestra la raya—: sale
  en el **aviso amarillo**, en **«Ver detalle»** y **en el papel**, que es lo que P18-b
  declaraba. Y el 1 EXACTO tambien se publicaba.

- **LA TAVI NORMOFUNCIONANTE (commit 2).** Con la aortica en TAVI y sin un solo dato que indique
  estenosis o insuficiencia protesica, el informe dice «La valvula aortica presenta una protesis
  transcateter tipo TAVI normofuncionante.» y el EN SUMA «TAVI normofuncionante.». Las dos frases
  viven en **una tabla congelada**, `EA_PROT_NORMO`; el emisor publica una **marca** y el bloque
  del informe compone. **La condicion no es «nivel faltan»**: con Vmax 4,5 y gradiente 45 sin DVI
  el nivel tambien es «faltan» y los dos ejes medidos estan en rango de estenosis, asi que se
  exige que **ningun nivel medido salga de normal**, y falla cerrado.
  ⚠️ **LA INSUFICIENCIA PROTESICA TIENE TRES FUENTES Y LA TERCERA LA ENCONTRO TC-289, NO LA
  LECTURA**: la regurgitacion PARAVALVULAR del modulo TAVI, que no pasa por `ia_grado` ni por el
  escalon. El EN SUMA salia «TAVI normofuncionante. … RPV moderada.». Se arreglo la aplicacion y
  no el caso. Y **el EN SUMA sale del bloque del informe y no del de «protesis normofuncionante»
  del final**, cuya guarda de TAVI (P18-d) se conserva: ese bloque se apaga solo porque «TAVI» ya
  era un token de `yaDicho` de esa valvula.
  ⚠️ **Y EL COMMIT 3 DESTAPO UN DEFECTO DEL 2**: la frase se emitia a secas y el papel perdia
  «(Vmax 2 m/s)». Es la regla fija de la casa —ningun numero medido desaparece— y hoy la frase
  lleva el parentesis de medidas desde su dueno.

- **EL AT/ET (commit 3), que cierra P18-b.** `eaProtVeredicto` deja de calcular el cociente por su
  cuenta y **lee `_eaAtEtVal()`**, el dueno de la fila: con eso un cociente de 1 o mas vale `null`
  y desaparece del papel, del aviso y del plegable de una sola vez. La llamada va **pelada**, y se
  midio que se puede —las dos funciones estan en el **mismo** bloque de `<script>`, el 56, y
  `_eaAtEtVal` es una declaracion izada—. La fila dice **«Revisar los valores»** por un segundo
  dueno, `_eaAtEtRevisar()`, que publica el **por que** y no el valor. Y el decimal va con
  **coma** en las tres rutas de **pantalla**; en el papel se deja con punto y se lista en P24-c.

- **LA CITA `escGuchCiv` Y EL CORTE DE 10 MM (commit 4).** Salen las tres formas que esta casa ya
  no escribe —«DIVERGE … ESTA SIN RESOLVER», «Verificacion clinica pendiente» y «no figura en el
  documento»— y entra el **molde de PANT-22**, letra por letra: cada fuente por lo que ella dice y
  el criterio de la seccion declarado como **propio de la aplicacion**. **Ni un numero, una clase,
  un folio ni la publicacion se perdieron.** El corte pasa a **«10 mm o mas»** en los **tres**
  items donde el medico lo ve —ocho cadenas— con la cita del corte en la **Figura 20 (hoja 65,
  folio 4699)** y la **Tabla 17 (hoja 66, folio 4700)** para la recomendacion, sin comparar las
  dos partes. El recuento, por items y por cadenas, queda declarado en **P24-a**.

- **LA ZONA DE TOQUE DEL ⓘ (commit 5).** De **11 × 14 px** a **44 × 42**, con un `::after`
  absoluto dentro de `@media (pointer: coarse)` —el mecanismo que `.ind-ctrl-btn` ya usa— y con
  **insets explicitos** y no un porcentaje. Los **42 de alto** estan **medidos**: los 473 globos
  dan **129 pares de vecinos** a **42,9 px**, los 129 con `dx = 0`, asi que una caja de 44 se
  pisaria 1,1 px; en horizontal no hay restriccion y el ancho va 44 entero. Y lleva **`z-index:1`**
  porque `td:nth-child(3)` esta posicionada y su celda tapaba la mitad de abajo de la zona.
  **CERO** zonas tocan otro ⓘ o un boton de respuesta, medido punto por punto. Con el **mouse** no
  cambia una fila.

- **LO QUE SE PARO, en P24-a:** el **PPM aortico** puede salir debajo de «TAVI normofuncionante»
  en un estudio con el DVI cargado y los dos ejes dependientes vacios, y decidir si un desajuste
  impide llamar normofuncionante a una protesis es contenido clinico que la orden no decide.

- **EL BARRIDO DE TEXTOS, en P24-b** — solo reporte, sobre `textContent` en el navegador y con
  control positivo: **cuatro** textos visibles exponen de verdad lo pendiente, y **dos de ellos
  son `escGuchCiv`**, que esta tanda corrige. Los otros dos son el «Queda declarado, no
  corregido.» de la estenosis mitral. El resto son falsos positivos del patron o caen en las
  excepciones que la propia regla declara.

- **LA COBERTURA.** Cuatro casos nuevos —**TC-757** a **TC-760**—, y la suite pasa de **771 a
  775** casos distintos. **Los seis caen contra `a40073f` por 30 condiciones y NINGUNA por
  excepcion**, verificado en un worktree alternando solo `index.html` con el mismo archivo de
  casos. **36 de 36 mutaciones dirigidas muertas** en 36,8 min, en worktree y nunca sobre el
  vivo, con el md5 del arbol vivo identico antes y despues; la **37.a se retiro declarada** y es
  un **mutante equivalente demostrable** (P24-a § 3).
  ⚠️ **LAS 37 ANCLAS SE VERIFICARON ANTES DEL BARRIDO Y UNA ESTABA ROTA**: la 30 daba **x0**
  porque el comentario del commit 5 se metio entre sus dos lineas, y `@media (pointer: coarse)`
  aparece **siete** veces en el archivo, asi que no servia sola.

- **TRES CASOS VIEJOS ADAPTADOS, cada uno con el motivo escrito.** **TC-289** (invertido en su
  mitad aortica); **TC-723**, que **el censo por grep NO encontro y la suite SI** —grepear
  `atet` empareja con **«cateterismo»**, que aparece decenas de veces en el archivo de casos—, y
  que afirmaba el punto decimal de la fila y la raya con AT ≥ ET, o sea exactamente lo que esta
  tanda cambia; y **TC-753**, que fijaba a mano el **md5** y el **renglon de tamanio** de
  PANT-23 y por eso se ponia rojo en la tanda siguiente sin que nada se hubiera roto. Hoy los
  comprueba **por su forma y por su vecindad al sello**: el sello ya se leia del pie desde
  PANT-23, y ahora los otros dos tambien dejan de ser literales.
  ⚠️ **Y ADAPTAR TC-753 COSTO UNA CORRIDA POR LA TRAMPA DE SIEMPRE**: un `split` con el escape
  del salto de linea, dentro del template literal del cuerpo de un caso, se convierte en un
  **salto de linea real** y la cadena queda sin cerrar —«SyntaxError: Invalid or unexpected
  token»—. Se parte por `String.fromCharCode(10)`, que no tiene escape que perder.

- **EL A/B DEL PAPEL, con el PDF y el PPT generados DE VERDAD: 121 escenas, 148.572 claves y
  55.297 celdas de Excel, y las diferencias de superficie firmada son 84, TODAS en SIETE
  escenas y doce claves cada una.** Las **114 escenas restantes** —entre ellas TODAS las que el
  arnes ya traia de las tandas anteriores— salen **identicas**, clave por clave. El reparto:

  | escena | que cambia | por que |
  |---|---|---|
  | `p24taviSin` | «… tipo TAVI normofuncionante.» / «TAVI normofuncionante.» | autorizada **(a)** |
  | `p24taviParc` | «… normofuncionante (Vmax 2 m/s)» | autorizada **(a)** |
  | `p24atet167` | pierde «AT/TE 1.67» | autorizada **(b)** |
  | `p24atetSavr` | pierde «AT/TE 1.67» en una protesis QUIRURGICA | autorizada **(b)**, y es el control de que no es un arreglo de la TAVI |
  | `p24atet1` | pierde «AT/TE 1.00» y pasa a «normofuncionante (AT 60 ms)» | **(b)** y despues **(a)** |
  | `p24etCero` | «normofuncionante (AT 50 ms)» | autorizada **(a)**: con el ET en 0 el cociente ya era nulo en los DOS arboles |
  | `p24at0` | pierde «AT/TE 0.00» y pasa a «normofuncionante (AT 0 ms)» | **(a)** mas un TERCER efecto, declarado en **P24-a § 4** |

  ⚠️ **`p24at0` ES LA UNICA ESCENA CON UN EFECTO QUE LA ORDEN NO NOMBRA, y se midio a proposito
  en vez de descubrirlo despues**: ahi el cociente vale **0**, o sea por DEBAJO de 1, asi que
  deja de publicarse por la guarda de positividad de `_eaAtEtVal` y no por la decision del
  cociente. Un AT de 0 esta fuera de la banda de plausibilidad `va_at:[10,300]`, y la fila ya
  decia «fuera de rango medible» mientras el papel publicaba `AT/TE 0.00`: hoy las dos
  superficies coinciden, que es lo que P18-b pedia. Queda declarado y con su salida de una linea.

  **En PANTALLA hay UNA sola diferencia**, en `p24civ`: el texto de `escGuchCiv`. Es el commit 4,
  y vive solo en el panel de Evidencia.

- **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la linea base
  exacta. **No empeoro**, que es lo que la orden pide, y es lo que confirma que la zona de toque
  del ⓘ no agrando una sola caja con el mouse: el barrido de celular NO emula un puntero grueso.

- **CHROME Y WEBKIT, DIA Y NOCHE, en los cuatro anchos**: 28 corridas, cero errores de consola y
  de pagina en todas. El detalle esta en el cuerpo del commit 5.

- **LA LINEA BASE AL CIERRE: suite 769/775**, en **quince** lotes cubriendo los **775 casos
  distintos** —contados nombre por nombre, con la guarda del arnes comparando lo listado con lo
  ejecutado: **775 de 775**—, en UNA sola pasada sobre el arbol sellado, con el pendrive
  `DISK_IMG` **verificado al abrir, en cada uno de los quince lotes y al cerrar** (diecisiete
  verificaciones) y el md5 de `index.html` **identico** antes y despues (`b8481a9b`). Los rojos
  son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, mas **TC-182** y **TC-706**,
  los dos que la orden lista como posibles. **Ningun rojo nuevo**, y los cuatro casos nuevos y
  los tres adaptados en verde.
  ⚠️ **LOS TRES INTERMITENTES SE CARACTERIZARON COMO MANDA ESTA CASA, con CUATRO corridas cada
  uno**: **TC-182**, **TC-706** y **TC-551** pasan **4 de 4 aislados**, asi que son del contexto
  de la suite -los 775 casos corren en UNA sola pagina- y no de esta tanda.
  ⚠️ **Y LA PRIMERA CORRIDA COMPLETA DIO 766/775 CON TRES ROJOS MAS, LOS TRES MIOS**, y por eso
  esa cifra no es la linea base: **TC-551** (el intermitente), **TC-723** y **TC-753**. Estan
  adaptados y la cifra de arriba sale de la corrida **limpia**, de una sola pasada sobre el
  mismo arbol sellado y con el archivo de casos final.

- **Semgrep 124 WARNING / 0 ERROR**, la linea base exacta, sin un aviso nuevo. **Sin huerfanos
  nuevos**: el censo es identico a HEAD y lo unico que cambia son los numeros de linea. El diff
  son **263 lineas agregadas y 30 quitadas** en `index.html`, de las que **64** no son
  comentario, con **UN** `innerHTML` nuevo que recibe un literal por el mismo `badge()` que las
  tres lineas hermanas de su propia funcion, **cero** `eval(` y `new Function`, y cero claves ni
  contrasenias —las dos unicas apariciones de «token» son la palabra espaniola en MIS
  comentarios, sobre el `yaDicho` de la valvula—. **Cero campos guardados nuevos, cero columnas
  de Excel y ningun id cambiado.**

- **Donde esta todo:** `docs/INVENTARIO_PANT24.md` (el inventario del commit 1),
  `docs/GUIA_PRUEBA_PANT24.md` (la guia manual en ocho pasos), `docs/PENDIENTES.md` → **P24-a**,
  **P24-b** y **P24-c**, y `docs/archivo/PENDIENTES_CERRADOS.md` → **P18-b** y **P18-d**,
  cerrados.

## PANT-25 — Referencias se ordena como la app, y masas y fuentes embolígenas ganan lo que les faltaba (2026-11-08)

**Commits**: el inventario con las premisas y la base de los casos; la lectura de las fuentes en
imagen; la estructura nueva de pestañas; los cinco bloques de masas; las sensibilidades y los
predictores de embolia; y la cobertura con la documentación. Al empezar, `origin/main` = `HEAD` =
**`bc62db2`**, el cierre de PANT-24, ya publicado, con `index.html` en md5 `b8481a9b`, **168.950**
líneas, sello `v20261107-2204`, y el pendrive `DISK_IMG` montado. Sello nuevo
**`v20261108-0123`**, md5 **`f2587ad8`**, **169.015** líneas.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

⚠️ **POR VIGESIMOSEGUNDA VEZ SEGUIDA EL RENGLÓN DE TAMAÑO QUE SE ENCONTRÓ ESTABA BIEN**, y se
verificó de las dos formas que esta casa manda: el sello del pie coincidía con el de `CLAUDE.md`,
y `git show bc62db2:index.html` da **168.950** líneas, **12.288.401** bytes y **`b8481a9b`**.

- **⚠️ LA PREMISA CENTRAL DE LA ORDEN NO SE REPRODUJO (commit 1).** El CONTEXTO afirma que las
  masas y las fuentes embolígenas **no tienen entrada en Referencias**, y **las dos existen desde
  PANT-11** —`ref-tumores` y `ref-embolig`, ya adyacentes dentro de «Otros hallazgos» y ya en el
  reparto—, o sea que la **decisión (4) ya estaba cumplida**. No había ninguna pestaña que crear:
  los commits 4 y 5 **completaron** las dos fichas.

- **LA LECTURA (commit 2).** **Trece hojas en imagen** a 220-230 ppp, con el folio comprobado en
  el pie o la cabecera de cada una: Angeli 2024 (2, 3, 4, 5, 6 y 13), Saric 2016 (3, 10, 15, 16,
  17, 18 y 27) y Lyon 2022 (91, 92 y 93). **Las tres reglas de folio quedan comprobadas por mí**
  —hoja + 846, hoja, y hoja + 4228—; la de Kleindorfer **no**, y por eso no se escribe ni una
  cifra suya. **Cincuenta y un datos verificados**, cuarenta y cinco nuevos. Entre ellos, **los
  puntajes que la ficha declaraba como no leídos con certeza**.

- **LA ESTRUCTURA (commit 3).** De **seis a NUEVE** pestañas principales. **Se mueve, no se
  reescribe**: de las **40** entradas, **cero** cambian de texto, de título o de conteo de hijas,
  y sólo **cinco** cambian de panel. **`SUBTIT` era el único enlace que se rompía solo** —un
  objeto literal de seis claves que decide el rótulo de sección del buscador— y entra en el mismo
  commit. Las **50** claves de «Ver referencia» resuelven en los dos árboles y **ningún destino
  cambia**; `refIr` deriva la subpestaña del **DOM**, así que siguió al nodo sola.

- **LAS DOS FICHAS (commits 4 y 5).** Masas pasa de **14 filas a 63** con los cinco bloques de la
  decisión (5), en su orden; embolígenas de **18 a 31**. **Dos retiros que la regla del 08/11
  obliga**: la cláusula «no se leyeron con certeza» y la fila de la **OMS**, cuya celda de Fuente
  decía «—». Medido con control positivo: las palabras prohibidas dan **cero** en las fichas
  nuevas y **tres** en la de HEAD.

- **LA COBERTURA.** **TC-761** a **TC-764**, los cuatro cayendo contra `bc62db2` por **25
  condiciones** y ninguna por excepción. **Seis casos viejos adaptados** —TC-502, TC-509, TC-531,
  TC-534 y TC-679—, y ⚠️ **tres de ellos no los encontró el censo por literales y sí la corrida**:
  TC-502 (A5) y TC-531 (A1) tenían el SEIS escrito como número suelto, y TC-534 (G1) afirmaba la
  ubicación del posoperatorio sin nombrar un literal que se moviera. **36 de 36 mutaciones
  dirigidas muertas**, con el md5 del árbol vivo idéntico antes y después.
  ⚠️ **El primer barrido dejó DOS sobrevivientes y las dos eran huecos reales**, del modo de falla
  que PANT-21 documenta: la cifra se contaba sobre el texto **entero** de la ficha.

- **EL A/B DEL PAPEL**, con el PDF y el PPT generados de verdad: **121 escenas, 148.572 claves y
  55.297 celdas**, y **cero diferencias** de superficie firmada **y de pantalla**. Excel **457** y
  campos **1026**, los dos idénticos.


- **LA LÍNEA BASE AL CIERRE: suite 773/779**, en **quince** lotes cubriendo los **779 casos
  distintos** —contados nombre por nombre, cero duplicados, con la guarda del arnés comparando lo
  listado con lo ejecutado: **779 de 779**—, en UNA sola pasada sobre el árbol sellado, con el
  pendrive `DISK_IMG` **verificado al abrir, en cada uno de los quince lotes y al cerrar**
  (diecisiete verificaciones) y el md5 de `index.html` **idéntico** antes y después
  (`f2587ad8`). Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más
  **TC-551** y **TC-557**, los dos intermitentes declarados. **Ningún rojo nuevo**, y los cuatro
  casos nuevos y los seis adaptados en verde.
  ⚠️ **LOS DOS INTERMITENTES SE CARACTERIZARON COMO MANDA ESTA CASA, con CUATRO corridas aisladas
  cada uno, y los dos pasan 4 DE 4**: TC-551 es el que `COR-f` declara —mide el chorro de la
  orejuela sin pausar la animación— y TC-557 el que `TGA-h` declara, con la firma de
  `elementFromPoint` fuera del viewport. Son del contexto de la suite, que corre los 779 casos en
  UNA sola página, y no de esta tanda.
  ⚠️ **Y TC-182 y TC-706, que PANT-24 dejó en rojo, salieron VERDES**, lo que confirma lo que esa
  tanda ya había medido: los dos pasan aislados y lo que los mueve es el contexto del arnés.

- **Semgrep 124 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
  nuevos.** **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea
  base exacta. **No empeoró.**

- **CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1440, 1000, 768 y 390 px ×
  dos temas), en las dos sondas: **nueve** botones de **44 px** de alto, la barra desplazándose
  **por dentro** desde los 1000 px, **cero** desplazamiento horizontal de la página, **cero**
  textos recortados, **cero** pestañas que no abren, las dos fichas **abiertas de verdad** con sus
  63 y 31 filas, **cero** celdas y filas vacías nuevas, y **CERO errores de consola y de página en
  los dos motores**. La única diferencia entre motores es de **métrica de fuente**: el contenido
  de la barra mide 1161 px en Chrome y 1179 en WebKit.
  ⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

- **Dónde está todo:** `docs/INVENTARIO_REFERENCIAS_P25.md`, `docs/CONTROL_MASAS_P25.md`,
  `docs/GUIA_PRUEBA_PANT25.md`, el puntero en `docs/mapa/referencias-subpestanas.md`, y
  `docs/PENDIENTES.md` → **P25-a**, **P25-b** y **P25-c**.

## PANT-30 — los documentos del Informe (constancia y tres consentimientos) y las prótesis valvulares en el Laboratorio (2026-11-10)

**Commits**: el inventario de la TAREA 0; el botón, el menú, la hoja editable, la constancia y la
impresión; los tres consentimientos, las hojas comunes y «Guardar en Imágenes»; la sección de
prótesis en pantalla; la misma sección en el PDF de auditoría; los ocho casos con el barrido de
mutaciones; y el sello con la documentación. Al empezar, `origin/main` = `HEAD` = **`41d9c1d`**,
el cierre de PANT-29, **ya publicado**, con `index.html` en md5 **`6aa22c01`**, **170.019**
líneas, **12.397.649** bytes, sello **`v20261110-0034`**, y el pendrive `DISK_IMG` montado.
Sello nuevo **`v20261110-1041`**, md5 **`f4ded2a9`**, **171.804** líneas.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

⚠️ **POR VIGESIMOSÉPTIMA VEZ SEGUIDA EL RENGLÓN DE TAMAÑO QUE SE ENCONTRÓ ESTABA BIEN**, y se
verificó de las dos formas que esta casa manda: el sello del pie (`#eco-build-sello`) coincidía
con el que `CLAUDE.md` publicaba, y `git show 41d9c1d:index.html` da **170.019** líneas,
**12.397.649** bytes y **`6aa22c01`**, los tres idénticos a lo que el renglón decía.

- **CINCO PREMISAS DE LA ORDEN NO SE REPRODUJERON, y dos de ellas decidieron cómo se
  implementa.** «Regenerar informe» es **«🔄 Regenerar Informe»**, con I mayúscula. No hay
  **catálogo de tipos de estudio**: hay **una casilla** (`#ete-es-ete`) y **dos** nombres, el eco
  de estrés no tiene interfaz y el test de burbujas es un módulo del estudio, no un tipo. No
  existe **campo de título del médico**. **La conclusión de cada prótesis NO es un campo
  guardado**: los cuatro evaluadores leen el DOM y el Laboratorio corre sin DOM. Y **«sin datos
  suficientes» es conclusión sólo de la aórtica**. Las cinco están medidas en
  `docs/INVENTARIO_P30.md`.

- **DOS PREMISAS DE MÉTODO, medidas en la TAREA 0.** Esta app **no usa `window.print()`** —lo
  declara `amiloImprimirPDF`: capturaba la interfaz entera—, así que el papel se arma con jsPDF,
  que es además lo que hace medible el formato. Y una `.lab-card` nueva **no puede llevar
  `data-ppt`** sin agregar una diapositiva al PPT, que esta tanda deja quieto: lleva
  `data-ppt-no` con su motivo.

- **PARTE A — UNA LISTA DE BLOQUES, UN MAQUETADOR, TRES EMISORES.** `docMaquetar` convierte la
  lista de bloques en una lista de operaciones de dibujo con sus coordenadas, y de esa única lista
  salen la hoja de pantalla, el PDF y la imagen. **La justificación se calcula palabra por
  palabra** y no se delega al `align:'justify'` de jsPDF: delegada, el PDF conoce la posición de
  cada palabra y la imagen no. **La casilla se dibuja, no se escribe** (U+2610 no existe en
  WinAnsi y `splitTextToSize` lo mide con métricas inventadas); los **acentos sí** se conservan.

- **LAS HOJAS, MEDIDAS EN EL PDF DE VERDAD**, coinciden con lo que la orden fija: constancia 1;
  cardioversión 1 + 1 de hojas comunes; burbujas 1 + 1; ETE 2 + 1, con «Antes del estudio»
  arrancando la hoja 2. La declaración y la tabla de firmas caen en la **misma** hoja en los tres
  y el pie está en **todas**.

- **Y PARA QUE ENTRARAN HUBO QUE MEDIR DOS COSAS, no apretar la tipografía.** El **aire entre
  bloques** se llevaba una hoja entera: el cuerpo de la cardioversión ocupaba 292 mm sobre una
  banda de 272. Y **`altoGrupo` mide la TINTA y no la `y` de cierre**: la `y` final incluye el
  margen que el último bloque deja detrás —2 mm en la tabla de firmas— y ese margen, al final de
  una hoja, no ocupa nada. Midiéndolo, el consentimiento de burbujas pasaba de hoja por **1,9 mm**
  de aire que no se imprime. Cierra con **5,3 mm** libres → **P30-b**.

- **LA HOJA NUNCA SE PISA.** El estado vive en memoria —un campo persistido serían campos del
  estudio y columnas de Excel nuevas, y esta tanda deja el Excel en 457 → **P30-a**—; si el médico
  editó y después cambia un dato, al reabrir aparece «Actualizar con los datos» y hasta apretarlo
  no se toca nada. Medido: la corrección y el nombre viejo siguen ahí, el nuevo todavía no.

- **«GUARDAR EN IMÁGENES» VA A `esqs` Y NO A `imgSlots`**, que es lo que deja el papel quieto:
  `imgSlots` es lo que el PDF del informe imprime en su página «Imágenes del estudio». Medido: tras
  guardar, `esqs` = 1 y los slots del estudio siguen en **cero**. `guardarEsquema` identifica por
  clave y **reemplaza**, así que el «actualizar» del pedido no necesita camino propio; dos
  guardados seguidos dejan **un** esquema. El prefijo `doc-` no choca con ninguna de las diez
  claves existentes, así que `diagGuardarIncluidos` no puede llevarse una hoja puesta.

- **PARTE B — LA SECCIÓN NO PUEDE LLAMAR A NINGÚN EVALUADOR DE PRÓTESIS**, y eso decide todo su
  diseño: los cuatro leen el DOM. Posición, tipo y modelo salen de **campos guardados**; el
  trastorno, del **texto del informe**, que es el mismo mecanismo con que esta pestaña ya
  clasifica la geometría del VI y el grado diastólico, y la pantalla lo **dice**. El precio, en
  **P30-e**.

- **LAS OCHO CONCLUSIONES SE MIDIERON EN EL NAVEGADOR**, generando el informe de verdad en once
  escenas, y eso corrigió dos cosas que el código solo no decía: la aórtica emite «con posible
  estenosis» **sin** la palabra «protésica» adentro —de ahí que se busque sólo dentro de las
  oraciones que nombran una prótesis, o se contaría la estenosis aórtica **nativa** de otro
  párrafo—, y la mitral y la pulmonar **no escriben conclusión**, lo que confirma en la salida
  real lo que AUD-PROT ya había medido. Las categorías se evalúan de la **más específica a la más
  general**, por el mismo motivo que `LAB_EM_CAT`.

- **DOS PILAS Y NO UNA** en el gráfico: las reparaciones no se suman a las prótesis. **«Hallazgo
  aislado, sin veredicto» va aparte** igual que «sin datos suficientes»: la propia app dice que no
  hay veredicto. Y el **«con alteración» de un modelo sale de los trastornos de SU posición**: un
  estudio con prótesis aórtica y mitral no le atribuye a la mitral la estenosis de la aórtica.

- **UNA SOLA CONFIGURACIÓN DE GRÁFICO PARA LOS DOS DESTINOS** (`_labProtChartCfg`), que es el
  patrón de `_labValvChartCfg`. En el PDF, la sección cae **entre** Valvulopatías y «Función VD» y
  su gráfica se coloca con **150 mm**, un ancho que ningún otro gráfico del documento usa.

- **UN DEFECTO PREEXISTENTE ENCONTRADO Y DECLARADO SIN TOCARLO (P30-d)**: la última línea de
  `showTab` lee el `window.event` **global**, y después de una escritura en IndexedDB ese global
  es el `success` de la transacción, cuyo `target` es un `IDBTransaction` —que no tiene
  `classList`—, así que la función aborta. Reproducido y aislado: con un `setTimeout` de 10 ms el
  global vuelve a `'undefined'`. No se arregló porque la orden dice anotar y no cambiar.

- **UN DEFECTO PROPIO, ENCONTRADO RELEYENDO MI CÓDIGO**: la celda del «con alteración» de la
  tabla de modelos llevaba **dos atributos `style`** y el navegador se queda con el primero, así
  que en las filas grises perdía la alineación a la derecha. No da error y no se ve salvo mirando
  una tabla con filas de los dos tipos.

- **LA VERIFICACION.** A/B contra `41d9c1d`, con el PDF y el PPT generados de verdad: **121
  escenas, 148.572 claves y 55.297 celdas de Excel**, con **CERO diferencias de superficie
  firmada** y cero de pantalla. ⚠️ **Ese cero de pantalla es un CONTROL NEGATIVO y se declara**:
  el arnés no abre el menú «Documentos», no abre la hoja y no abre la sección del Laboratorio. Lo
  que prueba lo visible son las cinco sondas propias. **47/47 mutaciones dirigidas muertas**, en
  worktree y nunca sobre el vivo, con el md5 del árbol vivo idéntico antes y después. Semgrep
  **124 WARNING / 0 ERROR**, la línea base. Sin huérfanos nuevos. **Cero campos guardados nuevos**
  (1010 contra 1010) y el mapa del Excel idéntico.

- **OCHO MUTACIONES SOBREVIVIERON AL PRIMER BARRIDO Y SE REPARTIERON EN TRES CLASES.** **Dos eran
  DEFECTOS**, no huecos: `hidden` no oculta un `.btn` en esta app, así que la mutación no ocultaba
  nada **y** mi botón «Quitar de Imágenes» se veía siempre. **Cinco eran huecos reales** de mis
  condiciones, cada uno por su motivo medido: la escena tenía todos los datos cargados; la
  condición leía `G.ML`, o sea la misma constante que debía verificar; ninguna oración emparejaba
  con dos categorías a la vez; la estenosis nativa vivía en un estudio **sin** prótesis, así que
  nunca se clasificaba; y las condiciones llamaban a `labProtRender` directo, sin pasar por la
  rama de cero estudios de `labInit`. **Y dos no eran ni una cosa ni la otra**: la regla de «la
  declaración y las firmas nunca se separan» y su medición por tinta **no se ejercitan** con
  ninguno de los tres documentos, porque en los tres el grupo entra donde cae. Se armó una escena
  que la obliga, que **busca** el borde en vez de adivinarlo.

- ⚠️ **Y ESA ESCENA ENCONTRÓ UN ARTEFACTO DE SÍ MISMA ANTES DE MEDIR ALGO**: con sólo bloques de
  espacio la hoja llega al borde **sin ninguna operación de dibujo**, y la guarda `cur().length`
  del salto —que está para no abrir una hoja en blanco, y está bien que esté— no deja saltar.
  Parecía un defecto de la regla y era un defecto de la escena.

- ⚠️ **LA MUTACIÓN 08 SOBREVIVIÓ A DOS INTENTOS**, y los dos fallos dicen algo: con el dato en
  **cadena vacía** el marcador no queda crudo —se reemplaza por nada—, así que lo que se pierde es
  la **raya**; y en la constancia la ciudad **no pasa por `docSust`**, además de que la firma ya
  trae «Matrícula: ____» sin médico configurado, o sea el denominador envenenado por dos lados.
  La condición que la mata mide la declaración de un consentimiento, que es donde el texto lleva
  el marcador de verdad.

- ⚠️ **PLAYWRIGHT NO ESTABA INSTALADO Y DOS ARNESES ESTABAN MUERTOS.** `npm ls -g` da tres
  paquetes y ninguno es playwright; en `~/Library/Caches/ms-playwright` quedan los binarios de una
  instalación que ya no existe —`webkit-2370`, el de la 1.64—. `_probe_pant24ab.mjs` salía por su
  `process.exit(2)` de «SIN PLAYWRIGHT», así que el A/B no habría corrido. `_p30cdp.mjs` habla
  **CDP directo** contra el Chrome del sistema —el camino que `test_clinico.mjs` ya documenta— y
  sirve la app por **HTTP**, porque en `file://` el origen es opaco y no hay localStorage ni
  IndexedDB. `_probe_pant30ab.mjs` es el arnés de PANT-24 con el **cuerpo sin tocar** y sólo
  cambia quién abre el navegador y quién evalúa. Para el cruce de **WebKit** se instaló el paquete
  **fuera del repo**, en el directorio temporal de la sesión.

- ⚠️ **CINCO DENOMINADORES VACÍOS QUE ESTA TANDA PAGÓ**, y los cinco se leen igual que «está todo
  bien»: `showTab` buscando un `[onclick]` que no es el de la pestaña —el botón informaba 0×0 y el
  menú contaba como «opción inactiva»: tres mediciones falsas de una causa—; la subpestaña
  «Mediciones» **nace oculta**, así que el acordeón abría y todo medía 0×0 con el gráfico ya
  creado; `showTab` después de escribir en IndexedDB (**P30-d**); `valvSevConfirmada` no está en
  `window`, así que `guardarInforme` devolvía `false` **sin un solo toast**; y contar las imágenes
  del PDF con `/I<n> Do` daba **12 en los dos lados**, con la gráfica y sin ella.

- ⚠️ **Y EL ACENTO GRAVE EN MIS PROPIOS COMENTARIOS, TRES VECES**, dentro de los cuerpos de los
  casos, que son template literales. Lo cazó `node --check` las tres.

- **EL CRUCE DE DOS MOTORES.** Chrome (el del sistema) y WebKit, en 1440 / 1000 / 768 / 390 px y
  en los dos temas: **dieciséis cruces por motor**, y **coinciden**. En los dieciséis: el botón en
  **44 px** y visible, las **cuatro** opciones con 44 px de alto, la hoja del ETE con sus **6.859**
  caracteres y **52** controles editables, las casillas en **dos** columnas salvo a 390 px donde
  pasan a una, el maquetador dando **tres** hojas y **174** operaciones de dibujo **idénticas en
  los dos motores**, la sección del Laboratorio abierta con su gráfico (1202 / 778 / 706 / 328 px
  de canvas), el resumen en dos columnas a 1440 y 1000 y en una a 768 y 390, **cero**
  desplazamiento horizontal y **CERO errores de consola y de página**. La única diferencia es
  **P30-g**: WebKit desborda el texto justificado **1,51 y 3,28 px** en dos bloques, a 768 px y en
  los dos temas. ⚠️ **WebKit de Playwright no es Safari**, y se declara.

- ⚠️ **Y PLAYWRIGHT HUBO QUE INSTALARLO FUERA DEL REPO PARA PODER CORRER ESE CRUCE.** La caché
  tiene `webkit-2370` —el de la **1.64**— y `chromium-1234` —el de la 1.62—, o sea una caché
  mezclada de una instalación que ya no existe; se probaron seis versiones hasta dar con la que
  empareja. Se instaló en el directorio temporal de la sesión, no en el repositorio.

- **LA SUITE, LIMPIA, SOBRE EL ÁRBOL SELLADO: 804/809**, con los **809 ejecutados** contados por
  el arnés, el md5 de `index.html` **idéntico** antes y después (`f4ded2a9`) y el pendrive
  `DISK_IMG` verificado **diecisiete** veces —al abrir, en los quince lotes y al cerrar—. Los
  rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-557**, el
  intermitente que `TGA-h` declara, que pasa **3 de 3** corrido aislado. **Ningún rojo nuevo.**

- **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta.
  **No empeoró.**

## PANT-31 — la hoja de los documentos del Informe y la casilla de PPT de las prótesis (2026-11-10)

**Commits**: el inventario de la TAREA 0; el botón al rincón derecho con la hoja completa, el pegado
llano y el cierre que pregunta; la constancia en tres oraciones con el logo a la izquierda y el
nombre centrado; los tres consentimientos y las hojas comunes; la casilla de PPT de las prótesis;
los seis casos con los arneses; los tres sobrevivientes del barrido; el sello con la guía manual; y
la documentación. Al empezar, `origin/main` = `HEAD` = **`e531b73`**, el cierre de PANT-30, **ya
publicado**, con `index.html` en md5 **`f4ded2a9`**, **171.804** líneas, **12.501.930** bytes, sello
**`v20261110-1041`**, y el pendrive `DISK_IMG` montado.
Sello nuevo **`v20261110-1327`**, md5 **`fcb65077`**, **172.247** líneas, **12.532.229** bytes.
**El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**

⚠️ **EL RENGLÓN DE TAMAÑO QUE SE ENCONTRÓ ESTABA CORTO POR OCHO LÍNEAS, y es la primera vez en
veintiocho tandas.** `CLAUDE.md` publicaba **171.796** líneas y `wc -l` daba **171.804**; el md5
(`f4ded2a9`) y el sello sí coincidían, y `git show e531b73:index.html | wc -l` da **171.804**, así
que el archivo era el bueno y lo que estaba corto era el renglón. Corregido en el commit 9.

- **TRES PREMISAS DE LA ORDEN NO SE REPRODUJERON, y dos decidieron cómo se implementa.** (1) **«El
  médico no pudo editar la hoja» es FALSO**: medido con clic real y teclado real por CDP, el
  párrafo, la viñeta y la casilla de dos columnas se editan en los cinco anchos. (2) **El círculo
  con las iniciales NO estaba en el rincón izquierdo**: salía a la derecha, x 189 de 210 mm en el
  papel y x 1054 en pantalla. (3) **Escape ya cerraba la hoja y el visor de la miniatura ya cerraba
  con Escape y con un clic afuera**. Las tres están en `docs/PENDIENTES.md` → **P31-a** y medidas en
  `docs/INVENTARIO_P31.md`.

- **EL DEFECTO ERA UNA LÍNEA DE CSS.** `.doc-hoja-wrap` es `display:flex` y sin `align-items:
  flex-start` su valor computa **stretch**: la hoja recibía un alto **definido** de 783 px y
  **1.502 de los 2.285 px de tinta del ETE se dibujaban fuera del papel blanco**, sobre el fondo
  oscuro. Cero desborde horizontal y cero texto recortado en los cinco anchos: el problema era
  entero vertical, y por eso «sólo se lee bien al imprimir» — el PDF lo maqueta jsPDF en
  milímetros.

- **LA HOJA DE PANTALLA PASA A SER UNA A4 DE VERDAD**, con el cuerpo en los **puntos** de la misma
  `def` que maqueta jsPDF y los seis tamaños derivados por `calc(var(--doc-sz) + n pt)` —en `em` no
  se podía: `em` es un cociente y cambia con cada documento—. `docZoomAjustar` escribe el `zoom` que
  la hace entrar, con `Math.floor` (redondear hacia arriba trae la barra horizontal) y
  `flex-shrink:0` (un item flex encoge y el zoom calculado salía 1).

- **LA PRIMERA MEDICIÓN DE LA TANDA CONFIRMÓ LA PREMISA SOBRE LA PANTALLA DE LOGIN.**
  `#login-overlay` es `position:fixed` con `z-index:2147483000`: `elementFromPoint` devolvía el
  overlay y el clic real caía ahí. El arnés gana `entrar()`, que pone la misma marca de sesión que
  deja `doLogin` y cierra el aviso legal — **no se tipea la contraseña**.

- **Y EL TECLADO DEL ARNÉS ESCRIBÍA CADA LETRA DOS VECES**: `keyDown` con texto **más** un `char`, y
  los dos insertan en Chrome. «XKZ» entraba como «XXKKZZ».

- **LA LÍNEA DE «capacitado para recibir la información» NO TENÍA CASILLAS EN EL PAPEL.** Era un
  `{t:'p'}` con los U+2610 **dentro** del texto y `docSan` los convierte en un espacio, así que se
  imprimía «el paciente   sí   no se encuentra capacitado»: dos huecos en una línea que el paciente
  tiene que marcar. El `cajas: 1` que llevaba era una **bandera muerta** —nadie la leía y
  `docBloquesNuevos` ni la copiaba, igual que `neg`—. Hoy es un bloque `pchk` y `parrafoCasillas` la
  maqueta palabra por palabra dibujando un cuadrado donde está cada glifo. **El texto no cambia una
  palabra.**

- **`def.hojas` NO LO LEE NADIE, y mentía**: decía 1 hoja para la cardioversión y el test de
  burbujas, que el PDF imprimía en 2. Se actualizó a 2 y **TC-799 lo compara contra el PDF generado
  de verdad**, así que ya no puede pudrirse en silencio (**P31-d**).

- **LA DIAPOSITIVA DE PRÓTESIS NO PUEDE APILAR SUS DOS PILAS**, y se midió: `_pptAddChart` se usa con
  **una sola serie** en las catorce hojas del generador y en todo `index.html` no hay un solo
  `barGrouping`. Antes que inventar un mecanismo, las barras van con `gBarras` y las categorías
  **posición · tipo** combinadas, con las reparaciones rotuladas «(rep.)». Ningún número se pierde
  (**P31-b**).

- **CUATRO DE MIS PROPIOS CASOS CAÍAN POR EXCEPCIÓN Y NO POR CONDICIÓN**, y es la regla de esta
  casa: una llamada pelada a una función que la línea base no tiene tira `ReferenceError` y el caso
  cae sin decir **qué** falta. Hoy los cuatro declaran la ausencia como condición.

- **TRES MUTACIONES SOBREVIVIERON AL PRIMER BARRIDO Y LAS TRES ERAN HUECOS DE COBERTURA**, cerrados
  con condiciones nuevas y no aflojando la mutación: el **tope de 1 del zoom** (en la ventana del
  suite el cociente ya es 0,922, así que ahí `Math.min` no hace nada), el **pegado del `text/html`**
  (`execCommand('insertText')` lo mete como **texto**, así que contar elementos no lo veía) y el
  **corte del Escape** (el oyente genérico elige el diálogo visible más alto, que en este árbol no
  siempre es la hoja, así que la mutación no se veía en el estado final — hoy se mide la
  **propiedad** con un centinela propio).

- **EL ACENTO GRAVE DENTRO DE MI PROPIO COMENTARIO, DOS VECES EN LA MISMA TANDA**, en ocho
  comentarios nuevos dentro del cuerpo de un caso. Lo cazó `node --check` las dos veces.

- **LA VERIFICACIÓN.**
  ⚠️ **Y EL HALLAZGO DE MÉTODO MÁS CARO DE LA TANDA ES NUEVO: UN ACENTO GRAVE DE MÁS NO SIEMPRE ROMPE
  EL PARSEO.** Dos, alrededor de «indexOf», en un comentario que agregué a **TC-798**, cerraron su
  template antes de tiempo, y lo que quedó era JS **válido** —una cadena, un `.indexOf` y un `-1`—,
  así que `node --check` **pasó** y el caso quedó registrado con `fn` igual al **número −1**: el runner
  lo evaluaba, le devolvía `undefined` y lo reportaba como «el caso no declara NINGUNA condición».
  Lo encontré imprimiendo `c.fn.length`, que dio **2**. **Y EL BARRIDO DE MUTACIONES LO CONTÓ COMO
  COBERTURA**: un caso que falla siempre produce un `✗`, y el scorer lee el `✗` como «muerta», así que
  las **seis** mutaciones declaradas a TC-798 salieron «muertas» en los dos primeros barridos sin que
  eso probara nada. Se rehizo el barrido entero. El runner gana un **guardián de arranque** —el cuerpo
  de todo caso tiene que ser una **cadena** de más de 40 caracteres, y si no sale con 1— verificado por
  mutación: reintroducir los dos acentos graves en una copia lo pone en rojo con el id del caso.
  **A/B contra `e531b73`, con el PDF y el PPT generados de verdad: 121 escenas, 148.572 claves,
  55.297 celdas de Excel y CERO diferencias de superficie firmada** —informe en los tres estilos, EN
  SUMA, las **457** columnas, los campos, el Laboratorio, el PDF en sus seis plantillas y el PPT de un
  estudio—. Su **cero de pantalla es un control negativo declarado**: ese arnés no abre el menú, ni la
  hoja, ni la sección del Laboratorio, ni tilda la casilla; lo que prueba la Parte A son las cuatro
  sondas propias y TC-795 a TC-800. **44/44 mutaciones dirigidas muertas**, en worktree y nunca sobre
  el vivo, con el md5 del vivo idéntico antes y después; los tres sobrevivientes del primer barrido
  eran **huecos de cobertura** y se cerraron con condiciones nuevas —el tope de 1 del zoom, que en la
  ventana del suite no hace nada; el pegado del `text/html`, que `execCommand` mete como **texto** y
  contar elementos no veía; y el corte del Escape, que se mide con un **centinela** porque el oyente
  genérico elige el diálogo visible más alto y en este árbol no siempre es la hoja—.
  **Suite 809/815** en quince lotes, en UNA pasada sobre el árbol sellado, con los 815 ejecutados, el
  md5 idéntico antes y después y el pendrive `DISK_IMG` verificado diecisiete veces; los rojos son
  **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-551 y TC-557**, los dos
  intermitentes declarados, que pasan **3 de 3 corridos aislados**. **Ningún rojo nuevo**, y **TC-753 quedó verde** después de corregir lo que
  tenía razón en marcar: mi reflujo del renglón de tamaño había partido el sello y el md5 en dos
  líneas. **Chrome y WebKit coinciden en los VEINTE cruces** (dos motores × 1440, 1280, 1000, 768 y
  390 px × dos temas): los dos bordes derechos alineados, cero solapados, la hoja con el mismo zoom
  (1 / 1 / 1 / 0,937 / 0,461), **toda la tinta dentro del papel**, cero desborde horizontal, tres
  hojas de PDF, el cuerpo en 13,6 px = 10,2 pt exactos, el encabezado en tres columnas con el nombre a
  **0,0 px** del centro, la edición y el pegado llano, la pregunta de cierre con su foco y su tarjeta
  dentro de la pantalla, la casilla en 44 × 44 px igual a la de «Valvulopatías», y **cero errores de
  consola y de página en los dos motores**. Las dos únicas diferencias entre motores son de métrica de
  fuente: 2 px de ancho en el botón (134 contra 132) y tres textos que WebKit informa recortados sin
  ganar un píxel de desplazamiento (**P31-f**). Semgrep **124/0**, la línea base; **sin huérfanos
  nuevos**, medido en los dos árboles; **celular 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada
  ancho** —el archivo del barrido es **idéntico byte por byte** al del árbol base—. Lo declarado, en
  **P31-a** a **P31-g**; el mapa, en `docs/mapa/pant31-hoja-ppt.md`; el inventario, en
  `docs/INVENTARIO_P31.md`; las fichas, en `docs/mapa/tests-fichas-795.md`; la guía manual, en
  `docs/GUIA_PRUEBA_PANT31.md`.

---

## ECO-CONECTOR-2 (2026-11-12) — el panel compacto, el sondeo, el aviso, la bandeja y la regla

**Qué pidió el médico.** ECO-CONECTOR-1 dejó la tarjeta de CeiboLink y la capa de comunicación,
probadas contra el conector real: un equipo nuevo queda en cuarentena, el médico lo permite y sus
imágenes pasan a «esperando». Faltaba que EcoSmart **avisara** de esas imágenes y las
**incorporara**. Y además: el médico vio el panel en pantalla y lo quiso **más compacto**.

**Qué se hizo.** Seis cosas, en tres commits de código y uno de documentación:

1. **El panel compacto.** La cabecera en dos renglones —la luz con el interruptor y
   «Actualizar», y los tres números— y cuatro secciones plegables `<details>` **nativas**,
   cerradas. Un renglón por equipo, con el apodo y las acciones en su propio plegable; «Equipos»
   se abre **sola** si hay uno esperando decisión. «Desvincular» baja a Ajustes. Medido: de
   **1195 a 456 px** a 1440 px, un **62 % menos**.
2. **El sondeo**, cada 15 s, sólo con la pestaña a la vista y sólo si el módulo está activado y
   vinculado. La lista de imágenes se pide sólo si el estado dice que hay algo.
3. **El aviso**, con el molde de «Nuevo estudio» y sus tres salidas, sin un solo dato del
   paciente. Agrupación por **ventana deslizante de 2 minutos** por equipo. Y el aviso de equipo
   nuevo con Permitir, Bloquear y Más tarde.
4. **Adjuntar al estudio** por la puerta única `mediosImportar`, de a una y en serie, con la
   confirmación a CeiboLink **sólo cuando la imagen quedó escrita**.
5. **La bandeja de imágenes sin estudio**, en una base propia (`ceibomed_bandeja`), fuera de toda
   lista de estudios, del Excel, del censo y del PDF **por construcción**.
6. **La regla de paciente**: con imágenes de CeiboLink se exige nombre **Y** documento, con un
   predicado único que falla cerrado; y el aviso de espacio al 85 % y al 95 %.

**Commits:** `6f69387` (el conector falso) · `2f6e495` (el código) · `36899c3` (los casos y dos
defectos que destaparon) · el de documentación.

**Cobertura:** TC-842 a TC-851, los diez cayendo **0/10** contra `8afba18` por su denominador
declarado y **ninguno por excepción**. Seis casos adaptados (TC-833, TC-834, TC-837, TC-838,
TC-839, TC-841), tres de ellos **más fuertes** que antes. TC-161 pasa **sin adaptar**.

**Lo declarado:** `docs/PENDIENTES.md` → **EC2-a** a **EC2-j**. El mapa:
`docs/mapa/ec2-aviso-bandeja.md`. Las fichas: `docs/mapa/tests-fichas-842.md`. La guía manual:
`docs/GUIA_PRUEBA_EC2.md`.

**Tres hipótesis de la orden que resultaron falsas:** `_dcmImgLeer` no leía ningún dato del
paciente; esta app no tiene ninguna barra de progreso; y el campo `origen` está en la lista
cerrada del guardado pero su **valor** se normaliza, así que `'ceibolink'` no sobrevive.

---

## MEDIR-2 — 2026-11-13 · el visor completo y la comunidad bloqueada

**Siete commits.** Sello `v20261113-1953`, md5 `08eb08c0`, 181.730 líneas. Línea base:
**`671d52b`** (el cierre de MEDIR-1).

Continúa MEDIR-1 y cierra sus cuatro puntos pendientes más el bloque de rojos y seguridad:

1. **Bloque A — rojos y seguridad.** Los cuatro rojos del visor eran NUEVOS y del rediseño
   (verificado contra `ff8c585`). **Dos eran defectos reales de accesibilidad** y se arreglaron
   en la app: el contraste del rótulo del selector en tema claro (3,44:1 → 4,70) y su área táctil
   (28 px → 44 por un `::after`). Las otras condiciones quedaron **invertidas**. TC-244 no estaba
   roto: su denominador de 380 px fijos dejó de morder. **TC-850** no fallaba por el azar del
   conector sino por **dependencia de orden**. **Semgrep vuelve a 126/0 y M1-d queda cerrado.**
2. **Bloque B — la tabla de medidas en cinco columnas**, con un solo armador para los dos
   cajones, las filas calculadas sin botones y «Borrar» por el camino que ya existía.
3. **Bloque C — los nombres del Doppler pulmonar.** «VP» medía lo mismo que «Vmax EP» y se
   fundieron en «Vmax pulmonar»; «Vmax IP» se abrió en proto y telediastólica. **Cero bandas
   inventadas.**
4. **Bloque D — el Área por aurícula (AI y AD)**, con su contorno rotulado y su resultado en el
   panel guía. **No escribe un solo campo**, medido con el censo del formulario.
5. **Bloque E — Simpson en mL y mL/m²**, indexado por `getBSA()`, con el aviso cuando falta el
   peso o la talla. El cálculo no se tocó.
6. **Bloque F — la comunidad de desarrollo de IA, bloqueada** en sus seis partes, con un solo
   estado, un solo nombre, el cartel propio con su texto exacto y **cero envíos**.

**Cobertura:** TC-882 a TC-886 (0/5 contra `671d52b`, ninguno por excepción) y **ocho** casos
adaptados: TC-208, TC-236, TC-241, TC-244, TC-850, TC-250, TC-257 y TC-262. **13 mutaciones
dirigidas, 12 muertas y 1 declarada** por sobrevivir a la escena.

**Lo declarado:** `docs/PENDIENTES.md` → **M2-a** a **M2-f**. El mapa:
`docs/mapa/medir2-tabla-anahi.md`. La guía manual: `docs/GUIA_PRUEBA_MEDIR2.md`.

**Dos preguntas para el médico (M2-c):** si prestarle a «Vmax pulmonar» del visor la banda de
`vp_vmax` (`[0,2 – 8]` m/s), y qué hacer con las dos filas de la IP, que no tienen de dónde
prestar.

**Tres hipótesis de la orden que resultaron falsas:** el conector falso **no** genera el id de
equipo al azar (es fijo; lo que faltaba era el apodo del caché); TC-244 **no** estaba roto sino su
denominador; y **tres** rojos más del cajón 2D y del Doppler (TC-250, TC-257, TC-262) que la orden
no nombraba y que la batería destapó.

**La tanda se PAUSÓ** a pedido del médico con la batería en el lote 17 y se retomó al día
siguiente. Lo que el cierre destapó, en `docs/PENDIENTES.md` → **M2-g**:

- ⚠️ **El `row-gap` de 16 px NO aplicaba, y era un defecto real.** El marcado emitía `gap:3px`
  **en línea** y ese atajo fija los dos ejes, así que le ganaba a la hoja: el hueco efectivo
  seguía en 3 px y con la fila **envuelta** había **tres pares de áreas táctiles solapadas**.
  Arreglado con `column-gap:3px` en línea y el vertical en la hoja, **sin `!important`**. Medido
  en los ocho cruces de la sonda nueva, y **la mutación que antes sobrevivía ahora muere**: no
  sobrevivía por la escena, era **equivalente**.
- ⚠️ **«TC-882 y TC-883 pasan aislados» era una medición vieja**, de antes de los bloques C y F.
  Corridos hoy fallan igual, y con ellos TC-886: los tres eran defectos **míos** —los toggles
  `d2Modo` y `dopModo`, más un rótulo que el bloque C renombró— y no de la app. **Lote 16: 55/55.**
- **Las tres rutas al informe, ejercitadas de verdad** y no sólo verificadas sobre el diff:
  21,5 / 22,4 / 18,6 / 58 en los campos, en los ocho cruces.
- **Cuatro de los trece casos no caen contra `671d52b`**, cada uno con su motivo: TC-236 y TC-241
  afirman el rediseño de MEDIR-1, que ya está en esa base, y discriminan contra `ff8c585`; TC-244
  y TC-850 cambiaron su denominador y su fuente de dato, que valen igual a los dos lados.

**Sonda nueva:** `scripts/_probe_medir2.mjs` — dos motores × dos anchos × dos temas reales.

---

## MEDIR-3 (2026-11-14) — el panel del visor, los botones, la calibración de velocidad y el FAC del VD

**Línea base:** `3e64801` (cierre de MEDIR-2), sello `v20261114-0031`, md5 `3b0e2373`.
**Sello de cierre:** `v20261114-2057`. **Pendrive `DISK_IMG` montado** y verificado al abrir, en
cada uno de los diecisiete lotes y al cerrar.

El médico probó MEDIR-2 en Safari y pidió cambios al panel de medidas. Se **descartaron** la tabla
única con todos los datos y la biblioteca de medidas: no se construyen. **No** entran en esta tanda
las dos vistas, la casilla «A la app» ni escribir en ningún campo del informe.

**Commits:** `8b75e08` (bloque 0, el inventario — no toca `index.html`) · `d179c64` (bloques A a E) ·
el de cobertura · el de documentación y sello.

### Qué se hizo

- **A1** — el negro de los costados de la imagen pasa de **228 px a cero**: se mueve de
  `cine-lienzo` a `cine-recorte`, que tiene el tamaño de la imagen. El tope del modal sube de
  **1180 a 1500 px** y la columna de medición de **310 a 380**, así que la imagen y el panel ganan
  espacio a la vez. **No se recortó la imagen, no se le hizo zoom y el canvas sigue en píxeles de
  imagen**, así que la calibración no se entera.
- **A2** — el selector queda **fijo** arriba: el `overflow` baja al `.cine-der-scroll` nuevo y
  `cine-side` es su hermano con `flex:0 0 auto`.
- **A3** — **una medida por fila**. Se retira `tablaCols`, que repartía en dos tablas lado a lado:
  el cajón desbordaba **179 px** (Chrome) y **181** (WebKit). La tabla pasa de cinco columnas a
  **cuatro**, con la unidad dentro del valor, porque con cinco no entraba ni sola (**32 / 34 px**).
- **A4** — valor en **17 px** y unidad en **9,5**; **nueve textos** movidos a un globo ⓘ propio y
  **ninguno perdido**.
- **A5** — el VI queda **SIVd, DDVI, PPd, SIVs, DSVI, PPs** y el **Diam TSVI pasa a Aorta**,
  conservando la clave `vi.tsvi` y con ella el valor compartido y la ruta `diam_tsvi`.
- **A6** — sale el botón «Volumen», sin tocar ningún cálculo.
- **A7** — medido: el cambio de estructura **ya funcionaba**; lo que quedaba apilado eran las dos
  tablas del reparto y la de «sin asignar», y es lo que se cerró.
- **B** — los ocho botones en **44 px** exactos y **118** de ancho, misma fila. El azul queda
  **sólo** para el modo prendido; el contraste de su rótulo pasa de **3,21 a 5,96** de noche.
- **C** — la calibración toma **dos puntos con el valor de cada uno**, en m/s, y de ahí salen la
  escala **y** la posición del cero, que se dibuja rotulado «0». El modo M apaga la herramienta por
  **tres capas**; «Recalibrar vel.» se conserva.
- **D** — el VD entra al gesto de Área en sus **dos fases** y su tabla da las dos áreas con los
  rótulos de la app más el **FAC** calculado. **No escribe un solo campo** y no publica ningún corte.
- **E** — «Vmax pulmonar» toma la banda de `vp_vmax`, **[0,2 – 8] m/s**. Las dos de la IP quedan sin
  banda, declarado.

### Lo que la medición dio vuelta

- **El punto A7 ya funcionaba** para el cambio de estructura, medido antes de tocar nada.
- **El punto B tenía dos culpables con nombre** (`cine-guardar` y `cine-med-cap`, por
  `cine-b-alto`) y además un tercer problema que la orden no nombraba: **el azul del modo no
  llegaba a 4,5:1 de contraste**.
- **H3 con matiz**: el cero era el **primer clic**, asumido sin preguntar su valor.

### Cinco defectos míos que encontró la medición y no la lectura

El predicado del modo M que bloqueaba cualquier imagen 2D y con eso **apagaba el cajón Doppler**;
la cadena `else if` de `_d2Filas` que **reasignaba** las filas y dejaba el Diam TSVI fuera de Aorta;
`_medFacVD(20, null)` dando **100 %**; `_medInfoBoton` llamado dos veces y **sobrescribiendo** sus
propios textos; y el relleno de 5 px que dejaba **cuatro pares** de áreas táctiles solapadas entre
filas. Todo en `docs/PENDIENTES.md` → **M3-e**.

### Cobertura

**Cinco casos nuevos, TC-887 a TC-891**, y **diez adaptados** —TC-882, TC-883, TC-885, TC-257,
TC-262, TC-197, TC-249, más **TC-193, TC-251 y TC-256** que la batería destapó (**M3-h**)—, con
cinco condiciones **invertidas**. **Los quince caen 0/15 contra `3e64801`** y ninguno por excepción.
**Tres mutaciones dirigidas, las tres muertas**, en un worktree y nunca sobre el vivo, con el md5
del vivo idéntico antes y después.

**Línea base al cierre: suite 894/899** en diecisiete lotes, los 899 ejecutados, md5 idéntico y el
pendrive verificado diecinueve veces; los rojos son los tres de siempre (TC-376, TC-390, TC-406) más
los dos intermitentes declarados (TC-182, TC-551), que pasan aislados. **Ningún rojo nuevo.**
**Semgrep 126/0**, sin huérfanos nuevos, **celular 59 / 67 con 18 ALTA** —la línea base exacta— y
**Chrome y WebKit coincidiendo en los ocho cruces** con cero errores de consola y de página.
**Las cuatro rutas al informe ejercitadas de verdad**: 21,5 / 22,4 / 18,6 / 58 en los dos motores.

**Mapa:** `docs/mapa/medir3-panel-botones-calibracion.md` · **inventario:**
`docs/INVENTARIO_MEDIR3.md` · **sonda:** `scripts/_probe_medir3.mjs` · **guía manual:**
`docs/GUIA_PRUEBA_MEDIR3.md` (14 pasos) · **lo declarado:** `docs/PENDIENTES.md` → **M3-a** a **M3-g**.

## CUADROS (2026-11-18) — los doce cuadros del PDF, la grilla de tres y la tarjeta «Cuadros»

**Qué se pidió.** Un nuevo armado del PDF —doce cuadros de datos, de a tres por fila, con las
lesiones valvulares como líneas dentro del cuadro de su estructura y sin un solo valor de
referencia— y un botón nuevo en el Informe que abra una tarjeta con esos mismos cuadros, donde el
médico pueda quitarlos, recuperarlos y reordenarlos arrastrando. **Dos correcciones a mitad de
camino**: la configuración **no se descarta** al abrir otro estudio ni al limpiar —vale para todos
hasta «Restablecer»— y el botón muestra un **punto de aviso** cuando no es la de fábrica.

**El diseño.** Las definiciones salen de `generarPDFReal` a un **dueño único**, `cuadDefs`, que lee
también la tarjeta: con dos listas, la pantalla y el papel firmado podrían mostrar cuadros
distintos. Los derivados que vivían en el bloque de pre-cálculos de esa función se **mudaron
enteros y textuales** a `cuadCtx`, que `generarPDFReal` ahora **consume** — no se copió una línea.

**Lo que salió del papel:** la fila de cuadros de válvulas en los **ocho** estilos —también en los
que caía en una segunda hoja—, **todos** los valores de referencia, el resumen de la aorta que
«Otros» publicaba por segunda vez, y el AVA del cuadro del gasto. **Lo que entró:** las líneas de
válvula, el asterisco de la aorta con su pie, el DVI en el cuadro de continuidad y el cuadro
«Otros» en una sola línea.

**Dos cuadros publican más filas que las que la orden enumera, y es deliberado:** el cayado, la
aorta descendente, la FEVD y la relación VD/VI son números MEDIDOS que no salen en ningún otro
cuadro, y en esta casa ninguno desaparece del papel. Declarado en **CUAD-a**.

**Lo medido.** PDF generado de verdad y **mirado rasterizado** —el mismo estudio pasa de **tres
hojas a dos**—; los **ocho estilos** sin una fila de válvulas y sin un valor de referencia, con la
configuración reflejada en los ocho; **Chrome y WebKit** coincidiendo en los seis cruces con cero
errores de consola y de página; la tarjeta **sin escribir un solo campo**, con el censo de todos
los controles con id idéntico antes y después; **Semgrep 126 / 0**, sin huérfanos nuevos y
**celular 38 ALTA**, la línea base exacta medida con el mismo script en los dos árboles.

**La cobertura.** **TC-928 a TC-943**, uno por cada punto de la orden, los dieciséis cayendo
**0/16 contra `d3ea944`** por 92 condiciones y **ninguno por excepción**. **Cinco casos
adaptados** —TC-260, TC-307, TC-459, TC-475 y TC-614—, con **nueve condiciones invertidas**.
**La suite COMPLETA no se corrió, por orden expresa**: se corrieron los **lotes de riesgo**, los
380 casos cuyo cuerpo toca el PDF, el informe, el EN SUMA o el Laboratorio — **377/380** en siete
lotes, con el md5 idéntico antes y después y los tres rojos de siempre, ninguno nuevo.

**Mapa:** `docs/mapa/cuadros-pdf-tarjeta.md` · **fichas:** `docs/mapa/tests-fichas-928.md` ·
**sonda:** `scripts/_probe_cuad.mjs` · **generador de casos:** `scripts/_gen_cuad_casos.py` ·
**lotes:** `scripts/_lotes_cuad.sh` · **guía manual:** `docs/GUIA_PRUEBA_CUADROS.md` (12 pasos) ·
**lo declarado:** `docs/PENDIENTES.md` → **CUAD-a** a **CUAD-i**.

## PROMPT 4 (2026-11-18) — la diástole sin conteos, la dobutamina, el TRIV, Referencias y el aviso

**Nueve puntos.** SEIS commits de código, uno por tema, más la documentación. Sello
**`v20261118-1640`**, md5 **`ec205ee0`**, **186.399** líneas. Línea base: **`4d5c0a4`**, el último
commit pusheado, que era además `origin/main`.

### Qué hizo cada punto

| # | Qué | Commit |
|---|---|---|
| 1 | La diástole deja de publicar el conteo de parámetros en el TEXTO ESCRITO | `7d4d2fb` |
| 2 | La recomendación del eco con dobutamina sale del informe | `67c7bf9` |
| 3 | El TRIV de los elementos indirectos de HTP: la redacción y el criterio declarado | `18d3300` |
| 4 | Strain GLOBAL del VD: **NO se implementó**, la fuente no coincide | — |
| 5 | Referencias · prótesis: el orden de las fichas y la tabla fija de valores esperados | `aa0aa4b` |
| 6 | Referencias · los criterios de severidad: el inventario y las tres fichas que faltaban | `3af09f3` |
| 7 | Referencias · el resumen de consulta del posoperatorio | `119f444` |
| 8 | `prot-vmax.ojo`: **sólo informado**, no se tocó | — |
| 9 | El aviso de independencia en tres bloques y su ⓘ más grande | `f4c67f6` |

### Lo que la medición dio vuelta

- **El punto 4 no se hace.** La Tabla 1 de la ASE 2025 (folio 145) trae **dos** filas de strain del
  VD, y los cortes que la orden pide —20 / 15 / 11— son los de la **pared libre**, que la
  aplicación ya gradúa desde la 3A. Los del strain **global** son 17 / 13 / 9 y la aplicación no
  tiene campo para esa magnitud.
- **El punto 3 ya estaba cumplido en el código.** El `>=75` del TRIV vive en los dos lectores desde
  el MEDIR-6. Lo que quedaba con el operador estricto era un texto del panel de Evidencia y tres
  comentarios, uno de ellos todavía con el corte viejo de 60 ms.
- **El punto 6 estaba cumplido en cinco octavos.** Referencias ya publicaba la tabla de cortes de
  cinco lesiones nativas y de las cuatro posiciones protésicas. Lo que faltaba eran tres lesiones
  sin ficha: estenosis tricuspídea, estenosis pulmonar e insuficiencia pulmonar.
- **El punto 1 alcanzaba a UN solo algoritmo.** De los cuatro, sólo la ASE 2025 en ritmo sinusal
  publicaba el conteo en el texto escrito; la ASE 2016 lo había perdido en la 3A y la BSE 2024 y
  los tres protocolos de FA nunca lo tuvieron.

### Las trampas que este prompt pagó

- **El acento grave dentro de mis propios comentarios en el cuerpo de un caso**, por trigésima
  tanda seguida: **cuatro** veces, en TC-944, TC-951, TC-953 y en la sonda. Lo caza `node --check`.
- **`/\n/g` en un template literal**: el `\n` se convierte en un salto real y la expresión regular
  queda abierta. Se cerró usando `String.fromCharCode(10)`.
- **Dos denominadores vacíos en la sonda de dos motores**, los dos del punto 5: la subpestaña es
  **`valv`** y no `protesicas`, y «protesicas» es **además** una entrada plegable que hay que
  abrir. Con cualquiera de las dos cerrada las tablas miden 0 × 0 y el desplazamiento horizontal da
  0, que se lee igual que «no desborda».
- **El aviso legal nace cerrado**: su botón mide 0 × 0 en el arnés y la primera corrida de TC-955
  dio «SIN CAJA».
- **Los ⓘ de `ref-pop` no son `data-vinfo`**: son `summary` de un `details` nativo, y contarlos por
  ese atributo daba CERO sobre una ficha que tiene diecisiete.
- **«fuera de la tabla» no es «en el resumen»**: `ref-pop` tiene un ⓘ **preexistente** después de la
  tabla, así que la medición hubo que acotarla al contenedor del resumen.

## Tanda P11 (2026-11-22) — el visor: dos tamaños, el teclado y las medidas por cuadro

Sello **`v20261122-1044`**, md5 **`0de4570e`**, **192.021** líneas. Línea base **`1d7caeb`** (el
cierre de P10). Commits: `4668089` (tarea 1), `91b3268` (2.1 y 2.2), `5e8d3da` (2.3) y el de
documentación. **Sin push: lo corre Maicol.** El puente CeiboLink **no se tocó**.

**Nada clínico se movió:** cero cortes, cero umbrales, cero fórmulas, cero campos guardados
nuevos y las **457** columnas de Excel quietas (TC-135, TC-479, TC-824 y TC-831 en verde). Un solo
`<input>` aparece en el diff y está **dentro de un comentario**.

### Las cinco cosas que se encontraron midiendo, antes de tocar una línea

- **La imagen no crecía, y la causa es estructural.** El tope del alto vivía en el **canvas**, y un
  canvas es un elemento reemplazado: un tope sólo puede **achicarlo**. A 1920×1080 y a 2560×1440
  la imagen salía en sus **1016×708** con 422 y 962 px de negro al costado — el 40 % del ancho de
  la pantalla y el 49 % del alto.
- **El alto disponible vivía escrito en CUATRO lugares con TRES valores** (66vh en línea, 56vh dos
  veces en `_cineRecorteAplicar` y `calc(94vh − 190px)` en la media query), así que cuánto medía la
  imagen dependía de si el recorte había llegado.
- **En pantalla completa el modal se desplazaba 114 px** a 1440×900: el reproductor quedaba abajo
  del borde.
- **Esc CERRABA el visor** estando maximizado —el oyente genérico del bloque de accesibilidad
  busca el diálogo modal visible y le aprieta el botón que empareje `/cerrar|✕/`— y encima dejaba
  la clase puesta, así que el visor siguiente abría maximizado sin que nadie lo pidiera.
- **Las flechas del teclado NO FUNCIONABAN NUNCA.** No había un solo `keydown` para el visor:
  «funcionaban» porque el deslizador es un `input type=range` y el navegador se las atiende cuando
  está enfocado. Medido con teclado de verdad: recién abierto el visor el foco está en el `BODY` y
  la flecha no movía el cuadro, ni antes de medir, ni después, ni después de reproducir.

### Lo que la tanda hizo, con su número

| | antes | después |
|---|---|---|
| Normal 1920×1080 | 1016×708 · negro 422 | **1184×825** · negro 254 |
| Normal 2560×1440 | 1016×708 (40 %×49 %) | **1670×1164** (65 %×81 %) |
| Completa 1440×900 | 1016×708 · desplaza 114 | **1018×709** · desplaza **0** |
| Completa 1920×1080 | 1016×708 (53 %×66 %) | **1325×923** (69 %×86 %) |
| Completa 2560×1440 | 1016×708 (40 %×49 %) | **1841×1283** (72 %×89 %) |

Más: la columna se esconde con un botón **sin dejar de medir**; con dos vistas en pantalla completa
queda **una** columna, la de la vista con foco, que se mueve con un `pointerdown`; la barra pasa a
la columna y «Capturar» a la imagen; tres racimos de botoncitos pegados a la imagen; Esc sale del
tamaño y el segundo Esc cierra; las medidas quedan atadas a su cuadro y **vuelven**; y el Simpson
dejó de dibujar el contorno de la diástole al empezar la sístole —medido por píxeles: **4235 → 0**,
con su control positivo—.

### La línea base al cierre

**Suite 1017/1024** en **diecinueve** lotes, los 1024 ejecutados, en una sola pasada sobre el
árbol sellado, md5 idéntico antes y después (`0de4570e`), el pendrive verificado veintiuna veces
con sus 343 archivos y ningún lote cortado por tiempo. **Siete rojos y ninguno de la tanda:**
TC-376, TC-406 y TC-551 fallan **idénticos contra `1d7caeb`**, y TC-557, TC-562, TC-706 y TC-899
pasan en una selección chica —sensibilidad de lote, los cuatro ya declarados—. TC-182, TC-889 y
TC-903 salieron verdes.

**Chrome y WebKit coinciden en los doce cruces** (dos motores × tres tamaños × dos temas reales),
con una sola combinación de valores por tamaño, desplazamiento del modal **cero** en los doce,
solape de la columna **cero**, el milímetro guardado idéntico al cambiar de tamaño y **cero
errores de consola y de página en los dos motores**.

### Las trampas que esta tanda pagó

- **El acento grave dentro de mis propios comentarios en el cuerpo de un caso**, por trigésima
  primera tanda seguida: **cinco** veces. Lo que lo previene es el guardián que cuenta los acentos
  graves del cuerpo de cada caso y exige **dos** antes de insertar — y que abortó una inserción.
- **Una colisión de nombres entre una función y un accesor de la vista:** `_medCuadroClave` era a
  la vez el accesor que el MAPA de `_vNueva` define con `Object.defineProperty` y el nombre de la
  función que calcula la clave. La función pasó a `_medClaveCuadro`.
- **`#toast` contaba como «capa encima».** La primera guarda del Escape preguntaba por elementos
  fijos y visibles por encima de la capa 400: el toast vive en la 999, está siempre en el documento
  y conserva su caja. Con eso Escape **nunca** salía de pantalla completa y el arreglo no hacía
  nada. Hoy la guarda exige que la capa **cubra la pantalla**.
- **Tres casos nuevos caían contra la línea base por EXCEPCIÓN y no por sus condiciones**, que es
  lo que esta casa prohíbe desde TC-827: allá `cine-pan`, los racimos y el accesor `_medPorCuadro`
  no existen. Se cerró con guardas.
- **Los diagnósticos leídos después del cierre.** `medApagar` pone `_simp` en `null` y `cineCerrar`
  suelta `_cineDatos`, y la lista de condiciones se evalúa **después**: leerlos ahí tira un
  `TypeError` que se lleva el caso entero.
- **Un denominador que dejó de morder.** TC-1013 exigía que «la imagen cambie de tamaño» al
  maximizar, y en la ventana del arnés (756×469) el alto disponible pasa de 309 a 312 px: la imagen
  se queda en 371 en los dos tamaños. Es la lección de TC-244 — se cambió por el **tope del
  modal**, que mide lo mismo en cualquier ventana.
- **Un servidor de sonda que manda la cabecera antes de leer el archivo** revienta con
  `ERR_HTTP_HEADERS_SENT` en cuanto falta un archivo, y mata la sonda entera. Lo pagó medir contra
  un árbol de comparación que sólo tiene el `index.html`.

---

## P12 (2026-11-22) — el cartel propio, la escala de velocidad que se perdía y las repetidas

**Sello** `v20261122-1436` · **md5** `ae874798` · **192.438** líneas · **línea base** `921b72b`
**Commits:** siete. **Sin push: lo corre Maicol.** **El puente CeiboLink no se tocó.**

**Qué se hizo.** CUATRO tareas; la 4 era sólo reportar.

1. **El censo de las ventanas nativas: 106 → 41.** Las 65 de los tres flujos que el pedido acota
   —visor de imágenes y cineloop, biblioteca de imágenes, cartel de llegada de CeiboLink— pasan a
   cartel propio. Las 41 que quedan están listadas una por una en `docs/CENSO_DIALOGOS_P12.md`,
   que es lo que el punto 1.3 manda.
2. **Tres primitivos y un solo molde por clase**, sin inventar ningún cartel: `avisoProp` (el
   `_medAviso` de P10, renombrado al dueño único), `preguntaProp` (el `borrConfirmar` de la tanda
   EQ, con un cuarto argumento para la clase del botón del sí) y `pedirProp`, nuevo, que reemplaza
   a los dos `prompt` de los cajones de medición. Los dos nombres viejos quedan como alias de una
   línea y **las marcas no se cambiaron**.
3. **La escala de velocidad sobrevive a recargar la página.** `_cineRegistro` copiaba nueve de los
   trece campos de cada región y dejaba afuera el píxel de referencia.
4. **Las repetidas de CeiboLink se descartan solas y el botón dice «(0)».**
5. **Cuatro puntos de solo reporte**, de los cuales **dos premisas resultaron falsas**.

**Lo que esta tanda deja medido y no supuesto.**

- El defecto de la escala: **antes** del viaje por el registro `velocidad:true, vti:true,
  baseY:600`; **después** `velocidad:false, vti:false, baseY:NaN`. El **tiempo** daba `true` en
  los dos lados, que es el control que separa los tres ejes.
- El mismo trazo da **43,2042 cm de VTI, pico 113,1 cm/s y gradiente máximo 5,116644 mmHg** antes
  y después del arreglo, las cinco cifras idénticas a seis decimales, con control positivo (el
  registro de nueve campos **falla**) y negativo (la escala 2D en mm sobrevive con su `dx` y `dy`
  idénticos).
- La TAREA 2 contra el conector falso: con 1 nueva y 2 repetidas, el puente pasa de
  `[p1, p2, p3]` a **`[p3]`**, y las dos repetidas quedan marcadas `descartada` en el registro
  persistido. Con 0 nuevas, el botón dice **«(0)»**, está `disabled` y su opacidad computada es
  **0,45**.

**Las trampas que pagó.**

- **El acento grave dentro de mis propios comentarios en el cuerpo de un caso**, por trigésima
  segunda tanda seguida: **seis** veces. Lo que las cazó fue el **guardián** de
  `scripts/_insertar_p12.py`, que las cuenta y **aborta antes de tocar el runner**. Abortó de
  verdad, y eso es lo que lo hace valer.
- **Un denominador vacío en la primera corrida de la sonda de la TAREA 2.** Dio
  `vinculado:false` y midió **nada**: el conector falso se controla por `/_control` —no por un
  endpoint de escenas— y la vinculación necesita el código **en su campo** más `clnkVincular()`,
  porque el token es de EcoSmart y `vinculado:true` del falso no alcanza. Es la lección que
  ECO-CONECTOR-5 ya dejó escrita.
- **Una clave con el nombre equivocado.** El token vive en `ett_ceibolink_token` y no en
  `ett_clnk_token`, así que el inventario del puente volvía `null` y `repesBorradas` se calculaba
  sobre una lista **vacía** — que se lee igual que «se borraron». Un cero sobre nada.
- **Una asignación que un argumento pisaba.** La aclaración de «las repetidas se descartan» iba
  **antes** de `clnkAvisoAbrir`, y `_clnkAvisoTexto` —que se evalúa como **argumento** de esa
  llamada, o sea después— reescribe `g.avSub` con el equipo y la hora. Lo destapó la medición y no
  la lectura. Es la misma clase de defecto que el prompt 6 pagó con el orden de «rearmar primero
  y el título después».
- **Una duplicación que me hice yo y corregí en el acto**: `_clnkSoloNuevas` arrancó con su propia
  copia del armado del grupo recortado, que es exactamente lo que el comentario de al lado
  prohíbe. Pasó a recibir `sigue` por parámetro.
- **Dos cierres de llave de menos** al convertir `cfgBorrarTodasImagenes` y el borrado del envío de
  la bandeja: los cazó `check_js_inline.py`, que es el único que ve que el navegador descartaría
  el bloque **entero** en silencio.

**El puente de los carteles propios, y el defecto de método que lo obligó.** La primera pasada
completa dio **949 de 1030 ejecutados** con **37 rojos** y **tres lotes cortados por tiempo**
—TC-238, TC-879 y TC-964 esperaban una promesa que sólo un clic resuelve, así que no salían rojos:
cortaban su lote y dejaban **81 casos sin ejecutar**—. Los otros treinta medían lo que el médico
LEE sustituyendo un nativo, y en esta batería hay **246** sustituciones de `window.alert`, **239**
de `window.confirm` y **46** de `window.prompt`.
Lo cierra `__t.propPuenteOn()`, armado por omisión en el reset del runner: **envuelve** las tres
funciones de la app y le pasa su texto al nativo que el caso tenga sustituido en ese momento. Así
los 246 siguen midiendo por donde siempre midieron y **no se tocó una sola de sus condiciones**.
⚠️ **El primer intento miró el DOM y sólo arregló la mitad**: un vigía que sondea cada 40 ms
contesta **después** de la parte sincrónica del caso, y la mayoría lee lo que el aviso dijo en la
línea siguiente. Medido sobre los mismos treinta: con el vigía **15 de 30**; con el envoltorio,
los **30**.
⚠️ **Y el `\n` de una cadena dentro del preludio hay que escribirlo `\\n`**: el preludio es un
template literal, así que el escape lo procesa JS al armar el texto que va al navegador y queda un
salto de línea real **dentro de una cadena de comillas simples** —`SyntaxError` en el arranque, con
el suite sin correr un solo caso—.

**Seis casos adaptados y uno invertido, ninguno aflojado.** TC-856 y TC-860 por la reestructuración
del aviso en título y cuerpo —las dos quedaron **más fuertes**—; TC-256, TC-264, TC-250 y TC-251
porque `dopCorregir`, `d2Corregir` y `_dopLimpiarConfirmar` pasaron a escribir en un **microturno**;
y **TC-890 invertido**, que afirmaba la instrucción de MEDIR-3 que la TAREA 3.3 reescribió.
**Ningún llamador de la app depende de que esas tres fueran sincrónicas**, medido: los cinco sitios
que las llaman son gestos y ninguno lee lo que devuelven.

**La línea base.** Suite **1023/1030** en diecinueve lotes, los 1030 ejecutados, md5 idéntico antes
y después (`ae874798`), pendrive verificado veintiuna veces con sus 343 archivos y **ningún lote
cortado**. Los siete rojos son TC-376, TC-406, TC-557, TC-562, TC-706 y TC-899 —los declarados— más
**TC-227**, que queda caracterizado y es **preexistente**: falla idéntico contra `921b72b`, 54/55 de
los dos lados y las mismas cinco condiciones con su denominador en falso. Chrome y WebKit coinciden
en los **ocho** cruces con cero errores de consola y de página, y los **109 ids duplicados** del
documento son idénticos en los dos árboles, o sea preexistentes.

**Lo que NO se hizo, y por qué.** Las 41 ventanas nativas que quedan, por el punto 1.3. La marca
de procedencia de la escala en el campo del informe (4.2) y el pasaje de los diámetros (4.3), por
ser de solo reporte. La mudanza de «Estado vigente» a `docs/archivo/`, por vigésima tanda seguida.

---

## Tanda P13 + P13-B — el visor, la biblioteca, la calibración y el círculo (2026-11-22)

Sello **`v20261122-2251`**, md5 **`8524699a`**, **193.554** líneas. Línea base **`c047112`**.
Seis commits: `26b52c8` (tarea 1) · `cdfc823` (tarea 2 y el alcance del 1j) · `add3a95` (tarea 4) ·
`a53b8d8` (13-B 1, 2 y 3) · `ff32241` (tarea 3) · `2b1afad` (cobertura) · `92ef990` (sello y
documentación). **Sin push: lo corre Maicol.**

**El bloque 0 reprodujo nueve hallazgos antes de tocar una línea**, y dos cambiaron qué había que
hacer: el 4g desmintió mi propio informe de P11 —el visor **no** leía los campos de la app— y el
1m resultó una **regresión de P11 (2.3)**, con cero píxeles de tinta en el par completo.

**Lo hecho.** Tarea 1: los trece puntos del orden y la estructura del visor, con el 1j acotado tres
veces por medición (las sesiones no se sueltan; sólo las tres puertas que la orden nombra; y no al
reabrir el mismo video). Tarea 2: la tira partida en «Imágenes fijas» y «Cineloops», y la miniatura
chica. Tarea 3: la calibración manual de velocidad persistida por `_cineClave` —cierra P10-b— y la
entrada automática a calibrar. Tarea 4: el círculo rojo/verde como único pasaje al informe, con el
par visor ↔ app derivado de las dos tablas de bandas. 13-B: el cartel con solo repetidas, la causa
cuantificada de la traba y el alto en el monitor grande.

**La causa de la traba, cuantificada.** Mutaciones del DOM fuera de la imagen y mudanzas de nodo,
en dos segundos a 1920×1080: un cineloop **407 / 3** en la base contra **1 / 0** hoy; dos
cineloops **1396 / 297** contra **2 / 0**. Los 297 re-parentings por dos segundos son lo que
reflowa todo lo que está debajo de los videos y lo que explica que con uno no pase.

**Cobertura.** TC-1023 a TC-1028, los seis cayendo **0/6** contra la base por **67** condiciones.
**DIEZ** adaptados, **ocho** con condiciones invertidas; TC-888 quedó más fuerte. Los tres últimos
—TC-1011, TC-893 y TC-998— los destapó la pasada completa y no el censo, y los tres caen contra la
base.

**Y la pasada completa destapó un defecto de verdad.** La guarda pegajosa del 1g, escrita a secas,
reintroducía lo que MEDIR-5 (A1) había cerrado: con la vista A en Doppler y la B en Distancia, el
cajón del VD medido en la B se quedaba en la columna de la A. Lo marcó **TC-899**, que pasa contra
`c047112`. El arreglo cumple las dos órdenes: la pegajosidad vale **sólo cuando el empate es real**
—cuando la vista que hoy aloja el cajón también tiene esa herramienta abierta—. El árbol se reselló
y la suite se rehizo entera sobre el nuevo.

**Verificación.** Suite **1026/1036** en diecinueve lotes, una sola pasada, md5 idéntico antes y
después, pendrive verificado veintiuna veces y ningún lote cortado por tiempo; los diez rojos son
los dos de siempre, **TC-574** —que falla idéntico contra la base— y **siete** de sensibilidad de
lote que pasan 7/7 aislados. Semgrep **126/0**, sin huérfanos nuevos, **17/17** bloques inline,
celular **38 ALTA** y los **dieciséis cruces** de Chrome y WebKit con una sola firma por (ancho,
tema) y cero errores.

**Lo que NO se hizo, y por qué.** El punto 5 entero es informe. De la tarea 4, los VTI
«reservados» (P13-g): sacarlos exige decidir por dónde entran al informe los dos VTI del Qp/Qs. La
nota de procedencia en el campo del informe (P13-f): no existe campo donde vivir. La idea de la
columna izquierda del 13-B (3b): no aplicada, como pidió. La mudanza de «Estado vigente» a
`docs/archivo/`, por vigésima primera tanda seguida.

---

## PR5 — el valor esperado de los senos de Valsalva, las tres colas del BF/BG y el folio del cor triatriatum (2026-11-23)

**Sello** `v20261123-0743` · **md5** `3ebd3272` · **193.873** líneas · línea base `b005504`.
**Sin push.**

**Commits:** `276cb7f` (TAREA 1: el dueño único de la ecuación, la pantalla, el papel, el globo y
Referencias) · `958ac1d` (TAREAS 2 y 3: las tres colas y el folio e165) · el de cobertura · el del
sello y la documentación.

**Qué hizo.** **(1)** El **valor esperado de los senos de Valsalva** por Devereux 2012, sólo para
ese segmento: en pantalla junto al campo, en una oración del informe que el PDF imprime por el
mismo lugar, y en cinco bloques de evidencia con las tres posturas —Devereux 2012, ESC 2024 y
ACC/AHA 2022— en el globo y en Referencias. **La ecuación ya estaba en el archivo**, dentro del Z
de la raíz de la tarjeta de Marfan: esta tanda le creó un **dueño único** y Marfan pasó a
consumirlo, igual que el desvío, la edad mínima y la superficie de DuBois. **(2)** Las **tres
colas** del bloque de bajo flujo / bajo gradiente que PR4 había dejado declaradas en **PR4-b**
salieron del papel, y ese ítem queda **cerrado**. **(3)** El folio del umbral del **cor
triatriatum** pasó de **e164** a **e165**, donde vive: en el texto de apoyo de la recomendación 5.

**Lo que NO se tocó, y se declara.** El nomograma de la ASE/EACVI 2015 que el globo ya publicaba
(**PR5-a**); `getBSA`, que es Mosteller, mientras este cálculo usa DuBois con dos motivos medidos
(**PR5-b**); la graduación por Z que el propio artículo publica (**PR5-c**); la Evidencia, donde el
contenido de las tres colas **no estaba** (**PR5-d**); y los ocho límites de la Figura 5, que son
el reporte de solo lectura de la tanda (**PR5-e**).

**Cobertura.** **TC-1029 a TC-1034**, los seis cayendo **0/6 contra `b005504`** por sus condiciones
y **ninguno por excepción**. **19/19 mutaciones dirigidas muertas**, en un worktree y nunca sobre el árbol vivo, sobre el
árbol ya sellado y con las **19** anclas verificadas antes de correr.

**La suite completa NO se corrió, por orden expresa.** Los **lotes de riesgo** —los **400** casos
cuyo cuerpo toca la aorta, el informe, el EN SUMA, el PDF o Referencias, seleccionados por el
patrón de su propio cuerpo— dieron **398/400** en nueve lotes, con el lote de los casos nuevos en
**40/40**. Los rojos son **TC-376** y **TC-406**, los dos de siempre, y **TC-182**, que pasa
aislado. El cuarto, **TC-516**, era mío: su detector de notas internas emparejaba «meTODOs» y
«sobre TODO» de la cita de la ESC 2024; adaptado y **más fuerte**, su lote rehecho da **45/45**.
**Semgrep 126/0**, sin huérfanos nuevos, **17 de 17** bloques de JS inline parsean y **celular 38
ALTA**, las cuatro la línea base exacta.

**Mapa:** `docs/mapa/pr5-esperado-senos-devereux.md` · **fichas:**
`docs/mapa/tests-fichas-1029.md` · **guía manual:** `docs/GUIA_PRUEBA_PR5.md` (17 pasos) ·
**sondas:** `scripts/_probe_pr5.mjs` y `scripts/_probe_pr5b.mjs` (cada una con su cuerpo aparte) ·
**barrido:** `scripts/_mut_pr5.py`.

---

## Lote 19 (2026-11-30) — el resultado en cada vista, las rayas dentro del contorno, el color del círculo y el texto cortado

**Sello** `v20261130-0128` · **md5** `0f7d4222` · **200.180** líneas · **14,40 MB**
**Línea base** `f25d816` (cierre del lote 18, md5 `2224da23`, 199.814 líneas).
**Commits**: `b4f5ffb` (el código de las tareas 1, 2, 3 y 5) · `3e24b3a` (los cinco casos y el
barrido) · `7117f55` (el sello) · el de la documentación. **Sin push: lo corre Maicol.**

**Cinco tareas; la 4 es sólo lectura y su único cambio es un texto.** Ningún corte clínico, ningún
umbral, ninguna fórmula de severidad y **ningún cálculo de volumen** se movió.

1. **El resultado compartido se ve en el panel de CADA vista visible.** Los tres paneles de
   resultado son nodos únicos que `_vSlotSync` **mueve** a una columna, así que con dos vistas
   existían en una y no en la otra —medido: 3 contra 0—. Se agrega un **espejo** por vista: un clon
   del nodo ya pintado, **sin ids**, en cada otra columna que renderiza, y al nivel del modal cuando
   ninguna renderiza. Los nueve botones pasan a `data-*` delegado, que es lo que los hace funcionar
   desde un espejo. Los dos textos que decían dónde está el resultado pasan a «en este mismo panel».
2. **Las rayas de los discos se recortan al contorno**, en el Simpson y en el volumen de la AI. El
   pintor dibujaba la cuerda **centrada en el eje** y el centro real está en `(lo+hi)/2`: 19 de 40
   extremos fuera del polígono en un contorno asimétrico y 24 de 40 en uno cóncavo, contra 0 de 40
   en un triángulo simétrico — por eso los fixtures simétricos de la batería no lo veían.
   `_simpDiamTramos` publica los dos cruces, `_simpDiametros` delega y `_simpRayas` es el dueño único
   del dibujo. **Cero cálculos movidos**: la mayor diferencia de largo es cero.
3. **El color del círculo se refresca y tocar un rojo nunca borra.** `medCircTocar` no repintaba la
   tabla del volumen de la AI, así que el valor entraba y el círculo se quedaba rojo; viendo rojo el
   médico volvía a tocar y el segundo toque lo **borraba**. Dos capas: `_medCircRefrescar` como dueño
   único de las tres superficies —al tocar, al editar el campo en la app y al abrir el visor— y
   `medCircTocar(campo, pintado)`, que ante un desacuerdo entre lo pintado y lo recalculado **no
   borra nada**.
4. **La fórmula del biplano, leída contra Lang 2015** (`folio = hoja`, comprobado en nueve hojas):
   el **ventrículo** usa el eje más largo y eso es **textual** de su hoja 5 / folio 5; la
   **aurícula** usa el más largo y su hoja 27 / folio 27 dice **«the shortest of the two long
   axes»**. **El cálculo NO se tocó**; la frase del globo que lo publicaba pasó a declararse como
   **criterio de la aplicación**. El impacto medido y la propuesta, en **L19-d**.
5. **El texto completo de la fila «Severidad IAo (orientativo)».** La columna del valor es el 20 % de
   340 px con `nowrap` y ese texto mide 188 px a 17: el **65 %** cortado. Un valor que no es un
   número toma las **dos** celdas de la derecha en letra de 12 px; el número no cambia una propiedad.

**Cobertura.** **TC-1102 a TC-1106**, uno por tarea, los cinco cayendo **0/5** contra `f25d816` con
el mismo archivo de casos: tres por su **denominador declarado** y dos por **condiciones reales**,
**ninguno por excepción**. **Ningún caso existente hubo que ADAPTAR**: el único que se tocó es
**TC-1023**, y no por una condición sino por su **limpieza** —la lista de nodos que rescata antes de
destruir los paneles estaba incompleta desde el lote 17, y es preexistente: **L19-j**—.

**Barrido.** 22 mutaciones dirigidas, al menos dos por grupo, con las 22 anclas verificadas **antes**
de correr y emparejando exactamente una vez; cuatro no revierten nada: la aplican **de más**, porque
las condiciones que las matan son **controles negativos**.

**Verificación.** Semgrep **126 WARNING / 0 ERROR** y celular **38 ALTA**, las dos la línea base
exacta; sin huérfanos nuevos; **17 de 17** bloques de JS inline parsean. **CERO** `<input>`,
`<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas
quietas por construcción; **cero ids nuevos en el marcado**, y los nueve que el espejo crea no caen
en ninguno de los **35** barridos destructivos por sufijo o prefijo, verificado uno por uno.

**LA VERIFICACIÓN DE LA BANDA.** **175/180 en CUATRO lotes**, en una sola pasada sobre el árbol
sellado, con el md5 de `index.html` **idéntico** antes y después (`0f7d4222`) y el pendrive
`DISK_IMG` **montado**, así que los doce casos que dependen de él **sí** verifican con archivos del
ecógrafo. La banda son los **180** casos cuyo cuerpo toca el visor, la medición, el círculo, la tabla
de medidas o el Simpson y el volumen de la AI, seleccionados por el **patrón de su propio cuerpo** y
no a ojo. **Los demás no se ejecutaron, y se declara**: la orden dice «sólo los tests de lo tocado;
no la suite completa».
Los **CUATRO** rojos —**TC-557, TC-899, TC-900 y TC-1078**— están **todos en la lista de rojos
conocidos que la orden declara**. **Ningún rojo nuevo**, y los cinco casos nuevos en verde.
⚠️ **Y LA PRIMERA PASADA DIO 170/180 CON NUEVE ROJOS, Y CINCO DE LOS CINCO EXTRA TENÍAN UNA SOLA
CAUSA QUE ERA PREEXISTENTE.** **TC-1023 destruía los tres paneles de resultado**: cierra la vista de
la izquierda, rearma la A con el prefijo vacío y antes del `removeChild` rescata al nivel del modal
**tres** nodos de la columna —`d2-cajon`, `cine-dop-slot` y `cine-calc`— y **no** los tres de
resultado, que viven ahí **desde el lote 17 (TAREA 2)**. El overlay se construye una sola vez, así
que no vuelven: a partir de ahí `getElementById('cine-simp-uni')` devuelve `null` y sus pintores
salen en silencio por su propia guarda. **Medido contra `f25d816` con el mismo archivo de casos:
TC-1099, TC-1100 y TC-1101 fallan IGUAL en ese mismo lote**, o sea que el hueco es **preexistente** y
lo que este lote hizo fue destaparlo. Arreglado **en el caso** —la lista pasa de tres a seis ids— y
con eso los cinco pasan **9/9** junto a TC-1023. Declarado en **L19-j**.
⚠️ **Y DOS FUGAS DE MIS PROPIAS ESCENAS, LAS DOS DE MEDICIÓN Y NO DE LA APP**: `__t.anchoDesktop()`
pone `flex-direction:row` y `display:flex` con **`!important`** sobre `#cine-paneles` y **sobrevive al
caso**, así que los siguientes reciben los dos paneles a media pantalla —un canvas más angosto y
otras coordenadas de lo trazado: TC-1104 daba **191,3** donde aislado da **188,5**—; se deshace en el
`finally`. Y el **prefijo de la vista A se LEE y no se supone**, porque un caso que corre después de
uno que cerró la vista de la izquierda tiene la sobreviviente con prefijo `b-`.

**Dos trampas de esta casa, pagadas otra vez.** Un `nohup` lanzado dentro de una llamada que termina
**muere con ella** y su log queda en cero bytes; y el relanzamiento dejó **dos barridos a la vez
sobre el mismo archivo**, que es lo que PR8 ya documenta. Se mataron los dos, se restauró el
worktree verificando su md5 y se corrió **uno**. Y el guardián del insertador de casos **abortó de
verdad**: 24 acentos graves para 5 casos.

## Lote 20 (2026-11-30) — el visor se oculta sin perder nada, los dos accesos de vuelta, maximizar desde la barra y los textos del strain auricular

**Cuatro tareas, todas hechas.** Línea base `2e19391` (cierre del lote 19, sello `v20261130-0128`,
md5 `0f7d4222`, 200.180 líneas), que era a la vez `origin/main`.

**TAREA 1 — «Cerrar», la ✕ y tocar afuera OCULTAN.** `cineOcultar` esconde el overlay sin soltar
nada; `cineVolver` lo devuelve donde estaba; `cineDescartar` es el único camino que libera, y lo
llaman `limpiarCampos` —el embudo de las cuatro puertas del cambio de estudio— y `cerrarSesionReal`
por su cuenta. Lo que el médico perdía era **una línea**: el observador del `display` de `#cine-ov`
llamaba a `medCerrarVisor`, que suelta las dos calibraciones, las cinco colecciones de medidas, el
almacén por cuadro, la herramienta, el grupo y `medOn`. Y la tanda **cierra una fuga que ya estaba
abierta**: «Nuevo estudio» con el visor abierto dejaba los fragmentos del paciente anterior vivos.

**TAREA 2 — los dos accesos.** `cineVolverSync` es el dueño único: el botón fijo abajo a la derecha
(capa 390, apilado sobre la burbuja de CeiboLink midiendo su caja) y el de la tarjeta «Archivos del
estudio», en un slot que el pintor de la tira emite vacío — y que la tira emite **también sin
archivos** cuando hay sesión oculta.

**TAREA 3 — maximizar desde la barra.** El botón vive dentro de `cine-grp-vista`, junto a «➕ Vista»
y «Cerrar», y llama a `cineFsToggle`, el **mismo** mecanismo que el botón de la imagen. Cierra un
defecto que la medición encontró: Escape salía de la pantalla completa **y además** ocultaba el
visor.

**TAREA 4 — los textos del strain auricular.** Sólo textos. El rótulo «apertura mitral» del paso 3
nombraba el momento del paso 2 y se corrige; cada paso dice qué cuadro buscar y cómo, con un dueño
único que el globo lee. Respaldo: Badano 2018, hojas 3 y 4 / folios 593 y 594.

**Cobertura:** TC-1107 a TC-1111, los cinco cayendo 0/5 contra `2e19391`.

**Lo declarado:** `docs/PENDIENTES.md` → **L20-a** a **L20-h**. El mapa, en
`docs/mapa/l20-visor-oculto.md`; las fichas, en `docs/mapa/tests-fichas-1107.md`; la fuente, en
`docs/fuentes/FUENTES.md` → «El lote 20»; los pasos de prueba, en
`docs/GUIA_PRUEBA_LOTE_POST_PR13.md` → **L20-1** a **L20-5**.

---

## Lote 21 (2026-12-01/02) — el cine que llegó completo y no se puede reproducir

⚠️ **ESTE BLOQUE LO ESCRIBIÓ EL LOTE 24 (TAREA 7) Y NO LA TANDA QUE LO CORRIÓ.** El índice de este
archivo saltaba del lote 20 al 22 —verificado— y `CLAUDE.md` tampoco lo tenía, que es **L22-m**. Sale
del renglón de tamaño de `CLAUDE.md`, de las diez entradas **L21-a** a **L21-j** de
`docs/PENDIENTES.md` y de las declaraciones del propio código; **no de memoria**. El relato de su
verificación —suite, barrido y celular— **no quedó escrito en ninguna parte y sigue sin estar**.

**Línea base:** `6ccc86f`. **Sello** `v20261202-0021`, md5 `7653aa17`, **200.958** líneas.
**Qué cierra:** el **pedido 3** del handoff del contrato 1.5 de CeiboLink (§Q3 y §Q4) más la mitad
del pedido 4 que ese pedido acota.

**De dónde sale:** la prueba del **30/11/2026** en el hospital con un SonoScape E2. El cine llegó
**entero** y se vio como **un cuadro quieto**, sin un solo aviso: el médico apretaba play y no
pasaba nada. Medido antes de tocar nada: EcoSmart **no miraba ninguno** de los cinco campos que §Q3
agrega —cero apariciones de `se_puede_reproducir`, `arreglo_disponible`, `sintaxis_nombre` y
`?reproducible=1` en todo el archivo—, así que lo único que tenía era su tabla `DCMIMG_TS`, que
recién se consulta **después de bajar el archivo entero**.

**Lo que entró.** `clnkCineNoVa` es el **dueño único de la regla**, consultado por los tres lugares
que lo necesitan —la celda de la tira, el camino de abrir una imagen de la vista previa y el
cartel—. Las tres comparaciones son **estrictas** y es lo que sostiene la compatibilidad:
`se_puede_reproducir === false` —contra un puente 1.4.0 el campo no viene—, `arreglo_disponible ===
true` —un puente que no lo informa no promete un arreglo, y un botón que no hace nada es peor que no
tenerlo— y `cuadros > 1`, porque con un cuadro no hay cine que convertir. `_clnkCineFmtNombre`
prefiere el nombre del puente y cae a `DCMIMG_TS` cuando `sintaxis_nombre` **es el UID**.
`clnkCineTexto` es el dueño único del texto: **describe y no indica**. «🔄 Convertir para ver» pide
el cine convertido con el parámetro de §Q4 y **nunca se dispara sola**.

**Los dos pesos son los de ESTE archivo** y no el ejemplo del pedido (**L21-d**): «de 17,3 MB a unos
60,0 MB» con el factor **3,47** que §Q4 publica (18.121.650 → 62.915.538 bytes). Sin `bytes` sale el
ejemplo literal.

⚠️ **Los dos encabezados de §Q4 no llegan al JavaScript, y es del lado del conector** (**L21-a**):
`fetch` sólo expone los siete encabezados seguros salvo que el servidor liste los demás en
`Access-Control-Expose-Headers`, y el contrato no lo tiene. Lo que sostiene todo hoy es la **segunda**
puerta de `clnkCineConvertir` —lo que el archivo **es**, por `_dcmImgLeer`—: con la conversión
fallada el cartel vuelve diciendo que lo que llegó sigue comprimido y **no se abre ningún visor con
un cuadro quieto**.

**El diff** son **241 líneas agregadas y 4 quitadas**, de las que **144 son código de verdad**, con
cero `innerHTML`, `eval(`, `new Function`, `localStorage` y `fetch(` directos nuevos, cero `<input>`,
`<select>` y `<textarea>` nuevos y **cero ids nuevos**: lo único nuevo es un atributo,
`data-clnk-cine-nova`. **Cero cortes clínicos, cero umbrales y cero fórmulas.**

**Cobertura:** TC-1112 a TC-1118.

**Lo que falta de verdad** (**L21-b**): todo se midió contra el conector falso con DICOM
**sintéticos**, sin un dato de ningún paciente. No está probado contra el ecógrafo que un cine real
de 80 cuadros llegue con esos cinco campos, que `?reproducible=1` devuelva los 62.915.538 bytes —la
espera está en **300 s** y no se midió contra 60 MB—, que el convertido **se reproduzca**, ni que el
factor 3,47 valga para otro equipo.

**Lo declarado:** `docs/PENDIENTES.md` → **L21-a** a **L21-j** —con L21-c y L21-d cerradas por el
lote 24, L21-e por el lote 23 y L21-f en parte por el lote 24—.

## Lote 22 (2026-12-02) — el Simpson LEAN, el volumen de la AI y los treinta y tres pares declarados

Sello **`v20261202-0229`**, md5 **`d085e9a4`**, **201.611** líneas. Línea base **`d71119c`** (cierre
del lote 21). Cinco commits: uno por tarea con código y el de cierre.

**TAREA 1 — el Simpson LEAN.** El espejo del lote 19 **se retira** —clonaba el panel entero en cada
columna, así que cada copia traía la tabla completa: con dos vistas, la tabla dos veces y el valor
del biplano cuatro—. Hoy los tres paneles de resultado se quedan **en el medio** y cada columna
recibe una **fila propia** con la medición de **su** vista. La tabla del medio lleva **tres** filas
—A4C, A2C y Biplano— cada una con un **círculo de terna** que escribe VDFVI, VSFVI, FEVI y el
método, por el **único** escritor que ya existía. La exclusividad y la sincronía salen **gratis** de
que el estado es **derivado** y las tres filas apuntan a los mismos tres campos. Salen el
encabezado duplicado, el cartel «Es monoplanar» y los **dos** botones de integrar. `fevi_met` gana
la opción **«Simpson monoplano»**, que es lo que cierra la **PARADA del lote 17**.

**TAREA 2 — el volumen de la AI.** Mismo patrón y **sin ningún mecanismo nuevo**: el volumen de la
AI es **un** número, así que alcanzan tres claves de visor que resuelvan al mismo campo. El círculo
va en las **tres** filas; el indexado no lleva uno; la clasificación sigue saliendo del **biplano**.
Y la fila de **una sola ventana** lleva su círculo, que se corrigió al cerrar el lote: el guardia
que lo escondía se justificaba con «es el mismo criterio que el parcial del Simpson» y era **falso**.

**TAREA 3 — los 33 pares declarados.** `_medAppCampo` pasa a consultar **cuatro** fuentes y no tres:
la nueva va **última**, así que ninguna clave con par pierde el suyo. Cierra **P13-e**, las treinta
filas de clase B sin enlace, cuya causa era que el par se leía de las tablas de **bandas**, que
exigen que el campo tenga un rango. **Cero bandas, cero cortes y cero rangos movidos.** Las cuatro
**áreas** pasan a la misma tabla con su círculo en `f[9]`; el **VTI mitral** se abre en **dos**
filas, pulsado y CW, con el gradiente medio y el AVM por continuidad colgando del **CW**, que es el
dueño que `calcEM` ya usa.

**TAREA 4 — remedir.** El mecanismo **ya existía**; lo que se hizo es verificar que también funciona
en una fila nueva de clase B. Ctrl/Cmd+Z queda evaluado y **no** implementado (**L22-c**).

**TAREA 5 — imágenes y videos.** Una imagen de **un cuadro** deja de mostrar la barra de reproducir
—lo decide el **conteo de cuadros** y no la marca de fija, y las flechas de **cineloop** se
quedan—. La ✕ de la biblioteca **sí borraba**: el defecto era que la de arriba sacaba del PDF **en
silencio**, y ahora lo dice con la frase que su familia ya usaba. El **🎞** del cineloop y la
**estrella por slot** son intencionales y quedan, con el `title` diciendo por qué.

**Cobertura:** TC-1119 a TC-1126, los ocho cayendo 0/8 contra `d71119c`.

**Lo declarado:** `docs/PENDIENTES.md` → **L22-a** a **L22-l**. El mapa, en
`docs/mapa/l22-simpson-lean-circulos.md`; las fichas, en `docs/mapa/tests-fichas-1119.md`; los pasos
de prueba, en `docs/GUIA_PRUEBA_L22.md`; el barrido, en `scripts/_mut_l22.py`; el insertador de
casos con su guardián, en `scripts/_casos_l22.py`.

---

## Lote 23 (2026-12-02) — la tarjeta «Datos para el ecógrafo», el panel «Comprobar la conexión» y los cuatro «?»

**Línea base:** `8913fe4`, el cierre del lote 22 y a la vez `origin/main`.
**Qué cierra:** los **tres pedidos que faltaban** del contrato 1.5 de CeiboLink —§Q1, §Q2 y el
pedido 4 del handoff—. El pedido 3, el aviso del cine, lo cerró el lote 21. **L21-e queda cerrado.**

**De dónde sale:** la prueba del **30/11/2026** en el hospital. Configurar el cable llevó **una
hora** porque los números hay que saberlos de antemano, y cuando no llegaba nada el síntoma era
siempre el mismo —una lista vacía— sin forma de saber por qué.

**TAREA 0 — el pre-chequeo corrigió una premisa de la orden.** «El mecanismo de versión del lote 21
se decide por el número menor» es **falso para EcoSmart**: ese lote usó la **comparación estricta de
los campos nuevos**, y el comparador por número menor vive en el **conector falso**, que es otro
programa. En EcoSmart lo único que había era `_clnkVersionVieja`, por prefijo `'1.0.'`. **Hubo que
escribir el comparador**, y queda como un solo dueño: `clnkVerNum` → `_clnkVerNum` → `clnkEs15()`.
`clnkPedir` **sí** era el dueño único de los pedidos, y se reusó.

**TAREA 1 — los dos bloques (§Q1).** «La dirección del ecógrafo» y «Adónde manda el ecógrafo», cada
uno con su botón de copiar que pone **un renglón por dato con su rótulo**, y **uno por dirección**:
`ecografo` y `destino` viven **dentro** de cada elemento de `direcciones`, así que con el cable y el
Wi-Fi son dos pares, cada uno con su rótulo y **su propia calle**. La **fila de chips de arriba no
se tocó**. Con `ecografo` en `null` el primer bloque **no se dibuja Y SE DICE POR QUÉ**, con el
motivo que corresponde en los **dos** casos que esta página puede distinguir sola. `enlace` en
`false` **apaga** sin esconder ni deshabilitar el botón; en `null` **no apaga nada**.

**TAREA 2 — el panel (§Q2).** Los seis pasos en el orden recibido, con su resumen arriba, su detalle
en chico y las viñetas **sólo** donde no están vacías; el trabado destacado. **Y su mitad más
importante:** el `no_se_sabe` se dibuja con un **«?» gris**, **no** lleva el color de la falla y
**se cuenta aparte** —«4 de 6 bien · 1 falta · 1 no se pudo medir»—. **Cero pedidos automáticos**,
medido envolviendo `fetch` y esperando dos vueltas del sondeo. El botón está en la cabecera **y** en
el cartel de «CeiboLink no responde», y los tres fallos —404, 401 y la red— tienen cada uno su
mensaje en criollo.

**TAREA 3 — los cuatro «?».** El ping, el código, la cuarentena y la puerta de enlace, con los
textos del mapa de problemas del conector **reescritos en criollo y en descriptivo**, sin nombrar
una guía ni un documento. Usan el mecanismo que la app ya tiene y **ninguno lleva `title`**.

**TAREA 4 — la compuerta.** Las tres piezas se dibujan **sólo** con un puente **1.5 o más**, por el
**número menor** y no por la cadena: ya hay **dos** puentes 1.5 publicados y el **1.5.1** es el que
el médico va a instalar. Contra un **1.4.0** no se dibuja nada nuevo —**ni escondido**— y **no se
pide la ruta nueva**, ni siquiera apretando el botón a mano.

⚠️ **UN DEFECTO PROPIO QUE DESTAPÓ UN CASO MADURO Y SE ARREGLÓ EN EL PRODUCTO.** La primera versión
dejaba dos de los «?» escondidos con `display:none` y **TC-535** salió rojo: ese caso exige que todo
globo con la clase `vinfo-btn-44` mida **44×44**, y un botón escondido mide **0×0**. El caso tiene
razón, así que los dos se **crean y se destruyen** en su ranura. Con eso **TC-535 pasa sin
adaptarlo** y la compuerta quedó **más fuerte**.

**Cobertura:** TC-1127 a TC-1133, los siete cayendo **0/7** contra `8913fe4` con el mismo archivo de
casos, **por condición y ninguno por excepción**. **TC-471 y TC-500** adaptados por el conteo de
globos (173 → **177**), los dos cayendo también contra la base.

**Lo declarado:** `docs/PENDIENTES.md` → **L23-a** a **L23-i**, con **L21-e CERRADO**. El mapa, en
`docs/mapa/l23-datos-ecografo-comprobacion.md`; las fichas, en `docs/mapa/tests-fichas-1127.md`;
los pasos de prueba contra el puente real, en `docs/GUIA_PRUEBA_L23.md`; la sonda, en
`scripts/_probe_l23.mjs` con su cuerpo aparte; el barrido, en `scripts/_mut_l23.py`.

## Lote 24 (2026-12-05) — el tacho, un solo botón «Visor abierto», el cine de un cuadro y la aurícula

**Línea base:** `8dc59fc`, el cierre del lote 23 y a la vez `origin/main`. **Sello**
`v20261205-2328`, md5 `d751bfc1`, **202.579** líneas. SIETE tareas y OCHO commits. **Sin push.**

**TAREA 1 — la ✕ de la biblioteca abría el visor, y tenía DOS causas.** Reproducido antes de tocar
nada a 1190 px con celdas de 130: el **piso táctil global** sin media query le gana a `width:22px`
—la ✕ medía **44×44**— y la **barra del selector de calidad** la tapaba entera, **92 px de alto
desde y=11** sobre una celda de 104, ganando por orden de pintado. `elementFromPoint` devolvía el DIV
de la barra —alcanzable **0 de 8**— y el clic real hacía `medFijaClic → medImagenAbrir → _cineAbrir`.
Hoy la que **elimina** es un **🗑** con `z-index:3` y la que **saca del PDF** una **✕ chica y gris**,
con la pastilla en «✓ PDF» / «＋ PDF» (de 80×44 a 41×17). La geometría pasa a tres clases con
`min-height:0; min-width:0` y el área táctil la extiende un `::after` **sólo en `pointer:coarse`**,
asimétrico porque la celda es `overflow:hidden` y porque a 90 px las dos áreas de 44 no caben con
aire. **Medido: 8 de 8 alcanzable, cero solapes a 90, 120 y 180 px, área 45×45, el clic abre el
cartel y el visor no.** Los dos renglones de ayuda pasan de 162 a 69 y de 398 a 198 caracteres.

**TAREA 2 — un solo botón, y una ✕ que descarta.** «Cerrar» del visor **ocultaba y conservaba**, así
que **no había ninguna forma visible de cerrarlo de verdad**. `_cineRenglonALaVista()` es el dueño
único de cuál de los dos se ve, con la condición **en pantalla** y no «existe», más un oyente de
desplazamiento rebotado a 140 ms. Cada botón trae su **✕ «Cerrar visor»** —**hermana** y no hija, que
un botón dentro de otro es marcado inválido— y `cineDescartarPedir` pregunta con cartel propio si hay
algo medido. ⚠️ **«Recargar no saca el botón flotante» NO SE REPRODUCE** (**L24-b**).

**TAREA 3 — el cine de un cuadro.** Se reporta primero qué distingue y qué no: `cuadros` no alcanza
solo, `tipo` **sí**, `se_puede_reproducir` no sirve y la clase SOP llega tarde. Se implementa la
firma que la aplicación **puede leer sin adivinar** —`tipo: 'video'` con `cuadros: 1`—, con el texto
del médico en un dueño único, en el mismo lugar y estilo que el otro cartel y **sin** botón de
convertir. La celda lo dice y **no bloquea** la vista previa. ⚠️ **Con `tipo: 'imagen'` la aplicación
no puede distinguirlo de una fija** (**L24-c**).

**TAREA 4 — el único corte clínico que se mueve.** El volumen **biplano de la aurícula** pasa al eje
**más CORTO** (Tabla 11 de Lang 2015, hoja 27 / folio 27); el **ventrículo** no se toca. El biplano
baja un **5,61 %** y **todo indexado que con el eje largo cayera entre 34,00 y 36,02 ml/m² pasa de
«levemente dilatada» a «de dimensiones normales»**. Cierra **L19-d**.

**TAREA 6 — L20-k cerrado.** La causa de TC-249 se aisló: el valor **sí** entraba pero el cajón
estaba vacío porque el visor estaba **cerrado de verdad y no oculto**. El bloque repone las tres
precondiciones que el de al lado ya reponía. **El producto no se tocó.** ⚠️ **TC-190, TC-191 y
TC-196 no se pudieron diagnosticar: falta el pendrive** (**L24-d**).

**Cobertura:** TC-1134 a TC-1136, los tres cayendo 0/3 contra la base; **ocho** casos adaptados,
cinco con su condición invertida.

**Lo declarado:** `docs/PENDIENTES.md` → **L24-a** a **L24-f**, con **doce** entradas cerradas. El
mapa, en `docs/mapa/l24-tacho-visor-cine-auricula.md`; las fichas, en
`docs/mapa/tests-fichas-1134.md`; la fuente, en `docs/fuentes/FUENTES.md` → «El lote 24»; los pasos
de prueba, en `docs/GUIA_PRUEBA_L24.md`; el barrido, en `scripts/_mut_l24.py`.


---

## Lote 25 (2026-12-06) — las tablas en la columna de su vista, el Área sin tabla vacía, el tacho del volumen de la AI, la PmAD de la VCI y el número que se muestra

Sello **`v20261206-1107`**, md5 **`bab67263`**, **203.006** líneas. Línea base **`6e23abc`**, el
cierre del lote 24. **Cinco tareas con código y dos reportes previos.** Sin push: lo corre Maicol.

**El diff son 544 líneas agregadas y 117 quitadas**, de las que **254 son código de verdad**, 284
comentario y 6 en blanco — las 544 cierran exacto. **Los nueve patrones en CERO**, contados sobre
las líneas agregadas: `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`,
`<input>`, `<select>` y `<textarea>`. El único `id="` del diff es `eco-build-sello`, que ya
existía. **Semgrep 126 WARNING / 0 ERROR**, la línea base exacta.

**TAREA 1 — las tablas de Simpson y del volumen de la AI a la columna de SU vista.** Dos dueños
nuevos: `_medResVistaUnica()` —«¿hay una sola vista a la vista?»— y `_medResMudar(id)`, que mueve
el nodo a la ranura de esa vista o lo devuelve al nivel del modal. ⚠️ **La pregunta es «se ve», no
«existe»**: a **1190 px** la app muestra **una vista por vez** y el corte de dos es **1369 px**,
medido. ⚠️ **Y el defecto 1c tenía una SEGUNDA puerta**: no se reproduce con dos vistas abiertas
sino por **`medSimpsonSegundaVista()`** —las dos ventanas en **una** vista—, donde el código tomaba
`filter(...)[0]`, la **primera**, sin mirar cuál ventana era. **Medido**: columna **380 px** a 1190
y **328** a 390, con la tabla entrando y **desborde 0** — no hubo que apretar la tipografía.

**TAREA 2 — el Área sin tabla vacía de entrada.** Una línea: `if (v2 == null) return;`. **Los
cuatro sub-botones quedan** —son los que eligen a qué estructura va el próximo contorno— y el
**FAC** se calcula solo y **sin círculo**. Medido: 0 filas sin medir, 4 sub-botones, 1 fila por
área con su círculo rojo.

**TAREA 3 — el tacho por fila, y el área del mismo trazo.** `medAivBorrarFila(k)` **pregunta
siempre** con el cartel **propio**, borra el campo **primero** y el contorno después, y **sólo se
dibuja en las filas monoplanares**: el biplano no tiene contorno propio. **3b se implementó** con
el reporte previo en `FUENTES.md` —**Lang 2015 folio 25** y **Lang 2005 folio 1455**, las dos reglas
de folio comprobadas en el pie impreso—: el contorno de los discos **ES** el que se planimetra, y
la ventana es la **A4C**. ⚠️ **El área se APORTA y no se escribe sola**, porque `ai_area` lo lee
`calcIM_ESC` para el cociente jet/AI, que **vota `im_grado`**. Medido: **43,71 cm²**, idéntica al
dueño único; `ai_area` vacío; círculo rojo.

**TAREA 4 — la PmAD del visor sale del dueño del informe.** El selector **5/10/15** y `dopPVC` se
retiran. `R.padPsap` sale del campo `pmad` del informe o, si falta, de **`pmadEstimar`** con **3 /
8 / 15 mmHg** y el corte en **21 mm**. ⚠️ **Sin insumos NO inventa una presión**: la fila no se
dibuja. **Y la PSAP del visor es IGUAL a la del informe: 55 contra 55**, medido con los mismos
insumos. ⚠️ **Tres defectos propios que la medición destapó**: `R.pmad` ya existía desde MEDIR-5 como
el **objeto** de `pmadEstimar` y la fila imprimía `PSAP (PmAD [object Object])`; había **dos PmAD**
en el mismo visor; y **un descargo afirmaba lo contrario de lo conseguido** —lo destapó TC-250—.

**TAREA 5 — a la app pasa el número que el visor MUESTRA.** La causa: `_medAppEscribir` escribía
**`toFixed(1)` fijo** mientras cada pintor publica sus propios decimales, así que el **TAP**
mostraba 160 y el campo recibía **159,6** y el círculo quedaba **rojo**. **`_medDecDe(campo)`** es
el dueño único y **DERIVA** los decimales de la propia fila. ⚠️ **Mi primer censo dijo «cero filas
de cero decimales» y era FALSO**: estaba medido sobre quince filas. Con todos los campos sembrados
son **57** —8 de cero, 42 de uno y 7 de dos— y **las ocho se quedan con su motivo**: siete son
**tiempos en ms** (el TAP entre ellos) y la octava es la **velocidad de aliasing**, cuyo redondeo
mueve el EROA **1,07 a 1,32 %** y **no cruza** los cortes de la IM.

**Cobertura:** TC-1137 a TC-1141, los cinco cayendo contra la base; **cinco** casos adaptados
—TC-250 con siete condiciones invertidas, TC-257, TC-262, TC-1121 y TC-1122—, ninguno aflojado.

**Lo declarado:** `docs/PENDIENTES.md` → **L25-a** a **L25-g**. El mapa, en
`docs/mapa/l25-tablas-area-pmad-decimales.md`; las fichas, en `docs/mapa/tests-fichas-1137.md`; los
dos reportes previos, en `docs/fuentes/FUENTES.md` → «El lote 25»; los pasos de prueba, en
`docs/GUIA_PRUEBA_L25.md`; el barrido, en `scripts/_mut_l25.py`.

---

## Lote 29 (2026-12-09) — el THP por pendiente y el TDE por intervalo

⚠️ **LOS LOTES 26, 27 Y 28 NO ESCRIBIERON SU ENTRADA ACÁ**, así que este registro estaba tres
lotes atrás: su relato completo vive en `CLAUDE.md` → «Estado vigente» —el 28 y el 27— y en
`docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` —el 26—, más `docs/PENDIENTES.md` → L26-a a L26-k,
L27-a a L27-k y L28-a a L28-i.

**Sello** `v20261208-2259` · **md5** `4f392526` · **204.315** líneas · línea base `b25bc9b`
(sello `v20261208-2020`, md5 `be25877c`, 203.907 líneas), que es a la vez `origin/main`.
**OCHO commits** —contados con `git rev-list --count b25bc9b..HEAD` AL CERRAR, y el commit que
escribe este número entra en su propia cuenta—: uno por cada TAREA con código (2, 3 y 4), el de la
cobertura, el del barrido, el del sello y la documentación, el del resultado de la verificación y
este, que corrige el conteo. **Sin push: lo corre Maicol.**
⚠️ **Y ESTE RENGLÓN DECÍA «SEIS» Y DESPUÉS «SIETE», Y LOS DOS QUEDARON FALSOS.** El primero porque
lo escribí antes de la pasada final de la suite, así que faltaba el commit que anota su resultado;
el segundo porque el commit que corrige el número **entra en su propia cuenta** y lo corre otra
vez. Se cerró con un **`--amend`** sobre ese commit, que estaba **sin pushear** — que es lo que
este repositorio ya declara como la única forma de que el número no se vuelva a correr (PANT-18 lo
pagó igual). El número se cuenta con `git rev-list --count` **al cerrar** y se escribe en el mismo
commit que lo mide, no de memoria.

**Cinco tareas**: la **1** de investigación con **compuerta** (solo lectura), las **2, 3 y 4** con
código y la **5** de verificación.

**El diff** son **430 líneas agregadas y 22 quitadas**, medido con `git diff --numstat` contra
`b25bc9b` **sobre el árbol ya sellado**, de las que **212 son código de verdad**, 198 comentario y
20 en blanco — las 430 cierran exacto, con el filtro llevando el estado del comentario de bloque.
**LOS DIEZ PATRONES EN CERO** sobre las líneas agregadas: `innerHTML`, `eval(`, `new Function`,
`localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`, `<textarea>` y claves/contraseñas. Así
que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**. **CERO
ids nuevos en el marcado**; el único del lote lo emite el JS —`cine-med-thp`— y **no cae en ninguno
de los 35 barridos destructivos**, verificado uno por uno y también con el prefijo de la vista B.

**TAREA 1 — la compuerta se abre.** El visor **sí** conoce la línea de velocidad cero, y por dos
caminos: del archivo, `_dcmImgBaseY = (0018,601A) + (0018,6022)` leída **relativa** al recuadro
(PS3.3 C.8.5.5 + Supplement 84); y a mano, `_medCalVelDos`, que da la escala **y** el cero.
⚠️ **El GE Vivid iq está medido (138/138) y el VINNO 5 nunca se midió**, y **el pendrive `DISK_IMG`
no estaba montado**, así que las cifras son las de P10. No cierra la compuerta: el THP por pendiente
**no agrega ninguna dependencia nueva**. Todo en **L29-a**.

**TAREAS 2 a 4 — lo que entra.** Una herramienta **«THP»** propia del grupo Doppler, con
`_thpPorPendiente` como única cuenta, el factor exacto `1 − 1/√2`, las velocidades en **módulo**
—para las dos orientaciones del trazo— y los tres casos inválidos con su **motivo**. Las filas por
válvula: **una** en la aórtica, **dos** en la mitral y **dos** en la tricúspide, con el **TDE
tricuspídeo nuevo en el visor**. Y la conversión **0,29**, **derivada al pintar y no guardada**, así
que «no se pisa» sale solo y **un derivado no alimenta ningún cálculo ni escribe ningún campo**: el
único camino al informe es el **círculo**. Los textos van por `_DOP_DISC`, el canal que llega a las
tres superficies, con un dueño por frase y su disparador por fila.

**TAREA 5 — ningún corte clínico se movió, y la prueba es el A/B**: **TC-1167 cae contra el árbol
base únicamente por (B1)**, la condición que mide que las dos constantes nuevas existen. **L28-a
queda CERRADO.**

**Cobertura:** TC-1160 a TC-1168, los nueve con el **gesto real**; **9 de 9 caen** contra `b25bc9b`,
por condición y **cero** por excepción. **CUATRO casos maduros adaptados** —TC-262, TC-1121, TC-1141
y TC-753— los cuatro **consecuencia autorizada** y **tres más fuertes**, y los cuatro destapados por
la **suite completa**. **38/38 mutaciones muertas**, con cuatro sobrevivientes en el primer barrido
—dos equivalentes en el resultado y no en el mensaje, una equivalente de verdad y **una hueco real
de mi condición**— re-corridas sobre el mismo árbol.

**Verificación:** Semgrep **126 WARNING / 0 ERROR**, celular **38 ALTA** —los dos la línea base
exacta, sin un control de este lote entre los hallazgos—, sin huérfanos nuevos, **17 de 17** bloques
de JS inline parsean.

**La suite completa: 1148/1177**, en 27 lotes y en serie, sobre el árbol del segundo sello, con el
md5 de `index.html` idéntico antes y después y ningún lote cortado por tiempo. **Los 29 rojos son
los 28 de la línea base más `TC-551`, que es INTERMITENTE** —pasó en la suite de apertura, pasó en la
del primer cierre, falló en ésta, pasó 1/1 aislado y pasó en la re-corrida de su lote 13 entero—.
Es un defecto **del caso**: su (C1) compara dos fotos de una animación tomadas a 420 ms y exige que
hayan cambiado. Declarado en **L29-j** y **no tocado**. **El conteo estable sigue siendo 28, uno por
uno el de la línea base: cero rojos nuevos.** De ellos, 18 son del pendrive —`DISK_IMG` sin montar,
así que no prueban nada y no son cobertura—.
⚠️ **La primera pasada dio 32**, y los cuatro de diferencia eran los cuatro casos maduros que este
lote adaptó: consecuencia autorizada, ninguno un defecto del producto.
⚠️ **Y la línea base tenía 28 y no los 29 que la orden declara**: **TC-551** pasó. Declarado en
**L29-h**.

**La decisión del médico del 09/12, que cierra L29-b y revierte la suya del 08/12:** la conversión
pasa al **factor exacto** `1 − 1/√2` como **ÚNICA** constante, en los **dos** sentidos. `THP_TDE_K`
se retiró —queda su lápida— y el dueño es `THP_FACTOR`, el mismo de la cuenta de la pendiente: una
definición y tres usos. **Lo que eso compra es una invariante que antes no se cumplía**: con dos
números, la app tenía **dos THP para la misma recta** según por dónde se entrara, y el círculo de la
fila derivada podía cargar al informe un número que la herramienta no había medido. Lo mide el caso
**nuevo TC-1169** con el gesto real, con su control contra el factor redondeado para que la
condición no sea una tautología. **En pantalla el factor se nombra «≈ 0,29».** Y se adaptaron los
**seis** casos que dependían del 0,29, sin aflojar una condición y con tres más fuertes.
Segundo sello del lote: **`v20261209-0045`**, md5 `13d20f54`, **204.339** líneas. **El primero no
vale como línea base.** El diff acumulado contra `b25bc9b` son **454 agregadas y 22 quitadas** —210
código, 222 comentario, 22 en blanco—, de las que la decisión del 09/12 aporta **43 y 19**, con
**6 de código**. Barrido **42/42**, con las seis de la constante re-corridas **sobre el árbol
sellado**.

**Lo que queda para el médico:** la decisión de **L29-f** —si el THP mitral y el tricuspídeo del
visor necesitan **banda de plausibilidad**—, que es preexistente y es un corte clínico.

---

## Lote 30 (2026-12-09) — la tricúspide a la par de la mitral, y las cuatro válvulas con su tabla CALCULADOS

**Sello** `v20261209-0317` · **md5** `ef184780` · **204.613** líneas · línea base `1cbf40d`
(sello `v20261209-0045`, md5 `13d20f54`, 204.339 líneas), que es a la vez `origin/main`.
**Sin push: lo corre Maicol.**

**SEIS tareas**: dos de **solo lectura** —la 1 (inventario de dueños y campos) y la 6 (bandas de
plausibilidad del visor)—, **tres con código** (2, 3 y 4) y una de **solo el test** (la 5).

**Diff**: **282** líneas agregadas y **8** quitadas en `index.html`, de las que **64 son código
de verdad** y 218 comentario, con el filtro llevando el estado del comentario de bloque **del
archivo**. ⚠️ El primer conteo dijo «279 y 5 con 61 de código» y era **corto por tres en las tres
cifras**: se midió antes del resellado y dejaba afuera las tres líneas del sello, que son código.
**Los diez patrones en CERO**, **cero ids nuevos**, **cero campos guardados nuevos**, las **457**
columnas quietas por construcción. **Semgrep 126/0** y **celular 38 ALTA**, las dos la línea base
exacta y ninguno de este lote. **Cero cortes clínicos, umbrales, fórmulas de severidad y bandas
movidos.**

### Qué hizo cada tarea

| tarea | qué dejó |
|---|---|
| **1** (solo lectura) | el inventario que decidió la mitad del lote: `dopTricEstado(src)` es un dueño **puro con `src` inyectable** y nadie lo había usado desde el visor; la EROA, el Vol-R y la FR **no tienen ninguno** (cinco copias *inline* de PISA) |
| **2** | las **siete** filas de la tricúspide — onda E, onda A, e′ anular lateral, VTI IT, Valiasing IT, Radio PISA IT y Vena contracta. Cuatro armables, tres de mano con su ✕ |
| **3** | la fila **«Ø anillo mitral»**, última de la tabla, sin «Medir» porque no hay botón que la mida. Es la entrada del cálculo por continuidad: `vm_lat` = 100,7 mL, medido |
| **4** | las **cuatro** válvulas con tabla CALCULADOS: la tricúspide gana E/A y E/e′ (al dueño puro) y la pulmonar PAPm y PAPd (`_medGradMmHg` + `pmadEstimar`) |
| **5** | TC-551 deja de ser intermitente: seis muestras cada 120 ms en (C1) y (C2), y (C3) medido en la **fase 0,2**. `index.html` **no se toca** |
| **6** (solo lectura) | las bandas del visor, con las **tres** que podrían prestarse de la app y las **tres** para las que no hay nada que prestar |

### Lo que quedó AFUERA, y por qué

- **EROA, Vol-R y FR** —por PISA y por continuidad, mitral y tricúspide—: **no hay un solo dueño
  puro**. La ecuación de PISA está escrita cinco veces (`calcIM_ESC`, `calcIA_ESC`, `calcIT_ESC`,
  `cxPisa` y el exportador de Excel) y las cuatro primeras leen y escriben al DOM. La **FR de la
  IT no la calcula ninguna función de esta app**. **L30-a** y **L30-b**, con lo que haría falta.
- **Gradiente VD-AD, PSAP y volumen sistólico del VD** en CALCULADOS: **decisión del médico del
  09/12** — ya son filas de la tabla de arriba, y duplicarlas se le ofreció y lo descartó.
  **L30-d** y **L30-e**.
- **Un botón de Distancia para el anillo mitral**: el cajón 2D no tiene grupo mitral. **L30-c**.
- **Las bandas de plausibilidad**: fuera del lote por orden expresa. **L30-f**.

### La verificación

**Suite completa 1154/1182**, en **27** lotes y en serie, con los **1182** casos ejecutados, ningún
lote cortado por tiempo y el md5 de `index.html` idéntico antes y después (`ef184780`). **Los 28
rojos son los 28 de la línea base, uno por uno** —18 del pendrive sin `DISK_IMG` montado, que no
son cobertura, más TC-376, TC-406, TC-557, TC-562, TC-706, TC-899, TC-900, TC-957, TC-958 y
TC-1000—: **cero rojos nuevos**. El total sube de 1148/1177 a **1154/1182**: cinco son los casos
nuevos y el sexto es **TC-551**, que el lote 29 había declarado intermitente y acá sale **verde
dentro de la suite entera**, con el caso más exigente y no más flojo.

**A/B contra `1cbf40d`**: los cinco casos nuevos y los dos adaptados **caen por condición y cero
por excepción**. **34/34 mutaciones dirigidas muertas**, anclas verificadas antes, en worktree y
nunca sobre el vivo. **Cinco casos nuevos** (TC-1170 a TC-1174) y **dos adaptados sin aflojar nada**
(TC-262 y TC-1121, los dos más fuertes).

### La mudanza de «Estado vigente», que la pidió un caso en rojo

Al escribir la sección del lote 30 quedaron **cuatro** secciones de tanda en `CLAUDE.md`, y
**TC-753 (D3)** exige exactamente tres — el invariante que el lote 29 le puso para que la mudanza
no dependa de que alguien se acuerde. Salió el **lote 27**, textual y en su orden, a
`docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` (**18.609 bytes**, verificado byte por byte). Quedan el
**30, el 29 y el 28**. Es la cuarta mudanza y la **primera que no llegó tarde**. TC-753 y su lote
17 entero, **45/45**, después de moverlo.

### Los commits

Uno por TAREA con código —**`fd31245`** la 2, **`d766c25`** la 3 y **`09eca08`** la 4—, más
**`650a493`** la TAREA 5 (sólo `scripts/test_clinico.mjs`), **`c5f7e82`** la cobertura,
**`eb2a90b`** el barrido, y el del sello, la documentación y el resultado de la verificación.

### Lo declarado

`docs/PENDIENTES.md` → **L30-a** a **L30-f**. El mapa, en
`docs/mapa/l30-tricuspide-calculados.md`; el barrido, en `scripts/_mut_l30.py`; el corredor de
lotes, en `scripts/_lotes_l30.sh`; los parches con su guardián, en `scripts/_parche_l30.py`,
`_parche_l30b.py` y `_parche_l30c.py`; los insertadores de casos, en `scripts/_casos_l30.py` a
`_casos_l30g.py`; las sondas, en `scripts/_probe_l30_*_cuerpo.js`, cada cuerpo aparte para que los
acentos graves sean código llano.

**Lo que queda para el médico**: las decisiones de **L30-a** (extraer un `_eroaPisaCalc` puro para
que la EROA, el Vol-R y la FR entren a las tablas), **L30-c** (un grupo mitral en el cajón de
Distancia), **L30-d** (si quiere las cuatro tablas simétricas) y **L30-f** (las tres bandas que
podrían prestarse de la app).

## Lote 32 (2026-12-10) — un solo dueño para el PISA, las filas calculadas de mitral y tricúspide, y los cuatro cables de plausibilidad

**Línea base** `93d8b7b` (sello `v20261209-0751`, md5 `de9b7154`, 204.743 líneas), que era a la vez
`origin/main`. **Cierre**: sello `v20261210-1619`, md5 `b4878d9f`, **204.961** líneas.

### Qué hizo

- **TAREA 1 (solo lectura)** — el diagnóstico de las cinco copias del EROA por PISA. Dan el mismo
  número con el mismo dato físico, por **dos caminos de redondeo** distintos, y el radio de
  `cxPisa` está en **centímetros**. Dos premisas de la orden resultaron falsas: `_DOP_BANDA_DE`
  tenía **12** entradas y no 13, y el **190** de la tricúspide tiene fuente pero **no es el
  numerador de ningún área**.
- **TAREA 2** — `_pisaCadena`, el dueño único, **puro**. Las cinco copias pasan a usarlo y
  **ningún resultado cambia**: 126 de 126 celdas idénticas sobre 18 escenarios con bordes. No
  decide el redondeo, no decide el denominador de la FR (`frDenom` obligatorio) y deja pasar el
  infinito.
- **TAREA 3** — tres filas en la tabla de CALCULADOS de la mitral (EROA, Vol-R, FR) y **dos** en
  la tricúspide. La FR tricuspídea **no entra**: no hay cuenta ni banda con fuente (L32-a).
- **TAREA 4** — la tabla de la pulmonar **ya estaba completa**. No se tocó una línea.
- **TAREA 5** — cuatro cables a los dueños que la app ya tenía, **cero números nuevos**. Los
  cuatro campos no tenían ninguna banda en el cajón.
- **TAREA 6** — el corredor de lotes con los cinco defectos de **L31-e** cerrados.

### Lo que se encontró y no estaba en la orden

- **Un filo que LANZABA** donde el árbol anterior no lanzaba, cazado leyendo el propio diff:
  `Cannot read properties of null (reading 'toFixed')` en las tres funciones, con la pantalla
  escrita por partes. **L32-g**.
- **El área de un orificio desde un diámetro en mm está escrita once veces** y el «Vol Eyectivo
  VD» **no** sale de `_vsTsviCalc` como el lote 30 afirmaba: tiene la fórmula inline. Los números
  son idénticos, así que es deuda y no discrepancia. **No se tocó**. **L32-f**.
- **El diámetro y el VTI del TSVI tienen cada uno un segundo campo** —`im_dtsvi` e
  `im_itv_tsvi`— que `calcIM_ESC` **prefiere**, y son espejos con rebote.

### Las cuatro trampas que se pagaron

1. **Dos corridas del barrido escribiendo el mismo worktree a la vez**: invalidó los 24 veredictos
   de la primera pasada. Es la trampa que el repo documenta, cometida contra el barrido mismo.
2. **El orden de la herramienta y de la válvula** en el visor (los dos cajones comparten
   `cine-est-ao`).
3. **El botón «Medir» hay que volver a buscarlo antes de cada clic** (`_dopRender` lo desprende).
4. **Un acento grave en un comentario dentro de un caso**, tres veces. El guardián ahora chequea
   **antes** de escribir.

### Lo declarado

`docs/PENDIENTES.md` → **L32-a** a **L32-g**, con **L31-e** y **L30-a** cerrados. El mapa, en
`docs/mapa/l32-pisa-dueno-unico.md`. **Lo que queda para el médico**: **L32-c** (subir los techos
en los dueños existentes), **L32-a** (el criterio y la fuente de la FR tricuspídea) y **L32-f**
(unificar las once copias del área, que es del tamaño de la TAREA 2 de esta tanda).

### Las mediciones de cierre

Sello `v20261210-1619`, md5 `b4878d9f`, 204.961 líneas. Diff contra `93d8b7b`: **235 agregadas y
17 quitadas**, de las que **104 son código de verdad**. **Barrido: 24/24 mutaciones muertas**,
cero sobrevivientes, con las 24 anclas verificadas antes y el árbol vivo intacto. **Suite
completa: 1177/1189**, 60 lotes, ningún lote cortado, md5 comparado lote por lote. **Semgrep 126
WARNING / 0 ERROR**, **celular 38 ALTA**, sin huérfanos nuevos, 17/17 bloques parsean.

### Los commits

Uno por TAREA con código —**`49b82d5`** la 2, **`5b0c16f`** la 3, **`3c3c40c`** la 5 y
**`2651dd4`** la 6—, más **`0a791c9`** la cobertura, **`329932f`** el mapa y lo declarado,
**`d4a6ef0`** el escenario de borde, **`9c00b74`** el filo de L32-g, **`c2b194e`** los dos
sobrevivientes del barrido, **`c22836b`** el sello, y el último la documentación de cierre.
**Once en total, sin push** — el commit que corrige este número entra en su propia cuenta.

## Lote 40 (2026-12-14) — clasificar cada DICOM que entra, y los cineloops del GE Vivid iq

**Qué hizo.** Un solo dueño —`_dcmGeVeredicto`— que le pone clase a cada DICOM que entra por
cualquiera de las cuatro puertas: loop normal, loop en un formato que el navegador no abre (reusa
el cartel y el botón «Convertir para ver» de HOSP-d), loop con los cuadros en la zona privada del
fabricante, quieta de verdad, y «no se sabe» con aviso. Y la lectura del grupo privado
`GEMS_Ultrasound_MovieGroup_001` del **GE Vivid iq**, que es donde viven los cuadros de sus 62
cineloops: hasta este lote entraban como una foto de un cuadro, en silencio.

**Lo que la medición desmintió del pedido, y se paró a preguntar:** detectar por la **presencia**
del grupo privado marcaba las 99 imágenes 2D como cineloops, porque **las 154 quietas también lo
traen**, con su contador en 1. La compuerta pasó a ser el contador `(7FE1,1037) > 1`, con el cambio
de criterio aprobado por Maicol el 14/12. Y la estructura real tiene un nivel más que la del pedido.

**Lo que se midió.** 273 archivos del equipo: 62 cineloops (se reproducen), 104 quietas, 62 Doppler
pulsado, 20 continuo y 25 modo M (quietas con etiqueta), más 2 archivos llamados «ModoM» que por su
propio contenido son cineloops 2D (declarado en L40-c). La geometría de `(7FE1,1086)` **cierra en
los 60 cineloops** contra el tamaño del bloque. Tres cineloops reales se reproducen con 47, 53 y 9
cuadros a 53,2 y 9,6 cuadros/s, con el canvas dibujando 548×192 y 548×123.

**Lo que quedó sin saberse, declarado:** el abanico (los datos están en `(7FE1,1077)` y no se
decodifican), el `TraceMovie`, el dato `CF` de un cineloop con color, y los otros fabricantes —que
ahora al menos caen en «no se sabe» en vez de mostrar una quieta muda—. Todo en `docs/PENDIENTES.md`
→ **L40-a** a **L40-f**.

**Cómo se verificó.** Cuatro casos nuevos (TC-1198 a TC-1201), los cuatro cayendo contra `3cd99d6`
por condiciones medidas; **barrido de 10/10 mutaciones muertas** con el árbol vivo intacto, dos de
ellas sobrevivientes en la primera pasada que destaparon dos huecos reales de cobertura; los **56**
casos de la suite que tocan alguna función cambiada con el **mismo conjunto de rojos en los dos
árboles**; Semgrep 126 WARNING / 0 ERROR; sin huérfanos nuevos; celular 38 ALTA. Sello
`v20261214-2127`, md5 `5bf1ace7`, 206.566 líneas; diff de 430 líneas agregadas y 9 quitadas, de las
que 254 son código. Cero ids nuevos, cero campos guardados nuevos, cero cortes clínicos.

### Los commits

**`471ff44`** el código, **`b7caa85`** la cobertura y la sonda, y el último la documentación de
cierre —el mapa `docs/mapa/l40-dicom-ge.md`, lo declarado en `PENDIENTES.md`, el archivado del lote
37 y esta entrada—. **Tres en total, sin push: lo corre Maicol.**

---

## Lote 41 — los dos visores de imágenes (2026-12-14)

**Qué se pidió.** Siete puntos sobre **el visor de «Imágenes guardadas»** y **el visor de la
biblioteca del estudio**, con prohibición expresa de tocar el lector de loops del GE (lote 40),
`ecosmart-conector` y cualquier regla clínica.

**Qué se hizo.**
1. Las imágenes de 🗂 **Sin estudio** aparecen dentro de la galería, mezcladas por mes y con su
   marca «sin estudio», y se abren en el **mismo** visor —con la franja gris que dice de dónde
   salieron y «📎 Asignar a un estudio» en lugar de «Ir al estudio»—. El cajón de arriba **no se
   tocó**; su redundancia queda declarada en **L41-f**.
2. **«📏 Medir» mide ahí mismo** en vez de cerrar el visor y mandar al médico al estudio con un
   `toast` de instrucciones. La escala sale del original DICOM cuando existe, y si no, se abre
   para calibrar a mano.
3. «Agrandar» vuelve al tamaño normal al medir, al cerrar y al cambiar de imagen.
4. **«Importar» y «Exportar» siempre visibles** en la columna «Datos», sin prender «Elegir
   imágenes»: el bloque vivía después de la salida temprana de `igSelSidePintar`.
5. **Triángulos de atrás y adelante en los dos visores**, dentro de la imagen, con los extremos
   apagados y sin vuelta al principio. Las flechas del teclado quedan sólo para los cuadros.
6. **Botón «PDF» en el visor de la biblioteca**, con el mismo estado y los mismos dueños que la
   pastilla de la miniatura.
7. Las miniaturas no se tocaron, y está medido.

**La decisión del médico (2026-12-14).** El punto 2 mandaba parar y preguntar si había duda de
adónde se escribe, y la había: `_capturaALaBiblioteca` escribe en el estudio **abierto** y los
círculos en los **campos del formulario abierto**, que pueden ser los de otro paciente. Respuesta:
**no se toca ningún estudio** — la captura queda en «Imágenes guardadas» sin estudio y los círculos
quedan apagados con su motivo.

**Qué se verificó.** Sonda A/B en Chrome real (`scripts/_probe_l41.mjs`) sobre los nueve puntos de
la verificación, con tres controles idénticos a los dos lados —el censo, las miniaturas y las
flechas del teclado—; cinco casos nuevos **TC-1202 a TC-1206**, los cinco cayendo contra la línea
base por conducta medida; barrido de **17 mutaciones dirigidas** en un worktree, con el árbol vivo
intacto —tres sobrevivieron en la primera pasada: dos eran mutaciones mal escritas que no
revertían nada y la tercera destapó un hueco de cobertura real, que la captura hecha **dentro** de
un estudio siguiera yendo al estudio—; **batería completa en 1188/1214** —61 lotes, ninguno cortado, md5 idéntico lote por lote, 26 rojos y
ninguno nuevo—; Semgrep 126 WARNING / 0 ERROR; sin huérfanos nuevos; celular 38 ALTA. Sello
`v20261214-2257`, md5 `d6765a35`, 207.518 líneas; diff de 996 líneas agregadas y 44 quitadas, de las
que 564 son código. **Diez ids nuevos**, ninguno cayendo en los 35 barridos destructivos; cero
campos guardados nuevos; cero cortes clínicos.

**Lo que revirtió, y por orden expresa.** La decisión **EC4-d**, que decía que a este visor no se le
enhebraba un modo y mandaba la fija de la bandeja al lightbox de `_docVer`.

---

## Lote 44 — 2026-12-17 · carteles cortos, importadores por contenido, la tabla de medidas, las capturas a la biblioteca y el semáforo de la escala

**De dónde salió.** Maicol probó EcoSmart en Chrome con JPG del ecógrafo y marcó fallas de claridad
y de coherencia: carteles que dicen lo mismo tres veces y muestran bytes, importadores que miran la
extensión y no el contenido, una cruz que borraba el valor del informe, capturas que iban a una
lista aparte y al PDF sin que nadie las eligiera, y ninguna señal de qué escala trae una imagen.
Cinco partes, un commit cada una.

**Qué cambió.**
1. **PARTE 1 — carteles cortos.** Una frase que dice el problema y otra que dice qué hacer, el
   detalle detrás de un ⓘ, cada texto una sola vez. `MED_SIN_TIEMPO` unifica las tres redacciones
   de la escala de tiempo que falta; el importador deja de listar los primeros bytes y de repetir
   el rechazo; el texto de «Archivos del estudio» deja de afirmar algo falso sobre el backup.
2. **PARTE 2 — importadores por contenido.** `_dstEsRespaldoEco` lee 2 KB del comienzo: un respaldo
   que entra por el botón de imágenes ofrece importarse como estudios, por el camino de siempre; y
   una imagen que entra por el importador JSON recibe un cartel corto con su destino.
3. **PARTE 3 — la tabla de medidas, una sola regla.** `_medXQuitar`: la ✕ quita lo medido y nunca
   el campo del informe; el círculo verde dejó de borrarlo; la Etiqueta se vacía al capturar y al
   cambiar de imagen. **El punto 4 se frenó y está declarado (L44-b).**
4. **PARTE 4 — las capturas a la biblioteca.** Entran al slot siguiente al de su origen, en orden de
   captura, fuera del PDF y con su «＋ PDF»; la flecha del visor las encuentra; heredan la escala de
   su origen cuando hay una inequívoca. Las viejas no se migran (L44-d).
5. **PARTE 5 — el semáforo de la escala.** Un círculo con símbolo en la miniatura y en el visor, con
   un dueño único del veredicto que sólo afirma lo que el archivo declara, y un cartel de una línea
   con el detalle detrás del ⓘ.

**Lo que se midió antes de tocar, y resultó distinto de lo que parecía.** El texto de «Archivos del
estudio» era **falso** (el exportador sí escribe los cineloops con `nivel === 'completo'`); la ✕
dejaba el círculo **verde sin número** y ese verde **borraba el campo del informe** (`48 → null`);
el toast de la captura decía «sale en el PDF» sobre una imagen que nace **fuera**; `--amber` **no
existe** en la raíz de esta app; y la esquina inferior izquierda de la miniatura **no estaba libre**
—la barra de calidad ocupa el ancho entero de abajo—.

**Qué se verificó.** Cuatro sondas A/B en Chrome real con datos ficticios (`_probe_l44p2`,
`_probe_l44p3`, `_probe_l44p4`, `_probe_l44p5`, `_probe_l44p5sem`); seis casos nuevos **TC-1219 a
TC-1224**, los seis cayendo contra la línea base por condición medida —tres hubo que reescribirlos:
dos caían por su guarda y uno con una excepción—; **20 mutaciones dirigidas, 19 muertas y 1
declarada**, en un worktree aparte y con el árbol vivo intacto, cinco de ellas aplicando el arreglo
**de más**; **bateria completa**, que destapo ONCE casos que afirmaban la conducta vieja -nueve adaptados,
y dos que obligaron a cambiar el codigo: el simbolo del rojo no puede ser una ✕ porque en esa
celda la ✕ ya significa eliminar (TC-980), y el circulo suma un boton a los dos encabezados del
visor (TC-892, que quedo mas fuerte)-, y que en su segunda pasada cerro en **1205/1232** -62 lotes, ninguno cortado,
md5 identico lote por lote, 27 rojos y ninguno nuevo-; Semgrep 126 WARNING / 0 ERROR; sin huérfanos
nuevos; celular 38 ALTA; 17 bloques de JS inline parseando. Sello `v20261217-1537`, md5 `b9517922`,
209.073 líneas; diff de 760 líneas agregadas y 84 quitadas, de las que 386 son código. **Un solo id
nuevo**, `cine-escsem`, que no cae en ninguno de los 41 barridos destructivos; cero campos guardados
nuevos; **cero cortes clínicos**.

**Los diez casos que el lote puso en rojo, y por qué.** La primera pasada completa dio 1215/1253:
`TC-850`, `TC-859`, `TC-867`, `TC-868`, `TC-869`, `TC-870`, `TC-871`, `TC-976`, `TC-990` y
`TC-1207` afirmaban, con otras palabras, **la conducta que la PARTE B retira** —la sección de la
pestaña Imágenes, el bloque «Sin estudio» de Guardados, el lightbox `clnkb-ver`, el botón «Borrar»
por tanda, el modo elegir de la bandeja—. **Los diez estaban verdes contra la línea base**, medido
uno por uno en el worktree, así que el rojo era de este lote y no una regresión ajena. **Ocho se
adaptaron** a medir lo mismo donde ahora vive, y dos —`TC-869` y `TC-870`— pasaban **aislados** y
eran colateral de lote; **los diez verdes juntos** al cerrar. El reparto está en el mapa, § 19.

**Lo que no se tocó, y era parte de la orden.** La política de calibración del tiempo, «Para Anahí»,
CeiboLink, el transcriptor, el puntero del mouse del hospital, el formato de los respaldos y lo que
exportan; `docs/3d`, `scripts/_lotes_l34.sh` y la rama `respaldo-pant32`.

---

## Lote 49 — 2026-12-23 · «Imprimir» imprime, y las imágenes sin paciente en un solo lugar

**Qué pidió el médico.** Dos partes independientes, la A completa con su verificación y su commit y
recién después la B. **A:** «Imprimir» de los documentos abre el **diálogo de impresión** —hoy baja
el mismo PDF que «Descargar»— sin librerías nuevas, conservando la maquetación exacta, con una
**salida** si el diálogo no se puede abrir y sin datos del paciente en el nombre sugerido; él trabaja
en **Safari** en su Mac. **B:** primero medir y reportar dónde terminan hoy las imágenes importadas
sin paciente y qué hace el flujo en vivo, y después dejarlas **sólo en la biblioteca general**:
retirar el bloque de la pantalla Imágenes del estudio, un único grupo «Sin paciente asignado» arriba
de todo con todo mezclado y numerado en continuidad, un único mecanismo para elegir y borrar —el
panel lateral—, el panel siempre al costado, el visor con «Borrar esta imagen» y «Medir» habilitado,
y que una medición hecha sin estudio viaje con la imagen.

**Qué se encontró.** «Imprimir» llamaba a `docPdfBajar` y bajaba el archivo (`window.print` cero,
`doc.save` una). Las imágenes sin paciente vivían en **un** almacén pintado en **dos** pantallas con
**las mismas acciones**, seguían en la pantalla del estudio **después de «Nuevo estudio»**, estaban
partidas en grupos de mes y empujaban el panel lateral **debajo**. El flujo en vivo **no toca el
estudio abierto**, así que el bloque de esa pantalla no era parte necesaria de él.

**Qué cambió.** **A:** `docImprimir` arma el mismo papel de `docOpsAPdf`, lo deja en un `blob:` y lo
imprime desde un **iframe oculto** —sin `autoPrint`, que en Chrome abriría dos diálogos—, con un
reloj de 8 s, el título sacado del nombre del documento y un cartel corto con «⬇️ Descargar el PDF»
cuando no se puede confirmar la apertura; en el motor de Apple la app **no afirma** que imprimió.
«Descargar» no se tocó. **B:** los dos bloques salieron del marcado y sus pintores quedaron en
`return 0`; un grupo único «Sin paciente asignado», primero y abierto, numerado 1..N; el panel como
único mecanismo, con «Asignar a un estudio» bajado a él **renombrando los dos botones que ya
estaban**; y el visor con «🗑 Borrar esta imagen», que reusa `clnkbBorrarUna` y conserva su pregunta.

**Qué se agregó a mitad del lote.** El médico reportó que en el visor de una imagen bajada del
pendrive **no puede pasar a la siguiente con la flecha**. Medido, eran dos cosas: en el árbol
publicado esa imagen abría el lightbox `clnkb-ver`, que dice «imagen 1 de 3» y **no tiene un solo
botón de anterior/siguiente** —y las celdas de la galería estaban en grupos de mes cerrados, así que
el visor que sí navega no estaba a mano—, lo que **ya lo cierra el punto 5**; y además **las teclas
← y → no hacían nada** en el visor de imágenes, para ninguna clase de imagen. Lo segundo se arregló
cableándolas en el **mismo** oyente de `keydown` del visor y por **`igVisorIr`**, el dueño único de
los triángulos, con cuatro guardas: sólo con el visor abierto, no con el foco en un campo de texto,
no con el visor de cineloop encima, y `preventDefault`. Medido antes y después: triángulos
`A/0 → A/1 → A/2 → B/0 → B/1` y de vuelta, extremos apagados, visor abierto; teclas de «(ninguna)» a
andar. Alcanza también a una imagen de un estudio, declarado en **L49-h**.

**Qué quedó parado.** El punto 6 —que la medición viaje con la imagen— en **L49-a**, con sus cuatro
salidas: guardarla pide una clave nueva en la casilla de imagen **del estudio**, que es cambiar el
formato de guardado, prohibido por el propio pedido. El resto del lote se hizo igual.

**Qué se verificó.** `_probe_l49a` y `_probe_l49c` en Chrome real con datos ficticios, más el A/B
contra el árbol base; la apertura del diálogo **medida por CDP** (`page chrome://print/`) con su
control negativo; la rama de Apple medida en **WebKit** —no en Safari, que no se puede manejar desde
acá y queda declarado—; seis casos nuevos **TC-1240 a TC-1245**, los seis cayendo contra la línea
base por condición medida, más TC-797 y TC-1234 adaptados; **35 mutaciones dirigidas, 35 muertas**,
en un worktree y con el árbol vivo intacto, siete aplicando el arreglo **de más** y una siendo una
fuga del nombre del paciente; Semgrep 126 WARNING / 0 ERROR; sin huérfanos nuevos; celular 38 ALTA;
17 bloques de JS inline parseando; y la **batería completa en lotes: 1225/1253**, con los 63 lotes
corridos, «lotes cortados: ninguno», «lotes con el md5 cambiado: ninguno» y los **28 rojos todos
conocidos** —dieciocho del pendrive, que no estaba montado; TC-1199 por su denominador; TC-376,
TC-406, TC-574 (three.js por CDN), TC-706, TC-899, TC-900; y TC-957, TC-958 y TC-1004,
preexistentes—: **cero rojos nuevos**. Sello `v20261223-0323`, md5 `365b42d2`, 210.343 líneas; diff de
363 líneas agregadas y 241 quitadas, de las que 163 son código. **Un solo id nuevo**, `ig-imgv-del`,
verificado contra los 41 barridos destructivos, y **seis retirados**; cero campos guardados nuevos;
**cero cortes clínicos**.

**Lo que no se tocó, y era parte de la orden.** Cómo llegan las imágenes en vivo desde el ecógrafo
(CeiboLink) y el formato con el que se guardan los estudios; «Descargar»; el texto y la maquetación
de los documentos; `docs/3d`, `scripts/_lotes_l34.sh` y la rama `respaldo-pant32`. **Sin push.**
