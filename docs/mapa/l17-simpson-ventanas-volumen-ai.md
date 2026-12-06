# Mapa — LOTE 17: las ventanas del Simpson, su panel, y el volumen de la aurícula izquierda

Lote **17** (2026-11-29). Línea base **`c7a87a2`** (cierre del lote 16). Sello
**`v20261129-1248`**, md5 **`2224da23`**, **199.814** líneas.

Armado por **nombre de función y de constante**, no por número de línea: la línea cambia en cada
edición, el nombre no.

---

## 0 · Los dos defectos del Simpson, reproducidos antes de tocar una línea

Las dos sondas de la TAREA 0 están en `scripts/_probe_l17_t0.mjs` (con
`_probe_l17_t0b.mjs` y `_probe_l17_t0c.mjs`), cada una con su cuerpo en un archivo aparte.

### S1(a) — el contorno de una ventana se dibujaba sobre la imagen de la otra

| | medido |
|---|---|
| par del A4C hecho, en su cineloop | tinta **5134** px |
| el mismo, tras `cineLoop(1)` | tinta **5134** px — *idéntica*, dibujando `imagen: A4C-fix` |
| hoy | **0** px, con el denominador puesto (5134 y 4970 en su propia imagen) |

**Dos causas, y las dos hacían falta:**

1. `medCambioDeImagen` pone **`_simp.ocultar = false`** a propósito —viene de `25ca50d`
   (2026-09-20), «la sesión sobrevive al cambio de imagen», sin lo cual el biplano entre dos
   cineloops era inalcanzable—.
2. **El trazado del Simpson no guardaba `loop` ni `cuadro`.** Medido: los cuatro decían
   «SIN CUADRO». Así que no había **nada por lo que filtrar el dibujo**: aunque `_medTrazoAqui`
   existiera, su propia regla de fallar hacia dibujar lo habría mostrado igual.

El dibujo de lo confirmado nació en **`26b52c8`** (P13 TAREA 1, 2026-11-22), que es donde entró
`_trConf`. **Los dos commits son anteriores al lote 16**, verificado con `git merge-base`.

### S1(b) — el estado compartido que se pisa es `fase`

`fase`, `pendiente` y `vista` son de la **sesión**, no de la ranura. `medSimpsonElegirVista` **sí**
recalculaba la fase al mover el puntero; **`medSimpsonUniVentana` —el botón que el médico de
verdad usa— y `_simpEnDestino` no.** Reproducido en limpio:

| paso | medido |
|---|---|
| 1 · el A2C completo en la ranura 0 | VFD 211,6 · VFS 103,1 · **FEVI 51,3** |
| 2 · se declara el A4C y se traza su diástole | `fase` queda en `'s'` |
| 3 · el médico vuelve a mirar el A2C | `vista = 0` y **`fase` sigue en `'s'`** |
| 4 · traza la sístole del A4C creyendo que sigue ahí | aterriza en **`pares[0].s`** |
| resultado | la sístole del A2C (diámetro 6,141) la **pisa** una del A4C (5,886): el A2C pasa a **FEVI 55,6** y el A4C queda **parcial para siempre** |

Nació en **`b773def`** (2026-09-22), el commit del panel único. También anterior al lote 16.

⚠️ **Y EL ARREGLO DESTAPÓ LA OTRA MITAD, que la lectura no veía.** Con la fase ya bien calculada,
volver a una ventana **completa** la deja en `'d'` —no hay nada pendiente que trazar— y el trazado
siguiente pisaba su diástole en silencio: medido, **FEVI −9,9 %**, una fracción de eyección
negativa publicada sin una palabra, porque la sístole vieja quedaba al lado de una diástole nueva
más chica.

### Las tres premisas que se cayeron

