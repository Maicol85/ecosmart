# Mapa — lote 22: el Simpson LEAN, el volumen de la AI y los treinta y tres pares declarados

> Línea base **`d71119c`** (cierre del lote 21, sello `v20261202-0021`, md5 `7653aa17`).
> Casos **TC-1119 a TC-1126**. Lo declarado, en `docs/PENDIENTES.md` → **L22-a** a **L22-k**.
>
> Este lote **reemplaza** el comportamiento del lote 19 para el Simpson y el volumen de la AI
> (el espejo por vista) y **cierra la PARADA del lote 17** (las filas del Simpson sin círculo) y
> **P13-e** (las treinta filas de clase B sin enlace).

---

## 1. El par visor ↔ campo del informe: cuatro fuentes, un solo dueño

`_medAppCampo(campo)` sigue siendo el **dueño único** de «con qué campo del informe se empareja
una fila del visor». Lo que cambia es que consulta **cuatro** fuentes y no tres, en este orden:

| orden | fuente | qué contesta |
|---|---|---|
| 1 | `_D2_BANDA_DE` | el par de las distancias 2D que **además** prestan su banda |
| 2 | `_DOP_BANDA_DE` | ídem para el cajón Doppler |
| 3 | `_AIV_APP_DE` | las **tres** claves del volumen de la AI (`aiv.a4c`, `aiv.a2c`, `aiv.bi`) |
| 4 | **`_MED_APP_DECL`** | los **33** pares que el médico declaró en el lote 22 |

⚠️ **EL PAR Y LA BANDA SON DOS PREGUNTAS DISTINTAS, Y CONFUNDIRLAS ERA LA CAUSA.** Las dos
tablas de bandas contestan «de qué campo sale el **rango de plausibilidad** de esta fila», y para
eso ese campo tiene que **tener** un rango en `DCM_RANGO` o `CHM_RANGO`. El par contesta «qué
campo guarda esta **misma medición**». Coincidían porque el par se leía de las tablas de bandas,
así que una fila cuyo campo existe pero no tiene rango se quedaba sin par — y eso es exactamente
lo que `docs/relevamiento_visor_app.csv` midió fila por fila: **de las 110, treinta son de clase
B**, «el campo existe en la app y falta el enlace».

⚠️ **LA CUARTA VA ÚLTIMA A PROPÓSITO**: si una clave ya tenía par, ese sigue siendo el suyo.
Ninguna de las tres fuentes anteriores queda pisada, y **TC-1121 (A3)** lo mide recorriéndolas.

⚠️ **NO SE TOCA NINGUNA BANDA.** Las cuatro distancias 2D siguen validando con la banda genérica
de `_D2_BANDA_FIJA` y las del cajón Doppler siguen sin banda, igual que antes. **Cero cortes
movidos, cero rangos nuevos.**

### La unidad, verificada una por una

P13-e ponía **una** condición para enlazar: la unidad. Se leyó el `label` de cada campo en el
formulario, no se dedujo del nombre. Las 33 coinciden. La que **no** coincide quedó afuera:

- **`tri.vmaxEt` (Vmax ET)** — el visor la publica en **m/s** y `et_e_vmax` es «Velocidad pico de
  E tricuspídea (**cm/s**)». **Sin círculo**, que es lo que la orden pide. **TC-1121 (A4)**.

### Los 33, por grupo

- **2D aorta** `ao.cayado`→`diam_cayado` · `ao.descend`→`diam_ao_toracica`
- **2D VD** `vd.medio`→`vd_mid` · `vd.longit`→`vd_long`
- **Mitral** `mit.pht`→`thp` · `mit.triv`→`triv` · `mit.tde`→`tde` ·
  `mit.gradMedioVm`→`em_gmedio` · `mit.vmaxIm`→`im_vmax` · `mit.vtiIm`→`im_itv` ·
  `mit.vmaxAlias`→`pisa_val` · `mit.pisa`→`pisa_r` · `mit.vc`→`im_vc` ·
  **`mit.vtiVm`→`itv_mitral`** y **`mit.vtiVmCw`→`em_vtimit`** (ver § 4)
- **Aórtica** `ao.gradMedio`→`gmedio_ao` · `ao.vtiAo`→`itv_ao` · `ao.jetDiam`→`ia_jet_diam` ·
  `ao.vc`→`ia_vc`
