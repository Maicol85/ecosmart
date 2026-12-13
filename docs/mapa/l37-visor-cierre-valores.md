# Lote 37 — el visor: adjuntar, los dos cierres, los tres niveles y el valor a nivel de estudio

Mapa de la tanda del 2026-12-12. Por nombre de función y de constante, **sin números de línea**:
la línea cambia en cada edición, el nombre no.

Línea base **`3cecfa2`** (cierre del lote 36). Lo que este lote toca vive en tres zonas:
el **encabezado del visor**, el **ciclo de vida de lo medido** y el **cartel de CeiboLink**.

---

## 1 · A1 · Adjuntar desde CeiboLink no abre el visor

**Dueño:** `dcmImgImportar`, en su bloque `if (loops.length)`.
**La compuerta:** `if (origen !== 'ceibolink') _cineAbrir(loops);`

- `origen` es el **tercer parámetro** de `dcmImgImportar`. La cadena desde el cartel es
  `clnkAdjuntarAlEstudio` → `dstAlActual` → `mediosImportar(…, 'ceibolink')` → `dcmImgImportar`.
- **La conducta no la introdujeron los lotes 33/34.** `git log -S'_cineAbrir(loops);'` devuelve un
  solo commit, `ad8d48d` del 2026-09-19. Ver `docs/PENDIENTES.md` → **L37-b**.
- **La compuerta es el ORIGEN y no un `false`**, por decisión del médico: esa misma función es la
  puerta del `<input>` del pendrive, donde abrir el visor sí es lo esperado.
- **Las fijas nunca entraban** a esa rama: la guarda es `loops.length`.
- **No toca el guardado:** `_cineEncolar`, `_cinePendientesPersistir` y `cineStripRender` viven en
  el mismo `if` y ninguno depende del visor abierto.
- **«Vista previa» del cartel no pasa por acá:** entra por `clnkPrevAbrir` y `clnkCineConvertir`,
  que llaman a `_cineAbrir(…, 'bib')`. Es un pedido explícito y quedó como estaba.

Cobertura: **TC-1190**, con su control negativo de la puerta explícita. Mutaciones **M1** y **M2**.

---

## 2 · A2 · La regla única: «—» achica un paso, «X» cierra definitivamente

**Dónde:** el marcado del encabezado dentro de `_cineAbrir`, y su cableado unas líneas más abajo.

| botón | id | dueño | qué hace |
|---|---|---|---|
| **«—»** | `cine-minimizar` *(nuevo)* | `cineOcultar` | minimiza y deja el cartelito para reabrir |
| **«X»** | `cine-cerrar-todo` | `cineDescartar` | cierra de verdad; el cartelito desaparece |
| ~~«Cerrar»~~ | ~~`cine-cerrar`~~ | — | **retirado**, con lápida en su lugar |

- **`cine-cerrar-todo` conserva su id y pasa a la X**, y no es inercia: ese nombre describe el
  cierre definitivo, que es lo que el botón hace desde hoy —hasta este lote se llamaba «cerrar
  todo» y **minimizaba**, o sea que el id mentía—. Conservarlo deja en pie los casos que lo
  nombran. Misma receta con que el lote 20 trató a `cineCerrar`.
- **`cineCerrar` sigue siendo un alias de `cineOcultar`** y **no se renombra**: la llaman
  `vistaCerrarUna`, el reset del arnés y una treintena de casos.
- **El id nuevo se verificó uno por uno contra los 35 barridos destructivos** del archivo
  (26 `id$=` y 9 `id^=`): no termina en `-aviso`, `-badge`, `-arrow` ni `-ref-fuente`, no cae en
  ninguno de los veintidós sufijos `cine-*` —ojo con `cine-maxi` y `cine-fs`, que son barridos
  **funcionales**— y no arranca con ninguno de los nueve prefijos de `limpiarCampos`.