| premisa de la orden | medido |
|---|---|
| «el A2C queda parcial y se le pierde la sístole» | **cierto, y peor**: además **corrompe** la ventana a la que el puntero apunta, que es una medición terminada |
| los botones A4C/A2C están «bajo la imagen» | viven en **`cine-simp-uni`**, hijo de `cine-modal`, o sea en el panel de abajo. Mismo bloque que «la tabla larga» |
| el A4C hay que prenderlo por omisión | **ya lo estaba**: `_simpIniciar` declara la ranura 0 con `_simpVentanaLibre()`, que con una vista devuelve siempre la A4C. Medido: `nombres: ['a4c', null]` |

---

## 1 · TAREA 1 — cada ventana independiente, cada trazado en su imagen

| Pieza | Qué hace |
|---|---|
| `_simpAceptar` | guarda **`loop`** y **`cuadro`**, el mismo par que `_contornoLargo` |
| el bloque Simpson de `_medPintar` | filtra con **`_medTrazoAqui`**, el dueño único del lote 16 |
| **`_simpIrARanura(i)`** | el dueño único de «ir a la ranura i con la fase que esa ranura necesita» |
| `medSimpsonConfirmar` | **frena** la escritura sobre una fase ya confirmada y explica |
| la leyenda de `_simpPanel` | describe lo que de verdad pasa |

⚠️ **SE FILTRA `tr` Y NO SÓLO `_trConf`**, para que haya **una** pregunta: `pendiente` es por
construcción del cuadro en curso —`medReset` lo descarta al cambiar de cuadro— así que para él el
filtro no cambia nada, y preguntar dos veces es como divergen.

⚠️ **`ocultar` SE CONSERVA en el Simpson y sigue decidiendo**: es la bandera que dice «el cambio de
cuadro escondió lo confirmado» y **tres condiciones del suite la miden**. Lo que el filtro agrega
es el caso que esa bandera **no** cubre: el cambio de **imagen**, donde `medCambioDeImagen` la pone
en falso a propósito.

⚠️ **`_simpIrARanura` NO TOCA `pendiente`, y es por un llamador.** `_simpEnDestino` la usa para que
«Listo» confirme en la ranura correcta, y ahí el pendiente es justamente lo que hay que confirmar.
Los dos selectores lo sueltan por su cuenta, que es lo que ya hacían. Y su rama sólo corre cuando
la ranura cambia **de verdad**: con un pendiente en juego, `_simpDestino` devuelve la vista del
pendiente con **su** `vista` actual, así que la igualdad se cumple y la línea no hace nada.

⚠️ **LA GUARDA DE NO PISAR VA EN `medSimpsonConfirmar` Y NO EN `_simpAceptar`**: el contorno
pendiente es trabajo del médico y no se descarta —queda dibujado y se puede confirmar después de
tocar el paso—. Lo que se frena es la **escritura** sobre una medición terminada. Y es
**sincrónico**, con `avisoProp` y no con una pregunta: esa función devuelve void y hay llamadores
que leen el estado en la línea siguiente —el oyente de la barra, `_simpEnDestino` y cuatro sitios
de la batería—.

**Lo medido al cerrar:** 5134 → 0 al cambiar de imagen y 0 al volver; los resultados **idénticos**
(A4C 64,0 · A2C 51,3 · Biplano 58,1); el par del A2C **intacto** tras el gesto que lo rompía; y la
ranura del A4C sin tocarse en ningún paso.

---

## 2 · TAREA 2 — el Simpson pasa al panel de la derecha

| Pieza | Qué hace |
|---|---|
| `_vSlotSync` + `_esSimp` | muda `cine-simp-uni` y `cine-biplano` a `cine-der-slot` |
| la clase **`cine-simp-enpanel`** | les da el ancho de la columna |
| `_simpPanel` | emite el selector de ventana **arriba** de los dos pasos |
| `_simpUniPintar` | ya **no** emite el selector |
| el oyente delegado de `[data-simpuni-vista]` | el ruteo, desde cualquier lado donde se dibuje |

