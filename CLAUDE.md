# EcoSmart — reglas de trabajo
<!-- L1:INDICE -->

## Donde esta cada cosa

**`CLAUDE.md` es corto a proposito.** Tiene las reglas fijas del medico, la tabla de mapas,
el protocolo de verificacion, las trampas conocidas, el flujo de trabajo, SEGURIDAD, la
tabla de Procedencia y el «Estado vigente» de las **tres ultimas tandas** (PANT-22,
PANT-21 y PANT-20), que es lo que la proxima sesion necesita para medir. El historial
anterior salio a `docs/archivo/` en la tanda **LIMPIEZA-1** (2026-11-08), textual y en su
orden original: no se resumio, no se reescribio y no se borro una linea.

| archivo | que tiene | como se usa |
|---|---|---|
| `CLAUDE.md` (este) | reglas, mapas, protocolo, trampas, Procedencia y las tres ultimas tandas | **se lee entero**: es el unico |
| `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` | las secciones de tanda cerradas que estaban aca —de PANT-19 hacia atras y de TGA a VAL-PPT— | `grep -nE "^### "` y `sed -n` por rango |
| `docs/archivo/PENDIENTES_CERRADOS.md` | los items de `docs/PENDIENTES.md` que su propio texto declara cerrados, con su fecha y su tanda | `grep -rn "<id>" docs/archivo/` |
| `docs/PENDIENTES.md` | todo lo **abierto** y toda **decision del medico** pendiente | `grep -n` por id o titulo |
| `docs/INVENTARIO_LIMPIEZA_L1.md` | el mapa del reparto y el **manifiesto** con las lineas originales de cada bloque | `grep -n` |
| `docs/HISTORIAL_CLAUDE.md` y `docs/historial/` | las bitacoras mas viejas, de antes de esas dos mudanzas | `grep -n` por titulo |

⚠️ **Los cinco archivos de abajo NO se leen enteros**: son cientos de miles de tokens
entre todos y leer uno solo desborda la ventana. Se busca con
`grep -n` por id, por titulo de encabezado o por tema, y se leen 20-80 lineas con
`sed -n "a,bp"`. Es la misma regla que la «Regla de oro» de abajo fija para
`docs/historial/`, aplicada a lo que esta tanda movio.

```bash
grep -nE "^### " docs/archivo/CLAUDE_HISTORIAL_TANDAS.md   # que tandas hay archivadas
grep -rn "P17b-" docs/PENDIENTES.md docs/archivo/          # un id, en los dos lugares
```

---

<!-- /L1:INDICE -->

## Regla de oro: no leas los archivos largos enteros

**NUNCA leas `docs/historial/` ni `CEIBO_SESSION.md` completos.** El historial son 1,76 MB /
25.113 líneas: solo ese archivo es ~440k tokens, más del doble de la ventana. Se busca con
`grep -n` por título de encabezado y se leen 20-80 líneas con `sed -n 'a,bp'`.
Para orientarte, generá primero un índice de encabezados a `/tmp` y leé el índice:

```bash
grep -nE '^#{1,4} ' docs/historial/CLAUDE_historial_2026-10-01.md > /tmp/idx.txt
```

### Según la tarea, leé este archivo

**Dos reglas que ahorran la mayor parte del contexto:**
- **Antes de leer `index.html` para ubicar una función, abrí el mapa del área.** Está por nombre de
  función y constante, no por línea; grepear a ciegas un archivo de 90.000 líneas cuesta turnos.
- **Antes de leer un PDF de una guía, mirá `docs/fuentes/FUENTES.md`. Si el dato ya está verificado,
  no lo releas.**

| Si la tarea es… | Leé |
|---|---|
| Qué falta hacer / próximo paso | `docs/PENDIENTES.md` |
| **Ubicar un cálculo de severidad, un corte o una banda** | `docs/mapa/valvulas.md` |
| **Tocar un CORTE de la estenosis AÓRTICA**: las seis variables, la regla del peor, el cuadro de referencias o el cableado del AVA por planimetría | `docs/mapa/aortica-cortes.md` |
| **Tocar la función diastólica del VI**: el cuadro, la ventana 🧭 o los tres algoritmos | `docs/mapa/diastolica.md` |
| **Tocar el AVISO DE EXCLUSIONES MITRALES de la diastólica, o la disfunción sistólica del VD en el LABORATORIO**: los disparadores, la referencia por guía, la columna `DisfSist_VD` o el LARS por magnitud | `docs/mapa/exclusiones-laboratorio-vd.md` |
| **Tocar la ASE/EACVI 2016 en ritmo sinusal**: la Figura 8A, la 8B o el corte de FEVI | `docs/mapa/diastolica-ase2016.md` |
| **Tocar el S/D venoso pulmonar, el LARS, los suplementarios de la ASE 2025, el E/e′ por sitio de la ASE 2016, los rótulos del cuadro o el rojo del E/e′** | `docs/mapa/diastolica-complementarios.md` |
| **Tocar el COLOR de un esquema que va al PDF, el ⓘ de una pregunta del panel de Evidencia, el REPARTO en dos columnas de una Evidencia de más de 6 preguntas, o las FRASES del informe de la transposición** | `docs/mapa/pant2-correcciones.md` |
| **Tocar un DIAGRAMA DE FLUJO de la ventana 🧭** (BSE 2024, ASE 2025 en ritmo sinusal o en FA, ASE/EACVI 2016 8A y 8B): los planos, el motor del SVG, el umbral de ancho o la tabla compacta | `docs/mapa/diastolica-diagrama.md` |
| **Tocar la GRILLA del Doppler mitral**: el orden de los 16 campos —**las columnas 2 y 3 están intercambiadas desde el Y3f2**—, el Tab por columnas, los puntos de corte o el selector del S/D | `docs/mapa/doppler-mitral-grilla.md` |
| **Tocar el BORRADO de una lesión valvular**: el retiro del grado, quién prendió una pastilla, los dos métodos de la IM, la continuidad de la IT, el grado de cada fila o **la salida temprana de `calcTHP`** | `docs/mapa/valvulas-borrado.md` |
| **Tocar el TIPO DE IM o el CARPENTIER de la mitral, o el STRAIN DE PARED LIBRE DEL VD**: la fila de tres campos y su ancho derivado del botón, la sincronía con el ETE y su guarda asimétrica, las tres voces del Carpentier, el paréntesis del informe o los cortes del strain | `docs/mapa/aj5-mitral-tipoim-carpentier.md` |
| **Tocar la PANTALLA de las dos lesiones MITRALES**: las tres columnas de la insuficiencia, las casillas automáticas, el cuadro de referencias en tres bloques, la columna 2 de la estenosis, el mecanismo de los globos ⓘ o **el aviso de fibrilación auricular de la continuidad** | `docs/mapa/valvulas-mitral-pantalla.md` |
| **Tocar la PANTALLA de las insuficiencias AÓRTICA o TRICUSPÍDEA**: sus columnas, las cinco casillas automáticas, las once tarjetas ⓘ, el rótulo THP o el color de los avisos | `docs/mapa/valvulas-ia-it-pantalla.md` |
| **Tocar un criterio de PRÓTESIS mitral o aórtica**: la Tabla 11, el AEO en tres tramos, el THP directo, el PPM de la Tabla 7, el badge del AVA aórtico, las tarjetas nativa-prótesis o el rótulo AEO | `docs/mapa/protesis-valvular.md` |
| **Tocar el TIEMPO DE EYECCIÓN o el AT/ET de la prótesis AÓRTICA, la nota del AT, la tarjeta de severidad protésica, la TAVI graduada, el DESAJUSTE que no se escribe con una estenosis, o el estado visual del botón «Severidad»** | `docs/mapa/pant18-protesis-aortica.md` |
| **Tocar el REPINTADO de la cápsula aórtica al elegir el modelo, el ÁREA EFECTIVA frente a la del modelo EN LA TAVI, la CONDICIÓN DE 1 DESVÍO del desajuste, la frase «con posible estenosis», el DESAJUSTE que apaga «normofuncionante», la MITRAL sin conclusión por fila, las CUATRO DECLARACIONES de criterio propio o los DOS TEXTOS del 3D de congénitas** | `docs/mapa/pant26-protesis-aortica-mitral.md` |
| **Tocar el CATÁLOGO DE MODELOS Y TAMAÑOS de prótesis** —el botón «Modelo y tamaño» de la aórtica, las tres tablas de datos (A4 quirúrgica, A1/A2/A3 de TAVI y A5 mitral), los valores esperados, la EOA indexada predicha, lo medido con su diferencia en desviaciones estándar, o la EOA frente a la del modelo en la tarjeta de severidad— | `docs/mapa/pant19-catalogo-protesis.md` |
| **Tocar el PPM aórtico del informe, el voto de los cuatro criterios de obstrucción de la prótesis mitral o los dos retiros del gradiente medio** (tandas Z, Z5 y Z6) | `docs/mapa/protesis-z-z5-z6.md` |
| **Tocar la FUGA PARAVALVULAR de una prótesis QUIRÚRGICA**, aórtica o mitral: el motor único, los tres campos nuevos, la marca de origen o por qué la mitral no ofrece extensión circunferencial | `docs/mapa/protesis-fuga-pvl.md` |
| **Tocar la PLASTIA, el TEER o la TAVI de una válvula** —sus opciones, su graduación, los tres globos de Válvulas, su línea en el papel, sus símbolos en el dibujo del posoperatorio—, **las etiquetas del TEER fuera del papel**, o **el PPT del banco de imágenes**: la regla de disposición por área, el número opcional, la inicial, la final o el bucle con varios videos | `docs/mapa/valppt-opciones-ppt.md` |
| **Buscar un CORTE o una BANDA de plausibilidad** de cualquier válvula, con su fuente | `docs/mapa/valvulas-constantes.md` |
| **Tocar la MARCA DE MANUAL de una pastilla, el selector binario de la estenosis mitral, el VIOLETA de «Significativa», el VTI de entrada tricuspídeo, la CASILLA DE PISA de «Incluir en el informe» o lo que «Nuevo estudio» deja vivo** | `docs/mapa/valvulas-manual-binario.md` |
| **Tocar la COARTACIÓN en el papel** —el dueño único `coaPapel`, la aposición de la situación, el recuadro «Según la guía» del PDF o la fila del PPT—, **el guardado de los DIAGRAMAS con el estudio**, el valor por omisión de «Guardar imágenes con los estudios», **la ✕ que sobrevive (`noPdf`)**, **la orejuela que «a veces salía y a veces no»**, el ⓘ de la fila de miniaturas, **los tres ⓘ del TRIV** o el BARRIDO del papel | `docs/mapa/aj2-coartacion-diagramas.md` |
| **Tocar el VALOR ESPERADO de los senos de Valsalva** —la ecuación de Devereux 2012 con su dueño único, la superficie de DuBois frente a `getBSA`, la línea de pantalla, la oración del informe y del PDF, o los cinco bloques con las tres posturas en el globo y en Referencias—, **las TRES COLAS del bloque de bajo flujo / bajo gradiente** que salieron del papel, o el **folio e165 del cor triatriatum** | `docs/mapa/pr5-esperado-senos-devereux.md` |
| **Tocar un CORTE DE SEGMENTO AÓRTICO de la Figura 5** —la unión sinotubular o la aorta ascendente por sexo, la frase «por encima del límite superior de lo normal», el chip del cayado y la descendente con su globo, la coartación en el EN SUMA, los tres textos de su pantalla, o los cinco umbrales de la Tabla 68 con sus nueve factores en tres estados | `docs/mapa/ao2-segmentos-bicuspide.md` |
| **Tocar las CÚSPIDES de la bicúspide, sus SEIS dibujos o la animación de la apertura** | `docs/mapa/vab-cuspides-dibujos.md` |
| **Tocar el CRITERIO DE DILATACIÓN DE LA RAÍZ AÓRTICA** —el corte por sexo, el índice de dimensión aórtica, el dueño `aoSegRef`/`aoSegIda`/`aoSegDil`, el globo ⓘ, el cruce entre las pantallas de BICÚSPIDE y de COARTACIÓN, o lo que la tanda AJ4 tocó de la Evidencia de la VAB | `docs/mapa/aj4-raiz-aortica.md` |
| **Tocar la SINCRONIZACIÓN de los dos campos de la raíz aórtica, el grado «sin sexo cargado», el voto del índice en el papel, las dos líneas nuevas del ⓘ de la raíz, los tres arreglos de pantalla de la tanda G o su sonda sistemática** | `docs/mapa/g-raiz-aortica.md` |
| **Tocar una AORTOPATÍA —Marfan, Loeys-Dietz, Turner, ACTA2, Ehlers-Danlos vascular—, la COARTACIÓN, el texto de la VAB o el MOTOR DE EVIDENCIA DE AORTA**: la tabla y el folio de cada síndrome, el corte de dilatación con su dueño, el cuestionario o las recomendaciones por debajo de 45 mm | `docs/mapa/aorta-aortopatias-evidencia.md` |
| **Tocar la TARJETA de criterios de MARFAN**: el score sistémico del Box 2 con sus trece rasgos, las siete reglas del Box 1 con su asterisco, los diecinueve campos guardados y su guardería, el cuadro «Conducta aórtica» con su globo, o la FIGURA que se transforma | `docs/mapa/marfan1-ghent.md` |
| **Tocar la PANTALLA de Marfan o su tarjeta**: las dos columnas de campos, las tres bandas de la tarjeta, los CUATRO globos con el glifo estándar y las diecinueve definiciones agrupadas por zona, el puntaje de la opción elegida, las reglas en una línea, la conclusión en cuatro filas con la pastilla sin indicaciones, o el **Z de la raíz aórtica** y por qué el calculado no existe | `docs/mapa/marfan2-pantalla-z.md` |
| **Tocar un CORTE o un OPERADOR del VD, de la AD, de la VCI o de la RAÍZ AÓRTICA**: la Tabla 1 de la ASE 2025, su evaluador, los cuatro grados de cada parámetro o el «40 mm o más» del seno | `docs/mapa/corazon-derecho-ase2025.md` |
| **Tocar algo que la TANDA AJUSTES-1 movió** (30/10): el rótulo del cactus, la nota de complejidad retirada del papel, la pastilla de la orejuela sin veredicto, el recuadro del Doppler que no se dibuja sin velocidad; el dibujo de la orejuela JUNTO a su tabla en el PDF o con su resumen al lado; la VAB con su resumen al costado; el EN SUMA nombrando la bicúspide; la cita de la ASE 2025 de la frase del gradiente; o la FILA DE MINIATURAS de lo que va al PDF | `docs/mapa/aj1-orejuela-pdf-ensuma.md` |
| **Tocar algo de la tanda AJ1**: los cortes del VD de la versión de MAYO, el strain de pared libre sin sexo, la coartación reparada, el índice de dimensión aórtica, el Ehlers-Danlos del EN SUMA, el corte alternativo de la IM secundaria o el flujo reverso de la aorta descendente | `docs/mapa/aj1-ajustes.md` |
| **Tocar el VENTRÍCULO DERECHO**: sus TRES columnas de campos, el orden del cuadro de referencias, la disfunción sistólica, la pared graduada, el Tei, la FEVD, la relación VD/VI o el Qp | `docs/mapa/vd-derecho.md` · la tanda G1 en `docs/mapa/vd-g1-columnas.md` |
| **Tocar algo que la TANDA CORRECCIONES movió** (30/10): el informe de la orejuela sin veredicto de aptitud, el corte ÚNICO de 75 ms del TRIV con las tres formas de la frase de elementos a favor de HTP, la grilla de VD/AD en tres columnas de SEIS, la raíz leída en Marfan, «Incluir en el PDF» independiente de Config, o el dibujo de la orejuela portado de la demo | `docs/mapa/cor-correcciones.md` |
| **Tocar el RESULTADO del strain del VD en Referencias, el TRIV tricuspídeo por sus dos puertas, el recálculo al cargar el SEXO, o la raíz aórtica sin sexo en el papel y el valor del índice en su pastilla** | `docs/mapa/y-vd-sexo-aorta.md` |
| **Tocar la casilla de la FAC, la mudanza del DIÁMETRO DE LA ARTERIA PULMONAR o el selector de VD/VI** (la tanda G3, partida a archivo propio) | `docs/mapa/vd-g3-campos.md` |
| **Tocar una TARJETA ⓘ de AD/VCI, del VD o de la AORTA, el NOMOGRAMA de los senos de Valsalva, o sus entradas de Referencias** | `docs/mapa/evidencia-derecho-aorta.md` |
| **Tocar el cociente TAPSE/PSAP o el color del aviso del Tei** (el DIÁMETRO DE LA ARTERIA PULMONAR se mudó al VD en el G3) | `docs/mapa/tapse-psap-ap.md` |
| **Tocar la RELACIÓN VD/VI**: el campo numérico, el selector de tramo, las cuatro reglas que los sincronizan, la función dueña o cualquiera de sus CUATRO lectores | `docs/mapa/vd-vi-selector.md` |
| **Tocar la pestaña REFERENCIAS**: las NUEVE pestañas principales y su reparto, el buscador con su rótulo de sección, el botón «Ver referencia» de las tarjetas ⓘ o la TABLA DE CIRUGÍA AÓRTICA | `docs/mapa/referencias-subpestanas.md` |
| **Tocar la entrada «ASOCIACIONES Y SÍNDROMES» de Referencias** —sus dos tablas, su envoltorio de celular, su reparto— **o uno de los QUINCE RESÚMENES de congénitas**: el molde de `ref-miocard`, el techo de 849 caracteres y 7 viñetas, qué sección quedó afuera y las dos reglas de folio | `docs/mapa/pant36-asociaciones-resumenes.md` |
| **Tocar un CUESTIONARIO de Evidencia de congénitas** —el ductus, la coartación, la Fallot reparada del VD, la estenosis pulmonar, la conclusión de la bicúspide, la miocardiopatía hipertrófica obstructiva o la VENTANA AORTOPULMONAR—, **o el COLOR AL TOCAR una estructura del corazón maestro** | `docs/mapa/pant17-evidencia-congenitas.md` |
| **Tocar la EVIDENCIA DE PRÓTESIS —aórtica, mitral, tricúspide o pulmonar—, el ORDEN de una sección de prótesis o el BLOQUE DE CAUSAS del gradiente alto**: `ordenProt`, `_indCausas`, qué guía rige cada válvula, qué causa se marca sola y por qué la tricúspide y la pulmonar no llevan bloque | `docs/mapa/pant21-evidencia-protesis.md` |
| **Tocar el INTERRUPTOR de una sección de Evidencia de un SECTOR AVANZADO** —el ayudante `_indSectorIncluido`, la propiedad `av`, las trece secciones y su clave, por qué el panel no necesita repintado— **o un TEXTO de la Evidencia o de Referencias que comparaba dos fuentes** | `docs/mapa/pant22-evidencia-sectores.md` |
| **Tocar uno de los CATORCE textos que el médico reescribió en PANT-27** —las siete notas de la estenosis mitral, la entrada de sangrado de Fontan, el último párrafo del globo de la calculadora de TAVI, el bloque del reverso diastólico de la ficha `ref-ia` o la oración de la cirugía ante el trombo protésico grande— | `docs/mapa/pant27-textos-evidencia.md` |
| **Tocar el panel de Evidencia: agregar una cita, una sección o un sub-bloque** | `docs/mapa/panel-evidencia.md` · la anatomía de una sección, su catálogo y los dos procedimientos en `docs/mapa/panel-evidencia-secciones.md` |
| **Tocar un TEXTO de la pantalla de Evidencia o de una ficha de Referencias**: las OCHO secciones compactas y su orden, qué nota va al ⓘ y qué va a `FUENTES.md`, la cita única al final del bloque, `_popNotas`, el mensaje del Forrester y su frontera con el informe, o las tres fichas tocadas | `docs/mapa/a-evidencia-textos.md` |
| **Tocar el REGISTRO DE CITAS del panel**: `IND_REFS`, el marcador `ecosmart`, el allowlist `IND_REF_IDX` o la numeración por sección | `docs/mapa/panel-evidencia-citas.md` |
| **Agregar un TÉRMINO al glosario del panel (el ⓘ con tarjeta)** | `docs/mapa/panel-evidencia-terminos.md` |
| **Tocar la TABLA DE SIGNOS de HTP, la compuerta del informe con la VRT «no medible», las dos hojas del PDF de HTP y HF-PEFF, el cálculo de «provisoria» o sus dos secciones de Evidencia** | `docs/mapa/htp-hfapeff.md` |
| **Tocar el CARTEL DE PÉPTIDOS del HFA-PEFF, su puntaje o el plan Básico/Avanzado**: el espejo del péptido, el ritmo que se lee, los cortes por tipo o por qué `showTab` no chequea el plan | `docs/mapa/hfapeff-peptidos.md` |
| **Tocar un CRITERIO o un CORTE del puntaje HFA-PEFF**: la tabla contra el original, las tres contradicciones del artículo, la PSAP o el operador del IMVI | `docs/mapa/hfapeff-criterios.md` |
| **Tocar los VOLÚMENES del VI en AI/VI**: el VSFVI automático, el volumen latido automático, quién lee el VSFVI, o el GASTO CARDÍACO del PDF y su frecuencia cardíaca | `docs/mapa/vi-volumenes-automaticos.md` |
| **Tocar un CUADRO DE DATOS del PDF** —los doce, su orden, la grilla de tres, las líneas de válvula dentro de cada cuadro, el asterisco de la aorta— **o el botón «Cuadros» del Informe** con su tarjeta, su punto de aviso y su arrastre con el dedo | `docs/mapa/cuadros-pdf-tarjeta.md` |
| **Tocar el TEXTO «TIPO WORD»** —su orden de secciones, la regla de completitud, de dónde sale cada valor—, **los DOS BOTONES DE COPIAR**, el **INTERRUPTOR «Incluir resumen de válvulas»**, el **noveno estilo de PDF** o las **CUATRO NOTAS de la Evidencia de estenosis aórtica** | `docs/mapa/pr6-word-resumen-valvulas.md` |
| **Ver por dónde sale un dato** (informe narrativo, EN SUMA, PDF, PPT) | `docs/mapa/informe-pdf-excel.md` |
| **Tocar una COLUMNA del EXCEL del Laboratorio**: `LAB_XLS_MAP`, las 440 claves, los tipos, los alias de cabecera del importador o las dos columnas del G2 | `docs/mapa/excel-laboratorio.md` |
| **Tocar la IMPORTACIÓN del Excel**: el guardián de columnas, las listas de valores, los rangos, el mensaje de las columnas calculadas o la exportación JSON | `docs/mapa/importacion-excel.md` |
| **Tocar un CORTE del SGL, el SIGNO del strain en el papel, el RÓTULO de pantalla, los TERRITORIOS coronarios con su aviso, los PATRONES del ojo de buey o el 2,9 del score de amiloidosis** | `docs/mapa/aj9-sgl-patrones.md` |
| **Tocar el RESULTADO COMPARTIDO del Simpson o del volumen de la AI** —su espejo por vista, el respaldo al nivel del modal, los nueve botones delegados—, **las RAYAS de los discos**, **el COLOR o el TOQUE de un círculo del visor**, o **el valor de TEXTO de una fila de la tabla de medidas** | `docs/mapa/l19-espejos-rayas-circulo.md` |
| **Tocar el SIMPSON o el VOLUMEN DE LA AI del visor** —la fila de cada vista, la tabla del medio, los tres círculos de terna, el método de `fevi_met`—, **el PAR de una fila con su campo del informe** —las cuatro fuentes de `_medAppCampo`, los 33 pares declarados, el `f[9]` de las áreas—, **el VTI mitral en dos filas**, o **la barra de reproducir de una imagen fija y las dos ✕ de Imágenes** | `docs/mapa/l22-simpson-lean-circulos.md` |
| **Tocar una VENTANA del Simpson** —que cada par se guarde aparte, que cada trazado se dibuje sólo en su imagen, el dueño único de «ir a la ranura i», la guarda de no pisar una fase hecha—, **el Simpson en el PANEL DE LA DERECHA** con su selector arriba, **por qué las filas del A4C NO llevan círculo**, o **el VOLUMEN DE LA AI**: su almacén por ventana, el biplano, su único círculo y su globo | `docs/mapa/l17-simpson-ventanas-volumen-ai.md` |
| **Tocar «MEDIR» EN UNA FILA de un cajón del visor** —qué vista contesta si falta calibrar y en cuál se arma la herramienta—, **las MARCAS de medición al REPRODUCIR**, **el ÁREA del VD por cuadro**, o **una de las SIETE filas nuevas de «Causas a considerar»** (las tres estenosis, la insuficiencia pulmonar, los trastornos sectoriales y las dos aurículas) | `docs/mapa/l16-vista-cajon-marcas-orientacion.md` |
| **Tocar el FLUJO del Strain VI del visor** —el cineloop abierto que se da por elegido, los botones de ventana, la lista filtrada, el contorno por cuadro, «Rehacer»/«Quitar»/«Empezar de nuevo», «Elegir otro cineloop»—, **la CALIBRACIÓN** —el aviso al lado de «Etiqueta:», la puerta al tocar la imagen, la vuelta a la herramienta—, **el «Guardar en biblioteca» y el «Limpiar» ÚNICOS de los dos cajones**, o **el reparto de texto entre la columna y el globo ⓘ de los tres paneles de deformación** | `docs/mapa/lote14-strain-calibracion-guardar.md` |
| **Tocar el MAPA DE STRAIN POR TERRITORIOS del VISOR** —sus SEIS sectores, su leyenda de nueve rótulos entre cuadritos, el color del texto sobre cada tramo, el radio derivado del alto de la leyenda o la fórmula por pared— | `docs/mapa/pr13-mapa-sgl-visor.md` |
| **Tocar el TAMAÑO DE LETRA de los textos que la app copia con formato, el corte de ESPESOR PARIETAL RELATIVO, el rango de NT-proBNP de la casilla del HFA-ICOS, o la PALETA del mapa de SGL del VISOR** —sus ocho tramos, su gris, su leyenda o por qué TC-201 cambió de lado— | `docs/mapa/pr12-copiado-rwt-paleta.md` |
| **Tocar la TABLA «Cálculos de strain»** —su línea única por celda, los nombres cortos, los tres íconos en SVG, el motivo que vive en el tooltip del ícono apagado o sus medidas—, **el CUERPO ÚNICO de letra del PDF «Tipo Word»**, **el AIRE que separa un recuadro de nota del bloque que sigue** en las nueve plantillas, **la REGLA de lo que una celda del bull's eye acepta**, **el cartel de FEVI/SGL** o **el REDONDEO de los promedios y las razones del strain** | `docs/mapa/pr9-tabla-pdf-sgl.md` |
| **Tocar el BOTÓN DE ICONO del resumen de válvulas, el ARRASTRE de los cuadros con su intercambio y su marcador de destino, el COPIADO CON FORMATO de los dos botones, el TEXTO de los datos numéricos —la mayúscula inicial, los renglones de mensaje omitidos, la línea mitral, los tres grupos del VI—, el PDF «Tipo Word» rehecho, la ENTRADA DE DATOS del SGL —el violeta de arranque, el ciclo, el guion, el signo, el aviso— o la tabla «CÁLCULOS DE STRAIN»** | `docs/mapa/pr8-cuadros-copiado-strain.md` |
| **Tocar la PALETA del bull's eye de strain** —los ocho tramos entre −20 y +20, el gris de SIN DATO, el borde que cae a la derecha o el color del número—, **el botón «Ingresar datos numéricos»** con su casilla y su convención de signo, **el guardado de los segmentos** con la migración de los cinco estados viejos, **las dos leyendas**, **los patrones de ejemplo recoloreados** o **la hoja del PDF con los DOS bull's eye** —la tabla arriba a la derecha y el texto debajo de ella— | `docs/mapa/pr7-paleta-strain-numeros.md` |
| **Tocar el ENCABEZADO de un documento** —de dónde sale el nombre de la institución, la línea gris que no se imprime, el logo a la derecha, el nombre editable de la hoja del Informe—, **el EDITOR SOBRE LA HOJA de Configuración** —sus dos modos, el cuerpo como una sola zona editable, las SEIS convenciones con el «## » nuevo, lo que queda fijo, los dos cierres, «Guardar como modelo» o «Volver al texto original»—, o **los DOS DOCUMENTOS EN BLANCO**: sus dos claves fijas, su contenido mínimo, su nombre, «Vaciar», las dos casillas de firma o la firma que nunca queda sola | `docs/mapa/pant33-editor-hoja-blancos.md` |
| **Tocar la HOJA DE UN DOCUMENTO en pantalla** —el botón en el rincón derecho, la A4 en milímetros con su cuerpo en puntos y su zoom, el pegado como texto llano, el clic en el fondo con su confirmación—, **la CONSTANCIA en tres oraciones**, **el LOGO a la izquierda con el nombre centrado**, **el cuerpo y el SALTO DE HOJA de los tres consentimientos**, **las casillas DIBUJADAS de la declaración**, **las hojas comunes sin título**, o **la CASILLA DE PPT de «Prótesis valvulares» con su diapositiva** | `docs/mapa/pant31-hoja-ppt.md` |
| **Tocar un DOCUMENTO del Informe** —la constancia o los tres consentimientos—: el boton «Documentos», el maquetador unico con sus tipos de bloque, la justificacion palabra por palabra, la casilla dibujada, el salto de hoja del ETE, la regla de la declaracion junto a las firmas, el azul de los datos, el aviso «Actualizar con los datos», o la hoja guardada en «Imagenes»; **o la seccion «PROTESIS VALVULARES» del Laboratorio**: por que no puede llamar a ningun evaluador de protesis, de donde sale cada dato, las dos pilas del grafico, el orden de las categorias de trastorno, los dos que van aparte, o su seccion del PDF de auditoria | `docs/mapa/pant30-documentos-protesis.md` · el manual del medico en `docs/DOCUMENTOS_P30.md` |
| **Tocar una VISTA DE ANGIOGRAFÍA del 3D de Contractilidad** —las nueve, sus ángulos internos, el título fijo del botón, la tilde de la lista o el RÓTULO dentro del cuadro—, **el SELECTOR DE ARTERIA** con su criterio de dueño, o **el ESQUEMA DE ANOMALÍAS CORONARIAS de Referencias**: sus cinco apartados, sus dieciocho casillas sin `id`, su motor de dibujo, su paleta por tema o por qué el cuadro no puede quedar fijo | `docs/mapa/pant34-vistas-selector-esquema.md` |
| **Tocar las DOS TARJETAS GRISES de Contractilidad, el bloque «Arterias posiblemente involucradas» o las ARTERIAS CORONARIAS del 3D**: el achique a 220 y 150 px, las cinco formas de texto del bloque con su dueño del nivel, el botón «Coronarias», el tronco de la aorta, las siete letras, el tramo gris, la dominancia, las seis vistas de angiografía, o por qué las arterias acompañan la contracción | `docs/mapa/pant29-coronarias-3d.md` |
| **Tocar CONTRACTILIDAD**: el botón «Incluir bull's eye en PDF» y de qué depende que el bull's eye entre al papel, la fila de tres bloques, la tabla de colores o el interior del 3D del VENTRÍCULO | `docs/mapa/contractilidad-3d-vi.md` |
| **Tocar una TARJETA ⓘ de AI/VI, el REGISTRO DE EVIDENCIA o una entrada de Referencias**: las fichas, los estados, el sondeo del dueño, el gráfico de geometría | `docs/mapa/registro-evidencia.md` |
| **Tocar un CORTE POR SEXO de la AI o del VI**: el diámetro AP, el DDVI en cuatro categorías, el DSVI, los espesores, la masa, los volúmenes, la FEVI en cuatro, el dueño del sexo efectivo o el AVISO de que falta el sexo | `docs/mapa/ai-vi-por-sexo.md` |
| **Tocar la AURÍCULA IZQUIERDA**: el dueño de su clasificación por volumen indexado, qué superficie clasifica y cuál sólo publica el valor; o **el COLAPSO de la VCI y el SÍMBOLO DEL SEXO en el PDF** | `docs/mapa/auricula-izquierda-pdf.md` |
| **Tocar una COLUMNA del Excel, el criterio de «derivada», la IDA Y VUELTA de un dato calculado o el mensaje del importador** | `docs/mapa/excel-origen-ida-vuelta.md` |
| **Tocar las ASOCIACIONES del Laboratorio o la TABLA DE LAS OCHO VÁLVULAS**: el cociente TAPSE/PSAP en el bloque A, el aviso de par acoplado, las dos estenosis BINARIAS y sus dos denominadores | `docs/mapa/laboratorio-asociaciones-valvulas.md` |
| **Tocar una TARJETA ⓘ de VÁLVULA o de la FUNCIÓN DIASTÓLICA**: el mecanismo, los dos dueños, `QV_BARRA` y la constante dueña de cada corte, la cosecha de fuentes o la frase de integración | `docs/mapa/valvulas-tarjetas-info.md` |
| **Tocar la FIBRILACIÓN AURICULAR de la función diastólica**: los tres dueños, sus cortes lado a lado, las tres reglas de conteo o el aviso de frecuencia cardíaca | `docs/mapa/diastolica-fa.md` |
| **Entender por qué una REFERENCIA conservaba el resultado del valor viejo al borrar el dato**: el dueño común, las DOS causas y los once campos | `docs/mapa/borrado-referencias.md` |
| **Tocar el FOP, el test de burbuja o el aneurisma del septum**: la escala unificada, el espejo entre Otros y el módulo FOP, el informe esquemático o el aviso de la edad | `docs/mapa/fop-burbuja-unificado.md` |
| **Tocar la EXCURSIÓN del aneurisma o su frase**: sus DOS controles —`fop_asa_mm` en el FOP y su espejo en «Otros»—, el dueño del espejo o el enganche de la nota | `docs/mapa/d2-correcciones.md` §9 |
| **Tocar la REGLA del aneurisma del septum, el selector de LATIDOS, la compuerta de la EVIDENCIA de la VAB o las barras de C. CONGÉNITAS**: el operador estricto, el lado como condición, la frase de un solo dueño, el «No» que vacía el lado, `_indVABEsBicuspide` o la caja de Conclusión apilada | `docs/mapa/d2-correcciones.md` |
| **Tocar el BLOQUE del ETT avanzado**: el barrido que lo mantiene al día, la marca de «editado a mano» y su campo persistido, el aviso ámbar, la confirmación al reintegrar o **la pregunta del RESULTADO del paso 3 del HFA-PEFF** | `docs/mapa/aj3-ett-avanzado.md` |
| **Tocar CUÁNDO se actualiza un campo ESPEJO —los 28 `*_ro`, los `data-espejo` y los textos calculados que leen otra pestaña— o DE QUIÉN sale la PAM**: el registro `ESPEJOS_VIVOS`, el barrido colgado del debounce de 220 ms, las seis exclusiones con su motivo, `pamEfectiva()` y su aviso de discrepancia | `docs/mapa/b-espejos-pam.md` |
| **Tocar el POSOPERATORIO de cirugía cardíaca**: la grilla de drogas, el acordeón de monitoreo, el lactato, el esquema animado con sus cavidades y sus caños, la vasoplejia con la PAM, los grados del derrame pleural, lo que sale al informe y lo que se queda en la pantalla, su ficha de Referencias o su Evidencia | `docs/mapa/g-posoperatorio.md` |
| **Tocar algo que la tanda POP-V2 movió del POSOPERATORIO** (29/10): el orden de la pestaña y el desplegable de fármacos, la dosis que se calcula sola con sus dos marcas, la PAM por línea arterial, el Impella, el ECMO venovenoso o el timing del balón, las cuatro señales sueltas de la conclusión, o el patrón fuera del PPT | `docs/mapa/pop-v2-posoperatorio.md` |
| **Tocar el SELECTOR DEL TIPO DE VALVULA OPERADA del posoperatorio, su CORTE DE BAJO GASTO, la PRECARGA, los SIGNOS del pericardio, «Integrar al informe» con cualquier dato, los CHORROS, los CATETERES, el TAMAÑO de las cavidades, los TRAZADOS de TAPSE y E/A, el ESQUEMA EN EL PDF, o el Z DE LA RAÍZ CALCULADO y la línea de Marfan** | `docs/mapa/popc-posoperatorio-marfan.md` |
| **Tocar la PANTALLA del POSOPERATORIO** (tanda POP-A, 01/11): las tres columnas independientes con su corte en 900 px, el monitoreo como tarjeta fija con el Swan en tres columnas y la PmAP derivada, el selector único de fármacos con el azul de metileno, las cuatro casillas de cirugía combinables con la marca heredada de un estudio viejo, las válvulas operadas con su tipo tomado de Válvulas, los drenajes, los nueve espejos `pop-esp-`, la tarjeta «Eco y POCUS» o la disposición de abajo | `docs/mapa/pa-pantalla-posoperatorio.md` |
| **Tocar el DIBUJO del POSOPERATORIO** (tanda POP-B, 01/11): el nivel de líquido del derrame pleural, el puente aortocoronario, la malla del injerto de aorta, los tres drenajes, las cuatro válvulas operadas con su tipo y su latido, los rótulos que se superponían, el botón «Integrar al informe» que dice por qué no puede, el tipo de válvula que ofrece sólo prótesis, el conteo de fármacos o la tarjeta «Pleura y pulmón» | `docs/mapa/popb-dibujo-posoperatorio.md` |
| **Tocar algo que la tanda AJ6 movió** (24/10): el cuerpo del informe de la Fallot reparada —el esquema, la fila vacía y la conducta retirada—, su Evidencia compacta con la prosa en el ⓘ, la ecografía pulmonar en cuatro columnas, o Referencias y Calculadoras dejando de ser módulos opcionales con el buscador que tapa las fichas | `docs/mapa/aj6-fallot-pulmon-refs.md` |
| **Tocar algo que la tanda AJ7 movió** (24/10): la línea de Fallot del EN SUMA y su `resumen`, la línea de presión de llenado del HF-PEFF, la fila «Descripción» del ateroma, el retiro automático del bloque integrado y el aviso al exportar, el VOTO del strain del VD y su banda en Referencias, el bloqueo del Tipo de IM y el Carpentier con prótesis, el rótulo que se achica, las dos conductas de constricción, la compuerta de su Evidencia, el aviso de VExUS armado con `join`, o el dueño único del corte de HTP | `docs/mapa/aj7-correcciones.md` |
| **Tocar el CARPENTIER de la mitral —quién es su dueño y dónde se dice—, el AVISO de la Evidencia de la TRICÚSPIDE, el strain del VD por debajo de 15 %, o las dos TABLAS de la OREJUELA** | `docs/mapa/e-carpentier-tricuspide-orejuela.md` |
| **Tocar algo de ECO ESTRÉS, o entender por qué su código sigue en el archivo sin interfaz**: las cinco piezas (A), las compartidas (B), las que tocan algo guardado (C), las TRES compuertas, las CUATRO familias «ee» —tres vivas— o la calculadora de probabilidad pre-test de la ESC 2019 que vive adentro | `docs/mapa/eco-estres-inventario.md` |
| **Montar un A/B o un barrido de MUTACIÓN, o leer una trampa de instrumentación** | `docs/mapa/arneses-ab-mutacion.md` |
| **Tocar el BUCLE DEL VIDEO de los dos PPT, los BOTONES de respuesta del panel de Evidencia, la cláusula de la IT sistémica de la TGA o la línea de la MIOCARDIOPATÍA HIPERTRÓFICA del PPT de congénitas**: el árbol de tiempo y su falla cerrada, el dueño único que prepara un mp4, la media query del piso táctil, o `mchConclusion().papel` | `docs/mapa/aj3-bucle-botones.md` |
| **Agregar o correr un caso de prueba** | `docs/mapa/tests.md` · los casos tanda por tanda en `docs/mapa/tests-punteros-tandas.md` · fichas en `docs/mapa/tests-fichas-1102.md` (TC-1102 a TC-1106), `docs/mapa/tests-fichas-1097.md` (TC-1097 a TC-1101), `docs/mapa/tests-fichas-1093.md` (TC-1093 a TC-1096), `docs/mapa/tests-fichas-1089.md` (TC-1089 a TC-1092), `docs/mapa/tests-fichas-1085.md` (TC-1085 a TC-1088), `docs/mapa/tests-fichas-1080.md` (TC-1080 a TC-1084), `docs/mapa/tests-fichas-1051.md` (TC-1051 a TC-1057), `docs/mapa/tests-fichas-1042.md` (TC-1042 a TC-1050), `docs/mapa/tests-fichas-1035.md` (TC-1035 a TC-1041), `docs/mapa/tests-fichas-971.md` (TC-971 a TC-977), `docs/mapa/tests-fichas-872.md` (TC-872 a TC-881), `docs/mapa/tests-fichas-825.md` (TC-825 a TC-831), `docs/mapa/tests-fichas-821.md` (TC-821 a TC-824), `docs/mapa/tests-fichas-813.md` (TC-813 a TC-820), `docs/mapa/tests-fichas-807.md` (TC-807 a TC-812), `docs/mapa/tests-fichas-801.md` (TC-801 a TC-806), `docs/mapa/tests-fichas-795.md` (TC-795 a TC-800), `docs/mapa/tests-fichas-787.md` (TC-787 a TC-794), `docs/mapa/tests-fichas-769.md` (TC-769 a TC-777), `docs/mapa/tests-fichas-577.md` (TC-577 a TC-581), `docs/mapa/tests-fichas-572.md` (TC-572 a TC-576), `docs/mapa/tests-fichas-550.md` (TC-550), `docs/mapa/tests-fichas-538.md` (TC-538), `docs/mapa/tests-fichas-537.md` (TC-537), `docs/mapa/tests-fichas-536.md` (TC-536), `docs/mapa/tests-fichas-535.md` (TC-535), `docs/mapa/tests-fichas-532.md` (TC-532), `docs/mapa/tests-fichas.md` (TC-499 en adelante), `docs/mapa/tests-fichas-496-498.md`, `docs/mapa/tests-fichas-491-495.md` y `docs/mapa/tests-fichas-481-490.md` |
| **Tocar el DIBUJO ESTÁTICO de la mitral en ETE**: la tabla única de festones por ángulo, la geometría, la línea del plano, el giro, las tres vistas con sus LETRAS DE FESTÓN, **la ORIENTACIÓN de la TRANSGÁSTRICA** o el PDF | `docs/mapa/mitral-dibujo-estatico.md` |
| **Tocar los CUATRO DIBUJOS DE MEDIDAS TEER, los CRITERIOS TEER y sus cortes, el ESPEJO de la FEVI y el DSFVI del TEER, o las DOS PROFUNDIDADES DE COAPTACIÓN sincronizadas** | `docs/mapa/mitral-teer-criterios.md` |
| **Tocar algo que la tanda R2 corrigió** (21/10): las cinco opciones del derrame y la traducción del token viejo, el repintado de la VAB con el gesto de la pastilla, los seis puntos de la probabilidad de HTP, el e′ medial en tres tramos, el espesor relativo y el criterio por eco de la amiloidosis, el SGL y la calculadora de cardio-oncología, el síndrome intersticial difuso por zonas, el índice cardiaco y la RVS, o la orejuela | `docs/mapa/tanda-r2-correcciones.md` |
| **Tocar algo que la tanda R movió**: la lesión presente sin grado de la VAB, los cortes del TEER, la severidad de la disfunción del VD, el área de la AI, los grados del derrame, el taponamiento que ya no concluye, el VD/VI del TEP o los criterios declarados de Referencias | `docs/mapa/tanda-r-referencias.md` |
| **Tocar la sección de la VÁLVULA AÓRTICA BICÚSPIDE**: la disposición en tres columnas, las seis tarjetas ⓘ, los factores de riesgo con casilla, el DIBUJO y sus puntos sensibles, **la SIMETRÍA DE LAS CÚSPIDES y el ÁNGULO con que se dibuja**, **los SEIS dibujos por tipo y la ANIMACIÓN de la apertura**, **la FUNCIÓN VALVULAR derivada**, **el RESUMEN esquemático y su texto en Evidencia**, la morfología que sigue al tipo de fusión, la descripción del informe, el PDF o el recordatorio de la coartación | `docs/mapa/vab-bicuspide.md` |
| **Tocar el TACHO que elimina una imagen de la biblioteca o la ✕ chica que sólo la saca del PDF, el BOTÓN «Visor abierto» —cuál de los dos se ve y la ✕ que descarta la sesión—, el AVISO del cine que llegó con un solo cuadro, o el EJE LARGO del volumen biplano de la AURÍCULA** | `docs/mapa/l24-tacho-visor-cine-auricula.md` · las fichas en `docs/mapa/tests-fichas-1134.md` |
| **Tocar DÓNDE VIVE la tabla del SIMPSON o la del VOLUMEN DE LA AI** —la columna de su vista, el filtro por vista, la integrada del medio o los textos que dicen dónde está el resultado—, **la TABLA de la herramienta ÁREA** —su fila por área medida, los cuatro sub-botones o el FAC sin círculo—, **el TACHO de una fila del volumen de la AI o el ÁREA del mismo trazo**, **la PmAD y la PSAP del VISOR** —el selector de PVC retirado, `pmadEstimar`, la marca «provisoria» o la meta del guardado—, o **CUÁNTOS DECIMALES publica una fila del visor y qué recibe su campo del informe** | `docs/mapa/l25-tablas-area-pmad-decimales.md` · las fichas en `docs/mapa/tests-fichas-1137.md` |
| **Tocar CUÁNDO SE VE una tabla del visor** —la regla de que cada tabla vive sólo en su botón, `_dopVisible` y `_d2Visible`—, **el COLAPSO DE LA VCI** con sus tres dueños y su nota en la tricúspide, **una FILA DE LA HERRAMIENTA ÁREA** —la que aparece al tocar el botón, el `f[11]` que le saca el círculo estando vacía, la escritura a mano, su ✕ que pregunta o el FAC—, **el AUTO-ARMADO de un grupo de una sola fila**, **la ✕ única del visor**, **la letra chica de las aurículas o el aviso de la AD en una A2C**, **la velocidad de ALIASING sin «Medir»**, o **la frase de la tabla del SIMPSON guardada con el estudio** | `docs/mapa/l28-tablas-por-boton.md` · las fichas en `docs/mapa/tests-fichas-1151.md` |
| **Tocar el VISOR de «Imágenes guardadas» con VIDEO, el PPT con el cuadro fijo y sus dos avisos, el MOTOR DE TERCIOS de las hojas de diagramas del PDF —el registro, el empaquetador, la CIA debajo del texto de congénitas y las capturas al final—, la CÁPSULA de la coartación sin guía, las dos citas que salieron del papel o el PODADOR del PPT de congénitas** | `docs/mapa/img3-visor-tercios.md` |
| **Visor de cineloop, medición, calibración, IndexedDB** | `docs/mapa/imagenes-visor.md` |
| **Tocar el TRIV del VD en las referencias de VD/AD o de Doppler tricúspide, el ÍNDICE DE TAMAÑO AÓRTICO del síndrome de Turner, el iDA de la raíz con su decimal, o lo que la AORTOPATÍA HEREDITARIA publica en el informe y en el EN SUMA** | `docs/mapa/noc-b-aorta.md` |
| **Tocar el ESQUEMA DE LA OREJUELA del ETE —su lugar al lado de los campos, los rótulos que se pisaban, el movimiento del latido, el chorro leído de Válvulas, el contraste espontáneo o los tres controles—, el ⓘ de «Orejuela izquierda», o el BORRADO de los videos y cineloops de un estudio** | `docs/mapa/noc-a-orejuela.md` |
| **Tocar la pantalla «IMÁGENES GUARDADAS» de Guardados, la ESTRELLA DE IMAGEN con su nota, el PPT armado desde ahí o la FUNCIÓN COMÚN que guarda un esquema de la app como imagen —con su primer uso en la orejuela—**: los dos botones, los meses plegados, el índice sin `dataURL`, las dos listas del registro (`imgs` y `esqs`), el límite de 24, el cuadrado de tapar datos o por qué pintar y guardar son dos funciones | `docs/mapa/img-guardadas.md` |
| **Tocar algo que la tanda AJ2 corrigió** (23/10): la VRT «sin datos» frente a «no medible», el tipo de IM vacío, la coartación sin gradiente, la aorta que ya no gradúa, el ateroma sin riesgo embólico con el grosor completando el grado, el HF-PEFF sin FEVI y la negrita de su hoja, el eco pulmonar «bilateral», el score de TEP con un solo vocabulario y su maqueta en tres grupos, el EN SUMA que ya no niega lo que el informe describe, los dos buscadores o las tildes | `docs/mapa/aj2-correcciones.md` |
| **Tocar algo de la tanda I**: el TRAMO del score de Wilkins, la orejuela y sus dispositivos, la reparabilidad mitral con el rango de tenting, las DOS escalas de ateroma, las tres secciones de Evidencia de la ETE, las notas al pie de la estenosis tricuspídea o la INSUFICIENCIA PULMONAR en Fallot reparada con sus dos guías | `docs/mapa/tanda-i-ete.md` |
| **Tocar la ESTENOSIS MITRAL en el LABORATORIO**: las seis categorías, las dos casillas del filtro, el gráfico de distribución, el PDF de auditoría o el PPT | `docs/mapa/laboratorio-estenosis-mitral.md` |
| **Tocar la VISTA 2D de las válvulas**: el lector único del estado, las tarjetas, la tabla de cavidades, el dibujo, los chorros o el «por qué» | `docs/mapa/vista-2d-valvulas.md` |
| **Tocar el «WHAT IF» de la estenosis aórtica**: el botón y su azul, las cuatro situaciones, el globo, el panel flotante con su arrastre, las fórmulas del flujo y del gradiente, el área que se abre con el flujo, o lo que le hace al dibujo 2D | `docs/mapa/pant37-what-if.md` |
| **Tocar la ALINEACIÓN de las dos vistas del visor** —la plantilla única de barra, el «✕ Cerrar vista» de cada vista, el prefijo libre, la columna de 340 px con su corte de 1369 px—, **el RESULTADO integrado abajo y centrado**, **la TABLA que se muda a la columna de la vista activa**, **«+ Vista» con IMÁGENES FIJAS** —su marca, la deduplicación por nombre/cuadros/bytes o los homónimos distinguidos— o **el SIMPSON bloqueado en una vista de imagen fija** | `docs/mapa/medir4a-vistas-cierre.md` |
| **Tocar el PANEL del visor** —el negro de los costados, el tope del modal, el selector FIJO con su scroller—, **la TABLA de una medida por fila** con su valor grande, **el GLOBO ⓘ del panel de medición**, **el orden del VI o el Diam TSVI en Aorta**, **los BOTONES de la barra y su contraste**, **la CALIBRACIÓN DE VELOCIDAD con dos valores** con su línea del cero y el modo M, **el FAC del VD** o **la banda de «Vmax pulmonar»** | `docs/mapa/medir3-panel-botones-calibracion.md` |
| **Tocar la MINIATURA de la biblioteca del estudio** —qué archivo abre al tocarla, su ✕, su 📄, el índice `data-strip-i` con su dueño único y la guarda del enganche— | `docs/mapa/bib1-indice-miniaturas.md` |
| **Tocar la BIBLIOTECA de imágenes o la GRILLA DEL PDF de la pestaña Imágenes** —las dos secciones, la ✕ de arriba contra la de abajo, con qué marca nace una imagen, el contador de fijas y cines, la tira que no repite lo que ya tiene casilla—, **el REPOBLADO de la reimpresión**, **la deduplicación de CINELOOPS**, **el registro de lo que ya entró y el cartel de las tres opciones**, o **la galería de «Imágenes guardadas» que se caía al marcar todo** | `docs/mapa/p9-biblioteca-pdf-duplicados.md` |
| **Tocar la BURBUJA que queda al cerrar un cartel TERMINADO, la VENTANA DE SILENCIO de la app con su pestillo, la CADENCIA del sondeo ocioso, los CINCO botones del cartel de la tanda —los tres apagados y los dos vivos—, los NOMBRES que un dato tiene en el ecógrafo, las MINIATURAS de «Imágenes sin estudio» con el borrado de a una, o el mensaje de MEDIR una fija** | `docs/mapa/p7-burbuja-silencio-botones.md` |
| **Tocar el CARTEL que sale con la PRIMERA imagen, la BURBUJA de abajo a la derecha, el texto que cuenta imágenes, cineloops, informes y los que no se pueden ver, las imágenes REPETIDAS, el ruteo por FORMATO de la vista previa y del visor, la tarjeta de los formatos que no se ven, los DATOS PARA EL ECÓGRAFO con su rótulo de cable o Wi-Fi y su carpeta compartida, el umbral de ESPACIO del puente, los NOMBRES de la fila de Permitir, o la COMPATIBILIDAD con un puente 1.3.x** | `docs/mapa/p6-tanda-burbuja-formatos.md` |
| **Tocar la CALIBRACIÓN DE DISTANCIA a mano** —su unidad, el cuadro que pide los milímetros, su campo sin valor puesto, la pista «1 cm = 10 mm» o la confirmación «Escala fijada»—, **el CARTEL de la vista previa de CeiboLink que tapaba el visor**, **la frase de la dirección probable**, **el mensaje de la vinculación que quedaba pegado** o **«Ir al estudio» desde una imagen de la galería** | `docs/mapa/p5-calibracion-capas-navegacion.md` |
| **Tocar el ORDEN o la ESTRUCTURA del visor** —«+ Vista» y «Cerrar» arriba, el «Cerrar vista» y el botón de tamaño por vista, la letra por POSICIÓN, la tabla que no salta de columna, el interruptor de la columna, el vaciado al abrir otro video, la repetición de las flechas de cuadro o los contornos del Simpson—, **el ORDEN de la BIBLIOTECA** (fijas y cineloops), **la CALIBRACIÓN MANUAL de velocidad que se conserva**, **el CÍRCULO rojo/verde del pasaje visor ↔ app**, o **el cartel de CeiboLink cuando llegan SOLO repetidas** | `docs/mapa/p13-visor-circulo-biblioteca.md` |
| **Tocar un CARTEL PROPIO de la app** —el aviso de un botón, la pregunta de sí/no o el cuadro que pide un valor—, **la escala de VELOCIDAD que se perdía al RECARGAR la página**, la **receta de la calibración manual**, o **las REPETIDAS del cartel de llegada de CeiboLink** con su botón «(0)» | `docs/mapa/p12-carteles-escala-repetidas.md` · los 41 diálogos nativos que quedan, en `docs/CENSO_DIALOGOS_P12.md` |
| **Tocar la ESCALA DE VELOCIDAD de un Doppler espectral** —la fila de la línea de cero, el chequeo de coherencia, el cuadro propio de calibración con su unidad, o la marca de de dónde salió la escala en cada fila— | `docs/mapa/p10-escala-velocidad.md` |
| **Tocar los DOS TAMAÑOS del visor** —el alto disponible de la imagen (`--cine-imgh`), el encaje en el envoltorio, el interruptor de la columna de medidas, la mudanza de la barra en pantalla completa, los botoncitos pegados a la imagen, la vista con foco, el Esc que sale del tamaño—, **las FLECHAS DEL TECLADO**, **las MEDIDAS POR CUADRO** o **el contorno de ayuda del Simpson** | `docs/mapa/p11-visor-tamanios-cuadros.md` |
| **Tocar la TABLA DE MEDIDAS del visor** —sus cinco columnas, el armador único de los dos cajones, las filas calculadas o «Borrar»—, **los NOMBRES del Doppler pulmonar** —la «Vmax pulmonar» fundida o las dos de la insuficiencia—, **el ÁREA por estructura (AI y AD)**, **Simpson en mL/m²**, o **la COMUNIDAD DE DESARROLLO DE IA bloqueada** —su estado único, su nombre único, el cartel, los dos botones o el bloque de Configuración— | `docs/mapa/medir2-tabla-anahi.md` |
| **Tocar la PREGUNTA DE DESTINO de las imágenes** —sus cuatro salidas, el selector de estudio guardado, la entrada del pendrive—, **el CINELOOP que se guarda solo con el estudio**, la TIRA con lo adjuntado «sin guardar», la CONFIRMACIÓN a CeiboLink de un estudio de solo cineloop, la BANDEJA con el cineloop entero y su asignación, o el **DICOM SIN COMPRIMIR** con su tope | `docs/mapa/ec3-destino-unico.md` |
| **Tocar «VER LO QUE ESPERA», el PANEL que se actualiza solo, la FECHA del aviso, los DIÁLOGOS PROPIOS con sus dos pesos, el UMBRAL que se deriva de la memoria del equipo, la VISTA PREVIA, o el MODO ELEGIR de la galería** —eliminar, adjuntar, exportar, importar y «Desde imágenes guardadas»— | `docs/mapa/ec5-previa-galeria.md` |
| **Tocar el VEREDICTO POR ARCHIVO del importador** —qué devuelven `mediosImportar` y `dcmImgImportar`, por qué `imgCompressLoad` devuelve una promesa, quién confirma a CeiboLink y cuándo—, **el TOPE de un DICOM sin comprimir** con su pregunta y su tope duro, **las MINIATURAS y el visor de «Sin estudio»**, o **los CINELOOPS en «Imágenes guardadas»** con su índice, su filtro y su exclusión del PPT | `docs/mapa/ec4-confirmar-pesados.md` |
| **Tocar los EQUIPOS de CeiboLink** —el renglón por equipo con sus direcciones, el rótulo de conexión por rango, separar y unir, la pregunta del «mismo equipo con otra dirección»—, **el SONDEO que no redibuja el panel** —las tres reglas, el borrador del apodo, las firmas— **o el BORRADO DE A VARIOS** de la bandeja y de los estudios con su confirmación propia | `docs/mapa/eq-equipos-panel-borrado.md` |
| **Tocar el PANEL DE CeiboLink de Configuración** —el interruptor, el estado con su luz, la vinculación, los datos para el ecógrafo, la lista de equipos con su apodo, los ajustes o la ayuda de las tres vías—, **la CAPA DE COMUNICACIÓN con el conector** —el token, el token de generación, la traducción de errores o el mensaje de fallo de red—, o **los seis ayudantes que sobrevivieron al panel de Orthanc** | `docs/mapa/ceibolink-panel.md` |
| **Tocar la tarjeta «DATOS PARA EL ECÓGRAFO» en dos bloques, el panel «COMPROBAR LA CONEXIÓN» o los cuatro «?» de ayuda de CeiboLink** —la compuerta de versión por número, los dos bloques por dirección con su copiado, el motivo cuando el puente no puede sugerir una dirección, los tres estados de los seis pasos con el «?» que NO es una cruz, o por qué los globos de ranura se crean en vez de esconderse | `docs/mapa/l23-datos-ecografo-comprobacion.md` |
| **Tocar el PANEL COMPACTO de CeiboLink** —la cabecera de dos renglones, los cuatro plegables nativos, el renglón de un equipo, el hueco de la grilla—, **el SONDEO**, **el AVISO de imágenes o de equipo nuevo** con su agrupación por tiempo, **ADJUNTAR al estudio** con su confirmación al guardar, **la BANDEJA de imágenes sin estudio**, o **la REGLA de nombre Y documento** y el aviso de espacio | `docs/mapa/ec2-aviso-bandeja.md` |
| **Tocar el PANEL EN LÍNEA de la vista 2D**: el botón que prende y apaga, el apagado automático, la sincronía en vivo, el alto del dibujo o la línea de fase | `docs/mapa/vista-2d-en-linea.md` |
| **Tocar el RECUADRO de la hoja de congénitas del PDF, el rótulo de la caja «Tricúspide / PSAP», el ESQUEMA DE CIRCULACIÓN EN EL PDF con su botón único, el PANEL DE EVIDENCIA COMPACTO** —una línea por pregunta, los tres estados «Sí | No | ?», la etiqueta de guía, los grupos, el contador o las dos columnas por ancho de panel—, **o la CONCLUSIÓN DE PANTALLA de la TGA** | `docs/mapa/tga4-pdf-panel-compacto.md` |
| **Tocar el DIAGRAMA 3D DE LA TRANSPOSICIÓN**: los dos ejes y su dueño único, el valor `dtga`, el campo de cirugía, las comunicaciones leídas de sus pestañas, la carga diferida con SRI, «Incluir en el PDF» o la cirugía en el papel | `docs/mapa/tga-diagrama-3d.md` |
| **Tocar el VALSALVA del grado III** —el selector, su sugerencia, la cláusula del informe y del EN SUMA, la notita punteada de los dos esquemas—, **los CUATRO TRAMOS del strain de pared libre del VD**, **la ficha del COR TRIATRIATUM**, **el solapamiento de las Tablas 11 y 12 del gradiente protésico mitral**, **la extensión circunferencial de la fuga de la TAVI** o **la ALCOHOLIZACIÓN SEPTAL del HCM Risk-SCD** | `docs/mapa/p3a-valsalva-strain-cortri.md` |
| **Tocar algo que la tanda MEDIR-6 movió** (16/11): el bloque de CALCULADOS debajo de la imagen con su ranura por vista y su corte de 1024 px, la lista de VTI por válvula con su índice real, el ALIAS de la VCI y la PmAD, «Limpiar» por estructura, «Borrar» de a uno con su número de llegada; el TRIV a **≥75 ms** en sus dos lectores; el ⓘ del índice de CELERMAJER; la CIV **sin** el DDVI indexado; los cuatro TRAMOS del velo posterior y los DOS cortes de coaptación por procedimiento con su tethering; las TRES casillas de la Tabla 4; el COR TRIATRIATUM; o la comprobación del PENDRIVE | `docs/mapa/medir6-triv-civ-teer-onco.md` |
| **Tocar el ESQUEMA DE CIRCULACIÓN de la sangre de la TGA** —sus seis escenarios, las dos exclusiones de comunicación, la punta de flecha que depende de la dirección que la app guarda, la animación colgada del 3D, el corte de 1200 px o su ⓘ—, **la CONCLUSIÓN de la TGA en la columna izquierda**, o **la salida `papel` que saca la conducta del informe, del PDF y del PPT** | `docs/mapa/tga3-esquema-circulacion.md` |
| **Tocar la EVIDENCIA DE CONGENITAS con sus DOS guias** —la ACC/AHA 2025 y la ESC 2020—, una pregunta de la transposicion, de la CIA o de la CIV, la regla «una pregunta, una guia», la linea de referencia de la otra guia, la nota de tramos que no coinciden, **o el EN SUMA de una valvula con PLASTIA o con TEER** | `docs/mapa/correvid-evidencia-congenitas.md` |
| **Tocar el PAPEL de la TGA operada con JATENE o con RASTELLI**, el dueño `TGA_CIR_OP`, o **agregar una sección al panel de Evidencia con PREGUNTAS de tres estados** —la de la transposición, la CIA, la CIV o la prevención de muerte súbita de la MCH—: dónde se persisten las respuestas, cómo se agrupan las recomendaciones por situación y qué quedó parado | `docs/mapa/t2-evidencia-congenitas.md` |
| **Tocar un TEXTO explicativo de una pantalla de congénitas —los diecisiete globos ⓘ `cc9-*`—, o una de las CINCO Evidencias nuevas** (defecto del septo auriculoventricular, anomalía de Ebstein, circulación de Fontan, conexión venosa pulmonar anómala parcial, síndrome de Eisenmenger): sus preguntas, sus bloques por guía, las diferencias que se muestran sin resolver, o la frase del índice de Celermajer que todavía llega al papel | `docs/mapa/pant10-congenitas-evidencia.md` |
| **Tocar el PAPEL de la anomalía de Ebstein o del síndrome de Eisenmenger, la casilla «(no se visualiza VCI)», el TDE y el TRIV del Doppler mitral, las dos profundidades de coaptación, el DERRAME PLEURAL POR LADO del eco pulmonar con su sincronía con el posoperatorio, el DIBUJO DEL PULMÓN, o las MASAS en la pestaña Otros con su tabla de diferenciales y las dos fichas de Referencias nuevas** | `docs/mapa/pant11-vci-pulmon-masas.md` |
| **Tocar una de las SIETE PANTALLAS de congenitas que la tanda PANT-9 redisenio** —Fontan, Eisenmenger, Ebstein, defecto del septo auriculoventricular, conexión venosa pulmonar anómala parcial, ductus o ventana aortopulmonar—: sus tres columnas por tema, el reparto de cada campo, los DOS cortes de 900 y 1.260 px, la tarjeta gris de conclusión, los **diecisiete textos que pasaron al globo** —la caja roja de Celermajer incluida—, o la **opción de valve-in-valve de TAVI** con su sincronía de morfología y su condición del Laboratorio | `docs/mapa/pant9-congenitas-columnas.md` |
| **Tocar el CORAZON MAESTRO en 3D** —el motor modular con sus cinco anatomías de base y sus diez lesiones, las reglas de compatibilidad, los dos modos, la tabla lateral, el globo, o la lectura de las pestañas— **o la casilla «Vena cava superior izquierda persistente»** | `docs/mapa/pant12-corazon-maestro.md` · el inventario del 3D anterior en `docs/INVENTARIO_CORAZON_MAESTRO.md` |
| **Tocar el PDF del CORAZÓN MAESTRO** —el recorte al contenido, su proporción, el esquema que entra con el ◫ o el TEXTO de cuatro partes que lo describe—, **el ESQUEMA DEL POSOPERATORIO que salía solo**, **los DOS VIOLETAS de los túneles**, **el ANILLO ACOSTADO de la obstrucción subaórtica**, **las SUTURAS EN MALLA del Jatene**, **los PARCHES VERDES con la CIV residual cruzando**, **la CAVA IZQUIERDA en celeste**, **la LEYENDA por entradas**, **el TÍTULO del dibujo**, **la PESTAÑA de la transposición en cuatro grupos** o **las SECCIONES de congénitas cerradas al entrar** | `docs/mapa/pant14c-pdf-colores.md` |
| **Tocar el ESTADO del corazón maestro** —por qué arrancaba con el estudio viejo, el dueño único que lo deriva, «Nuevo estudio», el acceso a las congénitas—, **el INTERRUPTOR de presencia de una sección de congénitas que se enciende solo**, **el PDF con un solo dibujo y su esquema según el botón ◫**, **el RETIRO del recuadro de la transposición con su «Ver en 3D»**, **el TÚNEL violeta del switch auricular** o **el ANILLO de la obstrucción subaórtica** | `docs/mapa/p14b-estado-puerta-tunel.md` |
| **Tocar los COLORES del esquema de circulación del corazón maestro** —por qué salían las cajas negras, `cmSchPal` y sus respaldos por tema, dónde se redibuja—, **las REGLAS DE COMPATIBILIDAD de la transposición en el módulo**, la **obstrucción subaórtica**, o **lo que «Según el estudio» LEE de cada pestaña** —el Fallot reparado, la coartación, la estenosis pulmonar, las dos aórticas, el defecto AV, Ebstein y Fontan—, la **única base con su orden de prioridad** o la **línea de lo no dibujado** | `docs/mapa/pant14-esquema-lesiones.md` · el inventario campo por campo en `docs/INVENTARIO_SEGUN_EL_ESTUDIO_P14.md` |
| **Tocar «EXPLORAR» del corazon maestro** —sus tres zonas con su corte de 1260 px, los botones finos de 30 px con area tactil de 44, las combinaciones por sigla o el esquema de circulacion—, **su boton «Incluir en el PDF»**, **la TRANSPOSICION como sexta anatomia de base**, **la tabla de diferenciales de MASAS cerrada y sus textos neutros**, **el BRONCOGRAMA en puntitos con el boton del PDF del pulmon**, o **las VARIANTES ANATOMICAS en grilla compacta** | `docs/mapa/pant13-explorar-tga-masas.md` |
| **Orientarse en otro módulo** (Congénitas, Laboratorio, PPT, Cardio-Onco, Pericardio) | `docs/mapa/congenitas-otros.md` |
| **Tocar la PANTALLA de «CIA / CIV», el ANCHO del dibujo del VD, el MOLDE de una sección de válvula del panel de Evidencia —su franja ámbar, sus tarjetas de datos, sus preguntas por tema o su pregunta de SÍNTOMAS con su ⓘ—, la sección ÚNICA de la mitral del ETE, los criterios TEER lado a lado, la frase de dato faltante del FORRESTER fuera del papel o los dos rótulos de la PROFUNDIDAD DE COAPTACIÓN** | `docs/mapa/pant6-pantallas-molde.md` |
| **Tocar el DIBUJO DE SOBRECARGA DEL VD de Hemodinámica** —su motor portado de la demo, su ancho derivado del esquema valvular, los dos rótulos, la línea del TAPSE, el botón de pausa o la fase quieta—, **el Forrester al lado de los valores**, o la PANTALLA del derrame y el taponamiento, de la CIA y la CIV lado a lado, de la Fallot reparada en tres columnas, de constricción contra restricción, el ORDEN del ETE mitral con sus dos puertas, o los ESTADIOS de la AHA/ACC 2020 de las cuatro válvulas que faltaban | `docs/mapa/pant5-pantallas-vd.md` |
| **Tocar algo que la tanda C1 movió** (28/10): los cuatro rótulos de VExUS contra la Figura 7 de Rola 2021 y su Evidencia sin conducta por grado, la casilla de HTP que dice «sin evaluar», los tres mensajes del Forrester con su dueño único, la RVS leyendo `pamEfectiva` con el origen de sus insumos, el POCUS del posoperatorio viendo el `vd_vi` de VD/AD, o el DIAGRAMA DE FORRESTER de la pestaña de Hemodinámica con sus dos cortes | `docs/mapa/c1-hemodinamica.md` |
| **Tocar la CALCULADORA DE RIESGO CV de cardio-oncología —la Tabla 4 y sus seis columnas, las filas de edad, la casilla sin fármaco—, las TRES TABLAS de la sub-pestaña HFA-ICOS o el MONITOREO de inmunoterapia y anti-VEGF** | `docs/mapa/d2-cardioonco-tabla4.md` |
| **Tocar la HEMODINÁMICA, la CARDIO-ONCOLOGÍA, el SCORE DE AMILOIDOSIS o la ficha de ECO PULMONAR**: los tres ⓘ del índice cardíaco, la RVS y el Forrester; las dos ramas de RVS baja; el seguimiento tras radioterapia; las etiquetas del score que salieron; las TRES Evidencias nuevas o la ficha `ref-pulmon` | `docs/mapa/j2-hemo-onco-amiloide-pulmon.md` |
| **Tocar el DERRAME y el TAPONAMIENTO, la CONSTRICCIÓN vs RESTRICCIÓN o VEXUS**: la fase y la duración del colapso de la aurícula derecha, los DOS cortes de plétora de VCI de la app, el aviso invasivo retirado, el cociente de la vena suprahepática, los dos operadores de VCI de VExUS o las tres Evidencias nuevas | `docs/mapa/j-pericardio-constriccion-vexus.md` |
| **Saber DÓNDE ESTÁ una pantalla**: la columna izquierda y la fila de arriba, Pericardio y masas, las dos sub-pestañas de Otros, el eco pulmonar unificado, Calculadoras dentro de Referencias, C. Congénitas, el Fonocardiograma retirado o la frase de Balik | `docs/mapa/pestanas-reorganizacion.md` |
| **Citar un dato de una guía** (documento, folio, frase verificada) | `docs/fuentes/FUENTES.md` |
| **Tocar la POSICIÓN del selector de origen mitral o de los dos campos de la prótesis TRICÚSPIDE, la regla de DOS O MÁS de su obstrucción, la onda E en cm/s, el Ar−A suplementario, la FEVI del Laboratorio o los dos toggles de PDF** | `docs/mapa/cortos-arreglos.md` |
| **Tocar el SCORE de TEP, su ficha de Referencias o su Evidencia**: los seis criterios con su corte, el TAPSE que NO es el de la pestaña VD, el cociente sin corte, el dueño del VD/VI o las siete ramas de la Tabla 8 | `docs/mapa/tep-score.md` |
| **Tocar un CORTE del VD para EMBOLIA PULMONAR —el TAPSE de 17 mm o el VD/VI de 0,9—, su cita, el dueño del predicado, el signo de McConnell o la línea de que el eco orienta** | `docs/mapa/tep-aha2026.md` |
| **Tocar un HALLAZGO de la pestaña OTROS**: ASIA, las seis variantes anatómicas, la circunfleja retroaórtica, el test de burbuja, el derrame pericárdico del papel o la separación de las líneas B | `docs/mapa/otros-hallazgos.md` |
| **Tocar la OBSTRUCCIÓN de una prótesis TRICÚSPIDE o PULMONAR**: las Tablas 19 y 15 de la ASE 2024, los tres campos del PRO-C1, el DVI retirado con regurgitación o los tres estados pulmonares que no gradúan | `docs/mapa/protesis-tri-pulm.md` |
| **Tocar un CORTE de PRÓTESIS de la tanda PRO**: el cociente VTI mitral por régimen, el jet/TSVI y la FR de la IAo protésica, o el reverso diastólico de la TAVI | `docs/mapa/protesis-pro.md` |
| **Citar un dato de PRÓTESIS valvular** | `docs/fuentes/FUENTES-protesis.md` |
| **Empezar una válvula nueva**: qué fuentes faltan y cómo se agrega una | `docs/fuentes/PENDIENTES_FUENTES.md` |
| **Tocar los CONTEOS de la diástole**, la frase de la dobutamina del informe, el corte del TRIV de los elementos indirectos de HTP, la **TABLA FIJA de valores esperados de prótesis** de Referencias, las **tres fichas de severidad** nuevas, el **resumen del posoperatorio** de `ref-pop`, o el **aviso de independencia** en tres bloques con su ⓘ | `docs/mapa/pr4-diastole-triv-referencias.md` |
| Por qué algo está así, historia de una decisión | `grep` en `docs/historial/CLAUDE_historial_2026-10-01.md` |
| **Tocar lo que se DESMARCA en congénitas, la PANTALLA o el 3D de la TGA, los DIBUJOS de los criterios TEER o el PAPEL de la miocardiopatía hipertrófica**: la matriz de los 105 selectores, el quinto origen de la VAB, los tres estados del 3D con sus dos exclusiones de comunicación, o las cuatro salidas de `mchConclusion` | `docs/mapa/cong2a-desmarcar-tga-teer.md` |
| **Qué hizo cada tanda, con sus commits y lo que dejó pendiente** | `docs/REGISTRO_TANDAS.md` |
| Estado de la última sesión (todas las apps) | `grep` en `~/Desktop/APLICACIONES/CEIBO_SESSION.md` |
| Seguridad de la suite (XSS, Semgrep, claves) | `~/Desktop/APLICACIONES/CLAUDE.md` |
| Reglas de trabajo de EcoSmart | este archivo |

Los mapas y el registro de fuentes **no se cargan solos** — se abren a demanda, uno a la vez. Están
armados sobre un commit y **no guardan números de línea** a propósito: la línea cambia en cada
edición, el nombre de la función no.

⚠️ **Este renglón decía «cada uno pesa menos de 20 KB (≈ 5k tokens)» y ERA FALSO para dos de ellos,
medido el 2026-10-11:** `panel-evidencia.md` 33 KB y `valvulas.md` 33 KB; los otros cuatro van de 18
a 25 KB. Los mapas crecen con cada tanda. **Medí el que vas a abrir antes de presupuestar contexto**
(`wc -c docs/mapa/*.md`), y si uno pasa de ~35 KB conviene partirlo en vez de seguir estirándolo.
⚠️ **Al 2026-10-12 hay SIETE mapas y el nuevo nació chico:** `vd-derecho.md` pesa 15,4 KB. Se
sacó a archivo propio en vez de colgarlo de `congenitas-otros.md` por la misma razón que el
glosario del panel: un mapa que crece con cada tanda termina siendo imposible de presupuestar.
⚠️ **Y al 2026-10-12 `panel-evidencia.md` está en 35,3 KB, o sea YA pasó ese techo.** La tanda del
glosario respetó la regla sacando su mapa a un archivo propio
(`panel-evidencia-terminos.md`, 15 KB) en vez de agregarle una sección; lo que le entró fueron tres
punteros. **La próxima tanda que lo toque conviene que lo parta.**
⚠️ **Al 2026-10-13 hay OCHO mapas y el nuevo también nació chico:** `doppler-mitral-grilla.md` pesa 8,9 KB. Se sacó a archivo propio en vez de agregarle una sección a `diastolica.md`, que está en 34,6 KB y a 400 bytes del techo.
⚠️ **Al 2026-10-14 hay DIEZ mapas y `diastolica.md` CRUZÓ el techo.** El de la tanda del aviso de
exclusiones y de la disfunción del VD salió a archivo propio
(`docs/mapa/exclusiones-laboratorio-vd.md`, **16,5 KB**) y lo que le entró a `diastolica.md` fue un
**puntero de siete líneas** — y aun así pasó de 34,6 a **35,2 KB**, o sea que cualquier cosa que se
le agregue ahora lo cruza. **La próxima tanda que lo toque tiene que partirlo**, igual que
`panel-evidencia.md` (35,3 KB) y `valvulas.md` (33,8 KB), que siguen esperando.
⚠️ **Al 2026-10-14, tras la tanda D2, hay DOCE mapas y `valvulas.md` VOLVIÓ a cruzar el techo —con
un PUNTERO de dieciséis líneas, de 34,5 a 35,4 KB—.** Hubo que partirlo otra vez: el bloque
«Constantes de cortes y bandas» salió a `docs/mapa/valvulas-constantes.md` (9,2 KB) y el mapa
volvió a **27,6 KB**. El de la tanda nació chico, `valvulas-ia-it-pantalla.md` (14,6 KB).
**Es la segunda vez que la regla se aplica DESPUÉS de cruzar: medir con `wc -c` ANTES de
escribir, no después.** Siguen esperando `panel-evidencia.md` (35,3 KB) y `diastolica.md` (35,2).
⚠️ **Y al 2026-10-13 hay NUEVE, porque `valvulas.md` CRUZÓ el techo y hubo que partirlo.** La tanda
de los cortes de la aórtica lo llevó a **40,8 KB**; su sección nueva salió a
`docs/mapa/aortica-cortes.md` (9,8 KB) y `valvulas.md` volvió a **32,0 KB** con un puntero de cinco
líneas. Es la primera vez que la regla se aplica **después** de cruzar el techo y no antes: conviene
medir con `wc -c` **antes** de escribir, no después.

⚠️ **Al 2026-10-15, tras el G3, `vd-derecho.md` quedó en 34,4 KB: a 600 bytes del techo.** La
sección del selector de VD/VI ya salió a archivo propio (`docs/mapa/vd-vi-selector.md`, 8,7 KB)
justamente por eso, y aun así el mapa pasó de 27,5 a 34,4. **La próxima tanda que lo toque tiene
que partirlo.** `informe-pdf-excel.md` quedó en 29,7 KB y `laboratorio-asociaciones-valvulas.md`
en 13,6. Siguen esperando `panel-evidencia.md` (35,3 KB) y `diastolica.md` (35,2).

⚠️ **Al 2026-10-24, tras la tanda G, el mapa nuevo nació chico** —`g-posoperatorio.md`, **16,5 KB**—
y los seis que recibieron un puntero quedaron medidos ANTES de escribirlo, que es la regla:
`informe-pdf-excel.md` **34,4 KB**, `congenitas-otros.md` 33,3, `panel-evidencia.md` 33,1,
`tests.md` 31,4, `referencias-subpestanas.md` 25,3 y `j2-hemo-onco-amiloide-pulmon.md` 15,7.
**`informe-pdf-excel.md` queda a 600 bytes del techo: la próxima tanda que lo toque tiene que
partirlo.**

⚠️ **Al 2026-11-10, tras la tanda PANT-31, el mapa nuevo nació mediano** —`pant31-hoja-ppt.md`,
**18,2 KB**— y los dos que recibieron un puntero quedaron medidos ANTES de escribirlo, que es la
regla: `pant30-documentos-protesis.md` **13,9 → 15,4 KB** y `tests-punteros-tandas.md`
**34,1 → 34,7 KB**. ⚠️ **Ese último queda a 300 bytes del techo: la próxima tanda que lo toque
tiene que partirlo.** Las fichas de los seis casos salieron a archivo propio
(`tests-fichas-795.md`, 10,2 KB) justamente por eso: `tests-fichas.md` está a menos de 1 KB del
suyo.

⚠️ **Al 2026-10-29, tras la tanda IMÁGENES, el mapa nuevo nació chico** —`img-guardadas.md`,
**17,3 KB**— y los cuatro que recibieron un puntero quedaron medidos ANTES de escribirlo, que es
la regla: `tests.md` **27,7 KB**, `informe-pdf-excel.md` 27,2 (no se tocó),
`imagenes-visor.md` **20,8 KB**, `e-carpentier-tricuspide-orejuela.md` **19,8 KB** y
`arneses-ab-mutacion.md` **15,0 KB**. La ficha del caso salió a archivo propio
(`tests-fichas-550.md`, 6,2 KB) en vez de engordar `tests.md`.

⚠️ **Al 2026-11-21, tras el PROMPT 7, el mapa nuevo nació mediano** —`p7-burbuja-silencio-botones.md`,
**16,8 KB**— y el que recibió el puntero quedó medido ANTES de escribirlo, que es la regla:
`p6-tanda-burbuja-formatos.md` **19,3 → 20,2 KB**. Las fichas de los siete casos salieron a archivo
propio (`tests-fichas-971.md`, **7,9 KB**) porque `tests-punteros-tandas.md` está en **36,4 KB** y
`tests-fichas.md` en 34,6: los dos **por encima** del techo.
⚠️ **Y POR ESO `tests-punteros-tandas.md` NO SE TOCÓ**: agregarle un puntero de tres líneas a un
archivo que ya cruzó el techo es exactamente lo que esta regla viene a evitar. El enlace a las
fichas nuevas vive en la tabla de arriba, que es donde se busca. **La próxima tanda que lo toque
tiene que partirlo** — hace ocho tandas que lo dice.

Sin importaciones automáticas (`@archivo`): un `@` acá vuelve a desbordar la ventana.

---

## Qué es EcoSmart y cómo se trabaja

- App clínica de ecocardiografía en **un solo `index.html`**: HTML + CSS + JS inline, sin build,
  sin frameworks. Hoy **14,67 MB / 203.907 líneas**, medido con `wc -c` y `wc -l` el 2026-12-08 al cierre del **lote 28** (las tablas del visor, parejas entre herramientas: cada tabla en su botón, el colapso de la VCI en la suya, la fila única de Área, el auto-armado, la ✕ única y el aviso de la AD), sobre el árbol ya sellado: sello **`v20261208-2020`**, md5 **`be25877c`**.
  El diff del lote 28 son **422 líneas agregadas y 77 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `570613a` **sobre el árbol ya sellado**, de las que **179 son código
  de verdad**, 235 comentario y 8 en blanco — las 422 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  ⚠️ **ES EL SEGUNDO SELLO DE LA TANDA Y EL PRIMERO NO VALE COMO LÍNEA BASE**: el primero,
  `v20261208-1920` con md5 `c884df70` y 203.863 líneas, es el del árbol con el que corrió la
  primera pasada de la suite completa — la que destapó **diez rojos nuevos**. Después entró el
  **ajuste del médico del 08/12** sobre la TAREA 4 (la fila vacía de Área que no se repite en la
  otra vista) y las adaptaciones de esos diez casos. Todo lo que se mide se mide sobre ESTE.
  **LOS NUEVE PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`
  y `<textarea>`. Así que **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción**, y **cero claves y contraseñas**. **Semgrep queda en su línea base exacta de
  126 WARNING / 0 ERROR.**
  **CERO ids nuevos**: el único `id="` que el diff muestra es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió — así que **ninguno de los 35 barridos destructivos por
  sufijo o prefijo de id aplica**. Lo que entra son **atributos** —`data-areas-corr` y
  `data-areas-borrar`— y el marcado del selector de colapso, que conserva su
  `data-dop-vcicol`.
  **Y CERO CORTES CLÍNICOS, cero umbrales, cero fórmulas de severidad y cero bandas movidas**: el
  único corte que se consulta es la banda de `_labRango` para las cuatro áreas —`ai_area` y
  `ad_area` 3-60 cm², `vd_area_d` 3-60, `vd_area_s` 1-50—, que se **lee** y no se escribe. Lo que
  este lote mueve es **cuándo se ve** una tabla, **dónde vive** un control, **qué ofrece** una
  fila y **qué dice** un texto.
  ⚠️ **POR OCTOGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 570613a:index.html` da **203.562** líneas y el
  md5 **`72baf43e`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261207-0740`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,64 MB / 203.562 líneas**, medido el 2026-12-07 al cierre del **lote 27** (la PmAD y la PSAP del visor con la VCI del visor, el texto de Área por vista y los dos cocientes de L26-g), sobre el árbol ya sellado: sello **`v20261207-0740`**, md5 **`72baf43e`**.)
  El diff del lote 27 son **149 líneas agregadas y 18 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `7d560ae` **sobre el árbol ya sellado**, de las que **48 son código
  de verdad**, 100 comentario y 1 en blanco — las 149 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  **LOS NUEVE PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`
  y `<textarea>`. Así que **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción**, y **cero claves y contraseñas**. **Semgrep queda en su línea base exacta de
  126 WARNING / 0 ERROR.**
  **CERO ids nuevos**: el único `id="` que el diff muestra es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió — así que **ninguno de los 35 barridos destructivos por
  sufijo o prefijo de id aplica**.
  **Y UN SOLO CORTE CLÍNICO SE CONSULTÓ SIN MOVERLO**: `pmadEstimar` con sus **3 / 8 / 15 mmHg** y
  el corte de la VCI en **21 mm**. Cero umbrales, cero fórmulas de severidad y cero bandas
  movidas: lo que este lote mueve es **de qué diámetro se alimenta** la PmAD del visor, **cuándo**
  un rótulo dice «provisoria», **qué dice abajo** una fila y **qué oración sale** de un texto de
  ayuda según la ventana de la vista.
  ⚠️ **POR OCTOGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 7d560ae:index.html` da **203.431** líneas,
  **14.631.492** bytes y el md5 **`9696d4b9`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261207-0010`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,63 MB / 203.431 líneas**, medido el 2026-12-07 al cierre del **lote 26** (el círculo del área de la AI, una tabla por herramienta, el colapso de la VCI sincronizado y el modo M), sobre el árbol ya sellado: sello **`v20261207-0010`**, md5 **`9696d4b9`**.)
  El diff del lote 26 son **481 líneas agregadas y 56 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `dbc05d3` **sobre el árbol ya sellado**, de las que **196 son código
  de verdad**, 277 comentario y 8 en blanco — las 481 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  **OCHO DE LOS NUEVE PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. Así que **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción**, y **cero claves y contraseñas**. El noveno, `innerHTML`, aparece **UNA** vez y es
  **`c.innerHTML = ''`** —la cadena vacía con la que el biplano se esconde—, así que **Semgrep
  queda en su línea base exacta de 126**.
  **CERO ids nuevos**: el único `id="` que el diff muestra es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió — así que **ninguno de los 35 barridos destructivos por sufijo
  o prefijo de id aplica**.
  **Y UN SOLO CORTE CLÍNICO SE CONSULTÓ SIN MOVERLO**: `pmadEstimar` con sus **3 / 8 / 15 mmHg** y
  el corte en **21 mm**. Cero umbrales, cero fórmulas de severidad y cero bandas movidas: lo que
  este lote mueve es **de dónde sale** un valor, **qué tabla se ve** con cada herramienta, **dónde
  vive** una fila, **quién es el dueño** del colapso de la VCI y **qué componente** de una
  distancia se mide en modo M.
  ⚠️ **POR OCTOGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show dbc05d3:index.html` da **203.006** líneas,
  **14.600.435** bytes y el md5 **`bab67263`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,60 MB / 203.006 líneas**, medido el 2026-12-06 al cierre del **lote 25** (las tablas en la columna de su vista, el Área sin tabla vacía, el tacho del volumen de la AI, la PmAD de la VCI y el número que se muestra), sobre el árbol ya sellado: sello **`v20261206-1107`**, md5 **`bab67263`**.)
  El diff del lote 25 son **544 líneas agregadas y 117 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `6e23abc` **sobre el árbol ya sellado**, de las que **254 son código
  de verdad**, 284 comentario y 6 en blanco — las 544 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  **LOS NUEVE PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria, que es lo
  que la orden pedía textualmente: `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`,
  `iframe`, `<input>`, `<select>` y `<textarea>`. Así que **cero campos guardados nuevos** y las
  **457** columnas quietas **por construcción**, y **cero claves y contraseñas**.
  **CERO ids nuevos**: el único `id="` que el diff muestra es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió. **Semgrep queda en su línea base exacta de 126.**
  **Y UN SOLO CORTE CLÍNICO SE MIRÓ SIN MOVERLO**: `pmadEstimar` con sus **3 / 8 / 15 mmHg** y el
  corte en **21 mm** se **consulta**, no se reescribe — lo que la TAREA 4 hace es dejar de inventar
  una presión de fábrica de 10 y usar la que el informe ya usa. Lo demás que esta tanda mueve es
  **dónde vive** una tabla, **cuándo** aparece una fila, **qué pregunta** un tacho y **cuántos
  decimales** publica una celda.
  ⚠️ **POR OCTOGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 6e23abc:index.html` da **202.579** líneas,
  **14.567.839** bytes y el md5 **`d751bfc1`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,57 MB / 202.579 líneas**, medido el 2026-12-05 al cierre del **lote 24** (el tacho que elimina, un solo botón «Visor abierto», el aviso del cine de un cuadro y el eje más corto de la aurícula), sobre el árbol ya sellado: sello **`v20261205-2328`**, md5 **`d751bfc1`**.)
  El diff del lote 24 son **346 líneas agregadas y 67 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `8dc59fc` **sobre el árbol ya sellado**, de las que **180 son código
  de verdad**, 157 comentario y 9 en blanco — las 346 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, claves y
  contraseñas nuevos —contados sobre las líneas agregadas y no de memoria—, y **CERO** `<input>`,
  `<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas
  quietas **por construcción**. **Semgrep queda en su línea base exacta de 126.**
  **UN solo id nuevo**, y lo crea el JS: **`cine-desc-fijo`**, la ✕ que descarta la sesión oculta.
  El único `id="` que el diff muestra en el marcado es `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió. Lo demás que entra son **clases** —`img-bib-pdf`,
  `img-bib-del`, `img-pdf-x` y `cine-desc-reng`— y **atributos** —`data-cine-desc` y
  `data-clnk-cine-1cuadro`—.
  ⚠️ **`cine-desc-fijo` NO CAE EN NINGUNO DE LOS 35 BARRIDOS DESTRUCTIVOS POR SUFIJO O PREFIJO DE
  ID DEL ARCHIVO** (26 `id$=` y 9 `id^=`), verificado uno por uno.
  **Y UN SOLO corte clínico movido, el de la TAREA 4**: el eje largo del volumen **biplano de la
  AURÍCULA** pasa del más largo al **más CORTO**, que es lo que la Tabla 11 de Lang 2015 escribe.
  El del **ventrículo** no se toca, los cortes de `AI_VOL_BANDAS` tampoco, y lo que mueve está
  medido: el biplano de los insumos del lote 19 baja de **30,2613 a 28,5644 mL** (−5,61 %). Todo
  lo demás que este lote toca es **cómo se ven y qué reciben el toque** dos controles de una celda,
  **cuál de dos botones se muestra**, y **qué dice** un cartel nuevo.
  ⚠️ **POR OCTOGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 8dc59fc:index.html` da **202.300** líneas,
  **14.550.251** bytes y el md5 **`77180be4`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,55 MB / 202.300 líneas**, medido con `wc -c` y `wc -l` el 2026-12-02 al cierre del **lote 23** (la tarjeta «Datos para el ecógrafo» en dos bloques, el panel «Comprobar la conexión» y los cuatro «?» de ayuda), sobre el árbol ya sellado: sello **`v20261202-0836`**, md5 **`77180be4`**.)
  El diff del lote 23 son **684 líneas agregadas y 5 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `8913fe4` **sobre el árbol ya sellado**, de las que **435 son
  código de verdad**, 215 comentario y 34 en blanco — las 684 cierran exacto, y el filtro lleva
  el estado del comentario de bloque.
  Con **CERO** `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, claves y
  contraseñas nuevos —contados sobre las líneas agregadas y no de memoria—, y **CERO** `<input>`,
  `<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457**
  columnas quietas **por construcción**. **Semgrep queda en su línea base exacta de 126.**
  **CINCO ids nuevos en el marcado** —`cfg-clnk-comprob`, `cfg-clnk-comprob-fila`,
  `cfg-clnk-comprob-btn`, `cfg-clnk-ping-slot` y `cfg-clnk-codigo-slot`—; el sexto que el diff
  muestra, `eco-build-sello`, **ya existía** y reaparece porque el sello cambió.
  ⚠️ **LOS CINCO LLEVAN EL PREFIJO `cfg-`, QUE ES LO QUE LOS DEJA FUERA DEL CENSO DEL ESTUDIO Y
  DEL EXCEL POR LAS DOS LISTAS A LA VEZ** (`_noEsDelEstudio` y `_CAMPOS_FUERA_DEL_ESTUDIO`), y
  **ninguno de los cinco cae en ninguno de los 35 barridos destructivos por sufijo o prefijo de
  id del archivo** (26 `id$=` y 9 `id^=`), verificado uno por uno.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y CERO bandas movidas**: lo
  que este lote mueve es **cómo se muestran los datos de red** de la computadora y del ecógrafo en
  la pantalla de Configuración, y **qué dice** un panel de diagnóstico cuyos textos escribe el
  puente. **No escribe en el informe, el EN SUMA, el PDF, el PPT ni el Laboratorio.**
  ⚠️ **POR SEPTUAGÉSIMA OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 8913fe4:index.html` da **201.621**
  líneas, **14.509.293** bytes y el md5 **`ff78b6dd`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,51 MB / 201.621 líneas**, medido con `wc -c` y `wc -l` el 2026-12-02 al cierre del **lote 22** (el Simpson LEAN, el volumen de la AI y los treinta y tres pares declarados), sobre el árbol ya sellado: sello **`v20261202-0341`**, md5 **`ff78b6dd`**.)
  El diff del lote 22 son **887 líneas agregadas y 224 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `d71119c` **sobre el árbol ya sellado**, de las que **390 son código
  de verdad**, 482 comentario y 15 en blanco — las 887 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  ⚠️ **ES EL SEGUNDO SELLO DE LA TANDA Y EL PRIMERO NO VALE COMO LÍNEA BASE**: el primero,
  `v20261202-0229` con md5 `d085e9a4` y 201.611 líneas, es el del árbol con el que corrió el primer
  barrido; después entró **lo que la suite completa destapó** —los dos textos que dicen dónde está
  el resultado, que el lote 19 había escrito «en este mismo panel» apoyado en el espejo y que al
  retirarlo volvieron a ser **falsos** para la tabla—. Todo lo que se mide se mide sobre ESTE.
  Con **CERO** `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, claves y contraseñas
  nuevos —contados sobre las líneas agregadas y no de memoria—, **CERO** `<input>`, `<select>` y
  `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas quietas
  **por construcción**, **CERO ids nuevos en el marcado** —el único `id="` que el diff muestra es
  `eco-build-sello`, que **ya existía** y reaparece porque el sello cambió— y **UN** solo
  `innerHTML`, el de `_medFilaVistaPoner`, que recibe un marcado armado **sólo con literales de
  este archivo**, `escHtml` y números: **Semgrep queda en su línea base exacta de 126.**
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y CERO bandas movidas**: lo
  que este lote mueve es **dónde se dibuja** un resultado, **qué fila tiene círculo** y **a qué
  campo del informe lo manda**. La única cosa que entra al formulario es una **opción** de un
  `select` que ya existía, «Simpson monoplano» en `fevi_met`, que es lo que cierra la **PARADA del
  lote 17**.
  ⚠️ **LOS CUATRO IDS QUE EL JS CREA —`cine-simp-fila` y `cine-aiv-fila`, prefijados por vista—
  NO CAEN EN NINGUNO DE LOS 35 BARRIDOS DESTRUCTIVOS POR SUFIJO O PREFIJO DEL ARCHIVO** (26
  `id$=` y 9 `id^=`), verificado uno por uno.
  ⚠️ **POR SEPTUAGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show d71119c:index.html` da **200.958**
  líneas, **14.459.221** bytes y el md5 **`7653aa17`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,46 MB / 200.958 líneas al cierre del **lote 21** (el cine que llegó completo y no se puede reproducir: el cartel, el botón «Convertir para ver» y los dos encabezados de §Q4), sobre el árbol ya sellado: sello **`v20261202-0021`**, md5 **`7653aa17`**.
  El diff del lote 21 son **241 líneas agregadas y 4 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `6ccc86f` **sobre el árbol ya sellado**, de las que **144 son código
  de verdad**, 86 comentario y 11 en blanco — las 241 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `innerHTML`, `eval(`, `new Function`, `insertAdjacentHTML`, `document.write`,
  `localStorage`, claves, contraseñas y `fetch(` directos nuevos —contados sobre las líneas
  agregadas y no de memoria—, **CERO** `<input>`, `<select>` y `<textarea>` nuevos, así que **cero
  campos guardados nuevos** y las **457** columnas quietas **por construcción**, y **CERO ids
  nuevos en el marcado**: el único `id="` que el diff muestra es `eco-build-sello`, que **ya
  existía** y reaparece porque el sello cambió. Lo único nuevo es un **atributo**,
  `data-clnk-cine-nova`, que no entra a ninguno de los barridos por id del archivo.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad**: lo que este lote mueve
  es **cuándo** se dibuja un cartel en vez de un visor, **qué dice**, y **qué se le pide** al
  conector cuando el médico aprieta un botón. **Semgrep queda en su línea base exacta de 126.**
  ⚠️ **POR SEPTUAGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 6ccc86f:index.html` da **200.721** líneas,
  **14.444.480** bytes y el md5 **`738b28e5`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,44 MB / 200.721 líneas al cierre del **lote 20** (el visor que se oculta sin perder nada, los dos accesos de vuelta, maximizar desde la barra y los textos del strain auricular), sobre el árbol ya sellado: sello **`v20261130-2059`**, md5 **`738b28e5`**.
  El diff del lote 20 son **612 líneas agregadas y 71 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `2e19391` **sobre el árbol ya sellado**, de las que **221 son código
  de verdad**, 374 comentario y 17 en blanco — las 612 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `eval(`, `new Function`, `fetch(`, `iframe`, `localStorage`, claves y contraseñas
  nuevos, **CERO** `<input>`, `<select>` y `<textarea>` nuevos —así que **cero campos guardados
  nuevos** y las **457** columnas quietas **por construcción**— y **UN** solo `innerHTML`, que
  recibe **la cadena vacía** o un marcado armado **sólo con literales de este archivo**: ni un dato
  del paciente, así que **Semgrep queda en su línea base exacta de 126**.
  **DOS ids nuevos en el marcado** —`cine-hdr-cine-fs` e `img-visor-slot`—; el tercero que el diff
  muestra, `cine-cerrar-todo`, **ya existía**.
  ⚠️ **Y EL PRIMERO TERMINA EN `cine-fs` A PROPÓSITO**: `cineFsSync` recorre
  `#cine-ov [id$="cine-fs"]` para poner el `aria-pressed` y el `title` de **todos** los botones de
  pantalla completa, así que éste entra en ese barrido sin una segunda lista —lo único propio es su
  rótulo de texto, que los de la imagen no tienen—. Verificado contra los **35** barridos
  destructivos por sufijo o prefijo de id del archivo (26 `id$=` y 9 `id^=`), uno por uno:
  **ninguno de los dos cae en uno destructivo**.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero cálculos**: lo que
  este lote mueve es **cuándo se esconde** un visor, **por dónde se vuelve** a él, **de qué tamaño**
  se ve y **qué dice** un texto de ayuda.
  ⚠️ **POR SEPTUAGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 2e19391:index.html` da **200.180** líneas,
  **14.404.794** bytes y el md5 **`0f7d4222`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,40 MB / 200.180 líneas al cierre del **lote 19** (el resultado en cada vista, las rayas dentro del contorno, el color del círculo y el texto cortado), sello **`v20261130-0128`**, md5 **`0f7d4222`**.)
  El diff del lote 19 son **431 líneas agregadas y 65 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `f25d816` **sobre el árbol ya sellado**, de las que **219 son código
  de verdad**, 195 comentario y 17 en blanco — las 431 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `eval(`, `new Function`, `fetch(`, `iframe`, `localStorage`, claves y contraseñas
  nuevos, **CERO** `<input>`, `<select>` y `<textarea>` nuevos —así que **cero campos guardados
  nuevos** y las **457** columnas quietas **por construcción**— y **DOS** `innerHTML`, que son
  `e.innerHTML = ''` —la cadena vacía, con la que un espejo se limpia antes de recibir su clon— y
  una **lectura** (`String(n.innerHTML || '')`, con la que se decide si el canónico tiene algo que
  espejar). Ninguno de los dos recibe una concatenación, así que **Semgrep queda en su línea base
  exacta de 126**.
  **CERO ids nuevos en el marcado**: el único `id="` que el diff muestra es `cine-biplano-integ`,
  que **ya existía** y reaparece porque se le agregó su marca `data-bipinteg`. Los **nueve** que el
  espejo crea —`<pfx>cine-simp-uni-esp`, `<pfx>cine-biplano-esp`, `<pfx>cine-aiv-uni-esp` y sus
  tres hermanos `-espm` del nivel del modal— los crea el JS, y **ninguno cae en ninguno de los 35
  barridos destructivos por sufijo o prefijo de id del archivo** (26 `id$=` y 9 `id^=`), verificado
  uno por uno.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y CERO cálculos de volumen**:
  lo que esta tanda mueve es **dónde se dibuja** un panel, **de dónde a dónde** va una raya, **cuándo**
  se repinta un círculo y **cuántas celdas** toma un valor de texto. La mayor diferencia entre el
  diámetro que el volumen usa y el largo de la raya que se dibuja es **CERO**, medido en tres
  contornos.
  ⚠️ **POR SEPTUAGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show f25d816:index.html` da **199.814** líneas,
  **14.381.188** bytes y el md5 **`2224da23`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,38 MB / 199.814 líneas al cierre del **lote 17** (las ventanas del Simpson, su panel, y el volumen de la aurícula izquierda), sello `v20261129-1248`, md5 `2224da23`.)
  El diff del lote 17 son **763 líneas agregadas y 27 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `c7a87a2` **sobre el árbol ya sellado**, de las que **410 son código
  de verdad**, 334 comentario y 19 en blanco — las 763 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `eval(`, `new Function`, `fetch(`, `iframe`, `localStorage`, claves y contraseñas
  nuevos, **CERO** `<input>`, `<select>` y `<textarea>` nuevos —así que **cero campos guardados
  nuevos** y las **457** columnas quietas **por construcción**— y **DOS** `innerHTML`, los dos del
  pintor de la tabla nueva: `c.innerHTML = ''` —la cadena vacía— y `c.innerHTML = html`, cuyo
  marcado sale de constantes del archivo y de números, con los rótulos saliendo de `_SIMP_VISTAS` y
  lo que viene del círculo ya escapado. **Semgrep queda en su línea base exacta de 126.**
  **TRES ids nuevos y ninguno es un control**: `cine-aiv-uni` —un `div` sin un solo campo adentro—
  y `cine-med-aiv` / `b-cine-med-aiv`, que el registro `_MED_HERRS` emite y cablea con el prefijo
  de su vista. **Los tres verificados contra los 26 barridos por sufijo y los 9 por prefijo del
  archivo, uno por uno: ninguno cae en uno.** Censo medido en el navegador en los **dos** árboles:
  **1138** controles con id con el visor cerrado y **1140** con el visor abierto —el +2 es
  `cine-cap-etiq` y `cine-slider`, que el visor crea, y es **preexistente**—, con **381** claves de
  `LAB_XLS_MAP`.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad**: lo que entra reusa
  `_medAreaValidar`, `_simpEje`, `_simpDiametros`, `_simpVolumenML`, `getBSA()` y
  `aiVolClasificar`, que son los dueños que la app ya tiene.
  ⚠️ **POR SEPTUAGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show c7a87a2:index.html` da **199.078** líneas,
  **14.333.680** bytes y el md5 **`89069c17`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,33 MB / 199.078 líneas al cierre del **lote 16**, sello `v20261129-0237`, md5 `89069c17`.)
  El diff del lote 16 son **381 líneas agregadas y 30 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `259dac1` **sobre el árbol ya sellado**, de las que **221 son código
  de verdad**, 146 comentario y 14 en blanco — las 381 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `innerHTML`, `eval(`, `new Function`, claves, contraseñas, `fetch`, `iframe` y
  `localStorage` nuevos, **CERO** `<input>`, `<select>` y `<textarea>` nuevos y **CERO ids nuevos
  en el marcado** —el único `id="` que el diff muestra es `eco-build-sello`, que ya existía y
  reaparece porque el sello cambió—, así que **cero campos guardados nuevos** y las **457**
  columnas quietas **por construcción**. Medido en el navegador en los **dos** árboles: **1138**
  controles con id, **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]` y **381**
  claves de `LAB_XLS_MAP`, los cinco **idénticos**.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas**: las siete filas nuevas le preguntan a
  un dueño que la app YA tiene —`_oriEstenGrado`, `_ccContr`, `aiVolClasificar`,
  `aiAreaClasificar`, `aiDiamDilatado` y `adAreaCat`— y no definen un solo umbral; los dos
  arreglos del visor mueven **qué vista contesta** y **qué marca se dibuja**, no un número.
  ⚠️ **EL REPARTO DEL DIFF SE CONTÓ Y NO SE AFIRMÓ**: de los **19** hunks, **5** caen en el
  catálogo y el registro de globos de la orientación, **3** en el dueño de la vista del cajón,
  **3** en el pintor, **6** en `dopArmar` / `d2Armar` / `_medAreaUp` / `cineToggle` y los **2**
  restantes son el sello. **CERO hunks en cualquier otra parte del archivo.**
  ⚠️ **POR SEPTUAGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 259dac1:index.html` da **198.727** líneas,
  **14.302.837** bytes y el md5 **`3eb7d8e6`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,30 MB / 198.727 líneas, medido el 2026-11-29 al cierre del **lote 15** (la Fallot reparada con sus campos propios, el visor en pantalla completa, las capas que se veían y «Causas a considerar»), sobre el árbol ya sellado: sello **`v20261129-0017`**, md5 **`3eb7d8e6`**.)
  El diff del lote 15 son **1099 líneas agregadas y 25 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `0bdd9d8` **sobre el árbol ya sellado**, de las que **724 son código
  de verdad**, 326 comentario y 49 en blanco — las 1099 cierran exacto, y el filtro lleva el
  estado del comentario de bloque.
  Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y **UN** solo
  `innerHTML` nuevo: `bi.innerHTML = '&#9432;'`, la **entidad literal** del glifo ⓘ y ni un dato de
  nadie — las otras cinco apariciones del diff son los **comentarios** que declaran que el
  `innerHTML` del botón de pantalla completa ERA el defecto y que los iconos se dibujan con
  `createElementNS`. **Semgrep queda en su línea base exacta de 126.**
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos: **cero campos guardados nuevos** y las
  **457** columnas quietas **por construcción**, y lo mide TC-1092 (E1) censando los **1138**
  controles con id del documento antes y después de abrir el cajón.
  **UN solo id nuevo en el marcado** —`ori-btn`, el cuadradito de orientación—; los otros dos que
  el diff muestra, `eco-build-sello` y `tdf-concl`, ya existían. **No cae en ninguno de los
  treinta y seis barridos destructivos por sufijo o prefijo de id del archivo** (27 `id$=` y 9
  `id^=`), verificado uno por uno.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas**: lo que cambia es **qué despierta** una
  sección, **dónde se monta** una capa, cómo se ve un botón y un panel de lectura nuevo que no
  define un solo corte —cada fila pregunta por la categoría que la app ya calcula—.
  ⚠️ **POR SEPTUAGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 0bdd9d8:index.html` da **197.653** líneas,
  **14.232.419** bytes y el md5 **`c4b55dec`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,23 MB / 197.653 al cierre del **lote 14** (el flujo del Strain VI, la calibración, un solo «Guardar en biblioteca» y menos texto en la columna), sobre el árbol ya sellado: sello **`v20261128-1550`**, md5 **`c4b55dec`**.
  El diff del lote 14 son **617 líneas agregadas y 146 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `9dc1c9b` **sobre el árbol ya sellado**, de las que **305 son código
  de verdad**, 290 comentario y 22 en blanco — las 617 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos: **cero campos guardados nuevos** y las
  **457** columnas quietas **por construcción**. **UN solo id nuevo en el marcado** —`cine-cal-nota`,
  que es un `span` y no un control— y **no cae en ninguno de los barridos destructivos por sufijo o
  prefijo de id del archivo**, verificado uno por uno.
  ⚠️ **SU PRIMER NOMBRE TERMINABA EN «-aviso» Y HUBO QUE RENOMBRARLO**: `limpiarCampos` —«Nuevo
  estudio»— barre `[id$="-aviso"]` poniendo `textContent` vacío, que es la trampa que PANT-30 pagó
  con `doc-aviso`. Acá el daño habría sido menor —ese nodo lo reescribe `_medCalAvisoSync` en cada
  repintado— pero el id se eligió fuera del barrido, que es la única forma de que no dependa de ese
  orden.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas**: lo que cambia es el flujo del Strain
  VI, dónde vive un texto y cuántos botones hay.
  ⚠️ **POR SEPTUAGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 9dc1c9b:index.html` da **197.182** líneas,
  **14.201.489** bytes y el md5 **`72f3013e`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,20 MB / 197.182 al cierre del **lote BIB-1** (el índice de la miniatura de la biblioteca: cada una abría otro archivo), sobre el árbol ya sellado: sello **`v20261128-1227`**, md5 **`72f3013e`**.
  El diff del lote BIB-1 son **45 líneas agregadas y 1 quitada** en `index.html`, medido con
  `git diff --numstat` contra `0c59a41` **sobre el árbol ya sellado**, de las que **8 son código de
  verdad**, 34 comentario y 4 en blanco — las 45 cierran exacto, y el filtro lleva el estado del
  comentario de bloque.
  Con **CERO** `innerHTML`, `eval(`, `new Function`, claves, contraseñas, `fetch`, `iframe` y
  `localStorage` nuevos; **CERO** `<input>`, `<select>` y `<textarea>` nuevos y **CERO ids nuevos**
  —no hay un solo `id="` en las líneas agregadas—, así que **cero campos guardados nuevos** y las
  **457** columnas quietas **por construcción**. **Semgrep queda en su línea base exacta de 126.**
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas**: lo que cambia es **de qué archivo es
  la tarjeta que se toca**.
  ⚠️ **POR SEXAGÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 0c59a41:index.html` da **197.138** líneas,
  **14.198.023** bytes y el md5 **`c1c7de77`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,20 MB / 197.138 al cierre del **lote post-PR13** (ocho grupos: la captura del mapa, el copiado a Pages, los textos, el retroceso del trazado, «Cambiar vista», el LARS y el strain del VD, la flecha del SGL y la pantalla completa del visor), sello **`v20261128-0316`**, md5 **`c1c7de77`**.)
  El diff del lote son **683 líneas agregadas y 51 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `d3e08ed` **sobre el árbol ya sellado**, de las que **343 son código
  de verdad**, 312 comentario y 28 en blanco —las 683 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa—.
  Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y **UN** solo
  `innerHTML` nuevo: `b.innerHTML = on ? '&#9986;' : '&#9974;'`, **dos entidades literales** y ni un
  dato de nadie — **Semgrep queda en su línea base exacta de 126**.
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos: el único `<input` que el diff muestra es la
  **misma** casilla `hfaicos_bnp`, cuya línea reaparece porque se le cambió la ayuda **dentro** de
  su `<label>`. Medido en los **dos** árboles con la misma sonda y con el detector de que son dos:
  **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]` y **381** claves de
  `LAB_XLS_MAP`, los cuatro **idénticos**, o sea **cero campos guardados nuevos** y las **457**
  columnas quietas.
  **TRES ids nuevos** —`cine-fs` y `cine-ctrl`, prefijados por vista, y `cine-fs-senial`, que se
  crea al vuelo—, más los dos botones `cine-str-cambiar` y `cine-str-seguir`: **ninguno de los
  cinco cae en ninguno de los barridos destructivos por sufijo o prefijo de id del archivo**,
  verificado uno por uno. Y **UN globo nuevo**: `VINFO` pasa de **156 a 157**, por `hfaicos-bnp`.
  **Y CERO cortes clínicos movidos**: los dos que la orden mandaba revisar quedaron **verificados
  con folio y sin tocar** —el strain de pared libre del VD en **−20 %** (ASE 2025 de corazón
  derecho, Tabla 1, hoja 5, folio 145) y el reservorio de la AI en **18 %** (Thomas 2025, hoja 23,
  folio 1007, donde el comité lo respalda)—.
  ⚠️ **POR SEXAGÉSIMA OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show d3e08ed:index.html` da **196.460** líneas,
  **14.152.672** bytes y el md5 **`a1b7f9a3`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,15 MB / 196.460 al cierre de la tanda **PR13** (el mapa de strain por territorios del visor: su leyenda y sus seis sectores), sello **`v20261125-0728`**, md5 **`a1b7f9a3`**.)
  El diff de PR13 son **294 líneas agregadas y 168 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `e4ee124` **sobre el árbol ya sellado**, de las que **179 son código
  de verdad**, 104 comentario y 11 en blanco —las 294 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa—.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos. **CERO ids nuevos**: el único que el diff
  muestra —`eco-build-sello`— ya existía y reaparece porque el sello cambió, así que **cero campos
  guardados nuevos** y las **457** columnas quietas **por construcción**: lo que entra son
  constantes y funciones de dibujo, sin un solo control.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad movidos**: la paleta
  (`STRAIN_PAL`), su función de tramo (`strainTramoDe`), la pestaña SGL, el cálculo del SGL del pie
  y la fórmula por pared quedan **idénticos** —la TAREA 3 los **verifica** y no los cambia—; lo que
  esta tanda mueve es **un dibujo y su leyenda**.
  ⚠️ **POR SEXAGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show e4ee124:index.html` da **196.334** líneas,
  **14.144.856** bytes y el md5 **`b556f081`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,14 MB / 196.334 al cierre de la tanda **PR12** (el tamaño del texto copiado con formato, el corte de RWT, el rango de NT-proBNP y la paleta del mapa de SGL del visor), sello **`v20261125-0132`**, md5 **`b556f081`**.)
  El diff de PR12 son **97 líneas agregadas y 40 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `2830208` **sobre el árbol ya sellado**, de las que **66 son código
  de verdad** y 31 comentario —las 97 cierran exacto, y el filtro lleva el estado del comentario de
  bloque, que es lo que de verdad separa código de prosa—.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos: el único `<input` que el diff muestra es la
  **misma** casilla `hfaicos_bnp`, cuya línea reaparece porque se le agregó el renglón de ayuda
  **dentro de su `<label>`**. **CERO ids nuevos**: los dos que el diff muestra —`hfaicos_bnp` y
  `eco-build-sello`— ya existían, y el segundo reaparece porque el sello cambió. Lo que entra es un
  **`<span>` sin `id`**, que es lo que lo deja fuera del censo del estudio y del Excel **por
  construcción**: medido en los dos árboles, **805** `input[id]`, **293** `select[id]` y **18**
  `textarea[id]`, los tres **idénticos**, o sea **cero campos guardados nuevos** y las **457**
  columnas quietas.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad movidos**: la TAREA 2
  **no cambió una línea** —el corte de RWT ya estaba en «0,42 incluido» en las cinco superficies—,
  la TAREA 3 agrega un **rango de ayuda rotulado como criterio de la aplicación** que no vota en
  ningún puntaje, y la TAREA 5 cambia **la paleta** con la que un diagrama se pinta sin mover un
  solo valor medido ni graduar nada.
  ⚠️ **POR SEXAGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 2830208:index.html` da **196.277** líneas,
  **14.139.933** bytes y el md5 **`a5ce3ab2`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,14 MB / 196.277 al cierre de la tanda **PR9** (la tabla de cálculos de strain, el PDF «Tipo Word», los recuadros del PDF y el ingreso del SGL), sello **`v20261124-2316`**, md5 **`a5ce3ab2`**.)
  El diff de PR9 son **387 líneas agregadas y 110 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `1932582` **sobre el árbol ya sellado**, de las que **190 son código
  de verdad** y 197 comentario —las 387 cierran exacto, y el filtro lleva el estado del comentario
  de bloque, que es lo que de verdad separa código de prosa—.
  Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, **CERO** `<input>`,
  `<select>` y `<textarea>` nuevos y **UNA** sola aparición de `innerHTML`, que es el **comentario**
  que declara que los tres dibujos de la tabla se arman con `createElementNS` y no con ninguno.
  **CERO ids nuevos en el marcado**: el único que el diff muestra, `eco-build-sello`, ya existía y
  reaparece porque el sello cambió. Lo nuevo son **clases** —`sc-ico`, `sc-lin`— y **atributos**.
  **CERO campos guardados nuevos y las 457 columnas quietas**, y es **por construcción**: lo que
  esta tanda agrega son botones sin `id`, constantes y reglas de CSS. Medido en el navegador en los
  **dos** árboles con la misma sonda: **812** `input[id]`, **297** `select[id]`, **29**
  `textarea[id]` y **381** claves de `LAB_XLS_MAP`, los cuatro **idénticos**.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad movidos**: lo que entra son
  una regla de ingreso declarada como criterio de la aplicación, un redondeo final, tamaños de
  letra del papel y una separación de dibujo.
  ⚠️ **POR SEXAGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 1932582:index.html` da **196.000** líneas,
  **14.120.052** bytes y el md5 **`0dc4d160`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,12 MB / 196.000 al cierre de la tanda **PR8** (los cuadros, el copiado con formato, el PDF Tipo Word, el SGL y la tabla de cálculos de strain), sello **`v20261124-1923`**, md5 **`0dc4d160`**.)
  ⚠️ **ES EL TERCER SELLO DE LA TANDA Y LOS DOS ANTERIORES NO VALEN COMO LÍNEA BASE, y los dos
  resellos los pidió una medición.** El primero, `v20261124-1642` con md5 `87cbbdfd` y 195.987
  líneas, es el del árbol con el que corrió el primer barrido de mutaciones. El segundo,
  `v20261124-1851` con md5 `358a030a` y 195.994, entró por **un arreglo de una línea que la sonda
  encontró y la lectura no**: los ítems del EN SUMA del estilo «Tipo Word» salían en **negrita
  cursiva**, porque `fif(8)` deja la letra así para las nueve plantillas y los ítems la heredaban
  del rótulo «EN SUMA:», mientras la orden pide que el narrativo salga con el **mismo formato que
  el copiado del informe**, donde los ítems son renglones de una lista llana. Y el tercero, por
  **lo que destapó la pasada de lotes**: los diez globos ⓘ de la tabla de cálculos llevaban un
  atributo `title`, y **TC-500 (A3)** —un caso maduro— exige que *ningún* globo de la app lo lleve,
  porque la explicación vive en la tarjeta que el globo abre y un `title` encima pone un segundo
  cartel compitiendo con ella. Los otros dos botones de la celda sí lo llevan: no son globos. Todo
  lo que se mide se mide sobre ESTE.
  El diff de PR8 son **1.107 líneas agregadas y 139 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `d6f8326` **sobre el árbol ya sellado**, de las que **753 son código
  de verdad**, 351 comentario y 3 en blanco — las 1.107 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, **CERO** `<input>`,
  `<select>` y `<textarea>` nuevos en el marcado y **UNA** sola aparición de `innerHTML`, que es
  `d.innerHTML = html` —el nodo editable fuera de pantalla con el que el portapapeles conserva el
  formato—: ese `html` lo arma esta misma tanda pasando **cada** valor del paciente por
  `_cwEscHtml`, y el nodo se destruye en la misma función. **Semgrep queda en su línea base exacta
  de 126.**
  **UN solo id nuevo en el marcado** —`sgl-calc`, el contenedor de la tabla de cálculos—; el otro
  que el diff muestra, `eco-build-sello`, ya existía y reaparece porque el sello cambió. **No cae
  en ninguno de los veintidós barridos destructivos por sufijo o prefijo de id del archivo**,
  verificado uno por uno. Lo demás que entra son **atributos** —`data-cuad-rv-id`— y **clases**.
  **CERO campos guardados nuevos y las 457 columnas quietas**, y es **por construcción**: los
  controles que esta tanda agrega —el botón del resumen de válvulas y los tres botones por celda de
  la tabla— son `<button>` y **ninguno lleva `id`**, y el censo del estudio y el Excel recorren
  `input[id]` y `select[id]`. Medido en el navegador en los **dos** árboles con la misma sonda:
  **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]` y **381** claves de
  `LAB_XLS_MAP`, los cuatro **idénticos**.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad movidos**: lo que entra son
  dos cálculos **descriptivos** que no votan en ninguna cápsula, un reordenamiento de texto, un
  estilo de PDF y un modo de entrada de datos.
  ⚠️ **POR SEXAGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show d6f8326:index.html` da **195.032** líneas,
  **14.061.929** bytes y el md5 **`d6e31de8`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,06 MB / 195.032 al cierre de la tanda **PR7**, sello **`v20261123-2232`**, md5 **`d6e31de8`**.)
  El diff de PR7 son **562 líneas agregadas y 96 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `f6d51f8` **sobre el árbol ya sellado**, de las que **383 son código
  de verdad**, 167 comentario y 12 en blanco — las 562 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, **CERO** `<input>`,
  `<select>` y `<textarea>` nuevos —ni con `id` ni sin él: la casilla de los números la crea el JS
  y no lleva uno a propósito— y **UNA** sola aparición de `innerHTML`, que es
  `el.innerHTML = strainLeyendaHTML()`: esa función arma su marcado **sólo con constantes del
  archivo** —`STRAIN_PAL` y `STRAIN_MARCAS`— y no con un dato del paciente. **Semgrep queda en su
  línea base exacta de 126.**
  **UN solo id nuevo en el marcado** —`sgl-num-toggle`, el interruptor—; el otro que el diff
  muestra, `eco-build-sello`, ya existía y reaparece porque el sello cambió. **No cae en ninguno de
  los veintisiete barridos destructivos por sufijo o prefijo de id del archivo**, verificado uno
  por uno.
  **CERO campos guardados nuevos y las 457 columnas quietas**, y es **por construcción**: las tres
  claves nuevas —`strain_sgl_num` y `strain_sgl_ver`, más la `strain_sgl` que ya existía— son
  claves de `campos` y **no controles con `id`**. Medido en el navegador en los **dos** árboles con
  la misma sonda: **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]` y **381** claves
  de `LAB_XLS_MAP`, los cuatro **idénticos**, con el detector de que son dos árboles diciendo NO en
  el base y SÍ en el vivo.
  **Y CERO cortes clínicos movidos**: los del SGL global (`SGL_NORMAL_MAX` y `SGL_ANORMAL_MIN`) no
  se tocaron, la paleta de la **motilidad** no se tocó y el **mapa de SGL calculado por territorios
  del visor** no se tocó. Lo que entra es una **paleta** —ocho colores y sus ocho rangos— que no
  gradúa nada y no vota en ninguna cápsula.
  ⚠️ **POR SEXAGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show f6d51f8:index.html` da **194.566** líneas,
  **14.034.109** bytes y el md5 **`21cbbbf6`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 14,03 MB / 194.566 al cierre de la tanda **PR6**, sello **`v20261123-2054`**, md5 **`21cbbbf6`**.)
  El diff de PR6 son **701 líneas agregadas y 8 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `8618cd9` **sobre el árbol ya sellado**, de las que **421 son código
  de verdad**, 262 comentario y 18 en blanco — las 701 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos —contados sobre las líneas agregadas y
  no de memoria—, **CERO** claves y contraseñas, y **CERO** `<input>`, `<select>` y `<textarea>`
  nuevos **con `id`**: el único control que esta tanda agrega es la casilla del interruptor del
  resumen de válvulas, que **no lleva `id` a propósito** —el censo del estudio y el Excel recorren
  `input[id]` y `select[id]`, así que una casilla con id entraría a las 457 columnas por existir y
  «Nuevo estudio» le escribiría su `checked` guardado—. Medido en los dos árboles: **805**
  `input[id]`, **293** `select[id]` y **18** `textarea[id]`, los tres **idénticos**, o sea **cero
  campos guardados nuevos** y las **457** columnas quietas.
  **CERO ids nuevos en el marcado**: el único que el diff muestra, `eco-build-sello`, ya existía y
  reaparece porque el sello cambió. Lo nuevo son **clases** —`cuad-pie`, `cuad-rv`, `cuad-copias`,
  `cuad-copia`— y un **atributo**, `data-cuad-rv`, y ninguno entra a ninguno de los **veintiocho**
  barridos destructivos por sufijo o prefijo de id del archivo.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad movidos**: lo que entra son
  un texto que REUSA los valores que los cuadros ya publican —sin una segunda derivación—, una fila
  de válvulas recuperada de `f5a4e19^` con los mismos campos, un estilo de PDF y cuatro notas de
  Evidencia; y lo que sale del papel es **una indicación**, sin perder un solo número medido.
  ⚠️ **POR SEXAGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 8618cd9:index.html` da **193.873** líneas,
  **13.986.819** bytes y el md5 **`3ebd3272`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,99 MB / 193.873 al cierre de la tanda **PR5** (el valor esperado de los senos de Valsalva, las tres colas del bloque de bajo flujo / bajo gradiente y el folio del cor triatriatum), sello **`v20261123-0743`**, md5 **`3ebd3272`**.)
  El diff de PR5 son **342 líneas agregadas y 23 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `b005504` **sobre el árbol ya sellado**, de las que **174 son código
  de verdad**, 153 comentario y 15 en blanco — las 342 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos: eso es lo que deja todo esto fuera del
  censo del estudio y del Excel **por construcción**, con **cero campos guardados nuevos** y las
  **457** columnas quietas.
  **UN solo id nuevo en el marcado** —`ao-esp`, el nodo de la línea del valor esperado, que es un
  `div` y no un control—; el otro que el diff muestra, `eco-build-sello`, ya existía y reaparece
  porque el sello cambió. **No cae en ninguno de los veintitrés barridos destructivos por sufijo o
  prefijo de id del archivo**, verificado uno por uno: no termina en `-aviso`, `-badge`, `-arrow`
  ni `-ref-fuente`, y no arranca con ninguno de los nueve prefijos que `limpiarCampos` barre.
  **Y CERO cortes clínicos, cero umbrales y cero fórmulas de severidad movidos**: lo que entra es
  un cálculo **descriptivo** que no vota en ninguna cápsula —medido: con 42 mm en un varón la
  pastilla del seno sigue diciendo «Dilatada (≥40mm)»— y lo que sale son tres indicaciones de
  estudio del informe, sin perder un solo número medido.
  ⚠️ **POR SEXAGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show b005504:index.html` da **193.554** líneas,
  **13.964.072** bytes y el md5 **`8524699a`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,96 MB / 193.554 al cierre de la tanda **P13 + P13-B** (el orden del visor, la biblioteca, la calibración manual de velocidad, el círculo rojo/verde y los tres hallazgos de Windows), sello **`v20261122-2251`**, md5 **`8524699a`**.)
  El diff de P13 son **1.185 líneas agregadas y 69 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `c047112` **sobre el árbol ya sellado**, de las que **544 son código
  de verdad**, 605 comentario y 36 en blanco — las 1.185 cierran exacto, y el filtro lleva el
  estado del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos —las DOS apariciones de `innerHTML` en
  el diff son los comentarios que declaran por qué el oyente del círculo va delegado y qué
  reconstruía el observador del cuadro—, **CERO** claves y contraseñas, y **CERO** `<input>`,
  `<select>` y `<textarea>` nuevos en el marcado: eso es lo que deja todo esto fuera del censo del
  estudio y del Excel **por construcción**, con **cero campos guardados nuevos** y las **457**
  columnas quietas. **Y CERO cortes clínicos, cero fórmulas y cero umbrales**: el VTI de prueba da
  **60,32 cm**, pico **94,25 cm/s** y gradiente máximo **3,553225 mmHg**, los tres idénticos en los
  dos árboles.
  **UN solo id nuevo en el marcado** —`cine-pie`, el pie de «Sincronizar», que necesita id para
  poder esconderse—; los otros dos que el diff muestra, `eco-build-sello` e `img-grid`, ya
  existían. Los demás los crea la plantilla por vista —`cine-rot`, `cine-maxi` y `cine-maxi-ico`,
  con su prefijo— y **ninguno de los siete cae en ninguno de los barridos destructivos por sufijo
  o prefijo de id del archivo**, verificado uno por uno: ninguno termina en `-aviso`, `-badge`,
  `-arrow` ni `-ref-fuente`, y ninguno arranca con los nueve prefijos que `limpiarCampos` barre.
  Los dos sufijos `cine-maxi` y `cine-maxi-ico` que el barrido sí encuentra son los que
  `cineMaxSync` usa a propósito para escribir TODOS los botones de tamaño.
  ⚠️ **POR SEXAGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show c047112:index.html` da **192.438** líneas,
  **13.887.145** bytes y el md5 **`ae874798`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,89 MB / 192.438 al cierre de la tanda **P12**, sello **`v20261122-1436`**, md5 **`ae874798`**.)
  El diff de P12 son **605 líneas agregadas y 188 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `921b72b` **sobre el árbol ya sellado**, de las que **413 son código
  de verdad**, 169 comentario y 23 en blanco — las 605 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos en el marcado: los tres controles que esta
  tanda agrega —el campo de `pedirProp` y los de los dos cuadros que ya existían— los crea el JS
  y **ninguno lleva `id`**, que es lo que los deja fuera del censo del estudio y del Excel **por
  construcción**: **cero campos guardados nuevos** y las **457** columnas quietas, medido con
  TC-135, TC-479, TC-824 y TC-831 en verde.
  **Y CERO cortes clínicos, cero fórmulas y cero umbrales.**
  **CERO ids nuevos en el marcado**: el único que el diff muestra, `eco-build-sello`, ya existía y
  reaparece porque el sello cambió. Lo nuevo son **marcas de atributo** —`data-ped-prop`— y
  **ninguna cae en ninguno de los veintitrés barridos por sufijo o prefijo de id del archivo**.
  ⚠️ **POR QUINCUAGÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 921b72b:index.html` da **192.021**
  líneas, **13.859.558** bytes y el md5 **`0de4570e`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,86 MB / 192.021 al cierre de la tanda **P11** (los dos tamaños del visor, el teclado y las medidas por cuadro), sello **`v20261122-1044`**, md5 **`0de4570e`**.)
  El diff de P11 son **594 líneas agregadas y 43 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `1d7caeb` **sobre el árbol ya sellado**, de las que **265 son código
  de verdad**, 319 comentario y 10 en blanco — las 594 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos en el marcado: el único `<input` que el
  diff muestra está **dentro de un comentario** —el que explica que el deslizador es un
  `input type=range` y que por eso las flechas se perdían—, así que **cero campos guardados
  nuevos** y las **457** columnas quietas, medido con TC-135, TC-479, TC-824 y TC-831 en verde.
  **Y CERO cortes clínicos, cero fórmulas y cero umbrales.**
  **DIEZ ids nuevos, los diez creados por el JS con el prefijo de su vista** —`cine-encab`,
  `cine-barra-casa`, `cine-barra-slot`, `cine-col`, `cine-imgtr`, `cine-imgbr`, `cine-imgbl`,
  `cine-pan`, `cine-fprev` y `cine-fnext`—, y **ninguno de los diez cae en ninguno de los
  veintitrés barridos por sufijo o prefijo de id del archivo**, verificado uno por uno: ninguno
  termina en `-aviso`, `-badge`, `-arrow` ni `-ref-fuente`, y ninguno arranca con los nueve
  prefijos que `limpiarCampos` barre. El único id que el diff muestra en el marcado,
  `eco-build-sello`, ya existía y reaparece porque el sello cambió.
  ⚠️ **POR QUINCUAGÉSIMA OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 1d7caeb:index.html` da **191.470**
  líneas, **13.820.280** bytes y el md5 **`7edbbe06`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,82 MB / 191.470 al cierre de la tanda **P10**, sello `v20261121-2349`, md5 `7edbbe06`.)
  El diff de P10 son **443 líneas agregadas y 41 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `13af3de` **sobre el árbol ya sellado**, de las que **295 son código
  de verdad**, 123 comentario y 25 en blanco — las 443 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO `<input>`, `<select>` y `<textarea>` nuevos EN EL MARCADO**: los **dos** controles que
  esta tanda agrega —el campo y el selector de unidad del cuadro de calibración— los crea el JS y
  **ninguno lleva `id`**, que es lo que los deja fuera del censo del estudio y del Excel **por
  construcción**: **cero campos guardados nuevos** y las **457** columnas quietas.
  **CERO ids nuevos en el marcado**: el único que el diff muestra, `eco-build-sello`, ya existía y
  reaparece porque el sello cambió. Lo nuevo son **atributos** —`data-med-calvel`,
  `data-med-escdud` y `data-med-aviso`—, ninguno de los cuales cae en ninguno de los veintitrés
  barridos por sufijo o prefijo de id del archivo.
  **Y CERO cortes clínicos, cero fórmulas y cero umbrales**: la banda de VTI (0,5–150 cm) no se
  movió y lo único que cambia en ella es su mensaje.
  ⚠️ **POR QUINCUAGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 13af3de:index.html` da **191.068**
  líneas, **13.796.659** bytes y el md5 **`d6a7d8dd`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,80 MB / 191.068 al cierre de la tanda **P9**, sello **`v20261121-2158`**, md5 **`d6a7d8dd`**.)
  El diff de P9 son **798 líneas agregadas y 101 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `bada886` **sobre el árbol ya sellado**, de las que **454 son código
  de verdad**, 328 comentario y 16 en blanco — las 798 cierran exacto, y el filtro lleva el estado
  del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y **UNA** sola
  aparición de `innerHTML` en el diff, que es **`g.innerHTML = ''`** —la cadena vacía, con la que
  la grilla nueva se limpia antes de repintar—: Semgrep queda en su línea base exacta de 126.
  **CERO `<input>`, `<select>` y `<textarea>` nuevos en el marcado**, que es lo que deja todo esto
  fuera del censo del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y
  las **457** columnas quietas. **Y cero cortes clínicos, cero fórmulas y cero umbrales.**
  **DOS ids nuevos en el marcado** —`img-pdf-grid` e `img-pdf-cnt`—, y **ninguno de los dos cae en
  ninguno de los veintitrés barridos por sufijo o prefijo de id del archivo** (13 `id$=` y 10
  `id^=`), verificado uno por uno. Los otros tres que el diff muestra ya existían:
  `img-pdf-todas` e `img-pdf-ninguna` **se mudaron** de la fila de slots a la sección de arriba, y
  `eco-build-sello` reaparece porque el sello cambió.
  ⚠️ **POR QUINCUAGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show bada886:index.html` da **190.371**
  líneas, **13.748.183** bytes y el md5 **`7b8c4739`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,75 MB / 190.371 al cierre de la tanda **EQ**, sello **`v20261121-1813`**, md5 **`7b8c4739`**.)
  ⚠️ **ES EL TERCER SELLO DE LA TANDA Y LOS DOS ANTERIORES NO VALEN COMO LÍNEA BASE**: el primero,
  `v20261121-1600` con md5 `68ec4373` y 190.359 líneas, es el de la pasada que se colgó en el lote
  18; después entró `c6a4357` —el «Cancelar» del cartel de Unir— sin resellar, y este tercero
  agrega la marca `data-borr-conf` del cartel de confirmación, que es lo que cierra **EQ-i**. Todo
  lo que se mide se mide sobre ESTE.
  El diff de EQ son **1.387 líneas agregadas y 80 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `77196c5` **sobre el árbol ya sellado**, de las que **925 son código
  de verdad**, 403 comentario y 59 en blanco — las 1.387 cierran exacto, y el filtro lleva el
  estado del comentario de bloque, que es lo que de verdad separa código de prosa.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y
  **CERO** `<input>`, `<select>` y `<textarea>` nuevos en el marcado: los **TRES** controles que
  esta tanda agrega los crea el JS —la casilla del modo elegir de la bandeja, las del modal de
  «Borrar varios» y el desplegable de «Unir»— y **ninguno lleva `id`**, que es lo que los deja
  fuera del censo del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y
  las **457** columnas quietas. **Y cero cortes clínicos, cero fórmulas y cero umbrales.**
  **Y lo último que entró es un ATRIBUTO y no un control**: `data-borr-conf` en el overlay de
  `borrConfirmar`, para que cada cartel se busque a sí mismo en vez de confiar en el orden del DOM
  —**EQ-i**—; sin `id`, así que no entra a ningún censo ni a ningún barrido.
  **UN solo id nuevo en el marcado** —`ig-btn-borrar-varios`—, que no termina en `-aviso` ni en
  `-badge` y **no cae en ninguno de los veintitrés barridos por sufijo o prefijo de id del
  archivo**, verificado uno por uno; el otro que el diff muestra, `eco-build-sello`, ya existía y
  reaparece porque el sello cambió.
  ⚠️ **POR QUINCUAGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 77196c5:index.html` da **189.064**
  líneas, **13.672.907** bytes y el md5 **`8aaa289b`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  ⚠️ **PERO EL PÁRRAFO DE «Estado vigente» DE P8 SÍ ESTABA UNA RESELLADA ATRÁS**: publica
  `v20261121-1139` con md5 `36f90f39` y 188.968 líneas, que es el primer sello de esa tanda, y el
  commit de verificación la reselló. **Cuando las dos partes de este archivo no coincidan, hay que
  creerle al archivo y no a ninguna de las dos.**
  (Antes: 13,67 MB / 189.064 al cierre de la **PARTE 1 de P8** (la biblioteca del estudio, la selección del PDF, los duplicados, el borrado y medir sin botón), sello **`v20261121-1256`**, md5 **`8aaa289b`**.)
  El diff de P8 son **682 líneas agregadas y 44 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `7ed031b` **sobre el árbol ya sellado**, con **CERO** `eval(` y
  `new Function` nuevos, **CERO** claves y contraseñas, y **UNA** sola aparición de `innerHTML`,
  que es el **comentario** que declara que el renglón de cuenta entra por `textContent`.
  **CERO `input`, `select` y `textarea` nuevos**, que es lo que deja todo esto fuera del censo
  del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y las **457**
  columnas quietas. **Y cero cortes clínicos, cero fórmulas y cero umbrales.**
  **TRES ids nuevos** —`img-cuenta`, `img-pdf-todas` e `img-pdf-ninguna`—, ninguno terminando en
  `-aviso` ni en `-badge` y **ninguno** cayendo en ninguno de los veintidós barridos por sufijo o
  prefijo de id del archivo, verificado uno por uno; los dos de la galería (`ig-sel-todas`,
  `ig-sel-ninguna`) se crean al vuelo y tampoco caen en ninguno.
  ⚠️ **POR QUINCUAGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 7ed031b:index.html` da **188.426**
  líneas, **13.628.580** bytes y el md5 **`cf41995d`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,63 MB / 188.426 al cierre del **prompt 7** (la burbuja del cartel terminado, el sondeo de cuatro segundos, la ventana de silencio, los botones, los nombres del ecógrafo, las miniaturas de «Sin estudio», el mensaje de medir y los seis intermitentes), sobre el árbol ya sellado: sello **`v20261121-0308`**, md5 **`cf41995d`**.
  El diff del prompt 7 son **487 líneas agregadas y 44 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `2a1bc79` **sobre el árbol ya sellado**, de las que **228 son código
  de verdad**, 242 comentario y 17 en blanco — las 487 cierran exacto.
  ⚠️ **ESE 227 NO SE MIDIÓ CON EL FILTRO DE SIEMPRE, Y LA DIFERENCIA IMPORTA**: el filtro que esta
  casa viene usando descarta los renglones que arrancan con `/*`, `*` o `//`, y cuenta como código
  **los renglones de continuación de un comentario de bloque que no arrancan con asterisco** — que
  en este archivo son la mayoría. Con ese filtro este diff daría **430**. El 227 sale de llevar el
  estado del comentario de bloque, que es lo que de verdad separa código de prosa. Las cifras «no
  comentario» de las tandas anteriores están medidas con el filtro viejo y son, por lo tanto,
  **altas**.
  Con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **cero** claves y
  contraseñas, y **CERO** `input`, `select` y `textarea` nuevos — que es lo que deja todo esto
  fuera del censo del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y
  las **457** columnas quietas. El único id que el diff muestra en el marcado es
  `eco-build-sello`, que ya existía y reaparece porque el sello cambió; lo nuevo son **atributos**
  —`data-clnk-alias`, `data-clnkb-medir`, `data-clnkb-medir-una`, `data-clnkb-medir-nota`— y una
  **clase**, `clnk-av-off`, ninguno de los cuales entra a ninguno de los veintitrés barridos por
  sufijo o prefijo de id del archivo.
  **Y CERO cortes clínicos, cero fórmulas y cero umbrales**: lo que este prompt movió son dos
  cadencias, una ventana de silencio propia, textos y pantallas.
  ⚠️ **POR QUINCUAGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 2a1bc79:index.html` da **187.983**
  líneas, **13.597.295** bytes y el md5 **`555ee5c0`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,60 MB / 187.983 al cierre del **cierre de P6-j y P6-k**, sello **`v20261120-1207`**, md5 **`555ee5c0`**.)
  El diff de ese cierre son **TRECE líneas agregadas y CUATRO quitadas** en `index.html`, medido con
  `git diff --numstat` contra `ad38d37` **sobre el árbol ya sellado**, de las que **UNA sola no es
  comentario** —`if (document.hidden) return;`, dentro del rebote de `clnkRefrescar`—, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos, **cero** ids nuevos —el único que el diff muestra,
  `eco-build-sello`, ya existía y reaparece porque el sello cambió— y **cero** `input`, `select` y
  `textarea` nuevos: las **457** columnas quietas y cero campos guardados nuevos, **por
  construcción**. Las otras doce son **NUEVE** de comentario —el que declara por qué esa línea va
  ahí y no adentro de `clnkPanelALaVista`— y las **TRES** del sello.
  (Antes: 13,60 MB / 187.974 al cierre del **prompt 6**, sello **`v20261120-0019`**, md5 **`0a1b2c03`**.)
  El diff del prompt 6 son **1.389 líneas agregadas y 73 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `7873930` —el cierre del prompt 5— **sobre el árbol ya sellado**, de
  las que **1.166** no son comentario, con **CERO** `eval(` y `new Function` nuevos, **CERO**
  claves y contraseñas, **CERO** `iframe` nuevos y **UNA** sola aparición de `innerHTML` en el
  diff, que es el **comentario** que declara que el dibujo de la tanda se arma con
  `createElementNS` y no con ninguno.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo esto fuera del
  censo del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y las
  **457** columnas quietas. **Y cero cortes clínicos, cero fórmulas y cero umbrales**: lo que este
  prompt movió son textos, un ruteo por formato, una cadencia de sondeo y dos lecturas nuevas del
  canal local.
  **DOS ids nuevos, los dos creados al vuelo**: `clnk-tanda-svg` —el dibujo del cartel— y
  `clnk-burbuja`. El único que el diff muestra en el marcado, `eco-build-sello`, **ya existía** y
  reaparece porque el sello cambió. Ninguno de los dos termina en `-aviso` ni en `-badge` y
  **ninguno cae en ninguno de los veintitrés barridos por sufijo o prefijo de id del archivo**,
  verificado uno por uno.
  ⚠️ **POR QUINCUAGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 7873930:index.html` da **186.658**
  líneas, **13.514.126** bytes y el md5 **`6ff0372e`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,51 MB / 186.658 al cierre del **prompt 5** (la calibración en milímetros, el cartel que tapaba el visor, los dos textos de CeiboLink y «Ir al estudio»), sobre el árbol ya sellado: sello **`v20261119-1634`**, md5 **`6ff0372e`**.
  El diff del prompt 5 son **281 líneas agregadas y 22 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `35a7c97` —el cierre del prompt 4, que era a la vez `origin/main`—
  **sobre el árbol ya sellado**, de las que **262** no son comentario, con **CERO** `innerHTML`,
  `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y **CERO** `input`, `select` y
  `textarea` nuevos con `id` — que es lo que deja todo esto fuera del censo del estudio y del Excel
  **por construcción**: **cero campos guardados nuevos** y las **457** columnas quietas. El único
  id que el diff muestra en el marcado es `eco-build-sello`, que ya existía y reaparece porque el
  sello cambió; el cuadro nuevo de milímetros **no lleva un solo `id`** y se alcanza por
  `data-med-calmm`, justamente para no entrar a ese censo por existir.
  **Y CERO cálculos, cero cortes, cero umbrales y cero fórmulas**: lo que esta tanda movió son
  textos, un orden de capas y dos líneas de navegación.
  ⚠️ **POR QUINCUAGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 35a7c97:index.html` da **186.399**
  líneas, **13.498.944** bytes y el md5 **`ec205ee0`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,50 MB / 186.399 al cierre del **prompt 4**, sello **`v20261118-1640`**, md5 **`ec205ee0`**.)
  El diff del prompt 4 son **475 líneas agregadas y 112 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `4d5c0a4` —el último commit pusheado— **sobre el árbol ya sellado**,
  de las que **424** no son comentario, con **CERO** `eval(` y `new Function` nuevos, **CERO**
  claves y contraseñas, y **UNA** sola aparición de `innerHTML` en el diff, que es el **comentario**
  que declara que la tabla fija de Referencias se pinta con **nodos** y no con ninguno.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo lo de este
  prompt fuera del censo del estudio y del Excel **por construcción**: **cero campos guardados
  nuevos** y las **457** columnas quietas. Y **cero cortes clínicos movidos**: el único operador
  que esta tanda tocó —el ≥ 75 del TRIV— **ya era así** en el código desde el MEDIR-6; lo que
  cambió es un texto que decía «por encima de».
  **CATORCE ids nuevos**, contados sobre el diff: los **tres** del aviso de independencia
  (`eco-indep-1`, `-2` y `-3`), los **cuatro** contenedores de la tabla fija de prótesis
  (`ref-pao-cat`, `ref-pm-cat`, `ref-ptric-cat`, `ref-ppulm-cat`), los **tres** de las fichas de
  severidad (`ref-sevet`, `ref-sevep`, `ref-sevip`) y `ref-pop-resumen`; los otros cuatro que el
  diff muestra —`ref-ptric`, `ref-trombo`, `ref-viv`, `ref-endo` y `eco-build-sello`— **ya
  existían** y reaparecen porque sus líneas se movieron o porque el sello cambió. Ninguno de los
  nuevos termina en `-aviso` ni en `-badge` y **ninguno cae en ninguno de los veintitrés barridos
  por sufijo o prefijo de id del archivo**, verificado uno por uno.
  ⚠️ **Y DOS IDS SE RETIRARON**: `eco-indep-txt` y `eco-indep-fin`, los dos nodos con que la
  TAREA 1 partió el punto de independencia del aviso. El punto 9 lo reparte en tres bloques, así
  que ese corte dejó de existir.
  ⚠️ **POR QUINCUAGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 4d5c0a4:index.html` da **186.036** líneas,
  **13.465.027** bytes y el md5 **`28b76636`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,47 MB / 186.036 al cierre de la **TAREA 2**, sello **`v20261118-0906`**, md5 **`28b76636`**.)
  El diff de la TAREA 2 son **278 líneas agregadas y 7 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `90d4460` —el cierre de la TAREA 1— **sobre el árbol ya sellado**,
  de las que **263** no son comentario, con **CERO**
  `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y contraseñas, y **UN** id nuevo
  —`ref-hemo`—, que no termina en `-aviso` ni en `-badge` y **no cae en ninguno de los veintitrés
  barridos por sufijo o prefijo de id del archivo**.
  **CERO `input`, `select` y `textarea` nuevos**: lo de esta tarea queda fuera del censo del
  estudio y del Excel **por construcción**, con **cero campos guardados nuevos** y las **457**
  columnas quietas. Y **CERO cálculos, cero PDF, cero informe, cero EN SUMA y cero Laboratorio**:
  es sólo la pestaña Referencias.
  ⚠️ **EL CONTENIDO DE LA FICHA NO SE RETIPEA**: sale de `scripts/_gen_hemo_ref.py`, que emite el
  marcado **y** `docs/CONTROL_HEMO_REF.md` —la trazabilidad de los dieciocho bloques y la lista de
  las veintiocho cosas que quedaron afuera con su motivo—. Nada de lo que quedó afuera se nombra
  en la aplicación: la regla fija del 2026-11-04 prohíbe que un texto diga que dos fuentes no
  coinciden o que algo no se encontró.
  (Antes: 13,42 MB / 185.765 al cierre de la **TAREA 1**, sello **`v20261118-0832`**, md5 **`78f83745`**.)
  El diff de la TAREA 1 son **65 líneas agregadas y 8 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `a58a223` **sobre el árbol ya sellado**, de las que **59** no son
  comentario, con **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **CERO** claves y
  contraseñas, y **DOS** ids nuevos —`eco-indep-txt` y `eco-indep-fin`—: ninguno termina en
  `-aviso` ni en `-badge` y **ninguno cae en ninguno de los veintitrés barridos por sufijo o
  prefijo de id del archivo**, verificado uno por uno. Los otros dos que el diff muestra,
  `eco-build-sello` e `indic-titulo`, **ya existían**.
  **CERO `input`, `select` y `textarea` nuevos**, que es lo que deja todo lo de esta tarea fuera
  del censo del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y las
  **457** columnas quietas.
  ⚠️ **POR CUADRAGÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show a58a223:index.html` da **185.708** líneas,
  **13.416.490** bytes y el md5 **`60fe3171`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,42 MB / 185.708 al cierre de **CUADROS**, sello **`v20261118-0219`**, md5 **`60fe3171`**.)
  El diff de CUADROS son **1.084 líneas agregadas y 621 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `d3ea944` **sobre el árbol ya sellado**, de las que **965** no son
  comentario, con **CERO** `innerHTML`, `eval(` y `new Function` nuevos —las DOS apariciones de
  `innerHTML` en el diff son los comentarios que declaran que la tarjeta se pinta con nodos y no
  con ninguno—, **CERO** claves y contraseñas, y **ONCE** ids nuevos, todos con prefijo **`cuad-`**:
  ninguno termina en `-aviso` ni en `-badge` y **ninguno cae en ninguno de los veintitrés barridos
  por sufijo o prefijo de id del archivo**, verificado uno por uno. El duodécimo que el diff muestra,
  `eco-build-sello`, **ya existía** y reaparece porque el sello cambió.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo lo de esta tanda
  fuera del censo del estudio y del Excel **por construcción** y no por una lista: **cero campos
  guardados nuevos** y las **457** columnas quietas.
  ⚠️ **POR CUADRAGÉSIMA OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show d3ea944:index.html` da **185.245** líneas,
  **13.395.233** bytes y el md5 **`5c283337`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,40 MB / 185.245 al cierre de **3A**, sello **`v20261117-2129`**, md5 **`5c283337`**.)
  El diff de 3A son **444 líneas agregadas y 139 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `e24a81c` **sobre el árbol ya sellado**, de las que **388** no son
  comentario, con **CERO** `innerHTML`, `eval(` y `new Function` nuevos y **DOS** `select` nuevos
  con `id` —`diast_valsalva` y `mch_ex_alcohol`—; los otros dos que el diff muestra,
  `diast_ritmo` y `otr_var_cortri`, **ya existían** y reaparecen porque sus líneas se movieron.
  O sea **dos campos guardados nuevos** y **CERO columnas de Excel**: el Excel del Laboratorio
  tiene orden expresa de no tocarse y su mapa es explícito, así que las **457** columnas no se
  movieron. **CUATRO globos ⓘ nuevos** (143 → **148** en el registro, contado en el navegador).
  ⚠️ **POR CUADRAGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show e24a81c:index.html` da **184.940** líneas,
  **13.366.139** bytes y el md5 **`73289048`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,37 MB / 184.940 al cierre de **PARTE-2**, sello **`v20261116-1019`**, md5 **`73289048`**.)
  El diff de PARTE-2 son **390 líneas agregadas y 29 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `ac4be40` **sobre el árbol ya sellado**, con **CERO** `innerHTML`,
  `eval(` y `new Function` nuevos, **CERO** `input`, `select` y `textarea` nuevos con `id` —y por
  eso **cero** campos guardados nuevos y las **457** columnas de Excel quietas, medido con TC-135,
  TC-479, TC-824 y TC-831 en verde— y **UN** `<tr>` y **DOS** chips «CRITERIO DE ECOSMART» nuevos,
  contados sobre el diff (37 → 39 en el conteo crudo del archivo).
  ⚠️ **POR CUADRAGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show ac4be40:index.html` da **184.707** líneas,
  **13.343.271** bytes y el md5 **`f4f277b0`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,34 MB / 184.707 al cierre de **MEDIR-6**, sello **`v20261116-0650`**, md5 **`f4f277b0`**.)
  El diff de MEDIR-6 son **535 líneas agregadas y 112 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `b065c69` **sobre el árbol ya sellado**, con **CERO** `innerHTML`,
  `eval(` y `new Function` nuevos y **CINCO** `input` nuevos con `id` — los tres de la casilla
  coronaria partida (`hfaicos_cv_vhd`, `hfaicos_cv_mi`, `hfaicos_cv_angina`) y los dos del cor
  triatriatum (`otr_var_cortri` y su nota—. O sea **cinco campos guardados nuevos** y **CERO
  columnas de Excel**, medido: TC-135, TC-479, TC-824 y TC-831 pasan **sin adaptar**, así que las
  **457** columnas no se movieron. Los `hfaicos_*` no están en `LAB_XLS_MAP`, verificado.
  ⚠️ **POR CUADRAGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show b065c69:index.html` da **184.278** líneas,
  **13.308.763** bytes y el md5 **`ceb16d2d`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,31 MB / 184.278 al cierre de **PANT-38**, sello **`v20261115-1954`**, md5 **`ceb16d2d`**.)
  El diff de PANT-38 son **308 líneas agregadas y 52 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `121bb99` **sobre el árbol ya sellado**, con **CERO** `innerHTML`,
  `eval(` y `new Function` nuevos, **UN** id nuevo en el marcado —`lv3d-slot-botones`; los otros
  dos que el diff muestra ya existían— y **CERO** `input`, `select` y `textarea` nuevos con `id`,
  que es lo que deja todo esto fuera del censo del estudio y del Excel **por construcción**.
  ⚠️ **POR CUADRAGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 121bb99:index.html` da **184.022** líneas,
  **13.287.956** bytes y el md5 **`52cb231e`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,29 MB / 184.022 al cierre de **MEDIR-5**, sello **`v20261115-1535`**, md5 **`52cb231e`**.)
  ⚠️ **LA CIFRA DE CELULAR DE ESTE ARCHIVO ESTABA MAL, Y QUEDA CORREGIDA ACÁ: SON 36 ALTA, NO 18.**
  Medido con el MISMO script en los DOS árboles —el vivo y `2cd2ee9`, que es el cierre de
  MEDIR-4b— da **36 en los dos**, y con `--todo` también 36. O sea que **no hubo ninguna
  regresión**: lo que estaba mal era el número publicado. Las secciones de tanda de más abajo
  siguen diciendo «18 ALTA» y **no se reescribieron**: son el registro de lo que cada tanda
  midió en su momento, y falsearlo sería peor que dejarlo con esta advertencia arriba.
  **Los 36 son TODOS preexistentes y ajenos al visor**, verificados uno por uno: los
  `input.ind-chk` de los acordeones de Evidencia (41 del mismo tipo, 15×15 px), `#ecoHdrBurger`
  (44×30) y `#cfg-clnk-on` (13×13). Ninguno sale del visor ni de esta tanda.
  **No se corrigió el script** ni se tocó ninguno de esos controles: agrandar el área táctil de
  los acordeones de Evidencia es otra tanda y lo decide el médico (**M5-n**).
  (Antes: 13,22 MB / 183.025 al cierre de **MEDIR-4b**, sello `v20261115-0555`, md5 `c875ae0f`.)
  El diff de MEDIR-4b son **441 líneas agregadas y 69 quitadas** en `index.html`, medido con
  `git diff --numstat` contra **`74df0b6`** —el cierre de MEDIR-4a, que es la línea base de ESTA
  tanda— **sobre el árbol ya sellado**, de las que **379** no son comentario, con **cero** `eval(`
  y `new Function` nuevos, **cero** claves y contraseñas, **cero** direcciones nuevas y **CERO
  llamadas de red nuevas**.
  **CERO `innerHTML` nuevos que reciban una concatenación**: las TRES apariciones del diff son el
  **comentario** que declara por qué el mensaje se arma antes de asignarlo, la línea que asigna esa
  cadena **ya prearmada** —sólo literales, ni un dato del paciente— y la **cadena vacía** que
  esconde el panel. Semgrep queda en su línea base.
  **CERO ids nuevos en el marcado**: el único que el diff muestra, `eco-build-sello`, **ya existía**
  y reaparece porque el sello cambió. Los tres del globo ⓘ —`med-info-ov`, `med-info-tit` y
  `med-info-ok`— los crea al vuelo el diálogo de MEDIR-3 y **se destruyen al cerrarlo**. Los de la
  barra de dos pasos **no son ids**: son los atributos `data-simp-paso`, `data-simp-listo` y
  `data-simp-pfx`, y van **prefijados por vista** justamente para que no pueda haber un id
  duplicado con las dos vistas abiertas.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo lo de esta tanda
  fuera del censo del estudio y del Excel **por construcción** y no por una lista: el Excel queda en
  **457** columnas con **cero** campos guardados nuevos.
  ⚠️ **POR CUADRAGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 74df0b6:index.html` da **182.653**
  líneas, **13.191.594** bytes y el md5 **`359755ea`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,19 MB / 182.653 al cierre de la tanda **MEDIR-4a**, sello **`v20261115-0250`**, md5 **`359755ea`**.)
  El diff de MEDIR-4a son **433 líneas agregadas y 72 quitadas** en `index.html`, medido con
  `git diff --numstat` contra **`e7a1f3e`** —el cierre del bloque 0 de MEDIR-4, que es la línea
  base de ESTA tanda— **sobre el árbol ya sellado**, de las que **363** no son comentario, con
  **CERO** `innerHTML`, `eval(` y `new Function` nuevos, **cero** claves y contraseñas, **cero**
  direcciones nuevas y **CERO llamadas de red nuevas**.
  **DOS ids nuevos en el marcado, contados sobre el diff**: `cine-cerrar-v` —el «✕ Cerrar vista»
  de la vista A, que hasta MEDIR-3 existía sólo en la B con el prefijo `b-`— y `b-cine-der-slot`
  —la ranura de los cajones de la vista B—. Los cinco que el diff además muestra —`cine-add-b`,
  `cine-cerrar`, `cine-biplano`, `cine-simp-uni` y `eco-build-sello`— **ya existían** y
  reaparecen porque sus líneas cambiaron. **Ninguno de los dos nuevos termina en `-aviso` ni en
  `-badge`**, y **ninguno cae en ninguno de los veintidós barridos por sufijo o prefijo de id
  del archivo** (13 `id$=` y 9 `id^=`), verificado uno por uno.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo lo de esta
  tanda fuera del censo del estudio y del Excel **por construcción** y no por una lista: el Excel
  queda en **457** columnas con **cero** campos guardados nuevos. **Y lo que se RETIRA es un
  control**: la casilla de Anahí por fila, que nunca tuvo `id`.
  ⚠️ **POR CUADRAGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show e7a1f3e:index.html` da **182.292**
  líneas, **13.163.769** bytes y el md5 **`6545b13e`**, los tres idénticos a lo que el renglón
  decía, y el sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,16 MB / 182.292 al cierre de la tanda **MEDIR-3**, sello **`v20261114-2057`**, md5 **`6545b13e`**.)
  El diff de MEDIR-3 son **775 líneas agregadas y 220 quitadas** en `index.html`, medido con
  `git diff --numstat` contra **`3e64801`** —el cierre de MEDIR-2, que es la línea base de ESTA
  tanda— **sobre el árbol ya sellado**, de las que **658** no son comentario, con **CERO**
  `innerHTML`, `eval(` y `new Function` nuevos, **cero** claves y contraseñas, **cero** direcciones
  nuevas y **CERO llamadas de red nuevas**.
  **CERO ids nuevos en el marcado**: los tres que el diff muestra —`cine-modal`, `cine-der-slot` y
  `eco-build-sello`— **ya existían** y reaparecen porque sus líneas cambiaron. Los tres del globo ⓘ
  —`med-info-ov`, `med-info-tit` y `med-info-ok`— los crea al vuelo el diálogo y **se destruyen al
  cerrarlo**, así que no dejan un nodo que los barridos de «Nuevo estudio» puedan alcanzar; ninguno
  termina en `-aviso` ni en `-badge`.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo lo de esta tanda
  fuera del censo del estudio y del Excel **por construcción** y no por una lista: el Excel queda en
  **457** columnas con **cero** campos guardados nuevos.
  ⚠️ **POR CUADRAGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 3e64801:index.html` da **181.737** líneas,
  **13.123.356** bytes y el md5 **`3b0e2373`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,12 MB / 181.737 al cierre de la tanda **MEDIR-2**, sello **`v20261114-0031`**, md5 **`3b0e2373`**.)
  ⚠️ **EL ÁRBOL SE RESELLÓ AL RETOMAR, Y FUE POR UN DEFECTO QUE LA SONDA DE DOS MOTORES
  ENCONTRÓ**: el `row-gap` de 16 px de la fila del selector **no aplicaba**, porque el marcado
  emitía el atajo `gap:3px` **en línea** y ése fija los dos ejes, así que le ganaba a la hoja — y
  con la fila **envuelta** eso dejaba **tres pares de áreas táctiles solapadas**. El primer sello,
  `v20261113-1953` con md5 `08eb08c0` y 181.730 líneas, es el de la pasada que se mató en el lote
  17. Todo lo que se midió después —la batería, Semgrep, el celular, los ocho cruces y las
  mutaciones— corrió sobre este árbol. Declarado en **M2-g**.
  El diff de MEDIR-2 son **511 líneas agregadas y 53 quitadas** en `index.html`, medido con
  `git diff --numstat` contra **`671d52b`** —el cierre de MEDIR-1, que es la línea base de ESTA
  tanda— **sobre el árbol ya sellado**, de las que **447** no son comentario, con **CERO**
  `innerHTML`, `eval(` y `new Function` nuevos —las dos apariciones de `innerHTML` en el diff son
  el comentario que declara el `join` y la línea que REEMPLAZA al `innerHTML` que ya estaba—,
  **cero** claves y contraseñas, **cero** direcciones nuevas y **CERO llamadas de red nuevas**.
  **SIETE ids nuevos, contados sobre el diff**: `anahi-ov`, `anahi-tit` y `anahi-ok` —los tres los
  crea al vuelo el cartel y se destruyen al cerrarlo—, `cfg-card-anahi`, `cfg-anahi-tit`,
  `cfg-anahi-txt` e `igio-exp-anahi`. El octavo que el diff muestra, `eco-build-sello`, **no es
  nuevo**: es el del pie, que reaparece porque el sello cambió. **Ninguno** termina en `-aviso` ni
  en `-badge` y **ninguno** cae en ninguno de los **veintidós** barridos por sufijo o prefijo de
  id del archivo (13 `id$=` y 9 `id^=`), verificado uno por uno.
  **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo lo de esta
  tanda fuera del censo del estudio y del Excel **por construcción** y no por una lista: el bloque
  de Configuración no tiene un solo control, el cartel tampoco, y la casilla de la tabla la pinta
  el JS sin id.
  ⚠️ **Y EL DIFF SE MIDIÓ PRIMERO CONTRA `ff8c585`, Y ESA CIFRA ERA FALSA PARA ESTA TANDA**: daba
  **978 y 200**, porque `ff8c585` es la línea base de **MEDIR-1** y el diff mezclaba las dos
  tandas —aparecían como «nuevos» `cine-maxi`, `cine-modal` y el `cine-cap-etiq` reindentado, que
  son de MEDIR-1—. La línea base de una tanda es el cierre de la anterior.
  ⚠️ **POR TRIGÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show ff8c585:index.html` da **180.952** líneas,
  **13.072.280** bytes y el md5 **`f381026b`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 13,07 MB / 180.952 al cierre de la tanda **ECO-CONECTOR-5**, sello **`v20261112-2150`**, md5 **`f381026b`**.)
  El diff de ECO-CONECTOR-5 son **1.926 líneas agregadas y 104 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `5a9f0ca` **sobre el árbol ya sellado**, de las que **1.829** no son
  comentario, con **CERO** `innerHTML`, `eval(` y `new Function` nuevos —contados sobre el diff y no
  de memoria—, **cero** claves y contraseñas, **cero** direcciones nuevas y **CERO llamadas de red
  nuevas**: todo pasa por `clnkPedir`, que ya existía.
  ⚠️ **Y ESTE PÁRRAFO DECÍA «1.896 agregadas y 116 quitadas» CON «1.586 no comentario» Y «CUATRO
  `innerHTML`», QUE ERA FALSO EN LAS CUATRO CIFRAS**: lo conté de memoria sobre lo que tenía en la
  cabeza en vez de contarlo sobre el diff. `git diff --numstat` da **1.926 y 104**, el barrido de
  líneas que no son comentario da **1.829**, y `innerHTML` aparece **cero** veces en las líneas
  agregadas. Es exactamente el error que PANT-18 y ECO-CONECTOR-2 pagaron con su propio conteo.
  **OCHO ids nuevos, contados sobre el diff**: cinco en el marcado —`cfg-clnk-acciones`,
  `clnkav-b5`, `clnkav-cuerpo`, `ig-imgv-adj` e `img-desde-guardadas`— y tres que la columna de la
  galería crea al vuelo —`ig-elegir-on`, `ig-sel-cnt` e `ig-sel-res`—. El noveno que el diff muestra,
  `eco-build-sello`, **no es nuevo**: es el del pie, que reaparece porque el sello cambió.
  **Ninguno** termina en `-aviso` ni en `-badge` y **ninguno** cae en los veintiún barridos por
  sufijo o prefijo del archivo.
  **CERO `input`, `select` y `textarea` nuevos con `id`**: el único control nuevo con id es la
  casilla `ig-elegir-on`, que la pinta el JS y lleva prefijo `ig-`, y el censo medido en el
  navegador en los DOS árboles da **1132** controles con id, **1004** que entran al censo del
  estudio, **457** columnas de Excel y **381** claves del mapa del Laboratorio — **los cuatro
  idénticos a los dos lados**, con el detector de que son dos árboles diciendo NO en el base y SÍ
  en el vivo.
  ⚠️ **POR TRIGÉSIMA OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 5a9f0ca:index.html` da **179.130** líneas,
  **12.969.155** bytes y el md5 **`6f25d43d`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,97 MB / 179.130 al cierre de la tanda **ECO-CONECTOR-4**, sello **`v20261112-1639`**, md5 **`6f25d43d`**.)
  El diff de ECO-CONECTOR-4 son **683 líneas agregadas y 73 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `12d27ce` **sobre el árbol ya sellado**, de las que **627** no son
  comentario, con **cero** `innerHTML`, `eval(` y `new Function` nuevos, **cero** claves y
  contraseñas, **cero** direcciones nuevas y **CERO llamadas de red nuevas**.
  **UN SOLO id nuevo, contado sobre el diff**: `clnkb-ver`, el del visor de la bandeja, que se crea
  al vuelo. No termina en `-aviso` ni en `-badge` y no cae en ninguno de los veintiún barridos por
  sufijo o prefijo del archivo. **CERO `input`, `select` y `textarea` nuevos con `id`**, que es lo
  que deja todo lo de esta tanda fuera del censo del estudio y del Excel **por construcción** y no
  por una lista. **Excel en 457 columnas y cero campos guardados nuevos.**
  ⚠️ **POR TRIGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 12d27ce:index.html` da **178.520** líneas,
  **12.930.920** bytes y el md5 **`e262aa4d`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,93 MB / 178.520 al cierre de la tanda **ECO-CONECTOR-3**, sello **`v20261112-1355`**, md5 **`e262aa4d`**.)
  El diff de ECO-CONECTOR-3 son **1.622 líneas agregadas y 223 quitadas** en `index.html`, medido
  con `git diff --numstat` contra `bff56dc` **sobre el árbol ya sellado**, de las que **1.431** no
  son comentario, con **cero** `innerHTML`, `eval(` y `new Function` nuevos —la única aparición de
  `innerHTML` en el diff es el comentario que declara que todo lo que viene de CeiboLink y de un
  estudio guardado entra por `textContent`—, **cero** claves y contraseñas, **cero** direcciones
  nuevas y **CERO llamadas de red nuevas** —el único `fetch(` del diff está en el comentario que
  explica por qué un `dataURL` se decodifica a mano—.
  **CUATRO ids nuevos, contados sobre el diff**: `clnkav-b4`, `ig-bandeja`, `ig-bandeja-cnt` y
  `ig-bandeja-lista`. **Ninguno** termina en `-aviso` ni en `-badge` y **ninguno** cae en ninguno de
  los veintiún barridos por sufijo o prefijo del archivo. **CERO `input`, `select` y `textarea`
  nuevos con `id`**, que es lo que deja todo lo de esta tanda fuera del censo del estudio y del
  Excel **por construcción** y no por una lista: el buscador del selector de estudio guardado no
  lleva `id` a propósito, y el bloque «Sin estudio» no tiene un solo control. **Excel en 457
  columnas y cero campos guardados nuevos.**
  ⚠️ **POR TRIGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show bff56dc:index.html` da **177.121** líneas,
  **12.849.803** bytes y el md5 **`ec482b6d`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,85 MB / 177.121 al cierre de la tanda **ECO-CONECTOR-2**, sello **`v20261112-0158`**, md5 **`ec482b6d`**.)
  El diff de ECO-CONECTOR-2 son **1.521 líneas agregadas y 205 quitadas** en `index.html`, medido
  con `git diff --numstat` contra `8afba18` **sobre el árbol ya sellado**, de las que **1.300** no
  son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos —la única aparición de `innerHTML` en el diff es
  el comentario que declara que el nombre del equipo entra por `textContent`—, **cero** claves y
  contraseñas, **cero** direcciones nuevas y **CERO llamadas de red nuevas**: todo pasa por
  `clnkPedir`, que ya existía.
  ⚠️ **Y ESE PÁRRAFO DECÍA «1.726 líneas agregadas y 206 quitadas», QUE ERA FALSO**: lo conté de
  memoria sobre lo que tenía en la cabeza en vez de contarlo sobre el diff. `git diff --numstat`
  da **1.521 y 205**. Es exactamente el error que PANT-18 pagó con su conteo de `innerHTML`.
  **TREINTA Y DOS ids nuevos, contados sobre el diff**: **veinte** con prefijo **`cfg-`**, **ocho**
  con **`clnkav-`** (el modal de los avisos), **tres** con **`clnkb-`** (la bandeja) y el del pie
  que repone el sellador. **Ninguno** termina en `-aviso` ni en `-badge` y **ninguno** cae en ninguno
  de los veintiún barridos por sufijo o prefijo del archivo. **Tres controles nuevos, los tres
  con prefijo `cfg-`**, que es lo que los deja fuera del censo del estudio y del Excel por las
  DOS listas a la vez (`_noEsDelEstudio` y `_CAMPOS_FUERA_DEL_ESTUDIO`); y la sección de la
  bandeja **no tiene un solo `input`**, así que queda fuera por construcción. **Excel en 457
  columnas y cero campos guardados nuevos.**
  ⚠️ **POR TRIGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 8afba18:index.html` da **175.805** líneas,
  **12.769.895** bytes y el md5 **`60ed9c1c`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,77 MB / 175.805 al cierre de la tanda **ECO-CONECTOR-1**, sello **`v20261111-2208`**, md5 **`60ed9c1c`**.)
  ⚠️ **Y EL ARCHIVO QUEDÓ MÁS CHICO AUNQUE LA TANDA ESCRIBIÓ 1.018 LÍNEAS**, por segunda vez en
  muchas tandas: el panel de Orthanc que se retiró era más grande que el de CeiboLink que lo
  reemplaza —1.093 líneas quitadas contra 1.018 puestas—. 175.880 → **175.805**.
  El diff de ECO-CONECTOR-1 son **1.018 líneas agregadas y 1.093 quitadas** en `index.html`,
  medido con `git diff --numstat` contra `e9fb2d0` **sobre el árbol ya sellado**, de las que
  **853** no son comentario, con **cero** `eval(` y `new Function` nuevos y cero claves ni
  contraseñas. **UN** `innerHTML` en el diff, y es el **comentario** que declara que todo lo que
  viene del conector entra con `textContent` y que no se usa ninguno. **VEINTIÚN ids nuevos**
  —veinte con prefijo **`cfg-`** más el del pie que repone el sellador—, **ninguno** terminando en
  `-aviso` ni en `-badge`, que son los barridos por sufijo de «Nuevo estudio»; y **cuatro**
  controles nuevos, los cuatro con prefijo `cfg-`, que es lo que los deja fuera del censo del
  estudio y del Excel por las DOS listas a la vez (`_noEsDelEstudio` y
  `_CAMPOS_FUERA_DEL_ESTUDIO`). **Excel en 457 columnas y cero campos guardados nuevos**, que lo
  fijan TC-824 y TC-831 en verde.
  ⚠️ **POR TRIGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show e9fb2d0:index.html` da **175.880** líneas,
  **12.771.276** bytes y el md5 **`3f5893e7`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,77 MB / 175.880 al cierre de la tanda **PANT-37**, sello **`v20261111-1450`**, md5 **`3f5893e7`**.)
  ⚠️ **ESAS DOS CIFRAS VAN EN LA MISMA LÍNEA, Y NO ES UN GUSTO DE FORMATO**: TC-753 exige que en el
  renglón donde está el sello que publica el pie haya además un md5 de ocho hexadecimales, y con el
  salto de línea entre los dos el caso sale ROJO -- lo pagó PANT-31, que los partió al reflujar el
  párrafo.
  El diff de PANT-37 son **1.018 líneas agregadas y 7 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `f1412a2` **sobre el árbol ya sellado**, de las que **948** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos —las DOS apariciones de `innerHTML` en el diff son
  comentarios que declaran que el panel y sus gráficas se arman por nodos y no con ninguno— y
  cero claves ni contraseñas. **Cuarenta ids nuevos, todos con prefijo `wi-`** —guión MEDIO—, que
  es lo que los deja fuera del censo del estudio y del Excel por las DOS listas a la vez
  (`_noEsDelEstudio` y `_CAMPOS_FUERA_DEL_ESTUDIO`), y **ninguno** termina en `-aviso` ni en
  `-badge`, que son los barridos por sufijo de «Nuevo estudio».
  ⚠️ **EL ÁRBOL SE RESELLÓ AL CERRAR, Y FUE POR UN DEFECTO QUE LA MEDICIÓN DE LOS DOS MOTORES
  ENCONTRÓ**: a **1000 px** el panel nacía con su borde derecho 16 px fuera de la ventana, el
  acote lo corría esos 16 px hacia la izquierda y le **tapaba al dibujo 6 px de ancho por 336 de
  alto, 2016 px²** — lo único que la orden prohíbe—, reproducible en los dos motores y en los dos
  temas. El acote ahora **angosta** el panel al hueco que le queda a su derecha en vez de
  correrlo. Todo lo que se midió después —el barrido, los dos motores, el celular, el A/B y la
  suite— corrió sobre este árbol. Declarado en **P37-f**.
  ⚠️ **POR TRIGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show f1412a2:index.html` da **174.869** líneas,
  **12.709.527** bytes y el md5 **`44207a10`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,71 MB / 174.869 al cierre de la tanda **PANT-36**, sello **`v20261111-0442`**, md5 **`44207a10`**.)
  El diff de PANT-36 son **229 líneas agregadas y 4 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `f9b5812` **sobre el árbol ya sellado** —las tres del sello
  incluidas—, de las que **214** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas. **UN solo id nuevo**
  —`ref-asoc`—, que no termina en `-aviso` ni cae en ninguno de los **21** barridos por sufijo o
  prefijo del archivo, y **cero** `input`, `select` y `textarea` nuevos, que es lo que deja todo lo
  de esta tanda fuera del censo del estudio y del Excel por construcción.
  ⚠️ **POR TRIGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show f9b5812:index.html` da **174.644** líneas,
  **12.675.123** bytes y el md5 **`2ed17cab`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,68 MB / 174.644 al cierre de la tanda **PANT-34**, sello **`v20261111-0030`**, md5 **`2ed17cab`**.)
  El diff de PANT-34 son **711 líneas agregadas y 26 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `31399ad`, de las que **646** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos —las DOS apariciones de `innerHTML` en el diff son
  el comentario que declara que el esquema se arma con `createElementNS` y no con ninguno— y cero
  claves ni contraseñas. **DOS ids nuevos** —`lv3d-coro-lista-art` y `rac-root`—, ninguno
  terminando en `-aviso` ni cayendo en ninguno de los **21** barridos por sufijo o prefijo del
  archivo, y **cero** de los dieciocho `input` nuevos lleva `id`, que es lo que los deja fuera de
  los tres mecanismos del censo por construcción.
  ⚠️ **POR TRIGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 31399ad:index.html` da **173.959** líneas,
  **12.629.165** bytes y el md5 **`b3259e74`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,63 MB / 173.959 al cierre de la tanda **PANT-33**, sello **`v20261110-2022`**, md5 **`b3259e74`**.)
  El diff de PANT-33 son **979 líneas agregadas y 583 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `6cccf59`, de las que **888** no son comentario, con **cero** `eval(`
  y `new Function` nuevos, **CUATRO** `innerHTML` nuevos y cero claves ni contraseñas. Los cuatro
  están declarados y Semgrep sigue en su línea base de **125**: **tres** son el marcado de la hoja
  —el del editor, el de la hoja de un documento en blanco y el del cuerpo al repintarse—, y los
  tres salen de `docmodHojaEdHTML` / `docmodEdCuerpoHTML`, que pasan **cada tramo** del texto del
  médico por `escHtml` y sólo agregan las etiquetas de negrita que `docmodRuns` encuentra; el
  **cuarto** es la ayuda de las convenciones, armada de una constante del archivo. Medido con el
  texto que lo prueba: un bloque con `<b>ojo</b>` y un `<script>` se ve como **texto** en la hoja
  y en el papel, con cero elementos inyectados.
  **DIECISÉIS ids nuevos de pantalla y CERO campos guardados del estudio**, **cero columnas de
  Excel (457)** y **ningún id existente cambiado**: los cuatro `input` nuevos
  —`cfg-doc-frase`, `cfg-doc-firmam`, `cfg-doc-firma` y `cfg-doc-nom`— llevan prefijo **`cfg-`**,
  que es el que los deja fuera del censo del estudio y del Excel por las DOS listas a la vez
  (`_CAMPOS_FUERA_DEL_ESTUDIO` y `_noEsDelEstudio`), y **ninguno** de los dieciséis termina en
  `-aviso` ni en `-badge`, que son los barridos por sufijo de «Nuevo estudio».
  ⚠️ **POR TRIGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show 6cccf59:index.html` da **173.563** líneas, **12.604.966**
  bytes y el md5 **`4979b4ff`**, los tres idénticos a lo que el renglón decía, y el sello del pie
  (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,60 MB / 173.563 al cierre de la tanda **PANT-32**, sello **`v20261110-1736`**, md5 **`4979b4ff`**.)
  El diff de PANT-32 son **1.348 líneas agregadas y 32 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `8967e5f`, de las que **1.216** no son comentario, con **cero** `eval(`
  y `new Function` nuevos, **siete** `innerHTML` nuevos y cero claves ni contraseñas. Los siete están
  declarados y Semgrep se movió **un** aviso: dos son `ed.innerHTML = ''` —la cadena vacía—, uno
  recibe un literal, tres pasan cada valor del usuario por `escHtml`, y el séptimo es la vista previa
  del editor, que recibe el marcado de `docHojaHTML`, el mismo que arma la hoja del Informe. **Cero
  campos guardados nuevos** del estudio, **cero columnas de Excel (457)** y **ningún id existente
  cambiado**: los **treinta y uno** nuevos llevan todos prefijo `cfg-`, ninguno termina en `-aviso`
  ni en `-badge` y ninguno cae bajo ninguno de los barridos por prefijo de `limpiarCampos`.
  ⚠️ **POR VIGESIMONOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 8967e5f:index.html` da **172.247** líneas,
  **12.532.229** bytes y el md5 **`fcb65077`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,53 MB / 172.247 al cierre de la tanda **PANT-31**, sello **`v20261110-1327`**, md5 **`fcb65077`**.)
  El diff de PANT-31 son **499 líneas agregadas y 56 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `e531b73`, de las que **459** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos —la única aparición de `innerHTML` en el diff es un
  comentario que declara que `docRender` reescribe el de la hoja— y cero claves ni contraseñas.
  **Cero campos guardados nuevos**, **cero columnas de Excel (457)** y **ningún id existente
  cambiado**: los cuatro ids nuevos son todos de pantalla —`doc-conf`, `doc-conf-txt`,
  `doc-conf-seguir` y `doc-conf-ok`—, ninguno termina en `-aviso` ni cae bajo ninguno de los
  **veintiún** barridos por sufijo o prefijo de id del archivo (12 `id$=` y 9 `id^=`, contados
  distintos), y cada uno aparece exactamente una vez.
  ⚠️ **Y POR PRIMERA VEZ EN VEINTIOCHO TANDAS EL RENGLÓN QUE SE ENCONTRÓ ESTABA MAL EN LAS TRES
  CIFRAS: una resellada atrás Y corto por ocho líneas.** Decía 12,50 MB / **171.796** líneas con el
  sello `v20261110-1024` y el md5 `81f36826`, y el árbol que se abrió —`e531b73`, el cierre de
  PANT-30— traía **171.804** líneas, **12.501.930** bytes, sello **`v20261110-1041`** y md5
  **`f4ded2a9`**, verificado con `git show e531b73:index.html` y con el sello del pie. Lo más
  llamativo es que **el párrafo de PANT-30 de «Estado vigente», en este mismo archivo, SÍ los tenía
  bien**: PANT-30 se reselló al cerrar, su sección lo registró y este renglón se quedó con el primer
  sello. **Medirlo con `wc -c`, `wc -l` y `md5` antes de presupuestar contexto**, y cuando las dos
  partes de este archivo no coincidan, creerle al archivo y no a ninguna de las dos.
  (Antes: 12,50 MB / 171.804 al cierre de la tanda **PANT-30**, sello **`v20261110-1041`**, md5 **`f4ded2a9`**.)
  El diff de PANT-30 son **1.780 líneas agregadas y 3 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `41d9c1d`, de las que **1.692** no son comentario, con **CINCO**
  `innerHTML` nuevos —los cinco declarados: `docRender`, que arma su marcado entero con `escHtml`
  y `docMarcar`, y los cuatro del Laboratorio (`res`, `ley`, `tot` y la tabla de modelos), que
  reciben literales, números y los nombres de modelo pasados por `escHtml`; Semgrep sigue en su
  línea base—, **cero** `eval(` y `new Function` nuevos y cero claves ni contraseñas. **Cero
  campos guardados nuevos** (1010 contra 1010, medido en el navegador contra `41d9c1d`), **cero
  columnas de Excel** y **ningún id existente cambiado**: los ids nuevos son todos de pantalla
  —`doc-ov`, `doc-ov-tit`, `doc-aviso-cambio`, `doc-estado`, `doc-hoja`, `doc-btn`, `doc-menu`,
  `doc-x`, `doc-quitar`, `lab-prot-vacio`, `lab-prot-cuerpo`, `lab-prot-resumen`,
  `lab-prot-chart`, `lab-prot-chart-leyenda`, `lab-prot-mod-pos`, `lab-prot-mod-tipo`,
  `lab-prot-mod-tabla`, `lab-prot-trast-total` y `lab-prot-trast`—.
  ⚠️ **Y EL ID DEL AVISO NO PUEDE TERMINAR EN «-aviso».** `limpiarCampos` —«Nuevo estudio»— barre
  `[id$="-aviso"]` y les pone `textContent` vacío: con el id `doc-aviso`, ese barrido vaciaba el
  recuadro del aviso y **se llevaba su botón puesto**, así que después de un «Nuevo estudio» el
  médico veía «Los datos de la app cambiaron» sin la única forma de aceptarlo. Lo destapó **la
  suite completa**, no la lectura ni las cinco sondas: TC-790 pasaba **aislado** y salía **rojo en
  su lote**.
  ⚠️ **POR VIGESIMOSÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 41d9c1d:index.html` da **170.019** líneas,
  **12.397.649** bytes y el md5 **`6aa22c01`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,40 MB / 170.019 al cierre de la tanda **PANT-29**, sello **`v20261110-0034`**, md5 **`6aa22c01`**.)
  ⚠️ **Y EL ARCHIVO QUEDÓ MÁS CHICO EN BYTES AUNQUE GANÓ 648 LÍNEAS**, por primera vez en muchas
  tandas: PANT-29 quitó las tres fichas grandes de Referencias, que vivían en **tres líneas** de
  38.112, 51.938 y 73.929 caracteres —163.979 bytes en tres renglones—, y lo que entró son 648
  líneas de marcado y de JS normalmente indentado. 12,51 → **12,40 MB**.
  El diff de PANT-29 son **758 líneas agregadas y 110 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `88f9cb8`, con **cero** `innerHTML`, `eval(` y `new Function`
  nuevos y cero claves ni contraseñas. **Cero campos guardados nuevos, cero columnas de Excel
  (457) y ningún id existente cambiado**: los ids nuevos son todos de pantalla
  (`contr-arterias`, `contr-arterias-li`, `lv3d-col-der`, `lv3d-coro-panel`, `lv3d-coro-caja`,
  `lv3d-coro-lista` y `lv3d-coro-pie`), y los tres que salieron son los de las fichas quitadas.
  ⚠️ **POR VIGESIMOSEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 88f9cb8:index.html` da **169.360** líneas,
  **12.514.545** bytes y el md5 **`c4fb0ba6`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,51 MB / 169.360 al cierre de la tanda **PANT-28**, sello **`v20261109-2009`**, md5 **`c4fb0ba6`**.)
  El diff de PANT-28 son **115 líneas agregadas y 6 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `36b7bb0`, de las que **89** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas. **Cero campos
  guardados nuevos, cero columnas de Excel (457) y ningún id existente cambiado**: los tres ids
  nuevos son los de las tres fichas de Referencias (`ref-racong`, `ref-atleta`, `ref-chagas`).
  ⚠️ **POR VIGESIMOQUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 36b7bb0:index.html` da **169.251** líneas,
  **12.342.200** bytes y el md5 **`e2ebb637`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,34 MB / 169.251 al cierre de la tanda **PANT-26**, sello **`v20261109-1705`**, md5 **`e2ebb637`**.)
  El diff de PANT-26 son **244 líneas agregadas y 30 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `3476036`, de las que **205** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas. **Cero campos
  guardados nuevos, cero columnas de Excel (457) y ningún id cambiado**, contado sobre el diff.
  ⚠️ **POR VIGESIMOCUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 3476036:index.html` da **169.037** líneas,
  **12.323.864** bytes y el md5 **`a14c45a0`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,32 MB / 169.037 al cierre de la tanda **PANT-27**, sello **`v20261109-1203`**, md5 **`a14c45a0`**.)
  El diff de PANT-27 son **55 líneas agregadas y 33 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `ddcf42d`, de las que **49** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas. **Cero campos
  guardados nuevos, cero columnas de Excel (457) y ningún id cambiado**, contado sobre el diff.
  ⚠️ **POR VIGESIMOTERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show ddcf42d:index.html` da **169.015** líneas,
  **12.323.411** bytes y el md5 **`f2587ad8`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,32 MB / 169.015 al cierre de la tanda **PANT-25**, sello **`v20261108-0123`**, md5 **`f2587ad8`**.)
  El diff de PANT-25 son **75 líneas agregadas y 10 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `bc62db2`, de las que **61** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas. **Cero campos
  guardados nuevos, cero columnas de Excel (457) y ningún id cambiado**, contado sobre el diff.
  ⚠️ **POR VIGESIMOSEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show bc62db2:index.html` da **168.950** líneas,
  **12.288.401** bytes y el md5 **`b8481a9b`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,29 MB / 168.950 al cierre de la tanda **PANT-24**, sello **`v20261107-2204`**, md5 **`b8481a9b`**.)
  El diff de PANT-24 son **263 líneas agregadas y 30 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `a40073f`, de las que **64** no son comentario, con **UN**
  `innerHTML` nuevo —`cel.innerHTML = badge('gray', 'Revisar los valores')`, que recibe un
  literal por el mismo `badge()` que las tres líneas hermanas de su propia función, y Semgrep
  sigue en su línea base—, **cero** `eval(` y `new Function` nuevos y cero claves ni
  contraseñas. **Cero campos guardados nuevos, cero columnas de Excel y ningún id cambiado**,
  contado sobre el diff.
  ⚠️ **POR VIGESIMOPRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show a40073f:index.html` da **168.717** líneas,
  **12.268.984** bytes y el md5 **`224fd6ae`**, los tres idénticos a lo que el renglón decía, y
  el sello del pie (`#eco-build-sello`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: 12,27 MB / 168.717 al cierre de la tanda **PANT-23**, sello **`v20261107-1627`**, md5 **`224fd6ae`**.)
  El diff de PANT-23 son **72 líneas agregadas y 22 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `4c1af7d`, de las que **SIETE** no son comentario —tres selectores
  de CSS, un `if` y las tres líneas del sello—, con **cero** `innerHTML`, `eval(` y
  `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR VIGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 4c1af7d:index.html` da **168.667** líneas,
  **12.264.443** bytes y el md5 **`52f7573b`**, los tres idénticos a lo que el renglón decía.
  (Antes: 12,26 MB / 168.667 al cierre de la tanda **PANT-22**, sobre el árbol ya sellado: sello
  **`v20261107-1137`**, md5 **`52f7573b`**.
  El diff de PANT-22 son **193 líneas agregadas y 76 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `e727fe2`, de las que **168** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR DECIMONOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show e727fe2:index.html` da **168.550** líneas,
  **12.256.775** bytes y el md5 **`439f6bb0`**, los tres idénticos a lo que el renglón decía.)
  (Antes: 12,26 MB / 168.550 al
  cierre de la tanda **PANT-21**, sobre el árbol ya sellado: sello **`v20261107-0025`**, md5
  **`439f6bb0`**. El diff de PANT-21 son **649 líneas agregadas y 17 quitadas** en `index.html`,
  medido con `git diff --numstat` contra `e716871`, de las que **623** no son comentario, con
  **cero** `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR DECIMOCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show e716871:index.html` da **167.918** líneas,
  **12.199.178** bytes y el md5 **`a99b0db9`**, los tres idénticos a lo que el renglón decía.
  (Antes: 12,20 MB / 167.918 al cierre de PANT-20, sello `v20261106-2156`, md5 `a99b0db9`.) El diff de PANT-20 son **426 líneas agregadas y 33 quitadas** en `index.html`,
  medido con `git diff --numstat` contra `694e9e3`, de las que **400** no son comentario, con
  **cero** `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR DECIMOSEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 694e9e3:index.html` da **167.525** líneas,
  **12.160.653** bytes y el md5 **`298cc61d`**, los tres idénticos a lo que el renglón decía.
  (Antes: 12,16 MB / 167.525 al cierre de PANT-19, sello `v20261106-1923`, md5 `298cc61d`.) El diff de PANT-19 son **918 líneas agregadas y 14 quitadas** en `index.html`,
  medido con `git diff --numstat` contra `56b868b`, de las que **849** no son comentario, con
  **cero** `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR DECIMOQUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 56b868b:index.html` da **166.621** líneas,
  **12.088.119** bytes y el md5 **`f39a988f`**, los tres idénticos a lo que el renglón decía.
  (Antes: 12,09 MB / 166.621 al cierre de PANT-18, sello `v20261106-1452`, md5 `f39a988f`.) El diff de PANT-18 son **369 líneas agregadas y 56 quitadas** en `index.html`,
  medido con `git diff --numstat` contra `7f1380a`, con **cero** `eval(` y `new Function` nuevos,
  **SEIS** `innerHTML` nuevos y cero claves ni contraseñas. Los seis están declarados y Semgrep
  sigue en su línea base: **tres** son `badge(...)`, que pasa su texto por `escHtml`; **dos** son
  la entidad literal de la raya; y **uno** es la nota de la tarjeta, que se arma con `_critEsc`
  y reemplaza al `innerHTML` que esa misma línea ya tenía.
  ⚠️ **Y ESTE RENGLÓN DECÍA «un `innerHTML` nuevo», QUE ERA FALSO**: lo conté de memoria sobre el
  cambio que tenía en la cabeza —la fila del AT/ET— en vez de contarlo sobre el diff. `git diff`
  da **seis**. Se corrigió con un `--amend` sobre el commit 9, que estaba sin pushear, que es la
  única forma de que el número de commits no se corra otra vez.
  ⚠️ **POR DECIMOCUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 7f1380a:index.html` da **166.308** líneas,
  **12.064.255** bytes y el md5 **`37c39207`**, los tres idénticos a lo que el renglón decía.
  (Antes: 12,06 MB / 166.308 al cierre de PANT-17b, sello `v20261106-0912`, md5 `37c39207`.) El diff de PANT-17b son **326 líneas agregadas y 316 quitadas** en `index.html`,
  medido con `git diff --numstat` contra `1345340`, con **cero** `innerHTML`, `eval(` y
  `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR DECIMOTERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 1345340:index.html` da **166.284** líneas,
  **12.061.076** bytes y el md5 **`8b2343fd`**, los tres idénticos a lo que el renglón decía.
  (Antes: 12,06 MB / 166.284 al cierre de PANT-17, sello `v20261106-0223`, md5 `8b2343fd`.)
  El diff de PANT-17 fueron **1.358 líneas agregadas y 35 quitadas**. El diff de PANT-17 son **1.358 líneas agregadas y 35 quitadas**, medido con
  `git diff --numstat` contra `040d89e`, de las que **1.300** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR DUODÉCIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 040d89e:index.html` da **164.961** líneas,
  **11.910.440** bytes y el md5 **`276361e9`**, los tres idénticos a lo que el renglón decía.
  (Antes: 11,91 MB / 164.961 al cierre de PANT-14c, sello `v20261105-2222`, md5 `276361e9`.) El diff de PANT-14c son **882 líneas agregadas y 140 quitadas**, medido con
  `git diff --numstat` contra `741d0cc`, de las que **792** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR UNDÉCIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show 741d0cc:index.html` da **164.219** líneas, **11.858.074**
  bytes y el md5 **`f6eb884f`**, los tres idénticos a lo que el renglón decía. **El renglón se mide
  al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,86 MB / 164.219 al cierre de PANT-14b, sello `v20261105-1629`, md5 `f6eb884f`.) El diff de PANT-14b son **536 líneas agregadas y 46 quitadas**, medido con
  `git diff --numstat` contra `4ebeee4`, de las que **492** no son comentario, con **cero** `eval(`
  y `new Function` nuevos, **un** `innerHTML` nuevo —el del esquema de la transposición, que recibe
  el marcado que `tgaEsqCuerpo` arma con constantes de este archivo y cuyos colores pasan por
  `tgaEsqResolver`, que **valida** cada valor contra un patrón de color antes de que entre— y cero
  claves ni contraseñas.
  ⚠️ **Y ESE SELLO ES EL SEGUNDO: el árbol se reselló al cerrar.** El primero, `v20261105-1510`
  con md5 `8a28881b`, es el que la suite y el barrido de mutaciones midieron hasta que ese barrido
  destapó una redundancia —`cm3dReset` cerraba el panel que `limpiarCampos` ya cerraba 433 líneas
  antes— y hubo que retirarla; la suite se rehizo entera sobre el árbol nuevo.
  ⚠️ **Y EL RENGLÓN QUE PANT-14b ENCONTRÓ ESTABA UNA TANDA ATRÁS**, por primera vez en doce: decía
  **11,80 MB / 163.420 líneas** con el sello `v20261105-0008` y el md5 `00825a73`, que son los de
  **PANT-13**, mientras el árbol que se abrió era el cierre de PANT-14 —`4ebeee4`, con **163.729**
  líneas, **11.821.949** bytes y md5 **`ae21bc42`**, los tres verificados con
  `git show 4ebeee4:index.html`—. PANT-14 escribió su delta en su propia sección y no tocó éste,
  que es el que se lee para presupuestar contexto. **309 líneas de diferencia.** **Medirlo con
  `wc -c`, `wc -l` y `md5` antes de presupuestar contexto**, no leer esto.
  (Antes: 11,80 MB / 163.420 al cierre de PANT-13, sello `v20261105-0008`, md5 `00825a73`.) El diff de la tanda son **1.148 líneas agregadas y 263 quitadas**, medido con
  `git diff --numstat` contra `866482f`, de las que **1.044** no son comentario, con **UN**
  `innerHTML` nuevo —que recibe una cadena armada **sólo con constantes de este archivo** y no un
  dato del paciente, y lo declara en su comentario—, cero `eval(` y `new Function`, cero claves ni
  contraseñas, y con los **17** bloques de JS inline parseando.
  ⚠️ **POR NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show 866482f:index.html` da **162.535** líneas, **11.740.020**
  bytes y el md5 **`f27f4705`**, los tres idénticos a lo que el renglón decía. **El renglón se
  mide al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,74 MB / 162.535 al cierre de PANT-12, sello `v20261104-1942`, md5 `f27f4705`.) El diff de la tanda son **1.253 líneas agregadas y 30 quitadas**, medido con
  `git diff --numstat` contra `9c5ab8f`, de las que **1.124** no son comentario, con **un solo**
  `innerHTML` nuevo —que recibe texto de una constante del archivo y no un dato del paciente, y
  Semgrep sigue en su línea base—, cero `eval(` y `new Function`, cero claves ni contraseñas, y
  con los **17** bloques de JS inline parseando.
  ⚠️ **POR OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show 9c5ab8f:index.html` da **161.312** líneas, **11.636.304**
  bytes y el md5 **`a78bd6ce`**, los tres idénticos a lo que el renglón decía. **El renglón se
  mide al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,64 MB / 161.312 al cierre de PANT-11, sello `v20261104-1554`, md5 `a78bd6ce`.) El diff de la tanda son **1.160 líneas agregadas y 93 quitadas**, medido con
  `git diff --numstat` contra `cf04f84`, de las que **1.037** no son comentario, con **cero**
  `innerHTML`, `eval(` o `new Function` nuevos —la única aparición de `innerHTML` en el diff es
  un comentario que declara que el dibujo del pulmón no usa ninguno— y cero claves ni
  contraseñas, y con los **17** bloques de JS inline parseando.
  ⚠️ **POR SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show cf04f84:index.html` da **160.245** líneas, **11.546.900**
  bytes y el md5 **`c91b1462`**, los tres idénticos a lo que el renglón decía. **El renglón se
  mide al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,55 MB / 160.245 al cierre de PANT-10, sello `v20261104-1123`, md5 `c91b1462`.)
  El diff de PANT-10 son **1.065 líneas agregadas y 55 quitadas**, medido con
  `git diff --numstat` contra `b734958`, de las que **1.054** no son comentario, con **cero**
  `innerHTML`, `eval(` o `new Function` nuevos y cero claves ni contraseñas, y con los **17**
  bloques de JS inline parseando.
  ⚠️ **POR SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show b734958:index.html` da **159.235** líneas, **11.413.222**
  bytes y el md5 **`2a135ab1`**, los tres idénticos a lo que el renglón decía. **El renglón se
  mide al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,41 MB / 159.235 al cierre de PANT-9, sello `v20261104-0832`, md5 `2a135ab1`.) El diff de la tanda son **812 líneas agregadas y 457 quitadas**, medido con
  `git diff --numstat` contra `244530d`, con **cero** `innerHTML`, `eval` o `new Function` nuevos y
  cero claves ni contraseñas, y con los **17** bloques de JS inline parseando.
  ⚠️ **POR QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show 244530d:index.html` da **158.880** líneas, **11.389.617**
  bytes y el md5 **`0aece97f`**, los tres idénticos a lo que el renglón decía. **El renglón se
  mide al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,39 MB / 158.880 al cierre de PANT-8, sello `v20261104-0623`, md5 `0aece97f`.) El diff de esa tanda son **466 líneas agregadas y 25
  quitadas**, medido con `git diff --numstat` contra `afed3e8`, con **cero** `innerHTML`, `eval` o
  `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show afed3e8:index.html` da **158.439** líneas, **11.351.103**
  bytes y el md5 **`77a4558a`**, los tres idénticos a lo que el renglón decía. **El renglón se
  mide al final**, con `wc -l` sobre el archivo sellado.
  (Antes: 11,35 MB / 158.439 al cierre de PANT-7, sello `v20261104-0136`, md5 `77a4558a`.) El diff de la tanda son **746 líneas agregadas y 119
  quitadas**, medido con `git diff --numstat` contra `437834d`, de las que **707** no son
  comentario, con **cero** `innerHTML`, `eval` o `new Function` nuevos y cero claves ni
  contraseñas.
  ⚠️ **POR TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN, y se verificó de las dos
  formas que esta casa manda:** decía 11,30 MB / 157.812 líneas con el sello `v20261103-2018` y el
  md5 `bb6adf41`, y `git show 437834d:index.html` da **157.812** líneas, **11.299.600** bytes y
  ese md5 exacto. **El renglón se mide al final**, con `wc -l` sobre el archivo sellado y con
  `git show <commit>:index.html | wc -l` para el anterior.
  (Antes: 11,30 MB / 157.812 al cierre de PANT-6, sello `v20261103-2018`, md5 `bb6adf41`.) El diff de la tanda son **1.447 líneas agregadas y 427 quitadas**, medido con
  `git diff --numstat` contra `c42d9e3`, de las que **1.365 no son comentario**, con **cero**
  `innerHTML`, `eval` o `new Function` nuevos y cero claves ni contraseñas.
  ⚠️ **POR SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN, y se verificó de las dos
  formas que esta casa manda:** decía 11,22 MB / 156.792 líneas con el sello `v20261103-1546` y el
  md5 `98d60651`, y `git show c42d9e3:index.html` da **156.792** líneas, **11.223.517** bytes y ese
  md5 exacto. **El renglón se mide al final**, con `wc -l` sobre el archivo sellado y con
  `git show <commit>:index.html | wc -l` para el anterior.
  (Antes: 11,22 MB / 156.792 al cierre de PANT-5, sello `v20261103-1546`, md5 `98d60651`.)
  ⚠️ **Y EN PANT-5, POR PRIMERA VEZ EN SEIS TANDAS, EL RENGLÓN TAMBIÉN ESTABA BIEN, y casi lo
  estropeo yo.** Decía 155.780 líneas con el sello y el md5 de PANT-4, y `wc -l` sobre
  `dbfc0c3:index.html` da **155.780** exactos: ni una de diferencia. Una medición mía a mitad de
  la tanda dijo 155.781 y la escribí acá como si el renglón hubiera estado corto; al cerrar la
  volví a tomar con `wc -l` sobre el blob del commit y era falsa. **El renglón se mide al final,
  con `wc -l` sobre el archivo sellado y con `git show <commit>:index.html | wc -l` para el
  anterior** —no con lo que uno anotó al abrir—.
  (Antes: 11,15 MB / 155.780 al cierre de PANT-4, sello `v20261103-1204`, md5 `e986c258`.)
  (Antes: 11,09 MB / 155.230 al cierre de PANT-3, sello `v20261103-0256`, md5 `0422963d`.) El diff de la tanda son **1.219 líneas agregadas y 221
  quitadas**, medido con `git diff` contra `efce508`. **Cero** `innerHTML`, `eval` o
  `new Function` nuevos, y cero claves.
  ⚠️ **Y EL RENGLÓN QUE ESTA TANDA ENCONTRÓ ESTABA UNA RESELLADA ATRÁS**, por tercera vez
  seguida: decía 11,02 MB / 154.232 líneas con el sello de PANT-2, y el árbol que se abrió traía
  **`v20261102-2051`** con md5 **`8af4c80b`**. **Medir con `wc -c`, `wc -l` y `md5` antes de
  presupuestar contexto**, no leer esto.
  (Antes: 11,02 MB / 154.232 al cierre de PANT-2, sello `v20261102-2051`, md5 `8af4c80b`.)
  ⚠️ **Y EL RENGLÓN QUE ESTA TANDA ENCONTRÓ ESTABA UNA RESELLADA ATRÁS:** decía `v20261102-1624`
  con md5 `17acf57a`, y el árbol que se abrió traía **`v20261102-1645`** con md5 **`c96543c6`**
  —que es el que la propia bitácora de TGA-4 da como línea base de su suite—. **Medir con
  `wc -c`, `wc -l` y `md5` antes de presupuestar contexto**, no leer esto.
  (Antes: 11,00 MB / 153.899 al cierre de TGA-4, sello `v20261102-1645`, md5 `c96543c6`.)
  El diff de la tanda son **551 líneas agregadas y 62 quitadas**, medido con `git diff` contra
  `7f7d5ec`. **Cero** `innerHTML`, `eval` o `new Function` nuevos, y cero claves.
  (Antes: 10,96 MB / 153.410 al cierre de CORR-EVID, sello `v20261102-1206`, md5 `16cf562a`.)
  ⚠️ **ESE ES EL ÁRBOL QUE LA SUITE MIDIÓ Y EL QUE QUEDÓ COMMITEADO.** `index.html` se selló ANTES
  de la suite completa y el commit de cobertura y documentación **no lo volvió a sellar**, porque
  no lo toca: su md5 es idéntico al del sello, verificado al cerrar. No hay líneas de diferencia
  que declarar. El diff de la tanda son **407 líneas agregadas y 136 quitadas**, medido con `git diff` contra `91dd547`.
  (Antes: 10,91 MB / 153.139 al cierre de VAL-PPT, sello `v20261102-0107`, md5 `738944d2`.)
  ⚠️ **ESE ES EL ÁRBOL QUE LA SUITE MIDIÓ Y EL QUE QUEDÓ COMMITEADO.** `index.html` se selló
  ANTES de la suite completa y los **cuatro** commits de cobertura y documentación **no lo
  volvieron a sellar**, porque no lo tocan: su md5 es idéntico al del sello, verificado al
  cerrar. No hay líneas de diferencia que declarar. El diff de la tanda son **506 líneas
  agregadas y 66 quitadas**.
  (Antes: 10,87 MB / 152.699 al cierre de TGA-3, sello `v20261101-2214`, md5 `7ff2a3f2`.)
  (Antes: 10,84 MB / 152.233 al cierre de POP-C, sello `v20261101-2008`, md5 `747b6597`.)
  ⚠️ **ESE ES EL ÁRBOL QUE LA SUITE MIDIÓ Y EL QUE QUEDÓ COMMITEADO, y por una vez sin asterisco:**
  la suite corrió DESPUÉS del commit de documentación, con su guarda de md5 confirmando que no
  cambió durante la corrida. No hay líneas de diferencia que declarar.
  (Antes: 10,78 MB / 151.374 al cierre de MARFAN-2, sello `v20261101-1540`, md5 `30f48f68`.)
  (Antes: 10,75 MB / 150.960 al cierre de MARFAN-1, sello `v20261101-1111`, md5 `05086dab`.)
  ⚠️ **Y EL RENGLÓN QUE ESTA TANDA ENCONTRÓ ESTABA DOS CIERRES ATRÁS:** decía «10,67 MB / 149.816
  líneas … `v20261101-0747`, md5 `feddd652`», y el árbol que se abrió traía **`v20261101-0834`**
  con md5 **`b6e61443`**, 10,67 MB y **149.822** líneas. **Medir con `wc -c`, `wc -l` y `md5`
  antes de presupuestar contexto**, no leer esto.
  (Antes: 10,67 MB / 149.822 al cierre de POP-B, sello `v20261101-0834`, md5 `b6e61443`.)
  ⚠️ **ESTA VEZ EL SELLO NO SE QUEDÓ ATRÁS, y es por una decisión:** `index.html` se selló ANTES
  de la suite completa y el commit de documentación **no lo volvió a sellar**, porque no lo
  toca. Así el árbol que la suite midió es el mismo que quedó commiteado: no hay tres líneas de
  diferencia que declarar, como pasó en POP-A.
  (Antes: 10,64 MB / 149.427 al cierre de POP-A, sello `v20261101-0512`, md5 `01677156`.)
  (Antes: 10,59 MB / 148.710 al cierre de CONG-2A, sello `v20261101-0152`, md5 `9e5415c1`.)
  ⚠️ **Y EL SELLO DE ESE RENGLÓN ESTABA UNA RESELLADA ATRÁS:** decía `v20261101-0041` con md5
  `0f6254dc`, y el árbol que esta tanda abrió traía **`v20261101-0152`** con md5 **`9e5415c1`**
  —la CONG-2A se reselló al cerrar y el renglón se quedó con el primer sello—. El conteo de
  líneas sí era el bueno. **Medir con `wc -c`, `wc -l` y `md5` antes de presupuestar contexto**,
  no leer esto.
  (Antes: 10,57 MB / 148.497 al cierre de AJUSTES-3, sello `v20261031-2125`, md5 `d5c32e0a`.)
  (Antes: 10,54 MB / 148.070 al cierre de TGA-2, sello `v20261031-1138`, md5 `4379ca6b`.)
  (Antes: 10,47 MB / 147.337 al cierre de TGA, sello `v20261031-0847`, md5 `bb9739ab`.)
  (Antes: 10,40 MB / 146.362 al cierre de IMÁGENES-3, sello `v20261031-0432`, md5 `899080d4`.)
  (Antes: 10,37 MB / 145.915 al cierre de AJUSTES-2, sello `v20261031-0106`, md5 `5d3a6fe2`.)
  (Antes: 10,34 MB / 145.470 al cierre de D2, sello `v20261030-2056`, md5 `ce4dd1ac`.)
  (Antes: 10,32 MB / 145.243 al cierre de AORTA-2, sello `v20261030-1830`, md5 `5ddfacc3`.)
  (Antes: 10,14 MB / 142.743 al cierre de IMÁGENES, sello `v20261029-2127`, md5 `ca2c048e`.)
  (Antes: 10,04 MB / 140.965 al cierre de la Y, Parte 1, sello `v20261029-1647`, md5 `7ef7a5de`.)
  (Antes: 10,02 MB / 140.761 al cierre de POP-V2, sello `v20261029-1425`, md5 `f72a928c`.)
  ⚠️ **Y ESTE RENGLÓN SE HABÍA QUEDADO SIETE TANDAS ATRÁS**: decía «9,79 MB / 138.038 líneas»,
  que es el cierre de la tanda **E** del 27/10, mientras la D, el D-9, el D-10, el D-11, la C1,
  la C2, la TEP y la G escribían su delta en su propia sección sin tocar éste, que es el que se
  lee para presupuestar contexto. **2.151 líneas de diferencia.**
  ⚠️ **Y ESTE RENGLÓN SE QUEDÓ DOS TANDAS ATRÁS OTRA VEZ**: decía «9,46 MB / 134.230 líneas», que
  es el cierre del AJ6, mientras la J y la J2 escribían su delta en su propia sección sin tocar
  éste, que es el que se lee para presupuestar contexto. **1.310 líneas de diferencia.**
  ⚠️ **Y SE VOLVIÓ A ESCRIBIR MAL EL 23/10, POR CONFUNDIR MB CON MiB:** `ls -l` da bytes y
  dividirlos por 1.048.576 da **8,91**, que es MiB; este renglón cuenta en MB de 10⁶, así que la
  cifra es **9,34**. Medir con `wc -c` y dividir por 1e6.
  ⚠️ **Y ESTE RENGLÓN DECÍA «8,53 MB / 128.236 líneas» —el cierre del trabajo B— DURANTE CINCO
  TANDAS**: el B fue la primera en muchas que lo dejó más CHICO (por las 431 líneas del
  Fonocardiograma retirado) y desde entonces cada tanda escribió su delta en su propia sección sin
  actualizar éste, que es el que se lee para presupuestar contexto. **1.632 líneas de diferencia.**
  ⚠️ Y el renglón del R2 decía «128.264 líneas» y eran **128.278**, medido con `wc -l`
  sobre el mismo `md5` de ese sello: **medirlo antes de presupuestar contexto**, no leer esto.
  ⚠️ Y esta cifra también se escribió mal una vez —128.226— por medirla **antes** del segundo
  sello: hay que medirla **al final**, cuando `index.html` ya no se toca más.
  Las dependencias por CDN son jsPDF, XLSX, Chart.js, qrcode, pdf.js y PptxGenJS, todas con su
  hash SRI, más **three.js r128**, que desde la tanda TGA (31/10) se carga **sólo al abrir la
  sección de la TGA** y también con su hash. Se abre como archivo local y corre en Chrome.
- Lo que produce es un **informe firmado**: narrativo, EN SUMA, PDF, PPT y Excel del Laboratorio.
  Un dato que se carga y no sale en ninguno de esos destinos desapareció sin aviso.
- **Una tarea acotada por prompt.** Si el pedido trae varias cosas, se hacen por etapas con un
  commit cada una, no todo junto.
- **Medir antes de tocar.** Las premisas de un pedido se verifican en el código y en Chrome; en
  este repo varias resultaron falsas y rehacer lo que ya estaba hecho costó turnos enteros.
- **No inventar citas.** Ver «Panel de Evidencia» abajo.
- Los reportes se escriben siempre en el formato
  **qué se encontró → qué puede causar → cómo se corrige**, con la medición al lado. Lo que se
  declara y no se arregla se dice explícitamente, con el motivo.
- El tamaño del archivo importa: `grep` y `sed` por rango, nunca abrir `index.html` entero.
  Los números de línea de Semgrep son los del **JS extraído**, no los de `index.html`: para
  ubicar un hallazgo hay que buscar el fragmento, no sumarle un offset.

---

## El papel describe — REGLA FIJA DE MAICOL (2026-10-31)

**EL PAPEL —informe en los tres estilos, EN SUMA, PDF y PPT— DESCRIBE.** No nombra guías ni
sociedades, no publica clases ni niveles, no cita tablas, figuras ni folios y no recomienda
conducta. Todo eso vive **solo** en la pestaña Evidencia, en Referencias o en el globo ⓘ.

⚠️ **AMPLIACIÓN — REGLA FIJA DE MAICOL (2026-11-02): LA PANTALLA TAMPOCO DA INDICACIONES.** En una
sección y en su tarjeta de criterios no se escribe «indicada», «se recomienda», «seguimiento por
imagen», «considerar» ni ninguna otra conducta: se dice **«cumple criterios para cirugía»**, **«no
cumple criterios para cirugía»** o **«sin datos suficientes»**. Las recomendaciones viven **solo**
en la Evidencia; la guía, la tabla, el folio y la clase, en el globo ⓘ.
Aplicado por primera vez en la tanda **MARFAN-2** sobre los once estados de la pastilla de
«Conducta aórtica» (`docs/mapa/marfan2-pantalla-z.md` § 3). **Ningún corte, umbral ni color se
movió**: lo que cambia es el verbo y lo que se omite, y el color sigue graduando I, IIa y IIb.

- El papel afirma lo que se midió y lo nombra por lo que es: «riesgo de muerte súbita a 5 años
  6,12 %», no «HCM Risk-SCD (ESC) 6,12 % — desfibrilador a considerar (Clase IIa)». El nombre de
  un modelo y el de una sociedad son nombres propios, y salen.
- **Ningún número medido puede desaparecer** al retirar una mención. El año de una guía sí: es
  parte de su nombre.
- **Antes de retirar algo del papel, verificar que su contenido esté en la Evidencia con su
  fuente.** Si no está, PARAR y reportarlo: escribirlo en la Evidencia es contenido clínico nuevo
  y lo decide Maicol.
- La forma de hacerlo **no es reescribir ni reordenar el texto**: se separan **descripción** y
  **conducta** y las dos salidas se arman con las mismas piezas (`coaPapel`, `mchConclusion().papel`
  y su `resumen`). Dos textos paralelos escritos a mano divergen; con una sola construcción no
  pueden.
- **EXCEPCIÓN EXPRESA DE MAICOL:** las etiquetas de la **pantalla** de criterios TEER —«NO apto»,
  «Heart Team», «anatomía compleja»— **no se tocan**: siguen en la pantalla, palabra por palabra.
  ⚠️ **PERO YA NO LLEGAN AL PAPEL, y este renglón decía lo contrario.** Decía que llegan a la hoja
  del PDF cuando el médico integra el módulo «y se quedan», y la tanda **VAL-PPT** (commit 5a,
  2026-11-02), **por orden expresa de Maicol**, las sacó de las catorce superficies de papel: la
  hoja publica la **medición** entera de cada criterio y el **conteo** de los no cumplidos, y el
  veredicto se queda en la pantalla. `teerEstado().papel` se arma con las mismas piezas que
  `titulo` y `nota`, así que los dos textos no pueden divergir. Medido antes y después con el
  módulo **integrado**, que es el único denominador que prueba algo.

## Nada dice que algo está «pendiente de revisión» — REGLA FIJA DE MAICOL (2026-11-02)

**Ninguna pantalla, ⓘ, Evidencia, Referencias ni documento del paciente** —informe, PDF, PPT—
dice que algo está «pendiente de revisión», «sin validar» o «a confirmar» por un cardiólogo, un
especialista o un experto. Tampoco que algo **FUE** validado por un especialista. Esa información
vive **solo** en los documentos internos del proyecto: `docs/PENDIENTES.md`, `docs/fuentes/FUENTES.md`
y este archivo.

**Lo que SE MANTIENE**, y hay que verificar que no se pierda al aplicar la regla:
- que la herramienta es de apoyo clínico y no reemplaza el juicio médico;
- que la Evidencia no constituye una recomendación terapéutica;
- que un esquema es ilustrativo y no es una imagen del estudio.

**Lo que NO es esta regla** y no se toca: un dato clínico del paciente («pendiente de estudio»,
«falta confirmar el diagnóstico», un puntaje «provisorio»), y lo que una FUENTE dice de sí misma
—«no validado externamente», «todavía no validados», «falta validación robusta»—, que es
contenido bibliográfico y a veces un aviso que evita un error.

⚠️ **Y si una frase sostiene algo que el usuario necesita para no equivocarse, no se saca: se
reescribe.** La tanda PANT-3 encontró una sola frase visible que encajaba en la regla —«Esquema
pendiente de revisión para esta cirugía: se muestra el de la anatomía»— y la mitad informativa
evita que el médico tome el dibujo de la anatomía por el de la cirugía: quedó «Para esta cirugía
se muestra el esquema de la anatomía».

⚠️ **EL CENSO DE ESTAS FRASES NO SE PUEDE HACER ENMASCARANDO COMENTARIOS CON UNA EXPRESIÓN
REGULAR, y está medido.** La apertura de comentario de bloque no graduada empareja con el cierre
siguiente, y una apertura dentro de una cadena o de una expresión regular desincroniza el
emparejamiento: enmascaraba el **74 %** del archivo y se comía el control positivo. Se hace en el
navegador, sobre lo que el médico puede leer —el DOM sin los `<script>`, las tarjetas ⓘ abiertas
**con su pestaña delante**, Referencias, la Evidencia y el papel—, más una pasada **cruda** sobre
el archivo con patrones estrictos cuyos hallazgos se inspeccionan a mano. La sonda es
`scripts/_probe_pant3rev.mjs`.

## El nombre de la guia americana de congenitas es «ACC/AHA 2025» — FIJO (2026-11-06)

**No se renombra a 2026**, y el motivo esta medido: su **titulo oficial impreso** dice 2025 y su
**copyright** dice 2025; el «2026» que aparece en el pie de las hojas interiores —«2026 ACHD
Guideline»— es el anio del **numero de *Circulation*** (2026;153:e115-e251, 24 de febrero de
2026), no el de la guia. PANT-17 paro el renombre por eso (`P17-e`) y PANT-17b volvio a verlo en
el pie de las hojas 35, 39, 42, 45 y 87 al leerlas en imagen. Las **197** apariciones de
`ACC/AHA 2025` en `index.html` y las **100** de `docs/` se quedan como estan.

## Un dibujo sin color se dibuja con un ALFA POR PIXEL, no con una malla — REGLA FIJA (2026-11-06)

Cuando una estructura de un dibujo tiene que verse **sin color pero dejando ver lo que tiene
detras**, el material NO es de alambre (`wireframe`), ni una geometria de aristas, ni un relleno
plano con opacidad baja: es un **sombreado propio** cuyo alfa se calcula por pixel del angulo
entre la normal de la superficie y la direccion hacia la camara, de modo que el **centro queda
casi del todo transparente y solo la silueta lleva un halo fino**. Lleva `transparent`,
`depthWrite` en **falso** —para no tapar lo de atras— y **cara delantera solamente**, para que el
halo no se duplique con la cara de atras de la misma pieza.

**Y se mide por PIXELES**, comparando TRES cuadros del mismo dibujo: todo normal, la estructura
sin color, y la misma estructura **oculta por completo**. Los tres se componen sobre el fondo real
del recuadro antes de contar. Un contorno no mueve un solo punto, asi que una comparacion de
geometria no lo ve — es la leccion de PANT-14, y PANT-17 la volvio a pagar dejando una rejilla
gris que el medico vio y ninguna prueba.

## Todo cartel ⓘ usa la MISMA letra — REGLA FIJA DE MAICOL (2026-11-04)

El cuerpo de **todas** las tarjetas que abre un globo ⓘ se ve en el mismo tamaño de letra: el
que la propia tarjeta (`#vinfo-card`) declara, hoy **11 px**. Un cartel no se declara su propio
tamaño de cuerpo. Los 12 px quedan para el título `<h4>` y los 9 px para los rótulos de bloque,
que son papeles distintos y son iguales en todos.

Medido en PANT-7 sobre las **122** claves del registro: 74.734 caracteres de cuerpo a 11 px,
3.461 de título a 12 y 2.279 de rótulo a 9. El único que se salía era el de la orejuela
(`_oaiRefGlobo`), que fijaba `font-size:12px` a mano y traía **2.537 de sus 3.110 caracteres**
un punto más grandes que el resto, más 116 en negrita también a 12 — que es lo que el médico vio.

⚠️ **Y LA MEDICIÓN DE CIERRE DA 2.653, QUE ES LA SUMA DE ESOS DOS: no son dos cifras que se
contradicen.** La sonda de dos motores cuenta los caracteres de cuerpo **por tamaño computado**,
sin separar la negrita, así que publica **12px : 2.653** en HEAD y **11px : 2.653** en el árbol
nuevo, con el pie en 10 px (413 caracteres), los 10,5 (16) y los 9 (20) **intactos** y los 3.110
totales idénticos. Las dos mediciones dicen lo mismo contado de dos formas.

Un tamaño **menor** dentro de un cartel sí es legítimo donde cumple un papel propio —los 10 px
de un pie de ficha, los 9 de un chip—, y esos no se tocan.

## Ningún texto habla mal de las guías — REGLA FIJA DE MAICOL (2026-11-04)

**Ningún texto de la app** —pantalla, ⓘ, Evidencia, Referencias, tablas— habla mal de las guías
ni deja que se malinterprete lo que dicen:

- **NO** dice que dos fuentes «no coinciden», «difieren», «discrepan», «se contradicen» o «se
  muestran sin resolver».
- **NO** compara ni juzga una fuente contra otra.
- **NO** escribe «no se encontró», «ninguna fuente publica» ni frases parecidas sobre lo que las
  guías **no** dicen.

**Cada fuente se cita por lo que ella misma dice, en su propia oración, con su hoja y su folio.**
Si dos fuentes dicen cosas distintas se escribe cada una por separado, sin comentario.

**Lo que NO es esta regla**, y no se toca:
- lo que la app dice de **sí misma** —«esta aplicación no publica un valor normal», «esta
  pantalla no publica el número y lista cuáles faltan», «este globo no publica cortes ni
  conducta»—: no habla de una guía;
- dos **mediciones del paciente** que difieren —«si difiere del transvalvular», «la app avisa si
  difieren en 3 mm o más»—;
- lo que una **fuente dice de sí misma** («no validado externamente»), que es contenido
  bibliográfico y a veces un aviso que evita un error.

Aplicado por primera vez en la tanda **PANT-13** (commit 5). El censo se hace **en el navegador**
—sobre lo que el médico lee: el DOM sin los `<script>`, el registro de globos, las fichas y la
Evidencia— y **no por grep**: un grep sobre el archivo marcó 864 líneas y la enorme mayoría eran
**comentarios**, que en esta casa van sin tilde y sin pulir a propósito. La sonda es
`scripts/_probe_pant13neutro.mjs`. Medido: **Masas pasó de cinco apariciones a cero** y el resto
de la app de **treinta textos distintos a seis**, y los seis que quedan son los que **no caen**
bajo la regla, cada uno con su motivo en `docs/PENDIENTES.md` → **P13-a**.

## El informe va en ORACIONES SEPARADAS — REGLA FIJA DE MAICOL (2026-11-03)

El texto del informe va en **oraciones separadas, una por tema**, con un orden lógico; cuando se
pasa a un hallazgo nuevo, **punto y oración nueva**, no un texto corrido. Y **cada hallazgo se
nombra UNA sola vez**, en el informe y en el EN SUMA.

Aplicado por primera vez en la tanda **PANT-4** sobre las dos estenosis aórticas: el evaluador
publica `papel` —la lista de oraciones— y `suma` —la única línea del EN SUMA—, las dos armadas de
las mismas piezas que lee la pantalla, y el emisor no redacta nada. El orden es lesión y tipo →
gradientes → repercusión → hallazgos asociados. Ver `docs/mapa/pant4-estenosis-evidencia.md` § 2.

## La pantalla: campos a la izquierda, diagrama a la derecha — REGLA FIJA DE MAICOL (2026-10-31)

En pantallas de **900 px o más**, los campos van a la izquierda y el diagrama a la derecha; por
debajo de 900 px el diagrama se apila debajo de los campos. El corte va **sobre la ventana** y no
sobre el contenedor: con `flex-wrap` el punto de quiebre depende del ancho que le quede a la
tarjeta, y entonces «a partir de unos 900 px» deja de ser medible.

Vale para los diagramas nuevos y para los que se toquen; **lo que ya quedó a la izquierda no se
mueve.** El patrón de referencia es el de la orejuela (`#oai-fila`) y el de la TGA
(`#tga-fila`): un contenedor flex, la columna de campos con `min-width:0` y la tarjeta del dibujo
con su ancho, todo dentro de una `@media (min-width: 900px)`.

## Las Evidencias de más de 6 preguntas, en dos columnas — REGLA FIJA DE MAICOL (2026-11-02)

**Toda Evidencia con MÁS DE 6 PREGUNTAS ordena las preguntas en DOS columnas** (con su ⓘ), y en
**UNA** columna en anchos menores, **y tiene que FUNCIONAR igual**: los tres estados, el ⓘ, la
lista de lo contestado y la lectura de otros módulos.

- Las dos columnas **reparten las preguntas en orden** —la primera mitad en la izquierda, leyendo
  hacia abajo— y no alternadas; un rótulo de grupo que caiga en el corte pasa a la columna
  siguiente. **La lista «Recomendaciones que aplican» y el contador van a todo el ancho.**
- **Los datos del estudio van ARRIBA**, no en una columna propia: con la tabla de datos a la
  izquierda las preguntas se leen en media pantalla.
- **Fila compacta**: el texto de la pregunta (hasta dos líneas), el control «Sí | No | ?» en línea
  y el ⓘ. Los botones del control miden **32 px de alto visible** con el **área táctil de 44 px**
  —que la da un `::after` absoluto, no un margen negativo— **sin agrandar la fila**. Meta: una
  pregunta de una o dos líneas ocupa **56 px o menos**.
- **Las de 6 preguntas o menos NO se mueven**, y hay que verificarlo: `_indCtrlHTML` es el molde de
  TODAS las botoneras del panel, así que una regla sin acotar las alcanza a las trece secciones.
- El corte es el ancho del **PANEL** y no el de la ventana (`IND_COLS_CORTE`, 900 px), por el mismo
  motivo de siempre: el panel sin maximizar mide 820 px tanto a 1440 como a 1000.

Aplicado por primera vez en la tanda **PANT-2** sobre las tres secciones que usan el molde —la
transposición (18 preguntas), la CIA (14) y la CIV (14)—; ver `docs/mapa/pant2-correcciones.md` § 3.

## Panel de Evidencia — reglas de citación

- **Citas numeradas entre corchetes**, `[1]`, `[2]`… en el texto de cada fila y nota.
- **Bibliografía por sección**, debajo de cada válvula, **con numeración propia que arranca en
  `[1]`** y por orden de primera aparición dentro de esa sección. Decisión de Maicol del
  2026-09-29; el precio conocido es que el número ya no identifica un documento entre secciones.
  `IND_REF_IDX` sigue existiendo pero **ya no da el número**: solo dice si una clave está
  registrada. Antes de «arreglar» esto, leer la sección del historial: está decidido.
- Cada bibliografía lista **solo lo que esa sección cita**. Una entrada numerada sin corchete que
  la invoque se lee como «hay una cita más que no encontrás».
- **«Verificada» = texto completo leído, con documento, año, tabla y página.** Título o resumen no
  cuentan. **Lo que no se pudo abrir NO se cita**, aunque el dato sea de conocimiento corriente.
- **La clase y el nivel no viven en el registro**, son propiedad de la recomendación: van en el
  `txt`, con el formato `Clase I · Nivel B`. El nivel es opcional (hay documentos que usan GRADE).
- **Discrepancia entre la fuente y la app: no se corrige — se reporta y se espera.** Cambiar un
  umbral, un rótulo o una frase clínica es decisión de Maicol. Lo que la fuente desmiente queda
  **sin corchete**, porque citarlo con una fuente verificada respaldaría lo que esa fuente niega.
- Para una decisión propia de la app, el marcador es **`ecosmart`**, cuyo texto es:
  > «Criterio EcoSmart: decisión clínica de la aplicación cuando la evidencia no ofrece un único
  > corte aplicable.»
  **No cuenta como bibliografía** y no se usa para otra cosa: una banda de plausibilidad es un
  rango de lo medible, no un criterio, y va **sin cita**. Un corchete sobre «no pude verificar» se
  lee como si hubiera un criterio detrás.
- **El informe y el PDF firmados no llevan citas ni notas metodológicas.** El panel explica; el
  papel afirma. Si alguna vez la app cambiara de cortes, ahí sí el informe diría con cuáles graduó
  — pero eso es cambiar cortes, no avisar.

---

## Protocolo de verificación

- **Medir en Chrome real antes de tocar**, no de memoria ni de un resumen. El texto literal que
  fija un caso de prueba sale de la salida real de la app, nunca de una redacción reconstruida.
- **A/B contra HEAD**, con las dos piezas obligatorias:
  - **control negativo** — un escenario donde el cambio NO debe actuar, para probar que la sonda
    distingue escenarios y no está diciendo que sí a todo;
  - **denominador** — confirmar que había algo que contar. Una sonda sobre una tabla colapsada,
    una lista sin paciente seleccionado o un `render()` que salió temprano devuelve cero y parece
    seguro. Mirar el tamaño de los dos archivos antes de creerle a un `diff` vacío.
- **Las cuatro superficies se enumeran UNA POR UNA**: informe narrativo, EN SUMA, PDF y Excel.
  Nunca «el informe y el Excel» en bloque — cada una tiene su propio emisor y se rompen por
  separado. El PPT entra cuando el cambio lo toca.
- **Una mutación en rojo por cada cambio.** Se mueve el umbral o se revierte el cableado en una
  **copia**, nunca sobre el archivo real, y se confirma que el caso que le corresponde se pone
  rojo. Un caso que no se puede hacer fallar no está probando nada. **md5 antes y después**, y el
  arnés aborta si el archivo vivo no coincide con su snapshot.
- **Correr la línea base antes de leer una tanda de mutación.** Con casos ya rojos de entrada,
  todas las mutaciones salen «en rojo» sin que eso pruebe nada.
- **No medir en Chrome mientras corre un barrido de mutaciones.** Da una medición falsa y
  plausible: la sonda lee un árbol que otro proceso está reescribiendo. Antes de medir,
  `diff index.html /tmp/index.orig.html`.
- **Semgrep y `/sharp-edges` sobre el propio diff**, no solo sobre el código ajeno. Casi todos los
  defectos caros de este repo los encontró uno de esos dos sobre código recién escrito.
- **Verificación por niveles.** En un cambio chico, los casos de la zona tocada; la suite completa
  **una vez al cierre**, antes del push. Lo que toca informe narrativo, EN SUMA o una fórmula de
  cálculo corre la suite sí o sí.

```bash
python3 scripts/detectar_huerfanos.py        # campos que nadie nombra en el JS
node scripts/test_clinico.mjs                # suite clínica por CDP contra el Chrome del sistema
node scripts/test_clinico.mjs --solo TC-04   # un caso
node scripts/test_clinico.mjs --ver          # con el navegador a la vista
node scripts/check_mobile.js                 # usabilidad midiendo la página en 360 y 390 px
python3 scripts/sellar_version.py            # ANTES de cada git add
```

`check_mobile.js` **abre todas las pestañas y secciones antes de medir**: lo que está en
`display:none` no tiene geometría, así que un barrido sobre la app cerrada da cero y parece
impecable.

---

## Trampas conocidas

- **Una variable de CSS que no existe deja el dibujo NEGRO, y no avisa.** `--card` **no existe
  en esta aplicación**: un `fill="var(--card)"` escrito como atributo de presentación es inválido
  en tiempo de cómputo, y como `fill` es una propiedad **heredada** cae en el **negro** de la raíz
  (`stroke` cae en `none`). Así salieron las seis cajas y las dos válvulas del esquema de
  circulación del corazón maestro, con el texto encima en su color —porque los textos van por una
  **regla de CSS**, que sí resuelve— y contraste 1,32. **No es de un motor: pasa igual en Chrome y
  en WebKit.** Es el mismo defecto que POP-B pagó con `--amber`. **La regla: un dibujo no escribe
  `var()` en un atributo; resuelve el color al dibujar, desde los estilos calculados, con un
  respaldo explícito por tema.** Y **fuera del documento no existe ninguna variable**, así que lo
  mismo vale para el marcado que se rasteriza al PDF.
- **Comparar GEOMETRÍA no ve un color.** La prueba de PANT-13 comparó el esquema contra su demo
  nodo por nodo y dio 36 de 36: no podía ver el negro, porque el negro no mueve un punto. Una
  prueba visual mide **colores** —relleno calculado, o muestra de píxeles sobre el raster— y no
  sólo posiciones.
- **`getBBox()` dentro de un subárbol en `display:none` devuelve CEROS.** Un panel que nace
  cerrado hace que todas las cajas y todos los textos informen el origen, así que una condición
  que los empareje por su caja medida no empareja ninguno y **pasa sobre nada**. Se compara por
  **atributos** (`x`, `y`, `width`, `height`, `cx`, `cy`), que son exactos y no necesitan maquetado.
- **`_cm3d` no está en `window`**: es un `const` de nivel de script, así que vive en el ámbito
  léxico global y se alcanza **por su nombre pelado**. Con `window._cm3d` el guardia corta y la
  medición sale sobre un denominador vacío, que se lee igual que «todo bien».
- **Un caso que deja abierto el panel de Evidencia se lo deja a los 54 que siguen en su lote.**
  `indic-card` lleva `role="dialog"`, así que cualquier prueba que busque «el primer `[role=dialog]`
  visible» encuentra **ese** y no el suyo. Lo dejaba **TC-955**, que lo abre para medir un globo y
  no lo cerraba: colgó TC-990 y reventó TC-991 en el lote 18 de 19, los dos pasando aislados. **Un
  caso que abre el panel lo cierra con `indicCerrar` antes de devolver sus condiciones**, y ninguna
  limpieza barre `[role=dialog]` a secas —eso le arranca el nodo `indic-card` del documento—.
- **Un `await` sobre una promesa que sólo un clic resuelve CUELGA LA SUITE, no la pone en rojo.**
  `borrConfirmar` —y cualquier cartel propio que devuelva una promesa— resuelve con un clic, con
  Escape o con un clic en el fondo: si el caso no encuentra el botón, el `await` **no vence nunca**.
  La pasada de la tanda EQ se quedó **una hora y media** clavada en el lote 18 de 19 por esto, con
  el caso pasando **1/1 aislado**, y un `node` que no imprime nada es indistinguible de uno lento.
  **Dos reglas:** acotar la espera con `Promise.race` y soltar la promesa con Escape al vencer —así
  el síntoma es un rojo con su motivo—, y **buscar el cartel por una marca propia**
  (`[data-borr-conf]`) y no como «el primer `[role=dialog]` visible», que con uno que dejó abierto
  otro caso del mismo lote es **el ajeno**. Y el corredor de lotes lleva **tope por lote**
  (`scripts/_lotes_eq_1419.sh`): corta, lo dice en el log y sigue con el siguiente.
- **Acentos graves en el cuerpo de un caso de test.** El cuerpo es un template literal: un
  backtick —aunque esté dentro de un comentario— cierra la cadena y el archivo deja de parsear
  con un `SyntaxError` que apunta decenas de líneas ANTES del culpable.
- **El scorer de mutaciones contaba «sin ✗» como "sobrevivió".** Si el suite no arranca, stdout
  queda vacío, no hay ningún `✗` y **todas** las mutaciones salen «sobrevivió» — indistinguible de
  «no hay cobertura». Reportó 7 falsos de una vez. **Exigir `RESULTADO` en la salida** antes de
  puntuar; si no está, el veredicto es `NO CORRIÓ`.
- **El pendrive `DISK_IMG` fantasma.** Si se desmonta a mitad de una corrida, `readdir` sigue
  contestando de caché y `readFile` revienta. Mientras el pendrive esté afuera, los 17 casos que
  dependen de él **no prueban nada** y no son cobertura: hay que decirlo al reportar el total.
- **Procesos `cdp.mjs` que no salen.** `cdp.close()` + `proc.kill()` no alcanzan: el servidor HTTP
  sigue escuchando y el event loop vivo. Se juntan zombies reteniendo su Chrome y un A/B encadenado
  nunca llega al segundo lado — parece lentitud, es un cuelgue. Cerrar el servidor y
  `process.exit(0)`. Revisar `ps` antes de culpar al A/B; ojo con el `pkill`, que se lleva la
  corrida en curso.
- **Leer `index.html` mientras hay una mutación aplicada** da el valor del árbol mutado y se
  reporta como una conclusión sobre la app. Un arnés que restaura desde un snapshot viejo es,
  además, una máquina de deshacer ediciones en silencio.
- **Offsets de folio** (para citar por página de revista, no de PDF):
  - **ASE 2023 Pandian** — folio = página del PDF **+ 2**.
  - **ESC/EACTS 2025 (`ehaf194.pdf`)** — folio = página 1-based **+ 4634** (PDF 41 → 4675).
  - **ACC/AHA 2020 (Otto)** — folio = índice **0-based** del PDF **+ 72** (idx 55 → e127).
- **TC-223 es el único rojo documentado** de la suite: falla por la fecha. Cualquier otro rojo es
  una regresión, no «la línea base».
- **La ESC/EACTS 2025 en español omite palabras.** La traducción de la SEC se comió «appendage» en
  la nota ^b de la Tabla 8 y eso dio vuelta un hallazgo entero: el reporte era falso y el panel
  tenía razón. **Citar siempre de la inglesa (`ehaf194.pdf`).** Una traducción no cierra un
  hallazgo de wording.
- **Buscar literal en un PDF da falsos negativos por el guión de fin de línea** («contrain-
  dication»): des-hifenar antes de comparar. Y las tablas de Baumgartner 2009 y Wilkins 1988 son
  **imágenes** dentro del PDF — hay que renderizar la página, el texto extraído no trae los valores.

---

## Flujo de trabajo

- **Un commit por etapa**, con el mensaje describiendo qué cambió y qué se verificó.
- Si se agota el contexto: commit en una rama **`wip/`** y el estado en
  `~/Desktop/APLICACIONES/CEIBO_SESSION.md`. No dejar trabajo sin commitear.
- **`git push`:** si el clasificador de permisos del entorno lo bloquea —pasa seguido, y no es un
  problema de git ni del remoto—, **avisar y que lo corra Maicol**. El commit queda en `main`
  local y basta pushear después: **no** hay que rehacer nada ni reescribir historia.
  En esta red **el puerto 22 de GitHub está bloqueado**; HTTPS y `ssh.github.com:443` sí responden.

### Punto de retorno de lo que está publicado

**La rama que publica GitHub Pages es `main`**, con la raíz del repositorio como origen y
`ecosmart.ceibomed.com` como dominio — verificado con `gh api repos/Maicol85/ecosmart/pages`
(`source.branch: main`, `path: /`, certificado aprobado). Lo que se pushea a `main` **es** lo que
sale publicado.

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 28: `570613a`**, el cierre del **lote 27**
—sello `v20261207-0740`, md5 `72baf43e`, **203.562** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`570613a`** y `git rev-list --count origin/main..main` da los commits de este lote, todos **sin
pushear** — o sea que **el lote 27 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 570613a..main && git commit -m "Revertir el lote 28: volver al arbol de 570613a" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 570613a -- index.html version.json && git commit -m "Volver index.html y version.json a 570613a" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS CUATRO TABLAS PEGADAS Y EL SEGUNDO ORIGEN DEL COLAPSO.**
Volver a `570613a` deja otra vez `Distancia → VCI` mostrando las **ocho filas de la tricúspide**
—porque `tri.vciDiam` es un alias de `vci_diam` y medir la cava prendía `_dopHayValores()`—, la
**tabla de Aorta** pegada debajo de Área, de Volumen AI y de Simpson, la fila **«VCI»** debajo de
la Velocidad pulmonar, los dos botones de **colapso de la VCI** saliendo con las cuatro
herramientas del grupo Doppler, las cuatro filas de **Área** sin aparecer hasta medir, sin número
que tocar y sin ✕, los grupos de una sola fila **sin armarse** al elegirlos, el **tacho 🗑** en la
fila del volumen de la AI, la oración de las dos aurículas saliendo también en las dos fases del
**VD**, la **AD** elegible en una A2C **sin ningún aviso** (L27-h otra vez abierto), el «Medir» de
la **velocidad de aliasing** que armaba la herramienta Velocidad, y la tabla del **Simpson** sin
decir que sobrevive al cierre del visor.
**Las nueve TAREAS con código son independientes**: si hay que revertir una sola, es un
`git revert` de su commit — TAREA 2 `321164d`, TAREA 3 `2ba0c3d`, TAREA 4 `1517c5e`, TAREA 5
`04c1663`, TAREA 6 `3c21412`, TAREA 7 `7a9e8a0` (sólo cobertura), TAREAS 9 y 12 `f18835b`,
TAREA 11 `17adfed`, TAREA 10 `b792f37` y el **ajuste del médico** sobre la TAREA 4 —la fila vacía
que no se repite y el aviso que la sigue— `5c32ab2`, que trae además las adaptaciones de los diez
casos que la primera pasada de la suite destapó.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 27 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 27: `7d560ae`**, el cierre del **lote 26**
—sello `v20261207-0010`, md5 `9696d4b9`, **203.431** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`7d560ae`** y `git rev-list --count origin/main..main` da los commits de este lote, todos **sin
pushear** — o sea que **el lote 26 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 7d560ae..main && git commit -m "Revertir el lote 27: volver al arbol de 7d560ae" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 7d560ae -- index.html version.json && git commit -m "Volver index.html y version.json a 7d560ae" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA PmAD CALCULADA CON UNA VCI QUE NO SE VE.** Volver a
`7d560ae` deja otra vez el visor midiendo **22 mm** y publicando **«PmAD 8»** y **«PSAP 57»** —la
presión de los **10 mm del informe**, que en esa pantalla no se ven— cuando la regla con 22 mm y
«<50 %» da **15** y la PSAP **64**: **siete mmHg de diferencia sobre el mismo paciente**, con las
dos filas **mudas** y sin ninguna señal de que el número no sale de la imagen. Y devuelve el pie de
la herramienta Área diciendo «Las dos aurículas se miden en la misma imagen, en A4C» en la columna
de una vista **A2C**, donde la aurícula derecha no se ve.
**Las dos tareas con código son independientes**: si hay que revertir una sola, es un `git revert`
de su commit — la TAREA 1 es `5387307` y la TAREA 2 es `02938d6`.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 26 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 26: `dbc05d3`**, el cierre del **lote 25**
—sello `v20261206-1107`, md5 `bab67263`, **203.006** líneas—. **Es lo último que hay en `main`, y
a la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`dbc05d3`** y `git rev-list --count origin/main..main` da los commits de este lote, todos **sin
pushear** — o sea que **el lote 25 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit dbc05d3..main && git commit -m "Revertir el lote 26: volver al arbol de dbc05d3" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout dbc05d3 -- index.html version.json && git commit -m "Volver index.html y version.json a dbc05d3" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL CÍRCULO QUE NO PUEDE CARGAR Y EL SELECTOR DECORATIVO.**
Volver a `dbc05d3` deja otra vez la fila **«Área de AI»** mostrando su valor con un círculo que al
tocarlo **no carga nada** —medido: `_medCircValDe` devuelve `null`, el estado es `caso:'vacio'` y
sale el cartel «El informe no tiene Área de AI»— con el texto de ayuda afirmando lo contrario; la
tabla del volumen de la AI, la del Simpson y la del biplano **abajo de cada columna con cualquier
herramienta** elegida; esa misma fila del área **repetida en las dos columnas** con el mismo
número; el selector **«Colapso VCI»** del visor **decorativo** —cambiarlo no movía la PmAD, ni el
gradiente, ni la PSAP, ni la palabra «provisoria»—; la fila del **Simpson** sin decir qué hay
cargado en la app; y **el modo M bloqueado entero**, con el cartel diciendo que es «un trazo
Doppler» —que es falso— y sin forma de medir el **TAPSE**.
**Las seis tareas son independientes**: si hay que revertir una sola, es un `git revert` de su
commit — cada tarea tiene el suyo.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 25 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 25: `6e23abc`**, el cierre del **lote 24**
—sello `v20261205-2328`, md5 `d751bfc1`, **202.579** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`6e23abc`** y `git rev-list --count origin/main..main` da **OCHO**, que son los commits de este
lote, todos **sin pushear** — o sea que **el lote 24 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 6e23abc..main && git commit -m "Revertir el lote 25: volver al arbol de 6e23abc" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 6e23abc -- index.html version.json && git commit -m "Volver index.html y version.json a 6e23abc" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL CÍRCULO QUE QUEDA ROJO SOBRE UN NÚMERO YA CARGADO Y UNA
PRESIÓN INVENTADA EN EL INFORME.** Volver a `6e23abc` deja otra vez el **TAP** mostrando 160 y
escribiendo **159,6** —con el círculo rojo sobre una medición que sí está cargada, y lo mismo en
las otras **siete** filas de cero decimales—; el selector de **PVC 5/10/15**, cuyos valores **no
existen en ninguna tabla de esta aplicación** —la app asigna 3/8/15— y que publicaba una PSAP de
**50,2 mmHg** donde la VCI real del mismo estudio da **43**, o sea **siete mmHg de diferencia sobre
el mismo paciente**; las dos tablas de resultado **al nivel del modal** con la fila de una vista
saliendo en la columna de la otra; la herramienta **Área** con sus cuatro filas vacías prometiendo
un valor que nadie midió; el volumen de la AI **sin forma de borrar una ventana**; y el descargo
que dice que la PVC del visor y la del informe **pueden no coincidir** cuando salen del mismo
dueño.
**Las cinco tareas son independientes**: si hay que revertir una sola, es un `git revert` de su
commit — cada tarea tiene el suyo.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 24 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 24: `8dc59fc`**, el cierre del **lote 23**
—sello `v20261202-0836`, md5 `77180be4`, **202.300** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`8dc59fc`** y `git rev-list --count origin/main..main` daba **CERO** al abrir, o sea que **el lote
23 ya está publicado**. Los commits del lote 24 quedan en `main` local **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 8dc59fc..main && git commit -m "Revertir el lote 24: volver al arbol de 8dc59fc" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 8dc59fc -- index.html version.json && git commit -m "Volver index.html y version.json a 8dc59fc" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL DEFECTO QUE LE ABRÍA EL VISOR AL MÉDICO EN VEZ DE
PREGUNTARLE SI ELIMINAR.** Volver a `8dc59fc` deja otra vez la ✕ roja de la biblioteca **tapada por
la barra del selector de calidad** —medido: alcanzable **0 de 8** a 130 px de celda, con el clic
abriendo el visor y el cartel de borrar sin salir—, los **dos** botones «Visor abierto» a la vez
**sin ninguna forma visible de cerrar el visor de verdad**, el cine de un cuadro **sin un solo
aviso**, y el volumen biplano de la aurícula tomando el eje **más largo**, que es lo que la Tabla 11
de Lang 2015 **no** pide.
**Las cuatro tareas son independientes**: si hay que revertir una sola, es un `git revert` de su
commit —cada tarea tiene el suyo—.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 23 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 23: `8913fe4`**, el cierre del **lote 22**
—sello `v20261202-0341`, md5 `ff78b6dd`, **201.621** líneas—. **Es lo último que hay en `main`
publicado, y a la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main`
da **`8913fe4`** y `git rev-list --count origin/main..main` daba **CERO**, o sea que **el lote 22 ya
está publicado** y el párrafo de más abajo —que declara `d71119c` y seis commits sin pushear— es el
registro de lo que ese lote midió en su momento y ya no es el estado de hoy.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 8913fe4..main && git commit -m "Revertir el lote 23: volver al arbol de 8913fe4" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 8913fe4 -- index.html version.json && git commit -m "Volver index.html y version.json a 8913fe4" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA TARJETA CON CINCO NÚMEROS EN UNA FILA Y DEJA AL MÉDICO SIN
FORMA DE SABER POR QUÉ NO LLEGA NADA.** Volver a `8913fe4` deja otra vez la confusión que le costó
**una hora** en el hospital —la dirección del ecógrafo y la de la computadora mezcladas en la misma
fila de chips, sin decir cuál va en cuál menú—, el síntoma «no llega nada» **sin ningún panel que
diga cuál de los seis pasos falta**, y los cuatro «?» que explican el ping, el código, la
cuarentena y la puerta de enlace. **Las tres piezas son independientes**: si hay que revertir una
sola, es un `git revert` de su commit.
⚠️ **Y NO SE PIERDE NADA DE LO QUE EL PUENTE MANDA**: lo de este lote es **aditivo**, así que la
EcoSmart de `8913fe4` sigue funcionando contra un puente 1.5.1 exactamente como hoy —lo que pierde
es lo que ganó—.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 22 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 22: `d71119c`**, el cierre del **lote 21**
—sello `v20261202-0021`, md5 `7653aa17`, **200.958** líneas—. **Es lo último que hay en `main`
publicado, y a la vez `origin/main`**: verificado, `git rev-parse origin/main` da **`d71119c`** y
`git rev-list --count origin/main..main` da **SEIS**, que son los seis commits de este lote, todos
**sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit d71119c..main && git commit -m "Revertir el lote 22: volver al arbol de d71119c" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout d71119c -- index.html version.json && git commit -m "Volver index.html y version.json a d71119c" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA TABLA DUPLICADA Y DEJA TREINTA FILAS SIN CÍRCULO.** Volver a
`d71119c` deja otra vez el espejo del lote 19 clonando el panel entero en cada columna —con dos
vistas, la tabla dos veces y el valor del biplano **cuatro**—, las filas del Simpson y las dos
monoplanares de la AI **sin forma de llegar al informe**, `fevi_met` **sin** la opción monoplana —o
sea una FEVI de una sola ventana rotulada «Simpson biplano» en el informe firmado—, las **treinta**
filas de clase B sin par, las cuatro áreas sin círculo, el **VTI mitral en una sola fila** mandando
el número al campo equivocado la mitad de las veces, la barra de reproducir sobre una imagen de un
cuadro y la ✕ de arriba sacando del PDF **en silencio**.
**Las cinco tareas son independientes**: si hay que revertir una sola, es un `git revert` de su
commit —cada tarea tiene el suyo—.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 19 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 19: `b8a8e06`**, el cierre del **lote 17**
—sello `v20261129-1248`, md5 `2224da23`, **199.814** líneas—. **Es lo último que hay
en `main` publicado, y a la vez `origin/main`**: verificado, `git rev-parse origin/main` da
**`b8a8e06`** y `git rev-list --count origin/main..main` da **CINCO**, que son el commit del lote 18
—`f25d816`, sólo documentos— más los cuatro de este lote, todos **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit b8a8e06..main && git commit -m "Revertir el lote 19: volver al arbol de b8a8e06" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout b8a8e06 -- index.html version.json && git commit -m "Volver index.html y version.json a b8a8e06" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS CUATRO DEFECTOS QUE EL MÉDICO REPORTÓ.** Volver a `b8a8e06`
deja otra vez el resultado del Simpson y del volumen de la AI visible en **una sola** de las dos
columnas —y en ninguna con la columna escondida—, las rayas de los discos **sobresaliendo** del
contorno trazado, el círculo del biplano **quedándose rojo** con el valor ya cargado (y su segundo
toque borrándolo del informe), y el texto de «Severidad IAo (orientativo)» **cortado al 35 %**.
**Las cuatro tareas son independientes**: si hay que revertir una sola, es un `git revert` de su
commit —el código de las cuatro está en `b4f5ffb`, así que una reversión parcial es un `git checkout`
de la pieza, no de la tanda.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 17 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 17: `c7a87a2`**, el cierre del **lote 16**
—sello `v20261129-0237`, md5 `89069c17`, 199.078 líneas—. **Es lo último que hay en `main`, y a la
vez `origin/main`**: verificado, `git rev-parse origin/main` da **`c7a87a2`** y
`git rev-list --count origin/main..main` da **SEIS**, que son exactamente los seis commits de este
lote, todos **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit c7a87a2..main && git commit -m "Revertir el lote 17: volver al arbol de c7a87a2" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout c7a87a2 -- index.html version.json && git commit -m "Volver index.html y version.json a c7a87a2" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS DOS DEFECTOS DEL SIMPSON.** Volver a `c7a87a2` deja otra
vez el contorno de una ventana dibujándose sobre la imagen de la otra, y el gesto de volver a
mirar una ventana ya hecha pisando su sístole ya medida —FEVI 51,3 → 55,6— con la otra ventana
parcial para siempre. **Las cuatro tareas son independientes**: si hay que revertir una sola, es
un `git revert` de su commit.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 16 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 16: `259dac1`**, el cierre del **lote 15**
—sello `v20261129-0017`, md5 `3eb7d8e6`, 198.727 líneas—. **Es lo último que hay en `main`, y a la
vez `origin/main`**: verificado al abrir, `git rev-parse origin/main` da **`259dac1`** y
`git rev-list --count origin/main..main` daba **CERO**, o sea que el lote 15 **ya está
publicado** y el párrafo de más abajo, que declara `0bdd9d8` y los commits del lote 15 sin
pushear, es el registro de lo que ese lote midió en su momento y ya no es el estado de hoy.
Los commits del lote 16 quedan en `main` local **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 259dac1..main && git commit -m "Revertir el lote 16: volver al arbol de 259dac1" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 259dac1 -- index.html version.json && git commit -m "Volver index.html y version.json a 259dac1" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS TRES DEFECTOS QUE EL MÉDICO REPORTÓ.** Volver a `259dac1`
deja otra vez el cartel «Esta imagen no trae la escala de velocidad» saliendo sobre un Doppler ya
calibrado —con la herramienta armándose en la otra imagen—, las marcas de medición dibujadas sobre
el cuadro equivocado mientras el video corre, y el contorno de la diástole del VD encima de la
sístole. **Las tres tareas son independientes**: si hay que revertir una sola, es un `git revert`
de su commit.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 15 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 15: `0bdd9d8`**, el cierre del **lote 14**
—sello `v20261128-1550`, md5 `c4b55dec`, 197.653 líneas—. **Es lo último que hay en `main`**, y
los commits del lote 15 quedan en `main` local **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 0bdd9d8..main && git commit -m "Revertir el lote 15: volver al arbol de 0bdd9d8" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 0bdd9d8 -- index.html version.json && git commit -m "Volver index.html y version.json a 0bdd9d8" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS CUATRO DEFECTOS QUE EL MÉDICO REPORTÓ.** Volver a
`0bdd9d8` deja otra vez la Fallot reparada despertándose con la velocidad pulmonar del Doppler, el
rótulo «Conclusión» pisado por su texto, el cuadradito de pantalla completa sin su círculo ni su
color, y —el más grave— el cuadro «Escala de la imagen» abriéndose **invisible** en pantalla
completa, o sea sin forma de terminar de calibrar. **Las cuatro tareas son independientes**: si
hay que revertir una sola, es un `git revert` de su commit.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 14 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 14: `9dc1c9b`**, el cierre del **lote BIB-1**
—sello `v20261128-1227`, md5 `72f3013e`, 197.182 líneas—. **Es lo último que hay en `main`, y a la
vez `origin/main`**: verificado, `git rev-parse origin/main` da **`9dc1c9b`** y
`git rev-list --count origin/main..main` da **SEIS**, que son exactamente los seis commits de
este lote —uno por tarea, el de cierre y el que corrige este número, que entra en su propia
cuenta—, todos **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 9dc1c9b..main && git commit -m "Revertir el lote 14: volver al arbol de 9dc1c9b" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 9dc1c9b -- index.html version.json && git commit -m "Volver index.html y version.json a 9dc1c9b" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS OCHO DEFECTOS QUE EL MÉDICO REPORTÓ.** Volver a `9dc1c9b`
deja otra vez el Strain VI pidiendo elegir un cineloop que ya está abierto, la lista mezclando
cuadros sueltos y tablas guardadas, los tres botones de ventana encendidos sin elegir ninguno, el
contorno de la diástole dibujado sobre el cuadro de la sístole, «Empezar de nuevo» llevándose el
bull's eye, el aviso de calibración ocupando la columna, los dos «Guardar en biblioteca» y el ⓘ del
cajón 2D contradiciendo a su propio botón. **Las cuatro tareas son independientes**: si hay que
revertir una sola, es un `git revert` de su commit.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote BIB-1 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE BIB-1: `0c59a41`**, el cierre del **lote
post-PR13** —sello `v20261128-0316`, md5 `c1c7de77`, 197.138 líneas—. **Es lo último que hay en
`main`, y a la vez `origin/main`**: verificado, `git rev-parse origin/main` da **`0c59a41`** y
`git rev-list --count origin/main..main` daba **CERO** al abrir esta tanda, o sea que el lote
post-PR13 **ya está publicado** y el párrafo de más abajo, que declara `d3e08ed` y nueve commits
sin pushear, es el registro de lo que ese lote midió en su momento y ya no es el estado de hoy.
Los commits del lote BIB-1 quedan en `main` local **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 0c59a41..main && git commit -m "Revertir el lote BIB-1: volver al arbol de 0c59a41" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 0c59a41 -- index.html version.json && git commit -m "Volver index.html y version.json a 0c59a41" && git push origin main
```

⚠️ **PERO OJO CON ESTE REVERT EN PARTICULAR: devuelve el defecto que el lote vino a cerrar.**
Volver a `0c59a41` deja otra vez cada miniatura de la biblioteca abriendo **otro archivo**, con la
✕ pidiendo borrar el equivocado. Si hay que revertir, es mejor revertir **lo de arriba** y dejar
`36a23c4` —el commit de la causa raíz, 8 líneas— en pie.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote post-PR13 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE POST-PR13: `d3e08ed`**, el cierre de la tanda
**PR13** —sello `v20261125-0728`, md5 `a1b7f9a3`, 196.460 líneas—. **Es lo último que hay en
`main` antes de este lote**; los **nueve** commits del lote quedan en `main` local **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit d3e08ed..main && git commit -m "Revertir el lote post-PR13: volver al arbol de d3e08ed" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout d3e08ed -- index.html version.json && git commit -m "Volver index.html y version.json a d3e08ed" && git push origin main
```

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que PR13 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR PR13: `e4ee124`**, el cierre de la tanda **PR12** —sello
`v20261125-0132`, md5 `b556f081`, 196.334 líneas—. **Es lo último que Maicol pusheó, y PR12 YA
ESTÁ PUBLICADO**: verificado, `git rev-parse origin/main` da **`e4ee124`** y
`git rev-list --count origin/main..main` daba **CERO** al abrir esta tanda.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit e4ee124..main && git commit -m "Revertir PR13: volver al arbol de e4ee124" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout e4ee124 -- index.html version.json && git commit -m "Volver index.html y version.json a e4ee124" && git push origin main
```

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección de la tanda se
pongan al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que PR12 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR PR12: `2830208`**, el cierre de la tanda **PR9** —sello
`v20261124-2316`, md5 `a5ce3ab2`, 196.277 líneas—. **Es lo último que Maicol pusheó, y esta vez
PR9 YA ESTÁ PUBLICADO**: verificado, `git rev-parse origin/main` da **`2830208`** y
`git rev-list --count origin/main..main` daba **CERO** al abrir esta tanda. O sea que el párrafo de
PR9 de más abajo, que declara `1932582` como punto de retorno y cuatro commits sin pushear, **es el
registro de lo que esa tanda midió en su momento y ya no es el estado de hoy.**
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 2830208..main && git commit -m "Revertir PR12: volver al arbol de 2830208" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 2830208 -- index.html version.json && git commit -m "Volver index.html y version.json a 2830208" && git push origin main
```

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección de la tanda se
pongan al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que PR9 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR PR9: `1932582`**, el cierre de la tanda **PR8** —sello
`v20261124-1923`, md5 `0dc4d160`, 196.000 líneas—. **Es lo último que Maicol pusheó**, verificado:
`git rev-parse origin/main` da **`1932582`** y `git rev-list --count origin/main..main` da
**CUATRO**, que son exactamente los cuatro commits de PR9. Para volver atrás SIN reescribir
historia:

```bash
git revert --no-commit 1932582..main && git commit -m "Revertir PR9: volver al arbol de 1932582" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 1932582 -- index.html version.json && git commit -m "Volver index.html y version.json a 1932582" && git push origin main
```

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección de la tanda se
pongan al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que PR8 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO AL CERRAR PR8: `d6f8326`**, el cierre de la tanda **PR7** —sello
`v20261123-2232`, md5 `d6e31de8`, 195.032 líneas—. **Y ESTO CORRIGE LO QUE ESTE ARCHIVO DECÍA**:
el renglón de PR8 llegó a escribirse con `8618cd9` copiando lo que declaraban PR6 y PR7, y está
medido que hoy es falso. `git rev-parse origin/main` da **`d6f8326`** y
`git rev-list --count origin/main..main` da **CUATRO**, que son exactamente los cuatro commits de
PR8: o sea que **PR6 y PR7 SÍ se pushearon** —entre tandas— y lo único que queda sin pushear es
esta tanda. Los párrafos de PR6 y de PR7 siguen diciendo «es lo último que Maicol pusheó:
8618cd9»; se conservan abajo **como registro de lo que esas tandas midieron en su momento**, no
como el estado de hoy.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, que sólo se mueve al hacer `fetch` o `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit d6f8326..main && git commit -m "Revertir PR8: volver al arbol de d6f8326" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout d6f8326 -- index.html version.json && git commit -m "Volver index.html y version.json a d6f8326" && git push origin main
```

**El punto de retorno que PR6 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO AL CERRAR PR6: `8618cd9`**, el cierre de la tanda **PR5** —sello
`v20261123-0743`, md5 `3ebd3272`, 193.873 líneas—. **Es lo último que Maicol pusheó**, así que es
lo que la página sirve hoy; PR6 queda en `main` local sin pushear. Para volver atrás SIN reescribir
historia:

```bash
git revert --no-commit 8618cd9..main && git commit -m "Revertir PR6: volver al arbol de 8618cd9" && git push origin main
```

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección de la tanda se
pongan al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno de la tanda ANTERIOR, que queda como registro:** `c047112`, el cierre de
**P12** —sello `v20261122-1436`, md5 `ae874798`, 192.438 líneas—. Era lo que la página servía antes
de publicar **P13 + P13-B** (sello `v20261122-2251`, md5 `8524699a`), y son **once** commits de
diferencia. ⚠️ **Ese commit ya NO es el punto de retorno vigente**: lo es `8618cd9`, arriba.

**Para volver atrás SIN reescribir historia** —que es la única forma permitida acá: nada de
`push --force`, nada de `reset`, porque lo publicado ya lo bajó un navegador—:

```bash
git revert --no-commit c047112..main && git commit -m "Revertir P13 + P13-B: volver al arbol de c047112" && git push origin main
```

**Verificado antes de publicar, en un worktree aparte y sin tocar `main`**: ese revert deja el
árbol **idéntico byte por byte** a `c047112` —`index.html` con md5 `ae874798` y **cero** archivos
distintos del árbol base—, y deja los once commits en la historia con un duodécimo que los deshace.

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout c047112 -- index.html version.json && git commit -m "Volver index.html y version.json a c047112" && git push origin main
```

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección de la tanda se
pongan al día. No es un defecto de la app: es el caso haciendo lo suyo.

---

## SEGURIDAD

- **No force push.** Nunca reescribir historia publicada.
- **No inventar citas.** Lo que no se leyó en texto completo no se cita.
- **No tocar contenido clínico sin reportar**: umbrales, cortes, rótulos de grado y frases del
  informe son decisión de Maicol. Se reporta y se espera.
- **No migrar estudios guardados.** Un cambio de rótulo o de criterio no sale a reescribir lo que
  ya está en disco; se documenta qué muestra cada camino con lo viejo.
- **Excel y reimportación solo con orden expresa.** Tocar el exportador o el importador rompe el
  round-trip y la ruptura no se ve hasta que alguien reimporta.
- Lo demás (XSS, Semgrep, claves) está en `~/Desktop/APLICACIONES/CLAUDE.md`.

---

## Estado vigente

> **La bitácora de las tandas anteriores vive en `docs/HISTORIAL_CLAUDE.md`** (72 secciones,
> de «La HTP y el HF-PEFF — «E»» hacia atrás). Acá queda **la última tanda cerrada**, que es la
> que trae la línea base, el estado del remoto y los commits sin pushear — lo que la próxima
> sesión necesita para medir. Lo de más atrás se busca con `grep -n` por título de encabezado
> en ese archivo y se lee con `sed -n 'a,bp'`: son ~1,0 MB y leerlo entero desborda la ventana,
> igual que `docs/historial/`.
>
> ⚠️ **NINGUNA REGLA SE MOVIÓ.** Lo que salió son las **secciones de tanda** de «Estado
> vigente» —el relato de qué se hizo, qué se midió y qué trampa se pagó en cada una—; las ocho
> secciones de REGLAS (la regla de oro con su tabla de mapas, «Qué es EcoSmart», el panel de
> Evidencia, el protocolo de verificación, las trampas conocidas, el flujo de trabajo,
> SEGURIDAD y la tabla de Procedencia) siguen enteras y en su lugar, verificado byte por byte.
<!-- L1:INDICE -->

> ⚠️ **AL 2026-11-15 ESTE ARCHIVO PESA 391 KB —unos 107k tokens— Y «Estado vigente» TIENE
> DIECISÉIS TANDAS, NO TRES.** Medido con `wc -c` al cerrar MEDIR-4a. **MEDIR-4a TAMPOCO HIZO LA
> MUDANZA, y se declara en vez de dejarlo pasar en silencio**: su orden no la pedía, el presupuesto
> se fue en los cuatro bloques y su verificación de cierre, y un `sed` mal apuntado sobre este
> archivo cuesta más que el tamaño. Es la **decimocuarta** tanda seguida que la posterga. Lo que
> hay que mudar hoy a `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` es todo lo anterior a **MEDIR-3**,
> o sea de **ECO-CONECTOR-5 hacia atrás**.
>
> ⚠️ **AL 2026-11-13 ESTE ARCHIVO PESABA 347 KB —unos 95k tokens— Y «Estado vigente» TENÍA TRECE
> TANDAS, NO TRES.** Medido con `wc -c` al cerrar ECO-CONECTOR-5. La regla de la LIMPIEZA-1 dice
> que acá quedan **las tres últimas**; de ECO-CONECTOR-1 hacia atrás —PANT-37, PANT-36, PANT-34,
> PANT-33, PANT-32, PANT-31, PANT-30, PANT-29, PANT-28, PANT-26, PANT-27 y las dos de auditoría—
> tendrían que estar en `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md`. **Cada tanda desde la LIMPIEZA-1
> agregó la suya sin archivar ninguna**, y por eso el archivo pasó de 146 KB a 347. **La próxima
> tanda tiene que hacer la mudanza antes de escribir su sección**: es media hora de `sed` y deja el
> archivo en el tamaño que esta regla promete.
>
> ⚠️ **Y la tanda LIMPIEZA-1 (2026-11-08) movio una segunda camada.** Acá quedan las **tres
> ultimas** tandas —PANT-22, PANT-21 y PANT-20—; de **PANT-19 hacia atras**, y el bloque
> que seguia a «Procedencia» (de la tanda TGA a VAL-PPT), estan en
> `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md`, textuales y en su orden. Se buscan con
> `grep -nE "^### "` y se leen por rango con `sed -n`. **Ninguna regla se movio**, otra vez:
> lo verificado esta en `docs/INVENTARIO_LIMPIEZA_L1.md`.

**El lote 28 (2026-12-08) — las tablas del visor, parejas entre herramientas.** La orden traía
DOCE tareas y se cerraron **ONCE**: una de **investigación sin tocar nada** (el THP), nueve con
código y una de verificación. **DIEZ commits de código**, uno por TAREA más el del ajuste del
médico. Sello **`v20261208-2020`**, md5 **`be25877c`**, **203.907** líneas. Línea base
**`570613a`**, el cierre del lote 27 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

⚠️ **LA TAREA 8 —el volumen de la AI en dos filas— QUEDA PARA UN LOTE APARTE, por decisión del
médico del 08/12**: la orden ya la marcaba como la riesgosa y pedía avisar antes de tocarla. Lo
que pide, por qué es la riesgosa —`medAivVentana` es dueño de cuatro cosas a la vez, los tres
círculos resuelven al mismo `ai_vol`, `_aivUbicar` recorre todas las vistas y ocho casos maduros
aprietan sus botones— y el plan que quedó como punto de partida están en **L28-j**. **Nada de
este lote la deja a medias**: no se tocó ni una línea de ese módulo salvo el glifo de su ✕
(TAREA 6).

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad y
cero bandas. **LOS NUEVE PATRONES EN CERO** sobre las 378 líneas agregadas —`innerHTML`, `eval(`,
`new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>`—, así que
**cero campos guardados nuevos** y las **457** columnas quietas **por construcción**; **cero ids
nuevos**, así que ninguno de los 35 barridos destructivos aplica; **Semgrep 126 WARNING / 0
ERROR**, la línea base exacta; **sin huérfanos nuevos**; **17 de 17** bloques de JS inline
parsean. El único corte que se consulta es la banda de `_labRango` para las cuatro áreas, que se
**lee** y no se escribe.

**TAREA 1 · LA INVESTIGACIÓN DEL THP — NO SE TOCÓ NADA, y la respuesta completa está en L28-a.**
El THP del visor, en sus tres filas (`ao.pht`, `mit.pht`, `tri.thpVt`), es **la distancia
horizontal en milisegundos entre los dos puntos que el médico marca**, y nada más: las tres están
cableadas a la herramienta genérica **Tiempo**, cuyo manejador `_medTiempoClic` devuelve
`_dcmImgMsEntre` sobre el **eje X solamente**. **No es ninguna de las dos cosas que la orden
pregunta**: no es el tiempo de desaceleración ni el tiempo hasta Vmax/√2 — es el intervalo que el
médico encierra. **Medido sobre el archivo entero: CERO apariciones de la raíz de dos ligadas al
THP.** Lo consumen `_avmPorPHT` (el dueño único del 220/THP), `calcTHP`, el score de estenosis
mitral por `avm_thp_val`, `_dopSevPHT` (la severidad de IAo del visor), `calcIA_ESC`,
`ET_THP_SIGNIF` (190 ms, tricúspide) y tres votos protésicos. Con Vmax 4 m/s el gradiente es 64
mmHg y la velocidad de media presión **2,8284 m/s** = 4/√2; si la caída es lineal,
**DT = 3,4142 × THP**, y el error **va en direcciones contrarias según la válvula**: en la mitral
el área de Hatle se achica ×3,41 (sobreestima), en la aórtica un THP de 150 ms —severa— medido
como DT de 512 ms publica **«Leve»**, y en la tricúspide un THP de 100 ms que no alcanza el corte
de 190 ms medido como DT da 341 ms y **lo cumple**. **Arreglarlo es decisión del médico**: mueve
el número con el que se gradúan cuatro válvulas y tres prótesis.

**TAREA 2 · CADA TABLA VIVE SOLO EN SU BOTÓN, Y LA HIPÓTESIS DE LA ORDEN ERA EXACTA.** Los cuatro
defectos reproducidos antes de tocar nada (`scripts/_probe_l28_t2_cuerpo.js`, Chrome del sistema a
1190 px, con los botones apretados de verdad) y **una sola causa**: `_dopVisible` y `_d2Visible`
tenían un respaldo **por VALORES** puesto en P13 (1g), así que la visibilidad dependía de que algún
**campo** tuviera un número y no del botón activo. Y `tri.vciDiam` es un **alias** de `vci_diam`,
así que medir el diámetro de la cava con Distancia ponía `_dopHayValores()` en verdadero y abría la
tabla de la tricúspide entera. Hoy la pregunta es **una y es la del botón**. **ESCONDER NO ES
LIMPIAR**: al volver, la tabla reaparece con sus datos. **LÁPIDA de P13 (1g)**, declarada en las
dos funciones. Consecuencia declarada en **L28-b**: la fila «Guardar en biblioteca» / «Limpiar»
vive dentro de un cajón y con Área, Volumen AI, Simpson o Deformación ya no se ve.

**TAREA 3 · EL COLAPSO DE LA VCI, EN LA TABLA DE LA VCI.** Salía con las **cuatro** herramientas
del grupo Doppler, porque el cajón se dibuja por grupo y no por herramienta. Hoy se pinta sólo en
`Distancia → VCI`, al lado del diámetro, con **tres dueños**: el valor (`_dopVciCol*`, el campo
`vci_col`), el marcado (`_dopVciColHTML`) y el gesto (`_dopVciColClic`). `data-dop-vcicol` **salió**
de la lista del oyente del cajón Doppler, con su lápida. La tabla de la tricúspide conserva el
resultado y una **nota** de qué colapso se usó y dónde se elige.

**TAREA 4 · LA FILA ÚNICA TAMBIÉN EN ÁREA.** `f[3]` pasa a `'area.<m>'` —de ahí el número que se
toca y la ✕— con `f[4]` en falso y **`f[11]` nuevo**: «esta fila no se puede cebar desde la app»,
sin el cual una fila vacía caería en `solo-app`, que es **verde** y cuyo toque **borra** el campo
del informe. La fila **aparece al tocar su botón**, y eso **no repone la tabla vacía del lote 25**:
ese lote quitaba las cuatro con un guion; hoy entra **una**, la elegida. La escritura a mano copia
el camino de `d2Corregir` con la banda de `_labRango`, `pts` va como lista **vacía** —con `null` el
pintor tiraría un `TypeError`— y la ✕ **pregunta**, como la del volumen de la AI. **Y nada escribe
el informe**: el único camino sigue siendo el círculo. De paso, **L28-c**: en
`_d2CorregirAplicar` el `toast` del valor fuera de banda leía una `b` que no existía en su ámbito
—un `ReferenceError` en vez de un mensaje—, corregido con una línea.

**TAREA 5 · AUTO-ARMADO.** `_d2UnicaFilaDe(m)` sale de `_D2_FILAS_DE`, el dueño de las filas, y no
de una lista a mano: hoy `vci` y `ai`. Se escribe `E.destino` directo y **no** se llama a
`d2Armar`, que abriría la guía de calibración en medio de un gesto de selección. La herramienta
**Área gana su «Midiendo para…»**.

**TAREA 6 · UNA SOLA ✕.** El tacho 🗑 del volumen de la AI pasa a ✕ con la misma clase y el mismo
cuerpo de letra que las otras dos tablas, **y conserva su pregunta**. Barrido hecho: era el único
distinto; los demás 🗑️ son botones **rotulados de otra acción** y están enumerados en **L28-d**.

**TAREA 7 · EL FAC DEL VD ya cumplía lo pedido y no cambió una línea** (**L28-g**): lo que entró es
la cobertura. **TAREA 9**: la oración de las dos aurículas sale sólo con Área AI y Área AD —no en
las dos fases del VD— y la exclusión de la A2C del lote 27 se conserva y se suma. **TAREA 12**
(cierra **L27-h**): elegir la AD en una vista declarada A2C **avisa**, con un toast en el momento y
un recuadro en el pie; sale sólo con la AD, porque la AI sí se ve ahí. **TAREA 11**: la velocidad
de aliasing deja de ofrecer «Medir» y **sale de `_DOP_HERR`**, quedando como el Radio de PISA y la
Vena contracta. **TAREA 10**: la tabla del Simpson dice que queda al cerrar el visor y que
«Limpiar» la borra; **el mecanismo no se tocó**, y las dos respuestas que la orden pide están en
**L28-e**.

**COBERTURA: NUEVE casos nuevos, TC-1151 a TC-1159**, uno por TAREA, **todos con el GESTO REAL** —
los botones de herramienta y de estructura apretados de verdad, los dos clics de una distancia, los
contornos trazados, el clic sobre el guion que abre el cuadro propio y la ✕ con su pregunta— cada
uno con su denominador declarado y **al menos un control negativo**. **CUATRO casos maduros
adaptados y NINGUNO aflojado**: TC-250, TC-1140, TC-1145 y TC-1148, los tres denominadores
**más fuertes** porque ahora exigen además que el selector **no** esté en el cajón Doppler; y
TC-1140 necesitó además el gesto de abrir el grupo Doppler, que es un hallazgo de la TAREA 2.
**A/B contra `570613a` con el archivo de casos FINAL: los NUEVE caen, por condición y CERO por
excepción** —dos caían por excepción en su primera versión y se guardaron, porque una excepción no
dice QUÉ falló—. TC-1156 cae **sólo** por su control negativo, y se declara: la TAREA 7 no cambió
código.

**33/33 MUTACIONES DIRIGIDAS MUERTAS**, con las **33 anclas verificadas ANTES** de correr, en un
worktree y **nunca** sobre el vivo, con el md5 del vivo idéntico antes y después (`be25877c`),
**cero sobrevivientes y cero que no corrieran**. Al menos **dos por TAREA**, y **siete no
revierten nada: la aplican DE MÁS**, porque lo que las mata son controles negativos.
⚠️ **EL PRIMER BARRIDO DEJÓ DOS SOBREVIVIENTES Y LAS DOS ERAN HUECOS DE MIS CASOS, no código
flojo.** La **04** —la visibilidad del cajón 2D preguntando por la vista ACTIVA en vez de por
ALGUNA— sobrevivió porque la ventana del arnés mide **756 px**, así que `_V` es siempre la vista
A, y en la escena de TC-1151 (D1) la A es justo la que tiene Distancia: el predicado mutado
contesta **lo mismo**. Se cierra con la escena **inversa** —la A en Área y la B en Distancia—.
Y la **21** —`_medFacVD` sin la guarda del área sistólica— sobrevivió porque el pintor le pasa
`undefined`, y `Number(undefined)` es `NaN`, que `isFinite` ya rechaza: la guarda existe para
`null` y para la cadena vacía, que es por donde entran los **otros** llamadores. Se cierra
llamándola directo. **Re-corridas sobre el MISMO árbol: las dos MUERTAS.**

**LA SUITE COMPLETA: 1137/1167**, en **26** lotes y **EN SERIE**, cubriendo los **1167 casos
distintos**, con **ningún lote cortado por tiempo** y el md5 de `index.html` **idéntico** antes y
después (`be25877c`). **Los 30 rojos son los 29 conocidos de la línea base** —18 del pendrive
(TC-181 a TC-197 y TC-1004, con `DISK_IMG` **sin montar**, así que **no prueban nada y no son
cobertura**) más TC-376, TC-406, TC-551, TC-557, TC-562, TC-706, TC-899, TC-900, TC-957, TC-958 y
TC-1000— **y ninguno quedó verde por casualidad**. **CERO ROJOS NUEVOS.**
⚠️ **LA PRIMERA PASADA DIO 1128/1167 CON DIEZ ROJOS NUEVOS, y ninguno era un defecto del
producto**: seis eran casos maduros que afirmaban lo contrario de lo que la orden pide —dos de
ellos la propia **P13 (1g)**, que esta orden revierte—, dos eran defectos **de los casos** que el
cambio destapó (**TC-1121** leía `cAo` donde quería `cAoD` y pasaba porque el OTRO cajón estaba
visible a la vez; **TC-908** buscaba la cadena «PmAD», que la nota de la TAREA 3 contiene
siempre), uno era el **ajuste del médico** sobre la fila vacía (TC-1144) y **dos eran míos**, por
la trampa del TOGGLE: TC-1151 y TC-1154 pasaban **1/1 aislados** y caían en su lote. Los nueve
quedaron adaptados **sin aflojar una sola condición** —tres quedan más fuertes— y TC-1144 pasa
**sin tocarlo**, porque el ajuste del médico restituye el invariante del lote 26.
**Semgrep 126 WARNING / 0 ERROR** y **celular 38 ALTA**, las dos la línea base exacta, con **cero
controles de este lote** entre los hallazgos.

**EL AJUSTE DEL MÉDICO DEL 08/12 — la fila vacía de Área no se repite.** Decisión textual:
«mientras no haya valor, que salga en las dos vistas. En cuanto haya un valor en una vista, la
fila vacía de la otra vista desaparece (es un solo dato y no debe invitar a pisarlo)».
`_medAreaEnAlgunaVista(est)` lo decide, y **lee `V.medAreas` DIRECTO sin entrar por `_vCon`** —el
patrón de `_simpDestino`—, porque la llama el PINTOR, que ya corre dentro de un `_vCon`. El
**aporte del trazo del volumen de la AI cuenta**, porque es global. **FALLA HACIA MOSTRAR.**
⚠️ **Y LA FUGA DE VERDAD NO ERA LA FILA: ERA EL AVISO «Midiendo para …» de la TAREA 5**, que
también cuelga de `_medAreaEst` —global— y prometía un destino en una columna donde la fila no
está. Lo encontró TC-1144 (D1) **después** de arreglar la fila. Hoy cuelga de
`_areaElegidaAqui`, que el propio pintor levanta al emitir la fila.
⚠️ **Y LA OTRA DECISIÓN DEL 08/12: la palabra «medida» NO se repone.** La etiqueta de `f[7]` sólo
se dibuja en la rama calculada, y esas filas ya no lo son; quedan «con el mismo formato que todas
las demás», que es la orden literal. TC-891 mide lo que esa condición protegía: que **no** digan
«calculada» y que no ofrezcan «Medir».

⚠️ **DOS TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ** (**L28-h** y **L28-i**): el **acento grave** en
mis propios comentarios, por cuadragésima octava tanda seguida —y la segunda vez **se escapó del
guardián**, porque el parche entró por un `python3 -` suelto en vez del insertador, dejando un
`test_clinico.mjs` que no parseaba—; y **`d2Modo` / `dopModo` son TOGGLES**, así que la primera
sonda de la TAREA 3 apretó el botón a ciegas y midió sobre un cajón **sin tabla**, publicando
«nota=null» sobre un producto correcto.

**Lo declarado, en `docs/PENDIENTES.md` → L28-a a L28-i**, con **L27-h CERRADO**; el mapa, en
`docs/mapa/l28-tablas-por-boton.md`; las fichas, en `docs/mapa/tests-fichas-1151.md` —archivo
propio, porque `tests-punteros-tandas.md` pesa 36.353 B y **ya cruzó** el techo—; el barrido, en
`scripts/_mut_l28.py`; el corredor de lotes, en `scripts/_lotes_l28.sh`; los insertadores con su
guardián, en `scripts/_casos_l28.py` y `_casos_l28b.py` a `_casos_l28g.py`; las sondas, en
`scripts/_probe_l28_*_cuerpo.js`, cada cuerpo aparte para que los acentos graves sean código llano.

**El lote 27 (2026-12-07) — la PmAD y la PSAP del visor con la VCI del visor, el texto de Área
por vista y los dos cocientes pendientes.** TRES tareas —dos con código y una de medición— y
SIETE commits —el séptimo cierra las tres decisiones del médico del 07/12—. Sello **`v20261207-0740`**, md5 **`72baf43e`**, **203.562** líneas.
Línea base **`7d560ae`**, el cierre del lote 26 y a la vez `origin/main`. **Sin push: lo corre
Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad y
cero bandas. **LOS NUEVE PATRONES EN CERO** sobre las 149 líneas agregadas —`innerHTML`, `eval(`,
`new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>`—, así que
**cero campos guardados nuevos** y las **457** columnas quietas **por construcción**; **cero claves
y contraseñas**; y **CERO ids nuevos** —el único `id="` del diff es `eco-build-sello`, que ya
existía—, así que **ninguno de los 35 barridos destructivos aplica**. **Semgrep 126 WARNING / 0
ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17** bloques de JS inline parsean.
El único corte que se tocó es el que **se consultó sin moverlo**: `pmadEstimar` con sus **3 / 8 /
15 mmHg** y el corte de la VCI en **21 mm**.

**TAREA 1 · LA CAUSA QUE EL MÉDICO LEYÓ ERA EXACTA, Y ESTÁ REPRODUCIDA CON SUS NÚMEROS.** La orden
la traía como «lectura de Claude, verificala midiendo», y la medición la confirma palabra por
palabra (`scripts/_probe_l27_t0_cuerpo.js`, Chrome del sistema a 1190 px, **antes de tocar nada**):
con el informe en **VCI 10 mm** y el visor midiendo **22 mm** con «<50 %», el visor mostraba «Diam
VCI 22,0 mm» —con su nota «en la app: 10,0», o sea que la discrepancia del **diámetro** sí se
decía— y debajo **«PmAD 8»** y **«PSAP 57»**, cuando `pmadEstimar(22, '<50')` da **15**. El 8 salía
de `v('pmad')`, que la app calcula de los 10 mm del formulario: `R.padPsap` leía el campo del
informe **cuando existía** y sólo usaba el diámetro del visor si el formulario no tenía PmAD.
**DECISIÓN DEL MÉDICO (07/12/2026): «la PmAD tiene que calcular con la VCI del visor».**
**(a) El orden se da vuelta y el respaldo se conserva**: con una VCI medida en el visor manda
**ÉSA**, con el colapso del campo `vci_col` —que sigue teniendo un solo dueño desde el lote 26—; sin
ninguna, se sigue leyendo la del informe, que es lo que impide que el cajón quede sin PSAP antes de
medir la cava. Las dos ramas llaman al **MISMO** `pmadEstimar`: no hay una segunda tabla de 3/8/15,
y el campo `pmad` sigue de **sólo lectura**.
**(b) La nota.** Si el informe tiene otro valor, la fila lo dice abajo: **«en la app: X»**, por
`_medCircNotaHTML` —el **MISMO** dueño del texto que usan las filas con círculo y el Simpson, su
tercer llamador—. El canal es **`f[10]`**, con dos emisores propios (**`Ln` / `Rn`**).
⚠️ **Y SON DOS EMISORES Y NO UN ARGUMENTO MÁS**: `L` y `R` se llaman en todo el cajón con sus seis
argumentos y empujan un array de **siete** elementos; agregarles un séptimo obligaría a rellenar
`f[7]`, `f[8]` y `f[9]` con `null` en las **más de cien** filas que los emiten, o sea cambiar el
array de todas para que dos lleven una nota — que es justo lo que el inventario exhaustivo de
**TC-262** mide. Verificado: ese caso pasa sin tocar su lista.
⚠️ **Y ESTAS DOS FILAS NO PUEDEN LLEVAR CÍRCULO**: son **calculadas** y sus campos del informe
—`pmad` y `psap_calc`— son de **sólo lectura**, así que un círculo ahí ofrecería cargar un número
que el informe calcula solo, y tocarlo no podría hacer nada. Lo que las lleva al informe es el
círculo de la **VCI**, que es su insumo.
**(c) «provisoria» cambia de condición, no de palabra.** Pasa a significar exactamente lo que dice
—**el número que se muestra no es el que tiene el informe**— en vez de depender de la fuente. Con
la condición vieja el caso del médico habría quedado **mudo**: el visor publicando 15, el informe
con 8 y ninguna de las dos filas diciendo nada. Y no se inventa vocabulario: «provisoria» ya tiene
ese significado en esta app desde el lote 25, y las dos piezas juntas dicen todo —el rótulo dice
**que no es el del informe** y la nota dice **cuál es**—.
**LA MATRIZ COMPLETA, MEDIDA, 15 celdas** (VCI en el visor sí/no × VCI en el informe no/igual/
distinta × colapso >50 / <50 / sin dato):

| visor | informe | colapso | PmAD visor | PSAP visor | PmAD app | PSAP app | rótulo | nota |
|---|---|---|---|---|---|---|---|---|
| — | — | cualquiera | — | — | — | — | no se dibuja | — |
| — | 10 | >50 | 3 (app) | 52 | 3 | 52 | `PSAP (PmAD 3)` | — |
| — | 10 | <50 | 8 (app) | 57 | 8 | 57 | `PSAP (PmAD 8)` | — |
| 22 | — | >50 | 8 (visor) | 57 | — | — | `PSAP (PmAD 8 provisoria)` | — |
| 22 | — | <50 | 15 (visor) | 64 | — | — | `PSAP (PmAD 15 provisoria)` | — |
| 22 | 22,0 | >50 | 8 (visor) | 57 | 8 | 57 | `PSAP (PmAD 8)` | — |
| 22 | 22,0 | <50 | 15 (visor) | 64 | 15 | 64 | `PSAP (PmAD 15)` | — |
| **22** | **10** | **>50** | **8 (visor)** | **57** | 3 | 52 | `PSAP (PmAD 8 provisoria)` | **en la app: 52 / 3** |
| **22** | **10** | **<50** | **15 (visor)** | **64** | 8 | 57 | `PSAP (PmAD 15 provisoria)` | **en la app: 57 / 8** |
| 22 | cualquiera | sin dato | — | — | — | — | no se dibuja | — |

Las dos filas en negrita son el caso del médico. **Antes** de la tanda daban 3/52 y 8/57: la presión
de la VCI del informe.
**(d) EL GESTO REAL, medido**: tras el clic sobre el círculo de la VCI y el «Sí, sustituir» del
cartel propio, `vci_diam` pasa a **22.0**, el informe recalcula **PmAD 15** y **PSAP 64**, los dos
rótulos pierden «provisoria», **las notas desaparecen** y el círculo queda **verde**: visor e
informe coinciden. **CONTROL NEGATIVO**: volver a poner 10 en el informe hace volver el aviso.
⚠️ **LA NOTA LLEVA EL NÚMERO SOLO Y NO REPITE EL RÓTULO** —«en la app: 8», no «en la app: PmAD 8»—,
que es cómo lo hacen las **más de veinte** filas del visor que ya la traen y lo que el pintor
declara. Y las dos filas están en **columnas distintas**, cada una con su propio número del
informe.
**DECISIÓN DEL MÉDICO DEL 07/12, textual: «la nota de la fila dice SOLO el número… sin el nombre de
la medida adentro, porque la fila ya lo dice».** Ya estaba así y **se verificó en vez de
suponerlo**: las **tres** notas del visor dicen sólo el número, el barrido de **todas** devuelve
**cero** con rótulo adentro, y con la misma VCI en los dos lados **no sale ninguna**. **`index.html`
no cambió** —su md5 sigue en `72baf43e`—, que es la confirmación más fuerte de que no hacía falta
tocar nada.
⚠️ **LO QUE SÍ SE AGREGÓ ES LA RED PARA QUE LA DECISIÓN NO SE DESHAGA**: TC-1148 gana **(A6)**, que
barre **TODAS** las notas de la tabla —no sólo las dos de esta tanda, porque con una condición por
fila la próxima nota que naciera con su rótulo adentro no pondría nada en rojo— y la protegen
**tres mutaciones nuevas**, las tres **muertas**. Las otras dos decisiones del 07/12 también quedan
confirmadas **sin cambio**: «provisoria» con su condición nueva, y **BSE 2024 con un solo anillo no
se toca**.

**TAREA 2 · EL PIE DE LA HERRAMIENTA ÁREA NO NOMBRA LA A4C DONDE LA VISTA ES A2C.**
`_medVentDeVista()` es el dueño **ÚNICO** de «qué ventana declara esta vista» y devuelve `'a4c'`,
`'a2c'` o **`null`** —«no se puede afirmar»—. Pregunta a lo declarado **con evidencia**: las
`nombres` de las dos ranuras del Simpson y, del volumen de la AI, **sólo** las ventanas con
**trazo**.
⚠️ **`_aiv.vent` A SECAS QUEDA AFUERA, Y DE ESO DEPENDE QUE ESTO SIRVA**: nace en `'a4c'` por
omisión (`_aivIniciar`), así que leerlo haría que cualquier vista con esa herramienta abierta
aportara un «a4c» que nadie declaró, y el conjunto **nunca** podría ser sólo A2C. Es el destino del
próximo trazo, no una afirmación sobre la imagen. Lo mide la mutación 17.
⚠️ **Y LA ETIQUETA DE LA IMAGEN TAMPOCO ENTRA**: `_medEtiqueta` es texto libre que el médico
escribe, y leer «A2C» de ahí sería adivinar la ventana de un nombre de archivo.
Con las dos ventanas declaradas en una sola vista —un biplano trazado dentro de una vista, que es
lo que `_simpVentanaLibre` ya describe— devuelve **`null`**. **FALLA HACIA EL TEXTO DE SIEMPRE.**
La oración **se omite** en vez de reescribirse: decir «la aurícula derecha se mide en A4C» volvería
a nombrar la ventana en una pantalla donde no se puede medir, y escribir un aviso nuevo sobre
trazar la AD sobre una A2C es **contenido clínico que decide el médico** (**L27-h**).
**MEDIDO, las cinco situaciones, con el denominador declarado** (la barra, el pie y un área
trazada): sin declarar → el texto de siempre; A4C → el de siempre; **A2C → la oración SALE** y el
resto del pie queda; las dos declaradas → el de siempre; y **DOS VISTAS, A en A4C y B en A2C → la
columna de la A la dice y la de la B no**.

**TAREA 3 · LOS DOS COCIENTES PENDIENTES: L26-g CERRADO, Y NO SE CAMBIÓ UNA LÍNEA.** **E/A** y
**E/e′** del visor **coinciden exactamente** con el campo de la app en las **siete** escenas, con
las tres celdas (`ea-val`, `eprom-val`, `ee-val`) poblándose de verdad —que es lo que el lote 26 no
había logrado—: 1,59 / 1,59 y 12,3 / 12,3 con los dos anillos; 14,3 / 14,3 con sólo el septal;
10,8 / 10,8 con sólo el lateral; 1,53 / 1,53 y 12,2 / 12,2 con números que no dan redondo; y sin
onda A ninguno publica E/A. El rótulo del anillo coincide en los dos lados.
⚠️ **NO SE UNIFICÓ LA FÓRMULA, Y EL MOTIVO ES EL DEL DVI DEL LOTE 25**: el visor **sí** tiene la
cuenta escrita, pero la de la app **no existe como función pura** —está inline en **tres**
funciones (`calcDiastolBSE2024`, `diastCeldasBasicas`, `calcDiastolASE2016`) que **leen del DOM** y
**escriben los tres `<span>`**—. Hacer que el visor llame a una obligaría a que leyera los campos
del formulario de la diastólica, que es lo contrario de su razón de ser; y extraer un dueño común
exige tocar las tres copias, cosa que una de ellas **ya declara**.
⚠️ **LO QUE SÍ DESTAPÓ, reportado sin tocarlo**: `calcDiastolBSE2024` **no tiene respaldo de un
solo anillo** —su `eprom` es `(esep && elat) ? ... : null`, sin el `|| esep || elat` de las otras
dos— y **su propio comentario lo declara a propósito**. Medido con BSE 2024 activo: con los dos
anillos los dos lados dan **12,3**; con **sólo el septal**, el visor publica **14,3 (septal)** y la
app **no publica la celda**. **No es una discrepancia de valor: es una diferencia de CUÁNDO se
publica**, decidida por esa función con su motivo escrito, y el visor **declara cuál anillo usó**.
Queda como deuda declarada (**L26-g**).

**COBERTURA: TRES casos nuevos, TC-1148 a TC-1150**, uno por tarea, cada uno con su denominador
declarado, su control negativo y el **GESTO REAL** donde lo hay —el clic sobre el círculo de la VCI
y el «Sí, sustituir» apretado de verdad—. **TRES casos adaptados y ninguno aflojado**: TC-262,
TC-250 y TC-1140, los tres **más fuertes** —antes bastaba con que el visor repitiera el número del
formulario, que es el defecto reportado; hoy exigen que publique el propio, que lo marque y que el
del informe **no se pierda**—. El título de TC-1140 también quedó falso y se corrigió.
⚠️ **TC-1148 DESARMA EL PUENTE DE LOS CARTELES PROPIOS para el gesto**, como ya hacen TC-980,
TC-990, TC-991 y TC-992, y lo rearma en su `finally`. Medido: con el puente armado `preguntaProp`
se traduce a `window.confirm`, que **por omisión devuelve FALSE**, así que el clic abría la pregunta,
nadie la contestaba y **las cuatro condiciones del bloque (B) salían rojas sobre un producto
correcto**.
**A/B CONTRA `7d560ae` con el archivo de casos FINAL**, en un worktree y sólo el `index.html`
distinto: **5 de 7 CAEN, por condición y CERO por excepción**. TC-1148 cae por **cinco**
condiciones y **(A1) reproduce el síntoma textual** —`visor=8 fuente=app` donde la regla da 15—;
TC-1149 por **diez**; y los tres adaptados por sus condiciones nuevas.
⚠️ **TC-1150 NO CAE, Y ES CORRECTO**: la TAREA 3 **no cambió una línea de código** —es la cobertura
de un pendiente de **medición** (L26-g), no de un defecto—. TC-1145 tampoco cae: no se tocó y nada
de lo que mide cambió.
**LOS TRES LOTES ENTEROS de los casos adaptados** (punto g de la orden, que es la lección del lote
26), en serie y con la máquina sola: **lote 5 45/45, lote 7 45/45, lote 26 33/33**, cero rojos, con
el md5 de `index.html` idéntico antes y después.

**29/29 MUTACIONES DIRIGIDAS MUERTAS** —las 26 del cierre más las **tres** que protegen la decisión
del médico del 07/12 sobre la nota—, al menos cuatro por tarea, con las **29 anclas verificadas
ANTES** de correr, en un worktree y **nunca** sobre el vivo, con el md5 del vivo **idéntico** antes
y después (`72baf43e`), **cero sobrevivientes y cero que no corrieran**. **Cuatro no revierten
nada: la aplican DE MÁS**, porque lo que las mata son controles negativos.
⚠️ **EL PRIMER BARRIDO DEJÓ DOS SOBREVIVIENTES Y LAS DOS ERAN HUECOS DE MIS CASOS**, no código
flojo: la **09** —la PSAP comparada **sin redondear**— sobrevivió porque la escena usa Vmax IT 3,5
m/s, que da un gradiente **entero** (49) y una PSAP entera, donde comparar sin redondear da lo
mismo; con **3,17** el gradiente es 40,1956 y la PSAP del visor **55,1956** mientras el informe
escribe **55**. Y la **25** —el E/e′ con un decimal **de más**— porque TC-1150 comparaba el
**derivado** y no lo que la **fila** publica, y esa fila alimenta la tabla guardada en la biblioteca,
o sea lo que puede terminar en un PDF firmado. **Re-corridas sobre el MISMO `index.html`: las dos
MUERTAS.** Están en **L27-i**.
⚠️ **Y EL DENOMINADOR DE MI PROPIA CONDICIÓN NUEVA ME ATRAPÓ UN ERROR**: el bloque de 3,17 caía
**después** del (D), que deja el colapso en «sin dato» a propósito, así que medía sobre un cajón sin
PmAD —`visorCrudo=null`—.

**CAPTURAS en el Chrome del sistema, a 1190 px y en celular a 390, UNA POR PASO** —que es la lección
del lote 25, cuyas tres capturas salieron idénticas por capturar al final— y **sin un dato de ningún
paciente**, con los cuatro md5 y los cuatro tamaños **distintos**: (a) la VCI del visor distinta de
la del informe **antes** de tocar el círculo, con las tres notas a la vista; (b) **después** del
clic real, con los dos rótulos limpios y **cero** notas; (c) el pie de Área en una columna **A2C**
sin nombrar la A4C; y (c2) el **control**, la misma columna declarada A4C con la oración puesta.
**CELULAR, medido a 390 px con las notas a la vista**: documento con desborde **CERO**, tabla de
**302 px** sin desbordar y las tres notas **dentro** de la pantalla.
⚠️ **LAS NOTAS DESBORDAN SU CAJA PERO NO SE CORTAN, y la que más desborda NO ES DE ESTA TANDA**:
`recortadoPor` es **ninguno** en los nueve casos —los siete ancestros están en `overflow: visible`—
y, medido contra `7d560ae` con la misma sonda, la nota de la VCI desborda **13,08 px idénticos** a
390 px, con el árbol viejo trayendo **una sola** nota donde el nuevo trae tres. Es **preexistente
del lote 26** y **no se tocó**: angostar esa línea cambia cómo se ven las veinte notas del visor
(**L27-j**).

**CELULAR global: 38 ALTA**, la línea base exacta —y ninguno es de este lote: son los
`input.ind-chk` de 15×15 px de los acordeones de Evidencia, que es el **M5-n** que decide el médico—.

⚠️ **DOS TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) **El cartel de `preguntaProp` lleva la marca
`data-borr-conf`, NO `data-ped-prop`** —esa es la de `pedirProp`—: la primera sonda buscó la marca
equivocada y publicó «el cartel no abrió» con el cartel **abierto**, el clic recibido y la función
llamada; y el `await` sobre la promesa que sólo un clic resuelve **colgó la llamada 120 s**. Las dos
mitades están escritas en este archivo y se pagaron las dos. (2) **La barra invertida del marcador
`/!` de los comentarios no sobrevive al cuerpo de un caso**: el guardián de `scripts/_casos_l27.py`
**abortó antes de escribir** por eso, que es para lo que existe (**L26-h** respetada: los **cinco**
parches de esta tanda pasaron por un guardián, los de una línea incluidos).

**LA SUITE COMPLETA: 1129/1158**, **corrida DOS veces** —al cerrar y otra vez tras la decisión del
médico del 07/12, con el mismo resultado celda por celda—, en **26** lotes y **EN SERIE**,
cubriendo los **1158 casos distintos** —contados con el patrón completo del id, **cero duplicados**—, con los **1158
ejecutados** (los 1158 imprimieron su línea), **ningún lote cortado por tiempo** —verificado: las
diez apariciones de «tope» en el log son el encabezado y nueve títulos de casos— y el md5 de
`index.html` **idéntico** antes y después (`72baf43e`).
**Los 29 rojos son EXACTAMENTE los 29 conocidos de la línea base que la orden declara**: **18 del
pendrive** —TC-181 a TC-197 y TC-1004, con `DISK_IMG` **sin montar**, así que **no prueban nada y
no son cobertura**— y los **11** restantes: TC-376, TC-406, TC-551, TC-557, TC-562, TC-706, TC-899,
TC-900, TC-957, TC-958 y TC-1000. **CERO ROJOS NUEVOS**, y el total sube de 1126/1155 a
**1129/1158**: los tres de diferencia son los tres casos nuevos, los tres en verde.
**Los tres casos nuevos, los tres adaptados y TC-753 salieron VERDES en la pasada completa**, igual
que los cinco que el lote 26 había tenido que adaptar (TC-901, TC-902, TC-908, TC-1121 y TC-1141).
⚠️ **UN ERROR DE MÉTODO MÍO, declarado**: corrí **TC-753 aislado mientras la suite completa estaba
en marcha**, que es exactamente lo que este archivo prohíbe —«no medir en Chrome mientras corre un
barrido»—. No hubo daño y está verificado: ese caso lee archivos por HTTP y no mide geometría por
CDP, y en la **pasada completa** salió verde igual, con su lote en 45/45.

**Lo declarado, en `docs/PENDIENTES.md` → L27-a a L27-k**, con **L26-g CERRADA**; los pasos de
prueba manual, en el apéndice de `docs/GUIA_PRUEBA_L25.md` —sin guías nuevas, que es la orden—; el
barrido, en `scripts/_mut_l27.py`; el corredor de lotes, en `scripts/_lotes_l27.sh`; los
insertadores con su guardián, en `scripts/_casos_l27.py`, `_casos_l27b.py`, `_casos_l27c.py`,
`_casos_l27d.py` y `_casos_l27e.py`; las sondas, en `scripts/_probe_l27_*`, cada cuerpo aparte para
que los acentos graves sean código llano.

**El lote 26 (2026-12-07) — el círculo del área de la AI, una tabla por herramienta, el colapso
de la VCI sincronizado y el modo M.** SEIS tareas con código (1 a 6 y 8) y OCHO commits. Sello
**`v20261207-0010`**, md5 **`9696d4b9`**, **203.431** líneas. Línea base **`dbc05d3`**, el cierre
del lote 25 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

**LOS NUEVE PATRONES, contados sobre las 481 líneas agregadas y no de memoria**: `eval(`,
`new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>` en
**CERO** —así que **cero campos guardados nuevos** y las **457** columnas quietas **por
construcción**— y **UN** solo `innerHTML`, que es **`c.innerHTML = ''`**, la cadena vacía con la
que el biplano se esconde: **Semgrep queda en su línea base exacta de 126 WARNING / 0 ERROR**.
**CERO ids nuevos** —el único `id="` del diff es `eco-build-sello`, que ya existía—, así que
**ninguno de los 35 barridos destructivos por sufijo o prefijo de id aplica**. **Cero claves y
contraseñas.** El diff son **481 agregadas y 56 quitadas**, de las que **196 son código de
verdad**, 277 comentario y 8 en blanco — las 481 cierran exacto, con el filtro llevando el estado
del comentario de bloque. **Sin huérfanos nuevos.** **17 de 17** bloques de JS inline parsean,
idéntico a la base.
**Y UN SOLO CORTE CLÍNICO SE CONSULTÓ SIN MOVERLO**: `pmadEstimar` con sus **3 / 8 / 15 mmHg** y el
corte en **21 mm**. Cero umbrales, cero fórmulas de severidad y cero bandas movidas.

**TAREA 1 · EL CÍRCULO DEL ÁREA DE LA AI NO PODÍA CARGAR NUNCA, Y LA PREMISA DEL MÉDICO ERA
EXACTA.** Reproducido con el gesto real antes de tocar nada: la fila mostraba «Área de AI 43,79
cm²» con su círculo rojo, `_medCircValDe('area.ai')` devolvía **null**, `_medCircEstado` contestaba
`caso:'vacio'` y el clic caía en el último `else` de `medCircTocar` —el cartel «El informe no tiene
Área de AI»— con `ai_area` **vacío** y el círculo **rojo**. Había **DOS fuentes del mismo número**:
el pintor del panel guía completaba el área de la AI con el trazo del volumen (lote 25, TAREA 3b) y
el círculo la buscaba sólo en `_medAreas`, donde ese trazo no está.
**`_medAreaDeEst(est, pfxSoloAporte)`** es el dueño **ÚNICO** del valor y lo consultan **el pintor
y el círculo**. ⚠️ **EL SEGUNDO ARGUMENTO ACOTA SÓLO EL APORTE Y NO EL VALOR** —eso es la TAREA
3—: el **valor** tiene un dueño y el **lugar** otro, así que el círculo lo llama sin prefijo y
sigue encontrándolo desde donde lo toquen.
**Medido**: `valDeCirculo` 43,79 (era null), `caso` «cargar» (era «vacio»), y tras el clic REAL
`ai_area` = 43,79 con el círculo **VERDE**. Las **cuatro** áreas siguen andando —AI 40,25, AD
24,33, VD diást. 32,78, VD sist. 20,92, FAC 36 %— los cuatro círculos pasan de rojo a verde con su
campo exacto, la cuenta de contornos sueltos sigue en 1, y el aporte **NO pisa** la trazada a mano
(49,62 contra 40,25 publicado). **El voto de la IM no se mueve** al abrir el visor ni al medir el
volumen, y pasa de 0 a 1 **sólo** al cargar el área por el círculo — que es la PARADA del lote 17
respetada.

**TAREA 2 · LA PREMISA SE REPRODUCE SÓLO CON DOS VISTAS, Y ESO CAMBIÓ QUÉ HABÍA QUE ARREGLAR.** La
matriz medida antes de tocar —cuatro herramientas 2D × una y dos vistas, con biplano real— dice que
con **una** vista los dos paneles grandes **ya cumplían**, cada uno con su compuerta. Con **dos**
fallaban **TRES**: la tabla integrada del biplano (`cine-biplano`) se veía con las cuatro
herramientas, y las filas por vista —`<pfx>cine-simp-fila` y `<pfx>cine-aiv-fila`— también. O sea
que con «Área» elegida quedaban abajo de cada columna la fila del volumen de la AI y la del
Simpson, que es el síntoma textual. Declarado en **L26-a**.
**`_medResHerrDeVista(suf, V)`** contesta por la herramienta de **SU** vista y lo consultan las dos
filas; el biplano pasa a usar **`_simpUniHerrActiva`**, el **MISMO** dueño que su panel hermano
—con dos compuertas podrían discrepar y dejar uno visible y el otro no—. ⚠️ **LA PREGUNTA ES POR
SU VISTA EN LAS FILAS Y POR «ALGUNA» EN LOS PANELES GRANDES**, que son compartidos: con la A en
Simpson y la B en Distancia, la columna de la A publica su fila y la de la B no. El **pendiente**
cuenta como Simpson, y **esconder NO es limpiar**: ninguno toca `_simp`, `_aiv` ni `_simpUniDocId`.
**Matriz medida después, dos vistas**: Distancia no muestra **NADA**; Área sólo su tabla; Volumen
AI el panel de la AI y la fila de la vista que midió; Simpson su panel, el biplano y la fila de
cada vista. Con **una** vista la matriz queda **IDÉNTICA** a antes.

**TAREA 3 · EL ÁREA DE LA AI SE REPETÍA EN LAS DOS COLUMNAS.** Medido antes de tocar: la fila salía
igual en la columna de la A4C y en la de la A2C —mismo valor— y el texto «El mismo trazo de la A4C
da el área de la AI» se repetía en las dos barras. Las áreas **trazadas** ya eran por vista por
construcción (`_medAreas` es un accesor sobre `_V`); lo que se duplicaba era el **APORTE**, porque
`_aivUbicar` recorre **todas** las vistas. Hoy el pintor y el texto le pasan a `_medAreaDeEst` el
prefijo de **SU** vista. **Medido**: el texto sale **una sola vez** (era 2), la fila sale sólo en la
columna del trazo con 43,79 y en la otra no, hay **UN** solo botón de círculo, y el clic real
carga. **CONTROL NEGATIVO**: un área de la AI trazada a mano en la vista B **sí** sale en la
columna de la B (21,17) mientras la de A sigue con su 43,79. ⚠️ Lo que queda abierto es **qué
escribe el círculo** cuando la misma estructura está trazada en las dos vistas: es **preexistente**
y está en **L26-e**.

**TAREA 4 · EL SELECTOR DE COLAPSO DEL VISOR ERA DECORATIVO.** `E.tri.vciCol` era una copia
**propia** del visor que no tocaba `vci_col`, y `R.padPsap` toma el campo `pmad` del informe cuando
está cargado: con la VCI ya en el informe, cambiar entre «>50 %» y «<50 %» **no movía nada**.
Decisión del médico del 06/12: «si toco en el visor tiene que cambiar también en el informe».
**`_dopVciCol()`** y **`_dopVciColPoner(val)`** son el dueño único; el dato vive en `vci_col` y el
selector lee y escribe ahí, así que al abrir el visor **muestra lo que tiene el informe**. **NO
lleva círculo** —es un dato de entrada, no una medición— y avisa con un toast. Tocar el mismo valor
otra vez lo **QUITA**, también del informe. ⚠️ **SE ESCRIBE DISPARANDO EL `change` DEL PROPIO
CAMPO** y no llamando a una lista de recalculadores: ese `onchange` ya corre `calcPmAD`, `dptSync`,
`cvrSync`, `vexusRefrescarInforme` y `calcDiastol`, o sea exactamente lo que pasa cuando el médico
lo toca en el informe. `tri.vciCol` se conserva con su lápida y **nadie lo lee** —las tres
apariciones que quedan son comentarios, contado— y lo que eso cuesta está en **L26-f**.
**LA MATRIZ MEDIDA**, con Vmax IT 3,5 m/s (gradiente 49) y VCI 20 mm:

| escena | colapso | PmAD app / visor | PSAP app / visor | fuente |
|---|---|---|---|---|
| diámetro en el informe | **>50** | 3 / 3 | **52 / 52** | app · **IGUAL** |
| diámetro en el informe | **<50** | 8 / 8 | **57 / 57** | app · **IGUAL** |
| diámetro en el informe | sin dato | — / — | — / — | nada se dibuja |
| sólo en el visor | **>50** | — / 3 | — / 52 | visor · «provisoria» · `vci_col` **ESCRITO** |
| sólo en el visor | **<50** | — / 8 | — / 57 | visor · «provisoria» · `vci_col` **ESCRITO** |
| sólo en el visor | sin dato | — / — | — / — | nada se dibuja |

Los **TRES** gestos reales seguidos: >50 da 3/52, <50 da 8/57 y el mismo otra vez lo **QUITA** de
los dos lados. **`pmad` sigue de sólo lectura** (punto f). **CONTROL NEGATIVO**: con «(no se
visualiza VCI)» marcada el campo está desactivado y el gesto deja el colapso **vacío**, no en «<50».

**TAREA 5 · EL CENSO DE «en la app: X», Y EL BARRIDO DE LAS CALCULADAS.** Medido sembrando en el
informe un valor **distinto** del que el visor tiene, que es la única condición en que esa línea
corresponde. **ANTES**: 18 filas con círculo visibles; las **seis** que difieren la traían y las
doce restantes no —once **correctamente**, sin valor en ninguno de los dos lados, y **UNA mal**:
`simp:a4c`—. Las filas del **SIMPSON** eran la única familia con círculo que no lo decía.
**`_medCircNotaHTML(txt)`** es el dueño del **FORMATO** —un solo lugar donde dice «en la app: » y
un solo estilo— y lo usan `_medCircNota` (una fila de un valor) y **`_simpCircNota`** (la terna).
La lista ya estaba calculada: `e.difieren`, que el `title` del círculo publica. Va en la celda del
**ROTULO** y no en una de las siete columnas de números, que son de ancho fijo y se recortarían en
silencio. **DESPUÉS**: 23 filas con círculo, las **nueve** que difieren con su nota y las catorce
sin nota **todas** sin valor en los dos lados. Cero huecos.
**EL BARRIDO DE LAS CALCULADAS (punto b)**: **once de trece IGUALES** con las mismas entradas
—gradiente máximo de IT 49, de ET 10,24 y de IP 23,04; PmAD 3; PSAP 52; volumen sistólico del TSVI
76,2; gasto cardíaco 5,49; DVI 0,232; AVA por continuidad 0,80; AVM por PHT 1,69; AVA indexada
0,441— y el FAC del VD 40 contra 40. **NINGUNA fórmula duplicada discrepa**; las dos escritas en
línea en los dos lados —4V² y el DVI— dan el **mismo** número y ya estaban declaradas. Las dos que
la sonda no pudo leer del lado de la app están en **L26-g**. **El punto (c) no destapó nada
grande**: ninguna tarea de trabajo nueva que reportar.

**TAREA 8 · EL MODO M, Y LA NORMA DIO VUELTA DÓNDE VIVE LA FIRMA.** La causa probable de la orden
es exacta: `_dcmImgRegionMedible` exige que la unidad **horizontal** sea centímetros y la región de
modo M declara X = segundos, así que la zona entera quedaba bloqueada y el **TAPSE** no se podía
medir; y el cartel decía algo **FALSO** —«es un trazo Doppler»—.
**VERIFICADO CONTRA LA NORMA, no asumido** (DICOM PS3.3 2026e, C.8.5.5, leída en dicom.nema.org):
**(0018,6012) Region Spatial Format** es el **único** atributo que declara el modo M —**0002H
«M-Mode (tissue or flow)»**, 0003H «Spectral»— y este archivo **no lo leía**: ahora sí.
**(0018,6014) Region Data Type** —que es lo que sí leía— tiene dieciocho valores y **ninguno para
modo M**. Y las **Physical Units**: cm = **0003H**, seconds = **0004H**, cm/sec = **0007H**, o sea
que las tres constantes del archivo eran correctas. ⚠️ **LA ORDEN CITA EL TAG (0018,5012) PARA EL
REGION DATA TYPE Y ES OTRO**: es el **(0018,6014)**. Todo en **L26-b** y en `FUENTES.md`.
**`_dcmImgRegionModoM(r)`** es el dueño **ÚNICO** —el predicado ya existía escrito **en línea en
TRES lugares** y los tres pasan a usarlo—. La firma son las **UNIDADES**, que es la misma regla que
`_dcmImgRegionTiempo` ya declaraba con su medición sobre el pendrive; y **un Spectral DECLARADO
nunca es modo M** aunque sus unidades confundan, que es el lado seguro.
`_medEscalaEn` devuelve `{ok:true, soloVertical:true, mmPorPx:null, mmPorPxY:|dy|*10}`. ⚠️ **EL
`null` ES A PROPÓSITO**: con un número ahí el área daría centímetros de tiempo por distancia. El
**ÁREA** y el **STRAIN** quedan bloqueados con una guarda **NUEVA** que hace falta —sin ella
pasarían de largo y `_medAreaCm2` devolvería **CERO**, que al lado de su unidad se lee como «medida
y dio cero»—. El **DIBUJO** es una llave **VERTICAL** con sus dos topes y una guía horizontal
punteada hasta el segundo punto —la misma idea que la llave de la herramienta Tiempo, dicha en el
otro eje— resuelta dentro del mismo `dibujar`, sin estructuras nuevas.
**MEDIDO con el gesto real**: la misma altura con **0, 50 y 200 px** de corrimiento horizontal da
**15,081336 mm en los TRES**, idénticos — **una «tangente» NO aumenta el resultado**. El Doppler
espectral sigue bloqueado con su cartel, el **cruce** de dos zonas sigue bloqueado con su cartel
propio, un contorno sobre modo M sigue rechazado, y el texto del panel dice «En modo M, la
distancia cuenta sólo la separación vertical (anteroposterior)» y **ya no** dice la frase que quedó
falsa. **La herramienta TIEMPO sobre el modo M ya funciona hoy**: 801,081 ms contra 800 esperados
—punto (e): nada que reportar, **L26-d**—.
**RELEVAMIENTO (punto c)**: **12 de 17** medidas tienen fila del visor **y** campo de la app.
**No se creó ningún campo nuevo**: **MAPSE** y **E-septum (EPSS)** no existen ni como fila ni como
campo, y el **septum sistólico**, la **pared posterior sistólica** y la **aorta abdominal** tienen
fila pero su campo no existe. Todo en **L26-c**.
**FUENTE**, con el folio comprobado en el **pie impreso** (ASE 2025 de corazón derecho,
Mukherjee/Rudski; regla folio = hoja + 140, verificada en las hojas 4, 8, 12, 14 y 20): hoja 12 /
**folio 152** —«the M-mode cursor is placed along the lateral TV annulus … such that the cursor is
**parallel to annular motion**»— y Tabla 3, hoja 14 / **folio 154** —«TAPSE measures **maximum
apical excursion** … **by M-mode**»—. ⚠️ **De Lang 2015 la extracción de texto no devuelve «M-mode»
fuera de las referencias, así que NO se cita**, y la ASE 2010 (Rudski) **no está en la biblioteca**.

**TAREA 6 · LOS TEXTOS QUE QUEDARON FALSOS.** Cinco cambiados: el `tip` del botón «Distancia»
—decía «sobre la imagen 2D»—; la frase «Las zonas de Doppler no se pueden medir» del panel, que
quedó falsa para el modo M; el descargo visible de la tricúspide, que quedó **incompleto** —el
colapso ya no es un dato propio del visor—; y **dos comentarios** que afirmaban que la PSAP del
visor «puede no coincidir» con la del informe y que la presión «la elige el médico en el selector»,
las dos mitades falsas. **Los que NO quedaron falsos se declaran en vez de tocarlos**: «el círculo
de cada fila es el que lo carga» pasa a ser **VERDAD** con la TAREA 1, y «Su tabla está acá; la
integrada, más abajo» sigue siendo cierto porque sale del mismo dueño que muda el nodo y se dibuja
sólo con su herramienta activa. **No se tocó**, por orden expresa: el valor del biplano que aparece
dos veces y el texto «VFD 72.9 · VFS 32.0 · FEVI 56.» sin unidades.

**COBERTURA: SEIS casos nuevos, TC-1142 a TC-1147**, uno por tarea con código, y **los seis
ejercen el GESTO REAL** —clic sobre el círculo, sobre el selector de colapso y sobre la región de
modo M— comprobando el **campo del informe** o el valor medido y no sólo lo que se ve, que es la
lección del lote 25. Cada uno con su denominador declarado y su control negativo.
**EL A/B CONTRA `dbc05d3`, en un worktree y con el archivo de casos FINAL: 6 de 6 CAEN y CERO por
excepción.** Los **tres principales reproducen el síntoma** que el médico reportó: TC-1142 por
**seis** condiciones —`_medCircValDe` da **null**, el estado es `caso:'vacio'` y tras el clic real
`ai_area` queda **vacío** con el círculo **rojo**—; TC-1145 por **siete** —tras el clic real
`vci_col` y `pmad` quedan vacíos y la PSAP del visor es null—; y TC-1147 por **cinco** —no hay
escala sobre el modo M y los **tres** gestos **no entran**—. Los otros tres caen por su
**denominador declarado**, y se declara: miden dueños que el árbol viejo no tiene.

⚠️ **TRES TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave** en mis propios
comentarios, por **cuadragésima sexta** tanda seguida: el guardián de `_casos_l26.py` **abortó
antes de escribir dos veces**, y la tercera entró **editando a mano, fuera del guardián**, dejando
el archivo sin parsear con «missing ) after argument list». **La regla queda escrita en L26-h: todo
lo que entra al cuerpo de un caso pasa por el guardián**, los parches de una línea incluidos. (2)
**`l25Visor` llama a `limpiarCampos(true)`**, así que sembrar la insuficiencia mitral antes la
borraba y una condición salía roja sobre un producto correcto. (3) **`dopModo` y `d2Modo` son
TOGGLES**: se ASEGURA el modo en vez de llamarlos a secas, que es la lección que MEDIR-5 dejó
escrita y el lote 25 volvió a pagar.

**LA SUITE COMPLETA: 1126/1155**, en **26** lotes y EN SERIE, cubriendo los **1155 casos
distintos** —contados con el patrón completo del id, **cero duplicados**—, con los **1155
ejecutados**, **ningún lote cortado por tiempo** y el md5 de `index.html` **idéntico** antes y
después (`9696d4b9`). **Los 29 rojos son 18 del pendrive** —TC-181 a TC-197 y TC-1004, con
`DISK_IMG` sin montar, así que **no prueban nada y no son cobertura**— **y los 11 de la línea
base**, y **ninguno de los 29 quedó en verde por casualidad**. **CERO ROJOS NUEVOS.**
⚠️ **LA PRIMERA PASADA DIO 34, Y LOS CINCO DE DIFERENCIA ERAN MÍOS**: TC-250, TC-262, TC-901,
TC-908 y TC-1140 sembraban o leían `tri.vciCol`, el segundo dueño que la TAREA 4 retiró. **Los
cinco pasan AISLADOS** —no los vio la lectura ni el A/B— y quedaron **más fuertes**, exigiendo que
el valor llegue al **campo del informe**. Y **uno parecía mi defecto y no lo era**: TC-250 hace el
clic real y daba `col=null`; el clic sí escribe, el caso leía el lugar viejo.
⚠️ **Y UN SEXTO SÍ ERA MI ERROR, destapado al re-correr el lote: TC-902.** Mi parche cayó DENTRO de
su tramo medido, y ese caso afirma que «el visor NO escribe nada en el informe» comparando el censo
de los campos: detectaba **su propia siembra**. **El caso tenía razón** y hoy el colapso se siembra
antes del primer censo — y **lo que afirma sigue intacto**, o sea que la TAREA 4 no abrió ninguna
escritura por los caminos que cubre. Los dos en **L26-j** y **L26-k**.

**Lo declarado, en `docs/PENDIENTES.md` → L26-a a L26-k**, con **L25-a CERRADA**; las fuentes y la
tabla del estándar DICOM, en `docs/fuentes/FUENTES.md` → «El lote 26»; los pasos de prueba manual,
en el **apéndice** de `docs/GUIA_PRUEBA_L25.md` —sin guías nuevas, que es la orden—; el barrido, en
`scripts/_mut_l26.py`; los insertadores con su guardián, en `scripts/_casos_l26.py` y
`scripts/_casos_l26b.py`; las sondas, en `scripts/_probe_l26.mjs` con sus cuerpos en
`scripts/_probe_l26_*_cuerpo.js`, cada uno aparte para que los acentos graves sean código llano.

**El lote 25 (2026-12-06) — las tablas en la columna de su vista, el Área sin tabla vacía, el
tacho del volumen de la AI, la PmAD de la VCI y el número que se muestra.** CINCO tareas con
código, **dos reportes previos** y OCHO commits. Sello **`v20261206-1107`**, md5 **`bab67263`**,
**203.006** líneas. Línea base **`6e23abc`**, el cierre del lote 24 y a la vez `origin/main`.
**Sin push: lo corre Maicol.**

**LOS NUEVE PATRONES EN CERO, que es lo que la orden pedía textualmente**, contados sobre las
**544** líneas agregadas y no de memoria: `innerHTML`, `eval(`, `new Function`, `localStorage`,
`fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>`. Así que **cero campos guardados nuevos** y
las **457** columnas quietas **por construcción**; **cero claves y contraseñas**; y **CERO ids
nuevos** —el único `id="` del diff es `eco-build-sello`, que ya existía—. **Semgrep 126 WARNING /
0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17** bloques de JS inline
parsean.

**TAREA 1 · LAS DOS TABLAS A LA COLUMNA DE SU VISTA, Y EL DEFECTO 1c TENÍA UNA SEGUNDA PUERTA.**
Dos dueños nuevos: **`_medResVistaUnica()`** —«¿hay **una sola** vista a la vista? ¿cuál?»— y
**`_medResMudar(id)`**, que **mueve** el nodo a la ranura de esa vista o lo devuelve al nivel del
modal, antes del pie.
⚠️ **LA PREGUNTA ES «SE VE» Y NO «EXISTE»**: a **1190 px** —el ancho del médico— la aplicación
muestra **una vista por vez**, porque el corte de dos es **1369 px**, medido barriendo la ventana.
Preguntar por la existencia dejaría las dos tablas al nivel del modal justo en ese ancho.
⚠️ **Y SE MIDE POR `offsetParent` DEL PANEL y no por un `style.display`**: el panel se puede
esconder por su propio estilo, por la clase `cine-sinpanel` de su columna o por el corte de ancho,
y mirar un solo estilo deja los otros dos afuera.
⚠️ **EL DEFECTO 1c NO SE REPRODUCE CON DOS VISTAS ABIERTAS, y por eso la primera medición decía
que no existía.** «La vista de la izquierda declarada A2C mostraba las filas de la A4C» entra por
**`medSimpsonSegundaVista()`** —las **dos ventanas declaradas dentro de UNA sola vista—, donde el
código tomaba **`filter(...)[0]`**, o sea la **primera**, sin mirar cuál ventana era. Con la A2C
declarada primero, la fila que salía era la de la A4C.
**MEDIDO, Y ESTO ES EL PUNTO 1e**: la columna mide **380 px** a 1190 y **328** a 390, y la tabla
**entra en las dos con desborde 0**. **No hubo que apretar la tipografía ni sacar una columna.**
⚠️ **La primera medición dio 558 px y era FALSA**: forzaba `flex-direction:row !important` para
ver las dos vistas, y eso reparte el ancho de otra forma.
**El punto 1g se conserva**: el valor del biplano sigue apareciendo **dos veces** —en la tabla de
su vista y en la integrada—, que es lo que ese punto pide expresamente.
**Y los dos textos de ubicación son CONDICIONALES y salen del MISMO dueño que muda el nodo**: con
una vista dicen «Su tabla está acá.» y con dos agregan «; la integrada, más abajo», que sigue
siendo cierto. ⚠️ **Es la CUARTA vez que ese texto cambia y siempre por lo mismo**: el lote 19 lo
escribió apoyado en el espejo, el 22 lo partió en dos, y este lote la manda a la columna. Un texto
que dice dónde está algo que se muda tiene que salir del dueño que lo muda, o se contradicen.

**TAREA 2 · EL ÁREA SIN TABLA VACÍA DE ENTRADA.** Una línea decide: `if (v2 == null) return;` en el
`forEach` de `_MED_EST_AREA`. Sin ella el pintor emitía **las cuatro** filas con un `—` en su celda,
prometiendo un valor que nadie midió.
⚠️ **LOS CUATRO SUB-BOTONES QUEDAN, y es lo que distingue este cambio de «sacar la tabla»**: AI /
AD / VD diást. / VD sist. son los que eligen **a qué estructura va el próximo contorno**, así que
sacarlos dejaría el gesto sin destino.
⚠️ **EL CÍRCULO SIGUE EN LAS CUATRO y por eso el `f[9]` no cambia**: una fila que existe es una
fila **medida**, y su círculo nace **ROJO** porque todavía no está en el informe.
**El FAC se calcula solo y NO lleva círculo**: la aplicación lo deriva de las dos áreas del VD, así
que un círculo ahí ofrecería cargar al informe un número que el informe ya calcula.
**Medido**: 0 filas sin medir, 4 sub-botones intactos, 1 fila por área con su círculo rojo, el FAC
con `circFac` en **0**, y al cambiar de herramienta las áreas **se conservan** sin que aparezca una
fila de otra.

**TAREA 3 · EL TACHO POR FILA, Y EL ÁREA DEL MISMO TRAZO.** `medAivBorrarFila(k)` es el dueño del
borrado de **una** ventana, vive al lado del contorno que borra y **pregunta siempre**, con el
cartel **propio** —el molde del tacho de la biblioteca del lote 24— y nunca un `confirm` del
navegador.
⚠️ **PREGUNTA SIEMPRE Y NO SÓLO CON EL INFORME CARGADO, y es una decisión**: el tacho vive a
**22 px** del círculo y borrar un contorno es **irreversible**. **Falla hacia preguntar.** Lo que
cambia con el informe es **lo que la pregunta dice**.
⚠️ **SÓLO SE DIBUJA EN LAS FILAS MONOPLANARES**: el **biplano no tiene contorno propio** —sale de
las dos ventanas— así que un tacho ahí no tendría qué borrar.
⚠️ **BORRA EL CAMPO PRIMERO Y EL CONTORNO DESPUÉS**: al revés, `medAivRehacer` repinta y el
círculo recalcula su estado contra un campo que todavía tiene el valor, así que el médico vería un
**verde** sobre una medición que ya no existe.
**3b SE IMPLEMENTÓ, con el reporte previo en `docs/fuentes/FUENTES.md`** y las dos reglas de folio
comprobadas en el pie impreso: **Lang 2015**, original inglés, §9.1, **folio 25** —el contorno de
la AI excluye las venas pulmonares y la orejuela y cierra en el **plano del anillo mitral**, y esas
tres reglas valen para **toda** medición de la AI, así que **el contorno de los discos ES el que se
planimetra**— y **Lang 2005, folio 1455** —«the **maximal planimetered LA area**», y «can be
computed from a single plane, **typically the apical 4-chamber**», que es el respaldo de que la que
se publique sea la **A4C**—.
⚠️ **Y LO QUE EL REPORTE PREVIO ENCONTRÓ, QUE NO ESTABA EN EL PEDIDO**: el campo `ai_area` se
llama «Área AI (cm²)», es **genérico**, y lo lee **`calcIM_ESC`** para el cociente jet/AI, que es
un **VOTO de `im_grado`**. Un área escrita sola ahí **votaría la severidad de una valvulopatía sin
que nadie la aprobara** — la **PARADA del lote 17** y el **L22-l** otra vez. Por eso el área **se
APORTA** con su círculo **ROJO** y **no se escribe sola**, que es la decisión del médico.
**Medido**: el área de la A4C da **43,71 cm²**, **idéntica** a `_medAreaCm2` sobre los mismos
puntos —un solo dueño, cero fórmulas nuevas—; `ai_area` queda **VACÍO**; y con un área trazada a
mano (21,02) **gana la trazada** y el aporte no la pisa.

**TAREA 4 · LA PmAD DEL VISOR SALE DEL DUEÑO DEL INFORME.** El selector **«PVC estimada 5 / 10 /
15»** se retira con `dopPVC` y su rama del oyente delegado, y `R.padPsap` sale del campo `pmad` del
informe o, si está vacío, de **`pmadEstimar`** con la VCI del visor —**3 / 8 / 15 mmHg** y el corte
en **21 mm**—, marcado **«provisoria»** en el rótulo. Así la PSAP del visor **no puede** discrepar
de la del papel.
⚠️ **Y DOS DE LOS TRES VALORES DEL SELECTOR NO EXISTÍAN EN NINGUNA TABLA DE ESTA APLICACIÓN**:
ofrecía 5 / 10 / 15 y la app asigna **3 / 8 / 15**. El **10** por omisión tampoco.
⚠️ **SIN INSUMOS NO INVENTA UNA PRESIÓN**, que es más seguro que lo que había: la fila **no se
dibuja**. Medido, lo que eso cuesta: con el selector daba **50,2 mmHg** con una presión elegida a
dedo, y con la VCI real del mismo estudio la app estima **3**, o sea **43** — **siete mmHg sobre el
mismo paciente**.
**LAS CUATRO ESCENAS, MEDIDAS**: sin VCI ni `pmad` → `null` y **la fila no se dibuja**; VCI 15 mm
que colapsa → **3**, fuente visor, PSAP **52**, «`PSAP (PmAD 3 provisoria)`»; VCI 25 mm sin
colapso → **15**, PSAP **64**; `pmad` del formulario en 8 → **8**, fuente **app**, PSAP **57**,
«`PSAP (PmAD 8)`» **sin** «provisoria». Coincide con `pmadEstimar` celda por celda y
`psap = 49 + PmAD` en las tres.
**Y LA MITAD QUE IMPORTA**: con la misma VRT (3,17) sembrada en los dos lados, el visor publica
**55** y `psap_calc` del informe publica **«55»** — **IGUALES**, que es lo que la orden pide con
esas palabras.
⚠️ **TRES DEFECTOS PROPIOS QUE LA MEDICIÓN DESTAPÓ Y LA LECTURA NO.** (1) **`R.pmad` YA EXISTÍA
desde MEDIR-5 y era el OBJETO de `pmadEstimar`**, que la fila «PmAD (VCI)» lee como `D.pmad.pmad`:
mi asignación de un **número** quedaba sobrescrita por la línea de MEDIR-5 cincuenta líneas más
abajo y la fila imprimía **«PSAP (PmAD [object Object])»**. Es el patrón de «dos dueños del mismo
valor», **introducido al cerrar otra cosa**; hoy el mío se llama `padPsap`. (2) **Había DOS PmAD en
el mismo visor**: la fila `PmAD (VCI)` publicaba la estimación del visor mientras la PSAP usaba la
del informe — dos presiones de la misma aurícula en dos filas pegadas. (3) **UN DESCARGO AFIRMABA
LO CONTRARIO DE LO CONSEGUIDO, y lo destapó TC-250 y no la lectura**: decía «La PVC de esta tabla
**la elige el médico**; la del informe se estima desde la VCI. **Pueden no coincidir**», y las dos
mitades son falsas desde esta tanda. ⚠️ **Y mi propia verificación no lo vio**: el commit de la
TAREA 4 declara «los dos descargos siguen saliendo con el rótulo nuevo — verificado», o sea que
verifiqué que **salieran**, no que **dijeran la verdad**. **El primer descargo NO se toca**: cita la
**ESC/ERS 2022** y «PVC» es el término de esa fuente.
**Y la meta del guardado publica `m.pmad` y `m.pmadFuente`** en vez del campo `tri.pvc`, que nadie
actualiza desde esta tanda: habría dicho «PVC 10» mientras la PSAP de la imagen salió con otra
presión, y un dato que contradice a la imagen del mismo registro es peor que no tenerlo.
**`tri.pvc` se conserva en `_dopNuevo` y nadie lo lee, a propósito**: está en los registros que el
médico ya tiene guardados.

**TAREA 5 · A LA APP PASA EL NÚMERO QUE EL VISOR MUESTRA.** La causa, medida: **`_medAppEscribir`
escribía `toFixed(1)` FIJO** mientras cada pintor publica sus propios decimales —el panel guía de
las áreas con `toFixed(2)` y la tabla del volumen de la AI con `toFixed(1)`—. Con el **TAP**, que su
fila muestra con **cero** decimales, el visor mostraba **160** y el campo recibía **159,6**, así que
`_medCircEstado` comparaba 160 contra 159,6 y el círculo quedaba **ROJO** sobre una medición que sí
estaba cargada.
**`_medDecDe(campo)` es el dueño ÚNICO** y lo consultan **el pintor, el círculo, el texto del globo
y el escritor**: primero `_MED_DEC_FIJOS` por prefijo —`'area.'` → **2** y `'aiv.'` → **1**, las dos
familias que no salen de un armador de filas— y si no, **lo DERIVA de la propia fila**, contando los
decimales de su muestra en `_dopFilas`, `_dopFilasSueltas` y `_d2Filas`.
⚠️ **SE DERIVA Y NO SE ESCRIBE UNA TABLA DE QUINCE ENTRADAS**: con una tabla a mano, el día que
una fila cambie de formato la tabla queda vieja y el círculo vuelve a quedar rojo sobre un número
cargado. Derivado de la muestra, **lo que la celda muestra y lo que se escribe no pueden
separarse**. **Y no hay recursión**: ningún armador de filas lo consulta —verificado llamador por
llamador— y el único pintor que lo llama usa el prefijo `'area.'`, que sale de la tabla fija sin
recorrer nada.
⚠️ **MI PRIMER CENSO DIJO «CERO FILAS DE CERO DECIMALES» Y ERA FALSO: ESTABA MEDIDO SOBRE UN
DENOMINADOR INCOMPLETO.** El commit de la TAREA 5 (`7fa499c`) lo afirma con quince filas sembradas;
con **todos** los campos de los dos cajones son **57** filas con valor —**8** de cero decimales,
**42** de uno y **7** de dos—. Queda corregido acá y en **L25-c**.
**LAS OCHO SE QUEDAN ASÍ, con su motivo por fila**: **siete son tiempos en milisegundos** —THP de
la IAo, THP mitral, TRIV, TDE, TRIV por TDI, THP tricuspídeo y el **TAP**— donde el entero **es** la
forma correcta y la que todo ecógrafo publica, **y el TAP es el caso del médico**: él pidió que
pase **160**, no 159,6. **La octava es la única que entra a un cálculo clínico posterior** —la
velocidad de aliasing del PISA, `pisa_val`— y está **medido**: medio cm/s de redondeo mueve el EROA
**1,07 a 1,32 %** y **no cruza** ninguno de los dos cortes de la insuficiencia mitral (0,20 y
0,40 cm²) en las cuatro escenas probadas. Se queda igual porque la velocidad de Nyquist se lee de
la escala de color del ecógrafo **como un entero**.
**La Onda E y la Onda A pasan de 0 a 1 decimal**, por decisión del médico: son velocidades en cm/s
con par en el informe, y un decimal es lo que publican los dos campos.
**Medido**: **`nDifieren` = 0 de 16**. Tocar un círculo rojo deja el campo con **el número
mostrado** y el círculo **VERDE**.

**COBERTURA: CINCO casos nuevos, TC-1137 a TC-1141**, uno por tarea, y **TRECE adaptados**
—contados sobre el archivo y no de memoria: TC-250, TC-257, TC-262, TC-753, TC-891, TC-894,
TC-897, TC-1099, TC-1101, TC-1102, TC-1119, TC-1121 y TC-1122—, **ninguno aflojado**: **TC-250** con **siete** condiciones invertidas —queda **más fuerte**: antes exigía que la
PSAP siguiera a una presión **inventada**, ahora que sin insumos **no se dibuje**—; **TC-257** con
su condición del cuadro de ventana **invertida** y **fortalecida** —se exige además que la botonera
del Área esté a la vista con sus **cuatro** botones, así que no puede pasar en verde dejando al
Área sin forma de declarar su estructura—; **TC-262**, cuyo rótulo `'PSAP (PVC 10)'` sale de la
lista exhaustiva —el de hoy lleva **su presión adentro** y cambia con el paciente, así que un
literal fijo no se puede listar— y lo que esa lista protegía pasa a **cuatro** condiciones nuevas
con su control negativo; **TC-1099**, **TC-1101**, **TC-1102** y **TC-1119** por dónde vive cada
tabla y por el filtro por vista; y **TC-1121** y **TC-1122** por los decimales.
⚠️ **Y LOS CUATRO ÚLTIMOS —TC-753, TC-891, TC-894 y TC-897— LOS DESTAPÓ LA SUITE COMPLETA, NO LA
LECTURA NI EL A/B**, que es la razón por la que esta casa la corre entera antes de cerrar. Los
cuatro son **consecuencia autorizada** y **tres quedaron más fuertes**: TC-753 porque la
**mudanza** de «Estado vigente» bajó las tres últimas tandas a los lotes 25/24/23 —y hoy exige
**de más** que PANT-22 haya salido al archivo—; TC-891 porque la TAREA 2 dejó de emitir filas sin
medir —y hoy exige **de más** que no aparezca una—; y TC-894 y TC-897 porque la TAREA 1 muda los
dos paneles a la columna con **una** vista. **Es la CUARTA vez que esos dos paneles cambian de
lugar** —MEDIR-4b, lote 17, lote 22 y este— y su invariante `a_mismaRanura` **no se tocó en
ninguna de las cuatro**: los dos viven **juntos y con el mismo reparto**, que es lo que impide que
un resultado del **estudio** quede colgado dentro de una vista. El tope de **780 px** sí se soltó,
y es correcto: era el ancho de la **franja centrada del medio** y la columna mide **380 px a 1190 y
328 a 390**, así que ahí no acota nada —hoy se mide que los **dos** declaren lo **mismo**—.
Declarados en **L25-h**.
**A/B CONTRA `6e23abc` CON EL ARCHIVO DE CASOS FINAL: 16 de 18 CAEN**, con **43** condiciones
rojas y **CERO excepciones** —**tres** por denominador declarado (TC-1137, TC-1139 y TC-1141, que
anuncian que el árbol viejo no trae `_medResVistaUnica`, `medAivBorrarFila` ni `_medDecDe`) y
**cuarenta** por condiciones reales—. **TC-1140 reproduce el defecto del pedido textual**:
`visor=50 informe=55`.
⚠️ **Y LOS DOS QUE NO CAEN —TC-1099 y TC-1101— NO CAEN POR CONSTRUCCIÓN, y se declara**: sus
condiciones le **preguntan al dueño de la mudanza** (`_medResVistaUnica`) en vez de fijar un lugar,
así que valen en las **dos** disposiciones —con la guarda de `typeof` el árbol viejo devuelve
`null`, la condición espera `cine-modal` y eso es justo lo que ese árbol hace—. Es **correcto** que
no caigan: miden la **invariante** —que los dos paneles vivan en el MISMO lugar— y no la
disposición. Lo que prueba la mudanza son **TC-1137** y **TC-1102**, que miden las dos disposiciones
con su control.
⚠️ **Y DOS COMENTARIOS MÍOS EN TC-1099 AFIRMABAN QUE «FALLA POR LOS DOS LADOS», QUE ESTA MEDIDO
QUE ERA FALSO**: quedaron corregidos en el archivo de casos, con el motivo y el puntero a los dos
casos que sí lo prueban. Es el mismo error de método que el renglón de los adaptados: afirmar un
resultado de A/B sin haberlo corrido.
⚠️ **TC-1121 CAE POR DOS CONDICIONES Y SÓLO UNA VALE**: la **(D1)**, que es la del lote 25 —tocar
el círculo del THP tricuspídeo—, y la **(C1)**, que es **preexistente** y falla idéntico en los dos
árboles (**L25-b**). La evidencia es la primera.
⚠️ **Y TC-1141 (A2) ESTABA MAL ESCRITA Y SE CORRIGIÓ EN LA MISMA TANDA**: afirmaba «ya no queda
**ninguna** fila de cero decimales» y **pasaba en verde porque su escena no sembraba ni uno de esos
ocho campos**. Hoy la escena **siembra las ocho** y la condición exige que sean **exactamente** las
declaradas, con (A1) cubriendo que las ocho escriban el entero que muestran.
⚠️ **Y SE CORRIGIÓ UNA SEGUNDA VEZ, por un rojo que destapó la suite**: la lista declarada tenía
los pares del **informe** —`ia_pht`, `thp`, `tvia`— y el censo guarda la clave del **visor**
—`ao.pht`, `mit.pht`, `pul.tap`—. **Son las mismas ocho filas nombradas de las dos formas**, así
que el caso salía **rojo sobre un producto correcto**. Hoy la lista es un **mapa**
`clave del visor -> par del informe` y la condición exige **además** que cada una conserve **su**
par, el TAP incluido. Declarado en **L25-i**: una lista literal al lado de un censo derivado son
**dos vocabularios**, y nada los obliga a coincidir.
⚠️ **TC-1121 (C1) FALLA IDÉNTICO EN LOS DOS ÁRBOLES** —`circ=gen.fc`, con el mismo archivo de casos
y sólo el `index.html` distinto—, así que es **PREEXISTENTE**. Su causa probable es el mismo
`d2Modo` usado como **toggle** que esta tanda arregló en sus propios casos; **no se toca**, se
declara en **L25-b**.

⚠️ **TRES DEFECTOS DE MIS PROPIOS CASOS, LOS TRES MEDIDOS Y NO SUPUESTOS.** (1) mi parche de
TC-250 sembraba la VCI **antes** del snapshot de `_dop` que ese caso restaura al final, así que el
diámetro viajaba **dentro de la foto** y sobrevivía al caso: **TC-1140 pasaba 1/1 solo y salía rojo
detrás de él**. (2) **`dopModo` es un TOGGLE** y lo llamaba a secas: sobre un cajón que ya está en
ese modo lo **apaga**, y el selector que el bloque mide no se dibuja — se **asegura** el modo, que
es la lección que MEDIR-5 dejó escrita y que el lote 22 volvió a pagar. (3) el descargo de la PSAP
se ata a la **fila** de PSAP, y desde esta tanda esa fila sale sólo si hay PmAD: sembrar la Vmax de
la IT medía sobre una tabla **sin** PSAP — la misma lección que el propio caso ya documenta tres
líneas más arriba.

⚠️ **TRES TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios**, por **cuadragésima quinta** tanda seguida, y una vez lo que quedó era JS que no
parseaba; lo caza `check_backticks.py` y lo previene un `assert` en el parche. (2) **La barra
invertida de una expresión regular no sobrevive al template literal**: `/\s+/g` llega como `/s+/g`
y **reemplaza las eses** —«provi oria», «teledia tólica»—, y esta tanda lo pagó **dos** veces; se
cerró **no usando ninguna expresión regular**, con un normalizador por `charCodeAt`. (3) **Un
`nohup` lanzado dentro de una llamada que termina muere con ella**: el log del barrido quedó en
**cero bytes**.
⚠️ **Y DOS DE MEDICIÓN**: `offsetParent` es **`null`** para `position:fixed`, así que la sonda
publicó «el cartel no abrió» con el cartel **abierto**, el clic recibido y la función llamada; y el
cajón **necesita valores** para dibujarse, así que sin sembrar daba **0** botones de colapso —un
denominador vacío que se lee igual que «el selector no está»—.

**26/26 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`bab67263`), **cero sobrevivientes y cero que no corrieran**, y
las **26 anclas verificadas ANTES** de correr. Cubren las cinco tareas con **al menos dos cada
una**, y **cuatro no revierten nada: la aplican DE MÁS**, porque las condiciones que las matan son
**controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ CUATRO SOBREVIVIENTES Y UNA QUE NO CORRIÓ, EN TRES CLASES.** **Un
hueco real**: TC-1102 **(B1)** exigía «una fila por vista» para la AI y eso **no alcanza** —con el
filtro roto sigue habiendo una por columna, sólo que es **la misma**—, así que nace **(B1b)**, el
equivalente de **(A4)** que el Simpson ya tenía. **Tres mal declaradas**, las tres por lo mismo: el
filtro **sólo corre con DOS vistas** y la ventana del arnés mide 756 px, así que declaradas a
TC-1137 —que usa **una**— sobrevivían **sobre cobertura que ya existía**; reapuntadas a TC-1102,
mueren. **Y una EQUIVALENTE**, que al medirla enseñó cómo decide el armador: `'area.fac'` **no
tiene par en la app**, así que `_medCircEstado` devuelve `null` y **el círculo no se dibuja**;
reescrita con `'area.ai'`, que sí lo tiene, **muere**.

**SEIS CAPTURAS a 1190 px y las mismas seis a 390 px, con CERO errores de página**, sin un dato de
ningún paciente y con los **seis md5 y los seis tamaños distintos** —seis momentos, no la misma
imagen—: la tabla del Simpson **en** la columna (`anchoCol` **380**, `filaSueltaAlLado` **false**,
desborde **0**), el Área **sin** filas y con **tres**, los **dos** tachos sin el del biplano, el
cartel propio abierto, y `PSAP (PmAD 3 provisoria)` con `PmAD (VCI) provisoria`. **Y la última
cierra la cuenta a la vista**: `G. Máx AD-VD` **49,0** + PmAD **3** = PSAP **52**.
⚠️ **LA PRIMERA VERSIÓN DEL SCRIPT CAPTURABA AL FINAL Y LAS TRES DEL MISMO NODO SALIERON
IDÉNTICAS** —147.183 bytes las tres— porque mostraban el estado final, con el cartel ya cerrado.
Hoy el cuerpo expone **un paso por función** y el motor captura **entre medio**.

**EL MÓVIL, MEDIDO a 390 px**: **documento con desborde 0**, `cine-col` en **328 px**, los nueve
nodos **dentro** de la pantalla y la tabla de 302 px sin desbordar. ⚠️ **La única celda recortada
—«49.0 mmHg», 60 px con 14 de falta— es IDÉNTICA en los dos árboles: PREEXISTENTE.** Y el control
reproduce la premisa: contra la base, `tablaEnColumna` **false** y `filaSueltaAlLado` **true**, con
`cine-col` en **328 px a los dos lados**.

**UNA SOLA FUENTE DE VERDAD, verificada por conteo**: `pmadEstimar` tiene **una** definición y
cinco llamadores —la tabla de 3/8/15 existe **una vez**—; `_medAreaCm2` y `_medShoelacePx`, **una**
cada uno; y en el bloque del círculo y del escritor **no queda un solo `toFixed(1)` fijo**: las tres
apariciones son **comentarios**.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin
huérfanos nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base
exacta —y ninguno es de este lote: son los `input.ind-chk` de 15×15 px de los acordeones de
Evidencia, que es el **M5-n** que decide el médico—.

**LA SUITE COMPLETA: 1120/1149**, en **VEINTISÉIS** lotes cubriendo los **1149 casos distintos**
—contados con el patrón completo del id, **cero duplicados**—, con los **1149 ejecutados** y el md5
de `index.html` **idéntico** antes y después (`bab67263`).
⚠️ **EL LOTE 4 SE CORTÓ POR TIEMPO EN LA PRIMERA PASADA Y HUBO QUE REHACERLO**: con el tope de 900 s
quedó cortado y sus **45** casos no se ejecutaron, así que el total de esa pasada era **1075/1104**
sobre un denominador **incompleto** —que es exactamente lo que esta casa no acepta como número de
cierre—. Rehecho aparte: **45/45**, cero rojos, con el md5 del vivo intacto.
⚠️ **Y EL PENDRIVE `DISK_IMG` NO ESTABA MONTADO**, así que los **DIECIOCHO** casos que dependen de
él —TC-181 a TC-197 y TC-1004— **NO PRUEBAN NADA** en esta corrida y **no son cobertura**. Ninguna
de las cinco tareas toca ese camino.
**Los ONCE rojos restantes están TODOS en la línea base que la orden declara**: TC-376, TC-406,
TC-1000, TC-551, TC-557, TC-562, TC-706, TC-899, TC-900, TC-957 y TC-958. **Ningún rojo nuevo**, y
los cinco casos nuevos y los trece adaptados **en verde** —TC-753, TC-891, TC-894, TC-897 y TC-1141
incluidos, que son los cinco que la primera pasada había puesto en rojo—.

**LA MUDANZA DE «ESTADO VIGENTE» SE HIZO, después de DIEZ tandas de atraso (L22-m).** `CLAUDE.md`
pasó de **1.088.518 a 305.620 B** —de unos 300k a unos 84k tokens— mudando **9.081 líneas**
**textuales y en su orden original** a `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md`: del **lote 22**
hacia atrás, así que acá quedan las **tres últimas** —el 25, el 24 y el 23—, que es lo que la
regla de la LIMPIEZA-1 fija. **NINGUNA REGLA SE MOVIÓ**, verificado: las **diecinueve** secciones de
nivel 2 siguen en su lugar, las nueve REGLAS FIJAS DE MAICOL incluidas.

**Lo declarado, en `docs/PENDIENTES.md` → L25-a a L25-g.** El mapa, en
`docs/mapa/l25-tablas-area-pmad-decimales.md`; las fichas, en `docs/mapa/tests-fichas-1137.md`
—**archivo propio**, porque `tests-punteros-tandas.md` pesa **36.353 B** y **ya cruzó** el techo—;
los dos reportes previos, en `docs/fuentes/FUENTES.md` → «El lote 25»; los pasos de prueba, en
`docs/GUIA_PRUEBA_L25.md`; el barrido, en `scripts/_mut_l25.py`; el corredor de lotes, en
`scripts/_lotes_l25.sh`; el insertador de casos con su guardián, en `scripts/_casos_l25.py`; las
sondas, en `scripts/_probe_l25_*.mjs`, **cada una con su cuerpo aparte** para que los acentos
graves sean código llano.

**El lote 24 (2026-12-05) — el tacho que elimina, un solo botón «Visor abierto», el aviso del
cine de un cuadro y el eje más corto de la aurícula.** SIETE tareas y OCHO commits. Sello
**`v20261205-2328`**, md5 **`d751bfc1`**, **202.579** líneas. Línea base **`8dc59fc`**, el cierre
del lote 23 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ SALVO LA TAREA 4, y es medible**: **CERO** `innerHTML`, `eval(`,
`new Function`, `localStorage`, `fetch(`, `iframe`, claves y contraseñas nuevos; **CERO** `<input>`,
`<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas
quietas **por construcción**; y **UN** solo id nuevo, `cine-desc-fijo`, que **no cae en ninguno de
los 35 barridos destructivos** por sufijo o prefijo, verificado uno por uno.

**TAREA 1 · LA ✕ DE LA BIBLIOTECA ABRÍA EL VISOR, Y TENÍA DOS CAUSAS.** Reproducido con el gesto
real **antes de tocar nada** (`scripts/_probe_l24_t1.mjs`), a **1190 px** de ventana con celdas de
**130**, que es el ancho del médico: (1) **el piso táctil global** —`button, …, [onclick] {
min-height:44px; min-width:44px }`, **sin media query**— le gana a `width:22px`, así que la ✕ medía
**44×44** y no 22×22; y (2) **la barra del selector de calidad** —`left:0;right:0;bottom:0` con
`flex-wrap:wrap`— envuelve en una celda angosta y medía **92 px de alto arrancando en y=11** sobre
una celda de **104**: la tapaba **entera**. La ✕ no llevaba `z-index` y la barra viene **después** en
el DOM, así que ganaba por orden de pintado. `elementFromPoint` en el centro de la ✕ devolvía el
**DIV de la barra** —alcanzable **0 de 8**— y la cadena medida del clic real era
`medFijaClic → medImagenAbrir → _cineAbrir`, con el **visor quedando abierto** y el cartel de borrar
**sin salir**. A **90 px** de celda se sumaba la **pastilla**, de 80 px de ancho y `z-index:2`, con
un solape de **44 px** —o sea la ✕ completa—. A **1440 px** (celda 141) la ✕ **sí** era alcanzable,
8 de 8: por eso «debería andar» y la lectura no lo encontraba.
**Decisión de Maicol (L22-f):** las dos acciones dejan de verse iguales. La que **elimina** es un
**tacho rojo** con `z-index:3` —por encima de la pastilla (2) y de la barra (auto), que son los dos
que lo tapaban—, con su `title="Eliminar"` y su pregunta intactos; la que sólo **saca del PDF** es
una **✕ chica y gris**; y la pastilla pasa a **«✓ PDF» / «＋ PDF»**, de **80×44 a 41×17**.
⚠️ **LA GEOMETRÍA SALE DEL MARCADO EN LÍNEA Y PASA A TRES CLASES CON `min-height:0; min-width:0`**
—(0,1,0) contra (0,0,1), el mecanismo de `.pac-id-mk`—, que es lo único que deja a los dos controles
caber lado a lado en la celda más angosta. **El área táctil no se pierde**: la extiende un `::after`
absoluto **sólo en `pointer:coarse`**, con extensiones **asimétricas** porque la celda es
`overflow:hidden` —una extensión hacia arriba se **recorta**: medido **44×40**— y porque a 90 px las
dos áreas de 44 no caben con aire en el medio.
**Medido después:** tacho alcanzable **8 de 8** y **cero** solapes a 90, 120 y 180 px de celda; área
táctil **45×45** (46×45 en la celda real) con **cero** solape contra la de la pastilla; el clic real
abre **«¿Eliminar 1 imagen de la biblioteca?»** y el visor **no** se abre.
**Los textos se acortaron a la mitad o menos**: los dos renglones de ayuda de la pestaña Imágenes
pasan de **162 a 69** y de **398 a 198** caracteres. Las cinco guías viejas llevan una **nota de una
línea**: no se reescribe el registro de esas tandas.

**TAREA 2 · «VISOR ABIERTO»: UN SOLO BOTÓN, Y UNA ✕ QUE DESCARTA DE VERDAD.** Lo reportado tenía
tres partes y **una no se reproduce**. **(a)** Los dos botones a la vez: reproducido — es la conducta
que el lote 20 declaró como diseño, y los dos salían con la **misma** condición. **(b)** «No se
puede sacar»: confirmado, y **peor que lo reportado**: el botón «Cerrar» de **adentro** del visor
llama a `cineCerrar`, que delega en `cineOcultar` —esconde y **conserva**, medido `_cineOculto: true`
con `_vistaA.datos` vivo— y los dos botones vuelven a **abrirlo**. El único descarte estaba en
`cineDescartar`, que sólo sale por «Nuevo estudio», por cambiar de estudio y por cerrar sesión: tres
gestos que se llevan el estudio entero. **O sea que no había ninguna forma visible de cerrar el visor
de verdad.** **(c)** «Recargar no saca el botón flotante»: **NO SE REPRODUCE** — medido tras un
`reload` real, `#cine-volver-fijo` **no existe**, `_cineOculto` es false y `_vistaA.datos` es null, y
**nada persiste ese estado**. Queda en **L24-b** con lo que haría falta para volver a verlo.
**Lo que entra:** `_cineRenglonALaVista()` es el **dueño único** de «cuál de los dos se ve».
⚠️ **LA CONDICIÓN ES «EN PANTALLA» Y NO «EXISTE»**: el renglón vive en una tarjeta de la pestaña
Imágenes, así que con la página desplazada queda fuera del viewport y el médico se quedaría **sin
ninguna** puerta de vuelta. De ahí sale el oyente de desplazamiento, rebotado a 140 ms y con salida
temprana sin sesión oculta. El bloque del renglón pasa **antes** que el del flotante, y el orden es
parte del arreglo. `cineDescartarPedir()` es la puerta de pantalla del descarte: con algo medido
pregunta con el **cartel propio** —nunca un `confirm` del navegador— y sin nada medido descarta
directo.
⚠️ **LA ✕ ES UN HERMANO Y NO UN HIJO DEL BOTÓN** (**L24-e**): un `<button>` dentro de un `<button>`
es marcado inválido y el navegador lo **reparenta**, con lo que `#cine-volver-fijo` dejaría de ser el
nodo que los casos miden. Se pega a su izquierda con la posición **derivada** de su caja, porque el
rótulo cambia de ancho con el número de vistas. **Medido: cero px de solape.**
⚠️ **Y EL PREDICADO ES «HAY ALGO MEDIDO» Y NO «MEDIDO Y SIN CARGAR AL INFORME»** (**L24-f**): lo
segundo lo sabe `_medCircEstado` campo por campo, y derivarlo acá sería una **segunda derivación**
del estado que el círculo ya publica. **Falla hacia preguntar.**

**TAREA 3 · EL CINE QUE LLEGÓ CON UN SOLO CUADRO, Y LO QUE NO SE PUEDE DISTINGUIR.** Lo primero es
el reporte que la orden pide: **`cuadros` no alcanza solo** —una fija normal también trae 1—;
**`tipo` sí distingue**, y no es una suposición: `clnkFmtDe` ya declara que «dentro del DICOM lo que
distingue una fija de un cineloop es `tipo`, que la lista sí trae»; **`se_puede_reproducir` no
sirve** —un cine de un cuadro llega `true`—; y **la clase SOP (0002,0002) sí lo diría** —
`_dcmImgLeer` ya la lee en `d.sop`— pero recién **después de bajar el archivo entero**: llega tarde y
en otro lugar.
Así que lo implementado es la firma que la aplicación **puede leer sin adivinar**: `clnkCineUnCuadro`
mira `tipo === 'video'` con `cuadros === 1`, con comparaciones **estrictas** y compuerta por versión
—contra un puente 1.4.0 no se dibuja nada nuevo— y con `cuadros` **exactamente** 1, porque con 0 el
campo no se leyó. El texto es el que decidió el médico, en **un dueño único**, en el mismo lugar y
estilo que el cartel del cine no reproducible y **sin** botón de convertir: acá no hay nada que
pedirle al puente, el cuadro llegó y se ve.
⚠️ **LA CELDA LO DICE Y NO LLEVA `continue`**: ese cuadro **se puede ver**, así que cortar ahí le
sacaría al médico la vista previa de una imagen que está perfecta.
⚠️ **LO QUE QUEDA ABIERTO** (**L24-c**): si lo que llegó vino con `tipo: 'imagen'`, la aplicación
**no tiene nada** para distinguirlo de una fija normal y este aviso **no se dibuja**. El médico puede
decir cuál de los dos casos tuvo en un vistazo: el icono de la celda es **🎬** cuando el puente dijo
«video» y **📷** cuando dijo «imagen».

**TAREA 4 · EL VOLUMEN BIPLANO DE LA AURÍCULA TOMA EL EJE MÁS CORTO, y es el único corte clínico que
este lote mueve.** Decisión de Maicol del 05/12/2026, que cierra **L19-d**. La **Tabla 11** de Lang y
cols. 2015 define la longitud de la aurícula como «the **shortest** of the two long axes measured in
the apical two- and four-chamber views» (hoja 27 / **folio 27**, leído en imagen y transcrito en
`docs/fuentes/FUENTES.md`), y hasta hoy `_aivVolBi` tomaba el **más largo**. El **ventrículo** usa el
más largo —hoja 5 / folio 5, textual— y **no se toca**: son dos cámaras y dos reglas distintas del
**mismo** documento, y unificarlas sería el error. **Lo que cambia es una llamada**, `Math.max` →
`Math.min`; el monoplanar no se toca —ahí hay un solo eje—, ni `_simpCalcular`, ni la clasificación,
ni los cortes de `AI_VOL_BANDAS`.
**Medido sobre los insumos sembrados del lote 19** (A4C con eje 5,05 cm y A2C con 5,35): los dos
monoplanares quedan **idénticos** (29,6971 y 29,1071 mL) y el **biplano baja de 30,2613 a 28,5644
mL**, un **−5,61 %**; el indexado con superficie 1,60 / 1,80 / 2,00 m² pasa de 18,91 / 16,81 / 15,13
a **17,85 / 15,87 / 14,28** ml/m², con la banda **normal** en los seis.
⚠️ **EL RIESGO ES EL BORDE DE BANDA, Y ESTÁ CUANTIFICADO**: el volumen escala con el cociente de los
dos ejes —**0,943925**—, así que **todo paciente cuyo volumen indexado con el eje largo cayera entre
34,00 y 36,02 ml/m² pasa de «levemente dilatada» a «de dimensiones normales»**. Con superficie 1,80:
un indexado de **35,0** (63,0 mL) pasa a **33,04** (59,5) y **cruza**; uno de **36,5** (65,7) pasa a
**34,45** y **no** cruza.
**La frase del globo vuelve a estar respaldada** y deja de declararse como criterio propio, **sin
folio** —lo pedía la condición (C5) de TC-1105 y tiene razón: el folio vive en `FUENTES.md`— y sin
decir que antes hacía otra cosa ni que dos fuentes no coinciden.

**TAREA 6 · L20-k CERRADO, Y EL PRODUCTO SIN TOCAR.** La causa de TC-249 se aisló imprimiendo el
estado en su bloque 12ter: `_dop.gen.vel` valía **0,6** —el producto **sí** escribía la medición
suelta— pero el cajón estaba **vacío**, porque `_dopHayVisor()` daba falso, `_medOn` falso y el grupo
abierto era el **2D**. El visor estaba **cerrado de verdad y no oculto**, así que `alaVista()` —que
sólo llama a `cineVolver` si `_cineOculto`— no reponía nada: las tres condiciones medían sobre un
cajón que no se dibuja, y lo había cerrado un bloque anterior del mismo caso. El bloque repone ahora
las **tres** precondiciones que el 12bis ya reponía cuatro líneas más abajo, **antes** de las dos
mediciones —`_cineAbrir` vacía los dos cajones por tres de sus cuatro puertas—. **Ninguna condición
se aflojó y no se tocó el producto. Medido: 1/1 en tres corridas seguidas.**
⚠️ **TC-190, TC-191 Y TC-196 NO SE PUDIERON DIAGNOSTICAR, Y LA PREMISA DE LA ORDEN NO SE
REPRODUJO** (**L24-d**): los tres fallan por **su propio denominador declarado** —«hace falta un
cineloop real del pendrive · no se encontró: quedó SIN verificar»— porque **`DISK_IMG` no está
montado** en esta máquina y no hay ninguna imagen de disco del pendrive en el equipo. Sin el disco
esos tres casos **no prueban nada y no son cobertura**. La orden dice que fallan igual contra la base
«con el pendrive montado»: para bisecar eso **hace falta el disco puesto**.

**COBERTURA: TRES casos nuevos, TC-1134 a TC-1136**, uno por tarea con código nueva, cada uno con su
denominador y su control negativo —que la barra de calidad **siga** superponiéndose al tacho, que
tocar la **imagen** siga abriendo el visor, que sin nada medido la ✕ **no** pregunte, y que ni una
fija normal ni un cine de varios cuadros ni un puente 1.4.0 activen el aviso—. **OCHO casos
adaptados**, cinco con su condición **invertida**: TC-978 (E1), TC-980 (A1), TC-992 (C3), TC-1126
(DENOM C), TC-1109 (B4 y D2), TC-1105 (C1, C2 y C3), TC-1101 (C5 y C5b) y TC-249 (su denominador).
⚠️ **Y TC-1109 (B4) AFIRMABA ALGO QUE PASABA POR SUERTE**: «el botón fijo se ve en las CINCO
pestañas» era cierto sólo porque en esa escena la tira no se había pintado todavía. Hoy exige las
pestañas donde el renglón **no** está a la vista **y** que en ninguna se vean los dos.

⚠️ **Y LA SUITE COMPLETA DESTAPO UN NOVENO CASO QUE MI CENSO NO VIO, Y ERA MIO: TC-1134 PASABA
1/1 AISLADO Y SALIA ROJO EN SU LOTE 26.** El diagnóstico no se parecía a su causa —`recibe=BDI` y
`alcanzable 0/0` sobre un producto que se porta bien—, así que se midió la **cadena de ancestros**
de lo que recibía el toque en vez de leerlo, y eran **DOS** overlays, uno detrás del otro:
`BDI < DIV < DIV#clnkb-ver`, el **visor de la bandeja** de CeiboLink, que **TC-1136 abría y no
cerraba** —la regla que TC-955 pagó con el panel de Evidencia—; y, **después**, `DIV#clnkav-ov`,
el cartel de CeiboLink, con `_clnkAvisoAbierto` todavía en `true`.
⚠️ **CERRARLO A MANO NO ALCANZABA Y EL ORDEN TAMPOCO**: los dos cierres de visor llaman a
`_clnkPrevDestapar`, que lo **repone**, así que el cartel se cierra **después** del visor y no
antes; y lo que lo reabría era el **SONDEO** —parar el temporizador tampoco alcanza, porque un
turno ya en vuelo sigue su curso, que es lo que **TC-847** dejó escrito—. Hoy TC-1136 cierra lo
que abre y **TC-1134 apaga el módulo mientras mide** y lo repone en su `finally`. **Ninguna
condición se aflojó**: el caso quedó **más fuerte**, porque ya no depende del estado que le deje
el de al lado. **Lote 26 rehecho entero con el archivo de casos final: 19/19.**

**28/28 MUTACIONES DIRIGIDAS MUERTAS** con el archivo de casos **FINAL**, en un worktree y
**nunca** sobre el vivo, con el md5 del vivo **idéntico** antes y después (`d751bfc1`), **cero
sobrevivientes y cero que no corrieran**, y las **28 anclas verificadas ANTES** de correr. Al
menos **dos por tarea**, y **ocho no revierten nada: la aplican DE MÁS**, porque las condiciones
que las matan son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ CUATRO SOBREVIVIENTES Y DIJERON TRES COSAS DISTINTAS.** **Tres huecos
reales**, cerrados con condiciones nuevas y **sin aflojar una sola mutación**: el rojo de la ✕ del
PDF se comparaba contra el fondo del **tacho**, que `imgRender` pudo haber sacado del documento
—y `getComputedStyle` sobre un nodo suelto devuelve cadenas **vacías**, así que daba «distinto»
siempre—; nada medía que la ✕ de descarte sea **hermana** y no hija del botón, que es la
invariante de **L24-e**; y la miniatura de la vista previa se contaba sobre el cuerpo **entero**,
que las otras dos celdas de la escena ya satisfacen. **Y una mal escrita**: colgaba un oyente del
**propio** botón en fase de burbuja, y el delegado de `_imgPdfCablear` corre en **captura** con
`stopPropagation()`, así que no podía dispararse nunca — reapuntada al manejador delegado.
⚠️ **Y UNA QUINTA SOBREVIVIÓ AL SEGUNDO BARRIDO POR ESTAR MAL DECLARADA**: la 16 apuntaba a
**TC-1109**, que es el caso de la tanda 22 y mide **cuál** de los dos botones se ve, no de quién
es hija la ✕. Reapuntada a **TC-1135** y vuelta a correr sobre el **mismo** `index.html`: muerta.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin
huérfanos nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base
exacta, medido con la máquina sola —y ninguno es de este lote: son los `input.ind-chk` de 15×15 px
de los acordeones de Evidencia, que es el **M5-n** que decide el médico—.
⚠️ **El único hallazgo de `check_backticks.py` son los CUATRO de `scripts/_probe_aj2.mjs`**,
preexistente, sin tocar y con sus acentos graves a propósito.

**LAS CAPTURAS QUE LA ORDEN PIDE, EN EL CHROME DEL SISTEMA** (`scripts/_probe_l24_caps.mjs`, a
1190 px, con ocho celdas sembradas y **sin un dato de ningún paciente**): la grilla de Imágenes a
**90, 120 y 180 px** de celda —con la pastilla «✓ PDF» / «＋ PDF» arriba a la izquierda, el tacho
🗑 rojo arriba a la derecha, **cero** solapes y la barra de calidad debajo— y el renglón
**«🎞️ Visor abierto · 1 vista»** con su ✕ al lado, **hermana** y sin solaparlo.
⚠️ **Y LA TIRA DE LA BIBLIOTECA HAY QUE PINTARLA**: `#img-visor-slot` lo emite `cineStripRender`,
así que sin llamarla el botón del renglón **no tiene dónde vivir** y la sonda medía sobre un
denominador vacío —`renglonVisible:false` sobre un producto que se porta bien—.

**LA SUITE COMPLETA: 1115/1144**, en **VEINTISÉIS** lotes cubriendo los **1144 casos distintos**
—contados con el patrón completo del id, **cero duplicados**—, en UNA sola pasada sobre el árbol
ya sellado, con los **1144 ejecutados**, **ningún lote cortado por tiempo** y el md5 de
`index.html` **idéntico** antes y después (`d751bfc1`).
⚠️ **EL PENDRIVE `DISK_IMG` NO ESTABA MONTADO**, así que los **DIECIOCHO** casos que dependen de
él —TC-181 a TC-197 y TC-1004— **NO PRUEBAN NADA** en esta corrida y no son cobertura. Ninguna de
las siete tareas toca ese camino, así que lo que queda sin verificar es lo que ya estaba cubierto
antes; y es la misma razón por la que **L24-d** no pudo bisecar TC-190, TC-191 ni TC-196.
**Los ONCE rojos restantes están TODOS en la línea base que la orden declara**: TC-376, TC-406,
TC-1000, TC-557, TC-562, TC-706, TC-899, TC-900, TC-957, TC-958 y TC-551. **Ningún rojo nuevo**, y
**TC-249 salió VERDE**, que es lo que la TAREA 6 cerró.
**Los tres casos nuevos caen 0/3 contra `8dc59fc`** con el archivo de casos **FINAL** —TC-1134 por
**siete** condiciones y los otros dos por su denominador declarado— y **ninguno por excepción**.

**Lo declarado, en `docs/PENDIENTES.md` → L24-a a L24-f**, con **doce** entradas cerradas: L19-d,
L20-k, L20-l, L21-c, L21-d, L21-f (en parte), L22-a, L22-b, L22-c, L22-d, L22-f y L22-m. El mapa, en
`docs/mapa/l24-tacho-visor-cine-auricula.md`; las fichas, en `docs/mapa/tests-fichas-1134.md`; la
fuente con su regla de folio y sus dos frases literales, en `docs/fuentes/FUENTES.md` → «El lote 24»;
los pasos de prueba, en `docs/GUIA_PRUEBA_L24.md`; las sondas, en `scripts/_probe_l24_t1.mjs` y
`scripts/_probe_l24_t2.mjs`, cada una con su cuerpo aparte; el barrido, en `scripts/_mut_l24.py`; el
insertador de casos con su guardián, en `scripts/_casos_l24.py`.

**El lote 23 (2026-12-02) — la tarjeta «Datos para el ecógrafo» en dos bloques, el panel
«Comprobar la conexión» y los cuatro «?» de ayuda.** CUATRO tareas y CUATRO commits. Sello
**`v20261202-0836`**, md5 **`77180be4`**, **202.300** líneas. Línea base **`8913fe4`**, el cierre
del lote 22 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

Cierra los **tres pedidos que faltaban** del contrato 1.5 de CeiboLink —§Q1, §Q2 y el pedido 4 del
handoff—; el pedido 3, el aviso del cine, lo cerró el lote 21. **L21-e queda CERRADO.**
**De dónde sale:** la prueba del **30/11/2026** en el hospital. Configurar el cable llevó **una
hora** porque los números hay que saberlos de antemano, y cuando no llegaba nada el síntoma era
siempre el mismo —una lista vacía— sin forma de saber por qué.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad y
cero bandas. **CERO** `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`,
claves y contraseñas nuevos; **CERO** `<input>`, `<select>` y `<textarea>` nuevos, así que **cero
campos guardados nuevos** y las **457** columnas quietas **por construcción**; y **CINCO ids nuevos**,
los cinco con prefijo `cfg-` —que es lo que los deja fuera del censo del estudio y del Excel por las
DOS listas a la vez— y **ninguno** cayendo en ninguno de los **35** barridos destructivos por sufijo
o prefijo, verificado uno por uno. **Esta tanda no escribe en el informe, el EN SUMA, el PDF, el PPT
ni el Laboratorio.**

⚠️ **UNA PREMISA DE LA ORDEN SE DIO VUELTA, Y CAMBIÓ QUÉ HABÍA QUE HACER.** «El mecanismo de versión
del lote 21 se decide por el número menor de `GET /v1/estado`» es **falso para EcoSmart**: ese lote
**no usó ninguna compuerta de versión** —usó la **comparación estricta de los campos nuevos**, que es
más robusta y está documentada con su motivo— y el comparador por número menor **sí** existe, pero
en el **conector falso** (`scripts/_conector_falso.mjs`, la función `menor`), que es **otro
programa**. En EcoSmart lo único que había era `_clnkVersionVieja`, que compara el **prefijo
`'1.0.'`** y contesta otra pregunta. **Hubo que escribir el comparador**, y queda como un solo
dueño: `clnkVerNum` → `_clnkVerNum` → **`clnkEs15()`**.
⚠️ **SE COMPARA EL NÚMERO MENOR Y NO LA CADENA**, y es lo que decide si esto sirve: §7 dice que
`'1.5.0'` y `'1.5.1'` implementan los dos el contrato 1.5, y **ya hay dos puentes 1.5 publicados**
—con una comparación de texto, el **1.5.1**, que es el que el médico va a instalar, quedaría afuera
de todo lo que esta tanda agrega—. Lo mide la mutación 36.
⚠️ **Y `_clnkVersionVieja` NO SE DERIVA DEL NUEVO, aunque la cuenta casi coincida**: difieren en un
borde —la cadena `'1.0'` sin tercer componente— y cambiar la conducta de un camino maduro, que leen
el pintado de la conexión y la fila de cada equipo, para ahorrar tres líneas no vale. **Son dos
lectores de la versión con dos preguntas distintas**, y queda dicho que son dos. **FALLA CERRADO**:
sin versión, con una que no se entiende o con el conector sin contestar, nada nuevo se dibuja ni se
pide. **`clnkPedir` sí era el dueño único de los pedidos, y se reusó.**

**TAREA 1 · LOS DOS BLOQUES, Y LA CONFUSIÓN QUE CIERRAN ESTÁ MEDIDA.** Hasta esta tanda la tarjeta
mostraba **cinco números en una sola fila de chips** sin decir cuál va en cuál menú, que es lo que
§Q1 describe como «un solo bloque con cinco números es lo que ya hay». Hoy hay **«La dirección del
ecógrafo»** —dirección, máscara y puerta, con la nota del puente— y **«Adónde manda el ecógrafo»**
—la dirección de **esta** computadora, el puerto y el nombre—, cada uno con su botón de copiar que
pone **un renglón por dato con su rótulo**.
⚠️ **VAN POR DIRECCIÓN Y NO UNA VEZ, y lo decide el contrato**: `ecografo` y `destino` viven
**dentro** de cada elemento de `direcciones`, así que con el cable y el Wi-Fi son **dos pares**,
cada uno con su rótulo y **su propia calle**. §Q1 y el handoff lo dicen con todas las letras: el
puente **no puede** saber cuál de dos cables va al ecógrafo, y «equivocarse le hace perder una tarde
al médico». Una página que eligiera por él acertaría a veces, **y un acierto y un error se leen
igual**. Medido: dos secciones, **1+1** bloques cada una, rótulos `cable` y `Wi-Fi`, y las dos
sugerencias en **su** calle —`192.168.50.11` y `10.20.30.41`—.
⚠️ **LA FILA DE CHIPS DE ARRIBA NO SE TOCÓ.** Lo de abajo se **agrega**: los chips son el inventario
de la computadora —y hay cuatro casos de la batería que los miden— y los bloques son la instrucción
de qué escribir en cada menú.
**Con `ecografo` en `null` el primer bloque NO se dibuja Y SE DICE POR QUÉ**, con el motivo que
corresponde en los **dos** casos que esta página puede distinguir sola —la **169.254** por su
prefijo y la **máscara** que falta por el campo de al lado—; el **tercero** de §Q1 —una calle sin
lugar para dos máquinas— **no se puede derivar sin la máscara en la mano**, así que cae en el texto
general y **no se afirma de más**. **`destino` SÍ va en esos casos**, que es lo que el contrato dice
textualmente: no depende de la máscara.
**`enlace` tiene TRES estados y sólo uno apaga**: `false` **apaga**, `null` **no apaga nada** —no se
pudo averiguar no es un «no»— y **apagada queda legible y copiable**, porque una dirección sin
enlace puede ser la buena con el cable todavía sin enchufar.
⚠️ **LOS TRES CAMPOS NUEVOS ENTRAN A LA FIRMA ANTI-REPINTADO**, y sin eso los bloques se quedarían
con lo de antes: un cambio que **sólo** toque `ecografo` —el técnico le fija una dirección al cable y
la sugerencia pasa a existir— no se vería hasta el próximo cambio de otro campo.
⚠️ **EL BOTÓN REUSA `data-clnk-copiar` Y SU MANEJADOR DELEGADO**, que es el único que esta app tiene
para copiar. Lo único nuevo es `data-clnk-copiar-rot`: ese manejador mete el **valor copiado** en el
toast, y un bloque de tres renglones ahí adentro es un toast de tres renglones. **Sin el atributo,
los cuatro usos de antes de esta tanda siguen igual.**

**TAREA 2 · EL PANEL, Y SU MITAD MÁS IMPORTANTE.** Los **seis** pasos en el orden recibido, con su
resumen arriba, su detalle en chico y las viñetas **sólo** donde no están vacías; el trabado
destacado. **Y el `no_se_sabe` se dibuja con un «?» gris**: **no** es la cruz, **no** lleva su color
y **se cuenta aparte** —«4 de 6 bien · 1 falta · 1 no se pudo medir»—. El handoff y el contrato lo
subrayan con el mismo argumento medido: una cruz ahí manda al médico a arreglar algo que **puede
estar perfecto** —el firewall en Mac y los intentos de conexión vistos desde afuera del programa— y
un ✓ le esconde justo el dato que falta. Lo miden las mutaciones 15, 16 y 17.
⚠️ **UN ESTADO QUE EL CONTRATO NO DECLARA SE DIBUJA COMO «no se pudo medir» Y NO COMO FALLA**: el
contrato declara tres, pero una versión futura puede agregar un cuarto, y el lado seguro es el que
no afirma. Es la misma forma con que `clnkFmtDe` trata un formato que no conoce.
⚠️ **LOS TEXTOS SON DEL PUENTE Y VAN POR `textContent`**, no reescritos: los escribió quien **sabe
qué se midió**, con los números de esta computadora adentro. Y es **por seguridad y no por
prolijidad**: ahí viajan nombres de equipo —el AET que el ecógrafo manda— y direcciones. Medido con
una nota, un detalle y una viñeta que traen `<b>` y `&` adentro: se ven **literales** y **cero**
elementos inyectados.
⚠️ **CERO PEDIDOS AUTOMÁTICOS**, medido **envolviendo `fetch`** y esperando **nueve segundos** —dos
vueltas del sondeo de cuatro—: **cero** pedidos, y apretando el botón **uno**. Lo que el panel mide
no cambia cuatro veces por minuto, y una ruta con token pedida sola es tráfico que el médico no
pidió.
**El botón está en la cabecera Y en el cartel de «CeiboLink no responde»**, que es donde el handoff
lo pide. ⚠️ **Y SÍ SIRVE AUNQUE EL CONECTOR NO CONTESTE**: el navegador da el **mismo** error si el
programa está apagado y si algo lo bloquea, y el permiso de red local negado es el segundo caso.
Los **tres** fallos tienen su mensaje: el **404** dice que la trae una versión más nueva, el **401**
que falta vincular —que es **uno de los seis pasos**, así que decirlo contesta la mitad de la
pregunta— y la red nombra **las dos** causas.
⚠️ **SU CONTENEDOR ES PROPIO Y ESTÁTICO**, y no es una preferencia de maquetado: los dos que esta
tarjeta ya tiene **se vacían** en cada repintado, y el sondeo repinta cuatro veces por minuto —el
panel se habría borrado solo mientras el médico lo lee—. Es la línea que ECO-CONECTOR-1 pagó.

**TAREA 3 · LOS CUATRO «?».** El ping, el código, la cuarentena y la puerta de enlace, con los textos
del mapa de problemas del conector **reescritos en criollo y en descriptivo**: medido, **cero**
apariciones de nueve formas de nombrar una guía, una sociedad o un documento. Usan el mecanismo que
la app ya tiene —`data-vinfo` + `vInfoClic`, con el helper `_clnkGlobo`— así que heredan su tarjeta,
su cierre con Escape y su área táctil de 44 px, y **ninguno lleva `title`**, que es la regla de
TC-500 (A3). `VINFO` pasa de **173 a 177**.
⚠️ **EL DE LA CUARENTENA VA EN LAS DOS RAMAS DE `_clnkFilaGrupo`, POR UN AYUDANTE Y NO COPIADO, Y
LO DESTAPÓ LA SONDA**: los botones de «Permitir» se dibujan en **dos** lugares de esa función —con
una sola dirección en la línea de arriba, con varias en la línea de **su** dirección— y el globo
tiene que estar en los dos. Va **antes** de «Permitir», que es la respuesta.

**TAREA 4 · LA COMPUERTA, Y CONTRA UN PUENTE 1.4.0 NO CAMBIA NADA.** Medido con el denominador
puesto —hay una fila de equipo pendiente, o sea un lugar **donde el globo se dibujaría** con un
puente 1.5—: **cero** bloques nuevos, **cero** panel, **cero** de los cuatro «?», los **cinco** chips
de siempre intactos y **cero** pedidos a la ruta nueva **ni apretando el botón a mano** —lo **dice**
y nada más—. Con la **1.5.1**, todo eso sí.

⚠️ **TRES DEFECTOS PROPIOS QUE DESTAPARON UN CASO MADURO Y LA SONDA, Y LOS TRES SE ARREGLARON EN EL
PRODUCTO.** (1) La primera versión dejaba dos de los «?» **escondidos** con `display:none` y
**TC-535 salió rojo**: ese caso exige que todo globo con la clase `vinfo-btn-44` mida **44×44** y no
tape a ningún vecino, y un botón escondido mide **0×0**. El caso **tiene razón** —un área táctil de
cero no es un área táctil— así que los dos **se crean y se destruyen** en su ranura; con eso
**TC-535 pasa sin adaptarlo** y la compuerta quedó **más fuerte**: decide si el nodo **existe**, o
sea que contra un 1.4.0 no hay nada nuevo en el documento **ni escondido**. (2) El del **código**
seguía midiendo 0×0 **estando vinculado**, porque su ranura vive dentro de «Vincular este
navegador», que `clnkRender` esconde en cuanto hay token: hoy se crea **sólo cuando su bloque se
ve**, que además es su semántica. (3) **EL CONTRASTE**: en **tema claro** el ✓ verde sobre el fondo
del panel daba **3,44:1**, por debajo del 4,5 que esta casa exige —el mismo defecto que MEDIR-2
encontró en el selector de Deformación y por la misma causa—. Se reusa **`_medColorLegible`**, el
dueño que esa tanda dejó escrito, **derivando al pintar y no en la constante**: el peor caso pasa de
3,44 a **4,62 de día y 4,94 de noche**.

**COBERTURA: SIETE casos nuevos, TC-1127 a TC-1133**, uno por comportamiento, y los siete caen
**0/7 contra `8913fe4`** con el mismo archivo de casos y sólo el `index.html` distinto, **por
condición y CERO excepciones** —leído motivo por motivo—. **DOS casos adaptados**: **TC-471** y
**TC-500**, el conteo de globos (173 → **177**), los dos exigiendo **dos** de las cuatro claves
nuevas **por nombre** para que el conteo no pase sólo por el número, y los dos cayendo también
contra la base. **TC-502 y TC-535 pasan en los dos árboles y se declara**: ninguno se tocó —el
primero ya pasaba y el segundo pasa porque el defecto se arregló en el producto—.

**41/41 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después, **cero sobrevivientes y cero que no corrieran**, y las **41
anclas verificadas ANTES** de correr. Al menos **seis por tarea**, y **cuatro no revierten nada: la
aplican DE MÁS**, porque las condiciones que las matan son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ CUATRO SOBREVIVIENTES Y LAS CUATRO ERAN HUECOS REALES**, cerrados con
**siete** condiciones nuevas y **sin aflojar una sola mutación**: el rótulo del **encabezado de
sección** —el rótulo está en **dos** lugares y la condición medía sólo el del título del bloque—;
un **estado que el contrato no declara**, que ninguna escena traía; una **viñeta con marcado
adentro**, que es otra puerta distinta del detalle; y los dos «?» de ranura, cuya condición medía
**visibilidad** y pasaba igual porque sus contenedores están escondidos por **otra** razón —hoy
exige que el nodo **no exista**, que es lo que el producto garantiza y es más fuerte—. Y una
**quinta** sobrevivió al barrido siguiente: **nadie medía el contraste** —eso lo veía sólo la sonda
de dos motores—, así que TC-1130 ganó una condición que **siembra el tema claro** —el tema donde
fallaba— y mide los tres símbolos con los dos dueños que la app ya tiene.
⚠️ **Y EL PRIMER BARRIDO NO SE INFORMA PORQUE CORRIERON DOS A LA VEZ SOBRE EL MISMO WORKTREE**: el
`nohup` que creí muerto —su log quedó en cero bytes, que es la trampa que esta casa documenta—
**seguía vivo**, y uno mataba el Chrome del otro: una mutación se coló 900 s y el log salió
mezclado. Es exactamente lo que PR8 pagó. Se mataron los dos, se limpió el worktree, se verificó
que no quedara ninguno y se corrió **uno**.

**CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1440, 1280, 1000 y 390 px × los
dos temas **reales**, puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda: ocho
«día» y ocho «noche»), con **UNA sola firma de estructura por (motor, ancho)** y **CERO errores de
consola y de página en los dos motores**: las **dos** secciones con sus **cuatro** bloques, los
cuatro **dentro** de la pantalla, el botón de comprobar en **44 px** y dentro, los **seis** pasos con
`✓✓✓?✗✓` y los seis dentro, el conteo palabra por palabra, los globos en **44×44**, **cero** textos
recortados y **cero** desplazamiento horizontal del documento. El bloque mide **538 / 470 / 330 /
276** px.
⚠️ **EL TEMA DE ESTA APP NO ES `prefers-color-scheme`**, y la sonda lo pagó: es la clase
`light-mode` que `loadTheme()` pone en **`documentElement`** —no en `body`— leyendo `ett_theme` con
los valores **`light`** y **`dark`**. La primera corrida midió **dos veces el tema oscuro**, que es
el hallazgo de método que PANT-34 dejó escrito.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin
huérfanos nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base
exacta —y ninguno es de este lote: son los `input.ind-chk` de 15×15 px de los acordeones de
Evidencia, que es el **M5-n** que decide el médico—.

**LA SUITE COMPLETA: 1128/1141**, en **VEINTISÉIS** lotes cubriendo los **1141 casos distintos**
—contados con el patrón completo del id, **cero duplicados**—, en UNA sola pasada sobre el árbol ya
sellado, con los **1141 ejecutados**, **ningún lote cortado por tiempo** y el md5 de `index.html`
**idéntico** antes y después (`77180be4`). **El pendrive `DISK_IMG` estaba MONTADO**, así que los
dieciocho casos que dependen de él **sí** verifican.
**Los TRECE rojos están TODOS caracterizados y NINGUNO es de este lote**: **diez** son los que la
orden declara —TC-376, TC-406, TC-1000, TC-557, TC-562, TC-706, TC-899, TC-900, TC-551 y TC-249
(L20-k)— y los **tres** restantes —**TC-190**, **TC-191** y **TC-196**— caen en el rango
**TC-181 a TC-197** que esa misma lista nombra **y además fallan IDÉNTICO contra `8913fe4`**, con las
**mismas** condiciones y con el mismo archivo de casos y sólo el `index.html` distinto: son
**preexistentes**, del panel monoplanar del Simpson, y esta tanda no toca ese camino.
**Ningún rojo nuevo**, y los siete casos nuevos y los dos adaptados en verde. **TC-957 y TC-958, que
la orden lista como conocidos, salieron VERDES.**
⚠️ **Y EL ÚNICO HALLAZGO DE `check_backticks.py` ES PREEXISTENTE Y NO ES DE ESTE LOTE**:
`scripts/_probe_aj2.mjs`, sin tocar, con sus cuatro acentos graves a propósito.

⚠️ **CINCO TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios**, por **cuadragésima tercera** tanda seguida: **dieciocho** veces, y lo que las cazó
fue el **guardián** que cuenta dos por caso y **aborta antes de escribir** —abortó de verdad, tres
veces—. (2) **La barra invertida no sobrevive al template literal**: un `\n` escrito en el cuerpo de
un caso llega como un **salto real** dentro de una cadena de una línea y el caso entero cae con
«Invalid or unexpected token»; se cerró **no usando ninguna**, con `String.fromCharCode(10)`. (3)
**Las secuencias `\uXXXX` no emparejan donde el archivo trae el carácter real**: cinco anclas del
barrido daban **x0**, que se lee igual que «no hay nada que mutar» —es para esto que las anclas se
verifican antes—. (4) **Dos barridos a la vez**, arriba. (5) **Una nota insertada sin sus
delimitadores de comentario** dentro de los argumentos de una llamada, que tiró dos casos maduros
con un `SyntaxError`.
⚠️ **Y DOS DENOMINADORES VACÍOS PROPIOS, los dos corregidos antes de creerle a la medición**:
`VINFO` **no está en `window`** —es un `const` de nivel de script y se alcanza por su **nombre
pelado**, la misma trampa que `_cm3d` ya documenta—, así que la sonda daba los cuatro globos «no
registrados»; y `equiposDe(1)` trae **sólo el autorizado**, así que el «?» de la cuarentena no tenía
fila donde vivir y su cero no probaba nada.
⚠️ **Y UN BLOQUE DE LA SONDA HUBO QUE MOVERLO AL FINAL**: el que mide el **401** deja EcoSmart
**desvinculado** —un 401 hace que la app **borre** el token, que es lo correcto y hay un caso que lo
fija— así que en el medio contaminaba todo lo que venía después.

Lo declarado, en **L23-a** a **L23-i** —con **L21-e CERRADO**—; el mapa, en
`docs/mapa/l23-datos-ecografo-comprobacion.md`; las fichas, en `docs/mapa/tests-fichas-1127.md`
—**archivo propio**, porque `tests-punteros-tandas.md` pesa 36.353 B y **ya cruzó** el techo—; el
puntero, en `docs/mapa/ceibolink-panel.md` —medido **antes** de escribirlo: 23.056 B—; las dos
fuentes del conector, en `docs/fuentes/FUENTES.md` → «El lote 23»; los pasos de prueba **contra el
puente real**, en `docs/GUIA_PRUEBA_L23.md`; el barrido, en `scripts/_mut_l23.py`; las sondas, en
`scripts/_probe_l23.mjs` y `scripts/_probe_l23anchos.mjs`, **cada una con su cuerpo aparte**.

## Procedencia — dónde está el origen de cada regla

Cada bloque de arriba sale de una sección del historial. Títulos exactos para `grep`:

| Bloque de este archivo | Encabezado en `docs/historial/CLAUDE_historial_2026-10-01.md` |
|---|---|
| Arquitectura, tamaño, Semgrep y sus tres formas de leer de menos | `## Arquitectura` |
| Panel de Evidencia · numeración y clase/nivel | `### Tres reglas del mecanismo` |
| Panel de Evidencia · sub-bloques de una sección | `docs/mapa/panel-evidencia.md` → `### Sub-bloques de una sección` |
| Panel de Evidencia · bibliografía por sección | `### Bibliografía POR SECCIÓN — DECISIÓN DE MAICOL, 2026-09-29 (revierte las reglas 1 y 2)` |
| «Verificada» = texto completo | `### Bibliografía de IM primaria y EM nativa — lo verificado y lo que NO (2026-09-30)` |
| Reportar y no corregir contenido clínico | `### ⚠️ TRES COSAS QUE LA FUENTE PRIMARIA DESMIENTE — REPORTADAS, NO CORREGIDAS` |
| `ecosmart` no es bibliografía; banda sin cita | `## Etapa A (tanda 3) — el panel de EM aplica` … `para el AVm por continuidad (2026-10-01)` |
| El informe firmado no lleva citas | `### Sobre agregar una línea al informe: la recomendación es NO` |
| Scripts, suite, umbral por los dos lados, mutación | `## Antes de cada push — dos scripts` · `#### Un suite que no sabe fallar no sirve` |
| Qué no tiene cobertura automática | `#### Qué queda sin cobertura` |
| Función diastólica: las dos superficies, la Figura 3 y el desfase del cuadro | `docs/mapa/diastolica.md` |
| Backticks en el cuerpo de un caso | `### ⚠️ Y EL ACENTO GRAVE ME LO COMÍ DOS VECES EN LA MISMA SESIÓN` |
| Scorer de mutaciones y el `RESULTADO` | `### ⚠️ MI PROPIO ARNÉS DE MUTACIONES TENÍA EL DENOMINADOR MAL, Y REPORTÓ 7 FALSOS «SOBREVIVIÓ»` |
| Pendrive `DISK_IMG` | `### [CERRADO 2026-09-30] Cobertura: las catorce mutaciones mueren` (salvedad del denominador) |
| `cdp.mjs` que no sale; el 200 antes del `readFile` | `## Mitral: bandas de plausibilidad en los votantes de IM (2026-09-29)` (dos trampas de instrumentación) |
| Medir con una mutación aplicada | `### ⚠️ MEDIR EN PARALELO CON UNA TANDA DE MUTACIÓN DA UNA MEDICIÓN FALSA Y PLAUSIBLE` |
| Snapshot que deshace ediciones | `### ⚠️ EL ORIGINAL INGLÉS DIO VUELTA UN HALLAZGO, Y UN REPORTE MÍO FUE FALSO (2026-09-30)` |
| Offsets de folio y la traducción española | la misma, más `### Las tres fuentes, leídas en texto completo y contra el pie impreso` y `### Páginas de la edición inglesa, que reemplazan a las de la traducción` |
| Guión de fin de línea; tablas que son imágenes | `### Dos trampas de método de esta ronda` |
| Línea base, TC-223, push bloqueado, puerto 22 | `## ⏸️ ESTADO: cierre de la mitral — tanda 3 en curso (2026-10-01)` y `CEIBO_SESSION.md` histórico |
| Estudios guardados: no se migran | `### Estudios ya guardados: NO se migró, y esto es lo que hace cada camino (medido)` |
| Round-trip de Excel | `### El round-trip de Excel está verificado — y por qué NO es tautológico` |

**Reglas que NO entraron acá y viven solo en el historial** (buscar por su título):
`## Trampas` — las ~150 trampas de API y de código de la app, una por encabezado `###`;
`## Tests de regresión`; `## Rangos de importación`; `## Deuda conocida sin resolver`;
`## LECCIONES APRENDIDAS — 14/09/2026`; `## Hallazgos de auditoría verificados como FALSOS
(2026-09-09)`. Antes de reabrir un hallazgo viejo por número de línea, mirar qué hay HOY en esa
línea: el archivo creció y un informe de auditoría viejo apunta a otro archivo
(`### Un hallazgo de auditoría por NÚMERO DE LÍNEA apunta a otro archivo`).
