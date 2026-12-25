# Mapa — el informe de función diastólica SIN frases por la negativa (lote 50)

> **Archivo nuevo por PARTICIÓN (2026-12-25, lote 50).** Esta sección se escribió dentro de
> `docs/mapa/diastolica.md`, que estaba medido en **31,4 KB** antes de empezar, y lo dejó en
> **35,9 KB** — o sea **cruzado** el techo de 35 KB, por tercera vez en la historia de este mapa.
> Se sacó entera y el mapa de origen volvió a **≈32 KB** con un puntero de seis líneas. Es la
> primera vez que la partición se hace **en la misma tanda que cruzó**, sin dejarlo para la
> siguiente.

---

## El informe NO DICE QUE NO PUEDE — lote 50 (2026-12-25)

**Regla fija del médico:** si los datos cargados permiten informar algo, se informa; **si no
alcanzan, el informe no dice que no se puede**. El badge del cuadro gris y la ventana 🧭 **no se
tocaron**: ahí sigue el estado completo del protocolo, que es donde corresponde explicarlo.

### Las nueve frases que salieron del papel, y el dueño de cada una

| Guía · estado | Qué decía | Qué dice hoy |
|---|---|---|
| ASE 2025 · `incompleto` | «Función diastólica no clasificable con los datos cargados (falta e' septal o lateral).» | nada |
| ASE 2025 · `insuf` | «Datos insuficientes para clasificar presión de llenado. Completar E/e', Vol AI y/o TR.» | nada |
| ASE 2025 · `noEstimable` | cuerpo «No se puede estimar…; completar los parámetros del segundo paso…» · EN SUMA «Presión de llenado del VI no estimable…» | nada en las dos |
| ASE 2025 · `normalSinGrado` | «Presión de llenado del VI normal. **No se puede graduar la disfunción diastólica con los datos disponibles.**» | «Presión de llenado del VI normal.» |
| ASE 2025 · `altaSinEa` | «Presión de llenado elevada. **Completar cociente E/A para determinar grado.**» | «Presión de llenado elevada.» |
| ASE 2025 · `indetComb` | «…y e' conservada**: la combinación no cumple criterios de grado I, II ni III. Grado indeterminado — correlacionar con clínica.**» | «…y e' conservada.» |
| BSE 2024 · `normal_sin_eprima` | «Presión de llenado del VI normal (…). **No se valoró la relajación: falta la edad.**» | «Presión de llenado del VI normal (…).» |
| BSE 2024 · `indeterminado` | «…entre los parámetros (…)**; considerar el strain de la AI u otros parámetros.**» | «…entre los parámetros (…).» |
| ASE/EACVI 2016 · `insuf` (Figura 8A) | «Completar los parámetros de función diastólica para clasificar.» | nada |

⚠️ **Y EL RESPALDO DE `generarInforme` SE RETIRÓ ENTERO**: «Función diastólica no valorada por
datos insuficientes.», que se escribía con la FEVI cargada y sin veredicto. Medido: la **única**
rama de ritmo sinusal que lo alcanzaba era `_bseSinDatos` de la BSE 2024, que deja `texto` en
`null` a propósito — las demás tenían su propia frase. Con el respaldo fuera, `faSinFrase` **dejó
de ser lo que sostenía la decisión de la FA del 2026-10-12**: la propiedad se conserva, pero ya no
decide nada ahí.

### Lo que NO se sacó, y por qué

**«Función diastólica indeterminada.» y «Presión de llenado del VI indeterminada…» se quedan.** No
son «no se pudo calcular»: son el desenlace que las guías **imprimen**. La ASE/EACVI 2016 lo lista
textual en su **Tabla 5 del folio 295** como «**f. Indeterminate**», entre las conclusiones de
ejemplo que la guía propone para un informe, y la BSE 2024 le da su propia casilla en la Figura 17
de la pág. 36. Lo fija **TC-1246 (D4)** por las dos ramas de esa guía, y la mutación **M25** es
borrarlo.

⚠️ **Y LOS BADGES DE PANTALLA TAMPOCO**: «Incompleto», «Datos insuficientes», «No estimable»,
«Indeterminado», «Presión de llenado normal». Son el veredicto del protocolo, no una frase del
informe. **Pero el PPT los publica** (`_pptSinGuia(_pptSpan('dd-interp'))`), así que esa superficie
sí lleva «No estimable» y «Datos insuficientes» — queda declarado en **L50-d**, porque sacarlo es
cambiar la pantalla y eso el médico no lo pidió.

### Los estudios YA GUARDADOS no se migran

Un estudio guardado conserva su `campos.informe_texto` **textual**, así que reabrir uno viejo sigue
mostrando la frase que la app escribió ese día. Es la regla fija de la casa («No migrar estudios
guardados») y queda declarado en **L50-e**.

### Las superficies, enumeradas una por una

El dueño de la lógica es **el evaluador de cada guía** (`texto` y `textoSuma` de `_diastResult`) y
el emisor es **uno solo**, el bloque de función diastólica de `generarInforme`, que escribe
`#informe_texto` y `#en_suma`. De ahí salen **todas** las demás: el **texto copiable** (`_cwP` /
`_cwEscHtml`), el **PDF** (`generarPDFReal`), la **vista previa de cuadros** y los **Documentos**
leen esas dos áreas y no vuelven a derivar la frase. Medido en Chrome: antes del lote, las seis
escenas con frase negativa la tenían en el cuerpo **y en el PDF** —y una, en el EN SUMA—; después,
cero en las cinco superficies. La sonda es `scripts/_probe_l50.mjs`, que corre contra los dos
árboles.

---

## Los OCHO casos viejos que afirmaban la conducta vieja, y qué dice cada uno hoy

La pasada completa los destapó: los ocho fallaban **aislados** y estaban **verdes contra la línea
base**, o sea que eran rojos de este lote. **Los ocho se adaptaron, y la adaptación se verificó por
los dos lados**: verdes en el vivo y **rojos contra la base**.

| Caso | Qué afirmaba | Qué afirma hoy |
|---|---|---|
| **TC-27** | que el informe dijera «Función diastólica no clasificable con los datos cargados (falta e' septal o lateral).» | que **no** diga ninguna de las dos frases viejas, con la FEVI del mismo párrafo como denominador |
| **TC-453** | `EST_A` con su cola «No se puede graduar…» y `EST_B` entero, más «se conserva la frase de datos insuficientes» y «nombrando la combinación» | `EST_A` sólo con la afirmación, `EST_B` **vacío** con su badge de denominador, y el indeterminado con su afirmación entera y el veredicto en el badge |
| **TC-454** | que en FA la ASE 2016 **no escribiera ninguna frase**, y que con presión normal e indeterminada tampoco | el patrón monofásico con los «parámetros sugestivos», la presión normal informada, y el indeterminado con el patrón solo |
| **TC-458** | que la frase única de la FA fuera «Disfunción diastólica con presión de llenado elevada (con FA).» | la frase del dueño único, **la misma para las tres guías**, con el patrón adelante |
| **TC-519** | (I2)/(I3): que la frase dijera «no clasificable» y que ésa bajara al informe firmado | que el papel **no** pida un campo **ni** diga que no se puede |
| **TC-925** | «CONTROL: los indeterminados conservan su frase» —«Datos insuficientes» o «no clasificable»— | que el papel no escriba nada y la **clave** siga siendo `incompleto` |
| **TC-948** | las seis frases, con `altaSinEa` y `normalSinGrado` **con su cola** | las dos sin la cola, más una condición nueva: que **ninguna de las seis** hable por la negativa |
| **TC-950** | que el PDF de presión normal **dijera** «No se puede graduar» | que **no** lo diga — y el denominador pasó de la palabra «diastólica» a la **afirmación** |

⚠️ **TC-950 ES EL QUE MÁS ENSEÑA**: su denominador era «la palabra «diastólica» está en los dos
PDF», y la escena de presión normal **dejó de llevarla**, porque su línea es ahora «Presión de
llenado del VI normal.». **Un denominador apoyado en una palabra de la frase se rompe cuando la
frase cambia.**

⚠️ **Y `TC-1233` NO ES DE ESTE LOTE**: pasa **aislado** y es colateral de lote, como `TC-1013` en el
lote 47.
