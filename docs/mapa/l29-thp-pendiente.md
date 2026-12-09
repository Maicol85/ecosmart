# Mapa — el THP por pendiente y el TDE por intervalo (lote 29, 2026-12-09)

Qué tocar cuando haya que mover **cómo se mide un THP o un TDE en el visor**, **la conversión
entre las dos filas**, **la herramienta nueva** o **los textos que las describen**. Armado sobre
el árbol del cierre del lote 29; **sin números de línea a propósito** — la línea cambia en cada
edición, el nombre de la función no.

Lo de la **línea de velocidad cero** —de dónde sale, por qué es relativa al recuadro y qué se
midió sobre el pendrive— vive en `docs/mapa/p10-escala-velocidad.md` y en
`docs/PENDIENTES.md` → **L29-a**.

---

## 1 · De dónde sale el lote

El hallazgo **L28-a**: las tres filas de THP del visor —`ao.pht`, `mit.pht` y `tri.thpVt`— se
medían con la herramienta genérica **Tiempo**, que devuelve el **intervalo horizontal** entre dos
clics y nada más. No busca el pico ni lee ninguna velocidad. Así que marcar del pico al final de
la bajada daba el **tiempo de desaceleración**, que es otra medida, y el número entraba igual a
todo lo que consume el THP.

La relación entre las dos es **geométrica** —la velocidad de media presión es Vmax/√2, así que
sobre una pendiente lineal el THP es una fracción fija del TDE— y está cuantificada en L28-a: con
Vmax 4 m/s, **DT = 3,4142 × THP**. Un THP de 150 ms —severo— medido como DT de 512 ms publicaba
**«Leve»**.

**La decisión del médico:** el THP pasa a medirse **por pendiente** y el TDE sigue siendo el
**intervalo**. Cada uno completa al otro.

---

## 2 · La cuenta y sus dos constantes

| pieza | quién | qué hace |
|---|---|---|
| **`THP_FACTOR`** | **la única constante** | `1 − 1/Math.SQRT2` = 0,2928932… — el factor **exacto**, y el de los **dos** sentidos de la conversión |
| **`_thpPorPendiente(v0, t0, v1, t1)`** | función **pura** y expuesta | la única cuenta. Devuelve `{ ok, thp, tde, m }` o `{ ok:false, motivo }` |
| **`_thpTdeDe(campo)`** | dueño único | «qué valor publica esta fila y si salió de la conversión» |

```
m   = (v0 − v1) / (t1 − t0)            pendiente, en cm/s por ms
TDE = v0 / m                            lo que esa recta tarda en llegar al cero
THP = (v0 − v0/√2) / m = FACTOR × TDE   con FACTOR = 1 − 1/√2
```

⚠️ **ES UNA SOLA CONSTANTE, Y ES UNA DECISIÓN DEL MÉDICO DEL 09/12/2026 QUE REVIERTE LA SUYA DEL
08/12.** Acá vivió `THP_TDE_K = 0,29`, el factor **redondeado**, porque la orden del lote lo fijaba
con todas las letras; la de hoy dice lo contrario: el factor **exacto** como **única** constante, en
los **dos** sentidos. **Y lo que se gana no es prolijidad, es una invariante que antes no se
cumplía**: con dos números, la herramienta medía una recta y publicaba `THP = THP_FACTOR × TDE`
mientras la fila de al lado derivaba con `0,29`, así que **sobre la misma recta la app tenía dos THP
distintos según por dónde se entrara** — y el círculo de la fila derivada podía cargar al informe un
número que la herramienta no había medido. Con un dueño eso es **imposible por construcción**, y lo
mide **TC-1169** con el gesto real. Lo que cambió de número está en **L29-b**, que queda
**resuelto**.

⚠️ **Hatle 1979 NO está en la biblioteca de esta casa** —buscado archivo por archivo sobre los 265
PDF de `EcoSmart_Biblioteca_Fuentes`— así que **no se cita**. Lo que el código declara es la
relación geométrica, que se sostiene sola.

