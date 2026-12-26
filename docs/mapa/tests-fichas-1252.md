# Fichas de los casos TC-1252 a TC-1256 — lote 51 (2026-12-25)

La aorta en el informe. Los cinco casos corren contra `scripts/test_clinico.mjs` y **caen contra
`0b390d4` por condición medida y no por su guarda**: los dueños nuevos se consultan por `typeof` y
lo que se mide es el **texto del papel**.

| Caso | Condiciones rojas contra la base |
|---|---|
| `TC-1252` | 5 de 8 |
| `TC-1253` | 10 de 12 |
| `TC-1254` | 4 de 7 |
| `TC-1255` | 4 de 7 |
| `TC-1256` | 7 de 11 |

---

## TC-1252 — la aorta normal se afirma en UNA frase y SIN listar los diámetros

Escenas: hombre mayor, mujer mayor, hombre joven y mujer joven con los tres segmentos clásicos
normales, más una con los **cinco** segmentos medidos y normales.

- **(A0) DENOMINADOR** — con los tres cargados hay **tres** segmentos medidos y los tres en grado
  `normal`. Sin esta condición el caso mediría sobre una aorta vacía, que no dice nada por otro
  motivo.
- **(A1)** conciso y estándar dicen exactamente `Aorta de calibre normal.`
- **(A2)** el narrativo lo dice en prosa, también en una frase: `La aorta es de calibre normal.`
- **(A3)** ningún estilo lista un diámetro de los segmentos normales.
- **(A4)** las otras tres combinaciones de edad y sexo dan la **misma** frase única.
- **(A5)** con los cinco segmentos medidos sigue siendo una frase y ningún diámetro.
- **(A6)** la aorta normal **no** va al EN SUMA.
- **(A7)** y el **cuadro «Aorta torácica» del PDF conserva los cinco diámetros**, que es la promesa
  que sostiene a (A3): el número no se pierde del papel.

## TC-1253 — con un segmento dilatado se nombra SOLO ese, y los bordes exactos

Los **cinco** segmentos, uno por uno, más los **seis cortes** por su borde exacto, justo debajo y
justo encima.

- **(B1)** senos: `Raíz de aorta dilatada (porción sinusal de 43 mm).`
- **(B2)** y los dos segmentos normales de esa escena **no se listan**, ni con su valor ni con
  «calibre normal».
- **(B3)** unión sinotubular: sujeto propio, y sigue diciendo «por encima del límite superior de lo
  normal».
- **(B4)** aorta ascendente: sujeto propio, y **no** dice «Raíz de aorta».
- **(B5)** cayado: concordancia **masculina**. **(B6)** descendente: femenina.
- **(B7)** el EN SUMA nombra sólo el dilatado con su valor; **(B7b)** y **no** nombra los normales.
- **(B8)** bordes de la raíz: 39 normal y **40 dilatada** en el varón; 35 normal y **36 dilatada**
  en la mujer (operador con el valor incluido).
- **(B9)** bordes de la unión sinotubular: **38 y 33 exactos son NORMALES** (operador estricto).
- **(B10)** bordes de la ascendente: **40 y 36 exactos son NORMALES**.
- **(B11)** bordes del cayado y de la descendente: **40 y 35 exactos son NORMALES**.

## TC-1254 — con varios dilatados se nombran todos

- **(C0) DENOMINADOR** — la escena de dos deja **dos** dilatados y **uno** normal.
- **(C1)** los dos salen, cada uno en su oración. **(C2)** el normal no se nombra.
- **(C3)** el narrativo los encadena con **punto y coma** y arranca en mayúscula.
- **(C4)** el narrativo **ya no recomienda conducta**: «amerita control evolutivo» salió del papel.
- **(C5)** con tres dilatados salen los tres. **(C5b)** el cayado narrativo lleva artículo y
  adjetivo **masculinos** y la descendente los femeninos.
- **(C6)** el EN SUMA sigue llevando una línea por segmento dilatado.

## TC-1255 — el índice de dimensión aórtica se nombra sólo cuando votó

Superficie corporal de **1,369 m²** (45 kg, 150 cm): con 31 mm el índice es 22,6 —cruza— y con
30 mm es 21,9 —no—. Los dos quedan muy por debajo de 36 mm, así que el único votante posible es
el índice.

- **(D0) DENOMINADOR** — la superficie corporal es 1,369 m².
- **(D1)** el papel lo nombra dentro del paréntesis, con un decimal. **(D2)** la pantalla publica el
  **mismo** número. **(D3)** el narrativo lo nombra con la conjunción en vez de la coma.
- **(D4) CONTROL** — con el índice por debajo de 22 no vota nadie y sale la frase de normalidad.
- **(D5) CONTROL** — con el **diámetro** ya por encima del corte, el índice **no se nombra**: decir
  «por índice» afirmaría que el diámetro no alcanzaba.
- **(D6)** el EN SUMA conserva su propia redacción del índice, sin tocarse.

## TC-1256 — lo que no se puede afirmar no se nombra

- **(E0) DENOMINADOR** — la escena sin sexo deja la raíz en grado `sinsexo` y el 5,2 en `fuera`.
- **(E1)** sin sexo y en la franja, el informe **no** nombra la aorta en estándar ni en narrativo, y
  el 38 mm no aparece por ningún lado del cuerpo.
- **(E2)** y **tampoco** afirma «Aorta de calibre normal» sobre el segmento que sí está clasificado.
- **(E3)** pero la **pantalla** sí lo dice: la pastilla conserva su motivo.
- **(E4)** con un valor fuera de rango plausible, lo mismo. **(E5)** sin ningún diámetro, silencio.
- **(E6) CONTROL** — la misma escena sin sexo, por **debajo** de la franja, sí publica normalidad.
- **(E7) CONTROL** — y por **encima** sí publica la dilatación con su valor. Sin estos dos,
  «no se nombra» pasaría también con el corte roto.
- **(E8)** **cero** frases por la negativa en las cuatro escenas, en el cuerpo y en el EN SUMA.
- **(E9)** el fenotipo aortopático de la bicúspide **sobrevive** cuando la aorta no se nombra, y
  **(E10)** va **pegado** a su frase cuando la hay.

---

## El barrido de mutaciones

`scripts/_mut_l51.py` — **33 mutaciones dirigidas, 33 MUERTAS**, en un worktree y nunca sobre el
árbol vivo; el md5 quedó idéntico antes y después. **Seis de las 33 no revierten nada: aplican el
arreglo DE MÁS** —entre ellas la que deja afirmar normalidad con un segmento sin clasificar, que es
la grave—. Las **cuatro últimas** mueven un **corte** que esta tanda no toca, y están para que el
caso avise si alguien lo mueve.

⚠️ **CUATRO SOBREVIVIERON EN LA PRIMERA PASADA Y TRES ERAN HUECOS DE MIS CASOS**: el artículo
masculino del cayado sólo se ve en **narrativo** y ninguna escena narrativa lo tenía dilatado; el
fenotipo pegado a la frase sólo se ve cuando **hay** frase de aorta; y el EN SUMA emitiendo por
todos los medidos no lo cazaba un `indexOf` que sólo mira que las líneas esperadas **estén**. Se
cerraron con (C5b), (E10) y (B7b).
⚠️ **Y LA CUARTA ERA UNA MUTACIÓN INERTE**: sacarle la guarda `m.porIda` a `_aoPapelIda` no cambia
nada, porque `aoSegsMedidos` ya pone `ida` en **null** cuando el índice no votó. **Una mutación que
no muta se lee igual que «no hay cobertura».** La versión que quedó **calcula** el índice de más.