La columna queda leyéndose **Ventana → Diástole → Sístole → Listo → tabla → botones**, que es el
orden en que se usa. `cine-med-barra` ya vivía en la columna derecha, arriba de `cine-der-slot`.

⚠️ **EL SELECTOR SE MUDA Y NO SE REESCRIBE**: su marcado sigue saliendo de `_simpUniSelector`, su
dueño único. Sus botones **no llevan `id`** —son `data-simpuni-vista`— así que emitirlos en el panel
de **cada** vista no duplica ninguno, que es lo que impide hacer esto con los que sí lo llevan. Y su
oyente pasa a ser **delegado**: `_medEstado` repinta ese panel **entero** en cada gesto, así que un
`onclick` por nodo se iría con el nodo viejo.

⚠️ **LOS DOS PANELES SE MUEVEN, NO SE REEMITEN**: son nodos únicos y reemitirlos duplicaría sus ids
con las dos vistas abiertas. La tabla sigue siendo **UNA** para las dos, porque su contenido sale de
`_simpFilasVivas`, que recorre las dos: el resultado es del **estudio** y no de la vista.

### Las dos cosas que la verificación destapó

**(a) El ancla de `cine-calc` al nivel del modal ERA `cine-simp-uni`.** Con el ancla adentro del
panel, `ancla.nextSibling` no es hijo del modal y `insertBefore` **lanza** (`NotFoundError`); el
`try` se lo comía y el bloque de calculados se quedaba en la columna —el «hay que bajar para
leerlo» que MEDIR-6 vino a sacar— **sin un síntoma**. Pasa a **`cine-pie`**, que es hijo directo del
modal, es el último y no se muda nunca. Medido en cuatro anchos: `cine-calc-slot` a 1500 y
`cine-modal` a 1000, 900 y 390.

**(c) EL AVISO DE «TRAZADO SIN CONFIRMAR» SE FUE DE AL LADO DE SUS BOTONES, y lo cazó TC-245 en la
banda, no la lectura.** Vivía **dentro de `_simpUniSelector`**, así que se mudó con el selector al
panel de cada vista: la advertencia sobre cuál vista actúan «Empezar de nuevo», «Guardar en
biblioteca» y «Incluir en PDF» quedó **arriba, a un panel de distancia de los botones de los que
habla**, o sea que el médico podía apretarlos sin verla. Hoy lo emite **`_simpUniBotones`**, junto
a ellos, con el texto **idéntico palabra por palabra**: lo que cambia es **dónde se dibuja**. Y
reusa **`VP`**, que es la MISMA pregunta dos líneas arriba, para que el botón de rescate y el aviso
no puedan discrepar sobre el mismo estado.

**(d) DOS TEXTOS QUE ESTA TAREA VOLVIÓ FALSOS, reescritos para que sigan siendo CIERTOS.**

| dónde | decía | dice |
|---|---|---|
| `_simpPanel`, rótulo de la ventana | «se cambia **abajo**, antes de trazar» | «se cambia **arriba**, antes de trazar» |
| `_simpPanel`, línea del par completo | «El resultado está **debajo de las dos vistas**» | «El resultado está **junto a la tabla, en el panel de medidas**» |

La frase nueva es cierta en los **dos** repartos —dentro de la columna en escritorio y al nivel del
modal en una ventana angosta— porque los dos bloques los muda `_vSlotSync` con el **mismo dueño** y
quedan siempre pegados. **Ninguna prueba los vigilaba**: salieron de un censo de las frases de
ubicación del módulo, hecho sobre las cadenas literales y no sobre los comentarios.

**(b) Después de «Nuevo estudio» el panel seguía PINTADO** con la tabla del paciente anterior —VFD
260,7 / FEVI 64,0— aunque el dato ya estuviera borrado (`simpson_manual` vacío y
`_simpFilasTabla()` en cero). Es la misma lección que **`oriSync`** dejó escrita en el lote 15: sus
pintores sólo corren desde `_medEstado`, o sea desde un gesto dentro del visor, y `limpiarCampos`
no pasa por ahí. Los **tres** —`_simpUniPintar`, `_vBiplanoPintar` y `_aivUniPintar`— se llaman al
final de esa función.

