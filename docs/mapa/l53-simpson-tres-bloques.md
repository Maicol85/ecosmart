# Lote 53 — la tabla de Simpson en TRES bloques y la miniatura como la flecha

Mapa de la tanda del **2026-12-26**. Sello **`v20261226-0607`**, md5 **`919ed1d4`**.
Línea base **`0161a2f`** (lote 52, md5 `a1a8e2c7`).

> Se abre a demanda. **No guarda números de línea**: la línea cambia en cada edición, el nombre de
> la función no.

---

## 1. El censo, que es lo primero que la orden pedía

**Quién dibuja la tabla de Simpson del visor.** Cuatro dueños, en cadena:

| dueño | qué hace |
|---|---|
| `_simpFilasVivas()` | las filas de la **sesión**: un par completo por ventana, más la fila **Biplano** cuando están las dos. Es lo que consume `_simpResumen()` → lo que se persiste en `simpson_manual`. |
| `_simpFilasTabla()` | las vivas; **sin sesión**, lo que quedó guardado con el estudio. |
| `_simpFilasParciales()` | la **diástole sola** (`_simpVfdParcial`). |
| `_simpTablaHTML(soloPfx)` | el marcado del panel. `_simpTablaCanvas()` arma la **imagen** que va a la biblioteca. |

**Quién decide cuándo el círculo puede ponerse en verde.** `_simpCircEstado(m, grupo)` →
`_simpCircHTML` → el oyente delegado `[data-simp-circ]` → `medSimpCircTocar(clave, pintado, grupo)`
→ el escritor único **`_simpEscribirFEVI(fevi, opts)`**. Los cuatro estados son los mismos de todo
el visor: `igual` (verde), `cargar` (rojo, el toque carga), `difiere` (rojo, el toque pregunta) y
`vacio` (rojo, no escribe).

**Qué campo de la app recibe cada dato.** `_SIMP_CIRC_CAMPOS`:
`vdfvi` ← VFD · `vsfvi` ← VFS · `fevi` ← FEVI, más `fevi_met` con el método.
El **volumen de eyección** no tiene campo propio: el informe lo deriva.

**Qué hace hoy el informe con un dato solo.** Medido con `generarInforme()`:
sólo VFD → **nada**; sólo VFS → **nada**; VFD y VFS sin FEVI → **nada** (los espejos de sólo
lectura `vauto-vol-lat` y `vauto-vsfvi` publican el volumen latido y el aviso «requiere FEVI», y no
viajan con el estudio ni tocan el papel); sólo FEVI → «Función sistólica levemente reducida,
FEVI 45% por Simpson biplano.». **Así que el informe no se rompe ni inventa nada con un dato
solo**, que es la condición que la orden ponía para habilitar el verde del VFS suelto.

### Los tres hallazgos del censo que matizan el pedido

1. **«La lógica actual de qué valor va a la app» NO es automática.** La orden dice «conservá
   exactamente la lógica actual (biplano si están las dos ventanas; el de la ventana única si hay
   una)». Medido: hoy **el médico elige tocando el círculo de la fila** —A4C, A2C o Biplano—, y la
   app no elige por él. Por eso la tabla quedó en **bloques de filas** y no en tres filas
   colapsadas: colapsarlas obligaría a elegir una ventana por el médico, que es lo contrario de
   «conservá exactamente la lógica actual».
2. **El `VEyec mL/m²` salió de la pantalla.** La orden fija dos columnas para el bloque de la FEVI
   y la segunda es el por ciento. Ningún campo de la app consumía el indexado del volumen de
   eyección. Declarado en `docs/PENDIENTES.md` → **L53-a**.
3. **«Sístole confirmada sin diástole» ES alcanzable y hasta hoy no producía NADA.** Se llega
   tocando el paso «2 Sístole» de la barra; `_simpMonoDeS` exige las dos fases y `_simpVfdParcial`
   exige `P.d && !P.s`. Por eso hizo falta **`_simpVfsParcial`**.

---

## 2. El defecto, medido antes de tocar nada

A **1440** y a **1200 px**, con peso y talla cargados y una ventana medida:

| | base `0161a2f` | lote 53 |
|---|---|---|
| ancho de la tabla | **397 px** | **356 px** |
| ancho del panel | 378 px | 378 px |
| desborde | **+19 px** | **−22 px** |
| borde derecho del círculo | **23 px FUERA** del panel | **45 px DENTRO** |
| cabeceras | nueve, envueltas en dos renglones (36 px de alto) | tres bloques de dos columnas |

A **≤1024 px** el panel pasa a ancho completo y la tabla entraba también antes: el defecto es del
visor en pantalla grande, que es donde el médico lo vio.

