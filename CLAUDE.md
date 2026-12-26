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
| `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` | las secciones de tanda cerradas que estaban aca —de PANT-19 hacia atras, de TGA a VAL-PPT, y los lotes **27, 26, 25, 24 y 23** que archivaron el lote 29 y el 30— | `grep -nE "^### "` y `sed -n` por rango |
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
| **Tocar la FRASE DE LA AORTA EN EL PAPEL** —la de calibre normal, la de un segmento dilatado, el sujeto de cada uno de los cinco segmentos, el índice dentro del paréntesis, o por qué un segmento sin clasificar no se nombra— | `docs/mapa/l51-aorta-papel.md` |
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
| **Tocar el MODO DE MEDIR al pasar de imagen** —la marca de paso, el dueño único que suelta la herramienta, por qué `medHerr` admite la cadena vacía, el clic que todavía calibra, o por qué la tira SÍ sigue apagando—, **el CÍRCULO de las cuatro filas de ÁREA** con la guarda `f[11]` que ya no usa nadie, **la TABLA DE SIMPSON VACÍA** con su única fila y su círculo rojo, o el **único «Guardar en biblioteca»** de ese panel | `docs/mapa/l52-visor-medir-simpson.md` |
| **Tocar el SIMPSON o el VOLUMEN DE LA AI del visor** —la fila de cada vista, la tabla del medio, los tres círculos de terna, el método de `fevi_met`—, **el PAR de una fila con su campo del informe** —las cuatro fuentes de `_medAppCampo`, los 33 pares declarados, el `f[9]` de las áreas—, **el VTI mitral en dos filas**, o **la barra de reproducir de una imagen fija y las dos ✕ de Imágenes** | `docs/mapa/l22-simpson-lean-circulos.md` |
| **Tocar una VENTANA del Simpson** —que cada par se guarde aparte, que cada trazado se dibuje sólo en su imagen, el dueño único de «ir a la ranura i», la guarda de no pisar una fase hecha—, **el Simpson en el PANEL DE LA DERECHA** con su selector arriba, **por qué las filas del A4C NO llevan círculo**, o **el VOLUMEN DE LA AI**: su almacén por ventana, el biplano, su único círculo y su globo | `docs/mapa/l17-simpson-ventanas-volumen-ai.md` |
| **Tocar la NOTA ⓘ de una fila del panel «Orientación según hallazgos», su BOTÓN PARA AGRANDAR o su ESCALERA DE ESCAPE**: el empate de `z-index` que la dejaba detrás del panel, el censo de los 141 globos, el dueño único `data-ori-max`, el corte de 560 px del celular o el observador de captura que sólo anota | `docs/mapa/l31-orientacion-panel.md` |
| **Tocar «MEDIR» EN UNA FILA de un cajón del visor** —qué vista contesta si falta calibrar y en cuál se arma la herramienta—, **las MARCAS de medición al REPRODUCIR**, **el ÁREA del VD por cuadro**, o **una de las SIETE filas nuevas de «Causas a considerar»** (las tres estenosis, la insuficiencia pulmonar, los trastornos sectoriales y las dos aurículas) | `docs/mapa/l16-vista-cajon-marcas-orientacion.md` |
| **Tocar el FLUJO del Strain VI del visor** —el cineloop abierto que se da por elegido, los botones de ventana, la lista filtrada, el contorno por cuadro, «Rehacer»/«Quitar»/«Empezar de nuevo», «Elegir otro cineloop»—, **la CALIBRACIÓN** —el aviso al lado de «Etiqueta:», la puerta al tocar la imagen, la vuelta a la herramienta—, **el «Guardar en biblioteca» y el «Limpiar» ÚNICOS de los dos cajones**, o **el reparto de texto entre la columna y el globo ⓘ de los tres paneles de deformación** | `docs/mapa/lote14-strain-calibracion-guardar.md` |
| **Tocar el MAPA DE STRAIN POR TERRITORIOS del VISOR** —sus SEIS sectores, su leyenda de nueve rótulos entre cuadritos, el color del texto sobre cada tramo, el radio derivado del alto de la leyenda o la fórmula por pared— | `docs/mapa/pr13-mapa-sgl-visor.md` |
| **Tocar el TAMAÑO DE LETRA de los textos que la app copia con formato, el corte de ESPESOR PARIETAL RELATIVO, el rango de NT-proBNP de la casilla del HFA-ICOS, o la PALETA del mapa de SGL del VISOR** —sus ocho tramos, su gris, su leyenda o por qué TC-201 cambió de lado— | `docs/mapa/pr12-copiado-rwt-paleta.md` |
| **Tocar la TABLA «Cálculos de strain»** —su línea única por celda, los nombres cortos, los tres íconos en SVG, el motivo que vive en el tooltip del ícono apagado o sus medidas—, **el CUERPO ÚNICO de letra del PDF «Tipo Word»**, **el AIRE que separa un recuadro de nota del bloque que sigue** en las nueve plantillas, **la REGLA de lo que una celda del bull's eye acepta**, **el cartel de FEVI/SGL** o **el REDONDEO de los promedios y las razones del strain** | `docs/mapa/pr9-tabla-pdf-sgl.md` |
| **Tocar el BOTÓN DE ICONO del resumen de válvulas, el ARRASTRE de los cuadros con su intercambio y su marcador de destino, el COPIADO CON FORMATO de los dos botones, el TEXTO de los datos numéricos —la mayúscula inicial, los renglones de mensaje omitidos, la línea mitral, los tres grupos del VI—, el PDF «Tipo Word» rehecho, la ENTRADA DE DATOS del SGL —el violeta de arranque, el ciclo, el guion, el signo, el aviso— o la tabla «CÁLCULOS DE STRAIN»** | `docs/mapa/pr8-cuadros-copiado-strain.md` |
| **Tocar la PALETA del bull's eye de strain** —los ocho tramos entre −20 y +20, el gris de SIN DATO, el borde que cae a la derecha o el color del número—, **el botón «Ingresar datos numéricos»** con su casilla y su convención de signo, **el guardado de los segmentos** con la migración de los cinco estados viejos, **las dos leyendas**, **los patrones de ejemplo recoloreados** o **la hoja del PDF con los DOS bull's eye** —la tabla arriba a la derecha y el texto debajo de ella— | `docs/mapa/pr7-paleta-strain-numeros.md` |
| **Tocar el ENCABEZADO de un documento** —de dónde sale el nombre de la institución, la línea gris que no se imprime, el logo a la derecha, el nombre editable de la hoja del Informe—, **el EDITOR SOBRE LA HOJA de Configuración** —sus dos modos, el cuerpo como una sola zona editable, las SEIS convenciones con el «## » nuevo, lo que queda fijo, los dos cierres, «Guardar como modelo» o «Volver al texto original»—, o **los DOS DOCUMENTOS EN BLANCO**: sus dos claves fijas, su contenido mínimo, su nombre, «Vaciar», las dos casillas de firma o la firma que nunca queda sola | `docs/mapa/pant33-editor-hoja-blancos.md` |
| **Tocar la HOJA DE UN DOCUMENTO en pantalla** —el botón en el rincón derecho, la A4 en milímetros con su cuerpo en puntos y su zoom, el pegado como texto llano, el clic en el fondo con su confirmación—, **la CONSTANCIA en tres oraciones**, **el LOGO a la izquierda con el nombre centrado**, **el cuerpo y el SALTO DE HOJA de los tres consentimientos**, **las casillas DIBUJADAS de la declaración**, **las hojas comunes sin título**, o **la CASILLA DE PPT de «Prótesis valvulares» con su diapositiva** | `docs/mapa/pant31-hoja-ppt.md` |
| **Tocar el GUARDADO de un estudio** —el atado a su ficha, la pregunta única de «este estudio ya está guardado» con sus tres salidas, el aviso de que el paciente ya tiene estudios en otra fecha, la marca de «hay cambios sin guardar» de «Nuevo estudio», o la NORMALIZACIÓN de la identidad del paciente que comparten las claves de duplicado y los tres importadores— | `docs/mapa/l48-guardar-sin-duplicar.md` |
| **Tocar «IMPRIMIR» de un documento** —el iframe oculto con su `blob:`, `docImprimirConfirma`, el cartel de salida con «Descargar el PDF», el reloj de 8 s o por qué no se usa `autoPrint`—, **o las IMÁGENES SIN PACIENTE**: el grupo único «Sin paciente asignado» con su orden y su numeración, el panel lateral como único mecanismo para elegir y borrar, el visor con «Borrar esta imagen», las dos lápidas de los pintores de la bandeja, **las FLECHAS y las TECLAS ← → de ese visor** —su dueño `igVisorIr`, las cuatro guardas, por qué el lightbox `clnkb-ver` no podía pasar de imagen—, o por qué medir sin estudio quedó parado | `docs/mapa/l49-imprimir-sinpaciente.md` |
| **Tocar la FECHA de un consentimiento con el informe SIN paciente** —el dueño único `docSinPaciente`, `docFechaTxt`, las rayas del `pacid`, de la tabla de firmas y de la frase de firma, y por qué la constancia no entra—, **el CLIC EN LA ZONA OSCURA de al lado de la hoja** —por qué `event.target===this` solo no se disparaba nunca y qué hace `docFondoHoja`—, o **el botón «Descargar»**: el emisor único `docPdfBajar`, el nombre de archivo sacado del título, y qué hace «Imprimir» de verdad | `docs/mapa/l47-documentos-fecha-descargar.md` |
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
| **Tocar la FRASE DEL PAPEL en fibrilación auricular** —el patrón monofásico, su dueño único `_diastFAFrase`, las cuatro salidas de `afirm`, por qué en FA no se publica ningún grado, o los cortes de la ASE/EACVI 2016 contra lo que su folio 295 imprime— | `docs/mapa/diastolica-fa.md` § «La FRASE DEL PAPEL en FA» |
| **Sacar o reponer una frase POR LA NEGATIVA del informe de función diastólica** —las nueve que salieron, el respaldo de `generarInforme`, por qué «indeterminada» se queda, o las cinco superficies de papel enumeradas una por una— | `docs/mapa/l50-diastolica-sin-negativas.md` |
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
| **Agregar o correr un caso de prueba** | `docs/mapa/tests.md` · los casos tanda por tanda en `docs/mapa/tests-punteros-tandas.md` · fichas en `docs/mapa/tests-fichas-1257.md` (TC-1257 a TC-1260), `docs/mapa/tests-fichas-1252.md` (TC-1252 a TC-1256), `docs/mapa/tests-fichas-1246.md` (TC-1246 a TC-1250), `docs/mapa/tests-fichas-1240.md` (TC-1240 a TC-1245), `docs/mapa/tests-fichas-1232.md` (TC-1232 a TC-1234), `docs/mapa/tests-fichas-1225.md` (TC-1225 a TC-1229), `docs/mapa/tests-fichas-1219.md` (TC-1219 a TC-1224), `docs/mapa/tests-fichas-1214.md` (TC-1214 a TC-1218), `docs/mapa/tests-fichas-1102.md` (TC-1102 a TC-1106), `docs/mapa/tests-fichas-1097.md` (TC-1097 a TC-1101), `docs/mapa/tests-fichas-1093.md` (TC-1093 a TC-1096), `docs/mapa/tests-fichas-1089.md` (TC-1089 a TC-1092), `docs/mapa/tests-fichas-1085.md` (TC-1085 a TC-1088), `docs/mapa/tests-fichas-1080.md` (TC-1080 a TC-1084), `docs/mapa/tests-fichas-1051.md` (TC-1051 a TC-1057), `docs/mapa/tests-fichas-1042.md` (TC-1042 a TC-1050), `docs/mapa/tests-fichas-1035.md` (TC-1035 a TC-1041), `docs/mapa/tests-fichas-971.md` (TC-971 a TC-977), `docs/mapa/tests-fichas-872.md` (TC-872 a TC-881), `docs/mapa/tests-fichas-825.md` (TC-825 a TC-831), `docs/mapa/tests-fichas-821.md` (TC-821 a TC-824), `docs/mapa/tests-fichas-813.md` (TC-813 a TC-820), `docs/mapa/tests-fichas-807.md` (TC-807 a TC-812), `docs/mapa/tests-fichas-801.md` (TC-801 a TC-806), `docs/mapa/tests-fichas-795.md` (TC-795 a TC-800), `docs/mapa/tests-fichas-787.md` (TC-787 a TC-794), `docs/mapa/tests-fichas-769.md` (TC-769 a TC-777), `docs/mapa/tests-fichas-577.md` (TC-577 a TC-581), `docs/mapa/tests-fichas-572.md` (TC-572 a TC-576), `docs/mapa/tests-fichas-550.md` (TC-550), `docs/mapa/tests-fichas-538.md` (TC-538), `docs/mapa/tests-fichas-537.md` (TC-537), `docs/mapa/tests-fichas-536.md` (TC-536), `docs/mapa/tests-fichas-535.md` (TC-535), `docs/mapa/tests-fichas-532.md` (TC-532), `docs/mapa/tests-fichas.md` (TC-499 en adelante), `docs/mapa/tests-fichas-496-498.md`, `docs/mapa/tests-fichas-491-495.md` y `docs/mapa/tests-fichas-481-490.md` |
| **Tocar el DIBUJO ESTÁTICO de la mitral en ETE**: la tabla única de festones por ángulo, la geometría, la línea del plano, el giro, las tres vistas con sus LETRAS DE FESTÓN, **la ORIENTACIÓN de la TRANSGÁSTRICA** o el PDF | `docs/mapa/mitral-dibujo-estatico.md` |
| **Tocar los CUATRO DIBUJOS DE MEDIDAS TEER, los CRITERIOS TEER y sus cortes, el ESPEJO de la FEVI y el DSFVI del TEER, o las DOS PROFUNDIDADES DE COAPTACIÓN sincronizadas** | `docs/mapa/mitral-teer-criterios.md` |
| **Tocar algo que la tanda R2 corrigió** (21/10): las cinco opciones del derrame y la traducción del token viejo, el repintado de la VAB con el gesto de la pastilla, los seis puntos de la probabilidad de HTP, el e′ medial en tres tramos, el espesor relativo y el criterio por eco de la amiloidosis, el SGL y la calculadora de cardio-oncología, el síndrome intersticial difuso por zonas, el índice cardiaco y la RVS, o la orejuela | `docs/mapa/tanda-r2-correcciones.md` |
| **Tocar algo que la tanda R movió**: la lesión presente sin grado de la VAB, los cortes del TEER, la severidad de la disfunción del VD, el área de la AI, los grados del derrame, el taponamiento que ya no concluye, el VD/VI del TEP o los criterios declarados de Referencias | `docs/mapa/tanda-r-referencias.md` |
| **Tocar la sección de la VÁLVULA AÓRTICA BICÚSPIDE**: la disposición en tres columnas, las seis tarjetas ⓘ, los factores de riesgo con casilla, el DIBUJO y sus puntos sensibles, **la SIMETRÍA DE LAS CÚSPIDES y el ÁNGULO con que se dibuja**, **los SEIS dibujos por tipo y la ANIMACIÓN de la apertura**, **la FUNCIÓN VALVULAR derivada**, **el RESUMEN esquemático y su texto en Evidencia**, la morfología que sigue al tipo de fusión, la descripción del informe, el PDF o el recordatorio de la coartación | `docs/mapa/vab-bicuspide.md` |
| **Tocar el TACHO que elimina una imagen de la biblioteca o la ✕ chica que sólo la saca del PDF, el BOTÓN «Visor abierto» —cuál de los dos se ve y la ✕ que descarta la sesión—, el AVISO del cine que llegó con un solo cuadro, o el EJE LARGO del volumen biplano de la AURÍCULA** | `docs/mapa/l24-tacho-visor-cine-auricula.md` · las fichas en `docs/mapa/tests-fichas-1134.md` |
| **Tocar DÓNDE VIVE la tabla del SIMPSON o la del VOLUMEN DE LA AI** —la columna de su vista, el filtro por vista, la integrada del medio o los textos que dicen dónde está el resultado—, **la TABLA de la herramienta ÁREA** —su fila por área medida, los cuatro sub-botones o el FAC sin círculo—, **el TACHO de una fila del volumen de la AI o el ÁREA del mismo trazo**, **la PmAD y la PSAP del VISOR** —el selector de PVC retirado, `pmadEstimar`, la marca «provisoria» o la meta del guardado—, o **CUÁNTOS DECIMALES publica una fila del visor y qué recibe su campo del informe** | `docs/mapa/l25-tablas-area-pmad-decimales.md` · las fichas en `docs/mapa/tests-fichas-1137.md` |
| **Tocar cómo se MIDE un THP o un TDE en el visor** —la herramienta «THP» por pendiente con su cuenta y sus dos constantes, las filas por válvula, la conversión 0,29 entre las dos, la marca de una fila CALCULADA en sus tres superficies, o los textos que las describen— | `docs/mapa/l29-thp-pendiente.md` · las fichas, en su § 8 |
| **Tocar el EROA, el Vol-R o la FR POR PISA** —en cualquiera de sus cinco superficies—, **las filas CALCULADAS de la mitral o de la tricúspide del visor**, o **la banda de plausibilidad del THP mitral, del THP tricuspídeo o de las ondas tricuspídeas del cajón**: el dueño único `_pisaCadena`, el encadenamiento del redondeo, el `frDenom` obligatorio, los cuatro cables de `_DOP_BANDA_OTRA` o por qué la tricúspide no publica FR | `docs/mapa/l32-pisa-dueno-unico.md` |
| **Tocar una FILA del cajón Doppler de la TRICÚSPIDE o el ANILLO MITRAL** —los cinco dueños que hay que tocar para agregar una, el campo del informe de cada una con su unidad verificada, cuáles van sin «Medir» y por qué—, **la tabla CALCULADOS de cualquiera de las CUATRO válvulas** —sus dos canales, el E/A y el E/e′ al dueño puro `dopTricEstado`, la PAPm y la PAPd, la palabra «provisoria»—, **por qué la EROA, el Vol-R y la FR quedaron AFUERA**, o **el muestreo de TC-551** | `docs/mapa/l30-tricuspide-calculados.md` · las fichas de TC-1170 a TC-1174, en su § «Los casos» |
| **Tocar CUÁNDO SE VE una tabla del visor** —la regla de que cada tabla vive sólo en su botón, `_dopVisible` y `_d2Visible`—, **el COLAPSO DE LA VCI** con sus tres dueños y su nota en la tricúspide, **una FILA DE LA HERRAMIENTA ÁREA** —la que aparece al tocar el botón, el `f[11]` que le saca el círculo estando vacía, la escritura a mano, su ✕ que pregunta o el FAC—, **el AUTO-ARMADO de un grupo de una sola fila**, **la ✕ única del visor**, **la letra chica de las aurículas o el aviso de la AD en una A2C**, **la velocidad de ALIASING sin «Medir»**, o **la frase de la tabla del SIMPSON guardada con el estudio** | `docs/mapa/l28-tablas-por-boton.md` · las fichas en `docs/mapa/tests-fichas-1151.md` |
| **Saber QUÉ CLASE le pone la app a un DICOM que entra** —las cuatro, más el «no se sabe»—, **de qué fabricante se reconoce un cineloop guardado FUERA del pixel data estándar** (hoy: GE Vivid iq, grupo `GEMS_Ultrasound_MovieGroup_001`), la compuerta del contador `(7FE1,1037)`, la geometría de `(7FE1,1086)` con su comprobación, la velocidad de `(7FE1,1043)`, la etiqueta «Vista sin forma de abanico», o **qué quedó sin decodificar** (el abanico, el `TraceMovie` y el dato `CF`) | `docs/mapa/l40-dicom-ge.md` |
| **Tocar el VÍNCULO entre una línea dibujada y su FILA de la tabla** —dónde se estampa y por qué no en el sello, las dos guardas de `_medVincular`, los dos bordes que atan, lo que la ✕ de una fila se lleva o la degradación de una medición vieja—, **«Borrar» con sus DOS cableados**, **el renglón «en la app: X» tocable y por qué no lleva los 44 px**, **el menú de Exportar con sus dos niveles**, o **el exportador de imágenes SIN DATOS**: la lista blanca, la ficha anónima, el limpiador de metadatos y qué conserva | `docs/mapa/l45-vinculo-exportaciones.md` · el formato del paquete en `docs/FORMATO_PAQUETE_ANAHI.md` |
| **Tocar un CARTEL del visor, de la tabla de medidas, de un importador o de la biblioteca** —la frase única de la escala de tiempo que falta—, **el IMPORTADOR que reconoce un respaldo por su contenido**, **la ✕ de una fila de la tabla de medidas** —qué quita y qué nunca toca—, **adónde va una CAPTURA del visor** —su lugar en la biblioteca, su «＋ PDF» y la escala que hereda de su origen—, o **el SEMÁFORO de la escala** —sus cuatro estados, su símbolo, dónde se pinta y qué dice su cartel— | `docs/mapa/l44-carteles-capturas-semaforo.md` |
| **Tocar uno de los DOS VISORES DE IMÁGENES** —las imágenes «sin estudio» dentro de la galería y su modo en el visor de Guardados, «Medir» que mide ahí mismo sin saltar al estudio, adónde va una captura hecha desde ahí, los círculos apagados, «Importar»/«Exportar» siempre visibles, los TRIÁNGULOS de atrás y adelante de los dos visores o el botón PDF del visor de la biblioteca— | `docs/mapa/l41-visores-imagenes.md` |
| **Tocar la LISTA DE NAVEGACIÓN de la galería de Guardados** —que lleve los cineloops, el dueño único `_igGalIr` del salto, qué visor abre cada entrada, el contexto como tercer argumento de `_cineAbrir` o los extremos sin vuelta al principio—, **las IMÁGENES SIN ESTUDIO en «Elegir imágenes»** —su clave de tres partes, que se MUEVEN y no se copian, por qué no entran en «Exportar»— , **el ALCANCE de «Asignar a un estudio»**, o **el ÁREA de 32 px de un triángulo** | `docs/mapa/l42-galeria-triangulos.md` |
| **Tocar el NIVEL CHICO del visor de cineloop** —la clase `cine-chico`, quien la pide, las tres reglas de la hoja con su `!important`, por que manda el ancho y no el alto, o por que NO se reencaja al cambiar de nivel—, **la ETIQUETA del abanico que viaja al DISCO** —las dos claves del registro, el registro viejo sin inventarle una—, **el GUARDIA DE VERSION que vuelve a preguntar** —su ventana, sus dos disparadores— o **el AVISO DE CAMBIO DE DIA de la galeria** —su dueño unico, las dos puertas, y por que la lista ya mezcla pacientes— | `docs/mapa/l43-chico-dias-sello.md` · las fichas en `docs/mapa/tests-fichas-1214.md` |
| **Tocar el ABANICO de un cineloop del GE** —dónde está cada dato de la geometría y por qué no se lee ni por clave ni por posición, cuál eje del bloque es la profundidad, por qué la profundidad útil es la RESTA del rango, el plan, el remapeo bilineal, por qué `CurvedSurface` se queda en rectángulo, o los DOS textos del visor— | `docs/mapa/l42-abanico-ge.md` |
| **Tocar el VISOR de «Imágenes guardadas» con VIDEO, el PPT con el cuadro fijo y sus dos avisos, el MOTOR DE TERCIOS de las hojas de diagramas del PDF —el registro, el empaquetador, la CIA debajo del texto de congénitas y las capturas al final—, la CÁPSULA de la coartación sin guía, las dos citas que salieron del papel o el PODADOR del PPT de congénitas** | `docs/mapa/img3-visor-tercios.md` |
| **Visor de cineloop, medición, calibración, IndexedDB** | `docs/mapa/imagenes-visor.md` |
| **Tocar los DOS CIERRES del visor** —el «—» que achica un paso y la «X» que cierra definitivamente, con el botón «Cerrar» retirado—, **el nivel «solo imagen» y sus dos salidas**, **el rótulo «Ampliar visor» / «Reducir visor»**, **ADJUNTAR desde CeiboLink sin abrir el visor**, **dónde vive el VALOR de cada medida** —los dos cajones, las sesiones y `_medAreaVal`, con `cineDescartar` partido de `cineSoltarTodo`— **el dueño único del APAGADO de un botón del cartel de CeiboLink**, **los DOS CAJONES al abrir UN archivo de la vista previa, la biblioteca o «Imágenes guardadas»** —y por qué la calibración sí se va— o **la fila del ÁREA DE LA AI en las dos columnas** | `docs/mapa/l37-visor-cierre-valores.md` |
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
| **Tocar el CARTEL DE LLEGADA de CeiboLink** —cuándo se abre, sus botones por forma del envío, el singular y el plural de las repetidas—, **lo que el puente RETIENE** después de aceptar al estudio actual, **«Descartar» con cero nuevas**, o **la BURBUJA como bandeja de lo pendiente**: su contador, el eje `conBandeja`, la mordaza retirada del sondeo o la guarda de costo | `docs/mapa/l39-cartel-llegada-bandeja.md` |
| **Tocar la NOTA de «llegaron N, ninguna nueva» del panel de Configuración, el RENGLÓN de que las repetidas se descartan, o la BURBUJA de un aviso POSPUESTO** —qué la distingue de la que levanta el médico, por qué el cartel entra solo al liberarse el bloqueante, el número sin un pedido con token, o el clic con el bloqueante todavía puesto— | `docs/mapa/l35-nota-burbuja-pospuesta.md` |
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
| **Tocar el CORTE DE VÍNCULO de CeiboLink** —quién avisa que el puente dejó de reconocer este navegador, el censo de las 21 rutas con token y cuáles corren con Configuración CERRADA, los cuatro cableados del 401, el toast, `_clnkCorteVigente` / `_clnkCorteEscribir`, o el pestillo que atraviesa los casos de la batería | `docs/mapa/l34-corte-vinculo-fondo.md` |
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

⚠️ **Al 2026-12-17, tras el lote 45, los DOS archivos nuevos nacieron chicos y se midieron ANTES de
escribirlos, que es la regla**: `l45-vinculo-exportaciones.md` **9,4 KB** y `tests-fichas-1225.md`
**10,4 KB**. **Ninguno de los dos archivos de tests se tocó**, y es por lo mismo de siempre:
`tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en el techo o
por encima. Los dos punteros nuevos viven en la tabla de arriba, que es donde se busca.
**La próxima tanda que toque `tests-punteros-tandas.md` tiene que partirlo** — hace nueve tandas que
lo dice.
⚠️ **Y `CLAUDE.md` pesa hoy 435 KB**, medido con `wc -c`. La mudanza de ese lote sacó 148 líneas
(la PARTE B del lote 42) y el lote agregó su propia sección, así que el archivo **sigue creciendo
neto**: la regla de las tres tandas lo acota, pero no lo achica. **Medirlo con `wc -c` antes de
presupuestar contexto.**

⚠️ **Al 2026-12-22, tras el lote 47, los DOS archivos nuevos nacieron chicos y se midieron ANTES de
escribirlos, que es la regla**: `l47-documentos-fecha-descargar.md` **12,8 KB** y
`tests-fichas-1232.md` **8,1 KB**. **Ninguno de los dos archivos de tests se tocó**, por lo mismo de
siempre: `tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en
el techo o por encima. Los dos punteros nuevos viven en la tabla de arriba, que es donde se busca.
**La próxima tanda que toque `tests-punteros-tandas.md` tiene que partirlo** — hace diez tandas que
lo dice. Los tres mapas del módulo de documentos que el lote CONSULTÓ y no tocó se midieron también:
`pant30-documentos-protesis.md` **15,9 KB**, `pant33-editor-hoja-blancos.md` **15,6** y
`pant31-hoja-ppt.md` **20,3**.