⚠️ **La función pura devuelve el MOTIVO en vez de un número imposible.** Los tres casos inválidos
que la orden nombra —el segundo punto no más abajo que el pico, no más tarde en el tiempo, o la
pendiente en cero— se contestan con una línea y **no se guarda nada**. Sin eso, un segundo clic
por encima del pico da una pendiente negativa y un THP negativo, que `toFixed(0)` imprime como un
número perfectamente presentable.

⚠️ **Y LAS DOS PRIMERAS GUARDAS SON REDUNDANTES EN EL RESULTADO Y NO EN EL MENSAJE**, que es lo
que el barrido de mutaciones demostró: con `t1 > t0`, «`v1 < v0`» es lo mismo que «`m > 0`», así
que sacarlas no deja pasar ningún número malo. Lo que cambia es el **motivo** que el médico lee:
en vez de «el segundo punto tiene que estar MÁS ABAJO que el pico» recibe «los dos puntos no
definen una pendiente de bajada», que no le dice qué hacer. **Por eso existen las tres**, y por eso
TC-1160 exige el mensaje y no sólo el rechazo.

---

## 3 · La herramienta «THP»

| pieza | dónde |
|---|---|
| el botón y su ayuda | `_MED_HERRS`, entrada `{ h:'thp', g:'dop', id:'cine-med-thp', rot:'THP' }` |
| el manejador del clic | `_medThpClic`, ruteado por `_medManejador` |
| la lista blanca | `medHerramienta` |
| qué escala le falta | `_medCalFalta`, en la familia de **dos ejes** junto al VTI |
| el dibujo | la rama `t.thp != null` del `_medTiempos.forEach` de `_medPintar` |
| el texto del panel | la rama `_medHerr === 'thp'` de `_medEstado`, con su globo ⓘ `_medInfoBoton('thp', …)` |
| el borde de captura | la rama `tipo === 'thp'` de `_dopCapturar` |

⚠️ **VA SEPARADA DE «Tiempo» A PROPÓSITO**, y es el mismo criterio con que la FC es su propia
herramienta midiendo el mismo intervalo: la intención la declara el médico eligiendo el botón, la
app no la supone.

⚠️ **NECESITA LOS DOS EJES**, igual que el VTI: la velocidad para saber cuánto cayó y el tiempo
para saber en cuánto. El eje del tiempo lo tiene que declarar el archivo; la velocidad puede venir
de la calibración a mano, y la precedencia sale de **`_vtiVelCmsEn`**, el dueño único.

⚠️ **LAS DOS VELOCIDADES VAN EN MÓDULO**, y eso es lo que la hace servir con el trazo hacia arriba
y hacia abajo de la línea de cero: lo que importa es cuánto **cayó** la velocidad respecto de la
base, no de qué lado está.

⚠️ **LA MEDICIÓN SE GUARDA EN `_medTiempos`, NO EN UNA COLECCIÓN NUEVA**, y se distingue por traer
`thp`. Un array propio obligaría a tocar el registro de la vista (`MAPA`), las cinco limpiezas, los
dos contadores de dibujo y `medBorrarUna`: **nueve** lugares donde el que se olvide deja una
medición que no se cuenta, que no se borra o que sobrevive a un cambio de imagen.

⚠️ **EL DIBUJO ES LA RECTA Y NO UNA LLAVE HORIZONTAL.** La llave dice «sólo cuenta la distancia
horizontal», y para el THP eso sería **falso**: la altura es la mitad de la cuenta. Se dibuja el
segmento entre los dos clics, prolongado de puntos hasta la línea de cero —hasta donde la cuenta
lo extrapola— con un punto en el pico.

⚠️ **`cine-med-thp` NO CAE EN NINGUNO DE LOS 35 BARRIDOS DESTRUCTIVOS** por sufijo o prefijo de id
del archivo (26 `id$=` y 9 `id^=`), verificado uno por uno, ni con el prefijo de la vista B.

---

## 4 · Las filas, por válvula

| válvula | filas | cómo se mide cada una |
|---|---|---|
| **aórtica** | **una**: «THP IAo» | por **pendiente**. **No hay fila de TDE**, y por eso esa fila **no se convierte con nada** (`_thpTdeDe('ao.pht')` devuelve `null`) |
| **mitral** | «THP VM» y «TDE» | el THP por **pendiente**, el TDE por **intervalo** |
| **tricúspide** | «THP tricuspídeo» y **«TDE»** (nueva) | ídem |

