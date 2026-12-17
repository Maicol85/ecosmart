# Lote 44 — carteles cortos, importadores por contenido, la tabla de medidas, las capturas a la biblioteca y el semáforo de la escala

Mapa de la tanda del **2026-12-17**. Por nombre de función y de constante, no por línea.
Línea base `695b9c3`; cinco commits, uno por parte.

---

## 1. Los carteles cortos (PARTE 1)

**La regla:** una línea que dice el problema + una línea que dice qué hacer. El detalle técnico,
detrás de un ⓘ. Nunca píxeles, bytes, coordenadas ni nombres internos. Cada texto, una sola vez.

| Qué | Dueño |
|---|---|
| «Esta imagen no trae la escala de tiempo…» (THP, TDE y VTI) | `MED_SIN_TIEMPO`, una constante única que leen las dos ramas de `_medCalFalta` (`vti`/`thp` y `tiempo`/`fc`) y los dos rechazos por punto (`_medTiempoClic`, `_medThpClic`) |
| el veredicto por archivo del importador | `_no(i, 'no es una imagen ni un video.')` en `mediosImportar` — sin los primeros bytes ni el tipo del contenedor |
| que el resumen no repita el mismo rechazo | la marca `detalla` del llamador: `dstAlActual` pasa `{pos, total, detalla:true}` y el bloque de `_dstAviso` se calla |
| el texto de la tarjeta «Archivos del estudio» | el literal de `cineStripRender` — ver § 5 |
| después de capturar | el `toast` de `_capturaALaBiblioteca` (se aplicó en la PARTE 4: ver L44-a) |

⚠️ **`accion: null` NO se tocó en ninguna de las dos ramas**: la escala de tiempo sigue sin poder
calibrarse a mano, que es lo que el pedido deja fuera de alcance. Lo único que cambió es el texto.

⚠️ **El rechazo por punto distingue por DENOMINADOR y no por un segundo texto**: si el archivo
declara alguna zona con el eje X en segundos, el cartel dice «Tocá dentro del trazo»; si no declara
ninguna, dice `MED_SIN_TIEMPO`. Con un solo texto, «tocaste al lado» y «este archivo no sirve» se
leían igual.

## 2. Los importadores reconocen el contenido (PARTE 2)

- **`_dstEsRespaldoEco(f)`** — lee **2 KB** del comienzo con `f.slice(0, 2048).text()` y devuelve
  `'backup'` (trae `_ecosmart_backup`), `'json'` (empieza con `{` o `[`) o `''`.
  ⚠️ **Los 2 KB no son una optimización**: un respaldo completo pesa decenas de MB y leerlo entero
  para decidir si es un respaldo haría caer la pestaña.
- **La oferta** vive al final de `mediosImportar`, con guardas de bloque
  (`typeof importarInformesJSON === 'function'`, etc.) y **sólo** fuera de una tanda (`!tanda`):
  `preguntaProp('Esto es un respaldo de EcoSmart', …, 'Importar como estudios')` →
  `importarInformesJSON(respaldos[0].f)`, que es **el camino de siempre**, con su modal de
  confirmación, su cuenta y su «omitir duplicados». Con dos o más, un cartel corto (**L44-c**).
- **El camino inverso**: `importarInformesJSON` es `async` y arranca con una guarda de 132 bytes
  por `_firmaArchivo`; si reconoce una imagen, un video o un DICOM, dice qué es con `_DST_QUE_ES`
  y manda a «Importar imágenes y videos».
  ⚠️ **Se lee `window._DST_QUE_ES` y no el `const` pelado**: vive en otro bloque `<script>`, y un
  `ReferenceError` ahí se llevaría puesto el importador entero.

## 3. La tabla de medidas, una sola regla (PARTE 3)

**La regla:** desde la tabla y desde «Borrar» sólo se quita **lo medido en la imagen**. El valor
que está en el campo del informe **no se toca desde ahí**.