⚠️ **Al 2026-12-23, tras el lote 49, los DOS archivos nuevos nacieron chicos y se midieron ANTES de
escribirlos, que es la regla**: `l49-imprimir-sinpaciente.md` **20,6 KB** y `tests-fichas-1240.md`
**11,5 KB** —los dos medidos al cierre, ya con el agregado de las flechas y la § 19 de los ocho
casos adaptados adentro—. **Ninguno de los dos archivos de tests se tocó**, por lo mismo de siempre:
`tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en el techo o
por encima. Los dos punteros nuevos viven en la tabla de arriba, que es donde se busca.
**La próxima tanda que toque `tests-punteros-tandas.md` tiene que partirlo** — hace doce tandas que
lo dice.
⚠️ **Y `CLAUDE.md` pesa hoy 471 KB**, medido con `wc -c`. La mudanza de este lote sacó 79 líneas (el
lote 46) y el lote agregó su propia sección, así que el archivo **sigue creciendo neto**: la regla de
las tres tandas lo acota, pero no lo achica. **Medirlo con `wc -c` antes de presupuestar contexto.**

⚠️ **Al 2026-12-25, tras el lote 50, `diastolica.md` CRUZÓ el techo Y SE PARTIÓ EN LA MISMA
TANDA, que es la primera vez que pasa.** Se midió ANTES de escribir —**31,4 KB**— y aun así la
sección nueva lo dejó en **35,9 KB**: la sección salió entera a
`docs/mapa/l50-diastolica-sin-negativas.md` (**5,1 KB**) y el mapa volvió a **32,1 KB** con un
puntero de seis líneas. El otro que creció, `diastolica-fa.md`, va de **6,6 a 12,5 KB** y le sobra
lugar. **Y ninguno de los dos archivos de tests se tocó**, por lo mismo de siempre:
`tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en el techo
o por encima; las fichas de los cinco casos salieron a `docs/mapa/tests-fichas-1246.md` (**8,8 KB**)
y su puntero vive en la tabla de arriba, que es donde se busca. **La próxima tanda que toque
`tests-punteros-tandas.md` tiene que partirlo** — hace trece tandas que lo dice.
⚠️ **Y AL CERRAR EL AGREGADO L50-d LOS DOS MAPAS QUE CRECIERON SE MIDIERON ANTES DE ESCRIBIR, que
es la regla, y a los dos les sobra lugar**: `l50-diastolica-sin-negativas.md` va de **7,7 a 12,5 KB**
y `tests-fichas-1246.md` de **8,8 a 12,1 KB**. **Ninguno de los dos archivos de tests se tocó** —
`tests-punteros-tandas.md` **36,4 KB** y `tests-fichas.md` **34,2**, los dos en el techo o por
encima—, y **no hubo mudanza de «Estado vigente»**: L50-d es el **mismo lote 50**, así que su
agregado va DENTRO de esa sección y siguen siendo tres, que es lo que **TC-753 (D3)** exige.
⚠️ **Y `CLAUDE.md` pesa hoy 490 KB**, medido con `wc -c` al cerrar L50-d.

⚠️ **Y `CLAUDE.md` pesaba 482 KB al cerrar la primera pasada del lote 50**, medido con `wc -c`. La mudanza de ese lote sacó 119 líneas
(el lote 47) y el lote agregó su propia sección, así que el archivo **sigue creciendo neto**: la
regla de las tres tandas lo acota, pero no lo achica. **Medirlo con `wc -c` antes de presupuestar
contexto.**

⚠️ **Al 2026-12-22, tras el lote 48, los DOS archivos nuevos nacieron chicos y se midieron ANTES de
escribirlos, que es la regla**: `l48-guardar-sin-duplicar.md` **17,0 KB** y `tests-fichas-1235.md`
**11,5 KB**. **Ninguno de los dos archivos de tests se tocó**, por lo mismo de siempre:
`tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en el techo o
por encima. Los dos punteros nuevos viven en la tabla de arriba, que es donde se busca.
**La próxima tanda que toque `tests-punteros-tandas.md` tiene que partirlo** — hace once tandas que
lo dice.
⚠️ **Y `CLAUDE.md` pesa hoy 446 KB**, medido con `wc -c`. La mudanza de este lote sacó 121 líneas
(el lote 45) y el lote agregó su propia sección, así que el archivo **sigue creciendo neto**: la
regla de las tres tandas lo acota, pero no lo achica. **Medirlo con `wc -c` antes de presupuestar
contexto.**

⚠️ **Al 2026-12-26, tras el lote 52, los DOS archivos nuevos se midieron ANTES de escribirlos, que
es la regla, y uno nació grande**: `l52-visor-medir-simpson.md` **20,7 KB** —17,8 al escribirlo y
20,7 al cerrar, con la § de la suite y los cinco adaptados adentro— y `tests-fichas-1257.md`
**6,9 KB**.
**Ninguno de los dos archivos de tests se tocó**, por lo mismo de siempre:
`tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en el techo
o por encima. Los dos punteros nuevos viven en la tabla de arriba, que es donde se busca. **La
próxima tanda que toque `tests-punteros-tandas.md` tiene que partirlo** — hace quince tandas que lo
dice.
⚠️ **Y LOS TRES MAPAS DEL VISOR QUE ESTE LOTE CONSULTÓ NO SE TOCARON, y es por su tamaño**:
`l25-tablas-area-pmad-decimales.md` **31,2 KB**, `l22-simpson-lean-circulos.md` **22,3** e
`imagenes-visor.md` **21,9**. El primero es el que describe las filas de área y el segundo los
círculos de terna, así que la tentación era agregarles una sección; con 31,2 KB, una sección de
este tamaño lo cruzaba. Salió a archivo nuevo.
⚠️ **Y `CLAUDE.md` pesa hoy 505 KB**, medido con `wc -c` al cerrar el lote 52 — y este renglón se
escribió primero diciendo **490 KB**, que era una cuenta de cabeza y no una medición. La mudanza de
este lote sacó **211 líneas / 17,5 KB** (el lote 49) y el lote agregó su propia sección, más grande,
así que el archivo **sigue creciendo neto**: la regla de las tres tandas lo acota, pero no lo achica.
**Medirlo con `wc -c` antes de presupuestar contexto**, no leer esto.
⚠️ **Al 2026-12-25, tras el lote 51, los DOS archivos nuevos nacieron chicos y se midieron ANTES de
escribirlos, que es la regla**: `l51-aorta-papel.md` **9,9 KB** —8,2 al escribirlo y 9,9 al cerrar,
con la § 8 de la guarda del punto solo adentro— y `tests-fichas-1252.md` **6,6 KB**.
**Ninguno de los dos archivos de tests se tocó**, por lo mismo de siempre:
`tests-punteros-tandas.md` está en **36,4 KB** y `tests-fichas.md` en **34,2**, los dos en el techo o
por encima. Los dos punteros nuevos viven en la tabla de arriba, que es donde se busca. **La próxima
tanda que toque `tests-punteros-tandas.md` tiene que partirlo** — hace catorce tandas que lo dice.
Y `ao2-segmentos-bicuspide.md`, que es el mapa de los cortes de aorta, **no se tocó**: la frase del
papel tiene dueño propio, así que su mapa salió a archivo nuevo en vez de engordar el suyo (14,7 KB).
⚠️ **Y `CLAUDE.md` pesa hoy 500 KB**, medido con `wc -c` al cerrar el lote 51. La mudanza de este lote
sacó 189 líneas (el lote 48) y el lote agregó su propia sección, así que el archivo **sigue creciendo
neto**: la regla de las tres tandas lo acota, pero no lo achica. **Medirlo con `wc -c` antes de
presupuestar contexto.**

Sin importaciones automáticas (`@archivo`): un `@` acá vuelve a desbordar la ventana.

---

## Qué es EcoSmart y cómo se trabaja

