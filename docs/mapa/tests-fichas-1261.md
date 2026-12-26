# Fichas TC-1261 a TC-1265 — lote 53

Los cinco casos del lote del **2026-12-26** (la tabla de Simpson en tres bloques y la miniatura como
la flecha). Se corren con `node scripts/test_clinico.mjs --solo TC-12xx`.
El mapa de la tanda es `docs/mapa/l53-simpson-tres-bloques.md`.

⚠️ **Los cinco van SIN guarda `typeof` por los dueños nuevos.** Una guarda por
`_SIMP_BLOQUES`, `_simpVfsParcial`, `_simpFilasParcSis` o `_simpBloquesFilas` haría que contra la
línea base el caso cayera **por su guarda** y no por lo que mide, que se lee igual que «no hay
cobertura». Las llamadas a los dueños nuevos van envueltas en un `typeof` **neutro** (lista vacía)
para que la condición caiga **midiendo**.

⚠️ **Imágenes y datos FICTICIOS**: lienzos generados con `<canvas>` y contornos sintéticos
(`mk(r)`, una media elipse de 24 puntos). Ningún dato de paciente.

---

## TC-1261 — la tabla en tres bloques, y que NO se corte

> *«la tabla de Simpson sale en TRES bloques —diastólico, sistólico y FEVI— de dos columnas cada
> uno, con un círculo por bloque, y NO se corta al ancho real del panel; los números y el indexado
> por superficie corporal se conservan»*

**Escena.** Una imagen fija de 400×300 en la grilla, `medFijaAbrirIdx(0)`, medición prendida,
calibración `{ mmPorPx: 0.5, mmPorPxY: 0.5 }`, herramienta `simpson`, peso 72 / talla 172 y **las
dos fases** trazadas y confirmadas en la ventana A4C.

**Trece condiciones.** (A1) denominador. (B1) los tres sub-encabezados exactos
`Diástole|VFD mL|VFD mL/m²`, `Sístole|VFS mL|VFS mL/m²`, `FEVI|VEyec mL|FEVI %`. (B2) **tres**
círculos y en el orden `vfd,vfs,fevi`. (B3) `scrollWidth` de la tabla **≤** `clientWidth` del panel.
(B4) lo mismo clonando la tabla en una **caja de 500 px** fuera de pantalla. (B5) el borde derecho
del círculo **dentro** del panel. (B6) los números del dueño y `VEyec = VFD − VFS`. (B6b) **una**
fila por bloque con una sola ventana medida. (B7) el indexado en su columna y la frase en el pie.
(C1) **control**: sin superficie corporal la columna indexada **se apaga** y la del por ciento
**no**. (D1)(D2)(D3) la **imagen** de la biblioteca: los tres bloques, el indexado con la
superficie usada, y **ningún** círculo.

⚠️ **(B3) por sí sola no prueba lo que el médico vio.** El panel mide **692 px** en la batería y
**378** a 1440: por eso está (B4), que es el ancho útil que la orden declara.
⚠️ **La imagen se mide espiando `CanvasRenderingContext2D.prototype.fillText`**, no mirando
píxeles.

**Cae contra `0161a2f` por 9 condiciones.** Mata las mutaciones 1-4, 9, 20-25.

---

## TC-1262 — el círculo del VFD con la diástole sola

> *«con SOLO la diástole confirmada, el círculo del VFD existe y carga `vdfvi` al informe sin tocar
> `vsfvi`, `fevi` ni el método; la FEVI no tiene círculo y su bloque dice que falta una fase»*

**Escena.** La misma, con **sólo la diástole** confirmada.

**Quince condiciones.** (A1)(A2)(A3) denominadores —entre ellos que el método arranca en un valor
**distinto del de fábrica**, que es lo que hace medible que el método no se toque—. (B1) un solo
círculo y es el del VFD. (B2) nace **rojo**. (B3) tocarlo escribe `vdfvi` y **no** toca los otros
tres. (B4) queda **verde**: la regla nueva. (B5) el segundo toque lo **saca** y no toca los otros.
(C1) el bloque de la FEVI dice que falta una fase. (C2) el pie **ya no** dice que un parcial no se
integra. **(D1)(D2)(D3) dos ventanas con la diástole sola**: dos círculos con marcas **distintas**,
y tocar el segundo carga **su** número. **(E1)(E2) una ventana sin declarar**: la marca sale
**vacía** y el círculo **igual** encuentra su fila.

⚠️ **(D) y (E) los pidió el barrido, no la lectura.** Con una sola fila en el bloque, un parcial sin
su clave de ventana se encuentra igual —la búsqueda empareja la cadena vacía con la cadena vacía— y
la mutación que le saca la clave **sobrevivía**.
⚠️ **El (D) NO usa `medSimpsonSegundaVista()`**: esa función exige el par de la ranura 0
**completo** y con sólo la diástole devuelve sin hacer nada, así que el segundo trazo pisaba la
misma ranura. Usa `medSimpsonElegirVista('a2c')`.
⚠️ **Y vuelve a buscar el botón después de vaciar el campo**: el repintado deja el nodo capturado
**desprendido** y su `click()` no llega a nadie.

**Cae contra `0161a2f` por 9 condiciones.** Mata las mutaciones 11, 12, 13-15, 17.

---

## TC-1263 — el círculo del VFS con la sístole sola

> *«con SOLO la sístole confirmada —un estado que antes no producía NADA— la tabla publica su VFS
> como parcial, con su círculo, y cargarlo escribe `vsfvi` sin tocar `vdfvi` ni la FEVI»*

**Escena.** Se va a la sístole **sin trazar la diástole**, por el paso «2 Sístole» de la barra, que
es el camino de la pantalla.