---

## 3. Los tres bloques

`_SIMP_BLOQUES` es el dueño del reparto, y se declara **junto a `_SIMP_CIRC_CAMPOS`**, antes de
todo uso, para no caer en zona muerta:

```
{ k:'vfd',  tit:'Diástole', c1:'VFD mL',   c2:'VFD mL/m²' }
{ k:'vfs',  tit:'Sístole',  c1:'VFS mL',   c2:'VFS mL/m²' }
{ k:'fevi', tit:'FEVI',     c1:'VEyec mL', c2:'FEVI %'    }
```

`_simpBloquesFilas(soloPfx)` es el **armador único**: toma las filas de `_simpFilasTabla`, les
agrega los parciales **de su bloque** —la diástole sólo al bloque `vfd`, la sístole sólo al `vfs`—
y devuelve `[{ b, filas }]`. `_simpTablaHTML` emite **cuatro columnas** con un sub-encabezado por
bloque en vez del `<thead>` de nueve, y `_simpTablaCanvas` dibuja los mismos tres bloques.

- **Cada fila sigue diciendo qué ventana aporta** (`A4C`, `A2C`, `Biplano`, `A4C · parcial`), que
  es lo que la orden pedía, y sin ensanchar la tabla: el rótulo es la primera columna.
- La **segunda columna de un bloque de volumen se APAGA** —rótulo y celda vacíos— cuando no hay
  superficie corporal. La del bloque de la FEVI es el por ciento y no depende de la BSA.
- Un bloque sin filas publica **«Falta confirmar la diástole.» / «Falta confirmar la sístole.» /
  «Falta una de las dos fases.»**, en vez de quedar mudo.
- La **fila vacía con guiones** del lote 52 se conserva por bloque, y sigue siendo **sólo la de la
  tabla integrada del medio** (`L52-e`).

---

## 4. Un círculo por dato

`_simpCircEstado(m, grupo)` se acotó por dato:

```
const _CS = grupo ? _SIMP_CIRC_CAMPOS.filter(c => c.k === grupo) : _SIMP_CIRC_CAMPOS;
if (!_CS.length) return null;
```

y el botón lleva un atributo nuevo, **`data-simp-grp`**, que el oyente delegado pasa como tercer
argumento a `medSimpCircTocar`. Lo mismo `_simpCircHTML`, `_simpCircNota` y `_simpPisarTernaOK`:
el globo, la nota y la pregunta de pisado **nombran sólo el dato** del círculo que se tocó.

**La regla vieja —«un parcial no integra; el círculo verde sólo con el par completo»— se retiró de
su dueño único**, que era la guarda de `_simpEscribirFEVI` sobre la FEVI. Hoy:

| círculo | se puede poner en verde | escribe |
|---|---|---|
| Diástole | con la **diástole** confirmada, aunque falte la sístole | `vdfvi` |
| Sístole | con la **sístole** confirmada, aunque falte la diástole | `vsfvi` |
| FEVI | **sólo con las dos** | `fevi` + `fevi_met` |

⚠️ **EL ESCRITOR TIENE UNA SOLA REGLA, Y ESO LO PIDIÓ EL BARRIDO.** La primera versión decidía qué
escribir en **dos** lugares: los tres círculos le pasaban sólo su propio valor **y** el escritor
miraba `opts.campos`. Con eso, la mutación que le saca la guarda de `campos` **sobrevivía**: era
código defensivo sin camino vivo. Hoy los tres círculos le pasan **la terna entera** y
`opts.campos` —`['fevi','vfd','vfs']` por omisión— es lo **único** que decide; `_haceFevi` gobierna
además el método y el mensaje de error. Dos reglas que pueden quedar en desacuerdo son peores que
una.

⚠️ **UN VERDE SACA SÓLO SU DATO.** El segundo toque sobre un círculo verde borra **los campos de
`_CS`**, o sea el suyo, y no la terna.

---

## 5. El punto 2: la miniatura, igual que la flecha

**El mismo dueño único del lote 52**, sin lógica duplicada: la marca de paso viaja en el objeto de
navegación (`{ paso: true }`) y la lee la puerta única `_cineAbrir`
(`const _pasoDeLista = !!(nav && nav.paso)`): con paso **suelta la herramienta**
(`_medSoltarHerr()`), sin paso **apaga** (`medToggle()`).

Lo que cambió son los **emisores** de la tira:

- `medFijaClic` → `medFijaAbrirIdx(idx, true)`
- `cineStripRender`: `cineAbrirGuardado(f.id, { paso: true })`, los dos `_cineAbrir(..., 'bib',
  { paso: true })`, `medFijaAbrirGuardada(f.id, true)` y `medImagenAbrir(f.idx, true)`
