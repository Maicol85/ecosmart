# Fichas de los casos TC-1246 a TC-1251 — lote 50 (2026-12-25)

> **Archivo propio y no una sección de los otros dos**, por la razón de siempre, medida antes de
> escribir: `tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2 KB**, los
> dos en el techo o por encima. El puntero vive en la tabla de `CLAUDE.md`, que es donde se busca.

Los cinco miden **el papel** y no la pantalla: el cuerpo del informe (`#informe_texto`), el EN SUMA
(`#en_suma`) y, en TC-1246, los **textos del PDF** por su generador real con el constructor de
jsPDF envuelto —no se baja ningún archivo—. Los **badges** y las **claves** son el control
negativo: si alguno se movió, lo que cambió no fue una frase sino un veredicto.

**Todos usan datos FICTICIOS** y cierran con `__t.limpiar()`.

---

## TC-1246 — en ritmo sinusal el informe no dice que no puede

**Qué fija.** Que las **nueve** frases por la negativa salieron del cuerpo, del EN SUMA y del PDF
en las **tres** guías, y que lo que el algoritmo **sí** afirma queda entero.

| Condición | Qué mide |
|---|---|
| (A0) | DENOMINADOR: las cinco escenas del ASE 2025 cayeron en `incompleto`, `insuf`, `noEstimable`, `normalSinGrado` e `indetComb` |
| (A1) | ninguna deja una frase de la familia negativa en el cuerpo ni en el EN SUMA |
| (A2) | con la presión normal establecida queda **sólo** «Presión de llenado del VI normal.» — el ejemplo que dio el médico |
| (A3) | sin nada que afirmar, `texto` **y** `textoSuma` quedan vacíos en los tres estados |
| (A4) | el indeterminado conserva la presión elevada, la E/A y el estado del e′, y pierde la cola del grado y la conducta |
| (B1) | DENOMINADOR: el PDF se armó y publica la afirmación que queda |
| (B2) | el PDF no lleva **ninguna** de las nueve frases |
| (C1) | **CONTROL**: el grado II y la función normal salen palabra por palabra como antes del lote |
| (C2) | **CONTROL**: los **siete** badges de pantalla no se tocaron |
| (D0) | DENOMINADOR: la BSE cayó en `normal_sin_eprima` y en `indeterminado`, y la ASE 2016 en `insuf` |
| (D1) | la BSE informa la presión normal entera y ya no dice «No se valoró la relajación» |
| (D2) | la BSE indeterminada conserva su categoría y pierde la conducta de la cola |
| (D3) | la ASE 2016 sin datos (rama **8B**) no pide datos |
| (D4) | **CONTROL**: «Función diastólica indeterminada.» **se queda**, por las **dos** ramas de esa guía (8A y 8B) |
| (D5) | la rama de la **Figura 8A** sin ninguna variable medida tampoco pide datos |
| (D6) | «presión elevada **sin** la E/A» queda sola, sin «Completar cociente E/A para determinar grado» |

⚠️ **(D5) y (D6) NACIERON DE DOS MUTACIONES QUE SOBREVIVIERON**, no de la lectura. La ASE/EACVI
2016 tiene **dos** ramas de «datos insuficientes» —la de la 8B, sin FEVI cargada, y la de la 8A,
que era la que pedía datos— y la escena de (D3) **no entra en la 8A** porque no carga la FEVI:
lo cazó **M12**. Y el estado `altaSinEa` era la séptima rama del ASE 2025 y ninguna escena la
pisaba: lo cazó **M24**.

**Cae contra la línea base por SIETE condiciones** medidas: (A1), (A2), (A3), (A4), (B2), (D1) y
(D2).

---

## TC-1247 — el punto 3a: la frase exacta, y nada más

**Qué fija.** Con FA marcada y **ningún** dato diastólico, el informe dice **exactamente**
«Patrón de llenado diastólico monofásico.» en las **tres** guías.

| Condición | Qué mide |
|---|---|
| (A1) | DENOMINADOR: las tres corrieron por el camino de FA de su propia guía (`ritmo: 'fa'`, y las claves `noConcluye` y `sinRegla`) |
| (A2) | las tres publican la frase **exacta**, con tilde y con punto final |
| (A3) | «nada más»: el cuerpo lleva **esa sola** oración de función diastólica |
| (A4) | no sale «Llenado monofásico» a secas ni la errata «monofónico» |
| (A5) | el EN SUMA no gana ningún renglón |
| (A6) | ninguna frase por la negativa, con el respaldo ya retirado |
| (A7) | **CONTROL**: el badge de pantalla no se tocó y sigue nombrando el estado del algoritmo |
| (A8) | **CONTROL**: en **ritmo sinusal** el patrón monofásico **no** se escribe |