- **Entra en `_CINE_COMPARTIDOS`** porque es del **modal** y no de una vista: sin esa entrada,
  `_medEl` lo buscaría como `b-cine-minimizar` desde la vista B y devolvería `null`.
- **El `margin-left:auto` lo lleva el PRIMERO del par**, que ahora es el «—»: con uno en cada botón
  el hueco se reparte y dejan de quedar juntos en el borde. Es el defecto que este encabezado ya
  pagó con el alternador de vista.

Cobertura: **TC-1107**, bloque (D) reescrito entero (siete condiciones). Mutaciones **M5** y **M6**.

---

## 3 · A3 · El valor de cada medida vive a nivel de ESTUDIO

**Regla del médico (12/12):** el valor vive en el botón de la medida y viaja entre las imágenes, a
nivel de estudio; **un único valor vigente por botón**; no se recuerda de qué imagen salió; **el
dibujo no viaja**; se borra **sólo** al abrir un estudio nuevo.

### 3.1 · Tres cuartas partes ya estaban

| dónde vive el valor | ya acumulaba | qué lo borraba |
|---|---|---|
| `_dop` (cajón Doppler, ~60 campos) | **sí, a propósito** — lo declara `_dopNuevo` en su primer comentario, porque la ecuación de continuidad exige medir el VTI del TSVI y el de la válvula en planos distintos. Es **global**, no por vista, y escribe con asignación directa `E[p[0]][p[1]] = v` | `_dopLimpiar` desde `cineDescartar` |
| `_d2` (cajón 2D, 19 campos) | ídem, con su mismo mapa `origen` | `_d2Limpiar` desde `cineDescartar` |
| `_simp`, `_aiv`, `_strain`, `_lars`, `_vd` | sobreviven a `medCerrarVisor` desde el 2026-09-20 | `_medSoltarSesiones` desde `cineDescartar` |
| **las cuatro áreas** | **no**: viven sólo en `V.medAreas`, que es **dibujo** y es **por vista** | `medCerrarVisor` y `medCambioDeImagen` |

### 3.2 · `cineDescartar` se partió en dos

- **`cineDescartar`** = **cerrar el visor**. Sale de solo-video y de pantalla completa, detiene,
  llama a `medCerrarVisor` en las dos vistas, **libera los píxeles** (`V.datos = null`), limpia los
  canvas, cierra la vista B y apaga los dos botones de «Visor abierto».
  **`medCerrarVisor` se queda, y no es una excepción a la regla:** lo que suelta es el **dibujo**
  —reglas, contornos, envolventes, el almacén por cuadro y las dos calibraciones— y el dibujo
  «queda en su imagen». Cerrar el visor se lleva la imagen, así que el dibujo se va con ella.
- **`cineSoltarTodo`** *(nueva)* = el **borrado total**. Empieza por `cineDescartar` —así todo lo
  que aquella garantizaba sigue garantizado mirando sólo esta— y agrega `_medSoltarSesiones`,
  `_V.aiv = null`, `_dopLimpiar`, `_d2Limpiar` y `_medAreaValLimpiar`.
  **La llaman las dos puertas del estudio nuevo:** `limpiarCampos` (por donde entran «Nuevo
  estudio», cerrar el estudio, `editarInforme` y `cargarEstudioPorId`) y `cerrarSesionReal`.
  ⚠️ **Y el reset del arnés de la batería**, que es obligatorio: ver § 6.

### 3.3 · `_medAreaVal`, el único almacén nuevo

```
_medAreaVal        // clave: estructura ('ai', 'ad', …) -> cm²   ·  GLOBAL, no por vista
_medAreaValPoner   // lo escriben los DOS únicos sitios que crean un área
_medAreaValBorrar  // lo borra el dueño único del borrado
_medAreaValLimpiar // lo vacía cineSoltarTodo, y nadie más
```

- **Global y no por vista:** es la mitad que hace que el valor cruce de A a B. Misma decisión que
  los dos cajones.
