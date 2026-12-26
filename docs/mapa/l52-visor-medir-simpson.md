# Mapa — lote 52 (2026-12-26): «Medir» persistente, círculos en las áreas, la tabla de Simpson desde el inicio y un solo «Guardar en biblioteca»

> Cuatro reglas que el médico pidió mirando el visor real en Safari, después de recibir varias
> imágenes del ecógrafo y medirlas una tras otra. **Línea base `d0ba879`** (sello
> `v20261225-2112`, md5 `584b96c0`). **Sello de cierre `v20261226-0214`, md5 `a1a8e2c7`.**

---

## 0 · El censo, que es lo primero que la orden pedía

**En QUÉ visores existe el modo de medir: en UNO solo.** El visor de cineloop e imagen fija
(`#cine-ov`) es el único que tiene medición; el visor de imágenes de «Imágenes guardadas»
(`#ig-imgv-ov`) **no mide** — su botón «📏 Medir» abre el otro (lote 41).

**POR QUÉ CAMINO se cambia de imagen:**

| gesto | dueño | a dónde va |
|---|---|---|
| triángulos ◀ ▶ del visor de cineloop | `_cineNavIr(±1)` | modo `estudio` → `medFijaAbrirIdx` → `_cineAbrir`; modo `galeria` → `_igGalIr` |
| triángulos del visor de imágenes | `igVisorIr(±1)` → `_igGalIr` | el visor que corresponda al destino |
| teclas ← → **en el visor de imágenes** | el mismo `igVisorIr` (lote 49) | ídem |
| teclas ← → **en el visor de cineloop** | `cineCuadro(±1)` | **cambian de CUADRO, no de imagen** |
| tocar otra miniatura de la tira | `medFijaClic` → `medFijaAbrirIdx` | `_cineAbrir` |

⚠️ **O SEA QUE LAS TECLAS ← → NO CAMBIAN DE IMAGEN EN EL VISOR QUE MIDE**: ahí son cuadro
anterior y siguiente, y tienen otro dueño. Lo que el médico llama «la flecha» en el visor de
medición son los **triángulos**.

**Los dueños únicos de cada conducta de este lote:**

| conducta | dueño único |
|---|---|
| si la medición se apaga al abrir/pasar de imagen | `_cineAbrir` (una sola puerta para los cuatro caminos) |
| soltar la herramienta sin apagar la medición | `_medSoltarHerr` |
| el modo mínimo y el rótulo del botón | `_vModoSync`, derivado de `medOn` |
| qué escucha el canvas | `_medManejador` |
| el estado y el color del círculo de una fila | `_medCircEstado` → `_medCircHTML` / `medCircTocar` |
| el estado y el color del círculo de la terna | `_simpCircEstado` → `_simpCircHTML` / `medSimpCircTocar` |
| si una fila lleva círculo | el `f[9]` / `f[3]` + `f[11]` de `_medTablaHTML` |
| la tabla de Simpson (pantalla y canvas) | `_simpFilasTabla` + `_simpTablaHTML` |

**Dónde más aparecen «Guardar en biblioteca», «Incluir en PDF» y «Limpiar»** — y por qué el
cambio **no** se extiende (es el **L52-b** de la orden):

| lugar | botones | dueño | ¿comparte con Simpson? |
|---|---|---|---|
| tabla de Simpson | `cine-simp-limpiar-u`, `cine-simp-bib-u`, `cine-simp-pdf-u` | `_simpUniBotones` | — |
| diana del strain / LARS | `cine-str-limpiar`, `cine-str-bib`, `cine-str-cap` | `medStrainCapturar` + `_strBullsCanvas` | **NO** |
| medidas múltiples (los dos cajones) | `data-*-acc="limpiar"` y `"guardar"` | `_medAccionesHTML` + `medGuardarMedidas` | **NO**, y además ahí **no hay** un segundo botón de PDF |

---

## 1 · «Medir» queda prendido al cambiar de imagen (punto 1)