---

## 3 · TAREA 3 — PARADA: las filas del A4C no llevan círculo

**La salvaguarda de la orden se disparó**, y el censo que la dispara está medido sobre **todos** los
controles con id del documento:

| id | rótulo | qué es |
|---|---|---|
| `vdfvi` | «VDFVI (ml)» | genérico, sin método |
| `vsfvi` | «VSFVI (ml)» | genérico, sin método |
| `vol_lat` | «Vol latido (ml)» | genérico, y **sin banda** de plausibilidad |
| `fevi` | «FEVI (Simpson, %)» | con `fevi_met` = *Simpson biplano* \| Teicholz \| Visual |

Y **ningún** id del formulario nombra una ventana apical: el único hit del barrido es
`mch_aneurisma_apical`, que es de la miocardiopatía hipertrófica.

O sea que la app **no tiene dónde anotar que un volumen es monoplanar**. Un VFD del A4C escrito en
`vdfvi` sale en el informe firmado como «el» volumen del VI, lo indexa `vdfviInterp` y lo clasifica
contra cortes que —lo dice el comentario que encabeza el módulo— se obtuvieron «using the biplane
method of disks»; y una FEVI monoplanar en `fevi` sale rotulada **«Simpson biplano»**. Es el error
clínico silencioso que la salvaguarda nombra, y que `_simpEscribirFEVI` ya declaraba en su propio
comentario.

**Queda:** cero círculos nuevos, cero entradas para el VI en el mapa del círculo, y el aviso
«**Es monoplanar. No se integra al informe** ni va al PDF» **se conserva** —sigue siendo verdadero,
que es lo que la orden pedía preservar—. **Lo decide Maicol** → **L17-e**.

⚠️ **LO QUE HARÍA FALTA EL DÍA QUE SE HAGA NO ES UN CÍRCULO MÁS: ES UN CAMPO QUE DIGA EL MÉTODO.**
El biplano ya tiene su camino al informe —el botón de integrar, que exige biplano justamente por
esto— y es el único que no miente sobre cómo se midió. La declaración vive en los **dos** puntos
donde un pase futuro lo «arreglaría»: `_simpUniTexto` y `_medAppCampo`.

---

## 4 · TAREA 4 — el volumen de la aurícula izquierda

| Pieza | Qué hace |
|---|---|
| `_MED_HERRS` | la herramienta `aivol`, **entre** `area` y `simpson` |
| `_aivIniciar` | el almacén, **indexado por ventana** |
| `_aivAceptar` | la compuerta, el eje y los discos — ninguno nuevo |
| `_aivVolMono` / **`_aivVolBi`** | el monoplanar y el biplano |
| `_aivFilas` | una fila por ventana y el cierre con el biplano |
| `_aivPanel` | el selector, la instrucción, «Listo» y «Rehacer» |
| `_aivTablaHTML` / `_aivUniPintar` | la tabla, en `cine-aiv-uni` |
| **`_AIV_NOTAS`** | las siete notas de método del globo ⓘ |
| **`_AIV_APP_DE`** | el par `aiv.bi → ai_vol` del círculo |

### El almacén se indexa por VENTANA y no por ranura

Es **la decisión de fondo**. El Simpson guarda `pares[0..1]` con un puntero `vista` y una `fase`
que las dos ranuras **comparten** — exactamente el defecto S1(b) que la TAREA 1 tuvo que cerrar.
Acá `trazos.a4c` y `trazos.a2c` son dos casilleros **con nombre** y la ventana en curso es un
**nombre**, no un índice: **esa clase de defecto no es posible por construcción.**

