# Fichas de los casos TC-1219 a TC-1224 — lote 44 (2026-12-17)

Uno por parte, mas dos para la PARTE 4. **Los seis caen contra el arbol anterior por condicion
medida y ninguno por su guarda** — dos de ellos hubo que reescribirlos para que fuera asi, y queda
dicho en su ficha. Datos **ficticios** en los seis: imagenes generadas con canvas, regiones DICOM
puestas a mano y un estudio «FICTICIO PRUEBA» con documento `0000000`.

---

## TC-1219 — un solo texto para la escala de tiempo que falta (PARTE 1a)

**Que fija.** Que las tres redacciones distintas —la del THP, la del TDE y el aviso en linea del
VTI— sean **una**, palabra por palabra, y que la logica no se mueva: el tiempo **sigue** sin poder
calibrarse a mano (`accion: null` en las dos ramas de `_medCalFalta`).

**Doce condiciones.** (A1) la constante dice exactamente la frase que el pedido fija · las ramas
del THP, del TDE y del VTI la devuelven en su `corto` · ninguna ofrece calibrar · el aviso en linea
del visor la escribe.

**Controles negativos.** (D2) un 2D **con** region de distancia declarada no afirma la frase ·
(E1-E3) un Doppler con el eje de tiempo puesto no la afirma, y tocar **fuera** del trazo contesta
«Ese punto esta fuera del trazo», que es el otro mensaje.

⚠️ **LA GUARDA SE REESCRIBIO DOS VECES.** La primera pedia `MED_SIN_TIEMPO`, que en el arbol
anterior no existe: el caso caia **por la guarda**, que no prueba nada. Hoy pide solo
`_medCalFalta` y `_medCalAvisoSync` —que estan en los dos— y la frase se declara **en el caso**,
con (A1) comprobando que `window.MED_SIN_TIEMPO` sea identica. Asi cae por **seis condiciones
medidas**.
⚠️ **Y EL BLOQUE (B)(C)(D) USA UN LOOP SIN REGIONES.** Con la region 2D declarada, tocar (300,250)
contestaba «Aca el eje horizontal no es tiempo» —que es correcto— y el caso salia rojo midiendo
otra cosa. «La imagen no trae la escala» en estado puro son **cero** regiones.

## TC-1220 — los importadores reconocen el contenido (PARTE 2)

**Que fija.** Un respaldo `_ecosmart_backup` que entra por el importador de **imagenes** ofrece
importarlo como estudios y sigue el camino de siempre, con su modal de confirmacion; y una imagen
que entra por el importador **JSON** recibe un cartel corto que dice adonde ir.

**Trece condiciones**, con **tres controles**: el camino de siempre del importador JSON sigue
abriendo su modal; un JPG entra por el de imagenes sin ninguna pregunta; y un JSON **sin** la marca
no dispara la oferta.

⚠️ **EL MODAL NO ABRIA Y NO ERA UN DEFECTO DE LA APP**: el estudio ficticio no tenia `ci`, que
`validarInformeImportado` exige. Con `ci: '0000000'` abre. Lo destapo capturar los toasts.
⚠️ **Y UNA REGEX SE COMIO EL CUERPO**: dentro del template literal del caso, `\/` se convierte en
`/` y cerraba `/1<\/strong> estudios|…/` antes de tiempo — `SyntaxError: Invalid regular expression
flags`. Se cambio por `indexOf`.

## TC-1221 — la cruz quita lo medido y nunca el campo del informe (PARTE 3)

**Que fija.** Los puntos 1, 2, 3, 5 y 7. Con una medicion encima la cruz devuelve la fila al valor
de la app, en verde; con solo el valor de la app la fila queda en «—» **con** la leyenda «en la
app: X»; el circulo verde ya no borra el campo; y la Etiqueta se vacia al capturar y al cambiar de
imagen.

**Dieciseis condiciones**, sobre `vi.ddvi` (su par en la app es `ddfvi`), con **control negativo**:
con el campo del informe vacio, la cruz **no inventa** un valor.

