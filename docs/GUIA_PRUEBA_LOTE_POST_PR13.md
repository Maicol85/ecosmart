# Guía de prueba — Lote post-PR13 (2026-11-28)

> ⚠️ **Desde el LOTE 24 (05/12/2026) los dos controles ya no se ven iguales**: el que **elimina** de la biblioteca es un **🗑** y el que **saca del PDF** es una **✕ chica y gris**. Donde abajo diga «✕ roja» de la biblioteca, hoy es el tacho.

Un paso por grupo. Lo que hay que mirar y lo que tiene que pasar. Nada de esto necesita abrir la
consola: todo se ve en pantalla.

---

## 0 · Antes que nada: tocá CADA miniatura de la biblioteca

**Este paso va primero porque es el que encontró el defecto del lote BIB-1 (28/11/2026): cada
miniatura abría OTRO archivo.**

1. Abrí un estudio **guardado** que tenga de todo en la biblioteca: imágenes fijas del pendrive,
   **al menos una captura** o una imagen cuyo espacio del informe hayas borrado con la ✕ de la
   grilla, y **dos o tres cineloops**.
   ⚠️ **La captura o la fija sin espacio en el informe es la parte que importa.** Con **sólo**
   cineloops el defecto no se veía: hace falta que la zona de abajo tenga las dos secciones
   —«IMÁGENES FIJAS» **y** «CINELOOPS»— a la vez.
2. Andá a **Imágenes** y bajá hasta **«🎞️ Archivos del estudio»**.
3. **Tocá cada miniatura, una por una, en las dos secciones.** Después de cada una, cerrá el
   visor y seguí con la siguiente.

**Qué tiene que pasar, en cada una:**

- La que dice **«▶️ N cuadros»** abre un **cineloop de esos N cuadros** —el contador de abajo dice
  «1 / N»—, **no** una imagen fija que diga «1 / 1».
- La que dice **«📏 DICOM»** abre **esa** imagen.
- La que dice **«📋 documento»** abre **ese** documento en grande.
- **El cineloop reproduce**: apretá ▶️ y el contador tiene que avanzar. Volvé a apretarlo y tiene
  que pausar.
- **Se puede medir**: con un cineloop abierto, **Medir** → **Deformación** → **Strain VI** →
  elegí la vista → **Paso 1** y arrastrá el contorno del endocardio, del anillo lateral al septal
  pasando por el ápex. El contorno tiene que quedar dibujado y el panel pasar al paso 2.

4. Y mirá **la ✕ roja** de una tarjeta cualquiera: el cartel que pregunta tiene que nombrar **ese**
   archivo —sus cuadros o su peso— y no los de otro.
   ⚠️ **Esto era lo más grave y no se veía:** la ✕ pedía borrar el archivo equivocado.

**Si alguna miniatura abre otra cosa, o si un toque no hace nada, pará y avisá.** «Un toque que no
hace nada» es la segunda red del arreglo: prefiere quedarse muda antes que abrir o borrar el
archivo de al lado.

---

## A · El aviso quemado en la captura del mapa

1. Visor → **Medir** → herramienta **Deformación** (strain del VI) → trazá las dos fases de una
   vista y confirmá, hasta que abajo aparezca el mapa **«Strain por territorios»**.
2. Apretá **📸 Capturar** (o «Guardar en imágenes»).
3. Abrí la imagen que quedó guardada y mirá **las dos líneas de abajo**.

**Qué tiene que pasar:** las dos líneas se leen **enteras**, sin cortarse a los costados ni
quedar mordidas arriba o abajo. Si no entran en una línea, se parten en dos o tres renglones
centrados, con aire a los dos lados. **Ninguna palabra puede faltar** y no tiene que haber
puntos suspensivos.

> Antes: a 640 px la primera línea medía 850 px contra un canvas de 640, o sea **105 px cortados
> a cada lado**. El PDF usa la misma imagen, así que sale igual.

---

## B · Copiar el informe a Pages en letra 11

1. Informe → **Cuadros** → el botón de **copiar el informe** (el de la derecha).
2. Abrí **Pages** con un documento en blanco y pegá.
3. Seleccioná todo el texto pegado y mirá el **tamaño de letra** en el panel de la derecha.

**Qué tiene que pasar:** **11**, en todo el texto — títulos, párrafos y viñetas. Las negritas, los
subrayados y las viñetas tienen que seguir igual que antes.

> Esto estaba en 14. La causa: macOS convierte los puntos a píxeles a 96 ppp y después lee esos
> píxeles **como puntos**, así que «11 puntos» llegaba como 14,5. Ahora se declara en píxeles.
>
> ⚠️ **Lo que falta probar, y es de Maicol: pegarlo también en WORD.** Word tiene su propio
> importador y respeta los puntos; si ahí sale chico, avisá y es cambiar **una línea**.

---

## C · El NT-proBNP de cardio-oncología, y el ⓘ del Simpson

1. **Cardio-oncología** → HFA-ICOS → columna **Humoral** → la casilla
   **«BNP / NT-proBNP basal elevado»**.

**Qué tiene que pasar:** debajo del rótulo dice **«por encima del límite superior del laboratorio
local»** — sin el «375–600» y sin el cartelito «CRITERIO DE ECOSMART» — y al lado hay un **ⓘ**.
Tocá el ⓘ: abre una tarjeta que explica qué es el marcador y cita **Lyon 2022**, y **la casilla
NO se tilda** al abrirlo.

2. Visor → **Medir** → **Simpson** → el **ⓘ** de «Simpson — notas de método».

**Qué tiene que pasar:** ya **no** están las frases «en diástole y en sístole **por separado**»,
«qué lado queda más alto **depende de la geometría**» ni «**los valores normales** con los que se
clasifica salen de biplano». Lo demás sigue igual.

---

## D · Corregir el trazado sin soltar

1. Visor → **Medir** → cualquier herramienta de contorno (**Área**, **Simpson**, **Deformación**,
   **LARS** o **Strain VD**).
2. Empezá a trazar y, **sin soltar**, volvé con el dedo (o el mouse) **sobre la línea que ya
   dibujaste**.

**Qué tiene que pasar:** la línea **se va borrando** hasta donde retrocediste. Si volvés a
avanzar, sigue dibujando desde ahí. **Soltar sigue cerrando y midiendo igual que siempre.**

**Probá también:** un trazo corto de dos o tres puntos no tiene que borrarse, y acercarse al otro
lado de la pared (sin volver sobre tu propia línea) no tiene que borrar nada.