- **`_medXQuitar(campo, origenPrevio, poner, marcar)`** es el dueño único: si la fila **no** venía
  de la app, repone en la tabla el valor que el informe tiene y la marca con origen `'app'`.
  Lo llaman `d2Borrar` y `dopBorrar`, cada uno con su `poner` —el de Doppler pasa por
  `_dopNormalizar`, que respeta la banda de plausibilidad—.
  ⚠️ **`d2Borrar` lee `_d2Origen(campo)` ANTES de borrarlo**: después ya no se sabe de dónde venía.
- **`_medCircNota`** ahora emite también con `caso === 'solo-app'`, que es lo que deja la fila en
  «—» **con** la leyenda «en la app: X» (punto 3).
- **`medCircTocar`** con el círculo verde ya **no escribe**: avisa que el valor ya está en el
  informe y que se cambia desde el informe. Es lo que cierra el estado inconsistente del punto 5.
- **Punto 7 — la etiqueta**: `_medEtiqVaciar()`, llamada desde `medCapturarConMedicion`,
  `cineCapturar` y `medCambioDeImagen`.
  ⚠️ **No va en `medCapturar`**: `cine-med-cap` está cableado **directo** a
  `medCapturarConMedicion`, así que una captura por esa puerta no pasaría por el ruteador.

**Lo que quedó afuera: el punto 4.** Ver `docs/PENDIENTES.md` → **L44-b**.

## 4. Las capturas van a la biblioteca (PARTE 4)

- **`_capturaSlotDestino()`** — devuelve el índice donde **insertar**, o `-1` para «al final».
  El origen sale de `_cineNav` (`{tipo:'estudio', i:<slot>}`), que lo ponen las dos puertas de la
  grilla: `medFijaAbrirIdx` y `medImagenAbrir`. Un video, un cineloop o un DICOM de la tira no
  tiene slot → al final (punto 2).
  ⚠️ **Saltea las capturas ya pegadas al origen** (`origen === 'visor'`) para que dos capturas
  queden en orden de captura; insertar siempre en `base + 1` pondría la segunda **antes**.
- **`_capturaALaBiblioteca`** hace el `splice(_dest, 0, null)` y llama a
  `imgCompressLoad(blob, idx, 'visor')`.
  ⚠️ **Insertar es seguro por construcción**: el único índice de slot que vive entre dos turnos es
  `_cineNav.i`, que es el **origen** y vale menos que `_dest`. `infMinCapturas`, `infMinEsquemas`,
  la grilla y el arrastre lo recalculan en cada repintado.
  ⚠️ **`noPdf` y la calidad NO se deciden acá**: los pone `imgCompressLoad` en su puerta única por
  el origen, y `'visor'` ya nacía fuera del PDF desde **P9 · 1.4**.
- **La red de seguridad se da vuelta y queda más fuerte**: el slot **no** exige
  `_cinePuedeGuardar()`, así que el cuadro queda en el estudio con el toggle apagado — que es donde
  la ruta vieja dependía de su respaldo.
- **Punto 5, la escala heredada**: `_capturaEscalaDeOrigen()` → `{mmPorPx, w, fuente}` o `null`;
  se anota en `slot._medEscHered`; `medImagenAbrir` la pega al **loop** (`loop.escHered`);
  `_medEscHeredAplicar()` la pone, colgada de `_medAutoCalibrar`.
  ⚠️ **Viaja pegada al loop y no por `_cineNav.i`**: `_medCalib` es estado **por vista** y
  `_cineNav` es uno solo para las dos.
  ⚠️ **Sólo se hereda una escala INEQUÍVOCA**: una calibración manual, o **una** sola región
  medible. Con dos o más no se hereda nada.
  ⚠️ **El ajuste por tamaño es exacto**: `_imgComprimir` escala con un único factor
  `min(c.w/w, c.h/h, 1)` en los dos ejes.
  ⚠️ **Dos textos dejaron de mentir**: `_medCalFrase` y la rama del panel guía decían «calibrada a
  mano» sobre una escala que nadie calibró.

## 5. El semáforo de la escala (PARTE 5)

- **`_escSemDe(info)`** es el dueño único del veredicto y **no toca el DOM**: recibe
  `{distancia, tiempo, calibManual, heredada, sinOriginal, indeterminado}` y devuelve
  `{color, corto, detalle}`. Lo que sabe sale de `_dcmImgRegionMedible`, `_dcmImgRegionTiempo`,
  `_medCalib` y `_medEscHered`, y **nada más**.
