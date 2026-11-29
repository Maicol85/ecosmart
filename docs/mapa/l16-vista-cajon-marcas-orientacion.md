# Lote 16 — la vista del cajón, las marcas por cuadro y las siete filas de orientación

Tanda del **2026-11-29**. Sello **`v20261129-0237`**, md5 **`89069c17`**. Línea base **`259dac1`**,
el cierre del lote 15, que es a la vez `origin/main`.

Este mapa es por **nombre de función y de constante**, no por línea: la línea cambia en cada
edición y el nombre no.

---

## 0. Qué se encontró midiendo, antes de tocar nada

Los tres defectos que el médico reportó se reprodujeron en HEAD y se volvieron a medir en un
worktree de **`0bdd9d8`** —el árbol anterior al lote 15— con la **misma** sonda
(`scripts/_probe_l16_t0.mjs` + su cuerpo). **Los tres dan idéntico a los dos lados: ninguno es
regresión del lote 15.** De dónde viene cada uno, por `git log -S`:

| defecto | nació en | tanda |
|---|---|---|
| D1 · el cartel de calibración sobre una imagen ya calibrada | `f8ece09` | **MEDIR-5 (B9)**, 15/11/2026 |
| D2 · la marca queda dibujada al reproducir | `26b52c8` | **P13 TAREA 1 (1k)**, 22/11/2026 |
| D3 · la diástole del VD dibujada en la sístole | `bc6e53f` | **MEDIR-5 (A8)**, 15/11/2026 |

**D2 es el único que de verdad «no pasaba antes»**, y está medido contra `26b52c8^`: ahí la tinta
del canvas de medición con el cineloop en marcha daba **CERO**, porque `_medCuadroCambio` corría
en cada cuadro. P13 (1k) la salteó —con razón: la hacía 25 veces por segundo y por vista, y eso
trababa el desplazamiento— y el **pintor** no se enteró.

### Las premisas que se cayeron

1. **D1 NO se reproduce con una sola vista.** Medido: calibrada a mano, `_medCalFalta('vel')`
   devuelve `null` y «Medir» arma el destino sin cartel. Hace falta la **segunda vista**.
2. **El defecto de D1 era DOBLE** y la orden nombraba una mitad: además del cartel, la
   **herramienta se armaba en la vista equivocada** (medido: `herrA:'vel'`, `herrB:'dist'`).
3. **El nodo que `_vSlotSync` muda es `cine-dop-slot`, no `dop-cajon`.** El cajón nace y muere
   dentro del envoltorio, y lo que viaja de una columna a la otra es el envoltorio. Preguntando
   por el cajón se lee siempre el mismo padre.
4. **Las causas de la estenosis pulmonar están TODAS en el folio 19**, no «seguí en la 20».
5. **El folio de la aurícula derecha es el 143, no el 144** —el 144 es el ventrículo derecho— y
   **lo que la fuente dice no es lo que la orden supone**: ver § 3.7.

---

## 1. TAREA 1 — la vista del cajón

### El dueño único

`_medVistaDelCajon(id)` contesta **qué vista se está midiendo** cuando el médico toca «Medir» en
una fila de un cajón. **No re-deriva la regla: LEE dónde `_vSlotSync` puso el envoltorio.** Esa
función ya decide a qué columna va cada cajón —con su pegajosidad y su desempate por
visibilidad— y corre dentro de `_dopRender` / `_d2Render`, o sea justo antes de pintar la fila
que el médico toca. Lo que se lee es la **salida** del otro dueño, no una segunda cuenta.

⚠️ **El prefijo se elige por el MÁS LARGO que empareja.** La vista A lleva prefijo **vacío**, así
que `'b-cine-der-slot'.slice(0,0) === ''` también da verdadero y una comparación ingenua
devolvería la A para la ranura de la B. Y después de `vistaCerrarUna` la única vista que queda
puede ser la del prefijo `b-`, así que tampoco alcanza con preguntar por `_vistaB`.

