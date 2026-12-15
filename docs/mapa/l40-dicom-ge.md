# Clasificar un DICOM que entra · el grupo privado de movimiento de GE (lote 40, 2026-12-14)

Mapa del **lote 40**. Está armado sobre el sello `v20261214-2127` y **no guarda números de
línea** a propósito: la línea cambia en cada edición, el nombre de la función no.

Qué contesta este mapa: **qué clase le pone EcoSmart a cada DICOM que entra**, de qué fabricante
se reconoce el cineloop guardado fuera del pixel data estándar, y **qué queda sin saberse**.

---

## 1 · Las cuatro clases y el «no se sabe»

El veredicto lo da **un solo dueño**, `_dcmGeVeredicto(d)`, sobre lo que devuelve `_dcmImgLeer`.
Las **cuatro puertas** que clasifican un DICOM —el importador de la pestaña Imágenes
(`dcmImgImportar`), la pregunta de destino (`dstLeer`, que usan CeiboLink, el estudio guardado y
la bandeja), la vista previa de CeiboLink (`clnkPrevAbrir`) y el convertidor
(`clnkCineConvertir`)— comparten el lector, así que **ninguna puede dar una clase distinta de la
misma imagen**. Lo mide **TC-1201 (B1-B3)**, que pregunta por las dos puertas.

| clase | cuándo | qué hace la app |
|---|---|---|
| **(a) loop normal** | el pixel data estándar trae más de un cuadro (`NumberOfFrames` o la tabla de offsets) y hay un fragmento por cuadro | se reproduce, como siempre |
| **(b) loop completo en un formato que el navegador no abre** | la sintaxis de transferencia no está en `DCMIMG_TS` con `ok:true` | el cartel **«⚠ Este cine no se puede reproducir»** con el botón **«🔄 Convertir para ver»** (HOSP-d). Mecánica reutilizada, no duplicada |
| **(c) loop con los cuadros en una zona privada del fabricante** | hay un dato `2D` del grupo privado de GE con **más de un cuadro** y su geometría **cierra** | se extraen los cuadros y se reproducen, con la etiqueta **«Vista sin forma de abanico»** |
| **(d) imagen quieta de verdad** | ninguna de las anteriores | entra como imagen |
| **«no se sabe»** | el archivo **dice** tener varios cuadros y no se pudo leer | entra la quieta **con aviso**: «este archivo parece un loop y no pude leerlo», con el motivo medido, el fabricante y el modelo |

⚠️ **NUNCA SE MUESTRA UNA QUIETA EN SILENCIO.** Es la regla que ordena todo lo de arriba: si el
archivo se declara multicuadro —`ImageType` con `GEMSMULTIFRAME`— y no hay un grupo privado que lo
sostenga, o lo hay y no se entiende, sale el aviso. Lo miden **TC-1200 (C1)** y su control
**(C2)**, que exige que un archivo que se declara **mono**cuadro no dispare ninguna duda.

⚠️ **UN AVISO NO ES UN FALLO.** Las clases (c-dudosa) y (d-espectro) **entran igual** como imagen:
perder una imagen que se ve bien es peor que mostrarla con un aviso al lado. Por eso la nota viaja
en `cl.nota` y no en `cl.rechazo` — ver `_dcmGeNota`, el dueño único de los dos textos.

---

## 2 · Qué se reconoce, de qué fabricante, y qué NO

**Reconocido y reproducido: GE Vingmed Ultrasound · Vivid iq** (software 204.139.0), grupo privado
`GEMS_Ultrasound_MovieGroup_001`. Medido sobre **273 archivos** del equipo:

| lo que trae el archivo | `ImageType` | archivos | clase |
|---|---|---|---|
| `2DMovie` / `2DFlow` con dato `2D` de más de un cuadro | `GEMSMULTIFRAME` | **62** | **(c) se reproduce** |
| dato `2D` de un cuadro | `GEMSSINGLEFRAME` | **104** | (d) quieta |
| dato `PW` (Doppler pulsado) | las dos | **62** | (d) quieta **con etiqueta** |
| dato `CW` (Doppler continuo) | `GEMSSINGLEFRAME` | **20** | (d) quieta **con etiqueta** |
| dato `MM` (modo M) | `GEMSMULTIFRAME` | **25** | (d) quieta **con etiqueta** |

