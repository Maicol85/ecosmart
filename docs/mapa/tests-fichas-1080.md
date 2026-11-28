# Fichas de TC-1080 a TC-1084 — lote BIB-1 (2026-11-28)

Los cinco cubren **una sola causa raíz** —el índice de la miniatura de la biblioteca— desde cinco
ángulos distintos, uno por síntoma reportado. El mapa está en
`docs/mapa/bib1-indice-miniaturas.md`.

**Los cinco caen `0/5` contra `0c59a41`** —el árbol con el defecto— con el **mismo** archivo de
casos y sólo el `index.html` distinto, **por condición y ninguno por excepción**.

---

## El sembrador que los cinco comparten

`__t.bibSembrar(uuid, lista)`, en el **preludio** de `scripts/test_clinico.mjs`. Vive ahí y no en
una función de ese archivo por la razón de siempre: el cuerpo de un caso es una **cadena que se
evalúa en el navegador**.

Tres decisiones medidas, y las tres son denominadores:

1. **Imágenes sintéticas** —un canvas con un número—: ningún dato de ningún paciente entra al
   repositorio.
2. **Los ids van alfabéticamente alternados.** `CeiboCine.listar` usa `index('uuid').getAll(uuid)`,
   que devuelve en orden de **clave primaria**, así que con ids alternados las fijas y los
   cineloops vuelven **intercalados** — que es la condición en la que el defecto aparece. Un orden
   agrupado lo escondería.
3. **Las imágenes son de 240 × 180 y los loops traen una región 2D medible.** `_strainAceptar`
   rechaza un eje largo de menos de **20 píxeles de imagen**, y sin **ninguna** región
   `_medAutoCalibrar` prende el modo calibrar y `_medAreaDown` sale sin trazar. Las dos cosas
   hacen que un caso mida «no se puede trazar» sobre un producto que sí traza.

---

## TC-1080 — cada miniatura de los cuatro tipos abre la suya

Seis fichas: dos fijas DICOM, tres cineloops y un documento.

| bloque | qué fija |
|---|---|
| (A1) | **denominador**: seis en disco y `listar` los devuelve **intercalados** |
| (A2) | **denominador**: la tira dibujó las seis tarjetas |
| (B1) | ninguna tarjeta comparte su `data-strip-i` con otra |
| (B2) | los seis índices son las seis posiciones de la lista completa, no 0,1,2 por grupo |
| (C1) | las seis miniaturas abren su propio archivo |
| (C2) | la DICOM abre su DICOM (una condición por cada una, para que el rojo diga **cuál** tipo se rompió) |
| (C3) | la del cineloop abre su cineloop **por la vía del disco** |
| (C4) | la del documento **se mira**, no abre el visor |
| (D1) | **control negativo**: con **sólo** cineloops las dos abren lo suyo también |

⚠️ **(D1) ES LA ESCENA EN LA QUE EL DEFECTO NO SE VEÍA**, y por eso vivió seis días: sin una fija
sin casilla, los dos grupos no existen a la vez y los índices coinciden por casualidad. La sonda
tiene que distinguirla en vez de decir que sí a todo.

Cae contra el defecto con `duplicados=3`, `indices=0,1,2,0,1,2` y `C1->F1`.

---

## TC-1081 — la ✕ y el 📄 operan sobre su propio archivo

**Es el síntoma más grave y no estaba reportado**, porque no tiene ninguna señal propia: la ✕
pedía borrar **otro** archivo del dispositivo.

| bloque | qué fija |
|---|---|
| (A1) | **denominador**: las cuatro tarjetas |
| (B1) | la ✕ de cada tarjeta pide borrar **su** archivo |
| (B2) | el 📄 manda **su** archivo al informe donde se ofrece |
| (B3) | **control**: el 📄 se ofrece en las dos fijas y en **ningún** cineloop |
| (C1) | **denominador**: el caso **no borró nada** — los cuatro siguen en disco |

⚠️ **SE INTERCEPTA LA FUNCIÓN QUE DECIDE, NO LA QUE ESCRIBE.** Un caso que de verdad borre deja al
siguiente de su lote con la biblioteca cambiada, y (C1) lo verifica en vez de prometerlo.