- **No es un cajón nuevo en pantalla.** Meterlas en `_d2` habría sido lo «simétrico», pero
  `_D2_GRUPOS_DATO` alimenta los botones y el título de cada sección: un grupo nuevo ahí es una
  pantalla nueva, y la orden no la pide.
- **Lo escribe el que MIDE** —el trazado (en `_medAreaTerminar`, donde el `cm2` se extrae a una
  constante para no calcularlo dos veces) y la escritura a mano (`_medAreaCorregirAplicar`, después
  del borrado, que acaba de vaciar el almacén)— así que el valor está puesto en cuanto se mide y no
  al cerrar: sin eso, medir en A y mirar la B no mostraría nada.
- **El ORDEN de `_medAreaDeEst` es la regla:** el **dibujo de esta vista primero**, el almacén
  después. Lo que el médico tiene a la vista manda, y medir escribe el almacén, así que los dos
  coinciden y no puede haber dos valores distintos para el mismo botón. Lo mide **TC-1191 (G1)** y
  lo mata la mutación **M10**.
- **`_medAreaBorrarEst` borra también el valor**, y es la mitad que hace que **borrar borre**: sin
  ella, la ✕ de la fila se llevaba el contorno y el número volvía del almacén en el repintado
  siguiente. **TC-1191 (F1)**, mutación **M9**.
- **`_medAreaEnAlgunaVista` cuenta el valor guardado**, o al reabrir el visor las dos vistas
  volverían a ofrecer su fila vacía sobre un dato que existe —lo que el ajuste del médico del 08/12
  vino a evitar—.
- **No guarda de qué imagen salió:** la regla lo dice con todas las letras.

### 3.4 · Lo que NO viaja, por criterio propio declarado

Las **dos calibraciones** (`_medCalib`, `_medCalibVel`). No son medidas con botón: son la **escala
de una imagen**, y el archivo ya tiene medido que reusarla da «un número plausible y equivocado,
sin ningún síntoma» (0,046 a 0,926 mm/px entre archivos del mismo pendrive). Los números que de
ella salieron sí sobreviven, porque ya están en los cajones. Ver `docs/PENDIENTES.md` → **L37-c**.

Las **dos áreas del VD** sí viajan, así que el **FAC** sobrevive.

### 3.5 · El choque con P13-b, RESUELTO en el lote 38: A3 gana

⚠️ **Hasta el lote 37** `_cineSoltarAlAbrir` vaciaba los dos cajones cuando `puerta === 'bib'`
—vista previa, biblioteca del estudio, «Imágenes guardadas»—, que es la decisión **P13-b** del lote
13, y A3 pedía conservarlos también por ahí. El lote 37 **no lo tocó** y escaló la decisión.

**El médico decidió el 12/12 que gana A3**, así que el **lote 38 retiró ese bloque** —tres líneas,
con lápida en su lugar—. Hoy **ninguna puerta vacía los cajones**: el valor se borra sólo al abrir
un estudio nuevo, por `cineSoltarTodo` (§ 3.3).

`puerta` **queda en la firma** aunque ya no decida nada acá: es la marca de por dónde entró el
archivo, la pasan diez llamadores y una veintena de casos, y un argumento que los llamadores siguen
mandando a una firma que no lo declara se lee peor que un parámetro declarado y sin uso. Lo que la
función sigue haciendo es salir temprano si es el **mismo** cineloop (por `_cineClave`) y cerrar la
vista B.

**Las calibraciones siguen sin viajar, y no hubo que hacer nada para eso:** las suelta
`medCambioDeImagen` —el observador de `#cine-cual`—, junto con líneas, áreas **dibujadas**,
velocidades, tiempos, VTI y el almacén por cuadro. Esta función nunca las tocó.

Cobertura: **TC-1024** `(1j)` invertido con su denominador y su control de calibración, y el bloque
**(B3)/(B4)** nuevo de **TC-1191**. Mutaciones **M1**, **M2** y **M5** de `scripts/_mut_l38.py`.
Medido en Chrome real con `scripts/_probe_l38.mjs` (A/B: 5/8 contra `3d3a65e`, 8/8 acá).
→ `docs/PENDIENTES.md` → **L37-e**.