- `medFijaAbrirGuardada(id, paso)` **reenvía** el paso: `_cineAbrir([l], 'bib', paso ? { paso: true
  } : undefined)`

**Con «Medir» apagado, tocar una miniatura abre como siempre** y **no prende nada**: el paso sólo
*conserva*. Medido como control negativo, idéntico a la base.

⚠️ **ESTO REDUCE `L52-c`**, que declaraba que abrir otro archivo desde la tira seguía apagando la
medición. La decisión del 2026-10-01 («el visor abre en modo mínimo, SIEMPRE») sigue valiendo para
una **apertura**; la tira pasa a ser un **paso**.

---

## 6. Lo que NO cambió

- **El formato de lo que se guarda con el estudio.** `_simpResumen()` sigue saliendo de
  `_simpFilasVivas()`, o sea de **pares completos**: un parcial **no se guarda** ni va al PDF.
- **Los contornos que quedan dibujados**: es la tanda 2 y va aparte.
- **«Empezar de nuevo» y «Limpiar»**, y el **único** «Guardar en biblioteca» del lote 52.
- **La imagen de la biblioteca no lleva círculos** —filtra `f.parcial`— y publica las columnas
  indexadas más la línea «Indexado por la superficie corporal del estudio: X m².». Canvas de
  **640×318** (antes 640×208).
- Los textos «en la app: VFD … · FEVI …» y «Indexado por la superficie corporal del estudio: … m²».

---

## 7. Un defecto PREEXISTENTE que el A/B confirmó (`L53-b`)

Tras `medSimpsonRehacer('s')`, `_simpFilasTabla()` cae a la tabla guardada en `simpson_manual`, así
que la misma ventana aparece **dos veces** en el bloque —la fila guardada y la parcial, con el mismo
número— y los bloques de sístole y FEVI muestran los valores **guardados** de una sístole que el
médico acaba de deshacer. **Medido idéntico en la base `0161a2f`: no es una regresión de este
lote.** Queda declarado.

---

## 8. Las trampas que esta tanda pagó

1. **La calibración de la sonda mal formada.** Usé `_medCalib = { mmPx: 0.5 }`; el dueño real es
   `_medAreaValidar` → `v.esc.mmPorPx`. Con la clave mala los diámetros salían 0 y `_simpMonoDeS`
   devolvía `null`: un par «completo» **sin fila**, que se lee igual que «el dueño no publica».
2. **Acentos graves en MIS comentarios dentro del cuerpo de un caso**, cuatro veces. El cuerpo es un
   template literal. **`check_backticks.py` no los cazó**; sólo `node --check`.
3. **Nodos desprendidos.** `_medCircRefrescar()` repinta el panel después de cada escritura, así que
   un botón capturado en un snapshot **ya no está en el documento** y su `click()` no llega a nadie
   —síntoma: el campo queda vacío y la condición roja—. Se vuelve a buscar el botón en cada vuelta.
4. **Un denominador falso por el ancho.** El panel mide 692 px en la batería y 378 a 1440: medir
   «entra» contra el ancho que el caso encuentra no prueba lo que el médico vio. Se clona la tabla
   en una caja de **500 px** fuera de pantalla, que es el ancho útil que la orden declara.
5. **Contar dígitos en la celda del rótulo.** «A4C» trae un `4`, así que «la tabla publica un
   número» pasaba sobre una tabla de puros guiones. Se saltea la primera celda y se exige
   `parseFloat > 0`.
6. **Un verde no pregunta: SACA.** En la escena de TC-1119 la FEVI del informe coincide, así que su
   círculo nace **verde** y tocarlo borra. Se tocan sólo los que están en rojo.
7. **`medSimpsonSegundaVista()` exige el par de la ranura 0 COMPLETO**: con sólo la diástole
   devuelve sin hacer nada y el segundo trazo **pisa la misma ranura**. Para declarar una segunda
   ventana con un par parcial se usa `medSimpsonElegirVista('a2c')`.
8. **Una mutación que no muta se lee igual que «no hay cobertura».** Dos del primer barrido eran
   **inertes**: sacarle la guarda `P.d` a `_simpVfsParcial` no cambia nada *en la escena del
   parcial* (ahí `P.d` ya es falso) y el ternario `P.d ? P.d.diamCm : P.s.diamCm` nunca toma la otra
   rama con la guarda puesta. La primera se retargeteó a **TC-1261** —con el par completo el daño es
   una fila y un **cuarto círculo** de más— y la segunda se reemplazó por una que muta el **nombre**
   del dato que el parcial publica.