**Catorce condiciones.** (A1)(A2) denominadores. **(A2b) la tabla publica un NÚMERO y no se queda
en guiones** —la condición va **antes** de la salida temprana, a propósito—. (A2c) el dueño publica
el parcial con su volumen. (A3) el par **no** está completo: ni fila viva ni nada que persistir.
(B1) la fila sale como **parcial**. (B2) un círculo y es el del VFS. (B3) escribe `vsfvi` y no toca
nada más. (B4) queda verde. (C1) el bloque de la diástole dice que falta confirmarla. (C2) el
informe **no** escribe ninguna FEVI ni ningún método con el volumen solo. **(D1)(D2)(D3) dos
ventanas con la sístole sola**, el hermano del (D) de TC-1262.

⚠️ **(A2b) saltea la PRIMERA celda de cada fila, que es el rótulo.** «A4C» trae un `4`, así que la
condición pasaba sobre una tabla de **puros guiones**, medido contra la línea base. Se cuentan sólo
las celdas que parsean a un valor **positivo**.

**Cae contra `0161a2f` por 6 condiciones.** Mata las mutaciones 8, 10.

---

## TC-1264 — la FEVI sólo con las dos

> *«el círculo de la FEVI aparece SOLO con las dos fases confirmadas —con una sola no existe y
> tocarlo por código no escribe nada—, y cuando aparece escribe `fevi` y el método»*

**Once condiciones.** (A1) denominador. (B1) con una sola fase **no hay** círculo de FEVI. (B2) el
dueño **no encuentra fila** para ese dato. (B3) tocarlo por código no escribe y **avisa que falta
una fase**. (B4) **contraste**: en esa misma escena el del VFD **sí** existe y **sí** escribe.
(B5) la marca de «integrada» **no** se pone: un volumen solo no es el resultado. (C1) con las dos
fases **aparece**. (C1b) denominador: el informe trae el VFD de antes. (C2) escribe `fevi` con el
método **sin tocar los dos volúmenes por su cuenta**. (C3) denominador: el círculo del VFD verde y
la FEVI cargada. (C4) **sacar el verde del VFD se lleva SOLO el VFD**.

⚠️ **(C1b), (C3) y (C4) los pidió el barrido.** Son las que matan las mutaciones que escriben los
tres campos ignorando `campos` y la que hace que el verde se lleve la terna.

**Cae contra `0161a2f` por 5 condiciones.** Mata las mutaciones 5-7, 16, 18, 19.

---

## TC-1265 — la miniatura, igual que la flecha

> *«con la medición prendida, tocar otra miniatura de la tira la deja prendida —sin herramienta, sin
> trazados a medias— igual que el triángulo; con la medición apagada abre en modo mínimo, como
> siempre»*

**Escena.** Tres imágenes fijas en la grilla. Se abre la primera, se comprueba que nació en **modo
mínimo** —lo de siempre—, se prende la medición y se elige la herramienta **Área**; después se toca
la miniatura de la segunda.

**Trece condiciones.** (A1)(A2)(A3) denominadores. (B1) el `nav` de la miniatura viene marcado como
**paso**, igual que el del triángulo. (B2) la medición **sigue prendida** y el visor **no** volvió
al modo mínimo. (B3) el botón dice **«✕ Salir de medición»**. (B4) **ninguna** herramienta elegida
ni trazado a medias. (B5) el **grupo no se vacía**: los cajones siguen a la vista. (B6) la otra
puerta de la grilla hace lo mismo. (B7) la miniatura de la tira marca el paso, y **sin pedirlo** el
`nav` queda como siempre. **(C1)(C2) CONTROL NEGATIVO**: con la medición apagada la miniatura abre
en modo mínimo y **no la prende**. (C3) cerrar el visor deja la medición apagada.

⚠️ **Mide el reenvío interceptando `window._cineAbrir`, `CeiboCine.leer` y
`window._cineDesdeRegistro`**: lo que se afirma es que la marca **llega a la puerta única**, no que
una función concreta se llamó.

**Cae contra `0161a2f` por 5 condiciones.** Mata las mutaciones 26-30.

---

## Los DIEZ casos adaptados

Los siete que salieron de la lectura: **TC-237**, **TC-239**, **TC-241**, **TC-1102**, **TC-1119**,
**TC-1259** y **TC-1260**.

Y **TRES que destapó la pasada completa de la batería**, los tres fallando **también aislados** —o
sea rojos de este lote y no colateral de lote— y los tres **verdes contra `0161a2f`**:

| caso | qué afirmaba | cómo quedó |
|---|---|---|
| **TC-885** | que la tabla trae `VFD mL/m²`, `VFS mL/m²` **y `VEyec mL/m²`** | exige los dos que quedan **y que el del volumen de eyección NO esté**: si vuelve, rojo (ver **L53-a**) |
| **TC-897** | las tres ventanas **una sola vez** y los encabezados dentro de un `thead` | las tres **una vez por bloque**, y los encabezados se leen estén donde estén |
| **TC-1137** | **dos** filas con `A4C`/`A2C` en la columna | **dos en cada uno** de los tres bloques, partiendo la lista por las filas de título |

⚠️ **Los tres son del mismo molde: leen la tabla como si tuviera un `<thead>` de nueve columnas.**
Ninguno lo cazó la lectura del diff, porque ninguno nombra a los dueños que este lote tocó: lo único
que los destapa es correr la batería entera.
⚠️ **Y TC-885 es el que más enseña**: fijaba por escrito una columna que este lote **retira de la
pantalla**, así que su rojo no era un parseo roto sino un **dato que desaparecía**. Es la razón por
la que `L53-a` dejó de decir que la tabla vieja «tampoco lo publicaba».
