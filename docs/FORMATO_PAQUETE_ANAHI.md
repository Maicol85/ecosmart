# Formato del paquete «sin datos del paciente» — EcoSmart

> **Para quien lea esto desde otro chat o desde otro programa:** este documento describe el
> archivo que EcoSmart genera desde **Guardados → Imágenes guardadas → Exportar → «Solo imágenes
> y videos, sin nombre ni documento del paciente»**. Es el formato con el que hay que armar el
> importador de Anahí.
>
> **Escrito el 2026-12-17, en el lote 45.** Lo que dice está **medido** sobre el archivo real que
> la aplicación produce (`scripts/_probe_l45fuga.mjs`), no deducido del código.

---

## 1. Qué es

Es **el mismo sobre que el respaldo de EcoSmart**, con una marca de más. Eso no es una comodidad:
el importador de esta aplicación es el que restaura los respaldos del médico, y un segundo formato
sería un segundo importador que mantener. El archivo «sin datos» **se vuelve a importar en
EcoSmart por el camino de siempre** — medido: el estudio entra, la imagen vuelve, el cineloop
vuelve y su escala sigue siendo medible.

- **Un solo archivo**, JSON, UTF-8, sin comprimir.
- **Nombre**: `ecosmart_<AAAA-MM-DD>_imagenes_sin_datos.json`.
- **Tope**: 460 MB (`BK_TOPE_BYTES` = 482.344.960 bytes). No es una preferencia: un JSON se lee
  como **una sola cadena** y el motor no admite más. Por encima, la app **no** parte el archivo en
  partes: lo rechaza diciendo cuánto pesa.

## 2. La estructura

```jsonc
{
  "_ecosmart_backup": 2,          // versión del formato (BK_FORMATO)
  "nivel": "completo",            // "imagenes" si no hay cineloops; "completo" si los hay
  "app": "EcoSmart",
  "fecha": "2026-12-17T20:11:02.418Z",   // cuándo se generó el ARCHIVO (no el estudio)
  "seleccion": true,              // salió de una selección de imágenes, no de un respaldo entero
  "sinDatos": true,               // ← LA MARCA. Sólo está en este modo.
  "anonimo": 1,
  "estudios": [ /* fichas anónimas, ver §3 */ ],
  "medios":   { /* por uuid de estudio, ver §4 */ }
}
```

`sinDatos` es **informativa**: el importador de EcoSmart no la necesita —lee `nivel` y `estudios`
igual—. Está para que quien reciba el archivo pueda afirmar de qué modo salió sin inspeccionarlo.

## 3. `estudios` — la ficha anónima

**Cinco claves y ninguna más.** Medido sobre el archivo: `campos,ci,id,nombre,uuid`.

| clave | qué es | por qué viaja |
|---|---|---|
| `id` | número | el validador de importación lo exige; el importador lo reasigna igual |
| `uuid` | `"ba82c754-6c6f-496d-adde-8c8dc9ca0a5f"` | **es la clave que ata cada bloque de `medios` a su estudio**. Es aleatorio |
| `nombre` | `"Estudio 1"`, `"Estudio 2"`… | **el identificador anónimo**. Lo inventa el exportador |
| `ci` | `""` | el validador lo exige como cadena |
| `campos` | sólo las **medidas** | ver abajo |

### `campos`: sólo medidas, por lista blanca

`campos` es, en un respaldo normal, **todo el formulario** (~1000 campos: nombre, documento, fecha
de nacimiento, centro, médico solicitante, texto libre…). Acá lleva **sólo los campos del informe
a los que una medición del visor puede escribir**, que es lo que la aplicación entiende por «una
medida».

Esa lista **se deriva** de los cinco dueños que la app ya tiene (`_D2_BANDA_DE`, `_DOP_BANDA_DE`,
`_AIV_APP_DE`, `_MED_APP_DECL` y la terna del Simpson) y **no se tipea**: el día que un lote
enlace un campo nuevo a un círculo de medición, ese campo entra solo. Son todos numéricos y todos
tienen banda de plausibilidad, así que **no hay entre ellos un campo de texto libre** donde pudiera
haberse escrito un nombre.

Los valores son **cadenas con el número** tal como el formulario los guarda (`"52"`, `"34"`), o
números. Un valor de texto de más de 24 caracteres **no entra**.

### Lo que NO viaja, aunque el validador lo aceptaría

`fecha_estudio`, `fecha_guardado`, `doc_tipo`, `estudioId`, `archivo_origen` y los demás campos
del formulario. **La fecha del estudio tampoco**: no es «un dato del paciente» en sentido estricto,
pero no está declarada en el pedido y una fecha junto a las imágenes vuelve a identificar. Lista
blanca quiere decir que entra lo declarado y nada más.