Los pares con el informe: `ao.pht → ia_pht`, `mit.pht → thp`, `tri.thpVt → et_thp`,
`mit.tde → tde` y **`tri.tde → dt_tde`** (nuevo, en `_MED_APP_DECL`).

⚠️ **LA UNIDAD DEL PAR NUEVO SE VERIFICÓ LEYENDO EL `label` DEL CAMPO**, no se dedujo del nombre:
`dt_tde` se rotula «TDE tricuspídeo (ms)» y la fila publica ms. Es la condición de P13-e.

⚠️ **`dt_tde` NO entra en ningún cálculo, en ninguna superficie firmada ni en el Excel** —lo dice
su propio comentario en el formulario— así que el círculo de esa fila carga un dato de pantalla, no
un voto. Verificado: no está entre los destinos de `LAB_XLS_MAP`.

**Y hay una fila de rescate**: `gen.thp` («THP»), en `_dopNuevo().gen` y en `_DOP_SUELTAS` —las dos
listas, que el assert `_dopAssertSueltas` mantiene parejas—. Un THP medido sin destino armado cae
ahí en vez de perderse, y **no** en `gen.tiempo`: un THP publicado como «Tiempo» sería
indistinguible de un intervalo en la tabla que se guarda en la biblioteca.

---

## 5 · La conversión entre las dos filas

Las dos reglas, **con la misma constante que la herramienta**: con el **TDE** cargado y el THP
vacío, `THP = THP_FACTOR × TDE`; con el **THP** cargado y el TDE vacío, `TDE = THP / THP_FACTOR`.
Si la otra fila **ya** tiene un valor, **no se pisa**.

⚠️ **LA INVARIANTE QUE ESO COMPRA, y que antes no se cumplía**: el TDE que la fila derivada publica
de una recta medida es **exactamente** el que la herramienta calculó, y ese TDE derivado de vuelta
devuelve **exactamente** el THP medido. **La ida y vuelta cierra.** Lo mide **TC-1169** con el gesto
real, y su **control** compara contra el factor redondeado para que la condición no sea una
tautología: con `0,29`, sobre la misma recta, el THP se aparta más de medio milisegundo y el
redondeo de la fila cambia de entero (87 contra 88).

⚠️ **SE DERIVA AL PINTAR Y NO SE GUARDA**, que es la regla que `_dopDerivados` ya declara con todas
las letras. Acá no es teórico: con el valor escrito en el estado, borrar el THP dejaría un TDE
derivado de un número que ya no existe, y nada diría que quedó huérfano. Derivado al pintar, «no se
pisa» sale **solo** —se deriva únicamente cuando el propio está vacío— y el valor desaparece con su
fuente.

⚠️ **UN DERIVADO NO ALIMENTA NINGÚN CÁLCULO NI ESCRIBE NINGÚN CAMPO.** `_dopDerivados` lee el
**estado** (`M.pht`), así que un THP derivado del TDE **no** entra al AVM por THP ni a la severidad
de IAo. El único camino al informe es que el médico apriete su **círculo**. En particular, un TDE
derivado de un THP **no se carga solo** en la función diastólica.

⚠️ **EL CÍRCULO LE PREGUNTA AL MISMO DUEÑO QUE DIBUJA LA FILA**, y eso es la lección de la TAREA 1
del lote 26 aplicada **antes** de pagarla: ahí el pintor completaba el área de la AI con el trazo
del volumen y el círculo la buscaba en otro lado, así que la fila mostraba un número que su círculo
**no podía cargar nunca**. `_medCircValDe` consulta `_thpTdeDe`.

### Cómo se ve una fila derivada

| canal | qué lleva |
|---|---|
| el **rótulo** | ` · calculada` — el mismo separador con que viaja la marca de origen |
| la **celda de acciones** (`f[12]`) | «calculada del THP VM» / «calculada del TDE» |
| la **fila** | en **cursiva**, que en esta tabla significa «esto no se midió acá» |
| lo que **no** ofrece | «Medir» ni ✕ |
| lo que **sí** ofrece | el **círculo** y el **número tocable** para escribirlo a mano |

