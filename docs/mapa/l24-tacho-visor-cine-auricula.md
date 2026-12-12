# Mapa — LOTE 24 (2026-12-05)

El tacho que elimina y la ✕ que saca del PDF, un solo botón «Visor abierto», el aviso del cine que
llegó con un cuadro, y el eje más corto del volumen biplano de la aurícula.

Sello **`v20261205-2328`** · md5 **`d751bfc1`** · **202.579** líneas. Línea base **`8dc59fc`**.
Por nombre de función y de clase, **no por número de línea**: la línea cambia en cada edición.

---

## 1 · Los dos controles de la celda de la biblioteca

| qué | dónde |
|---|---|
| el **tacho** que elimina | `imgRender`, clase **`.img-bib-del`**, `title="Eliminar"`, `onclick="imgBorrarBib(event,i)"` |
| la **pastilla** «✓ PDF» / «＋ PDF» | `imgRender`, clase **`.img-bib-pdf`**, marca `data-img-pdf` |
| la **✕ chica y gris** que sólo saca del PDF | `imgPdfRender`, clase **`.img-pdf-x`**, marca `data-pdf-quitar` |
| la geometría y el área táctil | las tres clases, en el CSS, junto a `.vci-nv-lbl` |
| el predicado «¿sale en el PDF?» | `_imgEnPdf` (no se tocó) |
| la pregunta previa | `imgBorrarBib` → `borrConfirmar` (no se tocó) |

**Las dos causas del defecto**, medidas con `scripts/_probe_l24_t1.mjs`:

1. el **piso táctil global** `button, [role="button"], .btn, …, [onclick] { min-height:44px;
   min-width:44px }` **no tiene media query** y le gana a `width:22px` → la ✕ medía **44×44**;
2. la **barra del selector de calidad** (`_imgSelectorCalidad`, `left:0;right:0;bottom:0` con
   `flex-wrap:wrap`) envuelve en una celda angosta y medía **92 px de alto desde y=11** sobre una
   celda de **104** → tapaba la ✕ entera, y ganaba por **orden de pintado** porque viene después
   en el DOM y la ✕ no llevaba `z-index`.

**Lo que lo cierra:** `min-height:0; min-width:0` en las tres clases —(0,1,0) contra (0,0,1), el
mecanismo de `.pac-id-mk`— más `z-index:3` en el tacho, por encima de la pastilla (2) y de la
barra (auto).

⚠️ **EL ÁREA TÁCTIL ESTÁ EN `pointer:coarse` Y ES ASIMÉTRICA**, por dos razones a la vez: la celda
es `overflow:hidden`, así que una extensión hacia **arriba** se recorta —medido 44×40—; y a 90 px
de celda las dos áreas de 44 no caben con aire en el medio, así que la de la pastilla se **corta**
en x=44 y la del tacho arranca en x=46. **Medido: cero solape.**

⚠️ **LA GRILLA DECLARA `minmax(128px,1fr)`**, así que 90 y 120 px **no son anchos que la aplicación
alcance**: midió 130 px a 1190, 141 a 1440 y 148 a 1000. Los tres anchos de la orden se miden
forzando `grid-template-columns`, y eso se declara.

**El caso: TC-1134.** Textos tocados: los dos renglones de ayuda de la pestaña Imágenes, el cartel
de `imgBorrarBib`, el `title` de los tres controles, el mensaje de la grilla vacía del PDF, los dos
globos que nombraban «＋ AL PDF» o la ✕ roja, y el aviso de `_imgAvisoMedir`.

---

## 2 · «Visor abierto»: cuál de los dos se ve, y cómo se descarta

| qué | dónde |
|---|---|
| **el dueño único** de «cuál se ve» | **`_cineRenglonALaVista()`**, consultado por `cineVolverSync` y por nadie más |
| el botón del renglón | `cineVolverSync`, dentro de `#img-visor-slot` — **va primero**, y el orden es parte del arreglo |
| el botón flotante | `cineVolverSync`, `#cine-volver-fijo` — se crea sólo si `n && !renglon` |
| las dos ✕ | `#cine-desc-fijo` y `.cine-desc-reng`, marca **`data-cine-desc`**, `aria-label="Cerrar visor"` |
| la puerta del descarte | **`cineDescartarPedir()`** → `borrConfirmar` → `cineDescartar` |
| el re-sincronizado al desplazar | oyente de `scroll` y `resize`, rebotado a **140 ms**, con salida temprana sin sesión oculta |

**Lo que «Cerrar» hace y hacía:** `cineCerrar` → `cineOcultar`, o sea **esconde y conserva**. El
único descarte era `cineDescartar`, alcanzable sólo por «Nuevo estudio», por cambiar de estudio y
por cerrar sesión. **Desde este lote hay una ✕.**