**NO se sabe, y queda declarado:**

- **El abanico.** Los cuadros salen **rectangulares**: el bloque es la adquisición ANTES de la
  conversión de barrido —192 líneas de 548 muestras—. Los datos de geometría para rearmarlo viven
  en el mismo grupo —`(7FE1,1077)` y vecinos— y **no están decodificados**. Por eso la etiqueta.
- **El `TraceMovie`** (posible ECG): presente en los 273 archivos, **sin decodificar**. No se toca.
- **El dato `CF`** (color flow) de un `2DFlow`: declara sus cuadros —hasta 95— y **no trae bloque
  de píxeles** por el camino de `(7FE1,1036)`. De un cineloop con color se reproduce **sólo su
  parte en gris**, que son menos cuadros que los del color (medido: 9 contra 16, y 12 contra 24).
- **El espectro** (`PW`, `CW`, `MM`): su `(7FE1,1086)` trae el **alto en cero**, así que la regla
  de la geometría no cierra por construcción. Qué se dibuja con esos datos es una decisión clínica
  y **no se toma sin preguntar**.
- **Otros fabricantes.** Philips, Siemens, Canon, Mindray y SonoScape: no hay un grupo privado
  reconocido. Un archivo suyo que se declare multicuadro sin cuadros legibles cae en «no se sabe»,
  que es lo correcto — y es el camino por el que el SonoScape del hospital dejará de ser mudo.

---

## 3 · La estructura del grupo privado, medida

El pedido original describía un nivel de menos. La real, verificada en los 273:

```
(7FE1,0010) LO = «GEMS_Ultrasound_MovieGroup_001»   ← el creador privado: de su NÚMERO sale el bloque
(7FE1,1001) SQ ─ ítem
  (7FE1,1002)  nombre del grupo («2D+Trace», «2D+Flow+Trace»…)
  (7FE1,1008)  lista clave/valor del estudio
  (7FE1,1010) SQ ─ un ítem por MOVIE
    (7FE1,1012)  «2DMovie» · «2DFlow» · «DopplerPWMovie» · «DopplerCWMovie» · «MMode» · «TraceMovie»
    (7FE1,1020) SQ ─ un ítem por DATO
      (7FE1,1024)  «2D» · «CF» · «PW» · «CW» · «MM» · «Trace»
      (7FE1,1026) SQ  lista clave/valor → (7FE1,1086) SL[4] = ancho, alto, 0, 2   ← LA GEOMETRÍA
      (7FE1,1036) SQ ─ ítem
        (7FE1,1037) UL  CUÁNTOS CUADROS        ← LA COMPUERTA
        (7FE1,1043) OB  un double por cuadro: su instante en segundos   ← LA VELOCIDAD
        (7FE1,1060) OB  el bloque de píxeles, 8 bits, un byte por muestra
```

Las funciones, en orden: `_dcmGeItems` y `_dcmGeEls` (recorrido), `_dcmGeDim` (la geometría),
`_dcmGeMs` (la velocidad), `_dcmGeLeer` (el árbol), `_dcmGeVeredicto` (la decisión),
`_dcmGePreparar` (la sustitución) y `_dcmGeCola` (buscarlo después del pixel data).

### Las cuatro reglas que no se pueden aflojar

1. **La compuerta es el contador `(7FE1,1037) > 1`, NO la presencia del grupo.** Las **154**
   imágenes quietas del equipo traen el grupo privado con un cuadro: detectar por presencia
   marcaría las 99 imágenes 2D como cineloops. Sigue sin mirarse el nombre ni la extensión del
   archivo. Lo miden **TC-1198 (B1-B2)** y **TC-1201 (A4)**.