⚠️ **LA MARCA VA EN DOS CANALES Y NO EN UNO, Y EL MOTIVO ESTÁ MEDIDO**: `_medSecCanvas` —el
renderizador de la imagen que se guarda en la biblioteca, que puede terminar en un PDF firmado—
dibuja `f[0]`, `f[1]` y `f[2]`, y **no** la celda de acciones. Con la marca sólo en la celda, esa
imagen mostraría un valor derivado **idéntico** a uno medido: «un número sin su reparo». Por eso el
**rótulo** la lleva.

⚠️ **CONSERVA `f[3]`, Y ESO ES LO QUE EVITA UN CALLEJÓN SIN SALIDA.** Sin campo la fila sería
«calculada» del todo —ni círculo propio ni número tocable— y para medir el TDE de verdad habría que
borrar antes el THP. Lo único que se le saca es «Medir», que es la orden literal, y la ✕, que no
tendría qué borrar: el valor derivado no está guardado en ninguna parte.

⚠️ **`f[4]` QUEDA MUERTO EN UNA FILA DERIVADA**, y lo demostró el barrido: la rama de `f[12]` del
pintor reemplaza la celda de acciones **entera**, así que lo que garantiza que una fila derivada no
ofrezca «Medir» es **`f[12]`** y no `f[4]`. En la fila **medida** `f[4]` sí es lo que dibuja su
«Medir».

⚠️ **La clave del `meta` queda canónica y pierde la marca** (`split(' · ')[0]`). Es correcto —si no,
la misma medición tendría dos claves en dos registros del mismo paciente— y lo que sostiene el
reparo en el dato es el **descargo**. Declarado en **L29-c**.

---

## 6 · Los textos

Tres frases, **un dueño cada una**, porque cada una se dice en dos o tres secciones:

| constante | texto |
|---|---|
| `DOP_FRASE_THP` | «THP: se marcan el pico y un punto de la pendiente; la app calcula el tiempo hasta que la velocidad cae a Vmax/√2.» |
| `DOP_FRASE_TDE` | «TDE: del pico hasta donde la pendiente llega a la línea de base.» |
| `DOP_FRASE_CONV` | «Con una de las dos cargada, la otra se publica calculada (THP **≈** 0,29 × TDE) y lleva «calculada» en su nombre. Una fila calculada no se mide y entra al informe sólo si se toca su círculo.» |

⚠️ **EL FACTOR SE NOMBRA «≈ 0,29» Y NO «0,29» A SECAS**, que es la orden del médico del 09/12: la
app calcula con el factor **exacto**, así que un «= 0,29» afirmaría que la cuenta usa el
redondeado. El médico lee el número que reconoce y el texto no miente sobre la cuenta. Lo exige
**TC-1166 (A3)**, que además verifica que **no** diga «= 0,29», y lo protege la **mutación 42**.

**Van por `_DOP_DISC`**, que es el canal que ya existe y el único que llega a las **tres**
superficies: la nota al pie de la tabla de pantalla, los píxeles de la imagen que se guarda, y
`meta.descargos`, que viaja como dato. Escritas sueltas en el panel se quedarían en la pantalla.

**Cada una declara qué fila la dispara (`si`)**: la aórtica lleva **sólo** la del THP —no tiene fila
de TDE—, la mitral y la tricúspide las tres, y la sección de rescate (`gen`) lleva la del THP.

⚠️ **La frase de la CONVERSIÓN no contiene la palabra «pendiente»**, así que un censo que busque
sólo esa palabra no la encuentra — es el hueco que el barrido destapó en TC-1166 (D1), hoy cerrado
buscando también su constante.

**Son descriptivas**: dicen qué se marca y qué se calcula. No nombran guía ni sociedad, no publican
clase ni nivel y no recomiendan conducta — la regla fija del papel.

Y el **panel del visor** dice la frase del THP con las **dos** escalas —la de velocidad y la de
tiempo, cada una con su procedencia—, porque esta herramienta usa los dos ejes: un THP sin saber de
dónde salió cada una no se puede auditar, que es la regla de ese panel desde P10.

---

## 7 · Los consumidores, que NO se tocaron