---

## E · Volver atrás si elegiste mal la vista

1. Visor → **Medir** → **Deformación** → elegí un cineloop y declará una ventana (A4C, A2C o A3C).
2. Buscá el botón **«‹ Cambiar vista»** y tocalo.

**Qué tiene que pasar:** vuelve a la pantalla donde se elige la ventana, con un botón
**«Seguir en A4C»** (o la que estabas usando) para volver sin cambiar nada. **Lo que ya
confirmaste en otras ventanas no se pierde.**

3. Ahora trazá un contorno y, **sin confirmarlo**, tocá «‹ Cambiar vista».

**Qué tiene que pasar:** **pregunta** si querés descartar ese trazado. Si decís que no, todo
queda como estaba.

---

## F · LARS y strain del VD

1. Visor → **Medir** → **Strain VD**.

**Qué tiene que pasar:** el texto pide trazar **del anillo tricuspídeo lateral hasta el ápex del
VD** — ya **no** dice «hasta el anillo septal», que se contradecía con «no incluyas el septo».
El nombre de la guía, su tabla y su folio **ya no están en la pantalla**: están en el **ⓘ** nuevo
del panel, con autor y año.

2. **LARS**: trazá los tres contornos **en tres cuadros distintos** del ciclo.

**Qué tiene que pasar:**
- Cada contorno **se ve sólo en su cuadro**. Movés el cuadro y los otros dos no aparecen encima.
- En el paso 3 el panel explica que la **pre-contracción** es el punto donde **empieza la onda P**,
  y avisa (sin bloquear) que **sin ECG a la vista o en fibrilación auricular** ese punto no se
  puede identificar y sólo el **reservorio** es confiable.
- El renglón del reservorio dice **«normal 18 % o más»**, sin nombrar la guía; el **ⓘ** del panel
  cita autor, año y folio.
- Si los tres cuadros quedaron en el orden equivocado, el conducto y la contracción salen con **un
  solo signo menos** (antes salía «−−39,0»), y el aviso de orden sigue apareciendo.

> ⚠️ **El corte de 18 % NO se cambió, y es a propósito.** Lo pedido era revisarlo contra el 23 %:
> leída la guía de strain de la ASE (Thomas 2025, hoja 23, folio 1007), ahí dice que **el comité
> respalda el < 18 %**; el 23 % es de **un estudio de 139 pacientes** que esa guía cita, no su
> recomendación. El valor **normal** del reservorio sí se precisó: **39 %** (hoja 11, folio 995).
>
> **Queda una decisión tuya:** esa misma hoja publica normales para el **conducto (23 %)** y la
> **contracción (17 %)**, que hoy la app muestra como «sin corte publicado». Agregarlos es
> contenido clínico y lo decidís vos.

---

## G · La flecha de la tabla de cálculos del SGL

1. **Contractilidad** → pestaña del **SGL** → cargá los diecisiete segmentos con números.
2. En la tabla **«Cálculos de strain»**, en la fila del promedio de 17 segmentos, tocá el ícono de
   **calculadora** y después la **flecha**.

**Qué tiene que pasar:** la flecha escribe ese promedio en el campo **«SGL global (%)»**. Los
íconos se ven **chicos** (14 px) pero **se tocan cómodo** (44 px alrededor). Antes de calcular, la
flecha está apagada y al tocarla **dice por qué**.

> **Esto ya estaba hecho y no se cambió nada**: se verificó que coincide con lo acordado.

---

## H · El visor a pantalla completa

1. Visor → arriba a la derecha de la imagen hay tres botones apilados: **tamaño**, **columna** y,
   **debajo de ése**, el de **pantalla completa**. Tocalo.

**Qué tiene que pasar:**
- La imagen pasa a **pantalla completa de verdad** (sin la barra del navegador).
- Los controles **flotan sobre la imagen** y **se esconden solos a los ~3 segundos** sin mover
  nada. Movés el mouse, tocás la pantalla o apretás una tecla y **vuelven**. El botón para salir
  **nunca se esconde**.
- **Esc** sale de pantalla completa.
- **Clic o toque sobre la imagen**: pausa y reanuda, con un **▶ / ⏸** que se desvanece en menos de
  un segundo. Con la **columna de medidas a la vista** y fuera de pantalla completa, el clic
  **no** cambia nada de lo que hacía antes.
- **Barra espaciadora**: pausa y reanuda.
- **Mientras estás midiendo**, el clic **sigue midiendo** y **no pausa**.

**Probá también:** con un botón enfocado, la barra espaciadora tiene que **apretar ese botón** y
no pausar el video.

---

## Si algo no cumple

Decime **cuál paso** y **qué viste**. Todo lo de este lote está en commits locales, **sin push**:
volver atrás es un comando.

---

# Lote 14 (2026-11-28) — cuatro pasos nuevos

Estos cuatro son de la tanda del **28/11 a la tarde**, la que rehízo el flujo del Strain VI. Van
después de los de arriba y cada uno es de una tarea.

---

## L14-1 · Strain VI: ya no pide elegir el cineloop, y se puede corregir

1. Abrí un **cineloop** del pendrive —uno de verdad, de muchos cuadros— y tocá **Medir**.
2. Si la imagen no trae escala, tocá la imagen: te lleva a calibrar (eso es el paso L14-2).
3. Tocá **Deformación → Strain VI**.

**Qué tiene que pasar:**

- **NO** aparece la lista de cineloops: el panel abre **directo** en el trazado, con la fila
  **«Ventana: A4C A2C A3C»** arriba.
- Los tres botones de ventana se ven **apagados** (grises). Ninguno azul.
- Tocá **A4C**: ése y sólo ése queda **azul**.
- Trazá la **diástole** y apretá «Confirmar diástole». Movete de cuadro y trazá la **sístole**.
  ⚠️ **Mientras falta una fase, el contorno de la otra NO se ve en este cuadro.** Con las **dos**
  medidas, los dos se dibujan juntos: ahí es cuando hay algo que comparar.
- Con el par listo, en la fila de **A4C** aparece un botón chico **«Quitar»**.

**Ahora probá las salidas, en este orden:**

4. Empezá a trazar algo y apretá **«Rehacer este trazado»** → se borra **sólo** lo que estabas
   dibujando. El bull's eye y la A4C siguen.
5. Apretá **«Empezar de nuevo en A4C»** → pregunta, y al aceptar borra **sólo la A4C**. Las otras
   ventanas y el bull's eye **no se tocan**.