2. **La geometría se LEE de `(7FE1,1086)` y después se COMPRUEBA**: `ancho × alto × cuadros` tiene
   que dar **exactamente** los bytes del bloque. Cierra en los 60 cineloops; el ancho va de 542 a
   548 y el alto es 192 (2D), 180 (modo M) o 123 (con color). Factorizar el total sería adivinar
   —105.216 es 548×192, pero también 1096×96 y 274×384— y adivinar mal no se ve como un error:
   la imagen sale cortada en diagonal. Si no cierra, **no se reproduce**. Lo mide **TC-1200**.
3. **La velocidad sale de `(7FE1,1043)`** —el promedio de los saltos positivos entre instantes— y
   si falta, el visor **dice que el archivo no la declara** en vez de inventar una. Medido: 18,80
   ms (53,2 c/s) en QCEABNO0, que coincide con la clave 299 del propio grupo. Lo mide
   **TC-1198 (A5)**.
4. **Las regiones de escala se SUELTAN.** `(0018,6011)` describe la imagen estándar de 1016×708,
   que es la que se descarta: aplicarla a un cuadro de 548×192 daría una calibración **plausible y
   equivocada**. Sin regiones, el visor pide calibrar. Lo mide **TC-1198 (A6)**.

---

## 4 · Por qué no hay un decodificador nuevo

`_dcmGePreparar` deja el descriptor **como si** el bloque privado fuera el pixel data sin comprimir
del archivo —`crudo`, `filas`, `cols`, `muestras:1`, `bits:8`, `foto:'MONOCHROME2'`, `nFrames`— y
lo que sigue es `_dcmCrudoAFrags`, **el mismo convertidor** que abre un DICOM nativo desde
ECO-CONECTOR-3, y después `_dcmClasificar`, que ve un multicuadro normal. Un camino menos que pueda
desviarse. `subarray` no copia bytes: es una vista sobre el mismo `ArrayBuffer`.

El precio, declarado: ese convertidor **recomprime cada cuadro a JPEG** con `DCM_CRUDO_CAL` (92 %).
El bloque viene **sin comprimir**, así que es una conversión con pérdida, y **la línea de ayuda del
visor lo dice** — la orden del médico es no convertir con pérdida en silencio. Lo mide
**TC-1198 (C4)**.

## 5 · Dónde se ve cada cosa

- **La etiqueta del cineloop**: en el **encabezado del visor**, al lado del nombre del archivo
  (`#cine-cual`, por `textContent`), y la explicación larga en `#cine-ayuda`. **TC-1198 (C3)**.
- **La nota del espectro**: en el renglón del resumen de la importación (`· N con aviso`) y, por la
  puerta de CeiboLink, en el mensaje único de la tanda (`_dstNota`). **Sin cartel**: el espectro es
  la conducta esperada de un Doppler y un diálogo por archivo serían 82 clics. **TC-1199 (B3-B4)**.
- **El aviso de «no se sabe»**: **sí** abre cartel, porque no es la conducta esperada de nada.
  **TC-1200 (B2)**.

## 6 · Los casos y la sonda

`TC-1198` (el cineloop se reproduce), `TC-1199` (el espectro se queda quieto), `TC-1200` (el
«no se sabe»), `TC-1201` (las quietas y las dos puertas). Los cuatro **caen contra el árbol
anterior por condiciones medidas** y no por su guarda.

La sonda con los archivos de verdad —los tres cineloops, las tres quietas, el Doppler pulsado, el
pulsado multicuadro y el **modo M de 14 MB**, que no entra por CDP— es
`scripts/_probe_l40ge.mjs`. **Lee los archivos de muestra y no los toca.**

**Barrido de mutaciones: 10/10 muertas**, con el árbol vivo intacto (mismo md5 antes y después).
Dos sobrevivieron en la primera pasada y destaparon dos huecos reales de cobertura —la rama de
«se declara multicuadro y no hay grupo» y la guarda de límites del bloque—, que hoy miden
**TC-1200 (C1)** y **(C3)**.
