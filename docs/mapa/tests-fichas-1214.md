# Fichas de los casos TC-1214 a TC-1218 — lote 43 (2026-12-15)

Uno por pieza con codigo. **Cuatro de los cinco caen contra `7f78bbd`** por condicion medida y
**ninguno por su guarda**; el quinto, TC-1214, cae contra **`ad73473`** y esta declarado abajo.

---

## TC-1214 — el camino REAL de importacion rearma el abanico

**Que fija.** Un cineloop 2D del GE importado por `dcmImgImportar([aFile(L)])` —el **mismo**
dueño que cuelga del `<input>` de «Archivos del estudio», no una llamada a la funcion interna—
abre el visor con el abanico rearmado.

**Denominador.** El caso lee la muestra real del disco
(`~/Desktop/Imagenes Anahi/2026-12-14/Loops`) y declara en (A1) que la leyo; sin la muestra no
afirma nada.

**Siete condiciones.** (A1) la muestra esta y entro por el camino real · (B1) el plan del abanico
quedo puesto · (B2) `cols`/`filas` son los del abanico y son **mayores** que las muestras por
linea · (B3) la etiqueta dice «reconstruida e interpolada» · (B4) el lienzo del visor mide lo que
el plan dice · (B5) el encabezado la publica · (C1) `regiones.length === 0`, o sea que **no se
promete escala**.

⚠️ **ESTE CASO NO CAE CONTRA `7f78bbd`, Y ES EL HALLAZGO.** En ese arbol el camino real **ya**
rearmaba el abanico: lo que el medico veia era su pestaña corriendo el lote 41. Cae contra
**`ad73473`** —«Vista sin forma de abanico», lienzo **537x192**—, que es el arbol que tenia
abierto. Dejarlo cayendo contra la base habria sido escribir una condicion falsa.

---

## TC-1215 — la etiqueta del abanico viaja al disco y vuelve

**Que fija.** Guardar el cineloop con el estudio y reabrirlo conserva la advertencia entera: que
**no** es la imagen original, que se recomprime a JPEG y que hay que calibrar.

**Once condiciones, en cuatro bloques.** (A) denominador: el abanico entro y se guardo · (B1) el
registro que va al disco **lleva** `geVista` · (B2) y los cuatro numeros, **sin** el plan del
remapeo · (C1) al volver la etiqueta esta · (C2) el texto dice que no es la imagen original ·
(C3) que se recomprime · (C4) y nombra el sector y la profundidad.

**Dos controles negativos, y los dos hacen falta.** (D1)/(D2) un registro **viejo** sin las claves
vuelve **sin** etiqueta y **sin** plan, con sus cuadros intactos —que es lo que separa «repone lo
que hay» de «inventa»—; (E1)/(E2) el **rectangulo** del lote 40 vuelve con **su** etiqueta y sin
la palabra «reconstruida».

---

## TC-1216 — el guardia de version vuelve a preguntar

**Que fija.** Que el chequeo no sea una sola vez al cargar, que tenga una ventana que impida
pedir de mas, y que se calle con el aviso ya puesto.

**Denominador honesto.** La guarda pide **solo** `ecoVersionMasNueva`, que existe en los **dos**
arboles. La presencia del rechequeo es la **condicion medida (A0)**, no la guarda: al reves el
caso caeria «por excepcion» contra la base y no probaria nada. ⚠️ **La primera version lo tenia
mal y hubo que rehacerla.**

**Siete condiciones.** (A0) el guardia tiene con que volver a preguntar · (B1) a los 10 min no
pide · (B2) pasada la ventana si · (B3) la ventana es la declarada · (B4) el intervalo esta
cableado · (C1) con el aviso puesto no dispara · (D0)/(D1)/(D2) **la decision no se toco**:
`ecoVersionMasNueva` sigue contestando lo mismo contra `ECO_BUILD_MS`.