## 4. `medios` — las imágenes, por uuid de estudio

```jsonc
"medios": {
  "ba82c754-…": {
    "img":  [ /* imágenes fijas */ ],
    "cine": [ /* cineloops */ ]
  }
}
```

### 4.1 `img` — una imagen fija

**Cuatro claves.** Medido: `ampliada,calidad,dataURL,origen`.

| clave | qué es |
|---|---|
| `dataURL` | `data:image/jpeg;base64,…` — **los píxeles**, ya sin metadatos (§5) |
| `ampliada` | booleano; si el médico la marcó para verla grande |
| `calidad` | `"mini"` \| `"media"` \| `"orig"` — con qué compresión se guardó |
| `origen` | `"estudio"` \| `"visor"` — si entró por el formulario o es una captura del visor |

**No viajan** `nota` (texto libre que escribe el médico: ahí entra un nombre con total
naturalidad), `cineClave` (lleva el **nombre del archivo del ecógrafo**, que en varios equipos es
el del paciente), `star` ni `noPdf`.

⚠️ **Las imágenes fijas no traen escala.** La escala de una imagen fija vive en el registro del
archivo de origen, no en el slot, y esta aplicación no la persiste (ver §6). Una imagen fija
reimportada **pide calibrar a mano** para medir, igual que en EcoSmart.

### 4.2 `cine` — un cineloop

**Hasta trece claves.** Medido: `bytes,cols,cuadros,datos,filas,geAba,geVista,id,ms,offs,poster,regiones,tipo`.

| clave | qué es |
|---|---|
| `id` | uuid aleatorio del registro |
| `cuadros` | cuántos cuadros tiene |
| `tipo` | `"loop"` (más de un cuadro) o `"fija"` |
| `ms` | milisegundos por cuadro |
| `cols`, `filas` | tamaño en píxeles |
| `bytes` | tamaño original en disco, informativo |
| `datos` | **base64 de todos los cuadros concatenados** |
| `offs` | arreglo de enteros: dónde empieza cada cuadro dentro de `datos` |
| `poster` | `dataURL` del cuadro de portada (puede faltar) |
| `regiones` | **LA ESCALA**, ver abajo |
| `geVista`, `geAba` | geometría del abanico, si el archivo la declaraba (equipos GE) |

**No viajan** `nombre` (el nombre del archivo tal como lo escribió el ecógrafo) ni `ts` (fecha).
Al reimportar, EcoSmart le pone `"cineloop"` de nombre.

#### Cómo se leen los cuadros

`datos` es base64. Decodificado da un `Uint8Array`; el cuadro *i* son los bytes entre `offs[i]` y
`offs[i+1]` (el último llega al final). **Cada cuadro es una imagen completa**, hoy JPEG, así que
se puede mostrar tal cual.

#### `regiones` — la escala

Cada región es un objeto de **trece números** y describe una zona medible de la imagen, con el
mismo significado que en DICOM (*Sequence of Ultrasound Regions*):

```jsonc
{ "tipo": 1,                        // unidad física del eje
  "x0": 10, "y0": 10, "x1": 310, "y1": 230,   // el rectángulo de la zona, en píxeles
  "ux": 3, "uy": 3,                 // unidad de cada eje (3 = cm, 4 = segundos, 7 = cm/s…)
  "dx": 0.05, "dy": 0.05,           // cuánto vale UN píxel en esa unidad
  "rx0": 10, "ry0": 10,             // el píxel de referencia
  "rvx": 0, "rvy": 0 }              // su valor físico
```

- **Distancia en mm** = `|Δpíxeles| × dx × 10` cuando `ux` es cm.
- Una zona **espectral** (Doppler) usa `ux` en segundos y `uy` en cm/s, y `ry0` es la línea del
  cero: sin `ry0` una altura no se puede convertir en velocidad.
- `regiones: []` significa **la imagen no declara escala**: hay que calibrar a mano.

Medido en el viaje de ida y vuelta: un cineloop con una región 2D sale con `regiones: 1` y vuelve
con `regiones: 1`, **medible**.

## 5. Los metadatos de la imagen — lo que se limpia

⚠️ **Esto es lo que una lectura del código no encuentra y el test de fuga sí.** Con la ficha
anónima y la lista blanca ya puestas, el JSON salía con **cero** apariciones del nombre y del
documento… y aparecían **cinco** al decodificar los `dataURL` y los bytes del cineloop: un JPEG de
ecógrafo puede traer el nombre en un segmento de metadatos, y esos bytes viajaban enteros.

