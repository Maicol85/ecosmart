# La AORTA en el papel — el dueño único de la frase (lote 51, 2026-12-25)

Armado sobre el cierre del lote 51 (sello `v20261225-2112`). **No lleva números de línea a
propósito**: la línea cambia en cada edición, el nombre de la función no.

---

## 1 · Qué cambió, en una línea

El informe pasó de **afirmar el calibre y debajo listar todos los diámetros** a: con todo dentro
de lo normal, **una frase y ningún diámetro**; con algún segmento dilatado, **sólo el dilatado con
su valor**.

| Escena | Antes (estilo estándar) | Hoy |
|---|---|---|
| Tres segmentos normales | `Aorta torácica de calibre normal (Raíz aórtica 34 mm, Unión sinotubular 30 mm, Aorta ascendente 32 mm).` | `Aorta de calibre normal.` |
| Senos 43, resto normal | `Aorta torácica: Raíz aórtica 43 mm (dilatada). Unión sinotubular 30 mm, Aorta ascendente 32 mm de calibre normal.` | `Raíz de aorta dilatada (porción sinusal de 43 mm).` |
| Senos 43 y ascendente 45 | `Aorta torácica: Raíz aórtica 43 mm (dilatada); Aorta ascendente 45 mm (por encima del límite superior de lo normal). Unión sinotubular 30 mm de calibre normal.` | `Raíz de aorta dilatada (porción sinusal de 43 mm). Aorta ascendente por encima del límite superior de lo normal (45 mm).` |
| Raíz 38 **sin sexo** | `Aorta torácica: Raíz aórtica 38 mm. Unión sinotubular 30 mm de calibre normal.` | *(el informe no nombra la aorta)* |
| Raíz 5,2 (tipeo) | `Aorta torácica: Raíz aórtica 5.2 mm — valor fuera de rango plausible, verificar la medición. …` | *(el informe no nombra la aorta)* |
| Sin ningún diámetro | *(silencio)* | *(silencio — no cambió)* |

---

## 2 · El dueño

**`aoPapel()`** devuelve `{ dil, txt, nar }` o `null`, y es el único que redacta. Lo consume el
bloque 12 de `generarInforme`, que ya no escribe una sola palabra: `estiloPick(txt, txt, nar)`.

- `null` → **no hay un solo segmento medido**.
- `{ dil: [], txt: null, nar: null }` → hay mediciones pero **ninguna que se pueda afirmar** (algún
  segmento fuera de la ventana de plausibilidad o la raíz sin sexo en la franja de 36 a 40 mm).
- `{ dil: [], txt: AO_PAPEL_NORMAL, … }` → **todos los medidos clasificados y normales**.
- `{ dil: [...], txt, nar }` → **uno o más dilatados**; `txt` es una oración por segmento y `nar`
  los encadena con punto y coma.

Las piezas, cada una con un solo dueño:

| Pieza | Dueño | Qué decide |
|---|---|---|
| El sujeto y la parte de cada segmento | `AO_PAPEL_SEG` | «Raíz de aorta» + «porción sinusal»; «Unión sinotubular»; «Aorta ascendente»; «Cayado aórtico»; «Aorta torácica descendente» |
| La frase de normalidad | `AO_PAPEL_NORMAL` / `AO_PAPEL_NORMAL_NAR` | «Aorta de calibre normal.» · «La aorta es de calibre normal.» |
| El adjetivo | `aoSegDicho` (AORTA-2) | «dilatada» / «dilatado» / «por encima del límite superior de lo normal» |
| La oración de un segmento | `aoSegFrase` · `aoSegFraseNar` | sujeto + adjetivo + paréntesis con el valor |
| El índice en el paréntesis | `_aoPapelIda` · `_aoPapelIdaNar` | sólo cuando el índice **dio el voto** (`aoSegPorIda`) |
| Si está dilatado | `aoSegDil` / `aoSegGrado` | **no se tocó**: los cortes son los de siempre |

⚠️ **`aoPapel` no compara un solo número contra nada.** Quién está dilatado lo sigue decidiendo
`aoSegDil`, con los cortes de la ESC 2024 por sexo y el índice de dimensión aórtica de la raíz.

---

## 3 · El sujeto es el segmento — decisión del médico (25/12/2026)

La orden daba tres ejemplos con el mismo prefijo: «Raíz de aorta dilatada (porción sinusal de XX
mm)», «… (unión sinotubular de XX mm)», «… (aorta ascendente tubular de XX mm)». Ese prefijo,
aplicado a la **ascendente**, al **cayado** y a la **descendente**, afirma que el segmento dilatado
es la **raíz**, y no lo es: la **Figura 5 de la ESC 2024** dibuja la raíz como anillo + senos de
Valsalva + unión sinotubular, y la **ascendente arranca por encima** de la unión. Consultado, el
médico eligió **sujeto propio por segmento**, con su redacción literal para la porción sinusal.