⚠️ **LOS CINCO CASOS SE REPRODUJERON ANTES DE TOCAR NADA**, y dos eran peores de lo reportado: la
cruz dejaba la fila en «—» con el circulo **VERDE**, sin leyenda y con la linea todavia dibujada; y
tocar ese verde **borraba el campo del informe** (`app: 48 → null`).
⚠️ **Y LA PRIMERA MEDICION DEL PUNTO 7 FUE FALSA**: la sonda escribia `et.value` sin disparar
`input`, asi que `_medEtiqueta` no se actualizaba y `medCambioDeImagen` la borraba por ser
«automatica». Escribiendo por el `input` real con `dispatchEvent`, la etiqueta **si** sobrevivia.

## TC-1222 — la captura entra a la biblioteca, pegada a su origen (PARTE 4, puntos 1-4 y 9)

**Que fija.** La captura entra al slot **inmediatamente siguiente** al de la imagen con que se
midio; la que estaba ahi se corre y no se pisa; `_cineNav.i` sigue apuntando al origen; nace
**fuera** del PDF y con la calidad de cualquier imagen; su «＋ PDF» la suma; la flecha del visor la
encuentra en el lugar siguiente; **nada** entra a «Archivos del estudio»; y el cartel dice donde
quedo y que hacer, en dos frases.

**Control negativo.** (G1) sin slot de origen —un cineloop, un video o un DICOM de la tira— la
captura va **al final** y la del medio no se mueve.

⚠️ **(E1) NO DISTINGUIA EL ORDEN REAL Y UNA MUTACION SOBREVIVIO.** Con las dos capturas del
**mismo** cuadro los dos `dataURL` salen identicos, asi que «quedaron al reves» era indistinguible
de «quedaron bien»: el patron de origenes daba `estudio|visor|visor|estudio` en los dos casos. Hoy
el caso **cambia el cuadro** antes de la segunda captura y compara los `dataURL`.
⚠️ **Y EL ARBOL ANTERIOR DECIA ALGO FALSO**: su toast anunciaba «sale en el PDF» sobre una imagen
que desde P9 nace **fuera**. Cae por eso en (F2), y el texto nuevo lo reemplaza.

## TC-1223 — la captura hereda la escala de su origen (PARTE 4, puntos 5 y 6)

**Que fija.** Una captura de una imagen ya calibrada abre con **esa misma** escala y **no** pide
calibrar; el panel lo **dice** en vez de afirmar que alguien la calibro a mano; medir encima da el
numero exacto (200 px x 0,5 mm/px = **100 mm**); y se puede capturar encima de una captura.

**Dos controles negativos.** (D1-D2) con el origen **sin** escala no se hereda nada y la captura
sigue pidiendo calibrar · (E1) con **dos** zonas medibles de escalas distintas tampoco, porque ahi
no hay **una** escala global que valga para todo el cuadro.

⚠️ **ESTE CASO CAIA POR LA GUARDA Y HUBO QUE REESCRIBIRLO.** Pedia `_capturaEscalaDeOrigen` y
`_medEscHeredAplicar`, que solo existen en el arbol nuevo. Hoy la guarda pide la puerta de la
grilla, la captura, el interruptor de medicion y la frase del panel —los cuatro en los dos
arboles— y la captura se busca **por su origen** (`origen === 'visor'`) y no por un indice fijo,
porque el arbol anterior la dejaba en el primer hueco del final. Cae por **seis condiciones
medidas**.

## TC-1224 — el semaforo de la escala (PARTE 5)

**Que fija.** Los cuatro estados con su color y su simbolo; que el circulo este en la esquina
inferior izquierda de la miniatura, de **18 px** —no del piso tactil de 44— y **sin pisar** ningun
control de la celda; que el toque abra un cartel de **una** linea con el detalle detras del ⓘ; y
que el visor diga lo mismo que la miniatura sobre el mismo archivo.

**Diecinueve condiciones**, con **dos controles negativos**: (A2) el rojo **no** dice «solo sirve
para mirar» —en esta app una imagen sin escala si se mide, calibrando— y (B5) un **video** no lleva
circulo, porque un MP4 no se mide.

⚠️ **CAIA CON UNA EXCEPCION Y NO CON CONDICIONES.** Contra el arbol anterior no hay circulo, asi
que `circ[0].textContent` lanzaba `TypeError` y el caso moria sin medir nada. Hoy cada lectura va
por un ayudante con guarda (`sim(i)`), y cae por **diez condiciones medidas**.
⚠️ **(B4) SE MIDE CONTRA LOS CONTROLES QUE RECIBEN EL TOQUE**, no contra todo rect: la banda «Sin
el original» queda afuera a proposito —no recibe el toque y su texto esta corrido 28 px—.
⚠️ **Y (D4)/(D5) MIRAN EL DOM Y NO EL VEREDICTO.** Con las condiciones mirando solo
`_escSemDelVisor()`, dos mutaciones sobrevivian: el circulo podia quedarse con el color de antes
mientras la funcion devolvia el nuevo. (D4) mide el simbolo **dibujado** tras calibrar y (D5) que
este dibujado apenas se abre.

