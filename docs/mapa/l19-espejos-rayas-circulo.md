# Lote 19 — el resultado en cada vista, las rayas dentro del contorno, el color del círculo y el texto cortado

Mapa de la tanda **L19** (2026-11-30), sello **`v20261130-0128`**. Cinco tareas; la **4** es sólo
lectura y reporte, y su único cambio es un **texto**.

Lo que esta tanda **no** toca: ningún corte clínico, ningún umbral, ninguna fórmula de severidad,
y **ningún cálculo de volumen** —ni el del Simpson ni el de la aurícula—. Cero `<input>`,
`<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas
del Excel quietas **por construcción**.

---

## 1 · El resultado compartido, en el panel de cada vista visible

### La causa, que es estructural

`cine-simp-uni` (la tabla del Simpson), `cine-biplano` (el cruce A × B) y `cine-aiv-uni` (la tabla
del volumen de la AI) son **nodos únicos con id fijo**, y `_vSlotSync` los **MUEVE** a la ranura
`cine-der-slot` de **una** vista. Con dos vistas abiertas eso tiene una consecuencia inevitable: el
resultado existe en **una** columna y en la otra **no**.

**Medido antes de tocar nada** (`scripts/_probe_l19_t0.mjs`), con la A4C en una vista y la A2C en
la otra:

| | antes | después |
|---|---|---|
| paneles de resultado en la columna de la A | 3 | 3 (el canónico) |
| paneles de resultado en la columna de la B | **0** | **2** (su espejo) |
| con la columna escondida: nodos de resultado visibles | **0** | **2**, al nivel del modal |

Y el panel de la B decía «El resultado está junto a la tabla, en el panel de medidas» con la tabla
en la columna de **la otra**, que es el «el panel dice que está en la columna pero no hay columna a
la vista» textual.

### Por qué no se reemiten por vista

Fue el primer intento y **duplica sus ids**. De los nueve botones de esos dos paneles, **siete** los
miden los casos (`cine-simp-conf-u`, `-reset-u`, `-limpiar-u`, `-bib-u`, `-pdf-u`, `-integ-u` y
`cine-biplano-integ`), y `getElementById` devolvería el primero con el segundo dibujándose sin
responder a un clic. Es el defecto que la barra de la vista B ya pagó una vez y que el comentario de
`_vSlotSync` declara desde el lote 17.

### El espejo

- **`_medResEspejos(id)`** — dueño único. El nodo canónico **se queda donde está**, con sus ids, su
  contenido y su mudanza, así que nada de lo que ya existía se mueve. Cada **otra** columna que
  renderiza recibe un **clon del DOM ya pintado** con los ids **sacados**. El contenido no puede
  divergir porque **no se arma dos veces**.
- **`_medResEspejoPoner`** — pone un espejo en un contenedor: copia la clase, el `style` y el
  contenido clonado. Dentro de una columna lleva `cine-simp-enpanel` (la clase que le saca el tope
  de 780 px y el centrado); al nivel del modal **no**, porque ahí el tope y el centrado son los que
  corresponden.
- **`_medResSync()`** — los tres paneles en un solo lugar: con la lista repartida, el próximo panel
  de resultado que se agregue vuelve a quedarse en una sola columna.
- **Los ids del espejo**: `<pfx>cine-simp-uni-esp`, `<pfx>cine-biplano-esp`, `<pfx>cine-aiv-uni-esp`
  y, para el respaldo del modal, `cine-simp-uni-espm` y sus dos hermanos. **Ninguno de los nueve cae
  en ninguno de los 35 barridos destructivos por sufijo o prefijo de id del archivo**, verificado uno
  por uno: ninguno termina en `-aviso`, `-badge`, `-arrow`, `-ref-fuente` ni en ninguno de los
  veintidós sufijos `cine-*`, y ninguno arranca con los nueve prefijos que `limpiarCampos` barre.

⚠️ **LO QUE DECIDE ES SI LA COLUMNA RENDERIZA, Y NO EL PANEL DE LA VISTA.** La ranura vive **dentro**
de la columna (`<pfx>cine-col`, clase `.cine-col-der`) y la clase `cine-sinpanel` esconde **las
columnas** dejando los paneles a la vista — así que preguntar por el panel, como hace `_vVisible`,
diría que sí sobre una columna escondida. `offsetParent` es null justo cuando el elemento no se
renderiza.

⚠️ **SIN NINGUNA COLUMNA A LA VISTA EL ESPEJO CAE AL NIVEL DEL MODAL**, antes de `cine-pie`, que es
donde estos tres nodos nacieron y donde `cine-calc` también cae en ventanas angostas. En pantalla
completa con la columna escondida el resultado quedaría invisible, y son **números medidos**:
esconderlos sería perderlos, que es el argumento que **P11 (1.2)** ya dejó escrito para el bloque
de calculados.

### Los nueve botones pasan a `data-*` delegado

Un botón sin id no se puede cablear por id, así que el cableado de los nueve pasó a un **oyente
delegado**. La clave **es el id del botón** —`data-simpu="cine-simp-reset-u"`— para no inventar un
segundo juego de nombres del mismo botón; el del cruce A × B va por `data-bipinteg`, y su manejador
salió a **`_vBiplanoIntegrar()`**.

Es el mismo recurso que el selector de ventana (`data-simpuni-vista`) y la barra de dos pasos
(`data-simp-listo`) ya usaban, y por el mismo motivo: estos paneles se repintan **enteros** en cada
gesto, así que un manejador por nodo se va con el nodo viejo. `_simpUniCablear` se conserva —la llama
`_simpUniPintar` y es donde esto se declara— y su cuerpo es hoy su lápida.

### Los tres pintores van envueltos

`_simpUniPintar`, `_vBiplanoPintar` y `_aivUniPintar` delegan en `…Pintar0` y sincronizan su espejo
en un `finally`. ⚠️ **ES POR LOS `return` TEMPRANOS**: entre los tres hay cinco salidas y las que
**esconden** el panel son justo las que tienen que **borrar** el espejo. Con una llamada por rama,
la que se olvide deja una copia vieja dibujada en la otra columna.

`_vSlotSync` llama a `_medResSync()` al final: esa función es la que decide en **qué** columna vive
cada nodo, y de eso depende en cuál va el espejo. Colgarlo de ahí alcanza a sus **siete** llamadores
—el cambio de tamaño, el de pantalla completa, el cierre de una vista, el `resize` y los dos render—
sin tener que acordarse en cada uno. ⚠️ **No hay círculo**: `_medResSync` sólo **clona** nodos ya
pintados; no llama a ningún pintor. `cinePanelToggle` lo llama también, porque esconder la columna es
justo el gesto que dejaba el resultado invisible.

### Los dos textos que decían dónde está el resultado

| dónde | antes | ahora |
|---|---|---|
| `_aivPanel` | «El resultado está en la columna» | «El resultado está más abajo, en este mismo panel» |
| `_simpUniTexto` | «junto a la tabla, en el panel de medidas» | «más abajo, en este mismo panel, junto a la tabla» |

Los dos eran **falsos** en la vista que no tenía el nodo. Con el espejo, «en este mismo panel» es
cierto en **todas** las disposiciones.

**Lo que se conserva, medido**: la fila parcial en cursiva, el aviso de «la MISMA imagen», el
indexado por superficie corporal y los nueve botones.

---

## 2 · Las rayas de los discos, recortadas al contorno

### La causa

El pintor dibujaba la cuerda de cada disco **centrada en el eje**, de `-d/2` a `+d/2`. Eso vale
**sólo si el contorno es simétrico respecto del eje**: el centro real de la cuerda está en
`(lo + hi) / 2` y no en cero, así que con un contorno asimétrico la raya queda corrida esa misma
cantidad y **sobresale por un lado**.

Medido con tres contornos y la **misma** función, contando los extremos que caen fuera del polígono:

| contorno | geometría vieja | geometría nueva |
|---|---|---|
| triángulo simétrico | **0 de 40** | 0 de 40 |
| asimétrico | **19 de 40**, hasta 49 px | **0 de 40** |
| cóncavo | **24 de 40**, hasta 52,9 px | **0 de 40** |

⚠️ **EL TRIÁNGULO SIMÉTRICO ES LA RAZÓN POR LA QUE NADIE LO VIO**: ahí las dos geometrías coinciden,
y los fixtures de esta batería son triángulos simétricos.

### El arreglo

- **`_simpDiamTramos(pts, eje, n)`** publica los **dos cruces** de cada disco —`{u, lo, hi, d}`— y no
  sólo su resta.
- **`_simpDiametros`** delega en él (`.map(t => t.d)`), así que la medida y el dibujo salen de la
  **misma** cuenta de cruces. Con la geometría escrita dos veces, el día que el criterio de los
  cruces cambie la raya mostraría un disco que el volumen no usó.
- **`_simpRayas(cx, tr, esc)`** es el **dueño único del dibujo**, compartido por los dos pintores.
  Hasta hoy el bucle estaba **copiado** en los dos, que es exactamente lo que el médico sospechó: «en
  Simpson pasaba lo mismo y no sé si se corrigió».

⚠️ **NINGÚN CÁLCULO SE MOVIÓ, Y ESTÁ MEDIDO**: la mayor diferencia entre el diámetro que
`_simpDiametros` devuelve y `hi − lo` es **CERO** en los tres contornos.
⚠️ **Y NO HAY MIGRACIÓN**: los tramos **no se guardan** en el trazado; `_simpRayas` los recalcula de
`tr.pts` y `tr.eje`, así que un estudio guardado antes de este lote se dibuja bien sin tocar nada en
disco.

---

## 3 · El círculo: el color y el toque

### La causa, que son dos síntomas de una sola cosa

`medCircTocar` repintaba el cajón Doppler y el 2D —`_dopRender` y `_d2Render`— y **no** la tabla del
volumen de la AI, que es la **tercera** superficie que dibuja un círculo desde el lote 17.

Medido: tocando el círculo rojo del biplano de la AI, `ai_vol` pasa de vacío a **188.5**, el aviso
verde sale, `_medCircEstado` recalculado dice `ok:true` — y el relleno del círculo sigue en
`rgb(240,84,84)` con su `aria-pressed` en **`false`**.

Y de ahí sale el segundo síntoma, que es el peor: **viendo rojo, el médico vuelve a tocar**. El
segundo toque recalcula, encuentra el valor ya cargado y toma la rama de verde —«se borró del
informe»— dejando el campo **vacío**. Medido: es exactamente lo que pasó.

### El arreglo, en dos capas

1. **`_medCircRefrescar()`** — dueño único de «qué superficies dibujan un círculo»: `_dopRender`,
   `_d2Render` y `_aivUniPintar`, cada una en su propio `try`. Con la lista repartida, la próxima
   tabla que lleve un círculo vuelve a quedarse sin refresco. Lo llaman **`medCircTocar`**, el
   oyente de edición del campo y **`_cineAbrir`**.
2. **`medCircTocar(campo, pintado)`** — `pintado` es el estado con el que el botón **se dibujó** (su
   `aria-pressed`, el mismo lugar del que sale el color) y `e.ok` el que se recalcula al tocarlo.
   Normalmente coinciden; cuando no, el dibujo quedó viejo y el médico está tocando una cosa creyendo
   que es la otra. Ante un desacuerdo **se le cree al médico**: no se borra nada, se repinta y se
   dice que el valor ya está. **Falla hacia no borrar**: sin `pintado` la guarda no se dispara y la
   conducta es la de siempre.

**El refresco al editar el campo en la app**: un oyente delegado de `input` en el documento, en
burbuja y sin cancelar nada. Los ids que vigila se **derivan de los tres mapas** que `_medAppCampo`
consulta —`_D2_BANDA_DE`, `_DOP_BANDA_DE` y `_AIV_APP_DE`— y no de una cuarta lista, y se arman una
sola vez: ese oyente corre en **cada tecla de la aplicación entera**. Se rebota 200 ms, el mismo
recurso que `ESPEJOS_VIVOS` usa para su barrido, y no hace nada con el visor cerrado.

### Qué hace hoy tocar un círculo VERDE, que no se cambió

Lo **saca** del informe: vacía el campo y avisa «se borró del informe. El número queda acá, en la
tabla del visor». No pregunta —es el gesto que el médico describió— y se deshace tocando otra vez.
Eso **no se tocó**, y lo fija TC-1104 (E1) y (E2) como control.

**Los 26 círculos más el del biplano de la AI y el botón de integrar la FEVI biplana** salen todos de
los mismos tres dueños —`_medCircHTML`, `_medCircEstado` y `medCircTocar`— y de las tres superficies
que `_medCircRefrescar` nombra, así que el arreglo los alcanza a todos por construcción. El
inventario fila por fila está en `docs/RELEVAMIENTO_VISOR_APP.md`.

---

## 4 · La fórmula del biplano contra la guía — leído, no cambiado

Lang y cols., *J Am Soc Echocardiogr* 2015;28:1-39. **Regla de folio: `folio = hoja`**, comprobada en
el pie o la cabecera **impresos** de las hojas 1, 2, 10, 11, 20, 21, 30, 31 y 53.

| cámara | qué dice la guía | qué hace el código | ¿coincide? |
|---|---|---|---|
| **ventrículo izquierdo** | hoja 5 / folio 5: «The use of the **longer** LV length between the apical two- and four-chamber views is recommended» | `Math.max(c1.Lcm, c2.Lcm)` en `_simpCalcular` | **SÍ** |
| **aurícula izquierda** | hoja 27 / folio 27, Tabla 11: «LA length L is defined as the **shortest** of the two long axes measured in the apical two- and four-chamber views» | `Math.max(a.t.Lcm, b.t.Lcm)` en `_aivVolBi` | **NO** |

La **fórmula** sí coincide en las dos: la guía escribe el sumatorio de discos como
`π/4 (h) Σ(D1)(D2)` y el código hace `Math.PI/4 * Σ(a_i·b_i) * (Lcm/20)`, con `h = L/20`.

**El cálculo NO se tocó**: cambiarlo mueve un volumen que el informe firmado publica, y eso lo decide
el médico. Lo que **sí** cambió es un **texto**: la frase del globo ⓘ que publicaba la regla del eje
de la aurícula vivía dentro de un bloque que cierra con «Fuente: Lang y cols. 2015», o sea le
atribuía a la guía una regla que la guía no escribe. Hoy dice **«Criterio de la aplicación: con las
dos ventanas, el eje largo que se usa es el más largo de los dos.»**, sin nombrar guía ni autor, que
es la regla fija de esta casa para todo criterio sin respaldo. ⚠️ **Y no dice que las dos cosas no
coincidan**: eso lo prohíbe la regla del 2026-11-04.

### Por qué los dos números que llamaron la atención son posibles

- **Simpson, biplano igual al A2C (99.0).** El monoplanar de cada ventana usa **su propio** eje y el
  biplano el **más largo**. Con `L_A2C > L_A4C`, el monoplanar del A2C ya usa ese eje, y
  `Σ(a·b) ≤ √(Σa²·Σb²)` deja el biplano **entre** los dos monoplanares escalados al mismo eje: que
  redondeado a un decimal caiga en el mismo 99,0 es una coincidencia de redondeo, no un error.
- **Volumen AI, biplano mayor que los dos (66.2 > 65.4 > 64.3).** Pasa cuando una ventana tiene los
  **diámetros mayores** y el **eje más corto**: su monoplanar sale chico por el eje, y el término
  cruzado `Σ(a·b)` sale grande por los diámetros. Reproducido con insumos sembrados: A4C **29,7**,
  A2C **29,1** y biplano **30,3** con el eje más largo (y 28,6 con el más corto). TC-1105 (A2) lo
  fija.

---

## 5 · El texto cortado de las filas «(orientativo)»

### La causa, cuantificada

La columna del valor de la tabla de medidas es el **20 %** de una tabla de 340 px —68 px— con
`table-layout:fixed`, y la celda lleva `white-space:nowrap` para que un número no se parta en dos
líneas. La fila «Severidad IAo» publica un **texto** —«Moderada (orientativo)»— que a 17 px mide
**188 px**: medido, celda de **63 px** con un contenido de **193**, o sea el **65 % del texto
cortado** y sin una sola señal de que faltaba.

⚠️ **Y A 17 px NINGUNA DE SUS DOS PALABRAS ENTRA SOLA EN 68 px**, así que dejarlo envolver ahí
partiría «(orientativo)» por la mitad: eso no es «bajar de línea», es perder el texto de otra forma.

### El arreglo

Un valor que **no es un número** toma las **dos celdas de la derecha** —el 54 %, 183 px— en letra de
12 px, con el texto envolviendo y la etiqueta de la celda de acciones a su derecha, en la misma
celda. El número y su unidad **no cambian en una sola propiedad**: tres celdas, `nowrap` y 17 px.

Lo que decide es **si el valor son sólo dígitos, coma, punto, signo y espacio** —no una lista de
filas, que dejaría afuera la próxima—. Medido después: celda de **170 px**, `scrollWidth` 170, cero
recorte; y con la columna angosta a 240 px, el texto sigue entero.

⚠️ **LA FILA EQUIVALENTE DE LA INSUFICIENCIA MITRAL NO EXISTE, y es una medición**: censadas las
filas de los dos cajones, la **única** con un valor de texto en toda la aplicación es «Severidad
IAo». La mitral publica mediciones —Vmax IM, Grad Máx IM, VTI IM, Vmax aliasing, Radio PISA y Vena
contracta— y **ninguna severidad**.

---

## Lo que el barrido y la banda destaparon

### Tres huecos de cobertura, cerrados con condiciones nuevas y sin aflojar una mutación

1. **La condición que medía el texto del panel del Simpson corría DESPUÉS de que (A5) descartara un
   par**, así que la rama de ese texto **no se dibujaba** y la condición pasaba **sobre nada** — una
   mutación que devolvía la frase vieja sobrevivía sobre un texto que no estaba. Hoy el texto se
   captura arriba, con el par todavía completo, y se afirma con su denominador.
2. **Nada medía lo que `_simpRayas` DIBUJA.** Todo salía de `_simpDiamTramos` y de una
   reimplementación de la geometría dentro del caso, así que una mutación **dentro** del dibujante
   —que dibuja de `-|hi|` a `+|hi|`, simétrica y con el largo mal— pasaba en verde. Hoy se
   **interceptan sus llamadas al canvas** con un contexto falso y se miden las coordenadas que pide,
   con su denominador y el largo de cada raya.
3. **La condición del toque sobre un rojo pintado llamaba a `medCircTocar` a mano**, así que la
   mutación que le saca al **oyente** el estado pintado pasaba en verde. Hoy se **toca el botón**,
   que es el camino del médico.

### Un hueco de limpieza preexistente en TC-1023

La banda destapó que **TC-1023 destruía los tres paneles de resultado**: cierra la vista de la
izquierda, rearma la vista A con el prefijo vacío y, antes del `removeChild`, rescata al nivel del
modal **tres** nodos de la columna —`d2-cajon`, `cine-dop-slot`, `cine-calc`— y no los tres de
resultado, que viven ahí **desde el lote 17**. El overlay se construye una sola vez, así que no
vuelven. Medido: **TC-1099, TC-1100 y TC-1101 fallan igual en ese lote contra `f25d816`**, o sea
**preexistente**. La lista pasa de tres a seis ids. Declarado en **L19-j**.

### Y dos fugas de mis propias escenas

- **`__t.anchoDesktop()` sobrevive al caso**: pone `flex-direction:row` y `display:flex` con
  `!important` sobre `#cine-paneles` y sus hijos, así que los casos siguientes reciben los dos
  paneles a media pantalla —o sea un canvas más angosto, y otras coordenadas de lo trazado—. Se
  deshace en el `finally` del caso que lo usa, y los tres preámbulos lo limpian por si acaso.
