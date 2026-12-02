# Fichas de los casos TC-1127 a TC-1133 — lote 23

Archivo propio, y es por una medición: `docs/mapa/tests-punteros-tandas.md` pesa **36.353 bytes**
y **ya cruzó** el techo de ~35 KB que la regla de `CLAUDE.md` fija. Agregarle un puntero a un
archivo que ya lo cruzó es exactamente lo que esa regla viene a evitar.

Los siete cubren los **tres pedidos** que faltaban del contrato 1.5 de CeiboLink. **Todo lo que se
siembra es sintético**: lo escribe el conector falso en memoria. Ni un dato de ningún paciente, ni
una dirección de una red de verdad.

⚠️ **LOS SIETE PIDEN LA 1.5.1 EXPLÍCITAMENTE**, porque el falso sigue siendo **1.4.0 de fábrica**:
así la compatibilidad contra un puente viejo queda medida **por omisión** en todos los demás casos
de la batería. Y se pide la **1.5.1** y no la 1.5.0 a propósito: es la versión que el médico va a
instalar, y una comparación por cadena la dejaría afuera.

**Los cuatro ayudantes** viven en el **preludio** que se evalúa en la página —`_l23Esc`,
`_l23Releer`, `_l23Cx` y `_l23Txt`— y no en el cuerpo de un caso, por lo mismo que los del lote 21:
el cuerpo es una cadena que corre en el navegador, así que una función de nivel de módulo de
`test_clinico.mjs` no existe ahí.

⚠️ **`_l23Releer` VACÍA LAS DOS FIRMAS ANTI-REPINTADO A MANO**, y sin eso un bloque mide lo que le
dejó el anterior: la tarjeta **no** se repinta si la firma no cambió —es la decisión del bloque B de
ECO-CONECTOR-2, y está bien— así que volver a una conexión que ya estuvo en pantalla no redibuja
nada. Es un arrastre de la escena y no de la app.

---

## TC-1127 — los dos bloques, su copiado y la nota del puente (§Q1)

**Qué fija.** Que la tarjeta dibuja **DOS** bloques separados, con los títulos que el contrato
manda; que el primero trae la dirección, la máscara y la puerta del **ecógrafo** y el segundo la
dirección de **esta computadora**, el puerto y el nombre; que cada uno tiene su **propio** botón de
copiar que pone **un renglón por dato con su rótulo**; que la nota del puente se ve **tal cual**,
con su marcado literal, **sin inyectar un solo elemento**; y que los **chips de siempre no se
tocan**.

**La condición que cierra el defecto del hospital** es **(a6)**: la dirección del ecógrafo y la de
la computadora son **distintas** y van **separadas**. Un solo bloque con cinco números es lo que ya
había.

⚠️ **(b4) MIDE EL ATRIBUTO Y NO EL TOAST, y es una medición**: en el arnés el copiado cae en su
**vía de respaldo** —`navigator.clipboard` exige contexto seguro y activación de usuario, y
`execCommand` no siempre anda sin ella— así que el aviso que sale es el de «el navegador no dejó
copiar», que es el camino correcto y el que la app ya tenía. Lo que este caso afirma es lo que **sí**
depende de la tanda: que el botón declara el rótulo con que el toast nombraría el bloque. Y **(b5)**
exige que el aviso —el que salga de los dos— **no vuelque los tres renglones** encima del médico.

**Lo que lo pone rojo:** las mutaciones 01 a 06 y la 36.

---

## TC-1128 — `ecografo` en `null`: no se dibuja Y SE DICE POR QUÉ (§Q1)

**Qué fija.** Que con `ecografo` en `null` el primer bloque **no** se dibuja; que la tarjeta **dice
por qué** y con el motivo que corresponde —la máscara que falta en un caso, la dirección
autoasignada en el otro—; y que el bloque del **destino sí** se dibuja, porque no depende de la
máscara.

⚠️ **(b2) EXIGE QUE EL MOTIVO SEA EL OTRO, no el genérico**: esta app distingue los **dos** casos que
**puede** distinguir sola —el prefijo de la dirección y la máscara que falta— y **no afirma** el
tercero de §Q1, una calle sin lugar para dos máquinas, que no se puede derivar sin la máscara en la
mano.

**(c1) y (c2) son el control:** con los dos campos puestos los dos bloques se dibujan y **no** hay
ninguna línea de «por qué no está».

**Lo que lo pone rojo:** las mutaciones 07, 08 y 09.

---

## TC-1129 — dos direcciones rotuladas, la página no elige, y los tres estados del enlace (§Q1)

**Qué fija.** Que con el cable y el Wi-Fi se dibujan **las dos**, cada una con su **par** de bloques,
su **rótulo** y **su propia calle** —los dos `ecografo` son distintos—; que **ninguna se esconde** y
que el texto le **pide al médico que elija**; y que `enlace` en **`false` apaga** la dirección **sin
esconderla ni deshabilitar su botón**, mientras en **`null` no apaga nada**.

⚠️ **(a3) ES LA CONDICIÓN QUE EVITA EL PEOR ERROR**: un solo par de bloques para dos direcciones
mandaría al técnico a la **calle equivocada**.

⚠️ **(a4) Y (a5) SON LA REGLA DEL CONTRATO**, con su motivo medido: el puente **no puede** saber cuál
de dos cables va al ecógrafo, y equivocarse le cuesta una tarde al médico.