- App clínica de ecocardiografía en **un solo `index.html`**: HTML + CSS + JS inline, sin build,
  sin frameworks. Hoy **15,17 MB / 211.081 líneas**, medido con `wc -c` y `wc -l` el 2026-12-26 al cierre del **lote 53** (la tabla de Simpson del visor en TRES bloques —diástole, sístole y FEVI— con un círculo por dato, y tocar otra miniatura de la tira igual que la flecha), sobre el árbol ya sellado: sello **`v20261226-0607`**, md5 **`919ed1d4`**. Línea base **`0161a2f`**, el cierre del lote 52, que es a la vez `origin/main`.
  El diff del lote son **458 líneas agregadas y 141 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `0161a2f` **sobre el árbol ya sellado**, de las que **256 son código de
  verdad** —tres de ellas las del sello—, 197 comentario y 5 en blanco; las 458 cierran exacto, y el
  filtro lleva el estado del comentario de bloque **del ARCHIVO y de los DOS tipos** —`/* */` y
  `<!-- -->`—.
  **NUEVE DE LOS DIEZ PATRONES EN CERO** sobre las líneas agregadas, contados y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, **UNA** vez, y es `eco-build-sello`, que ya existía.
  Así que **CERO ids nuevos**, **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción** —el diff no agrega un solo control—, con lo que **ninguno de los 41 barridos
  destructivos por sufijo o prefijo de id del archivo aplica**. Lo que entra es un **atributo**,
  `data-simp-grp`, que no cae en ningún barrido por id.
  Censo medido en el navegador en los DOS árboles con la misma sonda: **3362** elementos con id,
  **1138** controles con id, **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]`,
  **381** claves de `LAB_XLS_MAP` y **177** globos ⓘ, los siete **idénticos**, con
  `typeof window._SIMP_BLOQUES` diciendo `undefined` en la base y `object` en el vivo, que es el
  detector de que son dos árboles.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  ⚠️ **Y CERO CORTES CLÍNICOS, CERO UMBRALES, CERO FÓRMULAS DE SEVERIDAD Y CERO BANDAS**: el volumen
  sale del mismo `_simpVolumenML`, la superficie corporal del mismo `getBSA()` y la clasificación de
  nada se movió. Lo único que este lote mueve es **cómo se reparte una tabla en la pantalla** y
  **cuándo un círculo puede ponerse en verde**. ⚠️ **Y lo segundo SÍ es una regla de conducta que el
  médico decidió en esta sesión**: el VFD se puede cargar al informe con la diástole sola y el VFS
  con la sístole sola, lo que **reemplaza** la regla vieja de que un parcial no integra. **La FEVI
  sigue exigiendo las dos fases** y **el formato de lo que se guarda con el estudio no se tocó**: un
  parcial no se guarda ni va al PDF.
  (Antes: **15,14 MB / 210.764 líneas**, medido con `wc -c` y `wc -l` el 2026-12-26 al cierre del **lote 52** (el visor: «Medir» queda prendido al pasar de imagen, las cuatro áreas con su círculo desde el principio, la tabla de Simpson vacía desde que se la toca y un solo «Guardar en biblioteca»), sobre el árbol ya sellado: sello **`v20261226-0214`**, md5 **`a1a8e2c7`**. Línea base **`d0ba879`**, el cierre del lote 51.
  El diff del lote son **243 líneas agregadas y 35 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `d0ba879` **sobre el árbol ya sellado**, de las que **65 son código de
  verdad** —tres de ellas las del sello—, 177 comentario y 1 en blanco; las 243 cierran exacto, y el
  filtro lleva el estado del comentario de bloque **del ARCHIVO y de los DOS tipos** —`/* */` y
  `<!-- -->`—.
  **NUEVE DE LOS DIEZ PATRONES EN CERO** sobre las líneas agregadas, contados y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, **UNA** vez, y es `eco-build-sello`, que ya existía.
  Así que **CERO ids nuevos**, **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción** —el diff no agrega un solo control—, con lo que **ninguno de los 41 barridos
  destructivos por sufijo o prefijo de id del archivo aplica**.
  ⚠️ **Y EL LOTE RETIRA UN BOTÓN DE LA PANTALLA SIN RETIRAR SU FUNCIÓN**: `cine-simp-bib-u`,
  `cine-simp-del` y `cine-simp-pdf2` ya no los emite nadie, pero sus tres rutas siguen en el oyente
  delegado como caminos programáticos —**TC-239 llama a la primera directo**—. Es lo que explica que
  el censo de elementos con id **no se mueva**: esos tres los creaba el JS al pintar el panel.
  Censo medido en el navegador en los DOS árboles: **3384** elementos con id, **1138** controles con
  id, **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]`, **381** claves de
  `LAB_XLS_MAP` y **177** globos ⓘ, los siete **idénticos**, con `typeof _medSoltarHerr` diciendo
  `undefined` en la base y `function` en el vivo, que es el detector de que son dos árboles.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  ⚠️ **Y CERO CORTES CLÍNICOS, CERO UMBRALES, CERO FÓRMULAS DE SEVERIDAD Y CERO BANDAS**: lo único
  que este lote mueve es **cuándo se apaga un modo**, **qué fila dibuja su círculo**, **cuándo
  aparece una tabla** y **cuántos botones tiene**. Ningún número medido cambia de valor y ninguna
  pastilla cambia de color — y la **compuerta del Simpson no se movió**: un par parcial sigue sin
  integrarse al informe.
  (Antes: **15,13 MB / 210.556 líneas**, medido con `wc -c` y `wc -l` el 2026-12-25 al cierre del **lote 51** (la aorta en el informe: normal en una frase y sin diámetros, dilatada nombrando sólo el segmento afectado con su valor), sobre el árbol ya sellado: sello **`v20261225-2112`**, md5 **`584b96c0`**. Línea base **`0b390d4`**, el cierre del lote 50 con su L50-d.
  ⚠️ **ES EL SEGUNDO SELLO DEL LOTE Y EL PRIMERO NO VALE COMO LÍNEA BASE**: el primero,
  `v20261225-2102` con md5 `6c471cf8` y 210.534 líneas, es el del árbol con el que corrió la primera
  pasada del barrido de mutaciones. Después entró **un filo que la revisión del propio diff
  encontró** y que ninguna prueba podía ver: con un segmento de `AO_SEGS` sin entrada en
  `AO_PAPEL_SEG`, `aoSegFrase` devuelve `null`, el `filter` lo saca y el `join('. ') + '.'` deja la
  cadena **«.»**, que es truthy — o sea **un punto solo como renglón del informe firmado**. Hoy no
  es alcanzable, pero el día que se agregue un sexto segmento aparecería en el papel. Todo lo que se
  mide se mide sobre ESTE.
  ⚠️ **Y EL AVISO AL CARGAR SE ESCRIBIÓ PRIMERO EN ZONA MUERTA, que es la trampa más cara de este
  archivo**: el barrido de `AO_SEGS` corre ~450 líneas ANTES de `AO_PAPEL_SEG`, y **`typeof` NO
  protege un `const` en zona muerta** —tira `ReferenceError: Cannot access … before initialization`
  y se lleva el `<script>` COMPLETO—. `check_js_inline.py` lo dio por bueno porque el archivo
  **parsea igual**; lo cazó el primer caso que se corrió. El aviso quedó justo después de la
  declaración del mapa.
  El diff del lote son **154 líneas agregadas y 103 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `0b390d4` **sobre el árbol ya sellado**, de las que **67 son código de
  verdad** —tres de ellas las del sello—, 80 comentario y 7 en blanco; las 154 cierran exacto, y el
  filtro lleva el estado del comentario de bloque **del ARCHIVO y de los DOS tipos** —`/* */` y
  `<!-- -->`—.
  **NUEVE DE LOS DIEZ PATRONES EN CERO** sobre las líneas agregadas, contados y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, **UNA** vez, y es `eco-build-sello`, que ya existía.
  Así que **CERO ids nuevos**, **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción** —el diff no agrega un solo control—, con lo que **ninguno de los 41 barridos
  destructivos por sufijo o prefijo de id del archivo aplica**.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  ⚠️ **Y CERO CORTES CLÍNICOS, CERO UMBRALES, CERO NOMOGRAMAS Y CERO BANDAS, con la prueba más
  fuerte que este archivo tiene**: en el A/B de **42 escenas** contra `0b390d4`, el **grado de cada
  segmento** (`aoSegsMedidos`) sale **idéntico**, o sea que ningún corte y ninguna pastilla se
  movió; lo que cambia es **el texto de 41 de las 42**, y **cero** de las otras partes del informe y
  **cero** del EN SUMA. Lo único clínico que el lote toca es **qué se escribe en el papel**.
  ⚠️ **EL CRITERIO DE DILATACIÓN NO SE TOCÓ, Y LA ORDEN PEDÍA MOVERLO**: pedía decidirlo «por
  nomograma de edad y sexo», y el nomograma de la biblioteca —Devereux 2012— sólo cubre **los senos
  de Valsalva**; cablearlo movería pacientes de lado **en las dos direcciones** (medido en
  `docs/PENDIENTES.md` → **L51-b**). Manda la fuente: se reporta y se espera.
  (Antes: **15,12 MB / 210.505 líneas**, medido con `wc -c` y `wc -l` el 2026-12-25 al cierre del **lote 50 con su L50-d** (función diastólica y fibrilación auricular en el informe: la frase negativa fuera de todas las salidas, el patrón monofásico con lo que la guía afirme, y la fila del PPT publicando lo que el papel afirma), sobre el árbol ya sellado: sello **`v20261225-1708`**, md5 **`1186b47b`**. Línea base **`6b61ffe`**, el cierre del lote 49, que es a la vez `origin/main`.
  ⚠️ **ES EL SEGUNDO SELLO DEL LOTE Y EL PRIMERO NO VALE COMO LÍNEA BASE**: el primero,
  `v20261225-1157` con md5 `cfe6c9e1` y 210.443 líneas, es el del árbol con el que corrió la primera
  pasada de la suite. Después entró **L50-d, que el médico ordenó al ver el resultado**: la fila
  «Función diastólica» del PPT seguía publicando el badge de pantalla, así que una diapositiva decía
  «No estimable». Todo lo que se mide se mide sobre ESTE.
  El diff de **L50-d** son **69 líneas agregadas y 7 quitadas** contra `9badc65` **sobre el árbol ya
  sellado**, de las que **21 son código de verdad** —tres de ellas las del sello—, 43 comentario y 5
  en blanco; las 69 cierran exacto, y el filtro lleva el estado del comentario de bloque **del
  ARCHIVO y de los DOS tipos** —`/* */` y `<!-- -->`—.
  **NUEVE DE LOS DIEZ PATRONES EN CERO** sobre las líneas agregadas; el décimo, `id="`, **UNA** vez
  y es `eco-build-sello`, que ya existía. **CERO ids nuevos**, **cero campos guardados nuevos** y las
  **457** columnas quietas **por construcción**.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  ⚠️ **Y CERO CORTES CLÍNICOS OTRA VEZ, con la misma prueba**: en el A/B de las **18 escenas** contra
  `9badc65`, las **18 claves**, los **18 textos**, los **18 EN SUMA** y los **18 badges** salen
  **idénticos** — o sea que **la pantalla no se tocó**, que era la orden. Lo único que cambia son
  **nueve filas de la diapositiva**, que pasan de llevar una frase por la negativa a no llevar
  ninguna.
  (Antes: **15,12 MB / 210.443 líneas**, al cierre de la primera pasada del **lote 50**: sello
  **`v20261225-1157`**, md5 **`cfe6c9e1`**.
  El diff del lote son **144 líneas agregadas y 44 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `6b61ffe` **sobre el árbol ya sellado**, de las que **33 son código
  de verdad** —tres de ellas las del sello—, 107 comentario y 4 en blanco; las 144 cierran exacto,
  y el filtro lleva el estado del comentario de bloque **del ARCHIVO y de los DOS tipos** —`/* */`
  y `<!-- -->`—, que es la trampa que el lote 47 pagó por mirar sólo el primero.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió.
  Así que **CERO ids nuevos**, **cero campos guardados nuevos** y las **457** columnas quietas **por
  construcción** —el diff no agrega un solo control—, con lo que **ninguno de los 41 barridos
  destructivos por sufijo o prefijo de id del archivo aplica**. Medido en el navegador en los DOS
  árboles: **3384** elementos con id, **1138** controles con id, **812** `input[id]`, **297**
  `select[id]`, **29** `textarea[id]`, **381** claves de `LAB_XLS_MAP` y **177** globos ⓘ, los siete
  **idénticos**, con `typeof _diastFAFrase` diciendo `undefined` en la base y `function` en el vivo,
  que es el detector de que son dos árboles.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  ⚠️ **Y CERO CORTES CLÍNICOS, CERO UMBRALES, CERO FÓRMULAS DE SEVERIDAD Y CERO BANDAS, con la
  prueba más fuerte que este archivo tiene**: en el A/B de **18 escenas** contra `6b61ffe`, las
  **18 claves** y los **18 badges** salen **idénticos** —o sea que ningún algoritmo, ninguna
  pastilla y ningún veredicto se movió—; lo que cambia son **14 textos del cuerpo**, **UN** renglón
  del EN SUMA y, con el agregado L50-d, **nueve filas de la diapositiva**. Lo único clínico que el
  lote agrega es **qué se escribe en el papel**.
  (Antes: **15,11 MB / 210.343 líneas**, medido con `wc -c` y `wc -l` el 2026-12-23 al cierre del **lote 49** (dos partes más un agregado: «Imprimir» abre el diálogo de impresión, las imágenes sin paciente viven sólo en la biblioteca, y las flechas y las teclas ← → pasan de imagen en su visor), sobre el árbol ya sellado: sello **`v20261223-0323`**, md5 **`365b42d2`**. Línea base **`7b1a098`**, el cierre del lote 48, que es a la vez `origin/main`.
  El diff del lote entero son **363 líneas agregadas y 241 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `7b1a098` **sobre el árbol ya sellado**, de las que **163 son código
  de verdad** —tres de ellas las del sello—, 191 comentario y 9 en blanco; las 363 cierran exacto, y
  el filtro lleva el estado del comentario de bloque **del ARCHIVO y de los DOS tipos** —`/* */` y
  `<!-- -->`—, que es la trampa que el lote 47 pagó por mirar sólo el primero.
  ⚠️ **Y EL LOTE QUITA MÁS LÍNEAS DE LAS QUE PONE EN SU PARTE B**: 224 agregadas contra **226**
  quitadas, porque el punto 1 y el punto 2 retiran dos bloques enteros de marcado y vacían dos
  pintores. El archivo crece igual por la PARTE A.
  **OCHO DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `<input>`, `<select>` y
  `<textarea>`. El noveno, `iframe`, aparece **CINCO** veces y **cuatro son comentarios** —los que
  declaran por qué no se usa `autoPrint`, quién es el dueño del confirmador, cuándo se suelta el
  iframe y qué mide el reloj—: el único real es `document.createElement('iframe')`, el iframe
  **oculto** por el que pasa la impresión. El décimo, `id="`, **DOS**: `eco-build-sello`, que ya
  existía y reaparece porque el sello cambió, y **`ig-imgv-del`**, el **único id nuevo del lote**.
  ⚠️ **Y SE VERIFICÓ UNO POR UNO CONTRA LOS 41 BARRIDOS DESTRUCTIVOS** por sufijo y por prefijo de
  id del archivo (32 `id$=` y 9 `id^=`): no termina en `-aviso` —la trampa que PANT-30 pagó con
  `doc-aviso`—, ni en `-badge`, `-arrow` o `-ref-fuente`, no cae en ninguno de los veintiocho
  sufijos `cine-*` y no arranca con ninguno de los nueve prefijos que `limpiarCampos` barre.
  ⚠️ **Y EL LOTE RETIRA SEIS IDS**: `clnkb-sec`, `clnkb-cnt`, `clnkb-lista`, `ig-bandeja`,
  `ig-bandeja-cnt` e `ig-bandeja-lista`, los dos bloques de marcado que el punto 1 y el punto 2
  sacan. Es lo que explica el censo de elementos con id bajando de **3367 a 3362**.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**: el
  diff no agrega un solo `<input>`, `<select>` ni `<textarea>`. Medido en el navegador en los DOS
  árboles: **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]`, **1138** controles con
  id, **381** claves de `LAB_XLS_MAP` y **177** globos ⓘ, los seis **idénticos**.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**, y **ni una
  palabra del texto de los consentimientos ni de su maquetación**: medido A/B, los cuatro documentos
  dan el **mismo** conteo de hojas y de operaciones de dibujo —constancia 1/11, cve 3/148, ete
  3/196, burbujas 3/150—. Lo que este lote mueve es **adónde manda el documento un botón**, **en qué
  pantalla se ven las imágenes sin paciente**, **en cuántos grupos** y **qué ofrece su visor**.
  (Antes: **15,10 MB / 210.221 líneas**, medido con `wc -c` y `wc -l` el 2026-12-22 al cierre del **lote 48** (guardar sin duplicar: el atado a la ficha, la pregunta única, el aviso de otra fecha y la marca de cambios), sobre el árbol ya sellado: sello **`v20261222-2242`**, md5 **`79efa5d4`**. Línea base **`98709a3`**, el cierre del lote 47, que es a la vez `origin/main`.
  El diff del lote 48 son **355 líneas agregadas y 21 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `98709a3` **sobre el árbol ya sellado**, de las que **145 son código de
  verdad** —tres de ellas las del sello—, 191 comentario y 19 en blanco; las 355 cierran exacto, y el
  filtro lleva el estado del comentario de bloque del ARCHIVO y no del diff suelto.
  **OCHO DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>`.
  El noveno, `innerHTML`, aparece **DOS** veces: un **comentario** que declara que el aviso entra por
  `textContent`, y el `ov2.innerHTML` del cartel, que **ya existía** y reaparece porque su marcado
  cambió — su contenido sale de literales de este archivo más el nombre y la fecha pasados por
  `escHtml`. El décimo, `id="`, **CUATRO**, y **los cuatro ya existían**: `eco-build-sello` —que
  reaparece porque el sello cambió— y `save-overwrite`, `save-new` y `save-cancel`, los tres botones
  del cartel.
  ⚠️ **O SEA CERO IDS NUEVOS EN EL MARCADO**, y **UNO** que crea el JS, **`guard-otrafecha`**,
  verificado uno por uno contra los **41** barridos destructivos por sufijo y prefijo de id del
  archivo (32 `id$=` y 9 `id^=`): no termina en `-aviso` —la trampa que PANT-30 pagó con
  `doc-aviso`—, ni en `-badge`, `-arrow` o `-ref-fuente`, no cae en ninguno de los veintiocho
  sufijos `cine-*` y no arranca con ninguno de los nueve prefijos que `limpiarCampos` barre.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**: el
  diff no agrega un solo `<input>`, `<select>` ni `<textarea>`.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **17 bloques de JS inline
  parseando**: las tres, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo que este
  lote mueve es **cuántas fichas quedan al guardar**, **a qué ficha pertenece el estudio abierto**,
  **qué pregunta la app antes de escribir** y **cuándo avisa que hay algo sin guardar**.
  (Antes: **15,08 MB / 209.887 líneas**, medido con `wc -c` y `wc -l` el 2026-12-22 al cierre del **lote 47** (el consentimiento sin paciente como formulario en blanco, el clic en la zona oscura de al lado, y el botón «Descargar»), sobre el árbol ya sellado: sello **`v20261222-1925`**, md5 **`b9da7b39`**. Línea base **`5b86e44`**, el cierre del lote 46, que es a la vez `origin/main`.
  El diff del lote 47 son **159 líneas agregadas y 21 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `5b86e44` **sobre el árbol ya sellado**, de las que **67 son código de
  verdad** —tres de ellas las del sello—, 84 comentario y 8 en blanco; las 159 cierran exacto, y el
  filtro lleva el estado del comentario de bloque del ARCHIVO y no del diff suelto.
  ⚠️ **Y ESE REPARTO SE MIDIÓ DOS VECES, PORQUE LA PRIMERA DABA 83 DE CÓDIGO.** El filtro de esta
  casa lleva el estado del comentario de BLOQUE de JavaScript, y este diff agrega además **dos
  comentarios de HTML** —el del clic afuera y el del botón— cuyas **16** líneas de continuación no
  arrancan con asterisco y se cuentan como código si uno mira sólo ese estado. Es el mismo error que
  los lotes 29, 30, 32, 33 y la Parte A del 42 pagaron con este renglón, por otra puerta.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **DOS** veces: `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió, y **`doc-descargar`**, que es el **único id nuevo del lote**.
  ⚠️ **Y SE VERIFICÓ UNO POR UNO CONTRA LOS 41 BARRIDOS DESTRUCTIVOS** por sufijo y por prefijo de
  id del archivo (32 `id$=` y 9 `id^=`): no termina en `-aviso`, `-badge`, `-arrow` ni `-ref-fuente`
  —que es la trampa que PANT-30 pagó con `doc-aviso`, en este mismo módulo— y no arranca con ninguno
  de los nueve prefijos que `limpiarCampos` barre.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**: el
  diff no agrega un solo `<input>`, `<select>` ni `<textarea>`, y lo que entra es un `<button>`.
  Medido en el navegador en los DOS árboles: **812** `input[id]`, **297** `select[id]`, **29**
  `textarea[id]`, **1138** controles con id, **381** claves de `LAB_XLS_MAP` y **177** globos ⓘ, los
  seis **idénticos**, con el censo de elementos con id subiendo de **3388 a 3389** —el botón— y
  `typeof docSinPaciente` diciendo `undefined` en la base y `function` en el vivo, que es el detector
  de que son dos árboles.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando** y **celular
  38 ALTA**: las cuatro, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**, y **ni una
  palabra del texto de los consentimientos ni de su maquetación**: medido A/B con un paciente
  cargado, los cuatro documentos dan el **mismo** conteo de operaciones de dibujo —constancia 11,
  cve 148, ete 196, burb 150— y las mismas hojas. Lo que este lote mueve es **qué fecha se dibuja
  cuando no hay paciente**, **qué clic cierra la hoja** y **con qué nombre se baja el PDF**.
  (Antes: **15,07 MB / 209.749 líneas**, medido con `wc -c` y `wc -l` el 2026-12-18 al cierre del **lote 46** (las dos limpiezas técnicas que el lote 45 dejó declaradas: el cableado único de «Borrar» y el botón «Para Anahí» que se pintaba dos veces), sobre el árbol ya sellado: sello **`v20261218-0809`**, md5 **`8d1ffc49`**. Línea base **`83c308d`**, el cierre del lote 45.
  El diff del lote 46 son **41 líneas agregadas y 14 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `83c308d` **sobre el árbol ya sellado**, de las que **5 son código de
  verdad** —las tres del sello, la guarda y la condición—, 36 comentario y 0 en blanco; las 41
  cierran exacto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO** y el décimo, `id="`, **UNA** vez: `eco-build-sello`, que ya
  existía. **CERO ids nuevos**, **cero campos guardados nuevos** y las **457** columnas quietas.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando** y **celular
  38 ALTA**: las cuatro, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas.**
  (Antes: **15,06 MB / 209.722 líneas**, medido con `wc -c` y `wc -l` el 2026-12-17 al cierre del **lote 45** (el vínculo línea ↔ fila, «Borrar» que borra todo, y las exportaciones con lista blanca), sobre el árbol ya sellado: sello **`v20261217-2350`**, md5 **`ea93c3e3`**. Línea base **`661be2e`**, el cierre del lote 44.
  El diff del lote 45 son **752 líneas agregadas y 109 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `661be2e` **sobre el árbol ya sellado**, de las que **438 son código
  de verdad**, 287 comentario y 27 en blanco; las 752 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió.
  ⚠️ **Y ESTE LOTE NO AGREGA IDS: RETIRA UNO.** `igio-exp-anahi` salió del menú de Exportar por
  orden del médico, y es lo que explica el censo de elementos con id bajando de **3389 a 3388**.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**, y
  está medido en el navegador en los DOS árboles: **812** `input[id]`, **297** `select[id]`, **29**
  `textarea[id]`, **381** claves de `LAB_XLS_MAP` y **177** globos ⓘ, los cinco **idénticos**, con
  `typeof _medVincular` / `_igFichaAnonima` diciendo `undefined` en la base y `function` en el vivo,
  que es el detector de que son dos árboles.
  ⚠️ **Y AL RETIRARLO SE FUE EL ÚNICO `.anahi-btn` QUE VIVÍA EN EL MARCADO**, lo que dejó a
  `anahiBotonMenuSync` saliendo siempre por su guarda —queda su lápida, **L45-h**— y puso en rojo
  **once** condiciones de TC-886 que medían sobre un denominador vacío. El botón **no desapareció**:
  lo pinta `_anahiBoton` en la columna de «Imágenes guardadas».
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**, que es la
  orden de este lote: lo que mueve son **a qué fila pertenece una línea dibujada**, **qué borra un
  botón**, **qué se ofrece en un menú** y **qué viaja en un archivo exportado**.
  ⚠️ **Y EL FORMATO DE GUARDADO NO SE TOCÓ**: las dos claves nuevas del sobre —`sinDatos` y
  `anonimo`— viajan **en el archivo** y no en IndexedDB, así que ningún estudio guardado cambia de
  forma.
  ⚠️ **POR CENTÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 661be2e:index.html` da **209.079** líneas,
  **15.024.382** bytes y el md5 **`98a8a820`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261217-1640`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **15,02 MB / 209.079 líneas**, medido con `wc -c` y `wc -l` el 2026-12-17 al cierre del **lote 44** (carteles cortos, importadores que reconocen el contenido, la tabla de medidas con una sola regla, las capturas a la biblioteca y el semáforo de la escala), sobre el árbol ya sellado: sello **`v20261217-1640`**, md5 **`98a8a820`**. Línea base **`695b9c3`**, el cierre del lote 43.
  El diff del lote 44 son **766 líneas agregadas y 84 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `695b9c3` **sobre el árbol ya sellado**, de las que **386 son código
  de verdad**, 353 comentario y 27 en blanco; las 766 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **OCHO DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El noveno, `innerHTML`, aparece **DOS** veces: una es **un comentario** que declara
  por qué el círculo del visor va en un nodo aparte y no dentro de `cine-cual`, y la otra es
  `el.innerHTML = v ? _escSemHTML(…) : ''`, cuyo marcado sale **sólo de literales de este
  archivo** —el símbolo, el color y el rótulo del estado— pasados por `escHtml`: ni un dato del
  paciente. El décimo, `id="`, también **DOS**: `eco-build-sello`, que **ya existía** y reaparece
  porque el sello cambió, y **`cine-escsem`**, que es el **único id nuevo del lote**.
  ⚠️ **Y SE VERIFICÓ UNO POR UNO CONTRA LOS 41 BARRIDOS DESTRUCTIVOS** por sufijo y por prefijo de
  id del archivo (32 `id$=` y 9 `id^=`): no termina en `-aviso`, `-badge`, `-arrow` ni
  `-ref-fuente`, **no cae en ninguno de los veintiocho sufijos `cine-*`** y no arranca con ninguno
  de los nueve prefijos que `limpiarCampos` barre —comprobado también con el prefijo `b-` de la
  vista B—.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**: el
  diff no agrega un solo `<input>`, `<select>` ni `<textarea>`.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta. El círculo del semáforo **no aparece en
  el barrido de celular**, y no es un olvido: mide **18 px** visibles con **28 de área táctil** en
  `pointer: coarse` —medido— y `check_mobile.js` no puebla la biblioteca, igual que con los
  triángulos del lote 41.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**, que es la
  orden de este lote: lo que mueve son **qué dice un cartel**, **qué reconoce un importador**,
  **qué quita una cruz de la tabla de medidas**, **en qué lugar de la biblioteca entra una captura**
  y **qué escala declara un archivo**. La única cuenta que toca es el ajuste por tamaño de la
  escala heredada, que es **exacto** porque `_imgComprimir` escala los dos ejes con un único factor.
  ⚠️ **Y UNA PARTE QUEDÓ SIN HACER, DECLARADA Y NO DISIMULADA**: el punto 4 de la PARTE 3 —que
  «Borrar» borre todas las líneas y valores de la imagen— se frenó, porque `_medSello` no anota el
  campo de destino y porque «borra todas» contradice una decisión del médico de MEDIR-4a escrita en
  el `title` del propio botón. Queda en `docs/PENDIENTES.md` → **L44-b**.
  ⚠️ **POR CENTÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 695b9c3:index.html` da **208.397** líneas,
  **14.978.530** bytes y el md5 **`5b872dce`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261215-1920`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,98 MB / 208.397 líneas**, medido con `wc -c` y `wc -l` el 2026-12-15 al cierre del **lote 43** (el visor chico de un cineloop, la etiqueta del abanico en el disco, el guardia de versión y el aviso de cambio de día), sobre el árbol ya sellado: sello **`v20261215-1920`**, md5 **`5b872dce`**. Línea base **`7f78bbd`**, el cierre de la PARTE B del lote 42.
  El diff del lote 43 son **240 líneas agregadas y 6 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `d2498d9` **sobre el árbol ya sellado**, de las que **68 son código
  de verdad**, 156 comentario y 16 en blanco; las 240 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **DOS** veces: `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió, y **`ig-imgv-dia`**, que es el **único id nuevo del lote**.
  ⚠️ **Y SE VERIFICÓ UNO POR UNO CONTRA LOS 41 BARRIDOS DESTRUCTIVOS** por sufijo y por prefijo de
  id del archivo (32 `id$=` y 9 `id^=`): no termina en `-aviso`, `-badge`, `-arrow` ni
  `-ref-fuente`, no cae en ninguno de los veintiocho sufijos `cine-*` y no arranca con ninguno de
  los nueve prefijos que `limpiarCampos` barre.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**:
  el diff no agrega un solo `<input>`, `<select>` ni `<textarea>`, y el único nodo nuevo es un
  `div` de texto.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline
  parseando** y **celular 38 ALTA**: las cuatro, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**, que es la
  orden de este lote: no toca un número clínico y **no promete escala** —`d.regiones` sigue vacío
  en los dos caminos del abanico, así que el visor sigue pidiendo calibrar a mano—.
  ⚠️ **Y ESTE LOTE RETIRÓ UNA LÍNEA QUE ÉL MISMO ESCRIBIÓ**: un `_vReencajar()` al cambiar de
  nivel, que está medido que no hacía nada —no hubo forma de matar la mutación que lo quitaba—.
  Quedó su lápida y la condición (C3c) de TC-1217, que mide la capa de marcas.
  ⚠️ **POR CENTÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 7f78bbd:index.html` da **208.163** líneas,
  **14.961.097** bytes y el md5 **`722d7336`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261215-1304`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,96 MB / 208.163 líneas**, medido con `wc -c` y `wc -l` el 2026-12-15 al cierre de la **PARTE B del lote 42** (el abanico de los loops 2D del GE: la geometría leída, comprobada contra el propio equipo y rearmada), sobre el árbol ya sellado: sello **`v20261215-1304`**, md5 **`722d7336`**. Línea base **`db407ab`**, la Parte A de este mismo lote.
  El diff de la Parte B son **190 líneas agregadas y 10 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `db407ab` **sobre el árbol ya sellado**, de las que **116 son código
  de verdad**, 69 comentario y 5 en blanco; las 190 cierran exacto, y el filtro lleva el estado del
  comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos** —ni en el marcado ni creados por el JS—, con lo que **ninguno de los 35
  barridos destructivos por sufijo o prefijo de id del archivo aplica**. **Y cero controles nuevos**:
  el punto B4 pide expresamente que no haya botones nuevos, y no los hay.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: esta parte no
  toca un número clínico. Lo que mueve son **las coordenadas con las que se dibuja un cuadro** y
  **qué dice el visor de él**. ⚠️ **Y NO PROMETE ESCALA**: `d.regiones` sigue vacío, así que el
  visor sigue pidiendo calibrar para medir — que es lo que el punto B4 ordena.
  ⚠️ **POR CENTÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las dos
  formas que esta casa manda: `git show db407ab:index.html` da **207.983** líneas, **14.950.088**
  bytes y el md5 **`7e5a29da`**, los tres idénticos a lo que el renglón decía, y el sello del pie
  (`v20261215-1212`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,95 MB / 207.983 líneas**, medido con `wc -c` y `wc -l` el 2026-12-15 al cierre de la **PARTE A del lote 42** (los triángulos que no saltean los cineloops, las imágenes sin estudio en «Elegir imágenes», y el área de 32 px), sobre el árbol ya sellado: sello **`v20261215-1212`**, md5 **`7e5a29da`**. Línea base **`ad73473`**, el cierre del lote 41.
  El diff de la Parte A son **531 líneas agregadas y 66 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `ad73473` **sobre el árbol ya sellado**, de las que **308 son código
  de verdad**, 217 comentario y 6 en blanco; las 531 cierran exacto, y el filtro lleva el estado del
  comentario de bloque del ARCHIVO y no del diff suelto.
  ⚠️ **Y ESA DIFERENCIA SE MIDIÓ Y NO SE AFIRMÓ: contado sobre el diff aislado da 339 de código, 31
  DE MÁS.** Es el mismo error que los lotes 29, 30, 32 y 33 pagaron con este renglón: el bloque de
  comentario que la Parte A amplía **ya estaba abierto** antes de la primera línea agregada, así que
  sus renglones de continuación —los que no arrancan con asterisco— se cuentan como código si uno
  mira sólo el diff.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos** —ni en el marcado ni creados por el JS: el diff no tiene una sola asignación
  de `id`—, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo de id del
  archivo aplica**.
  Censo medido en el navegador en los DOS árboles con los dos visores cerrados: **1138** controles
  con id, **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]`, **381** claves de
  `LAB_XLS_MAP` y **177** globos ⓘ, los seis **idénticos** — y el control de las miniaturas con el
  mismo denominador de 42 slots da 42 celdas, 42 pastillas, 42 tachos, 126 radios de calidad y 42
  entradas en `#img-pdf-grid`, también idénticos.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos**, **17 bloques de JS inline parseando**
  y **celular 38 ALTA**: las cuatro, la línea base exacta. Los triángulos de 32 px **no aparecen en
  el barrido de celular**, y no es un olvido: nacen con `display:none` y `check_mobile.js` no abre
  los dos visores.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: esta parte no
  toca un número clínico. Lo único que mueve es **qué entra en una lista de navegación**, **qué
  visor abre cada entrada**, **qué se puede elegir en la galería**, **si una imagen se copia o se
  mueve** y **cuántos píxeles mide un botón**.
  ⚠️ **POR NONAGÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show ad73473:index.html` da **207.518** líneas,
  **14.920.142** bytes y el md5 **`d6765a35`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261214-2257`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,92 MB / 207.518 líneas**, medido con `wc -c` y `wc -l` el 2026-12-14 al cierre del **lote 41** (los dos visores de imágenes: las sin estudio en la galería, «Medir» que mide ahí mismo, los triángulos y el botón PDF), sobre el árbol ya sellado: sello **`v20261214-2257`**, md5 **`d6765a35`**. Línea base **`ed8109b`**, el cierre del lote 40.
  ⚠️ **ES EL TERCER SELLO DEL LOTE Y LOS DOS ANTERIORES NO VALEN COMO LÍNEA BASE.** El primero,
  `v20261214-2236` con md5 `f8ebfc31`, es el del árbol con el que corrió la sonda A/B; el segundo,
  `v20261214-2245` con md5 `6fe226e3`, el de la pasada con la que se midieron Semgrep, el celular y
  los huérfanos —que no se movieron desde entonces, porque lo que entró después no agrega ni un
  control ni un patrón—. El tercero lo pidió **la revisión del propio diff**: el rótulo del
  triángulo no volvía al salir de un extremo, porque la primera versión lo reponía leyendo un
  atributo que nunca se escribía. Todo lo que se mide se mide sobre ESTE.
  El diff del lote 41 son **996 líneas agregadas y 44 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `ed8109b` **sobre el árbol ya sellado**, de las que **564 son código
  de verdad**, 404 comentario y 28 en blanco; las 996 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas **de código** y no de
  memoria: `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`,
  `<select>` y `<textarea>`. El décimo, `id="`, aparece **TRES** veces: `cine-imgml` y `cine-imgmr`
  —los dos racimos nuevos, prefijados por vista— y `eco-build-sello`, que **ya existía** y reaparece
  porque el sello cambió.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**, y
  está medido en el navegador en los DOS árboles con los dos visores cerrados: **1138** controles
  con id, **812** `input[id]`, **297** `select[id]`, **29** `textarea[id]`, **381** claves de
  `LAB_XLS_MAP` y **177** globos ⓘ, los seis **idénticos**.
  **DIEZ ids nuevos** —`cine-imgml`, `cine-imgmr`, `cine-imgant`, `cine-imgsig` y `cine-pdfb`, los
  cinco por vista; `ig-imgv-ant`, `ig-imgv-sig`, `ig-imgv-asig`, `ig-imgv-az` e
  `ig-datos-ayuda-exp`—, y **ninguno de los diez cae en ninguno de los 35 barridos destructivos por
  sufijo o prefijo de id del archivo** (26 `id$=` y 9 `id^=`), verificado uno por uno y también con
  el prefijo de la vista B. ⚠️ **Y `ig-imgv-az` NO TERMINA EN `-aviso`**, que es el barrido que
  PANT-30 pagó con `doc-aviso` y que el lote 14 esquivó renombrando `cine-cal-nota`.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **celular 38 ALTA**: las tres, la
  línea base exacta. Los 38 son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia (el
  **M5-n** que decide el médico), `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de este
  lote**, y es por construcción: los cinco botones que agrega miden **44×44** por `.cine-imgb` y por
  `.ig-img-nav`.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: este lote no
  toca un número clínico. Lo único que mueve es **dónde se ve** una imagen, **qué visor la abre**,
  **adónde va** lo que se captura y **qué botón se ve apagado**.
  ⚠️ **POR NONAGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show ed8109b:index.html` da **206.566** líneas,
  **14.859.828** bytes y el md5 **`5bf1ace7`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261214-2127`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,86 MB / 206.566 líneas**, medido con `wc -c` y `wc -l` el 2026-12-14 al cierre del **lote 40** (un solo lugar que dice qué es cada DICOM que entra, y los cineloops del GE Vivid iq que viven fuera del pixel data), sobre el árbol ya sellado: sello **`v20261214-2127`**, md5 **`5bf1ace7`**. Línea base **`3cd99d6`**, el cierre del lote 39.
  El diff del lote 40 son **430 líneas agregadas y 9 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `3cd99d6` **sobre el árbol ya sellado**, de las que **254 son código
  de verdad**, 155 comentario y 21 en blanco; las 430 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`
  y `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos**, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo
  de id aplica**.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **celular 38 ALTA**: las tres, la
  línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo único que
  este lote mueve es **qué clase le pone la app a un DICOM**, **de dónde saca los cuadros**, **a qué
  velocidad los pasa** y **qué dice de lo que no pudo leer**.
  ⚠️ **POR NONAGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 3cd99d6:index.html` da **206.145** líneas,
  **14.830.520** bytes y el md5 **`cf74233c`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261213-0257`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,83 MB / 206.145 líneas**, medido con `wc -c` y `wc -l` el 2026-12-13 al cierre del **lote 39** (el cartel de llegada siempre abre, la retención del puente no se re-anuncia, «Descartar» descarta de verdad y la burbuja es la bandeja de lo pendiente), sobre el árbol ya sellado: sello **`v20261213-0257`**, md5 **`cf74233c`**. Línea base **`fb0084f`**, el cierre del lote 38.
  El diff del lote 39 son **508 líneas agregadas y 78 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `fb0084f` **sobre el árbol ya sellado**, de las que **208 son código
  de verdad**, 257 comentario y 43 en blanco; las 508 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **OCHO DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `fetch(`, `iframe`, `<input>`, `<select>` y `<textarea>`.
  El noveno, `localStorage`, aparece **UNA** vez y es **un comentario que lo nombra** —el que explica
  que la marca del registro de vistas vive en disco y la lista de retención no—; el décimo, `id="`,
  también **UNA**, y es `eco-build-sello`, que **ya existía** y reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción**, y
  **CERO ids nuevos**: ni en el marcado ni creados por el JS —el diff no tiene una sola asignación
  de `id`, ni un `createElement` con id, ni un `setAttribute('id')`—, con lo que **ninguno de los 35
  barridos destructivos por sufijo o prefijo de id aplica**.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **celular 38 ALTA**: las tres, la
  línea base exacta. Los 38 son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia (el
  **M5-n** que decide el médico), `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de este
  lote**, y es por construcción: no agrega un solo control.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: este lote no
  toca un número clínico. Lo único que mueve es **cuándo se abre un cartel**, **qué botones trae**,
  **qué dice su texto**, **qué se borra en el puente** y **qué número publica la burbuja**.
  ⚠️ **Y NO AGREGA PEDIDOS: LOS SACA.** Medido A/B con ventana de 62 s y Configuración cerrada, con
  el mismo escenario sembrado en los dos árboles: `fb0084f` pide **`/v1/imagenes` 14,5 veces por
  minuto** con una burbuja puesta y este lote **CERO**; el `/v1/estado`, que no lleva token, queda
  **idéntico** en 14,5 en los dos. Lo hace la guarda `_pend > _clnkEsperaN()`, y su único caso raro
  queda declarado en **L39-a**.
  ⚠️ **POR NONAGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show fb0084f:index.html` da **205.715** líneas,
  **14.803.773** bytes y el md5 **`68053c19`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261212-2350`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,80 MB / 205.715 líneas**, medido con `wc -c` y `wc -l` el 2026-12-12 al cierre del **lote 38** (A3 gana sobre P13-b: abrir un archivo conserva los dos cajones, y la fila del área de la AI en las dos columnas), sobre el árbol ya sellado: sello **`v20261212-2350`**, md5 **`68053c19`**. Línea base **`3d3a65e`**, el cierre del lote 37.
  El diff del lote 38 son **26 líneas agregadas y 22 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `3d3a65e` **sobre el árbol ya sellado**, de las que **3 son código de
  verdad** —y son **las tres del sello**: `ECO_BUILD`, `ECO_BUILD_MS` y el `<span
  id="eco-build-sello">`—, 23 comentario y 0 en blanco; las 26 cierran exacto, y el filtro lleva el
  estado del comentario de bloque del ARCHIVO y no del diff suelto.
  ⚠️ **O SEA QUE EL LOTE 38 NO AGREGA UNA SOLA LÍNEA DE CÓDIGO: QUITA CUATRO.** El cambio de
  `index.html` es una **remoción** —el `if (puerta === 'bib') {`, sus dos `try` de `_dopLimpiar` y
  `_d2Limpiar`, y su `}`— y lo que entra en su lugar es la lápida que dice por qué. El otro cambio
  del lote, **L37-l**, es de **cero líneas**: la conducta ya era la que el médico eligió y lo que se
  adaptó fue el caso.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>` y
  `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía** y
  reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos**, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo de
  id aplica**.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **celular 38 ALTA**: las tres, la
  línea base exacta. Los 38 son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia (el
  **M5-n** que decide el médico), `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de este
  lote**, y es por construcción: no agrega un solo control.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo único que
  este lote mueve es **cuándo se borra un valor medido** —y la respuesta pasa a ser una sola, «al
  abrir un estudio nuevo»— y **en qué columna se dibuja una fila**.
  ⚠️ **POR NONAGÉSIMA CUARTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
  las dos formas que esta casa manda: `git show 3d3a65e:index.html` da **205.711** líneas,
  **14.803.219** bytes y el md5 **`99e0fc6a`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261212-2207`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,80 MB / 205.711 líneas**, medido el 2026-12-12 al cierre del **lote 37** (el visor: adjuntar, los dos cierres, los tres niveles y el valor a nivel de estudio), sobre el árbol ya sellado: sello **`v20261212-2207`**, md5 **`99e0fc6a`**.
  ⚠️ **ES EL SEGUNDO SELLO DEL LOTE Y EL PRIMERO NO VALE COMO LÍNEA BASE**: el primero,
  `v20261212-1959` con md5 `8ed1d50c` y 205.701 líneas, es el del árbol con el que corrió la
  pasada completa de la suite. Después entró **un comentario que esa pasada dejó al descubierto**:
  el del lote 28 decía «Los dos cajones, las áreas y los contornos son estado de módulo atado a la
  IMAGEN», y A3 lo dejó **falso en dos de las tres**. La frase de PANTALLA no se tocó, porque
  sigue siendo cierta. Las 430 líneas del diff y el reparto de abajo están medidos sobre ESTE.
  El diff del lote 37 son **442 líneas agregadas y 87 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `3cecfa2` **sobre el árbol ya sellado**, de las que **119 son código
  de verdad**, 310 comentario y 13 en blanco — las 442 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  ⚠️ **Y LAS 119 DE CÓDIGO NO SE MOVIERON ENTRE LOS DOS SELLOS**: lo que el segundo agregó son
  **doce líneas de comentario**, así que todo lo que se midió sobre el primero —la suite, el
  barrido, Semgrep, el celular y los huérfanos— sigue valiendo línea por línea.
  **OCHO DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<select>` y
  `<textarea>`. El noveno, `<input>`, aparece **UNA** vez y es **un comentario que lo nombra**
  —el que explica que esa misma función es la puerta del `<input>` del pendrive—, así que
  **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**.
  El décimo, `id="`, aparece **TRES** veces: `eco-build-sello`, que ya existía y reaparece porque
  el sello cambió; `cine-cerrar-todo`, que **ya existía** y reaparece porque su marcado cambió; y
  **`cine-minimizar`**, que es **el único id nuevo del lote**.
  ⚠️ **Y SE VERIFICÓ UNO POR UNO CONTRA LOS 35 BARRIDOS DESTRUCTIVOS** por sufijo y por prefijo
  de id del archivo (26 `id$=` y 9 `id^=`): no termina en `-aviso`, `-badge`, `-arrow` ni
  `-ref-fuente`, **no cae en ninguno de los veintidós sufijos `cine-*`** —ojo con `cine-maxi` y
  `cine-fs`, que son barridos **funcionales**— y no arranca con ninguno de los nueve prefijos que
  `limpiarCampos` barre. Y **entra en `_CINE_COMPARTIDOS`** porque es del MODAL: sin esa entrada,
  `_medEl` lo buscaría como `b-cine-minimizar` desde la vista B y devolvería `null`.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **celular 38 ALTA**: las tres, la
  línea base exacta. Los 38 son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia
  (el **M5-n** que decide el médico), `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de
  este lote**, y es por construcción: los dos botones que agrega miden **44×44**, y lo fijan
  TC-1107 (D2) y TC-1192 (C4b).
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo único que
  este lote mueve es **si el visor se abre**, **qué hace cada botón de cerrar**, **cuándo se borra
  un valor medido** y **cómo se ve un botón que no puede actuar**.
  ⚠️ **POR NONAGÉSIMA TERCERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 3cecfa2:index.html` da **205.356** líneas,
  **14.774.188** bytes y el md5 **`76329e13`**, los tres idénticos a lo que el renglón decía, y el
  sello del pie (`v20261212-1133`) coincidía con el que `CLAUDE.md` publicaba.
  ⚠️ **PERO EL LOTE 36 ESTABA SIN COMMITEAR**, y eso el renglón no lo podía decir: `CLAUDE.md` lo
  declaraba cerrado y sellado, el árbol vivo coincidía byte por byte con lo que declaraba, y `HEAD`
  era `91fe37e` —el cierre del lote 35—. Se commiteó tal como estaba, sin tocar una línea, y es
  `3cecfa2`, la línea base de este lote.
  (Antes: **14,77 MB / 205.356 líneas**, medido el 2026-12-12 al cierre del **lote 36** (la excepción por destino: una descartada que vuelve sí abre el cartel), sobre el árbol ya sellado: sello **`v20261212-1133`**, md5 **`76329e13`**.
  El diff del lote 36 son **36 líneas agregadas y 5 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `91fe37e` **sobre el árbol ya sellado**, de las que **9 son código de
  verdad**, 26 comentario y 1 en blanco — las 36 cierran exacto, y el filtro lleva el estado del
  comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`
  y `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos**, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo
  de id aplica** — lo que entra es **un ayudante de tres líneas** y **un término** en una
  condición que ya existía.
  **Semgrep 126 WARNING / 0 ERROR**, **sin huérfanos nuevos** y **celular 38 ALTA**: las tres, la
  línea base exacta. Los 38 son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia
  (el **M5-n** que decide el médico), `#ecoHdrBurger`, `#cfg-clnk-on` y cuatro botones del
  encabezado — **ninguno de este lote**, y es por construcción: no agrega un solo control.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: lo único
  que este lote mueve es **si el cartel se abre**, y lo decide una clave del reparto que
  `_clnkRepartir` ya publicaba.
  ⚠️ **POR NONAGÉSIMA SEGUNDA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 91fe37e:index.html` da **205.325** líneas y el
  md5 **`0211158b`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261211-1641`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,77 MB / 205.325 líneas**, medido el 2026-12-11 al cierre del **lote 35** (la nota de «ninguna nueva» en vez del cartel, y la burbuja del aviso pospuesto), sobre el árbol ya sellado: sello **`v20261211-1641`**, md5 **`0211158b`**.
  El diff del lote 35 son **164 líneas agregadas y 6 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `68c5c57` **sobre el árbol ya sellado**, de las que **71 son código
  de verdad**, 88 comentario y 5 en blanco — las 164 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`, `<textarea>`
  y claves/contraseñas. El décimo, `innerHTML`, aparece **UNA** vez y es **el comentario que
  declara que NO se usa** — el nombre del equipo entra por `textContent`, porque es el apodo y lo
  escribe una persona —, así que **Semgrep queda en su línea base exacta de 126 WARNING / 0 ERROR**.
  **CERO `<input>`, `<select>` y `<textarea>` nuevos**, así que **cero campos guardados nuevos** y
  las **457** columnas quietas **por construcción**.
  **UN id nuevo**, `cfg-clnk-llego` —un `div` y no un control—; el otro `id="` del diff es
  `eco-build-sello`, que **ya existía** y reaparece porque el sello cambió.
  ⚠️ **Y LLEVA PREFIJO `cfg-` A PROPÓSITO, QUE ES LO QUE LO DEJA FUERA DEL CENSO DEL ESTUDIO Y
  DEL EXCEL POR LAS DOS LISTAS A LA VEZ** (`_noEsDelEstudio` y `_CAMPOS_FUERA_DEL_ESTUDIO`), y
  **no cae en ninguno de los 35 barridos destructivos por sufijo o prefijo de id del archivo**
  (26 `id$=` y 9 `id^=`), verificado uno por uno: no termina en `-aviso`, `-badge`, `-arrow` ni
  `-ref-fuente` y no arranca con ninguno de los nueve prefijos que `limpiarCampos` barre.
  **Sin huérfanos nuevos** y **celular 38 ALTA**, las dos la línea base exacta: los 38 son los
  `input.ind-chk` de 15×15 px de los acordeones de Evidencia (el **M5-n** que decide el médico),
  `#ecoHdrBurger`, `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de este lote**, y es
  por construcción: el único nodo que agrega es un `div` de texto.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: este lote
  no toca un número clínico. Lo único que mueve es **si un cartel se abre o no**, **dónde se dice
  lo que llegó** y **qué pasa cuando el aviso no se puede mostrar**.
  ⚠️ **Y NO AGREGA UN SOLO PEDIDO**: el número de la burbuja sale del `/v1/estado` que el turno
  del sondeo ya trajo —que no lleva token—, y la nota no pide nada. Lo mide **TC-1187 (B7)**:
  **cero** pedidos a `/v1/imagenes` en el turno bloqueado.
  ⚠️ **POR NONAGÉSIMA PRIMERA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 68c5c57:index.html` da **205.167** líneas y el
  md5 **`bb734c52`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261211-1214`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,76 MB / 205.167 líneas**, medido el 2026-12-11 al cierre del **lote 34** (el 401 en las cuatro rutas de fondo, el toast y el aviso del corte que sobrevive), sobre el árbol ya sellado: sello **`v20261211-1214`**, md5 **`bb734c52`**.
  El diff del lote 34 son **95 líneas agregadas y 10 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `1b2f5f7` **sobre el árbol ya sellado**, de las que **34 son código
  de verdad**, 59 comentario y 2 en blanco — las 95 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`
  y `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos**, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo
  de id aplica** — lo que entra son dos funciones, una llamada de lugar y cuatro condiciones.
  **Semgrep 126 WARNING / 0 ERROR**, la línea base exacta, y **sin huérfanos nuevos**.
  **Y celular 38 ALTA**, también la línea base exacta: son los `input.ind-chk` de 15×15 px de los
  acordeones de Evidencia (el **M5-n** que decide el médico), `#ecoHdrBurger`, `#cfg-clnk-on` y
  cuatro botones del encabezado — **ninguno de este lote**, y es por construcción: no agrega un
  solo control.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: este lote
  no toca un número. Lo único que mueve es **quién avisa** que el puente dejó de reconocer este
  navegador, **cuándo se ve** ese aviso y **cuánto vive**.
  ⚠️ **Y NO AGREGA UN SOLO PEDIDO NI MUEVE LA CADENCIA**, medido con A/B de dos árboles y ventana
  de 60 s —múltiplo exacto del turno de 4 s—: **15,0 pedidos/min con Configuración cerrada y 75,0
  con Configuración abierta, IDÉNTICOS** antes y después, con el reparto exacto (15 `/v1/estado`
  cerrada; 30 estado + 15 conexión + 15 equipos + 15 ajustes abierta) y `typeof
  _clnkCorteEscribir` como detector de que son dos árboles.
  ⚠️ **POR NONAGÉSIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
  dos formas que esta casa manda: `git show 1b2f5f7:index.html` da **205.082** líneas y el md5
  **`bcba5102`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261211-0947`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,75 MB / 205.082 líneas**, medido el 2026-12-11 al cierre del **lote 33** (el refresco del cartel en el camino de fallo y el dueño único del corte del vínculo), sobre el árbol ya sellado: sello **`v20261211-0947`**, md5 **`bcba5102`**.
  El diff del lote 33 son **129 líneas agregadas y 8 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `2c61ace` **sobre el árbol ya sellado**, de las que **36 son código
  de verdad**, 86 comentario y 7 en blanco — las 129 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  ⚠️ **ESE RENGLÓN DECÍA «126 y 5» CON «17 de código», Y ERA FALSO EN LAS TRES CIFRAS**: se midió
  **antes** del resellado y, encima, el reparto se escribió de memoria. Medido con
  `git diff --numstat` sobre el árbol final: **129 y 8**, con 36 de código. Es exactamente el
  error que los lotes 29, 30 y 32 pagaron con este mismo renglón, por cuarta vez.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`
  y `<textarea>`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos**, las **457** columnas quietas **por construcción** y
  **CERO ids nuevos**, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo
  de id aplica** — el ayudante nuevo no toca un solo `id` y el aviso va al `cfg-clnk-vmsg` que ya
  existía.
  **Semgrep 126 WARNING / 0 ERROR**, la línea base exacta.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas**: este lote
  no toca un número. Lo único que mueve es **cuándo** se repinta el cartel de CeiboLink y **qué
  dice**.
  ⚠️ **POR OCTOGÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 2c61ace:index.html` da **204.961** líneas y el
  md5 **`b4878d9f`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261210-1619`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,75 MB / 204.961 líneas**, medido el 2026-12-10 al cierre del **lote 32** (un solo dueño para el EROA, el Vol-R y la FR por PISA, las filas calculadas de mitral y tricúspide, y los cuatro cables de plausibilidad), sobre el árbol ya sellado: sello **`v20261210-1619`**, md5 **`b4878d9f`**.
  El diff del lote 32 son **235 líneas agregadas y 17 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `93d8b7b` **sobre el árbol ya sellado**, de las que **104 son código
  de verdad**, 120 comentario y 11 en blanco — las 235 cierran exacto, y el filtro lleva el estado
  del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`, `<textarea>`
  e `innerHTML`. El décimo, `id="`, aparece **UNA** vez y es `eco-build-sello`, que **ya existía**
  y reaparece porque el sello cambió.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**, y
  **CERO ids nuevos**, con lo que **ninguno de los 35 barridos destructivos por sufijo o prefijo
  de id aplica**.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y CERO bandas movidas**: los
  techos de 250, 600 y 400 quedaron donde estaban, y lo único que este lote hace con un número es
  **extraerle un dueño** a una cuenta que estaba escrita cinco veces, sin mover un resultado —126
  de 126 celdas idénticas sobre 18 escenarios con bordes—.
  **Semgrep 126 WARNING / 0 ERROR** y **celular 38 ALTA**, las dos la línea base exacta: los 38
  son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia (el **M5-n** que decide el
  médico), `#ecoHdrBurger`, `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de este
  lote**, y es por construcción: no agrega un solo control.
  ⚠️ **POR OCTOGÉSIMA OCTAVA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 93d8b7b:index.html` da **204.743** líneas y el
  md5 **`de9b7154`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261209-0751`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,73 MB / 204.743 líneas**, medido el 2026-12-09 al cierre del **lote 31** (la nota ⓘ del panel de orientación por encima del panel, y el botón para agrandarlo), sobre el árbol ya sellado: sello **`v20261209-0751`**, md5 **`de9b7154`**.
  El diff del lote 31 son **137 líneas agregadas y 7 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `c48d3d9` **sobre el árbol ya sellado**, de las que **64 son código
  de verdad**, 63 comentario y 7 en blanco — las 134 de antes del sello cierran exacto, y el filtro
  lleva el estado del comentario de bloque del ARCHIVO y no del diff suelto.
  **NUEVE DE LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`, `<textarea>`
  y `id="`. El décimo, `innerHTML`, aparece **UNA** vez y es **el comentario que declara que NO se
  usa** —el glifo del botón entra por `textContent`—, así que **Semgrep queda en su línea base
  exacta de 126 WARNING / 0 ERROR**.
  Así que **cero campos guardados nuevos** y las **457** columnas quietas **por construcción**, y
  **CERO ids nuevos**: el único `id="` del diff es `eco-build-sello`, que ya existía y reaparece
  porque el sello cambió — el botón de agrandar **no lleva `id` a propósito** y se alcanza por su
  clase, así que **ninguno de los 35 barridos destructivos por sufijo o prefijo de id aplica**.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad, cero bandas y cero textos
  de causas o de fuentes**: lo único que este lote mueve es **quién queda arriba** cuando se abre
  una nota, **de qué tamaño** se puede ver el panel y **cuántas cosas cierra un Escape**.
  **Celular 38 ALTA**, la línea base exacta: los 38 son los `input.ind-chk` de 15×15 px de los
  acordeones de Evidencia (el **M5-n** que decide el médico), `#ecoHdrBurger`, `#cfg-clnk-on` y
  cuatro botones del encabezado — **ninguno de este lote**, y es por construcción: el único control
  que agrega es un `<button>` del encabezado del panel, que el barrido no marca.
  ⚠️ **POR OCTOGÉSIMA SÉPTIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show c48d3d9:index.html` da **204.613** líneas y el
  md5 **`ef184780`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261209-0317`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,72 MB / 204.613 líneas**, medido el 2026-12-09 al cierre del **lote 30** (la tricúspide a la par de la mitral, y las cuatro válvulas con su tabla CALCULADOS), sobre el árbol ya sellado: sello **`v20261209-0317`**, md5 **`ef184780`**.
  El diff del lote 30 son **282 líneas agregadas y 8 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `1cbf40d` **sobre el árbol ya sellado**, de las que **64 son código
  de verdad** y 218 comentario — las 282 cierran exacto, y el filtro lleva el estado del
  comentario de bloque del ARCHIVO y no del diff suelto, que es la diferencia que el lote 29 tuvo
  que medir dos veces.
  ⚠️ **ESE RENGLÓN DECÍA «279 y 5» CON «61 de código», Y ERA CORTO POR TRES EN LAS TRES CIFRAS**:
  se midió **antes** del resellado, así que dejaba afuera las **tres líneas del sello** —`ECO_BUILD`,
  `ECO_BUILD_MS` y el `<span id="eco-build-sello">` del pie—, que son código y que esta casa cuenta
  dentro del diff. Medido con `git diff --numstat` sobre el árbol final: **282 y 8**.
  **LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`,
  `<textarea>` y claves/contraseñas. Así que **cero campos guardados nuevos** y las **457**
  columnas quietas **por construcción**, y **CERO ids nuevos en el marcado** —el único `id="` que
  el diff muestra es `eco-build-sello`, que ya existía y reaparece porque el sello cambió—, así
  que **ninguno de los 35 barridos destructivos por sufijo o prefijo de id aplica**.
  **Semgrep 126 WARNING / 0 ERROR** y **celular 38 ALTA**, las dos la línea base exacta: los 38
  son los `input.ind-chk` de 15×15 px de los acordeones de Evidencia (el **M5-n** que decide el
  médico), `#ecoHdrBurger`, `#cfg-clnk-on` y cuatro botones del encabezado — **ninguno de este
  lote**, y es por construcción: no agrega un solo control.
  **Y CERO cortes clínicos, cero umbrales, cero fórmulas de severidad y cero bandas movidas.** Lo
  único clínico que entra son **ocho campos del informe que ya existían** ganando una fila en el
  visor, y **cuatro calculados que le preguntan a un dueño que la app ya tiene** —
  `dopTricEstado` para los dos cocientes tricuspídeos, y `_medGradMmHg` + `pmadEstimar` para las
  dos presiones pulmonares, que es la misma composición que `R.psap` ya usaba. Las bandas que el
  E/A y el E/e′ tricuspídeos aplican **no son nuevas**: vienen del dueño, que es el que las tenía.
  ⚠️ **POR OCTOGÉSIMA SEXTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show 1cbf40d:index.html` da **204.339** líneas y el
  md5 **`13d20f54`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261209-0045`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,70 MB / 204.339 líneas**, medido el 2026-12-09 al cierre del **lote 29** (el THP por pendiente y el TDE por intervalo, con la conversión en el factor EXACTO y una sola constante), sobre el árbol ya sellado: sello **`v20261209-0045`**, md5 **`13d20f54`**.
  ⚠️ **ES EL SEGUNDO SELLO DEL LOTE Y EL PRIMERO NO VALE COMO LÍNEA BASE**: el primero,
  `v20261208-2259` con md5 `4f392526` y 204.315 líneas, es el del árbol con el que corrió la
  primera pasada de la suite completa. Después entró la **decisión del médico del 09/12** —la
  conversión al factor **exacto**, como única constante y en los dos sentidos— que revierte la suya
  del 08/12. Todo lo que se mide se mide sobre ESTE.
  **El cierre del lote son 454 líneas agregadas y 22 quitadas** contra `b25bc9b` sobre el árbol ya
  sellado, de las que **210 son código de verdad**, 222 comentario y 22 en blanco — las 454 cierran
  exacto. **Lo que la decisión del 09/12 agregó son 43 y 19**, de las que **6 son código de verdad**
  —los dos sentidos con el mismo dueño, la frase con el signo de aproximado y el sello—, 35
  comentario y 2 en blanco.
  ⚠️ **Y EL FILTRO LLEVA EL ESTADO DEL COMENTARIO DE BLOQUE DEL ARCHIVO Y NO DEL DIFF SUELTO**, que
  es la diferencia que esta tanda tuvo que medir dos veces: contado sobre el diff aislado, el
  bloque de comentario que esta decisión amplía **ya estaba abierto** antes de la primera línea
  agregada, así que sus renglones de continuación —los que no arrancan con asterisco— se contaban
  como **código** y daban 36 en vez de 6.
  **LOS DIEZ PATRONES SIGUEN EN CERO** y **CERO ids nuevos en el marcado** —el único `id="` del
  diff es `eco-build-sello`—, así que **cero campos guardados nuevos** y las **457** columnas
  quietas. **Semgrep 126 WARNING / 0 ERROR** y **celular 38 ALTA**, las dos la línea base exacta.
  **Y LA CONSTANTE CLÍNICA PASA A SER UNA**: `THP_TDE_K` se retiró —queda su lápida— y el dueño es
  `THP_FACTOR`, el mismo de la cuenta de la pendiente, con **una** definición y **tres** usos.
  El diff del lote 29 son **430 líneas agregadas y 22 quitadas** en `index.html`, medido con
  `git diff --numstat` contra `b25bc9b` **sobre el árbol ya sellado**, de las que **212 son código
  de verdad**, 198 comentario y 20 en blanco — las 430 cierran exacto, y el filtro lleva el estado
  del comentario de bloque.
  **LOS DIEZ PATRONES EN CERO**, contados sobre las líneas agregadas y no de memoria:
  `innerHTML`, `eval(`, `new Function`, `localStorage`, `fetch(`, `iframe`, `<input>`, `<select>`,
  `<textarea>` y claves/contraseñas. Así que **cero campos guardados nuevos** y las **457**
  columnas quietas **por construcción**. **Semgrep queda en su línea base exacta de 126 WARNING /
  0 ERROR.**
  **CERO ids nuevos en el marcado**: el único `id="` que el diff muestra es `eco-build-sello`, que
  **ya existía** y reaparece porque el sello cambió. El único id nuevo del lote lo emite el JS
  —**`cine-med-thp`**, el botón de la herramienta, con el prefijo de su vista— y **no cae en
  ninguno de los 35 barridos destructivos por sufijo o prefijo de id del archivo** (26 `id$=` y 9
  `id^=`), verificado uno por uno y también con el prefijo de la vista B.
  **Y CERO CORTES CLÍNICOS MOVIDOS, con la prueba más fuerte que este archivo tiene**: en el A/B
  contra `b25bc9b`, **TC-1167 cae ÚNICAMENTE por (B1)** —la condición que mide que las dos
  constantes nuevas existen—, o sea que el AVM por THP (220/THP), los tres tramos de la severidad
  de IAo del visor **y** del informe (>500 / 200-500 / <200 ms), el corte de **190 ms** de la
  estenosis tricuspídea con su operador y su banda, el THP tercero de los cinco criterios de
  obstrucción protésica, el PDF y las **381** columnas de `LAB_XLS_MAP` dan **exactamente lo
  mismo** en los dos árboles. Lo único clínico que el lote agrega es la constante **0,29** de la
  conversión entre las dos filas, que es la que la orden fija, y su diferencia con el factor exacto
  está medida y declarada en **L29-b**.
  ⚠️ **POR OCTOGÉSIMA QUINTA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó
  de las dos formas que esta casa manda: `git show b25bc9b:index.html` da **203.907** líneas y el
  md5 **`be25877c`**, los dos idénticos a lo que el renglón decía, y el sello del pie
  (`v20261208-2020`) coincidía con el que `CLAUDE.md` publicaba.
  (Antes: **14,67 MB / 203.907 líneas**, medido con `wc -c` y `wc -l` el 2026-12-08 al cierre del **lote 28** (las tablas del visor, parejas entre herramientas: cada tabla en su botón, el colapso de la VCI en la suya, la fila única de Área, el auto-armado, la ✕ única y el aviso de la AD), sobre el árbol ya sellado: sello **`v20261208-2020`**, md5 **`be25877c`**.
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
- **El worktree de la línea base queda SUCIO después del barrido de mutaciones, y medir «contra la
  base» ahí mide el árbol VIVO.** El barrido copia el archivo vivo al worktree para mutarlo, así
  que al terminar `git rev-parse HEAD` sigue diciendo el commit de la base pero `index.html` tiene
  el md5 del **vivo** — y entonces los casos adaptados salen **verdes «contra la base»**, que se lee
  exactamente igual que «el caso no mide el cambio». Lo pagó el lote 51: doce adaptados daban verdes
  los doce. **Antes de medir contra la base, `md5 -q index.html` en el worktree y compararlo con el
  que el commit publica** (`git show <commit>:index.html | md5 -q`), o directamente
  `git checkout -- index.html`. El `rev-parse` **no alcanza**: el HEAD no se mueve porque el archivo
  esté pisado.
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

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 53: `0161a2f`**, el cierre del **lote 52** —sello
`v20261226-0214`, md5 `a1a8e2c7`, **210.764** líneas, los tres verificados con
`git show 0161a2f:index.html`—. **Es lo último que hay en `main`, y a la vez `origin/main`**: medido
al cerrar con `git fetch`, `git rev-parse origin/main` da **`0161a2f`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote — o sea que **el lote 52
ya está publicado**, lo que **corrige lo que este archivo declaraba** («Sin push: lo corre
Maicol»). Los commits de **este** lote quedan **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 0161a2f..main && git commit -m "Revertir el lote 53: volver al arbol de 0161a2f" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 0161a2f -- index.html version.json && git commit -m "Volver index.html y version.json a 0161a2f" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA TABLA QUE SE CORTA Y LA MINIATURA QUE APAGA «MEDIR».** Volver
a `0161a2f` deja otra vez la tabla de Simpson en **una sola fila de nueve columnas** que **no entra
en el panel** —medido a 1440 px: **397 px** de tabla dentro de un panel de **378**, con el borde
derecho del círculo **23 px FUERA** y las nueve cabeceras envueltas en dos renglones—, que es
exactamente lo que el médico vio en Safari; y deja **un solo círculo para la terna**, así que con
la diástole confirmada y la sístole no, **el VFD no se puede cargar al informe por ningún camino**
(medido: toca el círculo y no escribe nada). Devuelve también el estado **«sístole confirmada sin
diástole» sin producir NADA** —la tabla se queda en guiones sobre una sístole ya medida— y la
miniatura de la tira **apagando «Medir»**, con lo que `L52-c` vuelve a quedar abierto.
⚠️ **LO QUE EL REVERT NO ROMPE ES NINGÚN CÁLCULO**: cero cortes clínicos, cero umbrales, cero
fórmulas de severidad y cero bandas; el volumen sale del mismo `_simpVolumenML` y la superficie
corporal del mismo `getBSA()`. **Y el formato de lo que se guarda con el estudio es el mismo a los
dos lados**: un parcial no se guarda ni antes ni después. **Todo el lote vive en UN solo commit de
código**, así que una reversión parcial es un `git checkout` de la pieza y no un `git revert` del
rango.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 52 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 52: `d0ba879`**, el cierre del **lote 51** —sello
`v20261225-2112`, md5 `584b96c0`, **210.556** líneas, los tres verificados con
`git show d0ba879:index.html`—. **Es lo último que hay en `main`, y a la vez `origin/main`**:
medido al cerrar con `git fetch`, `git rev-parse origin/main` da **`d0ba879`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote, con el pie de
`origin/main:index.html` en `v20261225-2112` — o sea que **el lote 51 YA ESTÁ PUBLICADO**, lo que
**corrige lo que este archivo declaraba** («Sin push: lo corre Maicol»). Los commits de **este**
lote quedan **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit d0ba879..main && git commit -m "Revertir el lote 52: volver al arbol de d0ba879" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout d0ba879 -- index.html version.json && git commit -m "Volver index.html y version.json a d0ba879" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS CUATRO COSAS QUE EL MÉDICO REPORTÓ MIRANDO EL VISOR REAL.**
Volver a `d0ba879` deja otra vez: **el botón «Medir» apagándose al pasar a la imagen siguiente**
—medido, el paso con la medición prendida la apaga, el visor vuelve al modo mínimo y el botón dice
«📏 Medir», así que hay que volver a prenderlo imagen por imagen—; las cuatro filas de **Área de AI,
Área de AD y las dos fases del VD sin ningún círculo** mientras no haya una medición, cuando todas
las demás filas del visor lo muestran desde el principio; la **tabla de Simpson sin aparecer** hasta
que haya una fase confirmada, o sea el panel con sus botones y su texto de salvedades pero sin la
tabla que el médico va a llenar; y los **dos botones** en esa tabla, donde el llamado «Guardar en
biblioteca» exigía el estudio ya guardado y contestaba «Todavía no se puede guardar en el estudio»
mientras el llamado «Incluir en PDF» era el que sí guardaba.
⚠️ **Y SE LLEVA EL ARREGLO DEL GLOBO DEL CÍRCULO**: sin él, el globo de un círculo verde vuelve a
prometer «Tocá para BORRARLO del informe», que es **falso desde el lote 44** — el toque no borra
nada —, y el punto 2 lo pondría a la vista en cuatro filas más.
⚠️ **LO QUE EL REVERT NO ROMPE ES NINGÚN CÁLCULO**: cero cortes clínicos, cero umbrales, cero
fórmulas de severidad y cero bandas; y la **compuerta del Simpson no se movió** a ninguno de los dos
lados — un par parcial no se integra al informe ni antes ni después. **Todo el lote vive en UN solo
commit de código**, así que una reversión parcial es un `git checkout` de la pieza y no un
`git revert` del rango.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 51 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 51: `0b390d4`**, el cierre del **lote 50 con su
agregado L50-d** —sello `v20261225-1708`, md5 `1186b47b`, **210.505** líneas, los tres verificados
con `git show 0b390d4:index.html`—. **Es lo último que hay en `main`, y a la vez `origin/main`**:
medido al cerrar con `git fetch`, `git rev-parse origin/main` da **`0b390d4`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote, con el pie de
`origin/main:index.html` en `v20261225-1708` — o sea que **el lote 50 y su L50-d YA ESTÁN
PUBLICADOS**, lo que **corrige lo que este archivo declaraba** («Sin push: lo corre Maicol»). Los
commits de **este** lote quedan **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 0b390d4..main && git commit -m "Revertir el lote 51: volver al arbol de 0b390d4" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 0b390d4 -- index.html version.json && git commit -m "Volver index.html y version.json a 0b390d4" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL INFORME LISTANDO TODOS LOS DIÁMETROS, que es lo que el médico
pidió sacar.** Volver a `0b390d4` deja otra vez «Aorta torácica de calibre normal (Raíz aórtica
34 mm, Unión sinotubular 30 mm, Aorta ascendente 32 mm).» con la aorta normal, y con un segmento
dilatado «Aorta torácica: Raíz aórtica 43 mm (dilatada). Unión sinotubular 30 mm, Aorta ascendente
32 mm de calibre normal.», o sea el dilatado **y** los normales en el mismo renglón. Y devuelve las
dos frases que esta tanda retiró: **«— valor fuera de rango plausible, verificar la medición.»** con
un diámetro mal tipeado, y **«, hallazgo que amerita control evolutivo del calibre aórtico»**, que es
una recomendación de conducta en un informe firmado.
⚠️ **Y SE LLEVA EL ARREGLO DEL FENOTIPO**: sin él, «Fenotipo aortopático de raíz.» vuelve a perderse
del informe cuando la aorta no se nombra —medido: con la bicúspide cargada y sin un solo segmento de
aorta medido, la base no lo publica por ningún camino—.
⚠️ **LO QUE EL REVERT NO ROMPE ES NINGÚN CÁLCULO**: medido en 42 escenas, el **grado de cada
segmento** es idéntico a los dos lados, así que volver atrás cambia **qué se escribe** y no **qué se
concluye**. **Todo el lote vive en UN solo commit de código**, así que una reversión parcial es un
`git checkout` de la pieza y no un `git revert` del rango.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 50 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 50: `6b61ffe`**, el cierre del **lote 49** —sello
`v20261223-0323`, md5 `365b42d2`, **210.343** líneas, los tres verificados con
`git show 6b61ffe:index.html`—. **Es lo último que hay en `main`, y a la vez `origin/main`**: medido
al cerrar con `git fetch`, `git rev-parse origin/main` da **`6b61ffe`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote, con el pie de
`origin/main:index.html` en `v20261223-0323` — o sea que **el lote 49 ya está publicado**, que es lo
que su propio párrafo declara. Los commits de **este** lote quedan **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 6b61ffe..main && git commit -m "Revertir el lote 50: volver al arbol de 6b61ffe" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 6b61ffe -- index.html version.json && git commit -m "Volver index.html y version.json a 6b61ffe" && git push origin main
```

⚠️ **Y AL CERRAR EL AGREGADO L50-d EL PUNTO DE RETORNO SIGUE SIENDO `6b61ffe`**, re-medido con
`git fetch`: `git rev-parse origin/main` da **`6b61ffe`** y `git rev-list --count origin/main..main`
da los commits de **este** lote, todos **sin pushear**. Lo que cambia es que ahora el rango se lleva
**dos** commits de código: el del lote 50 y el de L50-d. Si hay que volver atrás **sólo** la fila del
PPT, es un `git revert` de su commit y no de este rango — y eso devuelve la diapositiva diciendo
«No estimable», «Incompleto», «Datos insuficientes», «FA — Datos insuficientes», «FA — sin regla de
conteo» y «Presión normal, relajación no valorada» en la fila «Función diastólica», que son las
**nueve** filas que L50-d limpió.
⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL INFORME HABLANDO POR LA NEGATIVA, Y EN FA LO DEJA MUDO.**
Volver a `6b61ffe` deja otra vez, en el cuerpo del informe **y en el PDF**: «Presión de llenado del
VI normal. **No se puede graduar la disfunción diastólica con los datos disponibles.**» —el ejemplo
que dio el médico—, «**No se puede estimar** la presión de llenado del VI con los datos
disponibles; completar los parámetros del segundo paso…» con su «no estimable» en el **EN SUMA**,
«**Datos insuficientes para clasificar** presión de llenado. **Completar** E/e′, Vol AI y/o TR.»,
«Función diastólica **no clasificable** con los datos cargados…», «**Completar** cociente E/A para
determinar grado.», la cola «la combinación **no cumple criterios de grado** I, II ni III. Grado
indeterminado — **correlacionar con clínica**», «**No se valoró la relajación**: falta la edad.» y
«**considerar el strain de la AI** u otros parámetros» de la BSE, más el respaldo «Función
diastólica **no valorada por datos insuficientes**.». Y en **fibrilación auricular** el informe
vuelve a **no escribir una sola línea** de función diastólica salvo con presión elevada: se pierden
el **patrón de llenado monofásico** —que hoy sale siempre—, la **presión normal** y los
**parámetros sugestivos** de la ASE/EACVI 2016.
⚠️ **LO QUE EL REVERT NO ROMPE ES NINGÚN CÁLCULO**: medido en 18 escenas, las 18 claves y los 18
badges son **idénticos** a los dos lados, así que volver atrás cambia **qué se escribe** y no **qué
se concluye**. **Todo el lote vive en UN solo commit de código**, así que una reversión parcial es
un `git checkout` de la pieza y no un `git revert` del rango.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 49 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 49: `7b1a098`**, el cierre del **lote 48** —sello
`v20261222-2242`, md5 `79efa5d4`, **210.221** líneas, verificado con `git show 7b1a098:index.html`—.
**Es lo último que está publicado, y a la vez `origin/main`**: medido al cerrar con `git fetch`,
`git rev-parse origin/main` da **`7b1a098`** y `git rev-list --count origin/main..main` da los
commits de **este** lote.
⚠️ **PERO EL LOTE 49 YA QUEDÓ PUSHEADO, así que este párrafo se escribió primero diciendo «Sin push:
lo corre Maicol» y quedó FALSO EL MISMO DÍA.** Maicol lo pusheó mientras se anotaba la decisión de
`L49-a`, y está medido commit por commit con `git merge-base --is-ancestor`: **`38356d7`** (PARTE A) y
**`709fc00`** (PARTE B) son los dos ancestros de `origin/main`, y `git show origin/main:index.html`
trae el pie en **`v20261223-0323`** con md5 **`365b42d2`**. O sea que **lo que la página sirve hoy ES
el lote 49**. El único commit sin pushear es el que anota la decisión de `L49-a`, que **no toca
`index.html`**.
⚠️ **Y LAS DOS PARTES ESTÁN COMMITEADAS POR SEPARADO** —la A en `38356d7` y la B en `709fc00`—, así
que el rango de abajo se lleva **las dos**. Si hay que volver atrás sólo la **B**, es un
`git revert` de su commit y no de este rango.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 7b1a098..main && git commit -m "Revertir el lote 49: volver al arbol de 7b1a098" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 7b1a098 -- index.html version.json && git commit -m "Volver index.html y version.json a 7b1a098" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS DOS COSAS QUE EL MÉDICO PIDIÓ CERRAR.** Volver a `7b1a098`
deja otra vez **«🖨️ Imprimir» BAJANDO UN PDF** en vez de imprimir —medido: `window.print` cero
llamadas y `doc.save('documento_cve_2026-12-22.pdf')` una, que es `L47-a`—, y las **imágenes sin
paciente pintadas en DOS pantallas a la vez**: el bloque «🖼 Imágenes sin estudio» dentro de la
pantalla Imágenes del estudio abierto —que **seguía ahí después de «Nuevo estudio»**, con sus
botones «Asignar a un estudio» y «Borrar» por tanda— y el bloque «🗂 Sin estudio» de Guardados con
exactamente las mismas acciones, más las mismas imágenes **partidas en grupos de mes** en la
galería y el panel lateral empujado **debajo** del bloque (medido: `aside` en y=719 con el bloque
ocupando y=328..705 a todo el ancho).
⚠️ **Y SE LLEVA LA SALIDA DEL BOTÓN DE IMPRIMIR**: sin el cartel y su «⬇️ Descargar el PDF», un
navegador que no abra el diálogo deja el documento sin forma de obtenerse por ese botón — que es
exactamente la contra que `L47-a` advertía.
**Las dos partes son independientes y cada una tiene su commit**: PARTE A `38356d7` y la PARTE B el
suyo. Dentro de la B, los cinco puntos viven en un solo commit de código, así que una reversión
parcial es un `git checkout` de la pieza y no un `git revert` del lote.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 48 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 48: `98709a3`**, el cierre del **lote 47** —sello
`v20261222-1925`, md5 `b9da7b39`, **209.887** líneas—. **Es lo último que hay en `main`, y a la vez
`origin/main`**: medido al cerrar con `git fetch`, `git rev-parse origin/main` da **`98709a3`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote — o sea que **Maicol
pusheó el lote 47**, lo que **corrige lo que este archivo declaraba** («Sin push: lo corre Maicol»).
⚠️ **Y EL LOTE 48 TAMBIÉN QUEDÓ PUSHEADO ANTES DE CERRAR LA SESIÓN, así que este renglón se escribió
primero diciendo que no y quedó falso el mismo día.** Maicol lo pusheó mientras se escribía la
bitácora de cierre, y está medido commit por commit con `git merge-base --is-ancestor`: los
**cinco** —`5c34dd2`, `8fef2da`, `41a4845`, `1883918` y `91735b4`— son ancestros de `origin/main`, y
`git show origin/main:index.html` trae el pie en **`v20261222-2242`**. O sea que **lo que la página
sirve hoy ES el lote 48**. El único commit sin pushear es el que congela **L48-a** por decisión del
médico, que no toca `index.html`.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 98709a3..main && git commit -m "Revertir el lote 48: volver al arbol de 98709a3" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 98709a3 -- index.html version.json && git commit -m "Volver index.html y version.json a 98709a3" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS TRES COSAS QUE EL MÉDICO REPORTÓ, Y UNA DE ELLAS ES PERDER
FICHAS.** Volver a `98709a3` deja otra vez: **guardar tres veces un estudio nuevo dejando TRES
fichas** del mismo paciente con la misma fecha —medido: 1 → 2 → 3—, sin ninguna pregunta; **la app
olvidándose de la ficha justo después de contestar «Sobreescribir»** —el atado en `null`, así que
los dos guardados siguientes vuelven a duplicar—; y **«Nuevo estudio» avisando «Hay imágenes y
datos sin guardar» sobre un estudio recién guardado**, que es el cartel que se aprende a cerrar sin
leer y el que después no protege el día que sí importa.
⚠️ **Y SE LLEVA DOS GUARDAS QUE NO EXISTÍAN ANTES**: la que impide que «Reescribir» pise la ficha de
otro paciente cuando el médico escribió datos nuevos encima de un estudio abierto —el fallo que
`limpiarCampos` documenta haber reproducido y que «destruyó un paciente de prueba»—, y la que suelta
un atado que apunta a una ficha ya borrada.
**Los cambios de código viven en UN solo commit**, así que una reversión parcial es un
`git checkout` de la pieza y no un `git revert` del lote. La normalización de la identidad del
paciente (**L48-b**) es la pieza que más lejos llega: toca la deduplicación de los tres
importadores, y revertirla sola devuelve «Ana Perez» y «Ana Pérez» a ser dos pacientes.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 47 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 47: `5b86e44`**, el cierre del **lote 46** —sello
`v20261218-0809`, md5 `8d1ffc49`, **209.749** líneas—. **Y ESTO CORRIGE LO QUE ESTE ARCHIVO DECÍA**:
el lote 46 se declaró «sin push: lo corre Maicol», y medido al abrir y al cerrar este lote con
`git fetch`, `git rev-parse origin/main` da **`5b86e44`** con `git rev-list --count origin/main..main`
en **CERO** antes de este lote — o sea que **Maicol pusheó el lote 46** y lo que la página sirve hoy
tiene el pie en `v20261218-0809`. Los commits de **este** lote quedan **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 5b86e44..main && git commit -m "Revertir el lote 47: volver al arbol de 5b86e44" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 5b86e44 -- index.html version.json && git commit -m "Volver index.html y version.json a 5b86e44" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS TRES COSAS QUE EL MÉDICO REPORTÓ.** Volver a `5b86e44` deja
otra vez: el consentimiento de un informe **en blanco** saliendo con **la fecha de hoy impresa cuatro
veces** —el `pacid`, las dos celdas de la tabla de firmas y la frase «a los 22 días del mes de
diciembre de 2026»— y la línea del paciente con cuatro guiones bajos que no se pueden llenar a
lapicera, o sea un formulario que no es un formulario; **la hoja de Documentos cerrándose sólo con el
botón «Cerrar»** —medido: el punto al costado de la hoja cae en `doc-hoja-wrap` y el manejador de
`#doc-ov` **no se dispara nunca**, con el marcado afirmando desde PANT-31 que «el clic afuera
cierra»—; y **ninguna forma de bajar el documento con su nombre**: el único botón que lo baja se
llama «🖨️ Imprimir» y lo guarda como `documento_cve_2026-12-22.pdf`.
**Las tres tareas son independientes** y viven en un solo commit de código: si hay que revertir una
sola, es un `git checkout` de la pieza y no un `git revert` del lote.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 46 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 46: `83c308d`**, el cierre del **lote 45** —sello
`v20261217-2350`, md5 `ea93c3e3`, **209.722** líneas—. **Es lo último que hay en `main` publicado, y
a la vez `origin/main`**: medido al abrir y al cerrar con `git fetch`, `git rev-parse origin/main` da
**`83c308d`** — o sea que **el lote 45 ya está publicado**, y el párrafo de más abajo, que lo declara
con diez commits sin pushear, es el registro de lo que ese lote midió en su momento y ya no es el
estado de hoy. `git rev-list --count origin/main..main` da los commits de **este** lote, todos
**sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 83c308d..main && git commit -m "Revertir el lote 46: volver al arbol de 83c308d" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 83c308d -- index.html version.json && git commit -m "Volver index.html y version.json a 83c308d" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS DOS DEFECTOS QUE EL LOTE 45 DEJÓ DECLARADOS.** Volver a
`83c308d` deja otra vez el botón «Borrar» con **dos** cableados, el de `_medEstado` pisando al de
`_vCablear` en **cada** repintado de la barra —medido: **siete** reasignaciones en once caminos—,
que es el modo de falla con el que el lote 45 pagó su primera implementación del punto 3: cambiar
uno solo deja el botón borrando de a una mientras la función nueva da verde al llamarla directo. Y
deja el botón **«Para Anahí» pintado DOS veces en la misma columna** con el modo elegir prendido y
algo elegido, los dos con su candado, los dos leyendo el mismo dueño y los dos avisando al tocarlos.
**Ninguno de los dos es un defecto clínico** —no mueven un número, un corte ni un texto del
informe—, así que revertir es barato: lo único que se pierde es la limpieza.
**Los commits que tocan `index.html` son DOS y son independientes**: la PARTE 1 (`869df7a`) y la
PARTE 2 (`3565e01`). Los otros son cobertura y documentación y **no tocan una línea de la app**. Si
hay que revertir una sola cosa, es un `git revert` de su commit y no de este rango.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo. **Y en este lote ya se vio**: la
pasada completa de la batería lo dio rojo por **(C1)** y **(C4)** —«pie=v20261218-0809 esta en
CLAUDE.md=false»— porque la batería corrió **antes** de escribir esta sección, y se puso verde al
escribirla.

**El punto de retorno que el lote 45 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 45: `661be2e`**, el cierre del **lote 44** —sello
`v20261217-1640`, md5 `98a8a820`, **209.079** líneas—. **Y ESTO CORRIGE LO QUE ESTE ARCHIVO DECÍA**:
el lote 44 declaraba `695b9c3` con nueve commits sin pushear, y medido al cerrar este lote con
`git fetch`, `git rev-parse origin/main` da **`661be2e`** — o sea que **Maicol pusheó el lote 44**, y
lo que la página sirve hoy tiene el pie en `v20261217-1640`.
`git rev-list --count origin/main..main` da los commits de **este** lote, todos **sin pushear**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 661be2e..main && git commit -m "Revertir el lote 45: volver al arbol de 661be2e" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 661be2e -- index.html version.json && git commit -m "Volver index.html y version.json a 661be2e" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS DOS COSAS A MEDIAS DE L44-b Y DEJA LAS EXPORTACIONES SIN
LISTA BLANCA.** Volver a `661be2e` deja otra vez: la ✕ de una fila devolviendo el valor de la app
pero **dejando la línea dibujada** —medido: cinco mediciones, la ✕ de la segunda, **las cinco líneas
siguen ahí**—; «Borrar» pidiendo **cinco clics** y dejando la fila con el número medido sobre una
imagen vacía; re-medir dejando **2 líneas para 1 fila**; el renglón «en la app: X» como un `<div>`
que no se puede tocar ni alcanzar con el teclado; el menú de Exportar con el ítem «JSON» que nombra
el formato en vez de lo que se lleva, con el panel que pregunta el nivel y con «Para Anahí» en el
medio; **dos** botones «Exportar» en «Imágenes guardadas»; y —lo más grave— la exportación de
imágenes **sin modo «sin datos»**, o sea sin forma de mandarle imágenes a nadie sin el nombre y el
documento del paciente adentro.
⚠️ **Y SE LLEVA EL LIMPIADOR DE METADATOS, QUE CIERRA UNA FUGA MEDIDA**: sin él, el nombre del
paciente viaja **dentro de los píxeles** —en un segmento `COM` o `EXIF` del JPEG—, que es donde el
test de fuga lo encontró **cinco** veces con el resto del archivo ya limpio.
**Los commits que tocan `index.html` son TRES y son independientes**: PARTE 1 `c6f6a5e`, PARTE 2
`6e35bf1` y el segundo cableado de «Borrar» `dade6d1`. Los otros seis son cobertura y documentación
—`042c0bc`, `eb4aa76`, `2e9e8a0`, `b29022a`, `3f8a370` y el del resultado de la suite— y **no tocan
una línea de la app**. Si hay que revertir una sola cosa, es un `git revert` de su commit y no de
este rango.
⚠️ **Y REVERTIR `dade6d1` SOLO DEJA EL BOTÓN «Borrar» BORRANDO DE A UNA** —el segundo cableado
vuelve a pisar al primero— con TC-1226 en rojo por cinco condiciones, aunque `medBorrarTodo()` siga
existiendo y dando verde al llamarla directo. Es exactamente el defecto que ese commit cierra.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 44 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 44: `695b9c3`**, el cierre del **lote 43**
—sello `v20261215-1920`, md5 `5b872dce`, **208.397** líneas—. **Es `origin/main`**, medido al
cerrar con `git fetch`: `git rev-parse origin/main` da **`695b9c3`** y
`git rev-list --count origin/main..main` da **NUEVE**: los cinco commits de las cinco partes, el
del símbolo del rojo con los once casos que la batería destapó, el de cierre y los dos que ponen al
día esta misma cuenta —que, como en el lote 14, **entran en su propia cuenta**—. Todos **sin
pushear**. O sea que **el lote 43 ya está publicado**, y lo
que la página sirve hoy tiene el pie en `v20261215-1920`.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 695b9c3..main && git commit -m "Revertir el lote 44: volver al arbol de 695b9c3" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 695b9c3 -- index.html version.json && git commit -m "Volver index.html y version.json a 695b9c3" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT SE LLEVA LAS CINCO PARTES PUESTAS.** Volver a `695b9c3` deja otra vez:
**tres redacciones distintas** para la misma escala de tiempo que falta, con el aviso en línea del
VTI diciéndolo por cuarta vez; el importador listando **los primeros bytes del archivo** y
repitiendo el mismo rechazo dos veces; el texto de «Archivos del estudio» afirmando que los
cineloops **tampoco viajan en el backup**, que está medido que es **falso**; un respaldo de EcoSmart
entrando por el botón de imágenes como «no es una imagen», **sin ninguna salida**; la ✕ de una
fila dejando el círculo **verde sin número** y ese verde **borrando el campo del informe** (medido:
`app: 48 → null`); la Etiqueta viajando de una imagen a la siguiente; la captura cayendo en
«Archivos del estudio» —o, con el toggle apagado, al **final** de la grilla con un toast que
promete «sale en el PDF» sobre una imagen que nace fuera— y obligando a recalibrar a mano para
medir encima; y **ninguna señal de qué escala trae una imagen** fuera de un texto que decía «sin
escala DICOM» en el nombre del loop.
**Las cinco partes son independientes y cada una tiene su commit**: PARTE 1 `8dcaf27`, PARTE 2
`b4af2b6`, PARTE 3 `64569b0`, PARTE 4 `30a9c5a` y PARTE 5 `a2840b8`; el símbolo del rojo y los once
casos adaptados van en `019e4c2`. Si hay que revertir una sola, es un `git revert` de su commit y
no de este rango.
⚠️ **Y REVERTIR `019e4c2` SOLO DEJA LA ✕ DEL SEMÁFORO EN LA CELDA JUNTO AL TACHO, con TC-980 en
rojo, y los once casos de vuelta afirmando la conducta vieja.**
⚠️ **Y OJO CON REVERTIR LA PARTE 4 SOLA**: la PARTE 1 (d) —el cartel «Captura guardada en la
biblioteca»— vive **dentro** de ese commit, porque antes de él era falso. Revirtiendo la 4 vuelve
el toast viejo, que es el que dice «sale en el PDF».

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 43 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 43: `7f78bbd`**, la **PARTE B del lote 42**
—sello `v20261215-1304`, md5 `722d7336`, **208.163** líneas—. **Es `origin/main`**, medido al
cerrar con `git fetch`: `git rev-parse origin/main` da **`7f78bbd`** y
`git rev-list --count origin/main..main` daba **UNO** antes de este lote —`d2498d9`, el commit de
cierre del lote 42, que es **sólo documentación** y no toca `index.html`—. O sea que **lo que la
página sirve hoy es la Parte B**, con el pie en `v20261215-1304`.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 7f78bbd..main && git commit -m "Revertir el lote 43: volver al arbol de 7f78bbd" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 7f78bbd -- index.html version.json && git commit -m "Volver index.html y version.json a 7f78bbd" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS TRES COSAS QUE EL MÉDICO VIO, Y UNA DE ELLAS ES LA QUE
HIZO QUE NO VIERA EL ABANICO.** Volver a `7f78bbd` deja otra vez: el **guardia de versión
disparándose una sola vez** al cargar la página, así que una pestaña abierta de ayer **no se
entera nunca** de que hay una versión nueva —que es exactamente cómo el médico terminó midiendo el
lote 41 creyendo que medía el 42—; un **abanico guardado y reabierto SIN una sola advertencia**
—medido: etiqueta con sólo el nombre, y los tres renglones del texto del visor en `false`—; y el
cineloop de la galería **abriendo en el visor grande de medir**, sin los triángulos a mano, con la
columna de medidas puesta. Y se lleva el **aviso de cambio de día** de la galería.
**Las cuatro piezas son independientes**, pero viven en un solo commit de código: si hay que
revertir una sola, es un `git checkout` de la pieza y no un `git revert` de la tanda.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 42 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 42: `ad73473`**, el cierre del **lote 41** —sello
`v20261214-2257`, md5 `d6765a35`, **207.518** líneas—.
⚠️ **Y EL LOTE 42 YA ESTÁ PUBLICADO: ESTE PÁRRAFO SE ESCRIBIÓ PRIMERO DICIENDO QUE NO, Y QUEDÓ
FALSO EN EL MISMO DÍA.** Maicol corrió el push él mismo en la Terminal —`ad73473..7f78bbd`— y está
medido al cerrar con `git fetch`: `git rev-parse origin/main` da **`7f78bbd`**,
`git rev-list --count origin/main..main` da **CERO**, y `git merge-base --is-ancestor` confirma que
**`ad73473`, `db407ab` y `7f78bbd`** son los tres ancestros suyos. O sea que **lo que la página
sirve hoy es la PARTE B del lote 42**, con el pie mostrando `v20261215-1304`, y Semgrep con
**0 ERROR** antes del push.
⚠️ **O SEA QUE UN REVERT A `ad73473` SE LLEVA LAS DOS PARTES PUESTAS.** Si lo que hay que volver
atrás es **sólo la Parte B**, es un `git revert` de su commit de código (`7f78bbd`) y no de este
rango; y si es **sólo la Parte A**, de `db407ab`.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit ad73473..main && git commit -m "Revertir el lote 42 entero: volver al arbol de ad73473" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout ad73473 -- index.html version.json && git commit -m "Volver index.html y version.json a ad73473" && git push origin main
```

⚠️ **PERO OJO: REVERTIR SÓLO LA PARTE B DEVUELVE LA QUIETA RECTANGULAR.** Los 52 loops planos del
Vivid vuelven a verse como el **rectángulo de muestras por línea** que el equipo guarda —medido:
548×192 con las cuatro esquinas con señal, contra 661×553 con las cuatro en cero—, que es lo que el
lote 40 dejó declarado en **L40-a** y lo que el médico pidió cerrar. No se pierde nada que la app
tuviera antes: el abanico es **aditivo**, y con el plan en `null` el camino del lote 40 corre línea
por línea igual.
⚠️ **Y NO DEVUELVE NINGUNA ESCALA, porque nunca se prometió una**: `d.regiones` queda vacío a los
dos lados y el visor pide calibrar en los dos.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que la Parte A declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR LA PARTE A DEL LOTE 42: `ad73473`**, el cierre del
**lote 41** —sello `v20261214-2257`, md5 `d6765a35`, **207.518** líneas—. **Es lo último que hay en
`main`, y a la vez `origin/main`**: medido al cerrar con `git fetch`, `git rev-parse origin/main` da
**`ad73473`** y `git rev-list --count origin/main..main` daba **CERO** antes de este lote — o sea
que **el lote 41 ya está publicado**, y el párrafo de más abajo, que lo declara sin pushear, es el
registro de lo que ese lote midió en su momento y ya no es el estado de hoy.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit ad73473..main && git commit -m "Revertir la parte A del lote 42: volver al arbol de ad73473" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout ad73473 -- index.html version.json && git commit -m "Volver index.html y version.json a ad73473" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LAS TRES COSAS QUE EL MÉDICO PIDIÓ CERRAR.** Volver a `ad73473`
deja otra vez los triángulos **salteando los cineloops** —con la lista de 12 entradas de vuelta en
9, y sin forma de ir y volver entre una imagen y un cineloop sin salir de la pantalla—, las
imágenes **sin estudio fuera de «Elegir imágenes»** —medido: 0 elegidas, con el cartel «no entran
en «Elegir»», o sea sin forma de pasarlas a un estudio de a varias ni de eliminarlas desde ahí—, y
«Asignar a un estudio» **moviendo el envío entero sin preguntar** (bandeja 3→0 contra 3→2). Y
devuelve el área de botón de **44 px** de cada triángulo, que son 3.872 px² de la imagen que
mientras se mide no son área de medición.
**Las tres piezas son independientes**, pero viven en un solo commit de código: si hay que revertir
una sola, es un `git checkout` de la pieza y no un `git revert` de la tanda.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 41 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 41: `ed8109b`**, el cierre del **lote 40** —sello
`v20261214-2127`, md5 `5bf1ace7`, **206.566** líneas—. **Es lo último que hay en `main`, y a la vez
`origin/main`**: medido al cerrar con `git fetch`, `git rev-parse origin/main` da **`ed8109b`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote — o sea que **el lote 40
ya está publicado**, y el párrafo de más abajo, que lo declara sin pushear, es el registro de lo que
ese lote midió en su momento y ya no es el estado de hoy.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit ed8109b..main && git commit -m "Revertir el lote 41: volver al arbol de ed8109b" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout ed8109b -- index.html version.json && git commit -m "Volver index.html y version.json a ed8109b" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS SIETE DEFECTOS QUE EL MÉDICO REPORTÓ DE LOS DOS VISORES.**
Volver a `ed8109b` deja otra vez: las imágenes de 🗂 **Sin estudio** fuera de la galería, visibles
sólo en el cajón de arriba y abribles sólo en un lightbox que no es el visor de esta pantalla;
**«📏 Medir» que no mide** —cerraba el visor, abría el detalle del estudio y dejaba un `toast`
pidiéndole al médico que fuera a medir a otro lado—; **«Importar» y «Exportar» invisibles** hasta
prender «Elegir imágenes», que es un modo que no tiene nada que ver con importar; **ninguna forma de
pasar a la imagen siguiente** sin cerrar la que se está mirando, en los dos visores; y **ningún
botón de PDF dentro del visor** de la biblioteca.
⚠️ **Y SE LLEVA PUESTA LA REGLA QUE EL MÉDICO DECIDIÓ EL 14/12**: sin ella, una captura hecha
midiendo desde Guardados vuelve a escribirse en el estudio **ABIERTO** —que puede ser el de otro
paciente— y los círculos del panel vuelven a cargar en el informe de ese otro estudio. Medido:
`_capturaALaBiblioteca` escribe en la biblioteca del estudio abierto y, si no entra, en `imgSlots`,
que sale en el PDF.
**Las siete piezas son independientes**, pero viven en un solo commit de código: si hay que revertir
una sola, es un `git checkout` de la pieza y no un `git revert` de la tanda.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 40 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 40: `3cd99d6`**, el cierre del **lote 39** —sello
`v20261213-0257`, md5 `cf74233c`, **206.145** líneas—. **Es lo último que hay en `main`, y a la vez
`origin/main`**: medido al cerrar con `git fetch`, `git rev-parse origin/main` da **`3cd99d6`** y
`git rev-list --count origin/main..main` daba **CERO** antes de este lote — o sea que **el lote 39 ya
está publicado**, y el párrafo de más abajo, que declara `fb0084f` con los commits del lote 39 sin
pushear, es el registro de lo que ese lote midió en su momento y ya no es el estado de hoy.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 3cd99d6..main && git commit -m "Revertir el lote 40: volver al arbol de 3cd99d6" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 3cd99d6 -- index.html version.json && git commit -m "Volver index.html y version.json a 3cd99d6" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA QUIETA MUDA, que es el defecto que este lote vino a cerrar.**
Volver a `3cd99d6` deja otra vez los **62** cineloops del Vivid iq entrando como **una foto de un
cuadro** —medido en el A/B: `n=1`, 1016×708, ocupando un slot de imagen— **sin un solo aviso**, que
es cómo el médico se enteró de que algo faltaba sólo porque conocía el estudio. Y se lleva el aviso
de «parece un loop y no pude leerlo», con lo que el SonoScape del hospital vuelve a ser mudo también.
**Las piezas son una sola**: el lector, el veredicto y la sustitución viven en el mismo commit de
código, así que no hay una reversión parcial que tenga sentido.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan al
día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 39 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 39: `fb0084f`**, el cierre del **lote 38** —sello
`v20261212-2350`, md5 `68053c19`, **205.715** líneas—. **Y ESTO CORRIGE LO QUE ESTE ARCHIVO DECÍA**:
el lote 38 declaraba `2c5018f` con once commits sin pushear, y medido al abrir este lote con
`git fetch`, `git rev-parse origin/main` da **`fb0084f`** — o sea que **Maicol pusheó los lotes 37 y
38**, verificado además con `git merge-base --is-ancestor` sobre `3d3a65e`, `0fd42ab` y `327a477`,
los tres ancestros suyos. Así que **lo que la página sirve hoy es el lote 38**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit fb0084f..main && git commit -m "Revertir el lote 39: volver al arbol de fb0084f" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout fb0084f -- index.html version.json && git commit -m "Volver index.html y version.json a fb0084f" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS CUATRO DEFECTOS QUE EL MÉDICO MIDIÓ EN EL HOSPITAL.** Volver
a `fb0084f` deja otra vez: un envío de **todas repetidas** sin abrir cartel —el médico se enteraba
sólo abriendo Configuración, y con el visor abierto el cartel sí salía con su primer botón apagado,
porque el camino bloqueado se saltea el filtro—; **la app anunciando su propia retención** («0
nuevas — ya las tenías en un estudio» sobre imágenes que el médico acababa de aceptar, medido a las
00:53); **«Descartar» que no descarta** con cero nuevas, con el cartel volviendo; y **la burbuja
amordazando el sondeo**, así que una tanda nueva no producía ningún aviso y el contador quedaba con
el número de la anterior. Y se lleva el arreglo del texto de dos destinos, que salía como
«ya las tenías: 1 tenías en un estudio y 1 habías descartado».
**Las piezas son independientes y cada una tiene su commit**: la retención y el cartel que siempre
abre en **`4dba513`**, los botones por forma más «Descartar» de verdad en **`18cc28f`**, y la
bandeja con el sondeo y Configuración en **`16c669d`**.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 38 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 38: `2c5018f`**, el mismo que declaró el lote 37
—y no porque nadie lo haya medido: es que **el lote 37 no se pusheó**—. Medido al cerrar este lote
con `git fetch`, `git rev-parse origin/main` da **`2c5018f`** y `git rev-list --count
origin/main..main` daba **ONCE** antes de este lote: los once commits del lote 37, que ese lote ya
declaró como «sin push: lo corre Maicol». Así que **lo que la página sirve hoy sigue siendo el lote
36** (sello `v20261212-1133`, md5 `76329e13`, 205.356 líneas), más el commit del corredor de lotes
que otra sesión hizo sobre él (`scripts/_lotes_l34.sh`).
⚠️ **O SEA QUE UN REVERT A `2c5018f` SE LLEVA LOS LOTES 37 Y 38 PUESTOS.** Si lo que hay que volver
atrás es sólo **este** lote, es un `git revert` de su commit de código —el único que toca
`index.html`— y no de este rango.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 2c5018f..main && git commit -m "Revertir los lotes 37 y 38: volver al arbol de 2c5018f" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 2c5018f -- index.html version.json && git commit -m "Volver index.html y version.json a 2c5018f" && git push origin main
```

⚠️ **PERO OJO: REVERTIR SÓLO EL LOTE 38 DEVUELVE LA PÉRDIDA QUE EL MÉDICO DECIDIÓ CERRAR.** Sacarle
la lápida y reponer el `if (puerta === 'bib')` deja otra vez que elegir **un** archivo a mano —la
vista previa, la biblioteca del estudio o «Imágenes guardadas»— **vacíe las dos tablas de medidas
enteras**: medido en Chrome real, `vmax 4,2 → null`, `diam 21 → null`, `ddvi 48 → null` y la tabla
pasando de dos filas con valor a **cero**, sobre el mismo paciente y sin ninguna señal. Y pone en
rojo `TC-1024` y `TC-1191`, que es lo que la mutación **M1** mide.
**El otro cambio del lote no se puede revertir**: **L37-l** no tocó `index.html`, así que lo único
que hay que volver atrás ahí es el bloque `(D)` de `TC-1144`.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 37 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 37: `2c5018f`**, que es **`3cecfa2`** —el
cierre del **lote 36**, sello `v20261212-1133`, md5 `76329e13`, 205.356 líneas— **más el commit
del corredor de lotes que otra sesión hizo sobre él** (`scripts/_lotes_l34.sh`).
**Y ESTO CORRIGE LO QUE ESTE ARCHIVO DECÍA**: el lote 36 declaraba `68c5c57` —el cierre del lote
34— con cinco commits sin pushear. Medido al cerrar este lote con `git fetch`,
`git rev-parse origin/main` da **`2c5018f`**, o sea que **Maicol pushó los lotes 35 y 36**, y lo
que la página sirve hoy es el **lote 36**. `git rev-list --count origin/main..main` da **NUEVE**:
los nueve commits de este lote, que quedan **sin pushear**.
⚠️ **NINGUNO DE ESOS NUEVE TOCA `scripts/_lotes_l34.sh`**, que es de la otra sesión y ya está
pusheado —verificado commit por commit—. No hay divergencia: el commit de esa sesión quedó como
ancestro de los míos, porque se hizo en esta misma carpeta mientras este lote trabajaba.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 2c5018f..main && git commit -m "Revertir el lote 37: volver al arbol de 2c5018f" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 2c5018f -- index.html version.json && git commit -m "Volver index.html y version.json a 2c5018f" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LOS CINCO DEFECTOS QUE EL MÉDICO REPORTÓ EN EL HOSPITAL.**
Volver a `2c5018f` deja otra vez: adjuntar un cine desde CeiboLink **abriendo el visor solo**
cuando el gesto fue «adjuntar al estudio»; **tres cierres que hacen dos cosas distintas** —la ✕
de arriba y el botón «Cerrar» minimizando, y sólo la ✕ del cartelito cerrando de verdad—;
**cerrar el visor borrando todo lo medido** —medido: `vmax:null, diam:null, ddvi:null,
area:null`, los dos cajones, las cuatro sesiones y las áreas, con un cartel que promete una
pérdida que hoy no existe—; el nivel «solo imagen» con **una sola salida**; y el botón
«Agregar sólo las nuevas (0)» volviendo de una pregunta anidada **deshabilitado y pintado de
azul** —`dis=true, off=false, opacidad=1`—, que es el «azul y al tocarlo no hace nada» del
reporte.
**Las seis piezas son independientes**: si hay que revertir una sola, es un `git revert` de su
commit —A1 `c46bf1b`, A5 `9f9a3c2`, A3 `fcb2a2c`, A2 `b4f4f58`, A6 `2ce0e92`, B2/B3 `2ddc77f`—.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 36 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 36: `68c5c57`**, el cierre del **lote 34**
—sello `v20261211-1214`, md5 `bb734c52`, **205.167** líneas—. **Es el MISMO que declaró el lote 35,
y no porque nadie lo haya medido: es que el lote 35 no se pusheó.** Medido al abrir este lote con
`git fetch`, `git rev-parse origin/main` da **`68c5c57`** y `git rev-list --count origin/main..main`
daba **CINCO** —los cinco commits del lote 35, que ese lote ya había declarado como «sin push: lo
corre Maicol»—. Así que lo que la página sirve hoy sigue siendo el **lote 34**.
⚠️ **O SEA QUE UN REVERT A `68c5c57` SE LLEVA EL LOTE 35 PUESTO**, con sus dos piezas —el cartel que
no se abre con cero nuevas y la burbuja del aviso pospuesto—. Si lo que hay que volver atrás es sólo
este lote, es un `git revert` de su commit de código y no de este rango.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 68c5c57..main && git commit -m "Revertir los lotes 35 y 36: volver al arbol de 68c5c57" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 68c5c57 -- index.html version.json && git commit -m "Volver index.html y version.json a 68c5c57" && git push origin main
```

⚠️ **PERO OJO: REVERTIR SÓLO EL LOTE 36 DEVUELVE LA PÉRDIDA DE CAPACIDAD QUE L35-k DECLARÓ.**
Sacarle la excepción por destino deja otra vez que una imagen **descartada** y re-enviada por el
ecógrafo caiga en la supresión de cero nuevas: con Configuración cerrada el médico **no ve nada**,
el turno siguiente del sondeo no vuelve a entrar porque el grupo ya quedó en `_clnkAvisadas`, y los
tres botones que permiten tomarla —«Agregar todas igual» el primero— **viven dentro del cartel que
ya no se abre**. O sea que «la descarté por error, mandámela de nuevo» deja de tener salida, y
**TC-964 vuelve a rojo**. Medido en el A/B: la mutación **M1**, que es exactamente ese revert, pone
rojos TC-964 y TC-1189.

**El punto de retorno que el lote 35 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 35: `68c5c57`**, el cierre del **lote 34**
—sello `v20261211-1214`, md5 `bb734c52`, **205.167** líneas—. **Y ESTO CORRIGE LO QUE ESTE ARCHIVO
DECÍA**: el lote 34 declaró `2c61ace` con dos commits sin pushear, y medido al abrir este lote con
`git fetch`, `git rev-parse origin/main` da **`68c5c57`** —o sea que **Maicol pushó los lotes 33 y
34**, y lo que la página sirve hoy es el **lote 34**—, con
`git rev-list --count origin/main..main` en **DOS**: los dos commits de código y cobertura de este
lote, que quedan **sin pushear**. Es exactamente lo que la regla de ese párrafo manda hacer: la
referencia es el ref local `origin/main`, que **sólo se mueve al hacer `fetch` o `push`**, así que
si Maicol pushó algo desde otra máquina hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 68c5c57..main && git commit -m "Revertir el lote 35: volver al arbol de 68c5c57" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 68c5c57 -- index.html version.json && git commit -m "Volver index.html y version.json a 68c5c57" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL CARTEL QUE SE ABRE PARA DECIR QUE NO HAY NADA QUE HACER, Y
EL AVISO QUE SE POSTERGA EN SILENCIO.** Volver a `68c5c57` deja otra vez el cartel de las tres
opciones abriéndose con **cero nuevas** —su primer botón apagado, nada que decidir y, medido, el
renglón «Si elegís «sólo las nuevas», las 4 repetidas se descartan» prometiendo un gesto que el
médico **no puede hacer**—, y el aviso de imágenes volviendo **callado** cuando hay otra pregunta
en pantalla: con el visor abierto —el que abre la importación— el médico **no se enteraba de que
el ecógrafo había mandado algo**. Y se lleva el arreglo de la mentira del clic en la burbuja
(«CeiboLink ya no tiene esas imágenes esperando» con la burbuja apagada y las imágenes esperando).
**Las dos piezas son independientes**: si hay que revertir una sola, es un `git revert` del commit
de código y volver a aplicar la otra mitad a mano —las dos viven en **`587c9b0`**—.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 34 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 34: `2c61ace`**, el cierre del **lote 32**
—sello `v20261210-1619`, md5 `b4878d9f`, **204.961** líneas—. **Es el MISMO que declaró el lote
33, y no porque nadie lo haya medido: es que el lote 33 no se pusheó.** Medido al abrir este lote
con `git fetch`, `git rev-parse origin/main` da **`2c61ace`** y
`git rev-list --count origin/main..main` daba **DOS** —los dos commits del lote 33, que ese lote ya
había declarado como «sin push: lo corre Maicol»—. Así que lo que la página sirve hoy sigue siendo
el **lote 32**, y el párrafo del lote 33 de más abajo **estaba bien**: decía `2c61ace` y decía que
el lote 32 estaba publicado, que es exactamente lo que se midió hoy.
⚠️ **O SEA QUE UN REVERT A `2c61ace` SE LLEVA EL LOTE 33 PUESTO**, con sus dos arreglos: el cartel
que se quedaba diciendo «Conectado» con el puente apagado, y el 401 silencioso de las tres lecturas
del panel. Si lo que hay que volver atrás es sólo este lote, es un `git revert` de sus commits y no
de este rango.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 2c61ace..main && git commit -m "Revertir los lotes 33 y 34: volver al arbol de 2c61ace" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 2c61ace -- index.html version.json && git commit -m "Volver index.html y version.json a 2c61ace" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL AVISO QUE EL MÉDICO NO PUEDE VER.** Volver a `2c61ace` deja
otra vez las **cuatro rutas con token que corren con Configuración CERRADA** —que es como el médico
trabaja— volviendo **calladas** ante un 401: medido, con el puente reinstalado el token se borra
como efecto de borde de `clnkMensajeError`, el sondeo se apaga solo al turno siguiente, **el aviso
de imágenes y el de equipo nuevo no vuelven a salir en toda la sesión** y la luz se queda en
«Conectado v1.4.0» con la caja del código oculta hasta que alguien abra Configuración. Y se lleva el
**toast**, que es la única señal visible con el panel cerrado, y la regla de que el aviso del corte
**sobrevive** a reabrir Configuración.
**Los dos cambios son independientes**: si hay que revertir uno solo, es un `git revert` de su
commit.

**El punto de retorno que el lote 33 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 33: `2c61ace`**, el cierre del **lote 32**
—sello `v20261210-1619`, md5 `b4878d9f`, **204.961** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: medido al abrir con `git fetch`, `git rev-parse origin/main` da
**`2c61ace`** y `git rev-list --count origin/main..main` daba **CERO** — o sea que **el lote 32 ya
está publicado**, y el párrafo de más abajo, que declara `93d8b7b` con diez commits sin pushear, es
el registro de lo que ese lote midió en su momento y **ya no es el estado de hoy**. Es exactamente
lo que la regla del párrafo siguiente manda hacer.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 2c61ace..main && git commit -m "Revertir el lote 33: volver al arbol de 2c61ace" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 2c61ace -- index.html version.json && git commit -m "Volver index.html y version.json a 2c61ace" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL CARTEL QUE SE QUEDA DICIENDO «Conectado» CON EL PUENTE
MUERTO.** Volver a `2c61ace` deja otra vez el refresco de la tarjeta **debajo** de la salida por
fallo del sondeo —medido: seis turnos / 25 s con el puente apagado, seis pedidos a `/v1/estado`
fallando, **cero refrescos** y la luz en «Conectado» hasta que el médico aprieta «Actualizar»— y el
**401 silencioso**: con el puente reinstalado, el token se borra sin decir nada, la luz se congela
en «Conectado», la caja del código no aparece y el sondeo se apaga solo, así que **el aviso de
imágenes y el de equipo nuevo no vuelven a salir en toda la sesión sin ninguna señal**.
**Los dos cambios son independientes**: si hay que revertir uno solo, es un `git revert` de su
commit.

**El punto de retorno que el lote 32 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 32: `93d8b7b`**, el cierre del **lote 31**
—sello `v20261209-0751`, md5 `de9b7154`, **204.743** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`93d8b7b`** y `git rev-list --count origin/main..main` da los **diez** commits de este lote,
todos **sin pushear** — o sea que **el lote 31 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 93d8b7b..main && git commit -m "Revertir el lote 32: volver al arbol de 93d8b7b" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 93d8b7b -- index.html version.json && git commit -m "Volver index.html y version.json a 93d8b7b" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA ECUACIÓN DEL PISA ESCRITA CINCO VECES Y DEJA AL VISOR SIN
EROA, SIN Vol-R Y SIN FR.** Volver a `93d8b7b` deja otra vez la cuenta del EROA por PISA en
**cinco** copias que leen el DOM —así que no se puede llamar desde el visor, que mide antes de que
el formulario exista—, la tabla de CALCULADOS de la **mitral** sin sus tres filas y la de la
**tricúspide** sin sus dos, y los **cuatro** campos del cajón —el THP mitral, el THP tricuspídeo y
las ondas E y A tricuspídeas— **sin ninguna banda de plausibilidad**, aceptando cualquier cosa que
se mida. Y se lleva el corredor de lotes arreglado, con lo que la próxima suite completa vuelve a
colgarse como las dos del lote 31.
**Las cuatro TAREAS con código son independientes**: si hay que revertir una sola, es un
`git revert` de su commit — TAREA 2 **`49b82d5`** (más **`9c00b74`**, que le cierra un filo y
**no se debe revertir sola**: sin ella la TAREA 2 vuelve a tener el camino que lanza), TAREA 3
**`5b0c16f`**, TAREA 5 **`3c3c40c`** y TAREA 6 **`2651dd4`**, que no toca `index.html`. La TAREA 1
fue de **solo lectura** y la TAREA 4 **no cambió una línea**.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 31 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 31: `c48d3d9`**, el cierre del **lote 30**
—sello `v20261209-0317`, md5 `ef184780`, **204.613** líneas—. **Es lo último que hay en `main`, y
a la vez `origin/main`**: verificado al abrir, `git rev-parse origin/main` da **`c48d3d9`** y
`git rev-list --count origin/main..main` daba **CERO** — o sea que **el lote 30 ya está
publicado**, y el párrafo de más abajo, que declara `1cbf40d` y los commits del lote 30 sin
pushear, es el registro de lo que ese lote midió en su momento y ya no es el estado de hoy.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit c48d3d9..main && git commit -m "Revertir el lote 31: volver al arbol de c48d3d9" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout c48d3d9 -- index.html version.json && git commit -m "Volver index.html y version.json a c48d3d9" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA NOTA ⓘ TAPADA POR SU PROPIO PANEL.** Volver a `c48d3d9`
deja otra vez el panel «Orientación según hallazgos» y la tarjeta de notas empatados en
`z-index: 320`, con el panel ganando porque se crea después en el DOM: medido, a 1440 px la nota
cae con el 61,1 % de su área encima del panel y recibe el toque en **3 de 9** puntos —sólo la
franja de 148 px que asoma a la izquierda—, y **a 756 y a 390 px el solape es del 97,9 % y del
95,7 % con 0 DE 9 PUNTOS**, o sea tapada por completo y sin forma de leer de dónde sale la
información de cada fila. Y se lleva el botón para agrandar el panel, con lo que las tablas de
causas vuelven a leerse en la mitad derecha de la pantalla, y la escalera de Escape, con lo que un
solo Escape vuelve a cerrar la nota **y** el panel de un golpe.
**Las dos TAREAS con código son independientes**: si hay que revertir una sola, es un `git revert`
de su commit — TAREA 2 **`81dcf5f`** (la nota por encima, un número de CSS) y TAREA 3
**`0e9a8a3`** (el botón y la escalera). La TAREA 1 fue de **solo lectura** y no tocó una línea.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 30 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 30: `1cbf40d`**, el cierre del **lote 29**
—sello `v20261209-0045`, md5 `13d20f54`, **204.339** líneas—. **Es lo último que hay en `main`, y
a la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`1cbf40d`** y `git rev-list --count origin/main..main` da los commits de este lote, todos **sin
pushear** — o sea que **el lote 29 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit 1cbf40d..main && git commit -m "Revertir el lote 30: volver al arbol de 1cbf40d" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout 1cbf40d -- index.html version.json && git commit -m "Volver index.html y version.json a 1cbf40d" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE LA TRICÚSPIDE MUCHO MÁS POBRE QUE LA MITRAL.** Volver a
`1cbf40d` deja otra vez el cajón Doppler de la tricúspide **sin sus siete filas** —onda E, onda A,
e′ anular lateral, VTI IT, vena contracta, radio PISA y velocidad de aliasing—, aunque los siete
campos del informe existan; la mitral **sin la fila del Ø anillo mitral**, que es la entrada del
cálculo por continuidad de la insuficiencia (medido: sin ella no hay forma de cargar el anillo
desde el visor y `vm_lat` se queda vacío); y **dos de las cuatro válvulas sin tabla CALCULADOS** —
se pierden el E/A y el E/e′ tricuspídeos, y la PAPm y la PAPd por la insuficiencia pulmonar, que
son los cuatro valores que este lote agregó y que no existían en ninguna parte del visor.
**Las tres TAREAS con código son independientes**: si hay que revertir una sola, es un
`git revert` de su commit — TAREA 2 `fd31245`, TAREA 3 `d766c25` y TAREA 4 `09eca08`. La TAREA 5
(`650a493`) **no toca `index.html`**: es sólo `scripts/test_clinico.mjs`, y revertirla devuelve el
TC-551 intermitente.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 29 declaró, textual, queda abajo.**

⚠️ **PUNTO DE RETORNO VIGENTE AL CERRAR EL LOTE 29: `b25bc9b`**, el cierre del **lote 28**
—sello `v20261208-2020`, md5 `be25877c`, **203.907** líneas—. **Es lo último que hay en `main`, y a
la vez `origin/main`**: verificado al abrir y al cerrar, `git rev-parse origin/main` da
**`b25bc9b`** y `git rev-list --count origin/main..main` da los commits de este lote, todos **sin
pushear** — o sea que **el lote 28 ya está publicado**.
⚠️ **Y LA REFERENCIA ES EL REF LOCAL `origin/main`, QUE SÓLO SE MUEVE AL HACER `fetch` O `push`**:
si Maicol pusheó algo desde otra máquina, hay que volver a medirlo con un `git fetch` antes de
revertir nada. Para volver atrás SIN reescribir historia:

```bash
git revert --no-commit b25bc9b..main && git commit -m "Revertir el lote 29: volver al arbol de b25bc9b" && git push origin main
```

Y si lo que hay que volver atrás es **sólo lo que la página sirve** y no la documentación:

```bash
git checkout b25bc9b -- index.html version.json && git commit -m "Volver index.html y version.json a b25bc9b" && git push origin main
```

⚠️ **PERO OJO: ESTE REVERT DEVUELVE EL THP MEDIDO COMO UN INTERVALO, que es el defecto que este
lote vino a cerrar.** Volver a `b25bc9b` deja otra vez las tres filas de THP cableadas a la
herramienta **Tiempo**, que mide **sólo la distancia horizontal** entre dos clics: marcar del pico
al final de la bajada vuelve a dar el **TDE** con el nombre del THP, y con Vmax 4 m/s eso es
**3,4142 veces** el número correcto — un THP de 150 ms medido así publica **«Leve»** donde
corresponde **«Severa»**. Y se lleva además la fila del **TDE tricuspídeo**, que antes de este lote
no existía en el visor, y la conversión entre las dos filas.
**Las TRES tareas con código son independientes**: si hay que revertir una sola, es un
`git revert` de su commit — TAREA 2 `3428512`, TAREA 3 `b9ea522` y TAREA 4 `48849d0`. Pero
**revertir sólo la TAREA 2 dejaría las filas armando una herramienta que no existe**, así que la 2
y la 3 se revierten juntas o ninguna.

⚠️ **Al revertir, el sello del pie vuelve al viejo y `CLAUDE.md` queda publicando el nuevo**, así
que **TC-753 sale rojo con razón** hasta que el renglón de tamaño y la sección del lote se pongan
al día. No es un defecto de la app: es el caso haciendo lo suyo.

**El punto de retorno que el lote 28 declaró, textual, queda abajo.**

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
> ⚠️ **EL LOTE 30 HIZO LA MUDANZA, Y NO POR PROLIJIDAD: LA PIDIÓ UN CASO EN ROJO.** Al
> escribir su sección «Estado vigente» quedaron **cuatro**, y **TC-753 (D3)** exige
> EXACTAMENTE tres — que es el invariante que el lote 29 le puso justamente para que la
> mudanza no dependa de que alguien se acuerde. Salió el **lote 27**, textual y en su orden,
> a `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` (18.609 bytes, verificado byte por byte: el
> bloque que entró al archivo es el mismo que estaba acá). Quedan el **30, el 29 y el 28**.
> Es la **cuarta** mudanza y la **primera que no llegó tarde**: el caso la pidió en el
> mismo lote, no diez tandas después.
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

**El lote 53 (2026-12-26) — la tabla de Simpson en TRES bloques y la miniatura como la flecha.**
Dos cosas que el médico vio probando el lote 52 en Safari con el mouse: la tabla de Simpson no entra
en el panel derecho del visor y se corta a la derecha —el círculo incluido—, y tocar otra miniatura
de la tira apaga «Medir» mientras la flecha ya no lo apaga. Sello **`v20261226-0607`**, md5
**`919ed1d4`**, **211.081** líneas. Línea base **`0161a2f`**, el cierre del lote 52, que es a la vez
`origin/main`. **Sin push: lo corre Maicol.**

**EL CENSO, QUE ES LO PRIMERO QUE LA ORDEN PEDÍA.** La tabla la dibujan cuatro dueños en cadena:
`_simpFilasVivas()` —los pares completos más el Biplano, que es lo que `_simpResumen()` persiste en
`simpson_manual`—, `_simpFilasTabla()` —las vivas o, sin sesión, lo guardado—,
`_simpFilasParciales()` —la diástole sola— y `_simpTablaHTML(soloPfx)`, con `_simpTablaCanvas()`
para la imagen. El verde lo decide `_simpCircEstado` → `_simpCircHTML` → el oyente delegado
`[data-simp-circ]` → `medSimpCircTocar` → el escritor único **`_simpEscribirFEVI`**. Los campos son
`vdfvi` ← VFD, `vsfvi` ← VFS y `fevi` ← FEVI, más `fevi_met`; el **volumen de eyección no tiene
campo propio** y el informe lo deriva.
**Y el informe NO se rompe ni inventa nada con un dato solo**, medido con `generarInforme()`: sólo
VFD → **nada**; sólo VFS → **nada**; VFD y VFS sin FEVI → **nada** —los espejos de sólo lectura
`vauto-vol-lat` y `vauto-vsfvi` publican el volumen latido y el aviso «requiere FEVI», y no viajan
con el estudio ni tocan el papel—; sólo FEVI → la línea de función sistólica de siempre. Eso es lo
que la orden ponía como condición para habilitar el verde del VFS suelto.
⚠️ **TRES HALLAZGOS DEL CENSO MATIZAN EL PEDIDO, Y SE REPORTAN EN VEZ DE DISIMULARSE.**
**(1) «La lógica actual de qué valor va a la app» NO es automática**: la orden dice «biplano si
están las dos ventanas; el de la ventana única si hay una», y medido, **hoy elige el médico tocando
el círculo de la fila** —A4C, A2C o Biplano—. Por eso la tabla quedó en **bloques de filas** y no en
tres filas colapsadas: colapsarlas obligaría a elegir por él, que es lo contrario de «conservá
exactamente la lógica actual». **(2) El `VEyec mL/m²` salió de la pantalla**, porque la orden fija
dos columnas para el bloque de la FEVI y la segunda es el por ciento. ⚠️ **Y ESO RETIRA DE LA
PANTALLA UN VALOR QUE SE PUBLICABA**, que es lo que **TC-885** —de MEDIR-2— fijaba con todas las
letras; lo destapó la **pasada completa de la batería**, no la lectura, y el renglón de
`docs/PENDIENTES.md` decía primero que la tabla vieja «tampoco lo publicaba», que era **falso**.
**Ningún campo de la app lo consume** —el informe deriva el volumen latido por su cuenta—, así que
no se perdió un dato del papel. Declarado en `docs/PENDIENTES.md` → **L53-a**, a decidir por el
médico. **(3) El estado
«sístole confirmada sin diástole» ES alcanzable** —tocando el paso «2 Sístole» de la barra— **y
hasta hoy no producía NADA**: `_simpMonoDeS` exige las dos fases y `_simpVfdParcial` exige
`P.d && !P.s`. Por eso hizo falta **`_simpVfsParcial`**.

**EL DEFECTO, MEDIDO ANTES DE TOCAR NADA.** A 1440 y a 1200 px, con peso y talla cargados y una
ventana medida: tabla de **397 px** dentro de un panel de **378** —desborde **+19 px**—, borde
derecho del círculo en 1427 contra 1409 del panel —**23 px fuera**— y las nueve cabeceras envueltas
en dos renglones, 36 px de alto. A ≤1024 px el panel pasa a ancho completo y entraba también antes:
el defecto es del visor en pantalla grande, que es donde el médico lo vio. **Después: 356 px en un
panel de 378 —sobra 22— y el círculo 45 px adentro.**

**(1) LA TABLA EN TRES BLOQUES.** `_SIMP_BLOQUES` es el dueño del reparto —`vfd` «Diástole / VFD mL
/ VFD mL/m²», `vfs` «Sístole / VFS mL / VFS mL/m²», `fevi` «FEVI / VEyec mL / FEVI %»— y se declara
**junto a `_SIMP_CIRC_CAMPOS`**, antes de todo uso, para no caer en zona muerta.
`_simpBloquesFilas(soloPfx)` es el **armador único**: toma las filas de `_simpFilasTabla`, le agrega
a cada bloque **sus** parciales —la diástole sólo al `vfd`, la sístole sólo al `vfs`— y lo consumen
`_simpTablaHTML` y `_simpTablaCanvas`, así que la pantalla y la imagen no pueden divergir.
- **Cada fila sigue diciendo qué ventana aporta** —`A4C`, `A2C`, `Biplano`, `A4C · parcial`—, que es
  lo que la orden pedía, y sin ensanchar la tabla: el rótulo es la primera columna.
- La **segunda columna de un bloque de volumen se APAGA** —rótulo y celda vacíos— cuando no hay
  superficie corporal; la del bloque de la FEVI es el por ciento y no depende de ella.
- Un bloque sin filas dice **«Falta confirmar la diástole.» / «Falta confirmar la sístole.» / «Falta
  una de las dos fases.»** en vez de quedar mudo, y la **fila vacía con guiones** del lote 52 se
  conserva por bloque, **sólo en la tabla integrada del medio** (`L52-e`).
- La **imagen de «Guardar en biblioteca»** se rehízo a tres bloques en 640 px —de 640×208 a
  640×318—, con las columnas indexadas y la línea de la superficie corporal usada, **sin círculos**
  y filtrando los parciales. «Empezar de nuevo» y «Limpiar» no cambiaron.

**(1b) UN CÍRCULO POR DATO, Y LA REGLA VIEJA RETIRADA DE SU DUEÑO ÚNICO.** `_simpCircEstado(m,
grupo)` se acotó por dato con un `filter` sobre `_SIMP_CIRC_CAMPOS`, el botón lleva el atributo nuevo
**`data-simp-grp`** y el oyente delegado lo pasa como tercer argumento a `medSimpCircTocar`; el
globo, la nota y la pregunta de pisado **nombran sólo el dato** del círculo que se tocó. Hoy: el
círculo de la **diástole** se pone verde con la diástole confirmada y escribe `vdfvi`; el de la
**sístole**, con la sístole, y escribe `vsfvi`; el de la **FEVI**, **sólo con las dos**, y escribe
`fevi` + `fevi_met`. **Un verde saca sólo su dato.**
⚠️ **EL ESCRITOR TIENE UNA SOLA REGLA, Y ESO LO PIDIÓ EL BARRIDO.** La primera versión decidía qué
escribir en **dos** lugares —los círculos le pasaban sólo su propio valor **y** el escritor miraba
`opts.campos`—, y con eso la mutación que le saca la guarda de `campos` **sobrevivía**: era código
defensivo sin camino vivo. Hoy los tres círculos le pasan **la terna entera** y `opts.campos` es lo
**único** que decide. Dos reglas que pueden quedar en desacuerdo son peores que una.

**(2) LA MINIATURA, IGUAL QUE LA FLECHA, CON EL MISMO DUEÑO ÚNICO.** No hay lógica duplicada: la
marca de paso del lote 52 viaja en el objeto de navegación (`{ paso: true }`) y la lee la puerta
única `_cineAbrir` —con paso **suelta la herramienta**, sin paso **apaga**—. Lo que cambió son los
**emisores** de la tira: `medFijaClic`, las cuatro llamadas de `cineStripRender` y
`medFijaAbrirGuardada(id, paso)`, que ahora **reenvía** el paso. **Con «Medir» apagado, tocar una
miniatura abre como siempre y no prende nada**: medido como control negativo, idéntico a la base.
⚠️ **ESTO CIERRA `L52-c`**, que el lote 52 dejó a decisión del médico y cuyo último párrafo
proponía exactamente esto.

**LO QUE NO SE TOCÓ.** El **formato de lo que se guarda con el estudio** —`_simpResumen()` sigue
saliendo de `_simpFilasVivas()`, o sea de pares completos: un parcial **no se guarda** ni va al
PDF—, los **contornos que quedan dibujados** —es la tanda 2 y va aparte—, el único «Guardar en
biblioteca» del lote 52, y los textos «en la app: VFD … · FEVI …» y «Indexado por la superficie
corporal del estudio: … m²».

⚠️ **UN DEFECTO PREEXISTENTE QUE EL A/B CONFIRMÓ Y QUE NO ES REGRESIÓN (`L53-b`).** Tras
`medSimpsonRehacer('s')`, `_simpFilasTabla()` cae a la tabla **guardada** y la misma ventana aparece
**dos veces** en el bloque —la guardada y la parcial, con el mismo número—, mientras los bloques de
sístole y FEVI muestran los valores guardados de una sístole que el médico acaba de deshacer.
**Medido idéntico en `0161a2f`.** Queda declarado, a decisión del médico.

**LA COBERTURA: TC-1261 a TC-1265, y los cinco caen contra la línea base POR CONDICIÓN MEDIDA** —por
**8, 2, 2, 7 y 5**—, **ninguno por su guarda**: los cinco van **sin** `typeof` por los dueños nuevos
y las llamadas van envueltas en un `typeof` neutro para que caigan **midiendo**. **Imágenes y datos
ficticios**, lienzos generados en el propio caso. Las fichas, en
`docs/mapa/tests-fichas-1261.md`; el mapa, en `docs/mapa/l53-simpson-tres-bloques.md`.
**Adaptados DIEZ casos que afirmaban la conducta vieja**, los diez verdes en el árbol vivo y
**rojos contra `0161a2f`**: siete que salieron de la lectura —**TC-237** (6 condiciones), **TC-239**
(1), **TC-241** (2), **TC-1102** (1), **TC-1119** (9), **TC-1259** (5) y **TC-1260** (1)— y **TRES
que destapó la pasada completa de la batería**: **TC-885**, **TC-897** y **TC-1137**, los tres por
una condición y los tres **fallando también aislados**, o sea rojos de este lote y no colateral de
lote. Los cambios de fondo son parsear la tabla **por bloques** en vez de por un `<thead>` de nueve
columnas, y tocar los círculos **uno por uno por su `data-simp-grp`** donde antes bastaba uno.
⚠️ **Y LOS TRES DE LA SEGUNDA TANDA SON DEL MISMO MOLDE: LEEN LA TABLA COMO SI TUVIERA UN `<thead>`
DE NUEVE COLUMNAS.** TC-897 contaba las tres ventanas una sola vez —ahora salen **una por bloque**—
y leía los encabezados sólo dentro de un `thead` que ya no existe; TC-1137 exigía **dos** filas con
`/A4C|A2C/` y ahora hay dos **por bloque**, así que se parte la lista por las filas de título y se
exigen dos **en cada uno**, que es más estricto que contar seis sueltas. Y **TC-885 es el que más
enseña**: fijaba la columna `VEyec mL/m²`, o sea el valor que este lote retira.

**EL BARRIDO: 30 mutaciones dirigidas, 30 MUERTAS**, con las anclas verificadas únicas **antes** de
correr una sola, en un worktree y **nunca** sobre el árbol vivo, cuyo md5 quedó idéntico antes y
después —`919ed1d4` a los dos lados—. **Cinco de las 30 no revierten nada: aplican el arreglo DE
MÁS** —entre ellas el parcial de la diástole entrando en los tres bloques y la miniatura
**prendiendo** la medición con «Medir» apagado—.
⚠️ **OCHO SOBREVIVIERON EN LA PRIMERA PASADA Y NINGUNA ERA UN AGUJERO DEL PRODUCTO: SEIS ERAN
HUECOS DE MIS CASOS Y DOS ERAN MUTACIONES INERTES.** (a) Con **una sola fila** en el bloque, un
parcial sin su clave de ventana se encuentra igual —la búsqueda empareja la cadena vacía con la
cadena vacía—, así que las tres mutaciones de la clave sobrevivían: se cerraron con un bloque de
**dos ventanas parciales** en TC-1262 y otro en TC-1263. (b) La mutación que escribe el método sin
escribir la FEVI sobrevivía porque el método arrancaba **en el valor de fábrica**: hoy el caso lo
pone en otro antes de tocar. (c) Dos mutaciones estaban apuntadas al **caso equivocado** —su daño se
ve con el par **completo** y un campo ya cargado, no con la diástole sola— y se retargetearon a
TC-1264. (d) Y **dos eran inertes**: sacarle la guarda `P.d` a `_simpVfsParcial` no cambia nada *en
la escena del parcial* —ahí `P.d` ya es falso— y el ternario `P.d ? P.d.diamCm : P.s.diamCm` nunca
toma la otra rama con la guarda puesta. La primera se retargeteó a **TC-1261** —con el par completo
el daño es una fila y un **cuarto círculo** de más— y la segunda se reemplazó por una que muta el
**nombre** del dato que el parcial publica. **Una mutación que no muta se lee igual que «no hay
cobertura».**

⚠️ **CINCO TRAMPAS DE INSTRUMENTACIÓN SE PAGARON, Y TRES SON DE LA CASA.** (1) **La calibración de
la sonda mal formada**: usé `_medCalib = { mmPx: 0.5 }` y el dueño real es `v.esc.mmPorPx`, así que
los diámetros salían 0 y `_simpMonoDeS` devolvía `null` —un par «completo» **sin fila**, que se lee
igual que «el dueño no publica»—. (2) **Acentos graves en MIS comentarios dentro del cuerpo de un
caso, cuatro veces**: el cuerpo es un template literal y **`check_backticks.py` no los cazó**; sólo
`node --check`. (3) **Nodos desprendidos**: `_medCircRefrescar()` repinta el panel después de cada
escritura, así que un botón capturado en un snapshot **ya no está en el documento** y su `click()`
no llega a nadie —síntoma: el campo vacío y la condición roja—. (4) **Un denominador falso por el
ancho**: el panel mide 692 px en la batería y 378 a 1440, así que «entra» contra el ancho que el
caso encuentra no prueba lo que el médico vio; se clona la tabla en una caja de **500 px**, que es
el ancho útil que la orden declara. (5) **Contar dígitos en la celda del rótulo**: «A4C» trae un
`4`, así que «la tabla publica un número» pasaba sobre una tabla de **puros guiones**.
⚠️ **Y DOS COSAS MÁS QUE SÓLO SE VEN MIDIENDO**: **un verde no pregunta, SACA** —en la escena de
TC-1119 la FEVI del informe coincide, así que su círculo nace verde y tocarlo borra; hoy se tocan
sólo los rojos—, y **`medSimpsonSegundaVista()` exige el par de la ranura 0 COMPLETO**, así que con
sólo la diástole devolvía sin hacer nada y el segundo trazo **pisaba la misma ranura**; para
declarar una segunda ventana parcial se usa `medSimpsonElegirVista('a2c')`.

**LA SUITE: 1245/1273**, medida sobre el árbol **ya sellado**, con el md5 de `index.html`
**idéntico** antes y después —`919ed1d4`— y verificado **lote por lote** por el corredor, que
publicó «lotes con el md5 cambiado: ninguno», «lotes cortados: ninguno» y **64 de 64 corridos**.
**Los cinco casos nuevos, los diez adaptados, `TC-753` y `TC-1013` salieron verdes en la pasada
completa**, no sólo aislados.
⚠️ **LOS 28 ROJOS SON LA LÍNEA BASE EXACTA: CERO ROJOS NUEVOS**, comparado caso por caso y no
supuesto. · **DIECIOCHO del pendrive** —`TC-180` a `TC-197`—: `/Volumes` lista **sólo**
`Macintosh HD`, o sea que `DISK_IMG` **no estaba montado** y los dieciocho miden sobre un
denominador vacío: **no son cobertura** en esta pasada. · **`TC-1199`**, que también cae por su
denominador. · **`TC-376`, `TC-406`, `TC-574`** —three.js por CDN con SRI que no bajó: es red y no
código—. · Y **`TC-706`, `TC-899`, `TC-900`, `TC-957`, `TC-958` y `TC-1004`**, los seis
preexistentes. Las cuentas cierran: **1245 + 28 = 1273**.
⚠️ **PERO LA PRIMERA PASADA DIO 1242/1273 CON 31 ROJOS, Y LOS TRES DE MÁS ERAN DE ESTE LOTE.**
`TC-885`, `TC-897` y `TC-1137` fallaban **también aislados** y estaban **verdes contra `0161a2f`**,
medido uno por uno: los tres leían la tabla como si tuviera un `<thead>` de nueve columnas, y
ninguno nombra a los dueños que este lote tocó, así que **sólo los destapa correr la batería
entera**. Se adaptaron, se verificó por los dos lados —verdes en el vivo y rojos contra la base— y
la pasada se rehízo **entera**, porque `scripts/test_clinico.mjs` había cambiado; `index.html` no se
tocó, así que el sello siguió valiendo.

⚠️ **LO QUE NO SE PUDO PROBAR, DECLARADO Y NO DISIMULADO: SAFARI Y EL MOUSE.** La orden pedía
trabajar **en segundo plano, sin usar la pantalla**, y las pruebas con mouse y Safari las hace
Maicol. Lo medido es **Chrome sin ventana** a 1440, 1200 y 1024 px más la caja de 500. Los seis
pasos que hay que mirar en Safari están en el reporte y en el § 8 del mapa.

⚠️ **Y ESTE LOTE HIZO LA MUDANZA DE «Estado vigente»**: salió el **lote 50 con su agregado L50-d**,
textual y en su orden, a `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` —verificado byte por byte contra
el `CLAUDE.md` de `HEAD`: **219** líneas, **18.929** bytes, md5 `14f5a569`—. Quedan el **53, el 52 y
el 51**, que es lo que **TC-753 (D3)** exige. **Ninguna regla se movió**: lo que salió es la sección
de tanda.
⚠️ **POR CENTÉSIMA UNDÉCIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de
las dos formas que esta casa manda: `git show 0161a2f:index.html` da **210.764** líneas,
**15.143.133** bytes y el md5 **`a1a8e2c7`**, los tres idénticos a lo que el renglón decía, y el
sello del pie (`v20261226-0214`) coincidía con el que `CLAUDE.md` publicaba.

**El lote 52 (2026-12-26) — el visor: «Medir» persistente, los círculos de las áreas, la tabla de
Simpson desde el inicio y un solo «Guardar en biblioteca».** Cuatro cosas que el médico vio mirando
el visor real en Safari, recibiendo varias imágenes del ecógrafo y midiéndolas una tras otra. Sello
**`v20261226-0214`**, md5 **`a1a8e2c7`**, **210.764** líneas. Línea base **`d0ba879`**, el cierre
del lote 51, que es a la vez `origin/main`. **Sin push: lo corre Maicol.**

**EL CENSO, QUE ES LO PRIMERO QUE LA ORDEN PEDÍA.** El modo de medir existe en **UN** solo visor: el
de cineloop e imagen fija. El de «Imágenes guardadas» **no mide** — su «📏 Medir» abre el otro
(lote 41). Se cambia de imagen por **cuatro** caminos y los cuatro desembocan en la misma puerta:
los **triángulos** del visor que mide (en modo «estudio» por el abridor de fijas, en modo «galeria»
por el saltador de la galería), los **triángulos y las teclas ← →** del visor de imágenes, y
**tocar otra miniatura de la tira**.
⚠️ **Y LAS TECLAS ← → NO CAMBIAN DE IMAGEN EN EL VISOR QUE MIDE**: ahí son **cuadro anterior y
siguiente**, con otro dueño. Lo que el médico llama «la flecha» en esa pantalla son los triángulos.
Los dueños únicos: **una sola puerta** decide si la medición se apaga al abrir o al pasar; **un solo
dueño** suelta la herramienta; **uno** deriva el modo mínimo y el rótulo del botón; **uno** decide
qué escucha el canvas; **uno** el estado y el color del círculo de una fila y **otro** el de la
terna del Simpson. **El cambio fue en el dueño y no en cada copia**, que es lo que la orden manda.

**(1) «MEDIR» QUEDA PRENDIDO AL PASAR DE IMAGEN.** Lo que había, medido: la puerta de apertura
apagaba la medición **siempre**, por la decisión de Maicol del **2026-10-01** —«el visor abre en
modo mínimo, SIEMPRE»—, cuya propia nota declara que «siempre» incluye el reabrir. Como el paso de
los triángulos **reabre por esa misma puerta**, pasar de imagen apagaba el botón. Hoy la puerta
distingue **abrir** de **dar un paso**: en un paso **suelta la herramienta** y en una apertura
**apaga**, como siempre.
- La marca viaja **en el objeto de navegación**, que la puerta reescribe en **cada** apertura, así
  que **no puede sobrevivir** a una apertura que no la puso — que es el modo de falla que otras dos
  marcas de este archivo ya pagaron.
- La ponen **tres** sitios y los otros doce llamadores la dejan en falso. **No enciende nada**: la
  medición sólo se **conserva**.
- En el paso no queda **ninguna** herramienta elegida, ningún trazo a medias, ningún punto pendiente
  y ningún círculo arrastrado — el médico elige según la imagen nueva. El **grupo** sí se conserva,
  a propósito: es lo que mantiene el cajón de medidas a la vista.
- **Lo ya confirmado sigue contando** y cada trazo se dibuja sólo sobre su imagen y su cuadro.
⚠️ **SIN HERRAMIENTA EL CLIC TODAVÍA CALIBRA, y esa línea es la que cumple «el aviso de calibrar
sigue como hoy»**: sin ella, la imagen nueva entra sola en calibración, el panel pide los dos puntos
y **el clic no los toma**. Lo mata la mutación 08.
⚠️ **Y «NINGUNA HERRAMIENTA» ES LA CADENA VACÍA, UN VALOR MÁS Y NO UN SEGUNDO ESTADO**: las ~60
lecturas son comparaciones que con la cadena vacía dan falso, los dos índices por herramienta
devuelven «no hay» y el pintor de la barra no deja ningún botón prendido. Un booleano al lado habría
sido un dato que puede quedar **en desacuerdo** con el otro.
⚠️ **LO QUE NO CAMBIA, DECLARADO Y NO DISIMULADO (`L52-c`)**: abrir **otro archivo desde la tira**
con la medición prendida **la sigue apagando**. La orden nombra las flechas; la decisión del
2026-10-01 sigue valiendo donde su razón —la pantalla chica— se sostiene. Lo fija TC-1257 (B3)(B4) y
lo mata la mutación 07, aplicada **de más**.

**(2) LAS CUATRO ÁREAS CON CÍRCULO DESDE EL PRINCIPIO.** Área de AI, Área de AD y las dos fases del
VD pasaban la guarda «sin valor medido no se dibuja el círculo», cuyo motivo escrito era que, con el
campo del informe cargado y la fila vacía, el círculo sale **verde** y tocar ese verde **borraba** el
campo.
⚠️ **ESE MOTIVO YA NO EXISTE, Y ES LO QUE HACE QUE EL CAMBIO SEA SEGURO**: el **lote 44 (L44-c)**
sacó la escritura de esa rama. Medido en Chrome: con la fila vacía, el campo en 21,5 y el círculo
verde, el toque contesta que ya está y **el campo queda intacto**.
**La regla es la MISMA que la de las demás filas, que es lo que la orden pedía que se dijera**: fila
vacía con el informe vacío → **rojo**, y el toque dice que el informe no lo tiene; fila vacía con el
informe cargado → **verde**, y el toque dice que ya está y manda a editar el campo. Lo único propio
de un área es que el renglón «en la app: X» **no es un botón**, porque un área no se puede cebar sin
inventarle el contorno.
⚠️ **EL MECANISMO DE LA GUARDA NO SE RETIRA**: hoy **ninguna fila del archivo lo pasa**, y queda para
la próxima que no se pueda cebar y cuyo verde sí pueda hacer daño. Y el **FAC del VD sigue sin
círculo**, que es la orden de siempre.
⚠️ **Y SE ARREGLÓ UN GLOBO QUE PROMETÍA UN BORRADO QUE YA NO PASA (`L52-g`)**: decía «Tocá para
BORRARLO del informe», **falso desde el lote 44**; hoy dice lo mismo que el toque contesta. **El
globo del Simpson NO se tocó**: ahí esa rama **sí** borra los tres campos, así que su texto es
cierto.

**(3) LA TABLA DE SIMPSON DESDE QUE SE TOCA «SIMPSON».** Antes el panel se abría con su texto de
salvedades y sus botones y **sin tabla**. Hoy, con nada trazado, se dibuja el encabezado y **una**
fila de guiones —**una** y no tres, con el rótulo de la ventana de destino, o sea **el mismo con el
que su fila definitiva va a aparecer**—, y el pie gana una frase que explica los dos pasos. Se llena
sola: al confirmar la diástole aparece el VFD; al confirmar la sístole, el VFS, el volumen de
eyección y la FEVI. **Se mantiene** que el resultado no aparece hasta «Listo» y que al confirmar el
dibujo desaparece.
⚠️ **SÓLO EN LA TABLA INTEGRADA DEL MEDIO (`L52-e`)**: la columna de cada vista publica las filas de
**su** ventana (lote 25), así que una vacía por columna prometería **dos** resultados donde hay uno.
El círculo de la tabla vacía es el **mismo caso** que el de una fila sola sin valor: **rojo**, y
tocarlo no escribe nada.
⚠️ **Y `L52-a` SE RESOLVIÓ LEYENDO EL CÓDIGO: EL CÍRCULO YA ERA LA COMPUERTA.** El único escritor de
la FEVI del Simpson tiene **tres** llamadores y los tres son el círculo o caminos programáticos sin
botón; **confirmar un par no escribe nada en el informe**. Lo miden TC-1259 (B3) y (C2). **La
compuerta no se movió**: un parcial sigue sin círculo y sin integrarse.

**(4) UN SOLO «GUARDAR EN BIBLIOTECA».** Las dos mitades, medidas antes de tocar nada: «📄 Incluir en
PDF» mandaba la tabla **como imagen a las del estudio** y **funcionaba con el estudio sin guardar**
(slots 2 → 3, sin ningún cartel); «💾 Guardar en biblioteca» la guardaba como **archivo del estudio**
y exigía el estudio guardado, contestando «Todavía no se puede guardar en el estudio». El primero
pasa a llamarse **«💾 Guardar en biblioteca»** y **conserva su id, su marca y su función** —el id no
se renombra: tres condiciones de la batería lo piden por id exacto, y lo que identifica un botón es
lo que hace—; el segundo **se retira**. **No se agregó ningún aviso ni cartel nuevo**, que es lo que
el médico pidió: el único cartel de ese camino se va con el botón que lo producía.
⚠️ **EL BLOQUE DE SALIDA DEL GUARDADO VIEJO SE RETIRA (`L52-d`)**: el renglón «📋 Guardada en los
archivos del estudio» con «🗑️ Eliminar» y «📄 Incluir en PDF» **sólo aparecía después de ese
guardado**, o sea colgado del botón que se va — interfaz inalcanzable desde la pantalla. Sus tres
funciones y su ruteo **quedan** como caminos programáticos, y **TC-239 llama a una directo**.
⚠️ **«LIMPIAR» NO CAMBIÓ, Y ES COHERENTE (`L52-f`)**: borra la tabla guardada con el estudio y los
trazados de la sesión, o sea **los datos**, mientras el botón que queda **exporta una imagen**. Son
dos objetos distintos y cada tooltip dice lo suyo.
⚠️ **Y NO SE EXTENDIÓ AL STRAIN/LARS NI A LAS MEDIDAS MÚLTIPLES (`L52-b`)**, porque la orden lo pedía
sólo si comparten dueño: **no lo comparten**, y en las medidas múltiples **no hay** un segundo botón
de PDF, así que «un solo botón» no describe nada ahí.

**LA COBERTURA: TC-1257 a TC-1260, y los cuatro caen contra la línea base POR CONDICIÓN MEDIDA**
—por **9, 6, 6 y 3**—, **ninguno por su guarda**: los dueños nuevos se consultan por `typeof` y lo
que miden es la conducta. **Imágenes y datos ficticios**, armados en el canvas. Las fichas, en
`docs/mapa/tests-fichas-1257.md`; el mapa, en `docs/mapa/l52-visor-medir-simpson.md`.
**Adaptados CINCO casos que afirmaban la conducta vieja**, los cinco verdes en el árbol vivo y
**rojos contra `d0ba879`**: **TC-239** («el botón de biblioteca está» → ya no está, y el que queda se
llama «Guardar en biblioteca»), **TC-245**, **TC-1099 (D3)** («los cuatro botones» → los tres que
quedan, y el retirado no volvió), **TC-1137 (A3)** y **TC-1153 (A2)(D2)**.
⚠️ **TRES DE LOS CINCO LOS DESTAPÓ LA PASADA COMPLETA, NO LA LECTURA**, y **dos fallaban también
aislados** —o sea que eran rojos de este lote y no colateral de lote—: TC-1137 y TC-1153. El tercero,
**TC-1189**, **pasa aislado**: es colateral de lote y no una regresión.
⚠️ **Y TC-1137 SE ADAPTÓ MAL LA PRIMERA VEZ**: bajarle el número a «3 o más» lo dejaba **VERDE
contra la base**, porque cuatro botones también cumplen esa comparación — y **un adaptado que no se
pone rojo contra la base no mide el cambio**, que se lee igual que «no hay cobertura». Hoy exige
**tres exactos** y que el retirado no esté entre ellos: medido, base **4** con el retirado adentro y
vivo **3**.
⚠️ **Y TC-1153 ES EL QUE MÁS ENSEÑA**: su condición exigía que la fila de área **no** llevara círculo
vacía, y su motivo, escrito en el propio caso, era «un verde al lado de un guion borraría el campo»
— **el mismo motivo que la guarda `f[11]` tenía, y que el lote 44 cerró**. Un caso que guarda su
razón por escrito es el que avisa cuándo esa razón caducó.

**LA SUITE: 1240/1268**, medida sobre el árbol **ya sellado**, con el md5 de `index.html` **idéntico**
antes y después —`a1a8e2c7`— y verificado **lote por lote** por el corredor, que publicó «lotes con
el md5 cambiado: ninguno» y **64 de 64 corridos**. **Los cuatro casos nuevos, los cinco adaptados y
`TC-753` salieron verdes en la pasada completa**, no sólo aislados: verificado uno por uno en el log.
⚠️ **LOS 28 ROJOS SON LA LÍNEA BASE EXACTA: CERO ROJOS NUEVOS**, comparado caso por caso y no
supuesto. · **DIECIOCHO del pendrive** —`TC-180` a `TC-197`—: `/Volumes` lista **sólo**
`Macintosh HD`, o sea que `DISK_IMG` **no estaba montado** y los dieciocho miden sobre un denominador
vacío: **no son cobertura** en esta pasada. · **`TC-1199`**, que también cae por su denominador. ·
**`TC-376`, `TC-406`, `TC-574`** —three.js por CDN con SRI que no bajó: es red y no código—. · Y
**`TC-706`, `TC-899`, `TC-900`, `TC-957`, `TC-958` y `TC-1004`**, los seis preexistentes. Las cuentas
cierran: **1240 + 28 = 1268**.
⚠️ **Y `TC-1013` SALIÓ VERDE**, que es la moneda de 1 en 10 que el lote 50 midió.
⚠️ **UN LOTE SE CORTÓ —el 25, por 300 s sin que el log creciera— PERO SUS 20 CASOS CORRIERON Y
PASARON**: el corredor publicó «cierre del lote 25 — 20/20 ✓» **antes** del corte, así que lo que no
terminó fue el proceso y no la medición.
⚠️ **LA PRIMERA PASADA DIO 1237/1268 CON 31 ROJOS**: los tres de más son TC-1137, TC-1153 y TC-1189,
y la pasada se rehízo **entera** después de adaptar los dos primeros.

**EL BARRIDO: 20 mutaciones dirigidas, 20 MUERTAS**, con las anclas verificadas únicas **antes** de
correr una sola, en un worktree y **nunca** sobre el árbol vivo, cuyo md5 quedó idéntico antes y
después —`a1a8e2c7` a los dos lados—. **Seis de las 20 no revierten nada: aplican el arreglo DE
MÁS** —entre ellas el verde que vuelve a borrar el campo (revierte L44-c) y el parcial que gana
círculo—.
⚠️ **TRES SOBREVIVIERON EN LA PRIMERA PASADA Y LAS TRES ENSEÑARON ALGO DISTINTO:**
1. **Una era INERTE para la escena**: el abridor de fijas tiene **dos** salidas y cada una arma su
   propio objeto de navegación —la del archivo con original DICOM y la del slot sin original, que
   delega en el otro abridor—, y con slots de puro `dataURL` el caso recorría **sólo la segunda**. Se
   cerró registrando la imagen del medio como fija DICOM, así que el paso 1 → 2 entra por una puerta
   y la vuelta 2 → 1 por la otra. **Una mutación que no muta se lee igual que «no hay cobertura».**
2. **El control negativo medía donde no podía fallar**: abría desde la tira con el visor **cerrado**
   y la medición ya apagada, así que «sigue apagada» se cumplía haga lo que haga la rama. El control
   de verdad es abrir otro archivo con la medición **ya prendida**.
3. **El FAC contaba sobre un denominador vacío**: su fila **no existe** hasta tener las dos áreas del
   VD, y un `every` sobre un arreglo vacío da **verdadero**. Hoy se siembran las dos y se exige
   primero que la fila exista.
⚠️ **Y UNA TRAMPA DE LA CASA SE VOLVIÓ A PAGAR DOS VECES**: un **acento grave** dentro de un
comentario mío en el cuerpo de un caso tiró `SyntaxError: missing ) after argument list` apuntando al
`caso(` de **otro** caso; sólo lo caza `node --check`. Y una **expresión regular con barras
invertidas** dentro de un template literal **mide otra cosa en silencio** —`\s` pasa a ser `s`—: se
reemplazó por un `indexOf`.

⚠️ **LO QUE NO SE PUDO PROBAR, DECLARADO Y NO DISIMULADO: SAFARI.** Code **no puede manejar Safari**,
que es donde el médico vio todo esto; lo medido es Chrome sin cabeza a 1440 px. **Los seis pasos que
el médico tiene que mirar en Safari** están listados en el § 6 del mapa, y el primero es el que
importa: con la medición prendida, tocar el triángulo ▶ y comprobar que el botón sigue diciendo
«✕ Salir de medición» y que ninguna herramienta quedó pintada.

⚠️ **Y ESTE LOTE HIZO LA MUDANZA DE «Estado vigente»**: salió el **lote 49**, textual y en su orden,
a `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` —verificado byte por byte contra el `CLAUDE.md` de
`HEAD`: **210** líneas, **17.549** bytes, md5 `54a813c0`—. Quedan el **52, el 51 y el 50**, que es lo
que **TC-753 (D3)** exige. **Ninguna regla se movió**: lo que salió es la sección de tanda.
⚠️ **POR CENTÉSIMA DÉCIMA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
dos formas que esta casa manda: `git show d0ba879:index.html` da **210.556** líneas, **15.125.778**
bytes y el md5 **`584b96c0`**, los tres idénticos a lo que el renglón decía, y el sello del pie
(`v20261225-2112`) coincidía con el que `CLAUDE.md` publicaba.

**El lote 51 (2026-12-25) — la aorta en el informe.** La orden del médico: con todo dentro de lo
normal, **una frase y ningún diámetro**; con algún segmento dilatado, **sólo el dilatado con su
valor**. Sello **`v20261225-2112`**, md5 **`584b96c0`**, **210.556** líneas. Línea base
**`0b390d4`**, el cierre del lote 50 con su L50-d. **Sin push: lo corre Maicol.**

**EL CENSO, QUE ES LO PRIMERO QUE LA ORDEN PEDÍA.** El texto de la aorta del papel lo escribía
**un solo lugar**: el bloque 12 de `generarInforme`, que emite a `#informe_texto` y a `#en_suma`.
**Todas** las demás superficies salen de esas dos áreas y no vuelven a derivar la frase: el **PDF**
(que imprime el texto del informe), el **texto copiable** (`_cwP`), las primeras **diapositivas del
PPT**, los **Documentos** y las búsquedas de texto del **Laboratorio**. Las otras superficies de
aorta son **tablas numéricas y no frases**, y ninguna se tocó: el **cuadro «Aorta torácica» del
PDF** con sus cinco segmentos y su asterisco, la **fila «Seno de Valsalva» del PPT**
(`_pptNum('ao_sin')`), el grupo «🫀 Aorta / AI» del copiado de datos numéricos y las **seis columnas
de aorta del Excel**. Verificado además que **ningún `_labMenciona` del Laboratorio busca una
palabra de la aorta**: sus patrones son de HTP, diastólica, disfunción sistólica, IM, EAo, AI, HVI y
pericardio. Y la **pestaña Referencias › Aorta** y su tabla de cirugía quedan como estaban, que es
lo que la orden manda.

**LO QUE SE LEYÓ DE LA BIBLIOTECA, ANTES DE ESCRIBIR UNA LÍNEA.** La regla de esta casa es mirar
primero `docs/fuentes/FUENTES.md` y no releer lo verificado; los cuatro datos nuevos se leyeron **en
el PDF original**, hoja por hoja.
· **ESC 2024 de aorta** (edición inglesa, folio = hoja + 3537), apartado **9.2.1.1**, hoja 66,
**folio 3603**: «aortic root dilatation can be suspected in male adults when aortic diameter is
**>40 mm** and in females at **>36 mm**, **or** with an indexed diameter/BSA (aortic size index
[ASI]) **>22 mm/m2**» — los tres números que la app ya aplica a la raíz.
· La misma guía, **Recommendation Table 3**, hoja 28, **folio 3565**, Clase **IIa · Nivel B**:
«Indexing aortic diameters to BSA, along with the use of nomograms, z-scores, or other indexing
methods, should be considered…, **especially for body sizes at the lower end of the normal
distribution**.»
· **ACC/AHA 2022 de aorta** (Isselbacher, folio = «e» + hoja + 333), hoja 11, **folio e344**: los
diámetros «are intended for those whose height, body surface area (BSA), or both is **within 1 to 2
standard deviations of the mean**», y en quien es «**significantly shorter or taller than average**,
these diameters need to be adjusted»; y «the **z-score is not typically used** to report the degree
of aortic dilation in adults».
· **Devereux 2012** (`Am J Cardiol` 2012;110:1189-94, se cita por hoja), hoja 13, **Tabla 1**: la
ecuación del esperado de los **senos de Valsalva**, y hoja 4 el criterio «difference … **>1.96
standard errors of the estimate**».

⚠️ **Y LAS FUENTES CONTRADICEN DOS COSAS DE LA ORDEN, ASÍ QUE MANDAN ELLAS.** (1) **«Superficie
corporal chica» NO tiene definición numérica en ninguna de las tres**: la ESC dice «lower end of the
normal distribution» y «extreme BSA and age values», la ACC/AHA «significantly shorter or taller», y
ninguna da un corte. **No se implementó una regla condicional por tamaño** (**L51-a**); lo que sigue
aplicándose, sin condición y desde antes de esta tanda, es el **iDA > 22 mm/m²** de la raíz, que el
apartado 9.2.1.1 escribe como **alternativa** y no como condición. (2) **El nomograma por edad y
sexo sólo cubre los senos de Valsalva**, así que no hay con qué juzgar los otros cuatro segmentos; y
cablearlo movería pacientes **en las dos direcciones** —medido: un varón de 70 años con 1,956 m² da
límite **42,0 mm** contra el corte de 40, y una mujer de 25 años con 1,645 m² da **33,8 mm** contra
el de 36—. Mover un corte en un informe firmado es decisión de Maicol: **se reporta y se espera**
(**L51-b**).
⚠️ **Y APARECIÓ UN CRITERIO QUE LA APP NO APLICA**: el apartado **5.4.2**, hoja 28, **folio 3565**,
dice «an **ascending thoracic aorta >22 mm/m2** or a **DTA >16 mm/m2** is considered aortic
dilatation». O sea que el 22 mm/m² no es sólo de la raíz y la descendente tiene el suyo. **Decisión
de Maicol** (**L51-c**).

**LOS CINCO SEGMENTOS, Y CUÁLES TIENEN CRITERIO RESPALDADO.** La app mide **seno de Valsalva**,
**unión sinotubular**, **aorta ascendente**, **cayado** y **aorta torácica descendente** (el anillo
lo mide en otro campo, `diam_tsvi_ao`, y no gradúa). **Tres tienen criterio de guía** —la raíz por el
9.2.1.1 y la unión sinotubular y la ascendente por la Figura 5— y **dos no**: el cayado (> 40 mm) y
la descendente (> 35 mm) son **criterio propio de EcoSmart**, lo declaran con el chip gris, y siguen
informándose como dilatados con ese criterio. Retirarlos del papel es otra decisión (**L51-i**).

**EL DUEÑO ES `aoPapel`, Y NO DECIDE UN SOLO CORTE.** Devuelve `{ dil, txt, nar }` o `null`, y el
bloque 12 ya no redacta una palabra: `estiloPick(txt, txt, nar)`. El adjetivo sale de `aoSegDicho`
—su dueño desde AORTA-2—, el índice de `_aoPapelIda` sólo cuando `aoSegPorIda` dice que votó, el
sitio de `sg.med`, y quién está dilatado lo siguen diciendo `aoSegDil` y `aoSegGrado` con los cortes
de siempre. El mapa, en `docs/mapa/l51-aorta-papel.md`.

⚠️ **EL SUJETO ES EL SEGMENTO, Y LO DECIDIÓ EL MÉDICO EN ESTA SESIÓN.** La orden daba tres ejemplos
con el mismo prefijo —«Raíz de aorta dilatada (porción sinusal de XX mm)», «… (unión sinotubular de
XX mm)», «… (aorta ascendente tubular de XX mm)»— y ese prefijo, aplicado a la ascendente, al cayado
y a la descendente, **afirma que el segmento dilatado es la raíz, y no lo es**: la Figura 5 dibuja la
raíz como anillo + senos + unión sinotubular, y la ascendente arranca **por encima** de la unión.
Consultado, eligió **sujeto propio por segmento**, con su redacción literal para la porción sinusal.
⚠️ **Y LA UNIÓN SINOTUBULAR Y LA ASCENDENTE SIGUEN SIN DECIR «dilatada»**: la orden las escribía así,
y manda la Figura 5 —que publica **límites superiores de lo normal**— y la decisión vigente de
AORTA-2 (**L51-e**).

⚠️ **LO QUE LA APP NO PUEDE AFIRMAR NO SE NOMBRA, Y TAMBIÉN LO DECIDIÓ EL MÉDICO ACÁ.** Son dos
casos: el valor **fuera** de la ventana de plausibilidad y la raíz **sin sexo** entre 36 y 40 mm,
donde el mismo número es normal en el varón y dilatado en la mujer. En los dos el informe **no dice
nada de la aorta** —ni frase ni diámetro— y **«Aorta de calibre normal» tampoco sale**. **EL NÚMERO
NO SE PIERDE DEL PAPEL, y está medido**: con la raíz en 38 mm y sin sexo, el cuadro «Aorta torácica»
del PDF imprime `SV: 38 mm`, y la pantalla conserva su cápsula gris y su aviso naranja.

**DOS COSAS SALIERON Y UNA SE SALVÓ.** Salió la lista de los segmentos normales, que es la orden. Y
salió **«, hallazgo que amerita control evolutivo del calibre aórtico»** de la rama narrativa: es una
recomendación de seguimiento en un informe firmado y choca con la regla fija «EL PAPEL DESCRIBE» del
31/10/2026 (**L51-h**). Se salvó el **fenotipo aortopático de la bicúspide**, que vivía DENTRO de las
cinco ramas viejas y con la aorta callada **no se decía por ningún camino**: hoy va pegado a la frase
cuando la hay y en oración propia cuando no (**L51-f**).

**LA COBERTURA: TC-1252 a TC-1256, y los cinco caen contra la línea base POR CONDICIÓN MEDIDA** —por
**5, 10, 5, 4 y 8**—, **ninguno por su guarda**: los dueños nuevos se consultan por `typeof` y lo que
miden es el texto del papel. Las fichas, en `docs/mapa/tests-fichas-1252.md`.
**Adaptados DOCE casos que afirmaban la conducta vieja**, los doce verdes en el árbol vivo y **rojos
contra `0b390d4`**, así que miden el cambio y no lo aflojan: siete que salieron de la lectura
—`TC-14`, `TC-15`, `TC-39`, `TC-40`, `TC-41`, `TC-494` y `TC-549`— y **cinco que destapó la pasada
completa de la batería** —`TC-504`, `TC-519`, `TC-521`, `TC-552` y `TC-555`—, que **fallaban también
aislados**, o sea que eran rojos de este lote y no colateral de lote.
⚠️ **`TC-549` CAMBIA DE CONDUCTA Y SE DECLARA**: su **(D1)** afirmaba que en la franja sin clasificar
el papel publica **sólo el diámetro** —la decisión del G-4 del 29/10— y hoy afirma que **no publica
nada**. Lo decidió el médico en esta sesión; **(D3)** sigue probando que la **pantalla** sí lo dice.
Lo mismo le pasa a **`TC-555` (A9b)**, que afirmaba esa misma conducta para la unión sinotubular.
⚠️ **Y CUATRO DE LOS CINCO CAÍAN POR EL MISMO MOTIVO: SU FILTRO DEL RENGLÓN.** `TC-521` filtraba
`/Aorta tor/i`, `TC-519` `«aorta tor»` y `TC-552` `/Aorta/` **con mayúscula**, y el renglón pasó de
«Aorta torácica de calibre normal (…)» a «Aorta de calibre normal.» o «Raíz de aorta dilatada (…)»
—con la aorta en **minúscula**—. **Un filtro que no empareja devuelve la cadena vacía, y una
condición que compara contra ella pasa en verde sobre un renglón que sí existe**: `TC-521 (C5)` y
`TC-552 (D2)` lo mostraron imprimiendo «(sin linea)». Es la misma trampa que este lote ya había
pagado escribiendo sus propios casos, y **la pagó dos veces**.
⚠️ **Y `TC-504 (H3)` CONTABA SOBRE UN DENOMINADOR VACÍO**: su regex buscaba sólo «raíz aórtica» y el
informe hoy la nombra **«Raíz de aorta»**, así que «aparece una sola vez» se leía como cero y la
condición dejaba de poder ponerse roja. Hoy cuenta **las dos grafías**, exige que la línea de la
bicúspide no la nombre, y **(H3b)** —nueva— carga el sexo para que la raíz sí quede dilatada y mide
que se nombre **una sola vez**.

**EL BARRIDO: 35 mutaciones dirigidas, 35 MUERTAS**, con las anclas verificadas únicas **antes** de
correr una sola, en un worktree y **nunca** sobre el árbol vivo, cuyo md5 quedó idéntico antes y
después —`584b96c0` a los dos lados—. **Dos no revierten nada: aplican el arreglo DE MÁS**, **cuatro**
mueven un **corte** que esta tanda no toca, y **las dos últimas prueban que el mapa de sujetos se
consume por segmento** —sacarle su entrada a la ascendente, y buscar el sujeto con una clave que no
existe—, que es el filo que obligó al segundo sello.
⚠️ **CUATRO SOBREVIVIERON EN LA PRIMERA PASADA Y TRES ERAN HUECOS DE MIS CASOS, no del código**: el
artículo masculino del cayado sólo se ve en **narrativo** y ninguna escena narrativa lo tenía
dilatado; el fenotipo pegado a la frase sólo se ve cuando **hay** frase de aorta; y el EN SUMA
emitiendo por todos los medidos no lo cazaba un `indexOf` que sólo mira que las líneas esperadas
**estén**. Se cerraron con (C5b), (E10) y (B7b).
⚠️ **Y LA CUARTA ERA UNA MUTACIÓN INERTE**: sacarle la guarda `m.porIda` a `_aoPapelIda` no cambia
nada, porque `aoSegsMedidos` ya pone `ida` en **null** cuando el índice no votó. **Una mutación que
no muta se lee igual que «no hay cobertura».**

⚠️ **Y DOS TRAMPAS DE INSTRUMENTACIÓN SE PAGARON, LAS DOS MIDIENDO SOBRE NADA.** (1)
**`estiloInforme` es un `let` de nivel de script y NO vive en `window`**: asignarle
`window.estiloInforme` crea otra propiedad y `estiloPick` sigue leyendo la léxica, así que los tres
estilos salían **idénticos** —el estándar— y el A/B comparaba una sola redacción. El único dueño que
la escribe es `setEstiloInforme`. (2) **El filtro del renglón de la aorta no puede ser `/aorta/i`**:
«Unión sinotubular por encima del límite superior de lo normal (38.1 mm).» y «Cayado aórtico dilatado
(44 mm).» **no contienen la palabra «aorta»**, así que el filtro devolvía la cadena vacía y las
condiciones que comparan contra `''` pasaban en verde sobre un renglón que sí existía. Tampoco sirve
`/a[oó]rtic/i`, que se lleva puesta la línea «Válvula aórtica trivalva normal…»: se filtra **por el
sujeto**.
⚠️ **Y UN ACENTO GRAVE EN UN COMENTARIO MÍO DENTRO DE UN CASO tiró `SyntaxError: missing ) after
argument list`**, por enésima vez en este repositorio: el cuerpo de un caso es un template literal y
un backtick lo cierra aunque esté dentro de un `/* */`. **`check_backticks.py` lo dio por bueno**;
sólo lo caza `node --check`.

**LA SUITE: 1236/1264**, medida sobre el árbol **ya sellado**, con el md5 de `index.html`
**idéntico** antes y después —`584b96c0`— y verificado **lote por lote** por el corredor, que
publicó «lotes con el md5 cambiado: ninguno», «lotes cortados: ninguno» y **64 de 64 corridos**.
**Los cinco casos nuevos, los doce adaptados y `TC-753` salieron verdes en la pasada completa**, no
sólo aislados: verificado uno por uno en el log.
⚠️ **LOS 28 ROJOS SON TODOS CONOCIDOS: CERO ROJOS NUEVOS**, comparado caso por caso y no supuesto.
· **DIECIOCHO del pendrive** —`TC-180` a `TC-197`—: `/Volumes` lista **sólo** `Macintosh HD`, o sea
que `DISK_IMG` **no estaba montado** y los dieciocho miden sobre un denominador vacío: **no son
cobertura** en esta pasada. · **`TC-1199`**, que también cae por su denominador —le falta la muestra
del Doppler pulsado del GE—. · **`TC-376`, `TC-406`, `TC-574`** —three.js por CDN con SRI que no
bajó: es red y no código (**L31-g**)—. · Y **`TC-706`, `TC-899`, `TC-900`, `TC-957`, `TC-958` y
`TC-1004`**, los seis preexistentes. Las cuentas cierran: **1236 + 28 = 1264**.
⚠️ **Y `TC-1013` SALIÓ VERDE**, que es la moneda que **L50-h** midió —1 de cada 10— y por eso el
conteo de rojos baja de 29 a 28 sin que nada haya cambiado.

⚠️ **PERO LA PRIMERA PASADA DIO 1230/1264 CON 34 ROJOS, Y SEIS NO ESTABAN EN LA LISTA CONOCIDA.**
Uno era `TC-1013`, la moneda. Los otros **CINCO** —`TC-504`, `TC-519`, `TC-521`, `TC-552` y
`TC-555`— **fallaban también aislados** y estaban **verdes contra la línea base**, o sea que eran
rojos de este lote: los cinco afirmaban la conducta vieja, y **cuatro caían por su filtro del
renglón y no por el cálculo**. Están arriba, en el párrafo de la cobertura. Se adaptaron, se
verificó por los dos lados, y la pasada se rehízo **entera**.

⚠️ **Y ESTE LOTE HIZO LA MUDANZA DE «Estado vigente»**: salió el **lote 48**, textual y en su orden,
a `docs/archivo/CLAUDE_HISTORIAL_TANDAS.md` —verificado byte por byte contra el `CLAUDE.md` de
`HEAD`: **189** líneas, **16.376** bytes, md5 `37484fa9`—. Quedan el **51, el 50 y el 49**, que es lo
que **TC-753 (D3)** exige. **Ninguna regla se movió**: lo que salió es la sección de tanda.
⚠️ **POR CENTÉSIMA NOVENA VEZ SEGUIDA EL RENGLÓN QUE SE ENCONTRÓ ESTABA BIEN**, y se verificó de las
dos formas que esta casa manda: `git show 0b390d4:index.html` da **210.505** líneas, **15.123.305**
bytes y el md5 **`1186b47b`**, los tres idénticos a lo que el renglón decía, y el sello del pie
(`v20261225-1708`) coincidía con el que `CLAUDE.md` publicaba.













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
