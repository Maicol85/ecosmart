# Fichas de los casos TC-1102 a TC-1106 — lote 19 (2026-11-30)

Cinco casos, uno por tarea. **Los cinco caen 0/5 contra `f25d816`** —el cierre del lote 18, que es
la línea base de esta tanda— con el **mismo** archivo de casos y sólo el `index.html` distinto, y
**ninguno por excepción**, leído motivo por motivo.

| caso | cae contra la base por |
|---|---|
| TC-1102 | su **denominador declarado**: `_medResEspejos` no existe en ese árbol |
| TC-1103 | su **denominador declarado**: `_simpDiamTramos` y `_simpRayas` no existen |
| TC-1104 | su **denominador declarado**: `_medCircRefrescar` no existe |
| TC-1105 | **condición (C2)**: la regla del eje de la AI no está declarada como criterio propio |
| TC-1106 | **condiciones (A2), (A3) y (A5)**: celda de 134 px con contenido de 193, tres celdas con `nowrap`, y la etiqueta |

---

## TC-1102 — el resultado compartido, en el panel de cada vista visible

**Escena.** Dos vistas abiertas por la **puerta real**: el selector de «➕ Vista» lista los cineloops
del **estudio** —de IndexedDB—, así que hace falta el uuid puesto (`imgRestaurar`) y
`CeiboCine.listar` sustituida. Es el molde de `_probe_medir4b`. El Simpson con el par completo en una
vista y la **otra** ventana en la otra; después el volumen de la AI, una ventana en cada una.

⚠️ **LA ESCENA FUERZA EL ANCHO DE ESCRITORIO, Y NO ES UN AJUSTE PARA QUE PASE.** La ventana del arnés
mide **756 px** y por debajo de 1024 la app muestra **una vista por vez** —los paneles van a
`display:none` y la clase `cine-ver-b` alterna cuál—, así que la columna de la B **no renderiza** y
el espejo **no corresponde**: ahí el nodo viaja con la vista que se ve, que es la conducta correcta.
Lo que esta tanda arregla es el reparto con las **dos** columnas a la vista, así que se las fuerza
con `__t.anchoDesktop()`.

**Condiciones.** (DENOM A) las dos vistas abiertas y las dos columnas renderizando · (DENOM B) el
canónico visible y dentro de una columna · (A1) la vista que **no** tiene el canónico recibe su
espejo y **se ve** · (A2) el contenido del espejo es el **mismo**, los dos paneles · (A3) el espejo
va **sin ids** y el canónico sigue siendo **único** en el documento · (A4) sus botones llevan la
marca delegada y **ninguno** tiene id · (A5) un botón **del espejo** actúa · (B1) la tabla del
volumen de la AI también se espeja, con el mismo texto · (B2) y el círculo del biplano viaja con el
espejo · (B3) se conserva el indexado por superficie corporal · (C1 DENOM) con la columna escondida
ninguna de las dos renderiza · (C2) el resultado **no** queda invisible: cae al nivel del modal ·
(C3) y al mostrar la columna vuelve a los paneles sin dejar el del modal · (D1) y (D2) los dos
textos de ubicación · (E1 CONTROL) con **una sola** vista no hay espejo.

⚠️ **(A5) CUENTA SOBRE LAS DOS VISTAS Y NO SOBRE LA A.** «Empezar de nuevo» actúa sobre el
**destino** —la vista con el trazado pendiente, o la activa— y no sobre la vista en cuya columna está
el botón que se tocó. Contando sólo la A, el caso daba **rojo sobre un espejo que sí había actuado**,
en la B. Lo que esa condición prueba es que un botón **sin id** llega al mismo dueño que el canónico.

⚠️ **Y LA ESCENA SE DECLARA, NO SE HEREDA.** Los casos corren en **una** página, así que el overlay
puede llegar maximizado, con la columna escondida, con dos vistas de un caso anterior o con el ancho
de escritorio forzado con `!important`. Los **tres** casos de esta tanda que abren el visor cierran
el visor, limpian `cine-max` y `cine-sinpanel`, deshacen el ancho de escritorio y **leen** el prefijo
de la vista A en vez de suponer el vacío. La banda lo cobró: aislados pasaban y en su lote no.

## TC-1103 — las rayas, recortadas al interior del contorno

**Geometría pura, sin abrir el visor.** Tres contornos y las **dos** geometrías medidas con la
**misma** función y el **mismo** polígono, así que la diferencia no puede venir de la sonda:
`modo === 'viejo'` dibuja la cuerda centrada en el eje —lo que el pintor hacía hasta el lote 17— y
`'nuevo'` de `lo` a `hi`.