**Lo que había, medido:** `_cineAbrir` apagaba la medición **siempre**, con un
`_vTodas().forEach(… if (_medOn) medToggle())`. Esa es la decisión de Maicol del **2026-10-01**
—«el visor abre en modo mínimo, SIEMPRE»— y su propia nota declara que «siempre» incluye el
reabrir y el cambio de archivo desde la tira. Como el paso de los triángulos **reabre por la
misma puerta**, pasar de imagen apagaba el botón.

**Lo que cambia:** `_cineAbrir` distingue **abrir** de **dar un paso**:

```
const _pasoDeLista = !!(nav && nav.paso);
if (_pasoDeLista) → _medSoltarHerr() en cada vista que estuviera midiendo
else              → medToggle() en cada vista que estuviera midiendo   // lo de siempre
```

- La marca viaja **en `nav`**, el tercer argumento que el lote 41 puso: `_cineAbrir` reescribe
  `_cineNav` en **cada** apertura, así que no puede sobrevivir a una apertura que no la puso —
  que es lo que `_V.esFija` y `_clnkPorConfirmar` ya pagaron.
- La ponen **tres** sitios: `_igGalIr` (incondicional: sus dos llamadores son triángulos),
  `medFijaAbrirIdx(idx, paso)` y `medImagenAbrir(idx, paso)`. Los otros doce llamadores la
  dejan en falso.
- **No enciende nada**: `_medOn` sólo se **conserva**. Con el visor cerrado ya era falso.

**`_medSoltarHerr`** es el dueño único de «soltar la herramienta sin apagar la medición»:
`_medHerr = ''`, `_medTrazo = null`, `_medPuntos = []`, `_medHerrVolver = null`.

⚠️ **`medHerr` PASA A ADMITIR LA CADENA VACÍA, Y ES UN VALOR MÁS, NO UN SEGUNDO ESTADO.** Las
~60 lecturas son comparaciones `=== 'x'` que con `''` dan falso; los dos índices por herramienta
(`_MED_GRUPO_DE`, `_MED_HERR_ARRASTRE`) devuelven `undefined` y sus llamadores ya tratan eso como
«ninguna»; `_medSideRender` no pinta ningún botón activo. Un booleano «sin herramienta» al lado
habría sido un dato que puede quedar en desacuerdo con `medHerr`.

⚠️ **`medGrupo` NO SE TOCA**: es lo que gobierna cuál de los dos cajones se ve
(`_dopGrupoAbiertoEnAlguna`), y vaciarlo escondería las tablas de medidas justo cuando el médico
pasa a la imagen siguiente a seguir midiendo. La orden habla de la HERRAMIENTA.

⚠️ **SIN HERRAMIENTA EL CLIC TODAVÍA CALIBRA**, y esa línea es la que cumple «si la imagen nueva
necesita calibración manual, el aviso de calibrar sigue como hoy»:

```
if (!_medHerr) return _medCalibrando ? _medClic : null;   // en _medManejador
```

Sin ella, `medCambioDeImagen` → `_medAutoCalibrar` enciende `medCalibrando`, el panel pide los
dos puntos y **el clic no los toma**. Lo mata la mutación 08.

⚠️ **Y `_MED_COMO` GANA LA FILA `''`**: esa tabla es el dueño del texto «cómo se mide», y
`_medComo()` cae a `dist` para cualquier clave que no conozca — o sea que sin esa fila el panel
decía «Hacé clic en dos puntos para medir» con la barra sin ninguna herramienta prendida.

**Lo que NO cambia, y queda declarado (`L52-c`):** abrir **otro archivo desde la tira** con la
medición prendida **la sigue apagando**. La orden nombra las flechas; la decisión del 2026-10-01
sigue valiendo para las puertas que abren, que es donde su razón —la pantalla chica— se sostiene.
Lo fija **TC-1257 (B3)(B4)** y lo mata la mutación 07, aplicada DE MÁS.

---

## 2 · Las cuatro áreas con círculo desde el principio (punto 2)

**Lo que había:** las filas de Área de AI, Área de AD y las dos fases del VD pasaban `f[11]` en
**verdadero**, que es la guarda «sin valor medido no se dibuja el círculo». Su motivo escrito era
que, con el campo del informe cargado y la fila vacía, el estado es `solo-app` → **VERDE**, y
tocar ese verde **borraba** el campo.