Cae con `XC1->XF1`.

---

## TC-1082 — el cineloop reproduce, y un registro de un cuadro no

| bloque | qué fija |
|---|---|
| (A1) | **denominador**: la tarjeta del cineloop está en la tira |
| (B1) | tocar su miniatura abre un cineloop **de sus 20 cuadros** |
| (B2) | **denominador**: el botón de reproducir está y se ve |
| (B3) | reproduce: el temporizador arranca y el contador avanza |
| (B4) | y pausa |
| (C1) | **control**: un registro de **un** cuadro abierto como cineloop dice `1 / 1` y **el contador no se mueve** aunque el temporizador arranque |

⚠️ **(C1) ES DE DONDE SALE «EL VIDEO NO REPRODUCE».** No es un reproductor roto: es un
reproductor sobre un archivo que no tiene nada que reproducir, y eso es lo que la miniatura
abría.

Cae con `contador=1 / 1`.

---

## TC-1083 — el contorno del strain se traza

| bloque | qué fija |
|---|---|
| (A1)(A2) | **denominadores**: la tarjeta está, y lo que se abre son sus **20 cuadros** |
| (B1) | **denominador**: la medición prendida y la herramienta en `strain` — no en `dist`, a la que cae con el módulo Deformación apagado |
| (B2) | **denominador**: la imagen declara su región medible, así que **no** entra al modo calibrar |
| (B3) | **denominador**: el canvas de trazos tiene caja |
| (C1) | el arrastre registra los puntos del contorno |
| (C2) | al soltar queda un trazado **pendiente**, o sea el paso 1 completo |
| (D1) | **control**: sobre regiones **espectrales** el contorno se dibuja y al soltar **no queda nada** |

⚠️ **EL TRAZO VA EN FORMA DE U Y PROPORCIONAL A LA CAJA**, recorriendo media elipse del anillo
lateral al septal pasando por el ápex: una diagonal corta sale «demasiado chica para medir un
ventrículo» y el rojo no sería del producto.

⚠️ **LOS OYENTES SON `onmousedown` / `onmousemove`**, o sea eventos de **mouse**. Con
`PointerEvent` no llegan, y la primera versión de la sonda midió cero puntos por eso.

Cae con `cuadros=1`.

---

## TC-1084 — el índice aguanta cualquier orden de llegada

**Tres** escenas: fijas primero, cineloops primero, e intercalado con un documento.

| bloque | qué fija (por cada una de las tres) |
|---|---|
| (D*a) | **denominador**: la tira dibujó sus tarjetas |
| (D*b) | ningún índice se repite |
| (D*c) | todas las miniaturas abren la suya |
| (D*d) | **ninguna queda MUDA** |

⚠️ **POR QUÉ TRES ÓRDENES Y NO UNO.** El defecto no estaba en un orden: estaba en que el número se
volvía a contar dentro de su grupo. **Cuánto** se corre depende de cómo `listar` devuelva los
registros, que es otra lotería en cada estudio. Con un solo orden, un arreglo que acomode **ese**
caso pasaría.

⚠️ **(D*d) ES EL DENOMINADOR DE LA SEGUNDA CAPA.** La guarda deja sin manejadores la tarjeta cuyo
id no resuelve a su ficha, así que un índice corrido se ve como **un toque que no hace nada**.
Cero mudas es lo que prueba que la guarda no está cortando de más.

Cae con `duplicados=2 indices=0,1,0,1` y `AC1->AF1`.

---

## Una condición que se escribió y se sacó

La primera versión de TC-1084 medía la segunda capa leyendo el **texto fuente** de
`cineStripRender` —si mencionaba `data-cine-id` y «sin manejadores»—. **Eso es tautológico**: la
condición pasaba porque mi propio comentario lo mencionaba. Es la lección que MEDIR-5 ya dejó
escrita. Se reemplazó por medir la **conducta**: cero tarjetas mudas en los tres repartos. La capa
2 queda cubierta por las mutaciones **07** y **08**, que la aplican **de más**.
