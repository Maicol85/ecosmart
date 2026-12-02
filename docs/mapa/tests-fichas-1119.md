# Fichas de los casos TC-1119 a TC-1126 — lote 22

> Archivo **propio**, y es por la regla del techo: `docs/mapa/tests-punteros-tandas.md` pesa
> **36.353 B**, o sea que **ya cruzó** los ~35 KB que `CLAUDE.md` fija, y hace nueve tandas que su
> propia nota dice que la próxima que lo toque tiene que partirlo. Agregarle un puntero es
> exactamente lo que esa regla viene a evitar, así que **no se tocó**.
>
> Los ocho caen **0/8 contra `d71119c`** con el mismo archivo de casos y sólo el `index.html`
> distinto: cinco por su **denominador declarado** y TC-1125 y TC-1126 por **condiciones reales**,
> con **cero excepciones** en todo el log.

---

## TC-1119 · TAREA 1 — el Simpson LEAN

**Qué fija.** Una fila por vista en su panel, la tabla integrada en el medio con A4C, A2C y
Biplano, tres círculos **exclusivos y sincronizados** que escriben VDFVI, VSFVI, FEVI y el
método, y **sin espejo ni tabla duplicada**.

**Escena.** Dos vistas abiertas con sus dos cineloops; el Simpson trazado en cada una con su
ventana declarada; `#cine-paneles` forzado a fila con `!important` y devuelto en el `finally`,
que es lo que la ventana de 756 px del arnés exige (la trampa de MEDIR-4b).

**Veintiocho condiciones y dos denominadores.** (A) una sola tabla visible, el valor del biplano
una vez, cero espejos, los tres bloques al nivel del modal. (B) cada panel con **su** fila, sin
nombrar la ventana de la otra, tres círculos en el medio y uno por panel. (C) cero marcado
automático. (D) el biplano escribe los tres campos y el método, la exclusividad, y el volumen
eyectivo sin círculo. (E) la pregunta de sustitución nombrando «Simpson monoplano», la escritura
de la terna, la exclusividad dada vuelta y los dos círculos diciendo lo mismo. (F) tocar el verde
saca los tres y **el método no se toca**. (G) lo retirado: el cartel «Es monoplanar», los dos
botones de integrar, y «Simpson monoplano» como **opción** de un `select` que sigue siendo uno.

⚠️ **EL BLOQUE (H) LO PIDIÓ EL BARRIDO DE MUTACIONES, NO LA LECTURA.** Ninguna condición sembraba
una coincidencia **parcial** de la terna —las escenas de arriba tienen los tres campos vacíos o
los tres iguales, y ahí «uno» y «los tres» dan lo mismo—, así que la mutación que pone el círculo
en verde con que coincida UNO sobrevivía. Y al sembrarlo apareció un **defecto de verdad**: el
camino de «difiere» guardaba sólo la FEVI, así que con la FEVI coincidiendo los dos volúmenes del
informe firmado se pisaban **sin preguntar**. Las siete condiciones nuevas miden el estado
mezclado, que el círculo quede rojo, que la pregunta nombre lo que el informe ya tiene, que un
**no** no toque nada, y el **control** de que con los tres vacíos no pregunta y escribe los tres.

---

## TC-1120 · TAREA 2 — el volumen de la AI con tres círculos

**Qué fija.** A4C, A2C y Biplano a un **único** campo, exclusivos y sincronizados; el indexado
sin círculo; una fila por panel; y la fila de **una sola ventana** con su círculo.

**Quince condiciones y tres denominadores.** El (DENOM 0) es el que sostiene todo: las tres claves
resuelven al **mismo** campo del informe, que es de donde salen gratis la exclusividad y la
sincronía.

⚠️ **(A1) Y (A2) ESTÁN INVERTIDAS respecto de la primera versión de este caso.** Afirmaban que con
una sola ventana la fila sale **sin** círculo, que es lo que el guardia del parcial hacía. Ese
guardia se justificaba con «es el mismo criterio que el parcial del Simpson» y era **falso**: el
parcial del Simpson es un par con una sola fase —ahí el volumen no se puede calcular y no hay
número que cargar— mientras acá «parcial» significa nada más que todavía no hay biplano, y el
volumen monoplano de esa ventana está **completo**. Medido en el navegador: con una sola vista la
fila del Simpson sale **sin** marca de parcial y **con** su círculo, así que esconderlo rompía el
«mismo patrón que Simpson» que la orden pide, justo en el caso que la orden describe —una sola
apical trazable—. Hoy el caso exige el círculo **en las dos** superficies, que el texto siga
avisando que falta la otra ventana, y **(A3)**, que tocarlo cargue ese volumen: falla por los dos
lados.

---

## TC-1121 · TAREA 3 — los pares declarados, un círculo de cada grupo

**Qué fija.** Los **33** pares, su resolución por el dueño único, que ninguna de las tres fuentes
anteriores quedó pisada, el cebado desde la app, un círculo de cada uno de los **siete** grupos y
los dos controles negativos.

