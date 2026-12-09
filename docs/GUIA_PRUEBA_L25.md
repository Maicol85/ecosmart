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

---

# Apéndice del lote 27 (2026-12-07) — la PmAD y la PSAP con la VCI del visor, y el texto de Área

Tres pasos. **No hay guía nueva**: esto va acá por orden expresa.

## Paso A — la PmAD y la PSAP del visor salen de la VCI que ves en el visor

Es el defecto que reportaste el 7/12 y lo que esta tanda cerró.

1. En el informe, cargá **VCI 10 mm**, el colapso en **«<50 %»** y una **Vmax IT** cualquiera
   (con 3,5 m/s los números de abajo salen clavados).
2. Abrí una imagen en el visor, prendé **Medir** y abrí el cajón **Doppler → Tricúspide**.
3. Medí la **VCI** sobre la imagen hasta que la fila «Diam VCI» diga **22 mm**. **No toques el
   círculo todavía.**
4. **Lo que tiene que pasar ahora:**
   - «**PmAD (VCI) provisoria 15 mmHg**», con «**en la app: 8**» debajo del número.
   - «**PSAP (PmAD 15 provisoria) 64 mmHg**», con «**en la app: 57**» debajo.
   - La fila «Diam VCI» sigue diciendo «en la app: 10.0», como antes.
   - **Antes de esta tanda** decía «PmAD 8» y «PSAP 57»: la presión de los 10 mm del informe, que
     en esa pantalla no se ven.
5. Tocá el **círculo rojo** de la fila «Diam VCI» y confirmá «**Sí, sustituir**».
6. **Lo que tiene que pasar:** el informe queda con **VCI 22,0**, **PmAD 15** y **PSAP 64**; los
   dos rótulos del visor **pierden** la palabra «provisoria», **las dos notas desaparecen** y el
   círculo queda **verde**. Visor e informe dicen lo mismo.
7. **La prueba de que el respaldo sigue**: borrá la VCI **del visor** (la ✕ de su fila) dejando la
   del informe. La fila tiene que volver a decir «**PSAP (PmAD 8)**» —el valor del informe—
   **sin** «provisoria» y **sin** nota.
8. **Y la de que no inventa nada**: borrá el **colapso** en el informe. Las dos filas **no se
   dibujan**: no hay PmAD sin sus dos insumos.

⚠️ **El campo «PmAD» del informe sigue de sólo lectura** y **nada escribe la VCI sola**: el único
camino al informe es el círculo, con su pregunta.

## Paso B — el texto de la herramienta Área según la vista

1. En el visor, declarará la ventana de una vista en **A2C** (el selector `[A4C] [A2C]` del
   Simpson o del volumen de la AI).
2. Elegí la herramienta **Área** y trazá un área cualquiera, para que la tabla aparezca.
3. **Lo que tiene que pasar**: el pie dice sólo «**Medir no escribe nada en el informe: el círculo
   de cada fila es el que lo carga.**» y **ya no** dice «Las dos aurículas se miden en la misma
   imagen, en A4C» —que en una A2C es falso, porque la aurícula derecha no se ve—.
4. Volvé la ventana a **A4C**: la oración tiene que **volver**.
5. Con **dos vistas** y una en cada ventana, cada columna tiene que decir lo suyo.

⚠️ **Lo que esto NO hace, y lo decidís vos**: con la vista en A2C igual podés elegir el sub-botón
**AD** y trazar. La aplicación no lo impide ni lo avisa —y antes tampoco—. Si querés un aviso ahí,
decilo (**L27-h**).

## Paso C — los dos cocientes de la mitral (sólo si querés confirmarlo a mano)

Cargá en el informe **onda E 86**, **onda A 54**, **e′ septal 6** y **e′ lateral 8**, y medí los
mismos cuatro en el cajón **Doppler → Mitral** del visor. Las dos pantallas tienen que decir
**E/A 1,59** y **E/e′ 12,3**. Con un solo anillo: **14,3** con el septal y **10,8** con el lateral,
y el visor **dice cuál usó** en el rótulo.

⚠️ **Una diferencia conocida y a propósito**: con el algoritmo **BSE 2024** y **un solo anillo**,
la aplicación **no publica** la celda de E/e′ del cuadro de la diastólica —esa función lo decide
así desde antes— y el visor **sí** la publica, con su anillo dicho. No es un error de cuenta: los
dos dan 14,3 cuando los dos la publican. Está en **L26-g**.

---

# Apéndice del lote 29 (2026-12-09) — el THP por pendiente y el TDE por intervalo