⚠️ **La unión sinotubular y la aorta ascendente NO dicen «dilatada».** La orden las escribía así;
manda la fuente y la decisión vigente de **AORTA-2** (30/10/2026): la Figura 5 publica **límites
superiores de lo normal**, no un umbral de dilatación. Declarado en `docs/PENDIENTES.md` →
**L51-e**.

---

## 4 · Lo que NO se puede afirmar no se nombra — decisión del médico (25/12/2026)

Son dos casos y los dos se callan: el valor **fuera** de la ventana de plausibilidad y la raíz **sin
sexo** entre 36 y 40 mm, donde el mismo número es normal en el varón y dilatado en la mujer.
Y en los dos, **«Aorta de calibre normal» tampoco sale**: declarar normal el resto sería afirmar
normalidad con un dato sin clasificar al lado.

⚠️ **EL NÚMERO NO SE PIERDE DEL PAPEL, y está medido**: con la raíz en 38 mm y sin sexo, el informe
no dice nada y el **cuadro «Aorta torácica» del PDF** imprime `SV: 38 mm`. La **pantalla** conserva
además su cápsula gris («No se puede clasificar sin el sexo») y el aviso naranja.

---

## 5 · Dos cosas que salieron y una que se salvó

- **La conducta salió del papel.** La rama narrativa cerraba con «, hallazgo que amerita control
  evolutivo del calibre aórtico», que es una recomendación de seguimiento en un informe firmado y
  choca con la regla fija «EL PAPEL DESCRIBE» del 31/10/2026. Se retira; el seguimiento vive en la
  pestaña Evidencia. Declarado en **L51-h**.
- **La lista de los segmentos normales salió**, que es la orden del lote.
- **El fenotipo aortopático de la bicúspide se salvó.** Vivía DENTRO de las cinco ramas viejas, así
  que con la aorta callada —sin medir, fuera de rango o sin sexo— el informe firmado no lo decía
  por ningún camino. Hoy va pegado a la frase de la aorta cuando la hay y **en oración propia**
  cuando no. Declarado en **L51-f**.

---

## 6 · Lo que este lote NO tocó

- **Ningún corte, umbral, nomograma ni banda.** Medido: en 42 escenas, el grado de cada segmento
  (`aoSegsMedidos`) es idéntico al del árbol base.
- **El EN SUMA**, por construcción: ya nombraba sólo los dilatados con su valor. Lee la **misma**
  lista `dil` que el cuerpo.
- **El cuadro «Aorta torácica» del PDF** (los cinco segmentos con su asterisco), la **fila «Seno de
  Valsalva» del PPT**, el grupo «🫀 Aorta / AI» del copiado de datos numéricos y las **seis
  columnas de aorta del Excel**.
- **La pestaña Referencias › Aorta**, su tabla de cirugía y las fichas `AOR-001` a `AOR-005`.
- La oración del **valor esperado de los senos de Valsalva** (PR5), que es un `inf.push` aparte y
  sigue publicando un diámetro al lado de su esperado. Declarado en **L51-d**.
- Los módulos de **aortopatía hereditaria** (Marfan) y de **coartación**, que tienen su propio
  párrafo.
- **Los estudios guardados no se migran**: conservan su `campos.informe_texto` textual (**L51-j**).

---

## 7 · La cobertura

`TC-1252` a `TC-1256`, con sus fichas en `docs/mapa/tests-fichas-1252.md`, cayendo contra
`0b390d4` por **5, 10, 5, 4 y 8** condiciones medidas.

**Adaptados DOCE** casos que afirmaban la conducta vieja, los doce verdes en el árbol vivo y rojos
contra la base: de la lectura, `TC-14`, `TC-15`, `TC-39`, `TC-40`, `TC-41`, `TC-494` y `TC-549`; y de
la **pasada completa de la batería**, `TC-504`, `TC-519`, `TC-521`, `TC-552` y `TC-555`, que fallaban
**también aislados**.

| caso | condición | qué afirmaba | dónde se mide hoy |
|---|---|---|---|
| `TC-504` | (H3) | la raíz aparece una sola vez, contando sólo «raíz aórtica» | cuenta **las dos grafías**, exige que la línea de la bicúspide no la nombre, y **(H3b)** carga el sexo para que la raíz sí se nombre y mide que sea una vez |
| `TC-519` | (J7)(J9) | el renglón arranca con «aorta tor» y dice «(dilatada)» | filtra por el sujeto y exige «Raíz de aorta dilatada (porción sinusal de 48 mm)», sin graduar |
| `TC-521` | (B4)(C2) | «33.2 mm (dilatada por índice, N mm/m²)» y «(dilatada)» | el renglón medido, con el índice a un decimal y el sujeto propio |
| `TC-521` | (B5)(C5) | el helper `infAo` filtraba `/Aorta tor/i` | el helper filtra **por el sujeto** |
| `TC-552` | (D0)(D2) | el informe dice «por índice» | dice «índice de dimensión aórtica», con el mismo 27,5 |
| `TC-555` | (A9b) | sin sexo el papel publica el diámetro pelado | el informe **no nombra** la unión sinotubular |

