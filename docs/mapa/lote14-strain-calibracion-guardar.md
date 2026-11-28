# Mapa — lote 14 (2026-11-28): el flujo del Strain VI, la calibración, un solo «Guardar» y menos texto

Mapa de la tanda. Sin números de línea a propósito: la línea cambia en cada edición, el nombre de
la función no. Para ubicar algo, `grep -n "<nombre>" index.html`.

Línea base **`9dc1c9b`** (lote BIB-1, sello `v20261128-1227`, md5 `72f3013e`).

---

## 1 · El flujo del Strain VI (TAREA 1)

### 1.1 — El cineloop abierto ES el elegido

| pieza | qué hace |
|---|---|
| `_strainLoopAbiertoOK()` | ¿el visor tiene un cineloop **abierto y real**? Exige **más de un cuadro** |
| `_strainIniciar()` | nace con `loopListo` puesto por ese predicado, así que `_strainPaso()` devuelve `'trazar'` |

⚠️ **EXIGE MÁS DE UN CUADRO Y NO ES UN DETALLE.** Una imagen fija no tiene diástole y sístole: darla
por elegida mandaría a trazar los dos contornos sobre el **mismo** cuadro, o sea un strain de cero
por construcción. Sin cineloop real se sigue mostrando la lista, que es lo de antes del lote.

### 1.2 — Los botones de ventana nacen neutros

El paso `'vista'` emitía `btn-primary` mientras la ventana **no** estaba hecha, así que recién
abierto el panel los **tres** se veían azules: el color decía «elegido» sobre tres botones de los
que ninguno lo estaba. Hoy los tres son `btn-ghost`; el **acento** lo pone el selector del paso de
trazado, y sólo sobre la ventana en curso.

### 1.3 — La lista trae SOLO cineloops reales

| filtro | dónde |
|---|---|
| abiertos: `(L.cuadros \| 0) <= 1` → se saltea | `_strainLoopsDisponibles` |
| guardados: `_vEsFija(r)` → se saltea | `_strainLoopsDisponibles` |

`_vEsFija` es el **mismo** predicado del selector de «+ Vista» y da verdadero tanto para el tipo
`'fija'` como para **cualquier registro de un solo cuadro** — los `'doc'` entre ellos, que es cómo
las tablas guardadas («Medición», «Doppler — Aórtica») se colaban: el filtro viejo sólo descartaba
el tipo `'fija'`.

⚠️ **CENSADO: NINGUNA OTRA HERRAMIENTA USA ESTA LISTA.** El LARS y el strain del VD miden sobre el
cineloop abierto y no tienen selector; la segunda ventana del Simpson se declara dentro de la misma
vista. `_vElegirLoop` es **otra** lista —la del selector de vistas del visor— y ofrece imágenes
fijas **por orden expresa de MEDIR-4a**: no se tocó.

### 1.4 — Cada contorno en su cuadro

| pieza | qué hace |
|---|---|
| `_medTrazoAqui(T)` | dueño único: ¿este trazo se dibujó en el cuadro que se está viendo? |
| `_strainAceptar` | el trazado guarda `loop` y `cuadro`, como `_contornoLargo` ya hacía |

La regla: **un contorno se dibuja sólo en su cuadro mientras la ventana está a medio medir**, y los
**dos juntos** recién cuando están las dos fases —ahí mirarlos superpuestos es justamente lo que hay
que poder hacer—. La comparten el LARS, el strain del VI y el strain del VD.

⚠️ **FALLA HACIA DIBUJAR**: un trazo sin cuadro —uno de antes de este lote, o uno restaurado— se
sigue mostrando, porque esconderlo le sacaría al médico algo que hoy ve.

⚠️ **SIMPSON NO COMPARTE EL MECANISMO**, y queda reportado sin tocar: su dato sale de `_simpAceptar`
y no de `_contornoLargo`, y sus cuatro contornos son de **una sola** medición —la FEVI sale de
comparar diástole con sístole—, así que verlos juntos es el punto.

### 1.5 — Tres salidas para corregir

| botón | función | alcance |
|---|---|---|
| «Rehacer este trazado» | `medStrainRehacerTrazado` | sólo lo pendiente. No pregunta |
| «Quitar» (por fila) | `medStrainQuitarVista(k)` | **una** ventana confirmada. Pregunta nombrándola |
| «Empezar de nuevo en X» | `medStrainEmpezarDeNuevo` | sólo la ventana en curso. Pregunta si hay algo confirmado |

