# Mapa — el visor que se oculta, los dos accesos de vuelta y la pantalla completa de la barra

Tanda **LOTE 20** (2026-11-30). Lo que esta tanda movió: el visor pasa de **cerrarse** a
**ocultarse**, con todo su estado vivo en segundo plano; nacen dos accesos para volver; el botón de
pantalla completa aparece en la barra de arriba; y los tres pasos del strain de la aurícula dicen
qué cuadro buscar.

Armado sobre el commit de cierre del lote. **No guarda números de línea a propósito**: la línea
cambia en cada edición, el nombre de la función no.

---

## 1 · Los tres caminos del visor, y qué hace cada uno

| función | qué hace | quién la llama |
|---|---|---|
| `cineOcultar()` | esconde el overlay **sin soltar nada** | `cineCerrar` (y por él los dos botones del encabezado, `vistaCerrarUna` con una sola vista y el oyente de tocar afuera) |
| `cineVolver()` | vuelve a mostrar la sesión oculta, exactamente donde estaba | los dos botones de la TAREA 2 |
| `cineDescartar()` | **el único camino que libera** | `limpiarCampos` y `cerrarSesionReal` |
| `cineCerrar()` | alias de `cineOcultar` | se conserva el nombre: lo llaman tres sitios del producto, el reset del arnés y una treintena de casos |

⚠️ **`cineCerrar` CONSERVA SU NOMBRE A PROPÓSITO.** Renombrarla sería cirugía sobre todos sus
llamadores para cero ganancia; lo que cambió es lo que **hace**, y eso está declarado en su título
y en el `title` de los dos botones. `cineOcultar` es el nombre que dice lo que pasa.

### La bandera y el observador

`_cineOculto` vive **fuera de la vista**, al lado de `_cineClaveAbierta` y por el mismo motivo:
tiene que sobrevivir a esconder el overlay, y hay **dos** vistas con **una** sesión.

⚠️ **ERA UNA LÍNEA LO QUE EL MÉDICO PERDÍA.** Un `MutationObserver` sobre el `style` de `#cine-ov`
llamaba a `medCerrarVisor` cada vez que el `display` pasaba a `none`, y esa función suelta
`medCalib`, `medCalibVel`, `medLineas`, `medAreas`, `medVels`, `medTiempos`, `medVtis`, `medHerr`,
`medGrupo`, `medPorCuadro` y `medOn`. Las **sesiones** (`simp`, `aiv`, `strain`, `lars`, `vd`) ya
sobrevivían desde el 2026-09-26; lo que cuelga de la **imagen**, no. Medido antes de tocar una
línea: cerrar y reabrir dejaba la calibración manual en `null` —de 0,1234 a nada—, la regla en
cero y el cuadro de vuelta en el 0.

Hoy ese observador pregunta por la bandera:

    if (ov.style.display === 'none' && !_cineOculto) _vCon(V, medCerrarVisor);

⚠️ **LA BANDERA SE LEVANTA ANTES DE ESCRIBIR EL `display`**, y de eso depende todo: el observador
corre después (es un microturno). Puesta después, la medición ya estaría apagada.

⚠️ **FALLA HACIA LIBERAR.** Con la bandera en falso —su valor de fábrica, y el que `cineDescartar`
repone— el observador hace lo de siempre. Un camino nuevo que esconda el overlay sin pasar por
`cineOcultar` **libera**, que es el lado seguro para los píxeles de un paciente.

### Qué se conserva al ocultar, campo por campo

Medido con **dos** vistas, cada una con su calibración, su cuadro y su regla: `medHerr`,
`medGrupo`, `medOn`, `medLineas` (las dos vistas), `medCalib` (A 0,1234 · B 0,5678), `medCalibVel`,
`datos.cuadro` (A 3 · B 2), `datos` de las dos, `simp`, y las dos vistas en `_vTodas()`. **Lo único
que cambia es `ovVis` y la bandera.** Y la reproducción queda **pausada** en las dos.

### `cineVolver` NO pasa por `_cineAbrir`

