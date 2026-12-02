# Guía de prueba manual — lote 23 (contrato 1.5 de CeiboLink: §Q1, §Q2 y los cuatro «?»)

Lo que esta guía cubre es **lo que la batería no puede probar**: el puente **real 1.5.1** y un
**ecógrafo real**. Todo lo que está abajo se midió contra el conector **falso** del arnés con datos
sintéticos; lo de acá es para hacerlo con el puente de verdad, en el hospital o en el consultorio.

**Antes de empezar:** CeiboLink **1.5.0 o 1.5.1** instalado y encendido, EcoSmart abierto en
Configuración, Modo Avanzado y «Activar CeiboLink» prendido.

---

## L23-1 · La tarjeta en dos bloques, con el puente real

1. Abrí **Configuración → CeiboLink → «Datos para el ecógrafo»**.
2. Arriba tienen que seguir los **chips de siempre**: Puerto DICOM, Nombre (AET) y una Dirección
   por cada dirección de la computadora, cada uno con su «Copiar». **Nada de eso cambió.**
3. Debajo, la sección **«Qué escribir en el ecógrafo»**, con **dos bloques por cada dirección**:
   - **«La dirección del ecógrafo»** → dirección, máscara y puerta de enlace, con el «?» al lado
     de la puerta y la nota del puente debajo.
   - **«Adónde manda el ecógrafo»** → dirección de **esta** computadora, puerto y nombre (AE).
4. **Lo que hay que mirar:** que las dos direcciones sean **distintas**. La del primer bloque va en
   el menú de red del equipo; la del segundo, en su destino DICOM.
5. Apretá **«Copiar»** del primer bloque y pegalo en cualquier parte. Tiene que salir **un renglón
   por dato, con su rótulo**, y el aviso de arriba nombrar el bloque y no volcarte los tres
   renglones.

**Qué reportar:** si alguno de los dos bloques no sale, si los números no coinciden con lo que el
equipo pide, o si la nota de la puerta de enlace sale cortada o con etiquetas raras.

---

## L23-2 · Con una sola dirección y con dos (el caso del hospital)

1. Con **el cable solo** enchufado: tiene que haber **un** par de bloques y **ningún** rótulo de
   «Para la dirección…».
2. Enchufá también el **Wi-Fi** (o dejá los dos adaptadores con dirección) y volvé a abrir.
   Ahora tienen que salir **dos** secciones, cada una rotulada con su dirección y con **cable** o
   **Wi-Fi**, y arriba la línea que dice que **CeiboLink no puede saber cuál es** y que elijas.
3. **Lo que hay que mirar:** que la dirección que cada sección sugiere para el ecógrafo sea de
   **su propia calle** —la del cable y la del Wi-Fi tienen que ser distintas— y que **ninguna
   sección esté escondida**.
4. **Desenchufá el cable** sin cerrar la pantalla y apretá «🔄 Actualizar». Esa sección tiene que
   quedar **más gris y más chica**, pero **legible** y con su «Copiar» andando.

**Qué reportar:** si la página elige una por vos, si una sección no aparece, o si la sugerencia cae
en una calle que no es la de esa dirección.

---

## L23-3 · Cuando el puente NO puede sugerir una dirección

1. Con el cable **sin** dirección fija —o sea con una **169.254.x.x**—: el bloque «La dirección del
   ecógrafo» **no** tiene que salir, y en su lugar una línea que dice que esa dirección **se la
   asignó sola la computadora** y que hay que fijarle una a mano.
2. El bloque **«Adónde manda el ecógrafo» SÍ tiene que salir**, porque no depende de la máscara.
3. **Qué reportar:** si el bloque falta **sin** decir por qué, o si el motivo que dice no es el que
   corresponde.

---

## L23-4 · El panel «Comprobar la conexión», con el puente real

1. En la cabecera de la tarjeta, al lado de «🔄 Actualizar», tiene que estar
   **«🩺 Comprobar la conexión»** con su «?».
2. Apretalo. Tienen que salir los **seis** pasos, con su resumen arriba y el conteo debajo.
3. **Lo que hay que mirar, y es lo más importante:** un paso con un **«?» gris** significa **«no se
   pudo medir»** y **NO** es una falla. En una Mac el paso del puerto 4242 suele venir así, porque
   no hay regla de firewall que consultar. **Un «?» no te manda a arreglar nada.**