**Falla abierto**: ante cualquier duda devuelve `_V`, que es la conducta de antes del lote.

### El embudo

`_medArmarEnCajon(id, h)` resuelve **la pregunta y el armado en el MISMO `_vCon`**. Con dos
contextos separados la vista podría cambiar entre uno y otro, que es el cruce que la tanda cerró.
Devuelve `true` cuando mostró el cartel, o sea cuando el llamador no tiene que armar nada.

Lo consumen **los dos** cajones, cada uno con el nodo que **su** mudanza mueve:

| cajón | llamador | nodo que se lee |
|---|---|---|
| Doppler | `dopArmar` | **`cine-dop-slot`** (el envoltorio) |
| 2D | `d2Armar` | **`d2-cajon`** (ahí sí el cajón es el que viaja) |

### La vista capturada en el cartel

`_medCalCartel` captura **`const _Vc = _V`** arriba y ata el manejador de «Calibrar ahora» a esa
vista con `_vCon`. Ese botón corre cuando el médico lo aprieta, o sea **fuera de todo contexto de
vista**: sin esto, el cartel salía por la vista B y la calibración arrancaba en la A. Es la regla
escrita en el MAPA de `_vNueva` —capturar la vista ANTES de lo que espera— aplicada a un
manejador de clic.

### El aviso de arriba

`_medCalAvisoSync` **no cambió** y sigue siendo el dueño de la línea corta de `cine-cal-nota`, que
es **por vista** (`_medEl` lo resuelve con el prefijo). Lo único nuevo es que
`_medArmarEnCajon` lo llama **también cuando el armado se frena**: con el cartel en pantalla
`_medEstado` no corre y el renglón quedaba con lo que decía antes.

⚠️ **El aviso y el cartel pueden nombrar ejes distintos sin contradecirse**: el aviso describe la
herramienta **activa** y el cartel la que se está **armando**. Velocidad y tiempo son dos cosas.

### Lo medido

| escena | antes | después |
|---|---|---|
| una vista, calibrada a mano | sin cartel, destino armado | igual (no se tocó) |
| dos vistas, B calibrada, «Medir» | **cartel**, `herrB:'dist'` | **sin cartel**, `herrB:'vel'`, destino `ao.vmax` |
| dos vistas, B **sin** calibrar | cartel | **cartel** con «Calibrar ahora», sin armar nada |
| dos vistas, B sin eje de tiempo, fila de VTI | — | cartel **del tiempo**, **sin** botón |

Y el aviso sale en **`b-cine-cal-nota`** y no en `cine-cal-nota`, medido.

---

## 2. TAREA 2 — las marcas pertenecen a su cuadro

### El dueño único

`_medMarcaVisible(M)` contesta **«¿esta marca se ve en este cuadro y con el video quieto?»** y
consume `_medVideoCorriendo(V)`, que es el dueño de «el video de ESTA vista está corriendo»
(`!!(V.datos && V.datos.timer)`).

⚠️ **Con `M` en `null` contesta sólo la mitad del video**, que es como el pintor pregunta «hay
algo que mostrar»: `_medTrazoAqui(null)` devuelve `true`, así que lo único que decide es el
temporizador. **Así no hay un segundo lugar que vuelva a preguntar por el video.**

⚠️ **Cada vista decide por su PROPIO temporizador**, que es el patrón que P13 (1k) ya fijó para el
observador de `#cine-num`: con dos vistas, una puede estar corriendo y la otra quieta.

### La rama del video en marcha

`_medPintar` vuelve **antes de tocar una sola colección de medidas** y dibuja sólo lo que es de la
**imagen**: la línea del cero de la velocidad y las líneas de calibración. Este camino no borra,
no guarda y no mueve nada, así que al pausar vuelve todo.