---

## La trampa que esta tanda volvio a pagar

⚠️ **UN ACENTO GRAVE EN MI PROPIO COMENTARIO, DENTRO DEL CUERPO DE UN CASO** —`\`_cineCargarLoop\``—
cerro el template y dejo el archivo con `SyntaxError: missing ) after argument list` apuntando
**152 lineas antes** del culpable. Es la **septima** vez en este repo.
**La regla, ahora explicita: despues de tocar `test_clinico.mjs`, correr
`python3 scripts/_guardia_backticks.py` ANTES que `node --check`** — lo caza en un segundo y dice
la linea, mientras que el error de Node apunta al principio del caso.

---

## Los once casos que la batería destapó al cierre, y cómo quedaron

La batería completa se corrió **después** de los cinco commits y dio **1191/1232**: doce de sus 41
rojos no estaban en la línea base conocida. Corridos **aislados y contra `695b9c3`**, once pasaban
allá y fallaban acá —el duodécimo, **TC-1199**, cae por su denominador en los dos: le falta la
muestra del Doppler pulsado del GE—.

**Ninguno era una regresión.** Nueve afirmaban, con otras palabras, la conducta que el pedido mandó
cambiar:

| caso | qué afirmaba | cómo quedó |
|---|---|---|
| TC-1101 (D5) | tocar el círculo verde borraba `ai_vol` | que **NO** lo saca: el visor nunca toca ese campo |
| TC-1104 (E1/E2) | «tocar un círculo VERDE sigue sacando el valor del informe» | que queda verde y el número sigue en la tabla |
| TC-1120 (F1) | igual, en la tabla del visor | igual, invertida |
| TC-1170 (F1) | la ✕ dejaba la Vena contracta en `null` | que **quita lo medido** y repone el valor del informe, sin tocar al vecino |
| TC-1171 (E1) | igual, con el Ø anillo mitral | igual |
| TC-212 | el cartel del video decía «requieren archivos DICOM» | que avisa que no se puede medir y nombra el DICOM como salida, **una sola vez** |
| TC-228 | «cambiar de imagen NO borra su texto» (la etiqueta del médico) | **invertida**: la vacía, también la del médico |
| TC-242 | la captura iba a «Archivos del estudio» y sólo caía al slot con el toggle apagado | **invertida**: va al slot siempre, y con el toggle apagado **entra igual** |
| TC-251 | la ecografía capturada era un registro de CeiboCine | que es un **slot**, con su tacho y su «＋ PDF» en la celda |

**Y dos no se adaptaron: hicieron cambiar el código o reforzaron el caso.**

- **TC-980 (A1)** exige que en la celda de la biblioteca **no quede ninguna ✕** —el tacho es 🗑
  justamente por eso, y la regla sale de **L22-f**, un defecto que el médico reportó—. El símbolo
  del rojo era una ✕: **se cambió a una raya**. Medido: con la ✕ el caso sale rojo con `equis=1`.
- **TC-892 (D)** exige que los dos encabezados del visor tengan **un** botón —de ahí salían los
  30 px de asimetría que P13 cerró— y el círculo agrega un segundo. El caso quedó **más fuerte**:
  cuenta aparte el de «Cerrar vista», lo nombra, y exige además que el círculo esté en **las dos**
  vistas, que es la simetría que el bloque protege.

⚠️ **La lección de método**: la PARTE 3 buscó los casos que afirmaban la conducta vieja grepeando
por el nombre de la función y encontró uno (TC-1027). Los otros cinco la afirmaban con otras
palabras. **Sólo la batería completa al cierre los caza.**

⚠️ **Y el acento grave dentro de un comentario propio volvió a costar una vuelta, por octava vez en
este repo**: la regla es correr `scripts/_guardia_backticks.py` **antes** que `node --check` — dice
qué caso es en un segundo, mientras que el `SyntaxError` de Node apunta decenas de líneas antes del
culpable.