Verificado con el mismo valor: **ningún corte clínico cambió**. La prueba más fuerte es el A/B:
**TC-1167 cae contra el árbol base ÚNICAMENTE por (B1)** —la condición que mide que las dos
constantes nuevas existen—, o sea que todo lo demás da **exactamente lo mismo** en los dos árboles.

| consumidor | dueño | corte |
|---|---|---|
| AVM por THP | `_avmPorPHT` | `220 / THP`, sin tocar |
| voto de la estenosis mitral | `calcEM` por `v('thp')` | sin tocar |
| severidad de IAo del **visor** | `_dopSevPHT` | `>500` Leve · `200-500` Moderada · `<200` Severa, con su banda |
| severidad de IAo del **informe** | `calcIA_ESC` por `ia_pht` | los mismos tres |
| estenosis tricuspídea | `ET_CRIT.thp` | **190 ms**, `>=`, banda [50, 400] |
| obstrucción protésica | `VT_PROT_ORDEN` / `_qvT19('thp', 50, 400)` | el THP sigue tercero de cinco |
| el papel | `vPdf('thp', ' ms')` y `vPdf('tde', ' ms')` | sin tocar |
| el Excel | `LAB_XLS_MAP` | **381** columnas, con `ia_pht` y `et_thp`; `dt_tde` **no** agrega ninguna |

⚠️ **Lo que sigue SIN banda de plausibilidad es el THP mitral y el tricuspídeo en el VISOR**, y es
**preexistente**: `_dopBanda` sale de `_DOP_BANDA_DE` y ahí sólo está `ao.pht`. Declarado en
**L29-f**; agregar una es un corte clínico y lo decide el médico.

---

## 9 · La ficha del caso que la decisión del 09/12 agregó

### TC-1169 · la misma recta da el mismo THP por las dos rutas
El **denominador** exige que la constante sea **una** y que el segundo dueño **ya no exista** — sin
eso, todo lo demás mediría sobre dos números. **(A1)** la cuenta pura: de una recta, el THP y el TDE
que publica cumplen `THP = FACTOR × TDE` exacto. **(B)** el gesto real: se mide una recta con la
herramienta, y su THP queda en el campo de la fila. **(C1)** el TDE que la fila derivada publica es
**exactamente** el que la herramienta calculó; **(C2)** ese TDE como valor medido deriva
**exactamente** el THP medido; **(C3)** la ida y vuelta cierra. **(E1)** y en pantalla las dos filas
publican números coherentes, con la derivada marcada.
**Controles**: **(D1)** con el factor redondeado la conversión de la misma recta daría **otro** THP
—87 contra 88 al redondear— y **(D2)** sobre la recta **medida** el redondeado se aparta más de
medio milisegundo mientras el exacto cierra a 1e-9. Sin ellos, (C1) y (C2) pasarían en verde con
**cualquier** constante única y no estarían midiendo la decisión, sino una tautología.

---

## 8 · Las fichas de los nueve casos

### TC-1160 · la cuenta pura
El factor exacto; el caso de referencia del pedido (**pico 400 cm/s, recta al cero 300 ms después:
TDE 300, THP 87,868**); **dos** segundos puntos distintos de la **misma** recta dando el **mismo**
THP; los **tres** casos inválidos con su **motivo literal** —no sólo el rechazo, que es lo que el
barrido obligó a exigir— y sin número; y la respuesta de la TAREA 1 fijada en el código: la línea
de cero **relativa** (`_dcmImgBaseY({y0:370, ry0:60}) === 430`), la velocidad que sale de ella (400
arriba, 0 en la base, −400 abajo) y el segundo camino (`_medCalVelDos`) dando escala **y** cero.
**Controles**: una pendiente válida **sí** devuelve número, y el THP **no** es el TDE sino su
29,3 %.

### TC-1161 · el gesto real, las dos orientaciones y el control que es el lote entero
Dos clics sobre la imagen calibrada; un segundo punto distinto de la misma recta; el trazo hacia
**abajo** de la línea de cero; los dos gestos inválidos sin guardar nada; y **(B1)**: la
herramienta **Tiempo** sobre los **mismos** dos clics sigue dando el **intervalo** (~150 ms) y
ningún `thp`, con los dos números a más de 30 ms de distancia. Eso es todo el lote en una
condición.
⚠️ **El esperado se calcula del punto EFECTIVO**: `MouseEvent.clientX` es un `long`, así que el
caso le pide a la cuenta pura el resultado de los puntos que el gesto de verdad entrega y exige
que el producto dé **exactamente** eso; la banda ancha queda sólo para declarar que el escenario es
el de referencia. Ver **L29-i**.