⚠️ **La línea de calibración se queda visible, y es un SUPUESTO declarado** → `L16-a`. La regla y
la línea del cero son de la imagen y no del cuadro; esconderlas mientras el video corre le
sacaría al médico la única forma de ver con qué escala se está midiendo. Es la misma razón por la
que `medReset` las conserva y por la que no entran al almacén por cuadro.

`_lineaCero` es un **ayudante local con UNA definición y DOS llamadores** —la rama del video y el
lugar donde ya se dibujaba—: con el cuerpo copiado, el día que el rótulo o el color cambien la
línea se vería distinta según si el video está quieto o en marcha.

`cineToggle` llama a `_medPintar` al arrancar, con guarda y al final: el pintor ya corre en cada
`cineIr`, así que las marcas se esconderían solas un cuadro después; llamarlo ahí lo hace
inmediato **y medible sin esperar un temporizador**.

### El área guarda su cuadro

`_medAreaUp` empuja el área con **`loop` y `cuadro`**, el mismo par que `_contornoLargo` ya guarda
para el strain y el LARS, con el mismo dueño leyéndolo: `_medTrazoAqui`. Y el pintor filtra con
`_medAreas.filter(_medMarcaVisible)`.

⚠️ **NO lleva la excepción de «las dos juntas»** que el strain del VI y el del VD sí tienen: ahí
mirar las dos superpuestas es el punto del método —cuánto se movió el borde— y acá el pedido es
justamente lo contrario, que la diástole no se vea en la sístole.

⚠️ **Falla hacia DIBUJAR**: una marca sin cuadro —de antes del lote o restaurada— se sigue
mostrando. Es la regla que `_medTrazoAqui` ya traía escrita, y **TC-1095 (B1)** la mide.

⚠️ **El dato no se pierde**: las dos áreas del VD siguen sobreviviendo al cambio de cuadro por
MEDIR-5 (A8) y el FAC se sigue calculando. Lo único que cambia es **cuál se dibuja**.

### Lo medido

| escena | antes | después |
|---|---|---|
| línea del cuadro 0, video en marcha en el cuadro 7 | tinta **1576** | tinta **0**, con la línea todavía en `_medLineas` |
| calibración + medición, en marcha | `50.0 mm` y `37.5 mm` | **sólo** `50.0 mm` |
| pausa en su cuadro | las dos | las dos |
| dos vistas, A corriendo y B quieta | las dos dibujan | A **nada**, B **`55.5 mm`** |
| diástole del VD en el cuadro 5 | «Área VD telediastólica» | **nada** |
| sístole trazada, cuadro 5 | las dos | **sólo** la sistólica |
| de vuelta al cuadro 0 | las dos | **sólo** la diastólica, con las **dos** guardadas y FAC 40 % |

---

## 3. TAREA 3 — las siete filas nuevas de «Causas a considerar»

`ORI_CAT` pasa de **9 a 16** entradas, `ORI_FUENTES` de **7 a 8** y los globos `ori-*` de **9 a
16**. **Las nueve viejas quedan idénticas texto por texto** y ninguna fuente vieja cambió,
verificado comparando los seis campos de cada una contra `259dac1`.

Dónde está el mecanismo: `docs/mapa/l15-fallot-visor-orientacion.md` § 4. Esta tanda **no lo
toca** — agrega entradas al catálogo y al registro de globos, y nada más.

### La regla de activación, fila por fila

| fila | clave | grupo | activa cuando | dueño que contesta |
|---|---|---|---|---|
| Estenosis mitral | `em` | válvulas | cualquier grado consignado | `_oriEstenGrado('em_grado')` + `emGradoVis` |
| Estenosis tricuspídea | `et` | válvulas | cualquier grado consignado | `_oriEstenGrado('et_grado')` |
| Estenosis pulmonar | `ep` | válvulas | cualquier grado consignado | `_oriEstenGrado('ep_grado')` |
| Insuficiencia pulmonar | `ip` | válvulas | **moderada o severa** | `_oriEstenGrado('ip_grado')` |
| Trastornos sectoriales | `sect` | cavidades | al menos un segmento alterado | `_ccContr()` + `CONTR_MOTILIDAD` |
| Aurícula izquierda dilatada | `ai-dil` | cavidades | la app la clasifica dilatada | `aiVolClasificar` → `aiAreaClasificar` → `aiDiamDilatado` |
| Aurícula derecha dilatada | `ad-dil` | cavidades | la app la clasifica dilatada | `adAreaCat` |

