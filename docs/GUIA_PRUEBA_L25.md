# Guía de prueba a mano — lote 25 (2026-12-06)

Sello **`v20261206-1107`**, md5 **`bab67263`**. Catorce pasos, uno o más por tarea. **Sin un solo
dato de un paciente**: sembrá los números que quieras, son de prueba.

Abrí `index.html` en Chrome, entrá con tu usuario y abrí un cineloop en el visor con **📏 Medir**
prendido.

---

## TAREA 1 — las tablas en la columna de su vista

**L25-1 · con UNA vista.** Con el visor en **una sola** vista, elegí la herramienta **Simpson**,
declará una ventana y trazá la diástole y la sístole.
→ La tabla de resultado tiene que estar **DENTRO de la columna de medidas de esa vista**, con sus
cuatro botones, y **NO** tiene que haber una tabla integrada abajo con el mismo número.
→ El texto del panel tiene que decir que el resultado está **acá** y **no** «la tabla completa, más
abajo».

**L25-2 · con DOS vistas.** Abrí la segunda vista con **➕ Vista** (hace falta una ventana de más de
1369 px: por debajo la app muestra una por vez). Declará **A4C** en una y **A2C** en la otra, y
medí en las dos.
→ Cada columna tiene que mostrar **la fila de SU vista** y no la de la otra.
→ Abajo, al medio, **una** tabla integrada con A4C, A2C y Biplano.

**L25-3 · el defecto 1c, por su puerta real.** Volvé a **una** vista y usá **«Medir la segunda
ventana en esta misma vista»**. Declará primero la **A2C** y después la **A4C**.
→ La columna tiene que mostrar **LAS DOS** filas, cada una con su rótulo correcto. Antes mostraba
sólo la primera, y con la A2C declarada primero el rótulo decía A4C.

**L25-4 · el biplano aparece dos veces, y está bien.** Con dos ventanas medidas, el valor del
biplano sale en la tabla de la columna **y** en la integrada. **Es a propósito** (punto 1g).

---

## TAREA 2 — el Área sin tabla vacía

**L25-5 · de entrada.** Elegí la herramienta **Área** sin medir nada.
→ **Cero filas** y **cero encabezado** de tabla.
→ Los **cuatro** sub-botones —**AI · AD · VD diást. · VD sist.**— tienen que estar ahí: son los que
eligen a dónde va el próximo contorno.

**L25-6 · una por una.** Elegí **AI** y trazá. → Aparece **UNA** fila con su valor en cm² y su
círculo **ROJO** (todavía no está en el informe). Trazá **AD**. → Dos filas.

**L25-7 · el FAC.** Trazá **VD diást.** y mirá: el **FAC no se dibuja** todavía. Trazá **VD
sist.**. → Ahora sí sale, **calculado solo** y **SIN círculo**: la aplicación lo deriva de las dos
áreas.

**L25-8 · al cambiar de herramienta.** Pasá a **Distancia** y volvé a **Área**.
→ En Distancia **no** tiene que verse ninguna fila de área ni los volúmenes del A4C.
→ Al volver, **las áreas que medíste siguen ahí**.

---

## TAREA 3 — el tacho del volumen de la AI

**L25-9 · el tacho por fila.** Con la herramienta **Volumen AI**, medí la **A4C** y la **A2C**.
→ Cada fila monoplanar tiene su **🗑**. La fila del **Biplano NO lo tiene**: no hay un contorno
suyo que borrar.

**L25-10 · cancelar.** Cargá el volumen al informe con su círculo (queda verde). Tocá el **🗑** de
la A4C.
→ Sale un cartel **propio** de la aplicación —no uno del navegador— que dice que ese volumen está
cargado en el informe y que la otra ventana no se toca.
→ Apretá **Cancelar**. **No se borra nada**: el contorno y el campo quedan.

**L25-11 · aceptar.** Volvé a tocar el 🗑 y aceptá.
→ El contorno de la A4C se borra **y** el volumen sale del informe. **La A2C queda intacta.**

**L25-12 · el área del mismo trazo.** Con el contorno de la **A4C** trazado, pasá a la herramienta
**Área**.
→ Aparece la fila del **área de la AI** con el valor que sale de ese mismo contorno y su círculo
**ROJO**. El campo del informe sigue **vacío**: el área **no se escribe sola**, la ofrece el
círculo.

---

## TAREA 4 — la PmAD del visor

**L25-13 · sin insumos no inventa.** En el cajón **Doppler → Tricúspide**, medí la **Vmax IT** y
**no** cargues ni el diámetro de la VCI ni la PmAD del informe.
→ **La fila de PSAP no se dibuja.** Antes salía siempre, con una PVC de fábrica de 10 que nadie
midió.

**L25-14 · con la VCI del visor.** Cargá el **Diam VCI** en **15 mm** y elegí **Colapso > 50 %**.
→ La fila dice **`PSAP (PmAD 3 provisoria)`** y abajo **`PmAD (VCI) provisoria`** con el **3**.
→ Cambiá a **25 mm** y **Colapso < 50 %**: pasa a **15**. Son los valores de la aplicación, con el
corte en **21 mm**.
→ **Y el selector de colapso de la VCI tiene que seguir ahí.** El que se fue es el de **PVC
5/10/15**.

**L25-15 · el informe manda.** Cargá la **PmAD** en el formulario (pestaña Hemodinámica) en **8**.
→ La fila pasa a **`PSAP (PmAD 8)`**, **sin** la palabra «provisoria».
→ **Comparalo con la PSAP del informe**: tienen que ser **el mismo número**.

---

## TAREA 5 — el número que se muestra es el que se escribe

**L25-16 · el caso que reportaste.** En **Doppler → Pulmonar**, medí el **TAP**.
→ Si la celda muestra **160**, tocá su círculo: el campo del informe tiene que quedar en **160** y
el círculo **VERDE**. Antes recibía 159,6 y el círculo quedaba **rojo**.

**L25-17 · el área, con dos decimales.** Medí un área de la AI.
→ La celda muestra dos decimales (por ejemplo **43,71**) y el campo recibe **43.71**, con el
círculo **VERDE**.

**L25-18 · la onda E.** En **Doppler → Mitral**, medí la **Onda E**.
→ Ahora sale con **un decimal** y el campo recibe el mismo número.

**L25-19 · el barrido.** Medí lo que quieras en los dos cajones y tocá **todos** los círculos.
→ **Ninguno** tiene que quedar rojo con su campo cargado.

---

## Lo que NO cambió, y conviene confirmar

- El informe, el EN SUMA, el PDF, el PPT y el **Excel del Laboratorio**: mismas **457** columnas.
- **«Rehacer»** del volumen de la AI: sigue actuando sobre la ventana activa y **no** saca nada del
  informe.
- Los **sub-botones** de estructura del Área.
- El **selector de colapso de la VCI**.
- El primer descargo de la imagen de la tricúspide, que cita la ESC/ERS 2022.
