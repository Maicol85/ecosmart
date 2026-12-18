# Fichas de los casos TC-1225 a TC-1229 — lote 45 (2026-12-17)

Dos para la PARTE 1 y tres para la PARTE 2. **Los cinco caen contra `661be2e` por condicion medida
y ninguno por su guarda** — tres hubo que reescribirlos para que fuera asi, y queda dicho en su
ficha. Datos **ficticios** en los cinco: imagenes generadas con canvas, regiones DICOM puestas a
mano y una ficha envenenada con `QXFUGA Fulano` / `QX111`.

⚠️ **LA GUARDA DE LOS CINCO PIDE SOLO PIEZAS PREEXISTENTES**, y es a proposito: un caso que sale
temprano porque la funcion nueva no existe cae contra **cualquier** arbol anterior sin medir una
sola conducta. Es lo que el lote 44 pago con TC-1219 y TC-1223. Todo lo nuevo se llama con
`typeof` para que el caso **caiga midiendo**.

---

## TC-1225 — el vinculo linea ↔ fila (PARTE 1, puntos 1, 2, 5 y 6)

**Que fija.** Que cada linea medida quede atada a **su** fila; que la ✕ de una fila se lleve **su**
numero y **su** linea y **ninguna otra**; que re-medir deje **una** linea por fila; y que una
medicion vieja —sin vinculo— degrade seguro.

**Catorce condiciones, en seis bloques.** (A1) denominador: cinco lineas y cinco filas con valor ·
(A2) las cinco atadas, una y solo una · (B1) la ✕ de la segunda deja **cuatro** · (B2) las otras
cuatro filas intactas · (B3) el campo del informe **sin tocar** · (C1) re-medir deja **una** linea
con el valor nuevo · (D1) una medicion sin vinculo: la ✕ no le toca la linea y `_medQuitarLineasDe`
devuelve **0** · (F0) denominador del cajon Doppler · (F1) el borde del Doppler tambien ata · (F2)
la ✕ del Doppler saca **su** velocidad y deja la otra con su fila.

**Control negativo.** (E1) vincular **sin** una medicion nueva no le roba la linea a la anterior —es
la guarda `mejor.campo !== undefined`, y sin ella una escritura a mano ataria una linea vieja—.

⚠️ **EL BLOQUE (F) SE AGREGO ANTES DEL BARRIDO, Y NO DESPUES.** `_dopCapturar` tiene **cinco** ramas
que atan contra **una** de `_d2Capturar`, y el caso medía solo el 2D: las mutaciones del borde
Doppler habrian sobrevivido sin probar nada. Es la leccion que el D-11 dejo escrita —dos puertas,
dos mutaciones—.

**Cae contra `661be2e`** por **siete** condiciones medidas: `(A2) atadas=vi.sivd:0 … vi.dsvi:0`,
`(B1) lineas=5 ddvi=0`, `(B2)`, `(C1) n=2 mm=48`, `(E1)`, `(F1) E=0 A=0` y `(F2)`. Con **(A1)** y
**(F0)** en verde, que es la prueba de que habia algo que contar.

---

## TC-1226 — «Borrar» borra todo y el renglon tocable (PARTE 1, puntos 3 y 4)

**Que fija.** Que **un** clic del **BOTON** se lleve todas las lineas y devuelva cada fila al valor
de la app, que su `title` lo diga, y que el renglon «en la app: X» sea un boton alcanzable con el
teclado que trae el valor de vuelta **sin tocar el campo del informe**.

**Trece condiciones.** (A1) el `title` ya no promete «una por clic» · (B0) cinco lineas puestas ·
(B0b) el boton esta en la barra · (B1) **un** clic se lleva las cinco · (B2) las dos filas con valor
vuelven a **50,0** y **30,0** en origen `app` · (B3) las tres sin valor quedan vacias · (B4) los
campos del informe **intactos** · (C1) el renglon es un `BUTTON` con `tabIndex 0` · (C2) su area
**no se solapa** con la del boton del valor, que esta pegado arriba · (C3) al tocarlo el valor
vuelve en verde y con origen `app` · (C4) y **no** escribe ni borra el campo del informe.