**Ningún corte nuevo.** Cada fila le pregunta a un dueño que ya existe.

### `ORI_ESTEN_VACIO` y por qué hace falta

Los centinelas de los cuatro selectores son **distintos**: `em_grado` y `ep_grado` usan `sin`,
`et_grado` usa `sin` y la app además descarta `Sin estenosis`, e `ip_grado` usa
`Sin insuficiencia`. `_oriEstenGrado` los lee con los **mismos** centinelas con los que
`_cuadValvLineas` ya los descarta: con una lista propia, el día que un selector gane una opción la
fila diría que hay estenosis sobre un campo vacío.

⚠️ **`ip_grado` NO puede usar `_oriInsufModSev`.** Ese lector espera los códigos `'2'`, `'3'` y
`'4'` de `im_grado`, `ia_grado` e `it_grado`; `ip_grado` guarda el **texto** del grado. Es la
misma regla leída sobre otro vocabulario, no una regla distinta.

### Los trastornos sectoriales activan con `peor >= 1`

O sea con hipoquinesia, aquinesia, discinesia **o aneurisma**. El pedido nombra las tres primeras;
el aneurisma es el código 4 y es la forma más severa del mismo hallazgo sectorial, así que dejarlo
afuera habría dejado el peor caso sin orientación. **Queda declarado** → `L16-b`.

El peor segmento sale de **`_ccContr`**, que es el dueño que el Laboratorio y el informe ya usan,
y no de un recorrido propio de `contrEstado`: con dos lecturas, la orientación y el informe
firmado describirían motilidades distintas del mismo estudio.

### La aurícula izquierda pregunta a tres dueños, en el orden en que la app los prioriza

El **volumen indexado** primero —`calcAI` declara que «el volumen indexado gradúa» y lo **dice**
en la cápsula del área cuando los dos están—, el **área** después y el **diámetro** al final, que
es binario y la app lo rotula «sin grado». Publica el que contestó, con el rótulo del mismo dueño.

### 3.7 ⚠️ LA FILA DE LA AURÍCULA DERECHA: LA PREMISA DE LA ORDEN ES FALSA

La orden dice que la fuente «afirma que la dilatación refleja elevación crónica de las presiones
de llenado y disfunción diastólica del VD», en el **folio 144**. Medido:

- El **folio 144 es el VENTRÍCULO derecho**. La aurícula está en el **folio 143**.
- Lo que el folio 143 afirma es **otra cosa**: que el aumento de tamaño **puede verse en sujetos
  normales** —deportistas y varones—, incluso indexado a la superficie corporal, y que se
  considera **anormal** cuando el contexto clínico sugiere una enfermedad de fondo o cuando se
  acompaña de función auricular alterada, insuficiencia tricuspídea significativa o signos de
  presión auricular derecha elevada.

La fila lleva **sólo lo que el texto afirma**, de tres folios: el 143 (el mecanismo y los
normales), el 177 (la fibrilación auricular de larga data, con la dilatación progresiva que
aplana el anillo y produce insuficiencia tricuspídea auricular) y el 176 (la hipertensión
pulmonar con presión sistólica por encima de 70 mmHg). **No se inventó ninguna etiología** y
**el texto de la app no dice que la fuente no enumere causas**, porque la regla fija del
2026-11-04 prohíbe escribir en la app lo que una guía *no* dice. Queda declarado → `L16-c`.

### El globo

