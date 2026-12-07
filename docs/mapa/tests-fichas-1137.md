# Fichas de los casos TC-1137 a TC-1141 — lote 25 (2026-12-06)

Uno por tarea con código. Los cinco **caen 0/5 contra `6e23abc`** con el archivo de casos FINAL y
sólo el `index.html` distinto, **ninguno por excepción**.

---

## TC-1137 — las tablas de Simpson y del volumen de la AI viven en la columna de su vista

**Qué fija.** Con **UNA** vista a la vista, la tabla entera y sus cuatro botones están **EN** la
columna y **no hay** una fila suelta al lado; con **DOS**, la integrada queda al medio y cada
columna recibe la tabla de **SU** vista; y una vista con las **dos ventanas declaradas** muestra
las **DOS** filas y no la primera —que es el defecto 1c del reporte—.

**Denominador declarado.** Este árbol trae `_medResVistaUnica`; contra la base **no existe**, y el
caso lo dice en vez de caer por excepción.

**Doce condiciones.** (A1) la tabla está en la columna de su vista · (A2) con la clase que le saca
su franja centrada de 780 px · (A3) los cuatro botones viajaron con ella · (A4) **y no hay una
fila suelta al lado**, que sería el mismo número dos veces · (A5) entra sin desplazarse en
horizontal · (A6) ninguna celda recortada · (B1) **su columna muestra las DOS filas de esa vista,
no sólo la primera** · (B2) y la del biplano, que es del estudio · (C1) con la herramienta Área la
tabla de Simpson **no** se ve · (C2) al volver reaparece con sus filas intactas · (D1) el panel
dice que su tabla está **acá** · (D2) y **no** dice «más abajo», que sería falso.

⚠️ **(B1) es el único que ejercita la SEGUNDA puerta**, `medSimpsonSegundaVista()` —las dos
ventanas dentro de **una** vista—, que es por donde el defecto entraba. Por la primera puerta no se
reproduce.

---

## TC-1138 — la herramienta Área no muestra una tabla vacía de entrada

**Qué fija.** Cero filas y cero encabezado sin medir, los cuatro sub-botones de estructura
intactos, una fila por área medida con su círculo **ROJO**, el FAC solo con las dos áreas del VD y
**SIN** círculo, y al cambiar de herramienta las áreas se conservan sin mostrar filas de otra.

**Cae contra la base por CONDICIONES reales**, no por denominador: allá (A1) encuentra
`["Área de AI—medida","Área de AD—medida","Área VD telediastólica—medida","Área VD
telesistólica—medida"]`, que es el defecto.

**Doce condiciones.** (A1) sin medir nada no hay ni una fila · (A2) **y los CUATRO sub-botones
siguen ahí** · (A3) cero círculos de área sin medir · (B1) un área medida produce UNA fila · (B2)
con su círculo, que nace ROJO · (C1) con UNA sola área del VD la FAC no se dibuja · (C2) con las
dos sale sola · (C3) **y SIN círculo**: la app la calcula sola · (D1) con otra herramienta no se ve
ni una fila de área · (D2) y las áreas medidas se conservan · (D3) **tampoco se ven los volúmenes
del A4C**, que era lo reportado · (D4) al volver reaparecen las tres áreas y la FAC.

---

## TC-1139 — el tacho de cada fila del volumen de la AI, y el área del mismo trazo

**Qué fija.** Un tacho por ventana y **NINGUNO** en el biplano, cancelar no borra nada, aceptar
borra el contorno **Y** lo saca del informe dejando la otra ventana intacta, y el área del trazo de
la A4C sale del **MISMO** dueño del área sin escribir el campo sola.

**Denominador declarado.** Este árbol trae `medAivBorrarFila`; contra la base **no existe**.

**Doce condiciones.** (A1) el área del trazo sale del **único** dueño del área de este visor ·
(A2) y la que se aporta es la de la **A4C** · (A3) **el campo del informe sigue VACÍO**: el área no
se escribe sola · (A4) su fila aparece en la herramienta Área con el círculo ROJO · (B1) hay un
tacho por ventana medida · (B2) **y NINGUNO en la fila del biplano**: no hay un contorno suyo que
borrar · (B3) los botones de siempre no se tocaron · (C1) el tacho abre un cartel **PROPIO** y dice
que el volumen sale del informe · (C2) cancelar no borra el contorno ni el campo · (D1) aceptar
borra el contorno de esa ventana · (D2) **y lo saca del informe** · (D3) la otra ventana no se
toca.

⚠️ **Desarma el puente de diálogos del arnés** con `__t.propPuenteOff()`: ese puente envuelve
`preguntaProp` y lo rutea al `confirm` sustituido, así que con él armado el cartel propio **no se
dibuja** y (C1) mediría sobre nada. Y busca el cartel por su marca propia **`data-borr-conf`**, no
como «el primer `[role=dialog]` visible» —la lección de la tanda EQ—.

---

## TC-1140 — la PVC del visor se calcula con la VCI y no con un selector

**Qué fija.** Cero botones de 5/10/15 y `dopPVC` retirada, los valores son los de `pmadEstimar`
(**3 / 8 / 15** con el corte en **21 mm**), sin insumos **no hay PSAP**, con la VCI del visor la
marca **PROVISORIA**, el informe manda cuando lo tiene, y **la PSAP del visor es IGUAL a la del
informe**.

