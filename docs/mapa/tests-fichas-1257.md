# Fichas — TC-1257 a TC-1260 (lote 52, 2026-12-26)

> Los cuatro casos del lote 52. **Línea base `d0ba879`** (md5 `584b96c0`); los cuatro **rojos
> contra ella por condición medida** —9, 6, 6 y 3— y **ninguno por su guarda**: los dueños nuevos
> se consultan con `typeof` y lo que cada condición mide es la conducta, no la existencia de una
> función. **Imágenes y datos FICTICIOS**: JPEG sintéticos armados en el canvas, nombre de
> paciente de prueba.

---

## TC-1257 — «Medir» queda prendido al cambiar de imagen

**Escena.** Tres slots de imagen de 400×300 px armados en el canvas, con la medición prendida y
la herramienta de área elegida.
⚠️ **EL SLOT DEL MEDIO SE REGISTRA ADEMÁS COMO FIJA DICOM** (`_medFijas['l52fija']`, sin
regiones): es lo que hace que el paso **1 → 2** entre por la salida de `medFijaAbrirIdx` que arma
su propio `nav`, y la vuelta **2 → 1** por la que delega en `medImagenAbrir`. Sin eso, el caso
recorría **una sola** de las dos puertas y la mutación de la otra sobrevivía (la pagó el barrido).
`window.avisoProp` queda sustituido para que ningún cartel bloquee la corrida.

| cond. | qué mide |
|---|---|
| (A1) | **denominador**: los tres slots existen y el visor abre |
| (B1)(B2) | abrir desde la tira **sigue entrando en modo mínimo** y su `nav` no trae `paso` — la decisión del 2026-10-01, intacta (**L52-c**) |
| (B3)(B4) | **control negativo de verdad**: con la medición **prendida**, abrir otro archivo desde la tira **la apaga** |
| (C1)(C1b) | después del paso, la medición sigue prendida y el botón dice «Salir de medición» |
| (C2) | el modo mínimo **no** vuelve |
| (C3)(C4) | la herramienta quedó en la cadena vacía y **ningún** botón de herramienta está pintado |
| (C5) | el **grupo** no se vació: el cajón sigue a la vista |
| (C6)(C7) | no quedó trazo a medias ni puntos pendientes |
| (C8) | el panel dice «Elegí una herramienta», no «Hacé clic en dos puntos» |
| (F1)(F2) | la imagen nueva **sigue entrando sola en calibración** y el clic la atiende |
| (D0)(D1) | la vuelta con el triángulo de atrás se comporta igual |
| (E0)(E1)(E2) | **«Salir de medición»** la apaga, y **cerrar el visor** también |

⚠️ **(E0) NO ES DECORATIVA**: (B4) deja la medición **apagada**, así que sin volver a prenderla
(E1) la encendía en vez de apagarla y salía roja sobre un árbol correcto.
⚠️ **Y (C4) NO PUEDE USAR UNA EXPRESIÓN REGULAR**: dentro del template del cuerpo del caso,
`\s` y `\(` **se pierden** y la regex mide otra cosa en silencio. Mide con `indexOf`.

---

## TC-1258 — las cuatro áreas con círculo desde el principio

**Escena.** Una imagen de 400×300 con región medible declarada; las cuatro estructuras de área
elegidas una por una, y el almacén de áreas sembrado por su dueño cuando hace falta.

| cond. | qué mide |
|---|---|
| (A1)…(A4) | las filas de **Área de AI**, **Área de AD**, **VD diástole** y **VD sístole** llevan círculo **ROJO** sin ningún valor |
| (B1)(B2) | tocar el rojo con el informe vacío dice que el informe no lo tiene y **no escribe nada** |
| (C1) | con el campo del informe cargado y la fila vacía, el círculo es **VERDE** |
| (C2) | la fila muestra el renglón «en la app: 21.50» y **no** es un botón |
| (C3)(C4) | tocar el verde **no borra**: el campo queda en 21,5, y el globo ya no promete borrarlo |
| (E1)(E2)(E3) | el **FAC del VD** sigue **sin** círculo mientras las dos fases **sí** lo tienen |

