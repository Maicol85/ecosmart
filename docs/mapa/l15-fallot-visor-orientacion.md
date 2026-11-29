# Lote 15 — Fallot con sus campos propios, el visor en pantalla completa y «Causas a considerar»

Mapa por nombre de función y de constante, no por línea: la línea cambia en cada edición.
Armado sobre el cierre del lote 15 (2026-11-29).

---

## 1 · La compuerta de la Fallot reparada

| qué | dónde |
|---|---|
| el dueño único de «este estudio tiene datos de Fallot» | `tdfConclusion`, en su `hayDato` |
| los campos PROPIOS que la despiertan | `tdf_civ_residual`, `tdf_civ_grad`, `tdf_func_vd`, `tdf_grad_tsvd`, `tdf_ep_stent`, `tdf_sintomas`, **`tdf_ejercicio`** (nuevo), `tdf_vtdvdi`, `tdf_vtsvdi` |
| lo que **NO** la despierta | `vp_gmax` y `vp_vmax` (el gradiente y la velocidad pulmonares del Doppler, calculados o a mano), `ip_grado`, `it_grado`, `psap_calc`, `tsvd_diametro` y sus tres espejos `tdf_ip_ro`, `tdf_it_ro`, `tdf_psvd_ro`, `tdf_tsvd_ro` |
| el gradiente que **completa el texto** una vez despierta | `gradT`, que sigue cayendo a `vp_gmax` si el propio está vacío, con su aviso de discrepancia a 10 mmHg |
| quién consume la compuerta | las **dos** secciones de Evidencia de Fallot (`_indTdFIP` y la del VD), la tarjeta de C. Congénitas (`tdfSync` → `#tdf-concl`), el PPT por `resumen` y el Laboratorio por `clave` |

⚠️ **`gradProp` Y NO `gradT`.** `gradT` cae al gradiente CALCULADO de la válvula pulmonar, así que
con **sólo la velocidad pulmonar del Doppler cargada** la sección se despertaba: medido,
`vp_vmax = 1 m/s` → `calcVP()` escribe `vp_gmax = 4` → objeto con las dos secciones y la tarjeta
en pantalla. Y eran **dos** puertas: el mismo campo se escribe a mano. Es la misma regla que esta
función ya aplica a `ip_grado` y a `tv`.

⚠️ **EL Ø DEL TSVD NUNCA ESTUVO EN LA LISTA**, contra lo que la orden suponía: `tdf_tsvd_ro` es un
espejo de solo lectura y `hayDato` no lo mira. Verificado midiendo.

### El rótulo «Conclusión», arriba del texto

`#sacc-cc-tdf .tdf-concl-row` —clase propia, **no** `.calc-row`, que la comparten cientos de
filas— con `flex-direction:column`, `align-items:stretch` y el valor a la izquierda. Es el molde
**medido** que el FOP ya tiene escrito (`#sacc-cc-fop .fop-concl-row`) para el mismo defecto: con
`.calc-row` en fila, el valor de varios renglones envuelve y el rótulo, centrado verticalmente,
cae a la altura del medio del texto.

---

## 2 · El visor: el botón de pantalla completa, el modo «solo video» y la franja

| qué | dónde |
|---|---|
| el estado de la pantalla completa | lo dice el NAVEGADOR: `cineFsActiva()`, y la clase `cine-fs` la pone `cineFsSync` desde `fullscreenchange` |
| el botón y su color propio | `ibtn('cine-fs', …, 'cine-b-fs')` y la regla `#cine-ov .cine-imgb.cine-b-fs > span` |
| los dos iconos, dibujados | `_cineIcoFs(btn, 'expandir' | 'contraer' | 'solo')`, con `createElementNS` y `currentColor` |
| el botón del modo | `ibtn('cine-solo', …, 'cine-b-solo')`, **debajo** del de pantalla completa en el racimo `cine-imgtr` |
| el modo, su estado y sus tres puertas | `_cineSolo` (null = no está), `cineSoloActivo`, `cineSoloEntrar`, `cineSoloSalir`, `cineSoloToggle` |
| el contador y la barra del modo | `_cineSoloSync`, colgado de un `MutationObserver` sobre `#cine-num`, que es lo que `cineIr` escribe |
| el ocultado a los 3 s | `_cineSoloDespertar` con `CINE_FS_OCULTAR_MS` y la clase `cine-solo-ocultos` |
| el encaje del video | **no se reescribe**: `_cineRecorteAplicar` ya pone `width:100%`, `aspect-ratio` y `max-width: calc(var(--cine-imgh) * ratio)` con `var()`, y la capa redefine `--cine-imgh` a `calc(100vh - 64px)` |
| la franja de reproducción en pantalla completa | `#cine-ov.cine-fs [id$="cine-ctrl"]`, hoy `position:relative` |
| el color del contador | `#cine-ov [id$="cine-num"]` (el de siempre) y `#cine-ov.cine-fs [id$="cine-num"]` (el claro) |