**Controles negativos.** (B5) un segundo clic sobre la imagen limpia no hace nada · (D1) sin valor
en la app no hay renglon tocable · (D2)(D3) una fila que **no es de ningun cajon** —el volumen de la
AI— **no** se hace tocable aunque la app tenga el valor.

⚠️ **(D1) SOLA NO PROBABA NADA, Y LO ENCONTRO EL BARRIDO.** Sin valor en la app tampoco hay texto
que poner, asi que `_medCircNotaHTML` sale en su primera linea y **ninguna** mutacion de la guarda
puede cambiar el resultado. El caso de verdad es una fila que **si** tiene valor y **no** tiene
donde devolverlo: (D2) y (D3) lo miden, y la mutacion murio.

⚠️ **(B1) Y (B5) TOCAN EL BOTON, NO LLAMAN A LA FUNCION, Y ESO DESTAPO UN DEFECTO DE CODIGO.**
Llamando a `medBorrarTodo()` directo, la mutacion que vuelve a cablear el boton a `medBorrarUna`
—que es revertir el punto 3— **sobrevivia**, porque el caso nunca pasaba por el cableado. Y al
tocarlo de verdad salio que el boton tiene **dos** cableados y el segundo pisa al primero: la
primera implementacion cambio **uno solo** y el boton seguia borrando de a una. **L45-j.**

**Cae contra `661be2e`** por **seis** condiciones medidas: `(A1) title="Borra UNA medición por
clic…"`, `(B1)` con cuatro lineas quedando, `(B2) ddvi=48.0/A dsvi=32.0/A`, `(B3)
filas=10.0/9.0/14.0`, `(B5)` y `(C1) tag=no esta`.

---

## TC-1227 — el menu de Exportar y el plegable del cartel (PARTE 2a)

**Que fija.** Que el menu ofrezca los **dos** niveles como items propios —nombrando lo que se
llevan y no el formato—, que el intermedio **no** se ofrezca desde ahi, que «Para Anahi» ya no este
en **ese** menu, que el panel de nivel **sobreviva** como dueño del tope, y que el cartel de peso
lleve su detalle tecnico detras de un plegable **cerrado**.

**Ocho condiciones.** (A1) los dos items · (A2) el rotulo «JSON» se fue · (A3) «Para Anahi» no esta
en este menu · (B1) el item pasa el nivel · (B2) el intermedio no se ofrece · (B3) `_bkPanelNivel` y
`_bkBajar` existen · (C1) el detalle es un `DETAILS` **cerrado**, **sin `title`**, con su
`<summary>` y el texto adentro.

**Control negativo.** (A4) el boton de «Imagenes guardadas» **no se toco**: su pintor
(`_anahiBoton`) y su cartel (`anahiCartel`) siguen.

⚠️ **(C1) EXIGE SOLTAR EL PUENTE DE CARTELES DE LA BATERIA.** `__t.propPuenteOn()` reemplaza
`window.avisoProp` por un stub que llama a `alert`, asi que medir el cartel de verdad exige
`__t.propPuenteOff()` y reponerlo en un `finally`. **Sin eso la condicion mide el stub** —cero
nodos— y se lee igual que «el plegable no esta».

⚠️ **Y EL DETALLE NO ES UN GLOBO ⓘ, A PROPOSITO.** Un globo habria que registrarlo en `VINFO`, y
sobre todo **TC-500 (A3)** exige que ningun globo de la app lleve `title`: un cartel con un segundo
cartel encima compite con el primero. Por eso (C1) exige `sinTitle`.

**Cae contra `661be2e`** por cinco condiciones medidas, entre ellas `(B1) informes=false
completo=false` y `(C1) tag=no`.

---

## TC-1228 — un solo «Exportar» y la ficha anonima por lista blanca (PARTE 2b)

**Que fija.** Que «Imagenes guardadas» quede con **un** solo «Exportar» —el del panel de elegidas—,
que el duplicado de «Datos» se haya ido y su ayuda corta se quede, que la ficha anonima salga por
**lista blanca** con las medidas y sin una palabra del paciente, y que el modal arranque con la
opcion **segura** marcada.

