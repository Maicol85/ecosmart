# Guía de prueba — Lote post-PR13 (2026-11-28)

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