**Lo que cambió, en una línea:** el THP ya **no** se mide como el intervalo entre dos clics. Ahora
tiene su propio botón —**«THP»**, en el grupo Doppler / M— y se marca el **pico** y un **punto de la
bajada**; la app calcula el tiempo en que la velocidad cae a Vmax/√2. El **TDE** sigue siendo el
intervalo, con la herramienta **Tiempo**. Y cada uno **completa al otro**.

## Paso A — medir un THP de verdad

1. Abrí un **Doppler espectral** del ecógrafo en el visor y prendé la medición.
2. Abrí el grupo **Doppler / M** y elegí **«THP»**. En la columna de abajo tiene que decir
   *«Se marcan **el pico y un punto de la pendiente**; la app calcula el tiempo hasta que la
   velocidad cae a Vmax/√2»*, con **las dos escalas** —la de velocidad y la de tiempo— y de dónde
   salió cada una.
3. Abrí la válvula —**Aórtica**, **Mitral** o **Tricúspide**— y tocá **«Medir»** en la fila del THP.
4. Primer clic en el **pico** de la curva. Segundo clic en **cualquier punto de la bajada**.
5. Mirá el dibujo: tiene que ser **la recta entre los dos puntos**, prolongada de puntos hasta la
   línea de base, con el rótulo *«THP … ms · TDE … ms»*. **No** una llave horizontal: ésa es la de
   la herramienta Tiempo, y ahí la altura no participa.
6. **La prueba que importa:** volvé a medir con **otro** segundo punto sobre **la misma recta**. El
   THP tiene que salir **igual**. Si cambia mucho, el segundo punto no estaba sobre la recta.

## Paso B — el TDE, y cómo se completan

1. Con el THP medido, mirá la fila del **TDE** de esa misma válvula: tiene que mostrar un número
   con **« · calculada»** en el nombre, en **cursiva**, diciendo *«calculada del THP …»* en la
   columna de acciones, y **sin** «Medir» ni **✕**.
2. Ese número **no está en el informe**: mirá el campo y tiene que seguir vacío. **Sólo entra si
   tocás su círculo.** Tocalo y confirmá que el campo recibe el **mismo** número que la fila muestra.
3. Ahora al revés: borrá el THP con su **✕**, elegí **Tiempo** y medí el **TDE** —del pico hasta
   donde la pendiente llega a la línea de base—. Ahora la fila **calculada** tiene que ser la del
   **THP**.
4. **El control:** cargá **las dos** —una medida y la otra escrita a mano tocando su número—.
   **Ninguna** tiene que decir «calculada» y **ninguna** tiene que pisar a la otra.

## Paso C — la tricúspide, que ganó una fila

La tabla de la **tricúspide** tiene ahora una fila **«TDE»** que antes no estaba en el visor. Su
círculo carga el campo **«TDE tricuspídeo (ms)»** del informe, que ya existía. Confirmá que el
número que llega es el que la fila muestra.

## Paso D — lo que NO tiene que haber cambiado

Con el **mismo** THP cargado, mirá que sigan dando lo de siempre: el **AVM por THP**, la
**severidad de IAo** (>500 leve · 200-500 moderada · <200 severa), el **gradiente** de la estenosis
tricuspídea y lo que el **PDF** imprime. Esto está verificado en la batería, pero si ves algo
distinto es un hallazgo y vale avisar.

## Paso E — la constante, que ya está decidida (09/12)

La conversión entre las dos filas usa ahora el **factor exacto** —el mismo que la herramienta por
pendiente—, que es lo que pediste el 09/12. **Una sola constante, en los dos sentidos.**

**Lo que eso compra, y lo podés comprobar vos:** medí una recta con la herramienta **THP** y anotá
los dos números que el dibujo publica —«THP … ms · TDE … ms»—. Después borrá el THP con su **✕**,
escribí a mano en la fila del **TDE** ese mismo número, y mirá la fila del THP: tiene que volver a
dar **el mismo THP** que la herramienta había medido. **La ida y vuelta cierra.** Antes no cerraba:
la herramienta usaba un factor y la conversión otro, así que sobre la misma recta la app tenía dos
THP según por dónde entraras.

**Lo que cambió de número**, si tenías algo anotado de antes: un TDE de 300 ms da **88** ms de THP y
no 87; un THP de 87 da **297** ms de TDE y no 300. Un TDE de 240 sigue dando **70** con los dos.

**En pantalla** el texto dice «THP **≈** 0,29 × TDE»: el número que reconocés, con el signo de
aproximado, porque la cuenta usa el exacto.