**Dieciséis condiciones.** (A1) los 33 campos **existen** en el formulario. (A2) los 33 resuelven
por `_medAppCampo`. (A3) ninguna fuente vieja pisada, recorriéndolas. **(A4) la Vmax ET sigue sin
círculo**, porque el visor la publica en m/s y el campo está en cm/s — la única de la lista de la
orden que quedó afuera, y por unidad. (A5) los campos nuevos entran al censo que repinta el
círculo al editarlos a mano. (B) el cebado, en los dos cajones. (C1) a (C7) un círculo de cada
grupo. (D1) tocar el THP tricuspídeo carga **su** campo y no toca los otros. **(D2) control: los
espesores sistólicos y la aorta abdominal siguen sin círculo y sin campo** — la clase D de la
orden.

---

## TC-1122 · TAREA 3 — las cuatro áreas en una tabla

**Qué fija.** AI, AD y las dos fases del VD con su círculo, el FAC **calculado y sin círculo**,
cero botones de medir en esas filas, y **sin círculo mientras no haya área trazada**.

⚠️ **(A1) ES LA CONDICIÓN QUE EVITA UN BORRADO.** Esas filas no se pueden **cebar** desde la app
—un área no se reconstruye sin su contorno— así que con el campo cargado y la fila vacía caerían
en `solo-app`, que es **verde** y cuyo toque **borra** el campo. La condición exige que con el
campo cargado y sin área trazada el círculo **no se dibuje**.

⚠️ **(B4) ES LA QUE DISTINGUE `f[9]` DE `f[3]`.** Con el par en `f[3]`, esas filas ganarían los
tres botones del cajón cableados a un prefijo **sin oyente**, o sea muertos.

---

## TC-1123 · TAREA 3 — el VTI mitral en dos filas

**Qué fija.** El pulsado a `itv_mitral` y el CW a `em_vtimit`, los dos rótulos distinguiéndolos
con la palabra que la app usa, los dos medidos con la herramienta VTI, y **el gradiente medio y el
AVM por continuidad colgando del CW**.

⚠️ **(C1) Y (C2) NO SON UN CRITERIO NUEVO: SON ALINEARSE CON EL DUEÑO QUE LA APP YA TIENE.**
`calcEM` divide por `em_vtimit` —el CW—, así que colgar el AVM del visor del pulsado dejaría las
dos pantallas publicando dos números distintos de la misma magnitud del mismo paciente. **(C2)** es
el control: mover el pulsado **no** mueve el AVM, y mover el CW lo divide a la mitad.

---

## TC-1124 · TAREA 4 — remedir

**Qué fija.** Que el mecanismo que la orden describe **ya existía** y que también funciona en una
fila **nueva** de clase B, que es lo que la orden pide verificar: el número nuevo en **rojo**, el
viejo chico como «en la app: 33.0», la app **sin cambiar** hasta tocar el círculo, la pregunta
nombrando los dos valores, y **(D1)** el control de que diciendo **no** la app se queda con el
anterior. **(E1)**: la fila no ganó ningún botón.

---

## TC-1125 · TAREA 5b — una imagen de un cuadro sin barra de reproducir

**Qué fija.** Se van el play, el deslizador, el contador y las **dos flechas de cuadro** con su
racimo; **las flechas de CINELOOP se quedan**, que son la única forma de pasar de una fija a la
otra cuando una importación trae varias.

⚠️ **LO QUE DECIDE ES EL CONTEO DE CUADROS Y NO LA MARCA `esFija`**, y **(B1)** lo mide: con la
marca puesta sigue sin barra, pero la marca la pone `_cineAbrir` desde un **registro**, así que un
DICOM de un solo cuadro abierto del pendrive no la trae. **(D1)** es el control positivo: un
cineloop de ocho cuadros muestra las cuatro cosas.

---

## TC-1126 · TAREA 5a y 5c — las dos ✕ y los iconos de la galería

**Qué fija.** Que la ✕ de la biblioteca **elimina** —con su cartel, su cantidad y su «no se puede
deshacer»— y que la de arriba **saca del PDF avisando** que la imagen sigue abajo; y que el 🎞 de
un cineloop es **intencional**, que la estrella falta **por diseño** y que la celda lo **dice**.

⚠️ **(A1) Y (A2) SON EL DEFECTO QUE EL MÉDICO REPORTÓ, LEÍDO AL REVÉS.** La ✕ de la biblioteca
**sí** borra, medido. Lo que estaba mal es que hay **dos ✕ rojas idénticas** en la misma pantalla
—mismo tamaño, mismo rojo, mismo glifo, misma esquina— y la de arriba sacaba del PDF **en
silencio**, dejando la imagen en la biblioteca de abajo: desde donde el médico mira, «la ✕ no
borra». Era la **única de su familia sin aviso**, así que se le puso **esa misma frase**.

⚠️ **(C4) ES EL CONTROL QUE SOSTIENE EL DISEÑO DE LA ESTRELLA**: un **video en un slot** —un MP4—
**sí** la lleva, porque la estrella se guarda **por slot** y un cineloop no tiene uno.
