# Fichas de los casos TC-1107 a TC-1111 — LOTE 20 (2026-11-30)

Archivo propio: `docs/mapa/tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en
**34,6**, los dos **por encima** del techo de ~35 KB que `CLAUDE.md` fija. El enlace a estas fichas
vive en la tabla de mapas de `ecosmart/CLAUDE.md`, que es donde se busca.

Los cinco caen **0/5** contra `2e19391` —el cierre del lote 19— con el **mismo** archivo de casos y
sólo el `index.html` distinto: cuatro por su **denominador declarado** (las funciones no existen en
ese árbol) y **TC-1110 por condición** (el botón no existe en la barra). **Ninguno por excepción.**

---

## TC-1107 — ocultar y volver no pierden nada; los tres gestos que no ocultan

**Qué fija.** Que «Cerrar», la ✕ y un toque limpio sobre el fondo **ocultan** el visor con todo su
estado vivo; que volver lo deja exactamente donde estaba; y que un arrastre que empieza en el fondo,
un gesto que empieza sobre el canvas de medición y un toque sobre el modal **no** ocultan.

**La escena.** Dos vistas montadas, las dos midiendo: la A con su calibración manual (0,1234), su
calibración de velocidad (0,5), una regla trazada con **clics reales** sobre el canvas y el cuadro
en el 3; la B con su calibración propia (0,5678), su regla y el cuadro en el 2; y una sesión de
Simpson abierta. **(A0) es el denominador** y exige las once cosas a la vez.

**Las condiciones.** (A1) el visor deja de verse y queda marcado como oculto · (A2) **campo por
campo**, no se perdió nada: las dos calibraciones, los dos cuadros, las dos reglas, la herramienta,
el grupo, `medOn`, la sesión y las dos vistas · (A3) la reproducción quedó pausada en las dos ·
(B1) vuelve a verse sin marca · (B2) **la foto de antes y la de después son idénticas**, comparadas
como cadena JSON con los dos campos que sí tienen que cambiar normalizados · (C0) **denominador**:
no hay ninguna capa del visor encima, con el culpable nombrado si la hubiera · (C1) el toque limpio
oculta · (C2) el arrastre no · (C3) **denominador**: el canvas está en el documento · (C4) el gesto
que empieza sobre el canvas no · (C5) el toque sobre el modal no · (D1) la ✕ hace lo mismo · (D2)
las etiquetas «Cerrar» y «✕» no cambiaron y sólo el `title` dice que se oculta y nombra «Visor
abierto».

⚠️ **ESCONDE EL OVERLAY DE LOGIN ANTES DE MEDIR EL TOQUE AFUERA.** Es `position:fixed` con
`inset:0` y cuenta como «capa encima», así que la guarda cede: sin esa línea, (C1) medía «no oculta»
sobre un mecanismo sano. Es la misma línea que las sondas de esta casa ponen al arrancar.

⚠️ **LA SEGUNDA VISTA NO SE MONTA CON «+ Vista»**: ese botón abre el selector de cineloop, una capa
con `inset:0` y capa por encima de 400 que sin un estudio guardado **se queda abierta** — y ahí la
guarda del toque afuera vuelve a ceder.

---

## TC-1108 — las cuatro puertas descartan y no dejan nada

**Qué fija.** Que «Nuevo estudio», cargar otro estudio desde Guardados y cerrar sesión **liberan
todo**: los fragmentos del archivo, las cuatro sesiones, las medidas, la tinta de los canvas, la
clave del último video y los dos botones. Y **(C1) el control negativo**: ocultar, que es el otro
camino, **no** descarta nada.

**Los cuatro bloques.** (A) «Nuevo estudio» · (B) cargar otro estudio guardado · (C) el control ·
(D) cerrar sesión. **(A0), (B0) y (D0) son denominadores** que exigen la sesión montada con sus dos
vistas, su calibración, su regla y su Simpson.

**Las condiciones de fondo.** (A1) y (B2) y (D1) miden **catorce cosas a la vez** —`datos` de las
dos vistas, la bandera, el conteo de vistas ocultas, la calibración, las reglas, las cinco sesiones,
la época de la vista, la clave, los dos botones, la **tinta de los cuatro canvas** y el overlay—.
(B3) y (D2) exigen que `limpiarCampos` y `cerrarSesionReal` **nombren** `cineDescartar`, que es lo
que hace que el invariante valga mirando una sola función.

⚠️ **EL BLOQUE DE CERRAR SESIÓN VA AL FINAL**, y lo decidió una medición: esa función cierra la
sesión de verdad, el overlay de login vuelve y `guardarInforme` no puede escribir. Con el orden al
revés, `__t.guardar()` devolvía un objeto vacío y (B2) medía sobre un estudio que no existía.

⚠️ **LA ESPERA DEL GUARDADO VA ACOTADA CON `Promise.race`**, que es la receta que esta casa ya tiene
escrita: la promesa del ayudante la resuelve el callback de `guardarInforme`, y si esa función frena
el guardado por un camino que no llama al callback el `await` **no vence nunca** y la batería se
**cuelga** en vez de dar un rojo. Lo pagó la primera corrida: 300 segundos sin imprimir una línea.
Al vencer, el denominador lo **dice**.

⚠️ **LOS IDS DEL PACIENTE SON `nombre` Y `ci`**, no los que uno imagina: la primera versión sembraba
`pac_nombre`/`pac_documento`, no llenaba nada y la espera vencía. **Un grep por el id que uno supone
no es un censo.**

⚠️ **Y EL `finally` ESCONDE EL LOGIN**: el bloque (D) lo deja puesto tapando el documento entero
para los casos que siguen en el lote.

---

## TC-1109 — los dos accesos, en el momento justo

**Qué fija.** (A1) sin sesión oculta no existe ninguno de los dos · (A2) con el visor **abierto**
tampoco · (B1) ocultándolo aparece el fijo y **dice cuántas vistas hay** · (B2) 44 px o más, es un
`<button>` y tiene `aria-label` · (B3) **no tapa ningún control de la app**, medido escondiéndolo y
preguntando qué hay debajo · (B4) se ve en las **cinco** pestañas · (B5) una regla de `@media print`
lo esconde al imprimir, **leída de `document.styleSheets`** · (C1) la tarjeta «Archivos del estudio»
trae su botón **aunque el estudio no tenga archivos que listar** · (C2) está a la **derecha** del
título y dentro de la tarjeta · (C3) al tocarlo vuelve el visor con las dos vistas · (C4) los dos
accesos desaparecen · (D1) al descartar desaparecen · (D2) el **dueño es uno solo**: la tira, el
ocultar y el descartar lo llaman en vez de emitir el botón cada uno.

---

## TC-1110 — el botón de pantalla completa en la barra

**Qué fija.** (A1) existe y se ve con el visor recién abierto, o sea en **modo mínimo** · (A2) está
**dentro** del grupo de «➕ Vista» y «Cerrar», con el mismo padre · (A3) la barra sigue en **una**
línea, o sea que el botón nuevo no la hizo envolver · (A4) 44 px, arranca diciendo «Pantalla
completa» con `aria-pressed` en falso · (B1) `onclick` es **`cineFsToggle`**, la misma función que
el botón de la imagen · (B2) su id entra en el barrido de `cineFsSync` · (B3) el mecanismo es
`requestFullscreen` con su nombre `webkit` y la caída a `cineMaxToggle` · (B4) el rótulo lo escribe
`cineFsSync` leyendo el estado del navegador · (C1) **sin la API** el botón cae a toda la ventana en
vez de no hacer nada, apagándola y devolviéndola después · (D1) `cineOcultar` pide salir y saca la
marca · (D2) el visor oculto no queda marcado como a pantalla completa · (D3) al volver abre en
tamaño normal · (E1) existe la ventana de gracia del Escape.

⚠️ **(D0) ES EL DENOMINADOR QUE DECLARA EL LÍMITE**: la pantalla completa **real** necesita un gesto
de usuario y la ventana al frente, y el arnés no la trae. Este caso mide el **mecanismo**; la
pantalla completa real está medida con clics de Playwright en `scripts/_probe_l20_fs.mjs` y se
declara en el reporte.

---

## TC-1111 — los textos del strain de la aurícula

**Qué fija.** (A1) «apertura mitral» **ya no está** en el título de ningún paso · (A2) el paso de la
AI **máxima** sí nombra la apertura de la mitral, que es donde la fuente la pone · (B1) (B2) (B3)
los tres momentos, palabra clave por palabra clave, con el ECG de la máxima **declarado criterio de
la aplicación** · (B4) ninguno de los tres nombra una guía ni un folio · (C1) las tres frases del
globo están **derivadas** del campo del paso · (C2) las tres redacciones viejas **ya no están** ·
(C3) el globo cita la fuente por autor y año, con el criterio del flujo mitral y el ECG como
estimación aproximada · (D0) **denominador**: la sesión del LARS está abierta y su panel dibujado ·
(D1) los **tres** pasos imprimen su título, su momento y el nombre del botón · (D2) la orden dice
**cómo** hacerlo, con las flechas · (D3) el panel no nombra guía ni folio y el globo sigue ahí ·
(E1) con la pre-contracción por debajo de la mínima el aviso de orden **sale** y nombra la regla ·
(E2) **control negativo**: con el orden correcto **no** sale · (E3) el cálculo no se movió, los tres
valores son los mismos.

⚠️ **LOS TRAZOS SEMBRADOS LLEVAN `pts`**: el pintor dibuja los contornos confirmados, así que un
trazo sin puntos lo revienta con «reading 'x'» — y eso no es del producto.