- **Tricúspide** `tri.ondaS`→`s_prime` · `tri.trivTdi`→`dt_triv` · `tri.vtiVt`→`et_vti_diast` ·
  `tri.gradMedioVt`→`et_gmedio` · `tri.thpVt`→`et_thp` · `tri.vciDiam`→`vci_diam`
- **Pulmonar** `pul.tap`→`tvia` · `pul.vmaxIp`→`ip_vmax` · `pul.vmaxIpTd`→`ip_vtd`
- **FC** `gen.fc`→`ao_fc`, en los dos sentidos
- **Áreas** `area.ai`→`ai_area` · `area.ad`→`ad_area` · `area.vdd`→`vd_area_d` ·
  `area.vds`→`vd_area_s`

⚠️ **`tri.vciDiam` APUNTA AL MISMO CAMPO QUE `vci.vci`, Y NO ES UN ERROR.** El relevamiento lo
dice: «el MISMO valor se dibuja también en la fila *Diam VCI* del Doppler tricuspídeo, y ALLÁ no
lleva círculo». Los dos círculos comparan con `vci_diam`, y el estado es **derivado**, así que no
pueden discrepar: o los dos verdes o los dos rojos.

⚠️ **`ao.vc` NO ESTÁ EN LA LISTA DE LA ORDEN Y SE ENLAZÓ IGUAL, declarado en L22-d.** La orden la
nombra una sola vez, «Vena contracta (las que existan)», en la línea de la mitral, y el
relevamiento la trae como clase B con acción «enlazar» (**L18-21**). Dejar una de las dos venas
contractas con círculo y la otra sin él es peor que las dos opciones.

### Dos defectos de los pares nuevos, cerrados antes de que existieran

1. **SE CEBAN DESDE LA APP.** `_medCircEstado` devuelve `caso:'solo-app'` con `ok:true` —o sea
   **verde**— cuando el campo tiene valor y la fila del visor no, y tocar ese verde **BORRA** el
   campo. Las filas de los dos cajones nunca llegan a ese estado porque `_medCebarDesdeApp` las
   siembra; una fila nueva sin cebar quedaba con el círculo verde al lado de un guion y el primer
   toque le borraba al médico un dato del informe. La unión se pasa entera a los dos bucles y
   cada cajón se queda con lo suyo por sus propias guardas. **TC-1121 (B1)(B2)**.
2. **`_medEstado` ENTRA AL REFRESCADOR DE CÍRCULOS.** `_medCircRefrescar` es el dueño único de
   «qué superficies dibujan un círculo» y le faltaba la **cuarta**: la tabla de las áreas, que
   vive en el panel guía de la medición. Sin esa línea, editar `ai_area` en la app dejaba su
   círculo viejo — el mismo defecto que el lote 19 encontró con la tabla del volumen de la AI.
   **No hay círculo de repintado**: censado, `_medEstado` no llama a esta función.

---

## 2. El Simpson LEAN — la tabla en el medio y una fila por vista

### Qué se retiró, y por qué cada cosa

| se fue | por qué |
|---|---|
| **el espejo del lote 19** (`_medResEspejoPoner`) | clonaba el panel **entero** en cada columna, así que cada copia traía la tabla completa: con dos vistas, la tabla dos veces y el valor del biplano **cuatro**. Medido antes de tocar: con **una** sola fila de datos ya había **DOS** tablas visibles |
| las **tres mudanzas** a `cine-der-slot` de `_vSlotSync` | los tres paneles se quedan **en el medio**, al nivel del modal, en su franja centrada de 780 px — que es el `style` con el que nacen en el marcado |
| **`_simpUniCabecera`** entera | era el encabezado con VFD, VFS y la FEVI grande: los **mismos tres números** que la fila de su ventana publica dos centímetros abajo. La orden lo nombra: «el texto/fila duplicada del encabezado monoplanar» |
| el botón **`cine-simp-integ-u`** | integraba el biplano de una sola vista. No deja hueco: `_simpFilasVivas` empuja su fila «Biplano» igual —desde `_simp.res` cuando `R.bi`— así que ese caso tiene su círculo |
| el botón **`cine-biplano-integ`** | «lo reemplaza el círculo de la tercera fila», y el círculo hace **más**: el botón escribía la FEVI sola y el círculo escribe los dos volúmenes, la fracción y el método |
| «**Es monoplanar.** No se integra al informe ni va al PDF» | la orden lo manda sacar, y desde este lote además es **falso** |
| «Todavía NO está en el informe: se integra con el botón» | se va con el botón. Lo que dice si una fila está en el informe es el **color de su círculo**, en la fila — y lo dice **por fila**, que es la única forma de decirlo bien cuando hay tres |

