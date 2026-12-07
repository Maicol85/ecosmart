# Guía de prueba a mano — lote 25 (2026-12-06)

Sello **`v20261206-1107`**, md5 **`bab67263`**. **19 pasos**, uno o más por tarea. **Sin un solo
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

---

# APÉNDICE — Lote 26 (2026-12-07)

Los pasos que el médico corre **con la aplicación real y con sus imágenes**, porque son los que la
verificación automática no puede cubrir. Van acá por orden del lote: no se crearon guías nuevas.

## A · El círculo del área de la AI (TAREA 1) — el defecto que reportó

1. Abrí un cineloop apical y prendé **Medir**.
2. Elegí **Volumen AI**, ventana **A4C**, trazá el borde de la aurícula y tocá **Listo**.
3. En el panel verás **«El mismo trazo de la A4C da el área de la AI: X cm²»**.
4. Pasá a la herramienta **Área**. Tiene que aparecer la fila **«Área de AI X cm²»** con su
   círculo **ROJO**.
5. **Tocá el círculo.** Tiene que quedar **VERDE**, el aviso tiene que decir el número y el campo
   **«Área AI (cm²)»** de la pestaña AI/VI tiene que quedar con **ese mismo número**.
6. Si el campo ya tenía otro valor, tiene que **preguntar** antes de pisarlo, y la fila tiene que
   decir abajo **«en la app: X»**.

## B · Una tabla a la vez (TAREA 2) — hace falta tener DOS vistas abiertas

1. Con el visor abierto, tocá **«+ Vista»** y elegí un segundo cineloop. Hace falta una ventana
   de **1369 px o más** para ver las dos a la vez.
2. Medí el **Simpson** en una y el **Volumen AI** en la otra.
3. Pasá a **Área** en las dos: abajo de cada columna **no tiene que quedar ninguna** de las dos
   tablas, ni la integrada del biplano.
4. Volvé a **Simpson**: las tablas tienen que **reaparecer con sus datos**.
5. Dejá una vista en **Simpson** y la otra en **Distancia**: la fila tiene que verse **sólo** en la
   columna de la que está en Simpson.

## C · El área de la AI en su columna (TAREA 3)

Con dos vistas y el trazo del volumen hecho **en una sola**, la fila «Área de AI» y el texto «El
mismo trazo de la A4C…» tienen que verse **únicamente en la columna de esa vista**.

## D · El colapso de la VCI (TAREA 4) — el defecto que reportó

1. Cargá el **diámetro de la VCI** en la pestaña VD/AD (por ejemplo 20 mm) y una **Vmax de IT**.
2. Abrí el visor, **Medir**, cajón **Doppler**, modo **Tricúspide**.
3. Tocá **«Colapso VCI: > 50 %»**. Tiene que salir un aviso diciendo que **también cambió en el
   informe**, y en la pestaña VD/AD el selector de colapso tiene que quedar en **«> 50 %»** con la
   **PmAD en 3 mmHg**.
4. Tocá **«< 50 %»**: la PmAD pasa a **8** y la PSAP sube 5 mmHg, en el visor **y** en el informe.
5. Tocá **«< 50 %»** otra vez: tiene que **quitarlo** de los dos lados, y la fila de PSAP del visor
   tiene que **desaparecer**.
6. Comparalo con la **PSAP calculada** del informe: tienen que dar **el mismo número**.
7. Si el diámetro de la VCI **no** está cargado, el colapso igual se escribe y la fila dice
   **«provisoria»**.
8. Con **«(no se visualiza VCI)»** marcada, el gesto **no** tiene que escribir nada y tiene que
   decir por qué.

## E · El modo M (TAREA 8) — EL PASO QUE FALTA, y es el más importante

⚠️ **Esto NO se pudo verificar con un archivo real: la región de modo M de la prueba automática es
SINTÉTICA.** Hace falta la imagen VINNO con el TAPSE de la máquina impreso (19,02 mm).

1. Abrí esa imagen en el visor y prendé **Medir**.
2. Elegí **Distancia** y tocá sobre la **zona del trazo M** (la de abajo, con la regla vertical en
   cm). **Ya no tiene que salir** el cartel «es un trazo Doppler»: tiene que medir.
3. El panel tiene que decir **«En modo M, la distancia cuenta sólo la separación vertical
   (anteroposterior)»** con los mm por píxel del eje vertical.
4. Marcá el punto más bajo y el más alto del anillo tricuspídeo. La regla tiene que dibujarse
   **VERTICAL**, con una guía horizontal punteada hasta el segundo punto, y el valor tiene que
   quedar cerca de los **19,0 mm** que la máquina imprime.
5. **La prueba que importa:** marcá los **mismos dos altos** pero con el segundo punto bien corrido
   a la derecha. El valor tiene que ser **EXACTAMENTE el mismo**. Una «tangente» no puede
   aumentarlo.
6. Tocá sobre la zona del **Doppler espectral** (si la imagen la tiene): tiene que seguir
   **bloqueada** con su cartel.
7. Probá también con **MAPSE**, **E-septum**, el **DDVI**, el **septum**, la **aorta**, la **AI** y
   la **VCI** en modo M.
   ⚠️ **MAPSE** y **E-septum** **no tienen fila ni campo** en la aplicación, y el **septum
   sistólico**, la **pared posterior sistólica** y la **aorta abdominal** tienen fila pero **no
   tienen campo**, así que su número queda en el visor y **no hay círculo** para llevarlo al
   informe. Es lo declarado en **L26-c**: crear esos campos lo decidís vos.
8. Si en tu imagen el trazo M sigue bloqueado, **decilo con el archivo**: significa que el equipo
   manda la región con otros atributos y hace falta leer cuáles.