Antes de salir, cada imagen pasa por un limpiador que **quita los segmentos de metadatos sin
recomprimir** (recodificar también los borraría, pero degradaría cada cuadro de un cineloop que
después se mide):

- **JPEG**: se caminan los marcadores y se tiran todos los `APPn` (`0xFFE0`–`0xFFEF`) y los
  comentarios `COM` (`0xFFFE`). **Excepción única**: `APP14` cuya carga empieza con `Adobe` — son
  12 bytes con el código de transformación de color y sin ellos un JPEG de cuatro canales se
  interpreta con los colores cambiados. Los datos comprimidos no se tocan ni en un bit.
- **PNG**: se tiran los trozos `tEXt`, `zTXt`, `iTXt`, `eXIf` y `tIME`. Cada trozo lleva su propio
  CRC, así que sacar uno entero no invalida los demás.
- **BMP**: pasa tal cual (no tiene contenedor de texto).
- **Cualquier otra cosa**: **no sale**. La app lo cuenta y lo dice.

**Medido, con nombre y documento ficticios sembrados en el formulario, en la `nota` del slot, en
`cineClave`, en el `nombre` del cineloop y en un segmento `COM` dentro de los píxeles:**

| | modo «sin datos» | control: modo «con los datos» |
|---|---|---|
| en el texto del archivo | **0** | 4 y 3 |
| dentro de los bytes de imagen | **0** | — |

## 6. Lo que este archivo NO lleva, y hay que saberlo

- **El nombre dibujado sobre la imagen.** El ecógrafo lo quema en los píxeles antes de que el
  archivo exista. **Ningún programa lo puede quitar sin tapar la imagen.** La app lo avisa en una
  línea, en los dos modos. **Es la única vía de fuga que queda abierta.**
- **Los videos MP4** no entran: esta pantalla exporta imágenes fijas y cineloops.
- **Los esquemas** que la app dibuja no entran: los arma con los datos de su propio estudio.
- **Las imágenes «sin estudio»** no entran: el sobre se indexa por uuid de estudio y una imagen sin
  estudio no tiene dónde ir. La app lo dice y exporta el resto.
- **La calibración manual** que el médico fijó a mano no viaja (vive indexada por un hash del
  archivo, fuera del estudio).
- **La escala heredada de una captura** del visor tampoco (vive en memoria).

## 7. Cómo están guardados los medios en EcoSmart, hoy

*Informativo, medido sobre el código y sobre el archivo. Nada de esto se cambió en el lote 45.*

| | dónde | bytes originales o recodificados | ¿conserva la escala? |
|---|---|---|---|
| **Imagen fija** | `ceibomed_img` (IndexedDB), como `dataURL` | **recodificada a JPEG por canvas** en `mini` (400×300, q 0,50) y `media` (800×600, q 0,65); **tal cual** en `orig` | **No.** El slot no guarda regiones |
| **Cineloop** | `ceibomed_cine`, `datos` + `offs` | **los fragmentos tal como salieron del archivo** (JPEG encapsulado del DICOM, o lo que el decodificador emitió para un DICOM sin comprimir) | **Sí**: `regiones` con sus trece números, más `geVista`/`geAba` |
| **DICOM** | no se guarda el `.dcm` | se decodifica al entrar: los cuadros van al registro de cineloop y **el encabezado DICOM no se guarda** | la escala sobrevive en `regiones`; el resto del encabezado no |
| **Video MP4** | `ceibomed_video` | bytes originales | no aplica |

⚠️ **Que el encabezado DICOM no se guarde no es por privacidad: es el diseño.** Significa que el
nombre del paciente de un DICOM **nunca estuvo** en el registro del cineloop — pero también que los
fragmentos JPEG encapsulados sí pueden traer sus propios metadatos, que es lo que §5 limpia.

## 8. Para el importador de Anahí — el mínimo

1. Leer el JSON. Si no trae `_ecosmart_backup`, no es esto.
2. `sinDatos === true` dice que no hay datos de paciente. **No confiar en eso para los píxeles**:
   el nombre puede estar dibujado (§6).
3. Por cada `estudios[i]`: su `uuid` es la clave; `nombre` es el identificador anónimo; `campos`
   son las medidas.
4. `medios[uuid].img[*].dataURL` → imágenes fijas, listas para mostrar.
5. `medios[uuid].cine[*]` → decodificar `datos` de base64 y cortar por `offs`. Cada trozo es un
   cuadro. `regiones` da la escala (§4.2).
6. Lo que no se entienda, **rechazarlo con el motivo** en vez de adivinar: es la regla con la que
   esta aplicación trata todo archivo que entra.
