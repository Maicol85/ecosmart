# Relevamiento — lo que el visor mide y donde cae en la app

**Lote 18 · prompt 2 · SOLO LECTURA.** Este documento no arregla nada: dice que hay, que se
corresponde, que dudas quedan y que haria falta. **No se toco `index.html`**, ni los tests, ni
ningun script: el arbol quedo con el mismo md5 con el que se abrio.

| | |
|---|---|
| commit de partida | **`b8a8e06`**, el cierre del lote 17, que es a la vez `origin/main` |
| `index.html` | md5 **`2224da23`** · **199.814** lineas · **14.381.188** bytes, antes y despues |
| campos del formulario censados | **1138** controles con `id` |
| filas del visor relevadas | **110** |
| la misma tabla, para Excel o Numbers | [`docs/relevamiento_visor_app.csv`](relevamiento_visor_app.csv) (punto y coma, UTF-8 con BOM) |

## Como se midio

Las filas del visor salen de **leer sus duenos** —`_D2_FILAS_DE`, `_D2_ROT`, `_dopFilas`,
`_DOP_ROT`, `_DOP_SUELTAS`, `_MED_EST_AREA`, `_MED_HERRS`, `_simpFilasTabla`, `_aivFilas`,
`_larsCalcular`, `_vdCalcular`, `_strResultadoVivo`— y se **confirmaron en el navegador**
llamando a cada armador. Los campos de la app salen de censar en el navegador todos los
`input[id]`, `select[id]` y `textarea[id]` con el **rotulo que el medico de verdad lee**, no con
el que uno supondria del `id`.

El par visor <-> app **no se adivino**: se le pregunto al dueno unico, **`_medAppCampo`**, campo
por campo, y el circulo se verifico llamando a **`_medCircHTML`** y mirando si devuelve un boton.
Para las filas sin par, el candidato se busco por **seccion, rotulo, unidad y significado**, y
donde hay mas de uno posible estan **los dos**, con la duda marcada.

⚠️ **Tres cosas quedaron sin poder verificarse y se dicen en su fila**, en vez de completarse de
memoria: si «Vmax ET» del visor y «velocidad pico de E tricuspidea» de la app son exactamente la
misma medicion (L18-27), si el «VTI VM» del visor es el pulsado o el CW (L18-11) y si la app
querria aceptar un volumen **monoplanar** en sus campos genericos (L18-38 y siguientes).

## El circulo, en una linea

Hoy el par visor <-> app **no es una lista propia**: sale de las **dos tablas de bandas de
plausibilidad** que ya existian —`_D2_BANDA_DE` y `_DOP_BANDA_DE`— mas **`_AIV_APP_DE`**, que es
la fuente propia del volumen biplanar de la auricula izquierda. Las tres las lee `_medAppCampo`.

Eso explica **por que faltan tantos circulos**, y es la conclusion de fondo de este relevamiento:
una fila lleva circulo **si y solo si** su campo de la app le presta una **banda**. La regla de esas
tablas es prestar solo donde la pregunta es la misma, asi que son un buen mapa —la unidad viene
verificada— pero son un mapa **incompleto**: hay campos que existen, se llaman igual y estan en la
misma unidad, y se quedaron sin circulo **solo porque su campo no tiene banda**.

Donde el circulo esta, hace tres cosas: **verde** cuando el numero del visor y el del informe
coinciden con un decimal, y tocarlo **lo borra del informe** dejandolo en la tabla; **rojo** cuando
falta o difiere, y tocarlo **lo carga** —o **pregunta** antes de sustituir si el informe ya tiene
otro valor—. El estado es **derivado y no se guarda**, asi que si el medico cambia el campo a mano
el circulo se pone rojo solo.

## Totales por clase

| clase | filas | que significa |
|---|---|---|
| **A** | **27** | enlazada con circulo (funciona hoy) |
| **B** | **30** | el campo existe y es inequivoco pero el visor no lo enlaza (falta el circulo) |
| **C** | **13** | existe un campo probable con otro nombre, otra unidad u otro significado (necesita confirmacion de Maicol) |
| **D** | **10** | la app no tiene campo equivalente |
| **E** | **15** | valor calculado o derivado por el visor: no corresponde circulo |
| **F** | **15** | campo de la app automatico o calculado, que no se debe escribir desde el visor |
| | **110** | |

**Las 27 de clase A son 26 circulos y un boton**: el circulo esta en 13 filas del cajon 2D, 12 del
cajon Doppler y 1 del volumen de la auricula izquierda —contado en el navegador—, y la FEVI
**biplana** del Simpson llega al informe por su propio boton, que no es un circulo.

**Las clases B, C y D llevan numero `L18-N`** para poder referirse a ellas; van en el orden de la
tabla, de L18-1 a L18-53.

---

## La tabla completa

Una fila por fila del visor. La columna **duda** dice «ver L18-N» cuando la hay: el texto entero
esta mas abajo, en «Las dudas, una por una», y en el CSV va completo en su propia celda.