⚠️ **ESE MOTIVO YA NO EXISTE, Y ES LO QUE HACE QUE EL CAMBIO SEA SEGURO.** El **lote 44
(L44-c)** cerró esa puerta: hoy la rama `e.ok` de `medCircTocar` **no escribe nada** —avisa que
el valor ya está y manda a editar el campo en el informe—. Verificado leyendo esa rama y medido
en Chrome: con la fila vacía, el campo en 21,5 y el círculo verde, el toque contesta «ya está en
el informe, para cambiarlo o sacarlo editá ese campo» y el campo **queda intacto**.

**La regla es la MISMA que la de las demás filas, y es lo que la orden pedía que se dijera:**

| fila | campo del informe | estado | color | qué hace el toque |
|---|---|---|---|---|
| vacía | vacío | `vacio` | **ROJO** | dice que el informe no lo tiene |
| vacía | cargado | `solo-app` | **VERDE** | dice que ya está y manda a editar el campo; **no borra** |
| con valor | vacío | `cargar` | ROJO | lo carga |
| con valor | distinto | `difiere` | ROJO | pregunta si sustituir |
| con valor | igual | `igual` | VERDE | dice que ya está |

Lo único propio de un área es que el renglón «en la app: X» **no es un botón**:
`_medAppAFilaPosible` contesta que no, porque un área no se puede cebar sin inventar su contorno.

⚠️ **EL MECANISMO `f[11]` NO SE RETIRA**: hoy **ninguna fila del archivo lo pasa**, y queda
disponible para la próxima fila que no se pueda cebar y cuyo verde sí pueda hacer daño.

⚠️ **EL FAC DEL VD SIGUE SIN CÍRCULO**, que es la orden de siempre: no lleva `f[9]`. Lo fija
**TC-1258 (E1)(E2)** —con su denominador, que el barrido obligó a poner— y lo mata la mutación
10, aplicada DE MÁS.

⚠️ **Y NO SE REPONE LA TABLA VACÍA DE CUATRO FILAS que el lote 25 sacó**: la fila sigue
apareciendo sólo cuando su estructura está elegida o ya tiene valor. Lo que entra es el círculo.

### El globo que prometía un borrado que ya no pasa (`L52-g`)

`_medCircHTML` decía, en su rama `e.ok`, «Tocá para BORRARLO del informe (el número queda acá)»
— **falso desde el lote 44**. Hoy dice «Para cambiarlo o sacarlo, editá ese campo en el informe»,
que es **palabra por palabra** lo que el toque contesta. Se arregla en esta tanda porque el punto
2 lo pone a la vista en cuatro filas más. **El globo del Simpson NO se toca**: ahí `e.ok` **sí**
borra los tres campos, así que su texto es cierto.

---

## 3 · La tabla de Simpson visible desde que se toca «Simpson» (punto 3)

**Lo que había:** `_simpTablaHTML` devolvía **cadena vacía** sin filas ni parciales, así que el
panel se abría con el texto de salvedades y los botones, **sin tabla**.

**Lo que cambia:** con `vacia` —ni filas ni parciales— y **sólo** en la tabla integrada del medio
(`soloPfx == null`), se dibuja el encabezado y **una** fila de guiones.

- **UNA fila y no tres**: su rótulo es el de la ventana de destino (`_simpDestino` +
  `_simpNombre`), o sea **el mismo con el que su fila definitiva va a aparecer** — el mismo
  criterio con que `_simpFilasParciales` nombra un parcial. Esto **no** repone la tabla vacía de
  cuatro filas de las áreas: allí eran cuatro estructuras independientes.
- **Sólo en la del medio** (`L52-e`): la columna de cada vista publica las filas de SU ventana
  (lote 25), así que una tabla vacía por columna prometería dos resultados donde hay uno.
- **No hace falta compuerta de herramienta**: el único llamador sin prefijo es `_simpUniPintar0`,
  que ya sale temprano por `_simpUniHerrActiva()` y `_simpUniHay()`.
