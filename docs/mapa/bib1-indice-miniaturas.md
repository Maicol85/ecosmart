# Lote BIB-1 — el índice de la miniatura de la biblioteca (2026-11-28)

**Una sola causa raíz, cuatro síntomas.** Regresión de **`cdfc823`** —la TAREA 2 de la tanda
**P13**, del 22/11/2026—, no del lote post-PR13. Mapa escrito sobre `36a23c4`.

---

## 1. Qué pasaba

La biblioteca de imágenes del estudio —la tira `#cine-strip` de la pestaña Imágenes— dibujaba
sus tarjetas y, **al tocar una miniatura, abría otro archivo**. Lo reportado:

| lo que el médico tocó | lo que se abrió |
|---|---|
| miniatura 1 de CINELOOPS (161 cuadros) | una **imagen fija** de Doppler, «1/1» |
| miniatura 2 de CINELOOPS | un cineloop, pero **no reproducía** |
| miniatura 3 de CINELOOPS | otra vez la imagen fija |
| cualquier otra de la zona | «abre otra cosa que no es» |

Y con lo que se abría, **no se podía trazar el contorno** del strain del VI.

⚠️ **Y había dos cosas más graves que no se reportaron, porque no tienen síntoma propio: la ✕
pedía borrar OTRO archivo del dispositivo y el 📄 mandaba OTRO al informe firmado.**

## 2. La causa, en una línea

`cineStripRender` arma **una** lista, `fichas`, y el manejador de cada tarjeta resuelve su ficha
con `fichas[parseInt(card.getAttribute('data-strip-i'))]` — o sea que `data-strip-i` **es**, por
contrato, la posición en `fichas`.

Hasta P13 la tira se dibujaba de **una sola grilla** —`fichas.map(tarjeta)`— y el índice que
`tarjeta` recibía del `map` era justamente ése. La **TAREA 2 de P13** la partió en **dos grupos**
—«Imágenes fijas» y «Cineloops»— y cada grupo pasó a dibujarse con `fs.map(tarjeta)`:

```js
const fijas = fichas.filter(f => !esCine(f));
const cines = fichas.filter(esCine);
const grilla = fs => '<div …>' + fs.map(tarjeta).join('') + '</div>';
```

**`Array.map` numera DENTRO de su propio arreglo**, así que los dos grupos arrancan en 0 y el
número dejó de significar «posición en `fichas`». Resultado: **dos tarjetas con el mismo
`data-strip-i`**, las dos resolviendo a la misma ficha.

⚠️ **Y CUÁL SE ABRE ES UNA LOTERÍA DISTINTA EN CADA ESTUDIO.** `CeiboCine.listar` usa
`index('uuid').getAll(uuid)`, que devuelve en orden de **clave primaria** —un uuid aleatorio—,
así que las fijas y los cineloops vuelven **intercalados** y el desfase cambia con cada estudio.
Eso explica «1 y 3 abren otra cosa, 2 abre un cineloop».

## 3. Por qué vivió seis días sin que nadie lo viera

⚠️ **SÓLO SE VE SI LA TIRA DIBUJA ALGO QUE NO SEA UN CINELOOP.** Por la regla de **P9 (1.6)** la
tira muestra **lo que NO tiene casilla**, y una fija DICOM importada **sí** la tiene —queda
deduplicada por su `_dcmId`—. En un estudio de puros cineloops los dos grupos no existen a la vez
y los índices coinciden por casualidad.