⚠️ **`_vBiplanoIntegrar` Y `medSimpsonIntegrar` NO SE RETIRAN**: son el camino programático y
cuatro casos de la batería los llaman directo. Su oyente delegado por `data-bipinteg` queda en
pie, así que el día que vuelva a hacer falta un botón alcanza con emitirlo.

### La fila de cada vista

`_simpFilaVistaSync()` → un nodo `<pfx>cine-simp-fila` dentro de `<pfx>cine-der-slot`, con el id
prefijado como todo lo de la plantilla por vista.

⚠️ **NO ES UN ESPEJO**, y es la diferencia con el lote 19: el contenido de cada uno es **distinto
a propósito** —el de la izquierda la fila de su ventana, el de la derecha la de la suya— así que
no hay nada que clonar y no puede haber dos copias del mismo número. La fila se la queda la vista
cuyo **prefijo** publica, y para eso `_simpFilasVivas` pasó a emitir `k` (la clave de la ventana)
y `pfx`. Con el rótulo como identificador no alcanzaría: la desambiguación de MEDIR-4b lo cambia.

⚠️ **UNA CONSTANTE SE LLAMABA `V` Y SOMBREABA A LA VISTA** dentro de ese `forEach`. Daba igual
mientras la fila no necesitara nada de la vista; desde que publica su prefijo, leer `V` ahí
devolvía la **ventana** del catálogo. Se renombró a `W`.

### El círculo de terna: un gesto, tres campos

`_SIMP_CIRC_CAMPOS` declara los tres con su **redondeo** al lado de su id:

| campo | de la fila | decimales | por qué |
|---|---|---|---|
| `vdfvi` | `vfd` | **1** | es el de `_medAppEscribir` para todo campo numérico |
| `vsfvi` | `vfs` | **1** | ídem |
| `fevi` | `fevi` | **0** | es con el que `_simpEscribirFEVI` lo escribe **desde siempre** |

⚠️ **LA FEVI SE COMPARA CON CERO DECIMALES PORQUE ES CON LOS QUE SE ESCRIBE.** Con un decimal el
círculo quedaba **rojo para siempre** sobre un valor que el médico ve igual: 58,2 escrito da «58»,
y 58 no es 58,2. **TC-1119 (D2)**, mutación **02**.

⚠️ **«IGUAL» EXIGE LOS TRES, no la mayoría**: con dos de tres coincidiendo el informe no tiene
esta fila, tiene una **mezcla**, y pintarlo verde sería decirle al médico que ya está cargada.
Mutación **01**.

⚠️ **LA EXCLUSIVIDAD Y LA SINCRONÍA SON GRATIS, y de eso depende que no haya estado nuevo.** El
estado es **derivado** y las tres filas apuntan a los **mismos** tres campos, así que sólo una
puede coincidir: marcar una deja las otras dos en rojo **sin que nadie las apague**. Y por lo
mismo el círculo de la tabla del medio y el del panel de su vista muestran siempre lo mismo: no
hay dos estados que sincronizar, hay **una comparación hecha dos veces**.

### El escritor: uno solo, extendido

`_simpEscribirFEVI(fevi, opts)` sigue siendo el **único** escritor de `fevi` y de `fevi_met` del
Simpson. `opts.vfd` y `opts.vfs` agregan los dos volúmenes, `opts.met` nombra el método y
`opts.silencioso` deja el aviso al llamador. **Sus dos llamadores de siempre pasan sólo la FEVI**,
así que su conducta no cambia en una letra.

⚠️ **UN SEGUNDO ESCRITOR ERA LA TENTACIÓN Y SE DESCARTÓ**: dos funciones tocando el campo del
informe firmado es cómo el día que una gane una guarda la otra queda sin ella — que es
literalmente lo que `_simpPisarFEVIOK` vino a arreglar.

### `fevi_met` gana «Simpson monoplano»

⚠️ **ES UNA OPCIÓN Y NO UN CAMPO**: el `select` es el mismo, con su mismo id. **Cero campos
guardados nuevos y cero columnas de Excel.** Verificado: ningún consumidor de `fevi_met` valida
contra una lista de valores —los cinco que lo leen miran el prefijo `visual` o lo imprimen tal
cual— y no existe ninguna lista de valores permitidos en los dos importadores. **TC-1119 (G2)**.