⚠️ **EL DEFECTO DEL BOTÓN ERA `cineFsSync`**, que hacía `b.innerHTML = glifo` y con eso le borraba
el `<span>` donde vive todo su aspecto. Su hermano `cineMaxSync` lo hacía bien, escribiendo
**dentro** del span por su id. Y el glifo de salir era `&#9986;`, U+2702 BLACK SCISSORS: una
tijera.

⚠️ **EL MODO MUDA EL ENVOLTORIO `cine-recorte` Y NO DIBUJA UN SEGUNDO CANVAS.** Con un canvas
propio habría dos dibujantes del mismo cuadro —el doble de JPEG decodificados por cuadro— y, peor,
dos verdades sobre cuál cuadro se ve. Así el cuadro actual es el mismo por construcción, y de ahí
sale la mitad del punto 2.3. Se anota el padre **y el hermano siguiente**: devolverlo al final de
su padre no es devolverlo a su lugar.

⚠️ **LOS CONTROLES FLOTAN Y SU FRANJA DE 64 px ESTÁ RESERVADA.** En el flujo, al esconderse a los
3 s el alto cambiaría y el video **latiría**; sin reservar la franja, los controles taparían el
borde de abajo del video. El botón de salir **no se esconde**: se atenúa a 0,42.

⚠️ **EL COLOR DEL CONTADOR SALIÓ DEL ESTILO EN LÍNEA.** Un `color` en línea le gana a cualquier
selector, así que la regla de pantalla completa estaba escrita y **no aplicaba** —medido—. El
color de siempre lo pone ahora una regla, y el tamaño Normal queda idéntico.

---

## 3 · El punto de montaje único de las capas del visor

| qué | dónde |
|---|---|
| el destino de una capa | `_cineCapaDestino()`: el `fullscreenElement` que declara el **navegador**, y el `body` si no hay ninguno |
| el montaje | `_cineCapaMontar(ov)`, que además le pone la marca `data-cine-capa` |
| la reubicación en los dos sentidos | `_cineCapasReubicar()`, colgada de `cineFsSync` |
| las diez funciones que montan por ahí | `_medCalPedirMm`, `_medCalPedirVel`, `_medCalCartel`, `_medEscalaCartel`, `_medInfoAbrir`, `avisoProp`, `pedirProp`, `preguntaProp`, `_vPickerLoop`, `anahiCartel` |
| la guarda de Escape | `_cineCapaEncima()`, que mira los hijos del body **y** las capas marcadas |

⚠️ **EL DESTINO ES EL `fullscreenElement` Y NO `#cine-ov`**: la regla no es «si el visor está en
pantalla completa», es «si hay algo en pantalla completa, la capa va adentro».

⚠️ **Y LA GUARDA DE ESCAPE HUBO QUE AMPLIARLA EN LA MISMA TANDA.** `_cineCapaEncima` recorría
`document.body.children` y nada más, porque hasta esta tanda las capas eran hijas del body. Desde
que se montan dentro del elemento en pantalla completa dejaron de serlo, así que la función
devolvía **falso** con una capa abierta encima y el oyente de Escape del visor se comía el Escape
que le toca al cuadro. Hoy mira las dos listas con la **misma** prueba, y saltea cualquier nodo
que contenga al visor.

---

## 4 · «Causas a considerar»: el cuadradito de orientación y su cajón

| qué | dónde |
|---|---|
| el botón | `#ori-btn`, dentro del envoltorio `.ori-wrap` del botón «Evidencia», `position:absolute` |
| su dueño | `oriSync()`, que está en **`ESPEJOS_VIVOS`** |
| la regla de activación | la función `hay()` de cada entrada de **`ORI_CAT`**, recorrida por `oriFilas()` |
| las citas | **`ORI_FUENTES`**, leído por los nueve globos de `VINFO` con clave `ori-<clave>` a través de `_oriGloboInfo` |
| el cajón | se crea al abrir y se destruye al cerrar; se alcanza por `[data-ori-cajon]` y **no tiene un solo id** |
| abrir, pintar y cerrar | `oriAbrir`, `oriRender`, `oriCerrar` |
| la geometría del VI de la fila de hipertrofia | `_oriGeom()`, que llama a `_viMasaDevereux` + `getBSA()` + `calcGeometriaVI` |
| el grado de una insuficiencia | `_oriInsufModSev(id)` con `ORI_GRADO_TXT`, el mismo mapa que la app usa para nombrarlo |
| la masa del VI | **`_viMasaDevereux(dd, siv, pp)`**, dueño único nuevo que `calcVI` **consume** |