Hace falta una **fija sin casilla**: una **captura** —que entra por `_bibGuardarJpeg` al disco y
sin casilla, como P13 declara—, un original cuyo slot el médico borró, o un **documento** (una
tabla de medidas, un bull's eye).

**Medido**, con archivos reales del pendrive:

| escena | tarjetas | índices duplicados | abren la suya |
|---|---|---|---|
| tres cineloops y nada más | 3 | 0 | **3 de 3** |
| dos fijas sin casilla + dos cineloops | 4 | **2** | **1 de 4** |

## 4. El arreglo — dos capas

### Capa 1 · el número tiene un solo dueño

El índice lo escribe **la lista completa**, una vez, **antes de cualquier reparto**, y `tarjeta`
lo **LEE de la ficha** en vez de recibirlo de su `map`:

```js
fichas.forEach((f, k) => { f._i = k; });        // justo despues de la cola de pendientes
…
const tarjeta = (f) => { const i = f._i; … };  // SIN segundo parametro
```

⚠️ **`tarjeta` NO RECIBE EL ÍNDICE, Y ESO ES LO QUE LO CIERRA.** Con un segundo parámetro,
`fs.map(tarjeta)` se lo pasaría otra vez numerado dentro del grupo y el defecto volvería sin que
nada avise. Y el reparto en grupos —o en los que vengan— no puede volver a corromperlo:
`data-strip-i` sigue significando exactamente lo que su contrato dice.

### Capa 2 · la ficha resuelta tiene que SER la que la tarjeta dice ser

En el enganche:

```js
const idNodo = card.getAttribute('data-cine-id') || '';
if (idNodo && String(f.id || '') !== idNodo) {
  console.warn('[tira] la tarjeta', idNodo, 'no resuelve a su ficha; queda sin manejadores');
  return;
}
```

⚠️ **ES LA MITAD QUE IMPORTA, y es la que convierte un defecto silencioso en uno ruidoso.** Abrir,
borrar o mandar al PDF el archivo equivocado **no tiene ningún síntoma propio**: la miniatura se
ve, el clic responde, y lo que aparece es una ecografía del mismo paciente. Por eso vivió seis
días en producción. Mejor un toque que no hace nada que uno que borra otro archivo.

⚠️ **Y PIDE `idNodo` ANTES DE COMPARAR**: un cineloop **adjuntado y sin guardar** (`cinepend`) no
tiene id de disco, así que su tarjeta no lleva `data-cine-id` y la guarda no le aplica. Sin ese
`idNodo &&`, los adjuntados quedarían mudos — lo prueba la mutación 09.

## 5. Los otros tres síntomas, y por qué no tienen causa propia

**Medido sobre el archivo correcto, con los DICOM del pendrive:**

- **Reproduce.** `Q9JGBP12` (41 cuadros) pasa de `1 / 41` a `9 / 41`; `Q9JG9U02` (161) de
  `1 / 161` a `36 / 161`. El temporizador arranca y pausa. **Y también con la medición activa.**
- **Se traza.** `regsMedibles 1`, `calibrando false`, 17 puntos en el arrastre y el trazado
  queda **pendiente**, o sea el paso 1 completo.

Entonces:

- **«no reproduce»** sale de que la miniatura abría **un registro de UN cuadro**: ahí el visor
  dice **«1 / 1»** y el contador **no se mueve** aunque el temporizador arranque. Es un
  reproductor que no reproduce porque no hay nada que reproducir.
- **«no se traza el contorno»** sale de que lo que se abría no era el cineloop del médico. Sobre
  una imagen cuyas **regiones son espectrales** —un Doppler— el contorno se dibuja y al soltar
  **no queda nada**: el eje horizontal es tiempo y ahí no hay strain que medir.
  ⚠️ **Y NO DICE POR QUÉ.** Medido: cero avisos. Queda declarado en **BIB1-b**, sin tocar.

## 6. Dos trampas de medición que esta tanda pagó

⚠️ **`medHerramienta('strain')` CAE A `'dist'` SIN EL MÓDULO DEFORMACIÓN PRENDIDO**
(`localStorage.ett_deformacion = '1'`). La primera corrida midió «no se puede trazar» con la
herramienta **de distancia** puesta — un denominador vacío.

⚠️ **UNA IMAGEN SIN NINGUNA REGIÓN PRENDE EL MODO CALIBRAR, y ahí `_medAreaDown` sale sin
trazar.** Censado sobre los **335 DICOM** del pendrive: **21 de los 22 multicuadro declaran sus
regiones** y el único que **no** es `Q9JGACOI` — justo el que una elección por tamaño agarra
primero. Un fixture sintético sin regiones mide lo mismo que un producto roto.

Por eso `__t.bibSembrar` siembra una región 2D medible y las imágenes son de **240 × 180**:
`_strainAceptar` rechaza un eje largo de menos de **20 píxeles de imagen**, así que sobre un
canvas chico un trazo que en pantalla se ve grande entra degenerado.

## 7. ¿Está el mismo patrón en otro lado? — censado, y no

El patrón es: **un índice que sale de una lista FILTRADA y se usa para indexar la lista
COMPLETA**. Censados los cuatro lugares del archivo que escriben un índice en un atributo del DOM
y lo vuelven a leer:

| dónde | de qué lista sale el índice | contra qué se resuelve | ¿sufre? |
|---|---|---|---|
| `data-strip-i` — la tira de la biblioteca | `fijas` / `cines`, **filtradas** | `fichas`, la completa | **SÍ — era éste** |
| `data-frase-i` — las frases de Configuración | `arr`, sin filtrar | `frasesLeer()`, la misma | no |
| `data-i` + `data-e` — las filas del importador DICOM | `est.filas`, sin filtrar | `_dcmDatos.estudios[e].filas`, la misma | no |
| `data-vti-i` — la lista de VTI del visor | **ya usa el índice real** | `_medVtis` | no — **lo arregló MEDIR-6** |

⚠️ **Y EL DE VTI ES LA MISMA CLASE DE DEFECTO, PAGADA ANTES.** La tanda **MEDIR-6** lo dejó
escrito: «la lista de VTI por válvula con su **índice real**… con el de la lista filtrada el botón
asigna **otra medición del paciente**, en silencio». Es la segunda vez que esta casa paga que un
índice de una sublista se use contra la lista entera. **La regla que queda: un índice que viaja por
el DOM se escribe en la lista que lo va a resolver, y nunca en una proyección de ella.**

## 8. Dónde está cada cosa

| qué | dónde |
|---|---|
| el dueño del índice y las dos capas | `cineStripRender`, en `index.html` |
| el reparto en dos grupos (P13) | el IIFE al final de `cont.innerHTML` de esa función |
| el sembrador de la biblioteca para los casos | `__t.bibSembrar`, en el preludio de `scripts/test_clinico.mjs` |
| las sondas de diagnóstico | `scripts/_probe_bib0.mjs` (sintético), `scripts/_probe_bib0b.mjs` y `_probe_bib0c.mjs` (reproducir y trazar), `scripts/_probe_bibpd.mjs` (los DICOM del pendrive) |
| el barrido de mutaciones | `scripts/_mut_bib1.py` |
| los casos | TC-1080 a TC-1084, fichas en `docs/mapa/tests-fichas-1080.md` |

⚠️ **LAS SONDAS DEL PENDRIVE SÓLO LEEN.** Los archivos se sirven por el servidor local de la
sonda y la página los baja con `fetch`: **no se copia uno solo al repositorio**, y lo que la sonda
publica son nombres de archivo del ecógrafo, cuadros y qué abre cada miniatura — ningún dato de
ningún paciente.
