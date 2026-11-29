# Fichas de los casos TC-1089 a TC-1092 — lote 15 (2026-11-29)

Un caso por tarea. Los cuatro **caen 0/4 contra el sello anterior** (`v20261128-1550`, md5
`c4b55dec`, commit `0bdd9d8`), con el mismo archivo de casos y sólo el `index.html` distinto.

---

## TC-1089 — la Fallot reparada se despierta sólo con sus campos propios

**Qué fija.** Ocho bloques con sus controles positivos y negativos:

| bloque | qué afirma |
|---|---|
| (A1) | **denominador**: con la Vmax pulmonar en 1 m/s el gradiente calculado existe y vale 4 |
| (A2)(A3) | y aun así la sección **no** se despierta, ni aparece una sección de Evidencia de Fallot |
| (B1) | con el gradiente pulmonar escrito **a mano** tampoco |
| (C1) | con la **IP moderada** de Válvulas tampoco |
| (D1)(D2) | **denominador**: el espejo del Ø TSVD sí recibe el dato, y la sección no se despierta |
| (E1) | la **caída de la capacidad de ejercicio** sí la despierta |
| (F1)(F2)(F3) | los **controles positivos**: la CIV residual la despierta con sus dos secciones, y el gradiente del TSVD propio también |
| (G1)(G2)(G3) | 1.2: con el propio vacío el texto usa el calculado (36 mmHg); con el propio cargado manda el propio (70) y el aviso de discrepancia sigue |
| (H1)…(H4) | 1.3: la fila lleva su clase, se apila en columna, el valor va a la izquierda y el rótulo queda arriba del texto |

**Cómo cae contra la base.** Por **condiciones reales** y no por denominador: `concl=OBJETO` con
sólo la Vmax pulmonar, `secs=2`, el gradiente a mano también, y (E1) en falso.

⚠️ **(H4) LLEVA SU PROPIO DENOMINADOR**: con la sección de C. Congénitas cerrada el rótulo y el
valor miden 0 de alto, y ahí la condición **lo dice** en vez de pasar sobre nada. La geometría de
verdad la mide `scripts/_probe_l15_t1.mjs` con la sección desplegada.

---

## TC-1090 — el botón visible, el modo «solo video» y la franja

| bloque | qué afirma |
|---|---|
| (A1)…(A5) | el botón conserva su `<span>`, su icono se **dibuja** en SVG, lleva su clase de color propio, su fondo no es transparente y el glifo contrasta 4,5:1 o más |
| (B1)(B2)(B3) | el botón del modo existe, va **debajo** del de pantalla completa y tiene icono y descripción |
| (C0) | **denominador**: hay una medición, una calibración y el cuadro 5 |
| (C1)…(C9) | la capa es negra, el video no se deforma, quedan **cuatro** botones y **uno** solo deslizador, el contador se lee, el canvas de medición está escondido, no hay capturar ni columna, y la capa no agrega un control con id |
| (D1)(D2)(D3) | salir cierra la capa, el envoltorio vuelve a su lugar y lo medido, lo calibrado, el cuadro y la columna **no cambian** |
| (E1)…(E4) | la franja no es absoluta, no se superpone a la imagen, el contador contrasta 4,5:1 o más y en tamaño Normal conserva su color de siempre |
| (F1)(F2) | sin la API cae al tamaño grande y **no** dice que está en pantalla completa |

**Cómo cae contra la base.** Por su **denominador declarado**: ese árbol no tiene `cineSoloEntrar`
ni `_cineIcoFs`.

⚠️ **(E1) y (E2) SE MIDEN PONIENDO LA CLASE `cine-fs` A MANO**, no con pantalla completa real: la
clase es la que las reglas miran, y pedir la pantalla completa de verdad desde el suite no se
puede (ver `L15-g`).

---

## TC-1091 — las capas del visor se montan dentro del elemento en pantalla completa

| bloque | qué afirma |
|---|---|
| (A1) | sin pantalla completa el destino es el **body**, que es lo de hoy |
| (A2)(A3) | **denominador**: el navegador declara el visor en pantalla completa, y el destino pasa a ser ese elemento |
| (B1)(B2) | el cuadro «Escala de la imagen» se monta **dentro**, con su campo en 12.5 y enfocado |
| (B3) | y la guarda de Escape lo reconoce como capa encima |
| (C1)(C2) | al **salir** vuelve al body sin quedar huérfano y sin perder lo tipeado |
| (D1)(D2) | al **volver a entrar** se muda, con el foco repuesto y el valor intacto |
| (E) ×5 | el globo ⓘ, el aviso propio, la calibración de velocidad, el selector de cineloop y la pregunta propia montan dentro |
| (E0) | y **ninguna** capa abierta queda fuera del subárbol |
| (F1) | ningún campo de estas capas lleva id |

