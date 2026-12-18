# Lote 45 — el vínculo línea ↔ fila, «Borrar» que borra todo, y las exportaciones con lista blanca

Mapa de la tanda del **2026-12-17**. Por nombre de función y de constante, no por línea.
Línea base `661be2e`; cinco commits. Cierra **L44-b**.

---

## 1. El vínculo entre una línea dibujada y su fila (PARTE 1)

**Dónde se estampa, y por qué no en el sello.** Cuando `_medSello` corre, la medición todavía no
entró a la tabla: el `poner` del borde **normaliza y puede rechazar** por banda. Atarla ahí ataría
mediciones que nunca llegaron a ninguna fila. Así que el vínculo se estampa en el **borde de
captura**, que es donde ya se sabe que entró.

| Qué | Dueño |
|---|---|
| Las cinco colecciones de la vista, en un solo lugar | `_medColecciones()` |
| Atar la última medición al campo, y retirar la anterior de ese campo | `_medVincular(campo)` |
| Sacar las líneas atadas a un campo (devuelve cuántas) | `_medQuitarLineasDe(campo)` |
| Qué campos tienen hoy una línea atada, sin repetir | `_medCamposConLinea()` |
| De qué cajón es una fila | `_medFilaEs2D(campo)` |
| Borrar la fila por el cajón que corresponda | `_medFilaBorrar(campo)` |
| Devolver el valor de la app a la fila | `_medAppAFila(campo)` |
| Si esa fila puede recibirlo | `_medAppAFilaPosible(campo)` |
| El borde del cajón 2D que ata | `_d2Capturar` → `_medVincular(dest)` |
| El borde del cajón Doppler que ata | `_dopCapturar` → la variable `atado`, **cinco** ramas |

**Las dos guardas de `_medVincular`, y qué evita cada una:**
- toma la de **mayor `n`** — la última que llegó a esta vista;
- **sólo si todavía no tiene campo** — sin esto, una escritura a mano (un `_d2Poner` desde otro
  camino) ataría una línea vieja al campo que acaba de cambiar.

**El punto 5 (re-medir) no necesita un cartel, y no lo tiene.** Medido contra `661be2e`: no existe
ningún «cartel de reemplazo» —`hayCartel: false`— y re-medir dejaba **2 líneas para 1 fila**. Hoy
`_medVincular` retira la anterior antes de atar la nueva. Declarado en **L45-f**.

**El punto 6 (mediciones viejas) degrada seguro, sin migrar nada.** Una medición sin `campo` no
empareja con nada: `_medQuitarLineasDe` devuelve **0** y la ✕ hace lo de siempre.

⚠️ **El VTI se ata SÓLO al campo armado.** `_dopCapturar` con `tipo === 'vti'` escribe hasta tres
filas —el VTI, el gradiente medio y la Vmax del mismo trazo— y sólo la primera queda atada. Atar
las tres rompería el 1 a 1 del punto 5. Declarado en **L45-a**.

---

## 2. «Borrar» borra todo (PARTE 1, punto 3)

| Qué | Dueño |
|---|---|
| Borrar todas las líneas y devolver cada fila al valor de la app | `medBorrarTodo()` |
| Borrar UNA, la última (sigue viva y expuesta, con su lápida) | `medBorrarUna()` |
| Vaciar la vista sin tocar las filas | `medBorrar()` |

⚠️ **EL BOTÓN TIENE DOS CABLEADOS Y EL SEGUNDO PISA AL PRIMERO.** El de `_vBarraCablear` —buscar
`on('cine-med-borrar'`— se cablea **una sola vez** con los fijos de la ZONA 4; el de
`_medFijosCablear` —buscar `_on(bb,`— corre en **cada** repintado de la barra y lo **pisa**. La
primera implementación de este punto cambió **sólo el primero**, así que el botón seguía borrando de
a una mientras `medBorrarTodo()` daba verde al llamarla directo. **Lo encontró el barrido de
mutaciones**: la que revertía el primero sobrevivió, porque el caso llamaba a la función en vez de
tocar el botón. Hoy los dos apuntan al mismo dueño. **L45-j.**

**El `title` del botón es donde vivía la decisión vieja de MEDIR-4a** («Borra UNA medición por
clic»). El médico la dio vuelta en este lote, así que el `title` cambió y la decisión quedó con su
lápida en el comentario de `medBorrarUna`.

---

## 3. El renglón «en la app: X», tocable (PARTE 1, punto 4)

| Qué | Dueño |
|---|---|
| Pinta el renglón: `<div>` o `<button data-med-appfila>` | `_medCircNotaHTML(txt, campo)` |
| El gesto, único para los dos cajones | `_medAppAFilaClic(campo)` |
| Las dos delegaciones que lo atienden | `_dopObservar` y `_d2Observar`, por `[data-med-appfila]` |

⚠️ **NO lleva la clase `med-fbot`, a propósito.** Esa clase da el área táctil de 44 px del resto de
la casa, pero el botón del valor de la fila está pegado **arriba**, a 22 px: un `::after` de 44 px se
solaparía con él y el dedo cargaría el valor de la app cuando quiso corregir el medido. Mide **20 px**
de alto con **cero solape**, y lo fija **TC-1226 (C2)**. Declarado en **L45-b**.

⚠️ **Y no todas las filas con valor en la app pueden recibirlo.** Las del volumen de la AI (`aiv.*`)
y las del Simpson llevan círculo y campo del informe, pero **no son filas de ningún cajón** —ni de
`_D2_ROT` ni de `_dopEstado`—, así que `_medAppAFilaPosible` devuelve `false` y ahí el renglón sigue
siendo un `<div>`. Es el control negativo de **TC-1226 (D2/D3)**, y el barrido de mutaciones lo pidió:
el anterior, con un campo sin valor en la app, **no se podía romper**.

