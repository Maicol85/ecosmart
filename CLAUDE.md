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
  sin frameworks. Hoy **14,51 MB / 201.621 líneas**, medido con `wc -c` y `wc -l` el 2026-12-02 al cierre del **lote 22** (el Simpson LEAN, el volumen de la AI y los treinta y tres pares declarados), sobre el árbol ya sellado: sello **`v20261202-0341`**, md5 **`ff78b6dd`**.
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

**El lote 20 (2026-11-30, cerrado el 2026-12-01) — el visor que se oculta sin perder nada, los
dos accesos de vuelta, maximizar desde la barra y los textos del strain auricular.** CUATRO tareas
y SEIS commits —los tres del código y la cobertura que la pausa dejó (`2834645`, `143b13d`,
`8b0b1d2`) más los de este cierre—. Sello **`v20261130-2059`**, md5 **`738b28e5`**, **200.721**
líneas. Línea base **`2e19391`**, el cierre del lote 19 y a la vez `origin/main`.
**Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad y
cero cálculos. **CERO** `eval(`, `new Function`, `fetch(`, `iframe`, `localStorage`, claves y
contraseñas nuevos; **CERO** `<input>`, `<select>` y `<textarea>` nuevos, así que **cero campos
guardados nuevos** y las **457** columnas quietas **por construcción**; y **UN** solo `innerHTML`,
que recibe **la cadena vacía** o un marcado armado **sólo con literales de este archivo**.
**EL CENSO, MEDIDO EN EL NAVEGADOR EN LOS DOS ÁRBOLES, con su detector de que son dos** —dice NO
en `2e19391` y SÍ en el vivo—: con el visor **cerrado**, **1322** controles con id, **812**
`input[id]`, **297** `select[id]`, **29** `textarea[id]`, **381** claves de `LAB_XLS_MAP` y
**173** globos, los seis **idénticos a los dos lados**. Lo que suma son **dos `<button>` sin
campo**: con el visor abierto **+1** (`cine-hdr-cine-fs`, la TAREA 3) y con la sesión oculta **+1**
más (`cine-volver-fijo`, la TAREA 2), o sea 1358 → **1359** y 1359 → **1360**, con los campos en
**814/297/29 a los dos lados**.
⚠️ **Y EL PRIMERO TERMINA EN `cine-fs`, QUE ES UN SUFIJO CON BARRIDO, Y ES A PROPÓSITO**:
`cineFsSync` recorre `#cine-ov [id$="cine-fs"]` para poner el `aria-pressed` y el `title` de
**todos** los botones de pantalla completa, así que éste entra ahí sin una segunda lista; ese
barrido **no es destructivo** —escribe atributos y dibuja el icono— y lo único propio del botón es
su rótulo de texto. Verificado contra los **35** barridos por sufijo o prefijo del archivo (26
`id$=` y 9 `id^=`), uno por uno.

⚠️ **LA PAUSA DECÍA «LO QUE FALTA ES MEDICIÓN, NO TRABAJO», Y ESO RESULTÓ FALSO: LA BANDA DESTAPÓ
ONCE REGRESIONES DE COBERTURA QUE NADIE HABÍA VISTO.** La pausa declaró los cinco casos nuevos en
verde y el barrido en 32/32, pero **la banda no se había corrido ni un lote**, así que ninguna de
las once adaptaciones que el lote 20 obliga estaba hecha. Las once se midieron **de las dos formas
que esta casa manda** —aisladas en el árbol vivo y aisladas contra `2e19391` con el **mismo**
archivo de casos y sólo el `index.html` distinto—: **catorce de los diecinueve rojos fallaban
también aislados**, y de ésos **once pasaban en la base**, o sea eran del lote.
**Diez quedaron cerrados y UNO queda abierto y declarado** (TC-249 → **L20-k**).

**LAS ONCE, EN TRES CLASES, Y CADA UNA CON SU MOTIVO ESCRITO DONDE VIVE LA CONDICIÓN.**
· **TRES usaban cerrar para montar escena** —**TC-188**, **TC-234** y **TC-249**—: su propio
  comentario decía que cerraban «para que la condición mida lo que dice», y desde la TAREA 1 cerrar
  **OCULTA**, así que el visor seguía vivo. Hoy **DESCARTAN**. Lo que cambia es cómo se arma la
  escena, no qué se afirma: **ninguna condición se aflojó**.
· **SEIS afirmaban lo que cerrar hacía** —**TC-182** (los MB del cineloop), **TC-196** (la medición
  de la vista A), **TC-204** (el grupo de la barra), **TC-206**, **TC-207** (las miniaturas) y
  **TC-270** (el bitmap, el rótulo y el envoltorio)—, y quedaron **INVERTIDAS midiendo LAS DOS
  mitades**: cerrar conserva **Y** descartar libera. Así fallan por los dos lados y **lo que
  protegían sigue protegido, por la otra puerta**.
  ⚠️ **TC-206 QUEDÓ MÁS SEGURO Y NO MÁS DÉBIL**: afirmaba que tras «Nuevo estudio» la sesión
  **sigue viva** en memoria y queda **caduca**, y lo que impedía la fuga al paciente siguiente era
  esa marca. Desde la TAREA 1 ese gesto **descarta**: lo que no está no se puede filtrar. Su
  segunda condición se **retiró declarada**, con sus **tres** sucesoras —que la sesión se suelte,
  que una sesión caduca no escriba el campo (el mecanismo de época sigue ejercido) y que el campo
  quede vacío—.
  ⚠️ **Y EN TC-270 LOS DOS CONTROLES SE MIDEN TRAS CERRAR Y NO TRAS DESCARTAR**, que lo destapó la
  medición: descartar **desmonta** la vista B, así que medirlos después daría rojo sobre la
  conducta correcta. Lo que esos controles afirman —que la vista sigue montada y que lo medido no
  se pierde— es exactamente lo que **cerrar** hace.
· **TRES son un CONFLICTO DE ÓRDENES, no un defecto** —**TC-204** (los tres pasos del ciclo),
  **TC-1077** y **TC-1088**—, y es la **TERCERA** vez que ese mismo texto del LARS cambia de lugar
  por decisión del médico: el **GRUPO F6 del lote post-PR13** lo puso **en la columna**, el **lote
  14 (TAREA 4)** lo mandó **al globo** *por orden expresa* —y **L14-e** lo declara con esas
  palabras—, y la **TAREA 4 del lote 20** lo **devuelve a la columna**. Las condiciones que hubo que
  invertir son justamente las que el lote 14 escribió para que no volviera.
  **Medido con sonda propia: NADA SE PERDIÓ.** Los tres pasos dicen hoy su momento del ciclo en la
  columna —«el inicio del QRS», «el final de la sístole ventricular», «el comienzo de la onda A del
  flujo mitral»— y el globo conserva el método, el aviso de **fibrilación auricular** y el respaldo
  de **Badano 2018** que la TAREA 4 agregó. Las condiciones exigen ahora **las dos mitades** —el
  momento en la columna **Y** el respaldo en el globo—, así que siguen pudiendo fallar por los dos
  lados. ⚠️ **Si el médico quiere el texto de vuelta en el globo, se revierte la TAREA 4 y estas
  tres se dan vuelta otra vez** → **L20-l**.

⚠️ **Y EL DOCEAVO ROJO ERA UN CASO PROPIO DEL LOTE QUE SE CONTAMINABA A SÍ MISMO, NO UN DEFECTO
DEL PRODUCTO.** **TC-1107** salía rojo en (B2) con `lineas 1 → 0` y `cuadroA 3 → 1`, que se lee
igual que «ocultar perdió una medición». La causa: su bloque **(A4) REPRODUCE de verdad** —se lo
pidió el barrido de la pausa— y la reproducción **avanza el cuadro**; como lo medido está atado a
su cuadro desde el **lote 11 (2.2)** y el **lote 16 (TAREA 2)**, al quedar en otro cuadro
`_medLineas` se vacía y lo del cuadro 3 queda **guardado** en el almacén por cuadro. (B2) comparaba
contra la foto del **principio**, o sea contra un cuadro en el que ya no estábamos.
**Medido con `scripts/_probe_l20_1107.mjs`, y el producto está SANO en los dos caminos**: con la
reproducción **quieta**, ocultar y volver conservan **todo campo por campo** (`quietoConserva:
true`, cuadro 3 y su línea antes y después); y tras reproducir, **volver al cuadro 3 REPONE la
línea** (`laLineaVuelve: true`), con el almacén mostrando su única clave `0:3` con líneas.
Hoy **(B) hace su propio ciclo** —pausa, vuelve al cuadro, foto, ocultar, volver, foto— y el caso
quedó **MÁS FUERTE**, con **dos** condiciones nuevas: **(B3)**, que lo medido esté atado a su
cuadro y que volver a él lo reponga —que es lo que de verdad protege al médico—, y **(B4)**, que
lo que un ciclo de ocultar y volver **no puede** mover siga igual que al principio.

⚠️ **EL BARRIDO DE LA PAUSA DECÍA 32/32 Y ERA FALSO PARA LAS NUEVE MUTACIONES DE TC-1107, Y ES LA
TRAMPA DEL SCORER DE ESTA CASA POR LA OTRA PUERTA.** Ese caso estaba **siempre rojo** —por la
condición contaminada de arriba—, y **un caso que falla siempre produce un `✗`, que el scorer lee
como «muerta»**: las nueve salían muertas sin probar nada. Verificado: con el archivo de casos
**original** de `8b0b1d2` la mutación 01 «muere» por **(B2)**, la condición contaminada.
**El barrido honesto, sobre el árbol SELLADO y con el archivo de casos FINAL, da 29/32 muertas**,
en un worktree y **nunca** sobre el vivo, con el md5 del vivo **idéntico** antes y después
(`738b28e5`), **cero que no corrieran**, y las **32 anclas verificadas ANTES** emparejando
exactamente una vez.
**Las TRES que sobreviven son del caso arreglado, y la primera está MEDIDA como EQUIVALENTE**: la
**01** cambia el orden de `_cineOculto = true` y `ov.style.display = 'none'`, y **no produce una
sola diferencia observable** —medido en diez campos y en tres momentos, las tres fotos son
idénticas entre el árbol sano y el mutado—, porque el `MutationObserver` corre en un **microtask**
y para entonces la bandera ya está puesta en los dos órdenes. La **04** y la **08** quedan
**pendientes de reapuntar**, declaradas sin medir del todo → **L20-m**.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin
huérfanos nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base
exacta —y ninguno es de este lote: son los `input.ind-chk` de los acordeones de Evidencia, que es
el **M5-n** que decide el médico—.
**LA BANDA RELACIONADA: 463/472**, en **once** lotes, en UNA sola pasada sobre el árbol sellado y
**con el archivo de casos FINAL**, con los **472 ejecutados**, **ningún lote cortado por tiempo**,
el md5 de `index.html` **idéntico** antes y después (`738b28e5`) y el pendrive `DISK_IMG`
**montado**, así que los casos que dependen de él **sí** verifican. Los 472 salen del **patrón del
propio cuerpo de cada caso** y no de una lista a ojo; **los otros 647 no se ejecutaron, y se
declara**: la orden acota a lo tocado.
**Los NUEVE rojos quedan caracterizados y OCHO no son de este lote**: **TC-551**, **TC-899**,
**TC-900** y **TC-1078** son los que la orden declara conocidos —TC-900 y TC-1078 **fallan igual
contra `2e19391`**—; y **TC-182**, **TC-237**, **TC-244** y **TC-1076** son **sensibilidad de
lote**, los cuatro verificados pasando **1/1 corridos aislados** sobre el árbol final. **El noveno
es TC-249**, el único abierto.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE EL ARCHIVO DE CASOS CAMBIÓ DESPUÉS**:
aquella dio **453/472** con los diecinueve rojos que destaparon las once regresiones. Esta casa no
informa un número de una pasada hecha con un archivo de casos anterior.
**CHROME Y WEBKIT COINCIDEN**, que es lo que la pausa dejó pendiente. La pantalla completa **real**
con clics de Playwright y la ventana al frente: entra (`fsEl: true`), el rótulo alterna, **no queda
zona de afuera** —`bajoElBorde` pasa de `cine-ov` a `cine-modal`—, **medir da 127,3 mm en los dos
motores**, el cuadro de calibración se monta **dentro** del elemento en pantalla completa con su
campo visible y cierra con Escape **sin salir de ella**, Escape sale de la pantalla completa **sin
ocultar el visor** —el defecto que la TAREA 3 cerró—, ocultar en pantalla completa sale de ella y
levanta el botón fijo, volver abre en tamaño normal, y el botón alterna. **Cero errores de consola
y de página en los dos motores.**
Y la TAREA 1 en WebKit: **19 de 20 claves idénticas** a Chrome —ocultar y volver conservan los
quince campos, las tres guardas del toque afuera **no** ocultan, el descarte libera, el botón de la
barra mide **44 px de alto** y entra en el barrido—. **La única diferencia es el ancho del botón:
128 px en Chrome y 131 en WebKit**, métrica de fuente, el mismo desvío que PANT-30, PANT-31 y
PANT-34 ya declaran. ⚠️ **WebKit de Playwright no es Safari, y se declara**; Chrome va por el del
sistema.

⚠️ **Y AL CORREDOR DE LOTES LE FALTABA EL TOPE POR LOTE QUE LA TANDA EQ DEJÓ ESCRITO**, agregado
antes de lanzar una pasada de horas: un `await` sobre una promesa que sólo un clic resuelve **no**
pone el caso en rojo, **cuelga** la pasada —EQ perdió hora y media en el lote 18 por eso— y un
`node` que no imprime nada es indistinguible de uno lento. Hoy corta a los 900 s, lo dice en el log
y sigue, con `LOTE_DESDE` y `LOTE_HASTA` para retomar.

⚠️ **TRES TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios**, en el cuerpo de un caso: lo cazó `node --check` y el guardián abortó la escritura
antes de tocar el archivo, así que no hubo que restaurar nada —los reemplazos llevan un `assert`
que lo prohíbe—. (2) Un **reemplazo de texto que aparecía DOS veces** en el archivo de casos: el
`assert` lo cazó y abortó **sin escribir nada**, que es para lo que está. (3) `medHerramienta` cae
a `'dist'` **sin la clave de «Deformación»** en `localStorage`, así que la primera corrida de la
sonda de textos midió **«NO HAY BOTÓN»** sobre los tres paneles con sus globos presentes.
⚠️ **Y UNA CUARTA, DE MEDICIÓN**: `timeout` **no existe** en este bash, así que una corrida de
diagnóstico no imprimió nada y se leyó como un cuelgue del caso sobre un caso que en realidad
**pasaba**.

Lo declarado, en **L20-a** a **L20-m**; el mapa, en `docs/mapa/l20-visor-oculto.md`; las fichas, en
`docs/mapa/tests-fichas-1107.md`; la fuente con su regla de folio, en `docs/fuentes/FUENTES.md` →
«El lote 20»; los pasos de prueba, en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (**L20-1** a **L20-5**);
las sondas, en `scripts/_probe_l20_censo.mjs`, `_probe_l20_1107.mjs`, `_probe_l20_t4txt.mjs`,
`_probe_l20_249.mjs` y `_probe_l20_mutdiag.mjs`, cada una con su cuerpo aparte; el barrido, en
`scripts/_mut_l20.py`; el corredor de lotes, en `scripts/_lotes_l20.sh`.

**El lote 19 (2026-11-30) — el resultado en cada vista, las rayas dentro del contorno, el color
del círculo y el texto cortado.** CINCO tareas —la **4** es sólo lectura y su único cambio es un
texto— y CUATRO commits: uno por el código de las cuatro tareas con código, uno de cobertura, el del
sello y el de la documentación. Sello **`v20261130-0128`**, md5 **`0f7d4222`**, **200.180** líneas.
Línea base **`f25d816`**, el cierre del lote 18 (sólo documentos). **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad y
**cero cálculos de volumen** —ni el del Simpson ni el de la aurícula—. **CERO** `<input>`, `<select>`
y `<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas quietas **por
construcción**; **cero ids nuevos en el marcado**, y los nueve que el espejo crea no caen en ninguno
de los **35** barridos destructivos por sufijo o prefijo, verificado uno por uno.

**TAREA 1 · EL RESULTADO COMPARTIDO SE VE EN EL PANEL DE CADA VISTA, Y LA CAUSA ERA ESTRUCTURAL.**
`cine-simp-uni`, `cine-biplano` y `cine-aiv-uni` son **nodos únicos con id fijo** y `_vSlotSync` los
**MUEVE** a la ranura de una vista: con dos vistas el resultado existe en **una** columna y en la
otra **no**. Medido antes de tocar nada, con la A4C en una vista y la A2C en la otra: **3 paneles en
la columna de la A y 0 en la de la B**, con el panel de la B diciendo «El resultado está junto a la
tabla, en el panel de medidas»; y con la columna escondida los tres quedaban con contenido puesto y
**`visible:false`**, o sea el «no se ve en ningún lado» textual.
⚠️ **Y NO SE PUEDEN REEMITIR POR VISTA, que fue el primer intento**: eso duplica sus ids, y de los
nueve botones de esos dos paneles **siete los miden los casos** — `getElementById` devolvería el
primero con el segundo dibujándose sin responder a un clic, que es el defecto que la barra de la
vista B ya pagó.
La salida es un **espejo** por vista: el canónico se queda donde está —con sus ids, su contenido y su
mudanza— y cada **otra** columna que renderiza recibe un **clon del DOM ya pintado** con los ids
**sacados**. El contenido **no puede divergir porque no se arma dos veces**.
⚠️ **LO QUE DECIDE ES SI LA COLUMNA RENDERIZA Y NO EL PANEL DE LA VISTA**: la ranura vive **dentro**
de la columna y la clase `cine-sinpanel` esconde **las columnas** dejando los paneles a la vista, así
que preguntar por el panel —como hace `_vVisible`— diría que sí sobre una columna escondida.
⚠️ **SIN NINGUNA COLUMNA A LA VISTA EL ESPEJO CAE AL NIVEL DEL MODAL**, que es donde esos tres nodos
nacieron y donde `cine-calc` también cae en ventanas angostas: son **números medidos** y esconderlos
sería perderlos, que es el argumento que **P11 (1.2)** ya dejó escrito. Medido: con `cinePanelToggle`
los dos espejos quedan en `cine-modal` y **visibles**.
**Los nueve botones pasan a `data-*` delegado** —`data-simpu`, cuya clave **es el id del botón** para
no inventar un segundo juego de nombres, y `data-bipinteg`, con su manejador en `_vBiplanoIntegrar`—,
que es lo que los hace funcionar desde un espejo sin ids. **Los tres pintores van envueltos** y
sincronizan su espejo en un `finally`: entre los tres hay cinco salidas y las que **esconden** el
panel son justo las que tienen que **borrar** el espejo. `_vSlotSync` llama a `_medResSync()` al
final, lo que alcanza a sus **siete** llamadores sin acordarse en cada uno —y **no hay círculo**:
`_medResSync` sólo clona nodos ya pintados—.
**Y los dos textos que decían dónde está el resultado pasan a «en este mismo panel»**, que es cierto
en las dos columnas. Lo que se conserva, medido: la fila parcial en cursiva, el aviso de «la MISMA
imagen», el indexado por superficie corporal y los nueve botones.

**TAREA 2 · LAS RAYAS DE LOS DISCOS, RECORTADAS AL CONTORNO, EN LOS DOS PINTORES.** El pintor
dibujaba la cuerda de cada disco **centrada en el eje**, de `-d/2` a `+d/2`, y eso vale **sólo si el
contorno es simétrico**: el centro real de la cuerda está en `(lo + hi) / 2` y no en cero, así que con
un contorno asimétrico la raya queda corrida esa cantidad y sobresale por un lado.
**Medido con tres contornos y la misma función**: **19 de 40** extremos fuera del polígono hasta
**49 px** en un contorno asimétrico, **24 de 40** hasta **52,9 px** en uno cóncavo, y **0 de 40** en
un triángulo simétrico — ⚠️ **que es exactamente por qué los fixtures simétricos de esta batería
nunca lo delataron**. Después del arreglo: **0 de 40 en los tres**.
`_simpDiamTramos` publica los **dos cruces** de cada disco y `_simpDiametros` **delega** en él, así
que la medida y el dibujo salen de la **misma** cuenta de cruces; `_simpRayas` es el **dueño único
del dibujo**, compartido por los dos pintores — hasta hoy el bucle estaba **copiado**, que es
exactamente lo que el médico sospechó: «en Simpson pasaba lo mismo y no sé si se corrigió». **Era
cierto.**
⚠️ **CERO CÁLCULOS MOVIDOS**: la mayor diferencia entre el diámetro que el volumen usa y `hi − lo` es
**CERO** en los tres contornos. **Y no hay migración**: los tramos **no se guardan**, se recalculan de
`tr.pts` y `tr.eje`, así que un estudio guardado antes de este lote se dibuja bien sin tocar el disco.

**TAREA 3 · EL COLOR DEL CÍRCULO SE REFRESCA, Y TOCAR UN ROJO NUNCA BORRA.** `medCircTocar` repintaba
el cajón Doppler y el 2D —`_dopRender` y `_d2Render`— y **no** la tabla del volumen de la AI, que es
la **tercera** superficie que dibuja un círculo desde el lote 17. Medido: `ai_vol` pasa de vacío a
**188.5**, el aviso verde sale, el estado recalculado dice `ok:true` y el relleno **sigue en
`rgb(240,84,84)`** con su `aria-pressed` en `false`.
⚠️ **Y DE AHÍ SALE EL SEGUNDO SÍNTOMA, QUE ES EL PEOR: viendo rojo, el médico vuelve a tocar.** El
segundo toque recalcula, encuentra el valor ya cargado, toma la rama de **verde** —«se borró del
informe»— y deja el campo **vacío**. Medido: es exactamente lo que pasó.
Se cierra en **dos capas**: **`_medCircRefrescar`** es el dueño único de las tres superficies —lo
llaman el toque, el oyente de edición del campo en la app y `_cineAbrir`— y **`medCircTocar(campo,
pintado)`** recibe el estado con el que el botón **se dibujó**: ante un desacuerdo con el recalculado
**no borra nada**, repinta y lo dice. **Falla hacia no borrar.**
Los ids que el oyente de edición vigila **se derivan de los tres mapas** que `_medAppCampo` consulta
y no de una cuarta lista, se arman una sola vez —ese oyente corre en cada tecla de la aplicación
entera— y se rebotan 200 ms.
⚠️ **LO QUE TOCAR UN CÍRCULO VERDE HACE HOY NO SE TOCÓ, y queda documentado**: lo **saca** del
informe, vacía el campo y lo dice, sin preguntar, y se deshace tocando otra vez. Lo fijan TC-1104
(E1) y (E2) como control.

**TAREA 4 · LA FÓRMULA DEL BIPLANO CONTRA LA GUÍA — LEÍDA, NO CAMBIADA.** Lang y cols., *J Am Soc
Echocardiogr* 2015;28:1-39, **regla de folio `folio = hoja`** comprobada en el pie o la cabecera
impresos de **nueve** hojas.
· **Ventrículo izquierdo** — hoja 5 / folio 5: «The use of the **longer** LV length between the
  apical two- and four-chamber views is recommended». El código usa `Math.max`. **COINCIDE.**
· **Aurícula izquierda** — hoja 27 / folio 27, Tabla 11: «LA length L is defined as the **shortest**
  of the two long axes measured in the apical two- and four-chamber views». El código usa
  `Math.max`. **NO COINCIDE.**
· **La fórmula** sí coincide en las dos: la guía escribe `π/4 (h) Σ (D1)(D2)` y el código hace
  `Math.PI/4 * Σ(a_i·b_i) * (Lcm/20)`.
**EL CÁLCULO NO SE TOCÓ**: mueve un volumen que el informe firmado publica y que `aiVolClasificar`
**gradúa** sobre el indexado, así que un valor cerca de un borde de banda puede cambiar de categoría.
Lo decide el médico → **L19-d**, con su impacto medido (**30,3 contra 28,6 mL** en el caso sembrado,
del orden del 5 a 6 %, en el sentido de sobreestimar).
Lo que **sí** cambió es un **texto**: esa frase vivía dentro de un bloque del globo ⓘ que cierra con
«Fuente: Lang y cols. 2015», o sea le atribuía a la guía una regla que la guía no escribe. Hoy dice
**«Criterio de la aplicación: con las dos ventanas, el eje largo que se usa es el más largo de los
dos.»** ⚠️ **Y no dice que las dos cosas no coincidan**: eso lo prohíbe la regla fija del 2026-11-04.
**Los dos números que llamaron la atención son posibles**, y está medido: el biplano de la AI sale
**mayor que los dos monoplanares** cuando una ventana tiene los **diámetros mayores** y el **eje más
corto** —su monoplanar sale chico por el eje y el término cruzado grande por los diámetros—: A4C
**29,7**, A2C **29,1**, biplano **30,3**. Y el biplano del Simpson igual al monoplanar del A2C es una
coincidencia de redondeo a un decimal.

**TAREA 5 · EL TEXTO COMPLETO DE LA FILA «Severidad IAo (orientativo)».** La columna del valor es el
**20 %** de una tabla de 340 px —68 px— con `white-space:nowrap` para que un número no se parta, y ese
texto mide **188 px** a 17: medido, celda de **63 px** con un contenido de **193**, o sea el **65 %
cortado** y sin una sola señal de que faltaba.
⚠️ **Y A 17 px NINGUNA DE SUS DOS PALABRAS ENTRA SOLA EN 68 px**, así que dejarlo envolver ahí
partiría «(orientativo)» por la mitad: eso no es «bajar de línea», es perder el texto de otra forma.
Un valor que **no es un número** toma las **dos celdas de la derecha** —el 54 %, 183 px— en letra de
12 px, con la etiqueta de acciones a su derecha en la misma celda; el número y su unidad **no cambian
en una sola propiedad**. Medido después: celda de **170 px**, `scrollWidth` 170, **cero recorte**, y
con la columna angosta a 240 px el texto sigue entero.
⚠️ **LA FILA EQUIVALENTE DE LA INSUFICIENCIA MITRAL NO EXISTE, y es una medición**: censadas las filas
de los **dos** cajones, la **única** con un valor de texto en toda la aplicación es «Severidad IAo».
La mitral publica mediciones y **ninguna severidad**. Y el arreglo es **por tipo de valor** y no por
una lista de filas, así que alcanza a la próxima que se agregue.

**COBERTURA: CINCO casos nuevos, TC-1102 a TC-1106**, uno por tarea, y los cinco **caen 0/5 contra
`f25d816`** con el mismo archivo de casos y sólo el `index.html` distinto: **tres por su denominador
declarado** —las funciones no existen en ese árbol— y **TC-1105 y TC-1106 por condiciones reales**
(la regla sin declarar; celda de 134 px con un contenido de 193, tres celdas con `nowrap` y la
etiqueta). **NINGUNO por excepción**, leído motivo por motivo. **Ningún caso existente hubo que
adaptar.**
⚠️ **DOS COSAS QUE LA MEDICIÓN CORRIGIÓ Y LA LECTURA NO.** TC-1102 necesita `__t.anchoDesktop()`: la
ventana del arnés mide **756 px** y por debajo de 1024 la app muestra **una vista por vez**, así que
la columna de la B **no renderiza** y el espejo no corresponde —ahí el nodo viaja con la vista que se
ve, que es la conducta correcta—. Y su condición (A5) contaba los pares de la vista **A** cuando
«Empezar de nuevo» actúa sobre el **destino**, que puede ser la otra: daba **rojo sobre un espejo que
sí había actuado**.

**22/22 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del vivo
**idéntico** antes y después y las **22 anclas verificadas ANTES** de correr, emparejando exactamente
una vez. Al menos **dos por grupo**, y **cuatro no revierten nada: la aplican DE MÁS**, porque las
condiciones que las matan son **controles negativos** —que el visor repinte los círculos al abrir,
que el globo no nombre la otra regla y que el ventrículo siga con el eje más largo—.
⚠️ **EL PRIMER BARRIDO DEJÓ TRES SOBREVIVIENTES Y LAS TRES ERAN HUECOS REALES DE COBERTURA**,
cerrados con condiciones nuevas y **sin aflojar una sola mutación**: (1) la condición que mide el
texto del panel del Simpson corría **después** de que (A5) descartara un par, así que la rama de ese
texto **no se dibujaba** y la condición pasaba **sobre nada** —hoy el texto se captura arriba, con el
par todavía completo, y con su denominador—; (2) **nada medía lo que `_simpRayas` DIBUJA** —todo salía
de `_simpDiamTramos` y de una reimplementación de la geometría—, así que una mutación **dentro** del
dibujante pasaba en verde: hoy se interceptan sus llamadas al canvas y se miden las coordenadas que
pide, con su denominador y el largo de cada raya; (3) la condición del toque sobre un rojo pintado
llamaba a `medCircTocar` **a mano**, así que la mutación que le saca al **oyente** el estado pintado
pasaba en verde — hoy se **toca el botón**, que es el camino del médico.

⚠️ **DOS TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) Un **`nohup` lanzado dentro de una llamada que
termina muere con ella** y su log queda en cero bytes — es la trampa que PR9 ya documenta. (2) Y el
relanzamiento dejó **DOS barridos a la vez sobre el mismo archivo**, que es lo que PR8 documenta: lo
delató un `pgrep` que dijo VIVO y un md5 del worktree que **no** era el del árbol sellado. Se mataron
los dos, se restauró el worktree **verificando su md5** y se corrió **uno**. Y el guardián del
insertador de casos **abortó de verdad**: 24 acentos graves para 5 casos, por usarlos en mis propios
comentarios.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin
huérfanos nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base
exacta.
**EL CENSO, MEDIDO EN EL NAVEGADOR EN LOS DOS ÁRBOLES, con su detector de que son dos**: **1138**
controles con id —**812** `input[id]`, **297** `select[id]`, **29** `textarea[id]`—, **381** claves de
`LAB_XLS_MAP`, **173** globos y **1140** controles con el visor abierto: los cinco **idénticos a los
dos lados**, con la sonda diciendo que las dos funciones nuevas existen en uno y no en el otro, y
**cero errores de consola y de página** en los dos.
**22/22 MUTACIONES DIRIGIDAS MUERTAS con el archivo de casos FINAL**, en el worktree y nunca sobre el
vivo, con el md5 del vivo **idéntico** antes y después (`0f7d4222`), **cero sobrevivientes y cero que
no corrieran**.
⚠️ **LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA** —«Sólo los tests de lo tocado; no la suite
completa»—. Lo corrido es la **banda relacionada**, y se declara más abajo con sus rojos.
⚠️ **Y LA SONDA DE DOS MOTORES NO SE CORRIÓ, Y SE DECLARA (L19-g)**: lo verificado en Chrome es el
Chrome del sistema, en 1500 × 940 px (la sonda de la TAREA 0) y en la ventana del arnés de 756 × 469
(los cinco casos). **WebKit no se midió**, y el médico usa Safari. Las cinco correcciones son de
reparto de nodos, de geometría de canvas, de repintado y de una celda de tabla —nada que dependa de
una API propia de un motor— pero la medición no está hecha y no se afirma.

**LA VERIFICACIÓN DE LA BANDA.** **175/180 en CUATRO lotes**, en una sola pasada sobre el árbol
sellado, con el md5 de `index.html` **idéntico** antes y después (`0f7d4222`) y el pendrive
`DISK_IMG` **montado**, así que los doce casos que dependen de él **sí** verifican con archivos del
ecógrafo. La banda son los **180** casos cuyo cuerpo toca el visor, la medición, el círculo, la tabla
de medidas o el Simpson y el volumen de la AI, seleccionados por el **patrón de su propio cuerpo** y
no a ojo. **Los demás no se ejecutaron, y se declara**: la orden dice «sólo los tests de lo tocado;
no la suite completa».
Los **CUATRO** rojos —**TC-557, TC-899, TC-900 y TC-1078**— están **todos en la lista de rojos
conocidos que la orden declara**. **Ningún rojo nuevo**, y los cinco casos nuevos en verde.
⚠️ **Y LA PRIMERA PASADA DIO 170/180 CON NUEVE ROJOS, Y CINCO DE LOS CINCO EXTRA TENÍAN UNA SOLA
CAUSA QUE ERA PREEXISTENTE.** **TC-1023 destruía los tres paneles de resultado**: cierra la vista de
la izquierda, rearma la A con el prefijo vacío y antes del `removeChild` rescata al nivel del modal
**tres** nodos de la columna —`d2-cajon`, `cine-dop-slot` y `cine-calc`— y **no** los tres de
resultado, que viven ahí **desde el lote 17 (TAREA 2)**. El overlay se construye una sola vez, así
que no vuelven: a partir de ahí `getElementById('cine-simp-uni')` devuelve `null` y sus pintores
salen en silencio por su propia guarda. **Medido contra `f25d816` con el mismo archivo de casos:
TC-1099, TC-1100 y TC-1101 fallan IGUAL en ese mismo lote**, o sea que el hueco es **preexistente** y
lo que este lote hizo fue destaparlo. Arreglado **en el caso** —la lista pasa de tres a seis ids— y
con eso los cinco pasan **9/9** junto a TC-1023. Declarado en **L19-j**.
⚠️ **Y DOS FUGAS DE MIS PROPIAS ESCENAS, LAS DOS DE MEDICIÓN Y NO DE LA APP**: `__t.anchoDesktop()`
pone `flex-direction:row` y `display:flex` con **`!important`** sobre `#cine-paneles` y **sobrevive al
caso**, así que los siguientes reciben los dos paneles a media pantalla —un canvas más angosto y
otras coordenadas de lo trazado: TC-1104 daba **191,3** donde aislado da **188,5**—; se deshace en el
`finally`. Y el **prefijo de la vista A se LEE y no se supone**, porque un caso que corre después de
uno que cerró la vista de la izquierda tiene la sobreviviente con prefijo `b-`.

Lo declarado, en **L19-a** a **L19-j** —con la idea futura de la **curva del strain auricular con los
cuadros trazados** anotada en **L19-h**, sin hacer—; el mapa, en
`docs/mapa/l19-espejos-rayas-circulo.md`; las fichas, en `docs/mapa/tests-fichas-1102.md`; la fuente
con su regla de folio y sus frases literales, en `docs/fuentes/FUENTES.md` → «El lote 19»; los pasos
de prueba en el sitio, en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (**L19-1** a **L19-5**); la sonda del
pre-chequeo, en `scripts/_probe_l19_t0.mjs` con su cuerpo aparte; el barrido, en
`scripts/_mut_l19.py`; el insertador de casos con su guardián, en `scripts/_casos_l19.py`.

**El lote 17 (2026-11-29) — las ventanas del Simpson, su panel, y el volumen de la aurícula
izquierda.** CUATRO tareas —con la **3 PARADA por su propia salvaguarda**— y DIEZ commits
—contados con `git rev-list --count c7a87a2..HEAD` AL CERRAR, y el commit que escribe este número
entra en su propia cuenta—: uno por tarea, uno de cobertura, el del sello, el de la documentación,
el que cierra el hueco que el barrido destapó, el que arregla lo que la banda destapó y el que
escribe el resultado de la verificación. Sello **`v20261129-1248`**, md5 **`2224da23`**, **199.814** líneas. Línea base
**`c7a87a2`**, el cierre del lote 16 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad.
**CERO** `eval(`, `new Function`, `fetch(`, `iframe`, `localStorage`, claves y contraseñas nuevos;
**CERO** `<input>`, `<select>` y `<textarea>` nuevos, así que **cero campos guardados nuevos** y
las **457** columnas quietas **por construcción**. **Censo: 1138** controles con id con el visor
cerrado y **1140** con el visor abierto, **idéntico en los dos árboles** —el +2 es `cine-cap-etiq`
y `cine-slider`, que el visor crea, y es **preexistente**—, con **381** claves de `LAB_XLS_MAP`.

**LOS DOS DEFECTOS DEL SIMPSON SE REPRODUJERON ANTES DE TOCAR UNA LÍNEA, Y LOS DOS SON ANTERIORES
AL LOTE 16**, verificado con `git merge-base`.

**S1(a) · EL CONTORNO DE UNA VENTANA SE DIBUJABA SOBRE LA IMAGEN DE LA OTRA, Y TENÍA DOS CAUSAS.**
Medido: con el par del A4C hecho y el cineloop cambiado al del A2C, la tinta del canvas de medición
daba los **MISMOS 5134 píxeles** y el pintor estaba dibujando `imagen: A4C-fix` sobre la imagen del
A2C. (1) `medCambioDeImagen` pone **`_simp.ocultar` en falso a propósito** —viene de `25ca50d`, «la
sesión sobrevive al cambio de imagen», sin lo cual el biplano entre dos cineloops era
inalcanzable—. (2) **El trazado del Simpson NO guardaba `loop` ni `cuadro`**: medido, los cuatro
decían «SIN CUADRO», así que **no había nada por lo que filtrar el dibujo**. El dibujo de lo
confirmado nació en **`26b52c8`** (P13 TAREA 1).
Hoy el trazado guarda su cineloop y su cuadro —el mismo par que `_contornoLargo` guarda para el
LARS y los dos strain— y el pintor filtra con **`_medTrazoAqui`**, el dueño único del lote 16.
**Medido: 5134 → 0** al cambiar de imagen y **0** al volver, con el denominador puesto —5134 y 4970
en su propia imagen— y los resultados **idénticos**: 64,0 / 51,3 / 58,1.
⚠️ **SE FILTRA `tr` Y NO SÓLO `_trConf`**, para que haya UNA pregunta: `pendiente` es por
construcción del cuadro en curso —`medReset` lo descarta— así que para él el filtro no cambia nada,
y preguntar dos veces es como divergen.
⚠️ **Y `ocultar` SE CONSERVA**: es la bandera que dice «el cambio de cuadro escondió lo confirmado»
y **tres condiciones del suite la miden**. Lo que el filtro agrega es el caso que esa bandera NO
cubre: el cambio de **imagen**.

**S1(b) · EL ESTADO COMPARTIDO QUE SE PISA ES `fase`**, que es de la sesión y no de la ranura.
`medSimpsonElegirVista` **sí** recalculaba la fase al mover el puntero; **`medSimpsonUniVentana`
—el botón que el médico de verdad usa— y `_simpEnDestino` no.** Reproducido en limpio: con el A2C
completo (VFD 211,6 · VFS 103,1 · **FEVI 51,3**) y el A4C a medio hacer, volver a mirar el A2C
dejaba `vista = 0` y **`fase` en `'s'`**, así que la sístole del A4C aterrizaba en `pares[0].s` y
**pisaba la del A2C** —diámetro 6,141 reemplazado por 5,886—: el A2C pasaba a **FEVI 55,6** sobre
una medición que nadie quiso tocar, y el A4C quedaba **PARCIAL para siempre**. Nació en `b773def`.
Hoy **`_simpIrARanura`** es el dueño único de «ir a la ranura i con la fase que esa ranura
necesita» y lo consumen los dos selectores, `_simpEnDestino` y `medSimpsonSegundaVista`.
⚠️ **NO TOCA `pendiente`, y es por un llamador**: `_simpEnDestino` la usa para que «Listo» confirme
en la ranura correcta, y ahí el pendiente es justamente lo que hay que confirmar.

⚠️ **Y EL ARREGLO DESTAPÓ LA OTRA MITAD, QUE LA LECTURA NO VEÍA.** Con la fase ya bien calculada,
trazar sobre una ventana **COMPLETA** pisaba su diástole en silencio y publicaba **FEVI −9,9 %**
—una fracción de eyección negativa, sin una palabra, porque la sístole vieja quedaba al lado de una
diástole nueva más chica—. `medSimpsonConfirmar` frena esa escritura y explica que hay que tocar el
paso para rehacerla, que es lo que el propio panel **ya prometía**. Y es **sincrónico**, con
`avisoProp`: esa función devuelve void y hay llamadores que leen el estado en la línea siguiente.
**Medido: el par queda idéntico.**

**DOS PREMISAS DE LA ORDEN SE CAYERON.** Los botones A4C/A2C **no están «bajo la imagen»**: viven
en `cine-simp-uni`, hijo de `cine-modal`, o sea en el **mismo bloque** que «la tabla larga debajo de
las vistas». Y **el A4C ya estaba prendido por omisión**: `_simpIniciar` declara la ranura 0 con
`_simpVentanaLibre()`, que con una sola vista devuelve siempre la A4C —medido, `nombres: ['a4c',
null]`—, así que no hubo nada que agregar.

**TAREA 2 · EL SIMPSON PASA AL PANEL DE LA DERECHA.** `cine-simp-uni` y `cine-biplano` se mudan a
`cine-der-slot` por el **mismo** mecanismo, el mismo dueño y la misma pegajosidad que los dos
cajones: son nodos únicos y se **MUEVEN**, no se reemiten —reemitirlos duplicaría sus ids con las
dos vistas abiertas—. La tabla sigue siendo **UNA** para las dos, porque su contenido sale de
`_simpFilasVivas`, que recorre las dos: **el resultado es del ESTUDIO y no de la vista.**
El selector de ventana sale del panel de abajo y pasa **ARRIBA** de los dos pasos, en el panel de
cada vista, así que la columna queda leyéndose **Ventana → Diástole → Sístole → Listo → tabla →
botones**. Su marcado sigue saliendo de `_simpUniSelector`, su dueño único; sus botones **no llevan
`id`** —son `data-simpuni-vista`— así que emitirlos por vista no duplica ninguno, y su oyente pasa a
ser **DELEGADO**: `_medEstado` repinta ese panel entero en cada gesto, y un `onclick` por nodo se
iría con el nodo viejo.
**DOS cosas que la verificación destapó y la lectura no:** (1) el ancla de `cine-calc` al nivel del
modal **ERA `cine-simp-uni`**, que desde esta tanda se muda — con el ancla adentro del panel
`insertBefore` **lanza**, el `try` se lo come y el bloque de calculados se queda en la columna, o
sea el «hay que bajar para leerlo» que MEDIR-6 vino a sacar, **sin un síntoma**; pasa a `cine-pie`,
que es hijo directo del modal y no se muda nunca —medido en cuatro anchos—. (2) Después de «Nuevo
estudio» el panel seguía **PINTADO** con la tabla del paciente anterior —VFD 260,7 / FEVI 64,0—
aunque el dato ya estuviera borrado: es la misma lección que **`oriSync`** dejó escrita en el lote
15, y los tres pintores se llaman al final de `limpiarCampos`.

**TAREA 3 · PARADA: LAS FILAS DEL A4C NO LLEVAN CÍRCULO, Y LA SALVAGUARDA DE LA ORDEN SE DISPARÓ.**
Censo sobre **todos** los controles con id: **`vdfvi`** («VDFVI (ml)»), **`vsfvi`** («VSFVI (ml)»),
**`vol_lat`** («Vol latido (ml)», y **sin banda**) y **`fevi`** («FEVI (Simpson, %)», con
`fevi_met` ofreciendo sólo *Simpson biplano*, Teicholz y Visual) — los cuatro **GENÉRICOS** —, y
**NINGÚN** id del formulario nombra una ventana apical: el único hit del barrido es
`mch_aneurisma_apical`, de la miocardiopatía hipertrófica. O sea que la app **no tiene dónde anotar
que un volumen es monoplanar**: un VFD del A4C escrito en `vdfvi` sale en el informe firmado como
«el» volumen del VI, lo indexa `vdfviInterp` y lo clasifica contra cortes que —lo dice el propio
módulo— se obtuvieron «using the biplane method of disks»; y una FEVI monoplanar en `fevi` sale
rotulada **«Simpson biplano»**. Es el error clínico silencioso que la salvaguarda nombra.
**Quedan cero círculos nuevos para el VI, cero entradas en el mapa del círculo, y el aviso «Es
monoplanar. No se integra al informe ni va al PDF» SE CONSERVA** —sigue siendo verdadero, que es lo
que la orden pedía preservar—. ⚠️ **LO QUE HARÍA FALTA EL DÍA QUE SE HAGA NO ES UN CÍRCULO MÁS: ES
UN CAMPO QUE DIGA EL MÉTODO.** La declaración vive en los **dos** puntos donde un pase futuro lo
«arreglaría». **Lo decide Maicol** → **L17-e**.

**TAREA 4 · EL VOLUMEN DE LA AURÍCULA IZQUIERDA.** Herramienta 2D nueva, **entre «Área» y
«Simpson»** —medido: el orden es Distancia · Área · Volumen AI · Simpson—, con **UN** contorno por
ventana apical en el cuadro de mayor tamaño auricular, sin par diástole/sístole.
⚠️ **EL ALMACÉN SE INDEXA POR VENTANA Y NO POR RANURA, y es la decisión de fondo.** El Simpson
guarda `pares[0..1]` con un puntero `vista` y una `fase` que las dos ranuras **comparten** —
exactamente el defecto S1(b) que la TAREA 1 tuvo que cerrar. Acá `trazos.a4c` y `trazos.a2c` son
dos casilleros **con nombre** y la ventana en curso es un **nombre**, no un índice: **esa clase de
defecto no es posible por construcción.**
**CERO fórmulas nuevas y CERO umbrales nuevos**: la compuerta 2D es `_medAreaValidar`, la guarda de
píxeles cuadrados la de `_simpAceptar`, el eje largo `_simpEje`, los discos `_simpDiametros`, el
volumen `_simpVolumenML` —y el biplano toma el eje **MÁS LARGO** de las dos ventanas, la misma
regla que `_simpCalcular`—, la superficie `getBSA()` y la clasificación **`aiVolClasificar`**, el
dueño que la app ya tiene, sobre el volumen **INDEXADO** que es la unidad de sus bandas. Las dos
ventanas salen de `_SIMP_VISTAS`, su dueño único.
**Medido de punta a punta con el gesto real:** una ventana da **213,666 mL** en cursiva y con la
palabra «parcial» y **CERO** círculos; con las dos, A4C **213,666** · A2C **150,725** · Biplano
**179,453**, la clasificación «Dilat. severa (>48)» sobre **98,7 mL/m²**, y **UN** círculo —el del
biplano— que escribe **179,5** en `ai_vol`, queda en verde y al tocarlo otra vez lo **borra**. El
monoplanar y el indexado **no llevan círculo**: la app no tiene campo propio para ellos.
⚠️ **EL CÍRCULO VIVE EN SU PROPIO MAPA Y NO EN `_D2_BANDA_DE`, que fue el primer intento**: esa
tabla la **RECORRE** `_medCebarDesdeApp` llamando a `_d2Poner` por cada clave, así que una entrada
ahí intentaría cebar una fila que el cajón 2D no tiene. El dueño único de «con qué campo se empareja
una fila» sigue siendo `_medAppCampo`; lo que se agrega es una **fuente**. Y el par se sostiene por
la misma regla que las dos tablas de bandas: `ai_vol` se llama «Volumen AI (ml)», está en mL como la
fila y trae su banda **[5, 400]**.
⚠️ **Y EL ALMACÉN NO LLEVA `ocultar`, QUE LO DESTAPÓ LA VERIFICACIÓN.** El Simpson la tiene porque
**nació sin filtro por cuadro**; con las dos cosas a la vez la bandera **gana y hace daño**: medido,
tras reproducir y pausar el contorno **no volvía ni sobre su propio cuadro**, que es justo lo
contrario de la decisión del lote 16. Hoy el dueño es uno: **6470** píxeles de tinta quieto, **0**
corriendo, **0** en otro cuadro y **6470** al volver al suyo, con el trazo guardado. `avisoCuadro`
sí se conserva: informa y no decide nada del dibujo. Declarado en **L17-d**.
El globo ⓘ lleva **siete** notas con la guía **DENTRO** del globo y citada por **autor y año**: las
confluencias de las venas pulmonares y la orejuela **afuera** del contorno, el plano del anillo
mitral, y el final de la sístole del VI. Leídas en el PDF de la biblioteca, **hoja 25 / folio 25**
—regla `folio = hoja`, comprobada en el pie impreso de las hojas 1, 11, 21 y 31—. **El folio va a
`docs/fuentes/FUENTES.md` y no a la app**, y TC-1101 (F4) se pone rojo si aparece.

**COBERTURA: CINCO casos nuevos, TC-1097 a TC-1101**, uno por tarea, y **CUATRO caen 0/4 contra
`c7a87a2`** con el mismo archivo de casos y sólo el `index.html` distinto, **ninguno por
excepción**. **TC-1100 pasa en los dos a propósito y se declara**: es el caso de una **PARADA**, o
sea una guarda de regresión, y lo que lo pone en rojo son sus mutaciones.

⚠️ **Y LA BANDA DESTAPÓ UN DEFECTO DE PRODUCTO Y TRES ADAPTACIONES QUE MI CENSO NO VIO.** Su
primera pasada dio **444/453 con NUEVE rojos**, y **cuatro eran míos**: medidos de las dos formas
que esta casa manda —aislados en el árbol vivo y aislados contra `c7a87a2` con el **mismo** archivo
de casos—, **TC-245, TC-894, TC-897 y TC-906** fallan en el vivo y **pasan en la base**, mientras
TC-551 y TC-900 fallan igual en los dos y TC-182, TC-903 y TC-1078 pasan corridos aislados.
⚠️ **TC-245 ERA UN DEFECTO REAL, Y LO CAZÓ ÉL Y NO LA LECTURA.** El aviso «trazado sin confirmar
— los botones actúan ahí» vivía **dentro de `_simpUniSelector`**, y la TAREA 2 mudó ese selector
al panel de **cada** vista: la advertencia sobre cuál vista actúan «Empezar de nuevo», «Guardar en
biblioteca» y «Incluir en PDF» quedó **arriba, a un panel de distancia de los botones de los que
habla**, o sea que el médico podía apretarlos sin verla. Hoy lo emite **`_simpUniBotones`**, junto
a ellos, con el texto **idéntico palabra por palabra** —lo que cambia es dónde se dibuja— y
reusando **`VP`**, que es la MISMA pregunta dos líneas arriba, para que el botón de rescate y el
aviso no puedan discrepar sobre el mismo estado.
⚠️ **Y DOS TEXTOS QUE LA TAREA 2 VOLVIÓ FALSOS, reescritos para que sigan siendo CIERTOS**, que es
lo que esta casa manda en vez de dejarlos mintiendo: el rótulo de la ventana decía «se cambia
**abajo**» y el selector hoy va **arriba** de los dos pasos, en el mismo panel; y la línea del par
completo decía «el resultado está **debajo de las dos vistas**» y hoy dice «**junto a la tabla, en
el panel de medidas**», que es cierto en los **dos** repartos —dentro de la columna en escritorio y
al nivel del modal en una ventana angosta— porque los dos bloques los muda `_vSlotSync` con el
mismo dueño y quedan siempre pegados. **Ninguna prueba vigilaba esos dos textos**: salieron del
censo de frases de ubicación del módulo.
**TRES CASOS ADAPTADOS, con sus condiciones INVERTIDAS, el motivo escrito donde vive cada una y
ninguno aflojado**: **TC-894** —los dos paneles de resultado pasan a vivir **en** la columna, en la
**misma** ranura, y pierden el tope de 780 px por la clase que lo declara; se mide la **ranura** y
la **clase** y no el margen en línea, porque el marcado sigue trayendo un margen automático y lo
que manda es la hoja con `!important`—, **TC-897 (C2)** —el resultado en la columna, pegado a la
tabla— y **TC-906** —el ancla al nivel del modal era `cine-simp-uni` y hoy es `cine-pie`, y la
condición mide el hermano **siguiente**, porque el bloque se inserta **antes** del ancla: el
anterior es `cine-paneles`, que es otra cosa—. **Los tres fallan por los dos lados.**

**32/32 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`2224da23`) y las **32 anclas verificadas ANTES** de correr. Al
menos **dos por grupo**, y **nueve no revierten nada: la aplican DE MÁS**, porque las condiciones
que las matan son **controles negativos** —que la FEVI monoplanar no se empareje con el campo del
informe, que la tabla del Simpson no dibuje círculo, que el globo no publique folio—.
⚠️ **EL PRIMER BARRIDO DEJÓ UNA SOBREVIVIENTE Y ERA UN HUECO REAL DE ESCENA.** La **21** hace que el
biplano de la AI tome el eje largo de la **primera** ventana en vez del **más largo**, y TC-1101
pasaba en verde: sus dos triángulos tenían el **mismo alto**, así que `Math.max(L, L) === L` y la
mutación era **equivalente** —una mutación que no cambia la conducta no prueba nada—. Se cerró
dándoles ejes **distintos** (A4C 130 y A2C 160 de alto, el A4C **más corto** porque `_aivVolBi` lo
toma como primera ventana) con **dos condiciones nuevas**: **(C5a)**, el **denominador** que exige
que los dos ejes difieran, y **(C5b)**, que el biplano **no** sea el número que da el eje de la
primera. Con eso la 21 **muere**, y la 22 —que promedia los dos monoplanares— se volvió a correr
sobre el **mismo** `index.html` para que las treinta de la primera pasada sigan valiendo.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda
relacionada**: los **453** casos cuyo cuerpo toca el visor, el Simpson, las áreas, el cajón
Doppler, la orientación, el círculo visor ↔ app, los campos del VI y de la AI o `limpiarCampos`,
seleccionados por el **patrón de su propio cuerpo** y no a ojo (`scripts/_lotes_l17.sh`). Los
demás **no se ejecutaron**, y se declara. **447/453 en ONCE lotes**, en UNA sola pasada sobre el
árbol sellado, con los **453 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`2224da23`) y el pendrive `DISK_IMG` montado con sus **343** archivos de `GEMS_IMG`.
Los **SEIS** rojos están **todos en la línea base declarada**, y cada uno se caracterizó de las dos
formas que esta casa manda —aislado en el árbol vivo y aislado contra `c7a87a2` con el **mismo**
archivo de casos—: **TC-182**, **TC-903** y **TC-1078** pasan **corridos aislados** (sensibilidad de
lote; TC-182 cae por excepción sobre un slot vacío), y **TC-551**, **TC-900** y **TC-1013** fallan
**igual contra la base** (preexistentes). **Ningún rojo nuevo.**
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17**
bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta, medido con la máquina
sola —y ninguno es de esta tanda: son los `input.ind-chk` de los acordeones de Evidencia, que es el
**M5-n** que decide el médico—.
**CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1500, 1280, 1000 y 390 px ×
los dos temas **reales**, puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda:
ocho «noche» y ocho «día»), con **CERO errores de consola y de página en los dos motores** y
**UNA sola firma estructural**: los tres bloques —la tabla del Simpson, el resultado y la tabla de
la AI— en **`cine-der-slot`**, el selector con sus **dos** botones **en la barra** y **cero** en el
panel de abajo, **primero** el selector y después los pasos, los cuatro botones táctiles en **44
px**, el orden `Área → Volumen AI → Simpson`, **cero** círculos en el Simpson, **UN** solo círculo
en la AI y es el del **biplano** (`aiv.bi`), **un** globo (`aiv-metodo`) que **no** nombra la guía
ni publica folio, la fila de una sola ventana **parcial** con **cero** círculos, la tinta en **0**
tras el cambio de imagen en las **dos** herramientas, **cero** textos recortados, **cero** botones
fuera de la pantalla, **cero** desplazamiento horizontal del documento, el censo en **1138 / 1140**
y las **381** claves del Excel del Laboratorio, con los tres paneles **vacíos** tras «Nuevo
estudio».
⚠️ **LOS DOS ÚNICOS DESVÍOS ENTRE CRUCES ESTÁN DECLARADOS Y NINGUNO ES UNA DIFERENCIA ENTRE
MOTORES.** (1) El **padre del bloque de calculados** es `cine-calc-slot` a 1500 y 1280 px y
`cine-modal` a 1000 y 390: es el **reparto por ancho** que MEDIR-6 diseñó, y es **idéntico en los
dos motores**. (2) Los **decimales** del volumen difieren por centésimas entre anchos —biplano de
la AI 181,449 a 1500 y 182,191 a 390— porque la sonda traza con el **ratón** y las coordenadas de
imagen salen de `getBoundingClientRect()`, que redondea al píxel entero: es lo que MEDIR-4b ya dejó
escrito. Entre Chrome y WebKit a 390 px la diferencia es de **0,009 mL**.
⚠️ **Y EL ÚNICO BOTÓN POR DEBAJO DE 44 px ES EL CÍRCULO, por diseño**: se ve de **22** px y se
toca en **44** por el `::after` de `.med-fbot`, que es la cuenta que MEDIR-3 dejó escrita.
**WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

⚠️ **DOS LECCIONES DE MÉTODO QUE ESTA TANDA PAGÓ.** (1) **TC-1098 se contaminaba a sí mismo**: un
bloque llamaba a `_simpIrARanura(1)` **antes** de trazar, así que el A2C quedaba declarado en la
ranura 1 y las condiciones medían la 0, vacía. Hoy se mide **POR VENTANA** y no por índice de
ranura —que es lo que de verdad importa— y la prueba directa del dueño único va **al final**, donde
no puede mover la escena de nadie. (2) **El «cuelgue» de TC-1099 y TC-1101 eran CHROME HUÉRFANOS,
no un defecto**: corridos de a uno en un bucle, cada corrida deja su árbol de Chrome con el
servidor escuchando y la siguiente tarda minutos — y **un `node` que no imprime nada es
indistinguible de uno lento**. Bisectado hasta el final —cada bloque, y después `cineCerrar` y
`limpiarCampos` por separado, con una carrera contra reloj que probó que la página **no** estaba
bloqueada—: con los huérfanos muertos, **TC-1099 pasa BYTE POR BYTE IDÉNTICO al original**. Es la
misma trampa que el barrido de PR9 ya documenta, por otra puerta.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por trigésima tercera
tanda seguida, y se declara en vez de dejarlo pasar: la orden acotaba a cuatro tareas y no la
pedía. Lo que hay que mudar hoy es todo lo anterior al **lote 16**.

Lo declarado, en **L17-a** a **L17-i**; el mapa, en
`docs/mapa/l17-simpson-ventanas-volumen-ai.md`; las fichas, en `docs/mapa/tests-fichas-1097.md`;
la fuente con su regla de folio y sus frases literales, en `docs/fuentes/FUENTES.md` → «El lote
17»; los pasos manuales, en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (**veinte** pasos, **L17-1** a
**L17-5**); las sondas, en `scripts/_probe_l17_t0.mjs`, `_probe_l17_t0b.mjs`, `_probe_l17_t0c.mjs`,
`_probe_l17_t2.mjs` y `_probe_l17_t4.mjs`, cada una con su cuerpo aparte; el barrido, en
`scripts/_mut_l17.py`; el insertador de casos con su guardián, en `scripts/_casos_l17.py`.

**El lote 16 (2026-11-29) — la vista del cajón, las marcas por cuadro y las siete filas de
orientación.** TRES tareas y SEIS commits —uno por tarea, uno de cobertura, el que cierra el
hueco que el barrido destapó junto con el sello y la documentación, y el que escribe el resultado
de la verificación, que entra en su propia cuenta—. Sello **`v20261129-0237`**, md5
**`89069c17`**, **199.078** líneas. Línea base **`259dac1`**, el cierre del lote 15 y a la vez
`origin/main`. **Sin push: lo corre Maicol.**

**LOS TRES DEFECTOS QUE EL MÉDICO REPORTÓ COMO «NO PASABAN ANTES» DAN IDÉNTICO CONTRA `0bdd9d8`:
NINGUNO ES REGRESIÓN DEL LOTE 15.** Medido con la misma sonda en los dos árboles
(`scripts/_probe_l16_t0.mjs`), y el origen de cada uno por `git log -S`: **D1** nació en
`f8ece09` (MEDIR-5, B9), **D2** en `26b52c8` (**P13 TAREA 1, el punto 1k**) y **D3** en `bc6e53f`
(MEDIR-5, A8).
⚠️ **D2 ES EL ÚNICO QUE DE VERDAD «NO PASABA ANTES», Y ESTÁ MEDIDO CONTRA `26b52c8^`**: ahí la
tinta del canvas de medición con el cineloop en marcha daba **CERO**, porque `_medCuadroCambio`
corría en cada cuadro. P13 (1k) la salteó —con razón: la hacía 25 veces por segundo y por vista y
eso trababa el desplazamiento— y el **pintor** no se enteró de que ahora puede estar dibujando
sobre un cuadro que no es el de la marca.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. **CERO**
`innerHTML`, `eval(`, `new Function`, `fetch`, `iframe` y `localStorage` nuevos; **CERO**
`<input>`, `<select>` y `<textarea>` nuevos y **CERO ids nuevos en el marcado** —el único `id="`
del diff es `eco-build-sello`—, así que **cero campos guardados nuevos** y las **457** columnas
quietas **por construcción**. Medido en los **dos** árboles: **1138** controles con id, 812/297/29
y **381** claves de `LAB_XLS_MAP`, los cinco idénticos.

⚠️ **CINCO PREMISAS DE LA ORDEN SE CAYERON, Y TRES CAMBIARON QUÉ HABÍA QUE HACER.**
(1) **D1 NO SE REPRODUCE CON UNA SOLA VISTA**: medido, calibrada a mano `_medCalFalta('vel')`
devuelve `null` y «Medir» arma el destino sin cartel. Hace falta la **segunda vista**.
(2) **EL DEFECTO DE D1 ERA DOBLE y la orden nombraba una mitad**: además del cartel, la
**herramienta se armaba en la vista equivocada** —medido: `herrA:'vel'`, `herrB:'dist'`—, así que
el médico terminaba midiendo sobre la otra imagen.
(3) **EL NODO QUE `_vSlotSync` MUDA ES `cine-dop-slot` Y NO `dop-cajon`**: el cajón nace y muere
dentro del envoltorio y lo que viaja de una columna a la otra es el envoltorio. Preguntando por el
cajón se lee siempre el mismo padre, el arreglo **no arreglaba nada** y la primera medición decía
que sí.
(4) **LAS CAUSAS DE LA ESTENOSIS PULMONAR ESTÁN TODAS EN EL FOLIO 19**, no «seguí en la 20»:
medido, el folio 20 no contiene «Causes and Anatomic Presentation», ni «trileaflet», ni «Noonan»,
ni «double chamber».
(5) **EL FOLIO DE LA AURÍCULA DERECHA ES EL 143 Y NO EL 144** —el 144 es el **ventrículo**
derecho— **y lo que la fuente dice no es lo que la orden supone**: ver abajo.

**TAREA 1 · UN SOLO DUEÑO DE «QUÉ VISTA SE ESTÁ MIDIENDO», Y NO RE-DERIVA LA REGLA.**
`_medVistaDelCajon(id)` **LEE dónde `_vSlotSync` puso el envoltorio** en vez de volver a calcular
el dueño: esa función ya decide a qué columna va cada cajón —con su pegajosidad y su desempate por
visibilidad— y corre dentro de `_dopRender` / `_d2Render`, o sea justo antes de pintar la fila que
el médico toca. **Lo que se lee es la SALIDA del otro dueño, no una segunda cuenta.**
⚠️ **EL PREFIJO SE ELIGE POR EL MÁS LARGO QUE EMPAREJA, y no es un detalle**: la vista A lleva
prefijo **vacío**, así que `'b-cine-der-slot'.slice(0,0) === ''` también da verdadero y una
comparación ingenua devolvería la A para la ranura de la B; y después de `vistaCerrarUna` la única
vista que queda puede ser la del prefijo `b-`, así que tampoco alcanza con preguntar por
`_vistaB`. **Falla abierto**: ante cualquier duda devuelve `_V`, la conducta de antes del lote.
`_medArmarEnCajon(id, h)` resuelve **la pregunta y el armado en el MISMO `_vCon`** —con dos
contextos la vista podría cambiar entre uno y otro— y lo consumen los **dos** cajones, cada uno
con el nodo que **su** mudanza mueve: `cine-dop-slot` el Doppler y `d2-cajon` el 2D.
⚠️ **`_medCalCartel` CAPTURA `const _Vc = _V` Y ATA «Calibrar ahora» A ESA VISTA**: ese botón corre
cuando el médico lo aprieta, o sea **fuera de todo contexto de vista**, así que sin esto el cartel
salía por la B y la calibración arrancaba en la A — el cruce silencioso que el MAPA de `_vNueva`
documenta para toda función que espera algo.
**El aviso de arriba no cambió de dueño** —`_medCalAvisoSync`, que ya es por vista— y lo único
nuevo es que se lo llama **también cuando el armado se frena**: con el cartel en pantalla
`_medEstado` no corre y el renglón quedaba viejo. ⚠️ **El aviso y el cartel pueden nombrar ejes
distintos sin contradecirse**: el aviso describe la herramienta **activa** y el cartel la que se
está **armando**.
**Medido**: con la B calibrada el cartel **no sale** y el destino se arma (`ao.vmax`,
`herrB:'vel'`); con la B **sin** calibrar **sí** sale, con «Calibrar ahora» y sin armar nada, y el
aviso aparece en `b-cine-cal-nota` y **no** en `cine-cal-nota`; sin eje de tiempo sale el cartel
**del tiempo** y **sin** botón; **con una sola vista, sin cambio**.

**TAREA 2 · LAS MARCAS PERTENECEN A SU CUADRO, CON UN SOLO DUEÑO.** `_medMarcaVisible(M)` contesta
«¿esta marca se ve en este cuadro y con el video quieto?» y consume `_medVideoCorriendo(V)`, que
mira el temporizador de **su** vista.
⚠️ **CON `M` EN `null` CONTESTA SÓLO LA MITAD DEL VIDEO**, que es como el pintor pregunta «hay algo
que mostrar»: `_medTrazoAqui(null)` devuelve `true`, así que lo único que decide es el
temporizador — **así no hay un segundo lugar que vuelva a preguntar por el video**.
⚠️ **CADA VISTA DECIDE POR SU PROPIO TEMPORIZADOR**, que es el patrón que P13 (1k) ya fijó para
este mismo observador. Medido: con la A corriendo y la B quieta, la A no dibuja **nada** y la B
sigue mostrando su `55.5 mm`.
`_medPintar` vuelve **antes de tocar una sola colección de medidas**: este camino no borra, no
guarda y no mueve nada, así que al pausar vuelve todo.
⚠️ **LA LÍNEA DE CALIBRACIÓN SE QUEDA VISIBLE AL REPRODUCIR, Y ES UN SUPUESTO DECLARADO** (L16-a):
la regla y la línea del cero son de la **imagen** y no del cuadro, así que esconderlas mientras el
video corre le sacaría al médico la única forma de ver con qué escala se está midiendo. Es la
misma razón por la que `medReset` las conserva y por la que no entran al almacén por cuadro.
`_lineaCero` es un ayudante local con **UNA** definición y **DOS** llamadores: con el cuerpo
copiado, el día que el rótulo o el color cambien la línea se vería distinta según si el video está
quieto o en marcha.
**El área guarda su `loop` y su `cuadro`** —el mismo par que `_contornoLargo` ya guarda para el
strain y el LARS, con el mismo dueño leyéndolo— y el pintor filtra con `_medMarcaVisible`.
⚠️ **NO LLEVA LA EXCEPCIÓN DE «LAS DOS JUNTAS»** que el strain del VI y el del VD sí tienen: ahí
mirar las dos superpuestas es el punto del método y acá el pedido es lo contrario. **Falla hacia
DIBUJAR**: una marca sin cuadro —de antes del lote o restaurada— se sigue mostrando, y **TC-1095
(B1)** lo mide como control.
**Medido**: la tinta pasa de **1576 a 0** con el video en marcha y la línea **todavía en
`_medLineas`**; quieto se dibujan `50.0 mm` y `37.5 mm` y en marcha **sólo** `50.0 mm`; al pausar
vuelven las del cuadro; la diástole del VD **no** se dibuja en el cuadro 5 y la sístole sí, y al
volver al 0 se da vuelta, con las **dos** áreas guardadas y el FAC en **40 %**.

**TAREA 3 · LAS SIETE FILAS QUE FALTABAN.** `ORI_CAT` pasa de **9 a 16**, `ORI_FUENTES` de **7 a
8** (sólo `camaras`, Lang 2015) y los globos `ori-*` de **9 a 16**; `VINFO` de **166 a 173**.
**NINGÚN CORTE NUEVO**: cada fila le pregunta a un dueño que ya existe —`_oriEstenGrado` con los
centinelas de cada selector, `_ccContr` para el peor segmento, `aiVolClasificar` /
`aiAreaClasificar` / `aiDiamDilatado` en el orden en que la app los prioriza, y `adAreaCat`—.
⚠️ **LOS CENTINELAS SON TRES DISTINTOS**: `em_grado` y `ep_grado` usan `sin`, `et_grado` usa `sin`
y además la app descarta `Sin estenosis`, e `ip_grado` usa `Sin insuficiencia`. Se leen con los
MISMOS con los que `_cuadValvLineas` ya los descarta: con una lista propia, el día que un selector
gane una opción la fila diría que hay estenosis sobre un campo vacío.
⚠️ **`ip_grado` NO PUEDE USAR `_oriInsufModSev`**: ese lector espera los códigos `'2'`, `'3'` y
`'4'` de las otras tres regurgitaciones y `ip_grado` guarda el **texto** del grado. Es la misma
regla sobre otro vocabulario, no una regla distinta.
**Cada frase se leyó en la biblioteca y se verificó literalmente, con el folio comprobado en el
encabezado impreso de CADA hoja**: Baumgartner 2009 folios **11-12, 16-17 y 19** (folio = hoja),
Mukherjee 2025 folios **143, 176, 177 y 178** (folio = hoja + 140) y Lang 2015 folios **11 y 24**
—**regla NUEVA, folio = hoja**, comprobada en las hojas 1, 11, 12, 24 y 25—.
⚠️ **LA FILA DE LA AURÍCULA DERECHA NO LLEVA ETIOLOGÍAS, Y LA PREMISA DE LA ORDEN ERA FALSA EN SUS
DOS MITADES.** El folio 144 es el **ventrículo** derecho y la aurícula está en el **143**, donde la
fuente dice otra cosa: que puede estar aumentada en **normales** —deportistas y varones— incluso
indexada, y que se considera anormal **en contexto** o con hallazgos acompañantes. La fila lleva
sólo eso más lo verificado en los folios 176 y 177 —la fibrilación auricular de larga data y la
hipertensión pulmonar con presión sistólica por encima de 70 mmHg—. **No se inventó ninguna
etiología** y **el texto de la app NO dice que la fuente no las enumere**, porque la regla fija del
2026-11-04 lo prohíbe. Declarado en **L16-c**, con la decisión que queda para el médico.
⚠️ **LOS TRASTORNOS SECTORIALES ACTIVAN CON `peor >= 1`, o sea TAMBIÉN CON ANEURISMA.** El pedido
nombra tres códigos; el aneurisma es el cuarto y es la forma más severa del mismo hallazgo, así
que dejarlo afuera habría dejado el peor caso sin orientación. Declarado en **L16-b**.
⚠️ **`ORI_FUENTES.vd` PUBLICA EL TÍTULO ABREVIADO Y NO SE TOCÓ**: el completo está en
`FUENTES.md`, y cambiarlo cambiaría el ⓘ de la fila del ventrículo derecho, que es una de las
nueve que la orden manda no tocar. **L16-d**.
**Medido**: cada fila aparece con su condición y **NO** sin ella —IP leve, motilidad normal, AI con
volumen indexado normal y AD con área normal dan **cero** filas—; el cajón dibuja **7** filas en
**2** grupos con sus **4** columnas, **7** globos todos registrados, **CERO controles y CERO ids**
adentro, el pie palabra por palabra y **cero** celdas vacías; «Nuevo estudio» lo deja en cero
filas con el botón oculto. **Las NUEVE filas viejas quedan IDÉNTICAS texto por texto** —9 de 9,
comparando los seis campos de cada una— y **ninguna fuente vieja cambió**.

**COBERTURA: CUATRO casos nuevos, TC-1093 a TC-1096**, y los cuatro caen **0/4 contra `259dac1`**
con el mismo archivo de casos y sólo el `index.html` distinto: **tres por su denominador
declarado** —las funciones dueñas no existen en ese árbol— y **TC-1096 por sus condiciones**.
**NINGUNO por excepción**, leído motivo por motivo. **DOS casos adaptados**, **TC-471** y
**TC-500**, por el conteo de globos (**166 → 173**), los dos cayendo contra la base y exigiendo
**tres claves por nombre** —una vieja y dos nuevas— para que el conteo no pase sólo por el número.
**Ninguna condición se aflojó.**

**30/30 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después y las **30 anclas verificadas ANTES** de correr. Al menos **dos
por grupo de cambio**, y **siete no revierten nada: la aplican DE MÁS**, porque las condiciones
que las matan son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ UNA SOBREVIVIENTE Y ERA UN HUECO REAL.** La **13** retira el repintado
inmediato de `cineToggle`, y el caso medía a los **300 ms**: a esa escala el pintor de `cineIr` ya
tapa las marcas igual, así que la mutación pasaba en verde. Lo que faltaba es medir que se
esconden **en el acto**. Se cerró con la condición **(D0)** de TC-1094, que lee la **tinta** y no
los rótulos —**el lector de rótulos REPINTA y taparía la diferencia**— con su propio denominador,
y la mutación **muere**.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda
relacionada**: los **255** casos cuyo cuerpo toca el visor, la medición, el cajón Doppler o la
orientación, seleccionados por el **patrón de su propio cuerpo** y no a ojo
(`scripts/_lotes_l16.sh`), más **TC-753** aparte. Los demás **no se ejecutaron**, y se declara.
**249/255 en SEIS lotes**, en UNA sola pasada sobre el árbol sellado, con los **255 ejecutados**,
**ningún lote cortado por tiempo** y el md5 de `index.html` **idéntico** al abrir y al cerrar
(`89069c17`). **Los cuatro casos nuevos y los dos adaptados en verde, y TC-753 también.**
Los **SEIS** rojos quedan caracterizados y **ninguno es de esta tanda**, medido de las dos formas
que esta casa manda:
· **TC-899** y **TC-900** fallan **idéntico contra `259dac1`** en su mismo lote 5, con el mismo
  archivo de casos y sólo el `index.html` distinto: **preexistentes**, los dos ya declarados.
· **TC-557** y **TC-601** pasan **1/1 corridos aislados** y fallan **idéntico contra `259dac1`**
  en su mismo lote 3: **sensibilidad de lote preexistente**. TC-557 ya estaba declarado (`TGA-h`);
  **TC-601 no estaba en ninguna lista y queda declarado ahora**.
· **TC-1013** pasa **3/3 corrido aislado**: es el intermitente que el lote 14 declara como
  preexistente en los dos árboles.
· **TC-1078** pasa **2/2 aislado** y falla **idéntico contra `259dac1`** en su mismo lote 6: es la
  sensibilidad de lote que **L15-n** ya declara.
  ⚠️ **Y ÉSTE SE MIDIÓ CON CUIDADO PORQUE TOCA EL MISMO MECANISMO QUE LA TAREA 2**: su condición es
  «cada contorno del LARS se dibuja sólo en el cuadro en que se trazó», o sea el mismo
  `_medTrazoAqui` que esta tanda hizo consumir a `_medMarcaVisible`. **No es regresión**: contra la
  base, con el mismo archivo de casos y la misma composición de lote, sale rojo igual.
⚠️ **Y DE PASO QUEDÓ MEDIDO QUE TC-551 SALIÓ ROJO EN LA BASE Y VERDE EN EL ÁRBOL VIVO**, que es
exactamente la intermitencia que su propia declaración (`COR-f`) describe.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo.
**Sin huérfanos nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la
línea base exacta, medida con la máquina sola —y ninguno es de esta tanda: son los
`input.ind-chk` de los acordeones de Evidencia, que es el **M5-n** que decide el médico—.

⚠️ **CUATRO TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) **El fixture del Doppler era un MODO M**:
con `uy` en CM y `ux` no en CM, `_medVelBloqueadaM` bloquea la herramienta Velocidad **a
propósito** —ahí el eje vertical es distancia— y la escena no reproducía el caso del médico; el
fixture lleva `uy: 0`. (2) **La escena se arrastraba de la anterior**: las dos vistas viven en la
MISMA página, así que la A se quedaba con la herramienta de la escena de arriba y entonces las
**dos** eran dueñas posibles del cajón —el desempate caía en la activa y la medición decía que el
arreglo no andaba sobre una escena que no era la del médico—; la escena se **declara**. (3) **El
área se empujaba a mano en la sonda**: `_medAreas.push` saltea justo la línea que guarda el cuadro,
así que D3 seguía «sin arreglar»; se traza por su camino real, `_medTrazo` + `_medAreaUp`. (4) **El
nodo que se muda no es el cajón**, arriba.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por trigésima segunda
tanda seguida, y se declara en vez de dejarlo pasar: la orden acotaba a tres tareas y no la pedía.
Lo que hay que mudar hoy es todo lo anterior al **lote 15**.

Lo declarado, en **L16-a** a **L16-h**; el mapa, en
`docs/mapa/l16-vista-cajon-marcas-orientacion.md`; las fichas, en
`docs/mapa/tests-fichas-1093.md`; las tres fuentes con sus reglas de folio y sus frases literales,
en `docs/fuentes/FUENTES.md` → «El lote 16»; los pasos manuales, en
`docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (cuatro pasos, **L16-1** a **L16-4**); las sondas, en
`scripts/_probe_l16_t0.mjs` y `scripts/_probe_l16_t3.mjs`, cada una con su cuerpo aparte; el
barrido, en `scripts/_mut_l16.py`.

**El lote 15 (2026-11-29) — la Fallot reparada con sus campos propios, el visor en pantalla
completa, las capas que no se veían y «Causas a considerar».** CUATRO tareas y SEIS commits —uno
por tarea, el de cierre de la TAREA 3, el que cierra lo que la banda destapó y el de
documentación—. Sello **`v20261129-0017`**, md5 **`3eb7d8e6`**, **198.727** líneas. Línea base **`0bdd9d8`**, el cierre del lote 14 y a la vez
`origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. **CERO**
`<input>`, `<select>` y `<textarea>` nuevos —así que **cero campos guardados nuevos** y las **457**
columnas quietas **por construcción**— y **UN** solo id nuevo en el marcado, `ori-btn`, que no cae
en ninguno de los treinta y seis barridos destructivos por sufijo o prefijo del archivo.

**TRES PREMISAS DEL PRE-CHEQUEO RESULTARON FALSAS, Y DOS CAMBIARON QUÉ HABÍA QUE HACER.**
(1) **El Ø del TSVD NO despertaba la Fallot reparada**: `tdf_tsvd_ro` es el espejo de solo lectura
de `tsvd_diametro` y **nunca** estuvo en `hayDato` —medido, con 28 mm cargados la sección sigue
devolviendo `null`—. No hubo nada que sacar. (2) **La franja de reproducción NO tapaba el borde
inferior de la imagen**: medido en pantalla completa real a 1440×810 con la columna visible, la
imagen termina en y=739 y la franja arrancaba en y=758, o sea **cero** píxeles tapados y 71 px de
aire debajo; el flotado no le estaba dando alto a la imagen, porque la reserva de `--cine-imgh` ya
incluye el reproductor. (3) Y a favor de la app, **la caída de la capacidad de ejercicio faltaba**
en la compuerta: la decisión del médico la enumera y, medido, con sólo ese campo cargado la
sección **no** se despertaba.

**TAREA 1 · LA FALLOT SE DESPIERTA SOLO CON SUS CAMPOS PROPIOS, Y ERAN DOS PUERTAS.** La compuerta
pasa de `gradT` a **`gradProp`** en su dueño único: `gradT` cae al gradiente **calculado** de la
válvula pulmonar, así que con sólo la velocidad pulmonar del Doppler cargada la sección devolvía un
objeto cuya primera frase es «Tetralogía de Fallot reparada» —medido: `vp_vmax = 1 m/s` →
`calcVP()` escribe `vp_gmax = 4` → las **dos** secciones de Evidencia y la tarjeta de C. Congénitas
en pantalla—. Y el mismo campo se escribe **a mano**, así que el gradiente pulmonar tipeado en
Válvulas la despertaba igual. Es la misma regla que esta función ya aplica a `ip_grado` y a `tv`.
**1.2 intacto**: una vez despierta, el calculado sigue completando el texto —36 mmHg con su
aposición— y el propio lo pisa con su aviso de discrepancia.
**1.3** · el rótulo «Conclusión» pasa **arriba** del texto con el molde **medido** que el FOP ya
tiene escrito para el mismo defecto, en una **clase propia** y no en `.calc-row`, que la comparten
cientos de filas de la app. Medido a 1440 px con la columna en 320: rótulo en y=815 con 15 px de
alto y valor en y=833 con ocho renglones, **sin cruce**. Ni una palabra del contenido cambia.

**TAREA 2 · EL BOTÓN «CASI IMPERCEPTIBLE» ERA UNA LÍNEA.** `cineFsSync` hacía
`b.innerHTML = glifo` y con eso **borraba el `<span>`** que `ibtn` emite, o sea el círculo negro,
el borde blanco y el color de `.cine-imgb > span`: medido en la línea base, `innerHTML` igual a
«⛶» pelado y color computado **`rgb(0,0,0)`**, un glifo negro sin halo sobre una ecografía. Su
hermano `cineMaxSync` lo hacía bien, escribiendo **dentro** del span por su id. ⚠️ **Y el glifo de
SALIR era `&#9986;`, que es U+2702 BLACK SCISSORS: una tijera.** Hoy los dos iconos se **dibujan**
con `createElementNS` y el botón lleva color propio —azul **fijo**, no `var(--accent)`, porque se
pinta encima de la ecografía, que no cambia con el tema—, con el glifo blanco a **6,84:1**.
**El modo «solo video»** nace con su botón justo debajo. ⚠️ **MUDA EL ENVOLTORIO `cine-recorte` Y
NO DIBUJA UN SEGUNDO CANVAS**: con un canvas propio habría dos dibujantes del mismo cuadro —el
doble de JPEG decodificados por cuadro mientras se reproduce— y, peor, **dos verdades** sobre cuál
cuadro se está viendo. Y **el encaje no se reescribe**: `_cineRecorteAplicar` ya pone en el
envoltorio `width:100%`, `aspect-ratio` y `max-width: calc(var(--cine-imgh) * ratio)` con `var()`,
así que alcanza con que la capa redefina la variable a `calc(100vh - 64px)`. Medido a 1200×766 con
un fixture de 1016×708: video en **1007×702 sin deformar** (1,4350 contra 1,4345), franjas negras a
los costados, **CUATRO** botones visibles y **UN** deslizador y **ninguno más**, contador de 13 px
a **17,4:1**, canvas de medición escondido, cero racimos, cero columna y cero capturar, y **CERO
ids propios**. A los 3 s los controles quedan en opacidad 0 y sin eventos mientras **el de salir se
queda visible en 0,42**, y al mover el mouse vuelven. Esc sale, el espacio reproduce y pausa, las
flechas pasan de cuadro.
**2.3 · SALIR VUELVE AL ESTADO, Y ES POR CONSTRUCCIÓN**: la capa no lee ni escribe `_medLineas`,
`_medAreas`, `_medCalib`, el cuadro ni la clase de la columna. Medido con denominador real: antes,
dentro sin tocar nada y después, lo medido es el mismo —una línea de 42,5 mm, un área de 3,21 cm²,
calibración 0,1234, cuadro 5, herramienta y columna— y la caja del canvas vuelve **exacta**.
Cambiando de cuadro **dentro** del modo, lo medido del cuadro 5 se guarda y **reaparece idéntico**
al volver a él: es la función de P11, no una pérdida.
**2.4** · la franja de reproducción **ocupa su propio renglón**, que es la primera de las dos
opciones que el punto 2.4 ofrece, así que no está encima de la imagen **por construcción**; y el
contador pasa de **3,27:1 sobre una zona clara** a **17,5:1**. ⚠️ **El color salió del estilo EN
LÍNEA y pasó a una regla**, porque un `color` en línea le ganaba al selector y la regla estaba
escrita y **no aplicaba** —medido—; el tamaño Normal queda idéntico, `rgb(154,163,188)`.
**2.5** · sin la API el botón **no finge**: cae al tamaño grande, `cineFsActiva()` sigue en falso y
el título no cambia.

**TAREA 3 · EL CUADRO QUE SE ABRÍA INVISIBLE, Y UN DUEÑO ÚNICO PARA DIEZ CAPAS.** El navegador
pinta el elemento en pantalla completa y sus descendientes, y nada más; las diez funciones que
abren una capa del visor montaban con `document.body.appendChild`, o sea **fuera** de ese subárbol.
Medido de las dos formas que esta casa manda: con el cuadro abierto en pantalla completa **real**,
`document.fullscreenElement.contains(cuadro)` daba **falso** y el píxel central de la pantalla
**seguía siendo el verde puro del fixture** (`0,255,1`), o sea que no se pintaba ni su velo al 55 %.
Hoy todas pasan por **`_cineCapaMontar`**, cuyo destino lo decide **`_cineCapaDestino`**
preguntando por el `fullscreenElement` que declara el **navegador** y no por `#cine-ov`: la regla
no es «si el visor está en pantalla completa», es «si hay algo en pantalla completa, la capa va
adentro». Y se reubica **en los dos sentidos** por `_cineCapasReubicar`, colgada de `cineFsSync`,
con el **foco repuesto** porque mover un nodo es quitarlo y reinsertarlo. **Ni un id nuevo**: la
marca es el atributo `data-cine-capa`.
Medido con clics reales: con el cuadro abierto el píxel central pasa a **`24,28,39`** —el fondo de
su caja— y queda montado en `cine-ov`; **la caja mide igual en los dos lados** (360×186, mismo
fondo, misma letra de 13 px, mismo radio); al salir vuelve al body con el valor «12.5» intacto y el
campo enfocado; al volver a entrar, una capa movida con el foco repuesto. Los otros **cinco**
caminos —el globo ⓘ por su botón real, el cartel de la escala, el selector de cineloop, la
calibración de velocidad, un aviso propio y una pregunta propia— montan dentro: **capas fuera del
subárbol, CERO**.
⚠️ **Y UN EFECTO DE LA PROPIA TAREA 3, ENCONTRADO Y CERRADO EN LA MISMA TANDA**: `_cineCapaEncima`
recorría `document.body.children` y nada más, porque hasta esta tanda las capas eran hijas del
body. Desde que se montan dentro del elemento en pantalla completa dejaron de serlo, así que la
función devolvía **falso** con una capa abierta encima y el oyente de Escape del visor **se comía
el Escape que le toca al cuadro**, cerrando la pantalla completa en vez de cerrar el cuadro. Hoy
mira las dos listas con la **misma** prueba. Medido: con el cuadro abierto `_cineCapaEncima()` da
true y Escape cierra **el cuadro**, dejando el visor en pantalla completa.

**TAREA 4 · «CAUSAS A CONSIDERAR», Y NO ES LA EVIDENCIA DE CONDUCTA.** El panel de Evidencia dice
QUÉ HACER con su clase y su nivel; esto dice QUÉ PENSAR ante un hallazgo alterado. Medido sobre el
texto del cajón: **CERO** apariciones de «indicad», «se recomienda», «tratamiento», «Clase I»,
«Clase II», «nivel de evidencia», «anticoagul», «debe iniciar» y «conducta», y **CERO** nombres de
guía o folios fuera del globo.
El cuadradito es `position:absolute` sobre un envoltorio nuevo del propio botón «Evidencia», y de
eso depende el punto 4.1: medido en los seis cruces, con filas y sin filas las cajas de «Frases»,
«Evidencia», el de Cuadros y el textarea del informe son **idénticas**, el cuadradito queda
centrado a **0 px** del centro de Evidencia y pegado a su borde de abajo, se ve de **12×12** sin
texto ni número y dice cuántas filas tiene en su `title` y su `aria-label`.
⚠️ **EL ÁREA TÁCTIL ES DE 26 px Y NO DE 44, y el pedido lo prevé**: un área de 44 centrada en un
botón de 12 pegado al borde de Evidencia se extiende **16 px hacia arriba**, dentro de Evidencia.
Declarado en **L15-b**, con la decisión que queda para el médico.
El cajón es **flotante y sin velo** —`role=dialog` y **sin** `aria-modal`—, y el «tocar afuera» lo
detecta un oyente del documento: un velo que reciba el toque se come el teclado del textarea del
informe, que es lo que el punto 4.2 manda conservar. Medido: con el cajón abierto el textarea queda
**enfocado** y recibe lo tipeado, y el cajón sigue abierto. Cierra con la X, con Escape y tocando
afuera, las tres medidas. Se crea al abrir y se destruye al cerrar: **cero ids** y **cero controles
con id** adentro.
**NINGÚN CORTE NUEVO Y LA ACTIVACIÓN EN UN SOLO DUEÑO**: la función `hay()` de cada entrada de
`ORI_CAT`, recorrida por `oriFilas()`, que es la que consumen el botón, el cajón y el repintado.
Cada fila pregunta por la categoría que la app **ya** calcula. Medido fila por fila con sus
controles negativos: **la IP leve no activa nada**, la diastólica «normal» e «incompleto» tampoco
—y esa lista está **censada** en los cuatro algoritmos: activan `g1`, `g2`, `g3` y `elevada`— y un
SGL de −22 % tampoco.
**NUEVE FILAS, TODAS CON FUENTE LEÍDA EN LA BIBLIOTECA**, con su regla de folio comprobada en el
pie o el encabezado **impreso** de varias hojas: Japp 2016 Tabla 1 (hoja 3, folio 2998), ESC 2023
Tabla 18 (hoja 49, folio 3551) y su Tabla 6 (hoja 20, folio 3522), HFA-PEFF 2019 Tabla 2 (hoja 6,
folio 3302), Thomas 2025 Figura 6 (hoja 12, folio 996), Mukherjee 2025 (hoja 6, folio 146), Zoghbi
2017 Tablas 5, 9 y 12 (hojas 17, 33 y 44, folios 319, 335 y 346) y Baumgartner 2009 Figura 1 (hoja
2, folio 2). **Los folios van a `FUENTES.md` y NO a la pantalla**: el ⓘ cita autor, revista y año.
⚠️ **SIETE FILAS NO SE MUESTRAN PORQUE LA BIBLIOTECA NO LAS SOSTIENE**, y están declaradas con el
documento que haría falta para cada una: trastornos sectoriales, aurícula izquierda, aurícula
derecha, insuficiencia pulmonar, estenosis mitral, tricuspídea y pulmonar. `Lang 2015` da **cero**
resultados buscando causas de dilatación auricular y Zoghbi 2017 no trae tabla de la pulmonar. El
mecanismo queda completo igual, que es lo que el punto 4.6 pide. → **L15-f**
**ES UN PANEL DE LECTURA**: el censo de los **1138** controles con id del documento es **idéntico**
antes y después de abrirlo, y `oriSync` —que sólo pinta— entra en `ESPEJOS_VIVOS`. «Nuevo estudio»
lo deja en cero filas con el botón sin existir.
Y la masa del VI sale a su dueño único **`_viMasaDevereux`**, que `calcVI` **consume**: leerla
desde acá habría sido una **segunda derivación** del mismo número. El valor no cambia.

**COBERTURA: CUATRO casos nuevos, TC-1089 a TC-1092**, uno por tarea, y los cuatro caen **0/4
contra `0bdd9d8`** con el mismo archivo de casos y sólo el `index.html` distinto: **TC-1089 por
condiciones reales** —`concl=OBJETO` con sólo la Vmax pulmonar, `secs=2`, el gradiente a mano
también— y los otros tres por su **denominador declarado**. **Ningún caso existente hubo que
adaptar.**

**41/42 MUTACIONES DIRIGIDAS MUERTAS CONTRA SU CASO Y LA RESTANTE CONTRA LA SONDA**, en un worktree y
**nunca** sobre el vivo, con el md5 del vivo **idéntico** antes y después y las **40 anclas
verificadas ANTES** de correr. Al menos **seis por tarea**, y **cinco no revierten nada: la aplican
DE MÁS**, porque las condiciones que las matan son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ SIETE SOBREVIVIENTES Y DIJERON TRES COSAS DISTINTAS.** **Dos huecos
reales de cobertura**, cerrados con condiciones nuevas y sin aflojar una mutación: el fondo del
botón de pantalla completa se medía contra un color **escrito en el caso** y contra «no
transparente», así que devolverlo al negro de sus hermanos pasaba en verde —hoy se mide contra el
fondo **computado real** y se exige que sea **distinto** del de sus hermanos—; y la reubicación de
las capas se probaba llamando a `_cineCapasReubicar` **directo**, así que sacársela a `cineFsSync`
—que es por donde el evento del navegador entra— pasaba igual: hoy el caso llama al **dueño**.
**Cuatro mal escritas o mal dirigidas**: una declaraba una constante y no la usaba; una devolvía el
envoltorio al **final** de su padre, que es **equivalente** porque `cine-recorte` es hijo único de
`cine-lienzo`; una apuntaba a `_medCalCartel` creyendo que era el globo ⓘ; y una agregaba la IP leve
a una fila que **la IM ya activaba**. **Y una que muere contra la sonda y no contra el caso**: en el
arnés del suite el `activeElement` **sobrevive** a la mudanza del nodo, así que la reposición del
foco no se observa desde ahí —medido: en Playwright mover el contenedor de un campo enfocado deja
`activeElement` en `BODY`, y con la mutación aplicada `_probe_l15_t3.mjs` publica
`focoRepuesto: false` contra el `true` del árbol sano—. Declarada.
⚠️ **Y AL REHACER EL BARRIDO SOBRE EL ÁRBOL FINAL APARECIÓ UN HUECO REAL MÁS, cerrado con un
denominador y sin aflojar la mutación.** Las **dos** mutaciones nuevas atacan los dos arreglos que
la banda destapó, y la que vuelve a dejar el resultado de la diastólica sobreviviendo a «Nuevo
estudio» **sobrevivía**: corrido **solo**, TC-1092 arranca con `_diastResult` ya en `null`, así que
la escena **nunca montaba** el caso que el arreglo cierra y **(A1) pasaba por suerte**. Hoy la
escena **siembra** un resultado que activa fila antes de limpiar, con su propio denominador
—**(DENOM A)**—, y la mutación muere. Es la misma lección que PR9 pagó con el promedio que no caía
en un medio exacto.

⚠️ **Y LA BANDA DESTAPÓ DOS DEFECTOS MÍOS QUE LA LECTURA NO, LOS DOS ARREGLADOS EN EL
PRODUCTO.** (1) **`oriSync` quedó PRIMERO de `ESPEJOS_VIVOS`, y el comentario que está justo arriba
de esa línea ya avisaba**: **TC-700 (A5)** y **(A6)** fijan que el primero del embudo es
`ccPuertaSync` —«un dato, una sola puerta», y es la **única** entrada de ese registro que escribe un
campo del estudio—. `oriSync` pasó detrás; su posición relativa al resto no importa, porque sólo
pinta. (2) **El resultado de la diastólica sobrevivía a «Nuevo estudio»**, así que la fila de
función diastólica aparecía con el formulario **en cero**: `_diastResult` es un global que ningún
barrido de `limpiarCampos` toca —no es un `input`, ni un `select`, ni un `.calc-row span[id]`, ni
termina en `-aviso`— y esa función **no pasa** por el embudo de `RECALC_MODULOS`. Hoy se pone en
`null` al final de `limpiarCampos` —un estudio nuevo no tiene resultado, y `diastValsalvaSync` ya
trata el `null` como «no fresco» mientras el informe llama a `calcDiastol` antes de leerlo— y
**`oriSync` se llama ahí**, por el mismo motivo que el Forrester, el dibujo del VD y el corazón
maestro: su único enganche es el barrido de `ESPEJOS_VIVOS`, que cuelga de un **evento de campo**,
y `limpiarCampos` escribe los `value` a mano sin disparar `input`, así que el cuadradito se quedaba
con las filas del paciente anterior hasta el gesto siguiente.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda
relacionada**: los **635** casos cuyo cuerpo toca la Fallot reparada, el visor y su pantalla
completa, la medición y sus capas, la Evidencia o el informe, **más la banda del pendrive entera**,
seleccionados por el **patrón de su propio cuerpo** y no a ojo (`scripts/_lotes_l15.sh`). Los demás
**no se ejecutaron**, y se declara. **626/635 en QUINCE lotes**, con los **635 ejecutados**, **ningún lote cortado por tiempo** y el
md5 de `index.html` **idéntico** al abrir y al cerrar (`3eb7d8e6`). **Los cuatro casos nuevos en
verde**, y los seis que la tanda tocó —TC-471, TC-500, TC-700, TC-795, TC-938 y TC-1079— también.
Los **NUEVE** rojos quedan caracterizados y **ninguno es de este lote**, medido de las dos formas
que esta casa manda:
· **TC-376**, **TC-406** y **TC-900** fallan **también aislados** y fallan **IDÉNTICO contra
  `0bdd9d8`** con el mismo archivo de casos y sólo el `index.html` distinto: **preexistentes**.
· **TC-182**, **TC-551**, **TC-899** y **TC-1000** pasan **1/1 corridos aislados**: sensibilidad de
  lote, los cuatro ya declarados.
· **TC-1076** y **TC-1078** pasan **aislados** en el árbol vivo **y** contra `0bdd9d8`: sensibilidad
  de lote del lote post-PR13, declarada ahora en **L15-n**.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE EL ÁRBOL CAMBIÓ DESPUÉS.** Aquella dio
**619/635** con **DIECISÉIS** rojos, y **SIETE eran míos**: los dos defectos de producto de arriba
—TC-700 y las cinco condiciones de TC-1092— más **TC-471**, **TC-500**, **TC-938** y **TC-795**, que
son consecuencia autorizada del envoltorio y del registro de globos, y **TC-1079**, cuya condición
la TAREA 2.4 invierte. Esta casa no informa un número de una pasada hecha sobre otro árbol.
⚠️ **Y EL LOTE 15 SE REHIZO ENTERO con el archivo de casos final: 5/5**, con el md5 del árbol
idéntico al abrir y al cerrar. No se rehizo la pasada completa y se declara con su motivo:
**`index.html` no cambió** y lo único que se movió fue el barrido de Escape del final de TC-1091
—**L15-m**—, que sólo alcanza a su propio lote. Es el mismo criterio con que la 3A, el prompt 4,
P9, P10, PR6, PR7 y PR12 no rehicieron la suya.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta —y
ninguno es de este lote: son los `input.ind-chk` de los acordeones de Evidencia, que es el **M5-n**
que decide el médico—.
**LOS SEIS CRUCES** de los tres anchos (1440×900, 900×800 y 390×844) por los **dos temas reales**:
el cuadradito oculto sin filas y visible con nueve, centrado a 0 px, **sin mover un solo elemento**,
el cajón dentro de la pantalla con sus nueve filas y botones de 44 px, **cero** textos recortados y
**CERO** errores de consola y de página. A 390 px la tabla desplaza **388 px dentro de su
envoltorio** y el documento **cero**; el desplazamiento de 30 px a 900 px es **preexistente**, el
que el lote 14 ya declara.

⚠️ **LA PANTALLA COMPLETA REAL SÍ SE PUDO PROBAR, Y COSTÓ MEDIA HORA ENCONTRAR POR QUÉ NO:**
`requestFullscreen` exige un gesto del usuario **y la ventana al frente**. Sin `bringToFront()`
Chrome la rechaza con **«not granted»**, y el síntoma es idéntico a «la API no existe» —el botón
cae al tamaño grande por su propio respaldo—. Con la ventana al frente, `fullscreenElement` queda
en `cine-ov` y todo lo de la TAREA 3 se mide con clics de verdad. **El arnés del suite no la trae
al frente**, así que TC-1091 mide el **mecanismo** sustituyendo lo que el navegador declara, que es
exactamente lo que el dueño único lee. Declarado en **L15-g**.

⚠️ **Y DOS TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) **El puente de diálogos del arnés envuelve
`avisoProp`, `pedirProp` y `preguntaProp`** y les pasa el texto al nativo que el caso tenga
sustituido: TC-1091 disparaba `preguntaProp` sin sustituir `confirm`, y el **confirm nativo bloqueó
la página para siempre** —una corrida colgada, exactamente lo que este archivo documenta—. Y con el
puente **armado** esas dos capas no montan nada, así que para medirlas hay que desarmarlo con
`__t.propPuenteOff()`. (2) **La barra invertida no sobrevive al template literal** del cuerpo de un
caso: escribí `/[\d.]+/g` para partir un `rgba()` y el patrón llegó con la letra en vez de la
clase, así que `_medLumDe` recibió basura y el caso cayó con «reading 'L'». Se cerró **no usando
ninguna expresión regular**. ⚠️ **Y el acento grave dentro de mis propios comentarios**, por
cuadragésima primera tanda seguida: el guardián de `scripts/_casos_l15.py` los cuenta y **aborta
antes de escribir**, y abortó.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por trigésima primera
tanda seguida, y se declara en vez de dejarlo pasar: la orden acotaba a cuatro tareas y no la
pedía. Lo que hay que mudar hoy es todo lo anterior al **lote 14**.

Lo declarado, en **L15-a** a **L15-h**; el mapa, en
`docs/mapa/l15-fallot-visor-orientacion.md`; las fichas, en `docs/mapa/tests-fichas-1089.md`; las
nueve fuentes con sus siete reglas de folio, en `docs/fuentes/FUENTES.md` → «El lote 15»; los pasos
manuales, en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (cuatro pasos, uno por tarea); las sondas, en
`scripts/_probe_l15_t0a.mjs`, `_t0b.mjs`, `_t1.mjs`, `_t2.mjs`, `_t3.mjs`, `_t4.mjs` y
`_probe_l15_anchos.mjs`, cada una con su cuerpo aparte; el barrido, en `scripts/_mut_l15.py`; el
corredor de lotes, en `scripts/_lotes_l15.sh`; el insertador de casos con su guardián, en
`scripts/_casos_l15.py`.

**El lote 14 (2026-11-28) — el flujo del Strain VI, la calibración, un solo «Guardar en biblioteca»
y menos texto en la columna.** CUATRO tareas y SEIS commits —uno por tarea, el de cierre y el que
corrige el conteo, contados con `git rev-list --count origin/main..main` AL CERRAR—. Sello
**`v20261128-1550`**, md5 **`c4b55dec`**, **197.653** líneas. Línea base **`9dc1c9b`**, el cierre
del lote BIB-1 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. **CERO**
`<input>`, `<select>` y `<textarea>` nuevos —así que **cero campos guardados nuevos** y las **457**
columnas quietas **por construcción**— y **UN** solo id nuevo en el marcado, `cine-cal-nota`, que es
un `span` y no un control.

⚠️ **SU PRIMER NOMBRE TERMINABA EN «-aviso» Y HUBO QUE RENOMBRARLO**: `limpiarCampos` —«Nuevo
estudio»— barre `[id$="-aviso"]` poniendo `textContent` vacío, que es la trampa que **PANT-30** pagó
con `doc-aviso`, donde ese barrido se llevó puesto el botón del aviso. Acá el daño habría sido menor
—ese nodo lo reescribe `_medCalAvisoSync` en cada repintado— pero el id se eligió **fuera** del
barrido, que es la única forma de que no dependa de ese orden. Verificado uno por uno contra los
barridos por sufijo y por prefijo del archivo.

**TAREA 1 · EL FLUJO DEL STRAIN VI, SIETE CAMBIOS Y LOS SIETE MEDIDOS EN EL NAVEGADOR.**
**(1a)** Con un cineloop **abierto y real** —más de un cuadro— el panel abre **directo en el
trazado**, con el selector de ventana arriba: ya no se pide elegir de una lista el archivo que el
médico tiene delante. ⚠️ **EXIGE MÁS DE UN CUADRO Y NO ES UN DETALLE**: una imagen fija no tiene
diástole y sístole, así que darla por elegida mandaría a trazar los dos contornos sobre el **mismo**
cuadro —un strain de cero por construcción—.
**(1b)** Los tres botones A4C/A2C/A3C **nacen neutros**. Iban en `btn-primary` mientras la ventana
**no** estaba hecha, así que recién abierto el panel los **tres** se veían azules: el color decía
«elegido» sobre tres botones de los que ninguno lo estaba. Medido: tres botones, cero primary, cero
con acento; elegida una, el acento queda en **una**.
**(1c)** La lista trae **sólo cineloops reales**. Mezclaba los cuadros sueltos guardados —«Cuadro
110 de 161 · 1 cuadros»— y las tablas guardadas —«Medición», «Doppler — Aórtica»—, porque su filtro
sólo descartaba el tipo `'fija'` y una tabla se guarda con tipo **`'doc'`**. Elegir uno de ésos como
segunda vista dejaba el visor con UN cuadro: «no reproducía» y el contador decía «1 / 1», que es
exactamente lo reportado. El predicado es **`_vEsFija`**, el mismo del selector de «+ Vista», que da
verdadero para el tipo `'fija'` **y** para cualquier registro de un solo cuadro. Y una fija
**abierta** en el visor tampoco entra.
⚠️ **CENSADO: NINGUNA OTRA HERRAMIENTA USA ESTA LISTA.** El LARS y el strain del VD miden sobre el
cineloop abierto y no tienen selector; la segunda ventana del Simpson se declara dentro de la misma
vista. `_vElegirLoop` es **otra** lista —la del selector de vistas— y ofrece imágenes fijas **por
orden expresa de MEDIR-4a**: no se tocó, y queda declarado.
**(1d)** Cada contorno se dibuja **sólo en su cuadro** mientras la ventana está a medio medir, y los
**dos juntos** recién con las dos fases —ahí mirarlos superpuestos es justamente lo que hay que
poder hacer—. El trazado del strain guarda `loop` y `cuadro`, que es lo que el LARS ya hacía por
`_contornoLargo`, y el predicado salió a **`_medTrazoAqui`**, dueño único que comparten el LARS, el
strain del VI y el strain del VD. **Falla HACIA DIBUJAR**: un trazo sin cuadro —de antes de este
lote— se sigue mostrando. Medido **por píxeles**: 4577 en su cuadro, **CERO** en otro con una fase,
8614 con el par completo.
⚠️ **SIMPSON NO COMPARTE EL MECANISMO, y queda reportado sin tocar**: su dato sale de `_simpAceptar`
y no de `_contornoLargo`, y sus cuatro contornos son de **una sola** medición —la FEVI sale de
comparar diástole con sístole—, así que verlos juntos **es** el punto del método. → **L14-a**
**(1e)** Tres salidas en vez de una. «Rehacer este trazado» borra sólo lo pendiente; «Quitar» por
ventana borra **una** confirmada, preguntando y nombrándola; «Empezar de nuevo en X» reinicia **sólo
la ventana en curso** y avisa si hay algo confirmado en juego. ⚠️ **NINGUNA TOCA EL BULL'S EYE NI
LAS OTRAS VENTANAS, Y ES POR CONSTRUCCIÓN**: ninguna escribe fuera de `_strain.vistas[k]`.
⚠️ **`medStrainReiniciar` NO CAMBIÓ**: sigue siendo el reseteo **completo** que usa «🗑️ Limpiar»
—que lo avisa con todas las letras— y las **trece** escenas de la batería. Lo que cambió es **a qué
se ata el botón**.
**(1f)** «‹ Elegir otro cineloop» entra al paso de trazado —el punto 5 del reporte: elegido el
cineloop de la vista nueva no había cómo volver— y la lista gana «‹ Volver al trazado» **sólo si hay
algo a lo que volver**.
**(1g)** Los valores de dos ventanas no se mezclan, y es por construcción: cada par vive en su
casillero. Medido quitando una y reiniciando otra: el SGL baja de cuatro territorios a dos y la otra
queda intacta.

**TAREA 2 · LA CALIBRACIÓN, TRES PIEZAS Y UN DUEÑO POR PIEZA.**
**(2a)** El aviso deja la columna y pasa **arriba, a la derecha de «Etiqueta:»**, en una línea
corta. Sale de `_medCalFalta`, que ya era el dueño único de «qué falta calibrar», con un campo
`corto` por eje — así el cartel de MEDIR-5 y la línea de arriba no pueden decir que falta calibrar
cosas distintas sobre la misma imagen. Desaparece en cuanto la escala queda puesta, y «Recalibrar»
sobre la escala **del archivo** no lo trae de vuelta. Medido: con la escala descartada a mano **sí**
vuelve, porque entonces de verdad falta. Y la rama larga del panel guía queda en **una** oración.
**(2b)** `_medCalPuerta` se consulta cuando el médico **toca la imagen**: el arrastre de las **seis**
herramientas de contorno, el clic de Distancia y el de Velocidad. Si la herramienta necesita una
escala que no está, la app pasa **sola** a la de calibrar y anota a cuál volver.
⚠️ **SÓLO SI CALIBRAR VA A SERVIR EN ESE PUNTO.** `_medEscalaEn` **no** usa la calibración manual
**dentro** de una región declarada no medible: ahí gana el rechazo de la región, y con razón —sobre
un trazo Doppler el eje horizontal es TIEMPO y un milímetro no significa nada—. Sin esa guarda la
puerta mandaba a calibrar y el trazo se rechazaba igual: **dos gestos para el mismo «no se puede»**.
Medido con el dedo dentro de un Doppler: no interrumpe, y queda el rechazo explicado.
⚠️ **Y LA PUERTA DE VELOCIDAD PASA POR `_medEscalaVelFalta`**, el dueño único de «corresponde
ofrecer calibrar la velocidad». Sin eso reintroducía un defecto que esa función tenía cerrado: sobre
una imagen **2D** —los dos ejes en distancia— abría la calibración de una escala de **velocidad**, y
el número habría salido plausible. Medido en los dos lados.
⚠️ **CON EL EJE DEL TIEMPO DEVUELVE FALSO, y es una medición y no una omisión**: ese eje **no se
puede calibrar a mano** en esta aplicación, lo tiene que traer el archivo. No hay herramienta a la
que pasar, el gesto sigue su curso con el rechazo explicado de cada herramienta, y el aviso de
arriba lo **dice** con palabras.
**(2c)** `_medCalVolver` devuelve la herramienta elegida en cuanto la calibración sale bien, en los
dos caminos. Es estado **por vista** (`medHerrVolver`): con las dos vistas abiertas, calibrar en la
B devolvería la herramienta de la A. Elegir una herramienta **a mano** cancela la vuelta.
**(2d)** No se pierde nada: lo único que la puerta toca es la herramienta activa. Medido, la sesión
de strain sigue viva y traza en cuanto vuelve con la escala puesta.
⚠️ **LO QUE QUEDA DESALINEADO, DECLARADO**: con la herramienta Velocidad sobre una imagen 2D el
aviso de arriba dice que falta la escala de velocidad —y es cierto— pero ahí esa calibración no
corresponde. **La puerta sí lo distingue** y no se abre. → **L14-c**

**TAREA 3 · UN SOLO «GUARDAR EN BIBLIOTECA» Y UN SOLO «LIMPIAR».** Había **dos** de cada uno, uno
por cajón, a diez centímetros de distancia y sin nada que dijera cuál era cuál. Hoy la fila salió a
`_medAccionesHTML` y se emite en **un** solo cajón: «el Doppler si se ve, el 2D si no», que es una
función pura del estado, así que no puede emitir los dos ni ninguno mientras haya un cajón a la
vista. Medido en los dos estados: **un** «Limpiar», **un** «Guardar» y **un** globo.
**LO QUE SE GUARDABA NO SE PIERDE, y las fichas quedan como antes**: `medGuardarMedidas` llama a los
**dos** dueños, cada uno con **su** tabla, **sus** descargos quemados y **su** nombre. Medido: un
gesto deja «Doppler — Aórtica · HH:MM» y «2D — VI + Aorta · HH:MM», con la meta del Doppler intacta.
⚠️ **EN SERIE Y NO EN PARALELO**: las dos escriben en IndexedDB por `_bibGuardarJpeg` y repintan la
tira al terminar; lanzadas juntas, la segunda puede pisar el repintado de la primera.
**EL GLOBO ES UNO**, y junta los textos de los dos cajones **sin repetir ninguno** —la leyenda de
origen y la nota del número vivían en los dos—. Medido: siete textos, cero repetidos.
**Y LA CONTRADICCIÓN SE CIERRA**: el ⓘ del cajón 2D decía «Estas mediciones NO se guardan» a diez
centímetros de un botón que las guarda. Las dos cosas eran ciertas de cosas **distintas** —los
valores no son campos del informe y no viajan con el estudio; la **imagen de la tabla** sí queda— y
la frase mezclaba las dos. Hoy lo dice separado.
⚠️ **«LIMPIAR» ES MÁS DESTRUCTIVO QUE LOS DOS DE ANTES** —cada uno borraba sólo el grupo abierto— y
por eso la confirmación **enumera estructura por estructura** en vez de decir «todo»: lo que el
médico tiene que poder leer antes de apretar es qué pierde. Las fichas ya guardadas no se tocan, y
se dice. Medido: al cancelar no borra nada. El «Limpiar» del **aviso de valores viejos** sigue siendo
el acotado de su cajón.
⚠️ **Y `_medAccRefrescar` PONE LA FILA AL DÍA CUANDO CAMBIA EL OTRO CAJÓN**: vive en uno, pero su
contenido sale de los dos, así que medir en el 2D con la fila en el Doppler dejaba la lista y el
globo con el estado anterior. Pestillo anti-círculo.
⚠️ **LO QUE CUESTA, DECLARADO**: midiendo sólo Doppler, el gesto único deja además una ficha «2D —
Aorta» cuya única fila es el **alias** del mismo número. Se dejó así porque filtrarla exigiría un
predicado nuevo cuyo riesgo es **perder** una medición, que es lo que la orden prohíbe. → **L14-d**

**TAREA 4 · UNA LÍNEA POR PASO, Y EL DETALLE AL GLOBO.** En los tres paneles de deformación queda a
la vista el título del paso, en qué fase pausar y por dónde trazar; al globo ⓘ pasan el momento
correcto del ciclo, la advertencia de que el orden de los rótulos importa y las notas de método.
Nace **`_STR_NOTAS`** con siete notas y el globo `str-metodo`; **`_STR_MOMENTO`** se **retira** con
su lápida, y el campo **`guia`** de `_LARS_PASOS` y `_VD_PASOS` también: con dos dueños del mismo
texto, el día que una frase se corrija una de las dos queda vieja.
⚠️ **LAS GUÍAS DEL CICLO DEL LARS Y DEL VD NO ESTABAN EN SUS GLOBOS, y se agregaron al mudarlas.**
Medido antes de mover: `_VD_NOTAS` no contenía «inicio del QRS» y `_LARS_NOTAS` no contenía ni «AI
mínima» ni «final de la sístole». Mudar sin eso habría **perdido** esas frases.
⚠️ **LOS DESCARGOS NO SE MUEVEN Y SIGUEN A LA VISTA**: la regla de esta casa dice que van **siempre**
y junto al resultado, porque lo que se lee primero es el número y un descargo tres bloques abajo
llega tarde. No son notas de método: son el reparo del número. Lo fija TC-1088 (A7) como control.
⚠️ **EL AVISO DEL SEPTO TAMPOCO SE MUEVE**: «No incluyas el septo interventricular» es parte de
**qué** trazar. Lo que se mudó es la **consecuencia** de incluirlo, que el globo ya tenía. Control en
TC-1088 (C2).
⚠️ **Y ESTO REVIERTE EL GRUPO F6 DEL LOTE POST-PR13**, que había puesto la explicación de la
pre-contracción y el aviso de fibrilación auricular **en el panel** para que no vivieran sólo en el
globo. La TAREA 4 lo da vuelta por orden expresa; las dos frases están en `_LARS_NOTAS`, palabra por
palabra, desde antes de esta tanda: eran las **dos copias** que esta tarea reduce a una. → **L14-e**
⚠️ **LOS AVISOS DE ESTADO SE QUEDAN EN LA COLUMNA** —«Trazado listo», «Cambiaste de cuadro»,
«Cambiaste de imagen»—: no son notas de método sino lo que está pasando ahora.

**COBERTURA: CUATRO casos nuevos, TC-1085 a TC-1088**, uno por tarea, y los cuatro caen contra el
commit anterior **por condición y no por excepción**. **ONCE casos adaptados y ninguno aflojado**,
**nueve con condiciones INVERTIDAS**: **TC-199** —con su denominador corregido, que quedó **más
fuerte**: las dos mediciones del «ocultar» se toman en el **mismo** cuadro, así que lo único que
puede explicar la diferencia es esa bandera—, **TC-200** y **TC-207** (hoy fallan si la lista vuelve
a pedirse con un cineloop abierto), **TC-889** (lee el globo **que existe** en vez de suponer la
clave), **TC-251** (dos condiciones invertidas por el alcance de «Limpiar», el conteo de registros al
día, y la ficha buscada **por su nombre** y no por su posición), **TC-204**, **TC-205** y **TC-1077**
(el texto en el globo **y** ya no en la columna).
⚠️ **Y LA FICHA SE BUSCABA POR SU POSICIÓN, QUE ES UNA LOTERÍA**: `CeiboCine.listar` devuelve en
orden de **clave primaria** —un uuid—, así que con dos registros nuevos «el primero nuevo» era la
tabla 2D la mitad de las veces. Es la misma trampa que el lote BIB-1 documenta. Esa condición quedó
**más fuerte**: nombra lo que busca.

⚠️ **CUATRO TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios** en el cuerpo de un caso, por **cuadragésima** tanda seguida: **cuatro** veces, y las
cuatro las cazó `check_backticks.py`, que señala el archivo y la línea donde `node --check` sólo dice
«missing ) after argument list». (2) **La barra invertida no sobrevive al template literal**: escribí
`/ASE|AHA|ESC\/|…/` y el `\/` llega como `/`, así que la expresión regular **termina ahí** y el
caso reventó con «Unexpected token '.'». (3) **`ESC` con la bandera `i` empareja dentro de «escala»
y de «escribí»**, y la condición daba un rojo falso sobre un texto que no nombra ninguna guía. (4)
**Un `nohup` lanzado dentro de una llamada que termina muere con ella**: el primer barrido no corrió
una sola mutación y su log quedó en cero bytes — y el worktree había quedado con una mutación
aplicada, así que el md5 que imprimió **no era el del árbol sellado**. Se limpió con
`git checkout -- index.html` y se volvió a verificar el md5 **antes** de rehacerlo.

**CINCO CASOS MÁS ADAPTADOS, Y LOS CINCO LOS DESTAPÓ LA BANDA Y NO MI CENSO**: **TC-208** —la
advertencia del orden de los rótulos, hoy en el globo; nada se pierde, porque **la pared con la que
arranca cada vista la sigue publicando el paso 3 del panel**—, **TC-236** —partido en tres: la
receta en la columna, «Antes de medir» fuera de ella y el aviso de arriba leído del nodo que el
médico VE—, **TC-257** —la contradicción de «NO se guardan» ya no está, y el pie lo dice separado en
**tres** condiciones donde había una—, **TC-264** —la salvedad se conserva entera y se exige la
**afirmación** en vez de la palabra «excepción»— y **TC-1021 (C2) y (C3)**, las dos **INVERTIDAS**:
la app pasa **sola** a calibrar en vez de abrir un cartel, que es lo que el punto 2b manda.
**Ninguno aflojado y tres más fuertes.** → **L14-g**

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda
relacionada** —el visor, la biblioteca, la medición, el SGL y la banda del pendrive entera—: los
**194** casos cuyo cuerpo toca alguna de esas zonas, seleccionados por el **patrón de su propio
cuerpo** y no a ojo (`scripts/_lotes_lote14.sh`). Los demás **no se ejecutaron**, y se declara.
**186/194 en CINCO lotes**, con los **194 ejecutados**, **ningún lote cortado por tiempo** y el md5
de `index.html` **idéntico** al abrir y al cerrar (`c4b55dec`).
Los **OCHO** rojos quedan caracterizados y **ninguno es de este lote**: **TC-1000**, **TC-244**,
**TC-551**, **TC-791**, **TC-899** y **TC-900** son los que la orden declara, y **TC-1007** y
**TC-1013** —que no estaban en ninguna lista— se midieron de las **dos** formas que esta casa manda,
con el mismo archivo de casos y sólo el `index.html` distinto:
· **TC-1007** pasa **2/2** corrido aislado y su **lote 4 contra `9dc1c9b` sale ROJO igual** —esa
  pasada dio 45/45 ejecutados con TC-1000, TC-1007 y TC-1021 en rojo, los dos primeros preexistentes
  y el tercero por las condiciones que esta tanda le invirtió—: **sensibilidad de lote
  preexistente**.
· **TC-1013** pasa **3/3** corrido aislado y es **INTERMITENTE EN LOS DOS ÁRBOLES**, que es el único
  veredicto que la medición sostiene: su lote 4 salió verde en la base, pero el grupo de cinco que
  lo rompe —TC-1009 a TC-1013— da **rojo y verde en la base** y **verde y rojo en el árbol vivo**,
  dos corridas de cada lado. Su condición es «el segundo Esc sí cierra», o sea el oyente genérico de
  accesibilidad eligiendo qué diálogo cerrar, y ninguno de los cinco vecinos lo rompe **solo**: la
  falla es acumulativa. **Preexistente, y no de este lote.**
**Los nueve casos —los cuatro nuevos y los cinco adaptados— caen 0/9 contra `9dc1c9b`.**
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta
—y ninguno es de este lote: son los `input.ind-chk` de los acordeones de Evidencia, que es el
**M5-n** que decide el médico—.
**TRES ANCHOS** de lo que cambió (1440×900, 900×800, 390×844): el aviso **visible, dentro de la
pantalla y al lado de «Etiqueta:»** en los tres; **SEIS** botones de **44 px exactos** y todos
dentro; **UN** «Limpiar», **UN** «Guardar en biblioteca» y **UN** globo; los tres globos nuevos
presentes; **cero** textos recortados y **cero** errores de consola y de página. El control contra
`9dc1c9b` reproduce las premisas —el aviso **no existe**, **cinco** botones, y **DOS** «Limpiar» y
**DOS** «Guardar»—, y el **desplazamiento horizontal de 30 px a 900 px es PREEXISTENTE**: idéntico
en los dos árboles.

⚠️ **Y EL CORREDOR DE LOTES TENÍA DOS DEFECTOS PROPIOS, que la primera pasada destapó y que están
arreglados (L14-h)**: su contador leía **hasta el final del log** —publicaba «132 de 45»— y su
`kill` mataba **al padre y no al grupo**, así que el `node` seguía imprimiendo mientras el corredor
ya había arrancado el lote siguiente: de ahí los renglones interleaveados y los **106** casos
contados dos veces. Lo que esa pasada **sí** midió y vale: los 194 distintos se ejecutaron, y los
106 que corrieron dos veces dieron **el mismo veredicto las dos veces** —cero intermitentes—, que es
un control de determinismo que no se buscaba.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por trigésima tanda
seguida, y se declara en vez de dejarlo pasar: la orden acotaba a cuatro tareas y no la pedía. Lo
que hay que mudar hoy es todo lo anterior al **lote BIB-1**.

Lo declarado, en **L14-a** a **L14-i**; el mapa, en
`docs/mapa/lote14-strain-calibracion-guardar.md`; las fichas, en
`docs/mapa/tests-fichas-1085.md`; la guía manual gana sus cuatro pasos **L14-1** a **L14-4** en
`docs/GUIA_PRUEBA_LOTE_POST_PR13.md`; las sondas, en `scripts/_probe_lote14_t1.mjs` a `_t4.mjs` y
`scripts/_probe_lote14_anchos.mjs`, cada una con su cuerpo aparte; el barrido, en
`scripts/_mut_lote14.py`; el corredor de lotes, en `scripts/_lotes_lote14.sh`; el insertador de
casos con su guardián, en `scripts/_casos_lote14.py`.

**El lote BIB-1 (2026-11-28) — el índice de la miniatura de la biblioteca: cada una abría otro
archivo.** CUATRO commits. Sello **`v20261128-1227`**, md5 **`72f3013e`**, **197.182** líneas. Línea base
**`0c59a41`**, el cierre del lote post-PR13 y a la vez `origin/main`.
**Sin push: lo corre Maicol.**

**UNA SOLA CAUSA RAÍZ Y CUATRO SÍNTOMAS, Y NO ES DEL LOTE POST-PR13.** Es regresión de
**`cdfc823`** —la TAREA 2 de la tanda **P13**, del 22/11/2026—, confirmado por bisección: la
hipótesis (d) de la orden. Las otras tres quedaron descartadas con su medición.

**LA CAUSA, EN UNA LÍNEA.** `data-strip-i` **es**, por contrato, la posición en `fichas`, y el
manejador de cada tarjeta resuelve `fichas[parseInt(card.getAttribute('data-strip-i'))]`. Hasta P13
la tira se dibujaba de **una** grilla —`fichas.map(tarjeta)`— y el índice que el `map` pasaba era
justamente ése. La TAREA 2 de P13 la partió en **dos grupos** —«Imágenes fijas» y «Cineloops»— y
cada uno pasó a dibujarse con `fs.map(tarjeta)`: **`Array.map` numera DENTRO de su propio arreglo**,
así que los dos arrancan en 0 y el número dejó de significar lo que su contrato dice. Resultado:
**dos tarjetas con el mismo `data-strip-i`**, las dos resolviendo a la misma ficha.
⚠️ **Y CUÁL SE ABRE ES OTRA LOTERÍA EN CADA ESTUDIO**: `CeiboCine.listar` usa
`index('uuid').getAll(uuid)`, que devuelve en orden de **clave primaria** —un uuid aleatorio—, así
que las fijas y los cineloops vuelven **intercalados**. Eso explica «1 y 3 abren otra cosa, 2 abre
un cineloop».

**LO MEDIDO CON CUATRO DICOM REALES DEL PENDRIVE, por el camino del médico** —importar, guardar,
abrir la biblioteca y tocar cada miniatura—: **2 índices duplicados**, **3 de 4 miniaturas abriendo
otro archivo**, la de **«161 cuadros» abriendo `memoria:Q9JGCAJM/1c`**, o sea **una imagen fija de
un cuadro**, que es exactamente lo reportado. Y **dos cosas más graves que el reporte no nombra,
porque no tienen síntoma propio: la ✕ pedía borrar OTRO archivo del dispositivo (2 de 4) y el 📄
mandaba otro al informe firmado.**

⚠️ **POR QUÉ VIVIÓ SEIS DÍAS EN PRODUCCIÓN SIN QUE NADIE LO VIERA.** Sólo se ve si la tira dibuja
algo que **no** sea un cineloop, y por la regla de **P9 (1.6)** la tira muestra **lo que NO tiene
casilla**: una fija DICOM importada **sí** la tiene —queda deduplicada por su `_dcmId`—. En un
estudio de puros cineloops los dos grupos no existen a la vez y los índices coinciden por
casualidad. Hace falta una **captura** —que entra al disco **sin** casilla, como P13 declara—, un
original cuyo slot el médico borró, o un **documento**. Medido: con tres cineloops y nada más,
**3 de 3 correctas**; agregando dos fijas sin casilla, **1 de 4**.

**LA BISECCIÓN.** `c047112` (P12, **antes** de P13): **cero duplicados y 4 de 4 correctas**.
`cdfc823` (P13 TAREA 2): **2 duplicados y 1 de 4**. `d3e08ed` (antes del lote post-PR13) y
`0c59a41` (HEAD): igual. Este lote: **cero duplicados y 4 de 4**.
⚠️ **Y LA PRIMERA COMPARACIÓN TENÍA UN FALSO POSITIVO PROPIO, que hubo que cerrar antes de creerle
a la bisección**: comparaba contra el **id**, y la vía `memoria` —`_cineAbrir` con el original que
ya está en memoria— no recibe un id sino el loop, así que las dos fijas salían «MAL» en un árbol
donde abrían **bien**. Hoy se compara por **nombre de archivo**, que las cuatro vías tienen.

**EL ARREGLO, EN DOS CAPAS.** La primera: **el número tiene un solo dueño** —`fichas.forEach((f, k)
=> { f._i = k; })`, una vez, **antes** de cualquier reparto— y **`tarjeta` lo LEE de la ficha**.
⚠️ **NO RECIBE EL ÍNDICE, y eso es lo que lo cierra**: con un segundo parámetro, `fs.map(tarjeta)`
se lo pasaría otra vez numerado dentro del grupo y el defecto volvería sin que nada avise. Así el
reparto en grupos —o en los que vengan— no puede volver a corromperlo.
La segunda: **la ficha resuelta tiene que SER la que la tarjeta dice ser**; si el id del nodo no
coincide, la tarjeta queda **sin manejadores** y lo dice en la consola.
⚠️ **ES LA MITAD QUE IMPORTA, y es la que convierte un defecto silencioso en uno ruidoso**: abrir,
borrar o mandar al PDF el archivo equivocado **no tiene ninguna señal propia** —la miniatura se ve,
el clic responde, y lo que aparece es una ecografía del mismo paciente—. Mejor un toque que no hace
nada que uno que borra otro archivo.
⚠️ **Y PIDE `idNodo` ANTES DE COMPARAR**: el marcado emite `data-cine-id` **si y sólo si** `f.id`,
así que un cineloop **adjuntado y sin guardar** no lo lleva; sin esa guarda quedarían mudos.

**LOS OTROS TRES SÍNTOMAS NO TIENEN CAUSA PROPIA, Y ESTÁ MEDIDO.** Sobre el archivo **correcto**:
`Q9JGBP12` (41 cuadros) pasa de `1 / 41` a `9 / 41` y `Q9JG9U02` (161) de `1 / 161` a `36 / 161`;
pausa; y **reproduce también con la medición activa**. Y se traza: `regsMedibles 1`,
`calibrando false`, **17 puntos** en el arrastre y el trazado **pendiente**, o sea el paso 1
completo. Entonces **«no reproduce»** sale de un registro de **un** cuadro —ahí el visor dice
**«1 / 1»** y el contador **no se mueve** aunque el temporizador arranque: es un reproductor sobre
un archivo que no tiene nada que reproducir— y **«no se traza el contorno»** sale de que lo abierto
era una fija de **Doppler**, donde el eje horizontal es tiempo y no hay strain que medir.
⚠️ **Y AHÍ NO SE DICE POR QUÉ**: medido, **cero avisos** — el contorno se dibuja y al soltar se
descarta en silencio. **No se tocó** y queda declarado en **BIB1-b**: agregar un aviso donde hoy no
hay ninguno es contenido nuevo y lo decide el médico.
⚠️ **Y LO QUE NO SE PUDO PRECISAR SE DECLARA EN VEZ DE INVENTARLO (BIB1-d)**: el reporte dice que
la biblioteca tenía **dos registros con el mismo nombre `Q9JG9U02`**, los dos de 161 cuadros, así
que **no se puede saber cuál de los dos abrió** la miniatura 2. No se inventó una cuarta causa.

⚠️ **TRES TRAMPAS DE MEDICIÓN QUE ESTA TANDA PAGÓ, Y LAS TRES DIERON UN DENOMINADOR VACÍO.**
(1) **`medHerramienta('strain')` CAE A `'dist'`** sin el módulo Deformación prendido
(`localStorage.ett_deformacion = '1'`): la primera corrida midió «no se puede trazar» con la
herramienta **de distancia** puesta. (2) **UNA IMAGEN SIN NINGUNA REGIÓN PRENDE EL MODO CALIBRAR**,
y ahí `_medAreaDown` sale sin trazar — censado sobre los **335 DICOM** del pendrive, **21 de los 22
multicuadro declaran sus regiones** y el único que **no** es `Q9JGACOI`, justo el que una elección
por tamaño agarra primero. (3) **`pg.evaluate` con un STRING descarta el argumento**, así que la
sonda devolvía vacío en los dos lados.
⚠️ **Y una cuarta, de escritura: el acento grave dentro de mis propios comentarios**, por trigésima
novena tanda seguida — **ocho** veces en el preludio del arnés y **dos** en el cuerpo de un caso.
Lo que las cazó es el guardián de `scripts/_casos_bib1.py`, que cuenta los acentos graves y
**aborta antes de escribir** exigiendo exactamente dos por caso.

**EL DIFF son 45 líneas agregadas y 1 quitada** en `index.html`, medido con `git diff --numstat`
contra `0c59a41`, de las que **8 son código de verdad**, 34 comentario y 4 en blanco. Con **CERO**
`innerHTML`, `eval(`, `new Function`, claves, `fetch`, `iframe` y `localStorage` nuevos, **CERO**
`<input>`, `<select>` y `<textarea>` nuevos y **CERO ids nuevos** —no hay un solo `id="` en las
líneas agregadas—, así que **cero campos guardados nuevos** y las **457** columnas quietas **por
construcción**. **Y cero cortes clínicos, cero umbrales y cero fórmulas**: lo que cambia es de qué
archivo es la tarjeta que se toca.

**COBERTURA: CINCO casos nuevos, TC-1080 a TC-1084**, y los cinco **caen 0/5 contra `0c59a41`** con
el mismo archivo de casos y sólo el `index.html` distinto, **por condición y NINGUNO por
excepción** —los diagnósticos nombran la causa: `indices=0,1,2,0,1,2`, `C1->F1`, `XC1->XF1`,
`contador=1 / 1` y `cuadros=1`—. Uno abre **cada tipo** de miniatura, uno mide **la ✕ y el 📄**, uno
la **reproducción**, uno el **trazado** y uno **tres órdenes de llegada**. **Ningún caso existente
hubo que adaptar.**
⚠️ **Y UNA CONDICIÓN SE ESCRIBIÓ Y SE SACÓ**: la primera versión de TC-1084 medía la segunda capa
leyendo el **texto fuente** de `cineStripRender`, y eso es **tautológico** —pasaba porque mi propio
comentario lo mencionaba—, que es la lección que MEDIR-5 ya dejó escrita.

**10/10 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`72f3013e`) y las diez anclas verificadas **ANTES** de correr: seis
a la capa 1, **tres a la capa 2 aplicadas DE MÁS** —las condiciones que las matan son controles
negativos, y uno que ninguna mutación puede romper no prueba nada— y una a la otra forma de resolver
la ficha, por su **posición en el DOM**, que es la que alguien escribiría y que vuelve a romperse
con dos grupos.
⚠️ **TRES SE REAPUNTARON POR EQUIVALENTES, las tres con su medición (BIB1-c)**: mutar `esCine` para
que ninguna ficha cayera en el grupo de cineloops —con **un** solo grupo el defecto no existe, y
que el arreglo sea inmune al reparto es justo lo que vino a conseguir—, quitarle el `idNodo &&` a la
guarda —el atributo se emite si y sólo si hay id, así que la comparación da falso por los dos
lados— y dejar sin número a los `cinepend`, que ninguno de los cinco casos tiene en su escena.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda
relacionada**: los **189** casos cuyo cuerpo toca el visor, la biblioteca del estudio o la
medición, **más la banda del pendrive entera**, seleccionados por el **patrón de su propio cuerpo**
y no a ojo (`scripts/_lotes_bib1.sh`).
****183/189**, con los **189 ejecutados****, en CINCO lotes, en UNA sola pasada sobre el árbol sellado, con el md5 de
`index.html` **idéntico** antes y después (`72f3013e`).
⚠️ **EL PENDRIVE `DISK_IMG` ESTABA MONTADO, así que los DIECISIETE casos que dependen de él —TC-181
a TC-197— se corrieron y SON cobertura**: es lo que **L13-h** dejó pendiente y **BIB1-a** lo cierra.
Los **SEIS** rojos quedan caracterizados y **ninguno es de esta tanda**: **TC-551**, **TC-1000** y
**TC-900** son los que la orden declara —los dos primeros sensibles al lote y el tercero
preexistente—; **TC-791** y **TC-899** son los que este archivo ya declara como preexistentes
sensibles al lote (PANT-32, P9, PR12 y PR13); y **TC-244** es el que el **propio preludio del
arnés** declara desde MEDIR-3 como un defecto de **aislamiento del suite** —«los cuatro verdes con
--solo y rojos en el suite»—: medido de las **dos** formas que esta casa manda, **pasa 3 de 3
corrido aislado** y **falla IDÉNTICO contra `0c59a41`** con el mismo archivo de casos y la misma
composición de lote —allá el lote 2 da **43/45** con **TC-244 y TC-791** como los dos rojos, los
mismos dos que acá—, con el diagnóstico `192,153 0x0`, o sea el canvas sin geometría porque un caso
anterior del lote se lo dejó así. De paso quedó medido que **TC-551 salió VERDE** en esa corrida
contra la base, que es la intermitencia que su declaración describe.
**Ningún rojo nuevo**, y **los cinco casos nuevos y la banda del pendrive entera en verde**.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA, la línea base exacta**.
**TRES ANCHOS** de lo que cambió: 1440, 768 y 390 px, con **6 de 6** miniaturas abriendo la suya en los tres, cero índices duplicados, las dos secciones en su lugar, la tarjeta en **150 × 167 px** idéntica en los tres, **cero** desplazamiento horizontal del documento, **cero** tarjetas fuera de la pantalla, **cero** botones por debajo de 44 px y **cero** errores de consola y de página. A 390 px envuelve en cuatro filas en vez de dos, que es lo correcto.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima novena tanda
seguida, y se declara en vez de dejarlo pasar: la orden acotaba a este defecto y decía
expresamente «no mezcles nada que no sea este defecto». Lo que hay que mudar hoy es todo lo
anterior al **lote post-PR13**.

⚠️ **Y UN ANÁLISIS DE VARIANTES, porque esta clase de defecto ya se había pagado antes.** Censados
los **cuatro** lugares del archivo que escriben un índice en un atributo del DOM y lo vuelven a
leer: `data-frase-i` y el `data-i` del importador DICOM resuelven contra **la misma** lista de la
que salen —no sufren—, y **`data-vti-i` del visor es la misma clase de defecto, arreglado por
MEDIR-6** con estas palabras: «con el de la lista filtrada el botón asigna **otra medición del
paciente**, en silencio». Es la **segunda vez** que esta casa paga que un índice de una sublista se
use contra la lista entera. **La regla que queda: un índice que viaja por el DOM se escribe en la
lista que lo va a resolver, y nunca en una proyección de ella.** El censo está en el § 7 del mapa.

Lo declarado, en **BIB1-a** a **BIB1-e** —con **L13-h CERRADO**—; el mapa, en
`docs/mapa/bib1-indice-miniaturas.md`; las fichas, en `docs/mapa/tests-fichas-1080.md`; la guía
manual gana su **paso 0** en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md`; las sondas, en
`scripts/_probe_bib0.mjs` (sintético), `_probe_bib0b.mjs` y `_probe_bib0c.mjs` (reproducir y
trazar) y `_probe_bibpd.mjs` (los DICOM del pendrive, sólo lectura); el barrido, en
`scripts/_mut_bib1.py`; el corredor de lotes, en `scripts/_lotes_bib1.sh`; el insertador de casos
con su guardián, en `scripts/_casos_bib1.py`.

**El lote post-PR13 (2026-11-28) — ocho grupos: la captura del mapa, el copiado a Pages, los
textos, el retroceso del trazado, «Cambiar vista», el LARS y el strain del VD, la flecha del SGL y
la pantalla completa del visor.** OCHO grupos independientes y NUEVE commits. Sello
**`v20261128-0316`**, md5 **`c1c7de77`**, **197.138** líneas. Línea base **`d3e08ed`**, el cierre
de PR13. **Sin push: lo corre Maicol.**

**TRES PREMISAS DE LA ORDEN NO SE REPRODUJERON, Y LAS TRES CAMBIARON QUÉ HABÍA QUE HACER.**
(1) **El copiado a Pages no fallaba por el HTML**: leyendo el portapapeles de verdad, las dos vías
entregaban `font-size:11pt` en los **doce** elementos con texto. Lo que convierte es **macOS**, y
está medido con `textutil` —el motor de Cocoa que Pages usa al pegar, con el `\fs` del RTF en
medios puntos—: `11pt` da `\fs29` = **14,5 pt** y `11px` da `\fs22` = **11,0**. Cocoa resuelve los
puntos a píxeles a 96 ppp y después los lee **como puntos**, así que **11 pt es justamente lo que
produce el 14**. ⚠️ **Se aparta de la letra de la orden**, que pedía «en pt y no en px», y queda
declarado: lo que la orden pide VER es 11 en Pages. Queda en **un solo dueño** (`CW_PT`), así que
volver atrás es una línea. **Lo que no se pudo medir desde acá es WORD** → **L13-b**.
(2) **El corte de 18 % del reservorio de la AI es el que el comité respalda**: la orden decía que
«corresponde a otro contexto (guía diastólica)» y que el límite inferior de lo normal es 23 %.
Leída la guía de strain de la ASE —**Thomas y cols., JASE 2025;38(11)**, con la regla
`folio = hoja + 984` comprobada en el pie impreso de las hojas 1, 11 y 23—, su hoja 23 / **folio
1007** dice textual que «the committee believes that using **LASr < 18%** would provide the…» y,
entre sus puntos clave, «Impaired LASr of **<18%** is associated with elevated LV filling
pressures». **El corte NO se toca.** El **23 %** existe en esa hoja pero es de **un estudio de 139
pacientes** que la guía cita. El valor **normal** sí se precisó: **39 %** (IC 95 % 38-41), hoja 11
/ folio 995.
(3) **El cálculo del strain del VD no estaba mal**: `_vdCalcular` hace `(Ls − Ld)/Ld` sobre el
**largo del trazo que el médico dibujó**, o sea mide exactamente lo que se traza. **No hubo nada
que ajustar**: lo que estaba mal era lo que la pantalla le pedía trazar.

**GRUPO A · EL DESCARGO DE LA CAPTURA SE RECORTABA EN SILENCIO, Y ESTÁ CUANTIFICADO.** Las dos
líneas del aviso quemado se escribían con **dos `fillText` de una sola línea**, centradas y **sin
medir**: a **640 px** —el tamaño real de la captura— la primera medía **850 px contra un canvas de
640**, o sea **105 px cortados a CADA lado**, y a 300 px se cortaban **las dos**. Un canvas no
avisa cuando se pasa. Hoy son **dos constantes con un solo dueño**, se miden **dentro** del
dibujante —donde se decide el radio— y se parten en los renglones que entran, con márgenes parejos
de 8 unidades. Medido en 300, 640 y 1000 px: **cero** textos fuera del canvas, el descargo
**entero** palabra por palabra, **cero** puntos suspensivos y margen de 4 px o más a los dos lados.
**El PDF sale igual por construcción**: hay un solo dibujante.

**GRUPO C · EL NT-proBNP Y LAS TRES FRASES DEL SIMPSON.** La casilla del marcador humoral basal
deja de publicar «375-600 pg/mL» y dice **«por encima del límite superior del laboratorio local»**,
con un globo nuevo que cita **Lyon 2022**, sin `title` por la regla de TC-500.
⚠️ **SU BOTÓN LLEVA `preventDefault` Y `stopPropagation`, y es la única diferencia con los otros
globos de la app**: vive **dentro** del `<label>` que envuelve la casilla, y sin eso abrirlo
tildearía el factor y le movería el puntaje al médico.
Y salen las **tres frases** de **AF-4** y **AF-5** de `_SIMP_NOTAS_METODO`, identificadas contra el
registro de la biblioteca y **no a ojo** (`Pendientes_de_decision.docx`, sección 22, con el cotejo
contra Lang 2015 hecho **en imagen** el 16/11/2026): «en diástole y en sístole **por separado**»,
la de la geometría y «los valores normales con los que se clasifica salen de biplano». **Queda
exactamente lo que la fuente SÍ dice**, y las **nueve** entradas siguen siendo nueve. **AF-2 y el
NT-proBNP de FA del HFA-PEFF no se tocaron**, por orden expresa.

**GRUPO D · RETROCEDER CON EL DEDO, EN SEIS HERRAMIENTAS A LA VEZ.** `medRetroIndice` se consulta
en **`_medAreaMove` y en ningún otro lado**, que es lo que lo deja alcanzando a las seis que
`_MED_HERR_ARRASTRE` declara —área, Simpson, strain del VI, LARS, strain del VD y la envolvente del
VTI— sin una segunda copia que se pueda quedar vieja.
⚠️ **SE DECIDE POR CERCANÍA A UN PUNTO VIEJO Y NO POR ÁNGULO**: con el ángulo entre los dos últimos
segmentos, un trazo lento y tembloroso sobre el endocardio da vueltas de más de 90° todo el tiempo
y el contorno se desarmaría solo.
⚠️ **Y SE MIRA ANTES DE DECIMAR**: un dedo que vuelve despacio produce justamente puntos a menos de
2 px del último, así que con el orden al revés retroceder lento no haría nada. Lo prueba un trazo
**en U**, donde el último punto queda al lado de uno viejo.
Se vuelve al punto **más NUEVO** dentro del radio: con el más viejo, un trazo que se cruza a sí
mismo se borraría entero de un golpe. **Soltar no cambió.**

**GRUPO E · «‹ CAMBIAR VISTA» NO PIERDE NADA, Y ES POR CONSTRUCCIÓN.** Lo único que toca es
`_strain.eligiendoVista`, el puntero de en qué pantalla estamos; cada ventana guarda su par en
`_strain.vistas[k]`, así que cambiar de vista mueve el puntero y **no el contenido** — los valores
de dos ventanas **no pueden mezclarse porque nunca comparten el mismo lugar**. Medido: tras elegir
A2C, A4C sigue con sus dos trazos y su 9,1 cm, y A2C sigue vacía.
⚠️ **HIZO FALTA UNA MARCA Y NO ALCANZABA CON PONER LA VISTA EN `null`**: `_strainPaso` exige además
un par trazado **sin declarar**, y después de cambiar de vista no hay ninguno.
Lo único que se puede perder es el trazo **sin confirmar**, y por eso se **pregunta**; el camino sin
nada pendiente queda **sincrónico de punta a punta**, que es la receta de `medStrainElegirVista`.

**GRUPO F · LA CONTRADICCIÓN QUE EL MÉDICO VIO, Y EL DOBLE SIGNO.** Los cuatro textos del trazado
del VD decían «del anillo tricuspídeo lateral, por el ápex, **hasta el anillo septal**» y dos
líneas después «no incluyas el septo»: **las dos cosas no pueden ser**, porque un trazo de un
anillo al otro pasando por el ápex recorre la pared libre **Y** el septo, que es el strain
**global**. Hoy dicen «del anillo tricuspídeo lateral **hasta el ápex del VD**».
**El doble signo «−−39,0»**: la línea anteponía un menos a cada magnitud, y con el orden de los tres
cuadros invertido el conducto o la contracción salen **negativos**, así que el menos quedaba encima.
Hoy se publica el **valor absoluto** con su único menos; que el orden esté mal lo sigue diciendo el
aviso de abajo, que es su lugar. Medido con el orden invertido: conducto **−43,75** publicado con un
solo signo.
**El nombre de la guía, su tabla y su folio salen de los dos textos de pantalla** y pasan a un globo
nuevo en cada panel del visor, con autor y año.
⚠️ **LA CUERDA DEL PLANO MITRAL NO ENTRA EN EL PERÍMETRO, Y ESTÁ MEDIDO**: `_strainLargoPx` suma del
primer punto al último y **no cierra**. El **dibujo** sí cierra la figura —con `closePath`—, que es
lo que puede hacer pensar lo contrario, y por eso la frase del globo lo dice.
**Cada trazo guarda su cineloop y su cuadro y se dibuja sólo ahí**: medido contando contornos, en el
cuadro 3 sale **sólo** «AI mín.», en el 9 sólo «AI máx.», en el 14 sólo «pre-A» y en el 7
**ninguno**. **Falla hacia dibujar**: un trazo sin cuadro —de antes de este lote— se sigue mostrando.
Y la **pre-contracción** se explica en el panel —el punto donde **empieza la onda P**— con el aviso,
**sin bloquear**, de que sin ECG a la vista o en fibrilación auricular ese punto no se puede
identificar y sólo el reservorio es confiable. **Los tres trazados se siguen pidiendo** → **L13-g**.

**GRUPO G · VERIFICADO Y SIN UNA LÍNEA DE CAMBIO.** El diseño acordado ya estaba hecho desde PR9:
iconos de 14 px con zona de toque de 44×44 por un pseudo-elemento, sin `disabled` —llevan
`aria-disabled` y su clic **dice** el motivo— y la flecha escribe en `sgl_gls`. Medido el flujo de
dos pasos: con doce segmentos en −16 y cinco en −15, tras calcular la flecha se enciende y escribe
**−15,7**, o sea el promedio **redondeado**.

**GRUPO H · PANTALLA COMPLETA, Y NO ES LO MISMO QUE EL TAMAÑO GRANDE.** El visor ya tenía
`cine-max`, que ocupa casi toda la ventana del navegador y deja su barra de direcciones arriba; esto
es `requestFullscreen`, la del sistema, y es lo que hace que Escape salga por el camino nativo.
**Antes de este lote el archivo tenía CERO apariciones de esa API.**
⚠️ **EL ESTADO LO DICE EL NAVEGADOR Y NO UNA BANDERA PROPIA**: la clase la pone y la saca el oyente
de `fullscreenchange`, porque se puede salir por Escape, por el gesto del sistema o porque el
navegador la cancela, y una bandera propia se quedaría diciendo que seguimos ahí con el visor ya en
su tamaño. **El botón pide, el evento decide.** Sin la API no se finge: se cae al tamaño grande.
⚠️ **EL RACIMO DE ARRIBA A LA DERECHA SE APILA EN COLUMNA, Y LO DESTAPÓ EL BARRIDO**: era `flex` en
**fila** y los tres botones quedaban al lado con el mismo borde de arriba, así que «debajo del de
columna» no se cumplía.
Los controles se esconden con **`opacity` y `pointer-events`, no con `display`**: con `display` el
alto cambia, la imagen se reacomoda y el visor latiría cada tres segundos. **El botón de pantalla
completa y el de tamaño no se esconden**: son la única forma de salir con el mouse.
El clic sobre la imagen **cede en tres casos** —con la columna a la vista no hace nada, mientras se
mide tampoco y un clic sobre un botón de los racimos no pausa— y va en `click` y no en
`pointerdown`, porque un arrastre que empieza sobre la imagen no tiene que pausar. La **barra
espaciadora** entra por el **mismo** oyente que las flechas y con las **mismas** cuatro guardas, más
el **botón enfocado**, que la lista de las flechas no necesitaba.

⚠️ **DOS DEFECTOS QUE LA SONDA CAZÓ Y LA LECTURA NO.** (1) **`cinePlay` NO EXISTE**: el dueño del
play y de la pausa es **`cineToggle`**, que ya hace el toggle. (2) **La fila de controles de
reproducción no tenía `id`**, así que la regla que la hace flotar en pantalla completa **no aplicaba
a nada**.

**COBERTURA: OCHO casos nuevos, TC-1072 a TC-1079**, uno por grupo, y los ocho caen **0/8 contra
`d3e08ed`** con el mismo archivo de casos y sólo el `index.html` distinto, **por condiciones y
NINGUNO por excepción**. **SIETE casos adaptados**, cuatro de ellos **INVERTIDOS**: **TC-1064** —que
exigía el literal `font-size:11pt`, que es lo que daba el 14—, **TC-204** y **TC-205** —el corte se
describe en pantalla y su cita vive en el globo— y **TC-238**, que leía el **texto fuente** de
`_strBullsCanvas` buscando «speckle tracking» y además era **tautológico**: hoy mide la **conducta**,
interceptando los `fillText` del dibujante. Y tres de conteo: **TC-471**, **TC-500**, **TC-502** y
**TC-535** (`VINFO` 156 → **157**, tarjetas sin botón de Referencias 82 → **83**, globos con piso
táctil 70 → **71**).

**38/38 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después y las **38 anclas verificadas ANTES** de correr. Al menos **dos
por grupo**, y **cinco no revierten nada: la aplican DE MÁS**, porque las condiciones que las matan
son **controles negativos**.
⚠️ **HICIERON FALTA CUATRO PASADAS, Y LAS TRES PRIMERAS DEJARON 10, 3 Y 1 SOBREVIVIENTE.** **Seis
huecos reales de cobertura**, cerrados con condiciones nuevas y **sin aflojar una sola mutación**:
los márgenes parejos del descargo; el piso de puntos del retroceso, que con cinco puntos no se
ejercitaba; el orden «retroceso antes de decimar», que un trazo recto **no podía probar** y necesitó
uno en U; el cuadro de referencias del VD, que **sólo se dibuja con resultado**; el guardado del
cuadro en `_contornoLargo`, que el caso salteaba sembrando a mano; y el botón de salida que no se
esconde, cuya opacidad **transiciona** y había que medir en la hoja de estilos. **Tres mal escritas
o mal dirigidas.** Y **dos equivalentes, declaradas con su medición**: quitarle el `preventDefault`
al globo —**Chrome no activa el `<label>` cuando el clic cae sobre un botón hijo**, así que el clic
sintético no tildea ni con la guarda ni sin ella— y «la flecha escribe en otro campo», porque `sgl`
y `sgl_gls` **existen los dos y están espejados**.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda
relacionada**: los **300** casos cuyo cuerpo toca alguna de las zonas de los ocho grupos,
seleccionados por el **patrón de su propio cuerpo** y no a ojo (`scripts/_lotes_lote13.sh`).
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **CELULAR: 38 ALTA**,
la línea base exacta, medido con la máquina sola. **17 de 17** bloques de JS inline parsean.
**TRES ANCHOS** (1440, 768 y 390 px) de lo que cambió visualmente: el racimo del visor en
**columna** con el botón de 44×44 **debajo** del de columna y **dentro de la imagen**, el globo del
NT-proBNP en 44×44 **dentro de la pantalla**, y **cero** desplazamiento horizontal del documento en
los tres.
⚠️ **EL PENDRIVE `DISK_IMG` NO ESTABA MONTADO, así que los DIECISIETE casos que dependen de él
—TC-181 a TC-197— NO PRUEBAN NADA en esta corrida y no son cobertura.** El arnés lo dice con todas
las letras. **Ninguno de los ocho grupos toca ese camino** —ni la importación del pendrive, ni el
lector DICOM, ni la escala del archivo—, así que lo que queda sin verificar es lo que ya estaba
cubierto antes. Declarado en **L13-h**.
Los otros rojos quedan caracterizados midiendo: **TC-857** y **TC-899** pasan **aislados**
—sensibilidad de lote, ya declarada por PR12 y PR13— y **TC-900**, **TC-957** y **TC-958** fallan
**igual contra `d3e08ed`** con el mismo archivo de casos y sólo el `index.html` distinto, o sea
**preexistentes**. **Ningún rojo de este lote.**

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima octava tanda
seguida, y se declara en vez de dejarlo pasar: la orden no la pedía y el presupuesto se fue en los
ocho grupos y su verificación. Lo que hay que mudar hoy es todo lo anterior a **PR13**.

Lo declarado, en **L13-a** a **L13-i**; el mapa, en `docs/mapa/lote13-post-pr13.md`; el informe, en
`docs/INFORME_LOTE_POST_PR13.md`; la guía manual, en `docs/GUIA_PRUEBA_LOTE_POST_PR13.md` (ocho
pasos, uno por grupo); las sondas, en `scripts/_probe_lote13.mjs` con sus cuerpos aparte; el
barrido, en `scripts/_mut_lote13.py`; el corredor de lotes, en `scripts/_lotes_lote13.sh`; el
insertador de casos con su guardián, en `scripts/_casos_lote13.py`.

**La tanda PR13 (2026-11-25) — el mapa de strain por territorios del VISOR: su leyenda y sus seis
sectores.** CUATRO tareas y TRES commits. Sello **`v20261125-0728`**, md5 **`a1b7f9a3`**,
**196.460** líneas. Línea base **`e4ee124`**, el cierre de PR12 y a la vez `origin/main`.
**Sin push: lo corre Maicol.**

**TOCA UNA SOLA SUPERFICIE, y es medible:** el diagrama «Strain por territorios (método manual)»
que el visor de cineloop dibuja debajo de la medición de deformación, con su leyenda de colores.
**No** se tocó la pestaña SGL, **ni** `STRAIN_PAL`, **ni** `strainTramoDe`, **ni** nada de **P10**
—la escala de velocidad de un Doppler espectral— **ni de P11** —los dos tamaños del visor, el
teclado y las medidas por cuadro—, **ni** ningún otro texto de la aplicación.
⚠️ **Y LOS NOMBRES QUE LA ORDEN LES DA ESTÁN CORRIDOS, medido en la historia**: llama «PR10» a la
pantalla completa del visor y «PR11» a las calculadoras y las flechas, y la **pantalla completa es
de P11** —su TAREA 1.2, sello `v20261122-1044`—, igual que las **flechas de cuadro** (su 2.1);
**P10** es la **escala de velocidad** (sello `v20261121-2349`). Las dos están en HEAD, verificado
por nombre, y **ninguna se tocó** — que es lo que la orden pide; lo que se corrige es el rótulo.

**NADA CLÍNICO SE MOVIÓ**: cero cortes, cero umbrales, cero fórmulas de severidad. La TAREA 3
**verifica** la fórmula por pared y **no la cambia**. **CERO** `<input>`, `<select>` y `<textarea>`
nuevos y **CERO ids nuevos** —el único que el diff muestra, `eco-build-sello`, ya existía y
reaparece porque el sello cambió—, así que **cero campos guardados nuevos** y las **457** columnas
quietas **por construcción**: lo que entra son constantes y funciones de dibujo, sin un solo
control.

⚠️ **Y QUE TOCA UNA SOLA SUPERFICIE NO ES UNA PROMESA: ES EL REPARTO DEL DIFF.** De los **21**
hunks, **19 caen entre las líneas 153.345 y 153.587** —el bloque del mapa de strain del visor— y
los **2** restantes son **el sello**: las dos constantes de la compilación y el `<span>` del pie.
**CERO hunks en cualquier otra parte del archivo**, contado y no afirmado.

**TAREA 0 · EL INVENTARIO DESMINTIÓ LA FORMA EN QUE SE LEÍA EL DEFECTO.** `git status` sólo traía
lo de esta tanda, y **PR10 y PR11 están en HEAD**, verificado por nombre y no supuesto. Los seis
valores salen de **`_strResultadoVivo()`**, que ya existía; el dibujante **no recalcula nada**, y
el **SGL del pie es el promedio de las paredes con dato** que esa misma función publica —**no se
tocó ese cálculo**—.
⚠️ **EL TEXTO DE LA LEYENDA NO SE CORTABA POR EL ANCHO DE LA PANTALLA.** El canvas dibuja siempre
en unidades de `S` —**300** en la pantalla y **640** en la captura— y el CSS lo escala con
`max-width:100%`, así que **los tres anchos que la orden pide medir dan el mismo dibujo**. El
renglón se dibujaba en **una sola línea**: a 300 px medía **347,5 px**, o sea **23,8 px cortados a
CADA lado**, siempre y en cualquier dispositivo. **Un canvas recorta en silencio**, así que no
había una sola señal de que faltara texto. Declarado en **PR13-b**.
⚠️ **Y LOS LÍMITES DE LA ESCALA SE MIDIERON ANTES DE ROTULARLOS, no al revés.** `strainTramoDe`
**acota** a [1, 8]: medido, **−20,01, −25 y −30,1 caen en el tramo 1** y **+20, +20,01 y +30,1 en
el 8**, con **−30,1 compartiendo `#6A1B9A` con −16** —que es exactamente lo que el médico vio—. Eso
es lo que justifica que la leyenda diga **`≤ −20`** y **`≥ +20`**; **la paleta no se tocó**.

**TAREA 1 · LA LEYENDA: NUEVE RÓTULOS EN LAS LÍNEAS DE UNIÓN Y EL TEXTO ENTERO.** Los **ocho**
colores en una barra con los **nueve** bordes rotulados **sobre la línea que separa dos
cuadritos** y no en su centro —`≤ −20`, −15, −10, −5, 0, +5, +10, +15, `≥ +20`—, derivados de
`STRAIN_MARCAS` por **`_strBordes()`** y **no escritos a mano**. El cuadrado **gris** de SIN DATO
queda en su **propia fila**. El texto explicativo —el que ya estaba, palabra por palabra— se parte
en hasta **DOS** renglones dentro del ancho del canvas, centrado, con **`_strEnvolver`**.
⚠️ **SI LOS NUEVE SE PISARÍAN SE DIBUJAN CINCO** —−20, −10, 0, +10, +20—, y la decisión sale de
**medir el ancho de cada rótulo con `measureText`** y no del ancho de la ventana, que al canvas no
le llega.

**TAREA 2 · SEIS SECTORES, UNO POR PARED.** `_STR_SECTORES` son **seis** entradas, cada una del
borde externo al disco central y **sin división en anillos**, con las posiciones angulares
**intactas**: Anterior arriba y 60° por sector. Hasta PR12 eran **tres anillos por pared** —las
diecisiete entradas de `_STR_ANILLOS`— pintados del **mismo** color y con el número **sólo en el
del medio**, así que **se leía como dieciséis mediciones cuando el método manual da SEIS**, y las
dos circunferencias intermedias **cortaban los nombres**.
⚠️ **`_STR_ANILLOS`, `_STR_SEG_FUENTE` y `_STR_SEG_ROTULO` SE RETIRARON CON SU LÁPIDA, Y EL CENSO
DICE POR QUÉ SE PODÍA**: sus únicos consumidores eran **este dibujante y TC-201**. La captura que
va a «Imágenes» y la hoja del PDF salen del **MISMO** dibujante —`_strBullsCanvas` lo llama con
`conTitulo` en verdadero—, así que **no hubo un segundo camino que adaptar** y no se tocó nada
fuera del mapa. Es lo que la orden manda reportar, y la respuesta es que no hay ningún otro uso.
**El nombre va AFUERA y el número ADENTRO, los dos SOBRE LA BISECTRIZ** y centrados en su propia
caja, con la letra achicándose hasta que **las CUATRO esquinas** de su rectángulo caen dentro del
polígono (**`_strFontEnSector`**).
⚠️ **EL PRIMER DISEÑO LOS CORRÍA EN LA `y` DE PANTALLA Y NO ENTRABAN EN LOS CUATRO SECTORES
DIAGONALES**, y la primera versión de la contención medía la **cuerda** del sector —que aprueba
cajas que sobresalen por el borde **radial**, justo por donde se salían—.
Una pared **sin dato** sale gris con **«Sin dato»**; el disco central sigue **gris con el «17»**; y
el pie dice `SGL <valor>` y `N vistas · M paredes · el ápex (17) no lo mide este método`, con el
singular resuelto.
⚠️ **EL NÚMERO PASA A LLEVAR COMA, Y POR EL DUEÑO DE LA PESTAÑA**: `_strFmt` delega en **`_scN`**.
Hasta PR12 salía con **punto** (`t.pct.toFixed(1)`), o sea que el mapa y la pestaña escribían el
mismo valor de dos formas.

**EL COLOR DEL TEXTO: LA REGLA DE LA PESTAÑA, ENDURECIDA SÓLO DONDE NO ALCANZA.** La pestaña SGL
**ya** declara un color por tramo (`STRAIN_PAL[i].txt`), así que `_strTxtSobre(i)` lo usa **tal
cual** donde llega a **4,5:1** y sólo donde no llega elige blanco o casi negro. Medido con
`_medLumDe` y `_medContraste`, los dos dueños de esta casa: **ocho de los nueve son EXACTAMENTE el
de la pestaña**, el único que se endurece es el `#5C8CE0` —que con el blanco de la pestaña da
**3,34**— y pasa a **5,72**, con lo que el peor de los nueve queda en **4,55**. **`STRAIN_PAL` y la
pestaña quedan idénticas**, y TC-1070 lo mide como control.
⚠️ **Y ASÍ SE VEÍA ANTES: el dibujo escribía con `#111827` FIJO en los nueve tramos**, o sea
**TRES** por debajo de 4,5:1 — **1,89** sobre el violeta intenso, 3,90 en el `#9B59C4` y 2,52 en el
`#2450C0`. Ese **1,89** es lo que el médico no podía leer.

**EL RADIO SE DERIVA DEL ALTO DE LA LEYENDA, y por eso el canvas ya no recorta.**
`uDebajo = 34 + 46 + 11·(líneas−1) + 7 + (conTitulo ? 34 : 0)`, con los sumandos **sumados del
código que dibuja** y no estimados; los 34 de `conTitulo` son las **dos líneas del descargo** que
`_strBullsCanvas` pone debajo.
⚠️ **ANTES DE PR13 EL ÚLTIMO RENGLÓN DE LA LEYENDA TENÍA SU BASE A 298,1 DE UN CANVAS DE 300**: su
descendente quedaba afuera.
**Y EL DIBUJANTE PUBLICA DÓNDE DIBUJÓ**: devuelve `{ly, esc, cx, cy, r, rIn}`. Los cuatro últimos
son nuevos y los usa la prueba, así que **mide donde el dibujante dibujó** en vez de copiarse sus
constantes, que es cómo una prueba deja de ver que la geometría se movió.

**TAREA 3 · LA FÓRMULA, VERIFICADA POR EL CAMINO REAL Y NO CAMBIADA.** Medido sin reimplementar la
cuenta en la prueba: **100 → 80 da −20,0 %**, **100 → 120 da +20,0 %** y **100 → 100 da 0**. **Es
un cociente**: escalar **los dos** largos por el mismo factor **no mueve** el porcentaje, o sea que
**no depende de la calibración en mm por píxel** —con una diferencia en vez de un cociente, ese
escalado lo movería, y es la condición que lo prueba—. Con los seis valores de la orden —**−16,3 ·
−30,1 · −10,1 · −11,4 · −27,3 · −23,1**— la suma es **−118,3** y el SGL publicado es **−19,7**, con
coma. **Coincide con `(Ls − Ld) / Ld` y no se tocó una línea.**

**COBERTURA: CUATRO casos nuevos, TC-1068 a TC-1071**, con **40 condiciones** entre los cuatro
(13 + 12 + 6 + 9), y **TC-201 adaptado**. **Los cinco caen contra `e4ee124`** con el mismo archivo
de casos y sólo el `index.html` distinto, **por sus condiciones y NINGUNO por excepción**: cada
acceso a lo que la tanda estrena va por un resolvedor con guarda que devuelve una forma vacía, que
es la lección de **TC-827** —y que esta casa pagó en PR12 con `_strColorPct`—.
**TC-201 quedó adaptado y con TRES condiciones RETIRADAS, cada una con su motivo escrito donde
vivía**: afirmaban que los segmentos **14 y 16** —los **DOS únicos** que dos paredes
compartían— salían grises, que seguían grises con dos vistas y que **promediaban** sus dos paredes,
y eso **desapareció con los anillos**: con un sector por pared no hay ningún segmento que dos
paredes puedan reclamar ni nada que promediar. **No se aflojó ninguna**: lo que esas tres protegían
—que una pared no herede el valor de otra— lo cubren hoy la condición de que cada pared lleve el
color del **tramo de SU valor** y la de que cada sector sea de **UN solo** color, más una que exige
que las tres constantes retiradas **ya no existan**.
Declarado en **PR13-d**.

⚠️ **UN DEFECTO PROPIO QUE LA SONDA CAZÓ Y LA LECTURA NO: mi reemplazo se llevó puestas las tres
funciones de PR12.** `_strPalColor`, `_strGris` y `_strColorPct` vivían **dentro** del tramo que el
patch reemplazaba, así que el bloque quedó sin ellas y la sonda tiró
`ReferenceError: _strPalColor is not defined`. Se repusieron **textuales** desde
`git show HEAD:index.html`.
⚠️ **Y DOS FALSOS POSITIVOS DE MI PROPIA SONDA, los dos de muestreo**: las muestras de color caían
**sobre los glifos** del texto, así que «un solo color por sector» salía en falso sobre un diagrama
correcto. Se cerró eligiendo radios que **cruzan las circunferencias donde estaban los anillos** y
**descartando** toda muestra que caiga dentro de alguno de los rectángulos de texto registrados.

⚠️ **TRES TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios** en el cuerpo de un caso y en el insertador, por **trigésima octava** tanda seguida:
lo cazó `check_backticks.py`, que señala el archivo y la línea, mientras `node --check` sólo dice
«missing ) after argument list». (2) **Tres fixtures de la sonda estaban mal y no eran defectos del
producto**: `medHerramienta('strain')` caía a `'dist'` porque `_medDefOn()` exige la clave de
«Deformación» en `localStorage`; un `pts: []` sembrado hacía que el dibujante tirara en `pts[0].x`;
y el `eje` sembrado no traía su `M`. (3) **Las secuencias `\uXXXX` en un ancla del barrido no
emparejan**: dos de las veintiuna daban **x0** —que se lee igual que «no hay nada que mutar»— hasta
escribirlas con el **carácter literal**. Es la misma trampa que PR5 pagó al revés.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrió la **banda del
visor y del SGL**: los **285** casos cuyo cuerpo toca el visor, su módulo de medición, el SGL, su
diana por territorios, los Cuadros, el copiado, el PDF, el informe, el guardado o Configuración,
seleccionados por el **patrón de su propio cuerpo** y no a ojo (`scripts/_lotes_pr13.sh`). Los
demás **no se ejecutaron**, y se declara.
**280/285 en SIETE lotes**, con los **285 ejecutados**, **ningún lote cortado por tiempo** y el md5
de `index.html` **idéntico** al abrir y al cerrar (`a1b7f9a3`). **Los seis casos de la zona
—TC-201, TC-1067 y TC-1068 a TC-1071— en verde**, y el lote que los trae, 15/15.
Los **CINCO** rojos son **exactamente** los cinco que la orden declara para el lote de PR12
—**TC-182, TC-857, TC-899, TC-900 y TC-1044**—, y quedan caracterizados midiendo: **cuatro pasan
corridos aislados** (sensibilidad de lote) y **TC-900 falla también aislado**, así que se midió
contra `e4ee124` con el **mismo** archivo de casos y sólo el `index.html` distinto: **falla
igual**, o sea **preexistente** —es lo que PR12 ya declaraba de él—. **Ningún rojo de esta tanda.**
**A/B contra `e4ee124` con el archivo de casos FINAL**: de los seis casos de la zona, **CINCO
caen** —TC-201 por **ocho** condiciones y TC-1068, TC-1069, TC-1070 y TC-1071 por su denominador
declarado y por condición—, con **CERO excepciones** en todo el log. **TC-1067 pasa en los dos
árboles a propósito y se declara**: es el caso de **PR12**, cuya paleta ya está en `e4ee124`, así
que es una **guarda de regresión** y no lo que discrimina.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta,
medido con la máquina sola —y ninguno es de esta tanda: son los `input.ind-chk` de los acordeones
de Evidencia, que es el **M5-n** que decide el médico—.
⚠️ **EL `check_backticks.py` MARCA UN SOLO ARCHIVO Y NO ES DE ESTA TANDA**: `scripts/_probe_aj2.mjs`,
sin tocar —`git status` lo confirma— y con sus acentos graves a propósito. Los seis archivos de
sonda, el archivo de casos y los dos `.py` de esta tanda parsean y **no traen ninguno**.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima séptima tanda
seguida, y se declara en vez de dejarlo pasar: la orden no la pedía. Lo que hay que mudar hoy es
todo lo anterior a **PR12**.

**21/21 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`a1b7f9a3`) y las **21 anclas verificadas ANTES** de correr. Al
menos **dos por grupo** —la leyenda (6), los seis sectores (7), el color del texto (3), la fórmula
(3) y la geometría derivada (2)— y **cuatro no revierten nada: la aplican DE MÁS**, porque las
condiciones que las matan son **controles negativos** (que los nueve rótulos no se pisen, que el
texto siga siendo el de la pestaña donde alcanza, que el descargo de la captura siga entrando y que
el radio se derive).
⚠️ **DOS ANCLAS NO EMPAREJABAN AL VERIFICARLAS, Y FUE POR LAS SECUENCIAS DE ESCAPE**: las escribí
con `\uXXXX` y el archivo trae el **carácter literal**, así que daban **x0** — que se lee igual que
«no hay nada que mutar». Es la misma trampa que PR5 pagó al revés, y es para esto que las anclas se
verifican antes.
⚠️ **EL PRIMER BARRIDO DEJÓ DOS SOBREVIVIENTES Y LAS DOS ESTABAN MAL ESCRITAS, no eran huecos de
cobertura, y medirlo fue lo que lo dijo.** La **07** arrancaba los sectores en el centro «para que
tapen el disco del ápex», y es **equivalente**: el disco se pinta **DESPUÉS** de los sectores, así
que queda encima, y `rangoR`, `rhoNom`, `rhoNum` y la contención siguen usando `rIn` — no cambiaba
un píxel observable. Reapuntada al mismo constante por el lado que **sí** se ve —el disco en 0,60
del radio, que se come más de la mitad del sector—, la muestra de color a 0,47r cae **dentro del
disco** y deja de coincidir con la de 0,72r: **muere**. Y la **16** cambiaba `'#ffffff'` por
`'#fffffe'` en la rama del endurecimiento que **ningún tramo alcanza** —el único que se endurece
cae en `'#0b0f1a'`—, así que la línea mutada **no se ejecutaba nunca** y el cambio era de un bit de
azul: no hacía lo que su propio rótulo decía. Reapuntada a la **guarda** —umbral imposible, con lo
que los nueve se endurecen y sólo **DOS de los nueve** siguen siendo el color de la pestaña,
medido—: **muere**.
⚠️ **Las dos reapuntadas se volvieron a correr sobre el MISMO `index.html`** —md5 `a1b7f9a3` antes y
después de las dos corridas—, así que las diecinueve de la primera pasada siguen valiendo: lo único
que cambió entre las dos es el archivo del barrido.

**La tanda PR12 (2026-11-25) — el tamaño del texto copiado, el corte de RWT, el rango de
NT-proBNP, los tres textos sin fuente y la paleta del mapa de SGL del visor.** SEIS tareas —cuatro
escriben código y DOS son de **solo lectura**— y TRES commits. Sello **`v20261125-0132`**, md5
**`b556f081`**, **196.334** líneas. Línea base **`2830208`**, el cierre de PR9 y a la vez
`origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad.
**CERO** `<input>`, `<select>` y `<textarea>` nuevos —el único `<input` del diff es la **misma**
casilla `hfaicos_bnp`, cuya línea reaparece porque se le agregó la ayuda **dentro** de su
`<label>`—, **CERO ids nuevos** y **CERO globos nuevos**: medido en los dos árboles, **805**
`input[id]`, **293** `select[id]`, **18** `textarea[id]`, **128** claves de globo y **131** botones
de globo, los cinco **idénticos**, o sea **cero campos guardados nuevos** y las **457** columnas
quietas.

**TAREA 1 · EL TEXTO COPIADO SALÍA EN 14 PORQUE EL TAMAÑO VIVÍA SÓLO EN EL ENVOLTORIO.** Los dos
armadores —`cuadTextoHTML`, los datos numéricos, y `cuadInformeHTML`, el informe con su EN SUMA—
declaraban `font-size:11pt` en el `<div>` de afuera, y **cada `<p>`, el `<ul>`, cada `<li>` y los
`<b>` / `<u>` salían sin tamaño propio**: Pages y Word le asignan a todo bloque sin tamaño el de su
propio estilo de párrafo. Medido contra el árbol anterior: **45 bloques sin tamaño**.
Hoy el tamaño va **en línea en los siete bloques** con **un solo dueño** —`CW_PT` = `'11pt'`,
`CW_FS` y `_cwB(t, sub)` para la negrita y el subrayado, que Word trata con el tamaño de su propio
estilo de carácter y no con el del párrafo—. **Un solo tamaño**: los títulos también en 11 pt.
⚠️ **Y LA TIPOGRAFÍA SALE**: el envoltorio declaraba `font-family:Calibri,Arial,sans-serif` y hoy no
declara ninguna, que es lo que la orden pide. El `color:#000` se conserva —evita que el texto se
pegue con el color del tema de la app— y no es tipografía.
⚠️ **EL TEXTO LLANO NO CAMBIA NI UN BYTE**: es la OTRA representación del mismo copiado, la red
para pegar donde no se acepta formato. `cuadTexto()` y `cuadInformeTexto()` no se tocaron, y los dos
botones siguen copiando **exactamente** lo que arman sus funciones, medido envolviendo
`_cuadCopiar`, que es la única puerta de los dos.
⚠️ **Y EL TÍTULO DE SECCIÓN SE ESCRIBE DISTINTO EN LAS DOS REPRESENTACIONES, DE ANTES DE ESTA
TANDA**: el texto llano lo marca con **dos puntos** —«Aorta:»— y el HTML con **negrita**. Lo
encontró TC-1064 comparando renglón por renglón; no se cambió nada y la condición acepta el renglón
con o sin sus dos puntos.
⚠️ **LO QUE NO SE PUDO VERIFICAR, Y ES LA MITAD QUE IMPORTA: EL PEGADO REAL EN PAGES Y EN WORD.**
Lo que se mide es el **contenido del portapapeles**; cómo lo interpreta cada programa al pegar lo
tiene que probar el médico, y la guía manual arranca con esos cuatro pasos. → **PR12-a**

**TAREA 2 · EL CORTE DE RWT YA ESTABA EN «0,42 INCLUIDO», Y NO SE CAMBIÓ UNA LÍNEA.** Medido en las
**cinco** superficies: la lógica —`calcGeometriaVI` usa `r < 0.42` para el lado normal, o sea que
el **0,42 exacto es aumentado**—, el cuadro de Referencias (`ref-vi` escribe `≥0.42`), las dos
fichas de Evidencia (`GEO-VI-001` y `GEO-VI-002`, con «0,42 o más») y el cuadro de cortes por sexo
(`≥ 0,42`). Los cuatro cuadrantes, medidos en el borde: con masa normal **0,41 → Normal** y **0,42
y 0,43 → Remodelado concéntrico**; con masa aumentada **0,41 → Hipertrofia excéntrica** y **0,42 y
0,43 → Hipertrofia concéntrica**.
⚠️ **LA CLÁUSULA 2.2 NO SE DISPARÓ**: ningún texto de la geometría le atribuye a una fuente un
operador que no escriba. La **ASE/EACVI 2015** escribe en su **Figura 6** «increased RWT **≥
0.42**», que es lo que las dos fichas dicen. El criterio de **HFA-PEFF** conserva su «**> 0,42**» y
su atribución a **Pieske 2019, Figura 3, folio 3305**, que es lo que esa figura imprime.
⚠️ **EL CONTROL NEGATIVO VA EN 0,414 Y NO EN 0,419, Y NO ES UN AJUSTE PARA QUE PASE**:
`calcGeometriaVI` **normaliza** el RWT a los dos decimales que se **imprimen** en el informe, así
que 0,419 redondea a 0,42 y cae —con razón— del lado aumentado. Ese redondeo es el que evita que la
tabla del PDF y el narrativo se contradigan cerca del umbral y está declarado desde antes.
**TC-1065 lo afirma explícitamente**, así que la condición quedó más fuerte que el control
original.
⚠️ **Y POR ESO TC-1065 PASA TAMBIÉN CONTRA EL ÁRBOL ANTERIOR**: es una **guarda de regresión** y no
lo que discrimina. Lo que lo pone rojo son las mutaciones 06 a 10. → **PR12-b**

**TAREA 3 · EL RANGO DE NT-proBNP FUE A LA ÚNICA CASILLA SIN NÚMERO, Y NO ES LA QUE LA ORDEN
SUPONÍA.** Censados los **tres** controles de NT-proBNP: `hf_ntprobnp` / `hf_bnp` son **campos
numéricos** del HFA-PEFF, y sus casillas `hf_nt_may` / `hf_nt_men` **ya traen** en su rótulo el
rango publicado de esa guía (125-220 en ritmo sinusal, 365-660 en fibrilación auricular). La única
**sin número** es **`hfaicos_bnp`**, «BNP / NT-proBNP basal elevado», del **HFA-ICOS** de
cardio-oncología. **El HFA-PEFF no se tocó**: cambiarle su rango sería cambiar la lógica del
puntaje, que la orden prohíbe.
Hoy, debajo del rótulo —que **no cambió**— va un renglón de 10 px con el chip estándar:
`CRITERIO DE ECOSMART · NT-proBNP 375–600 pg/mL`. **Sin `id`** —un control con id entraría a las
457 columnas por existir y «Nuevo estudio» le escribiría su valor guardado—, **sin `title`** por la
regla de TC-500, **sin campo de ingreso**, **sin citar ninguna guía** —la orden lo prohíbe para el
600, y la de la biblioteca publica otro tope—, **sin tocar el puntaje** —tildarla lo mueve y
destildarla lo devuelve exacto— y **sin llegar al papel**.
⚠️ **LA AYUDA DICE EL RANGO Y NO DICE QUÉ SIGNIFICA ESTAR DENTRO O FUERA DE ÉL, A PROPÓSITO.**
`hfaicos_bnp` es un marcador **basal** y «elevado» no tiene tope: un valor por encima de 600
también está elevado, así que «se considera elevado entre 375 y 600» sería falso, y afirmarlo es
contenido clínico. **Decisión del médico pendiente.** → **PR12-c**

**TAREA 4 · LOS TRES TEXTOS SIN FUENTE SIGUEN EN LA APP, Y SUS DECISIONES NUNCA LLEGARON A LOS
REGISTROS DE LA APP.** Solo lectura, nada se tocó. Los tres tienen decisión de Maicol del
**16/11/2026 (02:42)** en `Pendientes_de_decision.docx` y en `Registro_de_movimientos.xlsx` de la
biblioteca, y **ninguno aparece en `CLAUDE.md` ni en `docs/`**, que es por lo que quedaron sin
aplicar. **AF-2** vive en el globo ⓘ **`clnk-guia`** —último párrafo— y el registro dice que el
texto nuevo de la guía del «?» **reemplaza al actual**: **todavía no se reemplazó**. **AF-4** y
**AF-5** viven en **`_SIMP_NOTAS_METODO`**, el ⓘ «Simpson — notas de método» del visor, y el
registro les manda el rótulo «criterio de EcoSmart»: **no está** —medido, cero apariciones en ese
bloque—. **AF-6, en cambio, SÍ se aplicó**: el comentario de ese mismo bloque registra que la ⓘ
pasó a citar «Lang 2015», autor-año. → **PR12-d**

**TAREA 5 · LA PALETA DEL MAPA DE SGL DEL VISOR, Y ESTO REVIERTE UNA DECISIÓN DEL 20/09.** Ese mapa
—el que `_strBullsDibujar` pinta por **territorio**— usaba una **rampa de intensidad** de un solo
tono (teal) cuya oscuridad crecía con la **magnitud**, con su propio gris `#9E9E9E`. Hoy usa los
**ocho tramos** de `STRAIN_PAL`, de cinco puntos entre −20 y +20, de violeta a azul, más el gris de
SIN DATO, con el tramo decidido por **`strainTramoDe`**. Decisión de Maicol del **25/11/2026**.
⚠️ **SE LEE EN TIEMPO DE LLAMADA Y CON GUARDA, NO SE COPIA**: `_strPalColor` / `_strGris` /
`_strColorPct`, la receta de `_CT`. Con una copia, el día que un tramo cambie de color este
diagrama mostraría el anterior al lado de un bull's eye ya repintado.
⚠️ **Y NO SE PUEDE PROBAR SUSTITUYENDO LA PALETA, que fue el primer intento**: `STRAIN_PAL` es un
`const` de nivel de script —`window.STRAIN_PAL = otra` crea una propiedad **nueva** que no lo tapa,
la trampa que `_imgEditado` y `_cinePendientes` ya documentan— y además está `Object.freeze`d. Lo
que TC-1067 afirma es la **estructura**: las tres funciones nombran `STRAIN_PAL` y **no traen ningún
color escrito salvo el respaldo**. La mutación 16 copia los ocho a mano y esa condición la caza;
la que compara valor por valor la dejaría pasar.
**La leyenda** son los ocho tramos con las ocho marcas de `STRAIN_MARCAS` y el cuadrado de SIN
DATO, la **misma** referencia que `strainLeyendaHTML` pinta en la pestaña, medida **por píxeles**
sobre un canvas propio con el resultado en `null` —que es como esa parte del dibujante se pinta
igual, y lo que permite probarla sin trazar un solo contorno—.
⚠️ **LA GEOMETRÍA NO SE MUEVE**: misma `ly`, mismo alto y el mismo `ly + 30 * esc` de retorno,
porque de ese valor cuelgan **las dos líneas del descargo** que `_strBullsCanvas` dibuja debajo para
la captura, y un canvas que se pasa **recorta en silencio**. La mutación 20 lo prueba.
⚠️ **LO QUE NO CAMBIA, Y ES LO QUE IMPORTA**: sigue **sin graduar severidad** —los tramos son el
valor medido en escalones de cinco puntos, no bandas clínicas; esta app borró a propósito la
graduación del SGL y el único corte que aplica, el −16 % del marco HFA-ICOS, está definido para
**speckle tracking**, que no es este método—, sigue **sin publicar atribución coronaria**, el **ápex
(17) sigue gris** y el **número** de cada territorio no se movió. Y la **paleta de la MOTILIDAD
sigue separada**: los dos diagramas pueden terminar en el mismo PDF y miden cosas distintas, con su
control negativo en TC-1067. → **PR12-e**

**TAREA 6 · EL VISOR NO CALCULA STRAIN POR SEGMENTO, Y LA PREMISA DE LA ORDEN ES FALSA.** Solo
lectura; el informe entero está en `docs/INFORME_SGL_VISOR_PR12.md`. Cada ventana apical da **DOS**
valores —las dos paredes del trazado, partidas en el **ápex**, que es la única partición que dos
trazados libres admiten— y los 17 segmentos de la diana son una **forma de dibujo**: con las tres
ventanas se pintan **16 de 17** segmentos con **6 mediciones** —los tres segmentos de una pared
llevan el mismo número—, el **17 queda siempre gris** porque el método no lo mide, y el visor **ya
combina** las tres ventanas y los dos paneles en un solo mapa, deduplicando por ventana+pared.
⚠️ **Y EL PROPIO CÓDIGO YA TIENE MEDIDO POR QUÉ PARTIRLO EN MÁS TRAMOS NO DA MÁS INFORMACIÓN**:
«dividir cada contorno en k partes iguales DE SU PROPIA longitud devuelve el global k veces»,
dispersión exactamente cero. → **PR12-f**

**COBERTURA: CUATRO casos nuevos, TC-1064 a TC-1067**, y **TC-201 adaptado**. **Cuatro de los cinco
caen contra `2830208`** con el mismo archivo de casos y sólo el `index.html` distinto, **por
condiciones o por su denominador declarado y NINGUNO por excepción**; **TC-1065 pasa en los dos a
propósito**, declarado.
**TC-201 quedó con su denominador y su condición de color INVERTIDOS** —antes exigía que las dos
paletas **no** compartieran ningún color y hoy exige que el visor **saque** el suyo de ella—, con
el **gris derivado del dueño** en vez de escrito a mano, con **cuatro** condiciones que pasaron de
medir el **color** a medir el **número** —con ocho tramos de cinco puntos, dos valores distintos
pueden caer en el mismo tramo y pintar igual, y el caso salía rojo sobre un diagrama que se portaba
bien— y con una condición **NUEVA**: el color de cada pared es el **tramo** de su valor medido. Y
la condición «más acortamiento = más oscuro» se **retiró**, porque con esta paleta la luminancia ya
no es monótona en la magnitud.

**21/21 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`b556f081`) y las **21 anclas verificadas ANTES** de correr. Al
menos **dos por grupo** —las cuatro tareas que escriben código— y **cinco no revierten nada: la
aplican DE MÁS**, porque las condiciones que las matan son **controles negativos** (que no se fije
la tipografía, que no se le atribuya a una fuente un operador que no escribe, que el globo no lleve
`title`, que la ayuda no lleve `id` y que no se cite una guía).
⚠️ **EL PRIMER BARRIDO DEJÓ UNA SOBREVIVIENTE Y ERA UN HUECO REAL.** La mutación 10 pasaba porque
la condición buscaba «> 0,42» en el texto del panel **entero**, y esa tabla tiene **DOS** filas con
ese corte: cambiarle el operador a una seguía encontrándolo en la otra. Es el mismo agujero que
PANT-22 y PR6 pagaron midiendo sobre el join de varias notas. Hoy se mide **dentro de cada fila** y
se exige que **las dos** conserven su operador y su fuente; la mutación muere.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo** de las zonas que la orden nombra —el copiado, los Cuadros, el visor, el SGL, el strain del
visor, la geometría del VI, el criterio humoral y el censo de globos—: los **281** casos cuyo
cuerpo toca alguna de ellas, seleccionados por el **patrón de su propio cuerpo** y no a ojo
(`scripts/_lotes_pr12.sh`). Los demás **no se ejecutaron**, y se declara.
**276/281 en SIETE lotes**, con los **281 ejecutados** y el md5 de `index.html` **idéntico** al
abrir y al cerrar (`b556f081`).
Los **CINCO** rojos son los **mismos cinco de la línea base**, medida **sobre `2830208` sin tocar
nada** antes de escribir una línea —**272/277** allá—, o sea **preexistentes por construcción**:
**TC-182**, **TC-857**, **TC-899** y **TC-1044** pasan **1/1 corridos aislados** —sensibilidad de
lote—, y **TC-900 falla también aislado (0/1)**, así que es un rojo preexistente de HEAD y no de
lote. **Ninguno es de esta tanda** y ninguno se tocó.
⚠️ **Y LA PASADA DIO 275/281 CON UN SEXTO ROJO QUE ERA MÍO, consecuencia autorizada de la TAREA 1**:
**TC-1053** —el caso de PR8 del copiado con formato— buscaba el literal `<b>` y `<u>` **sin
atributos**, y la TAREA 1 les puso el tamaño en línea, así que contaba **cero** negritas sobre un
HTML que sí las trae. Quedó **adaptado y más fuerte**: cuenta por **etiqueta**, con atributos o sin
ellos, y busca el DOPPLER, el INFORME y el EN SUMA armando el fragmento con **`_cwB`**, el mismo
dueño que los emite, así que ya no depende de cómo esté escrito el estilo. **Su lote, el 6, se
rehizo entero con el archivo de casos final: 44/45**, con TC-1044 como único rojo y el md5 del
árbol idéntico al abrir y al cerrar. No se rehizo la pasada completa y se declara con su motivo:
**`index.html` no cambió** y lo único que se movió fue el archivo de casos — el mismo criterio con
que la 3A, el prompt 4, P9, P10, PR6 y PR7 no rehicieron la suya.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta,
medido con la máquina sola y de a una medición por vez.
⚠️ **LO QUE NO SE PUDO VERIFICAR, Y ES LO QUE EL MÉDICO TIENE QUE PROBAR: EL PEGADO REAL EN PAGES Y
EN WORD.** Esta pasada no abre ninguno de los dos. Lo que se mide es el **contenido del
portapapeles**; los cuatro primeros pasos de `docs/GUIA_PRUEBA_PR12.md` son exactamente eso.
→ **PR12-a**

⚠️ **TRES TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios** en el cuerpo de un caso, por **trigésima séptima** tanda seguida: lo cazó
`check_backticks.py`, que señala el archivo y la línea donde `node --check` sólo dice «missing )
after argument list» apuntando al `caso(`. (2) **La barra invertida no sobrevive al template
literal**: escribí `/\s/g` con UNA barra en dos expresiones regulares de TC-201 y el cuerpo
evaluado quedaba con `/s/g`, o sea reemplazando las eses; el resto del archivo las escribe con DOS.
(3) **Un acceso pelado se lleva el caso entero**: mi propia adaptación de TC-201 cayó por
`ReferenceError` contra el árbol anterior **en vez de por condición**, que es la lección de TC-827,
y se cerró con un resolver con guarda.
⚠️ **Y UNA COSA DECLARADA DEL CONTEO CRUDO**: el chip «CRITERIO DE ECOSMART» pasa de **39 a 41**
apariciones en el archivo, y **sólo UNA de las dos nuevas se dibuja**: la otra está dentro del
**comentario** que declara la decisión. Ningún caso cuenta esos chips globalmente —los cuatro que
los cuentan lo hacen **acotados** a una ficha—, así que no mueve nada.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima sexta tanda
seguida, y se declara en vez de dejarlo pasar: la orden no la pedía y el presupuesto se fue en las
seis tareas y su verificación. Lo que hay que mudar hoy es todo lo anterior a **PR9**.

Lo declarado, en **PR12-a** a **PR12-g**; el mapa, en `docs/mapa/pr12-copiado-rwt-paleta.md`; las
fichas, en `docs/mapa/tests-fichas-1064.md`; el informe de la TAREA 6, en
`docs/INFORME_SGL_VISOR_PR12.md`; la guía manual, en `docs/GUIA_PRUEBA_PR12.md` (14 pasos, los
cuatro primeros sólo verificables a mano en Pages y Word); el barrido, en `scripts/_mut_pr12.py`;
el corredor de lotes, en `scripts/_lotes_pr12.sh`; el insertador de casos con su guardián, en
`scripts/_casos_pr12.py`.

**La tanda PR9 (2026-11-24/25) — la tabla de cálculos, el PDF «Tipo Word», los recuadros del PDF
y el ingreso del SGL.** CUATRO tareas y SIETE commits —contados con
`git rev-list --count origin/main..main` AL CERRAR, y el commit que escribe este número entra
en la cuenta—. Sello **`v20261124-2316`**, md5
**`a5ce3ab2`**, **196.277** líneas. Línea base **`1932582`**, el cierre de PR8 y a la vez
`origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad.
Lo que entra son una **regla de ingreso** declarada como criterio de la aplicación, un **redondeo
final**, tamaños de letra del papel y una separación de dibujo. **CERO** `<input>`, `<select>` y
`<textarea>` nuevos, así que **cero campos guardados nuevos** y las **457** columnas quietas,
medido en los dos árboles: **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]` y
**381** claves de `LAB_XLS_MAP`, los cuatro **idénticos**.

**LA TABLA «Cálculos de strain» PASA DE 660 × 377 px A 429 × 100.** Título, encabezado y las tres
filas bajan de **350 a 85 px** —el objetivo de la orden era «unos 110 o menos»— y una fila de 101
a **19**. Una línea por celda: nombre corto, valor —o una raya— y los tres iconos al final de la
**misma** línea; los rangos de segmentos pasan al globo. **La lista de lo que falta sale del
cuerpo** y vive en el `title` **y** en el `aria-label` del icono de Calcular apagado, con los
nombres del bull's eye y «y N más» a partir del cuarto. La frase de introducción pasa a un globo
nuevo pegado al título, `sc-caja`, y el registro va de 155 a **156** entradas.
⚠️ **EL ICONO APAGADO DEJA DE LLEVAR EL ATRIBUTO `disabled`**, y no es un descuido: un botón
`disabled` **no emite eventos de mouse**, así que su `title` —que desde esta tanda es el **único**
lugar donde vive la lista— no se mostraría nunca. Lleva `aria-disabled`, se atenúa por CSS y su
clic **dice** el motivo. Es la receta que PANT-34 y el prompt 7 ya dejaron escrita.
⚠️ **LOS ICONOS SON SVG EN LÍNEA DE 14 × 14 CON `currentColor`** —calculadora y flecha hacia
arriba—, más el glifo de texto del círculo. Sin emoji, sin imagen de color, sin cuadro y sin
relleno. Se **tocan** en 44 px por un `::after` absoluto que **no agranda la fila**.
⚠️ **Y EL ICONO DE CALCULADORA SE REDIBUJÓ PORQUE NO SE LEÍA**: las teclas estaban hechas con
puntos de trazo y **medidas en una captura al doble de escala no se veían** —14 px de icono son 28
de pantalla, y un punto de 0,65 unidades sobre un lienzo de 16 queda en poco más de un píxel—. Hoy
son rectángulos rellenos.
⚠️ **Y LA RAZÓN QUE PR8 ESCRIBIÓ PARA PONERLES `vinfo-btn-44` A LOS DIEZ GLOBOS DE ESA TABLA ERA
FALSA, MEDIDO.** Sostenía que sin esa clase el barrido del celular sumaría diez hallazgos ALTA.
`check_mobile.js` marca `.active` en todas las `.tab-section` antes de medir, pero **nadie llama a
`scRender` al cargar la página**: una sonda que hace exactamente lo mismo encuentra la caja con
**cero hijos y cero botones**, y con los iconos en 14 px el barrido sigue dando sus **38 ALTA**
exactos. El barrido **nunca** vio esos treinta botones. → **PR9-a**

**EL PDF «Tipo Word» TENÍA CUATRO CUERPOS DE LETRA A LA VEZ**, medido sobre las llamadas de dibujo:
**8,56** pt la narrativa, **9,1** los datos numéricos, **9,2** el EN SUMA y **9,63** los títulos de
sección. Ninguno estaba elegido: cada bloque heredaba el tamaño del camino que comparte con las
otras ocho plantillas; y la ficha salía en dos, 9,5 y 8,5. Hoy **`TW_PT` = 10 pt para TODO el
cuerpo** —datos, narrativa, EN SUMA y viñetas—, los títulos de sección y los rótulos de barra en
negrita al **mismo** tamaño, y la ficha, la firma y el pie en **8 pt**, uniformes entre sí.
⚠️ **SE PONEN CON `setFontSize` DIRECTO Y NO POR `fn`/`fb`**, que multiplican por `_FS`. Son dos
cosas a la vez: el número que se declara es el que el médico mide en el papel, y el ajuste
automático A4 **no puede bajar este estilo de los 9 pt** que la orden fija como piso. El **aire**
lo sigue comprimiendo `_SPA`. **El 10 sale de medir**: es el mayor del rango con el que el ETT
normal de prueba entra en UNA hoja A4.
**LOS RENGLONES EN BLANCO IRREGULARES SE VAN.** La línea vacía del texto de datos metía 0,6 de
interlínea de aire, y eso era lo que el médico vio: entre FEVI y Masa idx y entre Geometría y Vol.
sistólico el papel abría **8,8 mm** donde el resto abría 5,5. Hoy la separación entre líneas de
datos es **siempre 4,9** y la de entre secciones **siempre 6,9**. El texto **copiado** no se toca.
**MEDIDO con el score de Wilkins integrado al informe**: el estudio largo pasa de **TRES hojas a
DOS**, **sin título huérfano** —antes «INFORME» quedaba solo al pie de la hoja 1, en y = 257,61— y
con un **único** cuerpo de letra por hoja, contra las tres combinaciones distintas de antes.
⚠️ **LA HOJA DEL ANEXO SIGUE SALIENDO EN COLOR Y CON SU PROPIO CUERPO (9,63 pt)**: la dibuja
`amiloDibujarSecciones`, que es otra función, y la orden la deja expresamente fuera. Reportado, no
rediseñado. → **PR9-b**

**EL RECUADRO NO ERA MÁS ALTO DE LO QUE EL PDF CALCULA, y la hipótesis de la orden queda
desmentida con la medición.** El alto que `plan()` reserva y el que el bucle dibuja salen de la
**misma** cuenta y del **mismo** número de renglones que devolvió `splitTextToSize`: con texto
corto, largo, muy largo y con el ancho recortado a 90 y a 60 mm, el recuadro mide exactamente lo
que dice medir. **Lo que estaba mal es DÓNDE empieza lo que viene abajo**: `amiloDibujarSecciones`
dibuja cada fila con la **línea de base** en `y` y avanza `y += H`, que es coherente entre dos
filas seguidas, pero la nota es la **única** que reserva un **rectángulo** y deja `y` en su borde
inferior, así que la base de lo que sigue cae **exactamente** sobre ese borde y sus mayúsculas
suben hacia adentro: **2,44 mm**, SIEMPRE el mismo, porque no depende del largo ni del ancho. El
mismo defecto, más chico, tenía la franja de título: su primer subtítulo quedaba a **0,56 mm**.
Se cierra con `_SEP(H) = H × 0,78` —el mismo factor con que la nota ya coloca su primera línea de
base—, usado en `plan()` **y** en el bucle de dibujo. **Alcanza a los nueve estilos**: ese recuadro
es el **único** del PDF con alto variable, censados los **47** `doc.rect` del archivo.
**Medido en la tarjeta del Wilkins de verdad**: antes `pisa 2,44` en tipoword, clásico y moderno;
después, **ninguno** en los tres, con el aire bajo la franja de 0,56 a **2,67 mm**.
⚠️ **Y EL DETECTOR DE SOLAPES TENÍA EL MISMO PUNTO CIEGO QUE EL DEFECTO**: una línea de base
EXACTAMENTE en el borde de abajo la contaba como «adentro», así que daba «ninguno» sobre la
tarjeta que el médico reportó.

**CÓMO SE COLÓ EL −1718, REPRODUCIDO CON EL GESTO REAL.** Entraba por **dos** puertas a la vez: la
casilla es `type=text` **sin** `maxlength`, **sin** `inputmode` y **sin** `pattern`, y al
**reabrir** un segmento nace con el valor viejo escrito y **seleccionado**, de modo que tocarla
para poner el cursor pierde la selección y lo que se escribe se **apende** —`-17` más `18` da
`-1718`—. Y `strainTramoDe` acota a [1, 8], así que **el color salía violeta y no delataba nada**:
el bull's eye se veía normal con un −1718 adentro y los promedios daban −111,8 %.
La regla, **criterio de la aplicación y sin fuente**: como máximo **dos cifras enteras**, con signo
y un decimal opcional. Se cierra por **tres** lados: el filtro **en vivo** de la casilla —que cubre
el teclado Y el pegado, porque los dos disparan `input`—, la validación al confirmar, y la limpieza
al **restaurar** un estudio guardado que ya traiga un valor imposible, que pasa a «Sin dato» en
gris con **un solo** aviso. `strainParseNum` **no se toca**: es el otro llamador de la
restauración. Los normales siguen entrando: −17 da −17, +5 da 5 y 12,5 da −12,5.

**EL CARTEL DE FEVI/SGL dice de DÓNDE sale cada mitad**: con la FEVI en 50 y el campo vacío,
«Falta: SGL global. FEVI tomada de la app: 50 %.»; sin FEVI, «Falta: FEVI en la app». La FEVI sale
de `v('fevi')`, el **mismo** valor que usa el informe, verificado en el navegador.
⚠️ **Y SI CAMBIA LA FEVI, EL RESULTADO YA CALCULADO SE BORRA.** De eso se encarga `_scPurgar`, que
compara la **firma** de los insumos, pero corre **dentro** de `scRender`, y hasta PR8 `scRender`
sólo se llamaba al escribir un **segmento**: tocar la FEVI dejaba un cociente calculado con la FEVI
anterior. `scRender` entra a **`ESPEJOS_VIVOS`**, colgado del rebote de 220 ms que ese registro ya
tiene, sin temporizador nuevo; cumple su regla, **sólo pinta**.

**EL REDONDEO ERA ASIMÉTRICO Y ESTÁ MEDIDO.** `Math.round` de JavaScript redondea el medio hacia
**+∞** y no alejándose del cero: `Math.round(-15.75*10)/10` da **−15,7** y `Math.round(15.75*10)/10`
da **15,8**. Como el strain es casi siempre negativo, el efecto práctico era redondear **siempre
hacia cero**; en dos decimales, −0,125 daba −0,12 y +0,125 daba 0,13. Es el caso del médico: los
cuatro apicales −16, −13, −17 y −17 promedian **exactamente −15,75** y la tabla publicaba −15,7.
Se corrige en **UN SOLO LUGAR** —`_scRed`—, redondeando el valor **absoluto** y reponiendo el
signo, que es lo que `strainParseNum` ya hacía y por eso ese camino nunca tuvo el defecto. Lo
consumen `_scN` y `scUsarComoSGL`, que con `Math.round` pelado mostraba −15,8 y escribía −15,7.
**Ninguna fórmula cambia.**
**VERIFICACIÓN con los diecisiete números de la orden**: 17 seg. −11,7 · 16 seg. −11,3 · basal
−8,7 · medio −11,0 · apical **−15,8** · DA −10,1 · CD −13,0 · CX −12,6 · apical sparing 0,80. Los
**nueve** coinciden, y el apical es el que cambia por el redondeo.
⚠️ **Y LA PRIMERA CORRIDA DE LA SONDA DIO −10,3 EN EL BASAL POR UN ERROR MÍO**: escribí el +5 como
«5», y la convención de esta casa es que un valor **sin** signo se toma **negativo**. Era la sonda,
no la app.

**COBERTURA: SEIS casos nuevos, TC-1058 a TC-1063**, uno por grupo de la lista de verificación de
la orden, y los seis caen **0/6 contra `1932582`** con el mismo archivo de casos y sólo el
`index.html` distinto, **por condiciones** —TC-1058 por dieciséis, TC-1059 por cinco, TC-1060 por
dos, TC-1062 por cuatro y TC-1063 por siete— y TC-1061 por su **denominador declarado**, que es
que la regla de la celda no existe en ese árbol.
**CINCO casos adaptados, ninguno aflojado**: **TC-1057** —el selector de los iconos, el motivo
también en el `aria-label`, el atributo `disabled` que ya no está, la caja de 14 px con su
`::after` de 44, y la condición de la lista dentro de la celda **INVERTIDA**: antes exigía un
renglón por celda y ahora exige **cero**—; **TC-471**, **TC-500** y **TC-502** por el globo nuevo
(155 → **156** entradas y 81 → **82** tarjetas sin ficha); y **TC-535** de 80 a **70** globos con
piso de 44 px de **caja**, consecuencia autorizada de la orden. **Los once caen 0/11 contra la
base con el archivo de casos FINAL**, que es lo que confirma que los adaptados siguen
discriminando.

**26/26 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, sobre el árbol
**ya sellado** (md5 `a5ce3ab2`), con las **26 anclas verificadas ANTES** de correr y el md5 del
vivo idéntico antes y después. **Al menos dos por grupo**, y **cuatro no revierten nada: la
aplican DE MÁS**, porque las condiciones que las matan son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ DOS SOBREVIVIENTES Y LAS DOS ERAN HUECOS REALES**, cerrados con
condiciones nuevas y **sin aflojar una sola mutación**: (1) el **control del estilo clásico** era
demasiado débil —pedía que «hubiera un 7,49 por ahí», y las tablas de ese estilo las dibuja
`drawTablaCompacta` y se quedan en 7,49 pase lo que pase, así que la condición pasaba igual
mientras la narrativa y el rótulo de barra se iban a 10 pt; hoy se miden esos **dos** caminos, que
son los que los dos estilos comparten—; y (2) la escena del traspaso de «Usar como SGL global»
**no caía en un medio exacto** —con los diecisiete de la verificación el promedio de 17 da
−11,70588…, y los dos redondeos dan lo mismo—, así que hoy se siembran **doce segmentos en −16 y
cuatro en −15**, que promedian exactamente **−15,75**.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo**: los **697** casos cuyo cuerpo toca el PDF, el SGL, los cuadros, el informe, el guardado
de estudios o Configuración, seleccionados por el **patrón de su propio cuerpo** y no a ojo
(`scripts/_lotes_pr9.sh`). Los demás **no se ejecutaron**, y se declara.
**691/697 en DIECISÉIS lotes**, con los **697 ejecutados**, **ningún lote cortado por tiempo** y el
md5 de `index.html` **idéntico** al abrir y al cerrar (`a5ce3ab2`).
Los **SEIS** rojos son **TC-376** y **TC-406**, los dos de siempre; **TC-551**, **TC-1000** y
**TC-1039**, los tres de sensibilidad de lote que la orden declara; y **TC-490**, que **no estaba
en ninguna lista** y queda caracterizado: es **intermitente incluso corrido aislado** —1 de 3 en el
árbol vivo— y **falla 3 de 3 contra `1932582`** con el mismo archivo de casos y sólo el
`index.html` distinto, o sea **preexistente**, y si algo falla MÁS en la línea base. Cae por su
propio **denominador** —«con IM severa hay chorro dibujado en las ocho cámaras» devuelve la lista
vacía—, que es el modo en que una medición dice que no midió nada. **Ningún rojo de esta tanda.**
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17**
bloques de JS inline parsean. **CELULAR: 60 hallazgos a 360 px y 68 a 390, con 19 ALTA en cada
ancho y 38 en total** — la línea base **exacta**.

⚠️ **Y EL CORREDOR DE LOTES LE FALTABA EL `pkill` DE LOS CHROME HUÉRFANOS, que es la trampa que
esta casa ya tiene escrita para el barrido de mutaciones.** El arnés del suite deja su árbol de
Chrome con el servidor escuchando al terminar cada lote y se van acumulando: medido, los cuatro
primeros lotes tardaron unos seis minutos cada uno y el séptimo **más de una hora**, con catorce
Chrome vivos. Matándolos, diez casos vuelven a tardar **83 s** —8,3 s por caso—. `_mut_pr8.py` ya
tenía esa línea; a `_lotes_*.sh` le faltaba. El corredor gana además `LOTE_DESDE` y `LOTE_HASTA`
para retomar una corrida cortada sin rehacer lo ya medido.

**El mapa, en `docs/mapa/pr9-tabla-pdf-sgl.md`; las fichas, en `docs/mapa/tests-fichas-1058.md`;
la guía manual, en `docs/GUIA_PRUEBA_PR9.md` (18 pasos); lo declarado, en `docs/PENDIENTES.md` →
PR9-a a PR9-f.**

**La tanda PR8 (2026-11-24) — los cuadros, el copiado con formato, el PDF Tipo Word, el SGL y la
tabla de cálculos de strain.** CINCO tareas y CUATRO commits. Sello **`v20261124-1851`**, md5
**`358a030a`**, **195.994** líneas. Línea base **`d6f8326`**, el cierre de PR7.
**Sin push: lo corre Maicol.**

⚠️ **EL ÁRBOL SE RESELLÓ AL VERIFICAR, Y FUE POR UN DEFECTO QUE LA SONDA ENCONTRÓ Y LA LECTURA
NO.** El primer sello, `v20261124-1642` con md5 `87cbbdfd` y 195.987 líneas, es el del árbol con el
que corrió el primer barrido de mutaciones; después entró **un arreglo de una línea**: los **ítems
del EN SUMA del estilo «Tipo Word» salían en negrita cursiva**. `fif(8)` deja la letra en
`bolditalic` para las nueve plantillas —en las otras ocho el EN SUMA va así desde siempre— y los
ítems la heredaban del rótulo «EN SUMA:», mientras la orden pide que el narrativo salga con el
**mismo formato que el copiado del informe**, donde los ítems son renglones de una lista llana y el
único negrita con subrayado es el rótulo. Lo destapó mirar las **llamadas de dibujo** del papel y
no el papel: `"b|Estenosis aortica severa."`. Todo lo que se mide se mide sobre ESTE árbol.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad. Lo
que entra son **dos cálculos descriptivos** que no votan en ninguna cápsula —el promedio por grupo
de segmentos y dos razones—, un reordenamiento de texto, un estilo de PDF y un modo de entrada de
datos. **CERO** `<input>`, `<select>` y `<textarea>` nuevos en el marcado, así que **cero campos
guardados nuevos** y las **457** columnas quietas, medido en los dos árboles: **812** `input[id]`,
**297** `select[id]`, **29** `textarea[id]` y **381** claves de `LAB_XLS_MAP`, los cuatro
**idénticos**.

**EL CUADRO QUE QUEDABA GRIS: LA CAUSA, Y NO ERA UN DESCUIDO DE LIMPIEZA.** La versión de PR6
colgaba `pointermove` y `pointerup` **del asa** y le daba a esa asa la **captura del puntero**, y
movía el nodo en vivo con `insertBefore`. Insertar un nodo que ya tiene padre es, en el estándar
del DOM, **quitarlo y volver a insertarlo**, y la captura se suelta cuando el nodo que la tiene
sale del documento: el asa es descendiente de la caja que se movía, así que **el primer
`insertBefore` del gesto le soltaba la captura**, el `pointerup` no llegaba, `_cuadArrUp` no
corría nunca, la clase `cuad-arr` —opacidad 0,45— quedaba puesta y el orden no se commiteaba ni se
repintaba. **No lo veían las pruebas** porque despachan los eventos **directamente sobre el asa**,
donde el `pointerup` llega con captura o sin ella. Se cierra por **tres lados**: `move` y `up` en
el **documento**, la captura sobre la **grilla** —el único nodo de ese árbol que no se mueve— y
**ningún nodo se mueve durante el gesto**: lo que se mueve es una clase de marcador y el orden se
escribe una sola vez, al soltar.

**EL ARRASTRE, MEDIDO.** Se agarra desde cualquier parte del cuadro, con **umbral de 6 px** o una
**espera de 220 ms**; la cruz queda afuera. Al soltar sobre otro cuadro los dos se
**intercambian** —con dos vecinos el resultado es el mismo que insertar uno después del otro, y por
eso las pruebas del arrastre de PR6 y de CUADROS siguen midiendo lo mismo—. Medido en diagonal:
**dx 701 · dy 388**, destino marcado con su contorno, intercambio de las posiciones 0 y 4, el
cuadro movido con **opacidad 1** y **cero** clases sucias, y el intercambio inverso devolviendo el
orden de fábrica. **El ancho pertenece a la POSICIÓN y no al cuadro**: con once cuadros los spans
quedan `22222222233` antes y después. → **PR8-b**

⚠️ **EL ASA ⠿ QUEDA, y es una decisión medida**: es la única superficie con `touch-action:none`, o
sea la única desde la que el dedo puede arrastrar hacia **arriba y hacia abajo** —`.cuad-box` lleva
`pan-y` para que el dedo pueda seguir desplazando la tarjeta, que en celular es casi toda cuadros—.
Hacerla desaparecer habría dejado el arrastre vertical del dedo sin ninguna puerta. → **PR8-c**

**EL RESUMEN DE VÁLVULAS, AHORA UN BOTÓN DE ICONO.** Mismo estilo discreto que los dos de copiar,
**44 × 44**, con el texto de la casilla vieja convertido en su `title` y su `aria-label`, y
`aria-pressed` diciendo su estado. **Sigue sin `id`**: se alcanza por `data-cuad-rv`, el mismo
atributo que tenía el `<label>`. Al tocarlo las **tres cajas** aparecen **en el momento** en la
vista previa, debajo de un título a todo el ancho que **fuerza el corte de fila** —sin él, las
cajas se meterían en el hueco de la última fila de los doce y el papel no coincidiría con la
pantalla—. **No llevan `data-cuad-id`**, y eso es lo que las deja fuera del arrastre, de la cruz,
del orden y de los quitados **por construcción**. «Restablecer» lo apaga y se las lleva.
⚠️ **Con el estilo «Tipo Word» la vista previa las muestra y el papel no**, por la orden expresa de
PR6-4, y el dato no se pierde: el cuerpo de ese estilo **es** el texto de los datos, que ya publica
la cuantificación de las tres válvulas desde el **mismo** `cuadResumenValvDefs()`. → **PR8-j**

**EL COPIADO: LOS DOS FORMATOS EN EL MISMO COPIADO.** El portapapeles del sistema guarda un solo
contenido con varias representaciones, así que escribir primero el HTML y después el texto plano
**deja sólo el segundo**. Tres vías, en orden: `ClipboardItem` con las dos representaciones; un
nodo editable fuera de pantalla con `execCommand`, que anda con `file://`; y el `<textarea>` de
siempre, que copia **sólo** texto llano y es la red que la orden pide. Medido: una sola escritura
al portapapeles, con los tipos `text/html+text/plain`, en los dos botones; y apagando las dos
primeras vías el copiado **sigue copiando** y devuelve que copió.

**EL TEXTO DE LOS DATOS.** Mayúscula inicial en **cada** renglón —puesta al armar la salida y no en
la tabla de orden, para no dejar dos juegos de nombres de los mismos campos—; **los renglones que
son un mensaje se omiten** (`CW_MENSAJES`, con su control: un valor no es un mensaje); la **PAP
media** lleva su unidad, que pone este texto y no el cuadro —es el único valor del papel que sale
sin ella, y ponérsela al cuadro cambiaría el PDF (**PR8-e**)—; la **línea mitral** es
`THP - TDE - TRIV - área` con el corte por largo; y el **ventrículo izquierdo** va en **tres
grupos** separados por una línea en blanco, con el separador saliendo **sólo** entre dos renglones
con datos.
⚠️ **LA FRASE QUE ESTABA REPETIDA** era «AVm por THP» contra «área … (THP)»: los dos renglones
publicaban **el mismo número** del mismo estudio con dos etiquetas distintas, y uno de los dos no
decía de dónde salía. Queda **uno**, el que dice el método, y viaja en la misma línea del THP.
⚠️ **Y EL CORTE NO LLEGA A DISPARAR CON DATOS REALES**: la línea mide **61** caracteres contra un
corte de 70. Es una guarda, y la mutación 21 la prueba. → **PR8-d**

**EL PDF «TIPO WORD», REHECHO.** Perfil **monocromo y sin cajas** —lo que lo deja así no es una
lista de excepciones repartida por el emisor: es `_TBL_ESTILOS.tipoword`, el único lugar donde esas
decisiones viven—, encabezado propio con la **ficha del paciente en pocos renglones y sin
recuadros** desde `pRows`, el **logo sólo si está cargado**, los **datos numéricos idénticos al
texto copiado renglón por renglón** y el narrativo todo junto con INFORME y EN SUMA en negrita y
subrayados. Medido: **12 rectángulos** y los doce son subrayados de 15 a 16 mm por 0,35 de alto,
**cero** recuadros contra los 94 del clásico, y **cero** imágenes sin logo.
⚠️ **LA VIÑETA SE DIBUJA Y NO SE ESCRIBE, y lo encontró la sonda**: el saneador de este archivo
conserva sólo `\x20` a `\xFF`, así que el carácter U+2022 **desaparecía** y los ítems salían sin
nada adelante. Escribir el byte 0x95 —la viñeta de WinAnsi— lo atravesaría, pero eso apuesta a la
codificación del tipo de letra, y **un glifo equivocado en un informe firmado es peor que un punto
dibujado**. Se dibuja un círculo lleno de 0,5 mm.
⚠️ **Y EL SUBRAYADO DEL CUERPO VA SÓLO EN DOPPLER**, igual que en el copiado: hasta PR7 lo llevaban
los nueve títulos, así que el papel y el portapapeles se contradecían. Medido sobre las llamadas de
dibujo: `DOPPLER@11,116.2` con su raya en `(11, 117.1)`, `INFORME@9,195.1` con la suya en
`(9, 196)`, `EN SUMA:@9,210.1` con la suya en `(9, 211)` y **«Aorta»@11,35.6 sin ninguna**.
⚠️ **Y LOS ÍTEMS DEL EN SUMA VAN EN LETRA NORMAL**, que es el arreglo por el que la tanda se
reselló: los ocho estilos que no son éste **no se tocaron** y su EN SUMA sigue saliendo como
siempre.

⚠️ **EL CONTROL MÁS FUERTE DE LA TANDA: LOS OTROS SEIS ESTILOS DE PDF NO MUEVEN UN SOLO TEXTO
DIBUJADO.** Medido con el mismo estudio en los dos árboles capturando cada `doc.text`: clásico
**368** textos y **4.259** caracteres con el **mismo hash**, moderno 370/4.281, minimalista
863/10.578, académico 933/10.758, compacto 344/4.303 y elegante 370/4.281 — los seis **idénticos**,
con los mismos rectángulos, círculos e imágenes. El único que cambia es `tipoword`: 240 → 184
textos, 56 → 12 rectángulos, 4 → 8 círculos.
⚠️ **NO SE COMPARA POR BYTES**: el PDF trae su fecha de creación, así que dos corridas del **mismo**
árbol dan bytes distintos —medido: 34.948 y 34.950—. Lo determinista es la lista de textos.

**EL SGL: EL VIOLETA PASA A SER EL ARRANQUE.** Los diecisiete arrancan en el **tramo 1**, violeta y
sin números, y «Sin dato» deja de ser el arranque para pasar a ser un estado al que se llega
**ciclando**, al final de los ocho tramos. El ciclo medido: `2,3,4,5,6,7,8,0,1,2`.
⚠️ **ESTO NO ESCRIBE `strainEstado`**: el objeto sigue vacío hasta el primer toque, y es lo que
mantiene en pie la compuerta del papel —medido: con los diecisiete recién dibujados
`strainHayDatos()` da **false**—. Un segmento sin tocar se **dibuja** violeta y no cuenta como
dato; uno que el médico dejó en violeta a propósito tiene su clave escrita y sí cuenta.
El **guion** sale sólo con el botón de números encendido y sólo donde no hay número, y para eso hay
**dos funciones y no una**: la del papel **no** pone guion —en un informe firmado un guion dentro
de un segmento no le dice nada a quien lo lee, y además haría que el papel dependiera de un
interruptor de pantalla—. Un valor **sin signo se toma negativo** y con un `+` explícito se
conserva positivo y se muestra con su signo. **Borrar el número devuelve el segmento al violeta** y
no a gris: lo que el médico hace al borrar es deshacer lo que escribió. **Con el botón apagado, un
segmento que tiene número no cambia de color y avisa**: ciclarlo borraría el número, o sea una
pérdida de dato en silencio por un toque. Y la casilla **esconde la etiqueta vieja** del segmento
mientras está abierta.
⚠️ **LA MIGRACIÓN MANDA EL 0 VIEJO AL TRAMO 1 Y ESO TIENE UN COSTO DECLARADO**: esos segmentos
pasan a tener su clave escrita con un tramo mayor que cero, así que la compuerta del papel los
cuenta como evaluados y el bull's eye de un estudio viejo **entra al PDF** donde antes no entraba.
El alcance práctico es chico —el 0 sólo se alcanzaba ciclando la rueda entera— pero existe.
→ **PR8-g**

**LA TABLA «CÁLCULOS DE STRAIN».** Caja chica entre el bull's eye y los patrones, **de consulta**:
no entra al informe, al EN SUMA, al PDF, al PPT, al Excel ni a los textos copiados, y **no lleva
una sola casilla de inclusión** —medido: cero `input` adentro y cero apariciones de sus cuatro
rótulos en el texto, en el informe, en el HTML y en el PDF—. Cuatro columnas por tres filas, doce
celdas.
⚠️ **LOS SEGMENTOS Y LOS TERRITORIOS SALEN DE LOS DUEÑOS DE CONTRACTILIDAD** y no de una lista
escrita ahí: `LV3D_SEG_ID` es la numeración AHA 1..17, `LV3D_SEG_NOMBRE` son los nombres que el
médico lee y `CONTR_TERRITORIO` el reparto por arteria. Medido: DA `[1,2,7,8,13,14,17]`, CD
`[3,4,9,10,15]`, CX `[5,6,11,12,16]` — los 17, sin repetir ninguno.
El **nivel apical** son los cuatro apicales y **no incluye el casquete**, que es criterio de la
aplicación y lo dice su globo. Cada celda exige **todos** sus segmentos con número, y el motivo se
ve en el botón apagado **y** en un renglón dentro de la celda con los nombres del bull's eye. Los
promedios van con su signo, **un** decimal y coma; las razones con valores absolutos y **dos**
decimales. Medido con los diecisiete cargados: g17 **−12**, g16 **−12,5**, basal **−15**, medio
**−14**, apical **−6,5**; apical sparing **0,2241**; FEVI/SGL **3,4118**. Si cambia un número que
una celda usó **su** resultado se borra y los otros no.
**«Usar como SGL global»** escribe el campo por su camino normal —se le despacha un evento de
entrada, así que corren el espejo y `calcSGL`—, **sin duplicar el signo** y con **punto** decimal
porque el campo es `type=number`, y **pregunta** antes de reemplazar un valor cargado.
⚠️ **LA ALTURA LA FIJAN LOS BOTONES Y NO EL TEXTO**: el piso táctil global le pone 44 px a todo
botón, así que una celda no puede medir menos que una fila de botones. Medido: **265 px** de alto
con los diecisiete cargados y **660** de ancho, contra los **488 px** de la tarjeta del bull's eye.
→ **PR8-h**
⚠️ **Y LOS DIEZ GLOBOS LLEVAN `vinfo-btn-44`**: un `vinfo-btn` pelado mide 15×11 px en escritorio y
`check_mobile.js` lo cuenta como toque chico de severidad **ALTA** — diez globos nuevos habrían
movido la línea base del celular en diez.

**EL ARCHIVO `docs/PAUSA_MEDIR-2.md`, BORRADO.** No estaba versionado (`git ls-files` no lo
conocía), así que se borró **del disco** y no hubo `git rm`. Lo referenciaban **dos** textos, los
dos históricos y en pasado —`CLAUDE.md` en el párrafo de PR5 y `PENDIENTES.md` en **PR5-h**—:
ninguno lo lee, lo nombran, y las dos menciones **se conservan** porque son el registro de lo que
esas dos tandas midieron. → **PR8-i**

⚠️ **SIETE TRAMPAS QUE ESTA TANDA PAGÓ.** (1) **La zona muerta de un `const`**: `CW_SECS` consumía
`CW_BLANCO` dentro de su literal con la declaración más abajo, y el bloque de script **entero**
abortaba ahí —las funciones declaradas seguían existiendo por el izado, pero todos los `const` de
abajo quedaban en zona muerta y ningún `window.X = X` volvía a correr—; la sonda lo cazó con
**catorce** errores de página que parecían de otros módulos. Es la misma trampa que PR7 pagó con la
paleta del strain. (2) **El saneador borra la viñeta**, arriba. (3) **La ventana del arnés mide
756×469**, así que a ese ancho la tarjeta pone **un cuadro por fila** y el quinto cae debajo del
pliegue, donde `elementFromPoint` devuelve `null`. (4) **El denominador del puntero se mide ANTES
de soltar**: después, el cuadro que está en ese lugar ya es el intercambiado. (5) **DOS barridos de
mutación corriendo a la vez sobre el mismo archivo**: el primero se lanzó con `nohup` dentro de una
llamada que terminó, pareció muerto a un `pgrep` mal leído y seguía vivo. Se mataron los dos, se
repuso el árbol sellado y se corrió **uno**. Y el arnés gana el `pkill` de los Chrome huérfanos
**después de cada corrida**, que es lo que convierte cuatro minutos por mutación en treinta
segundos. (6) **El acento grave dentro de mis propios comentarios** en el cuerpo de un caso, por
**trigésima sexta** tanda seguida: lo cazó `node --check` con un «missing ) after argument list»
que apunta al final del archivo y no al comentario. (7) **`cuadReset` mueve el modelo del orden y
NO redibuja**, así que una medición hecha justo después lee el orden que dejó el bloque anterior:
quien redibuja es `cuadPintar`, y «Restablecer» los llama a los dos.

**COBERTURA: SIETE casos nuevos, TC-1051 a TC-1057**, uno por pieza de la orden —el botón de icono
del resumen con su vista previa, el arrastre en diagonal con su intercambio y su reintercambio, el
copiado con formato con su red de texto plano, el texto de los datos con sus seis reglas, el PDF
«Tipo Word» de punta a punta, el SGL con su arranque violeta y su ciclo, y la tabla de cálculos—.
**Los siete caen `0/7` contra `d6f8326`** con el mismo archivo de casos y sólo el `index.html`
distinto, **por 69 condiciones y CERO excepciones** —todo acceso va por un ayudante con guarda y
devuelve una forma vacía, que es lo que TC-827 dejó escrito—.

**DIECISIETE casos adaptados, ninguno aflojado y NINGUNO borrado**, cada uno con su motivo escrito
donde vive la condición:
· **TC-1038** —el interruptor del resumen pasa de casilla a botón: lo que exige no cambia (que
  exista, que venga apagado, que no lleve `id` y que se toque en 44 px), cambia **dónde** se lee el
  estado, y su **(E1) queda INVERTIDA** porque «Restablecer» ahora lo apaga—; **TC-1037**, que
  quedó **más fuerte** —los dos botones de copiar se eligen por **lo que hacen** y no por su clase
  de estilo, y una condición **nueva** fija que son **TRES** los botones de icono del mismo estilo
  discreto, que es la letra de la orden—; **TC-1039** con **(B4e) INVERTIDA y partida en dos** —el
  subrayado queda para DOPPLER y los títulos de sección van en negrita sola— y sus dos renglones de
  medición cambiados, porque «onda E» pasó a «Onda E» y el TDE dejó de arrancar un renglón;
  **TC-1035** con **(C2) invertida en su primera mitad** —«Vena contracta» con mayúscula, y la
  forma vieja en minúscula ya no está—.
· **TC-1043, TC-1044, TC-1045, TC-1046 y TC-1047**, los cinco de PR7 del SGL, con **DOCE
  condiciones INVERTIDAS** entre todos: el arranque violeta en vez de gris, el guion que depende
  del interruptor, el ciclo que empieza en el tramo 1, el positivo que se publica con su `+`,
  borrar que devuelve al violeta, el 0 viejo que migra al tramo 1, «Limpiar» que deja violeta y, la
  más cara de todas, **el toque sobre un segmento con número que ya no borra nada y avisa** —con
  una condición **nueva**, (C5), que mide el aviso—.
· **TC-939, TC-942 y TC-1041**, los tres del arrastre, **por una corrección de medición y no de
  condición**: ver abajo.
· **TC-502** (76 → **81** tarjetas sin botón de Referencias, con las cinco claves nuevas nombradas
  una por una) y **TC-535** (70 → **80** globos con el piso táctil de 44 px), los dos conteos de
  inventario; **TC-471** y **TC-500** (`VINFO` 150 → **155**); y **TC-1036**, cuyo extractor leía
  el nombre de una fila en minúscula.

⚠️ **LOS TRES CASOS DEL ARRASTRE CAYERON POR SEIS PÍXELES, Y LA CAUSA ES EL RENGLÓN DE AYUDA.** La
TAREA 1.3 manda que ese renglón describa el gesto nuevo —mantener apretado y arrastrar sobre otro
cuadro—, y pasó de dos líneas a **TRES**: eso corrió la grilla **17 px** hacia abajo y el borde de
abajo del segundo cuadro pasó de **y=459 a y=475** en la ventana de **756×469** del arnés, o sea
**seis píxeles fuera de la ventana**, donde `elementFromPoint` devuelve `null`. Los tres casos
sueltan en la **esquina de abajo** del cuadro de destino; hoy sueltan en su **borde de arriba**, que
sigue siendo diagonal y sigue soltando sobre otro cuadro. **Es la misma trampa que PR6 ya pagó**
cuando el interruptor vivía arriba de la grilla, y la encontró el **denominador** que esos casos
traen puesto: «NADA BAJO EL PUNTERO» y no «no se movió».

⚠️ **Y TC-502 ERA SENSIBLE AL LOTE, no un conteo desactualizado.** Corrido aislado contaba **76**
globos sin botón de Referencias y en su lote **81**: la diferencia son los diez ⓘ de la tabla de
cálculos, que los crea `scRender` al mostrar la pestaña de strain o al escribir un segmento, así
que el censo dependía de si **otro caso** había abierto esa pestaña antes. Hoy el caso **pinta la
tabla él mismo** —es idempotente— y las cinco claves nuevas entran al censo **siempre**.

**Y DIECISÉIS DE LOS DIECISIETE ADAPTADOS CAEN TAMBIÉN CONTRA `d6f8326`** con el archivo de casos
final, que es lo que confirma que siguen discriminando. El único que pasa en los dos árboles es
**TC-1036**, y se declara: lo que cambió en él es su **extractor** —lee el nombre de una fila sin
depender de la mayúscula— y no una afirmación, así que no quedó más débil; simplemente no es lo que
discrimina.

**46/46 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`0dc4d160`) y las **46 anclas verificadas ANTES** de correr. Al
menos **dos por grupo** —válvulas y «Restablecer», arrastre, copiado, PDF Tipo Word, entrada del
SGL y tabla de cálculos—, y **cuatro no revierten nada: la aplican DE MÁS**, porque las
condiciones que las matan son **controles negativos**.
⚠️ **EL BARRIDO SOBRE EL ÁRBOL FINAL DEJÓ UNA SOBREVIVIENTE Y ERA UN HUECO REAL DE COBERTURA, el
más fino de la tanda**: la mutación 07 vuelve el mecanismo al de PR6 —al soltar **INSERTA** el
cuadro después del de destino en vez de **intercambiarlos**— y TC-1052 pasaba en verde. La razón
está en el código y este archivo ya la declaraba: **con dos cuadros VECINOS los dos mecanismos dan
exactamente el mismo orden**, y las cinco escenas del caso arrastran al cuadro **siguiente** por la
trampa del pliegue de la ventana del arnés. La única forma de distinguirlos es arrastrar sobre un
cuadro que **no** sea el vecino: intercambiar 1 con 3 da `a d c b` e insertar da `a c d b`. Se
cerró con **dos condiciones nuevas** —(G0) y (G1)—, desplazando la tarjeta para que los dos
cuadros entren en la ventana, y la mutación **muere**.
⚠️ **Y ESAS DOS CONDICIONES PAGARON TRES TRAMPAS DE ESTA CASA EN UNA SOLA TARDE**: lo que está en
`display:none` **no tiene geometría** —los bloques anteriores del caso cierran la tarjeta, así que
todos los rect daban 0 y `elementFromPoint` devolvía lo que hay detrás del overlay—; el encabezado
de la tarjeta es **fijo en el tope del overlay**, así que soltar a 8 px del borde no cae sobre
ningún cuadro; y **`cuadReset` mueve el modelo del orden y NO redibuja** —el que redibuja es
`cuadPintar`, y «Restablecer» los llama a los dos—, así que el DOM seguía mostrando el orden que
dejaron los bloques de arriba y el segundo cuadro **en pantalla** no era el segundo del modelo. La
condición (G0) exige ahora que el orden del DOM sea el del modelo, que es el denominador que
faltaba.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo** por zona: los **678** casos cuyo cuerpo toca los cuadros, el copiado, el PDF, el informe,
el EN SUMA, el SGL, la contractilidad, el guardado de estudios o Configuración, seleccionados por
el **patrón de su propio cuerpo** y no a ojo (`scripts/_lotes_pr8.sh`). Los demás **no se
ejecutaron**, y se declara.
**672/678 en DIECISÉIS lotes**, con los **678 ejecutados**, **ningún lote cortado por tiempo** y el
md5 de `index.html` **idéntico** al abrir y al cerrar (`0dc4d160`).
Los **SEIS** rojos son los que la orden declara como línea base conocida, y los seis quedan
caracterizados midiendo: **TC-376** y **TC-406**, los dos de siempre; **TC-551**, el intermitente
que **COR-f** declara —mide el chorro de la orejuela sin pausar la animación—, que dio **3 de 4**
corrido aislado; y **TC-1000**, **TC-1039** y **TC-1050**, los tres de sensibilidad de lote, que
pasan **1/1 cada uno corrido aislado**. **Ningún rojo nuevo, y ninguno de esta tanda.**
⚠️ **ES LA SEGUNDA PASADA DE LOTES, Y LA PRIMERA NO SE INFORMA PORQUE DESTAPÓ UN DEFECTO MÍO Y EL
ÁRBOL CAMBIÓ DESPUÉS.** Aquella dio **671/678** con **siete** rojos, y el séptimo era **TC-500**:
los diez globos ⓘ de la tabla de cálculos llevaban un atributo `title`, y la condición **(A3)** de
ese caso maduro exige que **ningún** globo de la app lo lleve. Se arregló en el **producto** —el
`title` sale y queda el `aria-label`— y el árbol se volvió a sellar. Esta casa no informa un número
de una pasada hecha sobre otro árbol.

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 60 hallazgos a 360 px y 68 a 390, con 19 ALTA en cada ancho y 38 en total** — la línea
base **exacta**, medida con la máquina sola. Y es por construcción: los diez globos ⓘ de la tabla
nacen con la clase **`vinfo-btn-44`** —un `vinfo-btn` pelado mide 15 × 11 px en escritorio y el
barrido lo cuenta como toque chico de severidad ALTA—, y los otros veinte botones de la tabla, el
del resumen de válvulas y los dos de copiar miden **44 × 44**.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima quinta tanda
seguida: la orden no la pedía y el presupuesto se fue en las cinco tareas y su verificación. Lo que
hay que mudar hoy es todo lo anterior a **PR7**.

Lo declarado, en **PR8-a** a **PR8-k**; el mapa, en `docs/mapa/pr8-cuadros-copiado-strain.md`; las
fichas, en `docs/mapa/tests-fichas-1051.md`; la guía manual, en `docs/GUIA_PRUEBA_PR8.md` (**25**
pasos); las sondas, en `scripts/_probe_pr8.mjs` (las cuatro tareas) y `scripts/_probe_pr8ab.mjs`
(el A/B de los siete estilos), cada una con su cuerpo aparte; el barrido, en `scripts/_mut_pr8.py`;
el corredor de lotes, en `scripts/_lotes_pr8.sh`.

**La tanda PR7 (2026-11-23/24) — la paleta propia del strain, el ingreso de datos numéricos y el
PDF de los dos bull's eye.** CUATRO tareas y DOS commits de código. Sello **`v20261123-2232`**,
md5 **`d6e31de8`**, **195.032** líneas. Línea base **`f6d51f8`**, el cierre de PR6.
**Sin push: lo corre Maicol.**

**LA PALETA ES PROPIA DE ESTA APLICACIÓN Y NO SE PRESENTA COMO LA DE NINGUNA MARCA.** Decisión de
Maicol del 23/11: de violeta a azul, **ocho tramos de cinco puntos entre −20 y +20**, más un noveno
estado que **no es un tramo**: SIN DATO, gris `#D4D4D0` con un guion. Un valor en un **borde** cae
en el tramo de **su derecha** —el −15 es del tramo 2— y lo hace el piso de la división, no un `if`
por caso; los **extremos** los pone un **acote y no un rechazo**: un −30 y un +25 se pintan con el
color del extremo y el número se publica tal cual. **No se bloquea el ingreso.** El número va en
**blanco** sobre los tramos 1, 2, 7 y 8 y en **gris muy oscuro** sobre 3 a 6.

**UN SOLO DUEÑO DEL COLOR Y UN SOLO DUEÑO DEL TRAMO**, leídos por **cinco** superficies: el bull's
eye de la pantalla, el del **papel**, el del **PPT**, los **patrones de ejemplo** y las **dos
leyendas**. ⚠️ **Y LA PALETA VIVE EN EL BLOQUE DE CONSTANTES DE SGL Y NO JUNTO AL DIBUJO, por la
zona muerta**: los patrones de ejemplo consumen los colores **en su propia definición**, en un
bloque de `<script>` **anterior**, y un `const` de nivel de script no está disponible desde ahí
—**ni con `typeof`, que sobre la zona muerta también lanza**—. Con la paleta abajo, el bloque de
los patrones abortaba entero.

**EL INGRESO NUMÉRICO.** Interruptor en memoria, apagado por omisión, con su globo descriptivo.
**Apagado**, un toque cicla los **nueve** estados —sin dato, los ocho tramos y de vuelta a sin
dato— y **borra el número**: el color y el número no pueden contradecirse porque salen de la
**misma escritura**, `strainSet`. **Encendido**, un toque abre una casilla que acepta **coma o
punto**, el **menos común y el tipográfico** y un decimal; **sin signo el valor se toma NEGATIVO**
—igual que el campo SGL global— y **con un `+` explícito se respeta el positivo**, que es lo que
permite cargar un segmento discinético. Enter o salir confirma, **Escape cancela**.
⚠️ **NO SE PUDO REUSAR `sglNeg`, Y ESA ES LA DIFERENCIA**: esa función hace **−|x| siempre**, así
que un `+18` se vuelve −18 y por ese camino no habría forma de cargar un valor positivo.
⚠️ **Y LA CASILLA NO LLEVA UN SOLO `id`**: el censo del estudio y el Excel recorren `input[id]`,
así que una casilla con id entraría a las **457** columnas por existir y «Nuevo estudio» le
escribiría un valor guardado. Se alcanza por `data-strain-caja` y **se destruye al cerrar**.

**EL GUARDADO, CON TRES CLAVES Y CERO CONTROLES NUEVOS.** `strain_sgl` (los índices),
`strain_sgl_num` (los números) y `strain_sgl_ver` (la marca de versión del modelo), las tres como
claves de `campos`, que es donde ya vivía el estado. **Medido en los DOS árboles con la misma
sonda**: **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]` y **381** claves de
`LAB_XLS_MAP`, los cuatro **idénticos**, con el detector de que son dos árboles diciendo NO en el
base y SÍ en el vivo.
⚠️ **LO QUE DECIDE SI HAY QUE MIGRAR ES LA MARCA DE VERSIÓN, y no la presencia de los números**: un
estudio **nuevo** en el que nadie escribió ninguno guarda igual su marca, así que mirar los números
confundiría ese caso con un estudio viejo y lo migraría **dos veces**.
⚠️ **EL 0 VIEJO VA A SIN DATO Y NO A «Normal», y es la decisión de fondo.** En el modelo de cinco
estados el 0 era a la vez «Normal» en rojo, el valor **por omisión** del segmento que nadie tocó y
el que dejaba «Limpiar»: **indistinguible**. Mandarlo a sin dato es el único lado que no afirma una
evaluación que nadie hizo, y **a ninguno de esos segmentos se le escribe un número**. La
correspondencia es `1→2, 2→3, 3→5 y 4→7`. **Y el número se repone SÓLO donde el tramo guardado
coincide con el que ese número deriva**: un par que no cierra deja el **color**, que es lo que el
médico vio. **El respaldo de la reimpresión lleva las tres claves.**

**LOS PATRONES DE EJEMPLO, RECOLOREADOS SIN TOCAR SU FORMA NI SUS NOMBRES.** `N→1, H1→2, H2→3,
H3→4, AC→5, D1→6, D2→7` y `GR→gris`; **`H3` recupera un tramo propio** —la unificación anterior lo
había colapsado con `H2`— y el **tramo 8 no lo usa ningún patrón**, que es correcto: es el extremo
de la rampa. Los quince patrones siguen siendo quince, con 17 segmentos cada uno.
⚠️ **Y `C.N1` NO EXISTE en ese objeto**: era el respaldo de color de los dos rellenos
(`colors[segIdx] || C.N1`), así que con un patrón corto el relleno salía `undefined`. Hoy es
`C.GR`. **Defecto preexistente** que no se disparaba porque los quince declaran sus 17 colores.

**EL PDF: LA TABLA ARRIBA A LA DERECHA Y EL TEXTO DEBAJO DE ELLA.** Hasta hoy los dos textos se
unían con un punto medio y se estampaban juntos **al pie** del tile: con las dos dianas en la misma
franja, un hallazgo de motilidad y una nota de strain quedaban en el **mismo renglón** y nada decía
cuál era cuál. Hoy cada parte viaja con **su propia lista de renglones** y cada bloque va en la
**columna derecha de SU dibujo**, con su título —«Motilidad» y «Strain (SGL)»— debajo de su tabla.
**Una oración de motilidad por renglón**, de `contrGetLineasInforme()` —la **misma** función de la
que sale el texto del informe—, y el **SGL global en su propio renglón** con las notas del médico
**una por línea, tal cual**. **Es texto real**, `doc.text` sobre `splitTextToSize`.
⚠️ **«ARTERIAS POSIBLEMENTE INVOLUCRADAS» NO LLEGA AL PAPEL, y no hace falta filtrarlo**: ese
bloque lo arma otra función, sólo para la pantalla, y **no está** en esa lista. Medido: cero en las
tres formas, y **sigue** en la pantalla.
⚠️ **EL ANCHO DE LA COLUMNA DERECHA ES EL MISMO PARA LAS DOS PARTES**, con texto o sin él, así que
los dibujos no se mueven: medido, con los dos juntos salen los dos en **52 × 52 mm** y arrancan a
la misma altura.
⚠️ **Y LAS DOS DISPOSICIONES QUE LA ORDEN DESCRIBE NO PUEDEN SER CIERTAS A LA VEZ** —el texto «en
el hueco entre el dibujo y la tabla» cuando va solo y «debajo de la tabla» cuando van los dos, y a
la vez «el mismo lugar solo o acompañado»—. **Se cumplió el invariante**: la columna derecha lleva
la tabla arriba y el texto abajo en los **dos** casos; lo que cambia es el **ancho** de esa columna
—hasta 62 mm con una sola parte contra 40 con dos—. Declarado en **PR7-b**.

**EL PPT SE TOCÓ PORQUE CONSUMÍA LA PALETA**, y quedó con una **barra** en vez de nueve filas:
nueve filas de 0,17″ medían **1,53″** y le comían al dibujo y al texto más de media pulgada de las
dos y media que la diapositiva tiene entre el título y el pie; la barra mide **0,42″** y rotula los
mismos ocho rangos. El resto del PPT no se tocó. **PR7-g.**

**COBERTURA: NUEVE casos nuevos, TC-1042 a TC-1050**, y los nueve caen **0/9 contra `f6d51f8`** con
el mismo archivo de casos y sólo el `index.html` distinto, **por sus condiciones y CERO
excepciones** —dos de ellos lo pagaron en su primera versión y se cerraron con una guarda y con una
**forma vacía que trae todas las claves**—. **SEIS casos adaptados**, los seis consecuencia
autorizada y **ninguno aflojado**: **TC-201** y **TC-GR-15** quedaron **más fuertes**, y los cuatro
conteos de globos —**TC-471**, **TC-500**, **TC-502** y **TC-535**— se movieron con su antes y su
después escrito donde vive cada condición.
**36/36 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después y las **36 anclas verificadas ANTES** de correr. Al menos **dos
por grupo**, y **cinco no revierten nada: la aplican DE MÁS**, porque las condiciones que las matan
son **controles negativos**.
⚠️ **EL PRIMER BARRIDO DEJÓ TRES SOBREVIVIENTES Y DIJERON COSAS DISTINTAS.** **Una estaba mal
escrita**: agregaba un atributo que nadie lee, o sea **equivalente**; hoy ataca el **valor por
omisión del estado**, que es lo único que decide con qué color nace un segmento que nadie tocó. Y
**dos eran huecos REALES de cobertura**, cerrados con condiciones nuevas y sin aflojar una
mutación: que las tres claves entren al estudio que **`guardarInforme` guarda de verdad** —el caso
armaba el guardado con `strainSnapshot` y no pasaba por el recolector— y que **el bull's eye del
papel estampe los números**, que se mide comparando los **bytes del PNG** con y sin número, con su
denominador de determinismo.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo** de SGL, contractilidad, PDF, informe, guardado de estudios y Configuración: los **665**
casos cuyo cuerpo toca alguna de esas seis zonas, seleccionados por el **patrón de su propio
cuerpo** y no a ojo (`scripts/_lotes_pr7.sh`). Los demás **no se ejecutaron**, y se declara.
**659/665 en QUINCE lotes**, con los **665 ejecutados**, **ningún lote cortado por tiempo** y el md5
de `index.html` **idéntico** antes y después (`d6e31de8`).
Los **SEIS** rojos son **TC-376** y **TC-406**, los dos de siempre; **TC-551**, el intermitente que
**COR-f** declara —mide el chorro de la orejuela sin pausar la animación— y que pasa **1/1 corrido
aislado**; y **TC-1000**, **TC-1039** y **TC-1050**, los tres de **sensibilidad de lote**, que pasan
**3/3 corridos aislados**. Los dos primeros de esos tres son **preexistentes** —TC-1000 es de P9 y
TC-1039 de PR6— y **TC-1050 es de esta tanda y se declara** (**PR7-i**). **Ningún rojo nuevo que no
quede caracterizado.**
⚠️ **LA PASADA DIO 655/665 Y CINCO DE LOS DIEZ ROJOS ERAN MÍOS, los cinco consecuencia autorizada
del globo nuevo y de la paleta**, y quedaron adaptados: **TC-500** (el registro de globos, 149 →
**150**), **TC-471** (el mismo conteo visto desde Válvulas), **TC-502** (las tarjetas sin botón de
Referencias, setenta y cinco → **setenta y seis**, con `sgl-num` en su lista), **TC-535** (los
globos de 44 px, sesenta y nueve → **setenta**) y **TC-201**, que quedó **MÁS FUERTE**. **Los cinco
lotes afectados se rehicieron enteros con el archivo de casos final**, con el md5 del árbol idéntico
al abrir y al cerrar; no se rehizo la pasada completa y se declara con su motivo: **`index.html` no
cambió** y lo único que se movió fue el archivo de casos — el mismo criterio con que la 3A, el
prompt 4, P9, P10 y PR6 no rehicieron la suya.
⚠️ **Y TC-201 ERA EL ÚNICO QUE CAÍA POR EXCEPCIÓN**: su denominador afirmaba que el bull's eye del
informe usa «rojo = normal» leyendo `GE_STRAIN`, que esta tanda retiró. **Hoy exige la propiedad
que de verdad protege y que no depende de qué colores use cada uno**: que la paleta del informe y la
rampa del mapa de territorios **no compartan ningún color**. Dos escalas que comparten un color
pueden terminar en el **mismo PDF** significando cosas distintas.
⚠️ **TC-GR-15 TAMBIÉN SE ADAPTÓ Y QUEDÓ MÁS FUERTE**: escribía un **valor de strain** dentro de
`strainEstado`, o sea un valor en el lugar de un **índice** —en el modelo viejo eso nunca fue un
índice válido, y pasaba porque el restaurador no acotaba—. Hoy siembra por `strainSet` con el número
y el tramo que ese número deriva, y mide que vuelvan **los dos**, más que la clave de los números
entre al estudio. Y **deja la pizarra limpia**: los casos corren en UNA página y TC-201 toma su
propia foto de `strainEstado` al abrir.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta —y
el botón nuevo mide **44 px** de alto y la casilla **44**, medido—.

⚠️ **CINCO TRAMPAS QUE ESTA TANDA PAGÓ.** (1) **La zona muerta de `const`**, arriba. (2)
**`sglSyncGLS` se perdió en el reemplazo del bloque** y `sglOnShow` la llama: la pestaña tiraba su
error y el bull's eye **no se dibujaba** — lo cazó la sonda, no la lectura. (3) **`CONTR_MOTILIDAD`
no está en `window`**: una condición que lo leía por ahí medía sobre una lista **vacía**, que se
lee igual que «no hay nada que comparar». (4) **El navegador normaliza el color del estilo a
`rgb()`**: comparar la leyenda contra el hexadecimal daba falso sobre una leyenda correcta. (5)
**Las secuencias `\uXXXX` quedaron convertidas al carácter real** en el archivo, así que tres
anclas del barrido daban **x0** — que se lee igual que «no hay nada que mutar». Es la misma trampa
que PR5 pagó al revés.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima cuarta tanda
seguida: la orden no la pedía y el presupuesto se fue en las cuatro tareas y su verificación. Lo
que hay que mudar hoy es todo lo anterior a **PR6**.

Lo declarado, en **PR7-a** a **PR7-h**; el mapa, en `docs/mapa/pr7-paleta-strain-numeros.md`; las
fichas, en `docs/mapa/tests-fichas-1042.md`; las sondas, en `scripts/_probe_pr7.mjs` (la pantalla)
y `scripts/_probe_pr7pdf.mjs` (el papel), cada una con su cuerpo aparte; el barrido, en
`scripts/_mut_pr7.py`; el corredor de lotes, en `scripts/_lotes_pr7.sh`; el insertador de los casos
con su guardián, en `scripts/_casos_pr7.py`.

**La tanda PR6 (2026-11-23) — mover los cuadros, el resumen de válvulas, el texto «tipo Word», el
noveno estilo de PDF y los cuatro contenidos de la Evidencia.** CINCO tareas tocadas —la 0 de solo lectura y la 1 PARADA— y SEIS commits. Sello
**`v20261123-2054`**, md5 **`21cbbbf6`**, **194.566** líneas. Línea base **`8618cd9`**, el cierre de
PR5. **Sin push: lo corre Maicol.**

⚠️ **LA TAREA 1 YA ESTABA HECHA, Y SE PARÓ COMO LA ORDEN MANDA.** El arrastre de los cuadros con
eventos de puntero —así funciona con el dedo—, su supervivencia a «Nuevo estudio» y a abrir otro
estudio, «Restablecer», la llegada al PDF y la adaptación de cada cuadro a su fila: **las seis cosas
existían** desde la tanda CUADROS (18/11/2026), y ya las cubrían TC-939, TC-941, TC-942 y TC-943.
**No se escribió una línea de producto** para esa tarea. Lo que se agregó es **TC-1041**, que la
fija entera en un lugar e incluye la mitad que ninguno de los cuatro casos medía: que el orden nuevo
**LLEGA AL PDF**, comparado por el orden en que los títulos aparecen en los bytes del papel. Ese
caso **pasa en los dos árboles a propósito**: es una guarda de regresión. Y queda declarada **una
diferencia de nombre**: la orden llama al botón «Original de fábrica» y el botón dice
**«Restablecer»** — hace lo que la orden describe y su rótulo lo miden dos casos, así que no se
renombró. **PR6-a.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas de severidad. Lo
que entra es un **texto que REUSA los valores que los cuadros ya publican** —sin una segunda
derivación—, una **fila de válvulas recuperada de `f5a4e19^`** con los mismos campos, un estilo de
PDF y cuatro notas de Evidencia; y lo que sale del papel es **una indicación**, sin perder un solo
número medido. **CERO** `<input>`, `<select>` y `<textarea>` nuevos **con `id`** —la única casilla
que esta tanda agrega no lleva `id` a propósito—, así que **cero campos guardados nuevos** y las
**457** columnas quietas, medido en los dos árboles: **805** `input[id]`, **293** `select[id]` y
**18** `textarea[id]`, los tres idénticos.

**LA FILA DE VÁLVULAS SE REUSA, NO SE REESCRIBE.** Son las tres secciones del BLOQUE 5 que la tanda
CUADROS retiró en `f5a4e19`, recuperadas de su padre. **Tres diferencias deliberadas**, cada una con
su motivo en el código: **sin la columna `ref`** —CUADROS retiró del papel TODOS los valores de
referencia por orden expresa y dejó una sola viva en todo el documento—, **sin la sección «Otros»**
—hoy es el cuadro número doce— y **sin la fila «EROA IT»**, cuyo campo `it_eroa` **no existe**
(**CUAD-b**). El interruptor vive en un **pie nuevo** de la tarjeta, viene **APAGADO**, no va a
`localStorage` ni al guardado del estudio, y **sobrevive a «Restablecer» y a «Nuevo estudio»**: vale
para todos los estudios hasta cerrar la app. **PR6-b** y **PR6-c**.

**MEDIDO CON EL PDF GENERADO DE VERDAD, contra `8618cd9` y con la misma siembra:** apagado
**34.238 bytes**, los doce cuadros, **CERO** filas de válvula, 2 hojas; la línea base **34.238
bytes**, los mismos doce títulos, 2 hojas → **IDÉNTICO**; prendido **42.490 bytes**, los mismos doce
**más** las tres secciones, 3 hojas. El censo de controles con id, **idéntico** antes y después.

**EL TEXTO «TIPO WORD»: UNA FUNCIÓN ÚNICA, Y DE ELLA CUELGAN LOS DOS BOTONES Y EL NOVENO ESTILO.**
⚠️ **LOS VALORES SALEN DEL ÍNDICE DE `cuadDefs()`, NO DE UNA SEGUNDA LECTURA DE LOS CAMPOS**, y es
la decisión de fondo: reescribir ahí `vPdf('tapse',' mm')` sería la segunda derivación del mismo
dato, y el día que una fila cambie de unidad o de banda el cuadro del PDF y este texto publicarían
dos números distintos del MISMO estudio. Además vuelve **medible** la completitud:
`cuadTextoFaltan()` compara los dos conjuntos.
**Medido con los TRES casos de oro** —normal, estenosis aórtica con insuficiencia mitral y casi
vacío—: `faltan: []` en los tres, **cada valor del cuadro aparece LITERAL en el texto**, el orden de
las nueve secciones exacto con DOPPLER como título propio, y **CERO** hallazgos de válvula, **CERO**
contenido del cuadro «Otros» y **CERO** datos del paciente, con la geometría ventricular **sí**
presente. El casi vacío saca **una** sección con **una** línea.
**QUINCE CAMPOS EN SIETE GRUPOS entraron por la REGLA DE COMPLETITUD** y no por la lista de la
orden, cada uno en el renglón más afín de su sección, con su tabla en **PR6-e**; y **DOS** que la
orden pide y los cuadros **no publican** —las dos velocidades de la insuficiencia pulmonar, que el
cuadro consume como insumo de la PAPm y la PAPd—, que salen por `vPdf` con su prefijo propio.

**LOS DOS BOTONES, medidos con el portapapeles SIMULADO y por el gesto real:** 44 × 44 cada uno, su
`title` y su `aria-label` idénticos, los DOS copian **exactamente** lo que arma su función, el de
datos **sin un dato del paciente**, y **la copia NO depende de los cuadros quitados** —con tres
quitados el texto copiado es idéntico—. Eso último es **POR CONSTRUCCIÓN**: el índice sale de
`cuadDefs()`, los doce sin filtrar, y **no** de `cuadVisibles()`. Si el portapapeles falla las dos
vías se abre un cuadro propio con el texto **ya seleccionado**; ese camino **no tiene cobertura
automática** y se declara (**PR6-f**), porque en el navegador del arnés la primera vía siempre
resuelve.

**EL NOVENO ESTILO, «Tipo Word».** `PDF_PLANTILLAS` pasa a **nueve** entradas y con eso queda
registrado en los **tres** lugares que lo consumen —el selector de Config, el despachador del
encabezado y las miniaturas—, porque todos salen de esa única lista. ⚠️ **ES EL ÚNICO QUE CAMBIA EL
CUERPO Y NO SÓLO EL ENCABEZADO**, lo que contradice el comentario que encabeza ese catálogo, así que
queda dicho ahí. Usa el encabezado **CLÁSICO** apuntando a la **misma** función —no a una copia— y
el mismo pie y la misma firma.
**Medido leyendo los operadores Tj de sus bytes sin comprimir:** clásico **38.201 bytes** con el
cuadro del gasto y **cero** líneas de texto; «Tipo Word» **20.572 bytes** con el cuadro del gasto en
**cero** y **once** líneas de texto, el informe y el EN SUMA presentes en los dos, y **CERO**
llamadas a `addImage` en los dos: es **texto real y no una imagen**. **NO lleva el resumen de
válvulas**, y la compuerta vive en ESE camino: con el interruptor **prendido** su PDF sale en
**20.572 bytes, idéntico** al de con el interruptor apagado, mientras el clásico pasa de 38.201 a
**45.203**.

**LOS CUATRO CONTENIDOS DE LA EVIDENCIA, con sus SEIS folios comprobados en el pie o el encabezado
IMPRESO de cada hoja** —no deducidos de dos—: **ACC/AHA 2020** (Otto) hoja 19 → **e90** y hoja 21 →
**e92**; **ESC/EACTS 2025** (Praz) hoja 29 → **4663**, hoja 30 → **4664**, hoja 32 → **4666** y hoja
36 → **4670**. Redacción **descriptiva** y **cada fuente en su propia oración**, por la regla fija
del 2026-11-04: medido, **CERO** apariciones de «no coinciden», «difieren», «discrepan», «se
contradicen», «no se encontró», «ninguna guía», «a diferencia de», «mientras la guía» y «sin
resolver» en las nueve notas. Los dos **umbrales del score de calcio** ganan su folio (hoja 32,
folio 4666) y **no se repiten** en las notas nuevas: dos cifras del mismo corte en la misma sección
es cómo una se queda vieja.
⚠️ **DOS PREMISAS DE LA ORDEN NO SE REPRODUJERON.** La **ESC/EACTS 2021** de valvulopatías **no está
en la biblioteca** —buscada por nombre y por año en todo el árbol—: lo que hay es la **2025**, y se
citó ésa. Y de la **ASE/EAE 2009** de estenosis valvular nativa **no se citó nada**, porque su PDF
tiene las dos columnas **entrelazadas** en la extracción de texto y no se pudo leer una oración
completa con su folio sin renderizar hoja por hoja: **esta casa no cita lo que no leyó**. Los cuatro
contenidos quedaron igual sostenidos por las otras dos. **PR6-g.**

**LA FRASE DEL TSVI SALE DE LAS TRES SUPERFICIES**, medido con la escena que de verdad monta la
discordancia —grado consignado «moderada» contra mediciones severas, `disc=true`—: informe **NO**,
EN SUMA **NO**, y PDF generado de verdad **NO**, mientras los tres **siguen describiendo** la
discordancia con sus cinco números (AVA 0,80 cm², AVAi 0,41 cm²/m², Vmax 4,6 m/s, Gmedio 55 mmHg,
DI 0,25) y el grado que les correspondería. **EL AVISO DE PANTALLA NO SE TOCÓ**, por orden expresa.

**COBERTURA: SIETE casos nuevos, TC-1035 a TC-1041.** **SEIS caen 0/6 contra `8618cd9`** con el
mismo archivo de casos y sólo el `index.html` distinto, por **46 condiciones** y **CERO
excepciones** —todo acceso va por un ayudante con guarda y devuelve una forma vacía—. **TC-1041 pasa
en los dos a propósito** y se declara.
**CUATRO casos adaptados**, los cuatro consecuencia autorizada y los cuatro **más fuertes**: **TC-935**
—eran dos apariciones del dibujante de tablas y hoy son tres, con DOS condiciones nuevas: que la
segunda llamada esté detrás del interruptor, y que el interruptor esté apagado como denominador de
los ocho estilos—; **TC-161** —ocho plantillas → **nueve**, más el denominador que le faltaba, ver
abajo—; y **TC-1034 (D1) INVERTIDO**, que es lo que la orden pide: ANTES exigía que la frase del
TSVI **siguiera en pie** y HOY exige que **no esté** en el informe, en el EN SUMA ni en el PDF, con
tres condiciones nuevas —(D2) el EN SUMA, (D3) el PDF generado de verdad y (D4) que la descripción
quede entera—, así que falla por los dos lados. Y **TC-322**, que la pasada de lotes destapó:
ANTES exigía **UNA** entrada en la bibliografía de la sección aórtica —y con una sola el invariante
«lista SOLO lo citado» se cumplía por casualidad—; HOY exige las **DOS** que la sección cita, el
reparto **exacto** de las tres bibliografías de su segunda escena, y una condición **nueva** que
mide de verdad lo que ese caso protege: que **ninguna entrada quede sin un corchete que la
invoque**.

**35/35 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`21cbbbf6`) y las **35 anclas verificadas ANTES** de correr. **Al
menos dos por grupo**, que es lo que la orden pide, y **cuatro no revierten nada: la aplican DE
MÁS**, porque las condiciones que las matan son **controles negativos** y un control negativo que
ninguna mutación puede romper no prueba nada.
⚠️ **HICIERON FALTA CUATRO PASADAS, Y LAS TRES PRIMERAS ENCONTRARON NUEVE, TRES Y UNA
SOBREVIVIENTE.** Se repartieron en cuatro clases, y cada una enseñó algo:
· **DOS HUECOS REALES DE COBERTURA**, cerrados con condiciones nuevas y sin aflojar una mutación: el
  **AVA sin un grado consignado** —la escena de la estenosis lo tiene puesto, así que las dos formas
  daban lo mismo y la condición no distinguía— y el **título en negrita y subrayado**, que ninguna
  condición medía.
· **UNA CONDICIÓN DEMASIADO DÉBIL**: «una línea por renglón» contaba los textos que **empiezan** con
  un rótulo, y con las líneas pegadas en un párrafo la primera sigue empezando igual. Hoy exige que
  **dos renglones de la misma sección sean dos textos dibujados distintos**.
· **TRES MAL ESCRITAS O MAL DIRIGIDAS**: dos cambiaban el **primer fragmento** del texto de una nota
  y el resto —donde están las frases que la condición busca— seguía ahí; y una colgaba un oyente de
  un evento **que la app no despacha** (censado: cero apariciones), así que no hacía nada.
· **Y TRES QUE SOBREVIVÍAN POR REDUNDANCIA, que es un hallazgo y no un hueco.** La exclusión de los
  hallazgos de válvula está en **dos capas** —las tablas de orden no los referencian **Y**
  `CW_NO_MEDIDA` los filtra—, y los filtros de valor vacío están en **tres** lugares: **ninguna
  muere sola**. Las mutaciones se reapuntaron a la única capa sin pareja, que es el **rótulo** con
  que se imprime una pieza y el filtro de `_cwLinea`. **PR6-d.**
⚠️ **Y UNA CONDICIÓN MEDÍA EL JOIN DE LAS NUEVE NOTAS Y NO CADA NOTA**: «varias ventanas» aparece en
**dos**, así que sacársela a una seguía encontrándola en la otra. Hoy cada contenido se mide
**dentro de su propia nota**, más una condición que exige que las cuatro sean **cuatro notas
distintas**. Es la misma lección que PANT-22 pagó con sus «dos equivalentes a nivel de sección».

**SEIS DEFECTOS PROPIOS QUE LA MEDICIÓN CAZÓ Y LA LECTURA NO:**
1. **Mi reemplazo se llevó puesto el bucle que dibuja LOS DOCE CUADROS**: el PDF pasaba de 34 KB a
   8 KB **sin un solo cuadro**. Lo destaparon TC-935 y el **denominador vacío de mi propia sonda**
   —«gasto: 0»—, que era el hallazgo y no un fallo de la sonda.
2. Las secuencias `\u00e1` entraron **literales al marcado**, donde HTML no las interpreta: el
   médico leía «Incluir resumen de v\u00e1lvulas» en la pantalla. Corregido en 27 líneas.
3. **`_cap` es un `const` LOCAL de `generarPDFReal`** —la fila original vivía adentro—, así que
   desde afuera tiraba «_cap is not defined» y el `try` lo convertía en una lista vacía. Nace
   `_cuadCap`; el `_cap` de adentro, que usan veinte filas del papel, no se tocó.
4. **`_C('TEXTO')` NO EXISTE**: ese resolvedor sólo conoce los centinelas TEMA\* y devuelve TAL CUAL
   lo que no reconoce, así que `tc('T','E','X')` pintaba un color basura. Lo delató el censo —era la
   **única** aparición de ese centinela en todo el archivo—.
5. **`emAvmPdfPartes()` devuelve `{met, txt}` y no `{met, val}`** como su hermana, así que por
   `_cuadMetTxt` salía «undefined (THP)» sobre un área medida. Nace `_cwAvmTxt`.
6. **El AVA no salía sin un grado consignado y el AVA indexado sí**: el texto publicaba el indexado
   **sin** el área. Hoy los dos salen de `CX.avaC`, el mismo dueño, sin esa compuerta.
**Y UN CAMPO FANTASMA**: agregué una fila «Notas» a la tricúspide por simetría y **`vt_notas` NO
EXISTE** —el censo de ids lo devolvió en cero—. Retirada con su lápida.

⚠️ **EL INTERRUPTOR SE MUDÓ AL PIE DESPUÉS DE MEDIR**: arriba de la grilla la empujaba **75 px** y
el cuadro de destino del arrastre caía debajo del pliegue de la ventana del arnés, que es lo que
**TC-939 marcó con su propio denominador** —«NADA BAJO EL PUNTERO»—. Un caso que mide el producto no
se afloja por una decisión de maquetado que se puede tomar al revés.

⚠️ **TC-161 TENÍA UNA CONDICIÓN SIN DENOMINADOR Y ESTA TANDA LA DESTAPÓ.** El título de la tarjeta
«Comunidad de desarrollo de IA» lo escribe el JS en `DOMContentLoaded`, y el caso leía a veces
**antes** de que pintara: **medido 4 de 7 pasadas en este árbol contra 4 de 4 en el anterior**, con
la misma tarjeta vacía las tres veces. Este árbol es ~700 líneas más grande y eso corrió la carrera,
pero **la carrera ya estaba**. Se le dio su denominador —se llama al pintor, idempotente por
declaración propia— y una condición **nueva** que exige que el pintor **exista**: con eso, **4 de
4**. **PR6-h.**

⚠️ **CUATRO TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ.** (1) El **acento grave dentro de mis propios
comentarios** en el cuerpo de un caso, por **trigésima quinta** tanda seguida: **cuatro** veces, y
las cuatro las abortó el guardián que exige **delta CERO** antes de escribir. (2) **La barra
invertida no sobrevive al template literal**: la expresión que lee los operadores Tj del PDF llegó
rota —«Invalid regular expression: missing /»—; se copió la forma **probada** que este mismo archivo
ya usa, con cada barra **doblada**. (3) **Los siete casos quedaron insertados DESPUÉS de la cola del
runner** —el bloque `finally` que cierra Chrome—, así que no se registraban y el suite informaba
«0/0 sin regresiones», que es el peor rojo posible: **parece verde**. El insertador gana una guarda
que exige que la cola siga después del último caso. (4) **El ayudante del informe devuelve `inf` y
no `texto`**, así que la cadena salía vacía y las dos condiciones de «la frase ya no sale» pasaban
**sobre nada**; lo cazó la condición que sí tenía denominador.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo** de Cuadros, PDF, informe, EN SUMA, Evidencia de estenosis aórtica y Configuración: los
**550** casos cuyo cuerpo toca alguna de esas seis zonas, seleccionados por el **patrón de su propio
cuerpo** y no a ojo (`scripts/_lotes_pr6.sh`). Los demás **no se ejecutaron**, y se declara.
**545/550 en TRECE lotes**, en UNA sola pasada sobre el árbol sellado, con el md5 de `index.html`
**idéntico** antes y después (`21cbbbf6`). Los **CINCO** rojos son **TC-376** y **TC-406**, los dos
de siempre —que fallan igual **corridos aislados**—, y **TC-182**, **TC-551** y **TC-557**, los tres
intermitentes que este archivo ya declara, que **pasan 3 de 3 corridos aislados**. **NINGÚN rojo
nuevo**, y los siete casos nuevos y los cuatro adaptados en verde.
⚠️ **LA PASADA DIO 544/550 Y EL SEXTO ROJO ERA MÍO, consecuencia autorizada de la TAREA 5**:
**TC-322** —la numeración de las citas por sección—, que **pasa en la línea base** con el mismo
archivo de casos y sólo el `index.html` distinto. Su causa está medida: la sección de estenosis
aórtica pasa a citar **DOS** guías, porque las cuatro notas nuevas nombran también la ACC/AHA 2020
con su hoja y su folio, así que su bibliografía tiene **dos** entradas y el total de la escena B
pasa de cuatro a **cinco**. **Su lote, el 4, se rehizo entero con el archivo de casos final: 45/45**,
con el md5 del árbol idéntico al abrir y al cerrar. No se rehizo la pasada completa y se declara con
su motivo: **`index.html` no cambió** y lo único que se movió fue el archivo de casos — el mismo
criterio con que la 3A, el prompt 4, P9 y P10 no rehicieron la suya.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos**, medido en los dos árboles. **CELULAR: 38 ALTA**, la línea base
**exacta**, medido con el **mismo script en los dos árboles** y con la máquina sola — así que los
tres controles nuevos **no agregan ninguno**: la casilla del interruptor y los dos botones de copiar
miden **44 × 44** los tres, medido. **CERO** `innerHTML`, `eval(` y
`new Function` nuevos, contados sobre las líneas agregadas y no de memoria. **CERO ids nuevos en el
marcado**: lo nuevo son cuatro **clases** y un **atributo**, y ninguno entra a ninguno de los
**veintisiete** barridos destructivos por sufijo o prefijo de id del archivo.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima tercera tanda
seguida: la orden no la pedía y el presupuesto se fue en las cinco tareas y su verificación. Este
archivo pesa más de 700 KB. Lo que hay que mudar hoy es todo lo anterior a **PR5**.

Lo declarado, en **PR6-a** a **PR6-i** —con **PR5-a**, **PR5-b** y **PR5-d** CERRADAS por decisión
de Maicol del 23/11, y **PR5-c** revisada y dejada abierta sin cambios—; el mapa, en
`docs/mapa/pr6-word-resumen-valvulas.md`; las fichas, en `docs/mapa/tests-fichas-1035.md`; las
fuentes con sus folios literales, en `docs/fuentes/FUENTES.md` → «La tanda PR6»; las sondas, en
`scripts/_probe_pr6.mjs` (el interruptor), `_probe_pr6b.mjs` (el texto y los dos botones),
`_probe_pr6c.mjs` (el noveno estilo) y `_probe_pr6d.mjs` (la Evidencia y la frase), cada una con su
cuerpo aparte; el barrido, en `scripts/_mut_pr6.py`; el corredor de lotes, en
`scripts/_lotes_pr6.sh`; el insertador de los casos con su guardián, en `scripts/_casos_pr6.py`.

**La tanda PR5 (2026-11-23) — el valor esperado de los senos de Valsalva, las tres colas del
bloque BF/BG y el folio del cor triatriatum.** CUATRO tareas (la 4 era sólo reportar) y CINCO
commits. Sello **`v20261123-0743`**, md5 **`3ebd3272`**, **193.873** líneas. Línea base **`b005504`**,
el cierre de P13 + P13-B. **Sin push: lo corre Maicol.**

**NADA DE LO QUE LA APLICACIÓN YA GRADUABA SE MOVIÓ, y es medible**: cero cortes, cero umbrales,
cero fórmulas de severidad. Lo que entra es un **cálculo descriptivo nuevo** —el valor esperado de
los senos de Valsalva— que no vota en ninguna cápsula, y lo que sale son **tres indicaciones de
estudio** del informe. Y **CERO** `<input>`, `<select>` y `<textarea>` nuevos, que deja todo esto
fuera del censo del estudio y del Excel **por construcción**: **cero campos guardados nuevos** y
las **457** columnas quietas.

⚠️ **LA TAREA 0-b ENCONTRÓ QUE MEDIA TAREA 1 YA ESTABA HECHA, Y ESO CAMBIÓ CÓMO SE HIZO.** La
**ecuación de Devereux 2012 ya vivía en el archivo**, escrita dentro de `mfsZCalc` —el Z de la raíz
de la tarjeta de Marfan—, verificada **en imagen** hoja por hoja por la tanda MARFAN-1, con su SEE
de 0,261, su edad mínima de 15 y su superficie de **DuBois** calculada aparte a propósito. Y
**ya leía el campo de los senos** (`ao_sin`). Lo que no existía era publicarla: junto al campo, en
el papel y en el globo. Así que esta tanda **no la volvió a tipear**: le creó un **dueño único**
—`aorPredSenosCm`— y `mfsZCalc` pasó a consumirlo, igual que `MFS_Z_SEE`, `MFS_Z_EDAD_MIN` y
`mfsZBsaDuBois`, que **conservan su nombre** y ya no escriben el número. **Sus valores no se
movieron** —0,261 y 15—, y lo fija TC-1029 (C1) contra el literal.
**Medido: el Z de aorta y el Z de Marfan son el MISMO número** sobre el mismo paciente, **+2,65232**
por las dos puertas. Con la cuenta escrita dos veces, el día que un coeficiente se afine la pantalla
de aorta y la tarjeta de Marfan publicarían dos esperados del mismo paciente.

⚠️ **Y ENCONTRÓ UN SEGUNDO NOMOGRAMA DE LOS SENOS QUE YA ESTABA, DE OTRA FUENTE.** El globo
`ao-card` publica desde la tanda M1 el nomograma de la **ASE/EACVI 2015** (Lang, Figura 13, folio
32, que reimprime a Roman 1989), con sus **tres** gráficos por estrato de edad y sus bandas de
ecuación ± 1,96 × SEE. **No se retiró**: retirar contenido clínico es decisión del médico. Así que
hoy el globo publica **dos** lecturas del mismo diámetro, cada una con su fuente, y pueden
discrepar —una estratifica la edad en tres tramos y la otra la mete como variable continua—.
Declarado en **PR5-a**, con las tres opciones y lo que cuesta cada una.

**LA ECUACIÓN, CON SUS CUATRO NÚMEROS MEDIDOS.** `senos (cm) = 2,423 + 0,090 × (edad/10) + 0,461 ×
BSA − 0,267 × sexo`, con 1 = varón y 2 = mujer; SEE **0,261 cm**; por encima de lo esperado =
medido − esperado > **1,96 × SEE**, que son **5,1156 mm**. Verificada en la **hoja 13** del
manuscrito: Intercept **2.423**, Age (decade) **0.090**, Body Surface Area **0.461**, Gender Male
**−0.267** y Female **−0.534** —los dos coeficientes del sexo **son** el término `−0,267 × sexo`—.
Los cuatro números de la orden, medidos: varón de 50 años y 1,9 m² → **34,8190 mm** con límite
**39,9346**; mujer de 50 y 1,6 m² → **30,7660** con límite **35,8816**. Lo publicado son **34,8** y
**30,8**, con **un decimal** y un solo dueño de formato, que es lo que `aoIdaTxt` ya hace para el
índice de dimensión aórtica y por el mismo motivo.

⚠️ **LA SUPERFICIE CORPORAL ES LA DEL ARTÍCULO —DuBois— Y NO `getBSA`, QUE ES MOSTELLER, Y ESO SE
APARTA DE LA LETRA DE LA ORDEN A PROPÓSITO.** Dos motivos, los dos medidos: con `getBSA` el
esperado de aorta y el Z de Marfan saldrían de **dos superficies distintas del mismo paciente**; y
el precio de la decisión es **invisible** —entre las dos fórmulas el esperado cambia de **0,02 a
0,07 mm** en los cinco pares de peso y talla probados, menos que la décima que se publica—.
**`getBSA` NO SE TOCA**: la usan el índice cardíaco, la masa indexada y diez cálculos más.
Declarado en **PR5-b**.

**LAS TRES SUPERFICIES.** En **pantalla**, un nodo propio debajo del campo: «Esperado para edad,
sexo y superficie corporal: 35,1 mm · medido 42,0 mm, +6,9 mm (z +2,65)», descriptivo, sin color de
alarma y sin nombrar ninguna guía. En el **informe**, **UNA** oración —«Senos de Valsalva 42,0 mm
(esperado 35,1 mm para edad, sexo y superficie corporal).»— que **el PDF imprime por el mismo
lugar**, porque lee `informe_texto`: un solo emisor para las dos superficies. **NADA en el EN
SUMA.** Y en el **globo ⓘ** y en **Referencias → Aorta**, los cinco bloques con las tres posturas,
leídos del **mismo** dueño; el globo agrega la lectura de **este** paciente y Referencias no,
porque es material de consulta.
⚠️ **ES UNA ORACIÓN PROPIA Y NO UNA CLÁUSULA DE LAS CINCO RAMAS DEL BLOQUE DE AORTA**, por la regla
fija del 03/11 —el informe va en oraciones separadas— y porque el seno se nombra en **cinco**
redacciones distintas según lo que haya cargado: enchufar el paréntesis en cada una serían cinco
copias y la que se olvide es la que se ve.
⚠️ **Y EL NODO ES UN `div` Y NO UN CONTROL**: el censo del estudio y el Excel recorren `input[id]`
y `select[id]`, así que un campo con id entraría a las 457 columnas por existir. Su id no termina
en `-aviso`, `-badge`, `-arrow` ni `-ref-fuente` y no arranca con ninguno de los nueve prefijos que
`limpiarCampos` barre, verificado uno por uno.

**CUÁNDO NO SE PUBLICA NADA.** Sin edad, sin sexo, sin peso o sin talla, y por debajo de **15
años**, no aparece nada —**y ningún texto de «falta tal dato»**, que es lo que la orden pide—. Los
15 **exactos** sí se calculan: es el piso de la población del estudio. El **diámetro** no está en
esa lista: sin él sale el esperado y no la diferencia. Y el diámetro entra por **la misma ventana
de plausibilidad que la cápsula de al lado**, así que un 900 mm tipeado no produce una diferencia
que el informe firmado publique.
⚠️ **ESTO NO GRADÚA NADA Y NO MUEVE UN SOLO VOTO**: lo fija TC-1030 (D1), con 42 mm en un varón la
cápsula sigue diciendo «Dilatada (≥40mm)».

**LOS NUEVE FOLIOS DE LA ORDEN, COMPROBADOS POR SU REGLA ADEMÁS DE POR SU CONTENIDO**, releyendo
los PDF de la biblioteca: la **ESC 2024 de aorta** en edición inglesa con `folio = hoja + 3537`
—3562 en la hoja 25, 3565 en la 28, 3566 en la 29 y 3603 en la 66, la misma regla con la que este
archivo ya cita la Figura 5 en el 3563—, y la **ACC/AHA 2022** (Isselbacher) con
`folio = «e» + hoja + 333` —e344 en la 11, e345 en la 12 y e350 en la 17—. Y de Devereux, la
población «non-obese, normotensive, non-diabetic» de la hoja 2, su salvedad de que no se sabe si la
superficie corporal subestima la dilatación en el obeso, los 1.207 de la hoja 1 y el SEE y el
criterio de 1,96 de la hoja 4.
⚠️ **EL 0,261 APARECE DOS VECES EN EL ARTÍCULO Y SON DOS COSAS DISTINTAS**: en la Tabla 1 es el
error estándar del **intercepto** y en la hoja 4 el de la **estimación**, que es el que se usa.
Coinciden por casualidad, y por eso el código cita la hoja 4.
⚠️ **Y EL ARTÍCULO PUBLICA UNA GRADUACIÓN POR Z QUE NO SE IMPLEMENTÓ** —leve 1,97 a 3,0, moderada
3,01 a 4,0 y severa por encima de 4,0—: la orden no la pide, esta aplicación no gradúa el seno con
este cálculo y graduar es decisión del médico. **PR5-c**.

**LAS TRES COLAS DEL BLOQUE BF/BG SALEN DEL PAPEL, y PR4-b queda CERRADO.** El score de calcio
valvular por TAC, la medición incorrecta del TSVI y el repaso de las integrales velocidad-tiempo,
cada una con su lápida en su rama. **Se conserva** «No configura la forma clásica de bajo flujo /
bajo gradiente», que es DESCRIPCIÓN y es lo único que distingue esa rama de la clásica, y el aviso
de proximidad al umbral de 50 %, que es una salvedad sobre la medición y no una conducta.
**NINGÚN NÚMERO MEDIDO DESAPARECE**, medido en las **cuatro** ramas: el paréntesis sigue publicando
el AVA, el AVA indexada, la Vmax, el gradiente medio, el índice adimensional, el volumen latido
indexado y la FEVI.
⚠️ **LA LÍNEA DE DISCORDANCIA DE GRADO NO ES DE ESTE BLOQUE Y NO SE TOCÓ**: «Revisar el diámetro
del tracto de salida y el trazado de las integrales velocidad-tiempo.» vive **fuera**, con su
propia puerta —la pastilla que no coincide con las mediciones **sin** escenario discordante—. TC-1034
(D1) la monta y exige que siga en pie.
⚠️ **Y LAS TRES, A DIFERENCIA DE LA DE LA DOBUTAMINA DE PR4, NO TIENEN SU CONTENIDO EN LA
EVIDENCIA.** Censado: ninguna de las tres aparece en una sección del panel ni en una ficha de
Referencias. Se retiran igual porque es orden expresa, y **no se escriben en la Evidencia**: eso es
contenido clínico nuevo y lo decide el médico. **PR5-d**.
⚠️ **EL VOLUMEN LATIDO SE RECALCULA DEL TSVI Y PISA `vol_lat`** —es el volumen latido automático—,
así que montar las cuatro ramas de verdad exige mover el **área del tracto** y su integral y
mantener el área valvular severa eligiendo la integral aórtica. Medido: 20 mm y 15 cm con 59 → AVA
0,80 y volumen latido indexado **24 ml/m²**; 24 mm y 16 cm con 90 → AVA 0,80 y **37**.

**EL FOLIO DEL COR TRIATRIATUM PASA DE e164 A e165**, que es donde vive: en el **texto de apoyo de
la recomendación 5** —resección en el asintomático con obstrucción grave, clase 2a · nivel C-LD—, y
**sin clase ni nivel propios**: la clase es de la recomendación, no del número. El globo lo dice
ahora, y su línea de fuente gana los folios **e163 a e165** y **195 y 196**, que es el único lugar
donde esta casa publica un folio.
⚠️ **NO HABÍA NINGUNA CLASE PEGADA AL 15, y se verificó midiendo la ORACIÓN que lo contiene y no
una ventana de caracteres**: con 80 a cada lado se captura el «clase 2a, nivel B-NR» de la oración
**anterior**, que es la de la recomendación diagnóstica del transesofágico y **tiene que quedar**.
Es (B1) de TC-1033, con (C1) como control de que esa clase sigue.
⚠️ **EL AUTOR Y EL AÑO NO SE TOCARON**: la ficha sigue diciendo «ACC/AHA 2025 (Gurvitz)», que es lo
que la **regla fija del 2026-11-06** de este archivo manda —el título oficial impreso y el
copyright dicen 2025, y el «2026» del pie de las hojas interiores es el año del número de
*Circulation*—.

**COBERTURA: SEIS casos nuevos, TC-1029 a TC-1034**, uno por punto de la verificación que la orden
pide, y los seis caen **0/6 contra `b005504`** con el mismo archivo de casos y sólo el `index.html`
distinto, **por sus condiciones y NINGUNO por excepción**.
⚠️ **Eso último costó una guarda**: la primera versión de TC-1030 accedía a `aorEspSenos` pelado y
contra la línea base tiraba `ReferenceError`, que **se lleva el caso entero** y deja las condiciones
de abajo sin evaluar — un rojo que no apunta a su causa. Es la lección de TC-827.
**19/19 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, sobre el árbol
**ya sellado** (md5 `3ebd3272`), con las **19** anclas verificadas **ANTES** de correr y el md5 del
vivo idéntico antes y después. Cada mutación declara **su** caso, con al menos **dos por grupo
nuevo**. **Cuatro de las diecinueve no revierten nada: la aplican DE MÁS**, porque las condiciones
que las matan son **controles negativos**, y un control negativo que ninguna mutación puede romper
no prueba nada.
⚠️ **EL PRIMER BARRIDO DIO 17/18, Y LA QUE SOBREVIVIÓ ESTABA MAL ESCRITA.** La 17 cambiaba «bajo
gradiente.» por «bajo gradiente de todas formas.», o sea le **agregaba** palabras sin quitar la
frase que la condición (C4) busca: era **equivalente**. Reescrita para que quite la descripción
entera, muere.
⚠️ **Y EL ANCLA DE LA 19 NO EMPAREJABA POR LAS SECUENCIAS DE ESCAPE**: el texto de las fichas lleva
`\u00f3` **literal** en el archivo, y una cadena de Python con un solo backslash lo **decodifica**,
así que daba x0 — que se lee igual que «no hay nada que mutar». Hoy ese ancla no lleva ninguna
secuencia de escape. Es la misma clase de trampa que PANT-19 pagó con siete anclas.
⚠️ **Y la 03 no puede ser «`MFS_Z_SEE = 0.261` escrito a mano»**: eso sería **equivalente**, porque
la condición compara los VALORES y los dos darían 0,261. Para cubrir el dueño único hay que moverle
el valor.

**VERIFICACIÓN. LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de
riesgo**: los **400** casos cuyo cuerpo toca la aorta, el informe narrativo, el EN SUMA, el PDF o
Referencias, seleccionados por el **patrón de su propio cuerpo** y no a ojo
—`scripts/_lotes_pr5.sh`—. Los demás **no se ejecutaron**, y se declara.
**398/400 en NUEVE lotes**, en UNA sola pasada sobre el árbol sellado, con el md5 de `index.html`
**idéntico** antes y después (`3ebd3272`). El **lote 9**, que es el de los seis casos nuevos, dio
**40/40**.
Los rojos son **TC-376** y **TC-406**, los **dos de siempre** que esta casa declara en cada tanda y
que fallan igual **corridos aislados**. **TC-182** salió rojo en su lote y **pasa 1/1 aislado**: es
el intermitente que este archivo ya declara.
⚠️ **Y EL CUARTO ROJO ERA MÍO, lo destapó la corrida de lotes y NO mi censo, y era un defecto del
DETECTOR y no de la ficha.** La condición (h5) de **TC-516** —«ninguna ficha nueva lleva nota
interna, duda ni reserva»— llevaba `TODO` y `FIXME` **dentro** de una expresión insensible a
mayúsculas, así que emparejaba con cualquier palabra castellana que **contenga** «todo». Medido
sobre el texto de las cuatro fichas que ese bloque lee: los dos únicos hits eran **«meTODOs de
indexación»** y **«sobre TODO en tamaños corporales bajos»**, las dos de la **cita literal** de la
recomendación 5.4 de la ESC 2024, y ninguna es una nota interna. **Y el texto no se puede
reformular**: la orden manda que cada cifra y cada folio queden tal cual.
**Adaptado y MÁS FUERTE, no más débil**: las dos **marcas** pasan a buscarse **sensibles a
mayúsculas** —una nota interna se escribe «TODO», nunca «método»—, las tres **frases** en
castellano conservan su bandera, y el diagnóstico pasa a decir **cuál** de los tres disparó. **La
mutación 19 lo prueba**: mete un «TODO: revisar con Maicol» de verdad en el bloque nuevo y exige
que el caso lo cace. **Su lote se rehizo entero con el archivo de casos final: 45/45.**
⚠️ **Es la ÚNICA adaptación de la tanda**, y queda con su antes y su después.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta, medido con la máquina sola —y ninguno es de esta
tanda: son los `input.ind-chk` de los acordeones de Evidencia, que es el **M5-n** que decide el
médico—.

⚠️ **TRES TRAMPAS QUE ESTA TANDA PAGÓ, LAS TRES DE ESTA CASA.** (1) El **acento grave dentro de mis
propios comentarios**, por trigésima cuarta tanda seguida: **doce** veces, en los dos bloques de
código y en el de evidencia, y las doce las cazó el guardián que cuenta el delta de acentos graves
y **aborta antes de escribir el archivo** —abortó de verdad, dos veces—. (2) **La trampa del
TOGGLE**: `secToggle` llamado a secas **cierra** la sección si ya estaba abierta, así que la primera
medición del globo dio **0 caracteres** sobre un globo que sí funciona; se asegura el estado por
`aria-expanded`. (3) **`showTab` revienta con «reading classList»** cuando el `window.event` global
es el `success` de una transacción de IndexedDB —es **P30-d**, preexistente—, así que la pestaña se
abre **clickeando su botón**; y el nombre de la pestaña es **`ai-vi`** y no `aivi`, que costó otra
corrida.

⚠️ **EL ÁRBOL NO ESTABA LIMPIO AL ABRIR Y LA TANDA SIGUIÓ, declarado en PR5-h**: había **un**
archivo sin rastrear, `docs/PAUSA_MEDIR-2.md`, cuyo propio encabezado dice «PAUSA CERRADA EL
2026-11-14». Verificado antes de seguir: `git diff` y `git diff --cached` vacíos, `index.html` sin
modificar y **ningún** proceso de arnés corriendo. El archivo **no se tocó ni se agregó a ningún
commit**.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima segunda tanda
seguida: la orden no la pedía y el presupuesto se fue en las cuatro tareas y su verificación. Este
archivo pesa más de 680 KB. Lo que hay que mudar hoy es todo lo anterior a **P13**.

Lo declarado, en **PR5-a** a **PR5-h** —con **PR4-b CERRADO**—; el mapa, en
`docs/mapa/pr5-esperado-senos-devereux.md`; las fichas, en `docs/mapa/tests-fichas-1029.md`; la
guía manual, en `docs/GUIA_PRUEBA_PR5.md` (**17** pasos); las sondas, en `scripts/_probe_pr5.mjs`
(la ecuación, la pantalla, el papel, el globo y Referencias) y `scripts/_probe_pr5b.mjs` (las
cuatro ramas del BF/BG y el cor triatriatum), cada una con su cuerpo aparte; el barrido, en
`scripts/_mut_pr5.py`; el corredor de lotes, en `scripts/_lotes_pr5.sh`.

**La tanda P13 + P13-B (2026-11-22) — el orden del visor, la biblioteca, la calibración manual de
velocidad, el círculo rojo/verde y los tres hallazgos de Windows.** CUATRO tareas del P13 (la 5 era
sólo informe) y TRES del P13-B, con OCHO commits. Sello **`v20261122-2251`**, md5 **`8524699a`**,
**193.554** líneas. Línea base **`c047112`**, el cierre de la tanda P12. **Sin push: lo corre
Maicol.** **El puente CeiboLink NO se tocó**, y la tarea 1 del 13-B no lo necesitaba.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas —el VTI de
prueba da **60,32 cm**, pico **94,25 cm/s** y gradiente máximo **3,553225 mmHg**, los tres
idénticos en los dos árboles— y **CERO** `<input>`, `<select>` y `<textarea>` nuevos en el marcado,
que deja todo esto fuera del censo del estudio y del Excel **por construcción**: cero campos
guardados nuevos y las **457** columnas quietas.

**EL BLOQUE 0 REPRODUJO NUEVE DE LOS HALLAZGOS ANTES DE TOCAR UNA LÍNEA** (`_probe_p13_0.mjs`), y
dos de ellos cambiaron qué había que hacer: **1a** —«+ Vista» y «Cerrar» en FALSO con el visor
abierto y en VERDADERO después de medir, porque la clase `cine-grp-vista` estaba en la lista del
modo mínimo—; **1c** —cerrando la de la izquierda, `rotA` daba 'B' con un solo panel en x:31—;
**1d** —`maxiN:1`, UN botón de tamaño en todo el documento, que `_vMaxSync` mudaba—; **1e** —en
pantalla completa la vista SIN columna salía 697×486 contra 349×243 la que la tenía, al revés de lo
que se mira—; **1g** —la tabla saltaba de `cine-der-slot` a `b-cine-der-slot` con sólo tocar Medir
en la otra vista—; **1h** —el botón de la columna no se emitía en Normal y `cine-sinpanel`
sobrevivía a salir de pantalla completa—; **1j**; **1m** —REGRESIÓN DE P11 (2.3): con el par
completo, **cero** píxeles de tinta—; y **4g**, que es el que corrige mi propio informe de P11: con
20 en `diam_tsvi`, `_d2Valor('vi.tsvi')` daba **null** y la fila decía «Diam TSVI —». **El visor NO
leía los campos de la app.**

**EL 1j SE ACOTÓ TRES VECES, Y LAS TRES POR MEDICIÓN.** (1) Las cuatro **sesiones** de medición no
se sueltan: el Simpson biplano, el SGL por territorios, el LARS y el strain del VD cruzan DOS
cineloops **por método**, y soltarlas puso en rojo a TC-192, TC-200, TC-201, TC-204 y TC-205, tres
con un `TypeError` sobre la sesión recién borrada. Lo que el médico nombró es la TABLA. (2) Se
vacía **sólo en las tres puertas que la orden nombra** —Vista previa, biblioteca e imágenes
guardadas, ocho llamadas—: la importación del pendrive no está en su lista y ahí la acumulación es
la conducta declarada de la que sale la AVA por continuidad, con tres casos que la fijan. Declarado
en **P13-b**, y el cambio es una línea si el médico quiere lo otro. (3) No se vacía **al reabrir el
mismo video**: la ✕ declara, y por eso no pide confirmación, que «lo medido se conserva». La
identidad la da `_cineClave` y se compara contra `_cineClaveAbierta` y **no** contra
`_vistaA.datos`, que `cineCerrar` suelta — medido, lo medido pasaba de 9,1 a null al reabrir el
MISMO cineloop.

**LA CAUSA DE LA TRABA (1k), CUANTIFICADA, Y EL DATO NUEVO DEL 13-B ENCAJA EXACTO.** Contando las
mutaciones del DOM que caen FUERA de la imagen y del contador, y las veces que un cajón CAMBIA DE
PADRE, a 1920×1080 y en dos segundos: con **un** cineloop, 407 mutaciones y **3** mudanzas en la
base contra **1** y **0** hoy; con **dos**, **1396** y **297** contra **2** y **0**. Eso es «con
uno no pasa y con dos sí»: con uno había churn de texto dentro de nodos **quietos**, con dos hay
**297 re-parentings en dos segundos** —unos 150 por segundo—, y cada uno saca el nodo del documento
y lo vuelve a insertar en la otra columna, así que reflowa **todo lo que está debajo de los
videos** y hace imposible desplazar. Es un reflow del DOM y no trabajo de la máquina, así que pasa
igual en Windows. Lo cierran las dos piezas de la tarea 1: la guarda del observador mientras el
cineloop corre (1k) y la mudanza **pegajosa** de los cajones (1g).

⚠️ **Y LA PEGAJOSIDAD VALE SÓLO CUANDO EL EMPATE ES REAL, QUE LO DESTAPÓ LA SUITE COMPLETA Y NO LA
LECTURA.** Escrita a secas —«si el cajón ya está en la columna de una vista que existe y se ve, se
queda»— reintroducía el defecto que **MEDIR-5 (A1)** había cerrado: con la vista A en Doppler y la
B en Distancia, el cajón del VD **medido en la B** se quedaba en la columna de la **A**, que
mostraba DOS tablas mientras la B no mostraba ninguna. Lo marcó **TC-899**, que pasa contra
`c047112` y salía rojo acá por **sus condiciones** —`panelD2` daba 'A' y las tablas 2/0—. Las dos
órdenes se cumplen a la vez pidiendo que el anfitrión de ahora sea **también un dueño posible**:
con las dos vistas midiendo lo mismo el cajón se queda donde está —que es el salto que el médico
reportó— y con una sola candidata viaja a su columna, que es A1. El árbol se reselló por esto, de
`v20261122-2142` a **`v20261122-2251`**, y todo lo que se mide se mide sobre ESTE.

**EL CÍRCULO (tarea 4) ESTÁ MEDIDO PUNTO POR PUNTO Y CON SU CONTROL NEGATIVO**: la fila nace con el
20 de la app en **verde**; medir 22 deja el censo de **todos** los controles del formulario
**idéntico** y el campo en «20»; la fila pasa a 22,0 en **rojo** con «en la app: 20,0»; tocar el
círculo abre el cartel propio que nombra los dos números con el campo **todavía en 20 mientras
pregunta**, y al aceptar pasa a «22.0» y a verde; tocar el verde deja el campo **vacío** con el 22
en el visor; cambiarlo a mano a 31 lo pone rojo; y `vd.medio`, sin contraparte en la app, **no
lleva círculo**.
⚠️ **EL PAR visor ↔ app SALE DE LAS DOS TABLAS DE BANDAS QUE YA EXISTÍAN**, cuya regla es «prestar
sólo donde la pregunta es la MISMA» — y de ahí sale, verificada, también la UNIDAD. Las filas sin
banda prestada no llevan círculo a propósito (**P13-e**).

**LA CALIBRACIÓN MANUAL DE VELOCIDAD CIERRA P10-b.** La clave que faltaba es `_cineClave`, que
identifica el ARCHIVO por su contenido y funciona por las cuatro puertas. Medido: la escala fijada
sobrevive a cerrar y reabrir, recalibrada queda **la última**, y **otra imagen no la hereda**.
⚠️ **CUATRO DEFECTOS MÍOS QUE LA SONDA DESTAPÓ**: el **nombre del archivo quedaba en
`localStorage`** —choca con la regla de la casa, y hoy la clave va hasheada—; `vti` no entraba a
calibrar porque la línea siguiente lo apagaba; una imagen **2D** entraba a calibrar una escala de
velocidad sobre dos ejes de distancia; y una calibración a medio hacer sobrevivía al cambio de
imagen, porque `medCambioDeImagen` la suelta desde un MutationObserver.

**EL 13-B.** (1) El cartel **no salía** con solo repetidas porque el filtro pedía «al menos una sin
avisar», y **contaba todo lo que esperaba** —«Llegaron 9» con dos mandadas—: nace `_clnkEnPuente` y
el número de arriba sale de `_clnkLlegaronAhora`, con el total en una segunda oración. «Descartar»
con cero nuevas no borra nada (**P13-h**). (3) Lo que el médico vio en el monitor grande era el
caso de **dos vistas**, que el 1e arregló —de 937×653 la vista sin columna a **1206×840** la
elegida—; la reserva de alto baja a **145 px** con una vista —y sube a **185** con dos, porque ahí
el encabezado no se esconde y lleva el «✕ Cerrar vista»—, con la imagen en **935 px**, el **87 %**
de la pantalla y **cero** desplazamiento del modal; y **la barra de desplazamiento no era del
visor**: eran 94 px del DOCUMENTO, la pestaña debajo del overlay, que ahora se bloquea.
⚠️ **137 FUE DEMASIADO Y LA MEDICIÓN LO DIJO**: el modal empezó a desplazarse 20 px.

**COBERTURA: SEIS casos nuevos, TC-1023 a TC-1028**, uno por tarea, y los seis caen **0/6 contra
`c047112`** con el mismo archivo de casos y sólo el `index.html` distinto, por **67** condiciones.
**SIETE casos adaptados**, ninguno aflojado y **cinco con condiciones INVERTIDAS**: TC-236, TC-256,
TC-857, TC-887, TC-888 —que quedó **más fuerte**: al retirarse `cine-guardar` se fue la única
excepción de ancho de la barra, así que la regla vuelve a ser «todos iguales» sin exentos—, TC-892
y TC-896.

⚠️ **CINCO TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave dentro de mis propios
comentarios**, por trigésima tercera tanda seguida: **nueve** veces; lo cierra
`scripts/_insertar_p13.py`, que ABORTA si encuentra uno y revierte si el destino no parsea — abortó
de verdad. (2) La **barra invertida de una expresión regular** no sobrevive al template del cuerpo
de un caso: el patrón de espacios llegó como la letra «s» y el diagnóstico imprimió «Seno  de Val
alva». (3) La **ventana del arnés mide 756 px** y ahí la app muestra una vista por vez, así que el
panel de la B da 0×0 — se usa `__t.anchoDesktop()` y, donde no alcanza, se mide el `display`
propio. (4) **Una regla de CSS dentro de una media query no aplica en la ventana del arnés**: la
del pie de «Sincronizar» estaba dentro de la de 1100 px y TC-1028 la encontró. (5) **NUEVA: un caso
que cierra la vista A deja el visor con los ids `b-` y se lo deja a los que siguen en su lote** —y
si además quita los paneles a mano, se lleva puestos los tres nodos de la columna, que desde el 1g
viven adentro—. Lo pagaron TC-1024, TC-1027 y TC-1028.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima primera tanda
seguida, y se declara en vez de dejarlo pasar: la orden no la pedía y el presupuesto se fue en las
siete tareas y su verificación. Este archivo pesa más de 640 KB. Lo que hay que mudar hoy es todo
lo anterior a **P12**, o sea de **P11 hacia atrás**.

**LÍNEA BASE AL CIERRE: suite 1026/1036**, en **DIECINUEVE** lotes cubriendo los **1036 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el árbol resellado, con los **1036 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`8524699a`), el pendrive `DISK_IMG` verificado **veintiuna** veces leyendo DICOMDIR con sus **343**
archivos de `GEMS_IMG`, **ningún lote cortado por tiempo** y **ningún archivo del repositorio tocado
mientras corría**.
Los **DIEZ** rojos son **TC-376** y **TC-406**, los dos de siempre; **TC-574**, que falla
**idéntico contra `c047112`** con el mismo archivo de casos y sólo el `index.html` distinto —es la
carga diferida de three.js, **preexistente**—; y **SIETE de sensibilidad de lote que pasan 7/7
corridos aislados**: TC-182, TC-551, TC-557, TC-562, TC-621, TC-706 y TC-899, los seis primeros ya
declarados y TC-621 declarado ahora. **NINGÚN rojo de esta tanda**, y **TC-227 —uno de los siete de
la línea base— salió VERDE**.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE EL ÁRBOL CAMBIÓ DESPUÉS.** Aquella dio
**1023/1036** con **TRECE** rojos y **TRES eran míos**: TC-1011 y TC-998, consecuencia autorizada de
1d y de la tarea 1 del 13-B, que quedaron con su condición **INVERTIDA**; y **TC-899**, que era un
**defecto de verdad** —la pegajosidad sin la condición de empate— y se arregló en el producto. Esta
casa no informa un número de una pasada hecha sobre otro árbol.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.**
**17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta, medido con la
máquina sola.
**CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1920, 1440, 1280 y 390 px × los
dos temas **reales**, puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda: ocho
«día» y ocho «noche»), con **UNA sola firma de valores por (ancho, tema) e idéntica entre motores**
y **CERO errores de consola y de página en los dos**: «➕ Vista» y «Cerrar» en el encabezado, **DOS**
«Cerrar vista» y **DOS** botones de tamaño los dos a la vista, los rótulos «Vista A» y «Vista B» por
posición, el círculo en **44 px** de área táctil con su fila de **45**, la reserva en
`calc(100vh - 145px)` con una vista y `calc(100vh - 185px)` con dos, el pie oculto, el cuerpo y el
documento con `overflow:hidden` mientras dura la pantalla completa, y a **1920×1080** la imagen en
**1342×935** —el **87 %** del alto— con **desplazamiento CERO**.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

Lo declarado, en **P13-a** a **P13-k**; el mapa, en `docs/mapa/p13-visor-circulo-biblioteca.md`; el
informe de la TAREA 5, en `docs/INFORME_P13_TAREA5.md`; la
guía manual para la Mac y para Windows, en `docs/GUIA_PRUEBA_P13.md` (**61** pasos); las sondas, en
`scripts/_probe_p13_0.mjs` (el bloque 0), `scripts/_probe_p13_t2.mjs` (la biblioteca y las tres
puertas del 1j), `scripts/_probe_p13_t3.mjs` (el VTI y la calibración), `scripts/_probe_p13_t4.mjs`
(el círculo), `scripts/_probe_p13b.mjs` (la traba y el alto a 1920) y `scripts/_probe_p13dos.mjs`
(los dos motores); el insertador con su guardián, en `scripts/_insertar_p13.py`.

**La tanda P12 (2026-11-22) — el cartel propio, la escala de velocidad que se perdía al recargar
y las repetidas de CeiboLink.** CUATRO tareas (la 4 era sólo reportar) y SIETE commits. Sello
**`v20261122-1436`**, md5 **`ae874798`**, **192.438** líneas. Línea base **`921b72b`**, el cierre
de la tanda P11. **Sin push: lo corre Maicol.** **El puente CeiboLink NO se tocó**, y lo único
que cambia de su lado es **cuándo** EcoSmart le manda un DELETE que ya sabía mandar.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Y **CERO**
`<input>`, `<select>` y `<textarea>` nuevos en el marcado, que deja todo esto fuera del censo del
estudio y del Excel **por construcción**: cero campos guardados nuevos y las **457** columnas
quietas.

**TAREA 1.1 · EL CENSO: 106 → 41.** Contado separando código de comentario **con el estado del
comentario de bloque**, que es lo que de verdad los separa en este archivo —un `grep` a secas
marca cientos de comentarios que nombran un `alert` para explicar por qué NO se usa, y es la misma
trampa que PANT-3 y PANT-13 documentan—. Las **65** convertidas son las de los tres flujos que el
pedido acota; **las 41 que quedan están listadas una por una, con su función dueña, su pantalla y
el costo de convertirlas, en `docs/CENSO_DIALOGOS_P12.md`**, que es lo que el punto 1.3 manda.

**TAREA 1.2 · TRES PRIMITIVOS, Y UN SOLO MOLDE POR CLASE.** No se agregó ningún cartel nuevo: lo
que se hizo fue darle un dueño único a cada clase y dejar el nombre viejo como **alias de una
línea**. `avisoProp(titulo, texto)` es el `_medAviso` de P10 —el molde no tiene nada de la
medición—; `preguntaProp(titulo, parrafos, rotuloSi, claseSi)` es el `borrConfirmar` de la tanda
EQ con un cuarto argumento; y `pedirProp(titulo, texto, inicial, pista)` es nuevo y reemplaza a
los dos `prompt` de los cajones de medición.
⚠️ **LAS MARCAS NO SE CAMBIARON** —`data-med-aviso` y `data-borr-conf`—, y es deliberado: son por
donde los casos encuentran cada cartel, y una marca nueva dejaría dos formas de buscar lo mismo.
Un cartel, una marca.
⚠️ **EL CUARTO ARGUMENTO HACÍA FALTA**: hasta P11 ese cartel era sólo para borrados y el botón era
`btn-danger` fijo. P12 lo usa para decisiones que **no destruyen nada** —«¿Usar calidad
original?», «¿Copiar al estudio de…?»— y ahí el rojo dice algo falso: le pinta de peligro una
acción que no lo es, y el médico aprende a desconfiar del rojo. El rojo sigue siendo el valor por
omisión, así que los veinte llamadores de antes no cambian de aspecto.
⚠️ **EN `pedirProp` LA CADENA VACÍA ES UN VALOR VÁLIDO Y NO UNA CANCELACIÓN**, igual que en
`prompt`: en los dos cajones «vacío borra», así que confundirla con cancelar le quitaría al médico
la única forma de borrar un valor desde el teclado. Por eso su botón **no** se deshabilita con el
campo vacío, al revés que los dos cuadros de calibración de P10.
⚠️ **NINGUNO DE LOS TRES LLEVA UN SOLO `id`**: el censo del estudio y el Excel recorren
`input[id]` y `select[id]`, así que un campo con id entraría a las 457 columnas por existir.

**LOS CUATRO CASOS QUE MAICOL CONFIRMÓ**, cada uno con su comentario en el lugar: «La envolvente
necesita al menos tres puntos» en `_medAreaUp`, «pasar a calidad original» en `imgSetCalidad`,
«borrar varias imágenes» en `igSelEliminar` y «descartar lo que llegó» en `clnkDescartar`.

**DOS CONTRATOS QUE NO SE ROMPIERON, Y CÓMO.** (1) **`_simpEscribirFEVI` devuelve `true` si
escribió**, y de eso cuelgan las dos marcas `integrada` de MEDIR-4b (C2) **y una condición de la
batería que la llama directo**: volverla `async` convertiría ese booleano en una promesa —siempre
verdadera— y la marca quedaría puesta aunque el médico dijera que no, o sea un «ya está en el
informe» sobre un campo que no se tocó. La pregunta salió a **`_simpPisarFEVIOK`**, su dueño
único, que la hacen los **dos** llamadores; la escritura queda sincrónica y sin diálogo. (2)
**`_simpPisarFEVIOK` y `medStrainElegirVista` devuelven SINCRÓNICAMENTE cuando no hay nada que
preguntar**, y una promesa sólo cuando sí: con el campo vacío —el caso normal— integrar sigue
siendo una operación sincrónica de punta a punta, así que los **cuatro** sitios de la batería que
llaman a `medSimpsonIntegrar` y leen el campo en la línea siguiente no se enteran. El llamador
distingue los dos casos con `=== true`.

**PEDIR Y APLICAR QUEDAN SEPARADOS** en `dopCorregir`, `d2Corregir`, `imgSetCalidad`,
`medSimpsonLimpiarTabla` y `medStrainLimpiar`: el valor que vuelve del cartel recorre
**exactamente** el mismo camino que recorría el del `prompt` —la misma banda, el mismo
normalizador, la misma marca de origen «mano»—. Con el cuerpo copiado en las dos ramas, el día que
cambie la escritura una quedaría vieja.

**Y EL `alert` DE `_dstAviso` FUERA DE UNA TANDA DEJA DE SERLO.** Es el que colgó una corrida de
31 casos en P8 y que esta casa tiene escrito en su propia memoria: un caso que no lo sustituye se
queda esperando un clic que nadie da.

**TAREA 3.1 · QUÉ SE ENCONTRÓ, Y ERA ESTRUCTURAL.** `_cineRegistro` —el que arma lo que se escribe
en `ceibomed_cine`— copiaba **NUEVE** campos de cada región y la región tiene **TRECE**. Los
cuatro que faltaban son el **píxel de referencia** y su valor físico: `rx0`, `ry0`, `rvx`, `rvy`.
Y de `ry0` cuelga la fila de la línea de cero, que es lo único que convierte una altura en una
velocidad —P10 lo dejó escrito en `_dcmImgBaseY`—.
**ESO EXPLICA LAS TRES MITADES DEL SÍNTOMA, y cada una sale de su propio predicado**: los **mm**
se conservaban porque `_dcmImgRegionMedible` sólo necesita `dx, dy, ux, uy`; el **tiempo** se
conservaba porque `_dcmImgRegionTiempo` sólo necesita `ux, dx`; y la **velocidad** se perdía
porque `_dcmImgRegionVelocidad` exige además `ry0 != null && isFinite(ry0)` y `y0`.
Y era el **único** camino de vuelta: `_cineDesdeRegistro` es el que consumen `medFijasRestaurar`
—o sea recargar la página con una fija Doppler guardada— y la reapertura de un cineloop del
estudio. **No es un borde: es TODA imagen Doppler que vuelva del disco.**

**MEDIDO ANTES DE TOCAR UNA LÍNEA** (`scripts/_probe_p12_0.mjs`), sobre el viaje de ida y vuelta
por este mismo registro: **ANTES** `velocidad:true, vti:true, baseY:600`; **DESPUÉS**
`velocidad:false, vti:false, baseY:NaN`, con `rvx, rvy, rx0, ry0` listados como perdidos. **El
tiempo daba `true` en los dos lados**, que es el control que separa los tres ejes.

**MEDIDO DESPUÉS, DE PUNTA A PUNTA Y CON SUS DOS CONTROLES** (`scripts/_probe_p12_vti.mjs`): el
mismo trazo da **43,2042 cm de VTI, pico 113,1 cm/s y gradiente máximo 5,116644 mmHg ANTES Y
DESPUÉS del viaje**, las cinco cifras idénticas a seis decimales. **CONTROL POSITIVO**: con el
registro recortado a los nueve campos de antes de P12 el VTI **falla**, así que dos «ok» iguales
no pueden venir de que la sonda no mida nada. **CONTROL NEGATIVO**: una región 2D mide distancia
antes y después con su `dx` y `dy` **idénticos** — los mm no se tocaron.

⚠️ **NO HAY MIGRACIÓN NI LA NECESITA**, y sale del propio predicado: un registro escrito antes de
P12 no trae `ry0` y `_dcmImgRegionVelocidad` lo rechaza, o sea que sigue diciendo «acá no se mide
velocidad» —el lado seguro, y lo que hace hoy—. Lo que esta lista evita es que calcule una base
**equivocada**. Un estudio viejo recupera su escala en cuanto se vuelva a guardar.
⚠️ **LOS CUATRO SON NÚMEROS DEL ENCABEZADO Y NO LLEVAN NADA DEL PACIENTE**: coordenadas de píxel y
valores de eje, ~40 bytes por región, dentro del registro de `ceibomed_cine` como ya vivían los
otros nueve.

**TAREA 3.3 · LA RECETA, CON UN SOLO DUEÑO** (`MED_CAL_VEL_RECETA` y `MED_CAL_VEL_RECETA2`),
leída por el panel guía y por el cartel de «todavía no se puede medir acá».
⚠️ **EL PEDIDO CONTRADECÍA LO QUE MEDIR-3 DEJÓ ESCRITO, Y SE RESOLVIÓ SIN QUITARLE NADA A LA
APP.** MEDIR-3 sacó a propósito la obligación de marcar la línea de base —«el cero NO se marca: se
CALCULA de los dos valores»— porque la base **no siempre entra en el recuadro del trazo**, y
exigirla dejaba sin calibrar justo los archivos donde hace falta. Así que «Marcá el cero y otro
punto» queda como **la forma recomendada** —es la más fácil de explicar y el cero es un valor que
el cuadro acepta explícitamente— y la verdad de que sirven dos puntos cualesquiera queda en una
oración aparte. **No se reintroduce ninguna obligación.** Declarado en **P12-d**.
Y la instrucción **ya no dice «en m/s»**: la unidad se elige en el mismo cuadro desde P10 (2.5),
así que fijarla en la guía ponía a las dos superficies diciendo cosas distintas del mismo gesto.
El cuadro de cada marca nombra ahora el cero donde el médico lo va a leer.

**TAREA 3.4 · `MED_COMO_CALIBRAR_VEL`**, la frase que dice **qué hacer**, leída por **CUATRO**
lugares: el aviso de la herramienta Velocidad, el de VTI, el rechazo de `_vtiDe` y el de una fija
sin escala. Va en el bloque de `<script>` **más temprano** de los tres que la leen: un `const` de
nivel superior vive en el entorno léxico global y se alcanza por su nombre pelado desde los
bloques de **después**, pero no desde los de **antes**.
⚠️ **NOMBRA EL CONTROL POR EL RÓTULO QUE EL MÉDICO LEE y ahí se aparta de la letra del pedido**: el
pedido dice «tocar la regla» y el botón dice **«Calibrar vel.»** —la 📏 de esta app es la
herramienta **Distancia**, no ésta—. Mandarlo a buscar una regla sería mandarlo a un botón que no
existe. Declarado en **P12-c**. **Y no se cambia de modo solo**, por orden expresa.

**TAREA 2 · LAS TRES CARAS SON UN SOLO DEFECTO.** `sigue(g.idsNuevos)` adjuntaba las nuevas y las
repetidas **se quedaban en el puente**, así que el sondeo siguiente —o recargar la página— las
volvía a ofrecer; y con cero nuevas el botón decía «Agregar sólo las nuevas» **a secas, sin
número**, así que el médico quedaba en un cartel sin salida y sin nada que le explicara por qué.
**2.1 y 2.2** se cierran con **`_clnkBorrarEnPuente(ids, conProgreso)`**, el dueño único del
borrado en CeiboLink: el cuerpo estaba **dentro** de `clnkDescartar`, pegado a su confirmación, y
con el cuerpo copiado el día que cambie la regla de qué se olvida y qué se anota uno de los dos
quedaría viejo —y eso es justo la parte delicada: `_clnkAvisadas` y el registro persistido—.
**2.3**: el número se dice **siempre**, también cuando es cero. **2.4**: el registro persistente
de ids ya vistos **no se tocó** —se lee con `_clnkVistaDe` y se escribe con `_clnkVistasMarcar`,
las dos de P9—.
⚠️ **NO SE PREGUNTA DOS VECES**: elegir «sólo las nuevas» **ES** la decisión sobre las repetidas,
así que el consentimiento ya está dado. Lo que hacía falta es que el cartel lo **diga antes** de
que el médico apriete, y lo dice.
⚠️ **Y BORRARLAS NO PIERDE NADA**, que es lo que lo hace seguro: una repetida está, por definición
del registro `ett_clnk_vistas`, en un estudio, en un estudio guardado, en «Imágenes sin estudio» o
ya descartada. La copia del puente es la de más.
⚠️ **EL ORDEN**: primero se abre la pregunta de destino de las nuevas y **después** se borran las
repetidas, en segundo plano y **sin progreso en el modal** —ahí ya está la pregunta que el médico
contesta—. Y **no se espera el borrado** para seguir: un puente que no responde no puede bloquear
lo que el médico pidió. **El grupo recortado lo arma `sigue`, recibido por parámetro**, que es el
mismo que usa «todas igual»: con dos cuerpos, el cartel de destino podría contar una cosa por un
botón y otra por el otro.
⚠️ **UN DEFECTO QUE LA MEDICIÓN DESTAPÓ Y LA LECTURA NO**: la aclaración de «se descartan» iba
**antes** de `clnkAvisoAbrir` y **`_clnkAvisoTexto` LA PISABA** —esa función se evalúa como
**argumento** de la apertura, o sea después de cualquier asignación de arriba, y reescribe
`g.avSub` con el equipo y la hora—. Es la misma clase de defecto que el prompt 6 pagó con el orden
de «rearmar primero y el título después». Hoy se agrega **después** de abrir.

**LO MEDIDO DE LA TAREA 2** (`scripts/_probe_p12_t2.mjs`), tres escenas contra el conector falso:
con **1 nueva y 2 repetidas** el botón dice «(1)», el cuerpo dice «las 2 repetidas se descartan de
CeiboLink: no quedan esperando», y en el puente **ANTES** `[img_p1, img_p2, img_p3]` y **DESPUÉS**
de apretar **`[img_p3]`** —las dos repetidas borradas, la nueva esperando su destino— con las dos
marcadas `descartada` en el registro persistido; con **0 nuevas** el botón dice
**«✅ Agregar sólo las nuevas (0)»**, `disabled`, **opacidad computada 0,45** y título «No hay
ninguna nueva: todas las que llegaron ya las tenés», y apretarlo **no pierde nada**: las tres
siguen en el puente; y el **CONTROL NEGATIVO** con las tres nuevas da `nRepes 0`, la pregunta de
«qué agregar» no se abre y no se habla de descartar.

**TAREA 4 · SÓLO REPORTE, Y DOS DE LAS TRES PREMISAS RESULTARON FALSAS.**
⚠️ **4.1 · LA FLECHA NO ES UN DEFECTO DE LA FLECHA: ES LA MISMA CAUSA QUE 3.1.** Medido en cinco
escenarios (`scripts/_probe_p12_t4.mjs`): con la imagen **FRESCA** y la escala del archivo da ↑
arriba de la base (+94,25 cm/s) y ↓ abajo (−94,25), o sea **correcto**; con la escala **manual**
también, que es lo que el médico reportó. El ↑ que vio abajo de la línea sale del registro
**viejo**: sin `ry0`, `_dcmImgBaseY` da `NaN`, `cms` da `NaN` y **`NaN < 0` es FALSO**, así que el
ternario cae **siempre** en ↑ —en los dos lados—. Con el registro de hoy vuelve a dar ↑/↓. Queda
**CERRADO por el arreglo de la TAREA 3** y no se toca una línea más: el pedido dice «corregí sólo
si queda demostrado», y lo demostrado es que ya está corregido. El único caso que **sería** un
defecto de la flecha es un archivo con `dy` **positivo**, y ninguno de los que esta casa midió lo
declara: las 132 regiones del pendrive tienen `dy < 0`.
⚠️ **4.2 · LA PREMISA ES FALSA EN LA TABLA DEL VISOR Y CIERTA UN PASO DESPUÉS.** Medido
(`scripts/_probe_p12_t42.mjs`): la tabla publica las **dos** marcas distintas a la vez —«escala
del archivo» y «escala vel. a mano»— más el renglón ámbar arriba del botón que carga al informe.
Lo que **sí** se pierde es al **cargar**: `medVtiCargar` no menciona `velManual` y **no existe**
ningún campo gemelo donde viva la procedencia (`itv_tsvi_origen` no existe). **No se agrega la
marca**, que es lo que el pedido manda. → **P12-e**
⚠️ **4.3 · LA PREMISA ES FALSA EN SUS DOS MITADES, Y ES MEJOR DE LO QUE EL PEDIDO SUPONE.**
Medido: con los diámetros puestos en los campos de la app, lo que `_vtiQpQs` declara que falta son
**sólo los dos VTI** —ni el diámetro del TSVI ni el del TSVD—, o sea que **el visor SÍ lee los de
la app**; y `medVtiDiametro` escribe a **esos mismos campos**. El pasaje es **bidireccional por un
dueño único**, que son los campos del informe. **No se cambia nada.** → **P12-f**
**4.4 · la lista exacta de los rojos** está más abajo, en la línea base de esta tanda.

**COBERTURA: SEIS casos nuevos, TC-1017 a TC-1022**, uno por corrección, y los seis caen
**0/6 contra `921b72b`** con el mismo archivo de casos y sólo el `index.html` distinto, verificado
en un worktree, **por sus CONDICIONES y NINGUNO por excepción**. Cada rojo nombra su causa: los
tres primitivos que no existen y los nativos que **sí** se llaman; la región que vuelve con nueve
campos y la base en **NaN** con el VTI en «43,2042 vs null»; las tres imágenes **todavía en el
puente** sin quedar marcadas; el botón **sin el `(0)`**; la receta que no existe; y la flecha
diciendo **«arriba / arriba»** en los dos lados, que es el defecto del médico reproducido en un
caso. **Los controles pasan en los DOS árboles** —no aparecen entre los rojos— y eso es lo que
prueba que las sondas distinguen escenarios en vez de decir que sí a todo.

⚠️ **TRES TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave dentro de mis propios comentarios**
en el cuerpo de un caso, por trigésima segunda tanda seguida: **seis** veces, y lo que las cazó
fue el **guardián de `scripts/_insertar_p12.py`**, que las cuenta y **aborta antes de tocar el
runner** — abortó de verdad. (2) **Una medición sobre un denominador vacío**: la primera corrida de
la sonda de la TAREA 2 dio `vinculado:false` y midió **nada** —el conector falso se controla por
`/_control` y la vinculación necesita el código en su campo más `clnkVincular()`, porque el token
es de EcoSmart y `vinculado:true` del falso no alcanza—. (3) **Un parámetro que el falso no
nombra así**: el token vive en `ett_ceibolink_token` y no en `ett_clnk_token`, así que el
inventario del puente volvía `null` y `repesBorradas` se calculaba sobre una lista vacía, que se
lee igual que «se borraron».

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por vigésima tanda
seguida, y se declara en vez de dejarlo pasar: la orden no la pedía y el presupuesto se fue en las
cuatro tareas y su verificación. Este archivo pesa más de 620 KB.

⚠️ **Y LA PRIMERA PASADA COMPLETA DESTAPÓ QUE LA CONVERSIÓN DE LA TAREA 1 ROMPÍA TREINTA CASOS
MADUROS Y COLGABA TRES LOTES.** Dio **949 de 1030 ejecutados** con **37 rojos** y los lotes **4, 17
y 18 cortados por tiempo** a los 900 s: TC-238, TC-879 y TC-964 esperaban una promesa que **sólo un
clic resuelve**, así que no salían rojos —cortaban su lote y dejaban **81 casos sin ejecutar**—. La
causa de los otros treinta es una sola y está medida: medían lo que el médico LEE sustituyendo
`window.alert`, `window.confirm` o `window.prompt` —en esta batería hay **246**, **239** y **46**
sustituciones— y en los tres flujos convertidos esos nativos ya no se llaman nunca.
Lo cierra un **puente en el arnés** —`__t.propPuenteOn()`, armado por omisión en el reset del
runner— que **envuelve** las tres funciones de la app y le pasa su texto al nativo que el caso tenga
sustituido en ese momento, devolviendo lo que ése devuelve. Así los 246 siguen midiendo por donde
siempre midieron y **no se tocó una sola de sus condiciones**. Es la generalización de `ec5Auto`.
⚠️ **Y ENVUELVE LAS FUNCIONES EN VEZ DE MIRAR EL DOM, que fue el primer intento y sólo arregló la
mitad**: un vigía que sondea cada 40 ms contesta **después** de la parte sincrónica del caso, y la
mayoría lee lo que el aviso dijo **en la línea siguiente** —con el nativo eso funcionaba porque
`alert` es sincrónico—. Medido sobre los mismos treinta: con el vigía **15 de 30**; con el
envoltorio, los **30**. Sólo funciona porque las tres son **declaraciones de función** de nivel
superior, o sea propiedades de `window`: con un `const` no lo habría hecho.
**Lo que cuesta, declarado**: en esos 246 casos la batería ya **no distingue** si el mensaje salió
de un cartel propio o de un nativo. Lo que lo guarda es **TC-1017**, que desarma el puente y exige
que los tres carteles propios existan y que los nativos **no se llamen nunca**; los otros cinco que
los manejan por gesto —TC-1021, TC-980, TC-990, TC-991 y TC-992— lo desarman también.

**SEIS CASOS ADAPTADOS, NINGUNO AFLOJADO Y DOS MÁS FUERTES.** **TC-856** y **TC-860** porque el
aviso dejó de ser un `alert` de una oración y el nombre del ajuste se mudó al título, con el cuerpo
diciendo «con esa opción **APAGADA**» —en femenino, porque concuerda con «opción»—: las dos pasan a
exigir **las dos mitades**, y a TC-860 se le agrega la exigencia de que NOMBRE el ajuste, que antes
no pedía. **TC-256**, **TC-264**, **TC-250** y **TC-251** porque `dopCorregir`, `d2Corregir` y
`_dopLimpiarConfirmar` pasaron a **escribir en un microturno** y esos casos leían la fila en la
línea siguiente. ⚠️ **Ningún llamador de la app depende de que fueran sincrónicas**, y está
medido: los cinco sitios que las llaman son gestos y ninguno lee lo que devuelven.
Y **TC-890 INVERTIDO**, que es consecuencia autorizada de la TAREA 3.3: afirmaba la instrucción de
MEDIR-3 —«marcá dos puntos del eje»— y hoy exige la frase nueva **y** que la vieja ya no esté, así
que falla por los dos lados.

**LÍNEA BASE AL CIERRE: suite 1023/1030**, en **DIECINUEVE** lotes cubriendo los **1030 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el árbol sellado, con los **1030 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`ae874798`), el pendrive `DISK_IMG` verificado **veintiuna** veces leyendo DICOMDIR con sus **343**
archivos de `GEMS_IMG`, **ningún lote cortado por tiempo** y **ningún archivo del repositorio
tocado mientras corría**.
Los **SIETE** rojos son **TC-376**, **TC-406**, **TC-557**, **TC-562**, **TC-706** y **TC-899**, los
seis que esta casa declara, más **TC-227**, que **no estaba en ninguna lista** y queda
caracterizado: falla **idéntico contra `921b72b`** —mismo lote, mismo archivo de casos, sólo el
`index.html` distinto, **54/55 de los dos lados** y las **mismas cinco condiciones** con su
denominador en falso, «la captura no produjo una imagen»—, así que es **preexistente**.
**La pasada dio 1022/1030 con ocho**, y el octavo era **TC-890**, que era mío: **su lote, el 17, se
rehizo entero con el archivo de casos final y dio 54/55** —el único rojo es TC-899, declarado, que
pasa aislado— con el md5 del árbol idéntico al abrir y al cerrar. No se rehizo la pasada completa y
se declara con su motivo: **`index.html` no cambió** y lo único que se movió fue el archivo de
casos, que es el mismo criterio con que la 3A, el prompt 4, P9 y P10 no rehicieron la suya.
**Y los seis casos nuevos vuelven a caer 0/6 contra `921b72b` con el archivo de casos FINAL**, por
condiciones y ninguno por excepción.

**CHROME Y WEBKIT COINCIDEN EN LOS OCHO CRUCES** (dos motores × 1440 y 1280 px × los dos temas
**reales**, puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda), con **UNA sola
firma de valores por (ancho, tema) e idéntica entre motores** y **CERO errores de consola y de
página en los dos**: el aviso con **un** botón de **44 px** enfocado en «Entendido» y su tarjeta de
360×129 dentro de la pantalla; la pregunta con **dos** de 44, **«Cancelar» primero y enfocado** y el
botón del sí **azul** —la decisión del cuarto argumento—; el cuadro que pide un valor con su campo
**sin `id`**, enfocado, su valor inicial y el botón **aceptando el vacío**; la escala con **13
campos y base 600 antes y después**, velocidad y tiempo medibles de los dos lados y la flecha
**↑ arriba / ↓ abajo**; los cinco textos de la receta y del «qué hacer»; el botón diciendo
**«✅ Agregar sólo las nuevas (0)»** con `disabled`, **opacidad 0,45** y su motivo en el título,
con el segundo botón **sin** apagar; **cero** carteles abiertos al cerrar y **cero** desplazamiento
horizontal.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.
⚠️ **Y LOS 109 IDS DUPLICADOS DEL DOCUMENTO SON PREEXISTENTES**: el mismo **109** en los ocho
cruces de los **DOS** árboles, con el detector de dos árboles diciendo **NO** en `921b72b` y **SÍ**
en el vivo. Lo que los tres carteles de P12 garantizan es que **no agregan ninguno** —ninguno de
sus nodos lleva `id`—, que es otra cosa; el comentario de la sonda afirmaba «cero» y queda
corregido.

Lo declarado, en **P12-a** a **P12-i**; el mapa, en
`docs/mapa/p12-carteles-escala-repetidas.md`; el censo de los 41 diálogos que quedan, en
`docs/CENSO_DIALOGOS_P12.md`; las fichas de los seis casos, en `docs/mapa/tests-fichas-1017.md`;
la guía manual para la Mac y para Windows, en `docs/GUIA_PRUEBA_P12.md` (**15** pasos); las
sondas, en `scripts/_probe_p12_0.mjs` (la línea base del viaje), `scripts/_probe_p12_vti.mjs` (el
VTI de punta a punta), `scripts/_probe_p12_t2.mjs` (la TAREA 2 contra el conector falso),
`scripts/_probe_p12_t4.mjs` (la flecha) y `scripts/_probe_p12_t42.mjs` (4.2 y 4.3); el insertador
con su guardián, en `scripts/_insertar_p12.py`; la sonda de dos motores, en
`scripts/_probe_p12dos.mjs` con su cuerpo aparte; el corredor de lotes, en
`scripts/_lotes_p12.sh`, que gana el rótulo de su tanda y la corrección de su línea de rojos
—el `sed` heredado la imprimía EN BLANCO, porque las líneas arrancan con dos espacios—.

**La tanda P11 (2026-11-22) — los dos tamaños del visor, el teclado y las medidas por cuadro.**
TRES tareas (la 3 era sólo reportar) y CUATRO commits. Sello **`v20261122-1044`**, md5
**`0de4570e`**, **192.021** líneas. Línea base **`1d7caeb`**, el cierre de la tanda P10.
**Sin push: lo corre Maicol.** **El puente CeiboLink NO se tocó**, y ningún punto lo necesitaba.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Y **CERO**
`<input>`, `<select>` y `<textarea>` nuevos en el marcado —el único `<input` del diff está dentro
de un **comentario**—, que deja todo esto fuera del censo del estudio y del Excel **por
construcción**: cero campos guardados nuevos y las **457** columnas quietas.

⚠️ **LAS CINCO COSAS QUE SE ENCONTRARON MIDIENDO, ANTES DE TOCAR UNA LÍNEA**, y dos de ellas
cambiaron qué había que hacer. La sonda es `scripts/_probe_p11_0.mjs`, y lo primero que hizo fue
corregir su propia medición: **con 900 px de alto en los tres anchos la imagen queda SIEMPRE
acotada por la altura y el ancho de sobra parece imposible de usar** — un monitor de 2560 es de
1440 de alto, no de 900. Con el alto real de cada pantalla:

1. **LA IMAGEN NO CRECÍA, Y LA CAUSA ES ESTRUCTURAL.** El tope del alto vivía en el **canvas**, y
   un canvas es un elemento **reemplazado**: un tope sólo puede **ACHICARLO**, porque su tamaño de
   partida es el del mapa de bits. Con la caja más grande que la imagen el navegador la deja como
   está. Medido: a 1920×1080 y a 2560×1440 la imagen salía en sus **1016×708** con **422** y
   **962 px de negro al costado**, o sea el **40 % del ancho** de la pantalla y el **49 % del
   alto**. Eso es, literalmente, «la imagen queda chica con mucho espacio vacío».
2. **EL ALTO DISPONIBLE VIVÍA ESCRITO EN CUATRO LUGARES CON TRES VALORES DISTINTOS**: `66vh` en
   el estilo en línea del canvas, `56vh` **dos veces** dentro de `_cineRecorteAplicar` —el camino
   CON recorte— y `calc(94vh - 190px)` en la media query. Con tres valores, **cuánto medía la
   imagen dependía de si el recorte había llegado**.
3. **EN PANTALLA COMPLETA EL MODAL SE DESPLAZABA 114 px** a 1440×900: el reproductor quedaba
   **abajo del borde** de la pantalla.
4. **Esc CERRABA EL VISOR** estando maximizado —el oyente genérico del bloque de accesibilidad
   busca el diálogo modal visible y le aprieta el botón cuyo texto empareje `/cerrar|✕/`, y
   `#cine-ov` lleva `role=dialog` y `aria-modal` porque ese mismo bloque se los pone— y encima
   dejaba la clase `cine-max` puesta, así que **el visor siguiente abría maximizado** sin que
   nadie lo hubiera pedido.
5. **LAS FLECHAS DEL TECLADO NO FUNCIONABAN NUNCA, y es peor que lo reportado.** No había **un
   solo `keydown`** para el visor en todo el archivo: «funcionaban» porque el deslizador es un
   `<input type="range">` y el navegador se las atiende **cuando está enfocado**. Medido con
   teclado de verdad: **recién abierto el visor el foco está en el `BODY` y la flecha NO movía el
   cuadro**, ni antes de medir, ni después, ni después de reproducir; sólo con el deslizador
   enfocado pasaba del cuadro 2 al 3.

**TAREA 1 · LOS DOS TAMAÑOS.** `--cine-imgh` pasa a ser el **dueño único** del alto disponible y
el **ENVOLTORIO** (`cine-recorte`) pasa a ser la caja de encaje en los **dos** caminos de
`_cineRecorteAplicar`: `width:100%` acotado por la variable y por la proporción, con
`aspect-ratio`, y el canvas la **llena**. Así crece y así se achica, con un solo número y sin
inventar ninguno.
⚠️ **Y NO SE TOCA NADA DE LA MEDICIÓN, que es la invariante del módulo**: el canvas sigue midiendo
`cols × filas` en **píxeles de imagen** —no se escribe `cv.width` ni `cv.height`—, `_medPunto`
divide por `cv.width / r.width` y `_medPintar` calza el overlay contra la caja medida. Una escala
uniforme, hacia arriba o hacia abajo, es transparente para las dos. **Y la precisión del clic
MEJORA**: con la imagen más grande, un píxel de pantalla cubre menos imagen.
**Lo medido**, Chrome, los tres tamaños con su alto real:

| | antes | después |
|---|---|---|
| Normal 1440×900 | 941×656 | 941×656 (ahí ya llenaba) |
| Normal 1920×1080 | 1016×708 · negro 422 | **1184×825** · negro 254 |
| Normal 2560×1440 | 1016×708 (40 %×49 %) | **1670×1164** (65 %×81 %) |
| Completa 1440×900 | 1016×708 · desplaza 114 | **1018×709** · desplaza **0** |
| Completa 1920×1080 | 1016×708 (53 %×66 %) | **1325×923** (69 %×86 %) |
| Completa 2560×1440 | 1016×708 (40 %×49 %) | **1841×1283** (72 %×89 %) |

⚠️ **ESO REVIERTE M3-c POR ORDEN EXPRESA, y queda declarado en P11-a**: MEDIR-3 decidió que una
imagen más chica que la caja **no** se amplía, y el punto 1.2 pide lo contrario con todas las
letras. El costo es que una imagen chica se ve interpolada; lo que **no** cuesta es precisión.

**1.2 · PANTALLA COMPLETA.** La reserva baja de 190 a **157 px**, que es la suma **medida** de lo
que queda alrededor de la imagen una vez que la barra y el «Capturar» se mudan a la columna, el
encabezado de la vista y la línea de ayuda se esconden y el bloque de calculados se va a la
columna (`_vSlotSync`). **Desplazamiento CERO en los tres tamaños.** La columna queda **pegada a
la derecha, estática y sin solapar un píxel** de la imagen —medido: solape 0— y gana un
**interruptor** (`cinePanelToggle`, clase `cine-sinpanel`) que la esconde **sin tocar `medOn`**:
se sigue midiendo, con la herramienta elegida, lo medido intacto y el canvas de trazos con su
oyente.
⚠️ **EL INTERRUPTOR VIVE SOBRE LA IMAGEN Y NO DENTRO DE LA COLUMNA**, y es la única forma de que
la columna se pueda **volver** a mostrar: un botón metido adentro de lo que se esconde se esconde
con ello. El punto 1.4 no lo enumera; se declara en **P11-e**.

**1.3 y 1.4 · UNA COLUMNA CON DOS VISTAS, Y LA BARRA A LA COLUMNA.** `_vMaxSync` es el dueño único
de las cuatro mudanzas, y **ninguna reemite un nodo**: viaja el MISMO elemento, con su id, sus
oyentes y lo que el médico tenga tipeado. La barra va a `cine-barra-slot` de **su** columna,
«Capturar» al racimo de **su** imagen, el botón de tamaño al racimo de la vista con **foco**, y la
columna de la vista **sin** foco se esconde.
⚠️ **«ACTIVA» NO SE PODÍA SABER, y por eso hay `_vFoco`**: `_V` es transitorio —`_vCon` repone la
anterior en su `finally`— así que fuera de un gesto vale siempre `_vistaA`. El foco lo escribe un
**`pointerdown`** sobre el panel, que es el gesto real: un clic que arranca un trazado no llega
nunca a `click`. Falla **abierto**: sin foco anotado es la A, que es lo de hoy.
⚠️ **Y «CAPTURAR» VUELVE A SU LUGAR Y NO AL FINAL**: se inserta **antes de `cine-cerrar-v`**, que
es su vecino de siempre, porque el orden de la barra lo miden tres casos del suite.

**1.5 · LOS BOTONCITOS PEGADOS A LA IMAGEN.** Tres racimos **dentro de `cine-recorte`**: arriba a
la derecha el tamaño —ahí se **MUDA** `cine-maxi`, no hay botón nuevo: dos botones para la misma
acción dejarían dos `aria-pressed` que pueden discrepar— y el interruptor de la columna; abajo a
la derecha **cuadro anterior y siguiente**; abajo a la izquierda, «Capturar» en pantalla completa.
Se ven de **26 px** y se tocan en **44**, la receta de PANT-2, con fondo negro semitransparente
porque se pintan **encima de la ecografía**, que no cambia de color con el tema de la app.
⚠️ **VAN DENTRO DEL RECORTE Y NO DEL LIENZO**, y es lo único que los deja «pegados a la imagen»:
el lienzo es la **columna** y es más ancho que la imagen —990 contra 941 a 1440 px, 1978 contra
1016 a 2560—, así que un racimo anclado ahí queda flotando en el negro. **El precio, declarado en
P11-d**: los tres cuadrados de 44 px son área de botón y no de medición mientras se mide. Son las
esquinas.
⚠️ **Y `cineCuadro` ES NUEVA Y NO ES `cineLoop`**: mueve el **cuadro** dentro del cineloop abierto,
no el cineloop de la importación, y **ACOTA** en vez de dar la vuelta — el médico busca la
telediástole y la telesístole, y saltar del último al primero le hace perder el que estaba mirando.

**1.6 · Esc SALE DEL TAMAÑO.** El oyente va en **CAPTURA** y no en burbuja, y es la única forma: el
genérico del bloque de accesibilidad es de burbuja y está registrado en el arranque de la app, o
sea ANTES. Y por eso hay que **cederle el paso a lo que esté encima**: `_cineCapaEncima()` pregunta
por la capa, y falla **cerrado**.
⚠️ **EL CULPABLE QUE ENCONTRÓ MEDIR FUE `#toast`.** La primera guarda preguntaba por cualquier cosa
fija y visible por encima de la capa 400: el toast vive en la **999**, es `position:fixed`, está
**siempre** en el documento y conserva su caja medible aunque no muestre nada. Con el toast
contando como «capa encima», Escape **NUNCA** salía de pantalla completa y el arreglo no hacía
nada. Hoy la guarda exige que la capa **CUBRA la pantalla**, que es lo que un cartel que tapa
hace y un toast no. **En tamaño Normal no cambia nada**: ahí Escape sigue cerrando el visor.
**Medido:** el primer Esc restaura, deja el visor abierto y las medidas y sus milímetros
**idénticos**; el segundo cierra.

**TAREA 2.1 · LAS FLECHAS, ARREGLADAS DE RAÍZ.** Un oyente de `keydown` en el **DOCUMENTO** —no en
el overlay: al abrir, el foco está en el `body`, que no es su descendiente— que mueve el cuadro de
la vista con foco. **De raíz** quiere decir sin devolverle el foco al deslizador a escondidas, que
era el otro arreglo posible y deja la tecla atada a que nadie más tome el foco. Cede en **cuatro**
casos: una capa que tape la pantalla, un evento **ya atendido** (`defaultPrevented`, que es el caso
del **deslizador** y sin eso el cuadro avanzaría **DOS** veces por tecla), el foco en un campo de
texto o un desplegable, y las teclas con modificador. **Medido con teclado real, los seis
escenarios**: recién abierto 0→1; después de medir 1→2; después de reproducir 0→1; con el
deslizador enfocado 1→2, **UN** paso y no dos; con el campo de la etiqueta enfocado **no se mueve**;
ArrowLeft 2→1.

**TAREA 2.2 · LAS MEDIDAS QUEDAN ATADAS A SU CUADRO.** `medPorCuadro` las guarda por cineloop y
cuadro, con la clave `<loop>:<cuadro>`. El observador de `#cine-num` llama a `_medCuadroCambio`,
que **guarda** lo del cuadro que se deja, llama a `medReset` y **repone** lo de este cuadro.
⚠️ **`medReset` NO SE TOCA, y es deliberado**: la llaman **diecinueve** casos del suite para armar
sus escenas y además sigue siendo el reseteo correcto. Reusarla es lo que hace que las sesiones de
Simpson, strain, LARS y VD sigan avisando **exactamente igual**: esa lógica vive en un solo lugar.
**NO entran al almacén** la línea de **calibración** —es de la imagen, no del cuadro— ni las dos
**áreas del VD**, que sobreviven al cambio de cuadro desde MEDIR-5 (A8) porque el FAC se mide en
dos cuadros; las dos las conserva `medReset`, así que alcanza con no duplicarlas. Un cuadro sin
nada medido **no deja entrada**. Se suelta al cambiar de imagen, al apagar la medición y al cerrar.
**Medido:** 100,23 mm en el cuadro 0 → al 3 queda vacío con la clave `0:0` guardada → 200,08 en el
3 → al volver al 0 reaparece **sólo** la de 100,23 → al volver al 3 **sólo** la de 200,08 → cambiar
de imagen suelta el almacén.

**TAREA 2.3 · EL SIMPSON SIN EL CONTORNO DE AYUDA.** `_medPintar` dibujaba el contorno confirmado
de la fase **CONTRARIA** a la que toca, y al confirmar la diástole `_simpAceptar` da vuelta la fase
a sístole y pone `ocultar` en falso: el contorno de la diástole quedaba pintado en verde mientras
el médico empezaba la sístole. Hoy se dibuja **sólo** `_simp.pendiente`.
**Medido por PÍXELES y con su control positivo**: en la escena exacta la línea base pinta **4235
px** de tinta y este árbol **CERO**; con un trazado pendiente los dos pintan 4235, que es el
denominador que prueba que la sonda ve un contorno cuando hay uno. **Cero cálculos movidos**: los
confirmados siguen en `_simp.pares`.

**TAREA 3 · SÓLO REPORTAR, Y LAS DOS COSAS QUEDARON MEDIDAS.** **3.1**: «+ Vista» pide el estudio
guardado porque su lista sale de `CeiboCine.listar(uuid)`, o sea del **disco del estudio**, y sin
uuid no hay nada que listar; permitirlo cuesta una **segunda fuente** —los loops en memoria—, una
miniatura **sin** `poster` y un camino de apertura propio: 60 a 80 líneas más su caso → **P11-f**,
**no se tocó**. **3.2**: el **modo mínimo YA ESTÁ HECHO** desde el 2026-10-01 (clase `cine-min`,
derivada de `medOn`), y medido al abrir el visor hay **nueve** controles a la vista que pasan a
**29** al tocar «Medir»; **no choca** con este diseño, porque lo que P11 pone sobre la imagen es
navegación y tamaño, no medición → **P11-g**, **no se tocó**.

⚠️ **UN DEFECTO REAL DE ESTA TANDA, DESTAPADO POR SUS PROPIOS CASOS Y CORREGIDO (P11-h).** Desde el
punto 1.5 `cine-maxi` **vive dentro del panel** de la vista con foco, y `vistaCerrarUna` quita ese
panel: **se lo llevaba puesto** y el visor quedaba sin forma de cambiar de tamaño hasta cerrarlo y
volver a abrirlo. Hoy `_vMaxSync` corre **antes** del `removeChild`.

**COBERTURA: OCHO casos nuevos, TC-1009 a TC-1016**, uno por punto, y los ocho caen **0/8 contra
`1d7caeb`** con el mismo archivo de casos y sólo el `index.html` distinto, **por sus condiciones y
NINGUNO por excepción** — eso último costó tres guardas, porque contra la línea base `cine-pan`,
los racimos y el accesor `_medPorCuadro` no existen. **DOS casos adaptados, TC-250 y TC-257**, los
dos por la misma causa del navegador: `MouseEventInit.clientX` está declarado `long`, así que un
clic sintético **se trunca** al píxel de pantalla entero, y con la imagen llenando su caja un píxel
de pantalla ya no es un píxel de imagen. TC-257 pasa a clickear en píxeles de **imagen** —la
inversa exacta de `_medPunto`— y a tolerar 0,3 mm; TC-250 cambia una **igualdad exacta de
flotantes** por una tolerancia. Declarados en **P11-b**.

**LÍNEA BASE AL CIERRE: suite 1017/1024**, en **DIECINUEVE** lotes cubriendo los **1024 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada
sobre el árbol sellado, con los **1024 ejecutados**, el md5 de `index.html` **idéntico** antes y
después (`0de4570e`), el pendrive `DISK_IMG` verificado **veintiuna** veces leyendo DICOMDIR con
sus **343** archivos de `GEMS_IMG`, **ningún lote cortado por tiempo** y **ningún archivo del
repositorio tocado mientras corría** —el sello y los documentos se escribieron ANTES, que es la
lección que PANT-20 y el cierre de P6-j pagaron con TC-753 en rojo con razón—.

**Los SIETE rojos, y NINGUNO es de esta tanda**, medido de las dos formas que esta casa manda:

- **TC-376, TC-406 y TC-551** fallan **idénticos contra `1d7caeb`** con el mismo archivo de casos
  y sólo el `index.html` distinto. Los dos primeros son los «de siempre»; el tercero es el que
  **COR-f** declara —mide el chorro de la orejuela sin pausar la animación—.
- **TC-557, TC-562, TC-706 y TC-899** son **sensibilidad de lote** y los cuatro **pasan en una
  selección chica**: los cuatro ya están declarados —TC-557 en `TGA-h`, TC-562 y TC-706 entre los
  cinco intermitentes que MEDIR-5 declara, y TC-899 con la nota de P10 de que falla igual contra
  la base—.
- **TC-182, TC-889 y TC-903**, los otros tres intermitentes declarados, salieron **VERDES**.

**Los ocho casos nuevos y los dos adaptados, en verde.**

**CHROME Y WEBKIT COINCIDEN EN LOS DOCE CRUCES** (dos motores × 1440×900, 1920×1080 y 2560×1440 ×
los dos temas **reales**, puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda),
con **UNA sola combinación de valores por tamaño** e idéntica entre motores: la imagen en
**941×656 / 1184×825 / 1670×1164** en Normal y **1018×709 / 1325×923 / 1841×1283** en pantalla
completa, **desplazamiento del modal CERO** en los doce, **solape de la columna sobre la imagen
CERO**, la barra en la columna, «Capturar» y el botón de tamaño sobre la imagen, el **milímetro
guardado idéntico** al cambiar de tamaño, el primer Esc **saliendo del tamaño sin cerrar**, las dos
vistas con **UNA** columna que **sigue al foco**, **cero ids duplicados** y **CERO errores de
consola y de página en los dos motores**.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.**
**17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta.

⚠️ **DOS TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave dentro de mis propios comentarios**
en el cuerpo de un caso, por trigésima primera tanda seguida: **cinco** veces. Lo que lo previene
es el guardián que cuenta los acentos graves del cuerpo de cada caso y exige **dos** antes de
insertar — y que abortó una inserción. (2) **Una colisión de nombres entre una función y un accesor
de la vista**: `_medCuadroClave` era a la vez el accesor que el MAPA de `_vNueva` define con
`Object.defineProperty` y el nombre de la función que calcula la clave, o sea **dos dueños de la
misma propiedad de `window`**. La función pasó a `_medClaveCuadro`.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por decimonovena tanda
seguida, y se declara en vez de dejarlo pasar: la orden no la pedía y el presupuesto se fue en las
tres tareas y su verificación. Este archivo pesa más de 600 KB.

Lo declarado, en **P11-a** a **P11-i**; el mapa, en `docs/mapa/p11-visor-tamanios-cuadros.md`; las
fichas de los ocho casos, en `docs/mapa/tests-fichas-1009.md`; la guía manual para la Mac y para
Windows, en `docs/GUIA_PRUEBA_P11.md` (**43** pasos); las sondas, en `scripts/_probe_p11_0.mjs`
(la línea base), `scripts/_probe_p11a.mjs` (la tarea 1 en dos motores), `scripts/_probe_p11b.mjs`
(las flechas con teclado real y las medidas por cuadro) y `scripts/_probe_p11c.mjs` (el contorno
del Simpson, por píxeles); el corredor de lotes, en `scripts/_lotes_p11.sh`.

**La tanda P10 (2026-11-21) — la escala de velocidad de un Doppler espectral.** DOS tareas,
CINCO commits. Sello **`v20261121-2349`**, md5 **`7edbbe06`**, **191.470** líneas. Línea base
**`13af3de`**, el cierre de la tanda P9. **Sin push: lo corre Maicol.** **El puente NO se tocó**,
y ningún punto lo necesitaba.

⚠️ **EL DEFECTO ERA LA LÍNEA DE CERO, Y ESTO CORRIGE A P8-a.** Un PW de TSVI del VINNO daba
**VTI 136,7 cm y Vmax 5,06 m/s** contra los **21,66 cm** del ecógrafo. `_dcmImgVelocidadEn` leía
**`ReferencePixelY0` (0018,6022) como una fila ABSOLUTA de la imagen**, y el estándar dice que es
un desplazamiento **RELATIVO a `RegionLocationMinY0` (0018,601A)** — PS3.3 C.8.5.5, aclarado por
el Supplement 84 (2004); para una región Doppler ese píxel **es** la línea de cero velocidad.
**P8-a había descartado el eje de velocidad** con este argumento: «como el panel publica además
la Vmax y el médico no la reportó mal, la escala de velocidad está bien». Esa premisa cayó, y con
ella sus dos candidatas —trazo de varios latidos y `PhysicalDeltaX` del VINNO—, porque **las dos
exigen que el eje del tiempo esté mal y los 305 ms son plausibles**.

**LA MEDICIÓN QUE LO DECIDE**, con `scripts/_probe_p10regs.mjs` sobre el pendrive (solo lectura):
320 archivos **GE Vivid iq**, **484 regiones**, **138 con el eje Y en cm/s**.

| | lectura **RELATIVA** (la del estándar) | lectura **ABSOLUTA** (la de la app hasta hoy) |
|---|---|---|
| `ry0` cae dentro del recuadro | **138 / 138** | 71 / 138 |
| el cero de velocidad cae dentro del recuadro | **138 / 138** | 71 / 138 |
| `rx0` cae en un borde del recuadro | **97 / 138** (el ancho exacto) | 0 / 138 |

Y un caso que lo decide **solo, sin estadística**: un **Doppler tisular** del pendrive
(`dy = −0,1119`) da **±25 cm/s con la base centrada** leído relativo, y **0 a −49 cm/s con la base
pegada al borde de arriba** leído absoluto — ahí la e′ y la a′ **no se podrían medir**. Ningún
equipo dibuja un tisular así.

**QUÉ AFECTABA**: un **offset constante de `y0 · dy` cm/s en TODA velocidad del visor**, que
arrastraba la Vmax, los dos gradientes —`4V²`, o sea el error entra **al cuadrado**—, el VTI
(`offset × tiempo`) y la línea punteada que el visor dibuja hasta la base. En este pendrive va de
**22,8 a 292,1 cm/s, mediana 110,1 (1,1 m/s)**. **NO afectaba el eje del tiempo** —`_dcmImgMsEntre`
usa una **diferencia** y el píxel de referencia se cancela— ni las distancias 2D.

**LA CUENTA DEL CASO CIERRA, Y LA REPRODUCCIÓN TAMBIÉN.** Con el tiempo intacto,
`136,7 = 21,66 + C·0,305` → **C = 377 cm/s**, y entonces `Vmax_real = 1,29 m/s` con velocidad
media 0,71 → **media/pico = 0,55**, la forma típica de una envolvente de tracto de salida. La
hipótesis de «escala mal leída por 6,31×» daría **media/pico 0,885**, una envolvente casi cuadrada
que no existe. Reproducido en el navegador con un recuadro que arranca en la fila 400 con
`dy = −0,9425` y una envolvente de un latido de esa forma: **lectura vieja 136,9 cm, 5,06 m/s y
306 ms** —el médico reportó 136,7 / 5,06 / 305— y **lectura nueva 21,73 cm**, contra los **21,66**
del equipo: un **0,3 %**.

**2.1 · `_dcmImgBaseY(r)` ES EL DUEÑO ÚNICO DE LA FILA DEL CERO** y devuelve `y0 + ry0`. Lo leen
`_dcmImgVelocidadEn`, el chequeo de coherencia y la fila que el visor guarda para dibujar la línea
hasta la base — con la cuenta escrita en tres lugares, el día que cambie uno de los tres queda
viejo, y **el dibujo confirmaría el error en vez de delatarlo**. `_dcmImgRegionVelocidad` exige
además `isFinite(r.y0)`: sin ella, un archivo roto que omita ese tag (Tipo 1, obligatorio) caería
en una fila cero corrida por el alto entero del recuadro en vez de en «acá no se mide velocidad».

**2.2 · EL CHEQUEO DE COHERENCIA ES EL DETECTOR DE ESTA MISMA CLASE DE DEFECTO.**
`_dcmImgEscalaVelDudosa(r)` avisa cuando el cero que declara el archivo cae **fuera del recuadro
del trazo**: con la lectura vieja disparaba en **67 de 138** regiones del pendrive y en el caso del
VINNO; con la corregida, en **NINGUNA de las 138**.
⚠️ **AVISA Y NO RECHAZA**, y es deliberado: un equipo **puede** correr la base fuera del recuadro
para ganar rango en un flujo de un solo sentido, y ahí sería un falso positivo. Rechazar le
sacaría al médico una medición buena; avisar le deja el número, la marca por fila y el camino a
calibrar a mano, que es lo que el pedido pide. Declarado en **P10-f**.
Y el mensaje de la **banda de VTI (0,5–150 cm, que NO se movió)** pasa a nombrar la escala y a
ofrecer calibrarla: antes mandaba a revisar el trazo y nada más, y la mitad de las veces el trazo
está bien y lo que está mal es el eje.

**2.3 · LA CALIBRACIÓN MANUAL SALE DEL `prompt` NATIVO.** Se retiran el `prompt` y los tres
`alert` de ese camino. En su lugar, **tres cuadros propios** con el molde de `_medCalPedirMm`
—se crean y se destruyen, Escape cortado **en captura**, todo por `textContent`—:
`_medCalPedirVel(cual)` (devuelve cm/s o `null`), `_medEscalaCartel(motivo)` y
`_medAviso(titulo, texto)`.
⚠️ **LOS DOS ÚLTIMOS NO DEVUELVEN UNA PROMESA, a propósito**: la medición ya está hecha y guardada
cuando salen. Una promesa que sólo un clic resuelve es lo que colgó la pasada de la tanda EQ hora
y media en el lote 18.
⚠️ **`_medVelClic` PASA A `async`, Y ESO TRAE LA TRAMPA DE `_vBind`**: la vista se captura ANTES
del `await` y se vuelve a entrar en ella con `_vCon`, porque su `finally` repone la vista anterior
en cuanto vuelve la parte sincrónica — sin eso, **calibrar en la vista B escribiría en la A**. Con
el `prompt` nativo el problema no existía porque bloqueaba el hilo: es el precio de haberlo
cambiado, y es la misma trampa que `_medClic` y «Listo» del Simpson ya pagaron. Y se vuelve a
mirar `_medCalibrandoVel` **después** del `await`: si la imagen cambió, **falla hacia NO calibrar**.
⚠️ **SE PREGUNTA EL VALOR DE CADA MARCA Y NO «LA DISTANCIA ENTRE LAS DOS»**, que es lo que el
pedido decía, y queda declarado: de dos valores salen la escala **y la posición del cero**, y una
velocidad sin el cero no se puede calcular —no es la diferencia entre dos puntos marcados, es la
altura de **uno** sobre la base—.

**2.5 · LA UNIDAD SE ELIGE Y SE VE.** El cuadro trae un selector **m/s o cm/s** al lado del
número, con m/s por omisión. El `prompt` viejo pedía m/s y nada más, así que quien lee la regla
del equipo en cm/s tenía que dividir de cabeza por 100 — y un error ahí es un **factor 100** en el
VTI. La conversión a cm/s vive en **un solo lugar**. Medido: **1,5 m/s y 150 cm/s dan el mismo
número interno**.
⚠️ **NI EL CAMPO NI EL SELECTOR LLEVAN `id`**, y eso es lo que los deja fuera del censo del
estudio y del Excel **por construcción**: los dos recorren `input[id]` y `select[id]`.

**2.4 · DE DÓNDE SALIÓ LA ESCALA SE DICE SIEMPRE.** Cada fila del panel de VTI publica
**«escala del archivo»**, **«escala vel. a mano»** o **«⚠️ escala dudosa»**. Antes la ausencia de
la marca significaba «del archivo», **y una ausencia no se lee**: una fila sin marca y una fila de
una versión vieja que no la traía se ven igual. Y la procedencia **viaja hasta el botón que carga
los VTI al informe**, que es el último lugar donde el médico la puede ver. `_medCalVelFrase()`
pasa a ser el dueño único de la frase de la escala, que dicen la confirmación del momento y el
panel guía.
⚠️ **LO QUE NO SE HIZO: la calibración NO se guarda con el estudio**, y se declara con su motivo
en **P10-b**. `_medCalibVel` vive en la vista del visor y `medCambioDeImagen` la borra, por diseño
desde MEDIR-1; persistirla exige una **clave estable por imagen**, y el visor abre imágenes por
**cuatro puertas** de las cuales **sólo una** tiene hoy un identificador que llegue a `_cineAbrir`.
Las tres opciones, con lo que cuesta cada una, están en P10-b. **La decisión es del médico.**

**COBERTURA: CINCO casos nuevos, TC-1004 a TC-1008** —escala bien leída sobre las regiones
**reales** del pendrive, escala ausente en sus cuatro formas, unidad en otra escala, calibración
manual, y el caso del VINNO de punta a punta—. **CUATRO de los cinco caen contra `13af3de`** con
el mismo archivo de casos; **TC-1005 pasa en los dos y se declara** (**P10-e**): la app ya
rechazaba sin escala y los dos mensajes ya ofrecían calibrar, así que es una **guarda de
regresión** y no lo que discrimina.
**DOS casos adaptados, los dos con condiciones INVERTIDAS y los dos cayendo contra la línea
base**: **TC-193** (cuatro condiciones nuevas: la fila del cero es `y0 + ry0`, no es la `ry0`
cruda, cae dentro del recuadro, y en la `ry0` cruda la velocidad **ya no** es cero) y **TC-197**
(ocho, entre ellas que el valor se pide con un **cuadro propio** y que `window.prompt` **no se
llama nunca** —espiado—, y que **0 y 50 cm/s** dan la misma escala que 0 y 0,5 m/s daban antes).

⚠️ **TC-187 SALE ROJO Y NO ES DE ESTA TANDA, y está medido**: falla **idéntico** contra `13af3de`
con el mismo archivo de casos y sólo el `index.html` distinto. Es el **P5-a** que esta casa ya
declara, sensible al lote.

**LÍNEA BASE AL CIERRE: suite 1006/1016**, en **DIECINUEVE** lotes cubriendo los **1016 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada
sobre el árbol sellado, con los **1016 ejecutados**, el md5 de `index.html` **idéntico** antes y
después (`7edbbe06`), el pendrive `DISK_IMG` verificado **veintiuna** veces leyendo DICOMDIR con
sus **343** archivos de `GEMS_IMG`, **ningún lote cortado por tiempo** y **ningún archivo del
repositorio tocado mientras corría** —el sello y los documentos se escribieron ANTES, que es la
lección que PANT-20 y el cierre de P6-j pagaron con TC-753 en rojo con razón—.

Los **diez** rojos de esa pasada: **seis conocidos** —TC-182, TC-376, TC-406, TC-551, TC-706 y
TC-889, los dos últimos verdes aislados— y **CUATRO que eran MÍOS, los cuatro del lote 17 y los
cuatro con UNA sola causa**. ⚠️ **TC-890 —el caso de MEDIR-3 de la calibración de velocidad—
sustituía `window.prompt`, que desde esta tanda ya no se llama: el cuadro propio quedaba ABIERTO
esperando un clic, y su overlay es `position:fixed` con `inset:0`, así que tapaba el documento
ENTERO para todos los casos que seguían en su lote.** Eso puso rojos a **TC-905 y TC-939**, los
dos con diagnósticos que no se parecían a la causa —«ninguna opción es alcanzable», «nada bajo el
puntero»— y los dos pasando contra el árbol anterior. Cerrado en **dos** lugares: TC-890 pasa a
manejar el cuadro propio con el gesto real y gana tres condiciones **INVERTIDAS** —que el valor se
pida con un cuadro propio, que `window.prompt` **no** se llame nunca y que no quede ningún cuadro
abierto—, y el **reset del runner** barre los tres cuadros de P10 por sus marcas propias, por si
un caso futuro se olvida.
**Lote 17 rehecho entero con el archivo de casos final: 54/55**, con el md5 del árbol idéntico al
abrir y al cerrar. No se rehizo la pasada completa y se declara con su motivo: **`index.html` no
cambió** y lo único que se movió fue el archivo de casos — el mismo criterio con que la 3A, el
prompt 4 y P9 no rehicieron la suya. **El estado real es 1009/1016.**
⚠️ **EL ROJO QUE QUEDA EN EL LOTE 17 ES TC-899, Y NO ES DE ESTA TANDA, medido de la forma que esta
casa manda**: pasa **1/1 corrido aislado**, y corrido **en su lote contra `13af3de`** —con el
mismo archivo de casos y sólo el `index.html` distinto— **falla igual**. Es uno de los diez de
sensibilidad de lote que MEDIR-5 ya declara.
⚠️ **Y TC-187 SALIÓ VERDE en la pasada**, que es lo que **P5-a** describe: falla con `--solo` por
cuatro condiciones de su primer bloque y en su lote pasa. **TC-903 también salió verde.**

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.**
**17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta.

⚠️ **DOS TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave dentro de mis propios comentarios**,
por trigesimoséptima tanda seguida: **tres** veces en el cuerpo de TC-197, y lo cazó
`node --check`. Los cinco casos nuevos se escribieron en un archivo aparte y los insertó un
guardián que **cuenta** los acentos graves y **aborta** antes de tocar nada. (2) **Una medición
que simulaba la lectura vieja poniendo `y0` en cero**, que movía **también el recuadro** y dejaba
el cero cayendo adentro — o sea que el chequeo decía que no había nada que objetar **sobre el caso
que vino a detectar**. Se simula corriendo la `ry0`, no el recuadro.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por decimoctava tanda
seguida: la orden no la pedía y el presupuesto se fue en las dos tareas y su verificación.

Lo declarado, en **P10-a** a **P10-g** —con **P8-a CERRADO** por esta tanda, y su guarda de
duración y su aviso de trazo rechazado movidos a **P10-c** y **P10-d**—; el mapa, en
`docs/mapa/p10-escala-velocidad.md`; el inventario de la causa, en `docs/INVENTARIO_P10.md`; la
guía manual para la Mac y para Windows, en `docs/GUIA_PRUEBA_P10.md`; las sondas, en
`scripts/_probe_p10regs.mjs` (el censo del pendrive), `scripts/_probe_p10.mjs` (la reproducción
del caso) y `scripts/_probe_p10b.mjs` (los cuadros propios y las marcas).

**La tanda P9 (2026-11-22) — el modelo de imágenes del médico, guardar/reabrir/exportar, los
duplicados y la pantalla.** CUATRO tareas, CUATRO commits (uno por tarea). Sello
**`v20261121-2158`**, md5 **`d6a7d8dd`**, **191.068** líneas. Línea base **`bada886`**, el cierre
de la tanda EQ. **Sin push: lo corre Maicol.** **El puente NO se tocó**, y ningún punto lo
necesitaba.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Y **CERO**
`<input>`, `<select>` y `<textarea>` nuevos, que deja todo esto fuera del censo del estudio y del
Excel **por construcción**: cero campos guardados nuevos y las **457** columnas quietas.

**TAREA 1 · EL MODELO DEL MÉDICO.** Probó el de P8 —una sola grilla con una pastilla por celda— en
Windows y pidió el suyo. **Arriba** «📄 Imágenes que van al PDF» (`#img-pdf-grid`, nueva) y
**abajo** «🗂 Biblioteca de imágenes del estudio». Las dos leen el MISMO `imgSlots` con el MISMO
predicado (`_imgEnPdf`) y las repinta el MISMO dueño (`imgRender`), así que **no pueden decir cosas
distintas**; y la de arriba sale de `infMinCapturas()`, o sea que **ES** la lista de las miniaturas
del Informe por construcción y no por una promesa.
- **La ✕ de ARRIBA sólo saca del PDF** y no pregunta nada; **la de ABAJO elimina**, con cartel
  **propio** que dice la cantidad —se retira el `confirm` nativo por orden expresa— y se lleva
  además el **original DICOM** y el **registro de la tabla de medidas** que cuelguen de esa
  casilla: «de la biblioteca y de todos lados».
- **Lo que el médico pone a mano va TAMBIÉN al PDF**: cuarto origen `'mano'` decidido en la puerta
  **única** (`imgCompressLoad`) y no en cada llamador — el «＋ Agregar imagen», la foto del
  celular, el pegado y el **📄** de una tarjeta de la biblioteca. Todo lo demás sigue naciendo
  fuera. Un video nunca sale, y si se lo arrastra arriba **se lo dice** en vez de no hacer nada.
- **El renglón cuenta «N imágenes fijas y M cines»**: la cuenta de cines la publica la tira —es la
  única que la sabe, lee IndexedDB— y el renglón salió a `imgCuentaPintar` porque la tira **no
  puede llamar a `imgRender`**: hay un `MutationObserver` sobre `#img-grid` que vuelve a disparar la
  tira y las dos se llamarían en círculo.
- ⚠️ **UN SOLO ELEMENTO POR COSA (1.6): la tira pasa a dibujar SOLO lo que NO tiene casilla.** Una
  tabla de medidas aparecía **tres** veces —su casilla, su ficha de slot y su registro de disco— y
  el médico lo reportó con esas tres palabras. El vínculo se sella en `_docId`, que se persiste en
  las **dos** allowlists. Y una fija **sin** casilla ahora dice si trae escala: esa nota se habría
  perdido al dejar de dibujarse las fichas de los slots.
- El clic abre el visor **desde las dos grillas** —un solo envoltorio parametrizado por el
  contenedor, no una copia— y el doble clic marca «ampliada», que ahora **dice la palabra** en las
  dos y no sólo un reborde de color.

**TAREA 2 · UN SOLO DEFECTO EXPLICABA LOS TRES SÍNTOMAS, Y ERA UNA ALLOWLIST CORTA.** El repoblado
de `imgSlots` de la reimpresión —el camino de «Exportar PDF» desde Guardados— copiaba **tres**
campos y tiraba todo lo demás. Como `generarPDFReal` lee el `imgSlots` **vivo**, el PDF de un
estudio guardado salía con **TODAS** las imágenes: `noPdf` no viajaba y `!!undefined` es `false`.
**Medido instrumentando `addImage` y contando sólo las imágenes del caso: 4 de 4 contra `bada886`
y 2 de 4 hoy**, que es lo que el médico marcó. Y no era sólo el PDF: esa ventana deja los slots así
hasta que la restauración los repone, y en el medio el médico puede guardar — ahí `imgPersistir`
escribía en disco slots sin `noPdf` (la decisión de sacar una imagen del papel se perdía **para
siempre**: el 2.2) y sin `_srcKey` (la deduplicación se quedaba sin clave y un reenvío volvía a
entrar entero: el 2.4). Tampoco viajaban `videoId` ni `esquema`: un video se reimprimía como
**foto**. **La allowlist es ahora la misma que la de `imgRestaurar`**, a propósito.
⚠️ **2.5 NO SE REPRODUCE, y se declara en vez de inventar un arreglo** (**P9-a**): TC-996 mide que
el cineloop queda bajo el uuid del estudio, que el **uuid no cambia** al guardar otra vez
—«Sobreescribir» lo conserva— y que la tira lo vuelve a dibujar **sola**. Lo que SÍ se encontró es
el camino silencioso más probable: `_cinePendientesPersistir` vacía la cola **antes** de escribir y
los fallos sólo se publicaban donde nadie los lee; con `n === 0` no salía ni el toast. Hoy lo que
falló **vuelve a la cola** y se avisa con el cartel propio, que no se desvanece.

**TAREA 3 · DUPLICADOS Y CARTEL DE LLEGADA.**
- **3.1** · `_cineClave` —nombre, cuadros, peso y hash de los primeros 4 KB del primer fragmento—
  y se usa en los DOS lugares donde puede entrar un repetido: la **cola** (el puente entrega un
  objeto nuevo por cartel) y el **disco** (el caso del médico: guardar, cerrar, reabrir y
  reenviar). Lo que no se vuelve a escribir **se dice**.
- **3.2** · `ett_clnk_vistas` guarda el **ID DEL PUENTE** y nada más —se deriva del contenido, o
  sea que el mismo archivo reenviado vuelve con el mismo id: es la regla 3.6— con su destino, tope
  de 4.000 y **cero datos del paciente**. La alternativa, comparar el hash de cada imagen de cada
  estudio, obligaría a leer de IndexedDB **todos** los `dataURL` de **todos** los pacientes para
  contestar una pregunta de pantalla: cientos de MB, que es justo el problema del punto 4.1.
- **3.3** · con repetidas el cartel pregunta **qué** agregar —«solo las nuevas (N)» primera,
  «todas igual (M)» y «Descartar»— y después el destino de siempre; con todas repetidas lo dice y
  el primer botón queda **apagado diciendo por qué**. **No** se usa la pregunta anidada que
  espera: al sondeo lo dejaría parado mientras el médico piensa.
- **3.4** · los tres números que el médico leyó **no estaban mal**: la vista previa y la burbuja
  salen de `/v1/imagenes` y el chip del panel de `/v1/estado`, que cuenta **todo**, incluidas las
  de un equipo sin autorizar —que §P8 dice que NO se publican en la lista—. El chip no decía **qué**
  contaba; ahora lo dice. El número no se cambia.
- **3.5** · «Llegó 1 imagen nueva. Hay 3 imágenes esperando.», y el equipo, la hora y la
  aclaración bajan a una segunda línea más chica.

**TAREA 4 · PANTALLA Y MEMORIA.**
- **4.1** · ⚠️ **LA PÁGINA SE CAÍA AL MARCAR TODO Y NO ERA LA MEMORIA DE LOS VIDEOS**:
  `igSelToggle` repinta **la lista entera de Guardados en cada ítem**, así que «☑ Todas» sobre 57
  miniaturas eran **57 repintados completos** —trabajo cuadrático—. Hoy la selección se mueve sin
  tocar el DOM y se repinta **una** vez. Y la **tilde del cineloop**: el bloque del modo elegir
  vivía dentro de `igImgAdornar`, **que la celda de un cineloop nunca llama** —esa rama vuelve
  antes—, así que se podía elegir y no mostraba la marca: «Marcadas 57 de 57» con veintidós sin
  marca. Salió a `igSelAdornar` y la llaman las dos ramas. El póster pasa a pintarse **en
  diferido**, por el mismo dueño que las fijas.
- **4.2** · el panel no se refrescaba tras un gesto por la **regla 1 de la tanda EQ** (con el foco
  adentro de la tarjeta no se repinta): después de «Guardar apodo» el foco está en el **botón**,
  que está adentro. `clnkLeerEquipos(forzar)` saltea **sólo** esa regla; la regla 2 sigue valiendo.
- **4.3** · por **decisión expresa del médico**, «cable directo» y «tipo no determinado». ⚠️ Esto
  **revierte el reparo de EQ-b** y queda dicho: la app sabe por qué **interfaz** entró, no si el
  cable va derecho al ecógrafo o a un switch con un router detrás (**P9-c**).
- ⚠️ **4.4 NO SE REPRODUCE** (**P9-b**): TC-1001 recorre el camino exacto —tanda abierta con su
  cartel, termina sola, y la ✕— y la burbuja aparece la primera vez. **Ese caso pasa también contra
  `bada886`**, o sea que ya era correcto; queda como guarda del camino que TC-971 no cubría.
- **4.5** · auditoría y propuesta, **sin implementar compresión**:
  `docs/AUDITORIA_MEMORIA_P9.md`. **EL HALLAZGO**: el renglón de la barra junta **dos mediciones**
  —el porcentaje es del **origen entero** y los MB son **sólo** del almacén de fijas—, así que
  «5 % · 1,7 MB usado» con 516 MB de contenido es exacto y a la vez incomprensible: los cineloops
  son el 99,7 % del espacio y **no entran en el número que se lee**.

**COBERTURA: DOCE casos nuevos, TC-992 a TC-1003.** Once caen contra `bada886` con el mismo
archivo de casos; **TC-1001 pasa en los dos a propósito** y eso es su hallazgo. **OCHO adaptados**,
con quince condiciones **INVERTIDAS** y su motivo escrito donde vive cada una: TC-234 (la tira no
repite lo que tiene casilla, más una segunda fase que mide el icono y la nota cuando NO la tiene),
TC-242, TC-185, TC-247, TC-978, TC-980 (pasa a responder el **cartel propio**, con la espera
**acotada**: esa promesa sólo la resuelve un clic), TC-988 y TC-28 ya adaptados en su momento.
⚠️ **Y EL REGISTRO DE 3.2 ATRAVIESA LOS CASOS, porque vive en disco a propósito**: la batería corre
los mil en UNA página, así que un caso que descarta un envío le deja al siguiente sus ids marcados.
Lo pagaron **TC-966, TC-990, TC-964, TC-873 y TC-905**, y se cierra en el **reset del runner** —que
además saca el cartel propio que haya quedado abierto y devuelve la pestaña Config— y no en cada
caso, por el mismo argumento de siempre.

**LÍNEA BASE AL CIERRE: suite 1004/1011**, en **DIECINUEVE** lotes cubriendo los **1011 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada
sobre el árbol sellado, con los **1011 ejecutados**, el md5 de `index.html` **idéntico** antes y
después (`d6a7d8dd`), el pendrive `DISK_IMG` verificado **veintiuna** veces leyendo DICOMDIR con
sus **343** archivos de `GEMS_IMG`, **ningún lote cortado por tiempo** y **ningún archivo del
repositorio tocado mientras corría** —el sello y los documentos se escribieron ANTES, que es la
lección que PANT-20 y el cierre de P6-j pagaron con TC-753 en rojo con razón—.
La pasada dio **1002/1011** con **nueve** rojos; **dos eran míos y son consecuencia autorizada**:
**TC-985**, cuyas dos condiciones del tipo de conexión las **invierte el punto 4.3** por decisión
del médico, y **TC-978**, que fijaba el **número** de cines del renglón y ese número lo publica la
tira, que lo deriva también de la **cola** de lo adjuntado sin guardar —y esa cola sobrevive a
«Nuevo estudio» por diseño—, así que contaba el cine que le dejaba el caso de al lado; hoy exige
que el renglón los **nombre**, que es lo que este caso mide. **Su lote, el 18, se rehizo entero
con el archivo de casos final: 55/55**, con el md5 del árbol idéntico al abrir y al cerrar. No se
rehizo la pasada completa y se declara con su motivo: **`index.html` no cambió** y lo único que se
movió fue el archivo de casos — el mismo criterio con que la 3A y el prompt 4 no rehicieron la
suya.
Los **siete** que quedan son **TC-182, TC-376, TC-406, TC-551 y TC-903** —los cinco que esta casa
declara conocidos— más **TC-706 y TC-889**, los dos preexistentes y sensibles al lote que las
tandas PANT-32 y P8 ya declaran: **los dos pasan 1/1 corridos aislados**. **Ningún rojo nuevo**, y
los doce casos nuevos y los ocho adaptados en verde.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.**
**17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta.
**Las tres zonas, seleccionadas por el cuerpo de cada caso y no a ojo:** imágenes **113/119** →
los seis rojos en cero (dos consecuencia autorizada, uno mío, tres preexistentes verdes aislados);
reimpresión y persistencia **35/37** → los dos preexistentes; CeiboLink **83/87** → los cuatro
cerrados por el reset.

⚠️ **CUATRO TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave dentro de mis propios
comentarios**, por trigesimosexta tanda seguida: **nueve** veces, y el guardián que cuenta los
acentos graves del cuerpo antes de insertar cazó las de los casos nuevos. (2) **Una expresión
regular escrita dentro del cuerpo de un caso NO sobrevive al template**: la barra invertida se
pierde y el patrón de espacios queda en «s», o sea que **reemplaza todas las eses por espacios**
—«con_escala» se leía «con_e cala»— y el caso daba un rojo sobre una app que se portaba bien; se
cerró **reusando** el normalizador que el caso ya tenía. (3) **La marca para medir «se repintó»
iba en el CONTENEDOR**, y el repintado hace `textContent = ''`, que se lleva los hijos y **deja**
los atributos: «se repintó» y «no se repintó» daban lo mismo. (4) **`__t.guardar()` dos veces crea
un estudio NUEVO** —pone `_ettEditandoId` en null—, así que el caso medía sobre el uuid del primero
y veía cero.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por decimoséptima tanda
seguida, y **ya es un problema medible**: este archivo pesa más de 580 KB y leerlo entero, que es
lo que su primera regla manda, consume más de la mitad de una ventana antes de empezar.

Lo declarado, en **P9-a** a **P9-g**; el mapa, en `docs/mapa/p9-biblioteca-pdf-duplicados.md`; las
fichas, en `docs/mapa/tests-fichas-992.md`; la auditoría de memoria, en
`docs/AUDITORIA_MEMORIA_P9.md`; la guía manual para la Mac y para Windows, en
`docs/GUIA_PRUEBA_P9.md`.

**La tanda EQ (2026-11-21) — los equipos de CeiboLink, el panel que no se redibuja y el borrado de
a varios.** TRES partes (A, B y C) y SIETE commits. Sello **`v20261121-1813`**, md5
**`7b8c4739`**, **190.371** líneas. Línea base **`77196c5`**, el cierre de la PARTE 1 de P8.
**Sin push: lo corre Maicol.** **El puente NO se tocó, y ningún punto lo necesitaba** → **EQ-a**.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Y **CERO**
`<input>`, `<select>` y `<textarea>` nuevos en el marcado —los TRES controles los crea el JS y
**ninguno lleva `id`**—, que deja todo esto fuera del censo del estudio y del Excel **por
construcción**: cero campos guardados nuevos y las **457** columnas quietas.

⚠️ **DOS PREMISAS DEL REPORTE DEL MÉDICO RESULTARON FALSAS, Y UNA CAMBIÓ QUÉ HABÍA QUE
CONSTRUIR.** Medido con el conector falso en `scripts/_probe_eq0.mjs`, antes de tocar una línea:
- **«El cartel sólo se dispara cuando el número de imágenes AUMENTA mientras EcoSmart mira» es
  FALSO.** Con **cero** equipos pendientes, el mismo número quieto saca el cartel. La causa real
  es otra y es estructural: `_clnkSondear` hacía `return` **siempre** que hubiera un equipo
  esperando decisión, y `clnkAvisarEquipoNuevo` **no vuelve por el mismo equipo en la misma
  sesión**. Con eso, **UN solo equipo pendiente ya avisado** —el segundo «Vinno» del duplicado, o
  uno que el médico dejó en «Más tarde»— dejaba al sondeo sin llegar **NUNCA** a revisar las
  imágenes. El único camino que seguía funcionando era «Ver lo que espera», que llama **forzado**:
  es exactamente lo que el médico vio. **Y eso ATA el defecto del cartel al del duplicado**, que
  el reporte traía como dos cosas separadas.
- **«No se puede escribir el apodo» y «hay una pestañada cada pocos segundos» son EL MISMO
  DEFECTO.** Un turno de sondeo producía **40 mutaciones del DOM** de la tarjeta **con el mismo
  contenido**: el campo se destruía y volvía a nacer (`mismoNodo:false`), lo tecleado se perdía
  («Vinno del consultorio» → cadena vacía), el foco se perdía y los plegables se cerraban. Y había
  un tercero que el reporte no nombraba: **los campos de Ajustes se sobreescribían** —tecleando
  `MI_NOMBRE` quedaba `PUENTE`—.

**PARTE A · LOS EQUIPOS.** El duplicado del VINNO es la conducta **declarada** del puente —§3.4:
«la identidad de un equipo es AET + IP» y «si el mismo AET aparece desde otra IP, es un equipo
distinto y vuelve a pedir decisión»— y hace bien: no puede saber si son la misma máquina. Lo que
faltaba es del lado de EcoSmart, y **todo lo que hace falta ya viaja**.
- **A1 · un renglón por equipo**, agrupando por **`aet`** y no por el nombre que se dibuja: el
  apodo lo pone y lo saca el médico, y agrupar por lo que se ve haría que **poner un apodo juntara
  dos equipos distintos**. Una línea por dirección, con su chip de estado y su botón «Separar».
- **El rótulo de conexión afirma sólo lo que se puede saber**: **«cable directo»** únicamente con
  `169.254` —nadie le dio dirección, o sea que no hay router—, **«red del router»** si cae en la
  red de una interfaz **Wi-Fi** de esta computadora, **«por el cable»** si cae en una de cable, y
  **NADA** si no se puede saber. ⚠️ **NO dice «cable directo» por una interfaz de cable**: un
  cable puede ir a un switch, y con un router en el medio sería **falso** justo en la fila donde
  el médico decide → **EQ-b**. Las direcciones de **esta computadora** (buzón y carpeta) **no se
  dibujan**: no son de ningún ecógrafo, y así esas filas quedan idénticas a antes.
- **A2 · un nombre conocido desde una dirección nueva PREGUNTA** «¿Es el mismo X con otra
  dirección?», diciendo las dos. El **«Sí»** hace exactamente lo que hace «Permitir», por la misma
  ruta del puente; el **«No»** lo **separa** y lo deja **en cuarentena** —el contrato admite dos
  ecógrafos con el mismo AET, y ése es el caso que el «No» declara—. **NINGÚN equipo se autoriza
  por su nombre.** ⚠️ **Con callbacks y no con `clnkAvisoPreguntar`**: a esa función la espera el
  sondeo, y una promesa que se resuelve con un clic lo dejaría parado mientras el médico piensa.
- **A3 · separar y unir**, las dos locales y persistidas en `ett_clnk_eqgrupos`, las dos
  escribiendo el **mismo** campo —así no pueden discrepar—, y «Olvidar» por dirección saca la
  vieja **sin tocar el permiso de la que queda**. El desplegable de «Unir» va sin `id` y se lee
  **antes** de resolver la promesa, porque el cartel repone su cuerpo al terminar; y va en un
  desplegable y no en los botones porque el cartel tiene **cinco** ranuras y con cinco equipos no
  habría dónde poner «Cancelar».
- **A4 · el cartel que no salía**, arreglado en una línea: se **espera** el resultado y sólo se
  vuelve **si de verdad abrió** la pregunta. «Equipo nuevo primero» sigue valiendo. ⚠️ **Sin el
  `await`, la promesa devuelve un objeto —que es verdadero— y el `return` seguiría pasando
  siempre.**
- **A5 · el segundo cartel cuenta las NUEVAS** y dice el total aparte, con los tipos **de las
  nuevas**; `_clnkNuevas` se llama **antes de marcar** en los dos caminos, porque `_clnkAvisadas`
  se llena justo después. ⚠️ **El cartel sigue ofreciendo el envío ENTERO**, a propósito: una
  imagen que el médico dejó en «Más tarde» no se puede perder porque después llegó otra. Lo que
  evita el duplicado es la **deduplicación por archivo** de la PARTE 1, no recortar lo que se
  ofrece.

**PARTE B · EL PANEL. La cadencia NO se tocó** —orden expresa— y las mutaciones por turno pasan de
**40 a CERO**. Tres reglas, en este orden: con el foco adentro de la tarjeta se **posterga**; con
la misma respuesta **no se escribe un solo nodo** (firma por sección, más la luz guardada contra su
propio valor y `clnkRender` comparando antes de escribir un `display`); y si cambió de verdad se
repinta **conservando** lo abierto, el borrador del apodo y el foco con su cursor.
⚠️ **La regla 2 sola no alcanza**: al guardar un apodo la firma **cambia**, y es justo ahí donde el
plegable se cerraba en la cara del médico. Los plegables se guardan por `data-clnk-det` y no por
posición, porque la lista se reordena. Los campos de **Ajustes** no se pisan si están enfocados ni
si el médico los cambió y no guardó; con el campo intacto **sí** se ponen al día (24 → 30, medido)
y **abrir el panel** vuelve a lo guardado. El flash de «Preguntando…» queda para los **seis** gestos
del médico.

**PARTE C · EL BORRADO DE A VARIOS. P8-c, P8-d y P8-f quedan CERRADOS.**
- **C1 · la bandeja** gana modo elegir, «☑ Todas / ☐ Ninguna», contador y **UNA** confirmación que
  dice cuántos. El pintor es el **compartido**, así que las dos pantallas ofrecen lo mismo y
  comparten la selección. **`clnkbBorrarVarias(id, items, esperados)` borra en UNA transacción, de
  mayor a menor índice**: llamar N veces al borrado de a una corre los índices entre llamada y
  llamada y la segunda borra **OTRO** archivo, que es el defecto que la PARTE 1 cerró en
  `CeiboImg.quitar`. **Y exige los largos esperados**: si el envío cambió desde que se pintó, **no
  borra nada y lo dice**.
- **C2 · los estudios**, con los **cinco riesgos** escritos arriba de `igBorrarVariosAbrir`: los
  cuatro almacenes con **un solo** barrido de huérfanas al final —el recolector compara contra los
  **vivos**—, el recolector que **se abstiene** (→ **EQ-d**), la ambigüedad de «todos» resuelta
  **diciéndolo** (la lista es `igListaEnPantalla`, el mismo dueño que usa el exportador), el
  **estudio abierto** nombrado en la confirmación, y lo irreversible repetido. La confirmación dice
  cuántos estudios **y cuántos pacientes distintos**. `eliminarInforme` y `limpiarTodosInformes`
  **no se tocan**.
- **C3 · el mismo gesto en los tres lugares.** Lo único que no se unificó es la **forma** de la
  confirmación: la biblioteca sigue con un `confirm` nativo, preexistente → **EQ-c**.
- **Ningún camino nuevo abre un diálogo nativo** (regla P8-b3): `borrConfirmar` es propio, se crea
  y se destruye, «Cancelar» va primero y enfocado, y **el oyente de Escape se retira SIEMPRE** —la
  otra mitad de esa misma lección—.

**COBERTURA: SIETE casos nuevos, TC-985 a TC-991**, y los siete caen **0/7** contra `77196c5` con
el mismo archivo de casos: seis por su denominador declarado y **TC-987 por sus condiciones
reales** —`abierto=false`, `grupo=false`, `avisadas=0` con dos imágenes esperando—, que es el
defecto del médico reproducido en un caso. **UN caso adaptado, TC-850 (D), y quedó MÁS FUERTE**:
su condición «su sección no tiene un solo campo» era el atajo para decir que nada de la bandeja
entra al censo; hoy mide **cero controles con `id`** más una condición **nueva** de que el único
control es la casilla del modo elegir.

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.**
**17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta —y las dos
casillas nuevas llevan su piso táctil de 44 px aunque el barrido no las alcance, declarado en
**EQ-f**—. **Los 16 casos del panel de CeiboLink y los 25 de la bandeja y los avisos, en verde.**
Las cuatro medidas se rehicieron sobre el **tercer** sello, el `v20261121-1813`, y dan lo mismo.

⚠️ **LA PASADA COMPLETA SE COLGÓ UNA HORA Y MEDIA EN EL LOTE 18 DE 19 Y LA CAUSA ERA NUESTRA
—queda en EQ-i—.** TC-990 hacía `await` sobre la promesa de `borrConfirmar`, que **sólo** un clic
resuelve, después de apretar el botón de «el primer `[role=dialog]` visible»; con el panel de
Evidencia abierto por **TC-955** —que lo abre para medir un globo y no lo cerraba— ese botón no
existía, así que la suite **se congelaba** en vez de dar un rojo, y el mismo cartel ajeno reventó
a TC-991 con «reading 'click'». **Cerrado en cuatro piezas**: la marca `data-borr-conf` en el
overlay, la espera acotada a nueve segundos con Escape al vencer, TC-955 cerrando el panel con
`indicCerrar`, y TC-991 buscando su modal por su `aria-label` y limpiando **sólo lo propio** —su
`finally` barría todo `[role=dialog]` y le arrancaba el nodo `indic-card` del documento—.
**Verificado por mutación** en un worktree, con el md5 del vivo idéntico antes y después: con el
cartel que nunca se agrega al documento, TC-990 cierra **en 15 s con 0/1** y el motivo
«SIN RESPUESTA». Y el corredor gana **tope por lote** (`scripts/_lotes_eq_1419.sh`, con
`LOTE_DESDE`/`LOTE_HASTA`): corta, lo dice en el log y sigue.
**LÍNEA BASE AL CIERRE: suite 994/999**, en **DIECINUEVE** lotes cubriendo los **999 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en **UNA sola pasada
sobre el árbol sellado**, con los **999 ejecutados**, el md5 de `index.html` **idéntico** antes y
después (`7b8c4739`), el pendrive `DISK_IMG` verificado **veintiuna** veces con sus **343**
archivos de `GEMS_IMG` y **ningún lote cortado por tiempo**. Los rojos son **TC-182, TC-376,
TC-406, TC-551 y TC-903**: los **cinco** que esta casa ya declara conocidos, **ninguno nuevo**, y
los siete casos de la tanda y los tres adaptados en verde.
⚠️ **Y ES LA PASADA QUE SE INFORMA, no la de diagnóstico**: aquella arrancó a las 16:07 y
`c6a4357` entró a las 16:10, así que sus lotes 1 y 2 midieron un árbol y el resto otro. Esta corrió
con **ningún archivo del repositorio tocado mientras corría** —ni este—, que es la condición que
TC-753 mide y que el lote 14 de la corrida anterior sacó en rojo con razón.
(Antes, sobre el mismo árbol: los lotes 14 a 19 dieron **283 verdes y un rojo**, TC-903, y los
lotes 14 y 18 rehechos tras el arreglo dieron **55/55** los dos.)
⚠️ **Y TC-753 SALIÓ ROJO POR MI CULPA**: edité `CLAUDE.md` **mientras** corría el lote 14, que es
la lección que PANT-20 ya dejó escrita —el sello y los documentos se escriben ANTES de la pasada—.
Con los documentos al día vuelve a **verde**, aislado y en su lote.

⚠️ **CUATRO TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave dentro de mis propios
comentarios**, por trigesimocuarta tanda seguida: **nueve** veces, en tres casos; el guardián de
`_insertar_p7.py` cazó dos antes de insertar y `node --check` las otras —y una vez lo que quedó era
JS **válido** y sólo se vio por el `SyntaxError` de más arriba—. (2) La **barra invertida** de una
expresión regular, que el mismo guardián abortó. (3) **El overlay de login está en
`CLNK_AV_BLOQUEANTES`**, así que la primera corrida de la sonda midió «el cartel no sale» con el
login puesto: un denominador vacío sobre una app que se portaba bien. (4) **NUEVA, y queda
escrita**: cerrar un cartel «porMedico» **levanta la burbuja** (tarea A del prompt 7), y con una
burbuja en pantalla `_clnkSondear` vuelve **antes** de revisar las imágenes a propósito — sin
bajarla, el turno siguiente mide sobre un cartel que no se abrió y se lee igual que «el arreglo no
anda».
⚠️ **Y UNA QUINTA, de medición**: con la sección «Equipos» cerrada, el campo del apodo está dentro
de un `<details>` cerrado y **`focus()` no hace nada** —`activeElement` se queda en `BODY`—, así
que la primera medición de la Parte B dijo «el foco se pierde» sobre un campo que nadie había
enfocado.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO**, por decimosexta tanda
seguida, y **ya es un problema medible**: este archivo pesa **568 KB** —unos 155k tokens— y leerlo
entero, que es lo que su primera regla manda, consume más de la mitad de una ventana antes de
empezar. Declarado con su motivo y su alcance en **EQ-h**.

Lo declarado, en **EQ-a** a **EQ-h**; el mapa, en `docs/mapa/eq-equipos-panel-borrado.md`; las
fichas, en `docs/mapa/tests-fichas-985.md`; la guía manual para Windows con el VINNO —doce pasos,
cable directo y router—, en `docs/GUIA_PRUEBA_EQ.md`; las sondas, en `scripts/_probe_eq0.mjs` con
sus tres cuerpos.

**P8, PARTE 1 (2026-11-21) — la biblioteca del estudio, la selección del PDF, los duplicados, el
borrado y medir sin botón.** SIETE puntos (1.1 a 1.7) y SEIS commits. Sello
**`v20261121-1139`**, md5 **`36f90f39`**, **188.968** líneas. Línea base **`7ed031b`**, el cierre
del prompt 7. **Sin push: lo corre Maicol.** ⚠️ **LA PARTE 2 —el visor de cineloop, puntos 2.1 a
2.6— NO SE EMPEZÓ**, y se declara en **P8-g**; el **2.7 sí está contestado entero**.

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Y **CERO**
`input`, `select` y `textarea` nuevos, que deja todo esto fuera del censo del estudio y del Excel
**por construcción**: cero campos guardados nuevos y las **457** columnas quietas.

**TRES PREMISAS DEL REPORTE DEL MÉDICO RESULTARON FALSAS, Y ESO CAMBIÓ QUÉ HABÍA QUE CONSTRUIR.**
Está todo en `docs/INVENTARIO_P8.md`, medido en Chrome con imágenes sintéticas:
- **«Con pendrive entran solo a la biblioteca» es FALSO.** El cable y el pendrive comparten UNA
  puerta —`mediosImportar` → `imgCompressLoad` → `imgSlots`— y las dos entraban al PDF: 3 slots,
  3 en el papel, `origen: ['ceibolink','ceibolink','estudio']`. Lo que del pendrive no ocupa slot
  son los **cineloops**, que van a su cola. **No había un camino bueno que copiar.**
- **«En la grilla siguen figurando como incluidas» es FALSO**: las dos listas YA estaban
  sincronizadas —`infMinCapturas` bajaba 3→2 en el acto y la celda decía «Fuera del PDF» con su
  botón—. Lo roto era la **LEGIBILIDAD**: 10 px pegados al borde de abajo, **debajo** del selector
  de calidad, y el botón `--bg2` sobre banda `--bg3`, o sea **gris sobre gris**. Las dos quejas
  —«siguen incluidas» y «el botón casi no se ve»— son **el mismo defecto**.
- **«No avisa por qué» es FALSO**: `guardarInforme` devuelve `false` y emite el toast con el
  motivo exacto. Lo roto es la **forma**: un toast se desvanece, y con el sondeo repintando cada
  cuatro segundos es justo el aviso que se pierde.

**EL MODELO, Y POR QUÉ NO HUBO MIGRACIÓN.** `imgSlots` es la **biblioteca**; la selección del PDF
son los slots **sin `noPdf`**. ⚠️ **SE REUSÓ `noPdf` Y NO UN CAMPO NUEVO**, y es lo que evita
reescribir lo guardado: los **seis** emisores del PDF, `infMinCapturas` y la lista blanca de
`CeiboImg` ya preguntaban por `!s.noPdf` desde AJUSTES-2. Un estudio guardado antes de hoy no
trae la marca, `!!undefined` es `false`, y **se reimprime idéntico** —medido: 1 slot, 1 en el
PDF—. **Lo único que cambió es con qué marca NACE una imagen nueva.** Un `enPdf` invertido habría
dejado todos los estudios viejos imprimiendo sin imágenes.

**1.1 · Todo lo que llega entra a la biblioteca y FUERA del PDF**, por la puerta única, así que
alcanza al cable, al pendrive, al «+», al pegado y a la captura del visor **por construcción y no
por una lista**. Los **esquemas** no pasan por ahí y siguen entrando **incluidos**: su botón ES el
gesto explícito del médico, y lo fija TC-978 (D1) como control negativo.

**1.2 · La pastilla es el estado Y el control.** `＋ AL PDF` / `✓ EN EL PDF` arriba a la izquierda
de cada celda, con `aria-pressed`, delegada **una sola vez** y en fase de captura. Se retiran el
cartel y su botón gris sobre gris. La ✕ roja conserva su `title="Eliminar"` —lo exige un caso— y
pasa por `imgBorrarBib`, que **pregunta** y dice que la pastilla es la otra cosa; `imgRemove`
queda intacta, que la llaman tres casos y `igSelEliminar`. **El «doble borrado» desaparece por
construcción**: hay UN borrado y vive en la biblioteca.
La fila de miniaturas es el **destino del arrastre** —tipo propio `application/x-eco-bib`, porque
las propias miniaturas ponen su índice en `text/plain` para reordenar— y **se ve vacía** cuando
hay biblioteca: sin eso no habría dónde soltar ni nada que avisara que el informe va a salir sin
imágenes. Más «📄 Todas al PDF» / «🗂 Ninguna al PDF» y el renglón «N en la biblioteca · M en el
PDF».

**1.3 · La deduplicación, y el primer intento que la batería desmintió.** La clave es **nombre del
archivo + hash FNV‑1a de su contenido** (`_imgClaveArchivo` → `slot._srcKey`, sólo en memoria), y
es **opt-in desde las dos puertas de importación**: sin clave no se deduplica nada, lo que deja
afuera a propósito la captura del visor y el pegado.
⚠️ **EL PRIMER INTENTO DEDUPLICABA POR EL `dataURL` COMPRIMIDO Y ERA UN DEFECTO REAL.** TC-234
importa **dos DICOM con los mismos píxeles y distinta región** —uno declara su escala y el otro
no— y el slot guarda el JPEG recomprimido, no la cabecera: los dos daban bytes idénticos y el
segundo se descartaba. Son dos archivos **clínicamente distintos**. TC-242 pagó lo mismo con tres
fijas hechas de los mismos bytes. **Lo encontró la batería, no la lectura.**
Una repetida devuelve **`'dup'`** y no `false`: con `false` contaría como «no entró», el aviso
diría que sigue esperando en CeiboLink y **no se confirmaría al guardar**.
⚠️ **NO SE LE CONFIRMA NADA AL PUENTE AL ADJUNTAR** (decisión de Maicol): se mantiene la regla de
que nunca se borra allá lo que EcoSmart no guardó completo. Declarado en **P8-b**.

⚠️ **Y EL MÉDICO MANDÓ UN DATO REAL A MITAD DE LA TANDA QUE PRECISA LA CAUSA, Y ABRIÓ UN HUECO QUE
LA CLAVE EN MEMORIA NO CUBRÍA.** Con el VINNO **por router**, el equipo mandó **9** imágenes y la
última llegó tarde: hubo **tres carteles**, y **cada cartel adjunta TODO lo que el puente tiene
acumulado, no sólo lo nuevo** —7, después 8, después 9—, así que el estudio quedaba con
**24 en vez de 9**. La deduplicación por archivo ya lo atajaba **dentro de una sesión**; lo que no
cubría era el otro caso que él pidió: **el reenvío completo después de GUARDAR**. Ahí `imgSlots`
se repuebla del disco y `_srcKey` **vivía sólo en memoria**, así que el lote entero volvía a
entrar. Por eso **`_srcKey` pasa a persistirse**, en las dos allowlists —escritura y lectura—, con
el mismo criterio con que `noPdf` entró en AJUSTES-2: son ~45 bytes por imagen, **no es un campo
del estudio ni una columna de Excel**, y un registro viejo que no la trae simplemente **no
deduplica** en vez de romper.
**Y no hace falta recordar qué carteles hubo:** `imgSlots` **es** la biblioteca, así que un solo
barrido cubre las dos mitades de lo que el médico pidió —«sólo se agregan las que no están ya en
el estudio **o en la biblioteca**»—. Alcanza con preguntar si **este** archivo ya está.
**Lo cubre TC-984**, que simula los tres carteles y mide **9 y no 24**, con el reenvío completo
tras guardar y reabrir dejando las nueve, una décima imagen entrando como control negativo, y un
registro de antes de P8 que no rompe nada. Cae contra `7ed031b` por su denominador.

**1.4 · El borrado que «no se concreta», y su causa.** `CeiboImg.quitar(uuid, idxs, esperados)`
gana un tercer argumento **opcional**: el `dataURL` que la pantalla creía que estaba en cada
posición. Lo que no coincide **no se borra** y se informa en `desfasados`. Los índices son
POSICIONES y la galería los saca de un índice y de una **caché por estudio**; cualquier escritura
entremedio los corre, y **un índice corrido no falla: borra OTRA imagen del mismo estudio**.
`igSelEliminar` **invalida la caché antes de leer** —antes lo hacía después— y dice el desfase en
vez de perder la imagen equivocada en silencio.
Más «☑ Todas» / «☐ Ninguna» en la galería, que alcanza a **lo que está a la vista** y **lo dice**:
los meses nacen plegados y «todas» no puede significar lo que el médico no está viendo.
⚠️ **La selección múltiple en «Imágenes sin estudio» NO se hizo** → **P8-c**. En la biblioteca ya
existía desde ECO-CONECTOR-5, medido. Y el borrado múltiple de **estudios** queda **evaluado y no
construido**, con su motivo → **P8-d**.

**1.5 · El aviso ya no se va solo.** La regla no cambió; se suma un cartel que no se desvanece,
con tres cosas que el toast no decía: qué falta, **cuántas** imágenes esperan y que **no se
perdieron**.
⚠️ **Y ACÁ SE PAGÓ UNA TRAMPA NUEVA, QUE QUEDA ESCRITA**: el aviso de «ya estaban» salió primero
por `_dstAviso`, y **fuera de una tanda eso es un `alert` NATIVO** que el runner no sustituye: la
batería entera quedó colgada esperando un clic y hubo que matar una corrida de 31 casos. Nació
`_dstNota` —junta dentro de una tanda, `toast` fuera—, y la regla es que **un aviso que no exige
una decisión va por ahí**.
⚠️ **Y SE PAGÓ DOS VECES, POR OTRA PUERTA.** El cartel de 1.5 salió primero por `alert` y **colgó
la suite en el lote 16**: **TC-851 es, justamente, el caso de la regla de paciente** —llama a
`guardarInforme()` esperando `false` con imágenes de CeiboLink y sin documento— y **no sustituye
`alert`**, porque hasta hoy ese camino no abría ninguno. Hubo que matar la corrida en el lote 16
de 18. Hoy es un **cartel propio** (`_guardAvisoPaciente`): se crea al llamarlo, se destruye al
cerrarlo —así no deja un id que los barridos de «Nuevo estudio» alcancen—, no se va solo, no
bloquea nada, y todo entra por `textContent`. **La regla que queda: ningún camino que un caso
recorra abre un diálogo nativo.**

**1.6 · Medir sin botón que activar.** Se retira «📏 Medir» de la pantalla; `medFijaToggle` y
`_medFijaOn` **siguen existiendo** (los llaman seis casos). Un clic sobre la imagen abre el visor
por `_medClicEnvoltorio`, con una **ventana de 260 ms** que el `dblclick` —«ampliada»— cancela, y
que `imgRender` también cancela; la celda se **re-resuelve por su `data-idx`** al vencer, no se
guarda el nodo. El precio, declarado: abrir el visor tarda un cuarto de segundo más.
Las **miniaturas del Informe no abren el visor**, deliberado → **P8-e**.

**1.7 · EL VTI DEL VINNO NO SE CERRÓ, Y NO SE TOCÓ UNA LÍNEA DE CÁLCULO.** Hay **un solo** cálculo
(`_vtiDe`), la matemática está bien y el eje del tiempo sale **siempre** del archivo. **«El aviso
dijo 167,8 y la tabla 136,7» queda EXPLICADO y no es una contradicción**: 167,8 supera la banda
(0,5–150 cm), así que ese trazo se **rechazó** y nunca entró a la lista; el 136,7 es un trazo
anterior. Lo que confunde es que el rechazo **deja la fila vieja a la vista**. La razón contra los
21,66 del equipo es **6,31×** y, como la Vmax está bien, el error está en el **eje del tiempo** o
en el **ancho del trazo**: o es un trazo de **~6 latidos** —la app no tiene **ninguna guarda de
duración** y la banda admite seis— o es el `PhysicalDeltaX` del VINNO, que esta casa **nunca
midió** (las 301 regiones medidas son de GE y Sonoscape). **El discriminador ya está en pantalla:
los `ms` de esa fila.** La corrección segura es un **corte clínico nuevo** → **P8-a**.

**COBERTURA: SIETE casos nuevos, TC-978 a TC-984**, uno por punto más el de los tres carteles
acumulados, y los siete **caen contra `7ed031b`** con el mismo archivo de casos **por su denominador declarado**. **TRES casos
adaptados**: **TC-179** (dos condiciones **INVERTIDAS** en dos mitades: que al importar NO salga
en el PDF **y** que SÍ salga en cuanto se la manda, más una tercera sobre la marca del slot
—porque las dos de PDF pasaban en el árbol viejo por otro motivo y no discriminaban—, y además
pasa a medir **SU** imagen y no «la primera llena», que era por qué pasaba en su lote y fallaba
aislada); **TC-182** (lo mismo para el cuadro capturado del visor, que es la decisión del médico
«Capturar → biblioteca → yo elijo»); y **TC-554** con sus condiciones **(E5)** y **(E6)**
invertidas. Los tres caen contra la línea base. **Ninguno borrado y ninguno aflojado.**
⚠️ **TRES CASOS LOS DESTAPÓ LA BATERÍA Y NO MI CENSO** —TC-234, TC-242 y TC-179—, y los tres
señalaban defectos **míos**, no consecuencias autorizadas.

**LÍNEA BASE AL CIERRE: suite 984/992** en **DIECINUEVE** lotes, **los 992 ejecutados de 992**, en
UNA sola pasada sobre el árbol sellado, con el md5 de `index.html` **idéntico** antes y después
(`8aaa289b`) y el pendrive `DISK_IMG` verificado **veintiuna** veces con sus **343** archivos de
`GEMS_IMG`. **Los siete casos nuevos y los tres adaptados, en verde.**
Los ocho rojos fueron los **cinco** conocidos —TC-182, TC-376, TC-406, TC-551 y TC-903— más
**TRES que eran MÍOS**, los tres de **aislamiento de lote** y los tres arreglados:
- **TC-981 y TC-984** fallaban por su propio denominador —«Guardar imágenes con los estudios»
  **apagado**—: un caso anterior del lote 18 lo deja en 0 y no lo restituye, y los 992 corren en
  UNA página. Hoy **lo prenden ellos** y lo reponen en su `finally`: un denominador que depende de
  lo que haga el caso de al lado no es un denominador.
- **TC-889 NO era un intermitente, y la medición lo prueba:** su lote da **55/55 contra
  `7ed031b`** y 54/55 contra este. La causa es **mía y exacta**: `_guardAvisoPaciente` registra su
  Escape en fase de **captura** con `stopImmediatePropagation`, y **TC-851 lo abre y no lo
  cierra** —es el caso de la regla de paciente, y hasta P8 ese camino no abría nada—, así que
  cuarenta y cinco casos después se comía el Escape del globo del panel de medición. Se cierra en
  el **reset del runner** y no en TC-851, por el mismo argumento que todo lo que vive ahí.
**Rehechos los lotes 16 y 18 con el archivo de casos final: 55/55 los dos.** No se rehizo la
pasada completa, y se declara con su motivo: **`index.html` no cambió** —mismo md5 `8aaa289b`
antes y después— y lo único que se movió fue el archivo de casos. Es el mismo criterio con que la
3A y el prompt 4 no rehicieron la suya. **El estado real es 987/992 con los cinco rojos
conocidos.**

**VERIFICACIÓN. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.**
**17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta, medido con
la máquina sola —y ninguno es de esta tanda: son los `input.ind-chk` de los acordeones de
Evidencia, que es el **M5-n** que decide el médico—. El PDF **medido de verdad**: con la marca
puesta imprime **0** imágenes y tras «Todas al PDF» imprime la del slot.

**El prompt 7 (2026-11-21) — la burbuja del cartel terminado, el sondeo de cuatro segundos, la
ventana de silencio, los botones, los nombres del ecógrafo, «Sin estudio» y el mensaje de medir.**
NUEVE tareas, A a I, y las nueve se hicieron. OCHO commits de código, uno por tarea. Sello
**`v20261121-0308`**, md5 **`cf41995d`**, **188.426** líneas. Línea base **`2a1bc79`**, el cierre de
P6-j y P6-k. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Lo que este
prompt movió son dos cadencias, una ventana de silencio propia, textos y pantallas. Y **CERO**
`input`, `select` y `textarea` nuevos, que deja todo esto fuera del censo del estudio y del Excel
**por construcción**: cero campos guardados nuevos y las **457** columnas quietas.

**LO QUE EL MÉDICO MIDIÓ CON EL VINNO REAL, Y QUE ES LO QUE ORDENA LA TANDA.** Dieciséis imágenes
llegaron al cartel y se pudieron adjuntar, con el envío completo en 30 s. El primer cartel de
«equipo nuevo» tardó **12 a 15 s** (con el ecofalso, 3). La tanda 2 —seis imágenes y un cineloop—
llegó entera en menos de 30 s y los botones de adjuntar siguieron «apagados» **más de tres
minutos**, y **funcionaban igual al tocarlos**. Tamaños reales: fija de 177 a 258 KB, cineloop de
**7,0 MB** con 102 cuadros; el contador de espacio era correcto.

**TAREA A — LA BURBUJA SALÍA SÓLO CERRANDO UN CARTEL QUE TODAVÍA LLEGABA.** Con la tanda ya cerrada
`clnkTandaCerrar` pone `_clnkTanda` en `null`, así que la rama que la levantaba no entraba y el
cartel desaparecía entero: el médico que cerraba para despejar la pantalla perdía la única puerta a
sus archivos hasta el próximo «Ver lo que espera». Hoy `clnkAvisoCerrar(porMedico)` levanta la
burbuja **quieta y latiendo**, con el número de los **ids del grupo** y no de `tanda_imagenes`, que
incluye la cuarentena.
⚠️ **LAS DOS GUARDAS CONTRA LOS «DOS CARTELES CONTRADICTORIOS», LAS DOS MEDIDAS.** (1) Sólo los
**tres** caminos del médico pasan `true` —la ✕, el clic en el fondo y Escape—: `dstResumen` cierra
con «Entendido» **después** de adjuntar y `_clnkAvisoGrupo` seguía puesto ahí, así que una burbuja
levantada en cualquier cierre diría «Llegaron N archivos» sobre archivos recién adjuntados. (2) Los
cuatro destinos **sueltan** el grupo, así que no se puede resucitar un envío ya decidido ni cerrando
el resumen con la ✕. «Vista previa» **no** lo suelta: mirar no es decidir. (3) `_clnkPregAbierta`
la apaga mientras hay una pregunta anidada, donde `_clnkAvisoReponer` reabre el modal dos líneas
después.

**TAREA B — EL SONDEO OCIOSO BAJA A CUATRO SEGUNDOS, Y UNA PREMISA ESCRITA QUEDÓ DESMENTIDA.** El
comentario que fijaba los quince decía que bajarlo sería «**sin un solo beneficio clínico**»: la
medición del médico lo desmiente, porque lo que ve en esos quince segundos es la pantalla quieta con
sus imágenes ya llegadas. **El costo está medido**, que es lo que la tarea pide declarar: el cuerpo
de `GET /v1/estado` pesa **64 bytes** contra el conector falso (~150 en el contrato) y un turno
contra loopback tarda **1,5 ms** — de 4 a **15 pedidos/min**, de 0,25 a **0,94 KB/min**, de 0,12 a
**0,46 MB en ocho horas** y de 0,010 a **0,037 % de un hilo**. El de la tanda abierta **no se
movió**: sigue en los 4000 que el prompt 6 fijó entre 3 y 5 s, y `clnkSondeoMs()` sigue siendo el
dueño único aunque los dos valores ahora coincidan.

**TAREA C — LA REGLA QUE CIERRA LA TANDA ES DEL PUENTE, Y SON DOS MINUTOS.** `tanda_cierra` ya viene
calculado y `tanda_abierta` sale de compararlo con el reloj del puente (§P8). Los tres minutos que
el médico midió son esos dos **más** el turno de sondeo que tardaba en enterarse, sobre un envío
cuya **última** imagen llegó más tarde de lo que parecía.
⚠️ **NI EL SONDEO NI LA REAPERTURA DE LA BURBUJA LA REINICIAN, y esto se midió y no se supuso:**
ninguno de los dos toca `tanda_ultima`, que es de lo único de lo que cuelga el plazo.
Esta app **no puede** tocar el plazo del puente, así que lo que se agrega es una regla propia **más
corta** en una constante sola, `CLNK_SILENCIO_MS = 20000`, con **un solo dueño**
—`clnkSilencioCumplido`— leído por los **dos** caminos que deciden cuándo se puede decidir:
`clnkTandaAbierta`, que el sondeo consume en vez del `tanda_abierta` del puente, y `clnkGrupoListo`,
el filtro del aviso de siempre. Con la regla en uno solo, el cartel diría «Listo» mientras el aviso
sigue esperando dos minutos.
⚠️ **ESTO REVIERTE, POR ORDEN EXPRESA DEL MÉDICO, la regla del prompt 6 que decía «el plazo lo da
el puente y NO se duplica».** Lo que **no** cambia es que el puente sigue guardando los archivos su
plazo entero: no se borra ni se confirma nada antes de tiempo. Declarado en **P7-a**.
**FALLA HACIA «NO CERRAR»**: sin `tanda_ultima`, con una fecha que no se entiende o con la tanda
vacía devuelve `false` y manda el puente. Y **un PESTILLO** impide el ida y vuelta: una vez que la
app declaró cerrada una tanda no la vuelve a abrir, y lo que entra después **engorda** el cartel que
ya está en pantalla —la rama de actualizar, que retitula «Llegaron más imágenes del ecógrafo»—. El
pestillo se suelta cuando el **puente** dice que la tanda cerró.

**TAREA D — EL DEFECTO DE LOS «BOTONES PÁLIDOS QUE FUNCIONAN» ERA UNA LÍNEA.**
`_clnkAvisoApagarBotones` ponía la opacidad en un estilo **en línea** y `clnkAvisoAbrir` no la
borraba, así que el cartel siguiente nacía con `disabled = false` y la opacidad `.55` todavía
puesta. **Los dos caminos que lo producen, los dos sin pasar por `_clnkAvisoApagarBotones(false)`:**
`clnkBurbujaAbrir` —el que el médico usó— y la rama de ACTUALIZAR de `clnkRevisarImagenes`. Hoy el
aspecto va por una **clase** que la apertura limpia de los cinco en un solo lugar, y el apagado es
`disabled` de verdad más la clase: un botón deshabilitado no emite click, que es lo que impide el
estado al revés.
El cartel abierto deja de ser una pantalla sin nada que hacer: `CLNK_TANDA_BOTONES` pasa de cuatro
cadenas a **CINCO** entradas con su manejador, en el mismo orden que `dstPreguntar`, con los tres
destinos apagados y **Vista previa y Descartar vivos**, que piden la lista **recién al tocarlos**
(`_clnkTandaGrupo`).
⚠️ **`_clnkTandaEnPantalla` ES NUEVA Y HACE FALTA**: la vista previa reemplaza el cuerpo del modal,
y `clnkTandaCuerpo` —que no encuentra ahí su contador— lo **vacía** y repinta el dibujo encima,
borrándole al médico la tira que está mirando. La bandera viaja con el estado del aviso, así que
«Volver a la pregunta» devuelve también la capacidad de seguir actualizando el contador. Y
`clnkTandaCerrar` con la vista previa encima **no toca nada y no pierde la tanda**: con `_clnkTanda`
en `null` ese cartel se quedaba diciendo «Están llegando» para siempre.

**TAREA E — LOS NOMBRES QUE EL DATO TIENE EN EL ECÓGRAFO.** Los rótulos actuales **no se tocan**;
cada dato gana debajo una línea más chica, «En tu ecógrafo puede llamarse:», y el panel dice una
sola vez que **SCP = el equipo que recibe las imágenes (esta computadora)**. `_clnkDato` gana un
sexto argumento opcional, aparte de `nota` porque la dirección usa las dos a la vez.
⚠️ **SÓLO EL VINNO ESTÁ CONFIRMADO**, así que el panel **no dice de qué marca** es cada nombre:
dice «puede llamarse» y lista las formas. TC-975 lo mide buscando **once** nombres de marca y
exigiendo **cero**.

**TAREA F — «IMÁGENES SIN ESTUDIO» DE LA PESTAÑA IMÁGENES ESTABA DOS TANDAS ATRASADA.** Hay **dos**
pantallas que muestran la bandeja; ECO-CONECTOR-3 le agregó «Asignar» y ECO-CONECTOR-4 las
miniaturas **sólo a la de Guardados**, y la otra se quedó con texto y «Borrar» —su comentario
todavía decía «una miniatura invita a un gesto que todavía no existe», con las dos mitades de ese
argumento ya caducadas—. Hoy las dos usan el **mismo pintor** y ofrecen lo mismo.
**`clnkbBorrarUna(id, clase, k)` es nueva**: opera sobre el arreglo del registro —no sobre una
copia— y si no queda nada **borra el registro**. El visor gana «🗑 Borrar esta imagen», antes de
«Borrar el envío» porque es la acción más chica, con su confirmación propia.
⚠️ **NO TOCA NINGÚN ESTUDIO Y NO CONFIRMA NADA A CEIBOLINK, por construcción**: esta base no tiene
una sola ruta hacia `imgSlots` y los ids ya se confirmaron al entrar a la bandeja. TC-976 lo mide
censando **todos** los controles con id de la app antes y después y exigiendo que la cadena sea
idéntica.

**TAREA G — «NO PASA NADA AL INTENTAR MEDIR» ERA LITERAL.** El lightbox de una fija no tenía un
botón de medir, así que no había nada que tocar ni nada que dijera por qué. Hoy el mensaje exacto
—«Para medir, asignala a un estudio»— vive en **una** constante que leen un renglón a la vista y un
botón «📏 Medir».
⚠️ **EL BOTÓN VA SIN `disabled`**: uno deshabilitado no emite click, así que el médico tocaría el
único control que tiene que **explicarle** por qué está bloqueado y no pasaría nada. **La regla no
se toca**: las mediciones siguen viviendo dentro del estudio, y los cines siguen midiéndose —TC-977
lo fija con un control positivo que abre un cineloop y exige su botón de medir **y** la ausencia de
este mensaje—.

**TAREA H — LOS SEIS INTERMITENTES ERAN LA CDN, Y SE ARREGLÓ EN EL ARNÉS. P6-l QUEDA CERRADO.** La
causa es **una sola**: el caso corría antes de que la CDN entregara su biblioteca —«NO HAY jsPDF» en
TC-347, TC-348 y TC-350; `Chart is not defined` en TC-147— y **TC-99 caía por ARRASTRE**, porque
TC-147, del mismo lote, lanzaba a mitad del render del Laboratorio y dejaba esa pestaña a medio
pintar. Eso explica lo que P6-l no podía: **la CDN no está caída** —`curl` entrega el jsPDF en 0,43
a 0,56 s— y lo que no alcanzaba era **el momento en que el caso medía**.
`test_clinico.mjs` espera a **jsPDF, Chart y XLSX antes del primer caso**, con tope de doce
segundos, y **publica cuánto tardaron**. **No se tocó una línea de `index.html` ni una condición de
un caso**, que es lo que la tarea manda. ⚠️ **Y no se espera en silencio**: si alguna no llegó, el
encabezado lo dice y los casos salen rojos con su motivo. **Medido: los seis —más TC-143 y TC-535,
que esta casa declara con la misma causa— pasan 8 de 8 en CINCO corridas seguidas**, con las tres
bibliotecas en 250 a 500 ms; antes del arreglo, tres corridas dieron **1/6, 5/6 y 2/6**.

**COBERTURA: SIETE casos nuevos, TC-971 a TC-977**, uno por tarea de la A a la G, y los siete caen
contra `2a1bc79` con el mismo archivo de casos — tres por condiciones (ocho, dos y siete) y cuatro
por su **denominador declarado**, y **ninguno por excepción**. **TRES casos adaptados**: **TC-961**
en cinco condiciones —tres de cadencia, que leen la constante en vez del 15000 escrito a mano, y dos
**INVERTIDAS** por la tarea D: antes exigía que los cinco botones estuvieran apagados y ahora exige
que los dos de abajo **no** lo estén, así que falla por los dos lados—, **TC-970** y **TC-845** en
su condición de cadencia. Ninguno borrado y ninguno aflojado.
⚠️ **DOS DE LOS TRES ADAPTADOS LOS DESTAPÓ LA CORRIDA Y NO MI CENSO**: TC-970 y TC-845 afirmaban los
15000 con otros nombres de variable.

**LÍNEA BASE AL CIERRE: suite 979/985**, en **DIECIOCHO** lotes cubriendo los **985 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el árbol resellado, con los **985 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`cf41995d`), el pendrive `DISK_IMG` verificado **veinte** veces con sus **343** archivos de
`GEMS_IMG`, y **las tres bibliotecas de la CDN en los dieciocho lotes** —que es la tarea H
midiéndose a sí misma—. **Los siete casos nuevos y los tres adaptados, en verde.**
Los rojos son **seis**: los **cinco** que la orden declara conocidos —TC-182, TC-376, TC-406,
TC-551 y TC-903— y **TC-847**, que era **mío**: pasaba **aislado** y salía rojo en su **lote 15**.
Adaptado y vuelto a correr su lote entero: **55/55**, con el md5 del árbol idéntico al abrir y al
cerrar. **No se rehizo la pasada completa**, y se declara con su motivo: `index.html` **no cambió**
y el único archivo que se movió fue el de casos — el mismo criterio con que la 3A y el prompt 4 no
rehicieron la suya. **El estado real es 980/985 con los cinco rojos conocidos.**

⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE DESTAPÓ UNA REGRESIÓN MÍA Y EL ÁRBOL
CAMBIÓ DESPUÉS.** Dio **976/985** con **nueve** rojos: los cinco conocidos y **cuatro** que pasan
contra `2a1bc79` con el mismo archivo de casos, o sea los cuatro de esta tanda, y los cuatro
fallando también **aislados**.
**TC-840 ERA UNA REGRESIÓN REAL DEL PRODUCTO Y SE ARREGLÓ EN EL PRODUCTO**: `clnkLeerAjustes`
borraba el mensaje de `cfg-clnk-amsg`, y a esa función la llama el rebote que el **sondeo** arma en
cada turno — con el sondeo a cuatro segundos, el mensaje «Guardado. Cambiar el nombre reinicia el
receptor: por unos segundos no entran imágenes, y hay que cargar el nombre nuevo en el ecógrafo» se
borraba en cuatro, y **no alcanzan para leer dos renglones de una instrucción**. Hoy la limpieza
vive en los **gestos** del médico —guardar y abrir el panel— y no en la lectura de fondo: queda
**mejor** que antes de la tarea B. El árbol se reselló por eso, de `v20261121-0202` a
`v20261121-0308`.
Los otros tres eran de los casos, y los tres quedaron adaptados **sin aflojar una condición**:
**TC-850 (G) INVERTIDO** —afirmaba que «Sin estudio» no tiene miniaturas, que es justo lo que la
tarea F cambió—, **TC-873 (F)** y **TC-847 (F)**, que miden llamadas **explícitas** y a los que el
sondeo de cuatro segundos se les metía en la ventana de medición.
⚠️ **Y TC-847 ENSEÑÓ DOS COSAS.** Una: **parar el temporizador NO alcanza** — un turno ya en vuelo
sigue su curso, porque `_clnkSondear` es `async`, así que lo que lo cierra es dejar la escena en
`vacio`. Dos: **el diagnóstico engañaba**, porque `clnkAvisoCerrar` esconde el modal pero **no
vacía el título ni el párrafo**, así que el caso informaba el texto del aviso **anterior** y parecía
que el cartel de imágenes estaba encima; lo que fallaba era que `clnkAvisarEquipoNuevo` **no vuelve
por el mismo equipo en la misma sesión** y un turno del sondeo ya había avisado.

**VERIFICACIÓN AL CIERRE. Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos
nuevos.** **17 de 17** bloques de JS inline parsean. **CELULAR: 38 ALTA**, la línea base exacta —y
ninguno es de este prompt: son los `input.ind-chk` de los acordeones de Evidencia, `#ecoHdrBurger` y
`#cfg-clnk-on`, que es el **M5-n** que decide el médico—. **CERO** `innerHTML`, `eval(` y
`new Function` nuevos, **cero** claves y contraseñas. **Excel en 457 columnas y CERO campos
guardados nuevos**, por construcción.

⚠️ **TRES TRAMPAS QUE ESTA TANDA PAGÓ.** (1) El **acento grave** dentro de mis propios comentarios,
por trigesimotercera tanda seguida: el guardián de `_insertar_p7.py` lo cazó dos veces **antes** de
insertar y `node --check` una tercera, después de un reemplazo que metió uno en un comentario ya
insertado. (2) La **barra invertida** de una expresión regular, que no sobrevive al template: el
guardián también la abortó. (3) **UNA NUEVA, y queda escrita**: `.btn` declara
`transition: opacity .15s`, así que un `getComputedStyle` **inmediato** devuelve el valor de
**arranque** y no el de destino — la clase ya estaba puesta y el `cursor` y el `filter` ya eran los
nuevos, y la opacidad daba 1. El caso salía rojo sobre una app que se porta bien, y buscar un
`!important` que no existe costó una corrida. Declarada en **P7-j**.

⚠️ **LA MUDANZA DE «ESTADO VIGENTE» A `docs/archivo/` TAMPOCO SE HIZO, y se declara en vez de
dejarlo pasar en silencio**: la orden no la pedía y el presupuesto se fue en las nueve tareas y su
verificación. Es la **decimoquinta** tanda seguida que la posterga. Lo que hay que mudar hoy es todo
lo anterior a **MEDIR-4a**, o sea de **MEDIR-3 hacia atrás**.

Lo declarado, en **P7-a** a **P7-m** —con **P6-l CERRADO** por la tarea H—; el mapa, en
`docs/mapa/p7-burbuja-silencio-botones.md`; la guía manual contra CeiboLink real, en
`docs/GUIA_PRUEBA_P7.md`; el corredor de lotes, en `scripts/_lotes_p7.sh`; el insertador de casos
con su guardián de acentos graves, en `scripts/_insertar_p7.py`.

**El cierre de P6-j y P6-k (2026-11-20) — el rebote del sondeo con la pestaña oculta y la escena
propia de TC-964.** DOS arreglos y CUATRO commits. Sello **`v20261120-1207`**, md5 **`555ee5c0`**,
**187.983** líneas. Línea base **`ad38d37`**, el cierre del prompt 6. **Sin push: lo corre Maicol.**

**P6-j — LA GUARDA DEL DISPARO GANA UNA LÍNEA, Y NADA MÁS.** TC-845 (D) exigía **cero** pedidos al
conector con la pestaña del navegador oculta y salían **cuatro** —la cadena entera de
`clnkLeerEstado`—. La compuerta del sondeo funcionaba y el temporizador quedaba apagado: lo que
aterrizaba era el **rebote de 400 ms** que el bloque D arma en **cada** turno, armado con la pestaña
a la vista y disparado adentro de la ventana en que ya no lo está. Hoy la guarda del disparo
pregunta también por **`document.hidden`**.
⚠️ **NO SE TOCÓ `clnkPanelALaVista`, Y ES LA DECISIÓN DE FONDO**: esa función mide la **caja del
nodo** —y hace bien, porque esconder la pestaña del navegador no le quita la caja: medido, devuelve
`true` con la pestaña oculta— y la leen **seis** sumideros donde esa pestaña está a la vista por
definición. Y **no sirve `clnkSondeoDebe()`** en su lugar: pide además el vínculo, así que
cambiaría la conducta de esos seis.
**Medido con `scripts/_probe_p6_845.mjs`**, con su control de la hipótesis: la escena 1 pasa de
**cuatro pedidos a CERO**, con `clnkPanelALaVista()` **todavía en `true`** ahí —o sea que esa
función no cambió—, y la escena 2 —el rebote disparado **antes** de ocultar— sigue en **cero**.

**P6-k — UNA ESCENA CON IDS PROPIOS, Y `index.html` NO SE TOCA.** TC-970 pasaba **3 de 3 aislado** y
salía rojo en el lote 18 porque el bloque **D de TC-964** —del mismo lote— usaba la escena
`unaSuelta` y le **gastaba el aviso**: el aviso no vuelve por las mismas imágenes en la misma
sesión y los 978 casos corren en UNA página. El conector falso gana **`unaSuelta4`** —id `img_z4`—
y el bloque apunta ahí. **Quinta vez que esta casa paga esa trampa**, y la quinta escena con id
propio por el mismo motivo.
⚠️ **Y AL ESCRIBIR SU COMENTARIO PAGUÉ EL ACENTO GRAVE DENTRO DEL CUERPO DE UN CASO**, por
trigesimosegunda tanda seguida. `node --check` lo cazó con un «missing ) after argument list» que
apuntaba a la línea del `caso(` y no a la del acento.

**LO MEDIDO.** **TC-845, TC-964 y TC-970 pasan 1/1 corridos aislados**, y el grupo **TC-961 a
TC-970 da 10/10**. **Semgrep 126 WARNING / 0 ERROR**, **celular 38 ALTA**, **sin huérfanos nuevos**
y **17 de 17** bloques de JS inline parsean —las cuatro la línea base exacta, corridas **una por
vez** con la máquina sola—.

**Suite completa: 966/978**, en los **dieciocho** lotes, en UNA sola pasada sobre el árbol sellado,
con los **978 ejecutados**, el md5 de `index.html` **idéntico** antes y después (`555ee5c0`) y el
pendrive `DISK_IMG` verificado **veinte** veces con sus **343** archivos de `GEMS_IMG`. **TC-845 y
TC-970 en verde**, que es lo que esta pasada venía a arreglar.
Los rojos son **doce**: los **cinco** conocidos —TC-182, TC-376, TC-406, TC-551 y TC-903—,
**TC-753** y **SEIS** intermitentes.
⚠️ **TC-753 TENÍA RAZÓN, Y ES UN COSTO DE ORDEN QUE QUEDA ESCRITO**: la pasada corrió **antes** de
escribir la documentación, así que el árbol ya estaba sellado en `v20261120-1207` y `CLAUDE.md`
todavía publicaba `v20261120-0019`. Con la documentación al día **vuelve a verde** y su **lote 14 se
rehizo entero**. **El sello se escribe acá ANTES de la pasada, o el caso sale rojo con razón.**
⚠️ **Y LOS SEIS INTERMITENTES —TC-99, TC-147, TC-347, TC-348, TC-350 y TC-796— NO SON DE ESTOS DOS
ARREGLOS, y está medido de la forma que esta casa manda**: en un worktree sobre **`ad38d37`** —el
árbol **anterior**, md5 `0a1b2c03`, el mismo que la pasada de ayer dejó en 971/978—, con el
**mismo** archivo de casos y el mismo conector falso y sólo el `index.html` distinto, los seis
fallan **6 de 6**; en el árbol vivo esa misma selección da **5 de 6**, o sea que el viejo falla
**más**. Y los seis fallan **corridos estrictamente solos**: **0/1 los seis**, así que no es
sensibilidad de lote.
**La causa visible es la CDN sin llegar a tiempo** —TC-347 lo dice con todas las letras, «flujo=NO
HAY jsPDF», el mismo síntoma que TC-535 y TC-143 ya tienen declarado— y flapea: tres corridas de la
misma terna dieron **1/3** y **0/3**.
⚠️ **PERO LA CDN NO ESTÁ CAÍDA, Y ESO QUEDA SIN EXPLICAR**: `curl` le saca el jsPDF en **0,43 a
0,56 s**, y una sonda propia que abre `index.html` en el mismo Chrome y espera **seis segundos**
encuentra los **cinco** scripts en **200** y `jspdf`, `Chart` y `XLSX` **definidos**. El archivo
llega; lo que no alcanza es el momento en que el caso mide. **TC-796 falla por otra cosa** —«0
editables»— y **TC-99** por una condición de contenido, así que no todos comparten la causa.
**Ninguna condición se aflojó y ningún caso se tocó**: los seis quedan declarados en **P6-l**, con
lo que falta medirles —cuatro corridas de cada lado, que es lo que esta casa exige para un
intermitente—. **TC-99** y **TC-147** ya estaban declarados como intermitentes; los otros cuatro no,
y quedan declarados ahora.

Lo declarado, en **P6-j** y **P6-k** (RESUELTOS), **P6-l** (los seis intermitentes) y **P6-m**
(TC-753); el mapa, en `docs/mapa/p6-tanda-burbuja-formatos.md` § 4; la guía, en
`docs/GUIA_PRUEBA_P6.md`, con su paso de la pestaña oculta.

**El prompt 6 (2026-11-20) — la tanda, la burbuja, los formatos del buzón y los datos del
ecógrafo.** ONCE bloques, A a K, y los once se hicieron. OCHO commits, uno por bloque o por par de
bloques. Sello **`v20261120-0019`**, md5 **`0a1b2c03`**, **187.974** líneas. Línea base
**`7873930`**, el cierre del prompt 5 y a la vez `origin/main`. **Sin push: lo corre Maicol.**

**NADA CLÍNICO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas. Lo que este
prompt movió son textos, un ruteo por formato, una cadencia de sondeo y dos lecturas nuevas del
canal local. Y **CERO** `input`, `select` y `textarea` nuevos con `id`, que deja todo esto fuera del
censo del estudio y del Excel **por construcción**: cero campos guardados nuevos y las **457**
columnas quietas.

**EL BLOQUE 0 — LA CAUSA DEL PUNTO D ERAN DOS COSAS INDEPENDIENTES, Y LA HIPÓTESIS DE LA ORDEN
EXPLICABA LA MITAD.** Reproducido con el gesto del médico en el Chrome del sistema, no leyendo:
(1) **`_clnkAvisadas` no se vaciaba al descartar**, y el puente deriva el `id` de cada imagen del
**contenido** del archivo, así que el mismo archivo re-enviado vuelve con el **mismo id** —para
`clnkRevisarImagenes` eso es indistinguible de «ya se avisó»—; con la lista vaciada a mano y **sin
tocar nada más** el aviso volvía, y con ids nuevos salía igual. (2) **El sondeo NUNCA refrescaba
la tarjeta**: con el panel a la vista y la lista vacía decía «sin imágenes esperando», entraban
**OCHO** y se sondeaba, y seguía diciendo lo mismo; sólo `clnkLeerEstado()` a mano la movía.
**Arreglar sólo la primera habría dejado el segundo síntoma intacto.**

⚠️ **Y `dstLeer` YA FUNCIONABA, lo que cambió qué había que hacer en el bloque E:** la puerta de
los tres sumideros clasifica por los **BYTES** con `_firmaArchivo`, así que un JPG ya entraba como
imagen y un MP4 como video. Lo roto eran `_clnkPrevMini` y `clnkPrevAbrir`, que llamaban a
`_dcmImgLeer` **sin preguntar** — y esa función lanza, textuales, los dos mensajes que el médico
vio: «no tiene la marca «DICM» en el byte 128» y «el archivo es demasiado corto para ser un DICOM».
**Lo roto era mirar, no adjuntar.**

**BLOQUE A — EL CARTEL SALE CON LA PRIMERA IMAGEN.** `clnkTandaDe(d)` lee los cuatro campos de
`GET /v1/estado` y pregunta por el **TIPO** de `tanda_abierta` y no por su verdad: con un `!`, un
puente que no manda el campo y uno que manda `false` se leerían igual. El cartel sale con el dibujo
de las imágenes viajando —SVG por `createElementNS`, cero `innerHTML`— y los cuatro destinos
**apagados**; al cerrar la tanda dice «Listo: el envío terminó.», los botones se prenden y el
dibujo **se para**. El sondeo pasa a **4 s** mientras hay tanda abierta, con `clnkSondeoSync`
todavía idempotente.
⚠️ **DURANTE LA TANDA ABIERTA SOLO SE USA `GET /v1/estado`**, que no lleva token y pesa ~150 bytes:
por eso el cartel dice **cuántos** y no **de quién** —esa ruta a propósito no dice el equipo—. Con
un sondeo de cuatro segundos pidiendo la lista con token, el panel bajaría el inventario del
conector quince veces por minuto.
⚠️ **Y DICE «ARCHIVOS» Y NO «IMÁGENES»**, apartándose de la frase de ejemplo del contrato:
`tanda_imagenes` cuenta TODO lo que entró, y «están llegando 4 imágenes» sobre un PDF y un TXT es
exactamente el defecto que el médico reportó.
⚠️ **EL PLAZO LO DA EL PUENTE Y NO SE DUPLICA.** `CLNK_VENTANA_MS` queda **sólo** como camino viejo.

**BLOQUE B — LA BURBUJA.** Con la ✕ y la tanda abierta el cartel se **achica** a una burbuja abajo
a la derecha, con la misma animación —el mismo dibujo, reusado— y el número subiendo; al cerrar la
tanda dice «Llegaron N archivos — tocá para elegir» y **late** con un ciclo de 2,6 s. **NO SE
REABRE SOLA.**
⚠️ **EL RINCÓN ESTÁ MEDIDO:** a 1280×900 no hay un solo elemento fijo ni pegajoso ahí —el toast
vive abajo **al centro** en la capa 999— y cero botones tienen su centro en el rincón de 170×170.
La burbuja va en la capa **690**: por debajo de los modales (700) y del toast (999), **sin moverle
la capa a nadie**.
⚠️ **DOS DEFECTOS REALES QUE LA SONDA DESTAPÓ Y LA LECTURA NO:** el cartel **volvía solo** en el
turno siguiente al cierre de la tanda —el turno caía en `clnkRevisarImagenes`, que no sabe nada de
la burbuja, así que «no se reabre sola» duraba UN turno— y a 1000 px la burbuja **tapaba TRES
botones** del selector de estilo del informe, medido con `elementFromPoint`. Lo segundo no se
cierra moviéndola: la burbuja **reserva su alto** en el cuerpo, con el alto **medido** y no escrito,
y lo **devuelve** al irse.

**BLOQUE C — EL CARTEL CUENTA LAS CUATRO CLASES.** `dstCuenta` contaba **dos** —«video» era un
cineloop y TODO LO DEMÁS una fija— así que un TXT salía como «1 imagen». `_clnkClase` es el dueño
único, con las cuatro **disjuntas** y en un orden que no es arbitrario: informe manda sobre todo
—un PDF tampoco se ve, pero «1 informe» dice MÁS—, después `se_puede_ver === false` manda sobre el
tipo —un TIF llega con `tipo: 'imagen'`—, después video, y lo que queda es imagen. El equipo se
nombra con `clnkNombreEqDe`: apodo, si no `nombre_para_mostrar`.
⚠️ **SE COMPARA CONTRA `false` Y NO CON UN `!`:** contra un puente 1.1 el campo no viene y
`!undefined` es verdadero — todas las imágenes de un DICOM se contarían como «no se pueden ver».
⚠️ **Y LA CUARENTENA SE CUENTA SOBRE **TODAS** LAS TANDAS, que salió de medir el contrato:** es por
equipo y un lote es por equipo, así que `en_cuarentena` de un grupo **visible** es siempre cero, y
contándolo por lote la frase de §P8 quedaba **inalcanzable**.
**Y `clnkAgrupar` PASA A AGRUPAR POR EL `lote` DEL PUENTE**, que es lo que §P8 prohíbe duplicar con
todas las letras.

**BLOQUE D — LAS REPETIDAS VUELVEN A AVISAR.** `clnkDescartar` **olvida** el id que acaba de
destruir y lo **anota** en `_clnkDescartadas`, que es lo que permite decirle al médico que ya las
había descartado y que el ecógrafo las volvió a mandar; y el sondeo llama a `clnkRefrescar`, que
trae sus dos guardas puestas.
⚠️ **NO ALCANZA CON VACIAR LA LISTA ENTERA, y por eso hay DOS listas:** sin `_clnkAvisadas` un aviso
cerrado con la ✕ vuelve cada quince segundos. Se olvidan **sólo** los ids que se destruyeron, y
**sólo** si el puente los borró de verdad — un 503 deja la imagen allá. Los dos controles están en
el caso.

**BLOQUES E y F — EL FORMATO DECIDE CÓMO SE MIRA.** `clnkFmtDe` es el dueño único de la ficha de
los doce formatos del §P2, con **cuatro** salidas: DICOM al visor de siempre, imagen al lightbox,
video al reproductor **sin «Capturar frame»** —mirar no es decidir—, y lo que no se ve **no se baja
y no se abre**. El reproductor se partió en dos (`videoVerBlob(blob, conCaptura)`) sin cambiarle
una línea de comportamiento. Los formatos que no se ven salen en una **tarjeta** con su ícono y su
sigla, la lista de los aceptados **derivada de la tabla**, y **SOLO el botón Descartar** —lo que
reemplaza lo que el documento del puente propone sobre adjuntarlos—.
**Una foto del buzón entra a los TRES destinos, y un VIDEO también entra a un estudio guardado** —
el camino que **no existía**: `CeiboVideo` sólo tenía `guardar`, que **reemplaza** todos los videos
del estudio.
⚠️ **UN CINELOOP DICOM PERDÍA SU MARCA 🎬** cuando el icono salió sólo del formato: los seis de la
tira de TC-877 salieron 📷. Era una **pérdida** de información, no una mejora.
⚠️ **Y UNA CABECERA `ftyp` DE 32 BYTES NO ES UN VIDEO:** `_firmaArchivo` la reconoce —lo único que
mide son cuatro bytes— pero `_videoPoster` no saca un cuadro de algo sin un solo fotograma. El
falso lleva ahora un MP4 **real** de 1.491 bytes, un color de 32×32 por dos décimas generado con
ffmpeg y embutido como texto. **Sin un dato de nadie: es un color.**

**BLOQUES G, H e I.** Cada dirección con su rótulo —**cable** o **Wi-Fi**, y **«desconocido» NUNCA
se escribe**—, las sin enlace **apagadas** pero legibles y copiables, `null` **normal** porque un
dato que falta no es un «no», y las 169.254 al final con una partición **estable**: lo único que
esta pantalla mueve. Panel de carpeta compartida con la frase de la contraseña y **CERO campos**
para escribirla, medido. El umbral del aviso de espacio lo da **`bytes_aviso`** con dos guardas, y
el tope se dice tal cual lo informa el puente —**dejó de ser 2 GB fijos**—. Y la fila donde el
médico aprieta PERMITIR dice el nombre en criollo y distingue **«copiado a mano»** de **«por
red»**, que es la diferencia que §P5 explica y que no se puede omitir.

**BLOQUE J — LA REGLA VIEJA NECESITABA CÓDIGO NUEVO.** Los otros ocho bloques fueron dejando su
camino viejo, pero faltaba el aviso: §P8 describe **dos** reglas y la de la 1.3 es «avisar recién
cuando `lote_cierra` ya pasó», y la app avisaba en el acto. `clnkGrupoListo(g)` toma el
`lote_cierra` **más nuevo** del grupo —el cierre **se corre** cuando entra otra imagen— y sin el
campo el grupo está **listo**, que es la regla de antes de la 1.3: hacerlo esperar lo dejaría sin
avisar nunca.

**EL ARNÉS:** el conector falso pasa a hablar el contrato **1.4** con una **compuerta por versión**
—cada campo detrás de la versión que lo trajo— así que una sola sonda mide también el bloque J.
Suma los cuatro campos de la tanda, `bytes_aviso`, la lista `tandas` con su lote derivado como el
puente lo deriva, `nombre_para_mostrar`, `origen`/`formato`/`se_puede_ver`/`lote`, el
`tipo`/`enlace` de cada dirección, `carpeta_compartida`, el `Content-Type` por formato con
`nosniff`, los dos equipos de carpeta y **dieciséis escenas nuevas**.
⚠️ **Su `t0` pasó de tres a cinco minutos:** con tres, las escenas de antes del prompt 6 quedaban
con la tanda **abierta** y sus botones apagados.

**LOS DOS MOTORES:** Chrome del sistema y WebKit, en 1440, 1280, 1000, 768 y 390 px, en los dos
temas **reales** —puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda—:
**32 cruces**, **UNA** sola combinación de valores, con **CERO errores de consola y de página**.
Las **dos** diferencias son declaradas: con «reducir animaciones» del sistema las dos animaciones
se detienen **dejando el dibujo visible** (`animando` 3 → 0 y el latido en `none`), que es lo que el
bloque B pide; y la burbuja mide **46 px en Chrome y 47 en WebKit**, que es métrica de fuente.
⚠️ **WebKit de Playwright no es Safari, y se declara.**
⚠️ **Y LA PRIMERA CORRIDA DE ESA SONDA MIDIÓ SOBRE UN DENOMINADOR VACÍO**: con `equipos: 5` viene
un equipo esperando decisión y **el aviso de equipo nuevo gana**, así que `svg:false` y `viajan:0`
en los 32 — que se lee igual que «el cartel no sale». Es `equipos: 4`.

**Cobertura: TC-961 a TC-970**, uno por bloque, cada uno cayendo contra el árbol anterior de **su**
bloque. **UN caso adaptado, TC-839**: su control positivo afirmaba el literal `'1.1.0'` del conector
falso, que esta tanda llevó a 1.4; hoy lee la versión **de la escena**, así que un cambio futuro de
versión no lo hace caer por algo que no es suyo.

**Línea base al cierre: suite 971/978**, en **DIECIOCHO** lotes cubriendo los **978 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el árbol sellado, con los **978 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`0a1b2c03`) y el pendrive `DISK_IMG` verificado **veinte** veces leyendo DICOMDIR, con sus **343**
archivos de `GEMS_IMG` declarados en cada control.
Los rojos son **siete**: los **cinco** que esta casa ya declara conocidos —TC-182, TC-376, TC-406,
TC-551 y TC-903— **más DOS que son MÍOS y quedan ABIERTOS, declarados y no tapados**:

- ⚠️ **TC-845 es un DEFECTO REAL de esta tanda, y está medido con control de la hipótesis.** Su
  bloque (D) exige **cero** pedidos con la pestaña del navegador oculta y encuentra **cuatro**:
  `/v1/estado`, `/v1/conexion`, `/v1/equipos` y `/v1/ajustes`, que son la cadena entera de
  `clnkLeerEstado`. **La compuerta del sondeo funciona** —`clnkSondeoDebe()` da falso y
  `_clnkSondear` no manda nada propio—; lo que aterriza es el **rebote de 400 ms** que el bloque D
  arma en **cada** turno al llamar a `clnkRefrescar()`, armado mientras la pestaña estaba a la
  vista y disparado adentro de la ventana en que ya no lo está. Su guarda al disparar,
  `clnkPanelALaVista()`, sigue diciendo que **sí**: mide la **caja del nodo**, y esconder la pestaña
  del navegador no le quita la caja —medido, `true` con la pestaña oculta—. El comentario de esa
  función dice «el médico pudo apagar el módulo o **cambiar de pestaña**», y la pestaña que no ve es
  justamente la del navegador. **Falla contra el lado barato**: es **una** ronda de cuatro pedidos a
  loopback, una sola vez, y **el temporizador sigue apagado**, así que no hay sondeo que siga
  corriendo. Medido: contra `7873930`, con el **mismo** archivo de casos y el mismo conector falso,
  TC-845 pasa; y dejando que el rebote dispare **antes** de ocultar, con la pestaña oculta da
  **cero**. **NO se arregló en esta pasada**, por la regla del prompt de informar antes de tocar
  código nuevo. El arreglo es **una línea**: agregarle a la guarda del disparo la visibilidad de la
  pestaña del navegador. **No se toca `clnkPanelALaVista`**, que la leen seis sumideros donde la
  pestaña del navegador **está** a la vista por definición. → **P6-j**
- **TC-970 es sensibilidad de lote y es de mi arnés, no de la app**: pasa **3 de 3 corrido aislado**
  y sale rojo en su lote por la condición del 1.1.0. La causa está medida: **TC-964**, del mismo
  lote y de esta misma tanda, usa la escena `unaSuelta` antes de pasar a la suya, y el aviso **no
  vuelve por las mismas imágenes en la misma sesión** —los 978 casos corren en UNA página—. Es la
  quinta vez que esta casa paga esa trampa, y mi propio bloque D ya la había pagado creando
  `unaSuelta3`. El arreglo es del conector falso y del caso, **no de `index.html`**: una escena con
  ids propios. → **P6-k**

**Ningún rojo nuevo ajeno a la tanda**, y los otros nueve casos nuevos y el adaptado en verde.

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17
bloques de JS inline parsean.** **CELULAR: 38 ALTA**, la línea base exacta. **CERO `eval(` y
`new Function` nuevos**, **cero** claves y contraseñas, **cero** `iframe` nuevos y **UNA** sola
aparición de `innerHTML` en el diff, que es el **comentario** que declara que el dibujo se arma con
`createElementNS`. **Excel en 457 columnas y CERO campos guardados nuevos**, por construcción.
⚠️ **EL ACENTO GRAVE DENTRO DE MIS PROPIOS COMENTARIOS, VEINTIDÓS VECES EN ESTA TANDA** —en el
cuerpo de seis casos—, por trigésima primera tanda seguida. Lo que lo cerró es de método: el cuerpo
de cada caso se escribe en **su propio archivo** y lo inserta `insertar.py`, que los cuenta y
**aborta** antes de insertar nada.
⚠️ **Y LA SUITE SE CREYÓ COLGADA SIETE HORAS POR UNA TRAMPA DEL VIGILANTE, NO DE LA SUITE**: el
`until ! pgrep -qf "_lotes_p6.sh"` que esperaba su fin **se empareja a sí mismo** —su propia línea
de comando contiene esa cadena—, así que no termina nunca. La suite había cerrado a la hora.

El mapa, en `docs/mapa/p6-tanda-burbuja-formatos.md`; el inventario del bloque 0, en
`docs/INVENTARIO_P6.md`; lo declarado, en **P6-a** a **P6-k**; la guía manual contra CeiboLink
1.4.0 real, en `docs/GUIA_PRUEBA_P6.md` (**14** pasos; **15** desde el cierre de P6-j); las sondas, en `scripts/_probe_p6base.mjs`,
`_probe_p6a.mjs`, `_probe_p6b0.mjs`, `_probe_p6b.mjs`, `_probe_p6dos.mjs` y
`_probe_p6_845.mjs` —la del defecto—, cada una con su cuerpo aparte; el corredor de lotes, en
`scripts/_lotes_p6.sh`.

**El prompt 5 (2026-11-19) — la calibración en milímetros, el cartel que tapaba el visor, los dos
textos de CeiboLink y «Ir al estudio».** CUATRO arreglos chicos y un commit. Sello
**`v20261119-1634`**, md5 **`6ff0372e`**, **186.658** líneas. Línea base **`35a7c97`**, que era a
la vez `origin/main` y el último commit pusheado. **Sin push: lo corre Maicol.**

**NADA DE CÁLCULO SE MOVIÓ, y es medible**: cero cortes, cero umbrales, cero fórmulas, cero
unidades internas. Lo que cambió son **textos**, un **orden de capas** y **dos líneas de
navegación**. Y **CERO** `input`, `select` y `textarea` nuevos con `id`, que deja todo esto fuera
del censo del estudio y del Excel **por construcción**: cero campos guardados nuevos y las **457**
columnas quietas.

**PUNTO 1 — LA CALIBRACIÓN A MANO HABLA EN MILÍMETROS EN LOS DOS LUGARES, Y EL NÚMERO HAY QUE
ESCRIBIRLO.** El cartel de la guía decía «escribí cuántos **centímetros** hay entre los dos» y el
cuadro que aparecía después preguntaba «en **milímetros**» **con «10» ya escrito**: quien leía el
cartel y aceptaba ese 10 se quedaba con la escala **diez veces mal**, y desde ahí cada distancia de
esa imagen salía diez veces chica **con el aspecto de un número medido**. No hay segunda red: en
una fija del ecógrafo la escala manual es la única que esa imagen tiene.
El `prompt` nativo se reemplazó por un cuadro propio —`_medCalPedirMm`, que devuelve una promesa—
porque un cuadro del navegador **no puede** llevar la unidad al lado ni un botón que se niegue a
aceptar un campo vacío. **El campo nace vacío**, el botón **arranca apagado** y se prende recién
con un número mayor que cero, al lado dice **mm** y debajo **«1 cm = 10 mm»**. La confirmación
—**«Escala fijada: la línea marcada = N mm»**— sale del **dueño único** `_medCalFrase` y la dicen
el aviso del momento **y** el panel guía cada vez que se vuelve a medir, delante del factor por
píxel, que se queda porque es lo único que permite auditar una medición.
⚠️ **NI UN SOLO `id` EN SUS NODOS**: el censo, el Excel y `limpiarCampos` recorren `input[id]`, así
que un campo con id entraría a las 457 columnas **por existir**. Se alcanza por `data-med-calmm`,
el mismo recurso que el selector de cineloop — y es lo que permite que la prueba lo maneje **con el
gesto real**, escribiendo y apretando, en vez de sustituir una función del navegador.
⚠️ **LA VISTA SE CAPTURA ANTES DEL `await` Y SE VUELVE A ENTRAR EN ELLA PARA ESCRIBIR.** `cv.onclick`
va envuelto en `_vBind`, cuyo `finally` repone la vista anterior en cuanto la parte **sincrónica**
vuelve: con un `await` en el medio, calibrar en la vista B escribiría en la **A**. Con el `prompt`
nativo el problema no existía porque bloqueaba el hilo — es el precio de haberlo cambiado, y es la
misma trampa que «Listo» del Simpson y `vistaCerrarUna` ya pagaron. Y **se vuelve a mirar el estado
después del `await`**: si la imagen cambió, `medCambioDeImagen` ya apagó `_medCalibrando` y el largo
recién escrito es de una imagen que ya no está. **Falla hacia NO calibrar.**
El texto de la **velocidad** nombra ahora su propia unidad —**m/s**, la que su cuadro pide— y de
paso deja de describir mal el mecanismo de MEDIR-3: son **dos valores cualesquiera** y no «el cero
y otro». **La velocidad sigue con dos `prompt` nativos** y el **eje del tiempo sigue sin calibrarse
a mano** (**P5-d**, **P5-e**).

**PUNTO 2 — EL CARTEL DE LA VISTA PREVIA DEJA DE TAPAR LA IMAGEN, Y LA CAUSA ERA ORDEN DE CAPAS.**
`#clnkav-ov` vive en la **capa 700**; el visor de cineloop en la **400** y el lightbox de una fija
en la **402**, así que el visor se abría **debajo** y la caja opaca de 440 px le tapaba el centro.
**No es de un sistema operativo**: por eso pasaba igual en Windows y en Mac. Hoy
`_clnkPrevTapar()` lo **esconde** —y no lo cierra: `clnkAvisoCerrar` apaga el estado, **olvida el
grupo** y borra los cinco manejadores, con lo que «← Volver a la pregunta» se quedaría sin nada a
donde volver— y `clnkPrevDestapar()` lo repone desde los **dos** cierres de visor.
⚠️ **NO SE TOCÓ LA CAPA DE NINGÚN MODAL**, que es la otra forma de arreglarlo y pondría el visor por
encima de todo lo demás. ⚠️ **SE TAPA DESPUÉS DE ABRIR EL VISOR**: si el visor no llegó a abrirse,
el cartel se queda visible, que es el lado seguro. ⚠️ **Y NO REPONE UN CARTEL QUE YA SE CERRÓ**: con
`_clnkAvisoAbierto` en falso, reponer el `display` dibujaría un **modal fantasma** con sus botones
apuntando a una pregunta que ya no existe.

**PUNTO 3 — LOS DOS TEXTOS DE LA TARJETA.** «Es la que conviene dar.» pasa a **«CeiboLink sugiere
ésta.»**: la marca de `probable` la pone **el conector** y esta app no la puede verificar —no sabe
si el adaptador que el sistema llama «Wi-Fi» es inalámbrico, ni al revés—, así que dicho como
recomendación propia un acierto y un error se leen igual. Y el mensaje de la vinculación **deja de
quedar pegado**: `_clnkVmsgLimpiar` lo vacía en **un** lugar y lo llaman «🔄 Actualizar» —que pasó a
tener su propia función— y la apertura del panel.
⚠️ **EL VACIADO NO VA DENTRO DE `clnkLeerEstado`, Y ES LA DECISIÓN DE FONDO**: `clnkVincular` y
`clnkDesvincular` escriben su mensaje y **la llaman al final**, así que vaciarlo ahí borraría el
resultado que acaban de escribir. **TC-959 lo fija con un control explícito.**

**PUNTO 4 — «Ir al estudio» ABRE EL ESTUDIO, Y LA CAUSA ESTÁ MEDIDA.** `igImgVisorCerrar` pone
`_igVisor` en `null`, y el manejador leía `_igVisor.id` **después** de llamarla: el **TypeError** se
llevaba el manejador entero, la imagen se cerraba —esa parte sí corría— y `verDetalleInforme` **no
llegaba a correr nunca**. Reproducido contra `35a7c97`: `Uncaught TypeError: Cannot read properties
of null (reading 'id')`.
⚠️ **Y DOS FUNCIONES MÁS ABAJO, `igImgVisorMedir` YA TENÍA EL ARREGLO ESCRITO CON SU COMENTARIO
explicando esta misma trampa**: eran las mismas dos líneas, una con la copia del id y la otra sin
ella — por eso «Medir» abría el estudio y «Ir al estudio» no. El arreglo es copiar el id a una local
antes de cerrar, **no toca ninguna otra pantalla** y **«Medir» no se tocó**, por orden expresa.

**Cobertura: TC-957 a TC-960**, los cuatro cayendo **0/4 contra `35a7c97`** con el mismo archivo de
casos —tres por su denominador declarado y **TC-960 por sus condiciones reales, con la excepción
en la mano**—. **DOS casos adaptados: TC-187**, que pasa a manejar el cuadro propio con el gesto
real y gana una condición, y **TC-838**, **INVERTIDO** (exige la frase nueva **y** que la vieja ya
no esté); los dos caen también contra la línea base.
⚠️ **TC-187 ES SENSIBLE AL LOTE Y NO ES DE ESTA TANDA, y está medido**: con `--solo` falla por
cuatro condiciones de su **primer** bloque —el de la escala del archivo, que esta tanda no toca— y
falla **igual, por las mismas cuatro y con la misma tolerancia, contra el árbol anterior y con el
archivo de casos anterior**. Corriendo solo, el canvas no tiene ancho útil y los dos clics se mapean
al mismo punto. **En su lote sale verde** (**P5-a**).
⚠️ **Y EL SUSTITUTO DEL `prompt` SE DEJÓ PUESTO EN TC-187 COMO RED**: contra un árbol viejo el cuadro
nativo **bloquea la página para siempre** y la batería entera queda colgada esperando un clic que
nadie da. **Lo pagó una corrida de verificación de esta tanda.**

**Línea base al cierre: suite 963/968**, en **DIECIOCHO** lotes cubriendo los **968 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el árbol sellado, con los **968 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`6ff0372e`) y el pendrive `DISK_IMG` verificado **veinte** veces leyendo DICOMDIR, con sus **343**
archivos de `GEMS_IMG` declarados en cada control. Los rojos son **TC-182, TC-376, TC-406, TC-551 y
TC-903**, los cinco que esta casa ya declara conocidos. **NINGÚN ROJO NUEVO**, y los cuatro casos
nuevos, los dos adaptados y **TC-753** en verde.

⚠️ **Y EL LOTE 18 SE REHIZO ENTERO DESPUÉS DE LA PASADA, con su motivo**: al revisar la cobertura
se vio que TC-958 ejercitaba **un solo** visor —el del cineloop— y la vista previa abre **dos**,
porque el lightbox de una imagen fija es otro nodo con su propia capa y su propio cierre. O sea que
la mitad del arreglo del punto 2 estaba sin cubrir y el caso no lo decía. Se le agregaron dos
condiciones y el lote entero volvió a correr: **33/33**, con el md5 de `index.html` **idéntico**
al abrir y al cerrar. **No se rehizo la pasada completa**: `index.html` no cambió y el único
archivo que se movió fue el de casos. Es el mismo criterio con que la 3A y el prompt 4 no
rehicieron la suya.

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17
bloques de JS inline parsean.** **CELULAR: 38 ALTA**, la línea base exacta. **CERO `innerHTML`,
`eval(` y `new Function` nuevos** y cero claves ni contraseñas.
⚠️ **EL ACENTO GRAVE DENTRO DE MIS PROPIOS COMENTARIOS, TRES VECES EN ESTA TANDA** —en el cuerpo de
dos casos y en una adaptación—, por trigésima tanda seguida. Las tres las cazó el guardián que
cuenta los acentos graves **antes** de insertar, más `node --check`.

El mapa, en `docs/mapa/p5-calibracion-capas-navegacion.md`; lo declarado, en **P5-a** a **P5-g**;
la guía manual, en `docs/GUIA_PRUEBA_P5.md` (**14** pasos); el corredor de lotes, en
`scripts/_lotes_p5.sh`.

**El prompt 4 (2026-11-18) — la diástole sin conteos, la dobutamina, el TRIV, Referencias y el
aviso de independencia.** NUEVE puntos y SEIS commits de código, uno por tema. Sello
**`v20261118-1640`**, md5 **`ec205ee0`**, **186.399** líneas. Línea base **`4d5c0a4`**, que era a la
vez `origin/main` y el último commit pusheado.

**DOS DE LOS NUEVE PUNTOS NO SE IMPLEMENTARON, Y LOS DOS POR MEDICIÓN.** El **4** —el strain
GLOBAL del VD en cuatro tramos— porque **la fuente no coincide**: la Tabla 1 de la ASE 2025
(hoja 5, folio **145**, comprobado en el pie impreso) trae **DOS** filas de strain del VD, y los
cortes que la orden pide —`>20 | ≤20 a ≥15 | <15 a ≥11 | <11`— son los de la fila de la **pared
libre de tres segmentos**, que esta aplicación **ya gradúa en esos cuatro tramos desde la 3A**. La
fila del strain **global de seis segmentos** publica otros —`>17 | ≤17 a >13 | ≤13 a >9 | ≤9`—, es
otra magnitud y la aplicación **no tiene campo** para ella. Es lo mismo que **P3A-b** ya declaraba.
Y el **8** porque la orden decía «SOLO INFORMAR».

**PUNTO 1 — LA DIÁSTOLE DEJA DE PUBLICAR EL CONTEO EN EL TEXTO ESCRITO.** De los **cuatro**
algoritmos, el único que lo publicaba era la **ASE 2025 en ritmo sinusal**, con la constante `nPar`
interpolada en **SEIS** ramas. La ASE/EACVI 2016 lo había perdido en la 3A; la BSE 2024 **nunca** lo
tuvo —sus frases ENUMERAN los parámetros que votaron, no los cuentan— y los **tres** protocolos de
FA tampoco: su conteo nació en `ventanaDet`. ⚠️ **Y LA TARJETA Y LA VENTANA 🧭 NO SE TOCARON**:
`R.pos` y `R.total` siguen vivos y los sigue publicando `R.ventanaDet`, igual que `R.via`, los
`det1`/`det2` de la FA y el «N de M criterios positivos» de la BSE y de la ASE 2016. Un conteo
explica; no afirma.

**PUNTO 2 — LA RECOMENDACIÓN DEL ECO CON DOBUTAMINA SALE DEL INFORME.** Lo que se retira es
«Considerar ecocardiograma con dobutamina a bajas dosis para distinguir severidad verdadera de
pseudo-severa.» de la rama de bajo flujo y bajo gradiente **clásica**; la descripción queda entera,
con sus seis números. **El contenido retirado YA ESTÁ en la Evidencia**, en la nota del estadio
**D2** de la Tabla 7 de la ACC/AHA 2020, y TC-951 lo mide con su propia condición: si esa nota
desaparece, el caso se pone rojo —y lo que hay que mirar entonces es la Evidencia, no devolver la
frase al papel—. ⚠️ **LAS OTRAS TRES COLAS DEL MISMO BLOQUE NO SE TOCARON** (**PR4-b**): el score
de calcio por TAC, la revisión del TSVI y el repaso de las integrales. La orden nombró la de la
dobutamina y retirar texto clínico es decisión del médico.

**PUNTO 3 — EL TRIV YA CORTABA EN «75 ms O MÁS» Y LO QUE SE CERRÓ FUE UN TEXTO.** `DT_TRIV_HTP`
vale 75 y sus **dos** lectores comparan con `>=` **desde el MEDIR-6 (B1)**. Lo que quedaba con el
operador estricto era la sección de **hipertensión pulmonar** del panel de Evidencia —«por encima
de 75 ms»: el panel decía una cosa y el informe firmado hacía otra sobre el mismo número— y **tres
comentarios** del archivo, uno de los cuales todavía decía «TRIV tricuspídeo > 60 ms». Los dos
elementos indirectos —TAP < 105 ms y TRIV— **se mantienen**. ⚠️ **Y LAS TRES FUENTES DEL CORTE NO
ESTÁN EN LA BIBLIOTECA** (**PR4-d**): buscadas por nombre en «16- HTP», «03_VD_y_corazon_derecho»,
«17- Doppler tisular y strain» y en todo el árbol, no están Cabrita 2013, Bréchot 2008 ni Howard LS
2012 —el único «Howard» del árbol es Howard BV, de un artículo de aorta—. Las tres citas **se
conservan sin folio**, como estaban, y el globo **declara el corte como criterio de la aplicación**,
que es lo que la orden manda para lo que no se encuentra.

**PUNTO 5 — REFERENCIAS · PRÓTESIS.** Las siete fichas quedan en el orden de las válvulas de la
aplicación: **aórtica, mitral, tricúspide, pulmonar** y después las tres que no son de una posición.
Es una **mudanza de nodos**: ni una palabra cambia, ningún id se toca y `REF_SUBTAB` no se entera.
Y cada una de las cuatro posiciones gana una **tabla fija de valores esperados por marca, modelo y
tamaño** que **LEE el mismo catálogo que el selector «Modelo y tamaño»** —`VMOD_TABLA` y las
constantes `PROT_CAT_*`—, sus columnas del `_COLS` de ese catálogo, sus rótulos del `VMOD_COL_TXT`
que ya existía y el formato de cada celda de `_vmPar`. **Ni un número escrito**: TC-953 recorre las
cuatro tablas **celda por celda** contra el catálogo que el propio caso recorre, así que una sola
cifra copiada a mano lo pone rojo. La **aórtica lleva DOS** tablas —quirúrgica y transcatéter—, el
mismo reparto de `vModCatalogo`. Se pinta con **nodos** y no con `innerHTML`, y la primera vez que
se abre la ficha. **«AEO» y no «EOA»**: las dos etiquetas de `VMOD_COL_TXT` y los cuatro literales
del chip de la indexada predicha se habían quedado con la sigla inglesa.

**PUNTO 6 — LOS CRITERIOS DE SEVERIDAD.** El inventario completo —las OCHO lesiones nativas, las
CUATRO posiciones protésicas y el desajuste— vive en `docs/CONTROL_SEVERIDAD_REF.md` con su dueño y
su fuente, y con las **ONCE** diferencias entre lo que la aplicación usa y lo que dice la guía, que
**no se escriben en la aplicación**. En la app entraron las **TRES** lesiones que **no tenían
ficha**: estenosis tricuspídea, estenosis pulmonar e insuficiencia pulmonar. **Ningún corte se
tocó**, y es medible: TC-956 compara cada corte publicado contra su constante leída **en vivo** y
además exige que esas constantes sigan en su valor.

**PUNTO 7 — EL RESUMEN DEL POSOPERATORIO**, ocho bloques al principio de `ref-pop`, cada uno con su
línea de 10 px con fuente y folio, generado por `scripts/_gen_pop_ref.py` junto con
`docs/CONTROL_POP_REF.md`. **NADA** de las cinco contradicciones que el capítulo 12 del Word muestra
sin resolver, **nada** de lo que marca «verificar a ojo», **ningún** coeficiente de escala de riesgo
y **ninguna** conducta. La **tabla de criterios no se tocó**: sus diecisiete `tr` y sus diecisiete ⓘ
siguen iguales.

**PUNTO 9 — EL AVISO DE INDEPENDENCIA EN TRES BLOQUES.** La frase de cabecera pierde los dos
artículos y el punto largo se reparte en **⚖️**, **📚** y **✏️**, con las mismas palabras. El ⓘ del
título de Evidencia dice lo mismo **en los mismos tres bloques**, leyéndolos del aviso, más un
**cuarto** separado por una línea fina que es lo único propio del globo; la tarjeta pasa de 400 a
460 px. ⚠️ **EL ID VA EN EL DIV Y EL DIBUJITO ADENTRO**: con el emoji fuera del nodo habría dos
dueños del icono.

**DOS MOTORES, OCHO CRUCES.** Chrome del sistema y WebKit, en 1440 y 390 px, en los dos temas
**reales** —puestos con `ett_theme` más `loadTheme()` y **devueltos** por la sonda—: **UNA sola
combinación de valores en los ocho**, con **CERO errores de consola y de página**. Tres bloques con
sus tres dibujitos, caja en seis, botón de continuar de 414×44 a 1440 y 284×44 a 390 y alcanzable en
los ocho; globo de 44×44 con sus cuatro bloques leídos del aviso y la tarjeta de 460×216 y 374×248
**dentro de la pantalla**; el orden de las siete fichas de prótesis, las **dos** tablas de la
aórtica y una por posición con sus líneas de fuente, **AEO y cero EOA**, y a 390 px las cuatro
tablas desplazando **dentro de su envoltorio** (310 contra 787, 740, 1.001, 1.100 y 1.064 px) con el
documento **sin** desplazar; y el resumen del posoperatorio con sus ocho líneas en 10 px antes de la
tabla de diecisiete filas.
⚠️ **LA SONDA ENCONTRÓ DOS DENOMINADORES VACÍOS MÍOS**, los dos del punto 5: la subpestaña es
**`valv`** y no `protesicas`, y «protesicas» es **además** una entrada **plegable**. Con cualquiera
cerrada las tablas miden 0 × 0 y el desplazamiento da 0, que se lee igual que «no desborda».
**WebKit de Playwright no es Safari, y se declara.**

**COBERTURA: NUEVE casos nuevos, TC-948 a TC-956**, uno por punto y tres por superficie en el
punto 1. **OCHO caen contra `4d5c0a4`** y **TC-949 pasa en los dos árboles, declarado en PR4-a**:
el conteo nunca estuvo en `textoSuma`, así que ese caso es una guarda de regresión para la
superficie que la orden nombra y no lo que discrimina.
**DIECINUEVE casos adaptados, ninguno borrado y ninguno aflojado**: TC-453 (el literal del estado
(a) sin su conteo), TC-291 (dos condiciones que exigían la ausencia de la palabra «dobutamina» y
pasaron a exigir la del rótulo «BF/BG clásica», una de ellas con la mitad de «bajo flujo» que le
faltaba, así que quedó **más fuerte**), TC-739 y TC-740 (el renombre de EOA a AEO), TC-502, TC-509,
TC-761, TC-763, TC-817, TC-821 y TC-947 (los censos de Referencias: 42 → 45 entradas, 40 → 43 en el
índice del buscador y 14 → 17 en el reparto de «valv»), TC-944 y TC-945 y TC-625 (el aviso y su
globo, con tres condiciones **INVERTIDAS**) y **TC-925**, cuya condición del grado III pasó de
EXIGIR el conteo a PROHIBIRLO.
⚠️ **DOS DE LOS DIECINUEVE LOS DESTAPÓ LA SUITE COMPLETA Y NO MI CENSO**, y las dos causas son las
de siempre: **TC-925** afirma el conteo partido en **dos** `indexOf` —«par» y «metros positivos)»,
para no escribir la tilde—, así que ni «parámetros positivos» ni el patrón «N/M» lo encontraban; y
**TC-947** cuenta el índice del buscador con su propio ayudante y su rótulo decía «CUARENTA», así
que no caía en la búsqueda por «=== 40». Los **dos** caen contra `4d5c0a4` y los dos quedaron
verdes.

**Línea base al cierre: suite 957/964**, en **DIECIOCHO** lotes cubriendo los **964 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el árbol sellado, con los **964 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`ec205ee0`) y el pendrive `DISK_IMG` verificado **veinte** veces leyendo DICOMDIR —en 3 a 5 ms, con
sus **343** archivos de `GEMS_IMG` declarados en cada control— más un toque previo antes del primer
lote. Los rojos son **TC-182, TC-376, TC-406, TC-551 y TC-903**, los cinco que la orden declara
conocidos, más **TC-925 y TC-947**, que eran **míos** y son consecuencia autorizada de los puntos 1
y 6. **Ningún rojo nuevo ajeno a la tanda.**
⚠️ **EL LOTE 17 SE REHIZO ENTERO con el archivo de casos final** —es el que tiene a los dos—: da
**54/55**, con **TC-903** como único rojo, que es uno de los intermitentes declarados. **No se
rehizo la pasada completa**, y se declara con su motivo: `index.html` **no cambió** —mismo md5
antes y después de adaptar los dos casos— y el único archivo que se movió fue el de casos. Es el
mismo criterio con que la 3A no rehizo su pasada.

**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **17 de 17
bloques de JS inline parsean.** **CELULAR: 60 hallazgos a 360 px y 68 a 390, con 19 ALTA en cada
ancho y 38 en total** — la línea base **exacta**, medida con el **mismo script en los dos árboles**.
**Excel en 457 columnas y CERO campos guardados nuevos**, por construcción: **cero** `input`,
`select` y `textarea` nuevos con `id`.

El mapa, en `docs/mapa/pr4-diastole-triv-referencias.md`; el inventario de severidad, en
`docs/CONTROL_SEVERIDAD_REF.md`; la trazabilidad del resumen del posoperatorio, en
`docs/CONTROL_POP_REF.md`; lo declarado, en **PR4-0** a **PR4-k**; la guía manual, en
`docs/GUIA_PRUEBA_PR4.md` (**14** pasos); la sonda de dos motores, en `scripts/_probe_pr4.mjs` con
su cuerpo aparte; los dos generadores, en `scripts/_gen_pop_ref.py` y `scripts/_gen_sev_ref.py`; el
corredor de lotes, en `scripts/_lotes_pr4.sh`.

**La tanda CUADROS (2026-11-18) — los doce cuadros del PDF, la grilla de tres, las líneas de
válvula y la tarjeta «Cuadros».** CUATRO commits. Sello **`v20261118-0219`**, md5 **`60fe3171`**,
**185.708** líneas.

**EL PDF DEJA DE ARMAR SUS CUADROS CON CINCO LITERALES DENTRO DE `generarPDFReal`.** Son **DOCE**,
de a **tres por fila**, y salen de un dueño único —`cuadDefs`— que lee también la tarjeta nueva del
Informe. Con dos listas, la pantalla y el papel firmado podrían mostrar cuadros distintos y en
distinto orden. **Y NO HAY SEGUNDA DERIVACIÓN DE NINGÚN NÚMERO**: los derivados que vivían en el
bloque de pre-cálculos de esa función se **mudaron enteros y textuales** a `cuadCtx`, que
`generarPDFReal` ahora **consume** — no se copió una línea, se movió.

**LO QUE SALIÓ DEL PAPEL.** La **fila de cuadros de válvulas** en los **ocho** estilos —también en
los que caía en una segunda hoja—; **TODOS los valores de referencia** —el mecanismo de `ref` se
conserva y lo usa **una sola fila**, el gasto cardíaco para decir con qué frecuencia se calculó, que
no es una referencia sino el insumo—; el resumen de la aorta que «Otros» publicaba por segunda vez
en el mismo papel; el **Ø TSVI** del cuadro de continuidad, que era la tercera impresión del mismo
diámetro; y el **AVA** del cuadro del gasto. **Ninguna constante de corte se tocó**: siguen
gobernando la pantalla, el informe y la Evidencia.

**LO QUE ENTRÓ.** Las **líneas de válvula** —una por hallazgo, dentro del cuadro de su estructura,
la morfología marcada con el color de la plantilla y sin repetir ningún número que el cuadro ya
publica en sus filas—; el **asterisco** de los segmentos aórticos dilatados con su pie; el **DVI**
en el cuadro de continuidad, de `_eaCritDvi`, el dueño que ya lo calcula con sus dos bandas puestas;
y «Otros» en **una sola línea** con el pericardio, las masas, el pulmón y las variantes anatómicas.

⚠️ **DOS CUADROS PUBLICAN MÁS FILAS QUE LAS QUE LA ORDEN ENUMERA, Y ES DELIBERADO.** La orden lista
tres segmentos aórticos y siete filas de VD; acá salen **cinco** y **nueve**. El cayado, la aorta
descendente, la FEVD y la relación VD/VI son **números MEDIDOS** que no se publican en ningún otro
cuadro: retirarlos los borraría del papel, y en esta casa ningún número medido desaparece. Declarado
en **CUAD-a**.

**LA GRILLA, LA MISMA REGLA EN LOS DOS LADOS.** `cuadFilas(n)`: 12 → 3·3·3·3 · 11 → 3·3·3·2 ·
10 → 3·3·2·2 · 7 → 3·2·2 · 4 → 2·2 · 2 → 2 · 1 → 1. En el papel, una llamada a
`drawTablaCompacta` por fila, y una fila es **atómica** —su `checkPage` pide hoja con el alto
completo—, así que ningún cuadro se corta entre dos hojas. En la tarjeta, una grilla de **SEIS**
columnas con un `span` por cuadro: con tres no hay forma de partir una fila en mitades. El span va
en un **atributo** y no en un estilo en línea, porque la media query de celular le gana al atributo
y no le ganaría a un estilo en línea.

**EL BOTÓN Y LA TARJETA.** Botón chico, rectangular, **sin texto**, con el ícono de cuatro
cuadraditos en SVG —un emoji cambia de dibujo en cada sistema y acá el ícono **es** el nombre del
botón—, a la derecha de «Evidencia». La tarjeta muestra los **mismos** cuadros con los mismos datos,
sin datos del paciente y sin el texto del informe; se quita un cuadro con su ✕, se recupera de la
franja de quitados con un toque, se reordena **arrastrando con eventos de puntero** —el arrastre
nativo de HTML no existe con el dedo— y «Restablecer» vuelve al orden de fábrica.
⚠️ **EL EJE DEL ARRASTRE SE DECIDE POR LA POSICIÓN DE LOS DOS CUADROS Y NO POR LA FORMA DE UNO**: la
primera versión miraba si el cuadro era más ancho que alto, y en celular —uno por fila, ancho
completo— eso ordenaba por el eje que ahí no ordena nada. Lo destapó un caso.
⚠️ **EL AVISO NO VIVE SÓLO EN EL COLOR**: el punto es una **forma** que está o no está, y el `title`
y el `aria-label` lo dicen con palabras en los dos estados.
⚠️ **LA CONFIGURACIÓN VIVE EN MEMORIA Y DURA LO QUE DURA LA APP ABIERTA** (corrección del médico):
no la descarta ni «Nuevo estudio» ni abrir otro estudio, y **por eso NO hay ningún gancho en
`limpiarCampos`** — la ausencia de ese gancho ES la decisión, escrita ahí para que el próximo pase
no lo agregue creyendo que falta.

**CUATRO DUEÑOS PARTIDOS EN DOS FORMAS, NO DUPLICADOS.** `_imMetodoPdfPartes` y `emAvmPdfPartes`
devuelven las **partes** y no la cadena, porque hay dos consumidores con dos formatos: la fila de
una tabla escribe «PISA: 26.1 mm²» y la línea de válvula «26.1 mm² (PISA)». Con dos funciones
decidiendo qué método entra, el día que una casilla cambie de regla una de las dos superficies se
queda con la anterior. `_imMetodoPdfVal` y `emAvmPdfVal` conservan su salida carácter por carácter.

**LO MEDIDO.** PDF generado de verdad y **mirado rasterizado**: el mismo estudio pasa de **TRES
hojas a DOS**, con el informe narrativo fluyendo a la hoja 2. **Los OCHO estilos** sin una fila de
válvulas y sin un valor de referencia, con la configuración reflejada en los ocho — verificado por
los **bytes** del PDF, que sale sin comprimir. **Chrome y WebKit coinciden en los seis cruces**
(dos motores × 1369, 900 y 390 px) con **cero errores de consola y de página**: botón 44×44 sin
texto y con sus cuatro rectángulos, manija y ✕ en 44×44, **tres cuadros por fila a 1369 y 900 y UNO
a 390**, cero textos recortados y **cero desplazamiento horizontal propio** —el de 900 px es
preexistente, medido con la tarjeta cerrada—. La tarjeta **no escribe un solo campo**: censo de
todos los `input`, `select` y `textarea` con id idéntico antes y después. **Semgrep 126 WARNING /
0 ERROR**, la línea base exacta; **sin huérfanos nuevos**; **celular 38 ALTA**, la línea base
exacta medida con el **mismo script en los dos árboles**.

**COBERTURA: TC-928 a TC-943**, uno por cada punto de la orden, los dieciséis cayendo **0/16 contra
`d3ea944`** por **92 condiciones** y **ninguno por excepción**. **DIECISIETE casos adaptados**
—TC-260, TC-279, TC-281, TC-295, TC-299, TC-307, TC-311, TC-315, TC-337, TC-345, TC-347, TC-434,
TC-459, TC-475, TC-487, TC-536 y TC-614—, con **catorce condiciones invertidas**; ninguno borrado y
ninguno aflojado. **QUINCE de los diecisiete caen 0/15 contra `d3ea944`**; los otros **dos pasan en
los dos árboles y se declaran** en **CUAD-j**: uno cambió su **extractor** y el otro un
**denominador**, y ninguna de las dos cosas es una afirmación.
⚠️ **DOCE DE ESOS DIECISIETE LOS DESTAPÓ LA CORRIDA DE LOTES Y NO MI CENSO**, y las dos causas son
las de siempre: afirmaban una fila del cuadro de válvulas **por su rótulo exacto** —y el dato se
mudó a la línea, donde el rótulo está dentro de una oración— o buscaban un **literal en el texto
fuente** de `generarPDFReal`, que es justo lo que esta tanda mudó a otra función. Las dos clases
quedaron reescritas midiendo la **conducta** y no cómo está escrito el código.
⚠️ **LA SUITE COMPLETA NO SE CORRIÓ, POR ORDEN EXPRESA.** Se corrieron los **lotes de riesgo**: los
**380** casos cuyo cuerpo toca el PDF, el informe narrativo, el EN SUMA o el Laboratorio,
seleccionados por el patrón de su propio cuerpo y no a ojo. Los 571 restantes **no se ejecutaron**.
**Línea base al cierre: 377/380** en **SIETE** lotes, en UNA sola pasada sobre el árbol sellado, con
el md5 de `index.html` **idéntico** antes y después (`60fe3171`) y el pendrive `DISK_IMG` verificado
**nueve** veces leyendo DICOMDIR, en 14 a 19 ms. Los rojos son **TC-376** y **TC-406**, dos de los de
siempre, y **TC-182**, el intermitente declarado, que pasa **2 de 2 corrido aislado**. **Ningún rojo
nuevo**, y los dieciséis casos nuevos y los diecisiete adaptados en verde.
⚠️ **SON DOS PASADAS Y SÓLO SE INFORMA LA SEGUNDA**, porque la primera fue de **diagnóstico**: dio
363/380 y destapó los doce casos adaptados que el censo no había visto. Esta casa no informa un
número de una pasada hecha con un archivo de casos anterior.
⚠️ **Y LO QUE ESTA TANDA PAGÓ**: el **acento grave dentro de mis propios comentarios** en el cuerpo
de un caso, **cinco** veces —el generador de los casos lo **aborta** antes de insertar nada, que es
la única forma, porque lo que queda a veces es JS válido y `node --check` pasa—; una **expresión
regular con barra invertida** en el cuerpo de un caso; **`display:none` sin geometría** —el botón
medía 0×0 sin abrir la pestaña del Informe—; el **overlay de login** tapando la página entera, con
`elementFromPoint` devolviendo `login-overlay` en todos los puntos; y un objeto de `cuadDefs`
**leído antes** de cambiar el dato, que devolvía el estado anterior.
El mapa, en `docs/mapa/cuadros-pdf-tarjeta.md`; las fichas, en `docs/mapa/tests-fichas-928.md`; lo
declarado, en **CUAD-a** a **CUAD-i**; la guía manual, en `docs/GUIA_PRUEBA_CUADROS.md` (12 pasos);
la sonda, en `scripts/_probe_cuad.mjs`; el generador de casos, en `scripts/_gen_cuad_casos.py`; el
corredor de lotes, en `scripts/_lotes_cuad.sh`.

**La tanda 3A (2026-11-17) — el Valsalva del grado III, los cuatro tramos del strain del VD, la
ficha del cor triatriatum y cuatro arreglos clínicos.** OCHO commits. Sello **`v20261117-2129`**,
md5 **`5c283337`**, **185.245** líneas.

**CINCO PREMISAS DEL PEDIDO SE DIERON VUELTA AL MEDIRLAS, Y TRES ERAN «YA ESTABA HECHO».** El
corte del strain **por sexo ya no existía** —se unificó en la AJ1 y el −21 de la mujer sólo vive en
una lápida—; los **tres grados de la fuga de la TAVI ya existían** desde la PRO-B3 con los cortes
de la Tabla 8; y la **lógica del solapamiento de las Tablas 11 y 12 ya estaba** desde el Z6-2, con
la sensibilidad y la especificidad citadas **en un comentario**. Lo que faltaba en los tres casos
era decirlo en pantalla. El **`IIIa/IIIb`** de la app es, en 19 de sus 20 apariciones, el
**Carpentier de la mitral** —otra clasificación con el mismo nombre— y la única diastólica era
**una frase**. Y la **BSE 2024 no detecta llenado restrictivo**: sus tres categorías no llevan
grado, así que **no se la tocó**, como la orden pedía.

⚠️ **Y EL ARCHIVO AFIRMABA, EN CUATRO LUGARES Y «MEDIDO EN IMAGEN», QUE LA TABLA 1 DE LA ASE 2025
NO BANDEA EL STRAIN. ERA FALSO, Y SE LEYÓ EL PDF PARA SABERLO.** El comentario de los cortes, la
ficha `FUN-VD-008` («esos dos cortes no existen en la fuente»), el bloque de las tres reglas del
voto y el bloque del piso del strain lo sostenían. La hoja 5, folio **145** comprobado en el pie
impreso («Mukherjee, M et al | 145»), dice: `RV longitudinal free wall strain (three segment), %*`
con **>20 | ≤20 a ≥15 | <15 a ≥11 | <11**, y su nota al pie `*` —la que el archivo ya citaba— dice
«Absolute values and ranges for strain are shown», o sea **rangos, en plural**. Las cuatro
afirmaciones quedan corregidas con su cita; la transcripción, en `docs/fuentes/FUENTES.md`.
El strain gradúa ahora **moderada y severa también en el informe FIRMADO** (orden de Maicol), con
el grado saliendo del **mismo registro** que la pantalla: un TAPSE de 22 mm con un strain de −9 %
publicaba «disfunción sistólica» a secas y ahora publica «disfunción sistólica severa». `FUN-VD-008`
pasó de criterio propio a **guía verificada**, así que sus filas salen **con corchete**.

**EL VALSALVA, CON UN SOLO DUEÑO PARA CUATRO SUPERFICIES.** El selector «Se modifica con Valsalva»
va al lado de «Ritmo», los dos a la mitad de la celda, y se habilita **sólo** con `clave === 'g3'`
—el mismo identificador en la ASE 2025 y en la ASE/EACVI 2016—. Las dos redacciones **no son la
misma cadena** y es a propósito: el informe dice «patrón restrictivo fijo, no modificable con
Valsalva» y el EN SUMA «grado III fijo (no modificable con Valsalva)».
⚠️ **LA LIMPIEZA LLEVA UNA GUARDA, Y ES LA LECCIÓN DE LAS REFERENCIAS QUE CONSERVABAN EL RESULTADO
DEL VALOR VIEJO**: `_diastResult` sobrevive a un cambio de pestaña y a una restauración, así que
ahora publica su `clave`, su `algoritmo` y su `ritmo`, y el sync limpia **únicamente** si coinciden
con los actuales. Sin coincidencia no toca nada. Y cuelga de la envoltura de `calcDiastol` y **no**
de `RECALC_MODULOS`, porque necesita un resultado fresco para poder limpiar (**P3A-f**).
**La relación E/A se conserva** en las frases (decisión de Maicol); lo que salió es la
**enumeración** de qué parámetros dieron positivos y el **operador** del corte. El grado III de la
ASE 2016 va **sin conteo**, y es una medición: esa rama llega por el **atajo `E/A ≥ 2`**, antes de
contar los tres criterios de la Figura 8B, así que un «(N/M)» publicaría un recuento que no decidió
nada.

**LAS DOS MITADES DEL COR TRIATRIATUM, LEÍDAS EN LOS PDF.** Gurvitz (hojas 49-51, folios e163 a
e165) para la membrana fenestrada, las dos cámaras, la orejuela y la mitral **distales**, el 0,1 %
y la clase **2a · B-NR**; Puchalski (hojas 66 y 67 del **original en inglés**, folios 195 y 196)
para la técnica, el Doppler color, las formas parciales, el septo por tres planos y el control tras
la resección. ⚠️ **EL >15 mmHg SE RESOLVIÓ LEYENDO, porque la orden se contradecía**: el folio e164
lo llama «**a previously proposed threshold**», así que el globo lo publica con ese encuadre y la
aplicación **no gradúa** el cor triatriatum ni cablea un solo número. **Sin tipos** y sin los cinco
autores que la orden prohíbe, barrido sobre **todo** el registro de globos.

**EL HCM.** `mch_ex_reduccion` queda como «Miectomía previa» y **conserva su id**, porque de él
cuelga su columna del Excel del Laboratorio, que tiene orden expresa de no tocarse; la
**alcoholización septal** pasa a un campo nuevo que **no es una exclusión**: el score se calcula y
se publica con su salvedad, de un **dueño único** que leen el informe, el EN SUMA y el resumen del
Laboratorio, con la misma guarda que la salvedad de la TV sostenida de al lado. Las otras tres
superficies que la enumeraban quedaron al día.

**Cobertura: TC-921 a TC-927**, los siete cayendo **0/7** contra `e24a81c` con el mismo archivo de
casos y **ninguno por excepción**. **DOCE casos adaptados, SIETE de ellos INVERTIDOS** —TC-918,
TC-453, TC-535 (E2) y (F2), TC-537 (C4), TC-526 (B4), TC-539 (C4) y (C5), TC-549 (A3)—: ocho de
esas condiciones afirmaban lo que esta tanda vino a cambiar, y **cuatro sostenían que la ASE 2025
no publica los cortes de moderada y de severa**. Los otros cinco son conteos (globos 144 → 148,
tarjetas sin ficha 70 → 74, botones de 44 px 66 → 68, campos de la MCH 30 → 31, nodos de los planos
19/14 → 20/15 y 16 → 17 en gris).
⚠️ **LO QUE LA MEDICIÓN EN EL NAVEGADOR ENCONTRÓ Y LA LECTURA NO**: dos de los cuatro globos nuevos
quedaron **sin la clase `vinfo-btn-44`** que sí usan sus vecinos inmediatos, así que medían 15×11
al lado de uno de 44. Corregido y vuelto a medir.
⚠️ **Y LA PRIMERA CORRIDA DE LA SONDA MIDIÓ SOBRE UN DENOMINADOR VACÍO**: los cuatro botones y los
dos selectores daban **0×0** porque sus pestañas estaban cerradas, y un 0×0 se lee igual que «el
control no está». Se midió qué ancestro esconde cada uno y se abren con los abridores de la app.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **17 de 17 bloques de JS inline parsean.**
**CHROME Y WEBKIT EN LOS OCHO CRUCES** (dos motores × 1369 y 390 px × los dos temas **reales**,
devueltos por la sonda), con **cero errores de consola y de página**, los dos selectores **al lado**
y a la mitad en los dos anchos, **cero** títulos cortados y **cero** desplazamiento horizontal.
⚠️ **CUATRO TRAMPAS DE ESTA CASA, PAGADAS OTRA VEZ**: el acento grave dentro de mis propios
comentarios en el cuerpo de un caso, **tres veces**; un `let` declarado dentro del `try` que **no
alcanza al `return`**; el registro de fichas que se llama **`EV_REG` y no `IND_REFS`**; y una escena
que no vaciaba sus insumos, así que el control negativo medía la escena anterior. El generador de
casos de esta tanda construye el acento grave con `chr(96)` y **asegura que el cuerpo no tenga
ninguno**.
**Línea base al cierre: suite 931/935**, en **DIECISIETE** lotes de 55 cubriendo los **935 casos
distintos** —contados con el patrón COMPLETO del id, **cero duplicados**—, con los **935
ejecutados** (55 de 55 en cada uno de los diecisiete), el md5 de `index.html` **idéntico** antes y
después (`5c283337`) y el pendrive `DISK_IMG` verificado **diecinueve** veces leyendo DICOMDIR —en
5 a 13 ms, con sus **343** archivos de `GEMS_IMG` declarados en cada control— más un toque previo
de 287 ms antes del primer lote.
Los rojos son **TC-376** y **TC-406**, dos de los de siempre —los dos fallan igual corridos
aislados—, y **TC-182** y **TC-903**, los dos intermitentes ya declarados, que **pasan 1/1 corridos
aislados**. **Ningún rojo nuevo**, y los siete casos nuevos y los trece adaptados en verde.
⚠️ **LA PASADA DIO 930/935 Y EL QUINTO ROJO ERA MÍO: TC-28**, que no está en ninguna lista de
intermitentes y falla **0/3 aislado**. Era **consecuencia autorizada** del punto 7 —exigía el
«(0/3 parámetros positivos)» en la frase de la diastólica normal, que la decisión de Maicol mandó
sacar— y **lo destapó la suite completa y no mi censo**: busqué los casos de la diastólica por sus
palabras (restrictivo, pseudonormal, grado III, `_diastResult`) y ése afirma su frase con una lista
de inclusión que dice «0/3 parámetros positivos», sin ninguna de esas palabras. Quedó **INVERTIDO**
—exige la frase **y** que el conteo ya no esté— y **cae contra `e24a81c`**.
⚠️ **NO SE REHIZO LA PASADA COMPLETA, y se declara con su motivo**: `index.html` **no cambió**
—mismo md5 antes y después de adaptar el caso—, y el único archivo que se movió fue el de casos, en
el cuerpo de **TC-28**. Se rehizo **su lote entero**, el 1, con el archivo de casos final: **55/55**,
con el md5 del árbol idéntico al abrir y al cerrar. Es el mismo criterio con que PANT-20 no rehizo
su pasada.
El mapa, en `docs/mapa/p3a-valsalva-strain-cortri.md`; lo declarado, en **P3A-a** a **P3A-m**; la
sonda, en `scripts/_probe_3a.mjs` con su cuerpo aparte; el corredor de lotes, en
`scripts/_lotes_3a.sh`.

**La tanda MEDIR-6 (2026-11-16) — el visor, el TRIV, la CIV, el TEER, la Tabla 4 y el cor
triatriatum.** OCHO commits. Sello **`v20261116-0358`**, md5 **`84a38aa2`**, **184.689** lineas.

**NUEVE PREMISAS DEL PEDIDO SE DIERON VUELTA AL MEDIRLAS, Y SEIS ERAN «YA ESTABA HECHO».** Es lo
que vale medir antes de tocar: **B1** tenia el corte en 75 y lo que faltaba era el operador, con
Cabrita 2013 y Brechot 2008 **ya citados**; **B2** estaba cumplido en sus dos mitades —el globo ya
decia «orientativo» y «50 neonatos» con sus folios, y el grado ya no conducia ninguna conclusion—;
**B5** ya tenia el ≥11 mm desde R2 y lo que faltaba era el **tethering**; **C2** ya se rotulaba
como criterio propio en cinco lugares; **E1** ya fallaba fuerte sin disco; y **A2** nunca estuvo
atada a una valvula. **A3** resulto tener **TRES** duenos y no dos, y **A5** no tenia ningun orden
comun entre sus cinco colecciones.

**BLOQUE A — EL VISOR (A1 a A5).** El bloque de calculados **viaja** a una ranura nueva de la
columna izquierda, despues de la imagen, con el **mismo dueno** que el cajon Doppler; por debajo de
**1024 px** vuelve al nivel del modal y el reacomodo cuelga del `resize` que el visor ya tenia.
La lista de VTI sale solo con la **aortica o la pulmonar** y lista solo las **libres**, con el
**indice real de `_medVtis`** — con el de la lista filtrada el boton asigna **otra medicion del
paciente**, en silencio, que es la trampa de `_vPickLista`—. El alias `'vci.vci' -> 'tri.vciDiam'`
cierra el tercer duplicado: **lo que se perdia no era un rotulo, de ese campo cuelga la PmAD**.
«Limpiar» borra la **estructura abierta** —`_dopLimpiar` y `_d2Limpiar` NO se tocan, las llaman
«Nuevo estudio» y el cierre de sesion— y en el cajon 2D se barre por **`_D2_FILAS_DE`** y no por el
prefijo, porque `vi.tsvi` se **dibuja** en el grupo de la aorta. Y «Borrar» saca **una por clic**
por su numero de llegada (`_medSello`, por vista), cancelando primero un gesto a medio hacer y sin
tocar la calibracion; **`medBorrar` queda intacta**, que es con la que la bateria arma sus escenas.
**A6 queda afuera por decision del medico** y va en su propio prompt (**M6-a**).

**BLOQUE B — LOS CINCO CAMBIOS CLINICOS.** El **TRIV** pasa a **≥ 75 ms** en los DOS lectores y en
las tres cadenas. ⚠️ **Y EL GLOBO SE DESMENTIA A SI MISMO**: decia «prolongado —mas de 75 ms—»
mientras su propia fuente, tres lineas mas abajo, cita el consenso como «normal menos de 75 ms,
**anormal 75 ms o mas**». La app leia su corte mas estricto que el documento del que sale.
El **indice de Celermajer** gana el encuadre de que en **adultos** se aplica por extension.
La **CIV** pierde la regla de **DDVI indexado > 32 mm/m²** —el archivo ya la declaraba como
criterio propio y decia que corregirla «es decision del medico»; **D2-a queda cerrado**— y con ella
se cae la contradiccion de que la misma tabla dijera «contraindicado» y «criterio de cierre» a la
vez. El **velo posterior** pasa a sus **cuatro tramos** con `_teerVpTramo` de dueno unico, y
⚠️ **los bordes se resolvieron HACIA ABAJO**: 7,0 es «complejo» y 5,0 «muy complejo» (**M6-b**).
La **coaptacion** queda con sus **dos cortes rotulados por procedimiento** —10 mm la reparacion
quirurgica, 11 mm el clip **y solo con tethering**—, el tethering **sin agregar ningun campo**
(se lee del Carpentier IIIb y del mecanismo, las dos puertas) y **fallando hacia no afirmar**; el
pie dice que son **criterios de exclusion de un estudio y no de una guia**, aplicados **por
extension** sobre el ETE, y separa la **longitud** de <2 mm de la **profundidad**. La **altura de
tenting** de 10 mm pasa a **criterio propio**.

**BLOQUE C — LA TABLA 4.** La casilla coronaria se parte en **tres** y se retira «el **mayor** de
las tres». ⚠️ **EL PUNTAJE PROPIO NO SE MUEVE**: los tres entran en `_hfaicosCvGrupo` —que era
`_hfaicosCvTerna` y mentia— y el grupo sigue sumando **2 en total**; el maximo sigue en **13**.
**C2 cerrado sin tocar una linea.**

**BLOQUE D — EL COR TRIATRIATUM**, con el molde de las otras variantes. ⚠️ **Es la primera que sube
al EN SUMA**, y por eso trae `sumaNota`: el ASIA y la RAC suben con su sigla sola porque la sigla
**es** el hallazgo, mientras que aca el lado y el gradiente que el medico escribe son parte de lo
que el EN SUMA dice. Hubo que agregarlo a **`OTR_VAR_IDS`**, que no es la misma lista que
`OTR_HALL`: de ella cuelga que su caja aparezca al marcar.

**BLOQUE E — EL PENDRIVE.** La comprobacion **lee DICOMDIR** en vez de listar —`ls` sobre un volumen
desmontado contesta **de cache**—, **mide cuanto tarda**, **declara cuantos archivos encontro** y
corta si son cero, y da un **toque previo** antes del primer lote. Medido: DICOMDIR en **4 a 13 ms**
y **341 archivos**. Y la mitad que ya estaba cumplida se verifico midiendola: **TC-181 da 1/1 con
el disco y 0/1 sin el**.

**Cobertura: TC-906 a TC-911**, los seis cayendo **0/6** contra su linea base y **ninguno por
excepcion**. **QUINCE casos adaptados** —TC-86, TC-101, TC-133, TC-170, TC-251, TC-264, TC-428,
TC-499, TC-507, TC-540, TC-549, TC-552, TC-553, TC-556, TC-648, TC-664 y TC-759— con **once
condiciones INVERTIDAS**, o sea que fallan por los dos lados. Ninguno se aflojo ni perdio
condiciones. ⚠️ **TC-535 no era de esta tanda**: falla con las mismas tres condiciones en los DOS
arboles y es un resto de **PANT-38**, que agrego el globo `clnk-guia` y dejo el censo en 65; se
movio a 66 (**M6-d**).
**Linea base al cierre: suite 914/919**, en **DIECISIETE** lotes cubriendo los **919 casos
distintos** —contados con el patron COMPLETO del id, **cero duplicados**—, en UNA sola pasada sobre
el arbol resellado, con los **919 ejecutados**, el md5 de `index.html` **identico** antes y despues
(`f4f277b0`) y el pendrive `DISK_IMG` verificado **diecinueve** veces leyendo DICOMDIR, con sus
**341** archivos declarados en cada control. Los rojos son **TC-376 y TC-406**, dos de los tres de
siempre; **TC-182** y **TC-551**, los dos intermitentes ya declarados; y **TC-903**, que queda
**caracterizado**: pasa **3 de 3 corrido aislado**, o sea sensibilidad de lote. **Ningun rojo
nuevo**, y los seis casos nuevos y los dieciseis adaptados en verde.
⚠️ **SON TRES PASADAS Y SOLO SE INFORMA LA ULTIMA, porque las dos primeras encontraron defectos
MIOS y el archivo cambio despues.** La primera dio **909/919** y destapo el peor: cinco casos
maduros en rojo de golpe —TC-74, TC-89, TC-91, TC-GR-07 y TC-692— por **un defecto real de mi B5**,
que contaba `c4` como dato faltante sin tethering y hacia caer de «APTO» a «falta 1 criterio» a
todo estudio sin tethering consignado. La segunda dio **913/919** y destapo **TC-95**, que fallaba
**0/3 aislado**: mi arreglo habia abierto un agujero en la direccion peligrosa —un **0 tipeado** en
la profundidad salia de la lista y el estudio decia «APTO» ignorando un error de carga—. Los dos
estan arreglados y es exactamente para esto que la suite se corre entera.
**25/25 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **identico** antes y despues, y las **25 anclas verificadas ANTES** de correr —lo que PANT-20
pago con una corrida entera—. Cubren los cinco cambios clinicos (B1 a B5), C1 y D1.
⚠️ **EL PRIMER BARRIDO DEJO DOS SOBREVIVIENTES Y LAS DOS ERAN HUECOS REALES**, cerrados con
condiciones nuevas y **sin aflojar una sola mutacion**: que el **grado de Celermajer NO conduce** la
conclusion —B2 lo verifico LEYENDO, y leer no es cubrir— y que el pie declara la **altura de
tenting** como criterio propio. ⚠️ **Y MEDIR EL PRIMERO ENSEÑO ALGO**: la conclusion **si** nombra
el indice y su grado, y eso **no** es conducirla, asi que lo que se compara es el RESTO del texto —
publicar un valor medido no es conducir una conclusion, y esta casa no retira un numero medido.
⚠️ **Cuatro anclas no emparejaron al verificarlas** y una fue por la **secuencia de escape**: el
archivo trae `\u2265` y no el signo, asi que el ancla necesitaba la secuencia literal.
**Semgrep 126 WARNING / 0 ERROR**, la linea base exacta. **Sin huerfanos nuevos.** **17 de 17
bloques de JS inline parsean.** **CERO `innerHTML`, `eval(` y `new Function` nuevos.** **CINCO
campos guardados nuevos** —los tres de la casilla partida y los dos del cor triatriatum— y **CERO
columnas de Excel**: TC-135, TC-479, TC-824 y TC-831 pasan **sin adaptar**, asi que las **457** no
se movieron.
⚠️ **LO QUE ESTA TANDA PAGO**: el **acento grave dentro de mis propios comentarios** en el cuerpo
de un caso, **tres veces** (TC-86, TC-101 y TC-499), por trigesima tanda seguida; y una trampa
nueva, **un rotulo de condicion partido en dos renglones dentro de una cadena simple**, que no es
JS valido. Las dos las caza `node --check`; lo que las previene es el barrido que **M6-e** deja
escrito: contar los acentos graves SIN barra invertida del cuerpo de cada caso y exigir uno.
El mapa, en `docs/mapa/medir6-triv-civ-teer-onco.md`; lo declarado, en **M6-a** a **M6-e**; el
corredor de lotes, en `scripts/_lotes_medir6.sh`; el barrido, en `scripts/_mut_medir6.py`.

**La tanda PANT-38 (2026-11-15) — el acomodo de Contractilidad, el menu de Documentos, CeiboLink
y tres arreglos chicos.** CINCO commits. Sello **`v20261115-1954`**, md5 **`ceb16d2d`**,
**184.278** lineas.

**BLOQUE 1 — EL ACOMODO.** El cuadro de «Limpiar» e «Incluir bull's eye en PDF» se muda al hueco
que ya estaba vacio debajo del territorio coronario. **Es un nodo que viaja, no una copia**:
`lv3dBotonesSync` lo manda a `#lv3d-slot-botones` en escritorio y lo devuelve a `#lv3d-fila`
—ANTES de `#lv3d-panel`— en 768 px o menos, con la guarda de `_vSlotSync` de MEDIR-4a.
⚠️ **EL 3D NO GANA NI PIERDE UN PIXEL, Y SALE DE UNA CUENTA**: hallazgos toma 220+150+16 = **386
px**, asi que el `1fr` del panel vale `total-386-16`, el mismo `total-220-150-32` de antes.
Medido: lienzo y canvas **597x334 en l=608** a 1369 px, identicos a la linea base. `align-items`
pasa de `stretch` a `start` —el comentario de «K2» defendia el `stretch` con un argumento que ya
no aplica: ese bloque no esta mas en esta fila—. Medido en los 16 cruces: el cuadro **no se
mueve** al abrir el 3D (0/0/0/0, contra dl **-671/-1168/-1808** y dh **+492/+769/+1127** en la
base), Hallazgos crece **112 -> 254** px con cinco hallazgos y **no iguala** al panel (604), y a
390 px todo es **identico a la base, caja por caja**.
⚠️ **LA SIEMBRA SE VERIFICA POR `contrEstado`**: la primera version de la sonda uso ids
inventados, `contrSetSegmento` los escribe igual, **nadie los lee**, y el texto cambiaba igual —o
sea que «no crece» era la siembra vacia y no el arreglo—.
**EL CORAZON, UN 23 % MAS GRANDE.** `LV3D_ESC` 26 -> **32**, el unico lugar donde se decide su
tamanio; **la regla del DDVI no se toca**. El factor sale del peor caso medido sobre `_lv3d.polis`
con DDVI 95 —donde la escala topa en 1,6—, con la diastole fantasma prendida, en tres vistas,
Coronarias (3099 poligonos contra 1800), cinco fases y doce giros: pasa de **48,6 % del ancho y
63,6 % del alto** a **59,8 % y 78,3 %**, sin salirse por ninguno de los cuatro bordes y con 33,3
px de aire arriba. El tope absoluto es **1,507** y se tomo **1,2308** por el grosor del trazo, el
halo de los rotulos y la brujula.
**LOS ROTULOS DE EJES.** Los cinco textos son los mismos; la brujula se corre de 58 a 72, el
rotulo se ancla con `textAlign` en vez de un offset fijo de 28 px, y el eje alineado con la camara
va debajo. Medido interceptando `fillText`: antes «Sep» salia en x[**-2**, 19.4] —cortado— y
«Punta» y «Lat» quedaban a **0,6 px**; y en «Punta a la izquierda» **«Punta» tambien se cortaba**,
lo que NO estaba reportado. Hoy los cinco dentro del canvas y cero pares que se pisen, en las tres
vistas y los dos tamanios. El contexto se restituye con `save`/`restore`: `textAlign` es estado
del contexto y una fuga asi es **estable**, o sea invisible para una prueba de idempotencia.
⚠️ **UN ERROR MIO QUE ENCONTRO LA SONDA Y NO LA LECTURA**: dije que solo un eje puede caer en el
centro porque los cinco son una base ortonormal. **Es falso** —son [+X, -X, +Y, -Y, +Z], y +X y -X
son el MISMO eje— asi que «Lat» y «Sep» caian juntos. En la version anterior no se superponian por
**pura casualidad numerica**: `cos(PI/2)` vale 6,1e-17 y no 0.

**BLOQUE 2 — EL MENU Y LA LISTA.** ⚠️ **LA CAUSA DEL RECORTE ES `.card{overflow:hidden}`, no un
contexto de apilamiento**: el `z-index:260` ya funcionaba —en la captura del medico el menu se
pinta por encima del EN SUMA— y el menu se cortaba en el borde SUPERIOR de la tarjeta del EN SUMA,
por eso la primera entrada se leia «electrica». Mismo defecto y mismo arreglo que el menu de
severidad valvular, con `:has()` para que la tarjeta vuelva a recortar al cerrarlo, mas
`max-height` con `overflow-y:auto`. **Medido por hit-testing y no por geometria** —«sobresale N
px» no cambia con el arreglo; lo que cambia es si se PINTA—: de **4 de 6** opciones alcanzables
(5 de 6 en seis cruces) a **6 de 6 en los 16**.
La lista pasa a una linea por documento; lo que cambia **no es el `flex:1`** del nombre, que se
conserva, sino su `min-width` de 140 a **0** y el texto que se corta con puntos suspensivos, con
el nombre entero en el `title`. Medido en catorce anchos de 390 a 2560, **cero regresiones**: a
1000 y 1200 px pasa de 102 y 91 px con 0 y 3 filas en linea a **62 px con 6 de 6**; a 800 y 900,
de 131 y 102 a **91**; a 390, de 116 a **101**.
⚠️ **POR DEBAJO DE 1000 px SIGUE ENVOLVIENDO Y SE DECLARA** en vez de prometer una linea que no
entra: ahi la grilla de Configuracion ya es de dos columnas y la fila mide entre 252 y 508 px.
⚠️ **DOS INTENTOS ANTERIORES METIERON REGRESIONES QUE ENCONTRO EL BARRIDO**: `flex-wrap:nowrap`
con una media query en 700 px rompia la banda 650–699 —y el ancho de la fila NO se deriva del
viewport: la grilla pasa de una a dos columnas cerca de los 780, asi que la misma fila mide 668 px
a 760 de viewport y 252 a 800—; y un piso de 140 px en el nombre rompia 650, 900, 1369 y 1440,
porque con `flex-wrap` el navegador arma las lineas con el **flex-basis** y no con el ancho minimo.

**BLOQUE 3 — CeiboLink.** «Descargar CeiboLink» deja de estar apagado y abre
`https://descargas.ceibomed.com` con **`rel="noopener noreferrer"`**: ⚠️ **es la primera vez que
esta app abre una direccion externa** —censado: cero `window.open` y cero `target="_blank"` en
todo el archivo antes de hoy— asi que esa linea es el patron que hereden las que vengan, y sin
`noopener` la pagina que se abre puede navegar a esta, con el estudio del paciente en pantalla y
sin guardar. «Como conectar el ecografo» pasa de **1549 caracteres en ocho parrafos a 473 en
tres** y el paso a paso se muda al **«?»** pegado a «Actualizar», con el mecanismo de los demas
globos (`clnk-guia` en `VINFO`). **Sin el codigo de seis digitos** —decision pendiente que el
propio panel declara— y **sin pasos del instalador de Windows**, que existe pero dice de si mismo
que compila y nada mas. **Nada se perdio**: las diez piezas del texto viejo estan, nueve en el
globo. ⚠️ **La marca de provisoriedad se REESCRIBIO en vez de copiarse**: «A confirmar con el
ecografo real» cae bajo la regla fija de que ningun texto de la app dice que algo esta «a
confirmar». La capa de comunicacion y los estados, intactos; el panel con los **mismos 4 controles
con id**.

**BLOQUE 4.** (a) La celda de la CIA pasa de «menos de 1 %» a **«1 %»**, que es lo que la ACC/AHA
2025 imprime en su folio e149 —«unroofed coronary sinus (1%)»; el «<1%» de esa oracion es el del
seno venoso inferior—. Se cambia en el generador y en el marcado, porque el marcado sale de
`_gen_p36tablas.py` y no se retipea, y la mutacion 21 de `_mut_p36.py` queda **invertida**.
(b) **P37-i CERRADO**: el deslizador «Apertura» y su nota se retiran en la rama «faltan datos» de
`wiPintar`, donde el `return` temprano nunca los tocaba; **no se toca `_wiSim.area`**, asi que al
reponer el dato el deslizador vuelve donde estaba.
⚠️ **(c) TC-390 ESTABA DESACTUALIZADO, NO EL CODIGO**, contra lo que la orden suponia, y la
evidencia es triple: la estenosis mitral **ya no es una severidad graduada** —lo declara el
archivo al lado de `emCategoria()`—, la sigla pelada hoy es «EM presente.» —lo afirma **TC-398 en
verde**, y **TC-42** tambien pasa— y **el desplegable no enciende `esqSevManual`**, que es una
regla escrita al lado de `sevSinApagaDesdeSelect`. Adaptado sin aflojarlo, con dos condiciones
**mas fuertes**.

**Cobertura: TC-904 y TC-905**, que caen contra `121bb99` por **7 y 10 condiciones** y **ninguno
por excepcion**. **NUEVE casos adaptados**: TC-390, TC-821, TC-471, TC-490, TC-500, TC-502,
TC-781, TC-833 y TC-842, con **siete condiciones INVERTIDAS**. Los cuatro conteos de `VINFO`
(**143 -> 144** y **69 -> 70**) son la consecuencia autorizada de la clave nueva.
⚠️ **DOS CONDICIONES NO SE PUEDEN MEDIR EN LA VENTANA DEL ARNES (756x469) y se declaran**: que el
cuadro viva en la ranura de arriba —ahi el ancho es **angosto** y vive en la fila **a proposito**,
que es el punto 4 del pedido— y que las **seis** opciones del menu sean alcanzables —con 469 px de
alto la primera queda arriba del borde—. La primera se mide llamando a `lv3dBotonesSync` en **sus
dos ramas**, que es el dueno; la segunda exige que **todas las que entran en la pantalla** lo
sean, y las seis las mide la sonda de dos motores con su ventana de 940.
**Semgrep 126 WARNING / 0 ERROR**, la linea base exacta. **17 de 19 bloques de JS inline parsean.**
**CHROME Y WEBKIT EN LOS 16 CRUCES** de cada bloque (1369 / 1920 / 2560 / 390 px x los dos temas
**reales**, devueltos por la sonda), con cero desplazamiento horizontal, cero textos recortados y
**cero errores de consola y de pagina**.
⚠️ **EL PENDRIVE `DISK_IMG` NO ESTABA MONTADO EN NINGUNO DE LOS 17 LOTES**, asi que los casos que
dependen de el **no prueban nada** en esta corrida y no son cobertura. Queda declarado.
⚠️ **LO QUE ESTA TANDA PAGO**: el **acento grave dentro de mis propios comentarios** en el cuerpo
de un caso —y al sacarlos con un bucle me lleve puestos los del runner, que si los necesita, y el
archivo dejo de parsear por otra razon—; **`__t.show` y `__t.esp` no existen** (los invente: el API
real es `set`, `val`, `limpiar`, `avInc`); **la barra invertida no sobrevive al template literal**,
asi que la clase de espacio llego como la letra «s» y «Constancia» salio «Con tancia»;
**`elementFromPoint` solo ve el viewport**, y el «?» de CeiboLink daba «FUERA» en los dieciseis
cruces por caer bajo el pliegue; y el **boton «What if» vive en la vista 2D**, no en el formulario.
El mapa, en `docs/mapa/pant38-contractilidad-documentos-ceibolink.md`; las sondas, en
`scripts/_probe_p38b1.mjs`, `_probe_p38b2.mjs`, `_probe_p38b3.mjs` y `_probe_p38tam_cuerpo.js`.

**La tanda MEDIR-5 (2026-11-15) — el visor: los siete hallazgos del medico, la barra unica, las
tablas nuevas y la guia de calibracion.** DIECISIETE commits. Sello **`v20261115-1535`**, md5
**`52cb231e`**, **184.022** lineas.
El medico probo MEDIR-4b en Safari, armo una demo y pidio tres añadidos. **Nada de esta tanda
escribe un campo del informe**, y es por construccion: `f[3]` de una fila es la ruta dentro de
`_dop`. El Excel queda en **457** columnas con **cero** campos guardados nuevos, medido.
**DE LOS DIEZ HALLAZGOS, SEIS ERAN DEFECTOS REALES Y TRES NO LO ERAN.** A5 es **por diseño** —la
fila exige el par completo porque `_simpMonoDeS` devuelve VFD, VFS y FEVI juntos—, A9 **no se
reprodujo** con una vista, y A10 **no existia**. Los otros siete quedaron cerrados.
⚠️ **A3 TENIA DOS CAUSAS Y LA SEGUNDA ERA LA QUE DE VERDAD TAPABA.** `#cine-ov` centraba el modal
vertical, asi que al crecer con el resultado el lienzo subia **106 px** y no volvia con «Limpiar».
Pero lo que tapaba los botones era **el `flex-shrink` que vale 1 por omision**: el modal encogia a
sus hijos en cascada y `#cine-lienzo` cedia hasta su `min-height:200px` mientras el canvas se
quedaba en 279, asi que el recorte se desbordaba **39 px arriba —33 de solape con la fila de
botones— y 39 abajo** sobre la barra del video. **Por eso `modalScrollY.desborda` daba 0**: el
encogimiento absorbia el crecimiento en vez de desplazar. Hoy el lienzo y la fila de paneles no
ceden: medido, **subio 0, volvio 0 y desborde 0/0**.
⚠️ **A1 ERA «ALGUNA VISTA» CONTRA «LA ACTIVA».** La visibilidad de cada cajon se decide por «alguna
vista» —con razon, porque `_medHerr` fuera de un manejador envuelto resuelve siempre contra
`_vistaA`— y la ranura era la de la activa: con la A en Doppler y la B en Distancia, el cajon del
VD medido en la B se dibujaba en la columna de la A, que mostraba **DOS** tablas mientras la B no
mostraba **ninguna**. Hoy cada cajon va a la ranura de la vista que lo tiene abierto, y entre dos
candidatas gana **la que esta a la vista** —lo destapo medir a 390 px, donde la app muestra una
vista por vez—. La tabla sigue siendo UNA y sigue moviendose: la decision de MEDIR-4a no se toca.
⚠️ **A8: `medReset` hacia `_medAreas = []`**, asi que el FAC del VD perdia la diastole al mover el
cuadro — y moverlo es OBLIGATORIO. Hoy sobreviven **solo** las dos areas del VD; la AI y la AD se
siguen borrando, que se miden en un cuadro.
**LA BARRA UNICA (B1).** Se va el nivel «Modo»: las tres filas de herramientas se emiten juntas,
con el grupo Doppler en el orden del pedido —Velocidad, VTI, Tiempo, FC—. La fila «Modo» **se
esconde y no se retira**, con la clase `cine-selviejo`: **diecinueve** usos del suite aprietan
`cine-g-*`. Y no rompe los cajones porque `medHerramienta` ya hacia
`_medGrupo = _MED_GRUPO_DE[_medHerr]`. ⚠️ **La fila Estructura no hubo que tocarla**: `_MED_EST_2D`
y `_MED_EST_DOP` **ya** estaban en el orden que B1 pide, y lo encontre midiendo en vez de creerle
al inventario, que me habia dado el orden de otra constante.
**LA TABLA (B2).** Sale el ✏️ y su trabajo lo hace **el propio numero**: tocar el valor abre la
misma escritura a mano, con el mismo atributo y la misma validacion. El guion tambien se toca.
«Borrar» pasa a ✕ y sigue borrando de a uno. Reusa `med-fbot`, que ya traia el area tactil medida:
**se ve de 22 px y se toca en 44**. ⚠️ **El reparto 46/20/34 sale de una medicion, por UN PIXEL**:
con 32 % la celda de acciones dejaba 90 px de contenido y los dos botones necesitan 91 —44 + 3 + 44,
porque 44 es el piso tactil global—, asi que envolvian y una fila con valor medía **89 px contra
45**. Hoy las cinco miden 45.
**LAS CUATRO VALVULAS (B4 a B7), EN UNA COLUMNA.** Las dos no entran y esta medido: dejan 40-46 px
donde hacen falta 91. **CATORCE campos nuevos**, todos reusando el rotulo exacto de la app.
⚠️ **MI CENSO HABIA DICHO QUE SEIS NO EXISTIAN, Y ESTABA MAL EN LOS SEIS**: busque las tres de la
tricuspide bajo la INSUFICIENCIA (`it_`) y viven bajo la ESTENOSIS (`et_`). La leccion: **un grep
por el id que uno imagina no es un censo; hay que buscar por el ROTULO que el medico lee.**
**LOS CALCULADOS, DEBAJO DE LA IMAGEN.** `#cine-calc` es hermano de `cine-biplano`. **Ninguna
formula se escribe ahi**: cada numero sale del dueño unico de la app. El contrato, medido: AVA
**1,5708**, DVI **0,50**, Vol. sistolico **69,115**, indexado **38,015**, GC **4,838 L/min** con FC
70, E/A **1,60**, E/e′ **10,0**, AVM por THP **1,00**, AVM por continuidad **3,456** y PmAD **3
mmHg**. El **DVI** es el unico sin dueño —esta en linea en `calcEADetalle`, que lee el DOM— y se
hace la misma cuenta sin cambiarla.
**LA FC (B8)** sale de `ao_fc` con `hemo_fc` de respaldo —son espejo— y alimenta el GC. Se pinta
**antes** del return temprano de `_dopRender`, porque es «fija debajo de cualquier imagen». Medido:
**cero controles** dentro del bloque, asi que la sola lectura es por construccion.
**LA GUIA DE CALIBRACION (B9)**, con sus **tres** ejes distinguidos. La rama del **tiempo sale sin
boton** a proposito: ese eje no se puede calibrar a mano, y un «Calibrar ahora» que no calibra nada
es peor que no ofrecerlo.
⚠️ **CUATRO DE LOS QUINCE CASOS QUE EL MEDICO PIDIO ADAPTAR NO ERAN ADAPTACIONES: ERAN DEFECTOS
MIOS.** Y es lo que vale de no adaptar a ciegas. (1) **La imagen que se guarda en la biblioteca
habia perdido la AVA, la AVM y los cocientes**: al mover los derivados fuera de `_dopFilas` se los
quite tambien a `_dopSeccionesGuardado` y a `_dopMetaGuardado`, o sea a un artefacto que circula
solo y puede llegar a un PDF firmado — contenido clinico perdido, no maquetado. Hoy se siguen
emitiendo con la marca `f[8] = 'calc'` y lo unico que los esconde es `_dopFilasPantalla`.
(2) **`vciCol: ''` hacia que la tricuspide contara como «ya tiene mediciones»** desde el arranque,
porque el predicado pregunta por `!= null`. (3) **Una vista con la etiqueta escrita y sin medicion
dibujada perdia la etiqueta** al capturar, porque el ruteo de C1 caia en la captura cruda.
**ONCE adaptados de verdad**, cada uno con su decision escrita donde vive la condicion: cinco
**INVERTIDOS** por B1, tres por el conteo de seis botones de C1 y tres por el inventario de filas.
**Once de los quince caen contra `2cd2ee9`**; **cuatro pasan en los dos arboles y se declara**,
porque su cambio fue de lectura o denominador y no una afirmacion.
**Cobertura: TC-899 a TC-903**, los cinco cayendo **0/5** contra `2cd2ee9` y **ninguno por
excepcion**. **17/17 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y nunca sobre el vivo, con el
md5 del vivo **identico** antes y despues.
⚠️ **EL PRIMER BARRIDO DEJO CUATRO SOBREVIVIENTES Y LAS CUATRO ERAN HUECOS DE COBERTURA**, cerrados
con condiciones nuevas y sin aflojar una sola mutacion. **La peor era mia y es una leccion de
metodo: una condicion que leia el TEXTO FUENTE de la funcion que mide** —si
`String(medSimpsonLimpiarTabla)` mencionaba `_vTodas`— **era tautologica, porque el comentario que
yo escribi dentro de esa funcion lo menciona.** Hoy se mide la conducta: se siembra en las dos
vistas y se exige que las dos queden vacias. Y TC-899 pasó a montar una segunda vista, que es lo
que lo hace probar A1 de verdad — al precio de volverse sensible al lote.
**Linea base al cierre: suite 892/911**, en UNA sola pasada con el archivo de casos DEFINITIVO,
sobre el arbol sellado, con el md5 de `index.html` **identico** antes y despues (`52cb231e`). Los
**19** rojos son los tres de siempre (TC-376, TC-390, TC-406), cinco intermitentes ya declarados
(TC-182, TC-557, TC-562, TC-706, TC-791), **diez de sensibilidad de lote verificados pasando 1/1
aislados** (TC-420, TC-502, TC-601, TC-702, TC-869, TC-892, TC-893, TC-895, TC-897 y TC-899) y
**TC-535**, que queda caracterizado y es preexistente: falla con «NO HAY jsPDF» —la CDN sin
cargar—, pasa **2 de 3** y pasa en `2cd2ee9`. **Ningun rojo nuevo**, y los cinco casos nuevos y los
quince adaptados en verde.
**Semgrep 126 WARNING / 0 ERROR**, la linea base exacta. **CELULAR: 36 ALTA**, y la cifra de este
archivo estaba mal — ver la advertencia del renglon de tamaño. **17 de 19 bloques de JS inline
parsean.** **CHROME Y WEBKIT EN LOS DIEZ CRUCES** (dos motores x 2560, 1920, 1440, 1000 y 390 px)
con resultados **identicos** y cero errores de consola y de pagina.
**D1 ya estaba cumplido** y se verifico midiendo: **cero ⓘ encima de una imagen** y exactamente
**uno** de metodo del Simpson, fuera de la imagen. **D2** no se toco. **D3** queda reportado: el
icono es `cine-maxi` (⛶, «Maximizar el visor») y **NO hay «Minimizar»**, excluido a proposito desde
MEDIR-1.
Lo declarado, en **M5-a** a **M5-q**; el mapa, en `docs/mapa/medir5-visor-barra-tablas.md`; la guia
manual para Safari, en `docs/GUIA_PRUEBA_MEDIR5.md` (**10** pasos).

**La tanda MEDIR-4b (2026-11-15) — el Simpson en dos pasos, los trazados entre vistas y el
resultado integrado.** CINCO commits. Sello **`v20261115-0555`**, md5 **`c875ae0f`**, **183.025**
líneas.
El médico probó MEDIR-4a y pidió el bloque que **M4a-f** dejó escrito. Se cerraron **los TRES
bloques —A, B y C—**. **Ningún campo del informe se escribe en esta tanda**: no se tocó
`_simpEscribirFEVI`, ni `medVtiDiametro`, ni `medVtiCargar`, ni el botón «¿Integrás la FEVI biplano
al informe?» — eso es MEDIR-4c. El Excel queda en **457** columnas con **cero** campos guardados
nuevos, **por construcción**: **cero `input`, `select` y `textarea` nuevos con `id`** y **cero ids
nuevos en el marcado**, contados sobre el diff.
⚠️ **TRES DE LAS CINCO HIPÓTESIS DE LA ORDEN RESULTARON FALSAS, Y UNA DE ELLAS CAMBIÓ QUÉ HABÍA QUE
HACER.** **H1** era media verdad: el cruce **sí** se calcula al vuelo —las nueve claves de una
sesión no incluyen el biplano y dos llamadas dan lo mismo— pero los trazados **NO se pierden**:
`simp` es un campo de la plantilla de vista y los dos pares **coexisten**, medido. **H2 es falsa**:
nada se «pide» en cada trazado —cero diálogos, y ni `_simpAceptar` ni `medSimpsonConfirmar` ni
`medSimpsonElegirVista` traen un `confirm` o un `prompt`—; lo que hay es un selector **persistente**,
y **el hueco real era otro**: la ventana era **opcional** y se podía cambiar **a mitad de un par**,
dejando los dos contornos del mismo par atribuidos a ventanas distintas. **H3 es falsa**: no hay
nada que localizar, `simp` se declara al lado de `medCalib` y `medCalibVel` y `window._simp` es un
**accesor** sobre la vista activa. **H4 confirmada.** **H5 confirmada en su mitad**, y las otras
dos funciones que la orden le cuelga —`medVtiDiametro` y `medVtiCargar`— **no son del Simpson**: son
las del VTI y el diámetro del cajón Doppler.
⚠️ **Y LA ORDEN NO NOMBRABA EL DEFECTO MÁS GRAVE, QUE LA LECTURA ENCONTRÓ Y LA MEDICIÓN CONFIRMÓ.**
`_vBiplanoDatos` cruzaba `pares[0]` de cada vista **POR POSICIÓN** —«el de la vista A hace de 4C y
el de la B de 2C»— y **no miraba `nombres` en ningún momento**: con `a4c` declarado en **las dos**
vistas seguía cruzando y publicaba **58,145 %**, *idéntica* a la del cruce correcto, **SIN UN SOLO
AVISO**; y como `_simpFilasVivas` **deduplica por rótulo**, la fila de la segunda vista
**DESAPARECÍA**. El médico veía **una** monoplanar y un «Biplano» armado con la misma ventana dos
veces. Es exactamente lo que la decisión provisoria (b) manda cerrar, así que el bloque B la
implementó **como un defecto a corregir** y no como una función nueva.
**BLOQUE A — LA VENTANA UNA VEZ, Y LA BARRA DE DOS PASOS.** `_simpIniciar` declara la ventana de la
ranura 0 con **`_simpVentanaLibre()`**, que le **pregunta a la otra vista** y no a un contador —con
un contador, cerrar la vista de la A4C y abrir otra dejaría a las dos en A2C— y recorre **las dos
ranuras** de cada vista. **`_simpVentanaBloqueada()`** cierra el hueco de H2: con un contorno
confirmado la ventana ya no se cambia, y el panel lo dice. Se endureció además
`medSimpsonElegirVista`, cuya condición exigía que la ranura **ya tuviera nombre**, así que una
ranura **con** contorno y **sin** nombre se renombraba igual — justo lo que sus dos líneas de
comentario dicen que no hay que hacer.
La barra es **`_simpPasoChip`** + `_simpPanel`: dos pasos con su tilde, **una** línea de instrucción
y **UN** botón «Listo». **El mecanismo de confirmar y avanzar no se inventó** —`medSimpsonConfirmar`
ya daba vuelta la fase—; lo nuevo es la barra y **`medSimpsonRehacer(f)`**, que rehace una fase
**sin perder la otra** (medido: se borra la diástole, la sístole sobrevive, y al retrazarla la FEVI
vuelve **exacta**).
⚠️ **LOS IDS VAN PREFIJADOS Y EL RUTEO POR `data-simp-pfx`, NO POR LA VISTA ACTIVA**: un id sin
prefijo quedaría **duplicado** con las dos vistas abiertas y el botón de la B se vería sin
responder, y `_V` fuera de un manejador envuelto es **siempre** `_vistaA`, así que un «Listo» que
mirara la vista activa confirmaría en la A estando parado en la B. **Un solo oyente delegado** para
las dos, porque el panel se repinta entero en cada confirmación.
⚠️ **Y «CONFIRMAR TRAZADO» NO SE RETIRÓ A SECAS, PORQUE ESO REINTRODUCÍA UN DEFECTO DOCUMENTADO**:
`_simpPanel` se dibuja **sólo** con la herramienta Simpson activa, así que con el contorno trazado y
sin confirmar, tocar «medir» en el cajón 2D escondía la barra **con su «Listo» adentro**, el médico
cambiaba de cuadro, `medReset` mataba el pendiente y lo trazado se perdía. Se conserva **con su
id** como botón de **RESCATE** y se emite **sólo** cuando la barra no está en pantalla para la vista
del pendiente: hay **un botón visible a la vez**. Medido en los dos estados, y **TC-257 quedó más
fuerte**: hoy exige exactamente **una** superficie en cada uno.
**BLOQUE B — LOS TRAZADOS CONVIVEN, Y DOS VENTANAS IGUALES NO SON UN BIPLANO.** **No hubo que
agregar almacenamiento**: `simp` ya era por vista. **CERO claves nuevas** en el navegador —la única
que aparece al trazar es `ecosmart_autosave`, el autoguardado de la app—. La calibración sigue
siendo por vista: puesta en la A, la B sigue en `null`. El cruce ahora exige que las dos ventanas
declaradas **difieran**, `_vBiplanoMismaVentana()` le da al panel su línea de **una sola oración**,
y el rótulo repetido se **DISTINGUE** («A4C» y «A4C · Vista B») en vez de descartarse — medido:
**DOS** filas monoplanares y cero biplano, y al corregir la ventana el biplano vuelve **con el mismo
número**. ⚠️ **Si una ventana NO está declarada no se bloquea**, y es a propósito: ese caso es el de
una sesión restaurada, y bloquear por no saber le quitaría al médico un biplano que hoy tiene
(**M4b-e**). La decisión **(a)** ya pasaba y queda medida; **(c)** y **(d)** sin cambios.
**BLOQUE C — EL RESULTADO INTEGRADO Y LAS NOTAS AL GLOBO.** **`_simpStat`** publica VFD, VFS y FEVI
**grandes** —medido por su tamaño computado: **20, 20 y 26 px**— con la clasificación de
**`FEVI_CATS`** (sin inventar un corte) y el indexado de **`getBSA()`**, que **no se dibuja** sin
peso o sin talla. La tabla de **tres filas** A4C / A2C / Biplano con sus ocho columnas en mL y mL/m²
**ya existía** desde MEDIR-2. El resultado va **fuera de la columna, después de los paneles y
centrado** (desbalance **0**), sin desborde de tabla, sin desplazamiento horizontal y sin un texto
cortado.
**`_SIMP_NOTAS_METODO` son NUEVE párrafos con las TRECE frases del censo del inventario**: las trece
**dentro** del globo ⓘ y **NINGUNA** en el panel, medido frase por frase. ⚠️ **Entre ellas
«ASE/EACVI 2015», que hasta hoy se imprimía EN LA PANTALLA** — un nombre de guía a la vista, que es
lo que este archivo deja **para el globo**. Viven en **una constante** y no repartidas en los tres
pintores, que es de donde venían: la misma nota estaba en `_simpUniTexto` y en `_vBiplanoPintar`
**con dos redacciones**. El ⓘ se emite **también** en `_simpUniTexto`, porque con un monoplanar ese
panel no se dibuja y las notas quedarían sin puerta. **Se quedan en el panel las DOS advertencias
que dependen de ESTE paciente** —que los cuatro trazados salieron de la misma imagen, y de qué
archivos salieron—: no son notas de método sino un hallazgo sobre los datos en pantalla, y
esconderlas sería tapar el único aviso de que el número de arriba **no** es un biplano (**M4b-b**).
Y se marca `integrada` en las dos vistas tras integrar, **leyendo lo que `_simpEscribirFEVI`
DEVUELVE** —esa función no se tocó—: sin la marca, el panel seguía diciendo «Todavía NO está en el
informe» después de integrarlo.
⚠️ **EL CONTRATO NUMÉRICO SE MIDE SOBRE INSUMOS SEMBRADOS Y NO SOBRE EL GESTO, Y ESO SE DESCUBRIÓ
MIDIENDO**: el mismo triángulo trazado con el ratón da un número **ligeramente** distinto según el
ancho de la ventana, porque las coordenadas de imagen salen de `getBoundingClientRect()` del canvas
y el redondeo a píxel entero cambia —**58,145 %** a 1500 px en una sonda y **58,218 %** en la otra,
los dos correctos—. «Los mismos trazados» quiere decir **los mismos `diamCm` y el mismo `Lcm`**.
TC-898 compara seis valores a seis decimales: VFD monoplanar **49,362027**, VFS **20,03344**, FEVI
**59,41528**; VFD biplano **43,875814**, VFS **18,327059**, FEVI **58,229699**, con **20** discos y
las dos clasificaciones en «normal». **Pasan en los dos árboles a propósito**: son una guarda de
regresión, no lo que discrimina (**M4b-a**).
**Cobertura: TC-896 a TC-898**, los tres cayendo **0/3** contra `74df0b6` con el mismo archivo de
casos y sólo el `index.html` distinto, por **42** condiciones y **NINGUNO por excepción**. **SEIS
casos adaptados**, ninguno borrado y ninguno aflojado: **TC-257** quedó **más fuerte**; **TC-190**
con tres condiciones y **TC-191** con una, las cuatro buscando en el globo lo que se mudó al globo;
**TC-237 INVERTIDA**; **TC-228 INVERTIDA en dos mitades y PARTIDA EN TRES**; y **TC-245** con su
ruta cambiada. **Cinco de los seis caen contra la base**; **TC-245 pasa en los dos árboles y se
declara** en **M4b-c**: su cambio es de **ruta** y de **denominador**, no una afirmación.
⚠️ **Y TC-228 DESTAPÓ UN DEFECTO REAL QUE MI CENSO NO VIO**: `medSimpsonSegundaVista` —el biplano
trazado **dentro** de una sola vista— dejaba la ranura 1 **sin declarar**, así que la etiqueta del
monoplanar decía «A4C» y la del biplano caía a «**2 vistas**»: la mitad de la app nombrando su
ventana y la otra mitad contando, sobre el mismo estudio. Cerrado con el mismo principio de A1, y
**sin usar `_simpVentanaLibre`**, que saltea la sesión en curso y devolvería la ventana que la
ranura 0 ya tiene (**M4b-d**).
⚠️ **EL ACENTO GRAVE DENTRO DE MIS PROPIOS COMENTARIOS, POR VIGESIMONOVENA TANDA SEGUIDA, SIETE
VECES.** Lo que lo caza **no** es `node --check` —pasa cuando lo que queda es JS válido— sino
**contar** los acentos graves del bloque y exigir el número exacto **antes** de insertar: esta vez
el guardián **abortó la inserción**. ⚠️ **Y DE AHÍ SALE UNA MEJORA DE MÉTODO**: el cuerpo de la
sonda vive en un **archivo aparte** (`_probe_medir4b_cuerpo.js`), leído con `readFile` y pasado como
texto, así que los acentos graves son simplemente código y el problema **no existe**. Es lo que esta
casa tendría que haber hecho hace veintiocho tandas.
⚠️ **Y LA VENTANA DEL ARNÉS MIDE 756 px**, o sea por debajo del corte de dos vistas, así que el
canvas de la vista B no tiene ancho útil y las coordenadas mapeadas salen **degeneradas**: la primera
versión de TC-897 trazaba con el ratón y daba `pendiente:false` en la B —un trazado que no entraba
sobre una vista que **sí** estaba abierta—. Se siembra con `_simpAceptar`, el patrón de TC-241,
**conservando el clic real del «Listo»**.
⚠️ **LOS TRES BLOQUES FUERON A UN SOLO COMMIT y no a tres**, contra lo que la orden pide, y se
declara en **M4b-g**: se escribieron juntos porque C depende del predicado de B y B del reparto de
A. **La verificación sí es por bloque.**
**25/25 MUTACIONES DIRIGIDAS MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del
vivo **idéntico** antes y después (`c875ae0f`) y las 25 anclas verificadas **antes** de correr. La
**04** es la que **M4a-f** dejó pendiente: «Listo» confirma pero no pasa a la sístole.
⚠️ **EL PRIMER BARRIDO DEJÓ DOS SOBREVIVIENTES Y DECÍAN COSAS DISTINTAS.** La **18** estaba **mal
escrita**: insertaba la **lectura** de una caché que nadie llenaba, así que la guarda no se
disparaba nunca y el cálculo seguía corriendo igual — una mutación que no cambia la conducta no
prueba nada; reescrita para que **llene** la caché, muere por `b1_sinCampoBiplano`. La **21** era un
**hueco real**: ningún caso pasaba por `medSimpsonSegundaVista` con la ranura 1 sin nombre, así que
el arreglo de **M4b-d** no tenía prueba. Se cerró con **tres** condiciones nuevas en TC-896 y la
mutación se reapuntó de TC-228 —que siembra `pares[1]` a mano y declara por el **selector**, otra
puerta— a TC-896. ⚠️ **Y el barrido tardó 34,8 min, por encima del tope de 25 que la orden fija**:
se declara.
**Línea base al cierre: suite 899/906**, en **DIECISIETE** lotes cubriendo los **906 casos
distintos** —contados con el patrón **completo** del id, **cero duplicados**—, en UNA sola pasada
sobre el árbol sellado, con los **906 ejecutados**, el md5 de `index.html` **idéntico** antes y
después (`c875ae0f`) y el pendrive `DISK_IMG` verificado **diecinueve** veces. Los rojos son
**TC-376, TC-390 y TC-406**, los tres de siempre; **TC-182** y **TC-551**, los dos sensibles al lote
ya declarados; **TC-753**, que tenía razón —`CLAUDE.md` todavía publicaba el sello anterior— y quedó
**verde** al actualizarlo; y **TC-147**, que **no está en ninguna lista** y quedó caracterizado:
**intermitente en los DOS árboles**, 1 de 3 en el vivo y **2 de 3 en la línea base**, así que es
**preexistente** y no de esta tanda. **Ningún rojo nuevo**, y los tres casos nuevos y los seis
adaptados en verde.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base. **CELULAR: 59
hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta.
**CHROME Y WEBKIT EN LOS 32 CRUCES** —dos motores × ocho anchos (1500, 1440, 1369, 1368, 1280,
1000, 768 y 390) × los dos temas **reales**, devueltos por la sonda—, con **CERO errores de consola
y de página** y **UNA sola firma de valores en 24 de los 32**. Los otros ocho son **dos desvíos
caracterizados**: a 1369 px el centrado da **1 px** en vez de 0 —un redondeo, nada se corta— y a
390 px **el trazado de la vista B no se registra**, que es un **límite de la medición y no de la
app** —a ese ancho con dos vistas el canvas de la B no tiene ancho útil y las coordenadas mapeadas
salen degeneradas, el mismo problema que TC-897 sortea sembrando con `_simpAceptar`—. Declarados en
**M4b-j**.
⚠️ **EL A/B DEL PAPEL NO SE CORRIÓ COMO ARNÉS DE 121 ESCENAS, y se declara (M4b-i)**: lo que lo
sustituye es el **censo del diff** —cero funciones del papel tocadas, cero referencias a `fevi` o
`fevi_met`, y `_simpEscribirFEVI` sólo como llamada— y la **batería completa** con **TC-135**,
**TC-479**, **TC-824** y **TC-831** en verde, que son los casos que esta casa ya usa para fijar las
**457** columnas y los cero campos guardados nuevos.
Lo declarado, en **M4b-a** a **M4b-j**; el mapa, en `docs/mapa/medir4b-simpson-dos-pasos.md`; el
inventario del bloque 0 con las cinco hipótesis, en `docs/INVENTARIO_MEDIR4B.md`; las fichas de los
tres casos, en `docs/mapa/tests-fichas-896.md`; las sondas, en `scripts/_probe_medir4b0.mjs` y
`scripts/_probe_medir4b.mjs` (+ su cuerpo); la guía manual **para Safari**, en
`docs/GUIA_PRUEBA_MEDIR4B.md` (**10** pasos).

**La tanda MEDIR-4a (2026-11-15) — las dos vistas alineadas, el cierre por vista, el resultado
abajo, la casilla de Anahí retirada y «+ Vista» con imágenes fijas.** SEIS commits. Sello
**`v20261115-0250`**, md5 **`359755ea`**, **182.653** líneas.
El médico probó MEDIR-3 y pidió cinco bloques. Se cerraron **CUATRO —A, B, E y C—**, cada uno con
su commit y su verificación parcial; **el bloque D no se empezó** y queda declarado en **M4a-f**,
que es lo que la orden manda («lo primero que cae es D»). **Esta tanda NO escribe en ningún campo
del informe**: no se tocaron `_simpEscribirFEVI`, `medVtiDiametro` ni `medVtiCargar`, ni el botón
«¿Integrás la FEVI biplano al informe?» — eso es de la tanda siguiente. El Excel queda en **457**
columnas con **cero** campos guardados nuevos, por construcción: **cero `input`, `select` y
`textarea` nuevos con `id`**, y lo único que se RETIRA es un control sin `id`.
⚠️ **DOS PREMISAS DEL INVENTARIO DEL BLOQUE 0 SE DIERON VUELTA AL RE-MEDIRLAS, Y LA PRIMERA CAMBIÓ
EL DISEÑO DEL BLOQUE A.** (1) **`_dop` y `_d2` NO son estado por vista: son estado de MÓDULO**, uno
por overlay. Lo que aquella sonda medía eran los arreglos crudos de cada vista, que sí lo son. Y es
**a propósito**: su propio comentario dice que «el cajón acumula entre imágenes A PROPÓSITO —la
ecuación de continuidad lo exige: el VTI del TSVI y el de la válvula aórtica se miden en planos
distintos— y con DOS vistas abiertas esos dos planos pueden ser dos pantallas». **Partir la tabla
en una por vista dejaría a la AVA sin poder calcularse**, que es contenido clínico, así que se
**adaptó sin inventar**: la tabla sigue siendo una sola y se **muda a la columna de la vista que se
está midiendo**, y lo que distingue el origen de cada número es la **marca por fila que ya
existía** (`_dopSufOrigen`), que sólo aparece con más de un origen — medido: con una vista la fila
dice «TAPSE», con dos dice «TAPSE · A» y «VD basal · B». Declarado en **M4a-c**. (2) **El corte de
ancho es 1369 px y no 1368**: medido barriendo la ventana de 1500 a 1180, a 1369 la imagen mide
**300 px exactos** y a 1368 mide **299**, uno por debajo del piso que la orden fija.
**BLOQUE A — LA ALINEACIÓN, EL CIERRE POR VISTA Y EL RESULTADO ABAJO.** `_vPanelHTML` ya era la
única plantilla; lo que no era igual eran los botones. Hoy las dos barras tienen los **mismos
SIETE** en el **mismo** orden: **`cine-cerrar-v` se emite en las DOS**, última posición, mismo
rótulo y mismo índice, y **va en la barra y no en el encabezado** porque ahí la regla de
`.cine-barra` le fija los 44 px exactos —en el encabezado su piso táctil hacía el de la B **30 px
más alto**, y con él la barra y la imagen de la B arrancaban más abajo—. **«➕ Vista» y «Cerrar» se
mudaron al encabezado del modal** conservando sus ids, sus funciones y la clase `cine-grp-vista`
de la que cuelga el modo mínimo: en la barra eran dos botones más que en la B, así que a 1280 y
1180 la A envolvía en **tres** líneas contra las **dos** de la B, **38 px** de diferencia.
**`vistaCerrarUna(V)` cierra una vista cualquiera y, con una sola abierta, el visor.** La que
sobrevive pasa a ser `_vistaA` **conservando su prefijo y su `rot`**: no se renombran los ids del
panel, y **`rot` no se toca** porque de él sale la marca de origen de cada fila ya medida —
reescribirlo haría que las mediciones del médico dijeran que salieron de otra imagen—. Que el
rótulo que queda sea «Vista B» es la decisión provisoria, declarada en **M4a-a**.
⚠️ **LA VISTA QUE SOBREVIVE SE ACTIVA *ANTES* DE DESTRUIR EL PANEL**, y de eso depende que los
cajones no se vayan con él: desde esta tanda viven en la ranura de la vista activa, así que quitar
el panel de la A se llevaría los dos nodos **con sus oyentes delegados** y la tabla no volvería.
⚠️ **Y NO VA ENVUELTA EN `_vBind`**: ese `finally` repone la vista anterior, así que cerrando la
vista activa dejaría `_V` apuntando a la **destruida** y el clic siguiente escribiría en una imagen
que ya no está en el documento. (Hasta MEDIR-3 el de la B andaba por casualidad.)
⚠️ **`vistaBAbrir` TOMA EL PREFIJO LIBRE Y NO SIEMPRE `b-`**: desde que se puede cerrar la A, la
que queda puede ser la del `b-`, y montar otra con `b-` dejaría una treintena de ids **duplicados**
con el panel nuevo dibujado sin responder a un solo clic. **Medido: cero ids duplicados** en los
cuatro escenarios.
**`_vSlotSync()`** muda `cine-dop-slot` y `d2-cajon` a la ranura de `_V` —que ahora existe en las
dos vistas, prefijada— desde `_dopRender` y `_d2Render`, que es el único momento en que se sabe de
qué vista es el número que se va a dibujar. **No mueve nada si ya está en su ranura**, y no es una
optimización: mover un nodo que contiene al elemento **enfocado** le quita el foco, y los dos
render corren después de apretar un botón de adentro del propio cajón.
**`cine-biplano` y `cine-simp-uni` se quedan DEBAJO de los paneles**, centrados con margen
automático y 780 px de ancho máximo. Es una **reversión explícita** de una decisión de MEDIR-1, por
pedido del médico, y **sólo del resultado**: los dos cajones siguen mudándose a la columna.
**La columna baja a 340 px con dos vistas a partir de 1369 px**; por debajo, la fila envuelve y las
medidas bajan debajo de su imagen. **Los anchos medidos**: imagen **365 / 335 / 603 / 553** y
columna **340 / 340 / 603 / 553** a 1500, 1440, 1280 y 1180; y 339 a 1448, 315 a 1400, 301 a 1372 y
**300 exactos a 1369**. ⚠️ **Por debajo del corte el modal se desplaza** —342 px a 1280 y 303 a
1180—, inherente a apilar las dos mitades y declarado en **M4a-b**; **cero desplazamiento
horizontal** en los dieciséis cruces, y con una vista **cero** vertical en los cuatro anchos.
⚠️ **NO SE RECORTÓ NI SE AMPLIÓ LA IMAGEN**: el canvas sigue midiendo `cols × filas` en píxeles y
`_medPintar` sigue calzando el overlay contra `cine-recorte`, así que la calibración no se entera.
**BLOQUE B — NO NECESITÓ CÓDIGO PROPIO, Y ES MEDIBLE.** La disposición de una sola vista sale de la
**misma plantilla única** y del **mismo traslado del resultado** que el bloque A: la columna
arranca a la derecha del lienzo, los dos paneles de resultado están **fuera** de `.cine-col-der` y
**después** de `#cine-paneles`, el desbalance contra el modal es **0** y mostrando el resultado **el
panel no se mueve un píxel** (380 → 380 y 1050 → 1050). Declarado antes de commitear.
**BLOQUE E — SALE LA CASILLA DE ANAHÍ DE CADA FILA.** La tabla vuelve a **TRES** columnas con el
`colgroup` en **42 / 26 / 32 %** y el `colspan` del separador en **3**; el 10 % que deja la casilla
se reparte entre las tres y no se le da todo a una, porque con la columna en 340 px el nombre es el
que envuelve primero. `anahiCeldaHTML` y la clase `anahi-cel` se retiran **con su lápida** y el
oyente delegado deja de mirarla: le queda `.anahi-btn`. **Lo que NO se tocó**: los dos botones «Para
Anahí», el cartel con su aviso corto, el bloque de Configuración, el estado único y el nombre
único. **Nada se envía y nada se guarda**, que es lo que ya pasaba: la casilla nacía deshabilitada,
con candado y con `pointer-events:none`.
**BLOQUE C — «+ VISTA» OFRECE LOS CINELOOPS Y LAS IMÁGENES FIJAS.** El motivo escrito del filtro
viejo vale para el tipo `'doc'` y **no** vale para una fija, que es una imagen del paciente y se le
puede medir distancia, área y Doppler. **`_vEsFija(r)` es el único predicado** y lo leen la marca de
la miniatura, el texto del pie y la marca de la vista. **La deduplicación usa el criterio que el
bloque 0 dejó escrito**: la misma terna nombre + cuadros + bytes es el **mismo archivo** y se
muestra **UNA** vez; dos con igual nombre y distinto peso son **dos** y se distinguen con su
ordinal **«(1 de 2)»** y con su **peso**. ⚠️ **Y EL PICKER PUBLICA LA LISTA QUE DE VERDAD DIBUJÓ**
(`_vPickLista`): el índice que resuelve es de **su** lista, así que con un duplicado descartado
quien llama abriría el registro de al lado — **un dato del paciente equivocado, en silencio**.
**El Simpson queda bloqueado en una vista de imagen fija por una CUARTA capa de `medHerramienta`**,
la misma cadena que ya existe para Deformación con el módulo apagado y para Velocidad sobre un modo
M: cae a Distancia y sale un mensaje de **UNA** línea, con el botón **apagado y a la vista** y el
motivo en su título, mientras **Distancia, Área y las de Doppler siguen disponibles**.
⚠️ **EL PREDICADO ES UNA MARCA DE LA VISTA (`V.esFija`) Y NO UN CONTEO DE CUADROS, Y LA DIFERENCIA
ESTÁ MEDIDA**: **siete** casos del suite —TC-196, TC-227, TC-228, TC-237, TC-239, TC-241 y TC-245—
trazan Simpson sobre fixtures de **un** cuadro, porque el visor siempre lo permitió sobre una imagen
suelta del pendrive. Un predicado por `frags.length` los habría puesto rojos a los siete y habría
**sacado una función que el pedido no manda sacar**. **La marca se suelta en `_cineAbrir`**: el
objeto de la vista A sobrevive al cierre del visor y una marca pegada dejaría el Simpson bloqueado
sobre el cineloop **siguiente** — la trampa que `_clnkPorConfirmar` y `data-pop-mano` ya pagaron.
Lo que cuesta, declarado en **M4a-d**: por **otra** puerta —el pendrive, la tira— el Simpson sobre
una imagen de un solo cuadro sigue disponible, como antes de esta tanda.
**CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1500, 1440, 1280 y 1180 × los
dos temas **reales**, puestos por `ett_theme` + `loadTheme()` y **devueltos** por la sonda), con
**UNA sola firma de valores** y **CERO errores de consola y de página**: las dos imágenes a **0** px
de diferencia de altura y de alto, las dos barras a **0** y **0**, los sliders a **0**, mismo orden,
**7 y 7** botones con **2 y 2** líneas, **44 px exactos** y 118 de ancho los catorce, encabezados
con **0** botones, el peor contraste **5,96 de noche y 4,70 de día**, el resultado con desbalance
**0** contra el modal **y 0** contra el punto medio de los dos paneles, la tabla pasando de
`cine-panel` a `b-cine-panel` y volviendo, **42** botones táctiles, **CERO** por debajo de 44 px,
**CERO** pares de áreas solapadas, **CERO** valores de celda cortados, **CERO** textos recortados y
**CERO** desplazamiento horizontal. Los **cuatro escenarios de cierre** y el **bloque C de punta a
punta** se ejercitaron con el **gesto real** en los dos motores, con el mismo resultado.
⚠️ **WebKit de Playwright no es Safari, y se declara** — y el médico usa Safari. Chrome va por el
del sistema.
**Cobertura: TC-892 a TC-895 nuevos**, los cuatro cayendo contra `e7a1f3e` con el mismo archivo de
casos y sólo el `index.html` distinto, **por 44 condiciones (9 + 10 + 9 + 16) y CERO excepciones**.
**ONCE casos adaptados**, ninguno borrado y ninguno aflojado: **TC-882** con sus bloques (A), (D) y
(E) **INVERTIDOS**, **TC-886** con su (a) **INVERTIDO** y el disparador del cartel pasando de la
celda al **botón**, **TC-257** y **TC-888** con su conteo **INVERTIDO** —tres columnas y siete
botones—, **TC-249** con su `colspan`, y **TC-262, TC-883, TC-885, TC-887, TC-889 y TC-891** con
sólo el **filtro** de filas de su lector. **Los cinco primeros caen contra la base**; los seis del
filtro **pasan en los dos árboles** y se declaran: su cambio es un **denominador**, no una
afirmación.
⚠️ **OCHO CASOS LOS DESTAPÓ LA BATERÍA COMPLETA Y NO MI CENSO**, y las dos causas están en
**M4a-g**: el filtro `children.length >= 4` vivía en **seis** lectores distintos con seis nombres de
variable distintos, y **TC-257 y TC-888** afirmaban su conteo con la palabra «CUATRO» y «ocho» en su
rótulo y un `=== 4` / `=== 8` en el cuerpo, así que buscar «med-tabla» no los encontró.
**TRES MUTACIONES DIRIGIDAS, LAS TRES MUERTAS**, en un worktree y **nunca** sobre el vivo, con el
md5 del vivo **idéntico** antes y después (`359755ea`) y las tres anclas verificadas **antes** de
correr: el «Cerrar vista» de la A cerrando todo el visor mata **TC-893** por 7 condiciones, la barra
de la A con un botón más mata **TC-892** por 3, y la tabla que se queda en la columna de la A mata
**TC-893** por 3. **La cuarta que la orden pide —«Listo» no pasa a la sístole— es del bloque D y
queda con él.**
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base. **CELULAR: 59
hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta, medida con la
máquina sola.
**Línea base al cierre: suite 896/903**, en **DIECISIETE** lotes cubriendo los **903 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en UNA
sola pasada sobre el árbol sellado, con los **903 ejecutados y CERO salteados**, el md5 de
`index.html` **idéntico** antes y después (`359755ea`) y el pendrive `DISK_IMG` verificado
**diecinueve** veces: al abrir, en cada uno de los diecisiete lotes y al cerrar.
Los rojos son **TC-376, TC-390 y TC-406**, los tres de siempre, más **cuatro de sensibilidad de
lote, los cuatro caracterizados y los cuatro VERDES corridos aislados**: **TC-551** —el que `COR-f`
declara, que mide el chorro de la orejuela sin pausar la animación: **3 de 3** verde solo, y 1 de 2
en un lote de cinco—, **TC-557** —el que `TGA-h` declara—, **TC-562** y **TC-706** —éste declarado
como preexistente en PANT-32, junto con TC-182 y TC-791—. **Ningún rojo nuevo**, y **los cuatro
casos nuevos y los once adaptados en verde**.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE FUE UN ERROR MÍO**: edité
`scripts/test_clinico.mjs` **mientras corría** —la trampa que este archivo documenta y que MEDIR-2
ya pagó por la misma puerta— así que los lotes de antes y los de después usaron archivos distintos.
Dio **894/903** y sirvió de **diagnóstico**: destapó **TC-257** y **TC-888**, los dos míos. Esta
casa no informa un número de una pasada hecha con un archivo de casos anterior.
⚠️ **Y TC-143 SALIÓ VERDE EN LA PASADA LIMPIA, PERO ES INTERMITENTE EN LOS DOS ÁRBOLES Y SE
DECLARA**: falla con «Chart is not defined», o sea Chart.js del CDN sin terminar de cargar. Medido
tres veces de cada lado con la CDN respondiendo 200: **3 de 3 verde en el árbol vivo** y **1 de 3 en
la línea base**. No es de esta tanda.
Lo declarado, en **M4a-a** a **M4a-h**; el mapa, en `docs/mapa/medir4a-vistas-cierre.md`; las
fichas de los cuatro casos, en `docs/mapa/tests-fichas-892.md`; las sondas, en
`scripts/_probe_medir4a.mjs`, `scripts/_probe_medir4cierre.mjs` y `scripts/_probe_medir4c.mjs`; la
guía manual, en `docs/GUIA_PRUEBA_MEDIR4A.md` (**12** pasos).

**La tanda MEDIR-3 (2026-11-14) — el panel del visor, los botones, la calibración de velocidad con
dos valores y el FAC del VD.** CUATRO commits. Sello **`v20261114-2057`**, md5 **`6545b13e`**,
**182.292** líneas.
El médico probó MEDIR-2 **en Safari** y pidió cambios al panel de medidas. Se **descartaron** la
tabla única con todos los datos y la biblioteca de medidas: no se construyen. **No** entran las dos
vistas, la casilla «A la app» ni escribir en ningún campo del informe — eso va en el prompt
siguiente. **Nada de esta tanda llega al papel**: no escribe un campo del informe, no toca el EN
SUMA, el PDF, el PPT ni el Excel —que queda en **457** columnas con **cero** campos guardados
nuevos, por construcción: **cero `input`, `select` y `textarea` nuevos con `id`**— y **las cuatro
rutas al informe quedan ejercitadas de verdad** y no sólo verificadas sobre el diff.
**LAS CINCO HIPÓTESIS DE LA ORDEN QUEDARON CONFIRMADAS, UNA CON MATIZ.** H1: `tablaCols` reparte
las filas por `f[6]` en **DOS tablas lado a lado** dentro de una columna de 310 px, y el cajón
desbordaba **179 px en Chrome y 181 en WebKit**. ⚠️ **Y NO ERA SÓLO EL REPARTO**: el cajón 2D, con
**UNA** tabla de cinco columnas, desbordaba **32 / 34 px** — las cinco columnas no entraban ni
solas. H2: `vi.tsvi` es alias de `ao.diam`, así que mover la fila no toca el valor compartido ni la
ruta `diam_tsvi`. **H3 con matiz**: el cero era el **primer clic**, asumido **sin preguntar su
valor**, y sólo se pedía el de la segunda marca. H4 y H5, confirmadas tal cual.
⚠️ **Y DOS PREMISAS DE LA ORDEN SE DIERON VUELTA, LAS DOS MEDIDAS ANTES DE TOCAR NADA.** (1) **El
punto A7 YA funcionaba** para el cambio de estructura: `_d2Filas()` devuelve `[]` sin grupo elegido
y las filas de un solo grupo cuando hay uno, así que ya se mostraba una tabla por estructura, la
anterior ya desaparecía, al volver ya reaparecía con su valor, y 2D → Doppler → 2D también. Lo que
**sí** quedaba apilado eran las dos tablas del reparto y la de «Mediciones sin asignar», y es lo que
esta tanda cerró; la condición nueva de TC-887 afirma lo que ya andaba **para que no se pierda**.
(2) **El punto B tenía dos culpables con nombre** —`cine-guardar` y `cine-med-cap`, por la clase
`cine-b-alto`— y además algo que la orden no nombraba: **el azul del modo no llegaba a 4,5:1**.
**A1 — EL NEGRO DE LOS COSTADOS PASA DE 228 px A CERO.** Vivía en `cine-lienzo`, que ocupa la
columna; hoy vive en **`cine-recorte`**, que tiene el tamaño de la imagen. El tope del modal sube de
**1180 a 1500 px** —1412 reales a 1440 de ventana—, con lo que la columna de la imagen pasa de 828 a
**990 px** y la de medición de 310 a **380** al mismo tiempo; el lienzo sube de `56vh` a `66vh` y su
acote de `−230px` a `−190px`.
⚠️ **NO SE RECORTÓ LA IMAGEN, NO SE LE HIZO ZOOM Y NO SE TOCÓ SU GEOMETRÍA**: el canvas sigue
midiendo `cols × filas` **en píxeles** y `_medPintar` sigue calzando el overlay contra
`cine-recorte`, así que `_medPunto` devuelve las mismas coordenadas de imagen y la calibración no se
entera. **Un archivo MÁS CHICO que la caja no se amplía**, y es a propósito: interpolar píxeles que
el ecógrafo no midió **es** hacerle zoom, que la orden prohíbe. Declarado en **M3-c**.
**A2 — EL SELECTOR QUEDA FIJO.** El `overflow` baja de `.cine-col-der` al **`.cine-der-scroll`**
nuevo, que envuelve el panel guía y la ranura de los cajones; `cine-side` es su **hermano** y lleva
`flex:0 0 auto`. ⚠️ **Y ESO NO ES DECORATIVO**: el valor inicial de un hijo flex es
`flex-shrink:1`, así que con la tabla larga el navegador le robaba alto al selector antes de
desplazar nada, y sin `min-height:0` en el scroller el desplazamiento vuelve a la columna.
**A3 — UNA MEDIDA POR FILA.** Se retira **`tablaCols`** con su lápida, y la tabla pasa de cinco
columnas a **CUATRO** con la unidad **dentro** del valor. Medido: `dopScrollX` y `d2ScrollX` en
**cero** y **cero** pares lado a lado en los ocho cruces. El nombre y la botonera **envuelven**, que
es el «se parte en dos renglones» del pedido. **Las mediciones sin asignar entran en la MISMA
tabla**, detrás de una fila separadora: no se retiran, porque `_dopCapturar` cae en ellas cuando
nadie armó un destino.
**A4 — EL VALOR EN 17 px Y PESO 700, LA UNIDAD EN 9,5, EL NOMBRE EN 10,5, Y NUEVE TEXTOS MOVIDOS A
UN GLOBO ⓘ.** Diálogo propio con `role="dialog"`, `aria-modal`, foco en «Entendido» y Escape con
`stopImmediatePropagation` —sin eso Escape cerraría **el visor**—, que **se destruye al cerrar**.
**Ninguno se perdió**, y el caso los busca uno por uno dentro del globo con `_medPanelInfo`; el
panel **no los imprime**, que es lo que distingue mover de duplicar. El texto **no pasa por el
marcado**: el botón lleva una clave y el texto vive en `_MED_INFO`.
**A5 — EL VI QUEDA SIVd, DDVI, PPd, SIVs, DSVI, PPs Y EL DIAM TSVI PASA A AORTA**, conservando la
clave `vi.tsvi`. ⚠️ **Y HUBO QUE ARREGLAR `_d2GrupoConDatos`, QUE DERIVABA EL GRUPO DEL NOMBRE DEL
CAMPO**: con la fila en Aorta, el punto de «ya tiene mediciones» habría salido en **VI**, donde ya
no hay ninguna fila que lo muestre, y de ese predicado cuelgan además el aviso de «Limpiar» y la
compuerta de guardado. Hoy el reparto vive **una** vez, en `_D2_FILAS_DE`, y lo leen las dos
funciones.
**A6 — SALE «VOLUMEN»**, y retirarlo **no toca ningún cálculo**: nunca llevó id de herramienta ni
entró en `_MED_HERRS`.
**B — LOS OCHO BOTONES EN 44 px EXACTOS Y 118 DE ANCHO, MISMA FILA.** Antes eran 44 y **56**:
`cine-b-alto` daba 56 px y el azul de acento a dos **acciones**. Hoy el único azul es `cine-medir`,
que es el modo, y al apagarlo **no queda ninguno**. ⚠️ **Y EL CONTRASTE DEL AZUL NO LLEGABA**:
blanco sobre el azul de noche da **3,21:1** —los otros siete dan de 13,2 a 15,9—. Hoy el rótulo lo
deriva **`_medTextoSobre`**, el mismo de MEDIR-2, y el peor caso pasa a **5,96 de noche y 4,70 de
día**. **No se tocó `.btn-primary` ni `--accent`**, que viven en la hoja global.
**C — LA CALIBRACIÓN TOMA DOS PUNTOS CON EL VALOR DE CADA UNO, EN m/s.** `_medCalVelDos` es **pura
y expuesta** y su cuenta sale de la **única** fórmula que lee la velocidad, para que no haya dos
modelos del mismo eje. Medido con el ejemplo literal del pedido: marcas en **0,5 y 1,0 m/s** dan
**0,5 cm/s por píxel**, el **cero en y=500** —o sea **fuera** del tramo marcado— y leen 50 y 100
cm/s en las dos alturas, **con el orden de las marcas sin cambiar nada**. Rechaza el mismo valor y
las marcas a menos de 5 px, con un mensaje de una línea. **La línea del cero se dibuja rotulada
«0»**, medida por píxeles —**742** de tinta en su banda y **cero** a 120 px, con su control
negativo—, y **se dibuja aunque no haya ninguna velocidad medida**: el cero ya no se marca, **sale**
de los dos valores. El **modo M** apaga la herramienta por **tres capas** y «Recalibrar vel.» se
conserva; con la escala del archivo no se pide calibrar, que ya era así.
⚠️ **`medCalVelP0` ES ESTADO POR VISTA Y NO UNA VARIABLE DE MÓDULO**: con las dos vistas abiertas,
calibrar en la A y empezar en la B compartirían el punto a medio marcar y el segundo clic de la B se
combinaría con el valor tipeado en la A. Se suelta en las **cinco** puertas.
**D — EL VD ENTRA AL GESTO DE ÁREA EN SUS DOS FASES**, porque el FAC sale de **dos** contornos y la
aplicación tiene que saber de cuál es cada uno. Su tabla da **tres** filas con los rótulos **exactos
de la app** más «FAC VD (%)» calculada, en cursiva y sin botones; la del FAC **no se dibuja hasta
tener las dos áreas** y con la sistólica mayor avisa en una línea. **NO escribe un solo campo**, y
se mide: el censo de **todos** los controles del documento fuera del visor es **idéntico** antes y
después, y `vd_fac` del formulario queda vacío. **Y no publica ningún corte clínico.**
**E — «Vmax pulmonar» TOMA LA BANDA DE `vp_vmax`, [0,2 – 8] m/s**, que es un **filtro contra errores
de tipeo y no un corte diagnóstico**, por el camino de `_dopNormalizar` que ya existía. Es la
primera de las dos preguntas que **M2-c** dejó abiertas. **Las dos de la IP quedan sin banda**:
`ip_vmax` e `ip_vtd` no tienen rango en ninguna de las dos tablas de la app, así que no hay nada
que prestarles — **M3-b**.
**CINCO DEFECTOS MÍOS QUE ENCONTRÓ LA MEDICIÓN Y NO LA LECTURA.** (1) `_medVelBloqueadaM` miraba
sólo `uy === CM`, así que bloqueaba Velocidad sobre **cualquier imagen 2D** y con eso **el cajón
Doppler dejaba de dibujarse**: `dopTablas` **2 → 0** en los ocho cruces. Modo M es `uy === CM` **y**
`ux !== CM`. (2) Dejé viva la cadena `else if` de `_d2Filas`, que **reasignaba** las filas con las
listas viejas: el dueño único valía sólo para el VI y el Diam TSVI **no se dibujaba** en Aorta — el
patrón de dos dueños, introducido al cerrarlo. (3) `_medFacVD(20, null)` devolvía **100 %**, porque
`Number(null)` es 0. (4) `_medInfoBoton` se llamaba **dos** veces para el mismo globo y la segunda
**sobrescribía** sus cinco textos. (5) El relleno de la celda era 5 px, así que la fila medía 32 y
dos botones de filas **consecutivas** tenían **cuatro pares** de áreas táctiles solapadas — la
cuenta de MEDIR-2 pagada en el otro eje: 22 + 11 + 11 = 44 exactos.
**DOS TRAMPAS DE ESCRITURA, LAS DOS DE ESTA CASA.** El **acento grave** dentro de mis propios
comentarios, por **vigesimosexta** tanda seguida: **seis** veces, en las dos sondas y en cuatro
casos, y lo único que lo caza es `node --check` porque lo que queda a veces es JS **válido**. Y la
**barra invertida** de una expresión regular que no sobrevive al template de una sonda —`/rgb\(/`
llega como un grupo—, cerrada **no usando ninguna expresión regular**.
**Cobertura: TC-887 a TC-891**, y **DIEZ adaptados** —TC-882, TC-883, TC-885, TC-257, TC-262,
TC-197, TC-249, más **TC-193, TC-251 y TC-256** que la batería destapó—, con **cinco condiciones
invertidas**. **Los QUINCE caen 0/15 contra `3e64801`** con el mismo archivo de casos y sólo el
`index.html` distinto, y **ninguno por excepción**.
⚠️ **TC-890 CAÍA POR EXCEPCIÓN Y HUBO QUE CERRARLO**: `_medCalVelP0` no existe en la línea base y un
acceso pelado tira `ReferenceError` que se lleva el caso entero —la condición «sin excepciones» sale
roja y las veinticuatro de abajo no llegan a evaluarse—. Es lo que TC-827 deshizo en PANT-37.
⚠️ **Y DOS CONDICIONES NO SE PUEDEN MEDIR EN LA VENTANA DEL ARNÉS (756×469)**: el ancho del modal se
mide por su **tope computado** —ahí se pinta en 728— y «los ocho en la misma fila» lleva su
**denominador**, con el solape de las líneas envueltas en su lugar. Es la lección de TC-244.
⚠️ **Y LOS CINCO CASOS NUEVOS SALIERON ROJOS SIN DIAGNOSTICAR NADA EN SU PRIMERA CORRIDA**, por no
devolver su IIFE: el runner dice «el caso no declara NINGUNA condición». Lo documenta la nota de
TC-753 y lo pagué igual.
**TRES MUTACIONES DIRIGIDAS, LAS TRES MUERTAS**, en un worktree y **nunca** sobre el vivo, con el
md5 del vivo **idéntico** antes y después y las tres anclas verificadas **antes** de correr: el cero
de la calibración vuelto al punto del clic mata **TC-890**, el Diam TSVI devuelto al VI mata
**TC-257**, y la tabla que no se restaura al volver a su estructura mata **TC-887**.
**CHROME Y WEBKIT COINCIDEN EN LOS OCHO CRUCES** (dos motores × 1440×900 y 1280×800 × los dos temas
**reales**, puestos por `ett_theme` + `loadTheme()` y **devueltos** por la sonda), con **UNA sola
firma de valores** salvo el contraste, que es por tema: el negro en **0** con el lienzo transparente
y el recorte negro, el modal con su tope en 1500, la columna en **380**, el canvas en **600×500**,
el scroller con los cajones y el selector afuera, los **ocho** botones en **44 px** con **un** azul
prendido y **cero** apagado, el peor contraste **5,96 / 4,70**, **una** tabla de **cuatro** columnas
con **cero** pares lado a lado y **cero** desborde, valor **17** y unidad **9,5**, área táctil de
fila **44** con **cero** solapes, **dos** globos ⓘ con sus cinco y cuatro textos, el VI en su orden
nuevo, el Diam TSVI **en Aorta** con el punto en Aorta y no en VI, A7 en sus dos formas, la
calibración dando **0,5** y **500**, el FAC en **40 %** con el censo **idéntico**, la banda
**[0.2,8]** y las dos de la IP en `null`, **cero** textos recortados, **cero** desplazamiento
horizontal y **CERO errores de consola y de página en los dos motores**.
⚠️ **WebKit de Playwright no es Safari, y se declara** — y el médico usa Safari. Chrome va por el
del sistema.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base.
**CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta,
medida con la máquina sola. **Y LAS CUATRO RUTAS AL INFORME, EJERCITADAS DE VERDAD** y no sólo
verificadas sobre el diff: la sonda siembra la entrada de cada una por donde la app la toma y mira
el **campo**, con su denominador —los cuatro arrancan vacíos—: `diam_tsvi` **21.5** cargado **desde
la tabla de Aorta**, `itv_tsvi` **22.4**, `vti_tsvd` **18.6** y `fevi` **58**, en los **dos**
motores, con el alias cruzando al cajón Doppler.
**Línea base al cierre: suite 894/899**, en **DIECISIETE** lotes cubriendo los **899 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en UNA
sola pasada sobre el árbol sellado, con los **899 ejecutados**, el md5 de `index.html` **idéntico**
antes y después (`6545b13e`) y el pendrive `DISK_IMG` verificado **diecinueve** veces: al abrir, en
cada uno de los diecisiete lotes y al cerrar. Los rojos son **TC-376, TC-390 y TC-406**, los tres de
siempre, más **TC-182 y TC-551**, los dos intermitentes declarados — **los dos pasan 1 de 1 corridos
aislados**. **Ningún rojo nuevo**, y **los cinco casos nuevos y los diez adaptados en verde**.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE EL ARCHIVO DE CASOS CAMBIÓ DESPUÉS**:
dio **891/899** con **TRES rojos más —TC-193, TC-251 y TC-256—**, y los tres eran **consecuencia
autorizada** de los bloques A4 y C que mi censo no vio y la batería sí. Dos esperaban textos que el
punto A4 **mudó al globo** —la leyenda de la marca de vista y la línea de qué incluye «Guardar
tabla»— y el tercero esperaba el `alert` del modo M, que **ya no salta porque la herramienta queda
apagada antes del gesto**, que es exactamente lo que el pedido pide. Los tres quedaron adaptados
—con la de TC-193 **invertida**— y **los tres caen 0/3 contra `3e64801`**. Esta casa no informa un
número de una pasada hecha con un archivo de casos anterior.

Lo declarado, en **M3-a** a **M3-g**; el mapa, en
`docs/mapa/medir3-panel-botones-calibracion.md`; el inventario del bloque 0 con las cinco
hipótesis, en `docs/INVENTARIO_MEDIR3.md`; las sondas, en `scripts/_probe_medir3.mjs` y
`scripts/_probe_medir3rutas.mjs`; la guía manual, en `docs/GUIA_PRUEBA_MEDIR3.md` (**14** pasos).

**La tanda MEDIR-2 (2026-11-13) — los cuatro rojos del visor, la tabla en cinco columnas, los
nombres del Doppler pulmonar, el Área por aurícula, Simpson indexado y la comunidad bloqueada.**
SIETE commits. Sello **`v20261113-1953`**, md5 **`08eb08c0`**, **181.730** líneas.
Continúa **MEDIR-1** y cierra sus **cuatro puntos pendientes** (5, 6, 7 y 8) más el bloque de
rojos y seguridad. **Nada de esta tanda llega al papel**: no escribe un campo del informe, no
toca el EN SUMA, el PDF, el PPT ni el Excel —que queda en **457** columnas con **cero** campos
guardados nuevos, por construcción: **cero `input`, `select` y `textarea` nuevos con `id`**—, y
**las tres rutas al informe quedan idénticas**, verificado sobre el diff: ninguna línea de
`medVtiCargar`, `medVtiDiametro` ni `_simpEscribirFEVI` se movió, y ningún `itv_tsvi`,
`vti_tsvd`, `diam_tsvi`, `tsvd_diametro` ni el campo `fevi` aparece en el diff.
**LOS CUATRO ROJOS DEL VISOR ERAN NUEVOS Y DEL REDISEÑO**, verificado corriéndolos contra
`ff8c585` con el MISMO archivo de casos: los cuatro pasan allá.
⚠️ **Y DOS RESULTARON DEFECTOS REALES DE ACCESIBILIDAD QUE MEDIR-1 INTRODUJO, así que se
arreglaron en la app en vez de aflojar el caso.** (1) **Contraste**: en tema claro el botón no
seleccionado del grupo Deformación iba con `--green` sobre el fondo del modal, **3,44:1**, por
debajo del 4,5 de esta casa — lo causó el rediseño al cambiar ese fondo de `--bg3` a
transparente. Hoy **`_medColorLegible` DERIVA** el color hasta alcanzar 4,5 mezclándolo contra
`--text`, igual que `_medTextoSobre` deriva el texto sobre relleno; medido, el peor caso pasa a
**4,70 de día y 5,30 de noche**. (2) **Área táctil**: los botones del selector medían **28 px y
nada más**; hoy se ven de 28 y se tocan en **44** por un `::after` absoluto —el patrón de PANT-2,
nunca un margen negativo—, con el hueco vertical de la fila subido a **16 px** porque 28 + 16 =
44 exactos: con los 3 px anteriores, dos áreas de 44 se **solapaban 13 px** y el toque habría
caído en la línea de arriba.
**LAS OTRAS CONDICIONES SE INVIRTIERON, con su motivo donde vive cada una**: la jerarquía visual
de la barra lateral vieja (grupo más grande, peso 700, filete, subitems sangrados) y los
separadores de la columna de acciones describían **lo que el punto 2 del pedido vino a cambiar**
—«una sola barra, todos del mismo formato»—, así que hoy el caso exige lo contrario y falla por
los dos lados. **TC-241** se adaptó al sucesor `cine-grp-med` y ganó dos condiciones nuevas.
⚠️ **TC-244 NO ESTABA ROTO: SU DENOMINADOR DEJÓ DE MORDER.** Acotaba `#cine-paneles` a **380 px
fijos** para forzar el cambio de ancho de la imagen; con el rediseño la imagen se lleva **todo**
el ancho del panel, así que en la ventana del arnés (**756×469**) el canvas queda acotado por su
**ALTO** (56vh = **315 px**) y 380 ya no lo toca. Medido a los dos lados: en `ff8c585` el lienzo
mide **570** px y el canvas baja de 315 a **256**; hoy el lienzo mide **694** y el canvas se
queda en 315. El tope pasa a derivarse del **70 % del ancho medido**, que muerde en cualquier
layout — o sea que quedó **más fuerte** que el número fijo.
⚠️ **TC-850 FALLABA SIEMPRE AISLADO, Y LA CAUSA NO ERA EL AZAR DEL CONECTOR FALSO.** El id de
equipo `eq_3f8a1c` es **fijo** en `_conector_falso.mjs`; lo que el caso esperaba era el **apodo**
«GE del consultorio», que no sale de la lista de imágenes sino del caché `_clnkNombreEq`, que
llena `_clnkCargarNombresEq` al leer `/v1/equipos`. O sea que el caso pasaba **sólo si algún caso
anterior del lote ya había abierto el panel**: dependencia de orden, no intermitencia. Hoy pide
la lista, toma el primer equipo **autorizado** y usa SU id y SU nombre con la misma regla que la
app —apodo, si no el AET, si no el id—, con un denominador que declara que el conector trajo
alguno. **Los dos intermitentes declarados, TC-182 y TC-551, pasan 2 de 2 corridos aislados.**
**SEMGREP VUELVE A 126 WARNING / 0 ERROR, la línea base exacta, y M1-d queda CERRADO.** Por
decisión del médico se reescribió la línea que disparaba `ceibo-xss-innerhtml-concat`: las tres
filas del selector se juntan con **`join`** en vez de concatenarse del lado derecho del
`innerHTML`, que es la **forma** que la regla empareja. La seguridad real no cambia ni cambiaba:
las tres salen de `_medSideFila`, que arma su marcado con constantes del archivo y pasa por
`escHtml` cada texto que viene de un dato. **Verificado por mutación: con la concatenación de
vuelta, Semgrep da 127.**
**LA TABLA DE MEDIDAS, EN CINCO COLUMNAS Y CON UN SOLO ARMADOR.** `_medTablaHTML(filas, pfx,
destino)` lo consumen los **dos** cajones —`_d2Render` y `_dopRender`—: con uno por cajón, el día
que una columna cambie de forma los dos pintarían distinto la misma fila. **Una fila es CALCULADA
cuando no tiene campo (`f[3]` en null)**, y ese criterio **no es nuevo**: es el que `_d2Filas` ya
declaraba para sacarles el ✏️. Van sin ningún botón, en cursiva y con la palabra «calculada».
**«Borrar» no es un camino nuevo**: es el mismo que `dopCorregir` / `d2Corregir` recorren con el
cuadro vacío, así que **no toca ni un corte ni una banda**, y **sólo se dibuja si la fila tiene
valor** — por eso no pregunta. **El ✏️ se conserva**: para el Diam TSVD es la única vía de
entrada.
**EL DOPPLER PULMONAR: «VP» MEDÍA LO MISMO QUE «Vmax EP», CONFIRMADO POR LECTURA ANTES DE TOCAR
NADA.** Las dos, velocidad pico de la válvula pulmonar en **m/s**, las dos con la herramienta
`vel`, y a **`pul.vp` no la leía NADIE** —ni un campo del informe, ni el Excel, ni el papel, ni
`_dopDerivados`—. Era la pregunta que **M1-b** dejó abierta. Se funden en **«Vmax pulmonar»**
conservando **`pul.vmaxEp`**, que es la **conectada** (de ella sale el gradiente), y `pul.vp` se
retira entero con su lápida. Su gradiente pasa a **«Grad Máx pulmonar»** por consecuencia: con el
rótulo viejo la tabla citaría una sigla que ya no existe en ninguna de sus filas. **«Vmax IP» se
abre en DOS**, «Vmax proto-diast. IP» (`pul.vmaxIp`, homóloga de **`ip_vmax`**) y «Vmax
telediastólica IP» (`pul.vmaxIpTd`, **nueva**, homóloga de **`ip_vtd`**), con los rótulos de la
app **palabra por palabra** —el caso los compara contra las etiquetas del formulario, no contra
un texto escrito en la prueba—.
⚠️ **NO SE INVENTÓ NINGUNA BANDA, Y ESTÁ MEDIDO**: ni `pul.vmaxEp` ni `ip_vmax` ni `ip_vtd` tienen
rango en `DCM_RANGO` ni en `CHM_RANGO`, así que el homólogo no tiene nada que prestar. Las dos que
sí la tienen —`pul.vtiPul` y `pul.diamTsvd`— la conservan, y el caso lo mide como control
positivo. **Quedan DOS preguntas para el médico en M2-c**, y la primera es si prestarle a «Vmax
pulmonar» la banda de `vp_vmax`, `[0,2 – 8]` m/s.
⚠️ **Y ESA MISMA MAGNITUD TIENE CUATRO NOMBRES FUERA DEL VISOR**, informado y no tocado:
`vp_vmax` («Vmax pulmonar (m/s) — Estenosis», el dueño), su espejo `ep_vmax` («Velocidad máxima
pulmonar»), «V. máx VP» en el PDF y «PV Vmax P» en la cabecera del importador de Excel.
**EL ÁREA, POR AURÍCULA.** Con la herramienta Área, la tercera fila del selector ofrece **AI** y
**AD** (`_MED_EST_AREA`), cada contorno se guarda con SU estructura —`_medAreas` pasa de
`{pts, cm2}` a `{pts, cm2, est}`—, se dibuja rotulado «Área de AI: … cm²» y el **panel guía**
publica una línea por aurícula. **NO ESCRIBE UN SOLO CAMPO, y se mide**: el caso censa **todos**
los `input`, `select` y `textarea` con `id` del documento fuera del visor, antes y después de
trazar, y exige que la cadena sea **idéntica**. Por eso el resultado va al panel guía y **no al
cajón 2D**, que es el que sí escribe campos. **Se publica la ÚLTIMA de cada estructura** —volver
a trazar es cómo el médico corrige un contorno— y los contornos **sin** estructura se **cuentan
aparte** para que no desaparezcan sin decirlo. **La estructura se suelta en `medApagar` y no en
`cineCerrar`**, donde lo medido se conserva a propósito; el caso mide las dos mitades.
**SIMPSON, EN mL Y mL/m².** La tabla pasa a siete columnas numéricas; la superficie sale de
**`getBSA()`**, el dueño único, y la tabla **dice de dónde sale** con su valor. **El cálculo no se
tocó** —lo indexado es una división de lo que `_simpFilasTabla` ya devolvía, y el caso compara los
cuatro valores en mL con y sin superficie— y **tampoco cuándo se integra al informe**. **Sin peso
o sin talla las tres columnas indexadas no se dibujan** y la tabla lo dice; **la FEVI no se
indexa**, que es un porcentaje. **«Volumen» sigue visible y apagado** con su leyenda.
**LA COMUNIDAD DE DESARROLLO DE IA, BLOQUEADA EN SUS SEIS PARTES.** **UN solo estado**
(`ANAHI_ON`, hoy `false`, leído sólo por `anahiActiva()`) y **UN solo nombre** (`ANAHI_NOMBRE`),
que las **cuatro** superficies **LEEN** en vez de tipear. La casilla con candado por fila, el
botón «Para Anahí» **pegado** a Exportar en la columna de Imágenes guardadas —el caso mide que la
distancia entre los dos sea exactamente 1— y dentro del menú de Exportar de Estudios guardados, y
el bloque de Configuración **sin un botón ni un campo**.
⚠️ **NINGUNO LLEVA `disabled`, Y ES MEDIDO**: un control deshabilitado **no emite click**, así que
el médico tocaría el único control que tiene que **explicarle** por qué está bloqueado y no
pasaría nada. Llevan `aria-disabled` y el candado, y el oyente de la casilla cuelga de la
**celda**. **Un solo oyente delegado** para todo el documento: las tablas y la columna se
repintan enteras.
**El cartel es PROPIO de la app**, con `role="dialog"`, `aria-modal`, el foco en «Entendido» y
Escape; **su texto es el exacto del médico** y el caso lo compara **carácter por carácter**. Todo
entra por `textContent` —el cuerpo no tiene un solo elemento hijo— y el overlay **se destruye al
cerrar**, así que no deja un id que los barridos de «Nuevo estudio» puedan alcanzar. Sale **la
primera vez de cada sesión de la página** —el «ya lo vi» vive **en memoria y no en disco**, que es
el pedido— y después va el aviso corto. **«Entendido» SÓLO cierra.**
**NADA SE ENVÍA Y NADA SE GUARDA**, medido instrumentando **`fetch` y `XMLHttpRequest.open`
ANTES de tocar nada**: **cero** llamadas en todo el camino, y las claves de `localStorage`
idénticas antes y después, con su denominador.
**Cobertura: TC-882 a TC-886**, los cinco cayendo **0/5 contra `671d52b`** —el cierre de MEDIR-1,
que es la línea base de ESTA tanda— **y ninguno por excepción**. De los **trece** (los cinco
nuevos y los ocho adaptados), **NUEVE caen contra `671d52b` por 78 condiciones y CERO
excepciones**, y los **CUATRO que pasan se declaran con su motivo**: **TC-236** y **TC-241** tienen
sus condiciones invertidas al **rediseño de MEDIR-1**, que ya está en esa base, así que discriminan
contra **`ff8c585`**, donde caen; **TC-244** cambió su **denominador** y **TC-850** la **fuente**
del dato, y las dos cosas valen igual a los dos lados. Ninguno quedó más débil.
⚠️ **Y TC-257 CAÍA POR EXCEPCIÓN contra esa base**: leía la **tercera** celda de la tabla, que en
la de dos columnas no existe, así que el `TypeError` cortaba antes de medir nada. Cerrado con
guarda —la lección de TC-827— y hoy cae por condiciones. **OCHO casos adaptados**:
**TC-208**, **TC-236**, **TC-241**, **TC-244** y **TC-850** del bloque A, más **TC-250**,
**TC-257** y **TC-262**, que la batería destapó y el censo no: afirmaban la tabla de **dos**
columnas y los nombres viejos de la pulmonar. Los ocho caen **0/8** contra `671d52b` con el mismo
archivo de casos. **Ninguno borrado y ninguno aflojado**; los de jerarquía y de inventario quedan
**invertidos**, o sea que fallan por los dos lados.
**13 mutaciones dirigidas sobre el propio trabajo, 12 muertas y 1 declarada**, en un worktree y
**nunca** sobre el vivo, con el md5 del vivo idéntico antes y después. ⚠️ **La que sobrevivió lo
hizo por la ESCENA y no por el código**: bajar el `row-gap` de 16 a 3 px no pone rojo a TC-208,
porque con Deformación abierta **ninguna fila envuelve** —tres botones chicos entran en los 310 px
de la columna— y el `row-gap` sólo actúa al envolver. Queda declarada en **M2-a**.
⚠️ **TRES COSAS QUE HICE MAL Y QUE COSTARON CORRIDAS.** (1) **Edité `test_clinico.mjs` mientras
la batería corría** y la tiré en el lote 6: informó «275 de 894» con un `SyntaxError`. Es la
trampa que este archivo documenta para el A/B, pagada por otra puerta. (2) El **acento grave**
dentro de mis propios comentarios, por **vigesimotercera** tanda seguida: **cinco** veces, en
cuatro casos distintos, y sólo lo caza `node --check`. (3) **Medí el diff contra `ff8c585`**, que
es la línea base de **MEDIR-1** y no de ésta: daba 978 y 200 y mezclaba las dos tandas.
**AL RETOMAR, LA VERIFICACIÓN DESTAPÓ TRES COSAS Y LAS TRES ESTÁN EN M2-g.**
⚠️ **(1) EL `row-gap` DE 16 px NO APLICABA, Y ERA UN DEFECTO REAL —no sólo una mutación que
sobrevivía por la escena—.** El marcado emitía `gap:3px` **en línea** y ese atajo fija los **dos**
ejes, así que le ganaba al `row-gap` de la hoja sin importar la especificidad: el hueco efectivo
seguía en **3 px** y con la fila **envuelta** había **TRES pares de áreas táctiles solapadas**, o
sea el toque cayendo en la línea de arriba. Es la misma trampa que la hoja del modo mínimo ya
documenta para `display`. Arreglado separando los ejes —`column-gap:3px` en línea, el vertical en
la hoja, **sin un solo `!important`**—, y medido en los ocho cruces: `row-gap` **16px** y **cero**
solapes, con su denominador (las líneas pasan de **3 a 5**, o sea que envolvió). **Y ASÍ LA
MUTACIÓN MUERE POR SUS DOS PUERTAS**: con el `row-gap` de la hoja en 3 px, y con el atajo `gap`
devuelto a la línea, la sonda vuelve a contar **tres** pares en los ocho cruces. La declaración de
M2-a queda corregida: esa mutación era **equivalente**, no sobreviviente por escena.
**15 mutaciones dirigidas, las 15 muertas**, en un worktree y **nunca** sobre el vivo, con el md5
del vivo idéntico antes y después (`3b0e2373`).
⚠️ **(2) «TC-882 Y TC-883 PASAN AISLADOS» ERA UNA MEDICIÓN VIEJA**, de antes de los bloques C y F,
y no se revalidó: corridos hoy fallan igual, y con ellos **TC-886**. Los tres eran defectos
**míos** y no de la app —el diagnóstico lo prueba: la tabla pinta sus cinco rótulos correctos—.
Dos causas: **`d2Modo` y `dopModo` ALTERNAN**, así que llamarlos a secas hereda el modo del caso
anterior y lo **apagan** (la trampa que PANT-22 pagó con el `avInc` del arnés), y **TC-882 buscaba
«Grad Máx EP»**, que el **bloque C de esta misma tanda** renombró a «Grad Máx pulmonar». Los tres
pasan a **asegurar** el modo y a **derivar** el rótulo del registro. **El lote 16 completo da
55/55.** Una medición anterior al cambio no vale como medición del cambio.
**(3) LAS TRES RUTAS AL INFORME, EJERCITADAS DE VERDAD** y no sólo verificadas sobre el diff: la
sonda siembra la entrada de cada una por donde la app la toma y mira el **campo**, con su
denominador —los cuatro arrancan vacíos—: `diam_tsvi` **21.5**, `itv_tsvi` **22.4**, `vti_tsvd`
**18.6** y `fevi` **58**, en los **ocho** cruces.
**CHROME Y WEBKIT COINCIDEN EN LOS OCHO CRUCES** (dos motores × 1440×900 y 1280×800 × dos temas
**reales**, puestos por `ett_theme` + `loadTheme()` y **devueltos** por la sonda), con **UNA sola
firma de valores**: el encabezado `Medida|Valor|Unid.|Medir y Borrar|Anahí` en los dos cajones,
**ocho** filas con **una** calculada en cursiva y sin botones, las casillas bloqueadas, **una**
«Vmax pulmonar» y **cero** «VP», las dos de la IP, **once** botones de selector de **28 px** con
área táctil de **44**, `row-gap` **16px**, **cero** solapes —y cero tras restituir el ancho—, las
dos estructuras del Área, «Volumen» apagado con su leyenda, el cartel con su título y su
«Entendido» y el foco en `anahi-ok`, el bloque de Configuración sin botones ni campos, **cero**
desplazamiento horizontal, **cero** textos recortados y **CERO errores de consola y de página en
los dos motores**. El peor contraste es **5,30 de noche y 4,70 de día** en los ocho.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.
⚠️ **Y LA PRIMERA CORRIDA DE ESA SONDA MIDIÓ SOBRE UN DENOMINADOR VACÍO EN SU ÚLTIMO BLOQUE, POR
LA MISMA TRAMPA DEL TOGGLE**: `d2Modo` apagaba el modo que el bloque anterior había dejado puesto,
así que la celda no existía y el cartel daba **false** sobre un cartel que sí funciona.
**Línea base al cierre: suite 889/894**, en **DIECISIETE** lotes cubriendo los **894 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en
UNA sola pasada sobre el árbol sellado, con los **894 ejecutados**, el md5 de `index.html`
**idéntico** antes y después (`3b0e2373`) y el pendrive `DISK_IMG` verificado **diecinueve** veces.
Los rojos son **TC-376, TC-390 y TC-406**, los tres de siempre, más **TC-182 y TC-551**, los dos
intermitentes declarados —**los dos pasan 2 de 2 corridos aislados**—. **Ningún rojo nuevo**, y
**los cinco casos nuevos y los ocho adaptados en verde**. **Semgrep 126 WARNING / 0 ERROR**, la línea base exacta. **Sin
huérfanos nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base.
**CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta,
medida con la máquina sola.
Lo declarado, en **M2-a** a **M2-g** —con **M1-a** y **M1-d** CERRADOS—; el mapa, en
`docs/mapa/medir2-tabla-anahi.md`; la sonda de dos motores, en `scripts/_probe_medir2.mjs`; la
guía manual, en `docs/GUIA_PRUEBA_MEDIR2.md` (**12** pasos).

**La tanda ECO-CONECTOR-5 (2026-11-13) — ver lo que espera, diálogos propios, vista previa y
elegir imágenes en la galería.** OCHO commits. Sello **`v20261112-2150`**, md5 **`f381026b`**,
**180.952** líneas.
El médico probó ECO-CONECTOR-4 con CeiboLink **real** y aparecieron **seis huecos de uso**, los seis
confirmados leyendo el código antes de tocar nada. **Nada de esto llega al papel**: no escribe un
campo del informe, no toca el EN SUMA, el PDF, el PPT ni el Excel, que queda en **457** columnas con
**cero** campos guardados nuevos — medido en el navegador en los DOS árboles, con su detector de que
son dos: **1132** controles con id, **1004** que entran al censo del estudio, **457** columnas y
**381** claves del mapa del Laboratorio, **los cuatro idénticos a los dos lados**.
**«VER LO QUE ESPERA»: HASTA HOY LA ÚNICA FORMA ERA RECARGAR LA PÁGINA**, o sea perder el estudio en
pantalla: el médico tenía que elegir entre sus imágenes y su trabajo. `_clnkAvisadas` vive en memoria
y el sondeo no vuelve a ofrecer lo ya avisado. `clnkRevisarImagenes(forzar)` cambia **dos cosas y
nada más**: ignora esa lista y no entra por la rama de ACTUALIZAR el cartel abierto. **Lo que NO
cambia**: la guarda de no superponerse a otra pregunta sigue valiendo, y la cuarentena sigue afuera
porque la lista del contrato §3.8 no la expone.
⚠️ **Y SI NO HAY NADA, LO DICE, DISTINGUIENDO TRES MOTIVOS** —el conector no responde, hay otra
pregunta en pantalla, no hay nada esperando—: con un solo mensaje, un aviso postergado se lee como
que las imágenes se perdieron. Con un **equipo por decidir** manda a decidir, que es la decisión que
desbloquea esas imágenes.
**EL PANEL SE ACTUALIZA SOLO.** `clnkRefrescar`, agrupado en **400 ms** —una tanda de tres imágenes
confirma de a una, así que sin agrupar serían tres lecturas por el mismo gesto— y **sin pedir nada si
la tarjeta no está a la vista**, medido por la **caja** del nodo y no por un `style.display`: la
tarjeta se puede esconder por su pestaña, por el Modo Básico o por el interruptor, y mirar un solo
estilo deja los otros dos afuera.
⚠️ **MEDIDO: `clnkAccionEquipo` YA LLAMABA A `clnkLeerEstado()`**, así que permitir, bloquear y
olvidar un equipo ya se actualizaban antes de esta tanda. Los enganches nuevos son **seis**, no
nueve: los tres sumideros, confirmar, descartar y asignar desde «Sin estudio».
**LA FECHA DEL AVISO.** `_clnkCuando` devuelve la frase **entera** —«a las 23:43», «ayer a las
23:43», «el 07/11 a las 09:12»— y no sólo la hora, porque con «ayer, 23:43» el texto diría «a las
ayer». ⚠️ **LA COMPARACIÓN ES POR DÍA DE CALENDARIO LOCAL Y NO RESTANDO 24 HORAS**: un día después de
un cambio de hora, restar 86.400.000 ms cae en el mismo día o en el anteayer, así que «ayer» se diría
mal dos veces por año — y una prueba que reste lo mismo que el código no lo ve nunca.
**EL MODAL GANA UN CUERPO, UN QUINTO BOTÓN Y UNA PREGUNTA QUE SE ESPERA.** ⚠️ **ECO-CONECTOR-4 DEJÓ
ESCRITO POR QUÉ LA PREGUNTA ERA UN `confirm` NATIVO, Y ESA RAZÓN SE RESOLVIÓ EN VEZ DE IGNORARSE**:
decía «al volver no habría a qué estado regresar», y ahora sí hay — `clnkAvisoPreguntar` guarda el
título, el texto, el **cuerpo como un fragmento de DOM** —así vuelve con sus oyentes— y los cinco
botones con sus manejadores, pregunta, y repone todo. Si el modal no estaba abierto, se cierra al
contestar. Cerrar con la ✕ resuelve con la cadena vacía y quien llama toma el **lado seguro**.
⚠️ **EL QUINTO BOTÓN SE INTERCALA EN EL ARREGLO Y NO SE PASA UN BOTÓN VACÍO EN SU LUGAR, Y ESO LO
DESTAPÓ UN CASO**: `clnkAvisoAbrir` reparte por POSICIÓN, así que con un cuarto vacío el «Cancelar»
del pendrive caía en el quinto y el cuarto quedaba como un hueco escondido.
**LOS DOS PESOS, CON EL SEGUNDO DECLARADO COMO ESTIMACIÓN.** El factor es **4** y sale de **DOS**
mediciones: el multicuadro sintético de 512×512 por 60 cuadros monocromo da **15,0 → 3,66 MB
(÷4,1)** y el del médico —1016×708 en color por 171 cuadros— da **351,9 → 54,3 MB (÷6,48)**, medido
otra vez en esta tanda sobre este árbol y con el archivo al tamaño de verdad: dio **exactamente lo
mismo** que ECO-CONECTOR-4. Se toma el divisor más chico, que da la estimación más grande: pasarse
por exceso hace que el médico espere más de lo que ocupa; por defecto le promete un espacio que no
alcanza. **Lo que cuesta, declarado: ese archivo se estima en 88,0 MB y ocupa 54,3 — un 62 % de
más.**
**EL UMBRAL ES ADAPTATIVO, Y LO MEDIDO CORRIGE LA PROPUESTA DE LA ORDEN.** `navigator.deviceMemory`
**existe** en el Chrome de la batería y devuelve **32**; **pero el techo que decide si la pestaña se
cae no es ése**: es el del **montón de JavaScript**, **4192 MB** en esta máquina de 32 GB. Una
pestaña no se muere cuando se acaba la RAM, se muere cuando el montón pasa su techo — y reservar «una
fracción de la RAM» sin mirar el montón daría **8 GB de presupuesto sobre un techo de 4**. Y
`performance.memory` es **sólo de Chrome**, así que hay respaldo: 256 MB de montón por GiB.
La cuenta: `presupuesto = min(techo×0,5, RAM×0,25)`, `tope duro = presupuesto÷1,8`, `pregunta =
duro÷4`, con piso en los dos. **La tabla medida**: la máquina real da **291 / 1164 MB**; con la
memoria sustituida, 32 GiB da 569/2276, 8 GiB 142/569, 4 GiB 71/284, 2 GiB 36/142, 1 GiB 24/71 —ahí
mandan los dos pisos— y sin dato lo mismo que 4 GiB. **Los dos valores de ECO-CONECTOR-4 —192 y 768
MB— caen dentro del rango**: no es un salto, es la misma política con el número sacado del equipo.
⚠️ **DEL FACTOR DEL PICO HAY DOS MEDICIONES Y LAS DOS SON CORRECTAS**: ECO-CONECTOR-4 midió **622,5
MB** de pico para 351,9 de píxeles (factor **1,77**) y esta tanda, sobre el mismo archivo y el mismo
camino, midió **403 a 459 MB sobre la base** en tres corridas (factor **1,15 a 1,30**), con el montón
pasando de 27,2 a 451,3 MB y la conversión tardando **1,4 s**. Miden cosas distintas: una incluye los
crudos todavía vivos y la otra el delta después de soltarlos. **Se usa el más alto** porque el factor
entra en un DENOMINADOR: el más grande da el tope más chico, y equivocarse por prudencia cuesta una
pregunta de más mientras equivocarse por optimismo cuesta la pestaña. Declarado en **EC5-b**.
⚠️ **LAS CUATRO FUNCIONES DE TOPE NO SE LLAMAN EN CÍRCULO**: las dos «…Crudo» calculan su número sin
mirar al otro, y las dos públicas los ordenan. Escrito de la forma natural —cada una llamando a la
otra— la pila se va al infinito y el bloque de JS entero deja de servir.
**UN SOLO MENSAJE AL FINAL.** Eran **dos** cuadros nativos y medido sobre el archivo podían ser
**tres**. `_dstAviso` junta los textos **dentro** de una tanda y `dstResumen` los emite una vez, con
un solo botón; **fuera** de una tanda llama al `alert` de siempre, así que importar desde la pestaña
Imágenes **no cambia**. Arriba del tope duro el aviso va al resumen y no a un cartel propio: no hay
nada que decidir.
**LA VISTA PREVIA. ⚠️ MIRAR NO ES DECIDIR, y es la invariante de todo el bloque**: no persiste, no
confirma, no borra y no agrega nada al estudio. **No hay una sola llamada** a `confirmar`, a
`CeiboImg`, a `CeiboCine`, a `clnkbGuardar` ni a `imgSlots`. Medido de **SEIS formas** y con control
**positivo**. De a una y en serie; la marca foto/video, el peso y la hora salen de la lista **sin
bajar un byte**; **la miniatura cuesta 1.035 bytes** —medido: seis son 6.210 y **treinta son
31.050**, con el montón volviendo a +0,1 MB de la base al cerrar—.
⚠️ **HAY DOS PUERTAS Y LAS DOS SE DECLARAN**: la lista del contrato da el tamaño del **archivo**, no
los píxeles sin comprimir —ese número vive en la cabecera—, así que hay una puerta antes de bajar y
otra después de leerla. Las dos terminan en la marca, el peso y «Mirar igual».
⚠️ **UN SOLO CUADRO PARA LA MINIATURA**: `_dcmCrudoUnCuadro` copia el descriptor declarando UN cuadro
y apuntando a los píxeles del primero —`subarray` no copia bytes— y le pasa eso al **mismo**
convertidor. **Y PUBLICA CUÁNTOS CONVIRTIÓ, porque si no «uno solo» no se puede medir**: la miniatura
se ve igual con uno o con los 171 y la única diferencia es el pico, que con un fixture de unos MB
queda dentro del ruido. Lo destapó el barrido.
⚠️ **NO HAY VISTA PREVIA PARA UN EQUIPO EN CUARENTENA**, y no por un filtro: la lista del contrato
§3.8 **no expone** esas imágenes. Seguridad por construcción, y una limitación declarada en
**EC5-e**.
**LA GALERÍA: ELEGIR, ELIMINAR Y ADJUNTAR. ⚠️ `CeiboImg.quitar` NO EXISTÍA**: medido en la Tarea 0,
los **catorce** métodos de ese almacén y ninguno quita un slot. Respeta el orden de `indice()`
—slots y después esquemas—, borra el registro si no queda nada, **no toca el estudio** y **no puede
alcanzar las copias en otros estudios**, que es cierto por construcción.
⚠️ **SI EL ESTUDIO ESTÁ ABIERTO, LA IMAGEN TAMBIÉN SALE DEL FORMULARIO, Y SIN ESTO VOLVÍA**:
`CeiboImg.guardar` reemplaza el juego con lo que haya en `imgSlots`, así que borrar del disco y
guardar después **reescribía la imagen** — el borrado se deshacía solo y en silencio. Se saca **por
su CONTENIDO y no por su índice**: `imgSlots` tiene huecos y no lleva los esquemas.
⚠️ **EL MARCADO SE REUSA Y NO SE DUPLICA**, que es lo que la Tarea 0 fue a medir: la galería **ya**
tenía un modo elegir —el del PPT— con su `.ig-img-th.sel`, su `.ig-img-ord` y su enrutado del toque.
Los dos modos son **excluyentes**: el toque sobre una miniatura tiene UN solo significado. Y **acá sí
entran los cineloops**, al contrario que en el mazo.
**ADJUNTAR COPIA Y NO MUEVE**, siempre. Las fijas por la **puerta única** `mediosImportar`; los
cineloops por la **cola**, con `_cinePuedeGuardar`, que es el MISMO predicado del importador de
DICOM. **Los esquemas no se copian y se CUENTAN para poder decirlo**: un esquema lo dibuja la app con
los datos de SU estudio. Las tres funciones reciben la lista **por parámetro**, que es lo que permite
que «Adjuntar a…» del visor las reuse con una lista de UNA entrada.
**EXPORTAR REUSA EL SOBRE DEL BACKUP**, así que el archivo se vuelve a importar con el importador que
ya existe; el nivel se elige solo, el tamaño se muestra **antes** y el aviso dice que trae imágenes
de pacientes y que el nombre puede estar **dibujado sobre** la imagen. ⚠️ **EL TOPE SON 460 MB Y NO
512, medido**: `BK_TOPE_BYTES` vale 482.344.960. ⚠️ **Y VA LA FICHA COMPLETA DEL ESTUDIO DE ORIGEN**,
que es más de lo que el médico eligió: el mapa `medios` está indexado por uuid y el importador adjunta
cada bloque al estudio que importa. Estructural del formato, el aviso lo dice, declarado en
**EC5-f**. **«Importar» llama a `mediosPick(true)`** —la MISMA función del menú de Guardados, cero
código nuevo— y **«Desde imágenes guardadas»** lleva a la galería en modo elegir y copia con el mismo
botón de la decisión 7b.
**LA MEMORIA, MEDIDA.** Treinta miniaturas retienen **31.050 bytes** y el montón vuelve a **+0,1 MB**
de la base. Copiar un cineloop de **20,5 MB** de un estudio a otro pica **+1,0 MB** y vuelve a
**−0,4**. ⚠️ **EXPORTAR UNA SELECCIÓN CON ESE CINELOOP DEJA 20,8 MB RETENIDOS** después de forzar el
recolector **y** de esperar los 4,6 s de la revocación de la URL del objeto: **no se pudo atribuir a
un dueño** y **no se declara como fuga** — se declara el número, con la hipótesis y qué falta medir,
en **EC5-c**.
⚠️ **Y EL CINELOOP DE ESA PRUEBA HUBO QUE REHACERLO**: la primera versión usaba cuadros de un color
plano y 120 cuadros daban **0,1 MB**, o sea que «un cineloop grande» no era grande y la medición no
decía nada. Con ruido píxel a píxel el JPEG no comprime y da los 20,5 MB que pesa un cineloop de
verdad.
**Cobertura: TC-872 a TC-881**, los diez cayendo **0/10** contra `5a9f0ca` **por su denominador
declarado y NINGUNO por excepción**, verificado en un worktree con el mismo archivo de casos y sólo el
`index.html` distinto, leyendo el motivo de cada rojo uno por uno. **NUEVE casos adaptados** —TC-847, TC-852,
TC-859, TC-861, TC-862, TC-863, TC-864, TC-865 y TC-866—, cada uno con su decisión escrita donde vive
la condición, **ninguno borrado y ninguno aflojado**; **ocho de los nueve caen contra la línea base**
por sus condiciones nuevas y ninguno por excepción. ⚠️ **TC-863 pasa en los dos árboles y se
declara**: su adaptación **amplió** la lectura —el modal O los toasts— en vez de reemplazarla, así
que no quedó más débil; simplemente no es lo que discrimina. **TC-865 quedó MÁS FUERTE**: mide los
ROTULOS de los botones en vez de las mayúsculas que explicaban cuál botón nativo era cuál.
⚠️ **EL CONTESTADOR DE LA PREGUNTA VIVE EN EL PRELUDIO, Y POR QUÉ AHÍ**: el cuerpo de un caso es una
CADENA que se evalúa **en el navegador**, así que una función de nivel de módulo de `test_clinico.mjs`
no existe ahí — la primera versión declaró los cinco ayudantes arriba y los diez casos habrían caído
con «_ec5Modal is not defined», un rojo que no apunta a su propia causa.
⚠️ **Y UN CASO QUE DISPARE LA PREGUNTA Y NO LA CONTESTE CUELGA LA BATERÍA ENTERA**: la promesa queda
esperando un clic que nadie da. Lo pagó **TC-862**, que colgó su lote al primer intento. El
contestador cubre **además** el `confirm` nativo, para que un caso adaptado no cuelgue contra la línea
base — eso también lo pagó una corrida.
**56/56 MUTACIONES DIRIGIDAS MUERTAS** en **3,9 min**, en un worktree y **nunca** sobre el vivo, con
el md5 del vivo **idéntico** antes y después (`f381026b`), **cero sobrevivientes y cero que no
aplicaran**, y las 56 anclas verificadas **ANTES** de correr. Las **ocho** que la orden pide son la 01
a la 08, en su orden.
⚠️ **EL PRIMER BARRIDO DEJÓ OCHO SOBREVIVIENTES Y SE REPARTIERON EN TRES CLASES.** **SIETE huecos
reales de cobertura**, cerrados con condiciones nuevas y **sin aflojar una sola mutación**: que el
detalle del **resumen** entre por `textContent` —ahí van nombres de archivo del ecógrafo y nombres de
estudio que escribió una persona—; que **cerrar la pregunta con la ✕** no abra el archivo, porque los
casos siempre apretaban un botón y nunca cerraban; **cuál de los dos topes gana** con los ganchos al
revés —se cumple de dos formas y la condición no distinguía cuál—; que el tope se calcule sobre el
**pico** y no sobre los píxeles, que la tabla no podía ver porque todos los valores escalan juntos;
que la miniatura convierta **un** cuadro, que necesitó que la función publique cuántos; que los dos
modos de la galería sean **excluyentes**; y que **cancelar** la exportación no genere archivo.
**UNA que mi propia escena neutralizaba**, y es la cuarta vez que esta casa lo paga: TC-876 (F)
llamaba a `_dcmCrudoNuevoLote()` antes de probar que el **sumidero** abre la tanda solo. **Y UNA mal
dirigida**: la del resumen apuntaba a dos casos que no abren el resumen con un payload.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base. **CELULAR: 59
hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta, medida con la
máquina sola.
⚠️ **CUATRO TRAMPAS DE ESCRITURA, LAS CUATRO DE ESTA CASA.** (1) El **acento grave** dentro de mis
propios comentarios, por **vigesimosegunda** tanda seguida: **siete** veces, en casos, en una sonda y
en los parches. Lo caza `node --check` y nada más. (2) Diagnósticos que leían un `const` declarado
**dentro del `try`**, fuera de alcance en el `return`: dos `ReferenceError` que tiraban el caso entero
en vez de una condición. (3) Las **cifras del diff contadas de memoria**: este archivo decía «1.896 y
116» con «1.586 no comentario» y «cuatro `innerHTML`», y las cuatro eran falsas — es el error que
PANT-18 y ECO-CONECTOR-2 ya pagaron. (4) Una **medición sobre un denominador vacío**: la primera
corrida de la sonda de línea base midió sobre «hay que vincular» porque `vinculado:true` del conector
falso **no alcanza** — el token es de EcoSmart y hay que pasar por el flujo real.
⚠️ **Y DOS COSAS QUE LA ORDEN SUPONÍA Y NO SE REPRODUJERON.** La **línea base no era 873/879 con seis
rojos**: es **876/879** con **tres** —TC-376, TC-390 y TC-406—, y los tres intermitentes que la orden
nombra (TC-182, TC-551, TC-850) salieron **verdes**. Y el **tope del backup son 460 MB y no 512**.
**Línea base medida al abrir: suite 876/879**, los 879 ejecutados en dieciséis lotes, md5 idéntico
antes y después (`6f25d43d`) y el pendrive `DISK_IMG` verificado **dieciocho** veces, con los **tres**
rojos de siempre: TC-376, TC-390 y TC-406.
**Línea base al cierre: suite 884/889**, en **DIECISIETE** lotes cubriendo los **889 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en UNA
sola pasada sobre el árbol sellado, con los **889 ejecutados**, el md5 de `index.html` **idéntico**
antes y después (`f381026b`) y el pendrive `DISK_IMG` verificado **diecinueve** veces: al abrir, en
cada uno de los diecisiete lotes y al cerrar. Los rojos son **TC-376, TC-390 y TC-406**, los tres de
siempre, más **TC-551 y TC-764**, los dos intermitentes que la orden declara — **los dos pasan 2 de
2 corridos aislados**, así que son sensibilidad de lote y no de esta tanda. **Ningún rojo nuevo**, y
**los diez casos nuevos y los nueve adaptados en verde**.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE EL ARCHIVO DE CASOS CAMBIÓ DESPUÉS**:
dio **885/889** con **TC-847** rojo —el noveno adaptado, que fallaba también **aislado** y que su
propio comentario de ECO-CONECTOR-3 anunciaba: «se pone roja si alguien agrega una quinta [salida]
sin declararla»—. Esta casa no informa un número de una pasada hecha con un archivo de casos
anterior.
⚠️ **Y A TC-847 LO DESTAPÓ LA BATERÍA COMPLETA Y NO MI CENSO**: busqué los casos que miran los
botones del modal por `clnkav-b4`, y ése los recorre con una lista propia. Es el modo de falla que
este archivo ya documenta una decena de veces.
Lo declarado, en **EC5-a** a **EC5-l** —doce, sin ids repetidos—; el mapa, en
`docs/mapa/ec5-previa-galeria.md`; las fichas, en `docs/mapa/tests-fichas-872.md`; la guía manual, en
`docs/GUIA_PRUEBA_EC5.md` (**14** pasos).

**La tanda ECO-CONECTOR-4 (2026-11-12) — confirmar solo lo que entró, los archivos pesados con
decisión del médico, ver antes de asignar y los cineloops a la vista.** CINCO commits. Sello
**`v20261112-1639`**, md5 **`6f25d43d`**, **179.130** líneas.
El médico probó ECO-CONECTOR-3 con CeiboLink **real** y aparecieron cuatro cosas. La primera era
grave y las otras tres eran de uso. **Nada de esto llega al papel**: no escribe un campo del
informe, no toca el EN SUMA, el PDF, el PPT ni el Excel, que queda en **457** columnas con **cero**
campos guardados nuevos.
**EL DEFECTO SE REPRODUJO Y SE CERRÓ, Y LA HIPÓTESIS DE LA ORDEN ERA CORRECTA PARA UN SUMIDERO DE
LOS TRES.** El médico adjuntó dos imágenes y un DICOM sin comprimir de **351,9 MB**; EcoSmart
rechazó el grande con un cartel; al guardar, CeiboLink pasó a decir «sin imágenes esperando». El
archivo **rechazado se confirmó y se borró allá**. `dstAGuardado` y `dstABandeja` **ya confirmaban
bien** —acumulan en `confirmar[]` recién cuando la escritura devuelve ok—; el roto era
`dstAlActual`, el único que delega en `mediosImportar`, **que no devolvía nada**, y un rechazo
vuelve sin lanzar. Eso cambió dónde había que mirar: el riesgo no es «los tres están mal», es «hay
un camino que delega en una función sin veredicto».
**SE ARREGLÓ EN EL ORIGEN.** `mediosImportar` y `dcmImgImportar` devuelven `{n, ok, no, res[]}` con
`res[i]` paralelo a `files[i]`: ENTRÓ o NO ENTRÓ, con el motivo. **Arranca en NO ENTRÓ** a
propósito —una copia de más en el conector se borra sola a las 24 h, una imagen borrada sin copia
no vuelve—.
⚠️ **UN SEGUNDO HUECO QUE LA ORDEN NO NOMBRABA: LA RESERVA DEL SLOT NO ES LA IMAGEN PUESTA.**
`imgCompressLoad` es asíncrona y puede no llegar a poner el slot por dos caminos —`_imgGen` cambió
o `_imgComprimir` falló—, y hasta esta tanda las dos puertas tomaban la reserva por éxito. Hoy
devuelve una promesa de «el slot quedó puesto» y las dos la **esperan**; los otros siete llamadores
ignoran el valor y siguen igual, verificado uno por uno.
**EL TOPE DEJA DE RECHAZAR Y PASA A PREGUNTAR.** `DCM_CRUDO_MAX` (192 MB) es el umbral de la
pregunta y `DCM_CRUDO_DURO` (768 MB) el del «ni preguntes». `_dcmCrudoPreguntar` vive en **un**
lugar y por eso alcanza a las dos puertas que convierten píxeles crudos. ⚠️ **ES UN `confirm`
NATIVO Y NO EL MODAL DE LA APP, y está medido por qué**: cuando esto corre el modal de CeiboLink
**ya está abierto** mostrando el progreso, así que abrirlo encima lo pisaría y al volver no habría
a qué estado regresar — es lo que esta app ya hace para el tamaño de un video. Lo que cuesta,
declarado: los botones se ven «Aceptar» y «Cancelar», así que el texto dice `Aceptar = ABRIR IGUAL`
y `Cancelar = DEJARLO ESPERANDO`.
**EL FALLO POR MEMORIA NO PUEDE VOLVERSE UN ÉXITO.** El bucle de conversión entero va dentro de un
`try`: quedarse sin memoria **lanza** —`createImageData` y `toDataURL`—, y esa excepción subía hasta
`dcmImgImportar`, que la contaba como fallo del archivo… pero por el camino del estudio abierto el
id ya se anotaba igual. Hoy es un NO ENTRÓ explícito y los cuadros ya comprimidos se **sueltan**.
**«SIN ESTUDIO» MUESTRA MINIATURAS Y LAS ABRE.** El `thumb` son ~4 KB y lo escribe `dstABandeja`
con los píxeles ya en la mano; los cineloops usan su `poster`. ⚠️ **Un `<button>` y no un `div` con
`onclick`**, para que lo alcance la regla táctil global de 44 px. El cineloop va a `_cineAbrir`, el
visor de siempre; para la fija **no hay visor reutilizable** —`igImgVisorAbrir` está atado a
`uuid` + `idx` de un estudio guardado y la bandeja no tiene estudio—, así que se usó el molde de
`_docVer`: es el mismo razonamiento con que ECO-CONECTOR-3 no reusó `igItemHTML`. **Las dos acciones
operan sobre el ENVÍO ENTERO y lo dicen**, que es la invariante que `clnkbAsignar` ya tenía medida.
**Mirar no escribe en ninguna base, no toca `imgSlots`, no encola y no confirma.**
**LOS CINELOOPS SE VEN EN «IMÁGENES GUARDADAS».** `CeiboCine.indice()` va **con cursor** —`listar`,
`uso` y `recolectar` usan `getAll()`, que es el pico de más de cien MB que esta casa documenta— y
**sólo los `tipo:'loop'`**: esa base guarda también el original de cada fija DICOM, que ya está en
la galería. Entran en «Todas» y «Videos»; **no** en «Imágenes» ni en **«⭐ De interés»** —la
estrella se guarda por slot con `CeiboImg.marcar(uuid, idx, …)` y un cineloop no tiene idx, así que
ese filtro devuelve **exactamente** lo que devolvía antes—; **no** entran al mazo del PPT, con el
motivo a la vista. **No suman a `totalImgs` ni a `mostradas`**: `n` identifica a UNA imagen en el
visor y en el PPT, y correrlo cambiaría el número de todas las imágenes guardadas del médico.
**LA MEMORIA, MEDIDA CON EL ARCHIVO DEL MÉDICO AL TAMAÑO DE VERDAD.** Un multicuadro sin comprimir
de **1016×708 en color por 171 cuadros = 351,9 MB** de píxeles, bajado por loopback: **convierte
los 171 cuadros en 1,6 s**, con un **pico de 622,5 MB**, soltando los crudos y dejando 54,3 MB de
JPEG. De ahí sale el tope duro: a 768 MB el pico rondaría 1,2 GB. ⚠️ **EL FIXTURE VA EN COLOR, y no
es un detalle**: la primera versión era monocroma y daba **117,3 MB**, un tercio de lo que el médico
recibió — tres muestras por píxel es la única forma de que 1016×708×171 pese 351,9 MB.
**Y LA PROPIEDAD DE LAS MINIATURAS SE MIDIÓ DE FORMA DETERMINISTA**, porque los deltas de heap en el
rango de diez MB quedan dentro del ruido de `performance.memory` incluso con el recolector forzado:
lo que la lista de la bandeja devuelve pesa **117.961 bytes contra 11.404.380** de los registros
completos —**97 veces más chica**— y el índice de la galería **78.825 contra 15.205.840** en disco
—**193 veces más chico**—, con 6 miniaturas y 4 celdas de cineloop pintadas.
⚠️ **DOS DEFECTOS PROPIOS QUE ENCONTRÓ LA REVISIÓN DEL DIFF Y NO UNA PRUEBA**: `hayDatosSinGuardar`
**no existe** —es `_hayAlgoSinGuardar`—, y el `typeof` lo tapaba, así que el aviso de «tenés cambios
sin guardar» no se disparaba **nunca**; y un `arguments[1]` donde ya había un parámetro con nombre.
⚠️ **Y UN TERCERO, REAL, QUE DESTAPÓ EL BARRIDO DE MUTACIONES**: `_noD` escribía el motivo pero
**no bajaba `ok` a false**, así que el desmarcado de un cineloop que no se pudo guardar —que corre
DESPUÉS de haberlo marcado como entrado— **no desmarcaba**, y se le confirmaba el borrado al
conector igual. Su hermano en `mediosImportar` sí lo hacía: era una inconsistencia entre las dos
puertas que ninguna prueba de las primeras veía. **Es para esto que está el barrido.**
**Cobertura: TC-862 a TC-871**, los diez cayendo **0/10** contra `12d27ce` **por su denominador
declarado y NINGUNO por excepción**, verificado en un worktree con el mismo archivo de casos y sólo
el `index.html` distinto. **UN caso adaptado, TC-861 (G), con su condición INVERTIDA**: afirmaba que
el tope **rechaza**, y eso dejó de ser cierto por orden del médico; hoy exige que el mensaje de
rechazo por tamaño **ya no esté** y que el mismo descriptor imposible **dispare la pregunta**, así
que puede fallar por los dos lados y quedó más fuerte. **Ninguno borrado y ninguno aflojado.**
**40/40 MUTACIONES DIRIGIDAS MUERTAS** en **2,7 min**, en un worktree y **nunca** sobre el vivo, con
el md5 del vivo **idéntico** antes y después (`6f25d43d`), **cero sobrevivientes y cero que no
aplicaran**, y las 40 anclas verificadas **ANTES** de correr. Las **seis** que la orden pide son la
01 a la 06, en su orden.
⚠️ **EL PRIMER BARRIDO DEJÓ CINCO SOBREVIVIENTES Y SE REPARTIERON EN TRES CLASES.** **Un defecto
REAL de la app** —el `_noD` de arriba—. **Tres huecos de cobertura**, cerrados con condiciones
nuevas y sin aflojar una sola mutación: que el aviso cuente las imágenes **puestas** y no las
clasificadas; que el sumidero de la bandeja **guarde** la miniatura —los bloques escribían el
registro a mano con `clnkbGuardar` y no pasaban por `dstABandeja`—; y que los cineloops **no sumen**
al conteo de imágenes del pie. **Y una mal dirigida**: anulaba el rechazo duro de
`_dcmCrudoRechazo`, pero la escena usaba un DICOM comprimido en RLE, que se rechaza mucho antes
—en `_dcmImgLeer`— y nunca llega a esa función; hoy el orden se mide con un descriptor que es **las
dos cosas a la vez**, 12 bits por muestra **y** por encima del tope.
⚠️ **CUATRO TRAMPAS DE ESCRITURA, LAS CUATRO DE ESTA CASA, Y UNA ES NUEVA DE ESTA TANDA.** (1) El
**acento grave** dentro de mis propios comentarios, por **vigesimoprimera** tanda seguida: siete
veces, en casos y en una sonda; el generador los cuenta antes de insertar nada y `node --check` caza
el resto. (2) Una **colisión de nombre**: el parámetro `ctx` de `_dcmCrudoAFrags` chocaba con el
`let ctx` del contexto 2D del canvas ochenta líneas más abajo, y el bloque de JS **entero** dejaba
de parsear — el navegador lo descarta en silencio y la app arranca sin 110.000 líneas; lo cazó
`check_js_inline.py`. (3) La **barra invertida** de una expresión regular no sobrevive al template
literal: `/\d+/` llega como `/d+/` y busca la letra «d», así que TC-863 daba rojo sobre un mensaje
que **sí** decía los MB; se cerró **no usando ninguna expresión regular**. (4) **NUEVA: un JPEG de
22 bytes no es decodificable.** Esta casa lo usa para medir bytes, pero `new Image()` lo rechaza, así
que `_imgComprimir` y `dstThumb` devuelven vacío y el caso mide un hueco; se genera uno de verdad
con un canvas, que es la única forma de tener bytes JPEG válidos sin meter un binario en un
repositorio público.
⚠️ **Y TRES VECES EN ESTA TANDA LA TRAMPA DEL ÁMBITO LÉXICO, LA MISMA QUE `_imgEditado` Y
`_cinePendientes` YA DOCUMENTAN**: `_igImgFiltro`, `_igImgPpt` y `_imgUuidActual` son `let` de nivel
de script, así que `window.<nombre> = …` crea una propiedad **nueva** que no los tapa. Las dos
primeras se cambian **apretando su botón y su casilla**, con el `aria-pressed` como denominador del
gesto; la tercera no se puede escribir, así que se sustituyen las **funciones** que la leen —ésas sí
son propiedades de `window` de verdad, verificado con una sonda antes de confiar en ello—.
⚠️ **Y UNA EXCEPCIÓN PREEXISTENTE QUE SE SORTEÓ SIN TOCARLA**: cinco de los diez casos y la sonda de
memoria reventaban con «reading 'add'» al llamar a `showTab` justo después de escribir en
IndexedDB. Es **P30-d**: esa función lee el `window.event` **global**, que en ese momento es el
`success` de la transacción, cuyo `target` no tiene `classList`. Un turno del bucle de eventos lo
limpia. **No es de esta tanda y no se toca.**
⚠️ **Y UNA COSA QUE HICE MAL Y COSTÓ UNA CORRIDA DE LÍNEA BASE ENTERA**: la lancé sobre el árbol
vivo y **seguí editando `index.html`**. La guarda de md5 del arnés lo dijo, pero la corrida no
valía: se rehízo en un **worktree sobre `12d27ce`**, que es un árbol quieto. Una línea base no se
mide sobre un archivo que se está editando.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base. **Cero `innerHTML`,
`eval(` y `new Function` nuevos**, **cero** claves y contraseñas, **cero** direcciones nuevas y
**cero** llamadas de red nuevas. **UN solo id nuevo** —`clnkb-ver`, que el visor crea al vuelo— y
**cero `input`, `select` y `textarea` nuevos con `id`**, que es lo que deja todo esto fuera del
censo del estudio y del Excel **por construcción**. **CELULAR: 59 hallazgos a 360 px y 67 a 390, con
18 ALTA en cada ancho** — la línea base exacta.
**EL CENSO, MEDIDO EN EL NAVEGADOR EN LOS DOS ÁRBOLES, con su detector de que son dos**: **381**
claves en el mapa del Excel del Laboratorio, **1132** controles con `id` y **959** que entran al
censo del estudio — **los tres idénticos a los dos lados**, con las cinco funciones de la tanda
diciendo SÍ en uno y NO en el otro, que es lo que impide informar un «idéntico» medido dos veces
sobre el mismo árbol (lo que PANT-37 pagó con `_probe_ec2dos.mjs`).
**Línea base medida sobre `12d27ce` en un worktree: suite 863/869**, en **DIECISÉIS** lotes, con los
**869 ejecutados**, el md5 **idéntico** antes y después (`e262aa4d`) y el pendrive `DISK_IMG`
verificado **dieciocho** veces. Los rojos son **TC-376, TC-390 y TC-406**, los tres de siempre, más
**TC-182, TC-551 y TC-850**, los tres intermitentes.
⚠️ **POR TRIGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
las dos formas que esta casa manda: `git show 12d27ce:index.html` da **178.520** líneas,
**12.930.920** bytes y el md5 **`e262aa4d`**, los tres idénticos a lo que el renglón decía, y el
sello del pie coincidía con el que `CLAUDE.md` publicaba.
El diff de ECO-CONECTOR-4 son **683 líneas agregadas y 73 quitadas** en `index.html`, medido con
`git diff --numstat` contra `12d27ce` **sobre el árbol ya sellado**, de las que **627** no son
comentario.
Lo declarado, en **EC4-a** a **EC4-j** —con **EC3-f CERRADO** por esta tanda—; el mapa, en
`docs/mapa/ec4-confirmar-pesados.md`; la guía manual, en `docs/GUIA_PRUEBA_EC4.md` (**12** pasos).

**La tanda ECO-CONECTOR-3 (2026-11-12) — el destino único de las imágenes, el estudio guardado, el
cineloop entero, la bandeja y el DICOM sin comprimir.** SEIS commits. Sello **`v20261112-1355`**,
md5 **`e262aa4d`**, **178.520** líneas.
ECO-CONECTOR-2 dejó el aviso, adjuntar al estudio abierto, la bandeja y la regla de paciente. El
médico lo probó con CeiboLink de verdad y salieron **siete huecos de uso**, todos confirmados
leyendo el código. Esta tanda los cierra y unifica la lógica. **Nada de esto llega al papel**: no
escribe un campo del informe, no toca el EN SUMA, el PDF, el PPT ni el Excel, que queda en **457**
columnas con **cero** campos guardados nuevos.
**UNA PREGUNTA, CUATRO SALIDAS, TRES SUMIDEROS, Y NINGUNO ESCRITO DOS VECES.** Hasta esta tanda
había **dos** entradas de imágenes que decidían el destino solas y de dos maneras distintas: el
aviso de CeiboLink preguntaba entre tres salidas, y «Importar imágenes y videos» de Guardados metía
los archivos en el formulario abierto **sin preguntar y sin guardarlos en ningún lado**. Hoy las dos
usan `dstPreguntar` y las dos terminan en `dstAlActual`, `dstAGuardado` o `dstABandeja`.
`clnkAdjuntarAlEstudio` y `clnkAdjuntarABandeja` **perdieron su cuerpo** y delegan: con dos cuerpos
parecidos, «parecidos» es cómo una imagen entra distinto según de dónde vino.
⚠️ **LA MARCA DE «PREGUNTAR» VIAJA EN UN ATRIBUTO DEL INPUT Y NO EN UNA VARIABLE DE MÓDULO**, por el
mismo motivo por el que `origen` viaja por parámetro: el selector de archivos es asíncrono y el
médico puede abrir uno desde Guardados y otro desde la pestaña Imágenes. Con una variable
compartida, el segundo gesto heredaría la marca del primero. **Se consume al leerla.**
⚠️ **LA PESTAÑA IMÁGENES NO PREGUNTA**, y es la decisión 1 con todas las letras: ahí el médico ya
está parado adentro de un estudio. Preguntar en ese gesto sería el cuadro de diálogo que se aprende
a cerrar sin leer, y el que se aprende a cerrar sin leer es el que no protege el día que importa.
**EL AVISO CUENTA POR TIPO, SE ACTUALIZA Y SE POSTERGA.** `_clnkAvisoTexto` arma la frase en un solo
lugar —usado por la apertura y por la actualización—, así que los números no pueden decir una cosa
al abrir y otra al refrescarse. `_clnkAvisoGrupo` guarda el grupo que está en pantalla y, con más
imágenes del mismo equipo dentro de la ventana de dos minutos, el **mismo cartel** pasa a decir los
números nuevos con el título «Llegaron más». `CLNK_AV_BLOQUEANTES` pasa de cuatro a **seis**: entran
el **visor de cineloop** y el **selector de estudio**.
⚠️ **LAS ACCIONES SE REARMAN PRIMERO Y EL TÍTULO DESPUÉS, Y LO CAZÓ UN CASO Y NO LA LECTURA:**
rearmar llama a `dstPreguntar`, que **reescribe** el título y el texto con los suyos, así que al
revés el «Llegaron más» se perdía en el acto y el médico veía el mismo cartel con números nuevos sin
una sola señal de que algo había cambiado. Lo destapó **TC-853 (F)**.
**`CeiboImg.agregar(uuid, imgs)` VIVE DENTRO DE `CeiboImg`, Y NO ES UNA CUESTIÓN DE ORDEN**: la
**allowlist** de campos y el `get` **antes** del `put` que conserva los esquemas son invariantes de
ese almacén, y una segunda copia a veinte mil líneas de distancia es cómo se pierde un esquema el
día que la lista cambie. **Al final y no intercalado**, porque `indice()` y `marcar()` acuerdan que
el índice recorre primero los slots y después los esquemas: agregar al final deja quietos los
índices de lo que ya estaba —las estrellas y las notas del médico siguen sobre la misma imagen— y
empuja a los esquemas, que no tienen índice propio.
**EL SELECTOR REUSA LOS DUEÑOS DEL ORDEN Y DE LA ETIQUETA DE MES —`getInformes`, `igCmpFecha` y
`igMesLbl`— Y NO `igItemHTML`, y la decisión está medida**: esa función emite 34 líneas con **ocho**
manejadores en línea que en modo elegir hacen lo que no hay que hacer, y su contenedor es un id fijo
que ya está en pantalla. Reusar el pintor obligaba a enhebrar un modo por `igPintar`,
`aplicarFiltros` e `igImgSync`, o sea a tocar la pantalla que el médico usa todos los días para una
ventana de elegir. Lo que sí se reusa es de donde podrían divergir las dos listas.
⚠️ **NI UN SOLO `id` EN SUS CAMPOS**: el censo del estudio y el Excel recorren `input[id]`, así que
un campo con id entraría a las 457 columnas y a «Nuevo estudio» sin tener nada que ver con el
paciente. Se alcanza por referencia.
**SI EL ESTUDIO ELEGIDO ES EL QUE ESTÁ ABIERTO SE TRATA COMO «ACTUAL», Y LA RAZÓN ESTÁ MEDIDA**:
mandarlo por el camino del guardado escribiría en disco imágenes que el formulario no tiene, y al
guardar después, `CeiboImg.guardar` **reemplaza** `imgs` con lo que haya en `imgSlots` — o sea que
las recién escritas **desaparecerían**.
**EL BOTÓN «💾 Guardar» DEL VISOR EXISTE Y ESTÁ ESCONDIDO, Y ÉSE ERA EL DEFECTO.** Vive en
`cine-guardar` y la regla `#cine-ov.cine-min [id$="cine-guardar"]` lo oculta en el **modo mínimo**,
que es el modo en el que el visor **siempre** abre: sólo aparece después de apretar «📏 Medir». Eso
explica exactamente por qué el médico veía «Medir», «Capturar» y los controles de medición y no un
botón de guardar, y por qué un cineloop importado desaparecía al cerrar el visor. **Se deja
inofensivo** —guardar ya no depende de él, `_cineEncolar` es idempotente, y retirarlo obliga a
adaptar tres casos maduros para cero ganancia—. Declarado en **EC3-e**.
**EL DESTINO ES LA DECISIÓN DE GUARDAR.** `dcmImgImportar` encola cada cineloop que importa y, si el
estudio ya tiene uuid y el ajuste está encendido, lo escribe en el acto. Con el ajuste **apagado** se
encola igual: `imgPersistir` sale antes de llegar a la cola, así que no se escribe nada —lo que el
ajuste promete— y la cola le sirve a «Nuevo estudio» para avisar. **El peso se dice**, en MB.
**LA TIRA MUESTRA LO ADJUNTADO QUE TODAVÍA NO ESTÁ EN DISCO**, con la clase `cinepend`, su peso y la
nota «sin guardar», y se reabre desde ahí. Hasta esta tanda esa tira **sólo leía el disco**: un
cineloop recién adjuntado no se veía en ninguna parte —no ocupa casilla— y no había **una sola**
forma de volver a abrirlo.
**SE CIERRA EL HUECO DEL RETURN TEMPRANO (decisión 6).** La confirmación vivía en el `.then` de
`CeiboImg.guardar`, que está **debajo** de `if (!vivas.length && !_imgEditado)`: un estudio con
**sólo** un cineloop de CeiboLink guardaba el cineloop y **nunca** confirmaba. Hoy el camino del
return temprano espera la escritura de los cineloops y confirma, y el camino normal espera **las
dos**. ⚠️ **Y SÓLO SI NO FALLÓ NINGUNO**: `_clnkPorConfirmar` es una lista de ids **sin mapa** a cada
cineloop, así que confirmar «los que salieron» pediría borrar también el que no salió. **No
confirmar de más cuesta que una copia sobreviva su plazo; confirmar de más cuesta la imagen.**
**LA BANDEJA GUARDA EL CINELOOP ENTERO, Y VA A SU PROPIA BASE POR UNA RAZÓN MEDIDA SOBRE EL
ARCHIVO**: `CeiboCine.recolectar(uuidsVivos)` **borra todo registro cuyo `uuid` no sea el de un
estudio vivo**, y lo llama la limpieza que corre después de cualquier operación que cambie el
conjunto de estudios. Un registro de bandeja ahí adentro lo destruiría el primer barrido, en
silencio. Darle un uuid de estudio falso es peor: lo haría aparecer en la tira de ese estudio y en
su PDF. **Se retiró `_clnkbBytesADataURL`**, que guardaba el **primer cuadro** y después confirmaba
el borrado: los demás cuadros dejaban de existir en todo el mundo.
**ESTÁ VISIBLE EN GUARDADOS** —el bloque «🗂 Sin estudio» dentro de «Imágenes guardadas», con
cantidad por tipo, equipo, fecha y **peso**— y cada envío **se asigna** a un estudio con la misma
pregunta adaptada. ⚠️ **El envío sale de la bandeja sólo si entró ENTERO**: uno partido entre la
bandeja y un estudio es peor que uno entero en el lugar equivocado, que al menos se puede volver a
asignar. **Sin espacio no se guarda, no se confirma y se dice con los números.**
**EL DICOM SIN COMPRIMIR ENTRA POR EL MISMO CAMINO, Y NO HAY LECTOR NUEVO NI BIBLIOTECA.** Las dos
sintaxis nativas pasan a `ok:true`; `_dcmImgLeer` gana el recorrido **implícito** —sin campo VR:
etiqueta más longitud de 4 bytes—, su propio salto de secuencia, el pixel data **sin encapsular** y
**siete** elementos del grupo 0028 que con el comprimido no hacían falta porque el JPEG se describe
a sí mismo. `_dcmCrudoAFrags` dibuja cada cuadro y lo codifica a JPEG en `d.frags`, así que de ahí
en adelante es **indistinguible** de uno comprimido. ⚠️ **La ventana de 16 bits es UNA para todo el
archivo**: con una por cuadro un cineloop **parpadea**, porque cada cuadro se normaliza a su propio
máximo y el brillo salta entre latidos. **El tope son 192 MB de píxeles crudos** y se rechaza
**antes de tocar un canvas**, diciendo el tamaño; los formatos ajenos se siguen rechazando **por su
nombre** y —desde CeiboLink— diciendo que la imagen **sigue esperando**. **La BE queda afuera**: su
dataset va en orden de bytes invertido y nada del recorrido lo contempla.
⚠️ **CINCO HIPÓTESIS DE LA ORDEN RESULTARON FALSAS O INCOMPLETAS, las cinco medidas.** (1) **El
botón de guardar del visor EXISTE** —está escondido en el modo mínimo—. (2) **Un estudio guardado
viejo SIEMPRE tiene uuid**: `_sanearIds` lo asigna de forma perezosa en el borde del store, por
donde pasan todas las lecturas, y **fuerza una escritura** cuando lo hace; el camino sin uuid queda
cubierto como borde y **lo dice**. (3) **`CeiboImg.leer(uuid)` devuelve el ARRAY de imágenes y no el
registro**, y no trae los esquemas: tres de mis casos medían sobre **0/0** por eso, y los esquemas
se cuentan por `indice()`. (4) **`_uuidValido` no exige la forma de un uuid**: pide de 8 a 64
caracteres de `[A-Za-z0-9-]`, así que `'no-es-un-uuid'` **pasa**. (5) **La bandeja no podía ir a
`ceibomed_cine`**, por el recolector.
⚠️ **Y UNA TRAMPA DEL ÁMBITO LÉXICO QUE COSTÓ UN CASO EN VERDE SOBRE EL HUECO QUE VENÍA A CERRAR**:
`_imgEditado` es un `let` de otro bloque, así que `window._imgEditado = false` crea una propiedad
**nueva** que no lo tapa. La marca de un caso anterior seguía puesta y la medición se iba por el
camino normal. Se vacía con **`imgVaciar`**, que es la puerta que lo apaga, y el denominador se mide
**por la conducta**: que `imgPersistir` salga por el return temprano.
**Cobertura: TC-852 a TC-861**, los diez cayendo **0/10** contra `bff56dc` **por su denominador
declarado y NINGUNO por excepción**, verificado en un worktree con el mismo archivo de casos y sólo
el `index.html` distinto. **TRES casos adaptados** —**TC-179**, con su condición **INVERTIDA**
más una nueva; **TC-184**, con **tres** condiciones nuevas porque el aviso de «se guarda al guardar
el estudio» pasó del botón del visor al **importador**; y **TC-847**, con tres cambios que lo dejan
**más fuerte**—, los tres cayendo también contra la línea base, o sea que siguen discriminando;
ninguno borrado y ninguno aflojado. **TC-161, TC-233 y TC-850 pasan SIN adaptar.**
⚠️ **Y A TC-184 LO DESTAPÓ LA CORRIDA COMPLETA, NO EL CENSO**: pasaba aislado y salía rojo en su
lote, porque el paso 1 —el del toggle apagado— ahora **también** encola y dejaba la cola con una
entrada que el paso 2 contaba como suya. Es el modo de falla que este archivo ya documenta una
decena de veces.
**35/35 MUTACIONES DIRIGIDAS MUERTAS** en **1,4 min**, en un worktree y **nunca** sobre el vivo, con
el md5 del vivo **idéntico** antes y después (`e262aa4d`), **cero sobrevivientes y cero que no
aplicaran**, y las 35 anclas verificadas **ANTES** de correr. Las **siete** que la orden pide son la
01 a la 07, en su orden.
⚠️ **EL PRIMER BARRIDO DEJÓ SIETE SOBREVIVIENTES Y SE REPARTIERON EN DOS CLASES.** **Seis huecos
reales de cobertura**, cerrados con condiciones nuevas y **sin aflojar una sola mutación**: que
olvidar el grupo al cerrar **protege al aviso de equipo nuevo** —el daño no estaba donde se veía:
con el aviso cerrado la rama de actualización no corre, pero el de equipo nuevo pone el booleano en
verdadero y **no** pone grupo, así que un grupo viejo le reescribe el título encima y el médico
pierde la pregunta que desbloquea sus imágenes—; que la imagen **preexistente** conserve su índice,
que «quedan tres» no podía ver; que el cineloop se encole **al importarlo** y no sólo al llamar a la
cola a mano; que la bandeja **no confirme** cuando la escritura falla **teniendo algo que escribir**;
que la **ventana de 16 bits estire el rango**, medido decodificando el cuadro producido y mirando su
máximo; y que el mensaje que **el médico lee** nombre el formato, que es otra cosa que el nombre
crudo que devuelve el lector. **Una mal escrita y equivalente**: la de los píxeles crudos se
insertaba **antes** de la línea que los suelta, así que esa línea la deshacía.
⚠️ **Y POR CUARTA VEZ EN DOS TANDAS UNA ESCENA NEUTRALIZÓ SU PROPIA MUTACIÓN POR EL MISMO MOTIVO**:
el aviso **no vuelve por las mismas imágenes en la misma sesión**, y la suite corre los 869 casos en
UNA página. Para que la rama de actualización se ejercite, el grupo tiene que **existir** —sus ids
sin avisar— y tiene que poder **crecer**. El conector falso terminó con tres escenas de ids propios:
`unaSuelta`, `unaSuelta2` y `mixto2`.
**EL CENSO, MEDIDO EN EL NAVEGADOR EN LOS DOS ÁRBOLES Y CON SU TRAMPA DECLARADA**: **381** claves en
el mapa del Excel del Laboratorio, **1132** controles con `id` y **959** que entran al censo del
estudio — **los tres idénticos a los dos lados**. El selector de estudio guardado agrega **un**
control y **cero** con `id`, así que el conteo con ids no se mueve.
⚠️ **Y LA PRIMERA CORRIDA DE ESA SONDA MIDIÓ DOS VECES EL ÁRBOL VIVO**: su ruta por omisión es la
absoluta del árbol real, así que correrla **desde** el worktree no alcanza. Los números salían
idénticos —que es lo que la prueba quería afirmar— y lo delató el campo que pregunta si los cuatro
ids nuevos EXISTEN: en el supuesto árbol base decían que sí. Es el mismo defecto que PANT-37 pagó
con `_probe_ec2dos.mjs`, y es por lo que ese campo está en la sonda.
**LA MEMORIA, MEDIDA con el caso NUEVO** —un multicuadro **sin comprimir** de 512×512 por 60
cuadros, 15,7 MB de píxeles crudos que además hay que **dibujar** cuadro por cuadro y codificar a
JPEG—: sobre una base de **27,1 MB**, adjuntarlo al **estudio abierto** pica en **72,2 MB** y vuelve
a **30,8** tras «Nuevo estudio», con **3,7 MB** retenidos por la cola —los 60 cuadros ya
comprimidos—. A la **bandeja** pica en **92,8-94,1 MB** y vuelve a **30,9**: lo guardado vive en
disco y no en memoria, y leer el registro completo trae esos mismos 3,7 MB. **Los 15,7 MB de píxeles
crudos se sueltan** en los dos caminos.
⚠️ **Y EL RETENIDO POR LA COLA SE MIDIÓ MAL LA PRIMERA VEZ, por la misma trampa del ámbito léxico**:
`_cinePendientes` es un `let` de nivel de script, así que `window._cinePendientes` es `undefined` y
la sonda publicaba **0 MB** retenidos sobre una cola que **sí** tenía el cineloop.
**Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo —el de más sobre la
línea histórica de 125 sigue siendo el falso positivo de **EC1-j**, el nombre de la clave del
token—. **Sin huérfanos nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea
base. **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base
exacta, medida con la máquina sola.
**Línea base al cierre: suite 866/869**, en **DIECISÉIS** lotes cubriendo los **869 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en UNA
sola pasada sobre el árbol sellado, con los **869 ejecutados**, el md5 de `index.html` **idéntico**
antes y después (`e262aa4d`) y el pendrive `DISK_IMG` verificado **dieciocho** veces: al abrir, en
cada uno de los dieciséis lotes y al cerrar. Los rojos son **TC-376, TC-390 y TC-406**, los tres de
siempre. **Ningún rojo nuevo**, y **los diez casos nuevos y los tres adaptados en verde**.
⚠️ **ES LA SEGUNDA PASADA, Y LA PRIMERA NO SE INFORMA PORQUE EL ARCHIVO DE CASOS CAMBIÓ DESPUÉS**:
dio **864/869** con dos rojos más, **TC-184** —que era mío y quedó adaptado— y **TC-764**. Esta casa
no informa un número de una pasada hecha con un archivo de casos anterior.
⚠️ **Y TC-764 SE CARACTERIZÓ COMO MANDA ESTA CASA, Y ES PREEXISTENTE**: pasa aislado, y corrido en
**su** lote —el 15— contra `bff56dc`, con el mismo archivo de casos y la misma composición de lotes,
sale **rojo igual**. No es de esta tanda; en la pasada final salió verde.
Lo declarado, en **EC3-a** a **EC3-j**; el mapa, en `docs/mapa/ec3-destino-unico.md`; las fichas, en
`docs/mapa/tests-fichas-852.md`; la guía manual, en `docs/GUIA_PRUEBA_EC3.md` (**14** pasos).

**La tanda ECO-CONECTOR-2 (2026-11-12) — el panel compacto, el sondeo, el aviso, la bandeja y la
regla de paciente.** CINCO commits. Sello **`v20261112-0158`**, md5 **`ec482b6d`**, **177.121** líneas.
ECO-CONECTOR-1 dejó la tarjeta y la capa de comunicación; faltaba que EcoSmart **avisara** de las
imágenes que el ecógrafo manda y las **incorporara**. Y el médico, que vio el panel en pantalla, lo
quiso **más compacto**. **Nada de esta tanda llega al papel**: no escribe un campo del informe, no
toca el EN SUMA, el PDF, el PPT ni el Excel, y el Excel queda en **457** columnas con **cero**
campos guardados nuevos.
**EL PANEL PASÓ DE 1195 A 456 PÍXELES**, medido con el mismo arnés en los dos árboles y a 1440 px:
un **62 % menos**. La cabecera son dos renglones —la luz con el interruptor y «Actualizar», y los
tres números— y debajo quedan **cuatro secciones plegables cerradas**. El tercer estado que la
orden pide —dos equipos, uno esperando decisión, «Equipos» abierta sola— mide **712 px**, todavía
por debajo del panel viejo con un solo equipo.
⚠️ **LOS PLEGABLES SON `<details>` NATIVOS, y eso es toda la accesibilidad del panel**: abren con
Enter y con Espacio, se anuncian al lector de pantalla y son enfocables, **sin una línea de JS** ni
un `aria-expanded` que mantener al día. El molde es el de `.pop-farm`, que es el desplegable que
esta app ya usa para los fármacos del posoperatorio. **El `summary` lleva sus 44 px A MANO**: la
regla táctil global de este archivo empareja `button, [role=button], .btn, …, [onclick]` y un
`summary` no es ninguno de ésos, así que sin eso el renglón que el médico toca mediría ~26 px.
No se le pone `role=button` para que la regla lo alcance: eso le quitaría su semántica propia.
⚠️ **Y EL HUECO DE LA COLUMNA DE AL LADO ERA LA GRILLA, NO UN DEFECTO.** `.cfg-grid` es una grilla
de dos columnas con `align-items:start`: la fila se alinea a la tarjeta más alta y debajo de la más
baja queda el blanco. Medido, **pasó de 859 a 120 px a 1440**, y con eso dejó de ser un problema
propio: **120 es el MENOR de las cuatro filas** de dos columnas de Config —las otras miden 271, 270
y 349—. **No se movió nada**, y la decisión está medida: mover la tarjeta sólo trasladaría el
desparejo a otra fila y cambiaría un orden que el médico ya conoce.
**EL SONDEO SON QUINCE SEGUNDOS, Y DE AHÍ SALE EL NÚMERO.** `GET /v1/estado` no lleva token,
devuelve ~150 bytes y el contrato dice textualmente que se puede consultar «cada pocos segundos»:
cuatro pedidos por minuto a loopback no se miden en ninguna parte, y el aviso llega como máximo 15 s
después de que el ecógrafo terminó de mandar. Con 5 s correría doce veces por minuto mientras el
médico escribe, sin un solo beneficio clínico; con 60 s el médico llega antes que el aviso y
concluye que esto no funciona. **La lista de imágenes sólo se pide si el estado dice que hay algo.**
Sólo con la pestaña a la vista —el mismo oyente de `visibilitychange` que ya apagan la vista 2D y
el 3D de la mitral—, y al **volver** a la vista se sondea en el acto.
**EL AVISO NO DICE UN SOLO DATO DEL PACIENTE, Y NO PODRÍA AUNQUE QUISIERA**: la lista del contrato
§3.8 no los trae —`vista` queda en `null` a propósito, porque el candidato natural era texto libre
donde entra un nombre— y los datos del paciente viven **sólo** adentro del archivo DICOM, que recién
se baja cuando el médico aprieta «Adjuntar». Dice cuántas, de qué equipo y a qué hora.
⚠️ **EL MODAL ES PROPIO Y NO UN MODO MÁS DEL DE «NUEVO ESTUDIO», Y SE MIDIÓ POR QUÉ**: aquél tiene
los tres `onclick` **escritos en el marcado**, así que un modo más obliga a reasignar los tres
manejadores al abrir. Eso pone en riesgo las dos salidas que ese modal protege —«Nuevo estudio» y
«Cerrar sesión», las que evitan perder un estudio— y deja abierta la posibilidad de que queden
puestos los manejadores del aviso cuando el médico apriete «Nuevo estudio». Un molde copiado cuesta
veinte líneas de marcado; un manejador cruzado ahí cuesta un estudio.
**LA AGRUPACIÓN ES UNA VENTANA DESLIZANTE DE DOS MINUTOS**, y es lo único que se puede hacer con lo
que el contrato entrega: no hay campo de estudio ni de serie, así que sólo quedan `equipo` y
`recibida`. Un estudio sale del ecógrafo en una tanda continua, y dos minutos cubren un envío lento
de veinte imágenes a seis segundos cada una sin alcanzar nunca el hueco que hay entre dos pacientes.
**Deslizante y no un bloque fijo**: con un bloque desde la primera, un envío de treinta se partiría
en dos avisos. ⚠️ **El límite se declara (EC2-d)**: dos pacientes seguidos del mismo equipo con
menos de dos minutos entre medio salen en UN aviso, y no hay forma de distinguirlos.
**ADJUNTAR VA POR LA PUERTA ÚNICA `mediosImportar`, DE A UNA Y EN SERIE.** Sin lector DICOM nuevo:
lo que cambia es de dónde salen los bytes. De a una por tres motivos medidos —un cineloop pesa 16 MB
y tres a la vez son 48 MB de buffers vivos; esa función puede abrir un `confirm` y un `alert`, que
en paralelo se apilan sobre el mismo médico; y el orden de los slots es el orden del PDF—.
⚠️ **CONFIRMAR VA DENTRO DEL `ok` DE LA ESCRITURA Y NO EN `guardarInforme`, Y ESA ES LA DECISIÓN DE
FONDO.** Confirmar **borra** en el conector, así que la condición no puede ser «el médico apretó
Guardar» sino «la imagen quedó escrita»: `imgPersistir` devuelve `false` por tres caminos que no son
una decisión del médico —el guardado de imágenes apagado, la base bloqueada y una reimpresión en
curso— y en los tres la imagen NO está en disco. Confirmar ahí la borraría del conector sin que
exista en ninguna parte. **Y si confirmar falla, NO se da por borrado**: el id se queda y se
reintenta; un 404 sí lo saca, sin alarmar. El `verificada: false` se le dice al médico.
⚠️ **`_clnkPorConfirmar` SE VACÍA EN «NUEVO ESTUDIO»**, desde `imgVaciar`. Un id que sobreviviera
haría que el guardado del paciente SIGUIENTE **borrara del conector** una imagen que no entró a
ningún estudio, y confirmar es irreversible. Es la misma trampa que el D-10 y el D-11 pagaron con
`data-pop-mano` y `data-espejo`.
**LA BANDEJA VIVE EN UNA BASE PROPIA, `ceibomed_bandeja`, Y LA ORDEN PIDE JUSTIFICARLO.** Tres
razones medidas: todo lo que recorre `ceibomed_img` lo hace **por uuid de estudio**, así que un
registro con uuid inventado aparecería en «Imágenes guardadas» y sumaría a los bytes; la fuga que
`imgRestaurar` pagó fue exactamente «un registro de esa base llegó al formulario de otro paciente»,
y con una base distinta eso **no es alcanzable** —no hay una sola ruta de código que lleve de esta
base a `imgSlots`—, o sea seguridad por construcción y no por filtrado; y la alternativa obliga a
filtrar en **cinco** lectores maduros, que es el argumento con que este archivo sacó los esquemas a
su propia lista. **Lo que cuesta, declarado en EC2-b**: no entra al respaldo.
**LA REGLA DE PACIENTE ES UN SOLO PREDICADO QUE FALLA CERRADO.** `clnkEstudioTieneImagenes()` mira
las DOS cosas —la marca `origen` de los slots y la lista por confirmar—, y la segunda cubre el
**cineloop**, que entra por su puerta y puede no dejar slot de imagen. En el modal de cierre se
**mantienen las tres salidas** y no se inventa ningún bloqueo: lo único que cambia es que «Guardar y
continuar» queda deshabilitada —porque el guardado la va a rechazar igual— y que el texto dice que
las imágenes **no se pierden**, que siguen esperando hasta su plazo. **El estado del botón se repone
en las dos ramas**, porque el modal se reusa.
**TRES HIPÓTESIS DE LA ORDEN RESULTARON FALSAS, las tres medidas.** (1) **`_dcmImgLeer` no leía
ningún dato del paciente**: devolvía fabricante, modelo, cuadros, filas, columnas y los fragmentos,
y nada más. Los seis ayudantes que ECO-CONECTOR-1 conservó venían del panel de Orthanc, que sacaba
esos datos de la **API REST en JSON**, no del archivo. Se agregaron **cuatro `if`** al bucle que ya
recorre el dataset, con el mismo molde que las dos líneas de al lado: no es un lector nuevo, que la
orden prohíbe. **El `PatientID` NO se lee, a propósito**: en un ecógrafo de hospital es el número de
historia clínica y no una cédula. (2) **Esta app NO TIENE NINGUNA BARRA DE PROGRESO**: cero
componentes de barra, y lo que usa para un trabajo largo son `toast('⏳ …')`. El progreso es el texto
del propio modal más el toast de cierre. (3) **El campo `origen` está en la lista cerrada del
guardado pero su VALOR se normaliza** a `visor`/`estudio`, así que `ceibolink` **no sobrevive** —se
dejó así y queda declarado en **EC2-a**, porque las dos pantallas que lo consumen reparten por el
par cerrado y un tercer valor haría desaparecer la imagen de «Imágenes guardadas»—.
**DOS DEFECTOS QUE DESTAPARON LOS CASOS VIEJOS Y LA LECTURA NO.** (1) **El piso en bytes del aviso
de espacio daba «casi sin lugar» sobre un conector VACÍO**: con un tope chico, 1 MB libre es menos
que los 32 MB del piso, así que TC-841 recibía «usó 0 KB de 0 KB» con el aviso rojo puesto. Hoy el
piso manda sólo si el tope es grande frente a él. (2) **Sin vincular, el panel dejaba de decir la
versión del conector**, que el panel anterior imprimía en los dos estados: es el dato que dice si el
conector es **viejo**, y de él dependen las dos partes que el panel esconde contra un 1.0.
**Cobertura: TC-842 a TC-851**, los diez cayendo **0/10** contra `8afba18` **por su denominador
declarado y NINGUNO por excepción**, verificado en un worktree con el mismo archivo de casos y sólo
el `index.html` distinto. **SEIS casos adaptados** —TC-833, TC-834, TC-837, TC-838, TC-839 y
TC-841—, cada uno con su decisión escrita donde vive la condición, ninguno borrado y ninguno
aflojado; **tres quedaron MÁS FUERTES**. **TC-161 pasa SIN adaptar**, porque los diecinueve ids de
ECO-CONECTOR-1 se conservaron a propósito, el del renglón de la ayuda incluido —hoy es el `summary`—.
**48/48 MUTACIONES DIRIGIDAS MUERTAS** en **5,4 min**, en un worktree y **nunca** sobre el vivo,
con el md5 del vivo **idéntico** antes y después (`ec482b6d`), **cero sobrevivientes y cero que no
aplicaran**, y las 48 anclas verificadas **ANTES** de correr.
⚠️ **EL PRIMER BARRIDO DEJÓ OCHO SOBREVIVIENTES Y SE REPARTIERON EN TRES CLASES**, que es
exactamente para lo que el barrido está. **SEIS huecos reales de cobertura**, cerrados con
condiciones nuevas y **no aflojando ninguna mutación**: la escena «vinculado pero el módulo
apagado» —el bloque que apagaba el módulo borraba el token a la vez, así que el token faltante
salvaba a la mutación—; que el sincronizador no **apile** temporizadores, que ahora se mide
contando los que se crean; que la confirmación sólo corra si la escritura **salió bien**, que
necesitó sustituir el escritor porque con la casilla apagada la escritura sale antes de tocar la
base; que el predicado de la regla **falle cerrado**; y las dos del aviso que no se superpone.
**TRES mutaciones mal dirigidas o mal escritas**: una **equivalente** —poner el atributo de
abierto en el marcado, que el escondido borra antes de la primera lectura—, una que usaba una
propiedad de CSS que ese contenedor **no interpreta** —y la condición mide el orden del DOM
justamente para no depender del estilo—, y una que llamaba a **una variable que no existe**, así
que el `catch` se la tragaba entera. Y **DOS que sobrevivían por la ESCENA y no por el código**.
⚠️ **Y TRES VECES EN ESTA TANDA UNA ESCENA NEUTRALIZÓ SU PROPIA MUTACIÓN POR EL MISMO MOTIVO**: el
aviso **no vuelve por las mismas imágenes ni por el mismo equipo en la misma sesión**, y la suite
corre los 859 casos en UNA página, así que un bloque que reusa una escena ya avisada recibe «no
hay nada que avisar» y mide otra cosa. El conector falso terminó con una escena de **un id
suelto** y un **tercer equipo pendiente**, los dos con ids que no aparecen en ninguna otra.
⚠️ **UNA COSA QUE YO MISMO HICE MAL Y COSTÓ UNA CORRIDA DE 900 SEGUNDOS**: un caso que sustituía
el `confirm` devolviendo **no** «para que no descarte nada por accidente» **neutralizaba** la
mutación que hace que cerrar el aviso descarte; y **sin** sustituirlo, un `confirm` nativo cuelga
el caso hasta el tope del runner.
**CHROME Y WEBKIT COINCIDEN EN LOS VEINTE CRUCES** (dos motores × 1440, 1280, 1000, 768 y 390 px ×
dos temas **reales**, puestos por `ett_theme` + `loadTheme()` y **devueltos** por la sonda: diez
«día» y diez «noche»), con **cero errores de consola y de página en los dos motores**, los tres
plegables **cerrados** en los veinte, los **seis** renglones que se tocan en **44 px exactos** y
**cero** por debajo, los veinticinco nodos estáticos **intactos** tras cinco repintados, y el apodo
malicioso entrando como texto en `bdi` sin ejecutar nada. **WebKit de Playwright no es Safari, y se
declara.** Chrome va por el del sistema.
**LA MEMORIA, MEDIDA (EC2-e):** con una imagen de 16,8 MB el pico es **80,4 MB** sobre una base de
27; con DOS, **128,7 MB**. **El pico de la descarga NO se acumula** —el camino de a una suelta el
buffer de la anterior, que era el riesgo— pero **lo retenido por slot sí crece: 21,4 MB por
imagen**, que son el `dataURL` en base64 más el `_orig` que `imgCompressLoad` guarda para el
selector de calidad. **No se agregó ningún tope**, y es una decisión: ese retenido es el mismo que
la app ya tiene con el pendrive, así que un tope cambiaría también la carga manual, que esta tanda
tiene prohibido tocar. Queda como pregunta de diseño.
**Semgrep 126 WARNING / 0 ERROR, idéntico en los DOS árboles** —el aviso de más sobre la línea
histórica de 125 sigue siendo el falso positivo de EC1-j, el **nombre** de la clave del token—.
**Sin huérfanos nuevos.** **17 de 19 bloques de JS inline parsean**, idéntico a la línea base.
**Cero `innerHTML`, `eval(` y `new Function` nuevos** —la única aparición de `innerHTML` en el diff
es el comentario que declara que el nombre del equipo entra por `textContent`—, **cero claves**,
**cero direcciones nuevas** y **cero llamadas de red nuevas**: todo pasa por `clnkPedir`.
**CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta,
medida con el **mismo script en los dos árboles** y con la máquina sola.
⚠️ **Y CON `--todo` SON 401 y 409, TAMBIÉN IDÉNTICOS EN LOS DOS ÁRBOLES.** Queda escrito porque la
primera lectura de esta tanda fue con esa bandera y los 401 se leyeron como si la tanda hubiera
agregado 342 hallazgos: la diferencia son los de severidad **BAJA**, que el script esconde por
omisión. El número que esta casa informa es el de **sin** la bandera.
**EXCEL Y CAMPOS DEL ESTUDIO IDÉNTICOS, MEDIDOS EN EL NAVEGADOR EN LOS DOS ÁRBOLES**: **381**
claves en el mapa del Excel del Laboratorio y **1007** campos que viajan dentro de cada estudio,
los mismos números a los dos lados. Y **CERO** de los controles de esta tanda entra a ese censo:
los tres con prefijo `cfg-` quedan fuera por las dos listas a la vez, y la sección de la bandeja
no tiene un solo `input`.
**Línea base al cierre: suite 856/859**, en **DIECISÉIS** lotes cubriendo los **859 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en
UNA sola pasada sobre el árbol sellado, con los **859 ejecutados**, el md5 de `index.html`
**idéntico** antes y después (`ec482b6d`) y el pendrive `DISK_IMG` verificado **dieciocho** veces:
al abrir, en cada uno de los dieciséis lotes y al cerrar. Los rojos son **TC-376, TC-390 y
TC-406**, los tres de siempre. **Ningún rojo nuevo**, y **los diez casos nuevos y los seis
adaptados en verde**.
⚠️ **ES UN ROJO MENOS QUE LA LÍNEA BASE, Y SE DECLARA PARA QUE NADIE LO LEA COMO UN ARREGLO
SILENCIOSO:** la medición de la línea base en este mismo arnés dio **845/849** con **TC-551**
rojo, que es uno de los intermitentes que este archivo documenta —pasa corrido aislado—. En la
pasada de cierre salió **verde**. No se tocó nada suyo: es el mismo intermitente, del otro lado.
Lo declarado, en **EC2-a** a **EC2-j**; el mapa, en `docs/mapa/ec2-aviso-bandeja.md`; las fichas,
en `docs/mapa/tests-fichas-842.md`; la guía manual, en `docs/GUIA_PRUEBA_EC2.md` (**12** pasos).

**La tanda ECO-CONECTOR-1 (2026-11-11) — el panel de CeiboLink reemplaza al de Orthanc.** CINCO
commits. Sello **`v20261111-2208`**, md5 **`60ed9c1c`**. La conexión directa con Orthanc —que
nunca le funcionó al médico y además le pedía instalar y administrar un servidor DICOM— **se
retira entera** y en su lugar va la tarjeta de **CeiboLink**, el programa local que recibe las
imágenes del ecógrafo por DICOM y las entrega a EcoSmart por un canal de loopback. Orthanc sigue
existiendo pero **adentro** de CeiboLink: el médico no lo ve y no hay ninguna ruta del canal que
lo exponga. **Nada de esta tanda llega al papel**: no escribe un campo, no guarda nada y no toca
el informe, el PDF, el PPT ni el Excel.
⚠️ **EL ARCHIVO QUEDÓ MÁS CHICO AUNQUE SE ESCRIBIERON 1.018 LÍNEAS**: el panel retirado era más
grande que el que lo reemplaza. 1.093 quitadas contra 1.018 puestas.
**Lo que salió, medido sobre el archivo**: la tarjeta «Conexión por red (DICOM)» con su campo de
dirección editable, «Verificar conexión» y el instructivo de arranque; el botón «🔍 Buscar en
Orthanc» de la pestaña Imágenes; el overlay con la lista de estudios y sus filtros por nombre y
fecha; el bloque JS del módulo; y las **cuatro** claves de `localStorage`. **Cero** apariciones
del puerto de la API de Orthanc, de cada id del panel, de cada clave y de cada función del módulo;
las once menciones que quedan son **lápidas en comentarios**.
⚠️ **Y DOS LÁPIDAS MÍAS TRAÍAN LOS LITERALES QUE EL CASO VIGILA** —el puerto viejo y el nombre de
un ayudante retirado—, así que TC-832 salió rojo contra mi propio comentario. **Una búsqueda sobre
el archivo no distingue un comentario de una lectura**: se reescribieron.
**LA DIRECCIÓN ES UNA CONSTANTE EN UN SOLO LUGAR Y NO UN CAMPO**, y eso es la diferencia de fondo
con el panel viejo: el médico no tiene por qué saber qué poner, y un campo editable es además una
forma de mandar el token a cualquier parte. Para las pruebas **no se agregó ningún campo ni
ninguna clave persistida**: se honra `window.__clnkBaseTest`, que no la escribe ningún control de
la app, no se persiste, y **sólo vale si lo que trae es loopback con puerto** — o sea que el
tráfico de este módulo **no puede salir de la máquina ni con la variable puesta**, que es la
propiedad que importa y no «el médico no va a tocarla».
**UNA sola función para TODAS las llamadas**, `clnkPedir`: con una por ruta, el día que cambie la
cabecera o el tiempo de espera habría que acordarse de los nueve lugares, y lo que es peor, **el
token se leería en nueve lugares en vez de uno**. Lleva el `Authorization` **sólo cuando quien
llama lo pide** —así una ruta nueva no lo hereda por descuido—, el `Content-Type` **sólo si hay
cuerpo** —en un GET agrega el pedido previo de CORS sin ninguna necesidad— y el **token de
generación** `_clnkGen`, el mismo recurso que tenía el panel retirado.
⚠️ **EL MENSAJE DE FALLO DE RED NOMBRA DOS CAUSAS, Y NO ES REDUNDANCIA**: el navegador da el
**mismo** `TypeError` si el conector está apagado y si algo lo bloquea, y no hay forma de
distinguirlos desde la página —es a propósito del navegador—. Con «CeiboLink no responde» a secas,
el médico que acaba de negarle a Chrome el permiso de red local se pone a reinstalar un programa
que está perfectamente encendido. Y **se mide contra un puerto CERRADO de verdad**, no simulado.
**EL TOKEN vive en `localStorage` por decisión del médico** —vincula una sola vez por navegador—
y **nunca sale de ahí**: se lee en **tres** lugares, se escribe en **uno**, y no va a un toast, ni
a un registro, ni a un mensaje de error, ni a un atributo del DOM, ni a la URL, ni al hash.
⚠️ **Y NO LO EXPORTA NADA, MEDIDO**: ninguna función de este archivo recorre `localStorage` —cero
`localStorage.key(`, cero `localStorage.length`, cero `Object.keys(localStorage)`— y `_bkExportar`
saca los estudios y los medios de IndexedDB sin tocarlo. Si alguna vez se agrega un exportador que
sí lo recorra, **estas dos claves tienen que quedar excluidas**.
**TODO lo que viene del conector entra con `textContent`**: cero `innerHTML` nuevos, y la única
aparición en el diff es el comentario que lo declara. ⚠️ **EL APODO Y EL AET VAN ADEMÁS EN UN
`bdi`, Y ESO NO ES LO MISMO QUE ESCAPAR**: `textContent` impide que se **ejecute**, `bdi` impide
que se **lea al revés**. Con un *bidi override* sin cerrar, **la fila del equipo A se puede leer
con el nombre y la dirección del equipo B**, y ésa es justo la fila donde el médico decide
permitir o bloquear. El contrato dice que el conector rechaza esos caracteres, **pero validar no
es escapar** y una versión futura puede dejar de rechazarlos: el aislamiento va de este lado.
**«Copiar» lleva el valor en un atributo y el manejador por delegación**, nunca interpolado en un
`onclick` —ahí el escape no protege, porque el parser decodifica la entidad ANTES de compilar el
manejador—, y **el id del equipo se busca recorriendo y no con un selector armado por
concatenación**: lo da el conector, así que metido en un selector de atributo puede romperlo.
**Los colores van con las variables que EXISTEN**: `--green`, `--red` y `--amber`, cada una con su
respaldo. ⚠️ **`--ok` y `--bad` NO EXISTEN en esta app**, y escribirlas da el mismo defecto que
POP-B pagó con `--amber` y PANT-13 con `--card`.
⚠️ **UN DEFECTO REAL QUE DESTAPÓ LA SUITE Y LA LECTURA NO: esconder las partes que dependen del
conector BORRABA el marcado de «Ajustes».** Los otros dos bloques los pinta el JS entero, pero el
de ajustes es **estático** —sus dos campos, su botón y su renglón de avisos viven en el HTML—, así
que el `textContent = ''` se llevaba los campos del documento **para siempre**, con la tarjeta
visible y sin ellos, y **no volvían** porque el repintado los busca por id y no los crea.
**Se vio en el LOTE y no aislado**: TC-833 los perdía del censo y TC-840 reventaba con «Cannot set
properties of null», porque el que los borraba era el caso **ANTERIOR**. Es el mismo modo de falla
que PANT-30 pagó con el barrido de `-aviso` y el botón del aviso.
⚠️ **EL TERCER ENGANCHE DE REPINTADO NO TIENE REEMPLAZO, Y SE DECLARA.** Dos sí —el del cambio de
modo y el de mostrar Config—; el del cambio de pestaña era para el botón de la pestaña Imágenes, y
**CeiboLink no pone ningún control fuera de su tarjeta**, así que no hay una segunda superficie
que pueda desincronizarse. Queda su lápida, y TC-833 fija que hoy no hay nada afuera.
**Cobertura: TC-832 a TC-841**, los diez cayendo **0/10** contra `e9fb2d0` y **NINGUNO por
excepción**. ⚠️ **Y LA PRIMERA CORRIDA CAÍA POR `ReferenceError`, NUEVE VECES EL MISMO**: el
módulo no existe en ese árbol, así que el primer acceso lanzaba y **las condiciones de abajo
salían en falso sin haber medido nada** —y una excepción tapa a la siguiente—. Hoy los nueve
declaran como denominador que el árbol tenga el módulo, que es exactamente lo que PANT-37 tuvo que
deshacer en TC-827.
**SEIS casos de Orthanc decididos uno por uno, y ninguno borrado en silencio**: **TC-220**
(sucesor TC-838), **TC-221** (sucesor TC-833) y **TC-222** (sin sucesor: CeiboLink no lista
estudios) **RETIRADOS**; **TC-223 REESCRITO conservando su número** para cubrir los seis ayudantes
conservados y que la advertencia del `PatientID` siga en el archivo; **TC-230** (sucesor TC-833) y
**TC-231** (sucesor TC-841) **RETIRADOS**. Cada retiro deja su motivo y su sucesor **en el lugar
donde vivía el caso**. **TC-161 adaptado**: sus ids pasan de treinta a cuarenta y nueve y su lista
de secciones que no se pueden perder, de siete a ocho.
⚠️ **Y TC-223 ERA EL ÚNICO ROJO DOCUMENTADO DE LA SUITE —fallaba por la fecha— y AHORA PASA**: la
versión adaptada no depende de la fecha de hoy. **No es un rojo que se arregló en silencio**: está
declarado acá y en el commit.
**3/3 MUTACIONES MUERTAS**, en un worktree y **nunca** sobre el vivo, con el md5 del vivo
**idéntico** antes y después (`60ed9c1c`) y las tres anclas verificadas **ANTES** de correr: el
apodo como HTML mata TC-837 por **seis** condiciones, el token en un aviso mata TC-835 por **tres**
y el 401 que no borra el token mata TC-836 por **dos**.
**El conector FALSO es un servidor de verdad y no un `fetch` sustituido**, que es lo que hacían los
casos retirados: un `fetch` sustituido **no puede probar CORS**, ni el `Authorization` que viaja,
ni que el navegador trate un 404 distinto de un 503 — lo único que prueba es que la app llama a la
función que le pusimos. ⚠️ **Y su código y su token se generan AL AZAR en cada arranque**: la
primera versión los traía como constantes, y aunque eran valores inventados, **este repositorio es
público** y su regla es que no entra ningún token ni código de vinculación al código ni a las
pruebas.
**Línea base al cierre: suite 845/849**, en **DIECISÉIS** lotes cubriendo los **849 casos
distintos** —contados nombre por nombre con el patrón completo del id, **cero duplicados**—, en UNA
sola pasada sobre el árbol sellado, con los **849 ejecutados**, el md5 de `index.html` **idéntico**
antes y después (`60ed9c1c`) y el pendrive `DISK_IMG` verificado **dieciocho** veces. Los rojos son
**TC-376, TC-390 y TC-406**, tres de los cuatro de siempre —**TC-223, el cuarto, pasó a verde**—,
más **TC-753**, que tenía razón: `CLAUDE.md` todavía publicaba el sello anterior. **Ningún rojo
nuevo atribuible a la tanda**, y **los diez casos nuevos y los dos adaptados en verde**. **TC-551
y TC-557, los dos intermitentes declarados, salieron verdes.**
⚠️ **DOS COSAS CAMBIARON DESPUÉS DE ESA PASADA, Y SE DECLARAN EN VEZ DE INFORMAR UN NÚMERO QUE NO
CORRESPONDE.** (1) `CLAUDE.md` y los documentos de esta tanda se escribieron después, así que
**TC-753 se volvió a correr y quedó VERDE**: el estado real es **846/849**, con los tres rojos de
siempre y nada más. Ninguno de esos archivos es `index.html`, cuyo md5 sigue siendo el que la
suite midió. (2) El conector falso pasó a generar su código y su token **al azar** después de la
pasada —por la regla del repositorio público—, así que **se rehizo su lote entero, el 16, y dio
24/24**. Lo que NO se rehizo es la pasada completa: `index.html` no cambió, y el único archivo que
se movió sólo lo usan los diez casos de esta tanda.
**Semgrep 126 WARNING / 0 ERROR**, **un** aviso sobre la línea base de 125, identificado por diff
de hallazgos entre los dos árboles: es `ceibo-hardcoded-generic-secret` sobre
`var CLNK_TOKEN = 'ett_ceibolink_token'`, y es un **falso positivo** —la regla empareja porque el
nombre dice «TOKEN» y recibe una cadena, pero la cadena es **el nombre de la clave** y no el
token—. Queda declarado en **EC1-j**; renombrar la constante lo silenciaría, al precio de volver a
sellar y rehacer la suite.
**Sin huérfanos nuevos.** **17 bloques de JS inline y todos parsean.** **CELULAR: 59 hallazgos a
360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta, medida con el mismo script
en los dos árboles y con la máquina sola.
Lo declarado, en **EC1-a** a **EC1-j**; el mapa, en `docs/mapa/ceibolink-panel.md`.

**La tanda PANT-37 (2026-11-11) — el «What if» de la estenosis aórtica.** SEIS commits. Sello
**`v20261111-1450`**, md5 **`3f5893e7`**. La tarjeta de **estenosis aórtica de la vista 2D** gana un botón
**«What if»** con su ⓘ, que se pinta de **azul** sólo cuando la estenosis es **discordante** y
abre un panel flotante que simula qué pasaría si el flujo aumentara. Lo que mueve es **el dibujo
2D y su propio panel**: no escribe un campo, no guarda nada y no toca el informe, el PDF, el PPT
ni el Excel.
⚠️ **CUATRO HIPÓTESIS DE LA ORDEN RESULTARON FALSAS, las cuatro medidas en el inventario del
commit 1 y ninguna «arreglada» inventando.** (1) **El dibujo 2D no tiene aorta ni chorro aórtico
anterógrado**: `updJet` dibuja **tres** chorros y los tres son de **regurgitación**, y por debajo
del velo aórtico —cuyas bisagras están en `y≈171-178` y sus puntas en `y≈188-191`— lo dibujado es
la **aurícula izquierda**; un chorro anterógrado de 20 unidades cae en la **aurícula derecha**.
En su lugar la Vmax simulada va como **rótulo dentro del lienzo**, con halo, más el chip «Dibujo
según What if». (2) **No tiene frecuencia del paciente**: `S.dur` nace en **2,6 s** y nadie la
escribe nunca. (3) **No hay ningún panel arrastrable** en la app que sirviera de patrón —lo
arrastrable son lienzos que giran un 3D—, así que el arrastre se portó de la demo. (4) **«Siempre
visible» es cierto DENTRO de su tarjeta**, y la tarjeta sólo existe con la pastilla prendida o con
veredicto protésico.
⚠️ **Y UNA PRECISIÓN QUE ORDENÓ LA TANDA ENTERA:** la tarjeta que la demo aprobada refleja es el
`<li>` de la columna «Estenosis» de la **vista 2D**, no una tarjeta del formulario de Válvulas.
**Ningún corte se retipea**: la situación la decide `eaGradoCalculado()`, que ya devuelve `gVel`,
`gGrad` y `gAva`, y los cortes de las gráficas y de las dos líneas de lectura salen de
`EA_BANDAS.gmedSevMin`, de la banda `moderada` de `EA_BANDAS.vmax` y de `AVA_SEVERA_MAX`.
⚠️ **EL GRADIENTE PUEDE SER `null` ESTANDO CARGADO** —por debajo de `gmedModMin` esa función se
abstiene—, así que la condición va con `gGrad !== 'severa'`: con `=== 'moderada'`, una estenosis
de 0,8 cm² y gradiente de 12 mmHg —el bajo flujo más claro que hay— se leería como **concordante**.
Lo fija la mutación 10.
⚠️ **LA SIMULACIÓN ENTRA ENTRE `v2dEstado()` Y `S`, NUNCA DENTRO DE `v2dEstado()`**, que alimenta
también las tarjetas y la tabla de cavidades. **Y lo que entra son RAZONES y no valores
absolutos**, lo que da una propiedad medible: con el panel abierto y **nada movido** las dos
razones valen 1 y el **dibujo es idéntico al real**, verificado por el atributo `d` de sus dos
trazos a una fase fija.
**Medido con el área fija:** al duplicar el volumen sistólico el flujo se duplica **exacto**
(180 → 360 mL/s), el gradiente se **cuadruplica** exacto (25 → 100 mmHg) y la Vmax se **duplica**
exacta (3,2 → 6,4 m/s), con el área, el área indexada y el DVI sin moverse. **La frecuencia no
entra en el flujo** —el flujo es el de la eyección—, pero sí mueve el latido del dibujo y la línea
de lectura, la única que pasa a L/min (4,4 a 65 lpm, 7,5 a 110).
**La ley del área que se abre es una función PURA expuesta** —`wiAreaEn(a0, m, q0, q)`— y se
**prueba sola** con el par publicado de la guía europea de eco de estrés: área **0,79 → 1,22 cm²**
con flujo **183 → 370 mL/s** implica una pendiente de **0,2299** cm² por cada 100 mL/s y un área
proyectada a 250 mL/s de **0,9441 → 0,94 cm²**, que es el número que la orden pide; la misma
función reproduce el par de origen y sus dos topes (0,15 y 2,50).
**El tope del volumen sistólico es VDF − 2 mL**, el margen mínimo para que el ventrículo del
dibujo no se cierre a un punto: con VDF 120 el deslizador topa en **118** y en **98 %** en modo
FEVI, y el volumen simulado **nunca pasa del VDF**.
**Los dos SUPUESTOS** —0,30 s y 70 lpm— aparecen sólo si el estudio no trae el dato, van rotulados
«supuesto» y **no se guardan**: editar el tiempo de eyección a 400 ms mueve el flujo de 180 a 135
mL/s y `tango_te` y `ao_fc` siguen **vacíos**.
**Las TRES restituciones** —la ✕, «Volver a lo medido» y «Nuevo estudio»— devuelven el dibujo
real, las tres por el mismo camino y colgadas de `v2dCerrar`, que es el embudo de las cuatro
puertas de la vista 2D.

**Cobertura: TC-825 a TC-831**, los siete cayendo contra `f1412a2` por **74 condiciones** y
**CERO por excepción** —todo acceso va por un ayudante con guarda que devuelve una forma vacía y
no `null`—, con **TC-471**, **TC-500** y **TC-502** adaptados. Medido en un worktree con el
**mismo** archivo de casos y sólo el `index.html` distinto: **10/10 en el árbol vivo y 1/10 en el
anterior**, y el único que pasa en los dos es **TC-502**, que es una adaptación de un caso viejo
y no un caso de esta tanda.
⚠️ **Y ESO HUBO QUE VERIFICARLO CON EL ARCHIVO DE CASOS FINAL, PORQUE LA CORRIDA GUARDADA ERA DE
UNA VERSIÓN ANTERIOR Y TC-827 TODAVÍA CAÍA POR EXCEPCIÓN.** Le quedaban **tres** accesos pelados
fuera de los ayudantes —el deslizador de volumen leído para sacarle su mínimo y su máximo, el
**padre** del campo supuesto y la tarjeta del globo—, y contra el árbol anterior esos nodos no
existen: el `TypeError` cortaba **antes de medir nada** y el caso declaraba **cero** condiciones.
**No lo encontró el censo sino la corrida contra la línea base**, que es para lo que está, y el
primero de los tres tapaba al segundo y el segundo al tercero —una excepción esconde a la
siguiente—, así que lo que los cerró fue **barrer el bloque entero** buscando el patrón en vez
de perseguirlos de a uno.
⚠️ **Y al arreglarlo, el acento grave dentro de mi propio comentario**, por **decimoctava** tanda
seguida, con la agravante que PANT-31 dejó escrita: lo que quedaba era JS **válido**, así que
`node --check` **pasó**. Lo cazó `check_backticks.py`.
⚠️ **TC-502 SALÍA VERDE AISLADO Y ROJO EN LA SUITE, y la causa es de lote**: su censo de
globos contaba los `[data-vinfo]` de toda la página, así que el globo nuevo entraba o no según
si un caso anterior había dejado abierta la vista 2D. Hoy saltea los que viven dentro de
`#v2d-ov`, y el conteo del registro —**142 → 143** con la clave `wi-aplica` exigida por
nombre— vive en **TC-825 (A5b)**, que además declara que esa clave está en `VINFO` y **no** en
`VINFO_REF`.
**41/41 MUTACIONES DIRIGIDAS MUERTAS** en **5,9 min**, en un worktree y **nunca** sobre el vivo,
con el md5 del vivo **idéntico** antes y después (`3f5893e7`), **cero sobrevivientes y cero que no
aplicaran**, y las 41 anclas verificadas **ANTES** de correr.
⚠️ **EL PRIMER BARRIDO DEJÓ SIETE SOBREVIVIENTES Y LOS SIETE ERAN HUECOS REALES**, cerrados con
condiciones nuevas y **no aflojando una mutación**: las **tres escenas de situación** que faltaban
—sólo-Vmax-severa, sólo-gradiente-severo y el gradiente de 12 mmHg con el operador abstenido—, la
regla de CSS del panel leída de `document.styleSheets`, y el `display` **computado** del panel
recién nacido y del panel cerrado.
⚠️ **Y LA MUTACIÓN 05 ERA EQUIVALENTE**: sacarle la clase `btn` al botón **no** le saca el piso de
44 px, porque ese piso lo pone la regla global `button, [role=button], .btn, … { min-height:44px }`
del archivo. Se reescribió para atacar el piso por estilo en línea, que es lo que la condición
mide de verdad.
**A/B contra `f1412a2`, con el PDF y el PPT generados de verdad: 121 escenas, 148.572 claves y
55.297 celdas de Excel, con CERO diferencias de superficie firmada** —informe en los tres estilos,
EN SUMA, las **457** columnas clave por clave, los campos, el Laboratorio, el PDF en sus seis
plantillas y el PPT—. **Las 484 de pantalla son TRES hechos y no cuatro claves**, contados uno por
uno: el globo nuevo, que se cuenta **dos veces** (`_vinfoN` **142 → 143** en las 121 y
`_p9_denom.nGlobos` **142 → 143**, su única clave que cambia), y el rótulo de Vmax del dibujo,
que suma **exactamente 61 caracteres a la firma del SVG en las 121 escenas** (`_v2dFirma` y
`_v2dFirmaN`, delta constante). **Ninguna otra clave difiere.**
**CHROME Y WEBKIT COINCIDEN EN LOS VEINTE CRUCES** (dos motores × 1440, 1280, 1000, 768 y 390 px ×
dos temas **reales**, puestos por `ett_theme` + `loadTheme()` y **devueltos** por la sonda: diez
«día» y diez «noche»), con **UNA sola firma de valores** sobre todo lo que se mide: el botón en
**44 px de alto** y **azul** en los veinte —`rgb(47,111,224)` de día y `rgb(79,142,247)` de noche,
que es el azul de cada tema—, la situación **discordante** con su oración idéntica, el panel
**flotante** a 1440, 1280 y 1000 px y **en el flujo** a 768 y 390, **dentro de la pantalla** en los
veinte, de **300 / 300 / 284 / 714 / 336** px de ancho, **TAPA 0** del dibujo en los veinte, sus
**siete** filas, sus **tres** gráficas con **22** nodos cada una y **cero** negros, **cero**
controles por debajo de 30 px con los seis llevando su área táctil de 44, **cero** textos
recortados, **cero** desplazamiento horizontal y **CERO errores de consola y de página en los dos
motores**.
⚠️ **LOS 284 PX DE 1000 SON EL ARREGLO, NO UN DEFECTO**: ahí el panel **se angosta** al hueco que
le queda a su derecha en vez de correrse sobre el dibujo (**P37-f**).
⚠️ **La única diferencia entre motores es de métrica de fuente**: el botón mide **68 px en Chrome
y 70 en WebKit**. **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.
**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **Excel 457** y
**cero campos guardados nuevos**. **17 de 19** bloques de JS inline parsean. **CELULAR: 59
hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta, medida con el
**mismo script en los dos árboles** y con la máquina sola.
**Línea base al cierre: suite 836/844**, en **DIECISÉIS** lotes cubriendo los **844 casos
distintos** —contados nombre por nombre con el patrón **completo** del id, **cero duplicados**—,
en UNA sola pasada sobre el árbol sellado, con los **844 ejecutados**, el md5 de `index.html`
**idéntico** antes y después (`3f5893e7`) y el pendrive `DISK_IMG` verificado **dieciocho** veces:
al abrir, en cada uno de los dieciséis lotes y al cerrar. Los rojos son **TC-223, TC-376, TC-390 y
TC-406**, los cuatro de siempre; **TC-358, TC-551 y TC-557**, los tres intermitentes que la orden
declara; y **TC-233**, que **no está en ninguna lista** y quedó caracterizado y declarado en
**P37-j**. **Ningún rojo nuevo atribuible a la tanda**, y **los siete casos nuevos y los tres
adaptados en verde**.
⚠️ **ESTA ES LA SEGUNDA PASADA LIMPIA, Y LA HUBO QUE REHACER PORQUE EL ARCHIVO DE CASOS CAMBIÓ
DESPUÉS DE LA PRIMERA**: los tres accesos pelados de TC-827 y la tarjeta de TC-826 se cerraron
**después** de aquella corrida, y esta casa no informa un número de una pasada hecha con un
archivo de casos anterior.
⚠️ **Y LAS DOS PASADAS NO TIENEN LOS MISMOS ROJOS, que es lo que hay que mirar y no el total**:
la primera dio **838/844** con **TC-502** —que era mío, salía verde aislado y rojo en su lote, y
hoy está adaptado y verde— y con **TC-551 verde**; la segunda da 836 con TC-551 y TC-233 rojos.
Los cuatro de siempre y los siete casos nuevos se comportan igual en las dos.
Lo declarado, en **P37-a** a **P37-j**; el mapa, en `docs/mapa/pant37-what-if.md`; el inventario,
en `docs/INVENTARIO_P37.md`; las fichas, en `docs/mapa/tests-fichas-825.md`; la guía manual, en
`docs/GUIA_PRUEBA_PANT37.md` (**10** pasos).

**La tanda PANT-36 (2026-11-11) — «Asociaciones y síndromes» y los quince resúmenes de
congénitas.** DIEZ commits. Sello **`v20261111-0442`**, md5 **`44207a10`**. Referencias →
Cardiopatía congénita gana **(A)** una **tercera entrada**, «🔗 Asociaciones y síndromes», debajo
de «Anomalías coronarias», con dos tablas —**nueve síndromes con cardiopatía** y **trece
asociaciones entre cardiopatías sin síndrome**—, y **(B)** **quince resúmenes por patología**
dentro de `ref-congenitas`, debajo de los cuatro renglones que esa ficha ya tenía, que quedan
intactos. **Nada de esto llega al papel.**
⚠️ **«PESTAÑA NUEVA» QUIERE DECIR ENTRADA, y la hipótesis de la orden es falsa en su letra**:
Referencias tiene **nueve** subpestañas y «Cardiopatía congénita» **es una de ellas**, así que lo
que vive debajo de una entrada es otra **entrada** del mismo panel. Es el vocabulario que PANT-25
fijó. Los números que se mueven son el censo de entradas (**40 → 41**), el índice del buscador
(**38 → 39**) y `REF_SUBTAB.congenitas` (**2 → 3**).
**El texto no se retipea**: las dos tablas salen de `scripts/_gen_p36tablas.py` y los quince
resúmenes de `scripts/_gen_p36resumenes.py`, donde la especificación del médico y la fuente de
cada viñeta viven **una sola vez**; de ahí salen el marcado **y** el documento de control.
`_probe_p36asoc.mjs` compara **celda por celda, carácter por carácter**: **cero diferencias** en
los dos rótulos, los ocho encabezados, las 22 filas y las **101 celdas**, con las 22 primeras
celdas en 700.
**Y el marcado del archivo es, byte por byte, el que los generadores emiten**: verificado al
cerrar, el bloque de las dos tablas y el de los quince resúmenes están en `index.html` **tal
cual** salen de sus dos scripts, y `docs/CONTROL_CONGENITAS_P36.md` es idéntico a lo que el
generador imprime. Así no puede haber una edición a mano que el documento de control no refleje.
**La entrada no agrega un campo ni una columna, por construcción**: lo que entra son `div`,
`table`, `tr`, `td` y `th` —**cero** `input`, `select` y `textarea`, que es lo que el censo
recorre—, y el **único id nuevo de toda la tanda es `ref-asoc`**, que no termina en `-aviso`.
**El celular va por el patrón MEDIDO de PANT-25 en `ref-tumores`**: envoltorio `overflow-x:auto`
con la tabla en `min-width` (900 y 700 px). A 390 px los envoltorios desplazan **572** y **372**
px **dentro de sí mismos** y el documento **0**; a 768, **194** y 0; a 1000, **122** y 0; a 1280 y
1440, ninguno lo necesita.
⚠️ **LA PRIMERA CORRIDA DE ESA SONDA MIDIÓ SOBRE UN DENOMINADOR VACÍO**: Referencias muestra
**un** panel a la vez y el arnés abría la pestaña pero no la **subpestaña**, así que la entrada no
tenía geometría y el desplazamiento daba **0 en los cinco anchos** — que se lee igual que «no
desborda». Hoy la sonda llama a `refSubTab('congenitas')` en cada medición.
**El molde de los resúmenes es el MEDIDO en la TAREA 0 sobre `ref-miocard`**: título de 12 px en
700 y `--accent2` con 6 px de margen abajo, cuerpo de 12 px con interlineado 1,8 y viñetas
`• <b>Rótulo:</b> texto`, **sin línea de fuente**. **El techo es 849 caracteres y 7 viñetas**, el
de la amiloidosis. ⚠️ **CINCO resúmenes se escribieron pasados y se acortaron SIN perder un solo
número medido** —Marfan 1.124, TGA 955, CoAo 907, CVPA 904 y Eisenmenger 890—: lo que salió fueron
palabras. El más largo hoy es Marfan con **848** de 849.
**Las fuentes, leídas EN IMAGEN a 200 ppp o más**: catorce resúmenes salen de la **ACC/AHA 2025**
(diecisiete hojas, folios e149 a e208) y **uno solo** —Marfan/EHAT— de la **ESC 2020 inglesa**
(hojas 43 y 44, folios 605 y 606), porque la americana **se excluye a sí misma** de ese tema
(hoja 11, folio e125). Las dos reglas de folio, comprobadas en **ocho** y **cinco** hojas.
⚠️ **Y LA IMAGEN CAMBIÓ UN NÚMERO**: el texto extraído de la ESC devuelve **«(2030%)»** donde la
hoja imprime **«(20–30%)»** — el guion del rango se pierde en la extracción. Es exactamente la
razón por la que la orden exige leer los números en imagen.
**De las DIECINUEVE secciones de `_CC_SECS` se escribieron QUINCE**: `mch` y `mca` ya tienen
resumen en `ref-miocard`, `fop` ya tiene ficha propia, y la **ventana aortopulmonar quedó afuera
por falta de fuente** —la americana la nombra **una vez** y de pasada (folio e122) y la europea
**ninguna**—, que es lo que B3 manda. Declarado en **P36-a**.
**A/B del papel contra `f9b5812`, con el PDF y el PPT generados de verdad: 121 escenas, 148.572
claves y 55.297 celdas de Excel, con CERO diferencias de superficie firmada Y de pantalla.** Su
cero de pantalla es un **control negativo declarado**: ese arnés no abre Referencias.
**NINGUNA OTRA FICHA SE MOVIÓ, medido carácter por carácter** con las **41** entradas abiertas y
su subpestaña activa: **39 de las 40** idénticas, ninguna perdida, y la única que cambia es
`ref-congenitas` (**287 → 11.878** caracteres). **El clon del globo ⓘ `otr-rac` sigue en 478
caracteres con el texto idéntico**, porque lo nuevo vive en una entrada **hermana**.
**42/42 MUTACIONES DIRIGIDAS MUERTAS** en **1,5 min**, en un worktree y **nunca** sobre el vivo,
con el md5 del vivo idéntico antes y después y las **42 anclas verificadas ANTES** de correr.
**Ninguna sobrevivió al primer barrido.** ⚠️ Dos anclas no aplicaban y las dos eran mías: la línea
del cuerpo de un resumen es **idéntica en los quince** —es el molde—, y los comentarios del
barrido se escribieron con `/* */`, que **en Python no es un comentario** (la trampa de PANT-20).
**Cobertura: TC-821 a TC-824**, los cuatro cayendo contra `f9b5812` por **31 condiciones y NINGUNA
por excepción**, con **CINCO** casos adaptados: TC-502 (tres condiciones), TC-509 (una), **TC-761
(dos), TC-763 (una) y TC-817 (dos)**.
⚠️ **Y ESOS TRES ÚLTIMOS LOS DESTAPÓ LA CORRIDA COMPLETA, NO EL CENSO**: cuentan las mismas
entradas de Referencias con otros nombres de variable, así que el censo que hice buscando
`REF_SUBTAB` y `_refIndiceArmar` no los encontró. Es el modo de falla que este archivo ya
documenta una decena de veces. De paso, **dos de ellos tenían el rótulo desactualizado desde
PANT-28** —decían «CUARENTA Y TRES» y «CUARENTA Y UNA» mientras la condición ya exigía 40 y 38—,
y se corrigió también el rótulo. **Los cinco adaptados caen 0/5 contra `f9b5812`**, que es lo
que confirma que siguen discriminando.
⚠️ **LA PRIMERA VERSIÓN DE TC-822 CAÍA POR EXCEPCIÓN**: contra el árbol anterior la entrada no
existe y un acceso pelado tira `TypeError` **antes** de medir nada. Hoy todo acceso va por un
ayudante con guarda y el caso cae por **doce** condiciones.
⚠️ **Y LA LISTA DE CASOS SE CUENTA CON EL PATRÓN COMPLETO DEL ID**: la suite tiene **822** casos
`TC-<número>` **más quince `TC-GR-nn`**, o sea **837** distintos. Contar sólo los numéricos deja
**quince casos sin ejecutar** y el total parece cerrar.
**CHROME Y WEBKIT COINCIDEN EN LOS VEINTE CRUCES** (dos motores × 1440, 1280, 1000, 768 y 390 px
× dos temas **reales**, diez «día» y diez «noche», con el tema devuelto por la sonda), con **UNA
sola firma de valores** sobre veinte magnitudes a la vez: las tres entradas en su orden, **dos**
tablas de **10 y 14** filas y **5 y 3** columnas, las **22 de 22** primeras celdas en negrita,
**cero** negros, **cero** controles, **cero** cursivas, **31** hijos y **15** resúmenes con
máximo **848** caracteres y **7** viñetas, **cero** fuera del molde, **cero** invisibles, **cero**
textos recortados, **cero** desplazamiento horizontal y **CERO errores de consola y de página en
los dos motores**.
⚠️ **LA ÚNICA DIFERENCIA ENTRE MOTORES ERA DE SERIALIZACIÓN Y LA LEÍ MAL LA PRIMERA VEZ**: el
mismo interlineado de 1,8 sobre 12 px se computa **«21.6px» en Chrome y «21.599998px» en
WebKit**, así que una comparación de **cadena** daba los quince resúmenes «fuera del molde» en
WebKit y ninguno en Chrome. Se midió antes de creerle; hoy la sonda compara el **número**.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.
**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta. **Sin huérfanos nuevos.** **Excel 457** y
**1010 campos**, idénticos. **17 de 19** bloques de JS inline parsean. **CELULAR: 59 hallazgos a
360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta.
**Línea base al cierre: suite 830/837**, en **DIECISÉIS** lotes cubriendo los **837 casos
distintos** —contados nombre por nombre con el patrón **completo** del id, **cero duplicados**—,
en UNA sola pasada sobre el árbol sellado, con los **837 ejecutados**, el md5 de `index.html`
**idéntico** antes y después (`44207a10`) y el pendrive `DISK_IMG` verificado **dieciocho** veces:
al abrir, en cada uno de los dieciséis lotes y al cerrar. Los rojos son **TC-223, TC-376, TC-390 y
TC-406**, los cuatro de siempre, más **TC-358, TC-551 y TC-557**, los tres intermitentes que la
orden declara. **Ningún rojo nuevo.**
⚠️ **Y LA PRIMERA PASADA DIO 829/837 CON TRES ROJOS MÁS, LOS TRES MÍOS**: TC-761, TC-763 y
TC-817. Están adaptados y la cifra de arriba sale de la pasada **LIMPIA**, con el archivo de casos
final: una tanda no puede informar un número de una pasada hecha con un archivo de casos
anterior.
⚠️ **LOS TRES INTERMITENTES SE CARACTERIZARON COMO MANDA ESTA CASA, Y LOS TRES PASAN SOLOS**:
corrido **cada uno por su cuenta**, TC-358, TC-551 y TC-557 dan **1/1**; corridos **los tres
juntos**, tres veces, dan **2/3, 3/3 y 3/3**. O sea que son sensibles al lote y no a esta tanda,
que es exactamente lo que su propia declaración describe.
Lo declarado, en **P36-a** a **P36-e**; el mapa, en
`docs/mapa/pant36-asociaciones-resumenes.md`; el inventario, en `docs/INVENTARIO_P36.md`; la
trazabilidad de las **96** viñetas, en `docs/CONTROL_CONGENITAS_P36.md` (**62** leídas en imagen);
las fichas, en `docs/mapa/tests-fichas-821.md`; la guía manual, en
`docs/GUIA_PRUEBA_PANT36.md` (**10** pasos).

**La tanda PANT-34 (2026-11-11) — las NUEVE vistas de angiografía con su rótulo, el selector de
ARTERIA y el esquema de ANOMALÍAS CORONARIAS en Referencias.** OCHO commits. Sello
**`v20261111-0030`**, md5 **`2ed17cab`**. El médico pidió tres cosas y ninguna llega al papel: la
lista de vistas del 3D de Contractilidad pasa de **seis a nueve**, el botón **deja de cambiar de
título** y la vista elegida se dice con un **rótulo dentro del cuadro**; la primera fila del panel
gana un segundo desplegable, **«Arteria»**; y la ficha de anomalías coronarias deja de ser cuatro
viñetas y pasa a ser **un texto corrido con casillas dentro de las frases** que dibujan un esquema
al costado.
⚠️ **DOS HIPÓTESIS DE LA ORDEN RESULTARON FALSAS, Y LAS DOS CAMBIARON EL DISEÑO DE LA PARTE B.**
La primera: **el globo ⓘ `otr-rac` clona los dos primeros hijos de la ficha** —los que no llevan
`data-ref-solo`—, así que reemplazar «el contenido actual» la habría cambiado, y la orden manda
dejarla **idéntica carácter por carácter**. Lo que se reemplazó es el **cuerpo propio**, los hijos
3 y 4 de PANT-29, y el esquema entra con la misma marca: el clon sigue dando **478 = 478**
caracteres, y de las **40** fichas de Referencias **39 son idénticas**. La segunda:
**`position:sticky` NO puede funcionar ahí**, porque la `.card` que envuelve la ficha es
`overflow:hidden` en los **dos** ejes y se vuelve el antecesor de desplazamiento más cercano, así
que un sticky adentro no se activa nunca — el cuadro va estático al costado. Y una tercera, menor:
en Referencias **no había ni una casilla de verificación**, así que no hubo patrón previo que
copiar.
**Las nueve vistas, con el giro INTERNO y ni un grado en pantalla.** `LV3D_CORO_VISTAS` pasa a ser
el **dueño único del nombre**: de esa tabla salen el texto de los nueve botones y el rótulo del
cuadro, así que la lista y el dibujo no pueden nombrar la misma vista de dos formas —lo fija
TC-813 (A4)—. Tres son nuevas y **cinco de las seis viejas cambiaron de ángulo**, a pedido.
**La convención alcanzó y no hubo que adaptar nada**: el vector de cámara es
`d = [sin(a)·cos(b), sin(b), cos(a)·cos(b)]`, así que «de frente» es `a:0`, «lateral izquierda de
90°» es `a:90` —base válida, sin degenerar— y «sin angulación» es `b:0`.
**El título es siempre «Vista de angiografía»** —hasta PANT-33 pasaba a decir «Vista: OAD
caudal»— y lo que dice cuál está puesta son la **tilde** de la lista y el **rótulo** del cuadro, en
el rincón **derecho** de abajo, a la misma altura que la brújula y del lado opuesto. Medido antes
de escribirlo: ese rincón tenía **cero** píxeles con tinta contra los 904 del de la brújula. Va
después del bucle de polígonos, **no entra en `polis`** y no cambia un solo movimiento del 3D;
lleva **halo**, así que se lee en los dos temas y en modo angiografía —**413** píxeles de tinta en
el claro, **410** en el oscuro y **213** que no son el fondo en angiografía—.
**El selector de arteria lee el dueño que la dominancia YA resolvió**: la derecha es `g === 'CD'`
y la izquierda es todo lo demás. Con una segunda lista de reparto, el día que la dominancia mueva
una rama el selector y el dibujo dirían cosas distintas. **Se filtra la DEFINICIÓN y no el
dibujo**, que es lo que hace que lo que no se dibuja desaparezca completo —el trazo, su **letra** y
su **tramo gris**—. Medido en las nueve combinaciones: con dominancia derecha **20 / 12 / 8**
arterias y `CD,Cx,D,DA,DP,MO,PL` / `Cx,D,DA,MO` / `CD,DP,PL`; codominante **19 / 13 / 6**, con la
PL del lado izquierdo; izquierda **19 / 17 / 2**. Los segmentos caen de **1.298 a 748 y a 550**.
Y **no toca** el estado de contractilidad, el texto de hallazgos, la leyenda ni el bloque
«Arterias posiblemente involucradas»; tocar un territorio **no lo mueve**; sobrevive al cambio de
vista y de dominancia, y **apagar «Coronarias» lo devuelve a «Todas»** sin reiniciar la dominancia.
⚠️ **LOS DOS DESPLEGABLES COMPARTEN LA FILA CON `flex:1 1 0` Y NO CON UNA BASE EN PÍXELES**: la
columna mide **150 px** a 1440 y a 1000, así que con una base de 96 px los dos botones se irían a
líneas distintas justo en el ancho de escritorio, que es donde la orden los quiere juntos. Medido
en cinco anchos: **73 / 73 / 73 / 336 / 147 px**, los dos de 44 px de alto, cero texto recortado y
cero desplazamiento. **El panel sigue teniendo TRES filas.**
**El esquema, por construcción y no por cuidado.** Los textos son los que el médico aprobó y se
**generaron** desde la especificación con un script, no se retipearon. El motor dibuja con
`createElementNS` y **no con `innerHTML`**, con splines Catmull-Rom convertidas a Bézier que pasan
por los puntos dados. **Las dieciocho casillas van SIN `id`**, y eso es lo que las deja fuera de
los tres mecanismos del censo: `limpiarCampos` recorre `input[id]` y les escribe el `checked`
guardado, así que una casilla con `id` **se destildaría sola en «Nuevo estudio» dejando el dibujo
puesto sin su casilla**. El cuadro se oculta **con una clase** y no con `hidden`, que es la lección
de PANT-30.
⚠️ **EL COLOR VA POR UNA REGLA DE CSS Y NO COMO `var()` EN UN ATRIBUTO**, que es la trampa que
POP-B pagó con `--amber` y PANT-13 con `--card`: ahí es inválido en tiempo de cómputo y cae en el
negro heredado. Por una regla sí resuelve **y además sigue al tema solo**. Medido en los cinco
esquemas y en los dos temas: **cero** trazos y **cero** rellenos en negro, con **dos paletas sin un
solo color en común**, **cero** rótulos fuera del lienzo de 400 × 360 y **cero** rótulos encimados.
**La parte D es sólo medición y el comportamiento de la captura NO se tocó.** Medido sobre el PNG
de verdad: el rótulo **sale** —641 píxeles de tinta con una vista y cero sin ella—, la captura
**respeta** el selector —tres PNG distintos y volver a «Todas» devuelve el mismo hash—, no tapa
nada —la banda del pie da **3.930** idénticos en las seis escenas— y es legible —paleta fija blanca
y escala 2—. No es un defecto: queda en **P34-d**.
**Cobertura: TC-813 a TC-820**, los ocho cayendo **0/8** contra `31399ad` por **64 condiciones y
NINGUNA por excepción**, con **TC-779, TC-783 y TC-784 adaptados** (TC-784 con su **(B2)
INVERTIDA**, que es el día que ese caso anunciaba).
**44/44 MUTACIONES DIRIGIDAS MUERTAS** en 57,5 min, en worktree y **nunca** sobre el vivo, con
el md5 del vivo idéntico antes y después y las 44 anclas verificadas **antes** de correr.
⚠️ **EL PRIMER BARRIDO DEJÓ CUATRO SOBREVIVIENTES Y LAS CUATRO ERAN DE MI LADO, NO DE LA APP**:
el rótulo sin restituir el contexto —que **nada** veía, porque el ciclo de prender y apagar de
TC-783 no elige vista—; el rótulo de la aorta al centro, **equivalente** para la condición de
solapes porque ahí tampoco se encima con los senos; el tema claro perdiendo **una** de sus nueve
variables, que la condición «las dos listas son distintas» no podía ver; y el pie con
`display:none`, que `textContent` no distingue — el agujero que TC-779 ya documenta.
⚠️ **Y LA RESTITUCIÓN DEL CONTEXTO NO SE PUEDE MEDIR POR IDEMPOTENCIA, que fue el primer intento y
la mutación TAMBIÉN lo sobrevivió: la fuga es ESTABLE.** Una vez que el `textAlign` queda puesto,
**todos** los cuadros dibujan la brújula igual de corrida, así que dos repintados seguidos dan el
mismo píxel. Lo que discrimina es el **estado del contexto después de pintar**.
**A/B contra `31399ad`, con el PDF y el PPT generados de verdad en las 121 escenas: CERO
diferencias de superficie firmada Y de pantalla**, sobre **148.572 claves comparadas** y **55.297
celdas de Excel**, con **Excel 457** en los dos árboles y el **juego de claves de campos idéntico
en las 121** —o sea cero campos guardados nuevos— y cero errores de página en los dos lados. Su
cero de pantalla es un **control negativo declarado**: ese arnés no abre el panel de Coronarias,
no elige vista, no toca el selector ni abre la ficha de Referencias. Lo que prueba la tanda son
las siete sondas propias y TC-813 a TC-820.
**Con «Coronarias» APAGADO el 3D es IDÉNTICO A HEAD, píxel a píxel**: el lienzo da el mismo hash
que la línea base (**`1c7500fc`**), y **con «Coronarias» prendido sin tocar vista ni selector,
también** (**`16dedac`**). Las tres opciones del selector dan tres dibujos distintos y el viaje de
ida y vuelta vuelve al mismo hash.
**CHROME Y WEBKIT COINCIDEN EN LOS VEINTE CRUCES** (dos motores × 1440, 1280, 1000, 768 y 390 px
× dos temas), con **UNA sola combinación de valores**: las **NUEVE** vistas con «Modo
angiografía», el título **«Vista de angiografía»** en los veinte, el botón **«Arteria»** con su
título fijo en la **misma fila**, **OCHO** botones de 44 px con **cero** por debajo, el rótulo con
tinta en su rincón (409 a 413) y la brújula en el suyo (889 a 910), los tres lados dando
`CD,DP,PL` / `Cx,D,DA,MO` / las siete, la ficha con sus **cuatro** hijos, **cinco** apartados,
**dieciocho** casillas, **cero** con `id`, **cero** tildadas y los cinco cuadros ocultos, el
esquema en **fila** a 1440, 1280, 1000 y 768 px y en **columna** a 390 —ahí el cuadro **debajo** y
en 300 px—, **cero** solapes, **cero** rótulos fuera del lienzo, **cero** negros, **cero**
desplazamiento horizontal, **cero** textos recortados y **CERO errores de consola y de página en
los dos motores**.
⚠️ **LA ÚNICA DIFERENCIA ENTRE MOTORES ES DE MÉTRICA DE FUENTE, y está medida sin redondeo**: la
zona táctil de la casilla del **título** mide **24,00 px en Chrome y 23,31 en WebKit** —0,69 px
corta—, mientras las de las frases dan **25,00** y **24,31**. Es el ascenso más descenso de 11 px
en cada motor, y WebKit de Playwright **no es Safari**; la app corre en Chrome. La etiqueta entera
sigue respondiendo al toque, y mide de 114 a 1.151 px de ancho. Queda declarado en **P34-b**: se
cierra con un píxel más de relleno, al precio de volver a sellar.
**CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta,
medido con la máquina sola.
⚠️ **Y UNA COSA QUE HICE MAL: la primera medición del celular corrió EN PARALELO con los dos
motores**, que es la lección (7) de la orden. Dio la misma cifra, pero una medición que compite por
la máquina no se informa: la de arriba es la de la corrida limpia.

**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** El diff son **711 líneas agregadas y 26 quitadas** en `index.html`, medido con
`git diff --numstat` contra `31399ad`, de las que **646** no son comentario, con **cero**
`innerHTML`, `eval(` y `new Function` nuevos —las dos apariciones de `innerHTML` en el diff son el
comentario que declara que no se usó ninguno— y cero claves ni contraseñas. **DOS ids nuevos**,
`lv3d-coro-lista-art` y `rac-root`, ninguno terminando en `-aviso` ni cayendo en ninguno de los
**21** barridos por sufijo o prefijo del archivo; **diez líneas de `<input>` nuevas con las
dieciocho casillas y CERO con `id`**. **17 bloques de JS inline parsean.**
⚠️ **UN HALLAZGO DE MÉTODO QUE ALCANZA A LAS TANDAS ANTERIORES: el tema de esta app NO es
`prefers-color-scheme`.** Es la clase `light-mode` que `loadTheme()` pone leyendo
`localStorage.ett_theme`. Dos sondas de esta tanda midieron **dos veces el tema oscuro** antes de
que lo cazara —los mismos colores en los dos lados, que se lee igual que un control negativo bien
hecho—, y **los cruces de «dos temas» de las sondas de dos motores de PANT-30 a PANT-33 tienen el
mismo defecto**, porque usan el `colorScheme` del contexto de Playwright. La sonda nueva siembra la
clave, llama a `loadTheme()` y **devuelve qué tema quedó puesto**.
⚠️ **Y POR TRIGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, verificado de
las dos formas que esta casa manda: `git show 31399ad:index.html` da **173.959** líneas,
**12.629.165** bytes y el md5 **`b3259e74`**, los tres idénticos a lo que el renglón decía, y el
sello del pie coincidía con el que `CLAUDE.md` publicaba.
**Línea base al cierre: suite 827/833**, en **DIECISÉIS** lotes cubriendo los **833 casos
distintos** —contados nombre por nombre, **cero duplicados**—, en UNA sola pasada sobre el árbol
sellado, con los **833 ejecutados**, el md5 de `index.html` **idéntico** antes y después
(`2ed17cab`) y el pendrive `DISK_IMG` verificado **dieciocho** veces: al abrir, en cada uno de los
dieciséis lotes y al cerrar. Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de
siempre, más **TC-358 y TC-557**, los dos intermitentes declarados, que pasan **3 de 3 corridos
aislados** —y corridos de a dos fallan 2 de 3, que es exactamente la sensibilidad que su propia
declaración describe—. **Ningún rojo nuevo.**
⚠️ **Y LA PRIMERA PASADA DIO 824/833 CON TRES ROJOS MÁS, Y DOS DE ELLOS ERAN MÍOS**: TC-551 —el
tercer intermitente declarado, que en la pasada limpia salió verde—, **TC-753** —que tenía razón:
`CLAUDE.md` seguía publicando el sello de PANT-33 mientras el pie ya traía el nuevo— y **TC-780**,
la adaptación que el censo no vio y la corrida completa sí. Los dos están corregidos y la cifra de
arriba sale de la pasada **LIMPIA**, con el archivo de casos final: una tanda no puede informar un
número de una pasada hecha con un archivo de casos anterior.
Lo declarado, en **P34-a** a **P34-e**; el mapa, en
`docs/mapa/pant34-vistas-selector-esquema.md`; el inventario, en `docs/INVENTARIO_P34.md`; las
fichas, en `docs/mapa/tests-fichas-813.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT34.md`
(**12** pasos).

**La tanda PANT-33 (2026-11-10) — el editor SOBRE LA HOJA, los dos documentos en blanco y el
encabezado.** OCHO commits. Sello **`v20261110-2022`**, md5 **`b3259e74`**. El médico probó
PANT-32 en la app y pidió otra cosa: Configuración → Documentos queda **mínima** —el interruptor
y la lista— y se edita **DIRECTO SOBRE LA HOJA**, a pantalla completa, sin panel al costado ni
cajones por sección; hay **SEIS** documentos fijos, los cuatro incluidos y dos **en blanco**.
⚠️ **EL DEFECTO QUE EL MÉDICO REPORTÓ ERA UN CAMPO EQUIVOCADO, Y LOS DOS ESTADOS ERAN
INCORRECTOS.** `docDatos()` resolvía la institución por `sv('med-centro')` →
`centro_nombre_activo` → `'CeiboMed'`, y **ninguno de los tres es el «centro de trabajo»**, que
vive en `ett_centro_principal` y lo lee `ecoGetCentroPrincipal()`. Medido en la TAREA 0 con
GREMEDA cargado: devolvía **«CeiboMed»** con el modo institucional apagado —o sea **otra**
institución, que es peor que la raya— y cadena vacía con el modo encendido, que es de donde salía
la **raya**. Hoy delega en `hdrCentroNombre()`, el dueño único que pinta el botón 🏥 de la
cabecera: con la cadena copiada, el documento y la cabecera podrían nombrar dos instituciones
distintas el día que una cambie. **La raya estaba en una sola línea** (`D.inst || '—'`), más un
círculo de iniciales **VACÍO** que nadie había reportado; hoy, sin dato, va una **línea gris** con
«Nombre de la institución» por `::before` sobre el elemento **vacío** —vacío, lo que se escribe es
lo que vale— y el papel **no emite ninguna operación de nombre**: por eso no se imprime, y no por
una regla de impresión. Medido: **13** operaciones con institución y **11** sin ella.
**El logo vuelve a la DERECHA** (D3): PANT-31 lo había pasado a la izquierda leyendo «rincón
izquierdo» de su propia orden, y medido caía en **x 21 mm** de una hoja de 210. Hoy el círculo cae
en **189** y el logo en **178**, y en pantalla **lo que lo mueve es el ORDEN DEL DOM** sobre la
misma grilla `18mm 1fr 18mm`: no hay una regla nueva. El nombre sigue centrado en el ancho de la
**hoja**. En la hoja del Informe el nombre es **editable** y vale sólo para ese paciente: se
guarda en `_docEst[clave].inst` y lo aplican las **tres** superficies por un solo lector,
`docDatosHoja()` —con la corrección aplicada sólo al pintar, el médico vería su institución en la
pantalla y la de la app en el papel—. Verificado con **teclado real** por CDP.
⚠️ **EL EDITOR ES LA MISMA HOJA DEL INFORME, EN EL MISMO OVERLAY, CON DOS MODOS** (`_docModo`), y
eso es todo el diseño: con un editor paralelo hay dos maquetas y el día que un bloque cambie de
aspecto el editor muestra una cosa y el papel otra. El editor de PANT-32 —dos columnas en la
pantalla de Configuración, con una vista previa de 330 px— **salió entero, con su CSS**. **El
cuerpo es UNA sola zona editable y no un `contenteditable` por bloque**, que es lo que hace
posible «borrar todo y rehacerlo de cero»; las partes fijas se ven en su lugar y no se pueden
tocar —medido: **CERO** partes fijas editables y **DOS** editables en total—, con un paciente
**ficticio** (María Fernanda Pérez) y la institución y el logo **reales**.
⚠️ **EL MODELO QUE SE GUARDA TIENE LA MISMA FORMA QUE EN PANT-32**, y no es casualidad: el editor
convierte el modelo a **un** texto y el texto al modelo, así que el almacén, su validador, la
derivación del original y la regla de oro siguen siendo los mismos. **El único camino nuevo es la
conversión.** Y esa conversión tiene que devolver **la misma FORMA, no sólo la misma tinta**,
porque `docmodIgualAlOriginal` compara los cuerpos: con el cuerpo en una «pregunta» en vez de
seis, abrir un incluido y guardarlo sin cambiar nada lo dejaría marcado como editado **para
siempre** y su papel saldría por el armador. Lo destapó el barrido, no la lectura.
⚠️ **LA CONVENCIÓN `## ` ES NUEVA, contra lo que la orden suponía** («como hoy»): medido en la
TAREA 0, `docmodTextoABloques('## Titulo\nCuerpo.')` devolvía **un solo bloque `p`**. Hace falta
porque el cuerpo entero es un texto que el médico puede borrar y rehacer, y en los
consentimientos es además lo que lo parte en «preguntas» y lo que las vuelve a unir. La ida y
vuelta de los **cuatro** incluidos no pierde nada: texto idéntico, **13 / 329 / 501 / 355**
palabras, bloques idénticos bloque por bloque, el cuerpo **igual al original** y el papel de
PANT-31 —**1/13**, **3/150**, **3/198** y **3/152**—, con `docmodDef(k) === DOC_DEFS[k]` en los
cuatro.
**Los dos documentos en blanco son dos claves FIJAS** (`DOCMOD_BLANCOS`) y no dos «propios»: la
lista y el menú tienen **seis** filas siempre, no «hasta seis», y no hay nada que crear ni que
borrar. Son vírgenes —encabezado, la fecha arriba a la derecha, el cuerpo y, si se pide, la
firma—: **cero** títulos, **cero** línea del paciente, **cero** tabla de firmas, y con el texto
vacío y sin firma **una hoja de 5 operaciones**. ⚠️ **LA FIRMA NUNCA QUEDA SOLA EN UNA HOJA (C5),
y no hizo falta un mecanismo nuevo**: el **último** bloque del cuerpo viaja con ella en el grupo
`firmas`, que es el que `altoGrupo` mide antes de abrirlo. Medido en **trece** largos distintos.
Y en el Informe un blanco se edita con la **misma** zona editable, que no es una preferencia: con
el texto vacío no hay un solo bloque al que ponerle `contenteditable`.
⚠️ **`DOCMOD_VER` NO SE SUBE Y LA RAÍZ `blanco` ES OPCIONAL, y de eso depende A5**: el almacén que
PANT-32 dejó en el navegador del médico **no tiene** esa raíz, y exigirla —o subir la versión—
descartaría el almacén entero, o sea lo que el médico ya editó de los cuatro incluidos. Los
documentos «propios» que hubiera en disco **no se listan y no se borran**; en el árbol real había
**cero**, medido. ⚠️ Y **`conFirma` y no `firma`** en el estado de la hoja: `st.firma` ya era la
firma de los DATOS, y dos cosas con el mismo nombre habrían disparado el aviso «Actualizar con
los datos» al tildar una casilla.
⚠️ **TRES DEFECTOS PROPIOS QUE DESTAPARON LOS CASOS Y LA LECTURA NO**: `cfgDocsVis` sin rama para
los documentos en blanco —el interruptor de su fila se movía y el documento **seguía en el
menú**—; el pegado en el cuerpo que **colapsaba los saltos de línea**, porque `docSan` manda a un
espacio todo lo que no está entre U+0020 y U+00FF y **U+000A es el salto** —un texto de tres
párrafos entraba como UNA línea—; y el contenedor `cfg-docs-ed` del editor viejo, que había
quedado **vacío** en el marcado.
⚠️ **Y TRES TRAMPAS DEL CUERPO EDITABLE, las tres medidas con TECLADO REAL**: el `input` de un
Enter llega con el `target` puesto en el **DIV de la línea nueva** y no en la zona editable, así
que la pulsación se perdía —hoy se busca con `closest`—; tras borrar **todo** el cuerpo el cursor
queda en el **contenedor**, así que lo escrito entraba como nodo de texto **suelto** y «AAA» Enter
«BBB» daba **«BBBAAA»** —hoy `docmodEdNormalizar` garantiza «una línea, un div» en cada
pulsación—; y `innerText` cuenta una línea **en blanco** como **DOS** saltos, así que el texto
volvía con un salto de más —hoy se lee el `textContent` de cada hijo—.
⚠️ **Y UNA TRAMPA DEL ARNÉS, NUEVA Y DECLARADA**: `S.tecla('Enter')` manda keyDown y keyUp **sin
`text`**, y así Chrome **no inserta párrafo** en un `contenteditable` —el DOM no cambia y el
cursor se va al contenedor—. Con `escribir('\r')` el Enter parte la línea como el del médico. Es
la misma trampa que el arnés de PANT-31 ya documenta para el carácter.
**Cobertura: TC-807 a TC-812**, los seis cayendo contra `6cccf59` —TC-807 por **CATORCE**
condiciones y **sin una excepción**, TC-808 por cuatro y los otros cuatro por su denominador—,
con **TC-801, TC-802, TC-803 y TC-804 adaptados** (TC-803 con **(C6)** y **(C7) INVERTIDAS**, que
es el día que su propia condición anunciaba) y **TC-805 y TC-806 RETIRADOS** con su motivo en el
lugar donde vivían, porque el alta de documentos propios y la exportación salieron con su código.
**41/41 MUTACIONES DIRIGIDAS MUERTAS** en **1,9 min**, en una copia del árbol y **nunca** sobre el
vivo, con el md5 del vivo idéntico antes y después y las 41 anclas verificadas **antes** de
correr. ⚠️ **EL PRIMER BARRIDO DEJÓ CUATRO SOBREVIVIENTES Y LOS CUATRO DIJERON COSAS DISTINTAS**:
**dos huecos reales** —el nombre corregido que no llegaba al papel, y la FORMA del modelo, que
ningún texto ni papel podía ver—, **uno** que sobrevivía por la **escena** —con un cuerpo de UNA
línea los dos lectores dan lo mismo— y **uno** por cómo estaba **escrita** la condición: dos
hechos unidos por un «y» dentro de una función anónima.
**A/B contra `6cccf59`, con el PDF y el PPT generados de verdad: 121 escenas, 148.572 claves y 55.297 celdas de Excel, con CERO diferencias de superficie firmada Y de pantalla.** Su cero de pantalla es un
**control negativo declarado**: ese arnés no abre Configuración, ni la sección, ni el editor, ni
la hoja. Lo que prueba la tanda son las seis sondas propias y TC-807 a TC-812.
**Línea base al cierre: suite 820/825**, en **quince** lotes cubriendo los **825 casos
distintos** —contados nombre por nombre, **cero duplicados**—, en UNA sola pasada sobre el árbol
sellado, con el md5 de `index.html` **idéntico** antes y después (`b3259e74`) y el pendrive
`DISK_IMG` verificado al abrir, en cada lote y al cerrar. Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-557**, el intermitente que `TGA-h` declara y que pasa **3 de 3** corrido aislado. **Ningún rojo nuevo**, y **TC-551, el otro intermitente declarado, salió VERDE** en esta corrida.
**⚠️ Y LA PRIMERA PASADA SE PERDIÓ POR UN CUELGUE QUE CAUSÉ YO, declarado: corrí el A/B de 121 escenas EN PARALELO con la suite, y a los veinte minutos los dos logs dejaron de crecer a la vez —el lote 11 quedó en 38 de 55—. Es la trampa que este archivo documenta para el A/B encadenado, con tres navegadores en vez de dos. La cifra de arriba sale de la pasada LIMPIA, con la máquina sola y con el archivo de casos final —el que ya trae TC-787 y TC-798 adaptados—: una tanda no puede informar un número de una pasada hecha con un archivo de casos anterior**
**CHROME Y WEBKIT COINCIDEN EN LOS VEINTE CRUCES** (dos motores × 1440, 1280, 1000, 768 y 390 px
× dos temas), con **UNA sola combinación de valores en los veinte**: la sección en el índice **5
de 9** con sus **SEIS** filas y sus etiquetas de tipo, **cero** cupo, **cero** «Agregar», **cero**
«Borrar», el menú con sus **seis** entradas y **cero** `onclick` inline, el editor abriendo sobre
la hoja con **CERO** partes fijas editables y **DOS** editables, el paciente ficticio, «Guardar
como modelo» **apagado**, el zoom en **1 / 1 / 1 / 0,937 / 0,461**, **cero** tinta fuera del
papel, el orden del DOM **`hueco, nombre, logo`** con el nombre centrado a **0,0 px** del centro,
el documento en blanco con su texto gris y **cero** títulos, **cero** línea del paciente y
**cero** tabla de firmas, su casilla de firma en la barra, **cero** controles por debajo de 44 px,
**cero** textos recortados y **CERO errores de consola y de página en los dos motores**.
⚠️ **EL ÚNICO DESPLAZAMIENTO HORIZONTAL ES PREEXISTENTE, Y ESTÁ MEDIDO CON SU CONTROL**: a 1000 px
el cuerpo desplaza **13 px en Chrome y 39 en WebKit**, y el **mismo** cruce contra `6cccf59` da
**exactamente los mismos** 13 y 39. El control reproduce además las premisas: ahí la lista tiene
**cuatro** filas, el menú **cuatro** entradas y «Editar» **no** abre la hoja.
⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.
**Semgrep 125 WARNING / 0 ERROR**, la línea base exacta, sin un aviso nuevo. **Sin huérfanos
nuevos.** **Celular 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** —la línea base
exacta—. **17 bloques de JS inline parsean.**
⚠️ **Y UNA TRAMPA DE MÉTODO QUE COSTÓ UNA CORRIDA**: quitar el **último** caso de
`test_clinico.mjs` buscando «el próximo `caso(`» se lleva puesta **la cola del runner** —su
try/catch, el cierre de Chrome y el código de salida—, porque después del último caso no hay
otro. El síntoma es un suite que corre y **no imprime nada**, con código de salida **0**. Se
restituyó del árbol de la línea base. Y por **decimoséptima** tanda seguida, el acento grave en mi
propio comentario dentro del cuerpo de un caso, dos veces.
Lo declarado, en **P33-a**, **P33-b** y **P33-c**; el mapa, en
`docs/mapa/pant33-editor-hoja-blancos.md`; el inventario, en `docs/INVENTARIO_P33.md`; el manual
del médico, en `docs/DOCUMENTOS_P33.md`; las fichas, en `docs/mapa/tests-fichas-807.md`; la guía
manual, en `docs/GUIA_PRUEBA_PANT33.md` (**48** pasos).

**La tanda PANT-32 (2026-11-10) — el cajón de Documentos en Configuración.** NUEVE commits. Sello
**`v20261110-1736`**, md5 **`4979b4ff`**. Configuración gana una sección **📄 Documentos** donde el
médico cambia el texto de los cuatro documentos que vienen con la app, los oculta del menú del
Informe, agrega hasta **dos** documentos propios —una constancia o un consentimiento— y exporta e
importa todos los modelos; los modelos guardan **solo textos y opciones**, en `localStorage`, con el
patrón de `ecosmart_frases`, y **jamás datos de pacientes, logo ni institución**, medido por el
complementario sobre el archivo exportado.
⚠️ **LA REGLA DE ORO SE CUMPLE POR CONSTRUCCIÓN Y NO POR CUIDADO**: un incluido **sin editar** no
pasa por el armador —`docmodDef` devuelve el objeto de `DOC_DEFS` **tal cual**, el mismo y no una
copia—, así que su PDF y su imagen son los de PANT-31 por **identidad**. Medido: **1/13**, **3/150**,
**3/198** y **3/152** hojas y operaciones, y `def === DOC_DEFS[clave]` en los cuatro. Y «sin editar»
se decide **comparando** el cuerpo contra el original, **en el LECTOR y no solo en el botón
«Guardar»**: lo destapó TC-801 (C6), porque `ed` puede llegar de un archivo **importado** y un
documento con el texto original exacto tiene que imprimir por su definición. Con una bandera,
«Volver al texto original» más Guardar lo habría dejado marcado para siempre.
El modelo original de un incluido se **DERIVA** de su definición por rebanado y **no se retipea**:
ni una palabra de los cuatro cambia, y medido palabra por palabra el texto derivado no pierde
ninguna del cuerpo (**13**, **318**, **459** y **342**). Las cinco convenciones de A4 —viñeta,
casilla, raya, negrita y línea en blanco— con ida y vuelta verificada; ⚠️ **una casilla es una línea
que ARRANCA con el cuadrado y trae UNO solo**, y una con cuadrados **en el medio** es un `pchk` que
los **dibuja**, porque `docSan` convierte el U+2610 en un espacio y un cuadrado que no se dibuja sale
como un hueco que el paciente no puede marcar. La negrita **palabra por palabra** entra por un
bloque NUEVO (`pr`) y una función NUEVA (`parrafoRico`), **sin tocar `parrafo`**: el peso por palabra
es un campo **opcional** de la operación `tw`, así que las 21, 27 y 23 líneas justificadas de los
tres consentimientos se dibujan por el camino de siempre. **El botón se oculta con una CLASE y no
con `hidden`**, y el control está medido: con el atributo puesto y la clase sacada, el envoltorio
computa `display:flex` y el botón sigue midiendo 132 px —`.btn` declara `inline-flex` y le gana al
`[hidden]` del navegador—, que es lo que PANT-30 pagó. **El menú del Informe se PINTA** del almacén,
con la clave por `data-doc-k` y un oyente delegado, y cambia **al instante**. **La vista previa del
editor usa la hoja del Informe**: `docRender` salió partido y su armado pasó a
`docHojaHTML(bloques, D, editable)` —con dos armados, el editor mostraría una cosa y el papel otra—,
y su paciente, su institución y su médico son **ficticios**. La impresión de un propio reusa el
grupo `firmas` que el maquetador ya medía con `altoGrupo`: medido, la declaración y la tabla de
firmas caen en la **hoja 1** del propio corto y en la **hoja 2** del largo, siempre **juntas**, con
las hojas comunes aparte y **un solo** `salto`.
⚠️ **TRES HIPÓTESIS DE LA ORDEN RESULTARON FALSAS O INCOMPLETAS, las tres medidas en la TAREA 0**: el
botón «Documentos» **no tenía** forma de ocultarse ni de deshabilitarse; `def.hojas` declara
1/2/2/2 y las hojas reales son **1/3/3/3** —nadie lee el campo—; y la declaración y las firmas **ya**
viajaban juntas, así que D4 no necesitó mecanismo nuevo.
⚠️ **TRES DEFECTOS PROPIOS QUE LA VERIFICACIÓN DESTAPÓ Y LA LECTURA NO**: los tres oyentes del editor
se registraban en **cada** repintado —`cfgDocsEdRender` reemplaza el `innerHTML` pero no el
contenedor—, así que «Volver al texto original» preguntaba **dos** veces y «Guardar» habría guardado
dos; la comparación del editado vivía solo en el botón; y la siembra del médico de las sondas usaba
`eco_medicos`, que **no existe** —la clave es **`ett_medicos`**—, error **heredado de la sonda de
PANT-31**, que medía el papel con el nombre del médico vacío y la firma dibujando «____».
**A/B contra `8967e5f`, con el PDF y el PPT generados de verdad en las 121 escenas: los dos volcados
son IDÉNTICOS BYTE POR BYTE** (md5 `92c0f603`), con **148.572** claves y **55.297** celdas de Excel
comparadas y **cero** diferencias de superficie firmada y de pantalla; **Excel 457** en las 121 y
**cero campos guardados nuevos**. Su cero de pantalla es un **control negativo declarado**: ese arnés
no abre Configuración, ni la sección, ni el editor, ni el menú, ni la hoja. Lo que prueba la tanda
son las cinco sondas propias y **TC-801 a TC-806**, con **51/51 mutaciones dirigidas muertas** en
2,8 min, en worktree y nunca sobre el vivo, con el md5 del vivo idéntico antes y después. **El
primer barrido dejó SIETE sobrevivientes**: **cuatro huecos reales** cerrados con condiciones nuevas
—la frase de la constancia duplicada, que contar palabras no veía; el camino de la **validación** del
almacén, que la cadena corrupta no ejercitaba porque caía en el `catch`; ocultar un incluido
**editado**; y el almacén guardando el archivo crudo—, **dos mal dirigidas** —`order:9` no mueve el
DOM, y el tope de propios era **redundante** con el tope total— y **una** que el texto de prueba no
ejercitaba. **Diecisiete casos existentes corridos antes de escribir nada y los diecisiete pasan SIN
adaptación.**
**Línea base al cierre: suite 814/821**, en **quince** lotes cubriendo los **821 casos distintos**
—contados nombre por nombre, **cero duplicados**—, en UNA sola pasada sobre el árbol sellado, con
los **821 ejecutados**, el md5 de `index.html` **idéntico** antes y después (`4979b4ff`) y el
pendrive `DISK_IMG` verificado al abrir, en cada uno de los quince lotes y al cerrar (diecisiete
verificaciones). Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más
**TC-182**, **TC-706** y **TC-791**. ⚠️ **LOS TRES ÚLTIMOS SON SENSIBILIDAD DE LOTE PREEXISTENTE, Y
ESTÁ MEDIDO DE LA FORMA QUE LO DECIDE**: los tres pasan **aislados**, y corridos **en su lote**
contra `8967e5f` —el mismo archivo de casos, la misma composición de lotes, sólo el `index.html`
distinto— salen **rojos igual**: TC-182 en el lote 2, TC-706 en el 13 y TC-791 en el 15. **Ningún
rojo nuevo**, y **TC-551 y TC-557, los dos intermitentes declarados, salieron VERDES** en esta
corrida.
⚠️ **Y LA PRIMERA CORRIDA DIO 812/821 CON DOS ROJOS MÁS, LOS DOS MÍOS Y LOS DOS EXPLICADOS**:
**TC-753**, que tenía razón —`CLAUDE.md` todavía publicaba el sello de PANT-31 mientras el pie ya
traía el nuevo—, y **TC-805**, que **aislado pasaba y en su lote salía rojo** con «doc.save is not a
function». Esa es la segunda vez en dos tandas que un caso mío falla sólo en su lote: **veintitrés**
casos de este archivo envuelven `window.jspdf.jsPDF` para que `save` no baje un archivo, y uno que
vuelve temprano deja la envoltura puesta. Hoy el caso instala **su propia** envoltura y la restaura,
que es la única forma de que la condición mida lo mismo en cualquier lote.
**Chrome y WebKit coinciden en los VEINTE cruces** (dos motores × 1440, 1280, 1000, 768 y 390 px ×
dos temas) con **una sola combinación de valores**: el botón en 44 px, apagado en `display:none` con
alto **cero**, el menú con sus cuatro opciones y **cero** `onclick` inline, la sección en el índice
**5 de 9** con sus cuatro filas y **cero** botones «Borrar», el editor en dos columnas a 1440, 1280 y
1000 px y en una —con la vista previa **debajo**— a 768 y 390, cinco `textarea` y **cero**
`contenteditable` en su columna, la vista previa con su paciente **ficticio**, **cero**
`contenteditable` y «3 hojas», **cero** controles por debajo de 44 px, **cero** desplazamiento
horizontal y **CERO errores de consola y de página en los dos motores**. ⚠️ **Los «cinco textos
recortados» de 1000 px son un artefacto de medición y está medido**: son párrafos **dentro** de la
vista previa, que es una A4 con `zoom: 0,52` y `overflow: auto`, y el contenedor **no desborda en
ancho** en ninguno de los cuatro anchos (`scrollWidth` 794 = `clientWidth` 794) — lo que desborda es
el **alto**, que es para lo que la caja scrollea. **WebKit de Playwright no es Safari, y se declara.**
Semgrep **125 WARNING / 0 ERROR**, **un** aviso sobre la línea base de 124, y es el `innerHTML` del
editor, cuyas interpolaciones pasan **todas** por `escHtml` —medido con el texto que lo prueba: un
bloque con `<b>ojo</b>` y un `<script>` se ve como **texto**, con cero elementos—. **Sin huérfanos
nuevos**, medido en los dos árboles. **Celular 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada
ancho** — la línea base exacta, medida con el **mismo script en los dos árboles**. **17 de 19**
bloques de JS inline parsean, idéntico a la línea base.
⚠️ **UNA COSA QUE ESTA TANDA HIZO SIN QUE SE LE PIDIERA Y DESHIZO**: un `git add -A docs/` del commit
7 se llevó puestos **diecisiete** demos de `docs/3d/` que estaban sin rastrear desde tandas
anteriores. Volvieron a no rastreados con `git rm --cached` —los archivos **siguen en disco**, no se
borró nada— porque agregarlos no era de esta tanda.
Lo declarado, en **P32-a**, **P32-b** y **P32-c**; el mapa, en
`docs/mapa/pant32-modelos-documentos.md`; el inventario, en `docs/INVENTARIO_P32.md`; el manual del
médico, en `docs/DOCUMENTOS_P32.md`; las fichas, en `docs/mapa/tests-fichas-801.md`; la guía manual,
en `docs/GUIA_PRUEBA_PANT32.md` (**67** pasos).

**La tanda PANT-31 (2026-11-10) — la hoja de los documentos del Informe, y la casilla de PPT de las
prótesis valvulares.** NUEVE commits. Sello **`v20261110-1327`**, md5 **`fcb65077`**. ⚠️ **EL
DEFECTO QUE EL MÉDICO REPORTÓ ERA UNA LÍNEA DE CSS, Y NO UN RECORTE**: `.doc-hoja-wrap` es
`display:flex` y su `align-items` computaba `normal` —o sea **stretch**—, así que la hoja recibía un
alto **definido** igual al de la caja del envoltorio (783 px) en vez de crecer con su contenido, y
**1.502 de los 2.285 px de tinta del ETE se dibujaban por fuera del papel blanco**, sobre el fondo
oscuro del overlay (2.677 a 390 px). No había desborde horizontal ni texto recortado en ninguno de
los cinco anchos: el problema era entero vertical. Y la hoja pasa a ser una **A4 de verdad** —210 mm,
`min-height` 297, los márgenes de `DOC_GEO`— con el cuerpo y el interlineado en los **puntos** de la
misma `def` que maqueta jsPDF (10,5 / 10,2 / 8,8 pt) contra los 12,5 px fijos que usaba para los
cuatro, los seis tamaños derivados por `calc(var(--doc-sz) + n pt)`, y `docZoomAjustar` escribiendo
el único número que la hace entrar (1 / 1 / 1 / 0,937 / 0,461). **`zoom` y no `transform`**, porque
`transform` no participa del flujo y dejaría el alto sin escalar reservado; y porque **con `zoom` el
clic real cae donde se ve**, verificado con teclado real a 390 px. ⚠️ **LA HIPÓTESIS «NO PUDO
EDITAR» ES FALSA, Y LA PRIMERA MEDICIÓN LA «CONFIRMÓ» SOBRE LA PANTALLA DE LOGIN**:
`#login-overlay` es `position:fixed` con `z-index:2147483000` y tapa todo, así que el clic real
caía ahí y el foco quedaba en `BODY`. Con la sesión abierta, el párrafo, la viñeta y la casilla se
editan en los cinco anchos. Lo que **sí** faltaba es el **pegado**: la app no tenía **un solo**
oyente de `paste`, así que entraba el marcado del origen; hoy un oyente delegado lo cancela e
inserta `text/plain` por `docSan`. El **clic en el fondo** cierra —con `event.target===this`, que es
además lo que evita que `enhanceClickables` lo vuelva un `role="button"`— y con correcciones a mano
**pregunta**, con el foco en «Seguir editando» y **Escape = seguir editando**, cortado con
`stopImmediatePropagation` porque el oyente genérico de accesibilidad le apretaría «Cerrar».
**«Guardado o impreso» es un estado propio** (`st.entregado`). ⚠️ **DOS PREMISAS DE R4 YA PASABAN**:
Escape ya cerraba la hoja y el visor de la miniatura ya cerraba con Escape y con un clic afuera. La
**constancia** pasa a **tres oraciones** —medido, las dos últimas caían a mitad de renglón— y el
**encabezado** pone el **logo a la izquierda** con el **nombre centrado** en el ancho de la hoja, en
las tres superficies, probado con un logo ancho y uno cuadrado sin deformar; ⚠️ **la premisa de R6
era FALSA: el círculo salía a la DERECHA** (x 189 de 210 mm en el papel, x 1054 en pantalla). Los
**tres consentimientos** quedan a 10,2/13,4 pt con **dos hojas más la común** —medido sobre el PDF
generado de verdad, 3 y 3 y 3—, el salto antes de «Antes del estudio» en el ETE y en burbujas y
antes de «¿Hay otras alternativas?» en la cardioversión, la declaración con 5 pt entre viñetas y
8,30 mm arriba de cada línea de casillas, 6,76 mm hasta la tabla de firmas y su fila en 16 mm, y las
**hojas comunes sin título** en **una** hoja. ⚠️ **Y LA LÍNEA DE «capacitado para recibir la
información» NO TENÍA CASILLAS EN EL PAPEL**: era un `p` con los U+2610 **dentro** del texto, que
`docSan` convierte en un espacio, así que salían **dos huecos** en una línea que el paciente tiene
que marcar; el `cajas: 1` que llevaba era una bandera **muerta** —nadie la leía y
`docBloquesNuevos` ni la copiaba, igual que `neg`—. Hoy es un bloque **`pchk`** y
`parrafoCasillas` la maqueta palabra por palabra dibujando un cuadrado donde está cada glifo, **sin
cambiar una palabra del texto**. En el **Laboratorio**, «Prótesis valvulares» gana su **casilla de
PPT** —44 × 44 px, a 14 px del borde, sin marcar de fábrica, en la misma clave
`ecosmart_lab_ppt_chk`— con un **grupo propio** `prot` y su diapositiva; sin tildar el mazo sale
**idéntico** (3 hojas, 0 gráficos, 0 tablas) y con tildar trae **una** más, y destildar vuelve
exacto. ⚠️ **EL GRÁFICO APILADO DE DOS PILAS NO TIENE EQUIVALENTE NATIVO EN ESTE MAZO**, y se midió:
`_pptAddChart` se usa con **una sola serie** en las catorce hojas y no hay un solo `barGrouping`, así
que las barras van con `gBarras` y las categorías **posición · tipo** combinadas (**P31-b**).

⚠️ **Y EL HALLAZGO DE MÉTODO MÁS CARO DE LA TANDA ES NUEVO: UN ACENTO GRAVE DE MÁS NO SIEMPRE ROMPE
EL PARSEO.** Dos, alrededor de «indexOf», en un comentario que agregué a **TC-798**, cerraron su
template antes de tiempo, y lo que quedó era JS **válido** —una cadena, un `.indexOf` y un `-1`—,
así que `node --check` **pasó** y el caso quedó registrado con `fn` igual al **número −1**: el runner
lo evaluaba, le devolvía `undefined` y lo reportaba como «el caso no declara NINGUNA condición».
Lo encontré imprimiendo `c.fn.length`, que dio **2**. **Y EL BARRIDO DE MUTACIONES LO CONTÓ COMO
COBERTURA**: un caso que falla siempre produce un `✗`, y el scorer lee el `✗` como «muerta», así que
las **seis** mutaciones declaradas a TC-798 salieron «muertas» en los dos primeros barridos sin que
eso probara nada. Se rehizo el barrido entero. El runner gana un **guardián de arranque** —el cuerpo
de todo caso tiene que ser una **cadena** de más de 40 caracteres, y si no sale con 1— verificado por
mutación: reintroducir los dos acentos graves en una copia lo pone en rojo con el id del caso.
**A/B contra `e531b73`, con el PDF y el PPT generados de verdad: 121 escenas, 148.572 claves,
55.297 celdas de Excel y CERO diferencias de superficie firmada** —informe en los tres estilos, EN
SUMA, las **457** columnas, los campos, el Laboratorio, el PDF en sus seis plantillas y el PPT de un
estudio—. Su **cero de pantalla es un control negativo declarado**: ese arnés no abre el menú, ni la
hoja, ni la sección del Laboratorio, ni tilda la casilla; lo que prueba la Parte A son las cuatro
sondas propias y TC-795 a TC-800. **44/44 mutaciones dirigidas muertas**, en worktree y nunca sobre
el vivo, con el md5 del vivo idéntico antes y después; los tres sobrevivientes del primer barrido
eran **huecos de cobertura** y se cerraron con condiciones nuevas —el tope de 1 del zoom, que en la
ventana del suite no hace nada; el pegado del `text/html`, que `execCommand` mete como **texto** y
contar elementos no veía; y el corte del Escape, que se mide con un **centinela** porque el oyente
genérico elige el diálogo visible más alto y en este árbol no siempre es la hoja—.
**Suite 809/815** en quince lotes, en UNA pasada sobre el árbol sellado, con los 815 ejecutados, el
md5 idéntico antes y después y el pendrive `DISK_IMG` verificado diecisiete veces; los rojos son
**TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-551 y TC-557**, los dos
intermitentes declarados, que pasan **3 de 3 corridos aislados**. **Ningún rojo nuevo**, y **TC-753 quedó verde** después de corregir lo que
tenía razón en marcar: mi reflujo del renglón de tamaño había partido el sello y el md5 en dos
líneas. **Chrome y WebKit coinciden en los VEINTE cruces** (dos motores × 1440, 1280, 1000, 768 y
390 px × dos temas): los dos bordes derechos alineados, cero solapados, la hoja con el mismo zoom
(1 / 1 / 1 / 0,937 / 0,461), **toda la tinta dentro del papel**, cero desborde horizontal, tres
hojas de PDF, el cuerpo en 13,6 px = 10,2 pt exactos, el encabezado en tres columnas con el nombre a
**0,0 px** del centro, la edición y el pegado llano, la pregunta de cierre con su foco y su tarjeta
dentro de la pantalla, la casilla en 44 × 44 px igual a la de «Valvulopatías», y **cero errores de
consola y de página en los dos motores**. Las dos únicas diferencias entre motores son de métrica de
fuente: 2 px de ancho en el botón (134 contra 132) y tres textos que WebKit informa recortados sin
ganar un píxel de desplazamiento (**P31-f**). Semgrep **124/0**, la línea base; **sin huérfanos
nuevos**, medido en los dos árboles; **celular 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada
ancho** —el archivo del barrido es **idéntico byte por byte** al del árbol base—. Lo declarado, en
**P31-a** a **P31-g**; el mapa, en `docs/mapa/pant31-hoja-ppt.md`; el inventario, en
`docs/INVENTARIO_P31.md`; las fichas, en `docs/mapa/tests-fichas-795.md`; la guía manual, en
`docs/GUIA_PRUEBA_PANT31.md`.

**La tanda PANT-30 (2026-11-10) — los documentos del Informe y las prótesis valvulares en el
Laboratorio.** NUEVE commits. Sello **`v20261110-1041`**, md5 **`f4ded2a9`**. El Informe gana un
botón **«Documentos ▾»** en su única fila de acciones —la que ya tiene «Regenerar Informe»— con
cuatro opciones **siempre activas**: una **constancia** y tres **consentimientos** (cardioversión
eléctrica, ETE con sedación, test de burbujas). ⚠️ **UNA LISTA DE BLOQUES, UN MAQUETADOR, TRES
EMISORES**, y eso es todo el diseño: `docMaquetar` convierte la lista de bloques en operaciones de
dibujo con sus coordenadas, y de esa única lista salen la hoja de pantalla, el PDF y la imagen.
⚠️ **NO SE IMPRIME CON `window.print()`** —lo declara `amiloImprimirPDF` desde hace tandas: capturaba
la interfaz entera—, así que el papel se arma con jsPDF, que es además lo que hace medible el
formato: A4, 14/12/13 mm de margen, cuerpo e interlineado por documento, justificado **palabra por
palabra** —calculado acá y no delegado al `align:'justify'` de jsPDF, que dejaría a la imagen sin
las posiciones—. ⚠️ **LA CASILLA SE DIBUJA, NO SE ESCRIBE**: U+2610 no existe en WinAnsi y además
`splitTextToSize` lo mide con métricas inventadas; los **acentos sí** se conservan. **Las hojas,
medidas en el PDF de verdad**: constancia 1, cardioversión 1 + 1 de hojas comunes, burbujas 1 + 1,
ETE 2 + 1 con «Antes del estudio» arrancando la hoja 2, la declaración y las firmas en la **misma**
hoja en los tres y el pie en **todas**. ⚠️ **Y PARA QUE ENTRARAN HUBO QUE MEDIR DOS COSAS, no
apretar la tipografía**: el aire entre bloques se llevaba una hoja entera (292 mm sobre una banda
de 272), y **`altoGrupo` mide la TINTA y no la `y` de cierre** —esa `y` incluye el margen que el
último bloque deja detrás, 2 mm, y al final de una hoja no ocupa nada—; sin eso el de burbujas
pasaba de hoja por **1,9 mm** de aire que no se imprime. Hoy cierra con **5,3 mm** libres →
**P30-b**. **La hoja es editable y NUNCA se pisa**: el estado vive en memoria (**P30-a**) y con un
dato cambiado aparece «Actualizar con los datos» sin tocar nada. **«Guardar en Imágenes» va a
`esqs` y no a `imgSlots`**, que es lo que deja el papel quieto, y `guardarEsquema` **reemplaza**,
así que el «actualizar» no necesita camino propio. En el **Laboratorio**, «Mediciones» gana
**«Prótesis valvulares»** debajo de Valvulopatías, con su reflejo en el PDF de auditoría justo
después de la sección 9. ⚠️ **NO PUEDE LLAMAR A NINGÚN EVALUADOR DE PRÓTESIS**, y eso decide todo:
los cuatro leen el DOM y el Laboratorio corre sin DOM. Posición, tipo y modelo salen de **campos
guardados**; el **trastorno**, del **texto del informe** —el mismo mecanismo con que esta pestaña
ya clasifica la geometría del VI— y la pantalla lo **dice** (**P30-e**). **Las ocho conclusiones se
midieron en el navegador** en once escenas, no leyendo el código, y eso corrigió dos cosas: la
aórtica emite «con posible estenosis» **sin** la palabra «protésica», así que se busca sólo dentro
de las oraciones que nombran una prótesis; y la mitral y la pulmonar **no escriben conclusión**.
**DOS pilas** en el gráfico —las reparaciones no se suman—, **`data-ppt-no`** y no `data-ppt`
—`data-ppt` agregaría una diapositiva al PPT— y el **«con alteración» de un modelo sale de SU
posición**. ⚠️ **TRES DEFECTOS PROPIOS QUE LA VERIFICACIÓN DESTAPÓ Y LA LECTURA NO**: el id
`doc-aviso` caía en el barrido `[id$="-aviso"]` de «Nuevo estudio» y **se llevaba el botón del
aviso puesto** —TC-790 verde aislado y rojo en su lote—; **`hidden` no oculta un `.btn`** en esta
app, porque `.btn` declara `display:inline-flex` y le gana al `[hidden]` del navegador, así que
«Quitar de Imágenes» se veía **siempre**, 141 px de ancho con el atributo puesto; y un `style`
duplicado desalineaba las filas grises de la tabla de modelos. ⚠️ **Y UN DEFECTO PREEXISTENTE,
declarado sin tocarlo (P30-d)**: `showTab` lee el `window.event` **global**, y después de una
escritura en IndexedDB ese global es el `success` de la transacción, cuyo `target` es un
`IDBTransaction` —que no tiene `classList`—, así que la función aborta. **A/B contra `41d9c1d`,
con el PDF y el PPT generados de verdad: 121 escenas, 148.572 claves, 55.297 celdas de Excel y
CERO diferencias de superficie firmada**; su cero de pantalla es un **control negativo** declarado,
porque ese arnés no abre el menú, ni la hoja, ni la sección. Lo cubren **TC-787** a **TC-794**, los
ocho cayendo **0/8** contra la línea base, con **47/47 mutaciones dirigidas muertas** —ocho
sobrevivieron al primer barrido y se cerraron con condiciones nuevas, no aflojando la mutación—.
**Chrome y WebKit coinciden en los dieciséis cruces** (dos motores × cuatro anchos × dos temas),
con las **174 operaciones de papel del ETE idénticas** en los dos y sus tres hojas, el botón en 44
px, las cuatro opciones con 44 px de alto, las casillas en **dos** columnas salvo a 390 px, el
resumen en dos columnas a 1440 y 1000 y en una a 768 y 390, **cero** desplazamiento horizontal y
**cero** errores de consola y de página. La única diferencia es que **WebKit desborda el texto
justificado por menos de un carácter** —3,28 y 1,51 px en dos bloques, a 768 px—, declarado en
**P30-g** y sin tocar: no tapa nada, no gana scroll y no llega al papel. **Suite 804/809** en
quince lotes, en UNA pasada sobre el árbol sellado, con los 809 ejecutados, el md5 idéntico antes
y después y el pendrive `DISK_IMG` verificado diecisiete veces; los rojos son los cuatro de
siempre más **TC-557**, el intermitente declarado, que pasa **3 de 3** aislado. Semgrep **124/0**,
Excel intacto, **cero campos guardados nuevos** (1010 contra 1010), **celular 59 hallazgos a 360 px
y 67 a 390, con 18 ALTA en cada ancho** —la línea base exacta—. Lo declarado, en **P30-a** a
**P30-g**; el mapa, en `docs/mapa/pant30-documentos-protesis.md`; el
manual del médico, en `docs/DOCUMENTOS_P30.md`; el inventario, en `docs/INVENTARIO_P30.md`; las
fichas, en `docs/mapa/tests-fichas-787.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT30.md`.

**La tanda PANT-29 (2026-11-10) — Referencias más breve y las arterias coronarias en el 3D de
Contractilidad.** TRECE commits. Sello **`v20261110-0034`**, md5 **`6aa22c01`**. Las **tres fichas
grandes** de PANT-28 se **quitan** con su reparto —sumaban 83.067 caracteres de `textContent`
contra los 2.702 de `ref-miocard` entera— y las reemplazan **dos resúmenes breves** dentro de
`ref-miocard`, con el molde medido del sector y por debajo de su techo de **849** caracteres y 7
viñetas, y **cuatro viñetas** dentro de `ref-coronarias` con tipos, frecuencia, riesgo y cirugía.
El reparto vuelve de **43 a 40** y el índice del buscador de **41 a 38**, sin un solo cambio en
el buscador: su índice se arma recorriendo los encabezados de cada panel. ⚠️ **EL GLOBO
`otr-rac` QUEDA IDÉNTICO CON UNA LÍNEA**: clonaba `r.children` entero, y hoy `_otrRefClon`
saltea los hijos marcados `data-ref-solo` —478 caracteres por el clon y 494 en pantalla, en los
dos árboles—. ⚠️ **MEDIR ESE GLOBO EXIGE ABRIR EL ACORDEÓN «variantes» PRIMERO**: cerrado, el
botón mide 0×0, `_vInfoColocar` devuelve `null` y la cuenta da cero caracteres sobre un globo que
sí existe. En **Contractilidad**, las dos tarjetas grises se achican a `7px 9px` de relleno y,
con el 3D abierto, a **220** y **150 px** con el 3D como columna flexible —que le da 104 px más a
1440 px y, de paso, **corrige un defecto preexistente**: a 1000 px la columna de hallazgos medía
**44 px** con dos textos recortados, y hoy mide 220 con cero—. La tarjeta de hallazgos gana el
bloque «**Arterias posiblemente involucradas**» con sus cinco formas de texto, cuya pertenencia
sale de `CONTR_TERRITORIO` —que reparte **igual** que la demo— y cuyo nivel se decide por el
**mínimo número AHA** alterado, que es la regla del pedido leída al revés. Y el 3D gana el botón
«**Coronarias**» con las arterias del paciente, el tronco de la aorta, las **siete** letras y un
panel de tres filas. ⚠️ **LA DEMO ES three.js Y ESTE 3D NO**: es un pintor 2D propio sobre un
canvas de 680×380, así que lo que se porta es la **definición** de cada arteria, con la
conversión medida `d = ph + 90`. ⚠️ **LAS ARTERIAS ACOMPAÑAN LA CONTRACCIÓN PORQUE LEEN EL MISMO
RADIO QUE LA PARED** —`lv3dRing(k, fase, G)` por cuadro, con Catmull-Rom en el espacio de
**parámetros** y no de puntos 3D—: medido en cuatro fases y 340 muestras, el cociente contra la
pared se desvía 4,8 × 10⁻⁵ mientras el radio absoluto se contrae de 4,50 a 3,39. La demo **no se
anima**, así que eso no sale de ella. ⚠️ **CON «Coronarias» APAGADO EL 3D ES IDÉNTICO, MEDIDO POR
PÍXELES**: el mismo hash y los mismos 52.322 bytes que HEAD. ⚠️ **Y TC-783 DESTAPÓ UN DEFECTO
REAL**: el trazo de las arterias dejaba `lineJoin` en `round` y el contexto del canvas es el
mismo entre cuadros, así que el repaso de contorno de los 1.440 cuadros de la malla quedaba
cambiado **para siempre** y el defecto sobrevivía a apagar el botón; una comparación de
estructura no lo habría visto, porque no mueve un solo polígono. **El papel es IDÉNTICO**: 125
escenas, 153.484 claves y 57.125 celdas, con PDF y PPT generados de verdad, cero diferencias,
medido dos veces. Lo cubren **TC-778** a **TC-783** —los seis de PANT-28, **reescritos**
conservando su número, porque afirmaban las fichas que esta tanda quitó— y **TC-784** a
**TC-786**, con **TC-502**, **TC-509**, **TC-761**, **TC-763**, **TC-563** y **TC-490**
adaptados; los tres últimos **invertidos**, y en los tres es el día que su propia excepción
anunciaba. **Suite 794/801** en quince lotes, en UNA sola pasada sobre el árbol sellado, con los
cuatro rojos de siempre, los dos intermitentes declarados y **TC-753**, que fue mío y tenía razón:
`CLAUDE.md` publicaba el sello del primer sellado y el pie ya traía el segundo. **36/36 mutaciones
dirigidas muertas** —las dos que sobrevivieron al primer barrido eran huecos reales y se cerraron
con dos condiciones nuevas, no aflojando la mutación—, Semgrep **124/0**, Excel **457**, celular
**59 y 67 con 18 ALTA**, y Chrome y WebKit coincidiendo en los dieciséis cruces con **cero**
errores de consola y de página. ⚠️ **LOS COMMITS 6 Y 7 —los resúmenes de las DIECINUEVE cardiopatías congénitas de la
app— QUEDARON AFUERA por capacidad**, que es la prioridad que la orden fija; lo que falta, con
las dos guías y sus reglas de folio listas para reusar, está en **P29-a · 1**. Lo declarado, en
**P29-a**, **P29-b** y **P29-c**; el mapa, en `docs/mapa/pant29-coronarias-3d.md`; la guía
manual, en `docs/GUIA_PRUEBA_PANT29.md`.

**La tanda PANT-28 (2026-11-09) — Referencias: las anomalías coronarias, el corazón de atleta
y la miocardiopatía chagásica.** NUEVE commits. Sello **`v20261109-2009`**, md5 **`c4fb0ba6`**.
Referencias gana **TRES fichas** y el reparto pasa de **40 a 43** entradas, con el índice del
buscador de **38 a 41**: la de **detalle de anomalías coronarias** (`ref-racong`), con siete
bloques numerados, y las de **corazón de atleta** (`ref-atleta`, seis bloques) y
**miocardiopatía chagásica** (`ref-chagas`, siete), pegadas a `ref-miocard` en «Otros
hallazgos». ⚠️ **La de coronarias es una ficha HERMANA y no va dentro de `ref-coronarias`, y
está medido**: el globo ⓘ `otr-rac` clona esa ficha **entera**, así que todo lo que entrara ahí
entraría a una tarjeta de 360 px; medido en los dos árboles, la ficha vieja da **445**
caracteres y el globo **478**, idénticos. **Cada cifra sale de una hoja leída EN IMAGEN a 200
ppp** con su folio comprobado en el pie o la cabecera: Frommelt (hoja + 258, en once hojas), la
ACC/AHA 2025 (e + hoja + 114), la ESC 2020 inglesa (hoja + 562), la ESC 2022 (hoja + 3996), la
AHA/ACC/HRS 2017 (e + hoja + 271), Ommen (e + hoja + 1238), la ASE 2020 de eco de estrés (folio
= hoja), Baggish (hoja + 522), **Sharma 2017** (hoja + 1056), Japp 2016 (hoja + 2995), la ESC
2023 (hoja + 3502) y Nunes (e + hoja + 168). ⚠️ **El documento nuevo de ECG en atletas SE
ENCONTRÓ Y SE LEYÓ** —Sharma y cols., *JACC* 2017;69(8):1057-75—, así que el bloque de ECG del
atleta **existe**; en cambio las coronarias **no tienen** bloque de ECG, de restricción del
deporte ni de aneurismas, porque ninguna hoja leída publica contenido verificado sobre eso. La
oración del folio **4698** del trombo protésico grande se agrega a la **aórtica MECÁNICA**,
donde la pregunta **ya** estaba acotada por `esMec` —lo que corrige una frase de PANT-27: la que
no está acotada es la **tricúspide**, y no se le prestó—. **El papel es IDÉNTICO**: 125 escenas,
153.484 claves y 57.125 celdas de Excel, con PDF y PPT generados de verdad, **cero
diferencias**. Lo cubren **TC-778** a **TC-783**, con **TC-502**, **TC-509** y **TC-761**
adaptados; **40/40 mutaciones dirigidas muertas** —las dos que sobrevivieron al primer barrido
eran **redundancia** y se cerraron afinando la condición, no la mutación—. Lo declarado, en
**P28-a**, **P28-b** y **P28-c**; el inventario, en `docs/INVENTARIO_REFERENCIAS_P28.md`; los
tres controles de lectura, en `docs/CONTROL_CORONARIAS_P28.md`, `docs/CONTROL_ATLETA_P28.md` y
`docs/CONTROL_CHAGAS_P28.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT28.md`.

**La tanda PANT-26 (2026-11-09) — las prótesis aórticas, la mitral y el 3D de congénitas.**
OCHO commits. Sello **`v20261109-1705`**, md5 **`e2ebb637`**. La **cápsula de la aórtica se
repinta al elegir el modelo**: `vModTrasElegir` faltaba desde PANT-19 —dos llamadas guardadas con
`typeof`, cero definiciones— y el informe ya decía «significativa» mientras la cápsula seguía en
«Posible». La **TAVI compara su área efectiva contra la del modelo**, con la **misma** función,
los **mismos** cortes y el **mismo** dueño: lo único que cambió en `eaProtEOAz` es que pregunta
por `valvEsProtesis` en vez de dos cadenas escritas a mano. El **desajuste** gana la condición de
la nota al pie de la **Tabla 7** —«measured EOA is within 1 SD of the reference EOA», hoja 19,
folio **20** comprobado en la cabecera impresa, leída en imagen a 400 ppp—: con modelo y desvío se
publica sólo si se cumple, y **no se escribe nada en su lugar**; la fila de pantalla sigue
publicando el número. Con **velocidad o gradiente altos y sin eje independiente** el papel dice
**«con posible estenosis»** —EN SUMA «TAVI con posible estenosis.» o «Prótesis aórtica: posible
estenosis.»—, con el paréntesis de medidas conservado: censo combinatorio de **64** escenas,
cambian **24** y las otras **40** quedan idénticas. Una **TAVI con desajuste ya no sale
«normofuncionante»**, y con un solo predicado alcanza a los **seis** caminos que publican la
palabra. La **mitral** publica el valor y la escala por fila y **no concluye**: la conclusión
queda sólo en el resumen, que es el que cuenta criterios. Cuatro **declaraciones de criterio
propio** —los cortes de la TAVI, su área, la regla de la pulmonar y la condición del desajuste—,
y la salvedad de la TAVI pierde su atribución a la guía. El **globo del 3D de congénitas** pasa al
texto aprobado, de tres párrafos, y la línea de abajo dice «Cargadas y no representadas en este
diagrama», sin «todavía». ⚠️ **Una premisa de la orden no se reprodujo**: la suite tiene **768**
casos, no 783. Y la **Evidencia de la prótesis aórtica ya razonaba** las cinco causas, así que no
se tocó. Lo cubren **TC-769** a **TC-777**, con **TC-303**, **TC-474**, **TC-726**, **TC-734** y
**TC-757** adaptados; **38/38 mutaciones dirigidas muertas**. Lo declarado, en **P26-a**; el mapa,
en `docs/mapa/pant26-protesis-aortica-mitral.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT26.md`.

**La tanda PANT-27 (2026-11-09) — los catorce textos de la Evidencia que el médico aprobó.**
CINCO commits. Sello **`v20261109-1203`**, md5 **`a14c45a0`**. Las **siete notas de la estenosis
mitral** pasan a afirmar: T1 dice qué área usa la aplicación en vez de relatar el operador de
cada parte del documento, y **T2 declara los cortes de 5 y 10 mmHg como criterio de la
aplicación** en vez de contar de qué documento no salen — con lo que **las dos notas «Queda
declarado, no corregido» de la sección quedan cerradas**. T3, T4 y T5 dicen lo que la guía dice,
sin comparar sus partes ni decir qué le falta al documento consultado; T6 y T7 pierden la
tipografía de énfasis y la aposición. La entrada **`fon.ev.sangrado` de Fontan** dice lo que la
ESC 2020 indica y **pierde su `tramo`**, que es el remate que comparaba las dos guías; el último
párrafo del globo **`tavi-calc`** afirma la calcificación severa sin decir que la guía no la
define; y el bloque del **reverso diastólico** dice los tres grados en castellano. **La cirugía
ante un trombo protésico grande no obstructivo** se suma en una oración aparte, leída **en imagen
a 300 ppp** en la hoja 64 con el folio **4698** comprobado en la cabecera, y **sólo** en el ramal
de prótesis **mecánica**, que es el único lugar acotado por tipo. ⚠️ **TRES premisas de la orden
no se reprodujeron**: T10 a T13 no están en la Evidencia sino en la ficha de Referencias
`ref-ia`; T14 sólo es específico de mecánica en **uno** de sus tres lugares visibles, así que los
otros dos quedaron **PARADOS**; y T2 son **dos** notas, una por etiología. **El papel es idéntico
a HEAD** y ningún cálculo, corte ni condición se movió. Lo cubren **TC-765** a **TC-768**, con
**TC-328** y **TC-516** adaptados; **40/40 mutaciones dirigidas muertas**. Lo declarado, en
**P27-a**; el mapa, en `docs/mapa/pant27-textos-evidencia.md`; la guía manual, en
`docs/GUIA_PRUEBA_PANT27.md`.

**La tanda AUD-PROT (2026-11-09) NO toca `index.html`** —md5 `f2587ad8`, sin cambio— y no
genera sello: la linea base sigue siendo la de PANT-25. Cuatro commits, solo documentos y dos
sondas de solo lectura. Audita la logica de las CUATRO posiciones protesicas —parametros, cortes
literales, regla de combinacion, estados y el texto de cada superficie—, el catalogo de modelos
y el contraste con CINCO hojas de la ASE 2024 releidas en imagen. **Tres hipotesis de la orden
quedaron desmentidas**: el «sin datos suficientes» es solo de la AORTICA —la mitral, la
tricuspide y la pulmonar no escriben nada cuando no concluyen—; **28 de los 108 modelos del
catalogo no sirven** para comparar el area en desviaciones estandar; y el motor aortico no
distingue biologica de mecanica. Y destapo dos cosas que nadie habia visto: una **TAVI con
desajuste severo sale «normofuncionante»** en el cuerpo y en el EN SUMA, y la **capsula de
pantalla no se repinta al elegir el modelo** porque `vModTrasElegir` no existe en el archivo.
Todo en `docs/AUDITORIA_PROTESIS.md`; lo declarado, en `docs/PENDIENTES.md` -> **PRO-a** a
**PRO-d**.

**La tanda PANT-25 (2026-11-08) — Referencias se ordena como la app, y masas y fuentes
embolígenas ganan lo que les faltaba.** SEIS commits. Sello **`v20261108-0123`**, md5
**`f2587ad8`**. La pestaña Referencias pasa de **seis a NUEVE** pestañas principales:
**Cardiopatía congénita** —con Anomalías coronarias adentro—, **Cardiotoxicidad** y
**Hemodinámica**, las tres **antes de «Otros hallazgos»**. **Se mueve, no se reescribe**, y está
medido: de las **40** entradas, **cero** cambian de texto, de título o de conteo de hijas, y sólo
**cinco** cambian de panel; **ningún id cambia**. `SUBTIT` era el único enlace que se rompía solo
y entra en el mismo commit. Las **50** claves de «Ver referencia» resuelven en los dos árboles, y
el buscador da **26 términos idénticos y 10 que sólo cambian el rótulo de sección**, sobre 36.
La ficha de **masas** pasa de **14 filas a 63** con los cinco bloques de la decisión (5), y la de
**fuentes embolígenas** de **18 a 31** con las sensibilidades y los predictores de embolia; cada
cifra se leyó **en imagen**, con las tres reglas de folio comprobadas en el pie o la cabecera, y
la tabla de control está en `docs/CONTROL_MASAS_P25.md`. **La fila sin fuente de la OMS sale** y
**la cláusula que exponía lo pendiente también**, por la regla del 08/11. **El papel es idéntico a
HEAD**: 121 escenas, 148.572 claves y 55.297 celdas, cero diferencias. Lo cubren **TC-761** a
**TC-764**, con **TC-502**, **TC-509**, **TC-531**, **TC-534** y **TC-679** adaptados. ⚠️ **La
premisa central de la orden no se reprodujo**: las dos fichas **ya existían** desde PANT-11.
**Suite 773/779** en quince lotes, con los cuatro rojos de siempre más TC-551 y TC-557, los dos
intermitentes declarados, que pasan **4 de 4 aislados**; Semgrep **124/0**, Excel **457**,
celular **59 y 67 con 18 ALTA**, y Chrome y WebKit coincidiendo en los dieciséis cruces. Lo
declarado, en **P25-a**, **P25-b** y **P25-c**; el inventario, en
`docs/INVENTARIO_REFERENCIAS_P25.md`; la guía manual, en `docs/GUIA_PRUEBA_PANT25.md`.

**La tanda PANT-24 (2026-11-08) — cierre de textos de prótesis y de la Evidencia, y el tamaño
táctil del ⓘ.** SIETE commits. Sello **`v20261107-2204`**, md5 **`b8481a9b`**. La **TAVI sin un solo dato que indique
estenosis o insuficiencia protésica** dice «normofuncionante» en el informe y «TAVI
normofuncionante.» en el EN SUMA —con el paréntesis de medidas, porque ningún número medido
desaparece—; un **AT/ET de 1 o más** es un error de carga, así que la fila dice «Revisar los
valores» y el cociente deja de publicarse en el papel, lo que cierra **P18-b**; la cita
**`escGuchCiv`** declara su criterio como propio de la aplicación con el molde de PANT-22; el
corte del **trombo protésico grande** pasa a «10 mm o más» con su cita en la Figura 20; y el **ⓘ
de la Evidencia** gana una zona de toque de **44 × 42 px** en pantallas táctiles, con los 42
medidos sobre **129 pares de vecinos a 42,9 px**. **El decimal con coma sólo en pantalla**: el
papel tiene DOS diferencias autorizadas y un separador no es una. Lo cubren **TC-757** a
**TC-760**; **TC-289** adaptado, y es el caso que encontró la tercera fuente de insuficiencia
protésica. **P18-b** y **P18-d** quedan cerrados; lo declarado, en **P24-a**, **P24-b** y
**P24-c**; el inventario, en `docs/INVENTARIO_PANT24.md`; la guía manual, en
`docs/GUIA_PRUEBA_PANT24.md`.

**La tanda PANT-23 (2026-11-07) — la Evidencia, tanda 2 de 2.** Cuatro commits (el inventario,
el ORDEN, los GLOBOS y la cobertura en dos). Sello **`v20261107-1627`**, md5 **`224fd6ae`**. Pone el orden del
MODELO —la estenosis aórtica— en las **17** secciones que tenían el recuadro «Con lo contestado»
ARRIBA de las preguntas, y hace que los **473** globos de nota del panel abran el **cajón
flotante** y no su texto dentro de la fila: eran **105 en 17 secciones** los que lo abrían adentro,
y en Hemodinámica la fila pasaba de **43 a 637 px de alto**. **Ningún texto cambió** —28 secciones
idénticas byte por byte y 17 permutaciones puras, 502.468 caracteres de los dos lados— y **cero
citas se renumeraron**, porque el recuadro no emite un solo corchete. Lo cubren **TC-754**,
**TC-755** y **TC-756**; **TC-747 (F1)** quedó **invertido**. Lo declarado, **P23-a** y **P23-b**;
el inventario, en `docs/INVENTARIO_EVIDENCIA_P23.md`; la guía manual, en
`docs/GUIA_PRUEBA_PANT23.md`.

**La tanda LIMPIEZA-1 (2026-11-08) no toca `index.html`** —md5 `52f7573b`, sin cambio— y no
genera sello: la linea base sigue siendo la de PANT-22. Cuatro commits: el inventario, el
reparto de `docs/PENDIENTES.md`, el de `CLAUDE.md` y la cobertura. `CLAUDE.md` paso de 880.308
a **146.634 B** y `docs/PENDIENTES.md` de 1.007.449 a **888.548**, o sea de unos **472.000 a
unos 259.000 tokens** entre los dos. Lo cubre **TC-753**; lo declarado, **L1-a** y **L1-b**.

<!-- /L1:INDICE -->
### La Evidencia de un sector no incluido, y los textos que comparaban fuentes — «PANT-22» (2026-11-07)

- **OCHO commits —contados con `git log e727fe2..HEAD` AL CERRAR, y el commit que escribe este
  número entra en la cuenta— y los SEIS de código se hicieron enteros.** `9bc3e5c` (1, el
  inventario, que no toca una línea de la app) · `97ff7b6` (2) · `ab6624d` (3) · `1f7cff0` (4) ·
  `3109186` (5) · `ff61952` (6a, los casos, las mutaciones y el sello) · `1c4ace3` (5b, las TRES
  cadenas de Referencias que el censo no vio) · **éste** (6b, la documentación).
  Sello **`v20261107-1137`**, md5 **`52f7573b`**. Al empezar, `origin/main` =
  `HEAD` = **`e727fe2`**, el cierre de PANT-21, ya publicado, con md5 `439f6bb0` y el pendrive
  `DISK_IMG` montado.
  **El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**
  ⚠️ **EL COMMIT 6a SELLA ANTES DE LA VERIFICACIÓN Y EL 6b NO VUELVE A SELLAR**, porque no toca
  `index.html`: así el árbol que la suite, el barrido, el A/B, los dos motores y el celular midieron
  es exactamente el que queda commiteado.

- **EL DEFECTO QUE EL MÉDICO REPORTÓ SE REPRODUJO CON EL GESTO REAL.** Con un TAPSE de 14 mm y un
  E/e′ de 16 cargados y **sin incluir ningún sector avanzado en el informe**, el panel de Evidencia
  abría igual «Constricción pericárdica — diagnóstico», «Perfil hemodinámico — presiones y
  resistencias estimadas por eco» y «Amiloidosis cardíaca — algoritmo diagnóstico». Hoy no abre
  **ninguna** de las trece, y con el sector incluido su sección sale **idéntica** a HEAD.

- **UN SOLO MECANISMO EN UN SOLO LUGAR.** `_indSectorIncluido(av)` vive justo antes de `IND_SECS`,
  se consulta en **`indicRender`** —el **único** punto de armado, censado: lo llaman `indicAbrir` y
  `_indRepintarConservando`— y se declara con la propiedad **`av`** de la entrada, el mismo patrón
  con que `amiloSecs` declara `soloHoja` y `omitir`. **TRECE** entradas la tienen; las **treinta y
  dos** que no son de un sector avanzado **no se tocan**, y una sección sin `av` no se filtra.
  ⚠️ **LEE EL MISMO INTERRUPTOR QUE LEE EL INFORME Y NO UNA COPIA DEL CRITERIO**: `amiloIntegrado`,
  que es el que `amiloEnInforme()` consulta para armar la hoja del PDF. Con un predicado propio, el
  día que ese interruptor cambie el panel y el informe discreparían sobre el mismo sector.
  ⚠️ **Y LA LLAMADA VA PELADA, SIN `typeof`**: si la función no existiera, un `typeof` devolvería
  falso en silencio; pelada tira `ReferenceError`, lo caza el try/catch de `indicRender` y la
  sección no se pinta. Las dos formas de fallar terminan del lado que el médico pidió. Es el mismo
  fail-closed que `amiloEnInforme` aplica a `omitir`.

- **LA AMILOIDOSIS SON DOS CLAVES Y EL ETE CINCO**, así que `av` acepta una lista y **alcanza con
  UNA**. Lo fijan TC-748 (D1) y (D2): con una sola el ayudante dice sí, y **la otra sola sigue en
  NO**, que es lo que prueba que no es un alias.

- **P22-b QUEDA VACÍO, Y ES UNA MEDICIÓN**: censados los **dieciséis** sectores de `amiloSecs`,
  **los dieciséis comparten UN interruptor**, así que no hubo ninguno que parar por falta de
  criterio. **`wilk` y `teer` no tienen sección de Evidencia** y eso no es una parada: no hay nada
  que filtrar, y **TC-748 (F3)** se pone rojo el día que la ganen.

- **EL DATO SIGUE SINCRONIZADO, QUE ES LA MITAD DEL PEDIDO**, medido por el gesto real **y** por una
  siembra muda, y también **después** de armar el panel: el perfil hemodinámico sigue calculando su
  índice cardíaco y su gasto, el módulo de constricción sigue recibiendo el dato y el HFA-PEFF sigue
  puntuando, con el sector **sin integrar** en las tres.

- ⚠️ **EL PANEL NO NECESITÓ UN MECANISMO DE REPINTADO, Y SE MIDIÓ POR QUÉ.** Es un overlay
  `position:fixed` con `z-index:300` y el botón «📎 Integrar al informe» de un sector queda
  **tapado** por él —`document.elementFromPoint` devuelve `indic-overlay`—, así que para incluir o
  sacar hay que cerrar el panel, y al reabrirlo `indicRender` lo rearma. El punto 2c se cumple **por
  construcción** y **no se agregó nada**. Con el panel sin secciones se muestra el mensaje que la
  app **ya tenía**: cero frases nuevas.

- ⚠️ **Y TC-322 NO SE ROMPE, contra lo que la orden anticipa**: ese caso llama a `S.fn()` **directo**
  y el filtro no lo alcanza. **No se adaptó.**

- **VEINTINUEVE CADENAS REESCRITAS**, cada fuente por lo que **ella** dice, en su propia oración y
  con su hoja y su folio intactos: **siete** en Hemodinámica y en la prótesis mitral —la nota del
  Forrester, el ⓘ del índice cardíaco con sus folios 30, 2 y 162, el ⓘ de la resistencia vascular
  con sus dos bandas, y las cuatro del desajuste protésico— y **veintidós** en el resto de la
  Evidencia y en Referencias, más el encabezado de la tabla de `critMCH`.
  ⚠️ **NINGÚN NÚMERO, HOJA, FOLIO, TABLA NI CLASE SE PERDIÓ**, contado **valor por valor** contra
  HEAD en las diez secciones medidas y en Referencias. **El único valor que sale en toda la tanda es
  el «1,1 cm²/m²»** del ejemplo de la prótesis mitral, que era el valor que **ilustraba la
  contradicción** y no vive en ningún otro lado de la sección → **P22-a**, y lo fija **TC-751 (C3)**.

- ⚠️ **EL CENSO NO SE HACE POR GREP, Y ESTÁ MEDIDO**: los mismos patrones devuelven **469** líneas y
  casi todas son **comentarios**. El filtro que sirve cuenta comillas y se queda con lo que está
  **dentro de una cadena literal** —**89** al abrir la tanda, **46** al cerrarla— y se confirma en el
  **DOM abierto** con los globos de cada fila desplegados, de 3.906 a 18.947 caracteres por sección y
  **75.136** en Referencias. **CONTROL POSITIVO** en los dos commits: las **seis** cadenas viejas,
  inyectadas, se detectan las seis. **CONTROL NEGATIVO**: la válvula tricúspide y la reparabilidad
  mitral dan cero en los **dos** árboles.
  ⚠️ **LAS DOS FORMAS QUE QUEDAN NO CAEN BAJO LA REGLA**: son «el folio impreso coincide con la hoja
  del PDF», que es la **regla de folio** de una fuente —cómo se numera— y no una comparación con
  otra.
  ⚠️ **Y «no gradúa» TIENE USOS LEGÍTIMOS** en las secciones de válvula, donde el sujeto es un
  gradiente o una tabla: vive en `PROH_TRAMO` y no en `PROH`, o daría un falso rojo.

- ⚠️ **CUATRO DENOMINADORES VACÍOS, CORREGIDOS ANTES DE CREERLE A LA MEDICIÓN.** La sonda sembraba
  `tdf_ip_rf` y `esub_grad_medio`, que **no existen** —son `ip_grado` + `tdf_func_vd` y
  `esub_gradiente_medio`—, y abría la pestaña `'referencias'`, que es **`'refs'`**: con los tres mal,
  dos secciones y Referencias **entera** medían sobre **cero** caracteres. Y un **rojo falso** de
  TC-751 (E4): `evRefPintar` pinta las fichas **sólo al abrir su subpestaña**, así que el DOM de
  Referencias daba 88.054 caracteres con cero apariciones de lo que esa condición vigila — se mide en
  el **registro** `EV_REG`, con su propio denominador.

- **DOS COSAS PARADAS, en P22-a**: la **tabla** de siete filas de `critMCH`, comparativa **por
  diseño** —se le cambió el encabezado y las filas no se tocaron—, y la entrada de bibliografía
  **`escGuchCiv`**, cuyo aviso de que el criterio de la app diverge de su fuente no se puede
  reescribir sin declarar ese criterio como propio, que es una decisión clínica.

- **CINCO CASOS NUEVOS, TC-748 a TC-752**, con sus denominadores y sus controles negativos, y los
  cinco **caen contra `e727fe2` por condiciones y NINGUNO por excepción**.
  ⚠️ **EL HELPER `__t.avInc` ES IDEMPOTENTE PORQUE `amiloIntegrar` ES UN TOGGLE**: llamarlo sobre un
  sector ya integrado lo **RETIRA**. Lo pagó TC-752, cuya escena dejaba hemodinámica **afuera**
  —`integrar=1 · integrado=false`— porque el bloque (D6b) de **TC-537**, del mismo lote, ya la había
  integrado; y retirar **no borra el textarea**, así que su texto seguía ahí en 736 caracteres y el
  síntoma no se parecía a la causa. Las **cinco** llamadas pasan por el helper, y **(D6b) recibió la
  misma guarda**: hoy es más fuerte, porque ya no depende del estado que le deje el caso anterior.
  ⚠️ **NI UNA EXPRESIÓN REGULAR EN LOS CASOS NUEVOS, y se midió por qué**: el cuerpo de un caso es un
  template literal, así que `/\s+/g` llega como `/s+/g` y **reemplaza las «s» por espacios** —
  «Estenosis aortica» pasaba a «E teno i aortica» y **ningún título emparejaba**. Los dos
  normalizadores recorren `charCodeAt`.
  ⚠️ **Y EL ACENTO GRAVE DENTRO DE MI PROPIO COMENTARIO**, por decimosexta tanda seguida, en el
  cuerpo de un caso. Lo cazó `node --check`.

- **DIECISIETE BLOQUES DE CASOS VIEJOS ADAPTADOS, cada uno con el motivo escrito**: **TC-533**
  (los conteos de `IND_SECS`, con **(D3) INVERTIDA**, que es el día que esa condición anunciaba),
  **TC-534**, **TC-535**, **TC-537**, **TC-544**, **TC-510**, **TC-349** y **TC-610** (**(D2)
  INVERTIDA**), y **TC-669 a TC-673** (el filtro en (D0) y **(D2) INVERTIDA** en los cinco).
  ⚠️ **Y CINCO MÁS QUE LA CORRIDA COMPLETA DESTAPÓ, NO EL CENSO**, y es el modo de falla que este
  archivo ya documenta diez veces: **TC-520**, **TC-553** y **TC-554** medían una sección de
  Evidencia de un sector avanzado **sin integrar el sector**, así que ganan su `avInc` y una
  condición de denominador —(F0b), (A9b) y (D0b)— que declara que el sector quedó incluido; y
  **TC-532 (C8)(D8)** y **TC-545 (C6)** quedan **INVERTIDAS**, porque exigían la frase «no tienen
  fuente» y «Ninguna guía de la biblioteca publica un recuento así» que el commit 5 reescribió:
  hoy exigen la frase NUEVA **y** que la vieja ya no esté. **Los cinco pasan 5/5 contra `e727fe2`**
  con el mismo archivo de casos, así que eran consecuencia autorizada y no una regresión; y
  **TC-532 y TC-545 caen ahí por sus tres condiciones invertidas**, o sea que siguen
  discriminando.

- **35/35 MUTACIONES DIRIGIDAS MUERTAS**, en worktree y **nunca** sobre el vivo, con el md5 del árbol
  vivo **idéntico** antes y después. La **36 se retiró declarada** (P22-a).
  ⚠️ **EL PRIMER BARRIDO DEJÓ TRECE SOBREVIVIENTES Y SE REPARTIERON EN TRES CLASES**: **siete huecos
  reales**, con siete condiciones nuevas; **dos equivalentes a nivel de sección** —la condición
  miraba la sección entera y la mutación movía una oración, así que hoy miden **dentro** de la
  oración—; y **cuatro mal escritas o mal dirigidas**.
  ⚠️ **Y LAS ANCLAS SE VERIFICAN ANTES DE CORRER EL BARRIDO** (`--anclas`): el worktree había quedado
  en HEAD y las treinta y cinco daban **x0**, que se lee igual que «no hay cobertura». Se rehizo con
  `git worktree add --detach` sobre el commit exacto.

- **A/B contra `e727fe2`, con el PDF y el PPT generados de verdad: 114 escenas, 23.256 claves,
  52.098 celdas de Excel y CERO diferencias de superficie firmada** —informe en los tres estilos, EN
  SUMA, las **457** columnas clave por clave, los **1.010** campos, el Laboratorio, el PDF en sus
  seis plantillas y el PPT con sus 25 textos—. **Las 61 diferencias de pantalla son el control
  positivo**, y las 61 caen en claves del panel de Evidencia.

- **Línea base al cierre: suite 761/767**, en **catorce** lotes cubriendo los **767 casos
  distintos** —contados nombre por nombre, cero duplicados—, en UNA sola pasada sobre el árbol
  sellado, con el pendrive `DISK_IMG` **verificado al abrir, en los CATORCE lotes y al cerrar**
  (dieciséis verificaciones) y el md5 de `index.html` **idéntico** antes y después
  (`52f7573b`). Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más
  **TC-551 y TC-557**, los dos intermitentes declarados. **Ningún rojo nuevo.**
  ⚠️ **LOS DOS SE CARACTERIZARON COMO MANDA ESTA CASA**: TC-551 pasa **2 de 2** corrido aislado
  —el chorro de la orejuela sin pausar la animación, que `COR-f` declara— y **TC-557 da 2 rojos
  de 4 en el árbol nuevo y 1 de 4 contra `e727fe2`**, con cuatro corridas de cada lado y la misma
  firma `00000 44x44` de `elementFromPoint` fuera del viewport que `TGA-h` documenta: es
  preexistente, y esta tanda **no toca el mecanismo de los ⓘ**.
  ⚠️ **Y LA PRIMERA CORRIDA COMPLETA DIO 756/767 CON CINCO ROJOS MÁS, LOS CINCO MÍOS**, y por eso
  esa cifra no es la línea base: los cinco de arriba. Están adaptados y la cifra sale de la
  corrida **limpia**, de una sola pasada sobre el mismo árbol sellado y con el archivo de casos
  final.

- **CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1440, 1000, 768 y 390 px
  × dos temas), con **UNA sola combinación de valores en los dieciséis**: **cero** secciones de
  sector avanzado sin incluir ninguno, el mensaje que la app ya tenía, **una** con la constricción
  incluida, **cero** formas prohibidas en Hemodinámica, en la prótesis mitral y en la
  constricción, **cero** desplazamiento horizontal, **cero** textos recortados y **CERO errores
  de consola y de página en los dos motores**. El panel mide 820 / 820 / 744 / 366 px.
  ⚠️ **El único hallazgo de Referencias es la cadena declarada** —«Lo que la tabla dice de sí
  misma: … no publica una tercera de obstrucción severa»—, que no cae bajo la regla.
  ⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema.

- **Semgrep 124 WARNING / 0 ERROR**, la línea base, sin un aviso nuevo. **Sin huérfanos nuevos.**
  **Cero campos guardados nuevos**, **Excel 457** con las mismas claves y **ningún id cambió**.
  **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta.

- **Dónde está todo:** `docs/mapa/pant22-evidencia-sectores.md` (**mapa NUEVO**, 9,0 KB),
  `docs/INVENTARIO_EVIDENCIA_P22.md` (el inventario de solo lectura del commit 1), las fichas de los
  cinco casos en `docs/mapa/tests-fichas-748.md` (**archivo propio**, porque `tests-fichas.md` está
  en 34,2 KB), **cuatro mapas con un puntero cada uno** —medidos ANTES de escribir:
  `a-evidencia-textos.md` 10,1 KB, `c1-hemodinamica.md` 15,2, `panel-evidencia.md` 22,7 y
  `tests-punteros-tandas.md` 29,7—, `docs/fuentes/FUENTES.md` → «La tanda PANT-22» con las
  veintinueve cadenas y su tabla «Cambios de evidencia», `docs/REGISTRO_TANDAS.md` → el bloque de la
  tanda, `docs/GUIA_PRUEBA_PANT22.md` → la guía manual en **18** pasos, y `docs/PENDIENTES.md` →
  **P22-a** (tres textos y la mutación retirada) y **P22-b** (**vacío a propósito**), con las tres
  premisas que no se reprodujeron y el intermitente preexistente de TC-533 (E0).

### La Evidencia de prótesis, una sección por válvula — «PANT-21» (2026-11-07)

- **DIEZ commits —contados con `git log e716871..HEAD` AL CERRAR, y el commit que escribe este
  número entra en la cuenta— y los SIETE puntos de la orden se tocaron, con el 4a PARADO por
  medición.** `3ed6627` (1) · `2a64425` (2) · `e36de3f` (3) · `4b38f74` (4) · `69a5868` (5) ·
  `b231bd0` (6) · `438828b` (7a, los casos y el sello) · `6838911` (7b, lo que el barrido
  destapó) · el 7c (la condición del último superviviente) · **éste** (7d, la documentación).
  Sello **`v20261107-0025`**, md5 **`439f6bb0`**. Al empezar, `origin/main` = `HEAD` =
  **`e716871`**, el cierre de PANT-20, ya publicado, con md5 `a99b0db9` y el pendrive `DISK_IMG`
  montado.
  **El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**
  ⚠️ **EL COMMIT 7a SELLA ANTES DE LA VERIFICACIÓN Y LOS TRES ÚLTIMOS NO VUELVEN A SELLAR**,
  porque no tocan `index.html`: así el árbol que la suite, el barrido, el A/B, los dos motores y
  el celular midieron es exactamente el que queda commiteado.

- **LAS CINCO GUÍAS, EN IMAGEN, Y LAS CINCO REGLAS DE FOLIO COMPROBADAS EN EL PIE O LA CABECERA
  IMPRESOS.** ESC/EACTS 2025 **final** (102 hojas, folio = hoja + 4634): la **Recommendation
  Table 17 entera** a 300 ppp en dos tramos —hoja 66, **folio 4700** impreso en el encabezado— y
  su **Figura 20** (hoja 65, **folio 4699**). ACC/AHA 2020 (folio = hoja + 71): hojas 79, 81 y 83,
  folios **e150**, **e152** y **e154**. ASE 2024 (folio = hoja + 1): **Figura 13 y Tabla 5** en la
  hoja 18, **folio 19**; la obstrucción por trombo, calcificaciones o pannus en la hoja 9, folio
  10; las causas de estenosis mitral en la hoja 24, folio 25. ACC/AHA 2025 de congénitas (folio =
  hoja + 114): hoja 75, **folio e189**. ESC 2020 de congénitas **inglesa** (folio = hoja + 562):
  hoja 60, **folio 622**.

- **LA TABLA 17 NO ESTÁ DIVIDIDA POR VÁLVULA, Y ESO ES LO QUE ORGANIZA LA TANDA.** Trece filas en
  seis grupos. **Ninguna de clase III.** ⚠️ **Y NINGUNA FILA DE PRÓTESIS PULMONAR**, verificado
  fila por fila: sus únicas posiciones nombradas son la **aórtica** (fila 6, **transfemoral**) y la
  **mitral o tricuspídea** (fila 7, **transvenoso**). Por eso la pulmonar se arma con las guías de
  congénitas, que es lo que la decisión del médico manda.

- ⚠️ **EL COMMIT 4a SE PARÓ, Y ES UNA MEDICIÓN: a la sección mitral NO LE FALTABA NINGUNA FILA.**
  Censado sobre el árbol anterior, `PROTM_REC_2025` ya traía **doce** claves —las doce filas de la
  Tabla 17 que alcanzan a esa posición— con su clase y su nivel, coincidiendo fila por fila con lo
  leído en imagen, y `PROTM_REC_AHA_2020` las **cinco** de la guía americana. No se agregó una sola
  pregunta. **Lo fija TC-744 (C0)**, que se pone rojo tanto si una desaparece como si alguien
  agrega una decimotercera creyendo que falta.

- **TRES SECCIONES NUEVAS Y UNA AMPLIADA.** `IND_SECS` pasa de **42 a 45**: `Prótesis aórtica`
  (12 preguntas), `Prótesis tricúspide` (12) y `Prótesis pulmonar` (11), más la mitral, que ya
  existía. Cada una va **pegada a la de su válvula nativa** porque es la que **ocupa su lugar**.
  ⚠️ **Ningún título es prefijo de otro ni tiene otro por prefijo**: `IND_SECS` se recorre por el
  prefijo del título, y los cuatro divergen en su **segunda palabra**.

- **LA AÓRTICA DEJA DE DECIR «esta sección no aplica».** `_indEA` devolvía una tarjeta cuyo texto
  decía «esa es otra tabla, la de reintervención, **que esta aplicación todavía no implementa**».
  Hoy devuelve `null` —igual que las tres mitrales nativas con una prótesis mitral— y la que ocupa
  su lugar es `_indProtA`. ⚠️ **El predicado es el MISMO en las dos**: con dos distintos existiría
  un estado en que se ven las dos, o ninguna.

- **EL ORDEN ES UNA OPCIÓN POR SECCIÓN, `ordenProt`, Y SÓLO LAS CUATRO DE PRÓTESIS LA TRAEN.**
  Pone el orden que el médico fijó —preguntas, «Con lo contestado», causas, «Ver detalle» plegado,
  bibliografía— e **implica el molde de preguntas**, porque ese molde ES el orden que la decisión
  pide. Medido: **cero diferencias de DOM en TODAS las demás secciones**, en los cuatro anchos.
  ⚠️ **LAS CAUSAS VAN DESPUÉS DE LO QUE LA SECCIÓN CONCLUYE, Y ESO SON DOS LUGARES DISTINTOS**:
  «Con lo contestado» es `adapt` en tres de ellas y es **`recom`** en la **mitral**, que concluye
  con `_protmRecom` desde antes. Con `adapt` van antes del «Ver detalle»; sin `adapt`, después de
  la conclusión visible.

- **UN SOLO AYUDANTE DE CAUSAS, PARAMETRIZADO POR VÁLVULA.** `_indCausas(lista, decide)` y
  `_indCausasHTML(cs, nota)`. `decide(clave)` devuelve **tres** estados y los tres usan los iconos
  de la leyenda que el panel ya imprime: `true` → ✅ «la rama que el algoritmo señala», `false` →
  — «la hermana, medida y descartada», `null` → ❓ «no decidible». ⚠️ **Sin esa distinción, una
  causa no decidible saldría con la marca de «medido y no alcanza el criterio»**, que es una
  afirmación que esta aplicación no puede sostener.

- **QUÉ SE MARCA SOLO, Y DÓNDE NO HAY BLOQUE.** En la **aórtica**, sólo el **hiperflujo** y el
  **desajuste**, que son las que la **Figura 13** decide con el **cociente de VTI** y la **EOA
  indexada** que la app ya calcula. Medido con su control positivo y su negativo: con el cociente
  en 0,33 y el área en 0,92 sale «hiperflujo ✅ · desajuste —», y con el **mismo** cociente y el
  área en 0,39 se da vuelta; con el cociente en 0,21 las cinco salen ❓.
  En la **mitral**, **ninguna**: la guía da una **lista** (hoja 24, folio 25) y **no un
  algoritmo**. Y la **tricúspide** y la **pulmonar** **no llevan bloque**, porque la ASE 2024 trae
  **una sola** enumeración de causas —la mitral— y su Tabla 19 y su Tabla 15 publican **cortes y
  no causas**. Las dos secciones lo **DICEN** en una de sus notas. → **P21-a**.

- ⚠️ **UNA PREMISA DE ARCHIVO NO SE REPRODUJO.** La orden nombra la ESC 2020 de congénitas «en
  inglés»; el archivo `Baumgartner_2020_Cardiopatias_Congenitas.pdf` está en **español** y tiene
  **79 hojas**, así que no cumple `folio = hoja + 562` y sus hojas 52, 60 y 61 no son las que el
  índice describe. La inglesa es **`ESC congenitos en ingles 2020.pdf`**, 84 hojas, y su **hoja 60
  imprime 622**. Se usó la inglesa. → **P21-a**.

- ⚠️ **Y LAS DOS PARTES DEL MISMO DOCUMENTO NO USAN EL MISMO OPERADOR EN EL TROMBO GRANDE**: la
  Tabla 17 imprime «**>10 mm**» y su Figura 20 «**≥10 mm**». Las dos leídas en imagen. La app no
  aplica ese corte a ningún número suyo: lo publica como texto, con la forma de la tabla, que es
  la que rige. → **P21-a**.

- **UNA SOLA PREGUNTA SE PRE-RESPONDE DESDE UN CAMPO, y sólo porque significa EXACTAMENTE lo
  mismo**: `ea_pvl_origen` en «paravalvular» o «mixta» es Sí, en «central» es No y vacío es sin
  dato. Medido: con «central» su control **ni siquiera se dibuja** y las preguntas bajan de siete a
  seis, que es el contrato de `_indFilaOrigen`. ⚠️ **Censado: la app NO tiene campo de síntomas, de
  riesgo quirúrgico ni de trombosis protésica**, así que las demás se contestan a mano.

- **38/38 MUTACIONES DIRIGIDAS MUERTAS**, en worktree y **nunca** sobre el vivo, con el md5 del
  árbol vivo **idéntico** antes y después (`439f6bb0`), en 1,0 min.
  ⚠️ **EL PRIMER BARRIDO DEJÓ DOCE SOBREVIVIENTES Y SE REPARTIERON EN CUATRO CLASES.** **Seis
  huecos reales**, con nueve condiciones nuevas: nada miraba que la sección estuviera **registrada
  en `IND_SECS`** —sacarla la dejaba fuera del panel con todo en verde—; faltaban las **escenas de
  borde de la Figura 13**, así que mover el corte del cociente de 0,30 a 0,25, el del área de 0,85
  a 0,75 y dejar de mirar el área pasaban los tres en verde; y **la cita se contaba sobre el JOIN**
  de las cinco causas y de las once preguntas, así que quitarle la hoja y el folio a UNA seguía
  encontrándolos en las otras. **Dos miraban el OBJETO y no el HTML**: romper lo que `ordenProt`
  HACE pasaba en verde porque el objeto seguía igual. **Y dos estaban mal declaradas**: la del
  orden de la mitral apuntaba al caso del emisor, y la de la sección ajena a un caso que no
  siembra ninguna congénita. Un decimotercero sobrevivió al **segundo** barrido, y era otro hueco:
  el control negativo **busca** la primera sección sin `ordenProt`, así que si una se lo gana la
  búsqueda elige otra — hoy esa sección se siembra y se exige **por nombre**.

- **SEIS CASOS NUEVOS, TC-742 a TC-747**, con sus denominadores y sus controles negativos, y los
  seis **caen contra `e716871` por 35 condiciones y NINGUNA por excepción**, verificado alternando
  sólo `index.html` con el mismo archivo de casos. Los accesores llevan guarda a propósito: contra
  el árbol anterior tres de las cuatro funciones de sección **no existen**.

- **TRES CASOS VIEJOS ADAPTADOS, cada uno con el motivo escrito**: **TC-322** (tres escenarios
  nuevos; ese caso se pone rojo tanto al borrar una sección como al agregarla), **TC-533** (el
  conteo de `IND_SECS`, 42 → **45**) y **TC-291**, **INVERTIDO**, y es el día que ese caso
  anunciaba: afirmaba que con una prótesis `_indEA` publica la tarjeta «no aplica». Hoy exige que
  la nativa se calle **y** que la de prótesis exista con sus preguntas, así que puede fallar por
  los dos lados.

- ⚠️ **TRES TRAMPAS QUE ESTA TANDA PAGÓ, Y LAS TRES SON DE ESCRITURA.** (1) **El acento grave
  dentro de MI PROPIO comentario**, en el cuerpo de un caso — **tres veces**, y es la decimoquinta
  tanda seguida que lo paga; lo caza `node --check` y lo previene **contar** los acentos graves del
  cuerpo de cada caso y exigir el número exacto. (2) **La barra invertida de un literal de
  expresión regular** no sobrevive al template literal: `/ESC\/EACTS 2025/` llegó como
  `/ESC/EACTS 2025/` y dio «Invalid regular expression flags»; se cerró **no usando ninguna
  expresión regular**. (3) **Los títulos de los recuadros del panel NO van en mayúsculas en el
  HTML** —la mayúscula la pone el CSS con `text-transform`—, así que buscarlos con la forma que el
  DOM muestra devuelve −1 sobre un recuadro que **sí** está.

- **A/B contra `e716871`, con el PDF y el PPT generados de verdad: 108 escenas comparables, 22.032
  claves y CERO diferencias de superficie firmada**, informe en los tres estilos, EN SUMA, las **457** columnas de Excel
  clave por clave, los campos, el Laboratorio, el PDF en sus seis plantillas y el PPT. Las **96**
  diferencias de pantalla son el control positivo, y las 96 caen en tres claves del panel de
  Evidencia: `_evTexto`, `_evN` y `_evSecs`.
  ⚠️ **El arnés gana CUATRO escenas propias** —una por válvula en el estado alterado que abre el
  bloque de causas—: sin ellas el cero sería un control negativo sobre escenas que no alcanzan la
  zona que la tanda toca.

- **Línea base al cierre: suite 756/762**, en **catorce** lotes cubriendo los **762 casos
  distintos** —contados nombre por nombre, en el orden DEL ARCHIVO y con una guarda que compara lo
  listado con lo ejecutado—, en UNA sola pasada sobre el árbol sellado, con el pendrive `DISK_IMG`
  **verificado al abrir, en cada uno de los catorce lotes y al cerrar** (dieciséis verificaciones)
  y el md5 de `index.html` **idéntico** antes y después (`439f6bb0`). Los rojos son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-551 y TC-557**, los dos intermitentes declarados.
  ⚠️ **LOS DOS SE CARACTERIZARON COMO MANDA ESTA CASA, y los dos pasan 3 DE 3 CORRIDOS AISLADOS**:
  TC-551 es el que `COR-f` declara —mide el chorro de la orejuela sin pausar la animación— y
  TC-557 el que `TGA-h` declara, con la firma de `elementFromPoint` fuera del viewport.
  **Ningún rojo nuevo**, y los **seis casos nuevos y los tres adaptados en verde**.
  ⚠️ **Y 762 LISTADOS CONTRA 762 DISTINTOS**: cero duplicados, contado nombre por nombre antes de
  repartir los lotes.

- **38/38 MUTACIONES DIRIGIDAS MUERTAS**, en worktree y **nunca** sobre el vivo, en 1,0 min, con el
  md5 del árbol vivo **idéntico** antes y después (`439f6bb0`). Cada mutación declara **su** caso.

- **CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1440, 1000, 768 y 390 px ×
  dos temas), y la única diferencia entre motores es de **métrica de fuente**: de 2 a 5 px en el
  alto de una sección. En los dieciséis: las **cuatro** secciones abriendo, el panel con sus
  **cinco** secciones despiertas, el orden `encabezado · grid · contestado · causas · Ver detalle ·
  bibliografía` en la aórtica y `encabezado · grid · conclusión · causas · Ver detalle ·
  bibliografía` en la mitral, **7 / 4 / 7 / 11** preguntas contestables, **CERO** botones de
  respuesta por debajo de 30 px de alto (21 / 8 / 21 / 33), los folios de cada sección presentes,
  **cero** desplazamiento horizontal del cuerpo y **CERO errores de consola y de página en los dos
  motores**.
  ⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema con
  `channel: 'chrome'`.
  **El mismo cruce contra `e716871` es el control, y reproduce la premisa**: el panel abre con
  **DOS** secciones y la **única** de prótesis que existe es la **mitral**; las otras tres no están.
  ⚠️ **Y LOS CINCO TEXTOS RECORTADOS DEL PANEL SON PREEXISTENTES**: el control da **5** en los
  dieciséis cruces de los **dos** árboles y en los dos motores, con `scrollH` en cero en los
  treinta y dos.
  **Alto del contenido visible por sección, en Chrome** (la sección abierta con sus plegables
  cerrados): aórtica **1257 / 1257 / 1300 / 2211** px a 1440, 1000, 768 y 390; mitral **1160 /
  1160 / 1196 / 1818**; tricúspide **778 / 778 / 794 / 1328**; pulmonar **1233 / 1233 / 1472 /
  2052**.

- **Semgrep 124 WARNING / 0 ERROR**, la línea base, sin un aviso nuevo. **Sin huérfanos nuevos.**
  **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base exacta.
  **No empeoró.**

- **Semgrep 124 WARNING / 0 ERROR**, la línea base, sin un aviso nuevo. **Sin huérfanos nuevos.**
  **Cero campos guardados nuevos**, **Excel 457** con las mismas claves y **ningún id cambió**.
  17 de 19 bloques de JS inline parsean, idéntico a HEAD.

### El catálogo en la mitral, la tricúspide y la pulmonar — «PANT-20» (2026-11-06 y 07)

- **DOCE commits —contados con `git log 694e9e3..HEAD` AL CERRAR, y el commit que escribe este
  número entra en la cuenta— y los SIETE de código se hicieron enteros.** `e189031` (1) ·
  `2ab58d5` (2) · `45a0b04` (3) · `f1663a5` (4) · `4ca40fc` (5) · `05032c5` (6) · `97f249c` (7)
  · `3a93fd7` (8a, los casos apenas parsean) · `72ad932` (8b, la cobertura de las dos fichas) ·
  `411e0d7` (8c, el sello) · `1dc29f0` (8d, lo que el barrido destapó) · **éste** (8e, cobertura
  y documentación). Sello **`v20261106-2156`**, md5 **`a99b0db9`**. Al empezar, `origin/main` =
  `HEAD` = **`694e9e3`**, el cierre de PANT-19, ya publicado, con md5 `298cc61d` y el pendrive
  `DISK_IMG` montado.
  **El push lo corre Maicol: esta tanda tenía orden expresa de NO pushear.**
  ⚠️ **EL COMMIT 8c SELLA ANTES DE LA VERIFICACIÓN Y LOS DOS ÚLTIMOS NO VUELVEN A SELLAR**,
  porque no tocan `index.html`: así el árbol que la suite, el barrido, el A/B, los dos motores y
  el celular midieron es exactamente el que queda commiteado, y no hay tres líneas de diferencia
  que declarar al cerrar. Es la forma que POP-B y PANT-17 dejaron escrita.
  ⚠️ **POR DECIMOSÉPTIMA VEZ SEGUIDA EL RENGLÓN DE TAMAÑO QUE SE ENCONTRÓ ESTABA BIEN**, y se
  verificó de las dos formas que esta casa manda: `git show 694e9e3:index.html` da **167.525**
  líneas, **12.160.653** bytes y el md5 **`298cc61d`**, los tres idénticos a lo que decía.

- **LAS CINCO TABLAS, EN IMAGEN A 300 ppp, Y LA REGLA DE FOLIO COMPROBADA EN CADA HOJA.**
  ASE 2024 (Zoghbi, *JASE* 2024;37:2-63), **folio = hoja + 1**, comprobado en el **pie** impreso
  de las hojas pares y en el **encabezado** de las impares, hoja por hoja y no deducido de dos.
  **A7** (hoja 61, folio 62): 12 modelos, 26 filas de tamaño, **82** celdas con dato. **A9**
  (hoja 62, folio 63): 8 modelos, 28 tamaños, **190** celdas más **6** «NA» impresos. **A8**
  (hoja 61, folio 62). **Tabla 15** (hoja 32, folio 33) y **Tabla 19** (hoja 35, folio 36), las
  dos de obstrucción protésica.

- ⚠️ **EL ± SE LEE POR SU FUENTE, Y ES MÁS BARATO QUE LA GEOMETRÍA DE PANT-19.** El PDF lo
  codifica como el carácter **«6»**, que es por lo que la capa de texto devuelve «11 6 6» por
  «11 ± 6». PANT-19 lo resolvió midiendo el **exceso de ancho** del glifo, con umbral; esta tanda
  encontró la razón: el ± es un **token aparte con fuente `AdvPS586B`**, distinta de la de los
  dígitos (`AdvPSA183`), así que se separa **por el nombre de la fuente** y sin umbral.

- ⚠️ **CUATRO PREMISAS NO SE REPRODUJERON, Y LAS CUATRO SON DE ESTRUCTURA.**
  1. **La A7 tiene CUATRO formas de celda y la orden supone una** —y su propia nota al pie
     declara dos—: media con desvío, **mediana con rango intercuartílico**, valor único y
     **límite superior**. La celda del catálogo era `[media, desvío]`; ganó un **tercer elemento
     opcional** con el texto impreso, que la pantalla publica **tal cual**. Medido: **9** celdas
     de límite y **56** con texto impreso sobre 82. Un **límite no tiene valor central**, así que
     no da diferencia en desviaciones ni EOA indexada predicha → **P20-a**.
  2. **La A8 no es modelo × tamaño: es referencia × situación**, dos de sus tres columnas
     numéricas dicen «NR» y `vt_morf` **no tiene opción de implante transcatéter**. Se cargó con
     **su propia forma** y **sin un solo consumidor** → **P20-b**.
  3. **La A9 está TRANSPUESTA**, y asignar columna a modelo por la cercanía del encabezado falla
     en **2 de 4** bloques: hubo que leerla en la imagen.
  4. **La pulmonar tiene sólo TRES campos medidos**: no existe en la app un campo de tiempo de
     aceleración ni de área para una prótesis pulmonar → **P20-c**.

- **EL BOTÓN DE LA MITRAL VA EN SU PROPIA FILA, Y ESO DEJA A TC-522 EN VERDE POR CONSTRUCCIÓN.**
  Su fila de morfología es un `grid` de **tres** con el ancho acotado al botón «Insuficiencia»
  que ese caso vigila, y un cuarto hijo apretaría las tres celdas por debajo de su piso —que es
  justo lo que PANT-19 midió para pararlo (**P19-e**)—. La fila nueva es **hermana** de la de
  tres, con `margin-top:-6px`, y los anchos de la grilla salen **idénticos** a los cuatro anchos
  (483 / 275 / 706 / 328 px), medido antes y después.

- **UN SOLO COMPONENTE PARA LAS CUATRO POSICIONES, Y LO QUE SE AGREGA ES UNA ENTRADA POR
  VÁLVULA.** `VMOD_POS` pasa de una a cuatro entradas y el catálogo se elige por **`VMOD_TABLA`**,
  un dueño único nuevo: el día que entre otra posición se agrega una fila. **El repintado no hubo
  que tocarlo en ninguna de las tres columnas** —`ESPEJOS_VIVOS`, `RECALC_MODULOS` y el final de
  `limpiarCampos`—, porque `vModSyncTodos` recorre `Object.keys(VMOD_POS)`.

- **EL PPM MITRAL SALIÓ A SU DUEÑO ÚNICO, `_vmPpmClasificar`.** Estaba dentro de `vmProtEOA`, y
  la entrada de la mitral lo necesita desde el componente: con la regla copiada, los dos lados
  podrían graduar distinto el mismo desajuste el día que un corte se mueva.
  **La tricúspide y la pulmonar NO publican PPM** —ninguna de sus tablas da el área indexada
  esperada—, así que su entrada lo declara en `null` y el pintor publica en su lugar la **EOA
  indexada predicha** a secas, **sin veredicto**.

- **LA CONVERSIÓN DE UNIDAD ES DEL CAMPO Y NO DE LA TABLA.** La A9 publica la velocidad pico de
  la onda E en **m/s** y el campo de la app está en **cm/s**: la entrada declara `fac:100` y el
  pintor convierte la media **y el desvío** antes de restar. Medido con la Carbomedics Standard
  31, que espera 1,4 ± 0,19 m/s: **140 da +0.0 DE, 178 da +2.0, 121 da −1.0 y 102 da −2.0**.
  ⚠️ **Sin convertir el desvío, 178 habría dado «+20 DE»**, que es un número que ningún eco
  produce y que el médico habría leído como un error de la aplicación.

- **DOCE CAMPOS GUARDADOS NUEVOS Y DOCE COLUMNAS DE EXCEL** (445 → **457**), cuatro por válvula,
  todos con guión **BAJO** y **ocultos con `display:none`** y no con `type="hidden"`: en un
  hidden el `value` y el `defaultValue` son el mismo atributo y «Nuevo estudio» no los limpiaría
  (**P14c-g**). Recorren las **siete** listas y sólo dos necesitaron tocarse —la salida del Excel
  y el mapa del importador—; las otras cinco los toman por su prefijo.
  ⚠️ **NINGÚN ENCABEZADO DEL EXCEL CONTIENE «EOA» NI «AEO»**, que es la condición que un caso
  existente exige desde PANT-19: las columnas de área se llaman «AVm de referencia mitral»,
  «AVT de referencia tricúspide» y «Área de referencia pulmonar».

- ⚠️ **LA PREMISA DEL COMMIT 7 SE DESMINTIÓ A FAVOR DE LA APP, Y ESO CAMBIÓ LO QUE HABÍA QUE
  HACER.** La orden supone que la tricúspide y la pulmonar se graduaban con cortes de válvula
  **nativa**; medido, la app ya aplica `VT_PROT_T19` y `VP_PROT_T15`, que son las dos tablas de
  **prótesis** y coinciden **fila por fila** con las imágenes. Lo que faltaba eran las **fichas
  de Referencias**: la subpestaña de protésicas pasa de **cinco a siete**, las dos nuevas nacen
  cerradas, con su hoja, su folio y el folio de su tabla de valores esperados, y **sin un globo
  nuevo**.

- ⚠️ **EL DEFECTO QUE ME HICE EN EL COMMIT 7 Y QUE CAZÓ LA SONDA: las dos fichas quedaron FUERA
  del contenedor.** Mi ancla cerraba a la vez la tarjeta de endocarditis **y** el contenedor
  `ref-protesicas`, así que las fichas existían, el buscador las indexaba y el médico que
  navegara por las solapas **no las encontraba nunca**. Se revirtió con
  `git show HEAD:index.html > index.html` y se rehízo con un ancla de seis líneas. **Lo fija
  (G2) de TC-741**, que pregunta por `contains` y no por existencia.
  ⚠️ **Y UN SEGUNDO, DE PLANTILLA: `TFILA1` CONTIENE `FILA1`.** `replace('FILA1', …)` corrompió
  la tabla de la tricúspide —publicaba las filas de la pulmonar con «T» sueltas—. Se cerró con
  marcadores únicos y un aserto de que cada uno aparece exactamente una vez y ninguno queda.

- ⚠️ **EL DEFECTO MÁS CARO DE LA TANDA FUE MÍO Y SE LLEVÓ UN CASO ENTERO: UN MARCADOR DE
  PROTECCIÓN NO PUEDE CONTENER LO QUE SE VA A REEMPLAZAR.** Al pasar los conteos del Excel de
  445 a 457 protegí el nombre `TC-445` con el marcador `@@TC445@@` —que **contiene** «445»—, así
  que la expresión regular lo reescribió a `@@TC457@@` y la restitución dejó
  `caso('@@TC457@@', …)`: **el caso desapareció de la suite**. Lo encontró **contar los casos
  distintos** —755 contra 756— y no la lectura. La lección quedó escrita en
  `docs/mapa/tests-punteros-tandas.md`.

- **40/40 MUTACIONES DIRIGIDAS MUERTAS**, en worktree y **nunca** sobre el vivo, en 2,2 min, con
  el md5 del árbol vivo **idéntico** antes y después (`a99b0db9`). Cada mutación declara **su**
  caso y el reparto es limpio: TC-736 **8** · TC-737 **6** · TC-738 **8** · TC-739 **5** ·
  TC-740 **4** · TC-741 **8** · TC-731 **1**. Las 40 anclas aparecen **exactamente una vez** en
  `index.html`, verificado **antes** de correr el barrido —que es lo que PANT-19 pagó con siete
  anclas que no aplicaron por escribirlas con secuencias `\uXXXX` en vez del carácter real—.
  ⚠️ **EL PRIMER BARRIDO DEJÓ TRES SOBREVIVIENTES Y LAS TRES DIJERON COSAS DISTINTAS.** **Un
  hueco real**: la 18 le pone a la entrada de la mitral el clasificador de PPM **aórtico** —que
  existe, está expuesto y también devuelve una categoría—, y las condiciones (D0) a (D3) llaman
  al clasificador mitral **directo**, así que ninguna ataba la **publicación** a su dueño; nació
  **(D4)**, que **busca su escena en vez de adivinarla**: los cortes mitrales (0,90 y 1,20) y los
  aórticos (0,65 y 0,85) coinciden en casi todo el rango, así que recorre tres modelos por cinco
  pares de peso y talla hasta dar con uno donde los dos veredictos difieran, y **si ninguno los
  separa el denominador lo DICE**. **Una mal dirigida**: la 21 rompe la búsqueda por palabra del
  componente **único**, y la mata **(B3b) de TC-731**, de PANT-19 —«ifecta» cae en MEDIO de
  «Trifecta»—, así que declarada al caso de esta tanda sobrevivía **sobre cobertura que ya
  existía**. **Y una mal escrita**: la 40 cambiaba el **rótulo** de una fila de la ficha pulmonar
  y la fila seguía ahí, así que la condición que cuenta filas con celda de dato no podía fallar.
  ⚠️ **Y arreglar el arnés costó una corrida por un resbalón propio:** los dos comentarios nuevos
  se escribieron con `/* */`, que en un archivo de Python **no es un comentario**.

- **SEIS CASOS NUEVOS, TC-736 a TC-741**, con sus denominadores y sus controles negativos, y los
  seis **caen contra `694e9e3` por 52 condiciones y NINGUNA por excepción**, verificado en un
  worktree alternando sólo `index.html` con el mismo archivo de casos. **Los cinco adaptados
  también caen ahí**, que es lo que confirma que discriminan.

- **CINCO CASOS VIEJOS ADAPTADOS, los cinco conteos de inventario y los cinco míos**: **TC-135**
  y **TC-479** (las columnas del Excel), **TC-502** y **TC-509** (las fichas de Referencias,
  38 → **40**, y el reparto de la solapa Válvulas, 12 → **14**) y **TC-632**.

- **Semgrep 124 WARNING / 0 ERROR**, la línea base, sin un aviso nuevo. **Sin huérfanos nuevos.**
  El diff de la tanda son **426 líneas agregadas y 33 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `694e9e3`, de las que **400** no son comentario, con **cero**
  `innerHTML`, `eval(` y `new Function` nuevos y cero claves ni contraseñas.

- **Línea base al cierre: suite 750/756**, en **catorce** lotes cubriendo los **756 casos
  distintos** —contados nombre por nombre, con una guarda que compara lo listado con lo
  ejecutado: **756 de 756**—, en UNA sola pasada sobre el árbol sellado, con el pendrive
  `DISK_IMG` **verificado al abrir, en cada uno de los catorce lotes y al cerrar** (dieciséis
  verificaciones) y el md5 de `index.html` **idéntico** antes y después (`a99b0db9`). Los rojos
  son **TC-223, TC-376, TC-390 y TC-406**, los cuatro de siempre, más **TC-551 y TC-557**, los
  dos intermitentes declarados: **TC-551 pasa 2 de 2 corrido aislado** —el chorro de la orejuela
  sin pausar la animación, que `COR-f` documenta— y **TC-557 cae IDÉNTICO contra `694e9e3`**, con
  la firma `00000 44x44` de `elementFromPoint` fuera del viewport que `TGA-h` declara, así que no
  es de esta tanda. **Ningún rojo nuevo, y los seis casos nuevos en verde.**
  ⚠️ **Y LA PRIMERA CORRIDA COMPLETA DIO 745/756 CON CINCO ROJOS MÁS, LOS CINCO MÍOS**, y por eso
  esa cifra no es la línea base: **TC-135**, **TC-479**, **TC-502**, **TC-509** y **TC-632**, los
  cinco conteos de inventario. Están adaptados y la cifra de arriba sale de la corrida **limpia**,
  de una sola pasada sobre el mismo árbol sellado y con el archivo de casos final.

- **A/B contra `694e9e3`, con el PDF y el PPT generados de verdad: 104 escenas, 127.696 claves y
  47.528 celdas de Excel. Las 2.808 diferencias de superficie firmada son el INVENTARIO DEL
  FORMULARIO y nada más**, y las tres clases son el mismo hecho: **1.248** son los doce campos
  nuevos (104 × 12), **1.248** las doce columnas nuevas y **312** los tres conteos (`_camposN`,
  `_camposClaves`, `_excelN`). **Ninguna clave de informe, EN SUMA, PDF, PPT ni Laboratorio
  difiere**, verificado clave por clave con un barrido que las clasifica una por una: **CERO
  «otras»**. Los doce traen valor en **6** escenas —las que cargan un modelo— y están **vacíos en
  98**; `p20sinMod` es el control y da cero. **Excel 445 → 457 con doce agregadas y CERO
  perdidas**; campos **998 → 1010**, los doce autorizados y **ninguno perdido**.
  ⚠️ **Y SUS «0 DIFERENCIAS DE PANTALLA» SON UN CONTROL NEGATIVO, Y SE DECLARA**: ese arnés no
  abre el componente ni mira su tarjeta. Lo que lo mide son `scripts/_probe_pant20mod.mjs` y la
  sonda de dos motores.

- **CHROME Y WEBKIT COINCIDEN EN LOS DIECISÉIS CRUCES** (dos motores × 1440, 1000, 768 y 390 px ×
  dos temas), con **UNA** diferencia entre motores y es de métrica de fuente: **3 px** en el ancho
  del botón (128 contra 131). En los dieciséis: las **tres** secciones abiertas, los **tres**
  botones en **44 px de alto**, **ajeno=0 en los 48** —ningún toque cae en otro control—, la fila
  **propia** del botón mitral **hermana** de la grilla de tres, esa grilla con sus **tres** hijos
  `vm_morf, vm_tipo_im, vm_carp` intactos, la tarjeta **flotante** a 1440 y 1000 y **hoja fija
  abajo** a 768 y 390, **dentro** de la pantalla, cerrando con **Escape** y **devolviendo el foco
  al botón**, las **siete** fichas con la pulmonar y la tricúspide **dentro** del contenedor y
  **cerradas**, **cero** desplazamiento horizontal, **cero** textos recortados y **CERO errores de
  consola y de página**.
  **El mismo cruce contra `694e9e3` es el control, y reproduce las premisas**: los tres botones
  **NO EXISTEN**, la fila propia en falso, **cinco** fichas con cero pulmonar y cero tricúspide,
  y la grilla de tres **idéntica** —o sea que TC-522 no se movió—, con el mismo `scrollH=0` y
  `recortados=0`.
  ⚠️ **El único error de consola de ese árbol es del arnés**, `ERR_FILE_NOT_FOUND`, porque se
  carga de una copia en el temporal: lo que la tanda D2 ya documenta. El árbol vivo da **cero** en
  los dieciséis.
  ⚠️ **WebKit de Playwright no es Safari, y se declara.** Chrome va por el del sistema con
  `channel: 'chrome'`.
  ⚠️ **Y LA PRIMERA CORRIDA DE ESA SONDA MIDIÓ SOBRE UN DENOMINADOR VACÍO**: los tres botones
  informaban **0×0** y la tarjeta no abría en los dieciséis cruces, que se lee igual que «el
  componente no está». Faltaba abrir las tres secciones con `toggleEteSeccion` sobre los ids
  `ete-seccion-valv-*`. Se validó el cuerpo en **un** cruce antes de gastar la corrida entera.

- **CELULAR: 59 hallazgos a 360 px y 67 a 390, con 18 ALTA en cada ancho** — la línea base
  exacta. **No empeoró.**

- **Dónde está todo:** `docs/mapa/pant20-catalogo-tri-pulm.md` (**mapa NUEVO**, 14,2 KB),
  `docs/INVENTARIO_PROTESIS_P20.md`, las **dos** transcripciones celda por celda
  —`docs/TRANSCRIPCION_A7_P20.md` y `docs/TRANSCRIPCION_TRICUSPIDE_P20.md`—, las fichas de los
  seis casos en `docs/mapa/tests-fichas-736.md` (**archivo propio**, porque `tests-fichas.md`
  está a menos de 1 KB del techo), **cuatro mapas con un puntero cada uno** —medidos ANTES de
  escribir: `protesis-valvular.md` 23,4 KB, `referencias-subpestanas.md` 28,2,
  `tests-punteros-tandas.md` 27,4 y `protesis-tri-pulm.md` 19,1—, `docs/fuentes/FUENTES.md` →
  «La tanda PANT-20» con la regla de folio comprobada en cada hoja, las notas al pie literales,
  las dos tablas de obstrucción transcritas y su tabla «Cambios de evidencia»,
  `docs/REGISTRO_TANDAS.md` → el bloque de la tanda, `docs/GUIA_PRUEBA_PANT20.md` → la guía
  manual en **24** pasos, y `docs/PENDIENTES.md` → **SEIS** cosas declaradas (**P20-a** a
  **P20-f**).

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