Esa función es la puerta de un video **nuevo**: recarga el loop, **apaga la medición** para abrir en
modo mínimo, suelta `esFija` y vacía los dos cajones por tres de sus cuatro puertas. Volver a una
sesión oculta es lo contrario: no cambia una sola cosa del estado. Lo que `cineVolver` sí hace es
sincronizar el marco en el mismo orden que `_cineAbrir` —`cineMaxSync`, `_vMaxSync`, `_vToggleSync`,
`_vModoSync`, `_vReencajar`— y repintar lo que se dibuja sobre la imagen, porque la caja pudo
cambiar de tamaño mientras el visor estaba escondido. Y llama a `_medCircRefrescar`: el médico pudo
escribir en el formulario justo mientras el visor estaba oculto, que es **para lo que la TAREA 1
existe**.

---

## 2 · Tocar afuera: el gesto tiene que empezar **y** terminar en el fondo

El oyente vive en `#cine-ov`, se registra una sola vez (dentro del `if (!ov)` que construye el
overlay) y guarda tres cosas entre el `pointerdown` y el `pointerup`: si el `target` del down era
el overlay mismo, y las dos coordenadas.

Oculta sólo si **las cuatro** condiciones se cumplen:

1. el `pointerdown` cayó sobre el overlay (`ev.target === ov`);
2. el `pointerup` también;
3. el puntero no se movió más de **10 px** en ninguno de los dos ejes;
4. no hay pantalla completa activa ni una capa del visor encima (`_cineCapaEncima()`).

⚠️ **EL UMBRAL SON 10 px Y NO CERO**: un toque con el dedo se mueve dos o tres píxeles sin que nadie
lo llame arrastre, así que exigir cero dejaría la función sin disparar justo en el dispositivo donde
el pedido la quiere.

Los tres gestos que el pedido prohíbe quedan cubiertos por construcción: **arrastrar un trazado que
termina afuera** y **seleccionar texto y soltar fuera** empiezan adentro, así que la marca no se
pone; **un arrastre que empieza y termina sobre el fondo** lo frena el umbral.

⚠️ **EN PANTALLA COMPLETA NO HAY ZONA DE AFUERA**, y es el pedido: ahí el modal ocupa el overlay
entero —`padding:0` y el modal a `100vw`/`100vh`, ver la hoja de `#cine-ov.cine-fs`— así que el
`target` no puede ser el overlay. La guarda está igual porque un `padding` futuro de un píxel en esa
clase volvería a abrir el borde.

⚠️ **Y UN `pointercancel` SUELTA LA MARCA**: sin eso, el `pointerup` siguiente podría encontrarla
puesta de un gesto viejo.

---

## 3 · El descarte: el único camino que libera

`cineDescartar()` lo llaman **las cuatro puertas** del cambio de estudio, a través de dos funciones:

- **`limpiarCampos`**, junto a `_estudioEpoca++`, que es el embudo de «Nuevo estudio»
  (`nuevoEstudio`), cerrar el estudio (el modal), y cargar otro desde Guardados (`editarInforme` y
  `cargarEstudioPorId`);
- **`cerrarSesionReal`**, por su cuenta.

⚠️ **LO LLAMAN LAS DOS, Y NO ES REDUNDANCIA.** Es la lección que esos mismos renglones de
`cerrarSesionReal` ya tienen escrita para `_dopLimpiar`: «el invariante del cierre de sesión no puede
depender EN SILENCIO de una línea enterrada veinte mil líneas más abajo».

### Y cierra una fuga que YA estaba abierta

⚠️ **MEDIDO ANTES DE TOCAR NADA, Y EL PEDIDO NO LO NOMBRABA**: apretar «Nuevo estudio» con el visor
**abierto** dejaba `_vistaA.datos` vivo con los fragmentos del paciente anterior y el overlay en
pantalla. El `_estudioEpoca++` protege las **mediciones**, por `_vEpocaVigente`, pero no los
**píxeles** — y este archivo ya tiene medido que los cuadros del Sonoscape traen nombre, cédula,
fecha de nacimiento, edad, sexo e institución **quemados** en la imagen, y que ese equipo no recibe
recorte. Desde que ocultar el visor conserva la sesión, esa fuga dejaría de ser un borde y pasaría a
ser el camino normal.

### Qué libera, en orden

1. sale del modo solo video y de la pantalla completa;
2. detiene las dos vistas y corta el decodificado en vuelo;
3. baja la bandera y esconde el overlay;
4. `medCerrarVisor()` **y** `_medSoltarSesiones()` en las dos vistas, más `aiv`;
5. suelta `datos`, `esFija`, el almacén por cuadro, limpia los dos canvas, el rótulo del cineloop y
   la etiqueta de captura, y desarma el recorte;