---

## 4. El menú de Exportar (PARTE 2a)

| Qué | Dueño |
|---|---|
| El menú | `#igio-menu-exp` |
| Los dos ítems por nivel | `exportarInformesJSON('informes')` y `('completo')` |
| El nivel fijado por el ítem | `_expNivelFijo` dentro de `exportarInformesJSON` |
| Generar + avisar, dueño único | `_bkBajar(list, nivel, desc)` |
| El panel que pregunta el nivel (**sobrevive**: es el dueño del tope) | `_bkPanelNivel` |
| El detalle técnico de un cartel, detrás de un plegable | `avisoProp(titulo, texto, detalle)` |

**El nivel intermedio sale del MENÚ, no de la importación**: `importarInformesJSON` sigue aceptando
archivos de cualquier nivel, incluidos los viejos.

**El plegable NO es un globo ⓘ.** Es un `<details data-med-aviso="detalle">` cerrado, con
`<summary>ⓘ Por qué`. Un globo habría que registrarlo en `VINFO` y, sobre todo, **TC-500 (A3)**
exige que ningún globo de la app lleve `title` — un cartel con un segundo cartel encima compite con
el primero.

⚠️ **`#igio-exp-anahi` se retiró de este menú**, y con él se fue el único `.anahi-btn` que vivía en
el **marcado**. `anahiBotonMenuSync` sale hoy siempre por su guarda (**L45-h**) y el botón sigue en
la columna de «Imágenes guardadas», pintado por `_anahiBoton`.

---

## 5. El exportador de imágenes, con lista blanca (PARTE 2b)

| Qué | Dueño |
|---|---|
| El único «Exportar» de la pantalla | la barra de lo elegido, en `igSelSidePintar` |
| El modal de dos opciones | el cierre `mk` dentro de `igSelExportar` |
| La marca de cada opción / el aviso del nombre quemado | `data-igexp-op`, `data-igexp-radio`, `data-igexp-quemado` |
| La ficha anónima, cinco claves | `_igFichaAnonima(inf, n)` |
| Los campos que pueden viajar, derivados | `_medCamposMedibles()` |
| Limpiar los metadatos de una imagen | `_igBytesSinMetadatos(u8)` |
| Lo mismo sobre un `dataURL` | `_igDataURLSinMetadatos(du)` |
| Lo mismo sobre los cuadros de un cine, rehaciendo los offsets | `_igFragsSinMetadatos(u8, offs)` |

**LISTA BLANCA Y NO LISTA NEGRA, y las dos vías de fuga que no se ven como tales:** un slot guardado
lleva hoy `dataURL`, `ampliada`, `calidad`, `origen`, `cineClave`, `star`, `nota`, `noPdf` y
`esquema`; de ésos, **`nota` es texto libre** que escribe el médico y **`cineClave` lleva el nombre
del archivo** del ecógrafo, que en varios equipos es el del paciente. Con una lista negra habría que
acordarse de las dos, y el campo que alguien agregue el mes que viene viajaría solo.

**`_medCamposMedibles` se DERIVA y no se tipea**: fuerza el censo perezoso de `_MED_CIRC_IDS`, que
sale de `_D2_BANDA_DE`, `_DOP_BANDA_DE`, `_AIV_APP_DE`, `_MED_APP_DECL` y `_SIMP_CIRC_CAMPOS`.

**El limpiador, qué conserva y qué tira:**
- **JPEG**: tira `APPn` (0xFFE0–0xFFEF) y `COM` (0xFFFE); **conserva el APP14 cuya carga empieza con
  `Adobe`** —sin él, un JPEG de cuatro canales cambia de color— y **no toca un bit** de los datos
  comprimidos (corta en `SOS`).
- **PNG**: tira `tEXt`, `zTXt`, `iTXt`, `eXIf` y `tIME`. Cada trozo lleva su propio CRC, así que
  sacar uno entero no invalida a los demás.
- **BMP**: pasa tal cual.
- **Cualquier otra cosa**: `null`, y esa imagen **no sale**, con su contador `sucias`.

**Lo que viaja y lo que no está en `docs/FORMATO_PAQUETE_ANAHI.md`**, que es lo que el otro chat va
a leer para armar el importador.

⚠️ **El modal se mide SOBRE LA FUENTE del pintor** en **TC-1228 (E1/E2)** y no sobre el DOM: el
cuadro lo pinta un cierre de dentro de `igSelExportar`, que sale **antes** de abrirlo si no hay
imágenes de verdad en IndexedDB. El pintado real sí está medido, pero por `_probe_l45fuga.mjs`.
Declarado en **L45-g**.

---

## 6. Las sondas y los casos

| Para qué | Archivo |
|---|---|
| La conducta ANTES de tocar nada (contra `661be2e`) | `scripts/_probe_l45p1.mjs` |
| El A/B de la PARTE 1 ya puesta | `scripts/_probe_l45p1b.mjs` |
| El test de fuga y la re-importación | `scripts/_probe_l45fuga.mjs` |
| Las 27 mutaciones | `scripts/_mut_l45.py` |

**Los casos**: TC-1225 (el vínculo y la ✕, con el bloque (F) del Doppler), TC-1226 («Borrar» y el
renglón tocable), TC-1227 (el menú y el plegable), TC-1228 (el botón único, la ficha anónima y el
modal), TC-1229 (el limpiador). Adaptados con su lápida: **TC-1206** (B2/B4) y **TC-886** (los tres
(b) del menú y su (e)).