⚠️ **NINGUNA TOCA EL BULL'S EYE NI LAS OTRAS VENTANAS, Y ES POR CONSTRUCCIÓN**: ninguna escribe
fuera de `_strain.vistas[_strain.vista]`.

⚠️ **`medStrainReiniciar` NO CAMBIÓ.** Sigue siendo el reseteo **completo** de la sesión: la llaman
el botón «🗑️ Limpiar» del bull's eye —que avisa con todas las letras que borra lo guardado con el
estudio y los trazados de la sesión— y las **trece** escenas de la batería que necesitan una pizarra
limpia. Lo que cambió es **a qué se ata el botón** del panel.

### 1.6 — Volver atrás en todos los pasos

| botón | paso | qué hace |
|---|---|---|
| «‹ Elegir otro cineloop» (`cine-str-otro`) | vista, trazado, completo | vuelve a la lista sin tocar lo confirmado |
| «‹ Volver al trazado» (`cine-str-volver`) | lista | sale de la lista sin elegir |
| «‹ Cambiar vista» (`cine-str-cambiar`) | trazado, completo | el de GRUPO E del lote anterior |

«Volver al trazado» se emite **sólo si hay algo a lo que volver** —una ventana declarada, un par
confirmado o algo parqueado en `sinVista`—: sin eso sería un control que no lleva a ninguna parte.

---

## 2 · La calibración (TAREA 2)

| pieza | qué hace |
|---|---|
| `_medCalFalta(h)` | dueño único de **qué falta calibrar**. Gana el campo `corto`: la línea de una oración, por eje |
| `_medCalAvisoSync()` | escribe esa línea en `cine-cal-aviso`, arriba, a la derecha de «Etiqueta:» |
| `_medCalPuerta(h, p)` | al **tocar la imagen**: pasa solo a la herramienta de calibrar y anota a cuál volver |
| `_medCalVolver()` | devuelve la herramienta elegida en cuanto la calibración sale bien |
| `medHerrVolver` | estado **por vista** (ver `_vNueva` y el MAPA de accesores) |

### Dónde se consulta la puerta

| entrada | herramientas |
|---|---|
| `_medAreaDown` | las **seis** de arrastre: área, Simpson, strain del VI, LARS, strain del VD, VTI |
| `_medClic` | Distancia |
| `_medVelClic` | Velocidad |

### Las tres guardas de la puerta

1. **Ya se está calibrando** → devuelve falso: el gesto **es** la calibración.
2. **El eje del tiempo** → devuelve falso. Ese eje **no se puede calibrar a mano** en esta
   aplicación: lo tiene que traer el archivo. No hay herramienta a la que pasar, así que el gesto
   sigue su curso con el rechazo explicado de cada herramienta y el aviso de arriba lo **dice**.
3. **Sólo si calibrar va a servir EN ESE PUNTO** → `_medEscalaEn` no usa la calibración manual
   **dentro** de una región declarada no medible: ahí gana el rechazo de la región, y con razón
   —sobre un trazo Doppler el eje horizontal es TIEMPO y un milímetro no significa nada—. Sin esta
   guarda la puerta mandaba a calibrar y el trazo se rechazaba igual: dos gestos para el mismo «no
   se puede».
4. **La velocidad pasa por `_medEscalaVelFalta`**, el dueño único de «corresponde ofrecer calibrar
   la velocidad». Sin eso la puerta reintroducía un defecto que esa función tenía cerrado: sobre una
   imagen **2D** —los dos ejes en distancia— abría la calibración de una escala de **velocidad**.

### Cuándo se ve el aviso y cuándo no

| estado | aviso |
|---|---|
| falta la escala, con una herramienta que la necesita | **se ve** |
| mientras se calibra | **se ve** (es el pedido literal del punto 2b) |
| escala puesta —del archivo o a mano— | escondido |
| «Recalibrar» sobre la escala **del archivo** | escondido: no falta nada |
| «Recalibrar» sobre una calibración **manual** | **vuelve**: `medRecalibrar` pone `_medCalib` en null, o sea que de verdad falta otra vez |

⚠️ **EL NODO ES UN `span` SIN NINGÚN CONTROL**, y eso es lo que lo deja fuera del censo del estudio
y del Excel **por construcción**: los dos recorren `input[id]` y `select[id]`.