Con ella **se cierra la PARADA del lote 17**, cuya razón medida era que `fevi_met` ofrecía sólo
«Simpson biplano», «Teicholz» y «Visual», así que una FEVI de una sola ventana salía rotulada
«Simpson biplano» en el informe firmado. Lo que faltaba no era un círculo: era **un campo que
dijera el método**. Mutación **05**.

### Tocar el verde: los tres salen y el método se queda

⚠️ **EL MÉTODO NO SE TOCA, y es la orden literal** (punto 3 de la TAREA 1): «si el método queda en
Simpson monoplano sin valores, dejalo como está y reportalo». Borrarlo exigiría decidir a cuál de
las tres opciones volver, y ninguna es neutral: «Simpson biplano» es el valor de fábrica pero
afirma un método que ya no tiene número detrás. **Declarado en L22-b.** **TC-1119 (F2)**,
mutación **06** (aplicada DE MÁS).

### El volumen eyectivo no lleva círculo

Y es cierto **medido**: `vol_lat` es **manual** y nadie lo escribe —ni el Doppler, ni el visor, ni
el Simpson— mientras `vauto-vol-lat` es un campo de **solo lectura** que la app deriva de
VDFVI − VSFVI. Al cargar los dos volúmenes el latido aparece solo. **TC-1119 (D3)**.

---

## 3. El volumen de la aurícula izquierda

**Mismo patrón, y aquí sin ningún mecanismo nuevo**: el volumen de la AI es **un** número, así que
alcanzan **tres claves** de visor que resuelvan al mismo campo `ai_vol`. La exclusividad y la
sincronía salen de la misma propiedad derivada del § 2.

- `_aivFilas` publica `k` y `pfx`, igual que las del Simpson.
- El círculo va en las **tres** filas. Hasta hoy iba sólo en la del biplano, y el motivo escrito
  era que el biplano «es el método recomendado para ese campo». Sigue siendo cierto y el **globo**
  lo dice; lo que cambia es que el médico pidió poder cargar también una monoplanar —el caso de un
  estudio en que una de las dos apicales no se puede trazar—.
- La **clasificación** sigue saliendo del **biplano** sobre el volumen **indexado**: no se gradúa
  una monoplanar.
- Un **parcial** no lleva círculo: falta la otra ventana, así que el número que ofrecería no es el
  que el médico va a querer en el informe. Mutación **11**.
- El **indexado** no lleva círculo: la app lo deriva. **TC-1120 (B2)**, mutación **20** para su
  hermano del FAC.
- `_aivFilaVistaSync()` dibuja la fila de cada vista, con el mismo dueño que la del Simpson.

### Un defecto que destapó la medición y no la lectura

Con tres filas apuntando al **mismo** campo, la pregunta de sustitución decía «El informe tiene
**Volumen AI (A4C)** = 114,6» cuando ese 114,6 era el del **BIPLANO**: nombraba el valor cargado
con el rótulo de la fila que el médico acababa de tocar, o sea **una frase falsa sobre un campo
clínico**. Nace **`_medCircRotApp`**, que nombra el **CAMPO**; `_medCircRot` sigue nombrando la
**FILA**. Para las treinta y tantas filas con campo propio los dos nombres son el mismo, así que
no cambia una letra de lo que decían. **TC-1120 (E1)**, mutación **12**.

---

## 4. El VTI mitral en dos filas

La app tiene los **dos** campos y los distingue en su propio rótulo: `itv_mitral` dice «VTI mitral
de entrada — **Doppler pulsado** (cm)» y `em_vtimit` dice «VTI mitral **CW** (cm)». El visor tenía
**una** fila, «VTI VM», así que su círculo tenía que elegir a cuál escribir — y cualquiera de las
dos elecciones manda el número al campo equivocado la mitad de las veces.

- `_dopNuevo` gana la clave `mit.vtiVmCw`. **No es un campo de la app ni una columna de Excel**:
  es una clave del estado del cajón.
- Los rótulos conservan «VTI VM» y agregan la palabra que los separa **allá**: **«VTI VM pulsado»**
  y **«VTI VM CW»**.
- Los dos se miden con la herramienta **VTI** (`_DOP_HERR`).

### El gradiente medio y el AVM por continuidad cuelgan del **CW**