6. Tocá **«➕ Sí, agregar otra vista»** → ahí **sí** aparece la lista.
   ⚠️ **Mirá la lista con atención: tiene que traer SOLO cineloops.** Ningún «Cuadro 110 de
   161 · 1 cuadros», ninguna «Medición», ningún «Doppler — Aórtica». Eso era lo que hacía que
   «no reprodujera» y dijera «1 / 1».
7. En la lista, apretá **«‹ Volver al trazado»** → vuelve sin elegir nada y **sin perder** lo
   confirmado.
8. Elegí otro cineloop real, y una vez ahí apretá **«‹ Elegir otro cineloop»** → vuelve a la lista.
   Lo confirmado en la otra ventana **sigue**.

**Si algo de esto borra el bull's eye o una ventana que no era, pará y avisá.**

---

## L14-2 · La calibración: el aviso arriba, y vuelve sola a tu herramienta

1. Abrí una imagen **que no traiga escala** (una captura de pantalla, o un archivo sin la regla
   declarada) y tocá **Medir**.
2. Elegí una herramienta que necesite escala: **Simpson**, **Área** o **Strain VI**.

**Qué tiene que pasar:**

- Arriba, **a la derecha del cuadro «Etiqueta:»**, aparece una línea corta en amarillo:
  «⚠️ Antes de medir, calibrá la escala…». **Ya no ocupa lugar en la columna de medidas.**
- **Tocá la imagen para medir.** La herramienta que tenías se apaga, la app pasa **sola** a
  **Distancia** en modo calibrar, y el aviso sigue arriba.
- Marcá dos puntos de una distancia conocida y escribí los **milímetros**.
- **Al aceptar, la app vuelve SOLA a la herramienta que habías elegido** y el aviso **desaparece**.
- Nada de lo que tenías trazado se perdió.

**Probá también:**

- Sobre una imagen que **sí** trae su escala: **no** sale ningún aviso y el trazado arranca
  derecho. Y «Recalibrar» ahí **no** trae el aviso de vuelta.
- Sobre un **Doppler espectral** sin escala de velocidad, con la herramienta **Velocidad**: el
  aviso dice que falta la **escala de velocidad** y tocar la imagen te lleva a calibrarla.
- Sobre una imagen donde el **eje del tiempo** no viene en el archivo, con **Tiempo** o **VTI**: el
  aviso lo **dice** —ese eje no se puede fijar a mano— y la herramienta **no** cambia.

---

## L14-3 · Un solo «Guardar en biblioteca» y un solo «Limpiar»

1. Con un estudio abierto, medí **algo de Doppler** (por ejemplo la Vmax aórtica) y **algo de 2D**
   (por ejemplo el DDVI).

**Qué tiene que pasar:**

- En la columna hay **UN** botón «💾 Guardar en biblioteca», **UN** «🗑️ Limpiar» y **UN** ⓘ. Ya no
  hay uno debajo de «Elegí una válvula…» y otro debajo de «Elegí un grupo…».
- Abrí el **ⓘ**: dice qué se guarda y qué no, **sin contradecirse**. Ya no dice «estas mediciones
  NO se guardan» al lado de un botón que las guarda.
- Apretá **«Guardar en biblioteca»** y andá a **Imágenes → Archivos del estudio**: tienen que
  aparecer **las dos** tarjetas, «Doppler — …» y «2D — …», con su hora. **Nada de lo que medías se
  pierde.**
- Apretá **«Limpiar»**: **pregunta** y **nombra** lo que va a borrar, estructura por estructura.
  Cancelá: no se borra nada. Aceptá: se borran **las dos** tablas.
  ⚠️ **Esto es más amplio que antes**: antes cada «Limpiar» se llevaba sólo la válvula o el grupo
  que tenías abierto. Hoy se lleva todo lo medido en esa imagen, y por eso pregunta nombrándolo.
- Las tarjetas que ya guardaste en la biblioteca **no se tocan**.

---

## L14-4 · Menos texto en la columna

1. Entrá a **Strain VI**, después a **LARS** y después a **Strain VD**.

**Qué tiene que pasar, en los tres:**

- Cada paso es **una línea corta**: qué paso es, en qué fase pausar y por dónde trazar.
- El recuadro de colores con «Momento correcto para diástole / sístole» y sus tres renglones
  **ya no está en la columna**.
- Al lado del paso hay un **ⓘ**. Abrilo: ahí están el momento del ciclo, la advertencia de que el
  orden de los rótulos importa y las notas de método. **No se perdió nada, sólo se movió.**
- **Lo que sigue a la vista**, y tiene que seguir:
  - el **descargo** de método, junto al resultado («dos contornos manuales», «no se integra al
    informe firmado»);
  - en el **Strain VD**, el aviso **«No incluyas el septo interventricular»**;
  - los avisos de **lo que está pasando**: «Trazado listo», «Cambiaste de cuadro», «Cambiaste de
    imagen».

**Si falta alguno de esos tres, pará y avisá**: son los que evitan un error, no notas de método.

---

# Lote 15 (2026-11-29) — cuatro pasos manuales

⚠️ **TRES DE ESTOS PASOS NO SE PUEDEN AUTOMATIZAR DEL TODO Y HAY QUE HACERLOS A MANO.** La
pantalla completa real exige un gesto del usuario con la ventana al frente, y el arnés del suite
no la trae al frente (ver `L15-g`); el modo «solo video» con **dos vistas** necesita un estudio
guardado con dos cineloops (ver `L15-d`).

## L15-1 · La Fallot reparada ya no se despierta con datos ajenos

1. **Nuevo estudio.**
2. En **Doppler**, cargá sólo la **Vmax pulmonar** en `1` m/s. El gradiente pulmonar se calcula
   solo y dice `4`.
3. Abrí **Evidencia** (el botón del Informe) y andá a **C. Congénitas**.

**Qué tiene que pasar:**

- En Evidencia **no aparece ninguna sección de Fallot** —ni la de insuficiencia pulmonar ni la
  del ventrículo derecho—.
- En C. Congénitas, la tarjeta de la Fallot reparada **no dice nada**: su conclusión sigue en «—».
- Lo mismo si en vez de la velocidad escribís el **gradiente pulmonar a mano**, y lo mismo con la
  **IP moderada** de Válvulas o con el **Ø del TSVD** de VD/AD.

4. Ahora, en la sección de la Fallot reparada, poné **CIV residual: Sí**.