---

## 3 · Un solo «Guardar en biblioteca» y un solo «Limpiar» (TAREA 3)

| pieza | qué hace |
|---|---|
| `_medBotonesEnDop()` | «el Doppler si se ve, el 2D si no». Función pura del estado |
| `_medAccionesHTML(pfx, faltaTxt, hayFilas)` | la fila única: «Limpiar», «Guardar» y el ⓘ |
| `_medSeccionesTodas()` | dueño único de la enumeración de los **dos** cajones |
| `_medInfoTxtsUnico(...)` | el globo único, **sin repetir** los textos que los dos cajones aportaban |
| `medGuardarMedidas()` | un gesto, las **dos** fichas, **en serie** |
| `medLimpiarMedidasConfirmar()` | un «Limpiar» para los dos, que **pregunta** nombrando lo que se va |
| `_medAccRefrescar()` | pone la fila al día cuando cambia el **otro** cajón, con pestillo anti-círculo |

### Qué fichas se crean — queda como antes

| ficha | dueño | nombre |
|---|---|---|
| tabla Doppler | `dopGuardarBiblioteca` | `Doppler — <válvulas> · HH:MM`, con su `meta` |
| tabla 2D | `d2GuardarBiblioteca` | `2D — <grupos> · HH:MM` |

⚠️ **EN SERIE Y NO EN PARALELO**: las dos escriben en IndexedDB por `_bibGuardarJpeg` y repintan la
tira al terminar; lanzadas juntas, la segunda puede pisar el repintado de la primera.

⚠️ **NO SE REESCRIBIÓ NINGUNA DE LAS DOS**: cada una sigue armando **su** tabla con **sus**
descargos quemados. Con un tercer armador, la ficha del gesto único podría dejar de llevarlos.

### La contradicción que el médico vio

El ⓘ del cajón 2D decía **«Estas mediciones NO se guardan: viven sólo mientras la pestaña está
abierta»** a diez centímetros de un «Guardar en biblioteca» que las guarda. Las dos cosas eran
ciertas de cosas **distintas** —los valores no son campos del informe y no viajan con el estudio; la
**imagen de la tabla** sí queda— y la frase mezclaba las dos. Hoy lo dice separado.

⚠️ **«LIMPIAR» ES MÁS DESTRUCTIVO QUE LOS DOS DE ANTES** —cada uno borraba sólo el grupo abierto— y
por eso la confirmación **enumera estructura por estructura** en vez de decir «todo»: lo que el
médico tiene que poder leer antes de apretar es qué pierde. Las fichas ya guardadas no se tocan, y
se dice. El «Limpiar» del **aviso de valores viejos** sigue siendo el acotado de su cajón: ahí lo
que el médico decide es sobre esa tabla.

---

## 4 · Menos texto en la columna (TAREA 4)

| panel | qué queda a la vista | qué se mudó al ⓘ |
|---|---|---|
| Strain VI | el título del paso, en qué fase pausar, por dónde trazar | los dos «Momento correcto», el orden de los rótulos, las notas de método de los dos modos |
| LARS | «Trazá el contorno interno de la AI en tres cuadros», el paso y la instrucción | la explicación del método y las **tres** guías del ciclo, con la pre-contracción y su aviso de fibrilación auricular |
| Strain VD | el trayecto, **«No incluyas el septo interventricular»**, el paso | las **dos** guías del ciclo y la consecuencia de incluir el septo |

| constante | estado |
|---|---|
| `_STR_NOTAS` | **nueva**: las siete notas del Strain VI |
| `_STR_MOMENTO` | **retirada** con su lápida: su contenido vive en `_STR_NOTAS` |
| el campo `guia` de `_LARS_PASOS` y `_VD_PASOS` | **retirado** con su lápida: su contenido vive en `_LARS_NOTAS` y `_VD_NOTAS` |

⚠️ **LOS DESCARGOS NO SE MUEVEN Y SIGUEN A LA VISTA** —`_STR_DISCLAIMER`, `_LARS_DISCLAIMER`,
`_VD_DISCLAIMER`—: la regla de esta casa dice que van **siempre** y junto al resultado, porque lo
que se lee primero es el número y un descargo tres bloques abajo llega tarde. No son notas de
método: son el reparo del número.