### Cero fórmulas nuevas y cero umbrales nuevos

| qué | de quién |
|---|---|
| compuerta «2D con escala en cm, una sola zona» | `_medAreaValidar`, la del área |
| guarda de píxeles cuadrados | la misma de `_simpAceptar` |
| eje largo | `_simpEje` |
| discos | `_simpDiametros` |
| volumen | `_simpVolumenML` |
| biplano: el eje **más largo** de las dos ventanas | la misma regla que `_simpCalcular` |
| superficie corporal | `getBSA()` |
| clasificación, sobre el volumen **indexado** | **`aiVolClasificar`** + `aiVolRotulo` |
| las dos ventanas apicales | `_SIMP_VISTAS` |

**Medido de punta a punta con el gesto real:** una ventana da **213,666 mL** en cursiva y con la
palabra «parcial» y **cero** círculos; con las dos, A4C **213,666** · A2C **150,725** · Biplano
**179,453**, la clasificación «Dilat. severa (>48)» sobre **98,7 mL/m²**, y **un** círculo —el del
biplano— que escribe **179,5** en `ai_vol`, queda en verde y al tocarlo otra vez lo **borra**.

### El círculo, y por qué éste sí

`_medAppCampo` sigue siendo el dueño único de «con qué campo de la app se empareja una fila del
visor»; lo que se agrega es una **fuente**. El volumen **biplanar** de la AI es el método
recomendado para ese campo, no una aproximación a otro: `ai_vol` se llama «Volumen AI (ml)», está
en mL como la fila, y trae su banda **[5, 400]** en `DCM_RANGO`. Cumple la regla de las dos tablas
de bandas —misma medición, misma unidad, banda verificada— sin estar en ellas.

⚠️ **Y VIVE EN SU PROPIO MAPA Y NO EN `_D2_BANDA_DE`, que fue el primer intento**: esa tabla la
**recorre** `_medCebarDesdeApp` llamando a `_d2Poner` por cada clave, así que una entrada ahí
intentaría cebar una fila que el cajón 2D no tiene.

**El monoplanar y el indexado no llevan círculo**: la app no tiene campo propio para ellos
—`ai-idx` es un `span` calculado, no un campo—.

### El almacén NO lleva `ocultar`, y lo destapó la verificación

El Simpson la tiene porque **nació sin filtro por cuadro**: era la única forma de que un contorno
dejara de dibujarse al cambiar de cuadro. Desde la TAREA 1 el filtro existe y es `_medTrazoAqui`.
Con las dos cosas a la vez **la bandera gana y hace daño**: medido, tras reproducir y pausar el
contorno **no volvía ni sobre su propio cuadro** —tinta 0 con el cuadro en 0 y el trazo todavía
guardado—, que es justo lo contrario de la decisión del lote 16. Hoy el dueño es uno:

| | tinta |
|---|---|
| quieto, en su cuadro | **6470** |
| con el video corriendo | **0** |
| pausado en otro cuadro | **0** |
| de vuelta en su cuadro | **6470** |

`avisoCuadro` **sí** se conserva: informa y no decide nada del dibujo.

### El globo ⓘ

Siete notas, con la guía **dentro** del globo y citada por **autor y año**. Las tres frases
clínicas se leyeron en el PDF de la biblioteca —**hoja 25, folio 25**, regla `folio = hoja`
comprobada en el pie impreso de las hojas 1, 11, 21 y 31—: las confluencias de las venas pulmonares
y la orejuela quedan **afuera** del contorno, la interfase es el **plano del anillo mitral** y se
mide al **final de la sístole** del VI. **El folio va a `docs/fuentes/FUENTES.md` y no a la app.**

---

## 5 · Qué NO se tocó