### 3.6 · El cartel de confirmación se retiró

`cineDescartarPedir` **ya no existe** (lápida en su lugar). Su premisa dejó de ser cierta: decía
«lo que no cargaste al informe se pierde» y «esto no se puede deshacer», y desde A3 no se pierde
nada. Las dos ✕ del cartelito llaman a `cineDescartar` directo, y sus dos `title` dicen la verdad.

Cobertura: **TC-1191** (seis bloques + el control negativo), **TC-1135** adaptado, **TC-270**.
Mutaciones **M7** a **M11**.

### 3.7 · La fila del área de la AI sale en LAS DOS columnas (lote 38, L37-l)

Consecuencia directa de A3, y **decisión del médico del 12/12**: el valor de un área vive a nivel de
estudio, así que `_medAreaDeEst` lo contesta **con cualquier prefijo** —la consulta al almacén va
*después* del dibujo y *antes* del aporte de la AI, y se hace **sin** `pfxSoloAporte`, porque un
valor guardado no tiene columna—. Resultado: con dos vistas, la fila «Área de AI» sale en las dos
con **el mismo número**.

⚠️ Eso **revierte** la decisión del lote 26 (TAREA 3), que la había puesto a vivir en la columna de
su vista (`docs/mapa/l25-tablas-area-pmad-decimales.md`). Lo que **sigue** acotado por prefijo es el
**aporte** del trazo del volumen de la AI, que es otra cosa y tiene su propio parámetro.

**Cero líneas de `index.html`**: la conducta ya era ésta. Lo que el lote 38 hizo fue adaptar
**TC-1144** —su bloque `(D)`— para que la fije en vez de exigir la contraria, y **sin aflojarla**:
`(D1)` pide la fila en las dos columnas y `(D2)` pide que el **número** sea el mismo, que la versión
anterior no podía medir. Mutación **M3** de `scripts/_mut_l38.py`.
→ `docs/PENDIENTES.md` → **L37-l**.

---

## 4 · A5 · «Ampliar visor» / «Reducir visor», y sólo en el encabezado

**Dueño del rótulo:** `cineFsSync`, en su bloque de `cine-hdr-cine-fs`.

- El **texto, el `title` y el `aria-label`** del botón del encabezado se escriben ahí, **después**
  del barrido de `#cine-ov [id$="cine-fs"]`.
- **Por eso el `title` se reescribe ahí y no en el barrido:** ese barrido recorre los **dos**
  botones —el de la imagen y el del encabezado—, así que tocarlo allá se llevaría también el de la
  imagen, que por **decisión 4 del médico** conserva «Pantalla completa».
- **Y no alcanzaba con cambiar el texto:** el barrido ya le había escrito «Pantalla completa» en el
  `title` y en el `aria-label`, así que el botón habría dicho «Ampliar visor» con un globo del
  sistema diciendo otra cosa, y el lector de pantalla habría leído el viejo.
- **El `aria-pressed` no se toca:** lo pone el barrido y es correcto para los dos.
- El **marcado nace** con el rótulo nuevo: entre que el visor se dibuja y el primer `cineFsSync`,
  el médico ve ese texto.

Cobertura: **TC-1110 (A4)** adaptado y **(A5)** nuevo —el botón de la imagen conserva su `title`—.
Mutaciones **M3** y **M4**.

---

## 5 · A6 · «Solo imagen»: dos salidas, una por nivel

**Dónde:** `cineSoloEntrar`, con el molde `_cineSoloSalirBtn`, y el CSS `[data-cine-solo]`.

| botón | clase | dueño | qué hace |
|---|---|---|---|
| **«—»** | `cine-solo-min` *(nueva)* | `cineSoloSalir` | vuelve **un paso**, al nivel desde el que se entró |
| **«✕»** | `cine-solo-salir` | `cineDescartar` | cierra el visor **definitivamente** |