### Las nueve filas y qué las activa

| grupo | fila | se activa con |
|---|---|---|
| Cavidades y función | VI dilatado con FEVI reducida | `feviClasificar` distinto de «preservada» **y** `viDimCat()` con «dilatado» |
| | Hipertrofia o remodelado del VI | `calcGeometriaVI` distinto de «Normal» |
| | Función diastólica alterada | `_diastResult.clave` en `g1`, `g2`, `g3` o `elevada` |
| | Strain longitudinal global anormal | `sglClasificar` distinto de «normal» |
| | Disfunción sistólica del VD | `vdDisfPresente()` |
| Válvulas | Insuficiencia mitral | `im_grado` en 2, 3 o 4 |
| | Insuficiencia aórtica | `ia_grado` en 2, 3 o 4 |
| | Insuficiencia tricuspídea | `it_grado` en 2, 3 o 4 |
| | Estenosis aórtica | `eaGradoCalculado()` con cualquier grado |

⚠️ **LA IP LEVE NO ACTIVA NADA**, que es la decisión del médico: es frecuente y fisiológica. Y la
insuficiencia pulmonar **no tiene fila**, porque la biblioteca no trae su tabla de etiología —ver
`L15-f`—.

⚠️ **LAS CLAVES DE LA DIASTÓLICA ESTÁN CENSADAS EN LOS CUATRO ALGORITMOS**: `normal`,
`indeterminada`, `incompleto` e `insuf` **no** activan. Sin la lista, un estudio a medio cargar
mostraba la fila con la pastilla diciendo «incompleto» — medido.

⚠️ **EL BOTÓN NO OCUPA FLUJO, Y DE ESO DEPENDE EL PUNTO 4.1.** Con el botón en el flujo —aunque
fuera con `visibility:hidden`— aparecer y desaparecer corre la fila de acciones del Informe.

⚠️ **EL CAJÓN NO ES MODAL Y NO TIENE VELO**, y es el punto 4.2: un velo que reciba el toque se
come el teclado del textarea del informe, que está justo detrás.

⚠️ **`dyn` DE `VINFO` TIENE QUE DEVOLVER UN NODO.** Su llamador hace
`c.appendChild(VINFO[clave].dyn())` dentro de un `try`, así que una cadena cae en el `catch` y la
tarjeta publica «No se pudo construir la tarjeta.» — lo cazó la sonda y no la lectura.

---

## 5 · Quién mantiene al día el cuadradito, y los dos huecos que la banda destapó

El dueño único es **`oriSync`**, que sólo pinta: muestra o esconde `#ori-btn`, escribe su `title` y
su `aria-label` con el número de filas y repinta el cajón si está abierto. Sus filas salen de
**`oriFilas()`**, que recorre `ORI_CAT` y pregunta por el `hay()` de cada entrada.

**Dónde está enganchado, y en qué orden.** Entra en **`ESPEJOS_VIVOS`**, el registro del barrido
que cuelga del rebote de 220 ms de los eventos de campo, porque sus filas salen de la FEVI, de la
geometría, de la diastólica, del strain, del VD y de los grados de válvula, que se cargan en cinco
pestañas distintas.

⚠️ **VA DESPUÉS DE `ccPuertaSync` Y NO PRIMERO.** `ccPuertaSync` es la única entrada de ese
registro que **escribe un campo del estudio** —enciende el interruptor de presencia de su sección
de congénitas— y **TC-700 (A5)** y **(A6)** fijan que es el primero del embudo del gesto y del de
la restauración. Ponerlo detrás de `oriSync` deja ese caso rojo, y el comentario que encabeza el
`return` de `ESPEJOS_VIVOS` ya lo declaraba. La posición de `oriSync` respecto del resto no
importa: sólo pinta.