El cálculo del Simpson —discos, fórmulas, indexados—, `_simpEscribirFEVI`, el botón de integrar,
«Guardar en biblioteca», el PDF, el informe narrativo, el EN SUMA, el PPT, el Excel del Laboratorio
(**381** claves), los cortes de `AI_VOL_BANDAS`, `FEVI_CATS`, la calibración, los recortes y el
zoom, la barra de siete botones de la vista, el conector y la biblioteca.

**Cero campos guardados nuevos** y **cero columnas de Excel**. Censo de controles con id:
**1138** con el visor cerrado y **1140** con el visor abierto —el +2 son `cine-cap-etiq` y
`cine-slider`, que el visor crea, **idéntico en los dos árboles**—.

**Tres ids nuevos**, ninguno un control: `cine-aiv-uni` (el contenedor de la tabla) y
`cine-med-aiv` / `b-cine-med-aiv` (el botón de la herramienta, que emite y cablea `_MED_HERRS`).
Los tres verificados contra los **26** barridos por sufijo y los **9** por prefijo del archivo:
**ninguno cae en uno**.

---

## 6 · Cobertura

| Caso | Qué fija |
|---|---|
| **TC-1097** | TAREA 1a: el trazado guarda su cuadro y el pintor lo filtra, con denominador |
| **TC-1098** | TAREA 1b y 1c: el dueño único de la ranura y la guarda de no pisar |
| **TC-1099** | TAREA 2: el panel a la derecha, el selector arriba y «Nuevo estudio» |
| **TC-1100** | TAREA 3: la PARADA, con el inventario que la dispara |
| **TC-1101** | TAREA 4: el volumen de la AI de punta a punta |

**Y TRES casos adaptados, con sus condiciones INVERTIDAS y ninguno aflojado** —los tres los destapó
la **banda** y no el censo—:

| Caso | Qué afirmaba | Qué afirma |
|---|---|---|
| **TC-894** | los dos paneles de resultado **fuera** de la columna, centrados y con el mismo ancho máximo | **en** la columna, en la **misma** ranura, sin el tope de 780 px y con la **clase** que lo declara |
| **TC-897 (C2)** | el resultado «abajo, fuera de la columna y centrado» | en la columna, **pegado a la tabla** del Simpson |
| **TC-906** | el bloque de calculados «pegado a `cine-simp-uni`, su vecino de siempre» | anclado en **`cine-pie`**, que es hijo directo del modal y no se muda nunca |

⚠️ **TC-894 PASA A MEDIR LA RANURA Y LA CLASE, Y NO EL MARGEN EN LÍNEA**: el marcado sigue trayendo
`margin:8px auto 0` y lo que de verdad manda es la hoja con `!important`, así que leer el estilo en
línea daría «centrado» sobre un bloque que ocupa la columna entera.
⚠️ **Y TC-906 MIDE EL HERMANO SIGUIENTE Y NO EL ANTERIOR**: el bloque se inserta **antes** del
ancla, así que el anterior es `cine-paneles`, que es otra cosa. Mi primera versión de esa condición
medía el anterior y salió roja contra un arreglo que funcionaba.

Las sondas: `scripts/_probe_l17_t0.mjs`, `_probe_l17_t0b.mjs`, `_probe_l17_t0c.mjs`,
`_probe_l17_t2.mjs` y `_probe_l17_t4.mjs`, cada una con su cuerpo aparte. El barrido es
`scripts/_mut_l17.py` (**32** anclas, las 32 verificadas con `--anclas` antes de correr) y el
insertador con su guardián es `scripts/_casos_l17.py`.

**32/32 mutaciones muertas**, en un worktree y **nunca** sobre el vivo, con el md5 del **vivo**
idéntico antes y después (`2224da23`) y sin snapshot suelto en él.