- El pie gana **una** frase, sólo en ese estado: «Trazá la diástole y confirmá con «Listo»:
  aparece el VFD. Al confirmar la sístole aparecen el VFS, el volumen de eyección y la FEVI.»

### El círculo de la tabla vacía

`_simpCircEstado` devolvía `null` —«esta fila no lleva círculo»— cuando la terna no estaba
completa. Hoy devuelve `{ ok:false, caso:'vacio' }`, que es **el mismo caso `vacio`** que
`_medCircEstado` da para una fila sola sin valor: **ROJO**, y tocarlo no escribe nada.

⚠️ **NO CAMBIA UNA LETRA PARA LAS FILAS QUE YA EXISTÍAN**: `_simpFilasVivas` sólo emite pares
**completos** y las guardadas no dibujan círculo, así que esa rama no se alcanzaba desde ninguna
fila de la tabla.

⚠️ **LA COMPUERTA NO SE MUEVE**, que es la regla vigente: `vacio` es `ok:false` y
`medSimpCircTocar` no tiene camino de escritura para él. Un **parcial** sigue sin círculo
—mutación 17, DE MÁS— y no se integra al informe.

### `L52-a` — el círculo YA ERA la compuerta

La orden pedía leer cómo se integra hoy Simpson al informe y, si el par completo iba solo,
convertir el círculo en compuerta. **Medido: no hacía falta.** `_simpEscribirFEVI` —el único
escritor de `fevi` y `fevi_met` del Simpson— tiene **tres** llamadores: `medSimpCircTocar` (el
círculo), `medSimpsonIntegrar` y `_vBiplanoIntegrar`, que desde el lote 22 son **caminos
programáticos sin botón**. Confirmar un par **no escribe nada**: TC-1259 (B3) y (C2) lo miden —
con el par completo el informe sigue sin FEVI hasta que el médico toca el círculo.

---

## 4 · Un solo «Guardar en biblioteca» (punto 4)

**Las dos mitades, medidas antes de tocar nada:**

| botón | qué hacía | con el estudio sin guardar |
|---|---|---|
| `cine-simp-pdf-u` «📄 Incluir en PDF» | `medSimpsonTablaPDF` → `_dcmImgReservar` + `imgCompressLoad`: la tabla entra como imagen a las del estudio | **funciona** (slots 2 → 3, sin ningún cartel) |
| `cine-simp-bib-u` «💾 Guardar en biblioteca» | `medSimpsonTablaBiblioteca` → `_docGuardarEnBiblioteca` → `_bibGuardarJpeg`, con la compuerta `_cinePuedeGuardar` | **no**: cartel «Todavía no se puede guardar en el estudio» |

- El primero pasa a llamarse **«💾 Guardar en biblioteca»** y **conserva su id, su marca
  `data-simpu` y su función**. El id **no** se renombra: tres condiciones de la batería lo piden
  por id exacto, y lo que identifica al botón es lo que hace, no su etiqueta.
- El segundo **se retira**. `medSimpsonTablaBiblioteca` **no**: es el camino programático —igual
  que `medSimpsonIntegrar`— y TC-239 la llama directo.
- **No se agrega ningún aviso nuevo**: el único cartel de ese camino se va con el botón que lo
  producía, y el `toast` de confirmación es el que ya estaba.

⚠️ **EL BLOQUE DE SALIDA DEL GUARDADO VIEJO SE RETIRA (`L52-d`)**: el renglón «📋 Guardada en los
archivos del estudio» con «🗑️ Eliminar» (`cine-simp-del`) y «📄 Incluir en PDF»
(`cine-simp-pdf2`) sólo aparecía después de ese guardado, o sea colgado del botón que se va — UI
inalcanzable desde la pantalla. Sus dos funciones y su ruteo en el oyente delegado **quedan**.
`_simpUniDocId` también: lo sigue escribiendo la función y lo sigue leyendo `_simpUniHerrActiva`.