6. **recién entonces** cierra la vista B;
7. `_cineClaveAbierta = ''`;
8. los dos cajones, el desplazamiento de la página y el cartel de CeiboLink;
9. `cineVolverSync()`, que esconde los dos botones.

⚠️ **LLAMA A `medCerrarVisor` EXPLÍCITAMENTE Y NO ESPERA AL OBSERVADOR.** Dos motivos medidos: con
el visor ya oculto el `display` ya vale `'none'`, así que escribirlo otra vez **no muta el atributo**
y el observador no dispara; y un invariante de privacidad no puede depender de un
`MutationObserver`.

⚠️ **LA VISTA B SE CIERRA DESPUÉS DE LIBERAR, Y EL ORDEN LO DECIDIÓ UNA MEDICIÓN.**
`vistaCerrarUna` hace lo correcto —muda los cajones y el botón de tamaño antes de destruir el
panel— pero **no suelta** el `datos` de la vista que cierra: cuenta con que esa vista se recolecte
sola. Medido con dos cineloops de **15,9 MB** cada uno: cerrándola **primero**, el descarte liberaba
**15,9 de los 31,8 MB** y la otra mitad se quedaba en el heap después de forzar el recolector dos
veces. Soltando los dos `datos` **antes**, los 31,9 se van completos.

### La memoria, medida

| | heap |
|---|---|
| con los dos cineloops en mano, antes de abrir | 67,7 MB |
| visor abierto con las dos vistas | 60,7 MB |
| **las dos vistas ocultas** | **60,7 MB** |
| tras `cineDescartar()` | **28,8 MB** |
| **lo que cuesta conservar** | **31,9 MB** |

O sea **el peso exacto de los dos archivos**, sin un byte de overhead, y el descarte los libera
completos. **No se sueltan las imágenes decodificadas**, y la decisión está medida: ese costo es el
de los archivos que **ya estaban** en memoria con el visor abierto —el médico que oculta el visor no
agrega nada— y por la puerta del pendrive **no hay de dónde releerlos**, porque `V.datos.loops` son
vistas sobre el `ArrayBuffer` del archivo y la importación no lo guarda. Perder la imagen al volver
sería además perder la **calibración**, porque la escala de un DICOM sale de sus regiones, que viven
en `d`.

⚠️ **EL FIXTURE DE ESA MEDICIÓN NECESITÓ TRES INTENTOS, Y LOS TRES ERRORES SON DENOMINADORES
VACÍOS**: (1) el **mismo** `Uint8Array` repetido 62 veces no pesa 16 MB, pesa 270 KB —el retenido
daba 0,2 MB—; (2) medir la base **antes** de crear los fragmentos los cuenta de los dos lados; y (3)
pasar `frags: fr` comparte la referencia, así que vaciar la variable local **vaciaba el arreglo del
loop** y el costo salía **cero** sobre un visor sin un solo cuadro.

---

## 4 · Los dos accesos a la sesión oculta

`cineVolverSync()` es el **dueño único** de los dos: decide si existen y qué dicen. La llaman
`cineOcultar`, `cineVolver`, `cineDescartar` y `cineStripRender`. Es **idempotente**.
`cineVistasOcultas()` es el predicado: cero si no hay sesión oculta, y si la hay, cuántas vistas
tienen `datos`.

### El botón fijo (`#cine-volver-fijo`)

⚠️ **EL RINCÓN SALE DE UNA MEDICIÓN.** Censado sobre el documento entero, los **únicos** elementos
fijos o pegajosos visibles son la barra de arriba (capa 100, `0,0,1500×53`), el rail de pestañas
(capa 60, `0,53,176×887`) y el toast (capa 999, abajo **al centro**). Preguntando por
`elementFromPoint` a 26 px de cada borde: arriba a la derecha devuelve un botón de la barra, arriba
a la izquierda el icono del encabezado, **abajo a la izquierda el rail** y los dos medios devuelven
contenido de la página. El único rincón libre es **abajo a la derecha**, que devuelve el fondo
(`app-shell`).