**Cómo cae contra la base.** Por su **denominador declarado**: no hay `_cineCapaMontar`.

⚠️ **ESTE CASO SUSTITUYE `confirm` Y `prompt` Y DESARMA EL PUENTE DEL ARNÉS.** `avisoProp`,
`pedirProp` y `preguntaProp` están envueltas por el puente del runner, que les pasa el texto al
nativo: sin sustituirlos, `preguntaProp` abre un **confirm nativo que bloquea la página para
siempre**, y con el puente armado esas dos capas **no montan nada** y no habría qué medir. Las dos
cosas las pagó esta tanda, la primera con una corrida colgada.

⚠️ **Y LA PANTALLA COMPLETA SE SIMULA SUSTITUYENDO `document.fullscreenElement`**, que es
exactamente lo que el dueño único lee. La de verdad la mide `scripts/_probe_l15_t3.mjs`, con
`bringToFront`, clics reales y **píxeles**.

⚠️ **CIERRA SUS CINCO CAPAS CON EL CERRADOR DE CADA UNA ANTES DE BARRER, y la primera versión no lo
hacía.** Las arrancaba del DOM con `node.remove()`, y **dos de ellas** —el globo del panel de
medición y el aviso propio— registran su Escape en fase de **captura** con
`stopImmediatePropagation`, oyente que retira **su cerrador** y no el nodo: con el nodo arrancado
quedaba vivo y se comía el **primer** Escape de todo lo que corriera después. Medido por bisección:
**TC-1092 (F1) pasa 1/1 corrido solo, pasa con TC-1089 y con TC-1090 delante, y sale rojo con este
caso delante.** Es la regla que esta casa ya tiene escrita para el panel de Evidencia.

---

## TC-1092 — el cuadradito de orientación y su cajón

⚠️ **(A1) SIEMBRA UN RESULTADO DE LA DIASTÓLICA ANTES DE LIMPIAR, y ése es su denominador.**
`_diastResult` sobrevive a los barridos de `limpiarCampos`, así que sin sembrarlo la escena arranca
en `null` y la condición pasa **por suerte**: lo destapó la mutación 42, que quita la línea que lo
pone en `null` y **sobrevivía**. Hoy se siembra con la clave `g2` y su `algoritmo` y `ritmo`, se
declara en **(DENOM A)**, y la mutación muere.

| bloque | qué afirma |
|---|---|
| (A0)(A1)(A2) | el botón existe en el marcado, con el formulario vacío no hay filas y no se muestra |
| (B1)(B2) | con una IM moderada aparece **una** fila y el botón se muestra |
| (B3) | **sin mover un solo elemento**: las cajas de Frases, Evidencia, Cuadros y el textarea son idénticas |
| (B4)(B5)(B6)(B7) | centrado justo debajo de Evidencia, 12 px sin texto, área táctil de 26, y dice cuántas filas |
| (C1)…(C6) | la **IP leve** no activa nada; la diastólica «incompleto» y «normal» tampoco y el grado II sí; un SGL normal no y uno anormal sí |
| (D0) | **denominador**: con varios hallazgos hay seis filas o más |
| (D1)…(D11) | el cajón abre, es `dialog` y **no** modal, cuatro columnas, los cuatro encabezados, los dos grupos, una pastilla y un ⓘ por fila registrado en `VINFO`, el pie fijo, **cero** palabras de conducta, **cero** nombres de guía y cero controles con id |
| (E1) | abrirlo no agrega ni quita un campo del formulario |
| (E2) | con el cajón abierto el informe sigue recibiendo lo tipeado |
| (E3)(E4) | el ⓘ abre, cita autor, revista y año, y dice que no es recomendación terapéutica |
| (F1)(F2)(F3) | cierra con Escape, con la X y tocando afuera |
| (G1)(G2)(G3) | «Nuevo estudio» lo deja en cero filas y oculto, su pintor está en `ESPEJOS_VIVOS` y la masa del VI tiene su dueño único |

**Cómo cae contra la base.** Por su **denominador declarado**: no hay `oriFilas` ni `oriAbrir`.