**Qué tiene que pasar:** la sección se despierta como siempre, **las dos** secciones de Evidencia
aparecen, y si la Vmax pulmonar sigue cargada el texto usa ese gradiente diciendo de dónde sale.

5. Con la conclusión escrita, mirá la tarjeta de C. Congénitas a **1440 px**: el rótulo
   **«Conclusión» tiene que quedar ARRIBA** del texto, no a la altura del medio.

## L15-2 · El botón de pantalla completa y el modo «solo video»

1. Importá un cineloop y abrilo en el visor.
2. Mirá el racimo de botoncitos de **arriba a la derecha de la imagen**.

**Qué tiene que pasar:** son **cuatro**: el de tamaño, el de la columna, el de **pantalla
completa** —un cuadradito **azul** con las cuatro esquinas, que se ve de verdad sobre la
ecografía— y **debajo de él uno nuevo**, el del modo solo video, con un rectángulo y el triángulo
de reproducir adentro. Pasá el mouse por los dos: dicen qué hacen.

3. Tocá el de **pantalla completa**. El navegador esconde sus barras; el visor conserva su
   columna y se puede seguir midiendo. Tocá de nuevo y vuelve.
4. Tocá el del **modo solo video**.

**Qué tiene que pasar:**

- Toda la pantalla en **negro**, el video **lo más grande posible y sin deformarse**, con las
  franjas negras a los costados o arriba y abajo.
- **Nada más que cuatro controles**: cuadro anterior, reproducir/pausar, cuadro siguiente y la
  barra de cuadros con su contador, que **se lee**. Y el **✕ de salir** arriba a la derecha.
- **Ni columna, ni herramientas de medir, ni Capturar.**
- **No toques nada tres segundos**: los controles se van. El **✕ se queda**, apagado. Mové el
  mouse: vuelven.
- La **barra espaciadora** pausa y reanuda, las **flechas** pasan de cuadro, **Esc** sale.

5. Salí del modo y volvé a mirar lo que tenías: **las mediciones, la escala calibrada, el cuadro
   en el que estabas y la columna** tienen que estar exactamente como antes.

⚠️ **CON DOS VISTAS ABIERTAS**: el modo muestra **la vista activa**, o sea la última que tocaste.
Si muestra la otra, **avisá**: eso es lo que `L15-d` dejó sin medir.

6. Volvé a **pantalla completa** con la columna visible y mirá el **borde de abajo de la imagen**:
   la franja de reproducir **no tiene que taparlo**, y el contador se tiene que leer.

## L15-3 · Calibrar en pantalla completa

**Éste es el defecto que el lote vino a cerrar.** Antes, el cuadro se abría invisible.

1. Abrí un cineloop **sin escala** (una imagen donde la app pida calibrar) y entrá a **pantalla
   completa**, con la columna visible.
2. Elegí **Distancia** y marcá **dos puntos** sobre la imagen.

**Qué tiene que pasar:** se abre el cuadro **«Escala de la imagen»**, **se ve**, y pide los
milímetros. Escribí un número y aceptá: la escala queda fijada y se puede medir en milímetros.

3. Repetí con **Calibrar vel.**, con un **ⓘ** del panel de medición y con el **selector de
   cineloop** («Elegir otro cineloop» o «➕ Vista»). Los tres se tienen que ver.
4. Con el cuadro de los milímetros **abierto**, apretá **Esc**: tiene que cerrarse **el cuadro**
   y el visor tiene que **seguir en pantalla completa**.
5. Volvé a abrirlo, escribí un número y **salí de pantalla completa** con la tecla del sistema o
   con el gesto del navegador: el cuadro **tiene que seguir ahí**, con tu número intacto.

## L15-4 · «Causas a considerar»

1. **Nuevo estudio.** Mirá debajo del botón **«📋 Evidencia»** del Informe: **no hay nada**.
2. Cargá una **insuficiencia mitral moderada**.

**Qué tiene que pasar:** aparece un **cuadradito muy chico**, con borde celeste y un puntito,
**centrado justo debajo** de Evidencia. Y **nada más de la pantalla se mueve** al aparecer.
Pasá el mouse: dice «Orientación según hallazgos» y **cuántos hallazgos** tiene.

3. Cargá además una **FEVI de 35 %** con el **VI dilatado**, **espesores de 14 mm**, un **SGL de
   −12 %**, una **IA severa**, una **IT moderada**, un **TAPSE de 12 mm** y una **estenosis
   aórtica**.
4. Tocá el cuadradito.

**Qué tiene que pasar:**

- Se abre un **cajón flotante** con una tabla de **cuatro columnas**: Hallazgo (con el dato del
  paciente en una **pastilla celeste**), Causas a considerar, Qué preguntar o buscar y Qué aporta
  el eco.
- Las filas van agrupadas en **«Cavidades y función»** y **«Válvulas — causas de la lesión»**.
- Cada fila tiene su **ⓘ**: abrilo y tiene que citar **autor, revista y año**, y decir que no es
  recomendación terapéutica.
- Abajo, el pie fijo: **«No constituye recomendación terapéutica. No forma parte del informe ni
  del PDF.»**
- **Con el cajón abierto, escribí en el informe**: tiene que dejarte, y el cajón quedarse abierto.
- Cierra con la **✕**, con **Esc** y **tocando afuera**.

5. **Volvé a «Nuevo estudio».**

**Qué tiene que pasar:** el cuadradito **desaparece en el acto**, sin tener que tocar ningún campo.
⚠️ **Esto es lo que la banda destapó**: el resultado de la función diastólica sobrevivía a «Nuevo
estudio», así que la fila de función diastólica seguía apareciendo con el formulario **en cero**.
Si volvés a ver el cuadradito con todo vacío, es esa fuga.

5. Cargá una **insuficiencia pulmonar LEVE**: **no tiene que agregar ninguna fila**.
6. **Nuevo estudio**: el cuadradito desaparece y nada se mueve.

⚠️ **LO QUE TODAVÍA NO TIENE FILA, Y ESTÁ DECLARADO**: trastornos sectoriales, aurícula izquierda,
aurícula derecha, insuficiencia pulmonar, estenosis mitral, tricuspídea y pulmonar. Son las siete
que la biblioteca de fuentes no sostiene — ver `L15-f`, con el documento que haría falta para cada
una. Si alguna te hace falta, decime cuál y qué documento usamos.

---

# LOTE 16 (2026-11-29) — cuatro pasos

