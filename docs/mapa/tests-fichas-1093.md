# Fichas de los casos TC-1093 a TC-1096 — lote 16 (2026-11-29)

Los cuatro **caen 0/4 contra `259dac1`** con el **mismo** archivo de casos y sólo el `index.html`
distinto: tres por su **denominador declarado** —las funciones dueñas no existen en ese árbol— y
TC-1096 por **sus condiciones**. **Ninguno por excepción**, verificado leyendo el motivo de cada
rojo uno por uno.

---

## TC-1093 — TAREA 1: «Medir» pregunta y arma contra la vista DEL CAJÓN

**Qué fija.** Que la pregunta «¿falta calibrar?» y el armado de la herramienta se resuelvan los
dos contra la vista que tiene el cajón, y no contra la activa por omisión.

**El fixture.** Un 2D medible (los dos ejes en cm) para la vista A y un **Doppler espectral cuya
escala de velocidad el archivo NO declara** —`ux` en segundos y `uy` **sin unidad**— para la B.

⚠️ **Con `uy` en CM sería un MODO M** y ahí `_medVelBloqueadaM` bloquea la herramienta Velocidad a
propósito, así que el fixture no reproduciría el caso del médico.

⚠️ **La escena de dos vistas DECLARA la herramienta de la A** (`medHerramienta('dist')`). Sin esa
línea la A hereda la de la escena anterior —las dos vistas viven en la misma página— y entonces
las **dos** son dueñas posibles del cajón: el desempate cae en la activa y el caso mide otra
escena.

**Los bloques.**
- **(A)** una sola vista calibrada a mano: sin cartel, destino `ao.vmax` y herramienta `vel`.
  Su **denominador** exige que sin calibrar el dueño diga que falta.
- **(B)** dos vistas: el ambiente dice que falta (es la A, un 2D) y la B dice que no; el dueño
  resuelve **B**; «Medir» no saca cartel y arma en la **B**. Con su denominador doble: que haya
  dos vistas con grupos distintos y que el cajón viva en `b-cine-der-slot`.
- **(C)** CONTROL: la B **sin** calibrar → el cartel **sí** sale, con «Calibrar ahora», sin armar
  destino, y el aviso de arriba sale en `b-cine-cal-nota` y **no** en `cine-cal-nota`.
- **(D)** CONTROL: sin el eje del tiempo, la fila de VTI saca el cartel **del tiempo** y **sin**
  botón.

---

## TC-1094 — TAREA 2 / D2: al reproducir se esconden las marcas

**Qué fija.** Que con el video en marcha no se dibuje una marca sobre un cuadro que no es el suyo,
que la **calibración** se quede visible, que al pausar vuelvan las del cuadro, que **ningún dato
medido se pierda** y que con dos vistas cada una decida por su propio temporizador.

**Cómo mide.** Interceptando `fillText` del canvas de medición y quedándose con los **rótulos**:
es lo que deja ver *qué* marca se dibujó, y no sólo cuánta tinta hay. Más el conteo de píxeles con
alfa, para la mitad de «la calibración sigue visible».

**Su denominador.** Que quieto se dibujen **las dos** —`50.0 mm` de calibración y `37.5 mm` de
medición— y que el cineloop **de verdad pase de cuadro** (`cuadro !== 0` con el temporizador
puesto). Sin eso, «no se dibuja» lo cumpliría un canvas vacío.

**El bloque (D)** monta la segunda vista con el mismo cableado real que `vistaBAbrir`, sin su
selector: ese selector pide un estudio **guardado** y el caso no lo tiene (P11-f).

---

## TC-1095 — TAREA 2 / D3: un área se dibuja sólo en su cuadro

**Qué fija.** Que la diástole del área del VD no se vea en la sístole, que al volver se dé vuelta,
y que **las dos áreas sigan guardadas con su FAC**.

⚠️ **EL ÁREA SE TRAZA POR SU CAMINO REAL** —`_medTrazo` + `_medAreaUp`—, que es el mismo que usa el
resto del suite. Empujarla con `_medAreas.push` saltea justo la línea que guarda el cuadro, así
que el caso pasaría sobre un árbol que no lo guarda: esta tanda lo pagó en su propia sonda.

**Su denominador.** Que el área quede trazada **con su `loop` y su `cuadro`**, y que al cambiar de
cuadro las dos del VD **sobrevivan** (que es la conducta de MEDIR-5 A8, y el control positivo de
que mover el cuadro no borra todo).

**(B1) es el CONTROL NEGATIVO**: una marca **sin** cuadro —de antes del lote o restaurada— se
sigue dibujando. La regla falla hacia **mostrar**, y sin esta condición una mutación que la
invirtiera pasaría en verde.

---

## TC-1096 — TAREA 3: las siete filas nuevas

**Qué fija.** Dieciséis entradas en el catálogo, cada una con su globo y su fuente; **cada fila
aparece con su condición y NO sin ella**; el cajón con sus 7 filas, 2 tablas, 4 columnas, 7
globos, el pie palabra por palabra y **cero controles y cero ids** adentro; y «Nuevo estudio»
dejándolo inexistente.

**Los once pares del bloque (B).** Siete `probar` —cada uno exige que la fila **no** estuviera
antes y que después haya **exactamente una** y sea la suya— y cuatro `noProbar`, que son los
controles negativos: IP **leve**, motilidad **normal**, AI con volumen indexado **normal** y AD
con área **normal** dan **cero** filas.

**(A6)** barre los cuatro textos de las dieciséis filas contra veintiséis formas prohibidas
—nombres de guía y de autor, folios, tablas, clases, niveles y conducta— y exige **cero**.

**(C6)** mide el censo de controles con id del documento **antes y después** de abrir el cajón y
exige que sea el mismo: es lo que prueba que es un panel de lectura.

**(C7)** abre el cuerpo de cada globo nuevo y exige que cite su fuente y que **no** lleve folio.