⚠️ **Y SE LLAMA ADEMÁS AL FINAL DE `limpiarCampos`, POR DOS MOTIVOS DISTINTOS.** El primero es el
mismo que el del Forrester, el dibujo de sobrecarga del VD y el corazón maestro: `limpiarCampos`
**no pasa** por el embudo de `RECALC_MODULOS` y escribe los `value` **a mano**, sin disparar
`input`, que es de lo que cuelga el barrido de `ESPEJOS_VIVOS`; sin esa llamada, «Nuevo estudio»
dejaba el cuadradito con las filas del paciente **anterior** hasta el gesto siguiente. El segundo
es el resultado de la diastólica, abajo.

⚠️ **`_diastResult` SE PONE EN `null` AL FINAL DE `limpiarCampos`, y de eso depende la fila de
función diastólica.** Ese global no lo toca **ningún** barrido de esa función —no es un `input`, ni
un `select`, ni un `.calc-row span[id]`, ni termina en `-aviso`— y sobrevivía a «Nuevo estudio»,
así que `ORI_CAT.diast` leía el grado del paciente anterior y la fila aparecía **con el formulario
en cero**: medido, `filas=1` con todo vacío y `["diast","im"]` donde la escena cargaba sólo una
insuficiencia mitral. Se pone en `null` y **no se recalcula**, porque un estudio nuevo no tiene
resultado: `diastValsalvaSync` ya trata el `null` como «no fresco» y no limpia nada, y el informe
llama a `calcDiastol` **antes** de leerlo. Lo fija **TC-1092 (A1)**, **(A2)**, **(B1)**, **(B7)** y
**(C1)**.

⚠️ **EL ENVOLTORIO `.ori-wrap` CAMBIA EL PADRE DEL BOTÓN «Evidencia», Y TRES CASOS LO MEDÍAN POR
AHÍ.** El punto 4.1 pide que el cuadradito aparezca y desaparezca sin mover ningún otro elemento,
o sea `position:absolute`, que necesita un ancestro posicionado: el `<span class="ori-wrap">`. Con
eso `indic-btn.parentElement` dejó de ser la fila de acciones. **TC-938** y **TC-795** pasaron a
derivar la fila con `closest('div')` y la fila visual por geometría —que es lo que de verdad
protegen—, y quedaron más fuertes. Medido a 1440 px: «Documentos» 1405 y «Cuadros» 1405, o sea que
la alineación de PANT-31 nunca se movió. El censo de la fila está en `scripts/_probe_l15_geom.mjs`.

## Las sondas y los casos

| archivo | qué mide |
|---|---|
| `scripts/_probe_l15_t0a.mjs` | el pre-chequeo de la compuerta de Fallot, escena por escena |
| `scripts/_probe_l15_t0b.mjs` | el pre-chequeo del visor en pantalla completa real |
| `scripts/_probe_l15_t1.mjs` | 1.2 y 1.3: el gradiente que completa el texto y el rótulo arriba |
| `scripts/_probe_l15_t2.mjs` | la TAREA 2 entera, con pantalla completa real y clics de verdad |
| `scripts/_probe_l15_t3.mjs` | la TAREA 3 por estructura **y por píxeles**, en pantalla completa real |
| `scripts/_probe_l15_t4.mjs` | la TAREA 4: el botón, el cajón, las nueve filas y el censo |
| `scripts/_probe_l15_anchos.mjs` | los tres anchos × los dos temas reales |
| `scripts/_probe_l15_geom.mjs` | el censo de la fila de acciones del Informe: quién es el último botón y dónde cae cada borde (sólo lectura) |
| `scripts/_mut_l15.py` | el barrido de mutaciones dirigidas |
| `scripts/_casos_l15.py` | el insertador de casos con su guardián de acentos graves |
| TC-1089 a TC-1092 | uno por tarea; las fichas, en `docs/mapa/tests-fichas-1089.md` |

⚠️ **LA PANTALLA COMPLETA REAL EXIGE `bringToFront()`**: sin eso Chrome rechaza
`requestFullscreen` con «not granted», y esa fue media hora de esta tanda. El suite no la trae al
frente, así que TC-1091 mide el mecanismo y la sonda mide la pantalla completa de verdad.

⚠️ **Y EL PUENTE DE DIÁLOGOS DEL ARNÉS ENVUELVE `avisoProp`, `pedirProp` y `preguntaProp`.** Un
caso que las dispare sin sustituir `confirm` y `prompt` **cuelga la batería entera**, y para
medir que montan su capa hay que desarmarlo con `__t.propPuenteOff()`. Las dos cosas las pagó
esta tanda.