⚠️ **(b2) EXIGE QUE LA APAGADA SIGA SIENDO LEGIBLE Y COPIABLE**, que es la regla que esta tarjeta ya
tenía escrita: una dirección sin enlace puede ser la buena con el cable todavía sin enchufar.

**(b4) es el control:** con `enlace` en `true` tampoco se apaga nada.

**Lo que lo pone rojo:** las mutaciones 10 a 14.

---

## TC-1130 — el panel, sus seis pasos y los TRES estados (§Q2)

**Qué fija.** Que el panel **nace vacío**; que dibuja los **seis** pasos en el **orden recibido** con
sus seis claves; que el **resumen** va arriba; que los **tres** símbolos son `✓✓✓?✗✓`; que las
viñetas de «qué hacer» salen **sólo** en el paso que las trae y son **las dos** que el puente mandó;
que el paso **trabado** está destacado y es **uno solo**, el del **primer `no`** y no el del
`no_se_sabe`; que los textos del puente se ven **tal cual** con su marcado literal y **sin inyectar
un elemento**; y que con los seis en `si` hay **seis tildes, cero cruces, ningún destacado y ninguna
viñeta**.

⚠️ **LAS TRES CONDICIONES QUE IMPORTAN SON (b1), (b2) Y (b3)**, y son la mitad del valor de esta
ruta: el `no_se_sabe` **no** se dibuja con la cruz, **no** lleva su color y el conteo lo dice
**aparte** —«4 de 6 bien · 1 falta · 1 no se pudo medir»—. Una cruz ahí manda al médico a arreglar
algo que puede estar perfecto.

**Lo que lo pone rojo:** las mutaciones 15 a 23.

---

## TC-1131 — cero pedidos automáticos, el botón del cartel y los fallos (§Q2)

**Qué fija.** Que en **nueve segundos** —dos vueltas del sondeo de cuatro— **nadie** pide la ruta, y
que apretando el botón se pide **una** vez; que el botón está **también** en el cartel de «CeiboLink
no responde»; y que cuando no se puede comprobar el panel lo **dice** con claridad, nombrando las dos
causas, y **no dibuja ningún paso a medias**.

⚠️ **EL CONTEO SE MIDE ENVOLVIENDO `fetch`**, que es la única forma de afirmar «cero pedidos
automáticos» sin confiar en que nadie la llame.

⚠️ **(b1) ES EL CONTROL NEGATIVO**: con el conector contestando **no** hay cartel, así que no hay
botón. El cartel se consigue apuntando el módulo a un **puerto cerrado**, que da el mismo error del
navegador que si el programa estuviera apagado.

⚠️ **EL BLOQUE (c) VA AL FINAL Y NO EN SU ORDEN, y es una medición:** un **401** hace que la app
**borre** el token —es lo correcto y hay un caso que lo fija— así que ese bloque deja EcoSmart
**desvinculado** y contamina lo que venga después.

**Lo que lo pone rojo:** las mutaciones 24 a 27.

---

## TC-1132 — contra un puente 1.4.0 no cambia NADA (compatibilidad)

**Qué fija.** Que la compuerta dice que **no** es un puente 1.5 y que el número leído es **104**;
que hay **cero** bloques nuevos; que los **chips de siempre siguen ahí** con su «Copiar»; que el
botón de comprobar **no se ve** y que los cuatro «?» de la tanda **no se ven**; que **nadie** pidió
la ruta nueva y que **apretando el botón a mano tampoco** —lo **dice** y nada más—; y que con la
**1.5.1** todo eso **sí** se dibuja.

⚠️ **EL DENOMINADOR ES LO QUE HACE QUE EL CERO PRUEBE ALGO**: la escena trae **dos** equipos, y el
segundo está **pendiente**, así que hay una **fila donde el «?» de la cuarentena se dibujaría** con
un puente 1.5. Con un solo equipo —el autorizado— no habría fila donde vivir y el cero no probaría
nada. Y el panel se **vacía antes de medir**, porque un caso anterior del lote puede dejarlo
dibujado y su globo contaría como «algo nuevo» de una escena que no es ésta.

**(c1) y (c2) son el control positivo.**

**Lo que lo pone rojo:** las mutaciones 34, 35, 37, 38 y 39.

---

## TC-1133 — los cuatro «?» de ayuda (pedido 4)

**Qué fija.** Que las **cuatro** claves están en el registro de globos con **título y cuerpo**; que
**ninguna nombra una guía, una sociedad ni un documento**; que los cuatro tienen su **botón en
pantalla**, su **área táctil de 44 px** y su **etiqueta para el lector de pantalla**; que **ninguno
lleva `title`**; que el de la **cuarentena** vive en la fila del equipo que espera decisión y va
**antes** de «Permitir»; y que el de la **puerta de enlace** vive **dentro** del bloque de la
dirección del ecógrafo y **abre su tarjeta** con su título y su texto.

⚠️ **(a3) ES LA REGLA DE ESTA CASA**: el texto de la app es **descriptivo**. Los cuatro salen del
mapa de problemas del conector, **reescritos**.

⚠️ **(b2) ES LA REGLA DE TC-500 (A3)**: ningún globo de la app lleva `title`, porque la explicación
vive en la tarjeta que abre y un `title` encima pone un segundo cartel compitiendo con ella.

⚠️ **(c2) MIDE EL ORDEN Y NO LA PRESENCIA**: el globo va **antes** de «Permitir», que es la
respuesta.

**Lo que lo pone rojo:** las mutaciones 28 a 33.