- **El prefijo de la vista A se LEE y no se supone**: con `g('cine-medir')` pelado, un caso que corre
  después de uno que cerró la vista de la izquierda apunta a un panel que no existe.

---

## Dónde está cada cosa

| qué | dónde |
|---|---|
| el dueño de los espejos | `_medResEspejos`, `_medResEspejoPoner`, `_medResSync`, pegados a `_vSlotSync` |
| el oyente de los nueve botones | junto al del selector de ventana, por `data-simpu` y `data-bipinteg` |
| los dos cruces de cada disco | `_simpDiamTramos`; `_simpDiametros` delega |
| el dibujo de las rayas | `_simpRayas`, dueño único de los dos pintores |
| el refrescador del círculo | `_medCircRefrescar`, y `_medCircCampoApp` para el oyente de edición |
| la guarda del toque sobre un rojo pintado | `medCircTocar(campo, pintado)` |
| el valor de texto de una fila | el ayudante `_esNum` dentro del armador de la tabla de medidas |
| la nota del eje de la AI | `_AIV_NOTAS` |
| los folios de Lang 2015 | `docs/fuentes/FUENTES.md` → «El lote 19» |
| los casos | `docs/mapa/tests-fichas-1102.md` |
| los pasos de prueba en el sitio | `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` → **L19-1** a **L19-5** |
| lo declarado | `docs/PENDIENTES.md` → **L19-a** a **L19-h** |

---

## ⚠️ El lote 22 REEMPLAZÓ el espejo por vista de este lote

`docs/mapa/l22-simpson-lean-circulos.md`. El espejo (`_medResEspejoPoner`) **se retiró**: clonaba
el panel entero en cada columna, así que cada copia traía la tabla completa —con dos vistas, la
tabla dos veces y el valor del biplano cuatro—. Hoy los tres paneles de resultado se quedan **en el
medio**, al nivel del modal, y cada columna recibe una **fila propia** con la medición de **su**
vista, que no es un clon de nada. Las tres mudanzas a `cine-der-slot` de `_vSlotSync` salieron con
él.