⚠️ **CUATRO DE LOS CINCO CAÍAN POR SU FILTRO DEL RENGLÓN, no por el cálculo**: `/Aorta tor/i`,
`«aorta tor»` y `/Aorta/` **con mayúscula** dejaron de emparejar cuando el renglón pasó a «Aorta de
calibre normal.» y «Raíz de aorta dilatada (…)» —con la aorta en **minúscula**—. `TC-521 (C5)` y
`TC-552 (D2)` lo imprimieron como «(sin linea)».

⚠️ **DOS TRAMPAS QUE ESTA TANDA PAGÓ Y QUE VALEN PARA CUALQUIER CASO QUE MIRE EL INFORME:**

1. **`estiloInforme` es un `let` de nivel de script y NO vive en `window`.** Asignarle
   `window.estiloInforme` crea otra propiedad y `estiloPick` sigue leyendo la léxica: los tres
   estilos salen **idénticos** —el estándar— y el caso pasa en verde sobre una sola redacción. El
   único dueño que la escribe es **`setEstiloInforme`**.
2. **El worktree de la base queda SUCIO después del barrido de mutaciones.** El barrido copia el
   archivo vivo al worktree para mutarlo, así que al terminar `git rev-parse HEAD` sigue diciendo el
   commit de la base y `index.html` tiene el md5 del **vivo**: los doce adaptados salieron **verdes
   «contra la base»**, que se lee igual que «el caso no mide el cambio». Se comprueba con
   `md5 -q index.html` contra `git show <commit>:index.html | md5 -q`, o se arregla con
   `git checkout -- index.html`. Restaurado —`1186b47b`, 210.505 líneas, sello `v20261225-1708`—,
   los doce dieron **rojo**.
3. **El filtro del renglón de la aorta no puede ser `/aorta/i`.** «Unión sinotubular por encima del
   límite superior de lo normal (38.1 mm).» y «Cayado aórtico dilatado (44 mm).» **no contienen la
   palabra «aorta»**, así que ese filtro devuelve la cadena vacía y una condición que compara contra
   `''` pasa en verde sobre un renglón que sí existe. Tampoco sirve `/a[oó]rtic/i`: eso se lleva
   puesta la línea «Válvula aórtica trivalva normal…». Se filtra **por el sujeto**.

---

## 8 · La guarda del punto solo, y por qué el aviso no va en el barrido de `AO_SEGS`

`aoSegFrase` devuelve `null` cuando el segmento **no tiene entrada en `AO_PAPEL_SEG`**. Sin guarda,
el `filter(Boolean)` lo saca y `join('. ') + '.'` deja la cadena **«.»**, que es **truthy**: el
informe firmado publicaría **un punto solo** como renglón. Hoy los cinco segmentos tienen entrada,
así que el estado **no es alcanzable** — el día que se agregue un sexto, sí.

- **La guarda**: antes del `return` de `aoPapel`, si ninguna frase sobrevive al `filter`, devuelve
  `{ dil, txt: null, nar: null }` — que es exactamente «no se puede afirmar», la misma salida que el
  valor fuera de rango y la raíz sin sexo.
- **El aviso**: un `console.warn` por cada clave de `AO_SEGS` que falte en el mapa, **justo después
  de la declaración del mapa**.

⚠️ **EL AVISO NO PUEDE IR EN EL BARRIDO DE `AO_SEGS`**, que es donde se escribió primero: ese
barrido corre ~450 líneas **antes** de que `AO_PAPEL_SEG` exista, y **`typeof` NO protege un `const`
en zona muerta** —tira `ReferenceError: Cannot access … before initialization` y se lleva el
`<script>` **completo**, así que la app arranca a medias—. `check_js_inline.py` lo da por bueno,
porque el archivo **parsea igual**: lo caza el primer caso que se corra.

⚠️ **Y LA GUARDA NO ES MATABLE POR UNA MUTACIÓN**, porque actúa sobre un estado inalcanzable: se
declara en **L51-k** en vez de darla por probada. Lo que sí está medido son las mutaciones **34** y
**35** —sacarle su entrada a la ascendente, y buscar el sujeto con una clave que no existe—, que
prueban que el mapa se consume **por segmento** y que una clave faltante no se inventa.