⚠️ **LA ✕ ES HERMANA Y NO HIJA DEL BOTÓN**: un `<button>` dentro de otro es marcado inválido y el
navegador lo reparenta, con lo que `#cine-volver-fijo` dejaría de ser un `BUTTON` —TC-1109 (B2) lo
exige—. Su posición se **deriva** de la caja del botón.

⚠️ **EL PREDICADO DEL DESCARTE ES `_medHayDibujo()`** en las dos vistas, o sea «hay algo medido» y
no «medido y sin cargar al informe»: lo segundo lo sabe `_medCircEstado` campo por campo. Falla
hacia **preguntar**. Ver `docs/PENDIENTES.md` → **L24-f**.

**El caso: TC-1135.** TC-1109 adaptado, con (B4) y (D2).

---

## 3 · El cine que llegó con un solo cuadro

| qué | dónde |
|---|---|
| la regla | **`clnkCineUnCuadro(fila)`** — `tipo === 'video'` **y** `cuadros === 1`, estrictos, detrás de `clnkEs15()` |
| el texto | **`CLNK_CINE_1CUADRO`**, dueño único |
| el cartel | **`clnkCine1Cartel(volver)`** — mismo lugar y estilo que `clnkCineCartel`, **sin** botón de convertir |
| en la celda | `_clnkPrevPintar`, marca **`data-clnk-cine-1cuadro`**, **sin `continue`** |
| al abrir | `clnkPrevAbrir`, **después** de `clnkCineNoVa` (que exige `cuadros > 1`: no se pisan) |
| la escena del falso | `scripts/_conector_falso.mjs` → **`cineUnCuadro`**, con sus dos controles negativos |

**Qué distingue y qué no** — ver `docs/PENDIENTES.md` → **L24-c**:

| señal | ¿sirve? |
|---|---|
| `cuadros` | no sola: una fija normal también trae 1 |
| `tipo` | **sí**, si vale `'video'` |
| `se_puede_reproducir` | no: un cine de un cuadro llega `true` |
| `d.sop` (clase SOP) | sí, **pero sólo después de bajar el archivo** |

**El caso: TC-1136.**

---

## 4 · El eje largo del volumen biplano de la AURÍCULA

| qué | dónde |
|---|---|
| el cálculo | **`_aivVolBi`** → `_simpVolumenML(a, b, Math.min(La, Lb))` |
| el del **ventrículo**, que es la regla CONTRARIA | **`_simpCalcular`** → `Math.max(c1.Lcm, c2.Lcm)` — **no se toca** |
| el monoplanar | `_aivVolMono` — un solo eje, no se toca |
| las bandas | `AI_VOL_BANDAS` y `aiVolClasificar` — **no se movieron** (34, 41 y 48 ml/m²) |
| la nota del globo | `_AIV_NOTAS`, la última entrada, **sin folio** |
| la fuente | `docs/fuentes/FUENTES.md` → «El lote 24» |

**Lo que mueve, medido:** el biplano baja un **5,61 %** (cociente de ejes **0,943925**), y **todo
indexado que con el eje largo cayera entre 34,00 y 36,02 ml/m² pasa de «levemente dilatada» a «de
dimensiones normales»**.

**Los casos: TC-1105** (C1 mide la **conducta**, no el texto fuente) y **TC-1101** (C5 y C5b).

---

## ⚠️ PUNTERO · LO QUE EL LOTE 37 (A2) CAMBIÓ DE ESTE CARTELITO

La ✕ del renglón y la del flotante **ya no preguntan**: llaman a `cineDescartar` directo, porque
`cineDescartarPedir` **se retiró**. Su cartel decía «lo que no cargaste al informe se pierde» y
desde el lote 37 (A3) cerrar el visor **no pierde un solo valor**, así que preguntaba por una
pérdida que ya no existe. Decisión 3 del médico (12/12).

Y sus dos `title` —que decían «Cerrar el visor y descartar lo medido»— pasan a decir la verdad:
«Cerrar el visor. Los valores medidos se conservan hasta que abras un estudio nuevo.»
El `aria-label` sigue siendo «Cerrar visor».

Lo demás de este mapa —el renglón que manda cuando está a la vista, el flotante cuando no, la
geometría derivada y el oyente de desplazamiento— **no se tocó**.

Todo el detalle en `docs/mapa/l37-visor-cierre-valores.md` § 2 y § 3.6.
Cobertura: **TC-1135**, con sus bloques (D), (E) y (F) reescritos.