⚠️ **(D2) leia `window.ECO_BUILD_MS` y salia rojo sobre un umbral correcto**: es un `const` de
nivel de script, asi que en `window` no esta y la comparacion caia contra `Date.now()`. Se lee
por **nombre pelado**. Es la misma trampa que `_cm3d` y `_igVisor`.

---

## TC-1217 — el cineloop de la galeria abre CHICO

**Que fija.** Tocar un cineloop en la galeria abre el visor **chico**, del tamanio del de una
fija medido **en la misma ventana**, con los triangulos y la reproduccion a mano; Medir abre el
grande; salir vuelve al chico **en el mismo lugar de la lista**.

**Patron medido, no un numero.** (A1)/(A2) abren primero una **fija** y miden su visor: todas las
condiciones de tamanio se expresan contra **eso** y contra el ancho del propio chico. Un umbral en
pixeles sale rojo en la ventana del banco, que es mas baja que la del medico.

**Quince condiciones.** (B0) el toque abrio con el contexto de la galeria · (B1) la clase y el
modal por debajo de 600 px · (B2) la imagen **no queda aplastada**: mide como la de la fija, y la
columna no esta · (B3) los dos triangulos se ven y miden **32 px** · (B4) play, barra y Medir ·
(C1) Medir se lleva el chico y el visor crece · (C2) vuelve la columna · (C3) salir vuelve al
chico · (C3b) la imagen se reencaja: ni desborda su modal ni queda aplastada · (C3c) **y la capa
de marcas se recalza** · (C4) la navegacion no se movio · (C5) maximizar **gana** · (C5b) y el
tope de alto del chico ya **no** gobierna · (C6) salir de maximizado vuelve al chico · (D1)/(D2)
**CONTROL**: el mismo cineloop abierto **sin** la galeria abre como siempre.

⚠️ **(C3c) ES LA QUE DE VERDAD MIDE EL REENCAJE, y existe porque (C3b) no alcanzo**: el envoltorio
se encaja con **formulas**, asi que la caja sale bien aunque nadie reencaje. Lee el estilo **en
linea** de `cine-med` y no su caja medida: sin nada medido esa capa esta en `display:none` —0x0—
y dos ceros comparan iguales siempre.

⚠️ **(C5b) compara el `--cine-imgh` VIGENTE y no el alto medido**, y eso lo enseño la medicion: en
la ventana del banco —756 px de ancho, asi que la media de 1100 px **ni siquiera aplica**— el tope
del chico son 70vh = **328 px** y el del maximizado 66vh = **309**, o sea que maximizar deja la
imagen **mas baja** y un «tiene que crecer» sale rojo sobre un visor perfecto.

---

## TC-1218 — la navegacion cruza de dia, y el cambio de dia se ve

**Que fija.** Que los triangulos **sigan** cruzando al primer elemento del dia siguiente (y hacia
atras igual), y que el cambio de dia se anuncie con su fecha, **solo** al cruzar.

**Denominador.** (A1) siembra dos estudios de dos dias con dos imagenes cada uno y afirma que las
cuatro estan en la lista, agrupadas.

**Once condiciones.** (B0) el renglon existe · (B1) la **primera** no avisa nada · (C1)/(C2)
moverse dentro del mismo dia tampoco · (D0) en la ultima de su dia el triangulo sigue
**encendido** · (D1) **no se traba**: pasa al primero del dia siguiente · (D2) y se ve la fecha ·
(E1)/(E2) hacia atras igual · (F1) **cerrar suelta la fecha**.

⚠️ **(D1) PASA TAMBIEN CONTRA LA BASE, y es a proposito**: es la prueba de que el sintoma que el
medico reporto —«se traba»— **no existia** en el arbol publicado. El caso lo deja fijado para que
nadie lo rompa, no para demostrar un arreglo.

⚠️ **(F1) reabre una imagen de OTRO dia que la ultima vista**, y eso lo enseño una mutacion que
sobrevivio: reabriendo la del **mismo** dia, la fecha pegada y la nueva coinciden y la condicion
pasa con el arreglo puesto **y** sin el.