⚠️ **Y AHÍ VIVE LA BURBUJA DE CeiboLink** (`#clnk-burbuja`, `right:16 bottom:16`, capa 690). Por eso
`cineVolverSync` **mide su caja** y apila este botón encima cuando existe, en vez de suponer el
rincón libre: medido, el borde inferior pasa de **924 a 870 px** y los dos **no se solapan**.

- **Capa 390**, y no se le mueve la capa a nadie: por debajo del visor (400), de los modales de la
  app (700) y del toast (999). Eso es lo que cumple «no aparece en la vista previa del informe»:
  esa hoja es un overlay `inset:0` que lo cubre.
- **No reserva alto en el cuerpo**, al contrario que la burbuja de CeiboLink: son 44×44 en un rincón
  que la medición mostró vacío, y reservar alto movería la página cada vez que el médico oculta el
  visor. Medido: **debajo no hay ningún control** (`app-shell`, `esControl:false`).
- **`@media print` lo esconde.** El PDF no lo puede traer por construcción —se dibuja con jsPDF, no
  con `window.print()`—.
- A 520 px o menos el rótulo largo se esconde y queda el icono: a 390 px el rótulo completo lo
  empujaría a dos líneas.
- Nombre y rol accesibles: es un `<button>` de verdad y su nombre lo pone `aria-label`, porque en
  pantallas angostas el rótulo de texto no está.

Medido en las **cinco** pestañas (informe, imágenes, guardados, config, referencias): visible,
alcanzable, 44 px de alto, en `1297,880`.

### El botón de la tarjeta «Archivos del estudio» (`#img-visor-slot`)

El renglón del título pasa a ser una fila con un **slot** a la derecha; el slot nace **vacío** en el
marcado y lo llena `cineVolverSync`. El estado del visor cambia sin que la tira se repinte, así que
el botón no puede salir del marcado de la tira; y al revés, la tira se repinta por once caminos, por
eso el pintor llama al sync al final.

⚠️ **LA TIRA EMITE EL RENGLÓN DEL TÍTULO TAMBIÉN SIN ARCHIVOS, Y SÓLO SI HAY SESIÓN OCULTA.** Lo
destapó la medición: `if (!fichas.length) { cont.innerHTML = ''; return; }` devolvía con la tarjeta
**vacía**, así que el slot no existía y el botón no aparecía. Y es un escenario real y no un borde:
por la regla de P9 (1.6) la tira muestra «lo que **no** tiene casilla», así que un estudio de
imágenes importadas del pendrive —que sí la tienen— deja la tira vacía. **Sin sesión oculta la
pantalla queda exactamente como hoy**, la cadena vacía.

---

## 5 · Maximizar desde la barra de arriba (`#cine-hdr-cine-fs`)

Vive **dentro** de `cine-grp-vista`, junto a «➕ Vista» y «Cerrar», y eso se pudo porque
**P13 (1a)** sacó ese grupo de la lista del modo mínimo: medido, los dos se ven con el visor recién
abierto. Con el grupo todavía en esa lista, el botón nuevo habría nacido invisible justo en el estado
en que el visor **siempre** abre.

- **Alterna**, y no son dos botones: el estado lo dice el navegador y lo publica `cineFsActiva`, así
  que dos superficies separadas podrían quedar en desacuerdo con un estado del que ninguna es dueña.
- **Llama a `cineFsToggle`**, la misma función que el botón de la imagen: `requestFullscreen` sobre
  `#cine-ov` con su nombre `webkit` —el que Safari atiende— y **caída a `cineMaxToggle`**, o sea a
  toda la ventana, cuando la API no está o la promesa se rechaza. **No se escribió una segunda copia
  de nada.**
- **Su id termina en `cine-fs`** a propósito: `cineFsSync` recorre `#cine-ov [id$="cine-fs"]` para
  poner el `aria-pressed`, el `title` y el `aria-label`, así que este entra en ese barrido sin una
  segunda lista. Lo único propio es el **rótulo de texto**, que `cineFsSync` escribe **después** del
  barrido, porque aquél llama a `_cineIcoFs`, que vacía el botón.
- **Sin glifo**, y es una decisión medida de esta casa: el comentario de `_cineIcoFs` ya declara que
  el U+26F6 «sale como un rectángulo vacío en varias» fuentes del sistema, y por eso los botones de
  la imagen **dibujan** su icono en SVG. Acá el rótulo es texto y dice lo que hace.