4. Con el ecógrafo **sin configurar**: el paso «El ecógrafo llegó hasta CeiboLink» tiene que salir
   en **✗**, **destacado**, y con sus viñetas de qué hacer.
5. Configurá el equipo con los dos bloques de L23-1 y apretá **«Verificar»** en el menú DICOM del
   ecógrafo. Volvé a apretar «Comprobar la conexión»: ese paso tiene que pasar a **✓**.
6. Mandá una imagen. El último paso tiene que pasar a **✓**, y si el equipo es nuevo tiene que
   salir en **✗** diciendo que está esperando que lo autorices.

**Qué reportar:** cualquier paso que salga en **✗** cuando en realidad funciona, cualquier «?» que
debería ser un ✓ o un ✗, y cualquier texto de «qué hacer» que mande a hacer algo que no corresponde
a este equipo. **Los textos son del puente**: si alguno está mal, se arregla allá y no en EcoSmart.

---

## L23-5 · El botón cuando CeiboLink no responde

1. **Cerrá CeiboLink** sin cerrar EcoSmart y apretá «🔄 Actualizar».
2. La luz tiene que decir **«No responde»**, con su aviso y, debajo, el botón
   **«🩺 Comprobar la conexión»**.
3. Apretalo: tiene que decir que **no pudo comprobar** y nombrar **las dos** causas —el programa
   apagado y el permiso de red local negado—. **No** tiene que salir un error corto ni un panel a
   medio dibujar.
4. **El caso que de verdad importa:** con CeiboLink **encendido** pero el permiso de red local de
   Chrome **negado**, el síntoma es el **mismo**. Si te pasa, aceptá el permiso y volvé a probar.

---

## L23-6 · Los cuatro «?»

Apretá los cuatro y mirá que abran su tarjeta, que se cierre con Escape y que el texto diga algo
que te sirva:

| dónde | qué tiene que decir |
|---|---|
| al lado de «Comprobar la conexión» | que el **ping con error es normal** y que la prueba que vale es el «Verificar» del equipo |
| al lado del campo del código | que se escribe **una vez** por computadora y por navegador |
| en la fila de un equipo que espera decisión | que **no es un error**: falta tu decisión, y se arregla con «Permitir» |
| en la fila de la puerta de enlace | que **no es una salida a internet** y que la pide el equipo para dejar guardar |

**Qué reportar:** cualquier texto que no se entienda, que sobre, o que mande a hacer algo que en tu
equipo no aplica.

---

## L23-7 · Contra un CeiboLink 1.4.0 (el que está publicado)

**Esto es lo que garantiza que nadie pierda nada al actualizar EcoSmart sin actualizar el puente.**

1. Con un CeiboLink **1.4.0** instalado, abrí la tarjeta.
2. Tiene que verse **exactamente como antes de esta tanda**: los chips de siempre con su «Copiar»,
   **sin** los dos bloques nuevos, **sin** el botón de comprobar y **sin** ninguno de los cuatro
   «?» nuevos.
3. **Qué reportar:** cualquier cosa nueva que aparezca, y cualquier error en pantalla.

---

## Lo que esta guía NO puede contestar, y lo hará el hospital

- Si la **dirección que el puente sugiere** para el ecógrafo está **libre de verdad**. El contrato
  lo dice: el puente mira su propia máquina y **no sale a la red a preguntar**. Si en esa calle hay
  otra máquina con esa dirección, hay que elegir otra a mano.
- Si la **puerta de enlace hace falta** en **tu** equipo. Depende del modelo: hay equipos que no
  dejan guardar sin ella y otros que sí.
- Si con **router en el medio** (no cable directo) el puente propone una dirección para el ecógrafo
  o deja ese bloque sin dibujar. **Depende de la máscara que el sistema le dé a esa interfaz**, y
  eso lo decide el puente, no EcoSmart.
- Qué dicen los **seis pasos** con un ecógrafo de verdad del otro lado, y si alguno viene en «?»
  donde debería venir medido.