⚠️ **EL AVISO DEL SEPTO TAMPOCO SE MUEVE**: es parte de **qué** trazar y no una nota de método. Lo
que se mudó es la **consecuencia** de incluirlo, que el globo ya tenía.

⚠️ **Y ESTO REVIERTE EL GRUPO F6 DEL LOTE ANTERIOR**, que había puesto la explicación de la
pre-contracción y el aviso de fibrilación auricular **en el panel** para que no vivieran sólo en el
globo. La TAREA 4 lo da vuelta por orden expresa. Las dos frases están en `_LARS_NOTAS`, palabra por
palabra, desde antes de esta tanda: eran las **dos copias** que esta tarea reduce a una.

⚠️ **LOS AVISOS DE ESTADO SE QUEDAN EN LA COLUMNA** —«Trazado listo», «Cambiaste de cuadro»,
«Cambiaste de imagen»—: no son notas de método sino lo que está pasando ahora.

---

## Cobertura

| caso | qué fija |
|---|---|
| TC-1085 | TAREA 1, 18 condiciones |
| TC-1086 | TAREA 2, 17 condiciones y dos controles negativos |
| TC-1087 | TAREA 3, 12 condiciones |
| TC-1088 | TAREA 4, 14 condiciones y dos controles |

Las fichas, en `docs/mapa/tests-fichas-1085.md`. El barrido, en `scripts/_mut_lote14.py` (39
mutaciones). Las sondas, en `scripts/_probe_lote14_t1.mjs` a `_t4.mjs`, cada una con su cuerpo
aparte por la lección de los acentos graves, más `scripts/_probe_lote14_anchos.mjs` para los tres
anchos.

### Los dieciséis casos adaptados

Once salieron con sus tareas —**TC-199**, **TC-200**, **TC-207**, **TC-889**, **TC-251**,
**TC-204**, **TC-205** y **TC-1077**, con nueve condiciones invertidas—. Los **CINCO** que
quedan los destapó la **banda completa y no el censo**, y los cinco son consecuencia autorizada:

| caso | qué afirmaba | qué afirma hoy |
|---|---|---|
| **TC-208** | que la advertencia del orden de los rótulos seguía en la columna, nombrando las paredes de esa vista | que **ya no** ocupa la columna y que la advertencia vive en el globo `str-metodo` — **invertida**. ⚠️ Nada se perdió de lo que esa condición protegía: **la pared con la que arranca cada vista la sigue publicando el paso 3 del panel**, que es lo que `p3PorVista` mide dos líneas más arriba y que quedó verde; lo que se movió es la **consecuencia** de trazar al revés |
| **TC-236** | que la barra sin calibrar decía «Antes de medir» **y** «distancia conocida» | **partida en tres**: la receta sigue en la columna, «Antes de medir» **ya no** está ahí, y el aviso de arriba —leído del nodo `cine-cal-nota`, o sea de lo que el médico VE— lo dice. Falla por los dos lados |
| **TC-257** | que el pie del cajón 2D decía «NO se guardan» | que esa contradicción **ya no está** y que el pie lo dice **separado**: los valores no viajan con el estudio, la imagen de la tabla sí queda. **Tres** condiciones donde había una, así que quedó más fuerte |
| **TC-264** | que la salvedad se encadenaba con la palabra «excepción» | que el pie **nombra el Diam TSVD y dice que va con su valor**. La salvedad se conserva entera —se deriva de `_D2_ALIAS`—; lo que se fue es la palabra con que se oponía a la frase retirada. Antes pedía una palabra, ahora pide la afirmación |
| **TC-1021** | **(C2)** y **(C3)**: que tocar una zona espectral sin escala abría un **cartel** que explicaba qué hacer | que la app **pasa sola a calibrar** y **no** abre cartel, y que el aviso de arriba dice que falta la escala de velocidad — las dos **invertidas**. Nada se perdió: la receta sigue en `MED_CAL_VEL_RECETA` —(A1) a (A4)— y el qué hacer en `MED_COMO_CALIBRAR_VEL` —(B1) a (B3)—, las seis verdes |

**Los nueve —los cuatro nuevos y los cinco adaptados— caen 0/9 contra `9dc1c9b`** con el mismo
archivo de casos y sólo el `index.html` distinto: los cuatro por su denominador declarado y los
cinco por sus condiciones nuevas.