Medido con **clics reales de Playwright y la ventana al frente** (`scripts/_probe_l20_fs.mjs`):
entra (`fullscreenElement` puesto), el rótulo alterna, `aria-pressed` correcto, **no queda zona de
afuera** (`elementFromPoint(3,3)` devuelve `cine-modal`), **medir funciona** (0 → 1 línea, 127,3 mm)
y el **cuadro de calibración se monta DENTRO** del elemento en pantalla completa, con su campo
visible, cerrando con Escape y **sin salir** de la pantalla completa.

### Y cierra un defecto que la medición encontró

⚠️ **ESCAPE SALÍA DE LA PANTALLA COMPLETA Y ADEMÁS OCULTABA EL VISOR.** El navegador consume Escape
para salir, pero el evento llega igual al oyente genérico de accesibilidad —que busca el diálogo
modal visible y le aprieta el botón cuyo texto empareje `/cerrar|✕/`, o sea la ✕ del visor— y cuando
llega, la pantalla completa **ya se apagó**: el oyente de P11, que pregunta por `cine-max`, no lo
cortaba y `cineFsActiva()` ya devolvía falso.

La guarda de ese oyente pasa a cubrir **tres** estados: en pantalla completa pide salir; **recién
salido** (`cineFsRecienSalio()`, ventana de **500 ms**) no hace nada —el navegador ya salió, y lo
único que hay que evitar es que la tecla siga su camino—; y en tamaño grande restaura, que es lo de
siempre.

⚠️ **ES UNA VENTANA DE GRACIA Y NO UNA BANDERA**, porque lo que hay que saber es «esta tecla es la
que acabo de usar para salir», y eso es una pregunta sobre el tiempo. Dos Escape a 500 ms de
distancia son dos gestos, y el segundo cierra el visor como siempre. **Y en un navegador real casi no
actúa**: Chrome y Safari consumen la tecla.

⚠️ **AL OCULTAR SE SALE DE LA PANTALLA COMPLETA, Y HACE FALTA AUNQUE EL PEDIDO NO LO PIDIERA**: la
pantalla completa la tiene `#cine-ov`, así que esconderlo con `display:none` dejaría al navegador
mostrando un elemento invisible a pantalla completa, o sea la página tapada por un rectángulo negro
**sin ninguna forma de salir con el mouse**. Y la clase se saca igual, aunque `cineFsActiva` haya
dicho que no: es defensivo, para el caso en que el navegador ya salió y el oyente no alcanzó a
correr.

⚠️ **EL TAMAÑO GRANDE (`cine-max`) NO SE TOCA**: es un estado que el médico eligió y que sobrevive
al cierre desde MEDIR-1, y «tamaño normal» en el pedido nombra la **pantalla completa**, que es el
tema de esa tarea.

---

## 6 · Los textos del strain de la aurícula (LARS)

Sólo textos: **cero cortes, cero fórmulas, cero cambios en el orden** de los tres pasos, y el aviso
de orden esperado —mínima < pre-contracción < máxima— sigue en pie, medido con el orden invertido
(sale, y nombra la regla) y con el orden bien (no sale), con el cálculo dando los mismos valores.

### El rótulo del paso 3 estaba mal asignado

⚠️ **Y LA FUENTE LO DICE.** Badano 2018 define la fase de reservorio: «Starts at the end of
ventricular diastole (mitral valve closure) and continues until **mitral valve opening**», o sea que
la AI **máxima** coincide con la **apertura** de la mitral. El rótulo «Trazado 3 — apertura mitral»
nombraba el momento del **paso 2**. Hoy dice «Trazado 3 — AI justo antes de contraerse».

### Cada paso dice qué cuadro buscar y cómo

`_LARS_PASOS` gana el campo **`cuando`** —el momento del ciclo en palabras simples— y el panel
imprime **dos renglones**: el primero dice qué cuadro buscar y el segundo cómo hacerlo («buscá ese
cuadro con la barra o con las flechas ← →, trazá el contorno de la AI de nuevo y apretá “Confirmar
…”»).