**Condiciones.** (A1 DENOM) con la geometría **vieja** los extremos **sí** se iban: hay defecto que
medir · (A2) con la nueva **cero** extremos fuera, en los tres contornos · (A3 CONTROL) el contorno
**simétrico** no delata nada: ahí las dos geometrías coinciden · (B1) el largo de cada raya es el
diámetro que el volumen usa, **diferencia cero** · (B2) `_simpDiametros` **delega** en el dueño de
los tramos · (C1) el Simpson y el volumen de la AI dibujan con el **mismo** dueño (dos llamadas a
`_simpRayas` en el pintor) · (C2) y ese dueño dibuja de un cruce al otro, no centrado en el eje.

⚠️ **(A3) ES LA RAZÓN POR LA QUE ESTA BATERÍA NUNCA LO VIO**: sus fixtures son triángulos simétricos,
y ahí las dos geometrías dan lo mismo.

## TC-1104 — el color se refresca y tocar un rojo nunca borra

**Escena.** Una sola vista, el volumen de la AI con las **dos** ventanas medidas, así que el biplano
existe y su círculo se dibuja.

**Condiciones.** (A1) el refrescador nombra las **tres** superficies · (A2) `medCircTocar` repinta
por ese dueño y no por dos llamadas sueltas · (DENOM) hay biplano y hay círculo · (B1) con el campo
**vacío** el círculo nace rojo · (B2) tocarlo carga el valor **y** el círculo pasa a verde **en el
acto** —la condición que el defecto rompía— · (C1) editar el campo en la app lo devuelve a rojo, con
su línea «en la app: X», **sin tocar el visor** · (C2) y vaciarlo lo deja rojo · (D1) un círculo que
se **ve** rojo sobre un valor ya cargado **no borra nada** · (D2) y queda verde · (E1 CONTROL) y
(E2) tocar un círculo que **sí** se ve verde sigue sacando el valor del informe, con el número
todavía en la tabla del visor · (F1) el repintado está colgado del abrir del visor.

⚠️ **(E1) Y (E2) SON EL CONTROL QUE SEPARA EL ARREGLO DE UN CAMBIO DE CONDUCTA**: la orden dice no
cambiar lo que hace tocar un círculo verde, y esas dos condiciones lo fijan.

⚠️ **(D1) A (D3) INTERCEPTAN LAS LLAMADAS AL CANVAS, y es un hueco que el barrido destapó**: todo
lo demás mide `_simpDiamTramos` y una reimplementación de la geometría dentro del caso, así que una
mutación **dentro** del dibujante pasaba en verde. Con un contexto falso que registra `moveTo` y
`lineTo` se miden las coordenadas que `_simpRayas` **pide**, su cantidad y el largo de cada raya.

## TC-1105 — el eje del biplano contra la guía

**Sin abrir el visor**: el contrato de la fórmula sobre insumos sembrados y el texto del globo.

**Condiciones.** (A1) la fórmula es `(π/4) · Σ(a_i·b_i) · (L/20)`, verificada sobre un caso que se
calcula a mano —todos los diámetros en 2 y `L = 20` dan `20π`— · (A2) el biplano **puede** salir
mayor que los dos monoplanares sin que nada esté mal · (B1) la nota del **ventrículo** sigue citando
la guía para el eje más largo · (B2) y su cálculo toma el **más largo** · (C1) el cálculo de la
**aurícula** sigue tomando el más largo: **no se movió nada** · (C2) su regla se declara como
**criterio de la aplicación** · (C3) y esa frase **no** nombra ninguna guía ni ningún autor · (C4) el
globo no dice que dos fuentes no coinciden ni nombra la otra regla · (C5) la fuente se sigue citando
por autor y año, **sin folio**.

## TC-1106 — el texto completo de la fila «(orientativo)»

**Escena.** El cajón Doppler con la estructura **aórtica** y el THP cargado, que es lo que hace que
`Severidad IAo` exista.

**Condiciones.** (DENOM) el cajón dibujó sus filas · (A1 DENOM) la fila de severidad está, con su
valor de texto · (A2) el texto entra **completo** en su celda: `scrollWidth` no la desborda · (A3) y
para eso toma las **dos** celdas de la derecha, con el texto envolviendo · (A4) el valor dice lo
mismo, palabra por palabra · (A5) la etiqueta de la celda de acciones **no se perdió** · (B1 CONTROL)
una fila de **número** sigue con sus tres celdas y su `nowrap` · (B2) y su valor en la letra de 17 px
· (C1) con la columna angosta el texto sigue entero.

⚠️ **(B1) Y (B2) SON LO QUE SEPARA «se arregló el texto» DE «se cambió la tabla»**: sin ellas,
cualquier cosa que haga entrar el texto pasa, incluido achicar la letra de todas las filas.