Tres son los defectos que reportaste y el cuarto son las filas nuevas. **Ninguno de los tres
defectos era del lote 15**: los tres se reprodujeron igual en el árbol anterior, y el único que de
verdad «no pasaba antes» es el de las marcas al reproducir, que entró con la tanda P13 del 22/11.

---

## L16-1 · «Medir» en una fila del cajón Doppler, con DOS imágenes abiertas

**Esto es lo que te pasaba**: calibrabas la velocidad, medías a mano y funcionaba; tocabas
«Medir» en la fila y salía «Esta imagen no trae la escala de velocidad».

1. Abrí un cineloop **2D** en el visor y prendé **Medir**. Elegí **Distancia**.
2. Tocá **«➕ Vista»** y abrí en la segunda vista un **Doppler espectral** cuya escala el
   ecógrafo no declare.
3. En la vista del Doppler elegí **Velocidad** y **calibrá la escala a mano** (dos puntos del eje
   con su valor).
4. Abrí el cajón **Doppler**, elegí la válvula y tocá **«Medir»** en una fila —Vmax VAo, VTI
   TSVI, VTI VAo—.

**Lo que tiene que pasar:** *no* sale ningún cartel, y la herramienta queda armada **en la imagen
del Doppler** —la que estabas midiendo—, no en el 2D de al lado.

**Y lo que NO tiene que haber cambiado**, que es la otra mitad:

5. En la misma vista del Doppler, **descartá la calibración** (o abrí un Doppler sin escala y sin
   calibrar) y volvé a tocar «Medir» en una fila.
   → Ahí el cartel **sí** tiene que salir, con su botón **«Calibrar ahora»**, y **sin** armar nada.
6. Con la velocidad calibrada pero sobre una imagen **sin eje de tiempo**, tocá «Medir» en una
   fila de **VTI**.
   → Sale un cartel que habla del **eje del tiempo** y **sin** botón «Calibrar ahora»: ese eje lo
   tiene que traer el archivo y a mano no se puede fijar.
7. Mirá el renglón de aviso de arriba, al lado de **«Etiqueta:»**: tiene que estar en la vista
   del Doppler y **no** en la del 2D.

---

## L16-2 · Darle PLAY con algo medido

**Esto es lo que te pasaba**: el contorno del Simpson —y cualquier marca— quedaba fijo sobre el
video, dibujado en el cuadro 42 cuando lo habías medido en otro.

1. Abrí un cineloop y prendé **Medir**.
2. **Calibrá la escala a mano** (si la imagen no la trae) y después medí una **distancia**.
   Ahora tenés dos trazos en pantalla: la **regla de calibración** y la **medición**.
3. Tocá **▶ Reproducir**.

**Lo que tiene que pasar:** las **marcas de medición desaparecen** en el acto y la **regla de
calibración se queda visible**.

⚠️ **La regla que se queda es una decisión mía que tenés que confirmar.** La dejé visible porque
es de la **imagen** y no del cuadro: si se escondiera, mientras el video corre no tendrías forma
de ver con qué escala se está midiendo. Si la querés escondida también, decímelo — es sacar una
línea.

4. Tocá **⏸ Pausa** en un cuadro cualquiera.
   → Vuelven **las marcas de ESE cuadro**. Si en ese cuadro no medíste nada, no vuelve ninguna, y
   eso es correcto.
5. Volvé con las flechas al cuadro donde habías medido.
   → Reaparece la medición, con su número.
6. Mirá el **cuadro de resultados de abajo**: los números **no** se perdieron en ningún momento.
7. Con **dos vistas** abiertas, dale PLAY a **una sola**.
   → La que corre esconde sus marcas y la **quieta sigue mostrando las suyas**.

---

## L16-3 · El área del VD, diástole y sístole

**Esto es lo que te pasaba**: marcabas el área en diástole, pasabas a la sístole y el contorno de
la diástole seguía dibujado encima.

1. Abrí un cineloop del ventrículo derecho y prendé **Medir**. Elegí **Área**.
2. Elegí **«VD diást.»** y trazá el área en el cuadro de la **telediástole**.
3. Pasá al cuadro de la **telesístole** con las flechas.

**Lo que tiene que pasar:** el contorno de la **diástole ya no se ve**.

4. Elegí **«VD sist.»** y trazá el área ahí.
   → En ese cuadro se ve **sólo** la sistólica.
5. Volvé al cuadro de la diástole.
   → Se da vuelta: se ve **sólo** la diastólica.
6. Mirá la tabla de medidas: **las dos áreas siguen ahí** y el **FAC** sigue calculado. El dato no
   se perdió — lo único que cambió es **cuál se dibuja**.

---

## L16-4 · Las siete filas nuevas de «Causas a considerar»

El cuadradito de orientación —el de abajo del botón **Evidencia**, en el Informe— tenía nueve
filas. Ahora tiene dieciséis.

1. Cargá **una** de estas cosas, de a una, y mirá que el cuadradito aparezca y que el cajón
   muestre **esa sola fila**:

   | qué cargar | fila que tiene que aparecer |
   |---|---|
   | un grado de **estenosis mitral** | Estenosis mitral |
   | un grado de **estenosis tricuspídea** | Estenosis tricuspídea |
   | un grado de **estenosis pulmonar** | Estenosis pulmonar |
   | **insuficiencia pulmonar moderada o severa** | Insuficiencia pulmonar |
   | un segmento con **hipocinesia, acinesia o discinesia** | Trastornos sectoriales |
   | **aurícula izquierda** que la app clasifique dilatada | Aurícula izquierda dilatada |
   | **aurícula derecha** que la app clasifique dilatada | Aurícula derecha dilatada |

2. **Y los controles**, que son la otra mitad: con **insuficiencia pulmonar LEVE**, con todos los
   segmentos **normales**, con la aurícula izquierda **normal** y con la derecha **normal**, el
   cuadradito **no tiene que aparecer**.

3. Abrí el cajón con las siete a la vez. Mirá:
   - las cuatro columnas —**Hallazgo**, **Causas a considerar**, **Qué preguntar o buscar**, **Qué
     aporta el eco**— y ninguna celda vacía;
   - la **pastilla celeste** de cada fila con el dato de **tu** paciente;
   - el **ⓘ** de cada fila: tiene que decir de dónde sale, con autor, revista y año, **sin
     folios** y **sin clase ni nivel**;
   - el pie: «No constituye recomendación terapéutica. No forma parte del informe ni del PDF.»