⚠️ **(E1) ARRANCA SEMBRANDO LAS DOS ÁREAS DEL VD**: la fila del FAC **no existe** hasta tenerlas,
y un `every` sobre un arreglo vacío da **verdadero** — así pasaba la condición sobre nada. Lo
destapó el barrido.

---

## TC-1259 — la tabla de Simpson desde que se toca «Simpson»

**Escena.** Un cineloop sintético de 400×400 con su región medible; las fases se confirman con el
contorno de prueba y el botón «Listo».

| cond. | qué mide |
|---|---|
| (A1)…(A3) | con «Simpson» elegido y nada trazado hay **una** tabla, con sus siete encabezados y **todo en guiones** |
| (A4)(A5) | lleva **un** círculo y está **ROJO** |
| (A6) | tocarlo **no escribe** ninguno de los tres campos |
| (A7) | el pie trae la frase que explica los dos pasos |
| (A8) | la tabla vacía sale **sólo** en la integrada del medio: con prefijo de vista, cadena vacía (**L52-e**) |
| (B1)(B2)(B3) | con **sólo la diástole** la tabla publica el VFD, **no** gana círculo y el informe **sigue sin FEVI** |
| (C1)(C2) | con el par completo aparece el círculo y **sigue rojo**: confirmar no integra (**L52-a**) |
| (C3) | recién el toque carga VFD, VFS y FEVI al informe |

---

## TC-1260 — un solo «Guardar en biblioteca»

**Escena.** La tabla guardada se siembra en `simpson_manual` para que exista **con el estudio sin
guardar**, que es el escenario donde las dos mitades se distinguían.

| cond. | qué mide |
|---|---|
| (A1) | **denominador**: la tabla tiene sus dos filas |
| (B1) | el botón retirado **no está** |
| (B2)(B3) | hay **exactamente uno** llamado «Guardar en biblioteca», y es el que conserva el id |
| (B4) | **no** queda ningún «Incluir en PDF» a la vista |
| (B5) | **«Limpiar» sigue ahí**, con su texto de siempre |
| (C1) | tocarlo con el estudio sin guardar agrega la imagen: slots **2 → 3** |
| (C2) | **cero** carteles y cero avisos nativos, que es lo que el médico pidió |

---

## Los CINCO adaptados

| caso | afirmaba | afirma hoy |
|---|---|---|
| **TC-239** | «el botón de biblioteca está» (`=== 1`) | ya no está (`=== 0`), y el que queda se llama «Guardar en biblioteca» |
| **TC-245** | `nBib === 1` | `nBib === 0` |
| **TC-1099 (D3)** | los cuatro botones del panel | los tres que quedan, y el retirado **no volvió** |
| **TC-1137 (A3)** | los **cuatro** botones dentro de la columna de su vista | **tres exactos**, sin el retirado entre ellos |
| **TC-1153 (A2)(D2)** | la fila de área **sin** círculo mientras esté vacía | **con** círculo rojo desde el principio, y lo conserva al borrar el valor |

Los cinco **verdes en el árbol vivo y rojos contra la base**, así que miden el cambio y no lo
aflojan.

⚠️ **TRES DE LOS CINCO LOS DESTAPÓ LA PASADA COMPLETA**, y dos **fallaban también aislados** —o sea
que eran rojos de este lote—: TC-1137 y TC-1153. El tercero, **TC-1189**, **pasa aislado**: es
colateral de lote.
⚠️ **TC-1137 SE ADAPTÓ MAL LA PRIMERA VEZ**: con «3 o más» quedaba **verde contra la base**, porque
cuatro botones también la cumplen. **Un adaptado que no se pone rojo contra la base no mide el
cambio.** Hoy pide tres exactos y que el retirado no esté: medido, base 4 y vivo 3.
⚠️ **TC-1153 GUARDABA SU RAZÓN POR ESCRITO** —«un verde al lado de un guion borraría el campo»— y
esa razón **caducó con el lote 44**. Es la mejor señal de cuándo un caso dejó de medir lo que creía.