**Catorce condiciones.** (A1) con el modo apagado **no** hay boton de exportar · (A3) la ayuda corta
se queda · (B0) denominador: la barra se pinto · (B1) con el modo prendido hay **uno** solo · (B2)
«Exportar las elegidas» ya no existe · (C1) la ficha, los dos limpiadores y la lista blanca existen
· (D1) la ficha sale con **cinco** claves y ninguna mas · (D2) identificador anonimo, sin documento
y sin fecha · (D3) la medida viaja y el texto libre no · (D4) el nombre **no esta en ninguna parte**
de la ficha serializada · (D5) la lista blanca se **deriva** · (E1) el modal arranca con la segura
marcada · (E2) los dos modos avisan del nombre quemado.

**Control negativo.** (A2) «Importar» **no se toco**: sigue visible con el modo apagado, que es la
mitad del punto 4 del lote 41 que importaba de verdad.

⚠️ **(B0) ES UN DENOMINADOR QUE HUBO QUE AGREGAR.** La barra de lo elegido **solo se pinta** si
`igSelCuenta().total > 0`, asi que medir sin sembrar `_igSel` daba **cero** botones: un denominador
vacio que se lee igual que «el boton no esta». Y se siembra **justo antes** de pintar, porque
`igElegirModo` repinta.

⚠️ **(E1) Y (E2) SE MIDEN SOBRE LA FUENTE DEL PINTOR Y NO SOBRE EL DOM, Y SE DECLARA.** El modal lo
pinta un cierre de dentro de `igSelExportar`, que sale **antes** de abrirlo si no hay imagenes de
verdad en IndexedDB —`j.fijas` vacio—, asi que llegar al cuadro exige sembrar un estudio y sus
blobs, que es lo que hace la sonda de fuga y no un caso. Es el mismo criterio que **(B1)** de
TC-1227, que mide el `innerHTML` del menu. **El pintado real si esta medido**, pero por la sonda.
**L45-g.**

**Cae contra `661be2e`** por **diez** condiciones medidas y sin excepcion: `(A1) exportar=1`, `(B1)
exportar=2`, `(B2)`, `(C1) ficha=undefined`, `(D1) claves=`, `(D2)`, `(D3)`, `(D5) n=no hay`, `(E1)`
y `(E2)`.

---

## TC-1229 — el limpiador de metadatos (PARTE 2b)

**Que fija.** Que el limpiador saque el comentario y el EXIF de un JPEG y los trozos de texto de un
PNG **sin tocar un bit** de los datos comprimidos, que **conserve el APP14 de Adobe**, que rehaga
los offsets de un cine, y que lo que no sabe limpiar devuelva `null`.

**Nueve condiciones.** (A1) denominador: el JPEG de prueba trae el nombre en **dos** segmentos ·
(A2) el limpiador se lleva el `COM` y el `EXIF` y el nombre no queda · (A3) el APP14 de Adobe **se
conserva** · (A4) los datos comprimidos no se tocan y el `EOI` queda · (B1) del PNG se van los
trozos de texto y quedan `IHDR`, `IDAT` e `IEND` · (C1) lo que no sabe limpiar devuelve `null` ·
(D1) los dos cuadros de un cine salen limpios y con sus offsets rehechos · (D2) si **un** cuadro no
se sabe limpiar, el loop entero devuelve `null`.

**Controles negativos.** (A5) la tabla de cuantificacion, que **no** es metadato, se conserva ·
(C2) un BMP pasa **tal cual**, porque no tiene donde guardar texto.

⚠️ **SIN SALIDA TEMPRANA, A PROPOSITO.** El denominador de este caso es el JPEG de prueba —que se
arma igual en cualquier arbol— y lo que se mide es si el nombre **sobrevive**. Con el limpiador
ausente, (A2) cae diciendo que sobrevive, **que es la conducta** y no una pieza que falta.

⚠️ **(A3) NO ES UN DETALLE DE FORMATO.** Sin el APP14 de Adobe, un JPEG de cuatro canales **cambia
de color** al reabrirlo: el limpiador tiene que distinguir el `APPn` que es metadato del que lleva
la transformacion de color.

**Cae contra `661be2e`** por `(A2) quedan=null (no hay limpiador)` y las ocho que dependen de el,
con **(A1)** en verde.