- **El «—» llama a `cineSoloSalir` y nada más, que es literalmente «lo mismo que Esc»:** el oyente
  de teclado (`_cineSolo.tecla`, en captura) llama a esa **misma** función, así que no hay dos
  caminos que puedan separarse. **TC-1192 (C1)** lo fija.
- **«Vuelve al nivel desde el que se entró» sale solo**, sin una línea nueva: `cineSoloSalir` pide
  salir de la pantalla completa **sólo si el modo la había pedido él** (`S.fsPedido`). Entrando
  desde el **ampliado**, la pantalla completa se queda; entrando desde la **ventana**, vuelve a la
  ventana.
- **La ✕ llama a `cineDescartar` y no a `cineSoloSalir` + `cineDescartar`:** aquella función **ya**
  sale del modo primero y de la pantalla completa después, en ese orden y con su motivo escrito —la
  capa del modo es `position:fixed` y cerrarla después dejaría una capa **negra** tapando la
  aplicación—. Llamar las dos sería la segunda copia de esa decisión.
- **El cuadradito que entra al modo (`cine-solo`) no se tocó**, ni su glifo ni su `title`. El
  **aspecto** de la ✕ tampoco: glifo, tamaño, clase y posición intactos. Lo que cambió es su
  `title`, que decía «Salir de solo el video» y hoy cierra el visor entero.
- **El 64 px del `right` del «—» sale de tres términos** escritos a mano: 12 del `right` de la ✕,
  44 de su `min-width` y 8 de separación. Así que lo que el caso mide es el **resultado**: solape
  **cero**, la misma altura y 44 px de área táctil. Si la ✕ cambia de ancho, **TC-1192 (C4b)** se
  pone rojo antes de que el médico vea dos botones encimados. Es el patrón con que el lote 24 pegó
  su ✕ al flotante.
- ⚠️ **El foco inicial pasó al «—»**, y es un filo que la orden no nombra: ver
  `docs/PENDIENTES.md` → **L37-h**.

Cobertura: **TC-1192** (cinco bloques) y **TC-1090** adaptado —su (C4) pasa de cuatro botones a
cinco, con el número **exacto** y no un mínimo—. Mutaciones **M12**, **M13** y **M14**.

---

## 6 · A4 · Un visor minimizado no bloquea los avisos — medido, no leído

`CLNK_AV_BLOQUEANTES` incluye `'cine-ov'`, y `clnkAvisoHayOtraPregunta` mide
`getBoundingClientRect().height > 0`. `cineOcultar` pone `display:none`, que da altura **0**.

**Medido en Chrome real** (`scripts/_probe_l37.mjs`, escena A4): con el visor **abierto** el
bloqueante es `'cine-ov'`; con el visor **minimizado** por el «—», el bloqueante es **cadena
vacía**, el cartel **sale** y su primer botón **responde** —el clic avanza el cartel—.
**No hubo que cambiar nada.**

---

## 7 · B2/B3 · El botón deshabilitado que se pintaba de azul

**B2 y B3 son el MISMO defecto**, y lo cerró la medición, no la lectura.

**Lo que se midió**, antes y después de ir y volver de una pregunta anidada:

```
antes   -> disabled=true, off=true,  aria-disabled="true", title="No hay ninguna nueva…", opacidad 0,45
después -> disabled=true, off=FALSE, aria-disabled=null,   title="",                      opacidad 1
```

O sea **azul y al tocarlo no hace nada**. Y «a veces gris» es el mismo botón cuando el cartel se
armó sin pasar por una pregunta anidada.

**La causa:** el estado apagado se escribía en **cuatro campos** (`disabled`, la clase
`clnk-av-off`, `aria-disabled` y el `title`) desde **tres** funciones, cada una tocando los que se
acordaba. `_clnkAvisoGuardar` guardaba **sólo** `disabled`, así que `_clnkAvisoReponer` reponía uno
de los cuatro; y `clnkAvisoAbrir` los limpia todos en cada apertura.

