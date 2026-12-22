# Fichas de los casos TC-1232 a TC-1234 (lote 47, 2026-12-22)

Los tres son del botón «Documentos» del Informe. El mapa del lote está en
`docs/mapa/l47-documentos-fecha-descargar.md`; la arquitectura del módulo, en
`docs/mapa/pant30-documentos-protesis.md`.

⚠️ **Archivo propio y no un bloque en `tests-fichas.md`**, por la regla de siempre y medido antes
de escribirlo: `tests-fichas.md` está en **34,2 KB** y `tests-punteros-tandas.md` en **36,4 KB**,
los dos en el techo o por encima. Los punteros viven en la tabla de `CLAUDE.md`, que es donde se
busca.

---

## Lo que los tres comparten

- **Los tres CAEN contra el árbol anterior por una condición MEDIDA**, no por su guarda y no por
  una excepción. La guarda pide sólo piezas que ya existían: `docAbrir`, `docMaquetar`,
  `docDefActual`, `docDatosHoja`, `docBloquesHoja`, `docCerrar`, `docImprimir`,
  `docCerrarPreguntando` y `window.jspdf`.
  ⚠️ **Y LAS PRIMERAS VERSIONES DE TC-1232 Y TC-1234 CAÍAN POR EXCEPCIÓN**, con
  `ReferenceError: docSinPaciente is not defined` y `docNombreArchivo is not defined`: una llamada
  pelada a la función nueva tira antes de medir una sola condición, que se lee igual que «cae por su
  guarda». Hoy se consulta por `typeof` y lo que miden es el **papel**.
- **Los tres cierran la hoja en su `finally`.** `#doc-ov` lleva `role="dialog"`, así que una hoja
  abierta se la deja a los casos que siguen en su lote — es exactamente lo que **TC-955** pagó con
  el panel de Evidencia, que colgó TC-990 y reventó TC-991 pasando los dos aislados.
- **Los tres espían el CONSTRUCTOR de jsPDF antes de tocar un botón que baja el PDF.** Con
  `jsPDF.prototype.save` parcheado, la primera sonda contó **cero** llamadas con el papel armándose
  igual. Y es obligatorio: sin el espía, cada corrida de la batería baja tres PDF de verdad.
- **Los tres restauran `#nombre` y `#ci`** a lo que había antes de correr.

---

## TC-1232 — el consentimiento sin paciente sale como formulario en blanco

**Qué mide.** Con el informe **sin paciente**, que los tres consentimientos no publiquen ni una
fecha de hoy; con paciente, que todo salga exactamente como antes.

| Condición | Qué fija |
|---|---|
| (A0) | DENOMINADOR: la app se lee sin paciente y la fecha de hoy existe |
| (A1 ×3) | **cero** fechas de hoy en el papel. Eran **tres**: el `pacid` y las dos de la tabla de firmas |
| (A2 ×3) | cero fechas de hoy en la hoja de **pantalla** |
| (A3 ×3) | la frase de firma va con rayas y no con el día de hoy |
| (A4 ×3) | la línea del paciente queda con rayas **largas** para escribir a mano |
| (A5) | **CONTROL**: la **constancia** sin paciente sigue con sus **2** fechas de hoy y su única hoja |
| (A6) | la regla es **UNA** y es la del guardado: hay paciente si hay nombre **o** documento. Los cuatro casos: vacío, sólo nombre, sólo documento y blancos |
| (B0) | DENOMINADOR: ahora la app se lee con paciente |
| (B1 ×3) | con paciente vuelven las **tres** fechas y la frase con el día |
| (B2 ×3) | y **cero** rayas: con paciente el papel sale exactamente como antes |
| (B3 ×3) | la cantidad de **hojas** no cambia entre con y sin paciente |

⚠️ **(B3) ES LA CONDICIÓN QUE DE VERDAD IMPORTA.** El consentimiento de burbujas cerraba su última
hoja de texto con **5,3 mm** de aire (`P30-b`), así que una raya más larga que el dato podía
empujarlo a una hoja nueva.

⚠️ **(A5) ES EL CONTROL NEGATIVO del alcance:** si alguna vez la constancia saliera con rayas, lo
dice. Es lo que separa «la regla entra donde entra la fecha de firma» de «la regla entra en todos
los documentos».

⚠️ **UNA LÍNEA JUSTIFICADA ES UN `tw` Y NO TIENE `o.s`:** sus palabras viven en `o.ws`. Contando
sólo `o.s`, el papel sale **corto** —la frase de la constancia no aparece— y (A5) mediría 1 en vez
de 2.

**Contra la línea base:** cae por **(A1 ×3)**, **(A2 ×3)**, **(A3 ×3)**, **(A4 ×3)** y **(A6)** —13
condiciones—, con `pacid="Paciente: ____ · CI: ____"` y `veces=3`. Las de (B) pasan a los dos lados.