Mismo molde, mismo `dyn` y el **mismo dueño de la cita** que las nueve de arriba: `ORI_FUENTES`.
Ninguno lleva folio, clase, nivel ni conducta. Las tres estenosis y las dos aurículas estrenan
**`camaras`**; la pulmonar y la aurícula derecha reusan **`vd`**.

⚠️ **`ORI_FUENTES.vd` NO se tocó**, aunque su título esté abreviado: cambiarlo cambiaría el ⓘ de
la fila del ventrículo derecho, que es una de las nueve que la orden manda no tocar. El título
completo está en `docs/fuentes/FUENTES.md`.

### Lo medido

- `ORI_CAT` **9 → 16**, `ORI_FUENTES` **7 → 8** (sólo `camaras` nueva), `VINFO` **166 → 173**.
- **Cada fila aparece con su condición y NO sin ella**: IP leve, motilidad normal, AI con volumen
  indexado normal y AD con área normal dan **cero** filas.
- El cajón: **7 filas en 2 tablas**, las cuatro columnas, **7 globos** todos registrados, el pie
  palabra por palabra, **cero** celdas vacías, **cero controles y cero ids adentro**.
- **Censo de ids 1138 idéntico**, 812 `input[id]`, 297 `select[id]`, 29 `textarea[id]` y 381
  claves de `LAB_XLS_MAP`: **cero campos guardados nuevos** y las **457** columnas quietas.
- «Nuevo estudio» lo deja en **cero filas** con el botón oculto y sin cajón.

---

## 4. Las cuatro trampas que esta tanda pagó

1. **El fixture del Doppler era un MODO M.** Con `uy` en CM y `ux` no en CM, `_medVelBloqueadaM`
   bloquea la herramienta Velocidad **a propósito** —ahí el eje vertical es distancia— y la
   herramienta caía a Distancia: la escena no reproducía el caso del médico. El fixture lleva
   `uy: 0` (sin unidad).
2. **La escena se arrastraba de la anterior.** Las dos vistas viven en la **misma página**, así
   que la A se quedaba con la herramienta `'vel'` de la escena de arriba y entonces las **dos**
   eran dueñas posibles del cajón: el desempate caía en la activa y la medición decía que el
   arreglo no andaba sobre una escena que no era la del médico. La escena se **declara**.
3. **El nodo que se muda no es el cajón.** Ver § 0, premisa 3. El arreglo «no arreglaba nada» y la
   sonda decía que sí hasta que se midió `cine-dop-slot` en vez de `dop-cajon`.
4. **El área se empujaba a mano en la sonda.** `_medAreas.push` saltea justo la línea que guarda
   el cuadro, así que D3 seguía «sin arreglar». Se traza por su camino real, `_medTrazo` +
   `_medAreaUp`.

---

## 5. Dónde está cada cosa

| qué | dónde |
|---|---|
| el dueño de la vista del cajón | `_medVistaDelCajon`, `_medArmarEnCajon` |
| la vista capturada del cartel | `_medCalCartel` → `_Vc` |
| el dueño de la marca visible | `_medMarcaVisible`, `_medVideoCorriendo` |
| la línea del cero, con un solo cuerpo | `_lineaCero` (local de `_medPintar`) |
| el cuadro de un área | `_medAreaUp` → `loop` / `cuadro` |
| el catálogo de la orientación | `ORI_CAT`, `ORI_FUENTES`, `_oriEstenGrado` |
| los casos | TC-1093 a TC-1096 · fichas en `docs/mapa/tests-fichas-1093.md` |
| las sondas | `scripts/_probe_l16_t0.mjs`, `scripts/_probe_l16_t3.mjs` (+ sus cuerpos) |
| el barrido | `scripts/_mut_l16.py` (30 mutaciones, `--anclas` para verificarlas) |
| los folios | `docs/fuentes/FUENTES.md` → «El lote 16» |
| lo declarado | `docs/PENDIENTES.md` → `L16-a` a `L16-h` |
| los pasos manuales | `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` → `L16-1` a `L16-4` |