⚠️ **EL MOMENTO TIENE UN SOLO DUEÑO, Y ES ESE CAMPO.** El lote 14 había sacado el campo `guia` del
panel justo para que no hubiera dos redacciones. Esta tarea necesita el texto **en el panel** —es la
orden del paso, no una nota de método— así que el momento vuelve a vivir ahí y las tres notas del
globo lo **leen** de él:

    _LARS_PASOS.forEach(P => { if (P.cuando) _LARS_NOTAS.push(P.rot + ': ' + P.cuando); });

Esa línea va **después** de `_LARS_PASOS` porque ese `const` se declara después de `_LARS_NOTAS`: un
`const` en su zona muerta **lanza**, y envuelto en un `catch` dejaría el globo sin las tres frases en
silencio.

⚠️ **Y LA REFERENCIA DEL ECG SE DECLARA «CRITERIO DE LA APLICACIÓN» DONDE LA FUENTE NO LA ESCRIBE.**
Badano 2018 nombra la onda **R** para el fin de la diástole y la onda **P** para el inicio de la
contracción auricular. Para la AI máxima **no nombra ninguna onda** —nombra la apertura de la mitral
y el final de la sístole ventricular—, así que la orientación por el final de la **onda T** va
rotulada como criterio de esta aplicación.

**El panel no nombra ninguna guía ni folio** —medido, cero hits—; la cita con su autor y su año vive
en el globo ⓘ, y el folio en `docs/fuentes/FUENTES.md`.

⚠️ **DOS NOTAS DEL GLOBO TRAEN FOLIO DESDE ANTES DE ESTA TANDA** —las del valor normal del
reservorio y del corte de 18 %, del lote post-PR13— y eso choca con la regla fija de esta casa.
**No se tocaron**: son textos clínicos fuera del alcance de esta orden. Declarado en
`docs/PENDIENTES.md` → **L20-d**.

---

## 7 · Lo que el arnés tuvo que cambiar

`resetVisor()` del runner pasa de `cineCerrar()` a **`cineDescartar()`**. Desde este lote
`cineCerrar` conserva todo, que es el pedido; en la batería, que corre los casos en **una** página,
dejaría al caso siguiente con el visor del anterior vivo en segundo plano, sus medidas en el cajón y
el botón «Visor abierto» en pantalla. Lleva guarda y respaldo: contra un árbol anterior
`cineDescartar` no existe y se cae a `cineCerrar`, que allá hacía exactamente esto.

---

## 8 · Las sondas

| archivo | qué mide |
|---|---|
| `scripts/_probe_l20_t0.mjs` | el pre-chequeo: qué se destruye hoy al cerrar, dónde vive el botón de pantalla completa y qué hay fijo en cada rincón |
| `scripts/_probe_l20_t123.mjs` | ocultar, volver, el toque afuera en sus cuatro variantes y el mecanismo de la pantalla completa |
| `scripts/_probe_l20_t2b.mjs` | el botón de la tarjeta, el botón fijo en las cinco pestañas, la burbuja de CeiboLink y **la memoria** |
| `scripts/_probe_l20_fs.mjs` | la pantalla completa **real**, con clics de Playwright y la ventana al frente |
| `scripts/_probe_l20_t4.mjs` | los textos del LARS y el aviso de orden |
| `scripts/_mut_l20.py` | el barrido de mutaciones, con `--anclas` |

⚠️ **`offsetParent` ES `null` EN UN `position:fixed`**, y eso dio un denominador vacío en el
pre-chequeo: el overlay del visor medía «invisible» **siempre**. Las sondas preguntan por el
`display` computado y por la caja.

⚠️ **«+ Vista» ABRE EL SELECTOR DE CINELOOP**, que es una capa `data-cine-capa` con `inset:0` y capa
por encima de 400, y sin un estudio guardado que listar **se queda abierta** — y entonces
`_cineCapaEncima()` devuelve `true`, la guarda del toque afuera cede el paso y la medición dice «no
oculta» sobre un mecanismo sano. Las sondas y los casos montan la segunda vista por el camino que
esta batería ya usa: `_vNueva` + `_vMontarPanel` + `_vCablear` + `_vActivarMedicion`.

⚠️ **EL OVERLAY DE LOGIN CUENTA COMO «CAPA ENCIMA»**: es `position:fixed` con `inset:0` y una capa
enorme, así que sin esconderlo primero el toque afuera no dispara.