**Cae contra la línea base por DOS condiciones**: (A2) y (A3), las dos con `texto` en `""`.

---

## TC-1248 — los puntos 3b y 3d: lo que la guía afirma, y nada más

| Condición | Qué mide |
|---|---|
| (A1) | DENOMINADOR: las tres escenas cayeron en `elevada`, `normal` e `indeterminada` |
| (A2) | con presión elevada, el patrón primero y la afirmación que el papel ya publicaba, en su propia oración |
| (A3) | con presión **normal** el papel ahora **sí** la informa — antes del lote no escribía nada |
| (A4) | con el veredicto indeterminado no se agrega nada: queda el patrón solo |
| (A5) | el EN SUMA **no cambia** en FA: una línea sólo con presión elevada, y con su «(con FA)» |
| (A6) | las tres oraciones llegan al **cuerpo**, que es lo que se firma |
| (A7) | **CONTROL**: los tres badges no se movieron |
| (A8) | en FA el informe **nunca** publica un GRADO: ninguna de las tres guías gradúa en FA |

**Cae contra la línea base por TRES condiciones**: (A2), (A3) y (A4).

---

## TC-1249 — el punto 3c: la ASE/EACVI 2016, que no tiene algoritmo

**Seis escenas**, una por parámetro evaluable y su control negativo.

| Condición | Qué mide |
|---|---|
| (A1) | DENOMINADOR: las seis corrieron por la ASE/EACVI 2016 en FA (`sinRegla`) |
| (A2) | con la velocidad de IT por encima de 2,8 m/s el papel dice «con parámetros sugestivos de presión de llenado elevada» (Key Point 1, folio 295) |
| (A3) | con el TRIV en 65 ms o menos, lo mismo |
| (A4) | con el E/e′ en 11 o más, lo mismo — la guía escribe el corte **sin sitio** |
| (A5) | **CONTROL**: con los mismos parámetros **negativos** no se afirma nada y queda el patrón solo |
| (A6) | **nunca** se afirma presión de llenado **normal** por esta guía: la sección E no da ninguna regla para eso |
| (A7) | tampoco un veredicto de presión elevada a secas: esta guía no combina sus parámetros |
| (A8) | el EN SUMA no lleva ninguna línea por esta guía |

**Cae contra la línea base por CINCO condiciones**: (A2) a (A5) y (A7).

---

## TC-1250 — el respaldo retirado y el dueño único

| Condición | Qué mide |
|---|---|
| (A1) | DENOMINADOR: la FEVI quedó cargada y el algoritmo salió sin veredicto |
| (A2) | el cuerpo no lleva «Función diastólica no valorada por datos insuficientes.» |
| (A3) | DENOMINADOR: y el informe **sí** se generó — la FEVI de la misma oración está en el cuerpo |
| (A4) | DENOMINADOR: la **BSE sin variables de presión** deja el texto en `null`, que es lo que caía en el respaldo |
| (A5) | y con la FEVI cargada el cuerpo **no** publica el respaldo retirado |
| (B1) | `_diastFAFrase` existe y es el dueño, con el patrón en una sola constante |
| (B2) | el dueño arma las **cuatro** salidas desde la misma base, así que los cinco desenlaces no pueden divergir |
| (C1) | **CONTROL**: con el algoritmo concluyendo, la línea sigue saliendo entera |

⚠️ **(A4) Y (A5) SE REESCRIBIERON DOS VECES, Y LA SEGUNDA LO MIDIÓ DE VERDAD.** La primera versión
usaba la ASE/EACVI 2016 sin datos, creyendo que ahí el `texto` venía en `null`; medido contra la
línea base, esa rama tenía **su propia frase** («Completar los parámetros…»), así que el respaldo
**no se disparaba** y el control pasaba sobre un árbol que no lo tenía retirado. La **única** rama
de ritmo sinusal que lo alcanzaba es `_bseSinDatos` de la BSE 2024, que deja `texto` en `null`
**a propósito**. Con esa escena, la base da `respaldo=true`.

**Cae contra la línea base por TRES condiciones**: (A1), (A5) y (B1) —más (B2), que ahí tira
`ERROR window._diastFAFrase is not a function`—.

---

## TC-1251 — la fila del PPT publica lo que el papel afirma (L50-d)

Cae contra `9badc65` por **ocho condiciones medidas** —(A3), (A4), (A5), (A6), (C1), (C2), (D2) y
(E2)— y por una guarda, (A1). **El valor de la fila se mide en los dos árboles**: sin
`_pptDiastFila` el caso replica lo que el emisor viejo publicaba —el badge sin el nombre de la
guía, con la raya larga contando como vacío— en vez de devolver «no existe», que es lo único que
hace que cada condición caiga por el **valor** y no por la guarda.