### TC-1162 · la aórtica
Los tres THP cableados a la herramienta **THP** y los TDE a **Tiempo**; **una** fila de THP y
**cero** de TDE; «Medir» dejando elegida la herramienta THP; el valor exacto contra la cuenta; la
fila con sus cero decimales, su círculo, su Medir y su ✕; y el círculo cargando `ia_pht` con el
mismo número que la fila muestra.
**Controles**: la fila aórtica **no** se convierte con nada, y la severidad orientativa sigue
dando Leve / Moderada / Severa en sus tres tramos.

### TC-1163 · la matriz de la mitral
Las **cinco** formas de cargar: medir el THP (el TDE sale calculado), medir el TDE con Tiempo (el
THP sale calculado), escribir el TDE a mano, escribir el THP a mano, y **las dos cargadas**.
Mide además que el AVM por THP sale del THP **medido**, que un derivado **no** escribe ningún
campo, y que el círculo de la fila calculada **sí** lo carga al tocarlo.
**Controles**: con las dos cargadas **ninguna** se pisa y los números **no** son uno la conversión
del otro; y con las dos vacías ninguna dice calculada, las dos ofrecen Medir y ninguna su ✕.

### TC-1164 · la tricúspide
El par `tri.tde → dt_tde` con su unidad leída del `label`; que ese campo **no** es columna del
Excel; la fila nueva con su formato; el gesto real de Tiempo cargándola; el THP saliendo calculado;
y los **dos** círculos llevando su número a `dt_tde` y a `et_thp`.
**Controles**: al revés también —medir el THP por pendiente publica el TDE calculado— y el corte de
**190 ms** sin moverse.

### TC-1165 · cómo se distingue una fila derivada en las tres superficies
En pantalla: el rótulo con su marca, la cursiva y la frase de la celda; sin Medir ni ✕, con círculo
y número tocable. En la **imagen**: la sección que se guarda trae la fila con su marca **en el
rótulo** y el canvas se genera sin error. En el **dato**: el `meta` publica el valor con su unidad.
Y el círculo: con la fila a la vista el campo sigue **vacío**, y sólo al tocarlo carga.
**Control**: con su propio valor la fila pierde la marca y recupera Medir y la ✕.

### TC-1166 · los textos
Las tres frases en su sección, con las palabras del pedido; cada una disparada por la fila que la
justifica; el panel del visor diciendo la frase y las dos escalas.
**Controles**: la aórtica **no** lleva la del TDE ni la de la conversión; ninguna de las frases
nuevas nombra guía, sociedad, clase, nivel ni conducta; con la mitral sin THP ni TDE la imagen
**no** lleva **ninguna de las tres**; y con la herramienta Tiempo el panel sigue hablando del
intervalo.

### TC-1167 · los consumidores
`_avmPorPHT` en `220/THP`; los tres tramos de la severidad de IAo del **visor** con su segunda capa
(fuera de banda → **nada**); los mismos tres en el **informe**; la banda del THP mitral en
[20, 600]; el corte de **190 ms** con su operador y su banda; el THP tercero de los cinco criterios
protésicos; el PDF imprimiendo el THP **y** el TDE; y el Excel en **381** columnas sin que `dt_tde`
agregue ninguna.
**Control**: las **dos** constantes son dos y cada una tiene su dueño.

### TC-1168 · la dimensión vista
La herramienta es **estado de su vista** y no se filtra: con la A en Distancia y la B en THP, el
gesto real sobre la A **no** mide ningún THP; con la A en THP el **mismo** gesto sí mide y la
colección de la B sigue vacía; el destino del cajón es **compartido** a propósito; y la marca de
origen dice de qué vista salió.
⚠️ **Lo que queda sin ejercer es el clic sobre la vista B**, y está declarado en **L29-g**: a
756 px su lienzo no tiene caja y `_medPunto` devuelve `null` ahí.