4. **Mirá que ningún texto nombre una guía ni diga qué hacer.** Si ves una sigla de sociedad, un
   folio, una clase, un nivel o un «está indicada», decímelo: es un defecto.

5. Tocá **«Nuevo estudio»**.
   → El cuadradito **desaparece** y el cajón no queda abierto.

6. ⚠️ **UNA COSA QUE TENÉS QUE DECIDIR VOS: la fila de la AURÍCULA DERECHA.** La guía del corazón
   derecho **no enumera etiologías** de la dilatación auricular derecha: lo que dice es cómo
   leerla —puede estar aumentada en deportistas y en varones, y se considera anormal en contexto o
   con hallazgos acompañantes— más la fibrilación auricular de larga data y la hipertensión
   pulmonar. **Esa fila lleva sólo eso.** Si querés que liste causas que esa guía no publica, hay
   que decidir de qué fuente salen: es contenido clínico nuevo.

7. ⚠️ **Y OTRA: los trastornos sectoriales también aparecen con un ANEURISMA.** Pediste
   «hipocinesia, acinesia o discinesia»; el aneurisma es la forma más severa del mismo hallazgo y
   lo dejé activando, para que el peor caso no quedara sin orientación. Si preferís que no, se
   saca.

---

# LOTE 17 (2026-11-29) — las ventanas del Simpson, su panel, y el volumen de la AI

Sello **`v20261129-1248`**, md5 **`2224da23`**. Hacen falta **dos cineloops** del mismo paciente:
uno con la apical de cuatro cámaras y otro con la de dos.

## L17-1 · Cada ventana es independiente y cada trazado se ve sólo en SU imagen

1. Abrí el primer cineloop, tocá **«Medir»** y elegí **«Simpson»**.
   → En la columna de la derecha, arriba de los dos pasos, están los botones **A4C | A2C**, con el
   **A4C encendido**.
2. Pausá en la telediástole, trazá el borde del VI de un lado del anillo mitral al otro y tocá
   **«Listo»**. Pausá en la telesístole, trazá y **«Listo»**.
   → La tabla de la derecha publica la fila del **A4C** con su FEVI.
3. Pasá al **segundo cineloop** con las flechas de archivo.
   → ⚠️ **ESTO ES LO QUE SE ARREGLÓ:** el contorno del A4C **ya no aparece dibujado** sobre la
   imagen del A2C. Antes se veía ahí, con la misma cantidad de tinta.
   → La leyenda verde dice que lo confirmado **sigue contando** y que cada trazado se dibuja
   **sólo sobre su imagen y su cuadro**.
4. Tocá **«A2C»**, trazá sus dos fases y **«Listo»** cada vez.
   → La tabla publica **A4C, A2C y Biplano**. Los números del A4C **no se movieron**.
5. Volvé al primer cineloop.
   → El contorno del A2C tampoco se dibuja ahí. El arreglo es **simétrico**.

## L17-2 · Volver a mirar una ventana ya hecha no arruina la otra

6. Con el A2C completo y el A4C a medio hacer —sólo su diástole—, tocá **«A2C»** para mirarlo.
   → ⚠️ **ESTE ERA EL DEFECTO:** antes, el paso que quedaba marcado era la **sístole** —heredada
   del A4C en curso—, así que el contorno siguiente aterrizaba en el casillero del A2C y **pisaba
   su sístole ya medida**, dejando el A4C parcial para siempre. Hoy el paso que se marca es el que
   **esa** ventana necesita.
7. Trazá cualquier cosa y tocá **«Listo»**.
   → Sale un cartel: **«Esa fase ya está medida»**, y explica que para cambiarla hay que tocar su
   paso. **El A2C queda intacto** y el A4C sigue con su diástole.
8. Tocá el paso **«✓ Sístole»** del A2C y volvé a trazarla.
   → Ahí **sí** se reemplaza, y sólo esa fase: la diástole queda como estaba.

## L17-3 · El Simpson vive en el panel de la derecha

9. Mirá la columna de la derecha mientras medís.
   → **Ventana → Diástole → Sístole → Listo → la tabla → «Empezar de nuevo», «Guardar en
   biblioteca», «Limpiar», «Incluir en PDF» y el ⓘ.** Debajo de las vistas **ya no queda nada** del
   Simpson, y los botones de ventana **no están abajo**.
10. Con sólo la diástole hecha, la fila sale **en cursiva** y con la palabra **«parcial»**, y el pie
    explica que falta la sístole.
11. Tocá **«Nuevo estudio»**.
    → El panel queda **vacío**. Antes seguía mostrando la tabla del paciente anterior.

## L17-4 · Volumen de la aurícula izquierda

12. En la barra de herramientas 2D hay un botón nuevo, **«Volumen AI»**, **entre «Área» y
    «Simpson»**. Tocalo.
13. Pausá en el cuadro de **mayor tamaño auricular** —el final de la sístole del ventrículo— y
    trazá el borde de la aurícula de un lado del anillo mitral al otro. **«Listo»**.
    → La tabla de la derecha publica **«Vol AI mL»** y, si el estudio tiene peso y talla, también
    **mL/m²**. Con una sola ventana la fila va **en cursiva y «parcial»**: falta la otra apical.
    → **No hay círculo** en esa fila.
14. Pasá al otro cineloop, tocá la otra ventana, trazá y **«Listo»**.
    → Aparece la fila **«Biplano»**, con su clasificación, y **un solo círculo**, en esa fila.
15. Tocá el círculo.
    → Carga el volumen biplanar en el campo **«Volumen AI (ml)»** del formulario y queda **verde**.
    Tocalo otra vez y **lo borra del informe**, dejando el número en la tabla.
16. Abrí el **ⓘ** de la tabla.
    → Dice que las confluencias de las **venas pulmonares** y la **orejuela** quedan **afuera** del
    contorno, que la interfase es el **plano del anillo mitral** y que se mide al **final de la
    sístole**. La guía se cita por **autor y año**, sin folio.
17. Dale **play** al cineloop.
    → El contorno **se esconde**. Pausá en otro cuadro: sigue escondido. Volvé **al cuadro donde lo
    trazaste**: **reaparece**.
18. Tocá **«Rehacer»**.
    → Se borra el contorno de **esa** ventana y la otra queda intacta.

## L17-5 · Las dos cosas que tenés que decidir