⚠️ **«LIMPIAR» NO CAMBIA, Y ES COHERENTE (`L52-f`)**: borra la tabla guardada con el estudio
(`simpson_manual`) y los trazados de la sesión, que son **los datos**; el botón que queda
**exporta una imagen**. Son dos objetos distintos y cada tooltip dice exactamente lo suyo. Que
«Limpiar» borrara además la imagen exportada sería que un botón de la tabla saque una imagen de
la grilla del estudio, que es lo que hace la ✕ de esa grilla.

---

## 5 · Cobertura

**TC-1257 a TC-1260**, los cuatro rojos contra `d0ba879` por **9, 6, 6 y 3** condiciones
**medidas** —ninguno por su guarda— y los cuatro con su denominador en verde a los dos lados.
Las fichas, en `docs/mapa/tests-fichas-1257.md`.

**Adaptados CINCO** que afirmaban la conducta anterior, los cinco verdes en el árbol vivo y **rojos
contra la base**: **TC-239** («está el botón de biblioteca» → ya no está, y el que queda se llama
«Guardar en biblioteca»), **TC-245** (`nBib === 1` → `0`), **TC-1099 (D3)** («los cuatro botones» →
los tres que quedan, y el retirado no volvió), **TC-1137 (A3)** (los cuatro botones dentro de la
columna → los tres, sin el retirado) y **TC-1153 (A2)(D2)** (la fila de área **sin** círculo
mientras esté vacía → **con** círculo rojo).

⚠️ **TRES DE LOS CINCO LOS DESTAPÓ LA PASADA COMPLETA, NO LA LECTURA**, y dos de ellos **fallaban
también aislados** —o sea que eran rojos de este lote y no colateral de lote—: TC-1137 y TC-1153.
El tercero, **TC-1189**, **pasa aislado**: es colateral de lote y no una regresión.
⚠️ **Y TC-1137 SE ADAPTÓ MAL LA PRIMERA VEZ.** Bajarle el número a «3 o más» lo dejaba **VERDE
contra la base**, porque con cuatro botones esa comparación también pasa — y un adaptado que no se
pone rojo contra la base **no mide el cambio**, que se lee igual que «no hay cobertura». Hoy exige
**tres exactos** y que el retirado no esté entre ellos: medido, base **4** con el retirado adentro
(`cine-simp-reset-u, cine-simp-bib-u, cine-simp-limpiar-u, cine-simp-pdf-u`), vivo **3**.
⚠️ **TC-1153 ES EL QUE MÁS ENSEÑA**: su condición (A2) exigía que la fila de área **no** llevara
círculo vacía, y su motivo escrito era, textual, «un verde al lado de un guion borraría el campo».
Ese motivo **es el mismo** que la guarda `f[11]` tenía, y **el lote 44 lo cerró**. Un caso que
guarda su razón por escrito es el que avisa cuándo esa razón caducó.

### La suite completa

**1240/1268**, medida sobre el árbol **ya sellado**, con el md5 de `index.html` **idéntico** antes y
después —`a1a8e2c7`— y verificado **lote por lote** por el corredor: «lotes con el md5 cambiado:
ninguno», **64 de 64 corridos**. **Los cuatro casos nuevos, los cinco adaptados y `TC-753` salieron
verdes en la pasada completa**, no sólo aislados: verificado uno por uno en el log.

⚠️ **LOS 28 ROJOS SON LA LÍNEA BASE EXACTA: CERO ROJOS NUEVOS.** **Dieciocho del pendrive**
—`TC-180` a `TC-197`—, con `/Volumes` listando sólo `Macintosh HD`, o sea que `DISK_IMG` **no
estaba montado** y los dieciocho miden sobre un denominador vacío: **no son cobertura** en esta
pasada. **`TC-1199`**, que también cae por su denominador. **`TC-376`, `TC-406` y `TC-574`**
—three.js por CDN con SRI que no bajó: es red y no código—. Y **`TC-706`, `TC-899`, `TC-900`,
`TC-957`, `TC-958` y `TC-1004`**, los seis preexistentes. Las cuentas cierran: **1240 + 28 = 1268**.
⚠️ **Y `TC-1013` SALIÓ VERDE**, que es la moneda de 1 en 10 que el lote 50 midió.