⚠️ **NO ES UN CRITERIO NUEVO: ES ALINEARSE CON EL DUEÑO QUE LA APP YA TIENE.** `calcEM` divide el
volumen sistólico del TSVI por **`em_vtimit`** —«VTI mitral CW»— y no por `itv_mitral`. Con el VTI
partido en dos el visor tenía que elegir, y elegir el pulsado lo dejaba publicando un AVM por
continuidad calculado con **otro insumo** que el AVM por continuidad del informe: dos números
distintos de la misma magnitud del mismo paciente, en dos pantallas. La orden lo pide con esas
palabras: «continuo para gradientes/continuidad».
**TC-1123 (A3)(C1)(C2)**, mutaciones **23** y **24**.

---

## 5. Las cuatro áreas

Eran **dos renglones de texto** (AI y AD) y **una tabla aparte** (las dos fases del VD más el
FAC). Un renglón de texto no tiene dónde poner un círculo, así que las cuatro pasan al **mismo**
armador que ya dibuja el círculo de las filas de los dos cajones.

⚠️ **EL PAR VA EN `f[9]` Y NO EN `f[3]`, y son dos preguntas distintas que hasta hoy contestaba el
mismo elemento**: «se escribe en este cajón» (de ahí salen «Medir», la ✕ y el número que se toca)
y «tiene par en el informe» (de ahí sale el círculo). Las áreas se miden con el gesto de Área y
**no** con un «Medir»: con `f[3]`, sus tres botones quedarían cableados a un prefijo **sin
oyente**, o sea muertos. Las filas que no pasan `f[9]` —todas las de los dos cajones— no cambian
en una sola propiedad. **TC-1122 (B4)**, mutación **18**.

⚠️ **SIN ÁREA TRAZADA NO SE DIBUJA EL CÍRCULO DE UNA FILA `f[9]`.** Esas filas no se pueden
**cebar** desde la app —un área no se reconstruye sin su contorno— así que con el campo cargado y
la fila vacía caerían en `solo-app`, que es **verde** y cuyo toque **borra**. **TC-1122 (A1)**,
mutación **19**.

⚠️ **EL FAC SIGUE SIN CÍRCULO**, que es la orden literal: «la FAC VD la calcula la app, sin
círculo». No lleva `f[9]`. Mutación **20** (aplicada DE MÁS).

El pie del panel decía «**No se escribe ningún campo**» y desde este lote es **falso**. Lo que
sigue siendo cierto —y es lo que el pie dice ahora— es que **medir** no escribe nada: el único
camino al informe es el círculo, con su pregunta. **TC-1122 (D1)**.

---

## 6. Imágenes y videos (TAREA 5)

### (b) Una imagen de un cuadro no muestra la barra de reproducir

Medido antes de tocar nada: con un archivo de **un** cuadro salía la barra entera —«▶ Reproducir»,
el deslizador, el contador «1 / 1» y las dos flechas de cuadro—, o sea **cuatro** controles que no
pueden hacer nada; y pasaba igual con la marca `esFija` puesta.

⚠️ **LO QUE DECIDE ES EL CONTEO DE CUADROS Y NO LA MARCA `esFija`**: esa marca la pone
`_cineAbrir` desde un **registro** (`_vEsFija`), así que un DICOM de un solo cuadro abierto del
pendrive no la trae. Mutación **27**.

⚠️ **LAS FLECHAS DE *CINELOOP* NO SE TOCAN, y es la diferencia que importa**: una importación puede
traer **varias** imágenes fijas, y esas flechas son la única forma de pasar de una a la otra.
**TC-1125 (C1)(C2)**, mutación **28** (aplicada DE MÁS).

Vive en `_cineCargarLoop`, al lado de la línea que ya esconde las flechas de cineloop con un solo
loop — que es el único lugar que corre en los dos caminos en que la imagen cambia.

### (a) Las dos ✕ rojas

**La ✕ de la biblioteca SÍ borra**, medido: los slots van de 3 a 2 a 1, el contador baja y la
celda queda como «➕ Agregar imagen»; también con el modo medición encendido.

El defecto está en **la otra**: hay **dos ✕ rojas idénticas** en la misma pantalla —mismo tamaño,
mismo rojo, mismo glifo, misma esquina— y hacen cosas distintas. Lo único que las distinguía es el
`title`, que en una pantalla táctil no se ve nunca. Y la de arriba sacaba del PDF **en silencio**,
dejando la imagen en la biblioteca de abajo: desde donde el médico mira, «la ✕ no borra».