19. ⚠️ **LAS FILAS DEL SIMPSON NO LLEVARON CÍRCULO, y es una parada mía.** Pediste que el VFD, el
    VFS, el volumen de eyección y la FEVI del A4C se pudieran cargar al informe con el círculo,
    **con la salvaguarda de no escribir un monoplanar en un campo que no sea específico del A4C**.
    Censé el formulario entero: **`VDFVI (ml)`**, **`VSFVI (ml)`**, **`Vol latido (ml)`** y
    **`FEVI (Simpson, %)`** son los cuatro **genéricos**, el selector de método ofrece sólo
    «Simpson biplano», «Teicholz» y «Visual», y **no hay un solo campo en la app que nombre una
    ventana apical**. Un monoplanar escrito ahí sale en el informe firmado como si fuera el
    biplano, lo indexa y lo clasifica contra cortes obtenidos con el método biplano.
    **Lo que haría falta no es un círculo: es un campo que diga el método.** Decidís vos.
20. ⚠️ **EL VOLUMEN MONOPLANAR DE LA AI TAMPOCO SE CARGA**, por lo mismo: `ai_vol` es un campo
    genérico y el método recomendado para él es el biplano. El biplano **sí** se carga. Si querés
    que un monoplanar auricular también se pueda, hay que decidir con qué marca sale en el papel.

---

## Lote 19 (2026-11-30) — cinco pasos, uno por tarea

Cada paso se hace **de a uno** y se marca. Todo en `ecosmart.ceibomed.com` con el sello
**`v20261130-0128`** en el pie.

### L19-1 · El resultado se ve en las dos vistas (TAREA 1)

1. Abrí un cineloop apical, tocá **«Medir»** y elegí **«Simpson»**.
2. Tocá **«➕ Vista»** y abrí un segundo cineloop apical. Tocá **«Medir»** también en esa vista.
3. En la vista de la izquierda trazá la **diástole** y la **sístole** de la **A4C** (tocá «Listo»
   después de cada una).
4. En la vista de la derecha elegí la ventana **A2C** en el selector de arriba y trazá su par.
5. **Mirá las dos columnas de medidas, la de la izquierda y la de la derecha.**
   ✅ La tabla de resultados y el recuadro del **Simpson biplano** tienen que estar en **las dos**,
   con **los mismos números**.
   ❌ Antes estaban sólo en la columna de la izquierda, y el panel de la derecha decía «el resultado
   está junto a la tabla, en el panel de medidas» sin que hubiera ninguna.
6. Leé el renglón del panel de la vista de la **derecha**: tiene que decir **«en este mismo panel»**
   y no «en la columna».
7. Tocá **«Empezar de nuevo»** en la tabla de la columna de la **derecha**.
   ✅ Tiene que funcionar igual que el de la izquierda.
8. Repetí todo con **«Volumen AI»** en vez de Simpson: una ventana en cada vista.
   ✅ La tabla del volumen de la AI, con su fila **Biplano** y su columna **mL/m²**, en las dos
   columnas.
9. Poné el visor en **pantalla completa** y tocá el botón que **esconde la columna** de medidas.
   ✅ El resultado tiene que seguir viéndose, **debajo de la imagen**. (Antes desaparecía del todo.)
10. Volvé a mostrar la columna.
    ✅ El resultado vuelve a las columnas y **no queda una copia debajo de la imagen**.
11. Cerrá una de las dos vistas.
    ✅ El resultado se sigue viendo en la que queda, **sin duplicarse**.

### L19-2 · Las rayas de los discos, dentro del contorno (TAREA 2)

1. Con **«Volumen AI»** activo, trazá el borde de una aurícula **asimétrica** —un lado más recto y
   el otro más panzón—, que es donde se veía.
2. **Mirá las rayas de los discos.**
   ✅ Ninguna raya puede asomar **por fuera** del contorno que trazaste. Cada una va de un borde al
   otro.
   ❌ Antes se iban del contorno por el lado panzón, hasta medio centímetro de pantalla.
3. Mirá el **número** del volumen antes y después de este lote sobre el mismo trazado.
   ✅ Tiene que ser **el mismo**: esto cambia el dibujo y no la medición.
4. Repetí con **«Simpson»**, trazando un ventrículo asimétrico.
   ✅ Lo mismo: las rayas dentro del contorno.

### L19-3 · El círculo: el color y el toque (TAREA 3)

1. Con las **dos** ventanas del **volumen de la AI** medidas, mirá el círculo de la fila
   **Biplano**.
   ✅ Con el campo **«Volumen AI (ml)»** de la app vacío, el círculo está **rojo**.
2. Tocá el círculo **una** vez.
   ✅ Sale el aviso verde, el valor entra en el campo de la app **y el círculo pasa a VERDE en el
   acto**.
   ❌ Antes el valor entraba y el círculo **se quedaba rojo**, así que uno volvía a tocarlo — y ese
   segundo toque lo **borraba** diciendo «se borró del informe».
3. Andá a la pestaña **AI/VI**, cambiá el valor de «Volumen AI (ml)» a mano y volvé al visor.
   ✅ El círculo está **rojo** otra vez, con el renglón chico **«en la app: X»** debajo.
4. Borrá ese campo en la app y volvé.
   ✅ Rojo.
5. Tocá el círculo.
   ✅ Carga el valor y queda verde.
6. Tocá el círculo **verde**.
   ✅ Esto **sí** lo saca del informe, y lo dice: es la conducta de siempre y **no se cambió**. El
   número sigue en la tabla del visor.
7. Cerrá el visor y volvé a abrirlo.
   ✅ El color del círculo tiene que coincidir con lo que el campo de la app tiene **ahora**.
8. Hacé lo mismo con **cualquier círculo del cajón 2D y del cajón Doppler** —por ejemplo el del
   TAPSE o el del Diam TSVI—: la regla es la misma para los veintiséis.

### L19-4 · El eje del biplano (TAREA 4 — sólo para leer)

1. En la tabla del **volumen de la AI**, tocá el **ⓘ** de notas de método.
2. Leé la frase del eje largo.
   ✅ Tiene que empezar con **«Criterio de la aplicación:»**.
   ✅ Y **no** puede nombrar ninguna guía ni ningún autor en esa frase.
3. Al final del globo sigue la línea **«Fuente: Lang y cols., J Am Soc Echocardiogr 2015.»**, que
   respalda las **otras** notas.
4. **Decisión tuya, pendiente:** la guía define la longitud de la aurícula como la **más corta** de
   los dos ejes y esta aplicación usa la **más larga**. El cálculo **no se cambió**. El impacto
   medido y la propuesta están en `docs/PENDIENTES.md` → **L19-d**.