| bloque | qué mide |
|---|---|
| (A1) | denominador: existe el dueño `_pptDiastFila` |
| (A2) | denominador: la escena es la de «No estimable» **y el badge de pantalla lo sigue diciendo** |
| (A3) | la fila queda **vacía** → la diapositiva no la dibuja (es el renglón que el médico pidió sacar) |
| (A4) (A5) (A6) | lo mismo con «Incompleto», con los dos «Datos insuficientes» de la ASE y con el de la BSE |
| (B1) (B2) (B3) | **controles**: el grado, «Indeterminado» y la presión normal sin grado siguen saliendo |
| (C1) (C2) | en FA los dos badges de «no se pudo» publican el **patrón monofásico**, con el badge intacto |
| (C3) (C4) | **controles**: la presión elevada y la indeterminada de FA siguen publicando su badge |
| (D1) | la **pantalla** sigue diciendo «Presión normal, relajación no valorada — BSE 2024», palabra por palabra |
| (D2) | y la fila publica sólo «Presión normal» |
| (E1) | denominador: el mazo se generó y **la tabla se dibujó** —pide una fila vecina de la tabla— |
| (E2) | **en la diapositiva de verdad** no aparece «No estimable» y el **rótulo de la fila tampoco** |
| (E3) | **control** en la diapositiva de verdad: con un grado, el rótulo y «DD Grado II» sí están |

El bloque (E) usa la costura de **TC-269**: el armador real `_pptDesdeFormulario` con
`_pptxDescargarSaneado` interceptado, y una espera de hasta 8 s por el bundle de PptxGenJS, que
viene por CDN. Si no baja, **(E0) lo dice y no se finge**.

⚠️ **DOS TRAMPAS PAGADAS EN ESTE CASO, LAS DOS DEL DENOMINADOR.** El lector de TC-269 recorre
`o.text` y una **tabla** de PptxGenJS guarda sus celdas en `arrTabRows`, así que la tabla entera
era invisible; y «aparece la palabra Doppler» lo cumple **la portada**, que se llama
«Ecocardiograma Doppler Color». Juntas daban verde sobre una diapositiva vacía. Y una tercera, de
sintaxis: un **apóstrofe escapado** (`e\' septal`) dentro del cuerpo —que es un template literal—
cierra la cadena del rótulo de la condición y tira `SyntaxError`.

### El barrido de L50-d: 11 mutaciones dirigidas, 11 MUERTAS

Revertir el cableado del emisor, sacar la compuerta de ritmo sinusal, ignorar `pptTxt`, sacárselo a
`sinRegla` o a `noConcluye`, no copiarlo en `diastFAPintar` o en la BSE, publicar el rótulo entero
de la BSE, y **tres que aplican el arreglo de más**: vaciar la fila siempre, escribir el patrón a
mano en vez de usar la constante, y sacarle al **badge** su mitad negativa —que es cambiar la
pantalla—. Las once matan **TC-1251**, con el md5 del árbol vivo idéntico antes y después.
⚠️ **Tres anclas dieron x0 en la primera pasada** por un acento que mi texto no tenía («patron»
contra «patrón»): un ancla que no empareja se lee igual que una mutación que sobrevive.

---

## El barrido de mutaciones: 26 dirigidas, 26 MUERTAS

En un **worktree** y nunca sobre el árbol vivo, cuyo md5 quedó **idéntico** antes y después
(`b2928f0f`, antes del sello). **Siete de las 26 no revierten nada: aplican el arreglo DE MÁS** —la
ASE 2016 diciendo «sugestivos» siempre (M15), afirmando presión normal sin regla (M17), el
indeterminado de la FA afirmando normal (M19), la presión normal de la FA agregándole un renglón al
EN SUMA (M21), y el borrado de «Función diastólica indeterminada.» (M25)—.

⚠️ **CUATRO SOBREVIVIERON EN LA PRIMERA PASADA Y NINGUNA DE LAS CUATRO ERA UN AGUJERO DEL CÓDIGO.**
Dos eran huecos de los casos (**M12** y **M24**, que dieron (D5) y (D6) de TC-1246), **M25** tenía
el ancla mal escrita, y **M08** era una **mutación inerte**: insertaba sus dos asignaciones
*encima* del `R.texto = ''` de la rama, que las volvía a pisar cuatro líneas más abajo. Una
mutación que no muta se lee igual que «no hay cobertura».