**El arreglo — un dueño único:**

```
_clnkAvBotonApagado(b)          // ¿está apagado?  → lo consulta _clnkAvisoGuardar
_clnkAvBotonApagar(b, motivo)   // los cuatro campos, de una
_clnkAvBotonEncender(b)         // y su contrario
```

Los usan los **cuatro** sitios que antes escribían el estado a mano: `clnkAvisoAbrir`,
`_clnkAvisoApagarBotones`, `_clnkPreguntarQue` y `_clnkAvisoReponer`. Y `_clnkAvisoGuardar` guarda
ahora `off` **y** `motivo`.

- **El `title` viaja con el apagado** porque el motivo es parte del estado: hay dos motivos
  distintos en la app —«No hay ninguna nueva» y «Esperá a que termine el envío»— y un botón que no
  puede hacer nada tiene que decir **por qué**.
- **La opacidad la pone la CLASE** y no una propiedad en línea: con un `style.opacity` escrito a
  mano habría dos dueños del mismo píxel.
- **B2 no era el visor:** ver § 6.

**B1 y B4 quedan como están**, por decisión expresa del médico:
`docs/PENDIENTES.md` → **L37-f** y **L37-g**.

Cobertura: **TC-1193** (cuatro bloques, con control negativo). Mutaciones **M15**, **M16**, **M17**.

---

## 8 · El reset del arnés — obligatorio, y casi un defecto grave

El reset de `scripts/test_clinico.mjs` usaba `cineDescartar` **justamente porque** necesitaba que
se fueran también «sus medidas en el cajón». Con A3, eso dejó de pasar, así que el reset habría
dejado al caso siguiente heredando los dos cajones, las cuatro sesiones y el almacén de áreas del
anterior: **contaminación intermitente entre casos**.

Hoy llama a `cineSoltarTodo`, con **tres escalones de respaldo** para los A/B contra árboles
anteriores (`cineSoltarTodo` → `cineDescartar` → `cineCerrar`).
Ver `docs/PENDIENTES.md` → **L37-i**.

---

## 9 · Herramientas de este lote

| archivo | para qué |
|---|---|
| `scripts/_probe_l37.mjs` + `scripts/_l37_cuerpo.js` | las cuatro escenas en Chrome real contra el conector falso: A1 con su control negativo, A4, B2/B3 y la medición del lote 38 |
| `scripts/_mut_l37.py` | el barrido de mutaciones, con el motor del lote 34 (fsync, relectura del md5, verificación del ancla, anclas únicas antes de correr) |
| `scripts/_guardia_backticks.py` | los acentos graves sin escapar dentro del cuerpo de un caso. ⚠️ **Su filtro de escapados es obligatorio:** ver `docs/PENDIENTES.md` → **L37-j** |

---

## 10 · Los casos

| caso | qué fija |
|---|---|
| **TC-1190** | A1: adjuntar desde CeiboLink no abre el visor, el cineloop entra igual, y la puerta explícita sigue abriendo |
| **TC-1191** | A3: el valor a nivel de estudio por los cuatro caminos, el dibujo que no viaja, el orden dibujo-antes-que-almacén, el estudio nuevo que sí borra, y borrar que borra |
| **TC-1192** | A6: los tres niveles, las dos salidas, el foco en la reversible, el dueño compartido con Esc y la medida que sobrevive |
| **TC-1193** | B3: el dueño único del apagado a través de una pregunta anidada |
| TC-1107 | A2 (bloque D reescrito): la regla única de los dos botones |
| TC-1110 | A5: el rótulo del encabezado y el `title` del botón de la imagen |
| TC-1090 | A6: cinco botones en la capa, su geometría y su foco |
| TC-1135 | A3/decisión 3: la ✕ del cartelito cierra sin preguntar y los valores sobreviven |
| TC-270 | A3: cerrar el visor borra los píxeles y conserva lo medido |