**Cae contra la base por SIETE condiciones reales**, y una de ellas es el defecto del pedido
textual: **`visor=50 informe=55`**.

**Once condiciones.** (A1) cero botones del selector de PVC · (A2) y `dopPVC` se retiró · (A3) **el
selector de colapso de la VCI QUEDA** · (B1) los **seis pares** de `pmadEstimar` dan 3 / 8 / 15 con
el corte en 21 mm · (C1) sin VCI en ningún lado **no hay PmAD y la PSAP no se publica** · (D1) con
la VCI del visor la estima con la función de la app · (D2) y la fila la marca PROVISORIA · (E1) con
la VCI en el formulario **manda el informe**, aunque el visor tenga otra · (E2) y la fila deja de
decir provisoria · (F1) la fila de la PmAD y la de la PSAP publican el **MISMO** número · (G1) **la
PSAP del visor es IGUAL a la del informe**.

⚠️ **Asegura el modo en vez de alternarlo.** `dopModo` es un **toggle**: llamarlo a secas sobre un
cajón que ya está en `'tri'` lo **apaga** y el selector que (A3) mide no se dibuja. El caso pasaba
1/1 solo y salía rojo detrás de TC-250 por esto.

---

## TC-1141 — a la app pasa el número que el visor MUESTRA

**Qué fija.** Ninguna fila de los dos cajones muestra distinto de lo que su círculo escribe, los
decimales salen de **un solo dueño** derivado de los armadores, tocar un círculo rojo deja el campo
con el número mostrado y el círculo **VERDE**, y **las OCHO filas de cero decimales** —siete
tiempos en ms y la velocidad de aliasing— escriben el **entero** que muestran.

**Denominador declarado.** Este árbol trae `_medDecDe`; contra la base **no existe**.

**Nueve condiciones.** (A1) ninguna fila muestra distinto de lo que su círculo escribe · (A2) **las
filas de CERO decimales son EXACTAMENTE las ocho declaradas** · (A2b) y el **TAP** está entre
ellas, que es el caso del médico · (B1) tocar el círculo deja el campo con el número **MOSTRADO** ·
(B2) y el círculo queda **VERDE** · (C1) el área declara **DOS** decimales · (C2) y el campo recibe
sus dos decimales, los mismos que la celda muestra · (C3) con el círculo VERDE · (D1) la onda E
declara **UN** decimal, no cero.

⚠️ **(A2) ESTABA MAL ESCRITA Y SE CORRIGIÓ EN LA MISMA TANDA.** Afirmaba «**ya no queda ninguna**
fila de cero decimales» y **pasaba en verde porque la escena no sembraba ni uno de esos ocho
campos**: medía sobre un denominador incompleto. Hoy la escena **siembra las ocho** y la condición
exige que sean **exactamente** las declaradas —ni una más, por si una fila pierde su decimal sin
que nadie se entere— con (A1) cubriendo que las ocho escriban el entero que muestran. Así puede
fallar por los dos lados.

**Los decimales medidos, 57 filas con valor**: **8** de cero, **42** de uno y **7** de dos.
**`nDifieren` = 0 de 16.**

⚠️ **Y (A2) SE CORRIGIÓ UNA SEGUNDA VEZ, por un rojo que destapó la SUITE COMPLETA.** La lista
declarada tenía los pares del **informe** —`ia_pht`, `thp`, `tvia`— y el censo guarda la clave del
**visor** —`ao.pht`, `mit.pht`, `pul.tap`—: **las mismas ocho filas nombradas de las dos formas**,
así que el caso salía rojo sobre un producto correcto. Hoy la lista es un **mapa**
`clave del visor -> par del informe` y la condición compara claves del visor **y además** exige que
cada una conserve **su** par, el **TAP** incluido: se rompe tanto si aparece una fila de cero
decimales que no estaba como si una de estas pierde su par. Está en `docs/PENDIENTES.md` →
**L25-i**.

---

## Los cuatro casos maduros que se adaptaron por consecuencia

Los destapó **la pasada completa** y no la lectura. **Ninguna condición se aflojó**; tres quedaron
más fuertes. El detalle y el motivo de cada uno, en `docs/PENDIENTES.md` → **L25-h**.

| caso | lo que afirmaba | hoy |
|---|---|---|
| **TC-753** (D2)(D3) | las tres últimas tandas de «Estado vigente» son **PANT-22/21/20** | los **lotes 25/24/23**, y **de más** que PANT-22 haya salido al archivo |
| **TC-891** (C) | la tabla del Área trae **las cuatro** áreas más el FAC | **tres** filas, y **de más** que no haya una fila sin medir |
| **TC-894** (A) ×4 | los dos paneles **al nivel del modal**, con tope de 780 px | en **su columna** con una vista, y el tope medido como **el mismo reparto en los dos** |
| **TC-897** (C2) | el volumen de la AI **en el medio** | en su columna, con `c2_mismaRanura` **sin tocar** |

⚠️ **TC-894 lleva CUATRO mudanzas** —MEDIR-4b, lote 17, lote 22 y este— y su invariante
`a_mismaRanura` **no se tocó en ninguna**: los dos paneles viven **juntos y con el mismo reparto**,
para que un resultado del **estudio** no quede colgado dentro de una vista.