### L19-5 · El texto de «Severidad IAo (orientativo)» (TAREA 5)

1. Abrí el cajón **Doppler**, elegí la válvula **aórtica** y cargá el **THP IAo** (por ejemplo 320).
2. Mirá la fila **«Severidad IAo»**.
   ✅ El valor se lee **completo**: «Moderada (orientativo)», sin cortarse y sin partir ninguna
   palabra por la mitad.
   ❌ Antes salía «moderada (orientativo…» y parecía que había más texto escondido.
3. Mirá las filas de **número** de la misma tabla —Vmax VAo, Grad Máx, THP IAo—.
   ✅ Tienen que verse **exactamente igual que antes**: el número grande, su unidad chica al lado y
   los botones a la derecha.
4. Repetí en el **celular**, o angostando la ventana.
   ✅ El texto sigue entero.

---

## Lote 20 (2026-11-30) — cinco pasos, de a uno

Son para correr **en el sitio publicado**, con un estudio de prueba y un cineloop del pendrive o de
la biblioteca del estudio. Cada paso dice qué hacer y qué tiene que pasar.

### L20-1 · Ocultar el visor y volver sin perder nada (TAREA 1)

1. Abrí un cineloop en el visor y tocá **📏 Medir**.
2. Calibrá la escala a mano si la imagen no la trae, y trazá **una regla**: anotá el número que da.
3. Movete a un cuadro que no sea el primero —la barra o las flechas ← →— y anotá el número del
   contador.
4. Tocá **«Cerrar»**.
   - El visor **desaparece** y aparece un botón **«Visor abierto · 1 vista»** abajo a la derecha.
   - Pasá el mouse por encima de «Cerrar» **antes** de apretarlo: su globito dice que **oculta** y
     que las medidas siguen vivas.
5. Andá a cualquier pestaña de la app, mirá un campo, volvé.
6. Tocá el botón **«Visor abierto»**.
   - El visor vuelve **en el mismo cuadro**, con **la misma regla** y **la misma calibración**: el
     número del paso 2 y el del paso 3 tienen que ser los mismos. Nada pide calibrar de nuevo.
7. Repetilo con la **✕** de arriba a la derecha y con un **toque en la zona oscura** de alrededor
   del visor: los tres hacen lo mismo.
8. Y comprobá que **no** oculta: arrastrá un trazado que termine **fuera** de la imagen, y soltá; y
   tocá la zona oscura **arrastrando**. El visor se queda.

### L20-2 · Las dos puertas de vuelta (TAREA 2)

1. Con el visor oculto, andá a la pestaña **Imágenes**.
2. En la tarjeta **«Archivos del estudio»**, arriba a la **derecha**, está el botón
   **«🎞️ Visor abierto · N vistas»**. Tocalo: el visor vuelve donde estaba.
3. Oculta otra vez y abrí **dos vistas** (➕ Vista). Los dos botones tienen que decir **«2 vistas»**.
4. Recorré **todas** las pestañas: el botón chico de abajo a la derecha está en todas.
5. Con el visor **abierto**, los dos botones **no** están.
6. Apretá **«Nuevo estudio»**: los dos botones desaparecen.
7. En celular: el botón chico queda como un **icono** sin el texto largo, y se toca cómodo.

### L20-3 · La sesión se descarta al cambiar de estudio (TAREA 1, privacidad)

1. Abrí un cineloop, medí algo y **ocultá** el visor.
2. Apretá **«Nuevo estudio»**.
3. Comprobá que **el botón «Visor abierto» ya no está**.
4. Abrí el visor de nuevo con otra imagen: **no** tiene la regla ni la calibración del paciente
   anterior, y la imagen de antes **no** aparece en ninguna de las dos columnas.
5. Repetilo con **cerrar el estudio**, con el **candado «Cerrar»** de arriba y **cargando otro
   estudio desde Guardados**: las cuatro puertas hacen lo mismo.

### L20-4 · Maximizar el visor (TAREA 3)

1. Abrí el visor. En la barra de arriba, junto a **«➕ Vista»** y **«Cerrar»**, está
   **«Pantalla completa»**.
2. Tocalo: el visor ocupa **toda la pantalla** y el botón pasa a decir **«Salir de pantalla
   completa»**.
3. **Medí** y **calibrá** ahí: el cuadro que pide los milímetros tiene que **verse** y poder
   escribirse. (Es lo que el lote 15 arregló; acá se comprueba que sigue valiendo maximizado.)
4. Probalo con **dos vistas** abiertas.
5. Salí con **Esc**: vuelve al tamaño normal y **el visor sigue abierto** —no se oculta—.
6. Entrá otra vez y tocá **«Cerrar»**: sale de la pantalla completa **y** oculta. Al volver con
   «Visor abierto», abre en **tamaño normal**.
7. ⚠️ **En Safari**: si por lo que sea la pantalla completa del sistema no se concede, el visor pasa
   a ocupar **toda la ventana del navegador**. No tiene que quedar un botón que no haga nada.

### L20-5 · Los textos del strain de la aurícula (TAREA 4)

1. Abrí un cineloop apical, tocá **📏 Medir** y elegí la herramienta del **strain de la aurícula
   (LARS)**.
2. Leé el paso 1: dice **«Trazado 1 — AI en su tamaño MÍNIMO»** y debajo, en palabras simples, **qué
   cuadro buscar** —la aurícula más chica, el final de la diástole ventricular, la mitral recién
   cerrada— y **cómo hacerlo**: buscar el cuadro con la barra o las flechas, trazar la AI de nuevo y
   apretar «Confirmar AI mínima».
3. Confirmá y leé el paso 2: la AI **más grande**, justo cuando la mitral **se abre**.
4. Confirmá y leé el paso 3: se llama **«Trazado 3 — AI justo antes de contraerse»** —ya **no**
   «apertura mitral»— y dice que es el comienzo de la onda A del flujo mitral, al final de la
   diástasis.
5. Tocá el **ⓘ** del panel: ahí están las notas de método, la cita **«Badano 2018»** y la frase de
   que el criterio es el **flujo de la válvula mitral** y que las ondas R y P del ECG sólo sirven
   como estimación aproximada.
6. Trazá los tres **en el orden equivocado** —la pre-contracción más chica que la mínima— y
   comprobá que sigue saliendo el aviso **«Los tres perímetros no están en el orden esperado
   (mínima < pre-contracción < máxima)»**.
7. Y con el orden bien, ese aviso **no** sale.