- **Los dos envoltorios**: `_escSemDeSlot(slot)` para la miniatura y `_escSemDelVisor()` para el
  loop abierto. La calibración manual y la herencia entran **sólo** en el del visor: son estado de
  la imagen activa, no del slot.
- **`_ESC_SEM`** tiene el color, el símbolo y el título de cada estado: `✓` verde, `!` amarillo,
  `–` rojo y `?` gris.
  ⚠️ **EL ROJO NO LLEVA UNA ✕, QUE ES LO QUE EL PEDIDO ESCRIBE**: en la celda de la biblioteca una
  ✕ **ya significa eliminar**, y **TC-980** exige que ahí no quede ninguna —el tacho es 🗑 justamente
  por eso, y la regla sale de **L22-f**, un defecto que el médico reportó en el lote 22—. Medido:
  con la ✕ ese caso sale rojo con `equis=1`. Declarado en **L44-l**.
  ⚠️ **`--yellow` y NO `--amber`**: `--amber` **no existe** en la raíz de esta app —sólo dentro de
  `#sp-root` y de un scope de la landing— y una `var()` que no resuelve en un atributo de color cae
  en el heredado sin avisar. Es la trampa que POP-B pagó.
- **`_escSemHTML(v, origen, idx, extra)`** arma el botón, con la clase `.esc-sem` (18 px de círculo,
  28 de área táctil en `pointer: coarse`, la misma proporción que el lote 42 dejó para los
  triángulos). El símbolo va **adentro**, para quien no distingue colores.
- **`escSemTocar(origen, idx)`** recalcula el veredicto —no lo guarda entre el pintado y el toque—
  y abre `preguntaProp(titulo, [corto], 'ⓘ Detalle técnico')`; si el médico toca el ⓘ,
  `avisoProp('Detalle técnico', detalle)`.
- **Dónde se pinta**: en la celda de la biblioteca, al lado de `_imgAvisoMedir`, con el toque
  delegado en `#img-grid` **en captura** (porque `medFijaClic` corre en captura ahí y corta la
  propagación); y en el visor, en `#…cine-escsem`, que es un nodo **aparte** de `cine-cual` —ese
  nodo se escribe con `textContent` para que el nombre del archivo no pueda inyectar marcado—.
  Lo pintan `_cineCargarLoop` y `_medCalAvisoSync`, por `_escSemVisorSync(V)`.
  ⚠️ **La esquina inferior izquierda NO estaba libre**: la barra de calidad es
  `left:0;right:0;bottom:0`, o sea ocupa el ancho entero de abajo. Metido **adentro** de ese flex
  hacía envolver los rótulos y se comía 73 px de la imagen; medido. Se resolvió reservando **28 px
  de `padding-left`** en la barra de calidad y en la banda «Sin el original».
- **En el visor el círculo REEMPLAZA al texto**: «· sin escala DICOM» salió del nombre del loop en
  sus tres sitios (`_medLoopDeDataURL` por omisión, `medImagenAbrir` y la puerta de la galería).

**Lo declarado**: el rojo no dice «sólo sirve para mirar» (**L44-g**), el gris no se pinta hoy
(**L44-h**) y una mutación sobrevive declarada (**L44-i**).
⚠️ **Y EL CÍRCULO SUMA UN BOTÓN AL ENCABEZADO DEL VISOR**, que **TC-892** cuenta: ese caso exige que
los dos encabezados tengan **un** botón —de ahí salían los 30 px de asimetría que P13 cerró—. El
caso quedó **más fuerte**: cuenta aparte el de «Cerrar vista», lo nombra, y exige además que el
círculo esté en **las dos** vistas.

## 6. Los casos

**TC-1219** (PARTE 1a) · **TC-1220** (PARTE 2) · **TC-1221** (PARTE 3) · **TC-1222** (PARTE 4,
puntos 1-4 y 9) · **TC-1223** (PARTE 4, puntos 5 y 6) · **TC-1224** (PARTE 5).
Las fichas, en `docs/mapa/tests-fichas-1219.md`.