### 2D / Aorta

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | Senos de Valsalva | mm | Distancia | `ao.sinusal` | `ao_sin` | Ao sinusal (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
|  | Union sinotubular | mm | Distancia | `ao.sinotub` | `ao_st` | Ao sinotubular (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
|  | Aorta tubular | mm | Distancia | `ao.tubular` | `ao_tub` | Ao tubular (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
| **L18-1** | Cayado | mm | Distancia | `ao.cayado` | `diam_cayado` | Diam cayado (mm) | mm | AI / VI | — | — | **B** | ver L18-1 | enlazar |
| **L18-2** | Toracica descendente | mm | Distancia | `ao.descend` | `diam_ao_toracica` | Diam Ao toracica descendente (mm) | mm | AI / VI | — | — | **B** | ver L18-2 | enlazar |
| **L18-3** | Aorta abdominal | mm | Distancia | `ao.abdominal` | **ninguno** | — | — | — | — | — | **D** | ver L18-3 | necesita decision de Maicol |
|  | Diam TSVI | mm | Distancia | `vi.tsvi (alias de ao.diam)` | `diam_tsvi` | Diam. TSVI (mm) | mm | Doppler | 🟢 | — | **A** | ver la nota |  |

> **Diam TSVI** — la fila se dibuja en Aorta y conserva la clave vi.tsvi

**Donde vive el mapeo:** `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo; alias por _D2_ALIAS` · `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo`

### 2D / AI

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | DAP | mm | Distancia | `ai.dap` | `ai_diam` | Diametro AP (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |

**Donde vive el mapeo:** `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo`

### 2D / VI

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | SIVd | mm | Distancia | `vi.sivd` | `siv` | SIV (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
|  | DDVI | mm | Distancia | `vi.ddvi` | `ddfvi` | DDFVI (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
|  | PPd | mm | Distancia | `vi.ppd` | `ppvi` | PPVI (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
| **L18-4** | SIVs | mm | Distancia | `vi.sivs` | **ninguno** | — | — | — | — | — | **D** | ver L18-4 | necesita decision de Maicol |
|  | DSVI | mm | Distancia | `vi.dsvi` | `dsfvi` | DSFVI (mm) | mm | AI / VI | 🟢 | — | **A** |  |  |
| **L18-5** | PPs | mm | Distancia | `vi.pps` | **ninguno** | — | — | — | — | — | **D** | ver L18-5 | necesita decision de Maicol |
|  | Engrosamiento SIV | % | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
|  | Engrosamiento PP | % | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |

> **Engrosamiento SIV** — se relaciona con siv (SIVd) y con el SIVs, que no tiene campo

> **Engrosamiento PP** — se relaciona con ppvi (PPd) y con el PPs, que no tiene campo

**Donde vive el mapeo:** `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo + _d2Derivados` · `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo`

### 2D / VD

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | TAPSE | mm | Distancia (modo M) | `vd.tapse` | `tapse` | TAPSE (mm) | mm | VD / AD | 🟢 | — | **A** |  |  |
|  | VD basal | mm | Distancia | `vd.basal` | `vd_bas` | VD basal (mm) | mm | VD / AD | 🟢 | — | **A** |  |  |
| **L18-6** | VD medio | mm | Distancia | `vd.medio` | `vd_mid` | VD medio (mm) | mm | VD / AD | — | — | **B** | ver L18-6 | enlazar |
| **L18-7** | VD longitudinal | mm | Distancia | `vd.longit` | `vd_long` | VD longitudinal (mm) | mm | VD / AD | — | — | **B** | ver L18-7 | enlazar |
|  | Diam TSVD | mm | Distancia | `vd.tsvd (alias de pul.diamTsvd)` | `tsvd_diametro` | Diam. TSVD (mm) | mm | VD / AD | 🟢 | — | **A** |  |  |

**Donde vive el mapeo:** `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo; alias por _D2_ALIAS` · `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo`

### 2D / VCI

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | VCI | mm | Distancia | `vci.vci (alias de tri.vciDiam)` | `vci_diam` | VCI diametro (mm) | mm | VD / AD | 🟢 | — | **A** | ver la nota |  |

> **VCI** — el MISMO valor se dibuja tambien en la fila "Diam VCI" del Doppler tricuspideo, y ALLA no lleva circulo

**Donde vive el mapeo:** `_D2_FILAS_DE + _D2_ROT; par por _D2_BANDA_DE via _medAppCampo; alias por _D2_ALIAS`

### Doppler / Mitral

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | Onda E | cm/s | Velocidad | `mit.ondaE` | `onda_e` | Onda E (cm/s) | cm/s | Doppler | 🟢 | — | **A** |  |  |
|  | Onda A | cm/s | Velocidad | `mit.ondaA` | `onda_a` | Onda A (cm/s) | cm/s | Doppler | 🟢 | — | **A** |  |  |
|  | e' septal | cm/s | Velocidad | `mit.ePrimaSept` | `e_sep` | e' septal (cm/s) | cm/s | Doppler | 🟢 | — | **A** |  |  |
|  | e' lateral | cm/s | Velocidad | `mit.ePrimaLat` | `e_lat` | e' lateral (cm/s) | cm/s | Doppler | 🟢 | — | **A** |  |  |
|  | e' promedio | cm/s | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
| **L18-8** | THP VM | ms | Tiempo | `mit.pht` | `thp` | THP mitral (ms) - EM | ms | Doppler | — | — | **B** | ver L18-8 | enlazar |
| **L18-9** | TRIV | ms | Tiempo | `mit.triv` | `triv` | TRIV (ms) | ms | Doppler | — | — | **B** | ver L18-9 | enlazar |
| **L18-10** | TDE | ms | Tiempo | `mit.tde` | `tde` | TDE (ms) | ms | Doppler | — | — | **B** | ver L18-10 | enlazar |
| **L18-11** | VTI VM | cm | VTI | `mit.vtiVm` | `itv_mitral` / `em_vtimit` | VTI mitral de entrada - Doppler pulsado (cm) / VTI mitral CW (cm) | cm | Doppler / Valvulas | — | — | **C** | ver L18-11 | necesita decision de Maicol |
| **L18-12** | Grad Medio VM | mmHg | (se escribe a mano) | `mit.gradMedioVm` | `em_gmedio` | G. medio (mmHg) | mmHg | Valvulas | — | — | **B** | ver L18-12 | enlazar |
| **L18-13** | Vmax IM | m/s | Velocidad | `mit.vmaxIm` | `im_vmax` | Vmax IM (m/s) | m/s | Valvulas | — | — | **B** | ver L18-13 | enlazar |
|  | Grad Max IM | mmHg | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
| **L18-14** | VTI IM | cm | VTI | `mit.vtiIm` | `im_itv` | VTI IM (cm) del chorro, CW | cm | Valvulas | — | — | **B** | ver L18-14 | enlazar |
| **L18-15** | Vmax aliasing | cm/s | Velocidad | `mit.vmaxAlias` | `pisa_val` | Valiasing PISA (cm/s) | cm/s | Valvulas | — | — | **B** | ver L18-15 | enlazar |
| **L18-16** | Radio PISA | mm | (se escribe a mano; es una distancia 2D) | `mit.pisa` | `pisa_r` | Radio PISA (mm) | mm | Valvulas | — | — | **B** | ver L18-16 | enlazar |
| **L18-17** | Vena contracta | mm | (se escribe a mano; es una distancia 2D) | `mit.vc` | `im_vc` | Vena contracta (mm) | mm | Valvulas | — | — | **B** | ver L18-17 | enlazar |
|  | AVM por THP | cm2 | (calculada, fuera de la tabla de pantalla) | — | `avm_thp` | AVm por THP (cm2) | cm2 | Doppler | — | si | **F** | ver la nota | no aplica |
|  | AVM por continuidad | cm2 | (calculada, fuera de la tabla de pantalla) | — | `avm_cont` | AVm continuidad (cm2) (auto) | cm2 | Valvulas | — | si | **F** | ver la nota | no aplica |
|  | E/A | (cociente) | (calculada, fuera de la tabla de pantalla) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
|  | E/e' | (cociente) | (calculada, fuera de la tabla de pantalla) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |

> **e' promedio** — se relaciona con e_sep y e_lat; la app promedia por su cuenta

> **Grad Max IM** — 4v2 sobre mit.vmaxIm

> **AVM por THP** — la app lo calcula sola y el campo es de solo lectura

> **AVM por continuidad** — la app lo calcula sola

> **E/A** — la app lo deriva de onda_e y onda_a

> **E/e'** — la app lo deriva de onda_e, e_sep y e_lat

**Donde vive el mapeo:** `_dopFilas + _DOP_ROT; par por _DOP_BANDA_DE via _medAppCampo`

### Doppler / Aortica

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | Diam TSVI | mm | (se escribe a mano; es una distancia 2D) | `ao.diam` | `diam_tsvi` | Diam. TSVI (mm) | mm | Doppler | 🟢 | — | **A** |  |  |
|  | Vmax VAo | m/s | Velocidad | `ao.vmax` | `vmax_ao` | Vmax aortica (m/s) | m/s | Doppler | 🟢 | — | **A** |  |  |
|  | Grad Max | mmHg | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
| **L18-18** | Grad Medio | mmHg | (se escribe a mano) | `ao.gradMedio` | `gmedio_ao` | G. medio (mmHg) | mmHg | Doppler | — | — | **B** | ver L18-18 | enlazar |
|  | VTI TSVI | cm | VTI | `ao.vtiTsvi` | `itv_tsvi` | VTI TSVI (cm) | cm | Doppler | 🟢 | — | **A** |  |  |
| **L18-19** | VTI VAo | cm | VTI | `ao.vtiAo` | `itv_ao` | VTI Vao (cm) | cm | Doppler | — | — | **B** | ver L18-19 | enlazar |
| **L18-20** | Diam jet IAo en TSVI | mm | (se escribe a mano; es una distancia 2D) | `ao.jetDiam` | `ia_jet_diam` | Diam jet IAo en TSVI (mm) | mm | Valvulas | — | — | **B** | ver L18-20 | enlazar |
| **L18-21** | Vena contracta | mm | (se escribe a mano; es una distancia 2D) | `ao.vc` | `ia_vc` | Vena contracta (mm) | mm | Valvulas | — | — | **B** | ver L18-21 | enlazar |
|  | THP IAo | ms | Tiempo | `ao.pht` | `ia_pht` | THP (ms) | ms | Valvulas | 🟢 | — | **A** |  |  |
|  | Severidad IAo | (texto) | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
|  | AVA | cm2 | (calculada, fuera de la tabla de pantalla) | — | `ava_cont` | AVA continuidad (cm2) auto | cm2 | Doppler | — | si | **F** | ver la nota | no aplica |
|  | AVAi (BSA n) | cm2/m2 | (calculada, fuera de la tabla de pantalla) | — | `ava-idx` | AVA indexada (cm2/m2) | cm2/m2 | Doppler | — | si | **F** | ver la nota | no aplica |
|  | DVI | (cociente) | (calculada, fuera de la tabla de pantalla) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
|  | Vol. sistolico | mL | (calculada, fuera de la tabla de pantalla) | — | `hemo_vs` | VS - Vol. sistolico (ml) (auto) | mL | Hemodinamica | — | si | **F** | ver la nota | no aplica |
|  | Vol. sist. indexado (BSA n) | mL/m2 | (calculada, fuera de la tabla de pantalla) | — | `vli-interp` | VLI - volumen latido indexado | mL/m2 | AI / VI | — | si | **F** | ver la nota | no aplica |
|  | Gasto cardiaco (FC n) | L/min | (calculada, fuera de la tabla de pantalla) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |

> **Grad Max** — 4v2 sobre ao.vmax

> **Severidad IAo** — orientativa, derivada del THP

> **AVA** — la app la calcula sola

> **AVAi (BSA n)** — la app la publica en una fila calculada, no en un campo

> **DVI** — la app lo deriva de los dos VTI

> **Vol. sistolico** — la app lo calcula solo y el campo es de solo lectura

> **Vol. sist. indexado (BSA n)** — la app lo publica en una fila calculada

> **Gasto cardiaco (FC n)** — la app lo deriva en Hemodinamica

**Donde vive el mapeo:** `_dopFilas + _DOP_ROT; par por _DOP_BANDA_DE via _medAppCampo`

### Doppler / Tricuspide

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-22** | Onda S' tricuspideo | cm/s | Velocidad | `tri.ondaS` | `s_prime` | S' tricuspideo (cm/s) | cm/s | VD / AD | — | — | **B** | ver L18-22 | enlazar |
| **L18-23** | TRIV (TDI) | ms | Tiempo | `tri.trivTdi` | `dt_triv` | TRIV por Doppler tisular (ms) | ms | Doppler | — | — | **B** | ver L18-23 | enlazar |
|  | Vmax IT | m/s | Velocidad | `tri.vmaxIt` | `vmax_it` | Vmax IT (m/s) | m/s | Doppler | 🟢 | — | **A** |  |  |
|  | G. Max AD-VD | mmHg | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
|  | PSAP (PVC n) | mmHg | (calculada) | — | `psap_calc` | PSAP - auto (mmHg) | mmHg | Doppler | — | si | **F** | ver la nota | no aplica |
| **L18-24** | VTI diastolico tricuspideo | cm | VTI | `tri.vtiVt` | `et_vti_diast` | VTI diastolico tricuspideo (cm) | cm | Valvulas | — | — | **B** | ver L18-24 | enlazar |
| **L18-25** | Gradiente medio ET | mmHg | (se escribe a mano) | `tri.gradMedioVt` | `et_gmedio` | Gradiente medio ET (mmHg) | mmHg | Valvulas | — | — | **B** | ver L18-25 | enlazar |
| **L18-26** | THP tricuspideo | ms | Tiempo | `tri.thpVt` | `et_thp` | THP tricuspideo (ms) | ms | Valvulas | — | — | **B** | ver L18-26 | enlazar |
| **L18-27** | Vmax ET | m/s | Velocidad | `tri.vmaxEt` | `et_e_vmax` | Velocidad pico de E tricuspidea (cm/s) | cm/s | Valvulas | — | — | **C** | ver L18-27 | necesita decision de Maicol |
|  | Grad Max ET | mmHg | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
| **L18-28** | Diam VCI | mm | (se escribe a mano; es una distancia 2D) | `tri.vciDiam` | `vci_diam` | VCI diametro (mm) | mm | VD / AD | — | — | **B** | ver L18-28 | enlazar |
|  | PmAD (VCI) | mmHg | (calculada por pmadEstimar) | — | `pmad` / `pmad_display` | PmAD estimada (mmHg) / PmAD - auto (mmHg) | mmHg | VD / AD / Doppler | — | si | **F** | ver la nota | no aplica |
|  | (insumo) PVC de la tabla | mmHg | (selector 5/10/15 del visor) | `tri.pvc` | `hemo_pvc` | PVC (mmHg) auto <- VCI | mmHg | Hemodinamica | — | — | **F** | ver la nota | no aplica |
| **L18-29** | (insumo) Colapso de la VCI | (opcion) | (selector del visor) | `tri.vciCol` | `vci_col` | Colapso VCI | (opcion) | VD / AD | — | — | **C** | ver L18-29 | necesita decision de Maicol |

> **G. Max AD-VD** — 4v2 sobre tri.vmaxIt

> **PSAP (PVC n)** — la app la calcula sola y el campo es de solo lectura. Y NO son el mismo numero: la PVC de la tabla del visor la elige el medico con los botones 5/10/15 y la del informe se ESTIMA desde la VCI. La propia tabla lo declara

> **Grad Max ET** — 4v2 sobre tri.vmaxEt

> **PmAD (VCI)** — la app la estima sola desde la VCI y los dos campos son de solo lectura. El visor usa el MISMO dueno, pmadEstimar

> **(insumo) PVC de la tabla** — no es una medicion: es un insumo que el medico elige. En la app no se elige, se DERIVA de la VCI, y el campo es de solo lectura

**Donde vive el mapeo:** `_dopFilas + _DOP_ROT; par por _DOP_BANDA_DE via _medAppCampo`

### Doppler / Pulmonar

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-30** | TAP | ms | Tiempo | `pul.tap` | `tvia` | TAP (ms) | ms | VD / AD | — | — | **B** | ver L18-30 | enlazar |
|  | VTI Pulmonar (TSVD) | cm | VTI | `pul.vtiPul` | `vti_tsvd` | VTI TSVD (cm) | cm | VD / AD | 🟢 | — | **A** |  |  |
|  | Diam TSVD | mm | (se escribe a mano; es una distancia 2D) | `pul.diamTsvd` | `tsvd_diametro` | Diam. TSVD (mm) | mm | VD / AD | 🟢 | — | **A** |  |  |
|  | Vmax pulmonar | m/s | Velocidad | `pul.vmaxEp` | `vp_vmax` | Vmax pulmonar (m/s) - Estenosis | m/s | Doppler | 🟢 | — | **A** |  |  |
|  | Grad Max pulmonar | mmHg | (calculada) | — | `vp_gmax` | G. Max pulmonar (mmHg) - auto | mmHg | Doppler | — | si | **F** | ver la nota | no aplica |
| **L18-31** | Vmax proto-diast. IP | m/s | Velocidad | `pul.vmaxIp` | `ip_vmax` | Vmax proto-diast. IP (m/s) | m/s | Doppler | — | — | **B** | ver L18-31 | enlazar |
|  | Grad Max IP | mmHg | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |
| **L18-32** | Vmax telediastolica IP | m/s | Velocidad | `pul.vmaxIpTd` | `ip_vtd` | Vmax telediastolica IP (m/s) | m/s | Doppler | — | — | **B** | ver L18-32 | enlazar |
|  | Vol Eyectivo VD | mL | (calculada) | — | **ninguno** | — | — | — | — | si | **E** | ver la nota | no aplica |

> **Grad Max pulmonar** — la app lo calcula en calcVP. Y NO es de solo lectura: es el campo que este archivo documenta como "el campo auto que se calcula una vez y se queda viejo", asi que escribirlo desde el visor seria meterse justo ahi

> **Grad Max IP** — 4v2 sobre pul.vmaxIp

> **Vol Eyectivo VD** — la app no tiene un campo de volumen eyectivo del VD: lo que deriva de esos dos insumos es el Qp

**Donde vive el mapeo:** `_dopFilas + _DOP_ROT; par por _DOP_BANDA_DE via _medAppCampo`

### Sin asignar

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-33** | Velocidad | m/s | Velocidad (sin campo armado) | `gen.vel` | **ninguno** | — | — | — | — | — | **D** | ver L18-33 | no aplica |
| **L18-34** | Gradiente | mmHg | (calculada sobre la velocidad suelta) | `gen.grad` | **ninguno** | — | — | — | — | si | **D** | ver L18-34 | no aplica |
| **L18-35** | Tiempo | ms | Tiempo (sin campo armado) | `gen.tiempo` | **ninguno** | — | — | — | — | — | **D** | ver L18-35 | no aplica |
| **L18-36** | FC | lpm | FC | `gen.fc` | `ao_fc` | FC (lpm) | lpm | Doppler | — | — | **C** | ver L18-36 | necesita decision de Maicol |
| **L18-37** | VTI | cm | VTI (sin campo armado) | `gen.vti` | **ninguno** | — | — | — | — | — | **D** | ver L18-37 | no aplica |

**Donde vive el mapeo:** `_dopFilasSueltas + _DOP_SUELTAS`

### Simpson / A4C y A2C (monoplanar)

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-38** | VFD | mL | Simpson | — | `vdfvi` | VDFVI (ml) | mL | AI / VI | — | — | **C** | ver L18-38 | necesita decision de Maicol |
| **L18-39** | VFS | mL | Simpson | — | `vsfvi` | VSFVI (ml) | mL | AI / VI | — | — | **C** | ver L18-39 | necesita decision de Maicol |
|  | VEyec | mL | (calculada: VFD - VFS) | — | `vol_lat` / `vauto-vol-lat` | Vol latido (ml) / Volumen latido (ml) auto <- VDFVI - VSFVI | mL | AI / VI | — | si | **F** | ver la nota | no aplica |
| **L18-40** | FEVI | % | (calculada) | — | `fevi` | FEVI (Simpson, %) | % | AI / VI | — | si | **C** | ver L18-40 | necesita decision de Maicol |
|  | VFD, VFS y VEyec indexados | mL/m2 | (calculada: / BSA) | — | `vdfvi-idx-interp, vsfvi-idx-interp, vli-interp` | VDFVI indexado (ml/m2), VSFVI indexado (ml/m2), VLI | mL/m2 | AI / VI | — | si | **F** | ver la nota | no aplica |
|  | VFD parcial (falta la sistole) | mL | Simpson | — | **ninguno** | — | — | — | — | — | **E** | ver la nota | no aplica |

> **VEyec** — la app ya lo calcula sola: vauto-vol-lat es de solo lectura y sale de VDFVI - VSFVI. Escribirlo desde el visor seria publicar un tercer numero al lado de los dos de los que sale

> **VFD, VFS y VEyec indexados** — la app los publica en filas calculadas y no en campos: indexa sola con su propia superficie corporal

> **VFD parcial (falta la sistole)** — es un valor a medio metodo, en cursiva y declarado como parcial: la propia tabla dice que no se integra ni va al PDF

**Donde vive el mapeo:** `_simpFilasParciales` · `_simpFilasTabla / _simpFilasVivas`

### Simpson / Biplano

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-41** | VFD | mL | (calculada: cruce A4C x A2C) | — | `vdfvi` | VDFVI (ml) | mL | AI / VI | — | si | **C** | ver L18-41 | necesita decision de Maicol |
| **L18-42** | VFS | mL | (calculada: cruce A4C x A2C) | — | `vsfvi` | VSFVI (ml) | mL | AI / VI | — | si | **C** | ver L18-42 | necesita decision de Maicol |
|  | VEyec | mL | (calculada: VFD - VFS) | — | `vauto-vol-lat` | Volumen latido (ml) auto <- VDFVI - VSFVI | mL | AI / VI | — | si | **F** | ver la nota | no aplica |
|  | FEVI | % | (calculada) | — | `fevi` | FEVI (Simpson, %) | % | AI / VI | — | si | **A** | ver la nota | dejar como esta |

> **VEyec** — automatico en la app; si se cargan el VFD y el VFS biplanos, este sale solo

> **FEVI** — NO lleva circulo: el gesto es el boton "Integras la FEVI biplano al informe?", que escribe fevi y pone fevi_met en "Simpson biplano". Pregunta antes de pisar un valor cargado. Funciona hoy

**Donde vive el mapeo:** `_simpFilasTabla / _simpFilasVivas; escritura por _simpEscribirFEVI` · `_simpFilasTabla / _simpFilasVivas`

### Volumen AI / A4C y A2C (monoplanar)

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-43** | Vol AI | mL | Volumen AI | — | `ai_vol` | Volumen AI (ml) | mL | AI / VI | — | si | **C** | ver L18-43 | necesita decision de Maicol |

**Donde vive el mapeo:** `_aivFilas; par por _AIV_APP_DE via _medAppCampo`

### Volumen AI / Biplano

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | Vol AI | mL | (calculada: cruce A4C x A2C) | `aiv.bi` | `ai_vol` | Volumen AI (ml) | mL | AI / VI | 🟢 | si | **A** | ver la nota |  |

> **Vol AI** — el unico par que NO sale de las dos tablas de bandas: vive en _AIV_APP_DE, su propia fuente dentro de _medAppCampo

**Donde vive el mapeo:** `_aivFilas; par por _AIV_APP_DE via _medAppCampo`

### Volumen AI

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | Vol AI indexado | mL/m2 | (calculada: / BSA) | — | `ai-idx` | Vol AI indexado (ml/m2) | mL/m2 | AI / VI | — | si | **F** | ver la nota | no aplica |

> **Vol AI indexado** — la app lo publica en una fila calculada; indexa sola

**Donde vive el mapeo:** `_aivFilas; par por _AIV_APP_DE via _medAppCampo`

### Areas

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-44** | Area de AI | cm2 | Area | — | `ai_area` | Area AI (cm2) | cm2 | AI / VI | — | — | **B** | ver L18-44 | enlazar |
| **L18-45** | Area de AD | cm2 | Area | — | `ad_area` | AD area (cm2) | cm2 | VD / AD | — | — | **B** | ver L18-45 | enlazar |
| **L18-46** | Area VD telediastolica | cm2 | Area | — | `vd_area_d` | Area VD telediastolica (cm2) | cm2 | VD / AD | — | — | **B** | ver L18-46 | enlazar |
| **L18-47** | Area VD telesistolica | cm2 | Area | — | `vd_area_s` | Area VD telesistolica (cm2) | cm2 | VD / AD | — | — | **B** | ver L18-47 | enlazar |
|  | FAC VD (%) | % | (calculada por _medFacVD) | — | `vd_fac` | FAC VD (%) auto <- areas | % | VD / AD | — | si | **F** | ver la nota | no aplica |

> **FAC VD (%)** — la app lo calcula solo desde las dos areas y el campo es de solo lectura. Si se enlazan las dos areas, el FAC sale solo

**Donde vive el mapeo:** `panel de _medEstado + _medTablaHTML; _MED_EST_AREA; _medFacVD` · `panel de _medEstado + _medTablaHTML; _MED_EST_AREA`

### Deformacion / Strain VI

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-48** | SGL global | % | Strain VI (dos contornos) | — | `sgl` / `sgl_gls` | SGL (%, negativo) / SGL global (%) | % | AI / VI / SGL | — | si | **C** | ver L18-48 | necesita decision de Maicol |
| **L18-49** | Strain por territorio (seis paredes) | % | Strain VI (dos contornos) | — | **ninguno** | — | — | — | — | si | **D** | ver L18-49 | necesita decision de Maicol |

**Donde vive el mapeo:** `_strResultadoVivo / _strAgregar`

### Deformacion / LARS

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-50** | Reservorio | % | LARS (tres contornos) | — | `lars` / `lars_dop` | LARS - strain AI (%) / LARS (%) | % | AI / VI / Doppler | — | si | **C** | ver L18-50 | necesita decision de Maicol |
| **L18-51** | Conducto | % | LARS (tres contornos) | — | **ninguno** | — | — | — | — | si | **D** | ver L18-51 | no aplica |
| **L18-52** | Contraccion | % | LARS (tres contornos) | — | **ninguno** | — | — | — | — | si | **D** | ver L18-52 | no aplica |

**Donde vive el mapeo:** `_larsCalcular`

### Deformacion / Strain VD

| id | rotulo que ve el medico | uni | herramienta | campo del visor | campo de la app | rotulo de la app | uni | seccion | circ | calc | clase | duda | accion |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **L18-53** | Strain de pared libre | % | Strain VD (dos contornos) | — | `vd_strain_pl` | Strain de pared libre del VD (%) | % | VD / AD | — | si | **C** | ver L18-53 | necesita decision de Maicol |

**Donde vive el mapeo:** `_vdCalcular`

---

## Las dudas, una por una

**L18-1 · 2D / Aorta — Cayado** (clase B, enlazar)

el comentario de _D2_BANDA_FIJA dice que "el cayado, la descendente y la abdominal no tienen campo en la app": es FALSO para esta fila, el campo existe. Lo que no existe es su BANDA en DCM_RANGO/CHM_RANGO, que es de donde el circulo saca el par

**L18-2 · 2D / Aorta — Toracica descendente** (clase B, enlazar)

mismo caso que el cayado: el campo existe y la banda no

**L18-3 · 2D / Aorta — Aorta abdominal** (clase D, necesita decision de Maicol)

censado: no hay ningun campo de aorta abdominal en el formulario

**L18-4 · 2D / VI — SIVs** (clase D, necesita decision de Maicol)

la app no tiene espesor septal SISTOLICO: siv y ppvi son los diastolicos. El visor le da banda fija [3,60]

**L18-5 · 2D / VI — PPs** (clase D, necesita decision de Maicol)

igual que SIVs: la app no tiene pared posterior SISTOLICA

**L18-6 · 2D / VD — VD medio** (clase B, enlazar)

el campo existe y el rotulo es el mismo; lo que no existe es su banda, que es de donde el circulo saca el par. El visor le da banda fija [3,120]

**L18-7 · 2D / VD — VD longitudinal** (clase B, enlazar)

idem VD medio. El comentario explica bien por que NO se le presta la banda de vd_bas [10,70] -el VD longitudinal normal llega a 86 mm-, pero eso no impide enlazarlo con su propia banda

**L18-8 · Doppler / Mitral — THP VM** (clase B, enlazar)

el campo existe. La banda se le quito con razon -le habian prestado la de ia_pht [50,1500] y una mitral normal tiene 30 a 60 ms- pero thp NO tiene banda propia en DCM_RANGO, asi que enlazarlo pide decidir una

**L18-9 · Doppler / Mitral — TRIV** (clase B, enlazar)

declarado en el mapa de MEDIR-5 como el campo del que sale el rotulo. Banda [10,300] disponible

**L18-10 · Doppler / Mitral — TDE** (clase B, enlazar)

declarado en el mapa de MEDIR-5. Banda [40,500] disponible

**L18-11 · Doppler / Mitral — VTI VM** (clase C, necesita decision de Maicol)

DOS candidatos y no son lo mismo: itv_mitral es PULSADO y em_vtimit es CW. El AVM por continuidad del visor usa mit.vtiVm y el de la app usa em_vtimit (CW). Hay que decidir cual es el destino

**L18-12 · Doppler / Mitral — Grad Medio VM** (clase B, enlazar)

banda [1,60] disponible: es la que se le habia prestado por error a ao.gradMedio y que aca SI corresponde

**L18-13 · Doppler / Mitral — Vmax IM** (clase B, enlazar)

banda [1,9] disponible

**L18-14 · Doppler / Mitral — VTI IM** (clase B, enlazar)

banda [20,400] disponible

**L18-15 · Doppler / Mitral — Vmax aliasing** (clase B, enlazar)

declarado en el mapa de MEDIR-5. Banda [5,150] disponible

**L18-16 · Doppler / Mitral — Radio PISA** (clase B, enlazar)

declarado en el mapa de MEDIR-5. Banda [1,30] disponible

**L18-17 · Doppler / Mitral — Vena contracta** (clase B, enlazar)

declarado en el mapa de MEDIR-5. Banda [0,20] disponible

**L18-18 · Doppler / Aortica — Grad Medio** (clase B, enlazar)

el circulo falta por una confusion de campos que el propio comentario declara: se le habia prestado la banda de em_gmedio -el gradiente medio de la estenosis MITRAL- y se la quito. gmedio_ao, que es el campo que corresponde, TIENE banda [1,150]

**L18-19 · Doppler / Aortica — VTI VAo** (clase B, enlazar)

el campo existe y el rotulo es el mismo. La banda se le quito con razon -le habian prestado [2,60] y una estenosis severa pasa de 100 cm- e itv_ao no tiene banda propia, asi que enlazarlo pide decidir una

**L18-20 · Doppler / Aortica — Diam jet IAo en TSVI** (clase B, enlazar)

declarado en el mapa de MEDIR-5; rotulo identico. Sin banda

**L18-21 · Doppler / Aortica — Vena contracta** (clase B, enlazar)

declarado en el mapa de MEDIR-5. Sin banda

**L18-22 · Doppler / Tricuspide — Onda S' tricuspideo** (clase B, enlazar)

declarado en el mapa de MEDIR-5. Banda [1,35] disponible

**L18-23 · Doppler / Tricuspide — TRIV (TDI)** (clase B, enlazar)

declarado en el mapa de MEDIR-5. El dato vive en DOS campos espejados por vdTrivSync -dt_triv en Doppler y vd-triv en VD/AD-, asi que escribir uno alcanza. Sin banda

**L18-24 · Doppler / Tricuspide — VTI diastolico tricuspideo** (clase B, enlazar)

declarado en el mapa de MEDIR-5; rotulo identico. Vive bajo la ESTENOSIS (et_). Sin banda

**L18-25 · Doppler / Tricuspide — Gradiente medio ET** (clase B, enlazar)

declarado en el mapa de MEDIR-5; rotulo identico. Sin banda

**L18-26 · Doppler / Tricuspide — THP tricuspideo** (clase B, enlazar)

declarado en el mapa de MEDIR-5; rotulo identico. Sin banda

**L18-27 · Doppler / Tricuspide — Vmax ET** (clase C, necesita decision de Maicol)

UNIDAD DISTINTA: el visor publica m/s y el campo de la app esta en cm/s, asi que enlazarlo pide un factor 100 -el visor ya tiene ese mecanismo, _DOP_VEL_CMS-. El significado SI coincide: el rotulo de la app aclara "entrada, no el jet de IT", que es la Vmax de la estenosis tricuspidea. Falta la confirmacion de que son la misma medicion

**L18-28 · Doppler / Tricuspide — Diam VCI** (clase B, enlazar)

es el MISMO valor que la fila "VCI" del cajon 2D -son alias por _D2_ALIAS- y ALLA el circulo SI esta. El par existe en _D2_BANDA_DE bajo la clave vci.vci y no en _DOP_BANDA_DE bajo tri.vciDiam, asi que el circulo falta solo en esta puerta

**L18-29 · Doppler / Tricuspide — (insumo) Colapso de la VCI** (clase C, necesita decision de Maicol)

declarado en el mapa de MEDIR-5 como su campo de la app, pero es un SELECTOR y no un numero: el circulo compara y escribe numeros, asi que para esta fila haria falta otro gesto

**L18-30 · Doppler / Pulmonar — TAP** (clase B, enlazar)

el dueno es tvia, en VD/AD, con dt_tap como espejo por dtTapSync. Sin banda

**L18-31 · Doppler / Pulmonar — Vmax proto-diast. IP** (clase B, enlazar)

rotulo identico, tomado de la app palabra por palabra en MEDIR-2. Sin banda en DCM_RANGO -declarado en M3-b-, asi que enlazarlo pide decidir una o saltear la banda

**L18-32 · Doppler / Pulmonar — Vmax telediastolica IP** (clase B, enlazar)

rotulo identico. Mismo caso de banda que la proto-diastolica

**L18-33 · Sin asignar — Velocidad** (clase D, no aplica)

fila de rescate: se llena por descarte cuando no se armo un destino. Una velocidad suelta no tiene UN campo equivalente, depende de que se midio

**L18-34 · Sin asignar — Gradiente** (clase D, no aplica)

idem

**L18-35 · Sin asignar — Tiempo** (clase D, no aplica)

idem

**L18-36 · Sin asignar — FC** (clase C, necesita decision de Maicol)

esta es la unica de las cinco genericas que tiene UN campo claro, y encima el visor ya LEE ao_fc para el gasto cardiaco. Hay que decidir si la fila generica pasa a ser un destino con circulo

**L18-37 · Sin asignar — VTI** (clase D, no aplica)

fila de rescate; un VTI suelto no dice de que valvula es

**L18-38 · Simpson / A4C y A2C (monoplanar) — VFD** (clase C, necesita decision de Maicol)

el campo existe y la unidad coincide, pero la fila es MONOPLANAR por ventana y vdfvi es GENERICO: la app no tiene ningun campo especifico del A4C ni del A2C, censado. Escribir un monoplanar ahi lo publica en el informe firmado como si fuera el biplano. Ya declarado en L17-e

**L18-39 · Simpson / A4C y A2C (monoplanar) — VFS** (clase C, necesita decision de Maicol)

mismo caso que el VFD monoplanar

**L18-40 · Simpson / A4C y A2C (monoplanar) — FEVI** (clase C, necesita decision de Maicol)

el campo existe pero su selector fevi_met solo ofrece "Simpson biplano", "Teicholz" y "Visual": no hay opcion monoplanar, asi que un monoplanar escrito ahi sale rotulado como biplano. Ya declarado en L17-e

**L18-41 · Simpson / Biplano — VFD** (clase C, necesita decision de Maicol)

aca el metodo SI es el que vdfvi espera, asi que el obstaculo del monoplanar no aplica. Lo que falta es el gesto: la integracion de Simpson escribe SOLO fevi -medido, nadie en el visor escribe vdfvi, vsfvi ni vol_lat-

**L18-42 · Simpson / Biplano — VFS** (clase C, necesita decision de Maicol)

mismo caso que el VFD biplano

**L18-43 · Volumen AI / A4C y A2C (monoplanar) — Vol AI** (clase C, necesita decision de Maicol)

la decision vigente es NO enlazar el monoplanar: ai_vol espera el BIPLANO, que es el metodo recomendado. Hay que confirmar si se quiere permitir cargar el monoplanar o si se deja asi

**L18-44 · Areas — Area de AI** (clase B, enlazar)

rotulo practicamente identico y banda [2,80] disponible en CHM_RANGO. El comentario de _MED_EST_AREA declara que esto NO escribe ningun campo, pero eso es una invariante de MEDIR-2, no una ausencia de campo

**L18-45 · Areas — Area de AD** (clase B, enlazar)

banda [2,80] disponible

**L18-46 · Areas — Area VD telediastolica** (clase B, enlazar)

el rotulo del visor es el de la app palabra por palabra -lo dice su propio comentario-. Banda [2,80] disponible

**L18-47 · Areas — Area VD telesistolica** (clase B, enlazar)

idem. Banda [1,70] disponible

**L18-48 · Deformacion / Strain VI — SGL global** (clase C, necesita decision de Maicol)

el campo existe -espejado en dos puertas, con banda [-40,0]- pero el panel declara que este metodo "no es equivalente al speckle tracking automatico" y que "no se integra al informe firmado". Enlazarlo es levantar esa declaracion, y eso lo decide el medico

**L18-49 · Deformacion / Strain VI — Strain por territorio (seis paredes)** (clase D, necesita decision de Maicol)

la app no tiene campos por territorio: lo que tiene es el bull's eye de 17 segmentos, que guarda sus valores por otra via -las claves strain_sgl y strain_sgl_num de campos- y no por un input con id

**L18-50 · Deformacion / LARS — Reservorio** (clase C, necesita decision de Maicol)

mismo caso que el SGL: el campo existe -espejado en dos puertas- y el panel declara que no se integra al informe firmado

**L18-51 · Deformacion / LARS — Conducto** (clase D, no aplica)

la app solo tiene el RESERVORIO; el conducto y la contraccion no tienen campo. Lo dice el propio panel: "solo el reservorio tiene valor de referencia publicado"

**L18-52 · Deformacion / LARS — Contraccion** (clase D, no aplica)

idem conducto

**L18-53 · Deformacion / Strain VD — Strain de pared libre** (clase C, necesita decision de Maicol)

el campo existe con el MISMO significado -pared libre, no global- pero el panel declara que no es equivalente al speckle tracking y que no se integra al informe firmado. Sin banda

---

## Los casos de campo generico o automatico

Esta es la seccion aparte que el pedido pide: las **15 filas de clase F** mas los volumenes del
VI y de la auricula izquierda. Son **dos motivos distintos** y conviene no mezclarlos.

### 1 · El campo de la app es AUTOMATICO: no se debe escribir desde el visor (clase F, 15 filas)

| fila del visor | campo de la app | por que no |
|---|---|---|
| Doppler / Mitral · AVM por THP | `avm_thp` | la app lo calcula sola y el campo es de solo lectura |
| Doppler / Mitral · AVM por continuidad | `avm_cont` | la app lo calcula sola |
| Doppler / Aortica · AVA | `ava_cont` | la app la calcula sola |
| Doppler / Aortica · AVAi (BSA n) | `ava-idx` | la app la publica en una fila calculada, no en un campo |
| Doppler / Aortica · Vol. sistolico | `hemo_vs` | la app lo calcula solo y el campo es de solo lectura |
| Doppler / Aortica · Vol. sist. indexado (BSA n) | `vli-interp` | la app lo publica en una fila calculada |
| Doppler / Tricuspide · PSAP (PVC n) | `psap_calc` | la app la calcula sola y el campo es de solo lectura. Y NO son el mismo numero: la PVC de la tabla del visor la elige el medico con los botones 5/10/15 y la del informe se ESTIMA desde la VCI. La propia tabla lo declara |
| Doppler / Tricuspide · PmAD (VCI) | `pmad` / `pmad_display` | la app la estima sola desde la VCI y los dos campos son de solo lectura. El visor usa el MISMO dueno, pmadEstimar |
| Doppler / Tricuspide · (insumo) PVC de la tabla | `hemo_pvc` | no es una medicion: es un insumo que el medico elige. En la app no se elige, se DERIVA de la VCI, y el campo es de solo lectura |
| Doppler / Pulmonar · Grad Max pulmonar | `vp_gmax` | la app lo calcula en calcVP. Y NO es de solo lectura: es el campo que este archivo documenta como "el campo auto que se calcula una vez y se queda viejo", asi que escribirlo desde el visor seria meterse justo ahi |
| Simpson / A4C y A2C (monoplanar) · VEyec | `vol_lat` / `vauto-vol-lat` | la app ya lo calcula sola: vauto-vol-lat es de solo lectura y sale de VDFVI - VSFVI. Escribirlo desde el visor seria publicar un tercer numero al lado de los dos de los que sale |
| Simpson / A4C y A2C (monoplanar) · VFD, VFS y VEyec indexados | `vdfvi-idx-interp, vsfvi-idx-interp, vli-interp` | la app los publica en filas calculadas y no en campos: indexa sola con su propia superficie corporal |
| Simpson / Biplano · VEyec | `vauto-vol-lat` | automatico en la app; si se cargan el VFD y el VFS biplanos, este sale solo |
| Volumen AI · Vol AI indexado | `ai-idx` | la app lo publica en una fila calculada; indexa sola |
| Areas · FAC VD (%) | `vd_fac` | la app lo calcula solo desde las dos areas y el campo es de solo lectura. Si se enlazan las dos areas, el FAC sale solo |

⚠️ **`vp_gmax` es el unico de estos que NO es de solo lectura**, y es justo el que este repositorio
ya documenta como «el campo auto que se calcula una vez y se queda viejo». Escribirle el gradiente
maximo pulmonar desde el visor seria meterse exactamente ahi.

⚠️ **Y hay un camino gratis que vale la pena ver:** si se enlazan las **dos areas del VD**
(L18-46 y L18-47), el **FAC VD** de la app sale solo, porque `vd_fac` es de solo lectura y se
calcula de esas dos. Lo mismo con el **volumen latido**: cargando el VFD y el VFS biplanos,
`vauto-vol-lat` sale solo. En los dos casos **no hace falta ningun circulo para el derivado**.

### 2 · El campo de la app es GENERICO y la fila del visor es especifica de una ventana

Es el caso de los **volumenes del VI** y del **volumen de la auricula izquierda**, y es el que la
orden pide cubrir con cuidado. Lo que esta medido:

- El Simpson del visor publica un monoplanar **por ventana apical** (A4C y A2C) mas el cruce
  **biplano**. Los campos de la app —`vdfvi`, `vsfvi`, `vol_lat` y `fevi`— son **genericos**: no
  existe un solo campo del A4C ni del A2C en todo el formulario, censado sobre los 1138 controles.
- `fevi` se rotula **«FEVI (Simpson, %)»** y su selector `fevi_met` ofrece solo **«Simpson
  biplano»**, **«Teicholz»** y **«Visual»**: no hay opcion monoplanar. Un monoplanar escrito ahi
  sale en el informe firmado **rotulado como biplano**.
- Por eso la **FEVI biplana** si tiene camino y es el unico que existe hoy: `_simpEscribirFEVI`
  escribe `fevi` **y pone `fevi_met` en «Simpson biplano»**, preguntando antes de pisar un valor
  cargado. Lo dispara el boton «Integras la FEVI biplano al informe?».
- **Los volumenes biplanos NO tienen camino**, y esto es una medicion y no una lectura: en todo el
  bloque del visor **nadie** escribe `vdfvi`, `vsfvi` ni `vol_lat`.
- El **volumen de la AI** resuelve el mismo problema al reves y por eso funciona: el circulo esta
  **solo en la fila del biplano**, porque `ai_vol` espera justamente el biplano. El monoplanar
  queda deliberadamente sin circulo, en cursiva y marcado «parcial».

**La asimetria que queda, dicha:** el volumen de la AI tiene la regla bien puesta —el circulo en
el metodo que el campo espera— y los volumenes del VI no tienen ninguna. Cerrar esto es, en
rigor, **una sola decision**: si el biplano del Simpson puede escribir `vdfvi` y `vsfvi` igual que
ya escribe `fevi`.

---

## Los enlaces que parecen incorrectos, y los que faltan por una confusion de campos

Esto es lo que el pedido pide reportar aparte. **Ninguno de los 26 circulos que existen apunta a
un campo equivocado ni a una unidad equivocada**, y esto se comprobo fila por fila y no de
memoria: los 26 resuelven a un campo que existe en el DOM, **ninguno** es de solo lectura, y la
unidad del visor y la del campo coinciden en los 26. Lo que hay son **cuatro cosas raras**, y
tres son de documentacion.

**1 · Un comentario del codigo afirma que tres campos no existen, y dos existen.**
`_D2_BANDA_FIJA` dice, textual, que «el cayado, la descendente y la abdominal no tienen campo en
la app». Medido: **`diam_cayado`** («Diam cayado (mm)») y **`diam_ao_toracica`** («Diam Ao
toracica descendente (mm)») existen los dos, en AI/VI y en mm. La **abdominal** si es cierto que
no tiene campo. Lo que las tres no tienen es **banda**, que es otra cosa — y es de donde el
circulo saca el par. Son L18-1, L18-2 y L18-3.

**2 · El gradiente medio aortico perdio su circulo por una confusion de campos.** El comentario
de `_DOP_BANDA_DE` cuenta que a `ao.gradMedio` le habian prestado la banda de **`em_gmedio`**, que
es el gradiente medio de la **estenosis mitral** —por eso rechazaba una aortica normal de 0,3
mmHg—, y se la quitaron. Pero el campo que corresponde es **`gmedio_ao`** («G. medio (mmHg)», en
Doppler), y **ese si tiene banda: [1, 150]**. O sea que el circulo se puede poner sin decidir
ningun numero nuevo. Es **L18-18**, y es el mas barato de los 30.

**3 · El mismo valor tiene circulo en una puerta y no en la otra.** El diametro de la VCI se
dibuja en dos filas que son **alias** —«VCI» en el cajon 2D y «Diam VCI» en el Doppler
tricuspideo— y es **un solo valor**. El par vive en `_D2_BANDA_DE` bajo `vci.vci` y **no** en
`_DOP_BANDA_DE` bajo `tri.vciDiam`, asi que el circulo aparece en la fila 2D y falta en la del
Doppler. Es **L18-28**. Los otros dos alias —el **Diam TSVI** y el **Diam TSVD**— tienen circulo
en las **dos** puertas, asi que este es el unico desparejo de los tres.

**4 · La PSAP del visor y la del informe no son el mismo numero, y esta bien que no lo sean.** La
PVC de la tabla del visor **la elige el medico** con los botones 5/10/15; la del informe se
**estima desde la VCI** (`hemo_pvc`, de solo lectura). La propia tabla del visor lo declara en su
pie. No es un defecto: es lo que hace que la fila lleve la PVC **dentro del rotulo**.

---

## Lo que no hace falta y por que

No se corrieron ni la bateria de casos ni el barrido de mutaciones, **y es porque no cambio una
linea de codigo**: `index.html` tiene el mismo md5 (`2224da23`), las mismas 199.814 lineas y los
mismos 14.381.188 bytes con los que se abrio la tanda. Los unicos archivos nuevos son este
documento y su CSV, mas una linea de enlace en `docs/PENDIENTES.md`.