Era la **única de su familia sin aviso** —`imgPdfTodas` avisa para el gesto de a varias y la
pastilla de cada miniatura también— así que se le pone **esa misma frase**, no un texto nuevo.
**TC-1126 (A1)(A2)**, mutación **29**. **La otra lectura posible queda declarada en L22-f.**

### (c) El 🎞 y la estrella

- **El 🎞 es INTENCIONAL y no se quita.** Marca un **cineloop**, arriba a la izquierda, en la
  ranura donde una fija muestra su **número** —un cineloop no tiene número de imagen: entra con
  `idx: -1`—. Lo agregó ECO-CONECTOR-4 cuando los cineloops empezaron a aparecer en «Imágenes
  guardadas». **TC-1126 (C1)**.
- **La estrella falta en un cineloop por diseño**: se guarda **por slot** con
  `CeiboImg.marcar(uuid, idx, …)` y un cineloop no tiene uno. Lo dice el comentario de esa rama
  desde P9 (4.1). **Un video en un SLOT —un MP4— SÍ la tiene**, medido. **TC-1126 (C2)(C4)**,
  mutación **31** (aplicada DE MÁS).
- Lo que faltaba es que la pantalla lo **dijera**: el `title` de la celda lo dice. **Cero campos
  nuevos.** **TC-1126 (C3)**, mutación **30**.

### (e) El Doppler no escribe «Vol latido»

Censado: `vol_lat` aparece cinco veces y **ninguna es una escritura** —su `<input>`, el lector del
PDF (`vPdf`), su columna de Excel y dos comentarios—. Lo que el Doppler escribe es **`hemo_vs`**
(«Vol. sistólico»), y lo que aparece al lado del campo manual es **`vauto-vol-lat`**, de solo
lectura, que la app deriva de VDFVI − VSFVI. El comentario de `viVolAutoSync` ya lo declaraba:
«el `vol_lat` MANUAL de al lado no se toca, no se espeja y sigue siendo el único que viaja al
estudio, al PDF y a la tarjeta previa al PDF».

---

## 7. Remedir (TAREA 4): el mecanismo ya existía

`_medCircEstado` devuelve `caso:'difiere'` cuando los dos números no coinciden, y de ahí salen las
tres cosas que la orden describe: el número nuevo en **rojo** (`_rojo` en `_medTablaHTML`), el
viejo chico como «**en la app: 33.0**» (`_medCircNota`) y la **pregunta** al tocar el círculo
(`medCircTocar`, rama `difiere`). **Sin botones nuevos.**

Verificado en una fila **nueva** de clase B —«VD medio»— que es lo que la orden pide:
**TC-1124**, con su control de que diciendo NO la app no cambia, y mutaciones **25** y **26**.

**Ctrl/Cmd+Z no se implementó**; su viabilidad queda evaluada en **L22-c**.

---

## 8. Lo que NO se tocó

- **Los dos botones «Visor abierto · 1 vista»** (orden expresa).
- **Las bandas de plausibilidad**: cero cortes, cero rangos nuevos.
- **El Excel del Laboratorio**: 457 columnas, mismas claves.
- **Los campos guardados**: ninguno nuevo. Lo único que entra al formulario es una **opción** de
  un `select` que ya existía.
- **Las filas de clase D** —aorta abdominal, SIVs, PPs, `gen.vel/grad/tiempo/vti`, strain por
  territorio, conducto, contracción—: sin círculo y **sin crear campos**. **TC-1121 (D2)**.
- **El strain → app**: sin círculo.
- **`docs/3d`** y la rama `respaldo-pant32`.

---

## → El lote 25 (2026-12-06) movió esto

Las tablas del **Simpson** y del **volumen de la AI** pasan a vivir **en la columna de su vista**
cuando hay **una sola** a la vista, cada fila en la columna de la vista donde se midió; la
herramienta **Área** deja de mostrar una tabla vacía de entrada; cada fila del volumen de la AI
gana su **tacho**; la **PmAD** del visor sale del dueño del informe (`pmadEstimar`) y el selector
de **PVC 5/10/15 se retiró**; y lo que se escribe al informe es **el número que la celda muestra**.
→ **`docs/mapa/l25-tablas-area-pmad-decimales.md`**