⚠️ **UN LOTE SE CORTÓ —el 25, por 300 s sin que el log creciera— PERO SUS 20 CASOS CORRIERON Y
PASARON**: el corredor publicó «cierre del lote 25 — 20/20 ✓» **antes** del corte, así que lo que no
terminó fue el proceso y no la medición. Es la trampa del arnés que no sale, ya escrita en esta
casa.

⚠️ **LA PRIMERA PASADA DIO 1237/1268 CON 31 ROJOS**: los tres de más son los de arriba, y la pasada
se rehízo **entera** después de adaptarlos.

**Barrido: 20 mutaciones dirigidas, 20 MUERTAS** sobre el árbol ya sellado, en un worktree y
nunca sobre el árbol vivo, cuyo md5 quedó idéntico antes y después. **Seis de las 20 no
revierten nada: aplican el arreglo DE MÁS** —entre ellas el verde que vuelve a borrar el campo
(revierte L44-c) y el parcial que gana círculo—.

⚠️ **TRES SOBREVIVIERON EN LA PRIMERA PASADA Y LAS TRES ENSEÑARON ALGO DISTINTO:**
1. **La mutación de `medFijaAbrirIdx` era INERTE para la escena**: esa función tiene **dos**
   salidas y cada una arma su propio `nav` —la del archivo con original DICOM y la del slot sin
   original, que delega en `medImagenAbrir`—, y con slots de puro `dataURL` el caso recorría sólo
   la segunda. Se cerró registrando la imagen del medio como fija DICOM **sin regiones**, así que
   el paso 1 → 2 entra por una puerta y la vuelta 2 → 1 por la otra. Hoy las dos mueren.
2. **El control negativo medía sobre un escenario donde no podía fallar**: (B1) abre desde la
   tira con el visor **cerrado** y la medición ya apagada, así que «sigue apagada» se cumple haga
   lo que haga la rama. El control de verdad es (B3)(B4): abrir otro archivo con la medición **ya
   prendida**.
3. **El FAC contaba sobre un denominador vacío**: su fila no existe hasta tener las **dos** áreas
   del VD, y `every` sobre un arreglo vacío da **verdadero**. Hoy se siembran las dos áreas por el
   dueño del almacén y se exige primero que la fila exista.

⚠️ **Y UNA TRAMPA DE LA CASA SE VOLVIÓ A PAGAR DOS VECES**: un **acento grave** dentro de un
comentario mío en el cuerpo de un caso tiró `SyntaxError: missing ) after argument list`
apuntando al `caso(` de **otro** caso; sólo lo caza `node --check`. Y una **expresión regular con
barras invertidas** dentro de un template literal **mide otra cosa en silencio** —`\s` pasa a ser
`s` y `\(` a `(`—: se reemplazó por un `indexOf`.

---

## 6 · Lo que NO se pudo probar

**Code no puede manejar Safari**, que es donde el médico vio todo esto. Lo que se midió es Chrome
sin cabeza (Playwright y el arnés CDP de la casa) a 1440 px. **Lo que el médico tiene que mirar en
Safari**, en este orden:

1. Con la medición prendida, tocar el **triángulo ▶** del visor: el botón tiene que seguir
   diciendo **«✕ Salir de medición»** y **ninguna** herramienta tiene que quedar pintada.
2. En la imagen nueva, elegir una herramienta y medir: el trazo tiene que caer donde se toca.
3. Si la imagen nueva **no trae escala**: el aviso de calibrar arriba, y **dos toques** sobre la
   regla del ecógrafo tienen que abrir el cuadro de los milímetros.
4. Las filas de **Área de AI / AD / VD diástole / VD sístole**: el circulito tiene que verse
   **rojo** apenas se toca el botón de la estructura, sin medir nada.
5. **Simpson**: la tabla tiene que aparecer **vacía con guiones** apenas se toca, y llenarse al
   confirmar cada fase con «Listo».
6. En la tabla de Simpson tiene que haber **un solo** «💾 Guardar en biblioteca» y **ningún**
   «Incluir en PDF», y tocarlo con el estudio **sin guardar** no tiene que abrir ningún cartel.