---

## TC-1233 — el clic en la zona oscura de al lado cierra el documento

**Qué mide.** Que el punto al costado de la hoja caiga en `.doc-hoja-wrap` —que es por lo que antes
no cerraba— y que al tocarlo la hoja cierre; con correcciones a mano, que pregunte.

| Condición | Qué fija |
|---|---|
| (A0) | DENOMINADOR: la hoja está abierta |
| (A1) | el punto de al lado cae en `.doc-hoja-wrap` y **no** en `#doc-ov` |
| (A2) | y al tocarlo la hoja **cierra** |
| (A3) | sin preguntar: no había nada sin entregar |
| (B0) | DENOMINADOR: la hoja quedó con una corrección a mano sin entregar |
| (B1) | con cambios sin guardar **pregunta** en vez de cerrar |
| (B2) | y el foco arranca en la respuesta **no** destructiva, «Seguir editando» |
| (B3) | «Seguir editando» deja la hoja abierta con su corrección puesta |
| (C1) | **CONTROL NEGATIVO**: el clic **sobre** la hoja no cierra ni pregunta |
| (D1) | **CONTROL**: `docCerrarPreguntando` sigue saliendo temprano en modo «modelo» (PANT-33 B2) |

⚠️ **(C1) ES LO QUE SEPARA «el fondo cierra» DE «cualquier clic cierra».** Sin esa condición, un
árbol que cerrara con el clic de adentro —con el médico escribiendo— daría verde.

⚠️ **SE PREGUNTA QUÉ HAY EN EL PUNTO ANTES DE TOCARLO.** Sin eso, un overlay encima —el de login es
el caso clásico, y la primera pasada de la sonda lo encontró— dejaría el clic cayendo en otra cosa y
el caso mediría sobre un denominador vacío.

**Contra la línea base:** cae por **(A2)** `hidden=false`, **(B1)** `pregunto=false hojaCerrada=false`
y **(B2)** `foco=doc-x`. (A1) pasa a los dos lados, y es el renglón que **explica** la causa.

---

## TC-1234 — el botón «Descargar», su nombre de archivo y el emisor único

**Qué mide.** Que haya un «Descargar» pegado a «Imprimir», que baje el mismo PDF con el título del
documento como nombre y sin un dato del paciente, y que no abra ninguna ventana de impresión.

| Condición | Qué fija |
|---|---|
| (A1) | hay un botón «Descargar» |
| (A2) | y va **junto** a «Imprimir», que es donde la orden lo pide |
| (A3) | el botón **no** es un control de formulario: no entra al censo de campos ni al Excel |
| (B1) | el nombre del archivo es el **título** del documento, uno distinto por documento |
| (B2) | y **ninguno** lleva el nombre ni el documento del paciente |
| (B3) | tocando el botón **real** se baja **un** pdf con ese nombre |
| (B4) | sin abrir ninguna ventana de impresión: `window.print` en **cero** |
| (B5) | y la hoja queda **entregada**, así que tocar afuera después cierra sin preguntar |
| (C1) | **CONTROL**: «Imprimir» conserva su nombre de siempre, `documento_<clave>_<fecha>.pdf` |
| (C2) | y los dos botones salen del **mismo** emisor: un solo `docPdfBajar` |

⚠️ **(B4) ES LA CONDICIÓN QUE CONTESTA LA PREGUNTA DEL PEDIDO** —«decime cuál de las dos hiciste»—:
`window.print` en cero es la medida de que el PDF se genera directo.

⚠️ **(B2) PIDE QUE EL NOMBRE EXISTA Y ADEMÁS QUE NO LLEVE NADA DEL PACIENTE.** Sin la primera mitad,
una cadena vacía pasaría la condición sin haber nombrado nada — que es justo lo que devuelve el
árbol anterior.

**Contra la línea base:** cae por **(A1)**, **(A2)**, **(A3)**, **(B1)**, **(B2)**, **(B3)** y
**(C2)** —siete condiciones—, con `{"constancia":"","cve":"","ete":"","burb":""}` y
`botones=🖼️ Guardar en Imágenes / Quitar de Imágenes / 🖨️ Imprimir / ✕`.

---

## El barrido de mutaciones: 17, todas muertas

`scripts/_mut_l47.py`, en un worktree y **nunca** sobre el árbol vivo, cuyo md5 se mide antes y
después y aborta si cambió. **Cuatro de las 17 no revierten nada: aplican el arreglo DE MÁS** —la
regla con paciente, la constancia perdiendo su fecha, cualquier clic contando como fondo, y abrir la
ventana de impresión además de bajar—, porque un control negativo que ninguna mutación puede romper
no prueba nada. Y una, **M15**, es una **fuga**: el nombre del archivo llevándose el nombre del
paciente.