⚠️ **LA 21 SOBREVIVIÓ AL PRIMER BARRIDO Y ERA UN HUECO DE ESCENA, NO DE CÓDIGO.** Esa mutación le
hace tomar al biplano de la AI el eje largo de la **primera** ventana en vez del **más largo**, y
TC-1101 pasaba en verde porque sus dos triángulos tenían el **mismo alto**: `Math.max(L, L) === L`,
o sea una mutación **equivalente**, que no prueba nada. Se cerró **sin aflojarla**, dando a cada
ventana un eje distinto —**A4C 130** y **A2C 160** de alto, con el A4C **más corto a propósito**
porque `_aivVolBi` lo toma como su primera ventana— y agregando **(C5a)**, el denominador que exige
que los dos ejes difieran, y **(C5b)**, que el biplano **no** sea el número del eje de la primera.
Las dos mutaciones del grupo se volvieron a correr sobre el **mismo** `index.html`, así que las
treinta de la primera pasada siguen valiendo.

⚠️ **DOS LECCIONES DE MÉTODO QUE ESTA TANDA PAGÓ.**

1. **TC-1098 se contaminaba a sí mismo**: un bloque llamaba a `_simpIrARanura(1)` **antes** de
   trazar, así que el A2C quedaba declarado en la ranura 1 y las condiciones medían la 0, vacía.
   Hoy se mide **por ventana** y no por índice de ranura —que es lo que de verdad importa— y la
   prueba directa del dueño único va **al final**, donde no puede mover la escena de nadie.
2. **El «cuelgue» de TC-1099 y TC-1101 eran CHROME HUÉRFANOS, no un defecto.** Corridos de a uno
   en un bucle, cada corrida deja su árbol de Chrome con el servidor escuchando y la siguiente
   tarda minutos — y **un `node` que no imprime nada es indistinguible de uno lento**. Bisectado
   hasta el final: con los huérfanos muertos, **TC-1099 pasa byte por byte idéntico al original**.
   Es la misma trampa que el barrido de PR9 ya documenta, por otra puerta.

---

## ⚠️ El lote 22 REEMPLAZÓ el espejo por vista de este lote

`docs/mapa/l22-simpson-lean-circulos.md`. El espejo (`_medResEspejoPoner`) **se retiró**: clonaba
el panel entero en cada columna, así que cada copia traía la tabla completa —con dos vistas, la
tabla dos veces y el valor del biplano cuatro—. Hoy los tres paneles de resultado se quedan **en el
medio**, al nivel del modal, y cada columna recibe una **fila propia** con la medición de **su**
vista, que no es un clon de nada. Las tres mudanzas a `cine-der-slot` de `_vSlotSync` salieron con
él.

---

## LOTE 24 (2026-12-05) — un puntero

Lo de este lote que toca esta zona vive en **`docs/mapa/l24-tacho-visor-cine-auricula.md`**:
el **eje largo** del volumen **biplano de la aurícula**, que pasa al más **CORTO** —la Tabla 11 de
Lang 2015— con lo que mueve medido, el borde de banda cuantificado, y por qué el del **ventrículo**
sigue siendo el más largo.

Las fichas de TC-1134 a TC-1136 están en `docs/mapa/tests-fichas-1134.md`.
⚠️ `docs/mapa/tests-punteros-tandas.md` **NO se tocó**: pesa 36.353 B y **ya cruzó** el techo de
~35 KB que la regla de `CLAUDE.md` fija. Agregarle un puntero de tres líneas a un archivo que ya lo
cruzó es exactamente lo que esa regla viene a evitar.

---

## → El lote 25 (2026-12-06) movió esto

Las tablas del **Simpson** y del **volumen de la AI** pasan a vivir **en la columna de su vista**
cuando hay **una sola** a la vista, cada fila en la columna de la vista donde se midió; la
herramienta **Área** deja de mostrar una tabla vacía de entrada; cada fila del volumen de la AI
gana su **tacho**; la **PmAD** del visor sale del dueño del informe (`pmadEstimar`) y el selector
de **PVC 5/10/15 se retiró**; y lo que se escribe al informe es **el número que la celda muestra**.
→ **`docs/mapa/l25-tablas-area-pmad-decimales.md`**
